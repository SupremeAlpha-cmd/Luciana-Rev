"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { EnvelopeSimple, List, Phone, X } from "@phosphor-icons/react";
import { contact, nav, registration, site } from "@/data/site";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
      {/* Trust bar */}
      <div className="hidden w-full bg-primary-950 sm:block">
        <div className="container-site flex items-center justify-between gap-4 py-2 text-xs text-white/70">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-medium text-gold-300">CAC/IT: {registration.number}</span>
            <span className="opacity-30">·</span>
            <span>TIN: {registration.tin}</span>
            <span className="hidden opacity-30 lg:inline">·</span>
            <span className="hidden lg:inline">Registered in {registration.country}</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={`mailto:${contact.email}`}
              className="flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <EnvelopeSimple size={14} weight="regular" />
              <span className="hidden lg:inline">{contact.email}</span>
              <span className="lg:hidden">Email</span>
            </a>
            <span className="opacity-25">·</span>
            <a
              href={`tel:${contact.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-1.5 font-medium text-gold-300 transition-colors hover:text-white"
            >
              <Phone size={14} weight="regular" />
              {contact.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header
        className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
          scrolled
            ? "border-border-base bg-canvas/95 backdrop-blur-md"
            : "border-transparent bg-canvas"
        }`}
      >
        <div className="container-site">
          <div className="flex h-16 items-center justify-between gap-6">
            <Link
              href="/"
              aria-label={`${site.name} — home`}
              className="flex shrink-0 items-center gap-3 outline-none"
            >
              <div className="relative h-9 w-9 overflow-hidden rounded-lg border border-border-base">
                <Image src="/images/logo.jpg" alt="" fill className="object-cover" priority />
              </div>
              <span className="flex flex-col leading-tight">
                <span className="font-display text-base font-normal text-text-main">
                  {site.shortName}
                </span>
                <span className="text-[11px] text-text-muted">Charity Foundation</span>
              </span>
            </Link>

            <nav aria-label="Main navigation" className="hidden flex-1 items-center justify-center gap-1 xl:flex">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive(item.href)
                      ? "text-primary-700 dark:text-gold-300"
                      : "text-text-muted hover:text-text-main"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-2.5">
              <ThemeToggle />

              <Link
                href="/donate/"
                className="hidden items-center gap-1.5 rounded-lg bg-gold-400 px-4 py-2 text-sm font-medium text-primary-950 transition-colors hover:bg-gold-300 sm:inline-flex"
              >
                Donate
              </Link>

              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-base bg-surface text-text-main transition-colors hover:bg-surface-alt xl:hidden"
              >
                {menuOpen ? <X size={18} weight="regular" /> : <List size={18} weight="regular" />}
              </button>
            </div>
          </div>
        </div>

        {menuOpen && (
          <div
            id="mobile-menu"
            className="border-t border-border-base bg-surface xl:hidden"
          >
            <nav aria-label="Mobile navigation" className="container-site py-4">
              <ul className="space-y-1">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                        item.href === "/donate/"
                          ? "mt-3 bg-gold-400 text-center text-primary-950"
                          : isActive(item.href)
                            ? "bg-surface-alt text-primary-700 dark:text-gold-300"
                            : "text-text-muted hover:bg-surface-alt hover:text-text-main"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-border-base pt-3 text-xs text-text-muted">
                CAC/IT: {registration.number} · TIN: {registration.tin} · Registered in {registration.country}
              </p>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
