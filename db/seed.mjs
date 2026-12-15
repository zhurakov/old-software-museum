import { EXHIBITS } from '../src/lib/seed.ts';
import { batch, q } from './apply.mjs';
const stmts = EXHIBITS.map(e => ({
  sql: "INSERT INTO exhibits (id, slug, title, year, year_label, hall, category, maker, tagline, description, significance, links, visual, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'published') ON CONFLICT(slug) DO UPDATE SET title=excluded.title, year=excluded.year, year_label=excluded.year_label, hall=excluded.hall, category=excluded.category, maker=excluded.maker, tagline=excluded.tagline, description=excluded.description, significance=excluded.significance, links=excluded.links, visual=excluded.visual",
  params: ['seed-' + e.slug, e.slug, e.title, e.year, e.yearLabel ?? null, e.hall, e.category, e.maker, e.tagline, e.description, e.significance, JSON.stringify(e.links), e.visual],
}));
await batch(stmts);
console.log((await q("SELECT hall, COUNT(*) n FROM exhibits GROUP BY hall")).rows);
console.log('total', (await q("SELECT COUNT(*) n FROM exhibits")).rows[0].n);
const visuals = new Set(['win95','win98','winxp','win3','win1','mac1','macpaint','macos9','hypercard','amiga','dos','apple2','c64','linux','wordstar','sheet','tetris','oregon','prince','simcity','doom','netscape','mosaic','ie','firefox','google','yahoo','yandex','altavista','cern','amazon','geocities','spacejam','hotmail','wikipedia','myspace','facebook','youtube','neopets','winamp','icq','aim','msn','napster','limewire','realplayer','mirc','flash','paint','photoshop','itunes']);
console.log('no visual:', EXHIBITS.filter(e => !visuals.has(e.visual)).map(e => e.slug + ':' + e.visual));
