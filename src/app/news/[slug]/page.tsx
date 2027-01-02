import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { absoluteUrl } from "@/lib/site-url";
import { CATEGORY_LABELS, fetchStory, formatStoryDate } from "@/lib/news";
import { StoryBody } from "@/components/StoryBody";
import { StoryVideo } from "@/components/StoryMedia";

type Props = { params: Promise<{ slug: string }> };

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await fetchStory(slug);
  if (!post) return {};
  const ogImageUrl = post.mainImageUrl || "/images/og-luciana-eagle.png";
  return {
    title: post.title,
    description: post.excerpt || undefined,
    alternates: { canonical: `/news/${slug}/` },
    openGraph: {
      title: post.title,
      description: post.excerpt || undefined,
      url: absoluteUrl(`/news/${slug}/`),
      type: "article",
      publishedTime: post.publishedAt || undefined,
      images: [{ url: ogImageUrl, alt: post.mainImageAlt || post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt || undefined,
      images: [ogImageUrl],
    },
  };
}

export default async function NewsPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await fetchStory(slug);
  if (!post) return notFound();

  return (
    <article className="py-10 sm:py-16">
      <div className="container-site max-w-3xl">
        <p>
          <Link
            href="/news/"
            className="inline-flex min-h-[48px] items-center font-semibold text-primary-700 underline decoration-gold-500 decoration-2 underline-offset-4 dark:text-gold-400"
          >
            ← Back to News &amp; Stories
          </Link>
        </p>

        <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold uppercase tracking-widest text-gold-700 dark:text-gold-400">
          {post.category ? (
            <span>{CATEGORY_LABELS[post.category] ?? post.category}</span>
          ) : null}
          {post.publishedAt ? (
            <time dateTime={post.publishedAt}>{formatStoryDate(post.publishedAt)}</time>
          ) : null}
          {post.author ? (
            <span className="normal-case tracking-normal text-text-muted">by {post.author}</span>
          ) : null}
        </p>

        <h1 className="mt-3 break-words font-display text-4xl font-semibold leading-[1.12] text-primary-950 sm:text-5xl dark:text-white">
          {post.title}
        </h1>
        {post.excerpt ? (
          <p className="mt-4 text-lg leading-relaxed text-text-muted">{post.excerpt}</p>
        ) : null}

        {/* Hero media: video first when present, else main picture */}
        {post.videoUrl || post.videoFileUrl ? (
          <StoryVideo
            embedUrl={post.videoUrl}
            fileUrl={post.videoFileUrl}
            title={post.title}
          />
        ) : post.mainImageUrl ? (
          <figure className="my-8">
            <div className="overflow-hidden rounded-3xl border border-border-base dark:border-white/10">
              <Image
                src={post.mainImageUrl}
                alt={post.mainImageAlt || post.title}
                width={1200}
                height={800}
                priority
                sizes="(max-width: 768px) 100vw, 768px"
                className="h-auto w-full object-cover"
              />
            </div>
            {post.mainImageAlt ? (
              <figcaption className="mt-3 text-center text-sm text-text-muted">
                {post.mainImageAlt}
              </figcaption>
            ) : null}
          </figure>
        ) : null}

        <div className="prose-site mt-6">
          {post.body.trim() ? (
            <StoryBody body={post.body} title={post.title} />
          ) : post.excerpt ? (
            <p>{post.excerpt}</p>
          ) : null}
        </div>

        {post.gallery.length > 0 ? (
          <section aria-label="Picture gallery" className="mt-12">
            <h2 className="font-display text-2xl font-semibold text-primary-950 dark:text-white">
              Pictures
            </h2>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4">
              {post.gallery.map((image, idx) => (
                <figure
                  key={`${image.url}-${idx}`}
                  className={idx === 0 && post.gallery.length % 2 === 1 ? "col-span-2" : ""}
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border-base dark:border-white/10">
                    <Image
                      src={image.url}
                      alt={image.alt || post.title}
                      fill
                      sizes="(max-width:640px) 50vw, 380px"
                      className="object-cover"
                    />
                  </div>
                  {image.caption ? (
                    <figcaption className="mt-2 text-sm text-text-muted">
                      {image.caption}
                    </figcaption>
                  ) : null}
                </figure>
              ))}
            </div>
          </section>
        ) : null}

        <div className="mt-14 rounded-3xl bg-[#241038] p-8 text-center text-white sm:p-10">
          <p className="font-display text-2xl font-semibold leading-snug">
            Help us write the next story of hope.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/donate/"
              className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-[#d0992c] px-8 text-base font-extrabold text-[#241038] transition-colors hover:bg-[#b57f1d] hover:text-white"
            >
              Donate now
            </Link>
            <Link
              href="/news/"
              className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-white/40 px-8 text-base font-bold text-white transition-colors hover:bg-white/10"
            >
              More stories
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
