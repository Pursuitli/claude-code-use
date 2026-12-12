'use client';

import React, { useMemo, useState } from 'react';
import { Bars, Legend, Lines, SERIES } from '../../_components/charts';
import { Segmented, cx } from '../../_components/ui';
import {
  INDUSTRIES, LAST_Q, MARKETS, PARTNERS, PARTNER_BY_ID, PTYPES, QUARTERS,
  agg, groupBy, isNewPartner, ratio, select, type Agg, type Filters, type Row,
} from './data';
import { Card, f, useL } from './kit';

/* ---------- 1. consumption trend by partner type (always all six quarters) ---------- */
export function ConsumptionTrend({ filters }: { filters: Filters }) {
  const L = useL();
  const types = PTYPES.filter((t) => filters.ptype === 'ALL' || filters.ptype === t.id);
  const data = useMemo(() => QUARTERS.map((q, qi) => {
    const rows = select(filters, qi, qi); const row: Record<string, string | number> = { q };
    for (const t of types) row[t.id] = agg(rows.filter((r) => PARTNER_BY_ID[r.p].type === t.id)).consumption;
    return row;
  }), [filters]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <Card title={L('Consumption 走勢（按 partner 類型）', 'Consumption trend by partner type')}
      sub={L('每季 partner 相關 consumption，US$。走勢圖一定顯示全部六季，唔跟季度範圍。', 'Partner-attached consumption per quarter, US$. The trend always shows all six quarters, whatever the quarter range.')}>
      <Lines data={data} x="q" fmt={f.usd} height={220}
        series={types.map((t) => ({ key: t.id, label: t.short, color: SERIES[PTYPES.findIndex((x) => x.id === t.id)] }))} />
    </Card>
  );
}

/* ---------- 2. funnel by stage + conversion split ---------- */
type Dim = 'industry' | 'market' | 'ptype' | 'tenure';
export function FunnelPanel({ filters }: { filters: Filters }) {
  const L = useL();
  const [dim, setDim] = useState<Dim>('industry');
  const rows = useMemo(() => select(filters), [filters]);
  const a = agg(rows);
  const stages = [
    { stage: L('合資格機會', 'Qualified'), n: a.qualified },
    { stage: L('資助 workshop', 'Funded workshop'), n: a.workshops },
    { stage: 'Pilot', n: a.pilots },
    { stage: L('上線 production', 'Production go-live'), n: a.goLives },
  ];
  const split = useMemo(() => {
    const key = (r: Row) => (dim === 'industry' ? r.ind : dim === 'market' ? r.m : dim === 'ptype' ? PARTNER_BY_ID[r.p].type : isNewPartner(r.p) ? 'new' : 'tenured');
    const g = groupBy(rows, key) as Record<string, Agg>;
    const names: { id: string; label: string }[] =
      dim === 'industry' ? INDUSTRIES.map((i) => ({ id: i.id, label: L(i.name) }))
      : dim === 'market' ? MARKETS.map((m) => ({ id: m.id, label: L(m.name) }))
      : dim === 'ptype' ? PTYPES.map((t) => ({ id: t.id, label: t.short }))
      : [{ id: 'tenured', label: L('資深 partner（窗口前已加入）', 'Tenured (joined before the window)') }, { id: 'new', label: L('新 partner（26Q1 加入）', 'New (onboarded 26Q1)') }];
    return names.filter((n) => g[n.id]).map((n) => ({ ...n, a: g[n.id] }));
  }, [rows, dim]); // eslint-disable-line react-hooks/exhaustive-deps
  const cell = (num: number, den: number) => (
    <td className="px-2 py-1.5 text-right">
      <span className="gc-num font-semibold text-fg">{f.pct(ratio(num, den))}</span>
      <span className={cx('gc-num ml-1.5 text-[11px]', den < 20 ? 'font-semibold text-warn' : 'text-fg4')}>{num}/{den}</span>
    </td>
  );
  return (
    <Card title={L('漏斗：各階段數量同轉化率', 'Funnel: volume and conversion by stage')}
      sub={L(`${f.range(filters.from, filters.to)} 期內到達每個階段嘅機會數。轉化率 = 下一階段 ÷ 上一階段（同期流量比率，唔係 cohort）。`, `Opportunities reaching each stage in ${f.range(filters.from, filters.to)}. Conversion = next stage ÷ previous stage (same-period flow ratio, not a cohort).`)}>
      <Bars data={stages} x="stage" series={[{ key: 'n', label: L('機會數', 'Opportunities') }]} horizontal height={150} fmt={(v) => f.num(v)} />
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-[12px] font-medium text-fg2">{L('轉化率拆開睇：', 'Split conversion by:')}</span>
        <Segmented size="sm" value={dim} onChange={setDim} options={[
          { value: 'industry', label: L('行業', 'Industry') }, { value: 'market', label: L('市場', 'Market') },
          { value: 'ptype', label: L('Partner 類型', 'Partner type') }, { value: 'tenure', label: L('新／舊 partner', 'Partner tenure') }]} />
      </div>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full min-w-[400px] border-collapse text-[12.5px]">
          <thead>
            <tr className="border-b border-rule text-[11px] text-fg3">
              <th className="px-2 py-1.5 text-left font-medium">{L('組別', 'Group')}</th>
              <th className="px-2 py-1.5 text-right font-medium">Qualified → workshop</th>
              <th className="px-2 py-1.5 text-right font-medium">Workshop → pilot</th>
              <th className="px-2 py-1.5 text-right font-medium">Pilot → production</th>
            </tr>
          </thead>
          <tbody>
            {split.map((s) => (
              <tr key={s.id} className="border-b border-rule2 last:border-0">
                <th scope="row" className="px-2 py-1.5 text-left font-medium text-fg2">{s.label}</th>
                {cell(s.a.workshops, s.a.qualified)}{cell(s.a.pilots, s.a.workshops)}{cell(s.a.goLives, s.a.pilots)}
              </tr>
            ))}
            <tr className="bg-panel">
              <th scope="row" className="px-2 py-1.5 text-left font-semibold text-fg">{L('合計', 'Total')}</th>
              {cell(a.workshops, a.qualified)}{cell(a.pilots, a.workshops)}{cell(a.goLives, a.pilots)}
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mt-1.5 text-[11.5px] leading-snug text-fg3">{L('細字係分子／分母；分母少過 20 會用警告色標示，因為幾單嘢就可以令個百分比大變。', 'Small figures are numerator/denominator; a denominator under 20 is flagged, because a few deals can swing the percentage.')}</p>
    </Card>
  );
}

