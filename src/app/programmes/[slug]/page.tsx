import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTABanner } from "@/components/CTABanner";
import { PageIntro } from "@/components/PageIntro";
import { programmes } from "@/data/programmes";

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
  return {
    title: programme.title,
    description: programme.summary,
  };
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
                <p>{section.body}</p>
                {section.items ? (
                  <ul>
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
            <div className="mt-8 rounded-2xl border border-primary-100 bg-mist p-8 text-center">
              <h3 className="font-display text-xl font-semibold text-primary-900">
                Support this programme
              </h3>
              <p className="mt-2 text-ink/75">
                Your donation, time or partnership can help this programme
                reach the people who need it.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-4">
                <Link
                  href="/donate/"
                  className="rounded-full bg-gold-500 px-6 py-3 text-sm font-semibold text-primary-950 transition-colors hover:bg-gold-400"
                >
                  Donate Now
                </Link>
                <Link
                  href="/volunteer/"
                  className="rounded-full border-2 border-primary-700 px-6 py-3 text-sm font-semibold text-primary-700 transition-colors hover:bg-primary-50"
                >
                  Volunteer
                </Link>
              </div>
            </div>
            <p className="mt-10">
              <Link
                href="/programmes/"
                className="font-semibold text-primary-700 underline decoration-gold-500 decoration-2 underline-offset-2"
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