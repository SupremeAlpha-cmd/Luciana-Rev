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
import { EnvelopeSimple, MapPin, Phone } from "@phosphor-icons/react";
import { FacebookIcon, InstagramIcon, YouTubeIcon, TikTokIcon } from "./SocialIcons";

const socialIconMap: Record<string, React.FC<{ className?: string }>> = {
  Facebook: FacebookIcon,
  Instagram: InstagramIcon,
  YouTube: YouTubeIcon,
  TikTok: TikTokIcon,
};

export function Footer() {
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="bg-[#150a28] text-[#c9bce0]">
      <div className="container-site pb-9 pt-[52px]">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-12 lg:gap-12">
          {/* Column 1: Brand & Socials */}
          <div className="col-span-2 flex flex-col lg:col-span-4">
            <Wordmark inverted />

            <p className="mt-5 font-display text-lg font-normal text-gold-300">
              {site.tagline}
            </p>

            <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-white/75">
              {site.message}
            </p>

            {socials.length > 0 && (
            <div className="mt-6">
              <span className="text-xs font-medium text-white/60">Connect with us</span>
              <ul className="mt-3 flex flex-wrap gap-2">
                {socials.map((social) => {
                  const Icon = socialIconMap[social.label];
                  return Icon ? (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        aria-label={social.label}
                        className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    </li>
                  ) : null;
                })}
              </ul>
            </div>
            )}
          </div>

          {/* Column 2: Explore */}
          <nav aria-label="Explore" className="lg:col-span-2 lg:pl-2">
            <h2 className="text-sm font-medium text-white">Explore</h2>
            <ul className="mt-2 text-sm">
              {footerQuickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex min-h-[48px] items-center text-white/75 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3: Trust & Policies */}
          <nav aria-label="Governance & Policies" className="lg:col-span-3">
            <h2 className="text-sm font-medium text-white">Trust &amp; policies</h2>
            <ul className="mt-2 text-sm">
              {legalLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex min-h-[48px] items-center text-white/75 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 4: Get in Touch */}
          <div className="col-span-2 flex flex-col lg:col-span-3">
            <h2 className="text-sm font-medium text-white">Get in touch</h2>

            <address className="mt-2 text-sm text-white/75 not-italic">
              {contact.address && (
                <div className="flex min-h-[48px] items-center gap-2.5">
                  <MapPin size={16} weight="regular" className="shrink-0 text-gold-300" />
                  <span>{contact.address}</span>
                </div>
              )}

              <a
                href={`mailto:${contact.email}`}
                className="flex min-h-[48px] items-center gap-2.5 transition-colors hover:text-white"
              >
                <EnvelopeSimple size={16} weight="regular" className="shrink-0 text-gold-300" />
                <span className="min-w-0">
                  <span className="block text-[11px] font-bold uppercase tracking-[.14em] text-white/50">Email us</span>
                  <span className="block break-all font-semibold text-white/90">{contact.email}</span>
                </span>
              </a>

              {contact.phone && (
                <a
                  href={`tel:${contact.phone.replace(/\s/g, "")}`}
                  className="flex min-h-[48px] items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Phone size={16} weight="regular" className="shrink-0 text-gold-300" />
                  <span>
                    <span className="block text-[11px] font-bold uppercase tracking-[.14em] text-white/50">Call us</span>
                    <span className="block font-semibold text-white/90">{contact.phone}</span>
                  </span>
                </a>
              )}

              <p className="mt-3 leading-relaxed text-white/60">
                Registered in {registration.country} · CAC {registration.number} · TIN {registration.tin}
              </p>
            </address>

            <div className="mt-6">
              <Link
                href="/donate/"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#d0992c] px-6 py-2.5 text-sm font-extrabold text-[#241038] transition-colors hover:bg-[#b57f1d] hover:text-white"
              >
                Donate now
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-black/20">
        <div className="container-site flex flex-col items-center justify-between gap-4 py-6 text-center text-xs text-white/70 sm:flex-row sm:text-left">
          <div className="space-y-1">
            <p>
              Registered Charity in {registration.country} · CAC/IT Registration No:{" "}
              <span className="font-medium text-white">{registration.number}</span> · TIN:{" "}
              <span className="font-medium text-white">{registration.tin}</span>
            </p>
            <p>
              &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
            </p>
          </div>

          <Link
            href={registration.certificatePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center gap-1.5 rounded-lg border border-white/20 px-4 py-1.5 text-xs text-white/80 transition-colors hover:border-white/40 hover:text-white"
          >
            <span>{registration.certificateLabel}</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
