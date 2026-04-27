import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { getAllTags, getPostsByTag } from "@/lib/posts";
import { PostCard } from "@/components/post/PostCard";

interface Props {
  params: { tag: string };
}

/**
 * Decodes and validates a URL-encoded tag parameter.
 * Returns null when the value is absent, too long, or contains characters
 * that could not appear in a legitimate tag (control chars, null bytes, etc.).
 */
function safeDecodeTag(raw: string): string | null {
  let decoded: string;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    return null;
  }
  // Reject empty strings, excessively long values, or strings containing
  // control characters and null bytes.
  if (!decoded || decoded.length > 100 || /[\x00-\x1f\x7f]/.test(decoded)) {
    return null;
  }
  return decoded;
}

export function generateStaticParams() {
  return getAllTags().map(({ tag }) => ({
    tag: encodeURIComponent(tag),
  }));
}

export function generateMetadata({ params }: Props): Metadata {
  const tag = safeDecodeTag(params.tag);
  if (!tag) return { title: "标签不存在" };
  return {
    title: `#${tag}`,
    description: `标签「${tag}」下的所有文章`,
  };
}

export default function TagPage({ params }: Props) {
  const tag = safeDecodeTag(params.tag);
  if (!tag) notFound();
  const posts = getPostsByTag(tag);

  if (posts.length === 0) notFound();

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link
        href="/tags"
        className="inline-flex items-center gap-1 text-sm text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
      >
        ← 所有标签
      </Link>

      <h1 className="mb-2 mt-6 text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
        #{tag}
      </h1>
      <p className="mb-10 text-gray-500 dark:text-gray-400">
        共 {posts.length} 篇文章
      </p>

      <div className="flex flex-col gap-4">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </main>
  );
}
