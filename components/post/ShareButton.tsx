"use client";

import { useState } from "react";

interface Props {
  title: string;
  slug: string;
}

const BASE_URL = "https://wanquan.vercel.app";

export function ShareButton({ title, slug }: Props) {
  const [copied, setCopied] = useState(false);
  const url = `${BASE_URL}/posts/${slug}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const el = document.createElement("textarea");
      el.value = url;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWeibo = () => {
    const weiboUrl = `https://service.weibo.com/share/share.php?url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`;
    window.open(weiboUrl, "_blank", "noopener,noreferrer,width=600,height=500");
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={handleCopy}
        aria-label="复制链接"
        className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-all ${
          copied
            ? "border-green-400 bg-green-50 text-green-600 dark:border-green-700 dark:bg-green-950/60 dark:text-green-400"
            : "border-gray-200 bg-white text-gray-500 hover:border-gray-300 hover:text-gray-700 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-400 dark:hover:border-gray-500"
        }`}
      >
        {copied ? <CheckIcon /> : <LinkIcon />}
        <span>{copied ? "已复制" : "复制链接"}</span>
      </button>

      <button
        onClick={handleWeibo}
        aria-label="分享到微博"
        className="flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3 py-1.5 text-sm font-medium text-gray-500 transition-all hover:border-red-300 hover:text-red-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-400 dark:hover:border-red-700 dark:hover:text-red-400"
      >
        <WeiboIcon />
        <span>微博</span>
      </button>
    </div>
  );
}

function LinkIcon() {
  return (
    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  );
}

function WeiboIcon() {
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M10.098 20.323c-3.977.391-7.414-1.406-7.672-4.02-.259-2.609 2.759-5.047 6.74-5.441 3.979-.394 7.413 1.404 7.671 4.018.259 2.613-2.759 5.049-6.739 5.443zm4.833-12.15c-.551-.17-1.133-.287-1.707-.293-.504-.003-.894.296-1.072.758-.264.694.18 1.444.878 1.605 1.375.321 2.495 1.064 3.113 2.178.264.477.813.706 1.314.562.617-.179.965-.799.8-1.413-.558-2.065-1.879-2.72-3.326-3.397zm1.863-5.48c-1.23-.396-2.441-.528-3.604-.45-.596.04-1.072.544-1.07 1.146.003.622.525 1.107 1.148 1.069.876-.055 1.78.049 2.693.362 2.866 1.005 4.868 3.374 4.914 6.078.011.622.518 1.112 1.142 1.112.624 0 1.13-.489 1.131-1.11.002-3.674-2.578-6.884-6.354-8.207z"/>
    </svg>
  );
}
