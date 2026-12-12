import type { Chapter, Source } from '../../types';

const D = '2026-12-12';
const S = {
  cache: { label: 'BigQuery docs: using cached query results', url: 'https://docs.cloud.google.com/bigquery/docs/cached-results', date: D },
  bi: { label: 'BigQuery docs: introduction to BI Engine', url: 'https://docs.cloud.google.com/bigquery/docs/bi-engine-intro', date: D },
  mv: { label: 'BigQuery docs: introduction to materialized views', url: 'https://docs.cloud.google.com/bigquery/docs/materialized-views-intro', date: D },
  costs: { label: 'BigQuery docs: cost best practices', url: 'https://docs.cloud.google.com/bigquery/docs/best-practices-costs', date: D },
  pricing: { label: 'BigQuery pricing', url: 'https://cloud.google.com/bigquery/pricing', date: D },
  looker: { label: 'Looker pricing (editions, user types, conversational analytics tokens)', url: 'https://cloud.google.com/looker/pricing', date: D },
  lookerCa: { label: 'Looker docs: Conversational Analytics overview', url: 'https://docs.cloud.google.com/looker/docs/conversational-analytics-overview', date: D },
  studio: { label: 'Blog: Looker Studio is Data Studio (rename, positioning)', url: 'https://cloud.google.com/blog/products/data-analytics/looker-studio-is-data-studio', date: D },
  conv: { label: 'BigQuery docs: conversational analytics and data agents', url: 'https://docs.cloud.google.com/bigquery/docs/conversational-analytics', date: D },
  rls: { label: 'BigQuery docs: row-level security (interaction with caching and BI Engine)', url: 'https://docs.cloud.google.com/bigquery/docs/row-level-security-intro', date: D },
  agentic: { label: 'Blog: new BigQuery capabilities for the agentic era (Graph and Looker integration)', url: 'https://cloud.google.com/blog/products/data-analytics/unveiling-new-bigquery-capabilities-for-the-agentic-era', date: D },
  myer: { label: 'Customer story: Myer (BigQuery data agents)', url: 'https://cloud.google.com/customers/myer', date: D },
} satisfies Record<string, Source>;

