import type { Chapter, Product, Source } from '../../types';

const D = '2026-12-12';
const S = (label: string, url: string): Source => ({ label, url, date: D });

const SRC = {
  bqLoad: S('BigQuery: introduction to loading data', 'https://docs.cloud.google.com/bigquery/docs/loading-data'),
  bqPrice: S('BigQuery pricing', 'https://cloud.google.com/bigquery/pricing'),
  bqPipe: S('BigQuery pipelines introduction', 'https://docs.cloud.google.com/bigquery/docs/pipelines-introduction'),
  bqCq: S('BigQuery continuous queries introduction', 'https://docs.cloud.google.com/bigquery/docs/continuous-queries-introduction'),
  psOver: S('Pub/Sub overview', 'https://docs.cloud.google.com/pubsub/docs/overview'),
  psSub: S('Pub/Sub subscription overview', 'https://docs.cloud.google.com/pubsub/docs/subscription-overview'),
  psEo: S('Pub/Sub exactly-once delivery', 'https://docs.cloud.google.com/pubsub/docs/exactly-once-delivery'),
  psQuota: S('Pub/Sub quotas and limits', 'https://docs.cloud.google.com/pubsub/quotas'),
  psPrice: S('Pub/Sub pricing', 'https://cloud.google.com/pubsub/pricing'),
  dfOver: S('Dataflow overview', 'https://docs.cloud.google.com/dataflow/docs/overview'),
  dfPrice: S('Dataflow pricing', 'https://cloud.google.com/dataflow/pricing'),
  spPrice: S('Managed Service for Apache Spark pricing', 'https://cloud.google.com/dataproc/pricing'),
  spNotes: S('Managed Service for Apache Spark release notes (rename, 2026-04-03)', 'https://docs.cloud.google.com/dataproc/docs/release-notes'),
  dsOver: S('Datastream overview', 'https://docs.cloud.google.com/datastream/docs/overview'),
  dsPrice: S('Datastream pricing', 'https://cloud.google.com/datastream/pricing'),
  dmsOver: S('Database Migration Service overview', 'https://docs.cloud.google.com/database-migration/docs/overview'),
  dfmOver: S('Dataform overview', 'https://docs.cloud.google.com/dataform/docs/overview'),
  dfmPrice: S('Dataform pricing', 'https://cloud.google.com/dataform/pricing'),
  afNotes: S('Managed Service for Apache Airflow release notes (rename, Airflow 3)', 'https://docs.cloud.google.com/composer/docs/release-notes'),
  afPrice: S('Managed Service for Apache Airflow pricing', 'https://cloud.google.com/composer/pricing'),
  bqMig: S('BigQuery Migration Service introduction', 'https://docs.cloud.google.com/bigquery/docs/migration-intro'),
  psf: S('Google Cloud partner funding: Partner Services Funds and Deal Acceleration Funds', 'https://cloud.google.com/blog/topics/partners/partner-consumption-packs-accelerate-journey-to-the-cloud'),
};

/* ------------------------------------------------------------------ */

const pubsub: Product = {
  id: 'pubsub',
  name: 'Pub/Sub',
  category: { zh: 'Event ingestion · message 匯流排', en: 'Event ingestion · message bus' },
  tagline: { zh: '全球性、唔使管 broker 嘅 event「收發室」：發佈者同 subscription 者互不認識。', en: 'A global, broker-free mail room for events: publishers and subscribers never meet.' },
  problem: {
    zh: '一個 event （一筆 transaction、一次 click、一個 IoT 讀數）通常有幾個系統都想要：風控、data warehouse、通知服務。如果 app 逐個直接 call，任何一個慢咗或者死咗，成條鏈就塞住；traffic 突然升十倍，downstream 亦頂唔順。Pub/Sub 喺中間做緩衝同分發，令生產者同消費者可以各自 scaling、各自失敗。',
    en: "One event (a payment, a click, a sensor reading) is usually wanted by several systems: fraud, the warehouse, notifications. If the app calls each one directly, a single slow or dead consumer stalls the chain, and a 10x burst knocks over everything downstream. Pub/Sub sits in the middle as buffer and distributor so producers and consumers scale and fail independently.",
  },
  before: {
    zh: '三種做法 [!conv]：(1) 點對點整合，N 個系統就有接近 N² 條線；(2) 自己機房嘅 message queue（IBM MQ、TIBCO、RabbitMQ），要自己做 capacity 同 high availability；(3) 自己營運 Apache Kafka，要規劃 broker、[[partition]] 數目、磁碟同升級，通常要一隊專人。',
    en: "Three patterns [!conv]: (1) point-to-point integrations, where N systems drift towards N² connections; (2) on-prem message queues (IBM MQ, TIBCO, RabbitMQ) with capacity and HA on you; (3) self-run Apache Kafka, where you plan brokers, partition counts, disks and upgrades, usually with a dedicated team.",
  },
  how: {
    zh: '發佈者將 message 寫入一個 **topic**。每個 **subscription** 都會收到 topic 入面每一條 message 嘅獨立 replica （fan-out），所以加多一個消費者唔會影響原有嗰個。subscription 者攞到 message 之後要喺 [[acknowledgement-deadline|ack deadline]] 內回覆 ack；唔 ack 就會再派，所以預設係 [[at-least-once-delivery|at-least-once]]：唔會漏，但可能重複 [!fact]。\n\n- 無 partition：Pub/Sub 係逐條 message「出租」（per-message leasing），唔使你估要幾多個 partition [!fact]。\n- 次序：預設唔保證。要次序就用 [[ordering-key]]，而且只喺同一個 region 內有效，每個 ordering key 嘅發佈上限係 1 MB/s [!fact]。\n- Exactly-once：只有 pull subscription、同一個 region 內先支援 [!fact]。\n- 保留：未 ack 嘅 message 預設保留 7 日；topic retention 最長 31 日；單一 message 上限 10 MB [!fact]。\n\n比喻失效嘅地方：Kafka 係一本可以由任何位置重讀嘅 log；Pub/Sub 嘅核心 model 係「每個 subscription 一條隊，逐條記住 ack 狀態」。佢可以 seek 返轉頭重播，但唔係一個長期 event 倉庫。',
    en: "A publisher writes a message to a **topic**. Every **subscription** receives its own copy of every message on the topic (fan-out), so adding a consumer never disturbs an existing one. A subscriber must acknowledge each message within the ack deadline; if it does not, the message is delivered again. So the default is at-least-once: nothing is lost, but duplicates happen [!fact].\n\n- No partitions: Pub/Sub leases individual messages, so there is no partition count to guess [!fact].\n- Ordering: not guaranteed by default. Ordering keys give order within one region, at a publish limit of 1 MB/s per key [!fact].\n- Exactly-once: pull subscriptions only, within a region [!fact].\n- Retention: unacknowledged messages are kept 7 days by default; topic retention goes up to 31 days; one message is at most 10 MB [!fact].\n\nWhere the analogy breaks: Kafka is a log you can re-read from any offset; Pub/Sub's core model is one queue per subscription with per-message ack state. It can seek back and replay, but it is not a long-term event store.",
  },
  where: {
    zh: 'Event 路徑嘅第一站：app／微服務／裝置 → Pub/Sub →（Dataflow 處理，或者 BigQuery subscription 直接落表）→ BigQuery／Bigtable。亦都係 BigQuery continuous queries 嘅輸出位，將分析結果變返做 event。',
    en: "The first stop on the event path: apps, microservices and devices → Pub/Sub → (Dataflow for processing, or a BigQuery subscription straight into a table) → BigQuery or Bigtable. It is also a sink for BigQuery continuous queries, turning analytical results back into events.",
  },
  widget: 'products/pubsub-sim',
  useWhen: [
    { zh: '同一個 event 有兩個或以上嘅消費者，或者你預計之後會加。', en: 'The same event has two or more consumers, or you expect to add more later.' },
    { zh: 'Traffic 有尖峰（發薪日、雙十一、開市），要一個緩衝保護 downstream。', en: 'Traffic is bursty (payday, sales events, market open) and downstream needs a shock absorber.' },
    { zh: '團隊唔想養 Kafka 營運人手；要全球端點同自動 scaling。', en: 'The team does not want to staff Kafka operations and wants global endpoints with automatic scaling.' },
    { zh: '只係想將 event 落 BigQuery：用 BigQuery subscription，唔使寫 pipeline code [!fact]。', en: 'You only need events landed in BigQuery: a BigQuery subscription does it with no pipeline code [!fact].' },
  ],
  notWhen: [
    { zh: '現有應用已經用 Kafka API、Kafka Connect 或者 Kafka Streams：改用 Managed Service for Apache Kafka 或者 Confluent，唔好逼人重寫。', en: 'Existing applications already speak the Kafka API, Kafka Connect or Kafka Streams: use Managed Service for Apache Kafka or Confluent rather than forcing a rewrite.' },
    { zh: '需要長期保留、可以任意重播幾個月歷史嘅 event log（event sourcing）：保留上限係 31 日。', en: 'You need a long-lived, freely replayable event log (event sourcing over months): retention tops out at 31 days.' },
    { zh: '只有一個生產者、一個目的地，而且目的地就係 BigQuery：直接用 Storage Write API 寫入，少一層。', en: 'There is one producer and one destination, and it is BigQuery: write with the Storage Write API and skip a hop.' },
    { zh: '要嚴格全域次序或者同步 request/response：呢個係異步 message 系統。', en: 'You need strict global ordering or synchronous request/response: this is asynchronous messaging.' },
  ],
  alternatives: [
    { name: 'Managed Service for Apache Kafka', note: { zh: 'Google 自己嘅 managed Kafka，Kafka 相容性係硬要求時用 [!fact]。你仍然要諗 partition 同 cluster 大細。', en: "Google's own managed Kafka, for when Kafka compatibility is a hard requirement [!fact]. You still think about partitions and cluster sizing." } },
    { name: 'Confluent Cloud', note: { zh: 'Kafka ecosystem 最完整（connectors、stream governance），經 Marketplace procurement 可以計入客戶對 Google 嘅 committed spend [!conv]。客人已經標準化用 Confluent 就唔好同佢爭。', en: 'The fullest Kafka ecosystem (connectors, stream governance); bought through Marketplace it can count towards the customer commitment [!conv]. If the customer has standardised on Confluent, do not fight it.' } },
    { name: 'AWS Kinesis Data Streams / MSK', note: { zh: 'AWS 對應產品。Kinesis 要揀 shard capacity 模式；MSK 係 managed Kafka。Pub/Sub 可以用 import topic 由 Kinesis、MSK、Event Hubs、Confluent 拉 data 入嚟 [!fact]。', en: 'The AWS counterparts. Kinesis makes you choose a shard capacity mode; MSK is managed Kafka. Pub/Sub import topics can pull from Kinesis, MSK, Event Hubs and Confluent [!fact].' } },
    { name: 'Azure Event Hubs', note: { zh: 'Azure 對應產品，提供 Kafka 相容端點；喺 Fabric 入面就係 Eventstream。', en: 'The Azure counterpart, with a Kafka-compatible endpoint; inside Fabric it surfaces as Eventstream.' } },
    { name: 'BigQuery Storage Write API', note: { zh: '唔係 message 系統，但係「event 直接入 BigQuery」最平嘅路：$0.025/GiB，每月頭 2 TiB 免費 [!fact]。', en: 'Not a message bus, but the cheapest path for events straight into BigQuery: $0.025/GiB with the first 2 TiB a month free [!fact].' } },
  ],
  pricing: {
    zh: '按 data 量計，唔係按 broker [!fact]：\n\n- Throughput **$40/TiB**，每月頭 10 GiB 免費。\n- BigQuery 同 Cloud Storage subscription：$50/TiB。\n- Import topic：$50/TiB（Kinesis）或 $80/TiB（Cloud Storage、Event Hubs、MSK、Confluent）。\n- message storage $0.27/GiB-月；Single Message Transforms $40/TiB。\n\n示意計算 [!illus]：1,000 條/秒 × 1 KB = 每月約 2.36 TiB，發佈一次大約 2.36 × $40 ≈ $94。每個 subscription 嘅派送會唔會另計 throughput，要睇 pricing 頁 [!assume]。',
    en: "Priced by data volume, not by broker [!fact]:\n\n- Throughput **$40 per TiB**, first 10 GiB a month free.\n- BigQuery and Cloud Storage subscriptions: $50 per TiB.\n- Import topics: $50 per TiB (Kinesis) or $80 per TiB (Cloud Storage, Event Hubs, MSK, Confluent).\n- Message storage $0.27 per GiB-month; Single Message Transforms $40 per TiB.\n\nIllustrative maths [!illus]: 1,000 messages/s × 1 KB is about 2.36 TiB a month, so publishing costs roughly 2.36 × $40 ≈ $94. Whether each subscription's delivery is metered as additional throughput should be checked on the pricing page [!assume].",
  },
  googleMoney: {
    zh: 'Pub/Sub 本身嘅收入細（上面例子每月唔夠 $100）。佢嘅價值係「入口」：event 一旦流入嚟，後面就有 Dataflow 嘅 vCPU-hour、BigQuery 嘅 storage 同 slot、Bigtable 嘅 node。所以 Google 樂意佢平：佢係將營運系統嘅 data 拉入analytics platform 嘅第一步 [!assume]。',
    en: "Pub/Sub revenue itself is small (under $100 a month in the example above). Its value is as the front door: once events flow in, Dataflow vCPU-hours, BigQuery storage and slots, and Bigtable nodes follow. Google is happy for it to be cheap because it is the first step in pulling operational data onto the analytics platform [!assume].",
  },
  partnerMoney: {
    zh: 'SI 好少單賣 Pub/Sub，而係賣圍住佢嘅工程 [!conv]：\n\n- event 驅動 architecture 設計（topic 命名、schema、dead-letter、重播策略）：2–6 週 consultant。\n- Kafka／MQ migration 評估：留喺 Kafka（Managed Kafka／Confluent）定係改 Pub/Sub。\n- streaming pipeline 建設（Pub/Sub + Dataflow + BigQuery），之後轉做 managed data ops 月費。',
    en: "An SI rarely sells Pub/Sub on its own; it sells the engineering around it [!conv]:\n\n- Event-driven architecture design (topic naming, schemas, dead-letter handling, replay strategy): 2–6 weeks of consulting.\n- Kafka or MQ migration assessment: stay on Kafka (Managed Kafka or Confluent) or move to Pub/Sub.\n- Streaming pipeline builds (Pub/Sub + Dataflow + BigQuery), which then convert to a monthly managed data-ops retainer.",
  },
  pitch: {
    cfo: { zh: '唔使買 broker、唔使養 Kafka 團隊，按實際流過嘅 data 量俾錢；淡季幾乎零成本，旺季自動頂住。', en: 'No brokers to buy and no Kafka team to staff. You pay for the data that actually flows: close to nothing in a quiet month, and it absorbs the peak on its own.' },
    cto: { zh: '無 partition 要規劃，全球端點，at-least-once 預設、需要時可以開 exactly-once 同 ordering key。如果你哋嘅應用已經用 Kafka API，我會建議 Managed Kafka，而唔係重寫。', en: 'No partitions to plan, global endpoints, at-least-once by default with exactly-once and ordering keys when you need them. If your applications already speak the Kafka API, I would recommend Managed Kafka instead of a rewrite.' },
    cdo: { zh: '每個業務 event 只發佈一次，風控、data warehouse、AI 各自 subscription 同一份事實，唔再有「你嗰份數同我嗰份唔同」。', en: 'Each business event is published once, and fraud, the warehouse and AI each subscribe to the same fact. No more "your copy disagrees with mine".' },
  },
  interviewQs: [
    {
      q: { zh: 'Pub/Sub 同 Kafka 有咩分別？你會點建議客人？', en: 'How does Pub/Sub differ from Kafka, and what would you advise a customer?' },
      a: { zh: 'Kafka 係分 partition 嘅持久 log：消費者自己記 offset，可以長期保留同重讀，ecosystem （Connect、Streams、Flink）好大，但要規劃 partition 同 capacity。Pub/Sub 係 serverless message 服務：逐條 message ack，無 partition，自動 scaling，但保留最多 31 日、次序要靠 ordering key。\n\n建議：新項目、冇 Kafka 包袱、想少啲營運 → Pub/Sub。已經有 Kafka 應用或者要 Kafka ecosystem → Managed Service for Apache Kafka 或 Confluent。兩條路最後都係將 data 送入 BigQuery，所以唔使為咗 Pub/Sub 同客人拗。', en: "Kafka is a partitioned durable log: consumers track offsets, retention can be long, and the ecosystem (Connect, Streams, Flink) is large, but you plan partitions and capacity. Pub/Sub is a serverless messaging service: per-message acks, no partitions, automatic scaling, but retention of at most 31 days and ordering only through ordering keys.\n\nAdvice: a new project with no Kafka legacy and a wish for low operations → Pub/Sub. Existing Kafka applications or a need for the Kafka ecosystem → Managed Service for Apache Kafka or Confluent. Both roads end with data in BigQuery, so it is not worth an argument with the customer." },
    },
    {
      q: { zh: 'At-least-once 對 downstream 代表咩？點處理重複？', en: 'What does at-least-once mean for downstream systems, and how do you handle duplicates?' },
      a: { zh: '代表同一條 message 可能派多過一次（例如 subscription 者處理完但未及 ack 就死咗）。處理方法同支付 API 嘅 idempotency key 一樣：消費者要冪等，例如用 event ID 做 `MERGE`／dedup。或者用 pull subscription 嘅 exactly-once（限同一 region），或者交俾 Dataflow，佢喺 pipeline 內預設做 exactly-once 處理 [!fact]。', en: "The same message may be delivered more than once (for example a subscriber finishes the work but dies before acknowledging). The cure is the one you know from payment APIs: make the consumer idempotent, for instance a `MERGE` keyed on the event ID. Alternatively use exactly-once on a pull subscription (same region only), or hand the stream to Dataflow, which processes exactly-once inside the pipeline by default [!fact]." },
    },
    {
      q: { zh: '有一個 subscription 者處理得好慢，會發生咩事？', en: 'One subscriber is slow. What happens?' },
      a: { zh: '只有佢自己嗰個 subscription 嘅 backlog（未 ack message）同「最舊未 ack message 年齡」會升，其他 subscription 唔受影響，發佈者亦唔會被拖慢。風險係 backlog 超過保留期（預設 7 日）就會丟失，所以要監察最舊未 ack 年齡、加 subscription 者，同埋用 dead-letter topic 隔離不斷失敗嘅「毒 message」。', en: "Only its own subscription's backlog (unacknowledged messages) and oldest-unacked-message age grow. Other subscriptions are unaffected and publishers are not slowed. The risk is that backlog older than the retention window (7 days by default) is dropped, so you monitor oldest-unacked age, add subscribers, and use a dead-letter topic to isolate poison messages that keep failing." },
    },
    {
      q: { zh: '幾時根本唔需要 Pub/Sub？', en: 'When do you not need Pub/Sub at all?' },
      a: { zh: 'Data source 係 database （用 Datastream 讀 log）、係 file （落 Cloud Storage 再 load）、或者只有一個 app 直接寫 BigQuery（Storage Write API）。Pub/Sub 解決嘅係「多個消費者 + 解耦 + 尖峰」，冇呢三樣就係多餘嘅一層。', en: "When the source is a database (Datastream reads the log), files (land in Cloud Storage and load), or a single app writing straight to BigQuery (Storage Write API). Pub/Sub solves multiple consumers, decoupling and bursts; without those three it is one hop too many." },
    },
  ],
  sources: [SRC.psOver, SRC.psSub, SRC.psEo, SRC.psQuota, SRC.psPrice, SRC.bqPrice],
};

