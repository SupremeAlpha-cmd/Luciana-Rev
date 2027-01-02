import type { MetadataRoute } from "next";
import { programmes } from "@/data/programmes";
import { legalLinks } from "@/data/site";
import { siteUrl } from "@/lib/site-url";
import { listPublishedPosts } from "@/lib/cms/store";

export const dynamic = "force-dynamic";

type Entry = {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
};

const entries: Entry[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/donate/", priority: 0.95, changeFrequency: "monthly" },
  { path: "/about/", priority: 0.9, changeFrequency: "monthly" },
  { path: "/about/founder/", priority: 0.85, changeFrequency: "monthly" },
  { path: "/programmes/", priority: 0.9, changeFrequency: "monthly" },
  { path: "/programmes/schools/", priority: 0.85, changeFrequency: "monthly" },
  ...programmes.map((programme) => ({
    path: `/programmes/${programme.slug}/`,
    priority: 0.8,
    changeFrequency: "monthly" as const,
  })),
  { path: "/impact/", priority: 0.8, changeFrequency: "monthly" },
  { path: "/get-involved/", priority: 0.8, changeFrequency: "monthly" },
  { path: "/volunteer/", priority: 0.75, changeFrequency: "monthly" },
  { path: "/partner/", priority: 0.75, changeFrequency: "monthly" },
  { path: "/about/vision-and-mission/", priority: 0.7, changeFrequency: "yearly" },
  { path: "/about/values/", priority: 0.7, changeFrequency: "yearly" },
  { path: "/about/who-we-support/", priority: 0.7, changeFrequency: "monthly" },
  { path: "/about/work-with-widows/", priority: 0.7, changeFrequency: "monthly" },
  { path: "/about/how-we-work/", priority: 0.7, changeFrequency: "monthly" },
  { path: "/about/international-vision/", priority: 0.6, changeFrequency: "yearly" },
  { path: "/news/", priority: 0.7, changeFrequency: "weekly" },
  { path: "/gallery/", priority: 0.6, changeFrequency: "monthly" },
  { path: "/contact/", priority: 0.8, changeFrequency: "yearly" },
  ...legalLinks.map((link) => ({
    path: link.href,
    priority: 0.3,
    changeFrequency: "yearly" as const,
  })),
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const pages = entries.map((entry) => ({
    url: `${siteUrl}${entry.path}`,
    lastModified,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
  const stories = (await listPublishedPosts()).map((post) => ({
    url: `${siteUrl}/news/${post.slug}/`,
    lastModified: post.updatedAt ? new Date(post.updatedAt) : lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));
  return [...pages, ...stories];
}
