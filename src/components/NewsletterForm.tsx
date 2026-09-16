"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { forms } from "@/data/site";
import { useFormSubmit } from "@/hooks/useFormSubmit";
import { Button } from "./Button";
import { FormStatus } from "./FormStatus";

export function NewsletterForm() {
  const { status, notConnected, submit } = useFormSubmit(forms.newsletter);
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [emailError, setEmailError] = useState("");

  const validate = () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError("Please enter a valid email address.");
      return false;
    }
    setEmailError("");
    return true;
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;
    void submit({
      _subject: "Newsletter subscription",
      email,
      consent,
      _gotcha: "",
    });
  };

  return (
    <div className="rounded-2xl bg-primary-700 p-6 sm:p-8">
      <h2 className="font-display text-xl font-semibold text-white">
        Newsletter
      </h2>
      <p className="mt-2 text-sm text-white/75">
        Subscribe to receive news and stories of hope.
      </p>
      {notConnected ? (
        <p className="mt-4 rounded-lg bg-white/10 px-4 py-2.5 text-xs text-white/80">
          This form is not connected yet. Add your form endpoint in{" "}
          <code className="font-mono text-gold-300">src/data/site.ts</code>.
        </p>
      ) : null}
      <form onSubmit={onSubmit} className="mt-5 space-y-4" noValidate>
        <div>
          <label
            htmlFor="newsletter-email"
            className="mb-1.5 block text-sm font-medium text-white"
          >
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-full border border-white/20 bg-white px-5 py-3 text-sm text-ink placeholder:text-ink/40 focus:outline-2 focus:outline-gold-400"
            placeholder="you@example.org"
            aria-invalid={emailError ? true : undefined}
            aria-describedby={emailError ? "newsletter-email-error" : undefined}
          />
          {emailError ? (
            <p
              id="newsletter-email-error"
              className="mt-1.5 text-sm text-gold-200"
            >
              {emailError}
            </p>
          ) : null}
        </div>
        <label className="flex items-start gap-3 text-sm text-white/80">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1 h-4 w-4 rounded accent-gold-500"
            required
          />
          <span>
            I consent to receive emails from the foundation about its work
            (required).
          </span>
        </label>
        <Button
          type="submit"
          variant="gold"
          disabled={notConnected || status === "submitting"}
        >
          {status === "submitting" ? "Subscribing…" : "Subscribe"}
        </Button>
        <FormStatus
          status={status}
          success="Thank you — you're subscribed."
          error="Something went wrong. Please try again."
        />
      </form>
    </div>
  );
}