import { SectionHeading } from "@/components/SectionHeading";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Impact",
  description:
    "Every act of kindness matters — the impact of LUCIANA-REV CHARITY FOUNDATION, reported with verified figures only.",
  path: "/impact/",
});

export default function ImpactPage() {
  return (
    <main className="py-16 sm:py-24">
      <div className="container-site">
        <SectionHeading
          eyebrow="Our Impact"
          title="Every Act of Kindness Matters"
        />

        <div className="prose-site mx-auto mt-12 max-w-2xl text-center">
          <p className="text-lg leading-relaxed text-text-muted">
            We believe impact is not only measured by numbers.
          </p>
          
          <div className="my-12 space-y-4 font-display text-2xl font-semibold italic text-gold-700 dark:text-gold-400">
            <p>It is measured by the widow who receives hope.</p>
            <p>The child who gets an opportunity to learn.</p>
            <p>The family that receives help during a difficult period.</p>
            <p>The woman who learns a skill and starts building her own livelihood.</p>
            <p>The community that discovers that it has not been forgotten.</p>
          </div>

          <p className="mt-8 text-lg leading-relaxed text-text-muted">
            As our programmes develop, we will publish verified information about
            our projects and the people reached.
          </p>
          
          <div className="elevation-1 glass-card mt-8 rounded-2xl p-6">
            <p className="font-bold text-primary-950 dark:text-white mb-0">
              We will never publish made-up numbers. Our impact figures will be
              based on our actual work.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}