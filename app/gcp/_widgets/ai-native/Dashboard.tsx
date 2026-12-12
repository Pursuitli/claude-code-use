'use client';

import React, { useCallback, useMemo, useState } from 'react';
import { FileText, RotateCcw } from 'lucide-react';
import { Button, Disclosure, SimBadge, cx } from '../../_components/ui';
import {
  DEFAULT_FILTERS, INDUSTRIES, MARKETS, NOTES, PTYPES, QUARTERS,
  agg, capAgg, delta, priorRange, ratio, select, type Filters, type IndustryId, type PType,
} from './data';
import { ConsumptionTrend, FunnelPanel, InvestPanel, MarketPanel } from './Charts';
import { Delta, Select, f, useL } from './kit';
import { Recommendations } from './Recommendations';
import { PartnerDrawer, ScoreTable, noteVisible } from './Scorecard';

function Tile({ label, value, sub, d }: { label: string; value: string; sub?: React.ReactNode; d?: React.ReactNode }) {
  return (
    <div className="min-w-0 rounded-xl border border-rule bg-canvas px-3.5 py-3">
      <div className="truncate text-[11.5px] font-medium text-fg3">{label}</div>
      <div className="gc-num mt-1 text-[21px] leading-tight font-semibold tracking-[-0.01em] text-fg">{value}</div>
      <div className="mt-1 flex min-h-[16px] flex-wrap items-center gap-x-2 gap-y-0.5">{d}</div>
      {sub && <div className="mt-0.5 text-[11.5px] leading-snug text-fg3">{sub}</div>}
    </div>
  );
}

const KIND: Record<string, { zh: string; en: string }> = {
  definition: { zh: '定義改動', en: 'Definition change' }, deal: { zh: '大額 deal', en: 'Large deal' }, timing: { zh: '時間差', en: 'Timing' },
  roster: { zh: 'Partner 變動', en: 'Partner change' }, context: { zh: '背景', en: 'Context' },
};

