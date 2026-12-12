import type { Chapter, FlowDiagram, InterviewQ, Matrix, Product, QuizQ, Source } from '../../types';

/* Chapter products/operational. Facts and list prices come from
   docs/gcp-research/R2-operational-databases.md (us-central1, read 2026-12-12);
   competitor points from R4, partner mechanics from R5. */

const D = '2026-12-12';
const src = (label: string, url: string): Source => ({ label, url, date: D });

/* ------------------------------------------------------------------ */
/* Positioning                                                          */
/* ------------------------------------------------------------------ */

const positioning: FlowDiagram = {
  title: { zh: '五個 database 唔係互相替代：由 data 形狀同「一個 writer 夠唔夠」開始分', en: 'Five databases, not substitutes: split first by data shape and by whether one writer is enough' },
  cols: [
    {
      label: { zh: 'Data 形狀', en: 'Data shape' },
      nodes: [
        { id: 'rel', label: { zh: '表 + SQL', en: 'Tables + SQL' }, sub: { zh: 'join、跨行 transaction', en: 'joins, multi-row txns' }, kind: 'source', note: { zh: '訂單、帳戶、分類帳：要 join、constraint 同跨行 ACID transaction。三個關係型產品（Cloud SQL、AlloyDB、Spanner）爭嘅就係呢一格。', en: 'Orders, accounts, ledgers: joins, constraints and multi-row ACID transactions. The three relational products (Cloud SQL, AlloyDB, Spanner) compete for this box.' } },
        { id: 'doc', label: { zh: '文件', en: 'Documents' }, sub: { zh: 'JSON 樣、app 直接讀', en: 'JSON-like, app-facing' }, kind: 'source', note: { zh: 'User profile、購物車、聊天、agent session：每個物件自成一份文件，schema 隨 app 改。', en: 'User profiles, carts, chat, agent sessions: each object is one document and the schema changes with the app.' } },
        { id: 'kv', label: { zh: 'Key → 闊行', en: 'Key → wide rows' }, sub: { zh: '時序、feature、event', en: 'time series, features' }, kind: 'source', note: { zh: 'IoT 讀數、廣告競價 profile、ML feature、行情 tick：海量、稀疏、永遠用 key 攞。', en: 'IoT readings, ad-bidding profiles, ML features, market ticks: huge, sparse, always fetched by key.' } },
      ],
    },
    {
      label: { zh: '決定性問題', en: 'Deciding question' },
      nodes: [
        { id: 'q1', label: { zh: '一個 writer 夠', en: 'One writer is enough' }, sub: { zh: '跨 region 可以 asynchronous', en: 'async cross-region is OK' }, kind: 'neutral', note: { zh: '絕大部分企業 OLTP 都屬於呢一類。一部夠大嘅 primary 加 HA standby 已經足夠，跨 region disaster recovery 接受少量 data 損失（RPO 大過零）。', en: 'Most enterprise OLTP lives here. One large primary with an HA standby is enough, and cross-region disaster recovery can lose a little data (RPO above zero).' } },
        { id: 'q2', label: { zh: '寫入要 scale-out', en: 'Writes must scale out' }, sub: { zh: '或者零 RPO／99.999%', en: 'or zero RPO / 99.999%' }, kind: 'neutral', note: { zh: '三個原因任何一個成立：寫入或 data 量超過一部機；region 壞咗都唔可以失 data；或者連維護停機都唔接受。', en: 'Any one of three reasons: writes or data exceed one machine; a region can fail with no data loss; or even maintenance downtime is unacceptable.' } },
        { id: 'q3', label: { zh: 'App 直連、serverless', en: 'App-facing, serverless' }, sub: { zh: 'Traffic 未知或者好波動', en: 'unknown or spiky load' }, kind: 'neutral', note: { zh: '細 team、traffic 估唔到、要 real-time sync 同離線支援，唔想做 capacity 規劃。', en: 'Small team, unpredictable traffic, wants real-time sync and offline support, no capacity planning.' } },
        { id: 'q4', label: { zh: '海量 key 讀寫', en: 'Huge key throughput' }, sub: { zh: 'TB 至 PB、毫秒級', en: 'TB to PB, milliseconds' }, kind: 'neutral', note: { zh: '每秒幾萬至幾百萬次讀寫，access 模式一早知道，唔需要 join 或者跨行 transaction。', en: 'Tens of thousands to millions of operations per second, access patterns known up front, no joins or multi-row transactions needed.' } },
      ],
    },
    {
      label: { zh: 'Database', en: 'Database' },
      nodes: [
        { id: 'cloudsql', label: 'Cloud SQL', sub: { zh: '原裝 engine、最平', en: 'stock engines, cheapest' }, kind: 'store', note: { zh: '真 MySQL / PostgreSQL / SQL Server。Lift-and-shift 首選。寫入只可以 scale up。', en: 'Real MySQL / PostgreSQL / SQL Server. The lift-and-shift default. Writes only scale up.' } },
        { id: 'alloydb', label: 'AlloyDB', sub: { zh: 'PG + 效能 + HTAP', en: 'PG + speed + HTAP' }, kind: 'store', note: { zh: 'PostgreSQL 相容、separation of storage and compute、in-memory columnar engine。讀取可以 horizontal scaling，寫入仍然單一 primary。', en: 'PostgreSQL-compatible, disaggregated storage, in-memory columnar engine. Reads scale out; writes are still one primary.' } },
        { id: 'spanner', label: 'Spanner', sub: { zh: '分散式 SQL', en: 'distributed SQL' }, kind: 'store', note: { zh: '關係型 + 寫入 horizontal scaling + synchronous replication。代價係 schema 同 primary key 要重新設計。', en: 'Relational, with scale-out writes and synchronous replication. The price is redesigning schema and primary keys.' } },
        { id: 'firestore', label: 'Firestore', sub: { zh: 'serverless 文件庫', en: 'serverless documents' }, kind: 'store', note: { zh: '冇 instance；按讀、寫、刪嘅次數收費；強一致。', en: 'No instances; billed per read, write and delete; strongly consistent.' } },
        { id: 'bigtable', label: 'Bigtable', sub: { zh: 'wide-column', en: 'wide-column' }, kind: 'store', note: { zh: '一張按 row key 排序嘅巨型 map。唔係關係型 database。', en: 'One giant map sorted by row key. Not a relational database.' } },
      ],
    },
    {
      label: { zh: '收費單位同底價', en: 'Pricing unit and floor' },
      nodes: [
        { id: 'vcpu', label: { zh: 'vCPU + memory 鐘數', en: 'vCPU + RAM hours' }, sub: { zh: 'HA 計兩份', en: 'HA bills twice' }, kind: 'gov', note: { zh: 'Cloud SQL：shared-core 每月幾十美元起。AlloyDB：2 vCPU / 16 GiB 約 $227／月一個 node，HA 約 $455。[!fact]（按牌價計算）', en: 'Cloud SQL: shared-core from tens of dollars a month. AlloyDB: 2 vCPU / 16 GiB is about $227/month per node, about $455 with HA. [!fact] (arithmetic on list prices)' } },
        { id: 'node', label: { zh: 'Node 鐘數', en: 'Node hours' }, sub: { zh: '閒住都收錢', en: 'billed while idle' }, kind: 'gov', note: { zh: 'Spanner：100 PU Standard 約 $66／月，1 個 node 約 $657。Bigtable：1 個 node 約 $475／月。[!fact]（按牌價計算）', en: 'Spanner: 100 PU Standard is about $66/month, one node about $657. Bigtable: one node about $475/month. [!fact] (arithmetic on list prices)' } },
        { id: 'op', label: { zh: '每次操作', en: 'Per operation' }, sub: { zh: '底價 $0', en: 'floor is $0' }, kind: 'gov', note: { zh: 'Firestore Standard：讀 $0.03／10 萬份文件、寫 $0.09／10 萬。冇 traffic 就冇費用，但大 traffic 會貴過買 node。[!fact]', en: 'Firestore Standard: reads $0.03 per 100k documents, writes $0.09 per 100k. No traffic, no bill; but at high volume it costs more than buying nodes. [!fact]' } },
      ],
    },
  ],
  edges: [
    { from: 'rel', to: 'q1' }, { from: 'rel', to: 'q2' }, { from: 'doc', to: 'q3' }, { from: 'kv', to: 'q4' },
    { from: 'q1', to: 'cloudsql' }, { from: 'q1', to: 'alloydb' }, { from: 'q2', to: 'spanner' }, { from: 'q3', to: 'firestore' }, { from: 'q4', to: 'bigtable' },
    { from: 'cloudsql', to: 'vcpu' }, { from: 'alloydb', to: 'vcpu' }, { from: 'spanner', to: 'node' }, { from: 'bigtable', to: 'node' }, { from: 'firestore', to: 'op' },
  ],
  caption: { zh: '呢張圖係簡化：Spanner 都做到 key-value，Firestore Enterprise 都有 MongoDB 相容 API。但面試同見客，由呢四條問題開始最穩陣。[!conv]', en: 'This is a simplification: Spanner can also do key-value and Firestore Enterprise has a MongoDB-compatible API. But these four questions are the safest place to start in an interview or with a customer. [!conv]' },
};

/* ------------------------------------------------------------------ */
/* The interview answer shared by the AlloyDB and Spanner cards          */
/* ------------------------------------------------------------------ */

const SPANNER_VS_ALLOYDB = {
  zh: '**先講預設，再講三個觸發點，最後講代價。**\n\n預設係 AlloyDB：只要個 app 係 PostgreSQL 形狀（extension、PL/pgSQL、trigger、現成 ORM），而一部 primary 頂得住寫入，AlloyDB migration 成本最低，仲有 [[columnar-engine]] 同 99.99% SLA。\n\n以下任何一個成立，我會建議 Spanner：\n\n1. **寫入或者 data 量超過一部 primary**，或者團隊已經喺 app 層面自己做 sharding。AlloyDB 只可以 scaling 讀取。\n2. **Region 故障都要零 RPO，或者要 99.999%、連維護停機都唔接受**。AlloyDB 跨 region 係 asynchronous secondary cluster；Spanner 係同步 Paxos replication。\n3. **多個 region 嘅 user 要睇到同一個強一致嘅數**（分類帳、庫存、identity）。\n\n代價要講清楚：Spanner 要重新設計 schema 同 primary key（避免 [[hotspotting]]、用 [[interleaved-table]]），PostgreSQL interface 只係方言，stored procedure、trigger、任意 extension 要重寫；multi-region 嘅 node 價大約係 regional 嘅三倍。[!fact] 另外一句好有用：Spanner 唔一定要 global，**regional Spanner** 為咗 scale-out 寫入同零停機已經好常見。',
  en: "**Give the default, then the three triggers, then the price.**\n\nThe default is AlloyDB: if the application is PostgreSQL-shaped (extensions, PL/pgSQL, triggers, an existing ORM) and one primary can carry the writes, AlloyDB is the cheapest migration and adds the [[columnar-engine|columnar engine]] and a 99.99% SLA.\n\nI recommend Spanner when any one of these is true:\n\n1. **Writes or data outgrow a single primary**, or the team is already sharding in the application. AlloyDB scales reads only.\n2. **A region can fail with zero RPO, or the target is 99.999% with no maintenance downtime.** AlloyDB's cross-region secondaries are asynchronous; Spanner replicates synchronously with Paxos.\n3. **Users in several regions must see one strongly consistent truth** (ledgers, inventory, identity).\n\nBe explicit about the price: Spanner means redesigning the schema and primary keys (avoid [[hotspotting]], use [[interleaved-table|interleaved tables]]), its PostgreSQL interface is a dialect so stored procedures, triggers and arbitrary extensions are rewritten, and multi-region node prices are roughly three times regional. [!fact] One more useful line: Spanner does not have to be global; **regional Spanner** for scale-out writes and zero downtime is common.",
};

/* ------------------------------------------------------------------ */
/* Products                                                             */
/* ------------------------------------------------------------------ */

const cloudSql: Product = {
  id: 'cloud-sql',
  name: 'Cloud SQL',
  category: { zh: 'Managed 關係型 database （MySQL／PostgreSQL／SQL Server）', en: 'Managed relational database (MySQL / PostgreSQL / SQL Server)' },
  tagline: { zh: '原裝 engine，Google 幫你做 patch、backup、failover。Lift-and-shift 嘅預設選擇。', en: 'The stock engines, with Google doing patching, backups and failover. The lift-and-shift default.' },
  status: { zh: '有兩個 [[edition]]：**Enterprise**（SLA 99.95%，唔計維護）同 **Enterprise Plus**（99.99%，計埋維護）。Console 預設開 Enterprise Plus，API / gcloud 嘅預設就視乎 engine 版本，報價前要睇清楚。[!fact]', en: 'Two [[edition|editions]]: **Enterprise** (99.95% SLA, excluding maintenance) and **Enterprise Plus** (99.99%, including maintenance). The console defaults to Enterprise Plus while the API / gcloud default depends on the engine version, so check before quoting. [!fact]' },
  problem: { zh: '企業想用標準嘅 MySQL、PostgreSQL 或者 SQL Server，但唔想自己養 DBA 去做 patch、backup、replication 同 failover。因為 engine 係真嘅 community／Microsoft 版本，app 幾乎唔使改。', en: 'An enterprise wants standard MySQL, PostgreSQL or SQL Server without employing DBAs to patch, back up, replicate and fail over. Because the engine is the real community / Microsoft build, the application barely changes.' },
  before: { zh: '自己喺機房或者 VM 上面裝 database：半夜 patch、自己寫 backup script、failover 靠人手或者自己砌 cluster。database 一多，DBA 人手就係 bottleneck。', en: 'Installing the database on your own servers or VMs: patching at night, home-made backup scripts, failover by hand or by a cluster you built yourself. As the number of databases grows, DBA headcount becomes the bottleneck.' },
  how: { zh: '每個 instance 係**一部 primary VM** 加 network 磁碟（Persistent Disk 或 Hyperdisk）。\n\n- **HA（regional）**：喺第二個 zone 加一部 standby VM；磁碟係 regional disk，commit 回覆之前**同步**寫去兩個 zone。每秒 heartbeat 偵測故障，failover 後連線大約 60 秒先重新建立。[!fact]\n- **Read replica**：用 engine 原生嘅**asynchronous**replication，可以跨 region、可以串連。佢分擔讀取，唔會增加寫入能力。[!fact]\n- **寫入永遠唔可以 horizontal scaling**：只有一部 primary，唯一方法係加大機器（[[single-writer]]）。\n- **Enterprise Plus** 加咗：計劃性維護停頓少過一秒、local SSD **data cache**（官方話讀取最多快 4 倍）、35 日 [[point-in-time-recovery|PITR]]、managed read pool、進階 DR。[!fact]', en: "Each instance is **one primary VM** with network block storage (Persistent Disk or Hyperdisk).\n\n- **HA (regional)**: a standby VM in a second zone; the disk is a regional disk written **synchronously** to both zones before a commit is acknowledged. A per-second heartbeat detects failure, and connections take roughly 60 seconds to re-establish after failover. [!fact]\n- **Read replicas**: the engine's native **asynchronous** replication, optionally cross-region or cascading. They offload reads; they add no write capacity. [!fact]\n- **Writes never scale out**: there is one primary and the only lever is a bigger machine ([[single-writer|single writer]]).\n- **Enterprise Plus** adds sub-second planned-maintenance downtime, a local-SSD **data cache** (Google claims up to 4x reads), 35-day [[point-in-time-recovery|PITR]], managed read pools and advanced DR. [!fact]" },
  where: { zh: '佢係應用程式後面嘅 system of record：ERP、CRM、套裝軟件、內部系統、SaaS 每個租戶一個庫。downstream 通常用 [[datastream|Datastream]] 做 CDC 入 BigQuery，或者 BigQuery 用 federated query 讀佢嘅 read replica。', en: 'It is the system of record behind applications: ERP, CRM, packaged software, internal systems, a database per SaaS tenant. Downstream, [[datastream|Datastream]] usually replicates it into BigQuery by CDC, or BigQuery reads a read replica with a federated query.' },
  useWhen: [
    { zh: '一部機頂得住寫入量，而 app 需要**完全一樣**嘅 MySQL／PostgreSQL／SQL Server 行為（包括 vendor 認證嘅套裝軟件）。', en: 'One node can carry the writes and the app needs **exact** MySQL / PostgreSQL / SQL Server behaviour, including vendor-certified packaged software.' },
    { zh: '大量中小型 database 要統一管理。Airwallex 用四個 DBA 管 5,000 幾個 Cloud SQL database，達到 99.99%。[!fact]', en: 'Fleets of small and medium databases. Airwallex runs 5,000+ Cloud SQL databases with four DBAs at 99.99%. [!fact]' },
    { zh: 'MySQL 或者 SQL Server：AlloyDB 同 Spanner 都冇呢兩個 engine。', en: 'MySQL or SQL Server: neither AlloyDB nor Spanner offers those engines.' },
    { zh: '成本敏感嘅細 workload：三個關係型產品入面底價最低。', en: 'Cost-sensitive small workloads: the lowest floor of the three relational products.' },
  ],
  notWhen: [
    { zh: '寫入量超過一部機：最大 Enterprise Plus 係 128 vCPU / 864 GB（C4D 去到 192 vCPU / 1,512 GB），之後冇路。[!fact]', en: 'Writes beyond one machine: Enterprise Plus tops out at 128 vCPU / 864 GB (C4D up to 192 vCPU / 1,512 GB), and there is nowhere to go after that. [!fact]' },
    { zh: '要高過 99.99%，或者 region 故障要零 RPO：跨 region replica 係 asynchronous。用 Spanner。', en: 'More than 99.99%, or zero RPO on region failure: cross-region replicas are asynchronous. Use Spanner.' },
    { zh: '同一個 instance 上面做重型分析：會同 transaction 搶資源。用 AlloyDB 嘅 columnar engine 或者搬去 BigQuery。', en: 'Heavy analytics on the same instance: it fights the transactions for resources. Use AlloyDB’s columnar engine or move it to BigQuery.' },
    { zh: '想帶自己嘅 SQL Server licence：Cloud SQL 唔支援 BYOL，licence 按 core-hour 另計。[!fact]', en: 'Bringing your own SQL Server licence: Cloud SQL has no BYOL; the licence is billed per core-hour. [!fact]' },
  ],
  alternatives: [
    { name: 'AlloyDB', note: { zh: 'PostgreSQL 而要更高 throughput、更快 failover、HTAP 或者 vector search。底價較高，冇 MySQL／SQL Server。', en: 'For PostgreSQL that needs more throughput, faster failover, HTAP or vector search. Higher floor; no MySQL / SQL Server.' } },
    { name: 'Spanner', note: { zh: '寫入要 horizontal scaling 或者要跨 region 同步。要重寫 schema。', en: 'When writes must scale out or replication must be synchronous across regions. Needs a schema rewrite.' } },
    { name: 'Amazon RDS / Azure SQL Database', note: { zh: '對應產品。客人已經喺 AWS 或者 Azure，database 通常跟住 app 留喺嗰邊。[!assume]', en: 'The equivalents. If the customer is already on AWS or Azure, the database usually stays next to the application. [!assume]' } },
    { name: 'Self-managed on Compute Engine / GKE', note: { zh: '要用 Cloud SQL 唔支援嘅版本、extension 或者 OS 級設定先會揀，代價係自己做運維。', en: 'Only when you need a version, extension or OS-level setting Cloud SQL does not support; the cost is doing the operations yourself.' } },
  ],
  pricing: { zh: '牌價（us-central1，MySQL／PostgreSQL）[!fact]：\n\n- Enterprise：vCPU **$0.0413／小時**、memory **$0.007／GiB／小時**；**HA 兩樣都雙倍**。\n- Enterprise Plus（N2）：vCPU $0.0537、memory $0.0091；HA 雙倍。\n- SSD 約 $0.17／GiB／月（HA 約 $0.34）；backup 約 $0.08／GiB／月。\n- CUD：1 年平 25%、3 年平 52%。\n- SQL Server licence 另計（每 core-hour：Enterprise $0.47、Standard $0.13），最少 4 core，CUD 唔適用於 licence。\n\n例子（按牌價計）：4 vCPU / 16 GiB Enterprise HA ≈ $0.554／小時 ≈ **$405／月**，未計 storage。', en: 'List prices (us-central1, MySQL / PostgreSQL) [!fact]:\n\n- Enterprise: vCPU **$0.0413/hour**, memory **$0.007/GiB-hour**; **HA doubles both**.\n- Enterprise Plus (N2): vCPU $0.0537, memory $0.0091; HA doubles.\n- SSD about $0.17/GiB-month (about $0.34 with HA); backups about $0.08/GiB-month.\n- CUDs: 25% off for 1 year, 52% off for 3 years.\n- SQL Server licences are extra (per core-hour: Enterprise $0.47, Standard $0.13), 4-core minimum, and CUDs do not apply to licences.\n\nExample (arithmetic on list): 4 vCPU / 16 GiB Enterprise HA ≈ $0.554/hour ≈ **$405/month** before storage.' },
  googleMoney: { zh: 'Google 收嘅係 **vCPU 鐘數 + memory GiB 鐘數**（HA 即係雙倍）、storage、backup，SQL Server 再加 licence。Instance 開住就收錢，同 traffic 無關，所以係穩定嘅「底層 consumption」。更大嘅價值係落地之後：data 入咗 Google Cloud，下一步就係 Datastream → BigQuery → AI。[!assume]', en: 'Google bills **vCPU-hours plus memory GiB-hours** (doubled for HA), storage and backups, plus licences for SQL Server. An instance bills while it is up regardless of traffic, so it is steady base consumption. The larger prize comes after landing: once the data is on Google Cloud, the next steps are Datastream → BigQuery → AI. [!assume]' },
  partnerMoney: { zh: 'SI 喺 Cloud SQL 賺嘅係**量**唔係深度 [!conv]：\n\n- **migration 工廠**：幾十至幾百個 MySQL／PostgreSQL／SQL Server 用 [[database-migration-service|DMS]] 做同質 migration （工具免費，收嘅係評估、切換演練同測試嘅人工）。通常按每個 database 或者每一波報 fixed price。\n- **SQL Server 整合**：版本升級、licence 優化、退役舊機。\n- **Managed database operations**：監控、patch 視窗、DR 演練嘅月費 contract，gross margin 穩定。\n- Google 有 Partner Services Funds funding partner delivery 嘅 migration 類服務 [!fact]；比例同審批條件冇公開，唔好估數。', en: 'An SI earns from **volume**, not depth, on Cloud SQL [!conv]:\n\n- **Migration factories**: tens to hundreds of MySQL / PostgreSQL / SQL Server databases moved with [[database-migration-service|DMS]] homogeneous migrations (the tool is free; the fee is for assessment, cutover rehearsal and testing). Usually fixed price per database or per wave.\n- **SQL Server consolidation**: version upgrades, licence optimisation, retiring old hosts.\n- **Managed database operations**: monthly contracts for monitoring, patch windows and DR drills, with steady margin.\n- Google has Partner Services Funds for partner-delivered migration services [!fact]; percentages and approval rules are not public, so do not guess them.' },
  pitch: {
    cfo: { zh: '同一個 engine、同一個 app，但唔使再為 patch 同 failover 養一隊人。Airwallex 用四個 DBA 管五千幾個 database。成本係可預計嘅 vCPU 同 memory 鐘數，承諾一年或者三年仲可以平 25% 至 52%。', en: "Same engine, same application, without a team dedicated to patching and failover. Airwallex runs more than five thousand databases with four DBAs. The cost is predictable vCPU and memory hours, and a one- or three-year commitment takes 25 to 52 percent off list." },
    cto: { zh: '佢係原裝 MySQL、PostgreSQL、SQL Server，所以 migration 風險最低。HA 係跨 zone 同步磁碟加 standby；Enterprise Plus 做到 99.99% 連維護計埋，計劃性停頓少過一秒。老實講，佢嘅上限係一部機：寫入超過咗，就要傾 AlloyDB 或者 Spanner。', en: "It is stock MySQL, PostgreSQL and SQL Server, so migration risk is the lowest you can get. HA is a synchronously replicated regional disk with a standby in a second zone; Enterprise Plus gives 99.99 percent including maintenance with sub-second planned downtime. The honest limit is one machine: once writes outgrow it, we talk about AlloyDB or Spanner." },
    cdo: { zh: '將 operational database 搬入 Cloud SQL，等於將 data 放到 BigQuery 隔離。Datastream 可以近乎 real-time 咁將改動 replication 入 BigQuery，唔使再等每晚 batch，亦唔會拖慢 transaction 系統。', en: "Moving operational databases onto Cloud SQL puts the data next door to BigQuery. Datastream replicates changes into BigQuery in near real time, so analytics stops waiting for the nightly batch and never slows the transaction system." },
  },
  interviewQs: [
    { q: { zh: 'Cloud SQL 嘅 HA 同 read replica 有咩分別？', en: 'What is the difference between Cloud SQL HA and a read replica?' }, a: { zh: 'HA 係為**availability**：第二個 zone 有 standby，磁碟同步寫兩個 zone，所以 zone 故障零 data 損失，但 standby 唔接受 query。Read replica 係為**讀取 scaling 同跨 region DR**：非 synchronous replication，可能有 lag，promote 嘅時候可能失少量 data。兩樣都唔會增加寫入能力。[!fact]', en: 'HA is for **availability**: a standby in a second zone with the disk written synchronously to both zones, so a zone failure loses no data, but the standby serves no queries. A read replica is for **read scaling and cross-region DR**: asynchronous, possibly lagging, and promotion can lose a little data. Neither adds write capacity. [!fact]' } },
    { q: { zh: 'Enterprise 同 Enterprise Plus 點揀？', en: 'How do you choose between Enterprise and Enterprise Plus?' }, a: { zh: '睇停機容忍度。Enterprise 嘅 99.95% **唔計維護**，計劃性操作要停幾分鐘；Enterprise Plus 係 99.99% **計埋維護**，停頓少過一秒，加 data cache 同 35 日 PITR。Dev／內部系統用 Enterprise；對外收錢嘅系統用 Enterprise Plus。Global Payments 就係用佢做到 RTO 少過一分鐘、零 RPO。[!fact]', en: 'By tolerance for downtime. Enterprise’s 99.95% **excludes maintenance** and planned operations take minutes; Enterprise Plus is 99.99% **including maintenance** with sub-second pauses, plus the data cache and 35-day PITR. Enterprise for dev and internal systems; Enterprise Plus for anything revenue-facing. Global Payments reports under one minute RTO and zero RPO on it. [!fact]' } },
    { q: { zh: '「Cloud SQL Enterprise Plus 即係平價版 AlloyDB」啱唔啱？', en: 'Is “Cloud SQL Enterprise Plus is AlloyDB lite” correct?' }, a: { zh: '唔啱。Enterprise Plus 係喺**原裝 engine 同單機 storage architecture**上面改善 availability 同 I/O；AlloyDB 係將 storage 層重寫成 log store + log processing service + block storage，所以 read node 唔使自己一份 data，仲有 columnar engine。兩者相同嘅地方係：都只有一個 writer。', en: 'No. Enterprise Plus improves availability and I/O on the **stock engine and single-node storage design**; AlloyDB rewrites the storage layer as a log store, a log processing service and block storage, so read nodes need no copy of the data, and adds a columnar engine. What they share is exactly one writer.' } },
    { q: { zh: '點知個客人已經超出 Cloud SQL 嘅範圍？', en: 'How do you tell a customer has outgrown Cloud SQL?' }, a: { zh: '四個訊號 [!conv]：已經用到最大機型而 CPU 仍然長期高；replica lag 追唔切；團隊開始喺 app 入面自己分庫；或者業務要求 region 故障零 RPO。前兩個先睇 AlloyDB（同樣係 PostgreSQL）；後兩個係 Spanner 嘅題目。', en: 'Four signals [!conv]: already on the largest machine with CPU still pinned; replica lag that never catches up; the team starts sharding in the application; or the business demands zero RPO on region failure. The first two point to AlloyDB (still PostgreSQL); the last two are Spanner conversations.' } },
  ],
  sources: [
    src('Cloud SQL pricing', 'https://cloud.google.com/sql/pricing'),
    src('Cloud SQL editions', 'https://docs.cloud.google.com/sql/docs/editions-intro'),
    src('Cloud SQL high availability', 'https://docs.cloud.google.com/sql/docs/mysql/high-availability'),
    src('Cloud SQL replication (PostgreSQL)', 'https://docs.cloud.google.com/sql/docs/postgres/replication'),
    src('Cloud SQL SLA', 'https://cloud.google.com/sql/sla'),
    src('Cloud SQL quotas and limits', 'https://docs.cloud.google.com/sql/docs/quotas'),
    src('Customer: Airwallex on Cloud SQL', 'https://cloud.google.com/customers/airwallex-cloudsql'),
    src('Customer: Global Payments on Cloud SQL', 'https://cloud.google.com/blog/topics/financial-services/how-global-payments-built-a-resilient-architecture-for-scale-with-cloud-sql'),
  ],
};

