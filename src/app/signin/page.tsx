import Link from "next/link";
import { redirect } from "next/navigation";
import { getSessionUser, safeNext } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const metadata = { title: "Sign in" };

const ERRORS: Record<string, string> = {
  email: "Please enter a valid email address.",
  rate: "Too many sign-in emails requested. Please wait a few minutes and try again.",
  mail: "We could not send the email right now. Please try again later.",
  link: "This sign-in link is invalid, already used, or expired. Please request a new one.",
};

export default async function SignIn({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const user = await getSessionUser();
  const next = safeNext(sp.next);
  if (user) redirect(next);
  return (
    <div className="wrap section narrow">
      <div className="auth-card">
        <div className="eyebrow">Visitor pass</div>
        <h1 className="page-title">Sign in</h1>
        {sp.sent ? (
          <div className="notice ok">
            <b>Check your inbox.</b> We sent you a sign-in link. It works once and expires in 20 minutes.
            <div className="muted" style={{ marginTop: 8 }}>No email? Look in the spam folder, or <Link href={"/signin?next=" + encodeURIComponent(next)}>request another link</Link>.</div>
          </div>
        ) : (
          <>
            <p className="muted">Enter your email and we&apos;ll send you a one-time sign-in link. No password needed. An account lets you save exhibits to your collection, applaud favourites and suggest new exhibits.</p>
            {sp.error && <div className="notice">{ERRORS[sp.error] ?? "Something went wrong."}</div>}
            <form action="/api/auth/request" method="post" className="form">
              <input type="hidden" name="next" value={next} />
              <label>Email address<input type="email" name="email" required autoComplete="email" placeholder="you@example.com" /></label>
              <button className="btn primary" type="submit">Email me a sign-in link</button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

