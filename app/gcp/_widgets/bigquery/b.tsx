'use client';
import React, { useMemo, useState } from 'react';
import type { ComponentType, ReactNode } from 'react';
import { Check, Code2, Minus, Rows3, X } from 'lucide-react';
import { useLang } from '@/lib/gcp/store';
import { useQuery, useSqlEngine } from '@/lib/gcp/sql/engine';
import { Button, Panel, Segmented, SimBadge, Slider, Stat, cx, fmt } from '../../_components/ui';
import { Bars, Lines } from '../../_components/charts';

type Row = Record<string, unknown>;
const num = (v: unknown) => (typeof v === 'number' ? v : Number(v ?? 0)) || 0;

/* =====================================================================
   dash-explorer: a mini BI dashboard on pay.* where every tile is a real
   query against the in-browser engine, and every tile can show its SQL
   and five of the raw rows it was computed from.
===================================================================== */

const MONTHS = ['2026-01', '2026-02', '2026-03', '2026-04', '2026-05', '2026-06'];
const MONTH_END: Record<string, string> = { '2026-01': '31', '2026-02': '28', '2026-03': '31', '2026-04': '30', '2026-05': '31', '2026-06': '30' };
const COUNTRIES = ['HK', 'SG', 'ID', 'TH', 'MY', 'PH', 'VN'];
const METHODS = ['card', 'wallet', 'bank_transfer', 'stablecoin'];

/** The shared metric definitions: this object IS the widget's tiny semantic layer. */
const M = {
  volume: `SUM(CASE WHEN t.status <> 'declined' THEN t.amount_usd ELSE 0 END)`,
  approval: `SAFE_DIVIDE(COUNTIF(t.status <> 'declined'), COUNT(*))`,
  fraudBps: `10000 * SAFE_DIVIDE(
    SUM(CASE WHEN t.is_fraud AND t.status <> 'declined' THEN t.amount_usd ELSE 0 END),
    SUM(CASE WHEN t.status <> 'declined' THEN t.amount_usd ELSE 0 END))`,
  fees: `SUM(t.fee_usd)`,
};

function Sel({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: { v: string; l: string }[] }) {
  return (
    <label className="flex min-w-0 flex-col gap-1 text-[11.5px] font-medium text-fg3">
      {label}
      <select value={value} onChange={(e) => onChange(e.target.value)}
        className="h-9 rounded-lg border border-rule bg-canvas px-2 text-[13px] font-medium text-fg">
        {options.map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}
      </select>
    </label>
  );
}

