export type GalleryCategory = {
  slug: string;
  title: string;
  description: string;
};

export const galleryCategories: GalleryCategory[] = [
  {
    slug: "community-projects",
    title: "Community Projects",
    description:
      "Photographs from our work alongside communities.",
  },
  {
    slug: "widow-support",
    title: "Widow Support",
    description:
      "Moments from our support for widows and their families.",
  },
  {
    slug: "children-education",
    title: "Children & Education",
    description:
      "Our commitment to children and learning.",
  },
  {
    slug: "women-empowerment",
    title: "Women's Empowerment",
    description:
      "Skills, training and livelihood-building in action.",
  },
  {
    slug: "volunteers",
    title: "Volunteers",
    description:
      "The people who give their time and skills to our work.",
  },
  {
    slug: "events",
    title: "Events & Outreach",
    description:
      "Public events, fundraising and community outreach.",
  },
];

export const galleryPhotoSlots: { label: string; note: string }[] = [
  { label: "Community gathering", note: "Photo coming soon" },
  { label: "Distribution of essentials", note: "Photo coming soon" },
  { label: "Skills training session", note: "Photo coming soon" },
  { label: "Children receiving school supplies", note: "Photo coming soon" },
  { label: "Volunteers at work", note: "Photo coming soon" },
  { label: "Outreach event", note: "Photo coming soon" },
];