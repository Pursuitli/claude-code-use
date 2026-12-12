import type { GlossaryTerm, Flashcard } from '../../types';

const ST = 'foundations/storage';
const PL = 'foundations/pipelines';

/** Glossary terms (mod: 'foundations'). id = kebab-case of the English term. */
export const terms: GlossaryTerm[] = [
  { id: 'object-storage', en: 'Object storage', zh: '物件儲存', mod: 'foundations', see: ST, def: {
    zh: '用 HTTP API access 嘅雲端 file 倉：object 放喺 bucket，用 key 搵返；平、極耐用、capacity 無上限，但 object 寫咗就唔可以原地修改。',
    en: 'A cloud file store reached over an HTTP API: objects live in buckets and are found by key; cheap, extremely durable and unbounded, but an object cannot be modified in place once written.' } },
  { id: 'bucket', en: 'Bucket', zh: 'Bucket（儲存桶）', mod: 'foundations', see: ST, def: {
    zh: 'Object storage 入面一個有名嘅容器，係設定位置、storage 級別同 permission 嘅單位。',
    en: 'A named container in object storage, and the unit at which location, storage class and access are set.' } },
  { id: 'durability', en: 'Durability', zh: '耐用性', mod: 'foundations', see: ST, def: {
    zh: '已 storage 嘅 data 唔會遺失嘅機率（例如每年 11 個 9）。同 availability （呢一刻讀唔讀到）係兩回事。',
    en: 'The probability that stored data is not lost (for example eleven nines a year). Distinct from availability, which is whether you can read it right now.' } },
  { id: 'data-warehouse', en: 'Data warehouse', zh: '數據倉', mod: 'foundations', see: ST, def: {
    zh: '專為分析而設嘅 database：structured data 按預先定義嘅 schema 整理好先入倉，用 SQL 查，重視一致同 governance。',
    en: 'A database built for analysis: structured data is organised to a predefined schema before loading and queried in SQL, with emphasis on consistency and governance.' } },
  { id: 'data-lake', en: 'Data lake', zh: '數據湖', mod: 'foundations', see: ST, def: {
    zh: '將任何類型嘅原始 data 原樣放入平價 object storage，讀取時先套結構（schema-on-read）。',
    en: 'Raw data of any type kept as-is in cheap object storage, with structure applied only at read time (schema-on-read).' } },
  { id: 'data-swamp', en: 'Data swamp', zh: '數據沼澤', mod: 'foundations', see: ST, def: {
    zh: '冇 catalog、冇擁有人、冇 quality 保證嘅 data lake：data 都喺度，但冇人搵到、冇人信。',
    en: 'A data lake with no catalog, ownership or quality guarantees: the data is all there, but nobody can find or trust it.' } },
  { id: 'data-lakehouse', en: 'Data lakehouse', zh: '湖倉一體', mod: 'foundations', see: ST, def: {
    zh: '一種 architecture：data 以 open format 放喺 object storage，上面用 open table format 同 catalog 提供 warehouse 級嘅 transaction、schema 同 governance，俾多個 engine 共用一份 data。',
    en: 'An architecture: data in open formats on object storage, with an open table format and a catalog on top supplying warehouse-grade transactions, schema and governance, so many engines share one copy.' } },
  { id: 'schema-on-write', en: 'Schema-on-write', zh: '寫入時定 schema', mod: 'foundations', see: ST, def: {
    zh: 'Data 寫入嗰刻就要符合預先定義嘅結構，唔符合就拒收。Warehouse 嘅做法。',
    en: 'Data must conform to a predefined structure at the moment it is written or it is rejected. The warehouse approach.' } },
  { id: 'schema-on-read', en: 'Schema-on-read', zh: '讀取時定 schema', mod: 'foundations', see: ST, def: {
    zh: '寫入時唔檢查結構，讀嘅時候先解讀。ingestion 快而靈活，但將驗證嘅責任推咗俾每一個讀取方。',
    en: 'No structure is checked at write time; it is interpreted when read. Fast, flexible ingestion that pushes validation onto every reader.' } },
  { id: 'open-table-format', en: 'Open table format', zh: '開放表格式', mod: 'foundations', see: ST, def: {
    zh: '一份公開規格（Iceberg、Delta Lake、Hudi），用 metadata file 將 object storage 入面嘅 data file 組織成有 ACID、版本同 schema 演進嘅表，任何 engine 都讀寫得。',
    en: 'A public specification (Iceberg, Delta Lake, Hudi) that uses metadata files to organise data files in object storage into tables with ACID, versions and schema evolution, usable by any engine.' } },
  { id: 'apache-iceberg', en: 'Apache Iceberg', zh: 'Apache Iceberg', mod: 'foundations', see: ST, def: {
    zh: 'Apache 基金會嘅 open table format：catalog 指針 → metadata file → manifest list → manifest → 不可變 data file；每次 commit 靠原子切換指針完成。',
    en: 'The Apache Foundation’s open table format: catalog pointer → metadata file → manifest list → manifests → immutable data files; each commit completes with an atomic pointer swap.' } },
  { id: 'delta-lake', en: 'Delta Lake', zh: 'Delta Lake', mod: 'foundations', see: ST, def: {
    zh: 'Databricks 發起嘅 open source table format，用一個順序嘅 transaction 日誌記錄 Parquet file 嘅增減；目標同 Iceberg 相同。',
    en: 'The open-source table format started by Databricks, which records additions and removals of Parquet files in an ordered transaction log; same goals as Iceberg.' } },
  { id: 'apache-hudi', en: 'Apache Hudi', zh: 'Apache Hudi', mod: 'foundations', see: ST, def: {
    zh: '另一個 open table format，設計重點係頻密 upsert 同 incremental 處理。',
    en: 'Another open table format, designed around frequent upserts and incremental processing.' } },
  { id: 'snapshot', en: 'Snapshot', zh: '快照', mod: 'foundations', see: ST, def: {
    zh: '表喺某次 commit 之後嘅完整版本，實質係一份「邊啲 file 屬於呢個版本」嘅清單，唔係 data replica。',
    en: 'The complete state of a table after one commit; in substance a list of which files belong to that version, not a copy of the data.' } },
  { id: 'manifest-file', en: 'Manifest file', zh: 'Manifest 檔案', mod: 'foundations', see: ST, def: {
    zh: 'Iceberg 入面列出一批 data file 同佢哋統計資料（行數、每欄 min/max）嘅 metadata file；manifest list 就列出一個 snapshot 用到嘅所有 manifest。',
    en: 'An Iceberg metadata file listing a batch of data files with their statistics (row counts, per-column min/max); the manifest list in turn names all manifests of one snapshot.' } },
  { id: 'time-travel', en: 'Time travel', zh: '時間旅行', mod: 'foundations', see: ST, def: {
    zh: '用 snapshot ID 或者時間點 query 表嘅舊版本；只可以返到未被 expire 嘅 snapshot。',
    en: 'Querying an older version of a table by snapshot ID or timestamp; possible only for snapshots that have not been expired.' } },
  { id: 'schema-evolution', en: 'Schema evolution', zh: 'Schema 演進', mod: 'foundations', see: ST, def: {
    zh: '加欄、刪欄、改名、調次序而唔使重寫 data file；Iceberg 靠永久嘅 column ID 做到。',
    en: 'Adding, dropping, renaming or reordering columns without rewriting data files; Iceberg achieves it with permanent field IDs.' } },
  { id: 'hidden-partitioning', en: 'Hidden partitioning', zh: '隱藏分區', mod: 'foundations', see: ST, def: {
    zh: '表自己記住 partition 規則（例如按時間戳嘅日），query 只需要 filter 原本嘅欄，engine 自動推算要讀邊啲 partition。',
    en: 'The table itself remembers the partition rule (say day of a timestamp); queries filter on the original column and the engine derives which partitions to read.' } },
  { id: 'compaction', en: 'Compaction', zh: '壓實（合併細檔案）', mod: 'foundations', see: ST, def: {
    zh: '將大量細 data file 同 delete file 重寫成少量大 file 嘅維護工作，令 query 保持快、metadata 保持細。',
    en: 'The maintenance job that rewrites many small data and delete files into fewer large ones, keeping queries fast and metadata small.' } },
  { id: 'table-catalog', en: 'Table catalog', zh: '表目錄（catalog）', mod: 'foundations', see: ST, def: {
    zh: '記住每 張 table 現行 metadata 位置嘅服務，並提供原子切換；通常亦係 permission 控制點。Iceberg 定義咗一套 REST catalog API。',
    en: 'The service that records each table’s current metadata location and provides the atomic swap; usually also the access-control point. Iceberg defines a REST catalog API.' } },
  { id: 'separation-of-storage-and-compute', en: 'Separation of storage and compute', zh: '儲存與運算分離', mod: 'foundations', see: ST, def: {
    zh: 'Data 放喺共用 storage，compute 係可以獨立擴縮甚至熄晒嘅無狀態節點；兩樣分開 billing。節省主要嚟自唔使為閒置 compute 俾錢。',
    en: 'Data sits in shared storage while compute is stateless nodes that scale, or stop, independently; each is billed separately. The saving comes mainly from not paying for idle compute.' } },
  { id: 'shared-nothing-mpp', en: 'Shared-nothing MPP', zh: '無共享大規模平行處理', mod: 'foundations', see: ST, def: {
    zh: '傳統分析 database architecture：每部 node 有自己嘅 CPU 同硬碟，data 分佈喺各 node 本地。快，但 storage 同 compute 綁死，擴容要重新分佈 data。',
    en: 'The classic analytical-database design: each node has its own CPU and disks and data is spread across node-local storage. Fast, but storage and compute are welded together and scaling means redistributing data.' } },

  { id: 'data-ingestion', en: 'Data ingestion', zh: '數據攝取', mod: 'foundations', see: PL, def: {
    zh: '將 data 由源頭系統搬去analytics platform；四種基本方法係 batch file、API 拉取、CDC 同 event 流。',
    en: 'Moving data from source systems to the analytics platform; the four basic patterns are batch files, API pulls, CDC and event streams.' } },
  { id: 'cdc', en: 'Change data capture (CDC)', zh: '變更數據擷取', mod: 'foundations', see: PL, def: {
    zh: '讀 database 嘅 transaction 日誌，將每一個 insert／update／delete 按次序 streaming 出去；latency 以秒計、對源頭負擔細、捉到 delete。',
    en: 'Reading a database’s transaction log and streaming out every insert, update and delete in order; seconds of latency, light on the source, and it captures deletes.' } },
  { id: 'etl', en: 'ETL', zh: 'ETL（抽取、轉換、載入）', mod: 'foundations', see: PL, def: {
    zh: 'Extract–Transform–Load：喺倉外面將 data transformation 好先至載入；倉只存成品。',
    en: 'Extract–Transform–Load: data is transformed outside the warehouse and then loaded; the warehouse holds only finished results.' } },
  { id: 'elt', en: 'ELT', zh: 'ELT（抽取、載入、轉換）', mod: 'foundations', see: PL, def: {
    zh: 'Extract–Load–Transform：原始 data 先原樣載入，再用倉自己嘅 compute （通常係 SQL）喺入面 transformation；原始 data 留低，可以重建。',
    en: 'Extract–Load–Transform: raw data is loaded as-is and transformed inside using the warehouse’s own compute (usually SQL); raw is retained, so everything can be rebuilt.' } },
  { id: 'batch-processing', en: 'Batch processing', zh: '批次處理', mod: 'foundations', see: PL, def: {
    zh: '對一個有邊界嘅 data 集（例如琴日嘅 transaction）定時一次過處理。平、簡單、易重跑，但結果唔新鮮。',
    en: 'Processing a bounded dataset (say yesterday’s transactions) in one go on a schedule. Cheap, simple and easy to re-run, but results are stale.' } },
  { id: 'stream-processing', en: 'Stream processing', zh: '串流處理', mod: 'foundations', see: PL, def: {
    zh: '對冇邊界嘅 event 流，event 一到就持續處理。新鮮，但要處理亂序、遲到同狀態，而且 compute 長開。',
    en: 'Continuous processing of an unbounded event stream as each event arrives. Fresh, but must handle disorder, lateness and state, with compute always on.' } },
  { id: 'micro-batch', en: 'Micro-batch', zh: '微批次', mod: 'foundations', see: PL, def: {
    zh: '每隔幾秒至幾分鐘行一次細 batch，用 batch 嘅簡單換接近 real-time 嘅新鮮度。',
    en: 'A small batch every few seconds to minutes, trading batch simplicity for near-real-time freshness.' } },
  { id: 'event-time', en: 'Event time', zh: '事件時間', mod: 'foundations', see: PL, def: {
    zh: 'Event 實際發生嘅時間。同 processing time（系統收到或者處理佢嘅時間）可以相差好遠；aggregation 應該按 event time。',
    en: 'When an event actually happened. It can differ widely from processing time (when the system received or handled it); aggregations should use event time.' } },
  { id: 'window', en: 'Window', zh: '時間窗', mod: 'foundations', see: PL, def: {
    zh: '將無邊界嘅流按時間切成有限嘅一格格以便 aggregation：fixed、sliding 或者 session。',
    en: 'A finite slice of an unbounded stream, cut by time so it can be aggregated: fixed, sliding or session.' } },
  { id: 'watermark', en: 'Watermark', zh: '水位線', mod: 'foundations', see: PL, def: {
    zh: 'Streaming engine 對「event time 去到邊」嘅估計：佢相信早過呢個時間嘅 event 應該已經到齊，之後先到嘅就算遲到。',
    en: 'A stream engine’s estimate of how far event time has progressed: it believes earlier events have all arrived, and anything arriving after is late.' } },
  { id: 'late-data', en: 'Late data', zh: '遲到數據', mod: 'foundations', see: PL, def: {
    zh: '所屬 window 已經過咗 watermark 先到嘅 event。會唔會被計入，取決於 allowed lateness（容許遲到幾耐）。',
    en: 'An event that arrives after the watermark has passed its window. Whether it is counted depends on the allowed lateness.' } },
  { id: 'exactly-once', en: 'Exactly-once', zh: '恰好一次', mod: 'foundations', see: PL, def: {
    zh: 'Event 可能被處理多過一次，但結果只會被提交一次。只限 engine 管到嘅範圍；外部副作用仍然可以重複，亦唔保證 data 完整。',
    en: 'Events may be processed more than once, but their results are committed once. It holds only within what the engine controls; external side effects can still repeat, and completeness is not guaranteed.' } },
  { id: 'idempotency', en: 'Idempotency', zh: '冪等', mod: 'foundations', see: PL, def: {
    zh: '同一個操作用同一個輸入行一次同行多次，結果一樣。令「失敗就重跑」同 backfill security 嘅前提。',
    en: 'Running the same operation with the same input once or many times gives the same result. The precondition for safe re-runs and backfills.' } },
  { id: 'backfill', en: 'Backfill', zh: '回填', mod: 'foundations', see: PL, def: {
    zh: '為一段過去嘅時間重新行 pipeline，用嚟修正 bug、加新欄或者補歷史 data。',
    en: 'Re-running a pipeline for a past period, to fix a bug, add a column or load history.' } },
  { id: 'dead-letter-queue', en: 'Dead-letter queue', zh: '死信佇列', mod: 'foundations', see: PL, def: {
    zh: '放置處理唔到嘅壞紀錄嘅地方，等人檢查，令其餘正常 data 可以繼續行。',
    en: 'Where records that cannot be processed are parked for inspection so the rest of the data keeps flowing.' } },
  { id: 'medallion-architecture', en: 'Medallion architecture', zh: 'Medallion 分層架構', mod: 'foundations', see: PL, def: {
    zh: '將 data 分成 bronze（原始）、silver（清洗對齊）、gold（業務可用）三層嘅命名慣例。',
    en: 'The convention of layering data as bronze (raw), silver (cleaned and conformed) and gold (business-ready).' } },
  { id: 'star-schema', en: 'Star schema', zh: '星型模型', mod: 'foundations', see: PL, def: {
    zh: '維度建模嘅標準形狀：中間一張 fact table （event 同數值），周圍係 dimension table （描述 event 嘅背景）。',
    en: 'The standard shape of dimensional modelling: a fact table (events and measures) in the middle surrounded by dimension tables (the context of those events).' } },
  { id: 'fact-table', en: 'Fact table', zh: '事實表', mod: 'foundations', see: PL, def: {
    zh: '每行記錄一件發生咗嘅業務 event 同佢嘅數值，加上指向各維度嘅鍵。一行代表乜，叫做 granularity （grain）。',
    en: 'A table where each row records one business event and its measures, plus keys to each dimension. What one row represents is its grain.' } },
  { id: 'dimension-table', en: 'Dimension table', zh: '維度表', mod: 'foundations', see: PL, def: {
    zh: '描述事實嘅背景（邊個、乜嘢、邊度、幾時）嘅表，例如 merchant、客戶、日期；行數少、column 多。',
    en: 'A table describing the context of facts (who, what, where, when), such as merchant, customer or date; few rows, many columns.' } },
  { id: 'data-orchestration', en: 'Data orchestration', zh: '數據編排', mod: 'foundations', see: PL, def: {
    zh: '按依賴關係同時間表觸發 pipeline 嘅各個任務，處理 retry、警報同執行紀錄；自己唔處理 data。',
    en: 'Triggering a pipeline’s tasks according to dependencies and schedules, handling retries, alerts and run history; it processes no data itself.' } },
  { id: 'dag', en: 'DAG (directed acyclic graph)', zh: '有向無環圖', mod: 'foundations', see: PL, def: {
    zh: '用節點（任務）同箭咀（依賴）描述一條工作流程，冇循環，所以一定排得出執行次序。',
    en: 'A workflow described as nodes (tasks) and arrows (dependencies) with no cycles, so an execution order always exists.' } },
];

