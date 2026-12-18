"use client";

import { useRef, useState, type FormEvent } from "react";
import { site } from "@/lib/site";

type Variant = "audit" | "contact";
type Status = "idle" | "sending" | "sent" | "error";

export default function LeadForm({ variant }: { variant: Variant }) {
  const [status, setStatus] = useState<Status>("idle");
  const startedAt = useRef<number>(0);
  const isAudit = variant === "audit";

  function markStart() {
    if (!startedAt.current) startedAt.current = Date.now();
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, form: variant, startedAt: startedAt.current }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="form-done" role="status">
        <p className="form-done-title">
          {isAudit ? "Got it. Your audit is on its way." : "Thanks, your message reached me."}
        </p>
        <p>
          {isAudit
            ? "I'll go through your site and email the report within 48 hours."
            : "I'll reply within 24 hours, usually sooner."}{" "}
          If you&apos;d rather talk now, <a href="#book">pick a time for a call</a>.
        </p>
      </div>
    );
  }

  const id = (name: string) => `${variant}-${name}`;

  return (
    <form className="lead-form" onSubmit={onSubmit} onFocus={markStart}>
      <div className="hp" aria-hidden="true">
        <label htmlFor={id("company-url")}>Leave this field empty</label>
        <input id={id("company-url")} type="text" name="company_url" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor={id("name")}>Your name</label>
          <input id={id("name")} name="name" type="text" autoComplete="name" required />
        </div>
        <div className="field">
          <label htmlFor={id("email")}>Email</label>
          <input id={id("email")} name="email" type="email" autoComplete="email" required />
        </div>
      </div>
      <div className="field">
        <label htmlFor={id("website")}>
          {isAudit ? "Your website" : "Your website (if you have one)"}
        </label>
        <input
          id={id("website")}
          name="website"
          type="text"
          inputMode="url"
          placeholder="yourbusiness.com"
          autoComplete="url"
          required={isAudit}
        />
      </div>
      {isAudit ? (
        <div className="field">
          <label htmlFor={id("business")}>What does your business do? (optional)</label>
          <input
            id={id("business")}
            name="business"
            type="text"
            placeholder="e.g. plumbing in Austin, TX"
          />
        </div>
      ) : (
        <div className="field">
          <label htmlFor={id("message")}>What do you need help with?</label>
          <textarea id={id("message")} name="message" rows={4} required />
        </div>
      )}

      <button className="btn btn-primary btn-block" type="submit" disabled={status === "sending"}>
        {status === "sending"
          ? "Sending..."
          : isAudit
            ? "Send me my free audit"
            : "Send my message"}
      </button>
      {status === "error" && (
        <p className="form-error" role="alert">
          Sorry, that didn&apos;t go through. Please try again in a minute, or{" "}
          <a href={site.calendly} target="_blank" rel="noopener">
            book a call on Calendly
          </a>{" "}
          instead.
        </p>
      )}
      <p className="form-note">
        I only use your details to reply to you. See the <a href="/privacy">privacy policy</a>.
      </p>
    </form>
  );
}
