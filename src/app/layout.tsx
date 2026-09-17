import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SkipLink } from "@/components/SkipLink";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";
import { contact, isPlaceholder, site } from "@/data/site";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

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
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${playfairDisplay.variable} h-full`}
    >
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