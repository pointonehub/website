"use client";

import { useState, type FormEvent } from "react";

type SubmissionState = "idle" | "sending" | "success" | "error";

export function ContactForm() {
  const [submissionState, setSubmissionState] =
    useState<SubmissionState>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    setSubmissionState("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          company: data.get("company"),
          email: data.get("email"),
          context: data.get("context"),
          honeypot: data.get("contact_verification_8b2d"),
        }),
      });

      if (!response.ok) throw new Error("Contact submission failed");

      form.reset();
      setSubmissionState("success");
    } catch {
      setSubmissionState("error");
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-honeypot" aria-hidden="true">
        <label htmlFor="contact_verification_8b2d">
          Leave this field empty
        </label>
        <input
          id="contact_verification_8b2d"
          name="contact_verification_8b2d"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            placeholder="Jade Mfon"
            maxLength={120}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="company">Company</label>
          <input
            id="company"
            name="company"
            autoComplete="organization"
            placeholder="Megacity"
            maxLength={160}
            required
          />
        </div>
      </div>
      <div className="form-field">
        <label htmlFor="email">Corporate Email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="jade@megacity.com"
          maxLength={254}
          required
        />
      </div>
      <div className="form-field">
        <label htmlFor="context">Engagement Context</label>
        <textarea
          id="context"
          name="context"
          placeholder="Outline the operational friction or strategic objective…"
          maxLength={5000}
          required
          rows={5}
        />
      </div>
      <div className="form-submit">
        <button
          className="button button-primary"
          type="submit"
          disabled={submissionState === "sending"}
        >
          {submissionState === "sending" ? "Sending…" : "Send message"}{" "}
          <span aria-hidden="true">→</span>
        </button>
        <p>
          Your message will be sent securely to our team. We’ll reply by email.
        </p>
      </div>
      {submissionState === "success" && (
        <p className="form-message form-message-success" role="status">
          Thank you. Your message has been sent, and our team will be in touch.
        </p>
      )}
      {submissionState === "error" && (
        <p className="form-message form-message-error" role="alert">
          We couldn’t send your message right now. Please try again or email{" "}
          <a href="mailto:inquiries@pointonehub.com">
            inquiries@pointonehub.com
          </a>
          .
        </p>
      )}
    </form>
  );
}
