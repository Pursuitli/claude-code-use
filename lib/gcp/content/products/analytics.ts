import type { Chapter, FlowDiagram, Matrix, Product, QuizQ, Source } from '../../types';

/* Chapter products/analytics — BigQuery (overview), Lakehouse / borderless
   Lakehouse, Knowledge Catalog, Cloud Storage, Looker.
   Facts: docs/gcp-research/R1-data-analytics.md (2026-12-12), R4 for competitors,
   R5 for partner economics. Prices: list price, us-central1, checked 2026-12-12. */

const D = '2026-12-12';

const bigPicture: FlowDiagram = {
  title: { zh: '五個產品點樣砌埋一齊', en: 'How the five products fit together' },
  cols: [
    { label: { zh: 'Storage', en: 'Storage' }, nodes: [
      { id: 'gcs', label: 'Cloud Storage', sub: { zh: 'File', en: 'files' }, kind: 'store',
        note: { zh: '最底層：所有 file 同 open format 表嘅 bytes 都喺呢度。', en: 'The bottom layer: the bytes of every file and open-format table are here.' } },
      { id: 'native', label: { zh: 'BigQuery storage', en: 'BigQuery storage' }, sub: { zh: 'Native table', en: 'native tables' }, kind: 'store',
        note: { zh: 'BigQuery 自己嘅 columnar storage。功能最齊，但唔係 open format。', en: 'BigQuery’s own columnar storage. The most features, but not an open format.' } },
    ] },
    { label: { zh: '表 format＋catalog', en: 'Table format + catalog' }, nodes: [
      { id: 'lh', label: 'Lakehouse', sub: { zh: 'Iceberg＋runtime catalog', en: 'Iceberg + runtime catalog' }, kind: 'store',
        note: { zh: '將 Cloud Storage 上面嘅 Parquet 檔變成有 schema、有 snapshot 嘅表，並用一個 catalog 畀多個 engine 共用。前稱 BigLake。', en: 'Turns Parquet files on Cloud Storage into tables with schema and snapshots, shared across engines through one catalog. Formerly BigLake.' } },
    ] },
    { label: { zh: 'Engine', en: 'Engine' }, nodes: [
      { id: 'bq', label: 'BigQuery', sub: { zh: 'SQL engine', en: 'SQL engine' }, kind: 'analytics',
        note: { zh: '同一個 engine 查 native table、Iceberg 表，以及經 federation 讀其他雲嘅表。', en: 'One engine queries native tables, Iceberg tables and, through federation, tables in other clouds.' } },
      { id: 'spark', label: 'Spark / Trino', sub: { zh: '其他 engine', en: 'other engines' }, kind: 'transform',
        note: { zh: '經 Lakehouse runtime catalog 嘅 Iceberg REST endpoint 讀寫同一批 Iceberg 表。', en: 'Read and write the same Iceberg tables through the Lakehouse runtime catalog’s Iceberg REST endpoint.' } },
    ] },
    { label: { zh: '語義', en: 'Semantics' }, nodes: [
      { id: 'looker', label: 'Looker', sub: 'LookML', kind: 'analytics',
        note: { zh: '定義「revenue」「活躍客戶」點計。唔儲 data，將 SQL 推落 BigQuery。', en: 'Defines how “revenue” and “active customer” are calculated. Stores no data; pushes SQL down to BigQuery.' } },
    ] },
    { label: { zh: '消費者', en: 'Consumers' }, nodes: [
      { id: 'dash', label: { zh: 'Dashboard', en: 'Dashboards' }, kind: 'app' },
      { id: 'agent', label: { zh: 'AI agent', en: 'AI agents' }, kind: 'ai',
        note: { zh: 'Agent 需要兩樣 context：Knowledge Catalog 話佢知有咩 data、可唔可信；semantic layer 話佢知 metric 點計。', en: 'Agents need two kinds of context: Knowledge Catalog tells them what data exists and whether to trust it; the semantic layer tells them how metrics are calculated.' } },
    ] },
    { label: { zh: 'Governance', en: 'Governance' }, nodes: [
      { id: 'kc', label: 'Knowledge Catalog', sub: { zh: '橫跨全部', en: 'spans all' }, kind: 'gov',
        note: { zh: '自動收割 BigQuery、Cloud Storage、Looker、Lakehouse runtime catalog 嘅 metadata；提供 lineage、quality、glossary。前稱 Dataplex Universal Catalog。', en: 'Harvests metadata automatically from BigQuery, Cloud Storage, Looker and the Lakehouse runtime catalog; provides lineage, quality and glossary. Formerly Dataplex Universal Catalog.' } },
    ] },
  ],
  edges: [
    { from: 'gcs', to: 'lh' }, { from: 'lh', to: 'bq', animated: true }, { from: 'lh', to: 'spark', animated: true },
    { from: 'native', to: 'bq', animated: true }, { from: 'bq', to: 'looker', animated: true },
    { from: 'looker', to: 'dash' }, { from: 'looker', to: 'agent' }, { from: 'bq', to: 'agent', dashed: true },
    { from: 'kc', to: 'agent', dashed: true, label: 'context' },
  ],
  caption: { zh: '實線係 data，虛線係 context（metadata）。Knowledge Catalog 實際上連住每一層，圖上面只畫咗去 agent 嗰條。', en: 'Solid lines are data, dashed lines are context (metadata). Knowledge Catalog in fact connects to every layer; only its link to agents is drawn.' },
};

/* ------------------------------------------------------------------ */

const bigquery: Product = {
  id: 'bigquery',
  name: 'BigQuery',
  category: { zh: 'Data warehouse／analytics engine', en: 'Data warehouse / analytics engine' },
  tagline: { zh: 'Serverless data warehouse：冇 cluster，計算同 storage 分開 scaling、分開收費。', en: 'A serverless data warehouse: no clusters, with compute and storage scaled and billed separately.' },
  status: { zh: '呢張卡係概覽。資源 model、query 點執行、partition clustering 同 slot 喺[模組 3](/gcp/bigquery/basics/)深入講。', en: 'This card is the overview. The resource model, query execution, partitioning and slots are covered in depth in [Module 3](/gcp/bigquery/basics/).' },
  problem: {
    zh: '業務想問跨幾年、跨系統、幾十億行嘅問題，而 operational database 答唔到：佢為逐筆 transaction 而設計，一做大 scan 就拖慢個 app。傳統 data warehouse 又要你事先買好硬件、估好 capacity。',
    en: 'The business wants to ask questions across years, systems and billions of rows, and the operational database cannot answer them: it is built for single transactions, and a large scan slows the application. A traditional warehouse, meanwhile, makes you buy hardware and guess capacity up front.',
  },
  before: {
    zh: '自建 Teradata、Oracle Exadata、Netezza 呢類 appliance：計算同 storage 綁死喺同一批機器，加 capacity 要 procurement 幾個月，月結高峰要排隊。或者用 Hadoop cluster，要一隊人去養。',
    en: 'On-premises appliances such as Teradata, Oracle Exadata or Netezza: compute and storage tied to the same machines, months of procurement to add capacity, queues at month-end. Or a Hadoop cluster that needs a team to keep it alive.',
  },
  how: {
    zh: '類比：一間冇固定廚房嘅餐廳。每張單嚟到先 real-time 借幾百個廚師（slot），煮完就還；食材放喺一個共用嘅巨型凍倉（Colossus）。\n\n實際機制：data 用 columnar format Capacitor 存喺 Colossus。query engine Dremel 將 SQL 拆成一棵執行樹，葉節點嘅 **slot**（虛擬計算單位）並行讀 storage，中間節點做 aggregation；階段之間嘅 data 經 Jupiter network shuffle。BigQuery 自己決定每條 query 用幾多 slot。[!fact]\n\n類比喺邊度失效：廚師唔係無限。On-demand 每個 project 最多 2,000 個並發 slot；用 reservation 嘅話，你買幾多就得幾多，唔夠就排隊。',
    en: 'Analogy: a restaurant with no fixed kitchen. Each order borrows a few hundred cooks (slots) on the spot and returns them when done; the ingredients sit in one shared giant cold store (Colossus).\n\nThe actual mechanism: data is stored on Colossus in the columnar Capacitor format. The Dremel engine turns SQL into an execution tree; leaf **slots** (virtual compute units) read storage in parallel and mixers aggregate; data moves between stages through a shuffle over the Jupiter network. BigQuery decides how many slots each query gets. [!fact]\n\nWhere the analogy breaks: the cooks are not unlimited. On-demand is capped at 2,000 concurrent slots per project, and with a reservation you get what you bought and queue beyond it.',
  },
  where: {
    zh: 'Data 流嘅中心：upstream 係 ingestion （Datastream、Pub/Sub、Dataflow、batch load），downstream 係 Looker、AI function 同 reverse ETL。佢同時係 storage （native table）同 engine （亦查 Iceberg 表同 external table）。',
    en: 'The centre of the flow: ingestion upstream (Datastream, Pub/Sub, Dataflow, batch loads), and Looker, AI functions and reverse ETL downstream. It is both storage (native tables) and an engine (which also queries Iceberg and external tables).',
  },
  flow: {
    cols: [
      { label: { zh: '入', en: 'In' }, nodes: [
        { id: 'load', label: { zh: 'Batch load', en: 'Batch load' }, sub: { zh: '免費', en: 'free' }, kind: 'ingest', note: { zh: 'Avro、CSV、JSON、ORC、Parquet。用共享 slot 池，唔收費。', en: 'Avro, CSV, JSON, ORC, Parquet. Runs on the shared slot pool at no charge.' } },
        { id: 'stream', label: 'Storage Write API', sub: 'streaming', kind: 'ingest', note: { zh: '高 throughput streaming 寫入：$0.025/GiB，每月首 2 TiB 免費。', en: 'High-throughput streaming ingest: $0.025/GiB, first 2 TiB/month free.' } },
        { id: 'cdc', label: 'Datastream', sub: 'CDC', kind: 'ingest' },
      ] },
      { label: { zh: 'Storage', en: 'Storage' }, nodes: [
        { id: 'st', label: 'Colossus', sub: 'Capacitor', kind: 'store', note: { zh: 'Columnar format，自動重新優化；設計耐久性 11 個 9，跨 zone replication。', en: 'Columnar format, re-optimised in the background; designed for 11 nines of durability, replicated across zones.' } },
        { id: 'ext', label: { zh: 'Iceberg／external table', en: 'Iceberg / external' }, kind: 'store', note: { zh: 'Data 喺 Cloud Storage 或其他雲，BigQuery 原地查。', en: 'Data stays in Cloud Storage or another cloud; BigQuery queries it in place.' } },
      ] },
      { label: { zh: '計算', en: 'Compute' }, nodes: [
        { id: 'dremel', label: 'Dremel', sub: 'slots', kind: 'analytics', note: { zh: '執行樹：葉 slot 讀 storage，mixer aggregation，中間 shuffle。Slot 自動 scaling 以 50 個為單位。', en: 'Execution tree: leaf slots read storage, mixers aggregate, with shuffles in between. Slot autoscaling moves in steps of 50.' } },
      ] },
      { label: { zh: '出', en: 'Out' }, nodes: [
        { id: 'bi', label: 'Looker', kind: 'app' },
        { id: 'ai', label: { zh: 'AI function', en: 'AI functions' }, sub: 'AI.GENERATE', kind: 'ai', note: { zh: '喺 SQL 入面叫 Gemini 同其他 model；BigQuery 計算同 model 收費分開兩張單。', en: 'Call Gemini and other models from SQL; BigQuery compute and model charges are two separate meters.' } },
        { id: 'retl', label: 'Reverse ETL', sub: 'Spanner / Bigtable', kind: 'app' },
      ] },
    ],
    edges: [
      { from: 'load', to: 'st' }, { from: 'stream', to: 'st', animated: true }, { from: 'cdc', to: 'st', animated: true },
      { from: 'st', to: 'dremel', animated: true }, { from: 'ext', to: 'dremel', animated: true },
      { from: 'dremel', to: 'bi' }, { from: 'dremel', to: 'ai' }, { from: 'dremel', to: 'retl' },
    ],
    caption: { zh: 'Storage 同計算係兩個獨立系統，中間靠 Google 嘅 Jupiter network （1 Petabit/s）連住，所以可以分開 scaling。[!fact]', en: 'Storage and compute are two separate systems joined by Google’s Jupiter network (1 Petabit/s), which is why they scale independently. [!fact]' },
  },
  useWhen: [
    { zh: '大規模 SQL 分析、report、ad hoc 探索，usage 忽高忽低', en: 'Large-scale SQL analytics, reporting and ad hoc exploration with spiky demand' },
    { zh: '唔想養 cluster，亦唔想做 capacity planning', en: 'You do not want to run clusters or plan capacity' },
    { zh: 'Data 本來就喺 Google ecosystem （Google Ads、GA4），或者想喺 SQL 入面直接用 Gemini', en: 'The data is already in Google’s ecosystem (Google Ads, GA4), or you want Gemini directly in SQL' },
    { zh: '要喺同一個 engine 查 native table、Iceberg 表同其他雲嘅表', en: 'You want one engine over native tables, Iceberg tables and tables in other clouds' },
  ],
  notWhen: [
    { zh: 'App 嘅 serving database：latency 係秒級，冇逐行低 latency OLTP，DML 有 quota。用 Spanner、AlloyDB、Bigtable', en: 'As an application’s serving database: latency is in seconds, there is no row-level low-latency OLTP, and DML has quotas. Use Spanner, AlloyDB or Bigtable' },
    { zh: 'Data 同 app 全部喺 AWS／Azure 而且有未用完嘅 commit：egress 同 identity 整合嘅成本可能大過好處', en: 'When data and applications are all in AWS or Azure with unspent commitment: egress and identity integration may cost more than the benefit' },
    { zh: '要喺幾個雲上面有完全一樣嘅 data warehouse：Omni 功能有限（冇 DML、冇 BigQuery ML）', en: 'When you need an identical warehouse on several clouds: Omni is limited (no DML, no BigQuery ML)' },
    { zh: '重度 Spark／Python ML 工程：BigQuery 以 SQL 為主', en: 'Heavy Spark / Python ML engineering: BigQuery is SQL-first' },
  ],
  alternatives: [
    { name: 'Snowflake', note: { zh: '三個雲上面一致、data 分享 marketplace 較強；按 warehouse 開住嘅時間計 credit，要自己 size warehouse。', en: 'Identical across three clouds with the stronger data-sharing marketplace; bills credits for warehouse uptime and needs warehouse sizing.' } },
    { name: 'Databricks', note: { zh: 'Spark 同 ML 深度較強，data 喺客人自己個 bucket；成本 model （DBU × SKU × VM）較難預測。可以行喺 Google Cloud。', en: 'Deeper on Spark and ML, with data in the customer’s own bucket; the cost model (DBU × SKU × VM) is harder to forecast. Runs on Google Cloud.' } },
    { name: 'Amazon Redshift', note: { zh: 'Data 喺 S3、EDP 未用完嗰陣嘅預設選擇。Redshift Serverless 仍然有 base capacity 概念。', en: 'The default when data is in S3 and the EDP is unspent. Redshift Serverless still has a base-capacity concept.' } },
    { name: 'Microsoft Fabric', note: { zh: '靠 Power BI 同 Enterprise Agreement 入場；Microsoft 標準化、BI 主導嘅公司通常揀佢。', en: 'Rides in on Power BI and the Enterprise Agreement; Microsoft-standardised, BI-led companies usually choose it.' } },
  ],
  pricing: {
    zh: 'List price，us-central1，2026-12-12 查核。[!fact]\n\n**計算（二揀一）**\n- On-demand：**$6.25／TiB bytes scanned**，每月首 1 TiB 免費\n- Editions（slot 小時）：Standard **$0.04**、Enterprise **$0.06**、Enterprise Plus **$0.10**；Enterprise 1 年承諾 $0.048、3 年 $0.036\n\n**storage**（每月首 10 GiB 免費）\n- Active logical 約 $0.023／GiB 月；90 日冇改動變 long-term 約 $0.016\n- 或者按 physical（compression 後）計：active 約 $0.040、long-term 約 $0.020\n\n**ingestion**：batch load 免費；Storage Write API $0.025／GiB（首 2 TiB 免費）\n\nGemini in BigQuery（SQL 輔助、data canvas、data preparation）包喺所有 edition 同 on-demand 入面，唔另外收費。',
    en: 'List price, us-central1, checked 2026-12-12. [!fact]\n\n**Compute (choose one)**\n- On-demand: **$6.25 per TiB scanned**, first 1 TiB per month free\n- Editions (slot-hours): Standard **$0.04**, Enterprise **$0.06**, Enterprise Plus **$0.10**; Enterprise 1-year commitment $0.048, 3-year $0.036\n\n**Storage** (first 10 GiB per month free)\n- Active logical ≈ $0.023 per GiB-month; after 90 days unmodified, long-term ≈ $0.016\n- Or bill on physical (compressed) bytes: active ≈ $0.040, long-term ≈ $0.020\n\n**Ingest**: batch loads are free; Storage Write API $0.025 per GiB (first 2 TiB free)\n\nGemini in BigQuery (SQL assistance, data canvas, data preparation) is included on every edition and on on-demand at no extra charge.',
  },
  googleMoney: {
    zh: '三個 consumption 來源：(1) **計算**：scan 嘅 TiB 或 slot 小時，係最大嗰份；(2) **storage**：GiB 月，增長慢但幾乎唔會跌；(3) **拉動效應**：BigQuery 入面嘅 AI function 另外產生 Agent Platform model 收費，而 data 一入咗 BigQuery，Looker、Dataflow、Datastream 嘅 consumption 都會跟住嚟。\n\n由 on-demand 轉去 Enterprise edition 嘅承諾 slot，係將忽高忽低嘅 usage 變成可預測嘅年度 commit。[!assume]',
    en: 'Three consumption drivers: (1) **compute**, in TiB scanned or slot-hours, which is the largest share; (2) **storage**, in GiB-months, growing slowly but almost never shrinking; (3) **pull-through**: AI functions in BigQuery generate Agent Platform model charges on top, and once data is in BigQuery, Looker, Dataflow and Datastream consumption follows.\n\nMoving a customer from on-demand to committed Enterprise slots turns spiky usage into predictable annual commitment. [!assume]',
  },
  partnerMoney: {
    zh: 'SI 嘅收入池，按典型順序 [!conv]：\n- **Assessment**：盤點現有 data warehouse （Teradata、Oracle、Snowflake）同 SQL 兼容性，2–6 星期\n- **migration**：schema、SQL 翻譯、pipeline 重寫、對數驗證。最大嗰份，通常 fixed price 或分階段\n- **data 建模**：raw／staging／gold 分層、partition clustering 設計\n- **FinOps**：slot reservation、成本歸屬、query 優化。細但係長期關係嘅入口\n- **Managed services**：platform 運維同 pipeline 監控，3–5 年 contract\n- **行業 accelerator**：預製嘅 data model 同 dashboard，可以重複賣\n\nGoogle 公開有 Deal Acceleration Funds（assessment、workshop、POC）同 Partner Services Funds（partner delivery 嘅服務），但比例同審批準則冇公開。[!fact] 雲 resale gross margin 薄，錢喺服務度。[!conv]',
    en: 'The SI revenue pools, in their typical order [!conv]:\n- **Assessment**: inventory the current warehouse (Teradata, Oracle, Snowflake) and SQL compatibility, 2–6 weeks\n- **Migration**: schema, SQL translation, pipeline rewrites, reconciliation. The largest pool, usually fixed price or phased\n- **Data modelling**: raw / staging / gold layers, partitioning and clustering design\n- **FinOps**: slot reservations, cost attribution, query optimisation. Small, but the door to a long relationship\n- **Managed services**: platform operations and pipeline monitoring on 3–5 year terms\n- **Industry accelerators**: pre-built data models and dashboards that can be sold repeatedly\n\nGoogle publicly names Deal Acceleration Funds (assessments, workshops, POCs) and Partner Services Funds (partner-delivered services), but percentages and approval criteria are not public. [!fact] Cloud resale margin is thin; the money is in services. [!conv]',
  },
  pitch: {
    cfo: { zh: '你而家嘅 data warehouse 係一筆固定資產：買咗硬件，用唔用都要畀錢，月結嗰陣仲要排隊。BigQuery 將佢變成 usage：冇 query 就冇計算費，高峰期唔使預先買 capacity。我哋會設每日上限同成本歸屬，等每個部門睇到自己用咗幾多。', en: 'Your warehouse today is a fixed asset: you bought the hardware, you pay whether it is used or not, and month-end still queues. BigQuery turns it into usage: no queries, no compute charge, and no capacity bought ahead for peaks. We put daily caps and cost attribution in place so each department sees what it consumed.' },
    cto: { zh: '冇 cluster 要 size、patch 或者升級，storage 同計算獨立 scaling。你隊人由養 platform 變返做 data product。風險位我會直接講：on-demand 冇設上限會出事，同埋 BigQuery 唔可以做 app 嘅 serving database，嗰部分我哋會用 Spanner 或 Bigtable。', en: 'There are no clusters to size, patch or upgrade, and storage and compute scale independently. Your team moves from keeping a platform alive back to building data products. I will be direct about the risks: uncapped on-demand goes wrong, and BigQuery cannot be an application’s serving database, so we pair it with Spanner or Bigtable for that.' },
    cdo: { zh: '一個 engine 查晒 native table、Iceberg 表同其他雲嘅 data，行級同列級 permission 喺同一個地方管。你想做嘅 AI agent 需要嘅嘢：可信嘅表、lineage、同一套 metric 定義，都係由呢度開始。', en: 'One engine across native tables, Iceberg tables and data in other clouds, with row- and column-level access managed in one place. What the AI agents you want will need, trusted tables, lineage and one set of metric definitions, starts here.' },
  },
  interviewQs: [
    { q: { zh: '用兩句解釋 BigQuery 點解可以「serverless」。', en: 'In two sentences, why can BigQuery be “serverless”?' },
      a: { zh: '因為 storage （Colossus）同計算（Dremel slot）係兩個獨立系統，由 Jupiter network 連住，所以計算可以按每條 query real-time 分配同歸還。你買嘅唔係機器，係 bytes scanned 或者 slot 時間。[!fact]', en: 'Because storage (Colossus) and compute (Dremel slots) are separate systems joined by the Jupiter network, compute can be allocated and released per query. You buy bytes scanned or slot time, not machines. [!fact]' } },
    { q: { zh: 'On-demand 同 editions 點揀？', en: 'How do you choose between on-demand and editions?' },
      a: { zh: 'Usage 細或者忽高忽低就 on-demand（$6.25/TiB）。usage 穩定、要可預測預算、或者想要 slot 承諾 discount 就用 editions。粗略嘅平衡點：一個 Enterprise slot 一個月滿載係 $0.06 × 730 ≈ $43.8，等於約 7 TiB 嘅 on-demand bytes scanned [!illus]。另外留意功能門檻：Standard 冇 BigQuery ML、冇行列級保安、冇 CMEK。[!fact]', en: 'Small or spiky usage: on-demand ($6.25/TiB). Steady usage, a need for predictable budget or commitment discounts: editions. A rough break-even: one Enterprise slot fully used for a month is $0.06 × 730 ≈ $43.80, the price of about 7 TiB of on-demand scanning [!illus]. Also mind the feature gates: Standard has no BigQuery ML, no row- or column-level security and no CMEK. [!fact]' } },
    { q: { zh: '客人話 BigQuery 張單突然貴咗三倍，你第一步做咩？', en: 'A customer says the BigQuery bill suddenly tripled. Your first move?' },
      a: { zh: '先搵出係邊類收費：計算定 storage。計算嘅話，睇邊個 project、邊個 user、邊條 query；常見原因係 `SELECT *` 掃咗冇 partition 嘅大表，或者 dashboard 自動刷新。real-time 止血：maximum bytes billed 同每個 user 嘅每日 quota。長遠：partition、clustering，或者轉 reservation 封頂。注意 `LIMIT` 喺冇 clustering 嘅表上面唔會減少收費。[!fact]', en: 'First find which meter moved: compute or storage. For compute, find the project, the user and the query; the usual causes are `SELECT *` over a large unpartitioned table or an auto-refreshing dashboard. Stop the bleeding with maximum bytes billed and per-user daily quotas. Longer term: partition, cluster, or move to a capped reservation. Note that `LIMIT` does not reduce bytes billed on a non-clustered table. [!fact]' } },
    { q: { zh: 'BigQuery 最弱係邊度？', en: 'Where is BigQuery weakest?' },
      a: { zh: '三點。一，原生 storage 唔係 open format，要靠 Iceberg 表（Lakehouse）先答到 lock-in 嘅質疑。二，去其他雲只可以靠 Omni 或 federation，唔似 Snowflake 三個雲一致。三，第三方 ecosystem 嘅重心喺 AWS 同 Azure：Azure Databricks 係第一方，Snowflake 最大嘅 commit 都喺嗰兩邊。', en: 'Three places. First, native storage is not an open format, so Iceberg tables (Lakehouse) are needed to answer the lock-in objection. Second, it reaches other clouds only through Omni or federation, unlike Snowflake’s sameness across three clouds. Third, the third-party ecosystem’s centre of gravity is on AWS and Azure: Azure Databricks is first-party there and Snowflake’s biggest commitments sit on those two.' } },
  ],
  sources: [
    { label: 'BigQuery under the hood (Dremel, Colossus, Jupiter)', url: 'https://cloud.google.com/blog/products/bigquery/bigquery-under-the-hood', date: D },
    { label: 'Inside Capacitor', url: 'https://cloud.google.com/blog/products/bigquery/inside-capacitor-bigquerys-next-generation-columnar-storage-format', date: D },
    { label: 'BigQuery storage overview', url: 'https://docs.cloud.google.com/bigquery/docs/storage_overview', date: D },
    { label: 'Understand slots', url: 'https://docs.cloud.google.com/bigquery/docs/slots', date: D },
    { label: 'BigQuery pricing', url: 'https://cloud.google.com/bigquery/pricing', date: D },
    { label: 'BigQuery editions', url: 'https://docs.cloud.google.com/bigquery/docs/editions-intro', date: D },
    { label: 'Cost best practices', url: 'https://docs.cloud.google.com/bigquery/docs/best-practices-costs', date: D },
    { label: 'Loading data', url: 'https://docs.cloud.google.com/bigquery/docs/loading-data', date: D },
    { label: 'Generative AI overview', url: 'https://docs.cloud.google.com/bigquery/docs/generative-ai-overview', date: D },
    { label: 'Gemini pricing (Gemini in BigQuery)', url: 'https://cloud.google.com/products/gemini/pricing', date: D },
    { label: 'Partner Services Funds and Deal Acceleration Funds (partner Consumption Packs blog)', url: 'https://cloud.google.com/blog/topics/partners/partner-consumption-packs-accelerate-journey-to-the-cloud', date: D },
  ],
};

