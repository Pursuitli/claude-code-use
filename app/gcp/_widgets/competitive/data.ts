/* Data for the competitive widgets. Names follow docs/gcp-research/R4-competitors.md §8
   (checked 2026-12-12), with the Google column cross-checked against R1–R3.
   `mem: true` = the name comes from the researcher's memory and was not re-checked
   on a live vendor page that day; the UI marks those cells. */

export type Bi = { zh: string; en: string };
export type VendorId = 'gcp' | 'aws' | 'azure' | 'dbx' | 'snow' | 'openai' | 'anthropic';
export type LayerTag = 'data' | 'ai' | 'gov';

export const VENDORS: { id: VendorId; name: string; short: string; kind: 'hyper' | 'indep' | 'lab' }[] = [
  { id: 'gcp', name: 'Google Cloud', short: 'Google', kind: 'hyper' },
  { id: 'aws', name: 'AWS', short: 'AWS', kind: 'hyper' },
  { id: 'azure', name: 'Microsoft', short: 'Microsoft', kind: 'hyper' },
  { id: 'dbx', name: 'Databricks', short: 'Databricks', kind: 'indep' },
  { id: 'snow', name: 'Snowflake', short: 'Snowflake', kind: 'indep' },
  { id: 'openai', name: 'OpenAI', short: 'OpenAI', kind: 'lab' },
  { id: 'anthropic', name: 'Anthropic', short: 'Anthropic', kind: 'lab' },
];
export const VENDOR_NAME: Record<VendorId, string> = Object.fromEntries(VENDORS.map((v) => [v.id, v.name])) as Record<VendorId, string>;

export interface EqCell { name: string; note: Bi; mem?: boolean }
export interface EqRow { id: string; layer: LayerTag; cap: Bi; what: Bi; cells: Partial<Record<VendorId, EqCell>> }

