import type { Chapter } from '../../types';

export const chapter: Chapter = {
  id: 'foundations/databases',
  title: { zh: 'Database：OLTP、OLAP、row-oriented columnar、SQL', en: 'Databases: OLTP, OLAP, row vs column, SQL' },
  summary: {
    zh: '點解一間公司要有兩類 database：一類服侍 App（營運），一類答問題（分析）。由磁碟上啲值點排開始解釋，再講 NoSQL 幾時先啱用，最後用銀行樣本表學 SQL。',
    en: 'Why a company needs two families of database: one that serves the app (operational) and one that answers questions (analytical). Explained from how values are laid out on disk, then when NoSQL is the right call, and finally SQL on sample bank tables.',
  },
  minutes: 40,
  outcomes: [
    { zh: '聽到一個 workload，憑四個訊號（掂幾多行、有冇寫、要幾快、幾多人同時）判斷係 OLTP、OLAP 定混合。', en: 'Hear a workload and classify it as OLTP, OLAP or mixed from four signals (rows touched, writes, latency, concurrency).' },
    { zh: '用「讀咗幾多個 block」解釋點解 row-oriented 啱 transaction、columnar 啱分析。', en: 'Explain with "blocks read" why row layout suits transactions and column layout suits analysis.' },
    { zh: '講得出 key-value、document、wide-column、graph 各自嘅 access 模式，同幾時應該留返喺 relational。', en: 'Name the access pattern behind key-value, document, wide-column and graph stores, and when to stay relational.' },
    { zh: '讀得明同寫得出有 JOIN、GROUP BY 同 window function 嘅 SQL。', en: 'Read and write SQL with JOIN, GROUP BY and window functions.' },
  ],
  blocks: [
    { t: 'p', body: {
      zh: '上一章話「storage」階段要按用途揀形狀。呢章解釋點解：同一張 transaction 表，**服侍 App** 同**答問題**係兩種相反嘅工作，冇一種磁碟佈局可以兩樣都做到最好。明咗呢一點，之後見到任何 database 產品，你都可以問返同一條問題：佢為邊種工作形狀而優化？',
      en: 'The previous chapter said the Storage stage is shaped by use. This chapter explains why: on the same transactions table, **serving the app** and **answering questions** are opposite kinds of work, and no single on-disk layout is best at both. Once that is clear, you can ask one question of any database product: which shape of work is it optimised for?',
    } },
    { t: 'callout', kind: 'bridge', body: {
      zh: '你個 App 後面嗰個 Postgres 就係一個 operational database （OLTP）。你試過喺生產庫跑一條 `COUNT(*) ... GROUP BY` 搞到 API 慢晒未？嗰一下就係 OLTP 同 OLAP 撞車。呢章成個內容，都係解釋嗰一下發生咩事，同埋業界點解決。',
      en: 'The Postgres behind your app is an operational (OLTP) database. Ever run a `COUNT(*) ... GROUP BY` on production and watched the API slow down? That moment is OLTP colliding with OLAP. This whole chapter explains what happened in that moment and how the industry solves it.',
    } },

    { t: 'h', id: 'operational', text: { zh: '4 · operational database', en: '4 · Operational databases' } },
    { t: 'concept', c: {
      id: 'operational-db',
      title: { zh: 'Operational database', en: 'Operational databases' },
      en: 'Operational database',
      oneLine: { zh: '企喺應用後面、real-time 記低同讀返業務狀態嘅 database：每次掂好少行，但要快、要啱、要頂得住好多人同時用。', en: 'The database behind an application that records and reads business state in real time: each request touches few rows but must be fast, correct and survive many concurrent users.' },
      plain: {
        zh: '佢嘅工作係**保持「而家」嘅狀態**：呢個戶口而家有幾多錢、呢張單而家去到邊。每個 request 係一個細小嘅[[transaction|transaction （transaction）]]：讀幾行、改幾行、一係全部成功一係全部取消（[[acid|ACID]]）。\n\n為咗做到呢樣，佢用**row-oriented storage**（一條紀錄嘅所有欄放埋一齊）、**[[index|index （index）]]**（唔使掃表就搵到某一行）、同埋 **write-ahead log**（先寫 log 後改 data，斷電都唔會甩數）。',
        en: 'Its job is to **hold the state of "now"**: what this account holds now, where this order is now. Each request is a small [[transaction|transaction]]: read a few rows, change a few rows, and either all of it succeeds or none does ([[acid|ACID]]).\n\nTo do that it uses **row storage** (all columns of a record kept together), **[[index|indexes]]** (find one row without scanning the table), and a **write-ahead log** (log first, change data second, so a power cut loses nothing).',
      },
      analogy: {
        zh: '似銀行櫃位。每個客辦一件細事（存錢、轉帳），櫃員要即刻搵到你個戶口、改好、畀收據，而且幾十個櫃位同時開。冇人會喺櫃位叫櫃員「幫我計全行上年所有按揭嘅平均利率」。\n\n**比喻喺邊度唔啱**：櫃員可以叫你等；database 唔可以，慢過幾百毫秒 App 就 timeout。而且櫃位之間唔會改同一本簿，database 嘅並發 transaction 會，所以要 lock 同 MVCC。',
        en: 'Think of a bank counter. Each customer does one small thing (deposit, transfer); the teller must find your account at once, change it, hand you a receipt, with dozens of counters open at the same time. Nobody asks a teller to "work out last year\'s average mortgage rate across the whole bank".\n\n**Where the analogy breaks**: a teller can ask you to wait; a database cannot, since past a few hundred milliseconds the app times out. And tellers do not write in the same book at once, whereas concurrent transactions do, hence locks and MVCC.',
      },
      bridge: {
        zh: '支付 ledger 嘅雙重記帳就係經典例子：扣 A 戶口、加 B 戶口、寫一行 transaction 紀錄，三樣要喺同一個 transaction 入面。你寫過 `BEGIN; UPDATE ...; UPDATE ...; INSERT ...; COMMIT;`，嗰個就係 OLTP。',
        en: 'Double-entry in a payments ledger is the classic case: debit account A, credit account B, write one transaction record, all three inside a single transaction. If you have written `BEGIN; UPDATE ...; UPDATE ...; INSERT ...; COMMIT;`, that is OLTP.',
      },
      flow: {
        title: { zh: '一個 operational database 同佢身邊嘅嘢', en: 'An operational database and what surrounds it' },
        cols: [
          { label: { zh: 'Request', en: 'Requests' }, nodes: [
            { id: 'app', label: { zh: '應用／API', en: 'App / API' }, sub: { zh: '上萬個並發 request', en: '10,000s of concurrent calls' }, kind: 'app', note: { zh: '每個 request 只關心一個客、一張單。query 係程式寫死嘅，形狀可以預計，所以可以預先起 index。', en: 'Each request cares about one customer, one order. The queries are coded in the application and predictable, so indexes can be built for them in advance.' } },
          ] },
          { label: { zh: '主庫', en: 'Primary' }, nodes: [
            { id: 'primary', label: { zh: '主庫（讀寫）', en: 'Primary (read-write)' }, sub: { zh: 'Row-oriented + index + log', en: 'rows + indexes + log' }, kind: 'store', note: { zh: '所有寫入都經呢度。傳統設計只有一個主庫，所以寫入能力嘅上限就係一部機嘅上限；要再大就要 sharding 或者 distributed database （第 5 章）。', en: 'All writes go here. The traditional design has one primary, so write capacity is capped by one machine; beyond that you need sharding or a distributed database (chapter 5).' } },
          ] },
          { label: { zh: 'Replica', en: 'Copies' }, nodes: [
            { id: 'replica', label: { zh: '讀 replica', en: 'Read replica' }, sub: { zh: '只讀，有 latency', en: 'read-only, lagging' }, kind: 'store', note: { zh: '抄主庫嘅 log 重播出嚟。用嚟分擔讀、做故障切換。通常係異步，所以會落後主庫少少（replication lag）。', en: 'Built by replaying the primary\'s log. Used to spread reads and for failover. Usually asynchronous, so it trails the primary slightly (replication lag).' } },
            { id: 'cdc', label: 'CDC', sub: { zh: '讀 log 抄變更', en: 'reads the log' }, kind: 'ingest', note: { zh: '同一條 log 亦可以餵去analytics platform：每一次 insert／update／delete 變成一個 event。', en: 'The same log can feed the analytical platform: every insert, update and delete becomes an event.' } },
          ] },
          { label: { zh: 'Downstream', en: 'Downstream' }, nodes: [
            { id: 'wh', label: { zh: 'analytics platform', en: 'Analytical platform' }, sub: { zh: '歷史 + 跨系統', en: 'history + cross-system' }, kind: 'analytics', note: { zh: '重型 query 喺呢度跑，唔掂主庫。下一節講。', en: 'Heavy queries run here and never touch the primary. See the next section.' } },
          ] },
        ],
        edges: [
          { from: 'app', to: 'primary', label: { zh: '細 transaction', en: 'small txns' }, animated: true },
          { from: 'primary', to: 'replica', label: 'log', dashed: true },
          { from: 'primary', to: 'cdc', label: 'log', dashed: true },
          { from: 'cdc', to: 'wh', animated: true },
        ],
      },
      example: {
        zh: '一間電子錢包 [!illus]：user 掃 QR 畀錢。database 要喺幾十毫秒內：檢查餘額夠唔夠、扣付款人、加收款人、寫 transaction 紀錄，四步一齊成功或者一齊失敗。農曆新年派利是嗰晚，每秒幾千筆同時發生。',
        en: 'An e-wallet [!illus]: a user scans a QR code to pay. Within tens of milliseconds the database must check the balance, debit the payer, credit the payee and write the transaction record, all four succeeding or failing together. On Lunar New Year\'s Eve thousands of these happen every second.',
      },
      why: {
        zh: '因為佢係業務本身：database 停，App 就停，收入就停。所以企業對 operational database 最關心嘅係**availability、正確性、latency**，而唔係 query 功能有幾花巧。呢個亦係點解 database migration 係最高風險嘅項目之一。',
        en: 'Because it is the business itself: if the database stops, the app stops and revenue stops. So what enterprises care about most in an operational database is **availability, correctness and latency**, not clever query features. It is also why database migration is among the riskiest projects there are.',
      },
      relates: [
        { label: 'OLTP', note: { zh: 'Operational database 處理嘅 workload 就叫 OLTP。前者係系統，後者係工作形狀。', en: 'The workload an operational database handles is called OLTP. One is the system, the other the shape of the work.' } },
        { label: 'ACID', note: { zh: 'Transaction 保證嘅四個屬性，第 5 章詳細講。', en: 'The four properties of transactional guarantees; covered in chapter 5.' }, href: '/gcp/foundations/distributed/' },
        { label: { zh: 'Google 產品', en: 'Google products' }, note: { zh: '模組 2 會見到 Cloud SQL、AlloyDB、Spanner、Bigtable、Firestore。', en: 'In Module 2 you will meet these as Cloud SQL, AlloyDB, Spanner, Bigtable and Firestore.' }, href: '/gcp/products/operational/' },
      ],
      misconceptions: [
        { wrong: { zh: '「operational database 即係 relational database。」', en: '"An operational database means a relational database."' }, right: { zh: '「營運」講嘅係用途，唔係 data model。Key-value、document、wide-column database 都係 operational database：一樣係服侍應用、逐筆讀寫、低 latency。', en: '"Operational" describes the purpose, not the data model. Key-value, document and wide-column databases are operational too: they serve applications with low-latency, record-level reads and writes.' } },
        { wrong: { zh: '「加多啲讀 replica 就可以喺上面跑分析。」', en: '"Add read replicas and run the analytics there."' }, right: { zh: 'Replica 保護到主庫，但佢仍然係 row-oriented storage：掃一億行計一欄，一樣要讀晒所有欄。佢解決咗「搶資源」，冇解決「佈局唔啱」。細規模得，大規模就慢同貴。', en: 'A replica protects the primary, but it is still row storage: summing one column over 100 million rows still reads every column. It solves contention, not the wrong layout. Fine at small scale, slow and costly at large scale.' } },
        { wrong: { zh: '「database 慢就加大部機。」', en: '"If the database is slow, get a bigger machine."' }, right: { zh: '讀可以靠 replica 分擔，但單主庫嘅**寫入**只可以垂直 scaling，而一部機有上限。去到嗰個位就要改 architecture （sharding 或 distributed SQL），代價係要重新設計 key 同 schema。', en: 'Reads can be spread over replicas, but **writes** on a single primary scale only vertically and one machine has a ceiling. Beyond it the architecture must change (sharding or distributed SQL), at the price of redesigning keys and schema.' } },
      ],
      levels: {
        l100: { zh: 'Operational database 係 App 嘅記憶：記住每個戶口、每張單而家嘅狀態。佢要快、要準、唔可以停，因為佢一停生意就停。', en: 'An operational database is the app\'s memory: the current state of every account and order. It must be fast, exact and always on, because when it stops the business stops.' },
        l200: {
          zh: '為咗「掂好少行、要好快、好多人同時」，佢作咗幾個設計決定：\n\n- **row-oriented storage**：一條紀錄嘅欄相鄰，一次 I/O 攞晒。\n- **Index**（通常係 B-tree）：由 key 幾步就行到目標行。每個 index 令讀快咗，但每次寫入要多更新一個結構。\n- **[[normalization|正規化（normalisation）]]**：每樣事實只存一次（客戶地址唔會抄入每張單），改一處就得，但讀嘅時候要 [[join|JOIN]]。\n- **transaction 同並發控制**：lock 或 MVCC 令同時改同一行嘅人唔會互相踩。\n\n trade-off：全部為「細而快」優化，所以**掃大量歷史**正正係佢最唔擅長。',
          en: 'To handle "few rows, very fast, many callers at once" it makes several design choices:\n\n- **Row storage**: a record\'s columns sit together and arrive in one I/O.\n- **Indexes** (usually B-trees): a few steps from a key to the target row. Each index speeds reads but adds a structure to update on every write.\n- **[[normalization|Normalisation]]**: each fact stored once (a customer address is not copied into every order), so one change suffices, at the cost of a [[join|JOIN]] on read.\n- **Transactions and concurrency control**: locks or MVCC keep concurrent writers to the same row from trampling each other.\n\nThe trade-off: everything is tuned for "small and fast", so **scanning large history** is exactly what it does worst.',
        },
        l300: {
          zh: '- **storage engine**：data 以固定大細嘅 page 儲（Postgres 預設 8 KB），buffer pool 喺 memory cache 熱 page。B-tree 查一行大約 3 至 4 層；工作集大過 memory 嗰陣，latency 會由 memory 速度跌落磁碟速度。\n- **WAL 同 durability**：commit 嘅成本主要係將 log 落盤（fsync）。replication、時間點還原、CDC 全部靠同一條 log。\n- **MVCC**：讀唔擋寫，但舊版本要清（Postgres 嘅 vacuum）；一條跑咗好耐嘅分析 query 會令舊版本清唔到，表會脹，呢個係喺 OLTP 庫跑 OLAP 嘅隱藏代價。\n- **連線**：每條連線食 memory，所以要 connection pool；serverless 應用好易將連線數打爆。\n- **故障模式**：lock 爭用同 deadlock、replication lag 令「寫完即讀」讀到舊數、failover 期間丟失未 replication 嘅 transaction （asynchronous replication RPO 大過零）、熱點 key。\n- **scaling 天花板**：單主庫 architecture 寫入唔可以 horizontal scaling；distributed SQL 用共識協議做到，但跨節點 transaction 會多咗 network 來回。',
          en: '- **Storage engine**: data lives in fixed-size pages (8 KB by default in Postgres) and a buffer pool caches hot pages in memory. A B-tree lookup is about 3 to 4 levels; once the working set outgrows memory, latency falls from memory speed to disk speed.\n- **WAL and durability**: the cost of a commit is mostly forcing the log to disk (fsync). Replication, point-in-time recovery and CDC all hang off that same log.\n- **MVCC**: readers do not block writers, but old row versions must be cleaned (vacuum in Postgres); a long-running analytical query holds back that cleanup and tables bloat, a hidden cost of running OLAP on an OLTP database.\n- **Connections**: each connection consumes memory, hence connection pools; serverless applications exhaust connection limits easily.\n- **Failure modes**: lock contention and deadlocks, replication lag causing stale read-after-write, losing unreplicated transactions on failover (asynchronous replication has an RPO above zero), hot keys.\n- **Scaling ceiling**: a single-primary architecture cannot scale writes horizontally; distributed SQL does so with consensus protocols, at the price of extra network round trips for cross-node transactions.',
        },
      },
      money: {
        google: { zh: 'Operational database 通常按**開住嘅 capacity**收費（vCPU、memory、storage，24 小時計），所以係穩定、黏性高嘅 consumption；搬一次好痛，所以客人好少走。[!conv]', en: 'Operational databases are usually billed on **provisioned capacity** (vCPU, memory, storage, around the clock), so the consumption is steady and sticky; moving is painful, so customers rarely leave. [!conv]' },
        partner: { zh: 'Database migration （Oracle、SQL Server、主機 Db2 轉去 open source 兼容 engine）係 SI 嘅大生意：評估、schema 同 stored procedure transformation、切換演練、之後嘅 managed service。風險高，所以 unit price 高。[!conv]', en: 'Database migration (Oracle, SQL Server, mainframe Db2 to open-source-compatible engines) is big business for SIs: assessment, schema and stored-procedure conversion, cutover rehearsals, then managed services. High risk, hence high rates. [!conv]' },
      },
      say: 'An operational database holds the current state of the business and is optimised for many small, concurrent transactions that must be correct in milliseconds. Everything about its design, row storage, indexes, the write-ahead log, serves that, which is exactly why it is the wrong place to scan three years of history.',
      check: {
        q: { zh: '一間券商嘅落盤系統喺開市頭五分鐘成日 timeout。調查發現同一時間風險部喺同一個 database 跑緊「全部客戶持倉集中度」report。最合理嘅根本解決方法係：', en: 'A broker\'s order-entry system keeps timing out in the first five minutes of trading. It turns out the risk team runs an "all-client position concentration" report on the same database at that time. The most sensible structural fix is:' },
        options: [
          { zh: '叫風險部改去收市後先跑', en: 'Ask risk to run it after the close' },
          { zh: '將個 database 升級去大一倍嘅機', en: 'Double the size of the database machine' },
          { zh: '將持倉 data 持續抄去分析型 database，report 喺嗰邊跑', en: 'Continuously replicate position data to an analytical database and run the report there' },
          { zh: '喺 report query 加 index', en: 'Add indexes for the report query' },
        ],
        answer: 2,
        explain: { zh: '改時間同加大機都係買時間；為全表 aggregation 加 index 幫助有限，仲會拖慢落盤嘅寫入。根本問題係兩種相反嘅工作形狀擠喺同一個 engine。將分析負載搬走係標準做法；風險部通常仲想要日內 data，所以要持續 replication 而唔係每晚抄。', en: 'Rescheduling and a bigger machine buy time; indexes help a whole-table aggregate little and slow order writes. The root problem is two opposite shapes of work in one engine. Moving the analytical load off is standard practice; risk will also want intraday data, so replicate continuously instead of nightly.' },
      },
    } },

    { t: 'h', id: 'analytical', text: { zh: '5 · 分析型 database', en: '5 · Analytical databases' } },
    { t: 'concept', c: {
      id: 'analytical-db',
      title: { zh: '分析型 database', en: 'Analytical databases' },
      en: 'Analytical database',
      oneLine: { zh: '為「一條 query 掃好多行、但只用幾欄、然後 aggregation」而設計嘅 database：columnar storage 加大量機器平行 compute。', en: 'A database designed for "one query scans many rows, uses few columns, then aggregates": columnar storage plus many machines working in parallel.' },
      plain: {
        zh: '佢裝嘅係**歷史同跨系統嘅 replica**，唔係業務嘅 real-time 狀態。問題通常係「幾多、邊個最多、趨勢點」：上季各地區收入、邊類 merchant 拒付率升緊。\n\n為咗答得快，佢做三件事：（1）**[[columnar-storage|columnar storage]]**，每欄分開放，只讀 query 提到嘅欄；（2）**平行處理（MPP）**，將一條 query 拆開畀幾十至幾千個 worker 同時做；（3）**跳過唔使讀嘅 data**，靠 partition 同每個 data 塊嘅最大最細值。data warehouse （data warehouse）就係以分析型 database 為核心嘅系統。',
        en: 'It holds **history and cross-system copies**, not the live state of the business. The questions are "how many, who most, what trend": last quarter\'s revenue by region, which merchant category has a rising chargeback rate.\n\nTo answer fast it does three things: (1) **[[columnar-storage|columnar storage]]**, each column kept separately so only the columns named in the query are read; (2) **massively parallel processing (MPP)**, splitting one query across tens to thousands of workers; (3) **skipping data that need not be read**, using partitions and per-block min/max values. A data warehouse is a system built around an analytical database.',
      },
      analogy: {
        zh: '如果 operational database 係櫃位，分析型 database 就係總行嘅 file 庫加一隊研究員。你問「過去三年邊區按揭壞帳最高」，一百個研究員每人攞一疊 file 同時數，最後夾埋答案。\n\n**比喻喺邊度唔啱**：研究員要讀成份 file；columnar engine 只抽每份 file 入面你問嗰一格，其餘睇都唔睇。',
        en: 'If the operational database is the counter, the analytical database is head office\'s archive plus a team of researchers. Ask "which district had the worst mortgage losses over three years" and a hundred researchers each take a stack of files, count at the same time and merge their answers.\n\n**Where the analogy breaks**: a researcher reads the whole file; a columnar engine pulls only the one box you asked about from every file and never looks at the rest.',
      },
      bridge: {
        zh: '你用過 pandas 或者 DuckDB 對住 Parquet 檔做 `groupby` 就已經用緊analytics engine。data warehouse 係同一個諗法放大幾個數量級：storage 喺物件 storage 上、compute 係一個按需要借用嘅 worker 池、多個 team 同時用。對比 vector store：vector store 為「搵最似嘅幾條」優化，data warehouse 為「將全部加埋」優化。',
        en: 'If you have run a pandas or DuckDB `groupby` over Parquet files, you have used an analytical engine. A warehouse is the same idea several orders of magnitude larger: storage on object storage, compute as a pool of workers borrowed on demand, many teams at once. Compare a vector store: it is optimised for "find the few most similar", a warehouse for "add up everything".',
      },
      flow: {
        title: { zh: '一條分析 query 點樣執行', en: 'How one analytical query runs' },
        cols: [
          { label: { zh: '問', en: 'Ask' }, nodes: [
            { id: 'q', label: 'SQL', sub: { zh: 'Analyst、BI、agent', en: 'analyst, BI, agent' }, kind: 'analytics', note: { zh: '例如：SELECT region, SUM(amount) FROM txns WHERE txn_date >= \'2026-01-01\' GROUP BY region。query 係即興嘅，事前估唔到，所以唔可以靠預先起 index。', en: 'For example: SELECT region, SUM(amount) FROM txns WHERE txn_date >= \'2026-01-01\' GROUP BY region. Queries are ad hoc and unpredictable, so the engine cannot rely on indexes prepared in advance.' } },
          ] },
          { label: { zh: '計劃 + storage', en: 'Plan + storage' }, nodes: [
            { id: 'plan', label: { zh: 'Query 優化器', en: 'Query planner' }, sub: { zh: '揀要讀乜', en: 'decides what to read' }, kind: 'transform', note: { zh: '決定讀邊啲 partition、邊啲欄，點樣拆成幾個階段。喺度已經剪走大部分 data：唔啱日期嘅 partition 成個跳過。', en: 'Decides which partitions and columns to read and how to split the work into stages. Most data is eliminated here: partitions outside the date range are skipped whole.' } },
            { id: 'store', label: { zh: 'Columnar file', en: 'Columnar files' }, sub: { zh: '同 compute 分開', en: 'separate from compute' }, kind: 'store', note: { zh: 'Data 以 compression 嘅 columnar 檔放喺平價嘅 distributed storage。storage 同 compute 分開 scaling、分開計錢：放低平，掃先貴。', en: 'Data sits as compressed columnar files on cheap distributed storage. Storage and compute scale and bill separately: keeping data is cheap, scanning it is what costs.' } },
          ] },
          { label: { zh: '掃', en: 'Scan' }, nodes: [
            { id: 'w1', label: 'Worker 1', sub: { zh: '讀 region、amount', en: 'reads region, amount' }, kind: 'transform', note: { zh: '每個 worker 讀一部分 data 塊，而且只讀需要嘅兩三欄，就地做 filter 同局部加總。', en: 'Each worker reads some of the data blocks, only the two or three needed columns, and filters and partially aggregates in place.' } },
            { id: 'w2', label: 'Worker 2', sub: '…', kind: 'transform' },
            { id: 'w3', label: 'Worker N', sub: { zh: '幾十至幾千個', en: 'tens to thousands' }, kind: 'transform', note: { zh: 'Data 大咗就加 worker，時間大致不變。呢個係 horizontal scaling。', en: 'When data grows, add workers and the time stays roughly flat. This is horizontal scaling.' } },
          ] },
          { label: { zh: '合', en: 'Merge' }, nodes: [
            { id: 'shuffle', label: { zh: 'Shuffle + aggregation', en: 'Shuffle + aggregate' }, sub: { zh: '同 key 送去同一處', en: 'same key, same place' }, kind: 'transform', note: { zh: '將同一個 region 嘅局部結果送去同一個 worker 加埋。JOIN 同 GROUP BY 都要 shuffle，佢通常係分析 query 最貴嘅一步，亦係 data 傾斜（一個 key 佔晒）出事嘅地方。', en: 'Partial results for the same region are sent to the same worker and combined. JOINs and GROUP BYs both need a shuffle; it is usually the most expensive step and where data skew (one key dominating) causes trouble.' } },
          ] },
        ],
        edges: [
          { from: 'q', to: 'plan' },
          { from: 'plan', to: 'w1' }, { from: 'plan', to: 'w2' }, { from: 'plan', to: 'w3' },
          { from: 'w1', to: 'shuffle', animated: true }, { from: 'w2', to: 'shuffle', animated: true }, { from: 'w3', to: 'shuffle', animated: true },
          { from: 'store', to: 'w1', dashed: true }, { from: 'store', to: 'w2', dashed: true }, { from: 'store', to: 'w3', dashed: true },
        ],
        caption: { zh: '示意圖：實線係工作分派同結果，虛線係 worker 由 storage 層讀 data。真實 engine 有多個 shuffle 階段。[!illus]', en: 'A sketch: solid lines are work being assigned and results returned, dashed lines are workers reading from storage. Real engines have several shuffle stages. [!illus]' },
      },
      example: {
        zh: '一間支付公司 [!illus] 每月要向每個 merchant 出結算報告，同時財務要睇「各國、各支付方式嘅手續費收入對比上年」。transaction 表有幾十億行、幾十欄。喺分析型 database，呢條 query 只讀 country、method、fee、date 四欄，一百幾個 worker 平行掃，十幾秒出結果。喺營運庫跑，要以小時計，仲會拖慢支付。',
        en: 'A payments company [!illus] issues a settlement report to every merchant monthly, while finance wants "fee income by country and payment method against last year". The transactions table has billions of rows and dozens of columns. In an analytical database the query reads four columns (country, method, fee, date), a hundred-odd workers scan in parallel and the answer arrives in seconds. On the operational database it would take hours and slow payments down.',
      },
      why: {
        zh: '因為管理層、財務、風控、監管同 AI training 全部都係問「成體」嘅問題。分析型 database 令呢啲問題可以即興問、幾秒答，而唔使每次搵 IT 寫程式抽數。佢亦係成間公司**唯一一個所有系統嘅數夾得埋**嘅地方。',
        en: 'Because management, finance, risk, regulators and AI training all ask questions about the whole. An analytical database lets those questions be asked ad hoc and answered in seconds without asking IT to write an extract each time. It is also the **one place where data from every system can be combined**.',
      },
      relates: [
        { label: { zh: 'Data warehouse、湖、lakehouse', en: 'Warehouse, lake, lakehouse' }, note: { zh: '分析型 engine 加唔同嘅 storage 擺法，第 3 章講。', en: 'An analytical engine with different storage arrangements; see chapter 3.' }, href: '/gcp/foundations/storage/' },
        { label: { zh: 'Columnar storage', en: 'Columnar storage' }, note: { zh: '佢快嘅物理原因。見第 7 節嘅互動圖。', en: 'The physical reason it is fast. See the interactive in section 7.' } },
        { label: { zh: 'Google 產品', en: 'Google products' }, note: { zh: '模組 2、3 會見到佢叫 BigQuery。', en: 'In Modules 2 and 3 you will meet this as BigQuery.' }, href: '/gcp/bigquery/basics/' },
      ],
      misconceptions: [
        { wrong: { zh: '「data warehouse 只係一個好大嘅 database。」', en: '"A data warehouse is just a very big database."' }, right: { zh: '唔係大細嘅分別，係**形狀**嘅分別：columnar、平行 scan、批量寫入。一個 10 GB 嘅 data warehouse 同一個 10 TB 嘅營運庫都好常見。', en: 'The difference is **shape**, not size: columnar, parallel scans, bulk writes. A 10 GB warehouse and a 10 TB operational database are both common.' } },
        { wrong: { zh: '「分析型 database 咁快，不如 App 直接讀佢。」', en: '"The analytical database is so fast, let the app read from it directly."' }, right: { zh: '佢快喺掃十億行，唔係攞一行。單行查找通常要幾百毫秒至幾秒，並發上限亦低過營運庫好多。要 serve App，就將結果推去營運庫或者 cache（reverse ETL）。', en: 'It is fast at scanning a billion rows, not at fetching one. A single-row lookup typically takes hundreds of milliseconds to seconds, and its concurrency ceiling is far below an operational database\'s. To serve an app, push the results to an operational store or a cache (reverse ETL).' } },
        { wrong: { zh: '「data 入咗倉就係 real-time 嘅。」', en: '"Once data is in the warehouse it is live."' }, right: { zh: '倉入面係 replica，新鮮度取決於 pipeline：每晚 batch 就遲一日，CDC 或 streaming 可以做到秒至分鐘級。「data 幾新」永遠要問。', en: 'The warehouse holds copies and freshness depends on the pipeline: a nightly batch is a day behind, CDC or streaming reaches seconds to minutes. Always ask "how fresh is this?".' } },
      ],
      levels: {
        l100: { zh: '分析型 database 係公司嘅「答問題機器」：將所有系統嘅歷史放埋一齊，等人可以幾秒內問到「上季邊度賺最多」呢類問題，而唔影響日常運作嘅系統。', en: 'An analytical database is the company\'s question-answering machine: history from every system in one place, so that "where did we earn most last quarter" is answered in seconds without touching the systems that run the business.' },
        l200: {
          zh: '三個機制同佢哋嘅 trade-off：\n\n- **columnar storage**：只讀需要嘅欄，compression 得好。代價：逐行更新同單行查找慢。\n- **MPP**：query 拆畀好多 worker。代價：每條 query 有固定嘅啟動同協調開銷，所以細 query 都要幾百毫秒；JOIN 要 shuffle。\n- **separation of storage and compute**：data 放喺平價 storage，compute 按需要開。代價：冇本地磁碟咁快，要靠 cache 同剪枝。\n\n所以最重要嘅調校手段唔係 index，而係**令 engine 讀少啲**：partition （partition，按日期分開）、clustering （clustering，相似嘅值排埋一齊）、預先 aggregation （materialized view）。',
          en: 'Three mechanisms and their trade-offs:\n\n- **Columnar storage**: read only the needed columns and compress well. Cost: row-by-row updates and single-row lookups are slow.\n- **MPP**: the query is split over many workers. Cost: each query has fixed start-up and coordination overhead, so even small queries take hundreds of milliseconds; JOINs need a shuffle.\n- **Separation of storage and compute**: data on cheap storage, compute started on demand. Cost: not as fast as local disk, so it relies on caching and pruning.\n\nSo the main tuning tool is not the index but **making the engine read less**: partitioning (splitting by date), clustering (keeping similar values together) and pre-aggregation (materialized views).',
        },
        l300: {
          zh: '- **跳過 data**：columnar 檔每個 data 塊記低每欄最大最細值（zone map）；`WHERE txn_date = ...` 可以唔打開就排除成個塊。所以 data 按乜排序直接決定 query 成本。\n- **vector 化執行**：一次處理一批幾千個值而唔係一行，令 CPU cache 同 SIMD 發揮作用。\n- **寫入 model**：columnar file 通常唔可以就地改。更新同刪除係寫新檔再標記舊檔（或者用 delta 再背景合併），所以高頻單行 DML 會有配額同效能問題；設計上預期成批載入或者 streaming 追加。\n- **並發同排隊**：compute 係共用池，同時幾百條重型 query 會排隊；互動式 dashboard 加 ad-hoc 加 scheduling job 要分開資源。\n- **成本模式**：一係按掃咗幾多 byte 計，一係按 compute capacity 乘時間計。`SELECT *` 喺 columnar engine 係真金白銀。\n- **故障模式**：data 傾斜令一個 worker 做死、JOIN 爆炸（多對多）、冇 partition filter 掃全表、細 file 太多。\n- **實例**：BigQuery 嘅 storage format Capacitor 用 run-length 同 dictionary 編碼，仲會重新排行嚟改善 compression；storage 同 compute 獨立 scaling。[!fact]',
          en: '- **Data skipping**: columnar files record per-block min and max for each column (zone maps); `WHERE txn_date = ...` can rule out a block without opening it. The sort order of the data therefore directly sets query cost.\n- **Vectorised execution**: processing batches of thousands of values at a time instead of one row lets CPU caches and SIMD do their work.\n- **Write model**: columnar files generally cannot be changed in place. Updates and deletes write new files and mark old ones (or write deltas merged in the background), so high-frequency single-row DML hits quotas and performance problems; the design expects bulk loads or streaming appends.\n- **Concurrency and queueing**: compute is a shared pool, and hundreds of heavy queries at once will queue; interactive dashboards, ad-hoc work and scheduled jobs need separate resources.\n- **Cost model**: either per byte scanned or per unit of compute capacity over time. `SELECT *` in a columnar engine is real money.\n- **Failure modes**: data skew that overloads one worker, exploding joins (many-to-many), full scans with no partition filter, too many small files.\n- **A real instance**: BigQuery\'s storage format, Capacitor, uses run-length and dictionary encodings and reorders rows to improve compression; storage and compute scale independently. [!fact]',
        },
      },
      money: {
        google: { zh: 'analytics platform 嘅收入跟**usage**走：儲咗幾多、query 掃咗幾多或者用咗幾多 compute 時間。所以 vendor 最想見到嘅係更多 data 落 platform、更多人同更多 AI workload 喺上面跑。[!conv]', en: 'An analytical platform earns on **usage**: bytes stored, bytes scanned or compute time consumed. So what the vendor wants most is more data landing on the platform and more people and AI workloads running on it. [!conv]' },
        partner: { zh: '舊 data warehouse migration （Teradata、Oracle Exadata、Netezza、on-prem Hadoop）、data 建模、成本優化（FinOps）同 BI 重建，係 SI 喺analytics platform 嘅主要工作。[!conv]', en: 'Legacy warehouse migration (Teradata, Oracle Exadata, Netezza, on-prem Hadoop), data modelling, cost optimisation (FinOps) and rebuilding BI are an SI\'s main lines of work on analytical platforms. [!conv]' },
      },
      say: 'An analytical database is built for the opposite job from an operational one: a small number of heavy questions over all of history. It gets its speed from reading only the columns a query needs and spreading the scan over many workers, and it gives up fast single-row reads and writes to get that.',
      check: {
        q: { zh: '一個產品經理想將 App 嘅「我嘅每月消費摘要」頁面直接每次開頁就查 data warehouse。你點建議？', en: 'A product manager wants the app\'s "my monthly spending summary" page to query the data warehouse directly on every page view. What do you advise?' },
        options: [
          { zh: '可以，data warehouse 掃十億行都係幾秒', en: 'Fine, the warehouse scans a billion rows in seconds' },
          { zh: '唔好。喺 data warehouse 每晚（或每小時）預先計好每個客嘅摘要，再推去營運庫或 cache 畀 App 按 key 讀', en: 'No. Precompute each customer\'s summary in the warehouse nightly (or hourly), then push it to an operational store or cache for the app to read by key' },
          { zh: '唔好。應該喺營運庫每次開頁 real-time aggregation 三年 transaction', en: 'No. Aggregate three years of transactions on the operational database at each page view' },
          { zh: '可以，但要加 index', en: 'Fine, but add an index' },
        ],
        answer: 1,
        explain: { zh: '呢個係「重型計算 + 高並發、低 latency serving」嘅混合型需求。標準解法係分工：OLAP 做重型 aggregation，結果搬去 OLTP 形狀嘅 storage serve。直接查倉會遇到 latency、並發同每次開頁都要畀錢嘅問題。', en: 'This is the hybrid need of "heavy computation plus high-concurrency, low-latency serving". The standard answer is a division of labour: OLAP does the heavy aggregation and the result moves to an OLTP-shaped store for serving. Querying the warehouse directly runs into latency, concurrency limits and a charge on every page view.' },
      },
    } },

    { t: 'h', id: 'oltp-olap', text: { zh: '6 · OLTP 對 OLAP', en: '6 · OLTP vs OLAP' } },
    { t: 'concept', c: {
      id: 'oltp-vs-olap',
      title: { zh: 'OLTP 對 OLAP', en: 'OLTP vs OLAP' },
      en: 'OLTP vs OLAP',
      oneLine: { zh: '兩種相反嘅工作形狀：[[oltp|OLTP]] 係好多個細 transaction，[[olap|OLAP]] 係少數幾條掃大量 data 嘅 query。', en: 'Two opposite shapes of work: [[oltp|OLTP]] is many small transactions; [[olap|OLAP]] is a few queries that each scan a great deal of data.' },
      plain: {
        zh: '**OLTP**（online transaction processing）：每個 request 掂幾行、有讀有寫、毫秒級、上萬個同時。**OLAP**（online analytical processing）：每條 query 掂幾百萬至幾十億行、幾乎只讀、秒至分鐘級、同時得幾十條。\n\n呢兩個字形容嘅係**workload**，唔係產品。判斷嘅時候睇四個訊號：每個 request 掂幾多行、有冇逐行改 data、可以等幾耐、同時幾多個 request。',
        en: '**OLTP** (online transaction processing): each request touches a few rows, reads and writes, takes milliseconds, with tens of thousands at once. **OLAP** (online analytical processing): each query touches millions to billions of rows, is almost read-only, takes seconds to minutes, with a few dozen at once.\n\nThe two terms describe a **workload**, not a product. To classify one, look at four signals: rows touched per request, whether individual rows are changed, how long the caller can wait, and how many requests run at once.',
      },
      analogy: {
        zh: 'OLTP 似便利店收銀：每單好細、好快、排長龍、錯唔得。OLAP 似年尾盤點：閂舖數晒全店嘅貨，做得慢但睇到全貌。你唔會叫收銀員一路收錢一路盤點。\n\n**比喻喺邊度唔啱**：盤點要閂舖；OLAP 唔使停業務，因為佢數嘅係抄出嚟嘅 replica。',
        en: 'OLTP is a convenience-store till: each sale is small and quick, the queue is long, and mistakes are not allowed. OLAP is the year-end stocktake: close the shop and count everything, slow but complete. You would not ask the cashier to do the stocktake while serving.\n\n**Where the analogy breaks**: a stocktake closes the shop; OLAP does not stop the business, because it counts a copy.',
      },
      bridge: {
        zh: '用 API 嘅語言講：OLTP 係 `GET /accounts/{id}` 同 `POST /payments`，p99 latency 同 QPS 係 metric。OLAP 係 `POST /reports/run`，bytes scanned 同完成時間係 metric。同 LLM 比：OLTP 似 real-time inference request，OLAP 似 batch job 或者一次離線 eval。',
        en: 'In API terms: OLTP is `GET /accounts/{id}` and `POST /payments`, measured in p99 latency and QPS. OLAP is `POST /reports/run`, measured in bytes scanned and time to complete. In LLM terms: OLTP resembles online inference requests, OLAP a batch job or an offline eval run.',
      },
      widget: 'foundations/oltpolap',
      example: {
        zh: '同一間銀行、同一張 transaction 表 [!illus]：「畀錢一個 merchant」係 OLTP；「月結各地區收入」係 OLAP；「單張卡嘅 fraud 檢查」聽落似分析但形狀係 OLTP（按 key 讀少量行、幾十毫秒），佢用嘅 feature 就係 OLAP 一早計好再推過嚟。喺上面個互動圖逐個撳嚟睇。',
        en: 'Same bank, same transactions table [!illus]: "pay a merchant" is OLTP; "month-end revenue by region" is OLAP; "fraud check on one card" sounds analytical but is OLTP-shaped (a few rows by key, tens of milliseconds), using features that OLAP computed earlier and pushed across. Click through each in the interactive above.',
      },
      why: {
        zh: '因為呢個分類係成個 data architecture 嘅第一刀：決定 data 放喺邊類 engine、要唔要 pipeline、成本點計。面試同客人會議入面，分得清一個需求係 OLTP、OLAP 定混合，已經排除咗一半錯嘅產品建議。',
        en: 'Because this classification is the first cut of the whole data architecture: it decides which kind of engine holds the data, whether a pipeline is needed and how cost accrues. In an interview or a customer meeting, correctly calling a need OLTP, OLAP or mixed already rules out half the wrong product recommendations.',
      },
      relates: [
        { label: { zh: 'Row-oriented 對 columnar', en: 'Row vs column' }, note: { zh: 'OLTP 同 OLAP 分家嘅物理原因。下一節。', en: 'The physical reason OLTP and OLAP split. Next section.' } },
        { label: 'HTAP', note: { zh: '[[htap|HTAP]] 試圖喺同一個系統做晒兩樣：營運庫旁邊加一份 columnar replica。啱「對新鮮 data 做中等規模分析」，唔會取代 data warehouse。', en: '[[htap|HTAP]] tries to do both in one system by keeping a columnar copy beside the operational store. It suits "moderate analysis on fresh data" and does not replace a warehouse.' } },
        { label: { zh: 'Pipeline', en: 'Pipelines' }, note: { zh: '將 OLTP 嘅 data 搬去 OLAP 就係 ingestion 同 transformation 嘅工作。', en: 'Moving data from OLTP to OLAP is the job of ingestion and transformation.' }, href: '/gcp/foundations/pipelines/' },
      ],
      misconceptions: [
        { wrong: { zh: '「OLTP 係寫，OLAP 係讀。」', en: '"OLTP is writing, OLAP is reading."' }, right: { zh: 'OLTP 嘅讀通常多過寫（查餘額、睇訂單）。分別喺**每個 request 掂幾多 data**同**要幾快**，唔喺讀定寫。', en: 'OLTP usually reads more than it writes (balance checks, order views). The difference is **how much data each request touches** and **how fast it must be**, not read against write.' } },
        { wrong: { zh: '「real-time （real-time）嘅就係 OLTP。」', en: '"If it is real-time, it is OLTP."' }, right: { zh: '「real-time」有兩個意思：**data 新鮮**（啱啱發生嘅事幾耐入到系統）同**回應快**（問完幾耐有答案）。streaming ingestion 可以令 OLAP 嘅 data 新鮮到秒級，但佢仍然係 OLAP。', en: '"Real-time" has two meanings: **fresh data** (how soon an event is in the system) and **fast response** (how soon a question is answered). Streaming ingestion can make OLAP data fresh to the second, and it is still OLAP.' } },
        { wrong: { zh: '「HTAP 出現咗，以後唔使分。」', en: '"With HTAP we no longer need to separate them."' }, right: { zh: 'HTAP 減少咗一部分 pipeline，但物理 trade-off 冇消失：佢內部一樣係 row-oriented 加 columnar 兩份 data。跨系統整合、多年歷史、幾百個 analyst 同時用，仍然係 data warehouse 嘅工作。', en: 'HTAP removes some pipelines but not the physics: internally it still keeps a row copy and a column copy. Cross-system integration, years of history and hundreds of concurrent analysts remain the warehouse\'s job.' } },
      ],
      levels: {
        l100: { zh: 'OLTP 係「做生意」：每秒幾千筆細 transaction。OLAP 係「睇生意」：對住所有歷史問問題。兩樣要用唔同嘅系統，中間用 pipeline 連住。', en: 'OLTP is running the business: thousands of small transactions a second. OLAP is looking at the business: asking questions of all of history. They need different systems, connected by pipelines.' },
        l200: {
          zh: '兩者幾乎每個設計決定都相反：\n\n- **storage**：row-oriented 對 columnar。\n- **搵 data**：靠 index 對靠 scan 加剪枝。\n- **Schema**：正規化（唔重複，寫得快）對反正規化／星型（預先 join 好，讀得快）。\n- **scaling**：多數垂直加讀 replica 對橫向 MPP。\n- **寫入**：逐筆 transaction 對成批載入。\n- **計錢**：按開住嘅 capacity 對按 bytes scanned 或 compute 時間。\n\n中間有一個灰色地帶（operational analytics）：要 aggregation 好多行、但又要快又要高並發。答案通常係**預先計**（materialized view、feature 庫）、專門嘅 real-time OLAP engine，或者 HTAP。',
          en: 'Almost every design decision is the opposite:\n\n- **Storage**: row against column.\n- **Finding data**: indexes against scans with pruning.\n- **Schema**: normalised (no duplication, fast writes) against denormalised / star (pre-joined, fast reads).\n- **Scaling**: mostly vertical plus read replicas against horizontal MPP.\n- **Writes**: one transaction at a time against bulk loads.\n- **Billing**: provisioned capacity against bytes scanned or compute time.\n\nBetween them is a grey zone (operational analytics): aggregating many rows, but fast and at high concurrency. The usual answers are **precomputation** (materialized views, feature stores), specialised real-time OLAP engines, or HTAP.',
        },
        l300: {
          zh: '- **點解唔可以一個 engine 做晒**：除咗 storage 佈局，仲有資源隔離（一條重型 query 會擠走 buffer pool 入面嘅熱 page）、MVCC（長 query 阻住清理舊版本）同並發 model （OLTP 預期每個 request 微秒至毫秒級 CPU）。\n- **HTAP 嘅實際做法**：營運 engine 旁邊自動維護一份 columnar replica，優化器按 query 形狀揀 row-oriented 定 columnar 路徑。例如 AlloyDB 嘅 columnar engine 係 memory 入面嘅 columnar storage，可以喺主庫或者讀池加速 scan 同 aggregation；Spanner 亦有 columnar engine。[!fact] 限制通常係 memory 大細同只涵蓋呢一個 database 嘅 data。\n- **另一條路**：analytics engine 直接聯邦 query （federated query）營運庫，唔抄數。方便，但慢過原生 storage，而且負載落返營運庫，文件建議指去讀 replica。[!fact]\n- **面試追問**：「客人話要 real-time dashboard」→ 先拆開新鮮度同回應時間，再問並發，先決定係 streaming 入 OLAP、預先 aggregation，定 HTAP。',
          en: '- **Why one engine cannot do both**: beyond the storage layout there is resource isolation (one heavy query evicts hot pages from the buffer pool), MVCC (long queries hold back cleanup of old versions) and the concurrency model (OLTP expects microseconds to milliseconds of CPU per request).\n- **How HTAP actually works**: a columnar copy is maintained automatically beside the operational engine and the optimiser picks the row or column path by query shape. AlloyDB\'s columnar engine, for example, is an in-memory column store that accelerates scans and aggregates on the primary or read pools; Spanner has a columnar engine too. [!fact] The limits are usually memory size and covering only that one database\'s data.\n- **Another route**: the analytical engine runs federated queries against the operational database without copying. Convenient, but slower than native storage, and the load lands back on the operational database; the documentation recommends pointing it at a read replica. [!fact]\n- **Interview follow-up**: "the customer wants a real-time dashboard" → first separate freshness from response time, then ask about concurrency, and only then choose between streaming into OLAP, pre-aggregation or HTAP.',
        },
      },
      say: 'I would first separate the workloads. Taking a payment is OLTP: a few rows, milliseconds, thousands at once. Month-end revenue by region is OLAP: hundreds of millions of rows, a few columns, seconds are fine. They want opposite storage layouts, so we keep them on different engines and connect them with a pipeline.',
      check: {
        q: { zh: '一間外賣 platform 想做「騎手 App real-time 顯示自己今日收入」，有 20 萬個騎手，每幾秒 refresh。呢個係邊類 workload？', en: 'A food-delivery platform wants "the rider app shows today\'s earnings live", for 200,000 riders refreshing every few seconds. What kind of workload is this?' },
        options: [
          { zh: '純 OLAP：因為係 aggregation，直接查 data warehouse', en: 'Pure OLAP: it is an aggregate, so query the warehouse directly' },
          { zh: '形狀係 OLTP 嘅 serving：每完成一單就更新（或者 streaming 計）每個騎手嘅累計數，App 按騎手 ID 讀一行', en: 'OLTP-shaped serving: update (or stream-compute) each rider\'s running total as each order completes, and have the app read one row by rider ID' },
          { zh: '純 OLTP：每次 refresh 即場 SUM 佢今日所有訂單就得', en: 'Pure OLTP: SUM all of today\'s orders on every refresh' },
          { zh: '唔可能做到', en: 'It cannot be done' },
        ],
        answer: 1,
        explain: { zh: '高並發加低 latency 決定咗 serving 一定要係「按 key 讀一行」。aggregation 嘅部分預先做：逐單累加或者 streaming 計算。每次 refresh 即場 SUM 喺細規模得，但 20 萬人每幾秒一次就會變成營運庫上面嘅大量 scan。', en: 'High concurrency and low latency force the serving path to be "read one row by key". The aggregation is done beforehand: incrementally per order or by a streaming computation. Summing on every refresh works at small scale, but 200,000 riders every few seconds turns into heavy scanning on the operational database.' },
      },
    } },
    { t: 'matrix', m: {
      title: { zh: 'OLTP 對 OLAP：逐項對照', en: 'OLTP vs OLAP, line by line' },
      cols: [{ zh: '', en: '' }, 'OLTP', 'OLAP'],
      rows: [
        { head: { zh: '問題類型', en: 'Kind of question' }, cells: [{ zh: '「呢個戶口而家有幾多錢？」', en: '"What is this account\'s balance right now?"' }, { zh: '「上季各區存款增長幾多？」', en: '"How did deposits grow by district last quarter?"' }] },
        { head: { zh: '每個 request 掂嘅行', en: 'Rows per request' }, cells: [{ zh: '1 至幾百', en: '1 to a few hundred' }, { zh: '幾百萬至幾十億', en: 'Millions to billions' }] },
        { head: { zh: 'Latency', en: 'Latency' }, cells: [{ zh: '毫秒', en: 'Milliseconds' }, { zh: '秒至分鐘', en: 'Seconds to minutes' }] },
        { head: { zh: '並發', en: 'Concurrency' }, cells: [{ zh: '幾千至幾十萬', en: 'Thousands to hundreds of thousands' }, { zh: '幾十至幾百', en: 'Tens to hundreds' }] },
        { head: { zh: '寫入', en: 'Writes' }, cells: [{ zh: '逐筆，要 ACID', en: 'Row at a time, ACID' }, { zh: '成批載入或 streaming 追加', en: 'Bulk loads or streaming appends' }] },
        { head: { zh: 'Storage 佈局', en: 'Storage layout' }, cells: [{ zh: 'Row-oriented + index', en: 'Row + indexes' }, { zh: 'Columnar + partition', en: 'Column + partitions' }] },
        { head: { zh: 'Schema 風格', en: 'Schema style' }, cells: [{ zh: '正規化', en: 'Normalised' }, { zh: '反正規化（星型、闊表）', en: 'Denormalised (star schema, wide tables)' }] },
        { head: { zh: 'Data', en: 'Data held' }, cells: [{ zh: '而家嘅狀態', en: 'Current state' }, { zh: '歷史 + 跨系統 replica', en: 'History + cross-system copies' }] },
        { head: { zh: '用家', en: 'Users' }, cells: [{ zh: '應用程式', en: 'Applications' }, { zh: 'Analyst、BI、ML、agent', en: 'Analysts, BI, ML, agents' }] },
        { head: { zh: '出事嘅後果', en: 'If it fails' }, cells: [{ zh: '生意停', en: 'The business stops' }, { zh: '決定 latency', en: 'Decisions are delayed' }] },
      ],
      caption: { zh: '數量級係常見範圍，唔係定義。[!conv]', en: 'Orders of magnitude are typical ranges, not definitions. [!conv]' },
    } },

    { t: 'h', id: 'rowcol', text: { zh: '7 · row-oriented 對 columnar storage', en: '7 · Row-based vs column-based storage' } },
    { t: 'p', body: {
      zh: '呢一節係成章嘅核心：OLTP 同 OLAP 點解要分家，答案喺磁碟上。喺下面個圖轉佈局、轉 query，睇住「讀咗幾多個 block」點變。',
      en: 'This section is the core of the chapter: the reason OLTP and OLAP split is on the disk. Switch layout and query below and watch "blocks read" change.',
    } },
    { t: 'concept', c: {
      id: 'row-vs-column',
      title: { zh: 'Row-oriented 對 columnar storage', en: 'Row-based vs column-based storage' },
      en: 'Row store vs column store',
      oneLine: { zh: '同一 張 table，磁碟上可以**一行一行**咁排，或者**一欄一欄**咁排。前者攞一條完整紀錄最快，後者掃一欄最快。', en: 'The same table can be laid out on disk **row after row** or **column after column**. The first is fastest for fetching one whole record, the second for scanning one column.' },
      plain: {
        zh: '表係二維，但磁碟（同 memory）係一維嘅一長串 byte，所以一定要揀一個方向攤平：\n\n- **[[row-oriented-storage|row-oriented]]**：`[第1行所有欄][第2行所有欄]…`。一條紀錄嘅值相鄰。\n- **[[columnar-storage|columnar]]**：`[所有行嘅 txn_id][所有行嘅 amount]…`。一欄嘅值相鄰。\n\n讀磁碟係成個 block 咁讀，所以**相鄰嘅嘢會一齊讀返嚟**。query 需要嘅值愈集中喺少數 block，就愈快愈平。columnar 仲有第二個著數：同一欄嘅值類型一樣、內容相似，compression 得好勁。',
        en: 'A table is two-dimensional, but disk (and memory) is one long run of bytes, so it must be flattened in one direction:\n\n- **[[row-oriented-storage|Row layout]]**: `[all columns of row 1][all columns of row 2]…`. A record\'s values are adjacent.\n- **[[columnar-storage|Column layout]]**: `[txn_id of every row][amount of every row]…`. A column\'s values are adjacent.\n\nDisk is read a block at a time, so **neighbours are read together**. The more a query\'s needed values are concentrated in few blocks, the faster and cheaper it is. Column layout has a second advantage: values in one column share a type and look alike, so they compress very well.',
      },
      analogy: {
        zh: '諗下一班學生嘅成績。**row-oriented**係每個學生一份成績表：要睇陳大文所有科，抽一張紙就得；要計全班數學平均分，就要揭晒三十張紙，每張只睇一格。**columnar**係每科一張名單：計數學平均分只攞一張；但要睇陳大文所有科，就要揭晒每一科嘅名單。\n\n**比喻喺邊度唔啱**：紙唔會 compression。columnar 入面「全班都係 F.4」可以寫成「F.4 × 30」，真實 data 因此細好多。',
        en: 'Picture a class\'s grades. **Row layout** is one report card per student: to see all of one student\'s subjects, pull one sheet; to average the class\'s maths, flip through thirty sheets and read one box on each. **Column layout** is one list per subject: the maths average needs one sheet; but one student\'s full results mean going through every subject list.\n\n**Where the analogy breaks**: paper does not compress. In a column, "everyone is in Form 4" can be written "Form 4 × 30", which makes real data much smaller.',
      },
      bridge: {
        zh: '寫程式嘅講法：row-oriented 係 array of structs（`[{id, amount, …}, …]`），columnar 係 struct of arrays（`{id: […], amount: […]}`）。你知 NumPy 對一個 array 做 `sum()` 快過 loop 一堆 object：原因一樣，連續、同類型嘅值對 CPU cache 同 SIMD 友善。Postgres 係 row-oriented；Parquet 檔同 DuckDB 係 columnar。',
        en: 'In programming terms: row layout is an array of structs (`[{id, amount, …}, …]`), column layout is a struct of arrays (`{id: […], amount: […]}`). You know NumPy\'s `sum()` over an array beats a loop over objects: same reason, since contiguous values of one type suit CPU caches and SIMD. Postgres is row-oriented; Parquet files and DuckDB are columnar.',
      },
      widget: 'foundations/rowcol',
      example: {
        zh: '一張零售銀行 transaction 表有 60 欄、50 億行 [!illus]。「上月各渠道 transaction 額」只用 3 欄。row-oriented 要讀晒 60 欄嘅 byte；columnar 只讀 3 欄，大約係 3/60 = 5% 嘅 data，再加 compression 同按日期跳過，實際讀嘅 byte 可以少一至兩個數量級。按 bytes scanned 收費嘅 engine，呢個比例直接係 bill。',
        en: 'A retail bank\'s transactions table has 60 columns and 5 billion rows [!illus]. "Volume by channel last month" uses 3 columns. A row layout reads the bytes of all 60; a column layout reads 3, roughly 3/60 = 5% of the data, and with compression and skipping by date the bytes actually read can fall by one to two orders of magnitude. In an engine billed by bytes scanned, that ratio is the invoice.',
      },
      why: {
        zh: '因為呢個係成個 data platform 成本同效能嘅物理基礎。明咗之後，好多「最佳實踐」就唔使死記：點解唔好 `SELECT *`、點解分析表可以好闊、點解 data warehouse 唔鍾意逐行 update、點解同一 張 table 要抄兩份（營運一份 row-oriented、分析一份 columnar）。',
        en: 'Because this is the physical basis of a data platform\'s cost and performance. Once understood, many "best practices" need no memorising: why not to `SELECT *`, why analytical tables can be very wide, why warehouses dislike row-by-row updates, and why the same table is kept twice (a row copy for operations, a column copy for analysis).',
      },
      relates: [
        { label: 'OLTP / OLAP', note: { zh: 'Row-oriented 服侍 OLTP，columnar 服侍 OLAP。呢個就係兩者分家嘅原因。', en: 'Row layout serves OLTP, column layout serves OLAP. This is why the two split.' } },
        { label: { zh: '開放 file format', en: 'Open file formats' }, note: { zh: 'Parquet 同 ORC 係 columnar file format，係 data lake 同 lakehouse 嘅基礎。', en: 'Parquet and ORC are columnar file formats and the foundation of lakes and lakehouses.' }, href: '/gcp/foundations/storage/' },
        { label: { zh: 'Partition 同 clustering', en: 'Partitioning and clustering' }, note: { zh: 'Columnar 之上再令 engine 跳過成塊 data 嘅方法。', en: 'Further ways, on top of columnar layout, to let the engine skip whole blocks.' }, href: '/gcp/bigquery/performance-cost/' },
      ],
      misconceptions: [
        { wrong: { zh: '「Wide-column database （Bigtable、Cassandra、HBase）即係 columnar storage。」', en: '"A wide-column database (Bigtable, Cassandra, HBase) is a column store."' }, right: { zh: '名似，但係兩樣嘢。Wide-column 係一種 NoSQL **data model**：按 row key 排序，每行可以有唔同嘅欄，為按 key 快速讀寫而設（營運用途）。columnar storage 係一種**磁碟佈局**，為分析 scan 而設。呢個係面試常見陷阱。', en: 'The names are close but these are different things. Wide-column is a NoSQL **data model**: sorted by row key, each row free to have different columns, built for fast reads and writes by key (operational use). Columnar storage is an **on-disk layout** built for analytical scans. This is a common interview trap.' } },
        { wrong: { zh: '「columnar 樣樣都快過 row-oriented。」', en: '"Columnar is faster at everything."' }, right: { zh: '攞一條完整紀錄或者逐筆寫入，columnar 要掂晒每一欄嘅 storage，慢過 row-oriented。喺互動圖揀「攞一筆 transaction 成條紀錄」就睇到。', en: 'Fetching one whole record or writing row by row, a column store must touch every column\'s storage and is slower than a row store. Pick "fetch one whole record" in the interactive to see it.' } },
        { wrong: { zh: '「columnar 快係因為 data 放喺 memory。」', en: '"Columnar is fast because the data is in memory."' }, right: { zh: '快嘅主因係**讀少咗**：只讀需要嘅欄、compression 後 byte 少、靠統計跳過成塊。呢啲喺磁碟同物件 storage 上一樣成立。', en: 'The main reason is **reading less**: only the needed columns, fewer bytes after compression, whole blocks skipped using statistics. All of that holds on disk and on object storage alike.' } },
      ],
      levels: {
        l100: { zh: 'Data 可以按行或者按欄儲。處理 transaction 要成條紀錄，所以按行儲；做分析通常只睇幾欄但睇晒所有行，所以按欄儲，快好多亦平好多。', en: 'Data can be stored by row or by column. Processing a transaction needs the whole record, so store by row; analysis usually looks at a few columns across all rows, so store by column, which is far faster and cheaper.' },
        l200: {
          zh: 'Columnar 有三個著數疊埋一齊：\n\n1. **欄剪枝（column pruning）**：只讀 SELECT、WHERE、GROUP BY 提到嘅欄。\n2. **compression**：同一欄嘅值相似。常用編碼：dictionary（將重複嘅字串變細整數）、run-length（連續相同嘅值記成「值 × 次數」）、delta（記同上一個值嘅差）。常見壓到原本嘅幾分之一。[!conv]\n3. **跳過 data 塊**：每個塊記低最大最細值，唔啱 WHERE 條件就成塊唔讀。\n\n代價：寫入同更新。加一行要改每一欄嘅 storage，所以 columnar engine 鍾意成批寫、唔鍾意逐行改。**讀嘅成本搬咗去寫嗰邊。**',
          en: 'Columnar stacks three advantages:\n\n1. **Column pruning**: read only the columns named in SELECT, WHERE and GROUP BY.\n2. **Compression**: values in one column are alike. Common encodings: dictionary (repeated strings become small integers), run-length (repeated consecutive values stored as "value × count"), delta (store the difference from the previous value). Shrinking to a fraction of the original size is typical. [!conv]\n3. **Block skipping**: each block records min and max values, and a block that cannot match the WHERE clause is not read.\n\nThe price is paid on writes and updates. Adding one row changes every column\'s storage, so columnar engines like bulk writes and dislike row-by-row changes. **The cost of reading has been moved to the write side.**',
        },
        l300: {
          zh: '- **file 內部**：Parquet 將 data 橫切成 row group，每個 row group 入面每欄係一個 column chunk，再分 page；footer 記住 schema 同每個 chunk 嘅統計。所以「讀 3 欄」實際係幾次有目標嘅 range read。\n- **排序決定效果**：run-length 同 min/max 跳過都靠相似嘅值排埋一齊。同一份 data 按 date 排同亂序排，bytes scanned 可以差好遠；clustering （clustering）就係為咗呢樣。BigQuery 嘅 Capacitor 仲會自己重排行嚟改善 compression。[!fact]\n- **巢狀 data**：columnar format 用 definition／repetition level 將巢狀同重複 column 都拆成列，所以 JSON 式嘅結構一樣可以欄剪枝。[!fact]\n- **執行**：vector 化（一次一批值）同 latency 物化（late materialisation，盡量遲先將欄砌返做行）。\n- **更新**：file 不可改，所以用 delete marker、delta 檔加背景 compaction；頻密細寫會產生大量細檔，令讀變慢。\n- **混合設計**：HTAP engine 同時保留 row-oriented 同 columnar 兩份；LSM engine （wide-column 常用）為寫入優化，係第三種 trade-off。\n- **幾時 columnar 唔抵**：表好窄、query 總係攞晒所有欄、或者 data 量細到一部機嘅 memory 裝得晒。',
          en: '- **Inside the file**: Parquet slices data horizontally into row groups; within each, every column is a column chunk, further split into pages; the footer holds the schema and per-chunk statistics. So "read 3 columns" is in practice a few targeted range reads.\n- **Sort order decides the benefit**: run-length encoding and min/max skipping both rely on similar values sitting together. The same data sorted by date or shuffled can differ greatly in bytes scanned; clustering exists for this. BigQuery\'s Capacitor also reorders rows itself to improve compression. [!fact]\n- **Nested data**: columnar formats use definition and repetition levels to shred nested and repeated fields into columns, so JSON-like structures can be column-pruned too. [!fact]\n- **Execution**: vectorisation (a batch of values at a time) and late materialisation (reassembling columns into rows as late as possible).\n- **Updates**: files are immutable, so engines use delete markers, delta files and background compaction; frequent small writes create many small files and slow reads.\n- **Hybrid designs**: HTAP engines keep both a row and a column copy; LSM engines (common in wide-column stores) optimise for writes and are a third trade-off.\n- **When columnar is not worth it**: narrow tables, queries that always fetch every column, or data small enough to fit in one machine\'s memory.',
        },
      },
      money: {
        google: { zh: 'Columnar 令「按 bytes scanned 收費」行得通：客人寫得好嘅 query 平好多，寫得差（`SELECT *`、冇 partition filter）就貴。所以成本優化本身變成一門服務。[!conv]', en: 'Columnar storage is what makes "pay per byte scanned" workable: a well-written query costs far less and a careless one (`SELECT *`, no partition filter) costs more. Cost optimisation becomes a service in itself. [!conv]' },
      },
      say: 'A row store keeps each record together, so fetching or updating one transaction is a single read. A column store keeps each column together, so a query that sums one column over a billion rows reads only that column, compressed. That physical difference is the whole reason we run transactions and analytics on different engines.',
      check: {
        q: { zh: '一張有 200 欄嘅 columnar 表，analyst 跑 SELECT * FROM t LIMIT 10 嚟「睇下啲 data」，喺按 bytes scanned 收費嘅 engine 度收到一張好貴嘅單。點解？', en: 'On a 200-column columnar table an analyst runs SELECT * FROM t LIMIT 10 "just to look at the data" and gets a large bill from an engine that charges per byte scanned. Why?' },
        options: [
          { zh: '因為 LIMIT 10 要先排序成 張 table', en: 'Because LIMIT 10 has to sort the whole table first' },
          { zh: '因為 SELECT * 要讀晒 200 欄，放棄咗 columnar 最大嘅著數；而 LIMIT 只係限制返回幾多行，唔一定減少 bytes scanned', en: 'Because SELECT * reads all 200 columns and throws away the main advantage of columnar storage, while LIMIT only caps the rows returned and does not necessarily reduce what is scanned' },
          { zh: '因為 columnar 表唔支援 LIMIT', en: 'Because columnar tables do not support LIMIT' },
          { zh: '因為 data 未 compression', en: 'Because the data is not compressed' },
        ],
        answer: 1,
        explain: { zh: 'Columnar 嘅慳法係「唔讀唔需要嘅欄」，`SELECT *` 等於叫佢讀晒。BigQuery 文件講明喺冇 clustering 嘅表上面 LIMIT 唔會減少收費嘅 byte；想睇樣本應該用免費嘅表預覽。[!fact]', en: 'Columnar saves by not reading unneeded columns, and `SELECT *` asks for all of them. BigQuery\'s documentation states that LIMIT does not reduce bytes billed on non-clustered tables; to sample data, use the free table preview. [!fact]' },
      },
    } },

    { t: 'h', id: 'nosql', text: { zh: '8 · relational 對 NoSQL', en: '8 · Relational vs NoSQL' } },
    { t: 'concept', c: {
      id: 'relational-vs-nosql',
      title: { zh: 'Relational 對 NoSQL database', en: 'Relational vs NoSQL databases' },
      en: 'Relational vs NoSQL',
      oneLine: { zh: 'Relational 用表、JOIN 同 transaction 做通才；NoSQL 係四類專才（key-value、document、wide-column、graph），各自放棄一部分通用能力，換取某一種 access 模式嘅規模、速度或者靈活度。', en: 'Relational databases are generalists built on tables, JOINs and transactions; NoSQL is four families of specialist (key-value, document, wide-column, graph), each giving up some generality for scale, speed or flexibility on one access pattern.' },
      plain: {
        zh: '**[[relational-database|relational]]**：data 拆成多 張 table，用 key 連住，用 SQL 任意組合。Schema 固定，transaction 保證強。\n\n**[[nosql|NoSQL]]**（「not only SQL」）係四種唔同嘅嘢：\n\n- **[[key-value-store|Key-value]]**：一個 key 對一個值，`get`／`put`。最簡單、最快。啱 session、cache、購物車、feature 查找。\n- **[[document-database|Document]]**：一個 key 對一份 JSON 式文件，可以按文件入面嘅欄查。啱 user file、產品 catalog、內容。\n- **[[wide-column-store|Wide-column]]**：按 row key 排序嘅巨型稀疏表，一行可以有好多、而且各行唔同嘅欄。啱極大量嘅時間序列、IoT、transaction 歷史、個人化 feature。\n- **[[graph-database|Graph]]**：節點同關係係一等公民，query 係「沿住關係行幾步」。啱 fraud 團夥、推薦、供應鏈、permission 關係。\n\n揀嘅方法唔係「邊個新」，而係**你嘅 access 模式係乜**。',
        en: '**[[relational-database|Relational]]**: data is split into tables linked by keys and combined freely with SQL. The schema is fixed and transactional guarantees are strong.\n\n**[[nosql|NoSQL]]** ("not only SQL") is four different things:\n\n- **[[key-value-store|Key-value]]**: one key, one value, `get` / `put`. The simplest and fastest. For sessions, caches, shopping carts, feature lookups.\n- **[[document-database|Document]]**: one key, one JSON-like document, queryable by fields inside it. For user profiles, product catalogues, content.\n- **[[wide-column-store|Wide-column]]**: a giant sparse table sorted by row key, where a row can have many columns that differ from row to row. For very large time series, IoT, transaction history, personalisation features.\n- **[[graph-database|Graph]]**: nodes and relationships are first-class, and queries "walk a few hops along relationships". For fraud rings, recommendations, supply chains, permission graphs.\n\nThe way to choose is not "which is newer" but **what your access pattern is**.',
      },
      analogy: {
        zh: 'Relational 似一個設備齊全嘅廚房，乜菜都煮到。Key-value 似自動販賣機：撳編號出嘢，極快，但你唔可以問「有冇啲低過十蚊又唔甜嘅」。Document 似每個客一個文件夾。Wide-column 似一個按編號排好嘅巨型貨倉，同一個客嘅貨放埋一排。Graph 似一張關係圖。\n\n**比喻喺邊度唔啱**：現實入面界線模糊：Postgres 有 JSONB 可以當 document 庫用，好多 NoSQL 產品加返 SQL 介面同 transaction。',
        en: 'Relational is a fully equipped kitchen that can cook anything. Key-value is a vending machine: press a number and the item drops, very fast, but you cannot ask "anything under ten dollars and not sweet?". Document is one folder per customer. Wide-column is a huge warehouse sorted by code, with one customer\'s goods along one aisle. Graph is a relationship map.\n\n**Where the analogy breaks**: in practice the lines blur: Postgres has JSONB and can act as a document store, and many NoSQL products have added SQL interfaces and transactions.',
      },
      bridge: {
        zh: '你應該全部都掂過：Redis（key-value）、MongoDB 或者 Firestore（document）、Postgres（relational）。Vector store 可以當係第五類專才：為「搵最近鄰」呢一種 access 模式而優化。而你亦見到趨勢：pgvector 將 vector search 放返入 relational database。同一個故事喺每一類 NoSQL 都發生緊：**專才先出現，通才之後吸收返個功能**。',
        en: 'You have probably used them all: Redis (key-value), MongoDB or Firestore (document), Postgres (relational). A vector store can be seen as a fifth specialist, optimised for the one access pattern of nearest-neighbour search. And you have seen the trend: pgvector puts vector search back inside a relational database. The same story plays out in every NoSQL family: **the specialist appears first and the generalist later absorbs the feature**.',
      },
      flow: {
        title: { zh: '由 relational 出發：每類 NoSQL 換咗啲乜', en: 'Starting from relational: what each NoSQL family trades' },
        cols: [
          { label: { zh: '通才', en: 'Generalist' }, nodes: [
            { id: 'rel', label: { zh: 'Relational', en: 'Relational' }, sub: { zh: '表 + JOIN + ACID', en: 'tables + JOIN + ACID' }, kind: 'store', note: { zh: '**data model**：正規化嘅表。**擅長**：未預計到嘅 query、多表 JOIN、多行 transaction、約束（唔會有冇主人嘅戶口）。**放棄**：傳統單主庫設計寫入唔可以 horizontal scaling；改 schema 要 migration。**預設答案**：除非你講得出點解唔得，否則用佢。[!conv] 模組 2：Cloud SQL、AlloyDB、Spanner。', en: '**Data model**: normalised tables. **Good at**: unanticipated queries, multi-table JOINs, multi-row transactions, constraints (no account without an owner). **Gives up**: in the traditional single-primary design writes do not scale horizontally; schema changes need migrations. **The default**: use it unless you can say why not. [!conv] Module 2: Cloud SQL, AlloyDB, Spanner.' } },
          ] },
          { label: { zh: '專才', en: 'Specialists' }, nodes: [
            { id: 'kv', label: 'Key-value', sub: { zh: 'session、cache', en: 'sessions, cache' }, kind: 'store', note: { zh: '**access 模式**：我有個 key，畀返個值我。**換到**：亞毫秒至毫秒 latency、容易 horizontal scaling （按 key hash 分片）。**放棄**：按值查、JOIN、跨 key transaction （視產品）。**唔好用嚟**：要按內容搜尋或者做 report。例：Redis／Valkey、DynamoDB。模組 2：Memorystore。', en: '**Access pattern**: I have a key, give me the value. **Gains**: sub-millisecond to millisecond latency, easy horizontal scale (hash-partition by key). **Gives up**: querying by value, JOINs, cross-key transactions (product dependent). **Not for**: searching by content or reporting. Examples: Redis / Valkey, DynamoDB. Module 2: Memorystore.' } },
            { id: 'doc', label: 'Document', sub: { zh: 'User file、catalog', en: 'profiles, catalogues' }, kind: 'store', note: { zh: '**access 模式**：成個物件一齊讀寫（一個 user 連佢嘅設定同地址）。**換到**：schema 靈活、同應用嘅物件形狀一樣、開發快。**放棄**：跨文件 JOIN 弱；重複 data 要自己保持一致。**唔好用嚟**：關係複雜、要跨實體 aggregation 嘅 data （例如總帳）。例：MongoDB。模組 2：Firestore。', en: '**Access pattern**: read and write a whole object together (a user with their settings and addresses). **Gains**: flexible schema, the same shape as the application\'s objects, fast development. **Gives up**: weak cross-document JOINs; duplicated data must be kept consistent by you. **Not for**: heavily related data that needs cross-entity aggregation (a general ledger). Example: MongoDB. Module 2: Firestore.' } },
            { id: 'wide', label: 'Wide-column', sub: { zh: '時間序列、IoT', en: 'time series, IoT' }, kind: 'store', note: { zh: '**access 模式**：按 row key 或者 key 範圍讀寫，量極大（TB 至 PB）、寫入極密。**換到**：線性 horizontal scaling、穩定嘅低 latency。**放棄**：只有 row key 有 index，所以**設計 row key 就係設計 schema**；冇 JOIN；transaction 通常只限單行。**唔好用嚟**：data 量細，或者 query 模式未定。例：Cassandra、HBase。模組 2：Bigtable。', en: '**Access pattern**: reads and writes by row key or key range, at very large volume (TB to PB) and very high write rates. **Gains**: linear horizontal scale, steady low latency. **Gives up**: only the row key is indexed, so **designing the row key is designing the schema**; no JOINs; transactions usually limited to one row. **Not for**: small data, or query patterns not yet known. Examples: Cassandra, HBase. Module 2: Bigtable.' } },
            { id: 'graph', label: 'Graph', sub: { zh: 'Fraud、推薦', en: 'fraud, recommendations' }, kind: 'store', note: { zh: '**access 模式**：由一個節點出發，沿關係行幾步（呢個戶口 → 共用裝置 → 其他戶口 → 已知 fraud）。**換到**：多跳 query 寫得簡單、跑得快；relational 要自己 JOIN 自己好多次。**放棄**：唔擅長大範圍 aggregation；超大圖嘅 horizontal scaling 難。**唔好用嚟**：關係唔係重點嘅 data。例：Neo4j。模組 2：Spanner Graph。', en: '**Access pattern**: start from a node and walk a few hops along relationships (this account → shared device → other accounts → known fraud). **Gains**: multi-hop queries are simple to write and fast; in relational they are many self-JOINs. **Gives up**: weak at broad aggregation; very large graphs are hard to scale out. **Not for**: data where relationships are not the point. Example: Neo4j. Module 2: Spanner Graph.' } },
          ] },
        ],
        edges: [
          { from: 'rel', to: 'kv', label: { zh: '只按 key 攞', en: 'by key only' } },
          { from: 'rel', to: 'doc', label: { zh: '成個物件', en: 'whole object' } },
          { from: 'rel', to: 'wide', label: { zh: '排序 + 巨量', en: 'sorted, huge' } },
          { from: 'rel', to: 'graph', label: { zh: '關係行先', en: 'hops first' } },
        ],
        caption: { zh: '產品名係類別嘅例子，唔係推薦。分類係慣例，好多產品橫跨幾類。[!conv]', en: 'Product names illustrate the category and are not recommendations. The taxonomy is a convention and many products span several families. [!conv]' },
      },
      example: {
        zh: '一間數碼銀行 [!illus] 一個 App 背後用晒五類：戶口同轉帳喺 relational （要 ACID）；登入 session 同 OTP 喺 key-value（幾分鐘過期，極快）；user 偏好同 KYC 文件 metadata 喺 document（每個客唔同）；十年 transaction 歷史同裝置訊號喺 wide-column（量大，按「客戶 ID + 時間」讀）；「邊啲戶口共用過同一部裝置」喺 graph（捉 fraud 團夥）。呢種做法叫 polyglot persistence；代價係五套系統要運維同保持一致。',
        en: 'A digital bank [!illus] uses all five behind one app: accounts and transfers in relational (ACID needed); login sessions and OTPs in key-value (expire in minutes, very fast); user preferences and KYC document metadata in document (different per customer); ten years of transaction history and device signals in wide-column (large, read by "customer ID + time"); "which accounts have shared a device" in graph (fraud rings). This is called polyglot persistence; the cost is five systems to operate and keep consistent.',
      },
      why: {
        zh: '因為揀錯 data model 係最貴嘅 architecture 錯誤之一：migration database 動輒以年計。對 partner 同 sales 嚟講，聽得出客人嘅**access 模式**（唔係佢講嘅產品名），先推薦到啱嘅 engine，亦先講得出點解 competitor 嘅方案唔啱。',
        en: 'Because picking the wrong data model is among the most expensive architectural mistakes: database migrations run to years. For a partner or seller, hearing the customer\'s **access pattern** (not the product name they mention) is what lets you recommend the right engine and explain why a competitor\'s option does not fit.',
      },
      relates: [
        { label: { zh: 'Semi-structured data', en: 'Semi-structured data' }, note: { zh: 'Document database 就係 semi-structured data 嘅營運 storage。', en: 'A document database is the operational home of semi-structured data.' }, href: '/gcp/foundations/landscape/#data-shapes' },
        { label: { zh: 'Distributed 系統', en: 'Distributed systems' }, note: { zh: 'NoSQL 當年放棄 JOIN 同 transaction，係為咗 horizontal scaling；點解呢兩樣難以兼得，第 5 章講。', en: 'NoSQL originally dropped JOINs and transactions to scale horizontally; chapter 5 explains why those are hard to have together.' }, href: '/gcp/foundations/distributed/' },
        { label: { zh: '產品選型', en: 'Product selection' }, note: { zh: '模組 2 嘅決策樹將呢啲 access 模式對返落 Google 產品。', en: 'The decision trees in Module 2 map these access patterns to Google products.' }, href: '/gcp/products/map/' },
      ],
      misconceptions: [
        { wrong: { zh: '「NoSQL scaling 得好過 SQL。」', en: '"NoSQL scales better than SQL."' }, right: { zh: '呢個係 2010 年代嘅講法。而家有 distributed SQL database，寫入可以 horizontal scaling 又保留 SQL 同 ACID。真正嘅 trade-off 係**data model 同 access 模式**，唔係「SQL 定唔係 SQL」。', en: 'That was a 2010s claim. Distributed SQL databases now scale writes horizontally while keeping SQL and ACID. The real trade-off is **data model and access pattern**, not "SQL or not".' } },
        { wrong: { zh: '「NoSQL 冇 schema，所以唔使做 data 建模。」', en: '"NoSQL has no schema, so there is no data modelling."' }, right: { zh: '相反，建模更加關鍵：relational 可以事後加 index 同寫新 JOIN 嚟支援新 query；key-value 同 wide-column 嘅 key 設計一開始錯咗，新嘅 query 模式可能要重寫成 張 table。', en: 'The opposite: modelling matters more. Relational can support a new query later with an index or a new JOIN; with key-value and wide-column, a wrong key design at the start may mean rewriting the whole table for a new query pattern.' } },
        { wrong: { zh: '「NoSQL 冇 transaction、冇 consistency。」', en: '"NoSQL has no transactions and no consistency."' }, right: { zh: '視乎產品。有啲 document database 提供跨文件 ACID transaction 同強一致；有啲 wide-column 只保證單行。要逐個產品睇，唔可以按類別一概而論。', en: 'It depends on the product. Some document databases offer multi-document ACID transactions and strong consistency; some wide-column stores guarantee only single-row operations. Check per product, not per category.' } },
      ],
      levels: {
        l100: { zh: 'Relational database 係通才，大部分業務 data 用佢就啱。NoSQL 係一組專才，喺某一種用法（極快嘅 key 查找、靈活嘅文件、海量時間序列、關係 network）做得更好，但其他嘢做得差啲。', en: 'A relational database is the generalist and right for most business data. NoSQL is a set of specialists that do one kind of use better (very fast key lookups, flexible documents, massive time series, relationship networks) and other things worse.' },
        l200: {
          zh: '揀法係由 access 模式倒推：\n\n1. 需唔需要**多行 transaction 同 JOIN**？要 → relational （規模好大就 distributed SQL）。\n2. 唔需要，而且永遠係**按 key 攞一樣嘢**？→ key-value；個值係要按內容查嘅物件 → document。\n3. 量去到 TB 至 PB、寫入極密、按 **key 範圍**讀？→ wide-column。\n4. 問題係**「邊個同邊個有關、隔幾層」**？→ graph。\n\n trade-off 嘅本質：relational 將「點樣查」延後決定（query 時先 JOIN）；NoSQL 要你**預先決定點樣查**，然後按嗰個形狀儲，所以快，但改 query 模式就痛。',
          en: 'Choose by working back from the access pattern:\n\n1. Need **multi-row transactions and JOINs**? Yes → relational (distributed SQL at very large scale).\n2. No, and it is always **fetch one thing by key**? → key-value; if the value is an object you query by content → document.\n3. TB to PB of data, very heavy writes, reads by **key range**? → wide-column.\n4. Is the question **"who is connected to whom, and how many hops away"**? → graph.\n\nThe essence of the trade-off: relational defers "how will I query this" to query time (JOIN then); NoSQL makes you **decide the query in advance** and stores data in that shape, which is why it is fast and why changing the query pattern hurts.',
        },
        l300: {
          zh: '- **Wide-column 內部**：一 張 table 係一個巨型有序 map（row key → column family → column → 帶時間戳嘅 cell），稀疏（冇值嘅欄唔佔位）；只有 row key 有 index，data 按 key 字典序排，再按連續 key 範圍分片。單調遞增嘅 key（例如純時間戳）會令所有寫入打落同一個分片（hotspot）。以上係 Bigtable 文件嘅描述。[!fact]\n- **Document 內部**：文件有大細上限（Firestore 係 1 MiB，MongoDB 兼容模式 16 MiB [!fact]）；將「一對多」塞入一份文件（embedding）定分開多份文件（referencing）係主要建模決定。\n- **Key-value／wide-column 嘅分片**：hash 分片分佈平均但冇得範圍 scan；範圍分片可以掃但有 hotspot 風險。\n- **Graph**：原生圖 engine 由一個節點行去鄰居唔使查全局 index；超級節點（一個有幾百萬條邊嘅節點）係常見效能問題。亦有產品喺 relational 表上面加圖 query 層。\n- **融合**：relational 吸收 JSON、vector、圖、全文搜尋；NoSQL 加 SQL 介面同 transaction。面試嘅好答案係講 access 模式同運維成本，而唔係類別標籤：多一個 engine 就多一套 backup、監控、permission 同人手。\n- **consistency**：好多 NoSQL 跨 region replication 係 eventually consistent （eventual consistency），即係啱啱寫嘅嘢喺另一個 region 可能讀唔到。第 5 章講。',
          en: '- **Wide-column internals**: a table is one giant sorted map (row key → column family → column → timestamped cells), sparse (absent columns take no space); only the row key is indexed, data is stored in lexicographic key order and split into contiguous key ranges. A monotonically increasing key (a bare timestamp) sends every write to the same range (a hotspot). This is how the Bigtable documentation describes it. [!fact]\n- **Document internals**: documents have a size limit (1 MiB in Firestore, 16 MiB in its MongoDB-compatible mode [!fact]); whether to put a one-to-many inside one document (embedding) or across documents (referencing) is the main modelling decision.\n- **Partitioning in key-value / wide-column**: hash partitioning spreads load evenly but cannot range-scan; range partitioning can scan but risks hotspots.\n- **Graph**: a native graph engine moves from a node to its neighbours without a global index lookup; supernodes (one node with millions of edges) are a common performance problem. Some products instead add a graph query layer over relational tables.\n- **Convergence**: relational engines absorb JSON, vectors, graph and full-text search; NoSQL adds SQL interfaces and transactions. A good interview answer talks about access pattern and operating cost, not category labels: each extra engine is another set of backups, monitoring, permissions and people.\n- **Consistency**: many NoSQL systems replicate across regions with eventual consistency, meaning a fresh write may not be readable from another region yet. See chapter 5.',
        },
      },
      money: {
        partner: { zh: 'Database 選型同 data 建模係高價值 consultant 工作：一個錯嘅 row key 或者錯嘅 engine，喺生產上先發現就係一次重寫。SI 亦靠「整合幾個專用 database 入一個多 model engine」呢類現代化項目賺錢。[!conv]', en: 'Database selection and data modelling are high-value advisory work: a wrong row key or the wrong engine discovered in production means a rewrite. SIs also earn from modernisation projects that consolidate several specialist databases into one multi-model engine. [!conv]' },
      },
      say: 'I do not start from SQL versus NoSQL; I start from the access pattern. If you need joins and multi-row transactions, stay relational. If every read is a lookup by key at huge scale, a key-value or wide-column store earns its place. If the question is about relationships several hops deep, that is a graph.',
      check: {
        q: { zh: '一間電訊商要儲 3 千萬個 user、每人每日幾百條 network 使用紀錄、留五年，主要 query 係「攞某個 user 最近 30 日嘅紀錄」畀客服同 App 用。邊類 database 最啱？', en: 'A telco must store several hundred network-usage records a day for each of 30 million subscribers, kept for five years. The main query is "fetch one subscriber\'s last 30 days" for customer service and the app. Which family fits best?' },
        options: [
          { zh: 'Graph，因為 user 之間有關係', en: 'Graph, because subscribers are related to each other' },
          { zh: 'Wide-column，row key 用「user ID + 倒序時間」', en: 'Wide-column, with a row key of "subscriber ID + reversed timestamp"' },
          { zh: '單主庫嘅 relational database，一張大表加 index', en: 'A single-primary relational database, one big table with an index' },
          { zh: 'Key-value，每條紀錄一個隨機 key', en: 'Key-value, with a random key per record' },
        ],
        answer: 1,
        explain: { zh: '量：3 千萬 × 幾百 × 365 × 5，係萬億行級別，寫入極密，query 永遠係「一個 user 嘅一段時間」，正正係 key 範圍 scan。Row key 以 user ID 開頭令同一個 user 嘅紀錄相鄰，亦避免純時間戳做 key 嘅 hotspot。單主庫 relational 頂唔住呢個寫入量；隨機 key 就冇得做範圍 scan。', en: 'Volume: 30 million × hundreds × 365 × 5 is on the order of trillions of rows, with very heavy writes, and the query is always "one subscriber over a time range", exactly a key-range scan. A row key starting with the subscriber ID keeps one subscriber\'s records adjacent and avoids the hotspot of a bare timestamp key. A single-primary relational database cannot take that write volume; random keys cannot be range-scanned.' },
      },
    } },
    { t: 'matrix', m: {
      title: { zh: '五類 database：幾時用', en: 'Five families: when to use each' },
      cols: [{ zh: '類別', en: 'Family' }, { zh: 'Data 長咩樣', en: 'What the data looks like' }, { zh: '典型問題', en: 'The typical question' }, { zh: '用佢嘅時候', en: 'Use it when' }, { zh: '唔好用嘅時候', en: 'Avoid it when' }],
      rows: [
        { head: { zh: 'Relational', en: 'Relational' }, cells: [{ zh: '多張用 key 連住嘅表', en: 'Tables linked by keys' }, { zh: '「呢個客所有戶口嘅總結餘？」', en: '"What is this customer\'s total balance across accounts?"' }, { zh: '要 transaction、JOIN、未知嘅 query。預設選擇', en: 'You need transactions, JOINs, unknown future queries. The default' }, { zh: '寫入量超過一部機而又唔想上 distributed SQL', en: 'Write volume exceeds one machine and distributed SQL is not an option' }] },
        { head: 'Key-value', cells: [{ zh: 'key → 一嚿值', en: 'key → opaque value' }, { zh: '「呢個 session token 有效嗎？」', en: '"Is this session token valid?"' }, { zh: '永遠按 key 攞；要極低 latency', en: 'Access is always by key; latency must be minimal' }, { zh: '要按值搜尋或者做 report', en: 'You need to search by value or run reports' }] },
        { head: 'Document', cells: [{ zh: 'key → JSON 文件', en: 'key → JSON document' }, { zh: '「攞呢個 user 嘅 file 同設定」', en: '"Fetch this user\'s profile and settings"' }, { zh: '物件自成一體、每個唔同、變得快', en: 'Self-contained objects that vary and change quickly' }, { zh: 'Data 之間關係多，要跨文件 aggregation', en: 'Data is highly related and needs cross-document aggregation' }] },
        { head: 'Wide-column', cells: [{ zh: '按 row key 排序嘅稀疏闊表', en: 'Sparse wide rows sorted by row key' }, { zh: '「呢部裝置過去一個鐘嘅讀數？」', en: '"This device\'s readings for the past hour?"' }, { zh: 'TB 至 PB、寫入密、按 key 範圍讀', en: 'TB to PB, heavy writes, reads by key range' }, { zh: 'Data 細，或者 query 模式未定', en: 'Data is small or query patterns are not settled' }] },
        { head: 'Graph', cells: [{ zh: '節點 + 關係', en: 'Nodes + relationships' }, { zh: '「邊啲戶口同呢個 fraud 戶口隔三層以內？」', en: '"Which accounts are within three hops of this fraudulent one?"' }, { zh: '價值喺關係同多跳路徑', en: 'The value is in relationships and multi-hop paths' }, { zh: '主要做大範圍 aggregation', en: 'The work is mostly broad aggregation' }] },
      ],
      caption: { zh: '經驗法則，唔係硬規則。[!conv]', en: 'Rules of thumb, not hard rules. [!conv]' },
    } },

    { t: 'h', id: 'sql', text: { zh: '9 · SQL 基本功', en: '9 · SQL fundamentals' } },
    { t: 'concept', c: {
      id: 'sql-fundamentals',
      title: { zh: 'SQL 基本功', en: 'SQL fundamentals' },
      en: 'SQL',
      oneLine: { zh: '[[sql|SQL]] 係對住表問問題嘅語言：你講**要乜**，database 自己決定**點樣攞**。六個動作已經涵蓋大部分分析：揀欄、篩行、連表、分組、aggregation、開窗。', en: '[[sql|SQL]] is the language for asking questions of tables: you say **what you want** and the database decides **how to get it**. Six moves cover most analysis: pick columns, filter rows, join tables, group, aggregate, window.' },
      plain: {
        zh: '- `SELECT`：要邊啲欄（或者計出嚟嘅欄）。\n- `FROM`：由邊 張 table。\n- `WHERE`：只要符合條件嘅**行**。\n- `JOIN … ON`：按共同嘅 key 將兩 張 table 嘅行拼埋（例如 transaction 拼返佢所屬嘅戶口）。\n- `GROUP BY` 加**[[aggregation|aggregation function]]**（`COUNT`、`SUM`、`AVG`、`MIN`、`MAX`）：將好多行摺成每組一行。\n- `HAVING`：aggregation 之後再篩**組**。\n- **[[window-function|Window function]]**（`… OVER (PARTITION BY … ORDER BY …)`）：同 aggregation 一樣睇一組行，但**唔摺埋**，每行都保留，再加一欄「組內排名」「累計總額」之類。\n- `ORDER BY`、`LIMIT`：排序同只攞頭幾行。\n\n下面四段 SQL 用同一組銀行樣本表，可以直接抄去 [SQL 實驗室](/gcp/bigquery/playground/) 跑。',
        en: '- `SELECT`: which columns (or computed columns) you want.\n- `FROM`: from which table.\n- `WHERE`: keep only the **rows** that satisfy a condition.\n- `JOIN … ON`: stitch rows of two tables together on a shared key (a transaction to the account it belongs to).\n- `GROUP BY` with **[[aggregation|aggregate functions]]** (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`): fold many rows into one row per group.\n- `HAVING`: filter **groups** after aggregation.\n- **[[window-function|Window functions]]** (`… OVER (PARTITION BY … ORDER BY …)`): look across a group of rows like an aggregate but **without folding**; every row stays and gains a column such as "rank within group" or "running total".\n- `ORDER BY`, `LIMIT`: sort and keep the first few rows.\n\nThe four SQL blocks below use the same sample bank tables and can be pasted straight into the [SQL playground](/gcp/bigquery/playground/).',
      },
      analogy: {
        zh: '似對住一個好醒嘅助手落指示：「喺 transaction 紀錄入面（FROM），淨係睇支出（WHERE），按類別分開（GROUP BY），每類加埋（SUM），由大至細排（ORDER BY）。」你冇講點樣揭紀錄、用邊個 index，佢自己諗。\n\n**比喻喺邊度唔啱**：助手會估你意思；SQL 唔會。你寫錯 JOIN 條件，佢會好認真咁畀一個錯嘅數你，唔會報錯。',
        en: 'It is like instructing a sharp assistant: "from the transaction records (FROM), only spending (WHERE), split by category (GROUP BY), add up each (SUM), largest first (ORDER BY)." You never said how to leaf through the records or which index to use; that is the assistant\'s problem.\n\n**Where the analogy breaks**: an assistant guesses your intent; SQL does not. Write the wrong JOIN condition and it will earnestly return a wrong number without any error.',
      },
      bridge: {
        zh: '你寫過 ORM 或者 `array.filter().map().reduce()`：`WHERE` 係 filter，`SELECT` 係 map，`GROUP BY` 加 aggregation 係 group 之後 reduce。最大分別係 SQL 係**聲明式**：冇 loop，執行次序由優化器決定。亦因為咁，LLM 寫 SQL 寫得幾好（text-to-SQL），但佢要知道表同欄嘅真正意思先寫得啱，呢個就係 semantic layer 同 data catalog 喺 AI 年代變得重要嘅原因。',
        en: 'You have written ORM calls or `array.filter().map().reduce()`: `WHERE` is filter, `SELECT` is map, `GROUP BY` with an aggregate is group then reduce. The big difference is that SQL is **declarative**: no loops, and the optimiser picks the execution order. That is also why LLMs write SQL rather well (text-to-SQL), yet they need to know what the tables and columns really mean to get it right, which is why semantic layers and data catalogs matter more in the AI era.',
      },
      flow: {
        title: { zh: '邏輯執行次序（唔係書寫次序）', en: 'Logical order of evaluation (not the order you write)' },
        cols: [
          { nodes: [{ id: 'from', label: 'FROM + JOIN', sub: { zh: '1 · 砌出原料', en: '1 · assemble the input' }, kind: 'source', note: { zh: '先決定由邊啲表攞行，按 ON 條件拼埋。**行數可以喺呢度暴增**：一個客有 3 個戶口，JOIN 完佢就出現 3 次。', en: 'First decide which tables supply rows and stitch them on the ON condition. **Row counts can multiply here**: a customer with 3 accounts appears 3 times after the join.' } }] },
          { nodes: [{ id: 'where', label: 'WHERE', sub: { zh: '2 · 篩行', en: '2 · filter rows' }, kind: 'transform', note: { zh: '逐行判斷留定走。呢度用唔到 aggregation 結果，因為仲未分組。喺 columnar engine，WHERE 用到嘅 partition 欄決定掃幾多 data。', en: 'Each row is kept or dropped. Aggregates cannot be used here because grouping has not happened yet. In a columnar engine, a WHERE on the partition column decides how much data is scanned.' } }] },
          { nodes: [{ id: 'group', label: 'GROUP BY', sub: { zh: '3 · 分組 + aggregation', en: '3 · group + aggregate' }, kind: 'transform', note: { zh: '將剩低嘅行按指定欄分組，每組計 COUNT／SUM 等，摺成一行。', en: 'Remaining rows are grouped on the named columns and each group is folded into one row with COUNT, SUM and so on.' } }] },
          { nodes: [{ id: 'having', label: 'HAVING', sub: { zh: '4 · 篩組', en: '4 · filter groups' }, kind: 'transform', note: { zh: '對 aggregation 後嘅結果再篩，例如「只要 transaction 多過 50 筆嘅類別」。', en: 'Filters on the aggregated result, such as "only categories with more than 50 transactions".' } }] },
          { nodes: [{ id: 'select', label: 'SELECT', sub: { zh: '5 · 計欄 + window', en: '5 · columns + windows' }, kind: 'analytics', note: { zh: '到呢度先計輸出嘅欄，window function 亦喺呢個階段計。所以 SELECT 入面改嘅別名，喺 WHERE 入面通常用唔到。', en: 'Only now are output columns computed, and window functions run at this stage. That is why an alias defined in SELECT usually cannot be used in WHERE.' } }] },
          { nodes: [{ id: 'order', label: 'ORDER BY / LIMIT', sub: { zh: '6 · 排序 + 截取', en: '6 · sort + cut' }, kind: 'app', note: { zh: '最後先排序同截取。所以 LIMIT 10 唔代表 database 只讀咗 10 行。', en: 'Sorting and cutting come last. So LIMIT 10 does not mean the database read only 10 rows.' } }] },
        ],
        edges: [
          { from: 'from', to: 'where' }, { from: 'where', to: 'group' }, { from: 'group', to: 'having' }, { from: 'having', to: 'select' }, { from: 'select', to: 'order' },
        ],
        caption: { zh: '呢個係**邏輯**次序，用嚟理解結果；優化器實際執行時可以調動次序，只要結果一樣。', en: 'This is the **logical** order, for reasoning about results; the optimiser may physically reorder steps as long as the result is the same.' },
      },
      example: {
        zh: '財務總監問：「私人銀行客戶上季喺外地嘅消費，按城市分，邊度最多？」翻譯成 SQL：`FROM` transaction `JOIN` 戶口 `JOIN` 客戶；`WHERE` segment 係 Private、merchant_country 唔係 HK、日期喺上季；`GROUP BY` 城市；`SUM(amount)`；`ORDER BY` 由大至細。**識得將一條業務問題拆成呢六步，比記語法重要。**',
        en: 'A finance director asks: "private-banking clients\' overseas spending last quarter, by city, where was it highest?" As SQL: `FROM` transactions `JOIN` accounts `JOIN` customers; `WHERE` segment is Private, merchant_country is not HK and the date falls in last quarter; `GROUP BY` city; `SUM(amount)`; `ORDER BY` descending. **Being able to break a business question into these six steps matters more than remembering syntax.**',
      },
      why: {
        zh: 'SQL 係 data 世界嘅共通語言：operational database、data warehouse、lakehouse、甚至 streaming engine 都用佢，五十年冇變過大方向。對一個做 partner 同 executive 對話嘅人，目標唔係寫得快，而係**讀得明一條 query 做緊乜、估到佢貴唔貴、睇得出個數點解可能錯**。',
        en: 'SQL is the common language of data: operational databases, warehouses, lakehouses and even streaming engines use it, and its direction has not changed in fifty years. For someone holding partner and executive conversations the goal is not to write it fast but to **read what a query does, estimate whether it is expensive, and see why a number might be wrong**.',
      },
      relates: [
        { label: { zh: 'SQL 實驗室', en: 'SQL playground' }, note: { zh: '喺瀏覽器入面對住呢章用嘅同一組表即刻跑。', en: 'Run queries in the browser against the same tables used in this chapter.' }, href: '/gcp/bigquery/playground/' },
        { label: { zh: 'Columnar storage', en: 'Columnar storage' }, note: { zh: 'SELECT 提到幾多欄，直接決定 columnar engine 讀幾多 data。', en: 'How many columns SELECT names directly decides how much a columnar engine reads.' } },
        { label: { zh: 'Transformation', en: 'Transformation' }, note: { zh: '現代 data pipeline 嘅 transformation 邏輯大部分就係 SQL（ELT）。', en: 'Most transformation logic in modern pipelines is SQL (ELT).' }, href: '/gcp/foundations/pipelines/' },
      ],
      misconceptions: [
        { wrong: { zh: '「SQL 係由上至下、照寫嘅次序執行。」', en: '"SQL runs top to bottom in the order written."' }, right: { zh: '邏輯次序係 FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT。明咗呢個次序，就明點解 WHERE 用唔到 aggregation、點解要有 HAVING。', en: 'The logical order is FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT. Knowing it explains why WHERE cannot use aggregates and why HAVING exists.' } },
        { wrong: { zh: '「JOIN 只係將兩 張 table 並排放。」', en: '"A JOIN just puts two tables side by side."' }, right: { zh: 'JOIN 係逐對行配對。一對多嘅 JOIN 會**replication**「一」嗰邊嘅行：客戶表 JOIN 戶口表之後再 SUM 客戶層面嘅數，就會重複計。呢個（fan-out）係 report 數字錯得最多嘅原因。', en: 'A JOIN pairs rows. A one-to-many JOIN **duplicates** rows on the "one" side: join customers to accounts and then SUM a customer-level figure and it is counted several times. This fan-out is the most common cause of wrong report numbers.' } },
        { wrong: { zh: '「query 跑得成功，個數就啱。」', en: '"If the query runs, the number is right."' }, right: { zh: 'SQL 只保證語法同類型。JOIN 條件錯、冇處理 NULL、重複行、時區，全部都會靜靜地出一個似模似樣但錯嘅數。所以要有覆核同已驗證嘅 metric 定義。', en: 'SQL guarantees syntax and types only. A wrong JOIN condition, unhandled NULLs, duplicate rows and time zones all silently produce a plausible but wrong number. Hence reviews and verified metric definitions.' } },
      ],
      levels: {
        l100: { zh: 'SQL 係向 database 問問題嘅標準語言。你講想要乜（邊啲欄、乜條件、點分組），database 負責搵最快嘅方法答你。', en: 'SQL is the standard language for asking a database questions. You state what you want (which columns, what conditions, how to group) and the database works out the fastest way to answer.' },
        l200: {
          zh: '- **JOIN 種類**：`INNER` 只留兩邊都配到嘅行；`LEFT` 保留左邊全部，右邊配唔到就填 NULL（「所有客戶，包括冇 transaction 嗰啲」）。揀錯就會靜靜地甩行。\n- **granularity （grain）**：每 張 table「一行代表乜」。客戶表一行一個客，transaction 表一行一筆 transaction。JOIN 之前諗清楚結果嘅 granularity，就避到重複計。\n- **aggregation 對 window**：`GROUP BY` 之後每組得返一行；window function 保留每一行。「每個客嘅總額」用 GROUP BY；「每筆 transaction 佔該客總額幾多 %」用 window。\n- **NULL**：代表「唔知」，`NULL = NULL` 唔係 true；`COUNT(col)` 唔計 NULL，`COUNT(*)` 計。\n- **CTE（`WITH`）**：將長 query 拆成有名嘅步驟，易讀易查錯。',
          en: '- **Join types**: `INNER` keeps only rows matched on both sides; `LEFT` keeps everything on the left and fills NULL where the right has no match ("all customers, including those with no transactions"). The wrong one silently drops rows.\n- **Grain**: what one row of a table represents. Customers has one row per customer, transactions one per transaction. Knowing the grain of the result before joining avoids double counting.\n- **Aggregate vs window**: after `GROUP BY` each group is one row; a window function keeps every row. "Total per customer" is GROUP BY; "each transaction as a % of that customer\'s total" is a window.\n- **NULL**: means "unknown"; `NULL = NULL` is not true; `COUNT(col)` skips NULLs and `COUNT(*)` does not.\n- **CTEs (`WITH`)**: break a long query into named steps that are easier to read and debug.',
        },
        l300: {
          zh: '- **優化器**：SQL 先變成邏輯計劃，再按統計資料（表有幾大、值點分佈）揀實體計劃：JOIN 次序、演算法（hash join、sort-merge、nested loop，distributed engine 仲有 broadcast 對 shuffle join）。統計過時就會揀錯計劃。`EXPLAIN` 睇計劃。\n- **Window frame**：`ROWS BETWEEN 6 PRECEDING AND CURRENT ROW` 做 7 日移動平均；`ORDER BY` 有重複值嗰陣，預設嘅 `RANGE` frame 會將同值嘅行一齊計，累計數會跳。\n- **喺 distributed engine 貴嘅嘢**：`ORDER BY` 冇 LIMIT（全局排序）、`COUNT(DISTINCT)`（要精確 dedup；近似版 `APPROX_COUNT_DISTINCT` 平好多）、大表對大表 JOIN、data 傾斜嘅 key。\n- **方言**：核心一樣，但日期 function、字串 function、`QUALIFY`、陣列同 STRUCT 語法各家唔同；migration data warehouse 嗰陣，SQL 轉譯係主要工作量之一。\n- **按 bytes scanned 收費嘅 columnar engine**：成本由「提到嘅欄 × 剪枝後嘅 partition」決定，LIMIT 幫唔到手。[!fact]\n- **Text-to-SQL 嘅故障模式**：LLM 寫出語法啱但語義錯嘅 query （揀錯表、JOIN granularity 錯、用錯 metric 定義）。對策係 semantic layer、已驗證嘅 query 範例同只開放整理好嘅表。',
          en: '- **The optimiser**: SQL becomes a logical plan, then a physical plan chosen from statistics (table sizes, value distributions): join order and algorithm (hash join, sort-merge, nested loop, and in distributed engines broadcast against shuffle joins). Stale statistics lead to bad plans. `EXPLAIN` shows the plan.\n- **Window frames**: `ROWS BETWEEN 6 PRECEDING AND CURRENT ROW` gives a 7-day moving average; when `ORDER BY` has ties, the default `RANGE` frame treats tied rows together and running totals jump.\n- **What is expensive in a distributed engine**: `ORDER BY` without LIMIT (a global sort), `COUNT(DISTINCT)` (exact de-duplication; the approximate `APPROX_COUNT_DISTINCT` is far cheaper), large-to-large JOINs, skewed keys.\n- **Dialects**: the core is shared, but date and string functions, `QUALIFY`, array and STRUCT syntax differ by vendor; in a warehouse migration, SQL translation is one of the main workloads.\n- **Columnar engines billed by bytes scanned**: cost is set by "columns named × partitions left after pruning", and LIMIT does not help. [!fact]\n- **Text-to-SQL failure mode**: an LLM writes syntactically valid but semantically wrong SQL (wrong table, wrong join grain, wrong metric definition). The countermeasures are a semantic layer, verified example queries and exposing only curated tables.',
        },
      },
      say: 'I read SQL in its logical order: which tables are joined, which rows are kept, how they are grouped, and what is computed per group. The two things I check first are the grain of the join, because that is where double counting comes from, and how many columns and partitions the query touches, because that is where the cost comes from.',
      check: {
        q: { zh: 'bank.customers JOIN bank.accounts（一個客可以有幾個戶口）之後 COUNT(*) 計「客戶數」，結果比真實客戶數多。點解，點修正？', en: 'After joining bank.customers to bank.accounts (a customer may hold several accounts), COUNT(*) is used as "number of customers" and comes out higher than the true count. Why, and what is the fix?' },
        options: [
          { zh: 'Database 有 bug；重跑一次', en: 'A database bug; run it again' },
          { zh: 'JOIN 之後 granularity 變咗做「一行一個戶口」，有多個戶口嘅客重複出現；用 COUNT(DISTINCT c.customer_id)', en: 'After the join the grain is "one row per account", so customers with several accounts repeat; use COUNT(DISTINCT c.customer_id)' },
          { zh: '應該用 LEFT JOIN', en: 'It should be a LEFT JOIN' },
          { zh: '應該加 LIMIT', en: 'Add a LIMIT' },
        ],
        answer: 1,
        explain: { zh: '一對多 JOIN 嘅 fan-out。LEFT JOIN 只會加返冇戶口嘅客，唔會消除重複。永遠先問：JOIN 完之後，一行代表乜？', en: 'This is one-to-many join fan-out. A LEFT JOIN would only add customers with no accounts; it does not remove the repeats. Always ask first: after the join, what does one row represent?' },
      },
    } },
    { t: 'callout', kind: 'illus', title: { zh: '樣本表（虛構銀行）', en: 'The sample tables (a fictional bank)' }, body: {
      zh: '- `bank.customers`（一行一個客）：`customer_id`、`name`、`segment`（Mass／Affluent／Private）、`city`、`join_date`\n- `bank.accounts`（一行一個戶口）：`account_id`、`customer_id`、`product`、`opened_date`、`balance`\n- `bank.transactions`（一行一筆 transaction）：`txn_id`、`account_id`、`txn_ts`、`txn_date`、`amount`、`direction`（debit／credit）、`channel`、`category`、`merchant_country`、`is_flagged`\n\n關係：客戶 1 → 多 戶口 1 → 多 transaction。data 係程式生成嘅，涵蓋 2026 年上半年。',
      en: '- `bank.customers` (one row per customer): `customer_id`, `name`, `segment` (Mass / Affluent / Private), `city`, `join_date`\n- `bank.accounts` (one row per account): `account_id`, `customer_id`, `product`, `opened_date`, `balance`\n- `bank.transactions` (one row per transaction): `txn_id`, `account_id`, `txn_ts`, `txn_date`, `amount`, `direction` (debit / credit), `channel`, `category`, `merchant_country`, `is_flagged`\n\nRelationships: customer 1 → many accounts 1 → many transactions. The data is generated and covers the first half of 2026.',
    } },
    { t: 'code', lang: 'sql', code: `-- 1. SELECT + WHERE + ORDER BY + LIMIT
--    The ten largest outgoing payments.
SELECT txn_id, txn_date, amount, category, channel
FROM bank.transactions
WHERE direction = 'debit'
  AND amount > 5000
ORDER BY amount DESC
LIMIT 10;`,
      caption: { zh: '**揀欄、篩行、排序。** 呢 張 table 有 10 欄，query 只掂 6 欄（SELECT 嘅 5 欄加 WHERE 用嘅 `direction`）：喺 columnar engine，其餘 4 欄完全唔會讀。將 `SELECT` 改做 `*` 就要讀晒 10 欄。', en: '**Pick columns, filter rows, sort.** The table has 10 columns and the query touches 6 (the 5 selected plus `direction` in WHERE): in a columnar engine the other 4 are never read. Change the `SELECT` to `*` and all 10 are read.' } },
    { t: 'code', lang: 'sql', code: `-- 2. GROUP BY + aggregates + HAVING
--    Spending by category since March: how many, how much, average size.
SELECT category,
       COUNT(*)              AS txns,
       ROUND(SUM(amount), 2) AS total_spend,
       ROUND(AVG(amount), 2) AS avg_ticket
FROM bank.transactions
WHERE direction = 'debit'
  AND txn_date >= DATE '2026-03-01'
GROUP BY category
HAVING COUNT(*) >= 300
ORDER BY total_spend DESC;`,
      caption: { zh: '**分組同 aggregation。** `WHERE` 喺分組之前篩行（只要 3 月之後嘅支出），`HAVING` 喺分組之後篩組（只要有 300 筆以上嘅類別）。幾千行摺成每個類別一行：呢個就係 OLAP query 嘅典型形狀。', en: '**Group and aggregate.** `WHERE` filters rows before grouping (spending since March only); `HAVING` filters groups after it (categories with at least 300 transactions). Thousands of rows fold into one per category: the typical shape of an OLAP query.' } },
    { t: 'code', lang: 'sql', code: `-- 3. JOIN across three tables
--    Spending by customer segment and city.
SELECT c.segment,
       c.city,
       COUNT(DISTINCT c.customer_id) AS customers,
       ROUND(SUM(t.amount), 2)       AS total_spend
FROM bank.transactions AS t
JOIN bank.accounts  AS a ON a.account_id  = t.account_id
JOIN bank.customers AS c ON c.customer_id = a.customer_id
WHERE t.direction = 'debit'
GROUP BY c.segment, c.city
ORDER BY total_spend DESC;`,
      caption: { zh: '**連表。** transaction 表冇客戶分層，要經戶口行去客戶。JOIN 完之後 granularity 仍然係「一行一筆 transaction」，所以 `SUM(t.amount)` 啱；但數客戶就一定要 `COUNT(DISTINCT …)`，因為同一個客出現好多次。試下改做 `COUNT(*)` 睇個數點變。', en: '**Join.** The transactions table has no customer segment, so walk through accounts to customers. After the joins the grain is still "one row per transaction", so `SUM(t.amount)` is right; counting customers needs `COUNT(DISTINCT …)` because each customer appears many times. Change it to `COUNT(*)` and watch the number change.' } },
    { t: 'code', lang: 'sql', code: `-- 4. Window functions: keep every row, add context from its group
--    Each payment with the account's running spend and its size rank.
SELECT account_id,
       txn_ts,
       amount,
       SUM(amount) OVER (PARTITION BY account_id ORDER BY txn_ts) AS running_spend,
       RANK()      OVER (PARTITION BY account_id ORDER BY amount DESC) AS size_rank
FROM bank.transactions
WHERE direction = 'debit'
ORDER BY account_id, txn_ts
LIMIT 50;`,
      caption: { zh: '**開窗。** `PARTITION BY account_id` 即係「每個戶口自己一組」；行數冇減少，每行多咗「呢個戶口去到呢一刻累計使咗幾多」同「呢筆喺呢個戶口排第幾大」。用 GROUP BY 做唔到，因為佢會將行摺埋。fraud feature （「呢筆係咪呢張卡 90 日內最大」）就係咁計。', en: '**Window.** `PARTITION BY account_id` means "each account is its own group"; no rows are lost, and each gains "this account\'s cumulative spend up to this moment" and "this payment\'s size rank within the account". GROUP BY cannot do this because it folds rows away. Fraud features ("is this the card\'s largest payment in 90 days?") are computed this way.' } },
    { t: 'callout', kind: 'tip', body: {
      zh: '去 [SQL 實驗室](/gcp/bigquery/playground/) 將上面四段逐段跑一次，每次改一樣嘢（刪一個 WHERE 條件、加一欄去 GROUP BY、將 INNER JOIN 改做 LEFT JOIN），睇結果行數點變。十五分鐘親手改，好過讀一個鐘。',
      en: 'Open the [SQL playground](/gcp/bigquery/playground/) and run the four blocks one at a time, changing one thing each time (drop a WHERE condition, add a column to GROUP BY, turn an INNER JOIN into a LEFT JOIN) and watching the row count change. Fifteen minutes of editing beats an hour of reading.',
    } },
    { t: 'say', audience: { zh: '面試：解釋點解要分開兩類 database', en: 'Interview: why two kinds of database' },
      en: 'The short version is physics. A transaction needs one whole record, so operational databases store data row by row and find it with an index. An analytical question needs a few columns across every record, so analytical databases store data column by column and scan it in parallel. You cannot lay the same bytes out both ways at once, so enterprises keep two copies and a pipeline between them, and products that blur the line still keep both layouts internally.',
      zh: '簡單講係物理問題。transaction 需要成條紀錄，所以 operational database 一行一行咁儲，用 index 搵。分析問題需要所有紀錄嘅其中幾欄，所以分析型 database 一欄一欄咁儲，平行 scan。同一堆 byte 冇可能同時用兩種方法排，所以企業會留兩份，中間用 pipeline 連住；就算係模糊咗界線嘅產品，內部都係保留兩種佈局。' },

    { t: 'quiz', id: 'quiz:foundations/databases', title: { zh: '章節測驗：database', en: 'Chapter quiz: databases' }, questions: [
      {
        q: { zh: '客人 CTO 話：「我哋個 Postgres 而家 2 TB，report 愈嚟愈慢，我諗住換一部大三倍嘅機。」你嘅最佳回應係：', en: 'A customer CTO says: "Our Postgres is 2 TB, reports keep getting slower, I plan to move to a machine three times the size." Your best response is:' },
        options: [
          { zh: '同意，加大機最簡單', en: 'Agree; a bigger machine is simplest' },
          { zh: '先問慢嘅係 transaction 定 report。如果係 report，問題係 row-oriented engine 做 scan 型工作；將分析負載抄去 columnar analytics engine，transaction 庫可能根本唔使升級', en: 'First ask whether transactions or reports are slow. If reports, the problem is a row engine doing scan-shaped work; replicate the analytical load to a columnar engine and the transactional database may not need upgrading at all' },
          { zh: '建議即刻換做 NoSQL', en: 'Recommend switching to NoSQL at once' },
          { zh: '建議刪除舊 data', en: 'Recommend deleting old data' },
        ],
        answer: 1,
        explain: { zh: '加大機係用錢買時間，report 繼續同 transaction 搶資源。分開工作形狀先係結構性解決。NoSQL 同 report 慢冇關係。', en: 'A bigger machine buys time with money while reports keep competing with transactions. Separating the shapes of work is the structural fix. NoSQL has nothing to do with slow reports.' },
      },
      {
        q: { zh: '一張 columnar 表有 100 欄、每欄大細相若。query SELECT region, SUM(revenue) FROM t WHERE year = 2026 GROUP BY region，未計 partition 同 compression，大約要讀成 張 table 幾多 data？', en: 'A columnar table has 100 columns of similar size. For SELECT region, SUM(revenue) FROM t WHERE year = 2026 GROUP BY region, before partitioning and compression, roughly what share of the table is read?' },
        options: ['~0.03%', '~3%', '~50%', '100%'],
        answer: 1,
        explain: { zh: 'Query 提到 3 欄：region、revenue、year。3 ÷ 100 = 3%。row-oriented 要讀 100%。如果表再按 year partition，仲可以再剪走其他年份。', en: 'The query names 3 columns: region, revenue, year. 3 ÷ 100 = 3%. A row store reads 100%. If the table is also partitioned by year, the other years are pruned as well.' },
      },
      {
        q: { zh: '邊個 workload**最唔適合**放喺 columnar 分析型 database？', en: 'Which workload is the **worst** fit for a columnar analytical database?' },
        options: [
          { zh: '每晚計全公司各產品線嘅利潤', en: 'Computing nightly profit by product line for the whole company' },
          { zh: 'Training ML model 之前抽取兩年嘅 feature', en: 'Extracting two years of features before training an ML model' },
          { zh: '電商結帳時扣庫存同建立訂單', en: 'Decrementing stock and creating the order at e-commerce checkout' },
          { zh: '監管 report：按客戶類別匯總風險敞口', en: 'A regulatory report summing exposure by customer type' },
        ],
        answer: 2,
        explain: { zh: '結帳係逐筆、要 ACID、毫秒級、高並發嘅寫入：教科書式 OLTP。其餘三個都係掃大量行、只用幾欄。', en: 'Checkout is a per-record, ACID, millisecond, high-concurrency write: textbook OLTP. The other three scan many rows and use few columns.' },
      },
      {
        q: { zh: '同事話：「Bigtable 係 wide-column，即係 columnar，所以好啱做 BI report。」邊度錯？', en: 'A colleague says: "Bigtable is wide-column, so it is columnar, so it is great for BI reports." What is wrong?' },
        options: [
          { zh: '冇錯', en: 'Nothing' },
          { zh: 'Wide-column 係按 row key 讀寫嘅營運型 NoSQL data model，唔係為分析 scan 而設嘅 columnar 佈局；冇 JOIN，只有 row key 有 index', en: 'Wide-column is an operational NoSQL data model read and written by row key, not a columnar layout built for analytical scans; it has no JOINs and only the row key is indexed' },
          { zh: '錯在 Bigtable 其實係 relational', en: 'Bigtable is in fact relational' },
          { zh: '錯在 BI report 唔需要 database', en: 'BI reports do not need a database' },
        ],
        answer: 1,
        explain: { zh: '兩個名好似但係兩回事。Wide-column 為「按 key 低 latency 讀寫海量 data」優化；BI 嘅即興 aggregation 同 JOIN 係 columnar analytics engine 嘅工作。', en: 'The names are close but mean different things. Wide-column is optimised for low-latency reads and writes by key over huge data; ad-hoc aggregation and JOINs for BI are the job of a columnar analytical engine.' },
      },
      {
        q: { zh: '一間遊戲公司要儲玩家嘅 real-time session 狀態：每次 request 按 player_id 攞，要 1 ms 左右，data 幾個鐘就過期。最啱係：', en: 'A game company needs to store live player session state: fetched by player_id on every request, in about 1 ms, expiring within hours. The best fit is:' },
        options: [{ zh: 'Key-value storage', en: 'A key-value store' }, { zh: 'Columnar data warehouse', en: 'A columnar warehouse' }, { zh: 'Graph database', en: 'A graph database' }, { zh: 'Relational database 加十個 JOIN', en: 'A relational database with ten JOINs' }],
        answer: 0,
        explain: { zh: 'Access 模式係「永遠按一個 key 攞一嚿值」，要極低 latency，data 短命。呢個正正係 key-value 嘅本業；用 relational 都做到，但係大材小用同慢啲。', en: 'The access pattern is "always fetch one value by one key", with very low latency and short-lived data. That is exactly what key-value is for; relational would work but is overkill and slower.' },
      },
      {
        q: { zh: '以下 SQL 想計「每個客戶分層嘅平均戶口結餘」，但結果偏高。問題最可能喺邊？ SELECT c.segment, AVG(a.balance) FROM bank.customers c JOIN bank.accounts a ON a.customer_id = c.customer_id JOIN bank.transactions t ON t.account_id = a.account_id GROUP BY c.segment', en: 'This SQL is meant to compute "average account balance per customer segment" but the result is skewed high. Where is the most likely problem? SELECT c.segment, AVG(a.balance) FROM bank.customers c JOIN bank.accounts a ON a.customer_id = c.customer_id JOIN bank.transactions t ON t.account_id = a.account_id GROUP BY c.segment' },
        options: [
          { zh: 'AVG 唔可以同 GROUP BY 一齊用', en: 'AVG cannot be used with GROUP BY' },
          { zh: '多餘咗 JOIN transaction 表：每個戶口嘅 balance 按佢有幾多筆 transaction 重複咗，transaction 多嘅戶口比重變大，冇 transaction 嘅戶口仲會消失', en: 'The join to transactions is unnecessary: each account\'s balance is repeated once per transaction, so busy accounts are over-weighted and accounts with no transactions disappear' },
          { zh: '應該用 HAVING', en: 'It should use HAVING' },
          { zh: '缺少 ORDER BY', en: 'ORDER BY is missing' },
        ],
        answer: 1,
        explain: { zh: 'JOIN fan-out 將 granularity 由「一行一個戶口」變成「一行一筆 transaction」。query 冇報錯，個數似模似樣，但係錯嘅。刪走嗰個 JOIN 就啱。', en: 'Join fan-out changes the grain from "one row per account" to "one row per transaction". The query raises no error and the number looks plausible, but it is wrong. Remove that join.' },
      },
      {
        q: { zh: '你要喺每筆 transaction 旁邊顯示「呢筆佔該戶口當月總支出嘅百分比」，同時保留每一筆 transaction。應該用乜？', en: 'You need to show, beside every transaction, "this payment as a percentage of the account\'s spending that month", keeping every transaction. What should you use?' },
        options: [{ zh: 'GROUP BY account_id', en: 'GROUP BY account_id' }, { zh: 'HAVING', en: 'HAVING' }, { zh: 'LIMIT', en: 'LIMIT' }, { zh: 'Window function：SUM(amount) OVER (PARTITION BY account_id, 月份)', en: 'A window function: SUM(amount) OVER (PARTITION BY account_id, month)' }],
        answer: 3,
        explain: { zh: 'GROUP BY 會將 transaction 摺成每個戶口一行，個別 transaction 就冇咗。Window function 計到組嘅總數，同時保留每一行。', en: 'GROUP BY folds the transactions into one row per account and the individual payments are gone. A window function computes the group total while keeping every row.' },
      },
      {
        q: { zh: '一個客人話：「我哋想用一個 HTAP database 取代 data warehouse，慳返條 pipeline。」邊個回應最持平？', en: 'A customer says: "We want one HTAP database to replace the warehouse and save the pipeline." Which response is most balanced?' },
        options: [
          { zh: '啱，HTAP 已經令 data warehouse 過時', en: 'Right, HTAP has made the warehouse obsolete' },
          { zh: 'HTAP 完全冇用', en: 'HTAP is useless' },
          { zh: '如果分析只涉及呢一個 database 嘅近期 data、規模中等，HTAP 好啱而且慳到 pipeline；但跨系統整合、多年歷史同大量 analyst 並發，仍然需要 data warehouse', en: 'If the analysis covers recent data from that one database at moderate scale, HTAP fits and saves a pipeline; cross-system integration, years of history and many concurrent analysts still need a warehouse' },
          { zh: '應該改用 key-value database', en: 'Use a key-value database instead' },
        ],
        answer: 2,
        explain: { zh: 'HTAP 內部一樣保留 row-oriented 同 columnar 兩份，columnar 嗰份通常受 memory 限制，亦只見到呢一個 database 嘅 data。佢係 data warehouse 嘅補充，唔係替代。講得出邊界先係 L300 嘅答案。', en: 'HTAP still keeps a row copy and a column copy internally; the column copy is usually bounded by memory and sees only that one database\'s data. It complements a warehouse and does not replace it. Naming the boundary is what makes the answer L300.' },
      },
    ] },

    { t: 'sources', items: [
      { label: 'Google Cloud blog: Inside Capacitor, BigQuery\'s next-generation columnar storage format (encodings, row reordering, nested fields)', url: 'https://cloud.google.com/blog/products/bigquery/inside-capacitor-bigquerys-next-generation-columnar-storage-format', date: '2026-12-12' },
      { label: 'Google Cloud blog: BigQuery under the hood (execution tree, slots, shuffle, separation of storage and compute)', url: 'https://cloud.google.com/blog/products/bigquery/bigquery-under-the-hood', date: '2026-12-12' },
      { label: 'BigQuery docs: Overview of BigQuery storage', url: 'https://docs.cloud.google.com/bigquery/docs/storage_overview', date: '2026-12-12' },
      { label: 'BigQuery docs: Estimate and control costs (LIMIT does not reduce bytes billed on non-clustered tables; table preview is free)', url: 'https://docs.cloud.google.com/bigquery/docs/best-practices-costs', date: '2026-12-12' },
      { label: 'BigQuery docs: Cloud SQL federated queries (use a read replica)', url: 'https://docs.cloud.google.com/bigquery/docs/cloud-sql-federated-queries', date: '2026-12-12' },
      { label: 'AlloyDB docs: About the columnar engine (in-memory column store for HTAP)', url: 'https://docs.cloud.google.com/alloydb/docs/columnar-engine/about', date: '2026-12-12' },
      { label: 'Spanner docs: Columnar engine', url: 'https://docs.cloud.google.com/spanner/docs/columnar-engine', date: '2026-12-12' },
      { label: 'Bigtable docs: Overview (sorted map, row key as the only index, tablets)', url: 'https://docs.cloud.google.com/bigtable/docs/overview', date: '2026-12-12' },
      { label: 'Firestore docs: Quotas and limits (document size)', url: 'https://docs.cloud.google.com/firestore/quotas', date: '2026-12-12' },
      { label: 'Firestore docs: Editions overview (MongoDB compatibility)', url: 'https://docs.cloud.google.com/firestore/docs/editions-overview', date: '2026-12-12' },
      { label: 'Spanner docs: Spanner Graph overview', url: 'https://docs.cloud.google.com/spanner/docs/graph/overview', date: '2026-12-12' },
    ] },
  ],
};
