'use client';

import React, { useEffect, useState } from 'react';
import type { ComponentType } from 'react';
import { useLang } from '@/lib/gcp/store';
import { Bars } from '../../_components/charts';
import { Button, Panel, Segmented, SimBadge, Slider, Stat, cx, fmt } from '../../_components/ui';

/* Widgets for foundations/storage and foundations/pipelines.
   Every number in this file is illustrative; each widget prints its formula. */

function useZ() {
  const lang = useLang();
  return (zh: string, en: string) => (lang === 'zh' ? zh : en);
}

function Head({ title, badge }: { title: string; badge?: string }) {
  return (
    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
      <div className="text-[14.5px] font-semibold text-fg">{title}</div>
      <SimBadge>{badge}</SimBadge>
    </div>
  );
}

/* =====================================================================
   1. iceberg — the table is metadata over immutable files
   ===================================================================== */

interface IFile { id: string; kind: 'data' | 'del'; rows: number; schema: number; target?: string }
interface IMan { id: string; kind: 'data' | 'del'; files: string[] }
interface ISnap { id: number; op: 'append' | 'delete' | 'overwrite'; mans: string[]; schema: number }
interface IMeta { v: number; schema: number; snaps: number[]; cur: number | null }
interface ITable { files: IFile[]; mans: IMan[]; snaps: ISnap[]; metas: IMeta[]; nf: number; nm: number; ns: number; log: [string, string] }

const ICE_COLS = ['txn_id', 'amount', 'ts', 'merchant_id', 'channel', 'risk_score'];
const BASE_COLS = 3;
const APPEND_ROWS = 1000;
const DELETE_ROWS = 100;

const lastMeta = (t: ITable) => t.metas[t.metas.length - 1];
const snapOf = (t: ITable, id: number | null) => t.snaps.find((s) => s.id === id) ?? null;

/** What a reader pinned to snapshot `s` can reach. */
function reach(t: ITable, s: ISnap | null) {
  if (!s) return { mans: [] as string[], data: [] as IFile[], dels: [] as IFile[], rows: 0 };
  const fileIds = s.mans.flatMap((m) => t.mans.find((x) => x.id === m)?.files ?? []);
  const fs = t.files.filter((f) => fileIds.includes(f.id));
  const data = fs.filter((f) => f.kind === 'data');
  const dels = fs.filter((f) => f.kind === 'del' && data.some((d) => d.id === f.target));
  const rows = data.reduce((a, f) => a + f.rows, 0) - dels.reduce((a, f) => a + f.rows, 0);
  return { mans: s.mans, data, dels, rows };
}
const netRows = (f: IFile, dels: IFile[]) => f.rows - dels.filter((d) => d.target === f.id).reduce((a, d) => a + d.rows, 0);

function iceAppend(t: ITable): ITable {
  const m = lastMeta(t); const cur = snapOf(t, m.cur);
  const f: IFile = { id: `data-${t.nf + 1}`, kind: 'data', rows: APPEND_ROWS, schema: m.schema };
  const man: IMan = { id: `m${t.nm + 1}`, kind: 'data', files: [f.id] };
  const s: ISnap = { id: t.ns + 1, op: 'append', mans: [...(cur?.mans ?? []), man.id], schema: m.schema };
  return {
    ...t, files: [...t.files, f], mans: [...t.mans, man], snaps: [...t.snaps, s], nf: t.nf + 1, nm: t.nm + 1, ns: t.ns + 1,
    metas: [...t.metas, { v: m.v + 1, schema: m.schema, snaps: [...m.snaps, s.id], cur: s.id }],
    log: [
      `APPEND：寫咗 1 個新 Parquet（${f.id}）、1 個 manifest、1 個 manifest list、1 個新 metadata.json，然後 catalog 指針由 v${m.v} 原子切換去 v${m.v + 1}。舊 file 改咗 0 個。`,
      `APPEND: wrote 1 new Parquet file (${f.id}), 1 manifest, 1 manifest list and 1 new metadata.json, then atomically swapped the catalog pointer v${m.v} → v${m.v + 1}. Existing files rewritten: 0.`,
    ],
  };
}

function iceTarget(t: ITable) {
  const r = reach(t, snapOf(t, lastMeta(t).cur));
  return [...r.data].reverse().find((f) => netRows(f, r.dels) >= DELETE_ROWS) ?? null;
}

function iceDelete(t: ITable, mode: 'mor' | 'cow'): ITable {
  const m = lastMeta(t); const cur = snapOf(t, m.cur); const target = iceTarget(t);
  if (!cur || !target) return t;
  const r = reach(t, cur);
  if (mode === 'mor') {
    const f: IFile = { id: `delete-${t.nf + 1}`, kind: 'del', rows: DELETE_ROWS, schema: m.schema, target: target.id };
    const man: IMan = { id: `m${t.nm + 1}`, kind: 'del', files: [f.id] };
    const s: ISnap = { id: t.ns + 1, op: 'delete', mans: [...cur.mans, man.id], schema: m.schema };
    return {
      ...t, files: [...t.files, f], mans: [...t.mans, man], snaps: [...t.snaps, s], nf: t.nf + 1, nm: t.nm + 1, ns: t.ns + 1,
      metas: [...t.metas, { v: m.v + 1, schema: m.schema, snaps: [...m.snaps, s.id], cur: s.id }],
      log: [
        `DELETE（merge-on-read）：${target.id} 原封不動；另外寫一個細細嘅 delete file（${f.id}）記低「${target.id} 入面邊 ${DELETE_ROWS} 行當冇咗」。寫入快，但之後每次讀都要做減數，直到 compaction。`,
        `DELETE (merge-on-read): ${target.id} is untouched; a small delete file (${f.id}) records which ${DELETE_ROWS} rows of ${target.id} to skip. Cheap to write, but every read now subtracts until compaction.`,
      ],
    };
  }
  const f: IFile = { id: `data-${t.nf + 1}`, kind: 'data', rows: netRows(target, r.dels) - DELETE_ROWS, schema: m.schema };
  const man: IMan = { id: `m${t.nm + 1}`, kind: 'data', files: [f.id] };
  const dropped = cur.mans.filter((id) => {
    const mm = t.mans.find((x) => x.id === id)!;
    return mm.files.some((fid) => fid === target.id || t.files.find((x) => x.id === fid)?.target === target.id);
  });
  const s: ISnap = { id: t.ns + 1, op: 'overwrite', mans: [...cur.mans.filter((id) => !dropped.includes(id)), man.id], schema: m.schema };
  return {
    ...t, files: [...t.files, f], mans: [...t.mans, man], snaps: [...t.snaps, s], nf: t.nf + 1, nm: t.nm + 1, ns: t.ns + 1,
    metas: [...t.metas, { v: m.v + 1, schema: m.schema, snaps: [...m.snaps, s.id], cur: s.id }],
    log: [
      `DELETE（copy-on-write）：將 ${target.id} 剩低嘅 ${fmt.num(f.rows)} 行重寫成新 file ${f.id}；新 snapshot 唔再指向 ${target.id}。但 ${target.id} 仲喺 bucket 入面，因為舊 snapshot 仲用緊佢。`,
      `DELETE (copy-on-write): the ${fmt.num(f.rows)} surviving rows of ${target.id} were rewritten into a new file ${f.id}; the new snapshot no longer points at ${target.id}. But ${target.id} is still in the bucket, because older snapshots still use it.`,
    ],
  };
}

