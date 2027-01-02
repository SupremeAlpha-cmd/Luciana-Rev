export type NavItem = {
  label: string;
  href: string;
};

export const site = {
  name: "LUCIANA-REV CHARITY FOUNDATION",
  shortName: "Luciana-Rev",
  tagline: "Giving Hope. Changing Lives.",
  message:
    "You are not forgotten. There is hope. Together, we can make a difference.",
  taglineFull: "Giving Hope. Changing Lives.",
  purpose:
    "We are committed to supporting vulnerable individuals, families, widows, children and communities facing hardship. Through compassion, practical support, empowerment and community development, we seek to bring hope to people who need it most.",
} as const;

export const registration = {
  country: "Nigeria",
  number: "8075036",
  tin: "32456430-0001",
  date: "14 November 2024",
  certificatePath: "/certificate/luciana-rev-cac-certificate.pdf",
  certificateLabel: "View registration certificate (PDF)",
} as const;

export type ContactInfo = {
  email: string;
  /** Null until the foundation confirms an official phone number — never invent one. */
  phone: string | null;
  /** Null until the foundation confirms an official address — never invent one. */
  address: string | null;
  website: string;
};

export const contact: ContactInfo = {
  email: "lucianarevcharityfoundation@gmail.com",
  phone: null, // set when the foundation confirms an official phone number
  address: null, // set when the foundation confirms an official address
  website: "https://luciana-rev.com",
};

// Only list social accounts with real URLs — dead "#" links erode trust.
// Add entries here when the foundation confirms its accounts.
export const socials: NavItem[] = [];

export const forms = {
  contact: "mgavwjrz",    // Formspree form ID
  volunteer: "mgavwjrz",  // same endpoint — _subject differentiates in inbox
  newsletter: "mgavwjrz", // same endpoint — _subject differentiates in inbox
} as const;

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about/" },
  { label: "Our Founder", href: "/about/founder/" },
  { label: "Our Programmes", href: "/programmes/" },
  { label: "Our Impact", href: "/impact/" },
  { label: "Get Involved", href: "/get-involved/" },
  { label: "News & Stories", href: "/news/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "Donate", href: "/donate/" },
  { label: "Contact", href: "/contact/" },
];

export const footerQuickLinks: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about/" },
  { label: "About the Founder", href: "/about/founder/" },
  { label: "Our Programmes", href: "/programmes/" },
  { label: "Foundation Schools", href: "/programmes/schools/" },
  { label: "Our Impact", href: "/impact/" },
  { label: "Donate", href: "/donate/" },
  { label: "Volunteer", href: "/volunteer/" },
  { label: "Partner With Us", href: "/partner/" },
  { label: "News & Stories", href: "/news/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "Contact", href: "/contact/" },
];

export const legalLinks: NavItem[] = [
  { label: "Privacy Policy", href: "/legal/privacy-policy/" },
  { label: "Cookie Policy", href: "/legal/cookie-policy/" },
  { label: "Terms & Conditions", href: "/legal/terms/" },
  { label: "Safeguarding Statement", href: "/legal/safeguarding/" },
  { label: "Data Protection", href: "/legal/data-protection/" },
  { label: "Accessibility Statement", href: "/legal/accessibility/" },
  { label: "Donation & Refund Information", href: "/legal/refunds/" },
];

export const isPlaceholder = (value: string | null | undefined) =>
  !value || value.includes("PLACEHOLDER") || value.includes("YOUR_FORM_ID");