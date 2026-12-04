"use client";

import React from "react";
import { SITE_CONFIG } from "@/lib/site";
import { useLanguage } from "@/components/LanguageProvider";

export function Footer() {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const year = isEn ? "2026" : "२०२६";

  return (
    <footer className="border-t border-[#27241F] bg-[#F7EFE5]">
      <div className="mx-auto max-w-6xl px-5 py-10 text-center text-xs font-light text-[#575047] sm:px-8">
        <p>
          © {year}{" "}
          {isEn
            ? `by ${SITE_CONFIG.englishName} (${SITE_CONFIG.poetNameEn})`
            : `${SITE_CONFIG.name} · ${SITE_CONFIG.poetNameMr}`}{" "}
          · {isEn ? SITE_CONFIG.englishTagline : SITE_CONFIG.tagline}
        </p>
      </div>
    </footer>
  );
}
