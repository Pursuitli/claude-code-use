'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { AlertTriangle, ArrowDown, ArrowUp, CheckCircle2, X, XCircle } from 'lucide-react';
import { Lines } from '../../_components/charts';
import { Stat, cx } from '../../_components/ui';
import {
  ALL, MARKETS, NOTES, PARTNERS, PARTNER_BY_ID, PTYPES, QUARTERS, ROWS,
  agg, capAgg, delta, marketOk, priorRange, ratio, select, type Filters,
} from './data';
import { Card, f, useL } from './kit';

type Status = 'ok' | 'watch' | 'risk';
interface Line {
  id: string; name: string; type: string; pipeline: number; sourcedShare: number; w2p: number; p2p: number; p2pDelta: number; pilots: number;
  goLives: number; invest: number; costPer: number; consumption: number; consDelta: number; certified: number; bench: number; regHours: number; csat: number;
  status: Status; why: { zh: string; en: string };
}

/** Status rule, stated in the caption: peers are compared on the SAME filters and period. */
function build(filters: Filters): Line[] {
  const rows = select(filters); const region = agg(rows); const regionP2p = ratio(region.goLives, region.pilots);
  const prior = priorRange(filters); const prevRows = prior ? select(filters, prior.from, prior.to) : [];
  return PARTNERS.filter((P) => rows.some((r) => r.p === P.id)).map((P) => {
    const a = agg(rows.filter((r) => r.p === P.id)); const b = agg(prevRows.filter((r) => r.p === P.id));
    const cap = capAgg(filters, filters.from, filters.to, P.id);
    const p2p = ratio(a.goLives, a.pilots);
    let status: Status = 'ok'; let why = { zh: '各項 metric 正常', en: 'All checks pass' };
    const isNew = P.since > 0;
    if (cap.bench === 0) { status = 'risk'; why = { zh: 'Bench 係 0', en: 'Bench is 0' }; }
    else if (cap.csat < 4.0) { status = 'risk'; why = { zh: 'CSAT 低過 4.0', en: 'CSAT below 4.0' }; }
    else if (a.pilots >= 10 && p2p < 0.6 * regionP2p) { status = 'risk'; why = { zh: 'Conversion rate 低過同儕 60%', en: 'Conversion under 60% of peers' }; }
    else if (isNew) { status = 'watch'; why = { zh: '新 partner，data 未夠', en: 'New partner, thin data' }; }
    else if (a.pilots < 10) { status = 'watch'; why = { zh: '樣本細（pilot < 10）', en: 'Small sample (pilots < 10)' }; }
    else if (cap.regHours > 48) { status = 'watch'; why = { zh: '回覆慢過 48 小時', en: 'Response slower than 48h' }; }
    else if (p2p < 0.8 * regionP2p) { status = 'watch'; why = { zh: 'Conversion rate 低過同儕 80%', en: 'Conversion under 80% of peers' }; }
    return {
      id: P.id, name: P.name, type: PTYPES.find((t) => t.id === P.type)!.short, pipeline: a.pipeline, sourcedShare: ratio(a.sourced, a.pipeline),
      w2p: ratio(a.pilots, a.workshops), p2p, p2pDelta: prior && b.pilots ? p2p - ratio(b.goLives, b.pilots) : NaN, pilots: a.pilots, goLives: a.goLives,
      invest: a.invest, costPer: ratio(a.invest, a.goLives), consumption: a.consumption, consDelta: prior ? delta(a.consumption, b.consumption) : NaN,
      certified: cap.certified, bench: cap.bench, regHours: cap.regHours, csat: cap.csat, status, why,
    };
  });
}

export function StatusChip({ status, label }: { status: Status; label: string }) {
  const Icon = status === 'ok' ? CheckCircle2 : status === 'watch' ? AlertTriangle : XCircle;
  return (
    <span className={cx('inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap',
      status === 'ok' ? 'bg-oksoft text-ok' : status === 'watch' ? 'bg-warnsoft text-warn' : 'bg-badsoft text-bad')}>
      <Icon className="h-3 w-3" aria-hidden />{label}
    </span>
  );
}

