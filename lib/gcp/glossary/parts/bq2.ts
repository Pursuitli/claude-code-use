import type { GlossaryTerm, Flashcard } from '../../types';

/** Glossary terms (mod: 'bigquery'). id = kebab-case of the English term. */
const L = 'bigquery/lakehouse-ai';
const DB = 'bigquery/dashboard';
const MG = 'bigquery/migration-handson';

export const terms: GlossaryTerm[] = [
  { id: 'external-table', en: 'External table', zh: '外部表', mod: 'bigquery', see: L, def: {
    zh: 'BigQuery 入面只存 schema 同 file 路徑嘅表；data 留喺 Cloud Storage 等地方，query 時先讀。唯讀，冇 clustering、time travel 同 consistency 保證。',
    en: 'A BigQuery table that stores only a schema and a file path; the data stays in Cloud Storage or elsewhere and is read at query time. Read-only, with no clustering, time travel or consistency guarantee.' } },
  { id: 'lakehouse-table', en: 'Lakehouse table (formerly BigLake table)', zh: 'Lakehouse 表（前稱 BigLake 表）', mod: 'bigquery', see: L, def: {
    zh: '用 connection 建立嘅 external table：BigQuery 用 connection 嘅 service account 代 user 讀 file，所以可以加 row / column permission，user 亦唔使有 bucket permission。',
    en: 'An external table created with a connection: BigQuery reads the files using the connection\'s service account, so row / column security can apply and users need no permission on the bucket.' } },
  { id: 'access-delegation', en: 'Access delegation', zh: '代理存取', mod: 'bigquery', see: L, def: {
    zh: 'User 只需要表嘅 permission；讀取底層 file 嘅 permission 由 connection 嘅 service account 持有。普通 external table 冇呢個機制，user 要兩邊都有權。',
    en: 'Users need permission on the table only; permission to read the underlying files is held by the connection\'s service account. Plain external tables lack this, so users need both.' } },
  { id: 'iceberg-managed-table', en: 'Iceberg managed table', zh: 'Iceberg managed table', mod: 'bigquery', see: L, def: {
    zh: '由 BigQuery 管理同寫入嘅 Apache Iceberg 表：data 係你自己 bucket 入面嘅 Parquet，BigQuery 支援 DML 同 streaming，其他 engine 經 Iceberg metadata 唯讀。',
    en: 'An Apache Iceberg table managed and written by BigQuery: the data is Parquet in your own bucket, BigQuery supports DML and streaming, and other engines read it through Iceberg metadata.' } },
  { id: 'bigquery-ml', en: 'BigQuery ML', zh: 'BigQuery ML', mod: 'bigquery', see: L, def: {
    zh: '用 SQL（`CREATE MODEL`、`ML.EVALUATE`、`ML.PREDICT`）喺 BigQuery 入面 training 同使用機器學習 model，data 唔使匯出。Standard edition 用唔到。',
    en: 'Training and using machine-learning models inside BigQuery with SQL (`CREATE MODEL`, `ML.EVALUATE`, `ML.PREDICT`), with no data export. Unavailable on Standard edition.' } },
  { id: 'remote-model', en: 'Remote model', zh: 'Remote model（遠端模型）', mod: 'bigquery', see: L, def: {
    zh: 'BigQuery 入面一個指去 Gemini platform（前稱 Vertex AI）endpoint 嘅 model 物件，令 SQL 可以叫 Gemini、Claude 或者自己 deployment 嘅 model。',
    en: 'A model object in BigQuery that points at a Gemini platform (formerly Vertex AI) endpoint, letting SQL call Gemini, Claude or a model you deployed.' } },
  { id: 'ai-functions', en: 'AI functions (AI.*)', zh: 'AI 函數（AI.*）', mod: 'bigquery', see: L, def: {
    zh: 'BigQuery SQL 入面叫 generative model 嘅 function 家族：`AI.GENERATE`（通用）、`AI.IF`／`AI.CLASSIFY`／`AI.SCORE`／`AI.AGG`（managed，BigQuery 揀 model）、`AI.FORECAST`、`AI.EMBED` 等。收費 = BigQuery compute + model 費用。',
    en: 'The family of functions that call generative models from BigQuery SQL: `AI.GENERATE` (general), `AI.IF` / `AI.CLASSIFY` / `AI.SCORE` / `AI.AGG` (managed; BigQuery picks the model), `AI.FORECAST`, `AI.EMBED` and others. Billing = BigQuery compute + model charges.' } },
  { id: 'vector-search', en: 'Vector search (VECTOR_SEARCH / AI.SEARCH)', zh: '向量搜尋', mod: 'bigquery', see: L, def: {
    zh: '喺 BigQuery 表入面按 embedding 相似度搵最近嘅行；可以加 vector index 做近似搜尋。latency 以秒計，啱 batch 同分析，唔啱線上 retrieval。',
    en: 'Finding the nearest rows in a BigQuery table by embedding similarity, optionally with a vector index for approximate search. Latency is in seconds: right for batch and analysis, not online retrieval.' } },
  { id: 'data-agent', en: 'Data agent', zh: 'Data agent', mod: 'bigquery', see: L, def: {
    zh: 'BigQuery 對話式分析嘅單位：一組 knowledge source（表、view、graph，最多 100 個）加指示、verified queries 同詞彙表，用自然語言回答 data 問題。唔可以寫入。',
    en: 'The unit of BigQuery conversational analytics: a set of knowledge sources (tables, views, graphs, up to 100) plus instructions, verified queries and glossary terms, answering data questions in natural language. It cannot write.' } },
  { id: 'verified-query', en: 'Verified query (formerly golden query)', zh: 'Verified query（前稱 golden query）', mod: 'bigquery', see: L, def: {
    zh: '人手審核過嘅「問題 + 正確 SQL」配對，交俾 data agent 學你公司嘅業務邏輯同回答 format。',
    en: 'A human-reviewed pair of question and correct SQL given to a data agent so that it learns your organisation\'s business logic and answer format.' } },
  { id: 'bigquery-graph', en: 'BigQuery Graph', zh: 'BigQuery Graph', mod: 'bigquery', see: L, def: {
    zh: '喺現有表上面定義節點同邊，用圖 query （GQL）問關係問題，唔使另起圖 database。2026-08-31 GA；2027-04-26 起只限 Enterprise／Enterprise Plus。',
    en: 'Defines nodes and edges over existing tables and answers relationship questions in graph query language (GQL) without a separate graph database. GA 2026-08-31; Enterprise / Enterprise Plus only from 2027-04-26.' } },
  { id: 'row-level-security', en: 'Row-level security', zh: 'Row-level security（行級權限）', mod: 'bigquery', see: L, def: {
    zh: '用 row access policy 令唔同 identity 喺同一 張 table 見到唔同嘅行。表一有 policy，唔喺任何名單嘅人見到 0 行而唔係報錯。',
    en: 'Using row access policies so different identities see different rows of the same table. Once a table has a policy, anyone on no grantee list sees 0 rows rather than an error.' } },
  { id: 'column-level-security', en: 'Column-level security', zh: 'Column-level security（欄級權限）', mod: 'bigquery', see: L, def: {
    zh: '將欄貼上 policy tag，只有喺個 tag 有 Fine-Grained Reader 角色嘅人先讀到；其他人 `SELECT *` 會報錯並列出唔准讀嘅欄。',
    en: 'Tagging a column with a policy tag so only principals holding Fine-Grained Reader on that tag can read it; for others `SELECT *` fails with an error naming the forbidden columns.' } },
  { id: 'confusion-matrix', en: 'Confusion matrix', zh: 'Confusion matrix（混淆矩陣）', mod: 'bigquery', see: L, def: {
    zh: '分類 model 結果嘅 2×2 表：TP（捉到）、FP（誤殺）、FN（走漏）、TN（正確放行）。Precision 同 recall 都係由呢四個數計出嚟。',
    en: 'The 2×2 table of a classifier\'s results: TP (caught), FP (false alarm), FN (missed), TN (correctly passed). Precision and recall are both computed from these four numbers.' } },
  { id: 'precision-and-recall', en: 'Precision and recall', zh: 'Precision 同 recall', mod: 'bigquery', see: L, def: {
    zh: 'Precision = TP ÷ (TP + FP)：被標記嘅入面幾多係真。Recall = TP ÷ (TP + FN)：所有真個案入面捉到幾多。調低門檻會升 recall、跌 precision。',
    en: 'Precision = TP ÷ (TP + FP): of everything flagged, how much is real. Recall = TP ÷ (TP + FN): of all real cases, how many were caught. Lowering the threshold raises recall and lowers precision.' } },
  { id: 'classification-threshold', en: 'Classification threshold', zh: '分類門檻', mod: 'bigquery', see: L, def: {
    zh: 'Model 分數高過幾多就當係「係」。佢唔係 model 嘅屬性，而係一個按誤殺同走漏嘅相對成本去定嘅業務決定。',
    en: 'The score above which a prediction counts as positive. It is not a property of the model but a business decision set by the relative cost of false alarms and misses.' } },
  { id: 'bi-engine', en: 'BI Engine', zh: 'BI Engine', mod: 'bigquery', see: DB, def: {
    zh: 'BigQuery 嘅 memory 加速服務：將常用欄同 partition 放入 memory，用 vector 化 engine 行 dashboard 類 query。要買 reservation；加速唔到會自動退返普通 query。',
    en: 'BigQuery\'s in-memory acceleration service: keeps frequently used columns and partitions in memory and runs dashboard-style queries on a vectorised engine. Bought as a reservation; falls back to ordinary execution when it cannot accelerate.' } },
  { id: 'result-cache', en: 'Query result cache', zh: '查詢結果快取', mod: 'bigquery', see: DB, def: {
    zh: '同一個 user 再行一字不差嘅 query 時，BigQuery 免費返回上次結果（約 24 小時）。非確定性 function、表有改動或者有 row-level security 都會令 cache 失效。',
    en: 'When the same user re-runs a byte-identical query, BigQuery returns the previous result free of charge (for about 24 hours). Non-deterministic functions, table changes and row-level security all defeat it.' } },
  { id: 'pre-aggregated-table', en: 'Pre-aggregated table', zh: '預先聚合表', mod: 'bigquery', see: DB, def: {
    zh: '用 scheduling query 或 pipeline 預先將 fact table aggregation 成嘅細表，等 dashboard 讀佢而唔係掃 fact table。平同快，代價係 data 唔 real-time 同多一條 pipeline。',
    en: 'A small table built ahead of time from the fact table by a scheduled query or pipeline, so dashboards read it instead of scanning the fact table. Cheap and fast, at the price of staleness and one more pipeline.' } },
  { id: 'dashboard-query-load', en: 'Dashboard query load', zh: 'Dashboard 查詢負載', mod: 'bigquery', see: DB, def: {
    zh: '一個 dashboard 對數倉造成嘅 query 數，大約等於格數 × user 數 × 每人載入同改 filter 嘅次數。BI 工具自己冇 data，每格都係一條 SQL。',
    en: 'The number of queries a dashboard sends to the warehouse, roughly tiles × viewers × loads and filter changes per viewer. A BI tool holds no data; each tile is one SQL statement.' } },
  { id: 'bigquery-migration-service', en: 'BigQuery Migration Service', zh: 'BigQuery Migration Service', mod: 'bigquery', see: MG, def: {
    zh: 'Google 嘅數倉 migration 工具組：評估、SQL 翻譯（batch、互動、API）、Data Transfer Service、data 驗證。來源包括 Teradata、Oracle、Netezza、Redshift、Snowflake、Hadoop。Migration API 免費。',
    en: 'Google\'s warehouse-migration toolset: assessment, SQL translation (batch, interactive, API), the Data Transfer Service and data validation. Sources include Teradata, Oracle, Netezza, Redshift, Snowflake and Hadoop. The Migration API is free.' } },
  { id: 'sql-translation', en: 'SQL translation', zh: 'SQL 翻譯', mod: 'bigquery', see: MG, def: {
    zh: '將舊數倉方言（例如 Teradata SQL、PL/SQL）自動轉成 GoogleSQL。處理到大部分標準 query；程序式邏輯同專有 function 呢個長尾要人手。',
    en: 'Automatically converting a legacy dialect (Teradata SQL, PL/SQL and so on) to GoogleSQL. It handles most standard queries; the long tail of procedural logic and proprietary functions is manual.' } },
  { id: 'dual-run', en: 'Dual-run (parallel run)', zh: 'Dual-run（雙軌並行）', mod: 'bigquery', see: MG, def: {
    zh: '切換之前新舊系統同時行同一批工作，逐個數字對到一樣為止。期間要俾兩份 platform 費，係 migration 預算入面最常被低估嘅一項。',
    en: 'Running old and new systems on the same workloads before cutover until every number reconciles. Two platform bills are paid meanwhile; it is the most underestimated line in a migration budget.' } },
  { id: 'lift-and-shift', en: 'Lift and shift', zh: 'Lift-and-shift（照搬）', mod: 'bigquery', see: MG, def: {
    zh: '表結構、SQL 同 report 盡量原樣搬去新 platform。快同容易驗證，但會將舊設計嘅問題一齊搬過去；相對係 re-architect（重新設計）。',
    en: 'Moving table structures, SQL and reports to the new platform largely unchanged. Fast and easy to validate, but it carries the old design\'s problems along; the alternative is to re-architect.' } },
  { id: 'bigquery-sandbox', en: 'BigQuery sandbox', zh: 'BigQuery sandbox', mod: 'bigquery', see: MG, def: {
    zh: '唔使 billing account 就用得嘅 BigQuery：每月 1 TiB query、10 GiB storage；表同 partition 60 日過期；唔支援 DML、streaming 同 Data Transfer Service。',
    en: 'BigQuery without a billing account: 1 TiB of queries a month and 10 GiB of storage; tables and partitions expire after 60 days; no DML, streaming or Data Transfer Service.' } },
  { id: 'custom-quota', en: 'Custom query quota', zh: '自訂查詢配額', mod: 'bigquery', see: MG, def: {
    zh: '為 project（Query usage per day）或者每個 user 設定每日可以 scan 嘅 TiB 上限；超過就報 `quotaExceeded`，太平洋時間午夜重設。只適用於 on-demand，而且係近似值。',
    en: 'A daily cap in TiB scanned for the project (Query usage per day) or per user; beyond it queries fail with `quotaExceeded` until midnight Pacific Time. Applies to on-demand only and is approximate.' } },
];

