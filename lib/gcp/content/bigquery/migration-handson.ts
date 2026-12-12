import type { Chapter, Source } from '../../types';

const D = '2026-12-12';
const S = {
  mig: { label: 'BigQuery docs: introduction to the BigQuery Migration Service', url: 'https://docs.cloud.google.com/bigquery/docs/migration-intro', date: D },
  loading: { label: 'BigQuery docs: loading data (load jobs, Data Transfer Service, Datastream)', url: 'https://docs.cloud.google.com/bigquery/docs/loading-data', date: D },
  pricing: { label: 'BigQuery pricing (on-demand, editions, free tier)', url: 'https://cloud.google.com/bigquery/pricing', date: D },
  editions: { label: 'BigQuery docs: editions and feature availability', url: 'https://docs.cloud.google.com/bigquery/docs/editions-intro', date: D },
  costs: { label: 'BigQuery docs: cost best practices (dry run, maximum bytes billed)', url: 'https://docs.cloud.google.com/bigquery/docs/best-practices-costs', date: D },
  sandbox: { label: 'BigQuery docs: the BigQuery sandbox', url: 'https://docs.cloud.google.com/bigquery/docs/sandbox', date: D },
  quotas: { label: 'BigQuery docs: custom query quotas', url: 'https://docs.cloud.google.com/bigquery/docs/custom-quotas', date: D },
  limits: { label: 'BigQuery docs: quotas and limits (partitions per table and per job)', url: 'https://docs.cloud.google.com/bigquery/quotas', date: D },
  part: { label: 'BigQuery docs: partitioned tables', url: 'https://docs.cloud.google.com/bigquery/docs/partitioned-tables', date: D },
  clust: { label: 'BigQuery docs: clustered tables', url: 'https://docs.cloud.google.com/bigquery/docs/clustered-tables', date: D },
  bqml: { label: 'BigQuery docs: introduction to AI and ML in BigQuery', url: 'https://docs.cloud.google.com/bigquery/docs/bqml-introduction', date: D },
  aiForecast: { label: 'GoogleSQL reference: AI.FORECAST', url: 'https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-ai-forecast', date: D },
  aiGenerate: { label: 'GoogleSQL reference: AI.GENERATE', url: 'https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-ai-generate', date: D },
  studio: { label: 'Blog: Looker Studio is Data Studio', url: 'https://cloud.google.com/blog/products/data-analytics/looker-studio-is-data-studio', date: D },
  cache: { label: 'BigQuery docs: using cached query results', url: 'https://docs.cloud.google.com/bigquery/docs/cached-results', date: D },
  omni: { label: 'BigQuery docs: BigQuery Omni introduction', url: 'https://docs.cloud.google.com/bigquery/docs/omni-introduction', date: D },
  lakehouseNotes: { label: 'Lakehouse release notes (catalog federation GA)', url: 'https://docs.cloud.google.com/lakehouse/docs/release-notes', date: D },
  psf: { label: 'Blog: Partner Consumption Packs (Partner Services Funds, Deal Acceleration Funds)', url: 'https://cloud.google.com/blog/topics/partners/partner-consumption-packs-accelerate-journey-to-the-cloud', date: D },
  fund750: { label: 'Blog: how the Google Cloud partner ecosystem is building the agentic enterprise (US$750M fund)', url: 'https://cloud.google.com/blog/topics/partners/how-google-cloud-partner-ecosystem-is-building-the-agentic-enterprise', date: D },
  dh: { label: 'Customer story: Delivery Hero (SAP BW finance data on BigQuery)', url: 'https://cloud.google.com/customers/deliveryherounifiedglobalfinancedata', date: D },
  ml: { label: 'Customer story: M Lhuillier', url: 'https://cloud.google.com/customers/mlhuillier', date: D },
  bidv: { label: 'Customer story: BIDV (with partner Cloud Ace)', url: 'https://cloud.google.com/customers/bidv', date: D },
  etsy: { label: 'Customer story: Etsy on Google Cloud Lakehouse', url: 'https://cloud.google.com/customers/etsy-lakehouse', date: D },
} satisfies Record<string, Source>;

