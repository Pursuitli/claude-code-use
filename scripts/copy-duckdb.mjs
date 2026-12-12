// Copies the DuckDB-WASM runtime out of node_modules into public/ so the SQL
// playground is served from this site (no CDN needed). Run by predev/prebuild.
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'node_modules/@duckdb/duckdb-wasm/dist');
const dst = join(root, 'public/gcp/duckdb');
mkdirSync(dst, { recursive: true });
for (const f of ['duckdb-eh.wasm', 'duckdb-browser-eh.worker.js', 'duckdb-mvp.wasm', 'duckdb-browser-mvp.worker.js']) {
  if (!existsSync(join(src, f))) { console.warn(`[copy-duckdb] missing ${f}`); continue; }
  copyFileSync(join(src, f), join(dst, f));
}
console.log('[copy-duckdb] runtime copied to public/gcp/duckdb');
