'use client';

import React from 'react';
import { Check } from 'lucide-react';
import { Slider, Stat, cx, fmt } from '../../_components/ui';
import { Bars, Lines } from '../../_components/charts';
import { Calc, ChartBox, Formula, Stats, months, useInputs, useZ } from './kit';
import { CANALYS_MAX, CANALYS_Y1, HORIZON, STAGES, TERM_MONTHS, consumption, partnerRevenue, presales, type StageId } from './calc';

const pct0 = (v: number) => fmt.pct(v, 0);
const pct1 = (v: number) => fmt.pct(v, 1);

/* ------------------------------------------------------------------ */
/* 4. Partner implementation revenue per $ of cloud consumption        */
/* ------------------------------------------------------------------ */

const STAGE_LABEL: Record<StageId, [string, string]> = {
  advise: ['Advise consultant', 'Advise'], design: ['Design 設計', 'Design'], procure: ['Procure procurement', 'Procure'],
  build: ['Build 建置', 'Build'], adopt: ['Adopt 採用', 'Adopt'], manage: ['Manage 營運', 'Manage'],
};
const ALL: Record<StageId, boolean> = { advise: true, design: true, procure: true, build: true, adopt: true, manage: true };
const PR = { spend3y: 2000000, multiplier: 3, covered: ALL, svcMargin: 0.35, resale: true, resaleMargin: 0.08 };

