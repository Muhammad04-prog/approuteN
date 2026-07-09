import type { Metadata } from "next";

// The folder name "about" becomes the URL segment: yoursite.com/about
// Next.js looks inside this folder for a "page.tsx" file to render.

// About sahifasi uchun maxsus metadata
export const metadata: Metadata = {
  title: "About | My App",
  description: "Learn about this Next.js practice project — routing, nested layouts, and dynamic segments.",
};

export default function AboutPage() {
  return (
    <div className="py-28 md:py-36 px-6 text-center">
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-zinc-900 dark:text-zinc-100">About</h1>
      <p className="max-w-lg mx-auto text-base leading-relaxed text-zinc-500 dark:text-zinc-400">
        This project is a hands-on exercise for learning routing, nested
        layouts, and dynamic segments in the Next.js App Router.
      </p>
    </div>
  );
}
// Updated: consistent heading style with Home, more vertical padding, relaxed line-height
