"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Check, ChevronDown, Globe } from "lucide-react";

export interface LanguageOption {
  code: string;
  nativeName: string;
  englishName: string;
  shortCode: string;
}

export const SITE_LANGUAGES: LanguageOption[] = [
  { code: "en", nativeName: "English", englishName: "English", shortCode: "EN" },
  { code: "de", nativeName: "Deutsch", englishName: "German", shortCode: "DE" },
  { code: "fr", nativeName: "Français", englishName: "French", shortCode: "FR" },
  { code: "ru", nativeName: "Русский", englishName: "Russian", shortCode: "RU" },
  { code: "zh-CN", nativeName: "中文", englishName: "Chinese", shortCode: "中文" },
  { code: "ja", nativeName: "日本語", englishName: "Japanese", shortCode: "日本語" },
  { code: "es", nativeName: "Español", englishName: "Spanish", shortCode: "ES" },
  { code: "it", nativeName: "Italiano", englishName: "Italian", shortCode: "IT" },
  { code: "nl", nativeName: "Nederlands", englishName: "Dutch", shortCode: "NL" },
  { code: "si", nativeName: "සිංහල", englishName: "Sinhala", shortCode: "සිං" },
  { code: "ta", nativeName: "தமிழ்", englishName: "Tamil", shortCode: "தமி" },
];

const STORAGE_KEY = "ceylon_holidays_lang";

function applySelectedLanguage(code: string): boolean {
  const combo = document.querySelector<HTMLSelectElement>(".goog-te-combo");
  if (!combo) return false;
  combo.value = code;
  combo.dispatchEvent(new Event("change", { bubbles: true }));
  return true;
}

async function syncLanguageCookie(lang: string): Promise<void> {
  try {
    await fetch("/api/language", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lang }),
    });
  } catch {
    // Ignore network errors and continue
  }
}

interface LanguageSwitcherProps {
  variant?: "header" | "mobile";
  useLightBar?: boolean;
  onSelectComplete?: () => void;
}

export function LanguageSwitcher({
  variant = "header",
  useLightBar = true,
  onSelectComplete,
}: LanguageSwitcherProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState("en");
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Sync saved language on mount
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && SITE_LANGUAGES.some((l) => l.code === saved)) {
        setCurrentLang(saved);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Re-apply active translation after Next.js client-side route navigation
  useEffect(() => {
    if (currentLang === "en") return;
    const timer = window.setTimeout(() => {
      applySelectedLanguage(currentLang);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [pathname, currentLang]);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  const handleSelectLanguage = async (code: string) => {
    setCurrentLang(code);
    setOpen(false);
    onSelectComplete?.();

    try {
      window.localStorage.setItem(STORAGE_KEY, code);
    } catch {
      // Ignore storage errors
    }

    if (code === "en") {
      // Expire Google Translate's googtrans cookie via API route, then reload clean English DOM
      await syncLanguageCookie("en");
      if (window.location.hash.startsWith("#googtrans")) {
        window.history.replaceState(
          null,
          "",
          window.location.pathname + window.location.search
        );
      }
      window.location.reload();
      return;
    }

    await syncLanguageCookie(code);

    if (!applySelectedLanguage(code)) {
      window.setTimeout(() => {
        if (!applySelectedLanguage(code)) {
          window.location.reload();
        }
      }, 450);
    }
  };

  const activeOption =
    SITE_LANGUAGES.find((l) => l.code === currentLang) ?? SITE_LANGUAGES[0];

  if (variant === "mobile") {
    return (
      <div className="notranslate space-y-3" translate="no">
        <div className="flex items-center gap-2 text-[13px] font-medium text-white/80">
          <Globe className="w-4 h-4 text-[#EF6427]" aria-hidden="true" />
          <span>Language</span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {SITE_LANGUAGES.map((lang) => {
            const active = lang.code === currentLang;
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => handleSelectLanguage(lang.code)}
                aria-pressed={active}
                className={`min-h-[44px] px-3 py-2 rounded-xl border text-left transition-colors ${
                  active
                    ? "bg-[#FBFAF8] text-[#141414] border-[#FBFAF8]"
                    : "bg-white/10 text-white border-white/15 hover:bg-white/20"
                }`}
              >
                <span className="block text-[14px] font-semibold leading-tight">
                  {lang.nativeName}
                </span>
                <span
                  className={`block text-[12px] leading-tight mt-0.5 ${
                    active ? "text-[#57534E]" : "text-white/70"
                  }`}
                >
                  {lang.englishName}
                </span>
              </button>
            );
          })}
        </div>

        <p className="text-[12px] text-white/65 leading-snug">
          Machine translation by Google. English is the source text.
        </p>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative notranslate" translate="no">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={`Change language (current: ${activeOption.englishName})`}
        className={`inline-flex items-center gap-1.5 min-h-[44px] px-3 sm:px-3.5 py-2 rounded-full text-[13px] sm:text-[13.5px] font-medium border transition-colors duration-300 ${
          useLightBar
            ? "bg-transparent border-black/15 text-[#1A1A1A] hover:border-[#1A1A1A]"
            : "bg-white/10 border-white/25 text-white hover:bg-white/20 backdrop-blur-sm"
        }`}
      >
        <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{activeOption.shortCode}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Select site language"
          className="absolute right-0 mt-2 w-64 rounded-2xl bg-[var(--surface)] text-[var(--ink)] border border-[var(--line)] shadow-[0_20px_50px_rgba(20,20,20,0.16)] overflow-hidden z-50"
        >
          <div className="max-h-[340px] overflow-y-auto py-1.5">
            {SITE_LANGUAGES.map((lang) => {
              const active = lang.code === currentLang;
              return (
                <button
                  key={lang.code}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => handleSelectLanguage(lang.code)}
                  className={`w-full px-4 py-2.5 flex items-center justify-between gap-3 text-left transition-colors ${
                    active
                      ? "bg-[var(--sand-deep)] text-[var(--cinnamon-text)]"
                      : "hover:bg-[var(--sand)] text-[var(--ink)]"
                  }`}
                >
                  <div>
                    <span className="block text-[14.5px] font-medium leading-tight">
                      {lang.nativeName}
                    </span>
                    <span className="block text-[12px] text-[var(--ink-muted)] mt-0.5">
                      {lang.englishName}
                    </span>
                  </div>
                  {active && (
                    <Check
                      className="w-4 h-4 shrink-0 text-[var(--cinnamon-text)]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="px-4 py-2.5 border-t border-[var(--line)] bg-[var(--sand)] text-[12px] text-[var(--ink-muted)] leading-snug">
            Machine translation by Google. English is the source text.
          </div>
        </div>
      )}
    </div>
  );
}
