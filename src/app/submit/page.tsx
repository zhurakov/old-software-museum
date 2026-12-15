import Link from "next/link";
import { getSessionUser } from "@/lib/auth";
import { HALLS } from "@/lib/seed";
import { submitExhibit } from "@/lib/submit";

export const dynamic = "force-dynamic";
export const metadata = { title: "Donate an exhibit" };

export default async function Submit({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const user = await getSessionUser();
  return (
    <div className="wrap section narrow">
      <div className="eyebrow">Acquisitions</div>
      <h1 className="page-title">Donate an exhibit</h1>
      <p className="lead muted">Suggest a piece of software, an operating system or a website from before 2010. A curator reviews every suggestion before it goes on display.</p>
      {sp.sent && <div className="notice ok"><b>Thank you!</b> Your suggestion was received and is awaiting review. You can follow its status in <Link href="/collection">My collection</Link>.</div>}
      {sp.error && <div className="notice">{sp.error}</div>}
      {!user ? (
        <div className="callout"><div><h2>Sign in to suggest an exhibit</h2><p className="muted">It takes a moment: we email you a sign-in link.</p></div><Link href="/signin?next=/submit" className="btn primary">Sign in</Link></div>
      ) : !sp.sent && (
        <form action={submitExhibit} className="form panel">
          <div className="form-row">
            <label>Name *<input name="title" required maxLength={80} placeholder="e.g. Norton Commander" /></label>
            <label>Year *<input name="year" type="number" required min={1950} max={2010} placeholder="1986" /></label>
          </div>
          <div className="form-row">
            <label>Hall *<select name="hall" required defaultValue="nineties">{HALLS.map((h) => <option key={h.id} value={h.id}>Hall {h.numeral} · {h.name} ({h.years})</option>)}</select></label>
            <label>Type<select name="category" defaultValue="Software">{["Software", "Operating system", "Website", "Browser", "Game", "Computer", "Other"].map((c) => <option key={c}>{c}</option>)}</select></label>
          </div>
          <label>Made by<input name="maker" maxLength={80} placeholder="Company or author" /></label>
          <label>Tagline *<input name="tagline" required maxLength={160} placeholder="One line that captures it" /></label>
          <label>Description *<textarea name="description" required minLength={20} maxLength={1500} rows={4} placeholder="What was it, and what was it like to use?" /></label>
          <label>Why it mattered<textarea name="significance" maxLength={1000} rows={3} /></label>
          <label>Link to try it or see it<input name="link" type="url" placeholder="https://web.archive.org/..." /></label>
          <button className="btn primary" type="submit">Send for review</button>
        </form>
      )}
    </div>
  );
}

