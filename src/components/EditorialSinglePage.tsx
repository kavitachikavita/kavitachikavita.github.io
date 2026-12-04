"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Play, X } from "lucide-react";
import type { PostDetail } from "@/lib/posts";
import type { InstagramPostItem, YouTubeFeedItem } from "@/lib/social-feeds";
import { assetPath, CATEGORY_LABELS_EN, SITE_CONFIG } from "@/lib/site";
import { formatPostDate, toDevanagariDigits } from "@/lib/format";
import { useLanguage } from "@/components/LanguageProvider";
import {
  FacebookIcon,
  InstagramIcon,
  YouTubeIcon,
} from "@/components/SocialIcons";
import { ShareActions } from "@/components/ShareActions";
import { ContactSection } from "@/components/ContactSection";

export interface RenderedPostItem {
  post: PostDetail;
  body: React.ReactNode;
}

interface EditorialSinglePageProps {
  blogs: RenderedPostItem[];
  poems: RenderedPostItem[];
  youtubeVideos: YouTubeFeedItem[];
  instagramPosts: InstagramPostItem[];
}

function EmptyDataMessage({ labelMr, labelEn }: { labelMr: string; labelEn: string }) {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  return (
    <div className="mx-auto mt-12 max-w-lg border border-[#27241F]/15 bg-white px-8 py-12 text-center">
      <p className="font-serif text-lg text-[#27241F]">
        {isEn ? "No data found" : "कोणताही डेटा सापडला नाही"}
      </p>
      <p className="mt-2 text-sm font-light text-[#575047]">
        {isEn ? labelEn : labelMr}
      </p>
    </div>
  );
}

function YouTubeLookbookCard({ video }: { video: YouTubeFeedItem }) {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const [playing, setPlaying] = useState(false);

  return (
    <article className="flex flex-col">
      <div className="relative w-full overflow-hidden bg-[#27241F] aspect-[4/3]">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={
              isEn ? `Play ${video.title}` : `व्हिडिओ प्ले करा: ${video.title}`
            }
            className="group relative flex h-full w-full items-center justify-center focus:outline-none"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
              alt={video.title}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <div className="pointer-events-none absolute inset-0 bg-[#27241F]/15" />
            <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#27241F] transition-transform duration-150 group-hover:scale-105 group-hover:bg-[#4A5436] group-hover:text-white">
              <Play className="ml-0.5 h-4 w-4 fill-current" strokeWidth={1.5} />
            </span>
          </button>
        )}
      </div>

      {/* Overlapping centered white plaque */}
      <div className="relative z-10 mx-5 -mt-10 bg-white px-5 py-5 text-center">
        <p className="text-[10px] font-light tracking-[0.22em] text-[#4A5436] uppercase">
          YOUTUBE
        </p>
        <h3 className="mt-1.5 line-clamp-2 font-serif text-lg font-normal leading-[1.5] text-[#27241F]">
          {video.title}
        </h3>
        <div className="mt-3 flex items-center justify-center gap-4 text-[11px] font-light text-[#82796E]">
          <button
            type="button"
            onClick={() => setPlaying((prev) => !prev)}
            className="text-[#27241F] underline underline-offset-4 transition-colors hover:text-[#8E2F3A]"
          >
            {playing
              ? isEn
                ? "Close player"
                : "बंद करा"
              : isEn
                ? "Play here"
                : "इथे पहा"}
          </button>
          <span aria-hidden="true">·</span>
          <a
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 text-[#4A5436] transition-colors hover:text-[#8E2F3A]"
          >
            <span>YouTube</span>
            <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </article>
  );
}

