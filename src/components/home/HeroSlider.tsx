"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Play, X, ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { travelVideos } from "@/content/videos";
import { site } from "@/lib/site";
import { EDITORIAL_EASE } from "@/components/motion/MotionPrimitives";

interface HeroSlide {
  id: string;
  video: string;
  poster: string;
  eyebrow: string;
  title: string;
  tagline: string;
  subtitle: string;
  primaryCtaText: string;
  primaryCtaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
}

const SLIDE_DURATION_MS = 8500;

const slides: HeroSlide[] = [
  {
    id: "sigiriya",
    video: "/videos/hero-1.mp4",
    poster: "/images/hero/hero-sigiriya.jpg",
    eyebrow: `Crafted in ${site.city} · Cultural Triangle`,
    title: "Sri Lanka, Unrushed.",
    tagline: "Private island journeys shaped by locals who know every bend.",
    subtitle:
      "Climb ancient rock citadels at dawn, wander emerald tea estates, and unwind along palm-fringed southern shores—with your own private car, handpicked stays, and zero crowds.",
    primaryCtaText: "Design your journey",
    primaryCtaLink: "/plan-your-trip",
    secondaryCtaText: "Explore tours & day trips",
    secondaryCtaLink: "/tours",
  },
  {
    id: "highlands",
    video: "/videos/hero-2.mp4",
    poster: "/images/hero/hero-tea-country.jpg",
    eyebrow: "Tea Highlands · Wildlife & Coast",
    title: "Misty Peaks to Warm Seas",
    tagline: "A world of landscapes, only hours apart.",
    subtitle:
      "Sip single-estate Ceylon tea above the clouds, track wild leopards at golden hour, and watch the Indian Ocean roll into Galle Fort—all in one seamless itinerary.",
    primaryCtaText: "Explore experiences",
    primaryCtaLink: "/experiences",
    secondaryCtaText: "Discover destinations",
    secondaryCtaLink: "/destinations",
  },
  {
    id: "tailor-made",
    video: "/videos/hero-3.mp4",
    poster: "/images/destinations/colombo.jpg",
    eyebrow: "20 Signature Routes · 100% Customisable",
    title: "Your Island, Your Pace",
    tagline: "Start with a proven route. Make it unmistakably yours.",
    subtitle:
      "Swap boutique villas, linger longer by the coast, or add hidden waterfalls. Every kilometre and check-in is tailored around how you love to travel.",
    primaryCtaText: "Design your journey",
    primaryCtaLink: "/plan-your-trip",
    secondaryCtaText: "View all 20 tours",
    secondaryCtaLink: "/tours",
  },
  {
    id: "ella",
    video: "/videos/hero-4.mp4",
    poster: "/images/destinations/ella.jpg",
    eyebrow: "Local Concierge · Airport to Farewell",
    title: "Travel Like You Have a Friend Here",
    tagline: "One dedicated team in Galle from touchdown to takeoff.",
    subtitle:
      "Cross the iconic Nine Arches Bridge on the highland train, dine inside Galle Fort's lantern-lit walls, and message our local desk anytime on WhatsApp.",
    primaryCtaText: "Meet our Galle team",
    primaryCtaLink: "/about",
    secondaryCtaText: "Photos & 4K films",
    secondaryCtaLink: "/gallery",
  },
];

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const featuredFilm = travelVideos[0];
  const slide = slides[currentSlide];

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (isPaused || isVideoOpen || reducedMotion) return;
    const timer = setInterval(() => {
      nextSlide();
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [isPaused, isVideoOpen, reducedMotion, nextSlide]);

  useEffect(() => {
    videoRefs.current.forEach((vid, idx) => {
      if (!vid) return;
      if (idx === currentSlide && !isVideoOpen && !reducedMotion) {
        const playPromise = vid.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {});
        }
      } else {
        vid.pause();
      }
    });
  }, [currentSlide, isVideoOpen, reducedMotion]);

  useEffect(() => {
    if (!isVideoOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsVideoOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isVideoOpen]);

  return (
    <section
      className="relative min-h-[100svh] flex flex-col justify-between bg-[#141414] text-white overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Hero Video Carousel"
    >
      {/* Full-Bleed Background Video Layers */}
      {slides.map((s, index) => {
        const isActive = index === currentSlide;
        return (
          <div
            key={s.id}
            className={`absolute inset-0 z-0 transition-opacity duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isActive ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
            aria-hidden={!isActive}
          >
            <video
              ref={(el) => {
                videoRefs.current[index] = el;
              }}
              src={s.video}
              poster={s.poster}
              autoPlay={index === 0 && !reducedMotion}
              muted
              loop
              playsInline
              preload={index === 0 ? "auto" : "metadata"}
              className={`w-full h-full object-cover transition-transform duration-[9000ms] ease-out ${
                isActive ? "scale-100" : "scale-105"
              }`}
            />
            <div className="absolute inset-0 bg-[#141414]/30" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#141414]/82 via-[#141414]/45 to-[#141414]/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/88 via-transparent to-[#141414]/45" />
          </div>
        );
      })}

      {/* Top Spacer for Fixed Header */}
      <div className="h-20 sm:h-24 shrink-0 relative z-10" />

      {/* Main Left-Aligned Editorial Content */}
      <Container size="wide" className="relative z-20 my-auto py-6 sm:py-14">
        <div className="max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              className="space-y-3.5 sm:space-y-5"
            >
              {/* Eyebrow */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.04, ease: EDITORIAL_EASE }}
                className="flex items-center gap-3"
              >
                <span className="w-6 sm:w-7 h-[1px] bg-[#EF6427]" />
                <span className="text-[11px] sm:text-[12px] font-medium uppercase tracking-[0.2em] sm:tracking-[0.22em] text-white/90">
                  {slide.eyebrow}
                </span>
              </motion.div>

              {/* Headline */}
              <div className="overflow-hidden">
                <motion.h1
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.08, ease: EDITORIAL_EASE }}
                  className="font-serif text-[2.65rem] sm:text-6xl lg:text-[4.4rem] font-normal tracking-[-0.025em] text-white leading-[1.04]"
                >
                  {slide.title}
                </motion.h1>
              </div>

              {/* Italic Editorial Tagline */}
              <div className="overflow-hidden">
                <motion.p
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.16, ease: EDITORIAL_EASE }}
                  className="font-serif italic text-lg sm:text-2xl lg:text-[1.75rem] text-[#F5F2ED] font-light leading-snug"
                >
                  {slide.tagline}
                </motion.p>
              </div>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.24, ease: EDITORIAL_EASE }}
                className="text-[15.5px] sm:text-[17px] text-white/85 max-w-[54ch] leading-[1.68]"
              >
                {slide.subtitle}
              </motion.p>

              {/* Actions */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.32, ease: EDITORIAL_EASE }}
                className="pt-2 sm:pt-3 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3"
              >
                <Link
                  href={slide.primaryCtaLink}
                  className="inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-full text-[15px] font-medium text-[#1A1A1A] bg-[#FBFAF8] hover:bg-[#EF6427] hover:text-white transition-colors duration-300"
                >
                  {slide.primaryCtaText}
                </Link>

                <Link
                  href={slide.secondaryCtaLink}
                  className="inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-full text-[15px] font-medium text-white border border-white/40 hover:border-white hover:bg-white/10 backdrop-blur-sm transition-colors duration-300"
                >
                  {slide.secondaryCtaText}
                </Link>

                <button
                  type="button"
                  onClick={() => setIsVideoOpen(true)}
                  className="group inline-flex items-center justify-center sm:justify-start gap-2.5 min-h-[48px] px-3 text-[14px] font-medium text-white/90 hover:text-white transition-colors"
                >
                  <span className="w-9 h-9 rounded-full border border-white/35 group-hover:border-[#EF6427] group-hover:bg-[#EF6427] flex items-center justify-center transition-all duration-300 shrink-0">
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                  <span className="hover-underline">
                    Watch 4K film ({featuredFilm.duration})
                  </span>
                </button>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>

      {/* Bottom Editorial Control Bar */}
      <div className="relative z-20 border-t border-white/15 bg-black/25 backdrop-blur-[2px]">
        <Container size="wide" className="py-4 sm:py-5">
          <div className="flex items-center justify-between gap-4">
            {/* Slide Counter + Progress Segments */}
            <div className="flex items-center gap-4 sm:gap-5 flex-1 max-w-md">
              <div className="flex items-baseline gap-1.5 font-mono text-[12px] tracking-widest shrink-0">
                <span className="text-white font-semibold">
                  0{currentSlide + 1}
                </span>
                <span className="text-white/45">/</span>
                <span className="text-white/55">0{slides.length}</span>
              </div>

              <div className="flex items-center gap-2 flex-1" role="tablist" aria-label="Select hero video">
                {slides.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === currentSlide}
                    aria-label={`Show slide ${idx + 1}: ${s.title}`}
                    onClick={() => setCurrentSlide(idx)}
                    className="relative flex-1 h-8 flex items-center group"
                  >
                    <span className="relative block w-full h-[2px] bg-white/25 overflow-hidden rounded-full group-hover:bg-white/40 transition-colors">
                      {idx < currentSlide && (
                        <span className="absolute inset-0 bg-white/75" />
                      )}
                      {idx === currentSlide && (
                        <motion.span
                          key={`${s.id}-${currentSlide}-${isPaused ? "paused" : "play"}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: isPaused || reducedMotion ? 1 : 1 }}
                          transition={{
                            duration: isPaused || reducedMotion ? 0 : SLIDE_DURATION_MS / 1000,
                            ease: "linear",
                          }}
                          style={{ transformOrigin: "left" }}
                          className="absolute inset-0 bg-[#EF6427]"
                        />
                      )}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Arrows + Animated Scroll Cue */}
            <div className="flex items-center gap-5 shrink-0">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous video slide"
                  className="w-11 h-11 rounded-full border border-white/25 hover:border-white hover:bg-white/10 text-white flex items-center justify-center transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next video slide"
                  className="w-11 h-11 rounded-full border border-white/25 hover:border-white hover:bg-white/10 text-white flex items-center justify-center transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <a
                href="#welcome"
                className="hidden md:flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-white/75 hover:text-white transition-colors"
              >
                <span>Scroll</span>
                <span className="relative block w-[1px] h-7 bg-white/25 overflow-hidden">
                  <span className="absolute inset-0 bg-[#EF6427] animate-scroll-cue" />
                </span>
              </a>
            </div>
          </div>
        </Container>
      </div>

      {/* Full 4K Film Lightbox Modal — loads iframe ONLY on click */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={featuredFilm.title}
            onClick={() => setIsVideoOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              className="relative max-w-5xl w-full bg-[#141414] rounded-2xl overflow-hidden border border-white/15 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setIsVideoOpen(false)}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 w-11 h-11 rounded-full bg-black/75 text-white/90 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Close video"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-video w-full bg-black">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${featuredFilm.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                  title={featuredFilm.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full border-0"
                />
              </div>

              <div className="p-4 sm:p-6 bg-[#141414] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-white/10">
                <div>
                  <span className="text-[12px] font-mono uppercase tracking-wider text-[#EF6427]">
                    {featuredFilm.location} · {featuredFilm.duration}
                  </span>
                  <h2 className="font-serif text-lg sm:text-2xl font-normal mt-0.5">
                    {featuredFilm.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIsVideoOpen(false)}
                  className="min-h-[44px] px-4 text-[13px] font-mono uppercase tracking-wider text-white/70 hover:text-white self-start sm:self-center"
                >
                  Close [Esc]
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
