// app/api/products/route.ts
// ---------------------------------------------------------------
// CONVENTION: route.ts (Route Handlers)
// ---------------------------------------------------------------
// URL: GET  /api/products     — barcha mahsulotlar ro'yxati
//      GET  /api/products?id=1 — bitta mahsulot (query param bilan)
//      POST /api/products     — yangi mahsulot yaratish (demo)
//
// Real loyihada bu yerda database so'rovi bo'lardi (Prisma, Supabase, etc.)
// Bu demo faqat statik data bilan ishlaydi.

import { NextRequest, NextResponse } from "next/server";

// Demo mahsulotlar (real loyihada DB dan olinadi)
const products = [
  { id: "1", name: "T-Shirt", price: 29.99, category: "Kiyim", inStock: true },
  { id: "2", name: "Sneakers", price: 89.99, category: "Poyabzal", inStock: true },
  { id: "3", name: "Backpack", price: 59.99, category: "Aksessuarlar", inStock: false },
];

// GET /api/products
// GET /api/products?id=1   — bitta mahsulot
// GET /api/products?category=Kiyim — kategoriya bo'yicha filter
export async function GET(request: NextRequest) {
  // URL'dan query parametrlarni o'qish
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  const category = searchParams.get("category");

  // ?id=X bo'lsa — bitta mahsulot qaytarish
  if (id) {
    const product = products.find((p) => p.id === id);
    if (!product) {
      return NextResponse.json(
        { error: `ID ${id} bilan mahsulot topilmadi` },
        { status: 404 }
      );
    }
    return NextResponse.json({ data: product });
  }

  // ?category=X bo'lsa — filter qo'llash
  const filtered = category
    ? products.filter((p) => p.category === category)
    : products;

  return NextResponse.json({
    data: filtered,
    total: filtered.length,
    timestamp: new Date().toISOString(),
  });
}

// POST /api/products — yangi mahsulot yaratish (demo)
export async function POST(request: NextRequest) {
  const body = await request.json();

  // Validation
  if (!body.name || !body.price) {
    return NextResponse.json(
      { error: "name va price maydonlari majburiy" },
      { status: 400 } // 400 Bad Request
    );
  }

  // Real loyihada bu yerda DB'ga yoziladi
  const newProduct = {
    id: String(products.length + 1),
    name: body.name,
    price: Number(body.price),
    category: body.category || "Boshqa",
    inStock: body.inStock ?? true,
  };

  // Demo: faqat javob qaytaradi, real DB'ga yozmaydi
  return NextResponse.json(
    {
      message: "Mahsulot muvaffaqiyatli yaratildi (demo)",
      data: newProduct,
    },
    { status: 201 }
  );
}
// route.ts — Real loyihada Prisma/Drizzle/Supabase bilan integratsiya qilinadi.
// NextRequest — URL'dan query params o'qish uchun NextResponse'ga o'xshash.
