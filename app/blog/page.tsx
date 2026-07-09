import type { Metadata } from "next";

// URL: /blog
// This page is rendered INSIDE app/blog/layout.tsx, which is why it
// shows up next to the "Blog Categories" sidebar automatically.

// Blog sahifasi uchun maxsus metadata
export const metadata: Metadata = {
  title: "Blog | My App",
  description: "Read our latest blog posts about Next.js, React, and web development.",
};

const posts = [
  { id: 1, title: "Getting started with Next.js" },
  { id: 2, title: "Understanding the App Router" },
  { id: 3, title: "What are React Server Components?" },
];

export default function BlogPage() {
  return (
    <div>
      <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-8 text-zinc-900 dark:text-zinc-100">Blog</h1>
      <ul className="space-y-4">
        {posts.map((post) => (
          <li key={post.id} className="pl-4 border-l-2 border-indigo-500/40 text-zinc-700 dark:text-zinc-300 py-1">
            {post.title}
          </li>
        ))}
      </ul>
    </div>
  );
}
// Updated: bolder heading, indigo left-border accent on posts, more spacing between items
