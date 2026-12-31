export const projects = [
  { slug: "school", title: "Building a School", category: "Education", line: "Creating safe classrooms where every child can learn and thrive.", image: "/images/schools/solid-foundation.jpg", alt: "Luciana-Rev foundation school" },
  { slug: "orphanage", title: "Building an Orphanage", category: "Child care", line: "A loving home that gives orphaned children safety, family and hope.", image: "/images/hero-children.jpg", alt: "Children supported by Luciana-Rev" },
  { slug: "hospital", title: "Building a Hospital", category: "Health", line: "Bringing quality healthcare closer to the people who need it most.", image: "/images/foundation.jpg", alt: "Luciana-Rev foundation community work" },
  { slug: "workshop", title: "Building a Workshop", category: "Empowerment", line: "Equipping young people with skills, tools and dignified work.", image: "/images/hero.jpg", alt: "Luciana-Rev empowerment work" },
] as const;
export type ProjectSlug = (typeof projects)[number]["slug"] | "general";
export const isProjectSlug = (v: unknown): v is ProjectSlug =>
  v === "general" || projects.some((p) => p.slug === v);