/* ------------------------------------------------------------------ */

const lakehouse: Product = {
  id: 'lakehouse',
  name: 'Lakehouse / borderless Lakehouse',
  category: { zh: 'Open format storage＋catalog', en: 'Open-format storage + catalog' },
  tagline: { zh: 'Cloud Storage 上面嘅 Apache Iceberg 表，一個 catalog 畀多個 engine 共用；再延伸去其他雲就叫 borderless Lakehouse。', en: 'Apache Iceberg tables on Cloud Storage with one catalog shared by many engines; extended across clouds, it is called borderless Lakehouse.' },
  status: {
    zh: '**Lakehouse** 前稱 BigLake（2026-04-20 改名）；BigLake metastore → **Lakehouse runtime catalog**。「cross-cloud Lakehouse」→ **borderless Lakehouse**（2026-07-31）。JD 寫嘅「BigQuery Borderless Lakehouse」唔係一個 SKU：係將 engine （BigQuery）同 architecture 名（borderless Lakehouse）合埋講。`gcloud biglake` 同 SKU 仍然用舊名。[!fact]',
    en: '**Lakehouse** was BigLake until 2026-04-20; BigLake metastore became the **Lakehouse runtime catalog**. “Cross-cloud Lakehouse” became **borderless Lakehouse** on 2026-07-31. The job description’s “BigQuery Borderless Lakehouse” is not a SKU: it joins the engine (BigQuery) to the architecture name (borderless Lakehouse). `gcloud biglake` and the SKUs keep the old name. [!fact]',
  },
  problem: {
    zh: '企業 data 唔會乖乖喺一個地方：一部分喺 BigQuery，一部分係 S3 上面嘅 Iceberg，一部分喺 Snowflake 或 Databricks。每多一個 engine 就多抄一份 data，多一套 permission，多一條會斷嘅 pipeline。客人亦驚將 data 鎖死喺一個 vendor 嘅專有 format。',
    en: 'Enterprise data does not sit obediently in one place: some in BigQuery, some as Iceberg on S3, some in Snowflake or Databricks. Each extra engine means another copy, another permission model and another pipeline that can break. Customers also fear locking data into one vendor’s proprietary format.',
  },
  before: {
    zh: '兩個世界：data lake （平、開放，但冇 transaction、冇 governance）同 data warehouse （有 governance、快，但專有）。中間靠 ETL 抄嚟抄去。cross-cloud 就更加係每晚一個 export job 加一張 egress bill。',
    en: 'Two worlds: the lake (cheap and open, but without transactions or governance) and the warehouse (governed and fast, but proprietary), with ETL copying between them. Across clouds it was a nightly export job and an egress bill.',
  },
  how: {
    zh: '類比：圖書館嘅總 catalog。書（Parquet 檔）可以放喺唔同嘅書庫，甚至係其他圖書館；catalog 話你知每本書而家嘅正確版本喺邊個架。任何識睇 catalog 嘅讀者（engine）都搵到同一本書。\n\n實際由七樣嘢組成 [!fact]：\n1. **open format**：Cloud Storage 上面嘅 Apache Iceberg（V2 GA、V3 preview、V1 唔支援）\n2. **Lakehouse runtime catalog**：serverless metastore，提供 **Iceberg REST catalog** endpoint 同 Hive endpoint。BigQuery、Spark、Flink、Trino、Hive 用同一份表定義\n3. **Managed table services**：compaction、clustering、snapshot 過期、垃圾回收、多表 transaction\n4. **Catalog federation**（zero-copy）：AWS Glue、Databricks Unity Catalog、Snowflake Horizon、Workday Data Lake、SAP Business Data Cloud\n5. **cross-cloud network**：Partner Cross-Cloud Interconnect for AWS（定額、1G–100G）加 cross-cloud caching\n6. **governance**：Knowledge Catalog；Iceberg 表嘅行／列級保安同 masking\n7. **engine 同 agent**：BigQuery、Managed Service for Apache Spark、對話式分析\n\n類比喺邊度失效：catalog 只係 metadata。query 嗰陣書本身（bytes）仍然要運去讀者嗰度；cross-cloud 嘅話，呢度就係成本同 latency 出現嘅地方。',
    en: 'Analogy: a library’s union catalogue. The books (Parquet files) can sit in different stacks, even in other libraries; the catalogue tells you which shelf holds the current correct edition. Any reader (engine) that can read the catalogue finds the same book.\n\nIn practice it comprises seven things [!fact]:\n1. **Open format**: Apache Iceberg on Cloud Storage (V2 GA, V3 preview, V1 unsupported)\n2. **Lakehouse runtime catalog**: a serverless metastore exposing an **Iceberg REST catalog** endpoint and a Hive endpoint. BigQuery, Spark, Flink, Trino and Hive share one table definition\n3. **Managed table services**: compaction, clustering, snapshot expiry, garbage collection, multi-table transactions\n4. **Catalog federation** (zero copy): AWS Glue, Databricks Unity Catalog, Snowflake Horizon, Workday Data Lake, SAP Business Data Cloud\n5. **Cross-cloud network**: Partner Cross-Cloud Interconnect for AWS (flat-rate, 1G–100G) plus cross-cloud caching\n6. **Governance**: Knowledge Catalog; row- and column-level security and masking on Iceberg tables\n7. **Engines and agents**: BigQuery, Managed Service for Apache Spark, conversational analytics\n\nWhere the analogy breaks: the catalogue is only metadata. At query time the book itself (the bytes) still has to travel to the reader; across clouds, that is where cost and latency appear.',
  },
  where: {
    zh: 'Storage 層同 engine 層之間：下面係 Cloud Storage（或者 S3），上面係 BigQuery 同其他 engine。佢唔係一個新 engine，亦唔係取代 BigQuery；佢係令 BigQuery 讀到「唔喺 BigQuery 入面」嘅 data 嘅嗰一層。',
    en: 'Between storage and engines: Cloud Storage (or S3) below, BigQuery and other engines above. It is not a new engine and does not replace BigQuery; it is the layer that lets BigQuery read data that is not inside BigQuery.',
  },
  widget: 'products/lakehouse-federation',
  flow: {
    cols: [
      { label: { zh: 'Storage', en: 'Storage' }, nodes: [
        { id: 'gcs', label: 'Cloud Storage', sub: 'Iceberg / Parquet', kind: 'store', note: { zh: 'Google 代管嘅 Iceberg 表嘅 data file。按 Cloud Storage 收費。', en: 'Data files of Google-managed Iceberg tables. Billed as Cloud Storage.' } },
        { id: 's3', label: 'Amazon S3', sub: 'Iceberg', kind: 'source', note: { zh: '其他雲嘅 Iceberg 表。data 唔郁，由對方嘅 catalog 擁有。', en: 'Iceberg tables in another cloud. The data does not move and is owned by the other catalog.' } },
      ] },
      { label: 'Catalog', nodes: [
        { id: 'rc', label: 'Runtime catalog', sub: 'Iceberg REST', kind: 'gov', note: { zh: 'Lakehouse runtime catalog（前稱 BigLake metastore）。一份表定義，多個 engine。', en: 'Lakehouse runtime catalog (formerly BigLake metastore). One table definition, many engines.' } },
        { id: 'remote', label: 'Glue / Unity / Horizon', sub: { zh: '遠端 catalog', en: 'remote catalogs' }, kind: 'gov', note: { zh: 'Catalog federation：runtime catalog 向呢啲 catalog 攞 metadata，zero-copy。GA 2026-11-02。', en: 'Catalog federation: the runtime catalog fetches metadata from these, zero copy. GA 2026-11-02.' } },
      ] },
      { label: { zh: 'Engine', en: 'Engines' }, nodes: [
        { id: 'bq', label: 'BigQuery', kind: 'analytics' },
        { id: 'spark', label: 'Managed Spark', sub: 'Lightning Engine', kind: 'transform' },
        { id: 'oss', label: 'Trino / Flink', kind: 'transform' },
      ] },
      { label: { zh: '用', en: 'Use' }, nodes: [
        { id: 'agent', label: { zh: 'BI 同 agent', en: 'BI and agents' }, kind: 'ai' },
      ] },
    ],
    edges: [
      { from: 'gcs', to: 'rc' }, { from: 's3', to: 'remote' }, { from: 'remote', to: 'rc', dashed: true, label: 'federation' },
      { from: 'rc', to: 'bq', animated: true }, { from: 'rc', to: 'spark', animated: true }, { from: 'rc', to: 'oss', animated: true },
      { from: 'bq', to: 'agent' },
    ],
    caption: { zh: '虛線係 metadata federation。下面嘅互動圖顯示 data bytes 實際上點行。', en: 'The dashed line is metadata federation. The interactive diagram below shows how the data bytes actually travel.' },
  },
  useWhen: [
    { zh: '多個 engine （BigQuery＋Spark／Trino／Flink）要讀寫同一批表', en: 'Several engines (BigQuery plus Spark, Trino or Flink) must read and write the same tables' },
    { zh: 'Open format 或者「data 喺自己個 bucket」係 compliance 或 procurement 嘅硬要求', en: 'Open format, or “data in our own bucket”, is a hard compliance or procurement requirement' },
    { zh: 'Data 已經喺 AWS、Snowflake 或 Databricks，想喺 Google 上面加 AI／分析而唔搬 data', en: 'Data is already in AWS, Snowflake or Databricks and you want AI or analytics on Google without moving it' },
    { zh: '由 Hadoop／Hive data lake 現代化，想保留 open format', en: 'Modernising a Hadoop / Hive lake while keeping open formats' },
  ],
  notWhen: [
    { zh: '只有 BigQuery 一個 engine、冇 open format 要求：native table 功能更齊、更少嘢管', en: 'BigQuery is the only engine and nothing requires an open format: native tables have more features and less to manage' },
    { zh: '重度、反覆 scan 其他雲嘅大表：bytes 每次都要過嚟，長遠搬入嚟平啲', en: 'Heavy, repeated scans of large tables in another cloud: the bytes travel every time, and moving the data is cheaper in the long run' },
    { zh: '需要嘅功能仲係 preview（Iceberg V3、AlloyDB 讀取、Storage Write API 寫入 Iceberg）而項目係受監管嘅 production', en: 'The feature you need is still preview (Iceberg V3, AlloyDB access, Storage Write API ingest to Iceberg) and the project is regulated production' },
    { zh: 'Data 喺 Azure 而你假設有定額 interconnect：研究時只見到 AWS 有', en: 'The data is in Azure and you are assuming a flat-rate interconnect: at research time only AWS was documented' },
  ],
  alternatives: [
    { name: 'BigQuery Omni', note: { zh: '另一套機制：BigQuery 嘅 data 面行喺 AWS（6 個 region）或 Azure（East US 2）入面，只有結果 cross-cloud。cross-cloud join 每次傳輸上限 60 GB；冇 DML、冇 BigQuery ML；on-demand $9.125/TiB。Omni 嘅文件冇提 borderless Lakehouse。', en: 'A different mechanism: the BigQuery data plane runs inside AWS (six regions) or Azure (East US 2) and only results cross clouds. Cross-cloud joins are capped at 60 GB per transfer; no DML, no BigQuery ML; on-demand $9.125/TiB. The Omni documentation does not mention borderless Lakehouse.' } },
    { name: 'Databricks (Delta Lake + Unity Catalog)', note: { zh: '同一個理念嘅最強 competitor：data 喺客人 bucket，Unity Catalog 跨三個雲 governance，managed Iceberg v3 已 GA。', en: 'The strongest rival on the same idea: data in the customer’s bucket, Unity Catalog governing across three clouds, managed Iceberg v3 already GA.' } },
    { name: 'Snowflake (Iceberg tables + Horizon)', note: { zh: 'Snowflake 用 Iceberg 表同 Horizon Catalog 回應 lock-in 嘅批評。', en: 'Snowflake answers the lock-in criticism with Iceberg tables and Horizon Catalog.' } },
    { name: 'AWS S3 Tables + Glue Data Catalog', note: { zh: 'AWS 本土嘅 Iceberg 方案；data 同 app 都喺 AWS 嗰陣嘅預設。[!assume]', en: 'AWS’s native Iceberg option; the default when data and applications are both on AWS. [!assume]' } },
  ],
  pricing: {
    zh: 'List price，2026-12-12 查核。[!fact]\n- data storage：按 **Cloud Storage** 收費\n- 表管理計算（compaction 等）：**$0.12／DCU 小時**起\n- Metadata storage：**$0.04／GiB 月**起，首 1 GiB 免費\n- Metadata 操作：Class A $6.00／百萬次（每月首 5,000 次免費）；Class B $0.90／百萬次（首 50,000 次免費）\n- query：按 engine 收費（BigQuery 嘅 TiB／slot，或者 Spark 嘅 DCU）\n- cross-cloud：interconnect 係定額（冇按量 egress），但每小時 interconnect 費照計\n\nGoogle 引用嘅「117% ROI」係佢自己委託 Forrester 做嘅 TEI 估算，引用時要講明。',
    en: 'List price, checked 2026-12-12. [!fact]\n- Data storage: billed as **Cloud Storage**\n- Table-management compute (compaction and so on): from **$0.12 per DCU-hour**\n- Metadata storage: from **$0.04 per GiB-month**, first 1 GiB free\n- Metadata operations: Class A $6.00 per million (5,000 free per month); Class B $0.90 per million (50,000 free)\n- Queries: billed by the engine (BigQuery TiB or slots, or Spark DCUs)\n- Cross-cloud: the interconnect is flat-rate (no variable egress), but the hourly interconnect fee still applies\n\nThe “117% ROI” Google quotes is a Forrester TEI estimate that Google commissioned; say so when you cite it.',
  },
  googleMoney: {
    zh: 'Lakehouse 本身嘅收費（DCU、metadata）好細。Google 賺嘅係佢帶嚟嘅：**BigQuery 計算**（slot／TiB）、**Cloud Storage GiB**、**Managed Spark DCU**，同埋上層嘅 **Gemini** consumption。\n\n策略意義大過 unit price：federation 令 Google 可以喺 data 仲喺 AWS 或 Snowflake 嘅客度開始產生 consumption，唔使等一個幾年嘅 migration。之後重度 workload 搬入嚟，係因為平啲，唔係因為被迫。[!assume]',
    en: 'Lakehouse’s own charges (DCUs, metadata) are small. What Google earns is what it brings: **BigQuery compute** (slots or TiB), **Cloud Storage GiB**, **Managed Spark DCUs**, and **Gemini** consumption on top.\n\nThe strategic value exceeds the unit price: federation lets Google start generating consumption in accounts whose data is still in AWS or Snowflake, without waiting for a multi-year migration. Heavy workloads move later because it is cheaper, not because they are forced. [!assume]',
  },
  partnerMoney: {
    zh: 'SI 嘅收入池 [!conv]：\n- **multi-cloud data architecture assessment**：邊啲表喺邊、邊個 catalog 擁有、cross-cloud 讀取成本 model。呢個係 Stage 0–1 最好嘅入場券，因為你唔係叫客人搬\n- **Hadoop／Hive → Iceberg migration**：format transformation、Spark job 搬遷\n- **Catalog 同 permission 整合**：Unity／Glue／Horizon federation、行列級保安對齊\n- **FinOps**：interconnect 定額對 egress、cache 命中率、邊啲表值得搬\n- **Managed services**：表維護、成本監控\n- **行業 accelerator**：建喺開放表上面嘅行業 data model，可以跨客重用\n\n喺 Snowflake 或 Databricks 已經有 practice 嘅 SI 最有優勢：佢哋識兩邊。',
    en: 'The SI revenue pools [!conv]:\n- **Multi-cloud data architecture assessment**: which tables live where, which catalog owns them, a cost model for cross-cloud reads. The best Stage 0–1 entry ticket, because you are not asking the customer to move\n- **Hadoop / Hive → Iceberg migration**: format conversion and Spark job moves\n- **Catalog and permission integration**: Unity / Glue / Horizon federation, aligning row- and column-level security\n- **FinOps**: flat-rate interconnect versus egress, cache hit rates, which tables are worth moving\n- **Managed services**: table maintenance and cost monitoring\n- **Industry accelerators**: industry data models built on open tables, reusable across customers\n\nAn SI that already has a Snowflake or Databricks practice is best placed: it knows both sides.',
  },
  pitch: {
    cfo: { zh: '你唔使為咗用 Google 嘅 AI 而畀一筆幾年嘅 migration 費。data 留喺原位，我哋原地讀，新 workload 先喺 Google 產生價值。cross-cloud 讀取有成本，我哋會用定額 interconnect 將佢變成一個可預測嘅數，並話你知邊啲 data 搬入嚟會平啲。', en: 'You do not have to fund a multi-year migration to use Google’s AI. The data stays where it is, we read it in place, and the new workload produces value on Google first. Cross-cloud reads cost money; we turn that into a predictable number with the flat-rate interconnect and tell you which data would be cheaper moved.' },
    cto: { zh: '表係 Apache Iceberg，放喺你自己個 bucket；catalog 有標準嘅 Iceberg REST endpoint，所以 BigQuery、Spark、Trino 讀嘅係同一份表，唔係複本。Unity Catalog、Glue、Horizon 嘅 federation 同 cross-cloud caching 都已經 GA。邊啲仲係 preview 我會逐樣列出嚟。', en: 'The tables are Apache Iceberg in your own bucket, and the catalog exposes a standard Iceberg REST endpoint, so BigQuery, Spark and Trino read the same table rather than copies. Federation with Unity Catalog, Glue and Horizon, and cross-cloud caching, are GA. I will list exactly what is still preview.' },
    cdo: { zh: '你最頭痛嘅係同一份 data 有五個版本、五套 permission。呢個做法係一份表、一個 catalog、多個 engine，行級同列級 permission 喺 Iceberg 表上面都生效。將來想換 engine，data 唔使郁。', en: 'Your headache is five versions of the same data under five permission models. This gives you one table, one catalog and many engines, with row- and column-level security enforced on Iceberg tables too. If you change engines later, the data does not move.' },
  },
  interviewQs: [
    { q: { zh: 'JD 寫「BigQuery Borderless Lakehouse」，呢個係咩產品？', en: 'The job description says “BigQuery Borderless Lakehouse”. What product is that?' },
      a: { zh: '嚴格嚟講冇呢個產品名。「Borderless Lakehouse」係 Google 官方用語，但係 architecture／方案名，唔係 SKU；產品叫 Lakehouse（前稱 BigLake）。JD 係將 engine BigQuery 同 architecture 名合埋。security 講法：「Google Cloud 嘅 borderless Lakehouse，以 BigQuery 做主要 engine」。然後講得出佢嘅組成：Iceberg 表、runtime catalog 嘅 Iceberg REST endpoint、同 Glue／Unity／Horizon 嘅 catalog federation、cross-cloud interconnect 同 caching。[!fact]', en: 'Strictly, there is no product by that name. “Borderless Lakehouse” is official Google wording, but it names an architecture, not a SKU; the product is Lakehouse (formerly BigLake). The job description joins the BigQuery engine to the architecture name. The safe phrasing is “Google Cloud’s borderless Lakehouse, with BigQuery as the primary engine”. Then name its parts: Iceberg tables, the runtime catalog’s Iceberg REST endpoint, catalog federation with Glue, Unity and Horizon, and the cross-cloud interconnect with caching. [!fact]' } },
    { q: { zh: 'Borderless Lakehouse 同 BigQuery Omni 有咩分別？', en: 'How does borderless Lakehouse differ from BigQuery Omni?' },
      a: { zh: '計算喺邊度行。Omni 將 BigQuery 嘅 data 面放入 AWS／Azure，喺 data 隔籬 scan，只有結果返嚟；代價係功能少（冇 DML、冇 BigQuery ML）同 region 少。Borderless Lakehouse 嘅計算留喺 Google Cloud，用 catalog federation 攞 metadata，bytes 經 interconnect 過嚟再 cache；功能齊，但 bytes 要行。兩者並存，唔係新舊取代。[!fact]', en: 'Where compute runs. Omni puts the BigQuery data plane inside AWS or Azure and scans next to the data, returning only results; the price is fewer features (no DML, no BigQuery ML) and few regions. Borderless Lakehouse keeps compute in Google Cloud, takes metadata through catalog federation and brings bytes over the interconnect with caching; full features, but the bytes travel. The two coexist; one does not supersede the other. [!fact]' } },
    { q: { zh: '邊啲部分係 GA，邊啲係 preview？', en: 'Which parts are GA and which are preview?' },
      a: { zh: '按 2026-12-12 嘅研究 [!fact]：\n- **GA**：managed Iceberg 表（2026-04）；Iceberg V2；remote catalog（Unity Catalog、AWS Glue、Snowflake Horizon、Workday Data Lake）同 cross-cloud caching（2026-11-02）；Iceberg 表嘅行／列級保安同 masking（2026-11-18）\n- **Preview**：Iceberg V3；AlloyDB 讀 Lakehouse 表；用 Storage Write API 寫入 Iceberg\n- **要再核實**：Iceberg REST catalog 喺 2026-04 係 preview，研究文件喺 runtime catalog endpoint 旁邊記咗 2026-10-14 GA，但寫法唔夠清楚係咪兩個 endpoint 都包；引用前睇 release notes。Azure 嘅 interconnect 未見到。', en: 'As researched on 2026-12-12 [!fact]:\n- **GA**: managed Iceberg tables (2026-04); Iceberg V2; remote catalogs (Unity Catalog, AWS Glue, Snowflake Horizon, Workday Data Lake) and cross-cloud caching (2026-11-02); row- and column-level security and masking on Iceberg tables (2026-11-18)\n- **Preview**: Iceberg V3; AlloyDB access to Lakehouse tables; Storage Write API ingest into Iceberg\n- **Re-verify**: the Iceberg REST catalog was preview in 2026-04; the research notes a 2026-10-14 GA date beside the runtime-catalog endpoints, but not clearly enough to say it covers both; check the release notes before quoting. No Azure interconnect was found.' } },
    { q: { zh: '客人話：「zero-copy 即係零成本啦？」', en: 'A customer says: “Zero copy means zero cost, right?”' },
      a: { zh: '唔係。zero-copy 係指冇第二份靜態 data 同冇 ETL 要養。但 query 嗰陣 bytes 仍然要由對方雲過嚟：冇 interconnect 就係按量 egress；有 interconnect 係定額，但每小時費用照計。Cache 幫到重複讀取。所以要問：呢批表每日掃幾多、有幾多係重複嘅。掃得密嘅，搬入嚟平啲。', en: 'No. Zero copy means no second copy at rest and no ETL to maintain. At query time the bytes still travel from the other cloud: without the interconnect that is metered egress; with it, a flat rate whose hourly fee still applies. The cache helps repeat reads. So ask how much of these tables is scanned each day and how much of that is repeated. What is scanned hard is cheaper moved.' } },
  ],
  sources: [
    { label: 'Google Cloud borderless Lakehouse (solutions page)', url: 'https://cloud.google.com/solutions/data-lakehouse', date: D },
    { label: 'Lakehouse for Apache Iceberg (formerly BigLake) — product and pricing', url: 'https://cloud.google.com/products/lakehouse', date: D },
    { label: 'Lakehouse release notes', url: 'https://docs.cloud.google.com/lakehouse/docs/release-notes', date: D },
    { label: 'Lakehouse introduction', url: 'https://docs.cloud.google.com/biglake/docs/introduction', date: D },
    { label: 'Introducing the borderless Lakehouse (blog)', url: 'https://cloud.google.com/blog/products/data-analytics/introducing-the-borderless-lakehouse', date: D },
    { label: 'The future of data lakehouse for the agentic era (Next ’26 blog)', url: 'https://cloud.google.com/blog/products/data-analytics/the-future-of-data-lakehouse-for-the-agentic-era', date: D },
    { label: 'BigQuery Omni introduction', url: 'https://docs.cloud.google.com/bigquery/docs/omni-introduction', date: D },
    { label: 'Etsy customer story', url: 'https://cloud.google.com/customers/etsy-lakehouse', date: D },
  ],
};

