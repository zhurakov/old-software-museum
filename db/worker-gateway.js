
const CORS = {};
export default {
  async fetch(req, env) {
    if (req.method !== "POST") return new Response("method", { status: 405 });
    const auth = req.headers.get("authorization") || "";
    if (!env.DB_SECRET || auth !== "Bearer " + env.DB_SECRET) return new Response("unauthorized", { status: 401 });
    let body;
    try { body = await req.json(); } catch { return new Response("bad json", { status: 400 }); }
    const stmts = Array.isArray(body.batch) ? body.batch : [{ sql: body.sql, params: body.params }];
    for (const s of stmts) {
      if (!s || typeof s.sql !== "string") return new Response("bad statement", { status: 400 });
    }
    try {
      const prepared = stmts.map((s) => env.DB.prepare(s.sql).bind(...(s.params || [])));
      const results = await env.DB.batch(prepared);
      const out = results.map((r) => ({ rows: r.results, meta: { changes: r.meta?.changes ?? 0 } }));
      return Response.json(Array.isArray(body.batch) ? { results: out } : out[0]);
    } catch (e) {
      return Response.json({ error: String(e && e.message || e) }, { status: 400 });
    }
  },
};
