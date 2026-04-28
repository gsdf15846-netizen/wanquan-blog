"use client";

import { useEffect, useState } from "react";

interface Props {
  slug: string;
}

export function ViewCounter({ slug }: Props) {
  const [views, setViews] = useState<number | null>(null);

  useEffect(() => {
    fetch(`/api/views/${slug}`, { method: "POST" })
      .then((r) => r.json())
      .then((data) => setViews(data.count))
      .catch(() => {});
  }, [slug]);

  if (views === null) return null;

  return (
    <>
      <span aria-hidden>·</span>
      <span>{views} 次浏览</span>
    </>
  );
}
