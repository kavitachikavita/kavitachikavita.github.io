import React from "react";
import { MDXRemote } from "next-mdx-remote/rsc";
import type { PostType } from "@/lib/site";

interface MdxContentProps {
  source: string;
  type: PostType;
}

const mdxComponents = {
  PoemDivider: () => (
    <div
      className="my-8 flex items-center justify-center gap-3 text-sm text-[#8E2F3A]/80"
      aria-hidden="true"
    >
      <span className="h-px w-10 bg-[#9A7134]/60" />
      <span>॥</span>
      <span className="h-px w-10 bg-[#9A7134]/60" />
    </div>
  ),
  Callout: ({ children }: { children: React.ReactNode }) => (
    <div className="my-6 border-l-2 border-[#4A5436] bg-[#F7EFE5] px-5 py-4 text-sm leading-relaxed text-[#27241F]">
      {children}
    </div>
  ),
};

export function MdxContent({ source, type }: MdxContentProps) {
  const isPoem = type === "kavita";

  return (
    <div className={isPoem ? "poem-prose" : "article-prose"}>
      <MDXRemote source={source} components={mdxComponents} />
    </div>
  );
}
