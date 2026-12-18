"use client";

import { type FormEvent, useState } from "react";

import type { Dictionary } from "@/lib/dictionary";

type ContactFormProps = {
  lang: Dictionary["contact"];
};

type Status = { kind: "error" | "success"; text: string } | null;

const field =
  "mt-2 block w-full rounded-xl border-2 border-transparent bg-white px-4 py-3.5 text-base text-ink outline-none transition-colors placeholder:text-ink/40 focus:border-ink";

export default function ContactForm({ lang }: ContactFormProps) {
  const [sender, setSender] = useState("");
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<Status>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sender.trim())) {
      return setStatus({ kind: "error", text: lang.emailValidation });
    }

    if (!text.trim()) {
      return setStatus({ kind: "error", text: lang.subjectValidation });
    }

    setSending(true);
    setStatus(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: sender, message: text }),
      });

      if (!response.ok) throw new Error(`Status ${response.status}`);

      setSender("");
      setText("");
      setStatus({ kind: "success", text: lang.emailSuccess });
    } catch {
      setStatus({ kind: "error", text: lang.emailError });
    } finally {
      setSending(false);
    }
  }

  return (
    <form noValidate className="flex flex-col gap-4" onSubmit={onSubmit}>
      <label className="text-sm font-semibold">
        {lang.emailLabel}
        <input
          type="email"
          autoComplete="email"
          className={field}
          placeholder={lang.emailPlaceholder}
          value={sender}
          onChange={(event) => setSender(event.target.value)}
        />
      </label>

      <label className="text-sm font-semibold">
        {lang.messageLabel}
        <textarea
          className={`${field} h-36 resize-none`}
          rows={4}
          maxLength={5000}
          placeholder={lang.subjectPlaceholder}
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
      </label>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={sending}
          className="group flex cursor-pointer items-center gap-2 rounded-full bg-ink px-7 py-3.5 font-bold text-fg transition-all hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-wait disabled:opacity-60"
        >
          {sending ? lang.sending : lang.send}
          <span className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </button>

        <p
          role="status"
          aria-live="polite"
          className={`text-sm font-semibold ${status?.kind === "error" ? "text-[#4a0d00]" : "text-ink"}`}
        >
          {status?.text}
        </p>
      </div>
    </form>
  );
}
