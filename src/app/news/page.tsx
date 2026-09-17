import Link from "next/link";
import { groq } from "next-sanity";
import { client } from "../../../sanity/lib/client";
import { SectionHeading } from "@/components/SectionHeading";
import { newsPosts } from "@/data/news";

const query = groq`*[_type == "story"] | order(publishedAt desc) {
  _id,
  title,
  "slug": slug.current,
  publishedAt,
  excerpt
}`;

export default async function NewsPage() {
  let stories: any[] = [];

  try {
    stories = await client.fetch(query);
  } catch (error) {
    console.warn(
      "Failed to fetch stories from Sanity. Falling back to local data.",
      error
    );
  }

  // Gracefully fallback to seed news posts if no Sanity documents exist yet
  const displayStories =
    stories && stories.length > 0
      ? stories
      : newsPosts.map((post) => ({
          _id: post.slug,
          title: post.title,
          slug: post.slug,
          publishedAt: post.date,
          excerpt: post.excerpt,
        }));

  return (
    <main className="py-16 sm:py-24">
      <div className="container-site">
        <SectionHeading
          eyebrow="News & Stories"
          title="Stories of Hope"
          description="Updates from our projects and the communities we serve."
        />
        <div className="mx-auto mt-12 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {displayStories.length === 0 ? (
            <p className="col-span-full text-center text-text-muted">
              No stories published yet. Check back soon!
            </p>
          ) : (
            displayStories.map((post: any) => (
              <Link
                key={post._id}
                href={`/news/${post.slug}/`}
                className="elevation-1 glass-card group flex flex-col rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-md"
              >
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
            ))
          )}
        </div>
      </div>
    </main>
  );
}