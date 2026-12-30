"use client";

import { useState, type FormEvent } from "react";
import { contactSchema, type ContactFieldErrors } from "@/lib/contact-schema";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "not-sent"; message: string };

const fieldClass =
  "w-full rounded-xl border border-line bg-background px-4 py-3 text-foreground outline-none transition-colors focus:border-ink focus:ring-2 focus:ring-ink/10 disabled:opacity-60";

export default function ContactForm() {
  const [values, setValues] = useState({ fullName: "", email: "", subject: "", message: "", website: "" });
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const update = (field: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (field === "fullName" || field === "email" || field === "message") {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status.kind === "sending") return;

    // Validate before any request is made.
    const result = contactSchema.safeParse(values);
    if (!result.success) {
      const next: ContactFieldErrors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0];
        if ((field === "fullName" || field === "email" || field === "message") && !next[field]) next[field] = issue.message;
      }
      setErrors(next);
      setStatus({ kind: "idle" });
      return;
    }

    setErrors({});
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (res.ok) {
        setStatus({ kind: "sent" });
        setValues({ fullName: "", email: "", subject: "", message: "", website: "" });
        return;
      }
      let message = "Your message was not sent. Something went wrong. Please try again later, or reach out on LinkedIn.";
      try {
        const data = (await res.json()) as { error?: string };
        if (data?.error) message = data.error;
      } catch {
        /* keep the default message */
      }
      setStatus({ kind: "not-sent", message });
    } catch {
      setStatus({ kind: "not-sent", message: "Your message was not sent. The connection failed. Please try again, or reach out on LinkedIn." });
    }
  };

  const sending = status.kind === "sending";

  return (
    <form id="contact-form" className="grid gap-5" onSubmit={onSubmit} noValidate aria-busy={sending}>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="grid gap-2">
          <label htmlFor="fullName" className="text-sm font-medium">Name</label>
          <input id="fullName" name="fullName" type="text" autoComplete="name" className={fieldClass} value={values.fullName} onChange={update("fullName")} disabled={sending} aria-invalid={Boolean(errors.fullName)} aria-describedby={errors.fullName ? "err-fullName" : undefined} required />
          {errors.fullName && <p id="err-fullName" className="text-sm text-charcoal underline decoration-line underline-offset-4">{errors.fullName}</p>}
        </div>
        <div className="grid gap-2">
          <label htmlFor="email" className="text-sm font-medium">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" className={fieldClass} value={values.email} onChange={update("email")} disabled={sending} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "err-email" : undefined} required />
          {errors.email && <p id="err-email" className="text-sm text-charcoal underline decoration-line underline-offset-4">{errors.email}</p>}
        </div>
      </div>
      <div className="grid gap-2">
        <label htmlFor="subject" className="text-sm font-medium">Subject (optional)</label>
        <input id="subject" name="subject" type="text" className={fieldClass} value={values.subject} onChange={update("subject")} disabled={sending} />
      </div>
      <div className="grid gap-2">
        <label htmlFor="message" className="text-sm font-medium">Message</label>
        <textarea id="message" name="message" rows={6} className={`${fieldClass} resize-y`} value={values.message} onChange={update("message")} disabled={sending} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "err-message" : undefined} required />
        {errors.message && <p id="err-message" className="text-sm text-charcoal underline decoration-line underline-offset-4">{errors.message}</p>}
      </div>
      {/* Honeypot for bots. Hidden from people and from assistive technology. */}
      <div aria-hidden="true" className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={update("website")} />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-solid" disabled={sending}>
          {sending ? "Sending…" : "Send message"}
        </button>
      </div>
      <div role="status" aria-live="polite" className="min-h-6 text-[0.95rem]">
        {status.kind === "sent" && <p className="text-foreground">Thank you. Your message was sent, and I will reply as soon as I can.</p>}
        {status.kind === "not-sent" && <p className="text-foreground">{status.message}</p>}
      </div>
    </form>
  );
}
