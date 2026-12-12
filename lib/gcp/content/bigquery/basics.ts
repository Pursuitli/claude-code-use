import type { Chapter } from '../../types';

const D = '2026-12-12';

export const chapter: Chapter = {
  id: 'bigquery/basics',
  title: { zh: '基本功：資源模型與查詢執行', en: 'Basics: resource model and query execution' },
  summary: {
    zh: 'Module 1 講過列式儲存、儲存同運算分離、分佈式運算。呢章將呢三樣嘢喺 BigQuery 入面變成具體：數據放喺邊、點入嚟、一句 SQL 點樣被拆開執行、你俾緊乜嘢錢。',
    en: 'Module 1 covered columnar storage, separation of storage and compute, and distributed computing. This chapter makes all three concrete in BigQuery: where data lives, how it gets in, how one SQL statement is split up and executed, and what you are actually paying for.',
  },
  minutes: 35,
  outcomes: [
    { zh: '畫得出 organization → project → dataset → table 同 job 嘅關係，講得出權限、帳單、位置分別喺邊一層決定', en: 'Draw organization → project → dataset → table and jobs, and say at which level access, billing and location are decided' },
    { zh: '為一個數據源揀啱嘅入數方法，並講出延遲同成本嘅取捨', en: 'Pick the right ingestion path for a source and state the latency and cost trade-off' },
    { zh: '用 Dremel、Colossus、Capacitor、Jupiter、shuffle 解釋一句查詢點樣執行', en: 'Explain how a query executes using Dremel, Colossus, Capacitor, Jupiter and shuffle' },
    { zh: '解釋 slot 係乜，同點解 slot 多咗唔一定快咗', en: 'Explain what a slot is and why more slots do not always mean faster' },
    { zh: '講得出 serverless 之下客戶仲要自己負責啲乜', en: 'Say what the customer still owns under a serverless warehouse' },
  ],
  blocks: [
    {
      t: 'p',
      body: {
        zh: '一句講晒：**BigQuery 係一個你唔使管伺服器嘅列式 SQL 數據倉**。你將數據放入去，寫 SQL，Google 喺背後臨時調動幾百至幾千個 worker 幫你計，計完就收返。你俾兩樣錢：儲存（放咗幾多）同運算（掃咗幾多，或者租咗幾多運算力）。\n\n呢章由外到內行一次：先睇嘢放喺邊（資源模型），再睇數據點入嚟，然後跟住一句真實嘅查詢行入引擎。',
        en: "In one sentence: **BigQuery is a columnar SQL data warehouse with no servers for you to manage**. You put data in and write SQL; Google briefly mobilises hundreds to thousands of workers behind the scenes and releases them when the query is done. You pay for two things: storage (how much you keep) and compute (how much you scan, or how much compute you rent).\n\nThis chapter walks from the outside in: where things live (the resource model), how data arrives, and then one real query followed into the engine.",
      },
    },
    {
      t: 'flow',
      d: {
        title: { zh: 'BigQuery 一頁睇晒', en: 'BigQuery on one page' },
        cols: [
          { label: { zh: '數據入嚟', en: 'Data in' }, nodes: [
            { id: 'load', label: 'Batch load', sub: { zh: '檔案，免費', en: 'files, free' }, kind: 'ingest', note: { zh: '由 Cloud Storage 或本機載入 Avro／Parquet／CSV 等檔案。用共享 slot 池，唔收運算費。', en: 'Load Avro / Parquet / CSV files from Cloud Storage or local disk. Uses the shared slot pool at no compute charge.' } },
            { id: 'stream', label: 'Storage Write API', sub: { zh: '串流，秒級', en: 'streaming, seconds' }, kind: 'ingest', note: { zh: '逐行寫入，幾秒內查得到。按寫入 GiB 收費。', en: 'Row-by-row writes, queryable within seconds. Charged per GiB written.' } },
            { id: 'ext', label: { zh: '外部表', en: 'External tables' }, sub: { zh: '唔搬數據', en: 'no copy' }, kind: 'source', note: { zh: '數據留喺 Cloud Storage、Spanner、AWS、Azure，BigQuery 原地查。', en: 'Data stays in Cloud Storage, Spanner, AWS or Azure and BigQuery queries it in place.' } },
          ] },
          { label: { zh: '儲存', en: 'Storage' }, nodes: [
            { id: 'colossus', label: 'Colossus', sub: { zh: 'Capacitor 列式檔', en: 'Capacitor files' }, kind: 'store', note: { zh: 'Google 嘅分佈式檔案系統。表以 Capacitor 列式格式儲存，跨 zone 複製。儲存同運算係兩個獨立系統。', en: "Google's distributed file system. Tables are stored in the Capacitor columnar format and replicated across zones. Storage and compute are two separate systems." } },
          ] },
          { label: { zh: '運算', en: 'Compute' }, nodes: [
            { id: 'dremel', label: 'Dremel', sub: { zh: 'slot = 運算單位', en: 'slots = compute units' }, kind: 'transform', note: { zh: '查詢引擎。將 SQL 拆成 stage，分派俾大量 slot 平行執行。', en: 'The query engine. Splits SQL into stages and fans them out to many slots in parallel.' } },
            { id: 'shuffle', label: 'Shuffle', sub: { zh: '記憶體內', en: 'in memory' }, kind: 'transform', note: { zh: 'Stage 之間搬數據嘅獨立服務，行喺 Jupiter 網絡上。', en: 'A separate service that moves data between stages, running over the Jupiter network.' } },
          ] },
          { label: { zh: '用', en: 'Use' }, nodes: [
            { id: 'sql', label: 'SQL / BI', sub: 'Looker, Data Studio', kind: 'analytics' },
            { id: 'ai', label: 'BigQuery ML / AI', sub: { zh: 'SQL 入面叫模型', en: 'models from SQL' }, kind: 'ai' },
          ] },
        ],
        edges: [
          { from: 'load', to: 'colossus', animated: true }, { from: 'stream', to: 'colossus', animated: true },
          { from: 'ext', to: 'dremel', dashed: true, label: { zh: '原地讀', en: 'read in place' } },
          { from: 'colossus', to: 'dremel', animated: true, label: 'Jupiter' }, { from: 'dremel', to: 'shuffle' },
          { from: 'dremel', to: 'sql', animated: true }, { from: 'dremel', to: 'ai' },
        ],
        caption: { zh: '撳任何一格睇說明。留意 Colossus（儲存）同 Dremel（運算）之間只係一條網絡線：呢個就係「儲存運算分離」嘅實物。', en: 'Click any node for its note. Notice that only a network link joins Colossus (storage) and Dremel (compute): that is separation of storage and compute made physical.' },
      },
    },

    /* ------------------------------------------------------------ 1 */
    { t: 'h', id: 'resource-model', text: { zh: '1. 資源模型：嘢放喺邊，邊個俾錢', en: '1. The resource model: where things live and who pays' } },
    {
      t: 'concept',
      c: {
        id: 'bq-resource-model',
        title: { zh: '資源層級同 job', en: 'Resource hierarchy and jobs' },
        en: 'Resource hierarchy and jobs',
        oneLine: { zh: '數據住喺 **dataset**（屬於一個 project、鎖死喺一個位置）；查詢係一個 **[[job]]**（屬於行佢嘅 project）。兩個 project 可以唔同。', en: 'Data lives in a **dataset** (owned by a project, locked to one location); a query is a **[[job]]** (owned by the project that runs it). Those two projects need not be the same.' },
        plain: {
          zh: '層級係 organization → folder → **project** → **[[dataset]]** → table／view／routine。Dataset 類似 Postgres 嘅 schema：一個裝表嘅容器，亦係最常用嘅授權單位。\n\n另一邊，**每一次查詢、載入、匯出、複製都係一個 job**，job 屬於 project 而唔係 dataset。所以一句查詢涉及兩個角色：「放數據嘅 project」同「行 job 嘅 project」。On-demand 運算費入後者，儲存費入前者。[!fact]',
          en: "The hierarchy is organization → folder → **project** → **[[dataset]]** → table / view / routine. A dataset is like a schema in Postgres: a container for tables and the most common unit for granting access.\n\nSeparately, **every query, load, extract and copy is a job**, and a job belongs to a project, not to a dataset. So one query involves two roles: the project that holds the data and the project that runs the job. On-demand compute is billed to the latter, storage to the former. [!fact]",
        },
        analogy: {
          zh: '想像一間共享圖書館。書（數據）擺喺某個部門擁有嘅書架（dataset），書架喺邊間分館（location）一早定咗。你去查資料要填一張借閱單（job），借閱單記喺你自己部門嘅帳（billing project）。書架租金由擁有書架嘅部門俾，查閱費由填單嘅部門俾。\n\n**類比唔啱嘅地方**：圖書館同一本書一次只可以一個人睇；BigQuery 幾千個 job 可以同時讀同一張表，互不阻礙。',
          en: "Picture a shared library. Books (data) sit on a shelf owned by one department (the dataset), and which branch the shelf is in (the location) was fixed long ago. To look something up you fill in a request slip (a job), and the slip is charged to your own department (the billing project). Shelf rent is paid by the department that owns the shelf; lookup fees by the department that filed the slip.\n\n**Where the analogy breaks**: a library book serves one reader at a time; in BigQuery thousands of jobs read the same table concurrently without blocking each other.",
        },
        bridge: {
          zh: '你用 OpenAI／Anthropic API 嗰陣，API key 屬於某個 project，用量記喺嗰個 project。BigQuery 嘅 `jobUser` 就係「可以用呢個 project 嘅額度開工」，`dataViewer` 就係「可以讀呢份數據」。兩個權限分開，等於「邊個俾錢」同「邊個睇得」分開。',
          en: 'When you call the OpenAI or Anthropic API, the key belongs to a project and usage is metered against it. In BigQuery, `jobUser` means "may spend this project\'s budget to run work" and `dataViewer` means "may read this data". Keeping the two apart separates who pays from who may see.',
        },
        widget: 'bigquery/hierarchy',
        example: {
          zh: '[!illus] 一間香港銀行：數據平台組喺 `bank-data-prod` 擁有 dataset `bank`（位置 `asia-east2`）。零售、財富、風控三個部門各有自己嘅 project，分析師喺自己部門 project 有 `jobUser`，喺 `bank` dataset 有 `dataViewer`。月尾帳單自然按部門分開，CFO 一眼睇到邊個部門查得最多。',
          en: "[!illus] A Hong Kong bank: the data platform team owns dataset `bank` in `bank-data-prod` (location `asia-east2`). Retail, wealth and risk each have their own project; analysts hold `jobUser` in their own department's project and `dataViewer` on the `bank` dataset. The monthly bill splits by department with no extra work, and the CFO sees at a glance who queries most.",
        },
        why: {
          zh: '三個客戶必問嘅問題全部由呢個模型回答：**邊個睇得**（IAM 喺 dataset／table 層）、**邊個俾錢**（job 所在 project 或 reservation）、**數據喺邊個司法管轄區**（dataset location）。答唔清呢三樣，後面講效能同定價都冇用。',
          en: 'Three questions every customer asks are all answered by this model: **who can see it** (IAM at dataset / table level), **who pays** (the job project or a reservation), and **which jurisdiction the data sits in** (dataset location). If you cannot answer these, nothing you say later about performance or pricing will land.',
        },
        relates: [
          { label: { zh: 'Dataset 位置同數據主權', en: 'Dataset location and sovereignty' }, note: { zh: '位置喺建立時定死，之後改唔到；要搬只可以複製去新 dataset。香港／新加坡受監管客戶第一條問題通常就係呢樣。', en: 'Location is fixed at creation and cannot be changed; moving means copying to a new dataset. For regulated customers in Hong Kong or Singapore this is usually the first question.' }, href: '/gcp/foundations/governance/' },
          { label: 'Reservation', note: { zh: '用 capacity 定價時，slot 喺一個「administration project」買，再指派俾 organization／folder／project。', en: 'On capacity pricing, slots are bought in an "administration project" and assigned to an organization, folder or project.' }, href: '/gcp/bigquery/performance-cost/' },
          { label: 'INFORMATION_SCHEMA.JOBS', note: { zh: '每個 job 嘅 bytes、slot-ms、用戶都有記錄，係 FinOps 嘅原材料。', en: 'Every job records bytes, slot-ms and user: the raw material of FinOps.' }, href: '/gcp/bigquery/performance-cost/' },
        ],
        misconceptions: [
          { wrong: { zh: '「數據喺邊個 project，查詢費就入邊個 project。」', en: '"Query cost is billed to the project that holds the data."' }, right: { zh: 'On-demand 查詢費入**行 job 嘅 project**。數據 project 只俾儲存費。所以開放數據俾其他部門查，唔會令你嘅帳單升。', en: 'On-demand query cost goes to **the project that runs the job**. The data project pays only storage. Opening your data to other departments does not raise your bill.' } },
          { wrong: { zh: '「位置之後可以改，先開咗 US 再算。」', en: '"Location can be changed later; start in US and sort it out afterwards."' }, right: { zh: 'Dataset 位置改唔到。[!fact] 而且一句查詢唔可以 join 兩個唔同位置嘅 dataset。揀錯位置等於要重新搬一次數據。', en: 'A dataset location cannot be changed. [!fact] And one query cannot join datasets in two different locations. Choosing wrong means migrating the data again.' } },
          { wrong: { zh: '「俾咗 dataViewer 就查得。」', en: '"Granting dataViewer is enough to query."' }, right: { zh: '仲要喺某個 project 有 `jobUser` 先開到 job。典型分析師 = dataset 上嘅 `dataViewer` + 某個 project 上嘅 `jobUser`。[!fact]', en: 'The user also needs `jobUser` on some project to create a job. The typical analyst = `dataViewer` on the dataset + `jobUser` on a project. [!fact]' } },
        ],
        levels: {
          l100: { zh: '數據放喺 dataset，查詢係 job。邊個擁有數據就俾儲存費，邊個行查詢就俾運算費。數據喺邊個地區，開 dataset 嗰刻就定咗。', en: 'Data lives in datasets; a query is a job. Whoever owns the data pays for storage, whoever runs the query pays for compute. The region is fixed the moment the dataset is created.' },
          l200: { zh: 'IAM role 可以喺 organization／folder／project 授權並向下繼承；數據類 role 仲可以細到 dataset、table、view、routine。`jobUser` 只可以喺 project 層授。Job 有四種：query、load、extract、copy。Job 同 connection 屬於 project。Reservation 喺 administration project 買，指派到 organization、folder 或 project。[!fact]', en: 'IAM roles are granted at organization / folder / project and inherit downwards; data roles can go as fine as dataset, table, view and routine. `jobUser` is grantable at project level only. There are four job types: query, load, extract, copy. Jobs and connections belong to the project. Reservations are bought in an administration project and assigned to an organization, folder or project. [!fact]' },
          l300: { zh: '位置有兩種：region（例如 `asia-east2` 香港、`asia-southeast1` 新加坡）同 multi-region（`US`、`EU`）。亞太區嘅位置全部係單一 region（以官方 locations 頁為準）[!assume]，所以跨地區災備要自己設計，或者用 Enterprise Plus 先有嘅 managed disaster recovery。Slot commitment 係 regional，可以喺 organization 內共享。要限制「資源只可以開喺邊度」，用 organization policy 而唔係靠自律。細粒度控制（row／column 級、masking）Standard edition 冇。[!fact] 主權要求再嚴格嘅客戶要另外睇 Assured Workloads（Enterprise Plus 或 on-demand）。', en: 'Locations come in two kinds: regions (for example `asia-east2` Hong Kong, `asia-southeast1` Singapore) and multi-regions (`US`, `EU`). APAC locations are all single regions (check the official locations page) [!assume], so cross-region resilience must be designed, or bought as managed disaster recovery, which only Enterprise Plus has. Slot commitments are regional and shareable within the organization. To restrict where resources may be created, use an organization policy rather than discipline. Fine-grained controls (row / column level, masking) are absent from Standard edition. [!fact] Customers with stricter sovereignty needs should look at Assured Workloads (Enterprise Plus or on-demand).' },
        },
        money: {
          google: { zh: '儲存同運算分開出單，而且可以落到唔同 project，令大企業容易做內部 chargeback。Chargeback 做得到，各部門先肯放心擴大用量。', en: 'Storage and compute are billed separately and can land on different projects, which makes internal chargeback easy for a large enterprise. Chargeback is what lets departments expand usage with confidence.' },
          partner: { zh: '「Landing zone」設計（folder 結構、project 劃分、IAM group、organization policy、位置策略）係每個新客戶嘅第一張 SOW，通常係固定價錢嘅短項目。[!conv]', en: 'Landing-zone design (folder structure, project split, IAM groups, organization policies, location strategy) is the first SOW at almost every new customer, usually a short fixed-price engagement. [!conv]' },
        },
        say: 'In BigQuery the data lives in a dataset that is pinned to a region, and every query is a job owned by a project. Storage is billed to the project that owns the data, compute to the project that runs the job, so each business unit can pay for its own analytics while the platform team keeps a single governed copy.',
        check: {
          q: { zh: '風控部門嘅分析師（project `risk-analytics`）查詢數據平台組擁有嘅 `bank-data-prod.bank.transactions`，用 on-demand。運算費入邊度？', en: 'A risk analyst (project `risk-analytics`) queries `bank-data-prod.bank.transactions`, owned by the data platform team, on on-demand pricing. Where does the compute charge go?' },
          options: [
            { zh: '`bank-data-prod`，因為數據喺嗰度', en: '`bank-data-prod`, because the data is there' },
            { zh: '`risk-analytics`，因為 job 喺嗰度行', en: '`risk-analytics`, because the job runs there' },
            { zh: '兩個 project 各一半', en: 'Split evenly between the two projects' },
            { zh: 'Organization 層嘅總帳', en: 'A central organization-level account' },
          ],
          answer: 1,
          explain: { zh: 'Job 屬於行佢嘅 project，on-demand 運算費跟 job。`bank-data-prod` 只俾儲存費。', en: 'A job belongs to the project that runs it, and on-demand compute follows the job. `bank-data-prod` pays only for storage.' },
        },
      },
    },
    {
      t: 'callout', kind: 'warn', title: { zh: '位置係一個單程決定', en: 'Location is a one-way door' },
      body: {
        zh: 'Dataset 嘅位置建立之後改唔到。[!fact] 對受監管行業（銀行、保險、醫療、政府）嚟講，呢個決定要喺第一日同合規團隊一齊做。老實講：如果客戶要求數據同運算都留喺 Google 未有 region 嘅地方，BigQuery 原生表就唔啱用，要睇 BigQuery Omni（運算行喺 AWS／Azure）或者其他方案。',
        en: "A dataset's location cannot be changed after creation. [!fact] In regulated industries (banking, insurance, healthcare, government) this decision is made on day one with the compliance team in the room. Honestly: if a customer needs data and compute to stay somewhere Google has no region, native BigQuery tables do not fit, and you look at BigQuery Omni (compute running inside AWS / Azure) or something else.",
      },
    },

    /* ------------------------------------------------------------ 2 */
    { t: 'h', id: 'ingestion', text: { zh: '2. 數據點入嚟', en: '2. How data gets in' } },
    {
      t: 'p',
      body: {
        zh: '入數方法好多，但取捨只有三條軸：**幾快要查得到**（延遲）、**BigQuery 呢邊收唔收錢**、**數據使唔使搬**。先揀延遲要求，其餘自然收窄。',
        en: 'There are many ways in, but only three axes of trade-off: **how soon the data must be queryable** (latency), **whether BigQuery charges for the ingestion**, and **whether the data moves at all**. Fix the latency requirement first and the rest narrows itself.',
      },
    },
    {
      t: 'matrix',
      m: {
        title: { zh: '入數方法對照', en: 'Ingestion paths compared' },
        cols: [{ zh: '方法', en: 'Method' }, { zh: '延遲', en: 'Latency' }, { zh: 'BigQuery 呢邊嘅成本', en: 'Cost on the BigQuery side' }, { zh: '幾時用', en: 'Use when' }],
        rows: [
          { head: 'Batch load job', cells: [
            { zh: '分鐘至小時（視乎你幾耐行一次）[!conv]', en: 'Minutes to hours (as often as you schedule it) [!conv]' },
            { zh: '**免費**（用共享 slot 池）。只俾儲存費。[!fact]', en: '**Free** (uses the shared slot pool). You pay only storage. [!fact]' },
            { zh: '大批量、唔趕時間：每晚對數檔、歷史數據回填。格式：Avro、Parquet、ORC、CSV、JSON。', en: 'Bulk and not time-critical: nightly reconciliation files, historical backfill. Formats: Avro, Parquet, ORC, CSV, JSON.' },
          ] },
          { head: 'Storage Write API', cells: [
            { zh: '秒級', en: 'Seconds' },
            { zh: '**$0.025 / GiB**，每月頭 2 TiB 免費（gRPC）。舊式 streaming insert 貴一倍：$0.05 / GiB。[!fact]', en: '**$0.025 per GiB**, first 2 TiB a month free (gRPC). Legacy streaming inserts cost double: $0.05 per GiB. [!fact]' },
            { zh: '高吞吐量串流、自己寫嘅數據源：交易事件、app 點擊流。', en: 'High-throughput streaming from your own producers: transaction events, app clickstream.' },
          ] },
          { head: 'Pub/Sub BigQuery subscription', cells: [
            { zh: '秒級', en: 'Seconds' },
            { zh: 'Pub/Sub 自己收費；唔使寫 pipeline 程式。', en: 'Pub/Sub charges apply; no pipeline code to write.' },
            { zh: '訊息已經喺 Pub/Sub，原樣落表就夠。', en: 'Messages are already on Pub/Sub and can land as they are.' },
          ] },
          { head: 'Dataflow', cells: [
            { zh: '秒至分鐘', en: 'Seconds to minutes' },
            { zh: 'Dataflow worker 另外收費，再加 Storage Write API。', en: 'Dataflow workers are charged separately, plus the Storage Write API.' },
            { zh: '落表之前要轉換、去重、join、做 window。', en: 'Data needs transforming, de-duplicating, joining or windowing before it lands.' },
          ] },
          { head: 'BigQuery Data Transfer Service', cells: [
            { zh: '排程（批次）', en: 'Scheduled (batch)' },
            { zh: '視乎來源；本質上係代你排程嘅 load。', en: 'Depends on the source; in essence a managed, scheduled load.' },
            { zh: '由 SaaS、Cloud Storage、其他數據倉定期拉數據，唔想自己寫排程。', en: 'Regular pulls from SaaS, Cloud Storage or another warehouse without writing your own scheduler.' },
          ] },
          { head: 'Datastream (CDC)', cells: [
            { zh: '近實時（秒至分鐘）[!conv]', en: 'Near real time (seconds to minutes) [!conv]' },
            { zh: 'Datastream 收 **$2.00 / GiB** CDC（頭 2,500 GiB 檔位），回填每月頭 500 GiB 免費。[!fact]', en: 'Datastream charges **$2.00 per GiB** of CDC (first 2,500 GiB tier); backfill is free for the first 500 GiB a month. [!fact]' },
            { zh: '將營運數據庫（Oracle、MySQL、PostgreSQL、SQL Server、AlloyDB、Spanner…）嘅每個改動持續複製入 BigQuery。', en: 'Continuously replicate every change from an operational database (Oracle, MySQL, PostgreSQL, SQL Server, AlloyDB, Spanner…) into BigQuery.' },
          ] },
          { head: { zh: '外部表／federated query', en: 'External tables / federated queries' }, cells: [
            { zh: '零（數據冇搬）；但查詢通常慢過原生表 [!conv]', en: 'Zero (nothing moves); queries are usually slower than on native tables [!conv]' },
            { zh: '冇入數費；查詢照計運算。', en: 'No ingestion charge; queries still pay compute.' },
            { zh: '數據要留喺原地（Cloud Storage、Spanner、AWS、Azure），或者只係偶然查。', en: 'Data must stay where it is (Cloud Storage, Spanner, AWS, Azure), or is queried only occasionally.' },
          ] },
          { head: 'CREATE TABLE AS SELECT', cells: [
            { zh: '即係一句查詢嘅時間', en: 'As long as the query takes' },
            { zh: '照普通查詢計運算（按掃描量或 slot）。', en: 'Billed as a normal query (bytes scanned or slots).' },
            { zh: '數據已經喺 BigQuery，要造一張轉換後嘅新表（ELT 嘅「T」）。', en: 'Data is already in BigQuery and you are deriving a new transformed table (the "T" of ELT).' },
          ] },
        ],
        caption: { zh: '價錢係 2026-12-12 嘅美元牌價。上限：每張表每日 1,500 個 load job，每個 project 每日 100,000 個。[!fact]', en: 'Prices are USD list prices on 2026-12-12. Limits: 1,500 load jobs per table per day, 100,000 per project per day. [!fact]' },
      },
    },
    {
      t: 'levels',
      l100: { zh: '唔趕時間就用 batch load，免費。要秒級新鮮先用串流，要俾錢。想將營運數據庫持續同步入嚟，用 Datastream 做 CDC。', en: 'If it is not urgent, batch load, which is free. Pay for streaming only when you need seconds-level freshness. To keep an operational database continuously mirrored, use Datastream for CDC.' },
      l200: { zh: '常見錯誤係「乜都串流」。大部分報表睇嘅係尋日或者上個鐘嘅數，batch 已經夠，而且唔使錢。反過來，欺詐偵測、即時個人化先值得串流。CTAS 同 `INSERT … SELECT` 係數據入咗 BigQuery 之後做轉換嘅主力（ELT），由 Dataform 或 BigQuery pipelines 排程。', en: 'The common mistake is streaming everything. Most reports look at yesterday or the last hour, where batch is enough and free. Fraud detection and real-time personalisation are what justify streaming. CTAS and `INSERT … SELECT` are the workhorses of transformation once data is inside BigQuery (ELT), scheduled by Dataform or BigQuery pipelines.' },
      l300: { zh: 'Load job 有配額（每表每日 1,500 個），所以「每分鐘 load 一個細檔」會撞牆，應該改用 Storage Write API。CSV／JSON 單檔壓縮後上限 4 GB、未壓縮 5 TB。[!fact] CDC 入 BigQuery 之後，下游查詢睇到嘅係合併後嘅最新狀態，但合併本身要消耗運算，更新好頻密嘅表要留意成本。[!assume] 外部表冇 Capacitor 嘅統計同重新排序，所以 pruning 同壓縮都差啲；要原生效能又要開放格式，方向係 Lakehouse 嘅 Iceberg 表（下一章節由其他作者講）。', en: 'Load jobs have a quota (1,500 per table per day), so "load a small file every minute" hits a wall; use the Storage Write API instead. CSV / JSON files are capped at 4 GB compressed and 5 TB uncompressed. [!fact] After CDC lands in BigQuery, downstream queries see the merged latest state, but the merge itself consumes compute, so watch cost on heavily updated tables. [!assume] External tables lack Capacitor statistics and row reordering, so pruning and compression are weaker; for native performance on open formats the direction is Iceberg tables in Lakehouse (covered in a later chapter by another author).' },
    },
    {
      t: 'callout', kind: 'bridge', title: { zh: '由你熟悉嘅嘢出發', en: 'From what you already know' },
      body: {
        zh: '你個 app 後面有個 Postgres。「將 Postgres 嘅數據攞去分析」有三個做法：每晚 dump 一次再 load（batch，免費，數據舊一日）；讀 Postgres 嘅 write-ahead log 持續複製（CDC，Datastream，新鮮但要俾錢）；或者 app 自己每個事件雙寫一份去 Storage Write API（最新鮮，但要自己處理一致性）。銀行核心系統通常揀 CDC，因為唔使改舊系統嘅程式。',
        en: "Your app has a Postgres behind it. There are three ways to get that data out for analytics: dump nightly and load (batch, free, a day stale); read the Postgres write-ahead log and replicate continuously (CDC, Datastream, fresh but paid); or have the app dual-write each event to the Storage Write API (freshest, but consistency becomes your problem). Core banking systems usually choose CDC because the legacy code does not have to change.",
      },
    },

    /* ------------------------------------------------------------ 3 */
    { t: 'h', id: 'execution', text: { zh: '3. 一句 SQL 點樣執行', en: '3. How a SQL query executes' } },
    {
      t: 'concept',
      c: {
        id: 'bq-dremel-execution',
        title: { zh: 'Dremel 執行樹', en: 'The Dremel execution tree' },
        en: 'Dremel execution tree',
        oneLine: { zh: '一句 SQL 被拆成幾個 **stage**，每個 stage 再拆成好多平行 task；底層 worker 由儲存讀數據，中間層一路合併，最頂交返結果。', en: 'One SQL statement is split into a few **stages**, each stage into many parallel tasks; workers at the bottom read from storage, the middle layers merge, and the top returns the result.' },
        plain: {
          zh: 'BigQuery 由四個 Google 內部系統砌成：\n\n- **[[dremel|Dremel]]**：查詢引擎。將查詢變成一棵執行樹：root → mixer → leaf。\n- **[[colossus|Colossus]]**：分佈式檔案系統，負責複製同修復。表以 **[[capacitor|Capacitor]]** 列式格式放喺上面。\n- **[[jupiter|Jupiter]]**：數據中心網絡，快到儲存同運算可以放喺唔同機器。\n- **Borg**：排程器，負責分配機器。\n\nLeaf 由 Colossus 讀數據同做第一輪計算，mixer 做合併，stage 之間由 **[[shuffle]]** 搬數據。[!fact]',
          en: "BigQuery is assembled from four internal Google systems:\n\n- **[[dremel|Dremel]]**: the query engine. It turns a query into an execution tree: root → mixers → leaves.\n- **[[colossus|Colossus]]**: the distributed file system, handling replication and recovery. Tables sit on it in the **[[capacitor|Capacitor]]** columnar format.\n- **[[jupiter|Jupiter]]**: the data-centre network, fast enough that storage and compute can live on different machines.\n- **Borg**: the scheduler that allocates machines.\n\nLeaves read from Colossus and do the first round of computation, mixers merge, and **[[shuffle]]** moves data between stages. [!fact]",
        },
        analogy: {
          zh: '全國人口普查。總部（root）唔會自己逐家逐戶數，而係將工作分落各區辦事處（mixer），再分落幾千個調查員（leaf）。每個調查員只問需要嘅幾條問題（只讀需要嘅欄），喺自己條街先加好小計（局部聚合），再逐層向上匯總。\n\n**類比唔啱嘅地方**：調查員係固定編制；BigQuery 嘅 worker 係臨時由一個巨大嘅共享池借返嚟，查詢中途仲會按情況加減同重新規劃。',
          en: "A national census. Headquarters (the root) does not count door to door; it hands work to district offices (mixers), which hand it to thousands of enumerators (leaves). Each enumerator asks only the questions needed (reads only the needed columns), subtotals their own street (partial aggregation), and results roll up level by level.\n\n**Where the analogy breaks**: enumerators are a fixed headcount; BigQuery workers are borrowed moment to moment from a huge shared pool, and the plan is adjusted while the query is running.",
        },
        bridge: {
          zh: '你做 LLM app 嗰陣用過 map-reduce 式摘要：將長文切開、每段各自摘要（map）、再合併（reduce）。Dremel 就係呢個形狀，只不過 map 嗰層係幾百至幾千個 task，而且中間結果經 shuffle 按 key 重新分組。',
          en: 'You have used map-reduce summarisation in LLM apps: split a long document, summarise each chunk (map), then merge (reduce). Dremel has the same shape, except the map layer is hundreds to thousands of tasks and intermediate results are regrouped by key through shuffle.',
        },
        widget: 'bigquery/queryexec',
        example: {
          zh: '上面嘅模擬行緊：`SELECT category, SUM(amount) FROM bank.transactions WHERE txn_date BETWEEN \'2026-06-24\' AND \'2026-06-30\' GROUP BY category`。表有 30 億行、10 欄、181 個每日分區 [!illus]，但引擎只讀 3 欄 × 7 個分區。拉吓 slot 嗰條 slider：由 1 去到 24 快好多，24 之後完全冇分別。',
          en: "The simulation above runs `SELECT category, SUM(amount) FROM bank.transactions WHERE txn_date BETWEEN '2026-06-24' AND '2026-06-30' GROUP BY category`. The table has 3 billion rows, 10 columns and 181 daily partitions [!illus], yet the engine reads only 3 columns × 7 partitions. Drag the slots slider: from 1 to 24 it gets much faster; beyond 24 nothing changes.",
        },
        why: {
          zh: '明白執行樹，你就解釋到三件客戶覺得神奇嘅事：點解幾十億行幾秒計完（大量平行）；點解 `SELECT *` 貴（leaf 要讀晒所有欄）；點解某啲查詢加幾多運算力都唔快（卡喺唔可以平行嘅 stage，或者 shuffle／數據傾斜）。',
          en: 'Understanding the tree lets you explain three things customers find magical: why billions of rows finish in seconds (massive parallelism); why `SELECT *` is expensive (leaves must read every column); and why some queries do not speed up however much compute you add (stuck on a stage that cannot be parallelised, or on shuffle or data skew).',
        },
        relates: [
          { label: { zh: 'Slot', en: 'Slots' }, note: { zh: '每個 leaf／mixer task 執行嗰陣佔用 slot。下面第 6 節。', en: 'Each leaf or mixer task occupies slots while it runs. See section 6 below.' } },
          { label: { zh: '分區同分群', en: 'Partitioning and clustering' }, note: { zh: '令 leaf 喺第 2 步可以跳過大部分檔案。', en: 'Let the leaves skip most files in step 2.' }, href: '/gcp/bigquery/performance-cost/' },
          { label: { zh: '分佈式運算（Module 1）', en: 'Distributed computing (Module 1)' }, note: { zh: 'Scale-out、shuffle、數據傾斜嘅通用概念。', en: 'The general ideas of scale-out, shuffle and data skew.' }, href: '/gcp/foundations/distributed/' },
        ],
        misconceptions: [
          { wrong: { zh: '「BigQuery 快係因為有 index。」', en: '"BigQuery is fast because of indexes."' }, right: { zh: '一般分析查詢冇用 B-tree index。快係因為：列式（讀少啲）、pruning（跳過唔關事嘅檔案）、大量平行（好多 worker 同時讀）。（另外有可選嘅 search index 同 vector index，係特定用途。）', en: 'Ordinary analytical queries use no B-tree index. Speed comes from columnar storage (read less), pruning (skip irrelevant files) and massive parallelism (many workers at once). (Optional search and vector indexes exist for specific uses.)' } },
          { wrong: { zh: '「每個客戶有自己嘅 cluster。」', en: '"Each customer has their own cluster."' }, right: { zh: 'Worker 係多租戶共享池。你買嘅（或者 on-demand 借嘅）係 slot 呢個運算額度，唔係指定嘅機器。', en: 'Workers are a shared multi-tenant pool. What you buy (or borrow on demand) is slot capacity, not designated machines.' } },
          { wrong: { zh: '「查詢行得耐 = 貴。」', en: '"A long-running query is an expensive one."' }, right: { zh: 'On-demand 之下費用只睇掃描咗幾多 bytes，同時間無關。Capacity 定價之下先係 slot × 時間。', en: 'On on-demand pricing cost depends only on bytes scanned, not on duration. Only under capacity pricing is it slots × time.' } },
        ],
        levels: {
          l100: { zh: 'BigQuery 將一句查詢拆開俾幾千個 worker 同時做，每個只讀需要嘅欄，然後逐層合併。所以幾十億行都係幾秒。', en: 'BigQuery splits one query across thousands of workers at once, each reading only the columns needed, then merges the results layer by layer. That is why billions of rows take seconds.' },
          l200: { zh: '查詢計劃係一個由 stage 組成嘅 DAG。典型聚合查詢：Input stage（讀 + 過濾 + 局部聚合）→ shuffle（按 GROUP BY key hash）→ 最終聚合 → 輸出。Join 會多幾個 stage 同多一次 shuffle。儲存喺 Colossus、運算喺 Dremel，兩者靠 Jupiter 連接，所以可以各自獨立擴展同獨立計價。', en: 'The plan is a DAG of stages. A typical aggregation: input stage (scan + filter + partial aggregate) → shuffle (hash on the GROUP BY key) → final aggregate → output. A join adds stages and another shuffle. Storage is on Colossus and compute on Dremel, joined by Jupiter, which is why they scale and are priced independently.' },
          l300: { zh: '計劃係**動態**嘅：BigQuery 會喺執行途中按實際數據量調整 stage 同平行度，並為每個查詢決定用幾多 slot。[!fact] Jupiter 嘅 bisection bandwidth 係 1 Petabit/s（2016 年文章嘅數字），呢個係儲存運算可以物理分離嘅前提。[!fact] Capacitor 用 definition／repetition level 編碼 nested 同 repeated 欄位，用 RLE 同 dictionary 編碼，仲會**重新排列行嘅次序**嚟改善壓縮，每個檔案有統計資料畀引擎做 pruning；寫入 Colossus 時用 Reed-Solomon 編碼並加密。[!fact] 失敗模式：數據傾斜（一個 key 佔大部分行，嗰個 task 拖慢成個 stage）、shuffle 過大（大表 join 大表而冇先過濾）、最後 `ORDER BY` 冇 `LIMIT`（排序最終要集中喺少數 worker）。[!conv]', en: 'The plan is **dynamic**: BigQuery adjusts stages and parallelism during execution based on actual data volumes and decides the slot count per query. [!fact] Jupiter offers 1 Petabit/s of bisection bandwidth (the 2016 figure), which is the precondition for physically separating storage from compute. [!fact] Capacitor encodes nested and repeated fields with definition / repetition levels, uses RLE and dictionary encodings, and **reorders rows** to improve compression; each file carries statistics the engine uses for pruning; files are written to Colossus with Reed-Solomon encoding and encrypted. [!fact] Failure modes: data skew (one key holds most rows and its task drags the stage), oversized shuffles (joining large to large without filtering first), and a final `ORDER BY` without `LIMIT` (the sort must converge on a few workers). [!conv]' },
        },
        say: "BigQuery runs on Dremel, which turns a query into a tree: thousands of leaf workers read only the needed columns from Colossus, aggregate locally, and pass partial results up through a shuffle layer to mixers and the root. Storage and compute are separate systems joined by Google's network, which is why they scale and are billed independently.",
        check: {
          q: { zh: '一句 `GROUP BY customer_id` 查詢，99% 嘅行屬於同一個「未登入」嘅 customer_id。加多十倍 slot，點解幫助有限？', en: 'A `GROUP BY customer_id` query where 99% of rows share one "anonymous" customer_id. Why does ten times the slots help so little?' },
          options: [
            { zh: '因為 BigQuery 唔支援平行 GROUP BY', en: 'Because BigQuery cannot parallelise GROUP BY' },
            { zh: '因為 shuffle 按 key 分發，同一個 key 嘅行全部去同一個 task，嗰個 task 成為樽頸', en: 'Because shuffle routes by key, so all rows of one key land on one task, which becomes the bottleneck' },
            { zh: '因為 slot 只影響儲存，唔影響運算', en: 'Because slots affect storage, not compute' },
            { zh: '因為 on-demand 有 1 TiB 免費額', en: 'Because on-demand includes 1 TiB free' },
          ],
          answer: 1,
          explain: { zh: '呢個就係數據傾斜（skew）。平行靠「將工作平均分開」，key 分佈極唔平均時，多出嚟嘅 slot 冇嘢可以做。解法係先過濾或者單獨處理嗰個熱 key。', en: 'This is data skew. Parallelism relies on dividing work evenly; when one key dominates, the extra slots have nothing to do. The fix is to filter first or handle the hot key separately.' },
        },
      },
    },
    {
      t: 'steps',
      items: [
        { title: { zh: 'Parse 同 plan', en: 'Parse and plan' }, body: { zh: '檢查 SQL 同權限；由 table metadata 決定邊啲分區同欄要讀。Dry run 就係只做到呢一步，所以免費而且即刻有答案。', en: 'Check the SQL and permissions; decide from table metadata which partitions and columns are needed. A dry run stops here, which is why it is free and instant.' } },
        { title: { zh: 'Leaf 讀取', en: 'Leaf scan' }, body: { zh: '好多 task 平行由 Colossus 讀 Capacitor 檔案，只讀用到嘅欄。On-demand 帳單就係喺呢一步產生。', en: 'Many tasks read Capacitor files from Colossus in parallel, touching only the referenced columns. The on-demand bill is created in this step.' } },
        { title: { zh: '局部聚合', en: 'Partial aggregation' }, body: { zh: '每個 task 先喺自己嗰份數據度過濾同小計，盡早將數據縮細。', en: 'Each task filters and subtotals its own share, shrinking data as early as possible.' } },
        { title: 'Shuffle', body: { zh: '按 key 嘅 hash 重新分發，等同一個 key 嘅數據集中到同一個 task。', en: 'Redistribute by hash of the key so that all data for one key meets in one task.' } },
        { title: { zh: 'Mixer 最終聚合', en: 'Final aggregation in mixers' }, body: { zh: '將局部結果合併成最終數字。', en: 'Merge partial results into final values.' } },
        { title: { zh: 'Root 回傳', en: 'Root returns' }, body: { zh: '結果寫入臨時表並交返；同一句查詢喺大約 24 小時內再行會直接用 cache，唔收費（表冇變、查詢字面完全一樣、冇用 `CURRENT_TIMESTAMP()` 之類嘅函數先得）。[!fact]', en: 'The result is written to a temporary table and returned; the identical query run again within about 24 hours is served from cache at no charge (only if the tables are unchanged, the text is byte-for-byte identical and no functions such as `CURRENT_TIMESTAMP()` are used). [!fact]' } },
      ],
    },

    /* ------------------------------------------------------------ 4 */
    { t: 'h', id: 'serverless', text: { zh: '4. Serverless：你唔使管乜，仲要管乜', en: '4. Serverless: what you stop managing, and what you still own' } },
    {
      t: 'p',
      body: {
        zh: '「Serverless」唔係話冇伺服器，而係**你唔使揀、唔使開、唔使調校伺服器**。對比傳統數據倉（Teradata、自己管嘅 Hadoop、甚至要揀 cluster 大細嘅雲端倉），呢個係 BigQuery 最大嘅營運賣點。但 serverless 將責任由「管機器」搬咗去「管設計同管錢」，後者做得差，帳單會話你知。',
        en: '"Serverless" does not mean there are no servers; it means **you do not choose, start or tune them**. Against a traditional warehouse (Teradata, self-run Hadoop, even cloud warehouses where you size a cluster) this is BigQuery\'s biggest operational selling point. But serverless moves the responsibility from running machines to design and spend control, and the bill tells you when those are done badly.',
      },
    },
    {
      t: 'cards', cols: 2,
      items: [
        { tag: { zh: '唔使管', en: 'Not yours' }, kind: 'transform', title: { zh: 'Cluster 同 node', en: 'Clusters and nodes' }, body: { zh: '冇 cluster 要開、冇 node 數目要揀、冇版本升級、冇 patch。冇人查詢嗰陣運算成本係零（on-demand）。', en: 'No cluster to start, no node count to pick, no version upgrades, no patching. When nobody queries, compute cost is zero (on-demand).' } },
        { tag: { zh: '仲要管', en: 'Still yours' }, kind: 'gov', title: { zh: 'Schema 同數據模型', en: 'Schema and data model' }, body: { zh: '表點設計、邊度用 nested、粒度點定。引擎再快都救唔返一個要 join 十張表先答到基本問題嘅模型。', en: 'How tables are shaped, where to nest, what grain to keep. No engine rescues a model that needs ten joins to answer a basic question.' } },
        { tag: { zh: '唔使管', en: 'Not yours' }, kind: 'transform', title: { zh: 'Index 調校同 vacuum', en: 'Index tuning and vacuum' }, body: { zh: '唔使建 B-tree index、唔使 VACUUM／ANALYZE、唔使手動重排。Capacitor 檔案同 clustering 由背景程序自動重新優化。[!fact]', en: 'No B-tree indexes to build, no VACUUM / ANALYZE, no manual re-sorting. Capacitor files and clustering are re-optimised by background processes. [!fact]' } },
        { tag: { zh: '仲要管', en: 'Still yours' }, kind: 'gov', title: { zh: '分區同分群', en: 'Partitioning and clustering' }, body: { zh: 'BigQuery 唔會自動幫你揀分區欄。揀錯或者冇揀，每句查詢都係全表掃描。', en: 'BigQuery does not choose your partition column for you. Choose badly or not at all, and every query is a full scan.' } },
        { tag: { zh: '唔使管', en: 'Not yours' }, kind: 'transform', title: { zh: '容量規劃同高可用', en: 'Capacity planning and availability' }, body: { zh: '儲存自動擴展，跨 zone 複製，設計耐用性係每年 11 個 9。[!fact] 唔使為高峰期預先買機。', en: 'Storage grows automatically, is replicated across zones and is designed for 11 nines of annual durability. [!fact] No hardware bought in advance for the peak.' } },
        { tag: { zh: '仲要管', en: 'Still yours' }, kind: 'gov', title: { zh: '成本控制', en: 'Cost controls' }, body: { zh: 'On-demand 冇天然上限：一句寫得差嘅查詢可以掃晒成張表。要自己設 maximum bytes billed、每日配額、預算警報，或者用 reservation 封頂。', en: 'On-demand has no natural ceiling: one careless query can scan the whole table. You must set maximum bytes billed, daily quotas and budget alerts, or cap spend with a reservation.' } },
        { tag: { zh: '唔使管', en: 'Not yours' }, kind: 'transform', title: { zh: '備份基建', en: 'Backup plumbing' }, body: { zh: 'Time travel 同 fail-safe 內置，可以查返或者還原表喺過去某一刻嘅狀態。', en: 'Time travel and fail-safe are built in: you can query or restore a table as of an earlier point in time.' } },
        { tag: { zh: '仲要管', en: 'Still yours' }, kind: 'gov', title: { zh: '權限、位置、數據質量', en: 'Access, location, data quality' }, body: { zh: '邊個睇得邊啲行同欄、數據放喺邊個 region、入嚟嘅數據啱唔啱。Serverless 一樣都唔會幫你做。', en: 'Who may see which rows and columns, which region holds the data, whether incoming data is correct. Serverless does none of this for you.' } },
      ],
    },
    {
      t: 'levels',
      l100: { zh: 'BigQuery 冇機器要你管，所以團隊可以細好多、上線快好多。但數據點設計、錢點控制、邊個睇得，仍然係你嘅責任。', en: 'BigQuery has no machines for you to run, so teams are smaller and go live sooner. How data is modelled, how spend is controlled and who can see what remain your responsibility.' },
      l200: { zh: '傳統數據倉嘅 DBA 工作（容量規劃、index、統計資料、vacuum、升級）大部分消失，取而代之係 FinOps 同數據建模。對客戶嘅含意：平台團隊由「維持運作」轉做「管治同優化」。對 SI 嘅含意：收入由基建運維轉去數據建模、成本優化同管治。', en: 'Most traditional DBA work (capacity planning, indexes, statistics, vacuum, upgrades) disappears and is replaced by FinOps and data modelling. For the customer, the platform team shifts from keeping the lights on to governance and optimisation. For an SI, revenue shifts from infrastructure operations to modelling, cost optimisation and governance.' },
      l300: { zh: '老實講 serverless 嘅代價：(1) 你控制唔到執行細節，冇得「加 index 救一句慢查詢」，只可以改表設計或者改 SQL；(2) on-demand 每個 project 最多同時用 2,000 個 slot [!fact]，而且係共享池，高峰期效能有少少波動；(3) 每句查詢有固定開銷，唔啱做毫秒級、高頻嘅單行讀寫，嗰啲係 AlloyDB、Spanner、Bigtable 嘅工作；(4) 成本可預測性要靠自己設嘅 guardrail。', en: 'The honest costs of serverless: (1) you do not control execution details, so there is no "add an index to rescue one slow query"; you change table design or the SQL; (2) on-demand allows up to 2,000 concurrent slots per project [!fact] from a shared pool, so peak-time performance varies a little; (3) every query carries fixed overhead, making it a poor fit for millisecond, high-frequency single-row reads and writes, which belong to AlloyDB, Spanner or Bigtable; (4) cost predictability depends on guardrails you set yourself.' },
    },
    {
      t: 'callout', kind: 'warn', title: { zh: 'BigQuery 唔係乜都啱', en: 'Where BigQuery is the wrong tool' },
      body: {
        zh: '- **App 嘅交易數據庫**：要毫秒級單行讀寫同高頻更新，用 AlloyDB／Cloud SQL／Spanner。\n- **數據量好細**：幾十 GB、一兩個分析師，一個 Postgres 或者 DuckDB 已經夠，BigQuery 嘅優勢未發揮。\n- **團隊以 Spark／notebook 為主、數據已經喺開放格式嘅 lake**：Databricks 可能係更自然嘅選擇。\n- **客戶要三朵雲地位完全對等**：Snowflake 喺 AWS、Azure、Google Cloud 都係同一個產品；BigQuery 嘅主場始終係 Google Cloud。',
        en: "- **An app's transactional database**: millisecond single-row reads and writes with frequent updates belong on AlloyDB / Cloud SQL / Spanner.\n- **Small data**: tens of GB and one or two analysts are well served by Postgres or DuckDB; BigQuery's strengths are not yet in play.\n- **A Spark / notebook-first team with data already in an open-format lake**: Databricks may be the more natural choice.\n- **A customer that needs all three clouds on equal footing**: Snowflake is the same product on AWS, Azure and Google Cloud; BigQuery's home ground remains Google Cloud.",
      },
    },

    /* ------------------------------------------------------------ 5 */
    { t: 'h', id: 'columnar', text: { zh: '5. 列式儲存喺 BigQuery：點解 SELECT * 係經典錯誤', en: '5. Columnar storage in BigQuery: why SELECT * is the classic mistake' } },
    {
      t: 'p',
      body: {
        zh: 'Module 1 講過：行式儲存將一行嘅所有欄放埋一齊（啱交易），列式儲存將同一欄嘅所有值放埋一齊（啱分析）。喺 BigQuery 呢個概念直接變成錢：**on-demand 按你讀嘅欄嘅 bytes 收費**。一張 10 欄嘅表，你 SELECT 兩欄就俾兩欄嘅錢；寫 `SELECT *` 就俾十欄。',
        en: 'Module 1 explained that row storage keeps all columns of a row together (good for transactions) and columnar storage keeps all values of a column together (good for analytics). In BigQuery that idea turns directly into money: **on-demand bills the bytes of the columns you read**. On a 10-column table, selecting two columns pays for two; `SELECT *` pays for ten.',
      },
    },
    { t: 'widget', id: 'bigquery/colscan', caption: { zh: '試吓：先撳 `SELECT *`，再撳 `SELECT category, amount`，睇掃描量點變。', en: 'Try it: click `SELECT *`, then `SELECT category, amount`, and watch bytes scanned change.' } },
    {
      t: 'callout', kind: 'warn', title: { zh: 'LIMIT 唔會幫你慳錢', en: 'LIMIT does not save you money' },
      body: {
        zh: '由 Postgres 過嚟嘅人最常中伏：`SELECT * FROM big_table LIMIT 10` 喺未分群嘅表上面**照樣按全表全欄計錢**。[!fact] 想睇吓張表係點，用 console 嘅 table preview（免費），唔好寫查詢。',
        en: 'The trap for anyone coming from Postgres: `SELECT * FROM big_table LIMIT 10` on a non-clustered table is **billed for every column of the whole table**. [!fact] To see what a table looks like, use the table preview in the console (free) instead of a query.',
      },
    },
    {
      t: 'p',
      body: {
        zh: '列式仲帶嚟另一個 BigQuery 特色：**nested 同 repeated 欄位**。傳統數據倉將「訂單」同「訂單明細」拆成兩張表再 join。BigQuery 可以將明細直接放喺訂單行入面，做成一個 `ARRAY<STRUCT<…>>` 欄。因為係列式，nested 入面每個子欄位都係獨立一欄，唔讀就唔使錢；而且慳咗一次大表 join（即係慳咗一次 shuffle）。',
        en: 'Columnar storage also gives BigQuery a distinctive feature: **nested and repeated fields**. A traditional warehouse splits orders and order lines into two tables and joins them. BigQuery can keep the lines inside the order row as an `ARRAY<STRUCT<…>>` column. Because storage is columnar, each sub-field is its own column and costs nothing unless read, and a large join (that is, a shuffle) is avoided.',
      },
    },
    {
      t: 'code', lang: 'sql',
      code: `-- One row per order; the order lines live inside the row.
CREATE TABLE shop.orders_nested (
  order_id   INT64,
  order_date DATE,
  customer   STRUCT<id INT64, tier STRING>,
  items      ARRAY<STRUCT<product_id INT64, quantity INT64, unit_price NUMERIC>>
)
PARTITION BY order_date;

-- UNNEST turns the array back into rows, only for this query. No join, no shuffle.
SELECT order_id, SUM(i.quantity * i.unit_price) AS order_total
FROM shop.orders_nested, UNNEST(items) AS i
WHERE order_date = '2026-06-30'
GROUP BY order_id;`,
      caption: { zh: '`STRUCT` = 一組有名嘅子欄位（好似 JSON object）；`ARRAY` = 重複多次（好似 JSON array）。呢個查詢只讀 `order_id`、`order_date`、`items.quantity`、`items.unit_price`，`customer` 同 `items.product_id` 完全唔掂。', en: '`STRUCT` = a group of named sub-fields (like a JSON object); `ARRAY` = repeated values (like a JSON array). This query reads only `order_id`, `order_date`, `items.quantity` and `items.unit_price`; `customer` and `items.product_id` are never touched.' },
    },
    {
      t: 'levels',
      l100: { zh: 'BigQuery 按欄儲存，按你讀嘅欄收費。只揀需要嘅欄，係最簡單、最大效果嘅慳錢方法。', en: 'BigQuery stores by column and charges by the columns you read. Selecting only what you need is the simplest and largest saving there is.' },
      l200: { zh: '列式有三重好處：只讀需要嘅欄；同一欄嘅值相似所以壓縮得好；聚合可以對住成批數值做。Nested／repeated 係 BigQuery 版本嘅反正規化（denormalisation）：用儲存換走 join。適合「父子永遠一齊查」嘅關係（訂單同明細、session 同事件）；唔適合子項要獨立頻繁更新嘅情況。', en: 'Columnar storage pays three ways: read only the needed columns; similar values in a column compress well; aggregates run over batches of values. Nested / repeated fields are BigQuery\'s form of denormalisation: trading storage for the removal of joins. They suit parent-child data always queried together (orders and lines, sessions and events), not children that are updated independently and often.' },
      l300: { zh: 'Capacitor 用 definition level 同 repetition level（源自 Dremel 論文）將 nested 結構攤平成獨立嘅欄，所以讀 `items.quantity` 唔使解碼 `items.product_id`。[!fact] 代價：列式格式唔啱單行更新，每次 DML 實際上係重寫受影響嘅檔案，所以高頻 `UPDATE`／`DELETE` 又慢又貴；BI 工具同 SQL 生成器對 `UNNEST` 嘅支援參差；nested 設計一旦定咗，改 schema 比加一張表麻煩。[!conv] 儲存計費有 logical（未壓縮）同 physical（壓縮後）兩種模式，下一章嘅計算機會計俾你睇。', en: 'Capacitor flattens nested structure into separate columns using definition and repetition levels (from the Dremel paper), so reading `items.quantity` never decodes `items.product_id`. [!fact] The costs: columnar formats suit single-row updates poorly, since each DML statement in effect rewrites the affected files, so high-frequency `UPDATE` / `DELETE` is slow and expensive; BI tools and SQL generators vary in their support for `UNNEST`; and once a nested design is set, changing the schema is harder than adding a table. [!conv] Storage can be billed as logical (uncompressed) or physical (compressed) bytes; the calculator in the next chapter works it through.' },
    },

    /* ------------------------------------------------------------ 6 */
    { t: 'h', id: 'slots', text: { zh: '6. 分佈式執行同 slot', en: '6. Distributed execution and slots' } },
    {
      t: 'concept',
      c: {
        id: 'bq-slot',
        title: { zh: 'Slot：運算嘅單位', en: 'Slot: the unit of compute' },
        en: 'Slot',
        oneLine: { zh: '**[[slot|Slot]]** 係 BigQuery 嘅虛擬運算單位。查詢被拆成 stage 同 task，task 執行時佔用 slot；slot 越多，可以同時行嘅 task 越多。', en: 'A **[[slot]]** is BigQuery\'s virtual unit of compute. A query is split into stages and tasks; tasks occupy slots while they run; more slots means more tasks running at once.' },
        plain: {
          zh: 'Slot 唔係一部機，亦唔係一個 CPU 核心，而係一份「CPU + 記憶體 + 網絡」嘅運算額度。[!fact] 你唔使話俾 BigQuery 知一句查詢要用幾多 slot；引擎自己決定，並喺執行途中調整。\n\n兩種攞 slot 嘅方法：**on-demand**（由共享池借，按掃描 bytes 計錢，你見唔到 slot 帳單）同 **capacity／Editions**（租一池 slot，按 slot-hour 計錢，掃幾多 bytes 都唔另外收）。\n\n如果 slot 唔夠，查詢唔會失敗，只係 task 要排隊，行得慢啲。',
          en: "A slot is neither a machine nor a CPU core; it is a share of compute made of CPU, memory and network. [!fact] You never tell BigQuery how many slots a query needs; the engine decides and adjusts during execution.\n\nThere are two ways to get slots: **on-demand** (borrowed from a shared pool, billed by bytes scanned, with no slot line on your bill) and **capacity / Editions** (rent a pool of slots, billed per slot-hour, with no extra charge however many bytes you scan).\n\nIf slots run short the query does not fail; tasks queue and it simply runs slower.",
        },
        analogy: {
          zh: '超市收銀處。Slot 係開咗嘅收銀機；查詢係一車車貨。開多啲收銀機，同一時間可以處理多啲客（併發），一大車貨亦可以分幾條隊同時過機（平行）。\n\n**類比唔啱嘅地方**：(1) 如果成車貨只係一件大型家電（唔可以拆嘅工作），開一百部機都係一部做；(2) 過完機仲要喺出口重新夾返啲貨（shuffle），出口窄就開幾多部機都塞。',
          en: "A supermarket checkout. Slots are the open tills; queries are trolleys. More tills serve more shoppers at once (concurrency), and one huge trolley can be split across several tills (parallelism).\n\n**Where the analogy breaks**: (1) if the trolley holds a single large appliance (work that cannot be split), a hundred tills still means one till doing the job; (2) after the tills the goods must be re-matched at the exit (shuffle), and a narrow exit jams however many tills are open.",
        },
        bridge: {
          zh: '你熟 LLM API 嘅 rate limit 同 provisioned throughput：按 token 俾錢（用幾多計幾多，但高峰期可能被限流），或者買保證吞吐量（固定月費，用唔用都俾）。BigQuery 一模一樣：on-demand = 按 token；Editions reservation = provisioned throughput。連「打和點點計」嘅思路都一樣。',
          en: 'You know rate limits and provisioned throughput from LLM APIs: pay per token (pay for what you use, but risk throttling at peak) or buy guaranteed throughput (a fixed monthly fee whether used or not). BigQuery is the same: on-demand = per token; an Editions reservation = provisioned throughput. Even the break-even reasoning is identical.',
        },
        flow: {
          title: { zh: '由 SQL 到 slot', en: 'From SQL to slots' },
          cols: [
            { nodes: [{ id: 'q', label: { zh: '一句查詢', en: 'One query' }, sub: 'job', kind: 'analytics' }] },
            { label: 'Stages', nodes: [
              { id: 's0', label: 'S00 Input', sub: { zh: '讀 + 過濾', en: 'scan + filter' }, kind: 'transform', note: { zh: '可以拆到好多 task：每個 task 讀一批檔案。平行度最高嘅 stage。', en: 'Splits into many tasks, each reading a batch of files. The most parallel stage.' } },
              { id: 's1', label: 'S01 Aggregate', sub: { zh: 'shuffle 之後', en: 'after shuffle' }, kind: 'transform', note: { zh: '平行度受 key 數目同分佈限制。', en: 'Parallelism is limited by the number and distribution of keys.' } },
              { id: 's2', label: 'S02 Output', sub: { zh: '單一 task', en: 'single task' }, kind: 'transform', note: { zh: '通常唔可以平行。', en: 'Usually cannot be parallelised.' } },
            ] },
            { label: 'Tasks', nodes: [
              { id: 't0', label: { zh: '24 個 task', en: '24 tasks' }, kind: 'neutral' },
              { id: 't1', label: { zh: '4 個 task', en: '4 tasks' }, kind: 'neutral' },
              { id: 't2', label: { zh: '1 個 task', en: '1 task' }, kind: 'neutral' },
            ] },
            { label: { zh: 'Slot 池', en: 'Slot pool' }, nodes: [
              { id: 'pool', label: { zh: '可用 slot', en: 'Available slots' }, sub: { zh: 'on-demand 或 reservation', en: 'on-demand or reservation' }, kind: 'store', note: { zh: '排程器將 slot 公平分配：先喺 project 之間分，再喺同一 project 嘅 job 之間分。閒置嘅 slot 會即時借俾其他查詢。', en: 'The scheduler shares slots fairly: first across projects, then across jobs within a project. Idle slots are lent to other queries immediately.' } },
            ] },
          ],
          edges: [
            { from: 'q', to: 's0' }, { from: 'q', to: 's1' }, { from: 'q', to: 's2' },
            { from: 's0', to: 't0' }, { from: 's1', to: 't1' }, { from: 's2', to: 't2' },
            { from: 't0', to: 'pool', animated: true }, { from: 't1', to: 'pool', animated: true }, { from: 't2', to: 'pool', animated: true },
          ],
          caption: { zh: 'Task 數目係示意。重點：唔同 stage 可以拆到幾細係唔同嘅，所以「加 slot」嘅效果有上限。返去上面嘅執行模擬拉吓條 slider。', en: 'Task counts are illustrative. The point: stages differ in how finely they split, so adding slots has a ceiling. Go back to the execution simulator above and drag the slider.' },
        },
        example: {
          zh: '[!illus] 一間零售商朝早 9 點有 200 個店長同時開 dashboard。On-demand 之下每個 project 最多 2,000 個 slot，大家共用，所以 9 點嗰陣每張圖由 2 秒變 8 秒，但冇人失敗。佢哋有兩個選擇：加 slot（買 reservation，俾多啲錢），或者減工作量（將 dashboard 指向預先聚合好嘅表，每句查詢需要嘅 slot-秒少幾百倍）。後者通常又平又快。',
          en: '[!illus] A retailer has 200 store managers opening dashboards at 9 am. On on-demand a project gets at most 2,000 slots, shared by all of them, so at 9 am each chart goes from 2 seconds to 8, though nothing fails. There are two options: add slots (buy a reservation and pay more) or reduce the work (point the dashboard at a pre-aggregated table so each query needs hundreds of times fewer slot-seconds). The second is usually both cheaper and faster.',
        },
        why: {
          zh: 'Slot 係連接「效能」同「錢」嘅單位。客戶投訴「BigQuery 慢」或者「BigQuery 貴」，診斷嘅第一步都係睇 slot：係 slot 唔夠（排隊）、係工作量太大（掃太多）、定係工作拆唔開（傾斜、大 shuffle）？三個原因有三個唔同嘅解法，只有第一個係靠加錢。',
          en: 'The slot is the unit that links performance to money. Whether a customer complains that BigQuery is slow or that it is expensive, diagnosis starts with slots: are there too few (queueing), is there too much work (scanning too much), or can the work not be split (skew, large shuffles)? Three causes, three different fixes, and only the first is solved by spending more.',
        },
        relates: [
          { label: { zh: 'Reservation 同 autoscaling', en: 'Reservations and autoscaling' }, note: { zh: '租 slot 嘅方式：baseline、autoscale、commitment。下一章詳講。', en: 'How slots are rented: baseline, autoscale, commitments. Covered in the next chapter.' }, href: '/gcp/bigquery/performance-cost/' },
          { label: { zh: 'On-demand 定 Editions', en: 'On-demand vs Editions' }, note: { zh: '按 bytes 定按 slot-hour 俾錢，打和點點計。', en: 'Paying by bytes or by slot-hour, and how to find the break-even.' }, href: '/gcp/bigquery/performance-cost/' },
        ],
        misconceptions: [
          { wrong: { zh: '「Slot 多一倍，查詢快一倍。」', en: '"Twice the slots, twice the speed."' }, right: { zh: '只有可以平行嘅部分先會快。唔可以拆嘅 stage、shuffle、數據傾斜唔會因為 slot 多咗而改善。超過某個數之後，多出嚟嘅 slot 只係閒置。', en: 'Only the parallelisable part speeds up. Stages that cannot be split, shuffle and skew do not improve with more slots. Past a point the extra slots simply sit idle.' } },
          { wrong: { zh: '「Slot 唔夠，查詢會失敗。」', en: '"If slots run out, queries fail."' }, right: { zh: 'Slot 唔夠只會排隊同慢。查詢失敗通常係因為資源超限（例如單一 task 記憶體爆）、逾時或者配額，同 slot 數量係兩回事。', en: 'A slot shortage only causes queueing and slowness. Queries fail for resource limits (one task exhausting memory, say), timeouts or quotas, which is a different matter from slot count.' } },
          { wrong: { zh: '「On-demand 冇用 slot。」', en: '"On-demand does not use slots."' }, right: { zh: '一樣用，只係你由共享池借、唔使按 slot 俾錢。`INFORMATION_SCHEMA.JOBS` 一樣睇到每個 on-demand job 用咗幾多 slot-ms，呢個數就係估算「轉 Editions 要買幾多 slot」嘅依據。', en: 'It does; you borrow them from a shared pool and are not billed per slot. `INFORMATION_SCHEMA.JOBS` still shows the slot-ms of every on-demand job, and that figure is the basis for estimating how many slots to buy if you move to Editions.' } },
        ],
        levels: {
          l100: { zh: 'Slot 係 BigQuery 嘅「運算力單位」。你可以用幾多借幾多（按掃描量俾錢），或者租一個固定池（按時間俾錢）。Slot 多啲，可以同時做多啲嘢。', en: 'A slot is BigQuery\'s unit of computing power. You can borrow as needed (paying by data scanned) or rent a fixed pool (paying by time). More slots means more work done at once.' },
          l200: { zh: '查詢 → stage → task → slot。一個查詢用幾多 slot 由引擎決定；排程係公平分配：先喺 project 之間，再喺 job 之間。「slot-ms」（slot 毫秒）係量度一句查詢實際做咗幾多工嘅單位，同 wall-clock 時間分開睇：一句查詢可以用 1,000 個 slot 行 2 秒，或者 100 個 slot 行 20 秒，工作量一樣。', en: 'Query → stages → tasks → slots. The engine decides how many slots a query uses; scheduling is fair, first across projects, then across jobs. Slot-milliseconds measure how much work a query actually did, separately from wall-clock time: a query can use 1,000 slots for 2 seconds or 100 slots for 20 seconds for the same work.' },
          l300: { zh: 'On-demand：每個 project 最多 2,000 個併發 slot（每個 organization 20,000）。[!fact] Reservation 入面閒置嘅 baseline／committed slot 會借俾同一個 administration project 下面嘅其他 reservation，但唔會跨 edition。Autoscaling 以 50 個 slot 為單位增減。[!fact] 診斷工具：console 嘅 execution graph（每個 stage 嘅 wait／read／compute／write 時間同行數）同 `INFORMATION_SCHEMA.JOBS_TIMELINE`。睇到某個 stage「wait」長 = slot 唔夠；「compute」長而輸入行數極唔平均 = 傾斜；shuffle 輸出 bytes 巨大 = join 之前過濾得唔夠。[!conv]', en: 'On-demand: up to 2,000 concurrent slots per project (20,000 per organization). [!fact] Idle baseline or committed slots in a reservation are lent to other reservations under the same administration project, though not across editions. Autoscaling moves in multiples of 50 slots. [!fact] Diagnostic tools: the execution graph in the console (wait / read / compute / write time and row counts per stage) and `INFORMATION_SCHEMA.JOBS_TIMELINE`. Long "wait" on a stage means too few slots; long "compute" with very uneven input rows means skew; huge shuffle output bytes means too little filtering before a join. [!conv]' },
        },
        money: {
          google: { zh: 'Slot 係 Google 喺 BigQuery 嘅主要收入單位之一：on-demand 間接按 bytes 收，Editions 直接按 slot-hour 收。大客戶傾 commitment 傾嘅就係 slot 數量同年期。', en: 'The slot is one of Google\'s main revenue units in BigQuery: charged indirectly by bytes on on-demand and directly per slot-hour on Editions. A large customer\'s commitment negotiation is about slot count and term.' },
          partner: { zh: '「點解慢／點解貴」嘅診斷（讀 execution graph、分析 slot 用量、建議 reservation 結構）係 partner 嘅高毛利顧問服務，因為客戶內部通常冇人識睇。[!conv]', en: 'Diagnosing "why is it slow / why is it expensive" (reading execution graphs, analysing slot usage, recommending a reservation structure) is high-margin advisory work for a partner, because customers rarely have anyone in-house who can read these. [!conv]' },
        },
        say: 'A slot is a unit of compute. BigQuery breaks a query into stages and tasks, and tasks consume slots. More slots give you more parallelism and more concurrency, but they do not fix a query that cannot be parallelised, so before a customer buys capacity I would check whether the real problem is too few slots or too much work.',
        check: {
          q: { zh: '客戶話：「我哋啲 dashboard 朝早好慢，係咪應該買多啲 slot？」你第一步應該做乜？', en: 'A customer says: "Our dashboards are slow in the morning. Should we buy more slots?" What is your first step?' },
          options: [
            { zh: '即刻建議買 3 年 commitment，單價最平', en: 'Recommend a 3-year commitment straight away for the lowest unit price' },
            { zh: '睇 job 記錄：係排隊等 slot、係每句查詢掃太多數據，定係某個 stage 拆唔開', en: 'Look at the job records: is it queueing for slots, is each query scanning too much, or is a stage failing to parallelise?' },
            { zh: '叫佢哋將所有表搬去 US multi-region', en: 'Tell them to move every table to the US multi-region' },
            { zh: '建議改用外部表', en: 'Suggest switching to external tables' },
          ],
          answer: 1,
          explain: { zh: '加 slot 只解決「排隊」呢一種慢。如果係每句查詢都全表掃描，啱嘅解法係分區、分群或者 materialized view，慳錢之餘仲快過買 slot。先診斷，後處方。', en: 'More slots only cure slowness caused by queueing. If every query is a full scan, the right fix is partitioning, clustering or a materialized view, which is cheaper and faster than buying slots. Diagnose before prescribing.' },
        },
      },
    },
    {
      t: 'say', audience: { zh: '對 CTO：一分鐘講 BigQuery 點運作', en: 'To a CTO: how BigQuery works, in one minute' },
      en: "BigQuery separates storage from compute. Your tables sit as columnar files on Google's distributed file system, and when you run a query the engine fans it out across thousands of workers that each read only the columns and partitions they need. You don't size or run a cluster. What you do own is the table design and the cost guardrails, because on-demand bills by bytes scanned, so a badly designed table or a careless SELECT star shows up directly on the invoice.",
      zh: 'BigQuery 將儲存同運算分開。表以列式檔案放喺 Google 嘅分佈式檔案系統，查詢時引擎分派俾幾千個 worker，各自只讀需要嘅欄同分區。你唔使揀或者管 cluster。你要負責嘅係表設計同成本 guardrail，因為 on-demand 按掃描量收費，表設計得差或者亂用 SELECT * 會直接反映喺帳單。',
    },
    {
      t: 'quiz', id: 'quiz:bigquery/basics',
      questions: [
        {
          q: { zh: '一間新加坡保險公司要求客戶數據只可以留喺新加坡。項目第一日，邊個決定最難事後更改？', en: 'A Singapore insurer requires customer data to stay in Singapore. On day one of the project, which decision is hardest to undo later?' },
          options: [
            { zh: '用 on-demand 定 Editions', en: 'On-demand or Editions' },
            { zh: 'Dataset 嘅位置', en: 'The dataset location' },
            { zh: '表嘅 clustering 欄', en: 'The clustering columns of a table' },
            { zh: '分析師用邊個 BI 工具', en: 'Which BI tool analysts use' },
          ],
          answer: 1,
          explain: { zh: 'Dataset 位置建立後改唔到，要搬就要複製數據去新 dataset。定價模式、clustering 欄、BI 工具全部可以之後改。', en: 'A dataset location cannot be changed after creation; moving means copying the data to a new dataset. Pricing model, clustering columns and BI tool can all be changed later.' },
        },
        {
          q: { zh: '客戶每晚由核心系統出一個 200 GB 嘅對數檔，報表第二朝先睇。佢哋打算用 Storage Write API 串流入 BigQuery。你點睇？', en: 'A customer produces a 200 GB reconciliation file from the core system every night; reports are read the next morning. They plan to stream it in through the Storage Write API. Your view?' },
          options: [
            { zh: '啱，串流永遠係最佳做法', en: 'Correct; streaming is always best practice' },
            { zh: '用 batch load job：數據本身係批次、唔趕時間，而且 load 唔收運算費', en: 'Use a batch load job: the data is batch by nature, not urgent, and loading has no compute charge' },
            { zh: '用 Datastream，因為佢最平', en: 'Use Datastream because it is cheapest' },
            { zh: '用外部表，因為外部表查詢最快', en: 'Use an external table because those are fastest to query' },
          ],
          answer: 1,
          explain: { zh: '延遲要求（第二朝）決定方法。Batch load 用共享 slot 池，免費；串流要按 GiB 俾錢，而且喺呢個情境買唔到任何好處。Datastream 係做 CDC 嘅，而且每 GiB 貴好多；外部表查詢通常慢過原生表。', en: 'The latency requirement (next morning) decides the method. Batch load uses the shared slot pool for free; streaming costs per GiB and buys nothing here. Datastream is for CDC and costs far more per GiB; external tables are usually slower than native ones.' },
        },
        {
          q: { zh: '一張 4 TiB、20 欄（假設每欄一樣大）、未分區未分群嘅表。分析師行 `SELECT * FROM t LIMIT 100`。On-demand 大約計幾多錢？（$6.25/TiB，唔計免費額）', en: 'A 4 TiB table with 20 equally sized columns, not partitioned or clustered. An analyst runs `SELECT * FROM t LIMIT 100`. Roughly what does on-demand charge? ($6.25 per TiB, ignoring the free tier)' },
          options: ['$0', { zh: '大約 $0.001', en: 'About $0.001' }, '$1.25', '$25'],
          answer: 3,
          explain: { zh: '`LIMIT` 喺未分群嘅表唔會減少計費 bytes，`SELECT *` 讀晒 20 欄：4 TiB × $6.25 = $25。想睇樣本應該用免費嘅 table preview。', en: '`LIMIT` does not reduce billed bytes on a non-clustered table and `SELECT *` reads all 20 columns: 4 TiB × $6.25 = $25. To see sample rows, use the free table preview.' },
        },
        {
          q: { zh: '同一句查詢，用 100 個 slot 行咗 40 秒；俾佢 1,000 個 slot 之後行 38 秒。最合理嘅解釋係？', en: 'The same query took 40 seconds on 100 slots and 38 seconds on 1,000 slots. The most plausible explanation?' },
          options: [
            { zh: 'BigQuery 出錯，應該快十倍', en: 'BigQuery is malfunctioning; it should be ten times faster' },
            { zh: '大部分時間花喺唔可以平行嘅工作（例如數據傾斜、單一 task 嘅排序或者大 shuffle）', en: 'Most of the time goes to work that cannot be parallelised (data skew, a single-task sort, or a large shuffle)' },
            { zh: 'Slot 只影響儲存成本', en: 'Slots only affect storage cost' },
            { zh: '查詢結果被 cache 咗', en: 'The result was cached' },
          ],
          answer: 1,
          explain: { zh: '加 slot 只加快可以平行嘅部分。如果瓶頸係傾斜或者最終排序，多 900 個 slot 都係閒置。如果係 cache 命中，查詢應該接近即時完成，唔會係 38 秒。', en: 'More slots speed up only the parallel part. If the bottleneck is skew or a final sort, 900 extra slots sit idle. A cache hit would return almost instantly, not in 38 seconds.' },
        },
        {
          q: { zh: 'CTO 問：「Serverless 即係我哋唔使請數據工程師？」最準確嘅回應係？', en: 'A CTO asks: "Serverless means we need no data engineers?" The most accurate reply?' },
          options: [
            { zh: '係，BigQuery 會自動處理晒', en: 'Yes, BigQuery handles everything automatically' },
            { zh: '唔使管基建（cluster、升級、vacuum），但表設計、分區、成本控制、權限同數據質量仍然要有人負責', en: 'You stop managing infrastructure (clusters, upgrades, vacuum), but table design, partitioning, cost controls, access and data quality still need an owner' },
            { zh: '唔係，BigQuery 同傳統數據倉一樣要 DBA 管 node', en: 'No, BigQuery needs DBAs managing nodes like a traditional warehouse' },
            { zh: 'Serverless 只係市場用語，冇實際分別', en: 'Serverless is only a marketing term with no real difference' },
          ],
          answer: 1,
          explain: { zh: 'Serverless 將工作由「管機器」轉去「管設計同管錢」。團隊可以細啲，但唔會變零。', en: 'Serverless shifts the work from running machines to managing design and spend. The team can be smaller, not zero.' },
        },
        {
          q: { zh: '電商將訂單同訂單明細存成一張表，明細係 `ARRAY<STRUCT>`。以下邊個係呢個設計嘅真正代價？', en: 'An e-commerce firm stores orders and order lines in one table, with lines as an `ARRAY<STRUCT>`. Which is a real cost of this design?' },
          options: [
            { zh: '每句查詢都要讀晒所有子欄位', en: 'Every query must read every sub-field' },
            { zh: '如果明細要獨立而頻繁咁更新，每次更新都要重寫成行（成個檔案），又慢又貴', en: 'If lines must be updated independently and often, each update rewrites whole rows (whole files), which is slow and expensive' },
            { zh: 'BigQuery 唔支援對 nested 欄位做聚合', en: 'BigQuery cannot aggregate over nested fields' },
            { zh: '儲存費一定係正規化設計嘅兩倍', en: 'Storage always costs twice the normalised design' },
          ],
          answer: 1,
          explain: { zh: 'Nested 欄位每個子欄位都係獨立一欄，唔讀就唔計錢；聚合用 `UNNEST` 就得。真正代價係更新：列式儲存本身唔啱高頻單行更新，nested 令情況更差。', en: 'Each nested sub-field is its own column and costs nothing unread; aggregation works through `UNNEST`. The real cost is updates: columnar storage already suits frequent single-row updates poorly, and nesting makes it worse.' },
        },
        {
          q: { zh: '財務部同市場部都查同一份由數據平台組擁有嘅數據，CFO 想按部門分攤 BigQuery 成本。On-demand 之下最簡單嘅做法係？', en: 'Finance and marketing both query the same data owned by the data platform team, and the CFO wants BigQuery cost split by department. On on-demand, what is the simplest approach?' },
          options: [
            { zh: '將數據複製兩份，每個部門一份', en: 'Copy the data twice, one copy per department' },
            { zh: '每個部門用自己嘅 project 行查詢（喺嗰度有 jobUser），數據留喺平台組嘅 project', en: 'Each department runs queries from its own project (with jobUser there) while the data stays in the platform team\'s project' },
            { zh: '冇辦法，BigQuery 帳單只可以按 organization 出', en: 'It cannot be done; BigQuery bills only at organization level' },
            { zh: '叫兩個部門輪流用', en: 'Have the two departments take turns' },
          ],
          answer: 1,
          explain: { zh: 'On-demand 運算費跟行 job 嘅 project。一份數據、多個消費 project，帳單自然按部門分開，唔使複製數據。', en: 'On-demand compute follows the project that runs the job. One copy of the data and several consuming projects split the bill by department with no duplication.' },
        },
      ],
    },
    {
      t: 'sources',
      items: [
        { label: 'BigQuery under the hood (Google Cloud blog, 2016)', url: 'https://cloud.google.com/blog/products/bigquery/bigquery-under-the-hood', date: D },
        { label: "Inside Capacitor, BigQuery's columnar storage format (Google Cloud blog, 2016)", url: 'https://cloud.google.com/blog/products/bigquery/inside-capacitor-bigquerys-next-generation-columnar-storage-format', date: D },
        { label: 'BigQuery storage overview', url: 'https://docs.cloud.google.com/bigquery/docs/storage_overview', date: D },
        { label: 'Understand slots', url: 'https://docs.cloud.google.com/bigquery/docs/slots', date: D },
        { label: 'BigQuery resource hierarchy', url: 'https://docs.cloud.google.com/bigquery/docs/resource-hierarchy', date: D },
        { label: 'Introduction to loading data', url: 'https://docs.cloud.google.com/bigquery/docs/loading-data', date: D },
        { label: 'BigQuery quotas and limits', url: 'https://docs.cloud.google.com/bigquery/quotas', date: D },
        { label: 'BigQuery pricing', url: 'https://cloud.google.com/bigquery/pricing', date: D },
        { label: 'BigQuery access control (IAM roles)', url: 'https://docs.cloud.google.com/bigquery/docs/access-control', date: D },
        { label: 'BigQuery editions', url: 'https://docs.cloud.google.com/bigquery/docs/editions-intro', date: D },
        { label: 'Cost best practices (LIMIT, table preview, dry run)', url: 'https://docs.cloud.google.com/bigquery/docs/best-practices-costs', date: D },
        { label: 'Using cached query results', url: 'https://docs.cloud.google.com/bigquery/docs/cached-results', date: D },
        { label: 'Datastream overview', url: 'https://docs.cloud.google.com/datastream/docs/overview', date: D },
        { label: 'Datastream pricing', url: 'https://cloud.google.com/datastream/pricing', date: D },
        { label: 'BigQuery Omni introduction', url: 'https://docs.cloud.google.com/bigquery/docs/omni-introduction', date: D },
      ],
    },
  ],
};
