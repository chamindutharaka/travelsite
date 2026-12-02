"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { tours } from "@/data/tours";
import { TourCategory } from "@/lib/types";
import { TourCard } from "@/components/tours/TourCard";
import { EmptyState } from "@/components/ui/EmptyState";
import {
  EditorialReveal,
  LineRise,
} from "@/components/motion/MotionPrimitives";

const categories: ("All" | TourCategory)[] = [
  "All",
  "Culture",
  "Wildlife",
  "Beach",
  "Adventure",
  "Honeymoon",
  "Family",
  "Wellness",
];

export function FeaturedTours() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | TourCategory>("All");

  const visibleTours = (
    selectedCategory === "All"
      ? tours
      : tours.filter((t) => (t.categories ?? [t.category]).includes(selectedCategory))
  ).slice(0, 6);

  return (
    <section
      className="section-dense bg-[var(--sand)] text-[var(--ink)]"
      aria-labelledby="featured-tours-heading"
    >
      <Container size="wide">
        <EditorialReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-7 h-[1px] bg-[var(--cinnamon)]" />
              <p className="eyebrow-label">
                Ready-made &amp; customisable trips
              </p>
            </div>
            <h2 id="featured-tours-heading" className="font-serif text-[var(--ink)]">
              <LineRise>Popular Sri Lanka</LineRise>
              <LineRise delay={0.08}>
                <span className="italic font-light">journeys.</span>
              </LineRise>
            </h2>
            <p className="text-[var(--ink-muted)]">
              Use any itinerary below as your starting point. We can shorten, extend, or adjust every stop for your group.
            </p>
          </div>

          <Link
            href="/tours"
            className="inline-flex items-center min-h-[44px] text-[15px] font-medium text-[var(--cinnamon-text)] hover:text-[var(--cinnamon-dark)] transition-colors hover-underline shrink-0"
          >
            View all {tours.length} tours &amp; day trips →
          </Link>
        </EditorialReveal>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-2 mb-10 -mx-5 px-5 sm:mx-0 sm:px-0 sm:flex-wrap">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 min-h-[44px] px-5 py-2 rounded-full text-[14.5px] font-medium border transition-colors duration-300 ${
                  active
                    ? "bg-[var(--ink)] text-[var(--sand)] border-[var(--ink)]"
                    : "bg-transparent text-[var(--ink)] border-[var(--line)] hover:border-[var(--ink)]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Tours Grid */}
        {visibleTours.length === 0 ? (
          <EmptyState
            title="No featured trips in that style yet."
            description="Every Sri Lanka route we run can be built around your dates and interests. Show all tours or ask our Galle team for a custom itinerary."
            actionLabel="Show all tours"
            onAction={() => setSelectedCategory("All")}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-9">
            {visibleTours.map((tour) => (
              <TourCard key={tour.slug} tour={tour} ctaLabel="View tour" />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
