"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Car, Gauge, Heart, Hotel, MapPin, Navigation } from "lucide-react";
import { PriceUnit, Tour, TourType } from "@/lib/types";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { useShortlist } from "@/components/providers/ShortlistProvider";

interface TourCardProps {
  tour: Tour;
  ctaLabel?: string;
  ctaHref?: string;
}

function getTourType(tour: Tour): TourType {
  if (tour.type) return tour.type;
  if (tour.isDayExperience) return "day";
  if (tour.durationDays <= 4) return "short-break";
  return "multi-day";
}

function getPriceUnitLabel(unit: PriceUnit): string {
  if (unit === "per_vehicle") return "per vehicle";
  if (unit === "per_group") return "per group";
  return "per person";
}

export function TourCard({
  tour,
  ctaLabel = "View tour",
  ctaHref,
}: TourCardProps) {
  const { formatPrice, currency } = useCurrency();
  const { isSaved, toggleSave } = useShortlist();

  const saved = isSaved(tour.slug);
  const href = ctaHref ?? `/tours/${tour.slug}`;
  const tourType = getTourType(tour);
  const priceUnit: PriceUnit =
    tour.priceUnit ??
    (tourType === "day" || tourType === "transfer" ? "per_vehicle" : "per_person");
  const unitLabel = getPriceUnitLabel(priceUnit);

  const durationBadge = tour.durationLabel || `${tour.durationDays} days`;
  const displayTags = (tour.categories ?? [tour.category]).slice(0, 2);
  const routeLine = tour.routeSummary.join(" → ");
  const bestForText =
    tour.bestFor ||
    (tour.suitableFor && tour.suitableFor.length > 0
      ? tour.suitableFor.slice(0, 2).join(" & ")
      : tour.tagline);
  const altText = `${tour.title} — ${tour.routeSummary.join(", ")} in Sri Lanka`;

  const thirdFact =
    tourType === "day"
      ? {
          icon: Navigation,
          label: "Pickup",
          value: "Pickup: From your hotel",
        }
      : tourType === "transfer"
      ? {
          icon: Car,
          label: "Vehicle",
          value: "Vehicle: Private car",
        }
      : {
          icon: Hotel,
          label: "Stay",
          value: `Stay: ${tour.durationNights} ${
            tour.durationNights === 1 ? "night" : "nights"
          }`,
        };

  const ThirdIcon = thirdFact.icon;

  return (
    <article className="group flex flex-col justify-between rounded-2xl bg-[var(--surface)] border border-[var(--line)] overflow-hidden transition-all duration-300 hover:border-[var(--ink)]/25 hover:shadow-[0_18px_40px_rgba(20,20,20,0.07)]">
      <div>
        {/* 3:2 Photo + Top-Left Duration Pill + Top-Right Save Heart + Desktop Quick-Facts Overlay */}
        <div className="relative aspect-[3/2] overflow-hidden bg-[var(--ocean-dark)]">
          <Link
            href={`/tours/${tour.slug}`}
            className="block w-full h-full"
            aria-label={`View ${tour.title}`}
          >
            <Image
              src={tour.heroImage}
              alt={altText}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/70 via-transparent to-[#141414]/25 opacity-60 transition-opacity duration-300 group-hover:opacity-90" />
          </Link>

          {/* Top-Left Duration Pill */}
          <span className="pointer-events-none absolute top-3 left-3 px-3 py-1 rounded-full text-[13px] font-medium bg-[#141414]/88 text-[#FBFAF8] backdrop-blur-sm">
            {durationBadge}
          </span>

          {/* Top-Right Save Heart (44px tap target) */}
          <button
            type="button"
            onClick={() => toggleSave(tour.slug)}
            aria-pressed={saved}
            aria-label={
              saved
                ? `Remove ${tour.title} from shortlist`
                : `Save ${tour.title} to shortlist`
            }
            className={`absolute top-2 right-2 w-11 h-11 rounded-full flex items-center justify-center backdrop-blur-sm transition-colors duration-200 ${
              saved
                ? "bg-[var(--cinnamon-text)] text-white"
                : "bg-[#141414]/65 text-white hover:bg-[var(--cinnamon-text)]"
            }`}
          >
            <Heart
              className={`w-4 h-4 ${saved ? "fill-current" : ""}`}
              aria-hidden="true"
            />
          </button>

          {/* Desktop Hover Quick-Facts Overlay (no duplicate route) */}
          <div
            className="pointer-events-none hidden lg:flex flex-col justify-end absolute inset-x-0 bottom-0 p-4 text-[#FBFAF8] opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0"
            aria-hidden="true"
          >
            <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-white/85">
              Best time: {tour.bestSeasons}
            </p>
            {tour.comfortLevel && (
              <p className="text-[13px] text-white/95 mt-0.5">
                {tour.comfortLevel} comfort · Private trip
              </p>
            )}
          </div>
        </div>

        {/* Card Body */}
        <div className="p-5 sm:p-6 space-y-3">
          {/* Route Line (shown ONCE) */}
          <p className="flex items-center gap-1.5 text-[13px] font-medium text-[var(--cinnamon-text)] truncate">
            <MapPin
              className="w-3.5 h-3.5 shrink-0 text-[var(--cinnamon)]"
              aria-hidden="true"
            />
            <span className="truncate">{routeLine}</span>
          </p>

          {/* Title */}
          <h3 className="font-serif text-[1.3rem] font-medium text-[var(--ink)] leading-snug">
            <Link
              href={`/tours/${tour.slug}`}
              className="hover:text-[var(--cinnamon-text)] transition-colors"
            >
              {tour.title}
            </Link>
          </h3>

          {/* One-line Best For */}
          <p className="text-[14.5px] text-[var(--ink-muted)] line-clamp-1">
            <span className="font-medium text-[var(--ink)]">Best for:</span>{" "}
            {bestForText}
          </p>

          {/* 3-Icon Facts Row */}
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-y-1.5 gap-x-2 pt-3 border-t border-[var(--line)] text-[13px] text-[var(--ink-muted)]">
            <div className="flex items-center gap-1.5 min-w-0">
              <Gauge
                className="w-3.5 h-3.5 shrink-0 text-[var(--cinnamon)]"
                aria-hidden="true"
              />
              <dt className="sr-only">Pace</dt>
              <dd className="truncate">{tour.fitnessLevel} pace</dd>
            </div>

            <div className="flex items-center gap-1.5 min-w-0">
              <Car
                className="w-3.5 h-3.5 shrink-0 text-[var(--cinnamon)]"
                aria-hidden="true"
              />
              <dt className="sr-only">Transport</dt>
              <dd className="truncate">Private car &amp; driver</dd>
            </div>

            <div className="flex items-center gap-1.5 min-w-0">
              <ThirdIcon
                className="w-3.5 h-3.5 shrink-0 text-[var(--cinnamon)]"
                aria-hidden="true"
              />
              <dt className="sr-only">{thirdFact.label}</dt>
              <dd className="truncate">{thirdFact.value}</dd>
            </div>
          </dl>

          {/* Max 2 Activity Tags */}
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {displayTags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 rounded-full text-[13px] font-medium bg-[var(--sand-deep)] text-[var(--ink)] border border-[var(--line)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Price / Quote + Single CTA */}
      <div className="px-5 sm:px-6 py-4 border-t border-[var(--line)] bg-[var(--sand)]/70 flex items-center justify-between gap-3">
        <div>
          {tour.fromPriceUsd !== null && tour.fromPriceUsd > 0 ? (
            <>
              <span className="block text-[13px] text-[var(--ink-muted)]">
                from {currency !== "USD" ? "(approx.)" : ""}
              </span>
              <span className="font-serif text-xl font-medium text-[var(--ink)]">
                {formatPrice(tour.fromPriceUsd)}
              </span>
              <span className="text-[13px] text-[var(--ink-muted)]">
                {" "}
                {unitLabel}
              </span>
            </>
          ) : (
            <>
              <span className="block text-[13px] text-[var(--ink-muted)]">
                Tailored pricing
              </span>
              <span className="font-serif text-lg font-medium text-[var(--ink)]">
                Request a quote
              </span>
            </>
          )}
        </div>

        <Link
          href={href}
          className="inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-full bg-[var(--ink)] hover:bg-[var(--cinnamon-text)] text-[var(--sand)] text-[14.5px] font-medium transition-colors duration-300 shrink-0"
        >
          {ctaLabel}
        </Link>
      </div>
    </article>
  );
}
