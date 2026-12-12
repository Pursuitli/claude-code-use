import type { Chapter } from '../../types';

const D = '2026-12-12';

export const chapter: Chapter = {
  id: 'bigquery/performance-cost',
  title: { zh: '效能與成本：partition、clustering、slot、pricing', en: 'Performance and cost: partitioning, clustering, slots, pricing' },
  summary: {
    zh: 'BigQuery 入面效能同成本係同一件事：讀少啲 data，就又快又平。呢章講四個槓桿（partition、clustering、預先計算、點樣買 compute 力）、現行牌價同打和點點計，同埋呢啲優化點樣變成 partner 嘅生意同 Google 嘅 consumption 收入。',
    en: 'In BigQuery, performance and cost are the same subject: read less data and a query is both faster and cheaper. This chapter covers the four levers (partitioning, clustering, precomputation, how you buy compute), current list prices and the break-even arithmetic, and how these optimisations become partner revenue and Google consumption.',
  },
  minutes: 40,
  outcomes: [
    { zh: '為一 張 table 揀 partition 欄同 clustering 欄，並解釋點解', en: 'Choose partition and cluster columns for a table and justify the choice' },
    { zh: '一眼認出令 partition pruning 失效嘅 SQL 寫法', en: 'Spot at a glance the SQL patterns that defeat partition pruning' },
    { zh: '心算一句 query 大約掃幾多 bytes、俾幾多錢', en: 'Estimate in your head roughly how many bytes a query scans and what it costs' },
    { zh: '用現行牌價比較 on-demand 同 Editions，計出打和點', en: 'Compare on-demand with Editions at current list prices and find the break-even' },
    { zh: '設計 reservation：baseline、autoscale、commitment 各擔當乜角色', en: 'Design a reservation: the roles of baseline, autoscale and commitments' },
    { zh: '判斷幾時用 materialized view、BI Engine 或者 scheduling 表', en: 'Decide when to use a materialized view, BI Engine or a scheduled table' },
    { zh: '同客戶坦白講優化對 bill、對 partner、對 Google 嘅影響', en: 'Talk candidly with a customer about what optimisation does to the bill, to the partner and to Google' },
  ],
  blocks: [
    {
      t: 'p',
      body: {
        zh: '上一章講到：on-demand 按 scan bytes 收費，capacity 按 slot × 時間收費。兩種計法下，慳錢嘅方向都一樣：**令 engine 做少啲嘢**。呢章就係講點樣做少啲，同埋 compute 力應該點買。',
        en: 'The previous chapter established that on-demand bills by bytes scanned and capacity bills by slots × time. Under either model the direction of saving is the same: **make the engine do less work**. This chapter is about how to do less, and how to buy the compute you do need.',
      },
    },
    {
      t: 'callout', kind: 'key', title: { zh: '成本公式', en: 'The cost equation' },
      body: {
        zh: '**一句 query scan 嘅 bytes ≈ 行數 × 讀咗嘅欄嘅闊度 × 剔唔走嘅 partition 比例 × 跳唔過嘅 block 比例**\n\n四個因子對應四個動作：行數（留幾耐 data、要唔要預先 aggregation）、欄（唔好 `SELECT *`）、partition （partition）、block（clustering）。跟住嗰個 simulator 會逐個因子俾你試。',
        en: '**Bytes scanned by a query ≈ rows × width of the columns read × fraction of partitions not eliminated × fraction of blocks not skipped**\n\nFour factors, four actions: rows (retention, pre-aggregation), columns (no `SELECT *`), partitions (partitioning), blocks (clustering). The simulator below lets you move each factor.',
      },
    },
    {
      t: 'widget', id: 'bigquery/partition-cluster',
      caption: {
        zh: '建議玩法：(1) 兩個掣都熄，逐句 query 睇基準；(2) 只開 partition，睇「最近 7 日」；(3) 只開 clustering，睇「一個戶口」；(4) 兩個都開，睇「一個戶口，最近 7 日」；(5) 揀 EXTRACT 陷阱，留意 partition 明明開咗但完全冇用。',
        en: 'Suggested path: (1) both switches off, check each query for a baseline; (2) partitioning only, look at "last 7 days"; (3) clustering only, look at "one account"; (4) both on, look at "one account, last 7 days"; (5) choose the EXTRACT trap and notice partitioning is on but does nothing.',
      },
    },

    /* ------------------------------------------------------------ 1 */
    { t: 'h', id: 'partitioning', text: { zh: '1. partition （partitioning）', en: '1. Partitioning' } },
    {
      t: 'concept',
      c: {
        id: 'bq-partitioning',
        title: { zh: 'Partition 同 partition pruning', en: 'Partitioning and partition pruning' },
        en: 'Partitioning',
        oneLine: { zh: '將一張大表按某一欄（通常係日期）切成好多段；query 有呢一欄嘅條件時，engine**未讀 data**已經可以剔走唔關事嘅段。', en: 'Cut a large table into segments by one column (usually a date); when a query filters on that column, the engine eliminates irrelevant segments **before reading any data**.' },
        plain: {
          zh: '一張 [[partitioned-table|partition 表]] 邏輯上仲係一 張 table，物理上每個 partition 各自 storage。`WHERE txn_date BETWEEN …` 呢類條件令 engine 只開需要嘅 partition，呢個叫 **[[partition-pruning|partition pruning]]**。因為係由 metadata 判斷，dry run 可以喺執行前準確話你知會掃幾多 bytes。\n\n三種 partition 方式：[!fact]\n\n- **時間欄**：按一個 `DATE`／`TIMESTAMP`／`DATETIME` 欄，granularity 可以係每小時、每日、每月、每年（`DATE` 欄冇每小時）。最常用。\n- **Ingestion time**：按 data 入表嘅時間，用偽 column `_PARTITIONTIME` filter。data 本身冇可靠時間欄時用。\n- **整數範圍**：按一個整數欄嘅區間（例如 `customer_id` 每 10 萬一段）。',
          en: "A [[partitioned-table|partitioned table]] is still one table logically, but each partition is stored separately. A filter such as `WHERE txn_date BETWEEN …` lets the engine open only the partitions it needs: this is **[[partition-pruning|partition pruning]]**. Because the decision comes from metadata, a dry run can tell you the exact bytes before execution.\n\nThree ways to partition: [!fact]\n\n- **Time-unit column**: on a `DATE` / `TIMESTAMP` / `DATETIME` column, at hourly, daily, monthly or yearly granularity (no hourly for `DATE`). The common case.\n- **Ingestion time**: by when the row arrived, filtered through the pseudo-column `_PARTITIONTIME`. For data with no reliable time column of its own.\n- **Integer range**: by ranges of an integer column (for example `customer_id` in bands of 100,000).",
        },
        analogy: {
          zh: '會計部嘅單據櫃，每個月一個抽屜。要搵 6 月嘅單，只開 6 月個抽屜，其餘 11 個掂都唔使掂。\n\n**類比唔啱嘅地方**：抽屜只係幫你搵得快；喺 BigQuery on-demand，冇開嘅抽屜係**唔使俾錢**。另外，如果你問「邊張單係星期二開嘅？」，每個抽屜都有星期二，partition 就幫唔到。',
          en: "The accounts department's filing cabinet, one drawer per month. To find June's invoices you open June's drawer and never touch the other eleven.\n\n**Where the analogy breaks**: a drawer only saves search time; on BigQuery on-demand, drawers you do not open are **not billed**. And if you ask \"which invoices were issued on a Tuesday?\", every drawer contains Tuesdays, so the partitioning cannot help.",
        },
        bridge: {
          zh: '你喺 Postgres 做過 `CREATE INDEX ON txns (created_at)`，等日期範圍 query 唔使 full table scan。BigQuery partition 解決同一個問題，但機制唔同：唔係一個指向每一行嘅 index，而係將 data 本身按日期物理分開，granularity 粗好多（一日一段），但管理成本近乎零，而且對幾十億行嘅表一樣有效。',
          en: 'In Postgres you have written `CREATE INDEX ON txns (created_at)` so that date-range queries avoid a full table scan. BigQuery partitioning solves the same problem by a different mechanism: not an index pointing at each row, but the data itself physically separated by date. It is far coarser (one segment per day) but costs almost nothing to maintain and works just as well on billions of rows.',
        },
        flow: {
          title: { zh: 'Partition pruning 點運作', en: 'How partition pruning works' },
          cols: [
            { nodes: [{ id: 'q', label: 'WHERE txn_date', sub: "BETWEEN '06-24' AND '06-30'", kind: 'analytics' }] },
            { label: { zh: 'Metadata（未讀 data）', en: 'Metadata (no data read)' }, nodes: [{ id: 'meta', label: { zh: 'Partition 清單', en: 'Partition list' }, sub: { zh: '181 個 → 揀 7 個', en: '181 → keep 7' }, kind: 'gov', note: { zh: 'Engine 由表嘅 metadata 知道每個 partition 嘅範圍，喺計劃階段已經剔走 174 個。Dry run 做到呢一步，所以估算係準確嘅。', en: 'The engine knows each partition\'s range from table metadata and discards 174 of them at planning time. A dry run reaches this step, which is why its estimate is exact.' } }] },
            { label: { zh: 'Storage', en: 'Storage' }, nodes: [
              { id: 'skip', label: { zh: '174 個 partition', en: '174 partitions' }, sub: { zh: '跳過，唔計錢', en: 'skipped, not billed' }, kind: 'neutral' },
              { id: 'read', label: { zh: '7 個 partition', en: '7 partitions' }, sub: { zh: '讀取，計錢', en: 'read and billed' }, kind: 'store' },
            ] },
            { nodes: [{ id: 'res', label: { zh: '結果', en: 'Result' }, kind: 'analytics' }] },
          ],
          edges: [{ from: 'q', to: 'meta' }, { from: 'meta', to: 'skip', dashed: true }, { from: 'meta', to: 'read', animated: true }, { from: 'read', to: 'res', animated: true }],
        },
        example: {
          zh: '[!illus] 一間支付公司嘅 `merchant_txns` 有 120 億行、半年 data。風控 dashboard 只睇最近 24 小時。未 partition：每次刷新掃晒半年。按日 partition 之後：每次只掃 1–2 個 partition，大約係原本嘅 1/90。唔使改 dashboard，只係改表。',
          en: "[!illus] A payment company's `merchant_txns` holds 12 billion rows over half a year. The risk dashboard looks only at the last 24 hours. Unpartitioned, every refresh scans all six months. Partitioned by day, each refresh scans one or two partitions, about 1/90 of before. The dashboard is unchanged; only the table changes.",
        },
        why: {
          zh: 'Partition 係 BigQuery 入面**投入最少、回報最大**嘅優化，亦係成本評估（FinOps assessment）入面最常見嘅發現：大表冇 partition，或者分咗區但 query 冇用到。佢仲帶嚟兩個管理上嘅好處：可以按 partition 設到期日（自動刪舊 data），同埋可以要求 query 一定要帶 partition 條件。',
          en: 'Partitioning is the **lowest-effort, highest-return** optimisation in BigQuery and the most common finding in a FinOps assessment: large tables with no partitioning, or partitioned tables whose queries never use it. It also brings two management benefits: expiration can be set per partition (old data deletes itself), and queries can be required to carry a partition filter.',
        },
        relates: [
          { label: 'require_partition_filter', note: { zh: '表選項。開咗之後，冇帶 partition 條件嘅 query 直接報錯，唔會靜靜雞全表 scan。', en: 'A table option. Once on, a query without a partition filter is rejected instead of silently scanning the whole table.' } },
          { label: { zh: 'Clustering', en: 'Clustering' }, note: { zh: '喺每個 partition 入面再排序，處理 partition 以外嘅 filter 欄。', en: 'Sorts within each partition to serve filters on other columns.' } },
          { label: { zh: 'Dry run', en: 'Dry run' }, note: { zh: 'Partition 表嘅 dry run 估算係準確嘅；clustering 表嘅 dry run 只係上限。', en: 'A dry run is exact for partition pruning and only an upper bound for clustering.' } },
        ],
        misconceptions: [
          { wrong: { zh: '「表分咗區，query 自然就平。」', en: '"Once the table is partitioned, queries are cheap."' }, right: { zh: '只有 `WHERE` 入面**直接**對住 partition 欄用常數 filter 先有用。冇條件、條件包喺 function 入面、或者同其他欄用 `OR` 連埋，都會全表 scan。', en: 'Only a `WHERE` that filters the partition column **directly** against constants helps. No filter, a filter wrapped in a function, or one joined to another column with `OR` all mean a full scan.' } },
          { wrong: { zh: '「partition 越細越好，按小時分最勁。」', en: '"Finer is better; partition by hour."' }, right: { zh: '每 張 table 上限 10,000 個 partition [!fact]：按小時分只裝到大約 416 日。partition 太細、每個得幾 MB，metadata 開銷大過得益。官方經驗：partition 平均 10 GB 以上先值得分；細過嘅考慮按月分或者只做 clustering。', en: 'A table holds at most 10,000 partitions [!fact]: hourly partitioning covers only about 416 days. Partitions of a few MB each cost more in metadata than they save. The documented guidance is to partition when partitions average 10 GB or more; below that, consider monthly partitions or clustering alone.' } },
          { wrong: { zh: '「可以同時按日期同地區 partition。」', en: '"I can partition by date and by region."' }, right: { zh: '只可以有**一個**partition 欄。[!fact] 第二個維度用 clustering 處理。', en: 'There is exactly **one** partitioning column. [!fact] A second dimension is handled by clustering.' } },
        ],
        levels: {
          l100: { zh: '將大表按日期切開。query 講明要邊幾日，BigQuery 就只讀嗰幾日、只收嗰幾日嘅錢。', en: 'Cut the big table up by date. When a query says which days it wants, BigQuery reads and bills only those days.' },
          l200: { zh: '揀 partition 欄嘅原則：揀**絕大部分 query 都會 filter**嘅嗰一欄，通常係 event 日期。granularity 以「每個 partition 有足夠 data」為準，日係預設選擇。開 `require_partition_filter` 做 guardrail。設 partition expiration 自動刪走過咗保留期嘅 data。Pruning 要求條件係「partition 欄 對 常數」；`DATE(ts_col) = \'…\'` 呢類官方支援嘅簡單 function 仍然可以 prune，但 `EXTRACT`、`FORMAT_DATE`、對 partition 欄做 compute、同子 query 或其他欄比較，全部會變全表 scan。[!fact]', en: "Choosing the column: pick the one that **nearly every query filters on**, usually the event date. Choose granularity so each partition holds enough data; daily is the default choice. Turn on `require_partition_filter` as a guardrail. Set partition expiration so data past retention deletes itself. Pruning needs a filter of the form partition column versus constant; simple supported functions such as `DATE(ts_col) = '…'` still prune, but `EXTRACT`, `FORMAT_DATE`, arithmetic on the partition column, and comparison with a subquery or another column all become full scans. [!fact]" },
          l300: { zh: '硬上限：每表 10,000 個 partition；單一 job 最多改 4,000 個 partition；每表每日 30,000 次 partition 修改。[!fact] 所以一次過回填十幾年嘅每日 partition 要分批。`require_partition_filter` 開咗之後，條件必須至少有一個**只**引用 partition 欄嘅 predicate；`WHERE part_col = x OR other = y` 唔合格，會報錯。[!fact] Ingestion-time partition 嘅陷阱：`_PARTITIONTIME` 係入表時間，遲到嘅 data 會落錯 partition，業務日期 query 就會漏數或者要掃多幾日。Streaming 入嚟嘅 data 會先留喺寫入緩衝，短時間內未必歸入最終 partition。[!assume] 改 partition 欄等於重建 張 table （CTAS 去新表再換名），大表要計劃停寫或者雙寫。', en: "Hard limits: 10,000 partitions per table; at most 4,000 partitions modified by one job; 30,000 partition modifications per table per day. [!fact] So backfilling more than a decade of daily partitions must be batched. With `require_partition_filter` on, the query needs at least one predicate that references **only** the partitioning column; `WHERE part_col = x OR other = y` does not qualify and errors. [!fact] The trap with ingestion-time partitioning: `_PARTITIONTIME` is arrival time, so late data lands in the wrong partition and business-date queries either miss rows or must scan extra days. Streamed rows sit in a write buffer first and may not be in their final partition for a short while. [!assume] Changing the partition column means rebuilding the table (CTAS into a new table, then swap), which on a large table needs a planned write freeze or dual writes." },
        },
        money: {
          google: { zh: '短期：partition 令每句 query 嘅 bytes scanned 大跌，on-demand 收入 real-time 減少。長期：bill 可預測、dashboard 快，客戶先會放心加多啲 user 同 workload。', en: 'Short term: partitioning collapses bytes scanned per query, and on-demand revenue drops at once. Long term: a predictable bill and fast dashboards are what make a customer comfortable adding users and workloads.' },
          partner: { zh: '「大表重新 partition」係典型嘅 FinOps 跟進項目：盤點 → 揀欄 → 重建表 → 改寫 downstream query → 驗證。按表數目同 downstream 複雜度報固 pricing。[!conv]', en: 'Re-partitioning large tables is the classic follow-on project after a FinOps assessment: inventory → choose columns → rebuild tables → rewrite downstream queries → validate. Priced as fixed fee by table count and downstream complexity. [!conv]' },
        },
        say: 'Partitioning splits a table by one column, usually the date, so a query that filters on that date only reads, and only pays for, the partitions it needs. The catch is that the filter has to be on the bare column: wrap it in a function like EXTRACT and BigQuery scans the whole table again.',
        check: {
          q: { zh: '表按 `txn_date`（DATE）每日 partition。邊句 query**會**做到 partition pruning？', en: 'A table is partitioned daily on `txn_date` (DATE). Which query **does** get partition pruning?' },
          options: [
            "WHERE FORMAT_DATE('%Y-%m', txn_date) = '2026-03'",
            'WHERE EXTRACT(YEAR FROM txn_date) = 2026',
            "WHERE txn_date >= '2026-03-01' AND txn_date < '2026-04-01'",
            "WHERE txn_date = '2026-03-01' OR channel = 'atm'",
          ],
          answer: 2,
          explain: { zh: '只有第三句係「partition 欄直接對常數」。頭兩句將 partition 欄包喺 function 入面；第四句用 `OR` 連咗另一欄，其他 partition 嘅行都可能符合，所以剔唔走任何 partition。', en: 'Only the third compares the bare partition column with constants. The first two wrap it in a function; the fourth joins another column with `OR`, so rows in any partition might match and nothing can be eliminated.' },
        },
      },
    },
    {
      t: 'code', lang: 'sql',
      code: `CREATE TABLE bank.transactions (
  txn_id BIGINT, account_id INT64, txn_ts TIMESTAMP, txn_date DATE,
  amount NUMERIC, direction STRING, channel STRING, category STRING,
  merchant_country STRING, is_flagged BOOL
)
PARTITION BY txn_date            -- one partition per day
CLUSTER BY account_id            -- sorted by account inside each day
OPTIONS (
  require_partition_filter = TRUE,   -- reject queries with no date filter
  partition_expiration_days = 2555   -- drop partitions older than ~7 years
);

-- Prunes: the partition column is compared directly with constants.
SELECT category, SUM(amount)
FROM bank.transactions
WHERE txn_date BETWEEN '2026-03-01' AND '2026-03-31'
GROUP BY category;

-- Does NOT prune: the column is wrapped in a function. Same answer, full-table bill.
SELECT category, SUM(amount)
FROM bank.transactions
WHERE EXTRACT(MONTH FROM txn_date) = 3
GROUP BY category;`,
      caption: { zh: '兩句 query 答案一樣（data 只有 2026 年）。分別只喺 bill：第一句讀 31 個 partition，第二句讀晒 181 個。', en: 'Both queries return the same answer (the data covers 2026 only). The difference is the bill: the first reads 31 partitions, the second all 181.' },
    },

    /* ------------------------------------------------------------ 2 */
    { t: 'h', id: 'clustering', text: { zh: '2. clustering （clustering）', en: '2. Clustering' } },
    {
      t: 'concept',
      c: {
        id: 'bq-clustering',
        title: { zh: 'Clustering 同 block pruning', en: 'Clustering and block pruning' },
        en: 'Clustering',
        oneLine: { zh: '將表（或者每個 partition）入面嘅行按一至四個欄**排序**storage；每個 block 記住自己嘅最小最大值，query 就可以跳過唔可能有結果嘅 block。', en: 'Store the rows of a table (or of each partition) **sorted** by one to four columns; each block records its min and max, so a query can skip blocks that cannot contain a match.' },
        plain: {
          zh: '[[clustered-table|clustering 表]]入面，data 按 clustering 欄嘅值排好，再切成一個個 block。每個 block 嘅 metadata 記住「我呢度 account_id 由 100000 到 104999」。查 `account_id = 104233` 嗰陣，engine 只開範圍包含呢個值嘅 block，其餘跳過，呢個叫 **[[block-pruning|block pruning]]**。\n\n同 partition 嘅分別：partition 係硬邊界（一日一段），適合低基數、人人都 filter 嘅欄；clustering 係排序，適合高基數嘅欄（戶口、客戶、merchant ID）。新 data 入嚟會打亂次序，BigQuery 喺背景自動重新 clustering，唔收費。[!fact]',
          en: "In a [[clustered-table|clustered table]] the data is sorted by the clustering columns and cut into blocks. Each block's metadata records, in effect, \"my account_id runs from 100000 to 104999\". For `account_id = 104233` the engine opens only the blocks whose range includes that value and skips the rest: this is **[[block-pruning|block pruning]]**.\n\nCompared with partitioning: a partition is a hard boundary (one segment per day) suited to a low-cardinality column everyone filters on; clustering is a sort order suited to high-cardinality columns (account, customer, merchant ID). New data disturbs the order, and BigQuery re-clusters automatically in the background at no charge. [!fact]",
        },
        analogy: {
          zh: '電話簿按姓氏排序，每頁頁頂印住「Chan – Cheung」。搵「Chow」唔使逐頁睇，只翻去頁頂範圍包含 Chow 嗰幾頁。\n\n**類比唔啱嘅地方**：電話簿印好就唔變；BigQuery 嘅表不停有新 data 加入，新 block 嘅範圍會同舊嘅重疊，所以要背景重新排序，排序未完成之前跳過嘅效果會差啲。另外電話簿畀你搵到「一行」；clustering 只可以縮窄到「幾個 block」。',
          en: "A phone book sorted by surname with \"Chan – Cheung\" printed at the top of each page. To find \"Chow\" you turn only to the pages whose header range includes it.\n\n**Where the analogy breaks**: a phone book never changes once printed; a BigQuery table keeps receiving data, new blocks overlap the ranges of old ones, so background re-sorting is needed and skipping is weaker until it catches up. And a phone book takes you to one line; clustering narrows only to a few blocks.",
        },
        bridge: {
          zh: '最接近你熟悉嘅嘢係 Postgres 嘅複合 index `(account_id, txn_ts)`：欄嘅次序好重要，query 要用到最左邊嗰欄先有用。Clustering 嘅 `CLUSTER BY a, b, c` 係同一條規則。分別係：index 係另外一份結構，指向每一行；clustering 係 data**本身**嘅排列，冇額外 storage，但亦只可以有一種排列。',
          en: 'The closest thing you know is a Postgres composite index `(account_id, txn_ts)`: column order matters and the query must use the leftmost column to benefit. `CLUSTER BY a, b, c` follows the same rule. The difference: an index is a separate structure pointing at each row; clustering is the arrangement of the data **itself**, with no extra storage but also only one possible arrangement.',
        },
        flow: {
          title: { zh: '未 clustering 同 clustering 之後：查 account_id = 104233', en: 'Unclustered versus clustered: looking for account_id = 104233' },
          cols: [
            { label: { zh: '未 clustering （按到達次序）', en: 'Unclustered (arrival order)' }, nodes: [
              { id: 'u1', label: 'Block 1', sub: 'min 100002 · max 199871', kind: 'store', note: { zh: '範圍包含 104233，要讀。', en: 'Range includes 104233: must be read.' } },
              { id: 'u2', label: 'Block 2', sub: 'min 100017 · max 199950', kind: 'store', note: { zh: '範圍包含 104233，要讀。', en: 'Range includes 104233: must be read.' } },
              { id: 'u3', label: 'Block 3', sub: 'min 100005 · max 199912', kind: 'store', note: { zh: '範圍包含 104233，要讀。', en: 'Range includes 104233: must be read.' } },
              { id: 'u4', label: 'Block 4', sub: 'min 100001 · max 199999', kind: 'store', note: { zh: '範圍包含 104233，要讀。', en: 'Range includes 104233: must be read.' } },
            ] },
            { nodes: [{ id: 'q', label: 'account_id', sub: '= 104233', kind: 'analytics' }] },
            { label: { zh: 'Clustering （按 account_id 排序）', en: 'Clustered (sorted by account_id)' }, nodes: [
              { id: 'c1', label: 'Block 1', sub: 'min 100001 · max 124998', kind: 'store', note: { zh: '104233 喺呢個範圍：只讀呢個 block。', en: '104233 falls in this range: the only block read.' } },
              { id: 'c2', label: 'Block 2', sub: 'min 125000 · max 149997', kind: 'neutral', note: { zh: '範圍唔包含，跳過，唔計錢。', en: 'Range excludes it: skipped and not billed.' } },
              { id: 'c3', label: 'Block 3', sub: 'min 150001 · max 174999', kind: 'neutral', note: { zh: '跳過。', en: 'Skipped.' } },
              { id: 'c4', label: 'Block 4', sub: 'min 175000 · max 199999', kind: 'neutral', note: { zh: '跳過。', en: 'Skipped.' } },
            ] },
          ],
          edges: [
            { from: 'q', to: 'u1', animated: true }, { from: 'q', to: 'u2', animated: true }, { from: 'q', to: 'u3', animated: true }, { from: 'q', to: 'u4', animated: true },
            { from: 'q', to: 'c1', animated: true }, { from: 'q', to: 'c2', dashed: true }, { from: 'q', to: 'c3', dashed: true }, { from: 'q', to: 'c4', dashed: true },
          ],
          caption: { zh: '示意數字。未 clustering 時每個 block 都乜嘢戶口都有，min／max 範圍闊到冇用；排序之後範圍唔重疊，四個 block 跳得走三個。', en: 'Illustrative numbers. Unclustered, every block holds a bit of every account, so min / max ranges are too wide to help; once sorted, ranges do not overlap and three of four blocks are skipped.' },
        },
        example: {
          zh: '[!illus] 銀行客戶服務系統要 real-time 顯示「呢個戶口最近 90 日嘅 transaction」。表按 `txn_date` partition、按 `account_id` clustering：partition 先將 181 日縮到 90 日，clustering 再喺每日入面只開包含呢個戶口嘅 block。喺上面嘅 simulator 揀「一個戶口，最近 7 日」，就係呢個組合。',
          en: '[!illus] A bank\'s customer service system must show "this account\'s transactions in the last 90 days" on demand. The table is partitioned on `txn_date` and clustered on `account_id`: partitioning cuts 181 days to 90, then clustering opens only the blocks holding this account within each day. In the simulator above, "one account, last 7 days" is this combination.',
        },
        why: {
          zh: 'Partition 只有一個欄。現實入面 query 仲會按客戶、merchant、產品、地區 filter，呢啲全部靠 clustering。佢對 join 同 `GROUP BY` clustering 欄都有幫助（相同嘅值已經放埋一齊）。而且設定成本低：一句 DDL，之後自動維護。',
          en: 'Partitioning gives you one column. Real queries also filter by customer, merchant, product and region, and all of that falls to clustering. It also helps joins and `GROUP BY` on the clustering columns (equal values already sit together). And it is cheap to set up: one line of DDL, maintained automatically thereafter.',
        },
        relates: [
          { label: { zh: 'Partition', en: 'Partitioning' }, note: { zh: '兩者可以一齊用，亦通常應該一齊用：partition 管日期，clustering 管其他。', en: 'They can and usually should be combined: partitioning handles the date, clustering the rest.' } },
          { label: { zh: 'LIMIT 同 clustering 表', en: 'LIMIT on clustered tables' }, note: { zh: 'Clustering 表上面，`LIMIT` 有機會令 engine 提早停止，billing bytes 可以細過估算；未 clustering 嘅表就完全冇呢回事。', en: 'On a clustered table `LIMIT` may let the engine stop early so billed bytes fall below the estimate; on a non-clustered table it never does.' } },
          { label: { zh: 'Dry run', en: 'Dry run' }, note: { zh: 'Clustering 嘅效果要執行先知，所以 dry run 只俾到上限，唔係準確數字。', en: 'The effect of clustering is known only at run time, so a dry run gives an upper bound, not an exact figure.' } },
        ],
        misconceptions: [
          { wrong: { zh: '「`CLUSTER BY a, b, c` 之後，單獨 filter c 都會快。」', en: '"After `CLUSTER BY a, b, c`, a filter on c alone is fast."' }, right: { zh: '次序係關鍵：data 先按 a 排，a 相同先按 b，再到 c。query 冇 filter a，c 嘅值就散落各 block，跳唔走幾多。將最常 filter、基數較高嘅欄放第一。', en: 'Order is decisive: data is sorted by a, then b within equal a, then c. Without a filter on a, values of c are spread across blocks and little is skipped. Put the most frequently filtered, higher-cardinality column first.' } },
          { wrong: { zh: '「Clustering 係 index，查一行即刻返。」', en: '"Clustering is an index; a single-row lookup returns instantly."' }, right: { zh: '佢縮窄到 block，唔係行。一次點查仍然係一個有固定開銷嘅分析 query。要毫秒級點查，嗰個係 Bigtable、Spanner、AlloyDB 嘅工作。', en: 'It narrows to blocks, not rows. A point lookup is still an analytical query with fixed overhead. Millisecond point reads are the job of Bigtable, Spanner or AlloyDB.' } },
          { wrong: { zh: '「細表都應該 clustering。」', en: '"Small tables should be clustered too."' }, right: { zh: '表或者 partition 細過大約 64 MB，clustering 幾乎冇得益。[!fact] 成 張 table 本身就得一兩個 block，冇嘢可以跳。', en: 'Below roughly 64 MB per table or partition, clustering brings almost nothing. [!fact] The table is only a block or two to begin with, so there is nothing to skip.' } },
        ],
        levels: {
          l100: { zh: '將表入面嘅 data 按常用嘅 filter 欄排好次序，BigQuery 就可以跳過大部分唔關事嘅 data。設定一次，之後自動維護。', en: 'Keep the data in the table sorted by the columns people filter on, and BigQuery can skip most of what is irrelevant. Set once, maintained automatically.' },
          l200: { zh: '最多 4 個 clustering 欄，次序有意義。[!fact] 揀欄：睇 `WHERE`、`JOIN` 同 `GROUP BY` 最常出現邊啲欄，最常用嘅放最前。partition vs clustering：需要執行前有準確成本估算、要按段設到期日、或者每段夠大（平均 10 GB 以上），用 partition；filter 欄基數高、或者 partition 會太碎，用 clustering；通常兩樣一齊用。自動重新 clustering 免費。', en: 'Up to 4 clustering columns, and order is meaningful. [!fact] To choose: see which columns appear most in `WHERE`, `JOIN` and `GROUP BY`, most used first. Partition versus cluster: partition when you need an exact pre-run cost estimate, per-segment expiration, or segments are large (10 GB or more on average); cluster when the filter column has high cardinality or partitions would be too fragmented; usually use both. Automatic re-clustering is free.' },
          l300: { zh: 'Dry run 對 clustering 表俾唔到準確成本 [!fact]，所以 `maximum_bytes_billed` 喺 clustering 表上面係按上限判斷，有機會擋咗一句其實好平嘅 query。寫入頻密嘅表，新 data 同已排序嘅 data 範圍重疊，重新 clustering 追上之前 pruning 效果會下降，表現係「同一句 query 今日掃多咗」。[!assume] filter 條件要係對 clustering 欄嘅直接比較先有效；同 partition 一樣，包喺 function 入面或者同另一欄比較會削弱甚至取消 pruning。[!assume] Capacity pricing 之下，clustering 慳嘅唔係 bill 上嘅 bytes，而係 slot-秒：同一池 slot 可以服務多啲 query。', en: 'A dry run cannot give an exact cost on a clustered table [!fact], so `maximum_bytes_billed` judges against the upper bound and may block a query that would in fact be cheap. On heavily written tables, new data overlaps the sorted ranges and pruning weakens until re-clustering catches up; the symptom is "the same query scanned more today". [!assume] Filters must compare the clustering column directly; as with partitioning, wrapping it in a function or comparing it with another column weakens or removes pruning. [!assume] Under capacity pricing clustering saves not billed bytes but slot-seconds: the same slot pool serves more queries.' },
        },
        money: {
          google: { zh: '同 partition 一樣：每句 query 收少咗，但令互動式應用（客戶服務 query、嵌入式分析）喺 BigQuery 上面行得通，開到新嘅 usage。', en: 'As with partitioning: less revenue per query, but it makes interactive applications (customer-service lookups, embedded analytics) viable on BigQuery, which opens new usage.' },
          partner: { zh: '揀 clustering 欄要讀真實嘅 query 記錄（邊啲欄最常出現喺 `WHERE`），呢個分析係 FinOps assessment 嘅標準 delivery 物。[!conv]', en: 'Choosing clustering columns means reading real query logs (which columns appear most in `WHERE`), and that analysis is a standard deliverable of a FinOps assessment. [!conv]' },
        },
        say: 'Clustering sorts the data inside a table by up to four columns, so BigQuery can skip the blocks whose value range cannot match the filter. I partition on the date everyone filters by and cluster on the high-cardinality columns like account or merchant ID, with the most-filtered column first, because the order matters.',
        check: {
          q: { zh: '表 `CLUSTER BY merchant_id, method`。邊句 query 由 clustering 得益最少？', en: 'A table is `CLUSTER BY merchant_id, method`. Which query benefits least from the clustering?' },
          options: [
            'WHERE merchant_id = 4411',
            "WHERE merchant_id = 4411 AND method = 'card'",
            "WHERE method = 'stablecoin'",
            'WHERE merchant_id IN (4411, 4412)',
          ],
          answer: 2,
          explain: { zh: 'Data 先按 `merchant_id` 排，`method` 只喺同一個 merchant 入面先有次序。單獨 filter `method`，每個 block 都可能有 stablecoin transaction，跳唔走幾多。', en: 'Data is sorted by `merchant_id` first; `method` is ordered only within one merchant. Filtering on `method` alone, any block may contain stablecoin transactions, so little is skipped.' },
        },
      },
    },
    {
      t: 'matrix',
      m: {
        title: { zh: 'Partition vs clustering', en: 'Partitioning versus clustering' },
        cols: [{ zh: '', en: '' }, { zh: 'Partition', en: 'Partitioning' }, { zh: 'Clustering', en: 'Clustering' }],
        rows: [
          { head: { zh: '機制', en: 'Mechanism' }, cells: [{ zh: '按一欄物理分段', en: 'Physical segments by one column' }, { zh: '段內按欄排序，block 帶 min／max', en: 'Sorted within segments; blocks carry min / max' }] },
          { head: { zh: '幾多欄', en: 'How many columns' }, cells: [{ zh: '1 個', en: 'One' }, { zh: '最多 4 個，次序有意義', en: 'Up to four; order matters' }] },
          { head: { zh: '適合嘅欄', en: 'Suits columns that are' }, cells: [{ zh: '日期／時間；低基數', en: 'Date / time; low cardinality' }, { zh: '高基數 ID；常用 filter、join、group 欄', en: 'High-cardinality IDs; common filter, join and group columns' }] },
          { head: { zh: '執行前知唔知成本', en: 'Cost known before running' }, cells: [{ zh: '知，dry run 準確', en: 'Yes, dry run is exact' }, { zh: '唔知，dry run 只係上限', en: 'No, dry run is an upper bound' }] },
          { head: { zh: '上限', en: 'Limits' }, cells: [{ zh: '每表 10,000 個 partition', en: '10,000 partitions per table' }, { zh: '4 個欄；細過約 64 MB 冇用', en: 'Four columns; little use below about 64 MB' }] },
          { head: { zh: '管理功能', en: 'Management features' }, cells: [{ zh: '按 partition 到期、強制 partition 條件、按 partition 載入／刪除', en: 'Per-partition expiration, mandatory filter, load / delete by partition' }, { zh: '背景自動重新 clustering，免費', en: 'Automatic background re-clustering, free' }] },
          { head: { zh: '最常見嘅失效原因', en: 'Most common way to waste it' }, cells: [{ zh: 'Function 包住 partition 欄；冇帶條件', en: 'Function around the column; no filter at all' }, { zh: '冇 filter 第一個 clustering 欄', en: 'No filter on the first clustering column' }] },
        ],
        caption: { zh: '數字來自官方文件（2026-12-12 查閱）。[!fact]', en: 'Figures from the official documentation (checked 2026-12-12). [!fact]' },
      },
    },

    /* ------------------------------------------------------------ 3 */
    { t: 'h', id: 'slots', text: { zh: '3. Slot 深入：reservation、baseline、autoscale', en: '3. Slots in depth: reservations, baseline, autoscale' } },
    {
      t: 'p',
      body: {
        zh: '上一章講咗 slot 係 compute 單位。用 capacity pricing 時，你要自己設計點樣租 slot。四個詞要分清：\n\n- **[[reservation|Reservation]]**：一池 slot，指派俾 organization、folder 或 project。\n- **[[baseline-slots|Baseline]]**：呢個池入面**長開**嘅 slot，24 小時俾錢，即刻可用。\n- **[[autoscaling-slots|Autoscale]]**：需求高過 baseline 時臨時加上去嘅 slot，用幾耐俾幾耐，上限係你設嘅 max。\n- **[[slot-commitment|Commitment]]**：承諾買 1 年或 3 年嘅 slot 換 discount，用嚟平啲咁俾 baseline。',
        en: 'The previous chapter introduced the slot as the unit of compute. On capacity pricing you design how slots are rented. Four words to keep apart:\n\n- **[[reservation|Reservation]]**: a pool of slots assigned to an organization, folder or project.\n- **[[baseline-slots|Baseline]]**: slots in that pool that are **always on**, paid around the clock and available instantly.\n- **[[autoscaling-slots|Autoscale]]**: slots added temporarily when demand exceeds the baseline, paid only while in use, up to the max you set.\n- **[[slot-commitment|Commitment]]**: a promise to buy slots for 1 or 3 years in exchange for a discount, used to pay less for the baseline.',
      },
    },
    { t: 'widget', id: 'bigquery/reservation', caption: { zh: '拉 baseline 同上限，睇每日成本、閒置同排隊點變。目標係搵「閒置少、排隊少、總數最低」嗰個位。', en: 'Drag the baseline and the ceiling and watch daily cost, idle capacity and queueing change. The goal is the point with little idle, little queueing and the lowest total.' } },
    {
      t: 'levels',
      l100: { zh: 'Baseline 係長租，平但用唔用都俾；autoscale 係散租，貴啲但用幾多俾幾多；上限係你嘅預算保險。', en: 'Baseline is the long lease: cheaper, but paid whether used or not. Autoscale is the short let: dearer, but paid only when used. The ceiling is your budget insurance.' },
      l200: { zh: '設計方法：由 `INFORMATION_SCHEMA.JOBS_TIMELINE` 攞過去幾個星期每個鐘嘅 slot usage，畫出需求曲線。Baseline 設喺「幾乎任何時候都用得晒」嘅水平，用 commitment 買；高峰交俾 autoscale；max 設喺你願意俾嘅上限。唔同性質嘅工作分開 reservation（例如 ETL、BI、ad hoc），等夜晚嘅 batch 唔會搶走朝早 dashboard 嘅 slot；閒置嘅 slot 會自動借俾同一個 administration project 下面其他 reservation。[!fact]', en: 'Method: pull hourly slot usage for the past few weeks from `INFORMATION_SCHEMA.JOBS_TIMELINE` and draw the demand curve. Set the baseline at the level that is busy almost all the time and buy it with a commitment; leave peaks to autoscale; set max at the most you are willing to pay. Separate workloads of different character into their own reservations (ETL, BI, ad hoc) so the nightly batch cannot take the morning dashboards\' slots; idle slots are lent automatically to other reservations under the same administration project. [!fact]' },
      l300: { zh: '數字同限制：[!fact]\n\n- Autoscaling 以 **50 個 slot** 為單位增減；按秒 billing，**最少計 1 分鐘**。**Fluid scaling**（2026-06-03 GA）取消咗呢個 1 分鐘最低收費。\n- Commitment 最少 50 個 slot、以 50 為單位、regional、可以喺 organization 內共享。\n- **Standard edition** 冇 baseline、冇 slot commitment，每個 reservation 最多 1,600 個 slot。\n- 閒置 slot 唔會跨 edition 借用。\n- Project cap（scheduling policy）2026-11-11 GA（Enterprise／Enterprise Plus），可以限制單一 project 喺共用 reservation 入面用幾多。\n- Console 入面「Capacity management」已經改名做「Workload management」（2026-06-30）。\n\n失敗模式：max 設得太低，朝早高峰全部排隊，user 覺得「搬咗去 Editions 之後慢咗」；baseline 設得太高，夜晚大量閒置，平均每 slot-hour 成本高過 on-demand；短而密嘅 query 喺有 1 分鐘最低收費時特別蝕（所以 fluid scaling 對 BI 類 workload 影響大）。[!conv]', en: 'Numbers and limits: [!fact]\n\n- Autoscaling moves in multiples of **50 slots**, billed per second with a **1-minute minimum**. **Fluid scaling** (GA 2026-06-03) removes that 1-minute minimum.\n- Commitments are at least 50 slots, in steps of 50, regional, and shareable across the organization.\n- **Standard edition** has no baseline and no slot commitments, and at most 1,600 slots per reservation.\n- Idle slots are not lent across editions.\n- Project caps (scheduling policies) went GA on 2026-11-11 (Enterprise / Enterprise Plus), limiting how much one project can take from a shared reservation.\n- The console\'s "Capacity management" was renamed "Workload management" (2026-06-30).\n\nFailure modes: max set too low, so the morning peak queues and users feel "it got slower after we moved to Editions"; baseline set too high, so nights are idle and the average cost per slot-hour exceeds on-demand; short, frequent queries lose badly under a 1-minute minimum (which is why fluid scaling matters most for BI-style workloads). [!conv]' },
    },

    /* ------------------------------------------------------------ 4 */
    { t: 'h', id: 'pricing', text: { zh: '4. On-demand 定 capacity（Editions）', en: '4. On-demand versus capacity (Editions)' } },
    {
      t: 'callout', kind: 'fact', title: { zh: '現行牌價（us-central1，美元，2026-12-12 查閱）', en: 'Current list prices (us-central1, USD, checked 2026-12-12)' },
      body: {
        zh: '來源：[BigQuery pricing](https://cloud.google.com/bigquery/pricing)。其他 region（包括香港、新加坡）價錢唔同，報價前要喺價目頁揀返啱嘅 region。下面全部係牌價，未計任何企業 discount。',
        en: 'Source: [BigQuery pricing](https://cloud.google.com/bigquery/pricing). Other regions (Hong Kong and Singapore included) are priced differently; select the right region on the pricing page before quoting. Everything below is list price, before any enterprise discount.',
      },
    },
    {
      t: 'matrix',
      m: {
        title: { zh: 'Compute', en: 'Compute' },
        cols: [{ zh: '模式', en: 'Model' }, { zh: '牌價', en: 'List price' }, { zh: '承諾價', en: 'Committed price' }, { zh: '要留意', en: 'Notes' }],
        rows: [
          { head: 'On-demand', cells: ['**$6.25 / TiB** scanned', { zh: '冇', en: 'None' }, { zh: '每月頭 1 TiB 免費。每個 project 最多 2,000 個併發 slot。SLA 99.99%。', en: 'First 1 TiB a month free. Up to 2,000 concurrent slots per project. SLA 99.99%.' }] },
          { head: 'Standard edition', cells: ['**$0.04 / slot-hour**', { zh: '冇 slot commitment。按消費額承諾嘅「BigQuery CUD」：$0.036（1 年）、$0.032（3 年）', en: 'No slot commitments. Spend-based "BigQuery CUD": $0.036 (1-yr), $0.032 (3-yr)' }, { zh: '每個 reservation 最多 1,600 slot。冇 BigQuery ML、BI Engine、row／column security、CMEK、materialized view 刷新。SLA 99.9%。', en: 'Max 1,600 slots per reservation. No BigQuery ML, BI Engine, row / column security, CMEK or materialized view refresh. SLA 99.9%.' }] },
          { head: 'Enterprise edition', cells: ['**$0.06 / slot-hour**', { zh: 'Resource CUD：$0.048（1 年，−20%）、$0.036（3 年，−40%）', en: 'Resource CUD: $0.048 (1-yr, −20%), $0.036 (3-yr, −40%)' }, { zh: '大部分企業嘅預設選擇：有 baseline、ML、security 功能、continuous query。SLA 99.99%。', en: 'The default for most enterprises: baseline, ML, security features, continuous queries. SLA 99.99%.' }] },
          { head: 'Enterprise Plus edition', cells: ['**$0.10 / slot-hour**', { zh: 'Resource CUD：$0.08（1 年）、$0.06（3 年）', en: 'Resource CUD: $0.08 (1-yr), $0.06 (3-yr)' }, { zh: '加 managed disaster recovery 同 Assured Workloads。受監管行業。', en: 'Adds managed disaster recovery and Assured Workloads. For regulated industries.' }] },
        ],
        highlight: 1,
        caption: { zh: '按秒 billing，最少 1 分鐘（fluid scaling 取消最低收費）。舊嘅 flat-rate 由 2023-07-05 起已經唔再賣。[!fact]', en: 'Billed per second with a 1-minute minimum (fluid scaling removes the minimum). The old flat-rate plans have not been sold since 2023-07-05. [!fact]' },
      },
    },
    {
      t: 'matrix',
      m: {
        title: { zh: 'Storage （每月頭 10 GiB 免費）', en: 'Storage (first 10 GiB a month free)' },
        cols: [{ zh: '類別', en: 'Type' }, { zh: '大約每 GiB 每月', en: 'Approx. per GiB-month' }, { zh: '點計', en: 'What is counted' }],
        rows: [
          { head: 'Active logical', cells: ['≈ $0.023', { zh: '未 compression bytes。Time travel 同 fail-safe 免費。', en: 'Uncompressed bytes. Time travel and fail-safe are free.' }] },
          { head: 'Long-term logical', cells: ['≈ $0.016', { zh: '連續 90 日冇改過嘅表／partition 自動轉。', en: 'Applies automatically to a table or partition unmodified for 90 days.' }] },
          { head: 'Active physical', cells: ['≈ $0.040', { zh: 'Compression 後 bytes。Time travel 同 fail-safe **要俾錢**。', en: 'Compressed bytes. Time travel and fail-safe **are billed**.' }] },
          { head: 'Long-term physical', cells: ['≈ $0.020', { zh: '同上，90 日冇改過。', en: 'As above, unmodified for 90 days.' }] },
        ],
        caption: { zh: '價目頁列嘅係每小時 unit price，呢度乘 730 小時換算。Logical 定 physical 按 dataset 揀。打和 compression 比大約 1.7×（active）：compression 得好過呢個數，physical 平啲。[!fact] 入數：batch load 免費；Storage Write API $0.025／GiB（每月頭 2 TiB 免費）。', en: 'The pricing page lists hourly rates, converted here at 730 hours. Logical or physical is chosen per dataset. The break-even compression ratio is about 1.7× (active): compress better than that and physical is cheaper. [!fact] Ingestion: batch load free; Storage Write API $0.025 per GiB (first 2 TiB a month free).' },
      },
    },
    { t: 'widget', id: 'bigquery/pricing-calc', caption: { zh: '輸入你估計嘅工作量，睇兩種模式嘅月費同打和點。下面可以展開 storage billing 比較。', en: 'Enter an estimated workload to see monthly cost under each model and the break-even. The storage comparison opens below it.' } },
    {
      t: 'steps',
      items: [
        { title: { zh: '記住一個換算', en: 'Remember one conversion' }, body: { zh: 'Enterprise 一個 slot 開足一個月 = 730 h × $0.06 = **$43.80** ≈ on-demand 掃 **7 TiB**。所以 100 個 slot 24×7 ≈ $4,380 ≈ 每月 700 TiB。呢個係心算打和點嘅錨。', en: 'One Enterprise slot running a full month = 730 h × $0.06 = **$43.80** ≈ **7 TiB** scanned on-demand. So 100 slots around the clock ≈ $4,380 ≈ 700 TiB a month. This is the anchor for break-even mental arithmetic.' } },
        { title: { zh: '問啱條問題：一個 slot-hour 處理到幾多 TiB？', en: 'Ask the right question: how many TiB does one slot-hour process?' }, body: { zh: 'On-demand 每 TiB 一口價，唔理 query 有幾複雜。所以**掃得多但計得簡單**（大表上面嘅簡單 aggregation）用 capacity 抵；**掃得少但計得重**（細 data 上面嘅複雜 join、BigQuery ML training）用 on-demand 抵。[!conv] 由 `INFORMATION_SCHEMA.JOBS` 攞 `total_bytes_billed` 同 `total_slot_ms` 就計到你自己 workload 嘅比率。', en: 'On-demand charges one price per TiB however complex the query. So workloads that **scan a lot but compute simply** (plain aggregates over huge tables) favour capacity; those that **scan little but compute heavily** (complex joins on small data, BigQuery ML training) favour on-demand. [!conv] `total_bytes_billed` and `total_slot_ms` in `INFORMATION_SCHEMA.JOBS` give the ratio for your own workload.' } },
        { title: { zh: '睇使用率，唔好只睇 unit price', en: 'Look at utilisation, not just the unit price' }, body: { zh: 'Commitment 係 24×7 俾錢。Enterprise 1 年承諾（−20%）要每日忙過 19.2 個鐘先抵過純 autoscale；3 年（−40%）要忙過 14.4 個鐘。所以 commitment 只應該買「長期都用得晒」嗰一截 baseline。', en: 'A commitment is paid 24×7. An Enterprise 1-year commitment (−20%) only beats pure autoscale above 19.2 busy hours a day; a 3-year one (−40%) above 14.4 hours. Buy commitments only for the slice of baseline that is always in use.' } },
        { title: { zh: '錢以外嘅理由', en: 'Reasons other than price' }, body: { zh: '揀 capacity 嘅理由唔止平：**可預測**（max slots 就係預算上限，on-demand 冇上限）、**隔離**（重要工作有保證嘅 slot）、**功能**（continuous query 要 Enterprise；managed DR 要 Enterprise Plus）。揀 on-demand 嘅理由：零管理、usage 細或者好唔穩定、每個 project 最多 2,000 個 slot 嘅爆發力唔使預先買。', en: 'Capacity is not chosen only for price: **predictability** (max slots is a budget ceiling, on-demand has none), **isolation** (guaranteed slots for critical work), and **features** (continuous queries need Enterprise; managed DR needs Enterprise Plus). Reasons for on-demand: zero administration, small or very spiky usage, and bursts of up to 2,000 slots per project without buying ahead.' } },
        { title: { zh: '可以混合', en: 'You can mix' }, body: { zh: '唔係全公司二揀一。pricing 模式跟 project：指派咗 reservation 嘅 project 用 capacity，其餘照用 on-demand。常見做法：穩定嘅 ETL 同 BI 用 reservation，analyst 嘅 ad hoc 探索留喺 on-demand 加每日配額。', en: 'It is not one choice for the whole company. The pricing model follows the project: projects assigned to a reservation use capacity, the rest stay on-demand. A common pattern: steady ETL and BI on reservations, analyst ad hoc exploration on on-demand with daily quotas.' } },
      ],
    },
    {
      t: 'callout', kind: 'warn', title: { zh: '由 on-demand 轉 Editions 最常見嘅兩個失望', en: 'The two commonest disappointments when moving from on-demand to Editions' },
      body: {
        zh: '1. **慢咗**：on-demand 默默俾緊你最多 2,000 個 slot 嘅爆發力。轉去一個 max 500 嘅 reservation，朝早高峰自然慢。要用真實嘅 slot usage 嚟定 max，唔好用「平均」。\n1. **冇平到**：寫得差嘅 query 喺 on-demand 浪費 bytes，喺 Editions 一樣浪費 slot-hour。唔先做 partition、clustering 同 query 優化就轉模式，只係換咗個計數單位。',
        en: "1. **It got slower**: on-demand was quietly giving you bursts of up to 2,000 slots. Move to a reservation with max 500 and the morning peak naturally slows. Size max from real slot usage, never from the average.\n1. **It did not get cheaper**: a badly written query wastes bytes on on-demand and wastes slot-hours on Editions just the same. Switching model without first fixing partitioning, clustering and queries only changes the unit of measurement.",
      },
    },
    {
      t: 'levels',
      l100: { zh: '用得少或者唔穩定：按 bytes scanned 俾（on-demand）。用得多而穩定，或者要預算封頂：租 compute 力（Editions）。兩樣可以同時用。', en: 'Light or unpredictable use: pay by data scanned (on-demand). Heavy, steady use, or a need to cap the budget: rent compute (Editions). You can use both at once.' },
      l200: { zh: 'On-demand $6.25／TiB；Editions 按 slot-hour，$0.04／$0.06／$0.10，承諾有 discount。打和點視乎你嘅 workload 每 slot-hour 處理幾多 TiB，同埋 slot 嘅使用率。三個 edition 嘅分別主要係功能同 SLA，唔係效能：Standard 冇 ML、security 功能同 baseline；Enterprise 係主流；Enterprise Plus 加災備同 compliance。', en: 'On-demand is $6.25 per TiB; Editions charge per slot-hour at $0.04 / $0.06 / $0.10 with discounts for commitment. The break-even depends on how many TiB your workload processes per slot-hour and on slot utilisation. The editions differ mainly in features and SLA, not performance: Standard lacks ML, security features and baseline; Enterprise is the mainstream; Enterprise Plus adds disaster recovery and compliance.' },
      l300: { zh: '兩種 CUD 要分清：**resource CUD**（承諾 slot 數量，Enterprise 1 年 −20%、3 年 −40%）同新嘅按消費額承諾嘅 **「BigQuery CUD」**（大約 1 年 −10%、3 年 −20%，Standard 都用得）。[!fact] 兩者點樣疊加、同企業整體 committed spend 協議點互動，要睇客戶 contract，唔好憑空答。[!assume] storage：physical billing 嘅 unit price 係 logical 嘅大約 1.74 倍（active）但計嘅係 compression 後 bytes，而且 time travel／fail-safe 要另外俾；所以 compression 比高、少改動嘅表（日誌、event）轉 physical 通常慳好多，成日 `UPDATE`／`DELETE` 嘅表就未必。真實 compression 比由 `INFORMATION_SCHEMA.TABLE_STORAGE` 讀。US multi-region 嘅價錢 R1 研究冇分開核實，報價前要再睇。', en: 'Keep the two CUDs apart: the **resource CUD** (a committed slot count; Enterprise 1-yr −20%, 3-yr −40%) and the newer spend-based **"BigQuery CUD"** (about −10% for 1 year, −20% for 3, and available on Standard too). [!fact] How they stack, and how they interact with an enterprise-wide committed-spend agreement, depends on the customer\'s contract; do not answer that from thin air. [!assume] Storage: the physical rate is about 1.74 times the logical rate (active) but counts compressed bytes, and time travel / fail-safe are billed on top; so highly compressible, rarely modified tables (logs, events) usually save a lot on physical billing, while tables with frequent `UPDATE` / `DELETE` may not. Read real compression ratios from `INFORMATION_SCHEMA.TABLE_STORAGE`. US multi-region prices were not separately verified in the research for this course, so check before quoting.' },
    },

    /* ------------------------------------------------------------ 5 */
    { t: 'h', id: 'checklist', text: { zh: '5. query 成本優化清單', en: '5. Query cost optimisation checklist' } },
    {
      t: 'p',
      body: { zh: '分三類：**讀少啲**（技術）、**計少啲次**（architecture）、**設欄杆**（governance）。次序就係投入由少到多。', en: 'In three groups: **read less** (technique), **compute less often** (architecture), **put up guardrails** (governance). The order runs from least to most effort.' },
    },
    {
      t: 'cards', cols: 3,
      items: [
        { tag: { zh: '讀少啲', en: 'Read less' }, kind: 'transform', title: { zh: '只揀需要嘅欄', en: 'Select only the columns you need' }, body: { zh: '唔好 `SELECT *`。想剔走幾欄可以用 `SELECT * EXCEPT (…)`。`LIMIT` 喺未 clustering 嘅表唔慳錢。', en: 'No `SELECT *`. To drop a few columns use `SELECT * EXCEPT (…)`. `LIMIT` saves nothing on a non-clustered table.' } },
        { tag: { zh: '讀少啲', en: 'Read less' }, kind: 'transform', title: { zh: '一定帶 partition 條件', en: 'Always filter the partition' }, body: { zh: 'Partition 欄直接對常數。大表開 `require_partition_filter`。', en: 'Bare partition column against constants. Turn on `require_partition_filter` for large tables.' } },
        { tag: { zh: '讀少啲', en: 'Read less' }, kind: 'transform', title: { zh: 'Clustering', en: 'Cluster' }, body: { zh: '按最常 filter 嘅高基數欄 clustering，最多 4 個。', en: 'Cluster on the most-filtered high-cardinality columns, up to four.' } },
        { tag: { zh: '計少啲次', en: 'Compute less often' }, kind: 'analytics', title: { zh: '預先計好', en: 'Materialise' }, body: { zh: '重複出現嘅 aggregation 做成 materialized view 或者 scheduling 表，等 dashboard 讀細表。', en: 'Turn recurring aggregations into materialized views or scheduled tables so dashboards read small tables.' } },
        { tag: { zh: '計少啲次', en: 'Compute less often' }, kind: 'analytics', title: { zh: 'BI 唔好重複全表 scan', en: 'No repeated full scans from BI' }, body: { zh: '每張圖、每個 user、每次刷新都係一句 query。善用 24 小時結果 cache（query 字面要完全一樣）、BI Engine、或者 BI 工具自己嘅 aggregation 層。', en: 'Every chart, per user, per refresh, is a query. Use the 24-hour result cache (query text must be identical), BI Engine, or the BI tool\'s own aggregate layer.' } },
        { tag: { zh: '計少啲次', en: 'Compute less often' }, kind: 'analytics', title: { zh: '近似 function', en: 'Approximate functions' }, body: { zh: '`APPROX_COUNT_DISTINCT` 等用少好多 memory 同 slot 時間，誤差約 1%。留意：佢慳嘅係 **slot**，唔係 scan bytes，所以主要喺 capacity pricing 下慳錢；喺 on-demand 主要係快咗同唔容易爆資源。[!conv]', en: '`APPROX_COUNT_DISTINCT` and friends use far less memory and slot time at roughly 1% error. Note they save **slots**, not bytes scanned, so the saving is mainly under capacity pricing; on on-demand the gain is speed and fewer resource-exceeded failures. [!conv]' } },
        { tag: { zh: '設欄杆', en: 'Guardrails' }, kind: 'gov', title: { zh: 'Dry run', en: 'Dry run' }, body: { zh: '執行前免費估算 bytes scanned （console 右上角嘅 validator 就係）。partition 表準確，clustering 表係上限。', en: 'A free estimate of bytes before running (the validator in the console is exactly this). Exact for partitioned tables, an upper bound for clustered ones.' } },
        { tag: { zh: '設欄杆', en: 'Guardrails' }, kind: 'gov', title: 'Maximum bytes billed', body: { zh: '每句 query 設上限：估算超過就直接失敗，**唔收錢**。俾 BI 工具同 service account 嘅連線都應該設。', en: 'A per-query ceiling: if the estimate exceeds it the query fails **at no charge**. Set it on BI tool and service-account connections too.' } },
        { tag: { zh: '設欄杆', en: 'Guardrails' }, kind: 'gov', title: { zh: '自訂配額同預算', en: 'Custom quotas and budgets' }, body: { zh: '按 project 同按 user 設每日 bytes scanned 配額；設 budget 同警報；用 `INFORMATION_SCHEMA.JOBS` 每星期睇邊個、邊句 query 最貴。', en: 'Daily scan quotas per project and per user; budgets and alerts; a weekly review of who and which queries cost most from `INFORMATION_SCHEMA.JOBS`.' } },
      ],
    },
    {
      t: 'code', lang: 'sql',
      code: `-- FinOps starter: who spent what in the last 30 days (run in each region you use).
SELECT
  user_email,
  COUNT(*)                                                AS jobs,
  ROUND(SUM(total_bytes_billed) / POW(1024, 4), 2)        AS tib_billed,
  ROUND(SUM(total_bytes_billed) / POW(1024, 4) * 6.25, 2) AS on_demand_usd,   -- list price, us-central1
  ROUND(SUM(total_slot_ms) / 1000 / 3600, 1)              AS slot_hours
FROM \`region-asia-east2\`.INFORMATION_SCHEMA.JOBS
WHERE creation_time >= TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 30 DAY)
  AND job_type = 'QUERY'
  AND state = 'DONE'
GROUP BY user_email
ORDER BY tib_billed DESC
LIMIT 20;`,
      caption: { zh: '`tib_billed ÷ slot_hours` 就係上面講嘅「每 slot-hour 處理幾多 TiB」。大過約 0.0096（= $0.06 ÷ $6.25）代表呢個 user 嘅 workload 喺 Enterprise autoscale 會平過 on-demand（未計閒置同最低收費）。通常頭幾名係 service account（BI 工具、scheduling job），唔係人。', en: '`tib_billed ÷ slot_hours` is the "TiB per slot-hour" ratio discussed above. Above roughly 0.0096 (= $0.06 ÷ $6.25) this user\'s workload would cost less on Enterprise autoscale than on-demand (before idle time and minimums). The top rows are usually service accounts (BI tools, scheduled jobs), not people.' },
    },
    {
      t: 'code', lang: 'bash',
      code: `# Estimate before running: prints the bytes this query would process, runs nothing, costs nothing.
bq query --use_legacy_sql=false --dry_run \\
  'SELECT category, SUM(amount) FROM bank.transactions
   WHERE txn_date BETWEEN "2026-06-24" AND "2026-06-30" GROUP BY category'

# Hard ceiling: fail (free of charge) if the query would bill more than 10 GiB.
bq query --use_legacy_sql=false --maximum_bytes_billed=10737418240 \\
  'SELECT * FROM bank.transactions WHERE txn_date = "2026-06-30"'`,
      caption: { zh: '兩個每個 BigQuery user 都應該識嘅 flag。', en: 'Two flags every BigQuery user should know.' },
    },

    /* ------------------------------------------------------------ 6 */
    { t: 'h', id: 'matviews', text: { zh: '6. Materialized view、BI Engine、scheduling 表', en: '6. Materialized views, BI Engine, scheduled tables' } },
    {
      t: 'concept',
      c: {
        id: 'bq-materialized-view',
        title: { zh: 'Materialized view', en: 'Materialized view' },
        en: 'Materialized view',
        oneLine: { zh: '一個**預先計好並自動保持更新**嘅 query 結果。Dashboard 讀佢唔使每次重新 aggregation 幾十億行。', en: 'A query result that is **precomputed and kept up to date automatically**. A dashboard reading it no longer re-aggregates billions of rows each time.' },
        plain: {
          zh: '普通 view 只係一句 storage 起嘅 SQL，每次查都重新行。[[materialized-view|Materialized view]]（MV）將結果實際 storage 低，BigQuery 喺背景當原始表有變就**incremental 刷新**（只處理新變動，唔使全部重計）。[!fact]\n\n兩個令佢同「自己 scheduling 寫一張匯總表」唔同嘅特性：[!fact]\n\n- **結果永遠係最新**：query 時 BigQuery 讀 MV 已經計好嘅部分，再由原始表只讀未刷新嘅變動，兩者合併。\n- **[[smart-tuning|Smart tuning]]（自動改寫）**：user 照舊查原始表，如果 optimizer 見到有個 MV 答到，會自動改用 MV。Dashboard 同 SQL 一行都唔使改。',
          en: "A plain view is just stored SQL, re-run on every query. A [[materialized-view|materialized view]] (MV) actually stores the result, and BigQuery **refreshes it incrementally** in the background when the base table changes (processing only the changes, not recomputing everything). [!fact]\n\nTwo properties set it apart from a summary table you schedule yourself: [!fact]\n\n- **Results are always current**: at query time BigQuery reads the precomputed part from the MV and only the not-yet-refreshed changes from the base table, and combines them.\n- **[[smart-tuning|Smart tuning]] (automatic rewrite)**: users keep querying the base table; if the optimizer sees an MV that can answer, it uses the MV instead. Not one line of dashboard or SQL changes.",
        },
        analogy: {
          zh: '財務部嘅月結 report。老闆每次問「上個月每個產品賣幾多」，你唔會由第一張發票開始重新加，而係睇已經做好嘅月結表；今日新開嘅發票就另外加上去。\n\n**類比唔啱嘅地方**：月結表係人手定期做，中間會過時；MV 係系統自動 incremental 更新，而且 query 時會自動補返未結嘅部分。另一方面，月結表可以用任何邏輯；MV 只支援有限嘅 SQL。',
          en: "The finance team's month-end report. When the boss asks what each product sold last month, you do not re-add from the first invoice; you read the closed report and add today's new invoices on top.\n\n**Where the analogy breaks**: a month-end report is produced by hand on a schedule and goes stale in between; an MV is updated incrementally by the system and the query fills in the unclosed part automatically. On the other hand a month-end report can use any logic; an MV supports only restricted SQL.",
        },
        bridge: {
          zh: '好似你喺 LLM app 做嘅 cache：同一個昂貴嘅計算唔想每個 request 重做，所以預先計好存起。分別係 MV 嘅 cache 失效同更新由 database 負責（你最頭痛嗰部分），而且 smart tuning 等於 cache 對調用方完全透明。',
          en: 'It is like the caching you do in an LLM app: you do not want to redo an expensive computation per request, so you precompute and store it. The difference is that the database owns invalidation and refresh (the part that hurts most), and smart tuning makes the cache fully transparent to the caller.',
        },
        widget: 'bigquery/matview',
        example: {
          zh: '[!illus] 零售商嘅「每日每類別 sales 額」dashboard，200 個店長每朝開。原始表每次掃十幾 GiB；MV 只有幾千行。喺上面嘅 simulator 將 query 次數拉到 200，再將「舊 data 被改寫」拉高，睇打和點點郁。',
          en: '[!illus] A retailer\'s "daily sales by category" dashboard, opened by 200 store managers each morning. The base table costs a dozen GiB per query; the MV holds a few thousand rows. In the simulator above set queries to 200, then raise the rewrite share and watch the break-even move.',
        },
        why: {
          zh: 'BI workload 嘅 feature 係「同一個 aggregation，問好多次」。MV 將成本由「每次 query」搬去「每次 data 變動」，而 data 變動通常少好多。佢同時解決快同平，而且因為有 smart tuning，推行嘅阻力最細：唔使逐個 dashboard 改。',
          en: 'BI workloads are "the same aggregation, asked many times". An MV moves cost from per query to per data change, and data changes are usually far fewer. It delivers fast and cheap together, and thanks to smart tuning it has the least adoption friction: no dashboard-by-dashboard rewrite.',
        },
        relates: [
          { label: 'BI Engine', note: { zh: 'Memory 內加速層，同 MV 互補而唔係替代。', en: 'An in-memory acceleration layer, complementary to MVs rather than a substitute.' } },
          { label: { zh: 'Scheduling 表', en: 'Scheduled tables' }, note: { zh: 'MV 嘅 SQL 限制滿足唔到（複雜 join、window function）時嘅後備。', en: 'The fallback when the MV SQL restrictions cannot be met (complex joins, window functions).' } },
          { label: { zh: 'Partition 同 clustering', en: 'Partitioning and clustering' }, note: { zh: 'MV 本身都可以 partition clustering；原始表 partition 做得好，incremental 刷新先平。', en: 'An MV can itself be partitioned and clustered; good partitioning of the base table is what keeps incremental refresh cheap.' } },
        ],
        misconceptions: [
          { wrong: { zh: '「MV 係免費嘅加速。」', en: '"An MV is free acceleration."' }, right: { zh: '三樣都要錢：MV 嘅 storage、刷新嘅 compute （on-demand 按刷新處理嘅 bytes）、query （MV 嘅 bytes 加上要由原始表補讀嘅部分）。自動刷新入擁有 MV 嘅 project。[!fact]', en: 'Three things cost money: MV storage, refresh compute (on on-demand, the bytes processed by refresh) and queries (MV bytes plus whatever must be read from the base table). Automatic refresh is billed to the project that owns the view. [!fact]' } },
          { wrong: { zh: '「任何 SQL 都可以做成 MV。」', en: '"Any SQL can become an MV."' }, right: { zh: 'Incremental MV 只支援受限嘅 SQL 語法同有限嘅 aggregation function。[!fact] 複雜邏輯要用 non-incremental MV（每次全部重計，冇 smart tuning）或者 scheduling 表。', en: 'Incremental MVs support restricted SQL syntax and a limited set of aggregate functions. [!fact] Complex logic needs a non-incremental MV (full recompute each time, no smart tuning) or a scheduled table.' } },
          { wrong: { zh: '「Standard edition 都用得。」', en: '"It works on Standard edition."' }, right: { zh: 'Standard edition 唔可以建立或者刷新 MV。[!fact] 要 Enterprise 以上，或者 on-demand。', en: 'Standard edition cannot create or refresh MVs. [!fact] It takes Enterprise or above, or on-demand.' } },
        ],
        levels: {
          l100: { zh: '將成日問嘅匯總預先計好，系統自動保持更新。Dashboard 即刻快好多、平好多，而且唔使改。', en: 'Precompute the summaries people keep asking for and let the system keep them current. Dashboards get much faster and cheaper without being changed.' },
          l200: { zh: '適合：穩定嘅 aggregation （`SUM`／`COUNT`／`GROUP BY` 日期同維度）、讀多寫少。`max_staleness` 選項（30 分鐘至 3 日）容許 query 接受少少過時嘅結果，換取唔使每次補讀原始表，進一步慳錢。[!fact] 限制：每張原始表喺同一個 project 最多 100 個 MV，成個 organization 最多 500 個。[!fact]', en: 'Good fit: stable aggregations (`SUM` / `COUNT` / `GROUP BY` date and dimensions) on read-heavy data. The `max_staleness` option (30 minutes to 3 days) lets queries accept slightly stale results in exchange for not reading the base table each time, saving more. [!fact] Limits: at most 100 MVs per base table from one project and 500 across the organization. [!fact]' },
          l300: { zh: 'Smart tuning 只適用於 incremental MV。[!fact] 當原始表嘅變動有機會令 MV 失效，BigQuery 會直接讀原始表，即係你以為有 MV 保護，實際上俾緊全價；所以要用 `INFORMATION_SCHEMA.JOBS` 驗證 query 真係用咗 MV。[!fact] 原始表如果成日有 `UPDATE`／`DELETE` 或者舊 partition 被重寫，incremental 刷新嘅成本會急升（simulator 入面「舊 data 被改寫」嗰條 slider）。Non-incremental MV 用 `allow_non_incremental_definition` 開，支援更複雜嘅 SQL 但每次全量重計。[!fact] 設計原則：MV 嘅 granularity 要粗過原始表好多先值得；一個「按日 × 10 個維度」嘅 MV 行數可以同原始表差唔多，咁就冇意思。[!conv]', en: 'Smart tuning applies only to incremental MVs. [!fact] When base-table changes might invalidate the MV, BigQuery reads the base table directly, meaning you think the MV is protecting you while you are in fact paying full price; so verify from `INFORMATION_SCHEMA.JOBS` that queries really use the MV. [!fact] If the base table sees frequent `UPDATE` / `DELETE` or old partitions are rewritten, incremental refresh cost climbs steeply (the rewrite slider in the simulator). Non-incremental MVs are enabled with `allow_non_incremental_definition` and support more complex SQL at the price of a full recompute each time. [!fact] Design rule: an MV must be far coarser than its base table to be worth it; one keyed on day × 10 dimensions can have nearly as many rows as the base, which defeats the purpose. [!conv]' },
        },
        money: {
          google: { zh: 'MV 令每次 dashboard query 嘅收入大跌，但換嚟嘅係 BI user 數可以由幾十人擴到幾千人而 bill 唔爆。廣泛採用先係長期 consumption 嘅來源。', en: 'An MV slashes revenue per dashboard query, but in exchange BI can grow from dozens of users to thousands without the bill exploding. Broad adoption is where long-term consumption comes from.' },
          partner: { zh: '「semantic layer／aggregation 層設計」：搵出最常見嘅 query 模式、設計 MV 同匯總表、驗證 smart tuning 真係生效。通常同 Looker 或者 dashboard 項目綑綁。[!conv]', en: 'Semantic / aggregate layer design: find the commonest query patterns, design MVs and summary tables, and verify that smart tuning really fires. Usually bundled with a Looker or dashboard project. [!conv]' },
        },
        say: 'A materialized view precomputes an aggregation and BigQuery refreshes it incrementally, so a dashboard reads a few thousand rows instead of billions. The nice part is smart tuning: users keep querying the base table and the optimizer rewrites to the view automatically, so you get the saving without touching a single dashboard.',
        check: {
          q: { zh: '客戶為一張每晚全表 `DELETE` 再重新載入嘅表建咗 incremental MV，發現成本冇跌。最可能嘅原因？', en: 'A customer built an incremental MV on a table that is fully `DELETE`d and reloaded every night, and saw no cost reduction. The most likely reason?' },
          options: [
            { zh: 'MV 唔支援 `SUM`', en: 'MVs do not support `SUM`' },
            { zh: '每晚全表重寫令 MV 每次都要差唔多全部重計，incremental 刷新嘅好處消失', en: 'The nightly full rewrite forces a near-complete recompute each time, erasing the benefit of incremental refresh' },
            { zh: 'On-demand 之下 MV 永遠免費，所以冇得再跌', en: 'MVs are always free on on-demand, so there is nothing to save' },
            { zh: 'Dashboard 要改寫 SQL 先用到 MV', en: 'Dashboards must be rewritten to use the MV' },
          ],
          answer: 1,
          explain: { zh: 'Incremental 刷新嘅前提係「每次只有少部分 data 變動」。全表重寫等於每晚成個 MV 重計。解法係改載入方式（只追加或者只換受影響嘅 partition），或者接受用 scheduling 表每晚計一次。', en: 'Incremental refresh presupposes that only a small part of the data changes each time. A full rewrite means the whole MV is recomputed nightly. The fix is to change the load pattern (append only, or replace just the affected partitions), or accept a scheduled table computed once a night.' },
        },
      },
    },
    {
      t: 'matrix',
      m: {
        title: { zh: '三種「唔好每次重計」嘅方法', en: 'Three ways to stop recomputing every time' },
        cols: [{ zh: '', en: '' }, 'Materialized view', 'BI Engine', { zh: 'Scheduling 表（scheduled query／Dataform）', en: 'Scheduled table (scheduled query / Dataform)' }],
        rows: [
          { head: { zh: '係乜', en: 'What it is' }, cells: [{ zh: '預先計好、自動 incremental 刷新嘅 query 結果', en: 'A precomputed result, incrementally refreshed automatically' }, { zh: 'Memory 內分析服務：將常用 data cache 喺 memory，加速好多 SQL query [!fact]', en: 'An in-memory analysis service that caches frequently used data to accelerate many SQL queries [!fact]' }, { zh: '你自己定時行一句 SQL，結果寫入一張普通表', en: 'You run SQL on a schedule and write the result to an ordinary table' }] },
          { head: { zh: '新鮮度', en: 'Freshness' }, cells: [{ zh: '永遠最新（query 時補讀變動），或者按 `max_staleness`', en: 'Always current (changes read at query time), or per `max_staleness`' }, { zh: '跟原始表', en: 'Follows the base table' }, { zh: '兩次 scheduling 之間會過時', en: 'Stale between runs' }] },
          { head: { zh: 'User 要唔要改 query', en: 'Do users change their queries?' }, cells: [{ zh: '唔使（smart tuning 自動改寫）', en: 'No (smart tuning rewrites automatically)' }, { zh: '唔使：經 BigQuery API 嘅工具（Looker、Data Studio、Tableau、Power BI）直接受惠 [!fact]', en: 'No: tools using the BigQuery API (Looker, Data Studio, Tableau, Power BI) benefit directly [!fact]' }, { zh: '要，dashboard 要指向新表', en: 'Yes, dashboards must point at the new table' }] },
          { head: { zh: 'SQL 限制', en: 'SQL restrictions' }, cells: [{ zh: '受限語法、有限 aggregation function', en: 'Restricted syntax, limited aggregate functions' }, { zh: '有：唔支援 external table、wildcard 表、row-level security 嘅表；join 同 window function 有條件；結果大過 1 GiB 唔加速 [!fact]', en: 'Yes: no external tables, wildcard tables or tables with row-level security; joins and window functions conditional; results over 1 GiB not accelerated [!fact]' }, { zh: '冇，任何 SQL 都得', en: 'None; any SQL works' }] },
          { head: { zh: '點收費', en: 'How it is charged' }, cells: [{ zh: 'Storage + 刷新 compute + query', en: 'Storage + refresh compute + queries' }, { zh: '按你喺某個 region reservation 嘅 capacity （reservation 大細）收費 [!fact]', en: 'For the capacity you reserve in a region (the reservation size) [!fact]' }, { zh: '每次 scheduling 嘅 compute + storage', en: 'Compute per scheduled run + storage' }] },
          { head: { zh: 'Edition', en: 'Edition' }, cells: [{ zh: 'Enterprise 以上或 on-demand', en: 'Enterprise and above, or on-demand' }, { zh: 'Enterprise 以上或 on-demand', en: 'Enterprise and above, or on-demand' }, { zh: '全部', en: 'All' }] },
          { head: { zh: '最啱', en: 'Best for' }, cells: [{ zh: '穩定、簡單嘅 aggregation，讀多寫少', en: 'Stable, simple aggregations on read-heavy data' }, { zh: '互動式 dashboard 要亞秒級反應', en: 'Interactive dashboards needing sub-second response' }, { zh: '複雜 transformation、多步驟 pipeline、可以接受每日／每小時更新', en: 'Complex transformations and multi-step pipelines where daily or hourly freshness is acceptable' }] },
        ],
        caption: { zh: '三樣唔互相排斥：常見組合係 scheduling 表做重型 transformation → MV 做常用 aggregation → BI Engine 加速最熱嘅 dashboard。BI Engine 嘅 unit price 請睇價目頁，呢度冇引用。', en: 'The three are not mutually exclusive: a common stack is scheduled tables for heavy transformation → MVs for common aggregations → BI Engine on the hottest dashboards. For BI Engine unit prices see the pricing page; none is quoted here.' },
      },
    },

    /* ------------------------------------------------------------ 7 */
    { t: 'h', id: 'money', text: { zh: '7. 邊個賺錢：partner 嘅收入池同 Google 嘅 consumption', en: '7. Who earns: partner revenue pools and Google consumption' } },
    {
      t: 'p',
      body: {
        zh: '呢章每一個槓桿都同時係三樣嘢：客戶嘅慳錢機會、partner 嘅服務項目、Google consumption 收入嘅變數。面試入面講得出呢三個角度同佢哋之間嘅張力，比背得出價錢重要。',
        en: 'Every lever in this chapter is three things at once: a saving for the customer, a services engagement for a partner, and a variable in Google\'s consumption revenue. In an interview, being able to state all three angles and the tension between them matters more than reciting prices.',
      },
    },
    {
      t: 'matrix',
      m: {
        title: { zh: '每個槓桿嘅三個角度', en: 'Three views of each lever' },
        cols: [{ zh: '槓桿', en: 'Lever' }, { zh: 'Partner 嘅服務', en: 'Partner service' }, { zh: '對 Google consumption 嘅短期影響', en: 'Short-term effect on Google consumption' }, { zh: '長期影響', en: 'Longer-term effect' }],
        rows: [
          { head: { zh: 'FinOps assessment', en: 'FinOps assessment' }, cells: [
            { zh: '2–4 星期固 pricing：分析 `INFORMATION_SCHEMA.JOBS`，搵出最貴嘅 query、表同 user，出一份有金額嘅優化清單。常用嚟打開客戶大門。[!conv]', en: '2–4 weeks, fixed price: analyse `INFORMATION_SCHEMA.JOBS`, find the costliest queries, tables and users, deliver a costed optimisation list. Often the door-opener. [!conv]' },
            { zh: '中性（只係診斷）', en: 'Neutral (diagnosis only)' },
            { zh: '建立信任；下一張 SOW 嘅來源', en: 'Builds trust; the source of the next SOW' },
          ] },
          { head: { zh: '重新 partition／clustering', en: 'Re-partitioning / clustering' }, cells: [
            { zh: '按表數目報價嘅改造項目：重建表、改寫 downstream SQL、驗證。[!conv]', en: 'A remediation project priced by table count: rebuild tables, rewrite downstream SQL, validate. [!conv]' },
            { zh: '**跌**：受影響 query 嘅 bytes scanned 可以跌一至兩個數量級', en: '**Down**: bytes scanned by the affected queries can fall by one to two orders of magnitude' },
            { zh: 'Bill 可預測，客戶肯加 workload [!assume]', en: 'A predictable bill makes the customer willing to add workloads [!assume]' },
          ] },
          { head: { zh: 'Reservation 設計', en: 'Reservation design' }, cells: [
            { zh: 'Consultant 項目：slot usage 建模、reservation 結構、baseline／autoscale／commitment 建議；之後可以做持續嘅 managed FinOps 月費服務。[!conv]', en: 'Advisory: model slot usage, design the reservation structure, recommend baseline / autoscale / commitment; then a recurring managed-FinOps retainer. [!conv]' },
            { zh: '視乎情況：可能跌（由 on-demand 轉 capacity 慳咗），但 commitment 令收入**更穩定**', en: 'Depends: may fall (savings from moving on-demand to capacity), but a commitment makes revenue **more predictable**' },
            { zh: '1–3 年承諾 = 客戶留低；承諾咗嘅 capacity 會鼓勵佢哋搬多啲 workload 入嚟用盡佢 [!assume]', en: 'A 1–3 year commitment = retention; committed capacity encourages moving more workloads in to use it up [!assume]' },
          ] },
          { head: { zh: 'MV／aggregation 層', en: 'MVs / aggregate layer' }, cells: [
            { zh: '同 BI／Looker 項目綑綁嘅設計工作。[!conv]', en: 'Design work bundled with a BI / Looker project. [!conv]' },
            { zh: '**跌**：每次 dashboard query 收入大減', en: '**Down**: revenue per dashboard query drops sharply' },
            { zh: 'BI user 可以大幅增加；storage 同刷新仍然係 consumption', en: 'BI users can grow substantially; storage and refresh are still consumption' },
          ] },
          { head: { zh: '成本 guardrail 同 chargeback', en: 'Cost guardrails and chargeback' }, cells: [
            { zh: 'Governance 項目：配額、預算、標籤、按部門分攤 report。[!conv]', en: 'Governance project: quotas, budgets, labels, per-department chargeback reporting. [!conv]' },
            { zh: '輕微跌（擋走失控 query）', en: 'Slightly down (runaway queries are stopped)' },
            { zh: '各部門見到自己嘅帳，先肯自己出預算擴大使用 [!assume]', en: 'Departments that can see their own bill are willing to fund their own expansion [!assume]' },
          ] },
        ],
        caption: { zh: '服務形態同影響方向係行業慣例同推斷，唔係 Google 嘅官方說法或者 partner 計劃條款。', en: 'Service shapes and directions of effect are industry convention and inference, not official Google statements or partner-programme terms.' },
      },
    },
    {
      t: 'callout', kind: 'assume', title: { zh: '老實講嗰個張力', en: 'The tension, stated honestly' },
      body: {
        zh: '優化會令客戶嘅 BigQuery bill**短期下跌**。對以 consumption 量為目標嘅雲 vendor sales 團隊，同埋以 consumption 量計獎勵嘅 partner 嚟講，呢個係真實嘅利益衝突，唔好扮冇。\n\n但反方向嘅風險更大：一個 bill 失控嘅客戶會做三件事：凍結新項目、開始評估 Snowflake 或 Databricks、喺管理層面前將 BigQuery 標籤為「貴」。呢三樣任何一樣嘅 consumption 損失都大過優化慳走嗰部分。\n\n所以成熟嘅講法唔係「我哋幫你慳錢」，亦唔係「我哋幫你用多啲」，而係：**將浪費咗嘅 consumption 變成有產出嘅 consumption**。慳返嚟嘅預算要有去處：下一個 workload、多啲 user、BigQuery ML 或者 Gemini 用例。Partner 做 FinOps 嗰陣應該同時帶住下一個用例嘅建議，令客戶、partner、Google 三方嘅數都計得掂。',
        en: "Optimisation makes the customer's BigQuery bill **fall in the short term**. For a cloud vendor's sales team measured on consumption, and for a partner rewarded on consumption, that is a real conflict of interest; do not pretend otherwise.\n\nThe risk in the other direction is larger. A customer with a runaway bill does three things: freezes new projects, starts evaluating Snowflake or Databricks, and labels BigQuery \"expensive\" in front of the executive team. Any one of those loses more consumption than optimisation removes.\n\nSo the mature framing is neither \"we will cut your bill\" nor \"we will help you use more\", but: **turn wasted consumption into productive consumption**. The budget saved needs a destination: the next workload, more users, a BigQuery ML or Gemini use case. A partner running FinOps should arrive with the next use case in hand, so the numbers work for the customer, the partner and Google.",
      },
    },
    {
      t: 'say', audience: { zh: '對 CFO：BigQuery 嘅成本點控制', en: 'To a CFO: how BigQuery cost is controlled' },
      en: "There are two ways to pay for BigQuery compute: by the data each query scans, or by renting a fixed pool of compute. Scan pricing costs nothing when idle but has no ceiling; a reserved pool gives you a hard monthly cap and a discount if you commit for one or three years. Most of our clients end up with both: a committed baseline for the steady workloads, autoscaling for peaks, and per-team quotas so each business unit sees and owns its own spend.",
      zh: 'BigQuery compute 有兩種俾錢方法：按每句 query scan 嘅 data，或者租一池固定嘅 compute 力。按 scan 計，冇人用就零成本，但冇上限；reservation 池有硬性月度上限，承諾一年或三年仲有 discount。我哋大部分客戶最後兩樣都用：穩定嘅工作用承諾咗嘅 baseline，高峰用 autoscale，再加每個團隊嘅配額，等每個業務部門睇到並且負責自己嘅開支。',
    },
    {
      t: 'say', audience: { zh: '面試：optimisation 同 consumption 嘅矛盾', en: 'Interview: the optimisation versus consumption tension' },
      en: "I don't see cost optimisation as working against consumption. A customer whose bill is unpredictable stops expanding and starts taking calls from competitors. When a partner partitions the big tables and puts the right reservation in place, the bill drops for a quarter, but the customer now trusts the platform, and that is when the second and third workloads arrive. My job is to make sure the partner brings the next use case to the same meeting where they present the savings.",
      zh: '我唔覺得成本優化同 consumption 係對立。bill 唔可預測嘅客戶會停止擴張，並且開始聽 competitor 講嘢。Partner 幫佢將大表 partition、設好 reservation，bill 會跌一個季度，但客戶開始信任個 platform，第二、第三個 workload 就係呢個時候嚟。我嘅工作係確保 partner 喺匯報慳咗幾多嘅同一個會議，帶埋下一個用例。',
    },

    {
      t: 'quiz', id: 'quiz:bigquery/performance-cost', title: { zh: '應用題（包括三條估算題）', en: 'Application questions (three involve estimation)' },
      questions: [
        {
          q: { zh: '估算：一張 2 TiB 嘅表，10 欄（假設每欄一樣大），按日 partition，有 100 日 data （每日一樣多），未 clustering。query 揀 2 欄（其中一欄係 partition 日期），`WHERE txn_date BETWEEN` 最近 10 日。大約掃幾多？', en: 'Estimate: a 2 TiB table with 10 equally sized columns, partitioned daily, holding 100 equal days, not clustered. A query selects 2 columns (one is the partition date) with `WHERE txn_date BETWEEN` the last 10 days. Roughly how much is scanned?' },
          options: [{ zh: '2 TiB（約 $12.50）', en: '2 TiB (about $12.50)' }, { zh: '0.4 TiB（約 $2.50）', en: '0.4 TiB (about $2.50)' }, { zh: '0.2 TiB（約 $1.25）', en: '0.2 TiB (about $1.25)' }, { zh: '0.04 TiB，約 41 GiB（約 $0.25）', en: '0.04 TiB, about 41 GiB (about $0.25)' }],
          answer: 3,
          explain: { zh: '2 TiB × 2/10（欄）× 10/100（partition）= 0.04 TiB ≈ 41 GiB。0.04 × $6.25 = $0.25。兩個因子相乘：欄揀少咗慳 5 倍，partition 再慳 10 倍。', en: '2 TiB × 2/10 (columns) × 10/100 (partitions) = 0.04 TiB ≈ 41 GiB. 0.04 × $6.25 = $0.25. The two factors multiply: column selection saves 5×, partitioning another 10×.' },
        },
        {
          q: { zh: '估算：同一 張 table、同樣揀 2 欄，但條件寫成 `WHERE FORMAT_DATE(\'%Y-%m\', txn_date) = \'2026-06\'`。大約掃幾多？', en: "Estimate: same table, same 2 columns, but the filter is written `WHERE FORMAT_DATE('%Y-%m', txn_date) = '2026-06'`. Roughly how much is scanned?" },
          options: [{ zh: '0.04 TiB，同上一題一樣', en: '0.04 TiB, same as before' }, { zh: '大約 0.12 TiB（只讀 6 月嗰 30 日）', en: 'About 0.12 TiB (only the 30 days of June)' }, { zh: '0.4 TiB（約 $2.50）', en: '0.4 TiB (about $2.50)' }, { zh: '2 TiB（約 $12.50）', en: '2 TiB (about $12.50)' }],
          answer: 2,
          explain: { zh: 'Partition 欄包咗喺 `FORMAT_DATE` 入面，pruning 失效，100 個 partition 全部要讀。但 columnar 仍然有效，只讀 2 欄：2 TiB × 2/10 = 0.4 TiB，$2.50。唔係 2 TiB，因為冇 `SELECT *`。改寫成 `txn_date >= \'2026-06-01\' AND txn_date < \'2026-07-01\'` 就得返 pruning。', en: "The partition column is wrapped in `FORMAT_DATE`, so pruning fails and all 100 partitions are read. Columnar storage still applies, so only 2 columns: 2 TiB × 2/10 = 0.4 TiB, $2.50. Not 2 TiB, because there is no `SELECT *`. Rewrite as `txn_date >= '2026-06-01' AND txn_date < '2026-07-01'` and pruning returns." },
        },
        {
          q: { zh: '估算：一張 10 TiB 嘅 event 表，50 欄（每欄一樣大），按日 partition，有 365 日 data。一個 dashboard 嘅 query 讀 6 欄、最近 30 日，每日被刷新 500 次。On-demand 每月大約幾多錢？', en: 'Estimate: a 10 TiB events table with 50 equally sized columns, partitioned daily over 365 days. A dashboard query reads 6 columns over the last 30 days and is refreshed 500 times a day. Roughly what does on-demand cost per month?' },
          options: [{ zh: '大約 $60', en: 'About $60' }, { zh: '大約 $900', en: 'About $900' }, { zh: '大約 $9,200', en: 'About $9,200' }, { zh: '大約 $94,000', en: 'About $94,000' }],
          answer: 2,
          explain: { zh: '每次：10 TiB × 6/50 × 30/365 ≈ 0.099 TiB ≈ 101 GiB，即 $0.62。每月 500 × 30 = 15,000 次 → 約 $9,200。單次睇落好平，乘埋頻率先係問題。呢個正正係 materialized view 或者匯總表嘅場景：預先按日 aggregation 之後，每次 query 讀嘅 data 細幾個數量級。', en: 'Per run: 10 TiB × 6/50 × 30/365 ≈ 0.099 TiB ≈ 101 GiB, or $0.62. Per month 500 × 30 = 15,000 runs → about $9,200. One run looks cheap; frequency is the problem. This is exactly the case for a materialized view or summary table: pre-aggregated by day, each query reads orders of magnitude less.' },
        },
        {
          q: { zh: '客戶每月 on-demand 掃 400 TiB。有人建議轉 Enterprise edition，估計繁忙時要 500 個 slot、每日忙 6 個鐘、純 autoscale。牌價計邊個平？', en: 'A customer scans 400 TiB a month on on-demand. Someone proposes Enterprise edition, estimating 500 slots while busy, 6 busy hours a day, pure autoscale. At list price, which is cheaper?' },
          options: [
            { zh: 'Enterprise：約 $1,800 對 $2,500', en: 'Enterprise: about $1,800 versus $2,500' },
            { zh: 'On-demand：約 $2,500 對 Enterprise 約 $5,400', en: 'On-demand: about $2,500 versus about $5,400 for Enterprise' },
            { zh: '一樣', en: 'They are equal' },
            { zh: '冇辦法比較，因為單位唔同', en: 'They cannot be compared because the units differ' },
          ],
          answer: 1,
          explain: { zh: 'On-demand：(400 − 1) × $6.25 ≈ $2,494。Enterprise autoscale：500 × 6 h × 30 日 × $0.06 = $5,400。呢個 workload「計得重、掃得少」，on-demand 抵好多。如果客戶想要嘅係預算上限，可以用 on-demand 加自訂配額，唔一定要轉 Editions。', en: 'On-demand: (400 − 1) × $6.25 ≈ $2,494. Enterprise autoscale: 500 × 6 h × 30 days × $0.06 = $5,400. This workload computes heavily relative to what it scans, so on-demand is far cheaper. If what the customer wants is a budget ceiling, on-demand with custom quotas may do; Editions is not the only route.' },
        },
        {
          q: { zh: '`pay.merchant_txns` 主要有兩類 query：(a) 風控睇某個 merchant 最近 30 日；(b) 財務按日期範圍匯總所有 merchant。點設計 張 table？', en: '`pay.merchant_txns` serves two main query types: (a) risk looks at one merchant over the last 30 days; (b) finance aggregates all merchants over a date range. How do you design the table?' },
          options: [
            { zh: '按 `merchant_id` 做整數範圍 partition，唔 clustering', en: 'Integer-range partition on `merchant_id`, no clustering' },
            { zh: '按 `txn_date` partition，按 `merchant_id` clustering', en: 'Partition on `txn_date`, cluster on `merchant_id`' },
            { zh: '唔 partition，按 `txn_date, merchant_id` clustering', en: 'No partitioning, cluster on `txn_date, merchant_id`' },
            { zh: '開兩張一樣嘅表，一張按日期 partition，一張按 merchant partition', en: 'Keep two identical tables, one partitioned by date and one by merchant' },
          ],
          answer: 1,
          explain: { zh: '兩類 query 都有日期條件，所以日期做 partition （仲可以按 partition 設到期、dry run 有準確估算）。`merchant_id` 係高基數，交俾 clustering，query (a) 兩樣都用到。只 clustering 都做到一部分效果，但失去 partition 嘅管理功能同準確成本估算；replication 兩 張 table 係加倍 storage 同維護。', en: 'Both query types filter on date, so date is the partition (which also gives per-partition expiration and exact dry-run estimates). `merchant_id` is high-cardinality and goes to clustering; query (a) benefits from both. Clustering alone gets part of the effect but loses partition management and exact cost estimates; duplicating the table doubles storage and maintenance.' },
        },
        {
          q: { zh: '客戶由 on-demand 轉咗去一個 baseline 0、max 400 slot 嘅 Enterprise reservation。bill 跌咗，但 user 投訴朝早 9 點 dashboard 慢咗好多。最可能嘅原因同第一步？', en: 'A customer moved from on-demand to an Enterprise reservation with baseline 0 and max 400 slots. The bill fell, but users complain dashboards are much slower at 9 am. The likeliest cause and first step?' },
          options: [
            { zh: 'Enterprise edition 嘅 slot 慢過 on-demand；轉返 Standard', en: 'Enterprise slots are slower than on-demand ones; switch to Standard' },
            { zh: '以前 on-demand 高峰時借緊遠多過 400 個 slot；睇 slot usage 時間線，再決定加 max、加 baseline，定係用 MV 減工作量', en: 'On-demand was lending far more than 400 slots at peak; look at the slot usage timeline, then decide between raising max, adding a baseline, or cutting work with MVs' },
            { zh: 'Reservation 唔支援 dashboard query', en: 'Reservations do not support dashboard queries' },
            { zh: 'Data 喺 transformation 期間損壞咗', en: 'Data was corrupted during the switch' },
          ],
          answer: 1,
          explain: { zh: 'On-demand 每個 project 可以爆到 2,000 個 slot。Max 400 等於將高峰 compute 力斬咗一大截，query 要排隊。Slot 本身冇分快慢。解法要睇 data：加 max（貴啲）、加少少 baseline 減少 scale-up latency，或者從源頭減少每句 query 嘅工作量。', en: 'On-demand can burst to 2,000 slots per project. A max of 400 cuts peak compute sharply, so queries queue. Slots themselves are not faster or slower. The fix depends on the data: raise max (costs more), add some baseline to reduce scale-up delay, or reduce the work per query at source.' },
        },
        {
          q: { zh: 'Partner 做完 FinOps 項目，客戶 BigQuery 月費由 $80K 跌到 $45K。Google 嘅客戶經理唔開心。作為 partner 管理者，最有建設性嘅做法係？', en: 'A partner finishes a FinOps engagement and the customer\'s monthly BigQuery bill falls from $80K to $45K. The Google account manager is unhappy. As the partner manager, what is the most constructive move?' },
          options: [
            { zh: '叫 partner 以後唔好再做成本優化', en: 'Tell the partner to stop doing cost optimisation' },
            { zh: '同 partner 同客戶經理一齊，將慳返嘅預算同客戶信任 conversion 成下一個 workload 嘅計劃（例如新 data source、更多 BI user、ML 用例），並考慮用 commitment 鎖定 baseline', en: 'Work with the partner and the account manager to turn the freed budget and customer trust into a plan for the next workload (new data sources, more BI users, an ML use case), and consider locking the baseline with a commitment' },
            { zh: '建議客戶熄咗 partition，等 usage 回升', en: 'Suggest the customer turn partitioning off so usage recovers' },
            { zh: '乜都唔做，consumption 自然會返嚟', en: 'Do nothing; consumption will come back by itself' },
          ],
          answer: 1,
          explain: { zh: '浪費咗嘅 consumption 唔係健康嘅收入，遲早會變成流失風險。成熟嘅做法係將優化定位為擴張嘅前奏：客戶而家信個 platform，有預算空間，正係提出下一個用例同承諾方案嘅時機。呢個係 inference 同行業慣例，唔係 Google 嘅官方流程。[!assume]', en: 'Wasted consumption is not healthy revenue; sooner or later it becomes churn risk. The mature move positions optimisation as the prelude to expansion: the customer now trusts the platform and has budget headroom, which is the moment to propose the next use case and a commitment. This is reasoning and industry convention, not an official Google process. [!assume]' },
        },
      ],
    },
    {
      t: 'sources',
      items: [
        { label: 'BigQuery pricing (compute, storage, ingestion; us-central1 list prices)', url: 'https://cloud.google.com/bigquery/pricing', date: D },
        { label: 'BigQuery editions (feature gates, SLAs, commitments)', url: 'https://docs.cloud.google.com/bigquery/docs/editions-intro', date: D },
        { label: 'Understand slots (scheduling, idle slot sharing, autoscaling increments)', url: 'https://docs.cloud.google.com/bigquery/docs/slots', date: D },
        { label: 'Introduction to partitioned tables', url: 'https://docs.cloud.google.com/bigquery/docs/partitioned-tables', date: D },
        { label: 'Query partitioned tables (what prunes, require partition filter)', url: 'https://docs.cloud.google.com/bigquery/docs/querying-partitioned-tables', date: D },
        { label: 'Introduction to clustered tables', url: 'https://docs.cloud.google.com/bigquery/docs/clustered-tables', date: D },
        { label: 'BigQuery quotas and limits (partitions, materialized views)', url: 'https://docs.cloud.google.com/bigquery/quotas', date: D },
        { label: 'Introduction to materialized views', url: 'https://docs.cloud.google.com/bigquery/docs/materialized-views-intro', date: D },
        { label: 'Introduction to BI Engine', url: 'https://docs.cloud.google.com/bigquery/docs/bi-engine-intro', date: D },
        { label: 'Using cached query results', url: 'https://docs.cloud.google.com/bigquery/docs/cached-results', date: D },
        { label: 'Estimate and control costs (dry run, maximum bytes billed, custom quotas)', url: 'https://docs.cloud.google.com/bigquery/docs/best-practices-costs', date: D },
        { label: 'BigQuery release notes (fluid scaling, project caps, Workload management rename)', url: 'https://docs.cloud.google.com/bigquery/docs/release-notes', date: D },
        { label: 'BigQuery resource hierarchy (reservations, administration project)', url: 'https://docs.cloud.google.com/bigquery/docs/resource-hierarchy', date: D },
      ],
    },
  ],
};
