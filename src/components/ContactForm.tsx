"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { forms } from "@/data/site";
import { useFormSubmit } from "@/hooks/useFormSubmit";
import { Button } from "./Button";
import { FormStatus } from "./FormStatus";

const inputClass =
  "w-full rounded-xl border border-primary-200 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:outline-2 focus:outline-gold-500";
const labelClass = "mb-1.5 block text-sm font-medium text-primary-900";

export function ContactForm() {
  const { status, notConnected, submit } = useFormSubmit(forms.contact);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!message.trim()) {
      setError("Please write a short message.");
      return;
    }
    setError("");
    void submit({
      _subject: subject || "Message from website",
      name,
      email: `${name} <${email}>`,
      reply_to: email,
      phone,
      message,
      _gotcha: "",
    });
  };

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-primary-100 bg-white p-6 shadow-sm sm:p-8"
      noValidate
    >
      <h2 className="mb-1 font-display text-2xl font-semibold text-primary-900">
        Send us a message
      </h2>
      <p className="mb-6 text-sm text-ink/70">
        We will respond as soon as we can.
      </p>
      {notConnected ? (
        <p className="mb-6 rounded-lg bg-gold-50 px-4 py-2.5 text-sm text-gold-800">
          This form is not connected yet. Add your form endpoint in{" "}
          <code className="font-mono">src/data/site.ts</code> to receive
          messages.
        </p>
      ) : null}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            Full name
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="contact-email" className={labelClass}>
            Email address
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className={labelClass}>
            Phone (optional)
          </label>
          <input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="contact-subject" className={labelClass}>
            Subject (optional)
          </label>
          <input
            id="contact-subject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor="contact-message" className={labelClass}>
          Your message
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={inputClass}
        />
      </div>
      {error ? (
        <p className="mt-4 text-sm text-red-700" role="alert">
          {error}
        </p>
      ) : null}
      <div className="mt-6">
        <Button
          type="submit"
          variant="purple"
          size="lg"
          disabled={notConnected || status === "submitting"}
        >
          {status === "submitting" ? "Sending…" : "Send message"}
        </Button>
      </div>
      <FormStatus
        status={status}
        success="Thank you for your message. We'll be in touch."
        error="Something went wrong. Please try again."
      />
    </form>
  );
}