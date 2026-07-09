"use client";
// app/global-error.tsx
// ---------------------------------------------------------------
// CONVENTION: global-error.tsx
// ---------------------------------------------------------------
// error.tsx vs global-error.tsx farqi:
//   - error.tsx   : Faqat page.tsx yoki nested layout'dagi xatolarni ushlaydi.
//                   Root layout (app/layout.tsx) UNING tashqarisida qoladi.
//   - global-error.tsx: Root layout (app/layout.tsx) ning o'zida xato bo'lsa ishlatiladi.
//                   Bu juda kam hollarda sodir bo'ladi.
//
// MUHIM: global-error.tsx o'zi <html> va <body> teglarini o'z ichiga OLISHI kerak,
// chunki u root layout'ni to'liq almashtiradi!
//
// ALBATTA "use client" bo'lishi kerak (error boundary uchun).

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    // global-error.tsx ROOT layout'ni almashtiradi —
    // shuning uchun <html> va <body> bu yerda MAJBURIY!
    <html lang="uz">
      <body
        style={{
          margin: 0,
          fontFamily: "system-ui, sans-serif",
          backgroundColor: "#09090b",
          color: "#f4f4f5",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          textAlign: "center",
          padding: "2rem",
        }}
      >
        <div style={{ maxWidth: "400px" }}>
          {/* Xato ikonasi */}
          <div
            style={{
              fontSize: "4rem",
              marginBottom: "1rem",
            }}
          >
            💥
          </div>

          <h1
            style={{
              fontSize: "1.75rem",
              fontWeight: "800",
              marginBottom: "0.75rem",
              color: "#f4f4f5",
            }}
          >
            Kritik xato!
          </h1>

          <p
            style={{
              fontSize: "0.875rem",
              color: "#a1a1aa",
              lineHeight: "1.6",
              marginBottom: "1.5rem",
            }}
          >
            Ilova asosiy qismida kutilmagan xato yuz berdi.
            Bu juda kam holda sodir bo'ladi.
          </p>

          {/* Development muhitida xato tafsilotini ko'rsatish */}
          {process.env.NODE_ENV === "development" && (
            <pre
              style={{
                fontSize: "0.75rem",
                backgroundColor: "#1a1a2e",
                border: "1px solid #ef4444",
                color: "#f87171",
                padding: "0.75rem",
                borderRadius: "0.5rem",
                textAlign: "left",
                overflowX: "auto",
                marginBottom: "1.5rem",
              }}
            >
              {error.message}
            </pre>
          )}

          <button
            onClick={reset}
            style={{
              padding: "0.625rem 1.5rem",
              backgroundColor: "#4f46e5",
              color: "white",
              border: "none",
              borderRadius: "0.5rem",
              fontSize: "0.875rem",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            Qayta urinib ko'ring
          </button>
        </div>
      </body>
    </html>
  );
}
// global-error.tsx — Root layout xatolarida ishlatiladi.
// Inline style ishlatiladi, chunki globals.css ham yuklanmagan bo'lishi mumkin.
