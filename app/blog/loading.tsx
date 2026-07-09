// app/blog/loading.tsx
// ---------------------------------------------------------------
// CONVENTION: loading.tsx (Nested / Route-specific)
// ---------------------------------------------------------------
// Bu global app/loading.tsx DAN FARQLI — faqat /blog va uning
// child route'larida ishlatiladi.
//
// Next.js loading.tsx ierarxiyasi:
//   app/loading.tsx          → barcha sahifalar uchun (fallback)
//   app/blog/loading.tsx     → faqat /blog va /blog/* uchun (ustunlik qiladi)
//
// Blog page'ga xos skeleton — sidebar + content layoutini
// aks ettiradi (blog/layout.tsx ga mos keladi).

export default function BlogLoading() {
  return (
    // Blog layout'i bilan mos keladigan flex tuzilma
    <div className="flex flex-col md:flex-row gap-8 md:gap-12 px-6 py-12 md:py-16 animate-pulse">
      {/* Sidebar skeleton — blog/layout.tsx dagi aside bilan mos */}
      <aside className="w-full md:w-48 shrink-0 rounded-lg border border-black/10 dark:border-white/10 bg-zinc-50 dark:bg-zinc-900/50 p-5">
        <div className="h-4 w-28 bg-zinc-200 dark:bg-zinc-700 rounded mb-4" />
        <div className="space-y-3">
          <div className="h-3 w-20 bg-zinc-200 dark:bg-zinc-700 rounded" />
          <div className="h-3 w-16 bg-zinc-200 dark:bg-zinc-700 rounded" />
          <div className="h-3 w-24 bg-zinc-200 dark:bg-zinc-700 rounded" />
        </div>
      </aside>

      {/* Asosiy kontent skeleton */}
      <div className="flex-1 min-w-0 space-y-6">
        {/* Sarlavha */}
        <div className="h-8 w-32 bg-zinc-200 dark:bg-zinc-700 rounded" />

        {/* Post skeleton ro'yxati */}
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="flex gap-3 pl-4 border-l-2 border-zinc-200 dark:border-zinc-700 py-2"
            >
              <div className="h-4 bg-zinc-200 dark:bg-zinc-700 rounded w-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
// Blog-specific loading.tsx — global loading'dan ustunlik qiladi.
// Blog layout tuzilmasini aks ettiradigan skeleton.