function iceEvolve(t: ITable): ITable {
  const m = lastMeta(t);
  const col = ICE_COLS[BASE_COLS + m.schema];
  return {
    ...t, metas: [...t.metas, { v: m.v + 1, schema: m.schema + 1, snaps: m.snaps, cur: m.cur }],
    log: [
      `ALTER TABLE ADD COLUMN ${col}：只係寫咗一個新 metadata.json（schema #${m.schema + 1}）。冇新 snapshot，重寫咗 0 個 data file；舊 file 讀出嚟 ${col} 係 NULL。`,
      `ALTER TABLE ADD COLUMN ${col}: only a new metadata.json was written (schema #${m.schema + 1}). No new snapshot, 0 data files rewritten; old files read ${col} as NULL.`,
    ],
  };
}

function iceExpire(t: ITable): ITable {
  const m = lastMeta(t); const cur = snapOf(t, m.cur);
  if (!cur) return t;
  const keep = new Set(cur.mans.flatMap((id) => t.mans.find((x) => x.id === id)?.files ?? []));
  const gone = t.files.length - keep.size;
  return {
    ...t, files: t.files.filter((f) => keep.has(f.id)), mans: t.mans.filter((x) => cur.mans.includes(x.id)), snaps: [cur],
    metas: [{ v: m.v + 1, schema: m.schema, snaps: [cur.id], cur: cur.id }],
    log: [
      `EXPIRE SNAPSHOTS：舊 snapshot 冇晒，${gone} 個再冇人指住嘅 file 先至真正由 bucket 刪走。慳返 storage 費，但亦都返唔到去嗰啲時間點。`,
      `EXPIRE SNAPSHOTS: older snapshots are gone and the ${gone} file(s) nothing points at were physically deleted from the bucket. Storage is reclaimed, and those points in time are no longer reachable.`,
    ],
  };
}

function iceInit(): ITable {
  const empty: ITable = {
    files: [], mans: [], snaps: [], nf: 0, nm: 0, ns: 0, metas: [{ v: 1, schema: 0, snaps: [], cur: null }], log: ['', ''],
  };
  const t = iceAppend(empty);
  return { ...t, log: ['表啱啱建立，並且寫入咗第一批 1,000 行。試吓撳下面嘅操作。', 'The table was just created and the first 1,000 rows were appended. Try the operations below.'] };
}

function Layer({ label, hint, children }: { label: string; hint: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1.5 border-t border-rule2 py-2.5 first:border-0 sm:grid-cols-[150px_1fr] sm:gap-3">
      <div>
        <div className="text-[12.5px] font-semibold text-fg">{label}</div>
        <div className="text-[11.5px] leading-snug text-fg3">{hint}</div>
      </div>
      <div className="flex flex-wrap items-start gap-1.5">{children}</div>
    </div>
  );
}

function Chip({ on, children, onClick, tone }: { on: boolean; children: React.ReactNode; onClick?: () => void; tone?: 'del' }) {
  const cls = cx('gc-mono rounded-md border px-2 py-1 text-left text-[11.5px] leading-snug transition-colors',
    on ? (tone === 'del' ? 'border-warn/50 bg-warnsoft text-fg' : 'border-brand/50 bg-brandsoft text-fg') : 'border-rule2 bg-panel text-fg4');
  return onClick ? <button type="button" onClick={onClick} className={cx(cls, 'hover:border-brand')}>{children}</button> : <div className={cls}>{children}</div>;
}

function Iceberg() {
  const z = useZ();
  const lang = useLang();
  const [t, setT] = useState<ITable>(iceInit);
  const [mode, setMode] = useState<'mor' | 'cow'>('mor');
  const [view, setView] = useState<number | null>(null);

  const m = lastMeta(t);
  const viewSnap = snapOf(t, view ?? m.cur);
  const r = reach(t, viewSnap);
  const usedFiles = new Set([...r.data, ...r.dels].map((f) => f.id));
  const delMansInView = new Set(r.mans);
  const stored = t.files.filter((f) => f.kind === 'data').reduce((a, f) => a + f.rows, 0);
  const schemaId = view != null && viewSnap ? viewSnap.schema : m.schema;
  const cols = ICE_COLS.slice(0, BASE_COLS + schemaId);
  const canDelete = !!iceTarget(t);
  const canEvolve = BASE_COLS + m.schema < ICE_COLS.length;
  const apply = (fn: (x: ITable) => ITable) => { setT(fn); setView(null); };

  return (
    <Panel>
      <Head title={z('Iceberg 表嘅內部：metadata 樹 + 唔會改嘅 file', 'Inside an Iceberg table: a metadata tree over immutable files')} />
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" variant="primary" onClick={() => apply(iceAppend)}>{z('＋ Append 1,000 行', '+ Append 1,000 rows')}</Button>
        <Button size="sm" disabled={!canDelete} onClick={() => apply((x) => iceDelete(x, mode))}>{z('刪除 100 行', 'Delete 100 rows')}</Button>
        <Segmented size="sm" value={mode} onChange={setMode} options={[{ value: 'mor', label: 'merge-on-read' }, { value: 'cow', label: 'copy-on-write' }]} />
        <Button size="sm" disabled={!canEvolve} onClick={() => apply(iceEvolve)}>{z('改 schema（加欄）', 'Evolve schema (add column)')}</Button>
        <Button size="sm" disabled={t.snaps.length < 2} onClick={() => apply(iceExpire)}>{z('Expire 舊 snapshot', 'Expire old snapshots')}</Button>
        <Button size="sm" variant="ghost" onClick={() => { setT(iceInit()); setView(null); }}>{z('重設', 'Reset')}</Button>
      </div>

      <div className="mt-3 rounded-lg bg-well px-3 py-2 text-[12.5px] leading-[1.6] text-fg2">{t.log[lang === 'zh' ? 0 : 1]}</div>

      <div className="mt-3 rounded-lg border border-rule2 px-3">
        <Layer label="Catalog" hint={z('每 張 table 一個指針；commit = 原子切換呢個指針', 'One pointer per table; a commit is an atomic swap of it')}>
          <Chip on>db.payments → v{m.v}.metadata.json</Chip>
        </Layer>
        <Layer label="metadata.json" hint={z('schema、partition spec、snapshot 清單', 'Schemas, partition spec, the list of snapshots')}>
          {t.metas.map((x) => (
            <Chip key={x.v} on={x.v === m.v}>v{x.v}.metadata.json<br />schema #{x.schema} · {x.snaps.length ? x.snaps.map((s) => `S${s}`).join(' ') : z('未有 snapshot', 'no snapshots')}</Chip>
          ))}
        </Layer>
        <Layer label={z('Snapshot（manifest list）', 'Snapshots (manifest lists)')} hint={z('撳一個 = time travel 去嗰個版本', 'Click one = time travel to that version')}>
          {t.snaps.map((s) => (
            <Chip key={s.id} on={viewSnap?.id === s.id} onClick={() => setView(s.id === m.cur ? null : s.id)}>
              S{s.id} · {s.op}{s.id === m.cur ? z('（現行）', ' (current)') : ''}<br />snap-{s.id}.avro → {s.mans.join(', ')}
            </Chip>
          ))}
        </Layer>
        <Layer label="Manifests" hint={z('每個列出一批 file 同佢哋每欄嘅 min/max', 'Each lists data files with per-column min/max stats')}>
          {t.mans.map((x) => <Chip key={x.id} on={delMansInView.has(x.id)} tone={x.kind === 'del' ? 'del' : undefined}>{x.id}.avro → {x.files.join(', ')}</Chip>)}
        </Layer>
        <Layer label={z('Data file （Parquet）', 'Data files (Parquet)')} hint={z('喺 object storage；寫咗就唔會改', 'In object storage; never modified once written')}>
          {t.files.map((f) => (
            <Chip key={f.id} on={usedFiles.has(f.id)} tone={f.kind === 'del' ? 'del' : undefined}>
              {f.id}.parquet<br />
              {f.kind === 'data' ? `${fmt.num(f.rows)} ${z('行', 'rows')} · schema #${f.schema}` : `−${f.rows} ${z('行，對', 'rows of')} ${f.target}`}
            </Chip>
          ))}
        </Layer>
      </div>

      <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
        <Stat label={view != null ? z(`Reader 喺 S${view}（time travel）睇到`, `A reader at S${view} (time travel) sees`) : z('Reader 喺現行 snapshot 睇到', 'A reader at the current snapshot sees')}
          value={`${fmt.num(r.rows)} ${z('行', 'rows')}`}
          sub={`= Σ data (${r.data.map((f) => fmt.num(f.rows)).join(' + ') || 0}) − Σ deletes (${r.dels.reduce((a, f) => a + f.rows, 0)})`} />
        <Stat label={z('Bucket 入面實際 storage', 'Physically stored in the bucket')} value={`${fmt.num(stored)} ${z('行', 'rows')}`}
          sub={z(`${t.files.length} 個 file；多出嚟嗰啲係舊版本，expire 先會消失`, `${t.files.length} files; the surplus is old versions, gone only after expiry`)}
          tone={stored > r.rows * 1.5 ? 'warn' : undefined} />
        <Stat label={z('呢個 snapshot 用嘅 schema', 'Schema used at this snapshot')} value={`#${schemaId}`} sub={cols.join(', ')} />
      </div>
      {view != null && <div className="mt-2"><Button size="sm" onClick={() => setView(null)}>{z('返去現行 snapshot', 'Back to the current snapshot')}</Button></div>}
      <p className="mt-3 text-[12px] leading-[1.6] text-fg3">
        {z('有顏色 = 呢個 reader 行到嘅路徑；灰色 = 仲喺 bucket 但呢個版本唔用。簡化咗：每個 manifest 只列一個 file （真實會列幾百至幾千個），每次固定加 1,000 行、刪 100 行；time travel 經現行 metadata.json 嘅 snapshot 清單搵返舊 snapshot。',
          'Coloured = the path this reader walks; grey = still in the bucket but unused by this version. Simplified: one file per manifest (real manifests list hundreds to thousands), fixed 1,000-row appends and 100-row deletes; time travel finds the old snapshot through the snapshot list in the current metadata.json.')}
      </p>
    </Panel>
  );
}

