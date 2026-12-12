'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ComponentType } from 'react';
import { AlertTriangle, ChevronDown, ChevronRight, Database, Loader2, Play, RotateCcw, Table2 } from 'lucide-react';
import { DATASETS, type TableMeta } from '@/lib/gcp/sql/datasets';
import { runSql, useSqlEngine, type SqlResult } from '@/lib/gcp/sql/engine';
import { ON_DEMAND_USD_PER_TIB, estimateCost } from '@/lib/gcp/sql/cost';
import { GROUPS, LESSONS, type Lesson } from '@/lib/gcp/sql/lessons';
import { useLang } from '@/lib/gcp/store';
import { Button, Eyebrow, RT, Segmented, SimBadge, cx, fmt } from '../../_components/ui';

/* =====================================================================
   SQL playground: lessons + editor + results + illustrative cost panel
   ===================================================================== */

function ResultTable({ r }: { r: SqlResult }) {
  const lang = useLang();
  const isNum = (i: number) => /Int|Float|Decimal|Double/i.test(r.types[i]);
  const show = (v: unknown, i: number) => {
    if (v == null) return <span className="text-fg4">NULL</span>;
    if (typeof v === 'number') return Number.isInteger(v) && !/Float|Double|Decimal/i.test(r.types[i]) ? String(v) : Number.isInteger(v) ? v.toLocaleString('en-US') : v.toLocaleString('en-US', { maximumFractionDigits: 4 });
    if (typeof v === 'boolean') return v ? 'true' : 'false';
    return String(v);
  };
  return (
    <div>
      <div className="max-h-[380px] overflow-auto rounded-lg border border-rule">
        <table className="w-full border-collapse text-[12.5px]">
          <thead className="sticky top-0 z-10 bg-panel">
            <tr>
              <th className="border-b border-rule px-2 py-1.5 text-right text-[11px] font-medium text-fg4">#</th>
              {r.columns.map((c, i) => <th key={i} className={cx('gc-mono border-b border-rule px-2.5 py-1.5 text-[11.5px] font-semibold whitespace-nowrap text-fg', isNum(i) ? 'text-right' : 'text-left')}>{c}</th>)}
            </tr>
          </thead>
          <tbody>
            {r.rows.map((row, ri) => (
              <tr key={ri} className="border-b border-rule2 last:border-0 hover:bg-panel">
                <td className="gc-num px-2 py-1 text-right text-[11px] text-fg4">{ri + 1}</td>
                {row.map((v, i) => <td key={i} className={cx('gc-num px-2.5 py-1 whitespace-nowrap text-fg2', isNum(i) && 'text-right')}>{show(v, i)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
        {r.rows.length === 0 && <div className="px-3 py-6 text-center text-[13px] text-fg3">{lang === 'zh' ? 'Query 成功，但冇任何行符合。' : 'Query succeeded with zero rows.'}</div>}
      </div>
      <div className="mt-1.5 flex flex-wrap gap-x-4 text-[11.5px] text-fg3">
        <span className="gc-num">{r.rowCount.toLocaleString()} {lang === 'zh' ? '行' : 'rows'}{r.truncated ? (lang === 'zh' ? `（只顯示頭 ${r.rows.length} 行）` : ` (first ${r.rows.length} shown)`) : ''}</span>
        <span className="gc-num">{r.ms.toFixed(0)} ms {lang === 'zh' ? '· 本機執行' : '· executed locally'}</span>
      </div>
    </div>
  );
}

function SchemaBrowser({ onInsert }: { onInsert: (s: string) => void }) {
  const lang = useLang();
  const [open, setOpen] = useState<Record<string, boolean>>({ 'bank.transactions': true });
  return (
    <div className="text-[12.5px]">
      {DATASETS.map((d) => (
        <div key={d.schema} className="mb-2">
          <div className="flex items-center gap-1.5 px-1 py-1 font-semibold text-fg"><Database className="h-3.5 w-3.5 text-fg3" /><span className="gc-mono">{d.schema}</span><span className="font-normal text-fg3">· {d.title[lang]}</span></div>
          {d.tables.map((t) => {
            const key = `${t.schema}.${t.name}`; const isOpen = !!open[key];
            return (
              <div key={key} className="ml-2">
                <div className="flex items-center">
                  <button type="button" onClick={() => setOpen((o) => ({ ...o, [key]: !isOpen }))} aria-expanded={isOpen} className="flex flex-1 items-center gap-1 rounded px-1 py-1 text-left text-fg2 hover:bg-well">
                    {isOpen ? <ChevronDown className="h-3 w-3 text-fg4" /> : <ChevronRight className="h-3 w-3 text-fg4" />}
                    <Table2 className="h-3.5 w-3.5 text-fg3" /><span className="gc-mono">{t.name}</span>
                  </button>
                  <button type="button" onClick={() => onInsert(key)} title={lang === 'zh' ? '插入表名' : 'Insert table name'} className="rounded px-1.5 py-0.5 text-[10.5px] font-medium text-brand hover:bg-brandsoft">+</button>
                </div>
                {isOpen && (
                  <div className="mb-1.5 ml-4 border-l border-rule pl-2">
                    <div className="py-0.5 text-[11.5px] leading-snug text-fg3">{t.desc[lang]}{t.sim.partitionBy && <> · <span className="text-fg2">{lang === 'zh' ? 'Partition' : 'partition'}: <span className="gc-mono">{t.sim.partitionBy}</span></span></>}{t.sim.clusterBy && <> · <span className="text-fg2">{lang === 'zh' ? 'Clustering' : 'cluster'}: <span className="gc-mono">{t.sim.clusterBy.join(', ')}</span></span></>}</div>
                    {t.columns.map((c) => (
                      <button key={c.name} type="button" onClick={() => onInsert(c.name)} title={c.desc[lang]} className="flex w-full items-baseline gap-2 rounded px-1 py-[3px] text-left hover:bg-well">
                        <span className="gc-mono text-fg">{c.name}</span><span className="gc-mono text-[10.5px] text-fg4">{c.type}</span>
                        <span className="ml-auto truncate text-[11px] text-fg3">{c.desc[lang]}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

function CostPanel({ sql }: { sql: string }) {
  const lang = useLang(); const zh = lang === 'zh';
  const [partitioned, setPartitioned] = useState(true);
  const [clustered, setClustered] = useState(true);
  const est = useMemo(() => estimateCost(sql, { partitioned, clustered }), [sql, partitioned, clustered]);
  const worst = useMemo(() => estimateCost(sql, { partitioned: false, clustered: false }), [sql]);
  const NOTE: Record<string, { zh: string; en: string; tone: 'ok' | 'warn' | 'mute' }> = {
    pruned: { zh: '已裁剪', en: 'pruned', tone: 'ok' },
    'no-filter': { zh: '冇用到 filter', en: 'no filter on it', tone: 'warn' },
    'function-on-column': { zh: 'Partition 欄被 function 包住：裁剪失效', en: 'column wrapped in a function: no pruning', tone: 'warn' },
    'not-partitioned': { zh: '呢 張 table 冇 partition', en: 'table not partitioned', tone: 'mute' },
    'not-clustered': { zh: '呢 張 table 冇 clustering', en: 'table not clustered', tone: 'mute' },
    off: { zh: '已熄', en: 'switched off', tone: 'mute' },
  };
  const Toggle = ({ on, set, label }: { on: boolean; set: (v: boolean) => void; label: string }) => (
    <button type="button" role="switch" aria-checked={on} onClick={() => set(!on)} className="flex items-center gap-2 text-[12.5px] font-medium text-fg2">
      <span className={cx('relative h-[18px] w-8 rounded-full transition-colors', on ? 'bg-brand' : 'bg-rule')}><span className={cx('absolute top-[2px] h-[14px] w-[14px] rounded-full bg-canvas transition-all', on ? 'left-[16px]' : 'left-[2px]')} /></span>{label}
    </button>
  );
  return (
    <div className="rounded-xl border border-rule bg-panel p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-[13.5px] font-semibold text-fg">{zh ? '如果呢句喺生產規模嘅 BigQuery 執行…' : 'If this ran on BigQuery at production scale…'}</div>
        <SimBadge>{zh ? '成本模擬 · 示意' : 'Cost simulation · illustrative'}</SimBadge>
      </div>
      <p className="mt-1 text-[12px] leading-[1.6] text-fg3">
        {zh ? `本機表得幾千行；呢度假設同一 張 table 喺生產有幾十億行，再用 on-demand 牌價（US$${ON_DEMAND_USD_PER_TIB}/TiB，2026-12-12 查閱）估算。真實 BigQuery 用 dry run 會話你知確實數字。`
          : `The local tables hold a few thousand rows; this pretends the same tables hold billions in production and applies the on-demand list price (US$${ON_DEMAND_USD_PER_TIB}/TiB, checked 2026-12-12). Real BigQuery gives the exact figure with a dry run.`}
      </p>
      <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
        <Toggle on={partitioned} set={setPartitioned} label={zh ? '表有 partition （partitioned）' : 'Tables are partitioned'} />
        <Toggle on={clustered} set={setClustered} label={zh ? '表有 clustering （clustered）' : 'Tables are clustered'} />
      </div>
      {est.tables.length === 0 ? (
        <div className="mt-3 text-[12.5px] text-fg3">{zh ? '未偵測到示範表。' : 'No sample table detected in the query.'}</div>
      ) : (
        <>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            <div className="rounded-lg border border-rule2 bg-canvas px-3 py-2"><div className="text-[11px] text-fg3">{zh ? 'Bytes scanned' : 'Bytes scanned'}</div><div className="gc-num text-[17px] font-semibold text-fg">{fmt.bytes(est.bytes)}</div></div>
            <div className="rounded-lg border border-rule2 bg-canvas px-3 py-2"><div className="text-[11px] text-fg3">{zh ? '每次執行成本' : 'Cost per run'}</div><div className="gc-num text-[17px] font-semibold text-fg">{est.usd < 0.01 ? '<$0.01' : fmt.usd(est.usd, 2)}</div></div>
            <div className="rounded-lg border border-rule2 bg-canvas px-3 py-2"><div className="text-[11px] text-fg3">{zh ? '每日跑 200 次／月' : '200 runs a day, monthly'}</div><div className="gc-num text-[17px] font-semibold text-fg">{fmt.usdK(est.usd * 200 * 30)}</div></div>
            <div className="rounded-lg border border-rule2 bg-canvas px-3 py-2"><div className="text-[11px] text-fg3">{zh ? '對比最差寫法（SELECT *、冇 partition clustering）' : 'vs worst case (SELECT *, no partition/cluster)'}</div><div className="gc-num text-[17px] font-semibold text-ok">{est.fullScanBytes > 0 ? `−${(100 * (1 - est.bytes / est.fullScanBytes)).toFixed(est.bytes / est.fullScanBytes < 0.01 ? 2 : 0)}%` : '–'}</div></div>
          </div>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-[12px]">
              <thead><tr className="text-left text-[11px] text-fg3">
                <th className="py-1 pr-3 font-medium">{zh ? '表（模擬行數）' : 'Table (simulated rows)'}</th><th className="py-1 pr-3 font-medium">{zh ? '讀取欄' : 'Columns read'}</th>
                <th className="py-1 pr-3 font-medium">{zh ? 'Partition' : 'Partitions'}</th><th className="py-1 pr-3 font-medium">{zh ? 'Clustering' : 'Clustering'}</th><th className="py-1 text-right font-medium">{zh ? 'Scan' : 'Scanned'}</th>
              </tr></thead>
              <tbody>
                {est.tables.map((t) => {
                  const meta = DATASETS.flatMap((d) => d.tables).find((x) => `${x.schema}.${x.name}` === t.table) as TableMeta;
                  const p = NOTE[t.partitionNote]; const k = NOTE[t.clusterNote];
                  const tone = (x: 'ok' | 'warn' | 'mute') => (x === 'ok' ? 'text-ok' : x === 'warn' ? 'text-warn' : 'text-fg4');
                  return (
                    <tr key={t.table} className="border-t border-rule2 align-top">
                      <td className="py-1.5 pr-3"><span className="gc-mono font-semibold text-fg">{t.table}</span><div className="gc-num text-[11px] text-fg3">{meta.sim.rows.toLocaleString()}</div></td>
                      <td className="py-1.5 pr-3 text-fg2">{t.allColumns ? <span className="font-semibold text-warn">{zh ? `全部 ${t.columns.length} 欄（SELECT *）` : `all ${t.columns.length} (SELECT *)`}</span> : t.columns.length === 0 ? <span className="text-fg4">{zh ? '冇（例如 COUNT(*)）' : 'none (e.g. COUNT(*))'}</span> : <span className="gc-mono text-[11.5px]">{t.columns.join(', ')}</span>}</td>
                      <td className={cx('py-1.5 pr-3', tone(p.tone))}>{p.tone === 'warn' && <AlertTriangle className="mr-1 inline h-3 w-3 align-[-1px]" />}{p[lang]}{t.partitionNote === 'pruned' && <span className="gc-num text-fg3"> · {(t.partitionFraction * 100).toFixed(t.partitionFraction < 0.1 ? 1 : 0)}%</span>}</td>
                      <td className={cx('py-1.5 pr-3', tone(k.tone))}>{k[lang]}{t.clusterNote === 'pruned' && <span className="gc-num text-fg3"> · {(t.clusterFraction * 100).toFixed(1)}%</span>}</td>
                      <td className="gc-num py-1.5 text-right font-semibold text-fg">{fmt.bytes(t.bytes)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-[11.5px] leading-[1.6] text-fg3">
            {zh ? '算式：模擬行數 × 被讀取欄嘅每行 bytes × 留低嘅 partition 比例 × 留低嘅 block 比例。' : 'Formula: simulated rows × bytes per row of the columns read × fraction of partitions kept × fraction of blocks kept.'}
            {worst.bytes > est.bytes && <> {zh ? `同一句 query 喺冇 partition 冇 clustering 嘅表：${fmt.bytes(worst.bytes)}（${fmt.usd(worst.usd, 2)}）。` : `Same query on an unpartitioned, unclustered table: ${fmt.bytes(worst.bytes)} (${fmt.usd(worst.usd, 2)}).`}</>}
            {' '}{zh ? '呢個係睇 SQL 文字嘅教學估算，唔係 query 規劃器。' : 'This is a teaching heuristic that reads the SQL text, not a query planner.'}
          </p>
        </>
      )}
    </div>
  );
}

function Playground() {
  const lang = useLang(); const zh = lang === 'zh';
  const engine = useSqlEngine(true);
  const [lessonId, setLessonId] = useState(LESSONS[0].id);
  const lesson = LESSONS.find((l) => l.id === lessonId) as Lesson;
  const [sql, setSql] = useState(lesson.sql);
  const [ran, setRan] = useState(lesson.sql);
  const [result, setResult] = useState<SqlResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [side, setSide] = useState<'lessons' | 'schema'>('lessons');
  const ta = useRef<HTMLTextAreaElement>(null);

  const run = useCallback(async (q: string) => {
    setBusy(true); setError(null);
    try { setResult(await runSql(q)); setRan(q); }
    catch (e: any) { setError(String(e?.message ?? e).replace(/^Error:\s*/, '')); setResult(null); setRan(q); }
    finally { setBusy(false); }
  }, []);

  // run the starter query as soon as the engine is ready, and when a lesson is picked
  useEffect(() => { if (engine.state === 'ready') run(lesson.sql); }, [engine.state]); // eslint-disable-line react-hooks/exhaustive-deps
  const pick = (l: Lesson) => { setLessonId(l.id); setSql(l.sql); if (engine.state === 'ready') run(l.sql); };

  const insert = (text: string) => {
    const el = ta.current; if (!el) { setSql((s) => s + text); return; }
    const a = el.selectionStart; const b = el.selectionEnd;
    const next = sql.slice(0, a) + text + sql.slice(b);
    setSql(next);
    requestAnimationFrame(() => { el.focus(); el.selectionStart = el.selectionEnd = a + text.length; });
  };
  const idx = LESSONS.indexOf(lesson);
  const lines = Math.max(8, sql.split('\n').length + 1);

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2 rounded-lg border border-brand/30 bg-brandsoft/60 px-3.5 py-2.5 text-[12.5px] leading-[1.6] text-fg2">
        <SimBadge>{zh ? '本地模擬 · 唔係真 BigQuery' : 'Local simulation · not real BigQuery'}</SimBadge>
        <span>{zh ? 'Query 喺你部機嘅瀏覽器入面用 DuckDB-WASM 執行，data 係虛構、得幾千行。SQL 語法用 BigQuery 都接受嘅寫法；成本面板係另一個獨立嘅示意 model。' : 'Queries run in your browser on DuckDB-WASM over a few thousand fictional rows. The SQL is written in a form BigQuery also accepts; the cost panel is a separate illustrative model.'}</span>
      </div>

      <div className="grid gap-4 lg:grid-cols-[290px_minmax(0,1fr)]">
        <aside className="rounded-xl border border-rule lg:max-h-[760px] lg:overflow-y-auto">
          <div className="sticky top-0 z-10 border-b border-rule2 bg-canvas p-2">
            <Segmented size="sm" value={side} onChange={setSide} options={[{ value: 'lessons', label: zh ? `課堂（${LESSONS.length}）` : `Lessons (${LESSONS.length})` }, { value: 'schema', label: zh ? '表同欄' : 'Tables & columns' }]} />
          </div>
          <div className="max-h-[300px] overflow-y-auto p-2 lg:max-h-none">
            {side === 'schema' ? <SchemaBrowser onInsert={insert} /> : (Object.keys(GROUPS) as Lesson['group'][]).map((g) => (
              <div key={g} className="mb-2.5">
                <Eyebrow className="px-1.5 py-1">{GROUPS[g][lang]}</Eyebrow>
                {LESSONS.filter((l) => l.group === g).map((l) => (
                  <button key={l.id} type="button" onClick={() => pick(l)} aria-current={l.id === lessonId}
                    className={cx('block w-full rounded-md px-2 py-1.5 text-left text-[12.5px] leading-snug transition-colors', l.id === lessonId ? 'bg-brandsoft font-medium text-brand' : 'text-fg2 hover:bg-well')}>{l.title[lang]}</button>
                ))}
              </div>
            ))}
          </div>
        </aside>

        <div className="min-w-0 space-y-3">
          <div className="rounded-xl border border-rule p-4">
            <div className="text-[15.5px] font-semibold text-fg">{lesson.title[lang]}</div>
            <RT text={lesson.idea[lang]} className="mt-1.5 text-[13.5px] leading-[1.7]" />
          </div>

          <div className="overflow-hidden rounded-xl border border-rule">
            <div className="flex items-center justify-between gap-2 border-b border-rule2 bg-panel px-3 py-1.5">
              <span className="gc-mono text-[11px] font-semibold tracking-wider text-fg3">SQL</span>
              <div className="flex items-center gap-1.5">
                <Button size="sm" variant="ghost" onClick={() => setSql(lesson.sql)} title="Reset"><RotateCcw className="h-3.5 w-3.5" />{zh ? '還原' : 'Reset'}</Button>
                <Button size="sm" variant="primary" disabled={busy || engine.state !== 'ready'} onClick={() => run(sql)}>
                  {busy || engine.state === 'loading' ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Play className="h-3.5 w-3.5" />}{zh ? '執行' : 'Run'}<kbd className="ml-1 hidden text-[10px] opacity-70 sm:inline">⌘↵</kbd>
                </Button>
              </div>
            </div>
            <textarea ref={ta} value={sql} onChange={(e) => setSql(e.target.value)} spellCheck={false} autoCapitalize="off" autoCorrect="off" rows={lines} aria-label="SQL editor"
              onKeyDown={(e) => {
                if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') { e.preventDefault(); if (engine.state === 'ready') run(sql); }
                if (e.key === 'Tab') { e.preventDefault(); insert('  '); }
              }}
              className="gc-mono block w-full resize-y bg-well/50 px-3.5 py-3 text-[13px] leading-[1.6] text-fg outline-none" />
          </div>

          {engine.state === 'loading' && <div className="flex items-center gap-2 rounded-lg border border-rule bg-panel px-3.5 py-3 text-[13px] text-fg3"><Loader2 className="h-4 w-4 animate-spin" />{zh ? '載入瀏覽器內嘅 SQL engine 同示範 data （首次約幾秒）…' : 'Loading the in-browser SQL engine and sample data (a few seconds the first time)…'}</div>}
          {engine.state === 'error' && <div className="rounded-lg border border-bad/30 bg-badsoft px-3.5 py-3 text-[13px] text-bad">{zh ? 'SQL engine 載入失敗：' : 'The SQL engine failed to load: '}{engine.error}<Button size="sm" className="ml-3" onClick={engine.start}>{zh ? '再試' : 'Retry'}</Button></div>}
          {error && (
            <div className="rounded-lg border border-bad/30 bg-badsoft px-3.5 py-3">
              <div className="text-[12.5px] font-semibold text-bad">{zh ? 'Query 出錯' : 'Query error'}</div>
              <pre className="gc-mono mt-1 text-[12px] leading-[1.55] whitespace-pre-wrap text-fg2">{error}</pre>
              <div className="mt-1.5 text-[12px] text-fg3">{zh ? '常見原因：欄名打錯、SELECT 入面有欄冇放入 GROUP BY、字串用咗雙引號。' : 'Usual causes: a misspelt column, a selected column missing from GROUP BY, double quotes around a string.'}</div>
            </div>
          )}
          {result && <ResultTable r={result} />}

          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-rule p-3.5">
              <Eyebrow>{zh ? '留意' : 'What to notice'}</Eyebrow>
              <RT text={lesson.notice[lang]} className="mt-1.5 text-[13.5px] leading-[1.7]" />
            </div>
            <div className="rounded-xl border border-rule p-3.5">
              <Eyebrow>{zh ? '自己改下試' : 'Now change it yourself'}</Eyebrow>
              <ul className="mt-1.5 space-y-1.5 text-[13.5px] leading-[1.65]">{lesson.tryIt.map((t, i) => <li key={i} className="flex gap-2"><span className="text-brand">→</span><RT text={t[lang]} /></li>)}</ul>
            </div>
          </div>

          <CostPanel sql={ran} />

          <div className="flex justify-between">
            <Button size="sm" disabled={idx === 0} onClick={() => pick(LESSONS[idx - 1])}>← {zh ? '上一課' : 'Previous'}</Button>
            <Button size="sm" variant="primary" disabled={idx === LESSONS.length - 1} onClick={() => pick(LESSONS[idx + 1])}>{zh ? '下一課' : 'Next'} →</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =====================================================================
   Visual explainer: what JOIN, GROUP BY and a window function do to rows
   ===================================================================== */

const TX = [
  { id: 1, acct: 'A1', cat: 'Dining', amt: 120 }, { id: 2, acct: 'A2', cat: 'Travel', amt: 900 }, { id: 3, acct: 'A1', cat: 'Travel', amt: 300 },
  { id: 4, acct: 'A3', cat: 'Dining', amt: 80 }, { id: 5, acct: 'A2', cat: 'Dining', amt: 60 }, { id: 6, acct: 'A9', cat: 'Travel', amt: 500 },
];
const AC = [{ acct: 'A1', owner: 'Mei', seg: 'Affluent' }, { acct: 'A2', owner: 'Ken', seg: 'Mass' }, { acct: 'A3', owner: 'Priya', seg: 'Mass' }, { acct: 'A4', owner: 'Tom', seg: 'Private' }];
const TINT = ['var(--color-s1)', 'var(--color-s2)', 'var(--color-s3)', 'var(--color-s7)', 'var(--color-s5)'];
const tint = (key: string, keys: string[]) => `color-mix(in srgb, ${TINT[keys.indexOf(key) % TINT.length]} 16%, transparent)`;

function Mini({ title, cols, rows, rowStyle, note }: { title: string; cols: string[]; rows: (string | number | null)[][]; rowStyle?: (i: number) => React.CSSProperties | undefined; note?: string }) {
  return (
    <div className="min-w-0">
      <div className="gc-mono mb-1 text-[11.5px] font-semibold text-fg">{title}</div>
      <div className="overflow-x-auto rounded-lg border border-rule">
        <table className="w-full border-collapse text-[12px]">
          <thead><tr className="bg-panel">{cols.map((c) => <th key={c} className="gc-mono border-b border-rule px-2 py-1 text-left text-[11px] font-semibold text-fg3">{c}</th>)}</tr></thead>
          <tbody>{rows.map((r, i) => <tr key={i} style={rowStyle?.(i)} className="border-b border-rule2 last:border-0">{r.map((v, j) => <td key={j} className="gc-num px-2 py-1 whitespace-nowrap text-fg2">{v == null ? <span className="text-fg4">NULL</span> : v}</td>)}</tr>)}</tbody>
        </table>
      </div>
      {note && <div className="mt-1 text-[11.5px] leading-snug text-fg3">{note}</div>}
    </div>
  );
}

function SqlVisual() {
  const lang = useLang(); const zh = lang === 'zh';
  const [tab, setTab] = useState<'join' | 'group' | 'window'>('join');
  const [jt, setJt] = useState<'inner' | 'left'>('inner');
  const [gk, setGk] = useState<'cat' | 'acct'>('cat');
  const accts = ['A1', 'A2', 'A3', 'A9', 'A4'];

  const joined = TX.flatMap((t) => {
    const a = AC.find((x) => x.acct === t.acct);
    if (!a && jt === 'inner') return [];
    return [{ ...t, owner: a?.owner ?? null, seg: a?.seg ?? null }];
  });
  const keys = Array.from(new Set(TX.map((t) => t[gk])));
  const groups = keys.map((k) => { const rs = TX.filter((t) => t[gk] === k); return { k, n: rs.length, sum: rs.reduce((a, r) => a + r.amt, 0) }; });
  const windowed = [...TX].sort((a, b) => a.acct.localeCompare(b.acct) || a.id - b.id).map((t, _, arr) => ({ ...t, run: arr.filter((x) => x.acct === t.acct && x.id <= t.id).reduce((a, x) => a + x.amt, 0), tot: arr.filter((x) => x.acct === t.acct).reduce((a, x) => a + x.amt, 0) }));

  return (
    <div className="rounded-xl border border-rule p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Segmented size="sm" value={tab} onChange={setTab} options={[{ value: 'join', label: 'JOIN' }, { value: 'group', label: 'GROUP BY' }, { value: 'window', label: zh ? 'Window function' : 'Window function' }]} />
        <span className="text-[11.5px] text-fg3">{zh ? '同一個顏色＝同一個 key' : 'Same colour = same key'}</span>
      </div>

      {tab === 'join' && (
        <div className="gc-fade mt-3">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Segmented size="sm" value={jt} onChange={setJt} options={[{ value: 'inner', label: 'INNER JOIN' }, { value: 'left', label: 'LEFT JOIN' }]} />
            <code className="gc-mono rounded bg-well px-2 py-1 text-[11.5px] text-fg">FROM txns t {jt === 'left' ? 'LEFT ' : ''}JOIN accounts a ON t.acct = a.acct</code>
          </div>
          <div className="grid gap-3 md:grid-cols-[1fr_1fr_1.4fr]">
            <Mini title="txns" cols={['id', 'acct', 'amt']} rows={TX.map((t) => [t.id, t.acct, t.amt])} rowStyle={(i) => ({ background: tint(TX[i].acct, accts) })} note={zh ? 'Fact table：六筆 transaction' : 'Fact table: six transactions'} />
            <Mini title="accounts" cols={['acct', 'owner', 'seg']} rows={AC.map((a) => [a.acct, a.owner, a.seg])} rowStyle={(i) => ({ background: tint(AC[i].acct, accts) })} note={zh ? 'Dimension table：四個戶口' : 'Dimension table: four accounts'} />
            <Mini title={zh ? '結果' : 'result'} cols={['id', 'acct', 'amt', 'owner', 'seg']} rows={joined.map((r) => [r.id, r.acct, r.amt, r.owner, r.seg])} rowStyle={(i) => ({ background: tint(joined[i].acct, accts) })}
              note={jt === 'inner' ? (zh ? 'Transaction 6（A9）喺 accounts 搵唔到配對，所以消失咗。A4 冇 transaction，都唔會出現。' : 'Transaction 6 (A9) has no match in accounts, so it disappears. A4 has no transactions, so it never appears.') : (zh ? 'Transaction 6 留低，右邊欄填 NULL。LEFT JOIN 保留左表全部行。' : 'Transaction 6 is kept with NULLs on the right. LEFT JOIN keeps every row of the left table.')} />
          </div>
        </div>
      )}

      {tab === 'group' && (
        <div className="gc-fade mt-3">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Segmented size="sm" value={gk} onChange={setGk} options={[{ value: 'cat', label: 'GROUP BY cat' }, { value: 'acct', label: 'GROUP BY acct' }]} />
            <code className="gc-mono rounded bg-well px-2 py-1 text-[11.5px] text-fg">SELECT {gk}, COUNT(*), SUM(amt) FROM txns GROUP BY {gk}</code>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <Mini title="txns" cols={['id', 'acct', 'cat', 'amt']} rows={TX.map((t) => [t.id, t.acct, t.cat, t.amt])} rowStyle={(i) => ({ background: tint(TX[i][gk], keys) })} note={zh ? '六行入' : 'Six rows in'} />
            <Mini title={zh ? '結果' : 'result'} cols={[gk, 'COUNT(*)', 'SUM(amt)']} rows={groups.map((g) => [g.k, g.n, g.sum])} rowStyle={(i) => ({ background: tint(groups[i].k, keys) })} note={zh ? `${groups.length} 行出：每個顏色壓成一行。原本嘅 id 已經冇咗，所以 SELECT 唔可以再揀 id。` : `${groups.length} rows out: each colour collapses into one row. The original ids are gone, which is why you cannot select id any more.`} />
          </div>
        </div>
      )}

      {tab === 'window' && (
        <div className="gc-fade mt-3">
          <code className="gc-mono mb-3 inline-block rounded bg-well px-2 py-1 text-[11.5px] leading-[1.6] text-fg">SUM(amt) OVER (PARTITION BY acct ORDER BY id) AS running, SUM(amt) OVER (PARTITION BY acct) AS acct_total</code>
          <Mini title={zh ? '結果' : 'result'} cols={['id', 'acct', 'amt', 'running', 'acct_total']} rows={windowed.map((r) => [r.id, r.acct, r.amt, r.run, r.tot])} rowStyle={(i) => ({ background: tint(windowed[i].acct, accts) })}
            note={zh ? '仍然係六行：window function 唔會壓行。每行多咗兩欄，係喺「同一個顏色」嘅窗口入面計出嚟。有 ORDER BY 就逐行累計，冇就成個窗口一齊計。' : 'Still six rows: a window function never collapses rows. Each row gains two columns computed over its own colour. With ORDER BY it accumulates row by row; without, it covers the whole window.'} />
        </div>
      )}
    </div>
  );
}

export const widgets: Record<string, ComponentType<any>> = { playground: Playground, 'sql-visual': SqlVisual };
