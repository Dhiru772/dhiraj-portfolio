import { prisma } from '@/lib/db';
import { getBlogPostBySlug } from '@/lib/blogs';
import { getClientIp, rateLimit } from '@/lib/rateLimit';
import { readJsonBody } from '@/lib/readJsonBody';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

interface ParamsPromise {
  slug: string;
}

const MAX_COMMENT_BYTES = 8_000;

const commentSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Name is required')
    .max(80, 'Name is too long'),
  email: z
    .string()
    .trim()
    .email('Invalid email address')
    .max(254, 'Email is too long'),
  message: z
    .string()
    .trim()
    .min(1, 'Message is required')
    .max(4000, 'Message is too long'),
});

function formatCommentDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<ParamsPromise> }
) {
  try {
    const limit = rateLimit(
      `comments:get:${getClientIp(request)}`,
      120,
      60_000
    );
    if (!limit.ok) {
      return NextResponse.json(
        { error: 'Too many requests' },
        {
          status: 429,
          headers: { 'Retry-After': String(limit.retryAfter) },
        }
      );
    }

    const { slug } = await params;

    const comments = await prisma.blogComment.findMany({
      where: { slug },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        name: true,
        message: true,
        createdAt: true,
      },
    });

    const formattedComments = comments.map((comment) => ({
      id: comment.id,
      name: comment.name,
      message: comment.message,
      date: formatCommentDate(comment.createdAt),
    }));

    return NextResponse.json({ comments: formattedComments });
  } catch (error) {
    console.error('Error fetching comments:', error);
    return NextResponse.json(
      { error: 'Failed to fetch comments' },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<ParamsPromise> }
) {
  try {
    const { slug } = await params;

    if (!getBlogPostBySlug(slug)) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 });
    }

    const limit = rateLimit(
      `comments:post:${getClientIp(request)}`,
      5,
      10 * 60_000
    );
    if (!limit.ok) {
      return NextResponse.json(
        { error: 'Too many comments. Please try again later.' },
        {
          status: 429,
          headers: { 'Retry-After': String(limit.retryAfter) },
        }
      );
    }

    const bodyResult = await readJsonBody(request, MAX_COMMENT_BYTES);
    if (!bodyResult.ok) {
      return NextResponse.json(
        { error: bodyResult.error },
        { status: bodyResult.status }
      );
    }

    const parsed = commentSchema.safeParse(bodyResult.body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid comment' },
        { status: 400 }
      );
    }

    const { name, email, message } = parsed.data;

    const comment = await prisma.blogComment.create({
      data: {
        slug,
        name,
        email,
        message,
      },
      select: {
        id: true,
        name: true,
        message: true,
        createdAt: true,
      },
    });

    return NextResponse.json(
      {
        id: comment.id,
        name: comment.name,
        message: comment.message,
        date: formatCommentDate(comment.createdAt),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating comment:', error);
    return NextResponse.json(
      { error: 'Failed to create comment' },
      { status: 500 }
    );
  }
}