/* =====================================================================
   2. storagecompute — coupled nodes vs separate storage + elastic compute
   ===================================================================== */

const NODE_TB = 10; const NODE_HR = 2.0; const ST_TB_MONTH = 20; const CU_HR = 2.5; const MONTH_H = 730;

function Meter({ label, frac, text }: { label: string; frac: number; text: string }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-2 text-[12px]"><span className="text-fg2">{label}</span><span className="gc-num font-semibold text-fg">{text}</span></div>
      <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-well"><div className="h-full rounded-full bg-brand" style={{ width: `${Math.min(100, Math.max(0, frac * 100))}%` }} /></div>
    </div>
  );
}

function StorageCompute() {
  const z = useZ();
  const [tb, setTb] = useState(200);
  const [peak, setPeak] = useState(8);
  const [busy, setBusy] = useState(6);

  const byData = Math.ceil(tb / NODE_TB);
  const nodes = Math.max(byData, peak);
  const coupled = nodes * NODE_HR * MONTH_H;
  const sepStorage = tb * ST_TB_MONTH;
  const sepCompute = peak * CU_HR * MONTH_H * (busy / 24);
  const sep = sepStorage + sepCompute;
  const computeUse = (peak * busy) / (nodes * 24);
  const storageUse = tb / (nodes * NODE_TB);
  const driver = byData > peak ? 'data' : byData < peak ? 'load' : 'both';
  const start = 9; // busy hours start at 09:00 in the strip

  return (
    <Panel>
      <Head title={z('Storage 同 compute：綁埋一齊 vs 分開', 'Storage and compute: coupled vs separated')} />
      <div className="grid gap-4 sm:grid-cols-3">
        <Slider label={z('Data 量', 'Data volume')} value={tb} onChange={setTb} min={10} max={1000} step={10} format={(v) => `${fmt.num(v)} TB`} />
        <Slider label={z('高峰時需要嘅 compute 單位', 'Compute units needed at peak')} value={peak} onChange={setPeak} min={1} max={64} format={(v) => `${v}`} hint={z('1 單位 ≈ 一部 node 嘅 CPU', '1 unit ≈ the CPU of one node')} />
        <Slider label={z('每日有 query 嘅鐘數', 'Hours per day with queries running')} value={busy} onChange={setBusy} min={1} max={24} format={(v) => `${v} h`} />
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-rule2 p-3.5">
          <div className="text-[13px] font-semibold text-fg">{z('A · 綁埋（shared-nothing MPP node）', 'A · Coupled (shared-nothing MPP nodes)')}</div>
          <div className="mt-1 text-[12.5px] leading-[1.6] text-fg2">
            {z(`要 ${nodes} 部 node，全部 24×7 開住。`, `${nodes} nodes, all running 24×7. `)}
            {driver === 'data' && z(`大細由 data 量決定：為咗放得落 ${fmt.num(tb)} TB，你被迫買多 ${nodes - peak} 部 node 嘅 CPU。`, `Sized by data: to hold ${fmt.num(tb)} TB you are forced to buy the CPU of ${nodes - peak} extra nodes.`)}
            {driver === 'load' && z(`大細由 query 高峰決定：為咗 ${peak} 單位 compute，你買多咗 ${fmt.num(nodes * NODE_TB - tb)} TB 空置硬碟。`, `Sized by peak load: to get ${peak} compute units you bought ${fmt.num(nodes * NODE_TB - tb)} TB of empty disk.`)}
            {driver === 'both' && z('Data 量同高峰啱啱好一樣大，呢個係少見嘅巧合。', 'Data and peak load happen to need the same node count, a rare coincidence.')}
          </div>
          <div className="mt-3 space-y-2.5">
            <Meter label={z('硬碟用咗', 'Disk in use')} frac={storageUse} text={fmt.pct(storageUse)} />
            <Meter label={z('CPU 用咗（全月計）', 'CPU in use (over the month)')} frac={computeUse} text={fmt.pct(computeUse)} />
          </div>
          <div className="mt-3"><Stat label={z('每月成本', 'Monthly cost')} value={fmt.usd(coupled)} sub={z(`閒置 CPU：${fmt.pct(1 - computeUse)}，照樣俾錢`, `Idle CPU: ${fmt.pct(1 - computeUse)}, paid for anyway`)} tone={1 - computeUse > 0.6 ? 'bad' : undefined} /></div>
        </div>

        <div className="rounded-lg border border-rule2 p-3.5">
          <div className="text-[13px] font-semibold text-fg">{z('B · 分開（object storage + 彈性 compute）', 'B · Separated (object storage + elastic compute)')}</div>
          <div className="mt-1 text-[12.5px] leading-[1.6] text-fg2">
            {z(`Data 放喺 object storage 按 TB 計；compute ${peak} 單位只喺有 query 嗰 ${busy} 個鐘開，其餘時間縮到零。`, `Data sits in object storage billed per TB; ${peak} compute units run only for the ${busy} busy hours and scale to zero otherwise.`)}
          </div>
          <div className="mt-3">
            <div className="text-[12px] text-fg2">{z('一日 24 個鐘：compute 開（深色）／熄（淺色）', '24 hours: compute on (solid) / off (pale)')}</div>
            <div className="mt-1 flex gap-px">
              {Array.from({ length: 24 }, (_, h) => {
                const on = busy === 24 || ((h - start + 24) % 24) < busy;
                return <div key={h} title={`${String(h).padStart(2, '0')}:00`} className={cx('h-5 flex-1 rounded-[2px]', on ? 'bg-brand' : 'bg-well')} />;
              })}
            </div>
            <div className="gc-num mt-0.5 flex justify-between text-[10.5px] text-fg4"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>
          </div>
          <div className="mt-3"><Stat label={z('每月成本', 'Monthly cost')} value={fmt.usd(sep)} sub={`${z('Storage', 'storage')} ${fmt.usd(sepStorage)} + ${z('Compute', 'compute')} ${fmt.usd(sepCompute)}`} tone={sep < coupled ? 'ok' : 'warn'} /></div>
        </div>
      </div>

      <div className="mt-4">
        <Bars data={[{ name: z('A 綁埋', 'A coupled'), nodes: coupled }, { name: z('B 分開', 'B separated'), storage: sepStorage, compute: sepCompute }]} x="name" stacked height={200} fmt={fmt.usdK}
          series={[{ key: 'nodes', label: z('Node（storage＋compute 一齊買）', 'Nodes (storage + compute bundled)') }, { key: 'storage', label: z('Object storage', 'Object storage') }, { key: 'compute', label: z('彈性 compute', 'Elastic compute') }]} />
      </div>
      <div className="mt-2 rounded-lg bg-well px-3 py-2 text-[12.5px] leading-[1.6] text-fg2">
        {sep < coupled
          ? z(`分開平 ${fmt.pct(1 - sep / coupled)}。差距主要嚟自閒置：綁埋嘅 CPU 有 ${fmt.pct(1 - computeUse)} 時間冇嘢做。`, `Separated is ${fmt.pct(1 - sep / coupled)} cheaper. The gap is mostly idle time: the coupled CPUs do nothing ${fmt.pct(1 - computeUse)} of the month.`)
          : z(`今次綁埋反而平 ${fmt.pct(1 - coupled / sep)}：負載差唔多 24×7 兼且 data 唔多，彈性 compute 每個鐘貴 25% 就唔抵。呢個就係點解穩定負載會買 commitment／reservation capacity。`, `Here coupled is ${fmt.pct(1 - coupled / sep)} cheaper: the load is near 24×7 and data is small, so paying 25% more per elastic hour does not pay off. This is why steady workloads buy commitments or reserved capacity.`)}
      </div>
      <p className="mt-2 text-[12px] leading-[1.6] text-fg3">
        {z(`示意公式：A = max(⌈TB ÷ ${NODE_TB}⌉, 高峰單位) × $${NODE_HR.toFixed(2)}/h × ${MONTH_H} h。B = TB × $${ST_TB_MONTH}/月 + 高峰單位 × $${CU_HR.toFixed(2)}/h × ${MONTH_H} h × (鐘數 ÷ 24)。價錢係為咗講機制而設，唔係任何產品嘅報價；B 嘅 compute 故意每個鐘貴 25%。`,
          `Illustrative formulas: A = max(⌈TB ÷ ${NODE_TB}⌉, peak units) × $${NODE_HR.toFixed(2)}/h × ${MONTH_H} h. B = TB × $${ST_TB_MONTH}/month + peak units × $${CU_HR.toFixed(2)}/h × ${MONTH_H} h × (hours ÷ 24). Prices are chosen to show the mechanism, not quotes for any product; B's compute is deliberately 25% dearer per hour.`)}
      </p>
    </Panel>
  );
}