const dataflow: Product = {
  id: 'dataflow',
  name: 'Dataflow (Apache Beam)',
  category: { zh: 'Streaming 與 batch 處理 engine', en: 'Stream and batch processing engine' },
  tagline: { zh: '用同一套 Apache Beam 程式碼做 batch 同 streaming，Google 負責 worker、scaling 同 exactly-once。', en: 'One Apache Beam codebase for batch and streaming; Google runs the workers, the scaling and the exactly-once bookkeeping.' },
  problem: {
    zh: 'Event 唔係淨係要「搬」，仲要喺落地之前「計」：dedup、同參考 data join、按時間視窗匯總、處理遲到嘅 event。呢啲係有狀態嘅 compute，SQL 落地後先做就太遲（例如要喺幾秒內判斷詐騙）。自己用 VM 砌一個可以容錯、可以 scaling 嘅 streaming 系統，係分散式系統入面最難嘅工程之一。',
    en: "Events often need computing before they land, not just moving: deduplication, joins with reference data, time-window aggregates, late-arriving events. That is stateful computation, and doing it in SQL after landing is too late when a fraud decision is due in seconds. Building a fault-tolerant, scalable streaming system on your own VMs is among the hardest jobs in distributed systems.",
  },
  before: {
    zh: '典型係 Lambda architecture [!conv]：一條 batch 線（Hadoop MapReduce，準但慢）加一條 streaming 線（Storm／早期 Spark Streaming，快但唔保證準），同一個業務邏輯要寫兩次、對兩次數。或者自己營運 Flink cluster。',
    en: "Typically a Lambda architecture [!conv]: a batch path (Hadoop MapReduce, correct but slow) plus a streaming path (Storm or early Spark Streaming, fast but not guaranteed correct), with the same business logic written and reconciled twice. Or a self-run Flink cluster.",
  },
  how: {
    zh: '你用 **Apache Beam** SDK（Java、Python、Go）寫一條 pipeline：讀取 → 一連串 transformation → 寫出。Beam 係 open source 嘅程式 model；Dataflow 係 Google managed 嘅「runner」，負責起 worker VM、平行化、自動 scaling、失敗 retry 同狀態檢查點 [!fact]。\n\n- 同一套 code 可以跑 batch （有界 data）同 streaming （無界 data）。\n- streaming 用「event 時間」加 watermark 處理遲到 data，pipeline 內預設 exactly-once [!fact]。\n- 唔想寫 code：Google 提供現成 **template**（例如 Pub/Sub → BigQuery）同 job builder [!fact]。\n\n留意：exactly-once 係指 pipeline 內部嘅處理；寫出去嘅目的地如果唔冪等，端到端仍然可能重複。',
    en: "You write a pipeline with the **Apache Beam** SDK (Java, Python, Go): read → a chain of transforms → write. Beam is the open-source programming model; Dataflow is Google's managed runner, which starts worker VMs, parallelises, autoscales, retries failures and checkpoints state [!fact].\n\n- The same code runs batch (bounded data) and streaming (unbounded data).\n- Streaming uses event time and watermarks to handle late data, with exactly-once processing inside the pipeline by default [!fact].\n- No code wanted: Google ships ready-made **templates** (for example Pub/Sub → BigQuery) and a job builder [!fact].\n\nNote: exactly-once describes processing inside the pipeline. If the sink is not idempotent, end to end you can still see duplicates.",
  },
  where: {
    zh: '夾喺 ingestion 同 storage 中間：Pub/Sub →  Dataflow → BigQuery（分析）同 Bigtable（低 latency query，例如 real-time feature）。batch 模式就係 Cloud Storage → Dataflow → BigQuery 嘅「落地前 transformation」。',
    en: "Between ingestion and storage: Pub/Sub → Dataflow → BigQuery (analytics) and Bigtable (low-latency lookups such as real-time features). In batch mode it is the transform-before-load step from Cloud Storage into BigQuery.",
  },
  useWhen: [
    { zh: '新寫嘅 streaming 邏輯，需要視窗、狀態、遲到 data 處理，或者一入多出（同時寫 BigQuery 同 Bigtable）。', en: 'New streaming logic that needs windows, state, late-data handling, or one input fanned out to several sinks (BigQuery and Bigtable together).' },
    { zh: '落地之前一定要 transformation：masking PII、format 標準化、同參考表 enrich。', en: 'Data must be transformed before landing: masking PII, normalising formats, enriching against reference tables.' },
    { zh: '團隊有 Java 或 Python 工程師，願意學 Beam。', en: 'The team has Java or Python engineers who are willing to learn Beam.' },
    { zh: 'Traffic 變化大，想交俾自動 scaling，唔想 size cluster。', en: 'Volume swings widely and you want autoscaling instead of sizing a cluster.' },
  ],
  notWhen: [
    { zh: '只係將 event 原樣落 BigQuery：Pub/Sub BigQuery subscription 已經夠 [!fact]。', en: 'You only need events landed as-is in BigQuery: a Pub/Sub BigQuery subscription is enough [!fact].' },
    { zh: 'Transformation 可以落地之後用 SQL 做（ELT）：用 Dataform／BigQuery pipelines；要持續 compute 就睇 BigQuery continuous queries。', en: 'The transformation can be done in SQL after landing (ELT): use Dataform or BigQuery pipelines; for always-on logic look at BigQuery continuous queries.' },
    { zh: '公司已經有大量 Spark／Hadoop 程式同 Spark 人才：搬去 Managed Service for Apache Spark，唔好重寫做 Beam。', en: 'The company already has a large Spark or Hadoop codebase and Spark talent: move to Managed Service for Apache Spark, do not rewrite into Beam.' },
    { zh: '團隊得 SQL analyst：Beam 嘅學習曲線係真實成本，請人亦比 Spark 難 [!conv]。', en: 'The team is SQL analysts only: the Beam learning curve is a real cost, and hiring is harder than for Spark [!conv].' },
  ],
  alternatives: [
    { name: 'BigQuery continuous queries', note: { zh: '用 SQL 寫「永遠運行」嘅 query，輸出去 BigQuery、Pub/Sub、Bigtable、Spanner。要 Enterprise 或 Enterprise Plus reservation；join 同 windowing 仲係 Preview [!fact]。簡單 streaming transformation 用佢，複雜狀態 compute 仍然係 Dataflow。', en: 'Always-on queries written in SQL with sinks to BigQuery, Pub/Sub, Bigtable and Spanner. Needs an Enterprise or Enterprise Plus reservation; joins and windowing are still Preview [!fact]. Use it for simple streaming transforms; complex stateful logic is still Dataflow.' } },
    { name: 'Managed Service for Apache Spark', note: { zh: 'Spark Structured Streaming 都做到 streaming。揀佢嘅理由係現有程式同技能，唔係技術上更好。', en: 'Spark Structured Streaming also does streaming. The reason to choose it is existing code and skills, not technical superiority.' } },
    { name: 'AWS Managed Service for Apache Flink', note: { zh: 'AWS 嘅對應產品，engine 係 Flink。Flink 社群比 Beam 大，係 Dataflow 喺招聘同 ecosystem 上嘅真實弱點 [!conv]。', en: "AWS's counterpart, built on Flink. Flink's community is larger than Beam's, which is a real weakness for Dataflow in hiring and ecosystem [!conv]." } },
    { name: 'Azure Stream Analytics / Fabric Real-Time Intelligence', note: { zh: 'Azure 對應產品，偏向 SQL／KQL 寫法，對 Microsoft 系團隊門檻較低。', en: 'The Azure counterparts, written in SQL or KQL, with a lower barrier for Microsoft-centric teams.' } },
    { name: 'Databricks (Spark Declarative Pipelines)', note: { zh: '如果客人已經係 Databricks platform，streaming 通常留喺嗰度做。', en: 'If the customer is already a Databricks shop, streaming usually stays there.' } },
  ],
  pricing: {
    zh: '按秒計 worker 資源 [!fact]：\n\n- batch：$0.056/vCPU-小時、$0.003557/GB-小時（memory）、shuffle $0.011/GiB；FlexRS（可 latency 嘅 batch）$0.0336/vCPU-小時。\n- streaming：$0.069/vCPU-小時；Streaming Engine $0.018/GiB 或 $0.089/compute unit。\n- Dataflow Prime：DCU $0.06（batch）、$0.089（streaming）。\n- 承諾使用 discount：1 年 20%、3 年 40%。\n\n示意 [!illus]：一條全年無休嘅 streaming job，4 部 worker × 4 vCPU = 16 vCPU × 730 小時 × $0.069 ≈ **$806/月**，未計 memory 同 Streaming Engine。',
    en: "Per-second billing of worker resources [!fact]:\n\n- Batch: $0.056 per vCPU-hour, $0.003557 per GB-hour (memory), shuffle $0.011 per GiB; FlexRS (delay-tolerant batch) $0.0336 per vCPU-hour.\n- Streaming: $0.069 per vCPU-hour; Streaming Engine $0.018 per GiB or $0.089 per compute unit.\n- Dataflow Prime: DCU $0.06 (batch), $0.089 (streaming).\n- Committed-use discounts: 20% for 1 year, 40% for 3 years.\n\nIllustrative [!illus]: an always-on streaming job with 4 workers × 4 vCPU = 16 vCPU × 730 hours × $0.069 ≈ **$806 a month**, before memory and Streaming Engine.",
  },
  googleMoney: {
    zh: 'Streaming job 係 24×7 運行，所以係穩定、可預測嘅 vCPU-hour 消費，仲會帶動 Pub/Sub throughput 同 BigQuery Storage Write API／storage。一間銀行有幾十條 streaming pipeline 就係每月數萬美元級嘅經常性消費 [!illus]。CUD 令客人承諾 1–3 年。',
    en: "A streaming job runs 24×7, so it is steady, predictable vCPU-hour consumption that also pulls Pub/Sub throughput and BigQuery Storage Write API and storage. A bank with a few dozen streaming pipelines is tens of thousands of dollars of recurring monthly consumption [!illus]. CUDs lock that in for one to three years.",
  },
  partnerMoney: {
    zh: 'Beam 人才少，所以呢度嘅人日 unit price 高 [!conv]：\n\n- streaming pipeline 設計同開發（real-time 風控、real-time 庫存、IoT）：通常 fixed-price 或 T&M，8–16 週。\n- 效能同成本調校（worker 類型、Streaming Engine、熱 key）。\n- go-live 後嘅 managed service：監察 lag、處理 schema 變更、on-call。\n\n對 SI 嘅風險：streaming 項目嘅 acceptance 標準（latency、準確度）要寫清楚，否則 fixed-price 好易蝕。',
    en: "Beam skills are scarce, so day rates here are high [!conv]:\n\n- Streaming pipeline design and build (real-time fraud, live inventory, IoT): usually fixed-price or T&M over 8–16 weeks.\n- Performance and cost tuning (worker types, Streaming Engine, hot keys).\n- Post-go-live managed service: lag monitoring, schema changes, on-call.\n\nThe risk for the SI: acceptance criteria for streaming (latency, correctness) must be written down, or fixed-price work loses money.",
  },
  pitch: {
    cfo: { zh: '唔使為尖峰買定硬件：traffic 細就少幾部 worker，大就自動加。同一套 code 做 batch 同 real-time，少養一隊人、少對一次數。', en: 'You do not buy hardware for the peak: fewer workers when volume is low, more when it rises. One codebase for batch and real time means one team fewer and one reconciliation fewer.' },
    cto: { zh: 'Beam 係 open source model，理論上可以搬去 Flink 或 Spark runner，鎖定風險比專有 API 細。你哋唔使管 checkpoint 同 scaling。但我要老實講：如果你哋已經有成熟 Spark 團隊，我會建議用 Managed Spark。', en: 'Beam is an open model that can in principle move to a Flink or Spark runner, so lock-in is lower than a proprietary API. You do not manage checkpoints or scaling. But honestly, if you already have a mature Spark team, I would point you to Managed Spark.' },
    cdo: { zh: '風控、營銷同 report 用嘅係同一條 real-time data 流、同一套計法，唔再有「real-time 數字」同「隔夜數字」對唔上。', en: 'Fraud, marketing and reporting all read the same live stream with the same calculation, so the real-time number and the overnight number finally agree.' },
  },
  interviewQs: [
    {
      q: { zh: 'Dataflow 同 Managed Service for Apache Spark 點揀？', en: 'How do you choose between Dataflow and Managed Service for Apache Spark?' },
      a: { zh: '睇「現有資產」多過睇技術。新寫嘅 streaming 邏輯、冇 Spark 包袱、想要 serverless 自動 scaling → Dataflow。已經有幾百個 Spark／Hive job、有 Spark 工程師、或者要用 Spark ML／open source ecosystem → Managed Spark，因為重寫做 Beam 係純成本、冇業務價值。batch SQL 分析兩個都唔係首選，應該直接 BigQuery。', en: "Look at existing assets before technology. New streaming logic, no Spark legacy and a wish for serverless autoscaling → Dataflow. Hundreds of existing Spark or Hive jobs, Spark engineers on staff, or a need for Spark ML and the open-source ecosystem → Managed Spark, because rewriting into Beam is pure cost with no business value. For batch SQL analytics neither is first choice; go straight to BigQuery." },
    },
    {
      q: { zh: '客人問：我已經有 Pub/Sub 直接落 BigQuery，點解仲要 Dataflow？', en: 'A customer asks: Pub/Sub already lands in BigQuery, so why would I need Dataflow?' },
      a: { zh: '如果落地之後用 SQL 就處理到，唔需要，我會直接講。需要 Dataflow 嘅訊號係：(1) 要喺落地前 masking 或者 filter （compliance）；(2) 要跨 event 嘅狀態 compute，例如 session、dedup、遲到 data 修正；(3) 一個輸入要寫去多個目的地；(4) latency 要求係秒級而且邏輯複雜過 continuous query 而家支援嘅範圍。', en: "If SQL after landing does the job, you do not, and I would say so. The signals that you need Dataflow are: (1) masking or filtering must happen before landing, for compliance; (2) stateful logic across events such as sessions, deduplication or late-data correction; (3) one input written to several sinks; (4) a seconds-level latency need with logic beyond what continuous queries support today." },
    },
    {
      q: { zh: 'Beam 同 Dataflow 嘅關係係咩？有冇鎖定？', en: 'What is the relationship between Beam and Dataflow, and is there lock-in?' },
      a: { zh: 'Beam 係 open source SDK 同 model；Dataflow 係其中一個 runner（其他有 Flink、Spark）。程式碼可移植，但實際上 Dataflow 專有功能（Streaming Engine、template、自動 scaling 行為）同營運經驗唔可移植，所以係「低鎖定」而唔係「零鎖定」[!assume]。', en: "Beam is the open-source SDK and model; Dataflow is one runner among several (Flink and Spark are others). The code is portable, but in practice Dataflow-specific features (Streaming Engine, templates, autoscaling behaviour) and operational know-how are not, so call it low lock-in, not zero [!assume]." },
    },
    {
      q: { zh: 'Streaming job 嘅成本點控制？', en: 'How do you control the cost of a streaming job?' },
      a: { zh: '成本 = worker vCPU-hour + memory + Streaming Engine 處理量，而且係全日計。槓桿：設定最大 worker 數、揀啱機型、可以 latency 嘅 batch 用 FlexRS（$0.0336 對 $0.056/vCPU-小時）、穩定負載買 CUD（1 年 20%、3 年 40%）[!fact]。最大嘅節省通常係問「呢條線真係要秒級？」，改做每小時 batch 往往平一個數量級 [!conv]。', en: "Cost = worker vCPU-hours + memory + Streaming Engine volume, around the clock. Levers: cap maximum workers, right-size machine types, use FlexRS for delay-tolerant batch ($0.0336 versus $0.056 per vCPU-hour), and buy CUDs for steady load (20% for 1 year, 40% for 3) [!fact]. The biggest saving is usually asking whether the flow really needs seconds; hourly batch is often an order of magnitude cheaper [!conv]." },
    },
  ],
  sources: [SRC.dfOver, SRC.dfPrice, SRC.bqCq, SRC.bqLoad],
};

