import type { Chapter, Source } from '../../types';

const D = '2026-12-12';
const S = (label: string, url: string): Source => ({ label, url, date: D });

const SRC = [
  S('BigQuery pricing', 'https://cloud.google.com/bigquery/pricing'),
  S('Spanner pricing', 'https://cloud.google.com/spanner/pricing'),
  S('Spanner SLA', 'https://cloud.google.com/spanner/sla'),
  S('AlloyDB for PostgreSQL overview', 'https://docs.cloud.google.com/alloydb/docs/overview'),
  S('Bigtable overview', 'https://docs.cloud.google.com/bigtable/docs/overview'),
  S('Bigtable pricing', 'https://cloud.google.com/bigtable/pricing'),
  S('Datastream pricing', 'https://cloud.google.com/datastream/pricing'),
  S('Pub/Sub pricing', 'https://cloud.google.com/pubsub/pricing'),
  S('Dataflow overview', 'https://docs.cloud.google.com/dataflow/docs/overview'),
  S('Introducing the borderless Lakehouse', 'https://cloud.google.com/blog/products/data-analytics/introducing-the-borderless-lakehouse'),
  S('Knowledge Catalog introduction', 'https://docs.cloud.google.com/knowledge-catalog/docs/introduction'),
  S('Looker Studio is Data Studio (rename)', 'https://cloud.google.com/blog/products/data-analytics/looker-studio-is-data-studio'),
  S('Introducing Gemini Enterprise Agent Platform', 'https://cloud.google.com/blog/products/ai-machine-learning/introducing-gemini-enterprise-agent-platform'),
  S('Agent Search', 'https://cloud.google.com/products/gemini-enterprise-agent-platform/agent-search'),
  S('Customer-managed encryption keys (CMEK)', 'https://docs.cloud.google.com/kms/docs/cmek'),
  S('Assured Workloads overview', 'https://docs.cloud.google.com/assured-workloads/docs/overview'),
  S('Google Cloud locations', 'https://cloud.google.com/about/locations'),
  S('How Ravelin scales fraud detection with Bigtable', 'https://cloud.google.com/blog/products/databases/how-ravelin-scales-fraud-detection-with-bigtable'),
  S('Mercari chose Spanner to help power Merpay', 'https://cloud.google.com/blog/products/databases/mercari-chose-cloud-spanner-to-help-power-merpay'),
  S('Urban Outfitters moves Sterling OMS to AlloyDB', 'https://cloud.google.com/blog/products/databases/urban-outfitters-moves-sterling-oms-to-alloydb-for-postgresql/'),
  S('Partner funding: Partner Services Funds and Deal Acceleration Funds', 'https://cloud.google.com/blog/topics/partners/partner-consumption-packs-accelerate-journey-to-the-cloud'),
];

