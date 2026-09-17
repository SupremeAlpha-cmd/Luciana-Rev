"use client";

import { useForm, ValidationError } from "@formspree/react";
import { forms } from "@/data/site";
import { Button } from "./Button";

export function NewsletterForm() {
  const [state, handleSubmit] = useForm(forms.newsletter);

  if (state.succeeded) {
    return (
      <div className="rounded-2xl border border-white/10 bg-primary-850 p-6 sm:p-8 dark:bg-primary-900">
        <div className="flex flex-col items-center gap-3 py-4 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-500 text-2xl text-primary-950">
            ✓
          </div>
          <h2 className="font-display text-xl font-semibold text-white">You&apos;re subscribed!</h2>
          <p className="text-sm text-white/90">
            Thank you — you&apos;ll receive our latest news and stories of hope.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-primary-850 p-6 sm:p-8 dark:bg-primary-900">
      <h2 className="font-display text-xl font-semibold text-white">Newsletter</h2>
      <p className="mt-2 text-sm text-white/90">
        Subscribe to receive news and stories of hope.
      </p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
        {/* Hidden subject */}
        <input type="hidden" name="_subject" value="Newsletter subscription — LUCIANA-REV" />

        {/* Email */}
        <div>
          <label htmlFor="newsletter-email" className="mb-1.5 block text-sm font-medium text-white">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            name="email"
            autoComplete="email"
            required
            placeholder="you@example.org"
            className="w-full rounded-xl border border-white/20 bg-white px-5 py-3 text-sm text-primary-950 placeholder:text-gray-500 focus:outline-2 focus:outline-gold-400 aria-[invalid=true]:border-red-400"
          />
          <ValidationError
            field="email"
            errors={state.errors}
            className="mt-1.5 text-xs font-medium text-gold-200"
          />
        </div>

        {/* Consent checkbox */}
        <label className="flex cursor-pointer items-start gap-3 text-sm text-white/90">
          <input
            type="checkbox"
            name="consent"
            value="yes"
            required
            className="mt-1 h-4 w-4 rounded accent-gold-500"
          />
          <span>I consent to receive emails from the foundation about its work (required).</span>
        </label>

        {/* Form-level errors */}
        {state.errors && (
          <p className="text-xs font-medium text-gold-200">
            Please fix the errors above and try again.
          </p>
        )}

        {/* Honeypot */}
        <input type="text" name="_gotcha" className="hidden" />

        <Button type="submit" variant="gold" disabled={state.submitting}>
          {state.submitting ? "Subscribing…" : "Subscribe"}
        </Button>
      </form>
    </div>
  );
}