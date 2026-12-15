import Link from "next/link";
import Crt from "@/components/Crt";
import { HALLS } from "@/lib/seed";
import { listPublished } from "@/lib/exhibits";

export const dynamic = "force-dynamic";
export const metadata = { title: "Timeline" };

export default async function Timeline() {
  const all = await listPublished();
  return (
    <div className="wrap section">
      <div className="eyebrow">Chronology</div>
      <h1 className="page-title">Timeline</h1>
      <p className="lead muted">Every exhibit in the order it appeared.</p>
      <div className="timeline">
        {all.map((e, i) => {
          const h = HALLS.find((x) => x.id === e.hall);
          return (
            <Link key={e.id} href={"/exhibit/" + e.slug} className={"tl-item " + (i % 2 ? "right" : "left") + " hall-" + e.hall}>
              <div className="tl-dot" />
              <div className="tl-card">
                <div className="tl-screen"><Crt visual={e.visual} title={e.title} year={e.year} /></div>
                <div>
                  <div className="plaque-year">{e.yearLabel ?? e.year}</div>
                  <h3>{e.title}</h3>
                  <p className="muted">{e.tagline}</p>
                  <div className="plaque-meta">Hall {h?.numeral} · {e.category}</div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

