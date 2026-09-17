"use client";

import { useState } from "react";
import { faqs } from "@/data/faq";

export function FaqList() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="elevation-1 glass-card mx-auto mt-10 max-w-3xl divide-y divide-border-base rounded-2xl border border-border-base dark:divide-white/10 dark:border-white/10">
      {faqs.map((faq, index) => {
        const isOpen = open === index;
        return (
          <div key={faq.question}>
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : index)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-primary-950 transition-colors hover:bg-primary-50/60 dark:text-white dark:hover:bg-white/5 sm:px-6"
              >
                {faq.question}
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className={`h-5 w-5 shrink-0 text-gold-600 transition-transform dark:text-gold-400 ${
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
              <p className="px-5 pb-5 text-base leading-relaxed text-text-muted sm:px-6">
                {faq.answer}
              </p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}