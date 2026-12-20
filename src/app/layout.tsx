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
import { contact, isPlaceholder, site } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(
    isPlaceholder(contact.website) ? "https://example.org" : contact.website,
  ),
  title: {
    default: `${site.name} — Giving Hope. Changing Lives.`,
    template: `%s | ${site.name}`,
  },
  description: site.purpose,
  keywords: [
    "charity",
    "Nigeria",
    "LUCIANA-REV CHARITY FOUNDATION",
    "widows",
    "children",
    "empowerment",
    "community development",
    "humanitarian aid",
  ],
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "/",
    siteName: site.name,
    title: `${site.name} — Giving Hope. Changing Lives.`,
    description: site.purpose,
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${site.name} — Giving Hope. Changing Lives.`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Giving Hope. Changing Lives.`,
    description: site.purpose,
    images: ["/images/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className="h-full">
      <body className="flex min-h-full flex-col">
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