export const EQ_ROWS: EqRow[] = [
  {
    id: 'dw', layer: 'data', cap: { zh: 'Data warehouse', en: 'Data warehouse' },
    what: { zh: '專門做分析 query （掃好多行、計總數）嘅 SQL engine。', en: 'The SQL engine built for analytical queries: scan many rows, aggregate.' },
    cells: {
      gcp: { name: 'BigQuery', note: { zh: 'Serverless，無 cluster 要管。pricing：on-demand $6.25/TiB bytes scanned，或者 slot $0.04–0.10/slot-hour。', en: 'Serverless, no clusters to manage. Meter: on-demand $6.25 per TiB scanned, or slots at $0.04–0.10 per slot-hour.' } },
      aws: { name: 'Redshift (Serverless, RA3)', note: { zh: 'Serverless $0.375/RPU-hour，最少 4 RPU（約 $1.50/hour）。data 已經喺 S3 嘅客人嘅預設選擇。', en: 'Serverless $0.375 per RPU-hour with a 4-RPU minimum (about $1.50/hour). The default when the data is already in S3.' } },
      azure: { name: 'Fabric Data Warehouse', note: { zh: '用 Fabric capacity unit（F SKU）一個池 pricing。Synapse 未退役，但 Microsoft 推客人搬去 Fabric。', en: 'Paid from the shared Fabric capacity pool (F SKUs). Synapse is not retired, but Microsoft positions Fabric as the path forward.' } },
      dbx: { name: 'Databricks SQL; Lakehouse//RT (beta)', note: { zh: 'SQL 由 $0.22/DBU 起，classic 模式另計 cloud VM。Warehouse 產品 run-rate 超過 $1.5B（2026 年 Q2，自行公佈）。', en: 'SQL from $0.22 per DBU, plus the cloud VM bill on classic compute. Warehouse product above a $1.5B run-rate (Q2 2026, self-reported).' } },
      snow: { name: 'Snowflake warehouses (Gen2)', note: { zh: 'Credit pricing：AWS US East 每 credit $2/$3/$4（Standard/Enterprise/Business Critical），XS = 1 credit/hour。Warehouse 開住就計錢。', en: 'Credits: $2/$3/$4 per credit on AWS US East (Standard/Enterprise/Business Critical); XS = 1 credit/hour. You pay while the warehouse is up.' } },
    },
  },
  {
    id: 'lake', layer: 'data', cap: { zh: 'Lakehouse 表 format 同 catalog', en: 'Lakehouse table format / catalog' },
    what: { zh: '將 object storage 入面嘅 file 當成有 transaction 嘅表，等多個 engine 都讀到同一份 data。', en: 'Turns files in object storage into transactional tables that several engines can read in place.' },
    cells: {
      gcp: { name: 'Lakehouse for Apache Iceberg (ex-BigLake); Lakehouse runtime catalog', note: { zh: 'Managed Iceberg tables GA（2026-04）；Iceberg V2 GA、V3 preview。Catalog federation 可以 zero-copy 讀 Unity Catalog、AWS Glue、Snowflake Horizon（GA 2026-11-02）。', en: 'Managed Iceberg tables GA (Apr 2026); Iceberg V2 GA, V3 preview. Catalog federation reads Unity Catalog, AWS Glue and Snowflake Horizon with zero copy (GA 2 Nov 2026).' } },
      aws: { name: 'S3 Tables (Iceberg); Glue Data Catalog; SageMaker Lakehouse', note: { zh: 'S3 Tables storage $0.0265/GB-month，另加 compaction $0.005/GB。AWS 用嚟拉近同 BigQuery 易用度差距嘅主要武器。', en: 'S3 Tables storage $0.0265 per GB-month plus compaction at $0.005 per GB processed. AWS’s main move to close the ease-of-use gap.' } },
      azure: { name: 'OneLake (Delta)', note: { zh: '成個 tenant 一個 lake，全部用 Delta/Parquet。透過 shortcut 讀 Iceberg 同其他雲嘅 data 係憑記憶，未重新核實。', en: 'One tenant-wide lake in Delta/Parquet. Reading Iceberg and other clouds through shortcuts is from memory, not re-checked.' }, mem: true },
      dbx: { name: 'Delta Lake + managed Iceberg v3; Unity Catalog', note: { zh: 'Data 永遠放喺客人自己個 bucket。Managed Iceberg v3 GA；Unity Catalog 2024 年 open source。open format 係佢最強嘅賣點。', en: 'Data always sits in the customer’s own bucket. Managed Iceberg v3 is GA; Unity Catalog was open-sourced in 2024. Openness is its strongest card.' } },
      snow: { name: 'Iceberg tables (v3); Horizon Catalog', note: { zh: 'Iceberg v3 GA（2026-05）。原生 storage 向來係專有 format；Iceberg 同 Polaris 係佢對 lock-in 批評嘅回應。', en: 'Iceberg v3 GA (May 2026). Native storage has always been proprietary; Iceberg and Polaris are its answer to lock-in criticism.' } },
    },
  },
  {
    id: 'obj', layer: 'data', cap: { zh: 'Object storage', en: 'Object storage' },
    what: { zh: '平、無限大嘅 file 倉。data 喺邊個雲嘅 object storage，就係「data 引力」嘅所在。', en: 'Cheap, effectively unlimited file storage. Whichever cloud holds the objects holds the data gravity.' },
    cells: {
      gcp: { name: 'Cloud Storage', note: { zh: 'Standard 約 $0.020/GiB-month。Lakehouse/Iceberg 表嘅底層。', en: 'Standard about $0.020 per GiB-month. The layer under Lakehouse/Iceberg tables.' } },
      aws: { name: 'S3', note: { zh: '全行最多企業 data 嘅地方。呢個先係 AWS 喺 data 上面最大嘅優勢，唔係 Redshift。', en: 'Where more enterprise data lives than anywhere else. This, not Redshift, is AWS’s real data advantage.' } },
      azure: { name: 'ADLS Gen2 / OneLake', note: { zh: 'OneLake 係 Fabric 嘅 SaaS 層，底下係 Azure storage。ADLS Gen2 呢個名係憑記憶。', en: 'OneLake is Fabric’s SaaS layer over Azure storage. The ADLS Gen2 name is from memory.' }, mem: true },
      dbx: { name: '客人自己嘅 S3 / ADLS / GCS', note: { zh: '唔擁有 storage：data 留喺客人個 cloud account，所以離場成本低過專有 warehouse。', en: 'Owns no storage: data stays in the customer’s cloud account, so exit cost is lower than with a proprietary warehouse.' } },
      snow: { name: 'Snowflake-managed storage', note: { zh: '$23/TB-month（US East）、$25（Singapore）。Iceberg 表可以放喺客人自己個 bucket。', en: '$23 per TB-month (US East), $25 (Singapore). Iceberg tables can live in the customer’s own bucket.' } },
    },
  },
  {
    id: 'ingest', layer: 'data', cap: { zh: 'Streaming 接收', en: 'Stream ingestion' },
    what: { zh: '接住源源不絕嘅 event（deal、點擊、sensor），等 downstream 慢慢處理。', en: 'Catches a continuous flow of events (transactions, clicks, sensors) for downstream processing.' },
    cells: {
      gcp: { name: 'Pub/Sub; Managed Service for Apache Kafka', note: { zh: 'Pub/Sub $40/TiB，全球服務、無 partition 要管。可以直接由 Kinesis / MSK 匯入（import topic $50–80/TiB）。', en: 'Pub/Sub $40 per TiB, global, no partitions to manage. Import topics pull straight from Kinesis or MSK ($50–80 per TiB).' } },
      aws: { name: 'Kinesis Data Streams; MSK', note: { zh: '產品名憑記憶。成熟、user 多；同 app 喺同一個雲，無 egress。', en: 'Names from memory. Mature and widely used; sits in the same cloud as the application, so no egress.' }, mem: true },
      azure: { name: 'Event Hubs; Fabric Eventstream', note: { zh: '產品名憑記憶。Eventstream 係 Fabric Real-Time Intelligence 嘅入口。', en: 'Names from memory. Eventstream is the front door of Fabric Real-Time Intelligence.' }, mem: true },
      dbx: { name: 'ZeroBus Ingest; Lakeflow Connect', note: { zh: 'Lakeflow Connect 有 100+ connector。直接寫入 lakehouse，唔使另外管 message bus。', en: 'Lakeflow Connect has 100+ connectors. Writes straight into the lakehouse without a separate message bus.' } },
      snow: { name: 'Openflow; Snowpipe Streaming; Datastream (preview)', note: { zh: 'Openflow GA。Snowpipe Streaming 呢個名憑記憶。重 streaming 嘅 workload 唔係 Snowflake 強項。', en: 'Openflow is GA. The Snowpipe Streaming name is from memory. Heavy streaming is not where Snowflake is strongest.' }, mem: true },
    },
  },
  {
    id: 'stream', layer: 'data', cap: { zh: 'Stream processing', en: 'Stream processing' },
    what: { zh: 'Data 仲流緊嘅時候就計（例如每 10 秒一個 window 嘅 deal 總額）。', en: 'Computes on data while it is still moving (for example a 10-second window of transaction totals).' },
    cells: {
      gcp: { name: 'Dataflow; BigQuery continuous queries', note: { zh: 'Dataflow = managed Apache Beam，streaming $0.069/vCPU-hour。Continuous queries 要 Enterprise 或以上 edition 嘅 reservation。', en: 'Dataflow is managed Apache Beam, streaming at $0.069 per vCPU-hour. Continuous queries need an Enterprise-or-higher reservation.' } },
      aws: { name: 'Managed Service for Apache Flink', note: { zh: '產品名憑記憶。Flink 係 open source 標準，但要自己砌 Kinesis/MSK、Flink、sink 三件嘢。', en: 'Name from memory. Flink is the open-source standard, but you assemble Kinesis/MSK, Flink and the sink yourself.' }, mem: true },
      azure: { name: 'Fabric Real-Time Intelligence; Stream Analytics', note: { zh: '產品名憑記憶。用 Fabric capacity 計。', en: 'Names from memory. Paid from Fabric capacity.' }, mem: true },
      dbx: { name: 'Spark Declarative Pipelines (real-time mode)', note: { zh: 'Spark Structured Streaming 血統，data engineer 好熟。Lakeflow Pipelines 由 $0.15/DBU 起（Data Engineering）。', en: 'Spark Structured Streaming lineage that data engineers know well. Data Engineering from $0.15 per DBU.' } },
      snow: { name: 'Dynamic Tables', note: { zh: '產品名憑記憶。宣告式 incremental 更新，係「近 real-time」，唔係毫秒級 streaming。', en: 'Name from memory. Declarative incremental refresh: near-real-time, not millisecond streaming.' }, mem: true },
    },
  },
  {
    id: 'spark', layer: 'data', cap: { zh: 'Spark', en: 'Spark' },
    what: { zh: '最普及嘅分散式 data 處理 engine，data engineer 同 ML team 嘅共同語言。', en: 'The most widely used distributed processing engine; the shared language of data engineers and ML teams.' },
    cells: {
      gcp: { name: 'Managed Service for Apache Spark (ex-Dataproc)', note: { zh: 'Serverless $0.06/DCU-hour；Lightning Engine（Google 聲稱快 4.9x）$0.089。Cluster 模式另加 $0.010/vCPU-hour 管理費。', en: 'Serverless $0.06 per DCU-hour; Lightning Engine (Google claims up to 4.9x) $0.089. Cluster mode adds a $0.010 per vCPU-hour fee.' } },
      aws: { name: 'EMR; Glue', note: { zh: '兩個重疊嘅 Spark 服務。AWS 分析產品線碎片化嘅典型例子。', en: 'Two overlapping Spark services: a typical example of AWS’s fragmented analytics line-up.' } },
      azure: { name: 'Fabric Spark; Azure Databricks', note: { zh: 'Azure Databricks 係 Microsoft first-party 服務，喺 Azure 價目表上面賣。Google 無呢個結構優勢。', en: 'Azure Databricks is a first-party Microsoft service on the Azure price list. Google has no equivalent structural advantage.' } },
      dbx: { name: 'Native (Photon)', note: { zh: 'Spark 原生 platform。Photon（C++ vector 化 engine）加速 SQL。呢行嘅標竿。', en: 'The Spark-native platform. Photon, a C++ vectorised engine, accelerates SQL. The benchmark in this row.' } },
      snow: { name: 'Snowpark; Snowpark Connect for Spark', note: { zh: '產品名憑記憶。喺 warehouse 入面行 Python/Java，但重 Spark/ML 團隊通常唔揀佢。', en: 'Names from memory. Runs Python/Java inside the warehouse, but heavy Spark/ML teams rarely choose it.' }, mem: true },
    },
  },
  {
    id: 'orch', layer: 'data', cap: { zh: 'Orchestration', en: 'Orchestration' },
    what: { zh: '排好每日幾百個 job 嘅先後次序、retry 同通知。', en: 'Sequences hundreds of daily jobs, with retries and alerts.' },
    cells: {
      gcp: { name: 'Managed Service for Apache Airflow (ex-Cloud Composer)', note: { zh: 'Gen 3 $0.06/DCU-hour；Airflow 3 GA。跨系統 DAG 先用；純 BigQuery SQL 鏈用 pipelines/Dataform。', en: 'Gen 3 at $0.06 per DCU-hour; Airflow 3 is GA. Use for cross-system DAGs; BigQuery-only SQL chains use pipelines/Dataform.' } },
      aws: { name: 'MWAA; Step Functions', note: { zh: '產品名憑記憶。MWAA = managed Airflow。', en: 'Names from memory. MWAA is managed Airflow.' }, mem: true },
      azure: { name: 'Fabric Data Factory', note: { zh: '同 Fabric 其他 engine 共用 capacity。', en: 'Shares the capacity pool with the other Fabric engines.' } },
      dbx: { name: 'Lakeflow Jobs', note: { zh: '前稱 Workflows。Data Engineering 由 $0.15/DBU 起。', en: 'Formerly Workflows. Data Engineering from $0.15 per DBU.' } },
      snow: { name: 'Tasks; Openflow', note: { zh: 'Tasks 呢個名憑記憶。Snowflake 內部 scheduling 夠用；跨系統通常要外加 Airflow/dbt。', en: 'The Tasks name is from memory. Enough inside Snowflake; cross-system work usually adds Airflow or dbt.' }, mem: true },
    },
  },
  {
    id: 'xform', layer: 'data', cap: { zh: 'Transformation （ELT）', en: 'Transformation (ELT)' },
    what: { zh: 'Data 入咗倉之後，用 SQL 一層層清洗、合併成可以用嘅表。', en: 'Once data has landed, SQL cleans and joins it layer by layer into usable tables.' },
    cells: {
      gcp: { name: 'Dataform; BigQuery pipelines', note: { zh: 'Dataform 免費，只計 BigQuery compute。', en: 'Dataform is free; you pay only BigQuery compute.' } },
      aws: { name: 'Glue; dbt on Redshift', note: { zh: 'dbt on Redshift 憑記憶。', en: 'dbt on Redshift is from memory.' }, mem: true },
      azure: { name: 'Dataflow Gen2; dbt', note: { zh: '產品名憑記憶。留意 Microsoft 嘅「Dataflow」同 Google 嘅 Dataflow 完全唔同嘢。', en: 'Names from memory. Note that Microsoft’s “Dataflow” is unrelated to Google’s Dataflow.' }, mem: true },
      dbx: { name: 'Lakeflow Pipelines', note: { zh: '前稱 Delta Live Tables。', en: 'Formerly Delta Live Tables.' } },
      snow: { name: 'Dynamic Tables; dbt Projects on Snowflake', note: { zh: '產品名憑記憶。dbt 社群同 Snowflake 關係最深。', en: 'Names from memory. The dbt community is closest to Snowflake.' }, mem: true },
    },
  },
  {
    id: 'cdc', layer: 'data', cap: { zh: 'CDC（變更 data 擷取）', en: 'CDC (change data capture)' },
    what: { zh: '讀 deal database 嘅 log，將每個 insert/update/delete 近 real-time 抄去analytics platform。', en: 'Reads the transactional database’s log and copies every insert/update/delete to the analytics platform in near real time.' },
    cells: {
      gcp: { name: 'Datastream', note: { zh: 'Serverless；CDC $2.00/GiB（頭 2,500 GiB）。來源包括 Oracle、MySQL、PostgreSQL、SQL Server、MongoDB、Salesforce。', en: 'Serverless; CDC $2.00 per GiB for the first 2,500 GiB. Sources include Oracle, MySQL, PostgreSQL, SQL Server, MongoDB, Salesforce.' } },
      aws: { name: 'DMS; zero-ETL integrations', note: { zh: '產品名憑記憶。Aurora PostgreSQL → S3 Tables zero-ETL 仲係 preview。', en: 'Names from memory. Aurora PostgreSQL to S3 Tables zero-ETL is still in preview.' }, mem: true },
      azure: { name: 'Fabric Mirroring', note: { zh: '產品名憑記憶。', en: 'Name from memory.' }, mem: true },
      dbx: { name: 'Lakeflow Connect', note: { zh: '100+ connector，包括 database CDC。', en: '100+ connectors, including database CDC.' } },
      snow: { name: 'Openflow', note: { zh: 'GA。Snowflake 近年先補齊原生 ingestion。', en: 'GA. Snowflake only recently filled in native ingestion.' } },
    },
  },
  {
    id: 'bi', layer: 'data', cap: { zh: 'BI / semantic layer', en: 'BI / semantic layer' },
    what: { zh: 'Dashboard 工具，加一層「收入」「活躍客戶」呢類 metric 嘅統一定義。', en: 'Dashboards plus one governed definition of metrics such as “revenue” or “active customer”.' },
    cells: {
      gcp: { name: 'Looker (LookML); Data Studio (ex-Looker Studio)', note: { zh: 'Looker platform 價要問 sales；Data Studio 免費。市場佔有率遠低過 Power BI，呢個係真弱點。', en: 'Looker platform price is “call sales”; Data Studio is free. Installed base is far smaller than Power BI’s, a genuine weakness.' } },
      aws: { name: 'Quick (QuickSight 血統)', note: { zh: '$20（Professional）或 $40（Enterprise）每 user 每月，另加每 account $250。', en: '$20 (Professional) or $40 (Enterprise) per user per month, plus a $250 per-account fee.' } },
      azure: { name: 'Power BI (Direct Lake)', note: { zh: '呢行嘅霸主。F64 以上 capacity，睇 report 嘅人唔使再買 Pro licence。Power BI 係拉 Fabric 入門嘅引力。', en: 'The dominant product in this row. From F64, report viewers need no Pro licence. Power BI is the gravity that pulls Fabric in.' } },
      dbx: { name: 'AI/BI Dashboards; Unity Catalog Metrics', note: { zh: 'Dashboards 名憑記憶；Metrics 仲係 preview。BI 傳統比 Snowflake 同 BigQuery 淺。', en: 'Dashboards name from memory; Metrics is in preview. BI heritage is younger than Snowflake’s or BigQuery’s.' }, mem: true },
      snow: { name: 'Semantic Views; partner BI', note: { zh: 'Semantic Views 憑記憶。無自己嘅主力 BI 工具，靠 Power BI、Tableau 等 partner。', en: 'Semantic Views is from memory. No flagship BI tool of its own; relies on partners such as Power BI and Tableau.' }, mem: true },
    },
  },
  {
    id: 'gov', layer: 'gov', cap: { zh: '治理 catalog', en: 'Governance catalog' },
    what: { zh: '記低有咩 data、邊個擁有、邊個睇得、由邊度嚟（lineage）。', en: 'Records what data exists, who owns it, who may see it and where it came from (lineage).' },
    cells: {
      gcp: { name: 'Knowledge Catalog (ex-Dataplex Universal Catalog)', note: { zh: '2026-04 改名。定位由「data catalog」變成俾 agent 用嘅 context graph；可以讀 Databricks、dbt、LookML、SAP 嘅 metric 定義。', en: 'Renamed April 2026. Repositioned from data catalog to a context graph for agents; reads metric definitions from Databricks, dbt, LookML and SAP.' } },
      aws: { name: 'SageMaker Catalog (DataZone); Lake Formation; Glue Data Catalog', note: { zh: '三樣嘢分工：Glue 記 schema、Lake Formation 管 permission、SageMaker Catalog 做業務 catalog。整合工作落喺客人或者 SI 身上。', en: 'Three pieces: Glue holds schemas, Lake Formation permissions, SageMaker Catalog the business catalog. Integration falls to the customer or SI.' } },
      azure: { name: 'Purview; OneLake catalog', note: { zh: 'Purview 同 Entra ID 係管 Microsoft 365 嗰套，所以治理同 Office identity 係同一個系統。', en: 'Purview and Entra ID are the stack that runs Microsoft 365, so data governance and Office identity are one system.' } },
      dbx: { name: 'Unity Catalog', note: { zh: '一個 catalog 管表、file、model 同 AI traffic，跨三個雲。multi-cloud 治理嘅事實標準之一。', en: 'One catalog over tables, files, models and AI traffic, across three clouds. A de facto standard for multi-cloud governance.' } },
      snow: { name: 'Horizon Catalog', note: { zh: '由 Apache Polaris 驅動。Horizon Context 仲係 private preview。', en: 'Described as powered by Apache Polaris. Horizon Context is in private preview.' } },
    },
  },
  {
    id: 'oltp', layer: 'data', cap: { zh: 'Managed relational OLTP', en: 'Managed relational OLTP' },
    what: { zh: 'App 背後嗰個 deal database （Postgres/MySQL/SQL Server），由雲廠代管。', en: 'The transactional database behind an application (Postgres/MySQL/SQL Server), run for you.' },
    cells: {
      gcp: { name: 'Cloud SQL; AlloyDB', note: { zh: 'AlloyDB $0.06608/vCPU-hour + $0.0112/GiB-hour memory，無 per-I/O 收費。寫入只有一個 primary。', en: 'AlloyDB $0.06608 per vCPU-hour plus $0.0112 per GiB-hour memory, no per-I/O charge. Writes go through a single primary.' } },
      aws: { name: 'RDS; Aurora', note: { zh: 'Aurora Serverless $0.12/ACU-hour；Standard 另收 $0.20 每百萬 I/O。裝機量、工具、人才庫都大好多。', en: 'Aurora Serverless $0.12 per ACU-hour; Standard adds $0.20 per million I/Os. Far larger installed base, tooling and talent pool.' } },
      azure: { name: 'Azure SQL; Azure Database for PostgreSQL', note: { zh: 'SQL Server 客人嘅自然落腳點；licence 同 EA 綁埋一齊。', en: 'The natural landing place for SQL Server estates; licences are tied to the EA.' } },
      dbx: { name: 'Lakebase', note: { zh: 'Serverless Postgres，GA；$0.069 每 capacity unit。Google Cloud 上面 2026-11 先 GA，起初得五個 region（二手資料）。', en: 'Serverless Postgres, GA; $0.069 per capacity unit. Reportedly GA on Google Cloud only in Nov 2026, initially in five regions.' } },
      snow: { name: 'Snowflake Postgres', note: { zh: '據報 2026-02-24 GA，建基於 Crunchy Data（二手資料）。新產品，未有長期生產紀錄。', en: 'Reportedly GA on 24 Feb 2026, built on Crunchy Data (secondary source). New, without a long production record.' } },
    },
  },
  {
    id: 'dsql', layer: 'data', cap: { zh: '分散式 SQL', en: 'Distributed SQL' },
    what: { zh: '寫入可以 horizontal scaling、跨 zone/region 都保持強一致嘅 relational database。', en: 'A relational database whose writes scale out and stay strongly consistent across zones or regions.' },
    cells: {
      gcp: { name: 'Spanner', note: { zh: '生產紀錄最長。每 node-hour $0.90 / $1.23 / $1.71（Standard / Enterprise / Enterprise Plus）。PostgreSQL interface 係方言，唔係完整 PostgreSQL。', en: 'Longest production record. $0.90 / $1.23 / $1.71 per node-hour (Standard / Enterprise / Enterprise Plus). The PostgreSQL interface is a dialect, not full PostgreSQL.' } },
      aws: { name: 'Aurora DSQL', note: { zh: 'Serverless、可以縮到零：$8 每百萬 DPU，每月免費 100,000 DPU。起步平好多，但產品新。', en: 'Serverless and scales to zero: $8 per million DPUs with 100,000 free per month. Far cheaper to start, but newer.' } },
      azure: { name: 'Azure HorizonDB', note: { zh: '分散式 Postgres，已經 GA（Ignite 2026）。「Fabric HorizonDB」仲係 public preview。', en: 'Distributed Postgres, GA (Ignite 2026). “Fabric HorizonDB” is still in public preview.' } },
      snow: { name: 'Hybrid Tables', note: { zh: '產品名憑記憶。係 warehouse 入面嘅 row-oriented 表，唔係 Spanner 級數嘅 competitor。', en: 'Name from memory. Row-oriented tables inside the warehouse, not a Spanner-class peer.' }, mem: true },
    },
  },
  {
    id: 'wide', layer: 'data', cap: { zh: 'Wide-column NoSQL', en: 'Wide-column NoSQL' },
    what: { zh: '用 key 讀寫、超高 throughput、PB 級嘅稀疏表（time series、feature、risk signal）。', en: 'Key-based reads and writes at very high throughput over petabyte-scale sparse tables (time series, features, risk signals).' },
    cells: {
      gcp: { name: 'Bigtable', note: { zh: 'Node $0.65/hour（約 $475/月），閒住都計錢。', en: 'Node $0.65 per hour (about $475/month); nodes bill while idle.' } },
      aws: { name: 'DynamoDB; Keyspaces', note: { zh: 'Keyspaces 名憑記憶。DynamoDB 係 key-value，serverless，AWS 開發者嘅預設選擇。', en: 'Keyspaces name is from memory. DynamoDB is key-value, serverless, and the default for AWS developers.' }, mem: true },
      azure: { name: 'Cosmos DB (Cassandra API)', note: { zh: '憑記憶。', en: 'From memory.' }, mem: true },
    },
  },
  {
    id: 'doc', layer: 'data', cap: { zh: 'Document DB', en: 'Document DB' },
    what: { zh: '存 JSON 文件嘅 database，schema 靈活，app 後端常用。', en: 'Stores JSON documents with a flexible schema; common behind applications.' },
    cells: {
      gcp: { name: 'Firestore', note: { zh: 'Standard：讀 $0.03 / 10 萬份文件。Enterprise edition 有 MongoDB 相容 API（係 API 相容，唔係 MongoDB engine）。', en: 'Standard: reads $0.03 per 100k documents. Enterprise edition offers a MongoDB-compatible API (API compatibility, not the MongoDB engine).' } },
      aws: { name: 'DocumentDB; DynamoDB', note: { zh: 'DocumentDB 名憑記憶。', en: 'DocumentDB name is from memory.' }, mem: true },
      azure: { name: 'Cosmos DB', note: { zh: '多 model NoSQL，可調 consistency；而家 Fabric 入面都有。', en: 'Multi-model NoSQL with tunable consistency; now also available inside Fabric.' } },
    },
  },
  {
    id: 'model', layer: 'ai', cap: { zh: 'Model platform', en: 'Model platform' },
    what: { zh: '用一份 contract、一套 identity 同治理去 call 多個 model 嘅地方。', en: 'Where you call many models under one contract, identity and governance layer.' },
    cells: {
      gcp: { name: 'Gemini platform (ex-Vertex AI)', note: { zh: 'Model garden 200+ model：自家 Gemini 4，加 Claude、Grok、Meta 等。OpenAI model Google 頁面寫「via API」，喺 Gemini agent 入面仲係 preview。', en: 'Model garden with 200+ models: first-party Gemini 4 plus Claude, Grok, Meta and others. Google’s pages list OpenAI models “via API”, in preview inside the Gemini agent.' } },
      aws: { name: 'Bedrock; SageMaker AI', note: { zh: '300,000+ 機構用緊 Bedrock inference。Claude 同 OpenAI GPT-6 都係 GA，但自家無領先嘅 frontier model。', en: '300,000+ organisations run inference on Bedrock. Claude and OpenAI GPT-6 are both GA, but there is no leading first-party frontier model.' } },
      azure: { name: 'Microsoft Foundry (Foundry Models)', note: { zh: '11,000+ model，包括 OpenAI、Anthropic、Meta、Google、xAI；80,000+ 企業用緊。', en: '11,000+ models including OpenAI, Anthropic, Meta, Google and xAI; used at 80,000+ enterprises.' } },
      dbx: { name: 'Foundation Model Serving; AI Runtime', note: { zh: '所有 model 都係租返嚟。Databricks commit 可以經 Unity AI Gateway 用喺 OpenAI、Anthropic、Gemini token。', en: 'Every model is rented. Committed Databricks spend can be applied to OpenAI, Anthropic and Gemini tokens through Unity AI Gateway.' } },
      snow: { name: 'Cortex AI', note: { zh: '同 Anthropic、OpenAI 各有 $200M 合作。無自家雲、無自家 frontier model，兩樣都要畀錢人。', en: '$200M deals with both Anthropic and OpenAI. Owns neither a cloud nor a frontier model, so it pays others for both.' } },
      openai: { name: 'OpenAI API platform', note: { zh: '直銷，亦經 Microsoft Foundry 同 Amazon Bedrock 賣。只賣自己嘅 model。', en: 'Sold direct, and through Microsoft Foundry and Amazon Bedrock. Its own models only.' } },
      anthropic: { name: 'Claude API', note: { zh: 'Fable 5.2 $8/$40、Opus 5.5 $4/$20、Sonnet 5.5 $2/$10 每百萬 token。三個 hyperscaler 都有得賣。', en: 'Fable 5.2 $8/$40, Opus 5.5 $4/$20, Sonnet 5.5 $2/$10 per million tokens. Sold on all three hyperscalers.' } },
    },
  },
  {
    id: 'fw', layer: 'ai', cap: { zh: 'Agent framework', en: 'Agent framework' },
    what: { zh: '寫 agent 嘅程式庫：tool calling、多 agent 協作、state、evaluation。', en: 'The library you write agents with: tool calling, multi-agent hand-offs, state, evaluation.' },
    cells: {
      gcp: { name: 'Agent Development Kit (ADK)', note: { zh: 'Open source、model-agnostic；Python、TypeScript、Go、Java、Kotlin。可以用 Claude、OpenAI、Gemma。', en: 'Open source and model-agnostic; Python, TypeScript, Go, Java, Kotlin. Works with Claude, OpenAI and Gemma too.' } },
      aws: { name: 'Strands Agents; AgentCore harness', note: { zh: 'Strands 名憑記憶。AgentCore 本身 framework-agnostic。', en: 'Strands name is from memory. AgentCore itself is framework-agnostic.' }, mem: true },
      azure: { name: 'Microsoft Agent Framework; Copilot Studio', note: { zh: 'Agent Framework 名憑記憶。Copilot Studio 係 low-code，業務部門用得着。', en: 'Agent Framework name is from memory. Copilot Studio is the low-code tool that business teams actually reach.' }, mem: true },
      dbx: { name: 'Agent Bricks', note: { zh: 'GA。建喺 lakehouse data 同 Unity Catalog permission 之上。', en: 'GA. Built on lakehouse data and Unity Catalog permissions.' } },
      snow: { name: 'Cortex Agents', note: { zh: '喺 Snowflake permission 邊界入面行。', en: 'Runs inside Snowflake’s permission boundary.' } },
      openai: { name: 'Agents SDK; AgentKit', note: { zh: '開發者心智佔有率高。', en: 'High developer mindshare.' } },
      anthropic: { name: 'Claude Agent SDK; MCP; Skills', note: { zh: '憑記憶。MCP 已經成為各家都支援嘅 tool 協議。', en: 'From memory. MCP has become the tool protocol every platform supports.' }, mem: true },
    },
  },
  {
    id: 'rt', layer: 'ai', cap: { zh: 'Agent runtime', en: 'Agent runtime' },
    what: { zh: '代你行 agent 嘅 managed 環境：session、記憶、sandbox、identity、監控。', en: 'The managed environment that runs agents: sessions, memory, sandbox, identity, monitoring.' },
    cells: {
      gcp: { name: 'Agent Runtime (ex-Agent Engine)', note: { zh: 'Serverless；可以 host ADK、LangChain、LangGraph、LlamaIndex agent；Sessions、Memory Bank、Agent Sandbox（GA 2026-12）。', en: 'Serverless; hosts ADK, LangChain, LangGraph and LlamaIndex agents; Sessions, Memory Bank, Agent Sandbox (GA Dec 2026).' } },
      aws: { name: 'Bedrock AgentCore Runtime', note: { zh: '$0.1276/vCPU-hour + $0.0169/GB-hour（Arm）；Gateway $0.005 每 1,000 次 call。「數以萬計」客戶。', en: '$0.1276 per vCPU-hour plus $0.0169 per GB-hour (Arm); Gateway $0.005 per 1,000 calls. “Tens of thousands” of customers.' } },
      azure: { name: 'Foundry Agent Service', note: { zh: '配 Agent 365（$15/user/月）做 agent 登記同治理；已登記 5,000 萬+ agent。', en: 'Pairs with Agent 365 ($15 per user per month) for agent registry and governance; 50M+ agents registered.' } },
      dbx: { name: 'Agent Bricks; Databricks Apps', note: { zh: 'Agent 同 data 喺同一個 platform、同一套 permission。', en: 'Agents and data share one platform and one permission model.' } },
      snow: { name: 'Cortex Agents (Snowpark Container Services)', note: { zh: 'Container Services 名憑記憶。', en: 'Container Services name is from memory.' }, mem: true },
      openai: { name: 'Frontier', note: { zh: '企業級 agent platform （建、行、治理），經「Enterprise Frontier Program」連 forward-deployed engineer 一齊賣。', en: 'An enterprise platform to build, run and govern agent fleets, sold through an “Enterprise Frontier Program” with forward-deployed engineers.' } },
      anthropic: { name: 'Claude Managed Agents (preview on Bedrock)', note: { zh: '「Claude Managed Agents for Bedrock」仲係 preview。', en: '“Claude Managed Agents for Bedrock” is in preview.' } },
    },
  },
  {
    id: 'seat', layer: 'ai', cap: { zh: '企業助理 / 搜尋', en: 'Enterprise assistant / search' },
    what: { zh: '按人頭賣俾員工嘅 AI 助理：搜公司資料、做日常工作、行 agent。', en: 'The per-seat AI assistant for employees: searches company knowledge, does everyday work, runs agents.' },
    cells: {
      gcp: { name: 'Gemini Enterprise (ex-Agentspace)', note: { zh: 'Team $20、Enterprise 由 $30/seat/月起、pay-as-you-go $0 seat fee。有 Microsoft 365、SharePoint、Teams、Entra ID connector。', en: 'Team $20, Enterprise from $30 per seat per month, pay-as-you-go with a $0 seat fee. Connectors for Microsoft 365, SharePoint, Teams and Entra ID.' } },
      aws: { name: 'Quick', note: { zh: '$20–40/user/月，另加每 account $250。將 QuickSight 同 Q Business 合埋。', en: '$20–40 per user per month plus $250 per account. Merges the QuickSight and Q Business lines.' } },
      azure: { name: 'Microsoft 365 Copilot', note: { zh: '$30/user/月（要先有 M365），或者包喺 E7 $99 入面。就喺 Word、Excel、Teams 入面，呢個先係重點。', en: '$30 per user per month on top of M365, or inside E7 at $99. It lives inside Word, Excel and Teams, which is the whole point.' } },
      dbx: { name: 'Genie One', note: { zh: 'GA。對象係想問 data 問題嘅業務 user，唔係通用辦公助理。', en: 'GA. Aimed at business users asking questions of data, not a general office assistant.' } },
      snow: { name: 'CoWork (ex-Snowflake Intelligence)', note: { zh: 'Q3 FY27 有 8,500+ account 用緊。', en: '8,500+ accounts using it in Q3 FY27.' } },
      openai: { name: 'ChatGPT Enterprise', note: { zh: '無公開價目。員工自己已經用開，由下而上嘅拉力最強。', en: 'No published price. Employees already use it; the strongest bottom-up pull.' } },
      anthropic: { name: 'Claude Enterprise', note: { zh: '$20/seat/月，usage 另按 API 價計，最少 20 seat。', en: '$20 per seat per month with usage billed at API rates; 20-seat minimum.' } },
    },
  },
  {
    id: 'code', layer: 'ai', cap: { zh: 'AI 編程工具', en: 'AI coding tool' },
    what: { zh: '幫工程師寫 code、行任務嘅 agent。', en: 'Agents that write code and run engineering tasks.' },
    cells: {
      gcp: { name: 'Google Antigravity', note: { zh: '企業經 Gemini Enterprise seat（由 $30 起）或者 pay-as-you-go 買。Gemini Code Assist IDE extension 已經被稱為「legacy」。', en: 'Enterprises buy through Gemini Enterprise seats (from $30) or pay-as-you-go. Gemini Code Assist IDE extensions are now called “legacy”.' } },
      aws: { name: 'Kiro', note: { zh: '$20–200/user/月。', en: '$20–200 per user per month.' } },
      azure: { name: 'GitHub Copilot', note: { zh: '靠 GitHub 嘅開發者分發優勢。', en: 'Rides GitHub’s developer distribution.' } },
      dbx: { name: 'Genie Code', note: { zh: 'GA；針對 data engineering 同 notebook 工作。', en: 'GA; aimed at data engineering and notebook work.' } },
      snow: { name: 'CoCo (ex-Cortex Code)', note: { zh: 'Snowflake 入面嘅 coding agent。', en: 'The coding agent inside Snowflake.' } },
      openai: { name: 'Codex', note: { zh: 'Amazon Bedrock 上面都有得賣。', en: 'Also sold on Amazon Bedrock.' } },
      anthropic: { name: 'Claude Code', note: { zh: 'Menlo（Anthropic 投資者，數字只可以當方向）話 Claude Code 同 Codex 合共攞咗約 70% 企業 AI coding 開支。', en: 'Menlo (an Anthropic investor, so directional only) puts Claude Code and Codex together at about 70% of enterprise AI coding spend.' } },
    },
  },
  {
    id: 'guard', layer: 'gov', cap: { zh: 'AI gateway / guardrails', en: 'AI gateway / guardrails' },
    what: { zh: '所有 agent 同 model traffic 嘅檢查站：預算、路由、prompt injection、敏感資料。', en: 'The checkpoint for all agent and model traffic: budgets, routing, prompt injection, sensitive data.' },
    cells: {
      gcp: { name: 'Model Armor; Agent Gateway; Apigee AI Gateway', note: { zh: 'Model Armor 可以保護任何雲上面嘅 model，按 token pricing。Agent Gateway 喺 GKE、cross-cloud 模式仲係 preview。', en: 'Model Armor screens models on any cloud and is priced per token. Agent Gateway is still in preview for GKE and cross-cloud modes.' } },
      aws: { name: 'Bedrock Guardrails; Bedrock Gateway (gated preview)', note: { zh: 'Guardrails 名憑記憶；Gateway 仲係 gated preview。', en: 'Guardrails name is from memory; Gateway is in gated preview.' }, mem: true },
      azure: { name: 'Foundry Control Plane; Agent 365; Azure AI Content Safety', note: { zh: 'Content Safety 名憑記憶。Agent 365 將 agent 治理同 Entra identity 綁埋。', en: 'Content Safety name is from memory. Agent 365 ties agent governance to Entra identity.' }, mem: true },
      dbx: { name: 'Unity AI Gateway', note: { zh: 'GA：預算、路由、MCP registry。', en: 'GA: budgets, routing and an MCP registry.' } },
      snow: { name: 'Cortex AI Guardrails (preview)', note: { zh: '仲係 preview。', en: 'Still in preview.' } },
    },
  },
];

