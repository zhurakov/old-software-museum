import "server-only";
import { query } from "./db";
import { HALLS, type HallId, type TryLink } from "./seed";

export interface Exhibit {
  id: string;
  slug: string;
  title: string;
  year: number;
  yearLabel: string | null;
  hall: HallId;
  category: string;
  maker: string | null;
  tagline: string;
  description: string;
  significance: string;
  links: TryLink[];
  visual: string;
  status: string;
  submittedBy: string | null;
  createdAt: string;
  votes: number;
  saves: number;
}

type Row = Record<string, unknown>;

const SELECT = `SELECT e.*,
  (SELECT COUNT(*) FROM votes v WHERE v.exhibit_id = e.id) AS votes,
  (SELECT COUNT(*) FROM saves s WHERE s.exhibit_id = e.id) AS saves
  FROM exhibits e`;

function map(r: Row): Exhibit {
  let links: TryLink[] = [];
  try { links = JSON.parse(String(r.links ?? "[]")); } catch { links = []; }
  return {
    id: String(r.id),
    slug: String(r.slug),
    title: String(r.title),
    year: Number(r.year),
    yearLabel: r.year_label ? String(r.year_label) : null,
    hall: String(r.hall) as HallId,
    category: String(r.category),
    maker: r.maker ? String(r.maker) : null,
    tagline: String(r.tagline),
    description: String(r.description),
    significance: String(r.significance),
    links,
    visual: String(r.visual ?? "generic"),
    status: String(r.status),
    submittedBy: r.submitted_by ? String(r.submitted_by) : null,
    createdAt: String(r.created_at),
    votes: Number(r.votes ?? 0),
    saves: Number(r.saves ?? 0),
  };
}

export async function listPublished(): Promise<Exhibit[]> {
  const r = await query(SELECT + " WHERE e.status = 'published' ORDER BY e.year, e.title");
  return r.rows.map(map);
}

export async function getExhibit(slug: string): Promise<Exhibit | null> {
  const r = await query(SELECT + " WHERE e.slug = ?", [slug]);
  return r.rows[0] ? map(r.rows[0]) : null;
}

export async function userMarks(userId: string | undefined) {
  if (!userId) return { saved: new Set<string>(), voted: new Set<string>() };
  const [s, v] = await Promise.all([
    query<{ exhibit_id: string }>("SELECT exhibit_id FROM saves WHERE user_id = ?", [userId]),
    query<{ exhibit_id: string }>("SELECT exhibit_id FROM votes WHERE user_id = ?", [userId]),
  ]);
  return { saved: new Set(s.rows.map((x) => x.exhibit_id)), voted: new Set(v.rows.map((x) => x.exhibit_id)) };
}

export async function collectionOf(userId: string) {
  const r = await query(SELECT + " JOIN saves sv ON sv.exhibit_id = e.id WHERE sv.user_id = ? AND e.status = 'published' ORDER BY sv.created_at DESC", [userId]);
  return r.rows.map(map);
}

export async function submissionsOf(userId: string) {
  const r = await query(SELECT + " WHERE e.submitted_by = ? ORDER BY e.created_at DESC", [userId]);
  return r.rows.map(map);
}

export async function pendingExhibits() {
  const r = await query(SELECT + " WHERE e.status = 'pending' ORDER BY e.created_at ASC");
  return r.rows.map(map);
}

export function hallOf(id: string) {
  return HALLS.find((h) => h.id === id) ?? HALLS[0];
}
