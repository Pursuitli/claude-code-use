'use client';
import { useCallback, useEffect, useState } from 'react';
import { ALL_TABLES, generate } from './datasets';

/* In-browser SQL engine for the playground: DuckDB-WASM, loaded lazily on
   first use from /gcp/duckdb (copied out of node_modules at build time) with
   jsDelivr as a fallback.

   THIS IS NOT BIGQUERY. It is a local analytical engine running on a few
   thousand synthetic rows. It teaches the SQL; the cost model in cost.ts
   teaches the billing. A light translator accepts the most common BigQuery
   spellings so lesson queries also run unchanged in a real BigQuery project. */

export interface SqlResult { columns: string[]; types: string[]; rows: unknown[][]; rowCount: number; ms: number; truncated: boolean }

const MAX_ROWS = 500;
let conn: Promise<any> | null = null;

async function boot() {
  const duckdb = await import('@duckdb/duckdb-wasm');
  let bundle: any;
  let local = true;
  try {
    const head = await fetch('/gcp/duckdb/duckdb-eh.wasm', { method: 'HEAD' });
    if (!head.ok) throw new Error('local runtime missing');
    bundle = await duckdb.selectBundle({
      mvp: { mainModule: '/gcp/duckdb/duckdb-mvp.wasm', mainWorker: '/gcp/duckdb/duckdb-browser-mvp.worker.js' },
      eh: { mainModule: '/gcp/duckdb/duckdb-eh.wasm', mainWorker: '/gcp/duckdb/duckdb-browser-eh.worker.js' },
    });
    bundle = { ...bundle, mainModule: new URL(bundle.mainModule, location.origin).href, mainWorker: new URL(bundle.mainWorker!, location.origin).href };
  } catch {
    local = false;
    bundle = await duckdb.selectBundle(duckdb.getJsDelivrBundles());
  }
  // Our own copy is loaded directly, so the offline cache can serve the worker and its wasm.
  // A worker must be same-origin, so the CDN fallback is wrapped in a blob.
  const workerUrl = local ? '' : URL.createObjectURL(new Blob([`importScripts("${bundle.mainWorker}");`], { type: 'text/javascript' }));
  const worker = new Worker(local ? bundle.mainWorker : workerUrl);
  const db = new duckdb.AsyncDuckDB(new duckdb.VoidLogger(), worker);
  await db.instantiate(bundle.mainModule, bundle.pthreadWorker);
  if (workerUrl) URL.revokeObjectURL(workerUrl);
  await db.open({ query: { castBigIntToDouble: true, castDecimalToDouble: true } });
  const c = await db.connect();

  const data = generate();
  const schemas = Array.from(new Set(ALL_TABLES.map((t) => t.schema)));
  for (const s of schemas) await c.query(`CREATE SCHEMA IF NOT EXISTS ${s}`);
  for (const t of ALL_TABLES) {
    const key = `${t.schema}.${t.name}`;
    // CSV, not JSON: the CSV reader is built into the engine, while the JSON reader is an
    // extension DuckDB downloads from its own server, which would break offline use.
    const file = `${t.schema}_${t.name}.csv`;
    const names = t.columns.map((col) => col.name);
    const cell = (v: unknown) => (v === null || v === undefined ? '' : `"${String(v).replace(/"/g, '""')}"`);
    const csv = [names.join(','), ...data[key].map((r) => names.map((n) => cell(r[n])).join(','))].join('\n');
    await db.registerFileText(file, csv);
    const cols = t.columns.map((col) => `CAST(${col.name} AS ${col.type}) AS ${col.name}`).join(', ');
    await c.query(`CREATE TABLE ${key} AS SELECT ${cols} FROM read_csv('${file}', header=true, all_varchar=true, nullstr='', quote='"', escape='"', delim=',')`);
  }
  // BigQuery-flavoured helpers
  await c.query(`CREATE MACRO safe_divide(a, b) AS CASE WHEN b = 0 THEN NULL ELSE a / b END`);
  await c.query(`CREATE MACRO countif(x) AS count_if(x)`).catch(() => {});
  return c;
}

function getConn() { if (!conn) conn = boot().catch((e) => { conn = null; throw e; }); return conn; }

const PARTS = 'YEAR|QUARTER|MONTH|WEEK|DAY|HOUR|MINUTE|SECOND';

/** split the argument list starting right after an opening paren; returns args and index after the closing paren */
function readArgs(sql: string, start: number): { args: string[]; end: number } | null {
  const args: string[] = []; let depth = 0; let cur = ''; let q: string | null = null;
  for (let i = start; i < sql.length; i++) {
    const ch = sql[i];
    if (q) { cur += ch; if (ch === q) q = null; continue; }
    if (ch === "'" || ch === '"') { q = ch; cur += ch; continue; }
    if (ch === '(') { depth++; cur += ch; continue; }
    if (ch === ')') { if (depth === 0) { args.push(cur.trim()); return { args, end: i + 1 }; } depth--; cur += ch; continue; }
    if (ch === ',' && depth === 0) { args.push(cur.trim()); cur = ''; continue; }
    cur += ch;
  }
  return null;
}

