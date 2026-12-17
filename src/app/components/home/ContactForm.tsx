"use client";

import { useState } from "react";

type Status = { state: "idle" | "sending" | "sent" | "error"; message?: string };

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", project: "" });
  const [status, setStatus] = useState<Status>({ state: "idle" });

  function update(field: keyof typeof form) {
    return (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [field]: event.target.value }));
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setStatus({ state: "sending" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();

      if (!response.ok) throw new Error(data.error || "Could not send the message.");

      setForm({ name: "", email: "", project: "" });
      setStatus({ state: "sent" });
    } catch (error) {
      setStatus({
        state: "error",
        message: error instanceof Error ? error.message : "Something went wrong.",
      });
    }
  }

  const sending = status.state === "sending";

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      <div className="space-y-2">
        <label htmlFor="name" className="t-label block">
          Name
        </label>
        <input
          id="name"
          name="name"
          value={form.name}
          onChange={update("name")}
          required
          disabled={sending}
          className="field"
          placeholder="Your name"
          autoComplete="name"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="email" className="t-label block">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={update("email")}
          required
          disabled={sending}
          className="field"
          placeholder="you@somewhere.com"
          autoComplete="email"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="project" className="t-label block">
          The message
        </label>
        <textarea
          id="project"
          name="project"
          value={form.project}
          onChange={update("project")}
          required
          disabled={sending}
          rows={4}
          className="field"
          placeholder="Tell me what is on your mind."
        />
      </div>

      <div className="flex items-center gap-6">
        <button
          type="submit"
          disabled={sending}
          className="group inline-flex items-baseline gap-2 font-serif text-lg text-text transition-colors hover:text-ember disabled:opacity-50"
        >
          {sending ? "Sending" : "Send it"}
          <span className="text-muted transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </button>

        <p role="status" aria-live="polite" className="t-note">
          {status.state === "sent" && "Sent. I will get back to you."}
          {status.state === "error" && (status.message || "Something went wrong.")}
        </p>
      </div>
    </form>
  );
}