function InstagramLookbookCard({
  post,
  onPreview,
}: {
  post: InstagramPostItem;
  onPreview: (post: InstagramPostItem) => void;
}) {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const title =
    (isEn && post.titleEn ? post.titleEn : post.title) ||
    (isEn ? "Instagram Reel" : "Instagram रील");
  const caption = isEn && post.captionEn ? post.captionEn : post.caption;

  return (
    <article className="flex flex-col">
      {post.thumbnail ? (
        <button
          type="button"
          onClick={() => onPreview(post)}
          aria-label={isEn ? `Preview ${title}` : `प्रिव्ह्यू पहा: ${title}`}
          className="group relative w-full overflow-hidden bg-[#27241F] aspect-square focus:outline-none"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assetPath(post.thumbnail)}
            alt={title}
            loading="lazy"
            className="h-full w-full object-cover object-[50%_30%] transition-transform duration-300 group-hover:scale-[1.02]"
          />
          <div className="pointer-events-none absolute inset-0 bg-[#27241F]/10" />
        </button>
      ) : (
        <button
          type="button"
          onClick={() => onPreview(post)}
          className="group relative flex w-full flex-col items-center justify-center border border-[#27241F]/12 bg-white/80 px-6 pb-14 pt-8 text-center aspect-[4/3] transition-colors hover:bg-white focus:outline-none"
        >
          <span className="font-serif text-xs tracking-[0.25em] text-[#9A7134]">
            ॥
          </span>
          {caption && (
            <p className="mt-2 line-clamp-3 font-serif text-sm leading-[1.8] text-[#575047]">
              {caption}
            </p>
          )}
          <span className="mt-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#4A5436]/30 bg-[#F7EFE5] text-[#4A5436] transition-transform duration-150 group-hover:scale-105 group-hover:bg-[#4A5436] group-hover:text-white">
            <Play className="ml-0.5 h-3.5 w-3.5 fill-current" strokeWidth={1.5} />
          </span>
        </button>
      )}

      {/* Overlapping centered white plaque */}
      <div className="relative z-10 mx-5 -mt-10 border border-[#27241F]/10 bg-white px-5 py-5 text-center">
        <p className="text-[10px] font-light tracking-[0.22em] text-[#4A5436] uppercase">
          {post.kind === "reel" ? "INSTAGRAM REEL" : "INSTAGRAM POST"}
        </p>
        <h3 className="mt-1.5 line-clamp-2 font-serif text-lg font-normal leading-[1.5] text-[#27241F]">
          {title}
        </h3>
        <div className="mt-3 flex items-center justify-center gap-4 text-[11px] font-light text-[#82796E]">
          <button
            type="button"
            onClick={() => onPreview(post)}
            className="text-[#27241F] underline underline-offset-4 transition-colors hover:text-[#8E2F3A]"
          >
            {post.kind === "reel"
              ? isEn
                ? "Preview reel"
                : "रील पहा"
              : isEn
                ? "Preview post"
                : "पोस्ट पहा"}
          </button>
          <span aria-hidden="true">·</span>
          <a
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 text-[#4A5436] transition-colors hover:text-[#8E2F3A]"
          >
            <span>Instagram</span>
            <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </article>
  );
}

function WritingCard({
  item,
  onSelect,
}: {
  item: RenderedPostItem;
  onSelect: (item: RenderedPostItem) => void;
}) {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const { post } = item;
  const title = isEn && post.titleEn ? post.titleEn : post.title;
  const excerpt = isEn && post.excerptEn ? post.excerptEn : post.excerpt;
  const categoryLabel = isEn ? CATEGORY_LABELS_EN[post.category] : post.category;

  return (
    <article className="flex flex-col justify-between border border-[#27241F]/15 bg-white p-6">
      <div>
        <div className="flex items-center justify-between gap-2 text-[10px] font-light tracking-[0.18em] text-[#4A5436] uppercase">
          <span>{categoryLabel}</span>
          <time dateTime={post.date} className="text-[#82796E] normal-case tracking-normal">
            {formatPostDate(post.date, lang)}
          </time>
        </div>

        <h3 className="mt-3 font-serif text-xl font-normal leading-[1.5] text-[#27241F]">
          <button
            type="button"
            onClick={() => onSelect(item)}
            className="text-left transition-colors hover:text-[#8E2F3A]"
          >
            {title}
          </button>
        </h3>

        {excerpt && (
          <p className="mt-3 line-clamp-3 text-sm font-light leading-[1.85] text-[#575047]">
            {excerpt}
          </p>
        )}
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-[#27241F]/10 pt-4 text-xs">
        <span className="text-[#82796E]">
          {isEn
            ? `${post.readingMinutes} min read`
            : `${toDevanagariDigits(post.readingMinutes)} मिनिटे वाचन`}
        </span>
        <button
          type="button"
          onClick={() => onSelect(item)}
          className="text-[#27241F] underline underline-offset-4 transition-colors hover:text-[#8E2F3A]"
        >
          {isEn ? "Read >" : "वाचा >"}
        </button>
      </div>
    </article>
  );
}

function InstagramPreviewModal({
  post,
  onClose,
}: {
  post: InstagramPostItem;
  onClose: () => void;
}) {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const title =
    (isEn && post.titleEn ? post.titleEn : post.title) ||
    (isEn ? "Instagram Reel" : "Instagram रील");
  const caption = isEn && post.captionEn ? post.captionEn : post.caption;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#27241F]/65 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-white p-5 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#27241F]/15 pb-3">
          <div>
            <p className="text-[10px] tracking-[0.2em] text-[#4A5436] uppercase">
              INSTAGRAM · @kavitachi_kavita
            </p>
            <h3 className="mt-1 font-serif text-lg text-[#27241F]">{title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isEn ? "Close preview" : "बंद करा"}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#27241F]/25 text-[#27241F] transition-colors hover:bg-[#27241F] hover:text-white"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        {caption && (
          <p className="mt-3 text-xs leading-relaxed text-[#575047]">
            {caption}
          </p>
        )}

        <div className="mt-4 overflow-hidden border border-[#27241F]/15 bg-[#F7EFE5]">
          <iframe
            src={post.embedUrl}
            title={title}
            className="h-[480px] w-full border-0"
            loading="lazy"
            allowTransparency
          />
        </div>

        <div className="mt-4 flex justify-end">
          <a
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 bg-[#4A5436] px-4 py-2 text-xs text-white transition-colors hover:bg-[#374027]"
          >
            <span>{isEn ? "Open on Instagram" : "Instagram वर उघडा"}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}