/* ---------------- layers: who plays where ---------------- */

export type StackId = 'seat' | 'code' | 'agent' | 'model' | 'data' | 'oltp' | 'infra';
/** 2 = first-party product at this layer; 1 = partial / young / via others; 0 = does not play */
export interface StackLayer { id: StackId; name: Bi; what: Bi; plays: Record<VendorId, { lvl: 0 | 1 | 2; what: Bi }> }

const none: { lvl: 0; what: Bi } = { lvl: 0, what: { zh: '唔做呢層。', en: 'Does not play at this layer.' } };

export const STACK: StackLayer[] = [
  {
    id: 'seat', name: { zh: '員工助理（按 seat 賣）', en: 'Employee assistant (per seat)' },
    what: { zh: '邊個擁有知識工作者每日打開嗰個視窗。', en: 'Who owns the window a knowledge worker opens every day.' },
    plays: {
      gcp: { lvl: 2, what: { zh: 'Gemini Enterprise；Workspace 入面嘅 Gemini。', en: 'Gemini Enterprise; Gemini inside Workspace.' } },
      aws: { lvl: 1, what: { zh: 'Quick。AWS 無辦公套件，呢層最弱。', en: 'Quick. AWS has no productivity suite, so this is its weakest layer.' } },
      azure: { lvl: 2, what: { zh: 'Microsoft 365 Copilot，就喺 Office 入面。', en: 'Microsoft 365 Copilot, inside Office itself.' } },
      dbx: { lvl: 1, what: { zh: 'Genie One：只限問 data。', en: 'Genie One: questions about data only.' } },
      snow: { lvl: 1, what: { zh: 'CoWork：只限 Snowflake 入面嘅 data。', en: 'CoWork: limited to data in Snowflake.' } },
      openai: { lvl: 2, what: { zh: 'ChatGPT Enterprise：員工由下而上帶入公司。', en: 'ChatGPT Enterprise: brought in bottom-up by employees.' } },
      anthropic: { lvl: 2, what: { zh: 'Claude Enterprise（$20/seat + usage）。', en: 'Claude Enterprise ($20 per seat plus usage).' } },
    },
  },
  {
    id: 'code', name: { zh: 'AI 編程工具', en: 'AI coding tools' },
    what: { zh: '邊個擁有開發者。', en: 'Who owns the developer.' },
    plays: {
      gcp: { lvl: 2, what: { zh: 'Google Antigravity。', en: 'Google Antigravity.' } },
      aws: { lvl: 2, what: { zh: 'Kiro。', en: 'Kiro.' } },
      azure: { lvl: 2, what: { zh: 'GitHub Copilot。', en: 'GitHub Copilot.' } },
      dbx: { lvl: 1, what: { zh: 'Genie Code（data engineering 範圍）。', en: 'Genie Code (data-engineering scope).' } },
      snow: { lvl: 1, what: { zh: 'CoCo（Snowflake 範圍）。', en: 'CoCo (Snowflake scope).' } },
      openai: { lvl: 2, what: { zh: 'Codex。', en: 'Codex.' } },
      anthropic: { lvl: 2, what: { zh: 'Claude Code。', en: 'Claude Code.' } },
    },
  },
  {
    id: 'agent', name: { zh: 'Agent platform 同 runtime', en: 'Agent platform and runtime' },
    what: { zh: '企業 agent 喺邊度建、行、登記同治理（control plane）。', en: 'Where enterprise agents are built, run, registered and governed (the control plane).' },
    plays: {
      gcp: { lvl: 2, what: { zh: 'Gemini platform：ADK、Agent Runtime、Agent Gateway。', en: 'Gemini platform: ADK, Agent Runtime, Agent Gateway.' } },
      aws: { lvl: 2, what: { zh: 'Bedrock AgentCore。', en: 'Bedrock AgentCore.' } },
      azure: { lvl: 2, what: { zh: 'Microsoft Foundry + Agent 365 + Copilot Studio。', en: 'Microsoft Foundry plus Agent 365 and Copilot Studio.' } },
      dbx: { lvl: 2, what: { zh: 'Agent Bricks + Unity AI Gateway。', en: 'Agent Bricks plus Unity AI Gateway.' } },
      snow: { lvl: 2, what: { zh: 'Cortex Agents。', en: 'Cortex Agents.' } },
      openai: { lvl: 2, what: { zh: 'Frontier、AgentKit，連自己嘅 forward-deployed engineer。', en: 'Frontier and AgentKit, with its own forward-deployed engineers.' } },
      anthropic: { lvl: 1, what: { zh: 'Agent SDK、MCP；Managed Agents 仲係 preview。', en: 'Agent SDK and MCP; Managed Agents still in preview.' } },
    },
  },
  {
    id: 'model', name: { zh: 'Frontier model', en: 'Frontier models' },
    what: { zh: '邊個自己 training 最頂級嘅 model。', en: 'Who trains its own top-tier models.' },
    plays: {
      gcp: { lvl: 2, what: { zh: 'Gemini 4（Carbon / Neon / Hydrogen）。', en: 'Gemini 4 (Carbon / Neon / Hydrogen).' } },
      aws: { lvl: 1, what: { zh: 'Amazon Ergo 等自家 model，但唔係領先嗰批；主力係轉售 Claude 同 OpenAI。', en: 'Own models such as Amazon Ergo, but not in the leading group; mostly resells Claude and OpenAI.' } },
      azure: { lvl: 0, what: { zh: '靠 OpenAI 同 Anthropic 嘅 model （經 Foundry 賣）。', en: 'Relies on OpenAI and Anthropic models, sold through Foundry.' } },
      dbx: { ...none, what: { zh: '全部 model 都係租返嚟。', en: 'Rents every model.' } },
      snow: { ...none, what: { zh: '全部 model 都係租返嚟。', en: 'Rents every model.' } },
      openai: { lvl: 2, what: { zh: 'GPT-6 系列。', en: 'The GPT-6 family.' } },
      anthropic: { lvl: 2, what: { zh: 'Claude Fable 5.2、Opus 5.5、Sonnet 5.5、Haiku 5.5。', en: 'Claude Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5.' } },
    },
  },
  {
    id: 'data', name: { zh: '分析 data platform', en: 'Analytical data platform' },
    what: { zh: 'Warehouse、lakehouse、catalog：企業 data 同佢嘅 permission 喺邊度。', en: 'Warehouse, lakehouse and catalog: where enterprise data and its permissions live.' },
    plays: {
      gcp: { lvl: 2, what: { zh: 'BigQuery + Lakehouse + Knowledge Catalog。', en: 'BigQuery, Lakehouse and Knowledge Catalog.' } },
      aws: { lvl: 2, what: { zh: 'S3 + Redshift + S3 Tables + SageMaker Lakehouse。', en: 'S3, Redshift, S3 Tables and SageMaker Lakehouse.' } },
      azure: { lvl: 2, what: { zh: 'Microsoft Fabric（OneLake、Power BI）。', en: 'Microsoft Fabric (OneLake, Power BI).' } },
      dbx: { lvl: 2, what: { zh: 'Data Intelligence Platform。', en: 'The Data Intelligence Platform.' } },
      snow: { lvl: 2, what: { zh: 'Snowflake。', en: 'Snowflake.' } },
      openai: none,
      anthropic: none,
    },
  },
  {
    id: 'oltp', name: { zh: 'Operational database', en: 'Operational databases' },
    what: { zh: 'App 背後嘅 deal database。', en: 'The transactional databases behind applications.' },
    plays: {
      gcp: { lvl: 2, what: { zh: 'Spanner、AlloyDB、Cloud SQL、Bigtable、Firestore。', en: 'Spanner, AlloyDB, Cloud SQL, Bigtable, Firestore.' } },
      aws: { lvl: 2, what: { zh: 'Aurora、Aurora DSQL、RDS、DynamoDB。', en: 'Aurora, Aurora DSQL, RDS, DynamoDB.' } },
      azure: { lvl: 2, what: { zh: 'Azure SQL、Cosmos DB、Azure HorizonDB。', en: 'Azure SQL, Cosmos DB, Azure HorizonDB.' } },
      dbx: { lvl: 1, what: { zh: 'Lakebase（serverless Postgres，新）。', en: 'Lakebase (serverless Postgres, new).' } },
      snow: { lvl: 1, what: { zh: 'Snowflake Postgres（新）。', en: 'Snowflake Postgres (new).' } },
      openai: none,
      anthropic: none,
    },
  },
  {
    id: 'infra', name: { zh: 'Infrastructure：晶片、data 中心、region', en: 'Infrastructure: chips, data centres, regions' },
    what: { zh: '邊個擁有實體 compute 能力。上面每一層最終都要向呢層畀錢。', en: 'Who owns the physical compute. Every layer above ultimately pays this one.' },
    plays: {
      gcp: { lvl: 2, what: { zh: '43 個 region；自家 TPU。', en: '43 regions; its own TPUs.' } },
      aws: { lvl: 2, what: { zh: '40 個 region；自家 Trainium。', en: '40 regions; its own Trainium chips.' } },
      azure: { lvl: 2, what: { zh: '約 77 個 region（已有或即將推出）。', en: 'Roughly 77 regions available or announced.' } },
      dbx: { ...none, what: { zh: '行喺三個 hyperscaler 上面。', en: 'Runs on the three hyperscalers.' } },
      snow: { ...none, what: { zh: '行喺 AWS、Azure、Google Cloud（同 Oracle OCI）上面。', en: 'Runs on AWS, Azure, Google Cloud (and Oracle OCI).' } },
      openai: { lvl: 1, what: { zh: 'Stargate 自建 compute 能力（據報，部分 site 暫停）；仍然大量租用。', en: 'Building its own capacity through Stargate (reported; some sites paused); still rents heavily.' } },
      anthropic: { lvl: 1, what: { zh: '主要租 AWS 同 Google 嘅 compute；Synergy 已經將佢列為約 2% 份額嘅 cloud provider。', en: 'Mostly rents AWS and Google compute; Synergy now ranks it as a roughly 2% share cloud provider.' } },
    },
  },
];

