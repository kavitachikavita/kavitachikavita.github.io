import React from "react";
import { getAllPostsWithContent } from "@/lib/posts";
import { fetchYouTubeVideos, getInstagramPosts } from "@/lib/social-feeds";
import { MdxContent } from "@/components/MdxContent";
import {
  EditorialSinglePage,
  type RenderedPostItem,
} from "@/components/EditorialSinglePage";

export default async function HomePage() {
  const [posts, youtubeVideos, instagramPosts] = await Promise.all([
    Promise.resolve(getAllPostsWithContent()),
    fetchYouTubeVideos(6),
    Promise.resolve(getInstagramPosts()),
  ]);

  const blogs: RenderedPostItem[] = posts
    .filter((post) => post.type === "blog")
    .map((post) => ({
      post,
      body: <MdxContent source={post.content} type={post.type} />,
    }));

  const poems: RenderedPostItem[] = posts
    .filter((post) => post.type === "kavita")
    .map((post) => ({
      post,
      body: <MdxContent source={post.content} type={post.type} />,
    }));

  return (
    <EditorialSinglePage
      blogs={blogs}
      poems={poems}
      youtubeVideos={youtubeVideos}
      instagramPosts={instagramPosts}
    />
  );
}
