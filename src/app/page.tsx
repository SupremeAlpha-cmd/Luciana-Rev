import Link from "next/link";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { ButtonLink } from "@/components/Button";
import { CTABanner } from "@/components/CTABanner";
import { FaqList } from "@/components/FaqList";
import { newsPosts } from "@/data/news";
import { groq } from "next-sanity";
import { client } from "../../sanity/lib/client";
import { urlForImage } from "../../sanity/lib/image";
import {
  ArrowRight,
  HandHeart,
  House,
  Lightbulb,
  ShieldCheck,
  Users,
} from "@phosphor-icons/react/dist/ssr";

const pillars = [
  {
    icon: HandHeart,
    label: "Pillar 01",
    title: "Relief: Immediate compassionate aid",
    body: "When crisis strikes or poverty deepens, survival cannot wait. We offer fast, respectful emergency relief to keep families sheltered, nourished, and protected.",
    cta: { label: "Learn about relief", href: "/programmes/" },
  },
  {
    icon: Lightbulb,
    label: "Pillar 02",
    title: "Empowerment: Sustainable independence",
    body: "Beyond immediate aid, we build sustainable pathways — vocational skills, education access, and community networks — so every person we serve can stand with dignity.",
    cta: { label: "See our programmes", href: "/programmes/" },
  },
];

const supportGroups = [
  { icon: Users, label: "Widows & bereaved women" },
  { icon: ShieldCheck, label: "Vulnerable children" },
  { icon: House, label: "Struggling families" },
  { icon: Lightbulb, label: "Marginalised communities" },
];

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function HomePage() {
  let previewPosts: any[] = [];

  try {
    const stories = await client.fetch(groq`*[_type == "story"] | order(publishedAt desc)[0...3] {
      _id,
      title,
      "slug": slug.current,
      publishedAt,
      excerpt,
      mainImage
    }`);
    if (stories && stories.length > 0) {
      previewPosts = stories.map((s: any) => ({
        slug: s.slug,
        title: s.title,
        date: s.publishedAt,
        excerpt: s.excerpt,
        mainImage: s.mainImage,
      }));
    }
  } catch {
    // Fallback to local data
  }

  if (previewPosts.length === 0) {
    previewPosts = newsPosts.slice(0, 3);
  }

  return (
    <>
      <Hero />

      {/* Guiding Philosophy & Two Pillars */}
      <section className="w-full bg-canvas py-16 lg:py-24" id="who-we-are">
        <div className="container-site space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-primary-700 dark:text-gold-400">
              Our guiding philosophy
            </p>
            <h2 className="font-display text-3xl font-normal tracking-tight text-text-main sm:text-4xl">
              Dignity through compassion
            </h2>
            <p className="text-base leading-relaxed text-text-muted sm:text-lg">
              True charity goes beyond short-term handouts. We build sustainable pathways that allow
              people to recover self-esteem, master practical vocations, and provide for their
              households.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.label}
                  className="bg-surface border border-border-base flex flex-col justify-between space-y-6 rounded-xl p-6 sm:p-8"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-surface-alt text-primary-700 dark:text-gold-400">
                        <Icon size={22} weight="regular" />
                      </span>
                      <span className="text-xs font-medium text-text-muted">
                        {pillar.label}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-normal text-text-main">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-text-muted sm:text-base">
                      {pillar.body}
                    </p>
                  </div>
                  <Link
                    href={pillar.cta.href}
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-primary-700 transition-colors hover:text-primary-900 dark:text-gold-400 dark:hover:text-gold-300"
                  >
                    {pillar.cta.label}
                    <ArrowRight size={15} weight="regular" className="transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="w-full border-y border-white/10 bg-primary-950 bg-subtle-grid py-20 text-white">
        <div className="container-site">
          <div className="mx-auto max-w-3xl text-center space-y-6">
            <p className="text-sm font-medium text-gold-300">Our mission</p>
            <h2 className="font-display text-2xl font-normal leading-snug text-white sm:text-4xl">
              To provide compassionate support, empowerment, and opportunities for vulnerable people
              and communities—helping individuals move from hardship towards hope, dignity, and
              self-reliance
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <ButtonLink href="/donate/" variant="gold" size="lg">
                Donate now
              </ButtonLink>
              <ButtonLink href="/programmes/" variant="outlineWhite" size="lg">
                Our programmes
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Support */}
      <section className="w-full bg-surface-alt py-16 lg:py-24 border-b border-border-base">
        <div className="container-site space-y-12">
          <SectionHeading
            eyebrow="Who we help"
            title="Standing with those who need it most"
            description="Our programmes focus on the communities most overlooked and underserved — building dignity one life at a time."
          />

          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {supportGroups.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="bg-surface border border-border-base flex items-center gap-3.5 rounded-xl p-5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface-alt text-primary-700 dark:text-gold-400">
                  <Icon size={20} weight="regular" />
                </span>
                <span className="text-sm font-medium leading-snug text-text-main">
                  {label}
                </span>
              </div>
            ))}
          </div>

          <div className="text-center">
            <ButtonLink href="/about/who-we-support/" variant="outlinePrimary" size="md">
              Learn who we support
              <ArrowRight size={15} weight="regular" />
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* News Preview */}
      <section className="w-full bg-canvas py-16 lg:py-24">
        <div className="container-site space-y-10">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="News & stories"
              title="Stories of hope"
              description="Updates from our projects and the communities we serve."
              align="left"
            />
            <Link
              href="/news/"
              className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-primary-700 transition-colors hover:text-primary-900 dark:text-gold-400"
            >
              View all stories
              <ArrowRight size={15} weight="regular" className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {previewPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/news/${post.slug}/`}
                className="bg-surface border border-border-base group flex flex-col overflow-hidden rounded-xl transition-colors hover:border-primary-400"
              >
                {post.mainImage ? (
                  <div className="relative aspect-video w-full overflow-hidden bg-primary-950">
                    <img
                      src={urlForImage(post.mainImage).url()}
                      alt={post.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="relative aspect-video w-full bg-primary-950 flex items-end p-4">
                    <span className="rounded-md bg-white/10 px-2.5 py-1 text-xs font-medium text-gold-300">
                      News &amp; stories
                    </span>
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <time dateTime={post.date} className="text-xs font-medium text-text-muted">
                    {new Date(post.date).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </time>
                  <h3 className="mt-2 font-display text-xl font-normal leading-snug text-text-main group-hover:text-primary-700 dark:group-hover:text-gold-300 transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-text-muted line-clamp-3">
                    {post.excerpt}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-primary-700 dark:text-gold-400">
                    Read more
                    <ArrowRight size={14} weight="regular" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="w-full bg-surface-alt py-16 lg:py-24 border-t border-border-base">
        <div className="container-site space-y-10">
          <SectionHeading
            eyebrow="Help & answers"
            title="Frequently asked questions"
            description="Quick answers to common questions about our mission, governance, and operations."
          />
          <FaqList />
        </div>
      </section>

      {/* CTA Banner */}
      <CTABanner />
    </>
  );
}
