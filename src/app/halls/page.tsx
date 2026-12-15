import Link from "next/link";
import Crt from "@/components/Crt";
import { HALLS } from "@/lib/seed";
import { listPublished } from "@/lib/exhibits";

export const dynamic = "force-dynamic";
export const metadata = { title: "Halls" };

export default async function Halls() {
  const all = await listPublished();
  return (
    <div className="wrap section">
      <div className="eyebrow">Floor plan</div>
      <h1 className="page-title">The halls</h1>
      <p className="lead muted">Walk in order, or start wherever your memories are.</p>
      <div className="hall-list">
        {HALLS.map((h, i) => {
          const items = all.filter((e) => e.hall === h.id);
          return (
            <Link key={h.id} href={"/halls/" + h.id} className={"hall-row hall-" + h.id}>
              <div className="hall-row-num">{h.numeral}</div>
              <div className="hall-row-screens">
                {items.slice(0, 3).map((e, j) => <div key={e.id} className={"mini m" + j}><Crt visual={e.visual} title={e.title} year={e.year} /></div>)}
              </div>
              <div className="hall-row-text">
                <div className="hall-years">{h.years}</div>
                <h2>{h.name}</h2>
                <p className="muted">{h.blurb}</p>
                <div className="hall-years">{items.length} exhibits · Enter hall {i < HALLS.length - 1 ? "→" : ""}</div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

