import React from "react";
import { SITE_CONFIG } from "@/lib/site";

interface IconProps {
  className?: string;
}

export function YouTubeIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3v6Z" />
    </svg>
  );
}

export function InstagramIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function FacebookIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function SocialLinksBar({ className = "" }: { className?: string }) {
  const links = [
    {
      name: SITE_CONFIG.social.instagram.label,
      handle: SITE_CONFIG.social.instagram.handle,
      href: SITE_CONFIG.social.instagram.url,
      icon: <InstagramIcon className="h-4 w-4" />,
    },
    {
      name: SITE_CONFIG.social.youtube.label,
      handle: SITE_CONFIG.social.youtube.handle,
      href: SITE_CONFIG.social.youtube.url,
      icon: <YouTubeIcon className="h-4 w-4" />,
    },
    {
      name: SITE_CONFIG.social.facebook.label,
      handle: SITE_CONFIG.social.facebook.handle,
      href: SITE_CONFIG.social.facebook.url,
      icon: <FacebookIcon className="h-4 w-4" />,
    },
  ];

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {links.map((item) => (
        <a
          key={item.name}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${item.name} (${item.handle})`}
          className="inline-flex items-center gap-2 border border-[#27241F]/20 bg-white px-3.5 py-1.5 text-xs font-medium text-[#575047] transition-colors hover:border-[#4A5436] hover:text-[#4A5436]"
        >
          <span className="flex h-4 w-4 items-center justify-center text-[#4A5436]">
            {item.icon}
          </span>
          <span>{item.name}</span>
        </a>
      ))}
    </div>
  );
}
