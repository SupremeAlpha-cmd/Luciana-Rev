import { groq } from "next-sanity";
import { client } from "../../../sanity/lib/client";
import { SectionHeading } from "@/components/SectionHeading";
import { newsPosts } from "@/data/news";
import { NewsListClient } from "./NewsListClient";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const query = groq`*[_type == "story"] | order(publishedAt desc) {
  _id,
  title,
  "slug": slug.current,
  publishedAt,
  excerpt,
  category,
  mainImage
}`;

export const metadata = pageMetadata({
  title: "News & Stories",
  description:
    "News and stories from LUCIANA-REV CHARITY FOUNDATION.",
  path: "/news/",
});

export default async function NewsPage() {
  let stories: any[] = [];

  try {
    stories = await client.fetch(query);
  } catch (error) {
    console.warn(
      "Failed to fetch stories from Sanity on server. Falling back to local data.",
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
        <NewsListClient initialStories={displayStories} />
      </div>
    </main>
  );
}