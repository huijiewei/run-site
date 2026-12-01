# 一个 Astro 站点

一个可直接开始写作的个人站点脚手架，部署在 <https://run.huijiewei.com>。

保留了一篇文章和一个收藏集作为示例，其余内容可以按自己的需要添加。

## 技术栈

- [Astro](https://astro.build) 7 + 内容集合（Content Layer，`glob()` loader）
- [Tailwind CSS](https://tailwindcss.com) v4（语义色令牌 + `.dark` 暗色模式）
- `@astrojs/rss`、`@astrojs/sitemap`
- 无前端框架，交互全部是原生脚本（搜索、目录高亮、阅读进度、代码复制、主题切换）

## 目录结构

```
src/
├── config.ts              # 站点信息、导航、分类顺序
├── content.config.ts      # 文章与合集的 frontmatter 校验规则
├── content/
│   ├── blog/              # 文章（Markdown，含一篇示例）
│   └── collections/       # 收藏合集（Markdown + links 列表，含一个示例）
├── layouts/Layout.astro   # 页面骨架、主题初始化、SEO
├── components/            # Header / Footer / 卡片 / 搜索 / 目录 / SEO
├── lib/content.ts         # 内容查询：排序、精选、上下篇、相关推荐
├── pages/
│   ├── index.astro        # 首页
│   ├── blog/              # 文章列表、详情、标签页
│   ├── collections/       # 合集列表、详情
│   ├── archive.astro      # 时间归档
│   ├── about.astro        # 关于
│   ├── 404.astro
│   ├── rss.xml.ts         # RSS
│   ├── search.json.ts     # 站内搜索数据
│   └── sitemap（由集成生成）
└── styles/global.css      # 设计令牌、排版、组件样式
```

## 写一篇新文章

在 `src/content/blog/` 新建 `.md` 文件，文件名即 URL（`my-post.md` → `/blog/my-post`）：

```yaml
---
title: 标题
description: 一句话摘要，会用在列表、搜索结果和 SEO 描述里
date: 2026-11-25
category: 工程 # 前端 | 后端 | 工程 | 随笔
tags: [TypeScript, 类型系统]
featured: false # 设为 true 会出现在首页头条位置
draft: false # true 时不会出现在任何页面
---
正文从这里开始，支持 Markdown 与代码块。
```

## 新增一个收藏合集

在 `src/content/collections/` 新建 `.md` 文件：

```yaml
---
title: 前端开发工具箱
description: 合集简介
date: 2026-11-25
category: 开发 # 开发 | 效率 | 设计 | 阅读 | 写作 | AI
icon: "⌘" # 列表前的符号或 emoji
featured: true # 精选合集排在前面
links:
  - name: MDN
    url: https://developer.mozilla.org
    description: 查 API 的第一站
    tag: 文档
---
可选的合集正文说明。
```

## 常用命令

```bash
pnpm install       # 安装依赖
pnpm dev           # 本地开发 http://localhost:4321
pnpm build         # 构建到 dist/
pnpm preview       # 预览构建结果
pnpm lint          # oxlint
pnpm format        # oxfmt 格式化
pnpm og            # 重新生成 public/og-default.png 社交分享图
pnpm icons         # 重新生成 favicon 与 PWA 图标
```

## 部署

推送到 `main` 分支后，GitHub Actions（`.github/workflows/deploy.yaml`）会构建并通过 SSH 同步 `dist/` 到服务器 `/home/websites/run/`。

## 说明

- 站内搜索由 `src/pages/search.json.ts` 在构建时生成索引，搜索弹窗按需请求，不依赖第三方服务。
- 社交分享图由 `scripts/generate-og.mjs` 用 sharp 绘制，改标题或配色后执行 `pnpm og`。
- favicon、PWA 图标与 `manifest.webmanifest` 由 `pnpm icons` 和 `src/pages/manifest.webmanifest.ts` 生成。
- `src/content/` 下只保留了一篇文章和一个收藏集作为示例，可直接替换成自己的记录。
- 站内链接与 canonical 均不带尾斜杠（`trailingSlash: "never"`），部署时需要服务器把无斜杠路径映射到对应的 `index.html`。
