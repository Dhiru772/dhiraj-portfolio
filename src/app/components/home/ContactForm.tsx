"use client";

import { useState } from "react";
import { Button } from "@astryxdesign/core/Button";
import { TextArea } from "@astryxdesign/core/TextArea";
import { TextInput } from "@astryxdesign/core/TextInput";

type Status = { state: "idle" | "sending" | "sent" | "error"; message?: string };

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", project: "" });
  const [status, setStatus] = useState<Status>({ state: "idle" });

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
    <form onSubmit={onSubmit} className="space-y-7">
      <TextInput
        label="Name"
        htmlName="name"
        value={form.name}
        onChange={(value) => setForm((prev) => ({ ...prev, name: value }))}
        placeholder="Your name"
        autoComplete="name"
        isRequired
        isDisabled={sending}
        width="100%"
      />

      <TextInput
        label="Email"
        type="email"
        htmlName="email"
        value={form.email}
        onChange={(value) => setForm((prev) => ({ ...prev, email: value }))}
        placeholder="you@somewhere.com"
        autoComplete="email"
        isRequired
        isDisabled={sending}
        width="100%"
      />

      <TextArea
        label="The message"
        htmlName="project"
        value={form.project}
        onChange={(value) => setForm((prev) => ({ ...prev, project: value }))}
        placeholder="Tell me what is on your mind."
        rows={4}
        isRequired
        isDisabled={sending}
        width="100%"
      />

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          label={sending ? "Sending" : "Send it"}
          isLoading={sending}
          endContent={!sending ? <span aria-hidden="true">→</span> : undefined}
        />

        <p role="status" aria-live="polite" className="t-note">
          {status.state === "sent" && "Sent. I will get back to you."}
          {status.state === "error" && (status.message || "Something went wrong.")}
        </p>
      </div>
    </form>
  );
}
