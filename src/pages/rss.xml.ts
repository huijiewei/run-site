import type { APIContext } from "astro";
import rss from "@astrojs/rss";
import { SITE } from "../config";
import { getPosts } from "../lib/content";

export async function GET(context: APIContext) {
  const posts = await getPosts();

  return rss({
    title: `${SITE.title} · ${SITE.tagline}`,
    description: SITE.description,
    site: context.site ?? SITE.url,
    trailingSlash: false,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: `/blog/${post.id}`,
      categories: [post.data.category, ...post.data.tags],
    })),
    customData: "<language>zh-CN</language>",
  });
}
