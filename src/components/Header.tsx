"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Phone, Mail } from "lucide-react";
import { contact, nav, registration, site } from "@/data/site";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const navLinks = nav.filter((item) => item.href !== "/donate/");

  if (pathname?.startsWith("/studio")) {
    return null;
  }

  return (
    <>
      {/* ── Regulatory trust bar ── */}
      <div className="hidden w-full bg-primary-950 sm:block dark:bg-black/70">
        <div className="container-site flex items-center justify-between gap-4 py-2 text-[11px] tracking-wide text-white/60">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-bold text-gold-400">CAC/IT: {registration.number}</span>
            <span className="opacity-30">·</span>
            <span>TIN: {registration.tin}</span>
            <span className="hidden opacity-30 lg:inline">·</span>
            <span className="hidden lg:inline">Registered in {registration.country}</span>
          </div>
          <div className="flex items-center gap-4">
            <a href={`mailto:${contact.email}`} className="flex items-center gap-1.5 transition-colors hover:text-gold-300">
              <Mail className="h-3 w-3" />
              <span className="hidden lg:inline">{contact.email}</span>
              <span className="lg:hidden">Email</span>
            </a>
            <span className="opacity-25">·</span>
            <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="flex items-center gap-1.5 font-semibold text-gold-400 transition-colors hover:text-gold-300">
              <Phone className="h-3 w-3" />
              {contact.phone}
            </a>
          </div>
        </div>
      </div>

      {/* ── Main header — frosted glass ── */}
      <header className="sticky top-0 z-50 border-b border-black/[0.06] bg-white/85 shadow-sm backdrop-blur-2xl dark:border-white/[0.07] dark:bg-primary-950/85">
        <div className="container-site">
          <div className="flex h-[72px] items-center justify-between gap-6">

            {/* Logo */}
            <Link
              href="/"
              aria-label={`${site.name} — home`}
              className="flex shrink-0 items-center gap-3 outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
            >
              <div className="relative h-10 w-10 overflow-hidden shadow-md" style={{ borderRadius: "28%" }}>
                <Image src="/images/logo.jpg" alt="" fill className="object-cover" priority />
              </div>
              <span className="flex flex-col leading-tight">
                <span className="font-display text-[14px] font-semibold tracking-tight text-primary-900 dark:text-white">
                  {site.shortName}
                </span>
                <span className="text-[10px] font-bold tracking-[0.16em] text-gold-600 uppercase dark:text-gold-400">
                  Charity Foundation
                </span>
              </span>
            </Link>

            {/* Desktop nav — standard text links */}
            <nav aria-label="Main navigation" className="hidden flex-1 items-center justify-center gap-0 xl:flex">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`relative px-3.5 py-2 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary-400 focus-visible:ring-offset-2 rounded-md
                    ${isActive(item.href)
                      ? "text-primary-950 font-bold dark:text-white after:absolute after:bottom-0 after:left-3.5 after:right-3.5 after:h-[2px] after:rounded-full after:bg-gold-500"
                      : "text-text-muted hover:text-primary-950 dark:text-white/80 dark:hover:text-white"
                    }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Right: theme toggle + donate + burger */}
            <div className="flex shrink-0 items-center gap-2.5">
              <ThemeToggle />

              <Link
                href="/donate/"
                className="hidden items-center gap-1.5 rounded-xl bg-gold-500 px-5 py-2.5 text-[13px] font-bold text-primary-950 shadow-sm transition-all hover:-translate-y-px hover:bg-gold-400 hover:shadow-md sm:inline-flex"
              >
                Donate
              </Link>

              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-black/[0.08] bg-white/60 text-primary-800 transition-colors hover:bg-primary-50 dark:border-white/10 dark:bg-white/5 dark:text-white/70 dark:hover:bg-white/10 xl:hidden"
              >
                {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile drawer */}
        {menuOpen && (
          <div
            id="mobile-menu"
            className="border-t border-black/[0.05] bg-white/95 backdrop-blur-xl dark:border-white/[0.06] dark:bg-primary-950/95 xl:hidden"
          >
            <nav aria-label="Mobile navigation" className="container-site py-5">
              <ul className="space-y-0.5">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={`block rounded-lg px-4 py-3 text-[15px] font-medium transition-colors ${
                        item.href === "/donate/"
                          ? "mt-3 bg-gold-500 text-center font-bold text-primary-950"
                          : isActive(item.href)
                            ? "bg-primary-50 font-semibold text-primary-800 dark:bg-white/10 dark:text-white"
                            : "text-ink/70 hover:bg-primary-50/80 hover:text-primary-800 dark:text-white/60 dark:hover:bg-white/8 dark:hover:text-white"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-black/[0.05] pt-4 text-[11px] text-ink/35 dark:border-white/[0.06] dark:text-white/30">
                CAC/IT: {registration.number} · TIN: {registration.tin} · Registered in {registration.country}
              </p>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}