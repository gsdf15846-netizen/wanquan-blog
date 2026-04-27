---
title: Next.js 14 App Router 核心概念详解
description: 深入理解 Next.js 14 App Router 的文件系统路由、服务端组件、数据获取与缓存策略，以及与 Pages Router 的关键差异。
date: "2026-04-27"
tags: ["Next.js", "React", "前端"]
author: 博主
---

## 什么是 App Router

Next.js 13 引入、14 全面稳定的 **App Router** 是对原有 Pages Router 的重大升级。它建立在 React Server Components（RSC）之上，从根本上改变了我们组织代码和获取数据的方式。

核心转变只有一句话：**默认情况下，`app/` 目录下的所有组件都是服务端组件（Server Component）**。

## 文件系统路由

App Router 用特定的文件名约定来定义路由：

| 文件名 | 作用 |
|--------|------|
| `page.tsx` | 路由对应的 UI，使该路由可公开访问 |
| `layout.tsx` | 包裹子路由的持久化布局 |
| `loading.tsx` | Suspense 加载状态 |
| `error.tsx` | 错误边界（客户端组件） |
| `not-found.tsx` | 404 页面 |
| `route.ts` | API 端点（Route Handler） |

动态路由用方括号表示：`[slug]` 匹配单段，`[...slug]` 匹配多段，`[[...slug]]` 是可选的多段匹配。

## 服务端组件 vs 客户端组件

这是理解 App Router 最重要的概念。

### 服务端组件（默认）

```tsx
// app/posts/page.tsx — 服务端组件，无需标注
import { getAllPosts } from "@/lib/posts";

export default async function PostsPage() {
  const posts = await getAllPosts();
  return (
    <ul>
      {posts.map((post) => (
        <li key={post.slug}>{post.title}</li>
      ))}
    </ul>
  );
}
```

优势：
- 直接访问文件系统、数据库，无需 API 中转
- 代码不打包进客户端 JS，bundle 更小
- 自动流式传输（Streaming）

### 客户端组件

```tsx
"use client"; // 必须显式声明

import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

只有需要浏览器 API 或交互状态时才用 `"use client"`。

## 数据获取与缓存

App Router 扩展了原生 `fetch`，加入了细粒度的缓存控制：

```typescript
// 强缓存（默认）— 构建期静态化
const data = await fetch("https://api.example.com/posts");

// 按需重验证（ISR）
const data = await fetch("https://api.example.com/posts", {
  next: { revalidate: 3600 }, // 每小时重新验证
});

// 不缓存（SSR）
const data = await fetch("https://api.example.com/posts", {
  cache: "no-store",
});
```

对于本地文件，在 `page.tsx` 里加这行就能静态生成：

```typescript
export const dynamic = "force-static";
```

## generateStaticParams：静态生成动态路由

博客文章详情页是动态路由 `/posts/[slug]`，要在构建期生成所有页面：

```typescript
// app/posts/[slug]/page.tsx
import { getAllPostSlugs, getPostBySlug } from "@/lib/posts";

export async function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export default async function PostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getPostBySlug(params.slug);
  // ...
}
```

`generateStaticParams` 在构建时运行，Next.js 会为每个返回的参数生成一个静态 HTML 文件。

## generateMetadata：动态 SEO 元数据

```typescript
export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const post = getPostBySlug(params.slug);
  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
    },
  };
}
```

## 与 Pages Router 的关键差异

| 特性 | Pages Router | App Router |
|------|-------------|------------|
| 数据获取 | `getStaticProps` / `getServerSideProps` | 组件内直接 `async/await` |
| 布局 | `_app.tsx` + `_document.tsx` | 嵌套 `layout.tsx` |
| 默认渲染 | 客户端组件 | 服务端组件 |
| 加载状态 | 手动实现 | `loading.tsx` 自动 Suspense |
| 元数据 | `<Head>` 组件 | `generateMetadata` 函数 |

## 总结

App Router 的思维转变只需要记住三点：

1. **默认服务端**：除非需要交互，否则不加 `"use client"`
2. **async 组件**：服务端组件可以直接 `async`，数据获取变得极其简单
3. **文件即路由**：特定文件名有特定语义，善用约定胜过配置

一旦接受了"组件在服务器上运行"这个前提，App Router 的其他一切都会顺理成章。
