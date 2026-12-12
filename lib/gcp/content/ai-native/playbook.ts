import type { Block, Chapter, Source } from '../../types';

/* ------------------------------------------------------------------
   Module 10, chapter 1. Everything about "how a partner leader works"
   here is a PROPOSED operating model with fictional data. Google's
   internal tools, scorecards and sales processes are not public and
   are not described. Product facts come from docs/gcp-research R1/R3/R5.
------------------------------------------------------------------- */

const D = '2026-12-12';
const SRC: Record<string, Source> = {
  kc: { label: 'Knowledge Catalog (formerly Dataplex Universal Catalog): introduction', url: 'https://docs.cloud.google.com/knowledge-catalog/docs/introduction', date: D },
  bqca: { label: 'BigQuery: conversational analytics and data agents', url: 'https://docs.cloud.google.com/bigquery/docs/conversational-analytics', date: D },
  lookerca: { label: 'Looker: Conversational Analytics overview', url: 'https://docs.cloud.google.com/looker/docs/conversational-analytics-overview', date: D },
  caapi: { label: 'Conversational Analytics API overview', url: 'https://docs.cloud.google.com/gemini/data-agents/conversational-analytics-api/overview', date: D },
  geconn: { label: 'Gemini Enterprise: connectors and data stores', url: 'https://docs.cloud.google.com/gemini/enterprise/docs/connectors/introduction-to-connectors-and-data-stores', date: D },
  bqgov: { label: 'BigQuery: data governance (row- and column-level security, masking)', url: 'https://docs.cloud.google.com/bigquery/docs/data-governance', date: D },
  gcpn: { label: 'Google Cloud blog: Introducing Google Cloud Partner Network', url: 'https://cloud.google.com/blog/topics/partners/introducing-google-cloud-partner-network', date: D },
  crn: { label: 'CRN Australia: Google partner program tiering changes (press-reported thresholds)', url: 'https://www.crn.com.au/news/2026/cloud/google-partner-program-tiering-system-changes', date: D },
  funds: { label: 'Google Cloud blog: partner Consumption Packs (PSF and DAF named)', url: 'https://cloud.google.com/blog/topics/partners/partner-consumption-packs-accelerate-journey-to-the-cloud', date: D },
  agentic: { label: 'Google Cloud blog: how the partner ecosystem is building the agentic enterprise', url: 'https://cloud.google.com/blog/topics/partners/how-google-cloud-partner-ecosystem-is-building-the-agentic-enterprise', date: D },
  myer: { label: 'Google Cloud customer story: Myer (BigQuery data agents)', url: 'https://cloud.google.com/customers/myer', date: D },
};

const CONTRACT = `ROLE
You are an analyst for the APAC partner organisation. Answer only from the governed
tables and metric definitions listed under DATA. Do not use general knowledge about
any customer or partner.

DATA (governed, read-only)
- partner_mart.scorecard_q          grain: partner x market x industry x quarter
- partner_mart.metric_definitions   one row per metric: definition, owner, source, refresh
- partner_mart.change_log           definition changes, large deals, timing notes
- crm_mart.opportunity_stage_history, delivery_mart.workload_milestones

RULES
1. For every number give: the metric name exactly as in metric_definitions, the time
   window, the filters, and the SQL you ran.
2. Show numerator and denominator beside every rate. Flag any denominator below 20.
3. Read change_log for the window first. List every entry that touches the result.
4. Keep three headings apart: FACTS (from a query), INFERENCES (your reasoning),
   UNKNOWN (what this data cannot tell us).
5. Never add sourced and influenced pipeline silently. Report them separately.
6. State confidence as high / medium / low, with the one reason that most limits it.
7. If the question needs data you were not given, say so and stop. Do not estimate.
8. Use only rows the requesting user may see. Never place one partner's non-public
   numbers in a document meant for another partner.

OUTPUT
Answer first, in under 200 words. Then FACTS, INFERENCES, UNKNOWN, CHECKS NOT DONE, SQL.
End with the one question a human should ask before acting.`;

interface Flow9 { n: number; id: string; title: { zh: string; en: string }; body: { zh: string; en: string }; prompt: string }

const WORKFLOWS: Flow9[] = [
  { n: 1, id: 'wf-segmentation', title: { zh: '1 · Account 分層（segmentation）', en: '1 · Account segmentation' },
    body: {
      zh: '- **問題**：我區幾百個 named account，邊啲應該由邊類 partner 跟、用咩打法？\n- **data**：每個 account 嘅產品足跡、過去四季 consumption 同趨勢、partner 覆蓋（邊間、sourced 定 influenced、最後活動日期）、進行緊嘅 pilot。\n- **好嘅輸出**：每個分層有一條寫得出嘅規則、account 數、consumption 合計；仲有「邊界個案」清單。\n- **點驗證**：抽十個你熟嘅 account，睇佢哋落喺邊層；同 account 負責人對一次。\n- **失敗模式**：Agent 自創「高潛力」呢類冇規則嘅標籤；或者用咗過期嘅 CRM 行業分類。',
      en: '- **Question**: of several hundred named accounts, which should be covered by which kind of partner, with what motion?\n- **Data**: each account\'s product footprint, trailing-four-quarter consumption and trend, partner coverage (who, sourced or influenced, last activity date), open pilots.\n- **Good output**: every segment has a rule you can write down, an account count and total consumption, plus a list of boundary cases.\n- **Validate**: pull ten accounts you know well and see where they landed; check once with the account owners.\n- **Failure mode**: the agent invents labels such as "high potential" with no rule behind them, or relies on a stale CRM industry code.' },
    prompt: `TASK  Segment the named-account list for Hong Kong and Singapore financial services.
SEGMENT ON  (a) current data-platform footprint by product family, (b) trailing-4-quarter
  consumption and its trend, (c) partner coverage: which partner, sourced or influenced,
  last activity date, (d) open pilots.
RETURN  One row per segment (not per account): the rule that defines it, number of
  accounts, total consumption, share with no partner activity for 2 quarters.
THEN  List the 10 accounts closest to a segment boundary and the single field that would
  move each one. Do not call a segment "high potential" without stating its rule.` },
  { n: 2, id: 'wf-whitespace', title: { zh: '2 · Whitespace 分析', en: '2 · White-space analysis' },
    body: {
      zh: '- **問題**：每個分層入面，客戶仲未用但同類客戶已經用緊嘅係乜？\n- **data**：按產品範疇嘅 consumption、同行業同規模嘅 peer 組、reseller 賬單。\n- **好嘅輸出**：每條 whitespace 有「冇用」嘅證據、peer 數目（唔係名）、同埋「可能只係 data 缺口」嘅提示。\n- **點驗證**：零 usage 係咪因為經 reseller 出單？問 account 負責人客戶喺第二朵雲用緊乜。\n- **失敗模式**：將「我哋睇唔到」當成「客戶冇」。客戶可能喺 Snowflake 或 Databricks 上面跑緊同一樣嘢。',
      en: '- **Question**: inside each segment, what do accounts not use that their peers already do?\n- **Data**: consumption by product family, peer groups by industry and size, reseller billing.\n- **Good output**: each white-space line carries evidence of absence, a count of peers (not their names) and a flag where it may just be a data gap.\n- **Validate**: is zero usage an artefact of billing through a reseller? Ask the account owner what runs on other clouds.\n- **Failure mode**: reading "we cannot see it" as "the customer has none". The same workload may be running on Snowflake or Databricks.' },
    prompt: `TASK  For accounts in segment "analytics footprint, no AI workload in production", list
  white space: product families with zero trailing-4-quarter consumption where peer
  accounts (same industry, same size band) have production usage.
FOR EACH  account, product family, evidence of absence (the query), peer evidence (a count,
  never names), and whether the absence could be a data gap (usage billed via a reseller).
RANK BY  number of peers in production, not by your estimate of deal size.
UNKNOWN  State plainly that zero consumption with us says nothing about other clouds.` },
  { n: 3, id: 'wf-matching', title: { zh: '3 · Partner 配對', en: '3 · Partner matching' },
    body: {
      zh: '- **問題**：呢個 account、呢個用例、呢個市場，應該帶邊間 partner 入去？\n- **data**：partner 喺同行業同市場嘅 go-live、pilot → production conversion rate （連分母）、當地 bench、competency、同客戶有冇現成 MSA、有冇其他 partner 已經登記。\n- **好嘅輸出**：最多三間，每間有分數、一個可能失敗嘅原因，同埋邊間被排除同點解。\n- **點驗證**：打俾 partner manager 問：呢間 partner 而家真係有人？\n- **失敗模式**：揀咗往績最好但 bench 係 0 嘅 partner；或者推薦全球有 competency 但當地冇團隊嘅 GSI。',
      en: '- **Question**: for this account, this use case and this market, which partner do we bring in?\n- **Data**: the partner\'s go-lives in the same industry and market, pilot → production rate with its denominator, local bench, competency, an existing MSA with the customer, any other partner already registered.\n- **Good output**: at most three partners, each with scores, one reason it could fail, and who was excluded and why.\n- **Validate**: call the partner manager and ask whether this partner really has people free now.\n- **Failure mode**: picking the partner with the best record and zero bench, or a GSI that holds the competency globally and has no local team.' },
    prompt: `TASK  Recommend up to three partners for [account], [use case], [market].
SCORE ON  (a) go-lives in the same industry and market, trailing 6 quarters, (b) pilot ->
  production rate with n, (c) bench in that market today, (d) relevant competency,
  (e) an existing master agreement with the customer, if recorded, (f) conflicts: another
  partner already registered on this account.
RETURN  The three with their scores, the one reason each could fail, and who was excluded
  and why. If the top-scoring partner has bench 0 or fewer than 5 go-lives, say so in
  the first line.` },
  { n: 4, id: 'wf-pipeline', title: { zh: '4 · Pipeline 分析', en: '4 · Pipeline analysis' },
    body: {
      zh: '- **問題**：Pipeline 變咗，係邊度變、係真定假？\n- **data**：opportunity 級別嘅金額、來源（sourced／influenced）、階段歷史、變更紀錄。\n- **好嘅輸出**：一個「加得返」嘅分解：每一行加埋等於總變化；有同冇計大 deal 各一個數。\n- **點驗證**：頭五單大 deal 逐單問負責人；睇變更紀錄有冇定義改動。\n- **失敗模式**：sourced 同 influenced 相加重複計；90 日冇郁過嘅機會照計；將 pipeline 直接換算成 consumption 預測。',
      en: '- **Question**: pipeline moved. Where did it move, and is it real?\n- **Data**: opportunity-level amount, origin (sourced or influenced), stage history, the change log.\n- **Good output**: a decomposition that adds up, each line summing to the total change, with the figure shown both with and without mega-deals.\n- **Validate**: ask the owner of each of the top five deals; read the change log for definition changes.\n- **Failure mode**: sourced and influenced added and double-counted; opportunities untouched for 90 days still counted; pipeline converted straight into a consumption forecast.' },
    prompt: `TASK  Explain the change in pipeline for [market group] between [period A] and [period B].
DECOMPOSE  the change into: sourced vs influenced; by market; by partner; new vs existing
  opportunities; top 5 opportunities by amount. Each breakdown must sum to the total.
CHECK  change_log for definition changes in either period. Report pipeline with and
  without any opportunity above US$10M. Report the share untouched for 90+ days.
DO NOT  convert pipeline into a consumption forecast.` },
  { n: 5, id: 'wf-pitch', title: { zh: '5 · 度身訂造嘅 partner pitch', en: '5 · Customer-specific partner pitches' },
    body: {
      zh: '- **問題**：點樣幫 partner 準備一份只講呢個客嘅 pitch，而唔係通用 deck？\n- **data**：客戶自己嘅足跡同公開講法、partner 自己嘅公開案例同 scorecard、已批核嘅產品 message。\n- **好嘅輸出**：兩頁紙，用客戶自己嘅語言講問題；每句都有來源；冇來源嘅標 `[UNSOURCED]`。\n- **點驗證**：逐句對來源；俾另一個人睇有冇其他 partner 或客戶嘅資料。\n- **失敗模式**：最嚴重嗰個：將 A partner 嘅 pipeline 或 pricing 寫入 B partner 嘅文件；其次係 agent 作出客戶冇講過嘅「痛點」。',
      en: '- **Question**: how do we help a partner prepare a pitch about this customer only, not a generic deck?\n- **Data**: the customer\'s own footprint and public statements, the partner\'s own public references and scorecard, approved product messaging.\n- **Good output**: two pages that state the problem in the customer\'s words, every sentence sourced, anything unsourced marked `[UNSOURCED]`.\n- **Validate**: check each sentence against its source; have a second person look for any other partner\'s or customer\'s data.\n- **Failure mode**: the most serious one is partner A\'s pipeline or pricing appearing in partner B\'s document; next, the agent inventing a "pain point" the customer never stated.' },
    prompt: `TASK  Draft a two-page joint pitch for [partner] to take to [customer].
USE ONLY  (a) this customer's own footprint and the public statements I attach, (b) this
  partner's own published references and its own scorecard rows, (c) approved product
  messaging.
FORBIDDEN  any other partner's pipeline, pricing, funding or performance; any other
  customer's name unless it is a published reference with a URL.
STRUCTURE  the customer's problem in their words -> why now -> what this partner has
  delivered (with source) -> the first 90 days -> what we do not know yet.
MARK  every sentence not backed by an attached source with [UNSOURCED].` },
  { n: 6, id: 'wf-funnel', title: { zh: '6 · funnel 診斷', en: '6 · Sales funnel diagnosis' },
    body: {
      zh: '- **問題**：由合資格機會到 production，邊一級漏得最多？係全區定係某一格？\n- **data**：階段歷史、workload milestone、行業、市場、partner 類型同年資。\n- **好嘅輸出**：一個「階段 × 拆法」嘅最大差距，並且講明喺其他拆法入面企唔企得住。\n- **點驗證**：用 cohort 口徑再計一次；每格分母要 ≥ 20；搵兩位 partner manager 問卡喺邊。\n- **失敗模式**：單季 traffic 比率當趨勢；組合效應（新 partner 多嘅市場睇落差）；一個延期 go-live 當成崩潰。',
      en: '- **Question**: from qualified opportunity to production, which stage leaks most, and is that region-wide or one cell?\n- **Data**: stage history, workload milestones, industry, market, partner type and tenure.\n- **Good output**: the single stage × split with the largest gap, with a statement of whether it holds inside every other split.\n- **Validate**: recompute as a cohort; require n ≥ 20 in every cell; ask two partner managers where deals actually stall.\n- **Failure mode**: a single-quarter flow ratio read as a trend; a mix effect (a market with many new partners looks bad); one slipped go-live read as a collapse.' },
    prompt: `TASK  Find the weakest stage of qualified -> workshop -> pilot -> production for [scope],
  trailing 6 quarters.
METHOD  Compute each stage rate two ways: as a cohort (follow opportunities that entered
  the stage in quarter q) and as a same-period flow. Show both.
SPLIT  each rate by industry, market, partner type and partner tenure (< 4 quarters /
  longer). Report a split only if every cell has n >= 20; otherwise "insufficient data".
RETURN  the stage x split with the largest gap, whether the gap holds inside every other
  split, and the quarters in which it does not.` },
  { n: 7, id: 'wf-exec', title: { zh: '7 · 高層匯報', en: '7 · Executive reporting' },
    body: {
      zh: '- **問題**：VP 今個月要知乜、要決定乜？\n- **data**：scorecard、變更紀錄、上月承諾過嘅行動。\n- **好嘅輸出**：一頁：要決定乜 → 建議 → 三個數 → 風險 → 下一步；有一個變差咗嘅數。\n- **點驗證**：每個數撳得入去見到 query；同 finance 嘅 consumption 對一次。\n- **失敗模式**：Agent 寫到好順但全部係形容詞；只揀好消息；冇比較期嘅數字。',
      en: '- **Question**: what does the VP need to know and decide this month?\n- **Data**: the scorecard, the change log, the actions promised last month.\n- **Good output**: one page: decision asked → recommendation → three numbers → risk → next step, including one number that got worse.\n- **Validate**: every number links to its query; reconcile consumption with finance once.\n- **Failure mode**: fluent prose made of adjectives; good news only; numbers with no comparison period.' },
    prompt: `TASK  Draft the monthly APAC partner readout for the VP. One page.
FORMAT  decision asked -> recommendation -> three numbers -> risk -> next step.
NUMBERS  each with its definition, window, comparison period and a link to its query.
INCLUDE  one number that got worse, and every change_log entry that affects a number shown.
EXCLUDE  adjectives ("strong", "robust"), any number without a comparison, any chart
  with two y-axes.
END  with what you could not verify.` },
  { n: 8, id: 'wf-strategy', title: { zh: '8 · region 策略', en: '8 · Regional strategy' },
    body: {
      zh: '- **問題**：下一筆 partner 產能投資放邊個市場？\n- **data**：sourced pipeline 趨勢、按行業嘅 conversion rate、每 US$1M sourced pipeline 對應嘅認證人數同 bench、partner 集中度；外部事實（監管、cloud region）只用你附上嘅文件。\n- **好嘅輸出**：兩邊各自嘅理據、決定勝負嗰個假設、同一季內可以驗證嘅最平測試。\n- **點驗證**：外部事實逐條對來源日期；監管嘢搵 legal 或當地團隊睇。\n- **失敗模式**：Agent 用 training 記憶講監管同 region（好易過期）；將相關當因果。',
      en: '- **Question**: which market gets the next investment in partner capacity?\n- **Data**: sourced pipeline trend, conversion by industry, certified headcount and bench per US$1M of sourced pipeline, partner concentration; external facts (regulation, cloud regions) only from documents you attach.\n- **Good output**: the case for each market, the one assumption that decides between them, and the cheapest test of it within a quarter.\n- **Validate**: check each external fact against the date of its source; have legal or the local team read anything regulatory.\n- **Failure mode**: the agent recites regulation and region availability from training memory, which goes stale quickly; correlation read as cause.' },
    prompt: `TASK  Compare [market A] and [market B] as the place for the next partner-capacity
  investment.
EVIDENCE  from the scorecard: sourced pipeline trend, pilot -> production by industry,
  certified headcount and bench per US$1M of sourced pipeline, partner concentration
  (share of go-lives from the top partner).
EXTERNAL FACTS  (regulation, cloud-region availability) only from the documents I attach;
  cite the page. If none is attached, write "no external source provided".
RETURN  the case for each market, the assumption that decides between them, and the
  cheapest test that would check that assumption within one quarter.` },
  { n: 9, id: 'wf-performance', title: { zh: '9 · Partner 績效管理', en: '9 · Partner performance management' },
    body: {
      zh: '- **問題**：每季同 partner 檢討（QBR）應該講乜？邊個變化值得提？\n- **data**：呢間 partner 自己嘅 scorecard：過去四季對最近一季，連分母；同佢有關嘅變更紀錄。\n- **好嘅輸出**：並排嘅數字、超出正常波動嘅變化、partner manager 應該問嘅三條問題。\n- **點驗證**：開會前同 partner manager 行一次；任何「跌」先查分母同備註。\n- **失敗模式**：Agent 直接建議「cut」或者降級。呢類決定唔可逆，唔應該由 agent 建議，更加唔應該由一季嘅數字決定。',
      en: '- **Question**: what belongs in the quarterly business review with a partner, and which changes deserve a mention?\n- **Data**: that partner\'s own scorecard, trailing four quarters against the latest one, with denominators; change-log entries that concern it.\n- **Good output**: figures side by side, changes that exceed normal variation, and three questions for the partner manager to ask.\n- **Validate**: walk it through with the partner manager before the meeting; for any "drop", check the denominator and the notes first.\n- **Failure mode**: the agent recommends cutting or down-tiering. That decision is irreversible; it should not come from an agent, still less from one quarter of data.' },
    prompt: `TASK  Prepare the quarterly business review pack for [partner].
SHOW  trailing-4-quarter and latest-quarter values side by side for: sourced pipeline,
  workshop -> pilot, pilot -> production (with n), cost per go-live, bench, response time,
  CSAT (with n).
FLAG  a change only if it exceeds this partner's own quarter-to-quarter variation over
  the last 6 quarters. Quote every change_log entry for this partner.
DO NOT  recommend cutting, pausing or re-tiering. List the three questions the partner
  manager should ask, and which number each answer would change.` },
];

