import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getAllPosts } from "../lib/posts";
import { profile } from "../content/profile";

export async function GET(context: APIContext) {
  const posts = await getAllPosts();
  const site = context.site ?? new URL("https://ram-labs.net");

  return rss({
    title: `${profile.name} - Blog`,
    description: profile.tagline,
    site,
    items: posts.map((post) => ({
      title: post.title,
      pubDate: new Date(post.date),
      description: post.preview,
      link: `/post/${post.slug}/`,
      categories: Array.from(new Set([post.category, ...post.tags])),
    })),
    customData: `<language>en</language>`,
  });
}
