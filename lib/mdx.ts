import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";

export async function compileMdx(source: string): Promise<React.ReactElement> {
  const { content } = await compileMDX({
    source,
    options: {
      // parseFrontmatter is explicitly false: frontmatter has already been
      // extracted and validated by gray-matter in lib/posts.ts. Allowing
      // compileMDX to re-parse frontmatter from the markdown body would
      // expose a second injection surface.
      parseFrontmatter: false,
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [
          rehypeSlug,
          [
            rehypeAutolinkHeadings,
            { behavior: "wrap", properties: { className: ["anchor"] } },
          ],
          [rehypePrettyCode, { theme: "github-dark", keepBackground: false }],
        ],
      },
    },
  });
  return content;
}