/* ------------------------------------------------------------------ */

const knowledgeCatalog: Product = {
  id: 'knowledge-catalog',
  name: 'Knowledge Catalog',
  category: { zh: 'Data governance／metadata', en: 'Data governance / metadata' },
  tagline: { zh: '成個 data 資產嘅 catalog、lineage、quality 同 glossary；而家亦係 AI agent 嘅 context 來源。', en: 'The catalog, lineage, quality and glossary for the whole data estate, and now the context source for AI agents.' },
  status: {
    zh: '前稱 Dataplex Universal Catalog（再之前：Dataplex Catalog、Data Catalog），2026 年 4 月改名，唔使 migration。API、`gcloud dataplex`、`roles/dataplex.*` 同 SKU 仍然寫 Dataplex。[!fact]',
    en: 'Formerly Dataplex Universal Catalog (earlier: Dataplex Catalog, Data Catalog); renamed in April 2026 with no migration needed. The API, `gcloud dataplex`, `roles/dataplex.*` and the SKUs still say Dataplex. [!fact]',
  },
  problem: {
    zh: 'Data 多到冇人知有咩：邊 張 table 先係「客戶」嘅正版？呢個 column 由邊度計出嚟？可唔可以信？邊個負責？以前係人搵唔到 data；而家更嚴重，因為 AI agent 會好有自信咁用錯 張 table。',
    en: 'There is so much data that nobody knows what exists: which table is the authoritative “customer”? Where is this column derived from? Can it be trusted? Who owns it? It used to be people who could not find data; now it is worse, because an AI agent will confidently use the wrong table.',
  },
  before: {
    zh: 'Wiki 頁同 Excel data 字典，寫完嗰日就開始過時；或者買一套獨立嘅 catalog 工具（Collibra、Alation），再整 connector 去每個系統抄 metadata。lineage 靠問同事。',
    en: 'Wiki pages and Excel data dictionaries, stale from the day they were written; or a separate catalog tool (Collibra, Alation) with connectors copying metadata from every system. Lineage meant asking a colleague.',
  },
  how: {
    zh: '類比：你 codebase 嘅 README、type definition 同 `git blame` 加埋，不過係畀 data 用，而且大部分自動產生。\n\n實際機制 [!fact]：\n- **Catalog**：每個 data 資產係一個 entry，上面掛 **aspect**（有型別嘅 metadata）。自動收割 BigQuery、AlloyDB、Spanner、Cloud Storage、Looker、Lakehouse runtime catalog；Oracle、PostgreSQL、Collibra 用 connector\n- **lineage**：追蹤 data 由邊 張 table 去邊 張 table，去到 column 級\n- **data quality 同 profiling**：規則庫加 ML 異常偵測嘅 scan\n- **Business glossary** 同 governance 審批流程\n- **AI 產生嘅 metadata**：Gemini 寫表同 column 描述；enrichment agent 由 wiki、README、chat log 挖 context（preview）\n- **Data product**：將一組資產連埋 access 群組、contract、aspect 包裝成一個可以申請使用嘅產品\n- **畀 agent 用**：語義搜尋、`LookupContext` API、verified queries、代管嘅遠端 MCP server、ADK 整合\n\n類比喺邊度失效：自動收割到嘅係技術 metadata（schema、位置）。「呢個數字業務上代表咩」同「邊個負責」仍然要人去定，工具代替唔到。',
    en: 'Analogy: your codebase’s README, type definitions and `git blame` combined, but for data, and mostly generated automatically.\n\nThe actual mechanism [!fact]:\n- **Catalog**: each data asset is an entry carrying **aspects** (typed metadata). Harvested automatically from BigQuery, AlloyDB, Spanner, Cloud Storage, Looker and the Lakehouse runtime catalog; connectors for Oracle, PostgreSQL and Collibra\n- **Lineage**: tracks data from table to table, down to column level\n- **Data quality and profiling**: scans using rule libraries and ML anomaly detection\n- **Business glossary** and a governance review workflow\n- **AI-generated metadata**: Gemini writes table and column descriptions; enrichment agents mine wikis, READMEs and chat logs for context (preview)\n- **Data products**: a bundle of assets with access groups, contracts and aspects, packaged as something people can request\n- **For agents**: semantic search, the `LookupContext` API, verified queries, a hosted remote MCP server and ADK bindings\n\nWhere the analogy breaks: what is harvested automatically is technical metadata (schema, location). What a number means to the business and who owns it still has to be decided by people; the tool cannot do that for you.',
  },
  where: {
    zh: '喺所有階段下面嘅 governance 層。佢唔儲業務 data，亦唔執行 query；佢儲嘅係「關於 data 嘅 data」。permission 執行喺 BigQuery／IAM 嗰邊，Knowledge Catalog 係令人同 agent 知道有咩、信唔信得過。',
    en: 'The governance layer under every stage. It stores no business data and runs no queries; it holds data about data. Access is enforced in BigQuery and IAM; Knowledge Catalog is what lets people and agents know what exists and whether to trust it.',
  },
  flow: {
    cols: [
      { label: { zh: 'Data 資產', en: 'Data assets' }, nodes: [
        { id: 'bq', label: 'BigQuery', kind: 'analytics' },
        { id: 'db', label: 'Spanner / AlloyDB', kind: 'source' },
        { id: 'gcs', label: 'Cloud Storage', kind: 'store' },
        { id: 'lk', label: 'Looker', kind: 'analytics' },
      ] },
      { label: { zh: '自動收割', en: 'Harvest' }, nodes: [
        { id: 'meta', label: { zh: '技術 metadata', en: 'Technical metadata' }, sub: { zh: '免費', en: 'free' }, kind: 'gov', note: { zh: '自動收割嘅技術 metadata 唔收 storage 費（lineage metadata 例外）。', en: 'Auto-ingested technical metadata carries no storage charge (lineage metadata does).' } },
      ] },
      { label: 'Knowledge Catalog', nodes: [
        { id: 'lin', label: { zh: 'Lineage', en: 'Lineage' }, sub: 'premium DCU', kind: 'gov', note: { zh: 'Lineage、quality、profiling 用 premium processing：$0.089/DCU 小時。', en: 'Lineage, quality and profiling use premium processing at $0.089/DCU-hour.' } },
        { id: 'dq', label: { zh: 'Quality scan', en: 'Quality scans' }, sub: 'premium DCU', kind: 'gov' },
        { id: 'gl', label: 'Glossary', sub: { zh: '人手定義', en: 'human-defined' }, kind: 'gov', note: { zh: '業務詞彙：呢部分冇得自動化，要有擁有人。', en: 'Business terms: this part cannot be automated and needs an owner.' } },
        { id: 'dp', label: 'Data products', kind: 'gov' },
      ] },
      { label: { zh: '使用者', en: 'Consumers' }, nodes: [
        { id: 'ppl', label: { zh: 'Analyst／steward', en: 'Analysts / stewards' }, sub: { zh: '搜尋免費', en: 'search is free' }, kind: 'app' },
        { id: 'ag', label: 'AI agents', sub: 'MCP · LookupContext', kind: 'ai', note: { zh: 'Agent 揀表之前先問 catalog：有咩表、邊張認證咗、metric 點定義。', en: 'Before choosing a table an agent asks the catalog: what exists, which table is certified, how a metric is defined.' } },
      ] },
    ],
    edges: [
      { from: 'bq', to: 'meta', animated: true }, { from: 'db', to: 'meta', animated: true }, { from: 'gcs', to: 'meta', animated: true }, { from: 'lk', to: 'meta', animated: true },
      { from: 'meta', to: 'lin' }, { from: 'meta', to: 'dq' }, { from: 'meta', to: 'dp' },
      { from: 'gl', to: 'ppl' }, { from: 'dp', to: 'ppl' }, { from: 'lin', to: 'ag', dashed: true }, { from: 'dp', to: 'ag', dashed: true }, { from: 'gl', to: 'ag', dashed: true },
    ],
  },
  useWhen: [
    { zh: 'Data 資產主要喺 Google Cloud，想要唔使養 connector 嘅 catalog 同 lineage', en: 'The estate is mainly on Google Cloud and you want a catalog and lineage without maintaining connectors' },
    { zh: '準備上 AI agent 或對話式分析：agent 需要可信嘅 context', en: 'You are about to deploy AI agents or conversational analytics: agents need trustworthy context' },
    { zh: '監管要求 data lineage 同 quality 證明（銀行、保險）', en: 'A regulator requires evidence of lineage and data quality (banking, insurance)' },
    { zh: '想用 data product 嘅方式做 data mesh：各業務線擁有自己嘅 data', en: 'You want data mesh through data products, with each business line owning its data' },
  ],
  notWhen: [
    { zh: 'Data 資產橫跨好多非 Google 系統，而且已經有成熟嘅企業 catalog（Collibra、Purview、Unity Catalog）：整合佢，唔好取代', en: 'The estate spans many non-Google systems and a mature enterprise catalog (Collibra, Purview, Unity Catalog) is in place: integrate with it rather than replace it' },
    { zh: '以為買咗工具就有 governance：冇擁有人、冇流程，catalog 只會係一個冇人睇嘅清單', en: 'You expect the tool to be the governance: with no owners and no process, a catalog is a list nobody reads' },
    { zh: '依賴 preview 功能（enrichment agent）做受監管嘅 production 流程', en: 'You would depend on preview features (enrichment agents) for a regulated production process' },
  ],
  alternatives: [
    { name: 'Databricks Unity Catalog', note: { zh: '跨三個雲、連 AI traffic 都管嘅 catalog；Databricks 客嘅預設。', en: 'A catalog across three clouds that now governs AI traffic too; the default for Databricks customers.' } },
    { name: 'Microsoft Purview', note: { zh: 'Microsoft ecosystem 嘅 governance catalog，同 Fabric／OneLake 整合。', en: 'The governance catalog of the Microsoft ecosystem, integrated with Fabric and OneLake.' } },
    { name: 'Collibra / Alation', note: { zh: '獨立、跨 platform 嘅企業 catalog，業務 governance 流程較成熟；Knowledge Catalog 有 Collibra connector。[!assume]', en: 'Independent, cross-platform enterprise catalogs with more mature business-governance workflow; Knowledge Catalog has a Collibra connector. [!assume]' } },
    { name: 'Snowflake Horizon Catalog', note: { zh: 'Snowflake 入面嘅 governance 層。', en: 'The governance layer inside Snowflake.' } },
  ],
  pricing: {
    zh: 'List price，2026-12-12 查核。[!fact]\n- **Standard processing：$0.06／DCU 小時**（每月首 100 DCU 小時免費）：Cloud Storage metadata 收割\n- **Premium processing：$0.089／DCU 小時**：lineage、data quality、profiling\n- **Metadata storage**：約 **$2／GiB 月**；首 1 MiB 免費；自動收割嘅技術 metadata 免費（lineage metadata 要計）\n- **Data insights 同 enrichment**：按 data token，$3／1M input、$20／1M output（enrichment 喺 GA 先開始計）\n- **免費**：API call、catalog 搜尋、lake／zone／asset 組織\n\nDCU = Data Compute Unit，Google 幾個 data 服務共用嘅計算計量單位。',
    en: 'List price, checked 2026-12-12. [!fact]\n- **Standard processing: $0.06 per DCU-hour** (100 DCU-hours free each month): Cloud Storage metadata harvesting\n- **Premium processing: $0.089 per DCU-hour**: lineage, data quality, profiling\n- **Metadata storage**: about **$2 per GiB-month**; first 1 MiB free; auto-ingested technical metadata is free (lineage metadata is not)\n- **Data insights and enrichment**: data tokens at $3 per 1M input and $20 per 1M output (enrichment billing starts at GA)\n- **Free**: API calls, catalog search, lake / zone / asset organisation\n\nDCU = Data Compute Unit, the compute meter shared by several Google data services.',
  },
  googleMoney: {
    zh: '直接收入（DCU 小時、metadata GiB、data token）細。佢嘅價值係間接嘅：(1) quality scan 同 profiling 本身會喺 BigQuery 上面跑 query；(2) 有 catalog 嘅 data 先會被更多人同 agent 用，即係更多 BigQuery 同 Gemini consumption；(3) 佢令 platform 更難被取代，因為 lineage 同 glossary 係累積落嚟嘅資產。[!assume]',
    en: 'Direct revenue (DCU-hours, metadata GiB, data tokens) is small. Its value is indirect: (1) quality scans and profiling themselves run queries on BigQuery; (2) catalogued data gets used by more people and agents, meaning more BigQuery and Gemini consumption; (3) it makes the platform harder to displace, because lineage and glossary are accumulated assets. [!assume]',
  },
  partnerMoney: {
    zh: '呢個產品嘅錢幾乎全部喺服務度，因為難嘅係人同流程 [!conv]：\n- **governance assessment 同 operating model**：邊個係 data owner、steward，點審批。consultant 味最重，rate 最高\n- **Glossary 同 data product 設計**：同業務線一齊定義\n- **data quality 規則實施**：按監管要求（例如銀行 report）寫規則同 dashboard\n- **AI 就緒度項目**：上 agent 之前嘅「context 工程」：verified queries、描述、認證表。而家最易賣\n- **Managed services**：持續嘅 stewardship 同 quality 監控\n- **行業 accelerator**：預製嘅行業 glossary 同 quality 規則包',
    en: 'Almost all the money in this product is in services, because the hard part is people and process [!conv]:\n- **Governance assessment and operating model**: who the data owners and stewards are and how approvals work. The most consultative work, at the highest rates\n- **Glossary and data-product design**: defined together with the business lines\n- **Data-quality rule implementation**: rules and dashboards against regulatory requirements such as bank reporting\n- **AI-readiness projects**: the “context engineering” before agents go live: verified queries, descriptions, certified tables. The easiest to sell right now\n- **Managed services**: ongoing stewardship and quality monitoring\n- **Industry accelerators**: pre-built industry glossaries and quality rule packs',
  },
  pitch: {
    cfo: { zh: '你個 data team 有相當一部分時間用嚟搵 data 同核對數字，唔係做分析。Catalog 同 lineage 將呢部分時間攞返。對監管 report 嚟講，講得出每個數字由邊度嚟，係 audit 成本同罰款風險嘅問題。', en: 'A good share of your data team’s time goes on finding data and reconciling numbers rather than analysing. A catalog and lineage give that time back. For regulatory reporting, being able to show where each number came from is a matter of audit cost and fine risk.' },
    cto: { zh: 'Google Cloud 上面嘅資產係自動收割，唔使養 connector；lineage 去到 column 級；agent 可以經 MCP server 同 LookupContext API 攞 context。佢唔執行 permission，permission 仍然喺 IAM 同 BigQuery。', en: 'Assets on Google Cloud are harvested automatically with no connectors to maintain; lineage goes to column level; agents get context through an MCP server and the LookupContext API. It does not enforce access; that stays in IAM and BigQuery.' },
    cdo: { zh: '你嘅 AI 計劃會唔會成功，好大程度睇 agent 攞唔攞到啱嘅 context：邊 張 table 係正版、metric 點計、data 新唔新鮮。呢個就係放呢啲答案嘅地方。工具我哋裝到，但 owner 同定義要你嘅業務線落手，我哋會幫你設計個流程。', en: 'Whether your AI programme works depends heavily on whether agents get the right context: which table is authoritative, how a metric is calculated, how fresh the data is. This is where those answers live. We can install the tool, but ownership and definitions have to come from your business lines, and we will help you design that process.' },
  },
  interviewQs: [
    { q: { zh: '點解 Google 將 Dataplex 改名做 Knowledge Catalog？改咗啲咩？', en: 'Why did Google rename Dataplex to Knowledge Catalog, and what changed?' },
      a: { zh: '定位由「畀人用嘅 data catalog」變成「畀 agent 用嘅 context graph」：加咗語義搜尋、LookupContext API、MCP server、AI 產生嘅描述。底層功能（catalog、lineage、quality、glossary）冇變，API 同 IAM 名都冇變，亦唔使 migration。面試時講得出「品牌變、API 冇變」顯示你睇過文件。[!fact]', en: 'The positioning moved from a data catalog for people to a context graph for agents: semantic search, the LookupContext API, an MCP server and AI-generated descriptions were added. The underlying functions (catalog, lineage, quality, glossary) did not change, nor did the API and IAM names, and no migration is needed. Saying “the brand changed, the API did not” shows you read the documentation. [!fact]' } },
    { q: { zh: 'Lineage （lineage）對一間銀行實際有咩用？', en: 'What is lineage actually for, in a bank?' },
      a: { zh: '三樣。影響分析：改一個源 column 之前，知道 downstream 邊啲 report 會受影響。根因分析：監管 report 個數錯咗，可以逐層追返上去。audit：向 regulator 證明一個數字嘅來源同 transformation 過程。column 級 lineage 先做到呢三樣；表級太粗。', en: 'Three things. Impact analysis: before changing a source column, know which downstream reports are affected. Root-cause analysis: when a regulatory figure is wrong, trace it back layer by layer. Audit: show a regulator the origin and transformation of a number. Column-level lineage is what makes these possible; table level is too coarse.' } },
    { q: { zh: 'Knowledge Catalog 同 Looker 嘅 semantic layer 有咩分別？唔係重複咩？', en: 'How does Knowledge Catalog differ from Looker’s semantic layer? Is it not duplication?' },
      a: { zh: '唔同層次。Knowledge Catalog 答「有咩 data、喺邊、邊個負責、信唔信得過、由邊度嚟」。LookML 答「revenue 呢個 metric 用咩 SQL 計、表點 join」，而且可以執行。Agent 兩樣都要：先用 catalog 搵到啱嘅 data，再用 semantic layer 計啱個數。Looker 嘅 metadata 會被 Knowledge Catalog 收割。', en: 'They sit at different levels. Knowledge Catalog answers “what data exists, where, who owns it, can it be trusted, where did it come from”. LookML answers “what SQL computes revenue and how the tables join”, and it is executable. An agent needs both: the catalog to find the right data, then the semantic layer to compute the right number. Looker’s metadata is harvested by Knowledge Catalog.' } },
  ],
  sources: [
    { label: 'Transition from Dataplex Universal Catalog', url: 'https://docs.cloud.google.com/knowledge-catalog/docs/transition-dataplex-universal-catalog', date: D },
    { label: 'Knowledge Catalog introduction', url: 'https://docs.cloud.google.com/dataplex/docs/introduction', date: D },
    { label: 'Data products overview', url: 'https://docs.cloud.google.com/dataplex/docs/data-products-overview', date: D },
    { label: 'Knowledge Catalog pricing', url: 'https://cloud.google.com/dataplex/pricing', date: D },
    { label: 'BigQuery data governance', url: 'https://docs.cloud.google.com/bigquery/docs/data-governance', date: D },
  ],
};

