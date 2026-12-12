import type { GlossaryTerm, Flashcard } from '../../types';

const L = 'competitive/landscape';
const H = 'competitive/head-to-head';
const S = 'competitive/scenarios';
const mod = 'competitive';

/** Glossary terms (mod: 'competitive'). id = kebab-case of the English term. */
export const terms: GlossaryTerm[] = [
  { id: 'hyperscaler', en: 'Hyperscaler', zh: '超大規模雲商', mod, see: L, def: {
    zh: '自己擁有全球 data 中心、由基建到 AI 全部都賣嘅雲 vendor：AWS、Microsoft Azure、Google Cloud。佢哋收嘅係最底層嘅錢，所以就算客人用 Snowflake 或者 Databricks，hyperscaler 都有收入。',
    en: 'A cloud provider that owns global data centres and sells everything from infrastructure to AI: AWS, Microsoft Azure and Google Cloud. It is paid at the bottom layer, so it earns revenue even when the customer runs Snowflake or Databricks.' } },
  { id: 'co-opetition', en: 'Co-opetition', zh: '競合', mod, see: L, def: {
    zh: '兩間公司同時係 competitor 同 partner。例子：Databricks 同 BigQuery 爭 data platform，但 Databricks 行喺 Google Cloud 上面，又喺自己 platform 入面賣 Gemini。',
    en: 'Two companies being competitors and partners at once. Example: Databricks competes with BigQuery for the data platform, yet runs on Google Cloud and sells Gemini inside its own platform.' } },
  { id: 'first-party-service', en: 'First-party service', zh: '第一方服務', mod, see: L, def: {
    zh: '由雲商自己賣、自己開單、自己支援嘅服務，就算技術係第三方嘅。Azure Databricks 係第一方：佢喺 Microsoft 嘅 contract 同 bill 入面，所以好難俾人搬走。',
    en: 'A service the cloud provider itself sells, bills and supports, even when a third party built the technology. Azure Databricks is first-party: it sits inside the Microsoft contract and bill, which makes it very hard to dislodge.' } },
  { id: 'incumbent', en: 'Incumbent', zh: '現有廠商', mod, see: S, def: {
    zh: '客人而家已經用緊、已經畀緊錢嘅 vendor。佢嘅優勢唔係產品，而係 contract、identity、data 同團隊技能。',
    en: 'The supplier the customer already uses and pays. Its advantage is not the product but the contract, identity, data and team skills.' } },
  { id: 'vendor-lock-in', en: 'Vendor lock-in', zh: '供應商鎖定', mod, see: L, def: {
    zh: '轉走一個 vendor 嘅成本高到令你唔轉。有四種：data （專有 format、egress）、程式碼（專有 SQL 方言同 API）、contract （未用完嘅 commit）、人（技能同認證）。每個 vendor 都有，包括 Google。',
    en: 'The cost of leaving a supplier being high enough that you stay. It comes in four kinds: data (proprietary formats, egress), code (proprietary SQL dialects and APIs), contract (unspent commit) and people (skills and certifications). Every vendor has it, Google included.' } },
  { id: 'switching-cost', en: 'Switching cost', zh: '轉換成本', mod, see: H, def: {
    zh: '搬去另一個 platform 嘅總代價：data 傳輸、重寫 pipeline、雙軌運行、再培訓、同搬嘅期間停滯咗嘅新項目。通常比新舊 platform 嘅價差大好多。',
    en: 'The full price of moving to another platform: data transfer, rewriting pipelines, dual-running, retraining, and the new projects that stall during the move. It usually far exceeds the price difference between the two platforms.' } },
  { id: 'enterprise-discount-program', en: 'Enterprise Discount Program (EDP)', zh: 'AWS 企業折扣計劃', mod, see: H, def: {
    zh: 'AWS 嘅多年消費承諾 contract：客人承諾幾年內花一個金額，換取 discount。經 AWS Marketplace 買嘅第三方軟件（例如 Snowflake）可以計入承諾。未用完嘅承諾係最強嘅鎖定之一。',
    en: 'AWS’s multi-year spend commitment: the customer commits to an amount over several years in return for a discount. Third-party software bought through AWS Marketplace (Snowflake, for example) can count toward it. Unspent commitment is among the strongest forms of lock-in.' } },
  { id: 'macc', en: 'Microsoft Azure Consumption Commitment (MACC)', zh: 'Azure 消費承諾', mod, see: H, def: {
    zh: 'Microsoft 版本嘅消費承諾：承諾一段時間內喺 Azure 花嘅金額。Azure Databricks 係第一方服務，usage 計入 MACC。',
    en: 'Microsoft’s version of a spend commitment: an amount committed to Azure over a period. Azure Databricks is a first-party service, so its consumption counts toward the MACC.' } },
  { id: 'enterprise-agreement', en: 'Enterprise Agreement (EA)', zh: '企業協議', mod, see: S, def: {
    zh: 'Microsoft 嘅大型企業 authorization contract，通常三年，包 M365、Azure 等。「已經喺 EA 入面」嘅意思係邊際成本睇落係零，而且唔使再行 procurement 程序。',
    en: 'Microsoft’s volume licensing contract for large organisations, typically three years, covering M365, Azure and more. “Already in our EA” means the marginal cost looks like zero and no new procurement is needed.' } },
  { id: 'dbu', en: 'Databricks Unit (DBU)', zh: 'Databricks 計費單位', mod, see: L, def: {
    zh: 'Databricks 嘅 billing 單位，代表每小時嘅處理能力。每個 DBU 幾錢睇 workload 類型同版本。留意：喺 classic 模式，底層 VM 嘅錢另外畀雲商。',
    en: 'Databricks’s billing unit, representing processing capacity per hour. The price per DBU depends on workload type and tier. Note that in classic mode the underlying virtual machines are paid for separately, to the cloud provider.' } },
  { id: 'snowflake-credit', en: 'Snowflake credit', zh: 'Snowflake credit', mod, see: L, def: {
    zh: 'Snowflake 嘅 billing 單位。一個 XS warehouse 行一小時用一個 credit，每大一級就雙倍。Credit unit price 睇版本同 region（例如美國 Standard $2、Enterprise $3）。',
    en: 'Snowflake’s billing unit. An XS warehouse running for an hour uses one credit, and each size up doubles it. The price per credit depends on edition and region (in the US, $2 for Standard and $3 for Enterprise, for example).' } },
  { id: 'capacity-unit', en: 'Capacity unit (Fabric CU)', zh: 'Fabric 容量單位', mod, see: L, def: {
    zh: 'Microsoft Fabric 嘅 billing 方式：買一個固定大細嘅 capacity（F2 至 F2048），所有 workload（Spark、倉庫、Power BI）共用。usage 超出會被 throttle，而唔係自動加錢。',
    en: 'How Microsoft Fabric is billed: you buy a capacity of fixed size (F2 to F2048) that all workloads (Spark, warehouse, Power BI) share. Exceeding it leads to throttling rather than an automatic extra charge.' } },
  { id: 'consumption-pricing', en: 'Consumption pricing', zh: '按用量計價', mod, see: L, def: {
    zh: '用幾多畀幾多：按 scan 嘅 data 量、compute 時間或者 token 收費。好處係唔用唔使錢；壞處係 bill 難預測。BigQuery on-demand（每 TiB $6.25）係例子。',
    en: 'Paying for what is used: by data scanned, compute time or tokens. The benefit is no cost when idle; the drawback is a bill that is hard to predict. BigQuery on-demand ($6.25 per TiB) is an example.' } },
  { id: 'seat-based-pricing', en: 'Seat-based pricing', zh: '按座位計價', mod, see: H, def: {
    zh: '按 user 人數每月收費，唔理用幾多。M365 Copilot（每人每月 $30）係例子。易預算，但低使用率嘅 seat 係浪費。',
    en: 'A monthly charge per user regardless of usage. M365 Copilot ($30 per user per month) is an example. Easy to budget, but seats with low usage are waste.' } },
  { id: 'run-rate', en: 'Run-rate revenue', zh: '年化收入', mod, see: L, def: {
    zh: '將最近一個月或者一季嘅收入乘大至一年。唔係已經賺到嘅年收入。未上市公司（Databricks、OpenAI、Anthropic）通常只公佈呢個數，所以唔可以直接同上市公司嘅季度報告收入比較。',
    en: 'The latest month’s or quarter’s revenue multiplied up to a year. It is not annual revenue already earned. Private companies (Databricks, OpenAI, Anthropic) usually disclose only this figure, so it cannot be compared directly with a listed company’s reported quarterly revenue.' } },
  { id: 'net-revenue-retention', en: 'Net revenue retention (NRR)', zh: '淨收入留存率', mod, see: L, def: {
    zh: '同一批客人今年畀嘅錢除以佢哋舊年畀嘅錢。高過 100% 即係現有客人用多咗。Snowflake 報 129% 即係舊客平均多花 29%。',
    en: 'What a fixed set of customers pays this year divided by what the same customers paid last year. Above 100% means existing customers are spending more. Snowflake’s reported 129% means existing customers spent 29% more on average.' } },
  { id: 'total-cost-of-ownership', en: 'Total cost of ownership (TCO)', zh: '總擁有成本', mod, see: S, def: {
    zh: '幾年內擁有同營運一個 platform 嘅全部成本：authorization、usage、人手、migration、培訓。每個 vendor 嘅 TCO 試算表都顯示自己最平，所以要 usage 度出嚟嘅事實去核對。',
    en: 'Everything it costs to own and run a platform over several years: licences, consumption, people, migration, training. Every vendor’s TCO spreadsheet shows itself as cheapest, so check it against measured facts.' } },
  { id: 'wedge-workload', en: 'Wedge workload', zh: '楔子 workload', mod, see: S, def: {
    zh: '喺現有 vendor 嘅 account 入面第一個落腳嘅細 workload：唔使搬大量 data、唔使改 identity、但有一個管理層關心嘅數字。',
    en: 'The first small workload landed inside an incumbent’s account: no bulk data move, no identity change, yet it carries a number an executive cares about.' } },
  { id: 'asymmetric-advantage', en: 'Asymmetric advantage', zh: '不對稱優勢', mod, see: S, def: {
    zh: '對某一個具體結果，你有而 competitor 無嘅嘢。Google 嘅例子：GA4／Ads data 原生落 BigQuery、多模態 Gemini、Spanner 嘅全球 consistency。「我哋都好好」唔係不對稱優勢。',
    en: 'Something you have for one specific outcome that the rival lacks. Google’s examples: GA4 and Ads data landing natively in BigQuery, multimodal Gemini, Spanner’s global consistency. “We are good too” is not an asymmetric advantage.' } },
  { id: 'compelling-event', en: 'Compelling event', zh: '逼迫事件', mod, see: S, def: {
    zh: '一個有日期、逼客人要做決定嘅 event：contract renewal、監管期限、成本爆煲、系統停止支援。無逼迫 event 嘅 deal 通常會拖到無。',
    en: 'A dated event that forces the customer to decide: a contract renewal, a regulatory deadline, a cost blow-out, a system reaching end of support. Deals without one usually drift into nothing.' } },
  { id: 'coexistence', en: 'Coexistence', zh: '共存', mod, see: S, def: {
    zh: '唔取代現有 platform，而係喺佢旁邊行：原地讀佢嘅 data （federation）、經佢賣你嘅 model、或者只做佢做唔到嗰個 workload。好多時係最現實嘅贏法。',
    en: 'Running beside the incumbent platform instead of replacing it: reading its data in place (federation), selling your model through it, or taking only the workload it cannot do. Often the most realistic way to win.' } },
  { id: 'no-bid', en: 'No-bid', zh: '唔投標', mod, see: S, def: {
    zh: '主動決定唔追一單 deal，因為贏面太低或者準則對你不利。目的係保護 partner 同自己嘅 pre-sales 資源。',
    en: 'A deliberate decision not to pursue a deal because the odds are too low or the criteria are against you. Its purpose is to protect the partner’s pre-sales resources and your own.' } },
  { id: 'trap-question', en: 'Trap question', zh: '陷阱問題', mod, see: H, def: {
    zh: 'Competitor 教客人問你嘅問題，設計到你點答都輸。例如：「BigQuery 喺 AWS 行唔行到？」。處理方法：答事實，然後將問題帶返去客人嘅結果。',
    en: 'A question a rival has coached the customer to ask you, built so that any answer loses. Example: “Does BigQuery run on AWS?” The way to handle it: give the fact, then steer back to the customer’s outcome.' } },
  { id: 'fud', en: 'FUD (fear, uncertainty, doubt)', zh: '恐嚇式銷售', mod, see: S, def: {
    zh: '用無證據嘅恐懼去攻擊 competitor，例如「佢哋會攞你啲 data 嚟 training」。對識嘢嘅買家會反效果，因為佢哋已經做過審查。',
    en: 'Attacking a rival with fear that has no evidence behind it, such as “they will train on your data”. It backfires with informed buyers, who have already done their review.' } },
  { id: 'sovereign-cloud', en: 'Sovereign cloud', zh: '主權雲', mod, see: S, def: {
    zh: '一個統稱，可以指六樣唔同嘅嘢：data 存放地點、處理地點、營運人員、密鑰控制、斷網營運、法律管轄權。答之前一定要問清楚客人指邊樣。',
    en: 'An umbrella term that can mean six different things: where data is stored, where it is processed, who operates it, who controls the keys, disconnected operation and legal jurisdiction. Always establish which the customer means before answering.' } },
];

