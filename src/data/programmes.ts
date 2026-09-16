export type Programme = {
  slug: string;
  title: string;
  intro: string;
  summary: string;
  sections: {
    heading: string;
    body: string;
    items?: string[];
  }[];
};

export const programmes: Programme[] = [
  {
    slug: "widow-support",
    title: "Widow Support Programme",
    intro:
      "We want to help widows overcome hardship and rebuild their confidence and independence.",
    summary:
      "Compassionate support and opportunities for widows to regain confidence and build independence.",
    sections: [
      {
        heading: "How we help",
        body: "Because widows are at the heart of our mission, we aim to provide practical, emotional and community support while creating pathways towards self-reliance.",
        items: [
          "Food and essential items",
          "Clothing and household support",
          "Skills training",
          "Small-business and livelihood support",
          "Emotional and community support",
          "Educational support for children of vulnerable families",
          "Referrals to appropriate services",
        ],
      },
    ],
  },
  {
    slug: "child-support-education",
    title: "Child Support & Education",
    intro:
      "We believe education can open doors and change lives. Every child deserves safety, care, education and the opportunity to develop their potential.",
    summary:
      "Helping vulnerable children access education, learning materials and encouragement.",
    sections: [
      {
        heading: "How we help",
        body: "Our programmes may support vulnerable children and the families caring for them through:",
        items: [
          "School supplies",
          "Educational assistance",
          "Learning materials",
          "Mentoring and encouragement",
          "Community educational initiatives",
          "Support for families facing barriers to education",
        ],
      },
    ],
  },
  {
    slug: "women-empowerment",
    title: "Women Empowerment",
    intro:
      "We want women to have opportunities to develop skills and improve their economic independence.",
    summary:
      "Skills, entrepreneurship and financial literacy opportunities that help women become self-reliant.",
    sections: [
      {
        heading: "How we help",
        body: "Potential initiatives include:",
        items: [
          "Vocational skills training",
          "Entrepreneurship support",
          "Financial literacy",
          "Mentoring",
          "Community networking",
          "Livelihood development",
        ],
      },
    ],
  },
  {
    slug: "food-essential-relief",
    title: "Food & Essential Relief",
    intro:
      "Where resources permit, we aim to provide essential assistance to people experiencing immediate hardship.",
    summary:
      "Immediate, practical support for people experiencing urgent hardship.",
    sections: [
      {
        heading: "How we help",
        body: "Support may include:",
        items: [
          "Food parcels",
          "Clothing",
          "Hygiene items",
          "Household essentials",
          "Emergency support",
        ],
      },
    ],
  },
  {
    slug: "health-wellbeing",
    title: "Health & Wellbeing",
    intro:
      "We believe health is an important part of human dignity.",
    summary:
      "Health awareness, wellbeing initiatives and access to relevant services, delivered with qualified partners.",
    sections: [
      {
        heading: "How we help",
        body: "Where appropriate and through qualified professionals or partners, we aim to support health awareness, wellbeing initiatives and access to relevant services.",
      },
    ],
  },
  {
    slug: "community-development",
    title: "Community Development",
    intro:
      "We want to work alongside communities to identify their needs and develop practical solutions.",
    summary:
      "Strengthening communities so that lasting change can take root.",
    sections: [
      {
        heading: "How we help",
        body: "We work alongside communities to identify their needs and develop practical solutions. Our long-term goal is to support initiatives that encourage stronger, healthier and more resilient communities.",
      },
    ],
  },
];