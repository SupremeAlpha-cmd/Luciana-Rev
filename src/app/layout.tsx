import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/playfair-display/400.css";
import "@fontsource/libre-franklin/400.css";
import "@fontsource/libre-franklin/500.css";
import "@fontsource/libre-franklin/600.css";
import "@fontsource/libre-franklin/700.css";
import "@fontsource/libre-franklin/800.css";
import "@fontsource/source-serif-4/400-italic.css";
import "@fontsource/source-serif-4/600-italic.css";
import "./globals.css";
import { SkipLink } from "@/components/SkipLink";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";
import { contact, registration, site } from "@/data/site";
import { absoluteUrl, siteUrl } from "@/lib/site-url";
import { defaultDescription, defaultTitle, ogImage } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: `%s | ${site.name}`,
  },
  description: defaultDescription,
  applicationName: site.name,
  keywords: [
    "Luciana-Rev Charity Foundation",
    "charity Nigeria",
    "NGO Nigeria",
    "widow support Nigeria",
    "child education charity",
    "women empowerment Nigeria",
    "donate to charity Nigeria",
    "humanitarian aid",
    "community development",
  ],
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  publisher: site.name,
  category: "charity",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: siteUrl,
    siteName: site.name,
    title: defaultTitle,
    description: defaultDescription,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [ogImage.url],
  },
  other: {
    "geo.region": "NG",
    "geo.placename": "Nigeria",
  },
};

/**
 * Structured data (SEO + GEO): one factual entity graph so search engines
 * and AI answer engines describe the foundation correctly.
 * Only verified facts: CAC registration, contact email, programmes.
 * No invented address, socials, stats or ratings.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "NGO",
      "@id": `${siteUrl}/#organization`,
      name: site.name,
      alternateName: site.shortName,
      slogan: site.tagline,
      description: defaultDescription,
      url: siteUrl,
      logo: absoluteUrl("/images/logo-eagle-512.png"),
      image: absoluteUrl("/images/og-luciana-eagle.png"),
      email: contact.email,
      ...(contact.phone ? { telephone: contact.phone } : {}),
      foundingDate: "2024-11-14",
      identifier: [
        {
          "@type": "PropertyValue",
          propertyID: "CAC Registration Number (Nigeria)",
          value: registration.number,
        },
        {
          "@type": "PropertyValue",
          propertyID: "Tax Identification Number (Nigeria)",
          value: registration.tin,
        },
      ],
      areaServed: { "@type": "Country", name: "Nigeria" },
      knowsAbout: [
        "Widow support",
        "Child support and education",
        "Women empowerment",
        "Food and essential relief",
        "Health and wellbeing",
        "Community development",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "general enquiries",
        email: contact.email,
        ...(contact.phone ? { telephone: contact.phone } : {}),
        availableLanguage: ["en"],
      },
      potentialAction: {
        "@type": "DonateAction",
        name: "Donate to LUCIANA-REV CHARITY FOUNDATION",
        target: {
          "@type": "EntryPoint",
          urlTemplate: absoluteUrl("/donate/"),
          actionPlatform: [
            "https://schema.org/DesktopWebPlatform",
            "https://schema.org/MobileWebPlatform",
          ],
        },
        recipient: { "@id": `${siteUrl}/#organization` },
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: site.name,
      alternateName: site.shortName,
      description: defaultDescription,
      inLanguage: "en-NG",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/#webpage`,
      url: siteUrl,
      name: defaultTitle,
      description: defaultDescription,
      inLanguage: "en-NG",
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": `${siteUrl}/#organization` },
      primaryImageOfPage: absoluteUrl("/images/og-luciana-eagle.png"),
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className="h-full">
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>
          <SkipLink />
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