export const chapter: Chapter = {
  id: 'architecture/simulator',
  title: { zh: '六大行業 architecture simulator', en: 'Six-industry architecture simulator' },
  summary: {
    zh: '同一條 data 流（來源 → ingestion → storage → transformation → 分析 → AI → 業務應用），放落六個行業會變成六個唔同嘅 architecture。呢章教你點樣讀一幅 architecture 圖，再用 simulator 逐個行業睇：data 喺邊度、點解揀呢個產品、Google 收邊個 meter、partner 喺邊度賺。',
    en: 'One data flow (sources → ingestion → storage → transformation → analytics → AI → business applications) turns into six different architectures in six industries. This chapter teaches you to read an architecture diagram, then uses the simulator to show, industry by industry, where the data sits, why each product was chosen, which meter Google bills and where a partner earns.',
  },
  minutes: 35,
  outcomes: [
    { zh: '見到任何一幅 architecture 圖，五分鐘內問得出五條關鍵問題', en: 'Ask the five questions that matter of any architecture diagram within five minutes' },
    { zh: '講得出六個行業各自最難嘅要求，同埋佢點樣改變產品選擇', en: 'Name the hardest requirement in each of six industries and how it changes the product choice' },
    { zh: '指住一幅圖講得出邊個 node 係長開嘅 baseline 消費、邊個隨 usage 走', en: 'Point at a diagram and say which nodes are always-on baseline consumption and which vary with usage' },
    { zh: '將 SI 嘅七類工作對應返去 architecture 上面嘅位置', en: 'Map the seven kinds of SI work onto places in the architecture' },
  ],
  blocks: [
    { t: 'h', text: { zh: '點樣讀一幅 architecture 圖', en: 'How to read an architecture diagram' } },
    {
      t: 'p',
      body: {
        zh: 'Architecture 圖得三樣嘢：**方格**、**箭嘴**同**顏色**。方格係「一樣會keep住 data 或者處理 data 嘅嘢」；箭嘴係「data 由邊度去邊度」，唔係「邊個 call 邊個」；顏色喺呢個 portal 入面代表 data 流嘅階段（來源、ingestion、storage、transformation、分析、AI、應用，另加一條 governance 帶）。\n\n你做過 software，會慣咗睇 sequence diagram。data architecture 圖唔同：佢冇時間軸，所以你要自己問返時間（latency）。佢亦都冇寫邊個負責、邊個畀錢，而呢兩樣先至係傾 deal 嘅重點。',
        en: 'An architecture diagram has three things: **boxes**, **arrows** and **colours**. A box is something that holds or processes data. An arrow means data moves from here to there, not that one service calls another. In this portal a colour stands for a stage in the data flow (source, ingestion, storage, transformation, analytics, AI, application, plus a governance band).\n\nIf you have built software you are used to sequence diagrams. A data architecture diagram is different: it has no time axis, so you have to ask about time (latency) yourself. It also does not say who owns each box or who pays for it, and those two are what a deal conversation turns on.',
      },
    },
    {
      t: 'steps',
      items: [
        {
          title: { zh: '先搵 system of record', en: 'Find the system of record first' },
          body: {
            zh: '每一類 data 只可以有一個 [[system-of-record]]：出咗爭議，以邊度為準？通常係一個 operational database （Spanner、AlloyDB、mainframe、SAP）。analytics platform 入面嘅全部都係 replica。',
            en: 'Each kind of data has exactly one [[system-of-record]]: when two numbers disagree, which one wins? It is usually an operational database (Spanner, AlloyDB, a mainframe, SAP). Everything in the analytical platform is a copy.',
          },
        },
        {
          title: { zh: '逐條箭嘴問 latency', en: 'Ask the latency of every arrow' },
          body: {
            zh: '呢條箭嘴係同步（有人等緊）、streaming （幾秒），定係 batch （每晚）？simulator 用實線、短虛線同長虛線分開三種。latency 要求係成本最大嘅推手：由每晚變做每秒，通常要由 scheduling SQL 換成長開嘅 pipeline。',
            en: 'Is this arrow synchronous (someone is waiting), streaming (seconds) or batch (nightly)? The simulator draws the three differently. The latency requirement is the biggest cost driver: moving from nightly to per-second usually means replacing scheduled SQL with an always-on pipeline.',
          },
        },
        {
          title: { zh: '問邊個擁有', en: 'Ask who owns it' },
          body: {
            zh: '每個方格背後係一隊人：app team、data engineering、風控、或者 partner。箭嘴跨過兩隊人嘅位，就係最容易出事嘅位（schema 改咗冇人通知）。',
            en: 'Behind each box is a team: the app team, data engineering, risk, or a partner. Where an arrow crosses from one team to another is where things break most often (a schema changes and nobody is told).',
          },
        },
        {
          title: { zh: '問邊個畀錢', en: 'Ask who pays' },
          body: {
            zh: '每個方格對應一個或者幾個 meter：節點鐘數、slot 鐘數、GiB、token、席位。再問：呢個 meter 係長開（[[baseline-consumption]]）定係隨 usage 走？切去「消費收入」lens 就睇到。',
            en: 'Each box maps to one or more meters: node-hours, slot-hours, GiB, tokens, seats. Then ask whether that meter is always on ([[baseline-consumption]]) or moves with usage. Switch to the Consumption revenue lens to see it.',
          },
        },
      ],
    },
    {
      t: 'callout',
      kind: 'bridge',
      title: { zh: '由你識嘅嘢開始', en: 'Start from what you know' },
      body: {
        zh: '你做過支付同穩定幣：ledger （ledger）就係 system of record，webhook 就係 event，reconciliation 就係兩個 system of record 之間嘅比較。simulator 第二個情境（穩定幣支付公司）就係用你熟嘅業務去講陌生嘅產品，建議由嗰個開始。',
        en: 'You have built payments and stablecoin products: the ledger is the system of record, a webhook is an event, and reconciliation is a comparison between two systems of record. The second scenario in the simulator (a stablecoin payment company) explains unfamiliar products through a business you know, so start there.',
      },
    },

    { t: 'h', text: { zh: 'Simulator', en: 'The simulator' } },
    {
      t: 'widget',
      id: 'architecture/simulator',
      title: { zh: '企業 data architecture simulator：六個行業', en: 'Enterprise data architecture simulator: six industries' },
      caption: {
        zh: '六間公司都係虛構嘅 [!illus]。產品名同 unit price 來自 Google Cloud 公開頁面（2026-12-12 查閱）[!fact]；消費佔比係示意，唔係任何客戶嘅 bill [!illus]；SI 工作分類係行業慣例 [!conv]。撳任何一個 node 睇詳情；用上面嘅掣換行業同 lens。',
        en: 'All six companies are fictional [!illus]. Product names and unit prices come from public Google Cloud pages (checked 2026-12-12) [!fact]; consumption shares are illustrative and are not any customer\'s bill [!illus]; the SI work categories follow industry convention [!conv]. Click any node for detail; use the controls to change industry and lens.',
      },
    },
    {
      t: 'callout',
      kind: 'tip',
      title: { zh: '建議玩法（15 分鐘）', en: 'A suggested 15-minute route' },
      body: {
        zh: '1. 揀「穩定幣支付公司」，Products lens，跟住右邊十條問題由頭睇到尾。\n2. 切去 Consumption lens：邊三個 node 最大？佢哋係長開定隨 usage？\n3. 切去 SI lens：邊類工作出現得最多？邊類最細但最值錢？\n4. 換去「全球零售連鎖」：留意 operational database 完全唔喺 Google Cloud，呢個情況好常見。\n5. 最後揀一個你最唔熟嘅行業，唔好睇答案，自己先答十條問題。',
        en: '1. Pick the stablecoin payment company in the Products lens and follow the ten questions on the right from top to bottom.\n2. Switch to the Consumption lens: which three nodes are largest, and are they always on or usage-driven?\n3. Switch to the SI lens: which kind of work appears most, and which is smallest but most valuable?\n4. Change to the global retail chain and notice that no operational database is on Google Cloud at all. That is common.\n5. Finally pick the industry you know least and answer the ten questions yourself before reading the answers.',
      },
    },

    { t: 'h', text: { zh: '六個行業並排比較', en: 'The six industries side by side' } },
    {
      t: 'matrix',
      m: {
        title: { zh: '同一條 data 流，六個唔同嘅重心', en: 'One data flow, six different centres of gravity' },
        cols: [
          { zh: '行業', en: 'Industry' },
          { zh: '主要 data', en: 'Dominant data' },
          { zh: '最難嘅要求', en: 'Hardest requirement' },
          { zh: 'System of record 選擇', en: 'System of record choice' },
          { zh: '分析模式', en: 'Analytics pattern' },
          { zh: '代表性 AI 用例', en: 'Signature AI use case' },
          { zh: 'Partner 通常第一單', en: 'Typical first partner engagement' },
        ],
        rows: [
          {
            head: { zh: '零售銀行', en: 'Retail bank' },
            cells: [
              { zh: '帳戶、transaction、客戶資料；mainframe 每晚出檔', en: 'Accounts, transactions, customer records; nightly mainframe files' },
              { zh: '兩本帳（mainframe 同雲上 ledger）要對得上，每個監管數字要追到源頭', en: 'Two books (mainframe and cloud ledger) must agree, and every regulatory number must trace to its source' },
              { zh: '舊產品留喺 mainframe；新支付 ledger 用 Spanner；手機銀行用 AlloyDB', en: 'Legacy products stay on the mainframe; the new payments ledger on Spanner; mobile banking on AlloyDB' },
              { zh: 'BigQuery marts + Looker semantic layer，一個 metric 一個定義', en: 'BigQuery marts plus a Looker semantic layer: one definition per metric' },
              { zh: '詐騙評分；員工用嘅 data agent', en: 'Fraud scoring; a data agent for staff' },
              { zh: 'Mainframe data 評估，之後係監管 report data model [!conv]', en: 'A mainframe data assessment, then the regulatory reporting data model [!conv]' },
            ],
          },
          {
            head: { zh: '穩定幣支付公司', en: 'Stablecoin payment company' },
            cells: [
              { zh: '鏈上轉帳 event、鏈下 ledger 分錄、merchant KYB', en: 'On-chain transfer events, off-chain ledger entries, merchant KYB' },
              { zh: '鏈上鏈下持續 reconciliation；放行之前做制裁同洗錢篩查', en: 'Continuous on-chain/off-chain reconciliation; sanctions and AML screening before release' },
              { zh: 'Multi-region Spanner 做 ledger （99.999% SLA [!fact]）；區塊鏈係第三個、你控制唔到嘅 system of record', en: 'Multi-region Spanner for the ledger (99.999% SLA [!fact]); the blockchain is a third system of record you do not control' },
              { zh: 'Streaming 為主：Dataflow → BigQuery；儲備 dashboard 每日畀 CFO 同 regulator 睇', en: 'Streaming first: Dataflow → BigQuery; a reserves dashboard read daily by the CFO and the regulator' },
              { zh: 'AML 調查 agent：寫報告，冇權凍結資金', en: 'An AML investigation agent that writes the report and cannot freeze funds' },
              { zh: 'Reconciliation 同儲備 report 評估 [!conv]', en: 'An assessment of reconciliation and reserve reporting [!conv]' },
            ],
          },
          {
            head: { zh: '保險公司', en: 'Insurance company' },
            cells: [
              { zh: '文件：醫療報告、相片、維修報價、claims 員筆記', en: 'Documents: medical reports, photos, repair quotes, adjuster notes' },
              { zh: '將文件變成可以查、有 governance 嘅 data，而且入面有健康資料', en: 'Turning documents into queryable, governed data that includes health information' },
              { zh: '保單留喺套裝系統；claims 由 Oracle 搬去 AlloyDB；文件原件放 Cloud Storage', en: 'Policies stay in the packaged system; claims move from Oracle to AlloyDB; original documents in Cloud Storage' },
              { zh: 'Looker 定義賠付率同準備金，精算同財務睇同一個數', en: 'Looker defines loss ratio and reserves so actuarial and finance read one number' },
              { zh: 'Claims agent：Agent Search 搵條款（RAG）+ BigQuery 查 claims data', en: 'A claims agent: Agent Search over policy wordings (RAG) plus BigQuery over claims data' },
              { zh: 'Oracle migration 評估，或者文件抽取 PoC [!conv]', en: 'An Oracle migration assessment, or a document-extraction proof of concept [!conv]' },
            ],
          },
          {
            head: { zh: '電商 platform', en: 'E-commerce platform' },
            cells: [
              { zh: '行為 event （每日以十億計）、訂單、商品 catalog', en: 'Behavioural events (billions a day), orders, the catalogue' },
              { zh: '量同成本：一條寫得差嘅 query 可以掃晒成個 event 表', en: 'Volume and cost: one badly written query can scan the whole events table' },
              { zh: '訂單同庫存用 AlloyDB；購物車同 session 用 Firestore', en: 'Orders and inventory on AlloyDB; carts and sessions on Firestore' },
              { zh: '兩層：Looker 畀管理層；Data Studio（前稱 Looker Studio）畀各隊自助；都只讀 aggregation 表', en: 'Two tiers: Looker for management, Data Studio (formerly Looker Studio) for self-service; both read aggregates only' },
              { zh: '搜尋同推薦；面向顧客嘅購物助手', en: 'Search and recommendations; a customer-facing shopping assistant' },
              { zh: '成本同 data quality 評估（partition、cluster、成本上限）[!conv]', en: 'A cost and data quality assessment (partitioning, clustering, cost caps) [!conv]' },
            ],
          },
          {
            head: { zh: '全球零售連鎖', en: 'Global retail chain' },
            cells: [
              { zh: 'POS transaction、SAP 主 data、AWS 上面嘅電商 data', en: 'POS transactions, SAP master data, e-commerce data on AWS' },
              { zh: 'Data 已經喺兩個雲，冇人想再搬；要唔 replication 就一齊查', en: 'Data already lives on two clouds and nobody wants another migration; query it together without copying' },
              { zh: '全部唔喺 Google Cloud：POS 喺舖、SAP 自己一個環境、電商喺 AWS', en: 'None on Google Cloud: POS in stores, SAP in its own environment, e-commerce on AWS' },
              { zh: 'Lakehouse（前稱 BigLake） cross-cloud 查 Iceberg 表；Looker 統一 14 個國家嘅 metric', en: 'Lakehouse (formerly BigLake) queries Iceberg tables across clouds; Looker unifies metrics across 14 countries' },
              { zh: '逐件貨逐間舖嘅需求預測；procurement 用嘅 data agent', en: 'Demand forecasting per item per store; a data agent for merchandising' },
              { zh: 'SAP data 評估，加一個 SAP accelerator [!conv]', en: 'An SAP data assessment plus an SAP accelerator [!conv]' },
            ],
          },
          {
            head: { zh: '製造同供應鏈', en: 'Manufacturing & supply chain' },
            cells: [
              { zh: '感應器時間序列、MES 工單、SAP 物料', en: 'Sensor time series, MES work orders, SAP materials' },
              { zh: '將 OT（毫秒、隔離 network）同 IT（transaction）兩個世界接埋', en: 'Joining OT (milliseconds, isolated networks) to IT (transactions)' },
              { zh: 'Transaction data 留喺 MES 同 SAP；感應器讀數直接入 Bigtable', en: 'Transactional data stays in MES and SAP; sensor readings go straight to Bigtable' },
              { zh: '控制室每分鐘更新嘅 OEE；六間廠一個定義', en: 'OEE refreshed every minute in the control room; one definition for six plants' },
              { zh: '預測性維修；識引用手冊嘅維修 copilot', en: 'Predictive maintenance; a maintenance copilot that cites the manuals' },
              { zh: 'OT 連接評估（冇大型 database migration）[!conv]', en: 'An OT connectivity assessment (no large database migration here) [!conv]' },
            ],
          },
        ],
        caption: {
          zh: '六行都係虛構公司嘅示意 architecture [!illus]，用嚟顯示行業之間嘅分別，唔代表每間同業都咁做。',
          en: 'All six rows are illustrative architectures for fictional companies [!illus]. They show how industries differ; they do not claim every company in a sector builds this way.',
        },
      },
    },
    {
      t: 'callout',
      kind: 'key',
      title: { zh: '三個跨行業嘅規律', en: 'Three patterns that hold across industries' },
      body: {
        zh: '- **BigQuery 喺六個 architecture 都出現，operational database 就唔一定。** 零售連鎖同製造嘅 system of record 完全唔喺 Google Cloud。對 Google 嚟講，data 同 AI platform 可以係入口，唔使等客戶搬晒 workload [!conv]。\n- **最難嘅要求決定第一單 partner 工作。** 銀行係 reconciliation 同追溯，保險係文件，電商係成本，製造係 OT 連接。評估（assessment）幾乎永遠係第一步，因為冇人會喺唔清楚現況之下簽大單 [!conv]。\n- **長開嘅 node 係 bill 嘅地基。** Spanner 節點、Bigtable 節點、streaming Dataflow、slot reservation 無論有冇 transaction 都計錢；query、token 同文件頁數就隨 usage 上落。',
        en: '- **BigQuery appears in all six architectures; an operational database on Google Cloud does not.** The retail chain and the manufacturer keep every system of record elsewhere. For Google, the data and AI platform can be the way in without waiting for the customer to move every workload [!conv].\n- **The hardest requirement decides the first partner engagement.** For the bank it is reconciliation and traceability, for the insurer documents, for e-commerce cost, for manufacturing OT connectivity. An assessment is almost always the first step, because nobody signs a large contract without knowing the starting point [!conv].\n- **Always-on nodes are the foundation of the bill.** Spanner nodes, Bigtable nodes, streaming Dataflow and slot reservations cost money whether or not a transaction arrives; queries, tokens and document pages move with usage.',
      },
    },

    { t: 'h', text: { zh: '五條問題：任何 architecture 圖都問得', en: 'Five questions to ask of any architecture diagram' } },
    {
      t: 'cards',
      cols: 3,
      items: [
        {
          title: { zh: '1. 邊個係 system of record？', en: '1. What is the system of record?' },
          tag: { zh: '真相', en: 'Truth' },
          kind: 'store',
          body: {
            zh: '逐類 data 問：以邊度為準？如果答案係「BigQuery」而嗰類 data 係 transaction，要追問，因為 data warehouse 通常係 replica。如果有兩個（例如鏈上同鏈下），中間一定要有 reconciliation。',
            en: 'For each kind of data, ask which copy wins. If the answer is "BigQuery" for transactional data, ask again, because a warehouse is normally a copy. If there are two (on-chain and off-chain, say) there must be a reconciliation between them.',
          },
        },
        {
          title: { zh: '2. 每條箭嘴嘅 latency 係幾多？', en: '2. What is the latency of each arrow?' },
          tag: { zh: '時間', en: 'Time' },
          kind: 'ingest',
          body: {
            zh: '同步、幾秒、幾分鐘，定係每晚？再問：業務真係需要咁快？「real-time」通常係成本最高嘅一個字，值得問清楚係邊個決定要靠佢。',
            en: 'Synchronous, seconds, minutes or nightly? Then ask whether the business really needs it that fast. "Real time" is usually the most expensive phrase on the page, so ask which decision depends on it.',
          },
        },
        {
          title: { zh: '3. 邊個擁有、壞咗搵邊個？', en: '3. Who owns it, and who is called when it breaks?' },
          tag: { zh: '責任', en: 'Ownership' },
          kind: 'transform',
          body: {
            zh: '每個方格一個負責團隊。特別留意跨團隊嘅箭嘴：upstream 改 schema，downstream 點知？有冇 [[data-contract]]？',
            en: 'One owning team per box. Look hardest at arrows that cross teams: when upstream changes a schema, how does downstream find out? Is there a [[data-contract]]?',
          },
        },
        {
          title: { zh: '4. 邊個畀錢、畀邊個 meter？', en: '4. Who pays, and on which meter?' },
          tag: { zh: '錢', en: 'Money' },
          kind: 'analytics',
          body: {
            zh: '每個方格對應 meter。分開長開同隨 usage 兩類；再問邊個部門個 budget。Agent 行 SQL 計嘅係 BigQuery compute，唔係 AI 嘅 budget，好多人第一次見 bill 先知。',
            en: 'Map each box to its meter and split always-on from usage-driven; then ask whose budget it is. An agent running SQL is billed as BigQuery compute, not from the AI budget, and many teams learn that from the first invoice.',
          },
        },
        {
          title: { zh: '5. 邊個睇到乜、點樣證明？', en: '5. Who can see what, and how is it proven?' },
          tag: { zh: 'Governance', en: 'Governance' },
          kind: 'gov',
          body: {
            zh: '敏感 column 喺邊度遮？行級 permission 喺邊度落？條 key 邊個揸？data 留喺邊個 region？Agent 用邊個 identity 查 data？一幅冇 governance 帶嘅圖係未完成嘅圖。',
            en: 'Where are sensitive columns masked? Where is row-level access enforced? Who holds the key? Which region holds the data? Under whose identity does an agent query? A diagram without a governance band is not finished.',
          },
        },
        {
          title: { zh: '加分題：圖上面冇畫乜？', en: 'Bonus: what is missing from the picture?' },
          tag: { zh: '盲點', en: 'Blind spots' },
          kind: 'neutral',
          body: {
            zh: '通常冇畫嘅嘢：重跑同 backfill 嘅路、錯誤記錄去邊（dead-letter）、非 production、成本監察、同埋人手審批嘅位。問一句「呢度壞咗會點」比讚幅圖靚有用得多。',
            en: 'What is usually not drawn: the replay and backfill path, where bad records go (dead letter), non-production environments, cost monitoring and the points where a person approves. Asking "what happens when this fails?" is worth more than praising the picture.',
          },
        },
      ],
    },

    {
      t: 'quiz',
      id: 'quiz:architecture/simulator',
      title: { zh: '應用題：睇圖講嘢', en: 'Application questions: reading the picture' },
      questions: [
        {
          q: {
            zh: '客戶畀你睇一幅圖：POS 同 SAP → BigQuery → Looker，仲有一句「所有 data 以 BigQuery 為準」。你最應該先問邊條？',
            en: 'A customer shows you a diagram: POS and SAP → BigQuery → Looker, with the note "BigQuery is the source of truth for all data". Which question comes first?',
          },
          options: [
            { zh: '用緊幾多 slot？', en: 'How many slots are you using?' },
            { zh: '如果 BigQuery 入面嘅 sales 額同 SAP 唔同，財務以邊個為準？', en: 'If sales in BigQuery differ from SAP, which one does finance accept?' },
            { zh: '點解唔用 Snowflake？', en: 'Why not Snowflake?' },
            { zh: 'Looker 有幾多個 user？', en: 'How many Looker users are there?' },
          ],
          answer: 1,
          explain: {
            zh: 'Transaction data 嘅 system of record 幾乎一定係營運系統（呢度係 SAP 同 POS）。BigQuery 可以係「分析用嘅唯一版本」，但唔係帳。搞清楚呢點，你先知 reconciliation、latency 同責任喺邊。',
            en: 'The system of record for transactional data is almost always an operational system (SAP and POS here). BigQuery can be the single version for analysis, but it is not the books. Settling this tells you where reconciliation, latency and ownership sit.',
          },
        },
        {
          q: {
            zh: '穩定幣支付公司嘅 CFO 話雲 bill「成交量跌咗三成，bill 幾乎冇跌」。用 simulator 嘅 Consumption lens，最合理嘅解釋係？',
            en: 'The CFO of the stablecoin payment company says "volume fell 30% and the cloud bill hardly moved". Using the Consumption lens, what is the most reasonable explanation?',
          },
          options: [
            { zh: 'Google 計錯數', en: 'Google billed incorrectly' },
            { zh: 'Bill 主要係長開嘅資源：multi-region Spanner 節點、streaming Dataflow、Bigtable 節點同 slot reservation，佢哋唔跟 transaction 量', en: 'Most of the bill is always-on capacity: multi-region Spanner nodes, streaming Dataflow, Bigtable nodes and slot reservations, none of which follow transaction volume' },
            { zh: 'Gemini token 加咗價', en: 'Gemini token prices rose' },
            { zh: 'Cloud Storage storage 量升咗', en: 'Cloud Storage volume grew' },
          ],
          answer: 1,
          explain: {
            zh: '呢個 architecture 嘅重心係長開嘅 capacity。對客戶嚟講，慳錢要靠 right-size 節點同 reservation，唔係等 transaction 量跌。對 Google 嚟講，呢類消費穩定、可以預測。佔比係示意 [!illus]。',
            en: 'This architecture is dominated by always-on capacity. For the customer, savings come from right-sizing nodes and reservations, not from lower volume. For Google this kind of consumption is steady and predictable. The shares are illustrative [!illus].',
          },
        },
        {
          q: {
            zh: '全球零售連鎖嘅電商 data 喺 AWS S3（Iceberg format），CIO 話「唔想再搬一次」。邊個講法最貼近 simulator 嘅設計？',
            en: 'The global retail chain keeps e-commerce data in AWS S3 as Iceberg tables and the CIO says "no more migrations". Which statement best matches the simulator design?',
          },
          options: [
            { zh: '一定要先將 S3 data 全部 replication 入 BigQuery', en: 'All S3 data must first be copied into BigQuery' },
            { zh: '用 Lakehouse（前稱 BigLake）就地查 Iceberg 表，由 Knowledge Catalog 統一 governance；只將需要嘅 aggregation 結果帶返嚟', en: 'Query the Iceberg tables in place through Lakehouse (formerly BigLake), govern them in Knowledge Catalog, and bring back only the aggregates you need' },
            { zh: '叫客戶將電商搬去 Google Cloud 先再傾', en: 'Ask the customer to move e-commerce to Google Cloud before talking' },
            { zh: '用 Spanner 做 cross-cloud replication', en: 'Use Spanner for cross-cloud replication' },
          ],
          answer: 1,
          explain: {
            zh: '呢個就係 borderless Lakehouse 嘅定位：data 留喺原地，用 open format 查。要提客戶：cross-cloud query 嘅結果搬出嚟會有對方雲嘅 egress 收費，所以應該喺嗰邊先 aggregation。',
            en: 'This is the borderless Lakehouse position: leave data where it is and query it in an open format. Remind the customer that moving results across clouds incurs the other cloud\'s egress charges, so aggregate on that side first.',
          },
        },
        {
          q: {
            zh: '保險公司想做 claims agent。SI lens 入面，邊類工作要喺 agent build 之前做好，否則 agent 會答錯？',
            en: 'The insurer wants a claims agent. In the SI lens, which work must be done before the agent build, or the agent will answer wrongly?',
          },
          options: [
            { zh: '管理服務（managed service）', en: 'Managed service' },
            { zh: '文件抽取 pipeline 同 claims data model （包括健康資料嘅 access control）', en: 'The document-extraction pipeline and the claims data model (including access control on health data)' },
            { zh: '多買 Gemini Enterprise 席位', en: 'Buying more Gemini Enterprise seats' },
            { zh: '將保單系統搬離 Oracle', en: 'Moving the policy system off Oracle' },
          ],
          answer: 1,
          explain: {
            zh: 'Agent 只係最上面一層：佢靠下面有結構、有定義、有 permission 嘅 data。未做好抽取同 model 就起 agent，佢只會好流利咁講錯嘢。所以 partner 嘅大部分工時喺 pipeline 同 data model，唔係 agent 本身 [!conv]。',
            en: 'The agent is only the top layer; it depends on structured, defined and permissioned data underneath. Build it before extraction and modelling are sound and it will be fluently wrong. That is why most partner hours sit in pipelines and data modelling, not in the agent itself [!conv].',
          },
        },
        {
          q: {
            zh: '製造公司嘅圖上面，感應器讀數直接入 Bigtable，冇經 Spanner 或者 AlloyDB。點解合理？',
            en: 'In the manufacturer\'s diagram, sensor readings go straight to Bigtable with no Spanner or AlloyDB. Why is that reasonable?',
          },
          options: [
            { zh: 'Bigtable 支援跨表 ACID transaction', en: 'Bigtable supports cross-table ACID transactions' },
            { zh: '讀數係大量、只加唔改、按機器同時間查嘅時間序列，唔需要 relational transaction；需要嘅係高寫入量同低 latency 嘅按 key 讀取', en: 'Readings are a high-volume, append-only time series queried by machine and time. They need no relational transaction; they need high write throughput and low-latency reads by key' },
            { zh: 'Bigtable 係最平嘅 storage', en: 'Bigtable is the cheapest storage' },
            { zh: '因為 SAP 唔支援 Spanner', en: 'Because SAP does not support Spanner' },
          ],
          answer: 1,
          explain: {
            zh: '產品選擇跟 data 形狀同 access 模式。transaction data （工單、物料）留喺 MES 同 SAP；時間序列入 wide-column storage。Bigtable 按節點鐘數收費，所以係長開嘅 meter。',
            en: 'Product choice follows the shape of the data and the access pattern. Transactional data (work orders, materials) stays in MES and SAP; time series go to a wide-column store. Bigtable bills by node-hour, so it is an always-on meter.',
          },
        },
        {
          q: {
            zh: '電商 platform 嘅 CTO 想畀所有 analyst 直接查原始 event 表，「咁最靈活」。根據呢個 architecture，你會點回應？',
            en: 'The e-commerce CTO wants every analyst to query the raw events table directly "for flexibility". Based on this architecture, how do you respond?',
          },
          options: [
            { zh: '同意，BigQuery 夠快', en: 'Agree; BigQuery is fast enough' },
            { zh: 'Dashboard 同自助分析只讀 aggregation marts；原始表要有 partition、cluster 同強制 partition filter，再加每條 query 嘅 maximum bytes billed', en: 'Dashboards and self-service read aggregated marts only; the raw table gets partitioning, clustering and a required partition filter, plus a maximum bytes billed per query' },
            { zh: '叫佢改用 Bigtable 放 event', en: 'Tell them to keep events in Bigtable instead' },
            { zh: '刪走三個月之前嘅 event', en: 'Delete events older than three months' },
          ],
          answer: 1,
          explain: {
            zh: 'On-demand 每 TiB scan US$6.25 [!fact]。event 表每日以十億行計，一條冇 filter 嘅 query 可以好貴。靈活同成本控制可以一齊有：aggregation 表畀大多數人，原始表有護欄先開放。',
            en: 'On-demand analysis costs US$6.25 per TiB scanned [!fact]. With billions of event rows a day, one unfiltered query can be expensive. Flexibility and cost control can coexist: aggregates for most people, and guard rails on the raw table before it is opened up.',
          },
        },
        {
          q: {
            zh: '面試官問：「點解六個 architecture 入面，partner 第一單幾乎都係 assessment？」邊個答案最好？',
            en: 'An interviewer asks: "Why is the first partner engagement an assessment in almost all six architectures?" Which answer is best?',
          },
          options: [
            { zh: '因為 assessment 利潤最高', en: 'Because assessments have the highest margin' },
            { zh: '因為 Google 規定一定要做', en: 'Because Google requires it' },
            { zh: '因為客戶未知現況（data 量、quality、依賴關係）就估唔到範圍同風險；assessment 細、快、風險低，做完先有根據去簽 migration 同 data model 嗰啲大單', en: 'Because without knowing the starting point (volumes, quality, dependencies) nobody can scope or price the risk; an assessment is small, quick and low-risk, and it produces the evidence for the larger migration and data-modelling contracts' },
            { zh: '因為 partner 唔識做其他嘢', en: 'Because partners cannot do anything else' },
          ],
          answer: 2,
          explain: {
            zh: 'Assessment 本身收入細，佢嘅價值係打開之後嘅工作，同埋令客戶同 partner 對範圍有共同理解。Google 有公開嘅 partner funding 計劃可以 funding 呢類前期工作，條件同金額唔公開 [!conv]。',
            en: 'An assessment earns little on its own; its value is that it opens the later work and gives customer and partner a shared view of scope. Google has publicly announced partner funding programmes that can support this kind of early work; the terms and amounts are not public [!conv].',
          },
        },
      ],
    },
    { t: 'sources', items: SRC },
  ],
};
