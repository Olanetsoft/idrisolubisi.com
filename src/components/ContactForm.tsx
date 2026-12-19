"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "sending" | "sent" | "error";

/**
 * Spam-protected Netlify contact form (honeypot + Netlify Akismet filtering).
 * Submits URL-encoded data to the static skeleton /__forms.html required by
 * Next.js on Netlify Runtime v5.
 */
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const raw = new FormData(form);

    // Honeypot check: quietly acknowledge bots without hitting the server.
    if (String(raw.get("bot-field") ?? "").trim().length > 0) {
      setStatus("sent");
      form.reset();
      return;
    }

    const name = String(raw.get("name") ?? "").trim();
    const email = String(raw.get("email") ?? "").trim();
    const message = String(raw.get("message") ?? "").trim();
    if (!name || !email || !message) {
      setStatus("error");
      setErrorMessage("Please fill in your name, email, and message.");
      return;
    }

    setStatus("sending");
    setErrorMessage("");

    try {
      const params = new URLSearchParams();
      raw.forEach((value, key) => {
        if (typeof value === "string") params.append(key, value);
      });
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params.toString(),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMessage(
        "Could not send right now (forms are processed on the live Netlify deployment). You can book a 30-min call instead.",
      );
    }
  }

  return (
    <form
      id="contact-form"
      name="contact"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      className="contact-form"
      onSubmit={handleSubmit}
      noValidate
    >
      <input type="hidden" name="form-name" value="contact" />
      <p className="sr-only" aria-hidden="true">
        <label>
          Do not fill this out if you are human:
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className="form-row-two">
        <div className="form-field">
          <label htmlFor="contact-name">Name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            required
          />
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          placeholder="Role, speaking invite, or project details..."
          required
        />
      </div>

      <div className="form-actions">
        <button className="btn btn--primary" type="submit" disabled={status === "sending"}>
          <span>{status === "sending" ? "Sending..." : "Send message"}</span>
          {status !== "sending" && (
            <span className="btn-arrow" aria-hidden="true">
              →
            </span>
          )}
        </button>
        {status === "sent" && (
          <p className="form-feedback form-feedback--ok" role="status">
            Message sent. I’ll reply to your email directly.
          </p>
        )}
        {status === "error" && (
          <p className="form-feedback form-feedback--err" role="alert">
            {errorMessage}
          </p>
        )}
      </div>
    </form>
  );
}