export function Dashboard({ recs = false }: { recs?: boolean }) {
  const L = useL();
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [open, setOpen] = useState<string | null>(null);
  const set = <K extends keyof Filters>(k: K, v: Filters[K]) => setFilters((s) => {
    const n = { ...s, [k]: v };
    if (k === 'from' && n.from > n.to) n.to = n.from;
    if (k === 'to' && n.to < n.from) n.from = n.to;
    return n;
  });
  const close = useCallback(() => setOpen(null), []);

  const k = useMemo(() => {
    const now = agg(select(filters)); const pr = priorRange(filters);
    const prev = pr ? agg(select(filters, pr.from, pr.to)) : null;
    const cap = capAgg(filters); const capPrev = pr ? capAgg(filters, pr.from, pr.to) : null;
    return { now, prev, cap, capPrev, pr };
  }, [filters]);
  const { now, prev, cap, capPrev, pr } = k;
  const vs = pr ? L(`對 ${f.range(pr.from, pr.to)}`, `vs ${f.range(pr.from, pr.to)}`) : L('冇上一期可比', 'no prior period in the data');
  const d = (a: number, b: number | undefined, good: 'up' | 'down' | 'none' = 'up') => (prev && b !== undefined ? <Delta value={delta(a, b)} text={f.signedPct(delta(a, b))} good={good} /> : <span className="text-[11.5px] text-fg4">–</span>);
  const p2p = ratio(now.goLives, now.pilots); const p2pPrev = prev ? ratio(prev.goLives, prev.pilots) : NaN;
  const notes = NOTES.filter((n) => noteVisible(filters, n));
  const qOpts = QUARTERS.map((q, i) => ({ value: String(i), label: q }));

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-[15px] font-semibold text-fg">{L('APAC partner 績效 dashboard', 'APAC partner performance dashboard')}</div>
        <SimBadge>{L('模擬 · 全部虛構 data · 唔係任何真實 scorecard', 'Simulated · entirely fictional data · not any real scorecard')}</SimBadge>
      </div>

      {/* filters: one row above everything they scope */}
      <div className="flex flex-wrap items-end gap-x-2.5 gap-y-2 rounded-xl border border-rule bg-panel px-3 py-2.5">
        <Select label={L('市場', 'Market')} value={filters.market} onChange={(v) => set('market', v)} options={[
          { value: 'ALL', label: L('全部 APAC（7 個市場）', 'All APAC (7 markets)') }, { value: 'ASEAN', label: L('ASEAN（5 個市場）', 'ASEAN (5 markets)') },
          ...MARKETS.map((m) => ({ value: m.id, label: L(m.name) }))]} />
        <Select label={L('Partner 類型', 'Partner type')} value={filters.ptype} onChange={(v) => set('ptype', v as 'ALL' | PType)} options={[{ value: 'ALL', label: L('全部', 'All') }, ...PTYPES.map((t) => ({ value: t.id, label: L(t.name) }))]} />
        <Select label={L('行業', 'Industry')} value={filters.industry} onChange={(v) => set('industry', v as 'ALL' | IndustryId)} options={[{ value: 'ALL', label: L('全部', 'All') }, ...INDUSTRIES.map((i) => ({ value: i.id, label: L(i.name) }))]} />
        <Select label={L('由', 'From')} value={String(filters.from)} onChange={(v) => set('from', Number(v))} options={qOpts} />
        <Select label={L('至', 'To')} value={String(filters.to)} onChange={(v) => set('to', Number(v))} options={qOpts} />
        <Button size="sm" variant="ghost" onClick={() => setFilters(DEFAULT_FILTERS)}><RotateCcw className="h-3.5 w-3.5" />{L('重設', 'Reset')}</Button>
        <span className="ml-auto text-[11.5px] leading-snug text-fg3">{L(`期間 ${f.range(filters.from, filters.to)}；變化${vs}`, `Period ${f.range(filters.from, filters.to)}; change ${vs}`)}</span>
      </div>

      {/* KPI tiles */}
      <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4">
        <Tile label="Consumption" value={f.usd(now.consumption)} d={d(now.consumption, prev?.consumption)} sub={L('期內 partner 相關 usage', 'Partner-attached usage in the period')} />
        <Tile label={L('Pipeline（sourced + influenced）', 'Pipeline (sourced + influenced)')} value={f.usd(now.pipeline)} d={d(now.pipeline, prev?.pipeline)}
          sub={`${f.pct(ratio(now.sourced, now.pipeline))} sourced · ${f.pct(ratio(now.influenced, now.pipeline))} influenced`} />
        <Tile label="Sourced pipeline" value={f.usd(now.sourced)} d={d(now.sourced, prev?.sourced)}
          sub={<>Influenced {f.usd(now.influenced)} {prev && <Delta value={delta(now.influenced, prev.influenced)} text={f.signedPct(delta(now.influenced, prev.influenced))} good="none" />}</>} />
        <Tile label={L('Production go-live', 'Production go-lives')} value={f.num(now.goLives)} d={d(now.goLives, prev?.goLives)} sub={L(`${now.pilots} 個 pilot、${now.workshops} 場 workshop`, `${now.pilots} pilots, ${now.workshops} workshops`)} />
        <Tile label="Pilot → production" value={f.pct(p2p)} d={prev ? <Delta value={p2p - p2pPrev} text={f.signedPts(p2p - p2pPrev)} /> : undefined} sub={`${now.goLives} / ${now.pilots}`} />
        <Tile label={L('Funding 投入', 'Funded investment')} value={f.usd(now.invest)} d={d(now.invest, prev?.invest, 'none')} sub={L(`每個 go-live ${f.usd(ratio(now.invest, now.goLives))}`, `${f.usd(ratio(now.invest, now.goLives))} per go-live`)} />
        <Tile label={L('認證人數（期末）', 'Certified headcount (period end)')} value={f.num(cap.certified)} d={d(cap.certified, capPrev?.certified)} sub={L(`Bench ${cap.bench} 人`, `Bench ${cap.bench}`)} />
        <Tile label={L('CSAT（按問卷數加權）', 'CSAT (response-weighted)')} value={f.num(cap.csat, 2)} d={capPrev ? <Delta value={cap.csat - capPrev.csat} text={`${Math.abs(cap.csat - capPrev.csat) < 0.005 ? '' : cap.csat > capPrev.csat ? '+' : '−'}${Math.abs(cap.csat - capPrev.csat).toFixed(2)}`} /> : undefined}
          sub={L(`${cap.csatN} 份問卷 · deal reg 回覆 ${f.num(cap.regHours)} 小時`, `${cap.csatN} responses · deal-reg response ${f.num(cap.regHours)}h`)} />
      </div>
      {filters.industry !== 'ALL' && <p className="text-[11.5px] text-fg3">{L('留意：認證人數、bench、回覆時間同 CSAT 係按 partner × 市場記錄，唔分行業，所以行業 filter 對呢幾項冇影響。', 'Note: certified headcount, bench, response time and CSAT are recorded per partner × market, not per industry, so the industry filter does not change them.')}</p>}

      {/* data notes: the change log a governed scorecard carries */}
      <div className="rounded-xl border border-rule bg-canvas p-3.5">
        <div className="mb-2 flex items-center gap-1.5 text-[13px] font-semibold text-fg"><FileText className="h-3.5 w-3.5 text-fg3" />{L('Data 備註（change log）', 'Data notes (change log)')} <span className="font-normal text-fg3">· {notes.length}</span></div>
        {notes.length === 0 ? <p className="text-[12.5px] text-fg3">{L('呢個 filter 範圍冇備註。', 'No notes apply to this selection.')}</p> : (
          <ul className="grid gap-2 md:grid-cols-2">
            {notes.map((n) => (
              <li key={n.id} className="rounded-lg bg-panel px-3 py-2 text-[12.5px] leading-[1.6] text-fg2">
                <span className="gc-num mr-1.5 font-semibold text-fg">{QUARTERS[n.q]}</span>
                <span className={cx('mr-1.5 rounded px-1.5 py-px text-[10.5px] font-semibold', n.kind === 'context' ? 'bg-well text-fg3' : 'bg-warnsoft text-warn')}>{L(KIND[n.kind])}</span>
                {L(n.text)}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="grid gap-3 lg:grid-cols-2">
        <ConsumptionTrend filters={filters} />
        <MarketPanel filters={filters} />
        <FunnelPanel filters={filters} />
        <InvestPanel filters={filters} onPick={setOpen} />
      </div>
      <ScoreTable filters={filters} onPick={setOpen} />

      {recs && <Disclosure summary={L('AI 建議（模擬 agent 輸出，冇 call 任何 model）', 'AI recommendations (simulated agent output; no model is called)')}><Recommendations embedded /></Disclosure>}

      <Disclosure summary={L('呢啲數字點嚟？（生成規則）', 'Where do these numbers come from? (generation rules)')}>
        <div className="space-y-2 text-[13px] leading-[1.7] text-fg2">
          <p>{L('全部 data 喺瀏覽器入面用固定種子嘅偽隨機數生成，每次開都一樣。12 間虛構 partner × 7 個市場 × 4 個行業 × 6 季。', 'All data is generated in the browser from a fixed-seed pseudo-random generator, so it is identical on every load: 12 fictional partners × 7 markets × 4 industries × 6 quarters.')}</p>
          <p className="gc-mono text-[12px] leading-[1.7] text-fg3">
            workshops = qualified × rate(type) · pilots = workshops × w2p(tenure) · go-lives = pilots × p2p(industry, partner)<br />
            pipeline = qualified × deal size(type, industry) · investment = workshops × unit + pilots × unit<br />
            consumption[q] = consumption[q−1] × (1 − 1.2%) + go-lives[q−1] × ramp(type, industry)
          </p>
          <p>{L('之後再加幾件「event」（定義改動、一單大 deal、一個延期 go-live、新 partner 加入、一間 partner 冇晒 bench），全部寫咗喺 data 備註度。指導調查嘅答案就係由呢啲 event 嚟。', 'A handful of "events" are then applied (a definition change, one mega-deal, one slipped go-live, new partners joining, one partner running out of bench), each written up in the data notes. The guided investigations get their answers from these events.')}</p>
        </div>
      </Disclosure>

      {open && <PartnerDrawer id={open} filters={filters} onClose={close} />}
    </div>
  );
}
