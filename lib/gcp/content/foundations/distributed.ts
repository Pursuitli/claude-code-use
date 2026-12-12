import type { Chapter } from '../../types';

export const chapter: Chapter = {
  id: 'foundations/distributed',
  title: { zh: 'Distributed 系統：ACID、scaling、replication、consistency', en: 'Distributed systems: ACID, scaling, replication, consistency' },
  summary: {
    zh: '一部機唔夠用、亦唔夠穩陣嗰陣，database 點樣分工、點樣保證筆數唔會錯、點樣喺機器死咗之後仍然答到你。呢章係之後理解 Cloud SQL、AlloyDB 同 Spanner 點解唔同嘅地基。',
    en: 'What a database does when one machine is neither big enough nor safe enough: how it splits work, keeps the numbers right, and keeps answering after a machine dies. This chapter is the foundation for understanding why Cloud SQL, AlloyDB and Spanner differ.',
  },
  minutes: 40,
  outcomes: [
    { zh: '用「partition、並行、協調」三步解釋任何 distributed data 系統，並講得出 shuffle 點解貴', en: 'Explain any distributed data system as partition, parallelise, coordinate, and say why a shuffle is expensive' },
    { zh: '用一筆轉帳講清楚 ACID 每個字母，以及「eventually consistent」放棄咗啲乜', en: 'Explain each letter of ACID with one money transfer, and what “eventually consistent” gives up' },
    { zh: '判斷一個 workload 應該向上擴、用 read replica、自己 shard，定係用 distributed SQL', en: 'Judge whether a workload should scale up, add read replicas, shard by hand or move to distributed SQL' },
    { zh: '正確講出 CAP 同 PACELC，將 sync／async／quorum 對應返 RPO、RTO 同 latency', en: 'State CAP and PACELC correctly and map sync, async and quorum replication to RPO, RTO and latency' },
    { zh: '將 99.99% 同 99.999% 換算成每年分鐘數，並計出一條依賴鏈嘅整體 availability', en: 'Convert 99.99% and 99.999% into minutes per year and compute the availability of a dependency chain' },
  ],
  blocks: [
    { t: 'p', body: {
      zh: '你寫過 app，後面有一個 Postgres，一路都好地地。企業 database 嘅難題由兩個問題開始：**部機唔夠大點算？部機死咗點算？** 兩個答案都係「用多過一部機」，而一用多過一部機，就要面對機器之間嘅 network 會慢、會斷、會唔同步。呢章四個概念，全部係呢件事嘅唔同角度。',
      en: 'You have shipped apps with one Postgres behind them and it was fine. Enterprise database problems start with two questions: **what if the machine is not big enough, and what if it dies?** Both answers are “use more than one machine”, and the moment you do, you inherit a network between machines that can be slow, can break and can disagree. The four concepts in this chapter are four views of that single fact.',
    } },
    { t: 'cards', cols: 2, items: [
      { title: { zh: '1. distributed compute', en: '1. Distributed computing' }, kind: 'transform', body: { zh: '將 data 切開、分頭做、再夾返埋。分析型系統嘅核心。', en: 'Cut the data up, work in parallel, put it back together. The heart of analytical systems.' } },
      { title: { zh: '2. ACID transaction', en: '2. ACID transactions' }, kind: 'store', body: { zh: '錢唔可以憑空出現或者消失。transaction 型系統嘅核心承諾。', en: 'Money must not appear or vanish. The core promise of transactional systems.' } },
      { title: { zh: '3. 向上擴 vs 向外擴', en: '3. Scale up vs scale out' }, kind: 'app', body: { zh: '買大啲嘅機，定係買多啲機？後者點解咁難。', en: 'Buy a bigger machine, or more machines? And why the second is so hard.' } },
      { title: { zh: '4. replication、consistency、availability', en: '4. Replication, consistency, availability' }, kind: 'gov', body: { zh: '抄多幾份先至唔怕死機，但幾份之間幾時先算「一樣」？', en: 'Copies protect you from failure, but when do the copies count as “the same”?' } },
    ] },

    { t: 'h', id: 'distributed-computing', text: { zh: '一、distributed compute', en: '1. Distributed computing' } },
    { t: 'concept', c: {
      id: 'distributed-computing',
      title: { zh: 'Distributed compute', en: 'Distributed computing' },
      en: 'Distributed computing',
      oneLine: { zh: '將一件大到一部機做唔切嘅工作，切開俾好多部機同時做，再將結果合併。', en: 'Split a job too big for one machine across many machines working at once, then merge the results.' },
      plain: {
        zh: '永遠係三步：**partition （partition）** 將 data 切成細塊，每塊放喺唔同機器；**並行（parallelise）** 每部機只處理自己嗰塊；**協調（coordinate）** 有一個角色負責派工作、收結果、處理死咗嘅機。\n\n分析型 query 嘅典型做法叫 **scatter / gather**：協調者將 query「散」俾所有 worker，每個 worker 掃自己嘅 partition 並做局部匯總，再「收」返嚟合併。呢種 architecture 叫 [[mpp|MPP]]（massively parallel processing）。\n\n最貴嘅一步係 **[[shuffle]]**：當 compute 需要「同一個 key 嘅 row 要喺同一部機」（例如 `GROUP BY customer_id` 或者 `JOIN`），worker 之間就要經 network 重新派發 data。Shuffle 幾多 data，往往決定咗條 query 幾慢、幾貴。',
        en: 'It is always three steps. **Partition** the data into chunks that live on different machines; **parallelise** so each machine handles only its own chunk; **coordinate** with one role that hands out work, collects results and deals with dead machines.\n\nThe typical analytical pattern is **scatter / gather**: a coordinator scatters the query to every worker, each worker scans its partition and pre-aggregates, and the coordinator gathers and merges. That architecture is called [[mpp|MPP]] (massively parallel processing).\n\nThe expensive step is the **[[shuffle]]**: when an operation needs all rows with the same key on the same machine (`GROUP BY customer_id`, or a `JOIN`), workers must redistribute data to each other over the network. How much data gets shuffled often decides how slow and how costly a query is.',
      },
      analogy: {
        zh: '人口普查。唔會搵一個人數晒全港，而係每區派一隊人各自數（scatter），每隊交一張 partition 總表，統計處加埋（gather）。如果要統計「同一間公司嘅員工住喺邊」，就要將各區嘅表按公司重新分揀一次，先可以計：嗰下重新分揀就係 shuffle，亦係最花時間嘅一步。\n\n比喻唔準嘅地方：普查員唔會數到一半消失。真實集群入面機器會死，所以協調者要識得將嗰部機嘅工作重派。',
        en: 'A census. Nobody counts a whole city alone: each district sends its own team (scatter), each team hands in one district summary, and the statistics office adds them up (gather). If the question is “where do employees of the same company live”, the district sheets must first be re-sorted by company before anything can be counted: that re-sort is the shuffle, and it is the slowest step.\n\nWhere the analogy breaks: census workers do not vanish mid-count. In a real cluster machines do die, so the coordinator must know how to reassign their work.',
      },
      bridge: {
        zh: '你做過 batch job：將一百萬個文件分俾幾十個 worker 各自 call LLM，再收集結果。嗰個就係 scatter / gather，而且冇 shuffle，所以好易做（embarrassingly parallel）。database 難在佢嘅工作通常**唔係**互相獨立：join 同 group by 要 worker 之間交換 data。',
        en: 'You have run batch jobs: fan a million documents out to dozens of workers that each call an LLM, then collect the outputs. That is scatter / gather with no shuffle, which is why it is easy (embarrassingly parallel). Databases are harder because their work is usually **not** independent: joins and group-bys make workers exchange data.',
      },
      flow: {
        title: { zh: '一條分析 query 點樣 scatter / gather', en: 'How one analytical query scatters and gathers' },
        cols: [
          { label: { zh: 'Query', en: 'Query' }, nodes: [{ id: 'q', label: 'SQL', sub: { zh: '每個客嘅總額', en: 'total per customer' }, kind: 'app' }] },
          { label: { zh: '協調', en: 'Coordinate' }, nodes: [{ id: 'co', label: { zh: '協調者', en: 'Coordinator' }, sub: { zh: '砌計劃、派工', en: 'plans, assigns' }, kind: 'neutral', note: { zh: '將 SQL 變成分階段嘅執行計劃，決定每階段用幾多 worker。Worker 死咗，佢將嗰一份工作重派。', en: 'Turns the SQL into a staged plan and decides how many workers each stage gets. When a worker dies it reassigns that piece of work.' } }] },
          { label: { zh: 'Scan （並行）', en: 'Scan (parallel)' }, nodes: [
            { id: 'w1', label: 'Worker 1', sub: { zh: 'Partition A', en: 'partition A' }, kind: 'store', note: { zh: '只讀自己嗰個 partition，並盡量喺本地先 filter 同局部匯總，等之後要搬嘅 data 少啲。', en: 'Reads only its own partition, and filters and pre-aggregates locally so that less data has to move later.' } },
            { id: 'w2', label: 'Worker 2', sub: { zh: 'Partition B', en: 'partition B' }, kind: 'store' },
            { id: 'w3', label: 'Worker 3', sub: { zh: 'Partition C', en: 'partition C' }, kind: 'store' },
          ] },
          { label: 'Shuffle', nodes: [{ id: 'sh', label: 'Shuffle', sub: { zh: '按 key 重新派發', en: 'redistribute by key' }, kind: 'ingest', note: { zh: '同一個 customer_id 嘅 row 可能散落三個 partition。按 key 做 hash，保證同一個 key 去同一個 downstream worker。呢步經 network 搬 data，係最貴嘅一步；data 傾斜（一個 key 佔大半）會令一個 worker 做死。', en: 'Rows for one customer_id may sit in all three partitions. Hashing by key guarantees that a key lands on a single downstream worker. This step moves data over the network and is the most expensive; skew (one key holding most of the rows) overloads a single worker.' } }] },
          { label: { zh: '匯總（並行）', en: 'Aggregate (parallel)' }, nodes: [
            { id: 'a1', label: 'Worker 4', sub: { zh: 'key 範圍 1', en: 'key range 1' }, kind: 'transform' },
            { id: 'a2', label: 'Worker 5', sub: { zh: 'key 範圍 2', en: 'key range 2' }, kind: 'transform' },
          ] },
          { label: { zh: '合併', en: 'Gather' }, nodes: [{ id: 'r', label: { zh: '結果', en: 'Result' }, kind: 'analytics' }] },
        ],
        edges: [
          { from: 'q', to: 'co' }, { from: 'co', to: 'w1', animated: true }, { from: 'co', to: 'w2', animated: true }, { from: 'co', to: 'w3', animated: true },
          { from: 'w1', to: 'sh', animated: true }, { from: 'w2', to: 'sh', animated: true }, { from: 'w3', to: 'sh', animated: true },
          { from: 'sh', to: 'a1', animated: true }, { from: 'sh', to: 'a2', animated: true }, { from: 'a1', to: 'r' }, { from: 'a2', to: 'r' },
        ],
        caption: { zh: '撳節點睇解釋。你會喺 Module 3 見到 BigQuery 嘅執行 engine 就係呢個形狀。', en: 'Click a node for detail. In Module 3 you will see that BigQuery’s execution engine has exactly this shape.' },
      },
      example: {
        zh: '[!illus] 一間零售商有 20 億行 sales 記錄，CFO 要「每間分店每個月嘅 gross margin」。一部機順序掃要以小時計；切成 2,000 個 partition 俾 2,000 個 worker 各掃一百萬行，每個只需要幾秒，再按「分店 + 月份」shuffle 同匯總。牆上時鐘由幾個鐘變成十幾秒，但總 compute 量冇少到，只係攤開咗：你係用機器數量換時間。',
        en: '[!illus] A retailer has 2 billion sales rows and the CFO wants gross margin per store per month. One machine scanning sequentially takes hours; cut into 2,000 partitions for 2,000 workers, each scans a million rows in seconds, followed by a shuffle and aggregation on store + month. Wall-clock time drops from hours to tens of seconds, but the total compute has not shrunk, it has been spread out: you trade machine count for time.',
      },
      why: {
        zh: '因為 data 增長快過單機硬件。而且一有幾百部機，「有機死咗」就唔係意外，而係每日都發生嘅常態：系統一定要設計成局部失敗之後自動 retry，而唔係成個 job 重頭嚟。對你嘅對話嚟講，呢個解釋咗點解雲端 data warehouse 可以「按 usage 收費」：compute 係臨時借返嚟嘅一大班 worker。',
        en: 'Because data grows faster than single-machine hardware. And with hundreds of machines, “a machine died” is not an accident but a daily event: the system must be built to retry the failed piece automatically instead of restarting the whole job. For your conversations, this is also why a cloud warehouse can charge by usage: the compute is a large crowd of workers borrowed for a moment.',
      },
      relates: [
        { label: { zh: 'Partition 與 partition pruning', en: 'Partitioning and pruning' }, note: { zh: '切得啱，query 可以成個 partition 唔使掃；見「database」同 BigQuery 章節。', en: 'Cut the data well and a query can skip whole partitions; see the databases and BigQuery chapters.' }, href: '/gcp/foundations/databases/' },
        { label: { zh: 'Pipeline engine', en: 'Pipeline engines' }, note: { zh: 'Spark 同 Beam 呢類 engine 做嘅就係同一套：partition、並行、shuffle。', en: 'Engines such as Spark and Beam do exactly this: partition, parallelise, shuffle.' }, href: '/gcp/foundations/pipelines/' },
        { label: { zh: '本章第三節', en: 'Section 3 of this chapter' }, note: { zh: '分析型系統 distributed 相對容易（只讀）；transaction 型系統要 distributed 就難好多，因為要改 data。', en: 'Distributing analytics is comparatively easy (read-only); distributing transactions is far harder because data is being changed.' } },
      ],
      misconceptions: [
        { wrong: { zh: '加一倍機器，速度就快一倍。', en: 'Twice the machines means twice the speed.' }, right: { zh: '只有可以並行嗰部分先會快。協調、shuffle、同 data 傾斜都唔會跟住機器數量縮細（Amdahl’s law）。一條要 shuffle 成張大表嘅 join，加機器幫助有限。', en: 'Only the parallelisable part speeds up. Coordination, shuffle and skew do not shrink with machine count (Amdahl’s law). A join that must shuffle an entire large table gains little from more machines.' } },
        { wrong: { zh: 'Distributed = 平啲。', en: 'Distributed means cheaper.' }, right: { zh: 'Distributed 係買時間同買上限，唔係買平。總 compute 量通常仲多咗（多咗 network 搬運同協調）。細 data 用單機往往又快又平。', en: 'Distribution buys time and headroom, not thrift. Total compute usually goes up (network transfer and coordination are added). For small data a single machine is often both faster and cheaper.' } },
        { wrong: { zh: '機器故障係罕見 event，出事先算。', en: 'Machine failure is rare; deal with it when it happens.' }, right: { zh: '[!illus] 一部機一年壞一次，1,000 部機就大約每日壞三部。大集群入面故障係背景噪音，設計要當佢一定發生。', en: '[!illus] If one machine fails once a year, a thousand machines lose about three a day. In a large cluster failure is background noise and the design must assume it.' } },
      ],
      levels: {
        l100: { zh: '大 data query 快，係因為幾千部機同時各做一小份，再將答案加埋。', en: 'Big-data queries are fast because thousands of machines each do a small piece at once and the answers are added up.' },
        l200: { zh: '執行計劃分成多個階段：scan 階段各 worker 讀自己嘅 partition 並局部匯總；遇到 join 或者 group by 就要 shuffle，按 key 重新派發；最後協調者合併。調校嘅重點係減少要讀同要 shuffle 嘅 data：partition pruning、先 filter 後 join、細表 broadcast 俾所有 worker 以避開 shuffle。', en: 'The plan is split into stages: scan workers read their partitions and pre-aggregate; a join or group-by forces a shuffle that redistributes by key; the coordinator merges. Tuning is about reading and shuffling less: partition pruning, filtering before joining, broadcasting a small table to every worker to avoid a shuffle.' },
        l300: { zh: '失敗模式：(1) **data 傾斜**：一個熱門 key 令一個 worker 收到大部分 data，其餘 worker 閒住等佢；(2) **shuffle 溢出**：中間結果大過 memory 要落碟，慢一個數量級；(3) **拖尾（stragglers）**：成個階段要等最慢嗰個 worker，所以 engine 會做投機性 retry；(4) **協調者成為 bottleneck**：最終結果要經一個節點返回，`ORDER BY` 冇 `LIMIT` 會逼佢排序全部 data。retry 要 security，就要求每個階段嘅輸出係確定而且可以重做（idempotent）。', en: 'Failure modes: (1) **skew**: one hot key sends most rows to one worker while the rest idle; (2) **shuffle spill**: intermediate data exceeds memory and spills to disk, an order of magnitude slower; (3) **stragglers**: a stage waits for its slowest worker, so engines launch speculative retries; (4) **the coordinator as bottleneck**: the final result returns through one node, and an `ORDER BY` without `LIMIT` forces it to sort everything. Safe retries require every stage’s output to be deterministic and repeatable (idempotent).' },
      },
      say: 'A distributed query engine does three things: it partitions the data, runs the work in parallel, and coordinates the results. The part that usually decides cost and latency is the shuffle, so most tuning is really about moving less data between workers.',
      check: {
        q: { zh: '客人話：「我哋將集群由 50 個 node 加到 200 個，但嗰條 report query 幾乎冇快到。」最可能嘅原因係？', en: 'A customer says: “We grew the cluster from 50 to 200 nodes and that report barely got faster.” The most likely cause?' },
        options: [
          { zh: '條 query 被 shuffle 或者 data 傾斜卡住，嗰部分唔會因為多咗機器而並行', en: 'The query is dominated by a shuffle or by skew, which more machines do not parallelise' },
          { zh: '200 個 node 超出咗 distributed 系統嘅理論上限', en: '200 nodes exceeds the theoretical limit of distributed systems' },
          { zh: 'Network 頻寬一定係唔夠，要換更快嘅網卡', en: 'Network bandwidth must be insufficient; faster network cards are needed' },
          { zh: 'Report 工具每次只會用一個 node', en: 'The reporting tool only ever uses one node' },
        ],
        answer: 0,
        explain: { zh: '加機器只會加快可以並行嘅部分。如果一個熱門 key 令大部分 data 去晒同一個 worker，或者條 join 要搬成 張 table，新加嘅 150 個 node 多數時間都係閒住。正確嘅下一步係睇執行計劃，搵出邊個階段最慢。', en: 'More machines only speed up the parallel part. If a hot key sends most rows to one worker, or a join has to move a whole table, the extra 150 nodes mostly sit idle. The right next step is to read the execution plan and find the slow stage.' },
      },
    } },

    { t: 'h', id: 'acid', text: { zh: '二、ACID transaction', en: '2. ACID transactions' } },
    { t: 'concept', c: {
      id: 'acid-transactions',
      title: { zh: 'ACID transaction', en: 'ACID transactions' },
      en: 'ACID transactions',
      oneLine: { zh: '一組操作，要麼全部生效、要麼全部當冇發生過，而且唔會被其他人嘅操作搞亂，確認咗就唔會唔見。', en: 'A group of operations that takes effect entirely or not at all, is not corrupted by anyone else’s work, and never disappears once confirmed.' },
      plain: {
        zh: '用「A 轉 $100 俾 B」睇四個字母：\n\n- **Atomicity（原子性）**：扣 A 同加 B 係一個整體。中途死機，就當兩步都冇做過，唔會出現「扣咗未入」。\n- **Consistency（consistency）**：你聲明咗嘅規則（結餘唔可以負數、外鍵要存在）喺 transaction 前後都成立。留意：database 只會執行你**講咗出嚟**嘅規則。\n- **Isolation（隔離性）**：兩筆轉帳同時行，結果要同「一筆做完先做下一筆」一樣。\n- **Durability（持久性）**：database 答咗你「成功」，之後就算即刻停電，筆數都仲喺度。\n\n**Isolation 有等級，而且預設通常唔係最嚴。** 由鬆到嚴：read committed（只保證讀唔到未 commit 嘅 data）→ repeatable read／snapshot（成個 transaction 睇到同一個時間點嘅 snapshot）→ serializable（等同逐筆執行）。越嚴越 security，但越多 transaction 要等或者被 abort retry。[!fact] PostgreSQL 預設係 read committed，喺呢個等級下，「讀結餘、喺 app 計、寫返」呢種寫法仍然會出 lost update。所以「我哋用緊 ACID database」唔等於「我哋冇併發 bug」。\n\n**「Eventually consistent」放棄咗咩？** 佢只承諾「如果停止寫入，所有 replica 最終會一樣」。佢冇承諾你寫完即刻讀得返、冇承諾兩個人見到同一個結餘、亦冇跨多行嘅原子性。換返嚟嘅係更低 latency 同更 high availability 性。計 like 數冇問題，計錢就唔得。',
        en: 'Read the four letters through “A sends $100 to B”:\n\n- **Atomicity**: debiting A and crediting B are one unit. If the server dies halfway, neither happened; “debited but not credited” cannot exist.\n- **Consistency**: the rules you declared (no negative balance, foreign keys must exist) hold before and after. Note the database only enforces rules you actually **stated**.\n- **Isolation**: two transfers running at once produce the same result as running one after the other.\n- **Durability**: once the database says “success”, the result survives even an immediate power cut.\n\n**Isolation comes in levels, and the default is usually not the strictest.** From loose to strict: read committed (you never read uncommitted data) → repeatable read / snapshot (the whole transaction sees one point-in-time snapshot) → serializable (equivalent to one at a time). Stricter is safer but makes more transactions wait or abort and retry. [!fact] PostgreSQL defaults to read committed, and at that level the pattern “read the balance, compute in the app, write it back” still produces lost updates. So “we use an ACID database” does not mean “we have no concurrency bugs”.\n\n**What does “eventually consistent” give up?** It promises only that if writes stop, all copies will eventually match. It does not promise that you can read your own write straight away, that two people see the same balance, or atomicity across rows. In return you get lower latency and higher availability. Fine for a like counter, not for money.',
      },
      analogy: {
        zh: '複式簿記。每筆分錄一定係一借一貸、同時入帳，冇得只入一邊（atomicity）；借貸要平衡（consistency）；兩個會計唔可以同時改同一頁（isolation）；入咗帳就係墨水寫，唔係鉛筆（durability）。\n\n比喻唔準嘅地方：帳簿靠人自律同事後對數；database 係喺寫入嗰一刻由機器強制執行，錯嘅分錄根本入唔到。',
        en: 'Double-entry bookkeeping. Every entry is a debit and a credit posted together, never one side alone (atomicity); debits must equal credits (consistency); two accountants cannot edit the same page at once (isolation); a posted entry is in ink, not pencil (durability).\n\nWhere the analogy breaks: a ledger relies on discipline and after-the-fact reconciliation; a database enforces this mechanically at write time, so a wrong entry never gets in.',
      },
      bridge: {
        zh: '你喺支付 API 用過 **idempotency key**：同一個 request retry 十次，只會扣一次錢。Idempotency 解決「我唔知上次成功未，可唔可以 security retry」；atomicity 解決「做到一半死咗，會唔會留低半截」。兩樣要一齊用：transaction 保證唔會有半截，idempotency key 保證 retry 唔會變兩筆。下面個 simulator atomicity 嗰一格最後一步就係咁。',
        en: 'You have used an **idempotency key** on payment APIs: retry the same request ten times and the customer is charged once. Idempotency answers “I do not know whether the last attempt succeeded; can I safely retry?”; atomicity answers “if it died halfway, is half of it left behind?”. You need both: the transaction guarantees no half-done state, the idempotency key guarantees the retry does not become a second payment. The last step of the atomicity scenario below shows exactly that.',
      },
      widget: 'foundations/acid',
      example: {
        zh: '[!illus] 一間虛擬銀行做「搶紅包」活動：一個紅包池 $10,000，十萬人同時撳。App 嘅寫法係「讀池結餘 → 夠錢就派 → 寫返新結餘」，database 用預設嘅 read committed。結果派咗 $13,400 出去，因為好多 request 讀到同一個舊結餘。修正方法唔係換 database，而係將邏輯寫成一句 `UPDATE pool SET balance = balance - 5 WHERE balance >= 5`，或者提升到 serializable 並處理 retry。',
        en: '[!illus] A virtual bank runs a “red packet” promotion: a $10,000 pool and a hundred thousand people tapping at once. The app does “read pool balance → if enough, pay → write the new balance” on the default read committed level. It pays out $13,400 because many requests read the same old balance. The fix is not a new database: write the logic as a single `UPDATE pool SET balance = balance - 5 WHERE balance >= 5`, or raise the level to serializable and handle retries.',
      },
      why: {
        zh: '凡係「記錄系統（system of record）」：帳戶、訂單、庫存、保單，錯一筆就係真金白銀或者監管問題。ACID 將「點樣保證啱」由每個 app 開發者嘅責任，變成 database 嘅責任。冇咗佢，每個團隊都要自己寫補償邏輯同對數程序，而且一定寫漏。',
        en: 'For any system of record (accounts, orders, inventory, policies) one wrong entry is real money or a regulatory finding. ACID moves “how do we keep it correct” from every application developer to the database. Without it every team writes its own compensation logic and reconciliation jobs, and always misses a case.',
      },
      relates: [
        { label: 'OLTP', note: { zh: 'Transaction 型 database 就係為 ACID 而設計；分析型倉庫傳統上唔係。', en: 'Transactional databases are designed around ACID; analytical warehouses traditionally are not.' }, href: '/gcp/foundations/databases/' },
        { label: { zh: 'Replication （本章第四節）', en: 'Replication (section 4)' }, note: { zh: 'Durability 喺一部機係「寫咗落碟」；喺多部機就變成「幾多個 replica 確認咗」。', en: 'On one machine durability means “it is on disk”; across machines it becomes “how many copies confirmed it”.' } },
        { label: { zh: '跨 shard transaction （第三節）', en: 'Cross-shard transactions (section 3)' }, note: { zh: 'Data 一分開放，atomicity 就要靠 two-phase commit，成本高好多。', en: 'Once data is split across machines, atomicity needs two-phase commit, which costs far more.' } },
      ],
      misconceptions: [
        { wrong: { zh: 'ACID 個 C 同 CAP 個 C 係同一樣嘢。', en: 'The C in ACID and the C in CAP are the same thing.' }, right: { zh: '唔係。ACID 嘅 consistency 係「你聲明嘅業務規則成立」；CAP 嘅 consistency 係「所有 replica 睇落好似得一份咁」（linearizability）。面試成日有人撈亂。', en: 'No. ACID consistency means “your declared business rules hold”; CAP consistency means “all copies behave as if there were one” (linearizability). People conflate them in interviews all the time.' } },
        { wrong: { zh: '用咗 ACID database，就唔會有併發問題。', en: 'An ACID database means no concurrency problems.' }, right: { zh: '視乎 isolation level。大部分 database 預設唔係 serializable，某啲異常（lost update、write skew）仍然會發生。要問：「你哋行緊邊個 isolation level？」', en: 'It depends on the isolation level. Most databases do not default to serializable, and some anomalies (lost update, write skew) still occur. The question to ask is “which isolation level are you running?”' } },
        { wrong: { zh: 'NoSQL 就係冇 transaction。', en: 'NoSQL means no transactions.' }, right: { zh: '舊印象。好多 NoSQL 而家支援單行甚至多文件 transaction，只係範圍、效能同預設 consistency 各有唔同。要逐個產品睇佢實際保證啲乜。', en: 'An outdated picture. Many NoSQL stores now offer single-row or even multi-document transactions; scope, performance and default consistency differ. Check what each product actually guarantees.' } },
      ],
      levels: {
        l100: { zh: 'ACID 即係：轉帳唔會扣咗錢但冇入帳，兩個人同時操作唔會計錯數，確認咗嘅 transaction 唔會唔見。', en: 'ACID means a transfer never debits without crediting, two simultaneous operations never produce a wrong total, and a confirmed transaction never disappears.' },
        l200: { zh: '機制：**write-ahead log（WAL）**，改 data 之前先將「打算做咩」順序寫落 log 並 fsync，commit 就係 log 入面一條記錄。死機重啟時，有 commit 記錄嘅重做（redo），冇嘅還原（undo）：一個機制同時俾到 atomicity 同 durability。Isolation 用鎖或者 **MVCC**（每行保留多個版本，讀嘅人睇舊版本，唔使等寫嘅人）。trade-off：isolation 越嚴，throughput 越低、retry 越多。', en: 'Mechanism: a **write-ahead log (WAL)**. Before changing data, the intent is appended to a log and fsynced; a commit is one record in that log. On restart, transactions with a commit record are redone and those without are undone: one mechanism gives both atomicity and durability. Isolation uses locks or **MVCC** (each row keeps several versions; readers see an older version and do not wait for writers). Trade-off: the stricter the isolation, the lower the throughput and the more retries.' },
        l300: { zh: '異常同等級：read committed 容許 non-repeatable read 同 lost update；snapshot isolation 擋到呢兩樣，但容許 **write skew**（兩個 transaction 各自讀到「仲有一個醫生當值」，各自落更，結果冇人當值）；serializable 先全部擋晒。[!fact] PostgreSQL 嘅 repeatable read 實際係 snapshot isolation，serializable 用 SSI（偵測衝突後 abort 其中一個，app 一定要識 retry）。Durability 嘅細節：`fsync` 係每次 commit 最貴嘅一步，所以 engine 會做 group commit；任何「為咗快而異步 commit」嘅設定，都係用幾毫秒到幾百毫秒嘅 data 換 throughput。distributed 之後，commit 仲要等其他 replica 確認，見第四節。', en: 'Anomalies by level: read committed allows non-repeatable reads and lost updates; snapshot isolation blocks both but allows **write skew** (two transactions each read “one other doctor is still on call”, each signs off, nobody is on call); only serializable blocks everything. [!fact] PostgreSQL’s repeatable read is really snapshot isolation, and its serializable level uses SSI (detect a conflict, abort one side; the application must retry). On durability: `fsync` is the costliest step of each commit, so engines batch them (group commit); any “asynchronous commit for speed” setting trades a few to a few hundred milliseconds of data for throughput. Once distributed, a commit also waits for other copies to confirm; see section 4.' },
      },
      say: 'ACID is the guarantee that a transfer either fully happens or does not happen at all, that concurrent transfers cannot corrupt each other, and that a confirmed result survives a crash. The detail I always check is the isolation level, because most databases do not run serializable by default.',
      check: {
        q: { zh: '一個 fintech 客人話：「我哋用 Postgres，所以雙重扣款係冇可能發生嘅。」你應該點回應？', en: 'A fintech customer says: “We run on Postgres, so a double charge cannot happen.” What is the right response?' },
        options: [
          { zh: '同意：Postgres 係 ACID，所以併發問題已經全部解決', en: 'Agree: Postgres is ACID, so all concurrency problems are solved' },
          { zh: '問佢行緊邊個 isolation level、retry 有冇 idempotency key；預設 read committed 之下「讀 → 計 → 寫」仍然會出錯', en: 'Ask which isolation level they run and whether retries carry an idempotency key; at the default read committed, “read → compute → write” can still go wrong' },
          { zh: '建議佢即刻轉用 NoSQL，因為 NoSQL 冇鎖', en: 'Recommend moving to NoSQL at once because NoSQL has no locks' },
          { zh: '話佢知 ACID 只同停電有關，同雙重扣款無關', en: 'Tell them ACID only concerns power failures and has nothing to do with double charges' },
        ],
        answer: 1,
        explain: { zh: '雙重扣款有兩個來源：併發（isolation 唔夠嚴）同 retry （冇 idempotency）。ACID database 提供咗工具，但預設等級唔會自動擋晒，app 嘅寫法同 retry 設計先係關鍵。', en: 'Double charges come from two places: concurrency (isolation too weak) and retries (no idempotency). An ACID database supplies the tools, but the default level does not block everything; how the application writes and retries is what decides.' },
      },
    } },

    { t: 'h', id: 'scaling', text: { zh: '三、向上擴 vs 向外擴', en: '3. Scale up vs scale out' } },
    { t: 'concept', c: {
      id: 'scaling',
      title: { zh: '垂直 scaling vs 水平 scaling', en: 'Vertical vs horizontal scaling' },
      en: 'Vertical vs horizontal scaling',
      oneLine: { zh: '垂直 = 換一部更大嘅機；水平 = 加多幾部機分擔。讀可以輕易水平擴，寫先係難題。', en: 'Vertical = swap in a bigger machine; horizontal = add machines to share the load. Reads scale out easily; writes are the hard part.' },
      plain: {
        zh: '**垂直 scaling （scale up）**：加 CPU、加 RAM。好處係 app 一行 code 都唔使改。限制有三個：有物理上限（世上最大嗰部機就係咁大）；越大越唔抵（throughput 唔係跟 vCPU 線性增加，因為鎖同單一 log 寫入位互相爭）；而且佢始終係一部機，一死就全死。\n\n**讀嘅水平 scaling 好易**：加 read replica，將 query 分流。但所有寫入仍然要經唯一嘅 primary。\n\n**寫嘅水平 scaling 要 [[sharding|sharding]]**：按一個 key（例如 `customer_id`）將 data 切開，每個 shard 係一個獨立 database。痛處全部落喺 app 身上：要揀 shard key（揀錯好難改）；跨 shard 嘅 join 同 transaction database 唔再幫你做；加 shard 要搬 data （rebalance）；熱門 key 會令一個 shard 爆。跨 shard 要保持 atomicity，就要用 [[two-phase-commit|two-phase commit（2PC）]]：先問所有參與者「準備好未」，全部答「得」先一齊 commit，多幾輪 network 來回，慢而且有機會卡住。\n\n**[[distributed-sql|Distributed SQL]]** 就係為咗消除呢啲痛而出現：database 自己做分片、自動 rebalance、自己做跨片 transaction，對 app 仍然係一個 SQL database。代價係每筆寫入有共識協議嘅 latency，同埋唔係所有傳統 database 功能都有。',
        en: '**Vertical scaling (scale up)**: more CPU, more RAM. The benefit is that the application does not change by a single line. Three limits: there is a physical ceiling (the biggest machine is only so big); bigger is less efficient (throughput does not grow linearly with vCPUs because of lock and single-log contention); and it is still one machine, so when it dies everything dies.\n\n**Scaling reads out is easy**: add read replicas and route queries to them. Every write still goes through the single primary.\n\n**Scaling writes out needs [[sharding|sharding]]**: cut the data by a key (say `customer_id`) so each shard is an independent database. All the pain lands on the application: choosing the shard key (hard to change later); cross-shard joins and transactions the database no longer does for you; moving data when adding shards (rebalancing); hot keys that overload one shard. Keeping atomicity across shards needs [[two-phase-commit|two-phase commit (2PC)]]: ask every participant “are you ready?”, commit only if all say yes. That is extra network round trips, slower, and able to stall.\n\n**[[distributed-sql|Distributed SQL]]** exists to remove that pain: the database shards itself, rebalances automatically and runs cross-shard transactions itself, while still looking like one SQL database. The price is consensus latency on every write and the absence of some traditional database features.',
      },
      analogy: {
        zh: '一間餐廳生意好。垂直：換個更大嘅廚房、請個更快嘅主廚，但一個主廚有極限，佢病咗就冇得開。水平：開分店。分店可以無限開，但新問題嚟：邊個客去邊間？一張跨兩間分店嘅訂單點處理？邊間做死、邊間閒住？\n\n比喻唔準嘅地方：分店之間唔使保證「同一筆數兩邊同時入帳」，database 要。',
        en: 'A restaurant gets busy. Vertical: a bigger kitchen and a faster head chef, but one chef has a limit and when the chef is ill you close. Horizontal: open branches. You can open as many as you like, but new questions appear: which customer goes to which branch, what about an order spanning two branches, and which branch is overloaded while another idles?\n\nWhere the analogy breaks: branches do not need to post one entry on both sides at the same instant; a database does.',
      },
      bridge: {
        zh: '你 deployment 過無狀態嘅 API server：traffic 大就加 pod，前面放 load balancer，幾乎唔使諗。database 做唔到咁，因為佢**有狀態**：每個 pod 唔係一樣嘅，data 喺邊部機、邊個話事，全部要管。你見過嘅「app 後面一個 Postgres 加兩個 read replica」，就係「讀水平、寫垂直」呢個最常見嘅折衷。',
        en: 'You have deployed stateless API servers: more traffic means more pods behind a load balancer, with almost no thought. A database cannot do that because it is **stateful**: the pods are not interchangeable, and which machine holds which data and which one is in charge must all be managed. The “one Postgres plus two read replicas behind the app” you have seen is the most common compromise: reads scale out, writes scale up.',
      },
      widget: 'foundations/scaling',
      example: {
        zh: '[!illus] 一間 region 電子錢包，三年內 user 由 200 萬升到 4,000 萬。第一年換大機；第二年加 read replica 分走 query；第三年寫入頂到最大嗰部機嘅七成，而且每次升級都要停機。佢哋有三條路：(a) 自己按 `user_id` shard，要改幾百個 query，而且「user A 轉帳俾 user B」變成跨 shard transaction；(b) 轉用 distributed SQL，要重寫用到專有功能嘅部分；(c) 將歷史 data 搬走，買返兩年時間。冇一條係免費嘅，正確答案視乎跨 user transaction 佔幾多，同埋團隊有幾多工程能力。',
        en: '[!illus] A regional e-wallet grows from 2 million to 40 million users in three years. Year one: a bigger machine. Year two: read replicas take the queries. Year three: writes reach 70% of the largest machine and every upgrade needs downtime. Three roads: (a) shard by `user_id` themselves, rewriting hundreds of queries and turning “user A pays user B” into a cross-shard transaction; (b) move to distributed SQL and rewrite whatever relies on proprietary features; (c) archive history elsewhere and buy two more years. None is free; the right answer depends on the share of cross-user transactions and on how much engineering the team has.',
      },
      why: {
        zh: '因為呢個選擇決定咗三樣嘢：系統上限、停機風險、同埋 app 團隊要揹幾多複雜度。佢亦係你之後分辨三類 managed database 嘅主軸：單一寫入節點（上限係一部機）、單一寫入節點但 storage 層分離（讀 scaling 好好多）、同埋寫入可以水平擴嘅 distributed SQL。',
        en: 'Because this choice fixes three things: the ceiling of the system, the downtime risk, and how much complexity the application team carries. It is also the main axis you will use to tell three kinds of managed database apart: a single writer (ceiling = one machine), a single writer with a separated storage layer (much better read scaling), and distributed SQL whose writes scale out.',
      },
      relates: [
        { label: { zh: 'Replication （第四節）', en: 'Replication (section 4)' }, note: { zh: 'Read replica 係 replication 嘅應用；佢 scaling 讀，亦提供備援。', en: 'A read replica is replication put to use; it scales reads and also provides a spare.' } },
        { label: { zh: 'Module 2：operational database', en: 'Module 2: operational databases' }, note: { zh: '你會見到 Cloud SQL（向上擴）、AlloyDB（單一寫入、讀向外擴）同 Spanner（寫都向外擴）正正係呢三個位。', en: 'You will meet Cloud SQL (scale up), AlloyDB (single writer, reads scale out) and Spanner (writes scale out) in exactly these three positions.' }, href: '/gcp/products/operational/' },
        { label: { zh: 'Distributed compute （第一節）', en: 'Distributed computing (section 1)' }, note: { zh: '分析型系統水平 scaling 早已成熟，因為只讀；transaction 型難在要同時保證 ACID。', en: 'Analytical systems have scaled out for years because they only read; transactions are hard because ACID must hold at the same time.' } },
      ],
      misconceptions: [
        { wrong: { zh: '雲端可以無限 scaling，所以 database 都可以。', en: 'The cloud scales infinitely, so the database does too.' }, right: { zh: '無狀態嘅 compute 可以。傳統 relational database 嘅寫入仍然受一部機限制，雲只係令你換大機快啲。', en: 'Stateless compute does. A traditional relational database’s writes are still bounded by one machine; the cloud only makes swapping to a bigger one quicker.' } },
        { wrong: { zh: '加 read replica 可以解決寫入 bottleneck。', en: 'Read replicas fix a write bottleneck.' }, right: { zh: '唔可以。Replica 只分擔讀；每個 replica 仲要重做所有寫入。寫多嘅 workload 加 replica 冇用。', en: 'They do not. Replicas only take reads, and each one must still replay every write. A write-heavy workload gains nothing from more replicas.' } },
        { wrong: { zh: 'Distributed SQL 一定好過傳統 database。', en: 'Distributed SQL is simply better than a traditional database.' }, right: { zh: '大部分 workload 一部機綽綽有餘，而且單機 latency 更低、功能更齊、更平。Distributed SQL 係為咗寫入量、data 量或者 availability 要求超出一部機先值得。', en: 'Most workloads fit comfortably on one machine, which is also lower-latency, richer in features and cheaper. Distributed SQL earns its place only when write volume, data size or availability requirements exceed one machine.' } },
      ],
      levels: {
        l100: { zh: '買大啲嘅機簡單但有上限；加多啲機冇上限，但要有人負責協調，問題係呢個人係你個 app 定係 database。', en: 'A bigger machine is simple but capped; more machines are uncapped but someone must coordinate them, and the question is whether that someone is your application or the database.' },
        l200: { zh: '決策次序通常係：先調校 query 同 index → 向上擴 → 加 read replica 同 cache → 先至考慮寫入水平 scaling。Sharding 嘅核心決定係 shard key：要令絕大部分 transaction 落喺一個 shard 之內。跨 shard transaction 要 2PC，每筆多幾輪 network 來回；喺 simulator 將跨 shard 比例由 0% 拉到 60%，睇下所需 shard 數量點樣升。', en: 'The usual order: tune queries and indexes → scale up → add read replicas and a cache → only then consider scaling writes out. The core sharding decision is the shard key: it should keep the vast majority of transactions inside one shard. Cross-shard transactions need 2PC with extra round trips each; in the simulator, drag the cross-shard share from 0% to 60% and watch the shard count climb.' },
        l300: { zh: '2PC 嘅弱點：prepare 之後、commit 之前協調者死咗，參與者會揸住鎖等（blocking），所以實際系統會將協調者自己都用共識協議 replication。自動分片系統按 key 範圍切，並跟住負載自動分裂同搬移；順序遞增嘅 key（時間戳、自增 ID）會令所有寫入打落最後一個範圍，形成 **hotspot**，要用 hash 或者反轉位元打散。Rebalance 期間要搬 data，會食 I/O。另一個現實限制：distributed SQL 對 stored procedure、trigger、某啲 extension 嘅支援通常唔及單機 engine，migration 成本主要喺呢度。', en: 'The weakness of 2PC: if the coordinator dies after prepare and before commit, participants hold their locks and wait (blocking), so real systems replicate the coordinator itself with a consensus protocol. Auto-sharding systems split by key range and split and move ranges as load changes; a monotonically increasing key (timestamp, auto-increment ID) sends every write to the last range and creates a **hotspot**, which is fixed by hashing or bit-reversing the key. Rebalancing moves data and consumes I/O. A further practical limit: distributed SQL engines usually support stored procedures, triggers and certain extensions less completely than single-node engines, and that is where most migration cost sits.' },
      },
      money: {
        google: { zh: '[!assume] 向上擴嘅收入係更大嘅 instance；向外擴嘅收入係更多 node 同跨區 replication。客人由單機遷去 distributed SQL 通常代表 database consumption 顯著上升，同埋更高嘅 switching cost。', en: '[!assume] Scale-up revenue is a larger instance; scale-out revenue is more nodes plus cross-region replication. A customer moving from a single node to distributed SQL usually means materially higher database consumption and higher switching cost.' },
        partner: { zh: '[!conv] migration 同重新設計 schema（揀 key、拆 stored procedure、改寫跨 shard 邏輯）係典型嘅 SI 服務收入，而且係一次性高、技術風險亦高嘅項目。', en: '[!conv] Migration and schema redesign (key choice, unpicking stored procedures, rewriting cross-shard logic) is classic SI services revenue: large one-off projects with real technical risk.' },
      },
      say: 'I ask three questions before recommending anything: is the bottleneck reads or writes, what share of transactions would cross a shard boundary, and how much downtime can the business tolerate. Reads scale out cheaply with replicas; scaling writes out is where you either pay in application complexity or move to a distributed SQL engine.',
      check: {
        q: { zh: '一個客人嘅 Postgres CPU 長期 90%，監控顯示 85% 係 report query，寫入量好細。最合理嘅第一步係？', en: 'A customer’s Postgres sits at 90% CPU; monitoring shows 85% of it is reporting queries and write volume is small. The most sensible first step?' },
        options: [
          { zh: '即刻 migration 去 distributed SQL', en: 'Migrate to distributed SQL immediately' },
          { zh: '按 customer_id 自己做 sharding', en: 'Shard by customer_id in the application' },
          { zh: '將 report query 分流去 read replica（或者搬去分析型系統）', en: 'Route the reporting queries to a read replica (or move them to an analytical system)' },
          { zh: '將 isolation level 降到最低', en: 'Lower the isolation level as far as it goes' },
        ],
        answer: 2,
        explain: { zh: 'Bottleneck 係讀，唔係寫。讀嘅水平 scaling 又平又唔使改寫入路徑。Sharding 同 distributed SQL 解決嘅係寫入上限，喺呢度係用大炮打蚊，仲要揹返成套複雜度。', en: 'The bottleneck is reads, not writes. Scaling reads out is cheap and leaves the write path alone. Sharding and distributed SQL address the write ceiling; here they would be a sledgehammer that also brings all its complexity.' },
      },
    } },

    { t: 'h', id: 'replication', text: { zh: '四、replication、consistency 與 availability', en: '4. Replication, consistency and availability' } },
    { t: 'p', body: {
      zh: '呢節最長，因為佢直接解釋咗三類 database 點解賣唔同嘅 SLA。先玩 simulator，再睇解釋：揀一個模式，寫幾筆，然後殺死 primary 或者切斷 network。',
      en: 'This is the longest section because it directly explains why three kinds of database sell different SLAs. Play with the simulator first, then read: pick a mode, issue a few writes, then kill the primary or cut the network.',
    } },
    { t: 'concept', c: {
      id: 'replication',
      title: { zh: 'Database replication、consistency 與 availability', en: 'Database replication, consistency and availability' },
      en: 'Replication, consistency and availability',
      oneLine: { zh: '將同一份 data 抄去多部機，換嚟唔怕死機；代價係要決定「幾多份確認咗先算成功」，呢個決定同時定咗你會唔會失 data、慢幾多、斷網時仲答唔答到。', en: 'Copy the same data to several machines so a failure does not hurt; the price is deciding how many copies must confirm before a write counts, and that one decision sets whether you can lose data, how slow you are, and whether you still answer during a network split.' },
      plain: {
        zh: '**基本形態**：一個 **primary** 接受寫入，將 log 送去一個或多個 **replica**。\n\n- **Asynchronous（異步）**：primary 寫完自己就回覆成功，replica 遲啲先收到。快，但 primary 一死，未送出嘅寫入就冇咗。Replica 落後嘅程度叫 [[replication-lag|replication lag]]。\n- **Synchronous（同步）**：等 replica 確認咗先回覆成功。唔會失 data，但每筆寫入慢咗，而且 replica 有事會拖累寫入。\n- **Quorum（多數決）**：N 個 replica 入面，過半數確認就算成功（3 個要 2 個，5 個要 3 個）。死一個唔影響，亦唔使等最慢嗰個。\n\n**兩個量度災難嘅數字**：[[rpo|RPO]]（recovery point objective）= 最多可以失去幾耐嘅 data；[[rto|RTO]]（recovery time objective）= 最多可以停幾耐。Async 嘅 RPO 大過零；sync 同 quorum 嘅 RPO 係零。[[failover|Failover]]（將 replica 升做 primary）用幾耐、係人手定自動，決定 RTO。\n\n**Paxos 同 Raft 用白話講**：佢哋係令一班機器就「log 入面下一條記錄係咩」達成共識嘅協議。每條記錄要過半數投票先算 commit。關鍵在於**任何兩個多數派一定有至少一個共同成員**，所以新 leader 上場時，一定有人見過每一條已 commit 嘅記錄：呢個就係點解可以自動 failover 而唔失 data，亦唔會出現兩個 leader（[[split-brain|split brain]]）。\n\n**CAP，講啱佢**：當 network 分裂（partition）發生時，一個系統只可以二揀一：保持 consistency（寧願拒絕 request，都唔俾錯或者舊嘅答案），或者保持 availability（每個仲運作緊嘅節點都要答，就算可能唔一致）。Partition 唔係你揀唔揀嘅嘢，佢係會發生嘅事實，所以「三揀二」呢個講法係錯嘅。\n\n**PACELC 補完咗日常**：if Partition → 揀 A 定 C；Else（冇事嗰陣）→ 揀 Latency 定 Consistency。絕大部分時間 network 都正常，所以日常真正畀緊嘅代價係 latency。\n\n**consistency 嘅三個級別**：[[eventual-consistency|eventual]]（最終會一樣，期間可能讀到舊嘢）→ [[strong-consistency|strong／linearizable]]（一寫完，之後所有讀都見到；好似得一份 data 咁）→ [[external-consistency|external]]（對**跨多行嘅 transaction**都成立：如果 T1 喺現 real-time 間先過 T2 完成，所有人見到嘅次序都係 T1 先）。\n\n**SLA 嘅算術**：99.99% = 每年最多停約 52.6 分鐘；99.999% = 每年約 5.3 分鐘。多一個 9，預算少十倍。5 分鐘唔夠一個人起身開電腦，所以五個 9 一定要全自動 failover。',
        en: '**The basic shape**: one **primary** accepts writes and ships its log to one or more **replicas**.\n\n- **Asynchronous**: the primary acknowledges as soon as it has written locally; replicas receive the change later. Fast, but if the primary dies, unshipped writes are gone. How far a replica trails is the [[replication-lag|replication lag]].\n- **Synchronous**: acknowledge only after the replica confirms. No data loss, but every write is slower and a sick replica drags writes down.\n- **Quorum**: of N copies, a majority must confirm (2 of 3, 3 of 5). One failure changes nothing, and you never wait for the slowest copy.\n\n**Two numbers that measure a disaster**: [[rpo|RPO]] (recovery point objective) = how much data you may lose, in time; [[rto|RTO]] (recovery time objective) = how long you may be down. Async has an RPO above zero; sync and quorum have an RPO of zero. How long [[failover|failover]] (promoting a replica) takes, and whether it is manual or automatic, sets the RTO.\n\n**Paxos and Raft in plain terms**: protocols that let a group of machines agree on “what is the next entry in the log”. An entry is committed once a majority votes for it. The key is that **any two majorities share at least one member**, so a new leader always includes someone who saw every committed entry. That is why failover can be automatic with no data loss, and why two leaders ([[split-brain|split brain]]) cannot both make progress.\n\n**CAP, stated correctly**: when a network partition happens, a system must choose one: keep consistency (refuse requests rather than give a wrong or stale answer) or keep availability (every node that is still running answers, even if answers disagree). A partition is not something you opt out of, it is something that happens, which is why “pick two of three” is wrong.\n\n**PACELC completes the everyday picture**: if Partition → choose A or C; Else (normal operation) → choose Latency or Consistency. The network is healthy almost all the time, so the price you actually pay day to day is latency.\n\n**Three levels of consistency**: [[eventual-consistency|eventual]] (copies converge; you may read old data meanwhile) → [[strong-consistency|strong / linearizable]] (once a write completes every later read sees it, as if there were one copy) → [[external-consistency|external]] (the same guarantee for **multi-row transactions**: if T1 finished before T2 started in real time, everyone sees T1 first).\n\n**SLA arithmetic**: 99.99% allows about 52.6 minutes of downtime a year; 99.999% allows about 5.3. Each extra nine cuts the budget tenfold. Five minutes is not enough for a human to open a laptop, so five nines requires fully automatic failover.',
      },
      analogy: {
        zh: '一份 contract 要存檔。Async：你簽完自己嗰份就同客講「搞掂」，replica 聽日先寄去分行；今晚辦公室火燭，replica 就冇咗。Sync：等所有分行回覆「收到」先同客講搞掂；有一間分行電話打唔通，你就一直等。Quorum：三間分行有兩間回覆就算數。\n\n比喻唔準嘅地方：真實系統入面你分唔到「分行燒咗」同「分行電話線斷咗」。對方冇回應，你唔知佢係死咗定係只係聯絡唔到，而後者佢可能仲喺度同其他客簽緊另一個版本。呢個不確定性先係 distributed 系統最核心嘅難題，亦係 quorum 要解決嘅嘢。',
        en: 'A contract needs filing. Async: you sign your copy and tell the client “done”; duplicates go to the branches tomorrow, and if the office burns tonight they never existed. Sync: you wait for every branch to say “received” before telling the client; one branch does not pick up the phone and you wait indefinitely. Quorum: two of three branches confirming is enough.\n\nWhere the analogy breaks: in a real system you cannot tell “the branch burned down” from “the branch’s phone line is cut”. No reply means you do not know whether the other side is dead or merely unreachable, and in the second case it may still be signing a different version with other clients. That uncertainty is the central difficulty of distributed systems, and it is what quorums solve.',
      },
      bridge: {
        zh: '你用過 app 後面嘅 read replica，亦可能撞過呢個 bug：user 改完資料，下一頁讀返舊資料。嗰個就係 async replication lag，你嘅 app 喺嗰一刻係 eventually consistent。常見補救係「寫完之後嘅讀取指定去 primary」（read-your-writes）。另一個熟悉嘅例子：付款成功頁同 transaction 記錄頁唔同步。你已經處理過 CAP 嘅後果，只係未用呢個名。',
        en: 'You have used read replicas behind an app, and perhaps hit this bug: a user edits their profile and the next page shows the old one. That is asynchronous replication lag; at that moment your app was eventually consistent. The usual remedy is to send reads that follow a write to the primary (read-your-writes). Another familiar case: the payment-success page and the transaction-history page disagree. You have already dealt with the consequences of CAP, just not under that name.',
      },
      widget: 'foundations/replication',
      example: {
        zh: '[!illus] 一間支付公司喺香港同新加坡各有 data 中心。方案一：香港做 primary，async replication 去新加坡。香港機房斷電，切去新加坡，最後 800 毫秒嘅 transaction 冇咗：大約 40 筆已經同 merchant 講咗「成功」嘅付款，要靠對數搵返。方案二：sync replication，冇失 data，但每筆寫入多咗來回香港同新加坡嘅 latency，而且兩地之間條線一斷，寫入就停。方案三：三個地點做 quorum，任何一個地點出事都自動繼續，冇失 data，但每筆寫入要等第二快嘅地點確認，仲要付三份基建。CFO 要揀嘅其實係：40 筆錯帳嘅成本，對比每筆 transaction 慢咗嘅成本，對比多一個地點嘅成本。',
        en: '[!illus] A payments company has data centres in Hong Kong and Singapore. Option one: Hong Kong is primary with async replication to Singapore. Hong Kong loses power, they switch to Singapore, and the last 800 ms of transactions are gone: about 40 payments already reported to merchants as “successful” must be found by reconciliation. Option two: sync replication, no data loss, but every write carries the Hong Kong–Singapore round trip, and writes stop whenever the link between the two fails. Option three: a quorum across three sites; any one site can fail and service continues automatically with no loss, but each write waits for the second-fastest site and you pay for three sets of infrastructure. What the CFO is really choosing between is the cost of 40 wrong entries, the cost of every transaction being slower, and the cost of a third site.',
      },
      why: {
        zh: '因為監管同 contract 會直接問呢啲數字：RPO 幾多、RTO 幾多、SLA 幾多個 9。而呢啲數字唔係調校得返嚟嘅，佢哋係由 replication 方式決定：async 做唔到 RPO = 0；人手 failover 做唔到五個 9；冇第三個地點做唔到跨地點嘅自動 quorum。',
        en: 'Because regulators and contracts ask for these numbers directly: what RPO, what RTO, how many nines. And they cannot be tuned into existence; the replication design determines them. Async cannot give RPO = 0; manual failover cannot give five nines; without a third site there is no automatic cross-site quorum.',
      },
      relates: [
        { label: { zh: 'ACID 嘅 durability', en: 'Durability in ACID' }, note: { zh: 'Replication 將「寫咗落碟」升級做「寫咗落多數 replica」。', en: 'Replication upgrades “it is on disk” to “it is on a majority of copies”.' } },
        { label: { zh: 'CDC 同 pipeline', en: 'CDC and pipelines' }, note: { zh: '將 transaction log 送去分析系統，同送去 replica 係同一條 log，只係目的地唔同。', en: 'Shipping the transaction log to an analytics system uses the same log that feeds a replica; only the destination differs.' }, href: '/gcp/foundations/pipelines/' },
        { label: { zh: 'Data sovereignty', en: 'Data sovereignty' }, note: { zh: 'Replica 放喺邊個國家係法律問題，唔只係技術問題；見下一章。', en: 'Which country a copy sits in is a legal question, not only a technical one; see the next chapter.' }, href: '/gcp/foundations/governance/' },
      ],
      misconceptions: [
        { wrong: { zh: 'CAP 即係三樣揀兩樣。', en: 'CAP means pick two out of three.' }, right: { zh: '你冇得揀唔要 partition tolerance，因為 network 一定會斷。真正嘅選擇只喺斷嗰陣出現：答（可能錯）定唔答。冇斷嗰陣，一個系統可以同時一致同可用。', en: 'You cannot opt out of partition tolerance because networks do break. The real choice only appears during a break: answer (possibly wrongly) or refuse. With no partition a system can be both consistent and available.' } },
        { wrong: { zh: '有 replica 就等於有 backup。', en: 'Having a replica means having a backup.' }, right: { zh: 'Replica 會忠實咁 replication 你嘅錯誤：一句 `DELETE` 冇加 `WHERE`，幾毫秒之後所有 replica 都刪晒。backup 同 point-in-time recovery 先救到人為錯誤。', en: 'A replica faithfully copies your mistakes: a `DELETE` without a `WHERE` is on every replica milliseconds later. Backups and point-in-time recovery are what save you from human error.' } },
        { wrong: { zh: 'CP 系統 = 成日停機。', en: 'A CP system is one that is often down.' }, right: { zh: '用 quorum 嘅 CP 系統，只有喺少數派嗰邊先唔可用；多數派繼續服務。[!fact] Spanner 就係 CP 設計，但多區配置嘅 SLA 係 99.999%，因為佢嘅 network 同自動 failover 令 partition 影響到 user 嘅機會好細。', en: 'A CP system built on quorums is unavailable only on the minority side; the majority keeps serving. [!fact] Spanner is a CP design yet its multi-region configurations carry a 99.999% SLA, because its network and automatic failover make it rare for a partition to reach users.' } },
      ],
      levels: {
        l100: { zh: 'Data 抄多幾份就唔怕死機。要決定嘅係：等幾多份確認先算數？等得多就 security 但慢，等得少就快但有機會失 data。', en: 'Keep several copies and a failure does not hurt. The decision is how many copies must confirm: more is safe but slow, fewer is fast but can lose data.' },
        l200: { zh: '將三種模式放入同一 張 table：**async** = RPO 大過零、latency 最低、failover 通常要人手或者外部工具判斷；**sync** = RPO 零、latency 包埋最慢 replica、要小心 replica 故障拖累寫入；**quorum** = RPO 零、latency 等第二快嘅 replica、自動 failover、需要至少三個故障域。跨地域 replication 嘅 latency 由物理距離決定，冇得優化走。讀方面：由 replica 讀可以分擔負載，但除非系統保證，否則可能係舊 data。', en: 'Put the three modes in one table. **Async**: RPO above zero, lowest latency, failover usually decided by a person or external tooling. **Sync**: RPO zero, latency includes the slowest copy, and a failed copy can stall writes. **Quorum**: RPO zero, latency waits for the second-fastest copy, automatic failover, needs at least three failure domains. Cross-region latency is set by physical distance and cannot be optimised away. On reads: reading from replicas spreads load, but unless the system guarantees otherwise the data may be stale.' },
        l300: { zh: '(1) **Split brain**：async 加上過早嘅人手 failover，會出現兩個 primary 各自接受寫入；防禦方法係 fencing（確保舊 primary 寫唔到）同 quorum。(2) **Leader lease**：quorum 系統入面，舊 leader 被隔離之後可能仲以為自己係 leader；用有時限嘅 lease 加時鐘界限，保證佢唔會答過時嘅讀。(3) **External consistency 需要時間**：要令 transaction 次序同現 real-time 間一致，系統要知道時鐘誤差有幾大。[!fact] Spanner 嘅 TrueTime 回傳一個有上下界嘅時間，commit 之前等埋個不確定區間（commit wait），所以可以喺任何 replica 做無鎖嘅一致 snapshot 讀。(4) **SLA 唔係 availability**：SLA 係一份賠償條款（通常賠 service credit），有定義同豁免，例如計唔計計劃維護。[!fact] Cloud SQL Enterprise 嘅 99.95% 唔包維護時間，Enterprise Plus 嘅 99.99% 就包。(5) 你個 app 嘅 availability 係成條依賴鏈相乘，一定低過最弱一環。', en: '(1) **Split brain**: async plus a premature manual failover produces two primaries accepting writes; the defences are fencing (making sure the old primary cannot write) and quorums. (2) **Leader leases**: in a quorum system an isolated old leader may still believe it leads; time-bounded leases with clock bounds stop it serving stale reads. (3) **External consistency needs time**: to make transaction order match real time the system must know how wrong its clocks can be. [!fact] Spanner’s TrueTime returns a time with bounds and waits out the uncertainty before a commit becomes visible (commit wait), which also allows lock-free consistent snapshot reads on any replica. (4) **An SLA is not availability**: it is a compensation clause (usually service credits) with definitions and exclusions, such as whether planned maintenance counts. [!fact] Cloud SQL Enterprise’s 99.95% excludes maintenance; Enterprise Plus’s 99.99% includes it. (5) Your application’s availability is the product of its whole dependency chain and is always below the weakest link.' },
      },
      money: {
        google: { zh: '[!fact] availability 係明碼實價：Spanner 多區配置每 node 每小時嘅標價係 region 配置嘅幾倍（us-central1 Standard $0.90，nam3 多區 $3.705），因為你買緊更多 replica 同跨區 replication。多一個 9 係一個可以報價嘅產品。', en: '[!fact] Availability has a list price: a Spanner multi-region node-hour costs several times a regional one (us-central1 Standard $0.90, nam3 multi-region $3.705), because you are buying more replicas and cross-region replication. An extra nine is a product with a quote.' },
        partner: { zh: '[!conv] DR 設計、failover 演練、RPO／RTO 驗證同監管文件，係受監管行業客人願意俾錢嘅 consultant 工作。', en: '[!conv] DR design, failover drills, RPO/RTO validation and the regulatory paperwork are advisory work that regulated customers pay for.' },
      },
      say: 'CAP is often misquoted as “pick two of three”. The accurate version is that during a network partition you choose between consistency and availability, and the rest of the time you are trading latency against consistency. So my first questions to a customer are: what RPO and RTO does the business need, and what does a stale read cost you?',
      check: {
        q: { zh: '客人要求核心 ledger「RPO = 0，一個 data 中心完全失效都要喺一分鐘內自動恢復」。以下邊個設計先有可能滿足？', en: 'A customer requires of its core ledger “RPO = 0 and automatic recovery within a minute if an entire data centre is lost”. Which design can meet that?' },
        options: [
          { zh: '一個 primary，async replication 去另一個 data 中心，加每晚 backup', en: 'One primary with async replication to a second data centre, plus nightly backups' },
          { zh: '一個 primary 加五個 async read replica', en: 'One primary with five async read replicas' },
          { zh: '三個故障域之間做 quorum replication，自動選 leader', en: 'Quorum replication across three failure domains with automatic leader election' },
          { zh: '單一一部最大嘅機，配最快嘅 SSD', en: 'A single largest-available machine with the fastest SSDs' },
        ],
        answer: 2,
        explain: { zh: 'RPO = 0 排除咗所有 async 方案（有 lag 就有機會失 data）。一分鐘內自動恢復排除咗人手 failover。只有 quorum 可以同時做到：每筆寫入已經喺多數 replica，而且淨返嘅多數派可以自己選新 leader。', en: 'RPO = 0 rules out every async option (lag means possible loss). Automatic recovery within a minute rules out manual failover. Only a quorum does both: every write is already on a majority, and the surviving majority can elect a new leader by itself.' },
      },
    } },

    { t: 'widget', id: 'foundations/sla', title: { zh: '幾多個 9 等於幾多分鐘', en: 'Nines into minutes' }, caption: { zh: '試下將三個組件全部設做 99.99%，睇下整條鏈係幾多。再加一個 99.9% 嘅第三方依賴。', en: 'Set all three components to 99.99% and see what the chain delivers. Then add a third-party dependency at 99.9%.' } },

    { t: 'matrix', m: {
      title: { zh: '三種 replication 方式一頁睇晒', en: 'The three replication modes on one page' },
      cols: [{ zh: '', en: '' }, 'Async', 'Sync', { zh: 'Quorum（共識）', en: 'Quorum (consensus)' }],
      rows: [
        { head: { zh: '幾時回覆「成功」', en: 'When it says “success”' }, cells: [{ zh: 'Primary 自己寫完', en: 'After the primary writes locally' }, { zh: '指定嘅 replica 確認咗', en: 'After the designated copies confirm' }, { zh: '過半數 replica 確認咗', en: 'After a majority confirms' }] },
        { head: { zh: 'Primary 死咗會唔會失 data （RPO）', en: 'Data lost if the primary dies (RPO)' }, cells: [{ zh: '會：未送出嘅嗰段', en: 'Yes: whatever had not shipped' }, { zh: '唔會', en: 'No' }, { zh: '唔會', en: 'No' }] },
        { head: { zh: '寫入 latency', en: 'Write latency' }, cells: [{ zh: '最低', en: 'Lowest' }, { zh: '包埋最慢嗰個 replica', en: 'Includes the slowest copy' }, { zh: '等第二快（3 個 replica 時）', en: 'Waits for the second-fastest (with 3 copies)' }] },
        { head: { zh: '一個 replica 故障', en: 'One copy fails' }, cells: [{ zh: '寫入照常', en: 'Writes continue' }, { zh: '寫入可能卡住', en: 'Writes may stall' }, { zh: '寫入照常', en: 'Writes continue' }] },
        { head: 'Failover', cells: [{ zh: '通常人手或者外部工具', en: 'Usually manual or external tooling' }, { zh: '可以自動，要防 split brain', en: 'Can be automated; must guard against split brain' }, { zh: '內置自動選舉', en: 'Built-in automatic election' }] },
        { head: { zh: 'Partition 時', en: 'During a partition' }, cells: [{ zh: '兩邊都可能答，data 可能分叉', en: 'Both sides may answer; data may diverge' }, { zh: '停寫', en: 'Writes stop' }, { zh: '多數派繼續，少數派拒絕', en: 'Majority continues, minority refuses' }] },
        { head: { zh: '典型用途', en: 'Typical use' }, cells: [{ zh: 'Read replica、跨區 DR', en: 'Read replicas, cross-region DR' }, { zh: '同區跨 zone high availability', en: 'In-region, cross-zone high availability' }, { zh: 'Distributed SQL、跨區零 RPO', en: 'Distributed SQL, cross-region zero RPO' }] },
      ],
      caption: { zh: '同 simulator 嘅行為一致。真實產品通常混合使用，例如同區 sync 加跨區 async。', en: 'Matches the simulator’s behaviour. Real products usually mix modes, for example sync within a region and async across regions.' },
    } },

    { t: 'h', id: 'bridge-to-products', text: { zh: '呢章點樣接去 Module 2', en: 'How this chapter sets up Module 2' } },
    { t: 'callout', kind: 'key', title: { zh: '三個產品，三個唔同嘅答案', en: 'Three products, three different answers' }, body: {
      zh: '你而家有齊工具去分辨 Google Cloud 三個 relational database，唔使背功能表。每個都係對「寫入點 scaling」同「replica 點確認」嘅唔同答案。詳細內容喺 [Module 2 operational database](/gcp/products/operational/)，呢度只係指路。',
      en: 'You now have the tools to tell Google Cloud’s three relational databases apart without memorising feature lists. Each is a different answer to “how do writes scale” and “how do copies confirm”. The detail is in [Module 2, operational databases](/gcp/products/operational/); this is only a signpost.',
    } },
    { t: 'matrix', m: {
      cols: [{ zh: '本章概念', en: 'Concept from this chapter' }, 'Cloud SQL', 'AlloyDB', 'Spanner'],
      rows: [
        { head: { zh: '寫入 scaling', en: 'Write scaling' }, cells: [{ zh: '單一 primary，只可以向上擴 [!fact]', en: 'Single primary, scale up only [!fact]' }, { zh: '單一 primary，只可以向上擴 [!fact]', en: 'Single primary, scale up only [!fact]' }, { zh: '水平：data 自動切成 split [!fact]', en: 'Horizontal: data is split automatically [!fact]' }] },
        { head: { zh: '讀取 scaling', en: 'Read scaling' }, cells: [{ zh: 'Engine 原生嘅 async read replica [!fact]', en: 'Engine-native async read replicas [!fact]' }, { zh: 'Read pool 共用同一個 storage 層，每個 cluster 最多 20 個讀節點 [!fact]', en: 'Read pools on shared storage, up to 20 read nodes per cluster [!fact]' }, { zh: '任何 replica 都可以做一致讀 [!fact]', en: 'Consistent reads from any replica [!fact]' }] },
        { head: { zh: 'High availability 嘅 replication 方式', en: 'Replication for HA' }, cells: [{ zh: '跨兩個 zone synchronous replication 嘅 region 磁碟，加 standby [!fact]', en: 'Regional disk synchronously replicated across two zones, plus a standby [!fact]' }, { zh: 'Commit 時同步寫入 region log storage [!fact]', en: 'Log persisted synchronously to a regional log store at commit [!fact]' }, { zh: '每個 split 一個 Paxos 組，多數決 [!fact]', en: 'One Paxos group per split, majority vote [!fact]' }] },
        { head: { zh: 'Consistency', en: 'Consistency' }, cells: [{ zh: 'Primary 強一致；replica 可能落後', en: 'Strong on the primary; replicas may lag' }, { zh: 'Primary 強一致；讀節點 lag 好細但唔係零 [!assume]', en: 'Strong on the primary; read nodes lag slightly, not zero [!assume]' }, { zh: 'External consistency（TrueTime）[!fact]', en: 'External consistency (TrueTime) [!fact]' }] },
        { head: { zh: 'SLA 上限', en: 'Top SLA' }, cells: [{ zh: '99.95%（Enterprise）／99.99%（Enterprise Plus）[!fact]', en: '99.95% (Enterprise) / 99.99% (Enterprise Plus) [!fact]' }, { zh: '99.99%（HA instance）[!fact]', en: '99.99% (HA instances) [!fact]' }, { zh: 'Region 99.99%；雙區／多區 99.999% [!fact]', en: 'Regional 99.99%; dual- / multi-region 99.999% [!fact]' }] },
      ],
      caption: { zh: '留意規律：SLA 越高，背後一定係更強嘅 replication 方式同更多 replica，價錢亦跟住上。Spanner 唔係「更好嘅 Cloud SQL」，佢係一個唔同嘅 trade-off：用每筆寫入嘅共識 latency 同較少嘅傳統功能，換寫入水平 scaling 同五個 9。', en: 'Notice the pattern: a higher SLA is always backed by a stronger replication design and more copies, and the price follows. Spanner is not “a better Cloud SQL”; it is a different trade: consensus latency on every write and fewer traditional features, in exchange for horizontally scalable writes and five nines.' },
    } },
    { t: 'say', audience: { zh: '對 CTO', en: 'To a CTO' }, en: 'Before we talk products, tell me three numbers: how much data can you afford to lose, how long can you be down, and does your write volume fit on one machine for the next three years. Those three answers pick the database category; the brand comes after.', zh: '講產品之前，先話我知三個數：你可以失去幾多 data、可以停幾耐、未來三年嘅寫入量一部機頂唔頂得住。呢三個答案決定咗 database 類別，牌子係之後嘅事。' },

    { t: 'quiz', id: 'quiz:foundations/distributed', title: { zh: '章節測驗：distributed 系統', en: 'Chapter quiz: distributed systems' }, questions: [
      {
        q: { zh: '一個銀行客人嘅 app 喺 user 改完地址之後，下一頁仲顯示舊地址，刷新幾次先變。architecture 係一個 primary 加三個 read replica。最可能嘅原因同最細嘅修正係？', en: 'A bank’s app shows the old address on the page right after a user edits it; a few refreshes later it is correct. The architecture is one primary with three read replicas. Most likely cause and smallest fix?' },
        options: [
          { zh: 'Atomicity 失效；要加 two-phase commit', en: 'Atomicity failed; add two-phase commit' },
          { zh: 'Async replication lag；將 user 寫入之後嘅讀取指定去 primary', en: 'Asynchronous replication lag; route reads that follow a user’s write to the primary' },
          { zh: 'Split brain；要重建集群', en: 'Split brain; rebuild the cluster' },
          { zh: 'Isolation level 太高；降到 read uncommitted', en: 'Isolation level too high; lower it to read uncommitted' },
        ],
        answer: 1,
        explain: { zh: '寫入去咗 primary，下一個讀取去咗一個仲未收到嗰筆寫入嘅 replica。data 冇錯，只係舊。Read-your-writes 路由係最細嘅改動；全面改 sync 會拖慢所有寫入。', en: 'The write went to the primary and the next read hit a replica that had not received it yet. The data is not wrong, only old. Read-your-writes routing is the smallest change; switching everything to sync would slow every write.' },
      },
      {
        q: { zh: '某服務 contract 寫明 99.99% availability。上個月（30 日）停咗一次，歷時 25 分鐘。有冇違反？', en: 'A service contract states 99.99% availability. Last month (30 days) there was one outage of 25 minutes. Was it breached?' },
        options: [
          { zh: '冇：99.99% 每年容許 52.6 分鐘', en: 'No: 99.99% allows 52.6 minutes a year' },
          { zh: '有：30 日嘅預算係 43,200 × 0.0001 ≈ 4.3 分鐘', en: 'Yes: the budget for 30 days is 43,200 × 0.0001 ≈ 4.3 minutes' },
          { zh: '冇：只有超過一個鐘先算停機', en: 'No: only outages over an hour count' },
          { zh: '無法判斷：availability 唔可以用分鐘計', en: 'Cannot tell: availability cannot be measured in minutes' },
        ],
        answer: 1,
        explain: { zh: 'SLA 通常按月計。30 日 = 43,200 分鐘，0.01% 即係約 4.3 分鐘。25 分鐘超出好多。實務上仲要睇 contract 對「停機」嘅定義同豁免，但算術上係違反咗。', en: 'SLAs are normally measured monthly. 30 days = 43,200 minutes, and 0.01% of that is about 4.3 minutes. Twenty-five is far over. In practice you still check the contract’s definition of downtime and its exclusions, but arithmetically it is a breach.' },
      },
      {
        q: { zh: '一個電商嘅訂單庫按 `customer_id` 做咗 sharding。而家要加「merchant 每日結算」功能：一筆 transaction 要同時更新客人同 merchant 嘅記錄。最大嘅新風險係？', en: 'An e-commerce order database is sharded by `customer_id`. A new “daily merchant settlement” feature must update the customer’s and the merchant’s records in one transaction. The biggest new risk?' },
        options: [
          { zh: '大量 transaction 變成跨 shard，要 2PC，throughput 下降同埋有卡鎖風險', en: 'Many transactions become cross-shard, needing 2PC, lowering throughput and risking stuck locks' },
          { zh: 'Read replica 數量唔夠', en: 'Too few read replicas' },
          { zh: '99.999% SLA 會自動失效', en: 'The 99.999% SLA is automatically void' },
          { zh: '冇風險：shard 之間嘅 transaction 同單 shard 一樣', en: 'None: transactions across shards behave like single-shard ones' },
        ],
        answer: 0,
        explain: { zh: '客人同 merchant 好大機會唔喺同一個 shard。原本 shard key 令 transaction 留喺一個 shard 入面，新功能打破咗呢個假設。呢個就係「揀 shard key」點解係最難改嘅決定。', en: 'The customer and the merchant are very likely on different shards. The original shard key kept transactions inside one shard, and the new feature breaks that assumption. This is why the shard key is the hardest decision to change.' },
      },
      {
        q: { zh: 'Architecture 師話：「我哋揀 AP 系統，因為我哋要 high availability。」呢個講法最大嘅問題係？', en: 'An architect says: “We chose an AP system because we need high availability.” The main problem with that statement?' },
        options: [
          { zh: 'AP 系統冇得做 replication', en: 'AP systems cannot replicate' },
          { zh: 'CAP 嘅 A 只講 partition 期間每個節點答唔答；CP 系統用 quorum 一樣可以有好高嘅 SLA，而 AP 嘅代價係要自己處理衝突同舊 data', en: 'The A in CAP is only about whether every node answers during a partition; a CP system using quorums can still carry a very high SLA, and the cost of AP is handling conflicts and stale data yourself' },
          { zh: 'AP 系統一定慢過 CP 系統', en: 'AP systems are always slower than CP systems' },
          { zh: 'CAP 定理已經被推翻', en: 'The CAP theorem has been disproved' },
        ],
        answer: 1,
        explain: { zh: 'CAP 嘅 availability 係一個好窄嘅技術定義，唔等於 SLA 上面嘅 9。揀 AP 嘅真正理由應該係「斷網時寧願答舊 data 都唔好拒絕」，例如購物車；而唔係泛泛嘅「high availability」。', en: 'Availability in CAP is a narrow technical definition, not the nines on an SLA. The real reason to choose AP is “during a partition we would rather answer with old data than refuse”, as with a shopping cart; not a general wish for high availability.' },
      },
      {
        q: { zh: '客人嘅 ledger 系統寫入量未來三年預計係而家最大單機 capacity 嘅 30%，但監管要求同城兩個 data 中心之間 RPO = 0。你會建議？', en: 'A customer’s ledger will need about 30% of today’s largest single machine in write capacity over three years, but the regulator requires RPO = 0 between two data centres in the same city. Your recommendation?' },
        options: [
          { zh: '一定要 distributed SQL，因為有 RPO = 0', en: 'It must be distributed SQL, because of RPO = 0' },
          { zh: '單一寫入節點加 synchronous replication 嘅 high availability 配置已經滿足；distributed SQL 喺呢度冇必要', en: 'A single-writer database with synchronous HA replication already meets it; distributed SQL is not required here' },
          { zh: '用 async replica 加每個鐘 backup', en: 'Async replicas with hourly backups' },
          { zh: '自己按日期做 sharding', en: 'Shard by date in the application' },
        ],
        answer: 1,
        explain: { zh: '寫入量遠低於單機上限，所以唔需要寫入水平 scaling。RPO = 0 靠 synchronous replication 已經做到。Distributed SQL 喺需要寫入 scaling、跨區零 RPO 或者五個 9 嗰陣先值得；將佢賣俾唔需要嘅客人，會輸咗信任。', en: 'Write volume is far below the single-machine ceiling, so horizontal write scaling is unnecessary. RPO = 0 is met by synchronous replication. Distributed SQL earns its cost when you need write scale, cross-region zero RPO or five nines; selling it to a customer who needs none of those costs you trust.' },
      },
      {
        q: { zh: '一條每晚行嘅匯總 query，其中一個 worker 行咗 40 分鐘，其餘 199 個全部兩分鐘內完成。最可能係？', en: 'In a nightly aggregation, one worker runs for 40 minutes while the other 199 finish within two. Most likely?' },
        options: [
          { zh: 'Data 傾斜：某一個 key（例如 NULL 或者一個超大客戶）嘅 row 全部 shuffle 去咗同一個 worker', en: 'Data skew: all rows for one key (for example NULL, or one huge customer) were shuffled to the same worker' },
          { zh: 'Replication lag', en: 'Replication lag' },
          { zh: 'Isolation level 設得太嚴', en: 'The isolation level is too strict' },
          { zh: '集群需要多 200 個 worker', en: 'The cluster needs 200 more workers' },
        ],
        answer: 0,
        explain: { zh: 'Shuffle 按 key 派發，同一個 key 一定去同一個 worker。一個佔大比例嘅 key 會令一個 worker 做晒大部分工作，加機器完全冇幫助。修正係處理嗰個 key（filter NULL、分開處理大客戶、加鹽打散）。', en: 'A shuffle routes by key, and one key always lands on one worker. A key holding a large share of the rows gives one worker most of the work; adding machines does nothing. The fix is to deal with that key (filter NULLs, handle the large customer separately, salt the key).' },
      },
      {
        q: { zh: '一間券商嘅 app 依賴：自己嘅 API（99.95%）、database （99.99%）、第三方報價商（99.9%）、identity 驗證服務（99.9%）。管理層想對客承諾 99.95%。你點睇？', en: 'A broker’s app depends on its own API (99.95%), a database (99.99%), a third-party quote feed (99.9%) and an identity service (99.9%). Management wants to promise customers 99.95%. Your view?' },
        options: [
          { zh: '可以：平均數高過 99.95%', en: 'Fine: the average is above 99.95%' },
          { zh: '可以：整體等於最好嗰個組件', en: 'Fine: the whole equals its best component' },
          { zh: '唔得：串聯相乘大約係 99.74%，一年約 23 小時；要先加備援或者令 app 喺報價商斷咗時降級運作', en: 'No: in series they multiply to about 99.74%, roughly 23 hours a year; add redundancy first, or make the app degrade gracefully when the quote feed is down' },
          { zh: '唔得：一定要全部組件都係 99.999%', en: 'No: every component must be 99.999%' },
        ],
        answer: 2,
        explain: { zh: '0.9995 × 0.9999 × 0.999 × 0.999 ≈ 0.9974。整條鏈一定差過最弱一環。提升嘅方法唔係買更貴嘅 database，而係處理最弱嗰兩環：備援，或者設計成佢哋斷咗時核心功能仍然用得。', en: '0.9995 × 0.9999 × 0.999 × 0.999 ≈ 0.9974. The chain is always worse than its weakest link. The improvement is not a more expensive database but dealing with the two weakest links: redundancy, or designing the core functions to keep working when they are down.' },
      },
    ] },

    { t: 'sources', items: [
      { label: 'PostgreSQL documentation: Transaction Isolation', url: 'https://www.postgresql.org/docs/current/transaction-iso.html', date: '2026-12-12' },
      { label: 'PostgreSQL documentation: Log-Shipping Standby Servers (synchronous replication)', url: 'https://www.postgresql.org/docs/current/warm-standby.html', date: '2026-12-12' },
      { label: 'The Raft Consensus Algorithm', url: 'https://raft.github.io/', date: '2026-12-12' },
      { label: 'Eric Brewer, “CAP Twelve Years Later: How the Rules Have Changed”', url: 'https://www.infoq.com/articles/cap-twelve-years-later-how-the-rules-have-changed/', date: '2026-12-12' },
      { label: 'Daniel Abadi, “Consistency Tradeoffs in Modern Distributed Database System Design” (PACELC)', url: 'https://www.cs.umd.edu/~abadi/papers/abadi-pacelc.pdf', date: '2026-12-12' },
      { label: 'Jepsen: Consistency Models', url: 'https://jepsen.io/consistency', date: '2026-12-12' },
      { label: 'Google SRE Book: Availability Table', url: 'https://sre.google/sre-book/availability-table/', date: '2026-12-12' },
      { label: 'Spanner: TrueTime and external consistency', url: 'https://docs.cloud.google.com/spanner/docs/true-time-external-consistency', date: '2026-12-12' },
      { label: 'Spanner: Replication', url: 'https://docs.cloud.google.com/spanner/docs/replication', date: '2026-12-12' },
      { label: 'Spanner SLA', url: 'https://cloud.google.com/spanner/sla', date: '2026-12-12' },
      { label: 'Spanner pricing', url: 'https://cloud.google.com/spanner/pricing', date: '2026-12-12' },
      { label: 'Cloud SQL: About high availability', url: 'https://docs.cloud.google.com/sql/docs/mysql/high-availability', date: '2026-12-12' },
      { label: 'Cloud SQL: Introduction to editions', url: 'https://docs.cloud.google.com/sql/docs/editions-intro', date: '2026-12-12' },
      { label: 'AlloyDB overview', url: 'https://docs.cloud.google.com/alloydb/docs/overview', date: '2026-12-12' },
      { label: 'AlloyDB SLA', url: 'https://cloud.google.com/alloydb/sla', date: '2026-12-12' },
    ] },
  ],
};
