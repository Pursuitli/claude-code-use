'use client';
import React, { useMemo, useState } from 'react';
import type { ComponentType } from 'react';
import { useLang } from '@/lib/gcp/store';
import { Button, Eyebrow, Panel, SimBadge, Slider, Stat, cx } from '../../_components/ui';

type B = { zh: string; en: string };

/* =====================================================================
   1. lifecycle — stage map (industry convention, not a Google process)
===================================================================== */

interface Stage {
  n: string; name: B; objective: B; exit: B; google: B; partner: B; artefact: B; move: B; death: B;
  /** illustrative: how much of the final outcome can still be shaped at this stage (0-100) */
  shape: number;
}

const STAGES: Stage[] = [
  {
    n: '0', shape: 100,
    name: { zh: '發掘／創造機會', en: 'Prospect / create' },
    objective: { zh: '喺客未有預算、未有 RFP 之前，搵到一個值得做嘅業務問題，同埋一個肯聽嘅高層。', en: 'Before there is a budget or an RFP, find a business problem worth solving and an executive willing to hear it.' },
    exit: { zh: '有一個具名嘅業務痛點、一個具名嘅 sponsor 候選人、一個初步假設（workload 同量級）。', en: 'A named business pain, a named candidate sponsor, and a first hypothesis of the workload and its size.' },
    google: { zh: 'AE 揀 account 同排優先次序；partner manager 揀邊個 partner 帶入去；CE 提供 point of view。', en: 'AE picks and prioritises the account; partner manager chooses which partner to bring; CE supplies a point of view.' },
    partner: { zh: 'Partner sales 帶現有關係同行業洞察；通常係 partner 先知道客內部發生緊乜事。', en: 'Partner sales brings existing relationships and industry insight; the partner often knows first what is happening inside the customer.' },
    artefact: { zh: 'Account whitespace 分析、power map 初稿、一頁紙 point of view。', en: 'Account whitespace analysis, first power map, a one-page point of view.' },
    move: { zh: '喺 competitor 未知有機會之前，幫客定義問題。問題點定義，就決定咗邊個方案啱。', en: 'Define the problem with the customer before the competitor knows a deal exists. How the problem is framed decides which solution fits.' },
    death: { zh: '冇死，只係從來冇出現過：冇人去創造機會，等 RFP 嚟先反應。', en: 'It does not die; it never exists. Nobody creates the opportunity and the team waits for an RFP.' },
  },
  {
    n: '1', shape: 80,
    name: { zh: '資格評估', en: 'Qualify' },
    objective: { zh: '確認痛點真、有人有權有錢、有時間壓力，同埋我哋有得贏。', en: 'Confirm the pain is real, someone has authority and money, there is a compelling date, and we can win.' },
    exit: { zh: 'MEDDICC 至少有 Metrics、Economic buyer、Identify pain 三項有證據；deal 已登記；partner 已揀定。', en: 'MEDDICC has evidence for at least Metrics, Economic buyer and Identified pain; the deal is registered; the partner is chosen.' },
    google: { zh: 'AE 做 qualification 同見 economic buyer；partner manager 處理 deal registration 同避免 partner 撞車。', en: 'AE qualifies and reaches the economic buyer; partner manager handles deal registration and partner conflict.' },
    partner: { zh: 'Partner sales 登記機會、確認 MSA 狀態同 bench 人手；delivery lead 開始睇可行性。', en: 'Partner sales registers the opportunity, confirms MSA status and bench; delivery lead starts a feasibility view.' },
    artefact: { zh: 'Qualification 紀錄（MEDDICC）、deal registration、joint account plan 初稿。', en: 'Qualification record (MEDDICC), deal registration, first joint account plan.' },
    move: { zh: '將評估標準同客嘅業務結果掛鈎（例如「claims 週期」），唔好畀人定成「邊個 platform 功能多」。', en: 'Tie the evaluation criteria to a business outcome (for example claims cycle time), not to a feature count.' },
    death: { zh: '「Happy ears」：得一個中層好鍾意，冇 economic buyer，冇日期。之後拖足一年。', en: 'Happy ears: one enthusiastic mid-level contact, no economic buyer, no date. It then drifts for a year.' },
  },
  {
    n: '2', shape: 50,
    name: { zh: '探索與方案成形', en: 'Discover / develop' },
    objective: { zh: '同業務同技術兩邊做 discovery，砌出方案形狀同量化嘅 business case。', en: 'Run discovery with business and technical sides; shape the solution and a quantified business case.' },
    exit: { zh: '客認同嘅成功 metric 同 baseline、目標 architecture 草圖、decision process 同 paper process 已寫低。', en: 'Customer-agreed success metrics and baseline, target architecture sketch, decision and paper process written down.' },
    google: { zh: 'CE 帶 discovery workshop 同 architecture；AE 管 sponsor；partner manager 申請 workshop 資金（如適用）。', en: 'CE leads the discovery workshop and architecture; AE manages the sponsor; partner manager requests workshop funding where applicable.' },
    partner: { zh: 'Partner 帶行業 IP（data model、accelerator、預製 agent）同粗略 SOW 估算。', en: 'Partner brings industry IP (data models, accelerators, pre-built agents) and a rough SOW estimate.' },
    artefact: { zh: 'Discovery 報告、business case、目標 architecture、粗略 SOW 同 consumption 估算。', en: 'Discovery read-out, business case, target architecture, rough SOW and consumption estimate.' },
    move: { zh: '用 partner 嘅行業 IP 縮短 time to value，令 competitor 嘅「通用 platform」簡報顯得要由零開始。', en: 'Use the partner’s industry IP to shorten time to value so the competitor’s generic platform pitch looks like starting from zero.' },
    death: { zh: '技術 discovery 做得好靚，但冇業務 baseline；business case 靠估，CFO 一問就散。', en: 'Beautiful technical discovery with no business baseline; the case is a guess and collapses at the CFO’s first question.' },
  },
  {
    n: '3', shape: 25,
    name: { zh: '提案與 technical win', en: 'Propose / technical win' },
    objective: { zh: '用 POC 或者 pilot 證明方案喺客自己嘅 data 上面做到，攞到技術評審嘅明確支持。', en: 'Prove with a POC or pilot that the solution works on the customer’s own data; win the technical evaluator’s explicit preference.' },
    exit: { zh: '預先同意嘅 POC success criteria 全部達到並有客簽名；security 同 architecture 評審冇紅旗；有 production 路線圖。', en: 'Pre-agreed POC success criteria met and signed by the customer; no red flags from security and architecture review; a production path exists.' },
    google: { zh: 'CE 主持 POC 範圍同評審；partner manager 管 POC 資金同 stage-gate；AE 保持 economic buyer 參與。', en: 'CE owns POC scope and reviews; partner manager governs POC funding and stage-gates; AE keeps the economic buyer engaged.' },
    partner: { zh: 'Partner delivery 落手做 POC；partner sales 準備 production SOW 同 pricing。', en: 'Partner delivery builds the POC; partner sales prepares the production SOW and price.' },
    artefact: { zh: 'POC charter（success criteria、負責人、日期、退出條件）、提案、RFP 回覆。', en: 'POC charter (success criteria, owners, dates, exit criteria), proposal, RFP response.' },
    move: { zh: 'POC 題目要揀喺你有結構性優勢嘅地方（例如 cross-cloud 原地讀 data），唔好同 competitor 喺佢主場鬥。', en: 'Choose a POC topic where you have a structural advantage (for example reading data in place across clouds); do not fight on the competitor’s home ground.' },
    death: { zh: 'POC 冇 success criteria，做完大家都話「幾好」，然後冇下文：pilot purgatory。', en: 'A POC with no success criteria: everyone says it went well and nothing follows. Pilot purgatory.' },
  },
  {
    n: '4', shape: 10,
    name: { zh: '談判與承諾', en: 'Negotiate / commit' },
    objective: { zh: '將 technical win 變成 business win：雲 commit、marketplace procurement 同 services SOW 一齊簽。', en: 'Turn the technical win into a business win: cloud commit, marketplace purchases and services SOW signed together.' },
    exit: { zh: 'Contract 簽咗；SOW 有清楚範圍、假設、acceptance；consumption 計劃同 milestone 寫入聯合計劃。', en: 'Contracts signed; SOW has clear scope, assumptions and acceptance; consumption plan and milestones are in the joint plan.' },
    google: { zh: 'AE 帶商務談判（commit 同 discount 係 Google 嘅決定）；partner manager 對齊 SOW 同資金。', en: 'AE leads the commercial negotiation (commit and discount are Google’s decisions); partner manager aligns SOW and funding.' },
    partner: { zh: 'Partner 為自己嘅 services pricing 同談 SOW；如果係 reseller，就處理 private offer 同賬單。', en: 'Partner prices and negotiates its own services SOW; if reselling, handles the private offer and billing.' },
    artefact: { zh: 'Order form／commit contract、SOW、marketplace private offer、聯合成功計劃。', en: 'Order form or commit contract, SOW, marketplace private offer, joint success plan.' },
    move: { zh: 'Competitor 最後會用捆綁同 discount 反擊。答案唔係鬥平，係將你嘅範圍收窄到 competitor 捆綁唔到嘅 workload。', en: 'The competitor counters late with bundling and discount. The answer is not to match price; it is to narrow your scope to the workload their bundle does not cover.' },
    death: { zh: 'Procurement 同法務拖死：新 vendor 冇 MSA，paper process 冇人一早問。', en: 'Procurement and legal stall it: a new vendor with no MSA, and nobody asked about the paper process early.' },
  },
  {
    n: '5', shape: 5,
    name: { zh: '成交與 go-live', en: 'Closed-won / deploy' },
    objective: { zh: '由簽約去到 production go-live。contract 只係承諾，consumption 要上咗線先出現。', en: 'Get from signature to production go-live. A contract is a promise; consumption only appears once the workload is live.' },
    exit: { zh: 'Production acceptance 標準達到；有 run book 同支援安排；首個月有真實 consumption。', en: 'Production acceptance criteria met; run book and support in place; first month of real consumption.' },
    google: { zh: 'Customer success／CE 跟進採用；partner manager 追 consumption milestone 同資金 tranche。', en: 'Customer success and CE follow adoption; partner manager tracks consumption milestones and funding tranches.' },
    partner: { zh: 'Partner delivery 負責 delivery、變更管理同 user 採用；有需要就開 change order。', en: 'Partner delivery owns delivery, change management and user adoption; raises change orders where needed.' },
    artefact: { zh: 'Production acceptance 簽署、go-live 報告、30/60/90 日 consumption 對比計劃。', en: 'Signed production acceptance, go-live report, 30/60/90-day consumption versus plan.' },
    move: { zh: '舊 vendor 會趁 delivery 延誤嚟反攻。準時 go-live 本身就係最強嘅競爭動作。', en: 'The incumbent counter-attacks during any delivery slip. Going live on time is itself the strongest competitive move.' },
    death: { zh: '簽咗但冇 go-live：data permission、security 評審、人手被抽走。Commit 喺度，consumption 係零。', en: 'Signed but never live: data access, security review, staff pulled away. The commit exists; consumption is zero.' },
  },
  {
    n: '+', shape: 60,
    name: { zh: '擴張', en: 'Expand' },
    objective: { zh: 'Land 之後 expand：第二個 workload、更多 user、更多 data。大部分終身價值喺呢度。', en: 'Land then expand: the second workload, more users, more data. Most lifetime value sits here.' },
    exit: { zh: '第二個 workload 已經入 Stage 1；客願意做 reference。', en: 'A second workload is qualified at Stage 1; the customer agrees to be a reference.' },
    google: { zh: 'AE 做 account planning；partner manager 檢討呢個 partner 值唔值得再投資。', en: 'AE runs account planning; partner manager reviews whether this partner merits further investment.' },
    partner: { zh: 'Partner 嘅駐場團隊最早見到下一個需求；managed services 令關係持續。', en: 'The partner’s on-site team sees the next need first; managed services keep the relationship continuous.' },
    artefact: { zh: '價值實現報告（對照最初 baseline）、擴張 backlog、reference。', en: 'Value-realised report against the original baseline, expansion backlog, reference.' },
    move: { zh: '第一個 workload 嘅 data 同 governance 基礎，令第二個 workload 嘅邊際成本低過 competitor 由零開始。', en: 'The data and governance foundation from workload one makes workload two cheaper for you than for a competitor starting cold.' },
    death: { zh: '第一個 workload 冇量度過價值，講唔出數字，第二個就冇人批。', en: 'Nobody measured the value of workload one, so nobody approves workload two.' },
  },
];

