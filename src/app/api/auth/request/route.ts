import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import { LOGIN_TTL_MIN, newToken, normalizeEmail, rateLimit, safeNext, sha256 } from "@/lib/auth";

export async function POST(req: Request) {
  const form = await req.formData().catch(() => null);
  const email = normalizeEmail(form?.get("email"));
  const next = safeNext(form?.get("next"));
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? new URL(req.url).origin;
  if (!email) return NextResponse.redirect(base + "/signin?error=email&next=" + encodeURIComponent(next), 303);

  const ip = (req.headers.get("x-forwarded-for") ?? "local").split(",")[0].trim();
  const okEmail = await rateLimit("login:email:" + sha256(email), 5, 15 * 60_000);
  const okIp = await rateLimit("login:ip:" + sha256(ip), 20, 15 * 60_000);
  if (!okEmail || !okIp) return NextResponse.redirect(base + "/signin?error=rate&next=" + encodeURIComponent(next), 303);

  const token = newToken();
  await query("INSERT INTO login_tokens (token_hash, email, next, expires_at, created_at) VALUES (?, ?, ?, ?, ?)", [
    sha256(token), email, next, Date.now() + LOGIN_TTL_MIN * 60_000, Date.now(),
  ]);
  const link = base + "/auth/verify?token=" + encodeURIComponent(token);

  const key = process.env.RESEND_API_KEY;
  if (!key) return NextResponse.redirect(base + "/signin?error=mail", 303);
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: "Bearer " + key, "content-type": "application/json" },
    body: JSON.stringify({
      from: "Museum of Old Software <museum@mail.zhurakov.com>",
      to: [email],
      subject: "Your sign-in link for the Museum of Old Software",
      text: "Hello,\n\nClick this link to sign in to the Museum of Old Software & Websites:\n\n" + link + "\n\nThe link works once and expires in " + LOGIN_TTL_MIN + " minutes. If you did not ask for it, you can ignore this email.\n\n— The Museum of Old Software & Websites",
      html: '<div style="font-family:Georgia,serif;background:#0d0b0a;color:#f1e7d3;padding:32px"><div style="max-width:520px;margin:auto;border:1px solid #c9a35b;padding:28px"><div style="font-size:12px;letter-spacing:3px;color:#c9a35b;text-transform:uppercase">Museum of Old Software &amp; Websites</div><h1 style="font-weight:600">Your sign-in link</h1><p>Click the button to sign in. It works once and expires in ' + LOGIN_TTL_MIN + ' minutes.</p><p style="margin:28px 0"><a href="' + link + '" style="background:#d8b56a;color:#1b140a;padding:12px 22px;text-decoration:none;font-family:Arial,sans-serif;font-weight:bold">Sign in to the museum</a></p><p style="font-size:13px;color:#b3a58e">If you did not ask for this email, you can ignore it.</p></div></div>',
    }),
  });
  if (!res.ok) {
    console.error("Resend error", res.status);
    return NextResponse.redirect(base + "/signin?error=mail", 303);
  }
  return NextResponse.redirect(base + "/signin?sent=1", 303);
}

