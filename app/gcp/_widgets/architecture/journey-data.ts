import type { Kind } from '@/lib/gcp/types';
import type { B } from './types';
import { z } from './types';

/* One fictional card payment followed hop by hop. Every id, amount, time and
   score is illustrative. Arithmetic used in the text:
   18,400 HKD ÷ 7.80 = 2,358.97 USD · 18,400 ÷ 620 = 29.7x the merchant's usual
   ticket · 212,300 + 18,400 = 230,700 HKD flagged volume. */

export type Owner = 'app' | 'data' | 'risk' | 'partner';
export const OWNER_NAME: Record<Owner, B> = {
  app: z('應用團隊', 'App team'), data: z('數據工程', 'Data engineering'), risk: z('風險同合規', 'Risk & compliance'), partner: z('實施 partner', 'Implementation partner'),
};

export interface JNode { id: string; label: string; sub: B; kind: Kind; col: number; row: 0 | 1 }
export const JNODES: JNode[] = [
  { id: 'api', label: 'Checkout API', sub: z('Cloud Run 服務', 'Cloud Run service'), kind: 'source', col: 0, row: 0 },
  { id: 'db', label: 'Spanner', sub: z('ACID 提交', 'ACID commit'), kind: 'source', col: 1, row: 0 },
  { id: 'cdc', label: 'Change stream', sub: z('CDC：事件送出', 'CDC: event out'), kind: 'ingest', col: 2, row: 0 },
  { id: 'enrich', label: 'Pub/Sub + Dataflow', sub: z('串流增強', 'Stream enrichment'), kind: 'ingest', col: 3, row: 0 },
  { id: 'raw', label: 'BigQuery raw', sub: z('原始落地（只加不改）', 'Raw landing (append-only)'), kind: 'store', col: 4, row: 0 },
  { id: 'fact', label: 'Dataform', sub: z('→ mart.fct_payments', '→ mart.fct_payments'), kind: 'transform', col: 5, row: 0 },
  { id: 'human', label: 'Risk officer', sub: z('批准或者否決', 'Approves or rejects'), kind: 'app', col: 0, row: 1 },
  { id: 'agent', label: 'Investigation agent', sub: z('ADK + Agent Runtime', 'ADK + Agent Runtime'), kind: 'ai', col: 1, row: 1 },
  { id: 'score', label: 'Bigtable + model', sub: z('特徵查詢 → 評分', 'Feature lookup → score'), kind: 'ai', col: 3, row: 1 },
  { id: 'alert', label: 'Alert', sub: z('Pub/Sub → 個案隊列', 'Pub/Sub → case queue'), kind: 'app', col: 4, row: 1 },
  { id: 'dash', label: 'Looker', sub: z('管理層 dashboard', 'Executive dashboard'), kind: 'analytics', col: 5, row: 1 },
];
export const JEDGES: [string, string][] = [
  ['api', 'db'], ['db', 'cdc'], ['cdc', 'enrich'], ['enrich', 'raw'], ['raw', 'fact'],
  ['enrich', 'score'], ['score', 'alert'], ['fact', 'dash'], ['alert', 'dash'], ['alert', 'agent'], ['agent', 'human'], ['human', 'api'],
];

export interface Rec { name: string; shape: 'json' | 'row'; fields: [k: string, v: string, isNew?: boolean][] }
export interface JStep {
  nodes: string[];
  edges: [string, string][];
  title: B;
  product: B;
  /** elapsed time since the request, for the log-scale timeline */
  tMs: number;
  tplus: B;
  budget: B;
  what: B;
  why: B;
  recs: Rec[];
  changed: B;
  wrong: B;
  owner: Owner;
  ownerNote: B;
}

export const TXN = {
  id: 'pay_7Q2K9F', amount: 'HKD 18,400.00', merchant: 'Lucky Star Electronics (m_4471)',
  method: z('Visa ••4242 · 網上交易（card-not-present）', 'Visa ••4242 · online (card-not-present)'),
  company: z('Meridian Pay（虛構支付公司）', 'Meridian Pay (fictional payment company)'),
};