/** Documented commercial ties between two vendors at one layer. */
export const LINKS: { a: VendorId; b: VendorId; layer: StackId; note: Bi }[] = [
  { a: 'gcp', b: 'dbx', layer: 'infra', note: { zh: 'Databricks 行喺 Google Cloud 上面（marketplace ISV），帶動 Cloud Storage 同 compute usage。', en: 'Databricks runs on Google Cloud as a marketplace ISV and drives Cloud Storage and compute consumption.' } },
  { a: 'gcp', b: 'snow', layer: 'infra', note: { zh: 'Snowflake 行喺 Google Cloud 上面，但佢最大嘅承諾同 marketplace deal 喺 AWS 同 Azure。', en: 'Snowflake runs on Google Cloud, but its biggest commitments and marketplace volume are on AWS and Azure.' } },
  { a: 'aws', b: 'dbx', layer: 'infra', note: { zh: 'AWS Marketplace 係 Databricks 嘅預設 procurement 途徑。', en: 'AWS Marketplace is the default procurement route for Databricks.' } },
  { a: 'aws', b: 'snow', layer: 'infra', note: { zh: 'Snowflake 每年經 AWS Marketplace 嘅 deal 超過 $3B。', en: 'Snowflake transacts more than $3B a year through AWS Marketplace.' } },
  { a: 'azure', b: 'dbx', layer: 'infra', note: { zh: 'Azure Databricks 係 Microsoft first-party 服務。', en: 'Azure Databricks is a first-party Microsoft service.' } },
  { a: 'azure', b: 'snow', layer: 'infra', note: { zh: 'Snowflake 對 Azure 有約五年、數十億美元嘅承諾。', en: 'Snowflake has a multi-billion-dollar Azure commitment over about five years.' } },
  { a: 'gcp', b: 'anthropic', layer: 'infra', note: { zh: 'Claude 行喺 Google TPU 上面；據報由 2027 年起有 multi-gigawatt TPU 合作（二手資料）。', en: 'Claude runs on Google TPUs; a multi-gigawatt TPU deal reportedly starts in 2027 (secondary source).' } },
  { a: 'aws', b: 'anthropic', layer: 'infra', note: { zh: 'Amazon 係 Anthropic 嘅「主要 cloud 同 training partner」；承諾最多 5 GW Trainium。', en: 'Amazon is Anthropic’s “primary cloud provider and training partner”; up to 5 GW of Trainium committed.' } },
  { a: 'azure', b: 'openai', layer: 'infra', note: { zh: '歷史上嘅主要雲；據報 Microsoft 對 OpenAI compute 嘅優先權已於 2025-10 結束（二手資料）。', en: 'Historically the primary cloud; Microsoft’s right of first refusal on OpenAI compute reportedly ended in Oct 2025 (secondary source).' } },
  { a: 'gcp', b: 'anthropic', layer: 'model', note: { zh: 'Claude 喺 Gemini platform 嘅 model garden 有得賣，計入客人嘅 Google Cloud commit。', en: 'Claude is sold in the Gemini platform’s model garden and counts toward the customer’s Google Cloud commitment.' } },
  { a: 'aws', b: 'anthropic', layer: 'model', note: { zh: 'Claude 喺 Bedrock，仲有「Claude Platform on AWS」。', en: 'Claude on Bedrock, plus a “Claude Platform on AWS”.' } },
  { a: 'aws', b: 'openai', layer: 'model', note: { zh: 'OpenAI model 同 Codex 喺 Amazon Bedrock GA。OpenAI 唔再係 Azure 獨家。', en: 'OpenAI models and Codex are GA on Amazon Bedrock. OpenAI is no longer Azure-only.' } },
  { a: 'azure', b: 'openai', layer: 'model', note: { zh: 'OpenAI model 經 Microsoft Foundry 賣。', en: 'OpenAI models are sold through Microsoft Foundry.' } },
  { a: 'azure', b: 'anthropic', layer: 'model', note: { zh: 'Claude 喺 Microsoft Foundry 有得賣。', en: 'Claude is sold on Microsoft Foundry.' } },
  { a: 'gcp', b: 'openai', layer: 'model', note: { zh: '最弱嘅一條線：Google 頁面寫 OpenAI model「via API」，喺 Gemini agent 入面係 preview。唔似 Bedrock 或 Foundry 咁係 GA 主打。', en: 'The weakest tie: Google’s pages list OpenAI models “via API”, in preview inside the Gemini agent. Not a GA headline offer as on Bedrock or Foundry.' } },
  { a: 'gcp', b: 'dbx', layer: 'model', note: { zh: 'Gemini 喺 Databricks 入面原生提供；Databricks commit 可以用喺 Gemini token。', en: 'Gemini is native inside Databricks; committed Databricks spend can be applied to Gemini tokens.' } },
  { a: 'gcp', b: 'snow', layer: 'model', note: { zh: '據報 Gemini 3 自 2026-01 起喺 Cortex 原生提供（二手資料）。', en: 'Gemini 3 has reportedly been native in Cortex since Jan 2026 (secondary source).' } },
  { a: 'dbx', b: 'openai', layer: 'model', note: { zh: 'OpenAI model 喺 Databricks 原生提供。', en: 'OpenAI models are native inside Databricks.' } },
  { a: 'dbx', b: 'anthropic', layer: 'model', note: { zh: 'Claude 喺 Databricks 原生提供。', en: 'Claude is native inside Databricks.' } },
  { a: 'snow', b: 'openai', layer: 'model', note: { zh: '$200M 合作。', en: 'A $200M partnership.' } },
  { a: 'snow', b: 'anthropic', layer: 'model', note: { zh: '$200M 合作。', en: 'A $200M partnership.' } },
  { a: 'gcp', b: 'dbx', layer: 'data', note: { zh: 'Google 嘅 borderless Lakehouse 可以 zero-copy federate Unity Catalog；Databricks 喺 Google Cloud 上面賣，所以單可以係「both」。', en: 'Google’s borderless Lakehouse federates Unity Catalog with zero copy; Databricks sells on Google Cloud, so a deal can be “both”.' } },
  { a: 'gcp', b: 'snow', layer: 'data', note: { zh: 'Borderless Lakehouse 可以 federate Snowflake Horizon；Gemini Enterprise 有 Snowflake connector。', en: 'Borderless Lakehouse federates Snowflake Horizon; Gemini Enterprise has a Snowflake connector.' } },
  { a: 'azure', b: 'dbx', layer: 'data', note: { zh: 'Fabric 同 Azure Databricks 喺同一張價目表上面競爭又共存。', en: 'Fabric and Azure Databricks compete and coexist on the same price list.' } },
  { a: 'aws', b: 'dbx', layer: 'data', note: { zh: 'Redshift/SageMaker 同 Databricks 競爭，但 Databricks 帶動 S3 同 EC2 usage。', en: 'Redshift and SageMaker compete with Databricks, yet Databricks drives S3 and EC2 consumption.' } },
  { a: 'aws', b: 'snow', layer: 'data', note: { zh: 'Redshift 同 Snowflake 競爭，但 Snowflake 係 AWS Marketplace 大戶。', en: 'Redshift competes with Snowflake, yet Snowflake is a major AWS Marketplace seller.' } },
  { a: 'gcp', b: 'anthropic', layer: 'seat', note: { zh: 'Gemini agent 可以由 admin 開通 Claude Opus 5.5 / Sonnet 5.5。', en: 'The Gemini agent lets admins opt in to Claude Opus 5.5 and Sonnet 5.5.' } },
  { a: 'gcp', b: 'anthropic', layer: 'code', note: { zh: 'Antigravity 入面可以揀 Claude Sonnet 5.5 同 Opus 5.5。', en: 'Antigravity offers Claude Sonnet 5.5 and Opus 5.5 as model choices.' } },
  { a: 'aws', b: 'openai', layer: 'code', note: { zh: 'Codex 喺 Bedrock 有得賣，同 Kiro 並存。', en: 'Codex is sold on Bedrock alongside Kiro.' } },
  { a: 'aws', b: 'openai', layer: 'agent', note: { zh: '「Bedrock Managed Agents, powered by OpenAI」。', en: '“Bedrock Managed Agents, powered by OpenAI”.' } },
  { a: 'aws', b: 'anthropic', layer: 'agent', note: { zh: '「Claude Managed Agents for Bedrock」（preview）。', en: '“Claude Managed Agents for Bedrock” (preview).' } },
];

