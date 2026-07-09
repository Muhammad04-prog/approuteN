// app/products/[id]/loading.tsx
// ---------------------------------------------------------------
// CONVENTION: loading.tsx (Dynamic Route specific)
// ---------------------------------------------------------------
// Bu faqat /products/[id] sahifasi yuklanayotganda ko'rinadi.
// Dynamic route'larda ham loading.tsx ishlaydi!
//
// Ierarxiya:
//   app/loading.tsx            → global fallback
//   app/products/loading.tsx   → /products/* uchun (yo'q bu loyihada)
//   app/products/[id]/loading.tsx → /products/1, /products/2... uchun

export default function ProductDetailLoading() {
  return (
    <div className="py-28 md:py-36 px-6 text-center animate-pulse">
      {/* Sarlavha skeleton */}
      <div className="h-9 w-56 bg-zinc-200 dark:bg-zinc-800 rounded-lg mx-auto mb-4" />

      {/* Tavsif skeleti */}
      <div className="flex flex-col gap-2 items-center mt-4">
        <div className="h-4 w-72 bg-zinc-200 dark:bg-zinc-800 rounded" />
        <div className="h-4 w-48 bg-zinc-200 dark:bg-zinc-800 rounded" />
      </div>

      {/* Product ID badge skeleton */}
      <div className="mt-6 h-6 w-24 bg-indigo-100 dark:bg-indigo-900/30 rounded-full mx-auto" />
    </div>
  );
}
// Dynamic route loading — /products/[id] sahifasi uchun maxsus skeleton.
