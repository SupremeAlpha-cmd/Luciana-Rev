"use client";

import { useState } from "react";
import { faqs } from "@/data/faq";

export function FaqList() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mx-auto mt-10 max-w-3xl divide-y divide-primary-100 rounded-2xl border border-primary-100 bg-white shadow-sm">
      {faqs.map((faq, index) => {
        const isOpen = open === index;
        return (
          <div key={faq.question}>
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : index)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-primary-900 hover:bg-primary-50/60 sm:px-6"
              >
                {faq.question}
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className={`h-5 w-5 shrink-0 text-gold-600 transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
            </h3>
            {isOpen ? (
              <p className="px-5 pb-5 text-base leading-relaxed text-ink/75 sm:px-6">
                {faq.answer}
              </p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}