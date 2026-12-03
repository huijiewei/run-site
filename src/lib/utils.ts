import { tagSlug } from "./tags";

const dateFormatter = new Intl.DateTimeFormat("zh-CN", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

const shortDateFormatter = new Intl.DateTimeFormat("zh-CN", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function formatDate(date: Date): string {
  return dateFormatter.format(date);
}

export function formatShortDate(date: Date): string {
  return shortDateFormatter.format(date).replaceAll("/", ".");
}

export function toIsoDate(date: Date): string {
  return date.toISOString();
}

/** 中文按字数、英文按词数粗略估算阅读时间。 */
export function readingTime(body = ""): number {
  const chinese = body.match(/[\u4E00-\u9FFF]/g)?.length ?? 0;
  const words = body
    .replaceAll(/[\u4E00-\u9FFF]/g, " ")
    .replaceAll(/```[\s\S]*?```/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;

  return Math.max(1, Math.round((chinese + words * 1.4) / 400));
}

export function stripMarkdown(markdown = ""): string {
  return markdown
    .replaceAll(/```[\s\S]*?```/g, " ")
    .replaceAll(/`[^`]*`/g, " ")
    .replaceAll(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replaceAll(/\[(?<text>[^\]]*)\]\([^)]*\)/g, "$<text>")
    .replaceAll(/^#{1,6}\s+/gm, "")
    .replaceAll(/^>\s?/gm, "")
    .replaceAll(/[*_~]/g, "")
    .replaceAll("|", " ")
    .replaceAll(/\s+/g, " ")
    .trim();
}

export function tagHref(tag: string): string {
  return `/posts/tag/${tagSlug(tag)}`;
}

export function hostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function uniqueTags(
  entries: { data: { tags: string[] } }[],
): { tag: string; count: number }[] {
  const counts: Map<string, number> = new Map();

  for (const entry of entries) {
    for (const tag of entry.data.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }

  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, "zh-CN"));
}
