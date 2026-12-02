"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { site } from "@/lib/site";
import {
  EditorialReveal,
  ImageWipeReveal,
  LineRise,
} from "@/components/motion/MotionPrimitives";

export function WelcomeSection() {
  const highlights = [
    "Tailored itineraries you can freely shape before you book.",
    "One private air-conditioned vehicle and trusted local chauffeur-guide throughout.",
    "Insider monsoon & seasonal timing so you always chase the sunshine.",
    "24/7 WhatsApp concierge from our Galle team while you are on the road.",
  ];

  return (
    <section
      id="welcome"
      className="py-16 sm:py-24 lg:py-28 bg-[var(--sand)] text-[var(--ink)] scroll-mt-20"
      aria-labelledby="welcome-heading"
    >
      <Container size="wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-5">
            <EditorialReveal>
              <div className="flex items-center gap-3 mb-3.5">
                <span className="w-7 h-[1px] bg-[var(--cinnamon)]" />
                <p className="eyebrow-label">
                  Welcome to {site.brandName}
                </p>
              </div>

              <h2 id="welcome-heading" className="font-serif text-[var(--ink)]">
                <LineRise>Discover Sri Lanka</LineRise>
                <LineRise delay={0.08}>
                  <span className="italic font-light text-[var(--cinnamon)]">
                    Beyond the Ordinary.
                  </span>
                </LineRise>
              </h2>
            </EditorialReveal>

            <EditorialReveal delay={0.1} className="space-y-4 text-[var(--ink-muted)] leading-relaxed">
              <p className="text-[17px] text-[var(--ink)]">
                Sri Lanka is more than a destination. It is an island of hidden places, unforgettable journeys, warm hospitality, and experiences that stay with you long after you return home.
              </p>

              <p>
                Based in Galle, Ceylon Holidays is a locally run destination management company built on a genuine love for exploring Sri Lanka. Our team lives here, travels here, and knows the island beyond the usual tourist trails.
              </p>

              <p>
                Every route, boutique stay, and chauffeur-guide we recommend is backed by personal experience. We believe in honest recommendations and meaningful experiences that help you discover the very best of Sri Lanka.
              </p>

              <p>
                We don&apos;t believe in fixed packages or one-size-fits-all holidays. Every journey begins with a conversation about your interests, travel style, and preferred pace. From there, we create and refine an itinerary that feels entirely your own.
              </p>

              <p>
                Whether it&apos;s peaceful coastal escapes, misty mountain landscapes, wildlife encounters, or cultural discoveries, we&apos;ll help you experience Sri Lanka your way.
              </p>

              <p className="font-medium text-[var(--ink)] pt-1">
                Not just a holiday in Sri Lanka. A journey designed around you, by people who call this island home.
              </p>

              <ul className="space-y-2.5 pt-2">
                {highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[15.5px] text-[var(--ink)]"
                  >
                    <span
                      className="text-[var(--cinnamon)] font-semibold shrink-0"
                      aria-hidden="true"
                    >
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </EditorialReveal>

            <EditorialReveal delay={0.18} className="pt-2 flex flex-wrap items-center gap-5">
              <Link
                href="/plan-your-trip"
                className="inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-full text-[15px] font-medium bg-[var(--ink)] text-[var(--sand)] hover:bg-[var(--cinnamon)] transition-colors duration-300"
              >
                Start planning
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center min-h-[44px] text-[15px] font-medium text-[var(--ink)] hover:text-[var(--cinnamon)] transition-colors hover-underline"
              >
                Meet our Galle team →
              </Link>
            </EditorialReveal>
          </div>

          <div className="lg:col-span-6 grid grid-cols-12 gap-4 sm:gap-5 items-end">
            <ImageWipeReveal className="col-span-7 relative aspect-[4/5] rounded-2xl overflow-hidden bg-[var(--ocean-dark)]">
              <Image
                src="/images/destinations/galle.jpg"
                alt="Historic Galle Fort lighthouse and stone ramparts along the southern coast of Sri Lanka"
                fill
                sizes="(max-width: 1024px) 58vw, 28vw"
                className="object-cover hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              />
            </ImageWipeReveal>

            <ImageWipeReveal
              delay={0.12}
              className="col-span-5 relative aspect-[3/4] rounded-2xl overflow-hidden bg-[var(--ocean-dark)] mb-6 sm:mb-10"
            >
              <Image
                src="/images/experiences/scenic-blue-train.jpg"
                alt="Blue highland train crossing the Nine Arches stone railway bridge in Ella"
                fill
                sizes="(max-width: 1024px) 42vw, 22vw"
                className="object-cover hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              />
            </ImageWipeReveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
