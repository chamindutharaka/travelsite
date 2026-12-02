"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Compass } from "lucide-react";
// Currency toggle commented out until tour prices are confirmed:
// import { CURRENCIES, CurrencyCode, site } from "@/lib/site";
// import { useCurrency } from "@/components/providers/CurrencyProvider";
import { site } from "@/lib/site";
import { EDITORIAL_EASE } from "@/components/motion/MotionPrimitives";
import { LanguageSwitcher } from "./LanguageSwitcher";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/tours", label: "Tours" },
  { href: "/destinations", label: "Destinations" },
  { href: "/experiences", label: "Experiences" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Travel Guide" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

// const CURRENCY_CODES: CurrencyCode[] = ["USD", "EUR", "GBP", "LKR"];

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const pathname = usePathname();
  const prevPathname = React.useRef(pathname);
  const shouldReduceMotion = useReducedMotion();
  // const { currency, setCurrency } = useCurrency();

  useEffect(() => {
    if (prevPathname.current !== pathname) {
      prevPathname.current = pathname;
      onClose();
    }
  }, [pathname, onClose]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="mobile-navigation-menu"
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
          animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
          transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-40 lg:hidden bg-[#141414] text-[#FBFAF8] flex flex-col justify-between px-6 pt-24 pb-6 pb-safe overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
        >
          <div className="relative z-10">
            {/* Links */}
            <nav className="mt-2 space-y-0.5" aria-label="Mobile navigation links">
              {navLinks.map((link, idx) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <motion.div
                    key={link.href}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.32,
                      delay: shouldReduceMotion ? 0 : 0.04 + idx * 0.028,
                      ease: EDITORIAL_EASE,
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className={`group flex items-center justify-between min-h-[48px] py-2.5 border-b border-white/10 transition-colors ${
                        isActive ? "text-[#EF6427]" : "text-white/90 hover:text-white"
                      }`}
                    >
                      <div className="flex items-baseline gap-3.5">
                        <span className="font-mono text-[11px] tracking-[0.16em] text-white/40 group-hover:text-[#EF6427] transition-colors">
                          0{idx + 1}
                        </span>
                        <span className="font-serif text-[21px] font-normal tracking-[-0.01em]">
                          {link.label}
                        </span>
                      </div>
                      <ArrowUpRight
                        className={`w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          isActive ? "text-[#EF6427]" : "text-white/40 group-hover:text-white"
                        }`}
                        aria-hidden="true"
                      />
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            {/* Primary Plan Trip CTA inside the menu */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.35,
                delay: shouldReduceMotion ? 0 : 0.28,
                ease: EDITORIAL_EASE,
              }}
              className="mt-7 p-4 rounded-2xl bg-[#1C1C1C] border border-white/12 space-y-3"
            >
              <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#EF6427]">
                <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Tailor-made itineraries</span>
              </div>
              <p className="text-[13.5px] text-white/75 leading-relaxed">
                Share your travel dates and pace — our Galle specialists reply {site.responseTime}.
              </p>
              <Link
                href="/plan-your-trip"
                onClick={onClose}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full font-medium text-[15px] text-white bg-[#EF6427] hover:bg-[#d8541c] transition-colors"
              >
                <span>Plan your trip</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </motion.div>

            {/* Language Switcher inside the mobile menu */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.35,
                delay: shouldReduceMotion ? 0 : 0.33,
                ease: EDITORIAL_EASE,
              }}
              className="mt-6 pt-5 border-t border-white/12"
            >
              <LanguageSwitcher variant="mobile" onSelectComplete={onClose} />
            </motion.div>
          </div>

          <div className="relative z-10 mt-8 pt-4 border-t border-white/12 flex items-center justify-between gap-4 text-[13px] text-white/75">
            <a
              href={site.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-white hover:text-[#25D366] transition-colors"
            >
              WhatsApp {site.phoneDisplay}
            </a>
            <a href={`mailto:${site.email}`} className="hover:text-white truncate">
              {site.email}
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