export const chapter: Chapter = {
  id: 'bigquery/dashboard',
  title: { zh: '由原始 data 到 Dashboard', en: 'From raw data to a dashboard' },
  summary: {
    zh: 'Dashboard 上面每一個數字都係一條 SQL 對住原始行計出嚟嘅。呢章用本地嘅 `pay.*` data，等你親手行一次「原始行 → SQL aggregation → metric 定義 → 圖表 → 洞察 → 決定」，再睇清楚 BI 工具實際對 BigQuery 做咗啲乜，同點解「收入」呢個字要有一個統一定義。',
    en: 'Every number on a dashboard is one SQL statement computed over raw rows. Using the local `pay.*` data, this chapter walks you through raw rows → SQL aggregate → metric definition → chart → insight → decision, then shows what a BI tool actually does to BigQuery and why the word "revenue" needs one shared definition.',
  },
  minutes: 20,
  outcomes: [
    { zh: '由 dashboard 上面任何一格追返去背後嘅 SQL 同原始行', en: 'Trace any dashboard tile back to its SQL and its raw rows' },
    { zh: '解釋點解兩個團隊嘅「收入」會唔同，同 semantic layer 點解決', en: 'Explain why two teams\' "revenue" differs and how a semantic layer fixes it' },
    { zh: '估到一個 dashboard 會對 BigQuery 造成幾多 query，同用咩方法減', en: 'Estimate the query load a dashboard puts on BigQuery and how to reduce it' },
    { zh: '講到點解對話式分析一樣要 semantic layer', en: 'Explain why conversational analytics needs the same semantic layer' },
  ],
  blocks: [
    { t: 'p', body: {
      zh: '你見過無數 dashboard，亦應該試過開會時兩個部門攞住兩個唔同嘅「收入」數字嘈。呢章想你帶走一個習慣：**見到任何一個數字，都問「邊條 SQL、邊個定義、邊啲行」。** 識問呢三樣，你就可以同 CDO 傾 dashboard 而唔使識用任何一個 BI 工具。',
      en: 'You have seen countless dashboards, and probably a meeting where two departments argued over two different "revenue" numbers. The habit to take from this chapter: **for any number, ask which SQL, which definition, which rows.** With those three questions you can discuss dashboards with a CDO without knowing how to drive any BI tool.',
    } },
    { t: 'flow', d: {
      title: { zh: '一個數字嘅一生', en: 'The life of one number' },
      cols: [
        { label: { zh: '1 原始行', en: '1 Raw rows' }, nodes: [{ id: 'raw', label: 'pay.merchant_txns', sub: { zh: '一宗 transaction 一行', en: 'one row per txn' }, kind: 'store', note: { zh: 'Fact table：每宗 transaction 嘗試一行，有金額、狀態、手續費、係咪 fraud。真實規模係幾十億行。', en: 'The fact table: one row per transaction attempt, with amount, status, fee and fraud flag. At real scale, billions of rows.' } }] },
        { label: { zh: '2 SQL aggregation', en: '2 SQL aggregate' }, nodes: [{ id: 'agg', label: 'GROUP BY', sub: 'SUM · COUNT', kind: 'transform', note: { zh: '將幾百萬行壓成幾行。Dashboard 上面嘅每一格都係一條咁嘅 query。', en: 'Collapses millions of rows into a handful. Every tile on a dashboard is one such query.' } }] },
        { label: { zh: '3 metric 定義', en: '3 Metric definition' }, nodes: [{ id: 'def', label: { zh: 'Semantic layer', en: 'Semantic layer' }, sub: { zh: '「TPV」即係乜', en: 'what "TPV" means' }, kind: 'gov', note: { zh: '「支付額包唔包 refund？」呢類決定寫低一次，所有圖表、報告同 agent 共用。冇呢層，每個 analyst 自己決定。', en: 'Decisions such as "does payment volume include refunds?" are written down once and shared by every chart, report and agent. Without this layer each analyst decides alone.' } }] },
        { label: { zh: '4 圖表', en: '4 Chart' }, nodes: [{ id: 'viz', label: { zh: 'BI 工具', en: 'BI tool' }, sub: 'Looker · Data Studio', kind: 'analytics' }] },
        { label: { zh: '5 洞察', en: '5 Insight' }, nodes: [{ id: 'ins', label: { zh: '「同…比」', en: '"Compared with…"' }, sub: { zh: '比較先有意思', en: 'comparison gives meaning' }, kind: 'app', note: { zh: '一個數字本身唔係洞察。同上個月比、同另一組比、同目標比，先至係。', en: 'A number alone is not an insight. Against last month, against another group, against a target: that is one.' } }] },
        { label: { zh: '6 決定', en: '6 Decision' }, nodes: [{ id: 'dec', label: { zh: '有人改咗做法', en: 'Someone acts' }, sub: { zh: '否則白做', en: 'or it was wasted' }, kind: 'app' }] },
      ],
      edges: [{ from: 'raw', to: 'agg', animated: true }, { from: 'agg', to: 'def' }, { from: 'def', to: 'viz', animated: true }, { from: 'viz', to: 'ins' }, { from: 'ins', to: 'dec' }],
      caption: { zh: '技術團隊嘅錢多數花喺 1–4；業務價值全部喺 5–6。一個冇人因為佢而改變做法嘅 dashboard，只係一張靚嘅 bill。', en: 'Technical teams spend most of the money on 1–4; all the business value is in 5–6. A dashboard that changes nobody\'s behaviour is just a handsome bill.' },
    } },

    { t: 'h', id: 'explorer', text: { zh: '1. 親手試：一個每格都睇得到 SQL 嘅 dashboard', en: '1. Hands on: a dashboard where every tile shows its SQL' } },
    { t: 'widget', id: 'bigquery/dash-explorer', caption: {
      zh: '呢個 dashboard 行喺你瀏覽器入面嘅本地 engine，唔係 BigQuery；data 係 8,000 行虛構 transaction。但每格背後嘅 SQL 係 BigQuery 相容嘅寫法，抄去真 BigQuery 一樣行得（只要有同名嘅表）。',
      en: 'This dashboard runs on a local engine in your browser, not BigQuery, over 8,000 fictional transactions. The SQL behind each tile is written in a BigQuery-compatible style and would run unchanged in real BigQuery (given tables of the same names).',
    } },
    { t: 'steps', items: [
      { title: { zh: '追一個數字', en: 'Trace one number' }, body: { zh: '喺「fraud 率」嗰格撳「睇 5 行原始 data」，再撳「睇背後 SQL」。對住睇：`is_fraud` 同 `amount_usd` 兩欄點樣變成一個 bps 數字？留意分母係「未被 decline 嘅金額」，唔係全部 transaction。', en: 'On the fraud-rate tile, open "Peek at 5 raw rows" and then "SQL behind this tile". Compare them: how do the `is_fraud` and `amount_usd` columns become one bps figure? Note that the denominator is non-declined amount, not all transactions.' } },
      { title: { zh: '改 filter，睇邊啲嘢變', en: 'Change a filter and watch what changes' }, body: { zh: '將國家揀做 `VN`、支付方式揀 `stablecoin`。每格嘅 SQL 只係多咗兩個 `AND` 條件，但 8 條 query 全部要重行。睇埋個 query 計數器。', en: 'Set country to `VN` and method to `stablecoin`. Each tile\'s SQL gains only two `AND` conditions, yet all 8 queries re-run. Watch the query counter.' } },
      { title: { zh: '留意小樣本', en: 'Notice the small sample' }, body: { zh: 'filter 收到好窄嗰陣，fraud 率可能變成 0 或者跳到好高。唔係業務變咗，係分母太細。真 dashboard 上面嘅「某細分市場突然惡化」好多時就係呢個原因。', en: 'With a very narrow filter the fraud rate may drop to 0 or jump very high. The business did not change; the denominator is tiny. "A small segment suddenly got worse" on a real dashboard is often exactly this.' } },
      { title: { zh: '由洞察去決定', en: 'From insight to decision' }, body: { zh: '睇「各風險級別嘅 fraud 率」。全部 data 之下 high 級 merchant fraud 率大約係 low 級嘅七至八倍，但只佔 TPV 大約 15% [!illus]。你會點做？呢條先係 dashboard 存在嘅原因。', en: 'Look at fraud rate by risk tier. Over all the data, high-tier merchants run roughly seven to eight times the fraud rate of low-tier ones on only about 15% of TPV [!illus]. What would you do? That question is why the dashboard exists.' } },
    ] },

    { t: 'h', id: 'semantic', text: { zh: '2. metric 定義：點解「收入」會有兩個答案', en: '2. Metric definitions: why "revenue" has two answers' } },
    { t: 'code', lang: 'sql', code: `-- 可以喺本地 SQL 實驗室行 / Runs in the local SQL playground
-- Two reasonable people, one question: "What was fee revenue in Q2?"
SELECT
  SUM(fee_usd)                                              AS fee_revenue_finance,
  SUM(CASE WHEN status = 'approved' THEN fee_usd ELSE 0 END) AS fee_revenue_sales
FROM pay.merchant_txns
WHERE txn_date BETWEEN DATE '2026-04-01' AND DATE '2026-06-30';

-- finance: 13,346.24   sales: 12,869.00   (the gap is fees on refunded transactions)`, caption: { zh: '[!illus] 喺本地 data，財務嘅數字高 3.7%，因為佢計埋已退款 transaction 收過嘅手續費，sales 就唔計。兩個都講得通，兩條 SQL 都冇 bug。問題唔係邊個啱，而係公司有冇決定過。去 [SQL 實驗室](/gcp/bigquery/playground/) 自己行一次。', en: '[!illus] On the local data, finance\'s number is 3.7% higher because it includes fees collected on transactions later refunded and sales\' does not. Both are defensible and neither SQL has a bug. The problem is not who is right but whether the company ever decided. Run it yourself in the [SQL playground](/gcp/bigquery/playground/).' } },
    { t: 'concept', c: {
      id: 'bq-semantic-layer',
      title: { zh: 'Semantic layer（semantic layer）', en: 'Semantic layer' },
      en: 'Semantic layer (governed metric definitions)',
      oneLine: { zh: 'Semantic layer 係一份有版本管理嘅「字典」：寫明每個業務 metric 點樣由表同欄計出嚟，等所有圖表、報告同 AI agent 用同一個定義。', en: 'A semantic layer is a version-controlled dictionary that states how each business metric is computed from tables and columns, so every chart, report and AI agent uses the same definition.' },
      plain: {
        zh: '冇 semantic layer：每個 analyst 喺自己嘅 query 入面寫 `SUM(fee_usd)`，有人加 `WHERE status = \'approved\'`，有人唔加。一百張 report，就有一百個「收入」嘅實作。\n\n有 semantic layer：「fee revenue」定義一次（邊 張 table、邊個欄、邊啲 filter、點樣 join）。user 喺 BI 工具揀「fee revenue by country」，工具按定義**生成** SQL。user 唔寫 SQL，所以冇機會寫出第二個定義。\n\nGoogle 嘅 [[semantic-layer|semantic layer]] 係 Looker 嘅 [[lookml|LookML]]。',
        en: 'Without a semantic layer, each analyst writes `SUM(fee_usd)` in their own query; some add `WHERE status = \'approved\'` and some do not. A hundred reports means a hundred implementations of "revenue".\n\nWith one, "fee revenue" is defined once (which table, which column, which filters, how to join). A user picks "fee revenue by country" in the BI tool and the tool **generates** the SQL from the definition. Users write no SQL, so they cannot write a second definition.\n\nGoogle\'s [[semantic-layer|semantic layer]] is Looker\'s [[lookml|LookML]].',
      },
      analogy: {
        zh: '好似會計準則。冇準則嘅話，每間公司自己決定「收入」幾時入帳，財報就冇得比。Semantic layer 就係公司內部嘅會計準則，而且係機器會執行嘅版本。\n\n比喻唔啱嘅地方：會計準則由外面機構定；semantic layer 要你自己公司嘅人坐低傾掂每個定義，呢個係最難嘅部分，工具幫唔到。',
        en: 'It is like accounting standards. Without them every company would decide when "revenue" is recognised and financial statements could not be compared. A semantic layer is the company\'s internal accounting standard, in a form a machine enforces.\n\nWhere the analogy breaks: accounting standards come from an outside body; a semantic layer requires your own people to sit down and agree each definition, which is the hard part and nothing a tool does for you.',
      },
      bridge: {
        zh: '你寫 app 時唔會俾每個前端頁面自己寫 SQL 計訂單總額；你會寫一個 `getOrderTotal()` 或者一個 API endpoint，全部頁面叫佢。Semantic layer 就係分析世界嘅呢一層共用業務邏輯。對 LLM 嚟講，佢亦係 tool schema：agent 揀「邊個 metric、邊個維度」，而唔係自由發揮寫 SQL。',
        en: 'In an app you would not let each frontend page write its own SQL for an order total; you write one `getOrderTotal()` or one API endpoint and every page calls it. A semantic layer is that shared business-logic layer for analytics. For an LLM it is also the tool schema: the agent picks a metric and a dimension rather than free-writing SQL.',
      },
      flow: {
        cols: [
          { label: { zh: 'User 揀', en: 'User picks' }, nodes: [{ id: 'pick', label: { zh: 'Metric + 維度', en: 'Metric + dimension' }, sub: 'fee revenue × country', kind: 'app' }] },
          { label: 'Semantic layer', nodes: [{ id: 'lk', label: 'LookML model', sub: { zh: '定義、join、permission', en: 'definitions, joins, access' }, kind: 'gov', note: { zh: '以文字檔存喺 Git：有 review、有版本、可以回滾。改一個定義，所有用到佢嘅 dashboard 一齊變。', en: 'Stored as text in Git: reviewed, versioned, reversible. Change a definition once and every dashboard that uses it changes together.' } }] },
          { label: { zh: '生成', en: 'Generates' }, nodes: [{ id: 'sql', label: 'SQL', sub: { zh: '每次 real-time 生成', en: 'generated each time' }, kind: 'transform' }] },
          { label: { zh: '執行', en: 'Runs on' }, nodes: [{ id: 'bq', label: 'BigQuery', kind: 'analytics' }] },
        ],
        edges: [{ from: 'pick', to: 'lk' }, { from: 'lk', to: 'sql' }, { from: 'sql', to: 'bq', animated: true }, { from: 'bq', to: 'pick', dashed: true, label: { zh: '結果', en: 'result' } }],
      },
      example: {
        zh: '[!illus] Lotus Pay 嘅 CFO 同 sales 主管喺董事會報咗兩個唔同嘅 Q2 手續費收入（差 3.7%）。之後公司將「fee revenue = 所有已收手續費，包括其後退款嘅 transaction；另設 net fee revenue」寫入 LookML。之後所有 dashboard 同 data agent 都用呢兩個名，冇人再可以靜靜哋用第三個定義。',
        en: '[!illus] Lotus Pay\'s CFO and head of sales reported two different Q2 fee-revenue figures to the board (3.7% apart). The company then wrote into LookML: "fee revenue = all fees collected, including on transactions later refunded; net fee revenue is a separate metric". Every dashboard and data agent now uses those two names, and nobody can quietly use a third definition.',
      },
      why: {
        zh: '對 Google：Looker 嘅賣點唔係圖表靚，而係 LookML。對你（partner 管理）：semantic layer 項目係典型嘅「技術少、傾得多」服務，要 partner 入到業務部門先做到，亦係之後 data agent 項目嘅前置工程。',
        en: 'For Google, Looker\'s selling point is not prettier charts but LookML. For you in partner management, a semantic-layer project is a classic low-code, high-conversation service that requires the partner to get into the business units, and it is the groundwork for any later data-agent project.',
      },
      relates: [
        { label: 'Looker', note: { zh: '以 LookML 為核心嘅企業 BI。platform 價係「call sales」，1–3 年 contract；user 分 Developer / Standard / Viewer。[!fact]', en: 'Enterprise BI built around LookML. The platform price is "call sales" on 1–3 year terms; user types are Developer / Standard / Viewer. [!fact]' }, href: '/gcp/products/analytics/' },
        { label: { zh: 'Data Studio（前稱 Looker Studio）', en: 'Data Studio (formerly Looker Studio)' }, note: { zh: '免費自助 dashboard，冇 LookML 呢種受 governance 嘅 semantic layer。Google 自己嘅講法：Data Studio 做個人探索，Looker 做受 governance 嘅 metric。[!fact]', en: 'Free self-service dashboards without a governed semantic layer such as LookML. Google\'s own line: Data Studio for personal exploration, Looker for governed metrics. [!fact]' } },
        { label: 'Knowledge Catalog', note: { zh: '業務詞彙表（business glossary）住喺呢度；BigQuery data agent 可以直接匯入佢嘅詞彙。', en: 'The business glossary lives here; BigQuery data agents can import its terms directly.' }, href: '/gcp/products/security/' },
        { label: 'BigQuery Graph ↔ Looker', note: { zh: 'Preview：將 graph 以 Looker view 形式暴露，等同一個 metric 喺 dashboard 同 agent 都一樣。', en: 'Preview: graphs exposed as Looker views so one metric is identical in dashboards and agents.' } },
      ],
      misconceptions: [
        { wrong: { zh: 'Semantic layer 係 BI 工具嘅一個功能，買咗就有。', en: 'A semantic layer is a BI-tool feature you get by buying the tool.' }, right: { zh: '工具只係容器。內容（每個 metric 點定義、邊個部門話事）要人傾出嚟。大部分 semantic layer 項目失敗係因為冇人有權決定「收入」點計，唔係因為工具。', en: 'The tool is only the container. The content (how each metric is defined, which department decides) has to be negotiated by people. Most semantic-layer projects fail because nobody has the authority to settle how "revenue" is computed, not because of the tool.' } },
        { wrong: { zh: '有咗 data warehouse 入面嘅乾淨表，就唔使 semantic layer。', en: 'With clean tables in the warehouse you do not need a semantic layer.' }, right: { zh: '乾淨表解決「data 啱唔啱」；semantic layer 解決「計法一唔一致」。上面個例子 張 table 完全乾淨，兩個數字照樣唔同。', en: 'Clean tables solve "is the data right"; a semantic layer solves "is the calculation consistent". In the example above the table is perfectly clean and the two numbers still differ.' } },
        { wrong: { zh: 'LLM 夠叻，可以自己由 schema 估到 metric 定義。', en: 'An LLM is smart enough to infer metric definitions from the schema.' }, right: { zh: 'Schema 冇寫「收入包唔包退款」。LLM 會揀一個睇落合理嘅寫法，而且每次可能唔同。metric 定義係公司嘅決定，唔係可以 inference 出嚟嘅事實。', en: 'The schema does not say whether revenue includes refunds. An LLM will choose something plausible, and possibly something different each time. A metric definition is a company decision, not a fact that can be inferred.' } },
      ],
      levels: {
        l100: { zh: '將「收入」「活躍客戶」呢啲字嘅計法寫低一次，全公司嘅 report 同 AI 都跟同一個。', en: 'Write down once how "revenue" or "active customer" is calculated, and every report and AI in the company follows it.' },
        l200: { zh: 'LookML 定義 view（對應表）、dimension（欄）、measure（aggregation）、explore（點樣 join）。user 揀 column，Looker 生成 SQL 交俾 BigQuery 行。好處：一致、可 audit、permission 可以寫入 model。代價：要有人維護 model；新問題如果 model 未覆蓋，user 要等。', en: 'LookML defines views (tables), dimensions (columns), measures (aggregations) and explores (how to join). Users pick fields and Looker generates SQL for BigQuery to run. Benefits: consistency, auditability, permissions written into the model. Costs: someone must maintain the model, and a new question the model does not cover means users wait.' },
        l300: { zh: '難位：(1) fan-out：一對多 join 之後再 SUM 會重複計數；Looker 有 symmetric aggregates 處理，但生成嘅 SQL 會貴好多。(2) 每個 explore 生成嘅 SQL 未必用到 partition filter，要喺 model 入面強制（例如 always_filter）或者用 aggregate awareness 指去預先 aggregation 表。(3) 競爭：dbt Semantic Layer、Power BI 嘅 semantic model、Snowflake semantic views、Databricks metric views 都搶緊呢一層；客戶已經有其中一個時，唔好叫佢再起一個。[!conv]', en: 'Hard parts: (1) fan-out: summing after a one-to-many join double counts; Looker handles it with symmetric aggregates, but the generated SQL is far more expensive. (2) SQL generated from an explore does not necessarily include a partition filter; enforce it in the model (always_filter, for example) or point at pre-aggregated tables with aggregate awareness. (3) Competition: the dbt Semantic Layer, Power BI semantic models, Snowflake semantic views and Databricks metric views all want this layer; if the customer already has one, do not ask them to build another. [!conv]' },
      },
      money: {
        google: { zh: 'Looker platform 同 user authorization；更大嘅係佢生成嘅每一條 SQL 都係 BigQuery consumption。Looker 嘅對話式分析超出包含額度之後按 data token 收費（$3 / 1M input、$20 / 1M output，由 2027-02-01 起計超額）。[!fact]', en: 'Looker platform and user licences; larger still, every SQL statement it generates is BigQuery consumption. Looker\'s conversational analytics is billed in data tokens above the included allowance ($3 per 1M input, $20 per 1M output, overage billing from 2027-02-01). [!fact]' },
        partner: { zh: 'Metric workshop、LookML 建模、由 Tableau／Power BI migration report、之後嘅 data agent 設定。呢類工作黏性高：邊個起 semantic layer，邊個就最了解客戶業務。[!conv]', en: 'Metric workshops, LookML modelling, migrating reports from Tableau / Power BI, then data-agent setup. The work is sticky: whoever builds the semantic layer understands the customer\'s business best. [!conv]' },
      },
      say: 'A semantic layer is where the company decides, once, what "revenue" means, and the BI tool generates SQL from that definition. It matters even more with AI: an agent that writes its own SQL will invent a definition, while an agent that queries through the semantic layer gives the same number as the board report.',
      check: {
        q: { zh: 'CEO 投訴：「財務同 sales 嘅收入數字永遠唔同。」data team 話兩邊嘅 SQL 都冇錯。你會建議先做邊樣？', en: 'The CEO complains that finance and sales never report the same revenue. The data team says neither SQL is wrong. What do you suggest first?' },
        options: [
          { zh: '買一個更快嘅 data warehouse', en: 'Buy a faster data warehouse' },
          { zh: '搵有決定權嘅人定義「收入」，寫入 semantic layer，兩邊 report 都改用佢', en: 'Get someone with authority to define "revenue", put it in a semantic layer, and move both reports onto it' },
          { zh: '叫 LLM 判斷邊個數啱', en: 'Ask an LLM which number is right' },
          { zh: '將兩個數字取平均', en: 'Average the two numbers' },
        ],
        answer: 1,
        explain: { zh: '兩條 SQL 都冇 bug，即係問題喺定義唔喺技術。要有人決定（可能係兩個 metric，各有名），再用 semantic layer 令呢個決定被機器執行。', en: 'Neither SQL has a bug, so the problem is the definition, not the technology. Someone must decide (possibly two metrics, each with its own name) and a semantic layer then has a machine enforce the decision.' },
      },
    } },
    { t: 'code', lang: 'text', code: `# LookML (illustrative): the "payment volume" definition, written once.
view: merchant_txns {
  sql_table_name: \`pay.merchant_txns\` ;;

  dimension: method { type: string  sql: \${TABLE}.method ;; }
  dimension_group: txn { type: time  timeframes: [date, month]  sql: \${TABLE}.txn_date ;; }

  measure: payment_volume {
    description: "Sum of amount for transactions that were not declined."
    type: sum
    sql: \${TABLE}.amount_usd ;;
    filters: [status: "-declined"]
    value_format_name: usd_0
  }
}`, caption: { zh: '[!illus] 用嚟畀你睇 semantic layer 個樣，唔使識寫。重點：filter 條件（唔計 declined）同描述都寫喺定義入面。user 喺 Looker 揀「payment volume by method」，Looker 就生成同上面 dashboard 嗰格一樣意思嘅 SQL。', en: '[!illus] Shown so you know what a semantic layer looks like; you do not need to write it. The point: the filter (exclude declined) and the description live inside the definition. A user picks "payment volume by method" in Looker and Looker generates SQL meaning the same as that tile on the dashboard above.' } },

    { t: 'h', id: 'load', text: { zh: '3. BI 工具實際對 BigQuery 做咗啲乜', en: '3. What a BI tool actually does to BigQuery' } },
    { t: 'concept', c: {
      id: 'bq-dashboard-load',
      title: { zh: 'Dashboard 嘅 query 負載', en: 'Dashboard query load' },
      en: 'Dashboard query load',
      oneLine: { zh: 'BI 工具自己冇 data：每一格係一條 SQL，每個睇嘅人、每次改 filter、每次重新整理，都係再向 BigQuery 發一批 query。', en: 'A BI tool holds no data: each tile is one SQL statement, and every viewer, every filter change and every refresh sends BigQuery another batch of queries.' },
      plain: {
        zh: '上面個 dashboard 有 8 格，所以每次載入發 8 條 query。放大去真實情況：一個 12 格嘅 dashboard，500 人每朝開一次，每人改 3 次 filter，就係 12 × 500 × 4 = 24,000 條 query，每朝。[!illus]\n\n呢啲 query 點收費，視乎你用邊種 pricing：on-demand 按每條 query scan 嘅 bytes；reservation 就係食你買咗嘅 slot，同其他工作搶。所以 dashboard 設計（幾多格、掃幾大 張 table、有冇 cache）直接係成本設計。',
        en: 'The dashboard above has 8 tiles, so each load issues 8 queries. Scale it up: a 12-tile dashboard, opened by 500 people each morning, each changing a filter 3 times, is 12 × 500 × 4 = 24,000 queries, every morning. [!illus]\n\nHow they are billed depends on your pricing model: on-demand charges the bytes each query scans; a reservation consumes the slots you bought, competing with other work. Dashboard design (how many tiles, how big a table they scan, whether anything is cached) is therefore cost design.',
      },
      analogy: {
        zh: '好似餐廳嘅點餐 app：個 app 好靚，但每撳一下都係向廚房落一張單。廚房（BigQuery）先係成本所在。App 設計得差（每碟餸分開落單、每次都由頭煮），廚房就爆。\n\n比喻唔啱嘅地方：BigQuery 個廚房可以 real-time 加爐（autoscaling slot），所以通常唔會「爆」，而係靜靜哋變貴。',
        en: 'It is like a restaurant\'s ordering app: the app looks great, but every tap sends a ticket to the kitchen. The kitchen (BigQuery) is where the cost is. A badly designed app (each dish a separate ticket, everything cooked from scratch) swamps the kitchen.\n\nWhere the analogy breaks: BigQuery\'s kitchen can add stoves instantly (autoscaling slots), so it usually does not fall over; it quietly gets expensive.',
      },
      bridge: {
        zh: '同你起 LLM app 時計 token 成本一樣：成本 = 每次 request 嘅量 × request 次數 × user 數，而 cache 係最大嘅槓桿。Dashboard 嘅「prompt caching」就係下面 張 table 嗰四個機制。',
        en: 'It is the same sum as token cost in an LLM app: cost = size per request × requests × users, and caching is the biggest lever. A dashboard\'s equivalent of prompt caching is the four mechanisms in the table below.',
      },
      flow: {
        cols: [
          { label: { zh: 'User', en: 'Viewers' }, nodes: [{ id: 'v', label: { zh: '500 個 user', en: '500 viewers' }, sub: { zh: '開 dashboard、改 filter', en: 'open, filter, refresh' }, kind: 'app' }] },
          { label: { zh: 'BI 工具', en: 'BI tool' }, nodes: [{ id: 'bi', label: 'Looker / Data Studio', sub: { zh: '每格生成一條 SQL', en: 'one SQL per tile' }, kind: 'analytics' }] },
          { label: { zh: '可唔可以唔使重計？', en: 'Can we avoid recomputing?' }, nodes: [
            { id: 'c1', label: { zh: '結果 cache', en: 'Result cache' }, sub: { zh: '同一條 SQL', en: 'identical SQL' }, kind: 'transform' },
            { id: 'c2', label: 'BI Engine', sub: { zh: 'Memory 加速', en: 'in-memory' }, kind: 'transform' },
            { id: 'c3', label: 'Materialized view', sub: { zh: '預先 aggregation', en: 'pre-aggregated' }, kind: 'transform' },
          ] },
          { label: { zh: '最後先掃', en: 'Last resort' }, nodes: [{ id: 'base', label: { zh: '掃 fact table', en: 'Scan fact table' }, sub: { zh: '最貴', en: 'most expensive' }, kind: 'store' }] },
        ],
        edges: [{ from: 'v', to: 'bi' }, { from: 'bi', to: 'c1', animated: true }, { from: 'bi', to: 'c2', animated: true }, { from: 'bi', to: 'c3', animated: true }, { from: 'c1', to: 'base', dashed: true, label: { zh: '唔中', en: 'miss' } }, { from: 'c2', to: 'base', dashed: true }, { from: 'c3', to: 'base', dashed: true }],
      },
      example: {
        zh: '[!illus] 一間支付公司嘅營運 dashboard 直接掃 120 億行嘅 transaction 表，每朝 on-demand bill 幾千美元。Partner 做咗三樣嘢：加一張按日、merchant aggregation 嘅 materialized view；每格都加日期 filter（先食到 partition）；將 40 格拆做一頁 8 格嘅概覽加幾頁下鑽。bill 跌咗九成以上，dashboard 仲快咗。',
        en: '[!illus] A payment company\'s operations dashboard scanned the 12-billion-row transaction table directly and cost thousands of dollars on-demand each morning. The partner did three things: added a materialized view aggregated by day and merchant; put a date filter on every tile (so partitions prune); and split 40 tiles into an 8-tile overview plus drill-down pages. The bill fell by more than nine-tenths and the dashboard got faster.',
      },
      why: {
        zh: '「BigQuery 好貴」呢句投訴，十次有幾次其實係「我哋個 dashboard 設計得差」。你要識分辨，因為前者會令客戶走去 competitor，後者係一個 partner 兩星期就做完嘅優化項目。',
        en: 'A good share of "BigQuery is expensive" complaints are really "our dashboard is badly designed". You need to tell them apart, because the first sends the customer to a competitor and the second is a two-week partner optimisation project.',
      },
      relates: [
        { label: { zh: 'Partition 同 clustering', en: 'Partitioning and clustering' }, note: { zh: '每格嘅 SQL 有冇 partition filter，決定掃全表定掃一日。', en: 'Whether each tile\'s SQL carries a partition filter decides between scanning the whole table and scanning one day.' }, href: '/gcp/bigquery/performance-cost/' },
        { label: { zh: 'Slot 同 reservation', en: 'Slots and reservations' }, note: { zh: '將 BI query 放入自己嘅 reservation，唔好同 ETL 搶 slot。', en: 'Give BI queries their own reservation so they do not compete with ETL for slots.' }, href: '/gcp/bigquery/performance-cost/' },
        { label: { zh: 'Row-level security', en: 'Row-level security' }, note: { zh: '有 row access policy 嘅表：結果唔 cache，BI Engine 同 materialized view 加速受限。compliance 同 dashboard 效能要一齊設計。[!fact]', en: 'On a table with row access policies, results are not cached and BI Engine and materialized-view acceleration are limited. Design compliance and dashboard performance together. [!fact]' }, href: '/gcp/bigquery/lakehouse-ai/' },
      ],
      misconceptions: [
        { wrong: { zh: 'BI 工具將 data 抄咗入去，所以睇 dashboard 唔使錢。', en: 'The BI tool copied the data in, so viewing a dashboard costs nothing.' }, right: { zh: 'Looker 同 Data Studio 對 BigQuery 預設係 real-time query。有啲工具（例如 Tableau extract、Power BI import）會抄一份，嗰陣成本同新鮮度嘅 trade-off 就唔同。', en: 'Looker and Data Studio query BigQuery live by default. Some tools (Tableau extracts, Power BI import mode) do copy the data, which changes the cost and freshness trade-off.' } },
        { wrong: { zh: '500 個人睇同一個 dashboard，cache 會令佢只計一次。', en: 'When 500 people view the same dashboard, the cache means it is computed once.' }, right: { zh: 'BigQuery 嘅結果 cache 係「每個 user、每個 project」各自一份，大約保留 24 小時。500 個人各自用自己 identity 查，就係 500 次。用一個共用 identity （service account／report 擁有者憑證）先可以共用 cache，但嗰陣 row-level security 就唔再按睇嘅人 filter。[!fact] 後半句係 trade-off [!conv]。', en: 'BigQuery\'s result cache is kept per user and per project for about 24 hours. Five hundred people querying as themselves is 500 computations. A shared identity (a service account or the report owner\'s credentials) shares the cache, but then row-level security no longer filters by viewer. [!fact] The second half is the trade-off [!conv].' } },
        { wrong: { zh: '加 `LIMIT` 或者少顯示幾行會平啲。', en: 'Adding `LIMIT` or showing fewer rows makes it cheaper.' }, right: { zh: 'On-demand 按 scan bytes 收費，`LIMIT` 喺非 clustering 表唔會減少 bytes scanned。要減就減欄（唔好 `SELECT *`）同用 partition filter。[!fact]', en: 'On-demand bills bytes scanned, and `LIMIT` does not reduce the scan on a non-clustered table. Cut columns (no `SELECT *`) and use partition filters instead. [!fact]' } },
      ],
      levels: {
        l100: { zh: 'Dashboard 每一格、每個人、每次撳，都係一條要俾錢嘅 query；設計得好可以平十倍。', en: 'Every tile, every viewer and every click is a query someone pays for; good design can make it ten times cheaper.' },
        l200: { zh: 'Query 數 ≈ 格數 ×（user 數 × 每人載入同改 filter 次數）。四個減負機制：[[result-cache|結果 cache]]（免費，但要 SQL 一字不差）、BI Engine（memory 加速，買 reservation）、materialized view（預先 aggregation，自動 incremental 更新）、預先 aggregation 表（自己用 pipeline 砌）。', en: 'Queries ≈ tiles × (viewers × loads and filter changes per viewer). Four relief mechanisms: the [[result-cache|result cache]] (free, but the SQL must match exactly), BI Engine (in-memory acceleration, bought as a reservation), materialized views (pre-aggregated and incrementally refreshed), and pre-aggregated tables (built by your own pipeline).' },
        l300: { zh: '(1) 結果 cache 唔中嘅情況：SQL 文字有任何改變（連空格）、用咗 `CURRENT_DATE()`／`CURRENT_TIMESTAMP()`／`SESSION_USER()`、底層表變咗或者啱啱有 streaming 寫入、表有 row-level security。所以「過去 7 日」呢類相對日期 filter 會令 cache 失效。(2) BI Engine：只 cache 用到嘅欄同 partition；最啱一張大 fact table 加最多四張細 dimension table；唔加速 external table、有 row-level security 嘅表、JavaScript UDF、wildcard 表；結果超過 1 GiB 唔加速；加速唔到會自動退返普通 slot，唔會報錯。(3) Materialized view：smart tuning 會自動將查基表嘅 SQL 改寫去用 MV（只限 incremental MV）；`max_staleness` 30 分鐘至 3 日；每張基表每個 project 最多 100 個；Standard edition 唔可以建立或更新。[!fact]', en: '(1) The result cache misses when the SQL text changes at all (even whitespace), when the query uses `CURRENT_DATE()` / `CURRENT_TIMESTAMP()` / `SESSION_USER()`, when the underlying table changed or just received streaming data, or when the table has row-level security. So a relative date filter such as "last 7 days" defeats the cache. (2) BI Engine caches only the columns and partitions used; it suits one large fact table with up to four small dimension tables; it does not accelerate external tables, tables with row-level security, JavaScript UDFs or wildcard tables; results over 1 GiB are not accelerated; anything it cannot accelerate falls back to ordinary slots without an error. (3) Materialized views: smart tuning rewrites base-table queries to use the MV (incremental MVs only); `max_staleness` from 30 minutes to 3 days; at most 100 per base table per project; Standard edition cannot create or refresh them. [!fact]' },
      },
      money: {
        google: { zh: 'BI 係 BigQuery 最穩定、最可預測嘅 consumption 來源之一（日日有人睇）。Google 寧願 dashboard 設計得有效率：bill 爆嘅客戶會走，bill 合理嘅客戶會加多啲 use case。', en: 'BI is one of the steadiest and most predictable sources of BigQuery consumption (people look every day). Google prefers efficient dashboards: a customer with a runaway bill leaves, and one with a reasonable bill adds more use cases.' },
        partner: { zh: '「BigQuery 成本優化」係常見嘅入門服務：睇 `INFORMATION_SCHEMA.JOBS` 搵出最貴嘅 dashboard query、加 MV、設 reservation。成效可以用 bill 量度，好易證明價值。[!conv]', en: '"BigQuery cost optimisation" is a common entry service: read `INFORMATION_SCHEMA.JOBS` to find the most expensive dashboard queries, add MVs, set up reservations. The result shows on the bill, so value is easy to prove. [!conv]' },
      },
      say: 'A BI tool does not hold data; every tile is a query, multiplied by viewers and filter changes. So before blaming the warehouse for cost, I look at which dashboard queries scan the big fact table and move those onto materialized views or pre-aggregated tables with partition filters.',
      check: {
        q: { zh: '一個客戶嘅管理層 dashboard 每格都有「過去 30 日」filter（用 `CURRENT_DATE()` 計），300 人每朝睇。佢哋奇怪點解 cache 好似冇用。原因係？', en: 'A customer\'s executive dashboard has a "last 30 days" filter on every tile (computed with `CURRENT_DATE()`), and 300 people view it each morning. They wonder why the cache seems to do nothing. Why?' },
        options: [
          { zh: 'BigQuery 冇結果 cache', en: 'BigQuery has no result cache' },
          { zh: '用咗 `CURRENT_DATE()` 呢類非確定性 function 嘅 query 唔會 cache；而且 cache 係每個 user 各自一份', en: 'Queries using non-deterministic functions such as `CURRENT_DATE()` are not cached, and the cache is per user anyway' },
          { zh: 'Cache 要另外俾錢先開', en: 'The cache is a paid add-on' },
          { zh: 'Dashboard 格數太多', en: 'The dashboard has too many tiles' },
        ],
        answer: 1,
        explain: { zh: '兩個原因疊埋。解法：指向一張每日更新嘅預先 aggregation 表或者 materialized view（掃嘅 data 細好多），或者由 BI 工具將日期算成字面值再放入 SQL，並考慮用共用 identity （但要諗清楚 row-level security 嘅影響）。', en: 'Two reasons stack. The fix: point the tiles at a daily pre-aggregated table or a materialized view (far less data to scan), or have the BI tool resolve the date to a literal before building the SQL, and consider a shared identity (thinking through what that does to row-level security).' },
      },
    } },
    { t: 'matrix', m: {
      title: { zh: '四個令 dashboard 平同快嘅機制', en: 'Four mechanisms that make a dashboard cheaper and faster' },
      cols: [{ zh: '機制', en: 'Mechanism' }, { zh: '點樣運作', en: 'How it works' }, { zh: '幾時有用', en: 'Helps when' }, { zh: '代價／限制', en: 'Cost / limits' }],
      rows: [
        { head: { zh: '結果 cache', en: 'Result cache' }, cells: [
          { zh: '同一個 user 再行一字不差嘅 SQL，直接返回上次結果', en: 'The same user re-running byte-identical SQL gets the previous result back' },
          { zh: '同一個人重複開同一個畫面', en: 'One person reopening the same screen' },
          { zh: '免費；約 24 小時；每個 user 各自一份；非確定性 function 同 row-level security 令佢失效 [!fact]', en: 'Free; about 24 hours; per user; defeated by non-deterministic functions and row-level security [!fact]' },
        ] },
        { head: 'BI Engine', cells: [
          { zh: '將常用欄同 partition 放入 memory，用 vector 化 engine 執行', en: 'Keeps frequently used columns and partitions in memory and runs them on a vectorised engine' },
          { zh: '簡單 aggregation、少 join 嘅互動式 dashboard', en: 'Interactive dashboards with simple aggregations and few joins' },
          { zh: '要買 memory reservation（按 project、region）；Standard edition 用唔到；唔加速嘅情況會靜靜哋退返普通 query [!fact]', en: 'Requires a memory reservation (per project and region); unavailable on Standard edition; silently falls back to ordinary queries when it cannot accelerate [!fact]' },
        ] },
        { head: 'Materialized view', cells: [
          { zh: '預先計好 aggregation 結果，背景 incremental 更新；BigQuery 自動改寫 query 去用佢', en: 'Precomputes the aggregate and refreshes it incrementally in the background; BigQuery rewrites queries to use it' },
          { zh: '多個 tile 重複做同一種 aggregation （按日、按 merchant）', en: 'Many tiles repeating the same aggregation (by day, by merchant)' },
          { zh: '要俾 storage 同更新 compute；SQL 寫法有限制；Standard edition 唔可以建立 [!fact]', en: 'You pay storage and refresh compute; the SQL it may contain is restricted; cannot be created on Standard edition [!fact]' },
        ] },
        { head: { zh: '預先 aggregation 表', en: 'Pre-aggregated table' }, cells: [
          { zh: '自己用 scheduling query／Dataform 每晚砌一張細表', en: 'Your own scheduled query / Dataform job builds a small table nightly' },
          { zh: '邏輯複雜到 MV 寫唔到；可以接受隔日 data', en: 'Logic too complex for an MV; next-day data is acceptable' },
          { zh: '多一條 pipeline 要維護；data 唔係 real-time；定義可能同 semantic layer 走樣', en: 'One more pipeline to maintain; data is not live; its definition can drift from the semantic layer' },
        ] },
      ],
    } },

    { t: 'h', id: 'conversational', text: { zh: '4. 對話式分析：點解 AI 更加需要 semantic layer', en: '4. Conversational analytics: why AI needs the semantic layer even more' } },
    { t: 'callout', kind: 'bridge', body: {
      zh: '你做過 text-to-SQL 就知：LLM 寫 SQL 嘅語法好少錯，錯嘅係**意思**。問「上季收入幾多」，佢要估：邊 張 table？包唔包退款？季度係財政年度定曆年？每一個估錯都會出一個睇落完全合理嘅錯數字，而且冇人會發現。\n\nGoogle 嘅兩條路其實係同一個答案：\n\n- **Looker 嘅 Conversational Analytics**：問題經 LookML 解析，join、metric 同 permission 全部由 model 嚟，LLM 只係揀「邊個 metric、邊個維度」。一個 data agent 最多跨 5 個 Explore。[!fact]\n- **BigQuery 嘅 data agent**：冇 LookML，所以要你提供替代品：表同欄嘅描述、指示、**verified queries**（前稱 golden queries）同詞彙表。文件自己都講明：唔經 agent 直接對表傾偈「可能冇咁準」。[!fact]\n\n即係話：對話式分析項目嘅工作量，大部分唔係 AI，而係將 metric 定義寫清楚。呢個亦係點解第 2 節嗰個「收入」爭拗要先解決。',
      en: 'Anyone who has built text-to-SQL knows: an LLM rarely gets SQL syntax wrong; it gets the **meaning** wrong. Asked "what was revenue last quarter", it must guess: which table? including refunds? fiscal or calendar quarter? Each wrong guess yields a perfectly plausible wrong number that nobody notices.\n\nGoogle\'s two routes are the same answer:\n\n- **Conversational Analytics in Looker**: questions resolve through LookML, so joins, metrics and permissions come from the model and the LLM only picks a metric and a dimension. A data agent spans up to 5 Explores. [!fact]\n- **Data agents in BigQuery**: there is no LookML, so you supply the substitute: table and column descriptions, instructions, **verified queries** (formerly golden queries) and glossary terms. The docs themselves say that chatting directly with tables, without an agent, "can be less accurate". [!fact]\n\nSo most of the work in a conversational-analytics project is not AI; it is writing the metric definitions down. That is also why the "revenue" argument in section 2 has to be settled first.',
    } },
    { t: 'cards', cols: 2, items: [
      { title: { zh: '公開案例：Myer', en: 'Public example: Myer' }, kind: 'app', body: {
        zh: '[!fact] 澳洲零售商 Myer 喺會員 data 上面用 BigQuery data agent：公開數字係 50 個以上洞察項目、對 analyst 嘅依賴減一半、30 分鐘內診斷出一個 $2M 嘅差異（幣種以客戶故事原文為準）。留意呢啲係客戶故事入面嘅自述數字。',
        en: '[!fact] Australian retailer Myer uses BigQuery data agents over loyalty data: published numbers are 50+ insight projects, analyst dependency halved, and a $2M variance diagnosed in 30 minutes. These are self-reported figures from a customer story.',
      } },
      { title: { zh: '老實講嘅限制', en: 'Honest limits' }, kind: 'gov', body: {
        zh: 'Data agent 唔可以寫入或做 DML；答案仍然可能「睇落合理但係錯」，文件建議驗證所有輸出；每次對話都會行真 query、收真 BigQuery compute 費。客戶如果已經將 semantic layer 起喺 Power BI 或 dbt，Google 嘅對話式分析未必食到嗰啲定義。[!fact] 最後一句係 [!assume]。',
        en: 'A data agent cannot write or run DML; answers can still be plausible and wrong, and the docs recommend validating all output; every conversation runs real queries and incurs real BigQuery compute. If the customer already built its semantic layer in Power BI or dbt, Google\'s conversational analytics may not be able to use those definitions. [!fact] The last sentence is [!assume].',
      } },
    ] },
    { t: 'say', audience: { zh: '對住 CDO', en: 'To a CDO' }, en: 'Before we put a chat interface on your data, I want one page that says how your top twenty metrics are calculated and who owns each one. That page is the product. The agent is just a new way to read it.', zh: '喺你啲 data 上面加對話介面之前，我想要一頁紙：寫明最重要嗰二十個 metric 點計、邊個負責。嗰頁紙先係產品，agent 只係讀佢嘅一個新方法。' },

    { t: 'quiz', id: 'quiz:bigquery/dashboard', questions: [
      { q: { zh: '一個 10 格嘅 dashboard，200 人每日開 1 次，每人平均再改 2 次 filter。冇任何 cache 嘅話，一日大約向 BigQuery 發幾多條 query？', en: 'A 10-tile dashboard is opened once a day by 200 people, each of whom then changes a filter twice on average. With no caching, roughly how many queries hit BigQuery per day?' },
        options: ['200', '2,000', '6,000', '60,000'], answer: 2,
        explain: { zh: '10 格 × 200 人 ×（1 次載入 + 2 次改 filter）= 6,000。記住呢條公式：格數 × user × 每人互動次數。', en: '10 tiles × 200 people × (1 load + 2 filter changes) = 6,000. Remember the formula: tiles × viewers × interactions per viewer.' } },
      { q: { zh: '客戶投訴 on-demand bill 高。你喺 `INFORMATION_SCHEMA.JOBS` 見到九成 bytes 嚟自一個每 15 分鐘自動重新整理、直接掃 fact table 嘅 dashboard。最好嘅第一步？', en: 'A customer complains about a high on-demand bill. In `INFORMATION_SCHEMA.JOBS` you find 90% of bytes come from one dashboard that auto-refreshes every 15 minutes and scans the fact table directly. What is the best first step?' },
        options: [
          { zh: '建議轉去 Snowflake', en: 'Recommend moving to Snowflake' },
          { zh: '為 dashboard 用到嘅 aggregation 建立 materialized view（或預先 aggregation 表），並確保每格有 partition filter', en: 'Create a materialized view (or pre-aggregated table) for the aggregations the dashboard uses, and make sure each tile has a partition filter' },
          { zh: '叫 user 少啲睇', en: 'Ask users to look less often' },
          { zh: '買 Enterprise Plus', en: 'Buy Enterprise Plus' },
        ], answer: 1,
        explain: { zh: '問題係每 15 分鐘重掃大表，唔係 platform。預先 aggregation 令每條 query 掃嘅 data 由 TB 級跌到 MB 級。換 platform 唔會改變「設計差嘅 dashboard 喺邊度都貴」。', en: 'The problem is rescanning a big table every 15 minutes, not the platform. Pre-aggregation takes each query from terabytes to megabytes. Changing platform does not change the fact that a badly designed dashboard is expensive anywhere.' } },
      { q: { zh: '邊個情況最需要 Looker（LookML），而唔係免費嘅 Data Studio？', en: 'Which situation most calls for Looker (LookML) rather than free Data Studio?' },
        options: [
          { zh: '一個 analyst 想快手整一張圖俾自己睇', en: 'One analyst wants a quick chart for themselves' },
          { zh: '一間銀行要 2,000 個員工喺幾百張 report 用同一套受 audit 嘅 metric 定義', en: 'A bank needs 2,000 staff to use one audited set of metric definitions across hundreds of reports' },
          { zh: '一次性嘅市場活動報告', en: 'A one-off campaign report' },
          { zh: '創辦人想睇每日註冊數', en: 'A founder wants to see daily sign-ups' },
        ], answer: 1,
        explain: { zh: 'LookML 嘅價值喺規模同 governance：定義寫一次、有版本、可 audit。細團隊、一次性需求用 Data Studio 夠晒，硬推 Looker 係過度 sales。', en: 'LookML\'s value is scale and governance: definitions written once, versioned and auditable. For small teams and one-off needs Data Studio is enough, and pushing Looker would be over-selling.' } },
      { q: { zh: '客戶想做「用自然語言問 data」嘅 POC，要求兩星期 go-live，但公司入面「活躍 merchant」有三個唔同計法。你會點安排？', en: 'A customer wants a two-week POC for asking data questions in natural language, but the company has three different calculations of "active merchant". How do you scope it?' },
        options: [
          { zh: '直接將所有表接上 agent，等 LLM 自己搞掂', en: 'Connect every table to the agent and let the LLM work it out' },
          { zh: '將範圍收窄到一個業務領域，先同業務方定好嗰十幾個 metric 嘅定義同 verified queries，再接 agent', en: 'Narrow the scope to one business domain, agree the dozen or so metric definitions and verified queries with the business first, then connect the agent' },
          { zh: '話俾客戶知呢樣嘢做唔到', en: 'Tell the customer it cannot be done' },
          { zh: '先花六個月起晒全公司嘅 semantic layer', en: 'Spend six months building the company-wide semantic layer first' },
        ], answer: 1,
        explain: { zh: 'Agent 嘅準確度嚟自定義，唔係嚟自 model。收窄範圍令你兩星期內做到一個答得啱嘅 agent；全部接上會做出一個答得快但唔可信嘅 demo，之後好難翻身。文件亦建議 agent 嘅 knowledge source 收窄。', en: 'An agent\'s accuracy comes from definitions, not from the model. Narrowing scope gets you an agent that answers correctly within two weeks; connecting everything gives a fast, untrustworthy demo that is hard to recover from. The docs also recommend keeping an agent\'s knowledge sources narrow.' } },
      { q: { zh: '一張有 row access policy 嘅表上面起咗 dashboard，user 話好慢。以下邊個解釋最合理？', en: 'A dashboard built on a table with row access policies is reported as slow. Which explanation is most plausible?' },
        options: [
          { zh: 'Row access policy 令結果唔 cache，BI Engine 同 materialized view 加速受限，而且唔參與 partition pruning', en: 'Row access policies prevent result caching, limit BI Engine and materialized-view acceleration, and do not take part in partition pruning' },
          { zh: 'Row access policy 會將 data encryption 兩次', en: 'Row access policies encrypt the data twice' },
          { zh: 'BigQuery 對有 policy 嘅表限速', en: 'BigQuery throttles tables that have policies' },
          { zh: 'Dashboard 工具唔支援 BigQuery', en: 'The dashboard tool does not support BigQuery' },
        ], answer: 0,
        explain: { zh: '[!fact] 呢啲係文件列明嘅副作用。設計方法：將 dashboard 指向一張已經按 permission 範圍預先 aggregation 好嘅表，或者接受較慢但準確嘅 real-time query。compliance 同效能要一齊諗。', en: '[!fact] These are side effects the docs list. Design options: point the dashboard at a table pre-aggregated to the permitted scope, or accept slower but correct live queries. Compliance and performance have to be designed together.' } },
    ] },
    { t: 'sources', items: Object.values(S) },
  ],
};
