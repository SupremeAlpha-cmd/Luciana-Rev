/**
 * Founder story — text supplied by the foundation (2 Jan 2027), published
 * faithfully. No founder name or photograph has been supplied yet: when they
 * arrive, set `name` / `photo` here and both the founder page and the
 * homepage teaser pick them up. Until then nothing placeholder-like renders.
 */
export const founder: {
  name: string | null;
  role: string;
  photo: { src: string; alt: string } | null;
  quote: string;
  closing: string;
} = {
  name: null,
  role: "Founder, Luciana-Rev Charity Foundation",
  photo: null,
  quote:
    "My past does not define me, and my pain will not be wasted. The experiences that once brought tears to my eyes have strengthened my desire to put smiles on the faces of others. I may not be able to change everyone's story, but I believe I can make a meaningful difference in someone's life. If my journey can become a source of hope for another person, then my story has a greater purpose.",
  closing:
    "Because every life matters, every story deserves dignity, and everyone deserves a chance to rise again.",
};
