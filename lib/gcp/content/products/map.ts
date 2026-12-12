import type { Chapter, DecisionTree, Matrix, FlowDiagram, QuizQ, Source } from '../../types';

/* Chapter products/map — the portfolio on one map, why the products coexist,
   and seven selection trees. Facts: docs/gcp-research/R1, R2, R4 (2026-12-12). */

const coexistFlow: FlowDiagram = {
  title: { zh: '一間虛構銀行，六個產品，冇一個多餘', en: 'One fictional bank, six products, none redundant' },
  cols: [
    { label: { zh: '營運', en: 'Operational' }, nodes: [
      { id: 'ledger', label: 'Spanner', sub: { zh: '支付帳本', en: 'payment ledger' }, kind: 'source',
        note: { zh: '每筆轉帳係一個多行 transaction，唔可以蝕、唔可以重複，寫入量會超出一部機。所以係 Spanner。[!illus]', en: 'Every transfer is a multi-row transaction that must not be lost or duplicated, and the write volume outgrows one machine. Hence Spanner. [!illus]' } },
      { id: 'crm', label: 'Cloud SQL', sub: { zh: '分行系統', en: 'branch system' }, kind: 'source',
        note: { zh: '買返嚟嘅套裝軟件，指定要 PostgreSQL，寫入量一部機綽綽有餘。用 Spanner 係浪費，仲要改 code。[!illus]', en: 'A packaged application that requires PostgreSQL, with a write load one machine handles easily. Spanner would be waste and would need code changes. [!illus]' } },
    ] },
    { label: { zh: '攝取', en: 'Ingestion' }, nodes: [
      { id: 'cdc', label: 'Datastream', sub: 'CDC', kind: 'ingest',
        note: { zh: '讀數據庫嘅 log，將變更複製去 BigQuery。分析查詢就唔會拖慢帳本。', en: 'Reads the database logs and replicates changes to BigQuery, so analytical queries never slow the ledger down.' } },
      { id: 'events', label: 'Pub/Sub', sub: { zh: 'App 事件', en: 'app events' }, kind: 'ingest',
        note: { zh: '手機 app 嘅點擊、登入、裝置訊號。呢啲唔係 transaction，係事件流。', en: 'Taps, logins and device signals from the mobile app. These are not transactions; they are an event stream.' } },
    ] },
    { label: { zh: '分析', en: 'Analytics' }, nodes: [
      { id: 'bq', label: 'BigQuery', sub: { zh: '五年歷史', en: '5 years of history' }, kind: 'analytics',
        note: { zh: '五年、幾十億行交易嘅風險模型同監管報表。呢種掃描放喺 Spanner 做會又慢又貴。', en: 'Risk models and regulatory reports over five years and billions of rows. Scans like this would be slow and expensive on Spanner.' } },
    ] },
    { label: { zh: '用返', en: 'Use' }, nodes: [
      { id: 'looker', label: 'Looker', sub: { zh: '管理層報表', en: 'exec reporting' }, kind: 'app',
        note: { zh: '「活躍客戶」喺 LookML 定義一次，CFO 同 CRO 睇到同一個數。', en: '“Active customer” is defined once in LookML, so the CFO and the CRO see the same number.' } },
      { id: 'bt', label: 'Bigtable', sub: { zh: '詐騙特徵', en: 'fraud features' }, kind: 'app',
        note: { zh: 'BigQuery 計好每個客嘅風險特徵，reverse ETL 寫入 Bigtable；支付嗰一刻用 key 幾毫秒讀返。BigQuery 自己做唔到毫秒級。', en: 'BigQuery computes each customer’s risk features and reverse ETL writes them to Bigtable; at payment time they are read back by key in a few milliseconds. BigQuery itself cannot serve at millisecond latency.' } },
    ] },
  ],
  edges: [
    { from: 'ledger', to: 'cdc', animated: true }, { from: 'crm', to: 'cdc', animated: true },
    { from: 'cdc', to: 'bq', animated: true }, { from: 'events', to: 'bq', animated: true },
    { from: 'bq', to: 'looker' }, { from: 'bq', to: 'bt', label: 'reverse ETL', animated: true },
  ],
  caption: { zh: '㩒每個 node 睇點解係佢而唔係隔籬嗰個。場景係虛構嘅。[!illus]', en: 'Click each node to see why it is that product and not its neighbour. The scenario is fictional. [!illus]' },
};

const matrix: Matrix = {
  title: { zh: '一個產品一行', en: 'One line per product' },
  cols: [
    { zh: '產品', en: 'Product' }, { zh: '工作負載', en: 'Workload' }, { zh: '數據模型', en: 'Data model' },
    { zh: '擴展上限', en: 'Scale ceiling' }, { zh: '一致性', en: 'Consistency' }, { zh: '收費單位', en: 'Pricing unit' }, { zh: '最接近嘅 AWS／Azure', en: 'Closest AWS / Azure' },
  ],
  rows: [
    { head: 'Cloud SQL', cells: [
      { zh: 'OLTP，lift-and-shift', en: 'OLTP, lift-and-shift' }, { zh: '關聯式（原裝 MySQL／PostgreSQL／SQL Server）', en: 'Relational (stock MySQL / PostgreSQL / SQL Server)' },
      { zh: '一個 primary：最高 128 vCPU／864 GB（C4D 去到 192 vCPU），儲存 64 TB', en: 'One primary: up to 128 vCPU / 864 GB (C4D to 192 vCPU), 64 TB storage' },
      { zh: 'ACID；HA 同步，read replica 非同步', en: 'ACID; HA is synchronous, read replicas asynchronous' },
      { zh: 'vCPU 小時＋記憶體＋儲存', en: 'vCPU-hour + memory + storage' }, 'RDS / Azure SQL, Azure Database for PostgreSQL' ] },
    { head: 'AlloyDB', cells: [
      { zh: 'OLTP＋營運分析（HTAP）', en: 'OLTP + operational analytics (HTAP)' }, { zh: '關聯式（PostgreSQL 兼容）', en: 'Relational (PostgreSQL-compatible)' },
      { zh: '一個寫入 primary：288 vCPU／2,232 GiB；最多 20 個 read node；128 TiB', en: 'One writer: 288 vCPU / 2,232 GiB; up to 20 read nodes; 128 TiB' },
      { zh: 'ACID；跨 region 係非同步', en: 'ACID; cross-region is asynchronous' },
      { zh: 'vCPU 小時＋記憶體＋儲存，冇 I/O 費', en: 'vCPU-hour + memory + storage, no I/O fee' }, 'Aurora PostgreSQL / Azure Database for PostgreSQL' ] },
    { head: 'Spanner', cells: [
      { zh: 'OLTP，寫入要橫向擴展', en: 'OLTP that must scale writes out' }, { zh: '關聯式（另有 graph、search、vector）', en: 'Relational (plus graph, search, vector)' },
      { zh: '加 node 就得：每 node 10 TiB、約 3,500 寫／秒（regional）', en: 'Add nodes: 10 TiB and about 3,500 writes/s per node (regional)' },
      { zh: 'External consistency，同步複製，RPO 零', en: 'External consistency, synchronous replication, zero RPO' },
      { zh: 'Node 小時（或 100 PU）＋儲存', en: 'Node-hour (or per 100 PU) + storage' }, 'Aurora DSQL / Azure HorizonDB, Cosmos DB' ] },
    { head: 'Bigtable', cells: [
      { zh: '高吞吐 key 讀寫：時序、特徵、adtech', en: 'High-throughput key access: time series, features, adtech' }, { zh: 'Wide-column key-value', en: 'Wide-column key-value' },
      { zh: '加 node 就得：每 SSD node 約 17,000 讀或 14,000 寫／秒；PB 級', en: 'Add nodes: about 17,000 reads or 14,000 writes/s per SSD node; petabytes' },
      { zh: '單行 transaction；cluster 之間最終一致', en: 'Single-row transactions; eventual between clusters' },
      { zh: 'Node 小時＋儲存', en: 'Node-hour + storage' }, 'DynamoDB, Keyspaces / Cosmos DB (Cassandra API)' ] },
    { head: 'Firestore', cells: [
      { zh: 'Mobile／web app 後端', en: 'Mobile / web app backend' }, { zh: '文件（JSON-like）', en: 'Documents (JSON-like)' },
      { zh: 'Serverless 自動擴展；每份文件 1 MiB', en: 'Serverless auto-scaling; 1 MiB per document' },
      { zh: '強一致，多文件 ACID', en: 'Strong, multi-document ACID' },
      { zh: '每次讀／寫／刪文件＋儲存', en: 'Per document read / write / delete + storage' }, 'DynamoDB, DocumentDB / Cosmos DB' ] },
    { head: 'Cloud Storage', cells: [
      { zh: '原始檔案、開放格式表、備份', en: 'Raw files, open-format tables, backups' }, { zh: 'Object（檔案）', en: 'Objects (files)' },
      { zh: '實際上冇上限 [!conv]', en: 'No practical limit [!conv]' }, { zh: '唔係數據庫：冇逐行 transaction', en: 'Not a database: no row-level transactions' },
      { zh: 'GiB 月（分 class）＋操作＋egress', en: 'GiB-month by class + operations + egress' }, 'S3 / ADLS Gen2' ] },
    { head: 'Pub/Sub', cells: [
      { zh: '事件攝取、服務解耦', en: 'Event ingestion, service decoupling' }, { zh: '訊息（topic／subscription）', en: 'Messages (topics / subscriptions)' },
      { zh: '全球性、自動擴展', en: 'Global, auto-scaling' }, { zh: 'At-least-once 為預設 [!assume]', en: 'At-least-once by default [!assume]' },
      { zh: '吞吐量 TiB', en: 'TiB of throughput' }, 'Kinesis Data Streams, MSK / Event Hubs' ] },
    { head: 'Datastream', cells: [
      { zh: 'CDC 複製：數據庫 → BigQuery／GCS／Iceberg', en: 'CDC replication: database → BigQuery / GCS / Iceberg' }, { zh: '變更事件（跟源表）', en: 'Change events (mirrors source tables)' },
      'Serverless', { zh: '近實時；跟源 log 次序', en: 'Near real time; follows source log order' },
      { zh: '處理嘅 GiB', en: 'GiB processed' }, 'DMS, zero-ETL / Fabric Mirroring' ] },
    { head: 'Dataflow', cells: [
      { zh: '串流同批次處理', en: 'Stream and batch processing' }, { zh: 'Apache Beam pipeline（code）', en: 'Apache Beam pipelines (code)' },
      { zh: 'Worker 自動擴展', en: 'Autoscaling workers' }, { zh: '預設 exactly-once 處理', en: 'Exactly-once processing by default' },
      { zh: 'vCPU 小時＋記憶體＋shuffle', en: 'vCPU-hour + memory + shuffle' }, 'Managed Service for Apache Flink / Stream Analytics' ] },
    { head: { zh: 'Managed Service for Apache Spark（前稱 Dataproc）', en: 'Managed Service for Apache Spark (formerly Dataproc)' }, cells: [
      { zh: '現有 Spark／Hadoop、Spark ML', en: 'Existing Spark / Hadoop, ML on Spark' }, { zh: 'Spark job（code）讀開放格式', en: 'Spark jobs (code) over open formats' },
      { zh: 'Cluster 大細或 serverless DCU', en: 'Cluster size, or serverless DCUs' }, { zh: '視乎表格式（Iceberg 有 ACID commit）[!assume]', en: 'Depends on table format (Iceberg gives ACID commits) [!assume]' },
      { zh: 'DCU 小時（serverless）或 vCPU 小時管理費', en: 'DCU-hour (serverless) or a vCPU-hour fee' }, 'EMR, Glue / Fabric Spark, Azure Databricks' ] },
    { head: 'Dataform', cells: [
      { zh: 'BigQuery 入面嘅 SQL ELT', en: 'SQL ELT inside BigQuery' }, { zh: 'SQLX＋依賴圖', en: 'SQLX + dependency graph' },
      { zh: '等於 BigQuery', en: 'Whatever BigQuery can do' }, { zh: '等於 BigQuery', en: 'Same as BigQuery' },
      { zh: '免費（畀 BigQuery 計算）', en: 'Free (you pay BigQuery compute)' }, { zh: 'dbt on Redshift／Fabric 嘅 dbt', en: 'dbt on Redshift / dbt on Fabric' } ] },
    { head: { zh: 'Managed Service for Apache Airflow（前稱 Cloud Composer）', en: 'Managed Service for Apache Airflow (formerly Cloud Composer)' }, cells: [
      { zh: '跨系統編排', en: 'Cross-system orchestration' }, { zh: 'Python DAG', en: 'Python DAGs' },
      { zh: '環境 DCU', en: 'Environment DCUs' }, { zh: '唔適用（佢唔存業務數據）', en: 'Not applicable (holds no business data)' },
      { zh: 'DCU 小時', en: 'DCU-hour' }, 'MWAA / Fabric Data Factory' ] },
    { head: 'BigQuery', cells: [
      { zh: 'OLAP：大規模 SQL 分析、ML、AI 函數', en: 'OLAP: large-scale SQL analytics, ML, AI functions' }, { zh: '列式表（支援 nested／repeated）', en: 'Columnar tables (nested / repeated supported)' },
      { zh: '冇 cluster；on-demand 每 project 最多 2,000 個並發 slot', en: 'No clusters; on-demand up to 2,000 concurrent slots per project' },
      { zh: '查詢睇到一致嘅 snapshot，但唔係 OLTP [!assume]', en: 'Queries see a consistent snapshot, but it is not OLTP [!assume]' },
      { zh: '掃描嘅 TiB，或者 slot 小時；儲存另計', en: 'TiB scanned, or slot-hours; storage separate' }, 'Redshift / Fabric Data Warehouse' ] },
    { head: { zh: 'Lakehouse（前稱 BigLake）', en: 'Lakehouse (formerly BigLake)' }, cells: [
      { zh: '開放格式、多引擎分析', en: 'Open-format, multi-engine analytics' }, { zh: 'Apache Iceberg 表＋catalog', en: 'Apache Iceberg tables + catalog' },
      { zh: '等於 Cloud Storage', en: 'Whatever Cloud Storage holds' }, { zh: 'Iceberg snapshot；支援多表 transaction', en: 'Iceberg snapshots; multi-table transactions supported' },
      { zh: '儲存按 GCS；表管理按 DCU 小時；查詢按引擎', en: 'Storage as GCS; table management per DCU-hour; queries per engine' }, 'S3 Tables + Glue Data Catalog / OneLake' ] },
    { head: { zh: 'Knowledge Catalog（前稱 Dataplex Universal Catalog）', en: 'Knowledge Catalog (formerly Dataplex Universal Catalog)' }, cells: [
      { zh: 'Metadata、血緣、質量、agent context', en: 'Metadata, lineage, quality, agent context' }, { zh: 'Entry＋aspect（有型別嘅 metadata）', en: 'Entries + aspects (typed metadata)' },
      'Serverless', { zh: '唔適用', en: 'Not applicable' },
      { zh: 'DCU 小時＋metadata GiB 月', en: 'DCU-hour + metadata GiB-month' }, 'SageMaker Catalog (DataZone) / Purview' ] },
    { head: { zh: 'Looker／Data Studio', en: 'Looker / Data Studio' }, cells: [
      { zh: '受管治嘅 BI／自助 dashboard', en: 'Governed BI / self-service dashboards' }, { zh: 'LookML semantic model（Looker）', en: 'LookML semantic model (Looker)' },
      { zh: '等於背後個數據倉', en: 'Whatever the warehouse behind it can do' }, { zh: '唔適用', en: 'Not applicable' },
      { zh: '平台費＋用戶；Data Studio 免費', en: 'Platform fee + users; Data Studio is free' }, 'Quick (QuickSight) / Power BI' ] },
  ],
  caption: {
    zh: '數字嚟自 2026-12-12 嘅研究（list price，us-central1）[!fact]。最右一欄係「最接近」，唔係「等同」：對手產品嘅資料大部分冇喺今次研究重新核實 [!assume]。',
    en: 'Figures come from research dated 2026-12-12 (list price, us-central1) [!fact]. The last column means “closest”, not “equivalent”: most competitor product facts were not re-verified in this research [!assume].',
  },
};