/** Optional extra flashcards (question on the front, answer on the back). */
export const cards: Flashcard[] = [
  { id: 'comp:fc-three-species', mod,
    front: { zh: '企業 Data & AI 市場有邊三類廠商？', en: 'What are the three kinds of vendor in enterprise Data & AI?' },
    back: { zh: '**Hyperscaler**（AWS、Azure、Google Cloud）；**獨立 data platform**（Databricks、Snowflake），行喺 hyperscaler 上面；**model 商**（OpenAI、Anthropic），無自己嘅 data 層。三類互相既係 competitor 又係渠道。', en: '**Hyperscalers** (AWS, Azure, Google Cloud); **independent data platforms** (Databricks, Snowflake), which run on the hyperscalers; **model labs** (OpenAI, Anthropic), which have no data layer of their own. Each kind is both competitor and channel to the others.' } },
  { id: 'comp:fc-six-steps', mod,
    front: { zh: '競爭交易六步框架？', en: 'The six-step framework for a competitive deal?' },
    back: { zh: '1 現有 vendor 嘅真鎖定 → 2 未滿足嘅結果 → 3 Google 對嗰個結果嘅不對稱優勢 → 4 最細而贏得到嘅 workload → 5 減風險嘅 partner → 6 證明 metric。[!assume]', en: '1 the incumbent’s real lock-in → 2 the unmet outcome → 3 Google’s asymmetric advantage for that outcome → 4 the smallest winnable workload → 5 the partner who de-risks it → 6 the proof metric. [!assume]' } },
  { id: 'comp:fc-ea-objection', mod,
    front: { zh: '「Fabric 同 Copilot 已經喺我哋個 EA 入面。」第一句點答？', en: '“Fabric and Copilot are already in our EA.” What is your first sentence?' },
    back: { zh: '先同意：對標準 report 同 Office 助理，嗰個係合理選擇。然後問有無一個有預算、但現有 platform 做得辛苦嘅結果。唔好攞 benchmark 出嚟。', en: 'Agree first: for standard reporting and the Office assistant that is a sensible choice. Then ask whether there is an outcome with budget that the current platform struggles with. Do not reach for benchmarks.' } },
  { id: 'comp:fc-walk', mod,
    front: { zh: '邊三樣一齊出現就應該走？', en: 'Which three things together mean you should walk away?' },
    back: { zh: 'Data 要由專有 format 搬出嚟；無逼迫 event （renewal、成本、期限）；Google 對個結果無不對稱優勢。', en: 'The data must be moved out of a proprietary format; there is no compelling event (renewal, cost, deadline); and Google has no asymmetric advantage for the outcome.' } },
  { id: 'comp:fc-databricks-win', mod,
    front: { zh: '客人堅持留喺 Azure Databricks。Google 仲可以贏乜？', en: 'The customer is staying on Azure Databricks. What can Google still win?' },
    back: { zh: 'Token：Gemini 係 Databricks 入面嘅原生 model，Databricks commit 可以用喺 Gemini token [!fact]。另外係跨系統 agent 嘅位。呢啲 usage 點樣計入 Google 同 partner 業績並無公開 [!assume]。', en: 'The tokens: Gemini is a native model inside Databricks, and committed Databricks spend applies to Gemini tokens [!fact]. Also a place for cross-system agents. How that consumption is credited to Google or the partner is not public [!assume].' } },
  { id: 'comp:fc-model-lab', mod,
    front: { zh: '同 OpenAI 或 Anthropic 直銷競爭，Google 打邊度？', en: 'Against OpenAI or Anthropic selling direct, where does Google compete?' },
    back: { zh: '唔打 model quality 同員工喜好。打佢哋無嘅嘢：data platform、identity 同 audit、residency、同一份 contract。通常結局係共存。', en: 'Not on model quality or employee preference. On what they lack: a data platform, identity and audit, residency and a single contract. The usual ending is coexistence.' } },
];