function ReadingModal({
  item,
  onClose,
}: {
  item: RenderedPostItem;
  onClose: () => void;
}) {
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const { post, body } = item;

  const title = isEn && post.titleEn ? post.titleEn : post.title;
  const excerpt = isEn && post.excerptEn ? post.excerptEn : post.excerpt;
  const categoryLabel = isEn ? CATEGORY_LABELS_EN[post.category] : post.category;
  const authorNote =
    isEn && post.authorNoteEn ? post.authorNoteEn : post.authorNote;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reading-modal-title"
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#27241F]/65 p-4 py-8 backdrop-blur-[2px] sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-white p-6 sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#27241F]/15 pb-4">
          <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#82796E]">
            <span className="font-medium tracking-wide text-[#4A5436] uppercase">
              {categoryLabel}
            </span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.date}>{formatPostDate(post.date, lang)}</time>
            <span aria-hidden="true">·</span>
            <span>
              {isEn
                ? `${post.readingMinutes} min read`
                : `${toDevanagariDigits(post.readingMinutes)} मिनिटे वाचन`}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={isEn ? "Close reading view" : "बंद करा"}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#27241F]/25 text-[#27241F] transition-colors hover:bg-[#27241F] hover:text-white"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        <h3
          id="reading-modal-title"
          className="mt-6 font-serif text-2xl font-normal leading-[1.45] text-[#27241F] sm:text-3xl"
        >
          {title}
        </h3>
        {isEn && post.titleEn && post.titleEn !== post.title && (
          <p className="mt-1 font-serif text-sm text-[#82796E]">{post.title}</p>
        )}

        {isEn && excerpt && (
          <p className="mt-4 border-l-2 border-[#9A7134] bg-[#F7EFE5] px-4 py-3 text-sm leading-[1.85] text-[#575047]">
            {excerpt}
          </p>
        )}

        <div className="mt-6">{body}</div>

        {authorNote && (
          <aside className="mt-8 border-l-2 border-[#4A5436] bg-[#F7EFE5] px-5 py-4">
            <p className="text-[11px] font-medium tracking-[0.16em] text-[#4A5436] uppercase">
              {isEn ? "Author's Note" : "लेखिकेचे मनोगत"}
            </p>
            <p className="mt-1.5 font-serif text-sm leading-[1.85] text-[#575047]">
              {authorNote}
            </p>
          </aside>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#27241F]/15 pt-5">
          <span className="font-serif text-xs italic text-[#82796E]">
            — {isEn ? SITE_CONFIG.poetNameEn : SITE_CONFIG.poetNameMr}
          </span>
          <ShareActions
            title={title}
            slug={post.slug}
            copyText={post.content}
            quoteExcerpt={excerpt}
          />
        </div>
      </div>
    </div>
  );
}