/* ---------------- seven decision trees ---------------- */

const t1: DecisionTree = {
  id: 'tree-bq-spanner-alloydb',
  title: { zh: '決策樹 1：BigQuery、Spanner 定 AlloyDB？', en: 'Tree 1: BigQuery, Spanner or AlloyDB?' },
  intro: { zh: '三個都叫「數據庫」，但答緊三條唔同嘅問題。先問工作負載，唔好先問產品。', en: 'All three are called databases, but they answer three different questions. Ask about the workload before the product.' },
  root: 'q1',
  nodes: {
    q1: { q: { zh: '邊個喺度讀寫呢啲數據？', en: 'Who reads and writes this data?' },
      help: { zh: 'Serving = 一個 app 每次掂幾行，要毫秒回應。分析 = 一條查詢掃幾百萬至幾十億行，幾秒都接受。', en: 'Serving = an application touching a few rows per request, in milliseconds. Analytics = one query scanning millions to billions of rows, where seconds are fine.' },
      options: [
        { label: { zh: 'App：逐筆交易，毫秒級', en: 'An application: row-level transactions in milliseconds' }, next: 'q2' },
        { label: { zh: '分析師／報表／模型：大範圍掃描', en: 'Analysts, reports, models: large scans' }, next: 'q5' },
        { label: { zh: '兩樣都要', en: 'Both' }, next: 'rBoth' },
      ] },
    q2: { q: { zh: '一個寫入節點頂唔頂得住？跨 region 災難復原可唔可以接受少量數據損失（非同步）？', en: 'Can one writer node carry the load, and is a small data loss on regional failover (asynchronous DR) acceptable?' },
      help: { zh: 'AlloyDB 單節點可以去到 288 vCPU，好多「我哋好大」嘅系統其實頂得住。', en: 'A single AlloyDB node goes up to 288 vCPU; many systems that feel big still fit.' },
      options: [
        { label: { zh: '頂得住，可以接受', en: 'Yes to both' }, next: 'rAlloy' },
        { label: { zh: '唔得：寫入會超出一部機，或者要 RPO = 0／99.999%', en: 'No: writes outgrow one machine, or we need zero RPO / 99.999%' }, next: 'q3' },
      ] },
    q3: { q: { zh: '個 app 有幾依賴 PostgreSQL 嘅深層功能（extension、PL/pgSQL、trigger）？', en: 'How deeply does the application depend on PostgreSQL features (extensions, PL/pgSQL, triggers)?' },
      options: [
        { label: { zh: '唔深，或者係新系統', en: 'Lightly, or it is a new system' }, next: 'rSpanner' },
        { label: { zh: '好深', en: 'Deeply' }, next: 'rRework' },
      ] },
    q5: { q: { zh: '分析嘅係咩數據？', en: 'What data is being analysed?' },
      options: [
        { label: { zh: '歷史數據、多個來源、TB 級以上', en: 'History, many sources, terabytes and up' }, next: 'rBQ' },
        { label: { zh: '同一個 PostgreSQL 入面嘅最新營運數據', en: 'Fresh operational data inside the same PostgreSQL database' }, next: 'rHtap' },
      ] },
    rAlloy: { result: { zh: 'AlloyDB（細啲、簡單啲嘅就 Cloud SQL）', en: 'AlloyDB (or Cloud SQL if it is small and simple)' },
      why: { zh: '單一寫入節點夠用，你就唔使為分佈式付出代價：schema 唔使重新設計，PostgreSQL 生態照用。AlloyDB 比 Cloud SQL 多咗共享儲存、read pool 同 columnar engine。[!fact]', en: 'If one writer is enough, you do not pay the price of distribution: no schema redesign, and the PostgreSQL ecosystem keeps working. Over Cloud SQL, AlloyDB adds shared storage, read pools and the columnar engine. [!fact]' },
      caveat: { zh: 'AlloyDB 唔係分佈式 SQL：寫入永遠得一個 primary，跨 region secondary 係非同步（RPO 唔係零）。將來寫入真係爆咗，搬去 Spanner 係一個項目，唔係一個開關。', en: 'AlloyDB is not distributed SQL: writes always go to one primary and cross-region secondaries are asynchronous (non-zero RPO). If writes truly outgrow it later, moving to Spanner is a project, not a switch.' } },
    rSpanner: { result: 'Spanner',
      why: { zh: '寫入橫向擴展、同步複製、唔使自己做 sharding 同 failover。Regional 配置 99.99%，multi-region 99.999%。[!fact]', en: 'Writes scale horizontally, replication is synchronous, and you never shard or fail over by hand. 99.99% regional, 99.999% multi-region. [!fact]' },
      caveat: { zh: '要預算 schema 同 primary key 重新設計（順序遞增嘅 key 會造成 hotspot）。Multi-region 係貴喺計算約 3 倍；而且遠離 leader region 嘅寫入要跨 region 來回，唔係「全球都快」。', en: 'Budget for schema and primary-key redesign (monotonically increasing keys create hotspots). Multi-region costs roughly 3x the compute, and writes far from the leader region pay cross-region round trips: it is not “fast everywhere”.' } },
    rRework: { result: { zh: '老實答案：冇免費午餐', en: 'The honest answer: no free lunch' },
      why: { zh: 'Spanner 嘅 PostgreSQL interface 係一種方言，唔係 PostgreSQL：Google 自己份文件都話遷移「好可能要改寫」。兩條路：留喺 AlloyDB 先用盡單節點同 read pool；或者投資改寫去 Spanner。[!fact]', en: 'Spanner’s PostgreSQL interface is a dialect, not PostgreSQL: Google’s own documentation says migrations will likely require some rework. Two paths: stay on AlloyDB and exhaust the single node and read pools first, or invest in the rewrite to Spanner. [!fact]' },
      caveat: { zh: '呢度最容易 oversell。先做 assessment 量度寫入量同 PostgreSQL 依賴，再講產品。CockroachDB 或 YugabyteDB 呢類第三方分佈式 SQL 亦係客人會比較嘅選項。[!assume]', en: 'This is the easiest place to oversell. Run an assessment that measures write volume and PostgreSQL dependency before naming a product. Third-party distributed SQL such as CockroachDB or YugabyteDB is something the customer will also compare. [!assume]' } },
    rBQ: { result: 'BigQuery',
      why: { zh: '列式儲存＋大規模並行掃描，冇 cluster 要管。呢種工作負載放喺 Spanner 或 AlloyDB 會同交易爭資源。[!fact]', en: 'Columnar storage and massively parallel scans with no cluster to manage. Put this workload on Spanner or AlloyDB and it competes with transactions for resources. [!fact]' },
      caveat: { zh: 'BigQuery 唔可以做 app 嘅 serving 數據庫：延遲係秒級，仲有 DML quota。要毫秒級讀取就用 reverse ETL 推去 Spanner／Bigtable。', en: 'BigQuery cannot be the application’s serving database: latency is in seconds and DML has quotas. For millisecond reads, push results to Spanner or Bigtable with reverse ETL.' } },
    rHtap: { result: { zh: 'AlloyDB columnar engine（或者 Spanner columnar engine）', en: 'The AlloyDB columnar engine (or Spanner’s columnar engine)' },
      why: { zh: '如果分析對象係熱數據、而且要同交易同一刻一致，可以喺營運數據庫入面直接做：AlloyDB 嘅 columnar engine 係記憶體內嘅列式加速器。[!fact]', en: 'If the analysis is over hot data and must be consistent with transactions at that instant, do it inside the operational database: AlloyDB’s columnar engine is an in-memory columnar accelerator. [!fact]' },
      caveat: { zh: '佢受 RAM 限制（預設用 instance 記憶體嘅 30%），唔係數據倉嘅替代品。五年歷史、跨來源 join 仍然係 BigQuery。', en: 'It is bounded by RAM (30% of instance memory by default) and does not replace a warehouse. Five years of history and cross-source joins still belong in BigQuery.' } },
    rBoth: { result: { zh: '兩個都要，中間用 Datastream 連住', en: 'Both, joined by Datastream' },
      why: { zh: '呢個係最常見嘅正確答案：交易放 Spanner 或 AlloyDB，Datastream 做 CDC 複製去 BigQuery 做分析（AlloyDB 同 Spanner 嘅 CDC 每月首 100 GiB 免費）。或者 BigQuery 用 federated query 直接讀。[!fact]', en: 'This is the most common right answer: transactions on Spanner or AlloyDB, Datastream replicating changes to BigQuery for analytics (the first 100 GiB of CDC per month is free for AlloyDB and Spanner). Or BigQuery reads in place with federated queries. [!fact]' },
      caveat: { zh: '「BigQuery 對 Spanner 對 AlloyDB」呢條題目本身就有陷阱：佢哋好少係互相替代。面試聽到呢條題，先講清楚呢點。', en: 'The question “BigQuery versus Spanner versus AlloyDB” is itself a trap: they are rarely substitutes. In an interview, say so first.' } },
  },
};