/** Optional extra flashcards (question on the front, answer on the back). */
export const cards: Flashcard[] = [
  { id: 'f2-iceberg-layers', mod: 'foundations',
    front: { zh: 'Iceberg 表由上至下有邊五層？邊一層係唯一會「被改」嘅？', en: 'What are the five layers of an Iceberg table, top to bottom, and which is the only one ever “changed”?' },
    back: { zh: 'Catalog 指針 → metadata.json → manifest list → manifest → data file （Parquet）。只有 catalog 指針會被原子切換；其餘全部係寫咗就唔改嘅 file。', en: 'Catalog pointer → metadata.json → manifest list → manifests → data files (Parquet). Only the catalog pointer is atomically swapped; everything else is write-once files.' } },
  { id: 'f2-git-breaks', mod: 'foundations',
    front: { zh: 'Iceberg snapshot 似 git commit。講三個唔似嘅地方。', en: 'An Iceberg snapshot is like a git commit. Name three ways it is not.' },
    back: { zh: '(1) 冇 three-way merge，撞車要 retry；(2) 歷史會被 expire，舊 file 會物理刪除；(3) 記錄嘅係「邊啲 file 屬於呢個版本」而唔係內容差異，頻密細 commit 會造成細 file 問題。', en: '(1) No three-way merge; a conflicting writer retries. (2) History is expired and old files are physically deleted. (3) It tracks which files belong to a version, not content diffs, so frequent small commits cause a small-file problem.' } },
  { id: 'f2-sep-when-not', mod: 'foundations',
    front: { zh: '儲存運算分離幾時唔會慳錢？', en: 'When does separating storage and compute not save money?' },
    back: { zh: '負載接近 24×7 而且穩定嘅時候：節省嚟自閒置時間，冇閒置就只係俾咗彈性嘅溢價。呢類負載應該買 reservation／承諾 capacity。', en: 'When load is steady and near 24×7: the saving is idle time, and with none you only pay the elasticity premium. Such workloads should buy reserved or committed capacity.' } },
  { id: 'f2-cdc-vs-poll', mod: 'foundations',
    front: { zh: 'Log-based CDC 比定時 `WHERE updated_at > …` 輪詢好喺邊四點？', en: 'Name four ways log-based CDC beats polling with `WHERE updated_at > …`.' },
    back: { zh: '捉到 delete；捉到兩次輪詢之間嘅中間狀態；唔靠每 張 table 有可靠嘅 updated_at；唔使喺 production 上面行 query。', en: 'It captures deletes; it captures intermediate states between polls; it does not rely on a trustworthy updated_at on every table; it runs no queries on production.' } },
  { id: 'f2-exactly-once', mod: 'foundations',
    front: { zh: '「Exactly-once」實際保證乜，唔保證乜？', en: 'What does “exactly-once” actually guarantee, and what does it not?' },
    back: { zh: '保證：結果只提交一次（event 本身可能被處理多次）。唔保證：外部副作用（email、扣款）唔重複；亦唔保證完整，遲過容許範圍嘅 data 會被丟棄。', en: 'Guarantees: results are committed once (the event itself may be processed several times). Does not guarantee: that external side effects (emails, charges) are not repeated, or completeness, since data later than the allowed bound is dropped.' } },
  { id: 'f2-freshness-question', mod: 'foundations',
    front: { zh: '客人話「全部都要實時」。你問邊一條問題？', en: 'The customer says “everything must be real-time”. What one question do you ask?' },
    back: { zh: '「如果呢個數字新鮮咗，邊個會做一個唔同嘅決定，嗰個決定值幾多錢？」然後只為嗰幾個用例用 streaming。', en: '“If this number were fresher, who would decide differently, and what is that decision worth?” Then use streaming only for those cases.' } },
  { id: 'f2-orch-not-proc', mod: 'foundations',
    front: { zh: '編排器同處理引擎嘅分工係乜？', en: 'How do an orchestrator and a processing engine divide the work?' },
    back: { zh: 'Orchestration 器決定「邊個 task、幾時行、失敗點算」並記錄狀態；真正搬 data 同計數嘅係倉、Spark 或者 streaming engine。Task 之間只傳指針，唔傳 data。', en: 'The orchestrator decides which task runs, when, and what happens on failure, and records state; the warehouse, Spark or a stream engine actually moves and computes data. Tasks pass pointers, not data.' } },
];
