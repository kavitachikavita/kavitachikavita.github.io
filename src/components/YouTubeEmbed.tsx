"use client";

import React, { useState } from "react";
import { ExternalLink, Film, Play } from "lucide-react";
import type { VideoOrientation } from "@/lib/site";
import { useLanguage } from "@/components/LanguageProvider";

interface YouTubeEmbedProps {
  youtubeId: string;
  title: string;
  orientation?: VideoOrientation;
}

export function YouTubeEmbed({
  youtubeId,
  title,
  orientation = "landscape",
}: YouTubeEmbedProps) {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const [isLoaded, setIsLoaded] = useState(false);
  const [thumbFailed, setThumbFailed] = useState(false);

  const isPortrait = orientation === "portrait";
  const thumbnailUrl = `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
  const watchUrl = isPortrait
    ? `https://www.youtube.com/shorts/${youtubeId}`
    : `https://www.youtube.com/watch?v=${youtubeId}`;

  return (
    <div className="my-6">
      <div
        className={
          isPortrait ? "w-full max-w-[300px]" : "w-full max-w-2xl"
        }
      >
        <div
          className={`relative overflow-hidden rounded-xl border border-[#1F2937]/10 bg-[#1F2937] ${
            isPortrait ? "aspect-[9/16]" : "aspect-video"
          }`}
        >
          {isLoaded ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
          ) : (
            <button
              type="button"
              onClick={() => setIsLoaded(true)}
              aria-label={
                isEn ? `Play ${title}` : `व्हिडिओ प्ले करा: ${title}`
              }
              className="group relative flex h-full w-full items-center justify-center focus:outline-none"
            >
              {!thumbFailed ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={thumbnailUrl}
                  alt={title}
                  loading="lazy"
                  onError={() => setThumbFailed(true)}
                  onLoad={(e) => {
                    if (e.currentTarget.naturalWidth <= 120) {
                      setThumbFailed(true);
                    }
                  }}
                  className="absolute inset-0 h-full w-full object-cover opacity-90 transition-opacity duration-150 group-hover:opacity-100"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#292524] p-6 text-center">
                  <Film className="h-6 w-6 text-[#FAF8F5]/60" strokeWidth={1.5} />
                </div>
              )}

              <div className="pointer-events-none absolute inset-0 bg-black/25" />

              <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-[#C2410C] text-white transition-colors duration-150 group-hover:bg-[#9A3412]">
                <Play className="ml-0.5 h-5 w-5 fill-current" strokeWidth={1.5} />
              </span>
            </button>
          )}
        </div>

        <div className="mt-2 flex items-center justify-between text-xs text-[#6B7280]">
          <span>{isPortrait ? "Shorts (9:16)" : "Video (16:9)"}</span>
          <a
            href={watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-[#C2410C] transition-colors hover:text-[#9A3412]"
          >
            <span>{isEn ? "Open on YouTube" : "YouTube वर पहा"}</span>
            <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </div>
  );
}
