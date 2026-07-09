// middleware.ts
// ---------------------------------------------------------------
// CONVENTION: middleware.ts
// ---------------------------------------------------------------
// JOYLASHUVI: Bu fayl app/ papkasidan TASHQARIDA — loyiha ROOT'ida bo'ladi!
//   ✅ Correct: my-app-clone/middleware.ts
//   ❌ Wrong:   my-app-clone/app/middleware.ts
//
// Middleware nima?
//   Har bir request serverga yetib kelganda,
//   sahifa render bo'LISHDAN OLDIN ishlaydigan funksiya.
//   Edge runtime'da ishlaydi — juda tez!
//
// Ishlatish holatlari:
//   - Authentication tekshirish (login bor/yo'q)
//   - Redirect qilish
//   - Request/Response header'larini o'zgartirish
//   - A/B testing
//   - Geolocation'ga qarab yo'naltirish
//   - Rate limiting
//
// Bu demo:
//   1. /admin route'ni himoya qiladi (token yo'q → /login'ga redirect)
//   2. Barcha response'larga custom header qo'shadi
//   3. Request log yozadi (console'ga)

import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // ── 1. Custom header qo'shish (barcha so'rovlar uchun) ──────────
  // clone() ishlatamiz chunki headers immutable (o'zgartirib bo'lmaydi)
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", pathname); // Qaysi sahifada ekanligini backend'ga yuborish
  requestHeaders.set("x-app-version", "1.0.0");

  // ── 2. /admin route'ni himoya qilish ────────────────────────────
  // Real loyihada bu yerda JWT token yoki session cookie tekshiriladi
  if (pathname.startsWith("/admin")) {
    const token = request.cookies.get("auth-token")?.value;

    // Token yo'q → /login'ga redirect
    if (!token) {
      const loginUrl = new URL("/login", request.url);
      // Foydalanuvchi qayerga bormoqchi ekanini saqlab qo'yamiz
      loginUrl.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // ── 3. /old-blog → /blog redirect ───────────────────────────────
  // Eski URL'larni yangi URL'larga yo'naltirish (SEO uchun muhim)
  if (pathname === "/old-blog") {
    return NextResponse.redirect(new URL("/blog", request.url));
  }

  // ── 4. So'rovni davom ettirish (modified headers bilan) ─────────
  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  // Response'ga ham custom header qo'shish
  response.headers.set("x-powered-by", "Next.js Middleware");

  return response;
}

// ── matcher: Middleware qaysi route'larda ishlashini belgilash ───────
// Bu konfiguratsiya JUDA MUHIM — matcher bo'lmasa middleware
// barcha fayllar uchun (rasmlar, favicon, _next/static) ham ishlaydi
// va performance muammolari kelib chiqadi.
export const config = {
  matcher: [
    /*
     * Quyidagilardan BOSHQA barcha route'larni qamrab oladi:
     *   - api (API route'lar o'zini boshqaradi)
     *   - _next/static (statik fayllar)
     *   - _next/image (rasm optimizatsiyasi)
     *   - favicon.ico
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
// middleware.ts — Edge runtime'da ishlaydi, juda tez.
// matcher konfiguratsiyasi performance uchun muhim.