const alloyDb: Product = {
  id: 'alloydb',
  name: 'AlloyDB for PostgreSQL',
  category: { zh: '雲原生 PostgreSQL 相容 database', en: 'Cloud-native PostgreSQL-compatible database' },
  tagline: { zh: 'PostgreSQL 相容，但 storage 層重新設計：更高 throughput、更快恢復、內置 HTAP 同 vector search。寫入仍然係單一 primary。', en: 'PostgreSQL-compatible with a redesigned storage layer: more throughput, faster recovery, built-in HTAP and vector search. Writes are still a single primary.' },
  status: { zh: '**AlloyDB Omni** 係可以下載嘅版本（機房、其他雲、手提電腦），有 columnar engine 同 AlloyDB AI，但冇雲上面嘅分離式 storage 層。**AlloyDB Express**（Preview）係 scale-to-zero 嘅細 instance，最多 20 GB。NL→SQL extension `alloydb_ai_nl` 仍然係 Preview。[!fact]', en: '**AlloyDB Omni** is the downloadable build (data centre, other clouds, laptop) with the columnar engine and AlloyDB AI but without the cloud service’s disaggregated storage layer. **AlloyDB Express** (Preview) is a scale-to-zero small instance, 20 GB maximum. The NL-to-SQL extension `alloydb_ai_nl` is still Preview. [!fact]' },
  problem: { zh: '企業想離開 Oracle 或者 SQL Server 嘅 licence，轉去 open source 嘅 PostgreSQL，但擔心原裝 PostgreSQL 喺效能、availability 同分析能力上面唔夠「商業級」。AlloyDB 就係答呢個擔心，亦係 Google 對 Aurora PostgreSQL 嘅回應。', en: 'Enterprises want to leave Oracle or SQL Server licensing for open PostgreSQL, but worry that stock PostgreSQL is not “commercial grade” on performance, availability and analytics. AlloyDB answers that worry, and it is Google’s response to Aurora PostgreSQL.' },
  before: { zh: '兩條路：繼續畀 Oracle licence 同 Exadata 錢；或者用原裝 PostgreSQL，再自己加 read replica（每個一份完整 data）、另外起一個分析庫、另外起一個 vector 庫，中間用 ETL 駁住。', en: 'Two paths: keep paying for Oracle licences and Exadata; or run stock PostgreSQL and bolt on read replicas (each a full copy), a separate analytics database and a separate vector store, stitched together with ETL.' },
  how: { zh: '重點係**compute 同 storage 分離**（[[disaggregated-storage]]）。下面個互動圖逐步行一次。\n\n- 一個 **cluster** 有一個 **primary instance**（唯一 writer；HA = 兩個 zone 各一個 node）同可選嘅 [[read-pool|read pool]]（每個 cluster 最多 20 個 read node）。[!fact]\n- Commit 時 primary 只將 WAL 同步寫入 **regional log store**；[[log-processing-service|log processing service]] 喺背景將 WAL 重播成 block，放入跨 zone 嘅 **block storage**。Primary 唔使寫 full page，read node 唔使自己一份 data。[!fact]\n- [[columnar-engine|Columnar engine]]：喺**memory**入面嘅 columnar replica （預設用 30% RAM），自動揀 column，加速 scan、join、aggregate。官方話分析 query 最多快 100 倍、OLTP 比原裝 PostgreSQL 快 4 倍以上（vendor 數字）。[!fact]\n- **AlloyDB AI**：`vector`（pgvector 相容）、[[scann|ScaNN]] index、SQL 入面直接 call model 嘅 AI functions。\n- 跨 region：最多 5 個**asynchronous** secondary cluster，可以 promote。[!fact]', en: "The core idea is **separating compute from storage** ([[disaggregated-storage|disaggregated storage]]). The interactive diagram below walks through it.\n\n- A **cluster** has one **primary instance** (the only writer; HA = one node in each of two zones) and optional [[read-pool|read pools]] (up to 20 read nodes per cluster). [!fact]\n- At commit the primary synchronously persists only WAL to a **regional log store**; the [[log-processing-service|log processing service]] replays WAL into blocks in zone-tolerant **block storage** in the background. The primary writes no full pages and read nodes hold no copy of the data. [!fact]\n- [[columnar-engine|Columnar engine]]: an **in-memory** columnar copy (30% of RAM by default) with automatic column selection, accelerating scans, joins and aggregates. Google claims up to 100x for analytics and more than 4x standard PostgreSQL for OLTP (vendor figures). [!fact]\n- **AlloyDB AI**: `vector` (pgvector-compatible), the [[scann|ScaNN]] index, and AI functions that call models from SQL.\n- Cross-region: up to 5 **asynchronous** secondary clusters, promotable. [!fact]" },
  widget: 'products/alloydb-arch',
  where: { zh: '核心業務系統嘅 system of record：訂單管理、核心銀行周邊、風險計算、SaaS 後端。佢同時係「離開 Oracle」專案嘅目的地，亦係 RAG／agent 應用放 transaction data 同 vector 嘅地方。downstream 一樣用 Datastream 入 BigQuery（AlloyDB → BigQuery 每月有 100 GiB CDC 免費額度）。[!fact]', en: 'The system of record for core business systems: order management, core-banking periphery, risk calculation, SaaS backends. It is also the landing zone for “leave Oracle” programmes and the place RAG / agent applications keep transactional data next to vectors. Downstream it feeds BigQuery through Datastream (AlloyDB → BigQuery has a 100 GiB/month free CDC tier). [!fact]' },
  useWhen: [
    { zh: 'PostgreSQL app 需要比 Cloud SQL 更高嘅 throughput、更多 read node、更短嘅 failover 同維護停頓。', en: 'A PostgreSQL application that needs more throughput, more read nodes and shorter failover and maintenance pauses than Cloud SQL.' },
    { zh: '**離開 Oracle**：DMS 支援 Oracle → AlloyDB 嘅異質 migration，連 Gemini 輔助嘅 schema 同 code transformation。[!fact]', en: '**Leaving Oracle**: DMS supports heterogeneous Oracle → AlloyDB migration with Gemini-assisted schema and code conversion. [!fact]' },
    { zh: '同一份熱 data 上面要 transaction 加營運分析（[[htap|HTAP]]）。Apex Fintech 用佢將 margin 計算加快 50%，10 萬個帳戶嘅風險大約一分鐘計完，唔使另外起分析系統。[!fact]', en: 'Transactions plus operational analytics on the same hot data ([[htap|HTAP]]). Apex Fintech made margin calculations 50% faster and computes risk for 100,000 accounts in about a minute with no separate analytics system. [!fact]' },
    { zh: 'Vector／混合搜尋要同 transaction data 放埋一齊，用 SQL join。', en: 'Vector or hybrid search that must sit beside transactional data and join in SQL.' },
    { zh: '要喺機房或者其他雲行同一個 engine （Omni）。', en: 'The same engine must also run on-premises or in another cloud (Omni).' },
  ],
  notWhen: [
    { zh: '**寫入要超過一部 primary**，或者要跨 region synchronous replication、99.999%：呢啲係 Spanner 嘅範圍。AlloyDB 唔係分散式 SQL。', en: '**Writes beyond one primary**, synchronous cross-region replication, or 99.999%: that is Spanner territory. AlloyDB is not distributed SQL.' },
    { zh: '好細或者試驗性嘅 workload：2 vCPU HA 已經約 $455／月，Cloud SQL 平好多。', en: 'Tiny or experimental workloads: 2 vCPU with HA is already about $455/month; Cloud SQL is far cheaper.' },
    { zh: 'MySQL 或者 SQL Server app：冇呢兩個 engine。', en: 'MySQL or SQL Server applications: those engines are not offered.' },
    { zh: '想用 columnar engine 代替 data warehouse：佢受 RAM 限制，適合熱 data，唔適合 PB 級歷史。', en: 'Replacing a warehouse with the columnar engine: it is bounded by RAM and suits hot data, not petabytes of history.' },
  ],
  alternatives: [
    { name: 'Cloud SQL for PostgreSQL', note: { zh: '未改過嘅 community PostgreSQL，細規模平好多。唔需要額外效能或者 HTAP 就用佢。', en: 'Unmodified community PostgreSQL and much cheaper at small scale. Use it when the extra performance or HTAP is not needed.' } },
    { name: 'Spanner (PostgreSQL interface)', note: { zh: '寫入 horizontal scaling 同跨 region 同步。但只係 PostgreSQL 方言，要改 code。', en: 'Scale-out writes and synchronous cross-region replication. But it is only a PostgreSQL dialect, so code changes.' } },
    { name: 'Amazon Aurora PostgreSQL', note: { zh: '同一個概念（storage 分離）。Aurora 裝機量、工具同人才遠多過 AlloyDB，仲有 MySQL 版；AlloyDB 冇逐次 I/O 收費（Aurora Standard 每百萬次 I/O 收 $0.20），多咗 columnar engine 同 Omni。[!fact] 客人喺 AWS 就預設 Aurora。', en: 'The same idea (separated storage). Aurora has a far larger installed base, tooling and talent pool, plus a MySQL flavour; AlloyDB has no per-I/O charge (Aurora Standard bills $0.20 per million I/Os) and adds the columnar engine and Omni. [!fact] On AWS, Aurora is the default.' } },
    { name: 'Azure HorizonDB / Azure Database for PostgreSQL', note: { zh: 'Microsoft 嘅 PostgreSQL 選擇；HorizonDB 係 Microsoft 新出嘅分散式 Postgres，已經 GA。[!fact] 客人以 Microsoft 為標準就會係首選。', en: 'Microsoft’s PostgreSQL options; HorizonDB is Microsoft’s new distributed Postgres and is GA. [!fact] The default in a Microsoft-standardised shop.' } },
  ],
  pricing: { zh: '牌價（us-central1）[!fact]：\n\n- vCPU **$0.06608／小時**、memory **$0.0112／GiB／小時**（1 年 CUD $0.04956／$0.0084；3 年 $0.0317184／$0.005376）。\n- Storage 約 **$0.30／GiB／月**，按實際 usage 計，**成個 cluster 共用只計一份**；冇逐次 I/O 收費。\n- Backup 約 $0.10／GiB／月。\n- HA primary 計兩個 node；每個 read node 另計。\n\n例子（按牌價計）：2 vCPU / 16 GiB ≈ $0.311／小時 ≈ **$227／月一個 node**，HA ≈ **$455／月**。Express（Preview）：$0.115／CU／小時。', en: 'List prices (us-central1) [!fact]:\n\n- vCPU **$0.06608/hour**, memory **$0.0112/GiB-hour** (1-year CUD $0.04956 / $0.0084; 3-year $0.0317184 / $0.005376).\n- Storage about **$0.30/GiB-month**, billed on use and **shared by the whole cluster, billed once**; no per-I/O charges.\n- Backups about $0.10/GiB-month.\n- An HA primary bills two nodes; each read node bills separately.\n\nExample (arithmetic on list): 2 vCPU / 16 GiB ≈ $0.311/hour ≈ **$227/month per node**, ≈ **$455/month** with HA. Express (Preview): $0.115 per CU-hour.' },
  googleMoney: { zh: 'Google 收 **vCPU 鐘數 + memory GiB 鐘數**（primary、standby、每個 read node 都計）加 storage GiB。同規格嘅 unit price 高過 Cloud SQL，而客人會因為 read pool 同 columnar engine（食 RAM）而開大機，所以每個 workload 嘅 consumption 明顯高過 Cloud SQL。戰略上，每一個 Oracle migration 都係將本來畀 Oracle 嘅 licence 預算變成 Google Cloud consumption。[!assume]', en: 'Google bills **vCPU-hours and memory GiB-hours** (for the primary, the standby and every read node) plus storage GiB. The unit price is above Cloud SQL for the same shape, and customers size up for read pools and the RAM-hungry columnar engine, so consumption per workload is noticeably higher than Cloud SQL. Strategically, every Oracle migration converts budget that went to Oracle licences into Google Cloud consumption. [!assume]' },
  partnerMoney: { zh: 'AlloyDB 係 database 入面 SI 服務含量最高嘅之一，因為 **Oracle migration 唔係搬 data，係改 code** [!conv]：\n\n- **評估**（2 至 6 星期）：盤點 PL/SQL、package、trigger、Oracle 專有功能，出 migration 難度同商業論證。\n- **Schema 同 code transformation**：PL/SQL → PL/pgSQL、改 app 嘅 SQL、效能調校。DMS 同 Gemini 做到一部分，剩低最難嗰啲就係 SI 嘅人工。\n- **測試同切換**：對數、平行運行、回滾方案，通常係成個專案最大嘅工時。\n- **AlloyDB AI 應用**：喺 transaction data 隔離做 RAG、語義搜尋。\n- 之後接 **managed operations** 月費。\n\n商業論證通常用「慳返嘅 Oracle licence 同維護費」去抵銷 migration 服務費，呢個數要客人自己嘅 contract 先計到。', en: 'AlloyDB carries some of the highest SI services content of any database, because **an Oracle migration is a code change, not a data copy** [!conv]:\n\n- **Assessment** (2 to 6 weeks): inventory PL/SQL, packages, triggers and Oracle-only features; produce difficulty ratings and the business case.\n- **Schema and code conversion**: PL/SQL → PL/pgSQL, application SQL changes, performance tuning. DMS and Gemini handle part of it; the hard remainder is SI labour.\n- **Testing and cutover**: reconciliation, parallel run, rollback plan; usually the largest block of hours.\n- **AlloyDB AI applications**: RAG and semantic search beside the transactional data.\n- Then a monthly **managed operations** contract.\n\nThe business case usually offsets the services fee with avoided Oracle licence and support cost, a number only the customer’s own contract can supply.' },
  pitch: {
    cfo: { zh: '你而家每年畀 Oracle 嘅 licence 同維護費，轉去 AlloyDB 之後變成按 usage 計嘅 compute 同 storage，冇 licence，冇逐次 I/O 收費。migration 係一次性投資，我哋會用你自己嘅 contract 數字計 payback period。', en: "What you pay Oracle every year in licences and support becomes compute and storage you pay for by use, with no licence and no per-I/O charges. The migration is a one-off investment, and we will calculate the payback from your own contract numbers." },
    cto: { zh: '佢係 PostgreSQL 相容，所以你嘅 extension、driver 同 ORM 繼續用得。唔同嘅係 storage 層：primary 只寫 log，read node 共用同一份 storage，所以加 read node 快、恢復快，維護停頓通常少過一秒。要清楚一點：寫入仍然係一部 primary；如果你需要寫入 horizontal scaling，嗰個係 Spanner。', en: "It is PostgreSQL-compatible, so your extensions, drivers and ORM keep working. What differs is the storage layer: the primary writes only the log and read nodes share one copy of storage, so adding read capacity is fast, recovery is fast, and maintenance pauses are typically under a second. One thing to be clear about: writes are still one primary. If you need write scale-out, that is Spanner." },
    cdo: { zh: '好多「營運 report」其實唔使等 data warehouse：columnar engine 可以喺 transaction data 上面直接做分析，data 係 real-time 嘅。vector search 亦喺同一個 database，AI 應用可以用 SQL 將客戶資料同語義搜尋 join 埋。歷史同跨系統分析仍然去 BigQuery。', en: "A lot of operational reporting does not need to wait for the warehouse: the columnar engine runs analytics directly on the transactional data, so the numbers are live. Vector search lives in the same database, so an AI application can join customer records with semantic search in SQL. History and cross-system analysis still belong in BigQuery." },
  },
  interviewQs: [
    { q: { zh: '幾時你會建議 Spanner 而唔係 AlloyDB？', en: 'When would you recommend Spanner instead of AlloyDB?' }, a: SPANNER_VS_ALLOYDB },
    { q: { zh: 'AlloyDB 係咪可以 horizontal scaling？', en: 'Does AlloyDB scale horizontally?' }, a: { zh: '**讀取可以，寫入唔可以。** Read pool 最多 20 個 node，因為共用 storage 所以加 node 快兼唔加 storage 成本。但成個 cluster 只有一個 primary 接受寫入，要更多寫入能力只可以加大部機（最大 288 vCPU / 2,232 GiB）。跨 region 嘅 secondary cluster 係 asynchronous。講「AlloyDB scales horizontally」而唔加「for reads」係 L100 嘅錯。[!fact]', en: '**Reads yes, writes no.** Read pools go up to 20 nodes, and because storage is shared a new node is fast to add and costs no extra storage. But one primary takes every write, and more write capacity means a bigger machine (up to 288 vCPU / 2,232 GiB). Cross-region secondary clusters are asynchronous. Saying “AlloyDB scales horizontally” without “for reads” is an L100 mistake. [!fact]' } },
    { q: { zh: 'AlloyDB 同 Aurora PostgreSQL 有咩實際分別？', en: 'What actually differs between AlloyDB and Aurora PostgreSQL?' }, a: { zh: 'Architecture 概念相似（compute 同 storage 分離、log 為中心）。AlloyDB 嘅分別：冇逐次 I/O 收費、in-memory columnar engine 做 HTAP、ScaNN vector index、Omni 可以喺任何地方行。Aurora 嘅優勢：裝機量、ecosystem 同人才大得多，有 MySQL 版同 serverless 選項。[!fact] 老實結論：客人喺 AWS 就係 Aurora；AlloyDB 贏喺 Google Cloud 上面嘅 Oracle／PostgreSQL 現代化同 HTAP 需求。', en: 'The architectural idea is similar (compute separated from storage, log-centric). AlloyDB’s differences: no per-I/O charges, the in-memory columnar engine for HTAP, the ScaNN vector index, and Omni to run anywhere. Aurora’s advantages: a far larger installed base, ecosystem and talent pool, a MySQL flavour and serverless options. [!fact] The honest conclusion: on AWS it is Aurora; AlloyDB wins Oracle / PostgreSQL modernisation on Google Cloud and HTAP needs.' } },
    { q: { zh: 'Columnar engine 可唔可以代替 BigQuery？', en: 'Can the columnar engine replace BigQuery?' }, a: { zh: '唔可以，佢哋解決唔同問題。Columnar engine 係 memory 入面嘅加速器，大細受 RAM 限制，適合熱 data 上面嘅營運分析（今日嘅訂單、real-time 風險）。BigQuery 係 separation of storage and compute 嘅 serverless 倉，適合多年歷史、跨系統 join 同 PB 級 scan。正確講法係：columnar engine **減少**咗一部分要搬去倉先答到嘅問題。', en: 'No; they solve different problems. The columnar engine is an in-memory accelerator sized by RAM, right for operational analytics on hot data (today’s orders, live risk). BigQuery is a serverless warehouse with separated storage and compute, right for years of history, cross-system joins and petabyte scans. The accurate line: the columnar engine **reduces** the set of questions that had to wait for the warehouse.' } },
    { q: { zh: 'Oracle 遷去 AlloyDB，最大風險喺邊？', en: 'Where is the biggest risk in an Oracle-to-AlloyDB migration?' }, a: { zh: '唔係搬 data，係**database 入面嘅業務邏輯**：PL/SQL package、trigger、Oracle 專有語法同功能，仲有靠 Oracle 行為嘅 app SQL。工具（DMS 加 Gemini transformation）做到大部分機械式 transformation，但剩低嗰部分決定工期 [!conv]。所以要先做評估，按難度分波，唔好一開始就報 fixed price。另外 DMS 唔支援 Oracle Autonomous Database 做來源。[!fact]', en: 'Not moving data but the **business logic inside the database**: PL/SQL packages, triggers, Oracle-only syntax and features, and application SQL that relies on Oracle behaviour. Tooling (DMS with Gemini conversion) handles most mechanical conversion, but the remainder sets the timeline [!conv]. So assess first, wave by difficulty, and do not open with a fixed price. Also, DMS does not support Oracle Autonomous Database as a source. [!fact]' } },
  ],
  sources: [
    src('AlloyDB pricing', 'https://cloud.google.com/alloydb/pricing'),
    src('AlloyDB overview', 'https://docs.cloud.google.com/alloydb/docs/overview'),
    src('AlloyDB intelligent, scalable storage (architecture blog)', 'https://cloud.google.com/blog/products/databases/alloydb-for-postgresql-intelligent-scalable-storage'),
    src('AlloyDB columnar engine', 'https://docs.cloud.google.com/alloydb/docs/columnar-engine/about'),
    src('AlloyDB cross-region replication', 'https://docs.cloud.google.com/alloydb/docs/cross-region-replication/about-cross-region-replication'),
    src('AlloyDB ScaNN index', 'https://docs.cloud.google.com/alloydb/docs/ai/create-scann-index'),
    src('AlloyDB SLA', 'https://cloud.google.com/alloydb/sla'),
    src('AlloyDB quotas', 'https://docs.cloud.google.com/alloydb/quotas'),
    src('AlloyDB Omni overview', 'https://docs.cloud.google.com/alloydb/omni/docs/overview'),
    src('Database Migration Service: supported databases', 'https://docs.cloud.google.com/database-migration/docs/supported-databases'),
    src('Amazon Aurora pricing (I/O charge)', 'https://aws.amazon.com/rds/aurora/pricing/'),
    src('Customer: Urban Outfitters moves Sterling OMS to AlloyDB', 'https://cloud.google.com/blog/products/databases/urban-outfitters-moves-sterling-oms-to-alloydb-for-postgresql/'),
    src('Customer: Apex Fintech on AlloyDB Omni', 'https://cloud.google.com/blog/products/databases/alloydb-omni-secure-hybrid-database-modernization-for-finance'),
    src('Customer: Cynergy Bank', 'https://cloud.google.com/customers/cynergy-bank'),
  ],
};

