// app/template.tsx
// template.tsx layout.tsx ga o'xshash, lekin muhim farqi bor:
// - layout.tsx: sahifa o'zgarganda qayta renderlanMAYDI (state saqlanadi)
// - template.tsx: har safar sahifa o'zgarganda QAYTA renderlanadi (yangi instance)
//
// Bu xususiyat animatsiyalar uchun juda qulay — har safar yangi sahifaga
// o'tganda "fade-in" effekti ko'rinadi.

"use client"; // Animatsiya uchun client component kerak

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);

  // Har safar sahifa o'zgarganda animatsiya qaytadan ishga tushadi,
  // chunki template.tsx har navigatsiyada qayta mount bo'ladi.
  useEffect(() => {
    setIsVisible(false);
    // Kichik kechikish — CSS transition ishlashi uchun
    const timeout = setTimeout(() => setIsVisible(true), 30);
    return () => clearTimeout(timeout);
  }, [pathname]);

  return (
    <div
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(12px)",
        transition: "opacity 0.4s ease-out, transform 0.4s ease-out",
      }}
    >
      {children}
    </div>
  );
}
// template.tsx BARCHA sahifalarga ta'sir qiladi (root darajasida joylashgani uchun).
// Endi Home, About, Blog, Contact, Products — hammasi fade-in animatsiya bilan ochiladi.
