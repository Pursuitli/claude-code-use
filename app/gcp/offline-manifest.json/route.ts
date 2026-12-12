import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { MODULES } from '@/lib/gcp/curriculum';

// Everything the portal needs to run without a network: its pages, the built
// JS and CSS, the fonts and the SQL engine. Prerendered at build time, when
// .next/static already holds the compiled chunks.
export const dynamic = 'force-static';

function walk(dir: string, base: string): { url: string; bytes: number }[] {
  let out: { url: string; bytes: number }[] = [];
  let names: string[] = [];
  try { names = readdirSync(dir); } catch { return out; }
  for (const n of names) {
    const p = join(dir, n); const st = statSync(p);
    if (st.isDirectory()) out = out.concat(walk(p, `${base}/${n}`));
    else if (!n.endsWith('.map')) out.push({ url: `${base}/${n}`, bytes: st.size });
  }
  return out;
}

export function GET() {
  const root = process.cwd();
  let build = 'dev';
  try { build = readFileSync(join(root, '.next/BUILD_ID'), 'utf8').trim(); } catch { /* dev */ }
  const pages = ['/gcp/', '/gcp/glossary/', '/gcp/flashcards/', '/gcp/bookmarks/',
    ...MODULES.flatMap((m) => [`/gcp/${m.id}/`, ...m.chapters.map((c) => `/gcp/${m.id}/${c.slug}/`)])];
  const assets = [
    ...walk(join(root, '.next/static'), '/_next/static'),
    ...walk(join(root, 'public/fonts'), '/fonts'),
  ];
  const engine = walk(join(root, 'public/gcp/duckdb'), '/gcp/duckdb').filter((f) => f.url.includes('-eh.'));
  return Response.json({ build, pages, data: ['/gcp/search-index.json/'], assets, engine });
}
