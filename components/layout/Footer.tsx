export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900">
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <p className="text-center text-sm text-gray-400 dark:text-gray-500">
          © {year} 万泉 · 用 Next.js 14 构建
        </p>
      </div>
    </footer>
  );
}
