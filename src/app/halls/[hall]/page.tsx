import Link from "next/link";
import { notFound } from "next/navigation";
import ExhibitCard from "@/components/ExhibitCard";
import { HALLS } from "@/lib/seed";
import { listPublished, userMarks } from "@/lib/exhibits";
import { getSessionUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ hall: string }> }) {
  const { hall } = await params;
  const h = HALLS.find((x) => x.id === hall);
  return { title: h ? "Hall " + h.numeral + " · " + h.name : "Hall" };
}

export default async function HallPage({ params }: { params: Promise<{ hall: string }> }) {
  const { hall } = await params;
  const idx = HALLS.findIndex((x) => x.id === hall);
  if (idx < 0) notFound();
  const h = HALLS[idx];
  const [all, user] = await Promise.all([listPublished(), getSessionUser()]);
  const marks = await userMarks(user?.id);
  const items = all.filter((e) => e.hall === h.id);
  const prev = HALLS[idx - 1], next = HALLS[idx + 1];
  return (
    <>
      <section className={"hall-hero hall-" + h.id}>
        <div className="wrap">
          <div className="hall-nav-top">
            {HALLS.map((x) => <Link key={x.id} href={"/halls/" + x.id} className={x.id === h.id ? "on" : ""}><span>{x.numeral}</span>{x.years}</Link>)}
          </div>
          <div className="hall-num">Hall {h.numeral}</div>
          <h1 className="page-title">{h.name}</h1>
          <div className="hall-years big">{h.years}</div>
          <p className="lead">{h.blurb}</p>
        </div>
      </section>
      <section className="wrap section">
        <div className="card-grid">
          {items.map((e) => <ExhibitCard key={e.id} e={e} saved={marks.saved.has(e.id)} voted={marks.voted.has(e.id)} signedIn={!!user} />)}
        </div>
        <div className="hall-pager">
          {prev ? <Link href={"/halls/" + prev.id} className="btn">← Hall {prev.numeral}: {prev.name}</Link> : <span />}
          {next ? <Link href={"/halls/" + next.id} className="btn primary">Hall {next.numeral}: {next.name} →</Link> : <Link href="/timeline" className="btn primary">See the full timeline →</Link>}
        </div>
      </section>
    </>
  );
}

