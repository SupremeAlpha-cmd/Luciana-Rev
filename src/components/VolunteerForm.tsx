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
  const { status, notConnected, submit } = useFormSubmit(forms.volunteer);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [availability, setAvailability] = useState("");
  const [error, setError] = useState("");

  const toggle = (item: string) =>
    setSelected((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item],
    );

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    void submit({
      _subject: "Volunteer application",
      name,
      email: `${name} <${email}>`,
      reply_to: email,
      phone,
      location,
      interests: selected.join(", "),
      availability,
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
        Volunteer application
      </h2>
      <p className="mb-6 text-sm text-ink/70">
        Let us know about you and how you would like to help.
      </p>
      {notConnected ? (
        <p className="mb-6 rounded-lg bg-gold-50 px-4 py-2.5 text-sm text-gold-800">
          This form is not connected yet. Add your form endpoint in{" "}
          <code className="font-mono">src/data/site.ts</code> to receive
          applications.
        </p>
      ) : null}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="volunteer-name" className={labelClass}>
            Full name
          </label>
          <input
            id="volunteer-name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="volunteer-email" className={labelClass}>
            Email address
          </label>
          <input
            id="volunteer-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="volunteer-phone" className={labelClass}>
            Phone
          </label>
          <input
            id="volunteer-phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="volunteer-location" className={labelClass}>
            Location / State (optional)
          </label>
          <input
            id="volunteer-location"
            type="text"
            autoComplete="address-level1"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <fieldset className="mt-6">
        <legend className="mb-3 text-sm font-medium text-primary-900">
          Areas you can help with
        </legend>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {interests.map((item) => (
            <label
              key={item}
              className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-colors ${
                selected.includes(item)
                  ? "border-primary-500 bg-primary-50 text-primary-900"
                  : "border-primary-200 text-ink/80 hover:border-primary-300"
              }`}
            >
              <input
                type="checkbox"
                checked={selected.includes(item)}
                onChange={() => toggle(item)}
                className="h-4 w-4 rounded accent-gold-600"
              />
              {item}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6">
        <label htmlFor="volunteer-availability" className={labelClass}>
          Availability (optional)
        </label>
        <textarea
          id="volunteer-availability"
          rows={3}
          value={availability}
          onChange={(e) => setAvailability(e.target.value)}
          className={inputClass}
          placeholder="e.g. Weekend availability, a few hours a week…"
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
          {status === "submitting" ? "Submitting…" : "Submit application"}
        </Button>
      </div>
      <FormStatus
        status={status}
        success="Thank you for offering to help. We'll be in touch."
        error="Something went wrong. Please try again."
      />
    </form>
  );
}