export const SITE = {
  title: "一个 Astro 站点",
  tagline: "博客与收藏",
  description: "一个用 Astro 构建的个人站点，包含博客、收藏和归档。",
  url: "https://run.huijiewei.com",
  locale: "zh-CN",
  social: [
    { name: "GitHub", href: "https://github.com/huijiewei", icon: "github" },
    { name: "RSS", href: "/rss.xml", icon: "rss" },
  ],
} as const;

export const NAV = [
  { label: "首页", href: "/" },
  { label: "文章", href: "/blog" },
  { label: "收集", href: "/collections" },
  { label: "归档", href: "/archive" },
  { label: "关于", href: "/about" },
] as const;

export const CATEGORY_ORDER = ["前端", "后端", "工程", "随笔"] as const;
export const COLLECTION_CATEGORY_ORDER = ["开发", "效率", "设计", "阅读", "写作"] as const;
