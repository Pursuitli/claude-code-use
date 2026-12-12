import type { Chapter, Source } from '../../types';

const D = '2026-12-12';

const SOURCES: Source[] = [
  { label: 'Apache Iceberg — Table Spec (metadata file, manifest list, manifests, format versions, atomic swap)', url: 'https://iceberg.apache.org/spec/', date: D },
  { label: 'Apache Iceberg docs — Evolution (schema and partition evolution)', url: 'https://iceberg.apache.org/docs/latest/evolution/', date: D },
  { label: 'Apache Iceberg docs — Partitioning (hidden partitioning)', url: 'https://iceberg.apache.org/docs/latest/partitioning/', date: D },
  { label: 'Apache Iceberg docs — Reliability (concurrent writes, retries)', url: 'https://iceberg.apache.org/docs/latest/reliability/', date: D },
  { label: 'Delta Lake — project home page', url: 'https://delta.io/', date: D },
  { label: 'Apache Hudi — project home page', url: 'https://hudi.apache.org/', date: D },
  { label: 'Armbrust, Ghodsi, Xin, Zaharia — “Lakehouse: A New Generation of Open Platforms…” (CIDR 2021)', url: 'https://www.cidrdb.org/cidr2021/papers/cidr2021_paper17.pdf', date: D },
  { label: 'Google Cloud Storage — Availability and durability (11 nines, erasure coding)', url: 'https://docs.cloud.google.com/storage/docs/availability-durability', date: D },
  { label: 'Google Cloud Storage — About objects (immutability, flat and hierarchical namespace)', url: 'https://docs.cloud.google.com/storage/docs/objects', date: D },
  { label: 'Google Cloud Storage — Pricing', url: 'https://cloud.google.com/storage/pricing', date: D },
  { label: 'Amazon S3 — Data protection (designed for 99.999999999% durability)', url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/DataDurability.html', date: D },
  { label: 'Google Cloud — Lakehouse for Apache Iceberg (formerly BigLake) product page', url: 'https://cloud.google.com/products/lakehouse', date: D },
  { label: 'Google Cloud — Lakehouse introduction (docs)', url: 'https://docs.cloud.google.com/biglake/docs/introduction', date: D },
];

export const chapter: Chapter = {
  id: 'foundations/storage',
  title: { zh: 'Storage architecture：倉、湖、lakehouse 與 Iceberg', en: 'Storage architectures: warehouse, lake, lakehouse, Iceberg' },
  summary: {
    zh: '分析用嘅 data 最終放喺邊？由平價嘅 object storage 講起，一路到 data warehouse、data lake、lakehouse，再拆開 Apache Iceberg 睇清楚「一 張 table」其實係乜，最後講點解 storage 同 compute 分開會改變成盤數。',
    en: 'Where does analytical data finally live? From cheap object storage to the data warehouse, data lake and lakehouse; then we open up Apache Iceberg to see what “a table” really is, and finish with why separating storage from compute changed the economics.',
  },
  minutes: 40,
  outcomes: [
    { zh: '用一句說話分別講清楚 warehouse、lake、lakehouse，同埋各自點樣失敗', en: 'Explain warehouse, lake and lakehouse in one sentence each, including how each one fails' },
    { zh: '畫得出 Iceberg 表嘅五層結構，解釋 snapshot、time travel、schema evolution 點解唔使重寫 data', en: 'Draw the five layers of an Iceberg table and explain why snapshots, time travel and schema evolution need no data rewrite' },
    { zh: '向 CFO 解釋點解「storage 同 compute 分開」會慳錢，同埋幾時唔會', en: 'Tell a CFO why separating storage and compute saves money, and when it does not' },
    { zh: '判斷一個客人需要 warehouse、lake 定 lakehouse，並講得出「open」喺商業上值幾多', en: 'Judge whether a customer needs a warehouse, a lake or a lakehouse, and say what “open” is worth commercially' },
  ],
  blocks: [
    {
      t: 'p',
      body: {
        zh: '上一章你已經知道 [[oltp|OLTP]] database 同分析用嘅 [[olap|OLAP]] 系統係兩種唔同嘅機器，亦都知道 columnar storage 點解啱分析。呢一章答下一條問題：**分析用嘅 data 實際放喺邊，用乜嘢 format，邊個話事？** 過去四十年嘅答案變咗三次：warehouse → lake → lakehouse。每一次轉變都係因為上一代有一個好具體嘅痛點。\n\n記住一條主線：**storage 越嚟越平同越開放，而「表」慢慢由一個 database engine 嘅私有物，變成放喺 bucket 入面、任何 engine 都讀得嘅一堆 file 加 metadata。**',
        en: 'From the last chapter you know that [[oltp|OLTP]] databases and analytical [[olap|OLAP]] systems are different machines, and why columnar storage suits analytics. This chapter answers the next question: **where does analytical data physically live, in what format, and who controls it?** The answer has changed three times in forty years: warehouse → lake → lakehouse. Each shift happened because the previous generation had one very concrete pain.\n\nHold on to one thread: **storage keeps getting cheaper and more open, and “a table” has moved from being the private property of one database engine to being a set of files plus metadata in a bucket that any engine can read.**',
      },
    },
    {
      t: 'flow',
      d: {
        title: { zh: '全景：今日一個 lakehouse 嘅分層', en: 'Big picture: the layers of a lakehouse today' },
        cols: [
          { label: { zh: 'Data source', en: 'Sources' }, nodes: [
            { id: 'db', label: { zh: 'Operational database', en: 'App databases' }, kind: 'source', note: { zh: 'Postgres、Oracle 等 OLTP 系統。下一章講點樣用 CDC 將變更搬出嚟。', en: 'Postgres, Oracle and other OLTP systems. The next chapter covers getting changes out with CDC.' } },
            { id: 'ev', label: { zh: 'Event／日誌', en: 'Events / logs' }, kind: 'source' },
            { id: 'fi', label: { zh: 'File／文件', en: 'Files / docs' }, kind: 'source', note: { zh: 'CSV、PDF、圖片、錄音。Warehouse 傳統上處理唔到呢類 unstructured data，係 lake 出現嘅原因之一。', en: 'CSV, PDF, images, audio. Classic warehouses could not hold this unstructured data, one reason lakes appeared.' } },
          ] },
          { label: { zh: 'Storage', en: 'Storage' }, nodes: [
            { id: 'obj', label: 'Object storage', sub: { zh: '平、耐用、無限', en: 'cheap, durable' }, kind: 'store', note: { zh: '所有嘢最終都係 bucket 入面嘅 file （object）。本章第一個概念。', en: 'Everything ends up as files (objects) in buckets. The first concept in this chapter.' } },
          ] },
          { label: { zh: '表格層', en: 'Table layer' }, nodes: [
            { id: 'fmt', label: { zh: 'Open table format', en: 'Open table format' }, sub: 'Iceberg / Delta', kind: 'gov', note: { zh: '一層 metadata，將一堆 Parquet file 變成一張有 ACID、有版本、可以改 schema 嘅表。', en: 'A metadata layer that turns a pile of Parquet files into a table with ACID, versions and schema evolution.' } },
            { id: 'cat', label: 'Catalog', sub: { zh: '表名 → 現行版本', en: 'name → current version' }, kind: 'gov', note: { zh: '記住每 張 table 而家指向邊個 metadata file，同埋邊個有權讀。邊個控制 catalog，邊個就控制個 platform。', en: 'Records which metadata file each table currently points at, and who may read it. Whoever controls the catalog controls the platform.' } },
          ] },
          { label: { zh: 'Compute engine', en: 'Engines' }, nodes: [
            { id: 'sql', label: { zh: 'SQL engine', en: 'SQL engine' }, kind: 'analytics' },
            { id: 'spark', label: 'Spark / Flink', kind: 'transform' },
            { id: 'ml', label: { zh: 'ML／AI training', en: 'ML / AI' }, kind: 'ai' },
          ] },
          { label: { zh: '使用者', en: 'Consumers' }, nodes: [
            { id: 'bi', label: { zh: 'BI report', en: 'BI dashboards' }, kind: 'app' },
            { id: 'ag', label: { zh: 'AI agent', en: 'AI agents' }, kind: 'app' },
          ] },
        ],
        edges: [
          { from: 'db', to: 'obj', animated: true }, { from: 'ev', to: 'obj', animated: true }, { from: 'fi', to: 'obj', animated: true },
          { from: 'obj', to: 'fmt' }, { from: 'fmt', to: 'cat', dashed: true },
          { from: 'fmt', to: 'sql' }, { from: 'fmt', to: 'spark' }, { from: 'fmt', to: 'ml' },
          { from: 'sql', to: 'bi' }, { from: 'sql', to: 'ag' }, { from: 'ml', to: 'ag' },
        ],
        caption: { zh: '傳統 warehouse 將「storage + 表格層 + SQL engine」封埋喺一個產品入面。Lakehouse 將佢哋拆開，每一層都可以換。', en: 'A classic warehouse seals “storage + table layer + SQL engine” inside one product. A lakehouse pulls them apart so each layer can be swapped.' },
      },
    },

    { t: 'h', id: 'object-storage-section', text: { zh: '一、地基：Object storage', en: '1 · The substrate: object storage' } },
    {
      t: 'concept',
      c: {
        id: 'object-storage',
        title: { zh: '物件 storage', en: 'Object storage' },
        en: 'Object storage',
        oneLine: { zh: '用 HTTP API access、按 usage 收費、近乎無限大嘅 file 倉；每個 file （object）放喺一個 bucket 入面，用一個 key 搵返。', en: 'A near-infinite file store reached over an HTTP API and billed by usage; each file (object) lives in a bucket and is found by a key.' },
        plain: {
          zh: '三樣嘢就係全部：**bucket**（一個有名嘅容器）、**object**（一個 file 嘅內容，幾 KB 到幾 TB 都得）、**key**（個名，例如 `raw/payments/2026/12/11/part-0001.parquet`）。佢唔係硬碟：冇真正嘅資料夾（預設係 flat namespace，`/` 只係個名嘅一部分），亦都**唔可以改一個 object 嘅中間幾個 byte**，只可以成個換過或者刪除。\n\n換返嚟嘅係：唔使預先買 capacity、幾乎唔會唔見嘢、而且好平。Cloud Storage 同 Amazon S3 都係設計成每年 99.999999999%（11 個 9）嘅耐用性 [!fact]，做法係將 data 切碎加冗餘（erasure coding）分散去多部機同多個 zone。Standard 級大約 US$0.020 每 GiB 每月 [!fact]，即係 1 TB 一個月約 US$20。',
          en: 'Three things are the whole model: a **bucket** (a named container), an **object** (the bytes of one file, from kilobytes to terabytes) and a **key** (its name, e.g. `raw/payments/2026/12/11/part-0001.parquet`). It is not a disk: there are no real folders (the default is a flat namespace; `/` is just part of the name), and you **cannot change a few bytes in the middle of an object**. You replace the whole object or delete it.\n\nWhat you get in return: no capacity to pre-buy, data that almost never gets lost, and a very low price. Cloud Storage and Amazon S3 are both designed for 99.999999999% (eleven nines) annual durability [!fact], achieved by splitting data into redundant pieces (erasure coding) across many devices and zones. Standard class costs about US$0.020 per GiB-month [!fact], roughly US$20 per TB per month.',
        },
        analogy: {
          zh: '好似迷你倉加代客泊車：你交一個箱，攞返一張飛（key）；你唔知亦都唔使知個箱放喺邊層邊格，憑飛就攞得返。**比喻失效嘅地方**：迷你倉你可以打開個箱換一件嘢；object storage 唔得，要成箱換過。就係呢個「唔改得」嘅限制，逼出咗後面 Iceberg 成套設計。',
          en: 'Think of self-storage with a valet: you hand over a box and get a ticket (the key); you neither know nor care which shelf it sits on. **Where the analogy breaks**: in a storage unit you can open the box and swap one item; in object storage you cannot. You replace the whole box. That immutability is exactly what forces the Iceberg design later in this chapter.',
        },
        bridge: {
          zh: '你個 app 入面 user 上載嘅頭像、PDF 月結單、LLM app 嘅文件庫，多數已經放喺 S3 類嘅 bucket。分析世界做嘅事一模一樣，只係放入去嘅唔係頭像，而係幾百萬個 [[parquet|Parquet]] file。你熟悉嘅 `PUT`／`GET`／presigned URL／rate limit，喺呢度全部適用。',
          en: 'The avatars users upload to your app, PDF statements, the document store behind an LLM app: these already sit in S3-style buckets. The analytics world does exactly the same thing, except that what goes in is millions of [[parquet|Parquet]] files. The `PUT` / `GET` / presigned-URL / rate-limit world you know applies unchanged.',
        },
        flow: {
          title: { zh: '一個 object 嘅一生', en: 'The life of one object' },
          cols: [
            { label: { zh: '寫入方', en: 'Writer' }, nodes: [{ id: 'w', label: { zh: 'Pipeline／engine', en: 'Pipeline / engine' }, sub: 'HTTP PUT', kind: 'ingest' }] },
            { label: 'Bucket', nodes: [
              { id: 'o', label: 'part-0001.parquet', sub: { zh: '一個不可變 object', en: 'one immutable object' }, kind: 'store', note: { zh: '寫入係「全有或全無」：一係成個 object 出現，一係冇。讀嘅人永遠唔會見到寫到一半嘅 file。', en: 'A write is all-or-nothing: the whole object appears or nothing does. Readers never see a half-written file.' } },
              { id: 'c', label: { zh: '切碎 + 冗餘', en: 'Erasure coded' }, sub: { zh: '跨機、跨 zone', en: 'across devices / zones' }, kind: 'store', note: { zh: 'Platform 將 data 切成多份再加校驗份，分散 storage，定期用 checksum 驗證同自動修復。呢個就係 11 個 9 嘅來源。', en: 'The platform splits data into pieces plus parity, spreads them out, and continually verifies checksums and repairs. That is where eleven nines comes from.' } },
            ] },
            { label: { zh: '讀取方', en: 'Readers' }, nodes: [
              { id: 'r1', label: { zh: 'SQL engine', en: 'SQL engine' }, sub: { zh: 'range GET 讀幾欄', en: 'range GET of a few columns' }, kind: 'analytics', note: { zh: 'HTTP range request 可以只讀一個 Parquet file 入面需要嗰幾欄嘅 byte 範圍，所以「columnar + object storage」先會快。', en: 'HTTP range requests fetch only the byte ranges of the needed columns inside a Parquet file, which is why “columnar + object storage” can be fast.' } },
              { id: 'r2', label: 'Spark / ML', kind: 'transform' },
            ] },
          ],
          edges: [{ from: 'w', to: 'o', animated: true }, { from: 'o', to: 'c' }, { from: 'o', to: 'r1', animated: true }, { from: 'o', to: 'r2', animated: true }],
        },
        example: {
          zh: '港匯支付（虛構）[!illus] 每日有 3,000 萬筆 transaction 紀錄，compression 後約 15 GB。全部以 Parquet 寫入 bucket，三年累積約 16 TB，Standard 級每月 storage 費大約 US$300。同一批 data 放喺傳統 MPP 一體機，單係硬件 capacity 已經係一張六位數美元嘅 procurement 單。',
          en: 'HarbourPay (fictional) [!illus] produces 30 million transaction records a day, about 15 GB compressed. Written as Parquet into a bucket, three years add up to roughly 16 TB, about US$300 a month at Standard class. The same data on a classic MPP appliance would start with a six-figure hardware order just for capacity.',
        },
        why: {
          zh: '因為「乜都留低」突然變得負擔得起。以前 storage 貴，所以入倉之前要揀；而家平到可以先全部留低，之後先決定點用。Lake、lakehouse、ELT、用歷史 data training model，全部都係建基於呢個價錢。',
          en: 'Because “keep everything” suddenly became affordable. When storage was expensive you had to choose before loading; now you can keep it all and decide later. Lakes, lakehouses, ELT and training models on history all rest on this price point.',
        },
        relates: [
          { label: 'Data lake', note: { zh: '一個 lake 本質上就係 object storage 加命名規則。', en: 'A lake is essentially object storage plus naming conventions.' } },
          { label: 'Open table format', note: { zh: '因為 object 唔改得，要靠 metadata 層先做到 UPDATE／DELETE 同 transaction。', en: 'Because objects cannot be modified, a metadata layer is needed for UPDATE / DELETE and transactions.' } },
          { label: { zh: 'Module 2', en: 'Module 2' }, note: { zh: '喺 Google Cloud 呢樣嘢叫 Cloud Storage（GCS）。', en: 'On Google Cloud you will meet this as Cloud Storage (GCS).' }, href: '/gcp/products/analytics/' },
        ],
        misconceptions: [
          { wrong: { zh: '「Object storage 即係雲端硬碟／file 系統。」', en: '“Object storage is a cloud disk / file system.”' }, right: { zh: '唔係。冇得原地修改、冇得 append（一般情況）、「列出一個資料夾」係一次慢嘅 API scan，rename 一個「資料夾」等於逐個 object replication。將佢當 file 系統用嘅系統（例如早期 Hadoop on S3）就係咁撞板。', en: 'No. There is no in-place edit, generally no append, “listing a folder” is a slow API scan, and renaming a “folder” means copying every object. Systems that treated it as a file system (early Hadoop on S3) hit exactly these walls.' } },
          { wrong: { zh: '「11 個 9 即係永遠唔會停機。」', en: '“Eleven nines means it never goes down.”' }, right: { zh: '耐用性（durability，data 唔會唔見）同 availability （availability，呢一刻讀唔讀到）係兩個數。S3 Standard 設計 availability 係 99.99% [!fact]；而且 11 個 9 保護唔到你自己誤刪或者寫錯，嗰啲要靠 versioning 同 permission。', en: 'Durability (data is not lost) and availability (you can read it right now) are different numbers. S3 Standard is designed for 99.99% availability [!fact]; and eleven nines does nothing against your own accidental delete or bad write. That needs versioning and access control.' } },
          { wrong: { zh: '「storage 平，所以成個方案平。」', en: '“Storage is cheap, so the solution is cheap.”' }, right: { zh: 'Bill 仲有 API 操作費（每百萬次計）、較冷 storage 級別嘅提取費，同埋將 data 搬出雲嘅 egress 費。細 file 太多嘅 lake，操作費可以高過 storage 費。', en: 'The bill also has per-operation charges (per million requests), retrieval fees on colder classes and egress when data leaves the cloud. A lake with too many small files can pay more in operations than in storage.' } },
        ],
        levels: {
          l100: { zh: '一個平、幾乎唔會唔見嘢、冇上限嘅雲端 file 倉。所有現代 data platform 嘅地基。', en: 'A cheap, practically loss-proof, bottomless cloud file store. The foundation of every modern data platform.' },
          l200: { zh: 'Bucket／object／key，HTTP API，預設 flat namespace，object 不可變。按 GiB-月、操作次數同 egress 收費；有多個 storage 級別（越冷越平，但有最短存放期同提取費）。同一份 data 可以俾多個 engine 同時讀，呢點令「storage 同 compute 分開」成為可能。', en: 'Bucket / object / key over an HTTP API, flat namespace by default, immutable objects. Billed per GiB-month, per operation and for egress, with storage classes (colder is cheaper but adds minimum duration and retrieval fees). The same data can be read by many engines at once, which is what makes separating storage and compute possible.' },
          l300: { zh: '失效模式：(1) **細 file 問題**：每個 file 都要一次 GET 加 metadata，幾百萬個 KB 級 file 會拖垮 query 同 bill；(2) **列表慢**：靠 list prefix 嚟搵 partition 喺大表上要幾分鐘，Iceberg 用 manifest 取代列表；(3) **冇跨 object transaction**：一次寫 100 個 file 中途失敗，讀嘅人會見到一半，table format 用「最後原子切換一個指針」解決；(4) **latency**：每次 request 係幾十毫秒級，唔適合做逐行嘅 transaction 讀寫。部分服務而家有 hierarchical namespace 同高效能 zonal bucket 等選項 [!fact]，但預設 model 仍然係上面講嗰個。', en: 'Failure modes: (1) the **small-file problem**: every file costs a GET plus metadata, so millions of kilobyte files wreck both queries and the bill; (2) **slow listing**: discovering partitions by listing prefixes takes minutes on large tables, and Iceberg replaces listing with manifests; (3) **no multi-object transactions**: a job that fails after writing 50 of 100 files leaves readers seeing half, which table formats fix by atomically swapping one pointer at the end; (4) **latency**: each request is tens of milliseconds, wrong for row-at-a-time transactional access. Some services now offer hierarchical namespaces and high-performance zonal buckets [!fact], but the default model is still the one above.' },
        },
        money: {
          google: { zh: '直接收入係 GiB-月、操作同 egress，unit price 好低。真正嘅價值係**data 引力**：data 放咗喺邊個雲嘅 bucket，之後嘅 query、training、inference 多數都喺嗰個雲發生。', en: 'Direct revenue is GiB-months, operations and egress at low unit prices. The real value is **data gravity**: whichever cloud holds the bucket tends to get the queries, training and inference that follow.' },
          partner: { zh: 'Landing zone 設計、bucket 佈局同生命週期 policy、由 on-prem Hadoop／NAS 搬遷。unit price 唔高，但係每個 data 項目嘅第一張 SOW，佢決定之後邊個有份做上層。 [!conv]', en: 'Landing-zone design, bucket layout and lifecycle policy, migration off on-prem Hadoop or NAS. Modest fees, but it is the first SOW of every data programme and decides who is in the room for the layers above. [!conv]' },
        },
        say: 'Object storage is the cheap, durable substrate everything else sits on. The catch is that objects are immutable, so anything that looks like a table with updates is really a metadata layer on top of files.',
        check: {
          q: { zh: '一個客人話：「我哋將 lake 入面每筆 transaction 寫成一個獨立 JSON file，方便之後更新。」最大嘅問題係乜？', en: 'A customer says: “We write each transaction to the lake as its own JSON file so it is easy to update later.” What is the biggest problem?' },
          options: [
            { zh: 'JSON 唔受 object storage 支援', en: 'Object storage does not support JSON' },
            { zh: '幾億個細 file 會令每次 query 同列表都極慢，操作費亦會爆升；應該批量寫成大嘅 columnar file，更新交俾 table format 處理', en: 'Hundreds of millions of tiny files make every query and listing extremely slow and inflate operation charges; write large columnar files in batches and let a table format handle updates' },
            { zh: '耐用性會由 11 個 9 跌到 9 個 9', en: 'Durability drops from eleven nines to nine' },
            { zh: 'Bucket 有 file 數量上限', en: 'Buckets have a cap on the number of files' },
          ],
          answer: 1,
          explain: { zh: '呢個係經典嘅 small-file problem。Object storage 嘅成本同速度係按「request 次數」計，唔係淨係按 byte。耐用性同 file 大細無關，bucket 亦冇實際數量上限。', en: 'This is the classic small-file problem. Object storage cost and speed scale with the number of requests, not only bytes. Durability is unrelated to file size and buckets have no practical object-count cap.' },
        },
      },
    },

    { t: 'h', id: 'three-architectures', text: { zh: '二、三代 architecture：Warehouse、Lake、Lakehouse', en: '2 · Three generations: warehouse, lake, lakehouse' } },
    {
      t: 'concept',
      c: {
        id: 'data-warehouse',
        title: { zh: 'Data warehouse', en: 'Data warehouse' },
        en: 'Data warehouse',
        oneLine: { zh: '一個專為分析而設嘅 database：將各個系統嘅 structured data 整理好、對齊好，等成間公司用 SQL 查同一個版本嘅事實。', en: 'A database built for analysis: structured data from many systems, cleaned and reconciled, so the whole company queries one version of the truth in SQL.' },
        plain: {
          zh: 'Data 入倉之前要先定義好表同 column （**schema-on-write**：寫入嗰刻就要符合 schema，唔符合就拒收）。倉自己管理 storage format、index、統計資料同 permission，所以 query 快、結果可信、governance 清楚。\n\n代價亦都好清楚：只收表格 data；改 schema 或者加新 data source 要排期做 pipeline；而且 storage format 係 engine 私有嘅，其他工具要經佢嘅 SQL 介面先攞到 data。',
          en: 'Tables and columns must be defined before data goes in (**schema-on-write**: data must fit the schema at write time or it is rejected). The warehouse owns the storage format, indexes, statistics and permissions, so queries are fast, results are trusted and governance is clear.\n\nThe price is equally clear: it takes tabular data only; a schema change or a new source means queued pipeline work; and the storage format is private to the engine, so other tools must go through its SQL interface to reach the data.',
        },
        analogy: {
          zh: '一間管理嚴格嘅圖書館：每本書入館前要編目、貼標籤、上架到指定位置。搵書極快，館藏可信；但未編目嘅嘢（手稿、錄音帶）唔收，編目員係 bottleneck。**比喻失效嘅地方**：圖書館嘅書係原件；倉入面嘅 data 係由源頭系統抄過嚟再加工嘅 replica，所以永遠有「幾耐之前嘅版本」呢個問題。',
          en: 'A strictly run library: every book is catalogued, labelled and shelved in an assigned place before it enters. Finding a book is fast and the collection is trusted; but uncatalogued material (manuscripts, tapes) is refused and the cataloguers are the bottleneck. **Where it breaks**: library books are originals; warehouse data is a processed copy of source systems, so there is always a “how stale is it?” question.',
        },
        bridge: {
          zh: '你一定試過喺 production Postgres 上面行一條重嘅 report SQL，搞到 app 變慢。Warehouse 就係將呢類 query 搬去另一部專門機器：data 係抄過去嘅，用 columnar storage，俾幾十個 analyst 同時掃幾億行都唔會影響 transaction 系統。',
          en: 'You have surely run a heavy reporting query on production Postgres and watched the app slow down. A warehouse is where those queries move to: the data is copied over, stored column-wise, and dozens of analysts can scan hundreds of millions of rows without touching the transactional system.',
        },
        flow: {
          cols: [
            { label: { zh: 'Data source', en: 'Sources' }, nodes: [{ id: 's1', label: { zh: '核心系統', en: 'Core systems' }, kind: 'source' }, { id: 's2', label: 'CRM / ERP', kind: 'source' }] },
            { label: { zh: '入倉前整理', en: 'Shape first' }, nodes: [{ id: 'etl', label: 'ETL', sub: { zh: '清洗、對齊、aggregation', en: 'clean, conform' }, kind: 'transform', note: { zh: '傳統做法：喺倉外面將 data 整理成倉嘅 schema 先至載入。下一章會講點解雲倉將次序倒轉。', en: 'The classic pattern: shape data to the warehouse schema outside it, then load. The next chapter explains why cloud warehouses reversed the order.' } }] },
            { label: { zh: 'Data warehouse', en: 'Warehouse' }, nodes: [{ id: 'dw', label: { zh: '有 schema 嘅表', en: 'Modelled tables' }, sub: 'schema-on-write', kind: 'store', note: { zh: 'Storage format、index、統計、permission 全部由倉 engine 自己管理。好處係快同可信；壞處係其他 engine 讀唔到底層 file。', en: 'Storage format, indexes, statistics and permissions are all owned by the warehouse engine. Fast and trusted; but no other engine can read the underlying files.' } }] },
            { label: { zh: '使用', en: 'Use' }, nodes: [{ id: 'bi', label: { zh: 'BI report', en: 'BI reports' }, kind: 'analytics' }, { id: 'fin', label: { zh: '財務／監管報告', en: 'Finance / regulatory' }, kind: 'app' }] },
          ],
          edges: [{ from: 's1', to: 'etl', animated: true }, { from: 's2', to: 'etl', animated: true }, { from: 'etl', to: 'dw', animated: true }, { from: 'dw', to: 'bi' }, { from: 'dw', to: 'fin' }],
        },
        example: {
          zh: '一間零售銀行每朝 8 點要有前一日嘅存款、貸款、收費收入 report，監管報告要同總帳對得上。呢類「結構固定、要準、好多人睇」嘅需求，warehouse 係最啱嘅工具。 [!illus]',
          en: 'A retail bank needs yesterday’s deposits, loans and fee income by 8 a.m., and regulatory reports must reconcile to the general ledger. For needs that are “fixed structure, must be right, many readers”, a warehouse is the best-fitting tool. [!illus]',
        },
        why: {
          zh: '因為每個部門自己由自己系統拉數，就會有五個版本嘅「收入」。Warehouse 嘅真正產品唔係速度，而係**一致嘅定義同可信嘅數字**。',
          en: 'Because when each department pulls from its own system you get five versions of “revenue”. The real product of a warehouse is not speed but **consistent definitions and trusted numbers**.',
        },
        relates: [
          { label: 'Data lake', note: { zh: 'Lake 係對 warehouse「太貴、太死板、只收表格」嘅反應。', en: 'The lake was a reaction to warehouses being expensive, rigid and tabular-only.' } },
          { label: 'ETL / ELT', note: { zh: 'Data 點樣入倉，下一章講。', en: 'How data gets in; covered in the next chapter.' }, href: '/gcp/foundations/pipelines/' },
          { label: { zh: 'Module 2', en: 'Module 2' }, note: { zh: 'Google Cloud 嘅 warehouse 叫 BigQuery；competitor 係 Snowflake、Redshift、Databricks SQL、Fabric Warehouse。', en: 'Google Cloud’s warehouse is BigQuery; rivals are Snowflake, Redshift, Databricks SQL and Fabric Warehouse.' }, href: '/gcp/products/analytics/' },
        ],
        misconceptions: [
          { wrong: { zh: '「Warehouse 係舊技術，已經俾 lakehouse 取代。」', en: '“The warehouse is legacy, replaced by the lakehouse.”' }, right: { zh: 'Warehouse 呢個**用途**（受 governance 嘅 SQL 分析）冇消失，改變嘅係實現方式。今日嘅雲倉本身已經係 storage 同 compute 分開，亦都讀得 open format；「warehouse 對 lakehouse」越嚟越係定位同 pricing 之爭，多過係技術鴻溝。 [!assume]', en: 'The warehouse **use case** (governed SQL analytics) has not gone anywhere; the implementation changed. Today’s cloud warehouses already separate storage from compute and read open formats; “warehouse vs lakehouse” is increasingly a positioning and pricing contest rather than a technical gulf. [!assume]' } },
          { wrong: { zh: '「Warehouse 就係一個好大嘅 Postgres。」', en: '“A warehouse is just a very big Postgres.”' }, right: { zh: '設計目標相反：Postgres 優化「每秒幾千次、每次掂幾行」；warehouse 優化「每次掃幾億行、只讀幾欄」。所以佢用 columnar storage、大規模平行處理，亦都唔適合做 app 嘅後端。', en: 'The design goals are opposite: Postgres optimises thousands of operations per second touching a few rows each; a warehouse optimises scans of hundreds of millions of rows reading a few columns. Hence columnar storage and massive parallelism, and why it makes a poor application backend.' } },
        ],
        levels: {
          l100: { zh: '成間公司做 report 同分析用嘅「單一事實來源」：data 整理好先入嚟，所以數字可信。', en: 'The company’s single source of truth for reporting and analysis: data is organised before it enters, so the numbers can be trusted.' },
          l200: { zh: 'Schema-on-write、columnar storage、SQL、強 governance （row／column 級 permission、audit）。強項：BI 並發、可預測效能、對數。弱項：unstructured data、ML workload （training 框架想直接讀 file，唔係經 SQL 逐行攞）、私有 format 帶嚟嘅轉移成本。', en: 'Schema-on-write, columnar storage, SQL, strong governance (row- and column-level access, audit). Strengths: BI concurrency, predictable performance, reconciliation. Weaknesses: unstructured data, ML workloads (training frameworks want to read files directly, not pull rows through SQL), and the switching cost of a private format.' },
          l300: { zh: '失效模式通常係組織上嘅：(1) 每個新 data source 都要經中央團隊建模，backlog 以月計，業務部門開始自己起「影子」data 集；(2) 傳統一體機（Teradata、Netezza、Greenplum 一類） storage 同 compute 綁死，加 capacity 要買機、要停機重新分佈 data；(3) 將所有原始 data 都塞入倉，按倉嘅 storage 價同 compute 價計，成本失控。雲倉解決咗 (2)，(1) 同 (3) 仍然係諗清楚 architecture 先解決到。', en: 'It usually fails organisationally: (1) every new source needs modelling by a central team, the backlog runs to months and business units build shadow datasets; (2) classic appliances (Teradata, Netezza, Greenplum class) tie storage to compute, so adding capacity means buying hardware and redistributing data with downtime; (3) dumping all raw data into the warehouse at warehouse storage and compute prices blows the budget. Cloud warehouses fixed (2); (1) and (3) still need architectural thought.' },
        },
        money: {
          google: { zh: '按 query compute （bytes scanned 或者 reservation compute capacity）同 storage 收費。Warehouse 通常係一個客人 data consumption 入面最大嘅一項。', en: 'Charges for query compute (bytes scanned or reserved capacity) and storage. The warehouse is usually the largest line in a customer’s data consumption.' },
          partner: { zh: '倉 migration （Teradata／Oracle／Netezza 搬上雲）係 SI data 業務最大、最長嘅項目類型：SQL transformation、data 驗證、report 重接。 [!conv]', en: 'Warehouse migration (Teradata / Oracle / Netezza to cloud) is the largest and longest project type in an SI data practice: SQL translation, data validation, report repointing. [!conv]' },
        },
        say: 'A warehouse sells trust: data is modelled before it lands, so finance and the regulator get the same number. Its weakness is everything that is not a clean table.',
        check: {
          q: { zh: '邊個需求最唔適合淨係用傳統 warehouse 解決？', en: 'Which need is the worst fit for a classic warehouse alone?' },
          options: [
            { zh: '每月監管報告，要同總帳對數', en: 'Monthly regulatory reports reconciled to the ledger' },
            { zh: '200 個 analyst 同時睇 sales dashboard', en: '200 analysts on sales dashboards at once' },
            { zh: '用五年嘅客服錄音同聊天紀錄 training 一個流失預測 model', en: 'Training a churn model on five years of call recordings and chat logs' },
            { zh: '按產品同地區計每日 gross margin', en: 'Daily gross margin by product and region' },
          ],
          answer: 2,
          explain: { zh: '錄音同聊天紀錄係 unstructured data，training 框架亦想直接讀 file。其餘三個都係 structured、要一致定義、高並發嘅 SQL 工作，正正係 warehouse 嘅強項。', en: 'Recordings and chat logs are unstructured, and training frameworks want direct file access. The other three are structured, definition-sensitive, high-concurrency SQL work, exactly what a warehouse is good at.' },
        },
      },
    },
    {
      t: 'concept',
      c: {
        id: 'data-lake',
        title: { zh: 'Data lake', en: 'Data lake' },
        en: 'Data lake',
        oneLine: { zh: '將所有原始 data （表格、JSON、日誌、圖片、文件）原封不動放入平價 object storage，用嘅時候先決定點樣解讀。', en: 'Put all raw data (tables, JSON, logs, images, documents) untouched into cheap object storage and decide how to interpret it only when you use it.' },
        plain: {
          zh: '核心諗法係 **schema-on-read**：寫入嗰陣乜都唔檢查，讀嘅時候先套一個結構上去。好處係 ingestion 快、乜類型都收、storage 平，而且 Spark 同 ML 框架可以直接讀 file。\n\n問題係「乜都唔檢查」嘅另一面：冇 transaction （兩個 job 同時寫會互相踩）、冇人保證 column 意思、冇人知邊個 file 係最新。幾年之後就變成 **data swamp（data 沼澤）**：data 全部都喺度，但冇人信、冇人搵到、冇人敢刪。',
          en: 'The core idea is **schema-on-read**: nothing is checked at write time; a structure is applied only when reading. The benefits are fast ingestion, any data type, cheap storage, and direct file access for Spark and ML frameworks.\n\nThe problem is the flip side of “nothing is checked”: no transactions (two jobs writing at once trample each other), nobody guarantees what a column means, nobody knows which file is current. After a few years you have a **data swamp**: all the data is there, but nobody trusts it, nobody can find anything and nobody dares delete.',
        },
        analogy: {
          zh: '屋企個雜物房：乜都可以即刻掉入去，唔使諗放邊，好方便。三年後你知道本護照「應該喺入面」，但要搵足一日。**比喻失效嘅地方**：雜物房滿咗你會被迫執；lake 幾乎無限大又平，所以冇任何自然力量逼你整理，swamp 係預設結局而唔係意外。',
          en: 'The junk room at home: anything can be thrown in instantly with no thought about where, which is wonderfully convenient. Three years later you know the passport “should be in there” and it takes a day to find. **Where it breaks**: a junk room fills up and forces a clear-out; a lake is practically bottomless and cheap, so nothing ever forces tidying. The swamp is the default outcome, not an accident.',
        },
        bridge: {
          zh: '好似一個冇 schema、冇 migration、冇 code review 嘅 MongoDB collection，或者一個人人都可以 push、冇 README 嘅 S3 bucket。起步飛快，半年後每個 consumer 都要自己寫防禦性 parsing。LLM app 嘅類比：將所有文件掉入 vector store 而唔記錄來源同版本，retrieval quality 一樣會慢慢爛。',
          en: 'Like a MongoDB collection with no schema, no migrations and no code review, or an S3 bucket anyone can push to with no README. Blazing start; six months on, every consumer writes its own defensive parsing. The LLM-app parallel: dump every document into a vector store without recording source and version, and retrieval quality rots the same way.',
        },
        flow: {
          cols: [
            { label: { zh: 'Data source', en: 'Sources' }, nodes: [{ id: 'a', label: { zh: 'Database 匯出', en: 'DB exports' }, kind: 'source' }, { id: 'b', label: { zh: 'App event', en: 'App events' }, kind: 'source' }, { id: 'c', label: { zh: '文件／錄音', en: 'Docs / audio' }, kind: 'source' }] },
            { label: { zh: 'Lake（bucket）', en: 'Lake (buckets)' }, nodes: [
              { id: 'raw', label: { zh: '原始區', en: 'Raw zone' }, sub: { zh: '原封不動', en: 'as delivered' }, kind: 'store' },
              { id: 'cur', label: { zh: '整理區', en: 'Curated zone' }, sub: 'Parquet', kind: 'store', note: { zh: '冇 table format 嘅年代，「表」只係一個資料夾慣例（Hive 式 `dt=2026-12-11/`）。更新 = 重寫成個 partition；兩個 writer 同時寫 = 損壞。', en: 'Before table formats, a “table” was only a folder convention (Hive-style `dt=2026-12-11/`). An update meant rewriting a whole partition; two concurrent writers meant corruption.' } },
            ] },
            { label: { zh: '讀取時先套 schema', en: 'Schema on read' }, nodes: [{ id: 'sp', label: 'Spark', kind: 'transform' }, { id: 'q', label: { zh: 'Query engine', en: 'Query engine' }, kind: 'analytics' }, { id: 'ml', label: { zh: 'ML training', en: 'ML training' }, kind: 'ai' }] },
          ],
          edges: [{ from: 'a', to: 'raw', animated: true }, { from: 'b', to: 'raw', animated: true }, { from: 'c', to: 'raw', animated: true }, { from: 'raw', to: 'cur' }, { from: 'cur', to: 'sp' }, { from: 'cur', to: 'q' }, { from: 'raw', to: 'ml' }],
          caption: { zh: '留意中間冇任何「表格層」同 catalog：呢個缺口就係 swamp 嘅成因，亦都係 lakehouse 補上嘅嘢。', en: 'Note that there is no table layer or catalog in the middle: that gap is what causes swamps and what the lakehouse fills.' },
        },
        example: {
          zh: '一間保險公司 2017 年起咗個 Hadoop lake，將 40 個系統嘅 data 每晚倒入去。到 2023 年有 9,000 個資料夾，data science 團隊八成時間用嚟搵同驗證 data，而監管報告仍然由舊 warehouse 出，因為冇人敢用 lake 嘅數字簽名。 [!illus]',
          en: 'An insurer built a Hadoop lake in 2017 and poured 40 systems into it nightly. By 2023 it had 9,000 folders, the data science team spent 80% of its time finding and validating data, and regulatory reports still came from the old warehouse because nobody would sign off on numbers from the lake. [!illus]',
        },
        why: {
          zh: '因為有三類需求 warehouse 做唔到或者太貴：長期保留全部原始 data、unstructured data、同埋 ML（要直接讀 file）。Lake 係第一個令「留低所有嘢」喺財務上可行嘅 architecture。',
          en: 'Because three needs were impossible or too expensive in a warehouse: retaining all raw data for years, unstructured data, and ML (which wants direct file access). The lake was the first architecture that made “keep everything” financially viable.',
        },
        relates: [
          { label: 'Object storage', note: { zh: 'Lake 嘅物理實體。', en: 'The physical substance of a lake.' } },
          { label: 'Data lakehouse', note: { zh: '喺 lake 上面加返 warehouse 嘅保證。', en: 'Adds warehouse guarantees back on top of the lake.' } },
          { label: { zh: 'Governance （Catalog／Lineage）', en: 'Governance (catalog / lineage)' }, note: { zh: 'Swamp 嘅解藥係 metadata，唔係更多 storage。', en: 'The cure for a swamp is metadata, not more storage.' }, href: '/gcp/foundations/governance/' },
        ],
        misconceptions: [
          { wrong: { zh: '「Schema-on-read 即係唔使理 schema。」', en: '“Schema-on-read means you do not need a schema.”' }, right: { zh: 'Schema 冇消失，只係由寫入方嘅責任變成每個讀取方嘅責任，而且每個人可以解讀得唔一樣。你係將成本推後同乘大，唔係取消。', en: 'The schema does not vanish; it moves from the writer’s responsibility to every reader’s, and each can interpret it differently. You defer and multiply the cost; you do not remove it.' } },
          { wrong: { zh: '「起咗 lake 就可以熄 warehouse。」', en: '“Once we have a lake we can switch off the warehouse.”' }, right: { zh: '實際上大多數企業兩樣都有：lake 做原始 storage 同 ML，warehouse 做 BI。兩套系統、兩份 data、兩套 permission，就係所謂 two-tier architecture 嘅痛，亦都係 lakehouse 想消除嘅嘢。', en: 'In practice most enterprises ended up with both: lake for raw storage and ML, warehouse for BI. Two systems, two copies, two permission models: the pain of the two-tier architecture, and what the lakehouse sets out to remove.' } },
        ],
        levels: {
          l100: { zh: '一個平價嘅「乜都放得」原始 data warehouse。靈活，但冇人管就會變成冇人信嘅沼澤。', en: 'A cheap store that takes any raw data. Flexible, but without discipline it becomes a swamp nobody trusts.' },
          l200: { zh: 'Object storage + 開放 file format （Parquet、ORC、Avro、JSON）+ 讀取時套 schema。強項：成本、靈活、ML。弱項：冇 ACID、冇細 granularity permission （permission 係按 file／資料夾而唔係按行按欄）、query 效能靠運氣、data quality 冇保證。', en: 'Object storage + open file formats (Parquet, ORC, Avro, JSON) + schema applied at read time. Strengths: cost, flexibility, ML. Weaknesses: no ACID, no fine-grained access (permissions are per file or folder, not per row or column), hit-and-miss query performance, no quality guarantee.' },
          l300: { zh: '具體機制上點解會爛：(1) Hive 式表靠「列出資料夾」搵 file，寫到一半嘅 job 會俾讀者見到；(2) 冇原子性，失敗嘅 job 留低孤兒 file，重跑就重複；(3) GDPR／PDPO 式嘅「刪除某個客嘅 data」要重寫成個 partition；(4) 改 schema（rename 一欄）可能令舊 file 靜靜雞讀錯欄；(5) 冇統計資料，engine 唔識跳過無關 file。Open table format 逐一針對呢五點。', en: 'Mechanically why it rots: (1) Hive-style tables find files by listing folders, so readers see half-written jobs; (2) no atomicity: failed jobs leave orphan files and re-runs duplicate; (3) GDPR/PDPO-style “delete this customer” means rewriting whole partitions; (4) a schema change (renaming a column) can make old files silently read the wrong column; (5) no statistics, so engines cannot skip irrelevant files. Open table formats target these five one by one.' },
        },
        money: {
          google: { zh: 'Storage 本身賺得少；賺錢喺讀 lake 嘅 compute （Spark、SQL、ML training）。', en: 'Little is earned on the storage itself; the money is in the compute that reads the lake (Spark, SQL, ML training).' },
          partner: { zh: '「Hadoop 退役」同「swamp 整治」（編目、partition、quality 規則、permission 重整）係好實在嘅服務收入，而且客人通常已經痛到肯俾錢。 [!conv]', en: '“Hadoop retirement” and “swamp remediation” (cataloguing, zoning, quality rules, permission redesign) are solid services revenue, and the customer is usually in enough pain to pay. [!conv]' },
        },
        say: 'A lake solved cost and flexibility by giving up guarantees. Without transactions, a catalog and ownership it turns into a swamp: everything is in there and nobody trusts any of it.',
        check: {
          q: { zh: '客人個 lake 有 9,000 個資料夾、冇人信。佢哋問係咪應該買多啲 storage 同更快嘅 query engine。你點答？', en: 'A customer’s lake has 9,000 folders that nobody trusts. They ask whether to buy more storage and a faster query engine. Your answer?' },
          options: [
            { zh: '係，效能係主要問題', en: 'Yes, performance is the main problem' },
            { zh: '唔係。問題係缺少 metadata 同保證：先做 catalog、擁有權、table format 同 quality 規則，engine 排最後', en: 'No. The problem is missing metadata and guarantees: start with a catalog, ownership, a table format and quality rules; the engine comes last' },
            { zh: '將所有嘢搬返入 warehouse', en: 'Move everything back into a warehouse' },
            { zh: '刪除三年以上嘅 data', en: 'Delete everything older than three years' },
          ],
          answer: 1,
          explain: { zh: 'Swamp 係 governance 同 metadata 問題。更快嘅 engine 只會令你更快攞到唔可信嘅答案；全部搬入 warehouse 又會撞返成本同 unstructured data 嘅牆。', en: 'A swamp is a governance and metadata problem. A faster engine only returns untrusted answers sooner; moving everything into a warehouse hits the cost and unstructured-data walls again.' },
        },
      },
    },
    {
      t: 'concept',
      c: {
        id: 'data-lakehouse',
        title: { zh: 'Lakehouse 一體', en: 'Data lakehouse' },
        en: 'Data lakehouse',
        oneLine: { zh: 'Data 照舊以 open format 放喺 object storage（lake 嘅成本同開放性），但上面加一層 table format 同 catalog，提供 warehouse 嘅 transaction、schema 同 governance。', en: 'Data stays in open formats on object storage (the lake’s cost and openness), with a table format and catalog on top that provide a warehouse’s transactions, schema and governance.' },
        plain: {
          zh: 'Lakehouse 唔係一個產品，係一種 architecture。佢嘅主張係：唔好再維持「lake 一份、warehouse 一份」兩套系統，改為**一份 data、多個 engine**：BI 用嘅 SQL engine、data engineering 用嘅 Spark、ML training，全部讀同一批 file，經同一個 catalog 攞 permission。\n\n令佢行得通嘅關鍵技術只有一樣：open table format（下一節）。呢個詞由 Databricks 團隊喺 2021 年一篇論文推廣開去 [!fact]，所以佢同時係一個技術概念同一個市場定位；而家每間 vendor （包括 Snowflake、Google、AWS、Microsoft）都話自己係 lakehouse。',
          en: 'A lakehouse is an architecture, not a product. Its claim: stop running two systems with “one copy in the lake, one in the warehouse” and move to **one copy of data, many engines**. The SQL engine for BI, Spark for data engineering and ML training all read the same files and get permissions from the same catalog.\n\nOnly one technology makes it work: the open table format (next section). The term was popularised by a 2021 paper from the Databricks team [!fact], so it is both a technical concept and a market position; today every vendor (Snowflake, Google, AWS and Microsoft included) says it is a lakehouse.',
        },
        analogy: {
          zh: '將雜物房改裝成有條碼系統嘅倉庫：貨仍然放喺同一個平價空間，但每件貨有入貨紀錄、有固定位置紀錄、出入要掃碼。**比喻失效嘅地方**：條碼系統唔會令倉務員行快啲。Lakehouse 俾你正確性同開放性，但喺高並發 BI 呢類工作上，原生 warehouse storage 通常仍然快啲或者易管啲。',
          en: 'Convert the junk room into a warehouse with a barcode system: goods stay in the same cheap space, but every item has a receiving record and a location record, and nothing moves without a scan. **Where it breaks**: barcodes do not make the pickers walk faster. A lakehouse gives you correctness and openness, but for work like high-concurrency BI, native warehouse storage is usually still faster or easier to run.',
        },
        bridge: {
          zh: '諗吓 Postgres：storage engine、transaction 管理、SQL 執行器係綁死喺一個 process 入面。Lakehouse 等於將佢拆件：file 放 S3 類 storage，transaction 紀錄變成一組 metadata file，SQL 執行器變成可以隨時換嘅服務。同你將 monolith 拆成 microservices 一樣：得到彈性同選擇，代價係要自己處理組件之間嘅 consistency。',
          en: 'Think of Postgres: storage engine, transaction manager and SQL executor are bound into one process. A lakehouse unbundles it: files go to S3-style storage, the transaction log becomes a set of metadata files, and the SQL executor becomes a replaceable service. Like breaking a monolith into microservices: you gain flexibility and choice and pay by owning the consistency between parts.',
        },
        flow: {
          cols: [
            { label: { zh: '一份 data', en: 'One copy' }, nodes: [{ id: 'f', label: { zh: 'Parquet file', en: 'Parquet files' }, sub: { zh: '客人自己嘅 bucket', en: 'customer’s own bucket' }, kind: 'store' }] },
            { label: { zh: '表格層', en: 'Table layer' }, nodes: [
              { id: 't', label: 'Iceberg / Delta', sub: { zh: 'ACID、版本、schema', en: 'ACID, versions, schema' }, kind: 'gov' },
              { id: 'c', label: 'Catalog', sub: { zh: 'Permission、表名', en: 'permissions, names' }, kind: 'gov', note: { zh: '所有 engine 都要問 catalog「呢 張 table 而家係邊個版本、我有冇權睇」。所以 catalog 之爭（Unity Catalog、Polaris／Horizon、Glue、Google 嘅 Lakehouse runtime catalog）先係 lakehouse 真正嘅商業戰場。', en: 'Every engine asks the catalog “which version is current and may I read it?”. That is why the catalog contest (Unity Catalog, Polaris / Horizon, Glue, Google’s Lakehouse runtime catalog) is the real commercial battleground.' } },
            ] },
            { label: { zh: '多個 engine', en: 'Many engines' }, nodes: [{ id: 'e1', label: { zh: 'SQL／BI engine', en: 'SQL / BI engine' }, kind: 'analytics' }, { id: 'e2', label: 'Spark / Flink', kind: 'transform' }, { id: 'e3', label: { zh: 'ML／AI', en: 'ML / AI' }, kind: 'ai' }] },
          ],
          edges: [{ from: 'f', to: 't' }, { from: 't', to: 'c', dashed: true }, { from: 't', to: 'e1' }, { from: 't', to: 'e2' }, { from: 't', to: 'e3' }],
        },
        example: {
          zh: '港匯支付 [!illus] 嘅風控團隊用 Spark training fraud model，財務用 SQL 出每日 reconciliation report。以前兩個團隊各自有一份 transaction data，成日對唔上。轉用 lakehouse 之後得返一份 Iceberg 表：Spark 同 SQL engine 讀同一批 file，fraud model 見到嘅 transaction 同財務 report 嘅 transaction 係同一個 snapshot。',
          en: 'At HarbourPay [!illus] the risk team trains fraud models in Spark while finance produces daily reconciliation in SQL. Each team used to hold its own copy of transactions and they rarely agreed. With a lakehouse there is one Iceberg table: Spark and the SQL engine read the same files, and the fraud model sees the same snapshot of transactions as the finance report.',
        },
        why: {
          zh: '三個理由，按客人實際講嘅次序：(1) **成本**：唔使兩份 data、兩套 pipeline；(2) **AI**：model training 同 agent 要直接掂到全部 data，包括 unstructured 嘅；(3) **議價能力**：data 喺自己 bucket、format 開放，換 engine 唔使搬 data。',
          en: 'Three reasons, in the order customers actually give them: (1) **cost**: no second copy and no second set of pipelines; (2) **AI**: model training and agents need direct access to all data, unstructured included; (3) **bargaining power**: data sits in your own bucket in an open format, so changing engines does not mean moving data.',
        },
        relates: [
          { label: 'Open table format', note: { zh: '令 lakehouse 成立嘅技術。', en: 'The technology that makes a lakehouse possible.' } },
          { label: { zh: 'Storage compute 分離', en: 'Storage–compute separation' }, note: { zh: 'Lakehouse 係佢嘅極致形態：連 storage format 都唔屬於任何 engine。', en: 'The lakehouse is its extreme form: even the storage format belongs to no engine.' } },
          { label: { zh: 'Module 2／3', en: 'Modules 2 / 3' }, note: { zh: 'Google 嘅版本叫 Lakehouse（前稱 BigLake），architecture 名係 borderless Lakehouse，BigQuery 係主力 engine。', en: 'Google’s version is Lakehouse (formerly BigLake); the architecture name is borderless Lakehouse, with BigQuery as the primary engine.' }, href: '/gcp/bigquery/lakehouse-ai/' },
        ],
        misconceptions: [
          { wrong: { zh: '「Lakehouse 係一個可以買嘅產品。」', en: '“A lakehouse is a product you buy.”' }, right: { zh: '係一種 architecture 模式。你買嘅係 storage、catalog、一個或多個 engine。面試如果有人問「Google 嘅 lakehouse 係乜」，答案係一組組件，唔係一個 SKU。', en: 'It is an architectural pattern. What you buy is storage, a catalog and one or more engines. If an interviewer asks “what is Google’s lakehouse?”, the answer is a set of components, not a SKU.' } },
          { wrong: { zh: '「Open format 即係零 lock-in。」', en: '“Open format means zero lock-in.”' }, right: { zh: 'File 係開放，但 catalog、permission model、優化服務（compaction）、SQL 方言、pipeline 代碼全部仍然係黐住某個 platform。Lock-in 由「data format」移咗去「catalog 同運作層」，細咗但冇消失。 [!assume]', en: 'The files are open, but the catalog, permission model, optimisation services (compaction), SQL dialect and pipeline code still stick to a platform. Lock-in has moved from the data format to the catalog and operations layer: smaller, not gone. [!assume]' } },
          { wrong: { zh: '「Lakehouse 一定平過 warehouse。」', en: '“A lakehouse is always cheaper than a warehouse.”' }, right: { zh: 'Storage 通常平啲，但你多咗要自己（或者俾錢請人）做嘅嘢：compaction、snapshot 過期、file 佈局調校。細團隊、純 SQL workload，全 managed warehouse 嘅總成本好多時更低。', en: 'Storage is usually cheaper, but you take on work you must do or pay for: compaction, snapshot expiry, file-layout tuning. For a small team with a pure-SQL workload, a fully managed warehouse often has the lower total cost.' } },
        ],
        levels: {
          l100: { zh: '一份 data，放喺你自己嘅平價 storage，同時服務 report 同 AI，而且唔綁死喺任何一間 vendor 嘅 engine。', en: 'One copy of data in your own cheap storage, serving both reporting and AI, without being tied to any one vendor’s engine.' },
          l200: { zh: '組件：object storage + 開放 file format （Parquet）+ open table format（Iceberg／Delta）+ catalog + 多個 engine。對比 two-tier：少一份 data、少一套 ETL、ML 同 BI 見到同一個版本。trade-off：運作責任多咗，效能要靠 file 佈局同 metadata 管理。', en: 'Components: object storage + an open file format (Parquet) + an open table format (Iceberg / Delta) + a catalog + several engines. Versus two-tier: one fewer copy, one fewer ETL estate, ML and BI see the same version. Trade-off: more operational responsibility, and performance depends on file layout and metadata hygiene.' },
          l300: { zh: '實戰問題：(1) **多 engine 寫入**：讀通常冇問題，兩個 engine 同時寫同一 張 table 就要睇雙方對 format 版本同 delete 語義嘅支援係咪一致；(2) **permission**：row／column 級 permission 由 catalog 定義，但由 engine 執行；一個唔尊重 policy 嘅 engine 直接讀 bucket 就可以繞過，所以要用 credential vending 或者鎖死 bucket access；(3) **streaming 寫入**：每分鐘 commit 一次會製造大量細 file 同 snapshot，一定要有 compaction 同 expiry；(4) **效能差距**：原生 warehouse storage 有 engine 專屬嘅 index、cache 同統計，open table 上未必有。', en: 'Practical issues: (1) **multi-engine writes**: reads are usually fine, but two engines writing the same table depends on both supporting the same format version and delete semantics; (2) **permissions**: row- and column-level policy is defined in the catalog but enforced by engines, and an engine that ignores policy can read the bucket directly, hence credential vending or locked-down bucket access; (3) **streaming writes**: a commit per minute creates floods of small files and snapshots, so compaction and expiry are mandatory; (4) **performance gap**: native warehouse storage has engine-specific indexes, caches and statistics that open tables may lack.' },
        },
        money: {
          google: { zh: 'Data 放喺客人 bucket，Google 賺 storage 加每個 engine 嘅 compute。策略上，開放令 Google 可以對一個已經用緊 Databricks／Snowflake 嘅客人講「唔使搬，BigQuery 直接讀你啲 Iceberg 表」，將 lock-in 由障礙變成入場券。 [!assume]', en: 'With data in the customer’s bucket, Google earns storage plus the compute of each engine. Strategically, openness lets Google tell a Databricks or Snowflake customer “do not migrate, BigQuery reads your Iceberg tables in place”, turning lock-in from a barrier into an entry ticket. [!assume]' },
          partner: { zh: 'Platform 設計（zone、catalog、permission）、將 Hadoop／兩層 architecture 整合、多 engine 互通測試。呢啲係 architecture 級嘅 consultant 工作，unit price 高過純搬遷。 [!conv]', en: 'Platform design (zones, catalog, permissions), consolidating Hadoop or two-tier estates, multi-engine interoperability testing. This is architecture-level advisory, priced above pure migration. [!conv]' },
        },
        say: 'A lakehouse is one copy of data in open formats on object storage, with a table format and a catalog supplying the guarantees a warehouse used to keep to itself, so BI, Spark and ML all work from the same tables.',
        check: {
          q: { zh: '一個客人話：「我哋轉咗 Iceberg，所以完全冇 lock-in。」最準確嘅回應係？', en: 'A customer says: “We moved to Iceberg, so we have no lock-in at all.” The most accurate response?' },
          options: [
            { zh: '啱，Iceberg 保證可以隨時換 vendor', en: 'Correct, Iceberg guarantees you can switch vendors at any time' },
            { zh: 'Data 層嘅 lock-in 的確細咗好多，但 catalog、permission policy、SQL 同 pipeline 代碼仍然要搬；要問清楚邊個控制 catalog', en: 'Data-layer lock-in is much smaller, but the catalog, access policies, SQL and pipeline code still have to move; ask who controls the catalog' },
            { zh: '錯，Iceberg 係 Databricks 嘅私有 format', en: 'Wrong, Iceberg is a proprietary Databricks format' },
            { zh: 'Lock-in 同 format 無關，只同 contract 有關', en: 'Lock-in has nothing to do with formats, only contracts' },
          ],
          answer: 1,
          explain: { zh: 'Iceberg 係 Apache open source 項目。佢移除咗最貴嘅一種 lock-in（搬 data），但控制點移咗去 catalog 同運作層。', en: 'Iceberg is an Apache open-source project. It removes the most expensive lock-in (moving data), but the control point shifts to the catalog and operations layer.' },
        },
      },
    },
    {
      t: 'matrix',
      m: {
        title: { zh: 'Warehouse、Lake、Lakehouse 對照', en: 'Warehouse vs lake vs lakehouse' },
        cols: [{ zh: '比較項', en: 'Dimension' }, 'Data warehouse', 'Data lake', 'Data lakehouse'],
        highlight: 2,
        rows: [
          { head: { zh: 'Data 類型', en: 'Data types' }, cells: [{ zh: 'Structured 表格（部分支援 JSON 類 semi-structured）', en: 'Structured tables (some semi-structured such as JSON)' }, { zh: '乜都得：表格、JSON、日誌、圖片、錄音、文件', en: 'Anything: tables, JSON, logs, images, audio, documents' }, { zh: '表格有完整保證；unstructured file 可以放埋同一個 storage，用 catalog 管理', en: 'Tables get full guarantees; unstructured files share the same storage and are governed via the catalog' }] },
          { head: 'Schema', cells: [{ zh: '**Schema-on-write**：寫入時強制', en: '**Schema-on-write**: enforced at write time' }, { zh: '**Schema-on-read**：讀取時先解讀', en: '**Schema-on-read**: interpreted at read time' }, { zh: '表有強制 schema，而且可以演進；原始區仍然可以 schema-on-read', en: 'Tables have an enforced, evolvable schema; the raw zone can still be schema-on-read' }] },
          { head: { zh: 'Transaction 保證', en: 'Transactions' }, cells: ['ACID', { zh: '冇（file 層面）', en: 'None (file level only)' }, { zh: 'ACID（靠 table format 嘅原子 commit）', en: 'ACID (via the table format’s atomic commit)' }] },
          { head: { zh: 'Governance', en: 'Governance' }, cells: [{ zh: '強：行／欄級 permission、audit，內建', en: 'Strong: row / column access and audit, built in' }, { zh: '弱：permission 按 file／資料夾', en: 'Weak: permissions per file or folder' }, { zh: '可以強，但要 catalog 同每個 engine 都執行同一套 policy', en: 'Can be strong, if the catalog and every engine enforce the same policy' }] },
          { head: { zh: '成本形態', en: 'Cost shape' }, cells: [{ zh: 'Storage unit price 較高；compute 效率高；運作最慳人手', en: 'Higher storage price; efficient compute; least operational effort' }, { zh: 'Storage 最平；compute 同人手成本隱藏喺每個使用者身上', en: 'Cheapest storage; compute and labour costs hide with every consumer' }, { zh: 'Storage 平；多咗表維護（compaction、expiry）嘅成本', en: 'Cheap storage; adds table-maintenance cost (compaction, expiry)' }] },
          { head: { zh: '主要使用者', en: 'Main users' }, cells: [{ zh: 'Analyst、財務、BI', en: 'Analysts, finance, BI' }, { zh: 'Data engineer、data scientist', en: 'Data engineers, data scientists' }, { zh: '兩批人用同一份 data，再加 AI agent', en: 'Both groups on the same data, plus AI agents' }] },
          { head: { zh: '開放性', en: 'Openness' }, cells: [{ zh: '傳統上係私有 format，要經 engine access', en: 'Traditionally a private format reached through the engine' }, { zh: '開放 file format', en: 'Open file formats' }, { zh: '開放 file format + 開放 table format；控制點喺 catalog', en: 'Open file and table formats; the control point is the catalog' }] },
          { head: { zh: '典型失敗', en: 'Failure mode' }, cells: [{ zh: '死板同 bottleneck：新需求排期以月計，影子 data 集四圍出現', en: 'Rigidity and bottleneck: months of backlog, shadow datasets appear' }, { zh: '**Data swamp**：冇人信、冇人搵到', en: '**Data swamp**: untrusted and unfindable' }, { zh: '運作複雜：細 file、snapshot 膨脹、多 engine permission 唔一致', en: 'Operational complexity: small files, snapshot bloat, inconsistent multi-engine permissions' }] },
        ],
        caption: { zh: '呢個係概念對照 [!conv]。現實嘅產品已經互相靠攏：雲倉讀得 open table，lakehouse platform 亦有自己嘅 SQL warehouse engine。', en: 'A conceptual comparison [!conv]. Real products have converged: cloud warehouses read open tables, and lakehouse platforms ship their own SQL warehouse engines.' },
      },
    },
    {
      t: 'tree',
      tree: {
        id: 'tree:storage-arch',
        title: { zh: 'Warehouse、lake 定 lakehouse：呢個客人需要邊樣？', en: 'Warehouse vs lake vs lakehouse: which does this customer need?' },
        intro: { zh: '呢個係 inference 練習，唔係官方選型方法 [!conv]。真實客人通常係混合答案；重點係你問問題嘅次序。', en: 'A reasoning exercise, not an official selection method [!conv]. Real customers usually land on a mix; the point is the order in which you ask.' },
        root: 'q1',
        nodes: {
          q1: { q: { zh: '主要 workload 係乜？', en: 'What is the dominant workload?' }, help: { zh: '問「而家最痛嘅用例」，唔好問「將來想做乜」。', en: 'Ask about the use case that hurts today, not the aspiration.' }, options: [
            { label: { zh: 'Structured data 嘅 SQL report 同 BI', en: 'SQL reporting and BI on structured data' }, next: 'q2' },
            { label: { zh: 'ML／AI、unstructured data、Spark 工程', en: 'ML / AI, unstructured data, Spark engineering' }, next: 'q3' },
            { label: { zh: '兩樣都重要', en: 'Both matter' }, next: 'q4' },
          ] },
          q2: { q: { zh: '有冇硬性要求 data 要以 open format 留喺自己 bucket，或者要俾第二個 engine 直接讀？', en: 'Is there a hard requirement to keep data in an open format in their own bucket, or to let a second engine read it directly?' }, options: [
            { label: { zh: '冇，主要係一個 SQL 團隊', en: 'No, essentially one SQL team' }, next: 'r_wh' },
            { label: { zh: '有（multi-cloud、監管、已經有 Spark／另一個 platform）', en: 'Yes (multi-cloud, regulation, existing Spark or another platform)' }, next: 'r_lh_sql' },
          ] },
          q3: { q: { zh: '呢啲 data 會唔會俾人更新／刪除，或者要俾 BI 同 audit 用？', en: 'Will this data be updated or deleted, or used by BI and audit?' }, options: [
            { label: { zh: '唔會，係只加唔改嘅原始 file （日誌、圖片、training 語料）', en: 'No, it is append-only raw files (logs, images, training corpora)' }, next: 'r_lake' },
            { label: { zh: '會（要刪個人資料、要對數、要 time travel）', en: 'Yes (personal-data deletion, reconciliation, time travel)' }, next: 'r_lh' },
          ] },
          q4: { q: { zh: '客人有冇工程團隊去運作表維護同多 engine permission？', en: 'Does the customer have engineers to run table maintenance and multi-engine permissions?' }, options: [
            { label: { zh: '有，或者肯買 managed 服務／請 SI', en: 'Yes, or will buy managed services or an SI' }, next: 'r_lh' },
            { label: { zh: '冇，團隊細而且以 SQL 為主', en: 'No, a small SQL-first team' }, next: 'r_wh_plus' },
          ] },
          r_wh: { result: { zh: '全 managed 雲端 warehouse', en: 'A fully managed cloud warehouse' }, why: { zh: '單一 SQL 團隊、structured data、冇 open format 要求：warehouse 嘅總成本最低，因為運作幾乎唔使人。唔好為咗潮流賣 lakehouse。', en: 'One SQL team, structured data, no open-format requirement: the warehouse has the lowest total cost because it needs almost no operations. Do not sell a lakehouse for fashion.' }, caveat: { zh: '留意出口：揀一個讀寫得 Iceberg 嘅 warehouse，等將來有需要時唔使大搬遷。', en: 'Keep an exit: pick a warehouse that can read and write Iceberg so a later change does not mean a big migration.' } },
          r_lh_sql: { result: { zh: 'Lakehouse，以 SQL engine 為主', en: 'A lakehouse with a SQL engine in front' }, why: { zh: 'Workload 係 SQL，但「data 要開放、要留喺自己手」係硬性條件。用 Iceberg 表放喺客人 bucket，SQL warehouse engine 直接查。', en: 'The workload is SQL, but “open and in our own hands” is non-negotiable. Keep Iceberg tables in the customer’s bucket and query them from a SQL warehouse engine.' }, caveat: { zh: '同原生 storage 比，可能要接受某啲功能或者效能上嘅差距；POC 要用真實並發量測。', en: 'Expect some feature or performance gap versus native storage; test with real concurrency in the POC.' } },
          r_lake: { result: { zh: 'Data lake（object storage + catalog）', en: 'A data lake (object storage + a catalog)' }, why: { zh: '只加唔改嘅原始 file 唔需要 ACID 表。平價 storage 加一個 catalog（記錄來源、擁有人、敏感度）就夠。', en: 'Append-only raw files do not need ACID tables. Cheap storage plus a catalog (source, owner, sensitivity) is enough.' }, caveat: { zh: '冇 catalog 同擁有權，就係 swamp 嘅開始。一旦有人要 join 或者更新，就升級做 lakehouse 表。', en: 'Without a catalog and ownership this is the start of a swamp. The moment someone needs joins or updates, promote the data to lakehouse tables.' } },
          r_lh: { result: 'Lakehouse', why: { zh: 'ML 同 BI 要見到同一份、可以更新、可以 audit 嘅 data：呢個正正係 lakehouse 嘅設計目標。', en: 'ML and BI need the same updatable, auditable data: exactly what the lakehouse was designed for.' }, caveat: { zh: '預算入面要有表維護（compaction、snapshot expiry）同 catalog governance，否則半年後效能同成本都會出事。', en: 'Budget for table maintenance (compaction, snapshot expiry) and catalog governance, or performance and cost will both bite within six months.' } },
          r_wh_plus: { result: { zh: 'Warehouse 為主，原始／unstructured data 放 object storage', en: 'Warehouse first, with raw and unstructured data in object storage' }, why: { zh: '團隊細嘅時候，運作簡單比 architecture 純粹重要。SQL 工作放 warehouse；ML 用嘅 file 放 bucket，用 external table 或者 Iceberg 表接返。', en: 'For a small team, operational simplicity beats architectural purity. SQL work lives in the warehouse; files for ML live in a bucket, joined back through external or Iceberg tables.' }, caveat: { zh: '呢個其實係一個「輕量 lakehouse」。要防止兩邊各自長出一份重複 data。', en: 'This is really a “light lakehouse”. Guard against each side growing its own duplicate copy.' } },
        },
      },
    },

    { t: 'h', id: 'table-formats', text: { zh: '三、Open table format 同 Apache Iceberg', en: '3 · Open table formats and Apache Iceberg' } },
    {
      t: 'p',
      body: {
        zh: '呢一節係成章最重要嘅部分，亦都係面試最容易被追問嘅位。問題好簡單：**object 唔改得，bucket 冇 transaction，咁點樣喺上面做到一張可以 UPDATE、可以回帶、多人同時寫都唔會亂嘅表？** 答案係：永遠唔改 file，只係加新 file，然後用一棵 metadata 樹記低「呢一刻，邊啲 file 先算係呢 張 table」。',
        en: 'This is the most important section of the chapter and the one interviewers probe. The question is simple: **objects cannot be modified and buckets have no transactions, so how do you build a table that supports UPDATE, rollback and concurrent writers?** The answer: never modify files, only add new ones, and keep a tree of metadata that records “at this moment, which files count as the table”.',
      },
    },
    {
      t: 'concept',
      c: {
        id: 'open-table-format',
        title: { zh: '開放表 format 與 Apache Iceberg', en: 'Open table formats & Apache Iceberg' },
        en: 'Open table format / Apache Iceberg',
        oneLine: { zh: '一份公開嘅規格，定義點樣用一組 metadata file，將 object storage 入面一堆不可變嘅 Parquet file 變成一張有 ACID、有版本歷史、可以演進嘅表，而且任何 engine 都讀寫得。', en: 'A public specification for using a set of metadata files to turn a pile of immutable Parquet files in object storage into a table with ACID, version history and evolution, readable and writable by any engine.' },
        plain: {
          zh: 'Iceberg 表由五層組成，由上至下 [!fact]：\n\n1. **Catalog 指針**：一個名（`db.payments`）→ 現行 metadata file 嘅位置。成個系統唯一會「被改」嘅嘢。\n2. **Metadata file**（`vN.metadata.json`）：schema、partition 規則、同埋所有 snapshot 嘅清單。\n3. **Manifest list**：每個 snapshot 一個，列出呢個版本包含邊啲 manifest。\n4. **Manifest file**：每個列出一批 data file，連埋每個 file 嘅行數同每欄嘅最細／最大值。\n5. **data file**：Parquet（亦支援 ORC、Avro），寫咗就永遠唔改。\n\n每次寫入（commit）都係：寫新 data file → 寫新 manifest → 寫新 manifest list → 寫新 metadata.json → **最後原子地將 catalog 指針由舊 metadata 切換去新 metadata**。切換成功之前，讀者見到嘅係舊版本；成功之後係新版本；冇中間狀態。呢個就係 ACID 嘅來源。',
          en: 'An Iceberg table has five layers, top to bottom [!fact]:\n\n1. **Catalog pointer**: a name (`db.payments`) → the location of the current metadata file. The only thing in the whole system that is ever “changed”.\n2. **Metadata file** (`vN.metadata.json`): schemas, partition rules, and the list of all snapshots.\n3. **Manifest list**: one per snapshot, listing the manifests that make up that version.\n4. **Manifest files**: each lists a batch of data files with row counts and per-column min/max values.\n5. **Data files**: Parquet (ORC and Avro also supported), never modified once written.\n\nEvery write (commit) goes: write new data files → write new manifests → write a new manifest list → write a new metadata.json → **finally, atomically swap the catalog pointer from the old metadata to the new**. Before the swap readers see the old version; after it, the new one; there is no in-between. That is where ACID comes from.',
        },
        analogy: {
          zh: '一本活頁帳簿：每一頁寫咗就封存，永遠唔塗改。要「改」一筆數，就加一頁新嘅，再出一份新 catalog，寫明「而家有效嘅係第 1、2、4 頁同新嘅第 5 頁」。舊 catalog 仲喺度，所以你隨時可以用舊 catalog 睇返上個月本簿係點。**比喻失效嘅地方**：帳簿嘅舊頁係法律上要保留；Iceberg 嘅舊 file 同舊 snapshot 係會被定期清走（expire）嘅，否則 storage 費同 metadata 會無限增長。',
          en: 'A loose-leaf ledger: each page is sealed once written and never altered. To “change” an entry you add a new page and issue a new table of contents saying “valid now: pages 1, 2, 4 and the new page 5”. Old tables of contents are kept, so you can read the book as it stood last month. **Where it breaks**: ledger pages must be kept by law; Iceberg’s old files and snapshots are routinely expired, otherwise storage and metadata grow without bound.',
        },
        bridge: {
          zh: '**佢好似 git**：data file = blob，manifest = tree，snapshot = commit，catalog 指針 = branch ref（`main` 指住邊個 commit）。commit 唔改舊嘢，只係加新 object 再移個 ref；time travel = `git checkout <commit>`；回滾 = 將 ref 指返舊 commit。\n\n**唔似 git 嘅地方（面試要識講）**：(1) 冇 three-way merge：兩個 writer 撞車，輸嗰個要基於新版本 retry，file 層面有衝突就失敗；(2) git 歷史永久保留，Iceberg 嘅 snapshot 通常幾日後就 expire，舊 file 會被物理刪除；(3) git 記錄內容差異，Iceberg 記錄「邊啲 file 屬於呢個版本」，改一行可能要重寫成個幾百 MB 嘅 file 或者加一個 delete file；(4) 每分鐘 commit 一次喺 git 冇問題，喺 Iceberg 會製造細 file 災難。',
          en: '**It is like git**: data file = blob, manifest = tree, snapshot = commit, catalog pointer = branch ref (which commit `main` points at). A commit changes nothing old; it adds objects and moves the ref. Time travel = `git checkout <commit>`; rollback = point the ref back.\n\n**Where it is not git (say this in the interview)**: (1) there is no three-way merge: when two writers collide the loser retries on top of the new version and fails if the same files conflict; (2) git keeps history forever, while Iceberg snapshots are typically expired after days and their files physically deleted; (3) git records content diffs, Iceberg records which files belong to a version, so changing one row may mean rewriting a file of hundreds of MB or adding a delete file; (4) a commit a minute is fine in git and a small-file disaster in Iceberg.',
        },
        widget: 'foundations/iceberg',
        example: {
          zh: '港匯支付 [!illus] 收到客人要求刪除個人資料。喺舊式 lake，要搵出所有含呢個客嘅 partition 再成個重寫，期間其他 job 可能讀到半成品。喺 Iceberg：一條 `DELETE FROM payments WHERE customer_id = …` 產生一個新 snapshot，讀者要麼見到刪除前、要麼見到刪除後。之後 expire 舊 snapshot，含有呢個客資料嘅舊 file 先至真正由 bucket 消失（呢一步對 compliance 好重要：未 expire 之前，data 其實仲喺度）。',
          en: 'HarbourPay [!illus] receives a request to erase a customer’s personal data. In an old-style lake you would find every partition containing the customer and rewrite each one while other jobs might read half-finished results. In Iceberg, one `DELETE FROM payments WHERE customer_id = …` produces a new snapshot; readers see either before or after. Expiring the old snapshots is what finally removes the files holding that customer’s data from the bucket (which matters for compliance: until expiry, the data is still physically there).',
        },
        why: {
          zh: '技術上：喺平價 storage 上得到 database 級嘅正確性。商業上，「**open**」先係重點：規格係公開嘅、由 Apache 基金會管理，所以 Spark、Flink、Trino、BigQuery、Snowflake、Databricks 全部都可以讀寫同一 張 table。對買家嚟講即係：data 留喺自己 bucket，engine 可以按 workload 揀，renewal 時有得傾價。',
          en: 'Technically: database-grade correctness on cheap storage. Commercially, “**open**” is the point: the specification is public and governed by the Apache foundation, so Spark, Flink, Trino, BigQuery, Snowflake and Databricks can all read and write the same table. For the buyer that means data stays in their own bucket, engines are chosen per workload, and there is leverage at renewal.',
        },
        relates: [
          { label: 'Delta Lake', note: { zh: 'Databricks 發起嘅姊妹 format：用一個 transaction 日誌資料夾（`_delta_log`）而唔係 manifest 樹，但目標一樣。Delta 嘅 UniForm 可以令 Iceberg 同 Hudi 嘅 client 讀到 Delta 表 [!fact]。', en: 'The sibling format started by Databricks: an ordered transaction-log folder (`_delta_log`) instead of a manifest tree, with the same goals. Delta’s UniForm lets Iceberg and Hudi clients read Delta tables [!fact].' } },
          { label: 'Apache Hudi', note: { zh: '另一個姊妹 format，設計重點係頻密 upsert 同 incremental 處理（incremental processing）[!fact]。', en: 'Another sibling format, designed around frequent upserts and incremental processing [!fact].' } },
          { label: 'Catalog', note: { zh: '指針放喺邊、邊個有權切換佢。Iceberg 定義咗一套 REST catalog API，令 engine 同 catalog 可以分開揀。', en: 'Where the pointer lives and who may swap it. Iceberg defines a REST catalog API so engines and catalogs can be chosen separately.' } },
          { label: { zh: 'Module 2／6', en: 'Modules 2 / 6' }, note: { zh: 'Google：Lakehouse 嘅 managed Iceberg tables 同 Lakehouse runtime catalog（前稱 BigLake metastore）。competitor：Unity Catalog（Databricks）、Horizon／Polaris（Snowflake）、S3 Tables（AWS）。', en: 'Google: managed Iceberg tables in Lakehouse and the Lakehouse runtime catalog (formerly BigLake metastore). Rivals: Unity Catalog (Databricks), Horizon / Polaris (Snowflake), S3 Tables (AWS).' }, href: '/gcp/competitive/landscape/' },
        ],
        misconceptions: [
          { wrong: { zh: '「Iceberg 係一種 file format，同 Parquet 競爭。」', en: '“Iceberg is a file format that competes with Parquet.”' }, right: { zh: '唔同層次。Parquet 係**file**format （一個 file 入面點樣擺放 columnar data）；Iceberg 係**表**format （邊啲 file 加埋先係一 張 table、而家係邊個版本）。Iceberg 表嘅 data 通常就係 Parquet file。', en: 'Different layers. Parquet is a **file** format (how columnar data is laid out inside one file); Iceberg is a **table** format (which files together make up a table, and which version is current). The data in an Iceberg table is usually Parquet files.' } },
          { wrong: { zh: '「Iceberg 係一個 database／query engine。」', en: '“Iceberg is a database / query engine.”' }, right: { zh: '佢冇 server、冇 process。佢係一份規格加一啲 library；要有 engine （Spark、BigQuery、Trino…）去執行 query，同埋一個 catalog 去放指針。', en: 'It has no server and no process. It is a specification plus libraries; you need an engine (Spark, BigQuery, Trino…) to run queries and a catalog to hold the pointer.' } },
          { wrong: { zh: '「刪除咗就即係 data 冇咗。」', en: '“Once deleted, the data is gone.”' }, right: { zh: 'DELETE 只係產生一個唔再包含嗰啲行嘅新 snapshot。舊 file 仲喺 bucket，time travel 仲睇得返，直到 snapshot expire 兼且孤兒 file 被清走。compliance 刪除一定要計埋呢一步。', en: 'A DELETE only creates a new snapshot that no longer includes those rows. The old files remain in the bucket and are visible through time travel until snapshots are expired and orphan files removed. Compliance erasure must include that step.' } },
        ],
        levels: {
          l100: { zh: '一個開放標準，令平價雲端 storage 入面嘅 file 可以好似 database 嘅表咁用，而且唔屬於任何一間 vendor。', en: 'An open standard that lets files in cheap cloud storage behave like database tables, and that no single vendor owns.' },
          l200: {
            zh: '- **Snapshot**：每次 commit 產生一個表嘅完整版本（一組 file 嘅清單），唔係 replication data。\n- **Time travel**：用 snapshot ID 或者時間點查舊版本；回滾 = 將現行指針指返舊 snapshot。\n- **Schema evolution**：每一欄有一個永久 ID，file 入面用 ID 而唔係用名對欄 [!fact]，所以加欄、刪欄、改名、調次序都只係改 metadata，唔使重寫 data。\n- **Hidden partitioning**：表記住「按 `ts` 嘅日」partition；query 只需要寫 `WHERE ts >= …`，engine 自己推算要讀邊啲 partition [!fact]。唔使好似 Hive 咁要 user 記住多寫一個 `dt=` 條件。\n- **ACID**：靠 catalog 指針嘅原子切換加樂觀並發控制（optimistic concurrency）。',
            en: '- **Snapshots**: each commit yields a complete version of the table (a list of files), not a copy of the data.\n- **Time travel**: query an older version by snapshot ID or timestamp; rollback = point “current” at an older snapshot.\n- **Schema evolution**: every column has a permanent ID and files are matched by ID, not by name [!fact], so add, drop, rename and reorder are metadata-only with no data rewrite.\n- **Hidden partitioning**: the table remembers “partition by day of `ts`”; a query just says `WHERE ts >= …` and the engine works out which partitions to read [!fact]. Unlike Hive, users need not remember an extra `dt=` predicate.\n- **ACID**: from the atomic swap of the catalog pointer plus optimistic concurrency control.',
          },
          l300: {
            zh: '- **Format 版本** [!fact]：v1 = 不可變 file 嘅分析表；v2 加入行級刪除（position／equality delete file）；v3 加入 deletion vector、variant 同地理類型、預設值、row lineage；v4 仲喺開發中。唔同 engine 支援到邊個版本唔一樣，多 engine 項目第一件事就係對呢 張 table。\n- **刪除／更新兩種做法**：*copy-on-write*（重寫受影響嘅 file；寫慢讀快）同 *merge-on-read*（寫一個 delete file，讀時先扣；寫快讀慢，要 compaction）。上面個 widget 兩種都試到。\n- **並發**：樂觀鎖。Writer 基於某個 snapshot 準備好一切，commit 時如果指針已經移咗，就要重新驗證同 retry。Spec 嘅目標係 serializable isolation，讀者唔使攞鎖 [!fact]。高頻寫同一 張 table 會不停 retry，所以要將寫入集中或者 partition 錯開。\n- **剪枝**：planner 讀 manifest list 嘅 partition 範圍 → manifest 嘅每欄 min/max → 先決定開邊啲 file，全程唔使 list bucket。\n- **必要嘅維護**：compaction（合併細 file）、expire snapshots、清孤兒 file、重寫 manifest。冇人做呢啲，表會越嚟越慢、越嚟越貴。managed 服務賣嘅就係呢樣嘢。\n- **Catalog 係單點**：原子切換要靠 catalog 提供 compare-and-swap。兩個 catalog 同時以為自己擁有同一 張 table，就會損壞。',
            en: '- **Format versions** [!fact]: v1 = analytic tables of immutable files; v2 adds row-level deletes (position / equality delete files); v3 adds deletion vectors, variant and geospatial types, default values and row lineage; v4 is still in development. Engines differ in which version they support, so the first task in any multi-engine project is to check that matrix.\n- **Two ways to delete / update**: *copy-on-write* (rewrite the affected files; slow writes, fast reads) and *merge-on-read* (write a delete file and subtract at read time; fast writes, slower reads, needs compaction). The widget above lets you try both.\n- **Concurrency**: optimistic. A writer prepares everything against a snapshot; if the pointer has moved at commit time it must re-validate and retry. The spec aims for serializable isolation and readers take no locks [!fact]. High-frequency writes to one table retry constantly, so funnel writes or separate them by partition.\n- **Pruning**: the planner reads partition ranges in the manifest list → per-column min/max in manifests → and only then decides which files to open, never listing the bucket.\n- **Mandatory maintenance**: compaction (merging small files), snapshot expiry, orphan-file cleanup, manifest rewrites. Skip them and the table gets steadily slower and dearer. This is what managed services sell.\n- **The catalog is the single point**: the atomic swap relies on the catalog offering compare-and-swap. Two catalogs that both believe they own a table will corrupt it.',
          },
        },
        money: {
          google: { zh: 'Format 本身唔收錢。收入嚟自：storage、讀寫表嘅 engine compute、同埋**表管理服務**（自動 compaction、expiry 等，Google 嘅 Lakehouse 按 DCU-hour 收費 [!fact]）。策略價值係「開放」令 Google 可以入到已經用緊其他 platform 嘅帳戶。', en: 'The format itself is free. Revenue comes from storage, engine compute reading and writing the tables, and **table-management services** (automatic compaction, expiry and so on; Google’s Lakehouse bills these per DCU-hour [!fact]). The strategic value is that openness gets Google into accounts already standardised on another platform.' },
          partner: { zh: 'Hive／Delta → Iceberg migration、catalog 整合同聯邦、多 engine 互通驗證、表維護嘅 managed service。「開放」令 architecture 選擇多咗，選擇多就需要 consultant。 [!conv]', en: 'Hive / Delta → Iceberg migrations, catalog consolidation and federation, multi-engine interoperability validation, managed table maintenance. Openness multiplies the architectural choices, and choice creates demand for advice. [!conv]' },
        },
        say: 'An Iceberg table is a tree of metadata over immutable Parquet files. A commit writes new files and atomically swaps one pointer in the catalog, which is how you get ACID, time travel and schema evolution on plain object storage, and because the spec is open, any engine can use the same table.',
        check: {
          q: { zh: '喺一張 500 TB 嘅 Iceberg 表將一欄由 `amt` 改名做 `amount`，要幾耐、幾多錢？', en: 'Renaming a column from `amt` to `amount` on a 500 TB Iceberg table costs how much time and money?' },
          options: [
            { zh: '要重寫 500 TB 嘅 Parquet file，以日計', en: 'All 500 TB of Parquet must be rewritten; days' },
            { zh: '幾乎 real-time 同免費：只係寫一個新 metadata file，因為 file 入面係用 column ID 對欄，唔係用名', en: 'Near-instant and near-free: only a new metadata file is written, because files match columns by field ID, not name' },
            { zh: '做唔到，Iceberg 嘅 schema 係固定嘅', en: 'Impossible; Iceberg schemas are fixed' },
            { zh: '要先 expire 晒所有 snapshot', en: 'All snapshots must be expired first' },
          ],
          answer: 1,
          explain: { zh: '呢個就係 schema evolution 用 field ID 嘅意義。喺 widget 撳「改 schema」，你會見到只有 metadata.json 多咗一個版本，data file 一個都冇郁。', en: 'This is the point of ID-based schema evolution. Press “Evolve schema” in the widget and you will see only a new metadata.json version; no data file moves.' },
        },
      },
    },
    {
      t: 'callout', kind: 'key', title: { zh: '點解「open」喺商業上咁重要', en: 'Why “open” matters commercially' },
      body: {
        zh: '- **對買家**：data 留喺自己 bucket，engine 按 workload 揀（BI 用一個、Spark 用一個、AI 用一個），renewal 時有真實嘅替代方案。\n- **對挑戰者**（包括 Google 對住一個 Databricks 或 Snowflake 客人）：唔使叫人搬 data，直接讀佢現有嘅表，先攞一個新 workload。\n- **對領先者**：守唔住 format，就守 catalog 同運作層。所以 2024 年之後嘅競爭焦點由「Delta 對 Iceberg」轉咗去「邊個嘅 catalog 做主」。 [!assume]\n- **對 SI**：多 engine architecture 一定要有人設計同驗證，「開放」直接增加服務需求。 [!conv]',
        en: '- **For the buyer**: data stays in their bucket, engines are picked per workload (one for BI, one for Spark, one for AI), and renewal talks have a credible alternative.\n- **For the challenger** (including Google facing a Databricks or Snowflake customer): no data migration to ask for; read the existing tables in place and win one new workload first.\n- **For the incumbent**: if the format cannot be defended, defend the catalog and operations layer. Hence the competitive focus after 2024 moved from “Delta vs Iceberg” to “whose catalog is in charge”. [!assume]\n- **For the SI**: multi-engine architectures need someone to design and validate them; openness directly increases services demand. [!conv]',
      },
    },

    { t: 'h', id: 'separation', text: { zh: '四、separation of storage and compute', en: '4 · Separation of storage and compute' } },
    {
      t: 'concept',
      c: {
        id: 'storage-compute-separation',
        title: { zh: 'Separation of storage and compute', en: 'Separation of storage and compute' },
        en: 'Separation of storage and compute',
        oneLine: { zh: 'Data 放喺一個共用嘅 storage 服務，compute 係另一組可以獨立加減、甚至熄晒嘅機器；兩樣分開計錢、分開擴容。', en: 'Data sits in a shared storage service while compute is a separate pool of machines that can be scaled, or switched off, independently; each is sized and billed on its own.' },
        plain: {
          zh: '傳統分析 database 係 **shared-nothing MPP**：一組 node，每部有自己嘅 CPU、memory 同硬碟，data 切開分佈喺各部機嘅本地硬碟上。佢快，因為 data 就喺 CPU 隔籬；但 storage 同 compute 係綁死嘅：data 多咗要加機（連埋你唔需要嘅 CPU 一齊買），query 多咗又要加機（連埋你唔需要嘅硬碟一齊買），而且加機要重新分佈 data，機器 24×7 開住。\n\n雲嘅做法係將 data 搬去 object storage（或者同類嘅共用 storage 層），compute 節點變成無狀態：要用先起、用完就熄、唔同團隊可以各自有一組 compute 讀同一份 data。',
          en: 'Classic analytical databases are **shared-nothing MPP**: a set of nodes, each with its own CPU, memory and disks, with data sliced across the nodes’ local disks. It is fast because data sits next to the CPU; but storage and compute are welded together. More data means more nodes (buying CPU you do not need), more queries means more nodes (buying disk you do not need), adding nodes means redistributing data, and everything runs 24×7.\n\nThe cloud approach moves data to object storage (or a similar shared storage layer) and makes compute nodes stateless: start them when needed, stop them after, and let different teams run their own compute against the same data.',
        },
        analogy: {
          zh: '綁埋 = 買一部車連司機，包月：你唔出街都照俾人工，想載多啲貨又要買多部車連多個司機。分開 = 貨放喺自己個倉（按面積計租），要送貨先叫車（按程計）。**比喻失效嘅地方**：叫車每次要等。分離之後 data 要經 network 先去到 CPU，冷啟動同首次讀取會慢過本地硬碟，所以所有分離式 engine 都要靠 cache 補返，而「縮到零」之後第一條 query 通常會慢。',
          en: 'Coupled = a car with a driver on a monthly retainer: you pay the wage even when you stay home, and carrying more cargo means another car and another driver. Separated = goods in your own storage unit (rent by area) and a van only when there is a delivery (pay per trip). **Where it breaks**: you wait for the van each time. After separation, data crosses a network to reach the CPU, so cold starts and first reads are slower than local disk; every separated engine leans on caching to compensate, and the first query after scaling to zero is usually slow.',
        },
        bridge: {
          zh: '就係你由「一部大 VM 行 app 連 Postgres」搬去「無狀態 container／serverless function + managed database + S3」嗰個轉變：狀態抽走之後，compute 可以 horizontal scaling 同縮到零，按 request 計錢。亦都同 LLM API 一樣：你唔養 GPU，按 token 俾錢；usage 細嘅時候平好多，usage 大同穩定嘅時候 provisioned throughput 先抵。分析 compute 嘅「按 bytes scanned 計」對「reservation capacity」係同一個 trade-off。',
          en: 'It is the move you made from “one big VM running the app and Postgres” to “stateless containers or serverless functions + a managed database + S3”: once state is pulled out, compute scales horizontally and down to zero and is billed per request. It also mirrors LLM APIs: you do not keep GPUs, you pay per token; much cheaper at low volume, while provisioned throughput wins at high steady volume. “Pay per scan” versus “reserved capacity” in analytics is the same trade-off.',
        },
        widget: 'foundations/storagecompute',
        example: {
          zh: '一間零售商 [!illus] 有 200 TB 歷史 data，但只有每朝 9 點到下午 3 點有 analyst 查數。喺綁埋嘅 architecture，為咗放得落 200 TB 要 20 部 node 全日開住，CPU 有九成時間閒置。分開之後：200 TB 按 object storage 價錢放，8 個 compute 單位每日開 6 個鐘。用上面個 widget 嘅預設值就係呢個情況；再將「每日鐘數」拉到 24，睇吓結論點樣反轉。',
          en: 'A retailer [!illus] holds 200 TB of history, but analysts query only from 9 a.m. to 3 p.m. In the coupled design, holding 200 TB takes 20 nodes running all day with the CPUs idle 90% of the time. Separated: 200 TB at object-storage prices and 8 compute units for 6 hours a day. That is the widget’s default; now drag “hours per day” to 24 and watch the conclusion flip.',
        },
        why: {
          zh: '因為 data 量同 query 量係兩條獨立嘅增長曲線：data 通常穩定噉每年多幾成，query 需求就係朝高晚低、月結爆升。綁埋就一定有一邊買多咗。分開之後仲有三樣附帶好處：唔同團隊嘅 workload 可以隔離（財務月結唔會拖慢市場部）、成本可以按團隊分帳、同埋 data 可以俾多過一種 engine 讀。',
          en: 'Because data volume and query demand are two independent growth curves: data grows steadily by tens of percent a year, while query demand peaks in the morning and at month-end. Coupled, one side is always over-bought. Separation adds three side benefits: workloads can be isolated per team (finance month-end does not slow marketing), costs can be charged back per team, and more than one kind of engine can read the data.',
        },
        relates: [
          { label: 'Object storage', note: { zh: '分離嘅前提：一個夠平、夠耐用、多方可以同時讀嘅共用 storage 層。', en: 'The precondition: a shared storage layer cheap, durable and concurrently readable enough.' } },
          { label: 'Data lakehouse', note: { zh: '將分離推到盡：storage 連 format 都係開放嘅，compute 可以係任何 vendor 嘅 engine。', en: 'Separation taken to the limit: even the storage format is open and compute can be any vendor’s engine.' } },
          { label: { zh: 'Module 3', en: 'Module 3' }, note: { zh: 'BigQuery 由第一日已經係呢個設計；佢嘅 compute 單位叫 slot，pricing 有「按 bytes scanned」同「reservation capacity」兩種。', en: 'BigQuery has had this design from day one; its compute unit is the slot, priced either per bytes scanned or as reserved capacity.' }, href: '/gcp/bigquery/performance-cost/' },
        ],
        misconceptions: [
          { wrong: { zh: '「分離一定平啲。」', en: '“Separated is always cheaper.”' }, right: { zh: '平係嚟自**閒置時間**。負載接近 24×7 而且穩定嘅話，彈性 compute 每個鐘嘅溢價會食晒個優勢，呢個時候要買 reservation／承諾 capacity。用 widget 將鐘數拉到 24 就見到。', en: 'The saving comes from **idle time**. If the load is near 24×7 and steady, the per-hour premium on elastic compute eats the advantage, and reserved or committed capacity is the answer. Drag hours to 24 in the widget to see it.' } },
          { wrong: { zh: '「按 usage 計 = 成本可控。」', en: '“Pay-per-use means cost is under control.”' }, right: { zh: '啱啱相反：以前 capacity 係硬上限，最差只係慢；而家一條寫得差嘅 query 或者一個忘記熄嘅 cluster 可以一晚燒幾千美元。分離將「capacity 規劃」變成「成本 governance」（預算、配額、分帳），呢樣嘢叫 FinOps。', en: 'The opposite: capacity used to be a hard ceiling and the worst case was slowness; now one bad query or a forgotten cluster can burn thousands of dollars overnight. Separation turns capacity planning into cost governance (budgets, quotas, chargeback), the discipline called FinOps.' } },
          { wrong: { zh: '「Shared-nothing 已經過時。」', en: '“Shared-nothing is obsolete.”' }, right: { zh: 'Data 貼住 CPU 仍然係最低 latency 嘅做法，所以需要穩定低 latency 嘅系統（好多 OLTP database、real-time analytics engine）仍然咁做，分離式 engine 亦用本地 SSD cache 模仿佢。', en: 'Keeping data next to the CPU is still the lowest-latency design, so systems that need consistently low latency (many OLTP databases, real-time analytics engines) still do it, and separated engines imitate it with local SSD caches.' } },
        ],
        levels: {
          l100: { zh: 'Storage 同 compute 分開買、分開計：data 平平地放，compute 要用先開，唔使為閒置嘅機器俾錢。', en: 'Buy and bill storage and compute separately: data rests cheaply, compute runs only when needed, and you stop paying for idle machines.' },
          l200: { zh: '機制：共用 storage + 無狀態 compute。帶嚟：獨立擴容、縮到零、workload 隔離、多 engine、按團隊分帳。代價：network I/O 取代本地 I/O（靠 cache、columnar format 同 predicate pushdown 補返）、冷啟動、同埋成本由固定變成可變，需要 governance。', en: 'Mechanism: shared storage + stateless compute. Gains: independent scaling, scale-to-zero, workload isolation, multiple engines, per-team chargeback. Costs: network I/O replaces local I/O (offset by caches, columnar formats and predicate pushdown), cold starts, and a bill that turns from fixed to variable and needs governing.' },
          l300: { zh: '(1) **Shuffle 仍然係 bottleneck**：join 同 group by 要喺 compute 節點之間搬 data，呢部分冇因為 storage 分離而消失；serverless engine 通常另有一層 shuffle 服務。(2) **Metadata 變成關鍵路徑**：要有一個服務知道邊啲 file 屬於邊 張 table、統計資料係乜，佢嘅效能同 availability 決定成個系統。(3) **多租戶 serverless** 再進一步：你連 cluster 都唔揀，只買「compute 單位 × 時間」或者「bytes scanned」，vendor 靠幾千個客人嘅錯峰嚟攤分閒置。(4) **trade-off 題**：按 bytes scanned 計啱探索性、唔定時嘅 query；reservation capacity 啱穩定 pipeline 同高並發 BI；多數企業兩樣都用。(5) **Egress**：storage 同 compute 喺唔同雲或者唔同 region，每次 query 都有 network 費同 latency，「分開」唔等於「可以放喺任何地方」。', en: '(1) **Shuffle is still the bottleneck**: joins and group-bys move data between compute nodes, which separation does not remove; serverless engines usually add a dedicated shuffle tier. (2) **Metadata becomes the critical path**: some service must know which files belong to which table and their statistics, and its speed and availability govern the whole system. (3) **Multi-tenant serverless** goes one step further: you do not even pick a cluster, you buy “compute units × time” or “bytes scanned”, and the vendor absorbs idle time by pooling thousands of customers’ off-peak hours. (4) **The trade-off**: per-scan pricing suits exploratory, irregular queries; reserved capacity suits steady pipelines and high-concurrency BI; most enterprises use both. (5) **Egress**: with storage and compute in different clouds or regions, every query pays network cost and latency, so “separate” does not mean “anywhere”.' },
        },
        money: {
          google: { zh: '收入由一次性賣 capacity 變成持續嘅 usage：storage 按 GiB-月，compute 按 bytes scanned 或者 reservation 單位。客人用得多，收入先多，所以雲 vendor 嘅 sales 同 partner 獎勵都係圍住「consumption 量」而唔係「簽約額」。', en: 'Revenue shifts from selling capacity once to continuous usage: storage per GiB-month, compute per bytes scanned or reserved unit. Revenue grows only when the customer uses more, which is why cloud sales and partner incentives revolve around consumption rather than bookings.' },
          partner: { zh: '兩頭都有生意：搬遷期幫客人由一體機搬上雲；之後做成本優化同 FinOps（partition、reservation capacity 規劃、query 調校）。留意張力：優化會減少客人嘅雲 consumption，短期同雲 vendor 嘅 consumption 目標相反，長期先係令客人肯放更多 workload 上嚟。 [!assume]', en: 'Business at both ends: migrating customers off appliances, then cost optimisation and FinOps (partitioning, reservation planning, query tuning). Note the tension: optimisation lowers the customer’s cloud consumption, which cuts against the cloud vendor’s consumption targets in the short run and earns more workloads in the long run. [!assume]' },
        },
        say: 'Separating storage from compute means data rests on cheap object storage and compute is rented only while queries run. The saving comes from idle time, so it is dramatic for bursty analytics and marginal for steady 24×7 load, where you commit to capacity instead.',
        check: {
          q: { zh: '一個客人嘅 fraud scoring pipeline 24×7 穩定運行，CPU 長期用到八成。佢哋聽講「serverless 按 usage 計平好多」。你點建議？', en: 'A customer’s fraud-scoring pipeline runs steadily 24×7 at 80% CPU. They have heard that “serverless pay-per-use is much cheaper”. Your advice?' },
          options: [
            { zh: '即刻全部轉按 usage 計', en: 'Move everything to pay-per-use immediately' },
            { zh: '呢個負載幾乎冇閒置，按 usage 計嘅溢價好可能令佢貴咗；應該用 reservation／承諾 capacity，將按 usage 計留俾唔定時嘅分析 query', en: 'This load has almost no idle time, so the pay-per-use premium probably makes it dearer; use reserved or committed capacity and keep pay-per-use for irregular analytical queries' },
            { zh: '搬返去 on-prem 一體機', en: 'Move back to an on-prem appliance' },
            { zh: 'Separation of storage and compute 對 streaming workload 無效', en: 'Separation does not work for streaming workloads' },
          ],
          answer: 1,
          explain: { zh: '分離嘅節省嚟自閒置時間。穩定滿載嘅 workload 應該買承諾 discount；彈性 pricing 係為波動同不可預測嘅負載而設。', en: 'The saving from separation is idle time. Steady, fully loaded workloads should buy commitment discounts; elastic pricing exists for bursty and unpredictable load.' },
        },
      },
    },

    { t: 'say', audience: { zh: '對 CTO', en: 'To a CTO' }, en: 'I would not frame it as warehouse versus lakehouse. The question is which workloads need open files in your own bucket and which just need fast governed SQL, and then whether one catalog can govern both.', zh: '我唔會將佢講成 warehouse 對 lakehouse。真正嘅問題係：邊啲 workload 需要放喺你自己 bucket 嘅開放 file，邊啲只需要快同受 governance 嘅 SQL，然後係一個 catalog 管唔管得晒兩邊。' },
    { t: 'say', audience: { zh: '對 CFO', en: 'To a CFO' }, en: 'On the old appliance you paid for peak capacity every hour of the year. In the cloud model, storage costs about twenty dollars a terabyte a month and compute is billed only while it works, so the conversation shifts from buying capacity to governing usage.', zh: '舊嘅一體機，你全年每個鐘都為高峰 capacity 俾錢。雲嘅模式，storage 大約每 TB 每月二十美元，compute 只喺做嘢嗰陣先計錢，所以話題由「買 capacity」變成「管 usage」。' },

    {
      t: 'quiz',
      id: 'quiz:foundations/storage',
      title: { zh: '章節測驗：storage architecture', en: 'Chapter quiz: storage architectures' },
      questions: [
        {
          q: { zh: '一間銀行嘅 CDO 話：「我哋個 Hadoop lake 有齊所有 data，但監管報告仍然由舊 warehouse 出。」最可能嘅根本原因係？', en: 'A bank’s CDO says: “Our Hadoop lake has all the data, yet regulatory reports still come from the old warehouse.” The most likely root cause?' },
          options: [
            { zh: 'Lake 嘅 storage capacity 唔夠', en: 'The lake lacks storage capacity' },
            { zh: 'Lake 冇 transaction 保證、冇強制 schema、冇清晰擁有權，所以冇人肯為佢嘅數字負責', en: 'The lake has no transactional guarantees, no enforced schema and no clear ownership, so nobody will stand behind its numbers' },
            { zh: 'Hadoop 唔支援 SQL', en: 'Hadoop does not support SQL' },
            { zh: 'Regulator 唔准用 lake', en: 'Regulators prohibit lakes' },
          ],
          answer: 1,
          explain: { zh: '呢個係 swamp 嘅典型症狀：問題係信任，唔係 capacity 或者語言。Lakehouse 嘅 table format 同 catalog 就係為咗補返呢啲保證。', en: 'A textbook swamp symptom: the issue is trust, not capacity or language. The lakehouse’s table format and catalog exist to restore those guarantees.' },
        },
        {
          q: { zh: '兩個 Spark job 同時向同一張 Iceberg 表 commit。會發生乜事？', en: 'Two Spark jobs commit to the same Iceberg table at the same moment. What happens?' },
          options: [
            { zh: '表會損壞，要由 backup 還原', en: 'The table is corrupted and must be restored from backup' },
            { zh: '後嚟嗰個會覆蓋先嗰個嘅 data', en: 'The later one overwrites the earlier one’s data' },
            { zh: '一個成功切換 catalog 指針；另一個發現指針已經變咗，基於新版本重新驗證再 retry，如果改嘅係同一批 file 就失敗', en: 'One swaps the catalog pointer; the other finds the pointer has moved, re-validates against the new version and retries, failing only if both touched the same files' },
            { zh: '兩個都會等對方完成，形成 deadlock', en: 'Each waits for the other, causing a deadlock' },
          ],
          answer: 2,
          explain: { zh: '樂觀並發控制：冇鎖，靠原子嘅 compare-and-swap。兩個純 append 通常 retry 就得；互相衝突嘅重寫先會失敗。', en: 'Optimistic concurrency: no locks, just an atomic compare-and-swap. Two pure appends usually succeed after a retry; only conflicting rewrites fail.' },
        },
        {
          q: { zh: '客人已經全面用緊 Databricks 同 Delta Lake。Google 嘅 seller 想入呢個帳戶，邊個切入點最合理？', en: 'A customer is standardised on Databricks and Delta Lake. A Google seller wants into the account. The most sensible angle?' },
          options: [
            { zh: '建議將所有 data 搬入 BigQuery 原生 storage', en: 'Propose migrating all data into BigQuery native storage' },
            { zh: '話 Delta Lake 係私有 format，唔 security', en: 'Claim Delta Lake is proprietary and unsafe' },
            { zh: '利用 open table format：data 留喺原位，揀一個新 workload （例如 SQL 上嘅 AI 分析）直接讀現有嘅表，證明價值先', en: 'Use open table formats: leave data where it is and take one new workload (say AI analytics in SQL) that reads the existing tables in place, proving value first' },
            { zh: '等 contract 到期先講', en: 'Wait for the contract to expire' },
          ],
          answer: 2,
          explain: { zh: '「開放」對挑戰者嘅商業價值就係唔使叫人搬 data。叫客人大搬遷係最難賣嘅提案；Delta Lake 亦係 open source 項目，話佢私有係錯。', en: 'The commercial value of openness to a challenger is not having to ask for a data migration. A wholesale move is the hardest proposal to sell; and Delta Lake is an open-source project, so calling it proprietary is wrong.' },
        },
        {
          q: { zh: '一張 streaming 寫入嘅 Iceberg 表，三個月後 query 由 5 秒變成 2 分鐘，storage 費亦都升咗三倍，但行數只多咗兩成。最可能係？', en: 'A streaming-fed Iceberg table’s queries went from 5 seconds to 2 minutes in three months and storage cost tripled, while row count grew only 20%. Most likely?' },
          options: [
            { zh: 'Object storage 降級咗', en: 'Object storage has degraded' },
            { zh: '冇做 compaction 同 snapshot expiry：累積咗大量細 file、delete file 同舊版本', en: 'No compaction or snapshot expiry: a build-up of small files, delete files and old versions' },
            { zh: 'Parquet 唔適合 streaming', en: 'Parquet is unsuitable for streaming' },
            { zh: '要升級去更大嘅 catalog', en: 'A larger catalog is needed' },
          ],
          answer: 1,
          explain: { zh: '每次 commit 都加 file 同 snapshot，冇人清就會膨脹。喺 Iceberg widget 連續撳 append 同 delete，再睇「實際 storage」對「可見行數」，然後撳 expire。', en: 'Every commit adds files and a snapshot; without cleanup they pile up. In the Iceberg widget, press append and delete repeatedly, compare “physically stored” with visible rows, then press expire.' },
        },
        {
          q: { zh: '一間 40 人嘅初創，得兩個 data analyst，全部 data 係來自 Postgres 同 Stripe 嘅表格，問應唔應該起 lakehouse。你嘅建議？', en: 'A 40-person start-up with two analysts and purely tabular data from Postgres and Stripe asks whether to build a lakehouse. Your advice?' },
          options: [
            { zh: '應該，lakehouse 係現代標準', en: 'Yes, the lakehouse is the modern standard' },
            { zh: '唔應該。用全 managed warehouse；冇 unstructured data、冇第二個 engine、冇人手做表維護，lakehouse 只會加運作負擔', en: 'No. Use a fully managed warehouse; with no unstructured data, no second engine and nobody to run table maintenance, a lakehouse only adds operational burden' },
            { zh: '應該起 Hadoop cluster', en: 'Build a Hadoop cluster' },
            { zh: '將 report 直接行喺 production Postgres', en: 'Run reports straight on production Postgres' },
          ],
          answer: 1,
          explain: { zh: 'Architecture 要配合團隊同 workload。識得講「你唔需要呢樣嘢」係可信度嘅來源。', en: 'Architecture should fit the team and the workload. Being able to say “you do not need this” is where credibility comes from.' },
        },
        {
          q: { zh: '客人執行咗 `DELETE` 去刪除一個歐洲客戶嘅資料，然後話 compliance 完成。仲欠乜？', en: 'A customer ran `DELETE` to erase a European client’s data and declared compliance done. What is missing?' },
          options: [
            { zh: '冇嘢欠，DELETE 已經物理刪除', en: 'Nothing; DELETE physically removes the data' },
            { zh: '要 expire 包含呢啲 data 嘅舊 snapshot 兼清走相關 file；之前用 time travel 仲讀得返', en: 'Old snapshots containing the data must be expired and their files removed; until then time travel can still read it' },
            { zh: '要將表轉做 CSV', en: 'The table must be converted to CSV' },
            { zh: '要重建 catalog', en: 'The catalog must be rebuilt' },
          ],
          answer: 1,
          explain: { zh: '不可變 file + snapshot 即係「刪除」係邏輯上嘅。物理刪除要等 expiry 同孤兒 file 清理（仲要留意 bucket 自己嘅 versioning 同 backup）。', en: 'Immutable files plus snapshots mean a delete is logical. Physical removal waits for expiry and orphan cleanup (and mind the bucket’s own versioning and backups).' },
        },
        {
          q: { zh: 'CFO 問：「點解搬上雲之後 data platform 嘅 bill 反而難預測咗？」最準確嘅解釋係？', en: 'The CFO asks: “Why did the data-platform bill become harder to predict after moving to cloud?” The most accurate explanation?' },
          options: [
            { zh: '雲 vendor 加咗價', en: 'The cloud vendor raised prices' },
            { zh: 'Separation of storage and compute 將固定嘅 capacity 成本變成按 usage 嘅可變成本：以前上限係硬件，而家上限係你設定嘅預算同配額', en: 'Separating storage and compute turned a fixed capacity cost into a variable usage cost: the ceiling used to be hardware and is now whatever budgets and quotas you set' },
            { zh: 'Object storage 嘅價錢每日都變', en: 'Object storage prices change daily' },
            { zh: '因為用咗 Parquet', en: 'Because of Parquet' },
          ],
          answer: 1,
          explain: { zh: '彈性嘅另一面係冇天然上限。答案係成本 governance （預算、配額、reservation capacity、分帳），唔係返去固定 capacity。', en: 'The other face of elasticity is the absence of a natural ceiling. The answer is cost governance (budgets, quotas, reservations, chargeback), not a return to fixed capacity.' },
        },
        {
          q: { zh: '邊一句最準確描述 Parquet、Iceberg 同 catalog 嘅關係？', en: 'Which sentence best describes how Parquet, Iceberg and a catalog relate?' },
          options: [
            { zh: '三樣係互相競爭嘅 format，揀一樣', en: 'They are three competing formats; pick one' },
            { zh: 'Parquet 定義一個 file 入面嘅 data 點擺；Iceberg 定義邊啲 file 組成一 張 table 同佢嘅版本；catalog 記住每 張 table 現行版本嘅指針同 permission', en: 'Parquet defines how data is laid out inside one file; Iceberg defines which files form a table and its versions; the catalog holds each table’s pointer to the current version, and permissions' },
            { zh: 'Iceberg storage data，Parquet storage metadata', en: 'Iceberg stores the data and Parquet stores the metadata' },
            { zh: 'Catalog 係 Iceberg 嘅 query engine', en: 'The catalog is Iceberg’s query engine' },
          ],
          answer: 1,
          explain: { zh: '三層，各司其職：file format、表 format、catalog。再加一個 engine 先至行得到 query。', en: 'Three layers with distinct jobs: file format, table format, catalog. Add an engine and you can run queries.' },
        },
      ],
    },
    { t: 'sources', items: SOURCES },
  ],
};
