export interface PostFrontmatter {
  title: string;
  description: string;
  date: string; // ISO 8601: "2026-04-27"
  tags: string[];
  draft?: boolean;
  cover?: string;
  author?: string;
}

export interface PostMeta extends PostFrontmatter {
  slug: string;
  readingTime: number; // minutes
}

export interface Post extends PostMeta {
  content: string; // raw markdown body
}

export interface TocItem {
  id: string;
  text: string;
  depth: 2 | 3 | 4;
  children?: TocItem[];
}
