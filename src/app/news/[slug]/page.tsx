import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { groq } from "next-sanity";
import { PortableText } from "@portabletext/react";
import { client } from "@/../sanity/lib/client";
import { urlForImage } from "@/../sanity/lib/image";
import { newsPosts } from "@/data/news";
import { absoluteUrl } from "@/lib/site-url";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = true;
export const revalidate = 0;

const storyQuery = groq`*[_type == "story" && slug.current == $slug][0] {
  _id,
  title,
  "slug": slug.current,
  publishedAt,
  excerpt,
  mainImage,
  body
}`;

const allSlugsQuery = groq`*[_type == "story" && defined(slug.current)][].slug.current`;

export async function generateStaticParams() {
  try {
    const sanitySlugs: string[] = await client.fetch(allSlugsQuery);
    const mockSlugs = newsPosts.map((post) => post.slug);
    const combined = Array.from(new Set([...sanitySlugs, ...mockSlugs]));
    return combined.map((slug) => ({ slug }));
  } catch {
    return newsPosts.map((post) => ({ slug: post.slug }));
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  let post: any = null;

  try {
    post = await client.fetch(storyQuery, { slug });
  } catch {
    // Fallback to local data
  }

  if (!post) {
    post = newsPosts.find((p) => p.slug === slug);
  }

  if (!post) return {};
  const ogImageUrl = post.mainImage
    ? urlForImage(post.mainImage).url()
    : "/images/og-luciana-eagle.png";

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/news/${slug}/` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: absoluteUrl(`/news/${slug}/`),
      type: "article",
      publishedTime: post.publishedAt || post.date,
      images: [
        {
          url: ogImageUrl,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [ogImageUrl],
    },
  };
}

export default async function NewsPostPage({ params }: Props) {
  const { slug } = await params;
  let post: any = null;

  try {
    post = await client.fetch(storyQuery, { slug });
  } catch {
    // Fallback to local data if query fails
  }

  if (!post) {
    post = newsPosts.find((p) => p.slug === slug);
  }

  if (!post) return notFound();

  const publishDate = post.publishedAt || post.date;

  return (
    <article className="py-14 sm:py-16">
      <div className="container-site prose-site max-w-3xl">
        <p>
          <Link
            href="/news/"
            className="font-semibold text-primary-700 underline decoration-gold-500 decoration-2 underline-offset-2 dark:text-gold-400 dark:hover:text-gold-300"
          >
            ← Back to News &amp; Stories
          </Link>
        </p>

        {publishDate && (
          <time
            dateTime={publishDate}
            className="mt-10 block text-xs font-bold tracking-widest text-gold-700 uppercase dark:text-gold-400"
          >
            {new Date(publishDate).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </time>
        )}

        <h1 className="mt-2 font-display text-3xl font-semibold text-primary-950 sm:text-4xl dark:text-white">
          {post.title}
        </h1>

        {post.mainImage && (
          <div className="my-8 overflow-hidden rounded-2xl border border-border-base dark:border-white/10">
            <img
              src={urlForImage(post.mainImage).url()}
              alt={post.title}
              className="h-auto w-full object-cover"
            />
          </div>
        )}

        <div className="mt-6">
          {Array.isArray(post.body) && post.body.length > 0 && typeof post.body[0] === "string" ? (
            post.body.map((paragraph: string, idx: number) => (
              <p key={idx}>{paragraph}</p>
            ))
          ) : Array.isArray(post.body) ? (
            <PortableText value={post.body} />
          ) : post.excerpt ? (
            <p>{post.excerpt}</p>
          ) : null}
        </div>
      </div>
    </article>
  );
}