function ResultTable({ rows, format }: { rows: Row[]; format?: Record<string, (v: unknown) => string> }) {
  if (!rows.length) return <div className="text-[12.5px] text-fg3">0 rows</div>;
  const cols = Object.keys(rows[0]);
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-[12px]">
        <thead><tr>{cols.map((c) => <th key={c} className="gc-mono border-b border-rule px-2 py-1.5 text-left font-semibold whitespace-nowrap text-fg3">{c}</th>)}</tr></thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>{cols.map((c) => {
              const v = r[c];
              const s = v == null ? 'NULL' : format?.[c] ? format[c](v) : typeof v === 'number' ? fmt.num(v, 2) : String(v);
              return <td key={c} className={cx('gc-num border-b border-rule2 px-2 py-1.5 whitespace-nowrap', typeof v === 'number' ? 'text-right text-fg' : 'text-fg2')}>{s}</td>;
            })}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function RawPeek({ sql }: { sql: string }) {
  const lang = useLang();
  const { data, error } = useQuery<Row>(sql);
  return (
    <div className="gc-fade mt-2 rounded-lg bg-well p-2.5">
      <div className="mb-1.5 text-[11.5px] text-fg3">{lang === 'zh' ? '同一個 filter 之下，最頭 5 行原始 transaction （圖表上每個數都係由呢類行加出嚟）：' : 'The first 5 raw transactions under the same filters (every number on the tile is added up from rows like these):'}</div>
      <pre className="gc-mono mb-2 overflow-x-auto text-[11.5px] leading-[1.6] whitespace-pre-wrap text-fg3">{sql}</pre>
      {error ? <div className="text-[12px] text-bad">{error}</div> : data ? <ResultTable rows={data} /> : <div className="gc-pulse text-[12px] text-fg3">…</div>}
    </div>
  );
}

function Tile({ title, def, sql, rawSql, children, className }: {
  title: string; def: string; sql: string; rawSql: string; children: (rows: Row[]) => ReactNode; className?: string;
}) {
  const lang = useLang();
  const { data, error, loading } = useQuery<Row>(sql);
  const [showSql, setShowSql] = useState(false);
  const [showRaw, setShowRaw] = useState(false);
  return (
    <div className={cx('flex min-w-0 flex-col rounded-xl border border-rule bg-canvas p-3.5', className)}>
      <div className="text-[12.5px] font-semibold text-fg">{title}</div>
      <div className="mt-0.5 text-[11.5px] leading-snug text-fg3">{def}</div>
      <div className={cx('mt-2.5 min-h-[44px] flex-1 transition-opacity', loading && data && 'opacity-50')}>
        {error ? <div className="rounded-lg bg-badsoft px-2.5 py-2 text-[12px] text-bad">{lang === 'zh' ? 'Query 出錯：' : 'Query failed: '}{error}</div>
          : data ? children(data)
          : <div className="gc-pulse h-10 rounded-lg bg-well" aria-label="loading" />}
      </div>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        <button type="button" aria-expanded={showSql} onClick={() => setShowSql((s) => !s)}
          className={cx('inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11.5px] font-medium', showSql ? 'border-brand bg-brandsoft text-brand' : 'border-rule2 text-fg3 hover:text-fg')}>
          <Code2 className="h-3.5 w-3.5" />{lang === 'zh' ? '睇背後 SQL' : 'SQL behind this tile'}
        </button>
        <button type="button" aria-expanded={showRaw} onClick={() => setShowRaw((s) => !s)}
          className={cx('inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11.5px] font-medium', showRaw ? 'border-brand bg-brandsoft text-brand' : 'border-rule2 text-fg3 hover:text-fg')}>
          <Rows3 className="h-3.5 w-3.5" />{lang === 'zh' ? '睇 5 行原始 data' : 'Peek at 5 raw rows'}
        </button>
      </div>
      {showSql && <pre className="gc-mono gc-fade mt-2 overflow-x-auto rounded-lg bg-well p-2.5 text-[11.5px] leading-[1.6] text-fg">{sql}</pre>}
      {showRaw && <RawPeek sql={rawSql} />}
    </div>
  );
}

function Insight({ children }: { children: ReactNode }) {
  const lang = useLang();
  return <div className="mt-2 rounded-lg bg-well px-2.5 py-2 text-[12px] leading-snug text-fg2"><span className="font-semibold text-fg">{lang === 'zh' ? '由結果讀到：' : 'Read from the result: '}</span>{children}</div>;
}

function DashExplorer() {
  const lang = useLang();
  const zh = lang === 'zh';
  const { state, error, start } = useSqlEngine(false);
  const [country, setCountry] = useState('ALL');
  const [method, setMethod] = useState('ALL');
  const [from, setFrom] = useState(MONTHS[0]);
  const [to, setTo] = useState(MONTHS[5]);
  const [changes, setChanges] = useState(0);
  const bump = <T,>(set: (v: T) => void) => (v: T) => { set(v); setChanges((c) => c + 1); };

  const q = useMemo(() => {
    const where = [`t.txn_date BETWEEN DATE '${from}-01' AND DATE '${to}-${MONTH_END[to]}'`];
    if (country !== 'ALL') where.push(`m.country = '${country}'`);
    if (method !== 'ALL') where.push(`t.method = '${method}'`);
    const base = `FROM pay.merchant_txns AS t\nJOIN pay.merchants AS m ON t.merchant_id = m.merchant_id\nWHERE ${where.join('\n  AND ')}`;
    const raw = (cols: string) => `SELECT ${cols}\n${base}\nORDER BY t.txn_id\nLIMIT 5`;
    return {
      volume: `SELECT ${M.volume} AS volume_usd,\n  COUNT(*) AS txns\n${base}`,
      approval: `SELECT ${M.approval} AS approval_rate,\n  COUNTIF(t.status = 'declined') AS declined,\n  COUNT(*) AS attempts\n${base}`,
      fraud: `SELECT ${M.fraudBps} AS fraud_bps,\n  COUNTIF(t.is_fraud AND t.status <> 'declined') AS fraud_txns\n${base}`,
      fees: `SELECT ${M.fees} AS fee_usd,\n  SAFE_DIVIDE(${M.fees}, ${M.volume}) AS take_rate\n${base}`,
      monthly: `SELECT DATE_TRUNC(t.txn_date, MONTH) AS month,\n  ${M.volume} AS volume_usd\n${base}\nGROUP BY 1\nORDER BY 1`,
      byMethod: `SELECT t.method,\n  ${M.volume} AS volume_usd,\n  SAFE_DIVIDE(${M.fees}, ${M.volume}) AS take_rate\n${base}\nGROUP BY t.method\nORDER BY volume_usd DESC`,
      top: `SELECT m.merchant_name, m.country, m.risk_tier,\n  COUNT(*) AS txns,\n  ${M.volume} AS volume_usd,\n  ${M.approval} AS approval_rate\n${base}\nGROUP BY m.merchant_name, m.country, m.risk_tier\nORDER BY volume_usd DESC\nLIMIT 6`,
      risk: `SELECT m.risk_tier,\n  ${M.fraudBps} AS fraud_bps,\n  ${M.volume} AS volume_usd\n${base}\nGROUP BY m.risk_tier\nORDER BY CASE m.risk_tier WHEN 'low' THEN 1 WHEN 'medium' THEN 2 ELSE 3 END`,
      rawAmt: raw('t.txn_id, t.txn_date, m.country, t.method, t.status, t.amount_usd'),
      rawStatus: raw('t.txn_id, t.txn_date, t.method, t.status'),
      rawFraud: raw('t.txn_id, m.risk_tier, t.status, t.amount_usd, t.is_fraud'),
      rawFee: raw('t.txn_id, t.method, t.status, t.amount_usd, t.fee_usd'),
      rawMerchant: raw('t.txn_id, m.merchant_name, m.country, m.risk_tier, t.status, t.amount_usd'),
    };
  }, [country, method, from, to]);

  if (state !== 'ready') {
    return (
      <Panel className="bg-panel">
        <div className="flex flex-wrap items-center gap-2"><SimBadge>{zh ? '本地 engine · 虛構 data' : 'Local engine · fictional data'}</SimBadge></div>
        <p className="mt-2 max-w-[70ch] text-[13.5px] leading-[1.7] text-fg2">
          {zh ? '呢個 dashboard 入面每一格都係一條真 SQL，喺你個瀏覽器入面嘅analytics engine （唔係 BigQuery）對住 8,000 行虛構 payment transaction 執行。engine 第一次載入要幾秒。'
            : 'Every tile on this dashboard is a real SQL query run by an analytical engine inside your browser (not BigQuery) over 8,000 fictional payment transactions. The engine takes a few seconds to load the first time.'}
        </p>
        {state === 'error' && <div className="mt-2 rounded-lg bg-badsoft px-3 py-2 text-[12.5px] text-bad">{zh ? 'Engine 載入失敗：' : 'The engine failed to load: '}{error}</div>}
        <div className="mt-3">
          {state === 'loading'
            ? <div className="gc-pulse text-[13px] font-medium text-fg3">{zh ? '載入 SQL engine 同 data 中…' : 'Loading the SQL engine and data…'}</div>
            : <Button variant="primary" onClick={start}>{state === 'error' ? (zh ? '再試一次' : 'Try again') : (zh ? '載入 engine，執行 dashboard' : 'Load the engine and run the dashboard')}</Button>}
        </div>
      </Panel>
    );
  }

  const TILES = 8;
  return (
    <Panel className="bg-panel" pad={false}>
      <div className="border-b border-rule2 p-3.5 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-[14px] font-semibold text-fg">{zh ? 'Lotus Pay（虛構）· 支付業務概覽' : 'Lotus Pay (fictional) · payments overview'}</div>
          <SimBadge>{zh ? '本地 engine · 虛構 data' : 'Local engine · fictional data'}</SimBadge>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <Sel label={zh ? 'Merchant 國家／地區' : 'Merchant country'} value={country} onChange={bump(setCountry)} options={[{ v: 'ALL', l: zh ? '全部' : 'All' }, ...COUNTRIES.map((c) => ({ v: c, l: c }))]} />
          <Sel label={zh ? '支付方式' : 'Payment method'} value={method} onChange={bump(setMethod)} options={[{ v: 'ALL', l: zh ? '全部' : 'All' }, ...METHODS.map((c) => ({ v: c, l: c }))]} />
          <Sel label={zh ? '由（月份）' : 'From (month)'} value={from} onChange={bump((v: string) => { setFrom(v); if (v > to) setTo(v); })} options={MONTHS.map((m) => ({ v: m, l: m }))} />
          <Sel label={zh ? '至（月份）' : 'To (month)'} value={to} onChange={bump((v: string) => { setTo(v); if (v < from) setFrom(v); })} options={MONTHS.map((m) => ({ v: m, l: m }))} />
        </div>
        <div className="mt-2.5 text-[12px] leading-snug text-fg3">
          {zh
            ? <>你改咗 filter <b className="gc-num text-fg">{changes}</b> 次，呢個 dashboard 到而家已經發出 <b className="gc-num text-fg">{(changes + 1) * TILES}</b> 條 query （{TILES} 格 × {changes + 1} 次載入）。真 BI 工具都係咁：每格一條 SQL，每個睇嘅人、每次改 filter 都再嚟一轉。</>
            : <>You changed a filter <b className="gc-num text-fg">{changes}</b> time(s); this dashboard has issued <b className="gc-num text-fg">{(changes + 1) * TILES}</b> queries so far ({TILES} tiles × {changes + 1} loads). A real BI tool behaves the same way: one SQL statement per tile, again for every viewer and every filter change.</>}
        </div>
      </div>

      <div className="grid gap-3 p-3.5 sm:grid-cols-2 sm:p-4 lg:grid-cols-4">
        <Tile title={zh ? '支付額（TPV）' : 'Payment volume (TPV)'} def={zh ? '定義：未被 decline 嘅 transaction 金額總和' : 'Definition: sum of amount for transactions that were not declined'} sql={q.volume} rawSql={q.rawAmt}>
          {(r) => <><div className="gc-num text-[24px] font-semibold text-fg">{fmt.usdK(num(r[0]?.volume_usd))}</div><div className="gc-num text-[11.5px] text-fg3">{fmt.num(num(r[0]?.txns))} {zh ? '宗 transaction 嘗試' : 'attempts'}</div></>}
        </Tile>
        <Tile title={zh ? '批核率' : 'Approval rate'} def={zh ? '定義：未被 decline 嘅宗數 ÷ 全部嘗試宗數' : 'Definition: non-declined count ÷ all attempts'} sql={q.approval} rawSql={q.rawStatus}>
          {(r) => <><div className="gc-num text-[24px] font-semibold text-fg">{fmt.pct(num(r[0]?.approval_rate), 1)}</div><div className="gc-num text-[11.5px] text-fg3">{fmt.num(num(r[0]?.declined))} / {fmt.num(num(r[0]?.attempts))} {zh ? '被拒' : 'declined'}</div></>}
        </Tile>
        <Tile title={zh ? 'Fraud 率（bps）' : 'Fraud rate (bps)'} def={zh ? '定義：10,000 × 已過關嘅 fraud 金額 ÷ 支付額' : 'Definition: 10,000 × fraud amount that got through ÷ payment volume'} sql={q.fraud} rawSql={q.rawFraud}>
          {(r) => <><div className="gc-num text-[24px] font-semibold text-fg">{num(r[0]?.fraud_bps).toFixed(1)} <span className="text-[13px] font-medium text-fg3">bps</span></div><div className="gc-num text-[11.5px] text-fg3">{fmt.num(num(r[0]?.fraud_txns))} {zh ? '宗確認 fraud' : 'confirmed fraud txns'}</div></>}
        </Tile>
        <Tile title={zh ? '手續費收入' : 'Fee revenue'} def={zh ? '定義：fee_usd 總和；take rate = 手續費 ÷ 支付額' : 'Definition: sum of fee_usd; take rate = fees ÷ volume'} sql={q.fees} rawSql={q.rawFee}>
          {(r) => <><div className="gc-num text-[24px] font-semibold text-fg">{fmt.usdK(num(r[0]?.fee_usd))}</div><div className="gc-num text-[11.5px] text-fg3">take rate {fmt.pct(num(r[0]?.take_rate), 2)}</div></>}
        </Tile>

        <Tile className="lg:col-span-2" title={zh ? '每月支付額' : 'Monthly payment volume'} def={zh ? '同一個 TPV 定義，按月份 GROUP BY' : 'The same TPV definition, grouped by month'} sql={q.monthly} rawSql={q.rawAmt}>
          {(r) => <Lines height={200} x="month" fmt={fmt.usdK} series={[{ key: 'volume_usd', label: 'TPV' }]} data={r.map((x) => ({ month: String(x.month).slice(0, 7), volume_usd: num(x.volume_usd) }))} />}
        </Tile>
        <Tile className="lg:col-span-2" title={zh ? '支付方式分佈' : 'Volume by payment method'} def={zh ? '同一個 TPV 定義，按 method GROUP BY' : 'The same TPV definition, grouped by method'} sql={q.byMethod} rawSql={q.rawFee}>
          {(r) => {
            const tot = r.reduce((a, x) => a + num(x.volume_usd), 0);
            const best = [...r].sort((a, b) => num(b.take_rate) - num(a.take_rate))[0];
            return <>
              <Bars height={170} x="method" fmt={fmt.usdK} series={[{ key: 'volume_usd', label: 'TPV' }]} data={r.map((x) => ({ method: String(x.method), volume_usd: num(x.volume_usd) }))} />
              {r.length > 0 && tot > 0 && <Insight>{zh
                ? <>{String(r[0].method)} 佔 TPV {fmt.pct(num(r[0].volume_usd) / tot)}；take rate 最高係 {String(best.method)}（{fmt.pct(num(best.take_rate), 2)}）。量最大嗰個唔一定最賺。</>
                : <>{String(r[0].method)} is {fmt.pct(num(r[0].volume_usd) / tot)} of TPV; the highest take rate is {String(best.method)} ({fmt.pct(num(best.take_rate), 2)}). The biggest method is not necessarily the most profitable.</>}</Insight>}
            </>;
          }}
        </Tile>
        <Tile className="lg:col-span-2" title={zh ? '支付額最高嘅 merchant' : 'Top merchants by volume'} def={zh ? 'Fact table JOIN merchant 主檔，再按 merchant GROUP BY' : 'Fact table joined to the merchant master, grouped by merchant'} sql={q.top} rawSql={q.rawMerchant}>
          {(r) => <ResultTable rows={r} format={{ volume_usd: (v) => fmt.usdK(num(v)), approval_rate: (v) => fmt.pct(num(v), 1), txns: (v) => fmt.num(num(v)) }} />}
        </Tile>
        <Tile className="lg:col-span-2" title={zh ? '各風險級別嘅 fraud 率（bps）' : 'Fraud rate by merchant risk tier (bps)'} def={zh ? '同一個 fraud 率定義，按 risk_tier GROUP BY' : 'The same fraud-rate definition, grouped by risk_tier'} sql={q.risk} rawSql={q.rawFraud}>
          {(r) => {
            const lo = r.find((x) => x.risk_tier === 'low'); const hi = r.find((x) => x.risk_tier === 'high');
            const tot = r.reduce((a, x) => a + num(x.volume_usd), 0);
            return <>
              <Bars height={170} x="risk_tier" fmt={(v) => v.toFixed(0)} series={[{ key: 'fraud_bps', label: 'bps' }]} data={r.map((x) => ({ risk_tier: String(x.risk_tier), fraud_bps: num(x.fraud_bps) }))} />
              {lo && hi && num(lo.fraud_bps) > 0 && tot > 0 && <Insight>{zh
                ? <>high 級 merchant fraud 率係 low 級嘅 {(num(hi.fraud_bps) / num(lo.fraud_bps)).toFixed(1)} 倍，但只佔 TPV {fmt.pct(num(hi.volume_usd) / tot)}。可以考慮嘅決定：只對 high 級加強驗證，而唔係全部 merchant 一刀切。</>
                : <>High-tier merchants run {(num(hi.fraud_bps) / num(lo.fraud_bps)).toFixed(1)}× the fraud rate of low-tier ones on only {fmt.pct(num(hi.volume_usd) / tot)} of TPV. A decision this supports: step up verification for the high tier only, not for every merchant.</>}</Insight>}
            </>;
          }}
        </Tile>
      </div>
      <div className="border-t border-rule2 px-4 py-2.5 text-[11.5px] leading-snug text-fg3">
        {zh ? '樣本細（8,000 行），filter 收得愈窄，fraud 率呢類稀有 event 比率就愈跳，呢個係真實分析都要留意嘅小樣本問題。所有數字係虛構。'
          : 'The sample is small (8,000 rows): the narrower the filter, the noisier a rare-event ratio such as fraud rate becomes, which is a real small-sample caveat in any analysis. All numbers are fictional.'}
      </div>
    </Panel>
  );
}

/* =====================================================================
   table-types: where the bytes live, who owns the metadata, who can
   read / write, and which warehouse features survive.
===================================================================== */

type TT = 'native' | 'managed' | 'rest' | 'external';
type Lvl = 'yes' | 'part' | 'no';
interface TypeInfo {
  name: { zh: string; en: string }; bytes: { zh: string; en: string }; meta: { zh: string; en: string };
  engines: { name: string | { zh: string; en: string }; r: Lvl; w: Lvl; note: { zh: string; en: string } }[];
  best: { zh: string; en: string };
}
const TYPES: Record<TT, TypeInfo> = {
  native: {
    name: { zh: 'BigQuery native table', en: 'Native BigQuery table' },
    bytes: { zh: 'BigQuery 自己嘅 storage （Capacitor 欄式 format，放喺 Colossus）。你見唔到 file。', en: 'BigQuery\'s own storage (Capacitor columnar format on Colossus). You never see files.' },
    meta: { zh: 'BigQuery 全權管理：schema、partition、統計、snapshot。', en: 'Fully managed by BigQuery: schema, partitions, statistics, snapshots.' },
    engines: [
      { name: 'BigQuery', r: 'yes', w: 'yes', note: { zh: 'SQL、DML、Storage Write API streaming', en: 'SQL, DML, Storage Write API streaming' } },
      { name: 'Spark / Flink / Trino', r: 'part', w: 'part', note: { zh: '要經 BigQuery Storage Read / Write API（connector），唔可以直接讀 file', en: 'Only through the BigQuery Storage Read / Write API (connectors); no direct file access' } },
    ],
    best: { zh: '大部分分析工作嘅預設：功能最齊、最少運維。代價係 data 用 Google 專有 format。', en: 'The default for most analytics: every feature, least operations. The price is a Google-proprietary format.' },
  },
  managed: {
    name: { zh: 'Iceberg managed table（BigQuery 寫）', en: 'Iceberg managed table (BigQuery writes)' },
    bytes: { zh: '你自己個 Cloud Storage bucket 入面嘅 Parquet file。', en: 'Parquet files in your own Cloud Storage bucket.' },
    meta: { zh: 'BigQuery 管理，並輸出 Iceberg V2 metadata 俾其他 engine 讀。', en: 'Managed by BigQuery, which publishes Iceberg V2 metadata for other engines to read.' },
    engines: [
      { name: 'BigQuery', r: 'yes', w: 'yes', note: { zh: 'DML、streaming 寫入、自動 compaction', en: 'DML, streaming writes, automatic compaction' } },
      { name: 'Spark / Flink / Trino', r: 'yes', w: 'no', note: { zh: '可以讀；寫入只可以經 BigQuery，喺外面改 file 會整壞 張 table', en: 'Read-only; all writes must go through BigQuery, and changing files outside it can break the table' } },
    ],
    best: { zh: '想要 BigQuery 嘅操作體驗，但 data 要以 open format 留喺自己 bucket。', en: 'You want the BigQuery operating experience but need the data in an open format in your own bucket.' },
  },
  rest: {
    name: { zh: 'Iceberg 表（Lakehouse runtime catalog）', en: 'Iceberg table in the Lakehouse runtime catalog' },
    bytes: { zh: '你自己個 Cloud Storage bucket 入面嘅 Parquet file。', en: 'Parquet files in your own Cloud Storage bucket.' },
    meta: { zh: 'Lakehouse runtime catalog（前稱 BigLake metastore），經 Iceberg REST catalog endpoint 對外。', en: 'The Lakehouse runtime catalog (formerly BigLake metastore), exposed through the Iceberg REST catalog endpoint.' },
    engines: [
      { name: 'Spark / Flink / Trino / Hive', r: 'yes', w: 'yes', note: { zh: 'Open source engine 直接讀寫', en: 'Open-source engines read and write directly' } },
      { name: 'BigQuery', r: 'yes', w: 'part', note: { zh: '可以查；由 BigQuery 做 DDL / DML 仲係 Preview', en: 'Can query; DDL / DML from BigQuery is still Preview' } },
    ],
    best: { zh: '多 engine 團隊（Spark 做工程、BigQuery 做分析），一份 data、一個 catalog。', en: 'Multi-engine teams (Spark for engineering, BigQuery for analytics) on one copy of data and one catalog.' },
  },
  external: {
    name: { zh: 'External table（external table）', en: 'External table' },
    bytes: { zh: '原地不動：Cloud Storage 嘅 CSV / JSON / Parquet / ORC / Avro（亦可以係 Bigtable、Google Drive；經 Omni 可以係 S3 / Azure）。', en: 'Left where they are: CSV / JSON / Parquet / ORC / Avro in Cloud Storage (also Bigtable, Google Drive; S3 / Azure through Omni).' },
    meta: { zh: 'BigQuery 只存一個「指去 file 嘅 schema 定義」。file 由邊個寫、幾時變，BigQuery 唔控制。', en: 'BigQuery stores only a schema definition that points at the files. It does not control who writes them or when they change.' },
    engines: [
      { name: 'BigQuery', r: 'yes', w: 'no', note: { zh: '唯讀；每次 query 去讀 file', en: 'Read-only; each query reads the files' } },
      { name: { zh: '寫 file 嘅系統', en: 'Whatever writes the files' }, r: 'yes', w: 'yes', note: { zh: 'BigQuery 唔保證 query 期間嘅 consistency', en: 'BigQuery gives no consistency guarantee while files change' } },
    ],
    best: { zh: '探索、一次過載入、或者 data 真係唔搬得。唔好當佢係生產數倉嘅主力表。', en: 'Exploration, one-off loads, or data that truly cannot move. Not the main tables of a production warehouse.' },
  },
};

const FEATS: { f: { zh: string; en: string }; v: Record<TT, [Lvl, { zh: string; en: string }?]> }[] = [
  { f: { zh: '由 BigQuery 做 DML（UPDATE / MERGE）', en: 'DML from BigQuery (UPDATE / MERGE)' }, v: { native: ['yes'], managed: ['part', { zh: '每 張 table 同一時間一條改動 DML，其餘排隊', en: 'one mutating DML per table at a time; others queue' }], rest: ['part', { zh: 'Preview', en: 'Preview' }], external: ['no', { zh: '唯讀', en: 'read-only' }] } },
  { f: { zh: 'Streaming 寫入', en: 'Streaming ingestion' }, v: { native: ['yes'], managed: ['yes', { zh: 'Iceberg metadata 可能遲最多約 90 分鐘先反映', en: 'Iceberg metadata may lag streamed data by up to ~90 min' }], rest: ['part', { zh: '由 open source engine 寫；Storage Write API 屬 Preview', en: 'via open engines; Storage Write API is Preview' }], external: ['no'] } },
  { f: { zh: 'Partition 同 clustering', en: 'Partitioning and clustering' }, v: { native: ['yes'], managed: ['part', { zh: 'Partition 只限日期時間類欄', en: 'partition columns must be date / time types' }], rest: ['yes', { zh: 'Iceberg 自己嘅 partition', en: 'Iceberg\'s own partitioning' }], external: ['part', { zh: '唔支援 clustering；partition 有限制', en: 'no clustering; limited partitioning' }] } },
  { f: { zh: 'Time travel', en: 'Time travel' }, v: { native: ['yes'], managed: ['yes'], rest: ['yes', { zh: 'Iceberg snapshot', en: 'Iceberg snapshots' }], external: ['no'] } },
  { f: { zh: 'Row / column permission 同 masking', en: 'Row / column security and masking' }, v: { native: ['yes'], managed: ['yes'], rest: ['yes', { zh: 'GA 2026-11-18', en: 'GA 2026-11-18' }], external: ['part', { zh: '要用 connection 建立（Lakehouse／BigLake 表）先有', en: 'only when created with a connection (Lakehouse / BigLake table)' }] } },
  { f: { zh: 'Query 期間 engine 保證讀到一致嘅 snapshot', en: 'Engine guarantees a consistent snapshot during a query' }, v: { native: ['yes'], managed: ['yes'], rest: ['yes', { zh: 'Iceberg snapshot 隔離', en: 'Iceberg snapshot isolation' }], external: ['no', { zh: 'File 中途變咗，結果可能唔可預期', en: 'results can be unpredictable if files change mid-query' }] } },
  { f: { zh: '表 replication、clone、snapshot', en: 'Table copy, clone, snapshot' }, v: { native: ['yes'], managed: ['no', { zh: '亦唔支援 materialized view 同 authorized view', en: 'materialized and authorized views are not supported either' }], rest: ['part', { zh: '用 Iceberg 自己嘅 snapshot／branch 機制', en: 'use Iceberg\'s own snapshot / branch mechanics' }], external: ['no'] } },
  { f: { zh: '其他 engine 唔經 BigQuery 直接讀 file', en: 'Other engines read the files without BigQuery' }, v: { native: ['no'], managed: ['yes'], rest: ['yes'], external: ['yes'] } },
];

function LvlIcon({ l }: { l: Lvl }) {
  return l === 'yes' ? <Check className="h-4 w-4 text-ok" aria-label="yes" /> : l === 'no' ? <X className="h-4 w-4 text-bad" aria-label="no" /> : <Minus className="h-4 w-4 text-warn" aria-label="partial" />;
}

function TableTypes() {
  const lang = useLang();
  const zh = lang === 'zh';
  const [t, setT] = useState<TT>('native');
  const info = TYPES[t];
  const order: TT[] = ['native', 'managed', 'rest', 'external'];
  const short: Record<TT, string> = { native: zh ? 'Native table' : 'Native', managed: zh ? 'Iceberg（BQ 寫）' : 'Iceberg (BQ writes)', rest: zh ? 'Iceberg（開放 catalog）' : 'Iceberg (open catalog)', external: zh ? 'External table' : 'External' };
  const layer = (label: string, color: string, body: ReactNode) => (
    <div className="rounded-lg border border-rule2 bg-canvas p-3" style={{ borderLeft: `3px solid ${color}` }}>
      <div className="text-[11px] font-semibold tracking-wide text-fg3 uppercase">{label}</div>
      <div className="mt-1 text-[13px] leading-[1.6] text-fg2">{body}</div>
    </div>
  );
  return (
    <Panel className="bg-panel">
      <Segmented<TT> value={t} onChange={setT} size="sm" options={order.map((k) => ({ value: k, label: short[k] }))} />
      <div className="mt-3 text-[14.5px] font-semibold text-fg">{info.name[lang]}</div>
      <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
        {layer(zh ? 'Engine：邊個讀、邊個寫' : 'Engines: who reads, who writes', 'var(--color-k-analytics)', (
          <ul className="space-y-1.5">
            {info.engines.map((e, i) => (
              <li key={i}>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-medium text-fg">
                  {typeof e.name === 'string' ? e.name : e.name[lang]}
                  <span className="inline-flex items-center gap-0.5 text-[11.5px] font-normal text-fg3">{zh ? '讀' : 'read'}<LvlIcon l={e.r} /></span>
                  <span className="inline-flex items-center gap-0.5 text-[11.5px] font-normal text-fg3">{zh ? '寫' : 'write'}<LvlIcon l={e.w} /></span>
                </div>
                <div className="text-[12px] leading-snug text-fg3">{e.note[lang]}</div>
              </li>
            ))}
          </ul>
        ))}
        {layer(zh ? 'Metadata：邊個話事' : 'Metadata: who is in charge', 'var(--color-k-gov)', info.meta[lang])}
        {layer(zh ? 'Bytes：data 實際喺邊' : 'Bytes: where the data physically sits', 'var(--color-k-store)', info.bytes[lang])}
      </div>
      <div className="mt-2.5 rounded-lg bg-well px-3 py-2 text-[13px] leading-[1.6] text-fg2"><span className="font-semibold text-fg">{zh ? '幾時揀：' : 'Choose it when: '}</span>{info.best[lang]}</div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full border-collapse text-[12.5px]" style={{ minWidth: 620 }}>
          <thead>
            <tr>
              <th className="border-b border-rule px-2 py-2 text-left font-semibold text-fg3">{zh ? '功能' : 'Capability'}</th>
              {order.map((k) => <th key={k} className={cx('border-b border-rule px-2 py-2 text-left font-semibold', k === t ? 'bg-brandsoft text-fg' : 'text-fg3')}>{short[k]}</th>)}
            </tr>
          </thead>
          <tbody>
            {FEATS.map((row, i) => (
              <tr key={i}>
                <td className="border-b border-rule2 px-2 py-2 text-fg">{row.f[lang]}</td>
                {order.map((k) => {
                  const [l, note] = row.v[k];
                  return <td key={k} className={cx('border-b border-rule2 px-2 py-2 align-top', k === t && 'bg-brandsoft/50')}><LvlIcon l={l} />{note && <div className="mt-0.5 text-[11.5px] leading-snug text-fg3">{note[lang]}</div>}</td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] text-fg3">
        <span className="inline-flex items-center gap-1"><Check className="h-3.5 w-3.5 text-ok" />{zh ? '支援' : 'supported'}</span>
        <span className="inline-flex items-center gap-1"><Minus className="h-3.5 w-3.5 text-warn" />{zh ? '有條件／有限制' : 'conditional / limited'}</span>
        <span className="inline-flex items-center gap-1"><X className="h-3.5 w-3.5 text-bad" />{zh ? '唔支援' : 'not supported'}</span>
        <span>{zh ? '根據 2026-12-12 嘅 Google Cloud 文件；Preview 功能變得快，落 proposal 前要再查。' : 'Per Google Cloud docs on 2026-12-12; Preview features move fast, so re-check before a proposal.'}</span>
      </div>
    </Panel>
  );
}

/* =====================================================================
   bqml-flow: train, evaluate and predict in SQL; data never leaves the
   warehouse. Plus a toy confusion matrix driven by a threshold slider.
===================================================================== */

const BQML_STEPS = [
  {
    key: 'train', fn: 'CREATE MODEL',
    t: { zh: '1. training', en: '1. Train' },
    d: { zh: '一條 SQL 讀取歷史 transaction （已知邊啲係 fraud），喺 BigQuery 入面 training model。model 本身變成 dataset 入面嘅一個物件，同表一樣受 IAM 管。', en: 'One SQL statement reads historical transactions (with known fraud labels) and trains inside BigQuery. The model becomes an object in the dataset, governed by IAM like a table.' },
    sql: `CREATE OR REPLACE MODEL risk.fraud_model
OPTIONS (
  model_type = 'LOGISTIC_REG',
  input_label_cols = ['is_fraud'],
  auto_class_weights = TRUE          -- fraud is rare: re-weight the classes
) AS
SELECT t.amount_usd, t.method, t.currency,
       m.mcc_category, m.country, m.risk_tier,
       EXTRACT(HOUR FROM t.txn_ts) AS txn_hour,
       t.is_fraud
FROM pay.merchant_txns AS t
JOIN pay.merchants AS m USING (merchant_id)
WHERE t.txn_date BETWEEN '2026-01-01' AND '2026-04-30';`,
  },
  {
    key: 'eval', fn: 'ML.EVALUATE',
    t: { zh: '2. 評估', en: '2. Evaluate' },
    d: { zh: '用 model 未見過嘅月份去驗。輸出 precision、recall、ROC AUC 等一行數字。門檻（threshold）係你揀嘅，下面個滑桿就係改呢個參數。', en: 'Score months the model has not seen. The output is one row of precision, recall, ROC AUC and so on. The threshold is your choice; the slider below changes exactly this parameter.' },
    sql: `SELECT precision, recall, roc_auc
FROM ML.EVALUATE(
  MODEL risk.fraud_model,
  (SELECT t.amount_usd, t.method, t.currency,
          m.mcc_category, m.country, m.risk_tier,
          EXTRACT(HOUR FROM t.txn_ts) AS txn_hour,
          t.is_fraud
   FROM pay.merchant_txns AS t
   JOIN pay.merchants AS m USING (merchant_id)
   WHERE t.txn_date BETWEEN '2026-05-01' AND '2026-05-31'),
  STRUCT(0.50 AS threshold));`,
  },
  {
    key: 'predict', fn: 'ML.PREDICT',
    t: { zh: '3. 預測', en: '3. Predict' },
    d: { zh: '對新 transaction 打分，結果直接寫返一 張 table，downstream dashboard、風控規則、agent 即刻用得。全程冇任何一行 data 離開 BigQuery。', en: 'Score new transactions and write the result straight into a table that dashboards, risk rules and agents can use at once. Not one row left BigQuery.' },
    sql: `CREATE OR REPLACE TABLE risk.txn_scores AS
SELECT txn_id,
       predicted_is_fraud,
       (SELECT p.prob FROM UNNEST(predicted_is_fraud_probs) AS p
        WHERE p.label = TRUE) AS fraud_score
FROM ML.PREDICT(
  MODEL risk.fraud_model,
  (SELECT t.txn_id, t.amount_usd, t.method, t.currency,
          m.mcc_category, m.country, m.risk_tier,
          EXTRACT(HOUR FROM t.txn_ts) AS txn_hour
   FROM pay.merchant_txns AS t
   JOIN pay.merchants AS m USING (merchant_id)
   WHERE t.txn_date = '2026-06-30'),
  STRUCT(0.50 AS threshold));`,
  },
];

/** 2,000 toy transactions, 40 of them fraud, with a made-up model score each. */
function toyScores() {
  let a = 20261212;
  const r = () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const out: { fraud: boolean; s: number }[] = [];
  for (let i = 0; i < 2000; i++) {
    const fraud = i < 40;
    out.push({ fraud, s: fraud ? 1 - Math.pow(r(), 1.8) * 0.9 : Math.pow(r(), 10) * 0.95 });
  }
  return out;
}
const COST_MISS = 180; const COST_FALSE = 12;

function BqmlFlow() {
  const lang = useLang();
  const zh = lang === 'zh';
  const [step, setStep] = useState(0);
  const [th, setTh] = useState(0.5);
  const toy = useMemo(toyScores, []);
  const cm = useMemo(() => {
    let tp = 0, fp = 0, fn = 0, tn = 0;
    for (const x of toy) { const pos = x.s >= th; if (x.fraud) { if (pos) tp++; else fn++; } else if (pos) fp++; else tn++; }
    return { tp, fp, fn, tn };
  }, [toy, th]);
  const precision = cm.tp + cm.fp ? cm.tp / (cm.tp + cm.fp) : 0;
  const recall = cm.tp / (cm.tp + cm.fn);
  const cost = cm.fn * COST_MISS + cm.fp * COST_FALSE;
  const s = BQML_STEPS[step];
  const box = (label: string, sub: string, on: boolean, color: string) => (
    <div className={cx('min-w-0 flex-1 rounded-lg border bg-canvas px-2.5 py-2 text-center transition-opacity', on ? 'border-rule' : 'border-rule2 opacity-45')} style={{ borderTop: `3px solid ${color}` }}>
      <div className="text-[12.5px] font-semibold text-fg">{label}</div>
      <div className="gc-mono text-[10.5px] break-words text-fg3">{sub}</div>
    </div>
  );
  const cell = (label: string, n: number, tone: 'ok' | 'bad' | 'warn' | null, hint: string) => (
    <div className={cx('rounded-lg px-3 py-2.5', tone === 'ok' ? 'bg-oksoft' : tone === 'bad' ? 'bg-badsoft' : tone === 'warn' ? 'bg-warnsoft' : 'bg-well')}>
      <div className="text-[11.5px] font-medium text-fg2">{label}</div>
      <div className="gc-num text-[20px] font-semibold text-fg">{fmt.num(n)}</div>
      <div className="text-[11px] leading-snug text-fg3">{hint}</div>
    </div>
  );
  return (
    <Panel className="bg-panel">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Segmented value={String(step)} onChange={(v) => setStep(Number(v))} size="sm" options={BQML_STEPS.map((x, i) => ({ value: String(i), label: x.t[lang] }))} />
        <div className="flex gap-1.5">
          <Button size="sm" disabled={step === 0} onClick={() => setStep(step - 1)}>{zh ? '上一步' : 'Back'}</Button>
          <Button size="sm" variant="primary" disabled={step === 2} onClick={() => setStep(step + 1)}>{zh ? '下一步' : 'Next'}</Button>
        </div>
      </div>

      <div className="mt-3 rounded-xl border-2 border-dashed border-rule p-2.5">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[11.5px] font-semibold text-fg3">
          <span>{zh ? 'BigQuery 範圍之內（同一套 IAM、audit 日誌、所在 region）' : 'Inside BigQuery (same IAM, audit logs and region)'}</span>
          <span className="rounded bg-oksoft px-1.5 py-0.5 text-ok">{zh ? '匯出嘅行數：0' : 'Rows exported: 0'}</span>
        </div>
        <div className="flex items-stretch gap-1.5 text-fg4">
          {box(zh ? '歷史 transaction' : 'History', 'pay.merchant_txns', step <= 1, 'var(--color-k-store)')}
          <span className="self-center">→</span>
          {box(zh ? 'Model' : 'Model', 'risk.fraud_model', true, 'var(--color-k-ai)')}
          <span className="self-center">→</span>
          {box(step === 1 ? (zh ? '評估 metric' : 'Metrics') : (zh ? '分數表' : 'Scores'), step === 1 ? 'precision, recall' : 'risk.txn_scores', step >= 1, 'var(--color-k-analytics)')}
        </div>
      </div>
      <div className="mt-1.5 text-[11.5px] leading-snug text-fg3">
        {zh ? '傳統做法要：匯出 data → 喺另一個 ML platform training → deployment endpoint → 再寫返數倉。每一步都係一份 replica、一條 pipeline、一個要過 security 審批嘅地方。'
          : 'The classic route: export the data → train on a separate ML platform → deploy an endpoint → write results back. Each hop is another copy, another pipeline and another security review.'}
      </div>

      <div className="mt-3 text-[13.5px] leading-[1.65] text-fg2"><span className="gc-mono font-semibold text-fg">{s.fn}</span> · {s.d[lang]}</div>
      <pre className="gc-mono mt-2 overflow-x-auto rounded-lg bg-well p-3 text-[11.5px] leading-[1.6] text-fg">{s.sql}</pre>
      <div className="mt-1 text-[11.5px] text-fg3">{zh ? '呢段 SQL 要喺真 BigQuery 先行得（本地實驗室冇 BigQuery ML）。' : 'This SQL runs in real BigQuery only (the local playground has no BigQuery ML).'}</div>

      <div className="mt-4 border-t border-rule2 pt-4">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <div className="text-[13.5px] font-semibold text-fg">{zh ? '玩具 confusion matrix：門檻係一個商業決定' : 'Toy confusion matrix: the threshold is a business decision'}</div>
          <SimBadge>{zh ? '示意 · 2,000 宗虛構 transaction，40 宗 fraud' : 'Illustrative · 2,000 made-up txns, 40 fraud'}</SimBadge>
        </div>
        <Slider label={zh ? '門檻（分數 ≥ 門檻就當係 fraud）' : 'Threshold (score ≥ threshold is flagged as fraud)'} value={th} onChange={setTh} min={0.05} max={0.95} step={0.05} format={(v) => v.toFixed(2)} />
        <div className="mt-3 grid grid-cols-2 gap-2">
          {cell(zh ? '捉到嘅 fraud （TP）' : 'Fraud caught (TP)', cm.tp, 'ok', zh ? '真 fraud，被標記' : 'fraud, flagged')}
          {cell(zh ? '誤殺良民（FP）' : 'Good customers blocked (FP)', cm.fp, 'warn', zh ? '正常 transaction，被標記' : 'legitimate, flagged')}
          {cell(zh ? '走漏嘅 fraud （FN）' : 'Fraud missed (FN)', cm.fn, 'bad', zh ? '真 fraud，冇標記' : 'fraud, not flagged')}
          {cell(zh ? '正常放行（TN）' : 'Correctly passed (TN)', cm.tn, null, zh ? '正常 transaction，冇標記' : 'legitimate, not flagged')}
        </div>
        <div className="mt-2 grid gap-2 sm:grid-cols-3">
          <Stat label="Precision = TP ÷ (TP + FP)" value={fmt.pct(precision, 1)} sub={zh ? '被標記嘅入面，幾多真係 fraud' : 'of everything flagged, how much is really fraud'} />
          <Stat label="Recall = TP ÷ (TP + FN)" value={fmt.pct(recall, 1)} sub={zh ? '所有 fraud 入面，捉到幾多' : 'of all fraud, how much was caught'} />
          <Stat label={zh ? `成本 = FN × $${COST_MISS} + FP × $${COST_FALSE}` : `Cost = FN × $${COST_MISS} + FP × $${COST_FALSE}`} value={fmt.usd(cost)} sub={zh ? '示意 unit price：走漏一宗蝕 $180，誤殺一宗蝕 $12 gross margin' : 'illustrative unit costs: $180 per missed fraud, $12 margin per false decline'} />
        </div>
        <div className="mt-2 text-[12px] leading-snug text-fg3">
          {zh ? '門檻拉低：recall 升、precision 跌（捉多啲，亦誤殺多啲）。model 冇變，變嘅只係你願意用幾多誤殺去換少啲走漏；呢個比率應該由風控同業務一齊定，唔係由 data scientist 自己揀。'
            : 'Lower the threshold: recall rises and precision falls (you catch more and block more good customers). The model has not changed; only how many false declines you accept to miss less fraud. Risk and the business should set that ratio together, not the data scientist alone.'}
        </div>
      </div>
    </Panel>
  );
}

/* =====================================================================
   access-sim: one table, one query, four people. Shows what row access
   policies, policy tags and masking rules do to the same SELECT.
===================================================================== */

const ACC_ROWS = [
  { txn_id: 9000101, country: 'HK', merchant: 'Harbour Retail 104', card_number: '4539 1488 0343 6467', amount_usd: 182.4 },
  { txn_id: 9000102, country: 'SG', merchant: 'Orchid Travel 117', card_number: '5425 2334 3010 9903', amount_usd: 961.0 },
  { txn_id: 9000103, country: 'HK', merchant: 'Peak Gaming 131', card_number: '4716 9811 2203 5521', amount_usd: 35.9 },
  { txn_id: 9000104, country: 'ID', merchant: 'Kopi Food 152', card_number: '4024 0071 5587 3310', amount_usd: 12.75 },
  { txn_id: 9000105, country: 'SG', merchant: 'Lotus Digital 109', card_number: '5200 8282 8282 8210', amount_usd: 48.0 },
];
type Persona = 'hk' | 'fraud' | 'ds' | 'intern';
const PERSONAS: Record<Persona, { name: { zh: string; en: string }; rows: (c: string) => boolean; col: 'clear' | 'last4' | 'deny'; why: { zh: string; en: string } }> = {
  hk: { name: { zh: '香港 analyst', en: 'HK analyst' }, rows: (c) => c === 'HK', col: 'last4',
    why: { zh: 'Row access policy `hk_only` 只批 country = "HK" 嘅行；佢喺 card_number 嘅 policy tag 上面有 Masked Reader，masking rule 係「最後四位」。', en: 'Row access policy `hk_only` grants only rows where country = "HK"; on the card_number policy tag they hold Masked Reader with a "last four characters" rule.' } },
  fraud: { name: { zh: '風控調查員', en: 'Fraud investigator' }, rows: () => true, col: 'clear',
    why: { zh: '佢個 group 喺一條 FILTER USING (TRUE) 嘅 row access policy 入面，所以見晒所有行；佢有 Fine-Grained Reader，見到原值。', en: 'Their group is in a row access policy with FILTER USING (TRUE), so they see every row; they hold Fine-Grained Reader and see clear values.' } },
  ds: { name: { zh: '新加坡 data scientist', en: 'SG data scientist' }, rows: (c) => c === 'SG', col: 'last4',
    why: { zh: '同香港 analyst 一樣嘅機制，不過佢個 group 喺 `sg_only` policy。兩個人行同一條 SQL，見到唔同嘅行。', en: 'The same mechanism as the HK analyst, but their group is in the `sg_only` policy. Two people run the same SQL and see different rows.' } },
  intern: { name: { zh: '實習生（只有 dataViewer）', en: 'Intern (dataViewer only)' }, rows: () => false, col: 'deny',
    why: { zh: '佢喺 張 table 有讀權，但喺 policy tag 上面冇任何角色，SELECT * 會直接報錯並列出唔准讀嘅欄。就算改用 SELECT * EXCEPT (card_number)，因為佢唔喺任何 row access policy 嘅名單，結果係 0 行。', en: 'They can read the table but hold no role on the policy tag, so SELECT * fails with an error naming the column. Even with SELECT * EXCEPT (card_number) they get 0 rows, because they are in no row access policy\'s grantee list.' } },
};

function AccessSim() {
  const lang = useLang();
  const zh = lang === 'zh';
  const [p, setP] = useState<Persona>('hk');
  const [except, setExcept] = useState(false);
  const me = PERSONAS[p];
  const denied = me.col === 'deny' && !except;
  const rows = ACC_ROWS.filter((r) => me.rows(r.country)).map((r) => {
    const o: Row = { txn_id: r.txn_id, country: r.country, merchant: r.merchant };
    if (!except) o.card_number = me.col === 'clear' ? r.card_number : 'XXXXXXXXXXXXXXX' + r.card_number.slice(-4);
    o.amount_usd = r.amount_usd;
    return o;
  });
  return (
    <Panel className="bg-panel">
      <div className="flex flex-wrap items-center gap-2">
        <Segmented<Persona> value={p} onChange={setP} size="sm" options={(Object.keys(PERSONAS) as Persona[]).map((k) => ({ value: k, label: PERSONAS[k].name[lang] }))} />
        <SimBadge>{zh ? '示意 · 5 行虛構 data' : 'Illustrative · 5 made-up rows'}</SimBadge>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-[12px] text-fg3">{zh ? '佢行嘅 SQL：' : 'The SQL they run:'}</span>
        <Segmented value={except ? 'e' : 's'} onChange={(v) => setExcept(v === 'e')} size="sm" options={[{ value: 's', label: 'SELECT *' }, { value: 'e', label: 'SELECT * EXCEPT (card_number)' }]} />
      </div>
      <pre className="gc-mono mt-2 overflow-x-auto rounded-lg bg-well p-2.5 text-[12px] text-fg">{`SELECT *${except ? ' EXCEPT (card_number)' : ''} FROM pay_secure.card_txns;`}</pre>
      <div className="mt-2.5">
        {denied
          ? <div className="rounded-lg bg-badsoft px-3 py-2.5 text-[12.5px] leading-snug text-bad">{zh ? 'Access Denied：使用者冇權讀取欄 card_number（受 policy tag「PII › Card number」保護）。' : 'Access Denied: the user does not have permission to read column card_number (protected by policy tag "PII › Card number").'}</div>
          : rows.length ? <ResultTable rows={rows} /> : <div className="rounded-lg bg-well px-3 py-2.5 text-[12.5px] text-fg2">{zh ? 'Query 成功，0 行。（冇報錯：row-level security 係靜靜哋 filter。）' : 'Query succeeded, 0 rows. (No error: row-level security filters silently.)'}</div>}
      </div>
      <div className="mt-2.5 rounded-lg bg-well px-3 py-2 text-[12.5px] leading-[1.6] text-fg2"><span className="font-semibold text-fg">{zh ? '點解：' : 'Why: '}</span>{me.why[lang].replace(/`/g, '')}</div>
      <div className="mt-2 text-[11.5px] leading-snug text-fg3">
        {zh ? '底層表有齊 5 行原值。冇人改過條 SQL，亦冇開過第二 張 table；差別全部嚟自 query 嗰刻 BigQuery 睇你係邊個。'
          : 'The underlying table holds all 5 rows in clear. Nobody rewrote the SQL and no second table exists; every difference comes from BigQuery checking who you are at query time.'}
      </div>
    </Panel>
  );
}

export const widgets: Record<string, ComponentType<any>> = {
  'dash-explorer': DashExplorer,
  'table-types': TableTypes,
  'bqml-flow': BqmlFlow,
  'access-sim': AccessSim,
};
