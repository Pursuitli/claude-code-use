'use client';
import React, { useMemo, useState } from 'react';
import type { ComponentType } from 'react';
import { useLang } from '@/lib/gcp/store';
import { Button, Eyebrow, Panel, Segmented, SimBadge, Slider, Stat, cx, fmt } from '../../_components/ui';
import { SERIES } from '../../_components/charts';

type B = { zh: string; en: string };

/* =====================================================================
   1. funnel — partner-registered opportunities → consumption revenue
===================================================================== */

interface F {
  n: number;            // partner-registered opportunities per year
  c: number[];          // six stage-to-stage conversion rates
  w: number;            // funding per workshop
  p: number;            // funding per POC / pilot
  a: number;            // steady-state annual consumption per production workload
  ramp: number;         // months from go-live to steady state (linear)
  gm: number;           // gross margin on consumption
}

const STAGE_LABELS: B[] = [
  { zh: 'Partner 登記嘅機會', en: 'Partner-registered opportunities' },
  { zh: '通過資格評估', en: 'Qualified' },
  { zh: '獲 funding workshop', en: 'Funded workshop' },
  { zh: '獲 funding POC／pilot', en: 'Funded POC / pilot' },
  { zh: 'Technical win', en: 'Technical win' },
  { zh: 'Production go-live', en: 'Production go-live' },
  { zh: '第 12 個月仍有 consumption', en: 'Still consuming at month 12' },
];
const CONV_LABELS: B[] = [
  { zh: '登記 → 合資格', en: 'Registered → qualified' },
  { zh: '合資格 → workshop', en: 'Qualified → workshop' },
  { zh: 'Workshop → pilot', en: 'Workshop → pilot' },
  { zh: 'Pilot → technical win', en: 'Pilot → technical win' },
  { zh: 'Technical win → go-live', en: 'Technical win → go-live' },
  { zh: 'Go-live → 第 12 個月留存', en: 'Go-live → retained at month 12' },
];

const PRESETS: Record<string, { label: B; note: B; f: F }> = {
  healthy: {
    label: { zh: '健康', en: 'Healthy' },
    note: { zh: '資格評估嚴，pilot 有 success criteria，大部分 technical win 上到線。', en: 'Tight qualification, pilots with success criteria, most technical wins reach production.' },
    f: { n: 200, c: [0.5, 0.4, 0.5, 0.75, 0.8, 0.75], w: 25000, p: 150000, a: 1200000, ramp: 6, gm: 0.5 },
  },
  purgatory: {
    label: { zh: 'Pilot purgatory', en: 'Pilot purgatory' },
    note: { zh: 'Pilot 批得鬆，做完冇人接手去 production。錢用咗喺 pilot，consumption 冇出現。', en: 'Pilots are approved loosely and nobody carries them to production. Money goes into pilots; consumption does not appear.' },
    f: { n: 200, c: [0.5, 0.4, 0.75, 0.5, 0.2, 0.6], w: 25000, p: 150000, a: 1200000, ramp: 6, gm: 0.5 },
  },
  spray: {
    label: { zh: '周圍派錢', en: 'Spray and pray' },
    note: { zh: '登記多、資格評估鬆、乜都 funding。Workload 細，留存差。', en: 'Many registrations, loose qualification, everything gets funded. Small workloads, weak retention.' },
    f: { n: 600, c: [0.3, 0.7, 0.6, 0.4, 0.4, 0.6], w: 25000, p: 100000, a: 600000, ramp: 6, gm: 0.5 },
  },
  bigbets: {
    label: { zh: '少量大注', en: 'Few big bets' },
    note: { zh: '機會少但大，每個 pilot 投入重。回報高，但輸一兩個就改變成個結果。', en: 'Few, large opportunities with heavy investment per pilot. High return, but one or two losses change the whole result.' },
    f: { n: 40, c: [0.6, 0.5, 0.65, 0.75, 0.8, 0.9], w: 50000, p: 400000, a: 4000000, ramp: 9, gm: 0.5 },
  },
};

