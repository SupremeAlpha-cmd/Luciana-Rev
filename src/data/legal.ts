import { contact, isPlaceholder } from "./site";

export type LegalSection = {
  heading?: string;
  body?: string[];
  items?: string[];
};

export type LegalPage = {
  slug: string;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};

const email = isPlaceholder(contact.email)
  ? "[official email address]"
  : contact.email;

const address = isPlaceholder(contact.address)
  ? "[official foundation address]"
  : contact.address;

export const legalPages: LegalPage[] = [
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    updated: "2025",
    intro:
      "LUCIANA-REV CHARITY FOUNDATION ('we', 'us' or 'our') respects your privacy and is committed to protecting the personal information you share with us. This policy explains what we collect, why we collect it and how we look after it.",
    sections: [
      {
        heading: "Information we collect",
        body: [
          "We collect personal information that you voluntarily provide to us, including through our contact form, volunteer application form and newsletter sign-up. This may include your name, email address, telephone number and the content of any message you send us.",
          "We treat all personal information with care and only collect what we need to respond to you or to support your involvement with our work.",
        ],
      },
      {
        heading: "How we use your information",
        items: [
          "To respond to enquiries you send us.",
          "To process volunteer applications and partner enquiries.",
          "To send you news and updates if you have subscribed to our newsletter.",
          "To improve our website and the services we offer.",
        ],
      },
      {
        heading: "Legal basis for processing",
        body: [
          "We only process personal information where we have a lawful basis to do so, such as your consent, the need to respond to your request, or our legitimate interest in carrying out charitable activities. We comply with the Nigeria Data Protection Act and other applicable data protection laws.",
        ],
      },
      {
        heading: "Sharing your information",
        body: [
          "We do not sell personal information. We share information only with trusted service providers (for example, forms and email delivery services) who help us operate this website, and only to the extent necessary to provide those services. These providers are required to keep your information confidential and secure.",
        ],
      },
      {
        heading: "How long we keep your information",
        body: [
          "We keep personal information only for as long as necessary for the purpose it was collected, after which it is securely deleted or anonymised.",
        ],
      },
      {
        heading: "Your rights",
        body: [
          "You have the right to access the personal information we hold about you, to ask us to correct inaccurate information, to request deletion of your information, and to withdraw any consent you have given. To exercise any of these rights, contact us at " +
            email +
            ".",
        ],
      },
      {
        heading: "Contact us",
        body: [
          "If you have any questions about this Privacy Policy or how we handle your personal information, please contact us at " +
            email +
            " or at " +
            address +
            ".",
        ],
      },
    ],
  },
  {
    slug: "cookie-policy",
    title: "Cookie Policy",
    updated: "2025",
    intro:
      "This policy explains what cookies are, which cookies this website uses and how you can control them.",
    sections: [
      {
        heading: "What are cookies?",
        body: [
          "Cookies are small text files stored on your device when you visit a website. They help websites work properly and can provide information to website owners.",
        ],
      },
      {
        heading: "Cookies we use",
        body: [
          "Our website uses only strictly necessary cookies required for the site to function. If we add analytics or advertising cookies in the future, we will update this policy and, where required, seek your consent before they are set.",
        ],
      },
      {
        heading: "Managing cookies",
        body: [
          "You can control and delete cookies through your browser settings. Please note that disabling certain cookies may affect how our website works for you.",
        ],
      },
      {
        heading: "Contact us",
        body: [
          "If you have questions about this Cookie Policy, contact us at " +
            email +
            ".",
        ],
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms & Conditions",
    updated: "2025",
    intro:
      "By using this website you agree to the following terms, which govern your use of LUCIANA-REV CHARITY FOUNDATION materials and services.",
    sections: [
      {
        heading: "Use of this website",
        body: [
          "This website is provided for information about our charitable work. You agree to use it lawfully and not to misuse it, interfere with it or attempt to access it without proper authorisation.",
        ],
      },
      {
        heading: "Content accuracy",
        body: [
          "We make every effort to keep the information on this website accurate and up to date. Information about programmes is provided in good faith and may change as projects develop. This website does not constitute advice or an offer of services.",
        ],
      },
      {
        heading: "Donations",
        body: [
          "When donation facilities are available, donations will be processed securely through the payment providers we display on our Donate page. We are committed to using donations responsibly and transparently for the charitable purposes described on this website.",
        ],
      },
      {
        heading: "Intellectual property",
        body: [
          "The content, design and branding on this website belong to LUCIANA-REV CHARITY FOUNDATION unless otherwise stated. You may not reproduce content without permission except for personal, non-commercial use.",
        ],
      },
      {
        heading: "Limitation of liability",
        body: [
          "While we strive for accuracy and reliability, we are not liable for any loss or damage arising from the use of, or inability to use, this website, or from reliance on any information it contains.",
        ],
      },
      {
        heading: "Changes to these terms",
        body: [
          "We may update these terms from time to time. Changes take effect when they are posted on this page.",
        ],
      },
      {
        heading: "Governing law",
        body: [
          "These terms are governed by the laws of the Federal Republic of Nigeria.",
        ],
      },
    ],
  },
  {
    slug: "safeguarding",
    title: "Safeguarding Statement",
    updated: "2025",
    intro:
      "LUCIANA-REV CHARITY FOUNDATION is committed to the safety, dignity and wellbeing of every person, especially children and vulnerable adults, who come into contact with our work.",
    sections: [
      {
        heading: "Our commitment",
        body: [
          "We recognise our responsibility to protect children and vulnerable adults from abuse, exploitation and harm. Safeguarding is at the heart of how we operate, and we expect everyone associated with our foundation — staff, volunteers, partners and representatives — to share this commitment.",
        ],
      },
      {
        heading: "Our principles",
        items: [
          "The welfare of the child or vulnerable adult is always the priority.",
          "All people are treated with dignity and respect.",
          "We operate with transparency and appropriate consent when sharing stories or images of beneficiaries.",
          "We take reasonable steps to keep people safe in all our activities.",
        ],
      },
      {
        heading: "Reporting concerns",
        body: [
          "Anyone who has a concern about the safety of a child or vulnerable adult in connection with our work should report it promptly to us at " +
            email +
            ". We take all concerns seriously and respond appropriately, including involving the relevant authorities where required.",
        ],
      },
      {
        heading: "A living commitment",
        body: [
          "This statement will be reviewed regularly as our programmes develop, and we will put in place proportionate policies, procedures and training so that safeguarding remains a practical part of everything we do.",
        ],
      },
    ],
  },
  {
    slug: "data-protection",
    title: "Data Protection",
    updated: "2025",
    intro:
      "We are committed to handling personal data responsibly and in line with the Nigeria Data Protection Act 2023 and other applicable laws, including where our work extends internationally.",
    sections: [
      {
        heading: "Our approach",
        body: [
          "We collect the minimum personal information needed for clear purposes, keep it secure, and do not share it unnecessarily. Our small team treats confidentiality as a core responsibility.",
        ],
      },
      {
        heading: "Lawful and fair processing",
        body: [
          "We process personal data fairly and lawfully. Where we rely on consent, for example for newsletter subscriptions, you may withdraw consent at any time using the details below.",
        ],
      },
      {
        heading: "Data security",
        body: [
          "We use reasonable technical and organisational measures to protect personal data, including secure connections on this website and restrictions on access to personal information within the foundation.",
        ],
      },
      {
        heading: "International transfers",
        body: [
          "Where our international partnerships involve the transfer of personal data, we will take appropriate steps to ensure it is protected to a standard comparable with Nigerian law.",
        ],
      },
      {
        heading: "Your data rights",
        body: [
          "You may request access to, correction of, or deletion of your personal data at any time by contacting us at " +
            email +
            ".",
        ],
      },
      {
        heading: "Complaints",
        body: [
          "If you believe your personal data has been handled improperly, you may contact us directly. Nigerian residents may also exercise their right to lodge a complaint with the Nigeria Data Protection Commission.",
        ],
      },
    ],
  },
  {
    slug: "accessibility",
    title: "Accessibility Statement",
    updated: "2025",
    intro:
      "LUCIANA-REV CHARITY FOUNDATION is committed to making this website usable by as many people as possible, including people with disabilities.",
    sections: [
      {
        heading: "Our standards",
        body: [
          "We aim to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 at level AA. This includes providing alternative text for meaningful images, sufficient colour contrast, keyboard-accessible navigation, clear headings and a consistent, predictable layout.",
        ],
      },
      {
        heading: "What we have built in",
        items: [
          "Skip navigation link at the top of every page.",
          "Semantic HTML and descriptive page titles.",
          "Visible focus indicators for keyboard users.",
          "Labels on all form fields.",
          "High-contrast colour schemes using our brand palette.",
          "Readable type with strong contrast against backgrounds.",
        ],
      },
      {
        heading: "Ongoing improvement",
        body: [
          "We build and review this website with accessibility in mind. If you encounter a barrier or have a suggestion, please contact us at " +
            email +
            " and we will do our best to address it.",
        ],
      },
    ],
  },
  {
    slug: "refunds",
    title: "Donation & Refund Information",
    updated: "2025",
    intro:
      "We are deeply grateful for every donation. This page explains how donations are used and what happens if you need a refund.",
    sections: [
      {
        heading: "How donations are used",
        body: [
          "Donations are used to support our charitable programmes, including support for widows and vulnerable women, children's education, food and essential relief, health and wellbeing, and community development. We are committed to using all funds responsibly and transparently.",
        ],
      },
      {
        heading: "Donation errors",
        body: [
          "If you make a mistaken or duplicate donation, please contact us as soon as possible at " +
            email +
            " with the payment reference and we will resolve the matter promptly.",
        ],
      },
      {
        heading: "Refunds",
        body: [
          "Donations made through an error are generally refundable on request. Once funds have been committed or spent on a charitable activity, a refund may no longer be possible. We will always deal with refund requests fairly and promptly.",
        ],
      },
      {
        heading: "Payment security",
        body: [
          "When donation facilities are active on our website, payments are processed by trusted, regulated payment providers using secure, encrypted connections. We never store your card details.",
        ],
      },
    ],
  },
];