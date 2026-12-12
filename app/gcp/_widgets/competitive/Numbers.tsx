'use client';

import React, { useState } from 'react';
import { useLang } from '@/lib/gcp/store';
import { Bars } from '../../_components/charts';
import { Panel, Segmented } from '../../_components/ui';
import { MARKET, SHARE } from './data';

type View = 'run' | 'growth' | 'share';

/** The market in three views. All numbers are documented in the chapter's
 *  sources; periods differ by vendor and are listed under the chart. */
export function Numbers() {
  const lang = useLang();
  const zh = lang === 'zh';
  const [view, setView] = useState<View>('run');
  const grown = MARKET.filter((m) => m.growth != null);

  return (
    <Panel>
      <Segmented<View> size="sm" value={view} onChange={setView} options={[
        { value: 'run', label: zh ? '年化收入' : 'Annualised revenue' },
        { value: 'growth', label: zh ? '按年增長' : 'YoY growth' },
        { value: 'share', label: zh ? 'Cloud 份額' : 'Cloud share' },
      ]} />
      <div className="mt-3">
        {view === 'run' && <Bars horizontal height={270} data={MARKET.map((m) => ({ vendor: m.vendor, v: m.run }))} x="vendor" series={[{ key: 'v', label: zh ? '年化收入（US$B）' : 'Annualised revenue (US$B)' }]} fmt={(v) => `$${v}B`} />}
        {view === 'growth' && <Bars horizontal height={210} data={grown.map((m) => ({ vendor: m.vendor, v: m.growth }))} x="vendor" series={[{ key: 'v', label: zh ? '按年增長' : 'YoY growth' }]} fmt={(v) => `${v}%`} />}
        {view === 'share' && <Bars height={230} data={SHARE} x="vendor" series={[{ key: 'q325', label: 'Q3 2025' }, { key: 'q326', label: 'Q3 2026' }]} fmt={(v) => `${v}%`} />}
      </div>
      <div className="mt-2 text-[12px] leading-[1.6] text-fg3">
        {view === 'run' && (zh
          ? '年化 = 最新一季收入 × 4（AWS、Azure、Google Cloud、Snowflake，係我哋嘅算術）；Databricks、OpenAI、Anthropic 用自行公佈嘅 run-rate。時期唔同，唔可以當同一日嘅 snapshot。'
          : 'Annualised = latest quarter × 4 for AWS, Azure, Google Cloud and Snowflake (our arithmetic); Databricks, OpenAI and Anthropic are self-reported run-rates. Periods differ, so this is not a same-day snapshot.')}
        {view === 'growth' && (zh
          ? 'Google Cloud 嘅 103% 包括 TPU 硬件 sales；Databricks 係「超過 80%」（2026 Q2，自行公佈）；Snowflake 係產品收入增長。OpenAI 同 Anthropic 無可靠嘅同口徑增長率，所以唔畫。'
          : 'Google Cloud’s 103% includes TPU hardware sales; Databricks is “more than 80%” (Q2 2026, self-reported); Snowflake is product-revenue growth. OpenAI and Anthropic have no reliable like-for-like growth rate, so they are not plotted.')}
        {view === 'share' && (zh
          ? 'Synergy Research，全球 cloud infrastructure 服務份額。市場 Q3 2026 約 $168B，+55%。Google 一年升 3 個百分點，但仍然排第三。未搵到 2026 年 Canalys/Omdia 數字做對照。'
          : 'Synergy Research, worldwide cloud infrastructure services share. Market about $168B in Q3 2026, +55%. Google gained 3 points in a year and is still third. No 2026 Canalys/Omdia release was found to cross-check.')}
      </div>
      {view !== 'share' && (
        <ul className="mt-2 grid gap-x-5 gap-y-1 text-[12px] leading-[1.55] text-fg3 sm:grid-cols-2">
          {(view === 'run' ? MARKET : grown).map((m) => <li key={m.vendor}><span className="font-semibold text-fg2">{m.vendor}</span> · {m.asOf[lang]} · {m.note[lang]}</li>)}
        </ul>
      )}
    </Panel>
  );
}