function calc(f: F) {
  const counts = [f.n];
  f.c.forEach((r) => counts.push(counts[counts.length - 1] * r));
  const invest = counts[2] * f.w + counts[3] * f.p;
  const live = counts[5];
  const retained = counts[6];
  const perMonth = f.a / 12;
  const rampF = (m: number) => Math.min(1, m / f.ramp);
  let y1 = 0;
  for (let m = 1; m <= 12; m++) y1 += rampF(m);
  const year1 = retained * perMonth * y1;
  const runRate = retained * f.a;
  const roi = invest > 0 ? (runRate * f.gm) / invest : 0;
  let payback: number | null = null; let cum = 0;
  for (let m = 1; m <= 240 && invest > 0 && retained > 0; m++) {
    cum += retained * perMonth * f.gm * rampF(m);
    if (cum >= invest - 1e-6) { payback = m; break; }
  }
  return { counts, invest, live, retained, year1, runRate, roi, payback, costPer: live > 0 ? invest / live : 0 };
}

const one = (v: number) => (v >= 100 ? v.toFixed(0) : v.toFixed(1).replace(/\.0$/, ''));

function Funnel() {
  const lang = useLang();
  const [preset, setPreset] = useState('healthy');
  const [f, setF] = useState<F>(PRESETS.healthy.f);
  const r = useMemo(() => calc(f), [f]);
  const sens = useMemo(() => f.c.map((v, i) => {
    const c = f.c.slice(); c[i] = Math.min(1, v + 0.1);
    return calc({ ...f, c }).roi - r.roi;
  }), [f, r.roi]);
  const maxS = Math.max(...sens, 1e-9);
  const best = sens.indexOf(Math.max(...sens));
  const set = (patch: Partial<F>) => { setF({ ...f, ...patch }); setPreset(''); };
  const setC = (i: number, v: number) => { const c = f.c.slice(); c[i] = v; set({ c }); };
  const pc = (v: number) => fmt.pct(v);

  return (
    <Panel>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Eyebrow>{lang === 'zh' ? 'Funnel dashboard · 由 partner 機會到 consumption 收入' : 'Funnel dashboard · partner opportunities to consumption revenue'}</Eyebrow>
        <SimBadge />
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Segmented size="sm" value={preset} onChange={(v) => { setPreset(v); setF(PRESETS[v].f); }}
          options={Object.entries(PRESETS).map(([k, v]) => ({ value: k, label: v.label[lang] }))} />
        <span className="text-[12px] text-fg3">{preset ? PRESETS[preset].note[lang] : (lang === 'zh' ? '自訂' : 'Custom')}</span>
      </div>

      <div className="mt-4 grid gap-5 lg:grid-cols-[1fr_1fr]">
        <div>
          <div className="space-y-1.5">
            {r.counts.map((v, i) => (
              <div key={i}>
                <div className="flex items-baseline justify-between gap-2 text-[12px]">
                  <span className="text-fg2">{STAGE_LABELS[i][lang]}</span>
                  <span className="gc-num font-semibold text-fg">{one(v)}{i > 0 && <span className="ml-1.5 font-normal text-fg3">{pc(f.c[i - 1])}</span>}</span>
                </div>
                <div className="mt-0.5 h-3.5 w-full rounded-sm bg-well">
                  <div className="h-3.5 rounded-r-[4px]" style={{ width: `${Math.max(0.5, (v / r.counts[0]) * 100)}%`, background: SERIES[0] }} />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-2 text-[11.5px] leading-[1.6] text-fg3">
            {lang === 'zh' ? '數量係期望值（上一級 × conversion rate），所以會有小數。橫條長度 = 佔頂層嘅比例。' : 'Counts are expected values (previous stage × conversion rate), so decimals appear. Bar length = share of the top of the funnel.'}
          </p>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <Stat label={lang === 'zh' ? '總投資' : 'Total investment'} value={fmt.usdK(r.invest)} sub={lang === 'zh' ? 'workshop + pilot funding' : 'workshop + pilot funding'} />
            <Stat label={lang === 'zh' ? '每個 production workload 成本' : 'Cost per production workload'} value={r.live > 0 ? fmt.usdK(r.costPer) : '—'} sub={lang === 'zh' ? '總投資 ÷ go-live 數' : 'investment ÷ go-lives'} />
            <Stat label={lang === 'zh' ? '年度 consumption（穩定期）' : 'Annual consumption (run-rate)'} value={fmt.usdK(r.runRate)} sub={lang === 'zh' ? `Go-live 後首 12 個月：${fmt.usdK(r.year1)}` : `First 12 months after go-live: ${fmt.usdK(r.year1)}`} />
            <Stat label={lang === 'zh' ? 'ROI 倍數' : 'ROI multiple'} value={`${r.roi.toFixed(2)}×`} tone={r.roi >= 1 ? 'ok' : r.roi >= 0.5 ? 'warn' : 'bad'} sub={lang === 'zh' ? '年度 gross margin ÷ 總投資' : 'annual gross margin ÷ investment'} />
            <Stat label={lang === 'zh' ? 'Payback period' : 'Payback'} value={r.payback ? (lang === 'zh' ? `${r.payback} 個月` : `${r.payback} months`) : (lang === 'zh' ? '20 年內唔 payback' : 'not within 20 years')} tone={r.payback && r.payback <= 18 ? 'ok' : r.payback && r.payback <= 36 ? 'warn' : 'bad'} sub={lang === 'zh' ? '由 go-live 起計' : 'counted from go-live'} />
            <Stat label={lang === 'zh' ? 'Bottleneck' : 'Bottleneck'} value={<span className="text-[14px] leading-snug">{CONV_LABELS[best][lang]}</span>} sub={lang === 'zh' ? '加 10 個百分點，ROI 升得最多' : '+10 points here lifts ROI most'} />
          </div>
        </div>

        <div className="space-y-3">
          <Slider label={lang === 'zh' ? '每年 partner 登記機會' : 'Partner-registered opportunities per year'} value={f.n} min={20} max={800} step={20} onChange={(v) => set({ n: v })} />
          <div className="grid gap-3 sm:grid-cols-2">
            {f.c.map((v, i) => <Slider key={i} label={CONV_LABELS[i][lang]} value={v} min={0.05} max={1} step={0.05} format={pc} onChange={(x) => setC(i, x)} />)}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Slider label={lang === 'zh' ? '每個 workshop funding' : 'Funding per workshop'} value={f.w} min={0} max={100000} step={5000} format={fmt.usdK} onChange={(v) => set({ w: v })} />
            <Slider label={lang === 'zh' ? '每個 pilot funding' : 'Funding per pilot'} value={f.p} min={0} max={600000} step={25000} format={fmt.usdK} onChange={(v) => set({ p: v })} />
            <Slider label={lang === 'zh' ? '每個 workload 年度 consumption' : 'Annual consumption per workload'} value={f.a} min={100000} max={6000000} step={100000} format={fmt.usdK} onChange={(v) => set({ a: v })} />
            <Slider label={lang === 'zh' ? 'Consumption 爬升期' : 'Consumption ramp'} value={f.ramp} min={1} max={18} format={(v) => (lang === 'zh' ? `${v} 個月` : `${v} months`)} onChange={(v) => set({ ramp: v })} />
            <Slider label={lang === 'zh' ? 'Consumption gross margin （假設）' : 'Gross margin on consumption (assumed)'} value={f.gm} min={0.2} max={0.8} step={0.05} format={pc} onChange={(v) => set({ gm: v })} />
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-lg border border-rule2 p-3.5">
        <Eyebrow>{lang === 'zh' ? '敏感度：邊一個 conversion rate 加 10 個百分點，ROI 升得最多？' : 'Sensitivity: which conversion rate, raised 10 points, lifts ROI most?'}</Eyebrow>
        <div className="mt-2.5 grid gap-1.5">
          {sens.map((d, i) => (
            <div key={i} className="grid grid-cols-[minmax(120px,190px)_1fr_64px] items-center gap-2 text-[12px]">
              <span className={cx(i === best ? 'font-semibold text-fg' : 'text-fg2')}>{CONV_LABELS[i][lang]}</span>
              <div className="h-3 rounded-sm bg-well"><div className="h-3 rounded-r-[4px]" style={{ width: `${Math.max(0, (d / maxS) * 100)}%`, background: SERIES[0], opacity: i === best ? 1 : 0.45 }} /></div>
              <span className="gc-num text-right text-fg">{d >= 0 ? '+' : ''}{d.toFixed(2)}×</span>
            </div>
          ))}
        </div>
        <p className="mt-2.5 text-[12px] leading-[1.65] text-fg3">
          {lang === 'zh'
            ? '留意頭兩行永遠係 +0.00×：登記量同資格率令投資同收入按同一比例變大，ROI 唔變，只係規模變。ROI 只會喺 workshop 之後嘅 conversion rate 郁先會變。'
            : 'Notice the first two rows are always +0.00×: more registrations or a higher qualification rate scale investment and revenue by the same factor, so ROI does not move, only the size of the programme. ROI moves only when conversion after the workshop moves.'}
        </p>
      </div>

      <div className="mt-3 rounded-lg bg-panel px-3.5 py-3 text-[12px] leading-[1.75] text-fg3">
        <div className="font-semibold text-fg2">{lang === 'zh' ? '公式' : 'Formulas'}</div>
        <div className="gc-num">
          {lang === 'zh' ? '總投資 = workshop 數 × 每個 funding + pilot 數 × 每個 funding' : 'Investment = workshops × funding each + pilots × funding each'}<br />
          {lang === 'zh' ? '每個 production workload 成本 = 總投資 ÷ go-live 數' : 'Cost per production workload = investment ÷ go-lives'}<br />
          {lang === 'zh' ? '年度 consumption（穩定期）= 第 12 個月留存數 × 每個 workload 年度 consumption' : 'Annual consumption (run-rate) = retained at month 12 × annual consumption per workload'}<br />
          {lang === 'zh' ? 'ROI 倍數 = 年度 consumption × gross margin ÷ 總投資' : 'ROI multiple = annual consumption × gross margin ÷ investment'}<br />
          {lang === 'zh' ? 'Payback period = 累計 gross margin ≥ 總投資嘅第一個月；第 m 個月 consumption = 月度穩定值 × min(1, m ÷ 爬升期)' : 'Payback = first month where cumulative gross margin ≥ investment; month-m consumption = steady monthly value × min(1, m ÷ ramp)'}
        </div>
        <p className="mt-1.5">
          {lang === 'zh'
            ? '冇計嘅嘢：sales 同 CE 人工、partner 自己投入、12 個月內流失嘅 workload 所產生嘅 consumption、售前週期嘅時間。全部數字係示意，gross margin 係假設，唔係任何公司嘅真實 data。'
            : 'Not counted: seller and CE time, the partner’s own investment, consumption from workloads that churn inside 12 months, and the length of the pre-sales cycle. All numbers are illustrative and the gross margin is an assumption, not any company’s real figure.'}
        </p>
      </div>
    </Panel>
  );
}

/* =====================================================================
   2. milestones — consumption plan vs actual, tranche release
===================================================================== */

const TARGET = 100000; const TRANCHE = 50000; const HORIZON = 18;

function Milestones() {
  const lang = useLang();
  const [slip, setSlip] = useState(false);
  const [stall, setStall] = useState(false);
  const [second, setSecond] = useState(false);

  const m = useMemo(() => {
    const g = 3 + (slip ? 2 : 0);
    const cl = (x: number) => Math.max(0, Math.min(1, x));
    const plan: number[] = []; const act: number[] = [];
    for (let k = 0; k <= HORIZON; k++) {
      plan.push(TARGET * cl((k - 3) / 6));
      act.push(TARGET * Math.min(stall ? 0.4 : 1, cl((k - g) / 6)) + (second ? 50000 * cl((k - 9) / 4) : 0));
    }
    const first = (th: number, by: number) => { for (let k = 0; k <= by; k++) if (act[k] >= th - 1e-6) return k; return null; };
    const tr = [
      { name: 'T1', cond: { zh: 'SOW 同 POC charter 簽妥（第 0 個月）', en: 'SOW and POC charter signed (month 0)' }, at: 0 as number | null },
      { name: 'T2', cond: { zh: '第 6 個月或之前 production acceptance 簽署', en: 'Production acceptance signed by month 6' }, at: g <= 6 ? g : null },
      { name: 'T3', cond: { zh: '第 9 個月或之前月度 consumption ≥ $50K（目標嘅 50%）', en: 'Monthly consumption ≥ $50K (50% of target) by month 9' }, at: first(TARGET * 0.5, 9) },
      { name: 'T4', cond: { zh: '第 12 個月或之前月度 consumption ≥ $100K（目標嘅 100%）', en: 'Monthly consumption ≥ $100K (100% of target) by month 12' }, at: first(TARGET, 12) },
    ];
    const sum12 = (a: number[]) => a.slice(1, 13).reduce((x, y) => x + y, 0);
    return { g, plan, act, tr, planSum: sum12(plan), actSum: sum12(act), released: tr.filter((t) => t.at !== null).length * TRANCHE };
  }, [slip, stall, second]);

  const W = 640; const H = 240; const L = 46; const R = 12; const T = 36; const Bm = 26;
  const yMax = 160000;
  const x = (k: number) => L + (k / HORIZON) * (W - L - R);
  const y = (v: number) => T + (1 - v / yMax) * (H - T - Bm);
  const path = (a: number[]) => a.map((v, k) => `${k === 0 ? 'M' : 'L'}${x(k).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const toggles: [boolean, (v: boolean) => void, B][] = [
    [slip, setSlip, { zh: 'Go-live 遲 2 個月', en: 'Go-live slips 2 months' }],
    [stall, setStall, { zh: '採用率停喺 40%', en: 'Adoption stalls at 40%' }],
    [second, setSecond, { zh: '第 10 個月加第二個 workload', en: 'Second workload added from month 10' }],
  ];

  return (
    <Panel>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Eyebrow>{lang === 'zh' ? 'Consumption milestone 追蹤 · 一個 deal' : 'Consumption-milestone tracker · one deal'}</Eyebrow>
        <SimBadge />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {toggles.map(([on, fn, label], i) => (
          <button key={i} type="button" aria-pressed={on} onClick={() => fn(!on)}
            className={cx('rounded-lg border px-3 py-1.5 text-[12.5px] font-medium transition-colors', on ? 'border-brand bg-brandsoft text-fg' : 'border-rule bg-canvas text-fg3 hover:text-fg')}>
            {on ? '✓ ' : ''}{label[lang]}
          </button>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-fg2">
        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: SERIES[0] }} />{lang === 'zh' ? '計劃月度 consumption' : 'Planned monthly consumption'}</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: SERIES[1] }} />{lang === 'zh' ? '實際' : 'Actual'}</span>
      </div>
      <div className="mt-1 overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} style={{ minWidth: 560, width: '100%' }} role="img" aria-label={lang === 'zh' ? '計劃對實際月度 consumption' : 'Planned versus actual monthly consumption'}>
          {[0, 50000, 100000, 150000].map((v) => (
            <g key={v}>
              <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke="var(--color-grid)" />
              <text x={L - 6} y={y(v) + 3.5} textAnchor="end" fontSize="10.5" fill="var(--color-fg3)">{fmt.usdK(v)}</text>
            </g>
          ))}
          {[0, 3, 6, 9, 12, 15, 18].map((k) => <text key={k} x={x(k)} y={H - 8} textAnchor="middle" fontSize="10.5" fill="var(--color-fg3)">{lang === 'zh' ? `${k}月` : `m${k}`}</text>)}
          <line x1={x(m.g)} x2={x(m.g)} y1={T - 4} y2={H - Bm} stroke="var(--color-fg3)" strokeDasharray="4 3" />
          <text x={x(m.g)} y={T - 22} textAnchor="middle" fontSize="10.5" fill="var(--color-fg2)">go-live</text>
          {m.tr.map((t) => t.at !== null && (
            <g key={t.name}>
              <circle cx={x(t.at)} cy={T - 9} r={7.5} fill="var(--color-ok)" />
              <text x={x(t.at)} y={T - 5.6} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--color-canvas)">{t.name.slice(1)}</text>
            </g>
          ))}
          <path d={path(m.plan)} fill="none" stroke={SERIES[0]} strokeWidth="2" strokeDasharray="6 4" />
          <path d={path(m.act)} fill="none" stroke={SERIES[1]} strokeWidth="2" />
        </svg>
      </div>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full text-left text-[12.5px]" style={{ minWidth: 480 }}>
          <tbody>
            {m.tr.map((t) => (
              <tr key={t.name} className="border-t border-rule2">
                <th className="gc-num py-1.5 pr-2 font-semibold text-fg">{t.name}</th>
                <td className="py-1.5 pr-2 text-fg2">{t.cond[lang]}</td>
                <td className={cx('py-1.5 text-right font-semibold whitespace-nowrap', t.at !== null ? 'text-ok' : 'text-bad')}>
                  {t.at !== null ? (lang === 'zh' ? `第 ${t.at} 個月發放 ${fmt.usdK(TRANCHE)}` : `${fmt.usdK(TRANCHE)} released, month ${t.at}`) : (lang === 'zh' ? '扣起' : 'Withheld')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        <Stat label={lang === 'zh' ? '已發放 funding' : 'Funding released'} value={`${fmt.usdK(m.released)} / ${fmt.usdK(4 * TRANCHE)}`} tone={m.released === 4 * TRANCHE ? 'ok' : 'warn'} />
        <Stat label={lang === 'zh' ? '首 12 個月 consumption' : 'Consumption, months 1–12'} value={fmt.usdK(m.actSum)} sub={lang === 'zh' ? `計劃 ${fmt.usdK(m.planSum)}` : `plan ${fmt.usdK(m.planSum)}`} />
        <Stat label={lang === 'zh' ? '實際 ÷ 計劃' : 'Actual ÷ plan'} value={fmt.pct(m.actSum / m.planSum)} tone={m.actSum >= m.planSum * 0.9 ? 'ok' : m.actSum >= m.planSum * 0.6 ? 'warn' : 'bad'} />
      </div>
      <p className="mt-3 text-[12px] leading-[1.65] text-fg3">
        {lang === 'zh'
          ? '模擬規則（建議做法，唔係任何 vendor 嘅真實規則）：funding $200K 分 4 期，每期 $50K。計劃：第 3 個月 go-live，之後 6 個月直線爬升到每月 $100K。第 m 個月實際 = $100K × min(上限, (m − go-live 月) ÷ 6)，上限正常係 1、採用停滯係 0.4；第二個 workload 由第 10 個月起 4 個月內加到 $50K。例：照計劃行，T3 喺第 6 個月（$50K）、T4 喺第 9 個月（$100K）發放，共 $200K；採用停喺 40% 就只發 T1 + T2 = $100K。'
          : 'Simulation rule (a proposed practice, not any vendor’s real rule): $200K of funding in four $50K tranches. Plan: go-live in month 3, then a linear six-month ramp to $100K a month. Actual in month m = $100K × min(cap, (m − go-live month) ÷ 6), cap 1 normally and 0.4 when adoption stalls; the second workload adds up to $50K over four months from month 10. Example: on plan, T3 releases in month 6 ($50K) and T4 in month 9 ($100K), $200K in total; with adoption stalled at 40% only T1 + T2 = $100K is released.'}
      </p>
    </Panel>
  );
}

/* =====================================================================
   3. poc-criteria — charter builder / checker
===================================================================== */

interface Check { id: string; label: B; gate?: boolean; strong: B; vague: B }
const CHECKS: Check[] = [
  { id: 'measurable', label: { zh: '可量度', en: 'Measurable' },
    strong: { zh: 'Claims 文件自動分類準確率 ≥ 92%，以 2,000 份已標註歷史個案量度。', en: 'Auto-classification accuracy on claims documents ≥ 92%, measured on 2,000 labelled historical cases.' },
    vague: { zh: '證明 AI 可以幫到 claims 團隊。', en: 'Show that AI can help the claims team.' } },
  { id: 'baseline', label: { zh: '有 baseline', en: 'Baseline' },
    strong: { zh: '現時人手處理中位數 18 分鐘一單；目標 ≤ 6 分鐘。', en: 'Today’s median manual handling is 18 minutes per claim; target ≤ 6 minutes.' },
    vague: { zh: '處理時間要明顯縮短。', en: 'Handling time should be clearly shorter.' } },
  { id: 'owner', label: { zh: '客方負責人', en: 'Customer owner' },
    strong: { zh: 'Claims 轉型主管負責 acceptance 簽署；每週檢討由佢主持。', en: 'The Head of Claims Transformation signs acceptance and chairs the weekly review.' },
    vague: { zh: '客戶團隊會參與。', en: 'The customer team will be involved.' } },
  { id: 'date', label: { zh: '日期', en: 'Dates' },
    strong: { zh: '3 月 2 日開始，4 月 24 日完成，5 月 8 日決定 go / no-go。', en: 'Starts 2 March, ends 24 April, go / no-go decision on 8 May.' },
    vague: { zh: '大約做兩三個月。', en: 'About two or three months.' } },
  { id: 'prod', label: { zh: 'Production 路線', en: 'Production path' }, gate: true,
    strong: { zh: '達標就進入第一期 production：範圍、SOW 估算同目標 architecture 已附喺 charter。', en: 'If criteria are met, phase-one production follows: scope, SOW estimate and target architecture are attached to the charter.' },
    vague: { zh: 'POC 之後再傾下一步。', en: 'Next steps to be discussed after the POC.' } },
  { id: 'data', label: { zh: 'Data permission 已確認', en: 'Data access confirmed' },
    strong: { zh: 'Data 擁有人已書面批准；測試 data 集同 access 方法喺開始前一週就緒。', en: 'The data owner has approved in writing; the test data set and access path are ready one week before start.' },
    vague: { zh: 'Data 會喺項目期間提供。', en: 'Data will be provided during the project.' } },
  { id: 'sec', label: { zh: 'Security 評審已排期', en: 'Security review booked' },
    strong: { zh: '資訊 security 同風險部門嘅評審已約喺第 2 週；評審範圍包埋 production 設計。', en: 'Information security and risk review is booked for week 2 and covers the production design.' },
    vague: { zh: 'POC 用測試環境，security 遲啲先講。', en: 'The POC uses a test environment; security comes later.' } },
  { id: 'budget', label: { zh: 'Production 預算持有人', en: 'Production budget holder' }, gate: true,
    strong: { zh: 'COO 係 production 預算持有人，已確認達標後嘅預算範圍。', en: 'The COO holds the production budget and has confirmed the budget range that follows success.' },
    vague: { zh: 'IT 創新基金支持今次 POC。', en: 'The IT innovation fund supports this POC.' } },
];

type Pick = 'strong' | 'vague' | 'none';
const WEAK: Record<string, Pick> = { measurable: 'vague', baseline: 'none', owner: 'vague', date: 'vague', prod: 'vague', data: 'vague', sec: 'none', budget: 'vague' };
const STRONG: Record<string, Pick> = Object.fromEntries(CHECKS.map((c) => [c.id, 'strong' as Pick]));

function PocCriteria() {
  const lang = useLang();
  const [pick, setPick] = useState<Record<string, Pick>>(WEAK);
  const [text, setText] = useState('');
  const pass = CHECKS.filter((c) => pick[c.id] === 'strong');
  const missing = CHECKS.filter((c) => pick[c.id] !== 'strong');
  const gateFail = missing.filter((c) => c.gate);
  const score = pass.length;
  const verdict: { tone: 'ok' | 'warn' | 'bad'; t: B } = gateFail.length > 0
    ? { tone: 'bad', t: { zh: '唔好 funding：冇 production 路線或者冇預算持有人，做得幾好都冇人接手。', en: 'Do not fund: with no production path or no budget holder, even a perfect POC has nobody to carry it forward.' } }
    : score === 8 ? { tone: 'ok', t: { zh: '可以 funding。', en: 'Fundable.' } }
    : score >= 6 ? { tone: 'warn', t: { zh: '補齊缺項先 funding：通常一個星期內補得到。', en: 'Fix the gaps, then fund: usually closable within a week.' } }
    : { tone: 'bad', t: { zh: '退回重寫：缺得太多，呢個係 demo 唔係 POC。', en: 'Send back: too much is missing; this is a demo, not a POC.' } };

  const t = text.trim();
  const free = [
    { ok: /\d/.test(t), label: { zh: '有數字', en: 'Contains a number' } },
    { ok: /(from|baseline|today|current|versus|vs\.?|→|->|由|現時|baseline|而家|對比)/i.test(t), label: { zh: '有 baseline 字眼（from / baseline / 現時 / 由…）', en: 'Mentions a baseline (from / baseline / today / current)' } },
    { ok: /(by |before |week|month|q[1-4]|20\d\d|月|週|星期|日前|之前)/i.test(t), label: { zh: '有時間（by / 週 / 月 / 年份）', en: 'Mentions a time (by / week / month / a year)' } },
  ];

  return (
    <Panel>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Eyebrow>{lang === 'zh' ? 'POC charter 檢查器' : 'POC charter checker'}</Eyebrow>
        <div className="flex gap-1.5">
          <Button size="sm" onClick={() => setPick(WEAK)}>{lang === 'zh' ? '典型初稿' : 'Typical first draft'}</Button>
          <Button size="sm" onClick={() => setPick(STRONG)}>{lang === 'zh' ? '可 funding 版本' : 'Fundable version'}</Button>
        </div>
      </div>
      <p className="mt-2 text-[13px] leading-[1.65] text-fg2">
        {lang === 'zh' ? '每一項揀 charter 入面實際寫咗乜。檢查器只會將「具體寫法」當合格；含糊同冇寫都當缺。' : 'For each item, choose what the charter actually says. The checker passes only the specific wording; vague and absent both count as missing.'}
      </p>
      <div className="mt-3 grid gap-2 lg:grid-cols-2">
        {CHECKS.map((c) => {
          const v = pick[c.id];
          const opts: [Pick, string][] = [['strong', c.strong[lang]], ['vague', c.vague[lang]], ['none', lang === 'zh' ? '（冇寫）' : '(not stated)']];
          return (
            <div key={c.id} className="rounded-lg border border-rule2 bg-panel p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13px] font-semibold text-fg">{c.label[lang]}{c.gate && <span className="ml-1.5 rounded bg-well px-1.5 py-px text-[10.5px] font-semibold text-fg3">{lang === 'zh' ? '硬性關卡' : 'hard gate'}</span>}</span>
                <span className={cx('text-[11.5px] font-semibold', v === 'strong' ? 'text-ok' : 'text-bad')}>{v === 'strong' ? (lang === 'zh' ? '合格' : 'Pass') : (lang === 'zh' ? '缺' : 'Missing')}</span>
              </div>
              <div className="mt-2 grid gap-1">
                {opts.map(([k, label]) => (
                  <button key={k} type="button" aria-pressed={v === k} onClick={() => setPick({ ...pick, [c.id]: k })}
                    className={cx('rounded-md border px-2.5 py-1.5 text-left text-[12.5px] leading-[1.5] transition-colors', v === k ? 'border-brand bg-brandsoft text-fg' : 'border-rule bg-canvas text-fg2 hover:border-fg4')}>
                    {label}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-3 grid gap-2 sm:grid-cols-[160px_1fr]">
        <Stat label={lang === 'zh' ? '分數' : 'Score'} value={`${score}/8`} tone={verdict.tone} />
        <div className={cx('rounded-lg px-3.5 py-3 text-[13px] leading-[1.65]', verdict.tone === 'ok' ? 'bg-oksoft' : verdict.tone === 'warn' ? 'bg-warnsoft' : 'bg-badsoft')}>
          <div className="font-semibold text-fg">{verdict.t[lang]}</div>
          {missing.length > 0 && <div className="mt-1 text-fg2">{lang === 'zh' ? '缺：' : 'Missing: '}{missing.map((c) => c.label[lang]).join(lang === 'zh' ? '、' : ', ')}</div>}
        </div>
      </div>
      <div className="mt-4 rounded-lg border border-rule2 p-3.5">
        <label htmlFor="poc-free" className="text-[12.5px] font-semibold text-fg">{lang === 'zh' ? '自己寫一條 success criteria 試下' : 'Try writing one success criterion yourself'}</label>
        <input id="poc-free" value={text} onChange={(e) => setText(e.target.value)}
          placeholder={lang === 'zh' ? '例：4 月 24 日前，將每單處理時間由 18 分鐘減到 6 分鐘' : 'e.g. Cut handling time per claim from 18 to 6 minutes by 24 April'}
          className="mt-2 h-9 w-full rounded-md border border-rule bg-canvas px-2.5 text-[13px] text-fg placeholder:text-fg4" />
        {t && (
          <ul className="gc-fade mt-2 grid gap-1 text-[12.5px] sm:grid-cols-3">
            {free.map((x, i) => <li key={i} className={x.ok ? 'text-ok' : 'text-bad'}>{x.ok ? '✓' : '✗'} {x.label[lang]}</li>)}
          </ul>
        )}
        <p className="mt-2 text-[11.5px] leading-[1.6] text-fg3">
          {lang === 'zh' ? '呢個只係簡單文字比對（搵數字、baseline 字眼、時間字眼），唔識判斷個 metric 有冇意義；用嚟提你有冇漏嘢。' : 'This is plain pattern matching (a number, a baseline word, a time word). It cannot judge whether the metric is meaningful; it only reminds you what is absent.'}
        </p>
      </div>
      <p className="mt-3 text-[12px] leading-[1.65] text-fg3">
        {lang === 'zh'
          ? '計分：8 項每項 1 分，只有具體寫法得分。判定（建議做法）：兩個硬性關卡任何一個缺 → 唔 funding；8/8 → funding；6–7 → 補齊先 funding；≤ 5 → 退回。例：「典型初稿」0/8，兩個硬性關卡都缺 → 唔 funding。'
          : 'Scoring: one point for each of 8 items, only the specific wording scores. Verdict (a proposed practice): either hard gate missing → do not fund; 8/8 → fund; 6–7 → fix then fund; ≤ 5 → send back. Example: the typical first draft scores 0/8 with both hard gates missing → do not fund.'}
      </p>
    </Panel>
  );
}

/** Widgets of this module, addressed from content as 'roi/<key>'. */
export const widgets: Record<string, ComponentType<any>> = {
  funnel: Funnel,
  milestones: Milestones,
  'poc-criteria': PocCriteria,
};
