"use client";

import Giscus from "@giscus/react";
import { useEffect, useState } from "react";

export function GiscusComments() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(stored === "dark" || (!stored && prefersDark) ? "dark" : "light");

    const observer = new MutationObserver(() => {
      setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mt-12 border-t border-gray-200 pt-10 dark:border-gray-700">
      <h2 className="mb-6 text-lg font-semibold text-gray-900 dark:text-gray-100">评论</h2>
      <Giscus
        repo="gsdf15846-netizen/wanquan-blog"
        repoId="R_kgDOSNnIBg"
        category="Announcements"
        categoryId="DIC_kwDOSNnIBs4C7x6W"
        mapping="pathname"
        strict="0"
        reactionsEnabled="1"
        emitMetadata="0"
        inputPosition="bottom"
        theme={theme}
        lang="zh-CN"
        loading="lazy"
      />
    </div>
  );
}
