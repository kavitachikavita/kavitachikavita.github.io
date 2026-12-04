"use client";

import React from "react";
import { useLanguage } from "@/components/LanguageProvider";

export function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label={lang === "en" ? "Select language" : "भाषा निवडा"}
      className="inline-flex items-center border border-[#27241F]/30 bg-white"
    >
      <button
        type="button"
        onClick={() => setLang("mr")}
        aria-pressed={lang === "mr"}
        className={`px-2.5 py-1 text-xs font-medium transition-colors ${
          lang === "mr"
            ? "bg-[#27241F] text-white"
            : "text-[#575047] hover:text-[#27241F]"
        }`}
      >
        मराठी
      </button>
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`px-2.5 py-1 text-xs font-medium tracking-wider transition-colors ${
          lang === "en"
            ? "bg-[#27241F] text-white"
            : "text-[#575047] hover:text-[#27241F]"
        }`}
      >
        EN
      </button>
    </div>
  );
}
