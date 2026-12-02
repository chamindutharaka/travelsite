import React, { Suspense } from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ToursCatalog } from "@/components/tours/ToursCatalog";
import { TourGridSkeleton } from "@/components/ui/Skeleton";
import { Container } from "@/components/layout/Container";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sri Lanka Tours, Short Breaks, Day Trips & Private Transfers",
  description:
    "Browse private Sri Lanka multi-day tours, short breaks, day trips, and airport transfers planned from Galle. Every itinerary can be customised.",
  alternates: {
    canonical: `${site.siteUrl}/tours`,
  },
};

export default function ToursPage() {
  return (
    <div className="bg-[var(--sand)] text-[var(--ink)]">
      <PageHero
        image="/images/hero/hero-tea-country.jpg"
        imageAlt="Green Ceylon tea plantations across the central hills of Sri Lanka"
        eyebrow="Ready-made & customisable"
        title="Sri Lanka tours, day trips & transfers"
        subtitle="Filter by trip type, location, interest, length, comfort level, or season. Every tour below is private and can be adjusted to fit your dates."
      />

      <Suspense
        fallback={
          <section className="section-dense">
            <Container size="wide">
              <TourGridSkeleton count={6} />
            </Container>
          </section>
        }
      >
        <ToursCatalog />
      </Suspense>
    </div>
  );
}