const dataproc: Product = {
  id: 'dataproc',
  name: 'Managed Service for Apache Spark',
  category: { zh: 'Managed Spark／Hadoop', en: 'Managed Spark and Hadoop' },
  tagline: { zh: '將現有 Spark 同 Hadoop 工作搬上雲而唔使重寫：cluster 模式或者 serverless 模式。', en: 'Move existing Spark and Hadoop work to the cloud without a rewrite, on clusters or serverless.' },
  status: { zh: '2026-04-03 改名：前稱 **Dataproc**（cluster）同 **Serverless for Apache Spark**／Dataproc Serverless。API、`gcloud dataproc`、IAM role 同 SKU 仍然用舊名 [!fact]。', en: 'Renamed 2026-04-03: formerly **Dataproc** (clusters) and **Serverless for Apache Spark** / Dataproc Serverless. The API, `gcloud dataproc`, IAM roles and SKUs keep the old words [!fact].' },
  problem: {
    zh: '好多大企業喺 2012–2020 年間用 Hadoop／Spark 起咗 data lake，累積咗幾百至幾千個 job 同一隊識 Spark 嘅人。機房嘅 cluster capacity 固定（月結時唔夠、平時閒置）、升級痛苦、發行商支援收費越嚟越貴。佢哋想上雲，但冇預算亦冇理由將所有 job 重寫。',
    en: "Many large enterprises built Hadoop and Spark data lakes between 2012 and 2020 and now own hundreds or thousands of jobs and a team that knows Spark. The on-prem cluster is fixed capacity (too small at month-end, idle otherwise), painful to upgrade, and distributor support keeps getting dearer. They want the cloud but have neither budget nor reason to rewrite every job.",
  },
  before: {
    zh: '自建 Hadoop cluster（Cloudera／Hortonworks／MapR 發行版）[!conv]：storage （HDFS）同 compute 綁死喺同一批機，要加 storage 就要連 CPU 一齊買；一個常駐大 cluster 俾所有團隊共用，互相搶資源。',
    en: "Self-built Hadoop clusters on Cloudera, Hortonworks or MapR distributions [!conv]: storage (HDFS) and compute are welded to the same machines, so more storage means buying CPU too, and one permanent shared cluster has every team fighting for resources.",
  },
  how: {
    zh: '兩種 deployment 模式 [!fact]：\n\n- **Clusters**：Google 幫你喺 Compute Engine 上面起 Spark／Hadoop cluster，你揀機型同數量，俾 VM 錢再加管理費。常見做法係「一個 job 一個臨時 cluster」，跑完就刪。\n- **Serverless**：只提交 Spark 工作，唔見到 cluster，按 [[dcu|DCU]]-小時計。\n\n關鍵改變係 data 放喺 Cloud Storage（或者 Lakehouse 嘅 Iceberg 表）而唔係 HDFS，所以 compute 可以用完即棄。**Lightning Engine** 係 Google 嘅 vector 化執行 engine，Google 聲稱比 open source Spark 快最多 4.9 倍 [!fact]（vendor 數字，要用客人自己嘅 workload 驗證）。Spark 亦可以經 Lakehouse runtime catalog 同 BigQuery 讀寫同一批 Iceberg 表 [!fact]。',
    en: "Two deployment modes [!fact]:\n\n- **Clusters**: Google stands up Spark or Hadoop clusters on Compute Engine; you pick machine types and counts and pay for the VMs plus a management fee. The common pattern is one ephemeral cluster per job, deleted when it finishes.\n- **Serverless**: you submit Spark work, see no cluster, and pay per DCU-hour.\n\nThe key change is that data sits in Cloud Storage (or Lakehouse Iceberg tables) instead of HDFS, so compute becomes disposable. **Lightning Engine** is Google's vectorised execution engine; Google claims up to 4.9x faster than open-source Spark [!fact] (a vendor number, to be validated on the customer's own workload). Spark can also read and write the same Iceberg tables as BigQuery through the Lakehouse runtime catalog [!fact].",
  },
  where: {
    zh: 'File 路徑上嘅處理 engine：Cloud Storage（原始 file／Iceberg）→ Spark → BigQuery 或者寫返 Iceberg。喺 lakehouse architecture 入面，佢係同 BigQuery 並排、讀同一份 data 嘅「第二個 engine」，主要服務 data engineering 同 data 科學。',
    en: "The processing engine on the file path: Cloud Storage (raw files or Iceberg) → Spark → BigQuery or back to Iceberg. In a lakehouse it is the second engine beside BigQuery, reading the same data, mostly for data engineering and data science.",
  },
  useWhen: [
    { zh: '有現成嘅 Spark、Hive、Hadoop 資產同技能，目標係「先搬上嚟，之後先慢慢現代化」。', en: 'There is an existing Spark, Hive or Hadoop estate and the skills to match, and the goal is to move first and modernise later.' },
    { zh: 'SQL 表達唔到嘅處理：複雜 Python／Scala 邏輯、Spark ML、圖 compute、unstructured file 解析。', en: 'Processing that SQL cannot express: complex Python or Scala logic, Spark ML, graph work, parsing unstructured files.' },
    { zh: '要用 open format 同多 engine （Iceberg + Spark + BigQuery），避免鎖死喺單一 engine。', en: 'You want open formats and several engines (Iceberg + Spark + BigQuery) to avoid single-engine lock-in.' },
    { zh: '間歇性大型 batch：serverless 模式用完即停。', en: 'Large intermittent batch work: the serverless mode stops charging when the job ends.' },
  ],
  notWhen: [
    { zh: '工作本質係 SQL 分析或者 SQL transformation：BigQuery 更簡單、唔使調校。', en: 'The work is really SQL analytics or SQL transformation: BigQuery is simpler and needs no tuning.' },
    { zh: '由零開始嘅 streaming 項目、冇 Spark 包袱：Dataflow 係 Google 嘅預設選擇。', en: 'A greenfield streaming project with no Spark legacy: Dataflow is Google’s default.' },
    { zh: '客人想要一個以 Spark 為中心嘅完整 platform （notebook、MLflow、Unity Catalog、Delta）：Databricks on Google Cloud 往往係更誠實嘅答案。', en: 'The customer wants a complete Spark-centred platform (notebooks, MLflow, Unity Catalog, Delta): Databricks on Google Cloud is often the more honest answer.' },
    { zh: '團隊得 SQL analyst：唔好為咗「有 Spark」而引入 Spark。', en: 'The team is SQL analysts only: do not introduce Spark for the sake of having Spark.' },
  ],
  alternatives: [
    { name: 'BigQuery', note: { zh: '大部分 Hive SQL 同 Spark SQL job 應該直接變 BigQuery SQL；BigQuery Migration Service 可以翻譯 Hive／Spark SQL [!fact]。', en: 'Most Hive SQL and Spark SQL jobs should simply become BigQuery SQL; BigQuery Migration Service translates Hive and Spark SQL [!fact].' } },
    { name: 'Databricks', note: { zh: 'Spark 原創團隊嘅 platform，Photon engine、Unity Catalog。喺 Spark-first 客人度佢通常贏；佢亦係 Google Cloud Marketplace 上面嘅 partner，所以唔一定係輸。', en: 'The platform from Spark’s creators, with the Photon engine and Unity Catalog. It usually wins in Spark-first accounts; it is also a partner on Google Cloud Marketplace, so that is not necessarily a loss.' } },
    { name: 'AWS EMR / Glue', note: { zh: 'AWS 對應產品：EMR 係 managed cluster（亦有 serverless），Glue 係 serverless Spark ETL。', en: 'The AWS counterparts: EMR is managed clusters (with a serverless option), Glue is serverless Spark ETL.' } },
    { name: 'Microsoft Fabric Spark / Azure Databricks', note: { zh: 'Azure 對應產品；Azure Databricks 係第一方服務，喺 Microsoft 客人度好強。', en: 'The Azure counterparts; Azure Databricks is a first-party service and is strong in Microsoft accounts.' } },
    { name: 'Dataflow', note: { zh: '新 streaming 邏輯嘅選擇；見上面嘅比較。', en: 'The choice for new streaming logic; see the comparison above.' } },
  ],
  pricing: {
    zh: '[!fact]\n\n- **Serverless**：標準 $0.06/DCU-小時；Premium（Lightning Engine、互動 session）$0.089/DCU-小時；最少計 1 分鐘；預設每個 workload 最少 12 DCU。\n- **Clusters**：Compute Engine VM 價錢之上，加 **$0.010/vCPU-小時**管理費；Lightning Engine 附加費 $0.0025/vCPU-小時（2026-06-01 起）。\n- 另有 spend-based 嘅 BigQuery CUD（1 年約 10%、3 年約 20%）。\n\n示意 [!illus]：每晚一個 100 DCU、跑 2 小時嘅 serverless batch = 100 × 2 × 30 × $0.06 = **$360/月**。',
    en: "[!fact]\n\n- **Serverless**: standard $0.06 per DCU-hour; Premium (Lightning Engine, interactive sessions) $0.089 per DCU-hour; 1-minute minimum; default minimum of 12 DCUs per workload.\n- **Clusters**: a **$0.010 per vCPU-hour** management fee on top of Compute Engine VM prices; Lightning Engine add-on $0.0025 per vCPU-hour (from 2026-06-01).\n- The spend-based BigQuery CUD also applies (about 10% for 1 year, 20% for 3).\n\nIllustrative [!illus]: a nightly serverless batch of 100 DCUs for 2 hours = 100 × 2 × 30 × $0.06 = **$360 a month**.",
  },
  googleMoney: {
    zh: 'Cluster 模式嘅大頭係底層 Compute Engine（vCPU、RAM、磁碟），管理費只係上面薄薄一層；serverless 就係 DCU-小時。更重要嘅係：Hadoop 搬上嚟之後，data 落咗 Cloud Storage，下一步好自然就係 BigQuery 同 Gemini，所以 Hadoop migration 係一個幾年期消費承諾嘅入口 [!assume]。',
    en: "In cluster mode the bulk is the underlying Compute Engine (vCPU, RAM, disks) with the management fee a thin layer on top; serverless is DCU-hours. More important: once Hadoop has moved, the data sits in Cloud Storage and the natural next step is BigQuery and Gemini, so a Hadoop migration is the doorway to a multi-year consumption commitment [!assume].",
  },
  partnerMoney: {
    zh: 'Hadoop migration 係 SI 喺 data 領域最大嘅項目類型之一 [!conv]：\n\n- 評估（盤點 job、依賴、data 量；決定邊啲 lift-and-shift 去 Spark、邊啲改寫做 BigQuery SQL）：4–8 週，hyperscaler 嘅 partner 資金常常會 funding 呢類評估 [!fact]（金額同比例唔公開）。\n- migration 工廠：按 job 數量 pricing 嘅 fixed-price batch，通常 6–18 個月。\n- 之後嘅 platform 營運同 FinOps 調校（cluster 大細、autoscaling、serverless transformation）。\n\nSI 自家嘅程式 transformation 工具（partner IP）係提高 margin 同贏 RFP 嘅關鍵。',
    en: "Hadoop migration is one of the largest project types an SI has in data [!conv]:\n\n- Assessment (inventory of jobs, dependencies and volumes; deciding what lifts and shifts to Spark and what is rewritten as BigQuery SQL): 4–8 weeks, and hyperscaler partner funds commonly subsidise this kind of assessment [!fact] (amounts and percentages are not public).\n- Migration factory: fixed-price waves priced per job, usually over 6–18 months.\n- Platform operations and FinOps tuning afterwards (cluster sizing, autoscaling, conversion to serverless).\n\nThe SI's own code-conversion tooling (partner IP) is what lifts margin and wins the RFP.",
  },
  pitch: {
    cfo: { zh: '由「買定一個全年都開住嘅 cluster」變成「job 跑幾耐就俾幾耐」，同時停咗 Hadoop 發行版嘅牌費同硬件更新周期。', en: 'You go from a cluster that is paid for all year to paying only while jobs run, and you retire the Hadoop distribution licence and the hardware refresh cycle.' },
    cto: { zh: '現有 Spark code 基本上唔使改；storage 同 compute 分開，每個 job 可以有自己嘅 cluster 同版本。之後想將 SQL 類工作搬去 BigQuery，兩邊讀同一份 Iceberg data，唔使再搬一次。', en: 'Existing Spark code runs largely unchanged; storage and compute are separated, so each job gets its own cluster and version. When you later move SQL work to BigQuery, both read the same Iceberg data and nothing is migrated twice.' },
    cdo: { zh: 'Data engineer 繼續用 Spark，analyst 用 BigQuery SQL，兩邊對住同一份受 governance 嘅 data，permission 同 lineage 喺 Knowledge Catalog 一處管。', en: 'Data engineers keep Spark, analysts use BigQuery SQL, and both work on the same governed data with permissions and lineage managed once in Knowledge Catalog.' },
  },
  interviewQs: [
    {
      q: { zh: '客人有一個 500 節點嘅 on-prem Hadoop cluster，你會點建議 migration 路徑？', en: 'A customer has a 500-node on-prem Hadoop cluster. What migration path do you propose?' },
      a: { zh: '先分類、唔好一刀切。(1) data：HDFS → Cloud Storage，可以嘅話轉做 Iceberg。(2) Job 分三堆：Hive／Spark SQL → 用 Migration Service 翻譯做 BigQuery SQL；複雜 Spark → 原樣搬去 Managed Spark（先 cluster，穩定後轉 serverless）；冇人用嘅 → 退役（通常有 20–40% [!conv]）。(3) scheduling：Oozie → Airflow。(4) 用一個業務域做 pilot，定好對數標準，再開 migration 工廠。風險位係隱藏依賴同 data 對數，唔係 compute 本身。', en: "Classify first; do not treat it as one move. (1) Data: HDFS → Cloud Storage, converted to Iceberg where possible. (2) Jobs fall into three piles: Hive and Spark SQL → translated to BigQuery SQL with Migration Service; complex Spark → moved as-is to Managed Spark (clusters first, serverless once stable); unused → retired (commonly 20–40% [!conv]). (3) Scheduling: Oozie → Airflow. (4) Pilot one business domain with agreed reconciliation criteria, then run a migration factory. The risk lies in hidden dependencies and data reconciliation, not in the compute." },
    },
    {
      q: { zh: 'Cluster 模式同 serverless 模式點揀？', en: 'How do you choose between cluster mode and serverless mode?' },
      a: { zh: 'Serverless：標準 Spark batch、想零營運、工作間歇性。Cluster：要其他 Hadoop 組件（Hive、HBase 等）、要特別調校或者自訂映像、或者長時間高 usage 令自管 VM 加 CUD 更平。Serverless 有每個 workload 12 DCU 嘅預設下限 [!fact]，所以大量極細 job 未必著數。', en: "Serverless: standard Spark batch, a wish for zero operations, intermittent work. Clusters: you need other Hadoop components (Hive, HBase and so on), special tuning or custom images, or sustained heavy usage where self-managed VMs with CUDs come out cheaper. Serverless has a default floor of 12 DCUs per workload [!fact], so swarms of tiny jobs may not pay off." },
    },
    {
      q: { zh: '點解 Google 一邊推 BigQuery，一邊仲賣 Spark？', en: 'Why does Google sell Spark while pushing BigQuery?' },
      a: { zh: '因為客人嘅現實係多 engine。Google 嘅 lakehouse 定位係「一份 Iceberg data、一個 catalog、多個 engine」：BigQuery 做 SQL 同 AI function，Spark 做程式化處理。如果 Google 冇一個好嘅 Spark，客人就會將成個湖放去 Databricks 或 EMR，連 BigQuery 嘅機會都冇埋。', en: "Because customers really are multi-engine. Google's lakehouse position is one copy of Iceberg data, one catalog, several engines: BigQuery for SQL and AI functions, Spark for programmatic processing. Without a good Spark offering the customer puts the whole lake on Databricks or EMR and BigQuery never gets a look in." },
    },
    {
      q: { zh: '「快 4.9 倍」呢類數字你會點同客人講？', en: 'How do you handle a claim like "4.9x faster" with a customer?' },
      a: { zh: '講清楚係 Google 自己公佈嘅「最多」數字，然後提議用客人自己最貴嘅三至五個 job 做一個有 success criteria 嘅 benchmark。Premium 價錢係 $0.089 對標準 $0.06/DCU-小時，即係貴 48%，所以只要快過 1.48 倍就已經慳錢：呢個先係 CFO 要聽嘅數 [!illus]。', en: "Say plainly that it is Google's own published up-to number, then propose a benchmark with success criteria on the customer's three to five most expensive jobs. Premium is $0.089 against $0.06 per DCU-hour, a 48% premium, so anything beyond 1.48x faster already saves money. That is the number a CFO wants [!illus]." },
    },
  ],
  sources: [SRC.spPrice, SRC.spNotes, SRC.bqMig, SRC.psf],
};

