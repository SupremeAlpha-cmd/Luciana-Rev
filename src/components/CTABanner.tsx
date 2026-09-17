import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "./Button";
import { ShieldCheck } from "lucide-react";

export function CTABanner() {
  return (
    <section className="relative w-full overflow-hidden bg-primary-950 py-24">
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-[24rem] w-[40rem] -translate-x-1/2 rounded-full bg-gold-500/10 blur-3xl"
      />
      <div className="container-site relative z-10 flex flex-col items-center gap-10 text-center">
        <div className="relative h-16 w-16 overflow-hidden rounded-2xl border border-gold-400/30 bg-white p-2 shadow-xl shadow-gold-500/10">
          <Image
            src="/images/logo.jpg"
            alt="Luciana-Rev Charity Foundation"
            width={56}
            height={56}
            className="h-full w-full object-contain"
          />
        </div>
        <div className="max-w-3xl space-y-4">
          <h2 className="font-display text-[30px] font-bold leading-[36px] text-white sm:text-[40px] sm:leading-[48px]">
            Give today. Help someone tomorrow.{" "}
            <span className="italic text-gold-400">Change a life.</span>
          </h2>
          <p className="text-[17px] leading-[28px] text-white/90">
            Your generosity reaches people who need food, education, skills, encouragement or
            practical support. Every donation is documented and deployed with full accountability.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <ButtonLink href="/donate/" variant="gold" size="lg">
            Donate Now
          </ButtonLink>
          <ButtonLink href="/volunteer/" variant="outlineWhite" size="lg">
            Become a Volunteer
          </ButtonLink>
          <ButtonLink href="/partner/" variant="outlineWhite" size="lg">
            Partner With Us
          </ButtonLink>
        </div>

        <div className="flex items-center gap-2 text-[12px] font-semibold text-white/75">
          <ShieldCheck className="h-4 w-4 text-gold-400" />
          CAC Registered Non-Profit · 100% Verified Field Aid · Full Transparency
        </div>
      </div>
    </section>
  );
}