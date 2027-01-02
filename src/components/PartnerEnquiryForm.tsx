"use client";

import { useForm, ValidationError } from "@formspree/react";
import { forms, contact } from "@/data/site";
import { projects } from "@/data/projects";
import { partnerTypes } from "./PartnershipSection";

const input =
  "min-h-[52px] w-full rounded-xl border border-[#b9a8d4]/60 bg-white px-4 py-3 text-base text-[#241038] outline-none focus:border-[#b57f1d] dark:border-white/15 dark:bg-white/5 dark:text-white";
const label = "mb-1.5 block text-sm font-bold text-[#241038] dark:text-white";
const err = "mt-1.5 text-sm font-medium text-red-600 dark:text-red-400";

export function PartnerEnquiryForm({ initialProject = "general", initialType }: { initialProject?: string; initialType?: string }) {
  const [state, handleSubmit] = useForm(forms.contact);

  if (state.succeeded) {
    return (
      <div className="rounded-3xl border border-[#b9a8d4]/40 bg-[#f7f4fc] p-8 text-center dark:border-white/10 dark:bg-white/5 sm:p-10">
        <h2 className="font-display text-3xl font-semibold text-[#241038] dark:text-white">Thank you.</h2>
        <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-[#3d3350] dark:text-white/75">
          Your partnership enquiry is in. We&apos;ll reply to start the conversation.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-3xl border border-[#b9a8d4]/40 bg-white/80 p-6 shadow-xl backdrop-blur dark:border-white/10 dark:bg-white/5 sm:p-8">
      <input type="hidden" name="_subject" value="Partnership enquiry — LUCIANA-REV" />
      <input type="hidden" name="enquiry_type" value="partnership" />
      <h2 className="font-display text-3xl font-semibold text-[#241038] dark:text-white">Start the conversation</h2>
      <p className="mt-2 text-base text-[#3d3350] dark:text-white/70">
        Tell us who you are and how you&apos;d like to partner. Prefer email?{" "}
        <a className="inline-flex min-h-[48px] items-center break-all font-bold underline decoration-[#b57f1d] decoration-2 underline-offset-4" href={`mailto:${contact.email}?subject=Partnership%20enquiry%20—%20LUCIANA-REV`}>
          {contact.email}
        </a>
      </p>

      {state.errors ? (
        <p className="mt-5 rounded-lg bg-red-50 px-4 py-3 text-base font-medium text-red-700 dark:bg-red-950/40 dark:text-red-200">
          Please check the fields below and try again.
        </p>
      ) : null}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="partner-org">Organisation / group (if any)</label>
          <input id="partner-org" name="organisation" className={input} autoComplete="organization" placeholder="Your organisation" />
        </div>
        <div>
          <label className={label} htmlFor="partner-name">Your name *</label>
          <input id="partner-name" name="name" required className={input} autoComplete="name" placeholder="Full name" />
          <ValidationError field="name" errors={state.errors} className={err} />
        </div>
        <div>
          <label className={label} htmlFor="partner-email">Email address *</label>
          <input id="partner-email" name="email" type="email" required className={input} autoComplete="email" placeholder="you@example.com" />
          <ValidationError field="email" errors={state.errors} className={err} />
        </div>
        <div>
          <label className={label} htmlFor="partner-phone">Phone (optional)</label>
          <input id="partner-phone" name="phone" type="tel" className={input} autoComplete="tel" placeholder="Phone number" />
        </div>
        <div>
          <label className={label} htmlFor="partner-type">Partnership type</label>
          <select id="partner-type" name="partner_type" className={input} defaultValue={partnerTypes.find((t) => t.slug === initialType)?.title ?? partnerTypes[0].title}>
            {partnerTypes.map((t) => <option key={t.title} value={t.title}>{t.title}</option>)}
            <option value="Other">Other</option>
          </select>
        </div>
        <div>
          <label className={label} htmlFor="partner-project">Project interest</label>
          <select id="partner-project" name="project_interest" className={input} defaultValue={initialProject}>
            <option value="general">Where it is needed most</option>
            {projects.map((p) => <option key={p.slug} value={p.slug}>{p.title}</option>)}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label className={label} htmlFor="partner-message">How would you like to partner? *</label>
        <textarea id="partner-message" name="message" required rows={5} className={`${input} min-h-[140px]`} placeholder="Tell us about your organisation, what you can offer, and any timeline." />
        <ValidationError field="message" errors={state.errors} className={err} />
      </div>

      <input type="text" name="_gotcha" className="hidden" />
      <button type="submit" disabled={state.submitting}
        className="mt-6 min-h-[52px] w-full rounded-full bg-[#b57f1d] px-8 text-base font-extrabold text-white transition-colors hover:bg-[#241038] disabled:opacity-60 sm:w-auto">
        {state.submitting ? "Sending…" : "Send partnership enquiry →"}
      </button>
    </form>
  );
}
