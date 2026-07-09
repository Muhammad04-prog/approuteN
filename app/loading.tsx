// app/loading.tsx
// ---------------------------------------------------------------
// CONVENTION: loading.tsx
// ---------------------------------------------------------------
// Next.js bu faylni avtomatik ravishda React <Suspense> bilan o'raydi.
// Sahifa (page.tsx) yuklanayotgan paytda shu komponent ko'rinadi.
// Server component — "use client" kerak emas (animatsiya pulse CSS bilan).
//
// Qayerda ishlaydi: "/" route va uning barcha child route'larida
// (agar child route o'zining loading.tsx si bo'lmasa).

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center py-28 md:py-36 px-6 gap-6 animate-fade-in">
      {/* Sarlavha skeleton */}
      <div className="h-10 w-64 rounded-lg bg-zinc-200 dark:bg-zinc-800 animate-pulse" />

      {/* Matn skeleton — 3 qator */}
      <div className="flex flex-col gap-3 w-full max-w-md">
        <div className="h-4 rounded bg-zinc-200 dark:bg-zinc-800 animate-pulse" />
        <div className="h-4 rounded bg-zinc-200 dark:bg-zinc-800 animate-pulse w-5/6 mx-auto" />
        <div className="h-4 rounded bg-zinc-200 dark:bg-zinc-800 animate-pulse w-4/6 mx-auto" />
      </div>

      {/* Spinner */}
      <div className="mt-4 w-8 h-8 rounded-full border-4 border-zinc-200 dark:border-zinc-700 border-t-indigo-500 animate-spin" />

      <p className="text-sm text-zinc-400 dark:text-zinc-500">Yuklanmoqda...</p>
    </div>
  );
}
// loading.tsx — Sahifa ma'lumot yuklayotganda avtomatik ko'rsatiladi.
// Suspense boundary Next.js tomonidan avtomatik yaratiladi.
