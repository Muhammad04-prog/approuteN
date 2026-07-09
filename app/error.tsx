"use client";
// app/error.tsx
// ---------------------------------------------------------------
// CONVENTION: error.tsx
// ---------------------------------------------------------------
// MUHIM: error.tsx ALBATTA "use client" bo'lishi kerak!
// Sababi: u React'ning error boundary mexanizmidan foydalanadi,
// bu esa faqat client-side komponentlarda ishlaydi.
//
// Next.js bu faylni sahifadagi har qanday runtime xatolik uchun
// avtomatik ko'rsatadi. Props:
//   - error: yuz bergan xato (Error obyekti)
//   - reset: sahifani qayta yuklash funksiyasi

import { useEffect } from "react";

interface ErrorProps {
  error: Error & { digest?: string }; // digest — server xatolarida qo'shimcha ID
  reset: () => void; // Bu funksiyani chaqirish sahifani qayta render qiladi
}

export default function Error({ error, reset }: ErrorProps) {
  // Xatoni loglash uchun (production'da monitoring service'ga yuboriladi)
  useEffect(() => {
    console.error("Sahifada xato yuz berdi:", error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center py-28 md:py-36 px-6 text-center gap-6">
      {/* Xato ikonasi */}
      <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center text-3xl">
        ⚠️
      </div>

      <div className="flex flex-col gap-2">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          Xato yuz berdi!
        </h2>
        <p className="max-w-md text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
          Sahifani yuklashda kutilmagan xato yuz berdi.
          Iltimos, qayta urinib ko'ring.
        </p>
        {/* Xato tafsiloti (faqat development muhitida ko'rsating) */}
        {process.env.NODE_ENV === "development" && (
          <p className="mt-2 text-xs font-mono bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 px-3 py-2 rounded border border-red-200 dark:border-red-800 max-w-sm mx-auto">
            {error.message}
          </p>
        )}
      </div>

      {/* reset() ni chaqirish — error boundary'ni tozalab sahifani qayta render qiladi */}
      <button
        onClick={reset}
        className="px-6 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors duration-200 shadow-sm"
      >
        Qayta urinib ko'ring
      </button>
    </div>
  );
}
// error.tsx — runtime xatolarida avtomatik ko'rsatiladi.
// "use client" bo'lmasa Next.js build xatosi beradi!
