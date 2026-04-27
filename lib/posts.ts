import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";
import type { Post, PostFrontmatter, PostMeta } from "@/types/post";

const POSTS_DIR = path.join(process.cwd(), "content/posts");

/**
 * Validates that a slug contains only safe characters and does not attempt
 * path traversal. Slugs must match the pattern used by getAllPostSlugs
 * (filename without the .md extension, produced from the filesystem).
 *
 * Allowed: lowercase/uppercase letters, digits, hyphens, underscores.
 * Rejected: dots, slashes, null bytes, or any other character that could
 * be used to escape POSTS_DIR.
 */
function assertSafeSlug(slug: string): void {
  if (!/^[a-zA-Z0-9_-]+$/.test(slug)) {
    throw new Error(`Invalid slug: "${slug}"`);
  }
}

/**
 * Resolves the file path for a slug and verifies it still lives inside
 * POSTS_DIR after path normalisation (defence-in-depth guard).
 */
function resolveSlugPath(slug: string): string {
  assertSafeSlug(slug);
  const resolved = path.resolve(POSTS_DIR, `${slug}.md`);
  // Ensure the resolved path starts with POSTS_DIR (with trailing separator)
  // to prevent any bypass via symlinks or unexpected OS behaviour.
  const postsBase = POSTS_DIR.endsWith(path.sep)
    ? POSTS_DIR
    : POSTS_DIR + path.sep;
  if (!resolved.startsWith(postsBase)) {
    throw new Error(`Path traversal detected for slug: "${slug}"`);
  }
  return resolved;
}

export function getAllPostSlugs(): string[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.replace(/\.md$/, ""));
}

export function getPostBySlug(slug: string): Post {
  const filePath = resolveSlugPath(slug);
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);

  const fm = validateFrontmatter(data, slug);
  const minutes = Math.ceil(readingTime(content).minutes);

  return { ...fm, slug, readingTime: minutes, content };
}

export function getAllPosts(): PostMeta[] {
  return getAllPostSlugs()
    .map((slug) => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { content: _content, ...meta } = getPostBySlug(slug);
      return meta;
    })
    .filter((post) => !post.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostsByTag(tag: string): PostMeta[] {
  return getAllPosts().filter((post) => post.tags.includes(tag));
}

export function getAllTags(): { tag: string; count: number }[] {
  const counts: Record<string, number> = {};
  getAllPosts().forEach((post) => {
    post.tags.forEach((tag) => {
      counts[tag] = (counts[tag] ?? 0) + 1;
    });
  });
  return Object.entries(counts)
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count);
}

function validateFrontmatter(
  data: Record<string, unknown>,
  slug: string
): PostFrontmatter {
  const required = ["title", "description", "date", "tags"] as const;
  for (const key of required) {
    if (!data[key]) {
      throw new Error(
        `Missing required frontmatter field "${key}" in ${slug}.md`
      );
    }
  }

  if (typeof data.title !== "string")
    throw new Error(`"title" must be a string in ${slug}.md`);
  if (typeof data.description !== "string")
    throw new Error(`"description" must be a string in ${slug}.md`);
  if (typeof data.date !== "string")
    throw new Error(`"date" must be a string in ${slug}.md`);
  if (!Array.isArray(data.tags))
    throw new Error(`"tags" must be an array in ${slug}.md`);

  // Validate cover URL: only relative paths or https:// origins are allowed.
  // Reject javascript:, data:, and any other potentially dangerous scheme.
  let cover: string | undefined;
  if (typeof data.cover === "string") {
    const c = data.cover.trim();
    const isSafeRelative = c.startsWith("/") && !c.startsWith("//");
    const isSafeHttps = /^https:\/\//i.test(c);
    if (isSafeRelative || isSafeHttps) {
      cover = c;
    } else {
      // Silently drop unsafe cover values rather than exposing them.
      cover = undefined;
    }
  }

  return {
    title: data.title,
    description: data.description,
    date: data.date,
    tags: data.tags as string[],
    draft: typeof data.draft === "boolean" ? data.draft : false,
    cover,
    author: typeof data.author === "string" ? data.author : undefined,
  };
}
