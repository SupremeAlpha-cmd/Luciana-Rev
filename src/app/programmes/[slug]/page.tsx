import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTABanner } from "@/components/CTABanner";
import { PageIntro } from "@/components/PageIntro";
import { SchoolCards } from "@/components/SchoolCards";
import { programmes } from "@/data/programmes";
import { pageMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return programmes.map((programme) => ({ slug: programme.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const programme = programmes.find((p) => p.slug === slug);
  if (!programme) return {};
  return pageMetadata({
    title: programme.title,
    description: programme.summary,
    path: `/programmes/${slug}/`,
  });
}

export default async function ProgrammePage({ params }: Props) {
  const { slug } = await params;
  const programme = programmes.find((p) => p.slug === slug);
  if (!programme) return notFound();

  return (
    <>
      <PageIntro eyebrow="Our Programmes" title={programme.title}>
        <p>{programme.intro}</p>
      </PageIntro>

      <section className="py-14 sm:py-16">
        <div className="container-site">
          <div className="prose-site mx-auto max-w-4xl">
            {programme.sections.map((section) => (
              <div key={section.heading}>
                <h2>{section.heading}</h2>
                {section.body.split("\n\n").map((para) => (<p key={para.slice(0,40)}>{para}</p>))}
                {section.items ? (
                  <ul>
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
            {slug === "child-support-education" && (
              <div className="my-14 not-prose">
                <div className="mb-8 rounded-2xl border border-gold-500/20 bg-gold-50/50 p-6 dark:bg-gold-950/20">
                  <span className="text-xs font-bold tracking-widest text-gold-800 uppercase dark:text-gold-400">
                    Foundation-Owned Institutions
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-primary-950 dark:text-white">
                    Our Foundation Schools
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    LUCIANA-REV Charity Foundation owns and directly operates two schools to ensure children in vulnerable communities receive access to quality, values-driven education.
                  </p>
                </div>
                <SchoolCards />
              </div>
            )}

            <div className="elevation-1 glass-card mt-8 rounded-3xl p-8 text-center">
              <h3 className="font-display text-xl font-semibold text-primary-950 dark:text-white">
                Support this programme
              </h3>
              <p className="mt-2 text-text-muted">
                Your donation, time or partnership can help this programme
                reach the people who need it.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-4">
                <Link
                  href="/donate/"
                  className="rounded-xl bg-gold-500 px-6 py-3 text-sm font-bold text-primary-950 transition-all hover:bg-gold-400 hover:shadow-md"
                >
                  Donate Now
                </Link>
                <Link
                  href="/volunteer/"
                  className="rounded-xl border-2 border-primary-800 px-6 py-3 text-sm font-bold text-primary-950 transition-colors hover:bg-primary-50 dark:border-primary-400 dark:text-primary-300 dark:hover:bg-white/10"
                >
                  Volunteer
                </Link>
              </div>
            </div>
            <p className="mt-10">
              <Link
                href="/programmes/"
                className="font-semibold text-primary-700 underline decoration-gold-500 decoration-2 underline-offset-2 dark:text-gold-400 dark:hover:text-gold-300"
              >
                ← Back to all programmes
              </Link>
            </p>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}