import type { Chapter, Source } from '../../types';

const D = '2026-12-12';
const S = {
  external: { label: 'BigQuery docs: external tables (limitations)', url: 'https://docs.cloud.google.com/bigquery/docs/external-tables', date: D },
  lakehouseIntro: { label: 'Lakehouse docs: introduction (runtime catalog, Iceberg REST catalog)', url: 'https://docs.cloud.google.com/biglake/docs/introduction', date: D },
  lakehouseProduct: { label: 'Lakehouse for Apache Iceberg (formerly BigLake): product and pricing', url: 'https://cloud.google.com/products/lakehouse', date: D },
  lakehouseNotes: { label: 'Lakehouse release notes (renames, GA dates)', url: 'https://docs.cloud.google.com/lakehouse/docs/release-notes', date: D },
  borderless: { label: 'Blog: Introducing the borderless Lakehouse', url: 'https://cloud.google.com/blog/products/data-analytics/introducing-the-borderless-lakehouse', date: D },
  next26: { label: 'Blog: The future of data lakehouse for the agentic era (Next \'26)', url: 'https://cloud.google.com/blog/products/data-analytics/the-future-of-data-lakehouse-for-the-agentic-era', date: D },
  solution: { label: 'Google Cloud borderless Lakehouse (solutions page)', url: 'https://cloud.google.com/solutions/data-lakehouse', date: D },
  iceberg: { label: 'BigQuery docs: Apache Iceberg managed tables', url: 'https://docs.cloud.google.com/bigquery/docs/iceberg-tables', date: D },
  omni: { label: 'BigQuery docs: BigQuery Omni introduction', url: 'https://docs.cloud.google.com/bigquery/docs/omni-introduction', date: D },
  bqml: { label: 'BigQuery docs: introduction to AI and ML in BigQuery', url: 'https://docs.cloud.google.com/bigquery/docs/bqml-introduction', date: D },
  genai: { label: 'BigQuery docs: generative AI overview (AI.* functions)', url: 'https://docs.cloud.google.com/bigquery/docs/generative-ai-overview', date: D },
  aiGenerate: { label: 'GoogleSQL reference: AI.GENERATE', url: 'https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-ai-generate', date: D },
  aiClassify: { label: 'GoogleSQL reference: AI.CLASSIFY', url: 'https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-ai-classify', date: D },
  aiIf: { label: 'GoogleSQL reference: AI.IF', url: 'https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-ai-if', date: D },
  aiForecast: { label: 'GoogleSQL reference: AI.FORECAST', url: 'https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-ai-forecast', date: D },
  vector: { label: 'BigQuery docs: introduction to vector search', url: 'https://docs.cloud.google.com/bigquery/docs/vector-search-intro', date: D },
  conv: { label: 'BigQuery docs: conversational analytics and data agents', url: 'https://docs.cloud.google.com/bigquery/docs/conversational-analytics', date: D },
  notes: { label: 'BigQuery release notes', url: 'https://docs.cloud.google.com/bigquery/docs/release-notes', date: D },
  agentic: { label: 'Blog: new BigQuery capabilities for the agentic era (Next \'26)', url: 'https://cloud.google.com/blog/products/data-analytics/unveiling-new-bigquery-capabilities-for-the-agentic-era', date: D },
  mcp: { label: 'Google Cloud docs: products with managed remote MCP servers', url: 'https://docs.cloud.google.com/mcp/supported-products', date: D },
  access: { label: 'BigQuery docs: IAM roles and access control', url: 'https://docs.cloud.google.com/bigquery/docs/access-control', date: D },
  gov: { label: 'BigQuery docs: data governance overview', url: 'https://docs.cloud.google.com/bigquery/docs/data-governance', date: D },
  authView: { label: 'BigQuery docs: authorized views', url: 'https://docs.cloud.google.com/bigquery/docs/authorized-views', date: D },
  rls: { label: 'BigQuery docs: row-level security', url: 'https://docs.cloud.google.com/bigquery/docs/row-level-security-intro', date: D },
  cls: { label: 'BigQuery docs: column-level access control', url: 'https://docs.cloud.google.com/bigquery/docs/column-level-security-intro', date: D },
  mask: { label: 'BigQuery docs: dynamic data masking', url: 'https://docs.cloud.google.com/bigquery/docs/column-data-masking-intro', date: D },
  editions: { label: 'BigQuery docs: editions and feature availability', url: 'https://docs.cloud.google.com/bigquery/docs/editions-intro', date: D },
  cmek: { label: 'Cloud KMS docs: customer-managed encryption keys', url: 'https://docs.cloud.google.com/kms/docs/cmek', date: D },
  etsy: { label: 'Customer story: Etsy on Google Cloud Lakehouse', url: 'https://cloud.google.com/customers/etsy-lakehouse', date: D },
  bharatpe: { label: 'Customer story: BharatPe', url: 'https://cloud.google.com/customers/bharatpe-ai', date: D },
} satisfies Record<string, Source>;