/* =====================================================================
   3. etlelt — where raw lands, where the transform runs, the new question
   ===================================================================== */

const ORDERS = [
  { id: 1001, date: '12-01', amount: 120, status: 'paid', device: 'ios', card: '4532…1234' },
  { id: 1002, date: '12-01', amount: 80, status: 'refunded', device: 'android', card: '5500…9981' },
  { id: 1003, date: '12-02', amount: 200, status: 'paid', device: 'web', card: '4024…7766' },
  { id: 1004, date: '12-02', amount: 50, status: 'refunded', device: 'ios', card: '4532…1234' },
  { id: 1005, date: '12-02', amount: 90, status: 'paid', device: 'android', card: '5500…9981' },
];
const DAILY = Array.from(new Set(ORDERS.map((o) => o.date))).map((d) => ({ date: d, paid_total: ORDERS.filter((o) => o.date === d && o.status === 'paid').reduce((a, o) => a + o.amount, 0) }));
const BY_DEVICE = Array.from(new Set(ORDERS.map((o) => o.device))).map((d) => {
  const all = ORDERS.filter((o) => o.device === d);
  return { device: d, orders: all.length, refund_rate: fmt.pct(all.filter((o) => o.status === 'refunded').length / all.length) };
});

function Mini({ name, rows, note }: { name: string; rows: Record<string, string | number>[]; note?: string }) {
  const cols = Object.keys(rows[0] ?? {});
  return (
    <div className="gc-fade mt-2 overflow-x-auto rounded-md border border-rule2 bg-canvas">
      <div className="gc-mono border-b border-rule2 px-2 py-1 text-[11px] font-semibold text-fg">{name}</div>
      <table className="gc-mono w-full text-left text-[10.5px] leading-[1.5] text-fg2">
        <thead><tr>{cols.map((c) => <th key={c} className="px-2 py-0.5 font-medium text-fg3">{c}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i} className="border-t border-rule2">{cols.map((c) => <td key={c} className="px-2 py-0.5 whitespace-nowrap">{r[c]}</td>)}</tr>)}</tbody>
      </table>
      {note && <div className="border-t border-rule2 px-2 py-1 text-[11px] leading-snug text-fg3">{note}</div>}
    </div>
  );
}

