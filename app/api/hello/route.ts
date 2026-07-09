// app/api/hello/route.ts
// ---------------------------------------------------------------
// CONVENTION: route.ts (Route Handlers / API Endpoints)
// ---------------------------------------------------------------
// route.ts fayli Next.js da server-side API endpoint yaratadi.
// Bu fayl page.tsx bilan BIR papkada bo'LMAYDI — ular
// bir-birini istisno qiladi.
//
// URL: GET /api/hello
//
// Qo'llab-quvvatlanadigan HTTP methodlar:
//   GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS
//
// Bu file Web standard Request/Response API'dan foydalanadi,
// Express.js ga o'xshash lekin Node.js-specific emas.

import { NextResponse } from "next/server";

// GET /api/hello
// URL: http://localhost:3000/api/hello
export async function GET() {
  // NextResponse.json() — JSON formatida javob qaytaradi
  // Avtomatik ravishda Content-Type: application/json header'ini qo'shadi
  return NextResponse.json(
    {
      message: "Salom! Bu Next.js route handler (API endpoint).",
      convention: "route.ts",
      method: "GET",
      timestamp: new Date().toISOString(),
      note: "Bu fayl app/api/hello/route.ts da joylashgan.",
    },
    {
      status: 200,
      // Custom headerlar qo'shish mumkin
      headers: {
        "X-Custom-Header": "my-app",
      },
    }
  );
}

// POST /api/hello
// URL: http://localhost:3000/api/hello (POST method bilan)
export async function POST(request: Request) {
  // Request body'ni JSON sifatida o'qish
  const body = await request.json();

  return NextResponse.json(
    {
      message: "POST so'rov qabul qilindi!",
      received: body,
      timestamp: new Date().toISOString(),
    },
    { status: 201 } // 201 Created
  );
}
// route.ts — page.tsx bilan bir papkada bo'lmaydi.
// Web standard Request/Response API'dan foydalanadi.
