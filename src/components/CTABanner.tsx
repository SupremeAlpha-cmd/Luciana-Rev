import Image from "next/image";
import { ButtonLink } from "./Button";
import { ShieldCheck } from "@phosphor-icons/react/dist/ssr";

export function CTABanner() {
  return (
    <section className="relative w-full overflow-hidden bg-primary-950 bg-subtle-grid py-20 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_45%_at_50%_0%,rgba(255,255,255,0.08),transparent_70%)]"
      />
      <div className="container-site relative z-10 flex flex-col items-center gap-8 text-center">
        <div className="relative h-14 w-14 overflow-hidden rounded-xl border border-white/15 bg-white p-1.5">
          <Image
            src="/images/logo.jpg"
            alt="Luciana-Rev Charity Foundation"
            width={56}
            height={56}
            className="h-full w-full object-contain"
          />
        </div>
        <div className="max-w-2xl space-y-3">
          <h2 className="font-display text-3xl font-normal text-white sm:text-4xl">
            Give today, help someone tomorrow, change a life
          </h2>
          <p className="text-base leading-relaxed text-white/80">
            Your generosity reaches people who need food, education, skills, or practical support. Every donation is documented and deployed with full accountability.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <ButtonLink href="/donate/" variant="gold" size="lg">
            Donate now
          </ButtonLink>
          <ButtonLink href="/volunteer/" variant="outlineWhite" size="lg">
            Become a volunteer
          </ButtonLink>
        </div>

        <div className="flex items-center gap-2 text-xs font-medium text-white/75">
          <ShieldCheck size={16} weight="regular" className="text-gold-300" />
          <span>CAC Registered Non-Profit · Verified Field Aid · Full Transparency</span>
        </div>
      </div>
    </section>
  );
}
