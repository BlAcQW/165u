"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "sent") {
    return (
      <div className="form-success" role="status">
        <h3>Thank you</h3>
        <p>Your message has been sent. We&apos;ll be in touch within two working days.</p>
        <button className="link-arrow" onClick={() => setStatus("idle")}>Send another message</button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <div className="field-row">
        <label className="field">
          <span>Name *</span>
          <input name="name" required autoComplete="name" />
        </label>
        <label className="field">
          <span>Email *</span>
          <input name="email" type="email" required autoComplete="email" />
        </label>
      </div>
      <label className="field">
        <span>Organisation</span>
        <input name="company" autoComplete="organization" />
      </label>
      <label className="field">
        <span>Enquiry type</span>
        <select name="topic" defaultValue="New project">
          <option>New project</option>
          <option>Press</option>
          <option>Careers</option>
          <option>Something else</option>
        </select>
      </label>
      <label className="field">
        <span>Message *</span>
        <textarea name="message" rows={6} required />
      </label>
      {status === "error" && <p className="form-error" role="alert">{error}</p>}
      <button type="submit" className="btn" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
