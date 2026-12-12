import type { Chapter, Source } from '../../types';

const D = '2026-12-12';

const SOURCES: Source[] = [
  { label: 'Debezium — PostgreSQL connector (logical decoding, initial snapshot, WAL)', url: 'https://debezium.io/documentation/reference/stable/connectors/postgresql.html', date: D },
  { label: 'Apache Beam — Programming guide (windowing, watermarks, late data, triggers)', url: 'https://beam.apache.org/documentation/programming-guide/', date: D },
  { label: 'Google Cloud Dataflow — Exactly-once processing (what it does and does not guarantee)', url: 'https://docs.cloud.google.com/dataflow/docs/concepts/exactly-once', date: D },
  { label: 'Apache Airflow — Architecture overview (Dags, scheduler, workers, metadata database)', url: 'https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/overview.html', date: D },
  { label: 'dbt — What is dbt? (SQL select statements, tests, lineage)', url: 'https://docs.getdbt.com/docs/introduction', date: D },
  { label: 'Databricks glossary — Medallion architecture (bronze, silver, gold)', url: 'https://www.databricks.com/glossary/medallion-architecture', date: D },
  { label: 'Kimball Group — Dimensional modeling techniques (index)', url: 'https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/', date: D },
  { label: 'Google Cloud Datastream — Overview (serverless CDC)', url: 'https://docs.cloud.google.com/datastream/docs/overview', date: D },
  { label: 'Google Cloud Pub/Sub — Overview', url: 'https://docs.cloud.google.com/pubsub/docs/overview', date: D },
  { label: 'Google Cloud Dataflow — Overview', url: 'https://docs.cloud.google.com/dataflow/docs/overview', date: D },
  { label: 'Google Cloud Dataform — Overview', url: 'https://docs.cloud.google.com/dataform/docs/overview', date: D },
  { label: 'Managed Service for Apache Airflow (formerly Cloud Composer) — Release notes', url: 'https://docs.cloud.google.com/composer/docs/release-notes', date: D },
];

