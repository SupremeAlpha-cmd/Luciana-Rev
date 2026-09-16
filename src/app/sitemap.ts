import type { MetadataRoute } from "next";
import { contact, isPlaceholder } from "@/data/site";

const baseUrl = isPlaceholder(contact.website)
  ? "https://example.org"
  : contact.website;

const paths = [
  "",
  "about",
  "about/vision-and-mission",
  "about/values",
  "about/who-we-support",
  "about/work-with-widows",
  "about/international-vision",
  "about/how-we-work",
  "programmes",
  "impact",
  "get-involved",
  "news",
  "gallery",
  "donate",
  "volunteer",
  "partner",
  "contact",
];

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return paths.map((path) => ({
    url: `${baseUrl}/${path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));
}