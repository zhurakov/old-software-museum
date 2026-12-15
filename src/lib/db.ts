import "server-only";

type Row = Record<string, unknown>;
export interface QueryResult<T = Row> { rows: T[]; meta: { changes: number } }

function endpoint() {
  const url = process.env.MUSEUM_DB_URL;
  const secret = process.env.MUSEUM_DB_SECRET;
  if (!url || !secret) throw new Error("Database is not configured");
  return { url, secret };
}

async function call(body: unknown) {
  const { url, secret } = endpoint();
  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json", authorization: "Bearer " + secret },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error("Database error: " + (json.error ?? res.status));
  return json;
}

export async function query<T = Row>(sql: string, params: unknown[] = []): Promise<QueryResult<T>> {
  return call({ sql, params });
}

export async function batch(stmts: { sql: string; params?: unknown[] }[]): Promise<QueryResult[]> {
  const json = await call({ batch: stmts });
  return json.results;
}

export function dbConfigured() {
  return Boolean(process.env.MUSEUM_DB_URL && process.env.MUSEUM_DB_SECRET);
}