/* ------------------------------------------------------------------ */

const cloudStorage: Product = {
  id: 'cloud-storage',
  name: 'Cloud Storage',
  category: { zh: 'Object storage', en: 'Object storage' },
  tagline: { zh: '放任何 file 嘅地方：原始 data、Iceberg 表、backup、AI training data。data lake 同 lakehouse 嘅地基。', en: 'Where any file lives: raw data, Iceberg tables, backups, AI training data. The foundation of the lake and the lakehouse.' },
  problem: {
    zh: '企業有大量唔啱放入 database 嘅嘢：PDF、圖片、錄音、log、其他系統倒出嚟嘅 file。佢哋要平、要耐久、要幾乎無限大，而且唔同嘅工具都要讀到。',
    en: 'Enterprises hold a great deal that does not belong in a database: PDFs, images, audio, logs, files dumped from other systems. They need somewhere cheap, durable and practically unlimited that many tools can read.',
  },
  before: {
    zh: 'NAS／SAN file 伺服器同磁帶庫：capacity 要預先買，擴容係一個項目，分析工具要透過 file 系統逐部機掛載。Hadoop HDFS 將 storage 同計算綁喺同一批機上面。',
    en: 'NAS / SAN file servers and tape libraries: capacity bought in advance, expansion as a project, analytics tools mounting file systems machine by machine. Hadoop HDFS tied storage to the same machines as compute.',
  },
  how: {
    zh: '類比：一個無限大嘅衣帽間。你交一件嘢（object）入去，攞返一個號碼牌（bucket＋object name）；之後憑牌攞返成件嘢。\n\n實際機制：data 以 object 形式放喺 bucket，經 HTTP API 成個讀寫。storage 分四個 class，越凍越平，但有最短存放期同讀取費 [!fact]：Standard、Nearline（30 日）、Coldline（90 日）、Archive（365 日）。**Autoclass** 會按 access 情況自動搬 class。新出嘅 **Rapid Cache**（讀取 cache）同 **Rapid Bucket**（zonal 高效能 bucket）係為 AI 同分析嘅讀取速度而設。\n\n類比喺邊度失效：你唔可以叫衣帽間「只改件褸嘅一粒鈕」。Object 冇逐行更新，亦冇 transaction。要喺 file 上面有「表」嘅行為，就要 Iceberg 呢類表 format （即係 Lakehouse 做嘅嘢）。',
    en: 'Analogy: an unlimited cloakroom. You hand over an item (an object) and get a ticket (bucket plus object name); later the ticket gets you the whole item back.\n\nThe actual mechanism: data is stored as objects in buckets and read or written whole over an HTTP API. There are four storage classes, cheaper as they get colder but with minimum durations and retrieval fees [!fact]: Standard, Nearline (30 days), Coldline (90 days), Archive (365 days). **Autoclass** moves objects between classes based on access. The newer **Rapid Cache** (a read cache) and **Rapid Bucket** (a zonal high-performance bucket) target read speed for AI and analytics.\n\nWhere the analogy breaks: you cannot ask the cloakroom to change one button on the coat. Objects have no row-level updates and no transactions. For table behaviour over files you need a table format such as Iceberg, which is what Lakehouse provides.',
  },
  where: {
    zh: 'Storage 階段嘅最底層。upstream：原始 file 落地（landing zone）、Datastream 同 Pub/Sub 都可以寫入佢。downstream：Lakehouse／Iceberg 表、BigQuery external table、Spark、Gemini 都由佢讀。',
    en: 'The bottom of the storage stage. Upstream: raw files land here (the landing zone), and Datastream and Pub/Sub can both write to it. Downstream: Lakehouse / Iceberg tables, BigQuery external tables, Spark and Gemini all read from it.',
  },
  flow: {
    cols: [
      { label: { zh: '寫入', en: 'Writers' }, nodes: [
        { id: 'files', label: { zh: '原始 file', en: 'Raw files' }, sub: 'PDF · log · CSV', kind: 'source' },
        { id: 'ds', label: 'Datastream', sub: 'CDC', kind: 'ingest' },
        { id: 'ps', label: 'Pub/Sub', sub: 'GCS subscription', kind: 'ingest' },
      ] },
      { label: 'Cloud Storage', nodes: [
        { id: 'std', label: 'Standard', sub: '≈ $0.020/GiB', kind: 'store', note: { zh: '熱 data：冇最短存放期，冇讀取費。', en: 'Hot data: no minimum duration, no retrieval fee.' } },
        { id: 'near', label: 'Nearline', sub: '≈ $0.010/GiB', kind: 'store', note: { zh: '最短 30 日，讀取 $0.01/GiB。', en: 'Minimum 30 days, retrieval $0.01/GiB.' } },
        { id: 'cold', label: 'Coldline', sub: '≈ $0.004/GiB', kind: 'store', note: { zh: '最短 90 日，讀取 $0.02/GiB。', en: 'Minimum 90 days, retrieval $0.02/GiB.' } },
        { id: 'arch', label: 'Archive', sub: '≈ $0.0012/GiB', kind: 'store', note: { zh: '最短 365 日，讀取 $0.05/GiB。保留七年嘅 compliance file 放呢度。', en: 'Minimum 365 days, retrieval $0.05/GiB. Seven-year compliance archives go here.' } },
      ] },
      { label: { zh: '讀取', en: 'Readers' }, nodes: [
        { id: 'lh', label: 'Lakehouse', sub: 'Iceberg', kind: 'store' },
        { id: 'bq', label: 'BigQuery', sub: { zh: 'External table', en: 'external tables' }, kind: 'analytics' },
        { id: 'spark', label: 'Managed Spark', kind: 'transform' },
        { id: 'gem', label: 'Gemini', sub: { zh: '文件／圖片', en: 'docs / images' }, kind: 'ai' },
      ] },
    ],
    edges: [
      { from: 'files', to: 'std', animated: true }, { from: 'ds', to: 'std', animated: true }, { from: 'ps', to: 'std', animated: true },
      { from: 'std', to: 'near', dashed: true, label: 'Autoclass' }, { from: 'near', to: 'cold', dashed: true }, { from: 'cold', to: 'arch', dashed: true },
      { from: 'std', to: 'lh' }, { from: 'std', to: 'bq' }, { from: 'std', to: 'spark' }, { from: 'std', to: 'gem' },
    ],
    caption: { zh: '價錢係每 GiB 月，regional，us-central1，2026-12-12。[!fact]', en: 'Prices are per GiB-month, regional, us-central1, 2026-12-12. [!fact]' },
  },
  useWhen: [
    { zh: '原始 data 嘅 landing zone 同 data lake', en: 'The landing zone for raw data and the data lake' },
    { zh: 'Iceberg／Parquet open format 表嘅底層 storage', en: 'The storage under Iceberg / Parquet open-format tables' },
    { zh: 'Unstructured data （文件、圖片、影音）畀 AI 處理', en: 'Unstructured data (documents, images, media) for AI processing' },
    { zh: 'Backup 同 compliance 歸檔（用凍嘅 class）', en: 'Backups and compliance archives (in the cold classes)' },
  ],
  notWhen: [
    { zh: '逐行嘅 transaction 式讀寫：用 database', en: 'Row-level transactional access: use a database' },
    { zh: '經常讀取嘅 data 放入 Coldline／Archive：讀取費同最短存放期會令佢貴過 Standard', en: 'Frequently read data in Coldline or Archive: retrieval fees and minimum durations make it dearer than Standard' },
    { zh: '好多細 file 嘅分析：每個 object 都係一次操作，又慢又貴；要先 compaction（Lakehouse 幫你做）', en: 'Analytics over huge numbers of tiny files: each object is an operation, slow and costly; compact first (Lakehouse does this for you)' },
    { zh: '純 SQL 分析而冇 open format 要求：BigQuery 原生 storage 更簡單', en: 'Pure SQL analytics with no open-format requirement: BigQuery native storage is simpler' },
  ],
  alternatives: [
    { name: 'Amazon S3', note: { zh: 'Object storage 嘅事實標準；大部分企業 data lake 喺呢度。Borderless Lakehouse 就係為咗原地讀 S3 而設。', en: 'The de facto standard for object storage; most enterprise lakes are here. Borderless Lakehouse exists to read S3 in place.' } },
    { name: 'Azure Data Lake Storage Gen2 / OneLake', note: { zh: 'Microsoft 嘅對應產品；OneLake 係 Fabric 嘅統一 storage 層。[!assume]', en: 'Microsoft’s counterparts; OneLake is Fabric’s unified storage layer. [!assume]' } },
    { name: 'BigQuery native storage', note: { zh: 'Structured 分析 data 嘅另一個選擇：功能更多，但唔係 open format。Active logical 約 $0.023/GiB 月，同 Standard class 相若。', en: 'The other option for structured analytical data: more features, but not an open format. Active logical ≈ $0.023/GiB-month, close to the Standard class.' } },
  ],
  pricing: {
    zh: 'List price，regional，us-central1，2026-12-12 查核。[!fact]\n- **Standard**：約 $0.020／GiB 月；冇最短存放期；讀取免費\n- **Nearline**：約 $0.010；最短 30 日；讀取 $0.01／GiB\n- **Coldline**：約 $0.004；最短 90 日；讀取 $0.02／GiB\n- **Archive**：約 $0.0012；最短 365 日；讀取 $0.05／GiB\n\n另外仲有操作次數收費同**network egress**（data 離開 Google Cloud 或跨 region）。今次研究冇記低 egress 費率，報價前要查價目表。Egress 通常係客人最低估嘅一項。[!conv]',
    en: 'List price, regional, us-central1, checked 2026-12-12. [!fact]\n- **Standard**: ≈ $0.020 per GiB-month; no minimum duration; retrieval free\n- **Nearline**: ≈ $0.010; 30-day minimum; retrieval $0.01 per GiB\n- **Coldline**: ≈ $0.004; 90-day minimum; retrieval $0.02 per GiB\n- **Archive**: ≈ $0.0012; 365-day minimum; retrieval $0.05 per GiB\n\nOperations and **network egress** (data leaving Google Cloud or crossing regions) are charged on top. Egress rates were not captured in this research; check the price list before quoting. Egress is usually the line customers underestimate most. [!conv]',
  },
  googleMoney: {
    zh: '按 **GiB 月**收費，unit price 低但量大，而且只會增加：data 好少會被刪。真正嘅價值係**data 引力**：data 喺邊個雲，計算（BigQuery、Spark、Gemini）就跟住喺邊個雲，而搬走要畀 egress。所以 Cloud Storage 係成個 platform consumption 嘅錨。[!assume]',
    en: 'Billed per **GiB-month**: a low unit price on large and only-growing volume, since data is rarely deleted. The real value is **data gravity**: whichever cloud holds the data attracts the compute (BigQuery, Spark, Gemini), and leaving costs egress. Cloud Storage is therefore the anchor of consumption for the whole platform. [!assume]',
  },
  partnerMoney: {
    zh: '單獨賣 Cloud Storage 冇乜服務收入；佢通常包喺更大嘅項目入面 [!conv]：\n- **data lake／landing zone 設計**：bucket 結構、命名、permission、lifecycle。屬於 cloud foundation 項目\n- **migration**：由 on-prem NAS、HDFS 或 S3 搬 data\n- **FinOps**：storage class 同 lifecycle 優化、egress 分析。見效快，客人易買\n- **Managed services**：backup 同歸檔運維\n- **行業 accelerator**：文件處理 pipeline（例如保險索償文件入 bucket → Gemini 抽取 → BigQuery）',
    en: 'Cloud Storage alone carries little services revenue; it is usually part of a larger project [!conv]:\n- **Lake / landing-zone design**: bucket structure, naming, permissions, lifecycle. Part of a cloud foundation engagement\n- **Migration**: moving data from on-premises NAS, HDFS or S3\n- **FinOps**: storage class and lifecycle optimisation, egress analysis. Quick results that customers buy readily\n- **Managed services**: backup and archive operations\n- **Industry accelerators**: document pipelines (insurance claim documents into a bucket → Gemini extraction → BigQuery)',
  },
  pitch: {
    cfo: { zh: 'Storage 成本主要睇你放啱 class 未。七年 compliance 歸檔放 Archive 大約係 Standard 價錢嘅 6%（$0.0012 對 $0.020）。我哋會設自動規則，等 data 凍咗就自動搬，唔使靠人記。', en: 'Storage cost is mostly about whether data sits in the right class. A seven-year compliance archive in Archive costs about 6% of the Standard price ($0.0012 against $0.020). We set automatic rules so data moves as it cools, without relying on anyone’s memory.' },
    cto: { zh: '一個 API、四個 class、冇 capacity 規劃。佢係 Iceberg 表、BigQuery external table 同 Gemini 嘅共同底層，所以 data 放一次，多個 engine 用。要留意嘅係 egress 同細 file 問題，設計 bucket 嗰陣就要處理。', en: 'One API, four classes, no capacity planning. It is the common layer under Iceberg tables, BigQuery external tables and Gemini, so data is stored once and used by many engines. The things to watch are egress and small files, both to be dealt with at bucket design time.' },
    cdo: { zh: '你大部分未用過嘅 data 係 unstructured 嘅：contract、錄音、圖片。佢哋而家就喺 file 伺服器度。放入 Cloud Storage 再用 Knowledge Catalog 編目，係令 AI 用到呢批 data 嘅第一步。', en: 'Most of your unused data is unstructured: contracts, recordings, images. Today it sits on file servers. Putting it in Cloud Storage and cataloguing it with Knowledge Catalog is the first step to letting AI use it.' },
  },
  interviewQs: [
    { q: { zh: 'Object storage 同 database 有咩根本分別？', en: 'What is the fundamental difference between object storage and a database?' },
      a: { zh: 'Object storage 嘅單位係成個 file：成個寫、成個讀，冇逐行更新、冇 index、冇 transaction。database 嘅單位係行同 transaction。所以 object storage 平同無限大，但要「表」嘅行為（schema、ACID、time travel）就要喺上面加一層表 format，例如 Iceberg。', en: 'The unit of object storage is the whole file: written whole and read whole, with no row-level updates, no indexes and no transactions. The unit of a database is the row and the transaction. That is why object storage is cheap and unlimited, and why table behaviour (schema, ACID, time travel) needs a table format such as Iceberg on top.' } },
    { q: { zh: '客人將所有 log 放晒入 Archive class 慳錢，之後投訴張單貴咗。點解？', en: 'A customer put all logs in the Archive class to save money, then complained the bill went up. Why?' },
      a: { zh: 'Archive 有 365 日最短存放期同 $0.05/GiB 讀取費。如果啲 log 會俾人查（例如出事要調查）或者一年內刪除，讀取費同提早刪除費會蓋過慳到嘅 storage 費。計一計 [!illus]：1 TiB 喺 Archive 一個月約 $1.2，但讀一次成個 TiB 係 1,024 × $0.05 ≈ $51。應該按 access 模式揀 class，或者用 Autoclass。', en: 'Archive has a 365-day minimum and a $0.05/GiB retrieval fee. If the logs are queried (an incident investigation, say) or deleted within a year, retrieval and early-deletion charges swamp the storage saving. Work it through [!illus]: 1 TiB in Archive costs about $1.20 a month, but reading that TiB once costs 1,024 × $0.05 ≈ $51. Choose the class by access pattern, or use Autoclass.' } },
    { q: { zh: '點解話 Cloud Storage 係「data 引力」嘅來源？', en: 'Why is Cloud Storage called the source of “data gravity”?' },
      a: { zh: '因為計算跟住 data 行。data 喺 Cloud Storage，BigQuery、Spark、Gemini 喺同一個雲讀就冇 egress；搬去第二個雲就要畀錢同時間。所以邊個雲攞到 data 嘅靜態 storage，邊個雲就攞到之後大部分嘅計算 consumption。呢個亦解釋咗點解 Google 要做 borderless Lakehouse：data 引力喺 AWS 嗰邊嗰陣，佢需要一個唔使搬 data 嘅入場方法。', en: 'Because compute follows data. With data in Cloud Storage, BigQuery, Spark and Gemini read it in the same cloud with no egress; moving it elsewhere costs money and time. So whichever cloud holds the data at rest captures most of the compute that follows. It also explains why Google built borderless Lakehouse: when the gravity is on the AWS side, it needs a way in that does not require moving the data.' } },
  ],
  sources: [
    { label: 'Cloud Storage pricing', url: 'https://cloud.google.com/storage/pricing', date: D },
    { label: 'Lakehouse introduction (Iceberg on Cloud Storage)', url: 'https://docs.cloud.google.com/biglake/docs/introduction', date: D },
    { label: 'BigQuery: loading data and external tables', url: 'https://docs.cloud.google.com/bigquery/docs/loading-data', date: D },
  ],
};

