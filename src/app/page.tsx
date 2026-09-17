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
import { HelpingHand, ShieldCheck, Users, Lightbulb, Home } from "lucide-react";

const pillars = [
  {
    icon: <HelpingHand className="h-7 w-7 text-white" />,
    label: "PILLAR 01",
    title: "Relief: Immediate Compassionate Aid",
    body: "When crisis strikes or poverty deepens, survival cannot wait. We offer fast, unconditional, and respectful emergency relief to keep families sheltered, nourished, and physically protected.",
    cta: { label: "Learn about relief →", href: "/programmes/" },
  },
  {
    icon: <Lightbulb className="h-7 w-7 text-white" />,
    label: "PILLAR 02",
    title: "Empowerment: Sustainable Independence",
    body: "Beyond immediate aid, we build sustainable pathways — vocational skills, education access, and community networks — so every person we serve can stand with confidence and dignity.",
    cta: { label: "See our programmes →", href: "/programmes/" },
  },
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

      {/* ─── 2. WHO WE ARE / PHILOSOPHY ─── */}
      <section className="w-full bg-canvas py-20 lg:py-28" id="who-we-are">
        <div className="container-site space-y-16">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-3 text-[12px] font-bold tracking-widest text-gold-700 uppercase dark:text-gold-400">
              <span className="h-0.5 w-7 bg-gold-500" />
              Our Guiding Philosophy
            </div>
            <h2 className="font-display text-[30px] font-bold leading-[36px] tracking-[-0.01em] text-primary-950 sm:text-[40px] sm:leading-[48px] sm:tracking-[-0.015em] dark:text-white">
              Who We Are —{" "}
              <span className="italic font-normal">Dignity Through Compassion</span>
            </h2>
            <p className="max-w-2xl text-[17px] leading-[28px] text-text-muted">
              True charity goes beyond short-term handouts. We build sustainable pathways that allow
              people to recover their self-esteem, master valuable vocations, provide for their
              households, and step proudly into independence.
            </p>
          </div>

          {/* Two-Pillar Cards */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {pillars.map((pillar) => (
              <div
                key={pillar.label}
                className="elevation-1 glass-card flex flex-col justify-between space-y-6 rounded-2xl p-8 transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="flex h-14 w-14 items-center justify-center bg-primary-800 shadow-md dark:bg-primary-700" style={{ borderRadius: "28%" }}>
                      {pillar.icon}
                    </span>
                    <span className="text-[12px] font-bold tracking-widest text-primary-800 uppercase dark:text-primary-300">
                      {pillar.label}
                    </span>
                  </div>
                  <h3 className="font-display text-[22px] font-semibold leading-[30px] text-primary-950 dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-[15px] leading-[25px] text-text-muted">{pillar.body}</p>
                </div>
                <Link href={pillar.cta.href} className="text-[14px] font-bold text-primary-700 transition-colors hover:text-primary-950 dark:text-gold-400 dark:hover:text-gold-300">
                  {pillar.cta.label}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 3. MISSION STATEMENT ─── */}
      <section className="w-full border-y border-black/10 bg-primary-950 py-24 dark:border-white/10 dark:bg-[#080311]">
        <div className="container-site">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 flex items-center justify-center gap-3 text-[12px] font-bold tracking-widest text-gold-300 uppercase dark:text-gold-400">
              <span className="h-0.5 w-7 bg-gold-500" />
              Our Mission
              <span className="h-0.5 w-7 bg-gold-500" />
            </div>
            <h2 className="font-display text-[30px] font-bold leading-[38px] text-white sm:text-[40px] sm:leading-[50px]">
              To provide compassionate support, empowerment and opportunities for vulnerable people
              and communities, helping individuals move from hardship towards{" "}
              <span className="italic text-gold-300 dark:text-gold-400">hope, dignity and self-reliance.</span>
            </h2>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
              <ButtonLink href="/donate/" variant="gold" size="lg">Donate Now</ButtonLink>
              <ButtonLink href="/volunteer/" variant="outlineWhite" size="lg">Become a Volunteer</ButtonLink>
              <ButtonLink href="/programmes/" variant="outlineWhite" size="lg">Our Programmes</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4. WHO WE SUPPORT ─── */}
      <section className="w-full bg-surface-alt py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Who We Help"
            title="Standing With Those Who Need It Most"
            description="Our programmes focus on the communities most overlooked and underserved — building dignity one life at a time."
          />
          <div className="mx-auto mt-14 grid max-w-5xl grid-cols-2 gap-5 sm:grid-cols-4">
            {[
              { icon: <Users className="h-6 w-6" />, label: "Widows & Bereaved Women" },
              { icon: <ShieldCheck className="h-6 w-6" />, label: "Vulnerable Children" },
              { icon: <Home className="h-6 w-6" />, label: "Struggling Families" },
              { icon: <Lightbulb className="h-6 w-6" />, label: "Marginalised Communities" },
            ].map(({ icon, label }) => (
              <div
                key={label}
                className="elevation-1 glass-card flex flex-col items-center gap-3 rounded-2xl p-6 text-center transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <span className="flex h-12 w-12 items-center justify-center bg-primary-100/70 text-primary-800 dark:bg-primary-900/60 dark:text-primary-300" style={{ borderRadius: "28%" }}>
                  {icon}
                </span>
                <span className="text-[14px] font-semibold leading-snug text-primary-950 dark:text-white">
                  {label}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <ButtonLink href="/about/who-we-support/" variant="outlinePrimary" size="md">
              Learn who we support →
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* ─── 5. NEWS PREVIEW ─── */}
      <section className="w-full bg-canvas py-24">
        <div className="container-site">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="News & Stories"
              title="Stories of Hope"
              description="Updates from our projects and the communities we serve."
              align="left"
            />
            <Link href="/news/" className="shrink-0 text-[14px] font-bold text-primary-700 transition-colors hover:text-primary-950 dark:text-gold-400 dark:hover:text-gold-300">
              View all stories →
            </Link>
          </div>
          <div className="mx-auto mt-12 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {previewPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/news/${post.slug}/`}
                className="elevation-1 glass-card group flex flex-col overflow-hidden rounded-2xl transition-all hover:-translate-y-1 hover:shadow-md"
              >
                {/* 16:9 photo */}
                {post.mainImage ? (
                  <div className="relative aspect-video w-full overflow-hidden bg-primary-950">
                    <img
                      src={urlForImage(post.mainImage).url()}
                      alt={post.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                ) : (
                  <div className="relative aspect-video w-full overflow-hidden bg-gradient-to-br from-primary-700 to-primary-900">
                    <div className="absolute inset-0 flex items-end p-4">
                      <span className="rounded-full bg-black/40 px-3 py-1 text-[11px] font-bold tracking-widest text-gold-300 uppercase backdrop-blur-sm">
                        News & Stories
                      </span>
                    </div>
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <time dateTime={post.date} className="text-[11px] font-bold tracking-widest text-gold-700 uppercase dark:text-gold-400">
                    {new Date(post.date).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </time>
                  <h3 className="mt-2 font-display text-[20px] font-semibold leading-[26px] text-primary-950 transition-colors group-hover:text-primary-700 dark:text-white dark:group-hover:text-gold-300">
                    {post.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[14px] leading-[22px] text-text-muted line-clamp-3">
                    {post.excerpt}
                  </p>
                  <span className="mt-4 text-[13px] font-bold text-gold-700 transition-colors group-hover:text-gold-800 dark:text-gold-400">
                    Read more →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 6. FREQUENTLY ASKED QUESTIONS ─── */}
      <section className="w-full bg-surface-alt py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Help & Answers"
            title="Frequently Asked Questions"
            description="Find quick answers to common questions about our mission, governance, and operations."
          />
          <FaqList />
        </div>
      </section>

      {/* ─── 7. CTA BANNER ─── */}
      <CTABanner />
    </>
  );
}