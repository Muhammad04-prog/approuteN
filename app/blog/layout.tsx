import Link from "next/link";

// This is a NESTED layout — it only wraps pages inside /blog
// (like app/blog/page.tsx), NOT the whole app.
//
// Important junior note: only the ROOT layout (app/layout.tsx) should
// have <html> and <body> tags. A nested layout like this one should NOT
// repeat them — it just returns its own extra markup (here, a sidebar)
// plus {children}. Next.js automatically places this inside the root
// layout's {children} slot.
export default function BlogLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col md:flex-row gap-8 md:gap-12 px-6 py-12 md:py-16">
      <aside className="w-full md:w-48 shrink-0 rounded-lg border border-black/10 dark:border-white/10 bg-zinc-50 dark:bg-zinc-900/50 p-5">
        <h2 className="font-bold text-sm uppercase tracking-wider text-zinc-800 dark:text-zinc-200 mb-4">Blog Categories</h2>
        <ul className="space-y-2.5 text-sm">
          <li>
            <Link href="/blog" className="text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200">
              All Posts
            </Link>
          </li>
          <li>
            <Link href="/blog" className="text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200">
              Next.js
            </Link>
          </li>
          <li>
            <Link href="/blog" className="text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200">
              React
            </Link>
          </li>
        </ul>
      </aside>

      {/* The actual blog page content is injected here */}
      <div className="flex-1 min-w-0">{children}</div>
    </div>
  );
}
// Updated: responsive sidebar, card-style aside with border/bg, indigo hover accents on links
