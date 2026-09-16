import Link from "next/link";
import {
  contact,
  footerQuickLinks,
  legalLinks,
  registration,
  site,
  socials,
} from "@/data/site";
import { Wordmark } from "./Wordmark";

export function Footer() {
  return (
    <footer className="bg-primary-950 text-white">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Wordmark />
          <p className="mt-4 text-sm text-white/70">
            {site.tagline}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-white/60">
            {site.message}
          </p>
          <ul className="mt-6 flex gap-3">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-white/10 text-sm font-semibold text-white/80 transition-colors hover:bg-white/20"
                  aria-label={`${social.label} (link placeholder)`}
                >
                  {social.label[0]}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Quick links">
          <h2 className="mb-4 text-xs font-bold tracking-[0.18em] text-primary-300 uppercase">
            Quick Links
          </h2>
          <ul className="grid grid-cols-1 gap-2.5 text-sm">
            {footerQuickLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-white/70 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Legal">
          <h2 className="mb-4 text-xs font-bold tracking-[0.18em] text-primary-300 uppercase">
            Legal &amp; Trust
          </h2>
          <ul className="grid grid-cols-1 gap-2.5 text-sm">
            {legalLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-white/70 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 text-xs font-bold tracking-[0.18em] text-primary-300 uppercase">
            Get in Touch
          </h2>
          <address className="space-y-2.5 text-sm text-white/70 not-italic">
            <p>{contact.address}</p>
            <p>
              <a
                href={`mailto:${contact.email}`}
                className="text-white/70 transition-colors hover:text-white"
              >
                {contact.email}
              </a>
            </p>
            <p>
              <a
                href={`tel:${contact.phone.replace(/\s/g, "")}`}
                className="text-white/70 transition-colors hover:text-white"
              >
                {contact.phone}
              </a>
            </p>
          </address>
          <Link
            href="/donate/"
            className="mt-6 inline-flex rounded-sm bg-white px-6 py-3 text-sm font-semibold text-primary-950 transition-colors hover:bg-mist"
          >
            Donate Now
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col items-center justify-between gap-3 py-6 text-center text-xs text-white/60 sm:flex-row sm:text-left">
          <div>
            <p>
              Registered in {registration.country} · Registration Number:{" "}
              {registration.number} · Tax Identification Number:{" "}
              {registration.tin}
            </p>
            <p className="mt-1.5">
              &copy; {new Date().getFullYear()} {site.name}. All Rights
              Reserved. Together, we can make a difference.
            </p>
          </div>
          <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1">
            {legalLinks.slice(0, 3).map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}