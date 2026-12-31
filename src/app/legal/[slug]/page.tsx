import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/PageIntro";
import { legalLinks } from "@/data/site";
import { legalPages } from "@/data/legal";
import { pageMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return legalPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = legalPages.find((p) => p.slug === slug);
  if (!page) return {};
  return {
    ...pageMetadata({
      title: page.title,
      description: `Legal and policy information for LUCIANA-REV CHARITY FOUNDATION — ${page.title}.`,
      path: `/legal/${slug}/`,
    }),
    robots: { index: false },
  };
}

export default async function LegalPage({ params }: Props) {
  const { slug } = await params;
  const page = legalPages.find((p) => p.slug === slug);
  if (!page) return notFound();

  return (
    <>
      <PageIntro eyebrow="Legal & Trust" title={page.title}>
        <p>
          Last updated: {page.updated}. {page.intro}
        </p>
      </PageIntro>

      <section className="py-14 sm:py-16">
        <div className="container-site prose-site max-w-3xl">
          {page.sections.map((section) => (
            <div key={section.heading}>
              {section.heading ? <h2>{section.heading}</h2> : null}
              {section.body?.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
              {section.items ? (
                <ul>
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
          <p className="mt-12 border-t border-border-base pt-8 dark:border-white/10">
            <Link
              href="/contact/"
              className="font-semibold text-primary-700 underline decoration-gold-500 decoration-2 underline-offset-2 dark:text-gold-400 dark:hover:text-gold-300"
            >
              Questions about this policy? Contact us →
            </Link>
          </p>
        </div>
      </section>

      <section className="border-t border-border-base bg-surface-alt py-12 dark:border-white/10">
        <div className="container-site">
          <h2 className="mb-4 text-xs font-bold tracking-[0.18em] text-gold-700 uppercase dark:text-gold-400">
            Other policies
          </h2>
          <ul className="grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
            {legalLinks
              .filter((item) => item.href !== `/legal/${slug}/`)
              .map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-medium text-primary-800 underline decoration-gold-500 decoration-2 underline-offset-2 transition-colors hover:text-primary-950 dark:text-gold-400 dark:hover:text-gold-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </section>
    </>
  );
}