/* ---------------- scorecard (illustrative) ---------------- */

export type PlatId = 'gcp' | 'aws' | 'azure' | 'dbx' | 'snow';
export const PLATS: { id: PlatId; name: string }[] = [
  { id: 'gcp', name: 'Google (BigQuery)' },
  { id: 'aws', name: 'AWS (Redshift + S3 Tables)' },
  { id: 'azure', name: 'Microsoft Fabric' },
  { id: 'dbx', name: 'Databricks' },
  { id: 'snow', name: 'Snowflake' },
];

export interface Criterion { id: string; name: Bi; ask: Bi; scores: Record<PlatId, number>; why: Record<PlatId, Bi> }

export const CRITERIA: Criterion[] = [
  {
    id: 'ms', name: { zh: '現有 Microsoft 資產', en: 'Existing Microsoft estate' },
    ask: { zh: 'EA、Entra ID、Power BI、Office 有幾深？', en: 'How deep are the EA, Entra ID, Power BI and Office?' },
    scores: { gcp: 2, aws: 2, azure: 5, dbx: 4, snow: 3 },
    why: {
      gcp: { zh: '要新 contract、identity federation，通常仲要新 SI。有 Entra ID 同 M365 connector，但唔係原生。', en: 'Needs a new contract, identity federation and usually a new SI. Entra ID and M365 connectors exist, but are not native.' },
      aws: { zh: '同 Google 一樣要另起爐灶，不過好多 Microsoft 客人本身已經有 AWS account。', en: 'The same fresh start as Google, although many Microsoft shops already hold AWS accounts.' },
      azure: { zh: '同一份 EA、同一套 Entra/Purview、Power BI Direct Lake。呢度係主場。', en: 'Same EA, same Entra and Purview, Power BI Direct Lake. Home ground.' },
      dbx: { zh: 'Azure Databricks 係 first-party，喺 Azure 價目表同 MACC 入面。', en: 'Azure Databricks is first-party, on the Azure price list and inside the MACC.' },
      snow: { zh: '行喺 Azure、對 Azure 有大額承諾，Power BI 接得好，但係另一份 contract。', en: 'Runs on Azure with a large Azure commitment and works well with Power BI, but it is a separate contract.' },
    },
  },
  {
    id: 'rt', name: { zh: 'Real-time 需求', en: 'Real-time needs' },
    ask: { zh: '要秒級定毫秒級？Event 量幾大？', en: 'Seconds or milliseconds? How many events?' },
    scores: { gcp: 4, aws: 4, azure: 3, dbx: 4, snow: 2 },
    why: {
      gcp: { zh: 'Pub/Sub、Dataflow、BigQuery continuous queries 係一套；Bigtable/Spanner 做 serving。', en: 'Pub/Sub, Dataflow and BigQuery continuous queries form one path; Bigtable and Spanner serve.' },
      aws: { zh: 'Kinesis/MSK、Flink、DynamoDB 樣樣有，同 app 同一個雲；但要自己砌。', en: 'Kinesis/MSK, Flink and DynamoDB are all there, in the same cloud as the app; you assemble them yourself.' },
      azure: { zh: 'Fabric Real-Time Intelligence 可用，但大規模嘅成熟度較低（未重新核實）。', en: 'Fabric Real-Time Intelligence works, but is less proven at very large scale (not re-verified).' },
      dbx: { zh: 'Spark streaming 好成熟；Lakehouse//RT 仲係 beta。', en: 'Spark streaming is mature; Lakehouse//RT is still beta.' },
      snow: { zh: '重 streaming 唔係強項；Dynamic Tables 係近 real-time。', en: 'Heavy streaming is not a strength; Dynamic Tables are near-real-time.' },
    },
  },
  {
    id: 'open', name: { zh: 'Open format 要求', en: 'Open-format requirement' },
    ask: { zh: '係咪一定要 Iceberg/Delta，data 放自己個 bucket？', en: 'Must it be Iceberg/Delta in the customer’s own bucket?' },
    scores: { gcp: 3, aws: 4, azure: 3, dbx: 5, snow: 3 },
    why: {
      gcp: { zh: 'BigQuery 原生 storage 係專有；Managed Iceberg tables GA、V3 preview。開放係選項，唔係預設。', en: 'BigQuery native storage is proprietary; managed Iceberg tables are GA with V3 in preview. Open is an option, not the default.' },
      aws: { zh: 'S3 Tables 係 managed Iceberg，data 本身就喺客人嘅 S3。', en: 'S3 Tables is managed Iceberg, and the data already sits in the customer’s S3.' },
      azure: { zh: 'OneLake 全部 Delta/Parquet，但係喺 Fabric tenant 入面；Iceberg 靠 shortcut。', en: 'OneLake is all Delta/Parquet, but inside the Fabric tenant; Iceberg comes through shortcuts.' },
      dbx: { zh: 'Data 永遠喺客人個 bucket，Delta + Iceberg v3，Unity Catalog open source。', en: 'Data always in the customer’s bucket, Delta plus Iceberg v3, Unity Catalog open-sourced.' },
      snow: { zh: 'Iceberg v3 GA，但 native table 仍然係專有 micro-partition。', en: 'Iceberg v3 is GA, but native tables remain proprietary micro-partitions.' },
    },
  },
  {
    id: 'ml', name: { zh: 'ML / data science 團隊成熟度', en: 'ML / data-science team maturity' },
    ask: { zh: '有無一隊寫 Spark/Python、自己 training model 嘅工程師？', en: 'Is there a team writing Spark/Python and training its own models?' },
    scores: { gcp: 3, aws: 4, azure: 2, dbx: 5, snow: 2 },
    why: {
      gcp: { zh: 'BigQuery ML 同 Gemini-in-SQL 適合 SQL 人；重 Spark 團隊會覺得 Managed Spark 係配角。', en: 'BigQuery ML and Gemini-in-SQL suit SQL people; heavy Spark teams see Managed Spark as a side act.' },
      aws: { zh: 'SageMaker AI user 基礎大，EMR 成熟。', en: 'SageMaker AI has a large user base and EMR is mature.' },
      azure: { zh: 'Fabric 係 BI 主導；認真嘅 ML 團隊喺 Azure 通常用 Azure Databricks。', en: 'Fabric is BI-led; serious ML teams on Azure usually use Azure Databricks.' },
      dbx: { zh: 'Spark 原生、data engineering 同 ML 喺 open format 上面最強；呢條 criterion 嘅標竿。', en: 'Spark-native and strongest for engineering and ML on open formats; the benchmark for this criterion.' },
      snow: { zh: 'Snowpark 可用，但重 ML 比 Databricks 弱。', en: 'Snowpark works, but it is weaker than Databricks for heavy ML.' },
    },
  },
  {
    id: 'sql', name: { zh: 'SQL analyst 自助', en: 'SQL-analyst self-service' },
    ask: { zh: '主要 user 係咪寫 SQL 嘅 analyst，platform 團隊好細？', en: 'Are the main users SQL analysts, with a small platform team?' },
    scores: { gcp: 4, aws: 2, azure: 4, dbx: 3, snow: 5 },
    why: {
      gcp: { zh: '無 cluster 要管；但 on-demand pricing 要教識 analyst 寫慳錢嘅 query。', en: 'No clusters at all; but on-demand pricing means analysts must learn to write frugal queries.' },
      aws: { zh: 'Redshift 普遍被認為易用度落後；選擇多但要自己整合。', en: 'Redshift is widely seen as behind on ease of use; many options, self-integrated.' },
      azure: { zh: 'Power BI 同 Excel 係 analyst 嘅母語。', en: 'Power BI and Excel are the analyst’s native tongue.' },
      dbx: { zh: 'Databricks SQL 進步快，但 platform 廣度對純 analyst 嚟講係複雜。', en: 'Databricks SQL has improved fast, but the platform’s breadth is complexity for a pure analyst.' },
      snow: { zh: '最易行嘅 warehouse，幾乎唔使 tuning；SQL analyst 最鍾意。', en: 'The easiest warehouse to run, near-zero tuning; loved by SQL analysts.' },
    },
  },
  {
    id: 'multi', name: { zh: 'Multi-cloud 中立', en: 'Multi-cloud neutrality' },
    ask: { zh: '係咪要求喺三個雲都有同一個體驗？', en: 'Is the same experience on all three clouds a requirement?' },
    scores: { gcp: 2, aws: 1, azure: 1, dbx: 5, snow: 5 },
    why: {
      gcp: { zh: 'BigQuery Omni（AWS 6 個 region、Azure 1 個）同 borderless Lakehouse 伸得出去，但主場始終係 Google Cloud。', en: 'BigQuery Omni (six AWS regions, one Azure) and borderless Lakehouse reach out, but home is still Google Cloud.' },
      aws: { zh: '只喺 AWS。', en: 'AWS only.' },
      azure: { zh: '只喺 Azure；OneLake shortcut 可以讀其他雲嘅 data。', en: 'Azure only; OneLake shortcuts can read data in other clouds.' },
      dbx: { zh: '三個雲同一個 platform、同一個 Unity Catalog。', en: 'One platform and one Unity Catalog across three clouds.' },
      snow: { zh: '三個雲同一個 SQL 介面；cross-cloud consistency 係佢嘅賣點。', en: 'The same SQL surface on three clouds; cross-cloud sameness is the selling point.' },
    },
  },
  {
    id: 'model', name: { zh: 'AI model 彈性', en: 'AI model flexibility' },
    ask: { zh: '要唔要喺同一份 contract 下面用齊 Gemini、Claude、GPT？', en: 'Does one contract need to cover Gemini, Claude and GPT?' },
    scores: { gcp: 4, aws: 5, azure: 5, dbx: 4, snow: 4 },
    why: {
      gcp: { zh: '自家 Gemini 4 加 Claude 等 200+ model；OpenAI 只係「via API」／preview，所以唔係滿分。', en: 'First-party Gemini 4 plus Claude and 200+ others; OpenAI only “via API” or in preview, hence not a 5.' },
      aws: { zh: 'Claude 同 OpenAI GPT-6 都 GA，一個 console；但無領先嘅自家 model。', en: 'Claude and OpenAI GPT-6 both GA in one console; but no leading first-party model.' },
      azure: { zh: 'Foundry 有 11,000+ model，包括 OpenAI、Anthropic、Google。', en: 'Foundry lists 11,000+ models including OpenAI, Anthropic and Google.' },
      dbx: { zh: 'OpenAI、Anthropic、Gemini 都原生，commit 可以通用；全部係租。', en: 'OpenAI, Anthropic and Gemini are all native and share the commit; all rented.' },
      snow: { zh: 'OpenAI、Anthropic、Gemini 都喺 Cortex；全部係租。', en: 'OpenAI, Anthropic and Gemini are all in Cortex; all rented.' },
    },
  },
  {
    id: 'finops', name: { zh: 'FinOps 敏感度', en: 'FinOps sensitivity' },
    ask: { zh: 'CFO 有幾介意張單難預測？', en: 'How much does the CFO mind an unpredictable bill?' },
    scores: { gcp: 4, aws: 3, azure: 3, dbx: 2, snow: 3 },
    why: {
      gcp: { zh: '唔用就唔使錢（per-query），slot 有 autoscale 同上限；但 on-demand 一句衰 query 可以好貴。', en: 'Nothing running costs nothing (per-query), and slots autoscale under a cap; but one bad on-demand query can be expensive.' },
      aws: { zh: 'Redshift Serverless 有 4 RPU 底價；多個服務多張單。', en: 'Redshift Serverless has a 4-RPU floor; many services mean many meters.' },
      azure: { zh: 'Capacity 池每月固定好易預算，但難 size，爆咗會 throttle（未重新核實）。', en: 'A fixed monthly capacity pool is easy to budget but hard to size, and throttles when exceeded (not re-verified).' },
      dbx: { zh: 'DBU × SKU × cloud VM 三重計算，最難預測。', en: 'DBU times SKU times the cloud VM bill: the hardest to forecast.' },
      snow: { zh: 'Credit 易明，但閒住或者 size 錯嘅 warehouse 好燒錢。', en: 'Credits are easy to understand, but idle or badly sized warehouses burn money.' },
    },
  },
];

