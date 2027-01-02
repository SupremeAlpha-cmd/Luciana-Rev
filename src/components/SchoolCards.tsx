import Image from "next/image";
import Link from "next/link";
import { foundationSchools } from "@/data/schools";
import { GraduationCap, CheckCircle as CheckCircle2, ShieldCheck } from "@phosphor-icons/react/dist/ssr";

export function SchoolCards() {
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
      {foundationSchools.map((school) => (
        <div
          key={school.id}
          className="elevation-1 glass-card group flex flex-col overflow-hidden rounded-3xl border border-border-base transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl dark:border-white/10"
        >
          {/* School Image Header */}
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-primary-950">
            <Image
              src={school.image}
              alt={school.name}
              fill
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
            <div className="absolute top-4 left-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-500/90 px-3.5 py-1 text-xs font-bold text-primary-950 shadow-md backdrop-blur-md">
                <ShieldCheck className="h-3.5 w-3.5" />
                {school.badge}
              </span>
            </div>
            <div className="absolute bottom-4 left-4 right-4">
              <span className="text-xs font-semibold tracking-wider text-gold-300 uppercase">
                {school.tagline}
              </span>
              <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                {school.name}
              </h3>
            </div>
          </div>

          {/* Body Content */}
          <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
            <div className="space-y-4">
              <p className="text-base leading-relaxed text-text-muted">
                {school.description}
              </p>

              <div className="pt-2">
                <h4 className="flex items-center gap-2 text-xs font-bold tracking-widest text-primary-800 uppercase dark:text-gold-400">
                  <GraduationCap className="h-4 w-4 text-gold-500" />
                  Key Educational Pillars
                </h4>
                <ul className="mt-3 space-y-2">
                  {school.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-text-muted">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-600 dark:text-gold-400" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border-base pt-6 dark:border-white/10">
              <Link
                href="/donate/"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-primary-800 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-primary-900 dark:bg-primary-700 dark:hover:bg-primary-600"
              >
                Sponsor a Child
              </Link>
              <Link
                href="/contact/"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-primary-800/30 px-4 py-2.5 text-sm font-semibold text-primary-950 transition-colors hover:bg-primary-50 dark:border-white/20 dark:text-white dark:hover:bg-white/10"
              >
                Inquire About {school.name} →
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
