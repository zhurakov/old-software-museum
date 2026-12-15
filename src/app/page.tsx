import Link from "next/link";
import Crt from "@/components/Crt";
import ExhibitCard from "@/components/ExhibitCard";
import { HALLS } from "@/lib/seed";
import { listPublished, userMarks } from "@/lib/exhibits";
import { getSessionUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [all, user] = await Promise.all([listPublished(), getSessionUser()]);
  const marks = await userMarks(user?.id);
  const bySlug = (s: string) => all.find((e) => e.slug === s);
  const popular = [...all].sort((a, b) => b.votes - a.votes || a.year - b.year).slice(0, 3);
  const heroA = bySlug("windows-95"), heroB = bySlug("winamp"), heroC = bySlug("mac-system-1");
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <div className="eyebrow">A walk through digital history</div>
            <h1>The Museum of <em>Old Software</em> &amp; Websites</h1>
            <p className="lead">Step into five halls, from green-screen computers to the first social networks. Meet the programs and pages that shaped how we lived online, read why they mattered, and open them again in your browser.</p>
            <div className="hero-cta">
              <Link href="/halls/dawn" className="btn primary">Begin the tour →</Link>
              <Link href="/halls" className="btn">See the floor plan</Link>
            </div>
            <div className="hero-stats">
              <div><b>{all.length}</b>exhibits</div>
              <div><b>{HALLS.length}</b>halls</div>
              <div><b>1971–2005</b>years covered</div>
            </div>
          </div>
          <div className="hero-screens">
            {heroC && <div className="crt-holder s3"><Crt visual={heroC.visual} title={heroC.title} year={heroC.year} /></div>}
            {heroA && <div className="crt-holder s1"><Crt visual={heroA.visual} title={heroA.title} year={heroA.year} /></div>}
            {heroB && <div className="crt-holder s2"><Crt visual={heroB.visual} title={heroB.title} year={heroB.year} /></div>}
          </div>
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <div><div className="eyebrow">Floor plan</div><h2>Five halls, three decades</h2></div>
          <Link href="/timeline" className="btn">Timeline view</Link>
        </div>
        <div className="hall-grid">
          {HALLS.map((h) => {
            const items = all.filter((e) => e.hall === h.id);
            const cover = items[Math.min(items.length - 1, Math.floor(items.length / 2))];
            return (
              <Link key={h.id} href={"/halls/" + h.id} className={"hall-door hall-" + h.id}>
                <div className="hall-door-screen">{cover && <Crt visual={cover.visual} title={cover.title} year={cover.year} />}</div>
                <div className="hall-door-label">
                  <div className="hall-num">Hall {h.numeral}</div>
                  <h3>{h.name}</h3>
                  <div className="hall-years">{h.years} · {items.length} exhibits</div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head"><div><div className="eyebrow">Visitors&apos; favourites</div><h2>Most applauded exhibits</h2></div></div>
        <div className="card-grid">
          {popular.map((e) => <ExhibitCard key={e.id} e={e} saved={marks.saved.has(e.id)} voted={marks.voted.has(e.id)} signedIn={!!user} />)}
        </div>
      </section>

      <section className="wrap section">
        <div className="callout">
          <div>
            <div className="eyebrow">Help preserve them</div>
            <h2>Remember something we missed?</h2>
            <p className="muted">Sign in to save favourites to your own collection, applaud exhibits, and suggest software or websites that deserve a place in the museum. Suggestions are reviewed by a curator before they appear.</p>
          </div>
          <div className="hero-cta"><Link href="/submit" className="btn primary">Donate an exhibit</Link></div>
        </div>
      </section>
    </>
  );
}

