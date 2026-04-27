---
title: 你好，世界——我的博客开张了
description: 这是我用 Next.js 14 + Tailwind CSS 搭建的个人博客的第一篇文章，记录我为什么开始写博客以及未来的写作计划。
date: "2026-04-20"
tags: ["随笔", "博客"]
author: 博主
---

## 为什么要写博客

很久以前，我就想拥有一个属于自己的角落，把脑子里乱七八糟的想法整理成文字。那些在通勤路上突然冒出来的念头、读书时划下的句子、解决某个 bug 后的顿悟——它们总是来得快去得也快，留不住。

写博客，是我对自己的一个承诺：**把经历过的事情说清楚，把学到的东西讲明白**。

## 这个博客会写什么

大致分三个方向：

1. **技术笔记**：前端、全栈开发、工具链折腾记录
2. **读书与思考**：非虚构类书籍的读后感和延伸思考
3. **生活碎片**：值得记录的日常

没有严格的更新频率计划，但我希望每篇文章都是认真写的，而不是为了发而发。

## 这个博客是怎么搭的

技术栈一览：

- **框架**：Next.js 14（App Router）
- **样式**：Tailwind CSS + `@tailwindcss/typography`
- **内容**：本地 Markdown 文件 + `gray-matter` 解析
- **代码高亮**：`rehype-pretty-code`（基于 Shiki）
- **部署**：Vercel（push 即上线）

选择在本地存 Markdown 而不是接 CMS，是因为我喜欢用编辑器写作，喜欢文章跟代码在同一个 git 仓库里，历史可查、迁移方便。

## 一个小小的代码片段

搭博客过程中，最满意的一个函数是读取所有文章的 `getAllPosts`：

```typescript
export function getAllPosts(): PostMeta[] {
  return getAllPostSlugs()
    .map((slug) => {
      const { content: _content, ...meta } = getPostBySlug(slug);
      return meta;
    })
    .filter((post) => !post.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}
```

简洁、类型安全、没有多余的抽象——这就是我喜欢的代码风格。

## 结尾

欢迎你来到这里。如果某篇文章对你有用，或者你有什么想聊的，随时可以找到我。

> 万事开头难，但开了头就好了。