function EtlElt() {
  const z = useZ();
  const [mode, setMode] = useState<'etl' | 'elt'>('etl');
  const [step, setStep] = useState(0);
  const etl = mode === 'etl';
  const LAST = 4;

  const steps = etl ? [
    z('起點：訂單喺 app 嘅 database （只保留 90 日）。', 'Start: orders live in the app database (which keeps only 90 days).'),
    z('Extract：ETL server 由 database 抽出原始行，暫時放喺自己嘅 memory／暫存區。', 'Extract: the ETL server pulls raw rows out of the database into its own memory / staging area.'),
    z('Transform（喺倉外面）：ETL server 清洗、aggregation 成每日總額。device 同 card 當時冇人要，喺呢步被丟棄；原始行用完即棄。', 'Transform (outside the warehouse): the ETL server cleans and aggregates to daily totals. Nobody asked for device or card, so they are dropped here; the raw rows are discarded after the job.'),
    z('Load：只有整理好嘅 daily_sales 入倉。倉細、乾淨、冇敏感資料。', 'Load: only the finished daily_sales table enters the warehouse. Small, clean, no sensitive data.'),
    z('新問題：「過去一年每種 device 嘅退款率？」倉入面冇 device 呢欄。要改 ETL job、重新抽數，而源頭只剩 90 日。結果：幾個星期工程，兼且得返 90 日歷史。', 'New question: "refund rate by device for the past year?" The warehouse never received device. The ETL job must be changed and data re-extracted, and the source only has 90 days left. Result: weeks of engineering and only 90 days of history.'),
  ] : [
    z('起點：訂單喺 app 嘅 database （只保留 90 日）。', 'Start: orders live in the app database (which keeps only 90 days).'),
    z('Extract：抽出原始行，唔做任何加工。', 'Extract: pull the raw rows, with no processing.'),
    z('Load：原封不動入倉嘅 raw 區，所有 column 都留低，包括當時冇人要嘅 device 同敏感嘅 card。', 'Load: land them untouched in the warehouse raw zone, every column kept, including device (which nobody asked for) and the sensitive card.'),
    z('Transform（喺倉入面）：用 SQL 喺倉嘅 compute engine 由 raw 砌出 daily_sales。raw 繼續留低。', 'Transform (inside the warehouse): SQL on the warehouse engine builds daily_sales from raw. Raw stays.'),
    z('新問題：「過去一年每種 device 嘅退款率？」raw 一直都有 device，全部歷史都喺度。寫多一條 SQL 就得，以鐘計。', 'New question: "refund rate by device for the past year?" Raw has had device all along, for all history. One more SQL model, done in hours.'),
  ];

  const active = etl ? [0, 1, 1, 2, 0][step] : [0, 0, 1, 2, 2][step];
  const lanes = etl
    ? [z('源頭 database', 'Source database'), z('ETL server（獨立機器）', 'ETL server (separate machines)'), z('Data warehouse', 'Warehouse')]
    : [z('源頭 database', 'Source database'), z('Data warehouse · raw 區', 'Warehouse · raw zone'), z('Data warehouse · mart 區', 'Warehouse · marts')];
  const raw = ORDERS.map((o) => ({ ...o }));

  return (
    <Panel>
      <Head title={z('ETL 對 ELT：原始 data 落喺邊？transformation 喺邊度行？', 'ETL vs ELT: where does raw data land, and where does the transform run?')} badge={z('示意 data', 'Illustrative data')} />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Segmented value={mode} onChange={setMode} options={[{ value: 'etl', label: 'ETL' }, { value: 'elt', label: 'ELT' }]} />
        <div className="flex items-center gap-1.5">
          <Button size="sm" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>{z('上一步', 'Back')}</Button>
          <Button size="sm" variant="primary" disabled={step === LAST} onClick={() => setStep((s) => s + 1)}>{step === LAST - 1 ? z('業務問新問題 →', 'Business asks a new question →') : z('下一步 →', 'Next →')}</Button>
          <Button size="sm" variant="ghost" onClick={() => setStep(0)}>{z('重設', 'Reset')}</Button>
        </div>
      </div>
      <div className={cx('mt-3 rounded-lg px-3 py-2 text-[13px] leading-[1.65]', step === LAST ? (etl ? 'bg-badsoft text-fg' : 'bg-oksoft text-fg') : 'bg-well text-fg2')}>
        <span className="gc-num mr-1.5 font-semibold text-fg">{step + 1}/{LAST + 1}</span>{steps[step]}
      </div>

      <div className="mt-3 grid gap-2.5 md:grid-cols-3">
        {lanes.map((name, i) => (
          <div key={i} className={cx('min-w-0 rounded-lg border p-2.5', active === i ? 'border-brand bg-brandsoft/40' : 'border-rule2 bg-panel')}>
            <div className="text-[12.5px] font-semibold text-fg">{name}</div>
            {i === 0 && <Mini name="app.orders" rows={raw} note={step === LAST ? z('只剩最近 90 日', 'Only the last 90 days remain') : undefined} />}
            {etl && i === 1 && step === 1 && <Mini name={z('暫存：原始行', 'staging: raw rows')} rows={raw} />}
            {etl && i === 1 && step >= 2 && <Mini name="daily_sales" rows={DAILY} note={z('device、card 已丟棄；原始行已刪', 'device and card dropped; raw rows deleted')} />}
            {etl && i === 2 && step >= 3 && <Mini name="dw.daily_sales" rows={DAILY} note={step === LAST ? z('冇 device 欄：答唔到', 'No device column: cannot answer') : undefined} />}
            {!etl && i === 1 && step >= 2 && <Mini name="raw.orders" rows={raw} note={z('全部 column、全部歷史；card 係敏感資料，要 masking 同 permission', 'Every column, all history; card is sensitive and needs masking and access policy')} />}
            {!etl && i === 2 && step >= 3 && <Mini name="mart.daily_sales" rows={DAILY} />}
            {!etl && i === 2 && step === LAST && <Mini name="mart.refund_by_device" rows={BY_DEVICE} note={z('由 raw.orders 用 SQL 即刻砌出嚟', 'Built on the spot from raw.orders with SQL')} />}
            {((i === 1 && step < (etl ? 1 : 2)) || (i === 2 && step < 3)) && <div className="mt-2 rounded-md border border-dashed border-rule px-2 py-3 text-center text-[11.5px] text-fg4">{z('未有 data', 'Nothing here yet')}</div>}
          </div>
        ))}
      </div>

      <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
        <Stat label={z('原始 data 落喺', 'Raw data lands in')} value={etl ? z('ETL server（用完即棄）', 'ETL server (then discarded)') : z('Data warehouse raw 區（長期保留）', 'Warehouse raw zone (kept)')} />
        <Stat label={z('Transformation 喺邊度行', 'Transform runs on')} value={etl ? z('獨立 ETL 機器', 'Separate ETL machines') : z('Data warehouse 嘅 engine （SQL）', 'The warehouse engine (SQL)')} />
        <Stat label={z('代價', 'The price')} value={etl ? z('新問題要重做 pipeline', 'New questions need pipeline rework') : z('敏感原始 data 入咗倉', 'Sensitive raw data is in the warehouse')}
          sub={etl ? z('好處：敏感 column 從來冇入倉', 'Upside: sensitive columns never landed') : z('另加 raw storage 費同 governance 工作', 'Plus raw storage cost and governance work')} tone="warn" />
      </div>
      <p className="mt-2 text-[12px] leading-[1.6] text-fg3">
        {z('daily_sales 同 refund_by_device 係由上面五行訂單 real-time 計出嚟：paid_total = Σ amount（status = paid）；refund_rate = 退款單數 ÷ 總單數。',
          'daily_sales and refund_by_device are computed live from the five orders shown: paid_total = Σ amount where status = paid; refund_rate = refunded orders ÷ all orders.')}
      </p>
    </Panel>
  );
}

/* =====================================================================
   4. batchstream — event time vs arrival time, three processing styles
   ===================================================================== */

