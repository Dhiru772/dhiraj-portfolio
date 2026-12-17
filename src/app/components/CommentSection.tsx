"use client";

import { useEffect, useState } from "react";

interface Comment {
  id: string;
  name: string;
  email: string;
  message: string;
  date: string;
}

export default function CommentSection({ slug }: { slug: string }) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    let alive = true;

    async function load() {
      try {
        const response = await fetch(`/api/comments/${slug}`);
        if (!response.ok) throw new Error("Could not load comments");
        const data = await response.json();
        if (alive) setComments(data.comments || []);
      } catch {
        if (alive) setError("Comments are unavailable right now.");
      } finally {
        if (alive) setLoading(false);
      }
    }

    load();
    return () => {
      alive = false;
    };
  }, [slug]);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("All three fields, please.");
      return;
    }

    setSending(true);
    setError("");

    try {
      const response = await fetch(`/api/comments/${slug}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
        }),
      });

      if (!response.ok) throw new Error("Could not post that");

      const comment = await response.json();
      setComments((prev) => [comment, ...prev]);
      setForm({ name: "", email: "", message: "" });
      setSent(true);
      window.setTimeout(() => setSent(false), 4000);
    } catch {
      setError("Could not post that. Try again in a moment.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="mt-20 border-t border-line pt-8">
      <h2 className="t-h3">Comments</h2>
      <p className="t-note mt-2">
        {loading
          ? "Loading…"
          : comments.length === 0
            ? "No comments yet. Say something."
            : `${comments.length} ${comments.length === 1 ? "comment" : "comments"}`}
      </p>

      <form onSubmit={onSubmit} className="mt-8 space-y-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="comment-name" className="t-label block">
              Name
            </label>
            <input
              id="comment-name"
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              disabled={sending}
              className="field"
              autoComplete="name"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="comment-email" className="t-label block">
              Email
            </label>
            <input
              id="comment-email"
              type="email"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
              disabled={sending}
              className="field"
              autoComplete="email"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="comment-message" className="t-label block">
            Comment
          </label>
          <textarea
            id="comment-message"
            value={form.message}
            onChange={(event) => setForm({ ...form, message: event.target.value })}
            disabled={sending}
            rows={4}
            className="field"
            placeholder="Email stays private."
          />
        </div>

        <div className="flex items-center gap-6">
          <button
            type="submit"
            disabled={sending}
            className="group inline-flex items-baseline gap-2 font-serif text-lg transition-colors hover:text-ember disabled:opacity-50"
          >
            {sending ? "Posting" : "Post"}
            <span className="text-muted transition-transform group-hover:translate-x-1">→</span>
          </button>
          <p role="status" aria-live="polite" className="t-note">
            {sent && "Posted."}
            {error}
          </p>
        </div>
      </form>

      {comments.length > 0 && (
        <ul className="mt-12">
          {comments.map((comment) => (
            <li key={comment.id} className="border-t border-line py-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-serif text-lg">{comment.name}</p>
                <p className="t-mono text-muted">{comment.date}</p>
              </div>
              <p className="t-body mt-2 whitespace-pre-line">{comment.message}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
