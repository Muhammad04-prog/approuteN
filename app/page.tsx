import type { Metadata } from "next";

// app/page.tsx maps to the "/" route (the homepage).
// This file is a special name — Next.js always looks for "page.tsx"
// inside a folder to know what to render for that route.

// Har bir sahifada o'ziga xos metadata bo'lishi mumkin.
// Bu layout.tsx dagi default metadatani OVERRIDE qiladi.
export const metadata: Metadata = {
  title: "Home | My App",
  description: "Welcome to My App — a Next.js practice project for learning routing and layouts.",
};

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center py-28 md:py-36 px-6 text-center">
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-zinc-900 dark:text-zinc-100">Home Page</h1>
      <p className="max-w-lg text-base leading-relaxed text-zinc-500 dark:text-zinc-400">
        This is a small practice project for learning the Next.js App
        Router: pages, nested layouts, and dynamic routes.
      </p>
    </div>
  );
}
// Updated: larger heading, bolder typography, more vertical padding, wider text container