const datastream: Product = {
  id: 'datastream',
  name: 'Datastream',
  category: { zh: 'CDC · database replication', en: 'CDC · database replication' },
  tagline: { zh: 'Serverless 嘅變更 data 擷取：讀 operational database 嘅 log，近乎 real-time 噉 replication 去 BigQuery。', en: 'Serverless change data capture: read the operational database log and replicate to BigQuery in near real time.' },
  problem: {
    zh: '分析要用營運系統（核心銀行、訂單、CRM）嘅 data，但你唔可以喺生產 database 上面跑重型 query，亦唔想每晚全表 dump。Datastream 將「每一個 insert／update／delete」持續搬去analytics platform，對源頭影響細，latency 由隔夜變成分鐘級。',
    en: "Analytics needs data from operational systems (core banking, orders, CRM), but you cannot run heavy queries on a production database and do not want a nightly full-table dump. Datastream continuously carries every insert, update and delete to the analytics platform with little impact on the source, cutting latency from overnight to minutes.",
  },
  before: {
    zh: '[!conv] (1) 每晚 batch 抽取：`SELECT * WHERE updated_at > 昨日`，漏咗 delete、亦對源頭有壓力；(2) 買 CDC 工具（Oracle GoldenGate、Qlik Replicate、Informatica）再自己管伺服器；(3) 自己砌 Debezium + Kafka + 自家寫入程式。',
    en: "[!conv] (1) Nightly batch extracts with `SELECT * WHERE updated_at > yesterday`, which miss deletes and load the source; (2) licensed CDC tools (Oracle GoldenGate, Qlik Replicate, Informatica) on servers you run; (3) a home-built Debezium + Kafka + custom writer stack.",
  },
  how: {
    zh: 'Datastream 連去源 database，讀佢嘅 transaction log（MySQL binlog、PostgreSQL WAL／logical replication、Oracle LogMiner、change stream）[!fact]。一個 stream 有兩個階段：\n\n1. **[[backfill]]**：將現有 data 做一次歷史 snapshot。\n2. **CDC**：之後持續讀 log，將變更送去目的地。\n\n目的地係 **BigQuery**（直接合併成同源頭一樣嘅表）、**Cloud Storage**（落 file 俾其他 engine 處理）或者 **Iceberg 表** [!fact]。佢會處理 schema 變更，支援私有連線 [!fact]。佢係「replication」，唔做業務 transformation：transformation 留俾 BigQuery 入面嘅 Dataform。',
    en: "Datastream connects to the source database and reads its transaction log (MySQL binlog, PostgreSQL WAL / logical replication, Oracle LogMiner, change streams) [!fact]. A stream has two phases:\n\n1. **Backfill**: a one-off historical snapshot of existing data.\n2. **CDC**: continuous log reading, shipping changes to the destination.\n\nDestinations are **BigQuery** (merged into a table that mirrors the source), **Cloud Storage** (files for other engines) or **Iceberg tables** [!fact]. It handles schema changes and supports private connectivity [!fact]. It replicates; it does not do business transformation. That stays with Dataform inside BigQuery.",
  },
  where: {
    zh: 'Operational database 同analytics platform 之間嘅橋：Cloud SQL／AlloyDB／Spanner／Oracle／SQL Server／MongoDB／Salesforce → Datastream → BigQuery。佢係「ELT」入面嘅 E 同 L。',
    en: "The bridge between operational databases and the analytics platform: Cloud SQL, AlloyDB, Spanner, Oracle, SQL Server, MongoDB or Salesforce → Datastream → BigQuery. It is the E and the L of ELT.",
  },
  useWhen: [
    { zh: '要將 operational database 持續同步入 BigQuery，新鮮度要求係分鐘級。', en: 'You need an operational database continuously synchronised into BigQuery at minutes-level freshness.' },
    { zh: '源頭係支援嘅類型：Oracle、MySQL、PostgreSQL、AlloyDB、SQL Server、MongoDB、Spanner、Salesforce [!fact]。', en: 'The source is a supported type: Oracle, MySQL, PostgreSQL, AlloyDB, SQL Server, MongoDB, Spanner, Salesforce [!fact].' },
    { zh: '唔想管 CDC 伺服器、Kafka 或者 connector。', en: 'You do not want to run CDC servers, Kafka or connectors.' },
    { zh: 'AlloyDB 或 Spanner → BigQuery：每月頭 100 GiB CDC 免費 [!fact]。', en: 'AlloyDB or Spanner → BigQuery: the first 100 GiB of CDC a month is free [!fact].' },
  ],
  notWhen: [
    { zh: '目標係「搬 database」而唔係「餵分析」：用 Database Migration Service（去 Cloud SQL／AlloyDB）。', en: 'The goal is to move the database, not to feed analytics: use Database Migration Service (to Cloud SQL or AlloyDB).' },
    { zh: '每日一次已經夠：scheduling batch 載入（load job 免費）平好多。', en: 'Once a day is enough: a scheduled batch load (load jobs are free) is far cheaper.' },
    { zh: '源頭唔俾讀 log（某啲 SaaS、主機系統、DBA 唔批准）：要用 API 抽取或者 partner 工具。', en: 'The source will not expose its log (some SaaS, mainframes, a DBA who refuses): use API extraction or a partner tool.' },
    { zh: '要幾百種 SaaS connector：Fivetran、Informatica 呢類 partner 嘅覆蓋面闊好多 [!conv]。', en: 'You need hundreds of SaaS connectors: partners such as Fivetran and Informatica cover far more [!conv].' },
    { zh: '要毫秒級或者將變更派俾多個應用：呢個係 event 系統（Kafka／Pub/Sub）嘅工作。', en: 'You need millisecond latency or to fan changes out to many applications: that is a job for an event system (Kafka or Pub/Sub).' },
  ],
  alternatives: [
    { name: 'Database Migration Service', note: { zh: '同門產品但目的唔同：將 database 搬入 Cloud SQL／AlloyDB（包括 Oracle → PostgreSQL）。同構 migration 免費，異構 migration 按 Datastream 價錢收 [!fact]。', en: 'A sibling with a different purpose: moving databases into Cloud SQL or AlloyDB (including Oracle → PostgreSQL). Homogeneous migrations are free; heterogeneous ones bill like Datastream [!fact].' } },
    { name: 'BigQuery federated queries', note: { zh: '唔 replication，直接由 BigQuery 查 Cloud SQL／Spanner。細量、偶爾查就夠；但每次 query 都會打源頭。', en: 'No replication: BigQuery queries Cloud SQL or Spanner in place. Fine for small, occasional reads, but every query hits the source.' } },
    { name: 'Fivetran / Qlik / Informatica / Striim', note: { zh: '第三方 CDC 同 SaaS 整合工具，connector 多、cross-cloud；按行數或者牌照收費，通常比 Datastream 貴但覆蓋面闊 [!conv]。', en: 'Third-party CDC and SaaS integration tools with many connectors and cross-cloud reach; priced by rows or licence, usually dearer than Datastream but broader [!conv].' } },
    { name: 'Debezium + Kafka', note: { zh: 'Open source 做法，最靈活，但你要自己營運 [!conv]。', en: 'The open-source route: most flexible, but you operate it yourself [!conv].' } },
    { name: 'AWS DMS / zero-ETL · Fabric Mirroring', note: { zh: 'AWS 同 Azure 嘅對應做法 [!conv]。', en: 'The AWS and Azure counterparts [!conv].' } },
  ],
  pricing: {
    zh: '按處理嘅 data 量計 [!fact]：\n\n- CDC：頭 2,500 GiB/月 **$2.00/GiB**；之後 $1.50（至 5,000）、$1.20（至 10,000）、$0.80（以上）。\n- Backfill：每月頭 500 GiB 免費，之後 $0.40/GiB。\n- AlloyDB 同 Spanner → BigQuery：每月頭 100 GiB CDC 免費。\n\n陷阱：billing 嘅「processed bytes」可以係源頭 data 大細嘅 2–5 倍 [!fact]，所以估價要用變更量乘一個倍數。示意 [!illus]：每日 20 GiB processed × 30 = 600 GiB × $2 = **$1,200/月**。另外 BigQuery 嗰邊合併變更都要 compute。',
    en: "Priced by data processed [!fact]:\n\n- CDC: **$2.00 per GiB** for the first 2,500 GiB a month; then $1.50 (to 5,000), $1.20 (to 10,000), $0.80 above.\n- Backfill: first 500 GiB a month free, then $0.40 per GiB.\n- AlloyDB and Spanner → BigQuery: first 100 GiB of CDC a month free.\n\nThe trap: billed processed bytes can be 2–5x the size of the source data [!fact], so estimate from change volume times a multiplier. Illustrative [!illus]: 20 GiB processed a day × 30 = 600 GiB × $2 = **$1,200 a month**. Merging the changes on the BigQuery side also costs compute.",
  },
  googleMoney: {
    zh: 'Datastream 本身按 GiB 收費，但更大嘅係佢帶入 BigQuery 嘅嘢：每一張 replication 過嚟嘅營運表都變成 BigQuery storage，再變成 query 同 AI function 嘅 compute。對 Google 嚟講，佢係將「仲喺 Oracle 入面嘅 data」變成「BigQuery 消費」嘅水喉 [!assume]。AlloyDB／Spanner 有免費額度，就係鼓勵營運庫同分析庫都用 Google。',
    en: "Datastream itself bills per GiB, but the bigger prize is what it brings into BigQuery: every replicated operational table becomes BigQuery storage and then compute for queries and AI functions. For Google it is the tap that turns data still sitting in Oracle into BigQuery consumption [!assume]. The free tier for AlloyDB and Spanner exists to encourage running both operational and analytical stores on Google.",
  },
  partnerMoney: {
    zh: '[!conv]\n\n- 「營運 data 入倉」快速項目：4–8 週將頭 20–50 張核心表接入 BigQuery，係一個好易 delivery、好易展示價值嘅入門項目。\n- 源頭準備工作往往先係難位：DBA permission、補充 log 設定、network 私有連線、security 審批。\n- 配合 Oracle／SQL Server migration （DMS）一齊賣：先 replication 做分析，再搬營運庫。\n- 取代 Informatica／GoldenGate 牌照嘅商業論證。',
    en: "[!conv]\n\n- An operational-data-to-warehouse quick start: 4–8 weeks to connect the first 20–50 core tables to BigQuery, an entry project that is easy to deliver and easy to show value from.\n- Source preparation is usually the hard part: DBA privileges, supplemental logging, private networking, security approvals.\n- Sold alongside Oracle or SQL Server migration (DMS): replicate for analytics first, then move the operational database.\n- The business case for retiring Informatica or GoldenGate licences.",
  },
  pitch: {
    cfo: { zh: '冇牌照、冇伺服器，按實際變更量俾錢；可以同現有 CDC 工具嘅年費直接比較。', en: 'No licence and no servers; you pay for actual change volume, which compares directly against the annual fee of the CDC tool you have today.' },
    cto: { zh: '佢讀 log 而唔係查表，所以對生產庫影響細，delete 同 schema 變更都跟得到。Serverless，唔使管 Kafka 同 connector。', en: 'It reads the log instead of querying tables, so production impact is low and deletes and schema changes are captured. It is serverless: no Kafka and no connectors to run.' },
    cdo: { zh: 'Report 同 AI 用嘅 data 由「琴晚」變成「幾分鐘前」，而且係同核心系統一模一樣嘅表，唔使再靠人手抽數。', en: 'Reports and AI move from last night’s data to data a few minutes old, in tables that mirror the core system exactly, with no manual extracts.' },
  },
  interviewQs: [
    {
      q: { zh: 'Datastream 同 Database Migration Service 有咩分別？', en: 'What is the difference between Datastream and Database Migration Service?' },
      a: { zh: '兩個都用 CDC，但目的相反。DMS 係一次性「搬屋」：將 operational database 搬入 Cloud SQL 或 AlloyDB，切換之後就完。Datastream 係長期「駁喉」：源 database 繼續做生產，變更持續流入 BigQuery／Cloud Storage 做分析。一個客人好可能兩樣都用。', en: "Both use CDC, with opposite purposes. DMS is a one-off house move: the operational database goes into Cloud SQL or AlloyDB and the job ends at cutover. Datastream is a permanent pipe: the source stays in production and changes keep flowing into BigQuery or Cloud Storage for analytics. A customer may well use both." },
    },
    {
      q: { zh: '點解讀 log 好過每晚查 `updated_at`？', en: 'Why is reading the log better than a nightly `updated_at` query?' },
      a: { zh: '三個原因：(1) log 有齊 insert、update、delete，而 `updated_at` 查唔到被刪除嘅行；(2) 唔使喺生產表上面跑大 query；(3) 可以做到分鐘級 latency。代價係要 DBA 開 log access permission 同配置，而且 log 量大嘅系統 CDC 費用會高。', en: "Three reasons: (1) the log has every insert, update and delete, while an `updated_at` query never sees deleted rows; (2) no heavy queries run on production tables; (3) minutes-level latency becomes possible. The price is DBA-granted log access and configuration, and CDC cost climbs on systems with heavy log volume." },
    },
    {
      q: { zh: '客人嘅 Oracle 每日有 200 GiB 變更，Datastream 每月幾錢？', en: 'A customer’s Oracle generates 200 GiB of changes a day. What does Datastream cost per month?' },
      a: { zh: '假設 processed bytes 就係 200 GiB/日 = 6,000 GiB/月 [!illus]。分級計：頭 2,500 × $2 = $5,000；跟住 2,500 × $1.50 = $3,750；餘下 1,000 × $1.20 = $1,200；合共 **$9,950/月**。但我會提醒 processed bytes 可以係源頭大細嘅 2–5 倍，所以要用試行 data 驗證，唔好用呢個數直接報價。', en: "Assume processed bytes are exactly 200 GiB a day = 6,000 GiB a month [!illus]. Tiered: the first 2,500 × $2 = $5,000; the next 2,500 × $1.50 = $3,750; the remaining 1,000 × $1.20 = $1,200; total **$9,950 a month**. I would add that processed bytes can be 2–5x the source size, so validate with a pilot before quoting that figure." },
    },
    {
      q: { zh: '幾時你會建議第三方工具而唔係 Datastream？', en: 'When would you recommend a third-party tool over Datastream?' },
      a: { zh: '源頭種類多而且大部分係 SaaS（幾十個 connector）、要寫去多個雲、或者客人已經有 Fivetran／Informatica contract 同技能。呢啲工具最後都係寫入 BigQuery，所以消費一樣會出現；用 partner 工具亦可以經 Marketplace transaction [!conv]。', en: "When sources are many and mostly SaaS (dozens of connectors), when data must land in several clouds, or when the customer already has a Fivetran or Informatica contract and skills. Those tools still write into BigQuery, so the consumption arrives anyway, and partner tools can transact through Marketplace [!conv]." },
    },
  ],
  sources: [SRC.dsOver, SRC.dsPrice, SRC.dmsOver, SRC.bqLoad],
};