/** Optional extra flashcards (question on the front, answer on the back). */
export const cards: Flashcard[] = [
  { id: 'bq2-table-choice', mod: 'bigquery',
    front: { zh: '原生表、Iceberg 表、外部表：用邊條問題去揀？', en: 'Native, Iceberg or external table: which questions decide?' },
    back: { zh: '1. data 可唔可以放入 Google Cloud？唔可以 → catalog federation 或 Omni。\n2. 有冇 open format／多 engine 嘅硬要求？冇 → native table。\n3. 邊個 engine 寫？BigQuery → Iceberg managed table；Spark／Flink → runtime catalog 入面嘅 Iceberg 表。\n4. 只係偶然查或者探索 → external table。', en: '1. Can the data live in Google Cloud? No → catalog federation or Omni.\n2. Is an open format / multi-engine access a hard requirement? No → native table.\n3. Which engine writes? BigQuery → Iceberg managed table; Spark / Flink → Iceberg table in the runtime catalog.\n4. Only occasional queries or exploration → external table.' } },
  { id: 'bq2-zero-rows', mod: 'bigquery',
    front: { zh: '加咗 row access policy 之後，一個 job 靜靜哋輸出 0 行。點解？點修？', en: 'After adding a row access policy, a job silently outputs 0 rows. Why, and what is the fix?' },
    back: { zh: '表一有 policy，唔喺任何名單嘅 identity 見到 0 行，唔係報錯。為嗰個 service account 或 group 加一條 `FILTER USING (TRUE)` 嘅 policy。', en: 'Once a table has a policy, an identity on no grantee list sees 0 rows, not an error. Add a policy with `FILTER USING (TRUE)` for that service account or group.' } },
  { id: 'bq2-dashboard-formula', mod: 'bigquery',
    front: { zh: '一個 dashboard 一日發幾多條查詢？', en: 'How many queries does a dashboard send per day?' },
    back: { zh: '格數 × user 數 ×（每人載入 + 改 filter 嘅次數）。例如 10 × 200 × 3 = 6,000。減負：結果 cache、BI Engine、materialized view、預先 aggregation 表。', en: 'Tiles × viewers × (loads + filter changes per viewer). For example 10 × 200 × 3 = 6,000. Relief: result cache, BI Engine, materialized views, pre-aggregated tables.' } },
  { id: 'bq2-migration-weight', mod: 'bigquery',
    front: { zh: '數倉遷移，最重嘅唔係數據。係乜？', en: 'In a warehouse migration the heaviest part is not the data. What is it?' },
    back: { zh: '存儲過程同 script、ETL 工作、BI report、同埋 dual-run 期間嘅對數同雙重成本。問 partner：「dual-run 幾耐、退出條件係乜、邊個簽收差異？」', en: 'Stored procedures and scripts, ETL jobs, BI reports, and the reconciliation and double cost during the dual-run. Ask the partner: "How long is the dual-run, what are the exit criteria, and who signs off the differences?"' } },
  { id: 'bq2-cost-guards', mod: 'bigquery',
    front: { zh: '三道成本防線，邊道真係會擋住查詢？', en: 'Of the three cost guards, which actually block a query?' },
    back: { zh: '預算提示：只通知，唔擋。自訂每日配額：超過就 `quotaExceeded`。Maximum bytes billed：估計超過就直接失敗，唔收錢。', en: 'Budget alert: notifies only, blocks nothing. Custom daily quota: `quotaExceeded` once exceeded. Maximum bytes billed: the query fails outright, free of charge, if the estimate exceeds it.' } },
];