/* ------------------------------------------------------------------ */

const looker: Product = {
  id: 'looker',
  name: 'Looker',
  category: { zh: 'BI／semantic layer', en: 'BI / semantic layer' },
  tagline: { zh: '企業 BI，核心係 LookML：metric 喺 code 入面定義一次，dashboard、API 同 AI agent 都用同一個定義。', en: 'Enterprise BI built on LookML: metrics are defined once in code, and dashboards, APIs and AI agents all use the same definition.' },
  status: {
    zh: 'Looker 同 **Data Studio**（前稱 Looker Studio，2026-04-10 改返原名）係兩個產品。Google 嘅講法：Data Studio 做個人探索，Looker 做受 governance 嘅 metric。[!fact]',
    en: 'Looker and **Data Studio** (formerly Looker Studio; the name reverted on 2026-04-10) are two products. Google’s line: Data Studio for personal exploration, Looker for governed metrics. [!fact]',
  },
  problem: {
    zh: '開會嗰陣 Finance 同 Sales 各自攞住一個「revenue」，兩個數唔同，然後用半個鐘爭邊個啱。原因係每個 dashboard 入面都有自己一條 SQL，各自決定計唔計退款、計唔計稅。',
    en: 'In the meeting, Finance and Sales each bring a “revenue” number, the two differ, and half an hour goes on arguing which is right. The cause is that every dashboard holds its own SQL, each deciding separately whether refunds or tax count.',
  },
  before: {
    zh: '兩種做法：傳統 BI（Cognos、BusinessObjects）由 IT 中央控制，改一個 report 要排期幾星期；或者自助工具（Tableau、Excel）人人都可以整，但每個 workbook 有自己嘅邏輯，冇一個數係一致嘅。',
    en: 'Two approaches: traditional BI (Cognos, BusinessObjects) centrally controlled by IT, with weeks of queue to change a report; or self-service tools (Tableau, Excel) where anyone can build but every workbook has its own logic and no number agrees.',
  },
  how: {
    zh: '類比：你唔會畀每個前端自己直接寫 SQL 入 database；你會整一層 API，業務邏輯放喺嗰度。LookML 就係 data 嘅 API 層。\n\n實際機制：**LookML** 係一種寫喺 Git 入面嘅建模語言，定義 dimension、measure 同表之間點 join。user 喺 Explore 揀 column，Looker real-time 產生 SQL，推落 data warehouse （例如 BigQuery）執行。Looker 自己唔儲 data。[!assume]\n\n**Conversational Analytics in Looker**：用自然語言發問，問題係經 LookML 解析，所以 join、metric 同 permission 都係由 model 帶入，唔係由 LLM 估。一個 data agent 最多跨 5 個 Explore。[!fact]\n\n類比喺邊度失效：API 層寫一次就得；semantic layer 要持續維護。業務定義會變，冇人負責嘅 LookML model 好快會同現實脫節。',
    en: 'Analogy: you would not let every front end write SQL straight into the database; you build an API layer and keep the business logic there. LookML is the API layer for data.\n\nThe actual mechanism: **LookML** is a modelling language kept in Git that defines dimensions, measures and how tables join. A user picks fields in an Explore; Looker generates SQL on the spot and pushes it down to the warehouse (BigQuery, for example) to run. Looker itself stores no data. [!assume]\n\n**Conversational Analytics in Looker**: questions asked in natural language resolve through LookML, so joins, metrics and permissions come from the model rather than from the LLM’s guess. One data agent spans up to 5 Explores. [!fact]\n\nWhere the analogy breaks: an API layer is written once; a semantic layer needs continuous upkeep. Business definitions change, and a LookML model nobody owns drifts from reality quickly.',
  },
  where: {
    zh: '分析階段嘅最後一層，喺 data warehouse 同使用者（人同 agent）之間。佢唔搬 data、唔儲 data；每一下互動最終都係一條 BigQuery query。',
    en: 'The last layer of the analytics stage, between the warehouse and its consumers, human or agent. It moves and stores no data; every interaction ends as a BigQuery query.',
  },
  widget: 'products/semantic-layer',
  flow: {
    cols: [
      { label: { zh: 'Data warehouse', en: 'Warehouse' }, nodes: [
        { id: 'bq', label: 'BigQuery', sub: { zh: '表', en: 'tables' }, kind: 'analytics', note: { zh: 'Looker 產生嘅 SQL 喺呢度執行，按 BigQuery 收費。', en: 'The SQL Looker generates runs here and bills as BigQuery.' } },
      ] },
      { label: { zh: 'Semantic layer', en: 'Semantic layer' }, nodes: [
        { id: 'lkml', label: 'LookML', sub: 'Git', kind: 'gov', note: { zh: 'measure: net_revenue = Σ(gross − tax)，只計完成嘅單。定義一次。', en: 'measure: net_revenue = Σ(gross − tax) over completed orders. Defined once.' } },
      ] },
      { label: { zh: '介面', en: 'Interfaces' }, nodes: [
        { id: 'exp', label: 'Explores', sub: 'dashboards', kind: 'app' },
        { id: 'ca', label: { zh: '對話式分析', en: 'Conversational' }, sub: 'data agents', kind: 'ai', note: { zh: '問題經 LookML 解析。超出額度按 data token 收費，2027-02-01 起。', en: 'Questions resolve through LookML. Billed in data tokens above the allowance from 2027-02-01.' } },
        { id: 'emb', label: 'Embed / API', kind: 'app', note: { zh: '將分析嵌入自己嘅產品；Embed 係獨立 edition。', en: 'Embed analytics in your own product; Embed is its own edition.' } },
      ] },
      { label: { zh: '使用者', en: 'Consumers' }, nodes: [
        { id: 'biz', label: { zh: '業務 user', en: 'Business users' }, kind: 'app' },
        { id: 'ge', label: 'Gemini Enterprise', sub: 'agents', kind: 'ai' },
      ] },
    ],
    edges: [
      { from: 'lkml', to: 'bq', label: 'SQL', animated: true },
      { from: 'exp', to: 'lkml' }, { from: 'ca', to: 'lkml' }, { from: 'emb', to: 'lkml' },
      { from: 'biz', to: 'exp' }, { from: 'biz', to: 'ca' }, { from: 'ge', to: 'ca' },
    ],
    caption: { zh: '箭嘴方向係「request」：所有介面都經 LookML，再變成 BigQuery 入面嘅 SQL。', en: 'Arrows show the direction of requests: every interface goes through LookML and becomes SQL in BigQuery.' },
  },
  useWhen: [
    { zh: '多個部門要用同一套 metric，而「邊個數啱」已經係一個問題', en: 'Several departments must share one set of metrics, and “whose number is right” is already a problem' },
    { zh: '準備上對話式分析或 agent：要一個受 governance 嘅定義畀 LLM 用', en: 'You are about to deploy conversational analytics or agents and need governed definitions for the LLM to use' },
    { zh: '要將分析嵌入自己嘅產品賣畀客人（Embed）', en: 'You want to embed analytics in your own product for customers (Embed)' },
    { zh: '有工程文化：願意用 Git 同 code review 管理 metric', en: 'There is an engineering culture willing to manage metrics with Git and code review' },
  ],
  notWhen: [
    { zh: '公司已經全面用 Power BI，而且有 Microsoft EA：switching cost 同 user 習慣通常大過好處', en: 'The company is standardised on Power BI with a Microsoft EA: switching cost and user habit usually outweigh the benefit' },
    { zh: '只係幾個人要幾個 dashboard：Data Studio（免費）已經夠', en: 'A few people need a few dashboards: Data Studio (free) is enough' },
    { zh: '冇人會維護 LookML：冇 owner 嘅 semantic layer 比冇更差，因為人哋會信佢', en: 'Nobody will maintain the LookML: an unowned semantic layer is worse than none, because people trust it' },
    { zh: '要高度自由嘅視覺化同 analyst 自己探索：Tableau 呢類工具嘅體驗通常更好 [!assume]', en: 'You need highly flexible visualisation and analyst-led exploration: tools such as Tableau usually offer a better experience [!assume]' },
  ],
  alternatives: [
    { name: 'Data Studio (formerly Looker Studio)', note: { zh: '免費、自助、冇中央 metric 層；Data Studio Pro 係收費版（價錢冇公開喺頁面）。同 Looker 互補，唔係取代。', en: 'Free, self-service, with no central metric layer; Data Studio Pro is the paid tier (price not on the page). Complements Looker rather than replacing it.' } },
    { name: 'Microsoft Power BI', note: { zh: '裝機量最大，靠 EA 同 Office 分發；有自己嘅 semantic model。Microsoft 公司嘅預設。', en: 'The largest installed base, distributed through the EA and Office, with its own semantic models. The default in Microsoft shops.' } },
    { name: 'Tableau', note: { zh: '視覺化同 analyst 體驗強；歷史上每個 workbook 自帶邏輯。[!assume]', en: 'Strong on visualisation and analyst experience; historically each workbook carried its own logic. [!assume]' } },
    { name: 'Semantic layers in the warehouse', note: { zh: 'Snowflake Semantic Views、Databricks Unity Catalog Metrics，同埋 BigQuery Graph 嘅 measure：metric 定義開始搬入 data platform 本身。BigQuery Graph 同 Looker 嘅整合係 preview。', en: 'Snowflake Semantic Views, Databricks Unity Catalog Metrics and BigQuery Graph measures: metric definitions are moving into the data platform itself. The BigQuery Graph ↔ Looker integration is preview.' } },
  ],
  pricing: {
    zh: '2026-12-12 查核。[!fact]\n- **platform**：Standard／Enterprise／Embed 三個 edition，價錢要搵 sales 報，1–3 年 contract。每個 edition 包 10 個 Standard user 同 2 個 Developer user\n- **user**：分 Developer、Standard、Viewer 三類，按人收費\n- **Conversational Analytics**：超出包含額度後按 data token 收費，**$3／1M input、$20／1M output**；超額收費由 **2027-02-01** 開始\n- **背後嘅 query**：另外按 BigQuery 收費\n\n**Data Studio**：免費。Data Studio Pro 收費，但價錢冇喺研究嘅頁面上面。\n\n留意：Looker 係 contract＋seat 模式，同 BigQuery 嘅 usage 模式唔同。',
    en: 'Checked 2026-12-12. [!fact]\n- **Platform**: three editions, Standard / Enterprise / Embed, priced by sales quote on 1–3 year terms. Each includes 10 Standard and 2 Developer users\n- **Users**: three types, Developer, Standard and Viewer, licensed per person\n- **Conversational Analytics**: above the included allowance, billed in data tokens at **$3 per 1M input and $20 per 1M output**; overage billing starts **2027-02-01**\n- **The queries behind it**: billed separately as BigQuery\n\n**Data Studio**: free. Data Studio Pro is paid, but its price was not on the page researched.\n\nNote that Looker is a contract-plus-seat model, unlike BigQuery’s consumption model.',
  },
  googleMoney: {
    zh: '兩個來源：(1) **Looker 自己**：platform 年費加 **seat**；對話式分析之後加 data token。(2) **拉動 BigQuery**：每個 dashboard 刷新、每條對話問題都係 BigQuery 嘅 slot 或 TiB。user 越多、問得越多，底層 consumption 越大。\n\n策略上，semantic layer 係 Gemini agent 答得準嘅前提，所以 Looker 係 AI consumption 嘅使能者。[!assume]',
    en: 'Two sources: (1) **Looker itself**: the annual platform fee plus **seats**, with data tokens for conversational analytics on top. (2) **BigQuery pull-through**: every dashboard refresh and every conversational question is BigQuery slots or TiB. More users asking more questions means more underlying consumption.\n\nStrategically, the semantic layer is a precondition for Gemini agents answering accurately, which makes Looker an enabler of AI consumption. [!assume]',
  },
  partnerMoney: {
    zh: 'Looker 嘅服務比例高，因為 LookML model 要有人寫同維護 [!conv]：\n- **Assessment**：盤點現有 report 同 metric 定義衝突（通常會發現同一個 metric 有幾個版本）\n- **migration**：由 Tableau、Cognos、BusinessObjects 搬 report；工作量喺重建邏輯，唔係搬畫面\n- **data 建模**：寫 LookML、定義 metric、設 permission。核心收入\n- **FinOps**：dashboard query 優化、aggregate awareness、BigQuery 成本控制\n- **Managed services**：LookML 維護同 user 支援，持續性收入\n- **行業 accelerator**：預製嘅 LookML model （零售、銀行 KPI），同 Embed 方案\n\n另外 Looker licence 可以由 partner resale。[!assume]',
    en: 'Looker has a high services ratio, because somebody has to write and maintain the LookML model [!conv]:\n- **Assessment**: inventory existing reports and conflicting metric definitions (several versions of one metric usually turn up)\n- **Migration**: moving reports from Tableau, Cognos or BusinessObjects; the work is rebuilding logic, not moving screens\n- **Data modelling**: writing LookML, defining metrics, setting permissions. The core revenue\n- **FinOps**: dashboard query optimisation, aggregate awareness, BigQuery cost control\n- **Managed services**: LookML maintenance and user support, as recurring revenue\n- **Industry accelerators**: pre-built LookML models (retail or banking KPIs) and Embed solutions\n\nLooker licences can also be resold by partners. [!assume]',
  },
  pitch: {
    cfo: { zh: '你每個月嘅管理層會議有幾多時間係用嚟爭邊個數啱？Looker 將每個 metric 定義一次，由 Finance 批准，之後所有 report 同 AI 助手都用嗰個定義。你畀嘅係 seat 同 platform 費，換返嚟嘅係一個大家都認嘅數。', en: 'How much of each monthly management meeting goes on arguing whose number is right? Looker defines each metric once, with Finance’s sign-off, and every report and AI assistant then uses that definition. You pay for seats and a platform fee; what you get is one number everyone accepts.' },
    cto: { zh: 'Metric 邏輯由幾百個 dashboard 入面嘅 SQL 搬入 Git 入面嘅 LookML：有 version control、有 code review、可以測試。Looker 唔儲 data，query 推落 BigQuery。代價係要有人擁有個 model，我會將呢個角色寫入項目計劃。', en: 'Metric logic moves out of the SQL inside hundreds of dashboards and into LookML in Git: version control, code review, testable. Looker stores no data and pushes queries down to BigQuery. The cost is that someone must own the model, and I would write that role into the project plan.' },
    cdo: { zh: '你想畀業務 user 用自然語言問 data。冇 semantic layer，LLM 係估緊「revenue」點計；有 LookML，佢係揀一個已經定義好、有 permission 控制嘅 measure。呢個就係 demo 同 production 之間嘅分別。', en: 'You want business users to ask questions of data in natural language. Without a semantic layer the LLM is guessing how “revenue” is calculated; with LookML it selects a measure that is already defined and permissioned. That is the difference between a demo and production.' },
  },
  interviewQs: [
    { q: { zh: '點解 semantic layer 對 AI agent 咁重要？', en: 'Why does a semantic layer matter so much for AI agents?' },
      a: { zh: 'LLM 寫 SQL 嘅文法好少錯；錯嘅係業務意思。Schema 唔會話你知「revenue 要扣退款同稅」或者「活躍客戶係 90 日內有 transaction」。冇 semantic layer，agent 每次都要估，而且每次可能估得唔同。有咗之後，agent 嘅工作由「寫 SQL」變成「揀啱嘅 measure 同 dimension」，而 join、filter 同 permission 由 model 決定。你做 LLM app 嘅經驗可以直接搬過嚟：呢個等於由自由文本輸出，轉成 function calling 入面一個定義好嘅 tool。', en: 'LLMs rarely get SQL syntax wrong; they get business meaning wrong. A schema does not tell you that revenue is net of refunds and tax, or that an active customer transacted within 90 days. Without a semantic layer the agent guesses every time, and may guess differently each time. With one, the agent’s job changes from writing SQL to choosing the right measure and dimension, while joins, filters and permissions come from the model. Your LLM-app experience transfers directly: it is the move from free-text output to a well-defined tool in function calling.' } },
    { q: { zh: 'Looker 同 Data Studio 點分？客人問「點解有兩個」。', en: 'How do Looker and Data Studio differ? The customer asks why there are two.' },
      a: { zh: 'Data Studio 係免費嘅自助工具：接 data source、拉圖表，邏輯喺每個 report 入面；而家亦係打開 BigQuery data agent 嘅地方。Looker 係企業 platform：LookML 中央定義 metric，有 permission、API、Embed。分工係個人探索對受 governance metric。好多企業兩個都用。改名歷史要識：Data Studio → Looker Studio → 2026 年 4 月改返 Data Studio。', en: 'Data Studio is the free self-service tool: connect a source, draw charts, with logic inside each report; it is now also where BigQuery data agents are opened. Looker is the enterprise platform: LookML defines metrics centrally, with permissions, APIs and Embed. The split is personal exploration versus governed metrics, and many enterprises use both. Know the naming history: Data Studio → Looker Studio → back to Data Studio in April 2026.' } },
    { q: { zh: '客人全公司用 Power BI。你會唔會推 Looker？', en: 'The customer runs Power BI company-wide. Do you push Looker?' },
      a: { zh: '通常唔會做取代。Power BI 可以直接接 BigQuery，所以贏 BigQuery 唔使贏 BI 工具。我會問：佢哋有冇 metric 唔一致嘅問題？有冇計劃做對話式分析？有冇要嵌入產品嘅分析？有其中一樣，先有 Looker 嘅空間，而且係特定用例，唔係全面替換。夾硬換 BI 工具係最易輸嘅一仗，因為受影響嘅係每一個業務 user。', en: 'Usually not as a replacement. Power BI connects directly to BigQuery, so winning BigQuery does not require winning the BI tool. I would ask: do they have inconsistent metrics? Do they plan conversational analytics? Do they need analytics embedded in a product? One of those opens room for Looker, for that specific use case rather than wholesale replacement. Forcing a BI change is the easiest battle to lose, because it touches every business user.' } },
  ],
  sources: [
    { label: 'Looker pricing', url: 'https://cloud.google.com/looker/pricing', date: D },
    { label: 'Conversational Analytics in Looker', url: 'https://docs.cloud.google.com/looker/docs/conversational-analytics-overview', date: D },
    { label: 'Looker Studio is Data Studio (blog)', url: 'https://cloud.google.com/blog/products/data-analytics/looker-studio-is-data-studio', date: D },
    { label: 'Conversational analytics in BigQuery (data agents)', url: 'https://docs.cloud.google.com/bigquery/docs/conversational-analytics', date: D },
    { label: 'New BigQuery capabilities for the agentic era (BigQuery Graph ↔ Looker)', url: 'https://cloud.google.com/blog/products/data-analytics/unveiling-new-bigquery-capabilities-for-the-agentic-era', date: D },
  ],
};