const spanner: Product = {
  id: 'spanner',
  name: 'Spanner',
  category: { zh: '分散式 SQL database', en: 'Distributed SQL database' },
  tagline: { zh: '關係型、強一致，而**寫入可以 horizontal scaling**；zone 或者 region 壞咗都零 RPO，唔使自己 sharding 或者 failover。', en: 'Relational and strongly consistent, with **writes that scale horizontally**; survives zone or region loss with zero RPO and no manual sharding or failover.' },
  status: { zh: '2024 年 9 月起分三個 [[edition]]：**Standard**（只限 regional）、**Enterprise**（加 Graph、全文搜尋、vector search、columnar engine、managed autoscaler）、**Enterprise Plus**（加 multi-region／dual-region）。Columnar engine 已經 GA（2026 年 4 月）；**Spanner Omni**（可下載版）2026-09-30 GA；geo-partitioning 仍然係 Preview。SLA 文件仲會見到舊名「Cloud Spanner」。[!fact]', en: 'Three [[edition|editions]] since September 2024: **Standard** (regional only), **Enterprise** (adds Graph, full-text search, vector search, columnar engine, managed autoscaler) and **Enterprise Plus** (adds multi-region / dual-region). The columnar engine is GA (April 2026); **Spanner Omni** (downloadable) went GA on 2026-09-30; geo-partitioning is still Preview. The SLA text still says “Cloud Spanner”. [!fact]' },
  problem: { zh: '當一個關係型 database 嘅寫入量或者 data 量超過一部機，傳統做法係 sharding：將 data 分去多個庫，由 app 自己決定去邊個、自己處理跨庫 transaction 同搬 shard。Spanner 令你保留 SQL 同 ACID，但由 database 自己做分片、replication 同 failover。', en: 'When a relational database outgrows one machine in writes or data, the traditional answer is sharding: split the data across databases and let the application route, handle cross-shard transactions and rebalance. Spanner keeps SQL and ACID while the database itself does the splitting, replication and failover.' },
  before: { zh: '三揀一：(1) 自己 shard MySQL／PostgreSQL，跨 shard transaction 同擴容都係工程噩夢；(2) 轉用 NoSQL，換到 scaling 性但放棄 join 同跨行 transaction，將 consistency 問題推返畀 app；(3) 買更大嘅 Oracle RAC／Exadata。銀行嘅跨 data 中心災備通常係 asynchronous，切換要人手，仲可能失 data。', en: 'Pick one of three: (1) shard MySQL / PostgreSQL yourself, with cross-shard transactions and resizing as engineering nightmares; (2) move to NoSQL and trade joins and multi-row transactions for scale, pushing consistency problems back into the application; (3) buy a bigger Oracle RAC / Exadata. Cross-data-centre DR at banks was typically asynchronous, switched by hand, and could lose data.' },
  how: { zh: '- **[[split|Split]]**：表按 primary key 排序，自動切成連續 key 範圍嘅 split；Spanner 會按負載同大細自動再切同搬。[!fact]\n- **[[paxos|Paxos]]**：每個 split 有自己一組 replica，每次寫入要多數 replica 投票同意先算 commit，所以壞一個 zone（或者 multi-region 壞一個 region）唔會失 data。跨 split 嘅 transaction 用 two-phase commit（按 Spanner 論文）。[!assume]\n- **[[truetime|TrueTime]]**：一個回傳「時間區間」而唔係單一時間嘅時鐘 API，誤差有上限。Commit 之前 Spanner 會等過呢個誤差（[[commit-wait|commit wait]]，通常幾毫秒，同 replication 重疊進行），所以 commit 時間戳嘅次序等於真實世界嘅先後。呢個就係 [[external-consistency|external consistency]]，仲令任何 replica 都可以做唔使鎖嘅 consistency snapshot 讀取。[!fact]\n- **Schema 設計係關鍵**：單調遞增嘅 key（時間戳、自增 ID）會令所有寫入撞去同一個 split（[[hotspotting]]），要 hash 或者 bit-reverse；[[interleaved-table|interleaved table]] 將子表嘅行實體上放喺父行隔離，令常見 transaction 留喺一個 split 入面。[!fact]\n- compute 用 **node／[[processing-unit|processing unit]]** 計（1 node = 1,000 PU），同 storage 分開。', en: "- **[[split|Splits]]**: tables are ordered by primary key and automatically cut into splits (contiguous key ranges) that Spanner re-splits and moves by load and size. [!fact]\n- **[[paxos|Paxos]]**: each split has its own replica group and every write needs a majority vote before it commits, so losing a zone (or a region, in multi-region) loses no data. Transactions that span splits use two-phase commit (per the Spanner paper). [!assume]\n- **[[truetime|TrueTime]]**: a clock API that returns an interval, not a single time, with a bounded error. Before a commit becomes visible Spanner waits out that uncertainty ([[commit-wait|commit wait]], typically a few milliseconds, overlapping replication), so commit timestamps follow real-world order. That is [[external-consistency|external consistency]], and it also enables lock-free consistent snapshot reads from any replica. [!fact]\n- **Schema design is the craft**: monotonically increasing keys (timestamps, auto-increment IDs) send every write to one split ([[hotspotting]]), so hash or bit-reverse them; [[interleaved-table|interleaved tables]] physically store child rows under the parent so common transactions stay inside one split. [!fact]\n- Compute is **nodes / [[processing-unit|processing units]]** (1 node = 1,000 PU), decoupled from storage." },
  widget: 'products/spanner-truetime',
  where: { zh: '最關鍵、最唔可以停、最唔可以錯嘅 system of record：支付同分類帳、庫存、identity 同 permission、遊戲玩家狀態、電訊 billing。亦係將一堆 shard 合返埋一個庫嘅目的地。向 downstream：[[data-boost|Data Boost]] 畀 BigQuery 直接讀而唔影響 transaction；向 upstream：BigQuery 可以 reverse ETL 寫返入嚟做低 latency serving。', en: 'The system of record that matters most and can least afford to stop or be wrong: payments and ledgers, inventory, identity and entitlements, game player state, telecom billing. It is also where a pile of shards gets consolidated. Downstream, [[data-boost|Data Boost]] lets BigQuery read it without touching transactions; upstream, BigQuery can reverse-ETL results into it for low-latency serving.' },
  useWhen: [
    { zh: '寫入量或者 data 量超過一部 primary，或者已經喺度 shard。每個 regional node 大約 3,500 writes/s、22,500 reads/s，加 node 就線性加。[!fact]', en: 'Writes or data exceed one primary, or you are already sharding. Each regional node handles roughly 3,500 writes/s or 22,500 reads/s, and adding nodes adds capacity linearly. [!fact]' },
    { zh: '**Regional 都啱用**：三個 zone synchronous replication、99.99%、冇維護視窗、線上加減 capacity。唔使 global 先用得。', en: '**Regional is a valid choice**: synchronous replication across three zones, 99.99%, no maintenance windows, online resizing. It does not have to be global.' },
    { zh: 'Region 故障要零 RPO 同 99.999%：multi-region 或者 dual-region（dual-region 喺同一個國家入面，啱 data residency 要求；現有 au、de、in、jp）。[!fact]', en: 'Zero RPO on region failure and 99.999%: multi-region or dual-region (dual-region stays inside one country, which suits data-residency rules; au, de, in and jp are listed). [!fact]' },
    { zh: '支付同分類帳。Dojo（英國）每年 20 億以上 transaction 靠 Spanner；Current migration 之後 availability 事故「減到零」；Merpay 揀佢做流動支付。[!fact]', en: 'Payments and ledgers. Dojo (UK) relies on it for 2B+ transactions a year; Current saw availability incidents “reduced to zero” after migrating; Merpay chose it for mobile payments. [!fact]' },
    { zh: 'Data 已經喺 Spanner，想加圖、全文、vector search 而唔想再多幾個系統（要 Enterprise edition）。', en: 'The data already lives in Spanner and you want graph, full-text or vector search without adding more systems (Enterprise edition required).' },
  ],
  notWhen: [
    { zh: 'App 深度依賴 PostgreSQL／MySQL 功能（stored procedure、trigger、任意 extension）或者係唔改得嘅套裝軟件：用 AlloyDB／Cloud SQL。PostgreSQL interface 只係方言，官方都話 migration「likely require some rework」。[!fact]', en: 'The application depends deeply on PostgreSQL / MySQL features (stored procedures, triggers, arbitrary extensions) or is packaged software you cannot change: use AlloyDB / Cloud SQL. The PostgreSQL interface is a dialect, and Google itself says migrations “likely require some rework”. [!fact]' },
    { zh: '期望 multi-region 等於「邊度寫都快」：寫入要經 leader region 嘅 Paxos 多數票，遠方嘅寫入者要付跨 region 來回。Multi-region 買到嘅係 availability 同本地**讀取**。', en: 'Expecting multi-region to mean fast writes everywhere: writes go through a Paxos quorum led from one leader region, so distant writers pay cross-region round trips. Multi-region buys availability and local **reads**.' },
    { zh: '純分析：用 BigQuery。Columnar engine 同 Data Boost 係幫營運分析，唔係取代 data warehouse。', en: 'Pure analytics: use BigQuery. The columnar engine and Data Boost help operational analytics; they do not replace a warehouse.' },
    { zh: '團隊冇時間學 key 同 schema 設計，而一部 PostgreSQL 其實已經夠用。', en: 'The team has no time to learn key and schema design and a single PostgreSQL would in fact be enough.' },
  ],
  alternatives: [
    { name: 'AlloyDB', note: { zh: '一部 primary 夠寫、要完整 PostgreSQL：平、migration 快。', en: 'When one primary is enough and full PostgreSQL is needed: cheaper and faster to migrate.' } },
    { name: 'Bigtable', note: { zh: '唔需要 SQL、join 同跨行 transaction，只要 throughput 同每 GB 成本。', en: 'When SQL, joins and multi-row transactions are not needed and throughput and cost per GB are.' } },
    { name: 'Amazon Aurora DSQL', note: { zh: 'Serverless、PostgreSQL 相容、可以 scale to zero，每百萬 DPU $8，起步平好多 [!fact]；較新，PostgreSQL 功能較窄 [!assume]。客人喺 AWS 就會係佢。', en: 'Serverless, PostgreSQL-compatible, scales to zero at $8 per million DPUs, so far cheaper to start [!fact]; newer, with a narrower PostgreSQL feature set [!assume]. The natural pick for AWS-resident applications.' } },
    { name: 'CockroachDB / YugabyteDB', note: { zh: '客人明確要求 cross-cloud 或者機房可攜性嗰陣嘅選擇 [!assume]。Spanner Omni（2026 年 9 月 GA）係 Google 對呢個要求嘅回應。', en: 'The options when the customer explicitly requires multi-cloud or on-premises portability [!assume]. Spanner Omni (GA September 2026) is Google’s answer to that requirement.' } },
    { name: 'Azure Cosmos DB / DynamoDB global tables', note: { zh: '全球分佈，但係 NoSQL model，consistency 可調或者 eventually consistent；唔係關係型 competitor。[!assume]', en: 'Globally distributed, but NoSQL models with tunable or eventual consistency; not relational peers. [!assume]' } },
  ],
  pricing: { zh: '牌價（us-central1）[!fact]。**Node 價已經包晒三個 replica。**\n\n- 每 node 每小時：Standard **$0.90**、Enterprise **$1.23**、Enterprise Plus **$1.71**；nam3 multi-region（EP）**$3.705**。CUD 1 年平 20%、3 年平 40%。\n- Storage：regional SSD 約 $0.30／GiB／月；nam3 約 $0.52。Backup 約 $0.10／GiB／月。\n- Data Boost：$1.17／1,000 SPU 小時。Multi-region 另有 replication 費。\n\n**底價（按牌價計）**：100 PU Standard regional = $0.09／小時 ≈ **$66／月** 加 storage（價目係以每 100 PU 計）；1 個 node Standard ≈ $657／月；1 個 node nam3 ≈ **$2,705／月**。所以：Spanner 細規模唔貴，貴嘅係 **multi-region**（compute 約 3 倍、storage 約 1.7 倍，再加 replication 費）。免費試用：90 日、10 GiB。', en: 'List prices (us-central1) [!fact]. **The node price already includes all three replicas.**\n\n- Per node-hour: Standard **$0.90**, Enterprise **$1.23**, Enterprise Plus **$1.71**; nam3 multi-region (EP) **$3.705**. CUDs: 20% off for 1 year, 40% for 3 years.\n- Storage: regional SSD about $0.30/GiB-month; nam3 about $0.52. Backups about $0.10/GiB-month.\n- Data Boost: $1.17 per 1,000 SPU-hours. Multi-region adds replication charges.\n\n**Cost floor (arithmetic on list)**: 100 PU Standard regional = $0.09/hour ≈ **$66/month** plus storage (the price list is quoted per 100 PU); one Standard node ≈ $657/month; one nam3 node ≈ **$2,705/month**. So Spanner is not expensive at small scale; **multi-region** is what costs (about 3x compute, about 1.7x storage, plus replication). Free trial: 90 days, 10 GiB.' },
  googleMoney: { zh: 'Google 收 **node／PU 鐘數**（開住就收，同 traffic 無關）、storage GiB、backup，再加 Data Boost 同 multi-region replication 費。Edition 係升級階梯：想用 Graph／搜尋／columnar 就要由 Standard（$0.90）升 Enterprise（$1.23）；想 multi-region 就要 Enterprise Plus。一個核心分類帳放咗入 Spanner，通常會留十年以上，係黏性最高嘅 consumption 之一。[!assume]', en: 'Google bills **node / PU hours** (billed while provisioned, regardless of traffic), storage GiB and backups, plus Data Boost and multi-region replication. Editions are an upgrade ladder: Graph, search or columnar means moving from Standard ($0.90) to Enterprise ($1.23); multi-region means Enterprise Plus. A core ledger placed on Spanner tends to stay for a decade or more, which makes it some of the stickiest consumption there is. [!assume]' },
  partnerMoney: { zh: 'Spanner 專案嘅服務含量高，因為**冇得 lift-and-shift** [!conv]：\n\n- **Schema 同 key 重新設計**：揀 primary key 避開 hotspot、設計 interleaving、將跨 shard 邏輯合返埋。呢個係稀有技能，bill rate 高。\n- **App 現代化**：將 stored procedure 同 trigger 入面嘅邏輯搬返去 app 層，改 driver 同 transaction retry 邏輯。\n- **migration 同切換**：DMS 嘅目的地係 Cloud SQL 同 AlloyDB；Spanner migration 一般用 Spanner migration tool 同 Dataflow [!assume]，加雙寫、對數、分批切 traffic。\n- **負載測試同 capacity 規劃**，之後係 managed operations。\n\n典型形狀：4 至 8 星期設計同 POC，之後幾個月分階段 migration。面試可以講：Spanner 嘅 deal 少，但每個都大、都長、都近核心系統。', en: 'Spanner projects carry high services content because **there is no lift-and-shift** [!conv]:\n\n- **Schema and key redesign**: choosing primary keys that avoid hotspots, designing interleaving, merging cross-shard logic. A scarce skill with a high bill rate.\n- **Application modernisation**: moving logic out of stored procedures and triggers into the application tier, changing drivers and transaction-retry logic.\n- **Migration and cutover**: DMS targets Cloud SQL and AlloyDB; Spanner migrations generally use the Spanner migration tool and Dataflow [!assume], plus dual writes, reconciliation and staged traffic shifts.\n- **Load testing and capacity planning**, then managed operations.\n\nTypical shape: 4 to 8 weeks of design and proof of concept, then months of phased migration. An interview line: Spanner deals are few, but each is large, long and close to the core system.' },
  pitch: {
    cfo: { zh: '呢個係你最唔停得嘅系統。Spanner 嘅價值唔係快，係唔使再為停機、sharding 專案同災備演練失敗埋單。佢細規模每月幾十美元起，貴嘅係 multi-region，所以我哋只會將真正需要 99.999% 嘅系統放上去。', en: "This is the system you can least afford to have down. Spanner's value is not speed; it is no longer paying for outages, sharding projects and failed DR drills. It starts at tens of dollars a month at small scale; multi-region is the expensive part, so we put only the systems that truly need five nines there." },
    cto: { zh: '你保留 SQL、schema 同 ACID transaction，但寫入可以 horizontal scaling，replication 係同步 Paxos，所以 zone 或者 region 壞咗唔會失 data，亦冇 failover 要你做。TrueTime 保證嘅係 external consistency：一個 transaction 完成之後先開始嘅 transaction，一定見到佢。代價係 schema 同 primary key 要重新設計，PostgreSQL interface 只係方言。', en: "You keep SQL, schemas and ACID transactions, but writes scale horizontally and replication is synchronous Paxos, so losing a zone or a region loses no data and there is no failover for you to run. What TrueTime guarantees is external consistency: any transaction that starts after another has finished is guaranteed to see it. The cost is redesigning schema and primary keys, and the PostgreSQL interface is a dialect, not PostgreSQL." },
    cdo: { zh: '核心 transaction data 通常係最難攞出嚟分析嘅，因為冇人敢喺生產庫上面行大 query。Spanner 嘅 Data Boost 用獨立 compute 畀 BigQuery 直接讀，完全唔影響 transaction；columnar engine 再加快呢類 scan。即係最新嘅 transaction data 可以直接入分析同 AI，唔使等 batch。', en: "Core transactional data is usually the hardest to analyse, because nobody dares run a big query on the production database. Spanner's Data Boost gives BigQuery separate compute to read it directly with no impact on transactions, and the columnar engine speeds those scans up. So the freshest transactional data reaches analytics and AI without waiting for a batch." },
  },
  interviewQs: [
    { q: { zh: '幾時你會建議 Spanner 而唔係 AlloyDB？', en: 'When would you recommend Spanner instead of AlloyDB?' }, a: SPANNER_VS_ALLOYDB },
    { q: { zh: 'TrueTime 實際上買到啲咩？', en: 'What does TrueTime actually buy you?' }, a: { zh: '買到 **external consistency**：如果 transaction T1 喺 T2 開始之前已經 commit，T1 嘅時間戳一定細過 T2，全世界任何 replica 都係。機制：TrueTime 回傳 [earliest, latest] 區間；Spanner 用 latest 做 commit 時間戳，然後等到 earliest 過咗呢個時間戳先回覆（commit wait）。實際好處有兩個：(1) 跨 region 嘅 transaction 次序同真實世界一致，唔會出現「先出錢後入錢」；(2) 任何 replica 都可以喺某個時間戳做 consistency snapshot 讀取而唔使鎖。佢比 linearizability 更強，因為涵蓋多行、多物件嘅 transaction。[!fact] 佢**唔係**令寫入更快：commit wait 係用少少 latency 換正確性。', en: 'It buys **external consistency**: if transaction T1 commits before T2 starts, T1’s timestamp is smaller than T2’s, on every replica in the world. Mechanism: TrueTime returns an [earliest, latest] interval; Spanner uses latest as the commit timestamp and then waits until earliest has passed it before replying (commit wait). Two practical benefits: (1) transaction order across regions matches the real world, so money never appears to leave before it arrived; (2) any replica can serve a consistent snapshot read at a timestamp without locks. It is stricter than linearizability because it covers multi-row, multi-object transactions. [!fact] It does **not** make writes faster: commit wait trades a little latency for correctness.' } },
    { q: { zh: '「Spanner 好貴、只係畀 global app 用」，你點回應？', en: 'How do you respond to “Spanner is expensive and only for global apps”?' }, a: { zh: '兩句都唔啱。價值大部分喺 **regional**：三個 zone synchronous replication、99.99%、線上擴容、冇維護視窗、唔使 sharding。Standard edition 只有 regional，100 PU 大約 $66／月。真正貴嘅係 multi-region：nam3 一個 node 約 $2,705／月，對比 regional Standard 約 $657。[!fact] 所以正確問題係「呢個系統需唔需要 region 級零 RPO」，而唔係「客人係咪 global」。', en: 'Both halves are wrong. Most of the value is **regional**: synchronous replication across three zones, 99.99%, online resizing, no maintenance windows, no sharding. Standard edition is regional-only and 100 PU is about $66/month. What is genuinely expensive is multi-region: one nam3 node is about $2,705/month against about $657 for regional Standard. [!fact] So the right question is “does this system need zero RPO at region level”, not “is the customer global”.' } },
    { q: { zh: 'Spanner 嘅 schema 設計同 PostgreSQL 有咩最大分別？', en: 'What is the biggest schema-design difference from PostgreSQL?' }, a: { zh: 'Primary key 決定 data**實體上放喺邊**。PostgreSQL 用自增 ID 冇問題；喺 Spanner，單調遞增嘅 key 會令所有新寫入去同一個 split，形成 hotspot，加 node 都冇用，要用 hash、UUID 或者 bit-reversed sequence。第二，用 interleaved table 將父子行放埋一齊（最多 7 層），令常見 transaction 唔使跨 split。第三，一個 commit 最多 80,000 個 mutation，大批量操作要分批。[!fact]', en: 'The primary key decides **where the data physically lives**. An auto-increment ID is fine in PostgreSQL; in Spanner a monotonically increasing key sends every new write to the same split, creating a hotspot that more nodes cannot fix, so you use hashes, UUIDs or bit-reversed sequences. Second, interleaved tables co-locate parent and child rows (up to 7 levels) so common transactions do not span splits. Third, one commit is limited to 80,000 mutations, so bulk operations are batched. [!fact]' } },
    { q: { zh: 'Spanner 嘅 Graph、vector、全文搜尋同 columnar engine 而家咩狀態？可唔可以取代專門系統？', en: 'What is the status of Spanner Graph, vector, full-text search and the columnar engine, and can they replace specialist systems?' }, a: { zh: '全部要 **Enterprise** edition 或以上。Spanner Graph 兼容 ISO GQL，可以將現有表直接映射成 property graph，但 **PostgreSQL interface 用唔到**。全文搜尋結果同 transaction 一致；vector search 有 KNN 同 ANN。Columnar engine 已經 GA，官方話 scan 最多快 200 倍，只加 storage 成本，改動頻密嘅 data 得益最少。[!fact] 老實講：當 data 已經喺 Spanner，佢哋好適合做整合，少幾個系統少幾條同步 pipeline；但功能深度仍然係專門 engine （圖 database、搜尋 engine）贏。[!assume]', en: 'All need **Enterprise** edition or higher. Spanner Graph is ISO GQL-compatible and maps existing tables to a property graph, but is **not available in the PostgreSQL interface**. Full-text search results are transactionally consistent; vector search offers KNN and ANN. The columnar engine is GA, with a claimed speed-up of up to 200x on scans, costs only extra storage, and helps high-churn data least. [!fact] Honestly: when the data already lives in Spanner they are good for consolidation, with fewer systems and fewer sync pipelines; specialist engines (graph databases, search engines) still win on feature depth. [!assume]' } },
  ],
  sources: [
    src('Spanner pricing', 'https://cloud.google.com/spanner/pricing'),
    src('Spanner editions overview', 'https://docs.cloud.google.com/spanner/docs/editions-overview'),
    src('Spanner: TrueTime and external consistency', 'https://docs.cloud.google.com/spanner/docs/true-time-external-consistency'),
    src('Spanner replication', 'https://docs.cloud.google.com/spanner/docs/replication'),
    src('Spanner schema and data model', 'https://docs.cloud.google.com/spanner/docs/schema-and-data-model'),
    src('Spanner quotas and limits', 'https://docs.cloud.google.com/spanner/quotas'),
    src('Spanner performance', 'https://docs.cloud.google.com/spanner/docs/performance'),
    src('Spanner SLA', 'https://cloud.google.com/spanner/sla'),
    src('Spanner columnar engine', 'https://docs.cloud.google.com/spanner/docs/columnar-engine'),
    src('Spanner Graph overview', 'https://docs.cloud.google.com/spanner/docs/graph/overview'),
    src('Spanner PostgreSQL interface', 'https://docs.cloud.google.com/spanner/docs/postgresql-interface'),
    src('Spanner Omni is GA', 'https://cloud.google.com/blog/products/databases/spanner-omni-deploy-anywhere-version-of-spanner-is-now-ga'),
    src('What’s new for Google Cloud databases at Next ’26', 'https://cloud.google.com/blog/products/databases/whats-new-for-google-cloud-databases-at-next26'),
    src('Amazon Aurora DSQL pricing', 'https://aws.amazon.com/rds/aurora/dsql/pricing/'),
    src('Customer: Dojo', 'https://cloud.google.com/customers/dojo'),
    src('Customer: Mercari / Merpay', 'https://cloud.google.com/blog/products/databases/mercari-chose-cloud-spanner-to-help-power-merpay'),
    src('Customer: Current (challenger bank)', 'https://cloud.google.com/blog/products/databases/current-challenger-bank-database-resilience-spanner'),
  ],
};

