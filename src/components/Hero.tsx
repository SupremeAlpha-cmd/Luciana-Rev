import Link from "next/link";
import { ButtonLink } from "@/components/Button";
import { registration } from "@/data/site";
import { ShieldCheck, Globe, CheckCircle2 } from "lucide-react";
import { HeroImageCarousel, HeroMobileBackground } from "./HeroImageCarousel";

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-primary-50/70 via-canvas to-canvas dark:from-primary-950/60 dark:via-canvas dark:to-canvas">
      {/* Mobile background carousel (reduced opacity) */}
      <HeroMobileBackground />

      {/* Ambient background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 h-[28rem] w-[28rem] rounded-full bg-gold-200/30 blur-3xl dark:bg-gold-500/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -right-32 h-[32rem] w-[32rem] rounded-full bg-primary-200/25 blur-3xl dark:bg-primary-600/15"
      />

      <div className="container-site relative z-10 grid grid-cols-1 items-center gap-16 pt-8 pb-16 lg:grid-cols-12 lg:pt-12 lg:pb-24">
        {/* ── Left Column: Editorial Headline ── */}
        <div className="space-y-8 lg:col-span-7">
          {/* Display Headline — Playfair Display, high contrast */}
          <h1 className="font-display text-[38px] font-bold leading-[44px] tracking-[-0.01em] text-primary-950 sm:text-[48px] sm:leading-[56px] lg:text-[56px] lg:leading-[64px] lg:tracking-[-0.02em] dark:text-white">
            Giving Hope.{" "}
            <span className="italic text-gold-600 dark:text-gold-400">Changing&nbsp;Lives.</span>
            <br className="hidden sm:block" /> Restoring Human Dignity.
          </h1>

          <p className="max-w-xl text-[17px] leading-[28px] text-text-muted">
            At <strong className="font-semibold text-text-main">LUCIANA-REV CHARITY FOUNDATION</strong>, we believe
            every person deserves dignity, compassion, and an opportunity to thrive. We stand with
            widows, vulnerable children, struggling families, and marginalised communities across
            Nigeria and beyond.
          </p>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <ButtonLink href="/programmes/" variant="primary" size="lg">
              Explore Our Programmes
            </ButtonLink>
            <ButtonLink href="/about/" variant="outlinePrimary" size="lg">
              Our Mission
            </ButtonLink>
            <ButtonLink href="/get-involved/" variant="outlinePrimary" size="lg">
              Get Involved
            </ButtonLink>
            <Link
              href="/donate/"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-[14px] font-bold text-gold-700 transition-colors hover:text-gold-800 dark:text-gold-400 dark:hover:text-gold-300"
            >
              Support Our Cause →
            </Link>
          </div>

          {/* Trust Badges row */}
          <div className="flex flex-wrap items-center gap-6 pt-2 text-[12px] font-semibold text-text-muted">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-gold-600 dark:text-gold-400" />
              <span>Certified CAC Trustees</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-gold-600 dark:text-gold-400" />
              <span>Strict Transparency</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Globe className="h-4 w-4 text-gold-600 dark:text-gold-400" />
              <span>National &amp; Global Vision</span>
            </div>
          </div>
        </div>

        {/* ── Right Column: Image Showcase Carousel (Desktop only) ── */}
        <div className="relative hidden lg:block lg:col-span-5" id="hero-showcase">
          <HeroImageCarousel />
        </div>
      </div>

      {/* ── Stats Ribbon — Deep purple bar with high-contrast text ── */}
      <div className="border-y border-black/10 bg-primary-950 py-10 shadow-xl dark:border-white/10 dark:bg-[#080311]">
        <div className="container-site grid grid-cols-2 gap-8 text-center lg:grid-cols-4 lg:text-left">
          {[
            { heading: `CAC: ${registration.number}`, sub: `Incorporated ${registration.date}` },
            { heading: "Two Pillars", sub: "Relief & Sustainable Empowerment" },
            { heading: "Zero Tolerance", sub: "For Misappropriation & Waste" },
            { heading: "Global Reach", sub: "Local Roots, Diaspora Alliances" },
          ].map(({ heading, sub }) => (
            <div key={heading} className="flex flex-col gap-1">
              <span className="font-display text-xl font-bold text-gold-300 dark:text-gold-400">{heading}</span>
              <span className="text-[13px] font-medium text-white/85">{sub}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}