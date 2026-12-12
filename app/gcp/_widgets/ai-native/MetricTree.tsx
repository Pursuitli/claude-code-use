'use client';

import React, { useMemo, useState } from 'react';
import { ArrowDown, Bot } from 'lucide-react';
import { SimBadge, cx } from '../../_components/ui';
import { ALL, LAST_Q, agg, capAgg, ratio, select, type Bi } from './data';
import { f, useL } from './kit';

interface Node {
  id: string; name: Bi; value?: () => string;
  def: Bi; formula: string; owner: Bi; source: string; cadence: Bi; lag: Bi; mislead: Bi;
}
interface Level { id: string; label: Bi; kind: Bi; nodes: Node[] }

const L2 = { ...ALL, from: LAST_Q - 1, to: LAST_Q };
const a = () => agg(select(L2));
const cap = () => capAgg(L2);

/* Owners, table names and cadences are a PROPOSED operating model, not a description of any real system. */
const LEVELS: Level[] = [
  { id: 'outcome', label: { zh: '結果', en: 'Outcome' }, kind: { zh: '滯後 metric', en: 'Lagging' }, nodes: [
    { id: 'consumption', name: { zh: 'Partner 相關 consumption', en: 'Partner-attached consumption' }, value: () => f.usd(a().consumption),
      def: { zh: '有 partner 參與 delivery 嘅 workload 喺期內實際產生嘅雲 usage 金額。唔係 contract 金額，亦唔係 pipeline。', en: 'Cloud usage actually billed in the period on workloads a partner helped deliver. It is not contract value and it is not pipeline.' },
      formula: 'SUM(billed usage) WHERE workload has a validated partner attachment', owner: { zh: 'Region finance／revenue operations', en: 'Regional finance / revenue operations' },
      source: 'billing_mart.usage_daily ⋈ partner_mart.workload_attachment', cadence: { zh: '每日更新，月結後鎖定', en: 'Daily refresh, locked after month-end close' },
      lag: { zh: '最滯後：反映一至三季前嘅 go-live。', en: 'The most lagging metric: it reflects go-lives from one to three quarters ago.' },
      mislead: { zh: 'Agent 會將「未鎖定嘅當月數」同「已鎖定嘅上月數」直接比較，然後話 consumption 跌咗；又或者將同一個 workload 計入兩間有份嘅 partner。', en: 'An agent compares an unlocked current month with a closed prior month and reports a decline, or counts one workload under both partners that touched it.' } },
  ] },
  { id: 'production', label: { zh: 'Go-live', en: 'Production' }, kind: { zh: '領先 consumption 一至兩季', en: 'Leads consumption by 1–2 quarters' }, nodes: [
    { id: 'golives', name: { zh: 'Production go-live 數', en: 'Production workloads live' }, value: () => f.num(a().goLives),
      def: { zh: '期內由 pilot 轉為正式生產、並開始產生持續 usage 嘅 workload 數。', en: 'Workloads that moved from pilot to production in the period and began generating recurring usage.' },
      formula: 'COUNT(workload) WHERE go_live_date IN period AND usage > threshold for 30 days', owner: { zh: 'Partner delivery／customer engineering', en: 'Partner delivery / customer engineering' },
      source: 'delivery_mart.workload_milestones', cadence: { zh: '每週', en: 'Weekly' },
      lag: { zh: 'Consumption 最直接嘅領先 metric。', en: 'The most direct leading indicator of consumption.' },
      mislead: { zh: '「Go-live」好易俾人寬鬆定義（demo 當 go-live）。亦都會因為一個項目遲一季 go-live 而令單季數字插水。', en: '"Go-live" is easily defined loosely (a demo counted as live), and one programme landing a quarter late makes a single quarter dive.' } },
  ] },
  { id: 'funnel', label: { zh: 'Funnel', en: 'Funnel' }, kind: { zh: '效率 metric', en: 'Efficiency' }, nodes: [
    { id: 'w2p', name: { zh: 'Workshop → pilot conversion rate', en: 'Workshop → pilot conversion' }, value: () => f.pct(ratio(a().pilots, a().workshops)),
      def: { zh: 'Funding workshop 之後有幾多變成 pilot。', en: 'The share of funded workshops that become pilots.' }, formula: 'pilots started ÷ funded workshops (state: same-period flow, or cohort)',
      owner: { zh: 'Region partner operations', en: 'Regional partner operations' }, source: 'crm_mart.opportunity_stage_history', cadence: { zh: '每週', en: 'Weekly' },
      lag: { zh: '領先 go-live 大約一至兩季。', en: 'Leads go-lives by roughly one to two quarters.' },
      mislead: { zh: '跨市場比較時，partner 組合唔同（新 partner 多定少）會令一個市場睇落差過實際：組合效應。', en: 'Across markets, a different partner mix (more or fewer new partners) makes one market look worse than it is: a mix effect.' } },
    { id: 'p2p', name: { zh: 'Pilot → production conversion rate', en: 'Pilot → production conversion' }, value: () => f.pct(ratio(a().goLives, a().pilots)),
      def: { zh: 'Pilot 之後有幾多真正 go-live。「Pilot 墳場」就係睇呢個數。', en: 'The share of pilots that reach production. This is the number that shows a pilot graveyard.' }, formula: 'go-lives ÷ pilots started (state: same-period flow, or cohort)',
      owner: { zh: 'Region partner operations', en: 'Regional partner operations' }, source: 'crm_mart.opportunity_stage_history ⋈ delivery_mart.workload_milestones', cadence: { zh: '每週', en: 'Weekly' },
      lag: { zh: '領先 consumption 一至兩季。', en: 'Leads consumption by one to two quarters.' },
      mislead: { zh: '單季 traffic 比率、細分母：幾個 go-live 遲咗就由 60% 變 30%。Agent 好鍾意將呢種波動講成「急跌」。', en: 'A single-quarter flow ratio on a small denominator: a few late go-lives turn 60% into 30%, and an agent will happily call that a collapse.' } },
  ] },
  { id: 'pipeline', label: { zh: 'Pipeline', en: 'Pipeline' }, kind: { zh: '量嘅 metric，領先得最早', en: 'Volume, the earliest signal' }, nodes: [
    { id: 'sourced', name: { zh: 'Sourced pipeline', en: 'Sourced pipeline' }, value: () => f.usd(a().sourced),
      def: { zh: 'Partner 自己搵返嚟並登記嘅機會金額。', en: 'The value of opportunities the partner originated and registered.' }, formula: 'SUM(opportunity amount) WHERE origin = partner AND registration approved',
      owner: { zh: 'Partner sales manager', en: 'Partner sales manager' }, source: 'crm_mart.opportunity ⋈ partner_mart.deal_registration', cadence: { zh: '每日', en: 'Daily' },
      lag: { zh: '領先 consumption 三季或以上；本身唔保證任何嘢。', en: 'Leads consumption by three quarters or more, and guarantees nothing by itself.' },
      mislead: { zh: 'CRM 階段冇人更新（stale stage）：半年冇郁過嘅機會仍然計喺 pipeline 入面。', en: 'Stale CRM stages: an opportunity untouched for six months still counts as pipeline.' } },
    { id: 'influenced', name: { zh: 'Influenced pipeline', en: 'Influenced pipeline' }, value: () => f.usd(a().influenced),
      def: { zh: '唔係 partner 搵返嚟，但 partner 有實質幫手推進嘅機會金額。', en: 'The value of opportunities the partner did not originate but materially helped advance.' }, formula: 'SUM(opportunity amount) WHERE partner role = influence (the tagging rule must be written down)',
      owner: { zh: 'Partner sales manager；定義由 partner operations 管', en: 'Partner sales manager; definition owned by partner operations' }, source: 'crm_mart.opportunity_partner_role', cadence: { zh: '每日', en: 'Daily' },
      lag: { zh: '同 sourced 一樣早，但更加鬆散。', en: 'As early as sourced, and looser.' },
      mislead: { zh: '最易出事：標記規則一改，數字即刻跳；同 sourced 相加會重複計；一個機會有三間 partner 就計三次。', en: 'The most fragile metric: a tagging-rule change makes it jump, adding it to sourced double-counts, and one opportunity with three partners is counted three times.' } },
  ] },
  { id: 'invest', label: { zh: '投入', en: 'Investment' }, kind: { zh: '你直接控制嘅槓桿', en: 'The lever you control' }, nodes: [
    { id: 'funded', name: { zh: 'Funding 投入（workshop + pilot）', en: 'Funded investment (workshops + pilots)' }, value: () => f.usd(a().invest),
      def: { zh: '期內批出俾 partner 做售前 workshop 同 pilot 嘅 funding 金額。', en: 'Funding approved in the period for partner-run pre-sales workshops and pilots.' }, formula: 'SUM(approved funding) by partner, market, stage',
      owner: { zh: 'Region partner 主管（預算持有人）', en: 'Regional partner lead (budget holder)' }, source: 'partner_mart.funding_requests', cadence: { zh: '每週', en: 'Weekly' },
      lag: { zh: '輸入，唔係結果。', en: 'An input, not a result.' },
      mislead: { zh: 'Agent 會將「批出」同「實際用咗」混埋，或者漏咗跨季嘅 claim。', en: 'An agent mixes "approved" with "claimed", or misses claims that cross a quarter boundary.' } },
    { id: 'costper', name: { zh: '每個 go-live 成本', en: 'Cost per go-live' }, value: () => f.usd(ratio(a().invest, a().goLives)),
      def: { zh: 'ROI 最簡單嘅讀法：每換到一個 production workload 用咗幾多 funding。', en: 'The simplest read of investment return: funding spent for each production workload gained.' }, formula: 'funded investment ÷ go-lives (same partner, same period)',
      owner: { zh: 'Region partner operations', en: 'Regional partner operations' }, source: 'partner_mart.funding_requests ⋈ delivery_mart.workload_milestones', cadence: { zh: '每月', en: 'Monthly' },
      lag: { zh: '同 go-live 同步。', en: 'Moves with go-lives.' },
      mislead: { zh: '樣本細嘅 partner 排第一（得兩三個 go-live）；倖存者偏差：只計做完嘅項目，唔計中途取消嘅。', en: 'A partner with two or three go-lives tops the ranking; and survivorship bias: only finished projects are counted, never the cancelled ones.' } },
  ] },
  { id: 'capacity', label: { zh: 'Partner 產能', en: 'Partner capacity' }, kind: { zh: '最早嘅領先 metric', en: 'The earliest leading signal' }, nodes: [
    { id: 'certified', name: { zh: '認證人數', en: 'Certified headcount' }, value: () => f.num(cap().certified),
      def: { zh: 'Partner 喺該市場持有有效認證嘅 consultant 人數。', en: 'The partner\'s consultants in the market holding a current certification.' }, formula: 'COUNT(DISTINCT person) WHERE certification valid AND home market = m',
      owner: { zh: 'Partner development manager', en: 'Partner development manager' }, source: 'partner_mart.certifications', cadence: { zh: '每月', en: 'Monthly' },
      lag: { zh: '領先 delivery 能力兩至三季。', en: 'Leads delivery capability by two to three quarters.' },
      mislead: { zh: '一個人計入幾個市場；認證過期冇剔走；有證書唔等於 delivery 過。', en: 'One person counted in several markets; expired certifications not removed; a certificate is not delivery experience.' } },
    { id: 'bench', name: { zh: 'Bench（可 real-time 調動人手）', en: 'Bench (staff available now)' }, value: () => f.num(cap().bench),
      def: { zh: '未派 project、可以即刻開工嘅認證 consultant。', en: 'Certified consultants not assigned to a project and able to start now.' }, formula: 'certified − assigned (partner-reported)',
      owner: { zh: 'Partner development manager', en: 'Partner development manager' }, source: 'partner_mart.capacity_survey', cadence: { zh: '每季（partner 自報）', en: 'Quarterly (self-reported by the partner)' },
      lag: { zh: 'Bench 係 0 嘅 partner，下一季嘅 pilot 多數開唔到工。', en: 'A partner with zero bench usually cannot start next quarter\'s pilots.' },
      mislead: { zh: '自報數字。Agent 會當係事實；你要用回覆時間同 CSAT 交叉核對。', en: 'It is self-reported. An agent treats it as fact; you cross-check it against response time and CSAT.' } },
    { id: 'competency', name: { zh: 'Competency 覆蓋', en: 'Competency coverage' },
      def: { zh: 'Partner 喺 Data、AI 等範疇取得嘅 competency。公開資料顯示 Google Cloud Partner Network 嘅 competency 由 capacity（認證）同 capability（已驗證嘅成交貢獻）兩部分組成。', en: 'Competencies the partner holds in areas such as data and AI. Public material says a Google Cloud Partner Network competency has two parts: capacity (certifications) and capability (contribution to validated closed-won opportunities).' },
      formula: 'COUNT(competency) by partner, solution area', owner: { zh: 'Partner development manager', en: 'Partner development manager' }, source: 'partner_mart.competencies', cadence: { zh: '每季', en: 'Quarterly' },
      lag: { zh: '結構性 metric，變得慢。', en: 'Structural, slow-moving.' },
      mislead: { zh: 'Competency 係全球或者公司層面攞嘅，唔代表香港或者越南團隊有呢個能力。模擬 data 冇呢項。', en: 'A competency is earned at company or global level and says little about the Hong Kong or Vietnam team. Not in the simulated dataset.' } },
  ] },
  { id: 'health', label: { zh: 'Partner 健康', en: 'Partner health' }, kind: { zh: '行為訊號', en: 'Behavioural signals' }, nodes: [
    { id: 'reg', name: { zh: 'Deal registration 回覆時間', en: 'Deal-registration response time' }, value: () => `${f.num(cap().regHours)}h`,
      def: { zh: '呢度嘅定義（示意）：一個機會分享俾 partner 之後，partner 登記或者拒絕所用嘅小時數。', en: 'Defined here (illustratively) as the hours a partner takes to register or decline an opportunity after it is shared.' }, formula: 'AVG(hours from share to register/decline)',
      owner: { zh: 'Partner sales manager', en: 'Partner sales manager' }, source: 'partner_mart.deal_registration_events', cadence: { zh: '每日', en: 'Daily' },
      lag: { zh: '產能緊張最早見到嘅訊號。', en: 'The first place a capacity squeeze shows up.' },
      mislead: { zh: '平均數俾幾個極端值拉高；Agent 會將「partner 慢」同「我哋批得慢」兩個唔同時鐘混埋。', en: 'A mean dragged up by a few outliers; and an agent blends two clocks, the partner\'s response and our own approval time.' } },
    { id: 'csat', name: { zh: '客戶對 partner delivery 嘅 CSAT', en: 'Customer CSAT on partner delivery' }, value: () => f.num(cap().csat, 2),
      def: { zh: '項目完結後客戶對 partner delivery 嘅評分（1–5）。', en: 'The customer\'s rating of the partner\'s delivery after an engagement (1–5).' }, formula: 'SUM(score × responses) ÷ SUM(responses)',
      owner: { zh: 'Customer success', en: 'Customer success' }, source: 'cx_mart.post_engagement_survey', cadence: { zh: '每個項目完結後', en: 'After each engagement' },
      lag: { zh: '領先 renewal 同 scaling。', en: 'Leads renewal and expansion.' },
      mislead: { zh: '回覆數好少（得幾份）；只有做完嘅項目先有問卷，做唔完嘅冇分：又係倖存者偏差。', en: 'Very few responses; and only completed engagements are surveyed, so the failures have no score: survivorship bias again.' } },
    { id: 'psat', name: { zh: 'Partner 滿意度', en: 'Partner satisfaction' },
      def: { zh: 'Partner 對同你合作嘅滿意度：funding 批得快唔快、規則清唔清楚、field 有冇搶單。', en: 'How satisfied the partner is with working with you: speed of funding approval, clarity of rules, channel conflict with the field.' }, formula: 'partner pulse survey score; time to approve funding',
      owner: { zh: 'Region partner 主管', en: 'Regional partner lead' }, source: 'partner_mart.pulse_survey', cadence: { zh: '每半年', en: 'Twice a year' },
      lag: { zh: '領先 partner 會將最好嘅人放喺邊個 hyperscaler。', en: 'Leads where the partner puts its best people.' },
      mislead: { zh: 'Partner 唔會喺問卷度得失你。最真嘅訊號係佢將 bench 放喺邊度。模擬 data 冇呢項。', en: 'A partner will not offend you in a survey. The honest signal is where it places its bench. Not in the simulated dataset.' } },
  ] },
];