/** Accept common BigQuery spellings and rewrite them for the local engine. */
export function translate(sql: string): string {
  let s = sql.replace(/`([^`]+)`/g, (_, id: string) => id.split('.').slice(-2).join('.'));
  const fnRe = new RegExp(`\\b(DATE_TRUNC|TIMESTAMP_TRUNC|DATETIME_TRUNC|DATE_DIFF|TIMESTAMP_DIFF|DATE_ADD|DATE_SUB)\\s*\\(`, 'ig');
  for (let guard = 0; guard < 50; guard++) {
    fnRe.lastIndex = 0;
    let changed = false; let m: RegExpExecArray | null;
    while ((m = fnRe.exec(s))) {
      const parsed = readArgs(s, m.index + m[0].length);
      if (!parsed) break;
      const fn = m[1].toUpperCase(); const a = parsed.args;
      let rep: string | null = null;
      const isPart = (x?: string) => !!x && new RegExp(`^(${PARTS})$`, 'i').test(x);
      if (/_TRUNC$/.test(fn) && a.length === 2 && isPart(a[1])) rep = `date_trunc('${a[1].toLowerCase()}', ${a[0]})${fn === 'DATE_TRUNC' ? '::DATE' : ''}`;
      else if (/_DIFF$/.test(fn) && a.length === 3 && isPart(a[2])) rep = `date_diff('${a[2].toLowerCase()}', ${a[1]}, ${a[0]})`;
      else if ((fn === 'DATE_ADD' || fn === 'DATE_SUB') && a.length === 2 && /^INTERVAL\b/i.test(a[1])) rep = `CAST((${a[0]}) ${fn === 'DATE_ADD' ? '+' : '-'} ${a[1]} AS DATE)`;
      if (rep) { s = s.slice(0, m.index) + rep + s.slice(parsed.end); changed = true; break; }
    }
    if (!changed) break;
  }
  return s;
}

function cell(v: unknown, type: string): unknown {
  if (v == null) return null;
  if (/^Date/.test(type)) { const d = v instanceof Date ? v : new Date(Number(v)); return isNaN(+d) ? String(v) : d.toISOString().slice(0, 10); }
  if (/^Timestamp/.test(type)) { const d = v instanceof Date ? v : new Date(Number(v)); return isNaN(+d) ? String(v) : d.toISOString().slice(0, 19).replace('T', ' '); }
  if (typeof v === 'bigint') return Number(v);
  if (typeof v === 'object') { try { return JSON.stringify(v, (_, x) => (typeof x === 'bigint' ? Number(x) : x)); } catch { return String(v); } }
  return v;
}

export async function runSql(sql: string): Promise<SqlResult> {
  const c = await getConn();
  const clean = sql.trim().replace(/;\s*$/, '');
  if (!clean) throw new Error('Empty query');
  if (!/^\s*(--[^\n]*\n\s*)*(with|select|explain|describe|show|summarize|pivot|from)\b/i.test(clean)) throw new Error('The playground is read-only: start with SELECT or WITH.');
  const t0 = performance.now();
  const table = await c.query(translate(clean));
  const ms = performance.now() - t0;
  const fields = table.schema.fields;
  const columns = fields.map((f: any) => f.name);
  const types = fields.map((f: any) => String(f.type));
  const n = table.numRows;
  const take = Math.min(n, MAX_ROWS);
  const vecs = fields.map((_: any, i: number) => table.getChildAt(i));
  const rows: unknown[][] = [];
  for (let r = 0; r < take; r++) rows.push(vecs.map((v: any, i: number) => cell(v.get(r), types[i])));
  return { columns, types, rows, rowCount: n, ms, truncated: n > take };
}

/** Run a query and get objects back (for dashboards and widgets). */
export async function queryObjects<T = Record<string, unknown>>(sql: string): Promise<T[]> {
  const r = await runSql(sql);
  return r.rows.map((row) => Object.fromEntries(r.columns.map((c, i) => [c, row[i]])) as T);
}

/** Boot state for UI: call `start()` (or any query) to load the engine. */
export function useSqlEngine(auto = false) {
  const [state, setState] = useState<'idle' | 'loading' | 'ready' | 'error'>(conn ? 'loading' : 'idle');
  const [error, setError] = useState<string | null>(null);
  const start = useCallback(() => {
    setState((s) => (s === 'ready' ? s : 'loading'));
    getConn().then(() => setState('ready')).catch((e) => { setError(String(e?.message ?? e)); setState('error'); });
  }, []);
  useEffect(() => { if (auto || conn) start(); }, [auto, start]);
  return { state, error, start };
}

/** Convenience hook for widgets: runs `sql` once the engine is up. */
export function useQuery<T = Record<string, unknown>>(sql: string | null) {
  const [data, setData] = useState<T[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (!sql) return;
    let live = true; setLoading(true); setError(null);
    queryObjects<T>(sql).then((d) => { if (live) { setData(d); setLoading(false); } }).catch((e) => { if (live) { setError(String(e?.message ?? e)); setLoading(false); } });
    return () => { live = false; };
  }, [sql]);
  return { data, error, loading };
}