export function EditorialSinglePage({
  blogs,
  poems,
  youtubeVideos,
  instagramPosts,
}: EditorialSinglePageProps) {
  const { lang } = useLanguage();
  const isEn = lang === "en";

  const [videoTab, setVideoTab] = useState<"all" | "youtube" | "instagram">("all");
  const [writingTab, setWritingTab] = useState<"blogs" | "poems">("blogs");
  const [activePost, setActivePost] = useState<RenderedPostItem | null>(null);
  const [activeInsta, setActiveInsta] = useState<InstagramPostItem | null>(null);

  const visibleWritings = writingTab === "blogs" ? blogs : poems;
  const visibleVideoCount =
    (videoTab === "all" || videoTab === "youtube" ? youtubeVideos.length : 0) +
    (videoTab === "all" || videoTab === "instagram" ? instagramPosts.length : 0);

  return (
    <>
      {/* 1. HERO SPLIT
          - Desktop (lg+): 50/50 split with full uncropped portrait on left + text & social icons on right
          - Mobile (<lg): Sharp portrait sized to phone height on top, with name, subtitle, social icons, and CTA all visible below above the fold */}
      <section id="home" className="grid lg:grid-cols-2">
        {/* Left 50% on desktop / Top proportioned portrait on mobile */}
        <div className="h-[43svh] min-h-[260px] max-h-[370px] overflow-hidden bg-[#F7EFE5] lg:h-auto lg:min-h-0 lg:max-h-none">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assetPath("/images/kavita-hero.jpg")}
            alt={
              isEn
                ? "Kavita Shinde — poetess and writer behind Kavitachi_kavita"
                : "कविता शिंदे — कविताची कविता कवयित्री व लेखिका"
            }
            className="block h-full w-full object-cover object-top lg:h-auto"
          />
        </div>

        {/* Right 50% on desktop / Bottom hero block on mobile */}
        <div className="literary-paper-texture flex flex-col items-center justify-center px-5 py-7 text-center sm:px-10 lg:px-12 lg:py-24">
          <h1 className="font-serif text-[30px] font-normal leading-[1.25] text-[#27241F] sm:text-4xl lg:text-[50px]">
            {isEn ? "Hi, I'm Kavita Shinde" : "नमस्कार, मी कविता शिंदे"}
          </h1>

          <p
            className={`mt-3 text-base font-normal leading-[1.7] text-[#27241F] sm:text-xl lg:mt-7 lg:text-[26px] lg:leading-[2] ${
              isEn ? "font-serif tracking-[0.06em] uppercase" : "font-serif"
            }`}
          >
            {isEn ? (
              <>
                POETESS. WRITER.
                <br />
                STORYTELLER.
              </>
            ) : (
              <>
                कवयित्री. लेखिका.
                <br />
                कविताची कविता.
              </>
            )}
          </p>

          <p className="mt-2 font-serif text-xs text-[#8E2F3A] sm:text-sm lg:mt-3 lg:text-base">
            {isEn ? SITE_CONFIG.englishTagline : SITE_CONFIG.tagline}
          </p>

          {/* Instagram, YouTube & Facebook icons */}
          <div
            aria-label={isEn ? "Social profiles" : "सोशल मीडिया"}
            className="mt-4 flex items-center justify-center gap-3.5 text-[#4A5436] lg:mt-6 lg:gap-4"
          >
            <a
              href={SITE_CONFIG.social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram @kavitachi_kavita"
              title="Instagram · @kavitachi_kavita"
              className="inline-flex h-9 w-9 items-center justify-center border border-[#4A5436]/30 bg-white/85 text-[#4A5436] transition-colors hover:border-[#4A5436] hover:bg-[#4A5436] hover:text-white lg:h-10 lg:w-10"
            >
              <InstagramIcon className="h-4 w-4 lg:h-5 lg:w-5" />
            </a>

            <a
              href={SITE_CONFIG.social.youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube @kavitachi_kavita"
              title="YouTube · @kavitachi_kavita"
              className="inline-flex h-9 w-9 items-center justify-center border border-[#4A5436]/30 bg-white/85 text-[#4A5436] transition-colors hover:border-[#4A5436] hover:bg-[#4A5436] hover:text-white lg:h-10 lg:w-10"
            >
              <YouTubeIcon className="h-4 w-4 lg:h-5 lg:w-5" />
            </a>

            <a
              href={SITE_CONFIG.social.facebook.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook Kavitachi Kavita"
              title="Facebook · कविताची कविता"
              className="inline-flex h-9 w-9 items-center justify-center border border-[#4A5436]/30 bg-white/85 text-[#4A5436] transition-colors hover:border-[#4A5436] hover:bg-[#4A5436] hover:text-white lg:h-10 lg:w-10"
            >
              <FacebookIcon className="h-4 w-4 lg:h-5 lg:w-5" />
            </a>
          </div>

          <a
            href="#about"
            className="mt-5 inline-block border border-[#27241F] px-5 py-2.5 text-xs font-light tracking-[0.15em] text-[#27241F] uppercase transition-colors hover:border-[#4A5436] hover:bg-[#4A5436] hover:text-white lg:mt-8 lg:px-6 lg:py-3"
          >
            {isEn ? "ABOUT ME >" : "माझ्याविषयी >"}
          </a>
        </div>
      </section>

      {/* 2. ABOUT KAVITA (#about — Crisp White Band) */}
      <section id="about" className="bg-white scroll-mt-20 py-20 sm:py-24">
        <div className="mx-auto max-w-2xl px-5 text-center sm:px-8">
          <h2 className="font-serif text-3xl font-normal leading-[1.35] text-[#27241F] sm:text-[42px]">
            {isEn ? "Kavitachi_kavita" : "कविताची कविता"}
          </h2>

          <p className="mt-3 font-serif text-base text-[#8E2F3A]">
            {isEn ? SITE_CONFIG.englishTagline : SITE_CONFIG.tagline}
          </p>

          <div className="mt-6 space-y-4 text-[15px] font-light leading-[1.9] text-[#575047] sm:text-base">
            <p>
              {isEn
                ? "Welcome to Kavitachi_kavita — Marathi poems by Kavita Shinde (Meera) weaving love, family bonds, and heartfelt memories into verse."
                : "‘कविताची कविता’मध्ये मनापासून स्वागत! प्रेम, नाती आणि आठवणींना शब्दांत गुंफणाऱ्या कविता शिंदे (मीरा) यांच्या स्वतःच्या मराठी कविता."}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-5 text-sm font-light text-[#27241F]">
            <a
              href={SITE_CONFIG.social.youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[#9A7134]/60 underline-offset-4 transition-colors hover:text-[#4A5436]"
            >
              YouTube
            </a>
            <span aria-hidden="true" className="text-[#27241F]/30">
              |
            </span>
            <a
              href={SITE_CONFIG.social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[#9A7134]/60 underline-offset-4 transition-colors hover:text-[#4A5436]"
            >
              Instagram
            </a>
            <span aria-hidden="true" className="text-[#27241F]/30">
              |
            </span>
            <a
              href={SITE_CONFIG.social.facebook.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[#9A7134]/60 underline-offset-4 transition-colors hover:text-[#4A5436]"
            >
              Facebook
            </a>
          </div>
        </div>
      </section>

      {/* 3. YOUTUBE & INSTAGRAM VIDEOS (#videos) */}
      <section
        id="videos"
        className="literary-paper-texture scroll-mt-20 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl font-normal leading-[1.35] text-[#27241F] sm:text-[42px]">
              {isEn ? "Watch Her Videos" : "व्हिडिओ व काव्य-रील्स"}
            </h2>
            <p className="mt-4 text-[15px] font-light leading-[1.8] text-[#575047] sm:text-base">
              {isEn
                ? "Kavita's real YouTube Shorts and Instagram poetry reels from @kavitachi_kavita."
                : "@kavitachi_kavita चॅनलवरील मूळ YouTube Shorts आणि Instagram रील्स येथे पहा."}
            </p>

            <div className="mt-7 inline-flex items-center gap-5 text-xs tracking-[0.14em] uppercase">
              {[
                {
                  id: "all" as const,
                  labelMr: "सर्व",
                  labelEn: "All",
                },
                {
                  id: "youtube" as const,
                  labelMr: `YouTube (${toDevanagariDigits(youtubeVideos.length)})`,
                  labelEn: `YouTube (${youtubeVideos.length})`,
                },
                {
                  id: "instagram" as const,
                  labelMr: `Instagram (${toDevanagariDigits(instagramPosts.length)})`,
                  labelEn: `Instagram (${instagramPosts.length})`,
                },
              ].map((tab, idx) => {
                const active = videoTab === tab.id;
                return (
                  <React.Fragment key={tab.id}>
                    {idx > 0 && (
                      <span aria-hidden="true" className="h-3.5 w-px bg-[#27241F]/30" />
                    )}
                    <button
                      type="button"
                      onClick={() => setVideoTab(tab.id)}
                      className={`pb-0.5 transition-colors ${
                        active
                          ? "border-b border-[#4A5436] font-medium text-[#4A5436]"
                          : "font-light text-[#575047] hover:text-[#8E2F3A]"
                      }`}
                    >
                      {isEn ? tab.labelEn : tab.labelMr}
                    </button>
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {visibleVideoCount > 0 ? (
            <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {(videoTab === "all" || videoTab === "youtube") &&
                youtubeVideos.map((video) => (
                  <YouTubeLookbookCard key={video.id} video={video} />
                ))}

              {(videoTab === "all" || videoTab === "instagram") &&
                instagramPosts.map((post) => (
                  <InstagramLookbookCard
                    key={post.url}
                    post={post}
                    onPreview={setActiveInsta}
                  />
                ))}
            </div>
          ) : (
            <EmptyDataMessage
              labelMr="सध्या कोणतेही व्हिडिओ उपलब्ध नाहीत."
              labelEn="No videos have been added yet."
            />
          )}
        </div>
      </section>

      {/* 4. HER BLOGS & WRITTEN POETRY (#blogs) */}
      <section
        id="blogs"
        className="bg-[#FBF7F2] scroll-mt-20 py-20 sm:py-24 border-y border-[#27241F]/10"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl font-normal leading-[1.35] text-[#27241F] sm:text-[42px]">
              {isEn ? "Read Her Blogs" : "ब्लॉग व साहित्य"}
            </h2>
            <p className="mt-4 text-[15px] font-light leading-[1.8] text-[#575047] sm:text-base">
              {isEn
                ? "Written essays and full-text Marathi poems by Kavita."
                : "कविताने लिहिलेले ब्लॉग आणि वाचनीय मराठी कविता."}
            </p>

            <div className="mt-7 inline-flex items-center gap-5 text-xs tracking-[0.14em] uppercase">
              <button
                type="button"
                onClick={() => setWritingTab("blogs")}
                className={`pb-0.5 transition-colors ${
                  writingTab === "blogs"
                    ? "border-b border-[#4A5436] font-medium text-[#4A5436]"
                    : "font-light text-[#575047] hover:text-[#8E2F3A]"
                }`}
              >
                {isEn
                  ? `Blogs (${blogs.length})`
                  : `ब्लॉग (${toDevanagariDigits(blogs.length)})`}
              </button>

              <span aria-hidden="true" className="h-3.5 w-px bg-[#27241F]/30" />

              <button
                type="button"
                onClick={() => setWritingTab("poems")}
                className={`pb-0.5 transition-colors ${
                  writingTab === "poems"
                    ? "border-b border-[#4A5436] font-medium text-[#4A5436]"
                    : "font-light text-[#575047] hover:text-[#8E2F3A]"
                }`}
              >
                {isEn
                  ? `Poems (${poems.length})`
                  : `कविता (${toDevanagariDigits(poems.length)})`}
              </button>
            </div>
          </div>

          {visibleWritings.length > 0 ? (
            <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {visibleWritings.map((item) => (
                <WritingCard
                  key={item.post.slug}
                  item={item}
                  onSelect={setActivePost}
                />
              ))}
            </div>
          ) : (
            <EmptyDataMessage
              labelMr={
                writingTab === "blogs"
                  ? "सध्या कोणताही ब्लॉग प्रकाशित केलेला नाही."
                  : "सध्या कोणतीही लिखित कविता जोडलेली नाही."
              }
              labelEn={
                writingTab === "blogs"
                  ? "No blogs have been published yet."
                  : "No written poems have been added yet."
              }
            />
          )}
        </div>
      </section>

      {/* 5. CONTACT ME (#contact) */}
      <ContactSection />

      {activeInsta && (
        <InstagramPreviewModal
          post={activeInsta}
          onClose={() => setActiveInsta(null)}
        />
      )}

      {activePost && (
        <ReadingModal item={activePost} onClose={() => setActivePost(null)} />
      )}
    </>
  );
}
