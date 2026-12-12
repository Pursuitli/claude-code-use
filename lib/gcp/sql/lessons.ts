/* Guided lessons for the SQL playground. Every query is written in the subset
   that is valid GoogleSQL (BigQuery) AND runs on the local engine. */

export interface Lesson {
  id: string;
  group: 'basics' | 'aggregate' | 'join' | 'window' | 'cost' | 'business';
  title: { zh: string; en: string };
  /** what this teaches, in two or three sentences */
  idea: { zh: string; en: string };
  sql: string;
  /** what to look at in the result */
  notice: { zh: string; en: string };
  /** modifications to try */
  tryIt: { zh: string; en: string }[];
}

export const GROUPS: Record<Lesson['group'], { zh: string; en: string }> = {
  basics: { zh: '基本：揀欄、filter、排序', en: 'Basics: select, filter, sort' },
  aggregate: { zh: 'Aggregation：GROUP BY', en: 'Aggregation: GROUP BY' },
  join: { zh: '連接：JOIN', en: 'Joins' },
  window: { zh: 'Window function', en: 'Window functions' },
  cost: { zh: '成本：掃幾多就俾幾多', en: 'Cost: you pay for what you scan' },
  business: { zh: '業務分析實戰', en: 'Business analysis' },
};

export const LESSONS: Lesson[] = [
  {
    id: 'select', group: 'basics',
    title: { zh: '1 · SELECT：只攞你要嘅欄', en: '1 · SELECT: take only the columns you need' },
    idea: { zh: '一 張 table 有好多欄。`SELECT` 揀欄，`FROM` 講邊 張 table，`LIMIT` 限制顯示幾多行。喺 columnar database 入面，揀少啲欄＝讀少啲 data＝平啲。', en: 'A table has many columns. `SELECT` picks columns, `FROM` names the table, `LIMIT` caps the rows shown. In a columnar database, fewer columns means less data read, which means lower cost.' },
    sql: `SELECT txn_id, txn_date, amount, category\nFROM bank.transactions\nLIMIT 10`,
    notice: { zh: '睇下面嘅成本面板：只計你揀嗰四欄嘅 bytes。留意 `LIMIT` 並冇令 bytes scanned 減少。', en: 'Look at the cost panel below: only the four selected columns are billed. Note that `LIMIT` does not reduce the bytes scanned.' },
    tryIt: [{ zh: '將欄名改成 `*`（全部欄），睇成本點變。', en: 'Replace the column list with `*` and watch the cost.' }, { zh: '將 `LIMIT 10` 改成 `LIMIT 1000`：成本有冇變？', en: 'Change `LIMIT 10` to `LIMIT 1000`: does the cost change?' }],
  },
  {
    id: 'where', group: 'basics',
    title: { zh: '2 · WHERE：filter 行', en: '2 · WHERE: filter rows' },
    idea: { zh: '`WHERE` 逐行檢查條件，只留低啱嘅行。`AND` / `OR` 組合條件，字串用單引號。', en: '`WHERE` tests every row and keeps those that match. Combine conditions with `AND` / `OR`; strings take single quotes.' },
    sql: `SELECT txn_id, txn_date, amount, channel, merchant_country\nFROM bank.transactions\nWHERE amount > 3000\n  AND direction = 'debit'\n  AND merchant_country != 'HK'\nORDER BY amount DESC`,
    notice: { zh: '呢個就係最簡單嘅「大額境外支出」風控 report。', en: 'This is the simplest possible “large overseas debit” risk report.' },
    tryIt: [{ zh: '加一個條件 `AND is_flagged`，睇下風控標記咗幾多。', en: 'Add `AND is_flagged` to see how many of them risk rules flagged.' }, { zh: '用 `channel IN (\'atm\', \'branch\')` 篩渠道。', en: 'Filter channels with `channel IN (\'atm\', \'branch\')`.' }],
  },
  {
    id: 'orderby', group: 'basics',
    title: { zh: '3 · ORDER BY + LIMIT：Top N', en: '3 · ORDER BY + LIMIT: top N' },
    idea: { zh: '`ORDER BY … DESC` 由大到細排，再 `LIMIT N` 就係 Top N。幾乎每份管理 report 都有呢個形狀。', en: '`ORDER BY … DESC` sorts descending and `LIMIT N` keeps the top N. Almost every management report has this shape.' },
    sql: `SELECT account_id, product, balance\nFROM bank.accounts\nORDER BY balance DESC\nLIMIT 10`,
    notice: { zh: '結果只有戶口編號。想知係邊個客？要 JOIN 客戶表，第 8 課會講。', en: 'You only get account ids. Want the customer? That needs a JOIN, in lesson 8.' },
    tryIt: [{ zh: '加 `WHERE product = \'Savings\'`。', en: 'Add `WHERE product = \'Savings\'`.' }],
  },
  {
    id: 'agg', group: 'aggregate',
    title: { zh: '4 · aggregation function：一 張 table 變一行', en: '4 · Aggregates: a whole table becomes one row' },
    idea: { zh: '`COUNT`、`SUM`、`AVG`、`MIN`、`MAX` 將好多行壓成一個數。呢個就係 OLAP 嘅本質：讀好多行、少數幾欄，出一個答案。', en: '`COUNT`, `SUM`, `AVG`, `MIN`, `MAX` squeeze many rows into one number. This is the essence of OLAP: read many rows of a few columns and return one answer.' },
    sql: `SELECT\n  COUNT(*) AS txn_count,\n  ROUND(SUM(amount), 2) AS total_amount,\n  ROUND(AVG(amount), 2) AS avg_amount,\n  MAX(amount) AS largest\nFROM bank.transactions\nWHERE direction = 'debit'`,
    notice: { zh: '六千行入，一行出。喺真實 BigQuery，呢 張 table 係三十億行，寫法一模一樣。', en: 'Six thousand rows in, one row out. On the real three-billion-row table the SQL would be identical.' },
    tryIt: [{ zh: '加 `COUNT(DISTINCT account_id)` 計有幾多個唔同戶口。', en: 'Add `COUNT(DISTINCT account_id)` to count distinct accounts.' }],
  },
  {
    id: 'groupby', group: 'aggregate',
    title: { zh: '5 · GROUP BY：每組一行', en: '5 · GROUP BY: one row per group' },
    idea: { zh: '`GROUP BY` 先將行分組，再每組做 aggregation。口訣：`SELECT` 入面唔係 aggregation function 嘅欄，就要出現喺 `GROUP BY`。', en: '`GROUP BY` splits rows into groups, then aggregates each. Rule: any selected column that is not inside an aggregate must appear in `GROUP BY`.' },
    sql: `SELECT\n  category,\n  COUNT(*) AS txn_count,\n  ROUND(SUM(amount), 2) AS total_amount\nFROM bank.transactions\nWHERE direction = 'debit'\nGROUP BY category\nORDER BY total_amount DESC`,
    notice: { zh: '一行代表一個消費類別。Dashboard 上面嘅每個棒形圖，背後都係一句 GROUP BY。', en: 'One row per spending category. Behind every bar chart on a dashboard is a GROUP BY.' },
    tryIt: [{ zh: '改成 `GROUP BY category, channel`，睇每個類別喺每個渠道嘅分佈。', en: 'Group by `category, channel` to see each category by channel.' }],
  },
  {
    id: 'having', group: 'aggregate',
    title: { zh: '6 · HAVING：filter「組」', en: '6 · HAVING: filter the groups' },
    idea: { zh: '`WHERE` 喺分組之前篩行；`HAVING` 喺分組之後篩組。想搵「transaction 多過 18 次嘅戶口」，要用 `HAVING`。', en: '`WHERE` filters rows before grouping; `HAVING` filters groups after. “Accounts with more than 18 transactions” needs `HAVING`.' },
    sql: `SELECT\n  account_id,\n  COUNT(*) AS txn_count,\n  ROUND(SUM(amount), 2) AS total_amount\nFROM bank.transactions\nGROUP BY account_id\nHAVING COUNT(*) > 18\nORDER BY txn_count DESC`,
    notice: { zh: '執行次序：FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT。同你寫嘅次序唔同。', en: 'Execution order: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT. Not the order you write it in.' },
    tryIt: [{ zh: '將條件搬去 `WHERE COUNT(*) > 18`，睇個錯誤 message。', en: 'Move the condition to `WHERE COUNT(*) > 18` and read the error.' }],
  },
  {
    id: 'month', group: 'aggregate',
    title: { zh: '7 · 按月 aggregation：時間序列', en: '7 · Bucket by month: a time series' },
    idea: { zh: '`DATE_TRUNC(日期, MONTH)` 將每日「截」去該月一號，再 GROUP BY，就得到每月趨勢。', en: '`DATE_TRUNC(date, MONTH)` snaps each date to the first of its month; group by it to get a monthly trend.' },
    sql: `SELECT\n  DATE_TRUNC(txn_date, MONTH) AS month,\n  COUNT(*) AS txns,\n  ROUND(SUM(amount_usd), 2) AS volume_usd,\n  ROUND(SUM(fee_usd), 2) AS fee_revenue\nFROM pay.merchant_txns\nWHERE status = 'approved'\nGROUP BY month\nORDER BY month`,
    notice: { zh: '呢個係支付公司嘅月度 TPV 同手續費收入。CFO 每個月睇嘅就係呢 張 table。', en: 'Monthly payment volume and fee revenue for the payment company: the table a CFO reads every month.' },
    tryIt: [{ zh: '將 `MONTH` 改成 `WEEK`。', en: 'Change `MONTH` to `WEEK`.' }, { zh: '加 `method` 落 SELECT 同 GROUP BY，睇每種支付方式。', en: 'Add `method` to SELECT and GROUP BY to split by payment method.' }],
  },
  {
    id: 'join', group: 'join',
    title: { zh: '8 · JOIN：將兩 張 table 砌埋', en: '8 · JOIN: put two tables together' },
    idea: { zh: 'Transaction 表只有 `account_id`，冇產品名。`JOIN … ON` 用共同嘅 key 將 transaction 同戶口配對。短名 `t`、`a` 叫 alias。', en: 'Transactions only carry `account_id`, not the product. `JOIN … ON` matches transactions to accounts on the shared key. `t` and `a` are aliases.' },
    sql: `SELECT\n  t.txn_id, t.txn_date, t.amount,\n  a.product, a.customer_id\nFROM bank.transactions AS t\nJOIN bank.accounts AS a\n  ON t.account_id = a.account_id\nWHERE t.amount > 10000\nORDER BY t.amount DESC\nLIMIT 20`,
    notice: { zh: '每行 transaction 都多咗兩欄戶口資料。呢種「fact table JOIN dimension table」係分析最常見嘅形狀。', en: 'Each transaction row gains two account columns. “Fact table joined to a dimension table” is the most common shape in analytics.' },
    tryIt: [{ zh: '再 JOIN `bank.customers AS c ON a.customer_id = c.customer_id`，攞 `c.name` 同 `c.segment`。', en: 'Join `bank.customers AS c ON a.customer_id = c.customer_id` too and select `c.name`, `c.segment`.' }],
  },
  {
    id: 'join3', group: 'join',
    title: { zh: '9 · 三表 JOIN + GROUP BY', en: '9 · Three-table JOIN + GROUP BY' },
    idea: { zh: '先 JOIN 砌闊 張 table，再 GROUP BY aggregation。問題：「每個客群喺每個城市嘅消費總額？」要用齊三 張 table。', en: 'Join to widen, then group to summarise. “Total spend by customer segment and city” needs all three tables.' },
    sql: `SELECT\n  c.segment,\n  c.city,\n  COUNT(DISTINCT c.customer_id) AS customers,\n  ROUND(SUM(t.amount), 0) AS total_spend\nFROM bank.transactions AS t\nJOIN bank.accounts AS a ON t.account_id = a.account_id\nJOIN bank.customers AS c ON a.customer_id = c.customer_id\nWHERE t.direction = 'debit'\nGROUP BY c.segment, c.city\nORDER BY total_spend DESC`,
    notice: { zh: '成本面板而家列出三 張 table。大表（transaction）佔絕大部分 bytes scanned，細表（客戶）幾乎免費。', en: 'The cost panel now lists three tables. The big fact table dominates the bytes scanned; the small dimension tables are nearly free.' },
    tryIt: [{ zh: '加 `ROUND(SUM(t.amount) / COUNT(DISTINCT c.customer_id), 0) AS spend_per_customer`。', en: 'Add `ROUND(SUM(t.amount) / COUNT(DISTINCT c.customer_id), 0) AS spend_per_customer`.' }],
  },
  {
    id: 'leftjoin', group: 'join',
    title: { zh: '10 · LEFT JOIN：保留冇配對嘅行', en: '10 · LEFT JOIN: keep the unmatched rows' },
    idea: { zh: '普通 JOIN（INNER）只留低兩邊都有嘅行。`LEFT JOIN` 保留左邊全部行，右邊冇配對就填 `NULL`。想搵「冇乜嘢嘅」就靠佢。', en: 'A plain (inner) JOIN keeps only rows present on both sides. `LEFT JOIN` keeps every left row and fills `NULL` where the right has no match. It is how you find what is missing.' },
    sql: `SELECT\n  m.merchant_id, m.merchant_name, m.country, m.risk_tier,\n  COUNT(t.txn_id) AS txns_last_week\nFROM pay.merchants AS m\nLEFT JOIN pay.merchant_txns AS t\n  ON t.merchant_id = m.merchant_id\n  AND t.txn_date >= '2026-06-24'\nGROUP BY m.merchant_id, m.merchant_name, m.country, m.risk_tier\nHAVING COUNT(t.txn_id) = 0\nORDER BY m.merchant_id`,
    notice: { zh: '呢啲係六月最後一個星期零 transaction 嘅 merchant：流失預警名單。如果用 INNER JOIN，佢哋會直接消失，你永遠見唔到。', en: 'Merchants with zero transactions in the last week of June: a churn watch-list. With an inner join they would silently vanish.' },
    tryIt: [{ zh: '將 `LEFT JOIN` 改成 `JOIN`，結果變成零行。諗下點解。', en: 'Change `LEFT JOIN` to `JOIN`: zero rows. Work out why.' }],
  },
  {
    id: 'case', group: 'aggregate',
    title: { zh: '11 · 條件 aggregation：比率點計', en: '11 · Conditional aggregation: computing rates' },
    idea: { zh: '比率＝符合條件嘅行數 ÷ 總行數。`COUNTIF(條件)` 數符合條件嘅行；`SAFE_DIVIDE` 除數係零時回 NULL 而唔係報錯。', en: 'A rate is matching rows over all rows. `COUNTIF(condition)` counts the matches; `SAFE_DIVIDE` returns NULL instead of failing on a zero denominator.' },
    sql: `SELECT\n  method,\n  COUNT(*) AS attempts,\n  COUNTIF(status = 'approved') AS approved,\n  ROUND(100 * SAFE_DIVIDE(COUNTIF(status = 'approved'), COUNT(*)), 1) AS approval_rate_pct,\n  ROUND(10000 * SAFE_DIVIDE(COUNTIF(is_fraud), COUNT(*)), 1) AS fraud_bps\nFROM pay.merchant_txns\nGROUP BY method\nORDER BY attempts DESC`,
    notice: { zh: '批核率同 fraud 率（基點，bps）係支付業務兩個核心 metric。留意分母係乜：成個 metric 嘅定義就喺度。', en: 'Approval rate and fraud rate in basis points are the two core payment metrics. Notice the denominator: that is where a metric definition lives.' },
    tryIt: [{ zh: '用 `SUM(CASE WHEN status = \'approved\' THEN amount_usd ELSE 0 END)` 計批核金額。', en: 'Compute approved volume with `SUM(CASE WHEN status = \'approved\' THEN amount_usd ELSE 0 END)`.' }],
  },
  {
    id: 'cte', group: 'business',
    title: { zh: '12 · WITH（CTE）：分步寫', en: '12 · WITH (CTE): write it in steps' },
    idea: { zh: '`WITH 名 AS (…)` 將一個 query 起個名，下面當表咁用。複雜分析拆成幾步，每步都易睇易驗證。Dataform / dbt 嘅 transformation model 就係一堆有名嘅 CTE。', en: '`WITH name AS (…)` names a query so the next step can use it like a table. Complex analysis becomes readable, checkable steps. A Dataform or dbt model is essentially a named CTE.' },
    sql: `WITH monthly AS (\n  SELECT\n    DATE_TRUNC(order_date, MONTH) AS month,\n    COUNT(*) AS orders\n  FROM shop.orders\n  WHERE status != 'cancelled'\n  GROUP BY month\n)\nSELECT\n  month,\n  orders,\n  orders - LAG(orders) OVER (ORDER BY month) AS change_vs_prev\nFROM monthly\nORDER BY month`,
    notice: { zh: '第一步：每月訂單數。第二步：同上個月比。`LAG` 係 window function，第 15 課詳細講。', en: 'Step one: orders per month. Step two: compare with the previous month. `LAG` is a window function, covered in lesson 15.' },
    tryIt: [{ zh: '加多一個 CTE 計每月收入，再同 `monthly` JOIN。', en: 'Add a second CTE for monthly revenue and join it to `monthly`.' }],
  },
  {
    id: 'running', group: 'window',
    title: { zh: '13 · window function：累計總和', en: '13 · Window function: a running total' },
    idea: { zh: 'GROUP BY 會將行壓埋；window function**保留每一行**，另外加一欄「喺呢行所屬嘅窗口入面計出嚟嘅數」。`PARTITION BY` 定窗口，`ORDER BY` 定次序。', en: 'GROUP BY collapses rows; a window function **keeps every row** and adds a value computed over that row’s window. `PARTITION BY` defines the window, `ORDER BY` the order within it.' },
    sql: `SELECT\n  account_id,\n  txn_ts,\n  direction,\n  amount,\n  ROUND(SUM(CASE WHEN direction = 'credit' THEN amount ELSE -amount END)\n    OVER (PARTITION BY account_id ORDER BY txn_ts), 2) AS running_net_flow\nFROM bank.transactions\nWHERE account_id = 1004\nORDER BY txn_ts`,
    notice: { zh: '每行都仲喺度，但多咗一欄逐筆累計嘅淨流入。月結單上面嘅「結餘」欄就係咁計。', en: 'Every row survives, with an extra column accumulating net flow line by line. A statement’s running balance is computed exactly this way.' },
    tryIt: [{ zh: '刪走 `WHERE account_id = 1004`，再睇成本面板：冇咗 cluster 欄嘅 filter。', en: 'Remove `WHERE account_id = 1004` and check the cost panel: the cluster filter is gone.' }],
  },
  {
    id: 'rank', group: 'window',
    title: { zh: '14 · RANK + QUALIFY：每組 Top N', en: '14 · RANK + QUALIFY: top N per group' },
    idea: { zh: '「每個國家 transaction 額最高嘅三個 merchant」：先用 `RANK() OVER (PARTITION BY country …)` 喺每個國家入面排名，再用 `QUALIFY` 篩 window function 嘅結果。', en: '“Top three merchants by volume in each country”: rank within each country using `RANK() OVER (PARTITION BY country …)`, then filter on the window result with `QUALIFY`.' },
    sql: `SELECT\n  m.country,\n  m.merchant_name,\n  ROUND(SUM(t.amount_usd), 0) AS volume_usd,\n  RANK() OVER (PARTITION BY m.country ORDER BY SUM(t.amount_usd) DESC) AS rank_in_country\nFROM pay.merchant_txns AS t\nJOIN pay.merchants AS m ON t.merchant_id = m.merchant_id\nWHERE t.status = 'approved'\nGROUP BY m.country, m.merchant_name\nQUALIFY rank_in_country <= 3\nORDER BY m.country, rank_in_country`,
    notice: { zh: '`WHERE` 篩行、`HAVING` 篩組、`QUALIFY` 篩窗口結果。三個係同一個諗法喺唔同階段。', en: '`WHERE` filters rows, `HAVING` filters groups, `QUALIFY` filters window results: the same idea at three stages.' },
    tryIt: [{ zh: '將 `m.country` 改成 `m.mcc_category`，變成每個行業 Top 3。', en: 'Swap `m.country` for `m.mcc_category` to get the top three per industry.' }],
  },
  {
    id: 'lag', group: 'window',
    title: { zh: '15 · LAG：按月增長率', en: '15 · LAG: month-over-month growth' },
    idea: { zh: '`LAG(x)` 攞上一行嘅值。將今個月同上個月放喺同一行，就計到增長率。', en: '`LAG(x)` fetches the previous row’s value. Put this month and last month on one row and growth is a division.' },
    sql: `WITH m AS (\n  SELECT\n    DATE_TRUNC(txn_date, MONTH) AS month,\n    SUM(amount_usd) AS volume\n  FROM pay.merchant_txns\n  WHERE status = 'approved'\n  GROUP BY month\n)\nSELECT\n  month,\n  ROUND(volume, 0) AS volume_usd,\n  ROUND(LAG(volume) OVER (ORDER BY month), 0) AS prev_month,\n  ROUND(100 * SAFE_DIVIDE(volume - LAG(volume) OVER (ORDER BY month), LAG(volume) OVER (ORDER BY month)), 1) AS mom_growth_pct\nFROM m\nORDER BY month`,
    notice: { zh: '第一個月冇上個月，所以係 `NULL`：SQL 用 NULL 表示「唔知」，唔係零。', en: 'The first month has no predecessor, so it shows `NULL`: SQL uses NULL for “unknown”, not zero.' },
    tryIt: [{ zh: '加 `PARTITION BY method`（同埋將 method 加入 CTE），每種支付方式各自計增長。', en: 'Add `PARTITION BY method` (and method to the CTE) to compute growth per payment method.' }],
  },
  {
    id: 'cost-star', group: 'cost',
    title: { zh: '16 · 成本實驗一：SELECT * 嘅代價', en: '16 · Cost experiment 1: the price of SELECT *' },
    idea: { zh: 'BigQuery on-demand 按「讀咗幾多 bytes」收費。columnar storage 下，每多揀一欄就要讀多一欄。`SELECT *` 係新手最常見、最貴嘅習慣。', en: 'BigQuery on-demand bills the bytes read. With columnar storage every extra column is extra bytes. `SELECT *` is the most common and most expensive beginner habit.' },
    sql: `SELECT *\nFROM pay.merchant_txns\nWHERE txn_date = '2026-06-30'`,
    notice: { zh: '睇成本面板。然後將 `*` 改成 `txn_id, amount_usd`，再執行一次，比較 bytes scanned。', en: 'Read the cost panel. Then change `*` to `txn_id, amount_usd`, run again and compare the bytes scanned.' },
    tryIt: [{ zh: '熄咗「partition」開關，睇同一句 query 喺冇 partition 嘅表要掃幾多。', en: 'Switch “partitioned” off to see what the same query scans on an unpartitioned table.' }],
  },
  {
    id: 'cost-partition', group: 'cost',
    title: { zh: '17 · 成本實驗二：partition pruning 同佢嘅陷阱', en: '17 · Cost experiment 2: partition pruning and its trap' },
    idea: { zh: '表按 `txn_date` partition。filter 條件直接寫喺 partition 欄上，BigQuery 就可以完全跳過無關嘅日子。但如果你將 partition 欄包喺 function 入面，佢就要逐行計，裁剪失效。', en: 'The table is partitioned by `txn_date`. A filter written directly on that column lets BigQuery skip unrelated days entirely. Wrap the column in a function and it must evaluate every row: pruning is lost.' },
    sql: `SELECT method, ROUND(SUM(amount_usd), 0) AS volume_usd\nFROM pay.merchant_txns\nWHERE txn_date BETWEEN '2026-06-01' AND '2026-06-30'\nGROUP BY method\nORDER BY volume_usd DESC`,
    notice: { zh: '六個月 data 只掃一個月：約六分一。而家將 WHERE 改成 `EXTRACT(MONTH FROM txn_date) = 6`：答案一樣，成本變返全表。', en: 'One month out of six is scanned: about a sixth. Now change the WHERE to `EXTRACT(MONTH FROM txn_date) = 6`: same answer, full-table cost.' },
    tryIt: [{ zh: '改成只睇最後七日：`txn_date >= \'2026-06-24\'`。', en: 'Narrow to the last seven days: `txn_date >= \'2026-06-24\'`.' }],
  },
  {
    id: 'cost-cluster', group: 'cost',
    title: { zh: '18 · 成本實驗三：clustering （clustering）', en: '18 · Cost experiment 3: clustering' },
    idea: { zh: 'Clustering 即係喺每個 partition 入面，將 data 按某幾欄排好序 storage。咁樣篩某一個 `merchant_id` 嗰陣，engine 只需要讀包含嗰個值嘅少數 block。', en: 'Clustering stores the data inside each partition sorted by chosen columns. A filter on one `merchant_id` then reads only the few blocks that can contain it.' },
    sql: `SELECT txn_date, COUNT(*) AS txns, ROUND(SUM(amount_usd), 2) AS volume_usd\nFROM pay.merchant_txns\nWHERE merchant_id = 7\n  AND txn_date >= '2026-04-01'\nGROUP BY txn_date\nORDER BY txn_date`,
    notice: { zh: 'Partition pruning （只睇四月起）乘埋 clustering 裁剪（只睇一個 merchant）。逐個開關熄咗嚟睇各自貢獻幾多。', en: 'Partition pruning (April onward) multiplied by cluster pruning (one merchant). Switch each toggle off to see what each contributes.' },
    tryIt: [{ zh: '將 `merchant_id = 7` 改成 `method = \'card\'`（唔係 cluster 欄）：clustering 幫唔到手。', en: 'Change `merchant_id = 7` to `method = \'card\'` (not a cluster column): clustering no longer helps.' }],
  },
  {
    id: 'biz-fraud', group: 'business',
    title: { zh: '19 · fraud 分析：邊度風險最高', en: '19 · Fraud analysis: where is the risk' },
    idea: { zh: '將之前學嘅砌埋：JOIN 攞 merchant 風險級別，條件 aggregation 計 fraud 率，HAVING 去走樣本太細嘅組。', en: 'Everything combined: join for the merchant risk tier, conditional aggregation for the fraud rate, HAVING to drop groups too small to trust.' },
    sql: `SELECT\n  m.risk_tier,\n  t.method,\n  COUNT(*) AS txns,\n  COUNTIF(t.is_fraud) AS fraud_txns,\n  ROUND(10000 * SAFE_DIVIDE(COUNTIF(t.is_fraud), COUNT(*)), 1) AS fraud_bps,\n  ROUND(SUM(CASE WHEN t.is_fraud THEN t.amount_usd ELSE 0 END), 0) AS fraud_loss_usd\nFROM pay.merchant_txns AS t\nJOIN pay.merchants AS m ON t.merchant_id = m.merchant_id\nGROUP BY m.risk_tier, t.method\nHAVING COUNT(*) >= 100\nORDER BY fraud_bps DESC`,
    notice: { zh: '`HAVING COUNT(*) >= 100` 好重要：樣本得十幾筆嘅組，比率冇意義。呢個就係第 10 單元講嘅「檢查分母」。', en: '`HAVING COUNT(*) >= 100` matters: a rate over a dozen rows means nothing. This is the “check the denominator” discipline from Module 10.' },
    tryIt: [{ zh: '加 `m.country` 做多一個維度。', en: 'Add `m.country` as another dimension.' }],
  },
  {
    id: 'biz-quota', group: 'business',
    title: { zh: '20 · sales：quota 達成率同 partner 影響', en: '20 · Sales: quota attainment and partner effect' },
    idea: { zh: '同你將來份工最接近嘅一句：每個 region 贏咗幾多、有 partner 同冇 partner 嘅贏率差幾多。', en: 'The query closest to the job itself: closed-won by region, and win rate with versus without a partner attached.' },
    sql: `SELECT\n  r.region,\n  CASE WHEN d.partner IS NULL THEN 'No partner' ELSE 'With partner' END AS partner_attached,\n  COUNTIF(d.stage = 'Closed Won') AS won,\n  COUNTIF(d.stage = 'Closed Lost') AS lost,\n  ROUND(100 * SAFE_DIVIDE(COUNTIF(d.stage = 'Closed Won'), COUNTIF(d.stage IN ('Closed Won', 'Closed Lost'))), 1) AS win_rate_pct,\n  ROUND(SUM(CASE WHEN d.stage = 'Closed Won' THEN d.amount_usd ELSE 0 END), 0) AS won_usd\nFROM sales.deals AS d\nJOIN sales.reps AS r ON d.rep_id = r.rep_id\nGROUP BY r.region, partner_attached\nORDER BY r.region, partner_attached`,
    notice: { zh: '呢份 data 係隨機生成，partner 同贏率並冇真實關係。現實入面就算見到差距，都要問：係 partner 令單易贏，定係 partner 只肯跟易贏嘅單？', en: 'This data is random, so partner and win rate are unrelated here. In real data, even when a gap appears, ask: do partners make deals winnable, or do partners only attach to winnable deals?' },
    tryIt: [{ zh: '改成按 `d.product_line` 分組。', en: 'Group by `d.product_line` instead.' }, { zh: '計每個 rep 嘅 `won_usd / quota_usd`。', en: 'Compute `won_usd / quota_usd` per rep.' }],
  },
  {
    id: 'biz-margin', group: 'business',
    title: { zh: '21 · 電商：收入同 gross margin', en: '21 · E-commerce: revenue and gross margin' },
    idea: { zh: '四 張 table：訂單、訂單明細、產品、客戶。收入＝數量 × unit price ×（1 − discount）；gross margin＝收入 − 數量 × 成本。', en: 'Four tables: orders, order lines, products, customers. Revenue = quantity × price × (1 − discount); margin = revenue − quantity × cost.' },
    sql: `SELECT\n  p.category,\n  COUNT(DISTINCT o.order_id) AS orders,\n  ROUND(SUM(i.quantity * i.unit_price * (1 - i.discount)), 0) AS revenue,\n  ROUND(SUM(i.quantity * i.unit_price * (1 - i.discount) - i.quantity * p.unit_cost), 0) AS gross_margin,\n  ROUND(100 * SAFE_DIVIDE(\n    SUM(i.quantity * i.unit_price * (1 - i.discount) - i.quantity * p.unit_cost),\n    SUM(i.quantity * i.unit_price * (1 - i.discount))), 1) AS margin_pct\nFROM shop.order_items AS i\nJOIN shop.orders AS o ON i.order_id = o.order_id\nJOIN shop.products AS p ON i.product_id = p.product_id\nWHERE o.status IN ('delivered', 'shipped')\nGROUP BY p.category\nORDER BY revenue DESC`,
    notice: { zh: '「收入」嘅定義（包唔包取消單？扣唔扣 discount？）寫死咗喺 SQL 入面。semantic layer （semantic layer）存在嘅原因，就係唔想每個人各自寫一個版本。', en: 'The definition of “revenue” (cancelled orders? net of discount?) is baked into the SQL. A semantic layer exists so that not everyone writes their own version.' },
    tryIt: [{ zh: 'JOIN `shop.customers` 再按 `country` 分組。', en: 'Join `shop.customers` and group by `country`.' }],
  },
];
