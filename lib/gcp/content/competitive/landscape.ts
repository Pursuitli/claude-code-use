import type { Chapter } from '../../types';

export const chapter: Chapter = {
  id: 'competitive/landscape',
  title: { zh: '產品對照與比較矩陣', en: 'Product equivalence and comparison matrices' },
  summary: {
    zh: '七個 vendor、三種物種、七層堆疊。呢章唔係幫 Google 賣廣告：先睇清楚邊個喺邊一層同邊個競爭、邊個同時係客又係 competitor，再用真實價目同有日期嘅市場數字，將每個 vendor 嘅強弱逐格寫出嚟。',
    en: 'Seven vendors, three species, seven layers. This chapter is not Google advertising: it shows who competes with whom at which layer and who is customer and competitor at once, then uses real list prices and dated market numbers to state each vendor’s strengths and weaknesses cell by cell.',
  },
  minutes: 35,
  outcomes: [
    { zh: '用一張圖講清楚 hyperscaler、獨立 data platform、獨立 model 商三種物種點樣互相依賴又互相競爭', en: 'Explain in one picture how hyperscalers, independent data platforms and standalone model providers depend on and compete with each other' },
    { zh: '聽到任何一個 competitor 產品名，即刻講得出 Google Cloud 嘅對應產品同佢嘅 pricing 單位', en: 'Hear any competitor product name and immediately give the Google Cloud equivalent and its pricing meter' },
    { zh: '引用市場數字嗰陣講得出日期、來源同佢嘅水份', en: 'Quote market numbers with their date, source and caveat' },
    { zh: '為每個 vendor 講出一個真強項、一個真弱點同典型客人', en: 'Name one genuine strength, one genuine weakness and the typical customer for each vendor' },
  ],
  blocks: [
    {
      t: 'p',
      body: {
        zh: '你賣過 OpenAI，所以你已經識呢個市場最重要嘅一課：**同一間公司可以同時係你嘅 vendor、渠道同 competitor**。企業 Data & AI 市場將呢件事放大咗十倍。Databricks 喺 Google Cloud 上面行（係 Google 嘅客），喺 Marketplace 賣（係 partner），同 BigQuery 爭同一個 workload（係 competitor）。面試官想聽嘅唔係「Google 最好」，而係你知道每一層嘅錢點流。',
        en: 'You have sold OpenAI, so you already know this market’s most important lesson: **one company can be your supplier, your channel and your competitor at once**. The enterprise Data & AI market multiplies that by ten. Databricks runs on Google Cloud (a customer), sells in the Marketplace (a partner) and fights BigQuery for the same workload (a competitor). An interviewer does not want to hear that Google is best; they want to hear that you know how money moves at each layer.',
      },
    },

    { t: 'h', id: 'shape', text: { zh: '一、市場形狀：三種物種', en: '1. The shape of the market: three species' } },
    {
      t: 'cards', cols: 3,
      items: [
        {
          kind: 'store', tag: { zh: '物種一', en: 'Species 1' }, title: { zh: 'Hyperscaler：Google Cloud、AWS、Microsoft', en: 'Hyperscalers: Google Cloud, AWS, Microsoft' },
          body: {
            zh: '擁有基建（data 中心、晶片）、data platform 同 AI platform。賺嘅係**usage**（consumption）。佢哋手上有三樣其他人無嘅嘢：客人嘅 commit contract、identity 系統、同 data 所在嘅 object storage。',
            en: 'Own the infrastructure (data centres, chips), a data platform and an AI platform. They earn on **consumption**. They hold three things nobody else does: the customer’s commit contract, the identity system and the object storage where the data sits.',
          },
        },
        {
          kind: 'analytics', tag: { zh: '物種二', en: 'Species 2' }, title: { zh: '獨立 data platform：Databricks、Snowflake', en: 'Data-platform independents: Databricks, Snowflake' },
          body: {
            zh: '無自己嘅雲，**行喺 hyperscaler 上面**。所以佢哋同時係 hyperscaler 嘅大客、Marketplace partner、同 data warehouse 嘅直接 competitor。賣點係「三個雲都一樣」同專注。弱點：雲同 model 兩樣都要畀錢人。',
            en: 'Own no cloud; they **run on the hyperscalers**. So they are at once large hyperscaler customers, Marketplace partners and direct warehouse competitors. Their pitch is sameness across three clouds and focus. Their weakness: they pay others for both cloud and models.',
          },
        },
        {
          kind: 'ai', tag: { zh: '物種三', en: 'Species 3' }, title: { zh: '獨立 model 商：OpenAI、Anthropic', en: 'Standalone model providers: OpenAI, Anthropic' },
          body: {
            zh: '擁有 frontier model 同開發者／知識工作者嘅心。**兩條腿賣**：直銷（API、ChatGPT Enterprise、Claude Enterprise），同經 hyperscaler 轉售。佢哋向上爬緊：agent platform、coding 工具、企業 seat，全部都係 hyperscaler 想要嘅位。',
            en: 'Own the frontier models and the hearts of developers and knowledge workers. They sell **on two legs**: direct (API, ChatGPT Enterprise, Claude Enterprise) and resold through hyperscalers. They are climbing up the stack: agent platforms, coding tools and enterprise seats, all positions the hyperscalers want.',
          },
        },
      ],
    },
    {
      t: 'widget', id: 'competitive/layers',
      title: { zh: '邊個喺邊一層同邊個競爭', en: 'Who competes with whom at which layer' },
      caption: {
        zh: '揀 Google Cloud 做主角，再揀 Databricks、Anthropic 睇下：同一個 vendor 喺唔同層係唔同關係。關係規則寫喺 widget 底，每粒 chip 撳入去有證據。[!fact] 關係來自公開資料；分層方法係作者嘅整理 [!assume]。',
        en: 'Stand in Google Cloud’s position, then try Databricks and Anthropic: the same vendor is a different relationship at different layers. The rule is stated under the widget and each chip opens its evidence. [!fact] The ties are from public sources; the layering itself is the author’s framing [!assume].',
      },
    },
    {
      t: 'callout', kind: 'key', title: { zh: '面試一句講晒', en: 'The one-line version for the interview' },
      body: {
        zh: 'Model 商擁有開發者同知識工作者；hyperscaler 擁有 contract、data 同 compute；**Google 係唯一一個兩邊都齊嘅**：自家晶片（TPU）、自家 frontier model （Gemini 4）、自家 data platform、自家辦公套件。呢個係結構性優勢。但「齊」唔等於「每層都贏」，下面逐層睇。',
        en: 'The labs own the developer and the knowledge worker; the hyperscalers own the contract, the data and the compute; **Google is the only player that is fully both**: its own chips (TPU), frontier models (Gemini 4), data platform and productivity suite. That is a structural advantage. But owning every layer is not the same as winning every layer, as the rest of this chapter shows.',
      },
    },
    {
      t: 'flow',
      d: {
        title: { zh: '一蚊 Snowflake 開支喺 AWS 上面點流（co-opetition 嘅錢路）', en: 'Where one dollar of Snowflake spend on AWS goes (the money path of co-opetition)' },
        cols: [
          { label: { zh: '客人', en: 'Customer' }, nodes: [
            { id: 'cust', label: { zh: '企業客人', en: 'Enterprise buyer' }, sub: { zh: '有 AWS commit', en: 'holds an AWS commit' }, kind: 'source', note: { zh: '客人已經同 AWS 簽咗多年消費承諾（EDP）。未用完嘅 commit 對買家嚟講好似「免費錢」，所以佢會諗：有咩可以攞嚟扣 commit？', en: 'The customer has already signed a multi-year spend commitment with AWS (an EDP). Unspent commit feels like free money to the buyer, so the question becomes: what else can burn it down?' } },
          ] },
          { label: { zh: 'Contract 載體', en: 'Contract vehicle' }, nodes: [
            { id: 'mkt', label: 'AWS Marketplace', sub: { zh: '扣 commit', en: 'burns down commit' }, kind: 'gov', note: { zh: 'Snowflake 每年經 AWS Marketplace 嘅 deal 超過 $3B [!fact]。三個 hyperscaler 都容許 Marketplace 上面嘅 ISV 軟件扣客人嘅 commit；Google 同 Microsoft 公開寫明係 100%。', en: 'Snowflake transacts more than $3B a year through AWS Marketplace [!fact]. All three hyperscalers let ISV software bought on the marketplace burn down the customer’s commit; Google and Microsoft document 100% publicly.' } },
          ] },
          { label: { zh: '賣嘅 platform', en: 'Platform sold' }, nodes: [
            { id: 'snow', label: 'Snowflake', sub: { zh: '收 credit', en: 'bills credits' }, kind: 'analytics', note: { zh: 'Snowflake 收 credit（AWS US East 每 credit $2–4）。佢同 Redshift 爭同一個 workload，但 AWS 嘅 seller 一樣有份數。', en: 'Snowflake bills credits ($2–4 per credit on AWS US East). It fights Redshift for the same workload, yet the AWS seller still gets credit for the deal.' } },
          ] },
          { label: { zh: '底下邊個收錢', en: 'Who gets paid underneath' }, nodes: [
            { id: 'aws', label: { zh: 'AWS compute 同 storage', en: 'AWS compute + storage' }, kind: 'store', note: { zh: 'Snowflake 無自己嘅雲，每個 query 都喺 AWS 嘅機上面行。AWS 輸咗 warehouse 嘅品牌，但贏返基建 usage。', en: 'Snowflake owns no cloud; every query runs on AWS machines. AWS loses the warehouse brand and wins the infrastructure consumption anyway.' } },
            { id: 'lab', label: { zh: 'Anthropic / OpenAI', en: 'Anthropic / OpenAI' }, sub: { zh: 'Cortex 用嘅 token', en: 'tokens behind Cortex' }, kind: 'ai', note: { zh: 'Snowflake 同 Anthropic、OpenAI 各有 $200M 合作 [!fact]。Cortex AI 每個 token 都係租返嚟。', en: 'Snowflake has $200M deals with both Anthropic and OpenAI [!fact]. Every Cortex AI token is rented.' } },
          ] },
        ],
        edges: [
          { from: 'cust', to: 'mkt', label: { zh: 'Procurement', en: 'buys' }, animated: true },
          { from: 'mkt', to: 'snow', animated: true },
          { from: 'snow', to: 'aws', label: { zh: '基建成本', en: 'infrastructure cost' }, animated: true },
          { from: 'snow', to: 'lab', label: { zh: 'Model 成本', en: 'model cost' }, animated: true },
        ],
        caption: {
          zh: '呢張圖解釋咗點解 hyperscaler 肯幫 competitor 賣嘢：輸咗 warehouse，仍然贏基建。亦都解釋咗 Google 嘅一個真弱點：Snowflake 同 Databricks 最大嘅承諾同 Marketplace deal 喺 AWS 同 Azure，唔喺 Google Cloud。',
          en: 'This is why a hyperscaler will help a competitor sell: lose the warehouse, still win the infrastructure. It also shows a genuine Google weakness: Snowflake’s and Databricks’ largest commitments and marketplace volume sit on AWS and Azure, not Google Cloud.',
        },
      },
    },

    { t: 'h', id: 'numbers', text: { zh: '二、市場數字（全部有日期）', en: '2. The market in numbers (every one dated)' } },
    {
      t: 'widget', id: 'competitive/numbers',
      title: { zh: '三個角度睇規模', en: 'Scale from three angles' },
      caption: {
        zh: '留意第一個 view：兩間 model 商嘅年化收入已經係 Databricks 同 Snowflake 嘅五至十倍以上。「獨立 data platform vs model 商」唔係同一個重量級。[!fact] 數字來源見章末。',
        en: 'Look at the first view: the two model labs’ annualised revenue is already five to more than ten times that of Databricks or Snowflake. The independents and the labs are not in the same weight class. [!fact] Sources at the end of the chapter.',
      },
    },
    {
      t: 'matrix',
      m: {
        title: { zh: '面試可以引用嘅數字', en: 'Numbers you can quote in an interview' },
        cols: [{ zh: 'Vendor', en: 'Vendor' }, { zh: '數字', en: 'Number' }, { zh: '日期', en: 'As of' }, { zh: '引用時要講嘅水份', en: 'The caveat to say with it' }],
        rows: [
          { head: 'Google Cloud', cells: [
            { zh: '收入 **$30.71B，+103%**；operating income $11.12B（margin 約 36%）；backlog $561B', en: 'Revenue **$30.71B, +103%**; operating income $11.12B (margin about 36%); backlog $561B' },
            { zh: '2026 Q3（10 月 28 日公佈）', en: 'Q3 2026 (reported 28 Oct)' },
            { zh: '103% 包括 TPU 硬件 sales，Alphabet 無分開披露。Backlog 數字嚟自報道，未喺投資者文件核實。', en: 'The 103% includes TPU hardware sales that Alphabet does not break out. The backlog figure comes from coverage, not a checked investor filing.' },
          ] },
          { head: 'AWS', cells: [
            { zh: '收入 **$46.0B，+39%**；operating income $17.8B（約 38.7%）', en: 'Revenue **$46.0B, +39%**; operating income $17.8B (about 38.7%)' },
            { zh: '2026 Q3', en: 'Q3 2026' },
            { zh: 'Amazon 2026 年 capex 約 $220B，過去 12 個月 free cash flow 係 −$42.4B。坊間流傳嘅 $578B backlog 未能核實，唔好引用。', en: 'Amazon’s 2026 capex is about $220B and trailing-12-month free cash flow is −$42.4B. A circulating $578B backlog figure is unconfirmed; do not quote it.' },
          ] },
          { head: 'Microsoft Azure', cells: [
            { zh: 'Azure **$33.2B，+48%**；Microsoft Cloud $63.9B；commercial RPO $677B（+73%）', en: 'Azure **$33.2B, +48%**; Microsoft Cloud $63.9B; commercial RPO $677B (+73%)' },
            { zh: '截至 2026-09-30 季度', en: 'Quarter to 30 Sep 2026' },
            { zh: '第一次用美元披露 Azure。Microsoft Cloud 包括 M365，唔可以同 AWS 直接比。', en: 'The first time Azure was disclosed in dollars. Microsoft Cloud includes M365 and is not comparable with AWS.' },
          ] },
          { head: { zh: 'Cloud 份額', en: 'Cloud share' }, cells: [
            { zh: 'AWS **26%**（一年前 29%）、Microsoft **19%**（20%）、Google **16%**（13%）；市場 $168B，+55%', en: 'AWS **26%** (29% a year earlier), Microsoft **19%** (20%), Google **16%** (13%); market $168B, +55%' },
            { zh: '2026 Q3，Synergy Research', en: 'Q3 2026, Synergy Research' },
            { zh: '只得一間機構嘅口徑。Google 升得最快，但仍然第三，絕對金額都細過另外兩間。', en: 'One firm’s methodology. Google is gaining fastest, is still third, and is smaller in absolute dollars than both rivals.' },
          ] },
          { head: 'Databricks', cells: [
            { zh: 'Run-rate **超過 $7B，增長超過 80%**；估值 $190B；1,000+ 客戶年付超過 $1M', en: 'Run-rate **above $7B, growing more than 80%**; $190B valuation; 1,000+ customers above $1M' },
            { zh: '2026 Q2（8 月 13 日融資公佈）', en: 'Q2 2026 (funding announced 13 Aug)' },
            { zh: '私人公司，全部係自行公佈嘅 run-rate，無 audit 季報。', en: 'A private company: all self-reported run-rates, no audited quarterly filings.' },
          ] },
          { head: 'Snowflake', cells: [
            { zh: '產品收入 **$1.68B，+45%**；NRR 129%；RPO $9.57B；906 個客戶年付超過 $1M', en: 'Product revenue **$1.68B, +45%**; NRR 129%; RPO $9.57B; 906 customers above $1M' },
            { zh: 'Q3 FY27（截至 2026-10-31）', en: 'Q3 FY27 (to 31 Oct 2026)' },
            { zh: 'GAAP 仍然蝕錢（operating margin −12.9%）。', en: 'Still loss-making on a GAAP basis (operating margin −12.9%).' },
          ] },
          { head: 'Anthropic', cells: [
            { zh: 'Run-rate 約 **$81B**；9 月季度 GAAP 收入 $16.96B；年付 $100k+ 嘅客戶由約 950 升到約 11,900', en: 'Run-rate about **$81B**; GAAP revenue $16.96B in the September quarter; $100k+ customers up from about 950 to about 11,900' },
            { zh: '2026-10-31（S-1 修訂本）', en: '31 Oct 2026 (S-1 amendment)' },
            { zh: '披露：呢個 portal 係 Anthropic 嘅 model 寫嘅，所以呢行只用已提交或已公佈嘅數字。', en: 'Disclosure: this portal was written by an Anthropic model, so this row uses only filed or published figures.' },
          ] },
          { head: 'OpenAI', cells: [
            { zh: '年化收入約 **$40B**，企業收入已超過消費者', en: 'About **$40B** annualised, with enterprise revenue overtaking consumer' },
            { zh: '2026 年 8 月', en: 'Aug 2026' },
            { zh: '之後有單一來源報道 $50B 至接近 $70B，互相對唔上。最新企業 seat 數亦無可靠數字。', en: 'Later single-source reports range from $50B to nearly $70B and do not reconcile. There is no reliable current enterprise seat count either.' },
          ] },
          { head: { zh: '企業 LLM API 開支份額', en: 'Enterprise LLM API spend share' }, cells: [
            { zh: 'Anthropic 55%、OpenAI 31%、**Google 9%（一年前 21%）**', en: 'Anthropic 55%, OpenAI 31%, **Google 9% (21% a year earlier)**' },
            { zh: '2026-11-03，Menlo Ventures', en: '3 Nov 2026, Menlo Ventures' },
            { zh: 'Menlo 係 Anthropic 投資者，只可以當方向。但方向本身（Google 嘅 model 份額跌緊）係你要識認嘅弱點。', en: 'Menlo is an Anthropic investor, so treat it as directional. But the direction itself, Google’s falling share of model spend, is a weakness you must be able to concede.' },
          ] },
        ],
        caption: {
          zh: '[!fact] 全部來自 R4 研究（2026-12-12 查閱）。年化、margin 等衍生數字係算術。',
          en: '[!fact] All from the R4 research file (checked 2026-12-12). Derived figures such as margins are arithmetic.',
        },
      },
    },
    {
      t: 'callout', kind: 'warn', title: { zh: '最容易講錯嘅三個數', en: 'The three numbers people most often misquote' },
      body: {
        zh: '- **「Google Cloud 增長 103%」**：唔好當成純雲服務增長。講：「including TPU system sales, which Alphabet doesn’t break out」。\n- **「Google 16% 份額」**：係升得最快，但仲係第三。兩句要一齊講。\n- **「Anthropic 55% 企業份額」**：來源係佢嘅投資者。講 「directionally」。',
        en: '- **“Google Cloud grew 103%”**: do not present it as pure cloud-services growth. Say: “including TPU system sales, which Alphabet doesn’t break out”.\n- **“Google has 16% share”**: fastest-growing and still third. Say both halves together.\n- **“Anthropic has 55% of enterprise spend”**: the source is one of its investors. Say “directionally”.',
      },
    },

    { t: 'h', id: 'equivalence', text: { zh: '三、產品對照表', en: '3. The product-equivalence map' } },
    {
      t: 'p',
      body: {
        zh: '客人同 competitor 唔會用 Google 嘅產品名同你傾。佢哋會話「我哋用 Unity Catalog」「我哋喺 Fabric 上面」。你要即刻譯返做 Google 嘅對應產品，同時知道**對應唔等於一樣**：例如 Redshift Serverless 有 4 RPU 底價而 BigQuery on-demand 無；Spanner 嘅 PostgreSQL interface 係方言而 Aurora DSQL 都只係部分相容。',
        en: 'Customers and competitors will not use Google’s product names. They will say “we use Unity Catalog” or “we are on Fabric”. You must translate at once to the Google equivalent while remembering that **equivalent does not mean identical**: Redshift Serverless has a 4-RPU floor and BigQuery on-demand has none; Spanner’s PostgreSQL interface is a dialect, and Aurora DSQL is only partly compatible too.',
      },
    },
    {
      t: 'widget', id: 'competitive/equivalence',
      title: { zh: '互動產品對照表：21 個能力 × 最多 7 個 vendor', en: 'Interactive product map: 21 capabilities × up to 7 vendors' },
      caption: {
        zh: 'Data 來自 R4 §8 對照表，Google 一欄已用 R1–R3 嘅現行名稱核對（例如 Knowledge Catalog 前稱 Dataplex Universal Catalog；Managed Service for Apache Spark 前稱 Dataproc）。帶「?」嘅係 competitor 產品名憑記憶、當日未喺官方頁面重新核實，面試前自己再查。開埋 OpenAI 同 Anthropic 兩欄，睇下 model 商向上爬到邊。',
        en: 'Data is the R4 §8 table, with the Google column checked against current names in R1–R3 (for example Knowledge Catalog, formerly Dataplex Universal Catalog; Managed Service for Apache Spark, formerly Dataproc). A “?” marks a competitor product name taken from memory and not re-checked on a vendor page that day; verify before an interview. Switch on the OpenAI and Anthropic columns to see how far up the stack the labs have climbed.',
      },
    },
    {
      t: 'callout', kind: 'tip', title: { zh: '點樣用呢 張 table', en: 'How to use the map' },
      body: {
        zh: '1. 先 filter 去「data」，由上至下讀 Google 一欄，確保每個名你都講得出佢做乜。\n1. 再逐行橫睇，搵**空格**：Databricks 同 Snowflake 無 wide-column 同 document DB；model 商無 data 層。空格就係佢哋要靠 partner 或者輸嘅位。\n1. 最後睇「AI」同「治理」：呢度七間公司全部都有嘢賣，係最擠迫嘅戰場。',
        en: '1. Filter to Data and read the Google column top to bottom until you can say what each name does.\n1. Then read across each row looking for **gaps**: Databricks and Snowflake have no wide-column or document database; the labs have no data layer. A gap is where they must partner or lose.\n1. Finally look at AI and Governance: all seven companies sell something here. It is the most crowded battlefield.',
      },
    },

    { t: 'h', id: 'profiles', text: { zh: '四、七個 vendor file', en: '4. Seven vendor profiles' } },
    {
      t: 'p',
      body: {
        zh: '每個 file 答六條問題：architecture、pricing （真實 list price）、真強項、真弱點、典型客人、partner ecosystem 角度。Google 嘅 file 同樣寫弱點。價錢係 2026-12-12 嘅美國 list price，地區價會唔同（例如 Snowflake 新加坡 credit 比 US East 貴約 25%）。',
        en: 'Each profile answers six questions: architecture, pricing with real list prices, genuine strengths, genuine weaknesses, typical customer and the partner-ecosystem angle. Google’s profile lists weaknesses too. Prices are US list prices on 2026-12-12 and vary by region (Snowflake’s Singapore credit, for example, carries roughly a 25% premium over US East).',
      },
    },
    {
      t: 'details', summary: { zh: 'Google Cloud：全棧齊，但通常係第二或第三個雲', en: 'Google Cloud: the full stack, usually the second or third cloud' },
      blocks: [{ t: 'cards', cols: 2, items: [
        { tag: { zh: 'Architecture', en: 'Architecture' }, title: { zh: '一個 serverless data platform 加一個 agent platform', en: 'One serverless data platform plus one agent platform' }, body: {
          zh: 'BigQuery 係中心：separation of storage and compute、無 cluster、Gemini 可以喺 SQL 入面直接 call。Lakehouse（前稱 BigLake）用 Iceberg open format，borderless Lakehouse 可以 federate 其他雲同 Databricks、Snowflake 嘅 catalog。上面係 Gemini platform（前稱 Vertex AI）同 Gemini Enterprise（前稱 Agentspace）。底下係自家 TPU。',
          en: 'BigQuery is the centre: separated storage and compute, no clusters, Gemini callable from SQL. Lakehouse (formerly BigLake) uses the open Iceberg format, and the borderless Lakehouse federates other clouds and the Databricks and Snowflake catalogs. Above sit the Gemini platform (formerly Vertex AI) and Gemini Enterprise (formerly Agentspace). Underneath are Google’s own TPUs.' } },
        { tag: { zh: 'Pricing', en: 'Pricing' }, title: { zh: '按 query 或者按 slot', en: 'Per query or per slot' }, body: {
          zh: 'BigQuery on-demand **$6.25/TiB** bytes scanned （每月頭 1 TiB 免費），或者 slot **$0.04 / $0.06 / $0.10** 每 slot-hour（Standard / Enterprise / Enterprise Plus）。Spanner 每 node-hour $0.90 起。Gemini Enterprise Team $20、Enterprise 由 $30/seat/月起、pay-as-you-go $0 seat fee。Gemini 4 Carbon $4/$20 每百萬 token。[!fact]',
          en: 'BigQuery on-demand **$6.25 per TiB** scanned (first TiB each month free), or slots at **$0.04 / $0.06 / $0.10** per slot-hour (Standard / Enterprise / Enterprise Plus). Spanner from $0.90 per node-hour. Gemini Enterprise Team $20, Enterprise from $30 per seat per month, pay-as-you-go with a $0 seat fee. Gemini 4 Carbon $4/$20 per million tokens. [!fact]' } },
        { tag: { zh: '真強項', en: 'Genuine strengths' }, title: { zh: '全棧、data 同 AI 整合、份額升得最快', en: 'Full stack, data-and-AI integration, fastest share gain' }, body: {
          zh: '- 三大入面份額升得最快（一年 +3 個百分點），而且賺錢（margin 約 36%）。\n- 唯一同時有自家晶片、自家 frontier model、data platform 同辦公套件。\n- BigQuery 嘅 per-query pricing 同 serverless 設計獨特。\n- 開放姿態：Iceberg、BigQuery Omni、Claude 喺 platform 上面、Gemini 經 Databricks 同 Snowflake 賣。',
          en: '- Fastest share gain of the big three (+3 points in a year), and profitable (about 36% margin).\n- The only player with its own chips, frontier models, data platform and productivity suite.\n- BigQuery’s per-query pricing and serverless design are distinctive.\n- An open posture: Iceberg, BigQuery Omni, Claude on the platform, Gemini sold through Databricks and Snowflake.' } },
        { tag: { zh: '真弱點', en: 'Genuine weaknesses' }, title: { zh: '企業關係深度、改名、model 份額', en: 'Enterprise relationship depth, renames, model share' }, body: {
          zh: '- 仍然第三，季度收入細過 AWS 同 Azure。\n- Microsoft 有 EA、identity 同桌面；AWS 有 app 資產。Google 通常以分析或 AI 嘅第二、三個雲入場。\n- 改名頻密：Agentspace → Gemini Enterprise；Vertex AI → Gemini Enterprise Agent Platform → Gemini platform，一年內。\n- 企業 LLM API 開支份額跌緊（Menlo：21% → 9%，來源有利益衝突）。\n- 管理層自己都講 capacity 受限。',
          en: '- Still number three, with smaller quarterly revenue than AWS or Azure.\n- Microsoft has the EA, identity and desktop; AWS has the application estate. Google usually enters as the second or third cloud for analytics or AI.\n- Frequent renames: Agentspace to Gemini Enterprise; Vertex AI to Gemini Enterprise Agent Platform to Gemini platform, all within about a year.\n- A falling share of enterprise LLM API spend (Menlo: 21% to 9%; a conflicted source).\n- Management itself cites capacity constraints.' } },
        { tag: { zh: '典型客人', en: 'Typical customer' }, title: { zh: 'Data／AI 主導、數碼原生、Workspace 或者 Ads user', en: 'Data- or AI-led, digital-native, Workspace or Ads users' }, body: {
          zh: '有 Google Ads / GA4 data 嘅零售同媒體；想要 serverless、細 platform 團隊嘅公司；AI 主導嘅新 workload；需要全球一致 deal database （Spanner）嘅支付同遊戲公司。',
          en: 'Retail and media with Google Ads or GA4 data; companies that want serverless with a small platform team; AI-led new workloads; payments and gaming firms that need a globally consistent transactional database (Spanner).' } },
        { tag: { zh: 'Partner 角度', en: 'Partner angle' }, title: { zh: '計劃啱啱轉制，偏向大型 SI', en: 'A programme in transition that favours large SIs' }, body: {
          zh: 'Google Cloud Partner Network（前稱 Partner Advantage）2026 年 1 月開始：Select / Premier / Diamond 三級。據報 Diamond 要 $20M co-sell ACV 同 200 張認證，partner 反應好壞參半：簡單咗、睇成果，但門檻偏向 GSI 多過精品 consultant [!fact]。Google 公開立場係「我哋唔係服務公司」，delivery 靠 partner；2026 年 4 月宣佈 $750M partner 基金。',
          en: 'The Google Cloud Partner Network (formerly Partner Advantage) started in January 2026 with Select, Premier and Diamond tiers. Diamond reportedly needs $20M of co-sell ACV and 200 certifications, and partner reaction was mixed: simpler and outcome-based, but the bar favours GSIs over boutiques [!fact]. Google’s public stance is “we’re not a services company”; delivery goes through partners, backed by a $750M partner fund announced in April 2026.' } },
      ] }],
    },
    {
      t: 'details', summary: { zh: 'AWS：工具箱，最大裝機量，data 已經喺 S3', en: 'AWS: the toolbox, the largest installed base, the data already in S3' },
      blocks: [{ t: 'cards', cols: 2, items: [
        { tag: { zh: 'Architecture', en: 'Architecture' }, title: { zh: '唔係一個產品，係一箱工具', en: 'Not one product but a box of tools' }, body: {
          zh: '重心係 S3：所有嘢落 S3，然後 Redshift（warehouse）、Athena（serverless query）、EMR/Glue（Spark）經 Glue Data Catalog 去讀，Lake Formation 管 permission。近兩年 AWS 用 SageMaker Unified Studio、SageMaker Lakehouse、S3 Tables（managed Iceberg）將佢哋包成一個介面。AI 喺 Bedrock（model）同 AgentCore（agent runtime）。**整合工作落喺客人或者 SI 身上**，多過 BigQuery 或 Fabric。',
          en: 'The centre of gravity is S3: everything lands there, and Redshift (warehouse), Athena (serverless query) and EMR/Glue (Spark) read it through the Glue Data Catalog, with Lake Formation for permissions. Over the last two years AWS has wrapped these in SageMaker Unified Studio, SageMaker Lakehouse and S3 Tables (managed Iceberg). AI lives in Bedrock (models) and AgentCore (agent runtime). **The integration burden sits with the customer or the SI** far more than with BigQuery or Fabric.' } },
        { tag: { zh: 'Pricing', en: 'Pricing' }, title: { zh: '每個服務一個 meter', en: 'One meter per service' }, body: {
          zh: 'Redshift Serverless **$0.375/RPU-hour**，最少 4 RPU（約 $1.50/hour）；S3 Tables $0.0265/GB-month；Aurora Serverless $0.12/ACU-hour 加 $0.20 每百萬 I/O；Aurora DSQL $8 每百萬 DPU；AgentCore Runtime $0.1276/vCPU-hour；Quick $20–40/user/月。[!fact]',
          en: 'Redshift Serverless **$0.375 per RPU-hour** with a 4-RPU minimum (about $1.50/hour); S3 Tables $0.0265 per GB-month; Aurora Serverless $0.12 per ACU-hour plus $0.20 per million I/Os; Aurora DSQL $8 per million DPUs; AgentCore Runtime $0.1276 per vCPU-hour; Quick $20–40 per user per month. [!fact]' } },
        { tag: { zh: '真強項', en: 'Genuine strengths' }, title: { zh: 'Data 引力、廣度、partner 深度、model 中立', en: 'Data gravity, breadth, partner depth, model neutrality' }, body: {
          zh: '- 最大裝機量，最多 data 已經喺 S3。\n- 服務 catalog 最深；partner 同 Marketplace ecosystem 最大。\n- model 中立：Claude、OpenAI GPT-6 同自家 model 喺同一個 console。\n- Bedrock 有 300,000+ 機構行緊 inference。',
          en: '- The largest installed base, with more data already in S3 than anywhere else.\n- The deepest service catalogue and the biggest partner and marketplace ecosystem.\n- Model neutrality: Claude, OpenAI GPT-6 and Amazon’s own models in one console.\n- 300,000+ organisations run inference on Bedrock.' } },
        { tag: { zh: '真弱點', en: 'Genuine weaknesses' }, title: { zh: '分析產品線碎片化，無領先自家 model', en: 'A fragmented analytics story and no leading first-party model' }, body: {
          zh: '- 好多重疊服務，成日重新包裝。\n- Redshift 易用度普遍被認為落後 BigQuery 同 Snowflake [!conv]。\n- 無領先嘅自家 frontier model。\n- 份額一年內由 29% 跌到 26%（Synergy）。',
          en: '- Many overlapping services and frequent re-packaging.\n- Redshift is widely seen as behind BigQuery and Snowflake on ease of use [!conv].\n- No leading first-party frontier model.\n- Share fell from 29% to 26% in a year (Synergy).' } },
        { tag: { zh: '典型客人', en: 'Typical customer' }, title: { zh: 'App 已經喺 AWS 嘅任何公司', en: 'Anyone whose applications already run on AWS' }, body: {
          zh: '數碼原生公司；有大型 S3 lake 嘅受監管企業。對佢哋嚟講，留喺 AWS 嘅「分析」方案唔使搬 data、唔使新 contract。',
          en: 'Digital natives; regulated enterprises with large S3 lakes. For them an analytics answer that stays on AWS needs no data movement and no new contract.' } },
        { tag: { zh: 'Partner 角度', en: 'Partner angle' }, title: { zh: '最成熟嘅 co-sell 同 Marketplace 機器', en: 'The most mature co-sell and marketplace machine' }, body: {
          zh: 'AWS Marketplace 係 Snowflake 同 Databricks 嘅預設 procurement 途徑。Migration Acceleration Program（MAP）公開分三個階段 funding migration，金額無公開。APN 級別、ACE co-sell 等機制係行內共識 [!conv]，細節要喺 partner portal 先睇到。同 Anthropic 嘅深度綁定（主要雲同 training partner）而家同擴大咗嘅 OpenAI 合作並存。',
          en: 'AWS Marketplace is the default procurement route for Snowflake and Databricks. The Migration Acceleration Program (MAP) publicly funds migrations in three phases, with amounts unpublished. APN tiers and ACE co-sell are industry common knowledge [!conv]; the details sit in the partner portal. The deep Anthropic tie (primary cloud and training partner) now sits beside an expanded OpenAI partnership.' } },
      ] }],
    },
    {
      t: 'details', summary: { zh: 'Microsoft Azure：分發。EA、Entra identity 同 Office 已經喺度', en: 'Microsoft Azure: distribution. The EA, Entra identity and Office are already there' },
      blocks: [{ t: 'cards', cols: 2, items: [
        { tag: { zh: 'Architecture', en: 'Architecture' }, title: { zh: 'Fabric：一個 lake、幾個 engine、一個 capacity 池', en: 'Fabric: one lake, several engines, one capacity pool' }, body: {
          zh: 'Fabric 係 Azure 上面嘅 SaaS 層：成個 tenant 一個 OneLake（「data 嘅 OneDrive」），全部存做 Delta/Parquet，T-SQL warehouse、Spark、KQL、Power BI 幾個 engine 讀同一批 file。Direct Lake 等 Power BI 唔使 import 就直接讀。**真正嘅 architecture 重點**：identity、security 同 audit 用 Entra ID 同 Purview，即係管 Microsoft 365 嗰套。Fabric、Copilot、Teams、Office 共用 identity、licence 同 admin。',
          en: 'Fabric is a SaaS layer over Azure: one tenant-wide OneLake (“OneDrive for data”) storing everything as Delta/Parquet, read by several engines (T-SQL warehouse, Spark, KQL, Power BI). Direct Lake lets Power BI read those files without importing. **The real architecture point**: identity, security and audit come from Entra ID and Purview, the stack that runs Microsoft 365. Fabric, Copilot, Teams and Office share identity, licensing and admin.' } },
        { tag: { zh: 'Pricing', en: 'Pricing' }, title: { zh: 'Capacity unit 同 per-seat', en: 'Capacity units and per-seat' }, body: {
          zh: 'Fabric F SKU 由 F2 到 F2048+；1 或 3 年 reservation 慳約 41%；**F64 起**睇 report 嘅人唔使 Power BI Pro licence [!fact]。美元價錢頁面當日顯示空白；行內常引用約 $0.18/CU-hour（F64 約 $8,410/月），未能核實 [!conv]。**Microsoft 365 Copilot $30/user/月**；Agent 365 $15；M365 E5 $60；**E7 $99** 包埋 E5 + Copilot + Agent 365 [!fact]。',
          en: 'Fabric F SKUs run from F2 to F2048+; a 1- or 3-year reservation saves about 41%; **from F64** report viewers need no Power BI Pro licence [!fact]. The dollar prices rendered blank on the day; the commonly cited rate is about $0.18 per CU-hour (F64 about $8,410 a month), unverified [!conv]. **Microsoft 365 Copilot $30 per user per month**; Agent 365 $15; M365 E5 $60; **E7 at $99** bundles E5, Copilot and Agent 365 [!fact].' } },
        { tag: { zh: '真強項', en: 'Genuine strengths' }, title: { zh: 'Bundle 嘅力量', en: 'The power of the bundle' }, body: {
          zh: '- 幾乎每間大公司都已經有 EA、Entra identity 同 Office。CIO 可以喺現有 contract、identity 同 security review 入面加 Copilot、Fabric capacity 同 Azure usage。\n- Power BI 裝機量拉 Fabric 入門。\n- Azure Databricks 係 first-party。\n- Foundry 多 model （OpenAI 同 Claude）。\n- E7 seat 已經以「百萬」計。',
          en: '- Almost every large company already has an EA, Entra identity and Office. A CIO can add Copilot, Fabric capacity and Azure consumption to a contract, identity system and security review that already exist.\n- Power BI’s installed base pulls Fabric in.\n- Azure Databricks is first-party.\n- Foundry is multi-model (OpenAI and Claude).\n- E7 seats are already in the millions.' } },
        { tag: { zh: '真弱點', en: 'Genuine weaknesses' }, title: { zh: 'Capacity model、大規模成熟度、Copilot 價值爭議', en: 'The capacity model, maturity at scale, contested Copilot value' }, body: {
          zh: '- Fabric capacity 難 size，會 throttle，有 noisy neighbour 爭議 [!conv]。\n- Fabric engine 喺極大規模下不及 Snowflake、BigQuery、Databricks 成熟 [!conv]。\n- Copilot 值唔值 $30 有爭議，Microsoft 會喺 deal 入面打折（二手報道）。\n- Capacity 受限；策略上依賴 OpenAI，而 OpenAI 而家都經 AWS 賣。',
          en: '- Fabric capacity is hard to size, throttles, and causes noisy-neighbour disputes [!conv].\n- Fabric’s engines are less mature than Snowflake, BigQuery or Databricks at very large scale [!conv].\n- Whether Copilot is worth $30 is contested, and Microsoft reportedly discounts it in deals.\n- Capacity-constrained, and strategically dependent on OpenAI, which now also sells through AWS.' } },
        { tag: { zh: '典型客人', en: 'Typical customer' }, title: { zh: 'Microsoft 標準化嘅企業同公營機構', en: 'Microsoft-standardised enterprises and public sector' }, body: {
          zh: 'BI 主導嘅 data team；用 EA procurement 嘅機構。香港同東南亞好多銀行、保險、政府相關機構都屬於呢類 [!assume]。',
          en: 'BI-led data teams; organisations that buy on an EA. Many banks, insurers and government-linked bodies in Hong Kong and Southeast Asia fit this profile [!assume].' } },
        { tag: { zh: 'Partner 角度', en: 'Partner angle' }, title: { zh: '歷史最長嘅 channel', en: 'The longest-standing channel' }, body: {
          zh: 'Azure Marketplace 上面合資格嘅購買 100% 計入 MACC [!fact]。Microsoft 出錢 funding partner delivery 嘅機制（例如 ECIF）同 partner 歸因（PAL）係行內共識，未喺公開頁面核實 [!conv]。對 SI 嚟講，幾乎每個客都有 Microsoft 預算，係最易開張嘅生意。',
          en: 'Eligible Azure Marketplace purchases count 100% toward a MACC [!fact]. Microsoft-funded partner delivery (for example ECIF) and partner attribution (PAL) are industry common knowledge, not verified on a public page [!conv]. For an SI, almost every customer has Microsoft budget, which makes it the easiest practice to start.' } },
      ] }],
    },
    {
      t: 'details', summary: { zh: 'Databricks：open format 上面嘅 data engineering 同 ML 標竿', en: 'Databricks: the benchmark for data engineering and ML on open formats' },
      blocks: [{ t: 'cards', cols: 2, items: [
        { tag: { zh: 'Architecture', en: 'Architecture' }, title: { zh: 'Vendor 管 control plane，data 喺你個 bucket', en: 'Vendor-run control plane, data in your own bucket' }, body: {
          zh: 'Control plane 由 Databricks 管；compute 可以喺客人個 cloud account（classic）或者 Databricks 個 account（serverless）。data 用 open format （Delta Lake 同 Iceberg）存喺**客人自己嘅** S3、ADLS 或 GCS。Spark 係通用 engine，Photon 加速 SQL。Unity Catalog 一個 catalog 管表、file、model 同 AI traffic。後果：客人擁有 storage，所以 egress 同離場成本低過專有 warehouse。',
          en: 'Databricks runs the control plane; compute runs in the customer’s cloud account (classic) or Databricks’ account (serverless). Data sits in open formats (Delta Lake and Iceberg) in the **customer’s own** S3, ADLS or GCS. Spark is the general engine and Photon accelerates SQL. Unity Catalog is the single catalog over tables, files, models and AI traffic. The consequence: the customer owns the storage, so egress and exit costs are lower than with a proprietary warehouse.' } },
        { tag: { zh: 'Pricing', en: 'Pricing' }, title: { zh: 'DBU，classic 模式另加 cloud VM', en: 'DBUs, plus the cloud VM bill on classic compute' }, body: {
          zh: '按 DBU 每秒計。「起價」：Data Engineering **$0.15/DBU**、SQL **$0.22**、Interactive **$0.40**、AI $0.07、Lakebase $0.069 每 capacity unit [!fact]。Azure Databricks 由 Microsoft pricing。Commit discount 有，但百分比無公開。',
          en: 'Per-second DBU billing. “Starting at”: Data Engineering **$0.15 per DBU**, SQL **$0.22**, Interactive **$0.40**, AI $0.07, Lakebase $0.069 per capacity unit [!fact]. Azure Databricks is priced by Microsoft. Commitment discounts exist but the percentages are not published.' } },
        { tag: { zh: '真強項', en: 'Genuine strengths' }, title: { zh: '工程師嘅首選，三個雲中立', en: 'The engineer’s choice, neutral across three clouds' }, body: {
          zh: '- open format 上面嘅 data engineering 同 ML 係最強。\n- 一個 catalog 管 data 同 AI。\n- 三個雲一樣；產品節奏快。\n- model 中立：OpenAI、Anthropic、Gemini 都原生，Databricks commit 可以用喺佢哋嘅 token。\n- 20,000+ 機構，Fortune 500 入面 70%（自行公佈）。',
          en: '- Best in class for data engineering and ML on open formats.\n- One catalog over data and AI.\n- The same on three clouds, with a fast product cadence.\n- Model-neutral: OpenAI, Anthropic and Gemini are all native, and committed Databricks spend applies to their tokens.\n- 20,000+ organisations and 70% of the Fortune 500 (self-reported).' } },
        { tag: { zh: '真弱點', en: 'Genuine weaknesses' }, title: { zh: '成本難估、複雜、喺 Google Cloud 上面功能落後', en: 'Hard-to-forecast cost, complexity, lagging parity on Google Cloud' }, body: {
          zh: '- DBU × SKU × cloud VM，成本難預測。\n- platform 廣度帶來複雜，要熟手工程師。\n- BI／warehouse 傳統比 Snowflake、BigQuery 淺。\n- 喺 Google Cloud 上面功能落後：Lakebase 據報 2026 年 11 月先喺 Google Cloud GA，起初五個 region。\n- 私人公司，數字係自行公佈。',
          en: '- DBU × SKU × cloud VM makes cost hard to forecast.\n- Platform breadth creates complexity and needs skilled engineers.\n- BI and warehouse heritage is younger than Snowflake’s or BigQuery’s.\n- Feature parity lags on Google Cloud: Lakebase reportedly went GA there only in November 2026, in five regions at first.\n- Private, so the figures are self-reported.' } },
        { tag: { zh: '典型客人', en: 'Typical customer' }, title: { zh: '工程主導、重 Spark/ML、multi-cloud', en: 'Engineering-led, heavy Spark/ML, multi-cloud' }, body: {
          zh: '有一隊寫 Spark 同 Python 嘅 data engineer 同 ML engineer，想擁有自己嘅 storage，data 分佈喺多過一個雲。',
          en: 'A team of data and ML engineers writing Spark and Python, a wish to own its storage, and data on more than one cloud.' } },
        { tag: { zh: 'Partner 角度', en: 'Partner angle' }, title: { zh: '喺 Azure 係 first-party，喺 Google 係 Marketplace ISV', en: 'First-party on Azure, a Marketplace ISV on Google' }, body: {
          zh: 'Azure Databricks 喺 Azure 價目表上面賣，呢個結構優勢 Google 無。喺 Google Cloud 佢係 Marketplace ISV：帶動 Cloud Storage 同 compute usage，同時同 BigQuery 正面競爭。所以喺 Google 嘅單可以係「both」。大型 SI 嘅 Databricks practice 係佢主要渠道 [!conv]。',
          en: 'Azure Databricks is sold on the Azure price list, a structural advantage Google does not have. On Google Cloud it is a Marketplace ISV: it drives Cloud Storage and compute consumption while competing head-on with BigQuery. So a Google deal can be “both”. Large SI Databricks practices are a major channel [!conv].' } },
      ] }],
    },
    {
      t: 'details', summary: { zh: 'Snowflake：最易行嘅 warehouse，三個雲一樣', en: 'Snowflake: the easiest warehouse to run, the same on three clouds' },
      blocks: [{ t: 'cards', cols: 2, items: [
        { tag: { zh: 'Architecture', en: 'Architecture' }, title: { zh: '三層：storage、virtual warehouse、cloud services', en: 'Three layers: storage, virtual warehouses, cloud services' }, body: {
          zh: '（1） storage：data 重組成 compression、columnar、不可變嘅 micro-partition；（2） compute：獨立嘅 virtual warehouse（T-shirt size，XS = 1 credit/hour，每大一級加倍），可以隨時開、停、加 cluster 而唔影響 storage；（3）cloud services：metadata、optimiser、security、transaction。三個雲同一個 SQL 介面。原生 storage 向來專有；Iceberg 表同 Polaris 係佢對 lock-in 批評嘅回應。[!conv]',
          en: '(1) Storage: data reorganised into compressed, columnar, immutable micro-partitions; (2) compute: independent virtual warehouses (T-shirt sizes, XS = 1 credit/hour, doubling per size) that start, stop and multi-cluster without touching storage; (3) cloud services: metadata, optimiser, security, transactions. The same SQL surface on three clouds. Native storage has always been proprietary; Iceberg tables and Polaris are its answer to lock-in criticism. [!conv]' } },
        { tag: { zh: 'Pricing', en: 'Pricing' }, title: { zh: 'Credit：warehouse 開住就計', en: 'Credits: you pay while a warehouse is up' }, body: {
          zh: 'On-demand 每 credit，AWS US East：**Standard $2.00、Enterprise $3.00、Business Critical $4.00**；AWS Singapore：**$2.50 / $3.70 / $5.00**。storage $23/TB-month（US East）、$25（Singapore）[!fact]。APAC 客人要留意呢個約 25% 嘅地區溢價。',
          en: 'On-demand per credit, AWS US East: **Standard $2.00, Enterprise $3.00, Business Critical $4.00**; AWS Singapore: **$2.50 / $3.70 / $5.00**. Storage $23 per TB-month (US East), $25 (Singapore) [!fact]. APAC customers should note that regional premium of roughly 25%.' } },
        { tag: { zh: '真強項', en: 'Genuine strengths' }, title: { zh: '簡單、併發隔離、data 分享', en: 'Simplicity, concurrency isolation, data sharing' }, body: {
          zh: '- 最易行嘅 warehouse，幾乎唔使 tuning。\n- 每個團隊一個 warehouse，併發互不影響。\n- 三個雲體驗一樣。\n- data 分享同 Marketplace 有 network 效應。\n- SQL analyst 最鍾意。841 間 Forbes Global 2000 係客。',
          en: '- The easiest warehouse to run, with near-zero tuning.\n- A warehouse per team isolates concurrency.\n- An identical experience across clouds.\n- A network effect in data sharing and the Marketplace.\n- Loved by SQL analysts. 841 Forbes Global 2000 customers.' } },
        { tag: { zh: '真弱點', en: 'Genuine weaknesses' }, title: { zh: '無雲、無 model、仍然蝕錢', en: 'No cloud, no model, still loss-making' }, body: {
          zh: '- GAAP 仍然蝕（Q3 operating margin −12.9%）。\n- 閒住或者 size 錯嘅 warehouse 好貴。\n- 重 ML 同 streaming 比 Databricks 弱。\n- 無自己嘅雲同 frontier model，兩樣都要畀錢 hyperscaler 同 model 商。',
          en: '- Still loss-making under GAAP (Q3 operating margin −12.9%).\n- Idle or badly sized warehouses are expensive.\n- Weaker than Databricks for heavy ML and streaming.\n- Owns neither a cloud nor a frontier model, so it pays hyperscalers and labs for both.' } },
        { tag: { zh: '典型客人', en: 'Typical customer' }, title: { zh: '分析同 SQL 主導嘅企業', en: 'Analytics- and SQL-led enterprises' }, body: {
          zh: '金融服務、零售、媒體；platform 團隊細、analyst 多；data 喺 AWS 或 Azure。',
          en: 'Financial services, retail and media; a small platform team and many analysts; data on AWS or Azure.' } },
        { tag: { zh: 'Partner 角度', en: 'Partner angle' }, title: { zh: '引力喺 AWS 同 Azure', en: 'Its gravity is on AWS and Azure' }, body: {
          zh: '每年經 AWS Marketplace 超過 $3B；對 Azure 有約五年、數十億美元承諾；係 Oracle OCI 上面嘅 first-party 服務。**留意缺咗乜**：無同等規模嘅 Google Cloud 標題。對 Google partner manager 嚟講，Snowflake 客通常意味住 data 唔喺 Google。',
          en: 'More than $3B a year through AWS Marketplace; a multi-billion-dollar Azure commitment over about five years; a first-party service on Oracle OCI. **Notice what is missing**: no comparable Google Cloud headline. For a Google partner manager, a Snowflake customer usually means the data is not on Google.' } },
      ] }],
    },
    {
      t: 'details', summary: { zh: 'OpenAI：員工嘅拉力，再加自己嘅 agent platform 同 FDE', en: 'OpenAI: employee pull, plus its own agent platform and FDEs' },
      blocks: [{ t: 'cards', cols: 2, items: [
        { tag: { zh: 'Architecture', en: 'Architecture' }, title: { zh: 'Model、seat、agent platform 三層', en: 'Three layers: models, seats, an agent platform' }, body: {
          zh: 'API platform （GPT-6 系列）；ChatGPT（Business 1–200 seat、Enterprise 經 sales）；Agents SDK、AgentKit、Codex；同 **Frontier**：建、行、治理 agent 嘅企業 platform，經「Enterprise Frontier Program」連 forward-deployed engineer（「The OpenAI Deployment Company」）一齊賣。無 data platform：企業 data 要由第三方駁入嚟。',
          en: 'The API platform (the GPT-6 family); ChatGPT (Business for 1–200 seats, Enterprise through sales); Agents SDK, AgentKit and Codex; and **Frontier**, an enterprise platform to build, run and govern agent fleets, sold through an “Enterprise Frontier Program” with forward-deployed engineers from “The OpenAI Deployment Company”. It has no data platform: enterprise data must be connected in from elsewhere.' } },
        { tag: { zh: 'Pricing', en: 'Pricing' }, title: { zh: '企業價無公開', en: 'Enterprise prices are unpublished' }, body: {
          zh: 'ChatGPT pricing 頁列出各級方案，但 Business 同 Enterprise 無美元數字 [!fact]。API 按 token 計。面試唔好作一個 ChatGPT Enterprise 每 seat 價。',
          en: 'The ChatGPT pricing page lists the tiers but shows no dollar figures for Business or Enterprise [!fact]. The API is priced per token. Do not invent a per-seat ChatGPT Enterprise price in an interview.' } },
        { tag: { zh: '真強項', en: 'Genuine strengths' }, title: { zh: '品牌同由下而上嘅採用', en: 'Brand and bottom-up adoption' }, body: {
          zh: '- 員工自己已經用緊，IT 係追認多過引入。\n- 開發者心智佔有率高。\n- 企業收入已超過消費者（2026 年 8 月）。\n- 分發唔再靠一間：直銷、Microsoft Foundry、Amazon Bedrock、Snowflake 同 Databricks 入面都有。',
          en: '- Employees already use it; IT ratifies more than it introduces.\n- High developer mindshare.\n- Enterprise revenue has overtaken consumer (August 2026).\n- Distribution no longer depends on one partner: direct, Microsoft Foundry, Amazon Bedrock, and inside Snowflake and Databricks.' } },
        { tag: { zh: '真弱點', en: 'Genuine weaknesses' }, title: { zh: '無 data 層、無自己嘅雲、數字對唔上', en: 'No data layer, no cloud of its own, unreconciled numbers' }, body: {
          zh: '- 企業 data、identity、commit contract 都喺人哋度。\n- compute 主要靠租（Stargate 自建中，部分 site 據報暫停）。\n- Run-rate 報道由 $40B 到接近 $70B 互相對唔上；無最新企業 seat 數。',
          en: '- Enterprise data, identity and the commit contract all sit with someone else.\n- Compute is mostly rented (Stargate is being built; some sites are reportedly paused).\n- Run-rate reports from $40B to nearly $70B do not reconcile, and there is no current enterprise seat count.' } },
        { tag: { zh: '典型客人', en: 'Typical customer' }, title: { zh: '員工已經用開 ChatGPT 嘅公司', en: 'Companies whose staff already use ChatGPT' }, body: {
          zh: 'IT 想要一個同雲無關嘅助理；或者想直接同 lab 有關係、最快攞到新 model 嘅開發團隊。',
          en: 'IT wants an assistant independent of any cloud; or a development team wants a direct relationship with the lab and first access to new models.' } },
        { tag: { zh: '同 Google 嘅關係', en: 'Relationship to Google' }, title: { zh: '最接近純 competitor', en: 'The closest thing to a pure competitor' }, body: {
          zh: 'OpenAI model 喺 Bedrock 同 Foundry 係 GA 主打。喺 Google Cloud：Google 自己嘅頁面寫 OpenAI model「via API」，喺 Gemini agent 入面以 preview 形式提供 [!fact]；研究未搵到 OpenAI model 喺 Google Cloud 以 GA 形式轉售嘅證據 [!assume]。所以對客人講「三間 lab 嘅 model Google 都有」之前要先查清楚當日狀態。',
          en: 'OpenAI models are a GA headline offer on Bedrock and Foundry. On Google Cloud, Google’s own pages list OpenAI models “via API”, offered in preview inside the Gemini agent [!fact]; the research found no evidence of OpenAI models resold as GA on Google Cloud [!assume]. So check the status on the day before telling a customer that Google has all three labs’ models.' } },
      ] }],
    },
    {
      t: 'details', summary: { zh: 'Anthropic：三個 hyperscaler 都賣，同時爭 seat 同 coding', en: 'Anthropic: sold on all three hyperscalers while competing for the seat and for coding' },
      blocks: [{ t: 'cards', cols: 2, items: [
        { tag: { zh: 'Architecture', en: 'Architecture' }, title: { zh: 'Model 為本，四條渠道', en: 'Model-first, four channels' }, body: {
          zh: 'Claude Fable 5.2、Opus 5.5、Sonnet 5.5、Haiku 5.5（1M token context）。賣法：Claude API、Amazon Bedrock、Google Cloud（Google-managed 同 Anthropic-managed 兩種）、Microsoft Foundry，仲有「Claude Platform on AWS」[!fact]。應用層：Claude apps、Claude Code；Agent SDK、MCP、Skills 係憑記憶 [!conv]。',
          en: 'Claude Fable 5.2, Opus 5.5, Sonnet 5.5 and Haiku 5.5 (1M-token context). Sold through the Claude API, Amazon Bedrock, Google Cloud (both Google-managed and Anthropic-managed), Microsoft Foundry and a “Claude Platform on AWS” [!fact]. At the application layer: the Claude apps and Claude Code; Agent SDK, MCP and Skills are from memory [!conv].' } },
        { tag: { zh: 'Pricing', en: 'Pricing' }, title: { zh: 'Token 價同 seat 價都公開', en: 'Both token and seat prices are published' }, body: {
          zh: '每百萬 input/output token：Fable 5.2 **$8/$40**、Opus 5.5 **$4/$20**、Sonnet 5.5 **$2/$10**、Haiku 5.5 由 $0.10/$0.50。Claude Enterprise **$20/seat/月，usage 另按 API 價計，最少 20 seat**；Team $20–25（standard）[!fact]。',
          en: 'Per million input/output tokens: Fable 5.2 **$8/$40**, Opus 5.5 **$4/$20**, Sonnet 5.5 **$2/$10**, Haiku 5.5 from $0.10/$0.50. Claude Enterprise is **$20 per seat per month with usage billed at API rates and a 20-seat minimum**; Team $20–25 (standard) [!fact].' } },
        { tag: { zh: '真強項', en: 'Genuine strengths' }, title: { zh: '企業同 coding 嘅佔有率', en: 'Enterprise and coding share' }, body: {
          zh: '- Run-rate 約 $81B（2026-10-31，S-1 修訂本）。\n- 年付 $100k+ 嘅客戶一年內由約 950 升到約 11,900。\n- 三個 hyperscaler 都有得買，客人用現有 commit 就得。\n- Menlo 報告佢喺企業 LLM API 開支佔 55%（投資者來源，只可以當方向）。',
          en: '- A run-rate of about $81B (31 Oct 2026, S-1 amendment).\n- Customers paying $100k+ rose from about 950 to about 11,900 in a year.\n- Available on all three hyperscalers, so customers can use existing commits.\n- Menlo reports a 55% share of enterprise LLM API spend (an investor source; directional only).' } },
        { tag: { zh: '真弱點', en: 'Genuine weaknesses' }, title: { zh: '無 data 層，compute 靠人', en: 'No data layer, and rented compute' }, body: {
          zh: '- 同 OpenAI 一樣無 data platform，企業 data、identity、contract 喺 hyperscaler 手。\n- compute 依賴 Amazon（主要雲同 training partner）同 Google（TPU）。兩間都係股東，亦都係 competitor。\n- 披露：呢個 portal 由 Anthropic 嘅 model 撰寫；呢個 file 只用已提交或已公佈嘅數字，你應該用同一把尺質疑佢。',
          en: '- Like OpenAI it has no data platform; enterprise data, identity and contracts sit with the hyperscalers.\n- Compute depends on Amazon (primary cloud and training partner) and Google (TPUs). Both are shareholders and also competitors.\n- Disclosure: this portal was written by an Anthropic model; this profile uses only filed or published figures, and you should question it by the same standard as the others.' } },
        { tag: { zh: '典型客人', en: 'Typical customer' }, title: { zh: '工程團隊同重 agent 嘅企業', en: 'Engineering teams and agent-heavy enterprises' }, body: {
          zh: '用 Claude Code 嘅軟件團隊；喺 Bedrock、Google Cloud 或 Foundry 上面建 agent、想用現有雲 contract 買 model 嘅企業。',
          en: 'Software teams using Claude Code; enterprises building agents on Bedrock, Google Cloud or Foundry that want to buy the model under an existing cloud contract.' } },
        { tag: { zh: '同 Google 嘅關係', en: 'Relationship to Google' }, title: { zh: '最清楚嘅「又係 partner 又係 competitor」', en: 'The clearest case of partner and competitor at once' }, body: {
          zh: '**partner**：Claude 行喺 Google TPU 上面，喺 Google Cloud 轉售，帶嚟基建收入，計入客人 commit。**competitor**：每個 Claude token 都唔係 Gemini token；Claude Enterprise 同 Gemini Enterprise 爭 seat；Claude Code 同 Antigravity 爭開發者。對 Google seller 嚟講，客人喺 Google Cloud 上面用 Claude 好過喺 Bedrock 用。',
          en: '**Partner**: Claude runs on Google TPUs and is resold on Google Cloud, which brings infrastructure revenue and counts toward customer commitments. **Competitor**: every Claude token is one not served by Gemini; Claude Enterprise fights Gemini Enterprise for the seat; Claude Code fights Antigravity for the developer. For a Google seller, a customer using Claude on Google Cloud beats the same customer using it on Bedrock.' } },
      ] }],
    },

    { t: 'h', id: 'matrices', text: { zh: '五、十一個維度嘅比較矩陣', en: '5. Comparison matrices across eleven dimensions' } },
    {
      t: 'p',
      body: {
        zh: '每格係一句判詞，唔係形容詞。判詞係作者根據研究資料嘅判斷 [!assume]，背後嘅事實喺上面 file 同對照表。Google 一欄有 highlight，唔代表佢贏：逐格讀。',
        en: 'Each cell is a one-line verdict, not an adjective. The verdicts are the author’s judgement from the research [!assume]; the facts behind them are in the profiles and the map above. The Google column is highlighted, which does not mean it wins: read cell by cell.',
      },
    },
    {
      t: 'matrix',
      m: {
        title: { zh: '矩陣 A：data （5 個維度）', en: 'Matrix A: data (5 dimensions)' },
        cols: [{ zh: '維度', en: 'Dimension' }, 'Google Cloud', 'AWS', 'Microsoft', 'Databricks', 'Snowflake'],
        highlight: 0,
        rows: [
          { head: { zh: 'Data 基建', en: 'Data infrastructure' }, cells: [
            { zh: 'Storage compute 分離、完全 serverless；無嘢要 size。data 唔喺 Google 嗰陣要靠 Omni 或 federation。', en: 'Separated storage and compute, fully serverless, nothing to size. When the data is not on Google it depends on Omni or federation.' },
            { zh: 'S3 係全行 data 引力中心；上面嘅 engine 要自己揀同砌。', en: 'S3 is the industry’s centre of data gravity; you choose and assemble the engines above it.' },
            { zh: 'OneLake 一個 lake 幾個 engine；極大規模下未及 competitor 成熟。', en: 'OneLake gives one lake and several engines; less proven than rivals at very large scale.' },
            { zh: 'Data 喺客人個 bucket，三個雲一樣；要自己管 compute 形態。', en: 'Data in the customer’s bucket, the same on three clouds; you manage the compute shapes.' },
            { zh: '三層 architecture 最乾淨；原生 storage 專有。', en: 'The cleanest three-layer design; native storage is proprietary.' },
          ] },
          { head: { zh: '分析能力', en: 'Analytical capabilities' }, cells: [
            { zh: 'SQL 分析同 SQL 入面嘅 ML/Gemini 最強；BI（Looker）裝機量細。', en: 'Strongest for SQL analytics and ML or Gemini inside SQL; BI (Looker) has a small installed base.' },
            { zh: 'Redshift 夠用但易用度落後；Athena + S3 Tables 拉近緊。', en: 'Redshift is adequate but behind on ease of use; Athena plus S3 Tables is closing the gap.' },
            { zh: 'Power BI 係 BI 霸主，analyst 唔使學新嘢。', en: 'Power BI dominates BI; analysts learn nothing new.' },
            { zh: 'Warehouse 產品增長超過 100%，但 BI 傳統淺。', en: 'The warehouse product is growing more than 100%, but BI heritage is thin.' },
            { zh: 'SQL analyst 自助最順；重 ML/streaming 弱。', en: 'The smoothest SQL-analyst self-service; weak for heavy ML and streaming.' },
          ] },
          { head: { zh: 'Data 治理', en: 'Data governance' }, cells: [
            { zh: 'Knowledge Catalog 定位做 agent 嘅 context graph，可以讀其他 platform 嘅 metric 定義；名改得太頻密。', en: 'Knowledge Catalog is positioned as a context graph for agents and reads other platforms’ metric definitions; renamed too often.' },
            { zh: 'Glue、Lake Formation、SageMaker Catalog 三件，功能齊但要整合。', en: 'Glue, Lake Formation and SageMaker Catalog: complete but three pieces to integrate.' },
            { zh: 'Purview + Entra：同 M365 同一套治理，對 compliance 團隊最有說服力。', en: 'Purview plus Entra: the same governance as M365, the most persuasive story for a compliance team.' },
            { zh: 'Unity Catalog 係 multi-cloud 治理事實標準之一，仲管埋 AI traffic。', en: 'Unity Catalog is a de facto multi-cloud standard and governs AI traffic too.' },
            { zh: 'Horizon 喺 Snowflake 邊界內好強，邊界外靠 Polaris。', en: 'Horizon is strong inside Snowflake’s boundary; outside it relies on Polaris.' },
          ] },
          { head: { zh: '開放標準', en: 'Open standards' }, cells: [
            { zh: 'Iceberg（V2 GA、V3 preview）、open source ADK、A2A 協議而家由 Linux Foundation 管；但 BigQuery 原生 format 專有。', en: 'Iceberg (V2 GA, V3 preview), open-source ADK, the A2A protocol now governed under the Linux Foundation; but BigQuery’s native format is proprietary.' },
            { zh: 'S3 Tables 用 Iceberg；其餘大多係 AWS 專有 API。', en: 'S3 Tables uses Iceberg; most of the rest is AWS-proprietary APIs.' },
            { zh: 'Delta/Parquet 開放，但成個體驗綁 Entra 同 licence。', en: 'Delta and Parquet are open, but the whole experience is tied to Entra and licensing.' },
            { zh: '最強：Delta + Iceberg v3、Unity Catalog open source、OpenSharing。', en: 'The strongest: Delta plus Iceberg v3, open-source Unity Catalog, OpenSharing.' },
            { zh: 'Iceberg v3 GA、Polaris；係後來補嘅，唔係出身。', en: 'Iceberg v3 GA and Polaris; added later, not where it came from.' },
          ] },
          { head: { zh: 'Vendor 鎖定', en: 'Vendor lock-in' }, cells: [
            { zh: '中：native table 要 export 或者由一開始用 Iceberg；SQL 方言同 slot model 要重學。', en: 'Medium: native tables need exporting unless you start on Iceberg; the SQL dialect and slot model are specific.' },
            { zh: '高，但客人唔覺：鎖嘅係成個 app 資產同 EDP，唔係 warehouse。', en: 'High, though customers rarely feel it: the lock is the whole application estate and the EDP, not the warehouse.' },
            { zh: '最高：identity、licence、Office、BI 四樣一齊鎖。', en: 'The highest: identity, licensing, Office and BI lock together.' },
            { zh: 'Data 層最低（你個 bucket）；但 Unity Catalog、DBU、notebook 資產一樣黐身。', en: 'Lowest at the data layer (your bucket); Unity Catalog, DBUs and notebook assets are sticky all the same.' },
            { zh: '中至高：原生 storage 專有，離場要 export；cross-cloud 一致減低雲層面嘅鎖定。', en: 'Medium to high: proprietary native storage means exporting to leave; cross-cloud sameness reduces lock-in at the cloud level.' },
          ] },
        ],
      },
    },
    {
      t: 'matrix',
      m: {
        title: { zh: '矩陣 B：AI（3 個維度，加埋 model 商）', en: 'Matrix B: AI (3 dimensions, with the model labs)' },
        cols: [{ zh: '維度', en: 'Dimension' }, 'Google Cloud', 'AWS', 'Microsoft', 'Databricks', 'Snowflake', 'OpenAI / Anthropic'],
        highlight: 0,
        rows: [
          { head: { zh: 'AI model', en: 'AI models' }, cells: [
            { zh: '自家頂級 model （Gemini 4）加自家晶片，另有 Claude 等 200+；OpenAI 唔係 GA 主打。企業 API 份額跌緊。', en: 'A top first-party model (Gemini 4) plus its own chips, with Claude and 200+ others; OpenAI is not a GA headline. Enterprise API share is falling.' },
            { zh: 'Model 超市：Claude + OpenAI 都 GA；自家 model 唔領先。', en: 'A model supermarket: Claude and OpenAI both GA; its own models do not lead.' },
            { zh: 'Foundry 11,000+ model；策略上靠 OpenAI，而 OpenAI 已經唔係獨家。', en: 'Foundry lists 11,000+ models; strategically reliant on OpenAI, which is no longer exclusive.' },
            { zh: '全部租；賣點係 commit 通用同 gateway 治理。', en: 'All rented; the pitch is a shared commit and gateway governance.' },
            { zh: '全部租；$200M × 2 合作。', en: 'All rented; two $200M partnerships.' },
            { zh: '擁有 model 同開發者心智。合計攞咗企業 LLM API 開支嘅大部分（Menlo，方向性）。', en: 'They own the models and developer mindshare, and together take most enterprise LLM API spend (Menlo, directional).' },
          ] },
          { head: { zh: 'AI 應用開發', en: 'AI application development' }, cells: [
            { zh: 'ADK（open source）+ Agent Runtime + Agent Gateway，同 BigQuery data 一體；部分治理功能仲係 preview。', en: 'ADK (open source), Agent Runtime and Agent Gateway, integrated with BigQuery data; some governance features are still preview.' },
            { zh: 'AgentCore：framework-agnostic、按 vCPU 秒計，「數以萬計」客戶。', en: 'AgentCore: framework-agnostic, billed per vCPU-second, “tens of thousands” of customers.' },
            { zh: 'Foundry Agent Service + Copilot Studio（low-code）+ Agent 365 登記治理；Microsoft IQ 係最強嘅「公司圖譜」。', en: 'Foundry Agent Service, Copilot Studio (low-code) and Agent 365 for registry and governance; Microsoft IQ is the strongest company graph.' },
            { zh: 'Agent Bricks：agent 就喺 lakehouse data 隔離。', en: 'Agent Bricks: agents right next to the lakehouse data.' },
            { zh: 'Cortex Agents：限 Snowflake 邊界內。', en: 'Cortex Agents: confined to Snowflake’s boundary.' },
            { zh: 'OpenAI Frontier 連 FDE 直接爭 agent control plane；Anthropic 靠 Agent SDK、MCP 同 Claude Code。', en: 'OpenAI Frontier, with FDEs, competes directly for the agent control plane; Anthropic relies on its Agent SDK, MCP and Claude Code.' },
          ] },
          { head: { zh: '企業整合', en: 'Enterprise integration' }, cells: [
            { zh: 'Workspace 原生；對 M365、SharePoint、Entra、Salesforce、SAP 靠 connector 同 federation。非 Workspace 公司要多行一步。', en: 'Native in Workspace; reaches M365, SharePoint, Entra, Salesforce and SAP through connectors and federation. One extra step for non-Workspace companies.' },
            { zh: '同 app 資產最近；無辦公套件，員工入口弱。', en: 'Closest to the application estate; no productivity suite, so a weak employee entry point.' },
            { zh: '最強：Copilot 就喺 Word、Excel、Teams；identity 同 licence 現成。', en: 'The strongest: Copilot is inside Word, Excel and Teams; identity and licensing are already in place.' },
            { zh: '同 data team 整合好；同業務 user 嘅日常工具距離遠。', en: 'Well integrated with the data team; far from business users’ daily tools.' },
            { zh: '同上；CoWork 限 Snowflake data。', en: 'The same; CoWork is limited to Snowflake data.' },
            { zh: '員工自己帶入嚟；同企業 data 同 identity 嘅整合要靠 connector 或者 hyperscaler。', en: 'Brought in by employees themselves; integration with enterprise data and identity depends on connectors or a hyperscaler.' },
          ] },
        ],
      },
    },
    {
      t: 'matrix',
      m: {
        title: { zh: '矩陣 C：商業（3 個維度）', en: 'Matrix C: commercial (3 dimensions)' },
        cols: [{ zh: '維度', en: 'Dimension' }, 'Google Cloud', 'AWS', 'Microsoft', 'Databricks', 'Snowflake'],
        highlight: 0,
        rows: [
          { head: { zh: 'Ecosystem 成熟度', en: 'Ecosystem maturity' }, cells: [
            { zh: '追緊：partner 計劃 2026 年先轉制；GSI 承諾大（Accenture 1,000 人 FDE 隊伍），但香港未搵到有 partner 具名嘅金融 Data/AI 案例。', en: 'Catching up: the partner programme changed over only in 2026; GSI commitments are large (Accenture’s 1,000-person FDE workforce), but no partner-named Hong Kong financial-services Data/AI win was found.' },
            { zh: '最成熟：最大 partner network 同 Marketplace。', en: 'The most mature: the largest partner network and marketplace.' },
            { zh: '最闊：幾乎每間 SI 都有 Microsoft practice。', en: 'The broadest: almost every SI has a Microsoft practice.' },
            { zh: '強：大 SI 都有 practice；三個雲嘅 Marketplace 都有。', en: 'Strong: the large SIs all have practices; on all three marketplaces.' },
            { zh: '強喺 AWS/Azure；dbt 同 BI partner ecosystem 深。', en: 'Strong on AWS and Azure; a deep dbt and BI partner ecosystem.' },
          ] },
          { head: { zh: 'Pricing model', en: 'Pricing model' }, cells: [
            { zh: '$6.25/TiB 或 $0.04–0.10/slot-hour。閒住唔使錢；一句衰 query 可以好貴。', en: '$6.25 per TiB or $0.04–0.10 per slot-hour. Idle costs nothing; one bad query can cost a lot.' },
            { zh: '$0.375/RPU-hour（最少 4 RPU）；每個服務一個 meter。', en: '$0.375 per RPU-hour (4-RPU minimum); one meter per service.' },
            { zh: 'Capacity 池（F SKU）+ 每 seat $30 Copilot；易預算、難 size。', en: 'A capacity pool (F SKUs) plus Copilot at $30 a seat; easy to budget, hard to size.' },
            { zh: '$0.15–0.40/DBU 另加 VM；最難預測。', en: '$0.15–0.40 per DBU plus VMs; the hardest to forecast.' },
            { zh: '$2–4/credit（新加坡 $2.50–5.00）；易明，閒置好貴。', en: '$2–4 per credit ($2.50–5.00 in Singapore); easy to grasp, expensive when idle.' },
          ] },
          { head: { zh: 'Partner 機會', en: 'Partner opportunities' }, cells: [
            { zh: '空間最大（Google 明言唔做服務公司、$750M 基金），但客戶基數最細，Diamond 門檻高。適合願意押注嘅專門店。', en: 'The most room (Google says it is not a services company and has a $750M fund), but the smallest customer base and a high Diamond bar. Suits specialists willing to bet.' },
            { zh: '生意最多，競爭 partner 亦最多；差異化難。', en: 'The most business and the most competing partners; differentiation is hard.' },
            { zh: '每個客都有預算；利潤喺 licence 轉售以外嘅 adoption 同 agent 開發。', en: 'Every customer has budget; margin lies in adoption and agent development beyond licence resale.' },
            { zh: 'Migration 同 ML 工程服務需求大，人才貴。', en: 'Strong demand for migration and ML-engineering services; talent is expensive.' },
            { zh: 'Migration 同 analytics engineering；產品簡單所以服務含量較低。', en: 'Migration and analytics engineering; a simpler product means less services content.' },
          ] },
        ],
        caption: {
          zh: '「Partner 機會」一行係 [!assume]：根據公開嘅 partner 計劃同市場份額推斷，唔係任何 vendor 嘅官方講法。',
          en: 'The “Partner opportunities” row is [!assume]: inferred from public partner programmes and market share, not any vendor’s official statement.',
        },
      },
    },
    {
      t: 'say', audience: { zh: '面試官問「你點睇 competitive landscape」', en: 'When asked “how do you see the competitive landscape?”' },
      en: 'I think about it as three species. The hyperscalers own the contract, the data and the compute. Databricks and Snowflake run on top of them, so they are customers, partners and competitors at the same time. And OpenAI and Anthropic own the developer and are climbing up into agents and seats. Google is the only one that has every layer, from TPUs to Gemini to BigQuery to Workspace. But it is still number three at 16% share, it usually enters as the second cloud, and its share of enterprise model spend has been falling. So my job with partners is to pick the workloads where the full stack is a real advantage for that customer, and to coexist everywhere else.',
      zh: '我會分三種物種睇。Hyperscaler 擁有 contract、data 同 compute。Databricks 同 Snowflake 行喺佢哋上面，所以同時係客、partner 同 competitor。OpenAI 同 Anthropic 擁有開發者，正向上爬入 agent 同 seat。Google 係唯一每層都有嘅，由 TPU 到 Gemini 到 BigQuery 到 Workspace。但佢仍然係第三，份額 16%，通常以第二個雲入場，企業 model 開支份額亦跌緊。所以我同 partner 嘅工作係揀啱全棧對嗰個客人真係有優勢嘅 workload，其餘地方共存。',
    },

    {
      t: 'quiz', id: 'quiz:competitive/landscape',
      questions: [
        {
          q: { zh: '客人話：「我哋用 Snowflake，喺 AWS Marketplace 買，扣 EDP。」呢句說話對 Google 嚟講最重要嘅含義係乜？', en: 'A customer says: “We run Snowflake, bought on AWS Marketplace, burning down our EDP.” What is the most important implication for Google?' },
          options: [
            { zh: 'Snowflake 係 Google 嘅 competitor，所以要直接攻擊 Snowflake 嘅價錢', en: 'Snowflake is a competitor, so attack Snowflake’s price directly' },
            { zh: 'Data 同 commit contract 都喺 AWS：任何 Google 方案都要先解決 data 引力同「免費」commit 呢兩個問題', en: 'The data and the commit contract are both on AWS: any Google proposal must first deal with data gravity and “free” commit' },
            { zh: 'AWS 一定會幫 Redshift 攻擊 Snowflake，Google 可以坐山觀虎鬥', en: 'AWS will surely push Redshift against Snowflake, so Google can sit back' },
            { zh: 'Snowflake 喺 Google Cloud 都有，所以叫客人搬去 Google Cloud 上面嘅 Snowflake 就得', en: 'Snowflake also runs on Google Cloud, so just ask the customer to move to Snowflake on Google Cloud' },
          ],
          answer: 1,
          explain: {
            zh: '真正嘅鎖定唔係 Snowflake 呢個產品，而係 data 所在嘅雲同未用完嘅 commit。AWS 輸咗 warehouse 品牌但贏基建 usage，所以唔會點攻擊 Snowflake。叫客人搬去另一個雲嘅 Snowflake 要畀 egress 兼且無解決任何業務問題。',
            en: 'The real lock-in is not the Snowflake product but the cloud where the data sits and the unspent commit. AWS loses the warehouse brand and still wins the infrastructure, so it has little reason to attack Snowflake. Moving to Snowflake on another cloud costs egress and solves no business problem.',
          },
        },
        {
          q: { zh: '面試官問：「Google Cloud 上季增長 103%，係咪代表你哋贏緊 AWS？」邊個答案最可信？', en: 'An interviewer asks: “Google Cloud grew 103% last quarter. Does that mean you are beating AWS?” Which answer is most credible?' },
          options: [
            { zh: '係，103% 對 39%，增長快兩倍半', en: 'Yes: 103% against 39% is more than two and a half times faster' },
            { zh: '唔係，Google Cloud 其實無增長，全部係會計操作', en: 'No: Google Cloud is not really growing; it is all accounting' },
            { zh: '份額確實升得最快（Synergy：13% 升到 16%），但 103% 包括無分開披露嘅 TPU 硬件 sales，而且 Google 仍然第三，季度收入細過 AWS 同 Azure', en: 'Share really is rising fastest (Synergy: 13% to 16%), but the 103% includes TPU hardware sales that are not broken out, and Google is still third with less quarterly revenue than AWS or Azure' },
            { zh: '呢啲數字無關係，客人只睇產品', en: 'These numbers do not matter; customers only look at products' },
          ],
          answer: 2,
          explain: {
            zh: '可信嘅答案將好消息同水份一齊講：份額升 3 個百分點係真，103% 唔係 like-for-like 亦係真。自己講出水份，面試官就唔使幫你講。',
            en: 'A credible answer gives the good news and the caveat together: the 3-point share gain is real, and so is the fact that 103% is not like-for-like. If you state the caveat yourself, the interviewer does not have to.',
          },
        },
        {
          q: { zh: '一個製造業客人嘅 CTO 話：「我哋嘅 lakehouse 喺 Azure Databricks。」點解呢個對 Google 特別難打？', en: 'A manufacturer’s CTO says: “Our lakehouse is on Azure Databricks.” Why is this particularly hard for Google?' },
          options: [
            { zh: '因為 Databricks 唔可以喺 Google Cloud 行', en: 'Because Databricks cannot run on Google Cloud' },
            { zh: '因為 Azure Databricks 係 Microsoft first-party 服務，喺 Azure 價目表同客人嘅 Microsoft contract 入面；Google 無對應嘅結構優勢', en: 'Because Azure Databricks is a first-party Microsoft service on the Azure price list and inside the customer’s Microsoft contract; Google has no equivalent structural advantage' },
            { zh: '因為 Databricks 無 SQL warehouse', en: 'Because Databricks has no SQL warehouse' },
            { zh: '因為 Gemini 唔可以喺 Databricks 入面用', en: 'Because Gemini cannot be used inside Databricks' },
          ],
          answer: 1,
          explain: {
            zh: 'Databricks 喺 Google Cloud 行得，Gemini 亦係 Databricks 原生 model 之一。難處係商業結構：first-party 即係同一份 contract、同一個 commit、同一隊 seller。反而「Gemini 喺 Databricks 入面有得用」可能係 Google 嘅入口。',
            en: 'Databricks does run on Google Cloud, and Gemini is one of its native models. The difficulty is commercial structure: first-party means the same contract, the same commit and the same sellers. If anything, Gemini being available inside Databricks may be Google’s way in.',
          },
        },
        {
          q: { zh: '客人想喺同一份雲 contract 下面，用 GA 狀態嘅 Gemini、Claude 同 GPT 三個 model。根據 2026-12 嘅資料，邊個講法最準確？', en: 'A customer wants Gemini, Claude and GPT, all GA, under one cloud contract. On the December 2026 evidence, which statement is most accurate?' },
          options: [
            { zh: 'Google Cloud 三個都係 GA，係唯一做得到嘅', en: 'Google Cloud has all three GA and is the only one that can' },
            { zh: 'Bedrock 同 Foundry 都有 Claude 同 OpenAI 做 GA；Foundry 嘅 model catalog 仲列出 Google 嘅 model。Google Cloud 有自家 Gemini 同 Claude，OpenAI 只係「via API」／preview，要當日查清楚', en: 'Bedrock and Foundry both have Claude and OpenAI as GA, and Foundry’s catalogue also lists Google models. Google Cloud has first-party Gemini and Claude, with OpenAI only “via API” or in preview; check the status on the day' },
            { zh: '無一個雲有 Claude，因為 Anthropic 只做直銷', en: 'No cloud has Claude, because Anthropic only sells direct' },
            { zh: 'OpenAI 只喺 Azure 有', en: 'OpenAI is available only on Azure' },
          ],
          answer: 1,
          explain: {
            zh: 'OpenAI 已經唔係 Azure 獨家（Bedrock GA）；Claude 三個 hyperscaler 都有。Google 嘅優勢係自家頂級 model 加晶片，唔係「model 最齊」。將 preview 講成 GA 會喺技術盡職審查嗰陣穿崩。',
            en: 'OpenAI is no longer Azure-only (it is GA on Bedrock), and Claude is on all three hyperscalers. Google’s edge is a top first-party model plus chips, not the most complete model menu. Describing a preview as GA will fall apart in technical due diligence.',
          },
        },
        {
          q: { zh: '一間香港銀行嘅 analyst 全部用 Power BI，platform 團隊得三個人，data 量中等。單睇呢啲條件，邊個 platform 最自然？', en: 'A Hong Kong bank’s analysts all use Power BI, the platform team has three people, and data volume is moderate. On these facts alone, which platform is the most natural fit?' },
          options: ['Databricks', 'Microsoft Fabric', 'BigQuery', 'Redshift'],
          answer: 1,
          explain: {
            zh: 'BI 主導、Microsoft 標準化、細團隊：呢個係 Fabric 嘅主場（Power BI Direct Lake、同一份 EA 同 identity）。Google 要贏，要搵 Fabric 做唔好嘅具體結果（例如極大規模、Ads/GA4 data、或者 capacity throttle 嘅痛），唔係話 BigQuery 普遍好啲。',
            en: 'BI-led, Microsoft-standardised, small team: this is Fabric’s home ground (Power BI Direct Lake, the same EA and identity). For Google to win it needs a specific outcome Fabric serves badly (very large scale, Ads or GA4 data, the pain of capacity throttling), not a claim that BigQuery is generally better.',
          },
        },
        {
          q: { zh: '點解 Anthropic 對 Google 嚟講「又係 partner 又係 competitor」？揀最完整嘅解釋。', en: 'Why is Anthropic both partner and competitor to Google? Choose the most complete explanation.' },
          options: [
            { zh: '因為 Google 持有 Anthropic 股份，所以純粹係投資關係', en: 'Because Google holds Anthropic equity, so it is purely an investment relationship' },
            { zh: 'Partner：Claude 行喺 TPU、喺 Google Cloud 轉售、計入客人 commit。competitor：Claude token 取代 Gemini token，Claude Enterprise 同 Claude Code 爭 seat 同開發者', en: 'Partner: Claude runs on TPUs, is resold on Google Cloud and counts toward commits. Competitor: Claude tokens displace Gemini tokens, and Claude Enterprise and Claude Code fight for the seat and the developer' },
            { zh: '因為 Anthropic 用 BigQuery 做 data warehouse', en: 'Because Anthropic uses BigQuery as its warehouse' },
            { zh: '佢哋純粹係 competitor，Google Cloud 上面無 Claude', en: 'They are purely competitors; Claude is not on Google Cloud' },
          ],
          answer: 1,
          explain: {
            zh: '關係要逐層睇：基建層同 model 轉售層係 partner （Google 收基建錢），model 本身、seat 同 coding 工具係 competitor。對 Google seller 嚟講，Claude 喺 Google Cloud 上面用好過喺 Bedrock 用。',
            en: 'Read the relationship layer by layer: partners at the infrastructure and model-resale layers (Google earns infrastructure revenue), competitors on the model itself, the seat and coding tools. For a Google seller, Claude consumed on Google Cloud beats Claude consumed on Bedrock.',
          },
        },
      ],
    },
    {
      t: 'sources',
      items: [
        { label: 'Synergy Research Q3 2026 cloud market share, via CRN Asia', url: 'https://www.crnasia.com/news-network/2026/cloud-market-share-q3-google-cloud-gains-as-aws-loses-ground-anthropic-and-spacex-crack-into-top-10', date: '2026-12-12' },
        { label: 'Alphabet Q3 2026 results (Verdict)', url: 'https://www.verdict.co.uk/alphabet-reports-25-revenue-growth-q3-2026/', date: '2026-12-12' },
        { label: 'Alphabet Q3 2026: backlog and capex (Analytics India Magazine)', url: 'https://analyticsindiamag.com/ai-news/alphabet-revenue-jumps-25-as-google-cloud-doubles-search-growth-slows', date: '2026-12-12' },
        { label: 'Futurum: Alphabet Q3 FY2026 analysis (TPU sales, Gemini Enterprise adoption claim)', url: 'https://futurumgroup.com/insights/alphabet-q3-fy-2026-cloud-ai-growth-contrasts-with-search-challenges/', date: '2026-12-12' },
        { label: 'AWS Q3 2026 results (Constellation Research)', url: 'https://www.constellationr.com/insights/news/aws-q3-revenue-growth-surges-39-capex-stings-amazons-cash-flow', date: '2026-12-12' },
        { label: 'Microsoft FY27 Q1 earnings release', url: 'https://www.microsoft.com/en-us/investor/earnings/fy-2027-q1/press-release-webcast', date: '2026-12-12' },
        { label: 'Databricks: >$7B run-rate, $190B valuation', url: 'https://www.databricks.com/company/newsroom/press-releases/databricks-grows-80-yoy-surpasses-7b-revenue-run-rate-scales', date: '2026-12-12' },
        { label: 'Databricks pricing', url: 'https://www.databricks.com/product/pricing', date: '2026-12-12' },
        { label: 'Databricks Data + AI Summit 2026 recap (Flexera)', url: 'https://www.flexera.com/blog/perspectives/databricks-data-ai-summit-2026-recap-genie-one-ltap-lakehouse-rt-and-every-major-launche/', date: '2026-12-12' },
        { label: 'Snowflake Q3 FY27 results (IT Brief)', url: 'https://itbrief.com.au/story/snowflake-raises-outlook-as-ai-products-drive-growth', date: '2026-12-12' },
        { label: 'Snowflake pricing guide', url: 'https://snowflake.com/pricing/pricing-guide', date: '2026-12-12' },
        { label: 'Snowflake Summit 2026 announcements (Atlan)', url: 'https://atlan.com/know/snowflake/summit-2026-announcements/', date: '2026-12-12' },
        { label: 'AWS re:Invent 2026 AI news', url: 'https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates', date: '2026-12-12' },
        { label: 'Amazon SageMaker (platform page)', url: 'https://aws.amazon.com/sagemaker/', date: '2026-12-12' },
        { label: 'Amazon Redshift pricing', url: 'https://aws.amazon.com/redshift/pricing/', date: '2026-12-12' },
        { label: 'Amazon S3 pricing (S3 Tables)', url: 'https://aws.amazon.com/s3/pricing/', date: '2026-12-12' },
        { label: 'Amazon Aurora pricing', url: 'https://aws.amazon.com/rds/aurora/pricing/', date: '2026-12-12' },
        { label: 'Aurora DSQL pricing', url: 'https://aws.amazon.com/rds/aurora/dsql/pricing/', date: '2026-12-12' },
        { label: 'Bedrock AgentCore pricing', url: 'https://aws.amazon.com/bedrock/agentcore/pricing/', date: '2026-12-12' },
        { label: 'AWS Quick', url: 'https://aws.amazon.com/quick/', date: '2026-12-12' },
        { label: 'OpenAI on Amazon Bedrock', url: 'https://aws.amazon.com/bedrock/openai/', date: '2026-12-12' },
        { label: 'Microsoft Ignite 2026: what’s new in Azure', url: 'https://azure.microsoft.com/en-us/blog/microsoft-ignite-2026-whats-new-in-azure-the-platform-purpose-built-for-ai/', date: '2026-12-12' },
        { label: 'Microsoft Foundry', url: 'https://azure.microsoft.com/en-us/products/ai-foundry', date: '2026-12-12' },
        { label: 'Microsoft Fabric pricing', url: 'https://azure.microsoft.com/en-us/pricing/details/microsoft-fabric/', date: '2026-12-12' },
        { label: 'Directions on Microsoft: M365 E7 at $99', url: 'https://www.directionsonmicrosoft.com/m365-e7-to-launch-may-1-for-99-per-user-per-month/', date: '2026-12-12' },
        { label: 'TNW: Copilot, Foundry and Agent 365 figures', url: 'https://thenextweb.com/news/copilot-daily-users-nadella-foundry-agent-365', date: '2026-12-12' },
        { label: 'OpenAI Frontier', url: 'https://openai.com/business/frontier/', date: '2026-12-12' },
        { label: 'ChatGPT pricing', url: 'https://chatgpt.com/pricing/', date: '2026-12-12' },
        { label: 'TNW: OpenAI enterprise revenue overtakes consumer', url: 'https://thenextweb.com/news/openai-enterprise-revenue-overtakes-consumer-friar', date: '2026-12-12' },
        { label: 'Claude models overview (models, prices, platforms)', url: 'https://platform.claude.com/docs/en/about-claude/models/overview', date: '2026-12-12' },
        { label: 'Claude pricing (plans)', url: 'https://claude.com/pricing', date: '2026-12-12' },
        { label: '24/7 Wall St: Anthropic $81B run-rate (S-1 amendment)', url: 'https://247wallst.com/investing/2026/11/11/anthropic-says-its-revenue-run-rate-jumped-to-an-81-billion-run-rate/', date: '2026-12-12' },
        { label: 'Menlo Ventures: 2026 State of Enterprise AI (Anthropic investor)', url: 'https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/', date: '2026-12-12' },
        { label: 'BigQuery pricing', url: 'https://cloud.google.com/bigquery/pricing', date: '2026-12-12' },
        { label: 'Spanner pricing', url: 'https://cloud.google.com/spanner/pricing', date: '2026-12-12' },
        { label: 'AlloyDB pricing', url: 'https://cloud.google.com/alloydb/pricing', date: '2026-12-12' },
        { label: 'Gemini for business pricing', url: 'https://cloud.google.com/gemini/pricing', date: '2026-12-12' },
        { label: 'Gemini platform (model garden)', url: 'https://cloud.google.com/gemini/platform', date: '2026-12-12' },
        { label: 'Gemini platform name changes', url: 'https://docs.cloud.google.com/gemini/platform/name-changes', date: '2026-12-12' },
        { label: 'What’s new in the Gemini agent (third-party models in preview)', url: 'https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent', date: '2026-12-12' },
        { label: 'Lakehouse release notes (renames, catalog federation)', url: 'https://docs.cloud.google.com/lakehouse/docs/release-notes', date: '2026-12-12' },
        { label: 'BigQuery Omni introduction', url: 'https://docs.cloud.google.com/bigquery/docs/omni-introduction', date: '2026-12-12' },
        { label: 'Introducing Google Cloud Partner Network', url: 'https://cloud.google.com/blog/topics/partners/introducing-google-cloud-partner-network', date: '2026-12-12' },
        { label: 'CRN Australia: Google partner programme tier thresholds and partner reaction', url: 'https://www.crn.com.au/news/2026/cloud/google-partner-program-tiering-system-changes', date: '2026-12-12' },
        { label: 'Google Cloud Marketplace commit drawdown', url: 'https://docs.cloud.google.com/marketplace/docs/commit-drawdown', date: '2026-12-12' },
        { label: 'Microsoft MACC FAQ (marketplace drawdown)', url: 'https://learn.microsoft.com/en-us/marketplace/macc-frequently-asked-questions', date: '2026-12-12' },
        { label: 'AWS Migration Acceleration Program', url: 'https://aws.amazon.com/migration-acceleration-program/', date: '2026-12-12' },
        { label: 'Google Cloud locations', url: 'https://cloud.google.com/about/locations', date: '2026-12-12' },
        { label: 'AWS global infrastructure', url: 'https://aws.amazon.com/about-aws/global-infrastructure/', date: '2026-12-12' },
        { label: 'Azure geographies', url: 'https://azure.microsoft.com/en-us/explore/global-infrastructure/geographies/', date: '2026-12-12' },
      ],
    },
  ],
};