/** [event time, arrival time] in hours of the day; 25 = 01:00 next day. */
const EVENTS: [number, number][] = [
  [8.3, 8.31], [8.9, 8.91], [9.5, 11.2], [9.8, 9.81], [10.4, 10.41], [11.1, 11.11], [11.7, 11.71], [12.2, 12.21],
  [12.6, 12.61], [13.2, 13.9], [13.5, 13.51], [14.3, 14.31], [15.1, 15.11], [15.7, 18.5], [16.2, 16.21], [16.9, 16.91],
  [17.4, 17.41], [18.2, 18.21], [18.8, 18.81], [19.4, 25.0], [19.7, 19.71],
];
const T0 = 8; const T1 = 26; const DAY_END = 20; const NIGHTLY = 24;
const hh = (h: number) => { const m = Math.round(h * 60); const d = ((m % 1440) + 1440) % 1440; return `${String(Math.floor(d / 60)).padStart(2, '0')}:${String(d % 60).padStart(2, '0')}${m >= 1440 ? ' +1d' : ''}`; };

type BMode = 'batch' | 'micro' | 'stream';

function BatchStream() {
  const z = useZ();
  const [mode, setMode] = useState<BMode>('batch');
  const [t, setT] = useState(14);
  const [win, setWin] = useState<'1' | '2' | '4'>('2');
  const [every, setEvery] = useState<'15' | '60' | '180'>('60');
  const [late, setLate] = useState(1);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setT((x) => { if (x >= T1) { setPlaying(false); return T1; } return Math.min(T1, Math.round((x + 0.1) * 10) / 10); }), 90);
    return () => window.clearInterval(id);
  }, [playing]);

  const W = Number(win); const I = Number(every) / 60;
  const winEnd = (e: number) => T0 + (Math.floor((e - T0) / W) + 1) * W;
  const cutoff = mode === 'batch' ? (t >= NIGHTLY ? NIGHTLY : -1) : mode === 'micro' ? T0 + Math.floor((t - T0) / I) * I : t;

  const state = EVENTS.map(([e, a]) => {
    if (a > t) return e <= t ? 'transit' : 'future';
    if (mode === 'stream') return a <= winEnd(e) + late ? 'counted' : 'dropped';
    if (a <= cutoff) return 'counted';
    return mode === 'batch' && a > NIGHTLY ? 'missed' : 'waiting';
  });

  const happened = EVENTS.filter(([e]) => e <= t).length;
  const counted = state.filter((s) => s === 'counted').length;
  const dropped = state.filter((s) => s === 'dropped' || s === 'missed').length;
  const windows = Array.from({ length: (DAY_END - T0) / W }, (_, i) => {
    const s = T0 + i * W; const idx = EVENTS.map((ev, k) => (ev[0] >= s && ev[0] < s + W ? k : -1)).filter((k) => k >= 0);
    return { s, e: s + W, truth: idx.length, got: idx.filter((k) => state[k] === 'counted').length, final: mode === 'stream' ? t >= s + W + late : mode === 'batch' ? t >= NIGHTLY : false };
  });

  const costH = mode === 'batch' ? 0.5 : mode === 'micro' ? (24 / I) * 0.1 : 24;
  const fresh = mode === 'batch' ? z('最差 24 個鐘', 'up to 24 h') : mode === 'micro' ? z(`最差 ${every} 分鐘`, `up to ${every} min`) : z('幾秒', 'seconds');

  const VW = 700; const PL = 34; const PR = 14; const x = (h: number) => PL + ((h - T0) / (T1 - T0)) * (VW - PL - PR);
  const YE = 58; const YA = 122;
  const col = (s: string) => (s === 'counted' ? 'var(--color-ok)' : s === 'dropped' || s === 'missed' ? 'var(--color-bad)' : s === 'future' ? 'var(--color-rule)' : 'var(--color-warn)');
  const runs = mode === 'micro' ? Array.from({ length: Math.floor((T1 - T0) / I) + 1 }, (_, i) => T0 + i * I) : mode === 'batch' ? [NIGHTLY] : [];

  return (
    <Panel>
      <Head title={z('Batch、micro-batch、streaming：同一批 event，三種處理方法', 'Batch, micro-batch, streaming: the same events, three ways to process them')} />
      <div className="flex flex-wrap items-center gap-2">
        <Segmented value={mode} onChange={setMode} options={[{ value: 'batch', label: z('Batch（每晚）', 'Batch (nightly)') }, { value: 'micro', label: 'Micro-batch' }, { value: 'stream', label: 'Streaming' }]} />
        <Button size="sm" variant="primary" onClick={() => { if (t >= T1) setT(T0); setPlaying((p) => !p); }}>{playing ? z('暫停', 'Pause') : z('▶ 播放', '▶ Play')}</Button>
      </div>
      <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Slider label={z('而家嘅時間（拖動）', 'Current time (drag)')} value={t} onChange={(v) => { setPlaying(false); setT(v); }} min={T0} max={T1} step={0.1} format={hh} />
        <div>
          <div className="text-[12.5px] font-medium text-fg2">{z('Window 大細（按 event 時間）', 'Window size (by event time)')}</div>
          <Segmented className="mt-1.5" size="sm" value={win} onChange={setWin} options={[{ value: '1', label: '1 h' }, { value: '2', label: '2 h' }, { value: '4', label: '4 h' }]} />
        </div>
        {mode === 'micro' && (
          <div>
            <div className="text-[12.5px] font-medium text-fg2">{z('每隔幾耐行一次', 'Run every')}</div>
            <Segmented className="mt-1.5" size="sm" value={every} onChange={setEvery} options={[{ value: '15', label: '15 min' }, { value: '60', label: '60 min' }, { value: '180', label: '3 h' }]} />
          </div>
        )}
        {mode === 'stream' && <Slider label={z('容許遲到（allowed lateness）', 'Allowed lateness')} value={late} onChange={setLate} min={0} max={6} step={0.5} format={(v) => `${v} h`} hint={z('window 完咗之後再等幾耐先定案', 'How long a window stays open after it ends')} />}
      </div>

      <div className="mt-3 overflow-x-auto rounded-lg border border-rule2 bg-panel">
        <svg viewBox={`0 0 ${VW} 196`} style={{ minWidth: 620, width: '100%', display: 'block' }} role="img" aria-label="timeline">
          {windows.map((w, i) => (
            <g key={w.s}>
              <rect x={x(w.s)} y={30} width={x(w.e) - x(w.s)} height={52} fill={i % 2 ? 'var(--color-well)' : 'var(--color-canvas)'} stroke="var(--color-rule)" strokeWidth={0.5} />
              <text x={(x(w.s) + x(w.e)) / 2} y={24} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={w.got === w.truth && w.final ? 'var(--color-fg)' : 'var(--color-fg3)'}>
                {w.got}/{w.truth}{w.final ? ' ✓' : ''}
              </text>
            </g>
          ))}
          <text x={4} y={YE + 3.5} fontSize={10} fill="var(--color-fg3)">{z('發生', 'event')}</text>
          <text x={4} y={YA + 3.5} fontSize={10} fill="var(--color-fg3)">{z('到達', 'arrive')}</text>
          <line x1={PL} x2={VW - PR} y1={YA} y2={YA} stroke="var(--color-rule)" />
          {runs.map((r) => <line key={r} x1={x(r)} x2={x(r)} y1={YA - 9} y2={YA + 9} stroke="var(--color-fg3)" strokeWidth={r <= t ? 1.6 : 0.8} opacity={r <= t ? 1 : 0.45} />)}
          {mode === 'batch' && <text x={x(NIGHTLY)} y={YA + 22} textAnchor="middle" fontSize={10} fill="var(--color-fg3)">{z('每晚 job', 'nightly job')}</text>}
          {EVENTS.map(([e, a], i) => (
            <g key={i} opacity={state[i] === 'future' ? 0.5 : 1}>
              <line x1={x(e)} y1={YE} x2={x(a)} y2={YA} stroke={a - e > 0.2 ? col(state[i]) : 'var(--color-rule)'} strokeWidth={a - e > 0.2 ? 1.2 : 0.8} strokeDasharray={a - e > 0.2 ? '3 3' : undefined} />
              <circle cx={x(e)} cy={YE} r={4.2} fill={col(state[i])} />
              {a <= t && <circle cx={x(a)} cy={YA} r={3} fill="var(--color-canvas)" stroke={col(state[i])} strokeWidth={1.6} />}
            </g>
          ))}
          <line x1={x(t)} x2={x(t)} y1={12} y2={150} stroke="var(--color-brand)" strokeWidth={1.6} />
          <text x={Math.min(x(t) + 4, VW - 44)} y={148} fontSize={10.5} fontWeight={600} fill="var(--color-fg)">{hh(t)}</text>
          {Array.from({ length: (T1 - T0) / 2 + 1 }, (_, i) => T0 + i * 2).map((h) => (
            <g key={h}><line x1={x(h)} x2={x(h)} y1={160} y2={164} stroke="var(--color-fg4)" /><text x={x(h)} y={177} textAnchor="middle" fontSize={10} fill="var(--color-fg3)">{hh(h)}</text></g>
          ))}
          <line x1={PL} x2={VW - PR} y1={160} y2={160} stroke="var(--color-rule)" />
        </svg>
        <div className="flex flex-wrap gap-x-4 gap-y-1 border-t border-rule2 px-3 py-2 text-[11.5px] text-fg3">
          {([['counted', z('已計入結果', 'in the result')], ['waiting', z('已到達，等緊下一次 run／仲喺路上', 'arrived, waiting for a run / still in transit')], ['dropped', z('太遲：被丟棄或者錯過今晚', 'too late: dropped or missed tonight')]] as const).map(([k, l]) => (
            <span key={k} className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full" style={{ background: col(k) }} />{l}</span>
          ))}
          <span>{z('虛線 = 遲到嘅 event；頂部數字 = 每個 window 已計入／真實數目，✓ = 已定案', 'dashed = a late event; top numbers = counted / true per window, ✓ = final')}</span>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        <Stat label={z('結果新鮮度', 'Result freshness')} value={fresh} />
        <Stat label={z('已發生 → 已計入', 'Happened → counted')} value={`${happened} → ${counted}`} sub={z(`而家 dashboard 少咗 ${happened - counted} 單`, `the dashboard is ${happened - counted} event(s) behind`)} tone={happened - counted > 3 ? 'warn' : undefined} />
        <Stat label={z('遲到而冇計入', 'Late and not counted')} value={dropped} tone={dropped ? 'bad' : 'ok'}
          sub={mode === 'stream' ? z('遲過 window 結束 + 容許遲到', 'later than window end + allowed lateness') : mode === 'batch' ? z('要等聽晚再行或者 backfill', 'needs tomorrow\'s run or a backfill') : z('下一次 run 會重算返', 'the next run recomputes it')} />
        <Stat label={z('Compute 時數／日（示意）', 'Compute-hours / day (illus.)')} value={`${costH.toFixed(1)} h`}
          sub={mode === 'batch' ? '1 run × 0.5 h' : mode === 'micro' ? `${Math.round(24 / I)} runs × 0.1 h` : z('長開：24 h', 'always on: 24 h')} />
      </div>
      <p className="mt-2 text-[12px] leading-[1.6] text-fg3">
        {mode === 'batch' && z('Batch：全日冇結果，24:00 一次過計。當日遲到嘅 event （09:30 嗰單 11:12 先到）自然計埋；但 19:24 嗰單要到第二日 01:00 先到，今晚嘅數就係錯，要靠重跑／backfill 修正。',
          'Batch: no result all day, one computation at 24:00. Events that were late within the day (the 09:30 one arriving 11:12) are simply included; but the 19:24 event arrives at 01:00 next day, so tonight\'s number is wrong until a re-run or backfill.')}
        {mode === 'micro' && z('Micro-batch：每隔一段時間行一次細 batch；每次 run 重算有新 data 嘅 window（idempotent 覆寫），所以遲到嘅 event 喺下一次 run 會補返。行得越密越新鮮，但每次 run 都有啟動成本。',
          'Micro-batch: a small batch at a fixed interval; each run recomputes the windows that received new data (an idempotent overwrite), so late events are picked up on the next run. Shorter intervals are fresher, but every run pays start-up overhead.')}
        {mode === 'stream' && z('Streaming：每件 event 一到就更新所屬 window（按 event 時間，唔係到達時間）。Window 喺「結束 + 容許遲到」先定案；之後先到嘅 event 會被丟棄（或者送去 dead-letter 另外處理）。容許遲到越長越準，但要保留更耐嘅 state，亦都更遲先有定案數字。',
          'Streaming: each event updates its window on arrival (by event time, not arrival time). A window becomes final at "end + allowed lateness"; events arriving after that are dropped (or sent to a dead-letter path). Longer allowed lateness is more accurate, but holds state longer and delays the final number.')}
        {' '}{z('成本公式係示意：compute 時數 = run 次數 × 每次時長；streaming 當一部 worker 長開。', 'The cost formula is illustrative: compute-hours = runs × duration per run; streaming is modelled as one worker always on.')}
      </p>
    </Panel>
  );
}

