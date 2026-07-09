// app/not-found.tsx
// ---------------------------------------------------------------
// CONVENTION: not-found.tsx
// ---------------------------------------------------------------
// Bu fayl ikki holda ko'rsatiladi:
//   1. Foydalanuvchi mavjud bo'lmagan URL'ga kirsa (masalan /xyz/abc)
//   2. Server component ichida notFound() funksiyasi chaqirilsa
//
// Server component — "use client" kerak emas.
// Bu fayl root app/ papkasida bo'lgani uchun butun ilovaga ta'sir qiladi.

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-28 md:py-36 px-6 text-center gap-6">
      {/* 404 raqami — katta va ko'zni tortuvchi */}
      <div className="relative select-none">
        <span className="text-[8rem] md:text-[10rem] font-black text-zinc-100 dark:text-zinc-800 leading-none">
          404
        </span>
        <span className="absolute inset-0 flex items-center justify-center text-2xl">
          🔍
        </span>
      </div>

      <div className="flex flex-col gap-2 -mt-4">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          Sahifa topilmadi
        </h1>
        <p className="max-w-sm text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
          Siz qidirgan sahifa mavjud emas, o'chirib yuborilgan
          yoki URL noto'g'ri kiritilgan bo'lishi mumkin.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          href="/"
          className="px-6 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors duration-200 shadow-sm"
        >
          🏠 Bosh sahifaga qaytish
        </Link>
        <Link
          href="/products"
          className="px-6 py-2.5 rounded-lg border border-black/10 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 text-sm font-semibold transition-all duration-200"
        >
          Mahsulotlarni ko'rish
        </Link>
      </div>
    </div>
  );
}
// not-found.tsx — notFound() chaqirilganda yoki noto'g'ri URL'da avtomatik ishlatiladi.
// Server component bo'lgani uchun "use client" shart emas.