export const chapter: Chapter = {
  id: 'bigquery/migration-handson',
  title: { zh: 'Migration 策略與真實 GCP 動手實驗', en: 'Migration strategy and hands-on labs in real GCP' },
  summary: {
    zh: '兩部分。**A 部**：企業點樣由 Teradata、Oracle Exadata、Netezza、SQL Server、Hadoop、Redshift、Snowflake 搬去 BigQuery，邊度最易出事，partner 喺邊一步賺錢。**B 部**（自選）：喺真 Google Cloud 帳戶做五個細實驗，由開 project、設好成本保護，到自己建 partition 表、行一個 model、砌一個 dashboard，每個實驗都有成本提示同清理步驟。',
    en: 'Two parts. **Part A**: how enterprises move from Teradata, Oracle Exadata, Netezza, SQL Server, Hadoop, Redshift and Snowflake to BigQuery, where it goes wrong, and at which step partners earn. **Part B** (optional): five small labs in a real Google Cloud account, from creating a project with cost guards to building a partitioned table, running a model and making a dashboard, each with cost precautions and cleanup.',
  },
  minutes: 45,
  outcomes: [
    { zh: '用七步講清楚一個數倉 migration，同每一步嘅產出', en: 'Describe a warehouse migration in seven steps and what each one produces' },
    { zh: '判斷幾時 lift-and-shift、幾時重新設計，同點解要 dual-run', en: 'Judge when to lift and shift versus re-architect, and why you dual-run' },
    { zh: '講得出每個來源系統最棘手嘅位，同幾時唔應該搬', en: 'Name the hardest part of each source system, and when not to migrate' },
    { zh: '親手喺 BigQuery 行過 query、睇過 dry run、比較過有冇 partition filter 嘅 bytes scanned', en: 'Have personally run queries in BigQuery, read a dry run, and compared bytes scanned with and without a partition filter' },
  ],
  blocks: [
    { t: 'p', body: {
      zh: '數倉 migration 係 Google Cloud data 業務最大單、週期最長、亦最依賴 partner 嘅項目類型。對你個角色，重點唔係識唔識做 migration，而係：**識估一個 migration 有幾難、難喺邊、應該搵邊類 partner、同幾時要勸客戶唔好搬。**',
      en: 'Warehouse migration is the largest, longest and most partner-dependent kind of project in Google Cloud\'s data business. For your role the point is not doing a migration yourself; it is **estimating how hard one is, where the difficulty sits, which kind of partner fits, and when to advise the customer not to migrate.**',
    } },

    /* ============================ PART A ============================ */
    { t: 'h', id: 'part-a', text: { zh: 'A 部 · 企業 migration 策略', en: 'Part A · Enterprise migration strategy' } },
    { t: 'callout', kind: 'key', title: { zh: '一個要先入腦嘅事實', en: 'One fact to absorb first' }, body: {
      zh: '搬 data 係最易嗰部分。一個舊數倉嘅真正重量喺佢周圍：幾千條 SQL 同存儲過程（stored procedure）、幾百條 ETL 工作、幾百張 report、同埋識用佢嘅人。**migration 嘅成本同風險，大部分喺 bytes 以外。** [!conv]',
      en: 'Moving the data is the easy part. The real weight of an old warehouse is everything around it: thousands of SQL scripts and stored procedures, hundreds of ETL jobs, hundreds of reports, and the people who know how to use it. **Most of a migration\'s cost and risk sits outside the bytes.** [!conv]',
    } },
    { t: 'flow', d: {
      title: { zh: '搬嘅唔止係一個 database，而係成個 ecosystem', en: 'You are moving an ecosystem, not a database' },
      cols: [
        { label: { zh: 'Upstream', en: 'Upstream' }, nodes: [
          { id: 'src', label: { zh: '業務系統', en: 'Source systems' }, sub: 'core banking · ERP', kind: 'source' },
          { id: 'etl', label: { zh: 'ETL 工具', en: 'ETL tools' }, sub: 'Informatica · DataStage · SSIS', kind: 'ingest', note: { zh: '每條 ETL 工作都有連去舊數倉嘅 connection 同方言特定嘅 SQL。要逐條改指向、重新測試。通常係工作量最大嘅一塊。', en: 'Every ETL job has a connection to the old warehouse and dialect-specific SQL. Each must be repointed and retested. Usually the largest block of work.' } },
        ] },
        { label: { zh: '舊數倉', en: 'Legacy warehouse' }, nodes: [
          { id: 'dw', label: 'Teradata / Exadata / …', sub: { zh: '表 + data', en: 'tables + data' }, kind: 'store' },
          { id: 'sp', label: { zh: '存儲過程、script', en: 'Procedures, scripts' }, sub: 'BTEQ · PL/SQL · T-SQL', kind: 'transform', note: { zh: '業務邏輯好多時住喺呢度，而且冇文件。自動翻譯處理到大部分 SQL，但程序式邏輯（游標、迴圈、錯誤處理）要人手重寫。', en: 'Business logic often lives here, undocumented. Automated translation handles most SQL, but procedural logic (cursors, loops, error handling) needs manual rewriting.' } },
        ] },
        { label: 'BigQuery Migration Service', nodes: [
          { id: 'assess', label: { zh: '評估', en: 'Assessment' }, kind: 'gov' },
          { id: 'trans', label: { zh: 'SQL 翻譯', en: 'SQL translation' }, sub: { zh: 'Batch／互動／API', en: 'batch / interactive / API' }, kind: 'transform' },
          { id: 'dts', label: 'Data Transfer Service', sub: { zh: 'schema + data', en: 'schema + data' }, kind: 'ingest' },
          { id: 'val', label: { zh: 'Data 驗證', en: 'Data validation' }, kind: 'gov' },
        ] },
        { label: { zh: '目標', en: 'Target' }, nodes: [
          { id: 'bq', label: 'BigQuery', sub: { zh: '表、view、pipeline', en: 'tables, views, pipelines' }, kind: 'analytics' },
        ] },
        { label: { zh: 'Downstream', en: 'Downstream' }, nodes: [
          { id: 'bi', label: { zh: 'BI report', en: 'BI reports' }, sub: 'Tableau · Power BI · Looker', kind: 'app', note: { zh: '每張 report 都要改指向同核對數字。user 對 migration 嘅印象幾乎全部嚟自呢度。', en: 'Each report must be repointed and its numbers reconciled. Users form almost their whole opinion of the migration here.' } },
          { id: 'apps', label: { zh: 'Downstream 系統', en: 'Downstream feeds' }, sub: { zh: '監管報送、風控', en: 'regulatory, risk' }, kind: 'app' },
        ] },
      ],
      edges: [
        { from: 'src', to: 'etl', animated: true }, { from: 'etl', to: 'dw', animated: true }, { from: 'dw', to: 'assess', dashed: true }, { from: 'sp', to: 'trans' }, { from: 'dw', to: 'dts', animated: true },
        { from: 'trans', to: 'bq' }, { from: 'dts', to: 'bq', animated: true }, { from: 'val', to: 'bq', dashed: true }, { from: 'bq', to: 'bi', animated: true }, { from: 'bq', to: 'apps', animated: true },
        { from: 'etl', to: 'bq', dashed: true, label: { zh: '改指向', en: 'repoint' } },
      ],
      caption: { zh: '[!fact] BigQuery Migration Service 嘅工具：評估、SQL 翻譯（batch、互動、API，Gemini 加強）、Data Transfer Service、data 驗證（Preview）、MCP server。Migration API 本身免費（輸入輸出 file 嘅 storage 照計）。', en: '[!fact] BigQuery Migration Service tools: assessment, SQL translation (batch, interactive, API, Gemini-enhanced), Data Transfer Service, data validation (Preview), an MCP server. The Migration API itself is free (storage for input and output files is billed normally).' },
    } },
    { t: 'steps', items: [
      { title: { zh: '1. 評估（Assess）', en: '1. Assess' }, body: {
        zh: '由舊系統抽取 metadata 同 query 日誌，交俾 [[bigquery-migration-service|BigQuery Migration Service]] 嘅 migration assessment 分析：有幾多 張 table、幾多條 query、邊啲 SQL 翻譯唔到、邊啲表根本冇人用、workload 點分佈。產出：一份清單同複雜度分級。\n\n最有價值嘅發現通常係「三成表同 report 已經冇人用」。唔搬嘅嘢係最平嘅 migration。[!conv]',
        en: 'Extract metadata and query logs from the old system and feed them to the migration assessment of the [[bigquery-migration-service|BigQuery Migration Service]]: how many tables, how many queries, which SQL will not translate, which tables nobody uses, how the workload is distributed. Output: an inventory with complexity grades.\n\nThe most valuable finding is usually "30% of tables and reports are no longer used". What you do not move is the cheapest migration. [!conv]',
      } },
      { title: { zh: '2. 規劃（Plan）', en: '2. Plan' }, body: {
        zh: '決定：lift-and-shift 定重新設計（見下表）；分幾波（wave）搬，每波係一組互相依賴嘅表、pipeline 同 report；目標 architecture （dataset 點分、edition、reservation、permission）；以及舊系統 contract 幾時到期（通常係成個計劃嘅硬期限）。',
        en: 'Decide: lift-and-shift or re-architect (see the table below); how many waves, each a group of interdependent tables, pipelines and reports; the target architecture (dataset layout, edition, reservations, access); and when the old system\'s contract expires (usually the hard deadline of the whole plan).',
      } },
      { title: { zh: '3. 搬 schema 同 data', en: '3. Migrate schema and data' }, body: {
        zh: '表定義轉成 BigQuery DDL（Migration Service 有 schema mapping，Preview）。歷史 data 用 **BigQuery Data Transfer Service** 或者匯出 file 經 Cloud Storage 載入；之後嘅 incremental 用 Datastream（CDC）或者改指向後嘅 ETL。趁機決定 partition 同 clustering，唔好照抄舊系統嘅 index。',
        en: 'Table definitions become BigQuery DDL (the Migration Service has schema mapping, in Preview). Historical data moves with the **BigQuery Data Transfer Service** or as exported files loaded through Cloud Storage; ongoing increments come from Datastream (CDC) or repointed ETL. Decide partitioning and clustering now rather than copying the old system\'s indexes.',
      } },
      { title: { zh: '4. 翻譯 SQL', en: '4. Translate SQL' }, body: {
        zh: '**batch 翻譯器**一次過轉幾千個 script；**互動翻譯器**俾工程師喺 console 逐條睇同改；**Translation API** 俾 partner 嘅工具鏈叫。自動翻譯處理到大部分標準 query；剩低嘅長尾（存儲過程、專有 function、動態 SQL）要人手，而呢個長尾決定咗項目長度。[!conv]',
        en: 'The **batch translator** converts thousands of scripts at once; the **interactive translator** lets engineers inspect and fix one statement at a time in the console; the **Translation API** is for a partner\'s own toolchain. Automation handles most standard queries; the long tail (stored procedures, proprietary functions, dynamic SQL) is manual, and that tail sets the length of the project. [!conv]',
      } },
      { title: { zh: '5. 驗證（Validate）', en: '5. Validate' }, body: {
        zh: '證明新舊兩邊數字一樣：行數、每欄嘅總和／最大最小值、逐行 hash 比對。工具：Migration Service 嘅 data 驗證（Preview）同 open source 嘅 Data Validation Tool。之後係 [[dual-run]]：兩邊同時行真實工作一段時間，逐張 report 對數。',
        en: 'Prove both sides give the same numbers: row counts, per-column sums and min / max, row-level hash comparison. Tools: the Migration Service\'s data validation (Preview) and the open-source Data Validation Tool. Then comes the [[dual-run|dual-run]]: both systems run real workloads for a period and each report is reconciled.',
      } },
      { title: { zh: '6. 切換（Cut over）', en: '6. Cut over' }, body: {
        zh: '逐波將 user 同 downstream 系統轉去 BigQuery，舊系統轉做唯讀，過咗保留期先關機。要有寫明嘅回滾條件。只有舊系統真係關咗，客戶先慳到錢；好多項目卡喺「最後 10% 永遠搬唔完，兩邊都要俾錢」。',
        en: 'Wave by wave, move users and downstream systems to BigQuery, make the old system read-only, and switch it off after a retention period. Have written rollback criteria. The customer saves money only when the old system is actually off; many projects stall at "the last 10% never finishes and we pay for both".',
      } },
      { title: { zh: '7. 優化（Optimise）', en: '7. Optimise' }, body: {
        zh: '照搬過嚟嘅 query 喺 BigQuery 未必有效率。切換之後：睇 `INFORMATION_SCHEMA.JOBS` 搵最貴嘅 query、加 partition filter 同 materialized view、由 on-demand 轉 reservation（或者相反）、設成本上限。呢一步決定客戶第二年續唔續、加唔加 use case。',
        en: 'Queries moved as-is are not necessarily efficient on BigQuery. After cutover: read `INFORMATION_SCHEMA.JOBS` for the most expensive queries, add partition filters and materialized views, move from on-demand to reservations (or back), set cost caps. This step decides whether the customer renews and adds use cases in year two.',
      } },
    ] },
    { t: 'matrix', m: {
      title: { zh: 'Lift-and-shift 定重新設計？', en: 'Lift and shift, or re-architect?' },
      cols: [{ zh: '', en: '' }, { zh: 'Lift-and-shift（照搬）', en: 'Lift and shift' }, { zh: '重新設計（re-architect）', en: 'Re-architect' }, { zh: '混合（最常見）', en: 'Hybrid (most common)' }],
      rows: [
        { head: { zh: '做法', en: 'Approach' }, cells: [{ zh: '表結構、SQL、report 盡量原樣搬', en: 'Move table structures, SQL and reports as they are' }, { zh: '趁機重做 data model、pipeline（ETL 改 ELT）、report', en: 'Redesign the data model, pipelines (ETL to ELT) and reports' }, { zh: '先照搬落地關舊系統，再逐個領域重做', en: 'Move as-is first to switch off the old system, then redesign one domain at a time' }] },
        { head: { zh: '好處', en: 'Upside' }, cells: [{ zh: '快；容易驗證（新舊可以逐個數對）；趕得切舊 contract 到期', en: 'Fast; easy to validate (numbers compare one for one); meets the old contract\'s end date' }, { zh: '用盡 BigQuery 嘅長處；清走技術債', en: 'Uses BigQuery\'s strengths fully; clears technical debt' }, { zh: '慳錢嘅日子嚟得早，改善又唔會冇期', en: 'Savings arrive early and improvement is not postponed forever' }] },
        { head: { zh: '代價', en: 'Downside' }, cells: [{ zh: '將舊設計嘅問題一齊搬過嚟；為舊系統寫嘅 query 喺 BigQuery 可能好貴', en: 'Carries the old design\'s problems along; queries written for the old system may be expensive on BigQuery' }, { zh: '慢、貴；冇得同舊數字直接對，驗證難；範圍易失控', en: 'Slow and costly; no direct comparison with old numbers, so validation is hard; scope creeps' }, { zh: '要有紀律：第二階段好易被取消', en: 'Needs discipline: phase two is easily cancelled' }] },
        { head: { zh: '幾時揀', en: 'Choose when' }, cells: [{ zh: '舊 contract 或硬件有硬期限（例如 appliance 停止支援）', en: 'A hard deadline on the old contract or hardware (an appliance reaching end of support, say)' }, { zh: '舊 model 已經撐唔住業務；或者數量細', en: 'The old model no longer serves the business; or the estate is small' }, { zh: '大部分大型企業', en: 'Most large enterprises' }] },
      ],
      highlight: 2,
      caption: { zh: '[!conv] 業界經驗，唔係 Google 官方方法論。', en: '[!conv] Industry practice, not an official Google methodology.' },
    } },
    { t: 'concept', c: {
      id: 'bq-dual-run',
      title: { zh: 'Dual-run（雙軌並行）', en: 'Dual-run' },
      en: 'Dual-run (parallel run)',
      oneLine: { zh: '切換之前，新舊兩個系統同時食同一批 data、行同一批工作，逐個數字對到一樣為止，先至敢關舊系統。', en: 'Before cutover, the old and new systems take the same data and run the same workloads side by side until every number matches; only then do you dare switch the old one off.' },
      plain: {
        zh: '驗證有兩層。第一層係 data：兩邊嘅表行數、總和一唔一樣。第二層係結果：同一張監管 report，兩邊出嘅數字一唔一樣。第二層難好多，因為中間隔住翻譯過嘅 SQL、改過嘅 pipeline、同兩個 engine 喺細節上嘅唔同（捨入、NULL 排序、時區、字串比較大細楷）。\n\nDual-run 就係俾時間呢啲差異浮出嚟。期間客戶要俾兩個系統嘅錢。',
        en: 'Validation has two layers. The first is data: do tables on both sides have the same row counts and sums? The second is results: does the same regulatory report give the same numbers on both sides? The second is far harder, because translated SQL, changed pipelines and engine differences in the details (rounding, NULL ordering, time zones, case sensitivity in string comparison) all sit in between.\n\nA dual-run gives those differences time to surface. The customer pays for two systems meanwhile.',
      },
      analogy: {
        zh: '好似換核心銀行系統：新舊系統平行行一個月結，日終結餘逐個戶口對，對到零差異先切。冇人會喺未對過數嘅情況下關舊 ledger。\n\n比喻唔啱嘅地方：數倉唔係 transaction 系統，錯咗唔會 real-time 蝕錢；所以業務方好易冇動力幫手對數，拖長 dual-run。',
        en: 'It is like replacing a core banking system: both run a month-end in parallel and end-of-day balances are reconciled account by account until the difference is zero. Nobody switches off the old ledger unreconciled.\n\nWhere the analogy breaks: a warehouse is not a transaction system and an error does not lose money at once, so business teams have little incentive to help reconcile and the dual-run drags.',
      },
      bridge: {
        zh: '同你將一個 LLM app 由一個 model 換去另一個一樣：你唔會直接換，你會用同一批 eval 兩邊行、比較輸出、睇差異係可接受定係 bug。Dual-run 就係數倉嘅 eval suite，分別係 ground truth 係「舊系統嘅數」，而舊系統自己都可能係錯。',
        en: 'It is the same as moving an LLM app from one model to another: you do not just switch; you run one eval set on both, compare outputs and decide whether each difference is acceptable or a bug. A dual-run is the warehouse\'s eval suite, except the ground truth is "the old system\'s number" and the old system may itself be wrong.',
      },
      flow: {
        cols: [
          { label: { zh: '同一批輸入', en: 'Same input' }, nodes: [{ id: 'in', label: { zh: '每日 data', en: 'Daily data' }, kind: 'source' }] },
          { label: { zh: '兩個系統', en: 'Two systems' }, nodes: [
            { id: 'old', label: { zh: '舊數倉', en: 'Legacy warehouse' }, sub: { zh: '仍然係正式版本', en: 'still the system of record' }, kind: 'store' },
            { id: 'new', label: 'BigQuery', sub: { zh: '影子運行', en: 'shadow run' }, kind: 'analytics' },
          ] },
          { label: { zh: '對數', en: 'Reconcile' }, nodes: [{ id: 'cmp', label: { zh: '逐表、逐 report 比較', en: 'Compare tables, reports' }, sub: 'Data Validation Tool', kind: 'gov', note: { zh: '差異分三類：新系統嘅 bug（要修）、engine 行為唔同（要決定跟邊個）、舊系統本身嘅錯（要業務方簽名接受新數字）。第三類最花時間。', en: 'Differences fall into three kinds: bugs in the new system (fix), engine behaviour differences (decide which to follow), and errors in the old system (the business must sign off on the new number). The third takes longest.' } }] },
          { label: { zh: '決定', en: 'Decision' }, nodes: [
            { id: 'go', label: { zh: '切換', en: 'Cut over' }, sub: { zh: '差異全部有解釋', en: 'all diffs explained' }, kind: 'app' },
            { id: 'fix', label: { zh: '修正再行', en: 'Fix and rerun' }, kind: 'transform' },
          ] },
        ],
        edges: [{ from: 'in', to: 'old', animated: true }, { from: 'in', to: 'new', animated: true }, { from: 'old', to: 'cmp' }, { from: 'new', to: 'cmp' }, { from: 'cmp', to: 'go' }, { from: 'cmp', to: 'fix', dashed: true }],
      },
      example: {
        zh: '[!illus] 一間銀行由 Teradata 搬去 BigQuery，dual-run 期間發現每日結餘 report 有 0.002% 嘅差。追落去：Teradata 嘅字串比較預設唔分大細楷，BigQuery 分；有一批戶口代號大細楷唔一致，喺舊系統 join 到，新系統 join 唔到。技術上係一行修正，但要風險部簽名確認，前後花咗三個星期。',
        en: '[!illus] A bank moving from Teradata to BigQuery finds a 0.002% difference in the daily balance report during the dual-run. The cause: Teradata string comparison is case-insensitive by default and BigQuery\'s is not; a batch of account codes with inconsistent case joined in the old system and not in the new. Technically a one-line fix, but risk had to sign it off, and it took three weeks end to end.',
      },
      why: {
        zh: 'Dual-run 係 migration 預算入面最常被低估嘅一項：兩份 platform 費、對數嘅人力、同業務方嘅時間。你同客戶或 partner 傾項目時，問一句「dual-run 計劃幾耐、邊個負責簽收差異」，就分得出邊個做過、邊個未做過。',
        en: 'The dual-run is the most underestimated line in a migration budget: two platform bills, reconciliation labour and business users\' time. Asking a customer or partner "how long is the dual-run and who signs off the differences" separates those who have done this from those who have not.',
      },
      relates: [
        { label: { zh: 'Data 驗證工具', en: 'Data validation tools' }, note: { zh: 'Migration Service 內置嘅驗證屬 Preview；open source 嘅 Data Validation Tool 由文件連結出去。[!fact]', en: 'Validation built into the Migration Service is in Preview; the open-source Data Validation Tool is linked from the docs. [!fact]' } },
        { label: { zh: '成本衝擊', en: 'Cost shock' }, note: { zh: 'Dual-run 亦係第一次見到真實 BigQuery bill 嘅時候。未調校嘅 query 喺 on-demand 可以好貴，要預先設 reservation 或者上限。', en: 'The dual-run is also the first sight of a real BigQuery bill. Untuned queries can be costly on-demand, so set a reservation or caps beforehand.' }, href: '/gcp/bigquery/performance-cost/' },
        { label: { zh: 'Partner funding', en: 'Partner funding' }, note: { zh: '兩邊俾錢嗰段時間，正係雲 vendor funding 最常被用嚟抵銷嘅位。具體條款唔公開。[!assume]', en: 'The period of paying twice is exactly where vendor funding is most often used as an offset. Specific terms are not public. [!assume]' }, href: '/gcp/partners/economics/' },
      ],
      misconceptions: [
        { wrong: { zh: '行數同總和對到，就可以切換。', en: 'If row counts and sums match, we can cut over.' }, right: { zh: '嗰個只係證明 data 搬啱咗。report 數字仲要過翻譯後嘅 SQL 同新 pipeline；真正要對嘅係 user 睇到嘅結果。', en: 'That only proves the data moved correctly. Report numbers still pass through translated SQL and new pipelines; what must reconcile is the result users see.' } },
        { wrong: { zh: 'Dual-run 愈長愈 security。', en: 'The longer the dual-run, the safer.' }, right: { zh: '長咗就係雙倍成本，而且團隊同業務方會疲勞。應該預先定好退出條件（例如連續兩個月結零未解釋差異），達到就切。', en: 'Longer means double cost, and the team and business users tire. Set exit criteria in advance (two consecutive month-ends with no unexplained differences, say) and cut over when they are met.' } },
        { wrong: { zh: '有差異就係新系統錯。', en: 'Any difference means the new system is wrong.' }, right: { zh: '好多時係舊系統一直錯緊，只係冇人發現。呢類差異要業務方決定跟邊個，係 governance 問題唔係技術問題。', en: 'Often the old system has been wrong all along and nobody noticed. The business must decide which number to follow; that is a governance question, not a technical one.' } },
      ],
      levels: {
        l100: { zh: '新舊系統平行行一段時間，對到數先關舊嘅；期間要俾兩份錢。', en: 'Run old and new in parallel for a while and switch the old one off only when the numbers reconcile; you pay for both meanwhile.' },
        l200: { zh: '分層驗證：schema → 行數同 aggregation → 逐行 hash → report 結果。按波（wave）做，每波有自己嘅 dual-run 同退出條件。舊系統喺成個期間仍然係正式版本（system of record）。', en: 'Layered validation: schema → row counts and aggregates → row-level hashes → report results. Done per wave, each with its own dual-run and exit criteria. The old system stays the system of record throughout.' },
        l300: { zh: '常見 engine 差異 [!conv]：字串比較大細楷（Teradata 預設唔分）；空字串同 NULL（Oracle 當空字串係 NULL）；DECIMAL 精度同捨入；整數除法；時區同 TIMESTAMP 語義；`ORDER BY` 之下 NULL 排前定排後；冇 `ORDER BY` 時行嘅次序（BigQuery 完全唔保證）；浮點數加總次序令尾數唔同。對數時要為浮點欄設容差，為其他欄要求完全一致。', en: 'Common engine differences [!conv]: case sensitivity in string comparison (Teradata is insensitive by default); empty string versus NULL (Oracle treats an empty string as NULL); DECIMAL precision and rounding; integer division; time zones and TIMESTAMP semantics; whether NULLs sort first or last under `ORDER BY`; row order without `ORDER BY` (BigQuery guarantees none); floating-point sums differing in the last digits because of summation order. Reconcile floating-point columns with a tolerance and everything else exactly.' },
      },
      money: {
        google: { zh: 'Dual-run 期間 BigQuery 已經有 consumption，但客戶仲未慳到舊系統嘅錢，係關係最脆弱嘅時候。Google 嘅利益係盡快切換。', en: 'During the dual-run BigQuery consumption has started but the customer has not yet saved on the old system; the relationship is at its most fragile. Google\'s interest is a fast cutover.' },
        partner: { zh: '對數同差異調查係大量人日；有自家自動化對數工具嘅 partner gross margin 高好多。[!conv]', en: 'Reconciliation and difference investigation are many person-days; partners with their own automated reconciliation tooling earn a much better margin. [!conv]' },
      },
      say: 'I would not judge a migration plan by how fast the data moves. I would ask how long the dual-run is, what the exit criteria are, and who in the business signs off the differences, because that is where these projects slip.',
      check: {
        q: { zh: 'Dual-run 第三個星期，財務 report 新舊相差 0.4%。Partner 追查後發現係舊系統一個存儲過程重複計咗某類 transaction，已經錯咗幾年。下一步應該係？', en: 'In week three of a dual-run, a finance report differs by 0.4% between old and new. The partner traces it to an old stored procedure that has double-counted one transaction type for years. What should happen next?' },
        options: [
          { zh: '喺 BigQuery 刻意重現同一個錯，等數字對到', en: 'Deliberately reproduce the same error in BigQuery so the numbers match' },
          { zh: '將證據交俾財務負責人，由業務方書面決定用邊個數，記錄低，再繼續', en: 'Take the evidence to the finance owner, have the business decide in writing which number stands, record it, then continue' },
          { zh: '當冇事，照切換', en: 'Ignore it and cut over' },
          { zh: '停止 migration', en: 'Stop the migration' },
        ],
        answer: 1,
        explain: { zh: '呢個係 governance 決定：過往報出去嘅數字可能要重列，唔係工程師可以話事。靜靜哋重現個錯或者靜靜哋改正，兩樣都會喺 audit 時出事。寫低決定同理由，先係專業做法。', en: 'This is a governance decision: previously reported figures may need restating, which is not an engineer\'s call. Quietly reproducing the error or quietly correcting it both cause trouble at audit. Recording the decision and its reasoning is the professional course.' },
      },
    } },
    { t: 'matrix', m: {
      title: { zh: '各個來源系統最棘手嘅位', en: 'The hardest part of each source system' },
      cols: [{ zh: '來源', en: 'Source' }, { zh: '客戶通常點解想搬', en: 'Why customers usually want to move' }, { zh: '最棘手', en: 'Hardest part' }, { zh: '老實講', en: 'Honest note' }],
      rows: [
        { head: 'Teradata', cells: [
          { zh: 'Authorization 同硬件 renewal 貴；capacity 加得慢', en: 'Expensive licence and hardware renewals; slow to add capacity' },
          { zh: 'BTEQ script、macro、存儲過程；SET table（自動 dedup）；字串比較預設唔分大細楷；FastLoad／TPT 載入工具；用 workload management 做嘅資源分配要改做 reservation', en: 'BTEQ scripts, macros, stored procedures; SET tables (automatic dedupe); case-insensitive string comparison by default; FastLoad / TPT load utilities; workload-management rules must become reservations' },
          { zh: '最成熟嘅 migration 路徑，工具同 partner 經驗最多；但通常係最大、最關鍵嘅系統，dual-run 最長', en: 'The most mature migration path with the most tooling and partner experience; but usually the largest and most critical system, with the longest dual-run' },
        ] },
        { head: 'Oracle / Exadata', cells: [
          { zh: 'Authorization 成本；Exadata 硬件更新', en: 'Licence cost; Exadata hardware refresh' },
          { zh: 'PL/SQL package（大量程序式邏輯）；空字串等於 NULL；sequence、DB link、materialized view log；好多時同一部機同時行 transaction 同分析', en: 'PL/SQL packages (lots of procedural logic); empty string equals NULL; sequences, DB links, materialized view logs; often one machine runs transactions and analytics together' },
          { zh: '唔係全部都應該去 BigQuery：transaction 部分屬於 AlloyDB、Spanner 或者留喺 Oracle。先分清邊啲係analytics workload', en: 'Not all of it belongs in BigQuery: the transactional part belongs in AlloyDB, Spanner or stays on Oracle. First separate out the analytical workload' },
        ] },
        { head: 'IBM Netezza', cells: [
          { zh: 'Appliance 停止支援，硬期限', en: 'Appliance end of support: a hard deadline' },
          { zh: 'NZPLSQL 存儲過程；nzsql／nzload script；distribution key 同 zone map 嘅調校經驗要轉做 partition clustering', en: 'NZPLSQL stored procedures; nzsql / nzload scripts; tuning knowledge of distribution keys and zone maps must become partitioning and clustering' },
          { zh: '期限逼住，多數 lift-and-shift；SQL 相對標準，係較易嘅一類', en: 'Deadline-driven, so mostly lift and shift; the SQL is relatively standard, making this one of the easier sources' },
        ] },
        { head: 'SQL Server / Synapse', cells: [
          { zh: '規模到頂；想用雲端 AI', en: 'Hitting scale limits; wanting cloud AI' },
          { zh: 'T-SQL 存儲過程；SSIS（ETL）、SSAS（cube）、SSRS（report）成套都要搵替代；SQL Agent scheduling', en: 'T-SQL stored procedures; the SSIS (ETL), SSAS (cubes) and SSRS (reports) stack all need replacements; SQL Agent schedules' },
          { zh: 'Data 量通常唔大，難喺邏輯同周邊工具。客戶如果深度用 Microsoft（Power BI、Fabric、Entra），Microsoft 嘅方案可能先係順路嗰個。我查嘅 Migration Service 來源名單冇列 SQL Server，翻譯器支援邊啲方言要另外核對 [!assume]', en: 'Data volume is usually modest; the difficulty is logic and surrounding tools. If the customer is deep in Microsoft (Power BI, Fabric, Entra), Microsoft\'s offer may be the natural path. The Migration Service source list I checked does not name SQL Server; verify which dialects the translator supports [!assume]' },
        ] },
        { head: 'Hadoop / Hive', cells: [
          { zh: '集群運維貴；發行版 authorization；人才難請', en: 'Costly cluster operations; distribution licences; scarce skills' },
          { zh: '唔止係 SQL：HDFS → Cloud Storage；Hive 表 → Iceberg／Lakehouse；Spark 工作 → Managed Service for Apache Spark（前稱 Dataproc）或者重寫做 SQL；Oozie → Managed Service for Apache Airflow（前稱 Cloud Composer）；Ranger／Kerberos permission → IAM 同 policy tag', en: 'More than SQL: HDFS → Cloud Storage; Hive tables → Iceberg / Lakehouse; Spark jobs → Managed Service for Apache Spark (formerly Dataproc) or rewritten as SQL; Oozie → Managed Service for Apache Airflow (formerly Cloud Composer); Ranger / Kerberos permissions → IAM and policy tags' },
          { zh: '呢個係 lakehouse migration，唔係數倉 migration。Migration Service 有「open lakehouse migration」將 Hive Metastore metadata 搬去 Lakehouse catalog。Databricks 係呢類客戶嘅主要 competitor [!fact]', en: 'This is a lakehouse migration, not a warehouse migration. The Migration Service has an "open lakehouse migration" that moves Hive Metastore metadata to the Lakehouse catalog. Databricks is the main competitor for these customers [!fact]' },
        ] },
        { head: 'Amazon Redshift', cells: [
          { zh: '想用 BigQuery 嘅 serverless 同 AI；或者公司策略轉雲', en: 'Wanting BigQuery\'s serverless model and AI; or a corporate cloud change' },
          { zh: 'SQL 接近（Postgres 系）；DIST／SORT key → partition clustering；真正難嘅係 cross-cloud：egress 費、應用仲喺 AWS、data 來源喺 S3', en: 'SQL is close (Postgres family); DIST / SORT keys → partitioning and clustering; the real difficulty is cross-cloud: egress fees, applications still on AWS, sources in S3' },
          { zh: '如果應用同 data 來源都留喺 AWS，全搬未必合理；可以用 borderless Lakehouse（Glue catalog federation，GA）或者 Omni 原地查 [!fact]', en: 'If the applications and data sources stay in AWS, a full move may not make sense; the borderless Lakehouse (Glue catalog federation, GA) or Omni can query in place [!fact]' },
        ] },
        { head: 'Snowflake', cells: [
          { zh: '成本；想整合去一朵雲；想用 Gemini', en: 'Cost; consolidating onto one cloud; wanting Gemini' },
          { zh: 'SQL 相似；VARIANT → JSON；Streams／Tasks、Snowpipe 要搵對應；pricing model 由 warehouse credit 變 slot／bytes，成本要重新建模', en: 'Similar SQL; VARIANT → JSON; Streams / Tasks and Snowpipe need equivalents; pricing moves from warehouse credits to slots / bytes, so costs must be remodelled' },
          { zh: '兩個都係現代雲數倉，純技術理由最弱。除非有清晰嘅商業原因，否則 federate（Snowflake Horizon catalog，GA）加新 use case 落 BigQuery，通常好過全搬 [!conv]', en: 'Both are modern cloud warehouses, so the purely technical case is weakest. Without a clear commercial reason, federating (Snowflake Horizon catalog, GA) and landing new use cases on BigQuery usually beats a full move [!conv]' },
        ] },
      ],
      caption: { zh: '「最棘手」一欄係業界經驗 [!conv]。[!fact] Migration Service 文件列出嘅來源：Amazon Redshift、Hadoop／Hive／Spark、Databricks、IBM Netezza、Oracle 同 Exadata、Snowflake、Teradata。', en: 'The "hardest part" column is industry experience [!conv]. [!fact] Sources listed in the Migration Service docs: Amazon Redshift, Hadoop / Hive / Spark, Databricks, IBM Netezza, Oracle and Exadata, Snowflake, Teradata.' },
    } },
    { t: 'matrix', m: {
      title: { zh: '五個典型風險', en: 'Five typical risks' },
      cols: [{ zh: '風險', en: 'Risk' }, { zh: '點樣出事', en: 'How it goes wrong' }, { zh: '點樣早啲發現', en: 'How to spot it early' }, { zh: '緩解', en: 'Mitigation' }],
      rows: [
        { head: { zh: '存儲過程', en: 'Stored procedures' }, cells: [{ zh: '自動翻譯率睇落好高，但剩低嗰批係最複雜、最關鍵嘅', en: 'The automated translation rate looks high, but what remains is the most complex and most critical' }, { zh: '評估報告入面按複雜度分級，唔好只睇總百分比', en: 'Read the assessment by complexity grade, not just the overall percentage' }, { zh: '將程序式邏輯重寫做 SQL pipeline（Dataform）而唔係逐行翻譯', en: 'Rewrite procedural logic as SQL pipelines (Dataform) rather than translating line by line' }] },
        { head: { zh: 'ETL 改指向', en: 'ETL rewiring' }, cells: [{ zh: '幾百條工作逐條改 connection、改方言、重測', en: 'Hundreds of jobs each need a new connection, dialect changes and retesting' }, { zh: '數一數 ETL 工作數量同用緊邊個工具、邊個版本', en: 'Count the ETL jobs and note which tool and version' }, { zh: '如果工具支援 BigQuery，先改指向；之後先考慮轉 ELT', en: 'If the tool supports BigQuery, repoint first; consider ELT later' }] },
        { head: { zh: 'BI 改指向', en: 'BI repointing' }, cells: [{ zh: 'Report 數字唔同、變慢，user 對成個項目失去信心', en: 'Report numbers differ or slow down and users lose faith in the whole project' }, { zh: '睇使用日誌：邊啲 report 真係有人用', en: 'Check usage logs: which reports are actually used' }, { zh: '只搬有人用嘅；每波搵業務代表簽收', en: 'Move only what is used; have a business representative sign off each wave' }] },
        { head: { zh: '成本衝擊', en: 'Cost shock' }, cells: [{ zh: '為舊系統寫嘅 query （`SELECT *`、冇日期條件）喺 on-demand 每條掃全表', en: 'Queries written for the old system (`SELECT *`, no date predicate) scan whole tables on-demand' }, { zh: 'Dual-run 第一個星期就睇 `INFORMATION_SCHEMA.JOBS`', en: 'Read `INFORMATION_SCHEMA.JOBS` in the first week of the dual-run' }, { zh: '一開始就設 reservation 或自訂每日配額、`require_partition_filter`、maximum bytes billed', en: 'Set a reservation or custom daily quota, `require_partition_filter` and maximum bytes billed from day one' }] },
        { head: { zh: '技能', en: 'Skills' }, cells: [{ zh: 'DBA 嘅調校經驗（index、統計）用唔著；新嘅心法（partition、slot、成本）冇人識', en: 'DBA tuning know-how (indexes, statistics) no longer applies; nobody knows the new habits (partitions, slots, cost)' }, { zh: '問客戶邊個會喺切換後第二日負責個 platform', en: 'Ask the customer who will run the platform the day after cutover' }, { zh: '培訓寫入 SOW；migration 期間同客戶團隊 pair，唔好做完先交', en: 'Write training into the SOW; pair with the customer\'s team during the migration instead of handing over at the end' }] },
      ],
      caption: { zh: '[!conv] 業界經驗。', en: '[!conv] Industry experience.' },
    } },
    { t: 'matrix', m: {
      title: { zh: 'Partner 喺每一步賺乜，同公開嘅 funding 名', en: 'What partners earn at each step, and the publicly named funding' },
      cols: [{ zh: '階段', en: 'Phase' }, { zh: 'Partner 嘅工作', en: 'Partner work' }, { zh: '收入性質', en: 'Revenue type' }, { zh: '公開提過嘅 Google funding', en: 'Google funding named in public' }],
      rows: [
        { head: { zh: '評估', en: 'Assess' }, cells: [{ zh: '行 assessment、寫 business case、TCO 比較', en: 'Run the assessment, write the business case, compare TCO' }, { zh: '細額、固 pricing；多數係虧本或打和嘅入場券', en: 'Small, fixed-price; often a loss-leading or break-even entry ticket' }, { zh: '**Deal Acceleration Funds（DAF）**：Google 講明用於 assessment、workshop 同 POC [!fact]', en: '**Deal Acceleration Funds (DAF)**: Google states they fund assessments, workshops and proofs of concept [!fact]' }] },
        { head: { zh: '規劃同搬遷', en: 'Plan and migrate' }, cells: [{ zh: 'Schema、data、SQL 翻譯、ETL 同 BI 改指向、項目管理', en: 'Schema, data, SQL translation, ETL and BI repointing, programme management' }, { zh: '主要收入：大量人日，T&M 或者按波固 pricing', en: 'The main revenue: many person-days, T&M or fixed price per wave' }, { zh: '**Partner Services Funds（PSF）**：funding partner delivery 嘅服務，例如 migration plan；「Consumption Packs」係預先批核嘅範本 [!fact]。RaMP（Rapid Migration and Modernization Program）有公開條款頁，但我未讀到內文 [!assume]', en: '**Partner Services Funds (PSF)**: fund partner-delivered services such as migration plans; "Consumption Packs" are pre-approved templates [!fact]. RaMP (Rapid Migration and Modernization Program) has a public terms page whose body I could not read [!assume]' }] },
        { head: { zh: '驗證同切換', en: 'Validate and cut over' }, cells: [{ zh: '對數、dual-run 支援、切換演練', en: 'Reconciliation, dual-run support, cutover rehearsals' }, { zh: '人日；有自家對數工具嘅話 gross margin 高', en: 'Person-days; high margin with proprietary reconciliation tooling' }, { zh: '冇搵到針對呢步嘅公開計劃', en: 'No public programme found for this step specifically' }] },
        { head: { zh: '優化同營運', en: 'Optimise and run' }, cells: [{ zh: '成本調校、managed service、培訓', en: 'Cost tuning, managed service, training' }, { zh: '經常性收入（月費）', en: 'Recurring revenue (monthly fee)' }, { zh: '如果 partner 同時轉售 Google Cloud，consumption 帶嚟轉售 gross margin 同獎勵；比率唔公開 [!assume]', en: 'If the partner also resells Google Cloud, consumption brings resale margin and incentives; rates are not public [!assume]' }] },
        { head: { zh: '之後嘅 AI use case', en: 'AI use cases afterwards' }, cells: [{ zh: 'BigQuery ML、data agent、Gemini Enterprise', en: 'BigQuery ML, data agents, Gemini Enterprise' }, { zh: '新項目；migration 做得好先有', en: 'New projects, available only if the migration went well' }, { zh: '2026-04 公佈嘅 US$750M agentic AI partner 基金，同 Gemini Enterprise Transformation 計劃 [!fact]', en: 'The US$750M agentic-AI partner fund announced in April 2026 and the Gemini Enterprise Transformation program [!fact]' }] },
      ],
      caption: { zh: 'Funding 比例、每單上限、審批準則同申領證據要求全部**唔公開**。唔好喺面試講具體百分比；可以講嘅係：三大雲 vendor 都 funding partner 嘅售前同早期 delivery，因為 consumption 會跟住嚟 [!conv]。公開條款亦講明 PSF 唔可以用嚟抵銷客戶自己嘅 Google Cloud 消費（二手來源）[!assume]。', en: 'Funding percentages, per-deal caps, approval criteria and claim evidence rules are all **not public**. Do not quote specific percentages in an interview; what you can say is that all three hyperscalers fund partners\' pre-sales and early delivery because consumption follows [!conv]. Public terms also indicate PSF may not be used to offset the customer\'s own Google Cloud spend (secondary source) [!assume].' },
    } },
    { t: 'cards', cols: 2, items: [
      { title: 'Delivery Hero', tag: { zh: 'SAP BW → BigQuery', en: 'SAP BW → BigQuery' }, kind: 'analytics', body: { zh: '[!fact] 財務 data 由 SAP BW 現代化去 BigQuery：bill 處理由 10 小時減到 3 小時，delivery 時間減 40%，每年慳超過 €100K。', en: '[!fact] Finance data modernised from SAP BW onto BigQuery: billing processing from 10 hours to 3, delivery time down 40%, more than €100K saved a year.' } },
      { title: 'BIDV', tag: { zh: '越南銀行 · partner：Cloud Ace', en: 'Bank, Vietnam · partner: Cloud Ace' }, kind: 'analytics', body: { zh: '[!fact] 喺 BigQuery 上面起混合式分析同 MLOps platform （raw／staging／gold 三層）：model deployment 由 60 日以上減到 30 日以內，delivery 由 12 個月減到 7 個月。APAC 金融業加具名 partner 嘅公開案例唔多，呢個值得記。', en: '[!fact] A hybrid analytics and MLOps platform on BigQuery (raw / staging / gold layers): model deployment from 60+ days to under 30, delivery from 12 months to 7. Public APAC financial-services stories that name a partner are scarce; this one is worth remembering.' } },
      { title: 'Etsy', tag: { zh: 'Lakehouse migration', en: 'Lakehouse migration' }, kind: 'store', body: { zh: '[!fact] 3 PB migration 到 Google Cloud Lakehouse（Iceberg）。係「搬去 open format」而唔係「搬入 native table」嘅例子。', en: '[!fact] 3 PB migrated to Google Cloud Lakehouse (Iceberg). An example of moving to an open format rather than into native tables.' } },
      { title: 'M Lhuillier', tag: { zh: '菲律賓金融服務', en: 'Financial services, Philippines' }, kind: 'analytics', body: { zh: '[!fact] 10 個以上核心系統搬去 Google Cloud，BigQuery 做數倉；原定 2 年嘅計劃 8 個月完成；服務 2,500 萬以上客戶、3,000 間以上分行。', en: '[!fact] More than 10 core systems moved to Google Cloud with BigQuery as the warehouse; a 2-year plan completed in 8 months; 25M+ customers and 3,000+ branches.' } },
    ] },
    { t: 'scenario', s: {
      id: 'scn:bq-migration-teradata',
      title: { zh: '判斷練習：Teradata renewal 前九個月', en: 'Judgement exercise: nine months before a Teradata renewal' },
      context: {
        zh: '[!illus] 一間東南亞銀行嘅 Teradata contract 九個月後到期，renewal 報價加咗 25%。CIO 想搬去 BigQuery。你係 Google 嘅 partner 經理，要決定點樣同 partner 一齊接呢單。',
        en: '[!illus] A Southeast Asian bank\'s Teradata contract expires in nine months and the renewal quote is up 25%. The CIO wants to move to BigQuery. You are Google\'s partner manager deciding how to approach the deal with a partner.',
      },
      facts: [
        { k: { zh: 'Data 量', en: 'Data volume' }, v: '180 TB' },
        { k: { zh: 'SQL script／存儲過程', en: 'SQL scripts / stored procedures' }, v: '6,200 / 340' },
        { k: { zh: 'ETL 工作', en: 'ETL jobs' }, v: { zh: '900（Informatica）', en: '900 (Informatica)' } },
        { k: { zh: 'Report', en: 'Reports' }, v: { zh: '1,400（估計四成冇人用）', en: '1,400 (an estimated 40% unused)' } },
        { k: { zh: '監管報送', en: 'Regulatory reports' }, v: { zh: '每月 35 份，由數倉出', en: '35 a month, produced from the warehouse' } },
      ],
      steps: [
        { prompt: { zh: 'CIO 問：「九個月搬得晒嗎？我唔想 renewal。」你點答？', en: 'The CIO asks: "Can it all be moved in nine months? I do not want to renew."' }, options: [
          { label: { zh: '「得，BigQuery migration 工具自動化程度好高。」', en: '"Yes, the BigQuery migration tooling is highly automated."' }, score: 0, feedback: { zh: '過度承諾。340 個存儲過程、900 條 ETL、35 份監管 report 加 dual-run，九個月全部切換係高風險。失敗嘅話客戶要用緊急價 renewal，仲要俾兩邊錢，Google 同 partner 嘅信譽一齊蝕。', en: 'An over-promise. With 340 stored procedures, 900 ETL jobs, 35 regulatory reports and a dual-run, full cutover in nine months is high risk. If it fails the customer renews at an emergency price while paying both sides, and Google and the partner both lose credibility.' } },
          { label: { zh: '「先做四至六星期評估，之後先講得出邊啲九個月內搬得走。同時我建議你同 Teradata 傾一個短期 renewal 做保險。」', en: '"Let us run a four-to-six-week assessment first; then we can say what can move within nine months. Meanwhile I suggest negotiating a short Teradata extension as insurance."' }, score: 2, feedback: { zh: '啱。評估將「搬唔搬得晒」由意見變成 data；短期 renewal 拆走個硬期限，令 migration 唔使為趕死線而冒險。主動建議客戶同 competitor 續短約聽落反直覺，但正係呢種老實令 CIO 信你。', en: 'Right. The assessment turns "can it all move" from opinion into data, and a short extension removes the hard deadline so the migration need not take risks to hit it. Advising the customer to extend with the incumbent sounds counter-intuitive, yet that honesty is what earns the CIO\'s trust.' } },
          { label: { zh: '「九個月太趕，建議 renewal 三年，之後再算。」', en: '"Nine months is too tight; renew for three years and revisit later."' }, score: 0, feedback: { zh: '放棄咗個機會，亦冇幫到客戶：三年後同一個問題會再嚟，而且冇咗而家嘅談判籌碼。', en: 'It gives up the opportunity and does not help the customer: the same problem returns in three years without today\'s negotiating leverage.' } },
        ] },
        { prompt: { zh: '評估做完：七成 SQL 可以自動翻譯；監管報送用到 60 個最複雜嘅存儲過程。點樣排波次？', en: 'The assessment is done: 70% of the SQL translates automatically; regulatory reporting depends on the 60 most complex stored procedures. How do you sequence the waves?' }, options: [
          { label: { zh: '先搬監管報送，因為最重要', en: 'Regulatory reporting first, because it matters most' }, score: 0, feedback: { zh: '最重要 = 出錯代價最高 = dual-run 最長。放第一波，團隊未熟新 platform 就要處理最難嘅嘢，而且第一個成果要好耐先出到。', en: 'Most important means costliest to get wrong and the longest dual-run. In wave one, a team still new to the platform meets the hardest material, and the first result takes a long time to appear.' } },
          { label: { zh: '先搬一個自成一體、user 多、邏輯簡單嘅領域（例如市場推廣分析），最後先搬監管報送', en: 'Start with a self-contained, widely used, simple domain (marketing analytics, say) and leave regulatory reporting to last' }, score: 2, feedback: { zh: '啱。第一波要快、要見得到、風險要低：建立信心、練熟流程、開始減舊系統負載。監管報送放後面，團隊嗰陣已經有經驗，亦有足夠時間 dual-run 兩個月結。', en: 'Right. Wave one should be fast, visible and low-risk: it builds confidence, drills the process and starts taking load off the old system. Regulatory reporting goes later, when the team is experienced and there is time to dual-run two month-ends.' } },
          { label: { zh: '全部一齊搬，一次過切換', en: 'Move everything together and cut over once' }, score: 0, feedback: { zh: 'Big-bang 切換冇得分段驗證，任何一個問題都會擋住全部。對銀行嚟講幾乎唔會過到風險委員會。', en: 'A big-bang cutover allows no staged validation, and any single problem blocks everything. For a bank it will almost never pass the risk committee.' } },
        ] },
        { prompt: { zh: 'Partner 問你：「Google 會 funding 幾多？」', en: 'The partner asks you: "How much will Google fund?"' }, options: [
          { label: { zh: '即刻應承一個百分比，等 partner 落實人手', en: 'Promise a percentage on the spot so the partner can commit staff' }, score: 0, feedback: { zh: 'Funding 要按計劃規則同內部審批，你未批就應承，等於用自己嘅信譽做擔保。批唔到嘅話，partner 已經落咗成本。', en: 'Funding follows programme rules and internal approval; promising before approval stakes your own credibility. If it is not approved, the partner has already sunk the cost.' } },
          { label: { zh: '講清楚邊類 funding 適用於邊個階段（評估類、delivery 類）、要啲乜資料去申請，同埋批核前唔可以當係已經有', en: 'Explain which kind of funding fits which phase (assessment-type, delivery-type), what the application needs, and that nothing counts until it is approved' }, score: 2, feedback: { zh: '啱。公開資料講明 DAF 用於評估同 POC、PSF 用於 partner delivery 嘅服務；具體比例同上限唔公開，要按當時嘅計劃規則。幫 partner 準備好申請材料（預計 consumption、SOW、milestone）先係你嘅增值。[!assume]', en: 'Right. Public material says DAF funds assessments and POCs and PSF funds partner-delivered services; ratios and caps are not public and follow the programme rules of the day. Helping the partner prepare the application (projected consumption, SOW, milestones) is where you add value. [!assume]' } },
          { label: { zh: '叫 partner 自己睇 partner portal', en: 'Tell the partner to look at the partner portal themselves' }, score: 1, feedback: { zh: '唔算錯，但冇增值。Partner 經理嘅價值正係幫 partner 行通呢啲流程。', en: 'Not wrong, but it adds nothing. A partner manager\'s value is precisely helping the partner through these processes.' } },
        ] },
      ],
      debrief: {
        zh: '三個決定背後係同一個原則：**將風險攤開，令每一步都可以驗證同回頭。** 評估先行、短期 renewal 做保險、由易到難排波次、未批嘅 funding 唔好當有。呢啲都唔係 Google 嘅官方流程，係做過 migration 嘅人嘅共識。[!conv]',
        en: 'One principle sits behind all three decisions: **spread the risk so every step can be verified and reversed.** Assess first, insure with a short extension, sequence waves from easy to hard, and never count funding before approval. None of this is an official Google process; it is the consensus of people who have done migrations. [!conv]',
      },
    } },
    { t: 'say', audience: { zh: '對住考慮 migration 嘅 CIO', en: 'To a CIO considering a migration' }, en: 'Moving the data is the easy ten percent. The work is the stored procedures, the ETL jobs and the reports, and the risk is the period when you pay for both systems. So I would start with an assessment that tells us what not to move, sequence the waves from simple to critical, and agree the dual-run exit criteria before we write a single line of SQL.', zh: '搬 data 係最易嗰一成。真正嘅工作係存儲過程、ETL 同 report，風險係兩邊都要俾錢嗰段時間。所以我會由一個話俾我哋知「邊啲唔使搬」嘅評估開始，由簡單到關鍵排波次，並且喺寫第一行 SQL 之前就定好 dual-run 嘅退出條件。' },

    /* ============================ PART B ============================ */
    { t: 'h', id: 'part-b', text: { zh: 'B 部 · 自選動手實驗（真 Google Cloud 帳戶）', en: 'Part B · Optional hands-on labs (a real Google Cloud account)' } },
    { t: 'p', body: {
      zh: '本地 [SQL 實驗室](/gcp/bigquery/playground/) 教到你 SQL，但有三樣嘢只有真 BigQuery 先感受到：dry run 嘅 bytes 數字、partition filter 對 bill 嘅影響、同埋喺 SQL 入面行 model。以下五個實驗每個 10–20 分鐘，照住做應該唔使錢或者只係幾毫子；每個都寫明邊樣免費、邊樣可能收錢、點樣清理。',
      en: 'The local [SQL playground](/gcp/bigquery/playground/) teaches the SQL, but three things can be felt only in real BigQuery: the bytes figure from a dry run, what a partition filter does to the bill, and running a model from SQL. Each of the five labs below takes 10–20 minutes and, followed as written, should cost nothing or a few cents; each states what is free, what could cost money and how to clean up.',
    } },
    { t: 'callout', kind: 'warn', title: { zh: '開始之前', en: 'Before you start' }, body: {
      zh: '- Console 嘅選單名同位置成日改。以下路徑係 2026-12 嘅寫法；搵唔到就用 console 頂部嘅搜尋。\n- 價錢係 list price，[!fact] on-demand query $6.25 / TiB，每月頭 1 TiB 免費；storage 每月頭 10 GiB 免費。\n- 命令入面嘅 `bq-lab-yourname` 要換做你自己嘅 project ID（全球唯一）。\n- 最穩陣嘅做法：用 **Cloud Shell**（console 右上角嘅終端機圖示），入面已經裝好 `gcloud` 同 `bq`，唔使喺自己部機裝嘢。',
      en: '- Console menu names and locations change often. The paths below are as of December 2026; if you cannot find one, use the search bar at the top of the console.\n- Prices are list prices: [!fact] on-demand queries cost $6.25 per TiB with the first 1 TiB per month free; the first 10 GiB of storage per month is free.\n- Replace `bq-lab-yourname` in commands with your own project ID (globally unique).\n- The safest route is **Cloud Shell** (the terminal icon at the top right of the console): `gcloud` and `bq` are preinstalled and nothing goes on your own machine.',
    } },

    /* ---------- Lab 0 ---------- */
    { t: 'h', id: 'lab-0', text: { zh: 'Lab 0 · 開 project，裝好三重成本保護', en: 'Lab 0 · Create a project and fit three layers of cost protection' } },
    { t: 'p', body: {
      zh: '**目標**：有一個獨立嘅 project 做實驗，並且設好三道防線，等你之後點亂試都唔會收到嚇親人嘅 bill。',
      en: '**Goal**: a dedicated project for the labs with three lines of defence, so that nothing you try later can produce a frightening bill.',
    } },
    { t: 'matrix', m: {
      title: { zh: '兩條路，揀一條', en: 'Two paths: choose one' },
      cols: [{ zh: '', en: '' }, { zh: 'A：BigQuery sandbox（唔使信用卡）', en: 'A: BigQuery sandbox (no credit card)' }, { zh: 'B：連結 billing account', en: 'B: Link a billing account' }],
      rows: [
        { head: { zh: '會唔會收錢', en: 'Can it charge you' }, cells: [{ zh: '唔會，冇 billing account 就冇得收', en: 'No: with no billing account there is nothing to charge' }, { zh: '會，超出免費額度就收；所以要做下面三道防線', en: 'Yes, beyond the free tier; hence the three defences below' }] },
        { head: { zh: '額度', en: 'Allowance' }, cells: [{ zh: 'Query 每月 1 TiB；storage 10 GiB [!fact]', en: '1 TiB of queries per month; 10 GiB of storage [!fact]' }, { zh: '同一個免費額度，之後按量收費', en: 'The same free tier, then pay as you go' }] },
        { head: { zh: '限制', en: 'Limits' }, cells: [{ zh: '表、view、partition 60 日後自動過期；唔支援 DML、streaming、Data Transfer Service 同只限 edition 嘅功能 [!fact]', en: 'Tables, views and partitions expire after 60 days; no DML, streaming, Data Transfer Service or edition-only features [!fact]' }, { zh: '冇以上限制', en: 'None of those limits' }] },
        { head: { zh: '啱邊個實驗', en: 'Good for' }, cells: [{ zh: 'Lab 1 肯定得。Lab 2 有問題：partition 60 日過期係按 partition 日期計，舊日期嘅 partition 可能一建立就過期 [!assume]。Lab 3、4 視乎功能，唔得就會出 `billingNotEnabled` 錯誤', en: 'Lab 1 for certain. Lab 2 is a problem: the 60-day partition expiry counts from the partition\'s date, so partitions with old dates may expire as soon as they are created [!assume]. Labs 3 and 4 depend on the feature; unsupported ones return a `billingNotEnabled` error' }, { zh: '全部實驗。建議用呢條路，配合三道防線', en: 'Every lab. Recommended, together with the three defences' }] },
      ],
    } },
    { t: 'steps', items: [
      { title: { zh: '開 project', en: 'Create the project' }, body: { zh: 'Console 頂部嘅 project 選擇器 → **New project** → 名：`bq-lab-yourname`。之後確保頂部揀咗呢個 project。喺搜尋列打 BigQuery 入去；BigQuery API 喺新 project 預設已經啟用。', en: 'Project picker at the top of the console → **New project** → name it `bq-lab-yourname`. Make sure it is selected at the top. Type BigQuery in the search bar and open it; the BigQuery API is enabled by default in new projects.' } },
      { title: { zh: '防線 1：預算提示（只限路徑 B）', en: 'Defence 1: a budget alert (path B only)' }, body: { zh: '**Billing → Budgets & alerts → Create budget**：範圍揀呢個 project，金額 US$5，喺 50%、90%、100% 發電郵。\n\n要知道：**預算提示只會通知你，唔會停止收費。** 真正會擋住 query 嘅係下面兩道。', en: '**Billing → Budgets & alerts → Create budget**: scope it to this project, amount US$5, email at 50%, 90% and 100%.\n\nKnow this: **a budget alert only notifies you; it does not stop charges.** The two defences below are what actually block queries.' } },
      { title: { zh: '防線 2：自訂每日 query 配額', en: 'Defence 2: a custom daily query quota' }, body: { zh: '**IAM & Admin → Quotas & System Limits** → filter BigQuery API → 揀 **Query usage per day** → Edit → 取消 Unlimited → 入一個細數值（單位係 TiB，例如 1）→ Submit。\n\n1 TiB／日即係 on-demand query 一日最多大約 $6.25（1 × $6.25，未計免費額度）。調低配額幾分鐘內生效；超過咗，query 會收到 `quotaExceeded` 錯誤，到太平洋時間午夜重設。配額係近似值，唔係精確上限。[!fact]', en: '**IAM & Admin → Quotas & System Limits** → filter by BigQuery API → select **Query usage per day** → Edit → untick Unlimited → enter a small value (the unit is TiB, for example 1) → Submit.\n\n1 TiB a day means on-demand queries cost at most about $6.25 a day (1 × $6.25, before the free tier). Lowering a quota takes effect within minutes; beyond it, queries fail with `quotaExceeded` until the reset at midnight Pacific Time. The quota is approximate, not an exact cap. [!fact]' } },
      { title: { zh: '防線 3：maximum bytes billed', en: 'Defence 3: maximum bytes billed' }, body: { zh: 'BigQuery 編輯器 → **More → Query settings → Advanced options → Maximum bytes billed**，入 `1000000000`（1 GB）。之後任何估計會掃超過 1 GB 嘅 query 會直接失敗，而且唔收錢。[!fact] 用 `bq` 時就係 `--maximum_bytes_billed=1000000000`。\n\n1 GB 嘅 query 喺 list price 大約係 $0.006（1 ÷ 1024 TiB × $6.25）。', en: 'BigQuery editor → **More → Query settings → Advanced options → Maximum bytes billed**, enter `1000000000` (1 GB). Any query estimated to scan more than 1 GB now fails outright and free of charge. [!fact] With `bq` the flag is `--maximum_bytes_billed=1000000000`.\n\nA 1 GB query costs about $0.006 at list price (1 ÷ 1024 TiB × $6.25).' } },
    ] },
    { t: 'code', lang: 'bash', code: `# Cloud Shell. Replace the project id and billing account id with your own.
gcloud projects create bq-lab-yourname --name="BigQuery lab"
gcloud config set project bq-lab-yourname

# Path B only: link billing, then create a US$5 budget with three alert thresholds.
gcloud billing accounts list
gcloud billing projects link bq-lab-yourname --billing-account=XXXXXX-XXXXXX-XXXXXX
gcloud billing budgets create \\
  --billing-account=XXXXXX-XXXXXX-XXXXXX \\
  --display-name="bq-lab budget" \\
  --budget-amount=5USD \\
  --filter-projects=projects/bq-lab-yourname \\
  --threshold-rule=percent=0.5 \\
  --threshold-rule=percent=0.9 \\
  --threshold-rule=percent=1.0

# Confirm BigQuery answers.
bq query --use_legacy_sql=false 'SELECT 1 AS ok'`, caption: { zh: '**預期輸出**：最後一條命令返回一行 `ok = 1`。**成本**：零（`SELECT 1` 唔掃任何表）。**清理**：呢個實驗冇建立任何收費資源。', en: '**Expected output**: the last command returns one row, `ok = 1`. **Cost**: none (`SELECT 1` scans no table). **Cleanup**: nothing billable was created.' } },

    /* ---------- Lab 1 ---------- */
    { t: 'h', id: 'lab-1', text: { zh: 'Lab 1 · 第一條 query：先 dry run，再行', en: 'Lab 1 · First queries: dry run first, then run' } },
    { t: 'p', body: {
      zh: '**目標**：養成「行之前先睇會掃幾多 bytes」嘅習慣，同親眼見到揀欄同 `LIMIT` 對 bytes scanned 嘅真實影響。data 用 Google 嘅公開 data 集 `bigquery-public-data.usa_names.usa_1910_current`（美國 1910 年至今各州嘅嬰兒名統計；欄：`state`、`gender`、`year`、`name`、`number`）。',
      en: '**Goal**: build the habit of checking bytes before running, and see for yourself what column selection and `LIMIT` really do to the scan. The data is Google\'s public dataset `bigquery-public-data.usa_names.usa_1910_current` (US baby-name counts by state since 1910; columns `state`, `gender`, `year`, `name`, `number`).',
    } },
    { t: 'steps', items: [
      { title: { zh: '免費睇 data', en: 'Look at the data for free' }, body: { zh: '喺 BigQuery 左邊 Explorer 搜尋 `usa_names`（要撳「搜尋所有 project」），或者直接喺編輯器打表名再撳入去。開 **Schema** 同 **Preview** 分頁。Preview 唔收錢，`SELECT * … LIMIT 10` 就會。[!fact]', en: 'In the Explorer on the left search for `usa_names` (enable "search all projects"), or type the table name in the editor and click through. Open the **Schema** and **Preview** tabs. Preview is free; `SELECT * … LIMIT 10` is not. [!fact]' } },
      { title: { zh: 'Dry run', en: 'Dry run' }, body: { zh: '將下面第一條 query 貼入編輯器但唔好行。睇右上角嘅驗證 message：「This query will process … when run」。呢個就係 dry run 嘅結果，亦即係 on-demand 會收費嘅 bytes。', en: 'Paste the first query below into the editor without running it. Read the validator message at the top right: "This query will process … when run". That is the dry-run result, and the bytes on-demand would bill.' } },
      { title: { zh: '比較三種寫法', en: 'Compare three ways of writing it' }, body: { zh: '逐條貼入去，只睇估計 bytes：(a) 揀兩欄再 aggregation；(b) `SELECT *`；(c) `SELECT * … LIMIT 10`。你會見到 (b) 同 (c) 一樣大：`LIMIT` 冇減少 bytes scanned。(a) 細好多，因為欄式 storage 只讀用到嘅欄。', en: 'Paste each one and read only the estimate: (a) two columns with an aggregate; (b) `SELECT *`; (c) `SELECT * … LIMIT 10`. You will see (b) and (c) are the same size: `LIMIT` did not reduce the scan. (a) is much smaller because columnar storage reads only the columns used.' } },
      { title: { zh: '行 (a)，再行多次', en: 'Run (a), then run it again' }, body: { zh: '行完睇 **Job information**：Bytes processed、Bytes billed、Slot milliseconds。再原封不動行多次：今次 Bytes processed 係 0，並標示用咗 cache 結果（cached）。改一個空格再行，cache 就唔中。[!fact]', en: 'After it runs, open **Job information**: Bytes processed, Bytes billed, Slot milliseconds. Run it again unchanged: this time Bytes processed is 0 and the job is marked as served from cache. Change one space and run again, and the cache misses. [!fact]' } },
    ] },
    { t: 'code', lang: 'sql', code: `-- (a) Two columns + aggregate: the ten most common names since 2000.
SELECT name, SUM(number) AS babies
FROM \`bigquery-public-data.usa_names.usa_1910_current\`
WHERE year >= 2000
GROUP BY name
ORDER BY babies DESC
LIMIT 10;

-- (b) Every column. Do NOT run; just read the estimate.
SELECT *
FROM \`bigquery-public-data.usa_names.usa_1910_current\`;

-- (c) Every column with LIMIT. Same estimate as (b).
SELECT *
FROM \`bigquery-public-data.usa_names.usa_1910_current\`
LIMIT 10;`, caption: { zh: '留意 (a) 嘅 `WHERE year >= 2000` 冇減少估計 bytes：呢 張 table 冇按 `year` partition，所以 BigQuery 仍然要讀晒成個 `year` 欄先知邊啲行啱。Lab 2 就係解決呢個問題。', en: 'Note that `WHERE year >= 2000` in (a) does not reduce the estimate: the table is not partitioned by `year`, so BigQuery still reads the whole `year` column to find matching rows. Lab 2 addresses exactly that.' } },
    { t: 'code', lang: 'bash', code: `# The same from Cloud Shell: dry run first, then run with a hard cap.
bq query --use_legacy_sql=false --dry_run \\
  'SELECT name, SUM(number) AS babies
   FROM \`bigquery-public-data.usa_names.usa_1910_current\`
   WHERE year >= 2000 GROUP BY name ORDER BY babies DESC LIMIT 10'

bq query --use_legacy_sql=false --maximum_bytes_billed=1000000000 \\
  'SELECT name, SUM(number) AS babies
   FROM \`bigquery-public-data.usa_names.usa_1910_current\`
   WHERE year >= 2000 GROUP BY name ORDER BY babies DESC LIMIT 10'`, caption: { zh: '**預期輸出**：dry run 印出「Query successfully validated. Assuming the tables are not modified, running this query will process N bytes of data.」；第二條返回 10 行名同數目。成 張 table 大約係一兩百 MB 嘅級數 [!assume]，(a) 只讀三欄會更細。**成本**：遠低於每月 1 TiB 免費額度，實際係零。公開 data 集嘅 storage 由 Google 俾，你只俾 query。**清理**：冇嘢要清理。', en: '**Expected output**: the dry run prints "Query successfully validated. Assuming the tables are not modified, running this query will process N bytes of data."; the second command returns 10 rows of names and counts. The whole table is on the order of one or two hundred MB [!assume], and (a) reads three columns so it is smaller. **Cost**: far inside the 1 TiB monthly free tier, so effectively zero. Google pays for public-dataset storage; you pay only for queries. **Cleanup**: nothing to clean up.' } },

    /* ---------- Lab 2 ---------- */
    { t: 'h', id: 'lab-2', text: { zh: 'Lab 2 · 自己建 partition 加 clustering 表，比較 bytes scanned', en: 'Lab 2 · Build your own partitioned and clustered table and compare bytes scanned' } },
    { t: 'p', body: {
      zh: '**目標**：用同一批 data 建兩 張 table （一張普通、一張 partition 加 clustering），對住同一條 query 睇估計 bytes 差幾多。data 用 `bigquery-public-data.austin_bikeshare.bikeshare_trips`（德州 Austin 共享單車行程；用到嘅欄：`trip_id`、`subscriber_type`、`start_time`、`start_station_name`、`end_station_name`、`duration_minutes`）。如果有欄名改咗，喺 Schema 分頁核對。\n\n**建議用路徑 B**（見 Lab 0 表格：sandbox 嘅 partition 過期可能令舊日期嘅 partition 即刻消失）。',
      en: '**Goal**: build two tables from the same data (one plain, one partitioned and clustered) and compare the byte estimate for the same query. The data is `bigquery-public-data.austin_bikeshare.bikeshare_trips` (bike-share trips in Austin, Texas; columns used: `trip_id`, `subscriber_type`, `start_time`, `start_station_name`, `end_station_name`, `duration_minutes`). If a column name has changed, check the Schema tab.\n\n**Path B is recommended** (see the Lab 0 table: sandbox partition expiry may make partitions with old dates vanish at once).',
    } },
    { t: 'code', lang: 'bash', code: `# A dataset in the US multi-region (the public data lives there; a CREATE TABLE AS SELECT
# must run in the same location). Tables auto-delete after 7 days as a safety net.
bq --location=US mk --dataset \\
  --default_table_expiration 604800 \\
  --description "BigQuery labs" \\
  bq-lab-yourname:lab`, caption: { zh: '`604800` 秒 = 7 日。即使你唔記得清理，呢個 dataset 入面嘅表 7 日後都會自己刪除。', en: '`604800` seconds = 7 days. Even if you forget to clean up, tables in this dataset delete themselves after 7 days.' } },
    { t: 'code', lang: 'sql', code: `-- 1) A plain copy: no partitioning, no clustering.
CREATE OR REPLACE TABLE lab.trips_flat AS
SELECT trip_id, subscriber_type, start_time,
       start_station_name, end_station_name, duration_minutes
FROM \`bigquery-public-data.austin_bikeshare.bikeshare_trips\`;

-- 2) The same rows, partitioned by MONTH of start_time and clustered by station.
--    Monthly, not daily: the data spans 10+ years, and one job may modify at most
--    4,000 partitions (a table may hold at most 10,000).
CREATE OR REPLACE TABLE lab.trips_part
PARTITION BY TIMESTAMP_TRUNC(start_time, MONTH)
CLUSTER BY start_station_name
AS
SELECT trip_id, subscriber_type, start_time,
       start_station_name, end_station_name, duration_minutes
FROM \`bigquery-public-data.austin_bikeshare.bikeshare_trips\`;

-- 3) Same question on both tables. Do not run yet: read the two estimates first.
SELECT start_station_name, COUNT(*) AS trips, ROUND(AVG(duration_minutes), 1) AS avg_minutes
FROM lab.trips_flat
WHERE start_time >= TIMESTAMP '2019-06-01' AND start_time < TIMESTAMP '2019-07-01'
GROUP BY start_station_name
ORDER BY trips DESC
LIMIT 10;

SELECT start_station_name, COUNT(*) AS trips, ROUND(AVG(duration_minutes), 1) AS avg_minutes
FROM lab.trips_part
WHERE start_time >= TIMESTAMP '2019-06-01' AND start_time < TIMESTAMP '2019-07-01'
GROUP BY start_station_name
ORDER BY trips DESC
LIMIT 10;

-- 4) How big is each partition? (metadata query, tiny)
SELECT partition_id, total_rows, total_logical_bytes
FROM lab.INFORMATION_SCHEMA.PARTITIONS
WHERE table_name = 'trips_part'
ORDER BY partition_id;

-- 5) Make the filter mandatory, then try a query without one.
ALTER TABLE lab.trips_part SET OPTIONS (require_partition_filter = TRUE);

SELECT COUNT(*) FROM lab.trips_part;            -- fails: no filter on start_time`, caption: {
      zh: '**預期輸出**：(3) 兩條 query 返回同樣嘅 10 行，但估計 bytes 差好遠：`trips_flat` 要讀三個欄嘅全部行；`trips_part` 只讀 2019 年 6 月嗰一個 partition，大約係百分之一嘅級數（張 table 有一百幾個月份 partition）[!illus]。如果 2019-06 冇 data，就用 (4) 揀一個有行嘅月份。(5) 最後一條會報錯，講明要有 `start_time` 嘅 filter 條件。\n\n**老實講**：呢 張 table 太細，clustering （clustering）睇唔到效果；文件講 clustering 喺每個 partition 大約 64 MB 以上先值得 [!fact]。而且每個月只有幾 MB，喺 production 會被視為 partition 過細。實驗嘅目的係睇機制，唔係示範最佳設計。',
      en: '**Expected output**: the two queries in (3) return the same 10 rows with very different estimates: `trips_flat` reads every row of three columns; `trips_part` reads only the June 2019 partition, on the order of one hundredth (the table has a hundred-odd monthly partitions) [!illus]. If 2019-06 has no data, use (4) to pick a month that has rows. The last statement in (5) fails with an error saying a filter on `start_time` is required.\n\n**Honest note**: the table is too small for clustering to show an effect; the docs say clustering pays above roughly 64 MB per partition [!fact]. At a few MB per month these partitions would also count as too small in production. The lab shows the mechanism, not best-practice design.',
    } },
    { t: 'callout', kind: 'warn', title: { zh: 'Lab 2 成本同清理', en: 'Lab 2 cost and cleanup' }, body: {
      zh: '**成本**：兩條 `CREATE TABLE AS SELECT` 各掃一次源表嘅六個欄（幾百 MB 以內，行之前睇估計）[!assume]；兩 張 table 合共遠低於 10 GiB 免費 storage。全部喺免費額度之內。如果你設咗 1 GB 嘅 maximum bytes billed 而 CTAS 被擋，暫時調高到 `5000000000`。\n\n**清理**：Lab 3、4 仲要用 `lab.trips_part`，所以而家只刪普通嗰張：`DROP TABLE lab.trips_flat;`。成個 dataset 喺 Lab 4 之後先刪。',
      en: '**Cost**: each `CREATE TABLE AS SELECT` scans six columns of the source once (within a few hundred MB; read the estimate before running) [!assume]; the two tables together are far below the 10 GiB of free storage. All within the free tier. If your 1 GB maximum bytes billed blocks the CTAS, raise it temporarily to `5000000000`.\n\n**Cleanup**: Labs 3 and 4 still use `lab.trips_part`, so drop only the plain table now: `DROP TABLE lab.trips_flat;`. The whole dataset goes after Lab 4.',
    } },

    /* ---------- Lab 3 ---------- */
    { t: 'h', id: 'lab-3', text: { zh: 'Lab 3 · 喺 SQL 入面行一個 model', en: 'Lab 3 · Run a model from SQL' } },
    { t: 'p', body: {
      zh: '**目標**：親手感受「model 去搵 data」：唔匯出任何嘢，用 SQL 預測未來 30 日嘅每日行程數。先用傳統 BigQuery ML（training 一個 ARIMA_PLUS model），再用 `AI.FORECAST`（免 training 嘅基礎 model）做同一件事，比較兩個答案。',
      en: '**Goal**: feel "bring the model to the data" first-hand: with nothing exported, forecast the next 30 days of daily trips in SQL. First with classic BigQuery ML (train an ARIMA_PLUS model), then with `AI.FORECAST` (a foundation model, no training), and compare the two answers.',
    } },
    { t: 'code', lang: 'sql', code: `-- 1) Train on two years of daily trip counts (about 730 rows of training data).
CREATE OR REPLACE MODEL lab.trips_forecast
OPTIONS (
  model_type                = 'ARIMA_PLUS',
  time_series_timestamp_col = 'trip_date',
  time_series_data_col      = 'trips'
) AS
SELECT DATE(start_time) AS trip_date, COUNT(*) AS trips
FROM lab.trips_part
WHERE start_time >= TIMESTAMP '2018-01-01' AND start_time < TIMESTAMP '2020-01-01'
GROUP BY trip_date;

-- 2) What did it learn? (seasonality, the chosen ARIMA order, AIC)
SELECT * FROM ML.ARIMA_EVALUATE(MODEL lab.trips_forecast);

-- 3) Forecast the next 30 days with a 90% prediction interval.
SELECT forecast_timestamp, ROUND(forecast_value) AS trips,
       ROUND(prediction_interval_lower_bound) AS low,
       ROUND(prediction_interval_upper_bound) AS high
FROM ML.FORECAST(MODEL lab.trips_forecast, STRUCT(30 AS horizon, 0.9 AS confidence_level))
ORDER BY forecast_timestamp;

-- 4) The same forecast with no training step: Google's TimesFM foundation model.
SELECT forecast_timestamp, ROUND(forecast_value) AS trips,
       ROUND(prediction_interval_lower_bound) AS low,
       ROUND(prediction_interval_upper_bound) AS high
FROM AI.FORECAST(
  (SELECT DATE(start_time) AS trip_date, COUNT(*) AS trips
   FROM lab.trips_part
   WHERE start_time >= TIMESTAMP '2018-01-01' AND start_time < TIMESTAMP '2020-01-01'
   GROUP BY trip_date),
  data_col         => 'trips',
  timestamp_col    => 'trip_date',
  horizon          => 30,
  confidence_level => 0.9)
ORDER BY forecast_timestamp;

-- 5) Optional, calls Gemini (a few rows only): one generated sentence per station.
SELECT start_station_name,
       AI.GENERATE(
         CONCAT('In at most 12 words, guess why a bike-share station called "',
                start_station_name, '" in Austin, Texas might be busy.')
       ).result AS guess
FROM (
  SELECT DISTINCT start_station_name
  FROM lab.trips_part
  WHERE start_time >= TIMESTAMP '2019-06-01' AND start_time < TIMESTAMP '2019-06-02'
  LIMIT 5
);`, caption: {
      zh: '**預期輸出**：(1) 幾十秒至幾分鐘後，Explorer 嘅 `lab` 下面多咗一個 Models 項目。(2) 返回一行，包括偵測到嘅季節性。(3) 同 (4) 各返回 30 行，每行一個預測值同上下界；兩個 model 嘅數字會唔同，呢個就係重點：預測係 model 嘅意見，唔係事實。(5) 返回 5 行 Gemini 生成嘅句子。\n\n如果 `lab.trips_part` 仲開住 `require_partition_filter`，上面每條 query 都已經有 `start_time` 條件，所以行得。如果 2018–2019 冇 data （預測報「time series data is too short」），用 Lab 2 第 (4) 條 query 揀一段有 data 嘅年份。',
      en: '**Expected output**: (1) after tens of seconds to a few minutes, a Models entry appears under `lab` in the Explorer. (2) returns one row including the detected seasonality. (3) and (4) each return 30 rows with a forecast and bounds; the two models\' numbers differ, which is the point: a forecast is a model\'s opinion, not a fact. (5) returns 5 rows of Gemini-generated sentences.\n\nIf `lab.trips_part` still has `require_partition_filter` on, every query above already filters on `start_time`, so they run. If 2018–2019 holds no data (the forecast reports "time series data is too short"), use query (4) of Lab 2 to pick years that have rows.',
    } },
    { t: 'callout', kind: 'warn', title: { zh: 'Lab 3 成本同清理', en: 'Lab 3 cost and cleanup' }, body: {
      zh: '**成本**：\n\n- BigQuery ML 喺 Standard edition 用唔到；on-demand 可以。[!fact]\n- `CREATE MODEL` 喺 on-demand 嘅 pricing 同普通 query 唔同（按 model 類型），行之前去 pricing 頁睇當時嘅價同免費額度。呢個實驗嘅 training data 只有幾百行，所以金額好細，但我冇辦法喺度俾你一個核實過嘅數字。[!assume]\n- (4) `AI.FORECAST` 同 (5) `AI.GENERATE`：文件講明 generative function 係「BigQuery compute + Gemini platform model 費用」[!fact]。(5) 只有 5 行短 prompt，係幾分之一美仙嘅級數 [!assume]；唔想有任何 model 費用就跳過 (4) 同 (5)。\n- (5) 需要你個帳戶有權叫 Gemini platform（可能要先啟用相關 API）；報 permission 錯就跳過，唔影響其他步驟。\n\n**清理**：`DROP MODEL lab.trips_forecast;`（model 都會佔 storage）。',
      en: '**Cost**:\n\n- BigQuery ML is unavailable on Standard edition; on-demand works. [!fact]\n- `CREATE MODEL` on on-demand is priced differently from ordinary queries (by model type); check the pricing page for the current rate and free allowance before running. The training data here is a few hundred rows so the amount is very small, but I cannot give you a verified figure. [!assume]\n- (4) `AI.FORECAST` and (5) `AI.GENERATE`: the docs say generative functions bill "BigQuery compute plus Gemini platform model charges" [!fact]. (5) is five short prompts, on the order of a fraction of a cent [!assume]; skip (4) and (5) if you want no model charges at all.\n- (5) needs your account to be allowed to call the Gemini platform (you may need to enable the relevant API first); if it returns a permission error, skip it; nothing else depends on it.\n\n**Cleanup**: `DROP MODEL lab.trips_forecast;` (models occupy storage too).',
    } },

    /* ---------- Lab 4 ---------- */
    { t: 'h', id: 'lab-4', text: { zh: 'Lab 4 · 用 Data Studio 砌一個 dashboard，再睇佢發咗咩 query', en: 'Lab 4 · Build a dashboard in Data Studio, then see what queries it sent' } },
    { t: 'p', body: {
      zh: '**目標**：將 [上一章](/gcp/bigquery/dashboard/) 嘅道理喺真環境驗證一次：dashboard 每一格都係一條 query。工具用 Data Studio（前稱 Looker Studio），免費。',
      en: '**Goal**: verify the lesson of [the previous chapter](/gcp/bigquery/dashboard/) in a real environment: every tile on a dashboard is a query. The tool is Data Studio (formerly Looker Studio), which is free.',
    } },
    { t: 'code', lang: 'sql', code: `-- A small pre-aggregated table for the dashboard to read (so tiles scan KB, not the fact table).
-- The WHERE clause satisfies require_partition_filter even though it prunes nothing.
CREATE OR REPLACE TABLE lab.daily_trips AS
SELECT DATE(start_time)             AS trip_date,
       subscriber_type,
       COUNT(*)                     AS trips,
       ROUND(AVG(duration_minutes), 1) AS avg_minutes
FROM lab.trips_part
WHERE start_time >= TIMESTAMP '2013-01-01'
GROUP BY trip_date, subscriber_type;`, caption: { zh: '呢張就係上一章講嘅「預先 aggregation 表」：dashboard 讀佢，唔讀 fact table。', en: 'This is the "pre-aggregated table" from the previous chapter: the dashboard reads it instead of the fact table.' } },
    { t: 'steps', items: [
      { title: { zh: '連接', en: 'Connect' }, body: { zh: '兩個入口揀一個：(a) 喺 BigQuery 開 `lab.daily_trips`，用表頁面上面嘅 **Open in** 或 **Explore** 選單揀 Data Studio（選單字眼會變）；(b) 直接開 Data Studio → **Create → Report → BigQuery** connector → My projects → `bq-lab-yourname` → `lab` → `daily_trips` → Add。第一次會要求 authorization Data Studio 讀你嘅 BigQuery。', en: 'Two ways in: (a) open `lab.daily_trips` in BigQuery and choose Data Studio from the **Open in** or **Explore** menu above the table (the wording changes); (b) open Data Studio → **Create → Report → BigQuery** connector → My projects → `bq-lab-yourname` → `lab` → `daily_trips` → Add. The first time, you are asked to authorise Data Studio to read your BigQuery.' } },
      { title: { zh: '加三樣嘢', en: 'Add three things' }, body: { zh: '1. 一個 **time series** 圖：dimension = `trip_date`，metric = `trips`（SUM）。\n2. 一個 **bar chart**：dimension = `subscriber_type`，metric = `trips`，排序由大到細，只顯示頭 10 個。\n3. 一個 **date range control**，預設揀 2019 年全年。', en: '1. A **time series** chart: dimension `trip_date`, metric `trips` (SUM).\n2. A **bar chart**: dimension `subscriber_type`, metric `trips`, sorted descending, top 10 only.\n3. A **date range control**, defaulting to the whole of 2019.' } },
      { title: { zh: '撳幾下', en: 'Click around' }, body: { zh: '轉去 View 模式，改幾次日期範圍，撳一撳 bar chart 上面其中一條（cross-filter）。每一下都留意圖表重新載入。', en: 'Switch to View mode, change the date range a few times, and click a bar in the bar chart (cross-filter). Watch the charts reload each time.' } },
      { title: { zh: '返去 BigQuery 睇佢做咗乜', en: 'Go back to BigQuery and see what it did' }, body: { zh: '行下面條 query。你會見到 Data Studio 代你發咗一串 SQL：每格一條，每改一次 filter 又一批；`cache_hit` 一欄話你知邊啲食到 cache。呢個就係上一章個 query 計數器嘅真實版本。', en: 'Run the query below. You will see the SQL Data Studio sent on your behalf: one statement per tile and another batch for every filter change; the `cache_hit` column tells you which were served from cache. This is the real version of the previous chapter\'s query counter.' } },
    ] },
    { t: 'code', lang: 'sql', code: `-- Every query job in this project in the last hour, newest first.
SELECT creation_time,
       user_email,
       cache_hit,
       total_bytes_processed,
       total_slot_ms,
       SUBSTR(query, 1, 160) AS query_start
FROM \`region-us\`.INFORMATION_SCHEMA.JOBS
WHERE creation_time > TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 1 HOUR)
  AND job_type = 'QUERY'
ORDER BY creation_time DESC
LIMIT 50;`, caption: {
      zh: '**預期輸出**：一張列表，入面有你自己打嘅 query，亦有一批你冇寫過、由 Data Studio 生成嘅 `SELECT … GROUP BY …`。數吓有幾多條。\n\n**成本**：Data Studio 免費 [!fact]；佢發嘅每條 query 按 BigQuery 正常計，但因為讀嘅係幾千行嘅 aggregation 表，每條只係 KB 至 MB 級，實際係零。如果你將 dashboard 直接接去 `lab.trips_part`，每格都會掃 fact table：可以試一次，再行上面條 query 比較 `total_bytes_processed`。',
      en: '**Expected output**: a list containing the queries you typed and a batch you never wrote, generated by Data Studio as `SELECT … GROUP BY …`. Count them.\n\n**Cost**: Data Studio is free [!fact]; each query it sends is billed by BigQuery as usual, but reading an aggregate table of a few thousand rows makes each one KB to MB, so effectively zero. If you connect the dashboard directly to `lab.trips_part`, every tile scans the fact table: try it once and rerun the query above to compare `total_bytes_processed`.',
    } },

    /* ---------- cleanup ---------- */
    { t: 'h', id: 'cleanup', text: { zh: '最後清理', en: 'Final cleanup' } },
    { t: 'code', lang: 'bash', code: `# 1) Delete the dataset with everything in it (tables, model).
bq rm -r -f -d bq-lab-yourname:lab

# 2) Simplest and safest: delete the whole project. Billing for it stops; the project
#    is recoverable for about 30 days, then gone.
gcloud projects delete bq-lab-yourname

# 3) Path B only: delete the budget (Billing > Budgets & alerts), and check the
#    Billing > Reports page a day later to confirm the project's cost.`, caption: { zh: 'Data Studio 嘅 report 唔喺 project 入面：去 Data Studio 首頁手動刪除。刪咗 project 之後，嗰份 report 都會因為搵唔到 data 而壞。', en: 'The Data Studio report does not live in the project: delete it by hand from the Data Studio home page. Once the project is deleted, the report breaks anyway because its data is gone.' } },
    { t: 'callout', kind: 'tip', title: { zh: '做完之後，你可以喺面試講嘅嘢', en: 'What you can now say in an interview' }, body: {
      zh: '- 「我自己喺 BigQuery 比較過：同一條 query，partition 表嘅 dry run 估計係普通表嘅大約百分之一。」\n- 「我試過 `LIMIT` 唔會減少 bytes scanned，同埋改一個空格 cache 就唔中。」\n- 「我用 SQL training 過一個預測 model，亦用過免 training 嘅 `AI.FORECAST`，兩個答案唔同。」\n- 「我砌過一個 dashboard，再喺 `INFORMATION_SCHEMA.JOBS` 數過佢發咗幾多條 query。」\n\n呢四句全部係第一手經驗，比背十個產品名有說服力得多。',
      en: '- "I compared it myself in BigQuery: for the same query, the dry-run estimate on the partitioned table was about one hundredth of the plain table\'s."\n- "I saw that `LIMIT` does not reduce bytes scanned and that changing one space misses the cache."\n- "I trained a forecasting model in SQL and also used `AI.FORECAST` with no training; the two answers differed."\n- "I built a dashboard and counted in `INFORMATION_SCHEMA.JOBS` how many queries it sent."\n\nAll four are first-hand experience, far more convincing than reciting ten product names.',
    } },

    { t: 'quiz', id: 'quiz:bigquery/migration-handson', questions: [
      { q: { zh: 'Assessment 報告話「92% 嘅 SQL 可以自動翻譯」。你應該點解讀？', en: 'The assessment report says "92% of the SQL translates automatically". How should you read that?' },
        options: [
          { zh: '項目已經完成九成', en: 'The project is 90% done' },
          { zh: '要睇剩低 8% 係乜：如果係驅動監管 report 嘅複雜存儲過程，嗰 8% 可能係大部分工作量', en: 'Look at what the remaining 8% is: if it is the complex stored procedures behind regulatory reports, that 8% may be most of the effort' },
          { zh: '可以取消 dual-run', en: 'The dual-run can be cancelled' },
          { zh: '唔使搵 partner', en: 'No partner is needed' },
        ], answer: 1,
        explain: { zh: '翻譯率按語句數計，工作量按複雜度計。而且翻譯得到唔等於結果一樣，仍然要驗證。', en: 'The translation rate counts statements; effort follows complexity. And "translates" does not mean "gives the same result"; it must still be validated.' } },
      { q: { zh: '客戶用 Snowflake，運作良好，但 CEO 想「全面轉 Google」。data team 反對。你會點建議？', en: 'A customer runs Snowflake happily, but the CEO wants to "go all-in on Google". The data team objects. What do you advise?' },
        options: [
          { zh: '即刻開始全面 migration', en: 'Start a full migration at once' },
          { zh: '將新嘅 AI use case 落喺 BigQuery，用 catalog federation 原地讀 Snowflake 嘅表；等有清晰嘅商業理由先決定搬唔搬現有 workload', en: 'Land new AI use cases on BigQuery and read Snowflake\'s tables in place through catalog federation; decide on moving existing workloads only when there is a clear business case' },
          { zh: '話俾 CEO 知 BigQuery 唔適合', en: 'Tell the CEO BigQuery is not suitable' },
          { zh: '兩邊各存一份完整 data', en: 'Keep a full copy of the data on both' },
        ], answer: 1,
        explain: { zh: '由一個現代雲數倉搬去另一個，純技術回報最低，風險同成本一樣高。Federation（Snowflake Horizon 已經 GA）令 Google 嘅 AI 用到嗰批 data 而唔使搬，亦畀你時間用新 use case 證明價值。', en: 'Moving between two modern cloud warehouses has the lowest purely technical return for the same risk and cost. Federation (Snowflake Horizon is GA) lets Google\'s AI use the data without moving it and buys time to prove value with new use cases.' } },
      { q: { zh: '切換後第一個月，客戶嘅 BigQuery bill 係預算三倍。最可能嘅原因同第一個動作？', en: 'In the first month after cutover the customer\'s BigQuery bill is three times budget. What is the most likely cause, and the first action?' },
        options: [
          { zh: 'BigQuery 加咗價；去傾 discount', en: 'BigQuery raised prices; negotiate a discount' },
          { zh: '照搬過嚟嘅 query 同 dashboard 冇 partition filter，喺 on-demand 掃全表；先睇 `INFORMATION_SCHEMA.JOBS` 搵最貴嗰批，再加 filter、MV 同配額／reservation', en: 'Queries and dashboards moved as-is have no partition filters and scan whole tables on-demand; read `INFORMATION_SCHEMA.JOBS` for the most expensive ones, then add filters, MVs and quotas / a reservation' },
          { zh: 'Data 量突然多咗三倍', en: 'Data volume suddenly tripled' },
          { zh: '搬返去舊系統', en: 'Move back to the old system' },
        ], answer: 1,
        explain: { zh: '呢個係「成本衝擊」風險。舊系統係固定成本，query 寫得差只會慢；on-demand 之下寫得差就係貴。通常少數幾條 query 佔咗大部分 bytes。', en: 'This is the cost-shock risk. The old system was a fixed cost, so a bad query was merely slow; on-demand, a bad query is expensive. Usually a handful of queries account for most of the bytes.' } },
      { q: { zh: '你設咗 US$5 預算提示，之後唔小心行咗一條掃 20 TiB 嘅 on-demand query。會點？', en: 'You set a US$5 budget alert and then accidentally run an on-demand query that scans 20 TiB. What happens?' },
        options: [
          { zh: 'Query 喺 $5 自動停止', en: 'The query stops automatically at $5' },
          { zh: 'Query 照行，你收到電郵同一張大約 $119 嘅 bill （(20 − 1) × $6.25，如果當月免費額度未用）', en: 'The query runs; you get an email and a bill of about $119 ((20 − 1) × $6.25 if the month\'s free tier was unused)' },
          { zh: 'Query 失敗，唔收錢', en: 'The query fails at no charge' },
          { zh: 'Google 自動退款', en: 'Google refunds it automatically' },
        ], answer: 1,
        explain: { zh: '預算提示只通知，唔阻止。會阻止嘅係 maximum bytes billed（query 直接失敗、唔收錢）同自訂每日配額。所以 Lab 0 要設齊三樣。', en: 'A budget alert notifies and does not prevent. What prevents is maximum bytes billed (the query fails free of charge) and a custom daily quota. That is why Lab 0 sets all three.' } },
      { q: { zh: '喺 Lab 2，點解用按月 partition 而唔係按日？', en: 'In Lab 2, why partition by month rather than by day?' },
        options: [
          { zh: '按月 partition query 快啲', en: 'Monthly partitions are faster to query' },
          { zh: 'Data 跨十幾年，按日會有幾千個 partition，接近「一個 job 最多改 4,000 個 partition」嘅限制，而且每個 partition 極細', en: 'The data spans ten-plus years, so daily partitioning gives thousands of partitions, close to the "4,000 partitions modified per job" limit, each of them tiny' },
          { zh: 'BigQuery 唔支援按日 partition', en: 'BigQuery does not support daily partitioning' },
          { zh: '按月 partition 免費', en: 'Monthly partitioning is free' },
        ], answer: 1,
        explain: { zh: '[!fact] 每 張 table 最多 10,000 個 partition，一個 job 最多改 4,000 個。partition granularity 要配合 data 量：partition 太細，metadata 開銷大過 pruning 嘅好處。', en: '[!fact] A table holds at most 10,000 partitions and one job may modify at most 4,000. Partition granularity must fit the data volume: with partitions too small, metadata overhead outweighs the pruning benefit.' } },
      { q: { zh: '一個 partner 嘅 migration 建議書冇提 dual-run，報價比其他低三成。你會點睇？', en: 'A partner\'s migration proposal never mentions a dual-run and is 30% cheaper than the others. How do you read it?' },
        options: [
          { zh: '最有效率，應該揀佢', en: 'The most efficient; choose it' },
          { zh: '好可能係漏咗驗證同對數嘅工作量；要問清楚佢點樣證明新舊數字一致、邊個簽收', en: 'It has probably left out validation and reconciliation effort; ask how they will prove old and new numbers match and who signs off' },
          { zh: 'Dual-run 係過時做法', en: 'Dual-runs are outdated' },
          { zh: '無所謂，Google 會 funding 差額', en: 'It does not matter; Google will fund the difference' },
        ], answer: 1,
        explain: { zh: '冇 dual-run 嘅數倉 migration，風險唔會消失，只係由 partner 轉移咗去客戶度，並且喺切換後先爆。平三成好可能就係慳咗呢一塊。', en: 'A warehouse migration without a dual-run does not remove the risk; it moves the risk from the partner to the customer and lets it surface after cutover. The 30% saving is quite possibly this missing piece.' } },
    ] },
    { t: 'sources', items: Object.values(S) },
  ],
};