/* ------------------------------------------------------------------ */

const lookerVsStudio: Matrix = {
  title: { zh: 'Looker 對 Data Studio', en: 'Looker versus Data Studio' },
  cols: [{ zh: '', en: '' }, 'Looker', { zh: 'Data Studio（前稱 Looker Studio）', en: 'Data Studio (formerly Looker Studio)' }],
  rows: [
    { head: { zh: 'Metric 定義喺邊', en: 'Where metrics are defined' }, cells: [
      { zh: 'LookML，中央、Git 管理', en: 'LookML, central, in Git' }, { zh: '每個 report 入面', en: 'Inside each report' } ] },
    { head: { zh: '啱邊類人', en: 'Who it suits' }, cells: [
      { zh: '全公司受 governance 嘅 BI、嵌入式分析', en: 'Company-wide governed BI, embedded analytics' }, { zh: '個人同團隊自助探索', en: 'Personal and team self-service' } ] },
    { head: { zh: '價錢', en: 'Price' }, cells: [
      { zh: 'Platform 費（sales 報價）＋seat', en: 'Platform fee (sales quote) + seats' }, { zh: '免費；Pro 收費（價錢冇公開喺頁面）', en: 'Free; Pro is paid (price not on the page)' } ] },
    { head: { zh: '對話式分析', en: 'Conversational analytics' }, cells: [
      { zh: '經 LookML 解析；一個 agent 最多 5 個 Explore', en: 'Resolves through LookML; up to 5 Explores per agent' }, { zh: '可以打開 BigQuery data agent', en: 'Can open BigQuery data agents' } ] },
    { head: { zh: '主要風險', en: 'Main risk' }, cells: [
      { zh: 'LookML 冇人維護就會過時', en: 'LookML goes stale without an owner' }, { zh: 'Report 各自為政，數字唔一致', en: 'Reports diverge and numbers disagree' } ] },
  ],
  caption: { zh: '來源：Looker pricing 頁同 Google 嘅改名 blog，2026-12-12。[!fact]', en: 'Sources: the Looker pricing page and Google’s rename blog, 2026-12-12. [!fact]' },
};

