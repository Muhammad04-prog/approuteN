// The folder name "[id]" (with square brackets) makes this a DYNAMIC
// route. Whatever comes after /products/ in the URL becomes "id".
// Example: /products/42  ->  id = "42"

// In Next.js 15+, "params" is passed as a Promise, not a plain object.
// That's why we await it below. This is a common beginner mistake:
// typing params directly as { id: string } instead of Promise<{ id: string }>.
interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: PageProps) {
  // We must "await" params before we can read values out of it.
  const { id } = await params;

  return (
    <div className="py-28 md:py-36 px-6 text-center">
      <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-3 text-zinc-900 dark:text-zinc-100">Product Details</h1>
      <p className="text-base text-zinc-500 dark:text-zinc-400">
        Showing product with id: <span className="font-semibold text-indigo-600 dark:text-indigo-400">{id}</span>
      </p>
    </div>
  );
}
// Updated: consistent heading, more vertical padding, indigo accent on product ID
