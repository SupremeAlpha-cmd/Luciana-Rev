"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { List, X } from "@phosphor-icons/react";
import { nav, registration, site } from "@/data/site";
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

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <>
      {/* Main header */}
      <header
        className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
          scrolled
            ? "border-[#e5dcf4] bg-white/95 backdrop-blur-md dark:border-[#2b184a] dark:bg-[#0c0617]/95"
            : "border-[#e5dcf4] bg-white dark:border-[#2b184a] dark:bg-[#0c0617]"
        }`}
      >
        <div className="container-site">
          <div className="flex h-[65px] items-center justify-between gap-6">
            <Link
              href="/"
              aria-label={`${site.name} — home`}
              className="flex shrink-0 items-center gap-3 outline-none"
            >
              <div className="relative h-12 w-12 shrink-0">
                <Image
                  src="/images/logo-eagle.png"
                  alt=""
                  width={96}
                  height={82}
                  className="h-full w-full object-contain"
                  priority
                />
              </div>
              <span className="flex flex-col leading-tight">
                <span className="text-[17px] font-extrabold tracking-[-0.01em] text-[#241038] dark:text-[#f7f4fc]">
                  {site.shortName}
                </span>
                <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#b57f1d]">Charity Foundation</span>
              </span>
            </Link>

            <nav aria-label="Main navigation" className="hidden flex-1 items-center justify-center gap-1 min-[1440px]:flex">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`inline-flex min-h-[44px] items-center whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium transition-colors ${
                    isActive(item.href)
                      ? "text-[#241038] dark:text-[#f7f4fc]"
                      : "text-[#3d3350] hover:text-[#241038] dark:text-[#b9a8d4] dark:hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-2.5">
              <span className="hidden sm:inline-flex"><ThemeToggle /></span>

              <Link
                href="/donate/"
                className="inline-flex min-h-[48px] items-center gap-1.5 rounded-full bg-[#d0992c] px-4 text-sm font-extrabold text-[#241038] transition-colors hover:bg-[#b57f1d] hover:text-white sm:px-6"
              >
                Donate
              </Link>

              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-border-base bg-surface text-text-main transition-colors hover:bg-surface-alt min-[1440px]:hidden"
              >
                {menuOpen ? <X size={18} weight="regular" /> : <List size={18} weight="regular" />}
              </button>
            </div>
          </div>
        </div>

        {menuOpen && (
          <div
            id="mobile-menu"
            className="border-t border-border-base bg-surface min-[1440px]:hidden"
          >
            <nav aria-label="Mobile navigation" className="container-site py-4">
              <ul className="space-y-1">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={`flex min-h-[48px] items-center rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                        item.href === "/donate/"
                          ? "mt-3 bg-gold-400 text-center text-primary-950"
                          : isActive(item.href)
                            ? "bg-surface-alt text-[#241038] dark:text-[#f7f4fc]"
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
      {!pathname?.startsWith("/donate") && (
        <>
          <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#e5dcf4] bg-white/95 p-3 backdrop-blur-md dark:border-[#2b184a] dark:bg-[#0c0617]/95 sm:hidden">
            <Link href="/donate/" className="flex min-h-[52px] items-center justify-center rounded-full bg-[#d0992c] px-6 text-base font-extrabold text-[#241038]">
              Donate
            </Link>
          </div>
        </>
      )}
    </>
  );
}
