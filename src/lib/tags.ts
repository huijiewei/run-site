/**
 * 标签 → URL slug 的映射。
 *
 * 路径统一使用英文小写和连字符，例如「写作」→ /posts/tag/writing。
 * 新增中文标签时，在这里补一个英文 slug；纯英文标签会自动转成小写连字符形式。
 */
const TAG_SLUGS: Record<string, string> = {
  Astro: "astro",
  脚手架: "scaffold",
  写作: "writing",
  前端: "frontend",
  后端: "backend",
  工程: "engineering",
  随笔: "essay",
  开发: "development",
  效率: "productivity",
  设计: "design",
  阅读: "reading",
  Windows: "windows",
  NTFS: "ntfs",
  性能: "performance",
  安全: "security",
  TypeScript: "typescript",
  JavaScript: "javascript",
  CSS: "css",
  HTML: "html",
  AI: "ai",
  工具: "tools",
  建站: "site-building",
  独立开发: "indie-dev",
};

export function tagSlug(tag: string): string {
  const mapped = TAG_SLUGS[tag];

  if (mapped) {
    return mapped;
  }

  const slug = tag
    .toLowerCase()
    .normalize("NFKD")
    .replaceAll(/[\u0300-\u036F]/g, "")
    .replaceAll(/[^a-z0-9]+/g, "-")
    .replaceAll(/^-+|-+$/g, "");

  if (slug) {
    return slug;
  }

  console.warn(`[tags] 标签「${tag}」缺少英文 slug，请在 src/lib/tags.ts 中补充。`);

  return encodeURIComponent(tag);
}