export const PRESETS: { id: string; name: Bi; w: Record<string, number> }[] = [
  { id: 'even', name: { zh: '全部一樣', en: 'All equal' }, w: { ms: 3, rt: 3, open: 3, ml: 3, sql: 3, multi: 3, model: 3, finops: 3 } },
  { id: 'msbank', name: { zh: 'Microsoft 銀行', en: 'Microsoft-standard bank' }, w: { ms: 5, rt: 2, open: 1, ml: 1, sql: 4, multi: 1, model: 2, finops: 3 } },
  { id: 'mlteam', name: { zh: 'Spark ML 團隊', en: 'Spark ML team' }, w: { ms: 0, rt: 3, open: 5, ml: 5, sql: 1, multi: 4, model: 3, finops: 2 } },
  { id: 'lean', name: { zh: '細團隊、AI 主導', en: 'Lean, AI-led team' }, w: { ms: 0, rt: 4, open: 1, ml: 2, sql: 4, multi: 0, model: 4, finops: 5 } },
];

/* ---------------- radar (illustrative) ---------------- */

export interface RadarAxis { id: string; name: Bi; scores: Record<PlatId, number>; why: Bi }
export const RADAR: RadarAxis[] = [
  { id: 'ease', name: { zh: 'Data platform 易用', en: 'Data-platform ease' }, scores: { gcp: 5, aws: 2, azure: 4, dbx: 3, snow: 5 },
    why: { zh: 'BigQuery 無 cluster；Snowflake 幾乎唔使 tuning；Fabric 係 SaaS；Databricks 要熟手工程師；AWS 要自己砌。', en: 'BigQuery has no clusters; Snowflake needs near-zero tuning; Fabric is SaaS; Databricks needs skilled engineers; AWS is self-assembled.' } },
  { id: 'eng', name: { zh: 'ML / 工程深度', en: 'ML / engineering depth' }, scores: { gcp: 3, aws: 4, azure: 3, dbx: 5, snow: 2 },
    why: { zh: 'Databricks 喺 open format 上面嘅 data engineering 同 ML 係標竿；AWS 有 SageMaker AI 同 EMR；Snowflake 最弱。', en: 'Databricks is the benchmark for engineering and ML on open formats; AWS has SageMaker AI and EMR; Snowflake is weakest.' } },
  { id: 'fp', name: { zh: '自家 model 同晶片', en: 'First-party models and chips' }, scores: { gcp: 5, aws: 3, azure: 2, dbx: 1, snow: 1 },
    why: { zh: 'Google 係唯一同時有頂級自家 model 同自家晶片嘅 hyperscaler；AWS 有晶片同非領先 model；Microsoft 靠 OpenAI；獨立 platform 全部租。', en: 'Google is the only hyperscaler with both a top first-party model and its own chips; AWS has chips and non-leading models; Microsoft relies on OpenAI; the independents rent.' } },
  { id: 'dist', name: { zh: '企業分發', en: 'Enterprise distribution' }, scores: { gcp: 2, aws: 4, azure: 5, dbx: 3, snow: 3 },
    why: { zh: 'Microsoft 有 EA、identity 同桌面；AWS 有 app 資產；Google 通常以第二、三個雲入場。', en: 'Microsoft has the EA, identity and desktop; AWS has the application estate; Google usually enters as the second or third cloud.' } },
  { id: 'eco', name: { zh: 'Partner ecosystem 深度', en: 'Partner-ecosystem depth' }, scores: { gcp: 3, aws: 5, azure: 5, dbx: 4, snow: 3 },
    why: { zh: 'AWS 有最大嘅 partner 同 marketplace ecosystem；Microsoft 嘅 channel 歷史最長；Google 嘅 partner 計劃 2026 年先轉制。', en: 'AWS has the largest partner and marketplace ecosystem; Microsoft the longest-standing channel; Google’s partner programme only changed over in 2026.' } },
  { id: 'open', name: { zh: '開放同可攜', en: 'Openness and portability' }, scores: { gcp: 3, aws: 3, azure: 2, dbx: 5, snow: 3 },
    why: { zh: 'Databricks data 喺客人個 bucket；Google 有 Iceberg、Omni、open source ADK 同 A2A，但 BigQuery 原生 storage 專有；Fabric 最綁 identity 同 licence。', en: 'Databricks keeps data in the customer’s bucket; Google has Iceberg, Omni, open-source ADK and A2A but proprietary native storage; Fabric is most tied to identity and licensing.' } },
  { id: 'neutral', name: { zh: 'Multi-cloud 中立', en: 'Multi-cloud neutrality' }, scores: { gcp: 2, aws: 1, azure: 1, dbx: 5, snow: 5 },
    why: { zh: 'Databricks 同 Snowflake 三個雲一樣；hyperscaler 嘅主場只有自己個雲。', en: 'Databricks and Snowflake are the same on three clouds; a hyperscaler’s home is its own cloud.' } },
  { id: 'cost', name: { zh: '成本可預測', en: 'Cost predictability' }, scores: { gcp: 4, aws: 3, azure: 3, dbx: 2, snow: 3 },
    why: { zh: 'BigQuery 唔用唔使錢，slot 有上限；Databricks 嘅 DBU × SKU × VM 最難估；Snowflake 同 Fabric 視乎 sizing。', en: 'BigQuery costs nothing when idle and slots are capped; Databricks’ DBU × SKU × VM is hardest to estimate; Snowflake and Fabric depend on sizing.' } },
];

