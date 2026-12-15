import Link from "next/link";
import Crt from "./Crt";
import type { Exhibit } from "@/lib/exhibits";

export default function ExhibitCard({ e, saved, voted, signedIn }: { e: Exhibit; saved: boolean; voted: boolean; signedIn: boolean }) {
  void saved; void voted; void signedIn;
  return (
    <article className="exhibit-card">
      <Link href={"/exhibit/" + e.slug} className="card-screen" aria-label={e.title}>
        <Crt visual={e.visual} title={e.title} year={e.year} />
      </Link>
      <div className="plaque">
        <div className="plaque-year">{e.yearLabel ?? e.year}</div>
        <h3><Link href={"/exhibit/" + e.slug}>{e.title}</Link></h3>
        <div className="plaque-meta">{e.category}{e.maker ? " · " + e.maker : ""}</div>
        <p>{e.tagline}</p>
        <div className="plaque-foot">
          <span title="Upvotes">▲ {e.votes}</span>
          <span title="Saved to collections">★ {e.saves}</span>
          <Link href={"/exhibit/" + e.slug} className="more">View exhibit →</Link>
        </div>
      </div>
    </article>
  );
}