const t2: DecisionTree = {
  id: 'tree-bq-cloudsql',
  title: { zh: '決策樹 2：BigQuery 定 Cloud SQL？', en: 'Tree 2: BigQuery or Cloud SQL?' },
  intro: { zh: '初創同中型企業最常問：「我已經有 PostgreSQL，點解仲要數據倉？」', en: 'The question start-ups and mid-size firms ask most: “I already have PostgreSQL, why do I need a warehouse?”' },
  root: 'q1',
  nodes: {
    q1: { q: { zh: '你想做咩？', en: 'What are you trying to do?' }, options: [
      { label: { zh: '行一個 app（落單、登入、記帳）', en: 'Run an application (orders, logins, bookkeeping)' }, next: 'q2' },
      { label: { zh: '出報表、dashboard、分析', en: 'Reports, dashboards, analysis' }, next: 'q3' },
    ] },
    q2: { q: { zh: '寫入量一部機頂唔頂得住？', en: 'Does the write load fit on one machine?' }, options: [
      { label: { zh: '頂得住', en: 'Yes' }, next: 'rSQL' },
      { label: { zh: '頂唔住，或者要更高可用性', en: 'No, or we need higher availability' }, next: 'rUp' },
    ] },
    q3: { q: { zh: '數據量同來源有幾多？', en: 'How much data, from how many sources?' }, options: [
      { label: { zh: '一個數據庫、幾十 GB、幾個 dashboard', en: 'One database, tens of GB, a handful of dashboards' }, next: 'rReplica' },
      { label: { zh: '多個系統要合埋睇，或者已經慢到影響 app', en: 'Several systems to combine, or it is already slowing the app' }, next: 'q4' },
    ] },
    q4: { q: { zh: '數據要幾新鮮？', en: 'How fresh must the data be?' }, options: [
      { label: { zh: '幾分鐘內，持續同步', en: 'Minutes, continuously' }, next: 'rCdc' },
      { label: { zh: '偶然查吓，唔想起 pipeline', en: 'Occasional lookups, no pipeline please' }, next: 'rFed' },
    ] },
    rSQL: { result: 'Cloud SQL',
      why: { zh: '原裝引擎，兼容性接近百分百；套裝軟件同 lift-and-shift 嘅預設選擇。HA 用同步複製嘅 regional disk。[!fact]', en: 'The stock engine with near-total compatibility; the default for packaged software and lift-and-shift. HA uses a synchronously replicated regional disk. [!fact]' },
      caveat: { zh: '寫入只可以向上擴展。Enterprise 嘅 99.95% SLA 唔包維護時間；Enterprise Plus 先係 99.99% 連維護計。', en: 'Writes only scale up. The Enterprise 99.95% SLA excludes maintenance; Enterprise Plus is 99.99% including it.' } },
    rUp: { result: { zh: '唔係 BigQuery：睇決策樹 1（AlloyDB 或 Spanner）', en: 'Not BigQuery: go to tree 1 (AlloyDB or Spanner)' },
      why: { zh: 'App 嘅交易負載大咗，答案係更強嘅營運數據庫，唔係數據倉。BigQuery 冇逐行低延遲 OLTP。[!fact]', en: 'When an application’s transactional load grows, the answer is a stronger operational database, not a warehouse. BigQuery has no row-level low-latency OLTP. [!fact]' } },
    rReplica: { result: { zh: 'Cloud SQL read replica 已經夠', en: 'A Cloud SQL read replica is enough' },
      why: { zh: '老實講：數據細、來源單一，開個 read replica 畀 BI 工具查就得，唔使起數據倉。[!conv]', en: 'Honestly: with small, single-source data, point the BI tool at a read replica. You do not need a warehouse yet. [!conv]' },
      caveat: { zh: '訊號變咗就要搬：報表查詢開始以分鐘計、要 join 第二個系統、或者要保留歷史快照。BigQuery 每月首 1 TiB 查詢同 10 GiB 儲存免費，起步成本好低。[!fact]', en: 'Move when the signals change: report queries take minutes, a second system must be joined, or you need historical snapshots. BigQuery’s first 1 TiB of queries and 10 GiB of storage each month are free, so starting is cheap. [!fact]' } },
    rCdc: { result: { zh: 'Cloud SQL 繼續做交易＋Datastream → BigQuery', en: 'Keep Cloud SQL for transactions + Datastream → BigQuery' },
      why: { zh: 'Datastream 讀 binlog／WAL，近實時複製去 BigQuery。App 同分析各自用啱嘅引擎。[!fact]', en: 'Datastream reads the binlog or WAL and replicates to BigQuery in near real time. The app and the analytics each get the right engine. [!fact]' },
      caveat: { zh: 'Datastream 按處理嘅 GiB 收費（$2.00/GiB 起），而「處理量」可以係源數據大細嘅 2–5 倍。更新頻密嘅大表要先估算。', en: 'Datastream bills per GiB processed (from $2.00/GiB), and processed bytes can be 2–5x the source size. Estimate first for large, frequently updated tables.' } },
    rFed: { result: { zh: 'BigQuery federated query（`EXTERNAL_QUERY`）', en: 'BigQuery federated queries (`EXTERNAL_QUERY`)' },
      why: { zh: 'BigQuery 即場去 Cloud SQL 攞數，唔使複製。將 connection 指向 read replica，就唔會影響 primary。[!fact]', en: 'BigQuery fetches from Cloud SQL at query time with no copy. Point the connection at a read replica so the primary is not affected. [!fact]' },
      caveat: { zh: '慢過原生儲存，而且查詢要用源數據庫嘅方言寫。啱偶然查詢，唔啱每日幾百次嘅 dashboard。', en: 'Slower than native storage, and the inner query is written in the source dialect. Good for occasional lookups, not for a dashboard hit hundreds of times a day.' } },
  },
};

const t3: DecisionTree = {
  id: 'tree-bq-snowflake',
  title: { zh: '決策樹 3：BigQuery 定 Snowflake？', en: 'Tree 3: BigQuery or Snowflake?' },
  intro: { zh: '兩個都係好產品。實際上答案通常取決於客人現有嘅架構：數據喺邊個雲、有冇未用完嘅 commit、團隊識咩。', en: 'Both are good products. In practice the answer usually depends on the customer’s existing estate: which cloud holds the data, what commitments are unspent, what the team knows.' },
  root: 'q1',
  nodes: {
    q1: { q: { zh: '客人而家用緊 Snowflake 未？', en: 'Is the customer on Snowflake today?' }, options: [
      { label: { zh: '用緊，而且有唔少投資', en: 'Yes, with real investment in it' }, next: 'q2' },
      { label: { zh: '未，喺度揀', en: 'No, they are choosing' }, next: 'q4' },
    ] },
    q2: { q: { zh: '佢哋點解會同 Google 傾？', en: 'Why are they talking to Google at all?' }, options: [
      { label: { zh: '想用 Gemini／agent 喺呢批數據上面', en: 'They want Gemini or agents on this data' }, next: 'rFederate' },
      { label: { zh: '有 Google Ads／GA4 數據，或者有新嘅分析項目', en: 'They have Google Ads / GA4 data, or a new analytics project' }, next: 'rBeside' },
      { label: { zh: '投訴 Snowflake 貴', en: 'They complain Snowflake is expensive' }, next: 'rAssess' },
      { label: { zh: '冇特別原因，用得幾開心', en: 'No particular reason; they are happy' }, next: 'rStay' },
    ] },
    q4: { q: { zh: '數據同 app 主要喺邊個雲？', en: 'Which cloud holds most of the data and applications?' }, options: [
      { label: 'AWS / Azure', next: 'q5' },
      { label: { zh: 'Google Cloud，或者係全新項目', en: 'Google Cloud, or greenfield' }, next: 'q6' },
    ] },
    q5: { q: { zh: '佢哋需唔需要喺幾個雲上面有完全一樣嘅數據倉？', en: 'Do they need an identical warehouse on several clouds?' }, options: [
      { label: { zh: '需要（多雲一致係硬要求）', en: 'Yes (multi-cloud sameness is a hard requirement)' }, next: 'rSnow' },
      { label: { zh: '唔需要，呢個係獨立嘅分析項目', en: 'No, this is a separate analytics project' }, next: 'rSecond' },
    ] },
    q6: { q: { zh: '查詢模式係點？', en: 'What does the query pattern look like?' }, options: [
      { label: { zh: '忽高忽低、ad hoc 為主，或者 AI 主導', en: 'Spiky and ad hoc, or AI-led' }, next: 'rBQ' },
      { label: { zh: '穩定、可預測嘅並發量，SQL 分析師為主', en: 'Steady, predictable concurrency; SQL analysts' }, next: 'rEither' },
    ] },
    rFederate: { result: { zh: '留喺 Snowflake，再 federate', en: 'Stay on Snowflake and federate' },
      why: { zh: '唔使搬。Borderless Lakehouse 嘅 catalog federation 可以讀 Snowflake Horizon 入面嘅 Iceberg 表（GA 2026-11-02），BigQuery 同 Gemini 喺上面做新工作負載，原有 Snowflake 用戶乜都唔使改。[!fact]', en: 'Do not migrate. Borderless Lakehouse catalog federation can read Iceberg tables registered in Snowflake Horizon (GA 2026-11-02); BigQuery and Gemini take the new workload on top while existing Snowflake users change nothing. [!fact]' },
      caveat: { zh: '兩個前提：嗰啲表要係 Iceberg 表（Snowflake 原生表唔係開放格式，要先轉）[!assume]；如果數據喺 AWS，bytes 過嚟 Google 要有 interconnect 或者接受 egress。另外據報道 Gemini 喺 Snowflake Cortex 入面都用得 [!assume]，客人未必需要 BigQuery 先用到 Gemini。', en: 'Two preconditions: the tables must be Iceberg tables (native Snowflake tables are not an open format and must be converted first) [!assume]; and if the data is in AWS, bytes reaching Google need the interconnect or you accept egress. Also, Gemini is reported to be available inside Snowflake Cortex [!assume], so the customer may not need BigQuery to use Gemini.' } },
    rBeside: { result: { zh: '新工作負載落 BigQuery，同 Snowflake 並存', en: 'Land the new workload in BigQuery, alongside Snowflake' },
      why: { zh: 'Google Ads 同 GA4 數據原生就係入 BigQuery；喺度贏係因為數據已經喺度，唔係因為要取代 Snowflake。之後用 Iceberg 互通。[!conv]', en: 'Google Ads and GA4 data land natively in BigQuery; you win here because the data is already there, not by displacing Snowflake. Interoperate through Iceberg afterwards. [!conv]' },
      caveat: { zh: '兩個平台即係兩套權限、兩套成本監控、兩班人。要有人（通常係 SI）負責中間嘅管治，唔係就會變成兩個孤島。', en: 'Two platforms mean two permission models, two cost controls and two teams. Someone (usually the SI) has to own the governance in between, or you get two silos.' } },
    rAssess: { result: { zh: '先做 assessment，唔好承諾慳錢', en: 'Run an assessment; do not promise savings' },
      why: { zh: '兩者收費單位唔同：Snowflake 按 warehouse 開住嘅時間計 credit，BigQuery 按掃描量或 slot。閒置多、忽高忽低嘅通常 BigQuery 平；穩定滿載嘅未必。BigQuery Migration Service 有 Snowflake 嘅 assessment 同 SQL 翻譯。[!fact]', en: 'The meters differ: Snowflake charges credits for warehouse uptime, BigQuery for bytes scanned or slots. Idle-heavy, spiky estates usually favour BigQuery; steady full-load ones may not. BigQuery Migration Service includes assessment and SQL translation for Snowflake. [!fact]' },
      caveat: { zh: '遷移成本主要係重寫 pipeline、重新測試同 egress，唔係查詢單價。好多「貴」其實係 warehouse 冇調校好，Snowflake 自己都解決到。老實講呢點，客人會更信你。', en: 'Migration cost is dominated by rewriting pipelines, re-testing and egress, not by query price. Much of “expensive” is badly sized warehouses, which Snowflake itself can fix. Saying so earns trust.' } },
    rStay: { result: { zh: '留喺 Snowflake', en: 'Stay on Snowflake' },
      why: { zh: '冇業務觸發點嘅遷移係純成本。呢個客嘅機會喺其他地方：營運數據庫、AI 平台，或者第日經 Iceberg federate。[!conv]', en: 'A migration with no business trigger is pure cost. The opportunity in this account is elsewhere: operational databases, the AI platform, or federation over Iceberg later. [!conv]' },
      caveat: { zh: '面試時夠膽講「呢個客我唔會推 BigQuery」係加分，前提係你講得出去邊度搵消耗。', en: 'Being willing to say “I would not push BigQuery in this account” is a plus in an interview, provided you can say where consumption comes from instead.' } },
    rSnow: { result: { zh: 'Snowflake 係合理選擇', en: 'Snowflake is the reasonable choice' },
      why: { zh: 'Snowflake 喺 AWS、Azure、Google Cloud 上面係同一套 SQL 同操作方式。BigQuery 去 AWS／Azure 只可以靠 Omni（功能有限、on-demand $9.125/TiB）或者 borderless Lakehouse（計算仍然喺 Google）。[!fact]', en: 'Snowflake offers the same SQL and operations on AWS, Azure and Google Cloud. BigQuery reaches AWS and Azure only through Omni (limited features, on-demand $9.125/TiB) or borderless Lakehouse (compute still in Google). [!fact]' },
      caveat: { zh: 'Snowflake 可以行喺 Google Cloud 上面，咁樣 Google 仍然賺到底層消耗。對 partner 嚟講，「Snowflake on Google Cloud＋Gemini」都係一單生意。', en: 'Snowflake can run on Google Cloud, in which case Google still earns the underlying consumption. For a partner, “Snowflake on Google Cloud plus Gemini” is still a deal.' } },
    rSecond: { result: { zh: 'BigQuery 做「第二個雲」嘅分析平台，但要計清楚 egress', en: 'BigQuery as the analytics “second cloud”, with egress costed honestly' },
      why: { zh: 'Google 最常贏嘅就係呢種獨立分析項目。數據可以用 borderless Lakehouse 原地讀（S3 上面嘅 Iceberg），或者用 Datastream／Data Transfer Service 搬入嚟。[!conv]', en: 'Separate analytics projects like this are where Google wins most often. Data can be read in place through borderless Lakehouse (Iceberg on S3) or moved in with Datastream or the Data Transfer Service. [!conv]' },
      caveat: { zh: '如果客人喺 AWS 有未用完嘅 EDP commit，嗰筆錢對買家嚟講係「免費」嘅，Redshift 或 Snowflake on AWS 會有價格優勢。身份系統同技能亦都喺對面。', en: 'If the customer has unspent AWS EDP commitment, that money is “free” to the buyer, and Redshift or Snowflake on AWS has a price advantage. Identity and skills also sit on the other side.' } },
    rBQ: { result: 'BigQuery',
      why: { zh: 'Serverless（完全冇 warehouse 要 size）、on-demand 按掃描量收費啱忽高忽低嘅用量、第一方 Gemini 同 SQL 入面嘅 AI 函數。[!fact]', en: 'Serverless (no warehouse to size at all), on-demand pricing that suits spiky use, and first-party Gemini with AI functions in SQL. [!fact]' },
      caveat: { zh: 'On-demand 冇上限嘅話，一條寫得差嘅查詢可以好貴：要設 maximum bytes billed 同每日 quota。Snowflake 嘅數據分享 marketplace 網絡較強。', en: 'Uncapped on-demand means one badly written query can be costly: set maximum bytes billed and daily quotas. Snowflake’s data-sharing marketplace is the stronger network.' } },
    rEither: { result: { zh: '兩個都得：由團隊技能同商業條款決定', en: 'Either works: let skills and commercials decide' },
      why: { zh: '穩定並發量喺兩邊都容易預算（BigQuery 用 slot reservation，Snowflake 用固定 warehouse）。分別喺團隊熟邊個、邊個 partner 生態喺當地強、同邊個雲有 commit。[!conv]', en: 'Steady concurrency is easy to budget on both (slot reservations on BigQuery, fixed warehouses on Snowflake). The difference is which one the team knows, which partner ecosystem is strong locally, and where the cloud commitment sits. [!conv]' },
      caveat: { zh: '呢個情況下「邊個技術好啲」係錯嘅問題。用 POC 喺客人自己嘅查詢上面量度，唔好引用 benchmark。', en: 'In this case “which is technically better” is the wrong question. Measure with a POC on the customer’s own queries rather than quoting benchmarks.' } },
  },
};

