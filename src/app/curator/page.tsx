import Link from "next/link";
import { notFound } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { pendingExhibits } from "@/lib/exhibits";
import { moderate } from "@/lib/moderate";
import { query } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata = { title: "Curator" };

export default async function Curator() {
  const user = await getSessionUser();
  if (!user?.isAdmin) notFound();
  const pending = await pendingExhibits();
  const stats = await query<{ users: number; saves: number; votes: number }>("SELECT (SELECT COUNT(*) FROM users) AS users, (SELECT COUNT(*) FROM saves) AS saves, (SELECT COUNT(*) FROM votes) AS votes");
  const s = stats.rows[0];
  return (
    <div className="wrap section">
      <div className="eyebrow">Curator&apos;s office</div>
      <h1 className="page-title">Review suggestions</h1>
      <p className="muted">{Number(s.users)} visitors signed in · {Number(s.saves)} saves · {Number(s.votes)} votes</p>
      {pending.length === 0 ? <p>Nothing is waiting for review.</p> : pending.map((e) => (
        <div key={e.id} className="panel review">
          <div>
            <div className="plaque-year">{e.year} · {e.hall} · {e.category}</div>
            <h3><Link href={"/exhibit/" + e.slug}>{e.title}</Link></h3>
            <p><i>{e.tagline}</i></p>
            <p>{e.description}</p>
            <p className="muted">{e.significance}</p>
            {e.links.map((l) => <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer">{l.url}</a>)}
          </div>
          <form action={moderate} className="review-actions">
            <input type="hidden" name="id" value={e.id} />
            <button className="btn primary" name="action" value="approve">Approve</button>
            <button className="btn" name="action" value="reject">Reject</button>
          </form>
        </div>
      ))}
    </div>
  );
}

