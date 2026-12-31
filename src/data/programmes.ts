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
  {
    slug: "voice-of-restoration",
    title: "Voice of Restoration",
    intro:
      "Turning Pain Into Purpose, and Restoring Hope to Humanity. Every Life Matters. Nobody Should Be Forgotten.",
    summary:
      "Turning pain into purpose — bringing hope, relief, care, dignity and restoration to vulnerable people, beginning in Nigeria.",
    sections: [
      {
        heading: "Our story — the heart behind our charity",
        body: "Voice of Restoration was born out of personal experiences of hardship, pain, loss, rejection and the desire to make a difference in the lives of people who are suffering.\n\nMy journey through life has not been an easy one. I experienced growing up without the love, protection and support of parents. I faced many difficult situations and had to find the strength to keep moving forward, even when I had nobody to lean on.\n\nThrough determination, faith in God and perseverance, I continued my journey. Eventually, life brought me to the United Kingdom in search of better opportunities. However, my journey did not suddenly become easy. I experienced abuse, humiliation, loneliness and many other challenges.\n\nOne of the deepest pains I carry is the loss of one of my precious twins. When I gave birth, there was no incubator available where I delivered my babies to provide the necessary care for my child. Sadly, I lost one of my twins. That experience left a permanent mark on my heart.\n\nMy life also brought difficult experiences as a mother. I know what it means to struggle, to be separated from your children and to face the challenges of raising a family without the support you need.\n\nBut through all these experiences, I made a decision: I would not allow my pain to be meaningless. I said to myself that if God ever gave me the opportunity and resources, no matter how little, I would use what I had to help someone else.\n\nI do not want another mother to experience the pain of losing a child because essential care is unavailable. I do not want children to grow up feeling abandoned or forgotten. I do not want women to suffer in silence, widows and widowers to feel neglected, or vulnerable families to face life's difficulties without a helping hand.\n\nToday, I see and hear about the suffering of people in different communities through television, social media and everyday life. There are children without adequate care, women experiencing hardship, families struggling to survive, elderly people without support and individuals who have lost hope.\n\nI cannot claim to have solved all my own problems, but I believe that having challenges of my own should never stop me from showing kindness to another person. This is why Voice of Restoration exists.\n\nOur foundation is in Nigeria because that is where my journey of hardship began, and that is where I want our humanitarian work to start. Our vision, however, is not limited by geographical boundaries. We hope that, by God's grace, we will one day extend our humanitarian work to other countries, including the United Kingdom.\n\nI may not have everything, but I believe I can do something. And with God, a little kindness can make a great difference in someone's life.",
      },
      {
        heading: "Our aim",
        body: "Our aim is to bring hope, relief, care, dignity and restoration to vulnerable people, disadvantaged families and individuals experiencing difficult circumstances, beginning in Nigeria. Our ultimate aim is to make a meaningful difference, one person, one family and one community at a time.",
        items: [
          "Support vulnerable children, especially those facing neglect, poverty, abandonment and difficult living conditions",
          "Assist struggling women, single mothers and women experiencing abuse, hardship or abandonment",
          "Provide encouragement and practical assistance to widows and widowers who are experiencing emotional, financial or social difficulties",
          "Support disadvantaged families with essential needs where resources permit",
          "Promote child welfare, maternal wellbeing and access to appropriate healthcare support",
          "Assist elderly people and vulnerable individuals who lack adequate care and support",
          "Encourage education and provide opportunities for disadvantaged children where possible",
          "Support people experiencing poverty, homelessness, hunger and other forms of hardship",
          "Promote love, compassion, human dignity and community development",
          "Help individuals regain confidence, rebuild their lives and find hope for a better future",
        ],
      },
      {
        heading: "Our mission",
        body: "Our mission is to reach out to the vulnerable, the forgotten, the disadvantaged and those experiencing hardship by providing compassionate support, practical assistance, encouragement and opportunities for a better life.\n\nWe are committed to turning compassion into action, giving hope to the hopeless and standing beside people during some of the most difficult moments of their lives. We believe that everyone deserves to be treated with dignity, love and respect, regardless of their background or circumstances.\n\nThrough God's grace, community participation, partnerships and charitable support, we seek to restore hope and positively transform lives.",
      },
      {
        heading: "Our vision",
        body: "Our vision is to build a compassionate society where vulnerable people are not forgotten, children are protected, women are empowered, families are supported and individuals have opportunities to rebuild their lives.\n\nWe envision a future where no child is denied the opportunity to thrive, no struggling mother feels abandoned, and no widow or widower is left without compassion and support.\n\nWe aspire to grow from our foundation in Nigeria into an organisation that can extend its humanitarian impact across nations. A world where kindness reaches the forgotten and hope finds those who need it most.",
      },
      {
        heading: "Our core values",
        body: "Our core values are the foundation of everything we do.",
        items: [
          "Compassion — we care deeply about the suffering of others, responding with genuine love, kindness and understanding",
          "Love — every human being deserves care, kindness and a sense of belonging",
          "Restoration — broken situations can be rebuilt, wounded hearts can find comfort, and people who have lost hope can experience new beginnings",
          "Dignity — we respect every individual, regardless of financial situation, background, age, gender or personal circumstances",
          "Integrity — honesty, transparency, accountability and responsible management of every resource entrusted to us",
          "Service — helping humanity is a privilege; we serve with humility, dedication and sincerity",
          "Hope — no matter how difficult life becomes, there is always an opportunity for a better tomorrow",
          "Empowerment — more than temporary relief: encouraging people to become stronger, more independent and better equipped for the future",
          "Equality and inclusion — everyone deserves support without discrimination, prejudice or humiliation",
          "Faith — God is the inspiration behind our desire to serve humanity, encouraging us to show kindness and give generously",
        ],
      },
      {
        heading: "Who we serve",
        body: "Our charity seeks to reach people whose circumstances make them particularly vulnerable, including:",
        items: [
          "Orphans and vulnerable children",
          "Abandoned and disadvantaged children",
          "Vulnerable women and single mothers",
          "Widows and widowers",
          "Families experiencing poverty and hardship",
          "Elderly people without adequate support",
          "People experiencing abuse, neglect or exploitation",
          "Individuals facing homelessness and hunger",
          "Disadvantaged young people who need educational support",
          "Other vulnerable individuals and communities in need",
        ],
      },
      {
        heading: "Our policies and commitments",
        body: "Voice of Restoration is committed to operating with honesty, responsibility, fairness and compassion.",
        items: [
          "Child protection and safeguarding — protecting children from abuse, neglect, exploitation and harm; their safety, wellbeing and best interests remain a priority",
          "Women's welfare and protection — supporting vulnerable women, single mothers and women experiencing abuse, abandonment, poverty and hardship",
          "Widows and widowers support — encouragement, support and practical assistance according to available resources",
          "Equality and non-discrimination — support provided fairly, without discrimination based on gender, age, disability, ethnic background, nationality, religion or social circumstances",
          "Confidentiality and privacy — personal information and sensitive circumstances handled responsibly and confidentially",
          "Transparency and financial accountability — donations and charitable resources managed responsibly, used for their intended purposes, with proper records",
          "Anti-abuse and exploitation — no tolerance for abuse, harassment, exploitation, intimidation or taking advantage of vulnerable individuals",
          "Partnership and community development — welcoming responsible partnerships that share our commitment to improving lives",
          "Complaints and feedback — a fair process for beneficiaries, volunteers, donors and the public to raise concerns",
        ],
      },
      {
        heading: "Our promise to humanity",
        body: "We may not have the power to change the entire world, but we believe we can change someone's world through one act of kindness.\n\nWe will not wait until we have everything before we begin to help. We will begin with what we have, serve with what God provides and continue to grow through love, faith, generosity and the support of people who share our vision.\n\nWe stand for the child who needs protection, the mother who needs encouragement, the widow who needs support, the widower who feels alone, the family struggling to survive and the person who has lost hope. Our promise is to remain committed to compassion, dignity, restoration and service.\n\nWe are not established because life has been easy. We are established because we understand that life can be difficult, and nobody should have to face every hardship alone. Our past has given us a reason to care. Our faith has given us a reason to serve. Our purpose is to give hope to others.\n\nVoice of Restoration — Turning Pain Into Purpose. Restoring Hope. Changing Lives. Every Life Matters. Nobody Should Be Forgotten.",
      },
    ],
  },
];
