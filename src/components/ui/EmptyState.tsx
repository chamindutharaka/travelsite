import React from "react";
import Link from "next/link";
import { Compass } from "lucide-react";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  secondaryHref?: string;
  secondaryLabel?: string;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  secondaryHref = "/plan-your-trip",
  secondaryLabel = "Plan a custom trip",
}: EmptyStateProps) {
  return (
    <div
      className="px-6 py-12 sm:p-14 rounded-2xl bg-[var(--sand-deep)] border border-[var(--line)] text-center flex flex-col items-center space-y-4"
      role="status"
      aria-live="polite"
    >
      <div className="w-12 h-12 rounded-full bg-[var(--surface)] border border-[var(--line)] flex items-center justify-center text-[var(--cinnamon)]">
        <Compass className="w-6 h-6" aria-hidden="true" />
      </div>

      <div className="space-y-2 max-w-md">
        <h2 className="font-serif text-[var(--ink)]">{title}</h2>
        <p className="text-[15.5px] text-[var(--ink-muted)] leading-relaxed mx-auto">
          {description}
        </p>
      </div>

      <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full sm:w-auto">
        {actionLabel && onAction && (
          <button
            type="button"
            onClick={onAction}
            className="min-h-[46px] px-6 py-2.5 rounded-full bg-[var(--ink)] hover:bg-[var(--cinnamon-text)] text-[var(--sand)] text-[15px] font-medium transition-colors duration-300"
          >
            {actionLabel}
          </button>
        )}

        {secondaryHref && secondaryLabel && (
          <Link
            href={secondaryHref}
            className="min-h-[46px] px-6 py-2.5 rounded-full bg-[var(--cinnamon-text)] hover:bg-[var(--cinnamon-dark)] text-white text-[15px] font-medium inline-flex items-center justify-center transition-colors duration-300"
          >
            {secondaryLabel}
          </Link>
        )}
      </div>
    </div>
  );
}