const workflowBlocks: Block[] = WORKFLOWS.map((w) => ({
  t: 'details', summary: w.title, blocks: [
    { t: 'p', body: w.body },
    { t: 'code', lang: 'text', code: w.prompt, caption: { zh: '貼喺 prompt contract 後面用。方括號係你要填嘅嘢。表名係虛構嘅。[!illus]', en: 'Paste after the prompt contract. Square brackets are yours to fill in. Table names are invented. [!illus]' } },
  ],
}));

export const chapter: Chapter = {
  id: 'ai-native/playbook',
  title: { zh: 'AI 原生工作方法', en: 'The AI-native operating playbook' },
  summary: {
    zh: 'JD 講嘅「用 governed scorecard 同 AI agent 做 whitespace 分層、度身訂造 partner pitch、診斷 funnel bottleneck」日常係點做：metric 樹、九個工作流程連可以直接用嘅 prompt、行動前嘅五個檢查，同埋點樣將一堆 telemetry 變成俾 VP 嘅一頁決策備忘。',
    en: 'What the JD line about using governed scorecards and AI agents to segment whitespace, tailor partner pitches and diagnose funnel bottlenecks looks like day to day: the metric tree, nine workflows with prompts you can use, five checks before acting, and how to turn telemetry into a one-page decision memo for a VP.',
  },
  minutes: 25,
  outcomes: [
    { zh: '講得出「governed scorecard」五個要素，同點解冇 governance 嘅試算表會令 AI agent 自信地答錯', en: 'Name the five properties of a governed scorecard and explain why ungoverned spreadsheets make an AI agent confidently wrong' },
    { zh: '畫得出由 consumption 到 partner 產能嘅 metric 樹，分得清領先同滯後 metric', en: 'Draw the metric tree from consumption down to partner capacity and tell leading from lagging indicators' },
    { zh: '為九個工作流程各寫一個要求來源、SQL、事實同推斷分開、講明信心嘅 prompt', en: 'Write a prompt for each of nine workflows that demands sources and SQL, separates fact from inference and states confidence' },
    { zh: '照 AI 建議行動之前做五個檢查，並按可逆性決定行動大細', en: 'Run five checks before acting on an AI recommendation and size the action by its reversibility' },
    { zh: '將 region telemetry 寫成「要決定乜 → 建議 → 三個數 → 風險 → 下一步」', en: 'Turn regional telemetry into decision asked → recommendation → three numbers → risk → next step' },
  ],
  blocks: [
    { t: 'p', body: {
      zh: '你已經識砌 agent，所以呢章唔教 prompt engineering。面試官想聽嘅係另一樣嘢：一個管 APAC partner 生意嘅人，每日點樣用 data 同 agent 做決定，同埋**幾時唔信 agent**。答得好嘅人會講具體嘅 metric、具體嘅檢查同一次佢冇照 agent 建議做嘅經過。',
      en: 'You already build agents, so this chapter does not teach prompt engineering. An interviewer wants something else: how a person running the APAC partner business uses data and agents to decide things every day, and **when that person does not trust the agent**. A strong answer names specific metrics, specific checks and one occasion when you did not do what the agent recommended.' } },
    { t: 'callout', kind: 'assume', title: { zh: '呢章嘅界線', en: 'The limits of this chapter' }, body: {
      zh: 'Google 內部嘅工具、data、scorecard 同 sales 流程都冇公開。以下全部係**一套建議嘅工作方法**，用虛構 data 示範；表名、負責人、門檻都係我揀嘅例子 [!illus]。面試時用「我會點做」嘅語氣講，唔好講成「Google 係咁做」。公開而且有來源嘅只有產品功能同 partner 計劃嘅結構，會標 [!fact]。',
      en: 'Google\'s internal tools, data, scorecards and sales processes are not public. Everything below is **a proposed way of working**, demonstrated on fictional data; table names, owners and thresholds are examples I chose [!illus]. In an interview, say "here is how I would run it", never "this is how Google does it". Only product capabilities and the published shape of the partner programme are documented, and those carry [!fact].' } },

    { t: 'h', id: 'governed-scorecard-section', text: { zh: '「Governed scorecard」究竟係乜', en: 'What "governed scorecard" actually means' } },
    { t: 'concept', c: {
      id: 'governed-scorecard', en: 'Governed scorecard', title: { zh: '受 governance 嘅 scorecard', en: 'Governed scorecard' },
      oneLine: { zh: '每個 metric 都得**一個定義、一個負責人、一張來源表、一個更新頻率、一條 lineage**。人同 agent 都由同一度讀數。', en: 'Every metric has **one definition, one owner, one source table, one refresh cadence and one lineage**. People and agents read from the same place.' },
      plain: {
        zh: 'Scorecard 本身只係一張計分表。「Governed」講嘅係表後面嗰五樣嘢：\n\n- **定義**：例如「influenced pipeline」寫明咩情況先算。\n- **負責人**：定義有爭議時邊個話事。\n- **來源表**：數字由邊 張 table 計出嚟，唔係邊個嘅試算表。\n- **更新頻率**：每日、每週，定係月結後先鎖定。\n- **Lineage（data lineage）**：由原始系統到呢個數，中間經過邊啲 transformation。\n\n再加一樣好多人漏咗嘅：**變更紀錄**，即係定義幾時改過、邊單大 deal 扭曲咗數字。',
        en: 'A scorecard is just a table of scores. "Governed" is about five things behind it:\n\n- **Definition**: for example, exactly when an opportunity counts as influenced pipeline.\n- **Owner**: who decides when the definition is disputed.\n- **Source table**: which table the number is computed from, not whose spreadsheet.\n- **Refresh cadence**: daily, weekly, or locked after month-end close.\n- **Lineage**: the transformations between the source system and this number.\n\nPlus one that is often forgotten: a **change log**, recording when a definition changed and which large deal distorts a figure.' },
      analogy: {
        zh: '好似上市公司嘅財務 report。「收入」唔係 CFO 個人覺得係幾多，而係有會計準則（定義）、有簽署人（負責人）、由總賬出（來源）、每季結算（頻率）、核數師追得返每一筆（lineage），準則改咗要喺附註講（變更紀錄）。**比喻唔啱嘅地方**：財報有法律同核數師逼住；內部 scorecard 冇，所以要有人主動去管，否則三個月就走樣。',
        en: 'Think of a listed company\'s financial statements. "Revenue" is not what the CFO feels it is: there is an accounting standard (definition), a signatory (owner), the general ledger (source), a quarterly close (cadence), an auditor who can trace every entry (lineage), and a note when the standard changes (change log). **Where the analogy breaks**: statutory accounts are enforced by law and auditors. An internal scorecard is not, so someone has to govern it deliberately or it drifts within a quarter.' },
      bridge: {
        zh: '你砌 RAG app 嗰陣已經知道：model 答得準唔準，主要睇你餵俾佢嘅 context。data agent 一樣。你叫佢「計 ASEAN pipeline」，如果 warehouse 入面有三 張 table、三個「pipeline」定義，佢會揀一個、寫一句好順嘅 SQL、好有信心咁答你。呢個唔係 hallucination，係**你俾咗三個真相佢揀**。Governed scorecard 等於幫 agent 做咗 grounding：定義就係 system prompt 入面嘅 schema。',
        en: 'From building RAG apps you already know that answer quality depends mostly on the context you supply. A data agent is the same. Ask it for "ASEAN pipeline" when the warehouse holds three tables and three definitions of pipeline, and it picks one, writes fluent SQL and answers with confidence. That is not hallucination; **you gave it three truths to choose from**. A governed scorecard is grounding for the agent: the definitions play the role a schema plays in a system prompt.' },
      flow: {
        title: { zh: '由原始系統到 agent 嘅答案', en: 'From source systems to the agent\'s answer' },
        cols: [
          { label: { zh: '來源系統', en: 'Source systems' }, nodes: [
            { id: 'crm', label: 'CRM', sub: { zh: '機會、階段', en: 'opportunities' }, kind: 'source', note: { zh: '機會、階段、partner 角色。最多人手輸入，所以最多過期同唔一致嘅資料。', en: 'Opportunities, stages, partner roles. The most manual entry, hence the most stale and inconsistent data.' } },
            { id: 'bill', label: 'Billing', sub: { zh: '實際 usage', en: 'actual usage' }, kind: 'source', note: { zh: 'Consumption 嘅唯一真相。月結之後先算定。', en: 'The single truth for consumption. Final only after month-end close.' } },
            { id: 'prm', label: { zh: 'Partner 系統', en: 'Partner systems' }, sub: { zh: '登記、funding、認證', en: 'registration, funding' }, kind: 'source', note: { zh: 'Deal registration、funding 申請、認證紀錄、產能問卷。', en: 'Deal registrations, funding requests, certification records, capacity surveys.' } },
          ] },
          { label: { zh: '受 governance 嘅表', en: 'Governed tables' }, nodes: [
            { id: 'mart', label: 'Partner mart', sub: 'BigQuery', kind: 'store', note: { zh: '清洗同對齊之後嘅 fact table：一個 partner × 市場 × 行業 × 季度一行。row-level security 喺呢層做，決定邊個睇到邊間 partner。[!illus]', en: 'Cleaned, conformed fact tables: one row per partner × market × industry × quarter. Row-level security is enforced here and decides who sees which partner. [!illus]' } },
            { id: 'log', label: { zh: '變更紀錄', en: 'Change log' }, kind: 'gov', note: { zh: '定義改動、大 deal、延期。人手維護，但係全套嘢入面最值錢嘅一 張 table。', en: 'Definition changes, mega-deals, slips. Maintained by hand, and the most valuable table in the whole set.' } },
          ] },
          { label: { zh: '定義層', en: 'Definition layer' }, nodes: [
            { id: 'sem', label: { zh: 'Semantic layer', en: 'Semantic layer' }, sub: { zh: 'Metric 定義', en: 'metric definitions' }, kind: 'gov', note: { zh: '「pilot → production conversion rate」點計，寫一次，所有 dashboard 同 agent 都用同一條。喺 Google Cloud 可以係 LookML，或者 BigQuery data agent 入面嘅 verified query 同 glossary term。[!fact]', en: 'How "pilot → production conversion" is computed, written once and used by every dashboard and agent. On Google Cloud this can be LookML, or the verified queries and glossary terms of a BigQuery data agent. [!fact]' } },
            { id: 'cat', label: 'Knowledge Catalog', sub: { zh: '負責人、lineage', en: 'owners, lineage' }, kind: 'gov', note: { zh: '前稱 Dataplex Universal Catalog。記低每 張 table 同每個 metric 嘅負責人、business glossary 同 lineage（去到 column 級）。[!fact]', en: 'Formerly Dataplex Universal Catalog. Records the owner of each table and metric, the business glossary, and lineage down to column level. [!fact]' } },
          ] },
          { label: { zh: '使用', en: 'Consumption' }, nodes: [
            { id: 'sc', label: 'Scorecard', sub: { zh: '人睇', en: 'for people' }, kind: 'analytics', note: { zh: '俾人睇嘅 dashboard。下一章有一個模擬版。', en: 'The dashboard people read. The next chapter has a simulated one.' } },
            { id: 'agent', label: { zh: '分析 agent', en: 'Analysis agent' }, sub: { zh: '同一套定義', en: 'same definitions' }, kind: 'ai', note: { zh: 'Agent 經定義層出 SQL，唔係自己估邊 張 table。permission 跟返問問題嗰個人。', en: 'The agent generates SQL through the definition layer instead of guessing at tables, and inherits the permissions of the person asking.' } },
          ] },
          { label: { zh: '決定', en: 'Decision' }, nodes: [
            { id: 'you', label: { zh: '你嘅判斷', en: 'Your judgement' }, sub: { zh: '五個檢查', en: 'five checks' }, kind: 'app', note: { zh: 'Agent 俾建議，你做五個檢查，然後決定做、細做，定唔做。', en: 'The agent recommends; you run five checks and decide to act, act small, or not act.' } },
          ] },
        ],
        edges: [
          { from: 'crm', to: 'mart', animated: true }, { from: 'bill', to: 'mart', animated: true }, { from: 'prm', to: 'mart', animated: true },
          { from: 'mart', to: 'sem' }, { from: 'mart', to: 'cat', dashed: true }, { from: 'log', to: 'sem', dashed: true },
          { from: 'sem', to: 'sc' }, { from: 'sem', to: 'agent' }, { from: 'cat', to: 'agent', dashed: true },
          { from: 'sc', to: 'you' }, { from: 'agent', to: 'you' },
        ],
        caption: { zh: '撳節點睇每一層做乜。呢個係通用嘅企業做法，唔係任何公司嘅內部 architecture。[!illus]', en: 'Click a node for what each layer does. This is a generic enterprise pattern, not any company\'s internal architecture. [!illus]' },
      },
      example: {
        zh: '下一章嘅模擬 data 有一個真實會發生嘅情況：印尼 CRM 喺 26Q2 改咗「influenced」嘅標記規則，一間 GSI 嘅 influenced pipeline 由 US$26.8M 變成 US$112M。冇變更紀錄嘅話，agent 同人都會報「ASEAN pipeline 升 40%」。有變更紀錄，同一個 agent 會先講「呢兩段時間用緊唔同定義」。[!illus]',
        en: 'The simulated data in the next chapter contains something that happens in real life: the Indonesia CRM changed its "influenced" tagging rule in 26Q2, and one GSI\'s influenced pipeline went from US$26.8M to US$112M. Without a change log, both the agent and the humans report "ASEAN pipeline up 40%". With one, the same agent first says "these two periods use different definitions". [!illus]' },
      why: {
        zh: '冇 governance 嘅時候，會議時間用嚟拗「邊個數啱」。有 governance，會議先可以講「點做」。加埋 agent 之後差距更大：agent 將搵數嘅成本降到接近零，所以錯嘅數會以同樣嘅速度同自信擴散。',
        en: 'Without governance, meeting time goes on arguing about whose number is right. With it, the meeting can be about what to do. Agents widen the gap: they cut the cost of producing a number to nearly zero, so wrong numbers spread at the same speed and with the same confidence.' },
      relates: [
        { label: { zh: 'Semantic layer 同 catalog（Module 1）', en: 'Semantic layer and catalog (Module 1)' }, href: '/gcp/foundations/governance/', note: { zh: '呢度就係嗰啲概念嘅實際用途：定義層令人同 agent 讀到同一個數。', en: 'This is where those ideas earn their keep: the definition layer makes people and agents read the same number.' } },
        { label: 'Knowledge Catalog', note: { zh: '前稱 Dataplex Universal Catalog。提供 business glossary、lineage 同俾 agent 用嘅 context。Google 自己嘅 benchmark 話用佢 grounding 嘅 agent 準確度高近四倍；呢個係 vendor 自己嘅數，引用時要講明。[!fact]', en: 'Formerly Dataplex Universal Catalog. Supplies the business glossary, lineage and context for agents. Google\'s own benchmark claims agents grounded in it are nearly four times more accurate; it is a vendor figure and should be quoted as one. [!fact]' } },
        { label: { zh: 'BigQuery data agent', en: 'BigQuery data agents' }, note: { zh: '一個 data agent = knowledge sources（最多 100 個表／view）+ instructions + verified queries + glossary terms，可以發佈去 Data Studio（前稱 Looker Studio）同 Gemini Enterprise（前稱 Agentspace）。[!fact]', en: 'A data agent = knowledge sources (up to 100 tables or views) + instructions + verified queries + glossary terms, publishable to Data Studio (formerly Looker Studio) and Gemini Enterprise (formerly Agentspace). [!fact]' } },
        { label: { zh: 'ROI 同 delivery 紀律（Module 9）', en: 'Investment ROI and delivery rigor (Module 9)' }, href: '/gcp/roi/funnel/', note: { zh: 'Funnel 同 funding 嘅機制喺嗰度教；呢章教點樣用 data 管佢。', en: 'The funnel and funding mechanics are taught there; this chapter is about managing them with data.' } },
      ],
      misconceptions: [
        { wrong: { zh: '「有 dashboard 就即係 governed。」', en: '"If there is a dashboard, it is governed."' }, right: { zh: 'Dashboard 只係顯示層。同一個 metric 喺兩個 dashboard 有兩個數，就係冇 governance。要睇嘅係後面有冇定義、負責人同變更紀錄。', en: 'A dashboard is only the display layer. If one metric shows two values on two dashboards, it is ungoverned. What matters is the definition, the owner and the change log behind it.' } },
        { wrong: { zh: '「Model 夠叻就唔使理定義。」', en: '"A capable enough model makes definitions unnecessary."' }, right: { zh: '再叻嘅 model 都估唔到你公司「influenced」點計，亦都唔會知上季改過規則。佢只會揀一個講得通嘅解釋，然後好有信心咁答。', en: 'No model can guess how your company counts "influenced" or know that the rule changed last quarter. It picks a plausible reading and answers with confidence.' } },
        { wrong: { zh: '「governance 係 data team 嘅事。」', en: '"Governance is the data team\'s job."' }, right: { zh: '定義係業務決定。「一個機會有兩間 partner，pipeline 計俾邊個」只有 partner 主管答得到。data team 負責將答案寫入系統。', en: 'A definition is a business decision. "One opportunity, two partners: whose pipeline is it?" can only be answered by the partner leader. The data team encodes the answer.' } },
      ],
      levels: {
        l100: { zh: '每個數字都有一個定義同一個負責人，所以開會唔使拗數，AI 亦唔會自己作定義。', en: 'Every number has one definition and one owner, so meetings stop arguing about data and the AI does not invent its own definitions.' },
        l200: { zh: '機制：原始系統 → 受 governance 嘅 fact table → semantic layer（metric 定義）→ scorecard 同 agent 共用。trade-off：定義統一咗就冇咁靈活，新 metric 要行流程；好處係人同 agent 嘅答案對得上。Agent 經 semantic layer 出 query（例如 Looker 嘅 Conversational Analytics 係經 LookML 解析問題，join 同 permission 都由 model 嚟 [!fact]），唔係直接對住 raw table 寫 SQL。', en: 'Mechanism: source systems → governed fact tables → a semantic layer of metric definitions → shared by the scorecard and the agent. Trade-off: one definition is less flexible and new metrics need a process; in return, human and agent answers reconcile. The agent queries through the semantic layer (Conversational Analytics in Looker resolves questions through LookML, so joins and permissions come from the model [!fact]) instead of writing SQL against raw tables.' },
        l300: { zh: '會出事嘅位：（1）grain 唔一致，例如認證人數係 partner × 市場，pipeline 係 opportunity 級，join 錯就重複計；（2）慢變維度，partner 改咗 tier 或者 account 轉咗負責人，歷史數字跟新定跟舊；（3）未鎖定嘅期間，當月 consumption 未月結；（4） permission，agent 要跟問問題嗰個人嘅 row-level access，否則會將 A partner 嘅數寫入俾 B partner 嘅文件；（5）定義改動冇版本，舊季度靜靜雞俾人重算。BigQuery data agent 嘅 knowledge sources 上限係 100 個 [!fact]，所以要揀受 governance 嘅 mart，唔好將成個 warehouse 掉入去。', en: 'Where it breaks: (1) inconsistent grain, e.g. certified headcount at partner × market and pipeline at opportunity level, which double-counts on a careless join; (2) slowly changing dimensions: when a partner changes tier or an account changes owner, does history follow the new value or the old; (3) open periods, where the current month\'s consumption is not closed; (4) permissions: the agent must inherit the asker\'s row-level access or it will put partner A\'s numbers into a document for partner B; (5) unversioned definition changes that silently restate old quarters. A BigQuery data agent takes at most 100 knowledge sources [!fact], so point it at the governed mart, not the whole warehouse.' },
      },
      money: {
        google: { zh: '定義層同 catalog 本身有 consumption（BigQuery、Knowledge Catalog、Looker），但更大嘅係佢令 agent 用例可以上 production，帶動 Gemini 同 BigQuery usage。', en: 'The definition layer and catalog generate consumption themselves (BigQuery, Knowledge Catalog, Looker); the larger effect is that they let agent use cases reach production, which drives Gemini and BigQuery usage.' },
        partner: { zh: '呢個係 SI 好典型嘅服務：metric 定義 workshop、semantic layer 建置、catalog 同 lineage 落地、data agent 設定同評測。賣嘅係「你嘅 agent 答案同 finance 對得上」。[!conv]', en: 'Classic SI work: metric-definition workshops, building the semantic layer, rolling out catalog and lineage, configuring and evaluating data agents. The offer is "your agent\'s answers reconcile with finance". [!conv]' },
      },
      say: 'Before I let an agent near partner data, I want every metric on the scorecard to have one definition, an owner, a source table and a change log. Otherwise the agent just picks one of three versions of pipeline and tells me about it very confidently.',
      check: {
        q: { zh: '你叫 agent 計上季「ASEAN partner pipeline」，佢答 US$473M，仲附咗 SQL。你最應該先問乜？', en: 'You ask an agent for last quarter\'s "ASEAN partner pipeline". It answers US$473M and attaches the SQL. What should you ask first?' },
        options: [
          { zh: '佢用邊個 model？', en: 'Which model did it use?' },
          { zh: '呢個「pipeline」係邊個定義：sourced、influenced 定兩樣加埋？定義喺呢段時間有冇改過？', en: 'Which definition of pipeline is this: sourced, influenced, or both added together, and did the definition change during the window?' },
          { zh: '可唔可以畫成圖？', en: 'Can it be shown as a chart?' },
          { zh: '條 SQL 行得快唔快？', en: 'Does the SQL run fast?' },
        ],
        answer: 1,
        explain: { zh: '有 SQL 唔代表啱：SQL 只證明佢真係計咗某樣嘢。Sourced 同 influenced 相加會重複計，而且 influenced 嘅標記規則最常改。先確認定義同時間窗，之後先睇數字。', en: 'SQL attached does not make it right; it only proves the agent computed something. Adding sourced and influenced double-counts, and the influenced tagging rule is the one most often changed. Confirm the definition and the window before reading the number.' },
      },
    } },
    { t: 'callout', kind: 'fact', title: { zh: '公開有嘅工具（企業可以點砌）', en: 'What exists publicly (how an enterprise could build this)' }, body: {
      zh: '- **Knowledge Catalog**（前稱 Dataplex Universal Catalog）：business glossary、column 級 lineage、俾 agent 用嘅 context；可以讀 dbt、LookML 等嘅 metric 定義。\n- **BigQuery conversational analytics**：2026 年 6 月 GA；data agent 可以發佈去 Data Studio 同 Gemini Enterprise，亦可以經 Conversational Analytics API 叫。\n- **Looker Conversational Analytics**：問題經 LookML 解析。\n- **Gemini Enterprise connectors**：接 BigQuery、Salesforce 等，並同步文件級 permission。\n- **BigQuery row-level 同 column-level security**：決定邊個睇到邊間 partner 嘅行。\n- **俾 partner 用嘅工具**：Google 公開提過 Partner Network Hub、Earnings Hub、Partner Agent 同 Partner Finder。\n\n呢啲係任何企業都買得到嘅產品。Google 自己嘅 partner 團隊內部用乜，冇公開。',
      en: '- **Knowledge Catalog** (formerly Dataplex Universal Catalog): business glossary, column-level lineage, context for agents; it can read metric definitions from dbt, LookML and others.\n- **BigQuery conversational analytics**: GA in June 2026; data agents can be published to Data Studio and Gemini Enterprise and called through the Conversational Analytics API.\n- **Looker Conversational Analytics**: questions resolve through LookML.\n- **Gemini Enterprise connectors**: connect BigQuery, Salesforce and others, with document-level permission sync.\n- **BigQuery row-level and column-level security**: decides who sees which partner\'s rows.\n- **Partner-facing tooling**: Google has publicly named Partner Network Hub, Earnings Hub, Partner Agent and Partner Finder.\n\nThese are products any enterprise can buy. What Google\'s own partner teams use internally is not public.' } },

    { t: 'h', id: 'metric-tree', text: { zh: 'Partner 主管嘅 metric 樹', en: 'The partner leader\'s metric tree' } },
    { t: 'p', body: {
      zh: '你最終要交代嘅係 **consumption**，但佢係[[lagging-indicator|滯後 metric]]：今季嘅數反映嘅係幾季前嘅決定。管理要靠下面嘅[[leading-indicator|領先 metric]]。由結果行落去：consumption → production workload → funnel conversion → pipeline（sourced／influenced）→ ROI → partner 產能 → partner 健康。愈落愈早知，但亦愈唔確定。',
      en: 'What you ultimately answer for is **consumption**, but it is a [[lagging-indicator]]: this quarter\'s number reflects decisions made several quarters ago. You manage with the [[leading-indicator|leading indicators]] underneath. Walking down from the outcome: consumption → production workloads → funnel conversion → pipeline (sourced and influenced) → investment return → partner capacity → partner health. The further down, the earlier you know, and the less certain it is.' } },
    { t: 'widget', id: 'ai-native/metric-tree', caption: {
      zh: '負責人同表名係建議同虛構嘅 [!illus]。Competency 由 capacity 同 capability 兩部分組成係公開資料 [!fact]；tier 門檻（例如 Diamond 要 200 張認證）只係傳媒報道，權威數字喺 partner portal 入面 [!assume]。「funding 投入」對應嘅公開機制係 Deal Acceleration Funds（funding assessment、workshop 同 POC）同 Partner Services Funds（funding partner delivery 嘅服務）[!fact]；百分比、上限同批核準則冇公開。',
      en: 'Owners and table names are proposed and invented [!illus]. That a competency has a capacity part and a capability part is public [!fact]; tier thresholds (such as 200 certifications for Diamond) are press-reported only, and the authoritative figures sit inside the partner portal [!assume]. The public mechanisms behind "funded investment" are Deal Acceleration Funds (assessments, workshops and proofs of concept) and Partner Services Funds (partner-delivered services) [!fact]; percentages, caps and approval criteria are not published.' } },
    { t: 'concept', c: {
      id: 'sourced-vs-influenced', en: 'Sourced vs influenced pipeline', title: { zh: 'Sourced 對 influenced pipeline', en: 'Sourced vs influenced pipeline' },
      oneLine: { zh: '**Sourced** = partner 搵返嚟。**Influenced** = partner 有份幫手。兩個數要分開報，加埋就會出事。', en: '**Sourced** = the partner found it. **Influenced** = the partner helped. Report them apart; adding them is where trouble starts.' },
      plain: {
        zh: '同一個 opportunity，partner 嘅貢獻可以好唔同。[[sourced-pipeline]] 係 partner 自己發掘、登記（deal registration）嘅機會。[[influenced-pipeline]] 係 Google 或者第二間 partner 搵到，呢間 partner 有實質幫手，例如做咗 workshop、寫咗 architecture。兩者嘅 credit 同獎勵通常唔同。確實規則每間公司唔同，Google 嘅冇公開 [!conv]。',
        en: 'A partner\'s contribution to one opportunity can vary a lot. [[sourced-pipeline]] is an opportunity the partner originated and registered. [[influenced-pipeline]] is one that Google or another partner found and this partner materially helped, by running a workshop or writing the architecture. Credit and incentives usually differ. Exact rules vary by company, and Google\'s are not public [!conv].' },
      analogy: {
        zh: '好似地產代理：**sourced** 係你帶客嚟簽約；**influenced** 係你同個客講過兩句，最後佢經第二個代理買。兩樣都有價值，但老闆唔會將兩個數加埋話「我哋今個月做咗咁多生意」。**比喻唔啱嘅地方**：地產一單只有一個代理收佣；企業 deal 可以有三間 partner 都合理地「influenced」，所以同一筆金額會出現三次。',
        en: 'Think of estate agents: **sourced** is the buyer you brought who signed; **influenced** is the buyer you spoke to who then bought through someone else. Both have value, but no owner adds the two and calls it this month\'s business. **Where the analogy breaks**: a property sale pays one agent. An enterprise deal can legitimately be influenced by three partners, so one amount appears three times.' },
      bridge: {
        zh: '你做過 marketing attribution 就識：first-touch 對 multi-touch。Sourced 似 first-touch，好清楚但低估協作；influenced 似 multi-touch，更全面但每個渠道都話係自己功勞，加埋一定大過 100%。',
        en: 'If you have done marketing attribution you know this as first-touch against multi-touch. Sourced is like first-touch: clean, and it under-credits collaboration. Influenced is like multi-touch: fuller, with every channel claiming the win, so the parts sum to more than 100%.' },
      flow: {
        cols: [
          { label: { zh: '一個 US$2M 機會', en: 'One US$2M opportunity' }, nodes: [{ id: 'o', label: { zh: '銀行 data platform', en: 'Bank data platform' }, sub: 'US$2M', kind: 'source' }] },
          { label: { zh: '邊個做咗乜', en: 'Who did what' }, nodes: [
            { id: 'a', label: 'Partner A', sub: { zh: '發掘並登記', en: 'found and registered' }, kind: 'app' },
            { id: 'b', label: 'Partner B', sub: { zh: '做咗 workshop', en: 'ran the workshop' }, kind: 'app' },
            { id: 'c', label: 'Partner C', sub: { zh: '開過一次會', en: 'one meeting' }, kind: 'neutral' },
          ] },
          { label: { zh: '點記賬', en: 'How it is booked' }, nodes: [
            { id: 's', label: 'Sourced', sub: 'A: US$2M', kind: 'analytics' },
            { id: 'i', label: 'Influenced', sub: 'B: US$2M · C: ?', kind: 'analytics', note: { zh: 'C 計唔計，就係標記規則決定。規則由「要有登記咗嘅 co-sell 角色」改成「有一次會議紀錄」，C 就入數。', en: 'Whether C counts is decided by the tagging rule. Change it from "a registered co-sell role" to "one logged meeting" and C is in.' } },
          ] },
          { label: { zh: '加總', en: 'Totals' }, nodes: [
            { id: 't1', label: { zh: '真實 pipeline', en: 'Real pipeline' }, sub: 'US$2M', kind: 'store' },
            { id: 't2', label: { zh: '逐間 partner 加', en: 'Summed by partner' }, sub: 'US$4M–6M', kind: 'gov', note: { zh: '每間 partner 嘅 scorecard 各自冇錯，但加埋就係真實數字嘅兩至三倍。Agent 做 GROUP BY partner 再 SUM 就會咁。', en: 'Each partner\'s scorecard is right by itself; summed, it is two to three times the real figure. An agent that groups by partner and sums does exactly this.' } },
          ] },
        ],
        edges: [{ from: 'o', to: 'a' }, { from: 'o', to: 'b' }, { from: 'o', to: 'c', dashed: true }, { from: 'a', to: 's' }, { from: 'b', to: 'i' }, { from: 'c', to: 'i', dashed: true }, { from: 's', to: 't1' }, { from: 's', to: 't2' }, { from: 'i', to: 't2' }],
        caption: { zh: '示意例子。[!illus]', en: 'An illustrative example. [!illus]' },
      },
      example: {
        zh: '模擬 data 入面，Brightmoor Consulting 嘅 pipeline 有八成以上係 influenced。佢最近兩季 pipeline 係全區最大（US$196M），但六季只有 20 個 go-live，每個 go-live 成本 US$391K，全區最高。[!illus]',
        en: 'In the simulated data, more than 80% of Brightmoor Consulting\'s pipeline is influenced. It has the largest pipeline in the region for the latest two quarters (US$196M), yet only 20 go-lives in six quarters and the highest cost per go-live at US$391K. [!illus]' },
      why: {
        zh: 'Partner 計劃嘅獎勵、tier 同 funding 都跟呢啲數掛鈎。公開資料顯示 Google Cloud Partner Network 嘅 tier 門檻用「partner co-sell ACV」同「co-sell-influenced opportunities」表達 [!fact]，所以定義鬆緊直接影響錢點分。',
        en: 'Partner incentives, tiers and funding all hang on these numbers. Public material shows Google Cloud Partner Network tier thresholds expressed in "partner co-sell ACV" and "co-sell-influenced opportunities" [!fact], so how tight the definition is decides where money goes.' },
      relates: [
        { label: { zh: 'Deal registration（Module 8）', en: 'Deal registration (Module 8)' }, href: '/gcp/deals/lifecycle/', note: { zh: 'Sourced 嘅證據就係登記紀錄。', en: 'The registration record is the evidence for sourced.' } },
        { label: { zh: '歸因重複計算', en: 'Attribution double counting' }, note: { zh: '見上圖：逐間 partner 加總會大過真實 pipeline。region 總數要用 opportunity dedup 之後嘅數。', en: 'As in the diagram: summing by partner exceeds real pipeline. A regional total must use opportunities de-duplicated.' } },
        { label: { zh: 'Metric 變更紀錄', en: 'Metric change log' }, note: { zh: 'Influenced 嘅標記規則改咗，一定要記低生效日期，否則趨勢線冇意義。', en: 'When the influenced tagging rule changes, record the effective date or the trend line means nothing.' } },
      ],
      misconceptions: [
        { wrong: { zh: '「Pipeline 總數升咗就係好事。」', en: '"Total pipeline is up, so things are going well."' }, right: { zh: '要睇升嘅係 sourced 定 influenced、集中喺幾多單、去到邊個階段。最可靠嘅領先訊號係入到 pilot 階段嘅 sourced pipeline。', en: 'Ask whether sourced or influenced rose, how concentrated the rise is and which stage it has reached. The most reliable leading signal is sourced pipeline that has reached pilot stage.' } },
        { wrong: { zh: '「Influenced 係虛數，唔使理。」', en: '"Influenced is a vanity number; ignore it."' }, right: { zh: 'GSI 嘅價值好多時就係 influence：佢哋坐喺客戶董事會隔籬。問題唔係個 metric，而係將佢同 sourced 混埋，同埋規則唔穩定。', en: 'Much of a GSI\'s value is influence: it sits next to the customer\'s board. The problem is not the metric but mixing it with sourced, and an unstable rule.' } },
      ],
      levels: {
        l100: { zh: 'Sourced 係 partner 帶嚟嘅生意，influenced 係 partner 幫手推嘅生意。兩個分開睇。', en: 'Sourced is business the partner brought; influenced is business the partner helped move. Look at them separately.' },
        l200: { zh: '機制：sourced 由 deal registration 證明；influenced 由 CRM 入面嘅 partner 角色標記。trade-off：只計 sourced 會令 GSI 唔願意幫手；influenced 計得鬆就人人有份。region 總數要按 opportunity dedup。', en: 'Mechanism: sourced is evidenced by deal registration; influenced by a partner-role tag in the CRM. Trade-off: counting only sourced discourages GSIs from helping; counting influenced loosely gives everyone credit. Regional totals must be de-duplicated by opportunity.' },
        l300: { zh: '失效模式：（1）一個機會多間 partner，SUM 之前冇 DISTINCT opportunity；（2）標記規則改動冇版本，歷史趨勢斷咗；（3）季尾補登記，sourced 喺最後兩個星期突然升；（4）stale stage：機會死咗但冇人關；（5）金額係首年 ACV 定係全期 TCV 冇講清。問 agent 嘅時候要逐樣寫入 prompt。', en: 'Failure modes: (1) several partners on one opportunity and a SUM without DISTINCT opportunity; (2) an unversioned tagging change that breaks the trend; (3) end-of-quarter back-registration, where sourced jumps in the last two weeks; (4) stale stages: dead opportunities nobody closed; (5) amounts that mix first-year ACV with multi-year TCV. Each belongs in the prompt when you ask an agent.' },
      },
      say: 'I always split partner pipeline into sourced and influenced and I never add them. Influenced is where a tagging change or one big deal can move the regional number by tens of millions without anything real happening.',
      check: {
        q: { zh: '一個 US$3M 機會：Partner A 登記咗（sourced），Partner B 同 C 各自被標記為 influenced。Agent 報「三間 partner 合共 US$9M pipeline」。問題喺邊？', en: 'A US$3M opportunity: partner A registered it (sourced); partners B and C are each tagged influenced. The agent reports "US$9M of pipeline across three partners". What is wrong?' },
        options: [
          { zh: '冇問題，每間都有份', en: 'Nothing; each partner contributed' },
          { zh: '應該只計 A，B 同 C 當零', en: 'Only A should count; B and C are zero' },
          { zh: '每間 partner 嘅數各自成立，但 region 總數要按 opportunity dedup，真實 pipeline 係 US$3M', en: 'Each partner\'s figure stands alone, but a regional total must be de-duplicated by opportunity: real pipeline is US$3M' },
          { zh: '應該三間平分，每間 US$1M', en: 'It should be split evenly at US$1M each' },
        ],
        answer: 2,
        explain: { zh: '每間 partner 嘅 scorecard 寫 US$3M 冇錯，因為佢哋真係有份。錯嘅係將三個數相加當成 region pipeline。平分亦唔啱：貢獻唔係平均嘅，而且冇任何規則咁講。', en: 'Each partner\'s scorecard correctly shows US$3M because each was involved. The error is summing the three and calling it regional pipeline. An even split is also wrong: contribution is not equal and no rule says so.' },
      },
    } },

    { t: 'h', id: 'prompt-contract', text: { zh: '先立規矩：prompt contract', en: 'Rules first: the prompt contract' } },
    { t: 'p', body: {
      zh: '九個工作流程用同一份「[[prompt-contract|contract]]」開頭，貼一次做 agent 嘅指示。佢做四件事：限定只用受 governance 嘅表；每個數要帶定義、時間窗同 SQL；將**事實、推斷、未知**分開；要求講信心同冇做到嘅檢查。呢個唔係令 agent 變準，而係令佢嘅錯**睇得見**。',
      en: 'All nine workflows start from the same [[prompt-contract]], pasted once as the agent\'s instructions. It does four things: restricts the agent to governed tables; makes every number carry its definition, window and SQL; keeps **facts, inferences and unknowns** apart; and demands a confidence statement and a list of checks not done. It does not make the agent accurate. It makes the agent\'s errors **visible**.' } },
    { t: 'code', lang: 'text', code: CONTRACT, caption: {
      zh: '表名係虛構嘅 [!illus]。第 8 條唔可以淨係靠 prompt：真正嘅防線係 data 層嘅 row-level security，令 agent 根本讀唔到問嘅人冇權睇嘅行 [!fact]。',
      en: 'Table names are invented [!illus]. Rule 8 cannot rest on the prompt alone: the real defence is row-level security in the data layer, so the agent cannot read rows the asker may not see [!fact].' } },
    { t: 'callout', kind: 'warn', title: { zh: '信心唔係準確度', en: 'Confidence is not accuracy' }, body: {
      zh: 'Agent 講嘅「high confidence」通常反映差距有幾大、句子寫得有幾順，唔反映樣本有幾細。下一章嘅模擬入面，兩個錯嘅建議自稱信心最高（0.89 同 0.95），因為佢哋嘅「差距」最大。所以 contract 第 6 條要佢講**最限制信心嘅一個原因**，唔係淨係俾個數。',
      en: 'An agent\'s "high confidence" usually tracks how large the gap is and how fluent the sentence is, not how small the sample is. In the next chapter\'s simulation, the two wrong recommendations state the highest confidence (0.89 and 0.95) because their "gaps" are the largest. That is why rule 6 asks for **the one reason that most limits confidence**, not just a level.' } },

    { t: 'h', id: 'nine-workflows', text: { zh: '九個工作流程', en: 'The nine workflows' } },
    { t: 'matrix', m: {
      title: { zh: '一眼睇晒：問題、data、最常見嘅失敗', en: 'At a glance: the question, the data, the usual failure' },
      cols: [{ zh: '工作流程', en: 'Workflow' }, { zh: '答緊嘅問題', en: 'The question it answers' }, { zh: '主要 data', en: 'Main data' }, { zh: '最常見嘅失敗', en: 'Most common failure' }],
      rows: [
        { head: { zh: '1 Account 分層', en: '1 Account segmentation' }, cells: [{ zh: '邊啲 account 用邊種 partner 打法？', en: 'Which accounts get which partner motion?' }, { zh: '足跡、usage 趨勢、partner 覆蓋', en: 'Footprint, usage trend, partner coverage' }, { zh: '冇規則嘅標籤', en: 'Labels with no rule behind them' }] },
        { head: { zh: '2 Whitespace', en: '2 White space' }, cells: [{ zh: '客戶仲未用乜？', en: 'What does the account not use yet?' }, { zh: '按產品範疇嘅 usage、peer 組', en: 'Usage by product family, peer groups' }, { zh: '「睇唔到」當「冇」', en: '"Cannot see" read as "has none"' }] },
        { head: { zh: '3 Partner 配對', en: '3 Partner matching' }, cells: [{ zh: '帶邊間 partner 入去？', en: 'Which partner do we bring?' }, { zh: '行業往績、bench、competency、MSA', en: 'Industry record, bench, competency, MSA' }, { zh: '往績好但冇人', en: 'Great record, nobody free' }] },
        { head: { zh: '4 Pipeline 分析', en: '4 Pipeline analysis' }, cells: [{ zh: 'Pipeline 變咗，係真定假？', en: 'Pipeline moved: is it real?' }, { zh: '機會級金額、來源、階段歷史', en: 'Opportunity amount, origin, stage history' }, { zh: '重複計、定義改動', en: 'Double counting, definition change' }] },
        { head: { zh: '5 度身 pitch', en: '5 Tailored pitch' }, cells: [{ zh: '點幫 partner 講呢個客？', en: 'How do we help the partner speak to this customer?' }, { zh: '客戶足跡、partner 公開案例', en: 'Customer footprint, partner references' }, { zh: '洩漏第二間 partner 嘅 data', en: 'Leaking another partner\'s data' }] },
        { head: { zh: '6 funnel 診斷', en: '6 Funnel diagnosis' }, cells: [{ zh: '邊一級漏得最多？', en: 'Which stage leaks most?' }, { zh: '階段歷史、milestone', en: 'Stage history, milestones' }, { zh: '細分母、組合效應', en: 'Small denominators, mix effects' }] },
        { head: { zh: '7 高層匯報', en: '7 Executive reporting' }, cells: [{ zh: 'VP 要決定乜？', en: 'What must the VP decide?' }, { zh: 'Scorecard、變更紀錄', en: 'Scorecard, change log' }, { zh: '形容詞多過數字', en: 'More adjectives than numbers' }] },
        { head: { zh: '8 region 策略', en: '8 Regional strategy' }, cells: [{ zh: '下一筆產能投資放邊？', en: 'Where does the next capacity investment go?' }, { zh: 'Scorecard + 你附上嘅外部文件', en: 'Scorecard plus external documents you attach' }, { zh: '用過期記憶講監管', en: 'Regulation recited from stale memory' }] },
        { head: { zh: '9 績效管理', en: '9 Performance management' }, cells: [{ zh: 'QBR 講乜？', en: 'What goes into the QBR?' }, { zh: '該 partner 自己嘅 scorecard', en: 'That partner\'s own scorecard' }, { zh: 'Agent 建議 cut partner', en: 'The agent recommends cutting a partner' }] },
      ],
      caption: { zh: '每個流程撳開有：問題、data、好嘅輸出、點驗證、失敗模式，同一個可以直接貼嘅 prompt。', en: 'Open each workflow below for the question, data, good output, validation, failure mode and a prompt you can paste.' },
    } },
    ...workflowBlocks,
    { t: 'callout', kind: 'tip', title: { zh: '真實例子有幾快', en: 'How fast this can be in practice' }, body: {
      zh: '澳洲零售商 Myer 喺 Google Cloud 嘅客戶案例入面講，用 BigQuery data agent 分析會員 data，30 分鐘內搵到一個 $2M 差異嘅原因，3 小時將大約 270 個品牌分層 [!fact]。呢個係客戶自己嘅零售 data，唔係 partner 管理；重點係「分析嘅速度」已經唔係 bottleneck，**驗證**先係。',
      en: 'In its Google Cloud customer story, the Australian retailer Myer says BigQuery data agents over loyalty data diagnosed a $2M variance in 30 minutes and segmented about 270 brands in 3 hours [!fact]. That is a customer\'s own retail data, not partner management; the point is that the speed of analysis is no longer the constraint. **Validation** is.' } },

    { t: 'h', id: 'validation', text: { zh: '驗證紀律：行動之前', en: 'The validation discipline: before you act' } },
    { t: 'p', body: {
      zh: 'Agent 俾你一個建議之後，你有三個選擇：照做、細步做、唔做。以下六步決定揀邊個。唔係每次都要做足，但建議愈唔可逆，就愈要做齊。',
      en: 'When an agent hands you a recommendation you have three choices: act, act small, or do not act. The six steps below decide which. You will not run all of them every time, but the less reversible the action, the more of them you need.' } },
    { t: 'steps', items: [
      { title: { zh: '1 · 核對 metric 定義同時間窗', en: '1 · Check the metric definition and the time window' }, body: { zh: '個數係乜、點計、幾時到幾時？係[[flow-ratio|traffic 比率]]定係 [[cohort-conversion|cohort]]？呢段時間入面定義有冇改過？', en: 'What is the number, how is it computed, from when to when? Is it a [[flow-ratio]] or a [[cohort-conversion|cohort]]? Did the definition change inside the window?' } },
      { title: { zh: '2 · 睇分母同樣本', en: '2 · Look at the denominator and the sample size' }, body: { zh: '百分比後面係幾多單？幾多單嘢就可以反轉結論？分母少過 20 嘅比率，當係故事唔係 data。', en: 'How many deals sit behind the percentage? How few would flip the conclusion? A rate with a [[denominator-check|denominator]] under 20 is an anecdote, not data.' } },
      { title: { zh: '3 · 搵混淆因素', en: '3 · Look for the confounder' }, body: { zh: '四個最常見：**季節**（財年尾、農曆新年、齋月）、**一單大 deal**、**重組**（account 轉咗負責人、partner 合併）、**data 輸入規則改動**。再加一個：兩組嘅成員組合一唔一樣。', en: 'The four usual [[confounder|confounders]]: **seasonality** (fiscal year-end, Lunar New Year, Ramadan), **one mega-deal**, **a re-org** (accounts change owner, partners merge), **a data-entry rule change**. And one more: whether the two groups have the same composition.' } },
      { title: { zh: '4 · 同一個 source of truth 同一個人對數', en: '4 · Reconcile against one source of truth and one human' }, body: { zh: 'Consumption 對 finance 嘅賬單數。然後打俾負責嗰個 account 或者 partner 嘅 partner manager：「呢個講法同你見到嘅啱唔啱？」佢通常 30 秒就話到你知邊度唔對路。', en: 'Reconcile consumption with finance\'s billing figure. Then call the partner manager who owns the account or partner: "does this match what you see?" They can usually tell you in thirty seconds what is off.' } },
      { title: { zh: '5 · 問：如果錯咗，代價幾大？', en: '5 · Ask what it costs if the recommendation is wrong' }, body: { zh: '唔好只問「啱嘅機會有幾大」。問「錯咗會點」：蝕咗幾多錢、得失邊個、VP 會唔會因為你個預測落咗錯決定。', en: 'Do not only ask how likely it is to be right. Ask what happens if it is wrong: how much money, whose relationship, and whether the VP makes a bad call on your forecast.' } },
      { title: { zh: '6 · 判斷可逆性 → 細步行動', en: '6 · Judge reversibility, then act small' }, body: { zh: '[[reversibility|可逆]]嘅（調一季預算、加一個 funding 條件）可以快做。唔可逆嘅（停 partner funding、向上承諾預測）要更強證據，或者先搵一個細啲、可逆嘅版本試。', en: '[[reversibility|Reversible]] actions (one quarter of budget, a condition on funding) can go fast. Irreversible ones (cutting a partner, committing a forecast upward) need stronger evidence, or a smaller reversible version first.' } },
    ] },
    { t: 'matrix', m: {
      title: { zh: '證據 × 可逆性：點決定行動大細', en: 'Evidence × reversibility: sizing the action' },
      cols: [{ zh: '證據', en: 'Evidence' }, { zh: '行動可逆、代價細', en: 'Reversible, cheap if wrong' }, { zh: '行動唔可逆或者代價大', en: 'Irreversible or costly if wrong' }],
      rows: [
        { head: { zh: '五個檢查都過', en: 'All five checks hold' }, cells: [{ zh: '**照做**。唔使再分析。', en: '**Act.** No more analysis needed.' }, { zh: '**照做**，但設檢查點同講明點樣知道自己錯咗。', en: '**Act**, with a checkpoint and a stated way of knowing you were wrong.' }] },
        { head: { zh: '一兩個有保留', en: 'One or two cautions' }, cells: [{ zh: '**細步做**：一個市場、一季、一間 partner。', en: '**Act small**: one market, one quarter, one partner.' }, { zh: '**先補證據**，或者搵一個可逆嘅版本代替。', en: '**Get the missing evidence first**, or find a reversible version of the action.' }] },
        { head: { zh: '定義、分母或者混淆因素企唔住', en: 'Definition, denominator or confounder fails' }, cells: [{ zh: '**唔好做**。叫 agent 用啱嘅口徑重算。', en: '**Do not act.** Have the agent recompute on the right basis.' }, { zh: '**唔好做**，並記低點解，下次有人再提出時有紀錄。', en: '**Do not act**, and write down why, so there is a record the next time it is raised.' }] },
      ],
      caption: { zh: '行業慣例式嘅判斷框架，唔係任何公司嘅官方流程。[!conv]', en: 'A rule-of-thumb judgement frame, not any company\'s official process. [!conv]' },
    } },
    { t: 'concept', c: {
      id: 'mix-effect-concept', en: "Mix effect and Simpson's paradox", title: { zh: '組合效應同 Simpson 悖論', en: "Mix effect and Simpson's paradox" },
      oneLine: { zh: '兩個市場嘅 conversion rate 唔同，可能只係因為**入面嘅 partner 組合唔同**，唔係市場本身有分別。', en: 'Two markets can differ in conversion only because **their partner mix differs**, not because the markets do.' },
      plain: {
        zh: '跨國家比較係 APAC 主管日日做嘅嘢，亦係最易中伏嘅地方。一個市場多咗新 partner，而新 partner 喺邊度都 conversion 得差，咁個市場嘅總數就會低，即使佢入面每一類 partner 都同其他市場一樣好。極端情況叫 [[simpsons-paradox|Simpson 悖論]]：每個分組入面 A 都好過 B，加埋之後 B 反而好過 A。',
        en: 'Comparing countries is what an APAC leader does every day, and where it is easiest to be fooled. If one market has more new partners, and new partners convert poorly everywhere, that market\'s total is lower even though each kind of partner there does as well as anywhere else. The extreme form is [[simpsons-paradox]]: A beats B inside every subgroup, yet B beats A in the total.' },
      analogy: {
        zh: '兩間醫院，A 嘅死亡率高過 B。但 A 係收重症嘅醫院。分開重症同輕症睇，A 兩樣都好過 B。**比喻唔啱嘅地方**：醫院例子入面分組好明顯；商業 data 入面你唔知應該用邊個維度拆，所以要養成習慣：行業、partner 類型、新舊、deal 大細，四樣都拆一次。',
        en: 'Two hospitals: A has the higher death rate. But A takes the severe cases. Split severe from mild and A is better at both. **Where the analogy breaks**: in the hospital story the grouping is obvious. In business data you do not know which dimension to split on, so make it a habit to split by four: industry, partner type, tenure and deal size.' },
      bridge: {
        zh: '你睇 A/B test 結果嗰陣已經識防呢樣嘢：兩組嘅 user 組合唔同（例如新 user 比例），結果就唔可以直接比。跨市場比較 partner 表現係同一個問題，只係冇人幫你做隨機分組。',
        en: 'You already guard against this when reading an A/B test: if the two arms have a different user mix, such as the share of new users, the results are not comparable. Comparing partner performance across markets is the same problem, except nobody randomised the groups for you.' },
      flow: {
        title: { zh: '同一個數，兩種讀法（最近三季，模擬 data）', en: 'One number, two readings (latest three quarters, simulated data)' },
        cols: [
          { label: { zh: '市場總數', en: 'Market total' }, nodes: [
            { id: 'vn', label: { zh: '越南 34%', en: 'Vietnam 34%' }, sub: '34 / 99', kind: 'analytics', note: { zh: 'Agent 見到嘅就係呢個數：全區最低。', en: 'This is the number the agent sees: the lowest in the region.' } },
            { id: 'sg', label: { zh: '新加坡 57%', en: 'Singapore 57%' }, sub: '67 / 118', kind: 'analytics' },
          ] },
          { label: { zh: '按 partner 新舊拆開', en: 'Split by partner tenure' }, nodes: [
            { id: 'vnn', label: { zh: '越南 · 新 25%', en: 'Vietnam · new 25%' }, sub: '17 / 68', kind: 'transform', note: { zh: '兩間 26Q1 先加入嘅 partner，做咗越南 69% 嘅 workshop。', en: 'Two partners onboarded in 26Q1 ran 69% of Vietnam\'s workshops.' } },
            { id: 'vnt', label: { zh: '越南 · 資深 55%', en: 'Vietnam · tenured 55%' }, sub: '17 / 31', kind: 'transform' },
            { id: 'sgt', label: { zh: '新加坡 · 資深 57%', en: 'Singapore · tenured 57%' }, sub: '67 / 118', kind: 'transform', note: { zh: '新加坡一間新 partner 都冇。', en: 'Singapore has no new partners at all.' } },
          ] },
          { label: { zh: '結論', en: 'Conclusion' }, nodes: [
            { id: 'c', label: { zh: '差距屬於「新舊」', en: 'The gap is tenure' }, sub: { zh: '唔係「市場」', en: 'not the market' }, kind: 'app', note: { zh: '資深 partner 55% 對 57%：兩個市場其實一樣。要改嘅係新 partner 嘅 workshop，唔係越南嘅預算。', en: 'Tenured partners: 55% against 57%. The two markets are the same. What needs changing is new partners\' workshops, not Vietnam\'s budget.' } },
          ] },
        ],
        edges: [{ from: 'vn', to: 'vnn' }, { from: 'vn', to: 'vnt' }, { from: 'sg', to: 'sgt' }, { from: 'vnt', to: 'c' }, { from: 'sgt', to: 'c' }, { from: 'vnn', to: 'c', dashed: true }],
        caption: { zh: 'Workshop → pilot conversion rate，分子／分母。數字嚟自下一章嘅模擬 data。[!illus]', en: 'Workshop → pilot conversion, numerator / denominator. Figures come from the simulated data in the next chapter. [!illus]' },
      },
      example: {
        zh: '下一章模擬建議嘅第 3 個：agent 話越南 workshop → pilot 得 34%，新加坡 57%，建議搬預算。拆開睇：越南有 69% 嘅 workshop 係兩間 26Q1 先加入嘅新 partner 做；越南嘅資深 partner 係 55%，同新加坡差唔多。差距屬於「新舊」唔屬於「市場」。[!illus]',
        en: 'Recommendation 3 in the next chapter\'s simulation: the agent says Vietnam converts 34% of workshops into pilots against Singapore\'s 57% and proposes moving budget. Split it: 69% of Vietnam\'s workshops were run by two partners onboarded in 26Q1; Vietnam\'s tenured partners convert 55%, about the same as Singapore. The gap belongs to tenure, not to the market. [!illus]' },
      why: {
        zh: '因為錯嘅歸因會令你做錯嘅事：抽走一個增長緊嘅市場嘅預算，而真正要改嘅係新 partner 嘅 workshop quality。',
        en: 'Because a wrong attribution leads to the wrong action: pulling budget from a growing market when what needed fixing was the quality of new partners\' workshops.' },
      relates: [
        { label: { zh: 'Funnel 診斷（流程 6）', en: 'Funnel diagnosis (workflow 6)' }, note: { zh: 'Prompt 入面要求「喺其他拆法入面企唔企得住」就係防呢樣嘢。', en: 'The prompt\'s demand that a gap "holds inside every other split" is the defence.' } },
        { label: { zh: '分母檢查', en: 'Denominator check' }, note: { zh: '拆得愈細，每格樣本愈少。拆完要睇返每格夠唔夠 20。', en: 'The finer the split, the smaller each cell. After splitting, check every cell still has 20.' } },
        { label: { zh: '倖存者偏差', en: 'Survivorship bias' }, note: { zh: '另一種組合問題：你見到嘅只係留低嗰啲。', en: 'A related composition problem: you only see what remained.' } },
      ],
      misconceptions: [
        { wrong: { zh: '「樣本夠大就冇問題。」', en: '"A big enough sample makes it safe."' }, right: { zh: '樣本大只解決隨機波動，解決唔到組合唔同。越南嗰個例子有 99 場 workshop，樣本唔細，結論照錯。', en: 'A large sample fixes random noise, not a difference in composition. The Vietnam example has 99 workshops, not a small sample, and the conclusion is still wrong.' } },
        { wrong: { zh: '「拆開睇一定啱過加總睇。」', en: '"The split view is always right and the total always wrong."' }, right: { zh: '唔一定。如果你要決定嘅係「成個市場值唔值得投資」，總數先係相關嘅。拆開係用嚟搵**原因**同**槓桿**。', en: 'Not always. If the decision is whether a whole market deserves investment, the total is the relevant figure. The split is for finding the **cause** and the **lever**.' } },
      ],
      levels: {
        l100: { zh: '比較兩個市場之前，先睇佢哋入面嘅 partner 係咪同一類。', en: 'Before comparing two markets, check whether the partners inside them are the same kind.' },
        l200: { zh: '機制：總體比率 = 各分組比率按分組比重加權。比重唔同，總體就唔同，即使每個分組比率一樣。做法：用同一個維度拆兩邊，逐組比；或者用同一組比重重新加權（標準化）。', en: 'Mechanism: an overall rate is the weighted average of subgroup rates. Different weights give different totals even when every subgroup rate is equal. Method: split both sides on the same dimension and compare group by group, or re-weight both to a common mix (standardisation).' },
        l300: { zh: '限制：（1）可以拆嘅維度好多，拆到某一刻每格得幾單，變成噪音；（2）揀邊個維度係判斷，要有因果理由（新 partner 未熟手係合理機制），唔好試到啱為止；（3）agent 做 GROUP BY market 好自然，除非你叫佢，否則唔會主動用 tenure 再拆；（4）真正嘅 Simpson 逆轉比較少見，但「差距縮到冇晒」嘅組合效應好常見。', en: 'Limits: (1) there are many dimensions, and past a point each cell holds a handful of deals and is noise; (2) choosing the dimension is judgement and needs a causal reason (new partners being less practised is a plausible mechanism), not a search until something fits; (3) an agent naturally groups by market and will not split again by tenure unless told to; (4) a true Simpson reversal is rare, while a mix effect that makes a gap vanish is common.' },
      },
      say: "When someone tells me Vietnam converts worse than Singapore, my first question is whether the partner mix is the same. In my experience the gap usually belongs to something inside the market, like new partners, not to the market itself.",
      check: {
        q: { zh: 'Agent 報：泰國 pilot → production 係 46%，印尼得 27%，建議減印尼嘅 pilot funding。你第一步做乜？', en: 'The agent reports pilot → production of 46% in Thailand and 27% in Indonesia and proposes cutting pilot funding in Indonesia. What is your first step?' },
        options: [
          { zh: '照做，差距好明顯', en: 'Act; the gap is obvious' },
          { zh: '叫 agent 用更大嘅 model 再計一次', en: 'Have the agent recompute with a larger model' },
          { zh: '將兩個市場按行業同 partner 拆開，睇差距係咪嚟自某一間 partner 或者 FSI 比重', en: 'Split both markets by industry and partner to see whether the gap comes from one partner or the weight of FSI' },
          { zh: '等多兩季 data', en: 'Wait two more quarters' },
        ],
        answer: 2,
        explain: { zh: '市場級差距好多時係組合問題。喺模擬 data 入面，印尼嘅數俾一間冇 bench 嘅 partner（Nusa）同一間 conversion rate 低嘅 GSI 拉低；減 funding 唔會解決任何一樣。換 model 唔會改變 data；淨係等就乜都冇學到。', en: 'A market-level gap is often composition. In the simulated data, Indonesia is dragged down by one partner with no bench (Nusa) and one low-converting GSI; cutting funding fixes neither. A bigger model does not change the data, and waiting teaches nothing.' },
      },
    } },

    { t: 'h', id: 'failure-modes', text: { zh: 'AI 用 partner data 時常見嘅六種失敗', en: 'Six ways AI goes wrong with partner data' } },
    { t: 'cards', cols: 3, items: [
      { kind: 'gov', title: { zh: 'Sourced 同 influenced 重複計', en: 'Sourced and influenced double-counted' }, body: { zh: '兩個數相加，或者一個機會逐間 partner 各計一次。**防**：prompt 規定分開報；region 總數按 opportunity dedup。', en: 'The two are added, or one opportunity is counted once per partner. **Guard**: the prompt forces separate reporting; regional totals are de-duplicated by opportunity.' } },
      { kind: 'source', title: { zh: 'CRM 階段過期', en: 'Stale CRM stages' }, body: { zh: 'Agent 當 CRM 寫嘅係事實。半年冇郁過嘅機會仍然喺 pipeline。**防**：報「90 日冇更新」嘅比例；大 deal 逐單問人。', en: 'The agent takes the CRM at its word. An opportunity untouched for six months is still pipeline. **Guard**: report the share untouched for 90 days; ask a human about each large deal.' } },
      { kind: 'analytics', title: { zh: '倖存者偏差', en: 'Survivorship bias' }, body: { zh: '只計做完嘅項目同留低嘅 partner。取消咗嘅 pilot 冇 CSAT，走咗嘅 partner 唔喺排名。**防**：問「分母包唔包中途終止嘅？」', en: 'Only finished projects and remaining partners are counted. A cancelled pilot has no CSAT; a departed partner is not in the ranking. **Guard**: ask whether the denominator includes the ones that stopped.' } },
      { kind: 'transform', title: { zh: '跨國家嘅 Simpson 悖論', en: "Simpson's paradox across countries" }, body: { zh: '市場之間嘅差距其實係 partner 組合或者行業比重。**防**：同一個維度拆兩邊再比。', en: 'A gap between markets that is really partner mix or industry weight. **Guard**: split both sides on the same dimension, then compare.' } },
      { kind: 'ai', title: { zh: '作出嚟嘅 account 事實', en: 'Hallucinated account facts' }, body: { zh: '「呢個客啱啱換咗 CIO」「佢哋用緊某某 platform」：聽落合理，但冇來源。**防**：冇附來源嘅句子標 `[UNSOURCED]`；外部事實只用你附上嘅文件。', en: '"The customer just changed CIO", "they run such-and-such a platform": plausible and unsourced. **Guard**: mark unsourced sentences `[UNSOURCED]`; take external facts only from documents you attach.' } },
      { kind: 'app', title: { zh: '將一間 partner 嘅 data 漏入另一間嘅 pitch', en: "One partner's data in another's pitch" }, body: { zh: '最嚴重：違反保密，亦即刻破壞信任。**防**：唔靠 prompt，靠 data 層嘅 row-level security 同獨立嘅人手覆核。', en: 'The most serious: a confidentiality breach that destroys trust at once. **Guard**: not the prompt, but row-level security in the data layer and an independent human review.' } },
    ] },

    { t: 'h', id: 'decision-memo', text: { zh: '由 telemetry 到俾 VP 嘅決策備忘', en: 'From telemetry to a decision memo for a VP' } },
    { t: 'p', body: {
      zh: 'JD 第 6 點講「將複雜嘅 region telemetry 提煉成清晰、可行動嘅決定」。VP 冇時間同你一齊做分析；佢要嘅係你已經做完，然後話佢知**要佢決定乜**。[[decision-memo|決策備忘]]嘅 format 得五行：',
      en: 'JD point 6 asks for "distilling complex regional telemetry into clear, action-oriented decisions". A VP has no time to do the analysis with you. They need it done, and to be told **what they are being asked to decide**. A [[decision-memo]] has five lines:' } },
    { t: 'steps', items: [
      { title: { zh: '要佢決定乜', en: 'Decision asked' }, body: { zh: '一句。批、唔批、定係二揀一。如果你冇嘢要佢決定，呢份就係「資訊更新」，應該更短。', en: 'One sentence. Approve, reject, or choose between two. If there is nothing to decide, it is an information update and should be shorter still.' } },
      { title: { zh: '你嘅建議', en: 'Recommendation' }, body: { zh: '你自己會點揀。唔好俾三個選項然後叫 VP 揀。', en: 'What you would choose. Do not offer three options and leave the VP to pick.' } },
      { title: { zh: '三個數', en: 'Three numbers' }, body: { zh: '只可以三個。每個有定義、分母同比較期。揀嗰三個要啱啱好支持你個建議；其他放附錄。', en: 'Three only. Each with its definition, denominator and comparison period, chosen because together they carry the recommendation; the rest goes in an appendix.' } },
      { title: { zh: '風險', en: 'Risk' }, body: { zh: '最可能錯嘅地方同錯咗嘅代價。包括你**冇**驗證到嘅嘢。', en: 'Where you are most likely wrong and what that would cost, including what you have **not** verified.' } },
      { title: { zh: '下一步', en: 'Next step' }, body: { zh: '邊個、做乜、幾時；同埋幾時再匯報。', en: 'Who does what by when, and when you report back.' } },
    ] },
    { t: 'code', lang: 'text', code: `BEFORE (a telemetry dump)

APAC partner update. Pipeline is up 28% to $699M with ASEAN up 40%, which is very strong.
Consumption was $188M, up 4%. We ran 436 workshops and 232 pilots. Go-lives were 83
vs 84. Pilot-to-production was 36% vs 45%. CSAT is 4.33. Indonesia pipeline grew 121%.
Vietnam workshop conversion is low. Harbourline's conversion dropped sharply. The agent
flagged several items and we are looking into a number of areas. More next month.`,
      caption: { zh: '全部數字都啱（嚟自下一章嘅模擬 data [!illus]），但 VP 睇完唔知要做乜，亦唔知邊個數係重要。「very strong」嗰個 40% 仲係誤導。', en: 'Every number is correct (from the next chapter\'s simulated data [!illus]), yet the VP cannot tell what to do or which number matters. The "very strong" 40% is actively misleading.' } },
    { t: 'code', lang: 'text', code: `AFTER (a decision memo)

DECISION ASKED   Approve moving US$600K of next quarter's FSI workshop budget into
                 production-readiness support for stalled FSI pilots. One-quarter trial.

RECOMMENDATION   Approve.

THREE NUMBERS    1. FSI pilot -> production is 30% (74 of 248) against 48% (167 of 351)
                    in other industries, six quarters, lower in all 7 markets.
                 2. 174 FSI pilots, about US$10.3M of pilot funding, have not reached
                    production.
                 3. Consumption is +4% while go-lives are flat (83 vs 84). Consumption
                    follows go-lives, so this is the constraint on next year's number.

RISK             The ASEAN "+40% pipeline" headline is 63% one partner's influenced
                 pipeline in Indonesia (a tagging-rule change plus one US$22M
                 opportunity at Qualified). I am not raising the forecast on it.
                 Not verified: cohort-basis conversion; I only have flow ratios.

NEXT STEP        By 15 Jan: partner managers pick 12 stalled FSI pilots with Harbourline
                 and Calloway. I report cohort conversion at the end of next quarter.
                 If FSI conversion is not above 35%, the budget moves back.`,
      caption: { zh: '同一份 data。US$600K 大約係最近兩季 FSI workshop funding （US$2.92M）嘅兩成；金額同日期係示意。[!illus]', en: 'The same data. US$600K is about a fifth of FSI workshop funding in the latest two quarters (US$2.92M); the amount and dates are illustrative. [!illus]' } },
    { t: 'say', audience: { zh: '面試：「你點樣用 AI 管理 partner 生意？」', en: 'Interview: "How do you use AI to run a partner business?"' },
      en: "I use agents for speed and I keep the judgement. Every week an agent drafts the segmentation, the pipeline decomposition and the funnel view from governed tables, and I make it show the SQL, the denominator and the change log. Before I act on anything I check the definition, the sample, the confounder, one human who owns the account, and what it costs if I'm wrong. Two examples: an agent told me ASEAN pipeline was up forty percent, and most of that turned out to be a tagging change in one country. Another time it told me to cut a partner whose conversion had halved, and it was one bank go-live slipping a quarter. So I act fast on the reversible things and slowly on the ones I can't undo.",
      zh: '我用 agent 攞速度，判斷留返俾自己。每個星期 agent 由受 governance 嘅表起草分層、pipeline 分解同 funnel 視圖，我要佢附 SQL、分母同變更紀錄。行動之前我會核對定義、樣本、混淆因素、問一個負責嗰個 account 嘅人，同埋計錯咗嘅代價。兩個例子：agent 話 ASEAN pipeline 升四成，結果大部分係一個國家改咗標記規則；另一次佢叫我 cut 一間 conversion rate 跌咗一半嘅 partner，其實係一間銀行嘅 go-live 遲咗一季。所以可逆嘅嘢我做得快，唔可逆嘅我做得慢。' },

    { t: 'quiz', id: 'quiz:ai-native/playbook', title: { zh: '小測：AI 原生工作方法', en: 'Quiz: the AI-native playbook' }, questions: [
      { q: { zh: '你個團隊有三個試算表各自計「partner pipeline」，數字都唔同。你接駁咗一個 agent 上去。最可能發生乜？', en: 'Your team has three spreadsheets that each compute "partner pipeline" differently. You connect an agent to them. What most likely happens?' },
        options: [{ zh: 'Agent 會指出三個數唔一致並拒絕回答', en: 'The agent points out the inconsistency and declines to answer' }, { zh: 'Agent 揀其中一個，好有信心咁答，而且每次可能揀唔同', en: 'The agent picks one, answers confidently, and may pick a different one next time' }, { zh: 'Agent 自動計出正確嘅定義', en: 'The agent works out the correct definition by itself' }, { zh: 'Agent 會將三個數平均', en: 'The agent averages the three' }],
        answer: 1, explain: { zh: '冇定義層，agent 冇辦法知邊個先係「啱」。佢會揀一個講得通嘅，寫好順嘅 SQL，然後答你。呢個就係點解要先有 governed scorecard，之後先接 agent。', en: 'With no definition layer the agent cannot know which is "right". It picks a plausible one, writes fluent SQL and answers. That is why the governed scorecard comes before the agent.' } },
      { q: { zh: 'Consumption 今季平咗。metric 樹入面，邊個 metric 最可能喺兩季之前已經預警？', en: 'Consumption is flat this quarter. Which metric in the tree most likely warned you two quarters ago?' },
        options: [{ zh: '今季嘅 CSAT', en: 'This quarter\'s CSAT' }, { zh: '今季嘅 influenced pipeline', en: 'This quarter\'s influenced pipeline' }, { zh: '兩季前嘅 pilot → production conversion rate 同 go-live 數', en: 'Pilot → production conversion and go-lives two quarters ago' }, { zh: 'Partner 嘅 tier', en: 'The partner\'s tier' }],
        answer: 2, explain: { zh: 'Consumption 跟 go-live 行，滯後一至兩季。今季嘅 pipeline 講嘅係將來，唔係今季嘅 consumption；tier 係結構性 metric，郁得好慢。', en: 'Consumption follows go-lives with a lag of one to two quarters. This quarter\'s pipeline speaks to the future, not to this quarter\'s consumption; tier is structural and barely moves.' } },
      { q: { zh: '你叫 agent 幫 Partner B 寫一份俾某銀行嘅 pitch。草稿入面有一句：「另一間 partner 喺同一個客嘅報價係 US$1.2M」。最根本嘅修正係乜？', en: 'You ask an agent to draft a pitch for partner B to a bank. The draft contains: "another partner quoted this customer US$1.2M". What is the fundamental fix?' },
        options: [{ zh: '喺 prompt 加一句「唔好提其他 partner」', en: 'Add "do not mention other partners" to the prompt' }, { zh: '刪咗嗰句就算', en: 'Delete the sentence and move on' }, { zh: '喺 data 層用 row-level security，令 agent 以 Partner B 嘅視角根本讀唔到其他 partner 嘅行，再加人手覆核', en: 'Enforce row-level security in the data layer so that, acting for partner B, the agent cannot read other partners\' rows at all, plus a human review' }, { zh: '換一個更 security 嘅 model', en: 'Switch to a safer model' }],
        answer: 2, explain: { zh: 'Prompt 係 request，唔係控制。只要 agent 讀到嗰啲行，就有機會寫出嚟。真正嘅防線係 permission：讀唔到就漏唔到。刪一句只係處理咗今次。', en: 'A prompt is a request, not a control. If the agent can read those rows it can write them. The real defence is permission: what cannot be read cannot leak. Deleting one sentence fixes only this instance.' } },
      { q: { zh: 'Agent 話某 partner 嘅 pilot → production 由 60% 跌到 30%，建議停 funding。分母係 12 個 pilot。按「證據 × 可逆性」，你點做？', en: 'An agent says a partner\'s pilot → production fell from 60% to 30% and proposes cutting funding. The denominator is 12 pilots. By evidence × reversibility, what do you do?' },
        options: [{ zh: '照做：跌咗一半', en: 'Act: it has halved' }, { zh: '唔做：分母細、行動唔可逆。先查有冇延期 go-live 同問 partner manager', en: 'Do not act: small denominator and an irreversible action. First check for slipped go-lives and ask the partner manager' }, { zh: '細步做：停一半 funding', en: 'Act small: cut half the funding' }, { zh: '等 agent 嘅信心升到 0.95', en: 'Wait until the agent\'s confidence reaches 0.95' }],
        answer: 1, explain: { zh: '12 個 pilot 入面四個 go-live 遲一季就解釋晒個跌幅。停 funding 會破壞關係，唔可逆。「停一半」聽落穩陣，但一樣係向 partner 發出錯嘅訊號。Agent 嘅信心唔反映樣本大細。', en: 'Four go-lives slipping a quarter out of 12 pilots explains the whole drop. Cutting funding damages the relationship and cannot be undone. "Cut half" sounds prudent and still sends the partner the wrong signal. The agent\'s confidence says nothing about sample size.' } },
      { q: { zh: '邊一個係最好嘅 decision memo 開頭？', en: 'Which is the best opening for a decision memo?' },
        options: [{ zh: '「本季 APAC partner 生意表現強勁，多項 metric 錄得增長。」', en: '"APAC partner business was strong this quarter with growth across several metrics."' }, { zh: '「以下係本季 scorecard 嘅 14 個 metric。」', en: '"Below are the 14 scorecard metrics for the quarter."' }, { zh: '「請批准將 US$600K FSI workshop 預算轉做 production-readiness 支援，試一季。」', en: '"Please approve moving US$600K of FSI workshop budget into production-readiness support for one quarter."' }, { zh: '「Agent 標記咗五個值得留意嘅範疇。」', en: '"The agent flagged five areas worth attention."' }],
        answer: 2, explain: { zh: '第一行就要講要佢決定乜。其餘三個都係叫 VP 自己做分析。', en: 'The first line states the decision asked. The other three leave the VP to do the analysis.' } },
      { q: { zh: 'Whitespace 分析顯示某銀行「冇 AI workload」。喺搵 partner 入去之前，最重要要確認乜？', en: 'A white-space analysis shows a bank has "no AI workload". Before bringing a partner in, what matters most to confirm?' },
        options: [{ zh: '呢個「冇」係咪只係我哋睇唔到：經 reseller 出單，或者喺第二朵雲跑緊', en: 'Whether "none" only means we cannot see it: billed through a reseller, or running on another cloud' }, { zh: '銀行嘅市值', en: 'The bank\'s market capitalisation' }, { zh: 'Agent 用咗邊個 embedding model', en: 'Which embedding model the agent used' }, { zh: '我哋有幾多間 partner 有 AI competency', en: 'How many partners hold an AI competency' }],
        answer: 0, explain: { zh: '我哋嘅 consumption data 只睇到我哋 platform 上面嘅 usage。零 usage 可能係 data 缺口，亦可能係客戶喺 competitor platform 已經做緊。兩種情況嘅打法完全唔同。', en: 'Our consumption data shows only usage on our platform. Zero may be a data gap, or the customer may already be doing it on a competitor. The two call for entirely different motions.' } },
      { q: { zh: '點解 prompt contract 要 agent 將 FACTS、INFERENCES、UNKNOWN 分開？', en: 'Why does the prompt contract make the agent separate FACTS, INFERENCES and UNKNOWN?' },
        options: [{ zh: '令輸出長啲', en: 'To make the output longer' }, { zh: '因為 model 咁樣會準啲', en: 'Because it makes the model more accurate' }, { zh: '令你一眼分得出邊句有 query 支持、邊句係佢嘅解讀，知道應該驗證邊度', en: 'So you can see at a glance which sentences rest on a query and which are its interpretation, and know where to verify' }, { zh: '因為 VP 鍾意有標題', en: 'Because VPs like headings' }],
        answer: 2, explain: { zh: 'Contract 唔會令 agent 更準；佢令錯誤**睇得見**。數字通常啱，出事嘅多數係「所以…」嗰句推斷。分開之後你就知要驗邊一部分。', en: 'The contract does not make the agent more accurate; it makes errors **visible**. The numbers are usually right; what fails is the "therefore" sentence. Separated, you know which part to verify.' } },
    ] },

    { t: 'sources', items: [SRC.kc, SRC.bqca, SRC.lookerca, SRC.caapi, SRC.geconn, SRC.bqgov, SRC.gcpn, SRC.crn, SRC.funds, SRC.agentic, SRC.myer] },
  ],
};