type Key = Exclude<keyof Line, 'why' | 'id'>;
export function ScoreTable({ filters, onPick }: { filters: Filters; onPick: (id: string) => void }) {
  const L = useL();
  const [sort, setSort] = useState<{ key: Key; dir: 1 | -1 }>({ key: 'consumption', dir: -1 });
  const lines = useMemo(() => build(filters), [filters]);
  const order: Record<Status, number> = { risk: 0, watch: 1, ok: 2 };
  const sorted = useMemo(() => [...lines].sort((a, b) => {
    const x = sort.key === 'status' ? order[a.status] : a[sort.key]; const y = sort.key === 'status' ? order[b.status] : b[sort.key];
    if (typeof x === 'string' || typeof y === 'string') return String(x).localeCompare(String(y)) * sort.dir;
    return ((Number.isFinite(x) ? (x as number) : -Infinity) - (Number.isFinite(y) ? (y as number) : -Infinity)) * sort.dir;
  }), [lines, sort]); // eslint-disable-line react-hooks/exhaustive-deps
  const cols: { key: Key; label: string; render: (l: Line) => React.ReactNode; left?: boolean }[] = [
    { key: 'name', label: 'Partner', left: true, render: (l) => <span className="font-semibold text-fg">{l.name}</span> },
    { key: 'type', label: L('類型', 'Type'), left: true, render: (l) => l.type },
    { key: 'status', label: L('狀態', 'Status'), left: true, render: (l) => <StatusChip status={l.status} label={`${l.status === 'ok' ? L('正常', 'On track') : l.status === 'watch' ? L('留意', 'Watch') : L('有風險', 'At risk')} · ${L(l.why)}`} /> },
    { key: 'consumption', label: 'Consumption', render: (l) => f.usd(l.consumption) },
    { key: 'consDelta', label: L('Δ 對上期', 'Δ vs prior'), render: (l) => f.signedPct(l.consDelta) },
    { key: 'pipeline', label: 'Pipeline', render: (l) => f.usd(l.pipeline) },
    { key: 'sourcedShare', label: L('Sourced 佔比', 'Sourced share'), render: (l) => f.pct(l.sourcedShare) },
    { key: 'w2p', label: 'Workshop → pilot', render: (l) => f.pct(l.w2p) },
    { key: 'p2p', label: 'Pilot → prod', render: (l) => <>{f.pct(l.p2p)} <span className={cx('text-[11px]', l.pilots < 10 ? 'font-semibold text-warn' : 'text-fg4')}>{l.goLives}/{l.pilots}</span></> },
    { key: 'p2pDelta', label: L('Δ 百分點', 'Δ points'), render: (l) => f.signedPts(l.p2pDelta) },
    { key: 'invest', label: L('Funding 投入', 'Investment'), render: (l) => f.usd(l.invest) },
    { key: 'costPer', label: L('每個 go-live 成本', 'Cost per go-live'), render: (l) => f.usd(l.costPer) },
    { key: 'certified', label: L('認證人數', 'Certified'), render: (l) => f.num(l.certified) },
    { key: 'bench', label: 'Bench', render: (l) => f.num(l.bench) },
    { key: 'regHours', label: L('Deal reg 回覆（小時）', 'Deal-reg response (h)'), render: (l) => f.num(l.regHours) },
    { key: 'csat', label: 'CSAT', render: (l) => f.num(l.csat, 2) },
  ];
  return (
    <Card title={L('Partner scorecard', 'Partner scorecard')}
      sub={L(`${f.range(filters.from, filters.to)}。撳欄名排序，撳一行開該 partner 嘅 scorecard。狀態規則（由上而下，中咗就停）：bench = 0、CSAT < 4.0、或者 pilot ≥ 10 而 conversion rate 低過同儕 60% → 有風險；新 partner、pilot < 10、回覆 > 48 小時、或者 conversion rate 低過同儕 80% → 留意。`,
        `${f.range(filters.from, filters.to)}. Click a header to sort and a row to open that partner's scorecard. Status rule (first match wins): bench = 0, CSAT < 4.0, or ≥ 10 pilots with conversion under 60% of peers → at risk; new partner, < 10 pilots, response > 48h, or conversion under 80% of peers → watch.`)}>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1280px] border-collapse text-[12.5px]">
          <thead>
            <tr className="border-b border-rule bg-panel">
              {cols.map((c, i) => (
                <th key={c.key} aria-sort={sort.key === c.key ? (sort.dir === 1 ? 'ascending' : 'descending') : 'none'}
                  className={cx('px-2 py-2 text-[11px] font-semibold whitespace-nowrap text-fg3', c.left ? 'text-left' : 'text-right', i === 0 && 'sticky left-0 z-10 bg-panel')}>
                  <button type="button" className={cx('inline-flex items-center gap-0.5 hover:text-fg', sort.key === c.key && 'text-fg')}
                    onClick={() => setSort((s) => ({ key: c.key, dir: s.key === c.key ? (s.dir === 1 ? -1 : 1) : c.left ? 1 : -1 }))}>
                    {c.label}{sort.key === c.key && (sort.dir === 1 ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />)}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((l) => (
              <tr key={l.id} onClick={() => onPick(l.id)} tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter') onPick(l.id); }}
                className="group cursor-pointer border-b border-rule2 last:border-0 hover:bg-panel focus-visible:bg-panel focus-visible:outline-none">
                {cols.map((c, i) => (
                  <td key={c.key} className={cx('gc-num px-2 py-2 whitespace-nowrap text-fg2', c.left ? 'text-left' : 'text-right', i === 0 && 'sticky left-0 z-10 bg-canvas group-hover:bg-panel')}>{c.render(l)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

/* ---------------- partner drawer ---------------- */
export function PartnerDrawer({ id, filters, onClose }: { id: string; filters: Filters; onClose: () => void }) {
  const L = useL();
  const P = PARTNER_BY_ID[id];
  useEffect(() => {
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [onClose]);
  const rows = ROWS.filter((r) => r.p === id);
  const perQ = QUARTERS.map((_, q) => ({ a: agg(rows.filter((r) => r.q === q)), c: capAgg(ALL, q, q, id), live: q >= P.since }));
  const period = agg(rows.filter((r) => r.q >= filters.from && r.q <= filters.to));
  const cap = capAgg(ALL, filters.from, filters.to, id);
  const line = build({ ...filters, market: 'ALL', industry: 'ALL', ptype: 'ALL' }).find((l) => l.id === id);
  const notes = NOTES.filter((n) => n.p === id || (!n.p && n.m && P.markets.some((m) => m.m === n.m)) || (n.id === 'roster' && P.since > 0));
  const metrics: { label: string; get: (x: (typeof perQ)[number]) => string }[] = [
    { label: 'Sourced pipeline', get: (x) => f.usd(x.a.sourced) }, { label: 'Influenced pipeline', get: (x) => f.usd(x.a.influenced) },
    { label: L('Funding workshop', 'Funded workshops'), get: (x) => f.num(x.a.workshops) }, { label: 'Pilots', get: (x) => f.num(x.a.pilots) },
    { label: 'Go-lives', get: (x) => f.num(x.a.goLives) }, { label: 'Pilot → prod', get: (x) => f.pct(ratio(x.a.goLives, x.a.pilots)) },
    { label: L('Funding 投入', 'Investment'), get: (x) => f.usd(x.a.invest) }, { label: 'Consumption', get: (x) => f.usd(x.a.consumption) },
    { label: L('認證人數', 'Certified'), get: (x) => f.num(x.c.certified) }, { label: 'Bench', get: (x) => f.num(x.c.bench) },
    { label: L('Deal reg 回覆（小時）', 'Deal-reg response (h)'), get: (x) => f.num(x.c.regHours) }, { label: 'CSAT', get: (x) => f.num(x.c.csat, 1) },
  ];
  const trend = QUARTERS.map((q, i) => ({ q, pilots: perQ[i].live ? perQ[i].a.pilots : null, goLives: perQ[i].live ? perQ[i].a.goLives : null }));
  /* Portal into the portal root so the drawer keeps the theme variables and escapes any transformed ancestor. */
  const host = typeof document !== 'undefined' ? (document.querySelector('.gc-root') ?? document.body) : null;
  if (!host) return null;
  return createPortal(
    <div className="fixed inset-0 z-[100]" role="dialog" aria-modal="true" aria-label={P.name}>
      <button type="button" aria-label={L('關閉', 'Close')} onClick={onClose} className="absolute inset-0 h-full w-full cursor-default bg-black/40" />
      <aside className="gc-fade absolute inset-y-0 right-0 flex w-full max-w-[560px] flex-col border-l border-rule bg-canvas shadow-xl shadow-black/20">
        <header className="flex items-start justify-between gap-3 border-b border-rule2 px-4 py-3.5">
          <div className="min-w-0">
            <div className="text-[11px] font-semibold tracking-[0.08em] text-fg3 uppercase">{L(PTYPES.find((t) => t.id === P.type)!.name)} · {P.markets.map((m) => L(MARKETS.find((x) => x.id === m.m)!.name)).join(' / ')}</div>
            <h4 className="mt-0.5 text-[18px] leading-tight font-semibold text-fg">{P.name}</h4>
            <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[12px] text-fg3">
              {line && <StatusChip status={line.status} label={`${line.status === 'ok' ? L('正常', 'On track') : line.status === 'watch' ? L('留意', 'Watch') : L('有風險', 'At risk')} · ${L(line.why)}`} />}
              <span>{P.since > 0 ? L(`${QUARTERS[P.since]} 加入`, `Onboarded ${QUARTERS[P.since]}`) : L('窗口開始前已經係 partner', 'Partner since before the window')}</span>
            </div>
          </div>
          <button type="button" onClick={onClose} className="rounded-md p-1.5 text-fg3 hover:bg-panel hover:text-fg" aria-label={L('關閉', 'Close')}><X className="h-4 w-4" /></button>
        </header>
        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-4">
          <p className="text-[12px] leading-snug text-fg3">{L(`以下係呢間 partner 全部市場同行業嘅數字（唔跟上面嘅市場／行業 filter）。頭四格係 ${f.range(filters.from, filters.to)}。`, `Figures below cover all of this partner's markets and industries (the market and industry filters do not apply). The four tiles are for ${f.range(filters.from, filters.to)}.`)}</p>
          <div className="grid grid-cols-2 gap-2">
            <Stat label="Consumption" value={f.usd(period.consumption)} sub={`Pipeline ${f.usd(period.pipeline)} · ${f.pct(ratio(period.sourced, period.pipeline))} sourced`} />
            <Stat label="Pilot → production" value={f.pct(ratio(period.goLives, period.pilots))} sub={`${period.goLives} go-lives / ${period.pilots} pilots`} />
            <Stat label={L('每個 go-live 成本', 'Cost per go-live')} value={f.usd(ratio(period.invest, period.goLives))} sub={`${L('Funding 投入', 'Investment')} ${f.usd(period.invest)}`} />
            <Stat label={L('產能', 'Capacity')} value={`${cap.certified} / ${cap.bench}`} sub={L(`認證人數 / bench · CSAT ${f.num(cap.csat, 2)}（${cap.csatN} 份）`, `certified / bench · CSAT ${f.num(cap.csat, 2)} (${cap.csatN} responses)`)} />
          </div>
          <div>
            <div className="mb-1 text-[12.5px] font-semibold text-fg">{L('每季 pilot 同 go-live', 'Pilots and go-lives per quarter')}</div>
            <Lines data={trend} x="q" height={170} series={[{ key: 'pilots', label: L('開始嘅 pilot', 'Pilots started') }, { key: 'goLives', label: 'Go-lives' }]} />
          </div>
          <div className="overflow-x-auto rounded-lg border border-rule2">
            <table className="w-full min-w-[500px] border-collapse text-[12px]">
              <thead><tr className="border-b border-rule bg-panel text-[11px] text-fg3"><th className="px-2 py-1.5 text-left font-medium">{L('Metric', 'Metric')}</th>{QUARTERS.map((q, i) => <th key={q} className={cx('px-2 py-1.5 text-right font-medium', i >= filters.from && i <= filters.to && 'text-fg')}>{q}</th>)}</tr></thead>
              <tbody>
                {metrics.map((m) => (
                  <tr key={m.label} className="border-b border-rule2 last:border-0">
                    <th scope="row" className="px-2 py-1.5 text-left font-medium whitespace-nowrap text-fg2">{m.label}</th>
                    {perQ.map((x, i) => <td key={i} className={cx('gc-num px-2 py-1.5 text-right text-fg2', i >= filters.from && i <= filters.to && 'bg-brandsoft/40 font-semibold text-fg')}>{x.live ? m.get(x) : '–'}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>
            <div className="mb-1.5 text-[12.5px] font-semibold text-fg">{L('Data 備註', 'Data notes')} <span className="font-normal text-fg3">({notes.length})</span></div>
            {notes.length === 0 && <p className="text-[12.5px] text-fg3">{L('冇同呢間 partner 有關嘅備註。', 'No notes concern this partner.')}</p>}
            <ul className="space-y-2">
              {notes.map((n) => <li key={n.id} className="rounded-lg border border-rule2 bg-panel px-3 py-2 text-[12.5px] leading-[1.6] text-fg2"><span className="gc-num mr-1.5 font-semibold text-fg">{QUARTERS[n.q]}</span>{L(n.text)}</li>)}
            </ul>
          </div>
        </div>
      </aside>
    </div>,
    host,
  );
}

/** A note shows when its quarter is not after the range end and its market / partner type pass the filters. */
export const noteVisible = (filters: Filters, n: (typeof NOTES)[number]) =>
  n.q <= filters.to && (!n.m || marketOk(filters, n.m)) && (!n.p || filters.ptype === 'ALL' || PARTNER_BY_ID[n.p].type === filters.ptype);
