import { NextRequest, NextResponse } from "next/server";

process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

const BASE_URL = "https://to-dos-api.softclub.tj";

async function proxy(request: NextRequest, ctx: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await ctx.params;
  const path = slug.join("/");

  // Resolve backend path:
  // If frontend requested `/api/completed`, translate to `/completed` on backend
  let targetPath = `/${path}`;
  if (path === "completed") {
    targetPath = "/completed";
  } else {
    targetPath = `/api/${path}`;
  }

  const url = new URL(targetPath, BASE_URL);

  // Copy query parameters
  request.nextUrl.searchParams.forEach((value, key) => {
    url.searchParams.set(key, value);
  });

  // Prepare headers
  const headers = new Headers();
  request.headers.forEach((value, key) => {
    if (key !== "host" && key !== "content-length") {
      headers.set(key, value);
    }
  });

  const method = request.method;
  let body: BodyInit | undefined = undefined;

  if (method !== "GET" && method !== "HEAD") {
    const contentType = request.headers.get("content-type") || "";
    if (contentType.includes("multipart/form-data")) {
      body = await request.blob();
    } else {
      body = await request.text();
    }
  }

  try {
    const response = await fetch(url.toString(), {
      method,
      headers,
      body,
      redirect: "manual",
    });

    const resContentType = response.headers.get("content-type") || "";
    let resBody: any;
    if (resContentType.includes("application/json")) {
      resBody = JSON.stringify(await response.json());
    } else {
      resBody = await response.text();
    }

    const resHeaders = new Headers();
    response.headers.forEach((value, key) => {
      if (key !== "transfer-encoding" && key !== "content-encoding") {
        resHeaders.set(key, value);
      }
    });

    return new NextResponse(resBody, {
      status: response.status,
      headers: resHeaders,
    });
  } catch (error: any) {
    console.error("PROXY ERROR:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export const GET = proxy;
export const POST = proxy;
export const PUT = proxy;
export const DELETE = proxy;
