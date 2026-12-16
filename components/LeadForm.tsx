"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";

type Variant = "audit" | "contact";
type Status = "idle" | "sending" | "sent" | "error";

export default function LeadForm({ variant }: { variant: Variant }) {
  const [status, setStatus] = useState<Status>("idle");
  const isAudit = variant === "audit";

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("_honey")) return;
    setStatus("sending");
    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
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
          {isAudit ? "Got it. Your audit is on its way." : "Thanks, message received."}
        </p>
        <p>
          {isAudit
            ? "I'll look at your site and email you within 48 hours."
            : "I'll reply within 24 hours, usually sooner."}{" "}
          If you'd rather talk now,{" "}
          <a href={site.calendly} target="_blank" rel="noopener">
            book a 30-minute call
          </a>
          .
        </p>
      </div>
    );
  }

  const id = (name: string) => `${variant}-${name}`;

  return (
    <form className="lead-form" onSubmit={onSubmit}>
      <input
        type="hidden"
        name="_subject"
        value={isAudit ? "Free audit request (nirjharpaul.com)" : "New inquiry (nirjharpaul.com)"}
      />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="form" value={isAudit ? "Free audit" : "Contact"} />
      <div className="hp" aria-hidden="true">
        <label htmlFor={id("honey")}>Leave this field empty</label>
        <input id={id("honey")} type="text" name="_honey" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="field">
        <label htmlFor={id("name")}>Your name</label>
        <input id={id("name")} name="name" type="text" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor={id("email")}>Email</label>
        <input id={id("email")} name="email" type="email" autoComplete="email" required />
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
          required={isAudit}
        />
      </div>
      {!isAudit && (
        <div className="field">
          <label htmlFor={id("message")}>What do you need help with?</label>
          <textarea id={id("message")} name="message" rows={4} required />
        </div>
      )}

      <button className="btn btn-primary" type="submit" disabled={status === "sending"}>
        {status === "sending"
          ? "Sending..."
          : isAudit
            ? "Send me my free audit"
            : "Get my free quote"}
      </button>
      {status === "error" && (
        <p className="form-error" role="alert">
          That didn&apos;t go through. Please email me at{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a> instead.
        </p>
      )}
      <p className="form-note">
        I only use your details to reply to you. See the{" "}
        <a href="/privacy">privacy policy</a>.
      </p>
    </form>
  );
}
