export type School = {
  id: string;
  name: string;
  tagline: string;
  image: string;
  badge: string;
  description: string;
  features: string[];
};

export const foundationSchools: School[] = [
  {
    id: "revlucy",
    name: "Revlucy International School",
    tagline: "Excellence in Moral & Academic Education",
    image: "/images/schools/revlucy.jpg",
    badge: "Foundation-Owned School",
    description:
      "Owned and operated under LUCIANA-REV Charity Foundation, Revlucy International School provides quality, accessible education, spiritual and moral guidance, and holistic character development for children and vulnerable families.",
    features: [
      "Early childhood and comprehensive primary curriculum",
      "Tuition assistance & scholarship support for vulnerable children",
      "Moral discipline, safety, and supportive community environment",
      "Learning materials, uniform support, and educational mentorship",
    ],
  },
  {
    id: "solid-foundation",
    name: "Solid Foundation",
    tagline: "Building Strong Foundations for Future Leaders",
    image: "/images/schools/solid-foundation.jpg",
    badge: "Foundation-Owned School",
    description:
      "A flagship institution operated by LUCIANA-REV Charity Foundation, Solid Foundation is committed to breaking the cycle of hardship by nurturing foundational academic excellence, character, and lifelong confidence.",
    features: [
      "Community-centered foundational education",
      "Educational supplies, textbook subsidies, and classroom resources",
      "Dedicated teachers fostering self-reliance and creative potential",
      "Integrated health, nutrition, and child protection protocols",
    ],
  },
];
