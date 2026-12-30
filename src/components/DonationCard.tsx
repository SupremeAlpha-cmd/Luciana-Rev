"use client";

import { useState } from "react";
import Link from "next/link";

const amounts = [5000, 10000, 25000, 50000];

/* Giving card matching the approved mockup. Wiring unchanged:
   hands amount/frequency to /donate/ (Flutterwave activates there). */
export function DonationCard() {
  const [frequency, setFrequency] = useState<"monthly" | "once">("monthly");
  const [amount, setAmount] = useState<number | null>(25000);
  const [other, setOther] = useState("");

  const chosen = other ? Number(other) : amount;
  const href =
    chosen && chosen > 0
      ? `/donate/?amount=${chosen}&frequency=${frequency}`
      : `/donate/?frequency=${frequency}`;

  return (
    <div className="give">
      <div role="group" aria-label="Giving frequency" className="toggle">
        {(
          [
            { value: "monthly", label: "Monthly" },
            { value: "once", label: "Give Once" },
          ] as const
        ).map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={frequency === option.value}
            onClick={() => setFrequency(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>

      <span className="lab" id="donation-amount-label">
        Choose an amount to give
      </span>
      <div className="amounts" role="group" aria-labelledby="donation-amount-label">
        {amounts.map((value) => {
          const selected = !other && amount === value;
          return (
            <button
              key={value}
              type="button"
              aria-pressed={selected}
              onClick={() => {
                setAmount(value);
                setOther("");
              }}
            >
              ₦{value.toLocaleString("en-NG")}
            </button>
          );
        })}
      </div>

      <label className="other">
        <span aria-hidden="true">₦</span>
        <span className="sr-only">Other amount in naira</span>
        <input
          inputMode="numeric"
          min={100}
          step={100}
          type="number"
          value={other}
          onChange={(event) => setOther(event.target.value)}
          placeholder="Other amount"
        />
      </label>

      <p className="impact">
        Your generosity can help us reach someone who needs food, education,
        skills, encouragement or practical support.
      </p>

      <Link href={href} className="btn-gold">
        Donate
        {chosen && chosen > 0
          ? ` ₦${chosen.toLocaleString("en-NG")}${frequency === "monthly" ? " monthly" : ""}`
          : ""}
      </Link>

      <p className="note">Secure giving via Flutterwave · Card, Bank Transfer, USSD</p>
    </div>
  );
}