const quiz: QuizQ[] = [
  { q: { zh: '面試官問：「講吓 BigQuery Borderless Lakehouse 係咩。」最好嘅開場？', en: 'The interviewer asks: “Tell me what BigQuery Borderless Lakehouse is.” The best opening?' },
    options: [
      { zh: '「佢係 BigQuery 嘅一個新 edition。」', en: '“It is a new BigQuery edition.”' },
      { zh: '「佢係 BigQuery Omni 嘅新名。」', en: '“It is the new name for BigQuery Omni.”' },
      { zh: '「Borderless Lakehouse 係 Google 嘅 architecture 名，產品叫 Lakehouse（前稱 BigLake），BigQuery 係主要 engine。佢由 Iceberg 表、runtime catalog、catalog federation 同 cross-cloud interconnect 加 cache 組成。」', en: '“Borderless Lakehouse is Google’s name for an architecture; the product is Lakehouse (formerly BigLake) and BigQuery is the primary engine. It consists of Iceberg tables, the runtime catalog, catalog federation, and a cross-cloud interconnect with caching.”' },
      { zh: '「佢係 Google 嘅 Snowflake 兼容層。」', en: '“It is Google’s Snowflake compatibility layer.”' },
    ], answer: 2,
    explain: { zh: '先拆解個名（architecture 名＋engine，唔係 SKU），再講組成部分。Omni 係另一套機制（計算喺 AWS／Azure 入面），仍然獨立存在。', en: 'Unpack the name first (an architecture name plus an engine, not a SKU), then list the parts. Omni is a different mechanism (compute inside AWS or Azure) and still exists separately.' } },
  { q: { zh: '一間保險公司嘅 data 喺 S3 上面嘅 Iceberg 表，由 AWS Glue 管。佢哋想用 BigQuery 每日做幾次全表 scan 嘅精算 model。你點建議？', en: 'An insurer holds Iceberg tables on S3 under AWS Glue. They want BigQuery to run full-table actuarial scans several times a day. Your advice?' },
    options: [
      { zh: '用 catalog federation 原地讀，因為 zero-copy 即係零成本', en: 'Read in place through catalog federation, because zero copy means zero cost' },
      { zh: '先用 federation 開始同驗證價值；但呢種重度、反覆嘅 scan，要計 interconnect 同 cache 之後嘅成本，好可能將呢批表搬入 Google Cloud 會平啲', en: 'Start with federation to prove value; but for heavy, repeated scans, cost it after interconnect and cache, and it may well be cheaper to move those tables into Google Cloud' },
      { zh: '話佢哋知 BigQuery 讀唔到 Glue 嘅表', en: 'Tell them BigQuery cannot read Glue tables' },
      { zh: '叫佢哋將所有 data 即刻搬入 BigQuery', en: 'Tell them to move everything into BigQuery immediately' },
    ], answer: 1,
    explain: { zh: 'Glue federation 係 GA。但計算喺 Google，bytes 每次 scan 都要過嚟；interconnect 係定額但唔係免費。Federation 啱起步同輕度 access，重度 workload 要跟 data 引力。', en: 'Glue federation is GA. But compute is in Google, so bytes travel on every scan; the interconnect is flat-rate, not free. Federation suits starting out and light access; heavy workloads should follow data gravity.' } },
  { q: { zh: '客人做咗一個「同 data 傾偈」嘅 demo，效果好好；上 production 之後，CFO 發現 agent 報嘅 revenue 同財務 report 唔同。最可能缺咗咩？', en: 'A customer’s “chat with your data” demo went well; in production the CFO finds the agent’s revenue differs from the financial statements. What is most likely missing?' },
    options: [
      { zh: '一個更大嘅 model', en: 'A larger model' },
      { zh: '更多 BigQuery slot', en: 'More BigQuery slots' },
      { zh: '一個受 governance 嘅 semantic layer（例如 LookML measure 或 verified queries），令「revenue」有一個有人負責嘅定義', en: 'A governed semantic layer (LookML measures or verified queries, for instance) that gives “revenue” a definition somebody owns' },
      { zh: '將 data 搬去 Spanner', en: 'Moving the data to Spanner' },
    ], answer: 2,
    explain: { zh: 'Model 寫嘅 SQL 文法啱，但業務意思係估嘅：計唔計退款、扣唔扣稅。呢個係 context 問題，唔係 model 能力問題。', en: 'The model’s SQL is syntactically right, but the business meaning is guessed: are refunds counted, is tax deducted? It is a context problem, not a model-capability problem.' } },
  { q: { zh: '邊樣嘢 Knowledge Catalog 做唔到？', en: 'Which of these can Knowledge Catalog not do?' },
    options: [
      { zh: '自動收割 BigQuery 同 Cloud Storage 嘅技術 metadata', en: 'Harvest technical metadata from BigQuery and Cloud Storage automatically' },
      { zh: '顯示 column 級 lineage', en: 'Show column-level lineage' },
      { zh: '自動決定邊個部門係一 張 table 嘅業務 owner，同埋「活躍客戶」嘅正確定義', en: 'Decide automatically which department owns a table and what the correct definition of “active customer” is' },
      { zh: '經 MCP server 畀 agent 提供 context', en: 'Serve context to agents through an MCP server' },
    ], answer: 2,
    explain: { zh: '工具收割到技術 metadata，AI 可以起草描述，但擁有權同業務定義係組織決定。呢個亦係點解呢個產品嘅 partner 收入主要喺 operating model 同 glossary consultant 服務。', en: 'The tool harvests technical metadata and AI can draft descriptions, but ownership and business definitions are organisational decisions. It is also why partner revenue around this product sits mainly in operating-model and glossary consulting.' } },
  { q: { zh: '客人每月 scan 40 TiB，usage 好平均。On-demand 一個月大約幾多錢？', en: 'A customer scans 40 TiB a month, evenly spread. Roughly what does on-demand cost per month?' },
    options: ['$62.50', '$243.75', '$250.00', '$2,500'], answer: 1,
    explain: { zh: '頭 1 TiB 免費：(40 − 1) × $6.25 = **$243.75**。對比：平均用緊嘅 slot 數 × $0.06 × 730 小時就係 Enterprise edition 嘅月費，所以要量度實際 slot usage 先比較到，唔可以齋睇 TiB。[!illus]', en: 'The first TiB is free: (40 − 1) × $6.25 = **$243.75**. To compare: average slots in use × $0.06 × 730 hours gives the Enterprise edition monthly cost, so you must measure actual slot usage before comparing; TiB alone does not tell you. [!illus]' } },
  { q: { zh: '一間公司想保留十年 compliance 文件，預計幾乎唔會讀取。邊個做法最合理？', en: 'A company must retain compliance documents for ten years and expects almost never to read them. The most sensible approach?' },
    options: [
      { zh: 'BigQuery native table', en: 'BigQuery native tables' },
      { zh: 'Cloud Storage Standard class', en: 'Cloud Storage Standard class' },
      { zh: 'Cloud Storage Archive class', en: 'Cloud Storage Archive class' },
      { zh: 'Spanner', en: 'Spanner' },
    ], answer: 2,
    explain: { zh: 'Archive 約 $0.0012/GiB 月，大約係 Standard 嘅 6%。佢有 365 日最短存放期同 $0.05/GiB 讀取費，啱啱適合「存好耐、幾乎唔讀」嘅 data。如果 access 模式唔肯定，用 Autoclass。', en: 'Archive is about $0.0012/GiB-month, roughly 6% of Standard. Its 365-day minimum and $0.05/GiB retrieval fee suit exactly “kept for years, almost never read”. If the access pattern is uncertain, use Autoclass.' } },
  { q: { zh: '作為 SI，邊個係進入一個重度 Snowflake-on-AWS 客戶最好嘅 Stage 0–1 提案？', en: 'As an SI, which is the best Stage 0–1 proposal into a heavy Snowflake-on-AWS account?' },
    options: [
      { zh: '免費幫佢哋將 Snowflake migration 去 BigQuery', en: 'A free migration from Snowflake to BigQuery' },
      { zh: '一個 multi-cloud data architecture assessment：邊啲 Iceberg 表可以由 Google 原地讀、cross-cloud 成本 model、同一個喺 Google 上面嘅新 AI 用例', en: 'A multi-cloud data architecture assessment: which Iceberg tables Google can read in place, a cross-cloud cost model, and one new AI use case on Google' },
      { zh: '一份 BigQuery 對 Snowflake 嘅 benchmark 報告', en: 'A BigQuery-versus-Snowflake benchmark report' },
      { zh: '等客人自己提出', en: 'Wait for the customer to ask' },
    ], answer: 1,
    explain: { zh: '你唔係叫客人放棄現有投資，而係喺佢上面加嘢，所以阻力最細。Assessment 亦係 Google 公開講明會 funding 嘅活動類型（Deal Acceleration Funds），不過比例同準則冇公開。', en: 'You are not asking the customer to abandon an investment but adding on top of it, so resistance is lowest. Assessments are also an activity type Google publicly says it funds (Deal Acceleration Funds), though percentages and criteria are not public.' } },
];

