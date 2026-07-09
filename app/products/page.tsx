import type { Metadata } from "next";
import Link from "next/link";

// URL: /products
// A simple fake product list. Each product links to /products/[id],
// which is a DYNAMIC route (see the [id] folder next to this file).

// Products sahifasi uchun maxsus metadata
export const metadata: Metadata = {
  title: "Products | My App",
  description: "Browse our collection of products — T-Shirts, Sneakers, Backpacks and more.",
};

const products = [
  { id: "1", name: "T-Shirt" },
  { id: "2", name: "Sneakers" },
  { id: "3", name: "Backpack" },
];

export default function ProductsPage() {
  return (
    <div className="py-20 md:py-28 px-6">
      <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-10 text-center text-zinc-900 dark:text-zinc-100">Products</h1>
      <ul className="max-w-sm mx-auto space-y-3">
        {products.map((product) => (
          <li key={product.id}>
            {/* Clicking this link navigates to /products/1, /products/2, etc.
                Next.js matches that URL to app/products/[id]/page.tsx */}
            <Link
              href={`/products/${product.id}`}
              className="block px-5 py-3 rounded-lg border border-black/10 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:border-indigo-500 hover:shadow-md hover:text-indigo-600 dark:hover:text-indigo-400 transition-all duration-200"
            >
              {product.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
// Updated: consistent heading, card-style links with indigo hover border and shadow transition
