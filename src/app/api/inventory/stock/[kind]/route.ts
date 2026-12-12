// src/app/api/inventory/stock/[kind]/route.ts
// TypeScript strict
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";

const BACKEND = (process.env.BACKEND_URL || "").replace(/\/+$/u, "");

function bearerFromCookieHeader(cookieHeader: string | null): string | null {
  if (!cookieHeader) return null;
  const parts = cookieHeader.split(";").map((p) => p.trim());
  const kv = new Map(
    parts.map((p) => {
      const i = p.indexOf("=");
      return i === -1 ? [p, ""] : [p.slice(0, i), decodeURIComponent(p.slice(i + 1))];
    }),
  );
  const token = kv.get("access_token") ?? kv.get("token") ?? null;
  return token ? `Bearer ${token}` : null;
}

// DELETE /api/inventory/stock/:kind → видалення виду інвентарю зі складу
export async function DELETE(req: NextRequest, { params }: { params: Promise<{ kind: string }> }) {
  if (!BACKEND) {
    return NextResponse.json({ message: "Env BACKEND_URL is not set" }, { status: 500 });
  }
  const { kind } = await params;

  const headers = new Headers();
  const cookie = req.headers.get("cookie");
  const bearer = req.headers.get("authorization") || bearerFromCookieHeader(cookie);
  if (bearer) headers.set("authorization", bearer);
  headers.set("accept", "application/json");

  try {
    const r = await fetch(`${BACKEND}/inventory/stock/${encodeURIComponent(kind)}`, {
      method: "DELETE",
      headers,
      cache: "no-store",
      signal: req.signal,
    });
    const out = new NextResponse(r.body, { status: r.status });
    out.headers.set("cache-control", "no-store");
    const ct = r.headers.get("content-type");
    if (ct) out.headers.set("content-type", ct);
    return out;
  } catch {
    return NextResponse.json({ message: "Сервер недоступний" }, { status: 502 });
  }
}