const bigtable: Product = {
  id: 'bigtable',
  name: 'Bigtable',
  category: { zh: 'Wide-column NoSQL database', en: 'Wide-column NoSQL database' },
  tagline: { zh: '一張按 row key 排序嘅巨型 map：TB 至 PB 級 data、每秒極高讀寫、毫秒級 latency。唔係關係型 database。', en: 'One giant map sorted by row key: terabytes to petabytes, very high throughput, millisecond latency. Not a relational database.' },
  status: { zh: '而家有兩個 [[edition]]：**Enterprise**（即係原本嘅產品）同 **Enterprise Plus**（加 in-memory tier、更大嘅 tiered storage）。In-memory tier 同 tiered storage 仍然係 Preview。舊名「Cloud Bigtable」。[!fact]', en: 'Two [[edition|editions]] now: **Enterprise** (the original product) and **Enterprise Plus** (adds an in-memory tier and larger tiered storage). The in-memory tier and tiered storage are still Preview. Formerly “Cloud Bigtable”. [!fact]' },
  problem: { zh: '有啲 data 又多又密又要快：每秒幾萬至幾百萬次按 key 讀寫，data 係 TB 至 PB 級而且稀疏。關係型 engine 喺呢個規模每 GB 太貴、每次操作太慢。', en: 'Some data is huge, constant and must be fast: tens of thousands to millions of key-based operations per second over terabytes to petabytes of sparse data. A relational engine is too expensive per GB and too slow per operation at that scale.' },
  before: { zh: '自己養 HBase 或者 Cassandra cluster：擴容要搬 data、壞機要 rebalance、compaction 同版本升級都要專人。或者勉強用關係型 database 加 sharding 同 cache。', en: 'Running your own HBase or Cassandra cluster: resizing moves data, failures need rebalancing, and compaction and upgrades need specialists. Or forcing it into a sharded relational database with a cache in front.' },
  how: { zh: '- **data model**：[[row-key|row key]] → column family → column → 帶時間戳嘅 cell（可以多個版本）。稀疏：冇值嘅欄唔佔位。屬於 [[wide-column-store|wide-column store]]。[!fact]\n- **只有 row key 有 index**，行按 key 嘅字典序 storage。所以 schema 設計**就係** row key 設計：將你會 filter 嘅欄放最前、避開單調遞增嘅 key（[[hotspotting]]）、將會一齊 scan 嘅行排埋一齊。[!fact]\n- **[[tablet|Tablet]]**：表切成連續 row 範圍，以不可變嘅 [[sstable|SSTable]] 存喺 Colossus。**Node 唔存 data，只存 metric**，所以加減 node 同 rebalance 係搬 metadata 唔係搬 data。[!fact]\n- **replication**：加 cluster（其他 zone／region）就有 replication；cluster 之間係 asynchronous、eventually consistent、多主；transaction 只限單行。[!conv]\n- **SQL**：GoogleSQL for Bigtable **只有 SELECT**，冇 DML、冇 DDL、冇 JOIN、冇 subquery。另有 continuous materialized view（incremental 維護嘅 aggregation）。[!fact]\n- API：原生、HBase client。[[data-boost|Data Boost]] 提供獨立嘅 serverless 讀取 compute 做批量分析。', en: "- **Data model**: [[row-key|row key]] → column family → column → timestamped cells (multiple versions). Sparse: empty columns take no space. A [[wide-column-store|wide-column store]]. [!fact]\n- **Only the row key is indexed**, and rows are stored in lexicographic key order. So schema design **is** row-key design: put the fields you filter on first, avoid monotonically increasing keys ([[hotspotting]]), and keep rows you scan together adjacent. [!fact]\n- **[[tablet|Tablets]]**: tables are split into contiguous row ranges stored as immutable [[sstable|SSTables]] on Colossus. **Nodes hold no data, only pointers**, so resizing and rebalancing move metadata, not bytes. [!fact]\n- **Replication**: add clusters (other zones / regions); it is asynchronous, eventually consistent and multi-primary between clusters; transactions are single-row only. [!conv]\n- **SQL**: GoogleSQL for Bigtable is **SELECT only**: no DML, DDL, JOINs or subqueries. Continuous materialized views (incrementally maintained aggregates) also exist. [!fact]\n- APIs: native and the HBase client. [[data-boost|Data Boost]] provides isolated serverless read compute for batch analytics." },
  where: { zh: '佢係 **serving 層同高速寫入層**，唔係 system of record 嘅 transaction 庫：IoT／時序 data、廣告競價 profile、反 fraud 同 ML feature serving、個人化、金融 tick data。upstream 通常係 Pub/Sub + Dataflow 寫入；BigQuery 可以用 external table 讀佢，亦可以用 reverse ETL 或者 continuous query 將計好嘅結果寫返入嚟做毫秒級 serving。', en: 'It is the **serving and high-velocity write tier**, not the transactional system of record: IoT / time series, ad-bidding profiles, fraud and ML feature serving, personalisation, financial tick data. Upstream it is typically written by Pub/Sub + Dataflow; BigQuery can read it through external tables and can write computed results back with reverse ETL or continuous queries for millisecond serving.' },
  useWhen: [
    { zh: 'Access 模式一早知道而且係按 key：「攞呢個 user 最近 100 個 event」、「攞呢部機過去一小時嘅讀數」。', en: 'Access patterns are known in advance and key-based: “the last 100 events for this user”, “the last hour of readings for this device”.' },
    { zh: 'Throughput 優先：每個 SSD node 大約 17,000 reads/s 或者 14,000 writes/s（1 KB 行），latency 少過 5 ms，加 node 線性 scaling。[!fact]', en: 'Throughput first: each SSD node handles roughly 17,000 reads/s or 14,000 writes/s (1 KB rows) at under 5 ms, scaling linearly with nodes. [!fact]' },
    { zh: 'TB 至 PB 級，每 GB 成本要低：SSD 約 $0.17／GiB／月，HDD 約 $0.026。', en: 'Terabytes to petabytes at low cost per GB: SSD about $0.17/GiB-month, HDD about $0.026.' },
    { zh: '廣告同反 fraud。OpenX 每日處理 1,500 億以上廣告 request；Ravelin 用佢做網上零售反 fraud。[!fact]', en: 'Adtech and fraud. OpenX handles 150B+ ad requests a day; Ravelin runs fraud detection for online retailers on it. [!fact]' },
    { zh: '由 HBase 或者 Cassandra migration，想甩走 cluster 運維。', en: 'Migrating from HBase or Cassandra to drop cluster operations.' },
  ],
  notWhen: [
    { zh: '需要跨行 ACID transaction、join、secondary index 或者隨意 SQL query：用 Spanner 或者 AlloyDB。', en: 'You need multi-row ACID transactions, joins, secondary indexes or ad-hoc SQL: use Spanner or AlloyDB.' },
    { zh: 'Data 少過大約 1 TB 而 traffic 一般：一個 node 約 $475／月嘅底價唔抵，用 Firestore。', en: 'Under roughly 1 TB with modest traffic: the one-node floor of about $475/month is poor value; use Firestore.' },
    { zh: '分析同 report：用 BigQuery。', en: 'Analytics and reporting: use BigQuery.' },
    { zh: 'Access 模式仲未諗清楚：row key 定咗之後好難改，改即係重寫成 張 table。', en: 'Access patterns are still unknown: a row key is hard to change once set, and changing it means rewriting the table.' },
  ],
  alternatives: [
    { name: 'Spanner', note: { zh: '要 transaction 同 SQL 但都要 scaling；每 GB 同每次寫入都貴啲。', en: 'When you need transactions and SQL with scale; costs more per GB and per write.' } },
    { name: 'Firestore', note: { zh: '規模細、traffic 波動、想 serverless。', en: 'Smaller scale, spiky traffic, serverless preferred.' } },
    { name: 'Amazon DynamoDB / Keyspaces', note: { zh: 'AWS 上面嘅對應選擇；DynamoDB 可以按 request billing，細 traffic 底價低過 Bigtable。[!assume]', en: 'The AWS-side equivalents; DynamoDB can bill per request, so its floor at low traffic is below Bigtable’s. [!assume]' } },
    { name: 'Apache Cassandra / ScyllaDB / HBase', note: { zh: '自己管或者第三方 managed；要 cross-cloud 或者機房先值得。[!assume]', en: 'Self-managed or third-party managed; worth it mainly for multi-cloud or on-premises needs. [!assume]' } },
  ],
  pricing: { zh: '牌價（us-central1）[!fact]：\n\n- Node：Enterprise **$0.65／小時**（約 **$475／月**）、Enterprise Plus $0.85／小時。CUD 1 年平 20%、3 年平 40%。\n- Storage：SSD 約 $0.17／GiB／月；HDD 約 $0.026。Backup 約 $0.026（standard）。\n- Data Boost：$0.845／1,000 SPU 小時。\n\n**Node 閒住都收錢；每個 replication cluster 分開計。** 所以兩個 region 各 3 個 node = 6 個 node 嘅錢。SLA：單 cluster 99.9%；多 cluster（少過 3 個 region）99.99%；**3 個以上 region 加 multi-cluster routing 先有 99.999%**。', en: 'List prices (us-central1) [!fact]:\n\n- Nodes: Enterprise **$0.65/hour** (about **$475/month**), Enterprise Plus $0.85/hour. CUDs: 20% off for 1 year, 40% for 3 years.\n- Storage: SSD about $0.17/GiB-month; HDD about $0.026. Backups about $0.026 (standard).\n- Data Boost: $0.845 per 1,000 SPU-hours.\n\n**Nodes bill while idle, and each replicated cluster bills separately.** Two regions with 3 nodes each means paying for 6 nodes. SLA: 99.9% single cluster; 99.99% multi-cluster in fewer than 3 regions; **99.999% only with 3+ regions and multi-cluster routing**.' },
  googleMoney: { zh: 'Google 收 **node 鐘數 × cluster 數目**、storage GiB、backup 同 Data Boost。Bigtable 客人通常 data 量大、長開、多 region replication，所以每個帳戶嘅 consumption 好高而且穩定。佢仲會帶動周邊：寫入嘅 Pub/Sub 同 Dataflow、分析嘅 BigQuery、cache 嘅 Memorystore（OpenX 就係 Bigtable 加 Memorystore）。[!assume]', en: 'Google bills **node-hours times the number of clusters**, storage GiB, backups and Data Boost. Bigtable customers tend to have large, always-on, multi-region data, so consumption per account is high and steady. It also pulls through its neighbours: Pub/Sub and Dataflow for ingestion, BigQuery for analytics, Memorystore for caching (OpenX runs Bigtable plus Memorystore). [!assume]' },
  partnerMoney: { zh: 'Bigtable 嘅服務收入來自**設計同 pipeline**，唔係 database 本身 [!conv]：\n\n- **Row key 同 schema 設計 workshop**：設計錯咗要重寫成 張 table，所以客人願意畀錢請識嘅人。\n- **HBase／Cassandra migration**：改 client、搬 data、雙寫切換。\n- **real-time pipeline**：Pub/Sub + Dataflow 寫入、feature store、反 fraud 或者個人化嘅 serving architecture。呢部分通常大過 database 本身嘅工作。\n- **行業方案 IP**：例如 real-time 反 fraud feature platform，可以包裝成可重用資產。\n\n買家通常係工程團隊而唔係 IT procurement，所以 SI 要有真正寫過高 throughput 系統嘅工程師。', en: 'Services revenue on Bigtable comes from **design and pipelines**, not the database itself [!conv]:\n\n- **Row-key and schema design workshops**: a wrong design means rewriting the table, so customers pay for people who know.\n- **HBase / Cassandra migrations**: client changes, data movement, dual-write cutover.\n- **Real-time pipelines**: Pub/Sub + Dataflow ingestion, feature stores, serving architectures for fraud or personalisation. This is usually larger than the database work.\n- **Industry solution IP**: a real-time fraud feature platform, for example, packaged as a reusable asset.\n\nThe buyer is usually an engineering team rather than IT procurement, so the SI needs engineers who have actually built high-throughput systems.' },
  pitch: {
    cfo: { zh: '呢類 data 用關係型 database 儲，每 GB 成本同 licence 都高。Bigtable 嘅 storage 每 GB 每月一毫幾美元，compute 按 node 計，加減 node 唔使停機。要留意：node 開住就收錢，所以佢適合長期有量嘅系統，唔適合細 traffic。', en: "Keeping this kind of data in a relational database is expensive per gigabyte and in licences. Bigtable storage is well under twenty cents a gigabyte a month, compute is by the node, and nodes are added or removed with no downtime. One caution: nodes bill while provisioned, so it suits systems with sustained volume, not low traffic." },
    cto: { zh: '佢係 Google 自己用咗十幾年嘅 wide-column engine：node 唔存 data，所以擴容係搬 metadata；每個 SSD node 大約一萬幾次寫入每秒，線性 scaling。你要接受嘅係：只有 row key 一個 index、單行 transaction、cluster 之間 eventually consistent。Row key 設計啱，佢好難被打低；設計錯，加幾多 node 都救唔到。', en: "It is the wide-column engine Google has run internally for well over a decade: nodes hold no data, so resizing moves metadata, and each SSD node takes on the order of fourteen thousand writes a second with linear scaling. What you accept is one index, the row key; single-row transactions; and eventual consistency between clusters. Get the row key right and it is very hard to beat; get it wrong and no number of nodes will save you." },
    cdo: { zh: 'Real-time AI 需要毫秒級攞到最新嘅 feature：呢個客過去五分鐘做過咩。BigQuery 計得出但 serve 唔到；Bigtable 就係 serve 嗰層。兩者係一對：BigQuery 計好嘅 feature 用 reverse ETL 或者 continuous query 寫入 Bigtable，model 同 agent 就喺嗰度讀。', en: "Real-time AI needs the freshest features in milliseconds: what did this customer do in the last five minutes. BigQuery can compute that but cannot serve it; Bigtable is the serving tier. They work as a pair: features computed in BigQuery are written into Bigtable by reverse ETL or continuous queries, and models and agents read them there." },
  },
  interviewQs: [
    { q: { zh: '點解話「Bigtable 嘅 schema 設計就係 row key 設計」？', en: 'Why is Bigtable schema design said to be row-key design?' }, a: { zh: '因為成 張 table 只有 row key 一個 index，行按 key 字典序排。任何唔係用 key 前綴嘅 query 都要全表 scan。所以要由 query 倒推 key：例如 `device_id#reverse_timestamp` 令「某部機最新讀數」變成一個短 range scan。兩個常見錯誤：用時間戳開頭（所有寫入去同一個 tablet，hotspot）；同埋 key 太長（上限 4 KB，但每行都重複存）。[!fact]', en: 'Because the row key is the only index and rows are sorted by it. Any query that is not a key prefix is a full table scan. So you derive the key from the queries: `device_id#reverse_timestamp`, for example, turns “latest readings for a device” into a short range scan. Two common mistakes: leading with a timestamp (every write lands on one tablet, a hotspot) and very long keys (the limit is 4 KB, but the key is stored with every row). [!fact]' } },
    { q: { zh: 'Bigtable 而家有 SQL，係咪可以當關係型 database 用？', en: 'Bigtable has SQL now; can it be used as a relational database?' }, a: { zh: '唔可以。GoogleSQL for Bigtable 只有 SELECT：冇 INSERT／UPDATE、冇 DDL、冇 JOIN、冇 subquery、冇 CTE。佢令讀取寫起嚟方便咗，但底層規則冇變：只有 row key index、單行 transaction。客人話「要 SQL」嗰陣要追問：係要 SQL 語法，定係要 join 同跨行 transaction？後者係 Spanner 或者 AlloyDB。[!fact]', en: 'No. GoogleSQL for Bigtable is SELECT only: no INSERT / UPDATE, no DDL, no JOINs, subqueries or CTEs. It makes reads more convenient, but the rules underneath are unchanged: one index, single-row transactions. When a customer says “we need SQL”, ask whether they need SQL syntax or joins and multi-row transactions; the latter is Spanner or AlloyDB. [!fact]' } },
    { q: { zh: 'Bigtable 同 BigQuery 個名咁似，點分？', en: 'Bigtable and BigQuery sound alike; how do you tell them apart?' }, a: { zh: '一個係 serving，一個係分析。Bigtable：按 key 攞幾行，毫秒級，每秒幾萬次以上。BigQuery：scan 幾十億行做 aggregation，秒級，按 scan 量或者 slot 計。典型 architecture 係兩個一齊用：event real-time 寫入 Bigtable 做 serving，同一份 data 入 BigQuery 做分析同 training，計好嘅結果再寫返 Bigtable。', en: 'One is serving, the other is analytics. Bigtable: fetch a few rows by key in milliseconds, tens of thousands of times a second and up. BigQuery: scan billions of rows and aggregate in seconds, billed by data scanned or by slots. The typical architecture uses both: events are written to Bigtable for serving, the same data lands in BigQuery for analytics and training, and computed results are written back to Bigtable.' } },
    { q: { zh: 'Bigtable 同 Spanner 點揀？', en: 'How do you choose between Bigtable and Spanner?' }, a: { zh: '問一條問題：**錯一行或者讀到舊數，後果係咩？** 如果係錢、庫存、permission，需要跨行 transaction 同強一致，就係 Spanner。如果係遙測、點擊、feature，偶然遲幾毫秒睇到新數冇問題，但量好大而且要平，就係 Bigtable。另外留意 Bigtable 嘅 99.999% 要 3 個以上 region 加 multi-cluster routing，而嗰個模式係 eventually consistent。[!fact]', en: 'Ask one question: **what happens if a row is wrong or a read is stale?** If it is money, inventory or entitlements and needs multi-row transactions and strong consistency, it is Spanner. If it is telemetry, clicks or features, where seeing new data a few milliseconds late is fine but volume is huge and cost matters, it is Bigtable. Note too that Bigtable’s 99.999% needs 3+ regions with multi-cluster routing, and that mode is eventually consistent. [!fact]' } },
  ],
  sources: [
    src('Bigtable pricing', 'https://cloud.google.com/bigtable/pricing'),
    src('Bigtable overview', 'https://docs.cloud.google.com/bigtable/docs/overview'),
    src('Bigtable editions overview', 'https://docs.cloud.google.com/bigtable/docs/editions-overview'),
    src('Bigtable performance', 'https://docs.cloud.google.com/bigtable/docs/performance'),
    src('Bigtable SLA', 'https://cloud.google.com/bigtable/sla'),
    src('Bigtable quotas and limits', 'https://docs.cloud.google.com/bigtable/quotas'),
    src('GoogleSQL for Bigtable overview', 'https://docs.cloud.google.com/bigtable/docs/googlesql-overview'),
    src('Bigtable continuous materialized views', 'https://docs.cloud.google.com/bigtable/docs/continuous-materialized-views'),
    src('Bigtable product page (OpenX, Home Depot, Equifax, Macy’s)', 'https://cloud.google.com/bigtable'),
    src('Customer: Ravelin fraud detection on Bigtable', 'https://cloud.google.com/blog/products/databases/how-ravelin-scales-fraud-detection-with-bigtable'),
  ],
};