/* ---------------- market numbers ---------------- */

export interface MarketRow { vendor: string; run: number; growth: number | null; asOf: Bi; note: Bi }
/** `run` = annualised revenue in US$B. Hyperscalers and Snowflake: latest reported quarter × 4
 *  (our arithmetic). Databricks, OpenAI, Anthropic: self-reported run-rate. */
export const MARKET: MarketRow[] = [
  { vendor: 'AWS', run: 184, growth: 39, asOf: { zh: '2026 Q3', en: 'Q3 2026' }, note: { zh: '季度收入 $46.0B，+39%；operating margin 約 38.7%。', en: 'Quarterly revenue $46.0B, +39%; operating margin about 38.7%.' } },
  { vendor: 'Azure', run: 132.8, growth: 48, asOf: { zh: '截至 2026-09-30 季度', en: 'Quarter to 30 Sep 2026' }, note: { zh: '$33.2B，+48%（Microsoft 第一次用美元披露 Azure）。年化 = ×4，係我哋嘅算術。', en: '$33.2B, +48% (the first time Microsoft disclosed Azure in dollars). Annualised = ×4, our arithmetic.' } },
  { vendor: 'Google Cloud', run: 122.8, growth: 103, asOf: { zh: '2026 Q3', en: 'Q3 2026' }, note: { zh: '$30.71B，+103%。包括 TPU 硬件 sales （Alphabet 無分開披露），同以前嘅「Cloud」增長唔可以直接比。', en: '$30.71B, +103%. Includes TPU hardware sales, which Alphabet does not break out, so it is not like-for-like with earlier Cloud growth.' } },
  { vendor: 'Anthropic', run: 81, growth: null, asOf: { zh: '2026-10-31', en: '31 Oct 2026' }, note: { zh: 'S-1 修訂本披露嘅 run-rate 約 $81B；9 月季度 GAAP 收入 $16.96B。', en: 'Run-rate of about $81B per its S-1 amendment; GAAP revenue $16.96B in the September quarter.' } },
  { vendor: 'OpenAI', run: 40, growth: null, asOf: { zh: '2026-08', en: 'Aug 2026' }, note: { zh: '約 $40B 年化收入。之後有單一來源報道 $50–70B，互相對唔上，唔好引用。', en: 'About $40B annualised. Later single-source reports of $50–70B do not reconcile; do not quote them.' } },
  { vendor: 'Databricks', run: 7, growth: 80, asOf: { zh: '2026 Q2', en: 'Q2 2026' }, note: { zh: 'Run-rate 超過 $7B，增長超過 80%。私人公司，數字係自行公佈。', en: 'Run-rate above $7B, growing more than 80%. A private company; the figures are self-reported.' } },
  { vendor: 'Snowflake', run: 6.72, growth: 45, asOf: { zh: '截至 2026-10-31 季度', en: 'Quarter to 31 Oct 2026' }, note: { zh: '產品收入 $1.68B，+45%；NRR 129%；GAAP operating margin −12.9%。年化 = ×4。', en: 'Product revenue $1.68B, +45%; NRR 129%; GAAP operating margin −12.9%. Annualised = ×4.' } },
];

export const SHARE: { vendor: string; q325: number; q326: number }[] = [
  { vendor: 'AWS', q325: 29, q326: 26 },
  { vendor: 'Microsoft', q325: 20, q326: 19 },
  { vendor: 'Google', q325: 13, q326: 16 },
];