const t4: DecisionTree = {
  id: 'tree-bq-databricks',
  title: { zh: '決策樹 4：BigQuery 定 Databricks？', en: 'Tree 4: BigQuery or Databricks?' },
  intro: { zh: 'Databricks 可以行喺 Google Cloud 上面，所以呢單嘢可以係「兩個都要」。同 Snowflake 一樣，答案通常取決於客人現有嘅架構。', en: 'Databricks runs on Google Cloud, so the deal can be “both”. As with Snowflake, the answer usually depends on the customer’s existing estate.' },
  root: 'q1',
  nodes: {
    q1: { q: { zh: '客人有冇大量現成嘅 Spark／Databricks 資產（notebook、job、Unity Catalog）？', en: 'Does the customer have a large existing Spark / Databricks estate (notebooks, jobs, Unity Catalog)?' }, options: [
      { label: { zh: '有，Databricks 用得好深', en: 'Yes, deep in Databricks' }, next: 'q2' },
      { label: { zh: '有 Spark／Hadoop，但唔係 Databricks', en: 'Spark / Hadoop, but not Databricks' }, next: 'rSpark' },
      { label: { zh: '冇，重新開始', en: 'No, starting fresh' }, next: 'q3' },
    ] },
    q2: { q: { zh: '佢行喺邊個雲？', en: 'On which cloud does it run?' }, options: [
      { label: 'Azure / AWS', next: 'rStay' },
      { label: 'Google Cloud', next: 'rBoth' },
    ] },
    q3: { q: { zh: '主要用戶係邊類人？', en: 'Who are the main users?' }, options: [
      { label: { zh: 'SQL 分析師同 BI', en: 'SQL analysts and BI' }, next: 'rBQ' },
      { label: { zh: '數據／ML 工程師，寫 Python 同 Spark', en: 'Data / ML engineers writing Python and Spark' }, next: 'q4' },
    ] },
    q4: { q: { zh: '有幾重視「數據喺自己個 bucket、開放格式、多雲統一管治」？', en: 'How much do they value “data in our own bucket, open formats, one governance layer across clouds”?' }, options: [
      { label: { zh: '多雲統一管治係硬要求', en: 'Cross-cloud governance is a hard requirement' }, next: 'rDbx' },
      { label: { zh: '開放格式要，但主力喺 Google Cloud', en: 'Open formats yes, but mainly on Google Cloud' }, next: 'rOpen' },
    ] },
    rStay: { result: { zh: '留喺 Databricks，再 federate', en: 'Stay on Databricks and federate' },
      why: { zh: 'Azure Databricks 係 Microsoft 第一方服務，喺 Azure 價目表上面賣：呢個結構性優勢 Google 冇。合理做法係唔搬，用 borderless Lakehouse federate Unity Catalog（GA 2026-11-02），等 BigQuery 同 Gemini 讀同一批表。[!fact]', en: 'Azure Databricks is a first-party Microsoft service sold on the Azure price list: a structural advantage Google does not have. The sensible move is not to migrate but to federate Unity Catalog through borderless Lakehouse (GA 2026-11-02) so BigQuery and Gemini read the same tables. [!fact]' },
      caveat: { zh: '跨雲讀取有成本：研究時只見到 AWS 有定額 interconnect；Azure 要計標準 egress 或者用 BigQuery Omni（Azure 只有 East US 2）。另外 Databricks 自己都賣 Gemini token，客人唔一定要經 Google。', en: 'Cross-cloud reads cost money: at research time the flat-rate interconnect was documented for AWS only; for Azure, budget standard egress or use BigQuery Omni (Azure East US 2 only). And Databricks itself resells Gemini tokens, so the customer does not have to come through Google.' } },
    rBoth: { result: { zh: '兩個並存：Databricks 做工程同 ML，BigQuery 做 SQL 分析同 BI', en: 'Run both: Databricks for engineering and ML, BigQuery for SQL analytics and BI' },
      why: { zh: 'Databricks 嘅數據本身就喺客人嘅 Cloud Storage bucket，用開放格式。BigQuery 經 Unity Catalog federation 或 Iceberg 讀同一批表，唔使複製。Google 兩邊都賺到底層消耗。[!assume]', en: 'Databricks data already sits in the customer’s Cloud Storage bucket in open formats. BigQuery reads the same tables through Unity Catalog federation or Iceberg without copying. Google earns underlying consumption on both. [!assume]' },
      caveat: { zh: 'Databricks 喺 Google Cloud 嘅功能推出慢過 AWS／Azure（例如 Lakebase 2026 年 11 月先喺 Google Cloud GA，頭五個 region）[!assume]。同時佢喺同一個客入面直接同 BigQuery 爭 SQL 工作負載：係 co-sell，亦係競爭。', en: 'Databricks features reach Google Cloud later than AWS or Azure (Lakebase, for example, reached GA on Google Cloud only in November 2026, in five regions) [!assume]. And inside the same account it competes directly with BigQuery for SQL workloads: co-sell and compete at once.' } },
    rSpark: { result: { zh: 'Managed Service for Apache Spark＋Lakehouse＋BigQuery', en: 'Managed Service for Apache Spark + Lakehouse + BigQuery' },
      why: { zh: '現有 Spark code 直接搬上 Managed Spark（前稱 Dataproc），表放 Iceberg，BigQuery 讀同一批表做 SQL。唔使為咗上雲而多買一個平台。[!fact]', en: 'Existing Spark code moves onto Managed Spark (formerly Dataproc), tables go to Iceberg, and BigQuery reads the same tables for SQL. No need to buy another platform just to move to cloud. [!fact]' },
      caveat: { zh: 'Databricks 嘅 notebook 協作、Photon、Unity Catalog 同 ML 工具整合度高過 Google 呢幾件產品砌埋一齊。如果團隊想要嘅係嗰個體驗，佢哋會揀 Databricks。', en: 'Databricks’ notebook collaboration, Photon, Unity Catalog and ML tooling are more integrated than these Google pieces assembled together. If that experience is what the team wants, they will choose Databricks.' } },
    rBQ: { result: 'BigQuery',
      why: { zh: '全新嘅 SQL 分析：冇 cluster、冇 DBU × SKU × VM 嗰種三層成本，仲有 SQL 入面嘅 Gemini 函數。操作簡單係 BigQuery 最實在嘅優勢。[!conv]', en: 'Greenfield SQL analytics: no clusters, none of the three-layer DBU × SKU × VM cost model, and Gemini functions in SQL. Operational simplicity is BigQuery’s most tangible advantage. [!conv]' },
      caveat: { zh: 'BigQuery 原生儲存唔係開放格式。客人怕 lock-in 就要由第一日用 Iceberg 表（Lakehouse），並接受部分功能仲係 preview。', en: 'BigQuery native storage is not an open format. A customer worried about lock-in should use Iceberg tables (Lakehouse) from day one and accept that some features are still preview.' } },
    rDbx: { result: { zh: 'Databricks（可以行喺 Google Cloud）', en: 'Databricks (it can run on Google Cloud)' },
      why: { zh: 'Unity Catalog 喺三個雲上面係同一個管治層，Spark／ML 深度係 Databricks 嘅強項。工程師主導、多雲嘅企業係佢嘅典型客。[!conv]', en: 'Unity Catalog is the same governance layer on all three clouds, and Spark / ML depth is Databricks’ strength. Engineering-led, multi-cloud enterprises are its typical customer. [!conv]' },
      caveat: { zh: '成本難預測，而且要有熟手工程師。Partner 嘅角度：爭取佢行喺 Google Cloud，並用 Gemini 同 BigQuery 做上層。', en: 'Cost is hard to forecast and it needs skilled engineers. The partner angle: win the deployment onto Google Cloud and layer Gemini and BigQuery on top.' } },
    rOpen: { result: { zh: 'Google Cloud Lakehouse：Iceberg＋Managed Spark＋BigQuery', en: 'Google Cloud Lakehouse: Iceberg + Managed Spark + BigQuery' },
      why: { zh: 'Iceberg 表放自己個 bucket，Lakehouse runtime catalog 一份定義，Spark 寫、BigQuery 查。Etsy 就係咁搬咗 3 PB。[!fact]', en: 'Iceberg tables in your own bucket, one definition in the Lakehouse runtime catalog, Spark writing and BigQuery querying. Etsy moved 3 PB this way. [!fact]' },
      caveat: { zh: 'Iceberg V3 同部分 managed 功能仲係 preview；Databricks 喺 Spark 開發體驗上面仍然領先。要用客人自己嘅 job 做 POC。', en: 'Iceberg V3 and some managed features are still preview, and Databricks still leads on the Spark developer experience. Run the POC on the customer’s own jobs.' } },
  },
};

