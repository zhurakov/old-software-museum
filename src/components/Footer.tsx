import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div>
          <div className="brand-name" style={{ fontSize: 17 }}>Museum of Old Software &amp; Websites</div>
          <p className="muted" style={{ maxWidth: 520, fontSize: 14 }}>
            We preserve books, paintings and films, but entire generations of software are quietly disappearing.
            This museum keeps their memory walkable: every exhibit links to an archive, an emulator or a preserved page where you can see it again.
          </p>
        </div>
        <div className="foot-links">
          <Link href="/halls">Halls</Link>
          <Link href="/timeline">Timeline</Link>
          <Link href="/submit">Donate an exhibit</Link>
          <Link href="/about">About &amp; credits</Link>
        </div>
      </div>
      <div className="wrap foot-note muted">
        Screens are stylised recreations drawn for this museum, not original screenshots. All product names and trademarks belong to their owners.
        External links lead to the Internet Archive, the Wayback Machine and independent browser emulators.
      </div>
    </footer>
  );
}

