import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import { createSession, newId, safeNext, sha256 } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? url.origin;
  const token = url.searchParams.get("token") ?? "";
  if (!token || token.length > 100) return NextResponse.redirect(base + "/signin?error=link");
  const hash = sha256(token);
  const r = await query<{ email: string; next: string | null; expires_at: number; used_at: number | null }>(
    "SELECT email, next, expires_at, used_at FROM login_tokens WHERE token_hash = ?", [hash]);
  const row = r.rows[0];
  if (!row || row.used_at || Number(row.expires_at) < Date.now()) return NextResponse.redirect(base + "/signin?error=link");
  const used = await query("UPDATE login_tokens SET used_at = ? WHERE token_hash = ? AND used_at IS NULL", [Date.now(), hash]);
  if (!used.meta.changes) return NextResponse.redirect(base + "/signin?error=link");

  await query("INSERT INTO users (id, email) VALUES (?, ?) ON CONFLICT(email) DO NOTHING", [newId(), row.email]);
  const u = await query<{ id: string }>("SELECT id FROM users WHERE email = ?", [row.email]);
  await createSession(u.rows[0].id);
  return NextResponse.redirect(base + safeNext(row.next ?? "/collection"));
}