export function MetricTree() {
  const L = useL();
  const [sel, setSel] = useState('influenced');
  const node = useMemo(() => LEVELS.flatMap((l) => l.nodes).find((n) => n.id === sel)!, [sel]);
  const row = (label: string, body: React.ReactNode) => (
    <div><dt className="text-[11px] font-semibold tracking-[0.06em] text-fg3 uppercase">{label}</dt><dd className="mt-0.5 text-[13.5px] leading-[1.65] text-fg2">{body}</dd></div>
  );
  return (
    <div className="rounded-xl border border-rule bg-canvas p-3.5 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-[15px] font-semibold text-fg">{L('Partner 主管嘅 metric 樹', 'The partner leader\'s metric tree')}</div>
        <SimBadge>{L('建議嘅做法 · 數值嚟自模擬 data', 'A proposed model · values from the simulated data')}</SimBadge>
      </div>
      <p className="mt-1.5 max-w-[80ch] text-[12.5px] leading-[1.65] text-fg3">{L('由上而下：上面係你要交代嘅結果，下面係愈嚟愈早嘅領先 metric。撳一個 metric 睇定義、負責人、來源、更新頻率，同 agent 喺呢度最易點樣誤導你。數值係全區最近兩季（26Q2–26Q3）。', 'Top to bottom: the outcome you answer for at the top, progressively earlier leading indicators below. Click a metric for its definition, owner, source, cadence and how an agent most easily misleads you there. Values are region-wide for the latest two quarters (26Q2–26Q3).')}</p>
      <div className="mt-3 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,380px)]">
        <div>
          {LEVELS.map((lv, i) => (
            <div key={lv.id}>
              {i > 0 && <div className="flex items-center gap-1.5 py-1 pl-1 text-[11px] text-fg4"><ArrowDown className="h-3.5 w-3.5" />{L('由下面推動', 'driven by')}</div>}
              <div className="rounded-lg border border-rule2 bg-panel p-2">
                <div className="mb-1.5 flex flex-wrap items-baseline gap-x-2 px-1 text-[11px]"><span className="font-semibold tracking-[0.06em] text-fg2 uppercase">{L(lv.label)}</span><span className="text-fg3">{L(lv.kind)}</span></div>
                <div className="grid gap-1.5 sm:grid-cols-2 xl:grid-cols-3">
                  {lv.nodes.map((n) => (
                    <button key={n.id} type="button" onClick={() => setSel(n.id)} aria-pressed={sel === n.id}
                      className={cx('rounded-md border bg-canvas px-2.5 py-2 text-left transition-colors', sel === n.id ? 'border-brand ring-1 ring-brand' : 'border-rule hover:border-fg4')}>
                      <span className="block text-[12.5px] leading-snug font-medium text-fg">{L(n.name)}</span>
                      <span className="gc-num mt-0.5 block text-[13px] font-semibold text-fg2">{n.value ? n.value() : L('（模擬 data 冇）', '(not in the dataset)')}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div key={node.id} className="gc-fade self-start rounded-lg border border-rule p-3.5 lg:sticky lg:top-20">
          <div className="text-[15px] font-semibold text-fg">{L(node.name)}</div>
          <dl className="mt-2.5 space-y-2.5">
            {row(L('定義', 'Definition'), L(node.def))}
            {row(L('計法', 'Formula'), <code className="gc-mono text-[12px] text-fg">{node.formula}</code>)}
            {row(L('負責人（建議）', 'Owner (proposed)'), L(node.owner))}
            {row(L('來源表（虛構名）', 'Source table (invented name)'), <code className="gc-mono text-[12px] text-fg">{node.source}</code>)}
            {row(L('更新頻率', 'Refresh cadence'), L(node.cadence))}
            {row(L('領先定滯後', 'Lead or lag'), L(node.lag))}
          </dl>
          <div className="mt-3 rounded-lg bg-warnsoft/70 p-3">
            <div className="flex items-center gap-1.5 text-[11.5px] font-semibold text-warn"><Bot className="h-3.5 w-3.5" />{L('Agent 喺呢度點樣誤導你', 'How an agent can mislead you here')}</div>
            <p className="mt-1 text-[13.5px] leading-[1.65] text-fg2">{L(node.mislead)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
