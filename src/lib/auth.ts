import "server-only";
import { createHash, randomBytes, randomUUID } from "node:crypto";
import { cookies } from "next/headers";
import { query } from "./db";

export const SESSION_COOKIE = "museum_session";
const SESSION_DAYS = 30;
export const LOGIN_TTL_MIN = 20;

export function sha256(s: string) {
  return createHash("sha256").update(s).digest("hex");
}
export function newToken() {
  return randomBytes(32).toString("base64url");
}
export function newId() {
  return randomUUID();
}

export interface SessionUser { id: string; email: string; isAdmin: boolean }

export function adminEmails(): string[] {
  return (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  try {
    const r = await query<{ id: string; email: string }>(
      "SELECT u.id, u.email FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ? AND s.expires_at > ?",
      [sha256(token), Date.now()],
    );
    const u = r.rows[0];
    if (!u) return null;
    return { id: u.id, email: u.email, isAdmin: adminEmails().includes(u.email.toLowerCase()) };
  } catch {
    return null;
  }
}

export async function createSession(userId: string) {
  const token = newToken();
  const expires = Date.now() + SESSION_DAYS * 86400_000;
  await query("INSERT INTO sessions (token_hash, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)", [
    sha256(token), userId, expires, Date.now(),
  ]);
  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: new Date(expires),
  });
}

export async function destroySession() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (token) await query("DELETE FROM sessions WHERE token_hash = ?", [sha256(token)]).catch(() => {});
  store.delete(SESSION_COOKIE);
}

export function normalizeEmail(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const e = raw.trim().toLowerCase();
  if (e.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) return null;
  return e;
}

export function safeNext(raw: unknown): string {
  if (typeof raw !== "string") return "/collection";
  if (!raw.startsWith("/") || raw.startsWith("//") || raw.includes("\\")) return "/collection";
  return raw;
}

/** Simple fixed-window rate limit stored in the database. Returns true if allowed. */
export async function rateLimit(key: string, max: number, windowMs: number) {
  const now = Date.now();
  const r = await query<{ count: number; window_start: number }>("SELECT count, window_start FROM rate_limits WHERE key = ?", [key]);
  const row = r.rows[0];
  if (!row || now - row.window_start > windowMs) {
    await query(
      "INSERT INTO rate_limits (key, count, window_start) VALUES (?, 1, ?) ON CONFLICT(key) DO UPDATE SET count = 1, window_start = excluded.window_start",
      [key, now],
    );
    return true;
  }
  if (row.count >= max) return false;
  await query("UPDATE rate_limits SET count = count + 1 WHERE key = ?", [key]);
  return true;
}
