import { readFileSync } from 'fs';
const url = 'https://old-software-museum-db.zhurakov.workers.dev';
const secret = readFileSync('/workspace/old-software-museum/db-worker/.secret','utf8').trim();
export async function q(sql, params = []) {
  const r = await fetch(url, { method: 'POST', headers: { authorization: 'Bearer ' + secret, 'content-type': 'application/json' }, body: JSON.stringify({ sql, params }) });
  const j = await r.json(); if (!r.ok) throw new Error(j.error);
  return j;
}
export async function batch(stmts) {
  const r = await fetch(url, { method: 'POST', headers: { authorization: 'Bearer ' + secret, 'content-type': 'application/json' }, body: JSON.stringify({ batch: stmts }) });
  const j = await r.json(); if (!r.ok) throw new Error(j.error);
  return j.results;
}
if (process.argv[2] === 'schema') {
  const sql = readFileSync(new URL('./schema.sql', import.meta.url), 'utf8');
  const stmts = sql.split(';').map(s => s.trim()).filter(Boolean).map(s => ({ sql: s }));
  await batch(stmts);
  console.log((await q("SELECT name FROM sqlite_master WHERE type='table'")).rows.map(r => r.name).join(', '));
}
