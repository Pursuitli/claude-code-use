import { ALL_TABLES, type TableMeta } from './datasets';

/* Illustrative BigQuery cost model.

   On-demand BigQuery bills the bytes of every COLUMN a query reads, in every
   PARTITION it cannot rule out. This estimator applies that rule to the
   simulated production-scale tables described in datasets.ts:

     bytes = simRows x sum(bytes of referenced columns)
             x fraction of partitions that survive the date filter
             x fraction of blocks that survive a filter on the cluster column

   It is a teaching heuristic that reads the SQL text, not a query planner.
   Real BigQuery reports exact bytes with a dry run. */

export const ON_DEMAND_USD_PER_TIB = 6.25; // list price, US, checked 2026-12-12
export const TIB = 1024 ** 4;

export interface CostOptions { partitioned: boolean; clustered: boolean }
export interface TableCost {
  table: string; columns: string[]; allColumns: boolean; fullBytes: number;
  partitionFraction: number; partitionNote: 'pruned' | 'no-filter' | 'function-on-column' | 'not-partitioned' | 'off';
  clusterFraction: number; clusterNote: 'pruned' | 'no-filter' | 'not-clustered' | 'off';
  bytes: number;
}
export interface CostEstimate { tables: TableCost[]; bytes: number; usd: number; fullScanBytes: number }

function strip(sql: string) {
  return sql.replace(/--[^\n]*/g, ' ').replace(/\/\*[\s\S]*?\*\//g, ' ');
}
const noStrings = (s: string) => s.replace(/'[^']*'/g, "''");
const day = (s: string) => Date.parse(s + 'T00:00:00Z') / 86400000;

function partitionFraction(sql: string, t: TableMeta): { f: number; note: TableCost['partitionNote'] } {
  const col = t.sim.partitionBy;
  if (!col || !t.sim.from || !t.sim.to) return { f: 1, note: 'not-partitioned' };
  const lo0 = day(t.sim.from); const hi0 = day(t.sim.to);
  let lo = lo0; let hi = hi0; let hit = false;
  const c = `(?:\\w+\\.)?${col}`;
  const lit = `(?:DATE\\s*)?'(\\d{4}-\\d{2}-\\d{2})'`;
  const between = new RegExp(`\\b${c}\\s+BETWEEN\\s+${lit}\\s+AND\\s+${lit}`, 'ig');
  for (const m of sql.matchAll(between)) { lo = Math.max(lo, day(m[1])); hi = Math.min(hi, day(m[2])); hit = true; }
  const cmp = new RegExp(`\\b${c}\\s*(>=|<=|=|>|<)\\s*${lit}`, 'ig');
  for (const m of sql.matchAll(cmp)) {
    const d = day(m[2]); hit = true;
    if (m[1] === '>=') lo = Math.max(lo, d); else if (m[1] === '>') lo = Math.max(lo, d + 1);
    else if (m[1] === '<=') hi = Math.min(hi, d); else if (m[1] === '<') hi = Math.min(hi, d - 1);
    else { lo = Math.max(lo, d); hi = Math.min(hi, d); }
  }
  if (hit) return { f: Math.max(0, Math.min(1, (hi - lo + 1) / (hi0 - lo0 + 1))), note: 'pruned' };
  // column wrapped in a function, e.g. EXTRACT(MONTH FROM txn_date) = 3  -> cannot prune
  const wrapped = new RegExp(`\\b\\w+\\s*\\([^()]*\\b${col}\\b[^()]*\\)\\s*(=|>|<|IN\\b|BETWEEN\\b)`, 'i').test(sql);
  return { f: 1, note: wrapped ? 'function-on-column' : 'no-filter' };
}

function clusterFraction(sql: string, t: TableMeta): { f: number; note: TableCost['clusterNote'] } {
  const col = t.sim.clusterBy?.[0];
  if (!col) return { f: 1, note: 'not-clustered' };
  const c = `(?:\\w+\\.)?${col}`;
  const eq = new RegExp(`\\b${c}\\s*=\\s*(?:\\d+|'')`, 'i').test(sql);
  const inList = sql.match(new RegExp(`\\b${c}\\s+IN\\s*\\(([^)]*)\\)`, 'i'));
  if (!eq && !inList) return { f: 1, note: 'no-filter' };
  const n = inList ? Math.max(1, inList[1].split(',').length) : 1;
  // Sorted blocks: a point lookup touches a handful of blocks, never zero.
  const f = Math.min(1, Math.max(n / (t.sim.clusterCard ?? 1000), 0.002 * n));
  return { f, note: 'pruned' };
}

export function estimateCost(rawSql: string, opt: CostOptions): CostEstimate {
  const sql = noStringsKeepDates(strip(rawSql));
  const bare = noStrings(sql);
  const tables: TableCost[] = [];
  for (const t of ALL_TABLES) {
    const ref = new RegExp(`\\b(?:[\\w-]+\\.)?${t.schema}\\.${t.name}\\b`, 'i');
    if (!ref.test(bare.replace(/`/g, ''))) continue;
    const star = /(select|,)\s*(\w+\.)?\*(?!\s*\))/i.test(bare.replace(/count\s*\(\s*\*\s*\)/gi, 'count()'));
    const cols = star ? t.columns : t.columns.filter((c) => new RegExp(`\\b${c.name}\\b`, 'i').test(bare));
    // COUNT(*) alone still has to read something: BigQuery bills 0 bytes for it, keep that.
    const perRow = cols.reduce((a, c) => a + c.bytes, 0);
    const fullBytes = t.sim.rows * perRow;
    const p = opt.partitioned ? partitionFraction(sql, t) : { f: 1, note: (t.sim.partitionBy ? 'off' : 'not-partitioned') as TableCost['partitionNote'] };
    const k = opt.clustered ? clusterFraction(bare, t) : { f: 1, note: (t.sim.clusterBy ? 'off' : 'not-clustered') as TableCost['clusterNote'] };
    tables.push({ table: `${t.schema}.${t.name}`, columns: cols.map((c) => c.name), allColumns: star, fullBytes, partitionFraction: p.f, partitionNote: p.note, clusterFraction: k.f, clusterNote: k.note, bytes: fullBytes * p.f * k.f });
  }
  const bytes = tables.reduce((a, t) => a + t.bytes, 0);
  const fullScanBytes = ALL_TABLES.filter((t) => tables.some((x) => x.table === `${t.schema}.${t.name}`)).reduce((a, t) => a + t.sim.rows * t.columns.reduce((x, c) => x + c.bytes, 0), 0);
  return { tables, bytes, usd: (bytes / TIB) * ON_DEMAND_USD_PER_TIB, fullScanBytes };
}

/** blank out string literals except ISO dates, which the partition logic needs */
function noStringsKeepDates(s: string) {
  return s.replace(/'([^']*)'/g, (m, inner: string) => (/^\d{4}-\d{2}-\d{2}$/.test(inner) ? m : "''"));
}
