export type NewsPost = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  body: string[];
  draft?: boolean;
};

export const newsPosts: NewsPost[] = [
  {
    slug: "welcome-to-our-new-website",
    title: "Welcome to our new website",
    date: "2026-17-09",
    excerpt:
      "Our website is now live. This is where we will share updates from our projects, stories of hope and ways you can get involved.",
    body: [
      "Welcome to LUCIANA-REV CHARITY FOUNDATION. We are grateful you have taken the time to learn about our work and our vision.",
      "This website will grow with us. As our programmes develop, we will share project updates, community stories, volunteer experiences and reports from the work you help make possible.",
      "We invite you to explore our programmes, consider donating, volunteering or partnering with us, and join us as we bring hope to people who need it most.",
      "Together, we can make a difference.",
    ],
  },
  {
    slug: "programmes-in-development",
    title: "Our programmes are taking shape",
    date: "2026-17-09",
    excerpt:
      "We are developing programmes for widows, children, women and families. Learn more about what is planned and how you can help.",
    body: [
      "Our programmes will develop according to community needs, available resources and partnerships. We are currently building the foundations that will allow our work to grow responsibly.",
      "Our focus areas include support for widows and vulnerable women, child support and education, women's empowerment, food and essential relief, health and wellbeing, and community development.",
      "If you would like to support any of these areas, please get in touch. Your time, skills, resources, encouragement or partnership can help someone who is going through a difficult season.",
    ],
  },
];