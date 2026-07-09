// app/default.tsx
// ---------------------------------------------------------------
// CONVENTION: default.tsx
// ---------------------------------------------------------------
// default.tsx — Parallel Routes uchun ishlatiladi.
//
// Parallel Routes nima?
//   Next.js da "@folder" syntaxidan foydalanib bir vaqtda
//   bir nechta sahifani bitta layout ichida ko'rsatish mumkin.
//   Masalan: @analytics, @team kabi "slot"lar.
//
// Qachon default.tsx ishlatiladi?
//   Foydalanuvchi to'g'ridan-to'g'ri URL'ga kirsa va
//   parallel route uchun hali hech qanday sahifa
//   ko'rsatilmagan bo'lsa — default.tsx FALLBACK sifatida ko'rinadi.
//
// Ushbu loyihada parallel routes yo'q, lekin bu fayl
// konventsiyani demo qilish uchun qo'shilgan.

export default function Default() {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center gap-4">
      <div className="w-12 h-12 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-2xl">
        🗂️
      </div>
      <div className="flex flex-col gap-1.5">
        <h2 className="text-lg font-semibold text-zinc-700 dark:text-zinc-300">
          Default ko'rinish
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-xs">
          Bu <code className="font-mono text-xs bg-zinc-100 dark:bg-zinc-800 px-1 py-0.5 rounded">default.tsx</code> fayli.
          Parallel route hali tanlanmagan paytda shu ko'rinadi.
        </p>
      </div>
    </div>
  );
}
// default.tsx — Parallel Routes fallback.
// Bu loyihada to'g'ridan-to'g'ri ishlatilmaydi,
// lekin konventsiya sifatida mavjud.