const t5: DecisionTree = {
  id: 'tree-dw-lake-lakehouse',
  title: { zh: '決策樹 5：Google Cloud 上面用數據倉、數據湖定 lakehouse？', en: 'Tree 5: warehouse, lake or lakehouse on Google Cloud?' },
  intro: { zh: '喺 Google Cloud，呢三樣嘢其實係同一個引擎（BigQuery）配三種儲存方式。', en: 'On Google Cloud these are really one engine (BigQuery) with three ways of storing the data.' },
  root: 'q1',
  nodes: {
    q1: { q: { zh: '數據係咩樣？', en: 'What does the data look like?' }, options: [
      { label: { zh: '結構化表，SQL 同 BI 用', en: 'Structured tables for SQL and BI' }, next: 'q2' },
      { label: { zh: '檔案：圖片、PDF、錄音、原始 log', en: 'Files: images, PDFs, audio, raw logs' }, next: 'rLake' },
      { label: { zh: '已經喺 AWS／Azure 或者 Snowflake／Databricks 入面', en: 'Already in AWS / Azure, or inside Snowflake / Databricks' }, next: 'rBorderless' },
    ] },
    q2: { q: { zh: '除咗 BigQuery，仲有冇其他引擎要直接讀寫同一批表？', en: 'Besides BigQuery, must other engines read or write the same tables directly?' },
      help: { zh: '例如 Spark job、Trino、Flink，或者合規要求數據要用開放格式存喺自己個 bucket。', en: 'For example Spark jobs, Trino or Flink, or a compliance rule that data be held in an open format in your own bucket.' },
      options: [
        { label: { zh: '冇，全部經 BigQuery', en: 'No, everything goes through BigQuery' }, next: 'rDW' },
        { label: { zh: '有，或者開放格式係硬要求', en: 'Yes, or open format is a hard requirement' }, next: 'rLH' },
      ] },
    rDW: { result: { zh: '數據倉：BigQuery 原生表', en: 'Warehouse: BigQuery native tables' },
      why: { zh: '功能最齊、效能最好、最少嘢要管：儲存自動優化，time travel、materialized view、所有管治功能都喺度。[!fact]', en: 'The most features, the best performance and the least to manage: storage is optimised automatically, with time travel, materialized views and every governance feature available. [!fact]' },
      caveat: { zh: '原生儲存唔係開放格式：其他引擎要經 Storage Read API（$1.10/TiB，每月首 300 TiB 免費）先讀到。將來想走，要 export。', en: 'Native storage is not an open format: other engines read it through the Storage Read API ($1.10/TiB, first 300 TiB/month free). Leaving later means exporting.' } },
    rLake: { result: { zh: '數據湖：Cloud Storage（再用 catalog 管住）', en: 'Lake: Cloud Storage (with a catalog over it)' },
      why: { zh: '非結構化檔案最平嘅地方就係 object storage（Standard 約 $0.020/GiB 月）。Knowledge Catalog 會自動收割 Cloud Storage 嘅 metadata，Gemini 可以直接處理呢啲檔案。[!fact]', en: 'Object storage is the cheapest home for unstructured files (Standard ≈ $0.020/GiB-month). Knowledge Catalog harvests Cloud Storage metadata automatically, and Gemini can process the files directly. [!fact]' },
      caveat: { zh: '冇 catalog 同擁有人嘅數據湖幾年內會變「數據沼澤」。一開始就要定清楚邊個負責邊個 bucket、保留幾耐。', en: 'A lake with no catalog and no owners becomes a swamp within a few years. Decide at the start who owns which bucket and how long things are kept.' } },
    rLH: { result: { zh: 'Lakehouse：Cloud Storage 上面嘅 Iceberg 表', en: 'Lakehouse: Iceberg tables on Cloud Storage' },
      why: { zh: '一份表、多個引擎：Lakehouse runtime catalog 提供 Iceberg REST endpoint，BigQuery、Spark、Flink、Trino 讀寫同一批表；managed 服務幫你做 compaction 同 snapshot 清理。[!fact]', en: 'One table, many engines: the Lakehouse runtime catalog exposes an Iceberg REST endpoint so BigQuery, Spark, Flink and Trino use the same tables; managed services handle compaction and snapshot expiry. [!fact]' },
      caveat: { zh: '功能唔等於原生表：Iceberg V3 仲係 preview，部分 BigQuery 功能未必支援 Iceberg 表。而且你多咗表管理（DCU）同 metadata 兩項收費。冇第二個引擎嘅話，唔好為「開放」而開放。', en: 'It is not feature-equal to native tables: Iceberg V3 is still preview and some BigQuery features may not support Iceberg tables. You also add table-management (DCU) and metadata charges. With no second engine, do not choose open for its own sake.' } },
    rBorderless: { result: { zh: 'Borderless Lakehouse：原地讀，唔好先搬', en: 'Borderless Lakehouse: read in place before you move anything' },
      why: { zh: 'Catalog federation（Glue、Unity Catalog、Horizon）令 BigQuery 讀到其他雲嘅 Iceberg 表，零複製；cross-cloud interconnect 同 caching 控制網絡成本。[!fact]', en: 'Catalog federation (Glue, Unity Catalog, Horizon) lets BigQuery read Iceberg tables in other clouds with zero copy; the cross-cloud interconnect and caching keep network cost under control. [!fact]' },
      caveat: { zh: '計算喺 Google，bytes 仍然要過嚟：重度、反覆掃描嘅工作負載長遠係搬入 Google Cloud 平啲。另一條路係 BigQuery Omni（計算留喺 AWS／Azure，功能較少）。', en: 'Compute is in Google, so bytes still have to travel: heavy, repeated scans are cheaper in the long run once the data moves to Google Cloud. The other route is BigQuery Omni (compute stays in AWS or Azure, with fewer features).' } },
  },
};

const t6: DecisionTree = {
  id: 'tree-dataflow-spark',
  title: { zh: '決策樹 6：Dataflow 定 Managed Service for Apache Spark（Dataproc）？', en: 'Tree 6: Dataflow or Managed Service for Apache Spark (Dataproc)?' },
  intro: { zh: '好多時正確答案係「兩個都唔使」。', en: 'Quite often the right answer is “neither”.' },
  root: 'q1',
  nodes: {
    q1: { q: { zh: '你要做嘅係咩？', en: 'What do you actually need to do?' }, options: [
      { label: { zh: '將事件原封不動寫入 BigQuery', en: 'Land events in BigQuery as they are' }, next: 'rSub' },
      { label: { zh: '將已經喺 BigQuery 嘅表用 SQL 轉換', en: 'Transform tables already in BigQuery with SQL' }, next: 'rSql' },
      { label: { zh: '串流處理：邊流邊清洗、join、開 window 聚合', en: 'Stream processing: clean, join and window data in flight' }, next: 'rDataflow' },
      { label: { zh: '批次處理，要寫 code', en: 'Batch processing that needs code' }, next: 'q2' },
    ] },
    q2: { q: { zh: '有冇現成嘅 Spark／Hadoop code 或者 Spark 技能？', en: 'Is there existing Spark / Hadoop code, or Spark skill in the team?' }, options: [
      { label: { zh: '有', en: 'Yes' }, next: 'q3' },
      { label: { zh: '冇，由零開始', en: 'No, starting from zero' }, next: 'rNew' },
    ] },
    q3: { q: { zh: '要唔要自己控制 cluster（特定版本、library、長期運行）？', en: 'Do you need control of the cluster (specific versions, libraries, long-running)?' }, options: [
      { label: { zh: '要', en: 'Yes' }, next: 'rCluster' },
      { label: { zh: '唔使，交 job 就算', en: 'No, just submit jobs' }, next: 'rServerless' },
    ] },
    rSub: { result: { zh: '兩個都唔使：Pub/Sub BigQuery subscription', en: 'Neither: a Pub/Sub BigQuery subscription' },
      why: { zh: 'Pub/Sub 可以直接將訊息寫入 BigQuery 表，唔使寫 pipeline code。[!fact]', en: 'Pub/Sub can write messages straight into a BigQuery table with no pipeline code. [!fact]' },
      caveat: { zh: 'BigQuery subscription 收 $50/TiB（普通吞吐量 $40/TiB）。一旦要落地前做 join 或複雜轉換，就返去 Dataflow。', en: 'BigQuery subscriptions cost $50/TiB (against $40/TiB for plain throughput). As soon as you need joins or complex transforms before landing, you are back to Dataflow.' } },
    rSql: { result: { zh: '兩個都唔使：Dataform／BigQuery pipelines（ELT）', en: 'Neither: Dataform / BigQuery pipelines (ELT)' },
      why: { zh: '數據已經喺數據倉，就喺數據倉入面用 SQL 轉換。Dataform 本身免費，只畀 BigQuery 計算。[!fact]', en: 'If the data is already in the warehouse, transform it there with SQL. Dataform is free; you pay only BigQuery compute. [!fact]' },
      caveat: { zh: '只限 BigQuery。DAG 一跨出 BigQuery（例如要先叫 SAP、再跑 Spark），就要 Managed Service for Apache Airflow（前稱 Cloud Composer）做編排。', en: 'BigQuery only. Once the DAG leaves BigQuery (call SAP first, then run Spark), you need Managed Service for Apache Airflow (formerly Cloud Composer) to orchestrate.' } },
    rDataflow: { result: 'Dataflow',
      why: { zh: 'Apache Beam 一套模型處理 batch 同 streaming，自動擴展，預設 exactly-once。串流 ETL 係佢嘅主場。[!fact]', en: 'Apache Beam gives one model for batch and streaming, with autoscaling and exactly-once by default. Streaming ETL is its home ground. [!fact]' },
      caveat: { zh: '識 Beam 嘅人少過識 Spark 嘅人 [!conv]，招聘同交接都要考慮。簡單嘅持續 SQL 可以用 BigQuery continuous queries（要 Enterprise 以上 reservation）；要 Kafka 兼容就睇 Managed Service for Apache Kafka。', en: 'Fewer people know Beam than Spark [!conv], which matters for hiring and handover. Simple always-on SQL can use BigQuery continuous queries (Enterprise reservation or above); if Kafka compatibility is required, look at Managed Service for Apache Kafka.' } },
    rNew: { result: { zh: '先問可唔可以用 SQL；唔得先揀 Dataflow 或 serverless Spark', en: 'First ask whether SQL will do; only then choose Dataflow or serverless Spark' },
      why: { zh: '冇歷史包袱，最平最易維護嘅批次轉換係 BigQuery SQL。真係要 code，就睇團隊識 Python Beam 定 PySpark。[!conv]', en: 'With no legacy, the cheapest and most maintainable batch transform is BigQuery SQL. If code is truly needed, go with what the team knows: Python Beam or PySpark. [!conv]' },
      caveat: { zh: '揀工具嘅真正成本係人：一個冇人識嘅框架，三年後就係技術債。', en: 'The real cost of a tool choice is people: a framework nobody knows is technical debt in three years.' } },
    rCluster: { result: { zh: 'Managed Service for Apache Spark：clusters 模式', en: 'Managed Service for Apache Spark: clusters mode' },
      why: { zh: '現有 Spark／Hadoop job 改動最少。收費係 Compute Engine 之上加 $0.010/vCPU 小時管理費。[!fact]', en: 'The least change for existing Spark / Hadoop jobs. Pricing is a $0.010/vCPU-hour fee on top of Compute Engine. [!fact]' },
      caveat: { zh: 'Cluster 開住就計錢，size 錯同忘記熄係最常見嘅浪費。可以嘅話用短命 cluster（一個 job 一個 cluster）。[!conv]', en: 'A running cluster bills whether busy or not; wrong sizing and forgotten clusters are the usual waste. Prefer ephemeral clusters (one per job) where you can. [!conv]' } },
    rServerless: { result: { zh: 'Managed Service for Apache Spark：serverless 模式', en: 'Managed Service for Apache Spark: serverless mode' },
      why: { zh: '交 job，唔使管 cluster；$0.06/DCU 小時（Lightning Engine 嘅 premium $0.089）。[!fact]', en: 'Submit a job with no cluster to manage; $0.06/DCU-hour ($0.089 premium with Lightning Engine). [!fact]' },
      caveat: { zh: '最少計 1 分鐘，預設每個 workload 最少 12 個 DCU：好細、好頻密嘅 job 未必抵。如果個 job 其實只係 SQL，搬去 BigQuery 會簡單好多。', en: 'There is a 1-minute minimum and a default minimum of 12 DCUs per workload, so tiny, frequent jobs may not be economical. If the job is really just SQL, moving it to BigQuery is far simpler.' } },
  },
};

