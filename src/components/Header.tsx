import Link from "next/link";
import { getSessionUser } from "@/lib/auth";

export default async function Header() {
  const user = await getSessionUser();
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="brand">
          <span className="brand-mark">M</span>
          <span className="brand-name">Museum of Old Software<small>and websites · est. 2026</small></span>
        </Link>
        <nav className="nav">
          <Link href="/halls" className="hide-sm">Halls</Link>
          <Link href="/timeline" className="hide-sm">Timeline</Link>
          <Link href="/submit" className="hide-sm">Donate an exhibit</Link>
          {user ? (
            <>
              <Link href="/collection" className="pill">My collection</Link>
              {user.isAdmin && <Link href="/curator">Curator</Link>}
              <form action="/api/auth/signout" method="post"><button type="submit" title={user.email}>Sign out</button></form>
            </>
          ) : (
            <Link href="/signin" className="pill">Sign in</Link>
          )}
        </nav>
      </div>
    </header>
  );
}

