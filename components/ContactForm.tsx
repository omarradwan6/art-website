"use client";

import { useId, useState } from "react";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const formId = useId();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setError(null);

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setStatus("error");
        setError(body.error ?? "Something went wrong. Please try again.");
        return;
      }
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setError("Could not reach the server. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="space-y-6 border-t border-rule pt-8">
        <p className="font-serif text-xl text-ink">
          Thank you. Your message has been sent.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setError(null);
          }}
          className="border-b border-accent pb-1 text-[11px] uppercase tracking-[0.22em] text-ink transition-colors hover:text-accent focus:outline-none focus-visible:text-accent"
        >
          Send another message
        </button>
      </div>
    );
  }

  const errorId = `${formId}-error`;
  const isSubmitting = status === "submitting";

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-10"
      noValidate
      aria-describedby={error ? errorId : undefined}
    >
      <Field label="Name" name="name" type="text" required autoComplete="name" />
      <Field label="Email" name="email" type="email" required autoComplete="email" />
      <Field label="Subject" name="subject" type="text" required />

      <div>
        <label
          htmlFor={`${formId}-message`}
          className="mb-3 block text-[11px] uppercase tracking-[0.22em] text-muted"
        >
          Message
        </label>
        <textarea
          id={`${formId}-message`}
          name="message"
          required
          maxLength={2000}
          rows={5}
          className="w-full resize-none border-0 border-b border-rule bg-transparent px-0 py-2 text-base text-ink transition-colors placeholder:text-muted focus:border-accent focus:outline-none focus:ring-0"
        />
      </div>

      {/* Honeypot — hidden from sighted users and assistive tech. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-9999px] h-0 w-0 overflow-hidden opacity-0"
      >
        <label htmlFor={`${formId}-website`}>Website</label>
        <input
          id={`${formId}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {error && (
        <p id={errorId} role="alert" className="text-sm text-accent">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="border-b border-accent pb-1 text-[11px] uppercase tracking-[0.22em] text-ink transition-colors hover:text-accent focus:outline-none focus-visible:text-accent disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:text-ink"
      >
        {isSubmitting ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type,
  required,
  autoComplete,
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
  autoComplete?: string;
}) {
  const id = useId();
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-3 block text-[11px] uppercase tracking-[0.22em] text-muted"
      >
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="w-full border-0 border-b border-rule bg-transparent px-0 py-2 text-base text-ink transition-colors placeholder:text-muted focus:border-accent focus:outline-none focus:ring-0"
      />
    </div>
  );
}
