import Link from "next/link";
import { notFound } from "next/navigation";
import Crt from "@/components/Crt";
import ExhibitActions from "@/components/ExhibitActions";
import ExhibitCard from "@/components/ExhibitCard";
import { getExhibit, hallOf, listPublished, userMarks } from "@/lib/exhibits";
import { getSessionUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const e = await getExhibit(slug).catch(() => null);
  return { title: e ? e.title + " (" + (e.yearLabel ?? e.year) + ")" : "Exhibit", description: e?.tagline };
}

export default async function ExhibitPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ preview?: string }> }) {
  const { slug } = await params;
  const sp = await searchParams;
  const e = await getExhibit(slug);
  if (!e) notFound();
  const user = await getSessionUser();
  const visible = e.status === "published" || user?.isAdmin || (user && e.submittedBy === user.id);
  if (!visible) notFound();
  void sp;
  const marks = await userMarks(user?.id);
  const hall = hallOf(e.hall);
  const all = await listPublished();
  const related = all.filter((x) => x.hall === e.hall && x.id !== e.id).slice(0, 3);
  const idx = all.findIndex((x) => x.id === e.id);
  const prev = idx > 0 ? all[idx - 1] : null;
  const next = idx >= 0 && idx < all.length - 1 ? all[idx + 1] : null;

  return (
    <>
      <section className={"exhibit-hero hall-" + e.hall}>
        <div className="wrap">
          <div className="crumbs"><Link href="/halls">Halls</Link> / <Link href={"/halls/" + hall.id}>Hall {hall.numeral} · {hall.name}</Link></div>
          {e.status !== "published" && <div className="notice">This exhibit is <b>{e.status}</b> and is only visible to you and the curator.</div>}
          <div className="exhibit-grid">
            <div className="exhibit-screen"><Crt visual={e.visual} title={e.title} year={e.year} /><div className="screen-caption">Stylised recreation · {e.yearLabel ?? e.year}</div></div>
            <div className="exhibit-info">
              <div className="exhibit-year">{e.yearLabel ?? e.year}</div>
              <h1>{e.title}</h1>
              <div className="exhibit-meta">{e.category}{e.maker ? " · " + e.maker : ""}</div>
              <p className="exhibit-tagline">{e.tagline}</p>
              {e.status === "published" && <ExhibitActions exhibitId={e.id} slug={e.slug} signedIn={!!user} saved={marks.saved.has(e.id)} voted={marks.voted.has(e.id)} votes={e.votes} />}
            </div>
          </div>
        </div>
      </section>

      <section className="wrap section exhibit-body">
        <div className="exhibit-text">
          <h2>About this exhibit</h2>
          <p>{e.description}</p>
          <h2>Why it mattered</h2>
          <p>{e.significance}</p>
        </div>
        <aside className="exhibit-try">
          <div className="eyebrow">See it again</div>
          <h3>Try it or visit it</h3>
          {e.links.length ? (
            <ul>
              {e.links.map((l) => <li key={l.url}><a href={l.url} target="_blank" rel="noopener noreferrer">{l.label} <span aria-hidden>↗</span></a></li>)}
            </ul>
          ) : <p className="muted">No link yet.</p>}
          <p className="fine muted">Links open external archives and emulators in a new tab.</p>
        </aside>
      </section>

      {related.length > 0 && (
        <section className="wrap section">
          <div className="section-head"><div><div className="eyebrow">In the same hall</div><h2>Nearby exhibits</h2></div></div>
          <div className="card-grid">{related.map((x) => <ExhibitCard key={x.id} e={x} saved={marks.saved.has(x.id)} voted={marks.voted.has(x.id)} signedIn={!!user} />)}</div>
        </section>
      )}
      <div className="wrap hall-pager" style={{ paddingBottom: 60 }}>
        {prev ? <Link href={"/exhibit/" + prev.slug} className="btn">← {prev.title}</Link> : <span />}
        {next ? <Link href={"/exhibit/" + next.slug} className="btn">Next: {next.title} →</Link> : <span />}
      </div>
    </>
  );
}