const dataform: Product = {
  id: 'dataform',
  name: 'Dataform',
  category: { zh: '倉內 SQL transformation （ELT 嘅 T）', en: 'In-warehouse SQL transformation (the T of ELT)' },
  tagline: { zh: '將 BigQuery 入面嘅 SQL transformation 當軟件咁管：依賴圖、測試、Git、scheduling。本身免費。', en: 'Treat SQL transformations inside BigQuery like software: dependency graph, tests, Git, scheduling. The service itself is free.' },
  problem: {
    zh: '原始 data 落咗 BigQuery 之後，要經過幾十至幾百步 SQL 先變成業務用得嘅表（清洗 → 整合 → metric）。冇工具嘅話，呢啲 SQL 散落喺 scheduled query 同個人筆記入面：冇人知邊 張 table 靠邊 張 table、改一句會整壞乜、data 有冇測試過。',
    en: "Once raw data is in BigQuery it takes tens or hundreds of SQL steps to become tables the business can use (clean → conform → metrics). Without tooling that SQL lives in scheduled queries and personal notebooks: nobody knows which table depends on which, what a change will break, or whether the data was ever tested.",
  },
  before: {
    zh: '[!conv] (1) ETL 工具（Informatica、DataStage、SSIS）喺倉外面做 transformation，另外要伺服器同牌照；(2) 倉內一大堆 stored procedure 加 cron／scheduled query，用時間嚟「估」上一步做完未；(3) 近年就係 dbt。',
    en: "[!conv] (1) ETL tools (Informatica, DataStage, SSIS) transforming outside the warehouse on separate servers and licences; (2) a pile of stored procedures plus cron or scheduled queries, using clock time to guess whether the previous step finished; (3) more recently, dbt.",
  },
  how: {
    zh: '你用 **[[sqlx|SQLX]]** file 定義每一 張 table 或者 view：一段 `SELECT` 加少少設定。表之間用 `ref()` 引用，Dataform 就由呢啲引用砌出依賴圖（DAG），自動決定執行次序 [!fact]。\n\n- **Assertion**：寫成 SQL 嘅 data 測試（唯一、非空、自訂條件），失敗就停。\n- **Git**：接 GitHub、GitLab、Azure DevOps、Bitbucket，有分支同 code review。\n- **Workflow configuration**：scheduling 執行。\n\nDataform 只係「編譯同指揮」：所有 compute 都係 BigQuery 執行，data 唔會離開 BigQuery。BigQuery Studio 入面嘅 **BigQuery pipelines** 底層就係 Dataform [!fact]。',
    en: "You define each table or view in a **SQLX** file: a `SELECT` plus a little configuration. Tables reference each other with `ref()`, and from those references Dataform builds the dependency graph (DAG) and works out execution order [!fact].\n\n- **Assertions**: data tests written as SQL (unique, non-null, custom conditions) that stop the run on failure.\n- **Git**: GitHub, GitLab, Azure DevOps and Bitbucket, with branches and code review.\n- **Workflow configurations**: scheduled runs.\n\nDataform only compiles and conducts: all computation is executed by BigQuery and data never leaves it. **BigQuery pipelines** in BigQuery Studio are powered by Dataform underneath [!fact].",
  },
  where: {
    zh: '喺 BigQuery「裏面」：raw 層 → staging → 業務層／marts 嘅每一步都係佢管。upstream 係 Datastream、Pub/Sub 或 load job 將 data 送入嚟；downstream 係 Looker、Data Studio 同 AI。',
    en: "Inside BigQuery: it owns every step from the raw layer through staging to business marts. Upstream, Datastream, Pub/Sub or load jobs deliver the data; downstream sit Looker, Data Studio and AI.",
  },
  useWhen: [
    { zh: 'Data 已經喺 BigQuery，transformation 可以用 SQL 表達（絕大部分分析建模都係）。', en: 'The data is already in BigQuery and the transformation can be expressed in SQL (most analytical modelling can).' },
    { zh: '團隊主要係 SQL analyst／analytics engineer，想要版本控制同測試但唔想管另一個 platform。', en: 'The team is mainly SQL analysts or analytics engineers who want version control and tests without running another platform.' },
    { zh: '全 Google 技術棧，想要原生 IAM、控制台整合同零牌費。', en: 'An all-Google stack that wants native IAM, console integration and zero licence cost.' },
  ],
  notWhen: [
    { zh: '團隊已經用 dbt 而且用得好：留喺 dbt。兩者都係喺 BigQuery 上面跑 SQL，migration 冇業務價值。', en: 'The team already uses dbt and is happy: stay on dbt. Both run SQL on BigQuery and migrating adds no business value.' },
    { zh: '要同一套 transformation 跑喺多個倉（Snowflake、Redshift、Databricks）：Dataform 只支援 BigQuery。', en: 'The same transformations must run on several warehouses (Snowflake, Redshift, Databricks): Dataform is BigQuery-only.' },
    { zh: '要協調 BigQuery 以外嘅系統（Spark、API、file 傳送）：呢個係 Airflow 嘅工作。', en: 'You need to coordinate systems outside BigQuery (Spark, APIs, file transfers): that is a job for Airflow.' },
    { zh: '邏輯需要通用程式語言（複雜 Python、ML training）：用 notebook、Spark 或 Dataflow。', en: 'The logic needs a general-purpose language (complex Python, ML training): use notebooks, Spark or Dataflow.' },
  ],
  alternatives: [
    { name: 'dbt (Core / Cloud)', note: { zh: '同類工具嘅市場標準：社群同現成 package 大好多、支援多個倉、人才易請 [!conv]。dbt Cloud 要牌費。客人已經有 dbt 就係正確答案。', en: 'The market standard in this category: a far larger community and package library, multi-warehouse support and easier hiring [!conv]. dbt Cloud carries a licence fee. If the customer already has dbt, it is the right answer.' } },
    { name: 'BigQuery pipelines', note: { zh: '同一個 engine 嘅圖形化入口，可以串 SQL、notebook、data preparation；只可以喺控制台用 [!fact]。啱細團隊同 analyst。', en: 'A visual front end on the same engine that chains SQL, notebooks and data preparations; console only [!fact]. Suits small teams and analysts.' } },
    { name: 'Scheduled queries / materialized views', note: { zh: '一兩步嘅簡單 transformation 唔使用 Dataform。', en: 'One or two simple steps do not need Dataform.' } },
    { name: 'Informatica / Matillion / Fivetran Transformations', note: { zh: '商業 ETL／ELT 工具，有圖形介面同企業支援，適合已經投資咗嘅大企業 [!conv]。', en: 'Commercial ETL and ELT tools with graphical interfaces and enterprise support, suited to enterprises already invested in them [!conv].' } },
    { name: 'AWS / Azure', note: { zh: '兩邊都冇完全對應嘅第一方產品：AWS 通常係 Glue 或者 dbt on Redshift，Azure 係 Fabric Dataflow Gen2 或 dbt [!conv]。', en: 'Neither has an exact first-party equivalent: AWS usually means Glue or dbt on Redshift, Azure means Fabric Dataflow Gen2 or dbt [!conv].' } },
  ],
  pricing: {
    zh: '**Dataform 本身免費** [!fact]。你俾嘅係佢觸發嘅 BigQuery compute （on-demand $6.25/TiB，或者 edition 嘅 slot-小時）同 Cloud Logging。所以成本優化嘅位係 SQL 同表設計（incremental 表、[[partition]] filter），唔係工具。',
    en: "**Dataform itself is free** [!fact]. You pay for the BigQuery compute it triggers (on-demand at $6.25 per TiB, or slot-hours under an edition) and for Cloud Logging. Cost optimisation therefore lives in the SQL and table design (incremental tables, partition filters), not in the tool.",
  },
  googleMoney: {
    zh: 'Dataform 唔收錢，因為佢每一次執行都係 BigQuery 消費。喺成熟嘅 data platform，scheduling transformation 往往係 slot usage 最大嘅單一來源，仲大過 dashboard query [!conv]。免費工具令更多 SQL 喺 BigQuery 入面跑，就係 Google 嘅商業邏輯 [!assume]。',
    en: "Dataform is free because every run is BigQuery consumption. On a mature data platform, scheduled transformation is often the single largest source of slot usage, larger than dashboard queries [!conv]. A free tool that makes more SQL run inside BigQuery is exactly Google's commercial logic [!assume].",
  },
  partnerMoney: {
    zh: '呢度係 data 項目入面人日最多嘅部分 [!conv]：\n\n- data 建模同 transformation 開發（raw → staging → marts）：一個業務域通常 6–12 週。\n- 舊 ETL migration：將 Informatica mapping、SSIS package、Teradata BTEQ script 改寫成 SQL／SQLX，按物件數量做 fixed-price migration 工廠。\n- 工程規範：CI/CD、命名標準、assertion 覆蓋率、成本護欄。\n- 之後嘅 managed data ops：監察每日執行、修 pipeline、加新 data source。\n\n因為工具免費，客人嘅預算全數落喺服務度。',
    en: "This is where most person-days in a data project sit [!conv]:\n\n- Data modelling and transformation build (raw → staging → marts): typically 6–12 weeks per business domain.\n- Legacy ETL migration: rewriting Informatica mappings, SSIS packages and Teradata BTEQ scripts as SQL or SQLX, run as a fixed-price migration factory priced per object.\n- Engineering standards: CI/CD, naming conventions, assertion coverage, cost guardrails.\n- Managed data ops afterwards: watching daily runs, fixing pipelines, adding sources.\n\nBecause the tool is free, the customer's budget lands entirely on services.",
  },
  pitch: {
    cfo: { zh: '冇 ETL 伺服器、冇 ETL 牌照；transformation 就喺你已經俾緊錢嘅 BigQuery 入面跑。', en: 'No ETL servers and no ETL licence; the transformations run inside the BigQuery you already pay for.' },
    cto: { zh: '所有 transformation 邏輯都喺 Git，有 code review、有測試、有依賴圖，改一 張 table 之前知道會影響邊度。如果你哋已經用 dbt，唔使換。', en: 'All transformation logic lives in Git with code review, tests and a dependency graph, so you know what a change touches before you make it. If you already use dbt, there is no need to switch.' },
    cdo: { zh: '每一個 metric 點計出嚟都有紀錄、有測試；data 出錯會喺去到 dashboard 之前被 assertion 擋住。', en: 'How every metric is calculated is recorded and tested, and bad data is stopped by an assertion before it reaches a dashboard.' },
  },
  interviewQs: [
    {
      q: { zh: 'Dataform 定 dbt？', en: 'Dataform or dbt?' },
      a: { zh: '功能上好似：SQL + 依賴圖 + 測試 + Git。分別喺 ecosystem 同範圍：dbt 社群大、package 多、支援多個倉、人才多；Dataform 免費、原生整合 BigQuery（IAM、控制台、pipelines），但只做 BigQuery。規則好簡單：已經有 dbt 就留低；全新、全 Google、想零牌費就 Dataform。站喺 Google 立場，兩者產生嘅 BigQuery 消費一樣，所以唔應該為呢個同客人爭。', en: "Functionally they are close: SQL + dependency graph + tests + Git. The difference is ecosystem and scope: dbt has the larger community, more packages, multi-warehouse support and more talent; Dataform is free and natively integrated with BigQuery (IAM, console, pipelines) but BigQuery-only. The rule is simple: if dbt is already there, keep it; if it is greenfield, all-Google and licence-averse, use Dataform. From Google's side both generate the same BigQuery consumption, so it is not a fight worth having with a customer." },
    },
    {
      q: { zh: 'Dataform 同 Airflow 係咪重疊？', en: 'Do Dataform and Airflow overlap?' },
      a: { zh: '只喺 scheduling 呢一小部分重疊。Dataform 管「BigQuery 入面 SQL 表之間嘅依賴」；Airflow 管「跨系統嘅步驟」（等 file 到 → 跑 Spark → 觸發 Dataform → 通知 downstream）。常見組合係 Airflow 裏面有一個 task 叫 Dataform 執行。如果成條鏈都喺 BigQuery 入面，淨係 Dataform 就夠。', en: "Only in the small area of scheduling. Dataform manages dependencies between SQL tables inside BigQuery; Airflow manages steps across systems (wait for a file → run Spark → trigger Dataform → notify downstream). A common pairing has one Airflow task call a Dataform run. If the whole chain is inside BigQuery, Dataform alone is enough." },
    },
    {
      q: { zh: '點解 ELT 會令 ETL 工具式微？', en: 'Why did ELT displace ETL tools?' },
      a: { zh: '以前倉嘅 compute 又貴又固定，所以要喺外面嘅 ETL 伺服器 transformation 好先入倉。BigQuery 呢類雲倉 compute 彈性大，直接入原始 data、用 SQL 喺倉內 transformation 更簡單，仲保留咗原始 data 可以重算。結果係 ETL 伺服器同牌照變成多餘，工作由「ETL 開發員」轉移到「寫 SQL 嘅 analytics engineer」。', en: "Warehouse compute used to be expensive and fixed, so data was transformed on external ETL servers before loading. With elastic cloud warehouses like BigQuery it is simpler to load raw data and transform in SQL inside the warehouse, and you keep the raw data to recompute from. ETL servers and licences become redundant, and the work shifts from ETL developers to analytics engineers writing SQL." },
    },
  ],
  sources: [SRC.dfmOver, SRC.dfmPrice, SRC.bqPipe, SRC.bqPrice],
};

