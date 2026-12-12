'use client';

import React, { useMemo, useState } from 'react';
import type { ComponentType } from 'react';
import { ChevronDown } from 'lucide-react';
import { Panel, Segmented, SimBadge, Slider, Stat, cx, fmt } from '../../_components/ui';
import { Bars } from '../../_components/charts';
import { useLang } from '@/lib/gcp/store';

/* Widgets for chapter products/operational (Cloud SQL, AlloyDB, Spanner, Bigtable, Firestore).
   All list prices: us-central1, read 2026-12-12 (see docs/gcp-research/R2). 730 h per month. */

function useL() {
  const lang = useLang();
  return (zh: string, en: string) => (lang === 'zh' ? zh : en);
}

type DbId = 'cloudsql' | 'alloydb' | 'spanner' | 'bigtable' | 'firestore';
const DB_NAME: Record<DbId, string> = { cloudsql: 'Cloud SQL', alloydb: 'AlloyDB', spanner: 'Spanner', bigtable: 'Bigtable', firestore: 'Firestore' };
const DB_ORDER: DbId[] = ['cloudsql', 'alloydb', 'spanner', 'bigtable', 'firestore'];
const HOURS = 730;

function sizeLabel(gb: number) {
  if (gb >= 1e6) return `${(gb / 1e6).toFixed(gb >= 1e7 ? 0 : 1)} PB`;
  if (gb >= 1e3) return `${(gb / 1e3).toFixed(gb >= 1e4 ? 0 : 1)} TB`;
  return `${Math.round(gb)} GB`;
}

/* ================================================================
   1. dbpicker — workload traits → ranked databases with visible rules
================================================================ */

type Model = 'rel' | 'doc' | 'wide';
type Avail = '99.9' | '99.95' | '99.99' | '99.999';
interface Traits { model: Model; wps: number; global: boolean; pg: boolean; avail: Avail; gb: number }
interface Hit { d: number; zh: string; en: string; block?: boolean }

function evaluate(t: Traits): Record<DbId, Hit[]> {
  const out: Record<DbId, Hit[]> = { cloudsql: [], alloydb: [], spanner: [], bigtable: [], firestore: [] };
  const add = (db: DbId, d: number, zh: string, en: string, block?: boolean) => out[db].push({ d, zh, en, block });
  const small = t.gb < 100 && t.wps < 1000;
  const five9 = t.avail === '99.999';
  const four9 = t.avail === '99.99';
  const spNodes = Math.max(Math.ceil(t.wps / 3500), Math.ceil(t.gb / 10240), 1);
  const btNodes = Math.max(Math.ceil(t.wps / 14000), Math.ceil(t.gb / 5000), 1);
  const fsWriteUsd = t.wps * 3600 * HOURS * (0.09 / 100000);

  // --- data model
  if (t.model === 'rel') {
    add('cloudsql', 25, '關係型：真 MySQL / PostgreSQL / SQL Server engine', 'Relational: the real MySQL / PostgreSQL / SQL Server engines');
    add('alloydb', 25, '關係型：PostgreSQL 相容', 'Relational: PostgreSQL-compatible');
    add('spanner', 20, '關係型：SQL、join、跨行 ACID transaction', 'Relational: SQL, joins, multi-row ACID transactions');
    add('bigtable', -45, '冇 join、冇 secondary index、只有單行 transaction', 'No joins, no secondary indexes, single-row transactions only', true);
    add('firestore', -35, '文件 model；關係型 join 同複雜 transaction 唔係強項', 'Document model; relational joins and complex transactions are not its strength');
  } else if (t.model === 'doc') {
    add('firestore', 35, '原生文件 database，serverless', 'Native serverless document database');
    add('cloudsql', -20, '有 JSON column，但唔係文件 database （冇 real-time sync、要自己管 instance）', 'Has JSON columns, but is not a document database (no real-time sync, you manage instances)');
    add('alloydb', -20, '同 Cloud SQL 一樣：JSONB 可以用，但 model 唔啱', 'Same as Cloud SQL: JSONB works, but the model does not match');
    add('spanner', -15, '有 JSON 類型，但本質係關係型 schema', 'Has a JSON type, but is fundamentally relational');
    add('bigtable', -15, '可以放 blob，但 query 只可以靠 row key', 'Can hold blobs, but you can only query by row key');
  } else {
    add('bigtable', 35, 'wide-column：sorted map，靠 row key 讀寫', 'Wide-column: a sorted map read and written by row key');
    add('spanner', -5, '做到 key-value（亦有 Cassandra interface），但每 GB 同每次寫入都貴過 Bigtable', 'Can do key-value (and has a Cassandra interface), but costs more per GB and per write than Bigtable');
    add('firestore', -10, '細規模 key query 可以，但按 operation 收費', 'Fine for small-scale key lookups, but billed per operation');
    add('cloudsql', -30, '單機關係型 engine 唔係為 wide-column throughput 而設', 'A single-node relational engine is not built for wide-column throughput');
    add('alloydb', -30, '單一 writer 嘅關係型 engine，唔係 wide-column', 'A single-writer relational engine, not wide-column');
  }

  // --- peak writes per second (thresholds for the single-writer engines are illustrative rules of thumb)
  if (t.wps <= 5000) {
    add('cloudsql', 10, '一部 primary 應付到呢個寫入量', 'One primary can carry this write rate');
    add('alloydb', 10, '一部 primary 應付到呢個寫入量', 'One primary can carry this write rate');
  } else if (t.wps <= 20000) {
    add('cloudsql', -10, '接近單一 primary 嘅上限，要大機同調校（示意門檻）', 'Close to the ceiling of one primary; needs a large machine and tuning (illustrative threshold)');
    add('alloydb', 5, '單一 primary 但上限較高（最大 288 vCPU）', 'Single primary, but with more headroom (up to 288 vCPU)');
  } else if (t.wps <= 50000) {
    add('cloudsql', -40, '寫入只可以 scale up；呢個量一部機好難穩定頂住（示意門檻）', 'Writes only scale up; one machine is unlikely to hold this reliably (illustrative threshold)', true);
    add('alloydb', -10, '仲係單一 writer：做到都冇晒 headroom（示意門檻）', 'Still a single writer: possible, but with no headroom left (illustrative threshold)');
  } else {
    add('cloudsql', -40, '寫入只可以 scale up；遠超一部機', 'Writes only scale up; far beyond one machine', true);
    add('alloydb', -35, 'Read pool 只 scaling 讀取；寫入仍然係一部 primary', 'Read pools scale reads only; writes are still one primary', true);
  }
  if (t.wps > 20000) {
    add('spanner', 25, `寫入 horizontal scaling：約 ${spNodes} 個 node（regional 約 3,500 writes/s 一個 node）`, `Writes scale out: about ${spNodes} node(s) (roughly 3,500 writes/s per regional node)`);
    add('bigtable', 20, `Throughput 優先：約 ${btNodes} 個 SSD node（約 14,000 writes/s 一個 node）`, `Throughput-first: about ${btNodes} SSD node(s) (roughly 14,000 writes/s per node)`);
  } else if (t.wps >= 1000) {
    add('spanner', 10, `加 node 就加寫入量，唔使停機（約 ${spNodes} 個 node）`, `Add nodes to add write capacity, online (about ${spNodes} node(s))`);
    add('bigtable', 5, '一個 node 已經綽綽有餘', 'A single node is already more than enough');
  } else {
    add('bigtable', -15, '最少一個 node 約 $475／月，細 traffic 唔抵', 'Minimum one node at about $475/month; poor value at low traffic');
  }
  if (t.wps < 1000) add('firestore', 10, '按 operation 計，細 traffic 幾乎零成本', 'Per-operation billing: almost free at low traffic');
  else if (t.wps > 10000) add('firestore', -25, `如果 24×7 維持呢個寫入量，淨寫入費約 ${fmt.usdK(fsWriteUsd)}／月（$0.09／10 萬次）`, `If sustained 24×7, write charges alone are about ${fmt.usdK(fsWriteUsd)}/month ($0.09 per 100k)`);

  // --- synchronous multi-region strong consistency
  if (t.global) {
    add('spanner', 30, '跨 region synchronous replication + external consistency（要 Enterprise Plus）', 'Synchronous cross-region replication with external consistency (needs Enterprise Plus)');
    add('firestore', 15, 'Multi-region location 入面 synchronous replication、強一致（只限預設嘅 multi-region 組合）', 'Synchronous and strongly consistent inside a multi-region location (predefined multi-region sets only)');
    add('cloudsql', -45, '跨 region replica 係 asynchronous，RPO 唔係零', 'Cross-region replicas are asynchronous; RPO is not zero', true);
    add('alloydb', -45, '跨 region secondary cluster 係 asynchronous', 'Cross-region secondary clusters are asynchronous', true);
    add('bigtable', -40, 'Cluster 之間嘅 replication 係 asynchronous、eventually consistent', 'Replication between clusters is asynchronous and eventually consistent', true);
  }

  // --- full PostgreSQL compatibility
  if (t.pg) {
    add('alloydb', 20, 'PostgreSQL 相容，支援 extension 同 PL/pgSQL', 'PostgreSQL-compatible, with extensions and PL/pgSQL');
    add('cloudsql', 15, '未改過嘅 community PostgreSQL', 'Unmodified community PostgreSQL');
    add('spanner', -30, 'PostgreSQL interface 只係方言同 wire protocol，migration 通常要改 code', 'The PostgreSQL interface is a dialect and wire protocol; migrations usually need rework');
    add('bigtable', -50, '完全唔係 PostgreSQL', 'Not PostgreSQL at all', true);
    add('firestore', -50, '完全唔係 PostgreSQL', 'Not PostgreSQL at all', true);
  }

  // --- availability target
  if (five9) {
    add('spanner', 20, 'Multi-region / dual-region SLA 99.999%', 'Multi-region / dual-region SLA of 99.999%');
    add('firestore', 15, 'Multi-region SLA 99.999%', 'Multi-region SLA of 99.999%');
    add('bigtable', 5, '99.999% 要 3 個以上 region 兼 multi-cluster routing（eventually consistent）', '99.999% needs 3+ regions with multi-cluster routing (eventually consistent)');
    add('cloudsql', -40, '最高 SLA 係 99.99%（Enterprise Plus）', 'Top SLA is 99.99% (Enterprise Plus)', true);
    add('alloydb', -40, '最高 SLA 係 99.99%', 'Top SLA is 99.99%', true);
  } else if (four9) {
    add('spanner', 10, 'Regional 已經有 99.99%，維護唔使停機', 'Regional already gives 99.99% with no maintenance downtime');
    add('firestore', 10, 'Regional SLA 99.99%', 'Regional SLA of 99.99%');
    add('alloydb', 5, 'HA instance SLA 99.99%', 'HA instances carry a 99.99% SLA');
    add('cloudsql', 0, '要揀 Enterprise Plus 先有 99.99%（Enterprise 係 99.95%，唔計維護）', 'Needs Enterprise Plus for 99.99% (Enterprise is 99.95%, excluding maintenance)');
    add('bigtable', 0, '99.99% 要最少兩個 cluster 兼 multi-cluster routing', '99.99% needs at least two clusters with multi-cluster routing');
  } else {
    add('cloudsql', 5, 'Enterprise edition（99.95%）已經足夠', 'Enterprise edition (99.95%) is enough');
  }

  // --- dataset size
  if (t.gb > 131072) {
    add('cloudsql', -40, '超過 storage 上限（64 TB；Hyperdisk 128 TB）', 'Beyond the storage limit (64 TB; 128 TB with Hyperdisk)', true);
    add('alloydb', -40, '超過每個 cluster 128 TiB 上限', 'Beyond the 128 TiB per-cluster limit', true);
  } else if (t.gb > 16384) {
    add('cloudsql', -20, '幾十 TB 喺單機上面，backup、restore、schema change 都好慢', 'Tens of TB on one node makes backup, restore and schema change slow');
    add('alloydb', -5, '超過預設 16 TiB quota，要申請加（上限 128 TiB）', 'Above the default 16 TiB quota; request an increase (max 128 TiB)');
  } else if (t.gb <= 10240) {
    add('cloudsql', 5, 'Data 量喺單機舒適範圍', 'Data size is comfortable for one node');
    add('alloydb', 5, 'Data 量喺預設 quota 之內', 'Data size is within the default quota');
  }
  if (t.gb > 10240) add('spanner', 10, '每個 node 10 TiB，加 node 就加 capacity', '10 TiB per node; add nodes to add capacity');
  if (t.gb > 1000) add('bigtable', 10, 'TB 至 PB 級正係佢嘅主場（SSD 約 $0.17／GiB／月）', 'Terabytes to petabytes is its home ground (SSD about $0.17/GiB-month)');
  if (t.gb > 100000) add('bigtable', 10, '呢個規模每 GB 成本最低', 'Lowest cost per GB at this scale');
  if (t.gb < 100) add('bigtable', -15, 'Data 太少，一個 node 嘅底價唔抵', 'Too little data to justify the one-node floor');
  if (t.gb > 10240) add('firestore', -15, '大 data 量加 scan 會好貴：讀取按文件計', 'Large data plus scans gets expensive: reads are billed per document');
  if (t.gb < 100) add('firestore', 10, '冇最低消費，仲有每日免費額度', 'No minimum spend, plus a daily free quota');

  // --- cost floor at small scale
  if (small) {
    add('cloudsql', 10, '三個關係型入面底價最低', 'Lowest floor of the three relational options');
    add('alloydb', -10, '細 workload 底價高過 Cloud SQL（HA 約 $455／月起）', 'Higher floor than Cloud SQL for small workloads (HA from about $455/month)');
    if (!t.global && !five9 && !four9) add('spanner', -10, '用得，但 schema 同 key 設計嘅學習成本未必值得', 'Works, but the schema and key-design learning curve may not be worth it');
  }
  return out;
}

