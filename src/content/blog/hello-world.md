---
title: "这个站是怎么组织的"
description: "一个最小可用的 Astro 博客脚手架：目录结构、内容集合和写作约定。"
date: 2026-11-29
category: "工程"
tags: ["Astro", "脚手架", "写作"]
featured: true
---

这是一个可以长期维护的个人站点脚手架。页面、样式、搜索和构建流程都已经就位，你只需要往 `src/content` 里添加内容。

## 目录结构

```text
src/
├─ content/
│  ├─ blog/          # 文章
│  └─ collections/   # 收藏集
├─ pages/            # 路由
├─ components/       # 页面组件
├─ layouts/          # 布局
├─ lib/              # 内容查询与工具函数
└─ styles/           # 设计令牌与全局样式
```

## 写一篇新文章

在 `src/content/blog` 新建一个 Markdown 文件，文件名就是 URL：

```yaml
---
title: "文章标题"
description: "一句话摘要，会出现在列表和 SEO 里"
date: 2026-11-29
category: "工程" # 前端 / 后端 / 工程 / 随笔
tags: ["Astro", "写作"]
featured: false
---
```

正文用标准 Markdown 写。标题、代码块、表格、引用和链接的样式都已经准备好。

## 添加一个收藏集

收藏集是一组外部链接，写在 `src/content/collections` 里：

```yaml
---
title: "起步工具包"
description: "搭建这个站会用到的几个入口。"
date: 2026-11-29
category: "开发" # 开发 / 效率 / 设计 / 阅读 / 写作 / AI
icon: "◈"
links:
  - name: "Astro 文档"
    url: "https://docs.astro.build"
    description: "框架、路由和内容集合的官方文档。"
    tag: "文档"
---
```

## 几条约定

- 站内链接不带尾斜杠，`trailingSlash` 已设为 `never`。
- 颜色、字体和间距都在 `src/styles/global.css` 的语义令牌里，改一处即可全站生效。
- 新页面默认继承布局、深浅色模式、RSS 和站点地图。

> 脚手架的意义不是功能多，而是删掉内容之后，结构还站得住。

需要更完整的说明，可以看仓库根目录的 `README.md`。