/* =====================================================================
   5. dagrun — orchestration: dependencies, retries, resume from failure
   ===================================================================== */

type TStatus = 'none' | 'success' | 'retry' | 'failed' | 'upstream_failed';
const TASKS: { id: string; col: number; row: number; up: string[]; where: [string, string] }[] = [
  { id: 'extract_orders', col: 0, row: 0, up: [], where: ['Ingestion 工具', 'ingestion tool'] },
  { id: 'extract_payments', col: 0, row: 1, up: [], where: ['支付商 API', 'payment API'] },
  { id: 'build_staging', col: 1, row: 0.5, up: ['extract_orders', 'extract_payments'], where: ['倉內 SQL', 'SQL in warehouse'] },
  { id: 'quality_check', col: 2, row: 0.5, up: ['build_staging'], where: ['倉內 SQL', 'SQL in warehouse'] },
  { id: 'build_marts', col: 3, row: 0.5, up: ['quality_check'], where: ['倉內 SQL', 'SQL in warehouse'] },
  { id: 'refresh_dashboard', col: 4, row: 0, up: ['build_marts'], where: ['BI 工具', 'BI tool'] },
  { id: 'export_finance', col: 4, row: 1, up: ['build_marts'], where: ['File 匯出', 'file export'] },
];
type Fail = 'none' | 'transient' | 'persistent';