const t7: DecisionTree = {
  id: 'tree-nosql-relational',
  title: { zh: '決策樹 7：Firestore、Bigtable 定關聯式（Cloud SQL／AlloyDB／Spanner）？', en: 'Tree 7: Firestore, Bigtable or relational (Cloud SQL / AlloyDB / Spanner)?' },
  intro: { zh: 'NoSQL 唔係「快啲嘅數據庫」，係放棄某啲功能嚟換另一啲嘢。', en: 'NoSQL is not “a faster database”; it gives up some capabilities to gain others.' },
  root: 'q1',
  nodes: {
    q1: { q: { zh: '你需唔需要 join、多行 transaction 同 constraint？', en: 'Do you need joins, multi-row transactions and constraints?' },
      help: { zh: '錢、存貨、訂單通常需要。用戶設定、感應器讀數、點擊記錄通常唔需要。', en: 'Money, inventory and orders usually do. User settings, sensor readings and click logs usually do not.' },
      options: [
        { label: { zh: '需要', en: 'Yes' }, next: 'q2' },
        { label: { zh: '唔需要：我知道每次用咩 key 去攞', en: 'No: I know the key I will fetch by' }, next: 'q3' },
        { label: { zh: '唔肯定，access pattern 仲未定', en: 'Not sure; access patterns are not settled' }, next: 'rDefault' },
      ] },
    q2: { q: { zh: '一個寫入節點夠唔夠？', en: 'Is one writer node enough?' }, options: [
      { label: { zh: '夠', en: 'Yes' }, next: 'rSingle' },
      { label: { zh: '唔夠，或者要 RPO = 0', en: 'No, or we need zero RPO' }, next: 'rSpanner' },
    ] },
    q3: { q: { zh: '工作負載嘅形狀係點？', en: 'What shape is the workload?' }, options: [
      { label: { zh: 'Mobile／web app 嘅文件數據，用量忽高忽低，團隊細', en: 'Document data for a mobile / web app, spiky load, small team' }, next: 'q4' },
      { label: { zh: 'TB 級以上、持續高吞吐：時序、IoT、ML 特徵、adtech', en: 'Terabytes and up at sustained throughput: time series, IoT, ML features, adtech' }, next: 'rBigtable' },
    ] },
    q4: { q: { zh: '有冇現成嘅 MongoDB app 要搬？', en: 'Is there an existing MongoDB application to move?' }, options: [
      { label: { zh: '冇', en: 'No' }, next: 'rFirestore' },
      { label: { zh: '有', en: 'Yes' }, next: 'rMongo' },
    ] },
    rSingle: { result: { zh: 'Cloud SQL 或 AlloyDB', en: 'Cloud SQL or AlloyDB' },
      why: { zh: '關聯式、完整 ACID、一個 primary。要原裝引擎或 MySQL／SQL Server 揀 Cloud SQL；PostgreSQL 要更多 headroom、HTAP 或向量搜尋揀 AlloyDB。[!fact]', en: 'Relational, full ACID, one primary. Choose Cloud SQL for the stock engine or for MySQL / SQL Server; AlloyDB when PostgreSQL needs more headroom, HTAP or vector search. [!fact]' },
      caveat: { zh: 'AlloyDB 起步價高啲（2 vCPU／16 GiB 一個 node 約 $227/月，HA 雙倍）；細系統用 Cloud SQL 更抵。', en: 'AlloyDB has a higher floor (a 2 vCPU / 16 GiB node is about $227/month, double for HA); small systems are better value on Cloud SQL.' } },
    rSpanner: { result: 'Spanner',
      why: { zh: '關聯式＋橫向擴展寫入＋同步複製。起步唔貴：100 PU Standard regional 約 $66/月。[!fact]', en: 'Relational plus scale-out writes plus synchronous replication. It is not expensive to start: 100 PU Standard regional is about $66/month. [!fact]' },
      caveat: { zh: '唔係原裝 PostgreSQL 或 MySQL：要重新設計 key 同部分 query。貴嘅係 multi-region，唔係 Spanner 本身。', en: 'It is not stock PostgreSQL or MySQL: keys and some queries need redesign. Multi-region is what is expensive, not Spanner as such.' } },
    rFirestore: { result: 'Firestore',
      why: { zh: 'Serverless、按操作收費、有免費額度；client SDK 有實時同步同離線。強一致，多文件 ACID。[!fact]', en: 'Serverless, billed per operation, with a free tier; client SDKs give real-time sync and offline support. Strongly consistent with multi-document ACID. [!fact]' },
      caveat: { zh: '按讀取收費，大範圍掃描會好貴；Standard edition 每條 query 都要有 index 支持，所以 ad hoc 查詢同 join 有限。分析請用 BigQuery。', en: 'Per-read billing makes large scans expensive; in Standard edition every query must be served by an index, so ad hoc queries and joins are limited. Do analytics in BigQuery.' } },
    rMongo: { result: { zh: 'Firestore Enterprise（MongoDB compatibility），但要先測試', en: 'Firestore Enterprise (MongoDB compatibility), after testing' },
      why: { zh: 'Enterprise edition 支援現有 MongoDB driver 同 MQL。[!fact]', en: 'The Enterprise edition accepts existing MongoDB drivers and MQL. [!fact]' },
      caveat: { zh: '佢係 Firestore 引擎上面嘅 MongoDB 兼容 API，唔係 MongoDB：要驗證 driver 同功能覆蓋，收費單位亦唔同。要百分百兼容，MongoDB Atlas on Google Cloud（Marketplace）先係安全選擇。', en: 'It is a MongoDB-compatible API on the Firestore engine, not MongoDB: validate driver and feature coverage, and note the different pricing unit. If full parity is required, MongoDB Atlas on Google Cloud (via Marketplace) is the safe choice.' } },
    rBigtable: { result: 'Bigtable',
      why: { zh: '每個 SSD node 約 17,000 讀或 14,000 寫／秒，延遲低過 5 ms，線性加 node。儲存平過關聯式數據庫（SSD 約 $0.17/GiB 月）。[!fact]', en: 'About 17,000 reads or 14,000 writes per second per SSD node at under 5 ms, scaling linearly with nodes. Storage is cheaper than relational (SSD ≈ $0.17/GiB-month). [!fact]' },
      caveat: { zh: '只有 row key 有 index：schema 設計就等於 row key 設計，設計錯要重寫成張表。少過約 1 TB 而 QPS 一般嘅話，一個 node 約 $475/月嘅底價唔抵，用 Firestore。佢嘅 SQL 只有 SELECT，冇 join。', en: 'Only the row key is indexed: schema design is row-key design, and a wrong key means rewriting the table. Below roughly 1 TB with modest QPS the ~$475/month single-node floor is poor value; use Firestore. Its SQL is SELECT-only with no joins.' } },
    rDefault: { result: { zh: '由關聯式開始（Cloud SQL／AlloyDB）', en: 'Start relational (Cloud SQL / AlloyDB)' },
      why: { zh: 'Access pattern 未定嘅時候，關聯式最寬容：加 index、改 query 都得。NoSQL 要你事先知道點樣讀。[!conv]', en: 'When access patterns are unsettled, relational is the most forgiving: you can add indexes and change queries. NoSQL requires you to know your reads in advance. [!conv]' },
      caveat: { zh: '呢個係經驗法則，唔係定律。如果你肯定會去到 Bigtable 級數嘅量，遲搬嘅代價會好大。', en: 'This is a rule of thumb, not a law. If you are certain to reach Bigtable-class volume, moving late is costly.' } },
  },
};

const quiz: QuizQ[] = [
  { q: { zh: '一間電子錢包公司話：「我哋想用 BigQuery 做交易帳本，咁就唔使分開兩個系統。」你點答？', en: 'A wallet company says: “We want BigQuery as our transaction ledger, so we do not need two systems.” What do you say?' },
    options: [
      { zh: '可以，BigQuery 支援 ACID', en: 'Fine, BigQuery supports ACID' },
      { zh: '唔建議：帳本要毫秒級逐行讀寫，用 Spanner 或 AlloyDB，再用 Datastream 複製去 BigQuery 做分析', en: 'Not advisable: a ledger needs millisecond row-level reads and writes; use Spanner or AlloyDB and replicate to BigQuery with Datastream for analytics' },
      { zh: '可以，只要買 Enterprise Plus edition', en: 'Fine, as long as they buy Enterprise Plus edition' },
      { zh: '用 Bigtable，因為佢最快', en: 'Use Bigtable because it is the fastest' },
    ], answer: 1,
    explain: { zh: 'BigQuery 冇逐行低延遲 OLTP，延遲係秒級，DML 有 quota。Bigtable 只有單行 transaction，做唔到轉帳呢種多行原子操作。兩個系統唔係浪費，係兩種工作負載。', en: 'BigQuery has no row-level low-latency OLTP: latency is in seconds and DML has quotas. Bigtable offers only single-row transactions, so it cannot do a multi-row atomic transfer. Two systems are not waste; they are two workload shapes.' } },
  { q: { zh: '客人喺 Azure Databricks 有三年投資、幾百個 notebook，CDO 想喺呢批數據上面試 Gemini agent。最合理嘅第一步？', en: 'A customer has three years invested in Azure Databricks and hundreds of notebooks. The CDO wants to try Gemini agents on that data. The most sensible first step?' },
    options: [
      { zh: '建議全面遷移去 BigQuery', en: 'Propose a full migration to BigQuery' },
      { zh: '留喺 Databricks，用 borderless Lakehouse federate Unity Catalog，喺 Google 呢邊起新嘅 agent 工作負載，並計清楚跨雲讀取成本', en: 'Stay on Databricks, federate Unity Catalog through borderless Lakehouse, build the new agent workload on the Google side, and cost the cross-cloud reads honestly' },
      { zh: '話 Databricks 唔支援 Gemini', en: 'Say Databricks does not support Gemini' },
      { zh: '等客人合約到期再傾', en: 'Wait until their contract expires' },
    ], answer: 1,
    explain: { zh: 'Azure Databricks 係 Microsoft 第一方服務，遷移冇業務理由。Unity Catalog federation 係 GA（2026-11-02）。要老實講：Azure 嘅定額 interconnect 未驗證，而且 Databricks 本身都賣 Gemini token。', en: 'Azure Databricks is a first-party Microsoft service and there is no business case to migrate. Unity Catalog federation is GA (2026-11-02). Be honest that a flat-rate Azure interconnect is unverified and that Databricks itself resells Gemini tokens.' } },
  { q: { zh: '邊一句最準確形容 AlloyDB 同 Spanner 嘅分別？', en: 'Which statement most accurately separates AlloyDB from Spanner?' },
    options: [
      { zh: 'AlloyDB 係平價版 Spanner', en: 'AlloyDB is a cheaper Spanner' },
      { zh: 'AlloyDB 得一個寫入 primary（讀可以橫向加）；Spanner 連寫入都橫向擴展，而且同步複製', en: 'AlloyDB has one writer primary (reads scale out); Spanner scales writes out too, with synchronous replication' },
      { zh: 'Spanner 冇 SQL', en: 'Spanner has no SQL' },
      { zh: 'AlloyDB 只可以做分析', en: 'AlloyDB is for analytics only' },
    ], answer: 1,
    explain: { zh: '「AlloyDB 可以橫向擴展」只對讀取成立。跨 region secondary 係非同步，RPO 唔係零。Spanner 嘅代價係 schema 重新設計同非原裝 PostgreSQL。', en: '“AlloyDB scales horizontally” is true for reads only. Cross-region secondaries are asynchronous, so RPO is not zero. Spanner’s price is schema redesign and not being stock PostgreSQL.' } },
  { q: { zh: '一間零售商要將 POS 事件實時寫入 BigQuery，唔使做任何轉換。最簡單嘅做法？', en: 'A retailer wants POS events written into BigQuery in real time with no transformation. The simplest approach?' },
    options: [
      { zh: '寫一條 Dataflow pipeline', en: 'Write a Dataflow pipeline' },
      { zh: '開一個 Spark cluster', en: 'Start a Spark cluster' },
      { zh: 'Pub/Sub BigQuery subscription', en: 'A Pub/Sub BigQuery subscription' },
      { zh: '用 Managed Service for Apache Airflow 每分鐘跑一次', en: 'Run Managed Service for Apache Airflow every minute' },
    ], answer: 2,
    explain: { zh: 'BigQuery subscription 直接將訊息寫入表，冇 pipeline code。要落地前轉換先需要 Dataflow。識得講「唔使用呢個產品」係顧問嘅價值。', en: 'A BigQuery subscription writes messages straight to a table with no pipeline code. Dataflow is needed only when you transform before landing. Knowing when not to use a product is where an adviser adds value.' } },
  { q: { zh: '客人話：「我哋要 lakehouse，因為開放格式唔會 lock-in。」但佢哋只用 BigQuery，冇 Spark，亦冇其他雲。你點回應？', en: 'A customer says: “We want a lakehouse because open formats avoid lock-in.” They use only BigQuery, with no Spark and no other cloud. Your response?' },
    options: [
      { zh: '同意，全部轉 Iceberg', en: 'Agree and convert everything to Iceberg' },
      { zh: '指出原生表功能最齊、最少嘢管；Iceberg 嘅價值喺第二個引擎或者合規要求。可以將最需要可攜性嘅數據集放 Iceberg，其他用原生表', en: 'Point out that native tables have the most features and least to manage; Iceberg pays off with a second engine or a compliance rule. Put the datasets that most need portability on Iceberg and keep the rest native' },
      { zh: '話 BigQuery 冇 lock-in', en: 'Say BigQuery has no lock-in' },
      { zh: '建議改用 Databricks', en: 'Recommend Databricks instead' },
    ], answer: 1,
    explain: { zh: 'Lock-in 嘅擔心係真嘅，要正面回應，但開放格式有代價（功能差距、表管理同 metadata 收費）。兩種表可以喺同一個 BigQuery 入面並存，唔係二揀一。', en: 'The lock-in concern is real and deserves a direct answer, but open formats cost something (feature gaps, table-management and metadata charges). Both kinds of table coexist in one BigQuery, so it is not either-or.' } },
  { q: { zh: '一個 IoT 平台每秒寫入 20 萬個感應器讀數，用「裝置 ID＋時間」讀返，唔使 join。數據量 30 TB。揀邊個？', en: 'An IoT platform writes 200,000 sensor readings per second and reads them back by device ID and time, with no joins. Volume is 30 TB. Which product?' },
    options: ['Cloud SQL', 'Firestore', 'Bigtable', 'BigQuery'], answer: 2,
    explain: { zh: '持續高吞吐、按 key 讀寫、TB 級、唔使 join：呢個係 Bigtable 嘅形狀。每 SSD node 約 14,000 寫／秒，所以要十幾個 node 起（20 萬 ÷ 1.4 萬 ≈ 15）[!illus]。Firestore 按操作收費，呢個量會好貴；Cloud SQL 得一個寫入節點。', en: 'Sustained high throughput, key-based access, terabytes, no joins: this is Bigtable’s shape. At about 14,000 writes/s per SSD node, expect fifteen or so nodes (200,000 ÷ 14,000 ≈ 15) [!illus]. Firestore bills per operation and would be costly at this volume; Cloud SQL has one writer.' } },
  { q: { zh: '點解 Google Cloud 有咁多個數據產品，而唔係一個「乜都做」嘅數據庫？', en: 'Why does Google Cloud have so many data products rather than one database that does everything?' },
    options: [
      { zh: '因為收購得多，未整合', en: 'Too many acquisitions, not yet integrated' },
      { zh: '因為唔同工作負載形狀需要相反嘅儲存同擴展設計：行式對列式、單節點對分佈式、批次對串流', en: 'Because different workload shapes need opposite storage and scaling designs: row versus column, single node versus distributed, batch versus streaming' },
      { zh: '為咗賣多啲 SKU', en: 'To sell more SKUs' },
      { zh: '因為 SQL 標準唔統一', en: 'Because the SQL standard is not unified' },
    ], answer: 1,
    explain: { zh: '核心原因係物理取捨。歷史（Bigtable、Spanner、Dremel 各自由 Google 內部系統演變出嚟，Looker 同 Dataform 係收購）解釋咗產品嘅邊界點解喺呢度，但唔係並存嘅根本原因。', en: 'The core reason is physical trade-offs. History (Bigtable, Spanner and Dremel each grew out of Google-internal systems; Looker and Dataform were acquired) explains where the product boundaries fall, but it is not the root reason they coexist.' } },
];

