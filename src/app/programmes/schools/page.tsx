import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { SchoolCards } from "@/components/SchoolCards";
import { BookOpen } from "@phosphor-icons/react/dist/ssr";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Foundation Schools — Revlucy & Solid Foundation",
  description:
    "Explore educational institutions owned and operated by LUCIANA-REV Charity Foundation: Revlucy International School and Solid Foundation.",
  path: "/programmes/schools/",
});

export default function SchoolsPage() {
  return (
    <main className="py-16 sm:py-24">
      <div className="container-site">
        <div className="mb-6 flex items-center gap-2 text-sm font-semibold text-text-muted">
          <Link
            href="/programmes/"
            className="transition-colors hover:text-primary-700 dark:hover:text-gold-400"
          >
            Our Programmes
          </Link>
          <span>/</span>
          <Link
            href="/programmes/child-support-education/"
            className="transition-colors hover:text-primary-700 dark:hover:text-gold-400"
          >
            Child Support &amp; Education
          </Link>
          <span>/</span>
          <span className="font-bold text-primary-950 dark:text-white">Foundation Schools</span>
        </div>

        <SectionHeading
          eyebrow="Educational Institutions"
          title="Schools Owned by the Foundation"
          description="We believe every child deserves access to a solid moral and academic foundation. LUCIANA-REV Charity Foundation proudly owns and operates schools dedicated to nurturing vulnerable children into confident, self-reliant future leaders."
        />

        {/* 2 School Cards */}
        <div className="mt-14">
          <SchoolCards />
        </div>

        {/* Institutional Mission Banner */}
        <div className="elevation-1 glass-card mx-auto mt-16 max-w-4xl rounded-3xl border border-border-base p-8 text-center sm:p-12 dark:border-white/10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-800 text-gold-400 shadow-md">
            <BookOpen className="h-7 w-7" />
          </div>
          <h3 className="mt-4 font-display text-2xl font-bold text-primary-950 sm:text-3xl dark:text-white">
            Transforming Communities Through Education
          </h3>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-text-muted">
            Education is the ultimate antidote to poverty and hardship. Through Revlucy International School and Solid Foundation, we ensure children from underprivileged backgrounds receive high-standard instruction, learning materials, and mentorship.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/donate/"
              className="rounded-xl bg-gold-500 px-6 py-3 text-sm font-bold text-primary-950 shadow-sm transition-all hover:bg-gold-400 hover:shadow-md"
            >
              Support Foundation Education
            </Link>
            <Link
              href="/programmes/"
              className="rounded-xl border border-primary-800/30 px-6 py-3 text-sm font-semibold text-primary-950 transition-colors hover:bg-primary-50 dark:border-white/20 dark:text-white dark:hover:bg-white/10"
            >
              ← Back to All Programmes
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
