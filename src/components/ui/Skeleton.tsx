import React from "react";

export function TourCardSkeleton() {
  return (
    <div
      className="rounded-2xl bg-[var(--surface)] border border-[var(--line)] overflow-hidden flex flex-col justify-between"
      aria-hidden="true"
    >
      <div>
        <div className="aspect-[3/2] w-full skeleton-surface" />
        <div className="p-5 sm:p-6 space-y-3.5">
          <div className="h-3.5 w-2/5 rounded-full skeleton-surface" />
          <div className="h-6 w-4/5 rounded-lg skeleton-surface" />
          <div className="h-4 w-full rounded-full skeleton-surface" />
          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[var(--line)]">
            <div className="h-4 rounded-full skeleton-surface" />
            <div className="h-4 rounded-full skeleton-surface" />
            <div className="h-4 rounded-full skeleton-surface" />
          </div>
          <div className="flex gap-2 pt-1">
            <div className="h-6 w-20 rounded-full skeleton-surface" />
            <div className="h-6 w-20 rounded-full skeleton-surface" />
          </div>
        </div>
      </div>

      <div className="px-5 sm:px-6 py-4 border-t border-[var(--line)] bg-[var(--sand)]/70 flex items-center justify-between gap-3">
        <div className="space-y-1.5">
          <div className="h-3 w-20 rounded-full skeleton-surface" />
          <div className="h-6 w-24 rounded-lg skeleton-surface" />
        </div>
        <div className="h-11 w-28 rounded-full skeleton-surface" />
      </div>
    </div>
  );
}

export function TourGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
      role="status"
      aria-label="Loading trips"
    >
      {Array.from({ length: count }).map((_, index) => (
        <TourCardSkeleton key={index} />
      ))}
    </div>
  );
}

export function PageHeroSkeleton() {
  return (
    <div
      className="h-[320px] sm:h-[380px] w-full bg-[#141414] flex items-end"
      aria-hidden="true"
    >
      <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 pb-12 space-y-4">
        <div className="h-3.5 w-32 rounded-full bg-white/15" />
        <div className="h-10 w-2/3 max-w-lg rounded-lg bg-white/15" />
        <div className="h-5 w-1/2 max-w-md rounded-full bg-white/10" />
      </div>
    </div>
  );
}