/* ---------- 3. pipeline vs consumption by market ---------- */
export function MarketPanel({ filters }: { filters: Filters }) {
  const L = useL();
  const data = useMemo(() => {
    const g = groupBy(select(filters), (r) => r.m);
    return MARKETS.filter((m) => g[m.id]).map((m) => ({ m: m.id, sourced: g[m.id].sourced, influenced: g[m.id].influenced, consumption: g[m.id].consumption }));
  }, [filters]);
  return (
    <Card title={L('各市場：pipeline 對 consumption', 'Pipeline vs consumption by market')}
      sub={L(`${f.range(filters.from, filters.to)} 合計，US$。Pipeline 係期內新增嘅機會金額；consumption 係期內實際用量。兩樣唔係同一批客，亦唔係同一個時間。`, `${f.range(filters.from, filters.to)} totals, US$. Pipeline is the value of opportunities created in the period; consumption is what was actually used. They are not the same customers or the same moment in time.`)}>
      <Bars data={data} x="m" fmt={f.usd} height={230} series={[
        { key: 'sourced', label: L('Sourced pipeline（partner 搵返嚟）', 'Sourced pipeline') },
        { key: 'influenced', label: L('Influenced pipeline（partner 有份幫手）', 'Influenced pipeline') },
        { key: 'consumption', label: 'Consumption' }]} />
    </Card>
  );
}

/* ---------- 4. investment vs production wins by partner ---------- */
export function InvestPanel({ filters, onPick }: { filters: Filters; onPick: (id: string) => void }) {
  const L = useL();
  const list = useMemo(() => {
    const g = groupBy(select(filters), (r) => r.p);
    return PARTNERS.filter((p) => g[p.id]).map((p) => ({ p, a: g[p.id] })).sort((x, y) => y.a.invest - x.a.invest);
  }, [filters]);
  const maxI = Math.max(1, ...list.map((x) => x.a.invest)); const maxG = Math.max(1, ...list.map((x) => x.a.goLives));
  const series = [{ key: 'i', label: L('資助投入（workshop + pilot），US$', 'Funded investment (workshops + pilots), US$') }, { key: 'g', label: L('Production go-live 數', 'Production go-lives') }];
  return (
    <Card title={L('投入對成果：每間 partner', 'Investment vs production wins by partner')}
      sub={L(`${f.range(filters.from, filters.to)}。兩條 bar 各自有自己嘅比例（最長 = 該指標最大值），數字直接標喺旁邊。每個 go-live 成本 = 資助投入 ÷ go-live 數。`, `${f.range(filters.from, filters.to)}. Each bar has its own scale (longest = the maximum of that metric) and carries its value. Cost per go-live = funded investment ÷ go-lives.`)}>
      <Legend series={series} />
      <div className="space-y-1">
        <div className="grid grid-cols-[minmax(0,1fr)_68px] gap-2 text-[11px] text-fg3 sm:grid-cols-[150px_minmax(0,1fr)_76px]">
          <span className="hidden sm:block">Partner</span><span className="sm:hidden">Partner</span><span className="hidden sm:block" /><span className="text-right">{L('每個 go-live', 'Per go-live')}</span>
        </div>
        {list.map(({ p, a }) => (
          <button key={p.id} type="button" onClick={() => onPick(p.id)}
            className="grid w-full grid-cols-[minmax(0,1fr)_68px] items-center gap-x-2 rounded-md px-1 py-1 text-left hover:bg-panel sm:grid-cols-[150px_minmax(0,1fr)_76px]">
            <span className="col-span-2 truncate text-[12px] font-medium text-fg2 sm:col-span-1">{p.name}</span>
            <span className="min-w-0 space-y-0.5">
              <span className="flex items-center gap-1.5">
                <span className="h-2 rounded-r-[3px]" style={{ width: `${Math.max(1, (a.invest / maxI) * 72)}%`, background: SERIES[0] }} />
                <span className="gc-num text-[11px] text-fg3">{f.usd(a.invest)}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 rounded-r-[3px]" style={{ width: `${Math.max(1, (a.goLives / maxG) * 72)}%`, background: SERIES[1] }} />
                <span className={cx('gc-num text-[11px]', a.goLives < 5 ? 'font-semibold text-warn' : 'text-fg3')}>{a.goLives}</span>
              </span>
            </span>
            <span className="gc-num text-right text-[12px] font-semibold text-fg">{f.usd(ratio(a.invest, a.goLives))}</span>
          </button>
        ))}
      </div>
      <p className="mt-1.5 text-[11.5px] leading-snug text-fg3">{L('Go-live 少過 5 個會用警告色標示：呢個時候「每個 go-live 成本」好睇都唔代表啲乜。撳任何一行開 scorecard。', 'Fewer than 5 go-lives is flagged: a flattering cost per go-live means little at that size. Click any row to open the scorecard.')}</p>
    </Card>
  );
}

export const TREND_NOTE = LAST_Q;
