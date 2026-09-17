"use client";

import { useForm, ValidationError } from "@formspree/react";
import { forms } from "@/data/site";
import { Button } from "./Button";

const inputClass =
  "w-full rounded-xl border border-border-base bg-surface px-4 py-3 text-sm text-text-main placeholder:text-text-muted/60 focus:outline-2 focus:outline-gold-500 aria-[invalid=true]:border-red-400 aria-[invalid=true]:bg-red-50 dark:border-white/15 dark:focus:outline-gold-400";
const labelClass = "mb-1.5 block text-sm font-semibold text-primary-950 dark:text-white";
const fieldErrorClass = "mt-1.5 text-xs font-medium text-red-600 dark:text-red-400";

export function ContactForm() {
  const [state, handleSubmit] = useForm(forms.contact);

  if (state.succeeded) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-green-200 bg-green-50/80 p-10 text-center dark:border-green-800/40 dark:bg-green-950/30">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-3xl dark:bg-green-900/50">
          ✓
        </div>
        <h2 className="font-display text-2xl font-semibold text-green-900 dark:text-green-300">Message sent!</h2>
        <p className="max-w-sm text-sm text-green-800 dark:text-green-200">
          Thank you for reaching out. We&apos;ll get back to you as soon as we can.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="elevation-1 glass-card rounded-2xl p-6 sm:p-8"
      noValidate
    >
      {/* Hidden subject line */}
      <input type="hidden" name="_subject" value="Website enquiry — LUCIANA-REV" />

      <h2 className="mb-1 font-display text-2xl font-semibold text-primary-950 dark:text-white">
        Send us a message
      </h2>
      <p className="mb-6 text-sm text-text-muted">We will respond as soon as we can.</p>

      {state.errors && (
        <p className="mb-5 rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          Please check the fields below and try again.
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Full name */}
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            Full name <span className="text-red-500">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            name="name"
            autoComplete="name"
            required
            className={inputClass}
          />
          <ValidationError field="name" errors={state.errors} className={fieldErrorClass} />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="contact-email" className={labelClass}>
            Email address <span className="text-red-500">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            name="email"
            autoComplete="email"
            required
            className={inputClass}
          />
          <ValidationError field="email" errors={state.errors} className={fieldErrorClass} />
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="contact-phone" className={labelClass}>
            Phone (optional)
          </label>
          <input
            id="contact-phone"
            type="tel"
            name="phone"
            autoComplete="tel"
            className={inputClass}
          />
        </div>

        {/* Subject */}
        <div>
          <label htmlFor="contact-subject" className={labelClass}>
            Subject (optional)
          </label>
          <input
            id="contact-subject"
            type="text"
            name="subject"
            className={inputClass}
          />
        </div>
      </div>

      {/* Message */}
      <div className="mt-5">
        <label htmlFor="contact-message" className={labelClass}>
          Your message <span className="text-red-500">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          className={inputClass}
        />
        <ValidationError field="message" errors={state.errors} className={fieldErrorClass} />
      </div>

      {/* Honeypot */}
      <input type="text" name="_gotcha" className="hidden" />

      <div className="mt-6">
        <Button type="submit" variant="purple" size="lg" disabled={state.submitting}>
          {state.submitting ? "Sending…" : "Send message"}
        </Button>
      </div>
    </form>
  );
}