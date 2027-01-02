"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { projects, type ProjectSlug } from "@/data/projects";
import { CURRENCIES, currencyForCountry, formatMoney, type Currency } from "@/lib/currency";
import { PartnershipSection } from "./PartnershipSection";

export function DonateExperience({ initialCurrency, currencyDetected, initialFrequency, initialProject }: {
  initialCurrency: Currency; currencyDetected: boolean; initialFrequency: string; initialProject: ProjectSlug;
}) {
  const [frequency, setFrequency] = useState(initialFrequency === "monthly" ? "monthly" : "once");
  const [currency, setCurrency] = useState<Currency>(initialCurrency);
  const [project, setProject] = useState<ProjectSlug>(initialProject);
  const [amount, setAmount] = useState("");
  const [name, setName] = useState(""); const [email, setEmail] = useState(""); const [phone, setPhone] = useState("");
  const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  // Locale fallback when the geo header was unavailable (e.g. local dev).
  useEffect(() => {
    if (currencyDetected) return;
    const region = navigator.language?.split("-")[1];
    const c = currencyForCountry(region);
    if (c) setCurrency(c);
  }, [currencyDetected]);

  const spec = CURRENCIES[currency];
  const value = Number(amount);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setError("");
    if (!Number.isFinite(value) || value < spec.min || value > spec.max) {
      setError(`Enter an amount between ${formatMoney(spec.min, currency)} and ${formatMoney(spec.max, currency)}.`); return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/donations/flutterwave", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ amount: value, currency, frequency, project, name, email, phone }) });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.link) throw new Error(data?.error || "Could not start checkout.");
      window.location.href = data.link;
    } catch (err) { setError(err instanceof Error ? err.message : "Could not start checkout."); setBusy(false); }
  }
  const input = "min-h-[52px] w-full rounded-xl border border-[#B9A8D4]/60 bg-white/80 px-4 py-3 text-base text-[#241038] outline-none focus:border-[#B57F1D] dark:border-white/15 dark:bg-white/5 dark:text-white";
  const label = "block text-xs font-bold uppercase tracking-wider text-[#241038]/70 dark:text-white/70";

  return <>
    <section className="relative overflow-hidden bg-[#F7F4FC] dark:bg-[#0c0617]">
      <div className="container-site grid items-center gap-8 py-10 sm:py-20 lg:grid-cols-2 lg:gap-10">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[.22em] text-[#B57F1D]">A charity built on hope</p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] text-[#241038] dark:text-white sm:text-6xl">
            Every gift<br />builds a <em className="text-[#B57F1D]">future</em>
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-[#3d3350] dark:text-white/75">
            Your kindness puts books in hands, roofs over classrooms, and care within reach — one life, one community, one future at a time.
          </p>
          <p className="mt-6 text-sm font-semibold text-[#241038] dark:text-white">Give today. Help someone tomorrow. Change a life.</p>
        </div>
        <div className="relative">
          <div className="relative ml-auto hidden aspect-[4/5] max-w-md overflow-hidden rounded-t-[999px] rounded-b-3xl lg:block">
            <Image src="/images/hero-children.jpg" alt="Children in school uniform supported through Luciana-Rev" fill priority sizes="(max-width:1024px) 100vw, 480px" className="object-cover object-top" />
          </div>
          <form ref={formRef} id="donate-form" onSubmit={submit}
            className="relative z-10 space-y-4 rounded-3xl border border-white/60 bg-white/70 p-6 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-[#241038]/80 sm:p-8 lg:absolute lg:-left-24 lg:top-1/2 lg:w-[26rem] lg:-translate-y-1/2">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[.22em] text-[#B57F1D]">Make a donation</p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-[#241038] dark:text-white">Give today.</h2>
            </div>
            <div className="grid grid-cols-2 gap-1 rounded-full bg-[#B9A8D4]/25 p-1" role="group" aria-label="Giving frequency">
              {[["once", "Give once"], ["monthly", "Monthly"]].map(([v, l]) =>
                <button key={v} type="button" aria-pressed={frequency === v} onClick={() => setFrequency(v)}
                  className={`min-h-[48px] rounded-full px-4 py-2.5 text-base font-bold ${frequency === v ? "bg-[#241038] text-white" : "text-[#241038]/70 dark:text-white/70"}`}>{l}</button>)}
            </div>
            <div>
              <label className={label} htmlFor="donate-amount">Amount ({currency})</label>
              <div className="mt-2 flex overflow-hidden rounded-xl border border-[#B9A8D4]/60 bg-white/80 focus-within:border-[#B57F1D] dark:border-white/15 dark:bg-white/5">
                <span className="flex items-center px-4 font-bold text-[#241038] dark:text-white">{spec.symbol}</span>
                <input id="donate-amount" className="min-h-[52px] w-full bg-transparent py-3 text-lg font-semibold text-[#241038] outline-none dark:text-white" type="number" inputMode="decimal"
                  min={spec.min} max={spec.max} step={currency === "NGN" ? 100 : "0.01"} value={amount} onChange={e => setAmount(e.target.value)} placeholder="Enter amount" required />
                <select aria-label="Currency" value={currency} onChange={e => setCurrency(e.target.value as Currency)}
                  className="min-h-[52px] bg-[#B9A8D4]/25 px-3 text-base font-bold text-[#241038] outline-none dark:text-white">
                  {(Object.keys(CURRENCIES) as Currency[]).map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <p className="mt-1.5 text-xs text-[#3d3350]/80 dark:text-white/60">Currency set from your location — change it any time.</p>
            </div>
            <div>
              <label className={label} htmlFor="donate-project">Support</label>
              <select id="donate-project" value={project} onChange={e => setProject(e.target.value as ProjectSlug)} className={`${input} mt-2`}>
                <option value="general">Where it is needed most</option>
                {projects.map(p => <option key={p.slug} value={p.slug}>{p.title}</option>)}
              </select>
            </div>
            <div><label className={label} htmlFor="donate-name">Full name</label>
              <input id="donate-name" className={`${input} mt-2`} required value={name} onChange={e => setName(e.target.value)} autoComplete="name" placeholder="Your full name" /></div>
            <div><label className={label} htmlFor="donate-email">Email address</label>
              <input id="donate-email" className={`${input} mt-2`} required type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" placeholder="you@example.com" /></div>
            <div><label className={label} htmlFor="donate-phone">Phone number (optional)</label>
              <input id="donate-phone" className={`${input} mt-2`} value={phone} onChange={e => setPhone(e.target.value)} autoComplete="tel" /></div>
            {frequency === "monthly" ? <p className="text-xs text-[#3d3350]/80 dark:text-white/60">Monthly giving completes as a recurring Flutterwave plan when the foundation plan is connected; otherwise this starts your first monthly gift.</p> : null}
            {currency === "NGN" ? <p className="text-xs leading-relaxed text-[#3d3350]/80 dark:text-white/60"><strong>Paying by USSD?</strong> Dial the code shown on your phone. If copy doesn’t work in an in-app browser, open checkout in your phone browser or type the code manually — it expires in about 5 minutes.</p> : null}
            {error ? <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-200">{error}</p> : null}
            <button disabled={busy} className="min-h-[52px] w-full rounded-full bg-[#B57F1D] px-6 py-3.5 text-base font-extrabold text-white disabled:opacity-60">
              {busy ? "Opening secure checkout…" : `Donate${value > 0 ? ` ${formatMoney(value, currency)}` : ""}${frequency === "monthly" ? " monthly" : ""} →`}
            </button>
            <p className="text-center text-xs text-[#3d3350]/80 dark:text-white/60">Secure donation via Flutterwave{currency === "NGN" ? " · Card, Bank Transfer, USSD" : " · Card"}</p>
          </form>
          <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-3xl lg:hidden">
            <Image src="/images/hero-children.jpg" alt="Children in school uniform supported through Luciana-Rev" fill sizes="100vw" className="object-cover object-top" />
          </div>
        </div>
      </div>
    </section>

    <PartnershipSection />

    <section className="bg-white py-14 dark:bg-[#150a28] sm:py-20">
      <div className="container-site">
        <p className="text-xs font-extrabold uppercase tracking-[.22em] text-[#B57F1D]">Where your gift goes</p>
        <h2 className="mt-2 font-display text-4xl font-semibold text-[#241038] dark:text-white">Ongoing Projects</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((p, i) => (
            <article key={p.slug} className={`overflow-hidden rounded-3xl border border-[#B9A8D4]/40 bg-[#F7F4FC] dark:border-white/10 dark:bg-white/5 ${i % 2 ? "lg:translate-y-6" : ""}`}>
              <div className="relative aspect-[4/3]"><Image src={p.image} alt={p.alt} fill sizes="(max-width:640px) 100vw, 300px" className="object-cover" /></div>
              <div className="p-5">
                <p className="text-[11px] font-extrabold uppercase tracking-[.18em] text-[#B57F1D]">{p.category}</p>
                <h3 className="mt-1 font-display text-xl font-semibold text-[#241038] dark:text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3d3350] dark:text-white/70">{p.line}</p>
                <button type="button" onClick={() => { setProject(p.slug); formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }); }}
                  className="mt-2 inline-flex min-h-[48px] items-center text-base font-bold text-[#241038] underline decoration-[#B57F1D] decoration-2 underline-offset-4 dark:text-white">
                  Support →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  </>;
}