const sources: Source[] = [
  { label: 'BigQuery pricing', url: 'https://cloud.google.com/bigquery/pricing', date: D },
  { label: 'BigQuery editions', url: 'https://docs.cloud.google.com/bigquery/docs/editions-intro', date: D },
  { label: 'BigQuery under the hood', url: 'https://cloud.google.com/blog/products/bigquery/bigquery-under-the-hood', date: D },
  { label: 'Google Cloud borderless Lakehouse', url: 'https://cloud.google.com/solutions/data-lakehouse', date: D },
  { label: 'Lakehouse for Apache Iceberg (formerly BigLake)', url: 'https://cloud.google.com/products/lakehouse', date: D },
  { label: 'Lakehouse release notes', url: 'https://docs.cloud.google.com/lakehouse/docs/release-notes', date: D },
  { label: 'Introducing the borderless Lakehouse', url: 'https://cloud.google.com/blog/products/data-analytics/introducing-the-borderless-lakehouse', date: D },
  { label: 'BigQuery Omni introduction', url: 'https://docs.cloud.google.com/bigquery/docs/omni-introduction', date: D },
  { label: 'Knowledge Catalog: transition from Dataplex Universal Catalog', url: 'https://docs.cloud.google.com/knowledge-catalog/docs/transition-dataplex-universal-catalog', date: D },
  { label: 'Knowledge Catalog introduction', url: 'https://docs.cloud.google.com/dataplex/docs/introduction', date: D },
  { label: 'Knowledge Catalog pricing', url: 'https://cloud.google.com/dataplex/pricing', date: D },
  { label: 'Cloud Storage pricing', url: 'https://cloud.google.com/storage/pricing', date: D },
  { label: 'Looker pricing', url: 'https://cloud.google.com/looker/pricing', date: D },
  { label: 'Conversational Analytics in Looker', url: 'https://docs.cloud.google.com/looker/docs/conversational-analytics-overview', date: D },
  { label: 'Looker Studio is Data Studio', url: 'https://cloud.google.com/blog/products/data-analytics/looker-studio-is-data-studio', date: D },
  { label: 'Bank of East Asia and other JAPAC banks on AI transformation', url: 'https://cloud.google.com/transform/what-japac-banks-learned-about-ai-transformation', date: D },
  { label: 'Partner Services Funds and Deal Acceleration Funds (partner Consumption Packs blog)', url: 'https://cloud.google.com/blog/topics/partners/partner-consumption-packs-accelerate-journey-to-the-cloud', date: D },
];

export const chapter: Chapter = {
  id: 'products/analytics',
  title: { zh: 'analytics platform：BigQuery、Lakehouse、Knowledge Catalog、Looker', en: 'Analytics: BigQuery, Lakehouse, Knowledge Catalog, Looker' },
  summary: {
    zh: '五張產品卡：BigQuery（概覽）、Lakehouse 同 borderless Lakehouse、Knowledge Catalog、Cloud Storage、Looker。每張答十一條問題，包括 Google 同 partner 點賺錢，同埋 JD 入面「BigQuery Borderless Lakehouse」實際指緊咩。',
    en: 'Five product cards: BigQuery (overview), Lakehouse and borderless Lakehouse, Knowledge Catalog, Cloud Storage and Looker. Each answers eleven questions, including how Google and partners earn, and what the job description’s “BigQuery Borderless Lakehouse” actually refers to.',
  },
  minutes: 45,
  outcomes: [
    { zh: '講得出「BigQuery Borderless Lakehouse」拆開係咩，邊部分 GA、邊部分 preview', en: 'Unpack “BigQuery Borderless Lakehouse” and say which parts are GA and which are preview' },
    { zh: '解釋 borderless Lakehouse 同 BigQuery Omni 嘅分別，同埋 cross-cloud 成本喺邊度出現', en: 'Explain how borderless Lakehouse differs from BigQuery Omni and where cross-cloud cost appears' },
    { zh: '講得出每個產品嘅收費單位，同 SI 喺佢上面嘅服務收入池', en: 'Name each product’s pricing unit and the SI services revenue pools around it' },
    { zh: '向 CDO 解釋點解 catalog 同 semantic layer 係 AI agent 上 production 嘅前提', en: 'Explain to a CDO why a catalog and a semantic layer are preconditions for agents in production' },
  ],
  blocks: [
    { t: 'p', body: {
      zh: '呢一章係analytics platform 嗰一半：data 點樣儲、點樣查、點樣管、點樣變成一個人人都認嘅數。五個產品係一層疊一層嘅，先睇佢哋點砌埋，再逐張卡睇。\n\n每張卡有五個分頁：問題與原理、幾時用／唔用、點賺錢、點同高層講、面試技術題。',
      en: 'This chapter is the analytics half of the platform: how data is stored, queried, governed and turned into a number everyone accepts. The five products stack in layers, so look at how they fit first and then take each card in turn.\n\nEach card has five tabs: problem and mechanism, when (not) to use it, how money is made, the executive pitch, and interview questions.',
    } },
    { t: 'flow', d: bigPicture },
    { t: 'callout', kind: 'key', title: { zh: '先拆解 JD 嗰句', en: 'First, decode the job description' }, body: {
      zh: 'JD 寫「BigQuery Borderless Lakehouse、Knowledge Catalog」。對返落產品：\n- **BigQuery** = engine\n- **Borderless Lakehouse** = architecture 名（產品叫 Lakehouse，前稱 BigLake）：Iceberg 表＋runtime catalog＋catalog federation＋cross-cloud network\n- **Knowledge Catalog** = governance 同 agent context（前稱 Dataplex Universal Catalog）\n\n三樣加埋嘅 message 係：data 喺邊都好，Google 都可以原地查、統一管、再畀 Gemini 用。[!fact]',
      en: 'The job description says “BigQuery Borderless Lakehouse, Knowledge Catalog”. Mapped to products:\n- **BigQuery** = the engine\n- **Borderless Lakehouse** = an architecture name (the product is Lakehouse, formerly BigLake): Iceberg tables + runtime catalog + catalog federation + cross-cloud network\n- **Knowledge Catalog** = governance and agent context (formerly Dataplex Universal Catalog)\n\nTogether the message is: wherever the data lives, Google can query it in place, govern it uniformly and hand it to Gemini. [!fact]',
    } },

    { t: 'h', text: 'BigQuery', id: 'h-bigquery' },
    { t: 'product', p: bigquery },
    { t: 'callout', kind: 'fact', title: { zh: '香港同亞太嘅例子', en: 'Examples from Hong Kong and APAC' }, body: {
      zh: '- **東亞銀行（香港）**：喺 BigQuery 上面起統一 data lakehouse，做 real-time 客戶決策（冇公開數字）\n- **BIDV（越南）**：BigQuery 上面嘅分析同 MLOps platform，partner 係 Cloud Ace；model deployment 由 60 日以上減到 30 日以下\n- **BharatPe（印度支付）**：每日 2 PB、1,000 個以上 workflow；merchant KYC 由 2 日減到 5 秒\n\n數字係客人同 Google 公佈嘅，唔係獨立 audit。[!fact]',
      en: '- **Bank of East Asia (Hong Kong)**: a unified data lakehouse on BigQuery for real-time customer decisioning (no published numbers)\n- **BIDV (Vietnam)**: an analytics and MLOps platform on BigQuery with partner Cloud Ace; model deployment cut from 60+ days to under 30\n- **BharatPe (India, payments)**: 2 PB a day across 1,000+ workflows; merchant KYC from 2 days to 5 seconds\n\nThe figures are published by the customers and Google, not independently audited. [!fact]',
    } },

    { t: 'h', text: { zh: 'Lakehouse 同 borderless Lakehouse', en: 'Lakehouse and borderless Lakehouse' }, id: 'h-lakehouse' },
    { t: 'p', body: {
      zh: '呢張卡係 JD 入面最易答錯嘅一題。產品卡入面嘅互動圖（「問題與原理」分頁）可以切換 data 喺 Cloud Storage、S3 定 Azure，睇清楚咩嘢郁、咩嘢唔郁、egress 喺邊度出現。',
      en: 'This card covers the item in the job description that is easiest to get wrong. The interactive diagram inside the card (the “Problem & mechanism” tab) lets you switch the data between Cloud Storage, S3 and Azure to see what moves, what does not, and where egress appears.',
    } },
    { t: 'product', p: lakehouse },
    { t: 'levels',
      l100: { zh: 'Data 唔使搬。無論喺 Google、AWS 定 Snowflake 入面，BigQuery 同 Gemini 都可以原地用，而且用 open format，唔會鎖死。', en: 'The data does not have to move. Whether it sits in Google, AWS or Snowflake, BigQuery and Gemini can use it in place, in an open format with no lock-in.' },
      l200: { zh: '表係 Apache Iceberg；Lakehouse runtime catalog 提供 Iceberg REST endpoint，令多個 engine 共用一份表定義。對其他雲，用 catalog federation（Glue、Unity Catalog、Horizon）攞 metadata，zero-copy；bytes 經 cross-cloud interconnect 過嚟，再用 cache 減少重複傳輸。trade-off：功能齊過 Omni，但 bytes 要行，所以重度 scan 最終都係搬入嚟平啲。', en: 'The tables are Apache Iceberg; the Lakehouse runtime catalog exposes an Iceberg REST endpoint so several engines share one table definition. For other clouds, catalog federation (Glue, Unity Catalog, Horizon) fetches metadata with zero copy; bytes come over the cross-cloud interconnect and a cache reduces repeat transfers. The trade-off: more features than Omni, but the bytes travel, so heavy scans are eventually cheaper once the data moves.' },
      l300: { zh: '細節同限制 [!fact]：Iceberg V2 GA、V3 preview、V1 唔支援。Managed table services 做 compaction、clustering、snapshot 過期、垃圾回收，按 DCU 收費（$0.12/DCU 小時起）。Remote catalog（Unity、Glue、Horizon、Workday）同 cross-cloud caching 喺 2026-11-02 GA；Iceberg 表嘅行／列級保安同 masking 喺 2026-11-18 GA。Interconnect 係 Partner Cross-Cloud Interconnect for AWS：定額 1G–100G，冇按量 egress，每小時費用照計。Failure mode：Azure 冇見到對應嘅 interconnect；被 federate 嘅表仍然由遠端 catalog 擁有，所以寫入同 schema 變更要喺嗰邊做 [!assume]；cache 對一次性嘅大 scan 幫助有限 [!assume]。', en: 'Details and limits [!fact]: Iceberg V2 GA, V3 preview, V1 unsupported. Managed table services run compaction, clustering, snapshot expiry and garbage collection, billed in DCUs (from $0.12/DCU-hour). Remote catalogs (Unity, Glue, Horizon, Workday) and cross-cloud caching went GA on 2026-11-02; row- and column-level security and masking on Iceberg tables on 2026-11-18. The interconnect is Partner Cross-Cloud Interconnect for AWS: flat-rate 1G–100G with no variable egress, though the hourly fee applies. Failure modes: no equivalent interconnect was found for Azure; federated tables are still owned by the remote catalog, so writes and schema changes happen there [!assume]; the cache helps little with one-off large scans [!assume].' } },

    { t: 'h', text: 'Knowledge Catalog', id: 'h-knowledge-catalog' },
    { t: 'product', p: knowledgeCatalog },
    { t: 'callout', kind: 'bridge', title: { zh: '由你做 RAG 嘅經驗嚟睇', en: 'Seen from your RAG experience' }, body: {
      zh: '你做 RAG 嗰陣知道：model 答得好唔好，主要睇攞返嚟嘅 context 啱唔啱，唔係 model 幾大。企業 data agent 一樣：佢要先「retrieval」到啱嘅表同啱嘅 metric 定義，先至寫 SQL。Knowledge Catalog 就係嗰個 retrieval 對象，只不過入面放嘅唔係文件 chunk，而係表、column、lineage 同業務詞彙。',
      en: 'From building RAG you know that answer quality depends mainly on whether the retrieved context is right, not on model size. Enterprise data agents are the same: they must first retrieve the right table and the right metric definition before writing SQL. Knowledge Catalog is that retrieval target, except it holds tables, columns, lineage and business terms rather than document chunks.',
    } },

    { t: 'h', text: 'Cloud Storage', id: 'h-cloud-storage' },
    { t: 'product', p: cloudStorage },

    { t: 'h', text: { zh: 'Looker 同 Data Studio', en: 'Looker and Data Studio' }, id: 'h-looker' },
    { t: 'p', body: {
      zh: '產品卡入面嘅互動示範（「問題與原理」分頁）用八張訂單即場計出三個唔同嘅「revenue」，再顯示加咗 LookML measure 之後點樣變成一個數。',
      en: 'The interactive demonstration inside the card (the “Problem & mechanism” tab) computes three different “revenue” figures live from eight orders, then shows how a LookML measure turns them into one number.',
    } },
    { t: 'product', p: looker },
    { t: 'matrix', m: lookerVsStudio },

    { t: 'say', audience: { zh: '面試官問：「用一分鐘講 Google 嘅analytics platform 故事。」', en: 'Interviewer: “Give me the Google analytics platform story in a minute.”' },
      en: 'BigQuery is the engine: serverless, with storage and compute billed separately. Lakehouse makes it open, with Iceberg tables in your own bucket that Spark and Trino can read too, and borderless Lakehouse extends that to data still sitting in AWS, Snowflake or Databricks through catalog federation. Knowledge Catalog tells people and agents what data exists and whether to trust it, and Looker defines what the metrics mean. The honest caveat is that federation moves metadata, not physics: bytes still cross clouds at query time, so I would cost that before promising anything.',
      zh: 'BigQuery 係 engine：serverless，storage 同計算分開收費。Lakehouse 令佢開放：Iceberg 表放喺你自己個 bucket，Spark 同 Trino 都讀到；borderless Lakehouse 再用 catalog federation 將佢延伸去仲喺 AWS、Snowflake 或 Databricks 嘅 data。Knowledge Catalog 話畀人同 agent 知有咩 data、信唔信得過；Looker 定義 metric 嘅意思。老實嘅但書係：federation 搬嘅係 metadata，唔係物理定律；query 嗰陣 bytes 仍然要 cross-cloud，所以承諾之前我會先計成本。' },
    { t: 'say', audience: { zh: '同 partner 嘅 practice lead 講錢喺邊', en: 'To a partner practice lead, on where the money is' },
      en: 'On this part of the stack the cloud resale is thin; the services are where you earn. The sequence I would build a practice around is a funded assessment, then a fixed-scope migration or lakehouse build, then semantic modelling in LookML, and then a FinOps and managed-services retainer. The context-engineering work for agents, meaning glossary, verified queries and certified tables, is the newest pool and the one customers are asking for now.',
      zh: '呢部分嘅雲 resale gross margin 薄，賺錢喺服務。我會咁樣建立 practice：先做有 funding 嘅 assessment，跟住係固定範圍嘅 migration 或 lakehouse 建設，再做 LookML 語義建模，最後係 FinOps 同 managed services 嘅長期 contract。為 agent 做嘅 context 工程，即係 glossary、verified queries、認證表，係最新嘅收入池，亦係客人而家主動問嘅嘢。' },

    { t: 'quiz', id: 'quiz:products/analytics', title: { zh: '小測：analytics platform', en: 'Check: the analytics platform' }, questions: quiz },
    { t: 'sources', items: sources },
  ],
};
