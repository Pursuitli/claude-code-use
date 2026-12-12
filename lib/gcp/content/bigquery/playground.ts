import type { Chapter } from '../../types';

export const chapter: Chapter = {
  id: 'bigquery/playground',
  title: { zh: 'SQL 實驗室', en: 'SQL playground' },
  summary: {
    zh: '喺瀏覽器入面親手寫分析 SQL：二十一課由 SELECT 到 window function，用銀行、電商、支付同 region sales 四套虛構 data。每句 query 下面都有成本面板，話你知如果同一句喺幾十億行嘅 BigQuery 表執行要掃幾多、俾幾多錢。',
    en: 'Write analytical SQL in the browser: twenty-one lessons from SELECT to window functions over four fictional datasets (bank, e-commerce, payments, regional sales). Under every query, a cost panel shows what the same statement would scan and cost on a multi-billion-row BigQuery table.',
  },
  minutes: 60,
  outcomes: [
    { zh: '讀得明同改得到一句有 JOIN、GROUP BY 同 window function 嘅 SQL', en: 'Read and modify a query that uses JOIN, GROUP BY and a window function' },
    { zh: '解釋到 WHERE、HAVING、QUALIFY 嘅分別', en: 'Explain the difference between WHERE, HAVING and QUALIFY' },
    { zh: '講得出點解 SELECT * 同「function 包住 partition 欄」會令成本暴升', en: 'Say why SELECT * and a function around the partition column blow up cost' },
    { zh: '見到一個 dashboard 數字，諗到背後句 SQL 大概係點', en: 'Look at a dashboard number and picture the SQL behind it' },
  ],
  blocks: [
    { t: 'callout', kind: 'bridge', body: {
      zh: '你寫過 app，應該見過 `SELECT * FROM users WHERE id = 42`：攞**一行**嘅**所有欄**。分析 SQL 係相反方向：讀**好多行**嘅**少數幾欄**，壓成幾個數。語法一樣，諗法唔同。呢一章嘅目的唔係將你變成 data engineer，而係令你見到一句 query 時知道佢做緊乜、貴唔貴、同埋點解。',
      en: 'You have written apps, so you have seen `SELECT * FROM users WHERE id = 42`: **all columns** of **one row**. Analytical SQL goes the other way: **a few columns** of **many rows**, squeezed into a handful of numbers. Same syntax, different mindset. The goal here is not to make you a data engineer; it is that when you see a query you know what it does, whether it is expensive, and why.',
    } },
    { t: 'h', id: 'shapes', text: { zh: '先睇圖：三個動作對行做咗乜', en: 'First the picture: what three operations do to rows' } },
    { t: 'p', body: {
      zh: '幾乎所有分析 query 都係三個動作嘅組合：**JOIN** 將表砌闊，**GROUP BY** 將行壓埋，**window function**保留每一行但加一欄喺佢所屬組入面計出嚟嘅數。下面撳嚟睇每個動作點樣改變行數。',
      en: 'Almost every analytical query combines three operations: **JOIN** widens a table, **GROUP BY** collapses rows, and a **window function** keeps every row while adding a value computed over its group. Click through to see how each changes the row count.',
    } },
    { t: 'widget', id: 'bigquery/sql-visual' },
    { t: 'h', id: 'lab', text: { zh: '實驗室', en: 'The lab' } },
    { t: 'p', body: {
      zh: '左邊揀課堂或者睇表同欄。每課有一句可以即刻執行嘅 query，下面有「留意」同「自己改下試」。唔使跟次序，但第 16–18 課（成本實驗）一定要做：呢個係同客人傾 BigQuery 成本時最常用到嘅直覺。快捷鍵：`⌘/Ctrl + Enter` 執行。',
      en: 'Pick a lesson on the left or browse tables and columns. Each lesson has a runnable query, a “what to notice” and things to change. Order is optional, but do lessons 16–18 (the cost experiments): they build the intuition you will use most when discussing BigQuery cost with a customer. Shortcut: `⌘/Ctrl + Enter` runs.',
    } },
    { t: 'widget', id: 'bigquery/playground' },
    { t: 'h', id: 'differences', text: { zh: '本地模擬同真 BigQuery 嘅分別', en: 'Local simulation versus real BigQuery' } },
    { t: 'matrix', m: {
      cols: ['', { zh: '呢個實驗室', en: 'This playground' }, { zh: '真 BigQuery', en: 'Real BigQuery' }],
      rows: [
        { head: { zh: 'Engine', en: 'Engine' }, cells: [{ zh: 'DuckDB-WASM，喺你部機嘅瀏覽器單機執行', en: 'DuckDB-WASM, single process in your browser' }, { zh: 'Dremel：query 拆成多個 stage，由幾千個 slot 平行執行 [!fact]', en: 'Dremel: the query is split into stages run in parallel on thousands of slots [!fact]' }] },
        { head: { zh: 'Data', en: 'Data' }, cells: [{ zh: '虛構，每 張 table 幾十至八千行，每次載入都一樣 [!illus]', en: 'Fictional, tens to eight thousand rows per table, identical on every load [!illus]' }, { zh: '你自己嘅 data，PB 級；storage 同 compute 分開收費', en: 'Your data, up to petabytes; storage and compute billed separately' }] },
        { head: { zh: 'SQL 方言', en: 'SQL dialect' }, cells: [{ zh: '課堂用兩邊都通嘅寫法；`DATE_TRUNC(d, MONTH)`、`SAFE_DIVIDE`、`COUNTIF` 由 transformation 層處理', en: 'Lessons use the common subset; `DATE_TRUNC(d, MONTH)`, `SAFE_DIVIDE`, `COUNTIF` are handled by a translation layer' }, { zh: 'GoogleSQL。仲有 `STRUCT`/`ARRAY`、`UNNEST`、`AI.*` function 等等，呢度冇', en: 'GoogleSQL, plus `STRUCT`/`ARRAY`, `UNNEST`, the `AI.*` functions and more that are absent here' }] },
        { head: { zh: '成本', en: 'Cost' }, cells: [{ zh: '示意 model：睇 SQL 文字估算 bytes scanned，用 on-demand 牌價 [!illus]', en: 'Illustrative model: estimates bytes from the SQL text at the on-demand list price [!illus]' }, { zh: '執行前用 dry run 得到準確 bytes；亦可以買 slot（Editions）按 compute 時間收費', en: 'A dry run gives exact bytes before execution; or buy slots (Editions) and pay for compute time' }] },
        { head: { zh: '速度', en: 'Speed' }, cells: [{ zh: '幾毫秒，因為 data 細', en: 'Milliseconds, because the data is tiny' }, { zh: '細 query 反而有一兩秒固定開銷；強項係幾十億行都仲係幾秒', en: 'Small queries carry a second or two of overhead; the strength is that billions of rows still take seconds' }] },
      ],
    } },
    { t: 'callout', kind: 'tip', body: {
      zh: '想喺真 BigQuery 重做呢啲課堂？去 [migration 策略與動手實驗](/gcp/bigquery/migration-handson/)，入面有免費額度內嘅設定步驟、成本保護同清理方法。',
      en: 'Want to repeat these on real BigQuery? See [Migration strategy and hands-on labs](/gcp/bigquery/migration-handson/) for setup inside the free tier, cost guards and cleanup.',
    } },
    { t: 'quiz', id: 'quiz:bigquery/playground', questions: [
      { q: { zh: '你想搵「transaction 次數超過 100 次嘅 merchant」。條件應該放喺邊？', en: 'You want “merchants with more than 100 transactions”. Where does the condition go?' },
        options: [{ zh: 'WHERE COUNT(*) > 100', en: 'WHERE COUNT(*) > 100' }, { zh: 'HAVING COUNT(*) > 100', en: 'HAVING COUNT(*) > 100' }, { zh: 'QUALIFY COUNT(*) > 100', en: 'QUALIFY COUNT(*) > 100' }, { zh: 'ORDER BY COUNT(*) > 100', en: 'ORDER BY COUNT(*) > 100' }], answer: 1,
        explain: { zh: '次數係分組之後先有嘅數，所以要用 `HAVING`。`WHERE` 喺分組之前逐行執行，嗰陣仲未有 COUNT。', en: 'The count only exists after grouping, so it belongs in `HAVING`. `WHERE` runs row by row before grouping, when no count exists yet.' } },
      { q: { zh: '一張按 `txn_date` partition 嘅表，邊句 query bytes scanned 最少？', en: 'On a table partitioned by `txn_date`, which query scans the least?' },
        options: ["SELECT * … WHERE txn_date = '2026-06-30'", "SELECT amount … WHERE EXTRACT(MONTH FROM txn_date) = 6", "SELECT amount … WHERE txn_date = '2026-06-30'", 'SELECT amount … LIMIT 10'], answer: 2,
        explain: { zh: '第三句：只讀一欄，而且只讀一日嘅 partition。第一句讀晒所有欄；第二句將 partition 欄包喺 function 入面，裁剪失效；第四句 `LIMIT` 唔會減少 bytes scanned。', en: 'The third: one column, one day’s partition. The first reads every column; the second wraps the partition column in a function and loses pruning; in the fourth, `LIMIT` does not reduce bytes scanned.' } },
      { q: { zh: '`txns` 有 6 行，`accounts` 有 4 行，其中一筆 transaction 嘅 acct 喺 accounts 搵唔到。`txns INNER JOIN accounts` 有幾多行？', en: '`txns` has 6 rows, `accounts` has 4, and one transaction’s acct is missing from accounts. How many rows does `txns INNER JOIN accounts` return?' },
        options: ['4', '5', '6', '24'], answer: 1,
        explain: { zh: '五行。INNER JOIN 只留低兩邊都有配對嘅行，嗰筆搵唔到戶口嘅 transaction 會消失。用 LEFT JOIN 就係六行，嗰筆嘅戶口欄係 NULL。', en: 'Five. An inner join keeps only matched rows, so the orphan transaction disappears. A left join returns six, with NULL account columns for that one.' } },
      { q: { zh: '點解計「每個戶口逐筆累計結餘」要用 window function 而唔係 GROUP BY？', en: 'Why does a per-account running balance need a window function rather than GROUP BY?' },
        options: [{ zh: 'GROUP BY 比較慢', en: 'GROUP BY is slower' }, { zh: 'GROUP BY 會將每個戶口壓成一行，逐筆嘅行就冇咗', en: 'GROUP BY collapses each account to one row, losing the individual lines' }, { zh: 'Window function 先支援日期', en: 'Only window functions support dates' }, { zh: 'BigQuery 唔支援 GROUP BY', en: 'BigQuery does not support GROUP BY' }], answer: 1,
        explain: { zh: '累計結餘要每筆 transaction 都留低一行。GROUP BY 每組只出一行；window function 保留所有行，再加一欄。', en: 'A running balance needs one row per transaction. GROUP BY emits one row per group; a window function keeps all rows and adds a column.' } },
      { q: { zh: '客人話：「我哋個 dashboard 每日刷新幾百次，BigQuery 張單好貴。」你第一樣想睇嘅係乜？', en: 'A customer says: “Our dashboard refreshes hundreds of times a day and the BigQuery bill is high.” What do you look at first?' },
        options: [{ zh: '即刻建議轉 Snowflake', en: 'Recommend moving to Snowflake' }, { zh: 'Dashboard 背後嘅 query 有冇揀晒所有欄、有冇用 partition filter、可唔可以用 materialized view 或者改用 slot pricing', en: 'Whether the dashboard queries select every column, filter on the partition column, could use a materialized view, or should move to slot pricing' }, { zh: '叫佢哋刷新少啲', en: 'Tell them to refresh less' }, { zh: '加多啲 slot', en: 'Add more slots' }], answer: 1,
        explain: { zh: '成本＝每次 bytes scanned × 次數。先睇 query 形狀（欄、partition、clustering），再睇可唔可以預先計好（materialized view），最後先考慮 pricing 模式。呢個亦係 partner 做 FinOps 評估嘅標準切入點。', en: 'Cost is bytes per run times runs. Check the query shape (columns, partitions, clustering), then whether the result can be precomputed (materialized view), and only then the pricing model. It is also the standard entry point for a partner FinOps assessment.' } },
    ] },
    { t: 'sources', items: [
      { label: 'BigQuery pricing (on-demand per TiB, editions)', url: 'https://cloud.google.com/bigquery/pricing', date: '2026-12-12' },
      { label: 'BigQuery: introduction to partitioned tables', url: 'https://cloud.google.com/bigquery/docs/partitioned-tables', date: '2026-12-12' },
      { label: 'BigQuery: introduction to clustered tables', url: 'https://cloud.google.com/bigquery/docs/clustered-tables', date: '2026-12-12' },
      { label: 'DuckDB-WASM (the in-browser engine used here)', url: 'https://duckdb.org/docs/api/wasm/overview', date: '2026-12-12' },
    ] },
  ],
};
