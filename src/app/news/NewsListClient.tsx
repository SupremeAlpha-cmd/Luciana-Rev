"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { client } from "../../../sanity/lib/client";
import { groq } from "next-sanity";
import { urlForImage } from "../../../sanity/lib/image";

const query = groq`*[_type == "story"] | order(publishedAt desc) {
  _id,
  title,
  "slug": slug.current,
  publishedAt,
  excerpt,
  category,
  mainImage
}`;

export function NewsListClient({ initialStories }: { initialStories: any[] }) {
  const [stories, setStories] = useState<any[]>(initialStories);

  useEffect(() => {
    client
      .fetch(query)
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setStories(data);
        }
      })
      .catch((err) => {
        console.warn("Client live fetch from Sanity failed:", err);
      });
  }, []);

  if (stories.length === 0) {
    return (
      <p className="col-span-full text-center text-text-muted">
        No stories published yet. Check back soon!
      </p>
    );
  }

  return (
    <div className="mx-auto mt-12 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {stories.map((post: any) => (
        <Link
          key={post._id}
          href={`/news/${post.slug}/`}
          className="elevation-1 glass-card group flex flex-col rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-md"
        >
          {post.mainImage && (
            <div className="relative mb-4 aspect-[16/10] w-full overflow-hidden rounded-xl bg-primary-100/50 dark:bg-primary-950/50">
              <img
                src={urlForImage(post.mainImage).url()}
                alt={post.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          )}
          {post.publishedAt && (
            <time
              dateTime={post.publishedAt}
              className="text-xs font-bold tracking-widest text-gold-700 uppercase dark:text-gold-400"
            >
              {new Date(post.publishedAt).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </time>
          )}
          <h3 className="mt-2 font-display text-xl font-semibold text-primary-950 transition-colors group-hover:text-primary-700 dark:text-white dark:group-hover:text-gold-300">
            {post.title}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-text-muted line-clamp-3">
            {post.excerpt}
          </p>
          <span className="mt-4 text-sm font-bold text-gold-700 transition-colors group-hover:text-gold-800 dark:text-gold-400">
            Read more →
          </span>
        </Link>
      ))}
    </div>
  );
}
