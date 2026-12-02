import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { TourCard } from "@/components/tours/TourCard";
import { destinations } from "@/content/destinations";
import { tours } from "@/data/tours";
import { buildWhatsAppLink, site } from "@/lib/site";
import { getBreadcrumbSchema } from "@/lib/seo";

interface DestinationPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return destinations.map((d) => ({
    slug: d.slug,
  }));
}

export async function generateMetadata({
  params,
}: DestinationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const dest = destinations.find((d) => d.slug === slug);
  if (!dest) return { title: "Destination Not Found" };

  return {
    title: `${dest.name} Travel Guide | Sri Lanka`,
    description: dest.overview,
    alternates: {
      canonical: `${site.siteUrl}/destinations/${dest.slug}`,
    },
    openGraph: {
      title: `${dest.name} Travel Guide | ${site.brandName}`,
      description: dest.tagline,
      images: [dest.heroImage],
    },
  };
}

export default async function DestinationDetailPage({
  params,
}: DestinationPageProps) {
  const { slug } = await params;
  const dest = destinations.find((d) => d.slug === slug);

  if (!dest) {
    notFound();
  }

  const breadcrumbJsonLd = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Destinations", url: "/destinations" },
    { name: dest.name, url: `/destinations/${dest.slug}` },
  ]);

  const matchingTours = tours.filter((t) =>
    t.routeSummary.some((r) => r.toLowerCase().includes(dest.name.toLowerCase()))
  );

  const whatsappUrl = buildWhatsAppLink(
    `Hello ${site.brandName}! I would like to include ${dest.name} in a private Sri Lanka trip. Could you suggest a route?`
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="bg-[var(--sand)] pb-24">
        {/* Hero */}
        <div className="relative min-h-[50vh] lg:min-h-[60vh] flex items-end bg-[#141414] text-white overflow-hidden py-16">
          <Image
            src={dest.heroImage}
            alt={`${dest.name} in ${dest.region}, Sri Lanka`}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/55 to-[#141414]/35" />

          <Container size="wide" className="relative z-10 pt-16">
            <nav
              className="flex items-center space-x-2 text-[13px] text-white/85 mb-4"
              aria-label="Breadcrumb"
            >
              <Link href="/" className="hover:text-white hover:underline">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                href="/destinations"
                className="hover:text-white hover:underline"
              >
                Destinations
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-white font-medium">{dest.name}</span>
            </nav>

            <div className="max-w-3xl space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-7 h-[1px] bg-[var(--cinnamon)]" />
                <span className="text-[13px] font-medium uppercase tracking-[0.16em] text-white/85">
                  {dest.region}
                </span>
              </div>
              <h1 className="font-serif text-white font-normal">
                {dest.name}
                {dest.sinhalaName && (
                  <span className="text-2xl font-light text-white/80 ml-3">
                    ({dest.sinhalaName})
                  </span>
                )}
              </h1>
              <p className="text-[17px] sm:text-[18px] text-white/90">
                {dest.tagline}
              </p>
            </div>
          </Container>
        </div>

        {/* Content */}
        <Container size="wide" className="mt-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Main */}
            <div className="lg:col-span-8 space-y-10">
              <section className="bg-[var(--surface)] p-6 sm:p-8 rounded-2xl border border-[var(--line)] space-y-4">
                <h2 className="font-serif text-[var(--ink)]">
                  About {dest.name}
                </h2>
                <p className="text-[var(--ink-muted)] leading-relaxed">
                  {dest.overview}
                </p>
              </section>

              {/* Highlights */}
              <section className="bg-[var(--surface)] p-6 sm:p-8 rounded-2xl border border-[var(--line)] space-y-4">
                <h2 className="font-serif text-[var(--ink)]">
                  What makes {dest.name} worth visiting
                </h2>
                <ul className="space-y-3">
                  {dest.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 p-4 rounded-xl bg-[var(--sand)] border border-[var(--line)] text-[15px] text-[var(--ink)]"
                    >
                      <span
                        className="text-[var(--cinnamon-text)] font-bold shrink-0"
                        aria-hidden="true"
                      >
                        —
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Matching Tours — Unified TourCard */}
              {matchingTours.length > 0 && (
                <section className="space-y-6">
                  <h2 className="font-serif text-[var(--ink)]">
                    Trips that include {dest.name}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {matchingTours.map((t) => (
                      <TourCard key={t.slug} tour={t} ctaLabel="View tour" />
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Right Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-[var(--surface)] p-7 rounded-2xl border border-[var(--line)] space-y-4">
                <h3 className="font-serif text-[var(--ink)] border-b border-[var(--line)] pb-2.5">
                  Weather &amp; best months
                </h3>
                <p className="text-[15px] text-[var(--ink-muted)] leading-relaxed">
                  {dest.climateSummary}
                </p>
                <div>
                  <span className="eyebrow-label block mb-2.5">
                    Ideal visiting months
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {dest.bestMonths.map((m) => (
                      <span
                        key={m}
                        className="px-3 py-1 rounded-full bg-[var(--sand-deep)] border border-[var(--line)] text-[var(--ink)] text-[13px] font-medium"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-[var(--surface)] p-7 rounded-2xl border border-[var(--line)] space-y-4">
                <h3 className="font-serif text-[var(--ink)] border-b border-[var(--line)] pb-2.5">
                  Nearby places to combine
                </h3>
                <div className="flex flex-wrap gap-2">
                  {dest.nearbyPlaces.map((place) => (
                    <span
                      key={place}
                      className="px-3 py-1.5 rounded-full bg-[var(--sand-deep)] border border-[var(--line)] text-[13.5px] font-medium text-[var(--ink)]"
                    >
                      {place}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-[#141414] text-[#FBFAF8] p-7 rounded-2xl space-y-4">
                <h3 className="font-serif text-[#FBFAF8]">
                  Add {dest.name} to your trip
                </h3>
                <p className="text-[15px] text-[#FBFAF8]/80 leading-relaxed">
                  Tell our Galle team you want to include {dest.name} in your private itinerary.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center min-h-[46px] px-5 py-3 rounded-full bg-[var(--cinnamon-text)] hover:bg-[var(--cinnamon-dark)] text-white text-[15px] font-medium transition-colors duration-300"
                >
                  Ask on WhatsApp →
                </a>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}
