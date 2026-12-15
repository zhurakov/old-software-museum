import Link from "next/link";
export default function NotFound() {
  return (
    <div className="wrap section narrow" style={{ textAlign: "center" }}>
      <div className="eyebrow">404</div>
      <h1 className="page-title">This room is closed</h1>
      <p className="muted">The page you are looking for is not on display.</p>
      <Link href="/halls" className="btn primary">Back to the halls</Link>
    </div>
  );
}

