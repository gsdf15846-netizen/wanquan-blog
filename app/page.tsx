import { getAllPosts } from "@/lib/posts";
import { PostCard } from "@/components/post/PostCard";

export default function Home() {
  const posts = getAllPosts();

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="mb-2 text-3xl font-bold tracking-tight text-gray-900">
        最新文章
      </h1>
      <p className="mb-10 text-gray-500">记录技术与思考</p>

      {posts.length === 0 ? (
        <p className="text-gray-400">暂无文章，敬请期待。</p>
      ) : (
        <div className="flex flex-col gap-4">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </main>
  );
}