export const STEPS: JStep[] = [
  {
    nodes: ['api'], edges: [], tMs: 1, owner: 'app',
    title: z('Checkout API 收到付款請求', 'The checkout API receives the payment request'),
    product: z('Cloud Run 上面嘅支付服務', 'Payment service on Cloud Run'),
    tplus: z('T+0 ms', 'T+0 ms'),
    budget: z('成條同步路徑（請求 → 提交 → 回覆）預算 300 ms（p99）；API 自己用約 20 ms。顧客喺度等緊。', 'The whole synchronous path (request → commit → response) has a 300 ms p99 budget; the API itself uses about 20 ms. The shopper is waiting.'),
    what: z('商戶嘅結帳頁發出一個 HTTPS 請求。呢一刻佢只係一個 JSON，未有付款編號，亦未有狀態。', 'The merchant\'s checkout page sends an HTTPS request. At this moment it is only JSON: no payment id and no status yet.'),
    why: z('無狀態嘅服務，可以自動加減 instance。真正嘅卡號唔會嚟到呢度：前端已經將佢換成 token，令呢個服務留喺 PCI 範圍以外。', 'A stateless service that scales instances automatically. The real card number never arrives here: the front end has already swapped it for a token, keeping this service out of PCI scope.'),
    recs: [{ name: 'POST /v1/payments', shape: 'json', fields: [
      ['idempotency_key', '"ord-88213-try1"'], ['merchant_id', '"m_4471"'], ['amount', '1840000'], ['currency', '"HKD"'],
      ['method', '{ "type": "card", "token": "tok_c91e…" }'], ['device_id', '"d_5fa0…"'], ['ip_country', '"VN"'],
    ] }],
    changed: z('起點：一個未經驗證嘅請求。金額用最細貨幣單位（仙）做整數，避免浮點誤差。', 'The starting point: an unvalidated request. The amount is an integer in minor units (cents) to avoid floating-point error.'),
    wrong: z('- Client 逾時再試 → 同一筆錢收兩次。解法係 idempotency key：同一條 key 只會成功一次。\n- 請求入面夾住真卡號 → 成個服務跌入 PCI 範圍。', '- The client times out and retries → the same charge twice. The fix is the idempotency key: one key succeeds only once.\n- A real card number in the request → the whole service falls into PCI scope.'),
    ownerNote: z('應用團隊負責 API 合約同 idempotency。', 'The app team owns the API contract and idempotency.'),
  },
  {
    nodes: ['db'], edges: [['api', 'db']], tMs: 12, owner: 'app',
    title: z('營運數據庫提交（ACID）', 'Operational database commit (ACID)'),
    product: z('Spanner', 'Spanner'),
    tplus: z('T+12 ms', 'T+12 ms'),
    budget: z('提交預算 10–20 ms。單區 Spanner 嘅提交係個位數毫秒；multi-region 會高啲，因為要等跨 region 嘅 quorum。', 'Commit budget 10–20 ms. A regional Spanner commit takes single-digit milliseconds; multi-region is higher because it waits for a cross-region quorum.'),
    what: z('一個交易（transaction）入面寫三行：一行付款、兩行複式分錄。三行一齊成功，或者一齊失敗。呢一刻之後，筆錢先算「存在」。', 'One transaction writes three rows: one payment and two double-entry postings. All three succeed or none do. Only after this moment does the money "exist".'),
    why: z('揀 Spanner 嘅理由：三個 zone 同步複製（zone 壞咗零 RPO）、唔停機加 node、寫入可以橫向擴展。老實講：好多支付公司用 PostgreSQL 都行得好好（Airwallex 公開講過用 Cloud SQL）；一部 primary 頂得住就唔一定要 Spanner。', 'Why Spanner: synchronous replication across three zones (zero RPO if a zone fails), adding nodes with no downtime, and horizontally scalable writes. Honestly: many payment companies run well on PostgreSQL (Airwallex has spoken publicly about Cloud SQL); if one primary carries the load, Spanner is not mandatory.'),
    recs: [
      { name: 'payments (1 row)', shape: 'row', fields: [['payment_id', 'pay_7Q2K9F', true], ['merchant_id', 'm_4471'], ['amount_minor', '1840000'], ['currency', 'HKD'], ['status', 'AUTHORISED', true], ['card_token', 'tok_c91e…'], ['created_at', '06:03:07.412Z', true]] },
      { name: 'ledger_entries (2 rows)', shape: 'row', fields: [['entry_id', 'le_…01 / le_…02', true], ['payment_id', 'pay_7Q2K9F'], ['account', 'card_receivable / merchant_payable', true], ['direction', 'DEBIT / CREDIT', true], ['amount_minor', '1840000']] },
    ],
    changed: z('由一個 JSON 變成兩張表入面有類型、有主鍵嘅行；多咗系統產生嘅 `payment_id`、`status` 同提交時間。`ip_country` 同 `device_id` 冇入帳本：帳本只記錢。', 'One JSON object became typed rows with primary keys in two tables, gaining a system-generated `payment_id`, a `status` and a commit timestamp. `ip_country` and `device_id` did not enter the ledger: a ledger records money only.'),
    wrong: z('- 主鍵用順序遞增嘅數字 → 所有寫入打落同一個 split（hotspot）。\n- Idempotency 檢查同寫入唔喺同一個交易 → 併發重試之下仍然會重複。\n- 喺呢個庫上面行報表查詢 → 拖慢付款。', '- A monotonically increasing primary key → every write lands on the same split (a hotspot).\n- The idempotency check and the write are not in one transaction → concurrent retries still duplicate.\n- Running reporting queries on this database → payments slow down.'),
    ownerNote: z('應用團隊擁有 schema 同交易邊界；key 設計通常搵 partner 做一次評審。', 'The app team owns the schema and transaction boundaries; a partner often reviews the key design once.'),
  },
  {
    nodes: ['cdc'], edges: [['db', 'cdc']], tMs: 400, owner: 'data',
    title: z('CDC：將「已提交」變成一個事件', 'CDC: turning "committed" into an event'),
    product: z('Spanner change stream（下游：Datastream 同 Dataflow）', 'Spanner change stream (consumers: Datastream and Dataflow)'),
    tplus: z('T+約 0.4 秒', 'T+ about 0.4 s'),
    budget: z('提交之後 1 秒內送出。由呢度開始已經唔係同步路徑：顧客早就收到「付款成功」。', 'Out within 1 second of commit. From here on nothing is synchronous: the shopper already has "payment successful".'),
    what: z('數據庫將每次已提交嘅變更記落 change stream。下游讀呢條 stream，唔使掂付款表本身。', 'The database records every committed change in a change stream. Consumers read that stream and never touch the payments table itself.'),
    why: z('點解唔叫應用程式自己發事件？因為「寫數據庫」同「發訊息」係兩個動作：第一個成功、第二個失敗，兩邊就唔一致。CDC 由提交紀錄產生事件，所以有提交就一定有事件。（Datastream 支援 Spanner 做來源有文件；change stream 嘅細節今次冇逐項查證。）', 'Why not have the app publish the event itself? Because writing the database and publishing a message are two actions: if the first succeeds and the second fails, the systems disagree. CDC derives the event from the commit record, so every commit has an event. (Datastream listing Spanner as a source is documented; change stream details were not verified item by item here.)'),
    recs: [{ name: 'change record', shape: 'json', fields: [
      ['table', '"payments"', true], ['mod_type', '"INSERT"', true], ['commit_ts', '"2026-12-12T06:03:07.412Z"', true],
      ['keys', '{ "payment_id": "pay_7Q2K9F" }'], ['new_values', '{ "status": "AUTHORISED", "amount_minor": 1840000, … }'],
    ] }],
    changed: z('而家佢係「關於一行嘅事件」：多咗操作類型（INSERT／UPDATE／DELETE）同提交時間。之後呢筆付款每次改狀態，都會再有一個事件。', 'It is now an event about a row: it gains an operation type (INSERT, UPDATE or DELETE) and a commit timestamp. Every later status change to this payment produces another event.'),
    wrong: z('- 事件會重複送達（at-least-once）→ 下游一定要識去重。\n- 應用團隊加咗一個欄位 → 新欄位即刻流落下游，冇人知。\n- 下游停咗耐過保留期 → 變更永久遺失，要重新 backfill。', '- Events are delivered more than once (at-least-once) → every consumer must deduplicate.\n- The app team adds a column → it flows downstream at once and nobody is told.\n- A consumer is down longer than the retention window → changes are lost for good and a backfill is needed.'),
    ownerNote: z('數據工程負責 stream；但 schema 係應用團隊嘅。兩邊之間要有一份數據合約（data contract）。', 'Data engineering owns the stream, but the schema belongs to the app team. The two need a data contract between them.'),
  },
  {
    nodes: ['enrich'], edges: [['cdc', 'enrich']], tMs: 1200, owner: 'data',
    title: z('串流增強：加上下文同滾動特徵', 'Stream enrichment: context and rolling features'),
    product: z('Pub/Sub + Dataflow', 'Pub/Sub + Dataflow'),
    tplus: z('T+約 1.2 秒', 'T+ about 1.2 s'),
    budget: z('由提交到增強完成 ≤ 2 秒。Pub/Sub 本身典型約 100 ms；大部分時間用喺 window 同查參考數據。', 'Commit to enriched event in ≤ 2 seconds. Pub/Sub itself is typically about 100 ms; most of the time goes on windows and reference lookups.'),
    what: z('Dataflow 將事件同商戶資料、卡 BIN 資料、匯率 join 埋，再計「呢個商戶過去 10 分鐘」嘅滾動統計。', 'Dataflow joins the event with merchant data, card BIN data and FX rates, then computes rolling statistics for "this merchant in the last 10 minutes".'),
    why: z('「過去 10 分鐘」呢類 window 一定要喺串流入面計。如果只係要原樣搬入 BigQuery，用 Pub/Sub BigQuery subscription 就夠，唔使寫 Dataflow：有 join 同 window 先值得用。', 'Windows such as "the last 10 minutes" must be computed in the stream. If the event only needed to land in BigQuery unchanged, a Pub/Sub BigQuery subscription would do with no Dataflow: joins and windows are what justify it.'),
    recs: [{ name: 'enriched event', shape: 'json', fields: [
      ['event_id', '"pay_7Q2K9F:06:03:07.412"', true], ['payment_id', '"pay_7Q2K9F"'], ['amount_hkd', '18400.00'], ['amount_usd', '2358.97', true],
      ['merchant', '{ "mcc": 5732, "age_days": 19, "avg_ticket_30d_hkd": 620 }', true], ['card', '{ "bin_country": "GB", "first_seen": true }', true],
      ['ip_country', '"VN"'], ['merchant_txn_10m', '14', true], ['event_time', '"06:03:07.412Z"'], ['processing_time', '"06:03:08.6Z"', true],
    ] }],
    changed: z('事件「闊咗」：join 咗參考數據、折算咗美元（18,400 ÷ 7.80 = 2,358.97），多咗 window 特徵同一個用嚟去重嘅 `event_id`。亦第一次分開兩個時間：事件發生時間同處理時間。', 'The event got wider: reference data joined in, a US-dollar amount (18,400 ÷ 7.80 = 2,358.97), window features, and an `event_id` used for deduplication. For the first time it carries two times: when it happened and when it was processed.'),
    wrong: z('- 遲到同亂序嘅事件 → window 計錯。要用 event time 同 watermark，唔好用處理時間。\n- 重複事件 → 10 分鐘次數被計大，製造假警報。\n- 參考數據過期（商戶尋日先改咗類別）。', '- Late and out-of-order events → windows miscount. Use event time and watermarks, not processing time.\n- Duplicate events → the 10-minute count is inflated and creates false alerts.\n- Stale reference data (the merchant changed category yesterday).'),
    ownerNote: z('數據工程負責運作；pipeline 通常由 partner 開發再交接。', 'Data engineering runs it; a partner usually builds the pipeline and hands it over.'),
  },
  {
    nodes: ['raw'], edges: [['enrich', 'raw']], tMs: 3000, owner: 'data',
    title: z('落地分析平台：原始層', 'Landing in the analytical platform: the raw layer'),
    product: z('BigQuery（Storage Write API）', 'BigQuery (Storage Write API)'),
    tplus: z('T+約 3 秒', 'T+ about 3 s'),
    budget: z('提交後 5 秒內可以用 SQL 查到。Storage Write API 每 GiB US$0.025（每月首 2 TiB 免費）。', 'Queryable by SQL within 5 seconds of commit. The Storage Write API costs US$0.025 per GiB (first 2 TiB a month free).'),
    what: z('事件以「只加不改」方式寫入 `raw.payment_events`，按事件日期分區。', 'The event is appended to `raw.payment_events`, partitioned by event date.'),
    why: z('原始層係保險：之後嘅轉換邏輯寫錯，可以由呢度重算，唔使返去煩營運數據庫。列式儲存令幾年嘅事件都平、都查得郁。', 'The raw layer is insurance: if later transformation logic is wrong, it can be recomputed from here without going back to the operational database. Columnar storage keeps years of events cheap and queryable.'),
    recs: [{ name: 'raw.payment_events (append-only)', shape: 'row', fields: [
      ['event_date', '2026-12-12', true], ['event_id', 'pay_7Q2K9F:06:03:07.412'], ['payment_id', 'pay_7Q2K9F'], ['mod_type', 'INSERT'],
      ['payload', '{ …成個增強事件 / whole enriched event… }', true], ['ingest_time', '06:03:10.1Z', true],
    ] }],
    changed: z('事件變成一張闊表入面嘅一行，成個 payload 原封不動放喺一個 JSON 欄。留意：一筆付款喺呢度會有多行（授權、請款、退款各一行），呢層唔代表「而家嘅狀態」。', 'The event becomes one row in a wide table with the whole payload kept untouched in a JSON column. Note that one payment has several rows here (one each for authorise, capture, refund); this layer does not represent the current state.'),
    wrong: z('- 用錯分區欄（寫入時間而唔係事件時間）→ 跨午夜嘅事件落錯日。\n- 原始層有未遮罩嘅個人資料 → 只可以畀 pipeline 讀，唔可以畀分析師。\n- 冇設 partition filter 要求 → 一條 query 掃晒幾年。', '- Partitioning on the wrong column (ingest time instead of event time) → events around midnight land on the wrong day.\n- The raw layer holds unmasked personal data → readable by pipelines only, never analysts.\n- No required partition filter → one query scans years.'),
    ownerNote: z('數據工程負責；成本歸屬要由第一日設好。', 'Data engineering owns it; cost attribution must be set up from day one.'),
  },
  {
    nodes: ['fact'], edges: [['raw', 'fact']], tMs: 900000, owner: 'data',
    title: z('轉換：變成有業務意義嘅事實表', 'Transformation: a fact table with business meaning'),
    product: z('Dataform → `mart.fct_payments`', 'Dataform → `mart.fct_payments`'),
    tplus: z('T+最多 15 分鐘', 'T+ up to 15 minutes'),
    budget: z('每 15 分鐘行一次增量模型。呢個係選擇唔係限制：再密就多用 slot。Dataform 本身免費，SQL 計 BigQuery compute。', 'An incremental model runs every 15 minutes. That is a choice, not a limit: running more often uses more slots. Dataform itself is free; its SQL bills as BigQuery compute.'),
    what: z('一條 SQL 模型將多行事件摺埋做「每筆付款一行」，攞最新狀態，換成乾淨類型，接上商戶同日期維度。', 'A SQL model folds many event rows into one row per payment, takes the latest status, casts clean types and links merchant and date dimensions.'),
    why: z('事實表有一個講得出嘅粒度（grain）：一行 = 一筆付款。Dashboard、模型訓練同 agent 全部讀呢張表，所以「一筆付款」嘅定義只有一個。', 'A fact table has a stated grain: one row = one payment. Dashboards, model training and agents all read this table, so there is one definition of "a payment".'),
    recs: [{ name: 'mart.fct_payments (1 row per payment)', shape: 'row', fields: [
      ['payment_id', 'pay_7Q2K9F'], ['payment_date', '2026-12-12'], ['merchant_key', '88104', true], ['card_key', 'sha256:9be1…', true],
      ['amount_hkd', '18400.00'], ['amount_usd', '2358.97'], ['status', 'AUTHORISED'], ['is_flagged', 'FALSE → TRUE', true], ['loaded_at', '06:15:02Z', true],
    ] }],
    changed: z('由「事件」變成「業務實體」：一筆付款一行，JSON 拆成有類型嘅欄，卡 token 變成雜湊後嘅 key，多咗指向維度表嘅 key。`is_flagged` 喺警報出現之後嘅下一次運行先變 TRUE。', 'From events to a business entity: one row per payment, JSON unpacked into typed columns, the card token replaced by a hashed key, and keys to dimension tables added. `is_flagged` turns TRUE on the next run after the alert appears.'),
    wrong: z('- 上游改咗欄名 → 模型失敗；更差嘅情況係冇失敗，只係靜靜雞變晒 NULL。要用 assertion 擋住。\n- 去重 key 揀錯 → 一筆付款變兩行，所有金額 double。\n- 遲到嘅狀態更新冇被增量邏輯覆蓋。', '- An upstream column is renamed → the model fails; worse, it does not fail and silently fills with NULLs. Assertions are the guard.\n- The wrong dedupe key → one payment becomes two rows and every amount doubles.\n- Late status updates fall outside the incremental window.'),
    ownerNote: z('數據工程（analytics engineering）負責；數據模型通常係 partner 最大嗰舊工作。', 'Data engineering (analytics engineering) owns it; the data model is usually the partner\'s largest piece of work.'),
  },
  {
    nodes: ['score'], edges: [['enrich', 'score']], tMs: 1500, owner: 'risk',
    title: z('即時詐騙特徵查詢同模型評分', 'Real-time fraud feature lookup and model score'),
    product: z('Bigtable（特徵）+ Gemini 平台嘅模型 endpoint（前稱 Vertex AI）', 'Bigtable (features) + a model endpoint on the Gemini platform (formerly Vertex AI)'),
    tplus: z('T+約 1.5 秒（同第 5、6 步並行，唔係之後）', 'T+ about 1.5 s (in parallel with steps 5 and 6, not after them)'),
    budget: z('特徵查詢 < 10 ms，模型 < 50 ms；由提交到有分數 ≤ 5 秒。留意呢度係授權之後嘅監察；如果要喺授權之前擋，成個查詢加評分要塞入第 2 步嘅 300 ms 同步預算。', 'Feature lookup < 10 ms, model < 50 ms; commit to score in ≤ 5 seconds. Note this is post-authorisation monitoring; to block before authorisation, the lookup and score must fit inside step 2\'s 300 ms synchronous budget.'),
    what: z('由增強事件分支出嚟：用商戶同卡做 key 喺 Bigtable 攞特徵，交畀模型，得到 0.94 分（門檻 0.80）。', 'A branch off the enriched event: features are fetched from Bigtable by merchant and card key and passed to the model, which returns 0.94 (threshold 0.80).'),
    why: z('呢條路唔經數據倉：BigQuery 答一條 query 要秒級，Bigtable 用 key 攞一行係毫秒級。訓練用倉入面嘅歷史，serving 用 Bigtable；兩邊嘅特徵定義要一樣。', 'This path bypasses the warehouse: BigQuery answers in seconds, while Bigtable fetches a row by key in milliseconds. Training uses history in the warehouse and serving uses Bigtable; the feature definitions must match.'),
    recs: [
      { name: 'Bigtable row  m#m_4471', shape: 'row', fields: [['txn_10m', '14', true], ['new_cards_10m', '13', true], ['ticket_vs_avg_30d', '29.7×', true], ['ip_vs_bin_mismatch', 'TRUE', true], ['merchant_age_days', '19']] },
      { name: 'model response', shape: 'json', fields: [['score', '0.94', true], ['threshold', '0.80', true], ['top_reasons', '["13 new cards in 10 min", "ticket 29.7× usual", "IP ≠ BIN country"]', true], ['model_version', '"fraud-v14"', true]] },
    ],
    changed: z('紀錄已經唔係「呢筆付款」：係一組描述佢周圍行為嘅數字（18,400 ÷ 620 = 平時客單價嘅 29.7 倍），再加一個判斷。', 'The record is no longer the payment: it is a set of numbers describing the behaviour around it (18,400 ÷ 620 = 29.7 times the usual ticket) plus a judgement.'),
    wrong: z('- Training–serving skew：訓練時嘅特徵計法同線上唔同，模型喺實戰靜靜雞變差。\n- 門檻太低 → 誤傷正常商戶；太高 → 漏咗真詐騙。呢個係業務決定，唔係技術參數。\n- 詐騙手法變咗，模型冇人重訓。', '- Training–serving skew: features are computed differently in training and online, and the model quietly degrades in production.\n- A threshold too low hurts good merchants; too high misses real fraud. That is a business decision, not a technical parameter.\n- Fraud patterns shift and nobody retrains the model.'),
    ownerNote: z('風險團隊擁有模型同門檻；數據工程負責特徵 pipeline 嘅運作。', 'The risk team owns the model and the threshold; data engineering runs the feature pipeline.'),
  },
  {
    nodes: ['alert'], edges: [['score', 'alert']], tMs: 2000, owner: 'risk',
    title: z('警報：自動做可逆嘅動作，其餘等人', 'Alert: automate the reversible action, wait for a person on the rest'),
    product: z('Pub/Sub topic → 個案管理系統', 'Pub/Sub topic → case management system'),
    tplus: z('T+約 2 秒', 'T+ about 2 s'),
    budget: z('分數出咗 1 秒內發出警報；人手處理嘅 SLA 係 30 分鐘。', 'Alert out within 1 second of the score; the SLA for human handling is 30 minutes.'),
    what: z('分數過門檻 → 發出一個警報，自動暫停向呢個商戶出款（可以還原），並喺風險營運嘅隊列開一個個案。', 'The score crosses the threshold → an alert is published, payouts to this merchant are paused automatically (reversible), and a case opens in the risk operations queue.'),
    why: z('分開兩類動作：暫停出款係可逆嘅，可以自動做；封鎖商戶影響人哋盤生意，一定要人批。Pub/Sub 令個案系統、通知同 dashboard 各自訂閱同一個警報。', 'Two kinds of action are kept apart: pausing payouts is reversible and can be automatic; blocking a merchant affects someone\'s business and needs human approval. Pub/Sub lets the case system, notifications and the dashboard each subscribe to the same alert.'),
    recs: [{ name: 'alert', shape: 'json', fields: [
      ['alert_id', '"al_20931"', true], ['type', '"MERCHANT_BURST"', true], ['merchant_id', '"m_4471"'], ['trigger_payment', '"pay_7Q2K9F"'],
      ['score', '0.94'], ['auto_action', '"HOLD_PAYOUT"', true], ['sla_minutes', '30', true], ['status', '"OPEN"', true],
    ] }],
    changed: z('主角由付款變成商戶：警報係關於 `m_4471` 嘅，呢筆付款只係觸發點。', 'The subject shifts from the payment to the merchant: the alert is about `m_4471`, and this payment is only the trigger.'),
    wrong: z('- 警報風暴：14 筆付款出 14 個警報。要按商戶合併。\n- 警報發咗但冇人訂閱或者處理失敗 → 要有 dead-letter topic 同監察。\n- 自動動作唔可逆（直接封商戶）→ 一個誤報就係一宗投訴。', '- An alert storm: 14 payments raise 14 alerts. Group them by merchant.\n- An alert is published but no subscriber handles it → a dead-letter topic and monitoring are needed.\n- An irreversible automatic action (blocking the merchant outright) → one false positive becomes a complaint.'),
    ownerNote: z('風險營運擁有隊列同 SLA。', 'Risk operations owns the queue and the SLA.'),
  },
  {
    nodes: ['dash'], edges: [['fact', 'dash'], ['alert', 'dash']], tMs: 960000, owner: 'data',
    title: z('管理層 dashboard 嘅數字更新', 'The executive dashboard metric updates'),
    product: z('Looker（LookML 語義層）', 'Looker (LookML semantic layer)'),
    tplus: z('T+最多 16 分鐘', 'T+ up to 16 minutes'),
    budget: z('事實表每 15 分鐘更新，dashboard 再有約 1 分鐘 cache。Dashboard 上面應該寫明「數據截至幾點」。', 'The fact table refreshes every 15 minutes and the dashboard caches for about a minute. The dashboard should state "data as of" a time.'),
    what: z('CRO 嘅「今日被標記交易額」由 HKD 212,300 變成 230,700（+18,400）。佢唔會見到呢筆付款，只會見到個數郁咗。', 'The CRO\'s "flagged volume today" moves from HKD 212,300 to 230,700 (+18,400). They never see this payment, only that the number moved.'),
    why: z('指標喺 LookML 定義一次：`flagged_volume = SUM(amount_hkd) WHERE is_flagged`。財務、風險同 agent 都用呢個定義，所以唔會出現兩個版本。Looker 每次刷新會喺 BigQuery 行一條 SQL。', 'The metric is defined once in LookML: `flagged_volume = SUM(amount_hkd) WHERE is_flagged`. Finance, risk and the agent all use that definition, so there are never two versions. Each Looker refresh runs a SQL query in BigQuery.'),
    recs: [{ name: 'dashboard tile', shape: 'row', fields: [
      ['metric', 'flagged_volume_hkd'], ['date', '2026-12-12'], ['before', '212,300'], ['this payment', '+18,400', true], ['after', '230,700', true], ['as_of', '14:16 HKT', true],
    ] }],
    changed: z('付款「消失」咗入一個總和：212,300 + 18,400 = 230,700。由一行變成一個數；要睇返佢要 drill down。', 'The payment vanished into a sum: 212,300 + 18,400 = 230,700. One row became one number; seeing it again requires a drill-down.'),
    wrong: z('- 上游改 schema 令事實表停更，但 dashboard 照樣顯示舊數，冇人發覺。\n- 兩個團隊對「被標記」有唔同定義（包唔包已解除嘅警報？）。\n- 管理層以為係即時數字，其實係 15 分鐘前。', '- An upstream schema change stops the fact table, yet the dashboard keeps showing old numbers and nobody notices.\n- Two teams define "flagged" differently (do cleared alerts count?).\n- Management assumes the number is live when it is 15 minutes old.'),
    ownerNote: z('數據工程／BI 負責 dashboard 運作；指標嘅定義由風險同財務擁有。', 'Data engineering and BI run the dashboard; risk and finance own the metric definition.'),
  },
  {
    nodes: ['agent', 'human'], edges: [['alert', 'agent'], ['agent', 'human']], tMs: 240000, owner: 'risk',
    title: z('AI agent 調查警報，人批准先封商戶', 'An AI agent investigates; a person approves before the merchant is blocked'),
    product: z('ADK + Agent Runtime（前稱 Vertex AI Agent Engine）· Knowledge Catalog · BigQuery MCP server', 'ADK + Agent Runtime (formerly Vertex AI Agent Engine) · Knowledge Catalog · BigQuery MCP server'),
    tplus: z('T+約 4 分鐘出報告；人喺 30 分鐘 SLA 內決定', 'T+ about 4 min for the report; a person decides within the 30-minute SLA'),
    budget: z('Agent 幾分鐘內交報告。每條 query 設 maximum bytes billed，防止 agent 兜圈掃大表。', 'The agent reports within minutes. Each query carries a maximum bytes billed so the agent cannot loop over large tables.'),
    what: z('1. 問 Knowledge Catalog：「商戶交易歷史喺邊張表？被標記交易額點定義？」攞到 `mart.fct_payments`、`mart.dim_merchant` 同指標定義。\n2. 經 BigQuery 工具行三條 SQL：商戶 30 日趨勢、新卡比例、同類商戶比較。\n3. 查個案系統：呢個商戶有冇舊警報。\n4. 寫摘要同建議，交畀風險主任。', '1. Asks Knowledge Catalog: "which table holds merchant transaction history, and how is flagged volume defined?" It gets `mart.fct_payments`, `mart.dim_merchant` and the metric definition.\n2. Runs three SQL queries through the BigQuery tool: the merchant\'s 30-day trend, share of new cards, comparison with peer merchants.\n3. Checks the case system for earlier alerts on this merchant.\n4. Writes a summary and a recommendation for the risk officer.'),
    why: z('目錄同語義層畀 agent 嘅唔係數據，係 context：邊張表係認證過嘅、欄位點解、指標點計。冇呢層，agent 會估表名、估 join。權限限制：agent 有自己嘅 Agent Identity，只有 `mart` dataset 嘅讀權；卡同持卡人欄位係遮罩值；佢讀唔到 raw、掂唔到 Spanner，亦冇「封商戶」呢個工具，只有「提出建議」。', 'The catalog and semantic layer give the agent context, not data: which table is certified, what a column means, how a metric is computed. Without it the agent guesses table names and joins. Access limits: the agent has its own Agent Identity with read access to the `mart` dataset only; card and cardholder columns are masked; it cannot read raw, cannot touch Spanner, and has no "block merchant" tool, only "propose an action".'),
    recs: [{ name: 'proposed action', shape: 'json', fields: [
      ['case_id', '"al_20931"'], ['recommendation', '"BLOCK_MERCHANT"', true],
      ['evidence', '["14 txns in 10 min vs 6/day 30-day avg", "13 of 14 cards never seen before", "ticket 29.7× merchant average"]', true],
      ['tables_used', '["mart.fct_payments", "mart.dim_merchant"]', true], ['queries_run', '3', true], ['requested_by', '"agent:fraud-investigator"', true],
    ] }],
    changed: z('紀錄變成一個「等人決定嘅建議」：有證據、有用過邊啲表、有提出者身份。每個數字都追得返去一條 SQL。', 'The record becomes a proposal awaiting a human decision: evidence, the tables used and the identity of the proposer. Every number traces back to a SQL query.'),
    wrong: z('- 權限過大：為咗方便畀 agent 讀 raw 或者直接 call 封鎖 API → 一次錯判或者一次 prompt injection 就直接傷害商戶。\n- Prompt injection：商戶名、交易備註係對方可以控制嘅文字，會被 agent 當成指示。\n- Agent 講咗一個查唔到出處嘅數字。要規定每個數字附 SQL。', '- Over-permissioning: for convenience the agent is allowed to read raw or call the block API directly → one misjudgement or one prompt injection harms a merchant directly.\n- Prompt injection: merchant names and payment memos are attacker-controlled text that the agent may treat as instructions.\n- The agent states a number with no source. Require SQL behind every number.'),
    ownerNote: z('風險主任對決定負責，唔係 agent。Agent 由 partner 開發；封鎖動作由應用團隊嘅 API 執行。', 'The risk officer is accountable for the decision, not the agent. A partner builds the agent; the app team\'s API executes the block.'),
  },
];
