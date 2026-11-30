import { ButtonLink } from "@/components/Button";
import { registration } from "@/data/site";
import { CheckCircle, Globe, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import { HeroImageCarousel, HeroMobileBackground } from "./HeroImageCarousel";

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-canvas border-b border-border-base">
      <HeroMobileBackground />

      <div className="container-site relative z-10 grid grid-cols-1 items-center gap-12 py-12 lg:grid-cols-12 lg:py-20">
        <div className="space-y-6 lg:col-span-7">
          <h1 className="font-display text-4xl font-normal leading-[1.12] tracking-tight text-text-main sm:text-5xl lg:text-[56px]">
            Giving hope, changing lives, and restoring human dignity
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-text-muted sm:text-lg">
            At <span className="font-medium text-text-main">Luciana-Rev Charity Foundation</span>, we
            stand with widows, vulnerable children, struggling families, and marginalised communities
            across Nigeria and beyond.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <ButtonLink href="/donate/" variant="gold" size="lg">
              Donate now
            </ButtonLink>
            <ButtonLink href="/programmes/" variant="outlinePrimary" size="lg">
              Our programmes
            </ButtonLink>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-2 text-xs font-medium text-text-muted">
            <div className="flex items-center gap-1.5">
              <ShieldCheck size={16} weight="regular" className="text-primary-700 dark:text-gold-400" />
              <span>Certified CAC Trustees</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle size={16} weight="regular" className="text-primary-700 dark:text-gold-400" />
              <span>Strict Transparency</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Globe size={16} weight="regular" className="text-primary-700 dark:text-gold-400" />
              <span>National &amp; Global Vision</span>
            </div>
          </div>
        </div>

        <div className="relative hidden lg:block lg:col-span-5" id="hero-showcase">
          <HeroImageCarousel />
        </div>
      </div>

      {/* Trust Ribbon */}
      <div className="bg-primary-950 bg-subtle-grid py-8 text-white">
        <div className="container-site grid grid-cols-2 gap-6 lg:grid-cols-4">
          {[
            { heading: `CAC: ${registration.number}`, sub: `Incorporated ${registration.date}` },
            { heading: "Two pillars", sub: "Relief & sustainable empowerment" },
            { heading: "Zero tolerance", sub: "For misappropriation & waste" },
            { heading: "Global reach", sub: "Local roots, diaspora alliances" },
          ].map(({ heading, sub }) => (
            <div key={heading} className="flex flex-col gap-1">
              <span className="font-display text-lg font-normal text-gold-300">{heading}</span>
              <span className="text-xs text-white/75">{sub}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
