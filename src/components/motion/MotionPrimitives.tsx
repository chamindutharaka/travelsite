"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

export const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const WIPE_EASE: [number, number, number, number] = [0.65, 0, 0.35, 1];

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/** Smooth editorial fade-up on scroll into view */
export function EditorialReveal({
  children,
  className = "",
  delay = 0,
  y = 20,
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.75, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Masked headline line-rise animation.
 * Observes the outer non-shifted wrapper so IntersectionObserver always fires reliably.
 */
export function LineRise({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: "some" });

  return (
    <span ref={ref} className={`block overflow-hidden pb-[0.06em] ${className}`}>
      <motion.span
        className="block"
        initial={{ y: "100%", opacity: 0 }}
        animate={isInView ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }}
        transition={{ duration: 0.85, delay, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/** Curtain wipe-in + subtle settle scale for editorial photography */
export function ImageWipeReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: "some" });

  return (
    <motion.div
      ref={ref}
      initial={{ clipPath: "inset(8% 0% 0% 0%)", opacity: 0, scale: 1.04 }}
      animate={
        isInView
          ? { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, scale: 1 }
          : { clipPath: "inset(8% 0% 0% 0%)", opacity: 0, scale: 1.04 }
      }
      transition={{ duration: 0.95, delay, ease: WIPE_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Stagger container & item for editorial grids */
export function StaggerGrid({
  children,
  className = "",
  stagger = 0.08,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.7, ease: EDITORIAL_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
