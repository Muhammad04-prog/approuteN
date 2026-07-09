"use client";
// app/blog/error.tsx
// ---------------------------------------------------------------
// CONVENTION: error.tsx (Nested / Route-specific)
// ---------------------------------------------------------------
// Bu faqat /blog va /blog/* sahifalarida yuz beradigan
// xatolarni ushlaydi. app/error.tsx dan USTUNLIK qiladi.
//
// Misol: blog data'sini yuklashda tarmoq xatosi yuz bersa —
// bu komponent ko'rsatiladi (bosh sahifa esa normal ishlayveradi).

interface BlogErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function BlogError({ error, reset }: BlogErrorProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center gap-5">
      <div className="w-14 h-14 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center text-2xl">
        📰
      </div>

      <div className="flex flex-col gap-2">
        <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
          Blog yuklanmadi
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-xs">
          Blog postlarini yuklashda xato yuz berdi.
          Bu faqat blog bo'limiga ta'sir qiladi.
        </p>
        {process.env.NODE_ENV === "development" && (
          <p className="text-xs font-mono text-amber-600 dark:text-amber-400 mt-1">
            {error.message}
          </p>
        )}
      </div>

      <button
        onClick={reset}
        className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors duration-200"
      >
        Qayta yuklash
      </button>
    </div>
  );
}
// Blog-specific error.tsx — faqat /blog route'larini qamrab oladi.
// Ilovaning qolgan qismi normal ishlayveradi.
