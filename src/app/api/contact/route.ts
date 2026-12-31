import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getClientIp, rateLimit } from '@/lib/rateLimit';
import { readJsonBody } from '@/lib/readJsonBody';
import { z } from 'zod';

const MAX_CONTACT_BYTES = 16_000;

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name is too long')
    .refine(
      (value) => !/[\u0000-\u001f\u007f]/.test(value),
      'Name contains invalid characters'
    ),
  email: z
    .string()
    .trim()
    .email('Invalid email address')
    .max(254, 'Email is too long'),
  project: z
    .string()
    .trim()
    .min(5, 'Message must be at least 5 characters')
    .max(5000, 'Message is too long'),
});

function escapeHtml(value: string): string {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[character] ?? character
  );
}

export async function POST(request: NextRequest) {
  try {
    const limit = rateLimit(
      `contact:post:${getClientIp(request)}`,
      5,
      15 * 60_000
    );
    if (!limit.ok) {
      return NextResponse.json(
        { error: 'Too many messages. Please try again later.' },
        {
          status: 429,
          headers: { 'Retry-After': String(limit.retryAfter) },
        }
      );
    }

    const bodyResult = await readJsonBody(request, MAX_CONTACT_BYTES);
    if (!bodyResult.ok) {
      return NextResponse.json(
        { error: bodyResult.error },
        { status: bodyResult.status }
      );
    }

    // Validate inputs using Zod
    const result = contactSchema.safeParse(bodyResult.body);
    if (!result.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: result.error.format() },
        { status: 400 }
      );
    }

    const { name, email, project } = result.data;

    // Save to the database
    const savedMessage = await prisma.contactMessage.create({
      data: { name, email, project },
    });

    // Send email notification only when both the key and a server-configured
    // owner inbox exist. The submitter's address is only used as reply-to.
    const resendApiKey = process.env.RESEND_API_KEY;
    const notificationEmail = process.env.NOTIFICATION_EMAIL?.trim();
    if (resendApiKey && notificationEmail) {
      try {
        const safeName = name.replace(/[\r\n]+/g, ' ');
        const escapedName = escapeHtml(name);
        const escapedEmail = escapeHtml(email);
        const escapedProject = escapeHtml(project);

        await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${resendApiKey}`,
          },
          body: JSON.stringify({
            from: 'Portfolio Contact <onboarding@resend.dev>',
            to: notificationEmail,
            reply_to: email,
            subject: `New Portfolio Message from ${safeName}`,
            html: `
              <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e4e4e7; border-radius: 8px;">
                <h2 style="color: #0284c7; margin-top: 0;">New Message Received</h2>
                <p><strong>Name:</strong> ${escapedName}</p>
                <p><strong>Email:</strong> ${escapedEmail}</p>
                <p><strong>Message:</strong></p>
                <div style="background-color: #f4f4f5; padding: 15px; border-radius: 4px; white-space: pre-wrap; font-family: monospace;">${escapedProject}</div>
                <hr style="border: 0; border-top: 1px solid #e4e4e7; margin: 20px 0;" />
                <p style="font-size: 12px; color: #71717a;">Sent from Dhiraj Sharma's Portfolio App</p>
              </div>
            `,
          }),
        });
      } catch (err) {
        console.error('Error sending email notification via Resend:', err);
      }
    }

    return NextResponse.json(
      {
        message: 'Message sent successfully!',
        data: {
          id: savedMessage.id,
          name: savedMessage.name,
          project: savedMessage.project,
          createdAt: savedMessage.createdAt,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact API Error:', error);
    return NextResponse.json(
      { error: 'Something went wrong. Please try again later.' },
      { status: 500 }
    );
  }
}
