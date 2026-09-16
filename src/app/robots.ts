import type { MetadataRoute } from "next";
import { contact, isPlaceholder } from "@/data/site";

const baseUrl = isPlaceholder(contact.website)
  ? "https://example.org"
  : contact.website;

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/legal/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}