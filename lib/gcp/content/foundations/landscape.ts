import type { Chapter } from '../../types';

export const chapter: Chapter = {
  id: 'foundations/landscape',
  title: { zh: '全景：咩係數據基礎設施', en: 'The landscape: what data infrastructure is' },
  summary: {
    zh: '先睇成幅地圖：數據由邊度嚟、經過邊七個階段、最後點樣變成決定同 AI。之後每一章都係放大呢幅圖嘅其中一格。',
    en: 'The whole map first: where data comes from, the seven stages it passes through, and how it ends up as decisions and AI. Every later chapter zooms into one box of this map.',
  },
  minutes: 25,
  outcomes: [
    { zh: '用七個階段（Sources → Ingestion → Storage → Transformation → Analytics → AI → Applications，下面墊住 Governance）講清楚任何一間企業嘅數據流。', en: 'Describe any enterprise\'s data flow with seven stages (Sources → Ingestion → Storage → Transformation → Analytics → AI → Applications, with Governance underneath).' },
    { zh: '解釋點解「App 有個數據庫」唔等於「公司有數據基礎設施」。', en: 'Explain why "the app has a database" is not the same as "the company has data infrastructure".' },
    { zh: '見到一個數據源，即刻判斷佢係邊一類、邊個擁有、點樣攞得出嚟。', en: 'Look at a data source and say which kind it is, who owns it and how you get data out of it.' },
    { zh: '分清結構化、半結構化、非結構化數據，同埋各自答到咩業務問題。', en: 'Tell structured, semi-structured and unstructured data apart, and say which business questions each can answer.' },
  ],
  blocks: [
    { t: 'p', body: {
      zh: '你起過 App，所以你識一半：一個 Postgres、幾個 API、可能再加一個 vector store 做 [[rag|RAG]]。企業數據基礎設施係另一半：當一間銀行有三百個咁嘅系統，點樣令財務、風控、市場部同 AI 全部用到**同一份可信嘅數據**，而唔拖垮任何一個生產系統。\n\n呢章唔講 Google 產品，只建立一套詞彙。之後成個 portal 嘅圖都用同一套七個階段同顏色。',
      en: 'You have built apps, so you know half of this: a Postgres, some APIs, maybe a vector store for [[rag|RAG]]. Enterprise data infrastructure is the other half: when a bank has three hundred such systems, how do finance, risk, marketing and AI all use **the same trusted data** without dragging down any production system?\n\nThis chapter names no Google product. It builds a vocabulary. Every diagram in the portal uses the same seven stages and colours.',
    } },

    { t: 'h', id: 'map', text: { zh: '端到端地圖：七個階段加一層管治', en: 'The end-to-end map: seven stages and one layer of governance' } },
    { t: 'widget', id: 'foundations/map',
      caption: { zh: '例子係虛構支付公司嘅一筆卡交易 [!illus]。七個階段係業界通用嘅講法 [!conv]，唔係任何廠商嘅官方模型；現實入面階段會重疊（例如轉換可以喺儲存入面做）。', en: 'The example is one card payment at a fictional payments company [!illus]. The seven stages are common industry vocabulary [!conv], not any vendor\'s official model; in practice stages overlap (transformation often runs inside the storage engine).' } },
    { t: 'callout', kind: 'key', body: {
      zh: '記住一句：**數據由左至右流，價值喺右邊出現，成本同風險喺左邊同中間累積。** 客人買嘅係右邊（報表、模型、agent），但項目死通常死喺左邊（攞唔到數、數唔乾淨、冇人批權限）。',
      en: 'One sentence to keep: **data flows left to right, value appears on the right, cost and risk pile up on the left and in the middle.** Customers buy the right side (reports, models, agents), but projects usually die on the left (cannot get the data, the data is dirty, nobody approves access).',
    } },

    { t: 'h', id: 'what', text: { zh: '1 · 咩係數據基礎設施', en: '1 · What data infrastructure is' } },
    { t: 'concept', c: {
      id: 'data-infrastructure',
      title: { zh: '數據基礎設施', en: 'Data infrastructure' },
      en: 'Data infrastructure',
      oneLine: { zh: '令成間公司嘅數據可以被**收集、儲存、整理、搵到、安全咁用**嘅共用系統同流程。', en: 'The shared systems and processes that let a whole company\'s data be **collected, stored, shaped, found and used safely**.' },
      plain: {
        zh: '每個應用系統都有自己嘅數據庫，但嗰個數據庫係為咗**跑嗰個應用**而設計。數據基礎設施係為咗**跨系統用數據**而設計：將數據由各個源頭搬出嚟（攝取）、放喺一個可以大量分析嘅地方（儲存）、整理成可信嘅表（轉換）、畀人同機器用（分析、AI、應用），全程有管治。\n\n佢唔係一件產品，而係一組分工：[[operational-database|營運數據庫]]、管道、數據倉或湖、目錄、BI 工具、ML 平台。',
        en: 'Every application has its own database, but that database is designed to **run that application**. Data infrastructure is designed to **use data across systems**: move it out of each source (ingestion), keep it somewhere built for large-scale analysis (storage), shape it into trusted tables (transformation), and serve people and machines (analytics, AI, applications), governed throughout.\n\nIt is not one product but a division of labour: [[operational-database|operational databases]], pipelines, a warehouse or lake, a catalog, BI tools, an ML platform.',
      },
      analogy: {
        zh: '似一個城市嘅供水系統。每間屋有自己嘅水龍頭（應用嘅數據庫），但城市要有水塘、濾水廠、水管網同水質化驗，先可以令每個人開喉就有乾淨水。\n\n**比喻喺邊度唔啱**：水用完就冇，數據用完仲喺度，而且愈多人用愈有價值；水冇私隱問題，數據有。',
        en: 'Think of a city\'s water system. Each house has its own tap (an application\'s database), but the city needs reservoirs, treatment plants, a pipe network and water testing before anyone can turn a tap and get clean water.\n\n**Where the analogy breaks**: water is consumed, data is not and gains value the more it is reused; water has no privacy problem, data does.',
      },
      bridge: {
        zh: '你做 LLM app 嗰陣已經起過一條迷你版：爬文件（source）→ chunk 同 embed（ingestion + transformation）→ 入 vector store（storage）→ retrieval 加 LLM（AI）→ chat UI（application）。企業版係同一條鏈，只不過源頭有幾百個、每日有幾億行、仲要過審計。',
        en: 'You already built a miniature one for an LLM app: crawl documents (source) → chunk and embed (ingestion + transformation) → vector store (storage) → retrieval plus LLM (AI) → chat UI (application). The enterprise version is the same chain, except with hundreds of sources, hundreds of millions of rows a day, and an auditor.',
      },
      flow: {
        title: { zh: '應用數據庫 對 數據基礎設施', en: 'Application databases vs data infrastructure' },
        cols: [
          { label: { zh: '各自為政', en: 'Each on its own' }, nodes: [
            { id: 'core', label: { zh: '核心銀行', en: 'Core banking' }, sub: { zh: '戶口、餘額', en: 'accounts, balances' }, kind: 'source', note: { zh: '為咗每秒處理幾千筆交易而調校。喺呢度跑一條掃三年歷史嘅報表，會搶走交易嘅資源。', en: 'Tuned to process thousands of transactions a second. A report that scans three years of history here steals resources from payments.' } },
            { id: 'cards', label: { zh: '信用卡系統', en: 'Card system' }, sub: { zh: '授權、帳單', en: 'auth, statements' }, kind: 'source', note: { zh: '另一個 team、另一個廠商、另一套客戶 ID。', en: 'A different team, a different vendor, a different customer ID scheme.' } },
            { id: 'crm', label: 'CRM (SaaS)', sub: { zh: '客戶互動', en: 'interactions' }, kind: 'source', note: { zh: '數據喺廠商嘅雲入面，只可以經 API 攞，仲有 rate limit。', en: 'The data sits in the vendor\'s cloud and comes out only through a rate-limited API.' } },
          ] },
          { label: { zh: '搬', en: 'Move' }, nodes: [
            { id: 'pipe', label: { zh: '數據管道', en: 'Pipelines' }, sub: { zh: '攝取 + 轉換', en: 'ingest + transform' }, kind: 'ingest', note: { zh: '定時或者連續將數據抄出嚟、對齊 ID、統一定義。大部分工程人力花喺呢度。', en: 'Copy the data out on a schedule or continuously, align IDs, unify definitions. Most of the engineering effort goes here.' } },
          ] },
          { label: { zh: '共用', en: 'Shared' }, nodes: [
            { id: 'plat', label: { zh: '數據平台', en: 'Data platform' }, sub: { zh: '倉／湖 + 目錄', en: 'warehouse / lake + catalog' }, kind: 'store', note: { zh: '為分析而設計嘅儲存同運算，加一個目錄話你知有乜數據、邊個擁有。點解唔直接用應用數據庫？下一章講。', en: 'Storage and compute designed for analysis, plus a catalog saying what data exists and who owns it. Why not just use the application databases? See the next chapter.' } },
          ] },
          { label: { zh: '用', en: 'Use' }, nodes: [
            { id: 'fin', label: { zh: '財務報表', en: 'Finance reports' }, kind: 'analytics', note: { zh: '需要三個系統嘅數夾埋：戶口、卡、客戶。', en: 'Needs all three systems combined: accounts, cards, customers.' } },
            { id: 'fraud', label: { zh: '欺詐模型', en: 'Fraud model' }, kind: 'ai', note: { zh: '用歷史訓練，用即時特徵評分。', en: 'Trained on history, scored on fresh features.' } },
            { id: 'agent', label: { zh: '客服 agent', en: 'Service agent' }, kind: 'app', note: { zh: '要即時睇到客人喺所有產品嘅全貌，仲要只見到佢有權睇嘅嘢。', en: 'Needs a live view of the customer across all products, and only what it is allowed to see.' } },
          ] },
        ],
        edges: [
          { from: 'core', to: 'pipe', animated: true }, { from: 'cards', to: 'pipe', animated: true }, { from: 'crm', to: 'pipe', animated: true },
          { from: 'pipe', to: 'plat', animated: true },
          { from: 'plat', to: 'fin' }, { from: 'plat', to: 'fraud' }, { from: 'plat', to: 'agent' },
        ],
        caption: { zh: '左邊每個系統各自運作得好好。數據基礎設施係中間同右邊：令佢哋嘅數據可以夾埋一齊用。[!illus]', en: 'Each system on the left works fine alone. Data infrastructure is the middle and the right: making their data usable together. [!illus]' },
      },
      example: {
        zh: '一間香港零售銀行 [!illus] 想答「邊啲有按揭嘅客人，信用卡消費跌緊？」。按揭喺核心銀行，卡消費喺卡系統，客戶聯絡紀錄喺 CRM。冇數據基礎設施，呢條問題要三個 team 各自出 Excel 再人手對，兩個星期。有嘅話，係一條 SQL。',
        en: 'A Hong Kong retail bank [!illus] wants to know "which mortgage customers have falling card spend?". Mortgages are in core banking, card spend in the card system, contact history in the CRM. Without data infrastructure this takes three teams exporting spreadsheets and matching by hand: two weeks. With it, one SQL query.',
      },
      why: {
        zh: '三個原因：（1）**保護生產系統**：分析唔可以同交易搶資源；（2）**跨系統先有答案**：有價值嘅問題幾乎一定跨幾個系統；（3）**AI 冇得走捷徑**：模型同 agent 嘅質素上限就係佢攞到嘅數據。',
        en: 'Three reasons: (1) **protect production**: analysis must not compete with transactions; (2) **answers are cross-system**: valuable questions almost always span several systems; (3) **AI has no shortcut**: a model or agent is capped by the data it can reach.',
      },
      relates: [
        { label: { zh: '營運數據庫', en: 'Operational databases' }, note: { zh: '係數據源，唔係數據平台。佢哋產生數據；基礎設施負責令數據離開佢哋之後仲有用。', en: 'They are sources, not the platform. They produce the data; the infrastructure makes it useful after it leaves them.' }, href: '/gcp/foundations/databases/#operational-db' },
        { label: { zh: '數據倉、湖、湖倉', en: 'Warehouse, lake, lakehouse' }, note: { zh: '「儲存」階段嘅三種主流形狀。', en: 'The three mainstream shapes of the Storage stage.' }, href: '/gcp/foundations/storage/' },
        { label: { zh: '管治', en: 'Governance' }, note: { zh: '唔係最後先加嘅一層；冇佢，合規唔會畀你上線。', en: 'Not a layer added last; without it compliance will not let you go live.' }, href: '/gcp/foundations/governance/' },
      ],
      misconceptions: [
        { wrong: { zh: '「我哋有數據庫，所以我哋有數據基礎設施。」', en: '"We have databases, so we have data infrastructure."' }, right: { zh: '應用數據庫解決嘅係「呢個 App 跑唔跑得起」。數據基礎設施解決嘅係「公司可唔可以跨系統問問題」。銀行有三百個數據庫，可以同時冇一個地方答到一條跨產品嘅問題。', en: 'An application database answers "does this app run?". Data infrastructure answers "can the company ask a question across systems?". A bank can own three hundred databases and still have nowhere to answer one cross-product question.' } },
        { wrong: { zh: '「買一個數據平台就搞掂。」', en: '"Buy a data platform and it is done."' }, right: { zh: '平台只係儲存同運算。最貴嘅部分係接源頭、清數、定義指標、分權限，呢啲係人做嘅工，亦係 SI 收錢嘅地方。[!conv]', en: 'The platform is storage and compute. The expensive part is connecting sources, cleaning data, defining metrics and setting access: human work, and where a systems integrator earns its fees. [!conv]' } },
        { wrong: { zh: '「AI 可以直接讀原始數據，唔使再整理。」', en: '"AI can read the raw data directly, so we can skip the preparation."' }, right: { zh: 'LLM 讀得明亂嘅文字，但唔識得你公司有三個「客戶 ID」邊個先啱，亦唔知邊啲數佢無權睇。整理同管治嘅工夫冇消失，只係搬咗位。', en: 'An LLM can read messy text, but it does not know which of your three "customer IDs" is right, or which data it has no right to see. The preparation and governance work does not disappear; it moves.' } },
      ],
      levels: {
        l100: { zh: '數據基礎設施係令公司所有系統嘅數據可以安全咁夾埋一齊用嘅水管網。冇佢，每條跨部門嘅問題都要人手對 Excel，AI 亦冇嘢食。', en: 'Data infrastructure is the plumbing that lets data from every system be combined and used safely. Without it every cross-department question is manual spreadsheet work and AI has nothing to eat.' },
        l200: {
          zh: '核心設計決定係**將營運（serving）同分析（analytics）分開**：營運庫為每筆交易優化，分析平台為掃大量歷史優化，中間用管道連接。取捨係**新鮮度對成本同複雜度**：每晚 batch 最平最簡單，但數據遲一日；串流同 [[cdc|CDC]] 可以做到秒級，但要處理亂序、重複同失敗重試。\n\n第二個取捨係**集中對分散**：一個中央數據 team 管晒，定係各業務線擁有自己嘅「數據產品」（data mesh）。前者一致但慢，後者快但容易各有各定義。',
          en: 'The core design decision is **separating serving from analytics**: operational databases are optimised per transaction, the analytical platform for scanning history, and pipelines connect them. The trade-off is **freshness against cost and complexity**: a nightly batch is cheapest and simplest but a day late; streaming and [[cdc|CDC]] reach seconds but must handle out-of-order data, duplicates and retries.\n\nA second trade-off is **central against distributed ownership**: one central data team, or each business line owning its "data products" (data mesh). The first is consistent but slow; the second is fast but definitions drift.',
        },
        l300: {
          zh: '追問通常喺邊界出現：\n\n- **一致性**：管道抄出嚟嘅數據幾時先算「齊」？遲到嘅 event 點處理（watermark）？重跑會唔會重複計（idempotency）？\n- **Schema 演變**：源頭加一欄或者改類型，下游幾多張表同 dashboard 會爛？有冇 contract？\n- **成本模型**：雲上儲存同運算分開計，所以「放低數據」平，「掃數據」貴；架構決定（分區、列式、預先聚合）直接變成帳單。\n- **Reverse ETL 同 serving**：分析結果寫返營運系統，即係分析平台開始影響生產，要有同生產系統一樣嘅變更管理。\n- **故障模式**：最常見唔係系統死機，而係**靜靜地錯**：管道跑成功但數錯咗，三個星期後先有人發現。所以要數據質量檢查同血緣。',
          en: 'The follow-up questions live at the boundaries:\n\n- **Consistency**: when is copied data "complete"? How are late events handled (watermarks)? Does a re-run double count (idempotency)?\n- **Schema evolution**: when a source adds a column or changes a type, how many downstream tables and dashboards break? Is there a contract?\n- **Cost model**: in the cloud, storage and compute are billed separately, so keeping data is cheap and scanning it is expensive; architectural choices (partitioning, columnar layout, pre-aggregation) become the bill.\n- **Reverse ETL and serving**: writing results back into operational systems means the analytical platform now affects production and needs production-grade change control.\n- **Failure mode**: the usual failure is not an outage but being **silently wrong**: the pipeline succeeds, the number is wrong, and someone notices three weeks later. Hence data-quality checks and lineage.',
        },
      },
      money: {
        google: { zh: '雲廠商喺呢條鏈上按用量收費：儲咗幾多、掃咗幾多、運算跑咗幾耐。數據一旦落咗某個平台，分析、AI 同應用嘅用量都傾向跟住落去（data gravity）。[!conv]', en: 'A cloud vendor charges by consumption along this chain: bytes stored, bytes scanned, compute time. Once data lands on a platform, analytics, AI and application usage tend to follow it (data gravity). [!conv]' },
        partner: { zh: 'SI 嘅收入主要喺左邊同中間：接源頭、遷移舊數據倉、起管道、做數據模型同管治。平台牌照或者用量係廠商嘅，人日係 partner 嘅。[!conv]', en: 'An SI earns mostly on the left and in the middle: connecting sources, migrating legacy warehouses, building pipelines, data modelling and governance. The platform consumption is the vendor\'s; the person-days are the partner\'s. [!conv]' },
      },
      say: 'An application database exists to run one application. Data infrastructure exists so the business can ask questions across all of them, and so AI has governed data to work with, without ever putting analytical load on the systems that take the payments.',
      check: {
        q: { zh: '一間保險公司話：「我哋每個系統都有數據庫同 API，點解仲要投資數據平台？」最準確嘅回應係：', en: 'An insurer says: "Every system already has a database and an API. Why invest in a data platform?" The most accurate response is:' },
        options: [
          { zh: '因為數據平台嘅數據庫比應用數據庫快', en: 'Because a data platform\'s database is faster than application databases' },
          { zh: '因為有價值嘅問題要跨系統，而應用數據庫係為咗跑自己個應用而設計，唔係畀人掃歷史同夾其他系統嘅數', en: 'Because valuable questions span systems, and application databases are designed to run their own application, not to be scanned for history or joined with other systems' },
          { zh: '因為 API 唔安全', en: 'Because APIs are insecure' },
          { zh: '因為監管規定一定要有數據倉', en: 'Because regulators require a data warehouse' },
        ],
        answer: 1,
        explain: { zh: '「快」係錯嘅框架：營運庫做單筆交易快過任何數據倉。分別喺**工作形狀**同**跨系統**。經 API 逐個系統拉數，既拖慢生產，又冇地方將數夾埋。', en: '"Faster" is the wrong frame: an operational database beats any warehouse on a single transaction. The difference is the **shape of the work** and being **cross-system**. Pulling from each system\'s API both loads production and leaves nowhere to combine the results.' },
      },
    } },

    { t: 'h', id: 'sources', text: { zh: '2 · 企業數據由邊度嚟', en: '2 · Where enterprise data originates' } },
    { t: 'p', body: {
      zh: '設計任何數據架構，第一條問題永遠係：**數據喺邊、邊個擁有、點樣攞得出嚟？** 六類源頭各有唔同脾性。',
      en: 'The first question in any data architecture is always: **where is the data, who owns it, and how do we get it out?** Six kinds of source, each with its own temperament.',
    } },
    { t: 'concept', c: {
      id: 'data-sources',
      title: { zh: '數據源', en: 'Data sources' },
      en: 'Data sources',
      oneLine: { zh: '企業數據係做生意嘅副產品，主要有六類：系統紀錄（systems of record）、SaaS、事件同點擊流、IoT、文件、第三方數據。', en: 'Enterprise data is a by-product of doing business, in six main kinds: systems of record, SaaS, events and clickstream, IoT, documents, and third-party data.' },
      plain: {
        zh: '- **[[system-of-record|系統紀錄（system of record）]]**：對某樣事實有最終話事權嘅系統，例如核心銀行對餘額、保單系統對保單、ERP 對總帳。背後係 [[oltp|OLTP]] 數據庫。\n- **SaaS**：Salesforce、Workday、ServiceNow 呢類。數據喺廠商度，經 API 攞。\n- **事件同[[clickstream|點擊流（clickstream）]]**：App 同網站每個動作射出嚟嘅 event。量大、只加唔改。\n- **IoT／機器數據**：感應器、POS、ATM、車、生產線嘅讀數。連續、有時斷線再補。\n- **文件**：合約、索償表、電郵、錄音、相片。非結構化。\n- **第三方數據**：信貸資料機構、市場數據、天氣、合作夥伴分享嘅數。你唔控制佢嘅質素同格式。',
        en: '- **[[system-of-record|Systems of record]]**: the system with final authority over a fact, such as core banking for balances, the policy system for policies, the ERP for the general ledger. Backed by [[oltp|OLTP]] databases.\n- **SaaS**: Salesforce, Workday, ServiceNow and the like. The data lives with the vendor and comes out through APIs.\n- **Events and [[clickstream|clickstream]]**: events emitted by every action in an app or site. High volume, append-only.\n- **IoT / machine data**: readings from sensors, POS terminals, ATMs, vehicles, production lines. Continuous, sometimes offline then backfilled.\n- **Documents**: contracts, claim forms, email, recordings, photos. Unstructured.\n- **Third-party data**: credit bureaus, market data, weather, data shared by partners. You control neither its quality nor its format.',
      },
      analogy: {
        zh: '似一間餐廳嘅食材來源：自己個雪房（系統紀錄）、供應商每朝送貨（SaaS、第三方）、樓面不停落單（event）、雪櫃溫度計（IoT）、客人寫嘅意見卡（文件）。廚房（數據平台）要識處理晒。\n\n**比喻喺邊度唔啱**：食材入咗廚房就離開咗源頭；數據係抄出嚟，源頭仲喺度繼續變，所以要不停同步。',
        en: 'Like a restaurant\'s supplies: its own cold room (systems of record), suppliers delivering each morning (SaaS, third party), the floor sending orders non-stop (events), fridge thermometers (IoT), customers\' comment cards (documents). The kitchen (the data platform) must handle them all.\n\n**Where the analogy breaks**: ingredients leave the source when they enter the kitchen; data is copied, and the source keeps changing, so you must keep synchronising.',
      },
      bridge: {
        zh: '支付 ledger 係最純正嘅 system of record：每一行都係一個承諾，錯唔得。你個 App 射去 analytics SDK 嘅 event 就係 clickstream：掉一兩個冇人死。**呢個分別決定咗攝取方法**：ledger 要一行不漏（用 [[cdc|CDC]] 讀數據庫 log），event 要頂得住洪峰（用 message queue）。',
        en: 'A payments ledger is the purest system of record: each row is a promise and cannot be wrong. The events your app sends to an analytics SDK are clickstream: losing one or two hurts nobody. **That difference decides the ingestion method**: the ledger must not lose a row (use [[cdc|CDC]] reading the database log); events must survive a flood (use a message queue).',
      },
      flow: {
        title: { zh: '六類源頭，兩種離開方式', en: 'Six kinds of source, two ways out' },
        cols: [
          { label: { zh: '你去攞', en: 'You pull' }, nodes: [
            { id: 'sor', label: { zh: '系統紀錄', en: 'Systems of record' }, sub: { zh: '核心銀行、ERP', en: 'core banking, ERP' }, kind: 'source', note: { zh: '**擁有者**：應用 team，通常最保守。**攞法**：唔好直接落 query；用 CDC 讀 transaction log，或者讀 replica。**伏位**：主機（mainframe）同舊格式；改 schema 冇人通知你。', en: '**Owner**: the application team, usually the most conservative. **How**: do not query it directly; use CDC on the transaction log or read a replica. **Catch**: mainframes and legacy formats; schema changes arrive unannounced.' } },
            { id: 'saas', label: 'SaaS', sub: 'CRM, HR, ITSM', kind: 'source', note: { zh: '**擁有者**：業務部門加廠商。**攞法**：REST／bulk API，按時間戳增量拉。**伏位**：rate limit、API 版本改動、自訂欄位每間公司都唔同。', en: '**Owner**: a business unit plus the vendor. **How**: REST or bulk APIs, incremental pulls by timestamp. **Catch**: rate limits, API version changes, custom fields that differ in every company.' } },
            { id: 'third', label: { zh: '第三方數據', en: 'Third-party data' }, sub: { zh: '信貸、市場', en: 'credit, market' }, kind: 'source', note: { zh: '**擁有者**：外面公司，受合約約束。**攞法**：檔案交收（SFTP）、API、或者數據分享（唔使抄）。**伏位**：牌照限制用途；格式話改就改。', en: '**Owner**: an outside company, under contract. **How**: file drops (SFTP), APIs, or data sharing without copying. **Catch**: licence terms restrict use; formats change without warning.' } },
          ] },
          { label: { zh: 'Batch／CDC', en: 'Batch / CDC' }, nodes: [
            { id: 'pull', label: { zh: '定時或增量抄', en: 'Scheduled copy' }, sub: { zh: 'batch 或 CDC', en: 'batch or CDC' }, kind: 'ingest', note: { zh: '每晚全量、每小時增量，或者 CDC 連續抄變更。重點係唔好加重源頭負擔。', en: 'Nightly full loads, hourly increments, or CDC copying changes continuously. The point is not to add load to the source.' } },
          ] },
          { label: { zh: '平台', en: 'Platform' }, nodes: [
            { id: 'land', label: { zh: '原始層', en: 'Raw layer' }, sub: { zh: '原樣落地', en: 'landed as-is' }, kind: 'store', note: { zh: '先原樣放低，唔好一路攞一路改。咁樣邏輯錯咗可以由原始數據重跑。', en: 'Land it unchanged first; do not transform on the way in. If the logic turns out wrong you can re-run from raw.' } },
          ] },
          { label: { zh: '串流／上載', en: 'Stream / upload' }, nodes: [
            { id: 'push', label: { zh: '源頭主動推', en: 'Source pushes' }, kind: 'ingest', note: { zh: 'Event 入 message queue；檔案上載去物件儲存。要頂得住洪峰同重複。', en: 'Events go onto a message queue; files are uploaded to object storage. Must absorb bursts and duplicates.' } },
          ] },
          { label: { zh: '佢推畀你', en: 'It pushes' }, nodes: [
            { id: 'events', label: { zh: '事件、點擊流', en: 'Events, clickstream' }, sub: { zh: 'App、網站', en: 'app, web' }, kind: 'source', note: { zh: '**擁有者**：產品／工程 team。**形態**：JSON，半結構化。**伏位**：量最大；欄位改得最密；會遲到同重複。', en: '**Owner**: product / engineering. **Shape**: JSON, semi-structured. **Catch**: the highest volume; fields change most often; events arrive late and duplicated.' } },
            { id: 'iot', label: { zh: 'IoT／機器', en: 'IoT / machines' }, sub: { zh: '感應器、POS', en: 'sensors, POS' }, kind: 'source', note: { zh: '**擁有者**：營運／工程（OT）。**形態**：時間序列。**伏位**：裝置斷線後一次過補傳；時鐘唔準；裝置數目以百萬計。', en: '**Owner**: operations / OT engineering. **Shape**: time series. **Catch**: devices go offline then backfill in bursts; clocks drift; device counts in the millions.' } },
            { id: 'docs', label: { zh: '文件', en: 'Documents' }, sub: { zh: 'PDF、錄音、相', en: 'PDF, audio, images' }, kind: 'source', note: { zh: '**擁有者**：最唔清楚，通常散落各部門。**形態**：非結構化。**伏位**：最多個人資料；權限跟文件走，抄出嚟好易甩咗權限。', en: '**Owner**: the least clear, usually scattered across departments. **Shape**: unstructured. **Catch**: the most personal data; permissions belong to the document and are easily lost when it is copied.' } },
          ] },
        ],
        edges: [
          { from: 'sor', to: 'pull', label: 'CDC' }, { from: 'saas', to: 'pull', label: 'API' }, { from: 'third', to: 'pull', label: { zh: '檔案', en: 'files' } },
          { from: 'pull', to: 'land', animated: true }, { from: 'push', to: 'land', animated: true },
          { from: 'events', to: 'push' }, { from: 'iot', to: 'push' }, { from: 'docs', to: 'push' },
        ],
        caption: { zh: '分法係簡化：SaaS 都可以用 webhook 推，event 都可以 batch 攞。重點係每類源頭有自己嘅擁有者同伏位。[!conv]', en: 'The split is a simplification: SaaS can push through webhooks and events can be collected in batches. The point is that each kind has its own owner and its own catch. [!conv]' },
      },
      example: {
        zh: '一間保險公司處理一宗車險索償 [!illus]：保單同賠付金額喺保單系統（系統紀錄）；報案紀錄喺 CRM（SaaS）；客人喺 App 上載相嘅動作係 event；車上嘅 telematics 盒記錄撞擊前嘅車速（IoT）；車房報價單同現場相係文件；天氣同維修價格指數係第三方。一宗索償，六類源頭齊晒。',
        en: 'An insurer handling one motor claim [!illus]: the policy and the payout live in the policy system (system of record); the first notice of loss is in the CRM (SaaS); the customer uploading photos in the app generates events; the telematics box recorded speed before impact (IoT); the garage quotation and scene photos are documents; weather and repair-price indices are third party. One claim, all six kinds.',
      },
      why: {
        zh: '因為**源頭決定成個項目嘅難度同時間表**。一個 POC 用乾淨嘅 CSV 兩星期做完，上生產要接主機同三個 SaaS 就變六個月。識得一開始就問源頭，係有經驗同冇經驗嘅分別。',
        en: 'Because **the sources set the difficulty and the timeline of the whole project**. A proof of concept on a clean CSV takes two weeks; production needs a mainframe and three SaaS systems and takes six months. Asking about sources first is what separates experienced from inexperienced.',
      },
      relates: [
        { label: { zh: '攝取', en: 'Ingestion' }, note: { zh: '每類源頭對應一種攝取模式：CDC、API 增量、串流、檔案。', en: 'Each kind of source maps to an ingestion pattern: CDC, incremental API pulls, streaming, files.' }, href: '/gcp/foundations/pipelines/' },
        { label: { zh: '數據形態', en: 'Data shape' }, note: { zh: '系統紀錄多數結構化，event 半結構化，文件非結構化。見下一節。', en: 'Systems of record are mostly structured, events semi-structured, documents unstructured. See the next section.' } },
        { label: { zh: '管治', en: 'Governance' }, note: { zh: '擁有權同個人資料分類要喺源頭就定，唔係落咗平台先補。', en: 'Ownership and personal-data classification are set at the source, not patched on after landing.' }, href: '/gcp/foundations/governance/' },
      ],
      misconceptions: [
        { wrong: { zh: '「直接連去生產數據庫讀就得，最簡單。」', en: '"Just connect to the production database and read; that is simplest."' }, right: { zh: '分析查詢會同交易搶 CPU、I/O 同 lock，亦令你綁死咗對方嘅表結構。正路係讀 replica 或者用 CDC 讀 log：對主庫幾乎冇額外負擔。', en: 'Analytical queries compete with transactions for CPU, I/O and locks, and couple you to the other team\'s table design. The proper routes are a read replica or log-based CDC, which add almost no load to the primary.' } },
        { wrong: { zh: '「SaaS 入面嘅數據係我哋嘅，隨時攞得返。」', en: '"The data in our SaaS is ours and we can get it any time."' }, right: { zh: '法律上係你嘅，但技術上要經廠商 API：有 rate limit、有啲物件攞唔到歷史、bulk export 可能要另外畀錢。合約同 API 能力要一早睇。', en: 'Legally yes; technically it comes through the vendor\'s API: rate limits, objects with no retrievable history, bulk export that may cost extra. Check the contract and the API capability early.' } },
        { wrong: { zh: '「System of record 即係最準嘅數據。」', en: '"The system of record has the most accurate data."' }, right: { zh: '佢係**有話事權**，唔一定乾淨。核心銀行嘅餘額一定啱，但入面嘅客戶地址可以十年冇更新。「話事權」係逐個欄位計，唔係逐個系統計。', en: 'It is **authoritative**, not necessarily clean. Core banking is right about the balance, while the customer address in it may be ten years stale. Authority is per field, not per system.' } },
      ],
      levels: {
        l100: { zh: '企業嘅數據散落喺六類地方：核心系統、SaaS、App 事件、機器、文件同外面買返嚟嘅數。每類有唔同擁有人同攞法，所以「接數」係數據項目最花時間嘅部分。', en: 'Enterprise data is spread over six kinds of place: core systems, SaaS, app events, machines, documents and bought-in data. Each has a different owner and extraction method, which is why "connecting the data" is the slowest part of a data project.' },
        l200: {
          zh: '按兩條軸睇每個源頭：\n\n- **可變性**：系統紀錄嘅行會被**更新**（餘額會變），所以要捕捉變更（CDC）；event 同 IoT 係**只加唔改**（append-only），攞新嘅就得。\n- **推定拉**：數據庫同 SaaS 通常你去拉；event 同 IoT 係源頭推，你要有地方接（queue）而且頂得住洪峰。\n\n取捨：拉得愈密，數據愈新鮮，但源頭負擔同 API 費用愈高。',
          en: 'Look at each source on two axes:\n\n- **Mutability**: rows in a system of record are **updated** (a balance changes), so you must capture changes (CDC); events and IoT are **append-only**, so you only collect what is new.\n- **Push or pull**: databases and SaaS are usually pulled; events and IoT are pushed, so you need somewhere to receive them (a queue) that absorbs bursts.\n\nTrade-off: the more often you pull, the fresher the data but the higher the load on the source and the API bill.',
        },
        l300: {
          zh: '實戰細節：\n\n- **CDC 讀嘅係數據庫嘅 transaction log**（Postgres 嘅 WAL、MySQL 嘅 binlog、Oracle 嘅 redo log），所以見到每一次 insert／update／delete，連刪除都捕捉到；按時間戳增量拉係見唔到硬刪除嘅。\n- **初始載入加持續同步**要無縫駁埋，否則中間嗰段會漏或者重。\n- **Event 嘅 delivery 保證**通常係 at-least-once，下游要去重（用 event ID）。\n- **身份對齊（entity resolution）**：五個系統五個客戶 ID，要有一張對照表或者 MDM；呢個係業務問題多過技術問題。\n- **主機**：好多亞洲銀行同保險公司嘅系統紀錄仲係 mainframe（Db2、VSAM、EBCDIC 編碼），抽數工具同人才都稀有。[!conv]',
          en: 'Field details:\n\n- **CDC reads the database\'s transaction log** (the WAL in Postgres, the binlog in MySQL, the redo log in Oracle), so it sees every insert, update and delete; timestamp-based incremental pulls cannot see hard deletes.\n- **Initial load plus ongoing sync** must join seamlessly or the gap is lost or duplicated.\n- **Event delivery** is usually at-least-once, so downstream must deduplicate (by event ID).\n- **Entity resolution**: five systems, five customer IDs; you need a cross-reference table or MDM, and that is more a business problem than a technical one.\n- **Mainframes**: many Asian banks and insurers still run systems of record on mainframes (Db2, VSAM, EBCDIC encoding), where extraction tools and skills are scarce. [!conv]',
        },
      },
      money: {
        partner: { zh: '「接源頭」係 SI 最穩定嘅人日來源，亦係估價最易錯嘅地方：源頭數目同種類（尤其主機同自訂 SaaS）係 SOW 嘅主要成本驅動因素。[!conv]', en: 'Connecting sources is an SI\'s steadiest source of person-days and the easiest place to misprice: the number and kind of sources (mainframes and customised SaaS above all) are the main cost drivers of the SOW. [!conv]' },
      },
      say: 'Before we talk about the platform, I want to know the sources: which systems of record, which SaaS, how much event data, and who owns each. That list, more than the target architecture, decides how long this takes.',
      check: {
        q: { zh: '客人想每 5 分鐘同步核心銀行嘅戶口表去分析平台，而且要捕捉到「已刪除」嘅戶口。邊個方法最啱？', en: 'A customer wants the core-banking accounts table synchronised to the analytical platform every 5 minutes, including deleted accounts. Which approach fits best?' },
        options: [
          { zh: '每 5 分鐘對主庫跑 SELECT * 全表抄一次', en: 'Run SELECT * against the primary every 5 minutes and copy the whole table' },
          { zh: '按 updated_at 時間戳每 5 分鐘拉有改動嘅行', en: 'Pull rows changed since the last run using an updated_at timestamp' },
          { zh: '用 log-based CDC 讀數據庫嘅 transaction log', en: 'Use log-based CDC reading the database\'s transaction log' },
          { zh: '叫應用 team 每次改動都 call 你個 API', en: 'Ask the application team to call your API on every change' },
        ],
        answer: 2,
        explain: { zh: '全表抄會壓死主庫；時間戳增量見唔到硬刪除（行都冇咗，邊有 updated_at）；改應用程式係最難攞到批准嘅方案。Log-based CDC 讀嘅係數據庫本身寫嘅 log，刪除都見到，對主庫負擔最細。', en: 'Full copies crush the primary; timestamp increments cannot see hard deletes (the row is gone, so there is no updated_at); changing the application is the hardest option to get approved. Log-based CDC reads the log the database already writes, sees deletes, and adds the least load.' },
      },
    } },
    { t: 'matrix', m: {
      title: { zh: '六類源頭一覽', en: 'The six kinds of source at a glance' },
      cols: [{ zh: '源頭', en: 'Source' }, { zh: '典型例子', en: 'Typical examples' }, { zh: '形態', en: 'Shape' }, { zh: '量同節奏', en: 'Volume and rhythm' }, { zh: '最常見嘅伏', en: 'The usual catch' }],
      rows: [
        { head: { zh: '系統紀錄', en: 'Systems of record' }, cells: [{ zh: '核心銀行、保單系統、ERP、訂單系統', en: 'Core banking, policy admin, ERP, order management' }, { zh: '結構化（關聯式表）', en: 'Structured (relational tables)' }, { zh: '行會被更新；量中等，價值最高', en: 'Rows are updated; moderate volume, highest value' }, { zh: '唔可以加負擔；主機；schema 改動', en: 'No extra load allowed; mainframes; schema changes' }] },
        { head: 'SaaS', cells: ['Salesforce, Workday, ServiceNow, SAP SuccessFactors', { zh: '結構化，經 API 變 JSON', en: 'Structured, delivered as JSON via API' }, { zh: '量細至中；增量拉', en: 'Small to medium; incremental pulls' }, { zh: 'Rate limit、自訂欄位', en: 'Rate limits, custom fields' }] },
        { head: { zh: '事件／點擊流', en: 'Events / clickstream' }, cells: [{ zh: 'App 動作、網頁瀏覽、支付 event', en: 'App actions, page views, payment events' }, { zh: '半結構化（JSON）', en: 'Semi-structured (JSON)' }, { zh: '量最大；連續；只加唔改', en: 'Highest volume; continuous; append-only' }, { zh: '重複、遲到、欄位漂移', en: 'Duplicates, late arrival, field drift' }] },
        { head: { zh: 'IoT／機器', en: 'IoT / machines' }, cells: [{ zh: '感應器、POS、ATM、telematics', en: 'Sensors, POS, ATMs, telematics' }, { zh: '時間序列', en: 'Time series' }, { zh: '連續，斷線後補傳', en: 'Continuous, backfilled after outages' }, { zh: '時鐘唔準、裝置數量', en: 'Clock drift, device counts' }] },
        { head: { zh: '文件', en: 'Documents' }, cells: [{ zh: '合約、索償表、電郵、錄音', en: 'Contracts, claim forms, email, recordings' }, { zh: '非結構化', en: 'Unstructured' }, { zh: '按 byte 計好大，按件數計細', en: 'Large in bytes, small in count' }, { zh: '個人資料、權限', en: 'Personal data, permissions' }] },
        { head: { zh: '第三方', en: 'Third party' }, cells: [{ zh: '信貸資料、市場數據、天氣', en: 'Credit bureau, market data, weather' }, { zh: '乜都有', en: 'Anything' }, { zh: '跟合約：每日檔案或 API', en: 'Per contract: daily files or API' }, { zh: '牌照限制、格式變更', en: 'Licence limits, format changes' }] },
      ],
      caption: { zh: '例子入面嘅廠商名只係說明類別。[!conv]', en: 'Vendor names only illustrate the category. [!conv]' },
    } },

    { t: 'h', id: 'datatypes', text: { zh: '3 · 結構化、半結構化、非結構化', en: '3 · Structured, semi-structured and unstructured' } },
    { t: 'concept', c: {
      id: 'data-shapes',
      title: { zh: '三種數據形態', en: 'Structured vs semi-structured vs unstructured data' },
      en: 'Structured vs semi-structured vs unstructured',
      oneLine: { zh: '分別在於**結構（schema）擺喺邊**：喺數據庫度預先定死、跟住每筆數據行、定係根本冇。', en: 'The difference is **where the structure (schema) lives**: fixed in the database in advance, travelling with each record, or absent altogether.' },
      plain: {
        zh: '- **[[structured-data|結構化]]**：固定欄位同類型嘅表。[[schema|Schema]] 喺寫入之前已經定好，唔啱格式就寫唔入（schema-on-write）。\n- **[[semi-structured-data|半結構化]]**：JSON、XML、Avro、log。每筆數據自己帶住欄名，可以巢狀、可以有可以冇。讀嘅時候先解釋（[[schema-on-read|schema-on-read]]）。\n- **[[unstructured-data|非結構化]]**：文字、PDF、相、錄音、影片。對電腦嚟講只係一串 byte，要靠 OCR、語音轉文字、[[embedding|embedding]] 或者 LLM 先抽到意思。',
        en: '- **[[structured-data|Structured]]**: tables with fixed columns and types. The [[schema|schema]] is defined before writing, and data that does not fit is rejected (schema-on-write).\n- **[[semi-structured-data|Semi-structured]]**: JSON, XML, Avro, logs. Each record carries its own field names and can nest or omit fields. It is interpreted when read ([[schema-on-read|schema-on-read]]).\n- **[[unstructured-data|Unstructured]]**: text, PDFs, images, audio, video. To a computer it is a string of bytes; OCR, speech-to-text, [[embedding|embeddings]] or an LLM are needed to extract meaning.',
      },
      analogy: {
        zh: '結構化似報稅表：每格有固定意思，填錯格會被退回。半結構化似一封有標題嘅電郵：有「收件人」「主旨」呢啲標籤，但內容自由。非結構化似一段電話錄音：乜都喺入面，但要有人聽完先知。\n\n**比喻喺邊度唔啱**：三者唔係三個箱。JSON 可以放入表嘅一欄；相片有結構化嘅 metadata（拍攝時間、GPS）；Parquet 檔係半結構化格式裝住結構化數據。',
        en: 'Structured is a tax form: each box has a fixed meaning and a misfiled entry is rejected. Semi-structured is an email with headers: labelled "To" and "Subject" but free in content. Unstructured is a phone recording: everything is in there, but someone has to listen.\n\n**Where the analogy breaks**: these are not three boxes. JSON can sit in one column of a table; a photo has structured metadata (time, GPS); a Parquet file is a semi-structured format holding structured data.',
      },
      bridge: {
        zh: '你日日都掂晒三種：Postgres 表（結構化）、API 嘅 JSON payload（半結構化）、掟入 RAG pipeline 嘅 PDF（非結構化）。Function calling／structured output 其實就係**叫 LLM 將非結構化變返結構化**。而 vector store 係非結構化數據嘅索引：embedding 係機器畀佢嘅「結構」。',
        en: 'You touch all three daily: Postgres tables (structured), JSON API payloads (semi-structured), PDFs fed to a RAG pipeline (unstructured). Function calling and structured output are in effect **asking an LLM to turn unstructured into structured**. And a vector store is an index over unstructured data: the embedding is the structure a machine gives it.',
      },
      widget: 'foundations/datatypes',
      example: {
        zh: '一間保險公司嘅索償 [!illus]：賠付金額同保單號係結構化，用嚟計準備金同報監管；App 上載 event 係半結構化，用嚟睇客人喺邊一步放棄；理賠師嘅筆記同現場相係非結構化，以前冇人分析，而家 LLM 可以抽出「疑似重複索償」嘅訊號。**AI 嘅新價值主要嚟自第三類。**',
        en: 'An insurer\'s claim [!illus]: the payout and policy number are structured, used for reserving and regulatory returns; app upload events are semi-structured, used to see where customers abandon the flow; adjuster notes and scene photos are unstructured, previously unanalysed, from which an LLM can now extract signals of suspected duplicate claims. **Most of the new value from AI comes from the third kind.**',
      },
      why: {
        zh: '因為形態決定咗**放喺邊、點查、幾錢、點管**。結構化入表用 SQL；半結構化可以入湖或者表嘅 JSON 欄；非結構化入物件儲存，再用 AI 處理。以前嘅數據平台只照顧第一類，所以大部分企業數據其實從來冇被分析過（常見講法係八成左右係非結構化，但呢個係流傳嘅估算，唔係量度出嚟嘅數 [!conv]）。',
        en: 'Because shape decides **where it lives, how it is queried, what it costs and how it is governed**. Structured goes into tables and SQL; semi-structured into a lake or a JSON column; unstructured into object storage and then through AI. Older data platforms served only the first kind, so most enterprise data has never been analysed (the commonly repeated figure is around 80% unstructured, but that is a circulated estimate, not a measurement [!conv]).',
      },
      relates: [
        { label: { zh: '關聯式對 NoSQL', en: 'Relational vs NoSQL' }, note: { zh: '關聯式數據庫裝結構化；文件數據庫（document database）天生裝半結構化。', en: 'Relational databases hold structured data; document databases natively hold semi-structured data.' }, href: '/gcp/foundations/databases/#relational-vs-nosql' },
        { label: { zh: '數據湖同湖倉', en: 'Lake and lakehouse' }, note: { zh: '湖嘅出現就係為咗平平地裝後兩類；湖倉想三類都喺同一處管。', en: 'The lake exists to hold the latter two cheaply; the lakehouse wants all three governed in one place.' }, href: '/gcp/foundations/storage/' },
        { label: 'RAG', note: { zh: '將非結構化文件變成可以檢索嘅 chunk 同 embedding。', en: 'Turns unstructured documents into retrievable chunks and embeddings.' }, href: '/gcp/ai/rag-agents/' },
      ],
      misconceptions: [
        { wrong: { zh: '「半結構化即係冇 schema。」', en: '"Semi-structured means there is no schema."' }, right: { zh: 'Schema 一定存在，只係由數據庫搬咗去**讀嘅人個腦同程式入面**。寫嗰陣冇人把關，讀嗰陣就要逐個處理缺欄、改名同類型唔同。成本冇消失，只係延後同分散咗。', en: 'A schema always exists; it has moved from the database into **the reader\'s head and code**. With no gatekeeper at write time, every reader must handle missing fields, renames and type changes. The cost is deferred and spread, not removed.' } },
        { wrong: { zh: '「有咗 LLM，非結構化數據就即刻用得。」', en: '"With LLMs, unstructured data is immediately usable."' }, right: { zh: 'LLM 令抽取變得可行，但結果係機率性嘅，要驗證；每份文件過一次模型要錢同時間；最難嘅仲係權限：一份文件邊個可以睇，抄入 vector store 之後好易冇咗。', en: 'LLMs make extraction feasible, but the output is probabilistic and needs validation; every document through a model costs money and time; and the hardest part remains permissions: who may see a document is easily lost once it is copied into a vector store.' } },
        { wrong: { zh: '「結構化數據係舊時代嘅嘢。」', en: '"Structured data is the old world."' }, right: { zh: '錢、存貨、合約義務永遠要結構化同準確。AI agent 要落單、退款、查餘額，最後都係讀寫結構化嘅系統紀錄。', en: 'Money, inventory and contractual obligations will always need to be structured and exact. An AI agent that places an order, issues a refund or checks a balance ends up reading and writing structured systems of record.' } },
      ],
      levels: {
        l100: { zh: '數據有三種形態：表（結構化）、JSON 呢類帶標籤嘅紀錄（半結構化）、文件同媒體（非結構化）。頭一種最易分析，最後一種最多亦最少被用，而 AI 正正係打開佢嘅工具。', en: 'Data comes in three shapes: tables (structured), labelled records like JSON (semi-structured), and documents and media (unstructured). The first is easiest to analyse; the last is the most plentiful and least used, and AI is the tool that opens it.' },
        l200: {
          zh: '核心取捨係 **schema-on-write 對 schema-on-read**：\n\n- **Schema-on-write**（表）：寫入時驗證。寫嘅人辛苦，讀嘅人舒服；改結構要 migration。\n- **Schema-on-read**（JSON 檔、湖）：乜都收，讀時先解釋。寫嘅人舒服、靈活，讀嘅人辛苦；質素問題延後先爆。\n\n常見做法係兩樣都要：原始 event 原樣落地（靈活、可重跑），再轉換成有固定 schema 嘅表畀分析用（可信）。',
          en: 'The core trade-off is **schema-on-write against schema-on-read**:\n\n- **Schema-on-write** (tables): validated when written. Hard on the writer, easy on the reader; changing shape needs a migration.\n- **Schema-on-read** (JSON files, lakes): accept anything, interpret on read. Easy and flexible for the writer, hard on the reader; quality problems surface later.\n\nCommon practice is both: land raw events unchanged (flexible, replayable), then transform them into fixed-schema tables for analysis (trusted).',
        },
        l300: {
          zh: '- **現代引擎模糊咗界線**：分析型數據庫可以將 JSON 欄內部拆成列式子欄嚟儲，查巢狀欄位唔使掃成個 JSON；巢狀同重複欄位（STRUCT／ARRAY）可以原生表達「一張單多件貨」而唔使 join。\n- **Schema 演變**：Avro、Protobuf 加 schema registry 令半結構化 event 有合約，規定點樣改先叫向後相容（加可選欄得，改類型唔得）。\n- **檔案格式**：Parquet／ORC 係自帶 schema 嘅列式檔；CSV 冇類型；JSON 冇固定欄。揀格式直接影響掃描成本。\n- **非結構化嘅 metadata 係結構化嘅**：檔名、擁有人、ACL、建立時間。管治同檢索其實靠呢層；抄文件時甩咗 ACL 係 RAG 項目最常見嘅資料外洩路徑。[!conv]\n- **抽取嘅故障模式**：OCR 錯一個數字、LLM 抽錯日期格式，錯誤會靜靜地流入結構化表。要抽樣人手覆核同保留返原文連結。',
          en: '- **Modern engines blur the line**: analytical databases can shred a JSON column into columnar sub-fields internally so a nested field is read without scanning the whole document; nested and repeated fields (STRUCT / ARRAY) natively express "one order, many items" without a join.\n- **Schema evolution**: Avro or Protobuf with a schema registry give semi-structured events a contract and define which changes are backward compatible (adding an optional field is, changing a type is not).\n- **File formats**: Parquet and ORC are columnar files that carry their schema; CSV has no types; JSON has no fixed fields. The choice directly drives scan cost.\n- **Unstructured data has structured metadata**: file name, owner, ACL, creation time. Governance and retrieval rely on that layer; dropping ACLs when copying documents is the most common leak path in RAG projects. [!conv]\n- **Extraction failure mode**: OCR misreads a digit or an LLM misparses a date, and the error flows silently into a structured table. Sample for human review and keep a link to the original.',
        },
      },
      say: 'Structured data tells you what happened, semi-structured data tells you how it happened step by step, and unstructured data is usually the only place that tells you why. Most enterprises have only ever analysed the first.',
      check: {
        q: { zh: 'App team 每兩星期就加新嘅 event 欄位。分析 team 投訴 dashboard 成日爛。最好嘅做法係：', en: 'The app team adds new event fields every two weeks. The analytics team complains that dashboards keep breaking. The best approach is:' },
        options: [
          { zh: '禁止 App team 加欄位', en: 'Forbid the app team from adding fields' },
          { zh: '將所有 event 當一大欄文字儲起，用嗰陣先用 LLM 解讀', en: 'Store every event as one big text column and interpret it with an LLM when needed' },
          { zh: '原始 event 原樣落地，另外有一層轉換將佢變成固定 schema 嘅表，再加 schema 合約規定點改先叫相容', en: 'Land raw events unchanged, add a transformation layer that turns them into fixed-schema tables, and agree a schema contract defining compatible changes' },
          { zh: '改用關聯式表直接接 event，欄位唔啱就拒收', en: 'Ingest events straight into relational tables and reject anything that does not fit' },
        ],
        answer: 2,
        explain: { zh: '禁止改動會拖慢產品；拒收會漏數；用 LLM 解讀每個 event 又貴又唔穩定。原始層保留靈活同可重跑，轉換層畀分析一個穩定介面，合約令「加可選欄」唔會整爛下游。', en: 'Forbidding change slows the product; rejecting records loses data; reading every event with an LLM is expensive and unstable. The raw layer keeps flexibility and replay, the transformed layer gives analytics a stable interface, and the contract makes "add an optional field" safe for downstream.' },
      },
    } },

    { t: 'h', id: 'module-map', text: { zh: '模組 1 其餘幾章喺地圖邊度', en: 'Where the rest of Module 1 sits on the map' } },
    { t: 'p', body: { zh: '跟住五章，每章放大地圖嘅一部分。顏色同上面張圖一樣。', en: 'The next five chapters each zoom into one part of the map. The colours match the map above.' } },
    { t: 'cards', cols: 3, items: [
      { kind: 'store', tag: { zh: '第 2 章 · 儲存（引擎）', en: 'Chapter 2 · Storage (engines)' }, title: { zh: '數據庫', en: 'Databases' }, body: { zh: '點解營運同分析要用唔同數據庫：OLTP 對 OLAP、行式對列式、關聯式對 NoSQL、SQL 基本功。\n\n[去第 2 章](/gcp/foundations/databases/)', en: 'Why serving and analysis need different databases: OLTP vs OLAP, row vs column, relational vs NoSQL, SQL basics.\n\n[Go to chapter 2](/gcp/foundations/databases/)' } },
      { kind: 'store', tag: { zh: '第 3 章 · 儲存（架構）', en: 'Chapter 3 · Storage (architecture)' }, title: { zh: '倉、湖、湖倉', en: 'Warehouse, lake, lakehouse' }, body: { zh: '分析用嘅數據放喺邊：數據倉、數據湖、湖倉，同埋 Iceberg 呢類開放表格式點解重要。\n\n[去第 3 章](/gcp/foundations/storage/)', en: 'Where analytical data lives: warehouse, lake, lakehouse, and why open table formats such as Iceberg matter.\n\n[Go to chapter 3](/gcp/foundations/storage/)' } },
      { kind: 'ingest', tag: { zh: '第 4 章 · 攝取 + 轉換', en: 'Chapter 4 · Ingestion + Transformation' }, title: { zh: '數據管道', en: 'Pipelines' }, body: { zh: '數據點樣由源頭去到平台再變成可信嘅表：batch 對 streaming、CDC、ETL 對 ELT、編排。\n\n[去第 4 章](/gcp/foundations/pipelines/)', en: 'How data gets from sources to the platform and becomes trusted tables: batch vs streaming, CDC, ETL vs ELT, orchestration.\n\n[Go to chapter 4](/gcp/foundations/pipelines/)' } },
      { kind: 'neutral', tag: { zh: '第 5 章 · 橫跨所有階段', en: 'Chapter 5 · Under every stage' }, title: { zh: '分佈式系統', en: 'Distributed systems' }, body: { zh: '一部機裝唔晒之後嘅物理定律：ACID、擴展、複製、一致性。解釋點解唔同數據庫有唔同限制。\n\n[去第 5 章](/gcp/foundations/distributed/)', en: 'The physics once one machine is not enough: ACID, scaling, replication, consistency. Explains why different databases have different limits.\n\n[Go to chapter 5](/gcp/foundations/distributed/)' } },
      { kind: 'gov', tag: { zh: '第 6 章 · 管治', en: 'Chapter 6 · Governance' }, title: { zh: '管治', en: 'Governance' }, body: { zh: '墊喺成幅地圖下面嗰層：目錄、血緣、質量、權限、數據主權。受監管行業嘅入場券。\n\n[去第 6 章](/gcp/foundations/governance/)', en: 'The layer under the whole map: catalog, lineage, quality, access, sovereignty. The entry ticket in regulated industries.\n\n[Go to chapter 6](/gcp/foundations/governance/)' } },
      { kind: 'analytics', tag: { zh: '模組 2 之後', en: 'From Module 2 on' }, title: { zh: '分析、AI、應用', en: 'Analytics, AI, Applications' }, body: { zh: '地圖右邊三格喺產品同 AI 模組先詳細講。到時你會見到每個 Google 產品都可以放返入呢七格其中一格。\n\n[去產品地圖](/gcp/products/map/)', en: 'The three boxes on the right are covered in the product and AI modules. There you will see that every Google product drops into one of these seven boxes.\n\n[Go to the product map](/gcp/products/map/)' } },
    ] },
    { t: 'say', audience: { zh: '同客人 CIO 開場', en: 'Opening with a customer CIO' },
      en: 'I think about your data estate in seven stages: sources, ingestion, storage, transformation, analytics, AI and the applications that act on it, with governance under all of them. Tell me which stage hurts most today, and I will tell you where I think the real constraint is. It is usually one or two stages to the left of where the pain shows up.',
      zh: '我會用七個階段睇你哋嘅數據：數據源、攝取、儲存、轉換、分析、AI，同埋最後落地嘅業務應用，下面墊住管治。話我知而家邊一段最痛，我再講我認為真正嘅樽頸喺邊。通常係喺痛點左邊一至兩格。' },

    { t: 'quiz', id: 'quiz:foundations/landscape', title: { zh: '章節測驗：全景', en: 'Chapter quiz: the landscape' }, questions: [
      {
        q: { zh: '一間零售商嘅 GenAI 客服 demo 好成功，但六個月後仲未上線。最可能卡喺七個階段嘅邊度？', en: 'A retailer\'s GenAI service demo was a success, yet six months later it is still not live. Where in the seven stages is it most likely stuck?' },
        options: [{ zh: 'AI 階段：模型唔夠叻', en: 'The AI stage: the model is not good enough' }, { zh: '數據源、攝取同管治：攞唔到訂單同客戶數據，或者權限未批', en: 'Sources, ingestion and governance: order and customer data cannot be reached, or access is not approved' }, { zh: '應用階段：UI 未設計好', en: 'The application stage: the UI is not designed' }, { zh: '分析階段：dashboard 未做', en: 'The analytics stage: the dashboards are missing' }],
        answer: 1,
        explain: { zh: 'Demo 用樣本數據，所以證明到模型得。上生產要接真實系統紀錄同過合規，呢啲喺地圖左邊同底層。「痛喺右邊，樽頸喺左邊」係最常見嘅模式。[!conv]', en: 'A demo runs on sample data, which proves the model works. Production needs real systems of record and compliance sign-off, which sit on the left and underneath. "Pain on the right, constraint on the left" is the usual pattern. [!conv]' },
      },
      {
        q: { zh: '邊一個最貼近「system of record」嘅意思？', en: 'Which best matches the meaning of "system of record"?' },
        options: [{ zh: '公司入面數據最乾淨嘅系統', en: 'The system with the cleanest data in the company' }, { zh: '數據倉，因為所有數據都喺度', en: 'The data warehouse, because all the data is there' }, { zh: '對某樣事實有最終話事權嘅系統，例如核心銀行對戶口餘額', en: 'The system with final authority over a given fact, such as core banking for account balances' }, { zh: '最新嗰個系統', en: 'The newest system' }],
        answer: 2,
        explain: { zh: '話事權係逐樣事實計。數據倉裝嘅係**副本**：兩邊唔同嗰陣，以系統紀錄為準。', en: 'Authority is per fact. The warehouse holds **copies**: when the two disagree, the system of record wins.' },
      },
      {
        q: { zh: '客人話想「即時」分析。喺答應之前，你最應該先問乜？', en: 'A customer says they want "real-time" analytics. What should you ask before agreeing?' },
        options: [{ zh: '你哋用邊個牌子嘅數據庫？', en: 'Which brand of database do you use?' }, { zh: '邊個決定需要數據新鮮到秒級，定係 15 分鐘、一個鐘都得？因為成本同複雜度差好遠', en: 'Which decision needs data fresh to the second, and would 15 minutes or an hour do? The cost and complexity differ greatly' }, { zh: '你哋有幾多個 dashboard？', en: 'How many dashboards do you have?' }, { zh: '預算有幾多？', en: 'What is the budget?' }],
        answer: 1,
        explain: { zh: '新鮮度係攝取階段最主要嘅成本槓桿。欺詐攔截真係要毫秒；管理層報表好少需要。由**決定**倒推新鮮度，而唔係由技術出發。', en: 'Freshness is the main cost lever of the ingestion stage. Fraud interception really needs milliseconds; management reporting rarely does. Work back from the **decision** to the freshness, not forward from the technology.' },
      },
      {
        q: { zh: '一個客服中心有五年通話錄音，想知「客人點解退保」。呢啲數據屬於邊類，第一步要做乜？', en: 'A contact centre has five years of call recordings and wants to know "why do customers cancel?". What kind of data is this and what is the first step?' },
        options: [{ zh: '結構化；直接寫 SQL', en: 'Structured; write SQL directly' }, { zh: '半結構化；解析 JSON', en: 'Semi-structured; parse the JSON' }, { zh: '非結構化；先語音轉文字，再用 LLM 抽取原因分類，然後先可以統計', en: 'Unstructured; transcribe speech to text, then extract reason categories with an LLM, and only then count' }, { zh: '非結構化；所以分析唔到', en: 'Unstructured; therefore it cannot be analysed' }],
        answer: 2,
        explain: { zh: '非結構化數據要先抽取成結構化（原因分類、情緒、產品）先可以聚合。留意錄音有大量個人資料，管治要同步做。', en: 'Unstructured data must be extracted into structure (reason category, sentiment, product) before it can be aggregated. Recordings are full of personal data, so governance has to move in step.' },
      },
      {
        q: { zh: '邊個講法最準確形容 schema-on-read？', en: 'Which statement most accurately describes schema-on-read?' },
        options: [{ zh: '數據冇 schema', en: 'The data has no schema' }, { zh: '寫入時乜都收，結構喺讀嘅時候先套上去；靈活，但驗證嘅工夫由寫嘅人轉咗去讀嘅人', en: 'Anything is accepted on write and structure is applied when reading; flexible, but the validation work moves from writer to reader' }, { zh: '讀數據嘅速度比較快', en: 'Reads are faster' }, { zh: '只適用於圖片', en: 'It applies only to images' }],
        answer: 1,
        explain: { zh: '成本冇消失，只係搬咗位同延後。所以好多架構會原樣落地之後，再轉成固定 schema 嘅表。', en: 'The cost does not vanish; it moves and is deferred. That is why many architectures land data raw and then transform it into fixed-schema tables.' },
      },
      {
        q: { zh: '一間 SI 報價做數據平台項目，POC 用客人提供嘅 CSV 樣本兩星期做完。估生產項目工作量時，邊個因素最可能令估算錯得最離譜？', en: 'An SI is pricing a data-platform project after a two-week POC on CSV samples from the customer. Which factor is most likely to wreck the production estimate?' },
        options: [{ zh: 'Dashboard 嘅數目', en: 'The number of dashboards' }, { zh: '真實數據源嘅數目同種類（主機、SaaS API、event），同埋邊個擁有佢哋', en: 'The number and kind of real sources (mainframe, SaaS APIs, events) and who owns them' }, { zh: '雲區域嘅選擇', en: 'The choice of cloud region' }, { zh: '用邊種程式語言', en: 'The programming language' }],
        answer: 1,
        explain: { zh: 'CSV 樣本跳過咗成個「數據源 + 攝取」階段。接主機、處理 SaaS rate limit、等其他 team 批權限，先係時間同成本嘅主要來源。[!conv]', en: 'A CSV sample skips the whole "sources + ingestion" stage. Connecting a mainframe, working within SaaS rate limits and waiting for other teams to grant access are where the time and money go. [!conv]' },
      },
      {
        q: { zh: '管治喺七階段地圖入面點解畫成墊喺下面嘅一層，而唔係第八個階段？', en: 'Why is governance drawn as a layer under the seven-stage map and not as an eighth stage?' },
        options: [{ zh: '因為佢最唔重要', en: 'Because it matters least' }, { zh: '因為佢喺最後先做', en: 'Because it is done last' }, { zh: '因為每個階段都要做：源頭定擁有權、攝取時遮罩、儲存時分權限、分析同 AI 時審計', en: 'Because every stage must do it: ownership at the source, masking at ingestion, access control in storage, auditing in analytics and AI' }, { zh: '因為佢只關法律部事', en: 'Because it concerns only the legal department' }],
        answer: 2,
        explain: { zh: '當管治係「最後一步」嘅項目，通常喺上線前被合規擋住。佢係橫切面，唔係一站。', en: 'Projects that treat governance as "the last step" are usually stopped by compliance just before go-live. It is a cross-cutting concern, not a station.' },
      },
    ] },

    { t: 'sources', items: [
      { label: 'BigQuery docs: Introduction to loading data (batch, streaming, CDC, transfer and federation as distinct ingestion paths)', url: 'https://docs.cloud.google.com/bigquery/docs/loading-data', date: '2026-12-12' },
      { label: 'BigQuery docs: Overview of BigQuery storage (columnar storage, separation of storage and compute)', url: 'https://docs.cloud.google.com/bigquery/docs/storage_overview', date: '2026-12-12' },
      { label: 'BigQuery docs: Cloud SQL federated queries (point analytical reads at a read replica, not the primary)', url: 'https://docs.cloud.google.com/bigquery/docs/cloud-sql-federated-queries', date: '2026-12-12' },
    ] },
  ],
};
