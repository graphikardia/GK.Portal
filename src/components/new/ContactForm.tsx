"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

const RECIPIENT_EMAIL = "hello@graphikardia.com";
const STATUS_SENT_ID = "contact-form-status";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    const subject = `Project inquiry from ${name}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      "",
      `Message:`,
      message,
      "",
      `(The sender confirmed they consent to Graphikardia processing this information to respond to the inquiry.)`,
    ].join("\n");

    window.location.href = `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const inputClasses =
    "w-full rounded-xl border border-line bg-surface px-4 py-3 text-fg outline-none transition-colors placeholder:text-muted focus:border-accent";

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-6 font-sans text-fg"
      aria-label="Contact form"
    >
      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="text-xs font-semibold uppercase tracking-widest text-muted">
          Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          autoComplete="name"
          className={inputClasses}
          placeholder="Your name"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-xs font-semibold uppercase tracking-widest text-muted">
          Email address
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          autoComplete="email"
          className={inputClasses}
          placeholder="you@example.com"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-xs font-semibold uppercase tracking-widest text-muted">
          Project details
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className={`${inputClasses} resize-none`}
          placeholder="Tell us about your project, timeline, and goals."
        />
      </div>

      <div className="mt-2 flex items-start gap-3">
        <input
          type="checkbox"
          id="consent"
          name="consent"
          required
          className="mt-1 size-4 flex-shrink-0 cursor-pointer accent-accent"
        />
        <label htmlFor="consent" className="cursor-pointer text-xs leading-relaxed text-muted">
          I consent to Graphikardia processing my name, email, and project details to respond to this
          inquiry, as described in the{" "}
          <Link href="/privacy" className="font-semibold text-fg underline underline-offset-2 outline-none">
            Privacy Policy
          </Link>
          .
        </label>
      </div>

      <button type="submit" className="btn btn-primary mt-4">
        Send message
      </button>

      <p id={STATUS_SENT_ID} role="status" className="text-xs leading-relaxed text-muted">
        {sent
          ? "Opening your email app to send your message — if it didn't open, email hello@graphikardia.com directly."
          : "This form opens your email app and sends your message from your own device. Nothing is stored on this website."}
      </p>
    </form>
  );
}