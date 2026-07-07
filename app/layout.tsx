import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

// Loading two Google fonts. Next.js downloads and optimizes them at build
// time, so no extra network request happens in the browser.
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// This metadata object controls the <title> and meta description tags
// for every page that doesn't override it with its own metadata.
export const metadata: Metadata = {
  title: "My App",
  description: "A small Next.js practice project",
};

// This is the ROOT layout. It wraps EVERY single page in the whole app
// (Home, About, Contact, Blog, Products — all of them).
// Anything you put here (like the <nav>) shows up on every page.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode; // "children" is whatever page is currently being rendered
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* This nav bar appears on top of every page, because it lives
            in the root layout instead of inside a single page. */}
        <nav className="sticky top-0 z-50 flex items-center gap-8 px-6 md:px-10 py-4 border-b border-black/10 dark:border-white/10 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md shadow-sm">
          <Link href="/" className="font-semibold text-sm tracking-wide text-zinc-800 dark:text-zinc-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200">
            Home
          </Link>
          <Link href="/about" className="font-semibold text-sm tracking-wide text-zinc-800 dark:text-zinc-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200">
            About
          </Link>
          <Link href="/blog" className="font-semibold text-sm tracking-wide text-zinc-800 dark:text-zinc-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200">
            Blog
          </Link>
          <Link href="/contact" className="font-semibold text-sm tracking-wide text-zinc-800 dark:text-zinc-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200">
            Contact
          </Link>
          <Link href="/products" className="font-semibold text-sm tracking-wide text-zinc-800 dark:text-zinc-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200">
            Products
          </Link>
        </nav>
        {/* Updated: sticky frosted-glass nav with indigo hover accents and shadow separation */}

        {/* {children} is where Next.js injects the current page's content.
            When you visit /about, {children} becomes the About page. */}
        <main className="flex-1 w-full max-w-5xl mx-auto px-4 md:px-8">{children}</main>
        {/* Updated: centered max-width container with responsive horizontal padding */}

        <footer className="px-6 py-6 text-xs text-center text-zinc-500 dark:text-zinc-500 border-t border-black/10 dark:border-white/10 bg-zinc-50 dark:bg-zinc-900/50">
          © {new Date().getFullYear()} My App
        </footer>
        {/* Updated: subtle footer background, refined typography and spacing */}
      </body>
    </html>
  );
}
