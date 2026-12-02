import React from "react";
import Script from "next/script";
import { site } from "@/lib/site";

export function Analytics() {
  const gaId = site.gaMeasurementId;
  const plausibleDomain = site.plausibleDomain;

  return (
    <>
      {gaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}

      {plausibleDomain && (
        <Script
          defer
          data-domain={plausibleDomain}
          src="https://plausible.io/js/script.js"
          strategy="afterInteractive"
        />
      )}

      {/* Single root mount container for Google Translate (shared by desktop & mobile) */}
      <div
        id="google_translate_element"
        className="sr-only notranslate"
        aria-hidden="true"
      />
      <Script id="google-translate-init" strategy="afterInteractive">
        {`
          window.googleTranslateElementInit = function () {
            var el = document.getElementById('google_translate_element');
            if (!el || !window.google || !window.google.translate) return;
            if (el.childElementCount > 0) return;
            new window.google.translate.TranslateElement({
              pageLanguage: 'en',
              includedLanguages: 'en,de,fr,ru,zh-CN,ja,es,it,nl,si,ta',
              autoDisplay: false
            }, 'google_translate_element');
          };
        `}
      </Script>
      <Script
        id="google-translate-script"
        src={site.googleTranslateScriptUrl}
        strategy="afterInteractive"
      />
    </>
  );
}
