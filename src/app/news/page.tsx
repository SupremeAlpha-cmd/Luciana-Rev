import { SectionHeading } from "@/components/SectionHeading";
import { NewsGrid } from "./NewsListClient";
import { fetchStoryCards } from "@/lib/news";
import { pageMetadata } from "@/lib/seo";

// CMS posts appear as soon as they are published in /studio.
export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = pageMetadata({
  title: "News & Stories",
  description:
    "News, pictures, videos and stories of hope from LUCIANA-REV CHARITY FOUNDATION — updates from our projects and the communities we serve.",
  path: "/news/",
});

export default async function NewsPage() {
  const stories = await fetchStoryCards();
  return (
    <main className="py-12 sm:py-24">
      <div className="container-site">
        <SectionHeading
          eyebrow="News & Stories"
          title="Stories of Hope"
          description="Updates, pictures and videos from our projects and the communities we serve."
        />
        <NewsGrid stories={stories} />
      </div>
    </main>
  );
}