export function PartnerRevenue() {
  const z = useZ();
  const { s, set, reset } = useInputs(PR);
  const r = partnerRevenue(s);
  const bars = r.byStage.map((b) => ({ stage: z(...STAGE_LABEL[b.id]), revenue: b.revenue }));
  return (
    <Calc title={z('④ Partner 實施收入', '4 · Partner implementation revenue')} onReset={reset}
      inputs={<>
        <Slider label={z('客戶三年 Google Cloud 支出', 'Customer’s 3-year Google Cloud spend')} value={s.spend3y} onChange={set('spend3y')} min={200000} max={20000000} step={100000} format={fmt.usdK} />
        <Slider label={z('Services multiplier（每 $1 雲支出）', 'Services multiplier (per $1 of cloud spend)')} value={s.multiplier} onChange={set('multiplier')} min={0.5} max={CANALYS_MAX} step={0.05} format={(v) => `$${v.toFixed(2)}`}
          hint={z('最右 $7.05 係 Canalys 為 Google 做嘅研究入面「最多」嘅數，要做齊全個生命週期先有；預設 $3 係示意', 'The far right, $7.05, is the “up to” figure in a Canalys study commissioned with Google, for partners covering the whole lifecycle; the $3 default is illustrative')} />
        <div>
          <div className="text-[12.5px] font-medium text-fg2">{z('Partner 做邊幾個階段', 'Lifecycle stages the partner covers')}</div>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {STAGES.map((st) => {
              const on = s.covered[st.id];
              return (
                <button key={st.id} type="button" aria-pressed={on} onClick={() => set('covered')({ ...s.covered, [st.id]: !on })}
                  className={cx('inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[12px] font-medium', on ? 'border-brand/40 bg-brandsoft text-brand' : 'border-rule text-fg3 hover:text-fg')}>
                  {on && <Check className="h-3 w-3" />}{z(...STAGE_LABEL[st.id])} {pct0(st.share)}
                </button>
              );
            })}
          </div>
        </div>
        <Slider label={z('Services gross margin', 'Services gross margin')} value={s.svcMargin} onChange={set('svcMargin')} min={0.1} max={0.6} step={0.01} format={pct0} />
        <label className="flex items-center gap-2 text-[12.5px] font-medium text-fg2">
          <input type="checkbox" checked={s.resale} onChange={(e) => set('resale')(e.target.checked)} className="h-4 w-4 accent-[var(--color-brand)]" />
          {z('Partner 同時 resell 雲服務', 'Partner also resells the cloud')}
        </label>
        {s.resale && <Slider label={z('Resale margin', 'Resale margin')} value={s.resaleMargin} onChange={set('resaleMargin')} min={0.01} max={0.15} step={0.005} format={pct1} hint={z('行內通常係單位數至十幾 %，單愈大愈薄', 'By convention single digits to low teens, thinner as deals grow')} />}
      </>}>
      <Stats>
        <Stat label={z('實際 multiplier', 'Effective multiplier')} value={`$${r.effectiveMultiplier.toFixed(2)}`} sub={z(`覆蓋 ${pct0(r.coveredShare)} 嘅生命週期`, `covering ${pct0(r.coveredShare)} of the lifecycle`)} />
        <Stat label={z('三年 services 收入', '3-year services revenue')} value={fmt.usdK(r.services)} />
        <Stat label={z('Services gross margin', 'Services gross profit')} value={fmt.usdK(r.servicesGp)} tone="ok" />
        <Stat label={z('Resale gross margin', 'Resale gross profit')} value={fmt.usdK(r.resaleGp)} sub={s.resale ? z(`雲支出嘅 ${pct1(s.resaleMargin)}`, `${pct1(s.resaleMargin)} of cloud spend`) : z('冇 resell', 'not reselling')} />
        <Stat label={z('合計 gross margin', 'Total gross profit')} value={fmt.usdK(r.totalGp)} sub={r.totalGp > 0 ? z(`Services 佔 ${pct0(r.servicesGp / r.totalGp)}`, `${pct0(r.servicesGp / r.totalGp)} from services`) : undefined} />
        <Stat label={z('第一年 services 收入', 'Year-1 services revenue')} value={fmt.usdK(r.year1)} sub={z(`假設跟 Canalys 嘅第一年比例 ${pct1(CANALYS_Y1)}`, `assuming Canalys’ year-1 share of ${pct1(CANALYS_Y1)}`)} />
      </Stats>
      <ChartBox title={z('各階段嘅 services 收入', 'Services revenue by lifecycle stage')}
        note={z('閂晒 Advise、Design 剩返 Build：multiplier 即刻跌到四分之一以下。「$7.05」係做齊六個階段嘅上限，唔係一般 partner 嘅平均。', 'Switch off everything but Build and the multiplier falls below a quarter. “$7.05” is the ceiling for a partner doing all six stages, not an average partner’s result.')}>
        <Bars data={bars} x="stage" series={[{ key: 'revenue', label: z('Services 收入', 'Services revenue') }]} fmt={fmt.usdK} height={220} />
      </ChartBox>
      <Formula lines={[
        'services revenue = cloud spend × multiplier × Σ(stage share covered)',
        'services gross profit = services revenue × services margin',
        'resale gross profit = cloud spend × resale margin',
        'stage shares (Canalys): Advise 11% · Design 25% · Procure 5% · Build 24% · Adopt 17% · Manage 18%',
      ]} example={z('$2,000,000 × $3.00 × 100% = $6,000,000 services；× 35% = $2,100,000 gross margin。Resale：$2,000,000 × 8% = $160,000。淨做 Build：$6,000,000 × 24% = $1,440,000。', '$2,000,000 × $3.00 × 100% = $6,000,000 of services; × 35% = $2,100,000 gross profit. Resale: $2,000,000 × 8% = $160,000. Build only: $6,000,000 × 24% = $1,440,000.')} />
    </Calc>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Hyperscaler consumption revenue: ramp vs commit                  */
/* ------------------------------------------------------------------ */

const CONS = { steady: 100000, pilotPct: 0.1, goLive: 6, ramp: 6, commitYear: 600000, gm: 0.5 };

export function Consumption() {
  const z = useZ();
  const { s, set, reset } = useInputs(CONS);
  const r = consumption(s);
  const mo = (v: number) => `${z('第', 'month ')}${v}${z(' 個月', '')}`;
  const data = r.series.map((v, i) => ({ m: `M${i + 1}`, actual: v, commit: r.commitMonth }));
  return (
    <Calc title={z('⑤ 雲端 consumption 收入（hyperscaler 角度）', '5 · Cloud consumption revenue (the hyperscaler’s view)')} onReset={reset}
      inputs={<>
        <Slider label={z('穩定期每月 consumption', 'Steady-state monthly consumption')} value={s.steady} onChange={set('steady')} min={10000} max={1000000} step={10000} format={fmt.usdK} />
        <Slider label={z('Pilot 期 usage （佔穩定期）', 'Pilot-phase usage (share of steady state)')} value={s.pilotPct} onChange={set('pilotPct')} min={0} max={0.5} step={0.01} format={pct0} />
        <Slider label={z('Production go-live 喺第幾個月', 'Production go-live month')} value={s.goLive} onChange={set('goLive')} min={0} max={24} format={mo} />
        <Slider label={z('Go-live 後爬到穩定期要幾耐', 'Ramp from go-live to steady state')} value={s.ramp} onChange={set('ramp')} min={1} max={18} format={(v) => `${v} ${z('個月', 'mo')}`} />
        <Slider label={z('每年 commit', 'Annual commit')} value={s.commitYear} onChange={set('commitYear')} min={0} max={6000000} step={50000} format={fmt.usdK} hint={z(`即每月 ${fmt.usdK(r.commitMonth)}；三年 contract`, `= ${fmt.usdK(r.commitMonth)} a month; 3-year term`)} />
        <Slider label={z('Gross margin （示意）', 'Gross margin (illustrative)')} value={s.gm} onChange={set('gm')} min={0.2} max={0.8} step={0.01} format={pct0} hint={z('Google 冇公開產品層面 gross margin；呢個數淨係俾你睇機制', 'Google does not publish product-level gross margin; this only shows the mechanism')} />
      </>}>
      <Stats>
        <Stat label={z('第一年 consumption', 'Year-1 consumption')} value={fmt.usdK(r.y1)} />
        <Stat label={z('第一年 vs commit', 'Year 1 vs commit')} value={fmt.usdK(r.y1Gap)} tone={r.y1Gap < 0 ? 'bad' : 'ok'} sub={r.y1Gap < 0 ? z('用唔夠：commit 簽咗但未變成 usage', 'Under-consumed: signed but not yet used') : z('用多過 commit', 'Above commit')} />
        <Stat label={z('三年 consumption', '36-month consumption')} value={fmt.usdK(r.total)} sub={z(`commit 合共 ${fmt.usdK(r.commitTotal)}`, `total commit ${fmt.usdK(r.commitTotal)}`)} />
        <Stat label={z('幾時過 commit 月均', 'Month usage passes the commit run-rate')} value={r.crossMonth ? `M${r.crossMonth}` : z('三年內都未過', 'not within the term')} />
        <Stat label={z('遲三個月 go-live 嘅代價', 'Cost of a 3-month go-live slip')} value={fmt.usdK(-r.slipLoss)} tone="bad" sub={z('三年期內少咗嘅 consumption', 'consumption lost inside the term')} />
        <Stat label={z('三年 gross margin （示意）', '36-month gross profit (illustrative)')} value={fmt.usdK(r.gp)} />
      </Stats>
      <ChartBox title={z('每月 consumption vs commit 月均', 'Monthly consumption vs commit run-rate')}
        note={z('平嗰段係 pilot。Commit 係簽約，consumption 先係收入：兩條線之間嘅空位，就係 Google 同佢個 seller 最緊張嘅嘢。', 'The flat part is the pilot. A commit is a signature; consumption is the revenue. The gap between the lines is what Google and its seller watch most closely.')}>
        <Lines data={data} x="m" series={[{ key: 'actual', label: z('實際 consumption', 'Actual consumption') }, { key: 'commit', label: z('Commit 月均', 'Commit run-rate') }]} fmt={fmt.usdK} height={230} />
      </ChartBox>
      <Formula lines={[
        'pilot = steady × pilot share',
        'month m ≤ go-live:  consumption = pilot',
        'month m > go-live:  consumption = pilot + (steady − pilot) × min(1, (m − go-live) ÷ ramp)',
        'cost of an n-month slip (flat pilot, linear ramp, inside the term) = n × (steady − pilot)',
        `gross profit = Σ consumption over ${TERM_MONTHS} months × gross margin`,
      ]} example={z('穩定期 $100K、pilot 10%、第 6 個月 go-live、爬 6 個月：頭 6 個月 6 × $10K = $60K；第 7–12 個月 $25K + $40K + $55K + $70K + $85K + $100K = $375K；第一年 $435K，比 $600K commit 少 $165K。遲三個月：3 × ($100K − $10K) = $270K。', 'Steady $100K, pilot 10%, go-live month 6, 6-month ramp: first 6 months 6 × $10K = $60K; months 7–12 $25K + $40K + $55K + $70K + $85K + $100K = $375K; year 1 = $435K, $165K under a $600K commit. A 3-month slip: 3 × ($100K − $10K) = $270K.')} />
    </Calc>
  );
}

/* ------------------------------------------------------------------ */
/* 6. Pre-sales investment payback, for Google and for the partner     */
/* ------------------------------------------------------------------ */

const PRE = { funding: 40000, partnerCost: 20000, pWin: 0.4, pocMonths: 2, buildMonths: 4, steady: 50000, gm: 0.5, sow: 300000, svcMargin: 0.35 };

export function PresalesPayback() {
  const z = useZ();
  const { s, set, reset } = useInputs(PRE);
  const r = presales(s);
  const mo = (v: number) => `${v} ${z('個月', 'mo')}`;
  const data = r.series.map((p) => ({ m: `M${p.m}`, google: p.google, partner: p.partner }));
  return (
    <Calc title={z('⑥ Pre-sales 投資 payback period', '6 · Pre-sales investment payback')} onReset={reset}
      inputs={<>
        <Slider label={z('Google 出嘅 workshop／POC 資金', 'Google funding for the workshop / POC')} value={s.funding} onChange={set('funding')} min={0} max={300000} step={5000} format={fmt.usdK} />
        <Slider label={z('Partner 自己貼嘅成本', 'Partner’s own unfunded cost')} value={s.partnerCost} onChange={set('partnerCost')} min={0} max={200000} step={5000} format={fmt.usdK} hint={z('資金唔包嘅 bench 時間、solution 準備', 'Bench time and solution prep the funding does not cover')} />
        <Slider label={z('POC 去到 production 嘅機會', 'Probability the POC reaches production')} value={s.pWin} onChange={set('pWin')} min={0.05} max={0.95} step={0.05} format={pct0} />
        <Slider label={z('POC 長度', 'POC duration')} value={s.pocMonths} onChange={set('pocMonths')} min={1} max={6} format={mo} />
        <Slider label={z('由贏單到 go-live', 'Build time from win to go-live')} value={s.buildMonths} onChange={set('buildMonths')} min={1} max={12} format={mo} />
        <Slider label={z('Go-live 後每月 consumption', 'Monthly consumption once live')} value={s.steady} onChange={set('steady')} min={5000} max={500000} step={5000} format={fmt.usdK} />
        <Slider label={z('Google gross margin （示意）', 'Google gross margin (illustrative)')} value={s.gm} onChange={set('gm')} min={0.2} max={0.8} step={0.01} format={pct0} />
        <Slider label={z('Partner 實施 SOW', 'Partner implementation SOW')} value={s.sow} onChange={set('sow')} min={0} max={3000000} step={25000} format={fmt.usdK} />
        <Slider label={z('Partner services gross margin', 'Partner services margin')} value={s.svcMargin} onChange={set('svcMargin')} min={0.1} max={0.6} step={0.01} format={pct0} />
      </>}>
      <Stats>
        <Stat label={z('Google：贏咗嘅話 payback period', 'Google: payback if it wins')} value={months(r.gPayIfWin, z)} sub={z(`每月 gross margin ${fmt.usdK(r.gMonthlyGp)}`, `monthly GP ${fmt.usdK(r.gMonthlyGp)}`)} />
        <Stat label={z('Google：計埋風險嘅 payback period', 'Google: risk-adjusted payback')} value={months(r.gPayRisk, z)} tone={r.gPayRisk <= 6 ? 'ok' : r.gPayRisk <= 12 ? 'warn' : 'bad'} sub={Number.isFinite(r.gCalendar) ? z(`Go-live 後計；即第 ${r.gCalendar.toFixed(1)} 個月`, `after go-live; calendar month ${r.gCalendar.toFixed(1)}`) : undefined} />
        <Stat label={z('每個 production win 嘅資金', 'Funding per production win')} value={fmt.usdK(r.fundingPerWin)} sub={z(`要 funding ${(1 / s.pWin).toFixed(1)} 個 POC 先有一個 go-live`, `${(1 / s.pWin).toFixed(1)} POCs funded per one that goes live`)} />
        <Stat label={z(`Google：${HORIZON} 個月回報倍數`, `Google: ${HORIZON}-month return multiple`)} value={`${r.roi24.toFixed(1)}×`} tone={r.roi24 >= 3 ? 'ok' : r.roi24 >= 1 ? 'warn' : 'bad'} sub={z('預期 gross margin ÷ 資金', 'expected gross profit ÷ funding')} />
        <Stat label={z('Partner：計埋風險嘅 payback period', 'Partner: risk-adjusted payback')} value={months(r.pPayRisk, z)} tone={Number.isFinite(r.pPayRisk) ? 'ok' : 'bad'} sub={Number.isFinite(r.pCalendar) ? z(`開工後計；即第 ${r.pCalendar.toFixed(1)} 個月`, `after build starts; calendar month ${r.pCalendar.toFixed(1)}`) : z('預期 SOW gross margin 蓋唔過自己貼嘅成本', 'Expected SOW profit does not cover its own cost')} />
        <Stat label={z('Partner：預期淨值', 'Partner: expected net')} value={fmt.usdK(r.pExpectedNet)} tone={r.pExpectedNet >= 0 ? 'ok' : 'bad'} sub={z(`機會 × SOW gross margin ${fmt.usdK(r.sowGp)} − 成本`, `probability × SOW GP ${fmt.usdK(r.sowGp)} − cost`)} />
      </Stats>
      <ChartBox title={z('累積預期現金（概率加權）', 'Cumulative expected cash (probability-weighted)')}
        note={z('Partner 條線升得早但會停：SOW 做完就冇。Google 條線升得遲但唔停：consumption 係年金。呢個時間差就係點解兩邊對「快啲 go-live」嘅感受唔同。', 'The partner’s line rises early and then stops when the SOW ends. Google’s rises late and keeps going: consumption is an annuity. That timing gap is why the two sides feel differently about “go live faster”.')}>
        <Lines data={data} x="m" series={[{ key: 'google', label: 'Google' }, { key: 'partner', label: 'Partner' }]} fmt={fmt.usdK} height={230} refLine={{ value: 0, label: z('Payback', 'Break-even') }} />
      </ChartBox>
      <Formula lines={[
        'Google monthly gross profit = monthly consumption × gross margin',
        'payback months (if it wins) = funding ÷ monthly gross profit',
        'risk-adjusted payback = funding ÷ (win probability × monthly gross profit), counted from go-live',
        'partner monthly gross profit = SOW × services margin ÷ build months',
        'partner risk-adjusted payback = own cost ÷ (win probability × partner monthly gross profit)',
        'simplifications: consumption jumps to steady state at go-live; no managed-services income after the SOW',
      ]} example={z('Google：$50,000 × 50% = $25,000／月；$40,000 ÷ $25,000 = 1.6 個月（贏咗先計）；計 40% 機會：$40,000 ÷ $10,000 = 4.0 個月，由第 6 個月 go-live 計即第 10 個月。Partner：$300,000 × 35% ÷ 4 = $26,250／月，× 40% = $10,500；$20,000 ÷ $10,500 = 1.9 個月。', 'Google: $50,000 × 50% = $25,000 a month; $40,000 ÷ $25,000 = 1.6 months if it wins; at 40% probability $40,000 ÷ $10,000 = 4.0 months, counted from go-live in month 6, so month 10. Partner: $300,000 × 35% ÷ 4 = $26,250 a month, × 40% = $10,500; $20,000 ÷ $10,500 = 1.9 months.')} />
    </Calc>
  );
}