const firestore: Product = {
  id: 'firestore',
  name: 'Firestore',
  category: { zh: 'Serverless 文件 database', en: 'Serverless document database' },
  tagline: { zh: '冇 instance、唔使 capacity 規劃、強一致，仲有 real-time sync 同離線支援。按每次讀寫收費。', en: 'No instances, no capacity planning, strongly consistent, with real-time sync and offline support. Billed per read and write.' },
  status: { zh: '兩個 [[edition]]：**Standard**（按文件次數 billing；Native 或 Datastore mode）同 **Enterprise**（按 unit billing；Native 或者 **MongoDB compatibility**；新 query engine）。「Datastore」而家叫「Firestore in Datastore mode」，只建議舊 App Engine app 用。Mode 喺建立 database 嗰刻定死。[!fact]', en: 'Two [[edition|editions]]: **Standard** (per-document pricing; Native or Datastore mode) and **Enterprise** (per-unit pricing; Native or **MongoDB compatibility**; a new query engine). “Datastore” is now “Firestore in Datastore mode”, recommended only for legacy App Engine apps. The mode is fixed when the database is created. [!fact]' },
  problem: { zh: 'App team 想要一個唔使諗 server、唔使估 traffic、可以由手機同網頁直接讀寫嘅後端 database，仲要 data 一改所有裝置 real-time 見到。', en: 'An application team wants a backend database with no servers to think about, no traffic to forecast, readable and writable straight from mobile and web clients, where every device sees a change the moment it happens.' },
  before: { zh: '自己起 MongoDB 或者關係型 database，前面再寫一層 API server 同 WebSocket 做同步，仲要自己處理離線衝突。traffic 一爆就要人手擴容。', en: 'Running your own MongoDB or relational database with an API server and WebSockets in front for sync, and handling offline conflicts yourself. A traffic spike meant scaling by hand.' },
  how: { zh: '- **model**：JSON 樣嘅**文件**放喺 **collection**，文件下面可以有 subcollection。屬於 [[document-database|文件 database]]。\n- **完全 serverless**：冇 instance，自動 scaling，按操作次數收費。\n- **強一致**：multi-region 係 synchronous replication，query 強一致，支援多文件 ACID transaction。[!fact]\n- **Standard edition 每個 query 都要有 index 支持**：單欄 index 自動建，多欄嘅 [[composite-index|composite index]] 要聲明。好處係 query 成本同**結果大細**成正比而唔係 collection 大細；代價係隨意 filter 同 join 好有限。\n- **[[real-time-listener|Real-time listener]]**：client SDK subscription query，data 一變就推送，本地有 cache 支援離線。\n- **Enterprise edition**：新 query engine （有冇 index 都可以查、支援 join 同 aggregation）、MongoDB 相容 API（現有 MongoDB driver 可以直接連）、16 MiB 文件。[!fact]', en: "- **Model**: JSON-like **documents** in **collections**, with subcollections beneath documents. A [[document-database|document database]].\n- **Fully serverless**: no instances, automatic scaling, billed per operation.\n- **Strongly consistent**: multi-region replication is synchronous, queries are strongly consistent, and multi-document ACID transactions are supported. [!fact]\n- **In Standard edition every query must be served by an index**: single-field indexes are automatic, multi-field [[composite-index|composite indexes]] are declared. The benefit is that query cost scales with the **result size**, not the collection size; the price is limited ad-hoc filtering and joins.\n- **[[real-time-listener|Real-time listeners]]**: client SDKs subscribe to a query, receive pushes on change and cache locally for offline use.\n- **Enterprise edition**: a new query engine (queries with or without an index, joins and aggregations), a MongoDB-compatible API (existing MongoDB drivers connect directly) and 16 MiB documents. [!fact]" },
  where: { zh: '佢喺最貼近 user 嘅位置：手機同網頁 app 嘅後端、user profile、商品 catalog、聊天、遊戲狀態，仲有 AI agent 嘅 session 同記憶。通常係新 app 嘅第一個 database；當某部分 data 需要關係型 transaction 或者大規模分析，先再加 AlloyDB／Spanner／BigQuery。', en: 'It sits closest to the user: backends for mobile and web apps, user profiles, catalogues, chat, game state, and session and memory for AI agents. It is often a new application’s first database; AlloyDB / Spanner / BigQuery are added when part of the data needs relational transactions or large-scale analytics.' },
  useWhen: [
    { zh: '手機／網頁 app 要 real-time sync 同離線支援。', en: 'Mobile / web apps that need real-time sync and offline support.' },
    { zh: 'Traffic 未知或者好波動，細 team 唔想做運維：冇 traffic 就冇費用，仲有每日免費額度（5 萬次讀、2 萬次寫、1 GiB）。[!fact]', en: 'Unknown or spiky traffic with a small team and no appetite for operations: no traffic means no bill, and there is a daily free quota (50,000 reads, 20,000 writes, 1 GiB). [!fact]' },
    { zh: 'AI agent 嘅 session、對話紀錄同狀態：schema 彈性、按 usage 計。', en: 'Session, conversation history and state for AI agents: flexible schema, pay per use.' },
    { zh: '想由 MongoDB 搬過嚟但唔想改 driver（Enterprise edition）。SeaMe 由 Standard 轉去 Enterprise 嘅 MongoDB compatibility 去解決庫存超賣，功能 delivery 快咗 20%。[!fact]', en: 'Moving off MongoDB without changing drivers (Enterprise edition). SeaMe moved from Standard to Enterprise with MongoDB compatibility to stop inventory overselling and delivers features 20% faster. [!fact]' },
  ],
  notWhen: [
    { zh: '以關係型 join 同複雜 transaction 為主：用 Cloud SQL／AlloyDB／Spanner。', en: 'Relational joins and complex transactions dominate: use Cloud SQL / AlloyDB / Spanner.' },
    { zh: '大量讀取或者分析：**讀取按文件計**，一個讀 1,000 萬份文件嘅 job 喺 Standard 要 $3（1,000 萬 ÷ 10 萬 × $0.03），每日行幾百次就係大數。搬去 BigQuery。', en: 'Heavy reads or analytics: **reads are billed per document**, so one job that reads 10 million documents costs $3 on Standard (10M ÷ 100k × $0.03), and a few hundred runs a day adds up. Move it to BigQuery.' },
    { zh: '長期高寫入量：按次收費會貴過買 node。10,000 writes/s 維持一個月，Standard 淨寫入費約 $23,650。（公式：10,000 × 3,600 × 730 ÷ 100,000 × $0.09）', en: 'Sustained high write rates: per-operation billing overtakes buying nodes. 10,000 writes/s held for a month costs about $23,650 in write charges on Standard. (Formula: 10,000 × 3,600 × 730 ÷ 100,000 × $0.09)' },
    { zh: '需要完整 MongoDB 功能對等：佢係 Firestore engine 上面嘅 MongoDB 相容 **API**，要先驗證 driver 同功能覆蓋。', en: 'Full MongoDB feature parity is required: it is a MongoDB-compatible **API** on Firestore’s engine, so validate driver and feature coverage first.' },
  ],
  alternatives: [
    { name: 'Bigtable', note: { zh: '量大、長期高 throughput、按 key access。', en: 'Large, sustained high throughput with key-based access.' } },
    { name: 'Spanner / AlloyDB', note: { zh: '要關係型 schema 同 SQL。', en: 'When a relational schema and SQL are needed.' } },
    { name: 'MongoDB Atlas (Google Cloud Marketplace)', note: { zh: '要真正嘅 MongoDB 功能同 ecosystem；可以經 Marketplace 買。[!assume]', en: 'When real MongoDB features and ecosystem are required; can be bought through the Marketplace. [!assume]' } },
    { name: 'Amazon DynamoDB / Azure Cosmos DB', note: { zh: '其他雲嘅 serverless NoSQL；客人喺邊個雲就用邊個。[!assume]', en: 'The serverless NoSQL options on the other clouds; customers use the one on the cloud they are in. [!assume]' } },
  ],
  pricing: { zh: '牌價（us-central1）[!fact]：\n\n**Standard**（按文件）：讀 **$0.03／10 萬份**、寫 **$0.09／10 萬份**、刪 $0.01／10 萬份；storage 約 $0.15／GiB／月。每日免費：5 萬次讀、2 萬次寫、2 萬次刪、1 GiB；每個 project 一個免費 database。\n\n**Enterprise**（按 unit）：read unit $0.05／百萬（每 4 KiB 一級）、write unit $0.26／百萬（每 1 KiB 一級）、real-time update unit $0.30／百萬；storage 約 $0.24／GiB／月。\n\n兩個 edition 嘅 billing 單位唔同，唔可以直接比 unit price，要用實際文件大細同讀寫比例計。SLA：regional 99.99%、multi-region 99.999%。', en: 'List prices (us-central1) [!fact]:\n\n**Standard** (per document): reads **$0.03 per 100k**, writes **$0.09 per 100k**, deletes $0.01 per 100k; storage about $0.15/GiB-month. Free each day: 50,000 reads, 20,000 writes, 20,000 deletes, 1 GiB; one free database per project.\n\n**Enterprise** (per unit): read units $0.05 per million (4 KiB tranches), write units $0.26 per million (1 KiB tranches), real-time update units $0.30 per million; storage about $0.24/GiB-month.\n\nThe two editions bill in different units, so unit prices cannot be compared directly; model it with real document sizes and read/write ratios. SLA: 99.99% regional, 99.999% multi-region.' },
  googleMoney: { zh: 'Google 收**每次讀、寫、刪**同 storage GiB。冇底價，所以單一客人起步 consumption 好細；Google 賺嘅係 (1) 海量開發者（官方話每月 75 萬以上活躍開發者）[!fact] 同 (2) 成功嘅 app traffic 上升之後自動跟住升嘅 consumption。佢亦係開發者進入 Google Cloud 嘅入口，之後帶動 Cloud Run、Gemini API、BigQuery。[!assume]', en: 'Google bills **every read, write and delete** plus storage GiB. There is no floor, so a single customer starts very small; Google earns from (1) a very large developer base (it cites 750,000+ monthly active developers) [!fact] and (2) consumption that rises automatically as a successful app’s traffic grows. It is also a developer on-ramp to Google Cloud, pulling through Cloud Run, the Gemini API and BigQuery. [!assume]' },
  partnerMoney: { zh: 'Firestore 本身好少有獨立嘅 database 專案；SI 嘅收入係**成個 app** [!conv]：\n\n- **App 開發同現代化**：手機／網頁 app、agent 應用，Firestore 係其中一件。\n- **MongoDB migration**：驗證相容性、搬 data、改 query （Enterprise edition）。\n- **成本同 data model 優化**：好多客人嘅 bill 突然升係因為 listener 或者 query 設計令讀取次數爆升；幫佢哋重新設計文件結構同 index 係實在嘅 consultant 工作。\n- **畢業路線**：當 app 大到需要關係型 transaction 或者分析，幫佢將部分 data 搬去 AlloyDB／Spanner／BigQuery。\n\n面試講法：Firestore 嘅 partner 價值唔喺 database，喺佢後面嗰個 app 同之後嘅擴張。', en: 'Firestore rarely has a standalone database project; SI revenue is **the whole application** [!conv]:\n\n- **Application development and modernisation**: mobile / web apps and agent applications, with Firestore as one component.\n- **MongoDB migrations**: validating compatibility, moving data, adjusting queries (Enterprise edition).\n- **Cost and data-model optimisation**: many surprise bills come from listeners or query designs that multiply reads; redesigning documents and indexes is real advisory work.\n- **The graduation path**: when the app grows into relational transactions or analytics, moving part of the data to AlloyDB / Spanner / BigQuery.\n\nInterview line: the partner value of Firestore is not the database but the application behind it and the expansion after it.' },
  pitch: {
    cfo: { zh: '新產品未有 user 之前，database 成本接近零；有 user 先有費用，唔使預先買 capacity。要管理嘅風險係 usage：每次讀寫都計錢，所以 app 設計得唔好，bill 會隨 user 數升得快過收入。我哋會喺設計階段就計好每個活躍 user 嘅成本。', en: "Before a new product has users, the database costs close to nothing; cost arrives with users, and no capacity is bought up front. The risk to manage is usage: every read and write is billed, so a badly designed app can grow its bill faster than its revenue. We model the cost per active user at design time." },
    cto: { zh: '冇 server、冇 capacity 規劃，強一致加多文件 transaction，client SDK 自帶 real-time sync 同離線 cache。限制要知：Standard edition 每個 query 都要 index，join 同隨意 filter 有限；Enterprise edition 嘅新 engine 同 MongoDB 相容 API 放寬咗呢啲限制，但 mode 喺建庫時定死，要一開始揀啱。', en: "No servers and no capacity planning; strong consistency with multi-document transactions; client SDKs with real-time sync and an offline cache built in. Know the limits: on Standard edition every query needs an index, and joins and ad-hoc filters are limited. The Enterprise edition's new engine and MongoDB-compatible API relax that, but the mode is fixed when the database is created, so choose it correctly up front." },
    cdo: { zh: 'App 同 agent 產生嘅 user 行為 data 係最有價值嘅第一方 data，但佢哋喺文件 database 入面係為 app 而設計，唔係為分析。要一開始就規劃點樣將呢啲 data 持續送入 BigQuery，否則到你想做個人化或者 training model 嗰陣，data 已經分散晒。', en: "The behavioural data that apps and agents generate is your most valuable first-party data, but in a document database it is shaped for the app, not for analysis. Plan from the start how it flows continuously into BigQuery; otherwise, by the time you want personalisation or model training, the data is already scattered." },
  },
  interviewQs: [
    { q: { zh: 'Firestore 嘅收費模式有咩陷阱？', en: 'What are the traps in Firestore’s pricing model?' }, a: { zh: '按**操作**而唔係按 capacity 計。三個常見陷阱 [!conv]：(1) 一個 query 回傳 1,000 份文件就計 1,000 次讀取，列表頁同 dashboard 最易中；(2) real-time listener 每次有變動都會再計讀取；(3) 長期高寫入量：1,000 writes/s 維持一個月約 $2,365（Standard 牌價）。所以佢喺細同波動嘅 workload 最抵，喺穩定高 throughput 就比買 node 嘅 Bigtable 或者 Spanner 貴。', en: 'It bills **operations**, not capacity. Three common traps [!conv]: (1) a query that returns 1,000 documents is 1,000 reads, which hits list pages and dashboards; (2) real-time listeners bill reads again whenever data changes; (3) sustained high write rates: 1,000 writes/s for a month is about $2,365 at Standard list price. So it is best value for small and spiky workloads and more expensive than node-based Bigtable or Spanner at steady high throughput.' } },
    { q: { zh: '點解 Firestore 嘅 query 有咁多限制？', en: 'Why are Firestore queries so restricted?' }, a: { zh: '係刻意嘅設計：Standard edition 嘅每個 query 都要由 index 直接答，所以 query 時間同成本取決於**結果大細**，唔係 data 總量。咁先可以保證 data 由 1 GB 增到 1 TB 個 app 都一樣快。代價係冇 join、複雜 filter 要預先建 composite index，每份文件最多 40,000 個 index 項、文件上限 1 MiB。[!fact] Enterprise edition 嘅新 engine 放寬咗（可以冇 index query、有 join），但冇 index 嘅 query 就會按掃過嘅 data 計錢。', en: 'By design: on Standard edition every query is answered straight from an index, so query time and cost depend on the **result size**, not total data. That is what keeps an app equally fast as data grows from 1 GB to 1 TB. The price is no joins, composite indexes declared in advance for complex filters, at most 40,000 index entries per document and a 1 MiB document limit. [!fact] The Enterprise edition’s new engine relaxes this (index-free queries, joins), but an unindexed query is billed for the data it scans.' } },
    { q: { zh: '「Firestore 兼容 MongoDB」，可以直接 lift-and-shift 嗎？', en: '“Firestore is MongoDB-compatible”: can you lift and shift?' }, a: { zh: '要小心講。佢係 Firestore engine 上面嘅 MongoDB 相容 **API**，只限 Enterprise edition：現有 driver 同 MQL 可以連，但唔等於所有 MongoDB 功能都有，billing 單位（read／write unit）亦同 MongoDB 完全唔同。正確做法：先用真實 workload 驗證 driver 同功能覆蓋、再用真實文件大細估成本，然後先承諾時間表。', en: 'Phrase it carefully. It is a MongoDB-compatible **API** on Firestore’s engine, Enterprise edition only: existing drivers and MQL connect, but that is not every MongoDB feature, and the billing unit (read / write units) is nothing like MongoDB’s. The right sequence: validate driver and feature coverage with the real workload, estimate cost with real document sizes, and only then commit to a timeline.' } },
    { q: { zh: 'Firestore 同 Bigtable 都係 NoSQL，點揀？', en: 'Firestore and Bigtable are both NoSQL; how do you choose?' }, a: { zh: '睇邊個讀寫同量有幾大。Firestore：**app 同 user**直接讀寫，文件 model、強一致、real-time、serverless，底價 $0。Bigtable：**後端系統同 pipeline**讀寫，wide-column、只靠 row key、throughput 極高，底價約 $475／月。經驗法則：少過大約 1 TB 而 traffic 一般就 Firestore；TB 級以上兼長期高 throughput 就 Bigtable。[!conv]', en: 'By who reads and writes it, and how much. Firestore: **apps and users** read and write directly; document model, strong consistency, real-time, serverless, $0 floor. Bigtable: **backend systems and pipelines** read and write; wide-column, row key only, extreme throughput, a floor of about $475/month. Rule of thumb: under roughly 1 TB with modest traffic, Firestore; terabytes and sustained high throughput, Bigtable. [!conv]' } },
  ],
  sources: [
    src('Firestore pricing (Standard)', 'https://cloud.google.com/firestore/pricing'),
    src('Firestore Enterprise pricing', 'https://cloud.google.com/firestore/enterprise/pricing'),
    src('Firestore editions overview', 'https://docs.cloud.google.com/firestore/docs/editions-overview'),
    src('Firestore with MongoDB compatibility overview', 'https://docs.cloud.google.com/firestore/mongodb-compatibility/docs/overview'),
    src('Firestore or Datastore mode', 'https://docs.cloud.google.com/firestore/docs/firestore-or-datastore'),
    src('Firestore quotas and limits', 'https://docs.cloud.google.com/firestore/quotas'),
    src('Firestore SLA', 'https://cloud.google.com/firestore/sla'),
    src('Firestore product page', 'https://cloud.google.com/firestore'),
    src('Customer: SeaMe', 'https://cloud.google.com/customers/seame'),
  ],
};

