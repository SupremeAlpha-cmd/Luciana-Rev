import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { newsPosts } from "@/data/news";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return newsPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = newsPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default async function NewsPostPage({ params }: Props) {
  const { slug } = await params;
  const post = newsPosts.find((p) => p.slug === slug);
  if (!post) return notFound();

  return (
    <article className="py-14 sm:py-16">
      <div className="container-site prose-site max-w-3xl">
        <p>
          <Link
            href="/news/"
            className="font-semibold text-primary-700 underline decoration-gold-500 decoration-2 underline-offset-2"
          >
            ← Back to News &amp; Stories
          </Link>
        </p>
        <time
          dateTime={post.date}
          className="mt-10 block text-xs font-bold tracking-wide text-gold-600 uppercase"
        >
          {new Date(post.date).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </time>
        <h1 className="font-display text-3xl font-semibold text-primary-900 sm:text-4xl">
          {post.title}
        </h1>
        {post.body.map((paragraph) => (
          <p key={paragraph.slice(0, 40)}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}