import fs from "node:fs";
import path from "node:path";

export interface YouTubeFeedItem {
  id: string;
  title: string;
  published: string;
  url: string;
  isShort: boolean;
}

export interface InstagramPostItem {
  url: string;
  embedUrl: string;
  thumbnail?: string;
  title?: string;
  titleEn?: string;
  caption?: string;
  captionEn?: string;
  date?: string;
  kind: "reel" | "post";
}

export const YOUTUBE_CHANNEL_ID = "UCi1zaiFXNwl_slWRJSSHWCw";
const YOUTUBE_RSS_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL_ID}`;

const FALLBACK_YOUTUBE_VIDEOS: YouTubeFeedItem[] = [
  {
    id: "BccJcGk2puI",
    title: "बाबांच्या आठवणी… ❤️ | एक हृदयस्पर्शी मराठी कविता | Marathi Kavita #marathikavita",
    published: "2026-11-22",
    url: "https://www.youtube.com/shorts/BccJcGk2puI",
    isShort: true,
  },
  {
    id: "Fgf6Lg3Uo-E",
    title: "दिवाळी फराळाची गंमतशीर कविता 🪔✨ | फराळाचा राजा कोण? #shorts",
    published: "2026-11-08",
    url: "https://www.youtube.com/shorts/Fgf6Lg3Uo-E",
    isShort: true,
  },
  {
    id: "NKLlYISDR5s",
    title: "आईसाठी शब्दही अपुरे पडतात… तरी मनातलं कवितेत मांडण्याचा हा छोटासा प्रयत्न. ❤️",
    published: "2026-10-25",
    url: "https://www.youtube.com/shorts/NKLlYISDR5s",
    isShort: true,
  },
];

function decodeXmlEntities(text: string): string {
  return text
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&apos;", "'");
}

export async function fetchYouTubeVideos(limit = 6): Promise<YouTubeFeedItem[]> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(YOUTUBE_RSS_URL, {
      signal: controller.signal,
      headers: { "User-Agent": "KavitachiKavitaSite/1.0" },
    });
    clearTimeout(timer);

    if (!res.ok) {
      return FALLBACK_YOUTUBE_VIDEOS.slice(0, limit);
    }

    const xml = await res.text();
    const entries: YouTubeFeedItem[] = [];
    const entryRegex = /<entry>([\s\S]*?)<\/entry>/g;

    for (const match of xml.matchAll(entryRegex)) {
      const block = match[1];
      const videoId = block.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1]?.trim();
      const title = block.match(/<title>([^<]+)<\/title>/)?.[1]?.trim();
      const link = block.match(/<link rel="alternate" href="([^"]+)"/)?.[1]?.trim();
      const published = block.match(/<published>([^<]+)<\/published>/)?.[1]?.trim();

      if (!videoId || !title) continue;

      const resolvedUrl = link || `https://www.youtube.com/watch?v=${videoId}`;
      entries.push({
        id: videoId,
        title: decodeXmlEntities(title),
        published: published ? published.slice(0, 10) : "2026-11-01",
        url: resolvedUrl,
        isShort: resolvedUrl.includes("/shorts/"),
      });

      if (entries.length >= limit) break;
    }

    return entries.length > 0 ? entries : FALLBACK_YOUTUBE_VIDEOS.slice(0, limit);
  } catch {
    return FALLBACK_YOUTUBE_VIDEOS.slice(0, limit);
  }
}

export function extractInstagramEmbedUrl(rawUrl: string): {
  embedUrl: string;
  kind: "reel" | "post";
} | null {
  const match = rawUrl.match(/instagram\.com\/(?:[^/]+\/)?(reel|reels|p)\/([A-Za-z0-9_-]+)/);
  if (!match) return null;

  const rawType = match[1];
  const code = match[2];
  const kind: "reel" | "post" = rawType === "p" ? "post" : "reel";
  const segment = kind === "reel" ? "reel" : "p";

  return {
    embedUrl: `https://www.instagram.com/${segment}/${code}/embed/captioned/`,
    kind,
  };
}

export function getInstagramPosts(): InstagramPostItem[] {
  const filePath = path.join(process.cwd(), "content", "instagram.json");
  if (!fs.existsSync(filePath)) return [];

  try {
    const raw = fs.readFileSync(filePath, "utf8");
    const parsed = JSON.parse(raw) as {
      posts?: Array<{
        url?: string;
        thumbnail?: string;
        title?: string;
        titleEn?: string;
        caption?: string;
        captionEn?: string;
        date?: string;
      }>;
    };

    if (!Array.isArray(parsed.posts)) return [];

    const items: InstagramPostItem[] = [];
    for (const item of parsed.posts) {
      if (!item.url) continue;
      const resolved = extractInstagramEmbedUrl(item.url);
      if (!resolved) continue;

      items.push({
        url: item.url,
        embedUrl: resolved.embedUrl,
        kind: resolved.kind,
        thumbnail: item.thumbnail,
        title: item.title,
        titleEn: item.titleEn,
        caption: item.caption,
        captionEn: item.captionEn,
        date: item.date,
      });
    }
    return items;
  } catch {
    return [];
  }
}
