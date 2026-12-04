"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Feather } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

export function NotFoundView() {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <span className="flex h-14 w-14 items-center justify-center border border-[#27241F]/20 bg-[#F7EFE5] text-[#4A5436]">
        <Feather className="h-6 w-6" strokeWidth={1.6} />
      </span>
      <h1 className="mt-6 font-serif text-3xl font-normal text-[#27241F] leading-[1.6]">
        {isEn ? "Page not found..." : "हे पान सापडले नाही..."}
      </h1>
      <p className="mt-3 text-base leading-[1.9] text-[#575047]">
        {isEn
          ? "The poem or page you are looking for may have been moved or the URL might be incorrect."
          : "तुम्ही शोधत असलेली कविता किंवा पान कदाचित हलवले गेले असावे किंवा पत्ता चुकीचा असावा."}
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex items-center gap-2 border border-[#27241F] bg-[#27241F] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#4A5436] hover:border-[#4A5436]"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
        {isEn ? "Back to Home" : "मुख्यपृष्ठावर परत जा"}
      </Link>
    </section>
  );
}
