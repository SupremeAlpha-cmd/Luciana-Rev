import Link from "next/link";
import { groq } from "next-sanity";
import { client } from "../../../sanity/lib/client";
import { SectionHeading } from "@/components/SectionHeading";

// Add revalidation or dynamic rendering as needed
export const revalidate = 60; // Revalidate every 60 seconds

const query = groq`*[_type == "story"] | order(publishedAt desc) {
  _id,
  title,
  "slug": slug.current,
  publishedAt,
  excerpt
}`;

export default async function NewsPage() {
  let stories = [];
  try {
    stories = await client.fetch(query);
  } catch (error) {
    console.error("Failed to fetch stories from Sanity. Make sure your environment variables are set up.", error);
  }

  return (
    <main className="py-16 sm:py-24">
      <div className="container-site">
        <SectionHeading
          eyebrow="News & Stories"
          title="Stories of Hope"
          description="Updates from our projects and the communities we serve."
        />
        <div className="mx-auto mt-12 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {stories.length === 0 ? (
            <p className="col-span-full text-center text-ink/70">
              No stories published yet. Check back soon!
            </p>
          ) : (
            stories.map((post: any) => (
              <Link
                key={post._id}
                href={`/news/${post.slug}/`}
                className="group flex flex-col rounded-md border border-primary-100 bg-white p-6 transition-all hover:-translate-y-0.5 hover:shadow-md elevation-1"
              >
                <time
                  dateTime={post.publishedAt}
                  className="text-xs font-bold tracking-wide text-primary-500 uppercase"
                >
                  {new Date(post.publishedAt).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </time>
                <h3 className="mt-2 font-display text-xl font-semibold text-primary-900 group-hover:text-primary-700">
                  {post.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/75 line-clamp-3">
                  {post.excerpt}
                </p>
                <span className="mt-4 text-sm font-semibold text-gold-500 group-hover:text-gold-600">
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