import Link from "next/link";
import { redirect } from "next/navigation";
import ExhibitCard from "@/components/ExhibitCard";
import { getSessionUser } from "@/lib/auth";
import { collectionOf, submissionsOf, userMarks } from "@/lib/exhibits";

export const dynamic = "force-dynamic";
export const metadata = { title: "My collection" };

export default async function Collection() {
  const user = await getSessionUser();
  if (!user) redirect("/signin?next=/collection");
  const [items, subs, marks] = await Promise.all([collectionOf(user.id), submissionsOf(user.id), userMarks(user.id)]);
  return (
    <div className="wrap section">
      <div className="eyebrow">Signed in as {user.email}</div>
      <h1 className="page-title">My collection</h1>
      {items.length === 0 ? (
        <div className="callout"><div><h2>Your collection is empty</h2><p className="muted">Open any exhibit and press ☆ Save to keep it here.</p></div><Link href="/halls" className="btn primary">Browse the halls</Link></div>
      ) : (
        <div className="card-grid">{items.map((e) => <ExhibitCard key={e.id} e={e} saved voted={marks.voted.has(e.id)} signedIn />)}</div>
      )}

      <div className="section-head" style={{ marginTop: 60 }}><div><div className="eyebrow">Your suggestions</div><h2>Exhibits you donated</h2></div><Link href="/submit" className="btn">Donate an exhibit</Link></div>
      {subs.length === 0 ? <p className="muted">You haven&apos;t suggested any exhibits yet.</p> : (
        <table className="table">
          <thead><tr><th>Exhibit</th><th>Year</th><th>Status</th></tr></thead>
          <tbody>{subs.map((s) => <tr key={s.id}><td><Link href={"/exhibit/" + s.slug}>{s.title}</Link></td><td>{s.year}</td><td><span className={"status " + s.status}>{s.status === "pending" ? "Awaiting review" : s.status === "published" ? "On display" : "Not accepted"}</span></td></tr>)}</tbody>
        </table>
      )}
    </div>
  );
}

