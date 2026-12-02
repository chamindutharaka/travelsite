"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/site";

export function FloatingWhatsApp() {
  const pathname = usePathname();
  const whatsappUrl = buildWhatsAppLink(
    "Hello Ceylon Holidays! I would like to plan a trip to Sri Lanka."
  );

  // Tour detail pages render a sticky booking bar at the bottom on mobile
  const isTourDetail =
    pathname.startsWith("/tours/") && pathname !== "/tours";

  return (
    <div
      className={`fixed right-4 sm:right-6 z-40 transition-all ${
        isTourDetail ? "bottom-20 lg:bottom-6" : "bottom-5 sm:bottom-6"
      }`}
      role="region"
      aria-label="WhatsApp quick contact"
    >
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Ceylon Holidays on WhatsApp"
        className="group inline-flex items-center justify-center gap-2.5 w-14 h-14 sm:w-auto sm:h-auto sm:min-h-[48px] sm:px-5 sm:py-3 rounded-full bg-[#25D366] sm:bg-[#141414] hover:bg-[#1EBE5D] sm:hover:bg-[var(--cinnamon-text)] text-white sm:text-[#FBFAF8] text-[14px] font-medium shadow-[0_12px_32px_rgba(20,20,20,0.28)] ring-4 ring-[#25D366]/20 sm:ring-0 border border-white/20 sm:border-white/15 transition-all duration-300 active:scale-95"
      >
        <MessageCircle
          className="w-6 h-6 sm:w-4 sm:h-4 shrink-0 sm:text-[#25D366] sm:group-hover:text-white transition-colors"
          aria-hidden="true"
        />
        <span className="hidden sm:inline">WhatsApp Galle</span>
      </a>
    </div>
  );
}
