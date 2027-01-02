export type PostStatus = "draft" | "published";

export type GalleryItem = { url: string; alt: string; caption: string };

export type CmsPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  category: string;
  author: string;
  status: PostStatus;
  isFeatured: boolean;
  mainImageUrl: string | null;
  mainImageAlt: string;
  videoUrl: string | null;
  videoFileUrl: string | null;
  gallery: GalleryItem[];
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type CmsMedia = {
  id: string;
  url: string;
  kind: "image" | "video";
  alt: string;
  caption: string;
  isPublic: boolean;
  createdAt: string;
};

export const CATEGORIES: Record<string, string> = {
  outreach: "Community Outreach",
  education: "Education & Youth",
  widows: "Widow Support",
  news: "Foundation News",
  partnerships: "Partnerships",
};