/* ------------------------------------------------------------------ */
/* Comparison, BigQuery paths, quiz                                     */
/* ------------------------------------------------------------------ */

const compare: Matrix = {
  title: { zh: '五個 operational database 並排比較', en: 'The five operational databases side by side' },
  cols: ['', 'Cloud SQL', 'AlloyDB', 'Spanner', 'Bigtable', 'Firestore'],
  rows: [
    { head: { zh: 'Data model', en: 'Data model' }, cells: [
      { zh: '關係型；真 MySQL／PostgreSQL／SQL Server', en: 'Relational; real MySQL / PostgreSQL / SQL Server' },
      { zh: '關係型；PostgreSQL 相容，加 columnar 同 vector', en: 'Relational; PostgreSQL-compatible plus columnar and vector' },
      { zh: '關係型，加 graph／全文／vector （Enterprise）', en: 'Relational, plus graph / full-text / vector (Enterprise)' },
      { zh: 'Wide-column：row key → 稀疏欄', en: 'Wide-column: row key → sparse columns' },
      { zh: '文件（collection → document）', en: 'Documents (collection → document)' },
    ] },
    { head: { zh: '寫入 scaling', en: 'Write scaling' }, cells: [
      { zh: '**唔得**：一部 primary，只可以 scale up', en: '**No**: one primary, scale up only' },
      { zh: '**唔得**：一部 primary；讀取可以去到 20 個 node', en: '**No**: one primary; reads scale to 20 nodes' },
      { zh: '**得**：加 node；regional 約 3,500 writes/s 一個 node', en: '**Yes**: add nodes; about 3,500 writes/s per regional node' },
      { zh: '**得**：加 node；SSD 約 14,000 writes/s 一個 node', en: '**Yes**: add nodes; about 14,000 writes/s per SSD node' },
      { zh: '**得**：serverless 自動；留意 hotspot', en: '**Yes**: automatic and serverless; watch for hotspots' },
    ] },
    { head: { zh: 'Transaction 同 consistency', en: 'Transactions and consistency' }, cells: [
      { zh: '完整 ACID（單機）', en: 'Full ACID (one node)' },
      { zh: '完整 ACID（單機）', en: 'Full ACID (one node)' },
      { zh: '分散式 ACID；external consistency', en: 'Distributed ACID; external consistency' },
      { zh: '只限單行 transaction', en: 'Single-row transactions only' },
      { zh: '多文件 ACID；強一致', en: 'Multi-document ACID; strongly consistent' },
    ] },
    { head: { zh: '跨 region', en: 'Across regions' }, cells: [
      { zh: 'Asynchronous replica（RPO 大過零）', en: 'Asynchronous replicas (RPO above zero)' },
      { zh: 'Asynchronous secondary cluster，最多 5 個', en: 'Asynchronous secondary clusters, up to 5' },
      { zh: '**同步** Paxos（要 Enterprise Plus）', en: '**Synchronous** Paxos (needs Enterprise Plus)' },
      { zh: 'Cluster 之間 asynchronous、eventually consistent', en: 'Asynchronous, eventually consistent between clusters' },
      { zh: 'Multi-region location 入面同步', en: 'Synchronous inside a multi-region location' },
    ] },
    { head: { zh: '規模上限', en: 'Size ceiling' }, cells: [
      { zh: '64 TB（Hyperdisk 128 TB）；最大 128 至 192 vCPU', en: '64 TB (128 TB with Hyperdisk); up to 128–192 vCPU' },
      { zh: '每 cluster 128 TiB；288 vCPU / 2,232 GiB', en: '128 TiB per cluster; 288 vCPU / 2,232 GiB' },
      { zh: '每 node 10 TiB，加 node 就加', en: '10 TiB per node; add nodes for more' },
      { zh: '每 SSD node 5 TB；PB 級', en: '5 TB per SSD node; petabyte scale' },
      { zh: '冇 capacity 規劃；文件上限 1 MiB', en: 'No capacity planning; 1 MiB document limit' },
    ] },
    { head: { zh: '最高 SLA', en: 'Top SLA' }, cells: [
      { zh: '99.99%（Enterprise Plus）；Enterprise 99.95% 唔計維護', en: '99.99% (Enterprise Plus); Enterprise is 99.95% excluding maintenance' },
      { zh: '99.99%（HA instance）', en: '99.99% (HA instances)' },
      { zh: 'Regional 99.99%；multi／dual-region **99.999%**', en: 'Regional 99.99%; multi / dual-region **99.999%**' },
      { zh: '99.999% 要 3 個以上 region 加 multi-cluster routing；單 cluster 99.9%', en: '99.999% needs 3+ regions with multi-cluster routing; 99.9% single cluster' },
      { zh: 'Regional 99.99%；multi-region 99.999%', en: 'Regional 99.99%; multi-region 99.999%' },
    ] },
    { head: { zh: '相容性／migration 工夫', en: 'Compatibility / migration effort' }, cells: [
      { zh: '**最低**：engine 一樣，DMS 同質 migration', en: '**Lowest**: same engine, DMS homogeneous migration' },
      { zh: 'PostgreSQL 低；Oracle 中至高（要改 code）', en: 'Low from PostgreSQL; medium to high from Oracle (code conversion)' },
      { zh: '**高**：schema 同 key 重新設計；PG interface 只係方言', en: '**High**: schema and key redesign; the PG interface is a dialect' },
      { zh: 'HBase 低；其他要重新設計 data model', en: 'Low from HBase; otherwise a data-model redesign' },
      { zh: 'MongoDB 中（Enterprise API，要驗證）；其他要重寫', en: 'Medium from MongoDB (Enterprise API, validate first); otherwise a rewrite' },
    ] },
    { head: { zh: '收費單位', en: 'Pricing unit' }, cells: [
      { zh: 'vCPU + memory 鐘數（HA 雙倍）+ storage', en: 'vCPU + memory hours (HA doubles) + storage' },
      { zh: 'vCPU + memory 鐘數（每個 node）+ 共用 storage', en: 'vCPU + memory hours (per node) + shared storage' },
      { zh: 'Node／PU 鐘數（已包 replica）+ storage', en: 'Node / PU hours (replicas included) + storage' },
      { zh: 'Node 鐘數 × cluster 數 + storage', en: 'Node hours × clusters + storage' },
      { zh: '每次讀／寫／刪 + storage', en: 'Per read / write / delete + storage' },
    ] },
    { head: { zh: '牌價底價', en: 'List-price floor' }, cells: [
      { zh: 'Shared-core 每月幾十美元', en: 'Tens of dollars a month (shared-core)' },
      { zh: '約 $227／月一個 2 vCPU node（HA 約 $455）', en: 'About $227/month per 2-vCPU node (about $455 HA)' },
      { zh: '約 $66／月（100 PU Standard）', en: 'About $66/month (100 PU Standard)' },
      { zh: '約 $475／月（1 個 node）', en: 'About $475/month (1 node)' },
      { zh: '$0（免費額度）', en: '$0 (free quota)' },
    ] },
    { head: { zh: 'HTAP／分析接駁', en: 'HTAP / analytics hooks' }, cells: [
      { zh: '弱：用 read replica 加 federated query，或者 Datastream', en: 'Weak: read replica with federated queries, or Datastream' },
      { zh: 'In-memory columnar engine；Datastream；federation（Preview）', en: 'In-memory columnar engine; Datastream; federation (Preview)' },
      { zh: 'Columnar engine + Data Boost；BigQuery external dataset', en: 'Columnar engine + Data Boost; BigQuery external datasets' },
      { zh: 'Data Boost；BigQuery external table；continuous materialized view', en: 'Data Boost; BigQuery external tables; continuous materialized views' },
      { zh: '冇；要另外送去 BigQuery', en: 'None; export to BigQuery separately' },
    ] },
    { head: { zh: '典型客人', en: 'Typical customer' }, cells: [
      { zh: '大量中小型庫；套裝軟件。Airwallex、Global Payments', en: 'Fleets of small and medium databases; packaged apps. Airwallex, Global Payments' },
      { zh: 'Oracle 遷出；核心 PostgreSQL 系統。Urban Outfitters、Apex Fintech', en: 'Oracle exits; core PostgreSQL systems. Urban Outfitters, Apex Fintech' },
      { zh: '支付、分類帳、庫存、遊戲。Dojo、Merpay、Current', en: 'Payments, ledgers, inventory, gaming. Dojo, Merpay, Current' },
      { zh: '廣告、反 fraud、IoT、個人化。OpenX、Ravelin', en: 'Adtech, fraud, IoT, personalisation. OpenX, Ravelin' },
      { zh: '手機／網頁 app、agent 狀態。SeaMe、The Home Depot', en: 'Mobile / web apps, agent state. SeaMe, The Home Depot' },
    ] },
  ],
  caption: { zh: '數字係 us-central1 牌價同官方文件嘅上限，2026-12-12 查閱；底價係按牌價計算。各產品卡嘅來源有連結。[!fact]', en: 'Figures are us-central1 list prices and documented limits as read on 2026-12-12; floors are arithmetic on list prices. Links are in each product card’s sources. [!fact]' },
};

