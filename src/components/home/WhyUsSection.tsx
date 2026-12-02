"use client";

import React from "react";
import { Container } from "@/components/layout/Container";
import { site } from "@/lib/site";
import {
  EditorialReveal,
  LineRise,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export function WhyUsSection() {
  const reasons = [
    {
      num: "01",
      title: "Insider roots in Galle",
      description:
        "We live on the south coast and know these roads by heart—realistic drive times, quiet sunset viewpoints, and hidden kitchens worth the detour.",
    },
    {
      num: "02",
      title: "Signature or 100% bespoke",
      description:
        "Pick a proven route to save time, or reshape every stop, boutique hotel, and beach stay until the rhythm feels uniquely yours.",
    },
    {
      num: "03",
      title: "Monsoon-smart routing",
      description:
        "Sri Lanka's two coasts shine in opposite seasons. We time your beaches, hill walks, and safaris for clear skies and peak wildlife.",
    },
    {
      num: "04",
      title: "Private chauffeur-guide",
      description:
        "Travel in your own air-conditioned car or van with one dedicated English-speaking driver—no crowded buses, no rushed schedules.",
    },
    {
      num: "05",
      title: "Zero-pressure planning",
      description:
        "Request a custom route and transparent price guide with no deposit required. We refine every detail until you are ready.",
    },
    {
      num: "06",
      title: "Direct WhatsApp concierge",
      description: `Reach our Galle desk directly before and throughout your journey. We typically reply ${site.responseTime}.`,
    },
  ];

  return (
    <section
      className="py-16 sm:py-24 lg:py-28 bg-[var(--sand-deep)] text-[var(--ink)] border-y border-[var(--line)]"
      aria-labelledby="why-us-heading"
    >
      <Container size="wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 sm:mb-16">
          <EditorialReveal className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-3.5">
              <span className="w-7 h-[1px] bg-[var(--cinnamon)]" />
              <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-[var(--ink-muted)]">
                Why travel with us
              </p>
            </div>
            <h2 id="why-us-heading" className="font-serif text-[var(--ink)]">
              <LineRise>Effortless planning,</LineRise>
              <LineRise delay={0.08}>
                <span className="italic font-light">rooted in local insight.</span>
              </LineRise>
            </h2>
          </EditorialReveal>

          <EditorialReveal delay={0.1} className="lg:col-span-5">
            <p className="text-[var(--ink-muted)] lg:ml-auto">
              No call centres, no rigid group schedules—just thoughtful routes shaped by people who call this island home.
            </p>
          </EditorialReveal>
        </div>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10 sm:gap-y-12">
          {reasons.map((item) => (
            <StaggerItem
              key={item.num}
              className="group pt-6 border-t border-black/15 hover:border-[var(--cinnamon)] transition-colors duration-500"
            >
              <span className="font-mono text-xs tracking-[0.18em] text-[var(--cinnamon)] block mb-3">
                {item.num}
              </span>
              <h3 className="font-serif text-[var(--ink)] mb-2.5 group-hover:text-[var(--cinnamon)] transition-colors duration-300">
                {item.title}
              </h3>
              <p className="text-[15px] text-[var(--ink-muted)] leading-[1.7]">
                {item.description}
              </p>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </Container>
    </section>
  );
}