function score(hits: Hit[]) {
  const raw = Math.max(0, Math.min(100, 50 + hits.reduce((s, h) => s + h.d, 0)));
  return hits.some((h) => h.block) ? Math.min(raw, 10) : raw;
}

function DbPicker() {
  const L = useL();
  const [model, setModel] = useState<Model>('rel');
  const [wLog, setWLog] = useState(30);
  const [gLog, setGLog] = useState(27);
  const [global, setGlobal] = useState(false);
  const [pg, setPg] = useState(false);
  const [avail, setAvail] = useState<Avail>('99.99');
  const [open, setOpen] = useState<DbId | null>(null);
  const wps = Math.round(Math.pow(10, wLog / 10));
  const gb = Math.round(Math.pow(10, gLog / 10));

  const ranked = useMemo(() => {
    const ev = evaluate({ model, wps, global, pg, avail, gb });
    return DB_ORDER.map((id) => ({ id, hits: ev[id], score: score(ev[id]) })).sort((a, b) => b.score - a.score);
  }, [model, wps, global, pg, avail, gb]);

  const toggle = (on: boolean, set: (v: boolean) => void, zh: string, en: string) => (
    <div className="flex items-center justify-between gap-3">
      <span className="text-[12.5px] font-medium text-fg2">{L(zh, en)}</span>
      <Segmented size="sm" value={on ? 'y' : 'n'} onChange={(v) => set(v === 'y')} options={[{ value: 'n', label: L('唔需要', 'No') }, { value: 'y', label: L('需要', 'Yes') }]} />
    </div>
  );

  return (
    <Panel>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-[15px] font-semibold text-fg">{L('Workload → database 探索器', 'Workload-to-database explorer')}</div>
        <SimBadge>{L('示意指引 · 唔係官方 sizing 工具', 'Illustrative guidance · not an official sizing tool')}</SimBadge>
      </div>
      <div className="mt-4 grid gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="space-y-4">
          <div>
            <div className="mb-1.5 text-[12.5px] font-medium text-fg2">{L('Data model', 'Data model')}</div>
            <Segmented size="sm" value={model} onChange={setModel} options={[
              { value: 'rel', label: L('關係型', 'Relational') },
              { value: 'doc', label: L('文件', 'Document') },
              { value: 'wide', label: L('Wide-column / key-value', 'Wide-column / key-value') },
            ]} />
          </div>
          <Slider label={L('高峰每秒寫入（log 尺度）', 'Peak writes per second (log scale)')} value={wLog} onChange={setWLog} min={10} max={60}
            format={() => `${fmt.num(wps)} /s`} />
          <Slider label={L('Data 量（log 尺度）', 'Dataset size (log scale)')} value={gLog} onChange={setGLog} min={0} max={60} format={() => sizeLabel(gb)} />
          {toggle(global, setGlobal, '跨 region 同步強一致（零 RPO）？', 'Synchronous strong consistency across regions (zero RPO)?')}
          {toggle(pg, setPg, '要完整 PostgreSQL（extension、PL/pgSQL、trigger）？', 'Full PostgreSQL needed (extensions, PL/pgSQL, triggers)?')}
          <div>
            <div className="mb-1.5 text-[12.5px] font-medium text-fg2">{L('Availability 目標（SLA）', 'Availability target (SLA)')}</div>
            <Segmented size="sm" value={avail} onChange={setAvail} options={(['99.9', '99.95', '99.99', '99.999'] as Avail[]).map((a) => ({ value: a, label: `${a}%` }))} />
          </div>
        </div>

        <div className="space-y-2">
          {ranked.map((r, i) => {
            const blocked = r.hits.some((h) => h.block);
            const pos = [...r.hits].filter((h) => h.d > 0).sort((a, b) => b.d - a.d)[0];
            const neg = [...r.hits].filter((h) => h.d < 0).sort((a, b) => a.d - b.d)[0];
            const verdict = blocked ? L('唔合適', 'Not a fit') : r.score >= 75 ? L('好適合', 'Strong fit') : r.score >= 45 ? L('可以考慮', 'Possible') : L('勉強', 'Weak');
            const tone = blocked ? 'bg-badsoft text-bad' : r.score >= 75 ? 'bg-oksoft text-ok' : r.score >= 45 ? 'bg-well text-fg2' : 'bg-warnsoft text-warn';
            const isOpen = open === r.id;
            return (
              <div key={r.id} className="rounded-lg border border-rule2 bg-panel">
                <button type="button" onClick={() => setOpen(isOpen ? null : r.id)} aria-expanded={isOpen} className="w-full px-3.5 py-2.5 text-left">
                  <div className="flex items-center gap-2.5">
                    <span className="gc-num w-4 text-[12px] font-semibold text-fg4">{i + 1}</span>
                    <span className="text-[14px] font-semibold text-fg">{DB_NAME[r.id]}</span>
                    <span className={cx('rounded px-1.5 py-px text-[11px] font-semibold', tone)}>{verdict}</span>
                    <span className="gc-num ml-auto text-[14px] font-semibold text-fg">{r.score}</span>
                    <ChevronDown className={cx('h-4 w-4 shrink-0 text-fg3 transition-transform', isOpen && 'rotate-180')} />
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-well">
                    <div className="h-full rounded-full bg-brand" style={{ width: `${r.score}%`, opacity: blocked ? 0.35 : 1 }} />
                  </div>
                  <div className="mt-1.5 space-y-0.5 text-[12.5px] leading-[1.55] text-fg2">
                    {pos && <div><span className="font-semibold text-ok">+ </span>{L(pos.zh, pos.en)}</div>}
                    {neg && <div><span className="font-semibold text-bad">− </span>{L(neg.zh, neg.en)}</div>}
                  </div>
                </button>
                {isOpen && (
                  <div className="gc-fade border-t border-rule2 px-3.5 py-2.5">
                    <div className="text-[11.5px] font-semibold uppercase tracking-wider text-fg3">{L('點解：用咗嘅規則', 'Why: the rules that fired')}</div>
                    <table className="mt-1.5 w-full text-[12.5px] leading-[1.55]">
                      <tbody>
                        <tr><td className="gc-num w-12 py-0.5 align-top font-semibold text-fg3">50</td><td className="py-0.5 text-fg3">{L('起始分', 'Base score')}</td></tr>
                        {r.hits.map((h, k) => (
                          <tr key={k}>
                            <td className={cx('gc-num w-12 py-0.5 align-top font-semibold', h.d > 0 ? 'text-ok' : h.d < 0 ? 'text-bad' : 'text-fg3')}>{h.d > 0 ? `+${h.d}` : h.d}</td>
                            <td className="py-0.5 text-fg2">{L(h.zh, h.en)}{h.block && <span className="ml-1.5 rounded bg-badsoft px-1 py-px text-[10.5px] font-semibold text-bad">{L('硬傷', 'Blocker')}</span>}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <div className="mt-4 rounded-lg bg-well px-3.5 py-2.5 text-[12.5px] leading-[1.65] text-fg3">
        {L(
          '計法：分數 = 50 + 所有觸發規則嘅加減分，再限制喺 0 至 100；有任何「硬傷」就封頂 10 分。撳一個 database 睇晒佢嘅規則。Node 估算用官方文件嘅大約峰值（Spanner regional 約 3,500 writes/s 一個 node、10 TiB 一個 node；Bigtable SSD 約 14,000 writes/s、5 TB 一個 node）；Cloud SQL / AlloyDB 嘅寫入門檻係經驗法則，實際要 benchmark。',
          'Method: score = 50 + the sum of every rule that fires, clamped to 0–100; any “blocker” caps the score at 10. Click a database to see its rules. Node estimates use the approximate peaks in the docs (Spanner regional about 3,500 writes/s and 10 TiB per node; Bigtable SSD about 14,000 writes/s and 5 TB per node); the write thresholds for Cloud SQL / AlloyDB are rules of thumb, so benchmark before committing.',
        )}
      </div>
    </Panel>
  );
}

/* ================================================================
   2. spanner-truetime — external consistency vs plain NTP + async replication
================================================================ */

function TrueTime() {
  const L = useL();
  const [mode, setMode] = useState<'tt' | 'ntp'>('tt');
  const [eps, setEps] = useState(4);
  const [offPct, setOffPct] = useState(-100);
  const [gap, setGap] = useState(3);
  const [skew, setSkew] = useState(25);
  const [lag, setLag] = useState(40);

  const tt = mode === 'tt';
  const tmax = tt ? 100 : 130;
  const t1 = tt ? 10 : 50;
  const s1 = tt ? t1 + eps : t1;
  const ack = tt ? t1 + 2 * eps : t1 + 1;
  const t2 = ack + gap;
  const bClock = tt ? t2 + (offPct / 100) * eps : t2 - skew;
  const s2 = tt ? bClock + eps : bClock;
  const arrive = t1 + lag;
  const inverted = s2 < s1;
  const stale = !tt && t2 < arrive;

  const W = 680; const H = 250; const X0 = 84; const X1 = W - 16;
  const x = (t: number) => X0 + (Math.max(0, Math.min(tmax, t)) / tmax) * (X1 - X0);
  const yA = 62; const yB = 132; const yT = 208;
  const ticks = Array.from({ length: Math.floor(tmax / 10) + 1 }, (_, i) => i * 10);
  const cStore = 'var(--color-k-store)'; const cIngest = 'var(--color-k-ingest)';
  const f1 = (v: number) => v.toFixed(v % 1 === 0 ? 0 : 1);

  return (
    <Panel>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Segmented value={mode} onChange={setMode} options={[
          { value: 'tt', label: L('Spanner：TrueTime + commit wait', 'Spanner: TrueTime + commit wait') },
          { value: 'ntp', label: L('對照：NTP 時鐘 + 非 synchronous replication', 'Contrast: NTP clocks + async replication') },
        ]} />
        <SimBadge>{L('示意時間軸 · 毫秒數字係模擬', 'Illustrative timeline · millisecond values are simulated')}</SimBadge>
      </div>

      <div className="mt-3 overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="TrueTime timeline" style={{ minWidth: 600, width: '100%', display: 'block' }}>
          <defs>
            <marker id="pb-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0.8 L7 4 L0 7.2 Z" fill="var(--color-fg4)" /></marker>
          </defs>
          {ticks.map((t) => (
            <g key={t}>
              <line x1={x(t)} x2={x(t)} y1={24} y2={yT + 8} stroke="var(--color-rule)" strokeWidth={0.6} />
              <text x={x(t)} y={16} textAnchor="middle" fontSize={10} fill="var(--color-fg3)">{t}</text>
            </g>
          ))}
          <text x={4} y={16} fontSize={10} fill="var(--color-fg3)">{L('真 real-time 間 ms', 'real time, ms')}</text>
          {/* lanes */}
          <text x={4} y={yA - 4} fontSize={11} fontWeight={600} fill="var(--color-fg)">Region A</text>
          <text x={4} y={yA + 9} fontSize={10} fill="var(--color-fg3)">T1</text>
          <text x={4} y={yB - 4} fontSize={11} fontWeight={600} fill="var(--color-fg)">Region B</text>
          <text x={4} y={yB + 9} fontSize={10} fill="var(--color-fg3)">T2</text>
          <text x={4} y={yT - 2} fontSize={11} fontWeight={600} fill="var(--color-fg)">{L('時間戳', 'Timestamps')}</text>
          <text x={4} y={yT + 11} fontSize={10} fill="var(--color-fg3)">{L('Database 記低嘅', 'as recorded')}</text>
          <line x1={X0} x2={X1} y1={yA} y2={yA} stroke="var(--color-rule)" />
          <line x1={X0} x2={X1} y1={yB} y2={yB} stroke="var(--color-rule)" />
          <line x1={X0} x2={X1} y1={yT} y2={yT} stroke="var(--color-fg4)" />

          {/* T1 */}
          {tt && <rect x={x(t1 - eps)} y={yA - 9} width={x(t1 + eps) - x(t1 - eps)} height={18} rx={4} fill={cStore} opacity={0.22} />}
          {tt && <rect x={x(t1)} y={yA + 13} width={x(ack) - x(t1)} height={7} rx={3} fill={cStore} opacity={0.6} />}
          {tt && <text x={x(t1)} y={yA + 32} fontSize={10} fill="var(--color-fg2)">{L(`commit wait ${f1(2 * eps)} ms`, `commit wait ${f1(2 * eps)} ms`)}</text>}
          <circle cx={x(t1)} cy={yA} r={4.5} fill={cStore} />
          <text x={x(t1) - 3} y={yA - 15} textAnchor="end" fontSize={10} fill="var(--color-fg2)">{L('① T1 commit', '① T1 commits')}</text>
          <line x1={x(ack)} x2={x(ack)} y1={yA - 10} y2={yA + 10} stroke="var(--color-fg)" strokeWidth={1.6} />
          <text x={x(ack) + 4} y={yA - 15} fontSize={10} fill="var(--color-fg2)">{L('② 回覆 client', '② ack to client')}</text>

          {/* async replication */}
          {!tt && <line x1={x(t1)} y1={yA + 5} x2={x(arrive)} y2={yB - 6} stroke="var(--color-fg4)" strokeWidth={1.3} strokeDasharray="4 4" markerEnd="url(#pb-arr)" />}
          {!tt && <text x={x(arrive) + 5} y={yB - 10} fontSize={10} fill="var(--color-fg2)">{L('T1 先至到 B', 'T1 reaches B')}</text>}

          {/* T2 */}
          {tt && <rect x={x(bClock - eps)} y={yB - 9} width={x(bClock + eps) - x(bClock - eps)} height={18} rx={4} fill={cIngest} opacity={0.22} />}
          <circle cx={x(t2)} cy={yB} r={4.5} fill={cIngest} />
          <text x={x(t2)} y={yB + 24} textAnchor="middle" fontSize={10} fill="var(--color-fg2)">{L('③ T2 開始', '③ T2 starts')}</text>
          {!tt && <line x1={x(bClock)} x2={x(bClock)} y1={yB - 9} y2={yB + 28} stroke={cIngest} strokeWidth={1.6} strokeDasharray="3 2" />}
          {!tt && skew > 0 && <text x={x(bClock)} y={yB + 38} textAnchor="middle" fontSize={10} fill="var(--color-fg2)">{L('B 嘅鐘以為', 'B’s clock says')}</text>}

          {/* timestamps */}
          <line x1={x(s1)} x2={x(s1)} y1={yA + (tt ? 9 : 5)} y2={yT} stroke={cStore} strokeWidth={1} strokeDasharray="2 3" />
          <line x1={x(s2)} x2={x(s2)} y1={yB + 9} y2={yT} stroke={cIngest} strokeWidth={1} strokeDasharray="2 3" />
          <circle cx={x(s1)} cy={yT} r={5} fill={cStore} />
          <circle cx={x(s2)} cy={yT} r={5} fill={cIngest} />
          <text x={x(s1)} y={yT + 20} textAnchor={s1 <= s2 ? 'end' : 'start'} dx={s1 <= s2 ? -3 : 3} fontSize={10.5} fontWeight={600} fill="var(--color-fg)">s1={f1(s1)}</text>
          <text x={x(s2)} y={yT + 20} textAnchor={s1 <= s2 ? 'start' : 'end'} dx={s1 <= s2 ? 3 : -3} fontSize={10.5} fontWeight={600} fill="var(--color-fg)">s2={f1(s2)}</text>
        </svg>
      </div>

      <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] text-fg3">
        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: cStore }} />T1 (Region A)</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: cIngest }} />T2 (Region B)</span>
        {tt && <span>{L('淺色帶 = TT.now() 回傳嘅不確定區間 [earliest, latest]', 'Shaded band = the uncertainty interval [earliest, latest] returned by TT.now()')}</span>}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {tt ? (
          <>
            <Slider label={L('時鐘不確定度 ε', 'Clock uncertainty ε')} value={eps} onChange={setEps} min={1} max={10} format={(v) => `±${v} ms`} />
            <Slider label={L('Region B 時鐘實際誤差', 'Region B actual clock error')} value={offPct} onChange={setOffPct} min={-100} max={100} step={10}
              format={(v) => `${f1((v / 100) * eps)} ms`} hint={L('只可以喺 ±ε 之內：呢個就係 TrueTime 嘅保證。試下拉到最慢。', 'Can only move within ±ε: that bound is the TrueTime guarantee. Try the slowest setting.')} />
            <Slider label={L('T1 回覆後幾耐 T2 開始', 'T2 starts this long after T1’s ack')} value={gap} onChange={setGap} min={1} max={40} format={(v) => `${v} ms`} />
          </>
        ) : (
          <>
            <Slider label={L('Region B 時鐘慢咗幾多', 'Region B clock is behind by')} value={skew} onChange={setSkew} min={0} max={50} format={(v) => `${v} ms`}
              hint={L('NTP 冇硬性上限；database 亦唔知自己偏差幾多。', 'NTP gives no hard bound, and the database does not know its own error.')} />
            <Slider label={L('T1 回覆後幾耐 T2 開始', 'T2 starts this long after T1’s ack')} value={gap} onChange={setGap} min={1} max={60} format={(v) => `${v} ms`} />
            <Slider label={L('非 synchronous replication latency A → B', 'Async replication lag A → B')} value={lag} onChange={setLag} min={5} max={70} step={5} format={(v) => `${v} ms`} />
          </>
        )}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <Stat label={L('時間戳次序', 'Timestamp order')} value={inverted ? 's2 < s1' : 's1 < s2'} tone={inverted ? 'bad' : 'ok'}
          sub={inverted ? L('同真實先後相反', 'Opposite to real-time order') : L('同真實先後一致', 'Matches real-time order')} />
        <Stat label={tt ? L('Commit wait（最壞情況）', 'Commit wait (worst case)') : L('T2 喺 B 讀到 T1？', 'Does T2 see T1 at B?')}
          value={tt ? `${f1(2 * eps)} ms` : stale ? L('讀唔到', 'No') : L('讀到', 'Yes')} tone={tt ? undefined : stale ? 'bad' : 'ok'}
          sub={tt ? L('= 2 × ε；同 Paxos replication 重疊進行', '= 2 × ε; overlaps with Paxos replication') : stale ? L(`T1 要到 ${arrive} ms 先到 B，T2 喺 ${t2} ms 已經讀`, `T1 reaches B at ${arrive} ms; T2 reads at ${t2} ms`) : L('Replication 啱啱趕得切', 'Replication happened to arrive in time')} />
        <Stat label={L('結論', 'Verdict')} tone={tt || (!inverted && !stale) ? 'ok' : 'bad'}
          value={tt ? L('External consistency', 'Externally consistent') : inverted || stale ? L('出事', 'Anomaly') : L('今次冇事', 'Fine this time')}
          sub={tt ? L('你點拉都破壞唔到', 'No slider setting can break it') : inverted || stale ? L('次序倒轉或者讀到舊數', 'Order inverted or stale read') : L('靠彩數，唔係保證', 'By luck, not by guarantee')} />
      </div>

      <div className="mt-4 rounded-lg bg-well px-3.5 py-3 text-[13px] leading-[1.7] text-fg2">
        {tt ? (
          <ol className="list-decimal space-y-1 pl-5">
            <li>{L(`T1 喺 ${t1} ms 準備 commit。TT.now() 回傳區間 [${f1(t1 - eps)}, ${f1(t1 + eps)}]；Spanner 揀 latest 做 commit timestamp：s1 = ${f1(s1)}。`, `T1 is ready to commit at ${t1} ms. TT.now() returns [${f1(t1 - eps)}, ${f1(t1 + eps)}]; Spanner picks latest as the commit timestamp: s1 = ${f1(s1)}.`)}</li>
            <li>{L(`Commit wait：等到 TT.now().earliest > s1（最壞要等到 ${f1(ack)} ms）先至回覆 client 同放鎖。呢刻開始，世界上任何一部機嘅真 real-time 間都已經過咗 s1。`, `Commit wait: do not reply or release locks until TT.now().earliest > s1 (at worst ${f1(ack)} ms). From then on, real time on every machine anywhere is already past s1.`)}</li>
            <li>{L(`T2 喺 ${f1(t2)} ms 先開始（T1 回覆之後）。就算 B 嘅鐘偏咗 ${f1((offPct / 100) * eps)} ms，佢嘅區間都一定包住真 real-time 間，所以 s2 = latest = ${f1(s2)} ≥ ${f1(t2)} > s1。`, `T2 starts at ${f1(t2)} ms, after T1’s ack. Even with B’s clock off by ${f1((offPct / 100) * eps)} ms, its interval must contain real time, so s2 = latest = ${f1(s2)} ≥ ${f1(t2)} > s1.`)}</li>
            <li>{L('所以：T1 喺 T2 開始之前完成 ⇒ s1 < s2。任何 replica 用時間戳做 snapshot read，都見到同一個、合乎真實先後嘅歷史。公式：s = TT.now().latest；ack 喺 TT.now().earliest > s 之後。', 'Therefore: T1 finished before T2 started ⇒ s1 < s2. A snapshot read at a timestamp on any replica sees one history that matches real-time order. Formula: s = TT.now().latest; ack only after TT.now().earliest > s.')}</li>
          </ol>
        ) : (
          <ol className="list-decimal space-y-1 pl-5">
            <li>{L(`T1 喺 A 本地 commit，時間戳 s1 = ${s1}，即刻回覆 client（${ack} ms），之後先慢慢 replication 去 B（${arrive} ms 到）。`, `T1 commits locally at A with timestamp s1 = ${s1}, replies immediately (${ack} ms), and only then replicates to B (arrives at ${arrive} ms).`)}</li>
            <li>{L(`T2 喺 ${t2} ms 喺 B 開始，但 B 嘅鐘慢 ${skew} ms，所以記低 s2 = ${s2}。公式：s2 = 真 real-time 間 − 偏差。`, `T2 starts at B at ${t2} ms, but B’s clock is ${skew} ms behind, so it records s2 = ${s2}. Formula: s2 = real time − skew.`)}</li>
            <li>{inverted
              ? L('s2 < s1：明明後發生嘅 T2 排咗喺 T1 前面。用 last-write-wins 嘅系統會靜靜雞掉咗 T2；用時間戳做 snapshot 嘅 report 會見到「未入錢就已經出錢」。', 's2 < s1: T2, which really happened later, sorts before T1. A last-write-wins system silently discards T2; a snapshot report by timestamp shows money leaving before it arrived.')
              : L('今次 s1 < s2，但只係因為偏差細過兩個 transaction 嘅間隔。將偏差拉大或者間隔拉細就會倒轉。', 'This time s1 < s2, but only because the skew is smaller than the gap between the transactions. Increase the skew or shrink the gap and it inverts.')}</li>
            <li>{stale
              ? L('再加上非 synchronous replication：T2 讀嗰陣 T1 仲未到 B，佢用舊結餘做決定（例如重複扣數、超賣）。', 'And with async replication: T1 has not reached B when T2 reads, so T2 decides on a stale balance (double spend, overselling).')
              : L('今次 replication 趕得切；將 replication latency 拉長過 T2 開始時間就會讀到舊數。', 'Replication arrived in time here; make the lag longer than T2’s start and the read goes stale.')}</li>
          </ol>
        )}
      </div>
      <p className="mt-2 text-[12px] leading-[1.6] text-fg3">
        {L('簡化咗：假設 Region A 時鐘無誤差、每個 transaction 只寫一個 split。External consistency 只保證「T1 完成後先開始嘅 T2」嘅次序；兩個同時進行嘅 transaction 可以任排。',
          'Simplified: Region A’s clock is assumed exact and each transaction touches one split. External consistency orders T2 after T1 only when T2 starts after T1 has finished; truly concurrent transactions may be ordered either way.')}
      </p>
    </Panel>
  );
}

/* ================================================================
   3. alloydb-arch — disaggregated storage vs classic PostgreSQL
================================================================ */

type Arch = 'classic' | 'alloy';
type Scn = 'write' | 'read' | 'fail' | 'olap';
interface ANode { id: string; x: number; y: number; w: number; h: number; label: [string, string]; sub?: [string, string]; c: string }
interface AEdge { id: string; p: [number, number, number, number]; dashed?: boolean; label?: [string, string] }

const C_APP = 'var(--color-k-app)'; const C_CPU = 'var(--color-k-neutral)'; const C_STORE = 'var(--color-k-store)';
const C_XFORM = 'var(--color-k-transform)'; const C_OLAP = 'var(--color-k-analytics)';

const ARCH: Record<Arch, { nodes: ANode[]; edges: AEdge[] }> = {
  classic: {
    nodes: [
      { id: 'app', x: 8, y: 96, w: 86, h: 46, label: ['應用程式', 'Application'], c: C_APP },
      { id: 'primary', x: 150, y: 86, w: 150, h: 66, label: ['Primary VM', 'Primary VM'], sub: ['buffer cache + WAL', 'buffer cache + WAL'], c: C_CPU },
      { id: 'disk', x: 370, y: 86, w: 150, h: 66, label: ['附屬磁碟', 'Attached disk'], sub: ['data files + WAL', 'data files + WAL'], c: C_STORE },
      { id: 'standby', x: 150, y: 190, w: 150, h: 46, label: ['Standby VM', 'Standby VM'], sub: ['第二個 zone', 'second zone'], c: C_CPU },
      { id: 'replica', x: 370, y: 8, w: 150, h: 52, label: ['Read replica', 'Read replica'], sub: ['VM + 自己成份 data', 'VM + its own full copy'], c: C_CPU },
      { id: 'etl', x: 560, y: 96, w: 112, h: 46, label: ['另一個分析系統', 'Separate analytics'], sub: ['經 ETL / CDC', 'via ETL / CDC'], c: C_OLAP },
    ],
    edges: [
      { id: 'a-p', p: [94, 119, 150, 119] },
      { id: 'p-d', p: [300, 119, 370, 119], label: ['WAL + 整頁', 'WAL + pages'] },
      { id: 'd-s', p: [400, 152, 300, 205], dashed: true, label: ['failover 先接手', 'attaches on failover'] },
      { id: 'p-r', p: [270, 86, 370, 40], dashed: true, label: ['Asynchronous WAL', 'async WAL'] },
      { id: 'd-e', p: [520, 119, 560, 119], dashed: true },
      { id: 'a-r', p: [60, 96, 370, 26], dashed: true },
    ],
  },
  alloy: {
    nodes: [
      { id: 'app', x: 8, y: 96, w: 86, h: 46, label: ['應用程式', 'Application'], c: C_APP },
      { id: 'primary', x: 136, y: 72, w: 156, h: 94, label: ['Primary instance', 'Primary instance'], sub: ['唯一 writer · active + standby', 'only writer · active + standby'], c: C_CPU },
      { id: 'colp', x: 148, y: 128, w: 132, h: 28, label: ['Columnar engine (RAM)', 'Columnar engine (RAM)'], c: C_OLAP },
      { id: 'log', x: 344, y: 8, w: 150, h: 52, label: ['Regional log store', 'Regional log store'], sub: ['commit 時同步寫 WAL', 'WAL, synchronous at commit'], c: C_STORE },
      { id: 'lps', x: 344, y: 94, w: 150, h: 52, label: ['Log processing service', 'Log processing service'], sub: ['將 WAL 重播成 block', 'replays WAL into blocks'], c: C_XFORM },
      { id: 'block', x: 344, y: 180, w: 150, h: 52, label: ['Block storage', 'Block storage'], sub: ['分片 · 跨 zone', 'sharded · regional'], c: C_STORE },
      { id: 'pool', x: 540, y: 72, w: 132, h: 94, label: ['Read pool', 'Read pool'], sub: ['最多 20 個 node', 'up to 20 nodes'], c: C_CPU },
      { id: 'colr', x: 550, y: 128, w: 112, h: 28, label: ['Columnar (RAM)', 'Columnar (RAM)'], c: C_OLAP },
    ],
    edges: [
      { id: 'a-p', p: [94, 119, 136, 119] },
      { id: 'p-l', p: [292, 90, 344, 40], label: ['只送 WAL', 'WAL only'] },
      { id: 'l-lps', p: [419, 60, 419, 94] },
      { id: 'lps-b', p: [419, 146, 419, 180] },
      { id: 'b-p', p: [344, 206, 262, 166], dashed: true, label: ['讀 block', 'read blocks'] },
      { id: 'l-r', p: [494, 34, 580, 72], dashed: true, label: ['WAL streaming', 'WAL stream'] },
      { id: 'b-r', p: [494, 206, 590, 166], dashed: true, label: ['讀 block', 'read blocks'] },
      { id: 'a-r', p: [60, 142, 600, 166], dashed: true },
    ],
  },
};

const SCN: Record<Scn, { label: [string, string]; classic: { on: string[]; text: [string, string] }; alloy: { on: string[]; text: [string, string] } }> = {
  write: {
    label: ['寫入 commit', 'Commit a write'],
    classic: {
      on: ['app', 'primary', 'disk', 'a-p', 'p-d'],
      text: [
        'Primary 將 WAL（預寫日誌）fsync 落附屬磁碟先回覆 commit；之後 checkpoint 再將改過嘅整頁寫返落 data files。每次 checkpoint 之後第一次改某一頁，要將成頁寫入 WAL（full-page write），所以寫入 I/O 被放大。喺 Cloud SQL HA，呢個磁碟係 regional disk，commit 前同步寫去兩個 zone。',
        'The primary fsyncs WAL (the write-ahead log) to its attached disk before acknowledging the commit; checkpoints later write the changed pages back to the data files. The first change to a page after each checkpoint puts the whole page in the WAL (full-page write), which amplifies write I/O. In Cloud SQL HA the disk is a regional disk, written synchronously to two zones before commit.',
      ],
    },
    alloy: {
      on: ['app', 'primary', 'log', 'lps', 'block', 'a-p', 'p-l', 'l-lps', 'lps-b'],
      text: [
        'Primary 只將 WAL 同步寫去 regional log store 就回覆 commit，唔使自己寫 block，亦唔使 full-page write。Log processing service（LPS）喺背景不停將 WAL 重播成最新嘅 block，放入分片嘅 block storage。寫入路徑短咗，但留意：writer 仍然只有一個。',
        'The primary synchronously persists only WAL to the regional log store and acknowledges. It writes no blocks itself and needs no full-page writes. The log processing service (LPS) continuously replays WAL into up-to-date blocks in sharded block storage. The write path is shorter, but note there is still exactly one writer.',
      ],
    },
  },
  read: {
    label: ['Scaling 讀取', 'Scale reads'],
    classic: {
      on: ['app', 'primary', 'replica', 'p-r', 'a-r'],
      text: [
        '每個 read replica 係一部獨立 VM 連自己一份完整 data，靠 asynchronous WAL 重播追貼 primary。加一個 replica = 多一份 storage 費用 + 先要 replication 成個 database；寫入多嘅時候 replica lag 會拉長。',
        'Each read replica is a separate VM with its own full copy of the data, catching up by replaying WAL asynchronously. Adding a replica means paying for another copy of storage and copying the whole database first; replica lag grows under heavy writes.',
      ],
    },
    alloy: {
      on: ['app', 'pool', 'log', 'block', 'l-r', 'b-r', 'a-r'],
      text: [
        'Read pool node 冇自己嘅 data：佢哋由同一份 block storage 讀 block，再收 WAL streaming 更新 cache。所以加 node 唔加 storage 成本、幾分鐘就用得、lag 細。一個 cluster 最多 20 個 read node。呢個係讀取 horizontal scaling，唔係寫入。',
        'Read pool nodes hold no data of their own: they read blocks from the same block storage and receive the WAL stream to refresh their caches. Adding a node adds no storage cost, is ready in minutes, and lags little. Up to 20 read nodes per cluster. This is horizontal scaling of reads, not writes.',
      ],
    },
  },
  fail: {
    label: ['故障恢復', 'Failure and recovery'],
    classic: {
      on: ['primary', 'disk', 'standby', 'd-s'],
      text: [
        'Primary 死咗：standby VM 接手 regional disk，再由上一個 checkpoint 開始重播 WAL 先可以開門。喺 Cloud SQL，連線大約要 60 秒先重新建立。跨 region 靠 asynchronous replica，RPO 唔係零。',
        'When the primary dies, the standby VM attaches the regional disk and replays WAL from the last checkpoint before opening. On Cloud SQL, connections take roughly 60 seconds to re-establish. Cross-region protection relies on asynchronous replicas, so RPO is not zero.',
      ],
    },
    alloy: {
      on: ['primary', 'log', 'lps', 'block', 'l-lps', 'lps-b', 'b-p'],
      text: [
        'Block 由 LPS 持續物化，compute node 冇持久狀態，所以重啟或者切去 standby 時要重播嘅 WAL 好少，恢復時間短；維護通常少過 1 秒停頓。Zone 故障由 storage 層頂住。跨 region 仍然係 asynchronous secondary cluster（最多 5 個），RPO 唔係零。',
        'Blocks are continuously materialised by the LPS and compute nodes hold no durable state, so a restart or switch to the standby has little WAL to replay and recovery is short; maintenance typically pauses the primary for under a second. The storage layer absorbs a zone failure. Cross-region is still asynchronous secondary clusters (up to 5): RPO is not zero.',
      ],
    },
  },
  olap: {
    label: ['分析 query', 'Analytical query'],
    classic: {
      on: ['primary', 'disk', 'etl', 'd-e'],
      text: [
        'Row store 做大範圍 scan 同 aggregate 好慢，仲會同 transaction 搶 CPU 同 I/O。常見做法係將 data 經 ETL / CDC 搬去另一個分析系統，代價係 latency 同多一條 pipeline。',
        'A row store is slow at wide scans and aggregates, and they compete with transactions for CPU and I/O. The usual answer is to move data by ETL / CDC into a separate analytics system, at the cost of latency and one more pipeline.',
      ],
    },
    alloy: {
      on: ['primary', 'colp', 'pool', 'colr', 'a-r', 'a-p'],
      text: [
        'Columnar engine 喺 memory 入面保存熱門 column 嘅 columnar replica （預設用 instance 30% RAM），有自己嘅 planner 同 executor，可以自動揀邊啲 column columnar 化；喺 primary 或者 read pool 都用得。適合熱 data 上面嘅營運分析；佢受 RAM 限制，唔係 PB 級歷史 data 嘅 warehouse。',
        'The columnar engine keeps an in-memory columnar copy of hot columns (30% of instance RAM by default) with its own planner and executor and automatic column selection; it runs on the primary or on read pools. Good for operational analytics on hot data; it is bounded by RAM and is not a warehouse for petabytes of history.',
      ],
    },
  },
};

function AlloyArch() {
  const L = useL();
  const lang = useLang();
  const [arch, setArch] = useState<Arch>('alloy');
  const [scn, setScn] = useState<Scn>('write');
  const order: Scn[] = ['write', 'read', 'fail', 'olap'];
  const g = ARCH[arch];
  const cur = SCN[scn][arch];
  const on = new Set(cur.on);
  const li = lang === 'zh' ? 0 : 1;
  return (
    <Panel>
      <div className="flex flex-wrap items-center gap-2">
        <Segmented value={arch} onChange={setArch} options={[
          { value: 'classic', label: L('傳統 PostgreSQL（附屬磁碟）', 'Classic PostgreSQL (attached disk)') },
          { value: 'alloy', label: 'AlloyDB' },
        ]} />
      </div>
      <div className="mt-2.5">
        <Segmented size="sm" value={scn} onChange={setScn} options={order.map((s, i) => ({ value: s, label: `${i + 1} · ${SCN[s].label[li]}` }))} />
      </div>
      <div className="mt-3 overflow-x-auto rounded-lg border border-rule2 bg-panel p-2">
        <svg viewBox="0 0 680 244" role="img" aria-label={arch === 'alloy' ? 'AlloyDB architecture' : 'Classic PostgreSQL architecture'} style={{ minWidth: 600, width: '100%', display: 'block' }}>
          <defs>
            <marker id="pb-arr2" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0.8 L7 4 L0 7.2 Z" fill="var(--color-fg4)" /></marker>
          </defs>
          {g.edges.map((e) => {
            const act = on.has(e.id);
            return (
              <g key={e.id} opacity={act ? 1 : 0.16}>
                <line x1={e.p[0]} y1={e.p[1]} x2={e.p[2]} y2={e.p[3]} stroke="var(--color-fg4)" strokeWidth={act ? 1.8 : 1.2} markerEnd="url(#pb-arr2)"
                  className={act && !e.dashed ? 'gc-flowing' : undefined} strokeDasharray={e.dashed ? '4 4' : undefined} />
                {e.label && act && (
                  <text x={(e.p[0] + e.p[2]) / 2} y={(e.p[1] + e.p[3]) / 2 - 5} textAnchor="middle" fontSize={10} fill="var(--color-fg2)"
                    stroke="var(--color-panel)" strokeWidth={3} paintOrder="stroke">{e.label[li]}</text>
                )}
              </g>
            );
          })}
          {g.nodes.map((n) => {
            const act = on.has(n.id);
            const inner = n.id === 'colp' || n.id === 'colr';
            return (
              <g key={n.id} transform={`translate(${n.x} ${n.y})`} opacity={act ? 1 : 0.32}>
                <rect width={n.w} height={n.h} rx={7} fill={inner ? 'var(--color-well)' : 'var(--color-canvas)'} stroke={act ? n.c : 'var(--color-rule)'} strokeWidth={act ? 1.8 : 1} />
                <rect x={0} y={6} width={3.5} height={n.h - 12} rx={2} fill={n.c} />
                <text x={11} y={n.sub ? 20 : n.h / 2 + 4} fontSize={inner ? 10 : 11.5} fontWeight={600} fill="var(--color-fg)">{n.label[li]}</text>
                {n.sub && <text x={11} y={35} fontSize={9.5} fill="var(--color-fg3)">{n.sub[li]}</text>}
              </g>
            );
          })}
        </svg>
      </div>
      <div key={arch + scn} className="gc-fade mt-3 rounded-lg bg-well px-3.5 py-3 text-[13.5px] leading-[1.75] text-fg2">
        <div className="mb-1 text-[12px] font-semibold text-fg">{arch === 'alloy' ? 'AlloyDB' : L('傳統 PostgreSQL', 'Classic PostgreSQL')} · {SCN[scn].label[li]}</div>
        {cur.text[li]}
      </div>
      <p className="mt-2 text-[12px] leading-[1.6] text-fg3">
        {L('示意圖：亮起嘅格同線係呢個情境用到嘅部件。切換上面兩排掣，逐個情境比較兩種 architecture。「傳統」一欄大致等於 Cloud SQL for PostgreSQL 嘅做法。',
          'Schematic: lit boxes and lines are the parts this scenario uses. Switch the two rows of buttons to compare the architectures scenario by scenario. The “classic” side is roughly how Cloud SQL for PostgreSQL works.')}
      </p>
    </Panel>
  );
}

/* ================================================================
   4. dbcost — list-price monthly cost comparator
================================================================ */

type Size = 's' | 'm' | 'l';
interface Line { kind: 'compute' | 'storage' | 'ops'; formula: string; usd: number }
interface Config { desc: [string, string]; lines: Line[] }

const P = {
  sqlE: { cpu: 0.0413, mem: 0.007 }, sqlEP: { cpu: 0.0537, mem: 0.0091 }, sqlSsdHa: 0.34,
  al: { cpu: 0.06608, mem: 0.0112, gb: 0.30 },
  sp: { std: 0.90, ent: 1.23, nam3: 3.705, gb: 0.30, gbNam3: 0.52 },
  bt: { node: 0.65, gb: 0.17 },
  fs: { read: 0.03, write: 0.09, gb: 0.15 },
};

function vm(cpu: number, mem: number, p: { cpu: number; mem: number }, nodes: number): Line {
  return { kind: 'compute', formula: `(${cpu} vCPU × $${p.cpu} + ${mem} GiB × $${p.mem}) × ${nodes} nodes × ${HOURS} h`, usd: (cpu * p.cpu + mem * p.mem) * nodes * HOURS };
}
function stor(gb: number, price: number, copies = 1): Line {
  return { kind: 'storage', formula: `${fmt.num(gb)} GiB × $${price.toFixed(2)}${copies > 1 ? ` × ${copies}` : ''}`, usd: gb * price * copies };
}
function fsOps(readsM: number, writesM: number): Line {
  return { kind: 'ops', formula: `${fmt.num(readsM * 30)}M reads × $0.03/100k + ${fmt.num(writesM * 30)}M writes × $0.09/100k`, usd: readsM * 30 * 10 * P.fs.read + writesM * 30 * 10 * P.fs.write };
}

function configs(size: Size): Record<DbId, Config> {
  const gb = size === 's' ? 50 : size === 'm' ? 500 : 2000;
  const cpu = size === 's' ? 2 : size === 'm' ? 8 : 32;
  const spN = size === 's' ? 0.1 : size === 'm' ? 1 : 3;
  const spP = size === 's' ? P.sp.std : size === 'm' ? P.sp.ent : P.sp.nam3;
  const btN = size === 's' ? 1 : size === 'm' ? 3 : 12;
  const alN = size === 's' ? 2 : size === 'm' ? 3 : 4;
  const fsR = size === 's' ? 1 : size === 'm' ? 20 : 200;
  const fsW = size === 's' ? 0.3 : size === 'm' ? 5 : 50;
  return {
    cloudsql: {
      desc: size === 's' ? ['Enterprise、HA、2 vCPU / 8 GiB', 'Enterprise, HA, 2 vCPU / 8 GiB'] : [`Enterprise Plus、HA、${cpu} vCPU / ${cpu * 8} GiB`, `Enterprise Plus, HA, ${cpu} vCPU / ${cpu * 8} GiB`],
      lines: [vm(cpu, size === 's' ? 8 : cpu * 8, size === 's' ? P.sqlE : P.sqlEP, 2), stor(gb, P.sqlSsdHa)],
    },
    alloydb: {
      desc: [`HA primary（2 node）${alN > 2 ? ` + ${alN - 2} 個 read node` : ''}、每個 ${cpu} vCPU / ${cpu * 8} GiB`, `HA primary (2 nodes)${alN > 2 ? ` + ${alN - 2} read node(s)` : ''}, ${cpu} vCPU / ${cpu * 8} GiB each`],
      lines: [vm(cpu, cpu * 8, P.al, alN), stor(gb, P.al.gb)],
    },
    spanner: {
      desc: size === 's' ? ['Standard、regional、100 PU', 'Standard, regional, 100 PU'] : size === 'm' ? ['Enterprise、regional、1 node', 'Enterprise, regional, 1 node'] : ['Enterprise Plus、multi-region nam3、3 node', 'Enterprise Plus, multi-region nam3, 3 nodes'],
      lines: [
        { kind: 'compute', formula: `${spN} node × $${spP}/h × ${HOURS} h`, usd: spN * spP * HOURS },
        stor(gb, size === 'l' ? P.sp.gbNam3 : P.sp.gb),
      ],
    },
    bigtable: {
      desc: size === 'l' ? ['Enterprise、2 個 cluster × 6 SSD node', 'Enterprise, 2 clusters × 6 SSD nodes'] : [`Enterprise、1 個 cluster × ${btN} SSD node`, `Enterprise, 1 cluster × ${btN} SSD node(s)`],
      lines: [
        { kind: 'compute', formula: `${btN} nodes × $${P.bt.node}/h × ${HOURS} h`, usd: btN * P.bt.node * HOURS },
        stor(gb, P.bt.gb, size === 'l' ? 2 : 1),
      ],
    },
    firestore: {
      desc: [`Standard、regional、每日 ${fsR}M 讀 / ${fsW}M 寫`, `Standard, regional, ${fsR}M reads / ${fsW}M writes per day`],
      lines: [fsOps(fsR, fsW), stor(gb, P.fs.gb)],
    },
  };
}

function DbCost() {
  const L = useL();
  const lang = useLang();
  const [size, setSize] = useState<Size>('s');
  const cfg = useMemo(() => configs(size), [size]);
  const sum = (c: Config, k: Line['kind']) => c.lines.filter((l) => l.kind === k).reduce((s, l) => s + l.usd, 0);
  const data = DB_ORDER.map((id) => ({ name: DB_NAME[id], compute: Math.round(sum(cfg[id], 'compute')), storage: Math.round(sum(cfg[id], 'storage')), ops: Math.round(sum(cfg[id], 'ops')) }));
  const kindName = (k: Line['kind']) => (k === 'compute' ? L('Compute', 'Compute') : k === 'storage' ? L('Storage', 'Storage') : L('操作次數', 'Operations'));
  return (
    <Panel>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Segmented value={size} onChange={setSize} options={[
          { value: 's', label: L('細 · 50 GiB', 'Small · 50 GiB') },
          { value: 'm', label: L('中 · 500 GiB', 'Medium · 500 GiB') },
          { value: 'l', label: L('大 · 2 TiB', 'Large · 2 TiB') },
        ]} />
        <SimBadge>{L('示意配置 · us-central1 牌價', 'Illustrative configurations · us-central1 list prices')}</SimBadge>
      </div>
      <div className="mt-4">
        <Bars data={data} x="name" horizontal stacked height={230} fmt={(v) => fmt.usdK(v)} series={[
          { key: 'compute', label: L('Compute （node / vCPU / memory）', 'Compute (nodes / vCPU / memory)') },
          { key: 'storage', label: L('Storage', 'Storage') },
          { key: 'ops', label: L('操作次數（只限 Firestore）', 'Operations (Firestore only)') },
        ]} />
        <div className="mt-1 text-center text-[11.5px] text-fg3">{L('每月美元（牌價）', 'US dollars per month (list price)')}</div>
      </div>
      <div className="mt-4 grid gap-2.5 md:grid-cols-2">
        {DB_ORDER.map((id) => {
          const c = cfg[id];
          const total = c.lines.reduce((s, l) => s + l.usd, 0);
          return (
            <div key={id} className="rounded-lg border border-rule2 bg-panel px-3.5 py-3">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[13.5px] font-semibold text-fg">{DB_NAME[id]}</span>
                <span className="gc-num text-[15px] font-semibold text-fg">{fmt.usd(total)}<span className="ml-1 text-[11.5px] font-normal text-fg3">{L('／月', '/mo')}</span></span>
              </div>
              <div className="mt-0.5 text-[12px] leading-snug text-fg3">{c.desc[lang === 'zh' ? 0 : 1]}</div>
              <div className="mt-2 space-y-1">
                {c.lines.map((l, i) => (
                  <div key={i} className="flex items-baseline justify-between gap-3 text-[12px] leading-[1.5]">
                    <span className="min-w-0 text-fg2"><span className="font-medium text-fg">{kindName(l.kind)}: </span><span className="gc-mono break-words text-[11.5px]">{l.formula}</span></span>
                    <span className="gc-num shrink-0 font-medium text-fg">{fmt.usd(l.usd)}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
        <div className="rounded-lg border border-dashed border-rule px-3.5 py-3 text-[12.5px] leading-[1.65] text-fg2">
          <div className="font-semibold text-fg">{L('最細可以買幾多（底價）', 'Smallest you can buy (the floor)')}</div>
          <ul className="mt-1 list-disc space-y-0.5 pl-4">
            <li>Firestore: {L('$0（每日免費額度）', '$0 (daily free quota)')}</li>
            <li>Cloud SQL: {L('shared-core，每月幾十美元', 'shared-core, tens of dollars a month')}</li>
            <li>Spanner: {L('100 PU Standard ≈ $66／月', '100 PU Standard ≈ $66/month')}</li>
            <li>AlloyDB: {L('2 vCPU / 16 GiB ≈ $227／月一個 node（HA ≈ $455）', '2 vCPU / 16 GiB ≈ $227/month per node (HA ≈ $455)')}</li>
            <li>Bigtable: {L('1 個 node ≈ $475／月', '1 node ≈ $475/month')}</li>
          </ul>
        </div>
      </div>
      <p className="mt-3 text-[12px] leading-[1.65] text-fg3">
        {L(
          '點讀：同一個尺碼唔代表同一個處理能力，呢度比較嘅係「收費形狀」同底價。每月 730 小時；Firestore 每月當 30 日，未扣每日免費額度。Cloud SQL HA 將 vCPU、memory、SSD 都計兩份；AlloyDB storage 全 cluster 共用只計一份；Spanner node 價已包三個 replica。唔包括：CUD 同議價 discount、network、backup、Spanner multi-region replication 費、SQL Server licence、Data Boost。',
          'How to read it: the same T-shirt size is not the same capacity; this compares pricing shapes and floors. 730 hours per month; Firestore uses a 30-day month with the daily free quota not deducted. Cloud SQL HA doubles vCPU, memory and SSD; AlloyDB storage is shared by the cluster and billed once; the Spanner node price already includes three replicas. Excluded: CUDs and negotiated discounts, network, backups, Spanner multi-region replication charges, SQL Server licences, Data Boost.',
        )}
      </p>
    </Panel>
  );
}

export const widgets: Record<string, ComponentType<any>> = {
  dbpicker: DbPicker,
  'spanner-truetime': TrueTime,
  'alloydb-arch': AlloyArch,
  dbcost: DbCost,
};