const composer: Product = {
  id: 'composer',
  name: 'Managed Service for Apache Airflow',
  category: { zh: '跨系統工作流程 orchestration', en: 'Cross-system workflow orchestration' },
  tagline: { zh: 'Managed 嘅 Apache Airflow：用 Python 寫 DAG，指揮多個系統按次序做嘢。佢係指揮，唔係樂手。', en: 'Managed Apache Airflow: Python DAGs that direct many systems in order. It is the conductor, not a musician.' },
  status: { zh: '2026-04-15 改名：前稱 **Cloud Composer**（Composer 3／2／1 變成 Gen 3／Gen 2／Legacy Gen 1）。SKU 仍然寫「Cloud Composer 3」。Airflow 3 已經 GA [!fact]。', en: 'Renamed 2026-04-15: formerly **Cloud Composer** (Composer 3 / 2 / 1 became Gen 3 / Gen 2 / Legacy Gen 1). SKUs still read "Cloud Composer 3". Airflow 3 is GA [!fact].' },
  problem: {
    zh: '一條真實嘅 data 流程會跨好多系統：等 SFTP file 到 → load 入 BigQuery → 跑 Spark job → 跑 Dataform → 重新整理 dashboard → 失敗就通知值班。要有一個地方定義次序、依賴、retry、補跑同告警，而唔係靠 cron「估時間」。',
    en: "A real data process spans many systems: wait for the SFTP file → load into BigQuery → run a Spark job → run Dataform → refresh the dashboard → page the on-call if anything fails. Something has to define order, dependencies, retries, backfills and alerts instead of cron guessing at timings.",
  },
  before: {
    zh: '[!conv] cron 加 shell script；企業 scheduling 器（Control-M、AutoSys、Tivoli）；Hadoop 年代嘅 Oozie；或者自己喺 VM／Kubernetes 起 Airflow，自己管 scheduler、metadata database 同升級。',
    en: "[!conv] cron and shell scripts; enterprise schedulers (Control-M, AutoSys, Tivoli); Oozie from the Hadoop era; or Airflow self-hosted on VMs or Kubernetes, with the scheduler, metadata database and upgrades all yours.",
  },
  how: {
    zh: '你用 Python 寫 **[[dag|DAG]]**：一組 task 同佢哋之間嘅依賴。Airflow scheduler 按時間或者 event 觸發，worker 執行 task；每個 task 通常只係叫另一個系統做嘢（BigQuery job、Dataflow job、Spark batch、HTTP call），然後等結果。Google 幫你管 scheduler、worker、metadata database 同升級，並提供大量 Google Cloud operator。\n\n要記住：**環境係長開嘅**，就算冇 DAG 跑都計錢；所以佢係呢一章入面唯一有「固定底價」嘅產品。重型 compute 唔應該喺 Airflow worker 入面做。',
    en: "You write **DAGs** in Python: a set of tasks and the dependencies between them. The Airflow scheduler fires on time or events and workers run the tasks; each task usually just asks another system to do something (a BigQuery job, a Dataflow job, a Spark batch, an HTTP call) and waits. Google runs the scheduler, workers, metadata database and upgrades and supplies a large set of Google Cloud operators.\n\nRemember: **the environment is always on** and bills even when no DAG runs, so it is the only product in this chapter with a fixed floor. Heavy computation does not belong on Airflow workers.",
  },
  where: {
    zh: '喺所有 pipeline 產品「上面」嘅控制層：佢唔掂 data，只係觸發同監察 Datastream 以外嘅各個步驟（Spark、Dataflow batch、Dataform、BigQuery、外部 API）。',
    en: "The control layer above every pipeline product: it never touches the data, it triggers and watches the steps (Spark, Dataflow batch, Dataform, BigQuery, external APIs).",
  },
  useWhen: [
    { zh: '一條流程跨三個或以上系統，或者要連 Google Cloud 以外嘅嘢（on-prem、其他雲、SaaS）。', en: 'One process spans three or more systems, or reaches outside Google Cloud (on-prem, other clouds, SaaS).' },
    { zh: '有幾十至幾千條 DAG，要集中睇狀態、retry 同補跑歷史。', en: 'There are tens to thousands of DAGs and you need one place for status, retries and backfilling history.' },
    { zh: '團隊已經識 Airflow，或者由自建 Airflow／Oozie／Control-M migration。', en: 'The team already knows Airflow, or is migrating from self-hosted Airflow, Oozie or Control-M.' },
  ],
  notWhen: [
    { zh: '成條鏈都係 BigQuery SQL：Dataform workflow 或 BigQuery pipelines 已經有依賴同 scheduling。', en: 'The whole chain is BigQuery SQL: Dataform workflows or BigQuery pipelines already give you dependencies and scheduling.' },
    { zh: '只有幾個簡單步驟：Workflows（serverless、按步驟計）或者 Cloud Scheduler 平好多，冇長開環境。', en: 'Only a handful of simple steps: Workflows (serverless, billed per step) or Cloud Scheduler is far cheaper with no always-on environment.' },
    { zh: '想用佢做 compute （喺 worker 入面用 pandas 處理大 file）：呢個係最常見嘅誤用。', en: 'You want it to do the computing (pandas on big files inside a worker): the most common misuse.' },
    { zh: '冇 data engineer 維護 Python DAG。', en: 'There are no data engineers to maintain Python DAGs.' },
  ],
  alternatives: [
    { name: 'Workflows', note: { zh: 'Google Cloud 嘅 serverless orchestration，用 YAML 定義步驟，冇環境要養；適合少量、API 為主嘅流程。冇 Airflow 嘅 operator ecosystem 同補跑介面。', en: 'Google Cloud’s serverless orchestrator with steps defined in YAML and no environment to keep alive; suits a small number of API-centric flows. It lacks Airflow’s operator ecosystem and backfill UI.' } },
    { name: 'Dataform / BigQuery pipelines', note: { zh: '倉內 SQL 鏈嘅正確工具。', en: 'The right tool for in-warehouse SQL chains.' } },
    { name: 'AWS MWAA / Step Functions', note: { zh: 'AWS 對應：MWAA 係 managed Airflow，Step Functions 對應 Workflows。DAG 喺 MWAA 同 Google 之間大致可移植，因為都係 open source Airflow。', en: 'The AWS counterparts: MWAA is managed Airflow, Step Functions maps to Workflows. DAGs are broadly portable between MWAA and Google because both are open-source Airflow.' } },
    { name: 'Microsoft Fabric Data Factory', note: { zh: 'Azure 對應，偏向圖形化 pipeline。', en: 'The Azure counterpart, oriented towards visual pipelines.' } },
    { name: 'Astronomer / Dagster / Prefect', note: { zh: '獨立嘅 orchestration platform；Astronomer 係商業 Airflow，Dagster 同 Prefect 係較新嘅設計 [!conv]。', en: 'Independent orchestration platforms; Astronomer is commercial Airflow, Dagster and Prefect are newer designs [!conv].' } },
  ],
  pricing: {
    zh: 'Gen 3 [!fact]：**$0.06/DCU-小時**（SKU 以每 1,000 milli-DCU-小時計），另加 database storage 約 $0.17/GiB-月。亦有 spend-based BigQuery CUD。\n\n示意 [!illus]：一個平均用 10 DCU 嘅長開環境 = 10 × 730 × $0.06 = **$438/月**，無論有冇 DAG 喺度跑。公式：月費 ≈ 平均 DCU × 730 × $0.06。',
    en: "Gen 3 [!fact]: **$0.06 per DCU-hour** (the SKU is per 1,000 milli-DCU-hours) plus database storage at about $0.17 per GiB-month. The spend-based BigQuery CUD applies.\n\nIllustrative [!illus]: an always-on environment averaging 10 DCUs = 10 × 730 × $0.06 = **$438 a month**, whether or not a DAG is running. Formula: monthly cost ≈ average DCUs × 730 × $0.06.",
  },
  googleMoney: {
    zh: '直接收入係長開環境嘅 DCU-小時，金額唔大但好穩定。真正價值係「黏性」同「帶動」：一個客人嘅幾百條 DAG 都喺呢度，每條 DAG 都係觸發 BigQuery、Dataflow、Spark 消費；流程一旦喺 Airflow orchestration 好，就好難成套搬走 [!assume]。',
    en: "Direct revenue is the DCU-hours of an always-on environment: modest but very steady. The real value is stickiness and pull-through: a customer's hundreds of DAGs live here, each one triggering BigQuery, Dataflow and Spark consumption, and once processes are orchestrated in Airflow they are hard to move wholesale [!assume].",
  },
  partnerMoney: {
    zh: '[!conv]\n\n- scheduling 器 migration：Control-M／AutoSys／Oozie → Airflow，按 job 數量計嘅 migration 項目，大銀行可以有上萬個 job。\n- DAG 開發標準同框架（用設定檔生成 DAG 嘅 partner IP）。\n- Airflow 2 → 3 升級同 Gen 2 → Gen 3 migration （Gen 2 喺 2027 年 4 月之後唔再有新版本 [!fact]）。\n- 7×24 managed data ops：DAG 失敗處理係最典型嘅月費服務。',
    en: "[!conv]\n\n- Scheduler migration: Control-M, AutoSys or Oozie → Airflow, priced per job; a large bank can have tens of thousands of jobs.\n- DAG development standards and frameworks (partner IP that generates DAGs from configuration).\n- Airflow 2 → 3 upgrades and Gen 2 → Gen 3 migration (no new Gen 2 versions after April 2027 [!fact]).\n- 24×7 managed data ops: handling DAG failures is the classic monthly retainer.",
  },
  pitch: {
    cfo: { zh: '取代企業 scheduling 器嘅牌費同自管 Airflow 嘅人手；成本係一個細嘅固定月費，換嚟嘅係流程失敗有人知、可以自動 retry。', en: 'It replaces enterprise scheduler licences and the people who babysit self-hosted Airflow. The cost is a small fixed monthly fee, and in return failures are noticed and retried automatically.' },
    cto: { zh: '標準 open source Airflow，DAG 可移植，鎖定低；Google 管升級同 high availability。但如果你哋嘅流程全部喺 BigQuery 入面，我會建議唔好開，用 Dataform 就得。', en: 'Standard open-source Airflow with portable DAGs and low lock-in; Google handles upgrades and availability. If your processes all live inside BigQuery, though, I would advise against it and use Dataform.' },
    cdo: { zh: '每一條 data 流程幾時跑、跑成點、邊一步失敗，都喺一個畫面睇到；補跑歷史 data 唔使靠人手。', en: 'When each data process ran, how it went and which step failed are all on one screen, and backfilling history no longer depends on someone doing it by hand.' },
  },
  interviewQs: [
    {
      q: { zh: '點解話 Airflow 係 orchestrator 而唔係 processing engine？', en: 'Why is Airflow an orchestrator and not a processing engine?' },
      a: { zh: '因為佢嘅設計係「叫人做嘢同記住狀態」：scheduler 決定幾時跑，task 發指令俾 BigQuery／Spark／Dataflow 然後等。Worker 嘅資源細，亦冇分散式 compute 能力。將大 data 拉入 worker 處理，會拖垮成個環境、影響所有其他 DAG。', en: "Because it is designed to ask others to work and remember state: the scheduler decides when, and a task sends an instruction to BigQuery, Spark or Dataflow and waits. Workers are small and have no distributed compute. Pulling big data into a worker drags down the whole environment and every other DAG with it." },
    },
    {
      q: { zh: '客人只有 15 條每日 SQL transformation，問你要唔要開 Managed Airflow。', en: 'A customer has 15 daily SQL transformations and asks whether to start Managed Airflow.' },
      a: { zh: '唔要。Dataform workflow configuration 或者 BigQuery pipelines 已經有依賴同 scheduling，而且冇長開成本。等到出現跨系統步驟（外部 file、Spark、其他雲、複雜分支同告警）先加 Airflow。主動建議平啲、簡單啲嘅方案，長遠先建立到信任。', en: "No. Dataform workflow configurations or BigQuery pipelines already provide dependencies and scheduling with no always-on cost. Add Airflow when cross-system steps appear (external files, Spark, other clouds, complex branching and alerting). Recommending the cheaper, simpler option is how you build trust over time." },
    },
    {
      q: { zh: 'Managed Airflow 同 Workflows 點分？', en: 'How do Managed Airflow and Workflows differ?' },
      a: { zh: 'Airflow：Python DAG、龐大 operator ecosystem、補跑同歷史介面、適合大量 data pipeline，但有長開環境。Workflows：serverless、YAML、按執行步驟計、啟動快，適合少量 API 式流程同 event 觸發，但冇 data engineering 常用嘅補跑同 sensor 概念。data team 通常揀 Airflow，應用團隊通常揀 Workflows。', en: "Airflow: Python DAGs, a huge operator ecosystem, backfill and history UI, built for many data pipelines, but with an always-on environment. Workflows: serverless, YAML, billed per executed step, quick to start, good for a few API-style flows and event triggers, but without the backfill and sensor concepts data engineering relies on. Data teams usually pick Airflow; application teams usually pick Workflows." },
    },
  ],
  sources: [SRC.afNotes, SRC.afPrice, SRC.bqPipe, SRC.dfmOver],
};

/* ------------------------------------------------------------------ */

