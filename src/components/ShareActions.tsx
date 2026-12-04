"use client";

import React, { useState } from "react";
import { Check, Copy, Download, FileText, Share2 } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";
import { useLanguage } from "@/components/LanguageProvider";

interface ShareActionsProps {
  title: string;
  slug: string;
  copyText?: string;
  quoteExcerpt?: string;
}

function wrapCanvasLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const paragraphs = text.split("\n");
  const lines: string[] = [];

  for (const para of paragraphs) {
    const trimmed = para.trim();
    if (!trimmed) {
      lines.push("");
      continue;
    }
    const words = trimmed.split(/\s+/);
    let currentLine = "";

    for (const word of words) {
      const candidate = currentLine ? `${currentLine} ${word}` : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        currentLine = candidate;
      } else {
        if (currentLine) lines.push(currentLine);
        currentLine = word;
      }
    }
    if (currentLine) lines.push(currentLine);
  }

  return lines;
}

export function ShareActions({
  title,
  slug,
  copyText,
  quoteExcerpt,
}: ShareActionsProps) {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedText, setCopiedText] = useState(false);
  const [downloadedCard, setDownloadedCard] = useState(false);

  const getShareUrl = () => {
    if (typeof window !== "undefined") {
      return `${window.location.origin}${window.location.pathname}#${slug}`;
    }
    return `${SITE_CONFIG.url}/#${slug}`;
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(getShareUrl());
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleCopyText = async () => {
    if (!copyText) return;
    const attribution = isEn
      ? `\n\n— ${SITE_CONFIG.englishName} (${SITE_CONFIG.name})`
      : `\n\n— ${SITE_CONFIG.name}`;
    try {
      await navigator.clipboard.writeText(`${title}\n\n${copyText.trim()}${attribution}`);
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleDownloadQuoteCard = async () => {
    try {
      if (document.fonts?.ready) {
        await document.fonts.ready;
      }

      const canvas = document.createElement("canvas");
      canvas.width = 1080;
      canvas.height = 1920;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.fillStyle = "#F7EFE5";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = "#4A5436";
      ctx.lineWidth = 3;
      ctx.strokeRect(72, 72, canvas.width - 144, canvas.height - 144);

      ctx.fillStyle = "#8E2F3A";
      ctx.font = '500 26px "Noto Sans Devanagari", sans-serif';
      ctx.textAlign = "center";
      ctx.fillText(
        isEn ? "KAVITACHI_KAVITA · LITERARY NOTE" : "कविताची कविता · साहित्यिक नोंद",
        canvas.width / 2,
        210,
      );

      ctx.fillStyle = "#9A7134";
      ctx.font = '400 30px Georgia, serif';
      ctx.fillText("— ॥ —", canvas.width / 2, 275);

      ctx.fillStyle = "#27241F";
      ctx.font = '600 54px "Noto Serif Devanagari", Georgia, serif';
      const titleLines = wrapCanvasLines(ctx, title, 820);
      let y = 410;
      for (const line of titleLines) {
        ctx.fillText(line, canvas.width / 2, y);
        y += 84;
      }

      const quoteBody = quoteExcerpt || copyText?.slice(0, 320) || "";
      if (quoteBody) {
        y += 50;
        ctx.fillStyle = "#575047";
        ctx.font = '400 38px "Noto Serif Devanagari", Georgia, serif';
        const bodyLines = wrapCanvasLines(ctx, quoteBody, 780).slice(0, 12);
        for (const line of bodyLines) {
          if (line) {
            ctx.fillText(line, canvas.width / 2, y);
          }
          y += 70;
        }
      }

      ctx.strokeStyle = "rgba(39, 36, 31, 0.2)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(340, 1610);
      ctx.lineTo(740, 1610);
      ctx.stroke();

      ctx.fillStyle = "#27241F";
      ctx.font = '600 36px "Noto Serif Devanagari", Georgia, serif';
      ctx.fillText(`— ${SITE_CONFIG.name}`, canvas.width / 2, 1685);

      ctx.fillStyle = "#82796E";
      ctx.font = '400 26px "Noto Sans Devanagari", sans-serif';
      ctx.fillText(SITE_CONFIG.tagline, canvas.width / 2, 1745);

      const dataUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = `${slug}-kavitachi-kavita.png`;
      link.href = dataUrl;
      link.click();

      setDownloadedCard(true);
      setTimeout(() => setDownloadedCard(false), 2500);
    } catch {
      // Ignore canvas failures
    }
  };

  const handleWhatsAppShare = () => {
    const url = getShareUrl();
    const text = isEn
      ? `${title} — ${SITE_CONFIG.englishName}\n${url}`
      : `${title} — ${SITE_CONFIG.name}\n${url}`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const buttonClass =
    "inline-flex items-center gap-1.5 border border-[#27241F]/20 bg-white px-3 py-1.5 text-xs font-normal text-[#575047] transition-colors hover:border-[#27241F] hover:text-[#27241F]";

  return (
    <div className="flex flex-wrap items-center gap-2">
      {copyText && (
        <button type="button" onClick={handleCopyText} className={buttonClass}>
          {copiedText ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#8E2F3A]" strokeWidth={1.6} />
              <span className="text-[#8E2F3A]">
                {isEn ? "Copied" : "मजकूर कॉपी"}
              </span>
            </>
          ) : (
            <>
              <FileText className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>{isEn ? "Copy text" : "मजकूर कॉपी करा"}</span>
            </>
          )}
        </button>
      )}

      {(quoteExcerpt || copyText) && (
        <button
          type="button"
          onClick={handleDownloadQuoteCard}
          className={buttonClass}
        >
          {downloadedCard ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#8E2F3A]" strokeWidth={1.6} />
              <span className="text-[#8E2F3A]">
                {isEn ? "Saved" : "कार्ड सेव्ह झाले"}
              </span>
            </>
          ) : (
            <>
              <Download className="h-3.5 w-3.5" strokeWidth={1.6} />
              <span>{isEn ? "Quote card" : "स्टेटस कार्ड"}</span>
            </>
          )}
        </button>
      )}

      <button type="button" onClick={handleWhatsAppShare} className={buttonClass}>
        <Share2 className="h-3.5 w-3.5" strokeWidth={1.6} />
        <span>WhatsApp</span>
      </button>

      <button type="button" onClick={handleCopyLink} className={buttonClass}>
        {copiedLink ? (
          <>
            <Check className="h-3.5 w-3.5 text-[#8E2F3A]" strokeWidth={1.6} />
            <span className="text-[#8E2F3A]">
              {isEn ? "Link copied" : "लिंक कॉपी"}
            </span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" strokeWidth={1.6} />
            <span>{isEn ? "Copy link" : "लिंक"}</span>
          </>
        )}
      </button>
    </div>
  );
}
