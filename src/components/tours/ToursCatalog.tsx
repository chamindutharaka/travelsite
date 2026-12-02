"use client";

import React, { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { tours } from "@/data/tours";
import { ComfortLevel, TourCategory } from "@/lib/types";
import { PLANNER_MONTHS } from "@/lib/schemas";
import { TourCard } from "@/components/tours/TourCard";
import { EmptyState } from "@/components/ui/EmptyState";

const CATEGORIES: ("All" | TourCategory)[] = [
  "All",
  "Culture",
  "Nature",
  "Wildlife",
  "Beach",
  "Adventure",
  "Hiking",
  "Food",
  "Wellness",
  "Honeymoon",
  "Family",
  "Luxury",
];

const DURATIONS = [
  { id: "all", label: "Any length" },
  { id: "1", label: "1 day / half day" },
  { id: "2-4", label: "2–4 days" },
  { id: "5-7", label: "5–7 days" },
  { id: "8-14", label: "8–14 days" },
  { id: "15+", label: "15+ days" },
] as const;

const COMFORT_LEVELS: ("All" | ComfortLevel)[] = [
  "All",
  "Budget",
  "Comfortable",
  "Luxury",
];

// Price filter ranges commented out until tour prices are confirmed:
// const PRICE_RANGES = [
//   { id: "all", label: "Any price" },
//   { id: "under-500", label: "Under $500" },
//   { id: "500-1000", label: "$500 – $1,000" },
//   { id: "1000-2000", label: "$1,000 – $2,000" },
//   { id: "2000+", label: "$2,000+" },
// ] as const;

const SORT_OPTIONS = [
  { id: "popular", label: "Most popular" },
  // { id: "price-asc", label: "Price: low to high" },
  // { id: "price-desc", label: "Price: high to low" },
  { id: "duration-asc", label: "Duration: short to long" },
] as const;

function normalizeLocation(raw: string): string {
  return raw.split("/")[0].trim();
}

export function ToursCatalog() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const category = (searchParams.get("category") || "All") as "All" | TourCategory;
  const location = searchParams.get("location") || "all";
  const duration = searchParams.get("duration") || "all";
  const comfort = (searchParams.get("comfort") || "All") as "All" | ComfortLevel;
  const month = searchParams.get("month") || "all";
  // const price = searchParams.get("price") || "all";
  const sort = searchParams.get("sort") || "popular";

  // Build unique location list dynamically from tour route data
  const locationsList = useMemo(() => {
    const set = new Set<string>();
    tours.forEach((t) => {
      t.routeSummary.forEach((stop) => {
        const clean = normalizeLocation(stop);
        if (clean && clean.toLowerCase() !== "airport") {
          set.add(clean);
        }
      });
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, []);

  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (
      !value ||
      value === "all" ||
      value === "All" ||
      (key === "sort" && value === "popular")
    ) {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    const qs = params.toString();
    router.replace(qs ? `/tours?${qs}` : "/tours", { scroll: false });
  };

  const clearAll = () => {
    router.replace("/tours", { scroll: false });
  };

  const activeFilterCount = [
    category !== "All",
    location !== "all",
    duration !== "all",
    comfort !== "All",
    month !== "all",
    // price !== "all",
  ].filter(Boolean).length;

  const filteredTours = useMemo(() => {
    const list = tours.filter((tour) => {
      const tourCats = tour.categories ?? [tour.category];
      if (category !== "All" && !tourCats.includes(category)) return false;

      if (location !== "all") {
        const matchesLoc = tour.routeSummary.some((stop) =>
          stop.toLowerCase().includes(location.toLowerCase())
        );
        if (!matchesLoc) return false;
      }

      if (duration === "1" && tour.durationDays !== 1) return false;
      if (duration === "2-4" && (tour.durationDays < 2 || tour.durationDays > 4)) return false;
      if (duration === "5-7" && (tour.durationDays < 5 || tour.durationDays > 7)) return false;
      if (duration === "8-14" && (tour.durationDays < 8 || tour.durationDays > 14)) return false;
      if (duration === "15+" && tour.durationDays < 15) return false;

      if (comfort !== "All" && (tour.comfortLevel ?? "Comfortable") !== comfort) {
        return false;
      }

      if (month !== "all" && !(tour.bestMonths ?? []).includes(month)) {
        return false;
      }

      return true;
    });

    const sorted = [...list];
    if (sort === "duration-asc") {
      sorted.sort((a, b) => a.durationDays - b.durationDays);
    } else {
      sorted.sort((a, b) => (a.popularRank ?? 99) - (b.popularRank ?? 99));
    }

    return sorted;
  }, [category, location, duration, comfort, month, sort]);

  const filterSelects = (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
      <div>
        <label htmlFor="filter-location" className="block text-[13px] font-semibold text-[var(--ink)] mb-1">
          Location
        </label>
        <select
          id="filter-location"
          value={location}
          onChange={(e) => updateParam("location", e.target.value)}
          className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] text-[15px] text-[var(--ink)]"
        >
          <option value="all">Any place</option>
          {locationsList.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="filter-duration" className="block text-[13px] font-semibold text-[var(--ink)] mb-1">
          Duration
        </label>
        <select
          id="filter-duration"
          value={duration}
          onChange={(e) => updateParam("duration", e.target.value)}
          className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] text-[15px] text-[var(--ink)]"
        >
          {DURATIONS.map((d) => (
            <option key={d.id} value={d.id}>
              {d.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="filter-comfort" className="block text-[13px] font-semibold text-[var(--ink)] mb-1">
          Comfort
        </label>
        <select
          id="filter-comfort"
          value={comfort}
          onChange={(e) => updateParam("comfort", e.target.value)}
          className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] text-[15px] text-[var(--ink)]"
        >
          {COMFORT_LEVELS.map((c) => (
            <option key={c} value={c}>
              {c === "All" ? "Any comfort" : c}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="filter-month" className="block text-[13px] font-semibold text-[var(--ink)] mb-1">
          Best month
        </label>
        <select
          id="filter-month"
          value={month}
          onChange={(e) => updateParam("month", e.target.value)}
          className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] text-[15px] text-[var(--ink)]"
        >
          <option value="all">Any month</option>
          {PLANNER_MONTHS.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="filter-sort" className="block text-[13px] font-semibold text-[var(--ink)] mb-1">
          Sort by
        </label>
        <select
          id="filter-sort"
          value={sort}
          onChange={(e) => updateParam("sort", e.target.value)}
          className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] text-[15px] text-[var(--ink)]"
        >
          {SORT_OPTIONS.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );

  return (
    <section className="section-dense bg-[var(--sand)] text-[var(--ink)]">
      <Container size="wide">
        {/* Activity / Style Chips */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-2 mb-5 -mx-5 px-5 sm:mx-0 sm:px-0 sm:flex-wrap">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => updateParam("category", cat)}
                className={`shrink-0 min-h-[44px] px-4 py-2 rounded-full text-[14.5px] font-medium border transition-colors ${
                  active
                    ? "bg-[var(--ink)] text-[var(--sand)] border-[var(--ink)]"
                    : "bg-[var(--surface)] text-[var(--ink)] border-[var(--line)] hover:border-[var(--ink)]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Desktop Filter Bar */}
        <div className="hidden lg:block p-5 rounded-2xl bg-[var(--sand-deep)] border border-[var(--line)] mb-8">
          {filterSelects}
        </div>

        {/* Mobile Filter Trigger + Results Summary */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8 pb-4 border-b border-[var(--line)]">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-[var(--ink)] text-[var(--sand)] text-[15px] font-medium"
            >
              <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
              <span>
                Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
              </span>
            </button>

            <p className="text-[15px] font-medium text-[var(--ink-muted)]" aria-live="polite">
              Showing <strong className="text-[var(--ink)]">{filteredTours.length}</strong> of{" "}
              {tours.length} tours &amp; day trips
            </p>
          </div>

          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={clearAll}
              className="min-h-[44px] px-4 py-2 rounded-full text-[14px] font-semibold text-[var(--cinnamon-text)] hover:text-[var(--cinnamon-dark)] hover:underline"
            >
              Clear all ({activeFilterCount})
            </button>
          )}
        </div>

        {/* Tours Grid or Empty State */}
        {filteredTours.length === 0 ? (
          <EmptyState
            title="No trips match those exact filters."
            description="Every route we offer can be adjusted to your dates and budget. Clear your filters or ask our Galle team to build a custom trip."
            actionLabel="Clear all filters"
            onAction={clearAll}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-9">
            {filteredTours.map((tour) => (
              <TourCard key={tour.slug} tour={tour} ctaLabel="View tour" />
            ))}
          </div>
        )}
      </Container>

      {/* Mobile Filter Drawer */}
      {mobileDrawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label="Filter tours"
          onClick={() => setMobileDrawerOpen(false)}
        >
          <div
            className="w-full sm:max-w-md bg-[var(--sand)] rounded-t-2xl sm:rounded-2xl p-6 max-h-[85vh] overflow-y-auto space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
              <h2 className="font-serif text-xl font-medium text-[var(--ink)]">
                Filter tours
              </h2>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                className="w-11 h-11 flex items-center justify-center rounded-full text-[var(--ink)] hover:bg-[var(--sand-deep)]"
                aria-label="Close filters"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {filterSelects}

            <div className="pt-3 flex items-center gap-3">
              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={clearAll}
                  className="min-h-[46px] px-5 rounded-full border border-[var(--line)] text-[15px] font-medium text-[var(--ink)]"
                >
                  Clear all
                </button>
              )}
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                className="flex-1 min-h-[46px] px-5 rounded-full bg-[var(--cinnamon-text)] hover:bg-[var(--cinnamon-dark)] text-white text-[16px] font-medium transition-colors"
              >
                Show {filteredTours.length} trips
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