export const chapter: Chapter = {
  id: 'bigquery/lakehouse-ai',
  title: { zh: 'Lakehouse、BigQuery ML 與 permission governance', en: 'Lakehouse, BigQuery ML and access governance' },
  summary: {
    zh: '前面幾章講嘅都係「data 住喺 BigQuery 入面」。呢章答三條面試一定會問嘅延伸題：data 唔喺 BigQuery 入面得唔得（external table、Iceberg、borderless Lakehouse）；可唔可以唔搬 data 就做 ML 同 gen AI（BigQuery ML、`AI.*` function、data agent）；同埋同一 張 table 點樣令唔同人見到唔同嘢（IAM、row / column permission、masking）。',
    en: 'Earlier chapters assumed the data lives inside BigQuery. This one answers the three follow-up questions every interviewer asks: can the data live outside BigQuery (external tables, Iceberg, the borderless Lakehouse); can you do ML and gen AI without moving the data (BigQuery ML, the `AI.*` functions, data agents); and how does one table show different things to different people (IAM, row / column security, masking).',
  },
  minutes: 35,
  outcomes: [
    { zh: '講得出 native table、Iceberg 表同 external table 嘅分別：bytes 喺邊、邊個管 metadata、失去咩功能', en: 'Explain native vs Iceberg vs external tables: where the bytes live, who owns the metadata, what you give up' },
    { zh: '準確講「borderless Lakehouse」係乜、唔係乜，邊樣 GA、邊樣仲係 Preview', en: 'Describe accurately what the borderless Lakehouse is and is not, and what is GA versus Preview' },
    { zh: '讀得明一段 `CREATE MODEL` 同 `AI.*` SQL，講到「model 去搵 data」點解有商業價值', en: 'Read a `CREATE MODEL` or `AI.*` statement and explain why bringing the model to the data matters commercially' },
    { zh: '為一間銀行設計 BigQuery permission：IAM 角色、authorized view、row access policy、policy tag、masking', en: 'Design BigQuery access for a bank: IAM roles, authorized views, row access policies, policy tags, masking' },
  ],
  blocks: [
    { t: 'p', body: {
      zh: '用一句講晒成章：**BigQuery 唔止係一個放 data 嘅地方，佢係一個可以對住「唔喺佢度」嘅 data 行 SQL、喺 SQL 入面叫 model、並且逐行逐欄管 permission 嘅 engine。** 對 partner 嚟講，呢三樣啱啱係最多服務收入嘅地方：lakehouse architecture 設計、AI use case 落地、同 compliance governance。',
      en: 'The whole chapter in one line: **BigQuery is not only a place to keep data; it is an engine that can run SQL over data it does not hold, call models from inside SQL, and control access row by row and column by column.** For a partner these three are exactly where most services revenue sits: lakehouse design, AI use cases, and compliance governance.',
    } },
    { t: 'flow', d: {
      title: { zh: '全景：一個 engine，三種表，上面疊 AI，旁邊係 governance', en: 'Big picture: one engine, three kinds of table, AI on top, governance alongside' },
      cols: [
        { label: { zh: 'Data 實際喺邊', en: 'Where bytes live' }, nodes: [
          { id: 'bq', label: 'BigQuery storage', sub: { zh: 'Native table', en: 'native tables' }, kind: 'store', note: { zh: 'Google 專有嘅欄式 format （Capacitor）。功能最齊，但只可以經 BigQuery API 讀寫。', en: 'Google\'s proprietary columnar format (Capacitor). Every feature works, but access is only through BigQuery APIs.' } },
          { id: 'gcs', label: 'Cloud Storage', sub: { zh: 'Parquet / Iceberg', en: 'Parquet / Iceberg' }, kind: 'store', note: { zh: '你自己個 bucket。Iceberg 表同 external table 嘅 file 都喺呢度，其他 engine 可以直接讀。', en: 'Your own bucket. Iceberg tables and external-table files live here and other engines can read them directly.' } },
          { id: 'other', label: { zh: '其他雲／platform', en: 'Other clouds' }, sub: 'S3 · Unity · Snowflake', kind: 'source', note: { zh: '經 catalog federation（唔 replication data）或者 BigQuery Omni（喺 AWS / Azure 入面行 BigQuery compute）接入。兩者係唔同機制。', en: 'Reached through catalog federation (no copy) or BigQuery Omni (BigQuery compute running inside AWS / Azure). These are two different mechanisms.' } },
        ] },
        { label: { zh: 'Catalog', en: 'Catalog' }, nodes: [
          { id: 'cat', label: 'Lakehouse runtime catalog', sub: 'Iceberg REST endpoint', kind: 'gov', note: { zh: '前稱 BigLake metastore。一個 serverless 嘅表定義登記處：一 張 table 登記一次，BigQuery、Spark、Flink、Trino 都搵到同一個定義。', en: 'Formerly BigLake metastore. A serverless registry of table definitions: register a table once, and BigQuery, Spark, Flink and Trino all resolve the same definition.' } },
        ] },
        { label: { zh: 'Engine', en: 'Engines' }, nodes: [
          { id: 'eng', label: 'BigQuery', sub: 'SQL', kind: 'analytics' },
          { id: 'spark', label: 'Spark / Flink / Trino', sub: { zh: 'Open source engine', en: 'open engines' }, kind: 'transform', note: { zh: 'Google 嘅 managed 版本叫 Managed Service for Apache Spark（前稱 Dataproc）。', en: 'Google\'s managed version is Managed Service for Apache Spark (formerly Dataproc).' } },
        ] },
        { label: { zh: 'SQL 入面嘅 AI', en: 'AI inside SQL' }, nodes: [
          { id: 'ml', label: 'BigQuery ML', sub: 'CREATE MODEL', kind: 'ai' },
          { id: 'ai', label: 'AI.* functions', sub: 'Gemini · embeddings', kind: 'ai' },
          { id: 'agent', label: 'Data agents', sub: { zh: '對話式分析', en: 'conversational' }, kind: 'app' },
        ] },
      ],
      edges: [
        { from: 'bq', to: 'eng', animated: true }, { from: 'gcs', to: 'cat' }, { from: 'other', to: 'cat', dashed: true, label: { zh: 'federation', en: 'federation' } },
        { from: 'cat', to: 'eng', animated: true }, { from: 'cat', to: 'spark', animated: true },
        { from: 'eng', to: 'ml' }, { from: 'eng', to: 'ai' }, { from: 'eng', to: 'agent' },
      ],
      caption: { zh: 'Governance （IAM、row / column permission、masking、Knowledge Catalog）橫跨每一層，第 4 節先拆。撳節點睇註解。', en: 'Governance (IAM, row / column security, masking, Knowledge Catalog) cuts across every layer and is unpacked in section 4. Click a node for its note.' },
    } },

    /* ------------------------------------------------------------ 1 */
    { t: 'h', id: 'external', text: { zh: '1. external table：data 唔搬，照樣查', en: '1. External tables: query the data where it sits' } },
    { t: 'concept', c: {
      id: 'bq-external-table',
      title: { zh: 'External table', en: 'External table' },
      en: 'External table',
      oneLine: { zh: 'External table 係 BigQuery 入面嘅一個「metric」：schema 喺 BigQuery，bytes 留喺 Cloud Storage（或者其他地方）嘅 file 度，每次 query 先去讀。', en: 'An external table is a pointer inside BigQuery: the schema is in BigQuery, the bytes stay in files in Cloud Storage (or elsewhere), and they are read at query time.' },
      plain: {
        zh: '載入（load）係將 data 抄一份入 BigQuery 自己嘅 storage。external table 唔抄：你話俾 BigQuery 知「呢堆 Parquet file 當係一 張 table」，之後 `SELECT` 就會即場去讀嗰啲 file。\n\n好處係零搬運、零重複 storage。代價係 BigQuery 對呢啲 file 冇控制權，所以好多倉庫功能用唔到。',
        en: 'Loading copies data into BigQuery\'s own storage. An external table does not copy: you tell BigQuery "treat these Parquet files as a table" and each `SELECT` reads the files on the spot.\n\nThe gain is no movement and no duplicate storage. The price is that BigQuery does not control those files, so many warehouse features are unavailable.',
      },
      analogy: {
        zh: 'Native table 好似將文件搬入自己個有編目、有保安嘅 file 室。external table 好似喺 file 室放一張 index 卡，寫住「份文件喺對面街個貨倉第三格」：搵到，但每次都要行過去，而且貨倉有人換咗文件你唔會知。\n\n比喻唔啱嘅地方：BigQuery 行過去其實好快（平行讀取），慢嘅主因係冇咗欄統計、clustering 同 cache 呢啲優化，唔係距離。',
        en: 'A native table is like moving documents into your own indexed, guarded records room. An external table is an index card in that room saying "the file is in the warehouse across the street, bay three": you can find it, but you walk over every time and you will not know if someone swapped the file.\n\nWhere the analogy breaks: BigQuery\'s walk is actually fast (parallel reads). The slowness comes mainly from missing optimisations such as column statistics, clustering and caching, not from distance.',
      },
      bridge: {
        zh: '你用過 Postgres 嘅 foreign data wrapper，或者喺 app 入面直接讀 S3 上面嘅 JSON 而唔係先入庫：一樣嘅 trade-off。方便係真，但 transaction、index、constraint 呢啲「database 幫你做」嘅嘢就冇咗。',
        en: 'If you have used a Postgres foreign data wrapper, or read JSON straight from S3 in an app instead of ingesting it first, this is the same trade. The convenience is real, but the things a database does for you (transactions, indexes, constraints) are gone.',
      },
      flow: {
        cols: [
          { label: { zh: 'File', en: 'Files' }, nodes: [{ id: 'f', label: 'gs://bucket/*.parquet', sub: { zh: '由其他系統寫', en: 'written by other systems' }, kind: 'store' }] },
          { label: { zh: 'BigQuery', en: 'BigQuery' }, nodes: [
            { id: 'def', label: { zh: '表定義', en: 'Table definition' }, sub: { zh: 'schema + 路徑', en: 'schema + path' }, kind: 'gov' },
            { id: 'conn', label: 'Connection', sub: { zh: '可選：代理 access', en: 'optional: delegation' }, kind: 'gov', note: { zh: '用 connection（一個 service account）建立嘅 external table 就係 [[lakehouse-table|Lakehouse 表]]（前稱 BigLake 表）：user 只需要表嘅 permission，唔使有 bucket permission，亦可以加 row / column permission。冇 connection 嘅普通 external table，user 要同時有表同 bucket 兩邊 permission。', en: 'An external table created with a connection (a service account) is a [[lakehouse-table|Lakehouse table]] (formerly BigLake table): users need permission on the table only, not on the bucket, and row / column security can be applied. A plain external table without a connection requires users to hold permissions on both the table and the bucket.' } },
          ] },
          { label: { zh: 'Query', en: 'Query' }, nodes: [{ id: 'q', label: 'SELECT …', sub: { zh: '即場讀 file', en: 'reads files live' }, kind: 'analytics' }] },
        ],
        edges: [{ from: 'f', to: 'def', dashed: true }, { from: 'conn', to: 'f', label: { zh: '代讀', en: 'reads for you' } }, { from: 'def', to: 'q', animated: true }],
      },
      example: {
        zh: '[!illus] Lotus Pay 每晚收到卡組織嘅清算檔（Parquet，放入 Cloud Storage）。財務只係月尾對數先查一次。用 external table：唔使起 pipeline，file 一到就查得。但如果風控每分鐘都要查，就應該載入做 native table，或者做 Iceberg 表。',
        en: '[!illus] Lotus Pay receives nightly settlement files from the card scheme (Parquet, dropped in Cloud Storage). Finance queries them once at month-end for reconciliation. An external table fits: no pipeline, queryable the moment a file lands. If risk needed to query them every minute, load them into a native table or make them an Iceberg table instead.',
      },
      why: {
        zh: '客戶第一句通常係「我啲 data 已經喺 data lake，唔想搬」。你要識答：得，但講清楚會失去乜，同埋邊個位應該升級做 Iceberg 或 native table。答「全部搬入 BigQuery」或者「全部唔使搬」都係錯。',
        en: 'A customer\'s opening line is often "our data is already in a data lake and we do not want to move it". You need to answer: fine, and here is exactly what you lose and where you should upgrade to Iceberg or native tables. "Move everything into BigQuery" and "you never need to move anything" are both wrong answers.',
      },
      relates: [
        { label: { zh: 'Query cache', en: 'Query result cache' }, note: { zh: 'Cloud Storage 以外嘅外部 data source，query 結果唔會 cache，重複 query 每次都收費。', en: 'For external sources other than Cloud Storage, results are not cached, so every repeat query is billed.' }, href: '/gcp/bigquery/performance-cost/' },
        { label: { zh: 'Dry run 估價', en: 'Dry-run estimates' }, note: { zh: 'External table 嘅 dry run 可能只報到下限 0 bytes，事前估價唔可靠。', en: 'A dry run on an external table may report a lower bound of 0 bytes, so pre-run estimates are unreliable.' } },
        { label: 'BigQuery Omni', note: { zh: 'File 喺 AWS S3 或 Azure 時，Omni 喺嗰邊行 BigQuery compute。cross-cloud join 每次傳輸上限 60 GB，唔支援 DML 同 BigQuery ML。', en: 'When files sit in AWS S3 or Azure, Omni runs BigQuery compute over there. Cross-cloud joins are capped at 60 GB per transfer, and DML and BigQuery ML are not supported.' } },
      ],
      misconceptions: [
        { wrong: { zh: 'External table 唔收 query 費，因為 data 唔喺 BigQuery。', en: 'External tables are free to query because the data is not in BigQuery.' }, right: { zh: 'Compute 照收（按 scan bytes 或 slot）。你慳嘅只係 BigQuery storage 費，但 Cloud Storage 一樣要俾。', en: 'Compute is billed as usual (bytes scanned or slots). You save only BigQuery storage, and you still pay Cloud Storage.' } },
        { wrong: { zh: 'External table 同 native table 一樣快，只係 data 位置唔同。', en: 'External tables are as fast as native tables; only the location differs.' }, right: { zh: '官方文件講明 external table 可能比標準表慢；唔支援 clustering，partition 有限制，亦冇 BI Engine 加速。[!fact]', en: 'The docs say external tables may be slower than standard tables; clustering is unsupported, partitioning is limited, and BI Engine does not accelerate them. [!fact]' } },
        { wrong: { zh: 'External table 可以 UPDATE / DELETE。', en: 'You can UPDATE / DELETE an external table.' }, right: { zh: 'External table 係唯讀。要用 SQL 改 data，就要 native table 或者 Iceberg managed table。', en: 'External tables are read-only. To change data with SQL you need a native table or an Iceberg managed table.' } },
      ],
      levels: {
        l100: { zh: 'Data 留喺原地，BigQuery 照樣用 SQL 查；方便，但功能同速度都打折。', en: 'The data stays where it is and BigQuery still queries it with SQL; convenient, at a discount in features and speed.' },
        l200: { zh: 'External table = BigQuery 入面嘅 schema + 指去 file 嘅路徑。失去：DML、clustering、time travel、表 replication／匯出、BI Engine、consistency 保證（query 期間 file 變咗，結果唔可預期）。用 connection 建立就變成 Lakehouse（BigLake）表，攞返代理 access 同 row / column permission。', en: 'External table = a schema in BigQuery plus a path to files. You lose DML, clustering, time travel, table copy / export, BI Engine, and any consistency guarantee (if files change mid-query, results are unpredictable). Created with a connection it becomes a Lakehouse (BigLake) table and regains access delegation and row / column security.' },
        l300: { zh: '支援嘅 data source：Cloud Storage、Bigtable、Google Drive（Bigtable 源限 16 條並行 query）。wildcard 表 query 唔可以引用 external table；TableDataList API 讀唔到；非 Cloud Storage 源唔 cache 結果。column-level permission 只支援 BigQuery、BigLake 同 Omni 表，所以「普通 external table + policy tag」呢個組合係唔成立。生產上嘅常見升級路徑：external table （探索）→ Lakehouse 表（加 governance）→ Iceberg 或 native table （要效能同 DML）。[!fact]', en: 'Supported sources: Cloud Storage, Bigtable, Google Drive (Bigtable sources are limited to 16 concurrent queries). Wildcard queries cannot reference external tables; the TableDataList API cannot read them; results are not cached for non-Cloud Storage sources. Column-level security supports only BigQuery, BigLake and Omni tables, so "plain external table + policy tag" is not a valid combination. The usual production path: external table (explore) → Lakehouse table (add governance) → Iceberg or native table (need performance and DML). [!fact]' },
      },
      money: {
        google: { zh: 'External table 都係 BigQuery compute consumption；但 storage 收入落喺 Cloud Storage（平啲）。Google 樂意：先令 query 留喺 BigQuery，data 遲早跟住嚟。', en: 'External tables still consume BigQuery compute, though storage revenue lands on Cloud Storage (cheaper). Google is happy with that: keep the queries on BigQuery first and the data tends to follow.' },
        partner: { zh: '評估邊啲 data 應該留喺湖、邊啲應該入倉，本身就係一個收費嘅 assessment；之後嘅 pipeline 同表設計係實施收入。[!conv]', en: 'Deciding which data stays in the lake and which belongs in the warehouse is itself a billable assessment; the pipelines and table design that follow are implementation revenue. [!conv]' },
      },
      say: 'An external table gives you SQL over files without moving them, but you give up DML, clustering, caching guarantees and consistency. I would use it for exploration and rarely-read data, and move anything hot or governed to Iceberg or native tables.',
      check: {
        q: { zh: '客戶將 2 TB CSV 放喺 Cloud Storage，用普通 external table 俾 30 個 analyst 日日查，投訴又慢又貴。最應該先做邊樣？', en: 'A customer keeps 2 TB of CSV in Cloud Storage behind a plain external table that 30 analysts query daily, and complains it is slow and expensive. What should they do first?' },
        options: [
          { zh: '買多啲 slot', en: 'Buy more slots' },
          { zh: '將 data 載入做 partition 同 clustering 嘅 native table （或者 Iceberg 表）', en: 'Load the data into a partitioned, clustered native table (or an Iceberg table)' },
          { zh: '加 BI Engine reservation', en: 'Add a BI Engine reservation' },
          { zh: '叫 analyst 加 LIMIT 100', en: 'Tell analysts to add LIMIT 100' },
        ],
        answer: 1,
        explain: { zh: 'CSV 係 row-oriented 文字檔，每次 query 都要成個檔讀晒再解析，冇得只讀需要嘅欄，亦冇 clustering。日日查嘅熱 data 應該入倉。BI Engine 唔加速 external table；LIMIT 唔會減少 bytes scanned；買 slot 只係用錢掩蓋設計問題。', en: 'CSV is a row-oriented text format: every query reads and parses whole files, cannot read only the needed columns, and has no clustering. Hot data queried daily belongs in the warehouse. BI Engine does not accelerate external tables; LIMIT does not reduce bytes scanned; buying slots just pays to hide a design problem.' },
      },
    } },
    { t: 'code', lang: 'sql', code: `-- 只可以喺真 BigQuery 行 / Runs in real BigQuery only (not in the local playground)
-- A Lakehouse (formerly BigLake) external table over nightly settlement files.
CREATE EXTERNAL TABLE landing.settlement_files
WITH CONNECTION \`asia-east2.gcs-lake\`     -- remove this line and it is a plain external table
OPTIONS (
  format = 'PARQUET',
  uris   = ['gs://lotuspay-landing/settlement/*.parquet']
);

SELECT settlement_date, SUM(net_amount_usd) AS net_usd
FROM landing.settlement_files
WHERE settlement_date = '2026-06-30'
GROUP BY settlement_date;`, caption: { zh: '[!illus] 表名同 bucket 係虛構。`WITH CONNECTION` 嗰行就係「普通 external table」同「Lakehouse 表」嘅分別：有佢，BigQuery 用 connection 嘅 service account 代 user 讀 bucket。', en: '[!illus] Table and bucket names are fictional. The `WITH CONNECTION` line is the whole difference between a plain external table and a Lakehouse table: with it, BigQuery reads the bucket on the user\'s behalf using the connection\'s service account.' } },

    /* ------------------------------------------------------------ 2 */
    { t: 'h', id: 'lakehouse', text: { zh: '2. Lakehouse、Iceberg 同「borderless Lakehouse」', en: '2. Lakehouse, Iceberg and the "borderless Lakehouse"' } },
    { t: 'callout', kind: 'warn', title: { zh: '先搞清楚名', en: 'Get the names straight first' }, body: {
      zh: '- **Lakehouse** 係產品名（2026-04-20 由 **BigLake** 改名）；**Lakehouse runtime catalog** 前稱 BigLake metastore。[!fact]\n- **borderless Lakehouse** 係 Google 官方用嘅 architecture／方案名（2026-07 之前叫 cross-cloud Lakehouse），**唔係一個 SKU**。[!fact]\n- JD 寫嘅「BigQuery Borderless Lakehouse」係將 engine 名同 architecture 名夾埋，唔係產品名。面試 security 講法：*Google Cloud\'s borderless Lakehouse, with BigQuery as the primary engine*。\n- API、`gcloud biglake`、IAM 角色同部分文件 URL 仲用舊字 BigLake。見到唔使驚，係同一樣嘢。',
      en: '- **Lakehouse** is the product name (renamed from **BigLake** on 2026-04-20); the **Lakehouse runtime catalog** was the BigLake metastore. [!fact]\n- **Borderless Lakehouse** is Google\'s official architecture / solution name (called cross-cloud Lakehouse before July 2026). It is **not a SKU**. [!fact]\n- The job description\'s "BigQuery Borderless Lakehouse" merges the engine name with the architecture name; it is not a product name. The safe phrasing in an interview: *Google Cloud\'s borderless Lakehouse, with BigQuery as the primary engine*.\n- APIs, `gcloud biglake`, IAM roles and some doc URLs still say BigLake. Same thing.',
    } },
    { t: 'concept', c: {
      id: 'bq-iceberg-lakehouse',
      title: { zh: '開放表 format 同 Iceberg 表', en: 'Open table formats and Iceberg tables' },
      en: 'Apache Iceberg table (open table format)',
      oneLine: { zh: 'Iceberg 係一套公開規格，講明「一堆 Parquet file 點樣組成一張有 transaction、有版本嘅表」，所以多個 engine 可以 security 咁共用同一份 data。', en: 'Iceberg is an open specification for how a pile of Parquet files forms one table with transactions and versions, so several engines can safely share the same copy of data.' },
      plain: {
        zh: '淨係一堆 Parquet file 唔算一 張 table：冇人知邊啲 file 屬於「而家呢個版本」，兩個程式同時寫就會亂。Iceberg 喺 file 上面加一層 metadata（snapshot → manifest → data 檔），每次寫入產生一個新 snapshot，讀嘅人永遠見到一個完整版本。\n\n有咗呢層，data lake 上面嘅 file 就有咗接近 data warehouse 嘅行為（ACID、schema 演進、time travel）。呢個就係「lakehouse」呢個字嘅由來。',
        en: 'A pile of Parquet files is not a table: nobody knows which files belong to the current version, and two writers at once make a mess. Iceberg adds a metadata layer on top (snapshot → manifests → data files). Each write produces a new snapshot and readers always see one complete version.\n\nWith that layer, files in a data lake behave close to a warehouse table (ACID, schema evolution, time travel). That is where the word "lakehouse" comes from.',
      },
      analogy: {
        zh: '好似 Git 對住一個資料夾：file 本身冇變，但多咗 commit 記錄，人人都知「而家嘅版本」包括邊啲 file，可以返去舊版本，兩個人同時改亦有規矩。\n\n比喻唔啱嘅地方：Iceberg 唔做 merge。兩個寫入者撞咗，後嗰個要 retry；而且舊 snapshot 要定期清理（expire），唔係永久保留。',
        en: 'It is like Git over a folder: the files are the same, but there is now a commit log, everyone agrees which files make up the current version, you can go back, and concurrent edits follow rules.\n\nWhere the analogy breaks: Iceberg does not merge. When two writers collide the later one retries, and old snapshots are expired on a schedule rather than kept forever.',
      },
      bridge: {
        zh: '你做 LLM app 時用 open format （例如 OpenAI-compatible API）嚟避免綁死一間 vendor。Iceberg 喺 data 層做同一件事：客戶最驚嘅係「data 入咗某間嘅專有 format 就走唔甩」，open format 係對呢個恐懼嘅直接回應。',
        en: 'In LLM apps you use open interfaces (an OpenAI-compatible API, say) to avoid being tied to one vendor. Iceberg does the same at the data layer: the customer\'s biggest fear is data trapped in someone\'s proprietary format, and an open format answers that fear directly.',
      },
      widget: 'bigquery/table-types',
      example: {
        zh: '[!fact] Etsy 將 3 PB data migration 到 Google Cloud Lakehouse（Iceberg），公開數字係 join 最多快 60%、環境設定由幾個月縮到幾星期。[!illus] Lotus Pay 嘅 data engineer 用 Spark 做重型 feature 工程，analyst 用 BigQuery：兩邊讀寫同一批 Iceberg 表，唔使每晚由湖抄去倉。',
        en: '[!fact] Etsy migrated 3 PB to Google Cloud Lakehouse (Iceberg); the published numbers are joins up to 60% faster and setup in weeks rather than months. [!illus] At Lotus Pay, data engineers run heavy feature engineering in Spark while analysts use BigQuery: both work on the same Iceberg tables, with no nightly copy from lake to warehouse.',
      },
      why: {
        zh: '2026 年嘅 platform 之爭，Databricks、Snowflake、AWS、Google 全部都話自己支援 Iceberg。分別喺 catalog（邊個話事）、governance 同 engine quality。你要識講 Google 嘅角度：一個 serverless catalog、BigQuery 做主 engine、其他 engine 經開放 REST 接口照樣入到嚟。',
        en: 'In the 2026 platform contest Databricks, Snowflake, AWS and Google all say they support Iceberg. The differences are the catalog (who is in charge), governance, and engine quality. You need Google\'s angle: one serverless catalog, BigQuery as the primary engine, and other engines welcome through an open REST interface.',
      },
      relates: [
        { label: 'Lakehouse runtime catalog', note: { zh: 'Serverless metastore，提供 Iceberg REST catalog endpoint 同 Hive catalog endpoint（後者 GA 2026-10-14）。免自己運維 Hive Metastore。[!fact]', en: 'A serverless metastore exposing an Iceberg REST catalog endpoint and a Hive catalog endpoint (the latter GA 2026-10-14). No self-run Hive Metastore. [!fact]' } },
        { label: 'Knowledge Catalog', note: { zh: '前稱 Dataplex Universal Catalog。runtime catalog 管「張 table 喺邊、而家係邊個 snapshot」；Knowledge Catalog 管「呢 張 table 係乜、邊個負責、lineage 同 quality」。兩個唔好撈亂。', en: 'Formerly Dataplex Universal Catalog. The runtime catalog answers "where is the table and which snapshot is current"; Knowledge Catalog answers "what is this table, who owns it, lineage and quality". Do not confuse the two.' }, href: '/gcp/products/security/' },
        { label: { zh: 'Managed table services', en: 'Managed table services' }, note: { zh: 'compaction、clustering、snapshot 過期、垃圾回收、多表 transaction：open format 最煩嘅維護工作由 platform 做。', en: 'Compaction, clustering, snapshot expiry, garbage collection, multi-table transactions: the platform does the tedious upkeep of an open format.' } },
      ],
      misconceptions: [
        { wrong: { zh: '用 Iceberg 就等於冇 lock-in。', en: 'Using Iceberg means no lock-in.' }, right: { zh: 'Data format 開放咗，但 catalog、permission model、SQL 方言、pipeline 同技能仍然係綁定點。Lock-in 由「data 搬唔走」變成「周邊嘢要重做」，細咗但冇消失。', en: 'The data format is open, but the catalog, the permission model, the SQL dialect, the pipelines and the skills are still attachment points. Lock-in shrinks from "data cannot leave" to "everything around it must be redone"; it does not vanish.' } },
        { wrong: { zh: 'Iceberg 表同 native table 功能一樣。', en: 'Iceberg tables have the same features as native tables.' }, right: { zh: 'Iceberg managed table 唔支援 materialized view、authorized view、表 clone／snapshot／replication；partition 欄只限日期時間類；同一 張 table 同一時間只行一條改動 DML。[!fact]', en: 'Iceberg managed tables do not support materialized views, authorized views, or table clones / snapshots / copies; partition columns must be date or time types; only one mutating DML statement runs per table at a time. [!fact]' } },
        { wrong: { zh: 'Iceberg managed table 可以由 Spark 直接寫。', en: 'Spark can write directly to an Iceberg managed table.' }, right: { zh: '呢類表只可以經 BigQuery 寫；其他 engine 經 Iceberg metadata 唯讀。要 Spark 寫，就用 runtime catalog 入面嘅 Iceberg 表。兩類表唔好撈亂。[!fact]', en: 'That table type is written only through BigQuery; other engines read it through Iceberg metadata. If Spark must write, use an Iceberg table in the runtime catalog. Keep the two types apart. [!fact]' } },
      ],
      levels: {
        l100: { zh: 'Data 用公開 format 放喺自己個 bucket，多個 engine 共用一份，唔使抄嚟抄去，亦唔驚綁死。', en: 'Data sits in an open format in your own bucket, several engines share one copy, nothing is copied back and forth, and you are not tied down.' },
        l200: { zh: 'Google 有兩類 Iceberg 表。(a) **Iceberg managed table**：BigQuery 管理同寫入（DML、Storage Write API streaming、自動優化），Parquet 喺你個 bucket，其他 engine 唯讀。(b) **runtime catalog 入面嘅 Iceberg 表**：Spark / Flink / Trino / Hive 讀寫，BigQuery query （由 BigQuery 做 DDL / DML 屬 Preview）。揀邊類睇「邊個 engine 負責寫」。', en: 'Google offers two kinds of Iceberg table. (a) **Iceberg managed tables**: BigQuery manages and writes them (DML, Storage Write API streaming, automatic optimisation), the Parquet lives in your bucket, other engines read only. (b) **Iceberg tables in the runtime catalog**: Spark / Flink / Trino / Hive read and write, BigQuery queries (DDL / DML from BigQuery is Preview). Choose by which engine owns the writes.' },
        l300: { zh: 'Iceberg V2 GA、V3 Preview、V1 唔支援。Managed table：streaming 咗嘅 data 可能要最多約 90 分鐘先出現喺 Iceberg metadata（BigQuery 自己 real-time 見到）；唔支援 BIGNUMERIC、JSON、GEOGRAPHY 等類型；batch load 只可以 append；喺 BigQuery 以外改 file 可以令 張 table 讀唔到。Row / column permission 同 masking 喺 Iceberg 表 GA（2026-11-18）。pricing：表管理 compute 由 $0.12 / DCU-hour 起，metadata storage $0.04 / GiB-month（頭 1 GiB 免費），data storage 按 Cloud Storage 收，query 按 BigQuery 或 Spark 收。[!fact]', en: 'Iceberg V2 is GA, V3 Preview, V1 unsupported. Managed tables: streamed data may take up to about 90 minutes to appear in the Iceberg metadata (BigQuery itself sees it at once); types such as BIGNUMERIC, JSON and GEOGRAPHY are unsupported; batch loads append only; changing files outside BigQuery can make the table unreadable. Row / column security and masking on Iceberg tables went GA on 2026-11-18. Pricing: table-management compute from $0.12 per DCU-hour, metadata storage $0.04 per GiB-month after 1 GiB free, data storage billed as Cloud Storage, queries billed as BigQuery or Spark. [!fact]' },
      },
      money: {
        google: { zh: 'Open format 睇落係放棄 storage 收入，實際係用嚟贏 compute 同 AI consumption：data 唔使搬都查得，客戶就少咗一個唔用 BigQuery 嘅理由。', en: 'Open formats look like giving up storage revenue; in practice they win compute and AI consumption: when data is queryable without moving, the customer has one less reason not to use BigQuery.' },
        partner: { zh: 'Hadoop／Hive 轉 Iceberg、catalog 整合、多 engine permission 設計，都係高 unit price 嘅 architecture 工作；亦係同 Databricks、Snowflake partner 正面競爭嘅位。[!conv]', en: 'Hadoop / Hive to Iceberg conversion, catalog consolidation and multi-engine permission design are high-rate architecture work, and the place where you compete head-on with Databricks and Snowflake partners. [!conv]' },
      },
      say: 'Google has two flavours of Iceberg table. If BigQuery owns the writes, use Iceberg managed tables; if Spark or Flink owns the writes, register the tables in the Lakehouse runtime catalog and let BigQuery query them. Either way it is one copy of data in the customer\'s own bucket.',
      check: {
        q: { zh: '客戶有一隊 Spark 工程師每晚寫入 transaction feature 表，analyst 用 BigQuery 讀。佢哋要 open format。應該用邊類表？', en: 'A customer\'s Spark engineers write a transaction-feature table every night and analysts read it from BigQuery. They require an open format. Which table type fits?' },
        options: [
          { zh: 'BigQuery native table，Spark 經 connector 寫', en: 'A native BigQuery table, written by Spark through the connector' },
          { zh: 'Iceberg managed table', en: 'An Iceberg managed table' },
          { zh: 'Lakehouse runtime catalog 入面嘅 Iceberg 表', en: 'An Iceberg table in the Lakehouse runtime catalog' },
          { zh: 'CSV external table', en: 'An external table over CSV' },
        ],
        answer: 2,
        explain: { zh: '寫入者係 Spark，而且要 open format。Iceberg managed table 只可以經 BigQuery 寫；native table 唔係 open format；CSV external table 冇 transaction。runtime catalog 入面嘅 Iceberg 表俾 Spark 讀寫、BigQuery query，啱晒。', en: 'The writer is Spark and the format must be open. Iceberg managed tables are written only through BigQuery; native tables are not an open format; CSV external tables have no transactions. An Iceberg table in the runtime catalog lets Spark read and write and BigQuery query.' },
      },
    } },
    { t: 'code', lang: 'sql', code: `-- 只可以喺真 BigQuery 行 / Runs in real BigQuery only
-- An Iceberg managed table: BigQuery writes it, the Parquet sits in YOUR bucket.
CREATE TABLE lake.card_txns (
  txn_id      INT64,
  merchant_id INT64,
  txn_ts      TIMESTAMP,
  amount_usd  NUMERIC,
  method      STRING,
  is_fraud    BOOL
)
CLUSTER BY merchant_id
WITH CONNECTION \`asia-east2.gcs-lake\`
OPTIONS (
  file_format  = 'PARQUET',
  table_format = 'ICEBERG',
  storage_uri  = 'gs://lotuspay-lake/card_txns'
);

-- Ordinary DML works; BigQuery rewrites the Parquet and the Iceberg metadata.
UPDATE lake.card_txns SET is_fraud = TRUE WHERE txn_id = 9000101;`, caption: { zh: '[!fact] 語法根據 Iceberg managed table 文件；表名、bucket 同 connection 名係 [!illus]。', en: '[!fact] Syntax follows the Iceberg managed tables doc; table, bucket and connection names are [!illus].' } },

    { t: 'callout', kind: 'key', title: { zh: 'borderless Lakehouse 其實係乜', en: 'What the borderless Lakehouse actually is' }, body: {
      zh: '一句：**data 留喺 AWS、Databricks、Snowflake 等地方，Google 用「catalog federation + 專用 cross-cloud network + cache」令 BigQuery（compute 喺 Google Cloud）可以當佢哋係自己啲表咁查。**\n\n同 **BigQuery Omni** 唔同：Omni 係將 BigQuery compute 放入 AWS / Azure 入面行。兩個機制並存，Omni 文件完全冇提 borderless Lakehouse。面試時唔好當佢哋係同一樣嘢。[!fact]',
      en: 'In one line: **the data stays in AWS, Databricks, Snowflake and so on, and Google uses catalog federation + a dedicated cross-cloud network + caching so that BigQuery (compute in Google Cloud) can query it as if the tables were its own.**\n\nThis is not **BigQuery Omni**: Omni runs BigQuery compute inside AWS / Azure. Both mechanisms exist side by side, and the Omni docs never mention the borderless Lakehouse. Do not treat them as the same thing in an interview. [!fact]',
    } },
    { t: 'flow', d: {
      title: { zh: 'borderless Lakehouse：data 唔搬，metadata 同步，compute 喺 Google Cloud', en: 'Borderless Lakehouse: data stays, metadata syncs, compute runs in Google Cloud' },
      cols: [
        { label: { zh: 'Data 所在', en: 'Where data is' }, nodes: [
          { id: 's3', label: 'AWS S3', sub: 'Iceberg / Parquet', kind: 'source' },
          { id: 'dbx', label: 'Databricks', sub: 'Unity Catalog', kind: 'source' },
          { id: 'snow', label: 'Snowflake', sub: 'Horizon', kind: 'source' },
        ] },
        { label: { zh: '連接', en: 'Link' }, nodes: [
          { id: 'fed', label: 'Catalog federation', sub: { zh: '只同步 metadata', en: 'metadata only' }, kind: 'gov', note: { zh: '遠端 catalog provider：Databricks Unity Catalog、AWS Glue、Snowflake Horizon、Workday Data Lake（GA 2026-11-02）；SAP Business Data Cloud 亦喺支援名單。表定義同步過嚟，data file 唔 replication。[!fact]', en: 'Remote catalog providers: Databricks Unity Catalog, AWS Glue, Snowflake Horizon, Workday Data Lake (GA 2026-11-02); SAP Business Data Cloud is also listed. Table definitions sync over; data files are not copied. [!fact]' } },
          { id: 'net', label: 'Cross-Cloud Interconnect', sub: { zh: '+ cross-cloud cache', en: '+ cross-cloud caching' }, kind: 'ingest', note: { zh: 'Partner Cross-Cloud Interconnect for AWS：固定收費（1G–100G）、冇按量 egress 費，但 interconnect 鐘點費照計。cross-cloud cache GA 2026-11-02。[!fact]', en: 'Partner Cross-Cloud Interconnect for AWS: flat-rate (1G–100G) with no variable egress charge, though the hourly interconnect fee still applies. Cross-cloud caching went GA on 2026-11-02. [!fact]' } },
        ] },
        { label: 'Google Cloud', nodes: [
          { id: 'rc', label: 'Lakehouse runtime catalog', kind: 'gov' },
          { id: 'kc', label: 'Knowledge Catalog', sub: { zh: 'Governance', en: 'governance' }, kind: 'gov' },
        ] },
        { label: { zh: 'Engine 同 agent', en: 'Engines and agents' }, nodes: [
          { id: 'b', label: 'BigQuery', kind: 'analytics' },
          { id: 'sp', label: 'Managed Spark', kind: 'transform' },
          { id: 'ag', label: 'Data agents', kind: 'app' },
        ] },
      ],
      edges: [
        { from: 's3', to: 'fed', dashed: true }, { from: 'dbx', to: 'fed', dashed: true }, { from: 'snow', to: 'fed', dashed: true },
        { from: 's3', to: 'net', animated: true, label: { zh: 'Query 時讀', en: 'read at query time' } },
        { from: 'fed', to: 'rc' }, { from: 'net', to: 'b', animated: true }, { from: 'rc', to: 'b' }, { from: 'rc', to: 'sp' }, { from: 'kc', to: 'b', dashed: true }, { from: 'b', to: 'ag' },
      ],
      caption: { zh: '虛線 = 只有 metadata 流動；實線動畫 = query 嗰刻先讀 data。', en: 'Dashed = metadata only; animated solid = data read at query time.' },
    } },
    { t: 'matrix', m: {
      title: { zh: 'GA 定 Preview？（2026-12-12 嘅狀態，落 proposal 前要再核對）', en: 'GA or Preview? (status on 2026-12-12; re-check before a proposal)' },
      cols: [{ zh: '組件', en: 'Component' }, { zh: '狀態', en: 'Status' }, { zh: '你要記住嘅位', en: 'What to remember' }],
      rows: [
        { head: 'Iceberg managed tables', cells: ['GA（2026-04-22）[!fact]', { zh: 'BigQuery 寫，其他 engine 讀', en: 'BigQuery writes, other engines read' }] },
        { head: { zh: 'Iceberg format 版本', en: 'Iceberg format versions' }, cells: [{ zh: 'V2 GA；V3 Preview；V1 唔支援 [!fact]', en: 'V2 GA; V3 Preview; V1 unsupported [!fact]' }, { zh: '客戶用緊 V3 新功能就要小心', en: 'Be careful if the customer relies on V3 features' }] },
        { head: 'Iceberg REST catalog endpoint', cells: [{ zh: 'Next \'26（2026-04）公佈時係 Preview；Hive catalog endpoint GA 2026-10-14 [!fact]。REST endpoint 而家嘅階段請查 release notes [!assume]', en: 'Preview when announced at Next \'26 (April 2026); the Hive catalog endpoint went GA 2026-10-14 [!fact]. Check release notes for the REST endpoint\'s current stage [!assume]' }, { zh: 'Open source engine 入嚟嘅正門', en: 'The front door for open-source engines' }] },
        { head: { zh: 'Catalog federation（Unity、Glue、Horizon、Workday）', en: 'Catalog federation (Unity, Glue, Horizon, Workday)' }, cells: ['GA（2026-11-02）[!fact]', { zh: 'Zero-copy；SAP BDC 喺名單，但我冇見到佢嘅 GA 日期', en: 'Zero copy; SAP BDC is listed but I found no GA date for it' }] },
        { head: { zh: 'Cross-cloud cache', en: 'Cross-cloud caching' }, cells: ['GA（2026-11-02）[!fact]', { zh: '重複 query 唔使次次 cross-cloud 讀', en: 'Repeat queries avoid re-reading across clouds' }] },
        { head: { zh: 'Iceberg 表嘅 row / column permission 同 masking', en: 'Row / column security and masking on Iceberg tables' }, cells: ['GA（2026-11-18）[!fact]', { zh: '之前係受監管客戶嘅主要阻力', en: 'Previously the main blocker for regulated customers' }] },
        { head: { zh: '由 BigQuery 對 runtime catalog 嘅 Iceberg 表做 DDL / DML', en: 'DDL / DML from BigQuery on runtime-catalog Iceberg tables' }, cells: ['Preview [!fact]', { zh: '生產寫入暫時交俾 Spark／Flink', en: 'Leave production writes to Spark / Flink for now' }] },
        { head: { zh: 'AlloyDB 讀 Iceberg 表；Storage Write API 寫入', en: 'AlloyDB reading Iceberg tables; Storage Write API ingest' }, cells: ['Preview [!fact]', { zh: '方向啱，未好寫入 SLA', en: 'Right direction; do not put it in an SLA yet' }] },
      ],
      caption: { zh: '「117% ROI」係 Google 委託 Forrester 做嘅 TEI 估算，引用時要講明出處同性質。', en: 'The "117% ROI" figure is a Forrester TEI estimate commissioned by Google; say so when you quote it.' },
    } },
    { t: 'tree', tree: {
      id: 'tree:bq-table-type',
      title: { zh: '呢批 data 應該用邊類表？', en: 'Which table type for this data?' },
      intro: { zh: '由「邊個寫」同「點解唔可以搬」開始問，唔係由產品開始。', en: 'Start from who writes the data and why it cannot move, not from the product.' },
      root: 'q1',
      nodes: {
        q1: { q: { zh: '呢批 data 可唔可以（compliance、contract、政治上）放入 Google Cloud？', en: 'Can this data (by regulation, contract or politics) be stored in Google Cloud?' }, help: { zh: '「唔可以」嘅常見原因：另一朵雲有 committed spend、data sovereignty、或者另一個團隊擁有呢批 data。', en: 'Typical reasons for "no": committed spend on another cloud, data sovereignty, or another team owning the data.' }, options: [
          { label: { zh: '可以', en: 'Yes' }, next: 'q2' },
          { label: { zh: '唔可以，要留喺其他雲／platform', en: 'No, it must stay on another cloud / platform' }, next: 'r_fed' },
        ] },
        q2: { q: { zh: '有冇硬性要求：data 要以 open format 放喺客戶自己個 bucket，或者有 BigQuery 以外嘅 engine 要直接讀寫？', en: 'Is there a hard requirement for an open format in the customer\'s own bucket, or for engines other than BigQuery to read or write directly?' }, options: [
          { label: { zh: '冇，BigQuery 係唯一 engine', en: 'No, BigQuery is the only engine' }, next: 'q3' },
          { label: { zh: '有', en: 'Yes' }, next: 'q4' },
        ] },
        q3: { q: { zh: '呢批 data 係經常查，定係偶然睇一次？', en: 'Is the data queried regularly, or only occasionally?' }, options: [
          { label: { zh: '經常查／要 DML／要 governance', en: 'Regularly / needs DML / needs governance' }, next: 'r_native' },
          { label: { zh: '偶然；或者只係載入前探索', en: 'Occasionally; or just exploring before a load' }, next: 'r_ext' },
        ] },
        q4: { q: { zh: '邊個 engine 負責寫入？', en: 'Which engine owns the writes?' }, options: [
          { label: { zh: 'BigQuery（SQL、streaming）', en: 'BigQuery (SQL, streaming)' }, next: 'r_managed' },
          { label: { zh: 'Spark / Flink / Trino', en: 'Spark / Flink / Trino' }, next: 'r_rest' },
        ] },
        r_native: { result: { zh: 'BigQuery native table', en: 'Native BigQuery table' }, why: { zh: '功能最齊（materialized view、BI Engine、clone、所有 data 類型）、運維最少、效能最穩。冇 open format 要求時，呢個係預設答案。', en: 'Every feature (materialized views, BI Engine, clones, all data types), the least operations, the most predictable performance. Without an open-format requirement this is the default.' }, caveat: { zh: 'Data 係專有 format。客戶日後要走，要匯出；如果「可攜性」係 procurement 條件，要事先講清楚。', en: 'The data is in a proprietary format. Leaving later means exporting; if portability is a procurement condition, be upfront about it.' } },
        r_ext: { result: { zh: 'External table （最好用 connection，即 Lakehouse 表）', en: 'External table (preferably with a connection, i.e. a Lakehouse table)' }, why: { zh: '零 pipeline、零重複 storage，啱探索同冷 data。用 connection 可以加 row / column permission 同代理 access。', en: 'No pipeline and no duplicate storage; right for exploration and cold data. A connection adds row / column security and access delegation.' }, caveat: { zh: '唯讀、冇 clustering、效能同事前估價都唔穩。一旦變成日常 query，就應該升級。', en: 'Read-only, no clustering, unpredictable performance and estimates. Once it becomes a daily query, upgrade.' } },
        r_managed: { result: { zh: 'Iceberg managed table', en: 'Iceberg managed table' }, why: { zh: 'BigQuery 嘅操作體驗（DML、streaming、自動優化），data 以 Parquet + Iceberg metadata 留喺客戶 bucket，其他 engine 可以讀。', en: 'The BigQuery operating experience (DML, streaming, automatic optimisation) with data as Parquet + Iceberg metadata in the customer\'s bucket, readable by other engines.' }, caveat: { zh: '冇 materialized view、authorized view、clone；其他 engine 只可以讀；streaming data 喺 Iceberg metadata 可能遲最多約 90 分鐘。', en: 'No materialized views, authorized views or clones; other engines are read-only; streamed data can lag in the Iceberg metadata by up to about 90 minutes.' } },
        r_rest: { result: { zh: 'Lakehouse runtime catalog 入面嘅 Iceberg 表', en: 'Iceberg table in the Lakehouse runtime catalog' }, why: { zh: 'Open source engine 經 Iceberg REST catalog 讀寫，BigQuery 直接查，一個 catalog 做單一事實來源。', en: 'Open engines read and write through the Iceberg REST catalog, BigQuery queries directly, and one catalog is the single source of truth.' }, caveat: { zh: '由 BigQuery 寫仲係 Preview；多 engine 即係多一套要管嘅 permission 同成本。客戶冇 Spark 團隊就唔好為開放而開放。', en: 'Writing from BigQuery is still Preview, and more engines means more permissions and costs to manage. If the customer has no Spark team, do not choose open for its own sake.' } },
        r_fed: { result: { zh: 'Catalog federation（borderless Lakehouse），或者 BigQuery Omni', en: 'Catalog federation (borderless Lakehouse), or BigQuery Omni' }, why: { zh: 'Data 留喺原地。Federation：metadata 同步過嚟，compute 喺 Google Cloud。Omni：compute 都留喺 AWS / Azure，啱 data 連離開嗰朵雲都唔得嘅情況。', en: 'The data stays put. Federation syncs metadata and computes in Google Cloud. Omni keeps the compute in AWS / Azure too, for data that may not leave that cloud at all.' }, caveat: { zh: 'Federation query 時 data 會 cross-cloud 讀（要計 network 成本同 latency）；Omni 冇 DML、冇 BigQuery ML，cross-cloud join 每次上限 60 GB，按 $9.125 / TiB（AWS us-east-1）計。兩者都唔係長期熱 data 嘅最佳歸宿。', en: 'Federation reads data across clouds at query time (count the network cost and latency); Omni has no DML or BigQuery ML, caps cross-cloud joins at 60 GB per transfer, and costs $9.125 per TiB (AWS us-east-1). Neither is the best long-term home for hot data.' } },
      },
    } },
    { t: 'matrix', m: {
      title: { zh: '三類表一覽：實際決定用', en: 'The three table families at a glance: for the actual decision' },
      cols: [{ zh: '', en: '' }, { zh: 'Native table', en: 'Native table' }, { zh: 'Iceberg 表', en: 'Iceberg table' }, { zh: 'External table', en: 'External table' }],
      rows: [
        { head: { zh: 'Bytes 喺邊', en: 'Where bytes live' }, cells: [{ zh: 'BigQuery storage', en: 'BigQuery storage' }, { zh: '你個 Cloud Storage bucket（Parquet）', en: 'Your Cloud Storage bucket (Parquet)' }, { zh: '你啲 file，原地', en: 'Your files, in place' }] },
        { head: { zh: 'Storage 點收費', en: 'Storage billing' }, cells: [{ zh: 'BigQuery：約 $0.023 / GiB-月（active logical）', en: 'BigQuery: ≈ $0.023 per GiB-month (active logical)' }, { zh: 'Cloud Storage：約 $0.020 / GiB-月（Standard）+ 少量表管理費', en: 'Cloud Storage: ≈ $0.020 per GiB-month (Standard) + small table-management fees' }, { zh: 'Cloud Storage（或原本嗰度）', en: 'Cloud Storage (or wherever it already is)' }] },
        { head: { zh: '最強嘅位', en: 'Strongest at' }, cells: [{ zh: '功能齊、免運維、效能穩', en: 'Full features, no operations, steady performance' }, { zh: '開放、多 engine、一份 data', en: 'Open, multi-engine, one copy' }, { zh: '即刻可查、零搬運', en: 'Instant access, no movement' }] },
        { head: { zh: '最弱嘅位', en: 'Weakest at' }, cells: [{ zh: '專有 format', en: 'Proprietary format' }, { zh: '部分功能缺；兩類表要分清', en: 'Some features missing; two variants to keep straight' }, { zh: '唯讀、慢、冇 consistency 保證', en: 'Read-only, slower, no consistency guarantee' }] },
        { head: { zh: '典型客戶講法', en: 'What the customer says' }, cells: [{ zh: '「我哋想快啲見到 report」', en: '"We just want the reports faster"' }, { zh: '「我哋有 Spark 團隊」／「唔可以綁死」', en: '"We have a Spark team" / "no lock-in"' }, { zh: '「先睇吓啲 data 係咩樣」', en: '"Let us look at the data first"' }] },
      ],
      highlight: 0,
      caption: { zh: '價錢係 us-central1 list price（[!fact]，2026-12-12）。兩者 storage unit price 相近，所以揀表類型好少係因為 storage 價錢，而係因為功能、engine 同 governance。', en: 'Prices are us-central1 list prices ([!fact], 2026-12-12). The two storage rates are close, so the table-type choice is rarely about storage price; it is about features, engines and governance.' },
    } },

    /* ------------------------------------------------------------ 3 */
    { t: 'h', id: 'ai-ml', text: { zh: '3. 喺 SQL 入面做 ML 同 gen AI', en: '3. ML and gen AI inside SQL' } },
    { t: 'p', body: {
      zh: '你已經識點樣叫 LLM API。呢節要學嘅唔係「model 係乜」，而係一個 deployment 上嘅分別：**唔係將 data 送去 model，而係將 model 帶去 data。** 喺銀行同支付公司，呢個分別直接決定個 use case 過唔過到 compliance。',
      en: 'You already know how to call an LLM API. The lesson here is not what a model is but a deployment difference: **instead of sending the data to the model, bring the model to the data.** In a bank or payment company that difference decides whether a use case gets through compliance.',
    } },
    { t: 'concept', c: {
      id: 'bq-in-database-ml',
      title: { zh: 'BigQuery ML：用 SQL training 同預測', en: 'BigQuery ML: train and predict in SQL' },
      en: 'BigQuery ML (in-database machine learning)',
      oneLine: { zh: '`CREATE MODEL` 係一條 SQL：讀一個 query 嘅結果做 training data，喺 BigQuery 入面 training，model 變成 dataset 入面嘅一個物件，之後用 `ML.PREDICT` 喺 SQL 入面打分。', en: '`CREATE MODEL` is one SQL statement: it takes a query result as training data, trains inside BigQuery, stores the model as an object in the dataset, and `ML.PREDICT` then scores rows from SQL.' },
      plain: {
        zh: '傳統 ML 流程：由數倉匯出 data → 喺 notebook 或 ML platform training → deployment 一個 endpoint → 將預測結果寫返數倉。每一步都要工程師、pipeline 同 security 審批。\n\nBigQuery ML 將四步壓成兩條 SQL。唔係所有 model 都得，但對表格 data 嘅常見問題（分類、迴歸、預測、clustering、推薦）已經夠用。',
        en: 'The classic ML flow: export data from the warehouse → train in a notebook or ML platform → deploy an endpoint → write predictions back. Every hop needs engineers, a pipeline and a security review.\n\nBigQuery ML compresses the four steps into two SQL statements. Not every model fits, but for the common problems on tabular data (classification, regression, forecasting, clustering, recommendation) it is enough.',
      },
      analogy: {
        zh: '好似銀行將信貸評分師請入金庫隔離房做嘢，而唔係將客戶 file 影印寄去外面嘅 consultant 公司。file 冇離開過保安範圍，出入記錄只有一本。\n\n比喻唔啱嘅地方：如果你用 remote model 叫 Gemini，prompt 入面嘅內容係會送去 Gemini platform 嘅 endpoint 處理（仍然喺 Google Cloud 同你揀嘅 region 設定之內，但已經唔係純 BigQuery 入面）。',
        en: 'It is like a bank bringing the credit scorer into a room inside the vault instead of photocopying customer files and posting them to an outside consultancy. The files never leave the secure perimeter and there is one access log.\n\nWhere the analogy breaks: when you call Gemini through a remote model, the prompt contents are sent to a Gemini platform endpoint for processing (still inside Google Cloud and your region settings, but no longer purely inside BigQuery).',
      },
      bridge: {
        zh: '你起 RAG app 時試過：data 喺 Postgres，embedding 喺另一個 vector store，model 喺第三度，三邊嘅 permission 同同步都要自己管。BigQuery 嘅主張係將呢三樣收返入同一個 engine 同一套 IAM。代價係你用緊佢揀嘅 model 清單同佢嘅 batch 式 latency，唔係毫秒級線上服務。',
        en: 'You have built RAG apps where the data sits in Postgres, the embeddings in a separate vector store and the model somewhere else, and you manage permissions and sync across all three. BigQuery\'s pitch is to pull those three into one engine under one IAM. The price is its model menu and batch-style latency, not millisecond online serving.',
      },
      widget: 'bigquery/bqml-flow',
      example: {
        zh: '[!fact] BharatPe（印度支付）用 BigQuery + Gemini 處理 merchant KYC 同 chargeback：公開數字係 KYC 由 2 日縮到 5 秒，chargeback 處理由 48 小時縮到幾秒。[!illus] Lotus Pay 嘅風控 analyst 本身識 SQL 唔識 Python：用 `CREATE MODEL` 一個下晝就有第一個 fraud model baseline，唔使等 data science 排期。',
        en: '[!fact] BharatPe (payments, India) uses BigQuery + Gemini for merchant KYC and chargebacks: published numbers are KYC from 2 days to 5 seconds and chargeback handling from 48 hours to seconds. [!illus] Lotus Pay\'s risk analysts know SQL but not Python: with `CREATE MODEL` they have a first fraud baseline in an afternoon without waiting for a data-science slot.',
      },
      why: {
        zh: '「AI 要用到企業 data」係 Google 成個 Data & AI 故事嘅核心。BigQuery ML 同 `AI.*` function 係最短嘅路：客戶已經有 data 喺 BigQuery，加一條 SQL 就開始用 AI。對 partner，呢個係最易成交嘅第一個 AI 項目。',
        en: '"AI needs enterprise data" is the core of Google\'s Data & AI story. BigQuery ML and the `AI.*` functions are the shortest path: the customer already has data in BigQuery and one more SQL statement starts using AI. For a partner that makes it the easiest first AI project to close.',
      },
      relates: [
        { label: { zh: 'Remote model', en: 'Remote models' }, note: { zh: '一個指去 Gemini platform（前稱 Vertex AI）endpoint 嘅 model 物件，令 SQL 可以叫 Gemini、Claude、Mistral、Llama 或者你自己 deployment 嘅 model。', en: 'A model object that points at a Gemini platform (formerly Vertex AI) endpoint, so SQL can call Gemini, Claude, Mistral, Llama or a model you deployed yourself.' }, href: '/gcp/ai/platform/' },
        { label: { zh: '版本限制', en: 'Edition gating' }, note: { zh: 'BigQuery ML 喺 Standard edition 用唔到；要 Enterprise、Enterprise Plus 或者 on-demand。Vector index 亦唔支援 Standard。[!fact]', en: 'BigQuery ML is unavailable on Standard edition; it needs Enterprise, Enterprise Plus or on-demand. Vector indexes are not supported on Standard either. [!fact]' }, href: '/gcp/bigquery/performance-cost/' },
        { label: { zh: '匯入 model', en: 'Imported models' }, note: { zh: 'ONNX、TensorFlow、TFLite、XGBoost model 可以匯入 BigQuery 做 SQL 推論：data science 團隊喺出面 training，analyst 喺 SQL 用。', en: 'ONNX, TensorFlow, TFLite and XGBoost models can be imported for SQL inference: the data-science team trains elsewhere and analysts use the model from SQL.' } },
      ],
      misconceptions: [
        { wrong: { zh: 'BigQuery ML 取代 data scientist。', en: 'BigQuery ML replaces data scientists.' }, right: { zh: '佢令識 SQL 嘅人做到 baseline model，同令 data scientist 嘅 model 更易落地。feature 設計、data 洩漏（leakage）、評估方法呢啲判斷，SQL 幫唔到你。', en: 'It lets SQL users build baseline models and makes a data scientist\'s models easier to put to work. Judgement about features, leakage and evaluation is not something SQL does for you.' } },
        { wrong: { zh: '`ML.PREDICT` 可以做線上 real-time 風控（每宗 transaction 幾毫秒內回應）。', en: '`ML.PREDICT` can serve real-time risk decisions (a few milliseconds per transaction).' }, right: { zh: 'BigQuery 係analytics engine，一條 query 以秒計。real-time authorization 決策要將 model deployment 去線上 serving（例如 Gemini platform 嘅 endpoint）或者放入 transaction 系統；BigQuery 負責 training、batch 打分同監察。', en: 'BigQuery is an analytical engine and a query takes seconds. Real-time authorisation needs the model on online serving (a Gemini platform endpoint, say) or in the transaction system; BigQuery handles training, batch scoring and monitoring.' } },
        { wrong: { zh: '喺 SQL 叫 Gemini 係免費，因為已經俾咗 BigQuery 錢。', en: 'Calling Gemini from SQL is free because BigQuery is already paid for.' }, right: { zh: '收兩筆：BigQuery compute，加 Gemini platform 嘅 model 費用。對住一億行逐行叫 LLM 可以好貴，行之前用 `AI.COUNT_TOKENS` 估。[!fact]', en: 'You pay twice: BigQuery compute plus Gemini platform model charges. Calling an LLM row by row over a hundred million rows can be very expensive; estimate with `AI.COUNT_TOKENS` first. [!fact]' } },
      ],
      levels: {
        l100: { zh: 'Analyst 用 SQL 就可以 training model 同叫 Gemini，data 唔使離開數倉。', en: 'Analysts train models and call Gemini with SQL, and the data never leaves the warehouse.' },
        l200: { zh: 'Model 類型：內置（線性／邏輯迴歸、k-means、matrix factorisation、PCA、ARIMA_PLUS、contribution analysis）；喺 Gemini platform training （DNN、boosted trees、AutoML）；匯入（ONNX 等）；remote model。流程：`CREATE MODEL` → `ML.EVALUATE` → `ML.PREDICT`（或 `ML.FORECAST`）。[!fact]', en: 'Model types: built-in (linear / logistic regression, k-means, matrix factorisation, PCA, ARIMA_PLUS, contribution analysis); trained on the Gemini platform (DNN, boosted trees, AutoML); imported (ONNX and others); remote models. The flow: `CREATE MODEL` → `ML.EVALUATE` → `ML.PREDICT` (or `ML.FORECAST`). [!fact]' },
        l300: { zh: '要留意：(1) fraud 呢類極唔平衡嘅標籤，要用 `auto_class_weights` 同按時間切分 training／測試，唔好隨機切（會將未來洩漏入 training）。(2) 門檻係業務決定，`ML.PREDICT` 同 `ML.EVALUATE` 可以傳 `threshold`。(3) training 費用同普通 query 唔同計法，視乎 model 類型；用 reservation 時食 slot。(4) model 係 dataset 物件，受 IAM 管，亦可以匯出。(5) 新嘅基礎 model 路線（TimesFM 經 `AI.FORECAST`、TabFM 經 `AI.PREDICT`）係「唔使 training 直接推論」，部分仲係 Preview。', en: 'Watch for: (1) with a heavily imbalanced label such as fraud, use `auto_class_weights` and split train / test by time, never randomly (which leaks the future into training). (2) The threshold is a business decision; `ML.PREDICT` and `ML.EVALUATE` accept a `threshold`. (3) Training is priced differently from ordinary queries and depends on model type; on a reservation it consumes slots. (4) A model is a dataset object, governed by IAM and exportable. (5) The newer foundation-model route (TimesFM through `AI.FORECAST`, TabFM through `AI.PREDICT`) is inference without training, and parts of it are still Preview.' },
      },
      money: {
        google: { zh: '每個喺 BigQuery 入面行嘅 model 都係額外 compute consumption；叫 Gemini 嘅話再加 model token 收入。更重要係黏性：model、feature、預測全部喺 BigQuery，搬走嘅成本高好多。', en: 'Every model run inside BigQuery is extra compute consumption; calling Gemini adds model token revenue. More important is stickiness: with models, features and predictions all in BigQuery, leaving costs far more.' },
        partner: { zh: '「兩星期用你現有 data 做一個 AI use case」係最易賣嘅入門服務，亦最易申請 Google 嘅 POC 類 funding （funding 比例唔公開）。之後嘅延伸：feature pipeline、監察、將 model 接入業務流程。[!conv]', en: '"One AI use case on your existing data in two weeks" is the easiest entry offer to sell and the easiest to pair with Google POC-type funding (funding ratios are not public). The follow-on work: feature pipelines, monitoring, wiring the model into business processes. [!conv]' },
      },
      say: 'With BigQuery ML the model comes to the data. Training, evaluation and scoring are SQL statements under the same access controls as the tables, so for a bank there is no export, no second copy and one audit trail. I would still serve real-time decisions from an online endpoint, not from BigQuery.',
      check: {
        q: { zh: '一間銀行嘅 compliance 部拒絕將客戶 transaction 匯出去外部 ML platform。業務想要一個流失預測 model，團隊只識 SQL。最合適嘅第一步係？', en: 'A bank\'s compliance team refuses to export customer transactions to an external ML platform. The business wants a churn model and the team only knows SQL. What is the best first step?' },
        options: [
          { zh: '用 `CREATE MODEL` 喺 BigQuery 入面 training boosted tree，按時間切分評估', en: 'Train a boosted-tree model with `CREATE MODEL` inside BigQuery, evaluated on a time-based split' },
          { zh: '將 data 匿名化之後匯出 CSV 俾外面嘅 data science 公司', en: 'Anonymise the data and export CSV to an outside data-science firm' },
          { zh: '直接叫 Gemini 逐個客戶判斷會唔會流失', en: 'Ask Gemini customer by customer whether each one will churn' },
          { zh: '等請到 data scientist 先開始', en: 'Wait until a data scientist is hired' },
        ],
        answer: 0,
        explain: { zh: 'Data 留喺 BigQuery 就繞過咗 compliance 嘅反對；SQL 團隊即刻做到；boosted tree 對表格 data 係強 baseline。匿名化匯出仍然係匯出，而且匿名化 transaction data 出名難做得啱。用 LLM 逐行判斷表格 data 又貴又唔準。', en: 'Keeping the data in BigQuery removes the compliance objection, the SQL team can do it now, and boosted trees are a strong baseline for tabular data. An anonymised export is still an export, and anonymising transaction data is notoriously hard to do properly. Asking an LLM row by row about tabular data is expensive and inaccurate.' },
      },
    } },
    { t: 'code', lang: 'sql', code: `-- 只可以喺真 BigQuery 行 / Runs in real BigQuery only (not in the local playground)
-- 1) Train a fraud classifier on January–April. Boosted trees suit tabular data.
CREATE OR REPLACE MODEL risk.fraud_bt
OPTIONS (
  model_type           = 'BOOSTED_TREE_CLASSIFIER',
  input_label_cols     = ['is_fraud'],
  auto_class_weights   = TRUE,          -- fraud is ~1% of rows
  data_split_method    = 'NO_SPLIT',    -- we evaluate on later months ourselves
  enable_global_explain = TRUE
) AS
SELECT t.amount_usd, t.method, t.currency,
       m.mcc_category, m.country, m.risk_tier,
       EXTRACT(HOUR FROM t.txn_ts)       AS txn_hour,
       DATE_DIFF(t.txn_date, m.onboarded_date, DAY) AS merchant_age_days,
       t.is_fraud
FROM pay.merchant_txns AS t
JOIN pay.merchants     AS m USING (merchant_id)
WHERE t.txn_date BETWEEN '2026-01-01' AND '2026-04-30';

-- 2) Evaluate on May, which the model has never seen (a time-based split).
SELECT precision, recall, roc_auc
FROM ML.EVALUATE(
  MODEL risk.fraud_bt,
  (SELECT t.amount_usd, t.method, t.currency, m.mcc_category, m.country, m.risk_tier,
          EXTRACT(HOUR FROM t.txn_ts) AS txn_hour,
          DATE_DIFF(t.txn_date, m.onboarded_date, DAY) AS merchant_age_days,
          t.is_fraud
   FROM pay.merchant_txns AS t JOIN pay.merchants AS m USING (merchant_id)
   WHERE t.txn_date BETWEEN '2026-05-01' AND '2026-05-31'),
  STRUCT(0.30 AS threshold));

-- 3) Which features drive the model? (needs enable_global_explain)
SELECT * FROM ML.GLOBAL_EXPLAIN(MODEL risk.fraud_bt);`, caption: { zh: '表同欄名同本地實驗室嘅 `pay.*` 一樣，所以你可以先喺 [SQL 實驗室](/gcp/bigquery/playground/) 行入面嘅 `SELECT` 部分睇吓 training data，再去真 BigQuery 行成段。`risk` dataset 要自己建立。', en: 'Table and column names match the local `pay.*` dataset, so you can run the inner `SELECT` in the [SQL playground](/gcp/bigquery/playground/) to inspect the training data, then run the whole thing in real BigQuery. You create the `risk` dataset yourself.' } },
    { t: 'code', lang: 'sql', code: `-- 只可以喺真 BigQuery 行 / Runs in real BigQuery only
-- Forecast daily payment volume per method for treasury (liquidity planning).

-- Option A: classic BigQuery ML. Train an ARIMA_PLUS model, then forecast.
CREATE OR REPLACE MODEL treasury.volume_fc
OPTIONS (
  model_type                = 'ARIMA_PLUS',
  time_series_timestamp_col = 'txn_date',
  time_series_data_col      = 'volume_usd',
  time_series_id_col        = 'method'
) AS
SELECT txn_date, method, SUM(amount_usd) AS volume_usd
FROM pay.merchant_txns
WHERE status <> 'declined'
GROUP BY txn_date, method;

SELECT method, forecast_timestamp, forecast_value,
       prediction_interval_lower_bound, prediction_interval_upper_bound
FROM ML.FORECAST(MODEL treasury.volume_fc, STRUCT(30 AS horizon, 0.9 AS confidence_level));

-- Option B: no training. AI.FORECAST uses Google's TimesFM foundation model.
SELECT *
FROM AI.FORECAST(
  (SELECT txn_date, method, SUM(amount_usd) AS volume_usd
   FROM pay.merchant_txns
   WHERE status <> 'declined'
   GROUP BY txn_date, method),
  data_col      => 'volume_usd',
  timestamp_col => 'txn_date',
  id_cols       => ['method'],
  horizon       => 30);`, caption: { zh: 'A 同 B 係兩個世代：A 為你嘅 data training 一個統計 model （可解釋、有季節性分解）；B 用預 training 嘅基礎 model 直接推論（快、零 training）。[!fact] `AI.FORECAST` 預設用 TimesFM 2.5；TimesFM 3.0 同多變量預測仲係 Preview。', en: 'A and B are two generations: A trains a statistical model on your data (explainable, with seasonal decomposition); B runs inference on a pretrained foundation model (fast, no training). [!fact] `AI.FORECAST` defaults to TimesFM 2.5; TimesFM 3.0 and multivariate forecasting are still Preview.' } },
    { t: 'matrix', m: {
      title: { zh: '`AI.*` function 家族：每個 function 喺 SQL 邊個位出現', en: 'The `AI.*` function family: where each one appears in a query' },
      cols: [{ zh: 'Function', en: 'Function' }, { zh: '做乜', en: 'What it does' }, { zh: '典型用法（支付／銀行）', en: 'Typical use (payments / banking)' }],
      rows: [
        { head: '`AI.GENERATE`', cells: [{ zh: '通用：叫 Gemini，回傳 STRUCT（`result`、`full_response`、`status`）；可以用 `output_schema` 要 structured 輸出', en: 'General purpose: calls Gemini and returns a STRUCT (`result`, `full_response`, `status`); `output_schema` requests structured output' }, { zh: '將 merchant 投訴摘要成一句；由自由文字抽出金額同日期', en: 'Summarise a merchant complaint in one sentence; extract amount and date from free text' }] },
        { head: '`AI.GENERATE_TABLE` / `AI.GENERATE_TEXT`', cells: [{ zh: '表 function，經 remote model 叫 model （`AI.GENERATE_TEXT` 支援 Claude、Mistral、Llama）', en: 'Table functions that call a model through a remote model (`AI.GENERATE_TEXT` supports Claude, Mistral, Llama)' }, { zh: '大批量文件抽取成表；要用指定 model 時', en: 'Bulk extraction of documents into a table; when a specific model is required' }] },
        { head: '`AI.IF`', cells: [{ zh: '回傳 BOOL，放喺 `WHERE` 或 `JOIN`', en: 'Returns BOOL; goes in `WHERE` or `JOIN`' }, { zh: '只留低「威脅要向 regulator 投訴」嘅 ticket', en: 'Keep only tickets that threaten a complaint to the regulator' }] },
        { head: '`AI.CLASSIFY`', cells: [{ zh: '將文字分入你定義嘅類別，放喺 `GROUP BY`', en: 'Assigns text to categories you define; goes in `GROUP BY`' }, { zh: '將 chargeback 原因分類再數宗數', en: 'Categorise chargeback reasons and count them' }] },
        { head: '`AI.SCORE`', cells: [{ zh: '按 prompt 打分，放喺 `ORDER BY`', en: 'Scores rows against a prompt; goes in `ORDER BY`' }, { zh: '按緊急程度排 ticket', en: 'Rank tickets by urgency' }] },
        { head: '`AI.AGG`', cells: [{ zh: '對一組行做 LLM aggregation', en: 'LLM aggregation over a group of rows' }, { zh: '每個 merchant 一段「本月投訴主題」', en: 'One paragraph per merchant on this month\'s complaint themes' }] },
        { head: '`AI.FORECAST`', cells: [{ zh: '時間序列預測（TimesFM），免 training', en: 'Time-series forecasting (TimesFM) with no training' }, { zh: '每日 transaction 量、流動性需求', en: 'Daily volume, liquidity needs' }] },
        { head: '`AI.EMBED` / `AI.GENERATE_EMBEDDING`', cells: [{ zh: '將文字（或圖像）變成 vector', en: 'Turns text (or images) into vectors' }, { zh: '為 ticket、merchant 描述建立 embedding', en: 'Embeddings for tickets and merchant descriptions' }] },
        { head: '`VECTOR_SEARCH` / `AI.SEARCH`', cells: [{ zh: '語義或混合搜尋；可加 `CREATE VECTOR INDEX`', en: 'Semantic or hybrid search; optionally with `CREATE VECTOR INDEX`' }, { zh: '搵「同呢宗相似嘅已解決個案」', en: 'Find resolved cases similar to this one' }] },
      ],
      caption: { zh: '[!fact] `AI.IF`、`AI.SCORE`、`AI.CLASSIFY`、`AI.AGG` 係「managed」function：BigQuery 幫你揀 model。佢哋嘅 optimized mode 用 embedding 加一個細嘅本地 model 處理大部分行，Google 聲稱比逐行叫 LLM 慳 230 倍 token（係 Google 自己嘅數字）。各 function 嘅 GA／Preview 狀態變得快，引用前查 SQL reference。', en: '[!fact] `AI.IF`, `AI.SCORE`, `AI.CLASSIFY` and `AI.AGG` are "managed" functions: BigQuery picks the model. Their optimized mode uses embeddings plus a small local model for most rows; Google claims 230x fewer tokens than row-by-row LLM calls (Google\'s own number). GA / Preview status of each function moves fast, so check the SQL reference before quoting it.' },
    } },
    { t: 'code', lang: 'sql', code: `-- 只可以喺真 BigQuery 行 / Runs in real BigQuery only
-- Yesterday's merchant support tickets: filter, classify and summarise with Gemini.
SELECT
  ticket_id,
  merchant_id,
  AI.CLASSIFY(
    message,
    ['Chargeback dispute', 'Failed payout', 'KYC / onboarding', 'Fee question', 'Other']
  ) AS topic,
  AI.GENERATE(
    CONCAT('Summarise this merchant complaint in one sentence for a risk officer: ', message)
  ).result AS summary
FROM support.merchant_tickets
WHERE created_date = DATE_SUB(CURRENT_DATE(), INTERVAL 1 DAY)
  AND AI.IF(('The merchant threatens to leave or to complain to a regulator', message));

-- Structured extraction: ask for typed columns instead of prose.
SELECT
  ticket_id,
  AI.GENERATE(
    CONCAT('Extract the disputed amount, its currency and the transaction date: ', message),
    output_schema => 'amount FLOAT64, currency STRING, txn_date STRING'
  ) AS extracted
FROM support.merchant_tickets
WHERE created_date = DATE_SUB(CURRENT_DATE(), INTERVAL 1 DAY);`, caption: { zh: '[!illus] `support.merchant_tickets` 係虛構表。留意個次序：先用便宜嘅 `created_date` 條件收窄，先至叫 model；`WHERE` 入面嘅 `AI.IF` 每一行都可能係一次 model 調用。唔寫 `connection_id` 時，function 用你自己嘅 Google 帳戶 identity 去叫 model。[!fact]', en: '[!illus] `support.merchant_tickets` is a fictional table. Note the order: narrow with the cheap `created_date` filter first, then call the model; an `AI.IF` in `WHERE` can be one model call per row. Without a `connection_id` the functions call the model under your own Google account identity. [!fact]' } },
    { t: 'code', lang: 'sql', code: `-- 只可以喺真 BigQuery 行 / Runs in real BigQuery only
-- Vector search: for each new ticket, find the 3 most similar RESOLVED tickets.
-- Both tables carry an 'embedding' ARRAY<FLOAT64> column (generated with
-- AI.GENERATE_EMBEDDING, or kept up to date by autonomous embedding generation).

CREATE VECTOR INDEX IF NOT EXISTS resolved_emb_idx
ON support.resolved_tickets (embedding)
OPTIONS (index_type = 'IVF', distance_type = 'COSINE');

SELECT
  query.ticket_id  AS new_ticket,
  base.ticket_id   AS similar_ticket,
  base.resolution,
  distance
FROM VECTOR_SEARCH(
  TABLE support.resolved_tickets, 'embedding',
  (SELECT ticket_id, embedding
   FROM support.new_tickets
   WHERE created_date = CURRENT_DATE()),
  top_k => 3,
  distance_type => 'COSINE'
);`, caption: { zh: '同你用開嘅 vector store 比：好處係 embedding 同業務 data 喺同一 張 table、同一套 permission，可以直接 `JOIN`。壞處係 latency 以秒計，啱 batch 同分析，唔啱要幾十毫秒回應嘅線上 retrieval。Vector index 用近似搜尋（IVF、ScaNN 類），快咗但 recall 會跌少少；Standard edition 用唔到 index。[!fact]', en: 'Compared with the vector stores you know: the upside is that embeddings sit in the same table and under the same permissions as business data and can be `JOIN`ed directly. The downside is latency in seconds, right for batch and analysis and wrong for online retrieval that must answer in tens of milliseconds. Vector indexes use approximate search (IVF, ScaNN-based), trading a little recall for speed; indexes are unavailable on Standard edition. [!fact]' } },
    { t: 'cards', cols: 3, items: [
      { title: { zh: '對話式分析同 data agent', en: 'Conversational analytics and data agents' }, tag: 'GA 2026-06-23', kind: 'app', body: {
        zh: '用自然語言問 data。**Data agent** = knowledge source（表、view、graph、UDF、Lakehouse 表，最多 100 個；文件建議超過 20 個就拆開）+ 指示 + [[verified-query|verified queries]]（前稱 golden queries）+ 詞彙表。可以發佈去 Data Studio 同 Gemini Enterprise，亦可以經 Conversational Analytics API 叫。Agent 唔可以做寫入或 DML。[!fact]',
        en: 'Ask the data in natural language. A **data agent** = knowledge sources (tables, views, graphs, UDFs, Lakehouse tables, up to 100; the docs suggest splitting beyond 20) + instructions + [[verified-query|verified queries]] (formerly golden queries) + glossary terms. Publishable to Data Studio and Gemini Enterprise, callable through the Conversational Analytics API. An agent cannot write or run DML. [!fact]',
      } },
      { title: { zh: 'Agent 點樣入到 BigQuery', en: 'How agents reach BigQuery' }, tag: 'MCP', kind: 'ai', body: {
        zh: '你自己寫嘅 agent 有三條路：Google managed 嘅 BigQuery remote MCP server（GA）；ADK 嘅 BigQuery toolset（GA）；或者叫已發佈嘅 data agent。[!fact] 設計重點：下一節嘅 row / column permission 係按「行 query 嗰個 identity」執行。Agent 用終端 user 嘅 identity 去查，permission 就自動啱；如果全部人共用一個 service account，BigQuery 只見到嗰個 service account，個 agent 就可能答多咗。[!assume]',
        en: 'An agent you write has three routes: Google\'s managed BigQuery remote MCP server (GA); the ADK BigQuery toolset (GA); or calling a published data agent. [!fact] The design point: the row / column controls in the next section are enforced against whichever identity runs the query. If the agent queries as the end user, permissions are right automatically; if everyone shares one service account, BigQuery sees only that account and the agent may answer too much. [!assume]',
      } },
      { title: 'BigQuery Graph', tag: 'GA 2026-08-31', kind: 'analytics', body: {
        zh: '喺現有表上面定義節點同邊，用圖 query （GQL）問關係問題，例如「呢個 merchant 同已知 fraud 集團隔幾多層」。唔使另外起圖 database。留意：由 2027-04-26 起只限 Enterprise／Enterprise Plus；on-demand 行 GQL 會失敗。[!fact]',
        en: 'Define nodes and edges over existing tables and ask relationship questions in graph query language (GQL), such as "how many hops from this merchant to a known fraud ring". No separate graph database. Note: from 2027-04-26 it is limited to Enterprise / Enterprise Plus, and GQL fails on on-demand. [!fact]',
      } },
    ] },
    { t: 'callout', kind: 'key', title: { zh: '點解「model 去搵 data」有商業價值', en: 'Why "bring the model to the data" matters commercially' }, body: {
      zh: '- **governance**：同一套 IAM、row / column permission 同 audit 日誌，覆蓋 data、model 同 agent。compliance 只需要審一個系統。\n- **唔使匯出**：每一份 replica 都係一個洩漏點、一條要維護嘅 pipeline、一筆 storage 同 egress 費。少一份 replica，項目就快幾個星期過審批。\n- **consumption 留喺 platform**（講俾自己聽，唔係講俾客聽）：training、推論、vector search 全部變成 BigQuery 同 Gemini consumption。Google 嘅 partner funding 同業績計算都跟住 consumption 行，所以呢類 use case 係 Google、partner、客戶三方利益最一致嘅位。[!assume]\n- **老實講嘅限制**：model 清單由 Google 揀；latency 係分析級唔係線上級；對住大表逐行叫 LLM 嘅費用可以失控。客戶已經有成熟 ML platform （例如 Databricks + MLflow）時，硬推 BigQuery ML 未必啱。',
      en: '- **Governance**: one set of IAM, row / column controls and audit logs covers data, models and agents. Compliance reviews one system.\n- **No export**: every copy is a leak point, a pipeline to maintain, and a storage and egress bill. One fewer copy gets a project through approval weeks sooner.\n- **Consumption stays on the platform** (for you, not for the customer): training, inference and vector search all become BigQuery and Gemini consumption. Google\'s partner funding and scorecards follow consumption, which makes these use cases the place where Google\'s, the partner\'s and the customer\'s interests align best. [!assume]\n- **Honest limits**: Google chooses the model menu; latency is analytical, not online; row-by-row LLM calls over a large table can run away on cost. If the customer already has a mature ML platform (Databricks + MLflow, say), pushing BigQuery ML may be the wrong call.',
    } },

    /* ------------------------------------------------------------ 4 */
    { t: 'h', id: 'governance', text: { zh: '4. permission 同 governance：同一 張 table，唔同人見到唔同嘢', en: '4. Access and governance: one table, different views for different people' } },
    { t: 'flow', d: {
      title: { zh: '一條 query 要過幾多關', en: 'The gates one query passes through' },
      cols: [
        { label: { zh: '邊個', en: 'Who' }, nodes: [{ id: 'u', label: { zh: 'User／agent', en: 'User / agent' }, sub: { zh: 'Google identity', en: 'Google identity' }, kind: 'app' }] },
        { label: { zh: '1 可唔可以行 query', en: '1 May run queries' }, nodes: [{ id: 'job', label: 'bigquery.jobUser', sub: { zh: 'project 層', en: 'project level' }, kind: 'gov', note: { zh: '行 query （建立 job）嘅 permission 只可以喺 project 層俾。亦決定咗邊個 project 俾 compute 錢。', en: 'Permission to run queries (create jobs) is granted at project level only. It also decides which project pays for compute.' } }] },
        { label: { zh: '2 可唔可以讀 張 table', en: '2 May read the table' }, nodes: [{ id: 'dv', label: 'bigquery.dataViewer', sub: { zh: 'dataset／表／view', en: 'dataset / table / view' }, kind: 'gov', note: { zh: 'Data 角色可以俾喺 org、folder、project、dataset、表或 view。Authorized view 令 user 只讀到 view，讀唔到底層表。', en: 'Data roles can be granted at org, folder, project, dataset, table or view. An authorized view lets users read the view without reading the underlying table.' } }] },
        { label: { zh: '3 邊啲行', en: '3 Which rows' }, nodes: [{ id: 'rap', label: 'Row access policy', sub: 'FILTER USING', kind: 'gov', note: { zh: '表有 policy 之後，唔喺任何 policy 名單嘅人見到 0 行（唔係報錯）。', en: 'Once a table has a policy, anyone not in any policy\'s grantee list sees 0 rows (not an error).' } }] },
        { label: { zh: '4 邊啲欄、咩樣', en: '4 Which columns, how' }, nodes: [
          { id: 'pt', label: 'Policy tag', sub: { zh: 'column permission', en: 'column security' }, kind: 'gov', note: { zh: '冇 Fine-Grained Reader 角色，`SELECT *` 會報錯並列出唔准讀嘅欄。', en: 'Without the Fine-Grained Reader role, `SELECT *` fails with an error listing the forbidden columns.' } },
          { id: 'mk', label: 'Masking rule', sub: { zh: '動態 masking', en: 'dynamic masking' }, kind: 'gov', note: { zh: 'Masked Reader 見到 masking 後嘅值（hash、最後四位、NULL…），query 唔使改。', en: 'A Masked Reader sees masked values (hash, last four, NULL…) without changing the query.' } },
        ] },
        { label: { zh: '結果同記錄', en: 'Result and record' }, nodes: [
          { id: 'res', label: { zh: '結果', en: 'Result' }, kind: 'analytics' },
          { id: 'log', label: 'Audit logs', sub: 'INFORMATION_SCHEMA.JOBS', kind: 'gov' },
        ] },
      ],
      edges: [{ from: 'u', to: 'job' }, { from: 'job', to: 'dv' }, { from: 'dv', to: 'rap' }, { from: 'rap', to: 'pt' }, { from: 'rap', to: 'mk' }, { from: 'pt', to: 'res', animated: true }, { from: 'mk', to: 'res', animated: true }, { from: 'job', to: 'log', dashed: true }],
      caption: { zh: '全部喺 query 嗰刻由 BigQuery 執行，唔係靠 BI 工具或者 app 自己 filter。靜態 encryption （預設或者 CMEK）喺呢條鏈下面，對 query 透明。', en: 'All of it is enforced by BigQuery at query time, not by a BI tool or an app filtering on its own. Encryption at rest (default or CMEK) sits underneath this chain and is invisible to queries.' },
    } },
    { t: 'concept', c: {
      id: 'bq-fine-grained-access',
      title: { zh: '細 granularity permission：行、欄、masking', en: 'Fine-grained access: rows, columns, masking' },
      en: 'Row-level security, column-level security and dynamic data masking',
      oneLine: { zh: '唔使為每個團隊抄一 張 table：同一 張 table、同一條 SQL，BigQuery 喺 query 嗰刻按「你係邊個」決定你見到邊啲行、邊啲欄、係原值定 masking 值。', en: 'No copy of the table per team: with one table and one SQL statement, BigQuery decides at query time, from who you are, which rows and columns you see and whether values are clear or masked.' },
      plain: {
        zh: '三個機制疊埋用：\n\n- **Row access policy**：一條附喺表上面嘅 filter 條件，連住一個名單。名單入面嘅人行任何 query，BigQuery 都自動加上呢個 filter。\n- **Column-level security**：將欄貼上 **policy tag**（由一個分類法 taxonomy 管理，例如 PII › Card number）。只有喺個 tag 有 Fine-Grained Reader 角色嘅人先讀到。\n- **Dynamic data masking**：喺 policy tag 上面加 masking 規則。有 Masked Reader 角色嘅人唔會被拒絕，而係見到 masking 後嘅值。',
        en: 'Three mechanisms used together:\n\n- **Row access policy**: a filter attached to the table, bound to a grantee list. Whatever query a grantee runs, BigQuery adds the filter automatically.\n- **Column-level security**: tag a column with a **policy tag** (managed in a taxonomy, such as PII › Card number). Only principals with the Fine-Grained Reader role on that tag can read it.\n- **Dynamic data masking**: attach a masking rule to the policy tag. A principal with the Masked Reader role is not refused; they see the masked value.',
      },
      analogy: {
        zh: '同一份病歷，醫生、護士、收費處、研究員攞到手嘅版本唔同：收費處睇唔到診斷，研究員見到嘅名係代號。醫院唔會為每個部門印一本唔同嘅病歷，而係由 file 室按你張職員證決定俾咩你睇。\n\n比喻唔啱嘅地方：file 室職員可以酌情；BigQuery 冇酌情，規則寫錯咗就係錯，而且「見到 0 行」同「張 table 真係冇 data」喺 user 眼中係一樣，好易引起誤會。',
        en: 'One medical record, and the doctor, nurse, billing office and researcher each receive a different version: billing cannot see the diagnosis, the researcher sees a code instead of a name. The hospital does not print a different record per department; the records room decides from your staff badge what to hand over.\n\nWhere the analogy breaks: a records clerk can use discretion; BigQuery has none, a wrong rule is simply wrong, and "0 rows" looks identical to "the table is empty", which easily causes confusion.',
      },
      bridge: {
        zh: '你喺 Supabase／Postgres 用過 Row Level Security：`CREATE POLICY … USING (tenant_id = auth.uid())`。BigQuery 嘅 row access policy 係同一個諗法，分別係：冇 `auth.uid()`，用 `SESSION_USER()` 同 Google group；只管讀唔管寫；而且會影響效能優化（見 L300）。',
        en: 'You have used Row Level Security in Supabase / Postgres: `CREATE POLICY … USING (tenant_id = auth.uid())`. A BigQuery row access policy is the same idea, with differences: there is no `auth.uid()`, you use `SESSION_USER()` and Google groups; it governs reads, not writes; and it affects performance optimisations (see L300).',
      },
      widget: 'bigquery/access-sim',
      example: {
        zh: '[!illus] 一間喺香港、新加坡、印尼都有牌照嘅支付公司，三地監管都要求「本地客戶 data 只限有需要嘅人睇」。一張 `card_txns` 表 + 三條 row access policy（每個市場一條）+ `card_number` 上面一個 policy tag 同「最後四位」masking 規則，就滿足到，唔使維護三份 data。',
        en: '[!illus] A payment company licensed in Hong Kong, Singapore and Indonesia, where each regulator requires local customer data to be visible only on a need-to-know basis. One `card_txns` table + three row access policies (one per market) + a policy tag on `card_number` with a "last four" masking rule satisfies that, with no three copies to maintain.',
      },
      why: {
        zh: '受監管行業嘅 data platform 項目，卡住嘅通常唔係技術而係「compliance 點樣簽名」。你識將監管要求逐條對應去具體控制（邊條 policy、邊個 tag、邊份 log），個項目先行得郁。呢個亦係 data agent 可唔可以上生產嘅前提：agent 用邊個 identity query，BigQuery 就按邊個 identity filter；permission 同 identity 設計做得啱，agent 先唔會答多咗。',
        en: 'In regulated industries a data-platform project usually stalls not on technology but on how compliance signs off. Mapping each regulatory requirement to a concrete control (which policy, which tag, which log) is what gets the project moving. It is also the precondition for putting a data agent into production: BigQuery filters for whichever identity the agent queries as, so only correct permissions and identity design stop it from answering too much.',
      },
      relates: [
        { label: { zh: 'Authorized view', en: 'Authorized views' }, note: { zh: '較舊亦較粗嘅做法：喺另一個 dataset 開一個 view，只揀部分欄同行，再 authorization 個 view 讀源 dataset。user 只有 view 嘅 permission。', en: 'The older, coarser approach: a view in a separate dataset selecting some columns and rows, authorized to read the source dataset. Users hold permission on the view only.' } },
        { label: 'Knowledge Catalog', note: { zh: '前稱 Dataplex Universal Catalog。Policy tag 嘅分類法、lineage、data quality 喺嗰度管；BigQuery 負責執行。', en: 'Formerly Dataplex Universal Catalog. Taxonomies for policy tags, lineage and data quality are managed there; BigQuery enforces.' }, href: '/gcp/products/security/' },
        { label: 'Sensitive Data Protection', note: { zh: '前稱 Cloud DLP。自動 scan 邊啲欄有 PII，幫你決定邊啲欄要貼 tag。', en: 'Formerly Cloud DLP. Scans for columns holding PII and helps decide which columns need a tag.' } },
        { label: 'VPC Service Controls', note: { zh: 'IAM 管「邊個」；VPC-SC 管「由邊度」：就算憑證被偷，喺 perimeter 外面都攞唔走 data。', en: 'IAM governs who; VPC-SC governs from where: even with stolen credentials, data cannot be taken out from outside the perimeter.' }, href: '/gcp/foundations/governance/' },
      ],
      misconceptions: [
        { wrong: { zh: '喺 dashboard 入面隱藏咗嗰欄，就等於保護咗。', en: 'Hiding the column in the dashboard protects it.' }, right: { zh: 'BI 工具層嘅隱藏唔係 permission。user 只要有表嘅讀權，開 BigQuery console 寫一條 SQL 就見到。保護要做喺 BigQuery 層。', en: 'Hiding at the BI layer is not access control. A user with read permission on the table sees everything by writing one SQL statement in the console. Protection belongs in BigQuery.' } },
        { wrong: { zh: '加咗 row access policy 之後，原本有權嘅人照舊見到全部。', en: 'After adding a row access policy, people who had access still see everything.' }, right: { zh: '唔係。表一有 policy，唔喺任何名單嘅人就見到 0 行。原本要見全部嘅人（同 service account）要加入一條 `FILTER USING (TRUE)` 嘅 policy。[!fact]', en: 'No. Once a table has a policy, anyone on no grantee list sees 0 rows. People (and service accounts) who need everything must be added to a policy with `FILTER USING (TRUE)`. [!fact]' } },
        { wrong: { zh: 'SHA-256 masking 等於匿名化。', en: 'SHA-256 masking is anonymisation.' }, right: { zh: 'SHA-256 係確定性嘅：同一個輸入永遠得同一個 hash，所以可以 join，但亦可以用已知候選值暴力撞返出嚟（電話號碼、identity 證號碼呢類值域細嘅特別易）。文件自己都講明。[!fact]', en: 'SHA-256 is deterministic: the same input always gives the same hash, which keeps joins working but also allows brute-forcing against known candidates (small value spaces such as phone or ID numbers are especially exposed). The docs say so themselves. [!fact]' } },
      ],
      levels: {
        l100: { zh: '一 張 table，唔同人按 identity 見到唔同嘅行同欄，敏感值可以自動 masking，全部有記錄。', en: 'One table; people see different rows and columns by identity, sensitive values are masked automatically, and everything is logged.' },
        l200: { zh: '典型 analyst = dataset 上面 `dataViewer` + project 上面 `jobUser`。再疊：row access policy（`GRANT TO` 名單 + `FILTER USING` 條件）、policy tag（Fine-Grained Reader 見原值）、masking rule（Masked Reader 見 masking 值；規則有 SHA-256、隨機 hash、最後／最頭四位、email、日期只留年份、預設值、NULL、自訂 function）。Row / column permission 同 masking 喺 Standard edition 用唔到。[!fact]', en: 'A typical analyst = `dataViewer` on the dataset + `jobUser` on a project. Layered on top: row access policies (`GRANT TO` list + `FILTER USING` predicate), policy tags (Fine-Grained Reader sees clear values), masking rules (Masked Reader sees masked values; rules include SHA-256, random hash, last / first four, email, date-year, default value, NULL, custom routine). Row / column security and masking are unavailable on Standard edition. [!fact]' },
        l300: { zh: '副作用要識：(1) 有 row access policy 嘅表：query 結果唔 cache；BI Engine 同 materialized view 加速受限；row-level security 唔參與 partition／clustering pruning，可能令 bytes scanned 同 bill 增加；唔可以用 wildcard 表 query；console 嘅表預覽用唔到。(2) 一個欄只可以有一個 policy tag；taxonomy 最深五層；taxonomy 同表要同一個 region。(3) 有 masking 嘅 query 唔會被 BI Engine 加速；撤銷 Fine-Grained Reader 之後，cache 可能短暫仲俾到未 masking 結果。(4) Iceberg managed table 支援 row / column permission 但唔支援 authorized view。設計時要將「compliance 要求」同「dashboard 效能」一齊諗。[!fact]', en: 'Know the side effects: (1) on tables with row access policies, results are not cached; BI Engine and materialized-view acceleration are limited; row-level security does not take part in partition / cluster pruning and can raise bytes scanned and the bill; wildcard queries are not allowed; console table preview is unavailable. (2) A column takes one policy tag only; taxonomies go five levels deep at most; taxonomy and table must share a region. (3) Masked queries are not accelerated by BI Engine; after revoking Fine-Grained Reader the cache may briefly return unmasked results. (4) Iceberg managed tables support row / column security but not authorized views. Design compliance requirements and dashboard performance together. [!fact]' },
      },
      money: {
        google: { zh: '細 granularity permission 係 Enterprise／Enterprise Plus edition（同 on-demand）先有，係客戶由 Standard 升級嘅主要理由之一。', en: 'Fine-grained security exists only on Enterprise / Enterprise Plus editions (and on-demand), one of the main reasons customers upgrade from Standard.' },
        partner: { zh: '將監管條文對應去控制、設計 taxonomy 同 group 結構、寫 audit report，係受監管客戶一定要買嘅服務，亦係本地 partner 比全球 SI 更有優勢嘅位（熟本地監管）。[!conv]', en: 'Mapping regulations to controls, designing taxonomies and group structures, and building audit reports are services a regulated customer must buy, and a place where a local partner beats a global SI (knowledge of local regulators). [!conv]' },
      },
      say: 'We do not copy the table per team. Row access policies decide which rows a group sees, policy tags decide which columns, and masking rules decide whether they see the real value or the last four digits. It is all enforced by BigQuery at query time, so a dashboard, a notebook and an AI agent all get the same answer for the same person.',
      check: {
        q: { zh: '你為 `card_txns` 加咗一條只批香港團隊嘅 row access policy。第二朝，每晚行嘅對數 job（用 service account）輸出 0 行，冇報錯。最可能嘅原因？', en: 'You added a row access policy on `card_txns` granting only the Hong Kong team. Next morning the nightly reconciliation job (running as a service account) outputs 0 rows with no error. What is the most likely cause?' },
        options: [
          { zh: 'Service account 冇 `jobUser` 角色', en: 'The service account lacks the `jobUser` role' },
          { zh: '表而家有 policy，而 service account 唔喺任何 policy 嘅名單，所以見到 0 行', en: 'The table now has a policy and the service account is on no grantee list, so it sees 0 rows' },
          { zh: 'Policy tag 擋住咗 `card_number`', en: 'A policy tag blocked `card_number`' },
          { zh: 'Query cache 返回咗舊結果', en: 'The query cache returned an old result' },
        ],
        answer: 1,
        explain: { zh: 'Row-level security 係靜靜哋 filter：唔喺名單 = 0 行，唔係報錯。冇 `jobUser` 會直接報 permission 錯；policy tag 擋欄亦係報錯。解法係為 service account 加一條 `FILTER USING (TRUE)` 嘅 policy。呢類「冇報錯嘅錯」正正係 go-live 前要用每個 identity 測試一次嘅原因。', en: 'Row-level security filters silently: not on a list means 0 rows, not an error. A missing `jobUser` gives a permission error, and a policy tag blocking a column is also an error. The fix is a `FILTER USING (TRUE)` policy for the service account. This kind of error-free failure is exactly why you test as each identity before go-live.' },
      },
    } },
    { t: 'code', lang: 'sql', code: `-- 只可以喺真 BigQuery 行 / Runs in real BigQuery only
-- (A) IAM: who may read which dataset or table. Grant to GROUPS, not individuals.
GRANT \`roles/bigquery.dataViewer\`
ON SCHEMA pay_curated
TO 'group:analysts-hk@lotuspay.example';

GRANT \`roles/bigquery.dataViewer\`
ON TABLE pay_secure.card_txns
TO 'group:fraud-investigators@lotuspay.example';

-- (B) Row-level security: each market team sees its own rows.
CREATE ROW ACCESS POLICY hk_only
ON pay_secure.card_txns
GRANT TO ('group:analysts-hk@lotuspay.example')
FILTER USING (country = 'HK');

CREATE ROW ACCESS POLICY sg_only
ON pay_secure.card_txns
GRANT TO ('group:analysts-sg@lotuspay.example')
FILTER USING (country = 'SG');

-- Without this, investigators and the nightly job would now see ZERO rows.
CREATE ROW ACCESS POLICY see_all
ON pay_secure.card_txns
GRANT TO ('group:fraud-investigators@lotuspay.example',
          'serviceAccount:recon-job@lotuspay-prod.iam.gserviceaccount.com')
FILTER USING (TRUE);

-- (C) Authorized view: a narrow window onto the table, in a SEPARATE dataset.
CREATE VIEW pay_shared.merchant_daily AS
SELECT txn_date, merchant_id, COUNT(*) AS txns, SUM(amount_usd) AS volume_usd
FROM pay_secure.card_txns
GROUP BY txn_date, merchant_id;
-- then authorize it on the source dataset: Console > pay_secure > Sharing > Authorize views

-- (D) Customer-managed encryption key as the dataset default.
ALTER SCHEMA pay_secure
SET OPTIONS (
  default_kms_key_name =
    'projects/lotuspay-sec/locations/asia-east2/keyRings/bq/cryptoKeys/pay-secure'
);`, caption: { zh: '[!illus] 所有名都係虛構。`jobUser`（行 query 嘅 permission）只可以喺 project 層俾，用 `gcloud projects add-iam-policy-binding` 或者 console。Row access policy 嘅 `GRANT TO … FILTER USING …` 語法根據官方文件 [!fact]。', en: '[!illus] All names are fictional. `jobUser` (permission to run queries) is granted only at project level, with `gcloud projects add-iam-policy-binding` or the console. The `GRANT TO … FILTER USING …` syntax of row access policies follows the official docs [!fact].' } },
    { t: 'code', lang: 'bash', code: `# 只可以喺真 Google Cloud 行 / Runs in real Google Cloud only
# Column-level security: attach a policy tag to a column through the table schema.
# 1) In the console (Knowledge Catalog > Policy tags) create a taxonomy, e.g. PII > Card number,
#    enforce access control on it, and add a masking rule (data policy): "Last four characters"
#    for the Masked Reader group.

# 2) Export the schema, add the tag to the column, write it back.
bq show --schema --format=prettyjson pay_secure.card_txns > schema.json

#    In schema.json, the card_number field becomes:
#    { "name": "card_number", "type": "STRING",
#      "policyTags": { "names": [
#        "projects/lotuspay-sec/locations/asia-east2/taxonomies/1234567890/policyTags/9876543210" ] } }

bq update pay_secure.card_txns schema.json

# 3) Who actually read the table in the last 7 days? (run in the BigQuery console)
#    SELECT user_email, creation_time, total_bytes_billed, query
#    FROM \`region-asia-east2\`.INFORMATION_SCHEMA.JOBS
#    WHERE creation_time > TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 7 DAY)
#      AND EXISTS (SELECT 1 FROM UNNEST(referenced_tables) AS rt
#                  WHERE rt.dataset_id = 'pay_secure' AND rt.table_id = 'card_txns')
#    ORDER BY creation_time DESC;`, caption: { zh: '[!illus] ID 同名係虛構。亦可以喺 console 嘅 schema 編輯畫面直接揀 policy tag。Taxonomy 嘅 project 要屬於一個 organization，而且同 張 table 喺同一個 region。[!fact]', en: '[!illus] IDs and names are fictional. You can also pick the policy tag in the console\'s schema editor. The taxonomy\'s project must belong to an organization and share the table\'s region. [!fact]' } },
    { t: 'matrix', m: {
      title: { zh: '邊個控制答邊條監管問題', en: 'Which control answers which regulatory question' },
      cols: [{ zh: '監管／audit 會問', en: 'The regulator or auditor asks' }, { zh: '用邊個控制', en: 'Control' }, { zh: '留意', en: 'Watch out' }],
      rows: [
        { head: { zh: '邊個可以接觸呢批 data？', en: 'Who can access this data at all?' }, cells: [{ zh: 'IAM 角色，俾 group，喺 dataset 層為主', en: 'IAM roles, granted to groups, mainly at dataset level' }, { zh: 'project 層嘅 `dataViewer` 會令人見晒 project 入面所有 dataset，係最常見嘅過度 authorization', en: '`dataViewer` at project level exposes every dataset in the project: the most common over-grant' }] },
        { head: { zh: '外部團隊只可以見 aggregation 數字？', en: 'Can another team see only aggregates?' }, cells: [{ zh: 'Authorized view（或 authorized dataset）', en: 'Authorized view (or authorized dataset)' }, { zh: '源同 view 嘅 dataset 要同 region；一個 dataset 最多 2,500 個 authorization 資源 [!fact]', en: 'Source and view datasets must share a region; at most 2,500 authorized resources per dataset [!fact]' }] },
        { head: { zh: '各市場只可以見自己市場嘅客戶？', en: 'Does each market see only its own customers?' }, cells: ['Row access policy', { zh: '影響 cache、BI Engine 同 pruning；記住 `TRUE` policy', en: 'Affects caching, BI Engine and pruning; remember the `TRUE` policy' }] },
        { head: { zh: '卡號、identity 證號碼點保護？', en: 'How are card and ID numbers protected?' }, cells: [{ zh: 'Policy tag + masking rule', en: 'Policy tag + masking rule' }, { zh: 'Hash 唔等於匿名；一欄一個 tag', en: 'Hashing is not anonymisation; one tag per column' }] },
        { head: { zh: '邊個幾時查過乜？', en: 'Who queried what, and when?' }, cells: [{ zh: 'Cloud Audit Logs；`INFORMATION_SCHEMA.JOBS`', en: 'Cloud Audit Logs; `INFORMATION_SCHEMA.JOBS`' }, { zh: '日誌保留期同匯出去邊度，要一早定', en: 'Decide log retention and export destination early' }] },
        { head: { zh: 'Encryption 鎖匙由邊個控制？', en: 'Who controls the encryption keys?' }, cells: [{ zh: '預設：Google 管理嘅鎖匙。CMEK：客戶喺 Cloud KMS 管（位置、輪換、銷毀）', en: 'Default: Google-managed keys. CMEK: the customer manages keys in Cloud KMS (location, rotation, destruction)' }, { zh: 'CMEK 喺 Standard edition 用唔到；停用鎖匙 = data real-time 讀唔到，要有流程 [!fact]', en: 'CMEK is unavailable on Standard edition; disabling the key makes data unreadable at once, so have a process [!fact]' }] },
        { head: { zh: '憑證被偷，data 會唔會被搬走？', en: 'If credentials are stolen, can the data be taken?' }, cells: ['VPC Service Controls', { zh: '同 IAM 互補；設定錯會擋住合法 pipeline，先用 dry-run mode', en: 'Complements IAM; a misconfiguration blocks legitimate pipelines, so start in dry-run mode' }] },
      ],
    } },
    { t: 'say', audience: { zh: '對住 CISO 或者 compliance 主管', en: 'To a CISO or head of compliance' }, en: 'Access is enforced in the warehouse, not in the dashboard. The same person gets the same rows and the same masked columns whether they use Looker, a notebook or an AI agent, and every query is in the audit log with their identity. That is what lets us put an agent on this data without a second security model, provided the agent queries as the user and not as a shared service account.', zh: 'Permission 係喺數倉層執行，唔係喺 dashboard。同一個人無論用 Looker、notebook 定 AI agent，見到嘅行同 masking 欄都一樣，每條 query 都連住佢嘅 identity 入 audit 日誌。所以我哋可以將 agent 放上呢批 data，而唔使起第二套 security model，前提係 agent 用 user 本人嘅 identity query，唔係共用一個 service account。' },
    { t: 'say', audience: { zh: '客戶話「我哋 data 喺 AWS，唔會搬」', en: 'When the customer says "our data is in AWS and it is not moving"' }, en: 'That is fine. With the borderless Lakehouse we federate your existing catalog, so BigQuery and Gemini can work on those tables where they are. I would start with one use case that needs data from both clouds, measure the cross-cloud cost honestly, and only then decide what, if anything, is worth moving.', zh: '冇問題。用 borderless Lakehouse，我哋 federate 你現有嘅 catalog，BigQuery 同 Gemini 可以原地用嗰啲表。我會由一個需要兩朵雲 data 嘅 use case 開始，老實量度 cross-cloud 成本，之後先決定有冇嘢值得搬。' },

    { t: 'quiz', id: 'quiz:bigquery/lakehouse-ai', questions: [
      { q: { zh: '面試官問：「BigQuery Borderless Lakehouse 係咪一個產品？」最準確嘅答法係？', en: 'An interviewer asks: "Is BigQuery Borderless Lakehouse a product?" What is the most accurate answer?' },
        options: [
          { zh: '係，係 BigQuery 嘅一個新 edition', en: 'Yes, it is a new BigQuery edition' },
          { zh: '產品叫 Lakehouse（前稱 BigLake）；borderless Lakehouse 係 architecture 名，以 BigQuery 做主 engine，靠 catalog federation、cross-cloud network 同 cache 查其他雲嘅 data', en: 'The product is Lakehouse (formerly BigLake); borderless Lakehouse is the architecture name, with BigQuery as the primary engine, using catalog federation, cross-cloud networking and caching to query data on other clouds' },
          { zh: '係 BigQuery Omni 嘅新名', en: 'It is the new name for BigQuery Omni' },
          { zh: '係 Knowledge Catalog 嘅一部分', en: 'It is part of Knowledge Catalog' },
        ], answer: 1,
        explain: { zh: '「borderless Lakehouse」係 Google 官方字眼但係方案名唔係 SKU。Omni 係另一個機制（compute 喺 AWS / Azure 入面行），仍然獨立存在。', en: '"Borderless Lakehouse" is official Google wording but a solution name, not a SKU. Omni is a different mechanism (compute inside AWS / Azure) and still exists separately.' } },
      { q: { zh: '客戶：「我哋想 data 用 open format 留喺自己 bucket，但團隊只識 SQL，冇 Spark。」你建議？', en: 'Customer: "We want our data in an open format in our own bucket, but the team knows only SQL and has no Spark." What do you recommend?' },
        options: [
          { zh: 'Iceberg managed table：BigQuery 負責寫同優化，Parquet 同 Iceberg metadata 喺客戶 bucket', en: 'Iceberg managed tables: BigQuery writes and optimises, Parquet and Iceberg metadata sit in the customer\'s bucket' },
          { zh: 'runtime catalog 入面嘅 Iceberg 表，另外請 Spark 工程師', en: 'Iceberg tables in the runtime catalog, and hire Spark engineers' },
          { zh: 'CSV external table', en: 'External tables over CSV' },
          { zh: 'Native table，然後每晚匯出 Parquet', en: 'Native tables with a nightly Parquet export' },
        ], answer: 0,
        explain: { zh: '寫入者係 BigQuery（SQL 團隊），又要 open format：正係 Iceberg managed table 嘅定位。要講清楚佢冇 materialized view、authorized view 同 clone。每晚匯出係多一份 replica 同一條 pipeline。', en: 'The writer is BigQuery (a SQL team) and the format must be open: exactly what Iceberg managed tables are for. Be clear that they lack materialized views, authorized views and clones. A nightly export is one more copy and one more pipeline.' } },
      { q: { zh: '客戶想用 `AI.GENERATE` 為 4 億行歷史 transaction 備註逐行做摘要。你第一個反應應該係？', en: 'A customer wants `AI.GENERATE` to summarise the memo field of 400 million historical transactions, row by row. What should your first reaction be?' },
        options: [
          { zh: '好，BigQuery 可以平行處理，直接行', en: 'Fine, BigQuery parallelises it; just run it' },
          { zh: '先估 token 成本（`AI.COUNT_TOKENS`）同問清楚業務目的；多數情況先用便宜條件收窄，或者改用 `AI.CLASSIFY`／`AI.IF` 嘅 optimized mode', en: 'Estimate token cost first (`AI.COUNT_TOKENS`) and ask what the business purpose is; usually narrow with cheap filters first, or use the optimized mode of `AI.CLASSIFY` / `AI.IF`' },
          { zh: '唔得，BigQuery 叫唔到 Gemini', en: 'Impossible, BigQuery cannot call Gemini' },
          { zh: '先將 data 匯出去 Cloud Storage 再處理', en: 'Export the data to Cloud Storage first' },
        ], answer: 1,
        explain: { zh: '費用 = BigQuery compute + 每行嘅 model token。4 億次 LLM 調用係一筆大數，而且大部分行可能根本唔使睇。先收窄、先估價；分類或 filter 類需求用 managed function 嘅 optimized mode 平好多。', en: 'Cost = BigQuery compute + model tokens per row. Four hundred million LLM calls is a large bill, and most rows probably need no look at all. Narrow and estimate first; for classification or filtering needs, the managed functions\' optimized mode is far cheaper.' } },
      { q: { zh: '邊個情況最唔適合用 `ML.PREDICT` 直接解決？', en: 'Which situation is least suited to solving directly with `ML.PREDICT`?' },
        options: [
          { zh: '每晚為所有 merchant 計一次風險分數', en: 'Scoring every merchant\'s risk once a night' },
          { zh: '每月預測下個月流失嘅客戶名單', en: 'A monthly list of customers likely to churn next month' },
          { zh: '刷卡嗰一刻，喺 100 毫秒內決定批唔批', en: 'Deciding within 100 milliseconds at the moment a card is swiped' },
          { zh: '為市場推廣將客戶 clustering', en: 'Segmenting customers for marketing' },
        ], answer: 2,
        explain: { zh: 'BigQuery 係analytics engine，query latency 以秒計。線上 authorization 要低 latency serving。BigQuery 喺呢個 architecture 入面負責 training、batch feature 同監察。', en: 'BigQuery is an analytical engine with query latency in seconds. Online authorisation needs low-latency serving. In that architecture BigQuery does training, batch features and monitoring.' } },
      { q: { zh: '一間銀行想俾外判催收公司見到逾期戶口嘅金額同聯絡方法，但唔可以見到其他客戶，亦唔可以見到 identity 證號碼。最乾淨嘅設計係？', en: 'A bank wants an outsourced collections agency to see amounts and contact details for overdue accounts, but no other customers and no national ID numbers. What is the cleanest design?' },
        options: [
          { zh: '每晚匯出一份 CSV 俾對方', en: 'Export a CSV to them every night' },
          { zh: '俾對方 project 層嘅 `dataViewer`，叫佢哋唔好睇其他嘢', en: 'Grant them `dataViewer` at project level and ask them not to look at anything else' },
          { zh: '喺另一個 dataset 開 authorized view，只揀逾期戶口同需要嘅欄；或者 row access policy + policy tag', en: 'An authorized view in a separate dataset selecting only overdue accounts and the needed columns; or a row access policy + policy tags' },
          { zh: '喺 dashboard 隱藏 identity 證嗰欄', en: 'Hide the ID column in the dashboard' },
        ], answer: 2,
        explain: { zh: '對外部單位，authorized view 最易解釋同 audit：對方只有 view 嘅 permission，底層表完全接觸唔到。CSV 係失控嘅 replica；project 層 authorization 係過度 authorization；dashboard 隱藏唔係 permission。', en: 'For an outside party an authorized view is the easiest to explain and audit: they hold permission on the view only and never touch the underlying table. A CSV is an uncontrolled copy; a project-level grant is an over-grant; hiding in a dashboard is not access control.' } },
      { q: { zh: '客戶用緊 BigQuery Standard edition，想加 row-level security、CMEK 同 BigQuery ML。你要話俾佢知？', en: 'A customer on BigQuery Standard edition wants row-level security, CMEK and BigQuery ML. What must you tell them?' },
        options: [
          { zh: '全部都得，直接開', en: 'All available; just switch them on' },
          { zh: '三樣喺 Standard 都用唔到，要 Enterprise 或以上（或者 on-demand）；即係 slot unit price 由 $0.04 變 $0.06 / slot-hour', en: 'None of the three is available on Standard; they need Enterprise or above (or on-demand), which moves the slot price from $0.04 to $0.06 per slot-hour' },
          { zh: '只有 BigQuery ML 要升級', en: 'Only BigQuery ML needs an upgrade' },
          { zh: '要買 Enterprise Plus 先有', en: 'They need Enterprise Plus' },
        ], answer: 1,
        explain: { zh: '[!fact] 根據 editions 功能表：BigQuery ML、row / column permission、masking、CMEK、VPC-SC 全部唔喺 Standard。Enterprise 已經有齊；Enterprise Plus 係為 Assured Workloads 同 managed disaster recovery。早啲講，唔好等到設計做完先發現預算唔夠。', en: '[!fact] Per the editions feature table, BigQuery ML, row / column security, masking, CMEK and VPC-SC are all absent from Standard. Enterprise has them; Enterprise Plus is for Assured Workloads and managed disaster recovery. Say so early rather than discovering the budget gap after the design is done.' } },
      { q: { zh: '同事話：「我哋用咗 Iceberg，所以冇 vendor lock-in。」最好嘅回應？', en: 'A colleague says: "We use Iceberg, so we have no vendor lock-in." What is the best response?' },
        options: [
          { zh: '啱，data format 開放就乜都搬得', en: 'Correct, an open data format means everything is portable' },
          { zh: 'Data 層嘅 lock-in 細咗，但 catalog、permission、SQL 方言、pipeline 同技能仍然綁住；要分開評估每一層', en: 'Lock-in at the data layer is smaller, but the catalog, permissions, SQL dialect, pipelines and skills still bind; assess each layer separately' },
          { zh: '錯，Iceberg 係 Google 專有 format', en: 'Wrong, Iceberg is a Google-proprietary format' },
          { zh: '錯，Iceberg 表唔可以由其他 engine 讀', en: 'Wrong, other engines cannot read Iceberg tables' },
        ], answer: 1,
        explain: { zh: 'Open format 解決「bytes 搬唔走」。但 migration 成本大部分喺 bytes 以外：存儲過程、permission model、orchestration、人。老實講呢點，客戶會更信你。', en: 'An open format solves "the bytes cannot leave". Most migration cost sits outside the bytes: stored procedures, the permission model, orchestration, people. Saying so honestly earns more trust.' } },
    ] },
    { t: 'sources', items: Object.values(S) },
  ],
};
