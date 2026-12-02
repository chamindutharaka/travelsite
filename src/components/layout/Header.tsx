"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "./Container";
import { MobileNav } from "./MobileNav";
import { LanguageSwitcher } from "./LanguageSwitcher";
// Currency switcher commented out until tour prices are confirmed:
// import { useCurrency } from "@/components/providers/CurrencyProvider";
// import { CURRENCIES, CurrencyCode, site } from "@/lib/site";
import { site } from "@/lib/site";

const HERO_ROUTES = new Set([
  "/",
  "/about",
  "/destinations",
  "/tours",
  "/experiences",
  "/gallery",
  "/blog",
  "/contact",
  "/plan-your-trip",
]);

// const CURRENCY_CODES: CurrencyCode[] = ["USD", "EUR", "GBP", "LKR"];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const pathname = usePathname();
  // const { currency, setCurrency } = useCurrency();
  const hasFullBleedHero = HERO_ROUTES.has(pathname);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 32);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/tours", label: "Tours" },
    { href: "/destinations", label: "Destinations" },
    { href: "/experiences", label: "Experiences" },
    { href: "/gallery", label: "Gallery" },
    { href: "/blog", label: "Guide" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  // Transparent over photo/video hero, smoothly transitioning to frosted warm ivory on scroll
  const useLightBar = !hasFullBleedHero || isScrolled;

  return (
    <>
      <header
        className={`${
          hasFullBleedHero || isMobileNavOpen ? "fixed" : "sticky"
        } top-0 left-0 right-0 z-50 w-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isMobileNavOpen
            ? "bg-[#141414] lg:bg-[#FBFAF8]/95 border-b border-white/10 lg:border-black/10 py-4 lg:py-3 text-white lg:text-[#1A1A1A]"
            : useLightBar
            ? "bg-[#FBFAF8]/95 backdrop-blur-md border-b border-black/10 py-3 text-[#1A1A1A]"
            : "bg-gradient-to-b from-[#141414]/65 via-[#141414]/25 to-transparent py-4 text-white"
        }`}
      >
        <Container size="wide">
          <div className="flex items-center justify-between gap-3">
            {/* Brand Lockup */}
            <Link
              href="/"
              onClick={() => isMobileNavOpen && setIsMobileNavOpen(false)}
              className="group flex flex-col justify-center min-h-[44px] rounded-sm"
            >
              <span
                className={`font-serif text-[1.25rem] sm:text-2xl font-medium tracking-[-0.02em] leading-none transition-colors duration-300 ${
                  isMobileNavOpen
                    ? "text-white lg:text-[#1A1A1A]"
                    : useLightBar
                    ? "text-[#1A1A1A] group-hover:text-[var(--cinnamon-text)]"
                    : "text-white group-hover:text-white/85"
                }`}
              >
                {site.brandName}
              </span>
              <span
                className={`text-[11px] font-medium uppercase tracking-[0.2em] mt-1 transition-colors duration-300 ${
                  isMobileNavOpen
                    ? "text-white/65 lg:text-[var(--ink-muted)]"
                    : useLightBar
                    ? "text-[var(--ink-muted)]"
                    : "text-white/80"
                }`}
              >
                {site.city} · {site.country}
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav
              className="hidden lg:flex items-center gap-1"
              aria-label="Main Navigation"
            >
              {navLinks.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-3 py-2 min-h-[44px] inline-flex items-center text-[14.5px] font-medium tracking-[-0.005em] transition-colors duration-300 hover-underline ${
                      useLightBar
                        ? isActive
                          ? "text-[var(--cinnamon-text)]"
                          : "text-[#1A1A1A]/85 hover:text-[#1A1A1A]"
                        : isActive
                        ? "text-[#FBFAF8] underline underline-offset-4 decoration-[#EF6427]"
                        : "text-white/90 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Language Switcher + CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <LanguageSwitcher variant="header" useLightBar={useLightBar} />
              {/*
              <label htmlFor="desktop-currency" className="sr-only">
                Display currency (approximate)
              </label>
              <select
                id="desktop-currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                title="Approximate currency conversion"
                className={`min-h-[44px] px-3 py-1.5 rounded-full text-[13px] font-medium border transition-colors cursor-pointer ${
                  useLightBar
                    ? "bg-transparent border-black/15 text-[#1A1A1A]"
                    : "bg-white/10 border-white/25 text-white backdrop-blur-sm"
                }`}
              >
                {CURRENCY_CODES.map((code) => (
                  <option
                    key={code}
                    value={code}
                    className="bg-[#141414] text-white"
                  >
                    {CURRENCIES[code].code}
                  </option>
                ))}
              </select>
              */}

              <Link
                href="/plan-your-trip"
                className={`inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-full text-[14.5px] font-medium tracking-wide transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  useLightBar
                    ? "bg-[#1A1A1A] text-[#FBFAF8] hover:bg-[var(--cinnamon-text)] hover:text-white"
                    : "bg-[#FBFAF8] text-[#1A1A1A] hover:bg-[var(--cinnamon-text)] hover:text-white"
                }`}
              >
                Plan your trip
              </Link>
            </div>

            {/* Mobile Controls: Language Switcher + Animated 3-line to X Menu Button */}
            <div className="flex items-center gap-2 lg:hidden">
              <LanguageSwitcher
                variant="header"
                useLightBar={isMobileNavOpen ? false : useLightBar}
              />

              <button
                type="button"
                onClick={() => setIsMobileNavOpen((prev) => !prev)}
                aria-expanded={isMobileNavOpen}
                aria-controls="mobile-navigation-menu"
                aria-label={isMobileNavOpen ? "Close navigation menu" : "Open navigation menu"}
                className={`w-11 h-11 flex items-center justify-center rounded-full border transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isMobileNavOpen
                    ? "border-white/25 bg-white/10 text-white hover:bg-white/20"
                    : useLightBar
                    ? "border-black/15 text-[#1A1A1A] hover:bg-black/5"
                    : "border-white/25 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20"
                }`}
              >
                <span className="flex flex-col items-center justify-center gap-[4px] w-[18px] h-[18px]" aria-hidden="true">
                  <span
                    className={`block w-[18px] h-[1.5px] rounded-full bg-current origin-center transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isMobileNavOpen ? "translate-y-[5.5px] rotate-45" : ""
                    }`}
                  />
                  <span
                    className={`block w-[18px] h-[1.5px] rounded-full bg-current origin-center transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isMobileNavOpen ? "opacity-0 scale-x-0" : "opacity-100 scale-x-100"
                    }`}
                  />
                  <span
                    className={`block w-[18px] h-[1.5px] rounded-full bg-current origin-center transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isMobileNavOpen ? "-translate-y-[5.5px] -rotate-45" : ""
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>
        </Container>
      </header>

      <MobileNav
        isOpen={isMobileNavOpen}
        onClose={() => setIsMobileNavOpen(false)}
      />
    </>
  );
}
