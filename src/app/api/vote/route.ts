import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "signin" }, { status: 401 });
  const { exhibitId } = await req.json().catch(() => ({}));
  if (typeof exhibitId !== "string") return NextResponse.json({ error: "bad request" }, { status: 400 });
  const ex = await query("SELECT id FROM exhibits WHERE id = ? AND status = 'published'", [exhibitId]);
  if (!ex.rows.length) return NextResponse.json({ error: "not found" }, { status: 404 });
  const existing = await query("SELECT 1 FROM votes WHERE user_id = ? AND exhibit_id = ?", [user.id, exhibitId]);
  let voted: boolean;
  if (existing.rows.length) {
    await query("DELETE FROM votes WHERE user_id = ? AND exhibit_id = ?", [user.id, exhibitId]);
    voted = false;
  } else {
    await query("INSERT INTO votes (user_id, exhibit_id) VALUES (?, ?) ON CONFLICT DO NOTHING", [user.id, exhibitId]);
    voted = true;
  }
  const c = await query<{ n: number }>("SELECT COUNT(*) AS n FROM votes WHERE exhibit_id = ?", [exhibitId]);
  return NextResponse.json({ voted, votes: Number(c.rows[0].n) });
}