const sources: Source[] = [
  { label: 'BigQuery pricing', url: 'https://cloud.google.com/bigquery/pricing', date: '2026-12-12' },
  { label: 'BigQuery editions', url: 'https://docs.cloud.google.com/bigquery/docs/editions-intro', date: '2026-12-12' },
  { label: 'BigQuery Omni introduction', url: 'https://docs.cloud.google.com/bigquery/docs/omni-introduction', date: '2026-12-12' },
  { label: 'BigQuery federated queries', url: 'https://docs.cloud.google.com/bigquery/docs/federated-queries-intro', date: '2026-12-12' },
  { label: 'BigQuery: export to Spanner (reverse ETL)', url: 'https://docs.cloud.google.com/bigquery/docs/export-to-spanner', date: '2026-12-12' },
  { label: 'BigQuery Migration Service', url: 'https://docs.cloud.google.com/bigquery/docs/migration-intro', date: '2026-12-12' },
  { label: 'Lakehouse for Apache Iceberg (formerly BigLake)', url: 'https://cloud.google.com/products/lakehouse', date: '2026-12-12' },
  { label: 'Lakehouse release notes', url: 'https://docs.cloud.google.com/lakehouse/docs/release-notes', date: '2026-12-12' },
  { label: 'Knowledge Catalog pricing', url: 'https://cloud.google.com/dataplex/pricing', date: '2026-12-12' },
  { label: 'Cloud Storage pricing', url: 'https://cloud.google.com/storage/pricing', date: '2026-12-12' },
  { label: 'Looker pricing', url: 'https://cloud.google.com/looker/pricing', date: '2026-12-12' },
  { label: 'Pub/Sub pricing', url: 'https://cloud.google.com/pubsub/pricing', date: '2026-12-12' },
  { label: 'Dataflow pricing', url: 'https://cloud.google.com/dataflow/pricing', date: '2026-12-12' },
  { label: 'Managed Service for Apache Spark pricing', url: 'https://cloud.google.com/dataproc/pricing', date: '2026-12-12' },
  { label: 'Managed Service for Apache Airflow pricing', url: 'https://cloud.google.com/composer/pricing', date: '2026-12-12' },
  { label: 'Dataform pricing', url: 'https://cloud.google.com/dataform/pricing', date: '2026-12-12' },
  { label: 'Datastream pricing', url: 'https://cloud.google.com/datastream/pricing', date: '2026-12-12' },
  { label: 'Cloud SQL pricing', url: 'https://cloud.google.com/sql/pricing', date: '2026-12-12' },
  { label: 'Cloud SQL editions', url: 'https://docs.cloud.google.com/sql/docs/editions-intro', date: '2026-12-12' },
  { label: 'AlloyDB pricing', url: 'https://cloud.google.com/alloydb/pricing', date: '2026-12-12' },
  { label: 'AlloyDB overview', url: 'https://docs.cloud.google.com/alloydb/docs/overview', date: '2026-12-12' },
  { label: 'Spanner pricing', url: 'https://cloud.google.com/spanner/pricing', date: '2026-12-12' },
  { label: 'Spanner PostgreSQL interface', url: 'https://docs.cloud.google.com/spanner/docs/postgresql-interface', date: '2026-12-12' },
  { label: 'Spanner performance', url: 'https://docs.cloud.google.com/spanner/docs/performance', date: '2026-12-12' },
  { label: 'Bigtable pricing', url: 'https://cloud.google.com/bigtable/pricing', date: '2026-12-12' },
  { label: 'Bigtable performance', url: 'https://docs.cloud.google.com/bigtable/docs/performance', date: '2026-12-12' },
  { label: 'Firestore pricing', url: 'https://cloud.google.com/firestore/pricing', date: '2026-12-12' },
  { label: 'Firestore editions', url: 'https://docs.cloud.google.com/firestore/docs/editions-overview', date: '2026-12-12' },
  { label: 'Databricks pricing', url: 'https://www.databricks.com/product/pricing', date: '2026-12-12' },
  { label: 'Snowflake pricing guide', url: 'https://snowflake.com/pricing/pricing-guide', date: '2026-12-12' },
  { label: 'Etsy: migration to Google Cloud Lakehouse', url: 'https://cloud.google.com/customers/etsy-lakehouse', date: '2026-12-12' },
];