export const chapter: Chapter = {
  id: 'products/pipelines',
  title: { zh: 'Data 流動：Pub/Sub、Dataflow、Dataproc、Datastream、Dataform、Composer', en: 'Data movement: Pub/Sub, Dataflow, Dataproc, Datastream, Dataform, Composer' },
  summary: {
    zh: '將 Module 1 學過嘅 ingestion、CDC、ETL／ELT、batch／streaming 同 orchestration，逐個對返落 Google Cloud 嘅六個產品：各自解決咩、幾時多餘、Google 同 SI 喺邊度賺錢。',
    en: 'Maps the ingestion, CDC, ETL/ELT, batch/streaming and orchestration concepts from Module 1 onto six Google Cloud products: what each solves, when it is unnecessary, and where Google and an SI make money.',
  },
  minutes: 40,
  outcomes: [
    { zh: '見到一個 data source 同新鮮度要求，講得出應該用邊幾個產品，同埋邊個可以唔用。', en: 'Given a source and a freshness need, name the products to use and the ones you can leave out.' },
    { zh: '解釋 Dataflow 對 Managed Spark、Pub/Sub 對 Kafka、Dataform 對 dbt、Airflow 對 Workflows 嘅真實 trade-off。', en: 'Explain the real trade-offs of Dataflow vs Managed Spark, Pub/Sub vs Kafka, Dataform vs dbt, and Airflow vs Workflows.' },
    { zh: '講得出每個產品嘅 pricing 單位，同埋點樣帶動 BigQuery 消費。', en: 'State each product’s pricing unit and how it pulls BigQuery consumption.' },
    { zh: '認得出 SI 喺 pipeline 建設、Hadoop／ETL migration 同 managed data ops 嘅收入來源。', en: 'Recognise where an SI earns: pipeline builds, Hadoop and ETL migrations, managed data ops.' },
  ],
  blocks: [
    {
      t: 'p',
      body: {
        zh: 'Module 1 已經講過概念：data 點樣攞（ingestion、CDC）、點樣變（ETL 對 ELT）、幾快（batch 對 streaming）、邊個指揮（orchestration）。呢一章唔再教概念，只做一件事：將每個概念對返落一個 Google Cloud 產品，同埋老實講邊啲情況下個產品係多餘。\n\n一個記法：六個產品分三類。**搬**（Pub/Sub 搬 event、Datastream 搬 database 變更）、**計**（Dataflow、Managed Spark、Dataform）、**指揮**（Managed Airflow）。',
        en: "Module 1 covered the concepts: how data is acquired (ingestion, CDC), how it is reshaped (ETL vs ELT), how fast (batch vs streaming) and who conducts (orchestration). This chapter does not re-teach them. It does one thing: map each concept to a Google Cloud product and say honestly when that product is surplus.\n\nA way to remember: six products in three jobs. **Move** (Pub/Sub moves events, Datastream moves database changes), **compute** (Dataflow, Managed Spark, Dataform) and **conduct** (Managed Airflow).",
      },
    },
    {
      t: 'flow',
      d: {
        title: { zh: '六個產品喺一條典型 pipeline 入面嘅位置', en: 'Where the six products sit in a typical pipeline' },
        cols: [
          { label: { zh: 'Data source', en: 'Sources' }, nodes: [
            { id: 'db', label: { zh: 'Operational database', en: 'App database' }, sub: 'Oracle · PostgreSQL', kind: 'source', note: { zh: '核心銀行、訂單、CRM 呢類 OLTP 系統。唔可以喺上面跑分析 query，所以要 replication 出嚟。', en: 'OLTP systems such as core banking, orders and CRM. You cannot run analytics on them, so the data is replicated out.' } },
            { id: 'ev', label: { zh: 'Event', en: 'Events' }, sub: { zh: 'app · 裝置 · transaction', en: 'apps · devices · payments' }, kind: 'source', note: { zh: '一發生就產生、冇結束嘅 data 流：click、transaction authorization、IoT 讀數。', en: 'Data produced as it happens, with no end: clicks, payment authorisations, sensor readings.' } },
            { id: 'fi', label: { zh: 'File', en: 'Files' }, sub: 'CSV · Parquet · logs', kind: 'source', note: { zh: '合作 partner 每日傳嚟嘅 file、舊系統 export、Hadoop 上面嘅歷史 data。', en: 'Daily partner files, legacy exports, historical data sitting on Hadoop.' } },
          ] },
          { label: { zh: 'Ingestion', en: 'Ingest' }, nodes: [
            { id: 'ds', label: 'Datastream', sub: 'CDC', kind: 'ingest', note: { zh: '讀 database log，將每個變更近乎 real-time 送入 BigQuery。$2.00/GiB 起 [!fact]。', en: 'Reads the database log and ships every change to BigQuery in near real time. From $2.00 per GiB [!fact].' } },
            { id: 'ps', label: 'Pub/Sub', sub: { zh: 'Event 匯流排', en: 'event bus' }, kind: 'ingest', note: { zh: 'Event 嘅緩衝同分發。每個 subscription 有自己一份。$40/TiB [!fact]。', en: 'Buffer and distributor for events. Every subscription gets its own copy. $40 per TiB [!fact].' } },
            { id: 'gcs', label: 'Cloud Storage', sub: { zh: '落地區', en: 'landing zone' }, kind: 'store', note: { zh: 'File 嘅落地區同 Iceberg 表嘅 storage 層。唔屬於呢章六個產品，但 file 路徑一定經過佢。', en: 'Landing zone for files and the storage layer for Iceberg tables. Not one of the six, but the file path always passes through it.' } },
          ] },
          { label: { zh: '處理', en: 'Process' }, nodes: [
            { id: 'df', label: 'Dataflow', sub: 'Apache Beam', kind: 'transform', note: { zh: '落地之前嘅 streaming compute：視窗、dedup、enrich、一入多出。唔需要呢啲就可以跳過（虛線）。', en: 'Stream computation before landing: windows, deduplication, enrichment, fan-out to several sinks. If you need none of that, skip it (the dashed line).' } },
            { id: 'sp', label: 'Managed Spark', sub: { zh: '前稱 Dataproc', en: 'formerly Dataproc' }, kind: 'transform', note: { zh: 'Managed Service for Apache Spark。現有 Spark／Hadoop job 嘅歸宿，亦做 SQL 表達唔到嘅 file 處理。', en: 'Managed Service for Apache Spark. Home for existing Spark and Hadoop jobs and for file processing SQL cannot express.' } },
          ] },
          { label: { zh: 'Storage', en: 'Store' }, nodes: [
            { id: 'bq', label: 'BigQuery', sub: { zh: '分析倉', en: 'warehouse' }, kind: 'analytics', note: { zh: '所有路徑嘅匯合點。大部分消費亦喺呢度發生。', en: 'Where every path converges, and where most of the consumption happens.' } },
            { id: 'bt', label: 'Bigtable', sub: { zh: '低 latency query', en: 'low-latency serving' }, kind: 'store', note: { zh: '應用要毫秒級讀取（real-time feature、user file）時，Dataflow 同時寫一份入嚟。', en: 'When an application needs millisecond reads (real-time features, user profiles), Dataflow writes a second copy here.' } },
          ] },
          { label: { zh: '倉內 transformation', en: 'Transform in place' }, nodes: [
            { id: 'dfm', label: 'Dataform', sub: 'SQL · ELT', kind: 'transform', note: { zh: '喺 BigQuery 入面將 raw 表變成業務表。compute 係 BigQuery 做，Dataform 免費 [!fact]。', en: 'Turns raw tables into business tables inside BigQuery. BigQuery does the computing; Dataform is free [!fact].' } },
          ] },
          { label: { zh: 'Orchestration', en: 'Orchestrate' }, nodes: [
            { id: 'af', label: 'Managed Airflow', sub: { zh: '前稱 Composer', en: 'formerly Composer' }, kind: 'gov', note: { zh: 'Managed Service for Apache Airflow。唔掂 data，只係按次序觸發 Spark、Dataform 等步驟同處理失敗。', en: 'Managed Service for Apache Airflow. It never touches data; it triggers Spark, Dataform and other steps in order and handles failures.' } },
          ] },
        ],
        edges: [
          { from: 'db', to: 'ds', animated: true },
          { from: 'ds', to: 'bq', animated: true, label: 'CDC' },
          { from: 'ev', to: 'ps', animated: true },
          { from: 'ps', to: 'df', animated: true },
          { from: 'df', to: 'bq', animated: true },
          { from: 'df', to: 'bt', animated: true },
          { from: 'ps', to: 'bq', dashed: true, label: { zh: 'BQ subscription', en: 'BQ subscription' } },
          { from: 'fi', to: 'gcs' },
          { from: 'gcs', to: 'sp' },
          { from: 'sp', to: 'bq' },
          { from: 'bq', to: 'dfm', label: 'SQL' },
          { from: 'af', to: 'dfm', dashed: true, label: { zh: '觸發', en: 'triggers' } },
          { from: 'af', to: 'sp', dashed: true },
        ],
        caption: {
          zh: '三條路：database → Datastream → BigQuery；event → Pub/Sub → Dataflow → BigQuery／Bigtable；file → Cloud Storage → Spark → BigQuery。Dataform 喺 BigQuery 入面 transformation，Airflow 喺上面指揮。虛線係「跳過中間產品」嘅捷徑或者控制訊號。',
          en: 'Three paths: database → Datastream → BigQuery; events → Pub/Sub → Dataflow → BigQuery or Bigtable; files → Cloud Storage → Spark → BigQuery. Dataform transforms inside BigQuery and Airflow conducts from above. Dashed lines are shortcuts that skip a product, or control signals.',
        },
      },
    },
    {
      t: 'callout', kind: 'key', title: { zh: '最重要嘅趨勢：「喺 BigQuery 入面做」', en: 'The trend that matters most: do it in BigQuery' },
      body: {
        zh: '上面張圖係「完整版」。現實入面，Google 不斷將 pipeline 功能搬入 BigQuery 本身，所以好多客人只用到六個產品入面嘅兩三個。面試時識得講「呢個產品喺你嘅情況係多餘」比背熟六個產品更加有說服力。下面個表列出每一個 BigQuery 原生捷徑同佢取代咗乜。',
        en: 'The diagram above is the full version. In practice Google keeps moving pipeline capability into BigQuery itself, so many customers use only two or three of the six. In an interview, being able to say "that product is surplus in your situation" persuades more than reciting all six. The table below lists each BigQuery-native shortcut and what it displaces.',
      },
    },
    {
      t: 'matrix',
      m: {
        title: { zh: 'BigQuery 原生捷徑：取代咗乜、幾時仍然要用獨立產品', en: 'BigQuery-native shortcuts: what they displace, and when you still need the separate product' },
        cols: [{ zh: '捷徑', en: 'Shortcut' }, { zh: '做乜', en: 'What it does' }, { zh: '令邊個產品變成可選', en: 'Makes optional' }, { zh: '幾時仍然要獨立產品', en: 'When you still need the product' }],
        rows: [
          { head: 'Pub/Sub BigQuery subscription', cells: [
            { zh: 'Message 直接寫入表，唔使 pipeline code [!fact]。$50/TiB。', en: 'Messages written straight to a table with no pipeline code [!fact]. $50 per TiB.' },
            'Dataflow',
            { zh: '落地前要 transformation、dedup、視窗 compute 或者寫多個目的地。', en: 'Transformation, deduplication or windowing before landing, or several sinks.' },
          ] },
          { head: 'Storage Write API', cells: [
            { zh: 'App 用 gRPC 直接 streaming 寫入 BigQuery。$0.025/GiB，每月頭 2 TiB 免費 [!fact]。', en: 'An app streams into BigQuery directly over gRPC. $0.025 per GiB, first 2 TiB a month free [!fact].' },
            'Pub/Sub + Dataflow',
            { zh: '有多個消費者，或者生產者唔應該知道 BigQuery 嘅存在。', en: 'There are several consumers, or producers should not know BigQuery exists.' },
          ] },
          { head: { zh: 'Continuous queries', en: 'Continuous queries' }, cells: [
            { zh: '永遠運行嘅 SQL，輸出去表、Pub/Sub、Bigtable、Spanner。要 Enterprise／Enterprise Plus reservation [!fact]。', en: 'Always-on SQL with sinks to tables, Pub/Sub, Bigtable and Spanner. Needs an Enterprise or Enterprise Plus reservation [!fact].' },
            'Dataflow',
            { zh: '複雜狀態邏輯；join 同 windowing 仲係 Preview [!fact]。', en: 'Complex stateful logic; joins and windowing are still Preview [!fact].' },
          ] },
          { head: 'BigQuery pipelines', cells: [
            { zh: '控制台入面串起 SQL、notebook、data preparation 並 scheduling；底層係 Dataform [!fact]。', en: 'Chains SQL, notebooks and data preparations on a schedule in the console; Dataform underneath [!fact].' },
            { zh: 'Managed Airflow；獨立用 Dataform', en: 'Managed Airflow; standalone Dataform' },
            { zh: '跨系統步驟（Airflow）；要 Git 流程同 CI/CD（Dataform repo）。', en: 'Cross-system steps (Airflow); a Git workflow and CI/CD (a Dataform repository).' },
          ] },
          { head: { zh: 'Lakehouse Iceberg 表', en: 'Lakehouse Iceberg tables' }, cells: [
            { zh: 'BigQuery 同 Spark 經同一個 catalog 讀寫同一份 open format data [!fact]。', en: 'BigQuery and Spark read and write the same open-format data through one catalog [!fact].' },
            { zh: 'Spark → BigQuery 之間嘅 replication job', en: 'Copy jobs between Spark and BigQuery' },
            { zh: '程式化處理、Spark ML 仍然用 Managed Spark。', en: 'Programmatic processing and Spark ML still use Managed Spark.' },
          ] },
          { head: { zh: 'Batch load job', en: 'Batch load jobs' }, cells: [
            { zh: '由 Cloud Storage 載入 Avro／CSV／JSON／ORC／Parquet，用共享 slot 池係免費 [!fact]。', en: 'Loads Avro, CSV, JSON, ORC and Parquet from Cloud Storage, free on the shared slot pool [!fact].' },
            { zh: 'Dataflow／Spark batch', en: 'Dataflow or Spark batch' },
            { zh: 'File 要先解析或清洗先入得倉。每 張 table 每日上限 1,500 個 load job [!fact]。', en: 'Files need parsing or cleaning before they can load. Limit of 1,500 load jobs per table per day [!fact].' },
          ] },
        ],
        caption: { zh: '商業含義：對 Google 嚟講，消費由獨立產品轉移到 BigQuery 嘅 slot 同 storage，總額未必少咗；對 SI 嚟講，項目由「砌基建」轉向「建模、governance 同 AI 用例」[!assume]。', en: 'Commercial reading: for Google, consumption shifts from separate products to BigQuery slots and storage without necessarily shrinking; for an SI, projects shift from building plumbing to modelling, governance and AI use cases [!assume].' },
      },
    },
    {
      t: 'widget', id: 'products/pipeline-builder',
      title: { zh: '互動：砌一條 pipeline', en: 'Interactive: assemble a pipeline' },
      caption: { zh: '揀 data source、新鮮度同團隊背景，睇吓推薦用邊幾個產品、每個嘅理由，同埋邊啲被拒絕。規則係呢一章嘅教學簡化版，唔係 Google 官方選型工具 [!illus]。', en: 'Pick a source, a freshness need and a team profile to see the recommended products, the reason for each and what was rejected. The rules are this chapter’s teaching simplification, not an official Google selection tool [!illus].' },
    },

    { t: 'h', id: 'move', text: { zh: '搬：將 data 送入 platform', en: 'Move: getting data onto the platform' } },
    { t: 'callout', kind: 'bridge', body: { zh: '你寫過 webhook：對方 server 冇回 200，你就重發，所以接收方要用 idempotency key 防止重複入帳。Pub/Sub 嘅 ack 同 at-least-once 係同一個道理，只係變成 platform 功能。Datastream 就好似你 Postgres 嘅 read replica，不過 replication 嘅終點係 BigQuery 而唔係另一部 Postgres。', en: 'You have written webhooks: if the other server does not return 200 you resend, so the receiver uses an idempotency key to avoid double-posting. Pub/Sub acks and at-least-once delivery are the same idea turned into a platform feature. Datastream is like a read replica of your Postgres, except that the replication target is BigQuery instead of another Postgres.' } },
    { t: 'product', p: pubsub },
    { t: 'product', p: datastream },

    { t: 'h', id: 'compute', text: { zh: '計：三個處理 engine，三類團隊', en: 'Compute: three engines for three kinds of team' } },
    { t: 'p', body: { zh: '呢三個產品重疊得最多。最實用嘅分法唔係睇技術，而係睇**邊個寫**：SQL analyst → Dataform；Spark 工程師同現有 Hadoop 資產 → Managed Spark；要寫新 streaming 邏輯嘅 Java／Python 工程師 → Dataflow。', en: 'These three overlap the most. The most practical way to split them is not by technology but by **who writes the code**: SQL analysts → Dataform; Spark engineers and an existing Hadoop estate → Managed Spark; Java or Python engineers writing new streaming logic → Dataflow.' } },
    { t: 'product', p: dataflow },
    { t: 'product', p: dataproc },
    { t: 'product', p: dataform },

    { t: 'h', id: 'conduct', text: { zh: '指揮：orchestration', en: 'Conduct: orchestration' } },
    { t: 'product', p: composer },

    { t: 'h', id: 'compare', text: { zh: '六個產品一覽', en: 'The six at a glance' } },
    {
      t: 'matrix',
      m: {
        title: { zh: '角色、血統、pricing、competitor、幾時唔需要', en: 'Role, lineage, pricing, competitors, when not needed' },
        cols: [{ zh: '產品', en: 'Product' }, { zh: '角色', en: 'Role' }, { zh: 'Engine／open source 血統', en: 'Engine / open-source lineage' }, { zh: 'Batch／streaming', en: 'Batch / stream' }, { zh: 'Pricing 單位', en: 'Pricing unit' }, 'AWS / Azure', { zh: '幾時唔需要', en: 'When NOT needed' }],
        rows: [
          { head: 'Pub/Sub', cells: [
            { zh: 'Event ingestion 同分發', en: 'Event ingestion and fan-out' },
            { zh: 'Google 專有（冇 open source 版本）；Kafka 相容要用 Managed Kafka', en: 'Google proprietary (no open-source version); Kafka compatibility means Managed Kafka' },
            { zh: 'Streaming', en: 'Stream' },
            { zh: '$40/TiB throughput', en: '$40 per TiB throughput' },
            'Kinesis Data Streams, MSK / Event Hubs',
            { zh: '單一生產者直接寫 BigQuery；data source 係 database 或 file', en: 'A single producer writing straight to BigQuery; sources that are databases or files' },
          ] },
          { head: 'Datastream', cells: [
            { zh: 'CDC replication', en: 'CDC replication' },
            { zh: 'Google 專有 serverless（類比：Debezium）', en: 'Google proprietary serverless (analogue: Debezium)' },
            { zh: '持續（分鐘級）', en: 'Continuous (minutes)' },
            { zh: '$2.00/GiB 起，分級遞減', en: 'From $2.00 per GiB, tiered down' },
            'DMS, zero-ETL / Fabric Mirroring',
            { zh: '每日 batch 已經夠；要搬庫（用 DMS）', en: 'Daily batch is enough; you are moving the database (use DMS)' },
          ] },
          { head: 'Dataflow', cells: [
            { zh: '落地前嘅 streaming／batch compute', en: 'Stream and batch computation before landing' },
            'Apache Beam',
            { zh: '兩者（同一套 code）', en: 'Both (one codebase)' },
            { zh: 'vCPU-小時 + GB-小時 + 處理量', en: 'vCPU-hours + GB-hours + data processed' },
            'Managed Service for Apache Flink / Stream Analytics, Fabric RTI',
            { zh: 'BigQuery subscription 或 SQL ELT 已經夠；已有 Spark 資產', en: 'A BigQuery subscription or SQL ELT is enough; an existing Spark estate' },
          ] },
          { head: 'Managed Spark', cells: [
            { zh: '程式化大 data 處理', en: 'Programmatic big-data processing' },
            'Apache Spark / Hadoop',
            { zh: '主要 batch；可以 streaming', en: 'Mostly batch; streaming possible' },
            { zh: 'DCU-小時（serverless）或 VM + $0.010/vCPU-小時', en: 'DCU-hours (serverless) or VMs + $0.010 per vCPU-hour' },
            'EMR, Glue / Fabric Spark, Azure Databricks',
            { zh: '工作可以用 SQL 表達；冇 Spark 技能', en: 'The work is expressible in SQL; no Spark skills' },
          ] },
          { head: 'Dataform', cells: [
            { zh: '倉內 SQL transformation', en: 'In-warehouse SQL transformation' },
            { zh: 'SQLX（Dataform open source 核心；類比 dbt）', en: 'SQLX (open-source Dataform core; analogue: dbt)' },
            { zh: 'Batch', en: 'Batch' },
            { zh: '免費；俾 BigQuery compute', en: 'Free; you pay BigQuery compute' },
            { zh: 'Glue、dbt on Redshift / Dataflow Gen2、dbt', en: 'Glue, dbt on Redshift / Dataflow Gen2, dbt' },
            { zh: '已經用 dbt；只有一兩個 scheduled query', en: 'Already on dbt; only one or two scheduled queries' },
          ] },
          { head: 'Managed Airflow', cells: [
            { zh: '跨系統 orchestration', en: 'Cross-system orchestration' },
            'Apache Airflow',
            { zh: '唔處理 data', en: 'Does not process data' },
            { zh: 'DCU-小時（長開環境）', en: 'DCU-hours (always-on environment)' },
            'MWAA, Step Functions / Fabric Data Factory',
            { zh: '成條鏈都喺 BigQuery；步驟少（用 Workflows）', en: 'The whole chain is inside BigQuery; few steps (use Workflows)' },
          ] },
        ],
        caption: { zh: 'AWS／Azure 對應係功能上最接近嘅產品，唔係一對一 [!conv]。Azure 嗰邊越嚟越多功能收入 Microsoft Fabric 一個 capacity 池入面 pricing。', en: 'AWS and Azure mappings are the closest functional match, not one-to-one [!conv]. On Azure more and more of this is folding into Microsoft Fabric and its single capacity pool.' },
      },
    },
    {
      t: 'callout', kind: 'warn', title: { zh: '改名陷阱', en: 'Rename traps' },
      body: {
        zh: 'JD 同面試官會用舊名。**Dataproc** = Managed Service for Apache Spark（cluster 模式）；**Dataproc Serverless／Serverless Spark** = 同一產品嘅 serverless 模式；**Cloud Composer** = Managed Service for Apache Airflow。改名只係品牌：API、`gcloud` 指令、IAM role 同 bill SKU 仍然係舊字 [!fact]。聽到舊名唔好糾正人，照用，再補一句新名就夠。',
        en: 'The JD and interviewers use the old names. **Dataproc** = Managed Service for Apache Spark (cluster mode); **Dataproc Serverless / Serverless Spark** = the same product in serverless mode; **Cloud Composer** = Managed Service for Apache Airflow. The renames are brand-only: APIs, `gcloud` commands, IAM roles and billing SKUs keep the old words [!fact]. Do not correct someone who uses an old name; use it and add the new one once.',
      },
    },
    {
      t: 'say', audience: { zh: '對 CTO', en: 'To a CTO' },
      en: "I'd start from who writes the code, not from the product list. If your analysts live in SQL, we land the data with Datastream or a load job and do everything else in BigQuery with Dataform. We only add Dataflow when you need logic on the stream before it lands, and Managed Spark when you have Spark code worth keeping.",
      zh: '我會由「邊個寫 code」開始，而唔係由產品清單開始。如果你哋嘅 analyst 用 SQL，就用 Datastream 或者 load job 落數，其餘全部喺 BigQuery 用 Dataform 做。只有要喺落地前對 data 流做 compute 先加 Dataflow；有值得保留嘅 Spark code 先加 Managed Spark。',
    },
    {
      t: 'say', audience: { zh: '對 partner', en: 'To a partner' },
      en: "The plumbing is getting commoditised as more of it moves inside BigQuery. The durable services revenue is in migration factories for Hadoop and legacy ETL, in data modelling, and in running the pipelines afterwards as a managed service.",
      zh: '基建部分越嚟越商品化，因為越嚟越多功能搬咗入 BigQuery。可以持續嘅服務收入喺 Hadoop 同舊 ETL 嘅 migration 工廠、data 建模，同埋之後用 managed service 形式營運 pipeline。',
    },
    {
      t: 'quiz', id: 'quiz:products/pipelines',
      questions: [
        {
          q: { zh: '一間零售商想將 PostgreSQL 訂單庫嘅 data 放入 BigQuery，要求「大約五分鐘內新鮮」，團隊全部係 SQL analyst。最簡單嘅設計係？', en: 'A retailer wants its PostgreSQL order database in BigQuery "fresh within about five minutes". The team is all SQL analysts. What is the simplest design?' },
          options: [
            { zh: 'Debezium → Pub/Sub → Dataflow → BigQuery，Airflow orchestration', en: 'Debezium → Pub/Sub → Dataflow → BigQuery, orchestrated by Airflow' },
            { zh: 'Datastream → BigQuery，之後用 Dataform 做 SQL transformation', en: 'Datastream → BigQuery, then SQL transformations in Dataform' },
            { zh: '每晚 dump 去 Cloud Storage，用 Managed Spark 載入', en: 'A nightly dump to Cloud Storage loaded with Managed Spark' },
            { zh: '將訂單庫搬去 Spanner', en: 'Migrate the order database to Spanner' },
          ],
          answer: 1,
          explain: { zh: 'Datastream 讀 log 做 CDC，serverless、分鐘級；Dataform 令 analyst 用 SQL 做 transformation。選項一每一件都做得到，但要營運四個組件同寫 Beam code，團隊冇呢啲技能。每晚 dump 達唔到五分鐘。', en: 'Datastream does CDC from the log, serverless and at minutes-level latency; Dataform lets analysts transform in SQL. The first option works piece by piece but means operating four components and writing Beam code the team cannot maintain. A nightly dump misses the five-minute target.' },
        },
        {
          q: { zh: '客人有 800 個 PySpark job 同 15 個 Spark 工程師，想由 on-prem Hadoop 上雲。Google 嘅同事建議全部重寫做 Dataflow。你點睇？', en: 'A customer has 800 PySpark jobs and 15 Spark engineers and wants to leave on-prem Hadoop. A Google colleague suggests rewriting everything in Dataflow. Your view?' },
          options: [
            { zh: '同意：Dataflow 係 Google 嘅策略產品', en: 'Agree: Dataflow is Google’s strategic product' },
            { zh: '唔同意：原樣搬去 Managed Service for Apache Spark，SQL 類 job 先考慮轉 BigQuery', en: 'Disagree: move as-is to Managed Service for Apache Spark and consider BigQuery only for the SQL-style jobs' },
            { zh: '唔同意：應該用 Pub/Sub', en: 'Disagree: they should use Pub/Sub' },
            { zh: '同意，但用 Airflow 做 compute', en: 'Agree, but do the computing in Airflow' },
          ],
          answer: 1,
          explain: { zh: '重寫 800 個 job 做 Beam 係純成本同風險，冇業務價值，仲浪費咗 15 個人嘅技能。Managed Spark 嘅存在意義就係呢個場景。之後可以逐步將 Spark SQL 類工作轉去 BigQuery。', en: 'Rewriting 800 jobs into Beam is pure cost and risk with no business value, and it wastes the skills of 15 people. This scenario is exactly why Managed Spark exists. Spark SQL-style work can move to BigQuery gradually afterwards.' },
        },
        {
          q: { zh: '一個 Pub/Sub topic 有兩個 subscription：風控（快）同 data warehouse 載入（慢，處理速度得發佈速度一半）。會發生咩事？', en: 'A Pub/Sub topic has two subscriptions: fraud (fast) and warehouse loading (slow, processing at half the publish rate). What happens?' },
          options: [
            { zh: '發佈者被拖慢到同慢嗰個一樣', en: 'Publishers are throttled down to the slow subscriber' },
            { zh: '風控都會 latency，因為兩個 subscription 共用一條隊', en: 'Fraud is delayed too because both subscriptions share one queue' },
            { zh: '只有 data warehouse 嗰個 subscription 嘅 backlog 不斷增長；超過保留期嘅 message 會丟失', en: 'Only the warehouse subscription’s backlog grows; messages older than the retention window are dropped' },
            { zh: 'Pub/Sub 會自動刪除慢嘅 subscription', en: 'Pub/Sub automatically deletes the slow subscription' },
          ],
          answer: 2,
          explain: { zh: '每個 subscription 有自己一份 message 同自己嘅 backlog，互不影響，呢個就係解耦。慢嘅一方 backlog 會一直升；未 ack message 預設保留 7 日，過期就冇。要加 subscription 者或者改用 BigQuery subscription。', en: 'Each subscription has its own copy of the messages and its own backlog, independent of the others: that is the decoupling. The slow side’s backlog keeps rising; unacknowledged messages are kept 7 days by default and then lost. Add subscribers or switch to a BigQuery subscription.' },
        },
        {
          q: { zh: '客人問：「Dataform 免費，Google 點賺錢？」最準確嘅答案係？', en: 'A customer asks: "Dataform is free, so how does Google make money?" The most accurate answer?' },
          options: [
            { zh: '靠 Dataform 嘅支援 contract', en: 'From Dataform support contracts' },
            { zh: 'Dataform 每次執行都係 BigQuery compute，按 TiB 或 slot-小時計', en: 'Every Dataform run is BigQuery compute, billed per TiB or per slot-hour' },
            { zh: '靠 Git storage 費', en: 'From Git storage fees' },
            { zh: 'Dataform 係虧本產品，Google 冇賺', en: 'Dataform is a loss leader and Google earns nothing' },
          ],
          answer: 1,
          explain: { zh: 'Dataform 只係編譯同指揮，所有 SQL 喺 BigQuery 執行。scheduling transformation 通常係一個 data platform 最大嘅 compute 來源之一 [!conv]。', en: 'Dataform only compiles and conducts; all SQL executes in BigQuery. Scheduled transformation is usually among the largest sources of compute on a data platform [!conv].' },
        },
        {
          q: { zh: '一間細保險公司每日有 12 條 SQL transformation，全部喺 BigQuery 入面。佢哋嘅 SI 建議開 Managed Service for Apache Airflow。最好嘅回應係？', en: 'A small insurer runs 12 daily SQL transformations, all inside BigQuery. Its SI proposes Managed Service for Apache Airflow. The best response?' },
          options: [
            { zh: '同意，Airflow 係業界標準', en: 'Agree, Airflow is the industry standard' },
            { zh: '用 Dataform workflow／BigQuery pipelines；等有跨系統步驟先加 Airflow', en: 'Use Dataform workflows or BigQuery pipelines; add Airflow when cross-system steps appear' },
            { zh: '改用 Dataflow scheduling', en: 'Schedule with Dataflow instead' },
            { zh: '將 transformation 搬去 Spark', en: 'Move the transformations to Spark' },
          ],
          answer: 1,
          explain: { zh: 'Airflow 環境係長開、有固定底價，而且要人維護 Python DAG。成條鏈喺 BigQuery 入面，Dataform 已經提供依賴、測試同 scheduling。', en: 'An Airflow environment is always on with a fixed floor and needs people to maintain Python DAGs. With the whole chain inside BigQuery, Dataform already provides dependencies, tests and scheduling.' },
        },
        {
          q: { zh: '一個手機 app 嘅後端想將 click event 寫入 BigQuery，只有呢一個生產者同一個目的地，唔使任何 transformation。最少組件嘅做法係？', en: 'A mobile app backend wants click events in BigQuery. There is one producer, one destination and no transformation. The design with the fewest parts?' },
          options: [
            { zh: 'Pub/Sub → Dataflow → BigQuery', en: 'Pub/Sub → Dataflow → BigQuery' },
            { zh: '後端用 Storage Write API 直接寫入 BigQuery', en: 'The backend writes directly with the Storage Write API' },
            { zh: 'Datastream', en: 'Datastream' },
            { zh: 'Managed Spark streaming', en: 'Managed Spark streaming' },
          ],
          answer: 1,
          explain: { zh: '冇多個消費者、冇 transformation，就唔需要 message 匯流排同處理 engine。Storage Write API 係 $0.025/GiB，每月頭 2 TiB 免費 [!fact]。將來加第二個消費者先引入 Pub/Sub。Datastream 係讀 database log 用，唔啱 event。', en: 'With no second consumer and no transformation you need neither a message bus nor a processing engine. The Storage Write API costs $0.025 per GiB with the first 2 TiB a month free [!fact]. Introduce Pub/Sub when a second consumer arrives. Datastream reads database logs and is the wrong tool for events.' },
        },
        {
          q: { zh: '以下邊個最能夠解釋點解 Hadoop migration 對 SI 有吸引力？', en: 'Which best explains why Hadoop migrations attract SIs?' },
          options: [
            { zh: 'Managed Spark 嘅轉售 margin 特別高', en: 'Resale margin on Managed Spark is unusually high' },
            { zh: '工作量大而可以工廠化（按 job pricing），之後仲有 platform 營運同現代化嘅後續收入', en: 'The work is large and can be industrialised (priced per job), with platform operations and modernisation revenue to follow' },
            { zh: 'Google 會全數 funding 項目費用', en: 'Google funds the entire project' },
            { zh: 'Migration 唔使對數', en: 'Migrations need no reconciliation' },
          ],
          answer: 1,
          explain: { zh: 'SI 嘅錢主要嚟自服務而唔係轉售。Hadoop migration 有幾百至幾千個 job，可以用工具同離岸團隊做成工廠，margin 靠 partner IP。Hyperscaler 有資金 funding 評估同 migration，但比例唔公開，亦唔會係全數 [!conv]。對數其實係最大風險。', en: 'SI money comes mostly from services, not resale. A Hadoop migration has hundreds or thousands of jobs that can be run as a factory with tooling and offshore teams, with margin driven by partner IP. Hyperscalers fund assessments and migrations, but percentages are not public and it is never the whole bill [!conv]. Reconciliation is in fact the biggest risk.' },
        },
      ],
    },
    {
      t: 'sources',
      items: [SRC.bqLoad, SRC.bqPrice, SRC.bqPipe, SRC.bqCq, SRC.psOver, SRC.psPrice, SRC.dfOver, SRC.dfPrice, SRC.spPrice, SRC.spNotes, SRC.dsOver, SRC.dsPrice, SRC.dfmOver, SRC.dfmPrice, SRC.afNotes, SRC.afPrice, SRC.bqMig, SRC.psf],
    },
  ],
};
