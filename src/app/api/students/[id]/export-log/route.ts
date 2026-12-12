// src/app/api/students/[id]/export-log/route.ts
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

// POST /api/students/:id/export-log → фіксація експорту арматурного списку в журналі операцій з персональними даними
export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!BACKEND) {
    return NextResponse.json({ message: "Env BACKEND_URL is not set" }, { status: 500 });
  }
  const { id } = await params;

  const headers = new Headers();
  const bearer = req.headers.get("authorization") || bearerFromCookieHeader(req.headers.get("cookie"));
  if (bearer) headers.set("authorization", bearer);
  headers.set("accept", "application/json");

  try {
    const r = await fetch(`${BACKEND}/students/${encodeURIComponent(id)}/export-log`, {
      method: "POST",
      headers,
      cache: "no-store",
      signal: req.signal,
    });
    if (r.status === 204) return new NextResponse(null, { status: 204, headers: { "cache-control": "no-store" } });
    const out = new NextResponse(r.body, { status: r.status });
    out.headers.set("cache-control", "no-store");
    const ct = r.headers.get("content-type");
    if (ct) out.headers.set("content-type", ct);
    return out;
  } catch {
    return NextResponse.json({ message: "Сервер недоступний" }, { status: 502 });
  }
}
