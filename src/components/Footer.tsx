"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  contact,
  footerQuickLinks,
  legalLinks,
  registration,
  site,
  socials,
} from "@/data/site";
import { Wordmark } from "./Wordmark";
import { Mail, Phone, MapPin } from "lucide-react";
import { FacebookIcon, InstagramIcon, YouTubeIcon, TikTokIcon } from "./SocialIcons";

const socialIconMap: Record<string, React.FC<{ className?: string }>> = {
  Facebook: FacebookIcon,
  Instagram: InstagramIcon,
  YouTube: YouTubeIcon,
  TikTok: TikTokIcon,
};

export function Footer() {
  const pathname = usePathname();

  if (pathname?.startsWith("/studio")) {
    return null;
  }

  return (
    <footer className="bg-primary-950 text-white">
      {/* Main Footer Container */}
      <div className="container-site pt-20 pb-16 lg:pt-24 lg:pb-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-16">
          {/* Column 1: Brand & Identity (Spacious 4 cols on desktop) */}
          <div className="flex flex-col lg:col-span-4">
            <Wordmark inverted />

            <p className="mt-6 font-display text-lg font-medium text-gold-300">
              {site.tagline}
            </p>

            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/85">
              {site.message}
            </p>

            {/* Social Icons */}
            <div className="mt-8">
              <span className="text-xs font-bold tracking-widest text-primary-200 uppercase">
                Connect with us
              </span>
              <ul className="mt-3 flex flex-wrap gap-2">
                {socials.map((social) => {
                  const Icon = socialIconMap[social.label];
                  return Icon ? (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        aria-label={social.label}
                        className="inline-flex h-9 w-9 items-center justify-center border border-white/15 bg-white/10 text-white/80 transition-all hover:-translate-y-0.5 hover:border-gold-400/50 hover:bg-gold-500/20 hover:text-gold-300"
                        style={{ borderRadius: "28%" }}
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    </li>
                  ) : null;
                })}
              </ul>
            </div>
          </div>

          {/* Column 2: Quick Links (2.5 cols) */}
          <nav aria-label="Explore" className="lg:col-span-2 lg:pl-2">
            <h2 className="text-xs font-bold tracking-[0.2em] text-gold-300 uppercase">
              Explore
            </h2>
            <ul className="mt-5 space-y-3.5 text-sm">
              {footerQuickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/85 transition-colors hover:text-white hover:underline hover:decoration-gold-400 hover:underline-offset-4"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3: Legal & Trust (3 cols) */}
          <nav aria-label="Governance & Policies" className="lg:col-span-3">
            <h2 className="text-xs font-bold tracking-[0.2em] text-gold-300 uppercase">
              Trust &amp; Policies
            </h2>
            <ul className="mt-5 space-y-3.5 text-sm">
              {legalLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/85 transition-colors hover:text-white hover:underline hover:decoration-gold-400 hover:underline-offset-4"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 4: Contact & Donate (3 cols) */}
          <div className="flex flex-col lg:col-span-3">
            <h2 className="text-xs font-bold tracking-[0.2em] text-gold-300 uppercase">
              Get in Touch
            </h2>

            <address className="mt-5 space-y-4 text-sm text-white/85 not-italic">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-300" />
                <span>{contact.address}</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-primary-300" />
                <a
                  href={`mailto:${contact.email}`}
                  className="break-all transition-colors hover:text-white"
                >
                  {contact.email}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-primary-300" />
                <a
                  href={`tel:${contact.phone.replace(/\s/g, "")}`}
                  className="transition-colors hover:text-white"
                >
                  {contact.phone}
                </a>
              </div>
            </address>

            <div className="mt-8 pt-2">
              <Link
                href="/donate/"
                className="group inline-flex items-center justify-center rounded-xl bg-gold-400 px-6 py-3 text-sm font-bold text-primary-950 shadow-md transition-all hover:-translate-y-0.5 hover:bg-gold-300 hover:shadow-lg"
              >
                <span>Donate Now</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Spacious Bottom Bar */}
      <div className="border-t border-white/10 bg-black/20">
        <div className="container-site flex flex-col items-center justify-between gap-4 py-8 text-center text-xs text-white/75 sm:flex-row sm:text-left">
          <div className="space-y-1.5">
            <p>
              Registered Charity in {registration.country} · CAC/IT Registration
              No: <strong className="text-white">{registration.number}</strong> ·
              TIN: <strong className="text-white">{registration.tin}</strong>
            </p>
            <p>
              &copy; {new Date().getFullYear()} {site.name}. All Rights
              Reserved.
            </p>
          </div>

          <div>
            <Link
              href={registration.certificatePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-white/20 px-3 py-1.5 text-xs text-white/85 transition-colors hover:border-gold-400 hover:text-gold-300"
            >
              <span>{registration.certificateLabel}</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}