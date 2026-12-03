import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";

const posts = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.enum(["前端", "后端", "工程", "随笔"]).default("随笔"),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const library = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/collections" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    category: z.enum(["开发", "效率", "设计", "阅读", "写作", "AI"]),
    icon: z.string().default("◈"),
    featured: z.boolean().default(false),
    links: z
      .array(
        z.object({
          name: z.string(),
          url: z.url(),
          description: z.string(),
          tag: z.string().optional(),
        }),
      )
      .min(1),
  }),
});

export const collections = { posts, collections: library };
