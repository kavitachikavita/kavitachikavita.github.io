import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { PostCategory, PostType, VideoOrientation } from "@/lib/site";
import { estimateMarathiReadingMinutes } from "@/lib/format";

export interface PostFrontmatter {
  title: string;
  titleEn?: string;
  slug: string;
  date: string;
  type: PostType;
  category: PostCategory;
  youtubeId?: string;
  videoOrientation?: VideoOrientation;
  excerpt: string;
  excerptEn?: string;
  authorNote?: string;
  authorNoteEn?: string;
}

export interface PostSummary extends PostFrontmatter {
  readingMinutes: number;
}

export interface PostDetail extends PostSummary {
  content: string;
}

const POSTS_DIRECTORY = path.join(process.cwd(), "content", "posts");

function optionalTrimmedString(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function parseMdxFile(fileName: string): PostDetail {
  const fullPath = path.join(POSTS_DIRECTORY, fileName);
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);

  const fallbackSlug = fileName.replace(/\.mdx?$/, "");
  const slug = optionalTrimmedString(data.slug) ?? fallbackSlug;

  const typeValue = data.type;
  const type: PostType =
    typeValue === "blog" || typeValue === "vlog" || typeValue === "kavita"
      ? typeValue
      : "kavita";

  const orientationValue = data.videoOrientation;
  const videoOrientation: VideoOrientation | undefined =
    orientationValue === "portrait" || orientationValue === "landscape"
      ? orientationValue
      : data.youtubeId
        ? "landscape"
        : undefined;

  return {
    title: typeof data.title === "string" ? data.title : fallbackSlug,
    titleEn: optionalTrimmedString(data.titleEn),
    slug,
    date: typeof data.date === "string" ? data.date : "2026-01-01",
    type,
    category: (typeof data.category === "string"
      ? data.category
      : "भावस्पर्शी") as PostCategory,
    youtubeId: optionalTrimmedString(data.youtubeId),
    videoOrientation,
    excerpt: typeof data.excerpt === "string" ? data.excerpt : "",
    excerptEn: optionalTrimmedString(data.excerptEn),
    authorNote: optionalTrimmedString(data.authorNote),
    authorNoteEn: optionalTrimmedString(data.authorNoteEn),
    readingMinutes: estimateMarathiReadingMinutes(content),
    content: content.trim(),
  };
}

export function getAllPosts(): PostSummary[] {
  if (!fs.existsSync(POSTS_DIRECTORY)) {
    return [];
  }

  const fileNames = fs
    .readdirSync(POSTS_DIRECTORY)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"));

  const posts = fileNames.map((fileName): PostSummary => {
    const parsed = parseMdxFile(fileName);
    return {
      title: parsed.title,
      titleEn: parsed.titleEn,
      slug: parsed.slug,
      date: parsed.date,
      type: parsed.type,
      category: parsed.category,
      youtubeId: parsed.youtubeId,
      videoOrientation: parsed.videoOrientation,
      excerpt: parsed.excerpt,
      excerptEn: parsed.excerptEn,
      authorNote: parsed.authorNote,
      authorNoteEn: parsed.authorNoteEn,
      readingMinutes: parsed.readingMinutes,
    };
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function getAllPostsWithContent(): PostDetail[] {
  if (!fs.existsSync(POSTS_DIRECTORY)) {
    return [];
  }

  const fileNames = fs
    .readdirSync(POSTS_DIRECTORY)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"));

  return fileNames
    .map((fileName) => parseMdxFile(fileName))
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function getPostsByType(type: PostType): PostSummary[] {
  return getAllPosts().filter((post) => post.type === type);
}

export function getPostBySlug(slug: string): PostDetail | null {
  if (!fs.existsSync(POSTS_DIRECTORY)) {
    return null;
  }

  const fileNames = fs
    .readdirSync(POSTS_DIRECTORY)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"));

  for (const fileName of fileNames) {
    const parsed = parseMdxFile(fileName);
    if (parsed.slug === slug) {
      return parsed;
    }
  }

  return null;
}

export function getAllPostSlugs(): string[] {
  return getAllPosts().map((post) => post.slug);
}

export function getAdjacentPosts(slug: string): {
  previous: PostSummary | null;
  next: PostSummary | null;
} {
  const posts = getAllPosts();
  const index = posts.findIndex((p) => p.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }

  return {
    previous: index < posts.length - 1 ? posts[index + 1] : null,
    next: index > 0 ? posts[index - 1] : null,
  };
}

export function getRelatedPosts(currentPost: PostSummary, limit = 3): PostSummary[] {
  const all = getAllPosts().filter((post) => post.slug !== currentPost.slug);
  const sameCategory = all.filter((post) => post.category === currentPost.category);
  const sameType = all.filter(
    (post) => post.category !== currentPost.category && post.type === currentPost.type,
  );
  const others = all.filter(
    (post) => post.category !== currentPost.category && post.type !== currentPost.type,
  );

  return [...sameCategory, ...sameType, ...others].slice(0, limit);
}
