"use client";

import { useForm, ValidationError } from "@formspree/react";
import { forms } from "@/data/site";
import { Button } from "./Button";

const inputClass =
  "w-full rounded-xl border border-border-base bg-surface px-4 py-3 text-sm text-text-main placeholder:text-text-muted/60 focus:outline-2 focus:outline-gold-500 aria-[invalid=true]:border-red-400 aria-[invalid=true]:bg-red-50 dark:border-white/15 dark:focus:outline-gold-400";
const labelClass = "mb-1.5 block text-sm font-semibold text-primary-950 dark:text-white";
const fieldErrorClass = "mt-1.5 text-xs font-medium text-red-600 dark:text-red-400";

const interests = [
  "Community projects",
  "Fundraising",
  "Events",
  "Administrative support",
  "Skills training",
  "Outreach",
  "Communications",
  "Professional services",
];

export function VolunteerForm() {
  const [state, handleSubmit] = useForm(forms.volunteer);

  if (state.succeeded) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-green-200 bg-green-50/80 p-10 text-center dark:border-green-800/40 dark:bg-green-950/30">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-3xl dark:bg-green-900/50">
          ✓
        </div>
        <h2 className="font-display text-2xl font-semibold text-green-900 dark:text-green-300">
          Application received!
        </h2>
        <p className="max-w-sm text-sm text-green-800 dark:text-green-200">
          Thank you for offering to help. We&apos;ve received your application and will be in touch soon.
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
      {/* Hidden subject so Formspree inbox shows the form type */}
      <input type="hidden" name="_subject" value="Volunteer application — LUCIANA-REV" />

      <h2 className="mb-1 font-display text-2xl font-semibold text-primary-950 dark:text-white">
        Volunteer application
      </h2>
      <p className="mb-6 text-sm text-text-muted">
        Let us know about you and how you would like to help.
      </p>

      {state.errors && (
        <p className="mb-5 rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          Please check the fields below and try again.
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div>
          <label htmlFor="vol-name" className={labelClass}>
            Full name <span className="text-red-500">*</span>
          </label>
          <input
            id="vol-name"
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
          <label htmlFor="vol-email" className={labelClass}>
            Email address <span className="text-red-500">*</span>
          </label>
          <input
            id="vol-email"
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
          <label htmlFor="vol-phone" className={labelClass}>
            Phone
          </label>
          <input
            id="vol-phone"
            type="tel"
            name="phone"
            autoComplete="tel"
            className={inputClass}
          />
          <ValidationError field="phone" errors={state.errors} className={fieldErrorClass} />
        </div>

        {/* Location */}
        <div>
          <label htmlFor="vol-location" className={labelClass}>
            Location / State (optional)
          </label>
          <input
            id="vol-location"
            type="text"
            name="location"
            autoComplete="address-level1"
            className={inputClass}
          />
        </div>
      </div>

      {/* Interests */}
      <fieldset className="mt-6">
        <legend className="mb-3 text-sm font-semibold text-primary-950 dark:text-white">
          Areas you can help with
        </legend>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {interests.map((item) => (
            <label
              key={item}
              className="flex cursor-pointer items-center gap-3 rounded-xl border border-border-base bg-surface px-4 py-3 text-sm font-medium text-text-main transition-colors has-[:checked]:border-gold-500 has-[:checked]:bg-primary-50 has-[:checked]:text-primary-950 dark:border-white/10 dark:has-[:checked]:bg-white/10 dark:has-[:checked]:text-white hover:border-gold-500/50"
            >
              <input
                type="checkbox"
                name="interests"
                value={item}
                className="h-4 w-4 rounded accent-gold-600 dark:accent-gold-500"
              />
              {item}
            </label>
          ))}
        </div>
      </fieldset>

      {/* Availability */}
      <div className="mt-6">
        <label htmlFor="vol-availability" className={labelClass}>
          Availability (optional)
        </label>
        <textarea
          id="vol-availability"
          name="availability"
          rows={3}
          className={inputClass}
          placeholder="e.g. Weekends, a few hours a week…"
        />
      </div>

      {/* Honeypot */}
      <input type="text" name="_gotcha" className="hidden" />

      <div className="mt-6">
        <Button type="submit" variant="purple" size="lg" disabled={state.submitting}>
          {state.submitting ? "Submitting…" : "Submit application"}
        </Button>
      </div>
    </form>
  );
}