export const chapter: Chapter = {
  id: 'foundations/pipelines',
  title: { zh: 'Data pipeline：ingestion、transformation、orchestration', en: 'Pipelines: ingestion, transformation, orchestration' },
  summary: {
    zh: 'Data 點樣由營運系統去到analytics platform，又點樣由原始狀態變成業務信得過嘅數字：ingestion （包括 CDC）、ETL 對 ELT、batch 對 streaming、pipeline 嘅可靠性、transformation 同建模，最後係 orchestration。',
    en: 'How data gets from operational systems to the analytics platform and from raw to numbers the business trusts: ingestion (including CDC), ETL vs ELT, batch vs streaming, pipeline reliability, transformation and modelling, and finally orchestration.',
  },
  minutes: 35,
  outcomes: [
    { zh: '為一個 data source 揀啱 ingestion 方式（batch file、API、CDC、event 流），並講得出理由', en: 'Choose the right ingestion pattern for a source (batch files, API, CDC, event stream) and justify it' },
    { zh: '解釋點解雲倉令 ETL 變成 ELT，同埋幾時仍然應該先 transformation 後載入', en: 'Explain why cloud warehouses turned ETL into ELT, and when transforming before loading is still right' },
    { zh: '用「邊個決定會因為 data 新鮮啲而改變」嚟判斷 batch 定 streaming', en: 'Decide batch vs streaming by asking which decision changes when data is fresher' },
    { zh: '講得出 idempotency、backfill、event time、late data、exactly-once 嘅實際意思同限制', en: 'State what idempotency, backfill, event time, late data and exactly-once really mean, and their limits' },
    { zh: '分清楚 orchestration （orchestration）同處理（processing）', en: 'Tell orchestration apart from processing' },
  ],
  blocks: [
    {
      t: 'p',
      body: {
        zh: '上一章講 data「放喺邊」。呢一章講 data「點樣去到嗰度，同埋點樣變得有用」。一條 data pipeline （pipeline）做嘅事可以用四個動詞講晒：**ingestion**（由源頭搬出嚟）、**storage**（落地）、**transformation**（整理成業務用得嘅形狀）、**orchestration**（確保以上每一步按次序、準時、失敗咗識處理）。\n\n你寫過 webhook handler、queue consumer 同 cron job，其實已經掂過晒呢四樣嘢嘅縮細版。呢一章係將佢哋放大到企業規模，睇吓有乜嘢會爆。',
        en: 'The last chapter was about where data rests. This one is about how it gets there and becomes useful. Everything a data pipeline does fits in four verbs: **ingest** (get it out of the source), **store** (land it), **transform** (shape it into something the business can use) and **orchestrate** (make every step run in order, on time, and cope with failure).\n\nIf you have written a webhook handler, a queue consumer and a cron job, you have touched small versions of all four. This chapter scales them to enterprise size and looks at what breaks.',
      },
    },
    {
      t: 'flow',
      d: {
        title: { zh: '全景：一條 pipeline 嘅各個階段', en: 'Big picture: the stages of a pipeline' },
        cols: [
          { label: { zh: 'Data source', en: 'Sources' }, nodes: [
            { id: 'db', label: { zh: 'Operational database', en: 'App database' }, sub: { zh: 'Ledger、訂單', en: 'ledger, orders' }, kind: 'source' },
            { id: 'saas', label: 'SaaS API', sub: 'CRM, payments', kind: 'source' },
            { id: 'ev', label: { zh: 'Event', en: 'Events' }, sub: { zh: 'app、裝置', en: 'app, devices' }, kind: 'source' },
          ] },
          { label: { zh: 'Ingestion', en: 'Ingest' }, nodes: [
            { id: 'cdc', label: 'CDC', sub: { zh: '讀 database 日誌', en: 'reads the DB log' }, kind: 'ingest', note: { zh: '由 database 嘅 transaction 日誌讀出每一個 insert／update／delete，唔使 query 表本身。', en: 'Reads every insert / update / delete from the database transaction log without querying the tables.' } },
            { id: 'pull', label: { zh: 'Scheduling 拉取', en: 'Scheduled pulls' }, sub: 'API / files', kind: 'ingest' },
            { id: 'bus', label: { zh: 'Event 匯流', en: 'Event bus' }, sub: 'queue / log', kind: 'ingest', note: { zh: '一個耐用嘅 message 佇列／日誌，將產生 event 嘅系統同消費 event 嘅系統解耦。', en: 'A durable message queue or log that decouples the systems producing events from those consuming them.' } },
          ] },
          { label: { zh: '原始層', en: 'Raw layer' }, nodes: [{ id: 'raw', label: { zh: '原始 data', en: 'Raw data' }, sub: 'bronze', kind: 'store', note: { zh: '原封不動留低。之後所有修正同 backfill 都靠佢。', en: 'Kept exactly as received. Every later fix and backfill depends on it.' } }] },
          { label: { zh: 'Transformation', en: 'Transform' }, nodes: [
            { id: 'clean', label: { zh: '清洗對齊', en: 'Cleaned' }, sub: 'silver', kind: 'transform' },
            { id: 'mart', label: { zh: '業務 mart', en: 'Business marts' }, sub: 'gold', kind: 'transform' },
          ] },
          { label: { zh: '使用', en: 'Use' }, nodes: [
            { id: 'bi', label: 'BI', kind: 'analytics' },
            { id: 'ai', label: { zh: 'ML／AI agent', en: 'ML / AI agents' }, kind: 'ai' },
            { id: 'rev', label: { zh: '回寫業務系統', en: 'Back to apps' }, sub: 'reverse ETL', kind: 'app', note: { zh: '將整理好嘅結果（例如客戶分層）寫返入 CRM 或者 app，行內叫 reverse ETL。 [!conv]', en: 'Writing finished results (say customer segments) back into the CRM or app; the trade calls it reverse ETL. [!conv]' } },
          ] },
          { label: { zh: 'Orchestration', en: 'Orchestrate' }, nodes: [{ id: 'orch', label: { zh: 'Orchestration 器', en: 'Orchestrator' }, sub: { zh: '次序、時間、retry', en: 'order, timing, retries' }, kind: 'gov', note: { zh: '佢唔搬 data 亦唔計數，只係指揮上面每一步幾時行、失敗點算。', en: 'It moves no data and computes nothing; it tells each step above when to run and what to do on failure.' } }] },
        ],
        edges: [
          { from: 'db', to: 'cdc', animated: true }, { from: 'saas', to: 'pull', animated: true }, { from: 'ev', to: 'bus', animated: true },
          { from: 'cdc', to: 'raw', animated: true }, { from: 'pull', to: 'raw', animated: true }, { from: 'bus', to: 'raw', animated: true },
          { from: 'raw', to: 'clean' }, { from: 'clean', to: 'mart' }, { from: 'mart', to: 'bi' }, { from: 'mart', to: 'ai' }, { from: 'mart', to: 'rev' },
          { from: 'orch', to: 'mart', dashed: true, label: { zh: '觸發', en: 'triggers' } },
        ],
      },
    },

    { t: 'h', id: 'ingestion-section', text: { zh: '一、ingestion：將 data 搬出源頭', en: '1 · Ingestion: getting data out of the source' } },
    {
      t: 'concept',
      c: {
        id: 'data-ingestion',
        title: { zh: 'Data ingestion', en: 'Data ingestion' },
        en: 'Data ingestion',
        oneLine: { zh: '將 data 由產生佢嘅系統搬去analytics platform，盡量唔影響源頭、唔漏、唔重複。四種基本方法：batch file、API 拉取、CDC、event 流。', en: 'Moving data from the systems that produce it to the analytics platform with minimal impact on the source and nothing lost or duplicated. Four basic patterns: batch files, API pulls, CDC, event streams.' },
        plain: {
          zh: '- **batch file**：源頭定時匯出 CSV／Parquet 放去一個位置（SFTP、bucket）。最老、最簡單，銀行同政府之間仍然大量用。新鮮度以日計。\n- **API 拉取**：定時 call SaaS 嘅 API（Salesforce、Stripe、廣告 platform）攞「上次之後變咗嘅紀錄」。受 rate limit 同分頁限制。\n- **CDC（change data capture，變更 data 擷取）**：唔 query 表，而係讀 database 自己嘅 transaction 日誌（Postgres 嘅 WAL、MySQL 嘅 binlog、Oracle 嘅 redo log），將每一個 insert／update／delete 按次序 streaming 出嚟。latency 以秒計，對源頭負擔細，而且捉到 delete 同中間狀態。\n- **event 流**：應用程式自己主動發出 event （「user 撳咗付款」）去一個耐用嘅佇列／日誌，downstream subscription。',
          en: '- **Batch files**: the source periodically exports CSV / Parquet to a location (SFTP, a bucket). The oldest and simplest pattern, still everywhere between banks and governments. Freshness in days.\n- **API pulls**: call a SaaS API on a schedule (Salesforce, Stripe, ad platforms) for “records changed since last time”. Bound by rate limits and pagination.\n- **CDC (change data capture)**: instead of querying tables, read the database’s own transaction log (Postgres WAL, MySQL binlog, Oracle redo log) and stream out every insert / update / delete in order. Latency in seconds, light on the source, and it captures deletes and intermediate states.\n- **Event streams**: the application itself emits events (“user pressed pay”) to a durable queue or log, and downstream systems subscribe.',
        },
        analogy: {
          zh: '想知一間舖嘅存貨變化，有四種方法：每晚收舖後點一次貨（batch file）；每個鐘打電話問店員「有冇新嘢」（API 拉取）；喺收銀機嘅紙卷上面裝個影印機，每打一張單就自動多一份 replica （CDC）；叫店員每賣一件就喺對講機報一聲（event 流）。**比喻失效嘅地方**：收銀機紙卷係為人睇而設；database 日誌係為崩潰復原而設嘅內部 format，版本升級、表結構改動都可能令 CDC pipeline 斷，所以 CDC 唔係「裝完就唔使理」。',
          en: 'To track a shop’s stock you have four options: count everything after closing each night (batch files); phone the clerk every hour to ask what is new (API pulls); attach a copier to the till roll so each receipt printed makes a second copy (CDC); or have the clerk call each sale over the radio (event stream). **Where it breaks**: a till roll is made for humans; a database log is an internal format built for crash recovery, and version upgrades or table changes can break a CDC pipeline. CDC is not fit-and-forget.',
        },
        bridge: {
          zh: '**支付 ledger 就係最好嘅 CDC 例子。** 你個 ledger 係 append-only 嘅分錄，但 `accounts.balance` 係原地更新。每晚 dump 一次 balance，你只睇到日終餘額，日中嘅變化（同埋被改過又改返嘅值）全部冇咗。CDC 讀 WAL，每一次更新都攞到，連 commit 次序都保留。\n\n另一個你熟嘅問題：**dual write**。Handler 入面「先寫 database、再 publish 去 queue」唔係原子操作，中間死機就兩邊唔一致。CDC 係正解之一：只寫 database （或者寫一張 outbox 表），由日誌衍生 event。event 流就係你用開嘅 webhook／queue，只係耐用、可以重播。',
          en: '**A payments ledger is the best CDC example.** Your ledger entries are append-only, but `accounts.balance` is updated in place. A nightly dump of balances shows only end-of-day values; every intraday change (and any value changed and changed back) is gone. CDC reads the WAL, gets every update, and preserves commit order.\n\nAnother problem you know: the **dual write**. “Write to the database, then publish to the queue” inside a handler is not atomic; crash in between and the two disagree. CDC is one correct fix: write only to the database (or to an outbox table) and derive events from the log. An event stream is the webhook / queue you already use, made durable and replayable.',
        },
        flow: {
          title: { zh: 'CDC 點樣運作', en: 'How CDC works' },
          cols: [
            { label: { zh: '源頭 database', en: 'Source database' }, nodes: [
              { id: 'app', label: { zh: 'App 寫入', en: 'App writes' }, sub: 'INSERT / UPDATE', kind: 'source' },
              { id: 'wal', label: { zh: 'Transaction 日誌', en: 'Transaction log' }, sub: 'WAL / binlog', kind: 'source', note: { zh: 'Database 本身為咗崩潰復原同 replication，已經將每個變更按次序寫入日誌。CDC 只係多一個讀者，所以對 transaction 效能影響細。', en: 'For crash recovery and replication the database already writes every change, in order, to its log. CDC is just one more reader, which is why the impact on transactions is small.' } },
            ] },
            { label: 'CDC', nodes: [
              { id: 'snap', label: { zh: '初始 snapshot', en: 'Initial snapshot' }, sub: { zh: '現有 data 一次過', en: 'existing rows, once' }, kind: 'ingest', note: { zh: '日誌只保留近期嘅變更，所以第一次要先將現有嘅表完整讀一次（backfill），再由嗰個位置開始跟日誌 [!fact]。', en: 'The log only retains recent changes, so the first run reads the existing tables in full (a backfill) and then follows the log from that position [!fact].' } },
              { id: 'str', label: { zh: '持續讀日誌', en: 'Log streaming' }, sub: { zh: '記住讀到邊個位置', en: 'tracks its position' }, kind: 'ingest', note: { zh: '每個 event 帶住日誌位置（Postgres 叫 LSN）。重啟後由上次位置繼續，所以可能會重發少量 event：downstream 要識 dedup。', en: 'Each event carries its log position (the LSN in Postgres). After a restart it resumes from the last position, so a few events may be re-sent: downstream must de-duplicate.' } },
            ] },
            { label: { zh: '目的地', en: 'Destination' }, nodes: [
              { id: 'chg', label: { zh: '變更紀錄表', en: 'Change log table' }, sub: { zh: '每個變更一行', en: 'one row per change' }, kind: 'store' },
              { id: 'cur', label: { zh: '現況表', en: 'Current-state table' }, sub: 'MERGE by key', kind: 'transform', note: { zh: '用主鍵加日誌位置將變更合併，得出同源頭一樣嘅表。因為係按鍵合併，重複 event 唔會造成重複行。', en: 'Changes are merged by primary key and log position to reproduce the source table. Because the merge is keyed, a repeated event does not create a duplicate row.' } },
            ] },
          ],
          edges: [{ from: 'app', to: 'wal' }, { from: 'wal', to: 'str', animated: true }, { from: 'snap', to: 'chg', animated: true }, { from: 'str', to: 'chg', animated: true }, { from: 'chg', to: 'cur' }],
        },
        example: {
          zh: '港匯支付（虛構）[!illus]：核心 ledger 喺 Postgres，用 CDC（latency 幾秒）送去analytics platform 做 real-time reconciliation 同 fraud feature；Stripe 同銀行結算 file 分別用 API 拉取（每個鐘）同 batch file （每朝一個）；app 入面嘅點擊 event 行 event 流。四種方法喺同一間公司並存係常態，唔係設計失誤。',
          en: 'HarbourPay (fictional) [!illus]: the core ledger in Postgres goes to the analytics platform by CDC (seconds behind) for live reconciliation and fraud features; Stripe and bank settlement files arrive by API pull (hourly) and batch file (one each morning); in-app click events flow through an event stream. All four patterns coexisting in one company is normal, not a design failure.',
        },
        why: {
          zh: '因為analytics platform 嘅上限由 ingestion 決定：data 唔齊、唔準時或者重複，downstream 幾靚嘅 model 同 dashboard 都係錯。而且 ingestion 係成條 pipeline 最容易被外力打斷嘅一段：源頭系統唔屬於 data team，人哋改 schema 唔會通知你。',
          en: 'Because ingestion sets the ceiling for the whole platform: if data is incomplete, late or duplicated, no downstream model or dashboard can be right. It is also the stage most exposed to outside forces: source systems do not belong to the data team, and their owners change schemas without telling you.',
        },
        relates: [
          { label: 'Batch vs streaming', note: { zh: 'Ingestion 方法決定咗新鮮度嘅上限：每晚 file 做唔到 real-time dashboard。', en: 'The ingestion pattern caps freshness: nightly files cannot feed a real-time dashboard.' } },
          { label: { zh: 'Replication （replication）', en: 'Replication' }, note: { zh: 'CDC 用嘅日誌同 database 自己做 replica 用嘅係同一份，下一章講。', en: 'CDC reads the same log the database uses to feed its own replicas; see the next chapter.' }, href: '/gcp/foundations/distributed/' },
          { label: { zh: 'Module 2', en: 'Module 2' }, note: { zh: '喺 Google Cloud：CDC 係 Datastream，event 匯流係 Pub/Sub，SaaS 拉取係 BigQuery Data Transfer Service。', en: 'On Google Cloud: CDC is Datastream, the event bus is Pub/Sub, SaaS pulls are the BigQuery Data Transfer Service.' }, href: '/gcp/products/pipelines/' },
        ],
        misconceptions: [
          { wrong: { zh: '「CDC 即係定時 `SELECT * WHERE updated_at > 上次時間`。」', en: '“CDC just means polling `SELECT * WHERE updated_at > last_run`.”' }, right: { zh: '嗰個叫 query-based incremental 拉取。佢睇唔到 delete、兩次輪詢之間嘅中間狀態會漏、要靠每 張 table 都有可靠嘅 `updated_at`、而且每次都喺 production 上面行 query。Log-based CDC 四樣都冇呢啲問題。', en: 'That is query-based incremental extraction. It cannot see deletes, misses intermediate states between polls, relies on every table having a trustworthy `updated_at`, and runs queries on production each time. Log-based CDC has none of the four problems.' } },
          { wrong: { zh: '「CDC 對源頭 database 零風險。」', en: '“CDC carries zero risk for the source database.”' }, right: { zh: '負擔係細，但唔係零。經典事故：CDC consumer 停咗，Postgres 嘅 replication slot 會為佢一直保留未讀嘅 WAL，直到硬碟爆滿、production 停機。另外開 logical replication 要改 database 設定，通常要 DBA 同 security 團隊批准。', en: 'Light, not zero. The classic incident: the CDC consumer stops, the Postgres replication slot keeps retaining unread WAL for it, and the disk fills until production goes down. Enabling logical replication also means changing database settings, which usually needs DBA and security sign-off.' } },
          { wrong: { zh: '「ingestion 係一次性嘅接駁工作。」', en: '“Ingestion is a one-off connection job.”' }, right: { zh: '佢係長期運作責任：源頭 schema 會變、API 版本會棄用、憑證會過期、traffic 會升。Connector 嘅維護成本先係買 managed ingestion 工具嘅真正理由。', en: 'It is a standing operational duty: source schemas drift, API versions are retired, credentials expire, volumes grow. Connector maintenance is the real reason companies buy managed ingestion tools.' } },
        ],
        levels: {
          l100: { zh: '將 data 由業務系統 security、準時噉搬去analytics platform。方法揀錯，之後所有嘢都係錯或者遲。', en: 'Getting data from business systems to the analytics platform safely and on time. Choose the wrong method and everything downstream is wrong or late.' },
          l200: { zh: '揀方法睇三樣：源頭係乜（自己嘅 database → CDC；SaaS → API；外部機構 → file；自己嘅 app 行為 → event）、要幾新鮮、源頭捱唔捱得起額外負擔。全量 vs incremental：細表可以每次全抄，大表一定要 incremental。ingestion 層應該盡量唔加工，原樣落地，等 transformation 層先處理。', en: 'Three questions pick the pattern: what the source is (your own database → CDC; SaaS → API; an outside institution → files; your own app behaviour → events), how fresh it must be, and how much extra load the source can bear. Full vs incremental: small tables can be copied whole each time, large ones must be incremental. Ingestion should do as little processing as possible, land data as-is and leave shaping to the transform layer.' },
          l300: { zh: '(1) **delivery 語義**：大部分 ingestion 工具係 at-least-once，重啟會重發，所以目的地要用主鍵 + 日誌位置 dedup （MERGE／upsert）。(2) **Schema drift**：源頭加欄通常可以自動跟；改類型、改名、刪欄就要有 policy （停、隔離、定係自動演進）。(3) **初始 snapshot 同 streaming 嘅接駁**：大表 snapshot 要幾個鐘，期間嘅變更要同 snapshot 正確合併，否則有漏或者有重複 [!fact]。(4) **次序**：partition 式嘅 event 匯流只保證同一個 key 內有序；跨表嘅 transaction consistency （一筆轉帳嘅兩條分錄）喺 downstream 可能短暫唔齊。(5) **Hard delete 同私隱**：CDC 會將 delete 帶到 downstream，但 raw 層嘅歷史變更紀錄仍然保留住被刪嘅 data，要另外處理。(6) **API 拉取嘅坑**：rate limit、分頁期間 data 變動、`updated_at` 唔可靠、時區。', en: '(1) **Delivery semantics**: most ingestion tools are at-least-once and re-send after a restart, so the destination de-duplicates on primary key + log position (MERGE / upsert). (2) **Schema drift**: an added column can usually be followed automatically; type changes, renames and drops need a policy (stop, quarantine, or auto-evolve). (3) **Joining the initial snapshot to the stream**: a big table takes hours to snapshot, and changes made meanwhile must be merged correctly with it or you get gaps or duplicates [!fact]. (4) **Ordering**: partitioned event buses guarantee order only within a key; cross-table transactional consistency (both legs of a transfer) can be briefly incomplete downstream. (5) **Hard deletes and privacy**: CDC carries the delete downstream, but the raw change history still holds the deleted data and needs separate handling. (6) **API-pull traps**: rate limits, data shifting during pagination, unreliable `updated_at`, time zones.' },
        },
        money: {
          google: { zh: 'Ingestion 服務多數按處理嘅 data 量收費（例如 Datastream 按 GiB、Pub/Sub 按 TiB [!fact]）。金額通常唔大，但佢係閘口：data 一日未持續流入，warehouse 同 AI 嘅 consumption 就唔會開始。', en: 'Ingestion services mostly bill by volume processed (Datastream per GiB, Pub/Sub per TiB [!fact]). The amounts are usually modest, but this is the gate: until data flows in continuously, warehouse and AI consumption does not start.' },
          partner: { zh: '每個 data 項目都有嘅工作包：源頭系統盤點、connector 設定、同 DBA／security 團隊傾 CDC permission、初始 backfill。大型企業有幾百個源頭，呢部分好易佔項目三至四成人力。 [!conv]', en: 'A work package in every data project: source inventory, connector configuration, negotiating CDC access with DBAs and security, the initial backfill. Large enterprises have hundreds of sources, and this part easily takes 30–40% of project effort. [!conv]' },
        },
        say: 'For our own databases I would use log-based CDC rather than nightly dumps: it reads the transaction log, so we get every change including deletes within seconds, without running heavy queries on production.',
        check: {
          q: { zh: '風控團隊要每個帳戶「過去一個鐘內嘅所有餘額變動」。而家嘅 pipeline 係每晚 dump 一次 `accounts` 表。點解點樣優化 query 都幫唔到手？', en: 'The risk team needs “every balance change in the last hour” per account. Today’s pipeline dumps the `accounts` table nightly. Why can no amount of query tuning help?' },
          options: [
            { zh: '因為 warehouse 唔夠快', en: 'The warehouse is not fast enough' },
            { zh: '因為每晚 snapshot 只有日終狀態，日中嘅變動根本冇被擷取；要改用 log-based CDC（或者由 app 發 event）', en: 'A nightly snapshot holds only end-of-day state; intraday changes were never captured. Switch to log-based CDC (or have the app emit events)' },
            { zh: '因為 SQL 表達唔到「過去一個鐘」', en: 'SQL cannot express “the last hour”' },
            { zh: '因為要先建立 star schema', en: 'A star schema must be built first' },
          ],
          answer: 1,
          explain: { zh: 'Downstream 變唔出源頭冇擷取嘅資訊。ingestion 方法決定咗你有乜 data，唔止係幾新鮮。', en: 'Downstream cannot conjure information the source capture never took. The ingestion pattern determines what data you have, not only how fresh it is.' },
        },
      },
    },

    { t: 'h', id: 'etl-elt-section', text: { zh: '二、ETL 對 ELT', en: '2 · ETL vs ELT' } },
    {
      t: 'concept',
      c: {
        id: 'etl-vs-elt',
        title: { zh: 'ETL 與 ELT', en: 'ETL vs ELT' },
        en: 'ETL vs ELT',
        oneLine: { zh: '同樣三步（Extract 抽取、Transform transformation、Load 載入），分別只係次序：ETL 喺入倉之前、喺倉外面 transformation；ELT 先將原始 data 載入，再用倉自己嘅 compute 喺入面 transformation。', en: 'The same three steps (extract, transform, load) in a different order: ETL transforms outside the warehouse before loading; ELT loads raw data first and transforms inside, using the warehouse’s own compute.' },
        plain: {
          zh: '**ETL** 係一體機年代嘅做法：倉嘅 storage 同 compute 又貴又有限，所以要喺一部獨立嘅 ETL server 將 data 清洗、aggregation、只留有用嘅欄，先至放入去。倉入面只有整理好嘅結果。\n\n**ELT** 係雲倉出現之後嘅做法：storage 平到可以留低所有原始 data，compute 彈性到可以隨時加，所以先原樣載入，再用 SQL 喺倉入面一層一層 transformation。次序倒轉帶嚟兩個大改變：(1) 原始 data 留低咗，業務問新問題時唔使返去源頭重新抽；(2) transformation 變成 SQL，analyst 都寫得，唔再係 ETL 專家嘅專利。',
          en: '**ETL** is the appliance-era pattern: warehouse storage and compute were expensive and finite, so a separate ETL server cleaned, aggregated and kept only useful columns before loading. The warehouse held only finished results.\n\n**ELT** is the cloud-warehouse pattern: storage is cheap enough to keep all raw data and compute is elastic, so you load as-is and then transform layer by layer in SQL inside the warehouse. Reversing the order changes two big things: (1) raw data is retained, so a new business question does not mean going back to the source; (2) transformation becomes SQL that analysts can write, no longer the preserve of ETL specialists.',
        },
        analogy: {
          zh: 'ETL 好似中央廚房：食材喺工場切好、醃好、分好份先送去舖頭，舖頭雪櫃細都得，但想出一味新菜就要改成條工場生產線。ELT 好似將原隻食材全部送入一個又大又平嘅雪房，每間舖自己按需要切。**比喻失效嘅地方**：雪房入面嘅生肉會變壞，raw data 唔會；但 raw data 入面有敏感資料（卡號、identity 證），一入咗倉就係 compliance 範圍，呢個係 ELT 真正嘅代價。',
          en: 'ETL is a central kitchen: ingredients are cut, marinated and portioned at the plant before delivery, so the shop needs only a small fridge, but a new dish means re-tooling the plant’s line. ELT sends whole ingredients to one big cheap cold room and each shop cuts what it needs. **Where it breaks**: raw meat spoils and raw data does not; but raw data contains sensitive fields (card numbers, ID numbers), and once it lands it is in compliance scope. That is the real price of ELT.',
        },
        bridge: {
          zh: '同 logging 一樣嘅 trade-off：你會喺 app 入面將 log aggregation 成 metrics 先送出去（平，但之後答唔到新問題），定係將 raw log 全部送去 log platform 之後先 query（貴啲，但乜都問得）？又好似 LLM app：你係入庫前將文件摘要咗先（慳 token，但摘要冇寫嘅嘢永遠搵唔返），定係留住原文再按需要 retrieval？',
          en: 'It is the logging trade-off: aggregate logs into metrics inside the app before shipping (cheap, but new questions cannot be answered later), or ship raw logs to the platform and query afterwards (dearer, but anything can be asked)? Or in an LLM app: summarise documents before indexing (saves tokens, but whatever the summary dropped is gone for good), or keep the originals and retrieve on demand?',
        },
        widget: 'foundations/etlelt',
        example: {
          zh: '一間零售商 [!illus] 嘅舊 ETL 每晚只將「每間舖每日 sales 總額」入倉。到市場部想知「會員同非會員喺落雨天嘅籃子大細」，先發現逐張單嘅明細從來冇入過倉，POS 系統亦只保留 90 日。改做 ELT 之後，逐張單嘅原始 data 長期留喺原始層，同類問題變成寫一條新 SQL。',
          en: 'A retailer’s [!illus] old ETL loaded only “daily sales total per store” each night. When marketing wanted “basket size of members vs non-members on rainy days”, they found that order-level detail had never been loaded and the POS system kept only 90 days. After moving to ELT, raw order lines stay in the raw layer indefinitely and a question like that becomes one new SQL model.',
        },
        why: {
          zh: '因為業務問題變得快過 pipeline。ETL 嘅結構假設你事前知道要問乜；ELT 假設你唔知，所以先留低所有嘢。對 AI 亦一樣：training 同 RAG 都想要最原始、最細 granularity 嘅 data。',
          en: 'Because business questions change faster than pipelines. ETL’s structure assumes you know the questions in advance; ELT assumes you do not, so it keeps everything. The same holds for AI: training and RAG both want the rawest, most granular data.',
        },
        relates: [
          { label: { zh: 'Storage compute 分離', en: 'Storage–compute separation' }, note: { zh: 'ELT 喺經濟上成立嘅原因：平 storage 留 raw，彈性 compute 做 transformation。', en: 'The reason ELT works economically: cheap storage keeps raw, elastic compute transforms it.' }, href: '/gcp/foundations/storage/#storage-compute-separation' },
          { label: { zh: 'Data transformation', en: 'Data transformation' }, note: { zh: 'ELT 嘅 T：喺倉入面由 raw 去到 mart 嘅分層。', en: 'The T of ELT: the layers from raw to marts inside the warehouse.' } },
          { label: { zh: 'Governance', en: 'Governance' }, note: { zh: 'Raw 層有敏感 data，要有 masking、permission 同保留期。', en: 'The raw layer holds sensitive data and needs masking, access control and retention rules.' }, href: '/gcp/foundations/governance/' },
        ],
        misconceptions: [
          { wrong: { zh: '「ETL 已死。」', en: '“ETL is dead.”' }, right: { zh: '有三種情況仍然應該先 transformation：(1) 敏感 column 依法唔可以原樣落地，要喺入倉前 masking 或者 tokenise；(2) streaming：event 一到就要 filter、加料、aggregation；(3) 原始 format 倉處理唔到或者太貴（影像、巨量日誌先縮細）。現實通常係「E-少少T-L-大T」。', en: 'Three cases still call for transforming first: (1) sensitive fields that legally may not land in the clear and must be masked or tokenised beforehand; (2) streaming, where events are filtered, enriched and aggregated on arrival; (3) raw formats the warehouse cannot handle or cannot afford (video, huge logs reduced first). Reality is usually “E, a little T, L, then the big T”.' } },
          { wrong: { zh: '「ELT 平啲，因為少咗一部 ETL server。」', en: '“ELT is cheaper because there is no ETL server.”' }, right: { zh: 'Compute 冇消失，只係搬咗入倉，而且按倉嘅價錢計。寫得差嘅 transformation （每日全表重算）可以令倉嘅 bill 倍增。ELT 嘅優勢係靈活同開發速度，成本要靠 incremental 處理同 partition 去控制。', en: 'The compute did not disappear; it moved into the warehouse at warehouse prices. Badly written transforms (full-table recomputation every day) can multiply the warehouse bill. ELT’s advantage is flexibility and development speed; cost is controlled through incremental processing and partitioning.' } },
          { wrong: { zh: '「留低 raw 就一定答得到將來嘅問題。」', en: '“Keeping raw guarantees future questions can be answered.”' }, right: { zh: '只係答得到「源頭有擷取」嘅嘢。源頭冇記錄、或者 ingestion 時用咗每晚 snapshot 而漏咗中間狀態，raw 都幫唔到你。', en: 'Only for what the source actually captured. If the source never recorded it, or ingestion took nightly snapshots and missed intermediate states, raw cannot help.' } },
        ],
        levels: {
          l100: { zh: '以前：整理好先放入倉。而家：先全部放入去，再喺入面整理。好處係原始 data 留低咗，新問題唔使重做 pipeline。', en: 'Then: tidy first, load second. Now: load everything, tidy inside. The benefit is that raw data is kept, so new questions do not need a rebuilt pipeline.' },
          l200: { zh: 'ETL：transformation 喺獨立 engine （傳統 ETL 工具、Spark），倉只存結果；治理簡單，靈活度低。ELT：ingestion 工具原樣載入，SQL transformation 工具喺倉內分層建模；靈活、analyst 可參與、可以由 raw 重建一切；代價係倉嘅 compute 同 storage usage 上升，同埋 raw 層嘅敏感 data governance。', en: 'ETL: transformation in a separate engine (classic ETL tools, Spark), the warehouse stores only results; simple to govern, inflexible. ELT: an ingestion tool loads as-is and a SQL transformation tool builds layered models in the warehouse; flexible, analysts can contribute, everything can be rebuilt from raw; the costs are higher warehouse compute and storage usage and governing sensitive data in the raw layer.' },
          l300: { zh: '(1) **可重建性**係 ELT 最被低估嘅好處：transformation 邏輯有 bug，修正 SQL 再由 raw 重跑（backfill）就得；ETL 年代要返去源頭重抽，而源頭可能已經冇咗嗰段歷史。(2) **Raw 層設計**：append-only、帶 ingestion 時間戳同來源 batch ID、按日期 partition；永遠唔好喺 raw 上面原地改。(3) **成本模式**：全量重算簡單但貴；incremental model （只處理新 partition）平但要處理遲到 data 同重算邊界。(4) **私隱**：常見做法係 ingestion 時對直接識別符做 tokenisation（少少 T），其餘原樣落地，再用 column 級 permission 同動態 masking 保護。(5) **Lakehouse 語境**：ELT 嘅 L 可以係落入 open table（bronze），T 可以由 SQL engine 或者 Spark 做。', en: '(1) **Rebuildability** is ELT’s most underrated benefit: when transform logic has a bug, fix the SQL and re-run from raw (a backfill); in the ETL era you went back to the source, which may no longer hold that history. (2) **Raw-layer design**: append-only, stamped with ingestion time and source batch ID, partitioned by date; never update raw in place. (3) **Cost patterns**: full recomputation is simple and expensive; incremental models (process only new partitions) are cheap but must handle late data and recompute boundaries. (4) **Privacy**: a common pattern is to tokenise direct identifiers at ingestion (a little T), land everything else as-is, and protect it with column-level access and dynamic masking. (5) **In a lakehouse**: the L can land in open tables (bronze) and the T can run in a SQL engine or in Spark.' },
        },
        money: {
          google: { zh: 'ELT 對雲倉 vendor 係好消息：原始 data 嘅 storage 同所有 transformation compute 都發生喺倉入面，直接變成 platform consumption。', en: 'ELT is good news for cloud-warehouse vendors: raw-data storage and all transformation compute happen inside the warehouse and become platform consumption directly.' },
          partner: { zh: '將幾千個舊 ETL job（Informatica、DataStage、SSIS 一類）改寫成倉內 SQL model，係倉 migration 項目入面最大嘅一塊工作量，亦都係 SI 用自家 transformation 工具同 AI 輔助改寫嚟拉開 margin 嘅地方。 [!conv]', en: 'Rewriting thousands of legacy ETL jobs (Informatica, DataStage, SSIS and the like) as in-warehouse SQL models is the largest block of effort in a warehouse migration, and where SIs widen margin with their own conversion tooling and AI-assisted rewriting. [!conv]' },
        },
        say: 'Cloud warehouses flipped ETL into ELT because storage became cheap and compute elastic: we land the raw data first and transform it in SQL inside the warehouse, so when the business asks a new question we write a new model instead of rebuilding the pipeline.',
        check: {
          q: { zh: '一間銀行想做 ELT，但監管要求完整卡號唔可以以明文存喺analytics platform。最合理嘅設計？', en: 'A bank wants ELT, but regulation says full card numbers may not sit in clear text on the analytics platform. The most sensible design?' },
          options: [
            { zh: '放棄 ELT，全部轉返傳統 ETL，只入 aggregation 結果', en: 'Drop ELT and return to classic ETL, loading aggregates only' },
            { zh: '照樣原樣載入，之後先刪卡號', en: 'Load as-is and delete card numbers afterwards' },
            { zh: 'Ingestion 時只對卡號做 tokenisation／masking，其餘 column 原樣載入，之後照常喺倉內 transformation', en: 'Tokenise or mask only the card number at ingestion, land every other column as-is, then transform in the warehouse as usual' },
            { zh: '將卡號放喺另一個冇 permission 控制嘅 bucket', en: 'Put card numbers in a separate bucket with no access control' },
          ],
          answer: 2,
          explain: { zh: '呢個係「E-少少T-L-T」：只喺落地前處理法律要求嘅最少部分，保留 ELT 嘅靈活。原樣載入再刪，data 已經以明文存在過，而且 time travel／backup 入面仲有。', en: 'This is “E, a little T, L, T”: handle only the legally required minimum before landing and keep ELT’s flexibility. Loading then deleting means the data did exist in clear text, and still does in time travel and backups.' },
        },
      },
    },

    { t: 'h', id: 'batch-stream-section', text: { zh: '三、Batch 對 Streaming', en: '3 · Batch vs streaming' } },
    {
      t: 'concept',
      c: {
        id: 'batch-vs-streaming',
        title: { zh: 'Batch 處理與 stream processing', en: 'Batch vs streaming' },
        en: 'Batch vs stream processing',
        oneLine: { zh: 'Batch 係儲夠一批先一次過處理（平、簡單、唔新鮮）；streaming 係 event 一到就處理（新鮮、貴、複雜）。真正嘅選擇題係「新鮮度值幾多錢」。', en: 'Batch collects a bounded set and processes it in one go (cheap, simple, stale); streaming processes each event as it arrives (fresh, expensive, complex). The real question is what freshness is worth.' },
        plain: {
          zh: 'Batch 處理嘅係**有邊界**嘅 data：「琴日嘅所有 transaction」係一個已知、唔會再變嘅集合，處理完就完。Streaming 處理嘅係**冇邊界**嘅 data：event 永遠有下一件，所以「計完未」呢個問題冇天然答案。中間有 **micro-batch**：每隔幾秒到幾分鐘行一次細 batch，用 batch 嘅簡單換接近 real-time 嘅新鮮度。\n\nStreaming 難，唔係因為快，而係因為**event 發生嘅時間（event time）同系統收到嘅時間（processing time）唔一樣**。手機離線、network retry、upstream latency，都會令 10:59 發生嘅 event 11:07 先到。咁「10 點至 11 點嘅 sales 額」幾時先算計完？',
          en: 'Batch works on **bounded** data: “all of yesterday’s transactions” is a known set that will not change, and when it is processed you are done. Streaming works on **unbounded** data: there is always a next event, so “are we finished?” has no natural answer. In between sits **micro-batch**: a small batch every few seconds to minutes, trading batch simplicity for near-real-time freshness.\n\nStreaming is hard not because it is fast but because **the time an event happened (event time) differs from the time the system received it (processing time)**. Offline phones, network retries and upstream delays mean an event from 10:59 may arrive at 11:07. So when is “sales from 10 to 11” actually complete?',
        },
        analogy: {
          zh: 'Batch 係月結單：一個月出一次，啱晒、平，但你月中唔知自己使咗幾多。Streaming 係每碌一次卡即刻彈出嘅通知。Micro-batch 係每個鐘更新一次嘅 app 餘額。**比喻失效嘅地方**：銀行嘅通知係逐筆獨立嘅，唔使 aggregation；data 世界嘅難題係要喺一條未完嘅流上面做**aggregation**（每個鐘嘅總額、每個 user 嘅 session），而遲到嘅 event 會令已經報咗出去嘅數字變錯。',
          en: 'Batch is the monthly statement: once a month, exactly right and cheap, but mid-month you do not know what you have spent. Streaming is the notification that pops up at every card tap. Micro-batch is the app balance refreshed hourly. **Where it breaks**: bank notifications are independent per transaction and need no aggregation; the hard part in data is **aggregating** over a stream that never ends (totals per hour, sessions per user), where a late event makes a number you already reported wrong.',
        },
        bridge: {
          zh: '你已經做緊 streaming：webhook 同 queue consumer 就係逐件 event 處理。你亦都遇過佢嘅三個經典問題：**重複**（webhook retry，所以 handler 要 idempotent）、**亂序**（`payment.succeeded` 早過 `payment.created` 到）、**遲到**（對方系統 down 咗兩個鐘之後一次過補發）。stream processing engine 只係將呢三個問題嘅解法（dedup、按 event time 分 window、watermark）變成框架功能。Token streaming 就唔係呢度講嘅 streaming：嗰個只係一個回應分段傳送。',
          en: 'You already do streaming: webhooks and queue consumers process events one at a time. You have also met its three classic problems: **duplicates** (webhook retries, so handlers must be idempotent), **out-of-order** delivery (`payment.succeeded` arriving before `payment.created`), and **lateness** (the other system was down for two hours and then replayed everything). A stream-processing engine simply turns the fixes for those three (de-duplication, windowing by event time, watermarks) into framework features. Token streaming is not this kind of streaming: that is one response delivered in chunks.',
        },
        widget: 'foundations/batchstream',
        example: {
          zh: '港匯支付 [!illus] 三個用例，三個答案：(1) **fraud 攔截**要喺 authorization 嗰幾百毫秒內決定，遲一分鐘就已經蝕咗錢 → streaming；(2) **merchant dashboard** 顯示今日 sales，遲五分鐘冇人介意 → micro-batch；(3) **同銀行 reconciliation 同監管報告**要嘅係完整同可以重現，唔係快 → 每晚 batch。將三樣都做成 streaming 係最常見嘅過度設計。',
          en: 'Three HarbourPay [!illus] use cases, three answers: (1) **fraud blocking** must decide within the few hundred milliseconds of authorisation, and a minute late means money already lost → streaming; (2) the **merchant dashboard** showing today’s sales can be five minutes behind without anyone caring → micro-batch; (3) **bank reconciliation and regulatory reporting** need completeness and reproducibility, not speed → nightly batch. Building all three as streaming is the most common over-engineering.',
        },
        why: {
          zh: '因為有啲決定嘅價值會隨時間急跌：fraud、庫存、動態 pricing、機器故障預警、個人化推薦。但大部分 report 唔係咁。識得分邊啲值得為新鮮度俾錢，係 architecture 師同 sales 之間最有價值嘅一條問題：「**如果呢個數字新鮮咗一個鐘，邊個會做一個唔同嘅決定？**」',
          en: 'Because the value of some decisions decays sharply with time: fraud, inventory, dynamic pricing, failure prediction, personalisation. Most reporting is not like that. Knowing which decisions deserve paying for freshness is the single most valuable question between an architect and a seller: “**if this number were an hour fresher, who would decide differently?**”',
        },
        relates: [
          { label: { zh: 'Data ingestion', en: 'Data ingestion' }, note: { zh: 'CDC 同 event 流提供 streaming 輸入；每晚 file 只可以 batch。', en: 'CDC and event streams supply streaming input; nightly files can only be batch.' } },
          { label: 'Idempotency', note: { zh: 'Retry 同重播一定會有，所以兩種模式都要靠 idempotent 寫入先至唔會重複。', en: 'Retries and replays are certain, so both modes depend on idempotent writes to avoid duplicates.' } },
          { label: { zh: 'Module 2', en: 'Module 2' }, note: { zh: '喺 Google Cloud：Pub/Sub（event 匯流）+ Dataflow（Apache Beam engine，batch 同 streaming 用同一套 model）；BigQuery 亦有 continuous queries。', en: 'On Google Cloud: Pub/Sub (event bus) + Dataflow (an Apache Beam runner with one model for batch and streaming); BigQuery also has continuous queries.' }, href: '/gcp/products/pipelines/' },
        ],
        misconceptions: [
          { wrong: { zh: '「real-time 一定好過 batch。」', en: '“Real-time is always better than batch.”' }, right: { zh: 'Streaming pipeline 要 24×7 開住、要有人 on-call、邏輯改動難測試、重算歷史麻煩。如果冇決定因為新鮮度而改變，你只係買咗一個更貴、更易壞嘅月結單。', en: 'A streaming pipeline runs 24×7, needs someone on call, is harder to test when logic changes and awkward to recompute historically. If no decision changes with freshness, you have bought a dearer and more fragile monthly statement.' } },
          { wrong: { zh: '「Exactly-once 即係每件 event 只會被處理一次。」', en: '“Exactly-once means each event is processed only once.”' }, right: { zh: '實際意思係：event 可能被處理多過一次（失敗 retry），但**結果只會被提交一次** [!fact]。而且只限 engine 管到嘅範圍：你喺處理過程中 call 外部 API（send email、扣款），嗰個副作用可以發生多次 [!fact]，要靠對方嘅 idempotency key。', en: 'What it really means: an event may be processed more than once (retries after failure), but **its result is committed only once** [!fact]. And only within what the engine controls: an external API call made during processing (sending an email, charging a card) can happen several times [!fact] and needs the other side’s idempotency key.' } },
          { wrong: { zh: '「Streaming 嘅數字就係最終數字。」', en: '“A streaming number is the final number.”' }, right: { zh: 'Streaming 俾你嘅係「到目前為止」嘅數字。Exactly-once 保證準確，唔保證**完整**：遲過容許範圍嘅 event 會被丟棄 [!fact]。所以好多公司會用 streaming 出 real-time 數字，再用 batch 喺第二日出對過數嘅定案數字。', en: 'Streaming gives you the number “so far”. Exactly-once guarantees accuracy, not **completeness**: events later than the allowed bound are dropped [!fact]. Many firms therefore publish a streaming number for immediacy and a reconciled batch number the next day as the figure of record.' } },
        ],
        levels: {
          l100: { zh: 'Batch = 定時一次過計，平同穩；streaming = 一有 data 就計，新鮮但貴。只為會因為新鮮而改變嘅決定俾 streaming 嘅錢。', en: 'Batch = computed in one go on a schedule, cheap and steady; streaming = computed as data arrives, fresh but costly. Pay for streaming only where freshness changes a decision.' },
          l200: {
            zh: '- **三個維度**：latency（新鮮度）、cost（長開 compute vs 行完即熄）、complexity（狀態、亂序、重算）。\n- **Event time vs processing time**：aggregation 應該按 event 發生時間，唔係到達時間，否則遲到嘅 event 會被計入錯嘅時段。\n- **Window**：將無邊界嘅流切成有限嘅一格格先可以 aggregation。Fixed（每個鐘一格）、sliding（每 5 分鐘計過去一個鐘，會重疊）、session（按 user 活動嘅間隔切）[!fact]。\n- **Late data**：要決定等幾耐。等得耐啲更準但更遲出結果、要保留更多 state。\n- **Micro-batch** 係好多團隊嘅務實選擇：分鐘級新鮮度，用返 batch 嘅工具同思維。 [!conv]',
            en: '- **Three dimensions**: latency (freshness), cost (always-on compute vs run-and-stop), complexity (state, disorder, recomputation).\n- **Event time vs processing time**: aggregate by when events happened, not when they arrived, or late events land in the wrong period.\n- **Windows**: an unbounded stream must be cut into finite pieces before it can be aggregated. Fixed (one per hour), sliding (the past hour, every 5 minutes, overlapping), session (cut by gaps in a user’s activity) [!fact].\n- **Late data**: you must decide how long to wait. Waiting longer is more accurate but delays results and holds more state.\n- **Micro-batch** is the pragmatic choice for many teams: minute-level freshness with batch tools and batch thinking. [!conv]',
          },
          l300: {
            zh: '- **Watermark**：engine 對「event time 去到邊」嘅估計，即係「我相信早過呢個時間嘅 event 應該到齊」[!fact]。Watermark 過咗 window 尾，window 就可以出結果；之後先到嘅就係 late data。\n- **Allowed lateness**：window 關咗之後再等幾耐。Apache Beam 預設係 0，即係遲到就丟 [!fact]。設長啲就要保留更耐嘅 state（memory／storage 成本）。\n- **Trigger**：決定幾時出結果：可以 window 未完就出早期估算，遲到 data 到咗再出修正 [!fact]。downstream 要識處理「同一個 window 出多過一次結果」。\n- **Exactly-once 嘅實現**：at-least-once 傳遞 + dedup 或者 transaction 式提交。Sink 要係 idempotent 或者支援 transaction 先至成立；source 要可以重播（有 offset）[!fact]。\n- **State**：aggregation、join、dedup 都要 engine 記住嘢。State 大咗，checkpoint 慢、重啟慢、成本高；stream-stream join 要為兩邊都保留一段時間嘅 data。\n- **Backpressure 同 lag**：downstream 慢過 upstream，佇列就會積壓。監察 metric 係 consumer lag／data 新鮮度，唔係 CPU。\n- **重算**：邏輯改咗要重跑歷史，streaming 要由匯流重播（保留期夠唔夠？）或者另外行一條 batch。',
            en: '- **Watermark**: the engine’s estimate of how far event time has progressed, i.e. “I believe events earlier than this have arrived” [!fact]. When it passes a window’s end the window can emit; anything arriving after is late data.\n- **Allowed lateness**: how long to keep a window open after it closes. In Apache Beam the default is zero, so late data is dropped [!fact]. A longer setting keeps state for longer (memory and storage cost).\n- **Triggers**: decide when results are emitted: an early estimate before the window ends, then a correction when late data arrives [!fact]. Downstream must cope with more than one result for the same window.\n- **How exactly-once is achieved**: at-least-once delivery + de-duplication or transactional commits. It holds only if the sink is idempotent or transactional and the source is replayable (has offsets) [!fact].\n- **State**: aggregations, joins and de-duplication all need the engine to remember things. Large state means slow checkpoints, slow restarts and higher cost; a stream-to-stream join retains a period of data for both sides.\n- **Backpressure and lag**: when downstream is slower than upstream the queue builds. The metric to watch is consumer lag or data freshness, not CPU.\n- **Recomputation**: when logic changes and history must be re-run, streaming replays from the bus (is retention long enough?) or runs a separate batch job.',
          },
        },
        money: {
          google: { zh: 'Streaming pipeline 係長開嘅 compute，按 vCPU-鐘同處理量持續 billing，所以同樣嘅 data 量，streaming 嘅 consumption 通常明顯高過 batch [!assume]。佢亦都係一個「黐身」嘅 workload：業務一旦依賴 real-time，好少會熄。', en: 'A streaming pipeline is always-on compute billed continuously per vCPU-hour and volume, so for the same data volume streaming consumption is usually clearly higher than batch [!assume]. It is also a sticky workload: once the business depends on real time, it is rarely switched off.' },
          partner: { zh: 'Streaming 係高技術門檻、高 unit price 嘅工作（設計 window／state、壓力測試、on-call 運維），亦都係最容易超支嘅 fixed-price 項目。負責任嘅 partner 會先挑戰「係咪真係需要 real-time」。 [!conv]', en: 'Streaming is high-skill, high-rate work (window and state design, load testing, on-call operations) and also the fixed-price project most likely to overrun. A responsible partner first challenges whether real time is truly needed. [!conv]' },
        },
        say: 'Before we design anything real-time I would ask which decision changes if the data is five minutes old instead of a day old. Fraud blocking needs streaming; most dashboards are fine on micro-batch; reconciliation should stay batch because it needs completeness, not speed.',
        check: {
          q: { zh: '一個 streaming pipeline 按「到達時間」每個鐘計 sales 額。某晚 upstream 故障兩個鐘，之後一次過補發。Dashboard 會出現乜事？', en: 'A streaming pipeline totals sales per hour by arrival time. One evening an upstream outage lasts two hours and then everything is replayed at once. What does the dashboard show?' },
          options: [
            { zh: '冇影響，總數啱就得', en: 'Nothing; the total is still right' },
            { zh: '故障嗰兩個鐘顯示近乎零，補發嗰個鐘出現一個假嘅高峰；應該按 event time 分 window，並容許遲到', en: 'The two outage hours show near zero and the replay hour shows a false spike; windows should be by event time with allowed lateness' },
            { zh: '所有 data 都會被丟棄', en: 'All the data is dropped' },
            { zh: 'Engine 會自動偵測並修正', en: 'The engine detects and corrects it automatically' },
          ],
          answer: 1,
          explain: { zh: '呢個就係 processing time 同 event time 嘅分別。喺 simulator 揀 streaming，睇吓虛線（遲到 event）落喺邊個 window。', en: 'This is the difference between processing time and event time. In the simulator choose streaming and see which window the dashed (late) events fall into.' },
        },
      },
    },
    {
      t: 'matrix',
      m: {
        title: { zh: '三種處理模式對照', en: 'Three processing modes compared' },
        cols: [{ zh: '比較項', en: 'Dimension' }, 'Batch', 'Micro-batch', 'Streaming'],
        rows: [
          { head: { zh: '新鮮度', en: 'Freshness' }, cells: [{ zh: '鐘 – 日', en: 'Hours to a day' }, { zh: '秒 – 分鐘', en: 'Seconds to minutes' }, { zh: '毫秒 – 秒', en: 'Milliseconds to seconds' }] },
          { head: { zh: 'Compute', en: 'Compute' }, cells: [{ zh: '行完即熄；可以用平價嘅閒時 capacity', en: 'Runs and stops; can use cheap off-peak capacity' }, { zh: '頻密短 job；每次有啟動成本', en: 'Frequent short jobs; start-up overhead each time' }, { zh: '長開；最少一組 worker 24×7', en: 'Always on; at least one set of workers 24×7' }] },
          { head: { zh: '遲到 data', en: 'Late data' }, cells: [{ zh: '當日內自然計埋；跨日要重跑', en: 'Absorbed within the day; across days needs a re-run' }, { zh: '下一次 run 重算受影響嘅時段', en: 'The next run recomputes affected periods' }, { zh: '要明確設計：watermark、allowed lateness、修正輸出', en: 'Must be designed explicitly: watermark, allowed lateness, corrections' }] },
          { head: { zh: '出錯後修復', en: 'Recovery from errors' }, cells: [{ zh: '最易：重跑嗰一日', en: 'Easiest: re-run that day' }, { zh: '易：重跑嗰段時間', en: 'Easy: re-run that interval' }, { zh: '最難：由匯流重播，或者另開 batch 補', en: 'Hardest: replay from the bus or patch with a separate batch' }] },
          { head: { zh: '典型用例', en: 'Typical uses' }, cells: [{ zh: '財務結算、監管報告、model training', en: 'Financial close, regulatory reports, model training' }, { zh: '營運 dashboard、近 real-time CDC 同步', en: 'Operational dashboards, near-real-time CDC sync' }, { zh: 'Fraud 攔截、real-time 個人化、IoT 警報', en: 'Fraud blocking, real-time personalisation, IoT alerts' }] },
        ],
        caption: { zh: '經驗之談 [!conv]：由 batch 開始，有具體決定需要先升級去 micro-batch，真係要秒級先用 streaming。', en: 'Rule of thumb [!conv]: start with batch, move to micro-batch when a specific decision needs it, and reserve streaming for genuine second-level needs.' },
      },
    },

    { t: 'h', id: 'pipeline-section', text: { zh: '四、pipeline 本身：可靠性先係產品', en: '4 · The pipeline itself: reliability is the product' } },
    {
      t: 'concept',
      c: {
        id: 'data-pipeline',
        title: { zh: 'Data pipeline', en: 'Data pipeline' },
        en: 'Data pipeline',
        oneLine: { zh: '一連串自動化步驟，將 data 由源頭搬到目的地並逐步加工；佢嘅 quality 唔係睇順利嗰陣幾快，而係睇出事嗰陣可唔可以 security 重跑。', en: 'An automated series of steps that moves data from sources to destinations and refines it along the way; its quality is measured not by speed on a good day but by whether it can be safely re-run on a bad one.' },
        plain: {
          zh: 'Pipeline 一定會失敗：源頭遲交、API 超時、schema 變咗、有人 deployment 咗有 bug 嘅邏輯。所以設計 pipeline 有三個核心概念：\n\n- **Idempotency（冪等）**：同一個步驟用同一個輸入行一次同行十次，結果一樣。做法係「覆寫一個 partition」或者「按主鍵 MERGE」，而唔係盲目 `INSERT`。有咗呢個特性，「失敗就重跑」先至 security。\n- **Backfill（回填）**：為一段過去嘅時間重新行 pipeline。原因可以係修正 bug、加咗新欄、新 data source 要補歷史。前提係 raw data 留低咗、步驟係 idempotent、而且每次 run 清楚知道自己負責邊一段時間。\n- **失敗處理**：暫時性錯誤自動 retry （加 backoff）；壞紀錄隔離去 dead-letter 而唔係拖死成批；data quality 檢查唔過就停低，唔好將壞 data 推去 downstream；有人收到警報。',
          en: 'Pipelines will fail: the source delivers late, an API times out, a schema changes, someone deploys buggy logic. Pipeline design therefore rests on three ideas:\n\n- **Idempotency**: running a step once or ten times with the same input gives the same result. The technique is “overwrite a partition” or “MERGE on the primary key”, never a blind `INSERT`. Only then is “re-run on failure” safe.\n- **Backfill**: re-running the pipeline for a past period. Reasons: fixing a bug, adding a column, loading history for a new source. Preconditions: raw data was kept, steps are idempotent, and every run knows exactly which time slice it owns.\n- **Failure handling**: transient errors retry automatically (with backoff); bad records are quarantined to a dead-letter location rather than killing the batch; a failed data-quality check stops the run instead of pushing bad data downstream; and a human gets alerted.',
        },
        analogy: {
          zh: '一條有品質檢查站嘅生產線。好嘅生產線唔係永遠唔停，而係停咗之後可以由停嗰個位 security 重開，唔會將半製成品當成品出貨，亦唔會同一件貨出兩次。**比喻失效嘅地方**：工廠嘅壞貨可以回收銷毀；壞 data 一去咗 dashboard、匯出咗俾 regulator 或者被 model 學咗，就收唔返。所以 data pipeline 嘅檢查要放喺發佈之前，而唔係之後。',
          en: 'A production line with inspection stations. A good line is not one that never stops; it is one that can restart safely from where it stopped, never ships half-finished goods as finished, and never ships the same item twice. **Where it breaks**: a factory can recall and destroy bad goods; bad data that reached a dashboard, a regulator’s inbox or a model’s training set cannot be recalled. So data checks belong before publication, not after.',
        },
        bridge: {
          zh: '**Idempotency 你一早識**：支付 API 嘅 `Idempotency-Key` 就係為咗「retry 唔會扣兩次錢」。Webhook 係 at-least-once，所以你個 handler 用 event ID dedup。data pipeline 係同一個原則搬去表嘅層面：`INSERT` 好似冇 idempotency key 嘅扣款，`MERGE ON key` 或者覆寫 partition 就好似有。Backfill 就好似對一段時間嘅 webhook 做 replay；dead-letter queue 你亦用過。',
          en: '**You already know idempotency**: the `Idempotency-Key` on a payments API exists so a retry does not charge twice. Webhooks are at-least-once, so your handler de-duplicates on event ID. Data pipelines apply the same principle at table level: an `INSERT` is a charge with no idempotency key; `MERGE ON key` or a partition overwrite is one with it. A backfill is like replaying webhooks for a period, and you have used dead-letter queues too.',
        },
        flow: {
          title: { zh: '一條設計得好嘅每日 pipeline', en: 'A well-designed daily pipeline' },
          cols: [
            { label: { zh: 'Ingestion', en: 'Ingest' }, nodes: [{ id: 'land', label: { zh: '落地 raw', en: 'Land raw' }, sub: 'dt=2026-12-11', kind: 'ingest', note: { zh: '每次 run 只負責一個清楚嘅時間片（呢度係一日）。重跑 12 月 11 日只會影響呢個 partition。', en: 'Each run owns one explicit time slice (here, one day). Re-running 11 December touches only that partition.' } }] },
            { label: { zh: '檢查', en: 'Check' }, nodes: [
              { id: 'dq', label: { zh: 'Quality 檢查', en: 'Quality checks' }, sub: { zh: '行數、NULL、重複', en: 'counts, nulls, dupes' }, kind: 'gov', note: { zh: '例如：行數同源頭對唔對、主鍵有冇重複、金額有冇 NULL、同琴日比有冇異常跌幅。唔過就停。', en: 'For example: do row counts match the source, are primary keys unique, are amounts non-null, is there an abnormal drop versus yesterday. Fail = stop.' } },
              { id: 'dlq', label: 'Dead-letter', sub: { zh: '壞紀錄隔離', en: 'bad records' }, kind: 'neutral', note: { zh: '解析唔到嘅紀錄放埋一邊等人睇，其餘 99.9% 照行。', en: 'Unparseable records are set aside for a human while the other 99.9% proceed.' } },
            ] },
            { label: { zh: 'Transformation', en: 'Transform' }, nodes: [{ id: 'tr', label: { zh: '覆寫 partition', en: 'Overwrite partition' }, sub: { zh: '或 MERGE by key', en: 'or MERGE by key' }, kind: 'transform', note: { zh: 'Idempotent 寫法：先刪後寫同一個 partition （原子地），或者按主鍵 MERGE。行幾多次結果都一樣。', en: 'The idempotent write: atomically replace the same partition, or MERGE on the primary key. Any number of runs yields the same result.' } }] },
            { label: { zh: '發佈', en: 'Publish' }, nodes: [{ id: 'pub', label: { zh: '對外嘅表', en: 'Published table' }, sub: { zh: '原子切換', en: 'atomic swap' }, kind: 'analytics', note: { zh: '使用者只會見到「舊版本」或者「新版本」，唔會見到寫到一半。上一章嘅 snapshot 機制就係做呢樣嘢。', en: 'Consumers see either the old version or the new one, never a half-written state. The snapshot mechanism from the last chapter does exactly this.' } }] },
          ],
          edges: [{ from: 'land', to: 'dq', animated: true }, { from: 'dq', to: 'dlq', dashed: true }, { from: 'dq', to: 'tr', animated: true }, { from: 'tr', to: 'pub', animated: true }],
        },
        example: {
          zh: '港匯支付 [!illus] 發現過去三個星期嘅「淨收入」計錯咗：退款被計咗兩次。因為 raw 留低咗、transformation 係按日覆寫 partition，修正方法係改一行 SQL，再對嗰 21 日做 backfill，兩個鐘搞掂，dashboard 上嘅歷史數字自動更正。如果當初係用 `INSERT` 逐日追加，backfill 會令每一日都重複，要人手逐日清。',
          en: 'HarbourPay [!illus] discovers that “net revenue” has been wrong for three weeks: refunds were counted twice. Because raw was kept and transforms overwrite daily partitions, the fix is one changed line of SQL and a backfill of those 21 days, done in two hours, with historical dashboard numbers corrected automatically. Had the pipeline appended with `INSERT` each day, the backfill would have duplicated every day and required manual cleanup.',
        },
        why: {
          zh: '因為業務對 data platform 嘅信任係靠「每朝個數都啱、都準時」累積返嚟，一次錯就要好耐先補得返。而 data engineering 團隊嘅時間，大部分唔係用喺寫新 pipeline，而係用喺處理舊 pipeline 嘅故障。Idempotent 同可以 backfill 嘅設計，直接決定呢個運維成本。',
          en: 'Because the business’s trust in a data platform accrues from numbers being right and on time every morning, and one bad day takes a long time to repair. And most data-engineering time goes not on new pipelines but on failures in old ones. Idempotent, backfillable design directly sets that operating cost.',
        },
        relates: [
          { label: { zh: 'Data orchestration', en: 'Orchestration' }, note: { zh: 'Pipeline 定義「做乜」，orchestration 器負責「幾時做、失敗點算」。', en: 'The pipeline defines what to do; the orchestrator handles when, and what happens on failure.' } },
          { label: 'Iceberg snapshots', note: { zh: '原子 commit 同 time travel 令「發佈」同「回滾」變得簡單。', en: 'Atomic commits and time travel make “publish” and “roll back” simple.' }, href: '/gcp/foundations/storage/#open-table-format' },
          { label: { zh: 'Data quality', en: 'Data quality' }, note: { zh: '檢查規則同 SLA 屬於 governance 一章。', en: 'Check rules and SLAs belong to the governance chapter.' }, href: '/gcp/foundations/governance/' },
        ],
        misconceptions: [
          { wrong: { zh: '「pipeline 行完冇報錯 = data 啱。」', en: '“The pipeline finished without errors, so the data is right.”' }, right: { zh: '最危險嘅故障係靜默嘅：源頭只交咗一半行數、某欄突然全部 NULL、匯率表冇更新。Job 成功，數字錯。所以要檢查 data 本身（行數、新鮮度、分佈），唔止檢查 job 狀態。', en: 'The most dangerous failures are silent: the source delivered half the rows, a column is suddenly all NULL, the FX table did not refresh. The job succeeds and the number is wrong. Check the data itself (volume, freshness, distribution), not only job status.' } },
          { wrong: { zh: '「失敗咗重跑一次就得。」', en: '“If it fails, just run it again.”' }, right: { zh: '只有 idempotent 嘅步驟先可以咁做。非 idempotent 嘅 pipeline 行到一半失敗再重跑，前半段嘅 data 就會重複，呢個係重複計收入嘅最常見原因。', en: 'Only for idempotent steps. A non-idempotent pipeline that fails halfway and is re-run duplicates the first half, the most common cause of double-counted revenue.' } },
        ],
        levels: {
          l100: { zh: '將 data 由業務系統自動送到 report 同 AI 嘅「生產線」。好壞在於出事時可唔可以快速、security 噉修復。', en: 'The production line that carries data from business systems to reports and AI automatically. What makes it good is fast, safe repair when things go wrong.' },
          l200: { zh: '階段：ingestion → 落地 → 檢查 → transformation → 發佈。設計原則：每次 run 對應一個明確時間片；寫入要 idempotent（覆寫 partition／MERGE）；保留 raw 以便 backfill；暫時性錯誤自動 retry；壞紀錄入 dead-letter；發佈前做 quality 檢查；監察新鮮度同行數而唔止 job 成功。', en: 'Stages: ingest → land → check → transform → publish. Principles: each run maps to an explicit time slice; writes are idempotent (partition overwrite / MERGE); raw is retained for backfills; transient errors retry automatically; bad records go to dead-letter; quality checks gate publication; monitor freshness and volume, not just job success.' },
          l300: { zh: '(1) **邏輯日期 vs 執行時間**：一個 12 月 12 日凌晨行嘅 job 處理嘅係 12 月 11 日嘅 data；代碼入面用 `now()` 而唔係傳入嘅邏輯日期，backfill 就會全錯。(2) **遲到 data 同 partition**：按 event date partition，遲到嘅紀錄要重開舊 partition；常見做法係每次重算最近 N 日。(3) **Backfill 嘅成本同風險**：重算三年可以係一張好大嘅 compute bill，亦可能同正常 run 搶資源；要分批、限流。(4) **Schema 改動**：加欄係向後兼容；改名／改類型要「加新欄 → 雙寫 → migration downstream → 刪舊欄」。(5) **Data contract**：同源頭團隊講好 schema、新鮮度同通知機制，將「人哋靜靜雞改欄」由事故變成流程。 [!conv] (6) **retry 風暴**：無限 retry 加冇 backoff，可以將一個細故障放大到打爆源頭 API。', en: '(1) **Logical date vs execution time**: a job running in the small hours of 12 December processes data for 11 December; code that calls `now()` instead of the logical date passed in makes every backfill wrong. (2) **Late data and partitions**: when partitioning by event date, late records reopen old partitions; a common pattern recomputes the last N days on every run. (3) **Backfill cost and risk**: recomputing three years can be a large compute bill and can starve regular runs; batch it and throttle it. (4) **Schema changes**: adding a column is backward compatible; renames and type changes need “add new → dual-write → migrate consumers → drop old”. (5) **Data contracts**: agree schema, freshness and change notification with source teams, turning “someone quietly changed a column” from an incident into a process. [!conv] (6) **Retry storms**: unbounded retries without backoff can amplify a small fault into taking down the source API.' },
        },
        money: {
          partner: { zh: 'Pipeline 開發係 data 項目入面人日最多嘅部分；go-live 後嘅運維（監察、修復、schema 變動）係 managed service contract 嘅主要內容。可靠性設計做得好唔好，直接決定 fixed-price 項目同 managed service 嘅 margin。 [!conv]', en: 'Pipeline development is where most person-days in a data project go; post-launch operations (monitoring, fixes, schema changes) are the bulk of managed-service contracts. How well reliability was designed directly sets the margin on fixed-price work and managed services. [!conv]' },
        },
        say: 'I judge a pipeline by its bad days: every step should be idempotent so a re-run cannot double-count, raw data is kept so we can backfill after a logic fix, and quality checks stop bad data before it is published.',
        check: {
          q: { zh: '一條 pipeline 每日用 `INSERT INTO daily_revenue SELECT … WHERE date = 昨日`。某晚行到一半失敗，值班同事重跑咗一次。第二朝會見到乜？', en: 'A pipeline runs `INSERT INTO daily_revenue SELECT … WHERE date = yesterday` each day. One night it fails halfway and the on-call engineer re-runs it. What appears next morning?' },
          options: [
            { zh: '正確嘅收入', en: 'Correct revenue' },
            { zh: '部分或者全部收入被計咗兩次，因為 INSERT 唔係 idempotent；應該改成覆寫嗰一日嘅 partition 或者按鍵 MERGE', en: 'Some or all revenue counted twice, because INSERT is not idempotent; switch to overwriting that day’s partition or MERGE on a key' },
            { zh: '乜都冇，因為表被鎖住', en: 'Nothing, because the table is locked' },
            { zh: 'Database 會自動 dedup', en: 'The database de-duplicates automatically' },
          ],
          answer: 1,
          explain: { zh: '分析型 database 通常唔會幫你強制主鍵唯一。「重跑 security」一定要設計出嚟。', en: 'Analytical databases generally do not enforce primary-key uniqueness for you. “Safe to re-run” has to be designed in.' },
        },
      },
    },

    { t: 'h', id: 'transform-section', text: { zh: '五、transformation：由原始 data 到業務數字', en: '5 · Transformation: from raw data to business numbers' } },
    {
      t: 'concept',
      c: {
        id: 'data-transformation',
        title: { zh: 'Data transformation', en: 'Data transformation' },
        en: 'Data transformation',
        oneLine: { zh: '將原樣落地嘅 data 一層一層清洗、對齊、合併，最後砌成業務直接用得、定義一致嘅表。', en: 'Cleaning, conforming and combining as-landed data layer by layer until it becomes tables with consistent definitions that the business can use directly.' },
        plain: {
          zh: '通常分三層，名可以唔同，意思一樣：\n\n- **原始層（staging／raw／bronze）**：同源頭一模一樣，只加 ingestion 時間同來源標記。唔改、唔刪。\n- **清洗層（cleaned／silver）**：統一類型同時區、dedup、將唔同系統嘅同一個客對齊、修正已知問題。每個業務實體（客戶、transaction、產品）一張可信嘅表。\n- **業務層（marts／gold）**：按用途砌好嘅表：財務嘅收入表、市場部嘅客戶分層、風控嘅 feature 表。業務定義（「活躍客戶」點計）就係寫喺呢度。\n\nBronze／silver／gold 呢套叫法叫 **medallion architecture**，由 Databricks 推廣 [!fact]，而家各家都通用。',
          en: 'Usually three layers; the names vary, the idea does not:\n\n- **Raw (staging / raw / bronze)**: identical to the source, plus ingestion time and a source marker. Never edited or deleted.\n- **Cleaned (cleaned / silver)**: types and time zones unified, duplicates removed, the same customer matched across systems, known issues corrected. One trusted table per business entity (customer, transaction, product).\n- **Business (marts / gold)**: tables built for a purpose: finance’s revenue table, marketing’s customer segments, risk’s feature table. Business definitions (how “active customer” is counted) live here.\n\nThe bronze / silver / gold naming is the **medallion architecture**, popularised by Databricks [!fact] and now used generically.',
        },
        analogy: {
          zh: '煉油：原油（bronze）乜都有但直接用唔到；提煉成標準嘅基礎油品（silver）；再按用途調配成航空燃油、汽油、潤滑油（gold）。**比喻失效嘅地方**：原油煉完就冇咗；raw data 係永久保留嘅，而且隨時可以用新配方由頭再煉過一次，呢個「可以重建」嘅特性係成個設計嘅重點。',
          en: 'Oil refining: crude (bronze) contains everything and is useless directly; it is refined into standard base products (silver), then blended for a purpose into jet fuel, petrol, lubricants (gold). **Where it breaks**: crude is consumed by refining; raw data is kept forever and can be re-refined from scratch with a new recipe at any time. That rebuildability is the point of the whole design.',
        },
        bridge: {
          zh: '同你個 codebase 一樣分層：raw = 第三方 API 回嚟嘅 JSON 原文；silver = 你嘅 domain model（validated、typed）；gold = 俾前端用嘅 view model／BFF response。SQL transformation 工具（dbt 一類）做嘅事，就係將軟件工程嘅習慣搬入 SQL：每個 model 一個 file、放 git、有 code review、有測試、有 CI，依賴關係自動排成一個 DAG。對 LLM agent 嚟講，gold 層連埋佢嘅 column 描述，就係 text-to-SQL 最需要嘅 context。',
          en: 'It is layered like your codebase: raw = the JSON a third-party API returned, verbatim; silver = your domain model (validated, typed); gold = the view model or BFF response for the front end. SQL transformation tools (dbt and its kind) bring software-engineering habits to SQL: one file per model, in git, code-reviewed, tested, run in CI, with dependencies resolved into a DAG automatically. For an LLM agent, the gold layer plus its column descriptions is exactly the context text-to-SQL needs most.',
        },
        flow: {
          title: { zh: 'Medallion 分層，同一張 star schema', en: 'Medallion layers, ending in a star schema' },
          cols: [
            { label: 'Bronze', nodes: [
              { id: 'b1', label: 'raw.ledger', sub: { zh: 'CDC 變更紀錄', en: 'CDC change rows' }, kind: 'store' },
              { id: 'b2', label: 'raw.merchants', sub: { zh: 'CRM 匯出', en: 'CRM export' }, kind: 'store' },
              { id: 'b3', label: 'raw.fx_rates', sub: { zh: '每日 file', en: 'daily file' }, kind: 'store' },
            ] },
            { label: 'Silver', nodes: [
              { id: 's1', label: 'transactions', sub: { zh: 'Dedup、統一幣值', en: 'de-duped, one currency' }, kind: 'transform', note: { zh: '每筆 transaction 一行；時間統一做 UTC；金額用當日匯率轉成港元；CDC 嘅重複 event 已經合併。', en: 'One row per transaction; timestamps in UTC; amounts converted to HKD at the day’s rate; duplicate CDC events merged.' } },
              { id: 's2', label: 'merchants', sub: { zh: '對齊 ID', en: 'matched IDs' }, kind: 'transform' },
            ] },
            { label: 'Gold', nodes: [
              { id: 'f', label: 'fact_payments', sub: { zh: 'Fact table：每筆 transaction', en: 'fact: one per payment' }, kind: 'analytics', note: { zh: 'Fact table：記錄「發生咗乜」。數值欄（金額、手續費）加指向各個維度嘅鍵。行數最多。', en: 'The fact table: records what happened. Numeric measures (amount, fee) plus keys pointing to each dimension. By far the most rows.' } },
              { id: 'd1', label: 'dim_merchant', sub: { zh: '維度：merchant', en: 'dimension: merchant' }, kind: 'analytics', note: { zh: 'Dimension table：描述「邊個、乜嘢、邊度」。行數少，column 多（行業、地區、客戶經理）。', en: 'A dimension table: describes who, what, where. Few rows, many descriptive columns (industry, region, account manager).' } },
              { id: 'd2', label: 'dim_date', sub: { zh: '維度：日期', en: 'dimension: date' }, kind: 'analytics' },
            ] },
            { label: { zh: '使用', en: 'Use' }, nodes: [{ id: 'u1', label: { zh: '收入 dashboard', en: 'Revenue dashboard' }, kind: 'app' }, { id: 'u2', label: { zh: 'AI agent 問數', en: 'AI data agent' }, kind: 'ai' }] },
          ],
          edges: [
            { from: 'b1', to: 's1' }, { from: 'b3', to: 's1' }, { from: 'b2', to: 's2' },
            { from: 's1', to: 'f' }, { from: 's2', to: 'd1' }, { from: 'd1', to: 'f', dashed: true }, { from: 'd2', to: 'f', dashed: true },
            { from: 'f', to: 'u1' }, { from: 'f', to: 'u2' },
          ],
        },
        example: {
          zh: '**Dimensional modelling（維度建模）兩段講晒。** 將業務過程拆成兩類表。**fact table （fact）**記錄發生咗嘅 event 同佢嘅數值：每筆支付一行，有金額、手續費，同埋幾個外鍵。**dimension table （dimension）**描述 event 嘅背景：merchant、客戶、日期、產品，每張都係又闊又細。fact table 喺中間、dimension table 圍住佢，畫出嚟似一粒星，所以叫 **star schema**。業務問題差唔多都係「某個數值，按某啲維度切」：`SUM(amount) GROUP BY merchant.industry, date.month`。\n\n建模最重要嘅決定係 **grain（granularity）**：fact table 嘅一行代表乜？一筆 transaction、一張訂單入面嘅一件貨、定係一個帳戶一日嘅餘額？granularity 定錯，之後所有嘢都要重做。第二個難題係維度會變：merchant 轉咗行業，舊 transaction 應該計入舊行業定新行業？呢個叫 slowly changing dimension；常見做法係為維度保留歷史版本，每行有生效同失效日期。 [!conv]',
          en: '**Dimensional modelling in two paragraphs.** Split a business process into two kinds of table. A **fact table** records events that happened and their numbers: one row per payment, with amount, fee and a handful of foreign keys. **Dimension tables** describe the context of those events: merchant, customer, date, product, each wide and small. With the fact in the middle and dimensions around it the drawing looks like a star, hence **star schema**. Nearly every business question is “some measure, sliced by some dimensions”: `SUM(amount) GROUP BY merchant.industry, date.month`.\n\nThe most important modelling decision is the **grain**: what does one fact row represent? One transaction, one item within an order, or one account’s balance for one day? Get the grain wrong and everything after must be redone. The second hard problem is that dimensions change: a merchant switches industry, so do old payments count under the old industry or the new? This is the slowly changing dimension; the usual answer keeps historical versions of the dimension, each row with effective-from and effective-to dates. [!conv]',
        },
        why: {
          zh: '因為 raw data 係按**應用程式**嘅需要設計（正規化、為寫入優化、欄名係工程師改嘅），唔係按**業務問題**設計。冇 transformation 層，每個 analyst 都要自己由 15 張 table join 出「收入」，五個人會得出五個數。transformation 層嘅產品就係**一個定義、寫一次、人人共用**。',
          en: 'Because raw data is designed for the **application** (normalised, optimised for writes, columns named by engineers), not for **business questions**. Without a transform layer every analyst joins 15 tables to derive “revenue” and five people get five numbers. The product of the transform layer is **one definition, written once, shared by all**.',
        },
        relates: [
          { label: 'ETL vs ELT', note: { zh: '呢度講嘅分層就係 ELT 入面個 T。', en: 'The layers described here are the T of ELT.' } },
          { label: { zh: 'Semantic layer （semantic layer）', en: 'Semantic layer' }, note: { zh: 'Gold 之上再定義 metric （metric），等 BI 同 AI agent 用同一套計法。', en: 'Metrics defined on top of gold so that BI and AI agents use the same calculations.' }, href: '/gcp/foundations/governance/' },
          { label: { zh: 'Module 2', en: 'Module 2' }, note: { zh: 'Google Cloud 嘅 SQL transformation 工具係 Dataform（BigQuery 內建、免費，只計 BigQuery compute）；dbt 喺 BigQuery 上亦好普遍。', en: 'Google Cloud’s SQL transformation tool is Dataform (built into BigQuery and free; you pay only BigQuery compute); dbt is also common on BigQuery.' }, href: '/gcp/products/pipelines/' },
        ],
        misconceptions: [
          { wrong: { zh: '「有 AI 就唔使建模，叫 LLM 直接查 raw 表。」', en: '“With AI there is no need to model; let the LLM query raw tables.”' }, right: { zh: '啱啱相反。LLM 對住 300 張欄名似 `c_stat_cd2` 嘅 raw 表，會寫出語法啱、但業務意思錯嘅 SQL，而且每次錯得唔同。Agent 嘅準確度好大程度取決於有冇乾淨嘅 gold 層同清楚嘅 column 描述。 [!assume]', en: 'The opposite. Faced with 300 raw tables with columns like `c_stat_cd2`, an LLM writes SQL that is syntactically right and semantically wrong, differently each time. Agent accuracy depends heavily on a clean gold layer and clear column descriptions. [!assume]' } },
          { wrong: { zh: '「Medallion 係 Databricks 先有嘅功能。」', en: '“Medallion is a Databricks-only feature.”' }, right: { zh: '佢只係一個分層命名慣例，任何 warehouse 或者 lakehouse 都用得。同 staging／intermediate／marts 講嘅係同一樣嘢。', en: 'It is only a naming convention for layers, usable on any warehouse or lakehouse. Staging / intermediate / marts describes the same thing.' } },
          { wrong: { zh: '「層數越多越專業。」', en: '“More layers means more rigour.”' }, right: { zh: '每多一層就多一次 compute、多一段 latency、多一個可以出錯同要維護嘅位。三層係起點，唔係下限。', en: 'Every layer adds compute, latency and one more place to fail and maintain. Three layers is a starting point, not a minimum.' } },
        ],
        levels: {
          l100: { zh: '將雜亂嘅原始 data 整理成全公司共用、定義一致嘅業務表。「一個版本嘅事實」就係喺呢度造出嚟。', en: 'Turning messy raw data into shared business tables with consistent definitions. This is where the “single version of the truth” is manufactured.' },
          l200: { zh: '三層（bronze／silver／gold）；gold 通常用 star schema（事實 + 維度）。工具：SQL transformation 框架，每個 model 係一條 `SELECT`，框架負責建表、排次序、行測試、出文件同 lineage [!fact]。重點 trade-off：全量重建（簡單、貴）對 incremental （平、要處理遲到 data）；view（永遠最新、query 時先計）對 table（預先計好、要 scheduling 更新）。', en: 'Three layers (bronze / silver / gold); gold is usually a star schema (facts + dimensions). Tooling: SQL transformation frameworks in which each model is a `SELECT` and the framework handles table creation, ordering, tests, documentation and lineage [!fact]. Key trade-offs: full rebuild (simple, costly) vs incremental (cheap, must handle late data); view (always current, computed at query time) vs table (precomputed, needs scheduled refresh).' },
          l300: { zh: '(1) **Star schema 對 one big table**：columnar engine 上，將維度預先 join 入一張闊表 query 最快，但維度一改就要重建；star 靈活啲。好多團隊 gold 層兩樣都有。(2) **Slowly changing dimension type 2**：每個版本一行加生效區間；join fact table 要用「event 當時有效嘅版本」，寫錯就會靜靜雞用咗今日嘅屬性計舊數。(3) **Fan-out**：join 一對多嘅表再 `SUM`，數字會靜靜雞倍大；係收入報大數嘅頭號原因，要靠 granularity 測試捉。(4) **測試**：唯一性、非空、外鍵存在、accepted values、同源頭對總數。(5) **Entity resolution**：唔同系統嘅同一個客冇共同 ID，silver 層最難嘅就係呢步。(6) **semi-structured data**：JSON 可以原樣入 raw，喺 silver 先展開成欄。(7) **成本**：transformation 通常佔倉 compute bill 嘅大部分 [!assume]；incremental 化同 partition 係第一個優化位。', en: '(1) **Star schema vs one big table**: on columnar engines a wide table with dimensions pre-joined queries fastest but must be rebuilt whenever a dimension changes; a star is more flexible. Many teams keep both in gold. (2) **Slowly changing dimension type 2**: one row per version with a validity interval; joins to facts must pick the version valid at event time, or old numbers are silently computed with today’s attributes. (3) **Fan-out**: joining a one-to-many table and then `SUM`-ing silently inflates numbers; it is the top cause of over-reported revenue and is caught by grain tests. (4) **Tests**: uniqueness, not-null, referential integrity, accepted values, reconciliation of totals to the source. (5) **Entity resolution**: the same customer has no shared ID across systems; this is the hardest step in silver. (6) **Semi-structured data**: JSON can land as-is in raw and be flattened into columns in silver. (7) **Cost**: transformation usually accounts for most of the warehouse compute bill [!assume]; incremental models and partitioning are the first optimisation.' },
        },
        money: {
          google: { zh: 'Transformation 係 scheduling、每日重複嘅 compute，係倉 consumption 入面最穩定、最可預測嘅一塊，亦都係客人買 reservation capacity 嘅主要理由。', en: 'Transformation is scheduled, repeated daily compute: the steadiest and most predictable part of warehouse consumption and the main reason customers buy reserved capacity.' },
          partner: { zh: '呢度係 SI 行業知識值錢嘅地方：一套銀行或者保險業嘅標準 data model 同現成嘅 gold 層 model，可以當 IP 重用，將 T&M 人日變成可以重複賣嘅 accelerator。 [!conv]', en: 'This is where an SI’s industry knowledge is worth money: a standard banking or insurance data model with ready-made gold-layer models is reusable IP that turns T&M person-days into a repeatable accelerator. [!conv]' },
        },
        say: 'We land data raw, clean it once into trusted entities, and publish business marts as facts and dimensions. The point of that gold layer is one agreed definition of each metric, which matters even more now that AI agents are writing the SQL.',
        check: {
          q: { zh: '財務同 sales 部報嘅「上月收入」差 4%。兩邊都係由同一個倉攞數。最可能嘅根本原因同解決方法？', en: 'Finance and sales report last month’s revenue 4% apart, both from the same warehouse. Most likely root cause and fix?' },
          options: [
            { zh: '倉嘅 compute 有誤差，要換 engine', en: 'The warehouse computes inaccurately; change engines' },
            { zh: '兩邊各自由 raw／silver 寫自己嘅 SQL（退款、幣值、時區處理唔同）；應該喺 gold 層定義一個收入 fact table 同 metric，兩邊共用', en: 'Each side wrote its own SQL from raw / silver (handling refunds, currency and time zone differently); define one revenue fact table and metric in gold and have both use it' },
            { zh: 'CDC 漏咗 data', en: 'CDC lost data' },
            { zh: '應該轉用 streaming', en: 'They should move to streaming' },
          ],
          answer: 1,
          explain: { zh: '同一份 data、唔同定義，係最常見嘅「數字唔啱」。解法係建模同 governance，唔係技術升級。', en: 'Same data, different definitions: the commonest form of “the numbers do not match”. The fix is modelling and governance, not a technology upgrade.' },
        },
      },
    },

    { t: 'h', id: 'orchestration-section', text: { zh: '六、orchestration：邊個、幾時、之後點', en: '6 · Orchestration: who runs, when, and what next' } },
    {
      t: 'concept',
      c: {
        id: 'data-orchestration',
        title: { zh: 'Data orchestration', en: 'Data orchestration' },
        en: 'Data orchestration',
        oneLine: { zh: '一個指揮系統：知道所有任務之間嘅依賴關係，按時間表同次序觸發佢哋，失敗就 retry、通知，並且留低每次執行嘅紀錄。佢自己唔處理 data。', en: 'A control system that knows the dependencies between tasks, triggers them on schedule and in order, retries and alerts on failure, and keeps a record of every run. It processes no data itself.' },
        plain: {
          zh: '一條 pipeline 嘅步驟寫成一個 **DAG（directed acyclic graph，有向無環圖）**：每個節點係一個 task（「抽取訂單」「行 transformation」「更新 dashboard」），箭咀代表「呢個要等嗰個成功先行」。orchestration 器負責：\n\n- **scheduling**：每日 02:00、每個鐘、或者某個 file／表到咗就觸發。\n- **依賴**：upstream 成功先行 downstream；upstream 失敗，downstream 唔行。\n- **retry 同警報**：暫時性錯誤自動再試；試晒都唔得就通知人。\n- **紀錄**：每個 task 每次執行嘅狀態、時長、log；可以針對某一日重跑（backfill）。\n\n因為佢知道「邊個 task 讀乜、寫乜」，所以 **lineage（data lineage）** 係佢嘅副產品：呢個 dashboard 嘅數由邊幾 張 table、邊幾個 job 嚟。',
          en: 'A pipeline’s steps are written as a **DAG (directed acyclic graph)**: each node is a task (“extract orders”, “run transforms”, “refresh dashboard”) and each arrow means “this waits for that to succeed”. The orchestrator handles:\n\n- **Scheduling**: daily at 02:00, hourly, or triggered when a file or table arrives.\n- **Dependencies**: downstream runs only after upstream succeeds; if upstream fails, downstream does not run.\n- **Retries and alerts**: transient errors are retried automatically; if retries are exhausted a human is notified.\n- **Records**: status, duration and logs for every run of every task, with the ability to re-run a specific day (backfill).\n\nBecause it knows which task reads and writes what, **lineage** is a by-product: which tables and jobs a dashboard number came from.',
        },
        analogy: {
          zh: '樂團指揮：自己唔出聲，但決定邊個幾時入、邊個要等邊個。又或者地盤嘅判頭：唔親手砌磚，但知道水電要等間牆完成、油漆要等水電 acceptance。**比喻失效嘅地方**：指揮係 real-time 跟住音樂；orchestration 器大部分時間係瞓覺，到鐘或者有 event 先醒，所以佢唔適合用嚟做毫秒級、逐件 event 嘅處理，嗰啲係 streaming engine 嘅工作。',
          en: 'An orchestra conductor: makes no sound, yet decides who comes in when and who waits for whom. Or a site foreman: lays no bricks, but knows wiring waits for the walls and paint waits for the electrical inspection. **Where it breaks**: a conductor follows the music in real time; an orchestrator sleeps most of the time and wakes on a schedule or an event, so it is the wrong tool for millisecond, per-event processing. That is a stream engine’s job.',
        },
        bridge: {
          zh: '**由 cron 講起。** 你用過 cron：`0 2 * * * run_etl.sh`。佢有四個問題，啱啱就係 orchestration 器解決嘅四樣嘢：(1) 唔知依賴：job B 排 03:00 係因為「估」job A 02:00 開始一個鐘內行完，A 慢咗 B 就讀到舊 data；(2) 失敗冇人知，亦唔識 retry；(3) 冇執行歷史，唔知上星期二有冇行過；(4) 唔識 backfill。orchestration 器 = cron + 依賴圖 + retry + 狀態 database + UI。你用過嘅 CI/CD pipeline（GitHub Actions 嘅 job `needs:`）同 agent workflow 嘅 step graph 都係同一個概念。',
          en: '**Start from cron.** You have used cron: `0 2 * * * run_etl.sh`. It has four problems, exactly the four things an orchestrator solves: (1) no notion of dependency: job B is set for 03:00 on the guess that job A, starting at 02:00, finishes within the hour, and when A is slow B reads stale data; (2) failures go unnoticed and nothing retries; (3) no run history, so you cannot tell whether last Tuesday ran; (4) no backfill. An orchestrator = cron + a dependency graph + retries + a state database + a UI. The CI/CD pipelines you have used (`needs:` between GitHub Actions jobs) and the step graph of an agent workflow are the same idea.',
        },
        widget: 'foundations/dagrun',
        example: {
          zh: '港匯支付 [!illus] 每晚嘅結算 DAG：等銀行結算 file 到 → 抽取 ledger 同支付商 data → 砌 staging → quality 檢查 → 砌 gold → 更新 dashboard 同匯出俾財務系統。某晚銀行 file 遲咗 40 分鐘：用 cron 嘅話，downstream 照 03:00 行，用咗琴日嘅 file，財務早上見到錯數；用 orchestration 器，downstream 自動等 file 到咗先行，只係遲咗 40 分鐘出數，而且有紀錄解釋點解。',
          en: 'HarbourPay’s [!illus] nightly settlement DAG: wait for the bank settlement file → extract ledger and processor data → build staging → quality checks → build gold → refresh dashboards and export to the finance system. One night the bank file is 40 minutes late. With cron, downstream runs at 03:00 anyway on yesterday’s file and finance sees wrong numbers in the morning; with an orchestrator, downstream waits for the file, the numbers are 40 minutes late, and there is a record explaining why.',
        },
        why: {
          zh: '因為一間企業唔係得一條 pipeline，而係幾百至幾千條，互相依賴，跨幾個系統（database、倉、Spark、ML training、BI）。冇一個中央嘅地方知道「而家行到邊、邊度壞咗、壞咗影響邊個」，出事嗰陣就要靠人逐個系統查。',
          en: 'Because an enterprise does not have one pipeline but hundreds to thousands, interdependent and spanning several systems (databases, the warehouse, Spark, ML training, BI). Without one place that knows what is running, what broke and whom the breakage affects, every incident means people checking systems one by one.',
        },
        relates: [
          { label: { zh: 'Data pipeline', en: 'Data pipeline' }, note: { zh: 'Orchestration 器 retry 同 backfill security 與否，取決於 task 係咪 idempotent。', en: 'Whether orchestrator retries and backfills are safe depends on tasks being idempotent.' } },
          { label: 'Lineage', note: { zh: 'Orchestration 器知道 task 層面嘅 lineage；column 層面嘅 lineage 要靠 catalog／SQL 解析。', en: 'The orchestrator knows task-level lineage; column-level lineage comes from the catalog or SQL parsing.' }, href: '/gcp/foundations/governance/' },
          { label: { zh: 'Module 2', en: 'Module 2' }, note: { zh: '喺 Google Cloud 係 Managed Service for Apache Airflow（前稱 Cloud Composer）；純 BigQuery 嘅 SQL 鏈可以用 Dataform／BigQuery pipelines 就夠。', en: 'On Google Cloud this is Managed Service for Apache Airflow (formerly Cloud Composer); for BigQuery-only SQL chains, Dataform / BigQuery pipelines are enough.' }, href: '/gcp/products/pipelines/' },
        ],
        misconceptions: [
          { wrong: { zh: '「Airflow 係一個 ETL／data 處理工具。」', en: '“Airflow is an ETL / data-processing tool.”' }, right: { zh: 'Apache Airflow 係一個建立同運行 workflow 嘅 platform [!fact]，佢叫其他系統做嘢（叫倉行 SQL、叫 Spark 行 job），然後等結果。將大量 data 拉入 Airflow worker 用 Python 處理係常見嘅反模式：worker 唔係為咗呢樣嘢而設。', en: 'Apache Airflow is a platform for building and running workflows [!fact]; it tells other systems to do work (the warehouse to run SQL, Spark to run a job) and waits for the result. Pulling large data into Airflow workers to crunch in Python is a well-known anti-pattern: workers are not built for it.' } },
          { wrong: { zh: '「orchestration 器可以做 real-time streaming。」', en: '“An orchestrator can do real-time streaming.”' }, right: { zh: '佢管理嘅係有開始有結束嘅 task。streaming job 係永遠唔完嘅；orchestration 器最多負責 deployment 同監察佢，唔會逐件 event 觸發一個 DAG。', en: 'It manages tasks that start and finish. A streaming job never ends; at most the orchestrator deploys and monitors it, and it does not trigger a DAG per event.' } },
          { wrong: { zh: '「按時間排好就等於有依賴管理。」', en: '“Scheduling by clock time is dependency management.”' }, right: { zh: '「A 02:00、B 03:00」係假設，唔係依賴。真正嘅依賴係「A 成功之後 B 先行」，或者更好：「A 產出嘅 data 更新咗，B 先行」（data-aware scheduling）。', en: '“A at 02:00, B at 03:00” is an assumption, not a dependency. A real dependency is “B runs after A succeeds”, or better, “B runs when the data A produces has been updated” (data-aware scheduling).' } },
        ],
        levels: {
          l100: { zh: 'Data pipeline 嘅總控制台：確保幾百個任務按正確次序準時行，壞咗有人知，亦知道影響邊個。', en: 'Mission control for data pipelines: hundreds of tasks run in the right order and on time, failures are noticed, and the blast radius is known.' },
          l200: { zh: 'DAG = task + 依賴；觸發方式有時間表、event、手動。每個 task run 有狀態（成功、失敗、retry 中、upstream 失敗）。retry 策略（次數、backoff）、超時、SLA 警報。Backfill = 為過去嘅邏輯日期重行 DAG。trade-off：通用 orchestration 器（跨任何系統，但要自己運維）對內建喺某個 platform 嘅 scheduling （簡單，但只管到自己）。', en: 'DAG = tasks + dependencies; triggers are schedules, events or manual. Each task run has a state (success, failed, up for retry, upstream failed). Retry policy (count, backoff), timeouts, SLA alerts. Backfill = re-running the DAG for past logical dates. Trade-off: a general orchestrator (spans any system, but you operate it) vs scheduling built into one platform (simple, but only sees itself).' },
          l300: { zh: '(1) **architecture**：scheduler 決定行乜、worker 執行、metadata database 存狀態、DAG 用代碼（Python）定義 [!fact]。Metadata database 同 scheduler 係單點，大型 deployment 嘅 bottleneck 通常喺度。(2) **Task 要 idempotent 同原子**：orchestration 器只保證 at-least-once 執行；task 行到一半死咗會成個重行。(3) **Task 之間唔好傳 data**：只傳指針（表名、partition、file 路徑）。(4) **跨 DAG 依賴**係最易亂嘅地方：團隊 A 嘅 gold 表係團隊 B 嘅輸入，要用 data 集 event 而唔係估時間。(5) **Lineage 嘅限制**：orchestration 器見到「task X 行咗一條 SQL」，但唔一定知嗰條 SQL 讀寫咗邊啲欄。(6) **運維成本**：自己行 open source orchestration 器要管升級、擴容、依賴衝突；呢個係買 managed 版嘅理由，亦都係 managed 版每月有一筆同 usage 無關嘅基本環境費嘅原因。 [!assume]', en: '(1) **Architecture**: a scheduler decides what to run, workers execute, a metadata database stores state, and DAGs are defined in code (Python) [!fact]. The metadata database and scheduler are single points and usually the bottleneck in large deployments. (2) **Tasks must be idempotent and atomic**: the orchestrator guarantees only at-least-once execution; a task that dies halfway is re-run whole. (3) **Do not pass data between tasks**: pass pointers (table name, partition, file path). (4) **Cross-DAG dependencies** are where things tangle: team A’s gold table is team B’s input, so use dataset events, not guessed times. (5) **Limits of lineage**: the orchestrator sees “task X ran some SQL” but not necessarily which columns that SQL read and wrote. (6) **Operating cost**: running an open-source orchestrator yourself means upgrades, scaling and dependency conflicts; that is the reason to buy a managed one, and why managed versions carry a monthly base environment cost unrelated to usage. [!assume]' },
        },
        money: {
          google: { zh: 'Orchestration 器本身嘅收入細（一個長開嘅環境），但佢觸發嘅每一個 task 都係倉、Spark 或者 AI 嘅 consumption。佢係 consumption 嘅「起搏器」。', en: 'The orchestrator itself earns little (one always-on environment), but every task it triggers is warehouse, Spark or AI consumption. It is the pacemaker of consumption.' },
          partner: { zh: '將舊 scheduling 工具（Control-M、Autosys、幾千行 cron）搬去現代 orchestration 器，係 migration 項目嘅固定工作包；之後嘅 24×7 監察同事故處理係 managed service 收入。 [!conv]', en: 'Moving legacy schedulers (Control-M, Autosys, thousands of cron lines) to a modern orchestrator is a standard work package in migrations; the 24×7 monitoring and incident handling afterwards is managed-service revenue. [!conv]' },
        },
        say: 'Orchestration is the control plane, not the engine: it knows the dependency graph, triggers each step when its inputs are ready, retries transient failures and stops bad data from flowing downstream. The actual work runs in the warehouse or in Spark.',
        check: {
          q: { zh: '一個團隊喺 Airflow task 入面用 Python 將 200 GB data 由 database 讀入 worker memory 做 transformation，成日 out-of-memory。最好嘅建議？', en: 'A team reads 200 GB from a database into worker memory inside an Airflow task to transform it in Python, and keeps hitting out-of-memory. Best advice?' },
          options: [
            { zh: '加大 Airflow worker 嘅 memory', en: 'Give the Airflow workers more memory' },
            { zh: '將 transformation 推去倉（SQL）或者 Spark 做，Airflow task 只負責觸發同等結果', en: 'Push the transformation to the warehouse (SQL) or Spark and have the Airflow task only trigger it and wait for the result' },
            { zh: '將 DAG 拆成 200 個 task，每個 1 GB', en: 'Split the DAG into 200 tasks of 1 GB each' },
            { zh: '改用 cron', en: 'Switch to cron' },
          ],
          answer: 1,
          explain: { zh: 'Orchestration 唔係處理。重嘅工作應該喺為佢而設嘅 engine 度行；orchestration 器只係指揮。', en: 'Orchestration is not processing. Heavy work belongs in engines built for it; the orchestrator only conducts.' },
        },
      },
    },

    { t: 'say', audience: { zh: '對 CDO', en: 'To a CDO' }, en: 'Most of what breaks trust in data is not the warehouse, it is the pipelines feeding it. I would look at three things first: can every job be safely re-run, do we keep raw data so we can backfill, and does anything check the data before it reaches a dashboard.', zh: '破壞 data 信任嘅，多數唔係倉本身，而係餵 data 入去嘅 pipeline。我會先睇三樣：每個 job 可唔可以 security 重跑、有冇保留 raw 以便 backfill、data 去到 dashboard 之前有冇檢查。' },
    { t: 'say', audience: { zh: '對 CFO', en: 'To a CFO' }, en: 'Real-time is a cost decision, not a technology badge. A streaming pipeline runs around the clock, so we should pay for it only where a faster number changes a decision, such as blocking fraud, and keep everything else on cheaper scheduled runs.', zh: 'Real-time 係一個成本決定，唔係技術勳章。streaming pipeline 係全日長開嘅，所以只應該喺「數字快咗會改變決定」嘅地方先俾呢筆錢，例如攔截 fraud；其餘用平啲嘅定時處理。' },

    {
      t: 'quiz',
      id: 'quiz:foundations/pipelines',
      title: { zh: '章節測驗：data pipeline', en: 'Chapter quiz: pipelines' },
      questions: [
        {
          q: { zh: '客人想將核心銀行系統（Oracle）嘅帳戶同 transaction 同步去analytics platform，要求 latency 少過一分鐘，而且 DBA 唔准喺 production 上面行重嘅 query。你建議邊種 ingestion？', en: 'A customer wants accounts and transactions from the core banking system (Oracle) on the analytics platform less than a minute behind, and the DBA forbids heavy queries on production. Which ingestion do you propose?' },
          options: [
            { zh: '每 30 秒 `SELECT *` 一次', en: '`SELECT *` every 30 seconds' },
            { zh: 'Log-based CDC：讀 redo log，先做一次初始 snapshot，之後持續 streaming 變更', en: 'Log-based CDC: read the redo log, take one initial snapshot, then stream changes continuously' },
            { zh: '每晚匯出 CSV', en: 'A nightly CSV export' },
            { zh: '叫核心系統團隊改代碼發 event', en: 'Ask the core-system team to change code and emit events' },
          ],
          answer: 1,
          explain: { zh: 'CDC 同時滿足低 latency 同低負擔。輪詢 query 正正係 DBA 禁止嘅嘢；每晚 file 太慢；改核心系統代碼通常係最貴、最慢嘅選項。', en: 'CDC meets both low latency and low load. Polling queries are exactly what the DBA forbids; nightly files are too slow; changing core-system code is usually the costliest and slowest option.' },
        },
        {
          q: { zh: '一個零售客人話：「我哋要全部 report 都 real-time。」你第一條應該問嘅問題係？', en: 'A retail customer says: “We want all reports in real time.” Your first question should be?' },
          options: [
            { zh: '「你哋預算有幾多？」', en: '“What is your budget?”' },
            { zh: '「邊幾個決定會因為數字新鮮咗而唔同？嗰啲決定值幾多錢？」', en: '“Which decisions would change if the numbers were fresher, and what are those decisions worth?”' },
            { zh: '「你哋用緊邊個牌子嘅 streaming engine？」', en: '“Which streaming engine do you use?”' },
            { zh: '「可唔可以先買多啲 compute capacity？」', en: '“Can you buy more compute first?”' },
          ],
          answer: 1,
          explain: { zh: '新鮮度係按用例去買嘅。呢條問題會將「全部 real-time」收窄成兩三個真係值得嘅用例，其餘用 micro-batch 或者 batch。', en: 'Freshness is bought per use case. This question narrows “everything real-time” to the two or three cases that deserve it, with micro-batch or batch for the rest.' },
        },
        {
          q: { zh: '一個 streaming pipeline 宣稱 exactly-once，但客人發現佢發出嘅「transaction 成功」SMS 有時會發兩次。點解？', en: 'A streaming pipeline claims exactly-once, yet the customer finds its “payment successful” SMS is sometimes sent twice. Why?' },
          options: [
            { zh: 'Engine 有 bug', en: 'The engine has a bug' },
            { zh: 'Exactly-once 只保證 engine 自己提交嘅結果唔重複；處理過程中 call 外部服務嘅副作用，喺失敗 retry 時可以發生多過一次，要靠 SMS 服務嘅 idempotency key', en: 'Exactly-once covers only the results the engine commits; side effects from calling external services during processing can happen more than once on retry and need the SMS service’s idempotency key' },
            { zh: '因為用咗 event time', en: 'Because event time was used' },
            { zh: 'Window 設得太大', en: 'The window was too large' },
          ],
          answer: 1,
          explain: { zh: '「處理至少一次、結果只提交一次」。engine 管唔到嘅外部系統，要由嗰個系統提供 dedup 能力。', en: '“Processed at least once, results committed exactly once.” External systems the engine does not control must supply their own de-duplication.' },
        },
        {
          q: { zh: 'Transformation 邏輯有個 bug，過去 60 日嘅 gross margin 都計錯。邊個條件組合令修正最快最 security？', en: 'A transform bug has made gross margin wrong for the past 60 days. Which combination of conditions makes the fix fastest and safest?' },
          options: [
            { zh: '有更快嘅 streaming engine', en: 'A faster streaming engine' },
            { zh: 'Raw data 有保留 + transformation 係 idempotent（按日覆寫 partition）+ orchestration 器支援按邏輯日期 backfill', en: 'Raw data retained + idempotent transforms (overwrite by day) + an orchestrator that backfills by logical date' },
            { zh: '有 60 日嘅 database backup', en: '60 days of database backups' },
            { zh: 'Dashboard 有 cache', en: 'Dashboards are cached' },
          ],
          answer: 1,
          explain: { zh: '三樣缺一不可：冇 raw 就冇嘢可以重算；唔 idempotent 重算會重複；冇按日期 backfill 就要人手逐日行。', en: 'All three are needed: without raw there is nothing to recompute; without idempotency the recompute duplicates; without date-based backfill someone runs each day by hand.' },
        },
        {
          q: { zh: '一個醫療客人想用 ELT，但病人 identity 證號碼按規定唔可以以明文進入分析環境。你點設計？', en: 'A healthcare customer wants ELT, but patient ID numbers may not enter the analytics environment in clear text. Your design?' },
          options: [
            { zh: 'ELT 做唔到，一定要傳統 ETL', en: 'ELT is impossible; classic ETL is mandatory' },
            { zh: 'Ingestion 時只將 identity 證號碼 tokenise，其餘原樣落 raw，之後喺倉內用 SQL 分層 transformation', en: 'Tokenise only the ID number at ingestion, land everything else raw, then transform in layers with SQL in the warehouse' },
            { zh: '先原樣載入，之後行一個 job 刪除', en: 'Load as-is, then run a job to delete it' },
            { zh: '唔 ingestion 含 identity 證嘅表', en: 'Do not ingest any table containing IDs' },
          ],
          answer: 1,
          explain: { zh: '落地前做法律要求嘅最少 transformation，保留其餘 data 嘅原始性。Token 仲可以用嚟 join，所以分析能力冇損失。', en: 'Do the legally required minimum before landing and keep the rest raw. Tokens can still be joined on, so analytical power is preserved.' },
        },
        {
          q: { zh: '每晚 pipeline 用 cron：02:00 抽取、03:00 transformation、04:00 更新 dashboard。某晚抽取行咗 90 分鐘。早上 dashboard 會點？', en: 'A nightly pipeline uses cron: extract at 02:00, transform at 03:00, dashboard refresh at 04:00. One night the extract takes 90 minutes. What does the dashboard show in the morning?' },
          options: [
            { zh: '正確，只係遲咗', en: 'Correct numbers, just late' },
            { zh: '準時但係錯：transformation 喺 03:00 讀到未齊嘅 data，冇任何報錯', en: 'On time and wrong: the transform read incomplete data at 03:00 and nothing reported an error' },
            { zh: 'Dashboard 會顯示錯誤 message', en: 'The dashboard shows an error message' },
            { zh: 'Cron 會自動等抽取完成', en: 'Cron waits for the extract automatically' },
          ],
          answer: 1,
          explain: { zh: 'Cron 只識時間，唔識依賴。orchestration 器會令 transformation 等抽取成功先行：遲但係啱，而且有紀錄。', en: 'Cron knows time, not dependencies. An orchestrator makes the transform wait for the extract to succeed: late but right, and with a record.' },
        },
        {
          q: { zh: '客人想喺 data 上面推 AI 問數 agent（自然語言 → SQL）。試行準確度得六成。最值得先投資嘅係？', en: 'A customer wants a natural-language-to-SQL data agent. The pilot is 60% accurate. The best first investment?' },
          options: [
            { zh: '換一個更大嘅 model', en: 'A bigger model' },
            { zh: '整理一個乾淨嘅 gold 層（清楚嘅事實同維度、一致嘅 metric 定義、column 描述），等 agent 只對住呢層', en: 'A clean gold layer (clear facts and dimensions, consistent metric definitions, column descriptions) that the agent queries exclusively' },
            { zh: '將所有 raw 表都開放俾 agent', en: 'Open every raw table to the agent' },
            { zh: '改用 streaming 令 data 更新鮮', en: 'Switch to streaming for fresher data' },
          ],
          answer: 1,
          explain: { zh: 'Agent 嘅錯誤多數係語義上嘅：揀錯表、join 錯、唔知「收入」點計。呢啲係建模同 metadata 問題，唔係 model 大細問題。 [!assume]', en: 'Agent errors are mostly semantic: wrong table, wrong join, not knowing how “revenue” is defined. Those are modelling and metadata problems, not model-size problems. [!assume]' },
        },
        {
          q: { zh: '手機 app 嘅 event 有 3% 會因為離線而遲幾個鐘先到。每個鐘嘅活躍 user 數用 streaming 計。邊個設計最合理？', en: 'Three percent of a mobile app’s events arrive hours late because phones were offline. Hourly active users are computed in streaming. The most sensible design?' },
          options: [
            { zh: '按到達時間計，簡單', en: 'Count by arrival time; it is simple' },
            { zh: '按 event time 分 window，出 real-time 數字；設一個合理嘅 allowed lateness 出修正；再用每日 batch 出定案數字', en: 'Window by event time for an immediate number; set a sensible allowed lateness for corrections; then a daily batch produces the figure of record' },
            { zh: '將 allowed lateness 設成 30 日', en: 'Set allowed lateness to 30 days' },
            { zh: '丟棄所有遲到 event', en: 'Drop all late events' },
          ],
          answer: 1,
          explain: { zh: 'Real-time 同完整唔可以兼得，所以分開兩個數：streaming 嘅「到目前為止」同 batch 嘅「定案」。Allowed lateness 設得太長會令 state 同成本爆升。', en: 'Immediacy and completeness cannot both be had, so publish two numbers: the streaming “so far” and the batch “final”. An excessive allowed lateness blows up state and cost.' },
        },
      ],
    },
    { t: 'sources', items: SOURCES },
  ],
};