export const chapter: Chapter = {
  id: 'products/map',
  title: { zh: '產品地圖與選型決策樹', en: 'Product map and decision trees' },
  summary: {
    zh: '成個 Google Cloud 數據產品組合放喺一張圖上面，講清楚點解呢啲產品係並存而唔係互相取代，再用七棵決策樹練習選型，包括幾時應該叫客人留喺 Snowflake 或 Databricks。',
    en: 'The whole Google Cloud data portfolio on one map, why these products coexist rather than substitute, and seven decision trees for selection, including when to tell a customer to stay on Snowflake or Databricks.',
  },
  minutes: 30,
  outcomes: [
    { zh: '見到任何一個 Google Cloud 數據產品名，講得出佢喺七階段數據流嘅邊一格、收費單位係咩', en: 'Place any Google Cloud data product on the seven-stage flow and name its pricing unit' },
    { zh: '用工作負載形狀（唔係產品功能表）解釋點解兩個產品並存', en: 'Explain why two products coexist using workload shape rather than a feature list' },
    { zh: '面對「BigQuery 對 X」嘅問題，問得出三條有鑑別力嘅問題先至畀答案', en: 'Meet any “BigQuery versus X” question with three discriminating questions before answering' },
    { zh: '老實講出幾時答案係留喺對手平台再 federate', en: 'Say honestly when the answer is to stay on the competitor and federate' },
  ],
  blocks: [
    { t: 'p', body: {
      zh: '模組 1 教咗概念：[[oltp|OLTP]] 對 [[olap|OLAP]]、數據湖同 lakehouse、pipeline、複製、管治。呢一章將概念對返落產品。你唔使記晒十幾個產品嘅功能；你要記嘅係**四條軸**，任何產品放落去就知佢點解存在。\n\n產品名用現時嘅叫法，第一次出現會寫埋舊名，因為 JD 同面試官會撈亂嚟用。',
      en: 'Module 1 taught the concepts: [[oltp|OLTP]] versus [[olap|OLAP]], lake and lakehouse, pipelines, replication, governance. This chapter maps them to products. You do not need to memorise the features of a dozen products; you need **four axes** that explain why any of them exists.\n\nProducts are called by their current names, with the former name given once, because the job description and interviewers mix them.',
    } },

    { t: 'h', text: { zh: '成個組合，一張圖', en: 'The whole portfolio on one map' }, id: 'ecosystem' },
    { t: 'widget', id: 'products/ecosystem',
      title: { zh: '互動產品地圖：㩒一個產品，或者用上面嘅 chip 過濾', en: 'Interactive product map: click a product, or filter with the chips' },
      caption: { zh: '七個階段由左至右，管治喺最底。試吓㩒「交易／營運」再㩒「分析」：兩批產品幾乎冇重疊，呢個就係今章嘅重點。', en: 'Seven stages left to right, governance underneath. Try “Transactional” and then “Analytical”: the two sets barely overlap, which is the point of this chapter.' } },
    { t: 'callout', kind: 'warn', title: { zh: '2026 年改咗好多名', en: 'Many names changed in 2026' }, body: {
      zh: '- Dataplex Universal Catalog → **Knowledge Catalog**\n- BigLake → **Lakehouse**（BigLake metastore → Lakehouse runtime catalog）\n- Cloud Composer → **Managed Service for Apache Airflow**\n- Dataproc → **Managed Service for Apache Spark**\n- Looker Studio → **Data Studio**\n- Vertex AI → Gemini Enterprise Agent Platform（**Gemini platform**）\n\n改嘅只係品牌：API、`gcloud` 指令、IAM role 同帳單 SKU 仍然寫住舊名（例如 `gcloud dataplex`、`gcloud biglake`）。[!fact]',
      en: '- Dataplex Universal Catalog → **Knowledge Catalog**\n- BigLake → **Lakehouse** (BigLake metastore → Lakehouse runtime catalog)\n- Cloud Composer → **Managed Service for Apache Airflow**\n- Dataproc → **Managed Service for Apache Spark**\n- Looker Studio → **Data Studio**\n- Vertex AI → Gemini Enterprise Agent Platform (**Gemini platform**)\n\nOnly the brand changed: APIs, `gcloud` commands, IAM roles and billing SKUs still carry the old words (for example `gcloud dataplex`, `gcloud biglake`). [!fact]',
    } },

    { t: 'h', text: { zh: '點解係並存，唔係取代', en: 'Why they coexist rather than substitute' }, id: 'coexist' },
    { t: 'callout', kind: 'bridge', title: { zh: '由你熟悉嘅嘢開始', en: 'Start from what you know' }, body: {
      zh: '你起 LLM app 嗰陣唔會用同一樣嘢做晒所有事：Postgres 存用戶同帳單，vector store 做檢索，Redis 做 rate limit，object storage 放檔案。冇人會問「點解唔用 Postgres 做晒」，因為每樣嘢嘅讀寫模式唔同。企業數據平台係同一個道理，只係規模大啲、產品名多啲。',
      en: 'When you build an LLM app you do not use one thing for everything: Postgres holds users and billing, a vector store does retrieval, Redis does rate limiting, object storage holds files. Nobody asks “why not do it all in Postgres”, because each has a different read and write pattern. An enterprise data platform follows the same logic at larger scale, with more product names.',
    } },
    { t: 'cards', cols: 2, items: [
      { title: { zh: '軸 1：交易 對 分析', en: 'Axis 1: transactional versus analytical' }, kind: 'source', tag: 'OLTP / OLAP',
        body: { zh: '交易系統每次掂幾行、要毫秒回應，所以用行式儲存。分析每次掃幾十億行但只睇幾個欄，所以用列式儲存。兩種儲存佈局係相反嘅，一個引擎好難兩樣都做到最好。\n\n**Cloud SQL、AlloyDB、Spanner 對 BigQuery。**', en: 'Transactional systems touch a few rows per request in milliseconds, so they store by row. Analytics scans billions of rows but only a few columns, so it stores by column. The two layouts are opposites, and one engine rarely excels at both.\n\n**Cloud SQL, AlloyDB, Spanner versus BigQuery.**' } },
      { title: { zh: '軸 2：關聯式 對 key-value／文件', en: 'Axis 2: relational versus key-value / document' }, kind: 'store', tag: 'data model',
        body: { zh: '關聯式畀你 join、多行 transaction 同 constraint，代價係擴展難啲。Key-value 同文件模型放棄 join，換嚟簡單嘅擴展同可預測嘅延遲，前提係你事先知道點樣讀。\n\n**Spanner／AlloyDB 對 Bigtable／Firestore。**', en: 'Relational gives you joins, multi-row transactions and constraints, at the cost of harder scaling. Key-value and document models give up joins for simple scaling and predictable latency, provided you know your reads in advance.\n\n**Spanner / AlloyDB versus Bigtable / Firestore.**' } },
      { title: { zh: '軸 3：向上擴展 對 橫向擴展', en: 'Axis 3: scale-up versus scale-out' }, kind: 'transform', tag: 'scaling',
        body: { zh: '一部大機（scale-up）簡單、兼容性好，但有天花板。分佈式（scale-out）冇天花板，但要付出協調成本同重新設計 schema。大部分系統其實一部機夠用。\n\n**Cloud SQL／AlloyDB（一個寫入節點）對 Spanner／Bigtable。**', en: 'One big machine (scale-up) is simple and compatible but has a ceiling. Distributed (scale-out) has no ceiling but costs coordination and schema redesign. Most systems in fact fit on one machine.\n\n**Cloud SQL / AlloyDB (one writer) versus Spanner / Bigtable.**' } },
      { title: { zh: '軸 4：批次 對 串流', en: 'Axis 4: batch versus streaming' }, kind: 'ingest', tag: 'latency',
        body: { zh: '批次係「每晚計一次」，平、簡單、易重跑。串流係「事件一到就處理」，新鮮但要處理亂序、遲到同重複。只有當業務真係要幾秒內反應（詐騙、庫存）先值得付串流嘅複雜度。\n\n**Dataform／Managed Spark 對 Pub/Sub／Dataflow／Datastream。**', en: 'Batch is “compute once a night”: cheap, simple, easy to re-run. Streaming is “process each event as it arrives”: fresh, but it must cope with out-of-order, late and duplicate events. The complexity is worth paying only when the business must react in seconds (fraud, stock).\n\n**Dataform / Managed Spark versus Pub/Sub / Dataflow / Datastream.**' } },
    ] },
    { t: 'flow', d: coexistFlow },
    { t: 'h', text: { zh: '產品邊界嘅由來：內部系統、收購、開源', en: 'Where the boundaries came from: internal systems, acquisitions, open source' }, id: 'lineage' },
    { t: 'p', body: {
      zh: '四條軸解釋咗點解要有唔同嘅引擎。歷史就解釋咗產品嘅邊界點解啱啱喺呢度。大致分三個來源：',
      en: 'The four axes explain why different engines are needed. History explains why the product boundaries fall exactly where they do. There are roughly three origins:',
    } },
    { t: 'cards', cols: 3, items: [
      { title: { zh: 'Google 內部系統變成產品', en: 'Google-internal systems turned into products' }, tag: { zh: '自家研發', en: 'home-grown' },
        body: { zh: '**BigQuery** 係 Dremel 查詢引擎加 Colossus 儲存嘅對外版本 [!fact]。**Bigtable**（2006 年論文）同 **Spanner**（2012 年論文）係 Google 自己用嘅數據庫，Gmail 而家行喺 Spanner。**Dataflow** 源自 Google 內部嘅批次同串流系統，模型後來開源做 Apache Beam。[!assume]', en: '**BigQuery** is the external form of the Dremel query engine on Colossus storage [!fact]. **Bigtable** (2006 paper) and **Spanner** (2012 paper) are databases Google runs itself; Gmail now runs on Spanner. **Dataflow** descends from Google-internal batch and stream systems whose model was later open-sourced as Apache Beam. [!assume]' } },
      { title: { zh: '收購返嚟', en: 'Acquired' }, tag: { zh: '收購', en: 'M&A' },
        body: { zh: '**Looker**（BI 同 LookML）、**Dataform**（SQL 轉換）、**Firestore** 嘅前身 Firebase 都係收購返嚟。呢個解釋咗點解 Looker 有自己嘅定價模式同合約方式，同 BigQuery 嘅用量收費唔同。[!assume]', en: '**Looker** (BI and LookML), **Dataform** (SQL transformation) and Firebase, the ancestor of **Firestore**, were acquisitions. That explains why Looker has its own pricing and contract model, unlike BigQuery’s consumption billing. [!assume]' } },
      { title: { zh: '代管開源', en: 'Managed open source' }, tag: { zh: '開源', en: 'open source' },
        body: { zh: '**Cloud SQL**（MySQL、PostgreSQL）、**Managed Service for Apache Spark**、**Managed Service for Apache Airflow**、**Lakehouse**（Apache Iceberg）都係開源項目嘅代管版本；**AlloyDB** 係 PostgreSQL 兼容但儲存層重寫。客人揀佢哋通常係因為已經有 code 同技能，唔係因為 Google 嘅版本獨特。[!conv]', en: '**Cloud SQL** (MySQL, PostgreSQL), **Managed Service for Apache Spark**, **Managed Service for Apache Airflow** and **Lakehouse** (Apache Iceberg) are managed forms of open-source projects; **AlloyDB** is PostgreSQL-compatible with a rewritten storage layer. Customers choose them because they already have code and skills, not because Google’s version is unique. [!conv]' } },
    ] },
    { t: 'callout', kind: 'key', title: { zh: '重疊係真嘅，要識講', en: 'The overlaps are real; be able to name them' }, body: {
      zh: '產品之間有真正嘅重疊，唔好扮冇：\n- 串流：Dataflow、BigQuery continuous queries、Managed Spark 都做到部分工作\n- 轉換：Dataform、BigQuery pipelines（背後就係 Dataform）、Dataflow、Spark\n- 營運分析：AlloyDB columnar engine、Spanner columnar engine 同 BigQuery\n- 向量搜尋：BigQuery、AlloyDB、Spanner、Cloud SQL（pgvector）都有\n\n判斷方法唔係「邊個功能多」，而係「數據本來喺邊度、團隊識咩」。',
      en: 'There are real overlaps between products; do not pretend otherwise:\n- Streaming: Dataflow, BigQuery continuous queries and Managed Spark can each do part of the job\n- Transformation: Dataform, BigQuery pipelines (which are Dataform underneath), Dataflow, Spark\n- Operational analytics: the AlloyDB columnar engine, the Spanner columnar engine and BigQuery\n- Vector search: BigQuery, AlloyDB, Spanner and Cloud SQL (pgvector) all have it\n\nThe test is not “which has more features” but “where does the data already live and what does the team know”.',
    } },

    { t: 'h', text: { zh: '對照表：一個產品一行', en: 'Reference table: one line per product' }, id: 'matrix' },
    { t: 'matrix', m: matrix },
    { t: 'say', audience: { zh: '面試官問：「點解 Google 有咁多數據產品？」', en: 'Interviewer: “Why does Google have so many data products?”' },
      en: 'Because the workloads pull in opposite directions. A ledger wants row storage and millisecond writes; analytics wants columnar storage and massive scans; a feature store wants key lookups at huge throughput. I place any product on four axes: transactional or analytical, relational or key-value, scale-up or scale-out, batch or streaming. Once you do that, most of these products stop competing with each other and start looking like stages of one flow.',
      zh: '因為工作負載嘅要求係相反嘅。帳本要行式儲存同毫秒寫入；分析要列式儲存同大規模掃描；feature store 要高吞吐嘅 key 查詢。我會用四條軸去放每個產品：交易定分析、關聯式定 key-value、向上定橫向擴展、批次定串流。放好之後，大部分產品唔再係互相競爭，而係同一條數據流嘅唔同階段。' },

    { t: 'h', text: { zh: '七棵選型決策樹', en: 'Seven selection trees' }, id: 'trees' },
    { t: 'p', body: {
      zh: '每棵樹嘅結果都有「點解」同一個老實嘅「但係」。面試嗰陣重點唔係背結論，而係你問嘅問題：好嘅顧問係靠問題贏信任。',
      en: 'Each result carries a “why” and an honest “but”. In an interview the point is not the conclusion but the questions you ask: good advisers win trust with questions.',
    } },
    { t: 'tree', tree: t1 },
    { t: 'tree', tree: t2 },
    { t: 'callout', kind: 'conv', title: { zh: '樹 3 同樹 4 之前：五樣「現有架構」嘅嘢', en: 'Before trees 3 and 4: five things “existing estate” means' }, body: {
      zh: '「視乎客人現有架構」唔係敷衍，係指五樣具體嘅嘢 [!conv]：\n1. **Egress**：數據搬離一個雲要畀錢\n2. **Iceberg 互通**：另一個引擎可唔可以原地讀到啲表\n3. **身份**：Entra ID、Google identity 定 AWS IAM\n4. **Commit**：未用完嘅 EA／EDP／CUD 對買家嚟講係「免費」嘅錢\n5. **技能**：T-SQL／Power BI、Spark 定 BigQuery SQL\n\n喺實際交易入面，呢五樣通常比產品功能更能決定結果。',
      en: '“It depends on the existing estate” is not evasion; it means five concrete things [!conv]:\n1. **Egress**: moving data out of a cloud costs money\n2. **Iceberg interoperability**: can the other engine read the tables in place?\n3. **Identity**: Entra ID, Google identity or AWS IAM\n4. **Commitments**: unspent EA / EDP / CUD money is “free” to the buyer\n5. **Skills**: T-SQL and Power BI, Spark, or BigQuery SQL\n\nIn real deals these five usually decide the outcome more than product features do.',
    } },
    { t: 'tree', tree: t3 },
    { t: 'tree', tree: t4 },
    { t: 'tree', tree: t5 },
    { t: 'tree', tree: t6 },
    { t: 'tree', tree: t7 },
    { t: 'say', audience: { zh: '客人 CTO 問：「我哋用緊 Snowflake，你係咪想我哋搬？」', en: 'Customer CTO: “We are on Snowflake. Are you here to make us migrate?”' },
      en: 'No. If Snowflake is working for you, a migration with no business trigger is just cost. What I would look at is the work you have not started yet: if you want agents on that data, your Iceberg tables can be read in place from BigQuery through catalog federation, so the new workload lands on Google without touching what your analysts use today. I would want to cost the cross-cloud reads with you before promising anything.',
      zh: '唔係。如果 Snowflake 用得好地地，冇業務觸發點嘅遷移只係成本。我會睇你哋未開始嘅工作：如果想喺呢批數據上面做 agent，你哋嘅 Iceberg 表可以經 catalog federation 由 BigQuery 原地讀，新工作負載落喺 Google，而分析師今日用緊嘅嘢完全唔使郁。承諾任何嘢之前，我想同你哋一齊計清楚跨雲讀取嘅成本。' },

    { t: 'quiz', id: 'quiz:products/map', title: { zh: '小測：選型判斷', en: 'Check: selection judgement' }, questions: quiz },
    { t: 'sources', items: sources },
  ],
};
