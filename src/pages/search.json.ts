import type { APIRoute } from "astro";
import { getCollections, getPosts } from "../lib/content";
import { stripMarkdown } from "../lib/utils";

export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const collections = await getCollections();

  const items = [
    ...posts.map((post) => ({
      type: "文章" as const,
      title: post.data.title,
      description: post.data.description,
      url: `/posts/${post.id}`,
      category: post.data.category,
      tags: post.data.tags,
      text: stripMarkdown(post.body).slice(0, 4000),
    })),
    ...collections.map((collection) => ({
      type: "收藏" as const,
      title: collection.data.title,
      description: collection.data.description,
      url: `/collections/${collection.id}`,
      category: collection.data.category,
      tags: [...new Set(collection.data.links.map((link) => link.tag).filter(Boolean) as string[])],
      text: collection.data.links
        .map((link) => `${link.name} ${link.description}`)
        .join(" ")
        .slice(0, 4000),
    })),
  ];

  return Response.json(items, {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
  });
};
