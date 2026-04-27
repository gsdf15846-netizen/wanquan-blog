"use client";

import { useState, useEffect } from "react";

interface Props {
  slug: string;
}

export function LikeButton({ slug }: Props) {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(0);

  const likedKey = `like-${slug}`;
  const countKey = `like-count-${slug}`;

  useEffect(() => {
    setLiked(localStorage.getItem(likedKey) === "1");
    setCount(Number(localStorage.getItem(countKey) || "0"));
  }, [likedKey, countKey]);

  const handleLike = () => {
    if (liked) {
      const next = Math.max(0, count - 1);
      setLiked(false);
      setCount(next);
      localStorage.removeItem(likedKey);
      localStorage.setItem(countKey, String(next));
    } else {
      const next = count + 1;
      setLiked(true);
      setCount(next);
      localStorage.setItem(likedKey, "1");
      localStorage.setItem(countKey, String(next));
    }
  };

  return (
    <button
      onClick={handleLike}
      aria-label={liked ? "取消点赞" : "点赞"}
      className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all ${
        liked
          ? "border-rose-400 bg-rose-50 text-rose-500 dark:border-rose-700 dark:bg-rose-950/60 dark:text-rose-400"
          : "border-gray-200 bg-white text-gray-500 hover:border-rose-300 hover:text-rose-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-400 dark:hover:border-rose-700 dark:hover:text-rose-400"
      }`}
    >
      <HeartIcon filled={liked} />
      <span>{count > 0 ? count : "点赞"}</span>
    </button>
  );
}

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      className="h-4 w-4"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
      />
    </svg>
  );
}
