'use client';

import React from 'react';
import { Segmented, Slider, Stat, fmt } from '../../_components/ui';
import { Bars } from '../../_components/charts';
import { Calc, ChartBox, Formula, Stats, useInputs, useZ } from './kit';
import { FIXED_LAYERS as F, pyramid, type PyramidIn } from './calc';

const pct0 = (v: number) => fmt.pct(v, 0);
const pct1 = (v: number) => fmt.pct(v, 1);
const D: PyramidIn = { managers: 3, consultants: 10, rate: 125, cost: 55, offshore: 0, ai: 0, model: 'tm' };

/** The leverage model: one partner, a layer of managers, a base of consultants. */
export function Pyramid() {
  const z = useZ();
  const { s, set, reset } = useInputs(D);
  const r = pyramid(s);
  const base = pyramid({ ...s, offshore: 0, ai: 0, model: 'tm' });
  const delta = r.margin - base.margin;
  const L = r.layers;
  const bars = [
    { layer: z('Partner', 'Partner'), revenue: L.partner.revenue, cost: L.partner.cost },
    { layer: z('Manager', 'Managers'), revenue: L.mgr.revenue, cost: L.mgr.cost },
    { layer: z('本地 consultant', 'Onshore consultants'), revenue: L.on.revenue, cost: L.on.cost },
    { layer: z('Offshore consultant', 'Offshore consultants'), revenue: L.off.revenue, cost: L.off.cost },
  ];
  const widths = [1, s.managers, Math.max(0.5, r.heads - 1 - s.managers)];
  const maxW = Math.max(...widths);
  return (
    <Calc title={z('金字塔：leverage model', 'The pyramid: leverage model')} onReset={reset}
      inputs={<>
        <Slider label={z('每個 partner 帶幾多個 manager', 'Managers per partner')} value={s.managers} onChange={set('managers')} min={1} max={8} />
        <Slider label={z('每個 partner 帶幾多個 consultant', 'Consultants per partner')} value={s.consultants} onChange={set('consultants')} min={2} max={40} />
        <Slider label={z('本地 consultant bill rate（每小時）', 'Onshore consultant bill rate (per hour)')} value={s.rate} onChange={set('rate')} min={60} max={250} step={5} format={(v) => fmt.usd(v)} />
        <Slider label={z('本地 consultant loaded cost（每小時）', 'Onshore consultant loaded cost (per hour)')} value={s.cost} onChange={set('cost')} min={25} max={150} step={5} format={(v) => fmt.usd(v)} />
        <Slider label={z('Consultant 層 offshore 比例', 'Offshore share of the consultant layer')} value={s.offshore} onChange={set('offshore')} min={0} max={0.9} step={0.05} format={pct0} hint={z(`Offshore：bill $${F.offshore.rate}、成本 $${F.offshore.cost}／小時`, `Offshore: bill $${F.offshore.rate}, cost $${F.offshore.cost} per hour`)} />
        <Slider label={z('AI 輔助 delivery：少用幾多初級工時', 'AI-assisted delivery: junior hours no longer needed')} value={s.ai} onChange={set('ai')} min={0} max={0.6} step={0.05} format={pct0} />
        <div>
          <div className="mb-1.5 text-[12.5px] font-medium text-fg2">{z('慳咗嘅工時，收入點計', 'What happens to revenue for the hours saved')}</div>
          <Segmented size="sm" value={s.model} onChange={set('model')} options={[{ value: 'tm', label: z('T&M：收少咗', 'T&M: billed less') }, { value: 'fp', label: z('Fixed price：價錢不變', 'Fixed price: price held') }]} />
        </div>
      </>}>
      <div className="flex flex-col items-center gap-1" aria-hidden>
        {[z('Partner', 'Partner'), z('Manager', 'Managers'), z('Consultant', 'Consultants')].map((n, i) => (
          <div key={n} className="flex h-7 items-center justify-center rounded border border-rule2 bg-panel text-[11.5px] font-medium text-fg2" style={{ width: `${Math.max(22, (widths[i] / maxW) * 100)}%` }}>
            {n} × {i === 0 ? 1 : i === 1 ? s.managers : fmt.num(r.heads - 1 - s.managers, 1)}
          </div>
        ))}
      </div>
      <Stats>
        <Stat label={z('Leverage', 'Leverage')} value={`1 : ${fmt.num(r.leverage, 1)}`} sub={z('一個 partner 帶幾多人', 'staff per partner')} />
        <Stat label={z('綜合 gross margin', 'Blended gross margin')} value={pct1(r.margin)} tone={r.margin < 0.2 ? 'warn' : 'ok'} sub={z(`對比基本情況 ${delta >= 0 ? '+' : ''}${(delta * 100).toFixed(1)} 點`, `${delta >= 0 ? '+' : ''}${(delta * 100).toFixed(1)} pts vs base case`)} />
        <Stat label={z('每個 partner 嘅 gross margin', 'Gross profit per partner')} value={fmt.usdK(r.gp)} sub={z(`基本情況 ${fmt.usdK(base.gp)}`, `base case ${fmt.usdK(base.gp)}`)} />
        <Stat label={z('收入', 'Revenue')} value={fmt.usdK(r.revenue)} />
        <Stat label={z('每人收入', 'Revenue per head')} value={fmt.usdK(r.revPerHead)} />
        <Stat label={z('人數', 'Headcount')} value={fmt.num(r.heads, 1)} />
      </Stats>
      <ChartBox title={z('每層一年嘅收入同成本', 'Annual revenue and cost by layer')}
        note={z('Partner 層本身係蝕嘅（要去賣嘢），錢係下面嗰層賺返嚟。所以底層一縮，成座塔嘅 gross margin 就跌，除非價錢唔跟工時走。', 'The partner layer loses money on its own (partners sell). The base earns it back. Shrink the base and the whole pyramid’s margin falls, unless price stops following hours.')}>
        <Bars data={bars} x="layer" series={[{ key: 'revenue', label: z('收入', 'Revenue') }, { key: 'cost', label: z('成本', 'Cost') }]} fmt={fmt.usdK} height={220} />
      </ChartBox>
      <Formula lines={[
        'layer revenue = heads × 2,000 h × utilization × bill rate',
        'layer cost = heads × 2,000 h × loaded cost',
        'blended margin = (Σ revenue − Σ cost) ÷ Σ revenue',
        `fixed inputs: partner $${F.partner.rate}/$${F.partner.cost} at ${pct0(F.partner.util)}; manager $${F.manager.rate}/$${F.manager.cost} at ${pct0(F.manager.util)}; consultants at ${pct0(F.consultantUtil)}`,
        'AI saving: consultant heads × (1 − saving); T&M revenue falls with them, fixed-price revenue does not',
      ]} example={z('10 個 consultant × 2,000 × 85% × $125 = $2,125,000 收入，成本 10 × 2,000 × $55 = $1,100,000。加 partner（$240K 收入／$440K 成本）同 3 個 manager（$924K／$720K）：$3,289,000 收入、$2,260,000 成本、gross margin 31.3%。', '10 consultants × 2,000 × 85% × $125 = $2,125,000 revenue against 10 × 2,000 × $55 = $1,100,000 cost. Add the partner ($240K revenue / $440K cost) and 3 managers ($924K / $720K): $3,289,000 revenue, $2,260,000 cost, 31.3% margin.')} />
    </Calc>
  );
}