const bqPaths: FlowDiagram = {
  title: { zh: 'Operational database 同 BigQuery 之間嘅路', en: 'The paths between operational databases and BigQuery' },
  cols: [
    {
      label: { zh: '營運（transaction）', en: 'Operational' },
      nodes: [
        { id: 'o-pg', label: 'Cloud SQL / AlloyDB', sub: { zh: '同埋 Oracle 等外部庫', en: 'and external DBs (Oracle…)' }, kind: 'source', note: { zh: '單一 writer 嘅關係型庫。直接喺 primary 上面行分析 query 會拖慢 transaction，所以要用下面其中一條路。', en: 'Single-writer relational databases. Running analytics on the primary slows transactions, so use one of the paths to the right.' } },
        { id: 'o-sp', label: 'Spanner', kind: 'source', note: { zh: 'Spanner 同 BigQuery 嘅整合最深：Datastream、federated query、external dataset、Data Boost，仲有 reverse ETL 寫返入嚟。', en: 'Spanner has the deepest BigQuery integration: Datastream, federated queries, external datasets, Data Boost, and reverse ETL back in.' } },
        { id: 'o-bt', label: 'Bigtable', kind: 'source', note: { zh: 'BigQuery 可以用 external table 直接讀 Bigtable。', en: 'BigQuery can read Bigtable directly through external tables.' } },
      ],
    },
    {
      label: { zh: '點樣去 BigQuery', en: 'How it reaches BigQuery' },
      nodes: [
        { id: 'm-ds', label: 'Datastream', sub: { zh: 'CDC replication 一份', en: 'CDC, makes a copy' }, kind: 'ingest', note: { zh: '**replication**：讀來源嘅 log（binlog、WAL、LogMiner、change stream），將 backfill 同之後嘅改動近乎 real-time 寫入 BigQuery、Cloud Storage 或者 Iceberg 表。來源：MySQL、PostgreSQL、AlloyDB、SQL Server、Oracle、MongoDB、Spanner、Salesforce。收費：CDC $2.00／GiB（首 2,500 GiB／月），AlloyDB 同 Spanner → BigQuery 每月 100 GiB 免費。[!fact]', en: '**Replicate**: reads the source’s log (binlog, WAL, LogMiner, change streams) and writes the backfill and subsequent changes into BigQuery, Cloud Storage or Iceberg tables in near real time. Sources: MySQL, PostgreSQL, AlloyDB, SQL Server, Oracle, MongoDB, Spanner, Salesforce. Pricing: CDC $2.00/GiB (first 2,500 GiB/month); 100 GiB/month free for AlloyDB and Spanner → BigQuery. [!fact]' } },
        { id: 'm-fed', label: { zh: 'Federated query', en: 'Federated query' }, sub: { zh: '就地讀，唔 replication', en: 'read in place, no copy' }, kind: 'transform', note: { zh: '**就地讀**：BigQuery 用 `EXTERNAL_QUERY` 將 query 推去來源庫執行（用來源嘅 SQL 方言），結果再同 BigQuery 表 join。Spanner、Cloud SQL、AlloyDB 係 GA。data 永遠最新，但慢過原生 storage，仲會用來源庫嘅資源：Cloud SQL 要指去 **read replica**。[!fact]', en: '**Read in place**: BigQuery’s `EXTERNAL_QUERY` pushes a query to the source database (in the source’s SQL dialect) and joins the result with BigQuery tables. GA for Spanner, Cloud SQL and AlloyDB. Always fresh, but slower than native storage and it uses the source’s resources: point Cloud SQL connections at a **read replica**. [!fact]' } },
        { id: 'm-ext', label: { zh: 'External dataset／table', en: 'External dataset / table' }, sub: { zh: '配 Data Boost', en: 'with Data Boost' }, kind: 'transform', note: { zh: '**當係 BigQuery 表咁查**：Spanner external dataset 將成個 Spanner database 顯示成唯讀嘅 BigQuery 表，用 BigQuery SQL 查；Bigtable 用 external table。配合 **Data Boost**（獨立 serverless compute）就唔會影響 transaction traffic；Spanner columnar engine 會加快呢類 scan。[!fact]', en: '**Query it like a BigQuery table**: a Spanner external dataset exposes a whole Spanner database as read-only BigQuery tables queried in BigQuery SQL; Bigtable uses external tables. With **Data Boost** (isolated serverless compute) it does not touch transactional traffic, and the Spanner columnar engine accelerates these scans. [!fact]' } },
      ],
    },
    {
      label: { zh: '分析', en: 'Analytics' },
      nodes: [
        { id: 'bq', label: 'BigQuery', sub: { zh: '歷史、跨系統、AI', en: 'history, cross-system, AI' }, kind: 'analytics', note: { zh: 'BigQuery 唔適合直接 serve app：冇低 latency 嘅逐行 OLTP、有 DML quota、latency 係秒級。所以計好嘅結果要送返去 operational database。', en: 'BigQuery should not serve the application directly: no low-latency row-level OLTP, DML quotas, and seconds-scale latency. So computed results are sent back to an operational database.' } },
      ],
    },
    {
      label: { zh: '點樣送返出去', en: 'How results go back' },
      nodes: [
        { id: 'b-retl', label: 'Reverse ETL', sub: 'EXPORT DATA', kind: 'transform', note: { zh: '**批量寫返**：`EXPORT DATA` 將 query 結果寫入 Spanner 或者 Bigtable（寫入 Spanner 要 BigQuery Enterprise 或以上嘅 reservation）。例子：每晚計好嘅客戶分層寫入 Spanner 畀 app 讀。BigQuery → AlloyDB 嘅一鍵 reverse ETL 仍然係 Preview。[!fact]', en: '**Batch write-back**: `EXPORT DATA` writes query results into Spanner or Bigtable (to Spanner it needs a BigQuery Enterprise or higher reservation). Example: customer segments computed nightly and written to Spanner for the app. One-click reverse ETL from BigQuery to AlloyDB is still Preview. [!fact]' } },
        { id: 'b-cq', label: { zh: 'Continuous query', en: 'Continuous queries' }, sub: { zh: '持續 streaming 寫出', en: 'streaming write-out' }, kind: 'transform', note: { zh: '**持續寫返**：一條長期運行嘅 SQL，新 data 一到就處理，輸出去 BigQuery 表、Pub/Sub、Bigtable 或者 Spanner。例子：real-time 計 feature 再寫入 Bigtable 畀反 fraud model。[!fact]', en: '**Continuous write-back**: a long-running SQL statement that processes rows as they arrive and outputs to BigQuery tables, Pub/Sub, Bigtable or Spanner. Example: computing features in real time and writing them to Bigtable for a fraud model. [!fact]' } },
      ],
    },
    {
      label: { zh: '低 latency serving', en: 'Low-latency serving' },
      nodes: [
        { id: 's-sp', label: 'Spanner', sub: { zh: '要 transaction 嘅 serving', en: 'transactional serving' }, kind: 'app' },
        { id: 's-bt', label: 'Bigtable', sub: { zh: 'Feature、profile', en: 'features, profiles' }, kind: 'app' },
      ],
    },
  ],
  edges: [
    { from: 'o-pg', to: 'm-ds', animated: true }, { from: 'o-sp', to: 'm-ds', animated: true },
    { from: 'o-pg', to: 'm-fed', dashed: true }, { from: 'o-sp', to: 'm-fed', dashed: true },
    { from: 'o-sp', to: 'm-ext', dashed: true }, { from: 'o-bt', to: 'm-ext', dashed: true },
    { from: 'm-ds', to: 'bq', animated: true }, { from: 'm-fed', to: 'bq', dashed: true }, { from: 'm-ext', to: 'bq', dashed: true },
    { from: 'bq', to: 'b-retl' }, { from: 'bq', to: 'b-cq', animated: true },
    { from: 'b-retl', to: 's-sp' }, { from: 'b-retl', to: 's-bt' }, { from: 'b-cq', to: 's-sp', animated: true }, { from: 'b-cq', to: 's-bt', animated: true },
  ],
  caption: { zh: '實線有流動 = data 被 replication；虛線 = 就地讀取，data 冇搬。右邊嘅 Spanner 同 Bigtable 可以同左邊係同一個 instance。Firestore 唔喺我查到嘅 Datastream 來源清單入面，佢去 BigQuery 嘅路要另外確認。[!assume]', en: 'Moving solid lines = data is copied; dashed lines = read in place, nothing moves. The Spanner and Bigtable on the right can be the same instances as on the left. Firestore is not in the Datastream source list I checked, so confirm its route to BigQuery separately. [!assume]' },
};

const spannerInterview: InterviewQ = {
  id: 'iq:products-spanner-vs-alloydb',
  cat: 'product',
  q: { zh: '幾時你會建議 Spanner 而唔係 AlloyDB？', en: 'When would you recommend Spanner instead of AlloyDB?' },
  assessing: { zh: '考你知唔知兩者嘅**architecture 分界線**（單一 writer 對分散式寫入；asynchronous 對同步跨 region replication），同埋你會唔會老實講 Spanner 嘅 migration 代價，而唔係背「Spanner 係 global」。對 partner 角色，仲考你知唔知兩種專案嘅服務形狀完全唔同。', en: 'Whether you know the **architectural dividing line** (single writer versus distributed writes; asynchronous versus synchronous cross-region replication) and whether you will be honest about Spanner’s migration cost instead of reciting “Spanner is global”. For a partner role it also tests whether you know the two project shapes are completely different.' },
  framework: { zh: '1. 先講預設（AlloyDB）同原因（PostgreSQL 相容、migration 平）。\n2. 講三個觸發點：寫入／data 超過一部 primary；region 級零 RPO 或 99.999%；多 region 強一致。\n3. 講代價：schema 同 key 重新設計、PG 只係方言、multi-region 價錢。\n4. 補一句 regional Spanner 係正當選擇。\n5. 用一條澄清問題收尾，顯示你會先問再賣。', en: '1. State the default (AlloyDB) and why (PostgreSQL compatibility, cheap migration).\n2. Give the three triggers: writes / data beyond one primary; region-level zero RPO or 99.999%; strong consistency across regions.\n3. Give the price: schema and key redesign, a PG dialect only, multi-region cost.\n4. Add that regional Spanner is a legitimate choice.\n5. Close with a clarifying question, to show you ask before you sell.' },
  strong: {
    en: "My default for a PostgreSQL-shaped application is AlloyDB, because it keeps extensions, PL/pgSQL and the existing ORM, so it is the cheapest migration, and it gives 99.99 percent availability and in-memory analytics. I move to Spanner when one of three things is true. First, writes or data volume outgrow a single primary, or the team is already sharding, because AlloyDB scales reads, not writes. Second, the business needs zero data loss when a whole region fails, or five nines with no maintenance windows; AlloyDB's cross-region replication is asynchronous, Spanner's is synchronous. Third, users in several regions must see one consistent truth, like a ledger or inventory. And I am upfront about the price: Spanner means redesigning the schema and primary keys, its PostgreSQL interface is a dialect so stored procedures and triggers get rewritten, and multi-region costs roughly three times regional. It does not have to be global, though; plenty of customers run regional Spanner purely for scale-out writes and zero downtime. So before recommending either, I would ask: what is your peak write rate in three years, and what does an hour of downtime cost you?",
    zh: '對 PostgreSQL 形狀嘅 app，我預設係 AlloyDB：保留 extension、PL/pgSQL 同現有 ORM，migration 最平，仲有 99.99% 同 in-memory 分析。三種情況我會轉推 Spanner：寫入或者 data 量超過一部 primary（AlloyDB 只 scaling 讀取）；region 故障要零 data 損失或者五個九兼冇維護視窗（AlloyDB 跨 region 係 asynchronous，Spanner 係同步）；多個 region 嘅 user 要睇到同一個一致嘅數。代價我會講明：要重新設計 schema 同 primary key，PostgreSQL interface 只係方言，multi-region 大約係 regional 嘅三倍價。佢唔一定要 global，好多客人用 regional Spanner 純粹為咗寫入 scaling 同零停機。所以我會先問：三年後嘅高峰寫入量係幾多？停機一個鐘嘅代價係幾多？',
  },
  weak: {
    en: 'Spanner is for global applications and AlloyDB is for regional ones, and Spanner is more scalable, so for big customers I would recommend Spanner.',
    why: { zh: '三個錯：(1)「global 對 regional」係市場宣傳嘅簡化，regional Spanner 好常見；(2) 冇講點解（單一 writer、非 synchronous replication）；(3) 冇提 migration 代價，面試官會認為你會賣錯產品畀客人，令 partner 個專案超支。', en: 'Three faults: (1) “global versus regional” is marketing shorthand, and regional Spanner is common; (2) it gives no mechanism (single writer, asynchronous replication); (3) it ignores migration cost, so the interviewer concludes you would sell the wrong product and leave the partner with an overrun.' },
  },
  followups: [
    { zh: '個客人話「我哋要 PostgreSQL 相容，但都要 99.999%」，你點處理？', en: 'The customer says “we need PostgreSQL compatibility and 99.999%”. What do you do?' },
    { zh: 'AWS 提出 Aurora DSQL，你點定位 Spanner？', en: 'AWS proposes Aurora DSQL. How do you position Spanner?' },
    { zh: 'SI 應該點樣為 Spanner migration 報價：fixed price 定 T&M？', en: 'How should an SI price a Spanner migration: fixed price or T&M?' },
  ],
};

const quiz: QuizQ[] = [
  {
    q: { zh: '一間香港保險公司要將 60 個 SQL Server 同 MySQL database 搬離機房，全部係 vendor 套裝軟件，最大嗰個 400 GB，寫入量好低。你建議咩？', en: 'A Hong Kong insurer wants 60 SQL Server and MySQL databases out of its data centre. All back vendor-packaged software, the largest is 400 GB, and write volume is low. What do you recommend?' },
    options: [
      { zh: '全部搬去 Spanner，一步到位', en: 'Move them all to Spanner in one step' },
      { zh: 'Cloud SQL，用 DMS 做同質 migration', en: 'Cloud SQL, using DMS homogeneous migrations' },
      { zh: 'AlloyDB，因為效能最好', en: 'AlloyDB, because it performs best' },
      { zh: 'Bigtable，因為最平', en: 'Bigtable, because it is cheapest' },
    ],
    answer: 1,
    explain: { zh: '套裝軟件要**原裝 engine**，而 AlloyDB 同 Spanner 都冇 SQL Server 或者 MySQL。寫入低、data 細，一部機綽綽有餘。Cloud SQL migration 風險最低，DMS 同質 migration 工具免費。Spanner 要改 schema 同 code，套裝軟件根本改唔到。', en: 'Packaged software needs the **stock engine**, and neither AlloyDB nor Spanner offers SQL Server or MySQL. Low writes and small data fit one machine easily. Cloud SQL is the lowest-risk migration and DMS homogeneous migration is a free tool. Spanner needs schema and code changes that packaged software cannot take.' },
  },
  {
    q: { zh: '一間銀行想將一個 Oracle 核心周邊系統（大量 PL/SQL，8 TB，高峰每秒 3,000 次寫入）搬去 open source，要求 99.99%。跨 region 災備接受幾秒 data 損失。', en: 'A bank wants to move an Oracle core-adjacent system (heavy PL/SQL, 8 TB, peak 3,000 writes per second) to open source with 99.99% availability. Cross-region DR may lose a few seconds of data.' },
    options: [
      { zh: 'Spanner multi-region', en: 'Spanner multi-region' },
      { zh: 'AlloyDB，HA primary 加跨 region secondary cluster', en: 'AlloyDB, HA primary plus a cross-region secondary cluster' },
      { zh: 'Firestore Enterprise', en: 'Firestore Enterprise' },
      { zh: 'Cloud SQL Enterprise（非 Plus）', en: 'Cloud SQL Enterprise (not Plus)' },
    ],
    answer: 1,
    explain: { zh: '三個事實決定：寫入量一部 primary 頂得住；PL/SQL 轉 PL/pgSQL 遠比重寫成 Spanner 容易，DMS 支援 Oracle → AlloyDB；接受非零 RPO 所以 asynchronous secondary cluster 夠用。AlloyDB HA 有 99.99%。Cloud SQL Enterprise 只有 99.95% 而且唔計維護。Spanner 做得到但 migration 成本高好多，而客人並冇需要佢嘅理由。', en: 'Three facts decide it: one primary can carry the writes; PL/SQL to PL/pgSQL is far easier than a rewrite for Spanner, and DMS supports Oracle → AlloyDB; a non-zero RPO is acceptable, so asynchronous secondary clusters suffice. AlloyDB HA carries 99.99%. Cloud SQL Enterprise is only 99.95% and excludes maintenance. Spanner could do it at a much higher migration cost for a need the customer does not have.' },
  },
  {
    q: { zh: '一個支付 platform 而家用 12 個 MySQL shard，跨 shard 轉帳靠 app 自己補償。業務只喺一個國家，監管要求 data 留喺境內，但要 region 故障零 data 損失。', en: 'A payments platform runs 12 MySQL shards, with cross-shard transfers compensated in application code. It operates in one country, regulation keeps data in-country, and it needs zero data loss if a region fails.' },
    options: [
      { zh: 'AlloyDB 加 20 個 read node', en: 'AlloyDB with 20 read nodes' },
      { zh: 'Cloud SQL Enterprise Plus 加跨 region replica', en: 'Cloud SQL Enterprise Plus with a cross-region replica' },
      { zh: 'Spanner dual-region（Enterprise Plus）', en: 'Spanner dual-region (Enterprise Plus)' },
      { zh: 'Bigtable 兩個 cluster', en: 'Bigtable with two clusters' },
    ],
    answer: 2,
    explain: { zh: '已經 sharding = 寫入超過一部 primary；跨 shard 轉帳需要分散式 ACID；region 級零 RPO 需要同步跨 region replication。Dual-region 喺同一個國家入面放兩個 region（現有 au、de、in、jp），SLA 99.999%，啱 data residency 要求。Read node 幫唔到寫入；Cloud SQL 同 Bigtable 跨 region 都係 asynchronous。要留意：如果個國家冇 dual-region 配置，就要另外設計。', en: 'Already sharding means writes exceed one primary; cross-shard transfers need distributed ACID; region-level zero RPO needs synchronous cross-region replication. Dual-region places two regions inside one country (au, de, in and jp are listed) with a 99.999% SLA, which suits residency rules. Read nodes do not help writes; Cloud SQL and Bigtable are asynchronous across regions. Caveat: if the country has no dual-region configuration, the design needs another approach.' },
  },
  {
    q: { zh: '一個客人話：「我哋想用 AlloyDB，因為佢可以 horizontal scaling，將來寫入量升十倍都唔驚。」你點回應最準確？', en: 'A customer says: “We want AlloyDB because it scales horizontally, so a tenfold rise in writes will not worry us.” What is the most accurate response?' },
    options: [
      { zh: '啱，read pool 最多 20 個 node', en: 'Correct; read pools go up to 20 nodes' },
      { zh: 'AlloyDB 只 horizontal scaling 讀取；寫入係一部 primary，升十倍只可以加大機或者轉 Spanner', en: 'AlloyDB scales reads horizontally only; writes are one primary, so tenfold means a bigger machine or Spanner' },
      { zh: '啱，只要開 columnar engine', en: 'Correct, as long as the columnar engine is on' },
      { zh: '唔啱，AlloyDB 完全唔可以 scaling', en: 'Wrong; AlloyDB cannot scale at all' },
    ],
    answer: 1,
    explain: { zh: '呢個係最常見嘅 AlloyDB 誤解。Read pool scaling 讀取；columnar engine 加速分析；兩樣都唔增加寫入能力。寫入只有 scale up（最大 288 vCPU）。如果十倍寫入係真實預測，而家就要討論 Spanner 嘅 schema 代價，好過三年後先發現。', en: 'This is the most common AlloyDB misconception. Read pools scale reads; the columnar engine accelerates analytics; neither adds write capacity. Writes only scale up (to 288 vCPU). If tenfold writes is a real forecast, discuss Spanner’s schema cost now rather than discovering the limit in three years.' },
  },
  {
    q: { zh: '一個廣告科技公司要儲每個 user 嘅行為 profile：50 TB，每秒 20 萬次寫入，競價時要喺 10 ms 內按 user ID 讀取。唔需要 join，可以接受幾毫秒嘅 replication latency。', en: 'An adtech company stores a behaviour profile per user: 50 TB, 200,000 writes per second, read by user ID within 10 ms at bid time. No joins, and a few milliseconds of replication delay is acceptable.' },
    options: [
      { zh: 'Firestore Standard', en: 'Firestore Standard' },
      { zh: 'Cloud SQL 加 read replica', en: 'Cloud SQL with read replicas' },
      { zh: 'Bigtable', en: 'Bigtable' },
      { zh: 'BigQuery', en: 'BigQuery' },
    ],
    answer: 2,
    explain: { zh: '按 key access、throughput 極高、唔使 transaction：正係 Bigtable。每個 SSD node 約 14,000 writes/s，20 萬即係大約 15 個 node 起。Firestore 按次收費：20 萬 writes/s 維持一個月淨寫入費約 $47 萬（200,000 × 3,600 × 730 ÷ 100,000 × $0.09）。Cloud SQL 寫入 scaling 唔到。BigQuery 係分析，latency 係秒級。', en: 'Key-based access, extreme throughput, no transactions: that is Bigtable. At about 14,000 writes/s per SSD node, 200,000 means roughly 15 nodes to start. Firestore bills per operation: 200,000 writes/s for a month is about $470K in write charges alone (200,000 × 3,600 × 730 ÷ 100,000 × $0.09). Cloud SQL cannot scale writes. BigQuery is analytics with seconds of latency.' },
  },
  {
    q: { zh: '一個初創做緊手機 app 連 AI agent，三個工程師，traffic 完全估唔到，要離線支援同 real-time 同步，暫時每日幾千個 user。', en: 'A start-up is building a mobile app with an AI agent: three engineers, unpredictable traffic, offline support and live sync required, a few thousand users a day for now.' },
    options: [
      { zh: 'Firestore', en: 'Firestore' },
      { zh: 'Bigtable 一個 node', en: 'Bigtable with one node' },
      { zh: 'Spanner 100 PU', en: 'Spanner at 100 PU' },
      { zh: 'AlloyDB HA', en: 'AlloyDB HA' },
    ],
    answer: 0,
    explain: { zh: 'Real-time sync 同離線支援係 Firestore client SDK 內置嘅，其他四個都要自己寫。Serverless 加每日免費額度，細 traffic 幾乎零成本。要提醒佢哋：按操作 billing，要由第一日開始計每個活躍 user 嘅讀寫次數；將來要關係型 transaction 或者分析先再加其他 database。', en: 'Real-time sync and offline support are built into Firestore’s client SDKs; with the other four you write them yourself. Serverless with a daily free quota costs almost nothing at low traffic. The warning to give: billing is per operation, so model reads and writes per active user from day one, and add other databases later when relational transactions or analytics are needed.' },
  },
  {
    q: { zh: '風險團隊想喺 BigQuery 入面用最新嘅 Spanner transaction data 做 query，但 DBA 堅持唔可以影響生產 transaction。最啱嘅做法係？', en: 'The risk team wants to query the freshest Spanner transaction data from BigQuery, but the DBA insists production transactions must not be affected. What fits best?' },
    options: [
      { zh: '叫風險團隊直接連 Spanner 行 report', en: 'Let the risk team run reports directly on Spanner' },
      { zh: 'Spanner external dataset 或者 federated query，配合 Data Boost', en: 'A Spanner external dataset or federated query, with Data Boost' },
      { zh: '每晚 export CSV 再 load', en: 'Export CSV nightly and load it' },
      { zh: '將 Spanner 換成 Bigtable', en: 'Replace Spanner with Bigtable' },
    ],
    answer: 1,
    explain: { zh: 'Data Boost 係獨立嘅 serverless compute，專門畀分析、export 同 federated query 用，唔用 instance 本身嘅 node，所以唔影響 transaction；external dataset 令 Spanner 表可以用 BigQuery SQL 查，data 係最新嘅。如果要長期保留歷史同重複 query，就用 Datastream replication 一份入 BigQuery。每晚 CSV 唔夠新。', en: 'Data Boost is isolated serverless compute for analytics, exports and federated queries; it does not use the instance’s own nodes, so transactions are unaffected, and an external dataset makes Spanner tables queryable in BigQuery SQL with fresh data. For long-term history and repeated queries, replicate with Datastream instead. Nightly CSV is not fresh enough.' },
  },
  {
    q: { zh: '一個零售客人問：「我哋已經將所有 data 放晒入 BigQuery，可唔可以畀個 app 直接由 BigQuery 讀每個客嘅推薦？」', en: 'A retailer asks: “All our data is already in BigQuery. Can the app read each customer’s recommendations straight from BigQuery?”' },
    options: [
      { zh: '可以，BigQuery 夠快', en: 'Yes, BigQuery is fast enough' },
      { zh: '唔可以，要將所有 data 搬去 Cloud SQL', en: 'No; move all the data to Cloud SQL' },
      { zh: '可以，只要買多啲 slot', en: 'Yes, with more slots' },
      { zh: '唔建議；喺 BigQuery 計，再用 reverse ETL 或者 continuous query 寫入 Bigtable 或 Spanner 做 serving', en: 'Not advised; compute in BigQuery, then write to Bigtable or Spanner with reverse ETL or continuous queries for serving' },
    ],
    answer: 3,
    explain: { zh: 'BigQuery 係為大範圍 scan 而設，唔係為每秒幾千次嘅逐行低 latency 讀取：latency 係秒級，仲有 quota。Google 自己嘅文件都建議將 serving 推去 Spanner／Bigtable。正確 architecture 係「BigQuery 計、operational database serve」。呢個亦係一個 cross-sell 位：分析客人順理成章多一個 operational database。', en: 'BigQuery is built for wide scans, not thousands of low-latency row reads a second: latency is seconds and quotas apply. Google’s own documentation points serving out to Spanner / Bigtable. The right architecture is “compute in BigQuery, serve from an operational database”. It is also a cross-sell point: an analytics customer naturally adds an operational database.' },
  },
];