function DagRun() {
  const z = useZ();
  const lang = useLang();
  const blank = () => Object.fromEntries(TASKS.map((x) => [x.id, 'none'])) as Record<string, TStatus>;
  const [fail, setFail] = useState<Fail>('transient');
  const [st, setSt] = useState<Record<string, TStatus>>(blank);
  const [runs, setRuns] = useState(0);
  const [msg, setMsg] = useState<[string, string]>(['02:00 到咗。撳「行下一步」睇 orchestrator 點樣按依賴次序觸發 task。', 'It is 02:00. Press "Run next step" to watch the orchestrator trigger tasks in dependency order.']);

  const reset = (f: Fail = fail) => { setFail(f); setSt(blank()); setRuns(0); setMsg(['已重設。', 'Reset.']); };
  const done = TASKS.every((x) => st[x.id] === 'success');
  const stuck = TASKS.some((x) => st[x.id] === 'failed');

  const step = () => {
    const next = { ...st }; let n = 0; let m: [string, string] | null = null;
    for (const x of TASKS) {
      if (st[x.id] === 'retry') { next[x.id] = 'success'; n++; m = [`${x.id}：第 2 次嘗試成功（API 剛才只係超時）。冇人需要起身。`, `${x.id}: attempt 2 succeeded (the API had only timed out). Nobody was paged.`]; continue; }
      if (st[x.id] !== 'none') continue;
      if (!x.up.every((u) => st[u] === 'success')) continue;
      n++;
      if (fail === 'transient' && x.id === 'extract_payments') { next[x.id] = 'retry'; m = ['extract_payments 失敗（API 超時）→ 自動排隊 retry。build_staging 要等，因為佢依賴兩個 extract。', 'extract_payments failed (API timeout) → queued for automatic retry. build_staging waits, because it depends on both extracts.']; }
      else if (fail === 'persistent' && x.id === 'quality_check') { next[x.id] = 'failed'; m = ['quality_check 失敗：今日嘅支付金額有 NULL。retry 幾多次都一樣，所以標記 failed 並發警報。downstream 三個 task 標記為 upstream_failed：冇行過，所以壞 data 去唔到 dashboard 同財務匯出。', 'quality_check failed: today\'s payment amounts contain NULLs. Retrying cannot help, so it is marked failed and an alert fires. The three downstream tasks are marked upstream_failed: they never ran, so bad data did not reach the dashboard or the finance export.']; }
      else next[x.id] = 'success';
    }
    for (const x of TASKS) {
      if (next[x.id] === 'none' && x.up.some((u) => next[u] === 'failed' || next[u] === 'upstream_failed')) next[x.id] = 'upstream_failed';
    }
    setSt(next); setRuns((r) => r + n);
    if (m) setMsg(m);
    else if (TASKS.every((x) => next[x.id] === 'success')) setMsg([`全部完成。總共執行咗 ${runs + n} 次 task。`, `All done. ${runs + n} task executions in total.`]);
    else setMsg(['Upstream 成功，下一批 task 被觸發。', 'Upstream succeeded; the next tasks were triggered.']);
  };
  const fix = () => {
    setSt((s) => Object.fromEntries(TASKS.map((x) => [x.id, s[x.id] === 'failed' || s[x.id] === 'upstream_failed' ? 'none' : s[x.id]])) as Record<string, TStatus>);
    setFail('none');
    setMsg(['源頭 data 修正咗；只清除失敗嘅 task 同佢嘅 downstream。已成功嘅 extract 同 staging 唔使重跑。', 'The source data was fixed; only the failed task and its downstream were cleared. The extracts and staging that already succeeded do not re-run.']);
  };

  const NW = 124; const NH = 40; const X = (c: number) => 8 + c * (NW + 22); const Y = (r: number) => 10 + r * 58;
  const tone: Record<TStatus, { stroke: string; label: [string, string] }> = {
    none: { stroke: 'var(--color-rule)', label: ['等候', 'waiting'] },
    success: { stroke: 'var(--color-ok)', label: ['成功', 'success'] },
    retry: { stroke: 'var(--color-warn)', label: ['Retry 中', 'up for retry'] },
    failed: { stroke: 'var(--color-bad)', label: ['失敗', 'failed'] },
    upstream_failed: { stroke: 'var(--color-fg4)', label: ['Upstream 失敗·冇行', 'upstream failed'] },
  };

  return (
    <Panel>
      <Head title={z('Orchestrator 行一晚：依賴、retry、由失敗位繼續', 'One night with an orchestrator: dependencies, retries, resuming from the failure')} />
      <div className="flex flex-wrap items-center gap-2">
        <Segmented size="sm" value={fail} onChange={(f) => reset(f)} options={[{ value: 'none', label: z('一切順利', 'Nothing fails') }, { value: 'transient', label: z('API 超時（暫時性）', 'API timeout (transient)') }, { value: 'persistent', label: z('壞 data （持續性）', 'Bad data (persistent)') }]} />
        <Button size="sm" variant="primary" disabled={done || stuck} onClick={step}>{z('行下一步', 'Run next step')}</Button>
        {stuck && <Button size="sm" onClick={fix}>{z('修正 data，清除失敗 task', 'Fix data, clear failed tasks')}</Button>}
        <Button size="sm" variant="ghost" onClick={() => reset()}>{z('重設', 'Reset')}</Button>
      </div>
      <div className="mt-3 overflow-x-auto rounded-lg border border-rule2 bg-panel p-1">
        <svg viewBox={`0 0 ${X(4) + NW + 8} 122`} style={{ minWidth: 640, width: '100%', display: 'block' }} role="img" aria-label="DAG">
          {TASKS.flatMap((x) => x.up.map((u) => {
            const a = TASKS.find((k) => k.id === u)!;
            const x1 = X(a.col) + NW; const y1 = Y(a.row) + NH / 2; const x2 = X(x.col); const y2 = Y(x.row) + NH / 2; const mx = (x1 + x2) / 2;
            return <path key={`${u}-${x.id}`} d={`M${x1} ${y1} C${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`} fill="none" stroke="var(--color-fg4)" strokeWidth={1.2} />;
          }))}
          {TASKS.map((x) => (
            <g key={x.id} transform={`translate(${X(x.col)} ${Y(x.row)})`}>
              <rect width={NW} height={NH} rx={7} fill="var(--color-canvas)" stroke={tone[st[x.id]].stroke} strokeWidth={st[x.id] === 'none' ? 1 : 2} />
              <text x={8} y={16} fontSize={10.5} fontWeight={600} fill="var(--color-fg)">{x.id}</text>
              <text x={8} y={31} fontSize={9.5} fill="var(--color-fg3)">{tone[st[x.id]].label[lang === 'zh' ? 0 : 1]} · {x.where[lang === 'zh' ? 0 : 1]}</text>
            </g>
          ))}
        </svg>
      </div>
      <div className="mt-3 rounded-lg bg-well px-3 py-2 text-[12.5px] leading-[1.6] text-fg2">{msg[lang === 'zh' ? 0 : 1]}</div>
      <p className="mt-2 text-[12px] leading-[1.6] text-fg3">
        {z(`已執行 task 次數：${runs}（成功一次過係 7）。每格第二行寫住真正做嘢嘅系統：orchestrator 自己唔處理 data，只係決定「邊個、幾時、之後點」。`,
          `Task executions so far: ${runs} (a clean run is 7). The second line of each box names the system that does the work: the orchestrator processes no data itself, it only decides who runs, when, and what happens next.`)}
      </p>
    </Panel>
  );
}

export const widgets: Record<string, ComponentType<any>> = {
  iceberg: Iceberg,
  storagecompute: StorageCompute,
  etlelt: EtlElt,
  batchstream: BatchStream,
  dagrun: DagRun,
};
