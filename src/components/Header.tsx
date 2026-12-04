"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/site";
import { LanguageToggle } from "@/components/LanguageToggle";
import { useLanguage } from "@/components/LanguageProvider";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("#home");
  const { lang } = useLanguage();
  const isEn = lang === "en";

  return (
    <header className="sticky top-0 z-40 bg-white md:bg-[#F7EFE5] md:border-b-[6px] md:border-[#27241F]">
      <div className="relative mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8 md:py-6 md:justify-center">
        {/* Mobile: Language toggle cleanly on left (no cluttered brand bar, matching reference) */}
        <div className="md:hidden">
          <LanguageToggle />
        </div>

        {/* Centered editorial menu with vertical dividers on desktop */}
        <nav
          aria-label={isEn ? "Primary navigation" : "मुख्य नेव्हिगेशन"}
          className="hidden items-center md:flex"
        >
          {NAV_LINKS.map((item, idx) => {
            const isActive = activeHref === item.href;
            return (
              <React.Fragment key={item.href}>
                {idx > 0 && (
                  <span
                    aria-hidden="true"
                    className="h-6 w-px bg-[#27241F]/65"
                  />
                )}
                <a
                  href={item.href}
                  onClick={() => setActiveHref(item.href)}
                  className={`px-7 py-1 text-[16px] font-light tracking-wide transition-colors ${
                    isActive
                      ? "text-[#4A5436] font-normal"
                      : "text-[#27241F] hover:text-[#4A5436]"
                  }`}
                >
                  {isEn ? item.englishLabel : item.label}
                </a>
              </React.Fragment>
            );
          })}
        </nav>

        {/* Desktop Language switcher + Mobile borderless hamburger icon matching reference */}
        <div className="flex items-center md:absolute md:right-6">
          <div className="hidden md:block">
            <LanguageToggle />
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={
              isEn
                ? mobileMenuOpen
                  ? "Close menu"
                  : "Open menu"
                : mobileMenuOpen
                  ? "मेनू बंद करा"
                  : "मेनू उघडा"
            }
            className="inline-flex h-9 w-9 items-center justify-center text-[#27241F] transition-colors hover:text-[#4A5436] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" strokeWidth={1.35} />
            ) : (
              <Menu className="h-6 w-6" strokeWidth={1.35} />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[#27241F]/15 bg-white px-5 py-4 md:hidden">
          <nav
            aria-label={isEn ? "Mobile navigation" : "मोबाईल नेव्हिगेशन"}
            className="flex flex-col divide-y divide-[#27241F]/10"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => {
                  setActiveHref(item.href);
                  setMobileMenuOpen(false);
                }}
                className="py-3 text-sm font-normal text-[#27241F] transition-colors hover:text-[#4A5436]"
              >
                {isEn ? item.englishLabel : item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