/* ------------------------------------------------------------------ */
/* Chapter                                                              */
/* ------------------------------------------------------------------ */

export const chapter: Chapter = {
  id: 'products/operational',
  title: { zh: 'Operational database：Cloud SQL、AlloyDB、Spanner、Bigtable、Firestore', en: 'Operational databases: Cloud SQL, AlloyDB, Spanner, Bigtable, Firestore' },
  summary: { zh: '五個放喺應用程式後面嘅 database。佢哋唔係互相替代，而係企喺「data model × 寫入 scaling 需要 × consistency × 底價」嘅唔同位置。學識點分、點解、幾錢，同埋 partner 喺邊度賺錢。', en: 'The five databases that sit behind applications. They are not substitutes: each occupies a different point on data model × need for write scale-out × consistency × cost floor. Learn how to tell them apart, why, what they cost, and where a partner earns.' },
  minutes: 45,
  outcomes: [
    { zh: '用四條問題將一個 workload 分去五個 database 其中之一，並講得出理由', en: 'Place a workload on one of the five databases with four questions, and justify it' },
    { zh: '答到「幾時用 Spanner 而唔係 AlloyDB」，包括代價', en: 'Answer “when Spanner instead of AlloyDB”, including the cost' },
    { zh: '解釋 TrueTime 同 external consistency、AlloyDB 嘅分離式 storage、Bigtable 嘅 row key 設計', en: 'Explain TrueTime and external consistency, AlloyDB’s disaggregated storage, and Bigtable row-key design' },
    { zh: '講得出每個產品嘅收費單位同牌價底價', en: 'State each product’s pricing unit and list-price floor' },
    { zh: '講得出 operational database 同 BigQuery 之間嘅五條路', en: 'Describe the five paths between operational databases and BigQuery' },
    { zh: '指出每種 database 專案入面 SI 嘅服務收入喺邊', en: 'Identify where SI services revenue sits in each kind of database project' },
  ],
  blocks: [
    { t: 'p', body: { zh: 'Module 1 講咗 ACID、replication 同 consistency、垂直對 horizontal scaling、關係型對 NoSQL。呢一章將嗰啲概念落到五個真實產品上面。你寫過 app 後面嗰個 Postgres，所以由嗰度出發：**當一部 Postgres 唔夠用，唔夠嘅係邊一樣？** 答案唔同，產品就唔同。', en: 'Module 1 covered ACID, replication and consistency, vertical versus horizontal scaling, and relational versus NoSQL. This chapter lands those ideas on five real products. You have run the Postgres behind an app, so start there: **when one Postgres is no longer enough, which thing has run out?** A different answer means a different product.' } },
    { t: 'callout', kind: 'key', title: { zh: '成章最重要嘅一句', en: 'The one idea to keep' }, body: { zh: '呢五個 database**唔係互相替代**，唔係「細、中、大」三個碼。佢哋喺四條軸上面企喺唔同位置：**data model**（表、文件、定 key → 闊行）× **寫入使唔使 horizontal scaling** × **consistency 要去到邊**（單機、跨 zone、跨 region）× **底價**（$0 至每月幾百美元）。揀錯通常唔係因為產品差，而係用錯軸去比較。', en: 'These five databases are **not substitutes**, and not small / medium / large sizes of one thing. They sit at different points on four axes: **data model** (tables, documents, or key → wide rows) × **whether writes must scale out** × **how far consistency must reach** (one node, across zones, across regions) × **cost floor** ($0 to a few hundred dollars a month). A wrong choice is rarely a bad product; it is usually a comparison on the wrong axis.' } },
    { t: 'flow', d: positioning },
    { t: 'widget', id: 'products/dbpicker', title: { zh: '自己試：改 workload feature，睇五個 database 點排', en: 'Try it: change the workload traits and watch the five databases re-rank' }, caption: { zh: '試三個實驗：(1) 關係型、每秒 1,000 寫入，再將寫入拉到 100,000；(2) 開「跨 region 同步強一致」；(3) 開「要完整 PostgreSQL」同時要 99.999%，睇下點解冇一個完美答案。分數同門檻係示意，規則全部睇得到。[!illus]', en: 'Three experiments: (1) relational at 1,000 writes/s, then drag writes to 100,000; (2) switch on synchronous strong consistency across regions; (3) require full PostgreSQL and 99.999% together and see why no answer is perfect. Scores and thresholds are illustrative; every rule is visible. [!illus]' } },

    { t: 'h', id: 'relational', text: { zh: '三個關係型：Cloud SQL、AlloyDB、Spanner', en: 'The three relational options: Cloud SQL, AlloyDB, Spanner' } },
    { t: 'p', body: { zh: '三個都有 SQL、schema 同 ACID transaction。分別喺**有幾多個 writer** 同**replication 係咪同步**：Cloud SQL 同 AlloyDB 都係一部 primary 接受寫入；Spanner 係唯一一個寫入可以 horizontal scaling、跨 region synchronous replication 嘅。', en: 'All three have SQL, schemas and ACID transactions. They differ in **how many writers there are** and **whether replication is synchronous**: Cloud SQL and AlloyDB each take writes on one primary; Spanner is the only one whose writes scale horizontally and replicate synchronously across regions.' } },
    { t: 'product', p: cloudSql },
    { t: 'callout', kind: 'bridge', title: { zh: '由你識嘅嘢出發', en: 'From what you already know' }, body: { zh: '你 deployment 過「一個 Postgres 加一個 read replica」。Cloud SQL 就係將呢個 architecture 交畀 Google 管。AlloyDB 係問：如果將 Postgres 嘅**磁碟**換成一個識得睇 WAL 嘅分散式 storage 服務，會快幾多、恢復快幾多？engine 上面嘅 SQL 冇變，變嘅係下面。', en: 'You have deployed “a Postgres and a read replica”. Cloud SQL is that architecture handed to Google to run. AlloyDB asks: what if the **disk** under Postgres were replaced by a distributed storage service that understands WAL; how much faster would it run and recover? The SQL on top is unchanged; what changes is underneath.' } },
    { t: 'product', p: alloyDb },
    { t: 'callout', kind: 'warn', title: { zh: 'AlloyDB 同 Spanner 中間條線', en: 'The line between AlloyDB and Spanner' }, body: { zh: '由 AlloyDB 去 Spanner 唔係「升級」，係換 architecture。AlloyDB 將一部機嘅極限推高（更快嘅 storage、更多 read node），但仍然係**一個 writer**。Spanner 將 data 切成 split，每個 split 自己一組 Paxos replica，所以寫入可以分散去好多部機。代價係：data 點分佈由 primary key 決定，schema 要為呢點重新設計。', en: 'Going from AlloyDB to Spanner is not an upgrade; it is a change of architecture. AlloyDB raises the ceiling of one machine (faster storage, more read nodes) but remains **one writer**. Spanner cuts the data into splits, each with its own Paxos replica group, so writes spread across many machines. The price: the primary key decides where data lives, and the schema must be redesigned around that.' } },
    { t: 'product', p: spanner },
    { t: 'interview', q: spannerInterview },

    { t: 'h', id: 'nosql', text: { zh: '兩個 NoSQL：Bigtable 同 Firestore', en: 'The two NoSQL options: Bigtable and Firestore' } },
    { t: 'p', body: { zh: '兩個都放棄咗 join，但原因同對象完全唔同。Bigtable 係畀**後端系統同 data pipeline**用嘅 throughput 機器，一切靠 row key。Firestore 係畀 **app 同 user**直接用嘅 serverless 文件庫，按每次操作收費。將佢哋當成同一類「NoSQL」係常見錯誤。', en: 'Both give up joins, for entirely different reasons and audiences. Bigtable is a throughput machine for **backend systems and data pipelines**, where everything hangs on the row key. Firestore is a serverless document store used directly by **apps and users**, billed per operation. Filing both under one “NoSQL” heading is a common mistake.' } },
    { t: 'product', p: bigtable },
    { t: 'code', lang: 'text', code: '# Bad: timestamp first. Every new write lands at the end of the table (one tablet = hotspot).\n2026-12-12T09:15:02#device-4711\n2026-12-12T09:15:02#device-0093\n\n# Good: entity first, then reversed timestamp. Writes spread across devices;\n# "latest readings for device-4711" is one short range scan from the prefix.\ndevice-4711#7973987698\ndevice-4711#7973987699\ndevice-0093#7973987698', caption: { zh: 'Row key 設計示意（[!illus]）：同一批 data，兩種 key。第二種將「邊部機」放前面，再用「一個大數減時間戳」令最新嘅行排最先。', en: 'Row-key design, illustrated ([!illus]): the same data with two keys. The second puts the device first, then “a large number minus the timestamp” so the newest rows sort first.' } },
    { t: 'product', p: firestore },

    { t: 'h', id: 'compare', text: { zh: '並排比較同成本', en: 'Side by side, and what they cost' } },
    { t: 'matrix', m: compare },
    { t: 'say', audience: { zh: '面試官問「五個 database 點分」', en: 'When asked how the five differ' }, en: "I separate them with two questions. First, what shape is the data: relational tables, documents, or key-based wide rows? Second, for relational data, can one primary carry the writes? If yes, it is Cloud SQL for the stock engines at the lowest cost, or AlloyDB when a PostgreSQL workload needs more throughput, faster recovery or analytics on live data. If no, or if a region failure must lose no data, it is Spanner, and I budget for a schema redesign. For non-relational data, Firestore is the serverless document store for app-facing workloads, billed per operation, and Bigtable is the throughput engine for huge key-based data, where the row-key design is everything.", zh: '我用兩條問題分。第一，data 係咩形狀：關係型表、文件，定係按 key 嘅闊行？第二，如果係關係型，一部 primary 頂唔頂得住寫入？頂得住，就係 Cloud SQL（原裝 engine、最平）或者 AlloyDB（PostgreSQL workload 要更高 throughput、更快恢復或者 real-time 分析）。頂唔住，或者 region 故障唔可以失 data，就係 Spanner，同時要預 schema 重新設計嘅預算。非關係型：Firestore 係面向 app 嘅 serverless 文件庫，按操作收費；Bigtable 係海量 key data 嘅 throughput engine，row key 設計決定一切。' },
    { t: 'widget', id: 'products/dbcost', title: { zh: '牌價每月成本比較：細、中、大三個配置', en: 'List-price monthly cost: small, medium and large configurations' }, caption: { zh: '留意形狀多過絕對數字：Firestore 由 $0 起但隨操作次數線性升；Bigtable 同 AlloyDB 有明顯底價；Spanner 細規模平，去到 multi-region 先跳升。全部係 us-central1 牌價，公式喺每張卡入面。[!illus]', en: 'Read the shapes more than the absolute numbers: Firestore starts at $0 and rises linearly with operations; Bigtable and AlloyDB have a visible floor; Spanner is cheap small and jumps at multi-region. All are us-central1 list prices with the formula on each card. [!illus]' } },
    { t: 'cards', cols: 2, items: [
      { title: { zh: '「Spanner 係畀 global app 用嘅」', en: '“Spanner is for global apps”' }, tag: { zh: '宣傳簡化', en: 'Marketing shorthand' }, kind: 'store', body: { zh: '大部分價值喺 regional：三個 zone 同步、99.99%、冇維護視窗、唔使 sharding。Standard edition 只有 regional，約 $66／月起。貴嘅係 multi-region。', en: 'Most of the value is regional: three synchronous zones, 99.99%, no maintenance windows, no sharding. Standard edition is regional-only from about $66/month. Multi-region is the expensive part.' } },
      { title: { zh: '「Multi-region Spanner 邊度寫都快」', en: '“Multi-region Spanner is fast everywhere”' }, tag: { zh: '宣傳簡化', en: 'Marketing shorthand' }, kind: 'store', body: { zh: '寫入要經 leader region 嘅 Paxos 多數票，遠方寫入者要付跨 region 來回。買到嘅係 availability 同本地讀取。Geo-partitioning 針對呢點，但仍然係 Preview。[!fact]', en: 'Writes commit through a Paxos quorum led from one region, so distant writers pay cross-region round trips. What you buy is availability and local reads. Geo-partitioning addresses this but is still Preview. [!fact]' } },
      { title: { zh: '「AlloyDB 可以 horizontal scaling」', en: '“AlloyDB scales horizontally”' }, tag: { zh: '宣傳簡化', en: 'Marketing shorthand' }, kind: 'store', body: { zh: '讀取可以（read pool）；寫入係單一 primary；跨 region 係 asynchronous。佢唔係分散式 SQL。', en: 'Reads do (read pools); writes are a single primary; cross-region is asynchronous. It is not distributed SQL.' } },
      { title: { zh: '「Bigtable 而家有 SQL」', en: '“Bigtable has SQL now”' }, tag: { zh: '宣傳簡化', en: 'Marketing shorthand' }, kind: 'store', body: { zh: '只有 SELECT，冇 join、冇 DML。佢仍然係一個靠 row key 設計嘅 database。', en: 'SELECT only, with no joins and no DML. It is still a database you design by row key.' } },
      { title: { zh: '「Firestore 兼容 MongoDB」', en: '“Firestore is MongoDB-compatible”' }, tag: { zh: '宣傳簡化', en: 'Marketing shorthand' }, kind: 'store', body: { zh: '係 Firestore engine 上面嘅 MongoDB 相容 API，只限 Enterprise edition，billing 單位亦唔同。承諾 lift-and-shift 之前要先驗證。', en: 'A MongoDB-compatible API on Firestore’s engine, Enterprise edition only, with a different billing unit. Validate before promising a lift-and-shift.' } },
      { title: { zh: '「BigQuery 可以直接 serve app」', en: '“BigQuery can serve the app”' }, tag: { zh: '宣傳簡化', en: 'Marketing shorthand' }, kind: 'analytics', body: { zh: '冇低 latency 逐行 OLTP、有 DML quota、latency 秒級。Serving 要推去 Spanner 或者 Bigtable，見下一節。', en: 'No low-latency row-level OLTP, DML quotas, seconds of latency. Serving is pushed out to Spanner or Bigtable; see the next section.' } },
    ] },

    { t: 'h', id: 'to-bigquery', text: { zh: 'Operational database 點樣接駁 BigQuery', en: 'How operational databases connect to BigQuery' } },
    { t: 'p', body: { zh: 'Operational database 答「而家呢一單」，BigQuery 答「所有單加埋」。企業嘅價值喺兩者之間嘅流動：transaction data 去分析，分析結果返去 serve user。有三種方向：**replication 一份過去**（Datastream）、**就地讀**（federated query、external dataset／table，配 Data Boost）、**寫返出嚟**（reverse ETL、continuous query）。', en: 'Operational databases answer “this one order, right now”; BigQuery answers “all orders together”. The enterprise value is in the flow between them: transactions out to analytics, and results back to serve users. There are three directions: **replicate a copy** (Datastream), **read in place** (federated queries, external datasets / tables, with Data Boost), and **write results back** (reverse ETL, continuous queries).' } },
    { t: 'flow', d: bqPaths },
    { t: 'callout', kind: 'tip', title: { zh: '點揀：replication 定就地讀？', en: 'Choosing: replicate or read in place?' }, body: { zh: '經驗法則 [!conv]：\n\n- query**頻密**、要**歷史**、要同好多其他 data join：用 Datastream **replication**入 BigQuery。多一份 storage 同 CDC 費用，但 query 快而且唔掂來源庫。\n- query**偶然**、要**最新**、data 量細：**就地讀**。冇 pipeline 要管，但每次 query 都用來源庫（或者 Data Boost）嘅資源。\n- App 要毫秒級攞分析結果：喺 BigQuery 計，**寫返**去 Spanner 或者 Bigtable。\n\n對 partner：每條路都係一個小型 data engineering 專案，亦係由「database migration」延伸去「data platform」嘅自然下一步。', en: 'Rules of thumb [!conv]:\n\n- **Frequent** queries, **history** needed, many joins with other data: **replicate** into BigQuery with Datastream. You pay for another copy and CDC, but queries are fast and never touch the source.\n- **Occasional** queries that need the **freshest** data on small volumes: **read in place**. No pipeline to run, but every query uses the source’s resources (or Data Boost).\n- The app needs analytical results in milliseconds: compute in BigQuery and **write back** to Spanner or Bigtable.\n\nFor a partner, each path is a small data-engineering project and the natural next step from “database migration” to “data platform”.' } },
    { t: 'say', audience: { zh: '同 CDO 講營運同分析點接', en: 'To a CDO, on joining operational and analytical data' }, en: "Your operational databases and BigQuery should not be two islands joined by a nightly batch. Datastream replicates changes into BigQuery in near real time, so analytics is current. Where you only need an occasional look at live data, BigQuery can query Spanner, AlloyDB or Cloud SQL in place, and Spanner's Data Boost does that without touching transaction capacity. And when a model or a dashboard produces something the application needs, like a risk score or a recommendation, BigQuery writes it back into Spanner or Bigtable so the app can read it in milliseconds.", zh: 'Operational database 同 BigQuery 唔應該係兩個靠每晚 batch 連住嘅孤島。Datastream 可以近乎 real-time 咁將改動 replication 入 BigQuery，分析就係最新嘅。只係偶然要睇 real-time data 嘅話，BigQuery 可以就地查 Spanner、AlloyDB 或者 Cloud SQL，Spanner 嘅 Data Boost 仲唔會用到 transaction 嘅 capacity。當 model 或者 dashboard 計出 app 需要嘅嘢，例如風險分數或者推薦，BigQuery 可以寫返入 Spanner 或者 Bigtable，app 就可以毫秒級讀到。' },

    { t: 'h', id: 'check', text: { zh: '選型練習', en: 'Selection practice' } },
    { t: 'quiz', id: 'quiz:products/operational', title: { zh: '八個選型情境', en: 'Eight selection scenarios' }, questions: quiz },
    { t: 'sources', items: [
      src('Spanner pricing', 'https://cloud.google.com/spanner/pricing'),
      src('AlloyDB pricing', 'https://cloud.google.com/alloydb/pricing'),
      src('Cloud SQL pricing', 'https://cloud.google.com/sql/pricing'),
      src('Bigtable pricing', 'https://cloud.google.com/bigtable/pricing'),
      src('Firestore pricing', 'https://cloud.google.com/firestore/pricing'),
      src('What’s new for Google Cloud databases at Next ’26', 'https://cloud.google.com/blog/products/databases/whats-new-for-google-cloud-databases-at-next26'),
      src('Datastream overview', 'https://docs.cloud.google.com/datastream/docs/overview'),
      src('Datastream pricing', 'https://cloud.google.com/datastream/pricing'),
      src('Database Migration Service overview', 'https://docs.cloud.google.com/database-migration/docs/overview'),
      src('BigQuery federated queries', 'https://docs.cloud.google.com/bigquery/docs/federated-queries-intro'),
      src('BigQuery: Spanner external datasets', 'https://docs.cloud.google.com/bigquery/docs/spanner-external-datasets'),
      src('BigQuery: Spanner federated queries (Data Boost)', 'https://docs.cloud.google.com/bigquery/docs/spanner-federated-queries'),
      src('BigQuery: Cloud SQL federated queries', 'https://docs.cloud.google.com/bigquery/docs/cloud-sql-federated-queries'),
      src('BigQuery: Bigtable external tables', 'https://docs.cloud.google.com/bigquery/docs/external-data-bigtable'),
      src('BigQuery: export to Spanner (reverse ETL)', 'https://docs.cloud.google.com/bigquery/docs/export-to-spanner'),
      src('BigQuery: export to Bigtable (reverse ETL)', 'https://docs.cloud.google.com/bigquery/docs/export-to-bigtable'),
      src('BigQuery continuous queries', 'https://docs.cloud.google.com/bigquery/docs/continuous-queries-introduction'),
      src('Partner Services Funds / Consumption Packs', 'https://cloud.google.com/blog/topics/partners/partner-consumption-packs-accelerate-journey-to-the-cloud'),
    ] },
  ],
};
