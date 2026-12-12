'use client';

import React from 'react';
import { Slider, Stat, fmt } from '../../_components/ui';
import { Bars, Lines } from '../../_components/charts';
import { Calc, ChartBox, Formula, Stats, useInputs, useZ } from './kit';
import { HOURS_PER_WEEK, SERIES_DAYS, fixedPrice, projectPnl, utilization } from './calc';

const pct0 = (v: number) => fmt.pct(v, 0);
const pct1 = (v: number) => fmt.pct(v, 1);
const tone = (m: number) => (m < 0 ? 'bad' : m < 0.2 ? 'warn' : 'ok') as 'bad' | 'warn' | 'ok';
const UTIL_STEPS = [0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.9, 0.95, 1];

/* ------------------------------------------------------------------ */
/* 1. Consulting project P&L (time & materials)                        */
/* ------------------------------------------------------------------ */

const PNL = { team: 5, weeks: 10, util: 0.8, rate: 150, realisation: 1, costRate: 80 };

export function ProjectPnl() {
  const z = useZ();
  const { s, set, reset } = useInputs(PNL);
  const r = projectPnl(s);
  const curve = UTIL_STEPS.map((u) => ({ u: pct0(u), margin: projectPnl({ ...s, util: u }).margin }));
  return (
    <Calc title={z('① consultant 項目損益（T&M）', '1 · Consulting project P&L (T&M)')} onReset={reset}
      inputs={<>
        <Slider label={z('團隊人數', 'Team size')} value={s.team} onChange={set('team')} min={1} max={30} />
        <Slider label={z('項目長度（星期）', 'Duration (weeks)')} value={s.weeks} onChange={set('weeks')} min={2} max={52} hint={z(`每人每星期 ${HOURS_PER_WEEK} 小時`, `${HOURS_PER_WEEK} hours per person per week`)} />
        <Slider label={z('Billable utilization', 'Billable utilization')} value={s.util} onChange={set('util')} min={0.4} max={1} step={0.01} format={pct0} hint={z('團隊可用時數入面，有幾多可以向客戶收費', 'Share of the team’s available hours that can be charged to the client')} />
        <Slider label={z('Bill rate（每小時）', 'Bill rate (per hour)')} value={s.rate} onChange={set('rate')} min={30} max={400} step={5} format={(v) => fmt.usd(v)} hint={z(`即每日 ${fmt.usd(s.rate * 8)}`, `= ${fmt.usd(s.rate * 8)} per day`)} />
        <Slider label={z('Realisation（實收率）', 'Realisation')} value={s.realisation} onChange={set('realisation')} min={0.6} max={1} step={0.01} format={pct0} hint={z('Discount、write-off 之後，標準價實際收到幾多', 'What you actually collect of the standard rate after discounts and write-offs')} />
        <Slider label={z('Loaded cost（每小時）', 'Loaded cost (per hour)')} value={s.costRate} onChange={set('costRate')} min={15} max={250} step={5} format={(v) => fmt.usd(v)} hint={z('人工、福利、分攤開支；有冇 bill 都要畀', 'Salary, benefits, overhead share; paid whether billed or not')} />
      </>}>
      <Stats>
        <Stat label={z('可用時數', 'Available hours')} value={fmt.num(r.available)} sub={z(`可收費 ${fmt.num(r.billable)}`, `${fmt.num(r.billable)} billable`)} />
        <Stat label={z('收入', 'Revenue')} value={fmt.usdK(r.revenue)} />
        <Stat label={z('Delivery 成本', 'Delivery cost')} value={fmt.usdK(r.cost)} />
        <Stat label={z('Gross margin', 'Gross profit')} value={fmt.usdK(r.gp)} tone={tone(r.margin)} />
        <Stat label={z('Gross margin', 'Gross margin')} value={pct1(r.margin)} tone={tone(r.margin)} />
        <Stat label={z('打和 utilization', 'Break-even utilization')} value={pct1(r.breakEvenUtil)} sub={z('低過呢個數就蝕', 'Below this the project loses money')} />
      </Stats>
      <ChartBox title={z('Gross margin vs utilization（其他輸入不變）', 'Gross margin vs utilization (other inputs held)')}
        note={z('條線係彎嘅：成本固定，utilization 每跌一點，gross margin 跌得愈嚟愈快。', 'The curve bends: cost is fixed, so each point of utilization lost costs more margin than the last.')}>
        <Lines data={curve} x="u" series={[{ key: 'margin', label: z('Gross margin', 'Gross margin') }]} fmt={pct0} height={210}
          refLine={{ value: r.margin, label: z(`而家：${pct0(s.util)} → ${pct1(r.margin)}`, `Now: ${pct0(s.util)} → ${pct1(r.margin)}`) }} />
      </ChartBox>
      <Formula lines={[
        'available hours = team × weeks × 40',
        'revenue = available hours × utilization × bill rate × realisation',
        'delivery cost = available hours × loaded cost',
        'gross margin = (revenue − delivery cost) ÷ revenue',
        'break-even utilization = loaded cost ÷ (bill rate × realisation)',
      ]} example={z('5 人 × 10 星期 × 40 = 2,000 小時；× 80% × $150 = $240,000 收入；成本 2,000 × $80 = $160,000；gross margin $80,000 = 33.3%。', '5 people × 10 weeks × 40 = 2,000 hours; × 80% × $150 = $240,000 revenue; cost 2,000 × $80 = $160,000; gross profit $80,000 = 33.3%.')} />
    </Calc>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Engineer utilization: where the year goes                        */
/* ------------------------------------------------------------------ */

const UTIL = { leave: 35, training: 10, internal: 15, bench: 20, rate: 150, realisation: 1, costYear: 150000, heads: 20 };

export function Utilization() {
  const z = useZ();
  const { s, set, reset } = useInputs(UTIL);
  const r = utilization(s);
  const days = (v: number) => `${v} ${z('日', 'days')}`;
  const curve = UTIL_STEPS.map((u) => ({ u: pct0(u), margin: r.marginAt(u) }));
  const split = [
    { k: z('可收費', 'Billable'), v: r.billableDays },
    { k: z('Bench（冇項目）', 'Bench (unassigned)'), v: s.bench },
    { k: z('內部／pre-sales', 'Internal / pre-sales'), v: s.internal },
    { k: z('培訓、考證書', 'Training, certification'), v: s.training },
    { k: z('假期', 'Leave, holidays'), v: s.leave },
  ];
  return (
    <Calc title={z('② 工程師 utilization', '2 · Engineer utilization')} onReset={reset}
      inputs={<>
        <Slider label={z('年假＋公眾假期', 'Leave + public holidays')} value={s.leave} onChange={set('leave')} min={15} max={50} format={days} hint={z('全年 260 個工作天減呢個數 = 可用日數', '260 working days minus this = available days')} />
        <Slider label={z('培訓同考證書', 'Training and certification')} value={s.training} onChange={set('training')} min={0} max={40} format={days} />
        <Slider label={z('內部工作／pre-sales', 'Internal work / pre-sales')} value={s.internal} onChange={set('internal')} min={0} max={60} format={days} />
        <Slider label={z('Bench（等項目）', 'Bench (waiting for work)')} value={s.bench} onChange={set('bench')} min={0} max={120} format={days} />
        <Slider label={z('Bill rate（每小時）', 'Bill rate (per hour)')} value={s.rate} onChange={set('rate')} min={30} max={400} step={5} format={(v) => fmt.usd(v)} />
        <Slider label={z('Realisation', 'Realisation')} value={s.realisation} onChange={set('realisation')} min={0.6} max={1} step={0.01} format={pct0} />
        <Slider label={z('每人每年 loaded cost', 'Loaded cost per person per year')} value={s.costYear} onChange={set('costYear')} min={30000} max={300000} step={5000} format={fmt.usdK} />
        <Slider label={z('Practice 人數', 'Practice headcount')} value={s.heads} onChange={set('heads')} min={1} max={200} />
      </>}>
      <Stats>
        <Stat label={z('Billable utilization', 'Billable utilization')} value={pct1(r.util)} sub={z(`${fmt.num(r.billableHours)} ÷ ${fmt.num(r.availableHours)} 小時`, `${fmt.num(r.billableHours)} ÷ ${fmt.num(r.availableHours)} hours`)} tone={r.util >= 0.75 ? 'ok' : r.util >= 0.65 ? 'warn' : 'bad'} />
        <Stat label={z('用 2,000 小時做分母', 'On a 2,000-hour basis')} value={pct1(r.utilOn2000)} sub={z('同一個人，分母唔同，數就唔同', 'Same person, different denominator, different number')} />
        <Stat label={z('每人每年收入', 'Revenue per consultant')} value={fmt.usdK(r.revenue)} />
        <Stat label={z('每人 gross margin', 'Margin per consultant')} value={pct1(r.margin)} tone={tone(r.margin)} sub={fmt.usdK(r.gp)} />
        <Stat label={z('打和 utilization', 'Break-even utilization')} value={pct1(r.breakEvenUtil)} />
        <Stat label={z('成個 practice gross margin', 'Practice gross profit')} value={fmt.usdK(r.firmGp)} tone={tone(r.margin)} sub={z(`收入 ${fmt.usdK(r.firmRevenue)}`, `on ${fmt.usdK(r.firmRevenue)} revenue`)} />
      </Stats>
      <ChartBox title={z('一年 260 個工作天去咗邊', 'Where the 260 working days go')}
        note={z(`每一日 bench 即係少收 ${fmt.usd(r.benchDayCost)}，但成本照畀。`, `Each bench day is ${fmt.usd(r.benchDayCost)} of revenue not earned, with the cost still paid.`)}>
        <div className="flex h-5 w-full overflow-hidden rounded">
          {split.map((x, i) => x.v > 0 && <div key={x.k} title={`${x.k}: ${x.v}`} style={{ width: `${(x.v / 260) * 100}%`, background: SERIES_DAYS[i] }} />)}
        </div>
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-fg2">
          {split.map((x, i) => <span key={x.k} className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: SERIES_DAYS[i] }} />{x.k} <span className="gc-num font-semibold text-fg">{x.v}</span></span>)}
        </div>
      </ChartBox>
      <ChartBox title={z('每人 gross margin vs utilization', 'Margin per consultant vs utilization')}>
        <Lines data={curve} x="u" series={[{ key: 'margin', label: z('Gross margin', 'Gross margin') }]} fmt={pct0} height={200}
          refLine={{ value: r.margin, label: z(`而家：${pct0(r.util)} → ${pct1(r.margin)}`, `Now: ${pct0(r.util)} → ${pct1(r.margin)}`) }} />
      </ChartBox>
      <Formula lines={[
        'available hours = (260 − leave days) × 8',
        'billable hours = available − training − internal − bench',
        'utilization = billable hours ÷ available hours',
        'revenue per consultant = billable hours × bill rate × realisation',
        'margin = (revenue − loaded cost) ÷ revenue',
      ]} example={z('260 − 35 = 225 日 = 1,800 小時；減 10 + 15 + 20 日 = 180 日 = 1,440 小時；1,440 ÷ 1,800 = 80%；× $150 = $216,000；減 $150,000 = $66,000（30.6%）。', '260 − 35 = 225 days = 1,800 hours; less 10 + 15 + 20 days = 180 days = 1,440 hours; 1,440 ÷ 1,800 = 80%; × $150 = $216,000; less $150,000 = $66,000 (30.6%).')} />
    </Calc>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Fixed-price project margin under overrun                         */
/* ------------------------------------------------------------------ */

const FP = { price: 300000, estHours: 2500, costRate: 80, overrun: 0.2, recovered: 0, ai: 0 };
const signed = (v: number) => `${v > 0 ? '+' : ''}${(v * 100).toFixed(0)}%`;

export function FixedPrice() {
  const z = useZ();
  const { s, set, reset } = useInputs(FP);
  const r = fixedPrice(s);
  const bars = r.cases.map((c) => ({ c: `${signed(c.o)} · p=${pct0(c.p)}`, margin: c.margin }));
  return (
    <Calc title={z('③ Fixed-price 項目 gross margin', '3 · Fixed-price project margin')} onReset={reset}
      inputs={<>
        <Slider label={z('Contract 價', 'Contract price')} value={s.price} onChange={set('price')} min={50000} max={2000000} step={10000} format={fmt.usdK} />
        <Slider label={z('估算工時', 'Estimated effort (hours)')} value={s.estHours} onChange={set('estHours')} min={400} max={20000} step={100} format={(v) => fmt.num(v)} hint={z(`隱含 unit price ${fmt.usd(r.impliedRate, 0)}／小時`, `Implied rate ${fmt.usd(r.impliedRate, 0)} per hour`)} />
        <Slider label={z('Loaded cost（每小時）', 'Loaded cost (per hour)')} value={s.costRate} onChange={set('costRate')} min={15} max={250} step={5} format={(v) => fmt.usd(v)} />
        <Slider label={z('實際超支（工時）', 'Actual overrun (effort)')} value={s.overrun} onChange={set('overrun')} min={-0.2} max={1} step={0.05} format={signed} hint={z('範圍唔清、等客戶俾 data、等簽收，都會變成超支', 'Unclear scope, waiting for client data and sign-off all show up here')} />
        <Slider label={z('超支有幾多用 change order 收返', 'Overrun recovered by change orders')} value={s.recovered} onChange={set('recovered')} min={0} max={1} step={0.05} format={pct0} />
        <Slider label={z('AI 輔助 delivery 慳到嘅工時', 'Effort saved by AI-assisted delivery')} value={s.ai} onChange={set('ai')} min={0} max={0.5} step={0.05} format={pct0} hint={z('Fixed price 之下，慳到嘅工時歸 partner', 'Under fixed price the partner keeps the saving')} />
      </>}>
      <Stats>
        <Stat label={z('計劃 gross margin', 'Planned margin')} value={pct1(r.plannedMargin)} sub={z(`計劃成本 ${fmt.usdK(r.plannedCost)}`, `planned cost ${fmt.usdK(r.plannedCost)}`)} />
        <Stat label={z('實際 gross margin', 'Actual margin')} value={pct1(r.margin)} tone={tone(r.margin)} sub={z(`${fmt.num(r.actualHours)} 小時；gross margin ${fmt.usdK(r.gp)}`, `${fmt.num(r.actualHours)} hours; GP ${fmt.usdK(r.gp)}`)} />
        <Stat label={z('打和超支', 'Break-even overrun')} value={signed(r.breakEvenOverrun)} sub={z('冇 change order、冇 AI 之下', 'With no change orders and no AI saving')} />
        <Stat label={z('概率加權 gross margin', 'Probability-weighted margin')} value={pct1(r.expectedMargin)} tone={tone(r.expectedMargin)} sub={z('用下面六個情境', 'Across the six cases below')} />
        <Stat label={z('蝕本機會', 'Chance of a loss')} value={pct0(r.lossProb)} tone={r.lossProb > 0 ? 'bad' : 'ok'} />
        <Stat label={z('同樣工時用 T&M 做', 'Same hours on T&M')} value={pct1(r.tm.margin)} sub={z(`收入 ${fmt.usdK(r.tm.revenue)}；gross margin ${fmt.usdK(r.tm.gp)}`, `revenue ${fmt.usdK(r.tm.revenue)}; GP ${fmt.usdK(r.tm.gp)}`)} />
      </Stats>
      <ChartBox title={z('六個超支情境下嘅 gross margin （概率係示意）', 'Margin in six overrun cases (probabilities are illustrative)')}
        note={z('T&M 係一條平線；fixed price 係一個分佈：上面多幾點，下面可以去到負數。睇分佈，唔好淨係睇平均。', 'T&M is a flat line; fixed price is a distribution: a few points of upside, and a tail that goes negative. Read the spread, not only the mean.')}>
        <Bars data={bars} x="c" series={[{ key: 'margin', label: z('Fixed-price gross margin', 'Fixed-price margin') }]} fmt={pct0} height={220}
          refLine={{ value: r.tm.margin, label: z(`T&M：${pct0(r.tm.margin)}`, `T&M: ${pct0(r.tm.margin)}`) }} />
      </ChartBox>
      <Formula lines={[
        'actual hours = estimate × (1 + overrun) × (1 − AI saving)',
        'change-order revenue = overrun hours × recovered % × (price ÷ estimate)',
        'fixed-price margin = (price + change orders − actual hours × cost rate) ÷ (price + change orders)',
        'break-even overrun = price ÷ (estimate × cost rate) − 1',
        'T&M margin = 1 − cost rate ÷ implied rate',
      ]} example={z('$300,000 contract、估 2,500 小時、成本 $80：計劃成本 $200,000，gross margin 33.3%。超支 20% → 3,000 小時 → 成本 $240,000 → gross margin 20.0%。超支 50% 就打和。', '$300,000 price, 2,500 hours estimated at $80: planned cost $200,000, margin 33.3%. A 20% overrun → 3,000 hours → cost $240,000 → margin 20.0%. A 50% overrun breaks even.')} />
    </Calc>
  );
}
