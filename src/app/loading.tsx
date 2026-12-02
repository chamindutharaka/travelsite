import React from "react";
import { Container } from "@/components/layout/Container";
import { PageHeroSkeleton, TourGridSkeleton } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <div className="bg-[var(--sand)] text-[var(--ink)]">
      <PageHeroSkeleton />
      <section className="section-dense">
        <Container size="wide">
          <TourGridSkeleton count={6} />
        </Container>
      </section>
    </div>
  );
}