function Lifecycle() {
  const lang = useLang();
  const [i, setI] = useState(0);
  const [hot, setHot] = useState(false);
  const s = STAGES[i];
  const rows: [string, string, B][] = [
    ['objective', lang === 'zh' ? '目標' : 'Objective', s.objective],
    ['exit', lang === 'zh' ? '退出條件（入下一階段）' : 'Exit criteria', s.exit],
    ['google', lang === 'zh' ? 'Platform vendor 角色（例：Google）' : 'Platform-vendor roles (e.g. Google)', s.google],
    ['partner', lang === 'zh' ? 'Partner 角色' : 'Partner roles', s.partner],
    ['artefact', lang === 'zh' ? '關鍵文件' : 'Key artefact', s.artefact],
    ['move', lang === 'zh' ? '競爭動作' : 'Competitive move', s.move],
    ['death', lang === 'zh' ? 'Deal 通常點樣死喺呢度' : 'How deals typically die here', s.death],
  ];
  return (
    <Panel>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Eyebrow>{lang === 'zh' ? 'Sales 階段圖 · 行業慣例編號，各公司唔同' : 'Sales stage map · conventional numbering, varies by company'}</Eyebrow>
        <Button size="sm" variant={hot ? 'primary' : 'soft'} onClick={() => setHot((v) => !v)}>
          {lang === 'zh' ? '結果其實喺邊度決定？' : 'Where is the outcome really decided?'}
        </Button>
      </div>
      <div className="mt-3 overflow-x-auto">
        <div className="flex gap-1.5" style={{ minWidth: 640 }}>
          {STAGES.map((st, k) => {
            const decided = hot && (k === 0 || k === 1);
            return (
              <button key={st.n} type="button" onClick={() => setI(k)} aria-pressed={k === i}
                className={cx('flex-1 rounded-lg border px-2 py-2 text-left transition-colors',
                  k === i ? 'border-brand bg-brandsoft' : decided ? 'border-brand/50 bg-brandsoft/50' : 'border-rule bg-canvas hover:bg-panel',
                  hot && !decided && k !== i && 'opacity-60')}>
                <div className="gc-num text-[11px] font-semibold text-fg3">{st.n === '+' ? (lang === 'zh' ? '之後' : 'After') : `Stage ${st.n}`}</div>
                <div className="mt-0.5 text-[12.5px] leading-tight font-semibold text-fg">{st.name[lang]}</div>
                {hot && (
                  <div className="mt-2">
                    <div className="h-1.5 w-full rounded-full bg-rule"><div className="h-1.5 rounded-full bg-brand" style={{ width: `${st.shape}%` }} /></div>
                    <div className="gc-num mt-1 text-[10.5px] text-fg3">{st.shape}%</div>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
      {hot && (
        <p className="gc-fade mt-2.5 rounded-lg bg-panel px-3.5 py-2.5 text-[12.5px] leading-[1.65] text-fg2">
          {lang === 'zh'
            ? '橫條係示意數字：喺每個階段，你仲可以改變「問題點定義、評估標準點寫、方案係乜形狀」嘅空間。Stage 0–1 之後，空間急跌：到 RFP 出嗰陣，標準已經寫死，你只可以回答人哋嘅問題。擴張階段空間回升，因為你已經喺入面，下一個 workload 嘅 Stage 0 由你開始。'
            : 'The bars are illustrative: how much room is left at each stage to change how the problem is framed, how the evaluation criteria are written and what shape the solution takes. It falls steeply after Stage 0–1: once an RFP is out the criteria are fixed and you can only answer someone else’s questions. It recovers at expansion because you are inside, and Stage 0 of the next workload starts with you.'}
        </p>
      )}
      <dl className="mt-4 grid gap-x-5 gap-y-3 sm:grid-cols-2">
        {rows.map(([k, label, v]) => (
          <div key={k} className={cx(k === 'objective' && 'sm:col-span-2', k === 'death' && 'sm:col-span-2 rounded-lg bg-badsoft/50 px-3 py-2.5', k === 'move' && 'sm:col-span-2')}>
            <dt className="text-[11.5px] font-semibold text-fg3">{label}</dt>
            <dd className="mt-0.5 text-[13.5px] leading-[1.65] text-fg2">{v[lang]}</dd>
          </div>
        ))}
      </dl>
    </Panel>
  );
}

/* =====================================================================
   2. whitespace — account × product-area grid with weighted propensity
===================================================================== */

const AREAS: { id: string; label: B; partner: B }[] = [
  { id: 'dw', label: { zh: 'Data warehouse', en: 'Data warehouse' }, partner: { zh: '有 warehouse migration 工廠嘅 SI', en: 'SI with a warehouse-migration factory' } },
  { id: 'lh', label: { zh: 'Lakehouse', en: 'Lakehouse' }, partner: { zh: '熟 Iceberg／Spark 嘅 data engineering boutique', en: 'Data-engineering boutique strong in Iceberg and Spark' } },
  { id: 'db', label: { zh: 'Operational DB', en: 'Operational DB' }, partner: { zh: '做 database 現代化（Oracle／SQL Server 遷出）嘅 SI', en: 'Database-modernisation SI (Oracle or SQL Server exits)' } },
  { id: 'st', label: { zh: 'Streaming', en: 'Streaming' }, partner: { zh: '做 real-time data pipeline 嘅 cloud-native boutique', en: 'Cloud-native boutique building real-time pipelines' } },
  { id: 'bi', label: { zh: 'BI', en: 'BI' }, partner: { zh: '有 semantic layer 經驗嘅 analytics consultant', en: 'Analytics consultancy with semantic-layer experience' } },
  { id: 'ai', label: { zh: 'AI platform', en: 'AI platform' }, partner: { zh: '有 FDE 團隊嘅 AI-native 公司', en: 'AI-native firm with a forward-deployed engineering team' } },
  { id: 'ag', label: { zh: 'Enterprise agents', en: 'Enterprise agents' }, partner: { zh: '有行業預製 agent 嘅 GSI 或 AI-native boutique', en: 'GSI or AI-native boutique with pre-built industry agents' } },
];

/** Cell encoding: 'G' = Google footprint, '-' = open, 'Vendor:months' = incumbent and months to renewal. */
interface Acct { name: string; sector: B; mkt: string; cells: string[]; headroom: number; sponsor: 0 | 1; reg: 0 | 1; msa: B | null }
const ACCTS: Acct[] = [
  { name: 'Lion Rock Insurance', sector: { zh: '保險', en: 'Insurance' }, mkt: 'HK', cells: ['Snowflake:20', 'Snowflake:20', 'Azure SQL:30', '-', 'Power BI:14', 'Foundry:10', '-'], headroom: 0, sponsor: 1, reg: 1, msa: { zh: '有 MSA 嘅保險業 GSI', en: 'Insurance-practice GSI with an MSA in place' } },
  { name: 'Harbour Trust Bank', sector: { zh: '銀行', en: 'Banking' }, mkt: 'HK', cells: ['Teradata:8', '-', 'Oracle:16', '-', 'Tableau:22', '-', '-'], headroom: 0.2, sponsor: 1, reg: 1, msa: { zh: '有 MSA 但偏向 AWS 嘅 GSI', en: 'GSI with an MSA, AWS-leaning' } },
  { name: 'Merlion Mart Group', sector: { zh: '零售', en: 'Retail' }, mkt: 'SG', cells: ['Databricks:15', 'Databricks:15', 'Aurora:28', 'Kinesis:28', 'G', '-', '-'], headroom: 0.3, sponsor: 1, reg: 0, msa: null },
  { name: 'Nusantara Telco', sector: { zh: '電訊', en: 'Telecom' }, mkt: 'ID', cells: ['G', 'G', 'Oracle:6', 'G', 'G', 'G', '-'], headroom: 0.7, sponsor: 1, reg: 1, msa: { zh: '有 MSA 嘅本地 Premier partner', en: 'Local Premier partner with an MSA' } },
  { name: 'Siam Agri Foods', sector: { zh: '製造', en: 'Manufacturing' }, mkt: 'TH', cells: ['-', '-', 'SQL Server:12', '-', 'Power BI:18', '-', '-'], headroom: 0, sponsor: 0, reg: 0, msa: null },
  { name: 'Mekong Digital Bank', sector: { zh: '銀行', en: 'Banking' }, mkt: 'VN', cells: ['G', '-', 'G', '-', 'G', '-', '-'], headroom: 0.6, sponsor: 1, reg: 1, msa: { zh: '有 MSA 嘅 Diamond MSP', en: 'Diamond MSP with an MSA' } },
  { name: 'Kinabalu Energy', sector: { zh: '能源', en: 'Energy' }, mkt: 'MY', cells: ['Fabric:26', 'Fabric:26', 'Azure SQL:26', 'Event Hubs:26', 'Power BI:26', 'Foundry:26', 'Copilot:26'], headroom: 0, sponsor: 0, reg: 0, msa: null },
  { name: 'Formosa Chips', sector: { zh: '半導體', en: 'Semiconductor' }, mkt: 'TW', cells: ['G', 'Databricks:9', 'Oracle:20', 'G', 'G', '-', '-'], headroom: 0.4, sponsor: 0, reg: 0, msa: { zh: '有 MSA 嘅 data engineering boutique', en: 'Data-engineering boutique with an MSA' } },
  { name: 'Pearl Delta Logistics', sector: { zh: '物流', en: 'Logistics' }, mkt: 'HK', cells: ['Redshift:11', '-', 'Aurora:24', 'Kinesis:24', 'Quick:11', 'Bedrock:11', '-'], headroom: 0, sponsor: 1, reg: 0, msa: null },
  { name: 'Manila Pay', sector: { zh: '支付', en: 'Payments' }, mkt: 'PH', cells: ['G', '-', 'G', 'G', 'G', 'G', '-'], headroom: 0.8, sponsor: 1, reg: 0, msa: { zh: '有 MSA 嘅 AI-native boutique', en: 'AI-native boutique with an MSA' } },
  { name: 'Seoul Mobility', sector: { zh: '出行', en: 'Mobility' }, mkt: 'KR', cells: ['Snowflake:5', 'Databricks:17', 'Aurora:30', 'MSK:30', 'Tableau:12', 'Bedrock:17', '-'], headroom: 0, sponsor: 0, reg: 0, msa: null },
  { name: 'Ginza Life', sector: { zh: '保險', en: 'Insurance' }, mkt: 'JP', cells: ['Teradata:14', '-', 'Oracle:36', '-', 'Tableau:14', '-', '-'], headroom: 0.1, sponsor: 0, reg: 1, msa: { zh: '有 MSA 嘅本地大型 SI', en: 'Large domestic SI with an MSA' } },
  { name: 'Southern Cross Health', sector: { zh: '醫療', en: 'Healthcare' }, mkt: 'AU', cells: ['Snowflake:7', 'Snowflake:7', 'Azure SQL:19', '-', 'Power BI:19', '-', 'Copilot:19'], headroom: 0, sponsor: 1, reg: 1, msa: null },
  { name: 'Bengal Retail Co', sector: { zh: '零售', en: 'Retail' }, mkt: 'IN', cells: ['G', 'G', 'G', '-', 'G', '-', '-'], headroom: 0.5, sponsor: 0, reg: 0, msa: { zh: '有 MSA 嘅 GSI', en: 'GSI with an MSA' } },
];

const SIGNALS: { id: 'timing' | 'headroom' | 'sponsor' | 'reg' | 'msa'; label: B; hint: B }[] = [
  { id: 'timing', label: { zh: 'Contract 時機', en: 'Contract timing' }, hint: { zh: '空白 = 1；有現任 vendor = max(0, 1 − 距離 renewal 月數 ÷ 24)', en: 'Open = 1; incumbent = max(0, 1 − months to renewal ÷ 24)' } },
  { id: 'headroom', label: { zh: 'Cloud commit 餘額', en: 'Cloud commit headroom' }, hint: { zh: '未用嘅 Google commit 佔比（0–1）', en: 'Share of the Google commit still unused (0–1)' } },
  { id: 'sponsor', label: { zh: '高層 sponsor', en: 'Executive sponsor' }, hint: { zh: '有具名 sponsor = 1', en: 'A named sponsor exists = 1' } },
  { id: 'reg', label: { zh: '監管觸發', en: 'Regulatory trigger' }, hint: { zh: '有監管限期或新指引 = 1', en: 'A regulatory deadline or new guideline applies = 1' } },
  { id: 'msa', label: { zh: 'Partner 有現成 MSA', en: 'Partner with in-place MSA' }, hint: { zh: '有 partner 已同客簽 MSA = 1', en: 'A partner already holds an MSA with the customer = 1' } },
];

function parseCell(c: string) {
  if (c === 'G') return { kind: 'g' as const, vendor: '', months: 0 };
  if (c === '-') return { kind: 'open' as const, vendor: '', months: 0 };
  const [vendor, m] = c.split(':');
  return { kind: 'inc' as const, vendor, months: Number(m) };
}

function Whitespace() {
  const lang = useLang();
  const [w, setW] = useState<Record<string, number>>({ timing: 3, headroom: 3, sponsor: 3, reg: 3, msa: 3 });
  const sumW = Object.values(w).reduce((a, b) => a + b, 0);

  const plays = useMemo(() => {
    const out: { a: number; p: number; score: number; cell: ReturnType<typeof parseCell> }[] = [];
    ACCTS.forEach((ac, a) => ac.cells.forEach((raw, p) => {
      const cell = parseCell(raw);
      if (cell.kind === 'g') return;
      const sig = {
        timing: cell.kind === 'open' ? 1 : Math.max(0, 1 - cell.months / 24),
        headroom: ac.headroom, sponsor: ac.sponsor, reg: ac.reg, msa: ac.msa ? 1 : 0,
      };
      const score = sumW === 0 ? 0 : (100 * SIGNALS.reduce((s, x) => s + w[x.id] * sig[x.id], 0)) / sumW;
      out.push({ a, p, score, cell });
    }));
    return out.sort((x, y) => y.score - x.score || x.a - y.a || x.p - y.p);
  }, [w, sumW]);

  const top = plays.slice(0, 8);
  const rank = new Map(top.map((t, k) => [`${t.a}-${t.p}`, k + 1]));

  return (
    <Panel>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Eyebrow>{lang === 'zh' ? 'Account whitespace 網格 · 14 個虛構 APAC 客戶' : 'Account whitespace grid · 14 fictional APAC accounts'}</Eyebrow>
        <SimBadge />
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {SIGNALS.map((s) => (
          <Slider key={s.id} label={s.label[lang]} value={w[s.id]} min={0} max={5} onChange={(v) => setW({ ...w, [s.id]: v })}
            format={(v) => (lang === 'zh' ? `權重 ${v}` : `weight ${v}`)} hint={s.hint[lang]} />
        ))}
      </div>
      <div className="mt-4 overflow-x-auto rounded-lg border border-rule2">
        <table className="w-full border-collapse text-[11.5px]" style={{ minWidth: 860 }}>
          <thead>
            <tr className="bg-panel text-left text-fg3">
              <th className="sticky left-0 z-10 bg-panel px-2.5 py-2 font-semibold">{lang === 'zh' ? '客戶' : 'Account'}</th>
              {AREAS.map((a) => <th key={a.id} className="px-1.5 py-2 font-semibold">{a.label[lang]}</th>)}
            </tr>
          </thead>
          <tbody>
            {ACCTS.map((ac, a) => (
              <tr key={ac.name} className="border-t border-rule2">
                <th scope="row" className="sticky left-0 z-10 bg-canvas px-2.5 py-1.5 text-left font-medium text-fg">
                  {ac.name}<span className="ml-1 font-normal text-fg4">{ac.mkt} · {ac.sector[lang]}</span>
                </th>
                {ac.cells.map((raw, p) => {
                  const c = parseCell(raw); const r = rank.get(`${a}-${p}`);
                  return (
                    <td key={p} className="p-1">
                      <div className={cx('relative flex h-9 items-center justify-center rounded-md border px-1 text-center leading-tight',
                        c.kind === 'g' && 'border-ok/30 bg-oksoft text-ok',
                        c.kind === 'open' && 'border-dashed border-fg4 bg-canvas text-fg3',
                        c.kind === 'inc' && 'border-rule2 bg-well text-fg2',
                        !!r && 'ring-2 ring-brand')}>
                        {c.kind === 'g' ? 'Google' : c.kind === 'open' ? (lang === 'zh' ? '空白' : 'open') : <span>{c.vendor}<span className="gc-num block text-[10px] text-fg3">{c.months}{lang === 'zh' ? ' 個月' : ' mo'}</span></span>}
                        {r && <span className="gc-num absolute -top-1.5 -right-1.5 flex h-[17px] w-[17px] items-center justify-center rounded-full bg-brand text-[10px] font-semibold text-onbrand">{r}</span>}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] text-fg3">
        <span><span className="mr-1 inline-block h-2.5 w-2.5 rounded-sm border border-ok/30 bg-oksoft align-[-1px]" />{lang === 'zh' ? 'Google 已有 footprint' : 'Google footprint'}</span>
        <span><span className="mr-1 inline-block h-2.5 w-2.5 rounded-sm border border-dashed border-fg4 align-[-1px]" />{lang === 'zh' ? '空白（冇現任）' : 'Open (no incumbent)'}</span>
        <span><span className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-well align-[-1px]" />{lang === 'zh' ? '現任 vendor · 距離 renewal 月數' : 'Incumbent · months to renewal'}</span>
        <span><span className="mr-1 inline-block h-2.5 w-2.5 rounded-full bg-brand align-[-1px]" />{lang === 'zh' ? '頭 8 個 play 嘅排名' : 'Rank among the top 8 plays'}</span>
      </div>

      <div className="mt-4">
        <Eyebrow>{lang === 'zh' ? '頭 8 個 whitespace play（按現時權重）' : 'Top 8 whitespace plays (current weights)'}</Eyebrow>
        {sumW === 0 ? (
          <p className="mt-2 text-[13px] text-warn">{lang === 'zh' ? '所有權重都係 0：冇訊號就冇排名。' : 'All weights are 0: with no signal there is no ranking.'}</p>
        ) : (
          <ol className="mt-2 grid gap-1.5 sm:grid-cols-2">
            {top.map((t, k) => {
              const ac = ACCTS[t.a]; const ar = AREAS[t.p];
              return (
                <li key={`${t.a}-${t.p}`} className="rounded-lg border border-rule2 bg-panel px-3 py-2 text-[12.5px] leading-[1.55]">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-semibold text-fg"><span className="gc-num mr-1.5 text-brand">{k + 1}</span>{ac.name} · {ar.label[lang]}</span>
                    <span className="gc-num font-semibold text-fg">{t.score.toFixed(0)}</span>
                  </div>
                  <div className="text-fg3">
                    {t.cell.kind === 'open' ? (lang === 'zh' ? '空白，冇人要趕走' : 'Open: nobody to displace') : (lang === 'zh' ? `要取代 ${t.cell.vendor}，${t.cell.months} 個月後 renewal` : `Displace ${t.cell.vendor}; renewal in ${t.cell.months} months`)}
                  </div>
                  <div className="mt-0.5 text-fg2">{lang === 'zh' ? '建議 partner：' : 'Partner: '}{(ac.msa ?? ar.partner)[lang]}{ac.msa ? (lang === 'zh' ? '（先用現成 MSA；能力唔夠先加專科 partner）' : ' (use the MSA first; add a specialist if capability is missing)') : ''}</div>
                </li>
              );
            })}
          </ol>
        )}
      </div>
      <p className="mt-3 text-[12px] leading-[1.65] text-fg3">
        {lang === 'zh'
          ? '公式：play 分數 = 100 × Σ(權重 × 訊號) ÷ Σ權重，每個訊號都係 0–1。只計 Google 未有 footprint 嘅格。例：五個權重都係 3，Lion Rock Insurance 嘅 Enterprise agents 格係空白（時機 1）、commit 餘額 0、有 sponsor（1）、有監管觸發（1）、有 MSA（1）→ (3+0+3+3+3) ÷ 15 × 100 = 80。'
          : 'Formula: play score = 100 × Σ(weight × signal) ÷ Σ weights, every signal on 0–1. Only cells without a Google footprint are scored. Example: with all five weights at 3, Lion Rock Insurance’s Enterprise agents cell is open (timing 1), commit headroom 0, sponsor 1, regulatory trigger 1, MSA 1 → (3+0+3+3+3) ÷ 15 × 100 = 80.'}
      </p>
    </Panel>
  );
}

/* =====================================================================
   3. power-map — assign roles, see relationship coverage
===================================================================== */

type Role = 'eb' | 'champ' | 'block' | 'tech' | 'infl';
const ROLES: { id: Role; label: B }[] = [
  { id: 'eb', label: { zh: 'Economic buyer', en: 'Economic buyer' } },
  { id: 'champ', label: { zh: 'Champion', en: 'Champion' } },
  { id: 'block', label: { zh: 'Blocker', en: 'Blocker' } },
  { id: 'tech', label: { zh: 'Technical evaluator', en: 'Technical evaluator' } },
  { id: 'infl', label: { zh: 'Influencer', en: 'Influencer' } },
];
const KEY_ROLES: Role[] = ['eb', 'champ', 'block', 'tech'];

/** g / p = relationship strength of the platform vendor / the partner: 0 none, 1 met, 2 trusted. */
const PEOPLE: { id: string; title: B; clue: B; role: Role; g: 0 | 1 | 2; p: 0 | 1 | 2; why: B }[] = [
  { id: 'coo', title: { zh: 'Chief Operating Officer', en: 'Chief Operating Officer' }, role: 'eb', g: 0, p: 2,
    clue: { zh: 'Claims 營運向佢匯報；今年目標係將 claims 週期減三成。有自己嘅轉型預算。', en: 'Claims operations report to her; this year’s target is a 30% cut in claims cycle time. Holds her own transformation budget.' },
    why: { zh: '佢擁有個業務結果同預算，可以唔經 IT 都批到錢：呢個就係 economic buyer。CIO 有否決權，但錢唔係佢嘅。', en: 'She owns the outcome and the budget and can release money without IT: that is the economic buyer. The CIO has a veto, but it is not his money.' } },
  { id: 'cio', title: { zh: 'Chief Information Officer', en: 'Chief Information Officer' }, role: 'block', g: 1, p: 1,
    clue: { zh: '啱啱續咗 Microsoft EA；公開講過「我哋係 Microsoft shop」。architecture 委員會主席。', en: 'Has just renewed the Microsoft EA; says publicly that the company is a Microsoft shop. Chairs the architecture board.' },
    why: { zh: '佢個人聲譽押咗喺 EA 上面，新 platform 對佢係風險唔係功勞。唔處理佢，technical win 之後都會喺 architecture 委員會死。', en: 'His reputation is tied to the EA; a new platform is risk to him, not credit. Left unaddressed, the deal dies at the architecture board after the technical win.' } },
  { id: 'cdo', title: { zh: 'Chief Data Officer', en: 'Chief Data Officer' }, role: 'tech', g: 2, p: 0,
    clue: { zh: '管 Snowflake 同 data governance；會親自睇 architecture 圖同問 data 喺邊度處理。', en: 'Runs Snowflake and data governance; reads architecture diagrams herself and asks where data is processed.' },
    why: { zh: '佢評方案啱唔啱、安唔 security，但佢批唔到營運預算：係 technical evaluator，唔係 economic buyer。', en: 'She judges whether the design is sound and safe but cannot release the operations budget: technical evaluator, not economic buyer.' } },
  { id: 'claims', title: { zh: 'Head of Claims Transformation', en: 'Head of Claims Transformation' }, role: 'champ', g: 1, p: 2,
    clue: { zh: '主動約你開會、畀內部數字你、話你知邊個反對。佢升職就睇呢個項目。', en: 'Sets up meetings for you, shares internal numbers and tells you who objects. His promotion depends on this programme.' },
    why: { zh: 'Champion 嘅三個測試：有影響力、有個人得益、肯喺你唔喺度嗰陣幫你講說話。佢三樣都有。', en: 'The three champion tests: influence, personal win, and sells for you when you are not in the room. He passes all three.' } },
  { id: 'cro', title: { zh: 'Chief Risk Officer', en: 'Chief Risk Officer' }, role: 'block', g: 0, p: 0,
    clue: { zh: '未見過任何一方。任何用 AI 處理客戶資料嘅項目都要佢簽 model risk 同 outsourcing 評估。', en: 'Has met neither side. Any project that uses AI on customer data needs his sign-off on model risk and outsourcing.' },
    why: { zh: '佢唔會主動反對，但佢唔簽就上唔到 production。未接觸過嘅簽核人，喺 power map 上面要當 blocker 處理。', en: 'He will not campaign against you, but without his signature nothing reaches production. An unmet approver is treated as a blocker on a power map.' } },
  { id: 'ea', title: { zh: 'Enterprise Architect', en: 'Enterprise Architect' }, role: 'tech', g: 1, p: 1,
    clue: { zh: '負責寫評估標準同 POC 測試項目，向 CIO 匯報。', en: 'Writes the evaluation criteria and the POC test items; reports to the CIO.' },
    why: { zh: '寫評估標準嗰個人就係 technical evaluator。Stage 0–1 要影響嘅就係佢枝筆。', en: 'Whoever writes the evaluation criteria is a technical evaluator. In Stage 0–1 this is the pen you want to influence.' } },
  { id: 'proc', title: { zh: 'Head of Procurement', en: 'Head of Procurement' }, role: 'infl', g: 0, p: 2,
    clue: { zh: '管 vendor 引入同 MSA。Partner 已經喺佢嘅 approved vendor list。', en: 'Runs vendor onboarding and MSAs. The partner is already on her approved vendor list.' },
    why: { zh: '佢唔決定買唔買，但決定幾快買到：paper process。Partner 嘅現成 MSA 喺呢度值幾個月。', en: 'She does not decide whether to buy, only how fast: the paper process. The partner’s MSA is worth months here.' } },
  { id: 'cfo', title: { zh: 'Chief Financial Officer', en: 'Chief Financial Officer' }, role: 'infl', g: 0, p: 1,
    clue: { zh: '超過某個金額先要佢批；關心 Azure commit 用唔用得晒。', en: 'Approves only above a threshold; worried about whether the Azure commit will be consumed.' },
    why: { zh: '今次金額喺 COO permission 之內，所以 CFO 係 influencer。金額一過線，economic buyer 就會變成佢：power map 要跟住 deal 大細更新。', en: 'This deal sits inside the COO’s authority, so the CFO is an influencer. Above the threshold the economic buyer becomes him: the power map must be updated as the deal size changes.' } },
];

function Dots({ n }: { n: number }) {
  return <span className="inline-flex gap-0.5 align-middle">{[0, 1].map((k) => <span key={k} className={cx('h-2 w-2 rounded-full', k < n ? 'bg-fg2' : 'border border-fg4')} />)}</span>;
}

function PowerMap() {
  const lang = useLang();
  const [pick, setPick] = useState<Record<string, Role | ''>>({});
  const [show, setShow] = useState(false);
  const assigned = PEOPLE.filter((p) => pick[p.id]).length;
  const correct = PEOPLE.filter((p) => pick[p.id] === p.role).length;
  const key = PEOPLE.filter((p) => KEY_ROLES.includes(p.role));
  const gCov = key.filter((p) => p.g === 2).length;
  const pCov = key.filter((p) => p.p === 2).length;
  const either = key.filter((p) => Math.max(p.g, p.p) === 2).length;
  const gaps = key.filter((p) => Math.max(p.g, p.p) < 2);
  return (
    <Panel>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Eyebrow>{lang === 'zh' ? 'Power map · Lion Rock Insurance（虛構）' : 'Power map · Lion Rock Insurance (fictional)'}</Eyebrow>
        <SimBadge>{lang === 'zh' ? '虛構客戶 · 示意' : 'Fictional account · illustrative'}</SimBadge>
      </div>
      <p className="mt-2 text-[13px] leading-[1.65] text-fg2">
        {lang === 'zh'
          ? 'Deal：用 AI agent 處理 claims 文件，金額喺 COO permission 之內。睇每個人嘅線索，幫佢揀角色，然後撳「對答案」。圓點係關係強度：○○ 未見過，●○ 見過，●● 有信任。'
          : 'The deal: AI agents on claims documents, sized inside the COO’s authority. Read each clue, assign a role, then check. Dots show relationship strength: ○○ never met, ●○ met, ●● trusted.'}
      </p>
      <div className="mt-3 grid gap-2 lg:grid-cols-2">
        {PEOPLE.map((p) => {
          const ok = pick[p.id] === p.role;
          return (
            <div key={p.id} className={cx('rounded-lg border px-3 py-2.5', show ? (ok ? 'border-ok/40 bg-oksoft/50' : 'border-bad/40 bg-badsoft/40') : 'border-rule2 bg-panel')}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[13px] font-semibold text-fg">{p.title[lang]}</span>
                <span className="text-[11.5px] text-fg3">Google <Dots n={p.g} /><span className="mx-1.5">·</span>Partner <Dots n={p.p} /></span>
              </div>
              <p className="mt-1 text-[12.5px] leading-[1.6] text-fg2">{p.clue[lang]}</p>
              <select value={pick[p.id] ?? ''} disabled={show} onChange={(e) => setPick({ ...pick, [p.id]: e.target.value as Role })}
                aria-label={p.title.en}
                className="mt-2 h-8 w-full rounded-md border border-rule bg-canvas px-2 text-[12.5px] text-fg">
                <option value="">{lang === 'zh' ? '揀角色…' : 'Assign a role…'}</option>
                {ROLES.map((r) => <option key={r.id} value={r.id}>{r.label[lang]}</option>)}
              </select>
              {show && (
                <p className="gc-fade mt-2 text-[12.5px] leading-[1.6] text-fg2">
                  <span className={cx('mr-1 font-semibold', ok ? 'text-ok' : 'text-bad')}>{ROLES.find((r) => r.id === p.role)!.label[lang]}.</span>{p.why[lang]}
                </p>
              )}
            </div>
          );
        })}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Button variant="primary" disabled={assigned < PEOPLE.length || show} onClick={() => setShow(true)}>{lang === 'zh' ? `對答案（已揀 ${assigned}/${PEOPLE.length}）` : `Check (${assigned}/${PEOPLE.length} assigned)`}</Button>
        <Button variant="ghost" onClick={() => { setPick({}); setShow(false); }}>{lang === 'zh' ? '重設' : 'Reset'}</Button>
      </div>
      {show && (
        <div className="gc-fade mt-4">
          <div className="grid gap-2 sm:grid-cols-4">
            <Stat label={lang === 'zh' ? '你揀啱' : 'You got right'} value={`${correct}/${PEOPLE.length}`} />
            <Stat label={lang === 'zh' ? 'Google 有信任關係' : 'Trusted by Google'} value={`${gCov}/${key.length}`} sub={lang === 'zh' ? '關鍵角色' : 'key roles'} />
            <Stat label={lang === 'zh' ? 'Partner 有信任關係' : 'Trusted by partner'} value={`${pCov}/${key.length}`} sub={lang === 'zh' ? '關鍵角色' : 'key roles'} />
            <Stat label={lang === 'zh' ? '兩邊合計' : 'Combined'} value={`${either}/${key.length}`} tone={either === key.length ? 'ok' : 'warn'} sub={lang === 'zh' ? `缺口 ${gaps.length} 個` : `${gaps.length} gap(s)`} />
          </div>
          <div className="mt-3 rounded-lg bg-panel px-3.5 py-3 text-[13px] leading-[1.7] text-fg2">
            <div className="font-semibold text-fg">{lang === 'zh' ? '覆蓋缺口（兩邊都冇信任關係嘅關鍵角色）' : 'Coverage gap (key roles trusted by neither side)'}</div>
            <ul className="mt-1 list-disc pl-5">
              {gaps.map((p) => <li key={p.id}>{p.title[lang]} · {ROLES.find((r) => r.id === p.role)!.label[lang]}</li>)}
            </ul>
            <p className="mt-2">
              {lang === 'zh'
                ? '睇法：關鍵角色 = economic buyer、champion、blocker、technical evaluator 共 6 人。Google 自己只得 1/6 有信任關係（CDO）；partner 有 2/6（COO、claims 轉型主管）。合埋 3/6：economic buyer 係靠 partner 先入到去。剩低嘅缺口全部同 CIO 條線同風險簽核有關，呢個就係下一步要補嘅地方：一個未見過嘅 CRO 可以令成個 production 上唔到線。'
                : 'How to read it: key roles are the economic buyer, champion, blockers and technical evaluators, six people. Google alone has a trusted relationship with 1 of 6 (the CDO); the partner has 2 of 6 (the COO and the Head of Claims Transformation). Together 3 of 6: the economic buyer is reachable only through the partner. Every remaining gap sits on the CIO’s line or in risk sign-off, which is the next thing to fix: a CRO nobody has met can keep the whole thing out of production.'}
            </p>
          </div>
        </div>
      )}
    </Panel>
  );
}

/** Widgets of this module, addressed from content as 'deals/<key>'. */
export const widgets: Record<string, ComponentType<any>> = {
  lifecycle: Lifecycle,
  whitespace: Whitespace,
  'power-map': PowerMap,
};
