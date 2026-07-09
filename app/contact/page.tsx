import type { Metadata } from "next";

// URL: /contact
// This file was empty in the original project — here it's filled in
// with a simple static page (no form logic yet, just markup).

// Contact sahifasi uchun maxsus metadata
export const metadata: Metadata = {
  title: "Contact | My App",
  description: "Get in touch with us — reach out at hello@example.com.",
};

export default function ContactPage() {
  return (
    <div className="py-28 md:py-36 px-6 text-center">
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-zinc-900 dark:text-zinc-100">Contact</h1>
      <p className="max-w-lg mx-auto text-base leading-relaxed text-zinc-500 dark:text-zinc-400">
        Got a question? Reach out at{" "}
        <span className="font-semibold text-indigo-600 dark:text-indigo-400">hello@example.com</span>.
      </p>
    </div>
  );
}
// Updated: consistent heading style, indigo accent on email, more vertical padding
