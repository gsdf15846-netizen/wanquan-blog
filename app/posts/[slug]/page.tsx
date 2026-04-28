import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { getAllPostSlugs, getPostBySlug } from "@/lib/posts";
import { compileMdx } from "@/lib/mdx";
import { LikeButton } from "@/components/post/LikeButton";
import { ShareButton } from "@/components/post/ShareButton";
import { GiscusComments } from "@/components/post/GiscusComments";
import { ViewCounter } from "@/components/post/ViewCounter";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  try {
    const post = getPostBySlug(params.slug);
    return {
      title: post.title,
      description: post.description,
      openGraph: {
        title: post.title,
        description: post.description,
        type: "article",
        publishedTime: post.date,
        url: `https://wanquan.vercel.app/posts/${params.slug}`,
        locale: "zh_CN",
        siteName: "万泉",
      },
      twitter: {
        card: "summary_large_image",
      },
      alternates: {
        canonical: `/posts/${params.slug}`,
      },
    };
  } catch {
    return { title: "文章不存在" };
  }
}

export default async function PostPage({ params }: Props) {
  let post;
  try {
    post = getPostBySlug(params.slug);
  } catch {
    notFound();
  }

  const content = await compileMdx(post.content);

  const dateStr = new Date(post.date + "T00:00:00").toLocaleDateString(
    "zh-CN",
    { year: "numeric", month: "long", day: "numeric" }
  );

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-1 text-sm text-gray-500 transition-colors hover:text-gray-900"
      >
        ← 返回首页
      </Link>

      <header className="mb-10">
        <h1 className="mb-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          {post.title}
        </h1>
        <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500">
          <time dateTime={post.date}>{dateStr}</time>
          <span aria-hidden>·</span>
          <span>约 {post.readingTime} 分钟阅读</span>
          <ViewCounter slug={params.slug} />
          <span aria-hidden>·</span>
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-gray-100 px-3 py-0.5 text-xs font-medium text-gray-600"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <LikeButton slug={params.slug} />
          <ShareButton slug={params.slug} title={post.title} />
        </div>
      </header>

      <article className="prose prose-gray max-w-none">{content}</article>

      <footer className="mt-10 flex flex-wrap items-center gap-3 border-t border-gray-200 pt-8 dark:border-gray-700">
        <LikeButton slug={params.slug} />
        <ShareButton slug={params.slug} title={post.title} />
      </footer>

      <GiscusComments />
    </main>
  );
}
