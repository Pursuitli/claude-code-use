import type { Chapter, Source } from '../../types';

const D = '2026-12-12';
const S = (label: string, url: string): Source => ({ label, url, date: D });

const SRC = [
  S('Spanner pricing', 'https://cloud.google.com/spanner/pricing'),
  S('Spanner SLA', 'https://cloud.google.com/spanner/sla'),
  S('Spanner editions overview', 'https://docs.cloud.google.com/spanner/docs/editions-overview'),
  S('Datastream overview', 'https://docs.cloud.google.com/datastream/docs/overview'),
  S('Pub/Sub overview', 'https://docs.cloud.google.com/pubsub/docs/overview'),
  S('Pub/Sub exactly-once delivery', 'https://docs.cloud.google.com/pubsub/docs/exactly-once-delivery'),
  S('Pub/Sub pricing', 'https://cloud.google.com/pubsub/pricing'),
  S('Dataflow pricing', 'https://cloud.google.com/dataflow/pricing'),
  S('BigQuery pricing (Storage Write API, on-demand, editions)', 'https://cloud.google.com/bigquery/pricing'),
  S('BigQuery cost best practices (maximum bytes billed)', 'https://docs.cloud.google.com/bigquery/docs/best-practices-costs'),
  S('Dataform overview', 'https://docs.cloud.google.com/dataform/docs/overview'),
  S('Bigtable performance', 'https://docs.cloud.google.com/bigtable/docs/performance'),
  S('Bigtable pricing', 'https://cloud.google.com/bigtable/pricing'),
  S('How Ravelin scales fraud detection with Bigtable', 'https://cloud.google.com/blog/products/databases/how-ravelin-scales-fraud-detection-with-bigtable'),
  S('Looker pricing', 'https://cloud.google.com/looker/pricing'),
  S('Gemini Enterprise Agent Platform pricing', 'https://cloud.google.com/gemini-enterprise-agent-platform/generative-ai/pricing'),
  S('Agent identity overview', 'https://docs.cloud.google.com/gemini-enterprise-agent-platform/govern/agent-identity-overview'),
  S('Knowledge Catalog introduction', 'https://docs.cloud.google.com/knowledge-catalog/docs/introduction'),
  S('Partner funding: Partner Services Funds and Deal Acceleration Funds', 'https://cloud.google.com/blog/topics/partners/partner-consumption-packs-accelerate-journey-to-the-cloud'),
];

export const chapter: Chapter = {
  id: 'architecture/payment-case',
  title: { zh: '完整案例：一筆 payment transaction 嘅旅程', en: 'Full case: the journey of one payment' },
  summary: {
    zh: '跟住一筆 HKD 18,400 嘅付款，由 checkout API 行到 AI agent 調查同人手批准，一共十步。每一步睇：條記錄變成點、有幾多時間、用邊個產品、可以點樣出事、邊個負責。之後計返：Google 喺邊度收錢，SI 喺邊度賺。',
    en: 'Follow one HKD 18,400 payment from the checkout API to an AI agent investigation and a human approval, in ten steps. At each step see how the record changes, how much time there is, which product is used, what can go wrong and who is accountable. Then work out where Google is paid and where the SI earns.',
  },
  minutes: 30,
  outcomes: [
    { zh: '用一筆 transaction 講得出 operational database、analytics platform、詐騙偵測、管理層 report 同 AI 調查點樣接埋', en: 'Use one transaction to explain how the operational database, analytical platform, fraud detection, executive reporting and AI investigation connect' },
    { zh: '分得清同步路徑同 asynchronous 路徑，講得出每一段嘅 latency 預算', en: 'Separate the synchronous path from the asynchronous one and state the latency budget of each segment' },
    { zh: '講得出四種常見故障同對應嘅設計', en: 'Describe four common failure modes and the design that handles each' },
    { zh: '用英文向 CRO 同 CTO 各講一次呢個 architecture', en: 'Explain the architecture in English once to a CRO and once to a CTO' },
  ],
  blocks: [
    {
      t: 'p',
      body: {
        zh: '上一章由上面望落去睇六個行業。呢章反過嚟：只跟**一筆 transaction**。背景係上一章嘅虛構公司 Meridian Pay [!illus]。星期五夜晚，一個顧客喺網上向一間電器舖（Lucky Star Electronics）買嘢，用 Visa 卡畀 HKD 18,400。呢間舖平時每單平均 HKD 620。\n\n你寫過 checkout，所以頭兩步（API、database 提交）你熟。之後八步發生喺顧客已經見到「付款成功」之後，而 data platform 嘅錢同風險大部分都喺嗰度。',
        en: 'The previous chapter looked down on six industries from above. This one does the opposite and follows **one transaction**. The setting is Meridian Pay, the fictional company from the previous chapter [!illus]. On a Friday night a shopper buys from an online electronics merchant (Lucky Star Electronics) and pays HKD 18,400 by Visa. This merchant\'s average ticket is HKD 620.\n\nYou have written a checkout, so the first two steps (the API and the database commit) are familiar. The other eight happen after the shopper has already seen "payment successful", and that is where most of the data platform\'s money and risk sit.',
      },
    },
    {
      t: 'widget',
      id: 'architecture/payment-journey',
      title: { zh: '一筆付款嘅十步旅程', en: 'The ten-step journey of one payment' },
      caption: {
        zh: '公司、merchant、金額、latency 數字同詐騙分數都係示意 [!illus]。latency 預算係設計目標，唔係 Google 嘅 SLA。產品行為同 unit price 來自 Google Cloud 公開頁面（2026-12-12 查閱）[!fact]。時間軸係對數刻度：頭 300 毫秒同之後 16 分鐘先可以放喺同一條線。',
        en: 'The company, merchant, amounts, latency figures and fraud score are illustrative [!illus]. Latency budgets are design targets, not Google SLAs. Product behaviour and unit prices come from public Google Cloud pages (checked 2026-12-12) [!fact]. The timeline is logarithmic so that the first 300 milliseconds and the following 16 minutes fit on one line.',
      },
    },
    {
      t: 'callout',
      kind: 'key',
      title: { zh: '成個案例最重要嘅一條線', en: 'The single most important line in this case' },
      body: {
        zh: '第 2 步同第 3 步之間有一條分界：之前係**同步**（顧客等緊，預算 300 毫秒），之後全部係**asynchronous**（顧客已經走咗）。放喺分界線前面嘅嘢要快、要少；放喺後面嘅嘢可以慢慢做，但要保證唔漏、唔重複。大部分 architecture 爭論其實係爭「呢樣嘢放線前定線後」。',
        en: 'There is a boundary between step 2 and step 3. Before it everything is **synchronous** (the shopper is waiting, with a 300 ms budget); after it everything is **asynchronous** (the shopper has gone). Whatever sits before the line must be fast and minimal; whatever sits after can take its time but must not lose or duplicate anything. Most architecture arguments are really about which side of that line something belongs on.',
      },
    },

    { t: 'h', text: { zh: '第一段：operational database （第 1–2 步）', en: 'Phase 1: the operational database (steps 1–2)' } },
    {
      t: 'p',
      body: {
        zh: 'Checkout API 收到 request，帶住一個 [[idempotency-key]]。database 喺**一個 transaction**入面做兩件事：寫一行 payment，同時寫對應嘅 ledger 分錄。兩樣一齊成功或者一齊失敗，呢個就係 ACID 喺支付入面嘅意思。Spanner 喺呢度係 [[system-of-record]]：之後所有 replica 同 report 有爭議，都以佢為準。',
        en: 'The checkout API receives the request with an [[idempotency-key]]. The database does two things in **one transaction**: it writes the payment row and the matching ledger entries. Both succeed or both fail, which is what ACID means in payments. Spanner is the [[system-of-record]] here: whenever a later copy or report is disputed, Spanner wins.',
      },
    },
    {
      t: 'levels',
      l100: {
        zh: '錢嘅記錄只可以有一個地方講咗算。呢個地方要夠快（顧客等緊），亦要保證唔會只做一半。',
        en: 'A record of money can have only one place that is authoritative. It has to be fast, because the shopper is waiting, and it must never do half a job.',
      },
      l200: {
        zh: 'Idempotency key 有唯一限制：客戶端 timeout retry，database 會認得係同一筆，回返上次結果，唔會扣兩次。Spanner 用 synchronous replication，提交咗就係至少兩個 zone 有齊，所以單一 zone 壞咗 RPO 係零。Multi-region 設定 SLA 係 99.999% [!fact]，代價係 compute 約三倍同提交 latency 高啲。',
        en: 'The idempotency key carries a unique constraint: when a client times out and retries, the database recognises the same payment and returns the earlier result instead of charging twice. Spanner replicates synchronously, so a committed write exists in at least two zones and the RPO for a zone failure is zero. A multi-region configuration carries a 99.999% SLA [!fact], at the cost of roughly three times the compute and a slower commit.',
      },
      l300: {
        zh: '真正嘅設計決定係「authorization 之前要唔要做風險評分」。要，就要將 feature query 同 model 推論塞入 300 毫秒同步預算（Bigtable 單位數毫秒讀取 + model 幾十毫秒），而且 model 服務壞咗要有 fallback 規則（例如跌返去靜態限額），否則風控故障會變成支付故障。唔要，就係呢個案例嘅做法：authorization 後監察，損失上限靠可逆動作（暫緩結算）控制。兩種都合理，分別在於拒付損失同誤擋損失邊樣貴。另一個常見錯誤係喺同一個 transaction 入面直接發 Pub/Sub message：database 提交同 message 發佈唔係原子操作，所以先要用 change stream（或者 outbox 表）由已提交嘅 data 派生 event。',
        en: 'The real design decision is whether to score risk before authorisation. If yes, the feature lookup and model inference must fit inside the 300 ms synchronous budget (single-digit-millisecond Bigtable reads plus tens of milliseconds for the model), and there must be a fallback rule when model serving is down (dropping to static limits, say), otherwise a fraud outage becomes a payments outage. If no, you get this case: post-authorisation monitoring, with loss capped by a reversible action (holding settlement). Both are defensible; the choice turns on whether chargeback losses or false declines cost more. Another common mistake is publishing to Pub/Sub inside the same transaction: a database commit and a message publish are not atomic together, which is why events are derived from committed data by a change stream (or an outbox table).',
      },
    },

    { t: 'h', text: { zh: '第二段：去analytics platform （第 3–6 步）', en: 'Phase 2: into the analytical platform (steps 3–6)' } },
    {
      t: 'p',
      body: {
        zh: '提交之後，[[change-stream]] 將「呢行改咗」變成 event （[[cdc]]）。Dataflow 攞到 event，加上 merchant 資料、折算 USD（18,400 ÷ 7.80 = 2,358.97）同滾動 feature，然後一邊寫入 BigQuery 嘅 [[raw-layer]]，一邊更新 Bigtable 嘅 feature。Dataform 每 15 分鐘將原始記錄整理成 [[fact-table]] `mart.fct_payments`。\n\n留意條記錄嘅形狀點變：JSON request → 兩行 relational 記錄 → 一個變更 event → 一個闊咗嘅 event → 原始表一行 → fact table 一行。每變一次，就有一個團隊對新形狀負責。',
        en: 'After the commit, a [[change-stream]] turns "this row changed" into an event ([[cdc]]). Dataflow picks the event up, adds merchant context, a USD conversion (18,400 ÷ 7.80 = 2,358.97) and rolling features, then writes to the BigQuery [[raw-layer]] and updates features in Bigtable. Every 15 minutes Dataform shapes raw records into the [[fact-table]] `mart.fct_payments`.\n\nWatch how the record changes shape: a JSON request → two relational rows → a change event → a wider event → one raw row → one fact row. Each change of shape makes one team accountable for the new shape.',
      },
    },
    {
      t: 'levels',
      l100: {
        zh: 'Operational database 係做生意用嘅，唔係做 report 用嘅。所以要將每一筆抄一份去另一個專門做分析嘅地方，抄嘅過程要自動、要快、要唔漏。',
        en: 'The operational database is for running the business, not for reporting. So every payment is copied to a separate place built for analysis, and the copying must be automatic, fast and complete.',
      },
      l200: {
        zh: '原始層只加唔改，保留原樣，咁先可以重跑。fact table 先至有業務定義（邊啲算成功、用邊個匯率、邊個時區做「一日」）。dedup 喺兩度做：streaming 入面用 event id，fact table 用 `MERGE` 或者按 `payment_id` 攞最新一行。「15 分鐘」係成本選擇：密啲就多用 slot。',
        en: 'The raw layer is append-only and unmodified, which is what makes replay possible. Business definitions (what counts as successful, which exchange rate, which time zone defines a day) appear only in the fact table. Deduplication happens twice: by event id in the stream, and by `MERGE` or latest-row-per-`payment_id` in the fact table. "Fifteen minutes" is a cost choice: a shorter interval uses more slots.',
      },
      l300: {
        zh: '三個要講得出嘅 trade-off。(1) Datastream 定 Dataflow 讀 change stream：只係要 replication 落 BigQuery，用 Datastream（按 GiB 收費，唔使寫 code）；要喺途中增強同更新 feature，就要 Dataflow（長開嘅 worker）。呢個案例兩樣都有理由用，但好多客戶其實淨係需要前者。(2) Event time 定 processing time：滾動 feature （一小時內 merchant transaction 額 212,300 + 18,400 = 230,700）要用 event time 同 [[watermark]]，否則 pipeline 塞車嗰陣 feature 會錯。(3) fact table 嘅 partition 用 transaction 時間，[[late-data]] 會寫入舊 partition，所以 incremental model 要重新處理最近幾日，唔可以只處理「今日」。',
        en: 'Three trade-offs worth being able to state. (1) Datastream or Dataflow on the change stream: for plain replication into BigQuery use Datastream (billed per GiB, no code); to enrich in flight and update features you need Dataflow (always-on workers). This case has a reason for both, but many customers need only the first. (2) Event time or processing time: rolling features (merchant volume in the last hour, 212,300 + 18,400 = 230,700) must use event time and a [[watermark]], or they will be wrong whenever the pipeline backs up. (3) The fact table is partitioned by transaction time, so [[late-data]] lands in old partitions and the incremental model must reprocess the last few days, not just today.',
      },
    },

    { t: 'h', text: { zh: '第三段：詐騙偵測（第 7–8 步）', en: 'Phase 3: fraud detection (steps 7–8)' } },
    {
      t: 'p',
      body: {
        zh: '呢筆 transaction 係 merchant 平均 unit price 嘅 29.7 倍（18,400 ÷ 620），仲要係深夜、無卡 transaction。評分服務由 Bigtable 讀 merchant 同卡嘅 feature （[[feature-store]] 嘅角色），交畀 model，攞返一個分數。分數過咗門檻，系統自動做一件**可逆**嘅事（暫緩呢間 merchant 嘅結算），再開一個個案等人處理。封 merchant 呢類唔可逆嘅動作唔會自動做。',
        en: 'This payment is 29.7 times the merchant\'s average ticket (18,400 ÷ 620), late at night and card-not-present. The scoring service reads merchant and card features from Bigtable (acting as the [[feature-store]]), passes them to the model and gets a score back. Above the threshold the system automatically does one **reversible** thing (it holds the merchant\'s settlement) and opens a case for a person. An irreversible action such as blocking the merchant is never automatic.',
      },
    },
    {
      t: 'levels',
      l100: {
        zh: '電腦好快咁判斷「呢筆似唔似有問題」。似，就先做一個可以還原嘅保護動作，然後叫人睇。',
        en: 'A computer quickly judges whether a payment looks wrong. If it does, it takes a protective action that can be undone and then asks a person to look.',
      },
      l200: {
        zh: 'Model 用歷史 data （BigQuery） training，用 real-time feature （Bigtable）評分。兩邊嘅 feature 定義一定要一樣，否則會出現 [[training-serving-skew]]：model 喺測試好準，go-live 就唔準。門檻係業務決定：調低會捉多啲詐騙，亦會誤擋多啲好 merchant。',
        en: 'The model is trained on history (BigQuery) and scores on live features (Bigtable). The feature definitions on both sides must match, or you get [[training-serving-skew]]: a model that tests well and performs badly in production. The threshold is a business decision: lowering it catches more fraud and also holds more good merchants.',
      },
      l300: {
        zh: '門檻應該由成本計出嚟，唔係揀一個靚數。每 1,000 個警報入面，如果 precision 係 5%，即係 50 個真、950 個假；每個假警報嘅成本（分析員時間 + merchant 流失風險）同每個漏網個案嘅損失，決定門檻擺邊。另外要設計 feedback loop：分析員嘅結論要寫返做 label，否則 model 永遠用舊世界 training。仲有一個 capacity 問題：警報量受人手限制，一隊人一日處理到幾多個案，就係系統實際嘅上限，呢個亦係之後引入 agent 嘅理由。',
        en: 'A threshold should come out of a cost calculation, not be picked because the number looks tidy. If precision is 5%, every 1,000 alerts contain 50 true cases and 950 false ones; the cost of a false alert (analyst time plus the risk of losing a merchant) against the loss from a missed case decides where the threshold sits. Design the feedback loop too: analyst conclusions must be written back as labels, or the model trains on an old world for ever. There is also a capacity limit: alert volume is bounded by people, and the number of cases a team can close in a day is the real ceiling of the system. That is the argument for the agent that follows.',
      },
    },

    { t: 'h', text: { zh: '第四段：管理層 report （第 9 步）', en: 'Phase 4: executive reporting (step 9)' } },
    {
      t: 'p',
      body: {
        zh: 'Looker 嘅 LookML（[[semantic-layer]]）定義咗「成交額」同「詐騙率」各一次。COO 開 dashboard，Looker 將佢變成一條 SQL 去查 fact table。呢筆 transaction 最遲 16 分鐘後反映喺數字入面（15 分鐘 model + 約 1 分鐘 cache）。Dashboard 上面寫明「data 截至幾點」，係一個好平但好重要嘅設計。',
        en: 'Looker\'s LookML (the [[semantic-layer]]) defines "payment volume" and "fraud rate" once each. When the COO opens the dashboard, Looker turns it into SQL over the fact table. This payment shows up within 16 minutes at most (a 15-minute model plus about a minute of cache). Printing "data as of" on the dashboard is a cheap and important piece of design.',
      },
    },
    {
      t: 'levels',
      l100: {
        zh: '老闆睇嘅數字係由整理好嘅表計出嚟，唔係直接由支付系統攞。所以會遲少少，但所有人睇到嘅都係同一個數。',
        en: 'The numbers executives read are computed from a prepared table, not taken straight from the payment system. They are slightly late, but everyone sees the same number.',
      },
      l200: {
        zh: '每次有人開 dashboard 都係 BigQuery query，所以 BI user 多同 refresh 密，會直接變成 compute 消費。Looker platform 同 user authorization 另外收費（要搵 sales 報價）[!fact]。',
        en: 'Every dashboard view is a BigQuery query, so more BI users and more frequent refreshes turn directly into compute consumption. The Looker platform and user licences are charged separately (quote from sales) [!fact].',
      },
      l300: {
        zh: 'CRO 同 CFO 最常見嘅投訴係「兩個 dashboard 個數唔同」。原因通常唔係 data 錯，而係定義唔同（成交額包唔包退款、用 transaction 時間定結算時間、邊個時區）同新鮮度唔同（一個每 15 分鐘、一個每晚）。semantic layer 解決前者；後者要靠 [[freshness-sla]] 寫明。同一個 semantic layer 之後亦係 data agent 嘅依據，所以呢度嘅投資會用兩次。',
        en: 'The complaint CROs and CFOs raise most is "two dashboards show different numbers". The cause is rarely wrong data. It is different definitions (does volume include refunds, transaction time or settlement time, which time zone) and different freshness (one every 15 minutes, one nightly). The semantic layer fixes the first; the second needs a stated [[freshness-sla]]. The same semantic layer later grounds the data agent, so the investment pays twice.',
      },
    },

    { t: 'h', text: { zh: '第五段：AI agent 調查（第 10 步）', en: 'Phase 5: AI-driven investigation (step 10)' } },
    {
      t: 'p',
      body: {
        zh: '警報觸發調查 agent。佢經 Knowledge Catalog 搵到有認證嘅表同 metric 定義，用 BigQuery 工具查呢間 merchant 30 日嘅趨勢、新卡比例同同類 merchant 比較，再寫一份有證據嘅摘要，建議「封」定「放」。之後係 [[human-in-the-loop]]：風控分析員撳批准或者拒絕。Agent 用自己嘅 identity 行，只有讀取 marts 嘅 permission，冇寫入 Spanner 嘅 permission （[[least-privilege]]）。喺 widget 最後一步，你可以自己撳批准或者拒絕睇結果。',
        en: 'The alert triggers an investigation agent. Through Knowledge Catalog it finds the certified tables and metric definitions, uses a BigQuery tool to query this merchant\'s 30-day trend, its share of new cards and a comparison with peer merchants, and writes an evidence-backed summary recommending "block" or "release". Then comes the [[human-in-the-loop]]: a risk analyst approves or rejects. The agent runs under its own identity with read access to the marts and no write access to Spanner ([[least-privilege]]). At the last step of the widget you can approve or reject yourself and see what follows.',
      },
    },
    {
      t: 'levels',
      l100: {
        zh: 'AI 幫手做「搵資料、寫報告」呢啲花時間嘅工夫；「封唔封」呢個決定仍然由人做。',
        en: 'The AI does the time-consuming part, finding the data and writing the report. The decision to block or not is still made by a person.',
      },
      l200: {
        zh: 'Agent 嘅成本有兩部分：model token 同佢行嘅 SQL。後者計入 BigQuery compute。每條 query 設 maximum bytes billed，再限制每個個案最多行幾多步，防止佢兜圈。',
        en: 'An agent\'s cost has two parts: model tokens and the SQL it runs. The SQL is billed as BigQuery compute. Set a maximum bytes billed on every query and cap the number of steps per case so the agent cannot loop.',
      },
      l300: {
        zh: '三樣嘢決定呢個 agent 上唔上到生產。(1) identity 同 permission：agent 要有自己嘅 identity，permission 獨立審批，所有工具調用有 audit log；唔好借用一個 permission 好大嘅 service account。(2) 評估：用過去已經有結論嘅個案做測試集，量度建議同人嘅結論有幾一致，改 prompt 或者換 model 都要重跑。(3) 責任：regulator 問「點解封呢間 merchant」，答案要係一個有名有姓嘅人根據邊啲證據批准，而唔係「model 話嘅」。所以人手批准唔係過渡安排，而係設計嘅一部分。價值計法都要老實：如果每個個案由 25 分鐘減到 8 分鐘，慳嘅係分析員時間，係咪真係變成成本下降，要睇團隊有冇因此處理多咗個案或者少請人 [!assume]。',
        en: 'Three things decide whether this agent reaches production. (1) Identity and permissions: the agent has its own identity, its permissions are approved separately and every tool call is in the audit log; never lend it a broadly privileged service account. (2) Evaluation: use past cases with known outcomes as a test set, measure how often the recommendation matches the human conclusion, and rerun on every prompt or model change. (3) Accountability: when a regulator asks why a merchant was blocked, the answer must be a named person approving on stated evidence, not "the model said so". Human approval is therefore part of the design, not a temporary arrangement. Be honest about value as well: if a case drops from 25 minutes to 8, the saving is analyst time, and whether it becomes lower cost depends on whether the team then closes more cases or hires fewer people [!assume].',
      },
    },

    { t: 'h', text: { zh: '邊個畀錢 Google、SI 喺邊度賺', en: 'Who pays Google for what, and where the SI earned' } },
    {
      t: 'matrix',
      m: {
        title: { zh: '逐段計數', en: 'The money, phase by phase' },
        cols: [
          { zh: '階段', en: 'Phase' },
          { zh: 'Google 收費嘅 meter', en: 'Meter Google bills' },
          { zh: '長開定隨 usage', en: 'Always-on or usage-driven' },
          { zh: '客戶邊個 budget', en: 'Whose budget at the customer' },
          { zh: 'SI 嘅工作', en: 'SI work' },
        ],
        rows: [
          {
            head: { zh: 'Operational database （1–2）', en: 'Operational database (1–2)' },
            cells: [
              { zh: 'Spanner compute（節點／processing unit 鐘數）+ storage + replication；Cloud Run request 同 CPU 時間', en: 'Spanner compute (node or processing-unit hours), storage and replication; Cloud Run requests and CPU time' },
              { zh: '長開。Multi-region 約係單區 compute 三倍 [!fact]', en: 'Always on. Multi-region is roughly three times regional compute [!fact]' },
              { zh: '產品工程（CTO）', en: 'Product engineering (CTO)' },
              { zh: 'Ledger migration 同 schema 設計；風險最高、通常固 pricing [!conv]', en: 'Ledger migration and schema design; the highest-risk work, usually fixed price [!conv]' },
            ],
          },
          {
            head: { zh: '去analytics platform （3–6）', en: 'Into the analytical platform (3–6)' },
            cells: [
              { zh: 'Datastream 每 GiB；Pub/Sub 每 TiB traffic；Dataflow worker；BigQuery Storage Write API 每 GiB（US$0.025，首 2 TiB 免費）；Dataform 行 SQL 計 BigQuery compute', en: 'Datastream per GiB; Pub/Sub per TiB of throughput; Dataflow workers; BigQuery Storage Write API per GiB (US$0.025, first 2 TiB free); Dataform SQL billed as BigQuery compute' },
              { zh: 'Streaming Dataflow 長開；其餘隨 data 量', en: 'Streaming Dataflow is always on; the rest follows data volume' },
              { zh: 'Data platform （CDO／CTO）', en: 'Data platform (CDO or CTO)' },
              { zh: 'Pipeline 建置同 data model：工時最多嘅一段 [!conv]', en: 'Pipeline build and data modelling: the largest block of hours [!conv]' },
            ],
          },
          {
            head: { zh: '詐騙偵測（7–8）', en: 'Fraud detection (7–8)' },
            cells: [
              { zh: 'Bigtable 節點鐘數 + storage；model endpoint 嘅節點鐘數；training 用嘅 BigQuery compute', en: 'Bigtable node-hours and storage; model endpoint node-hours; BigQuery compute for training' },
              { zh: '長開（節點同 endpoint 無 transaction 都計）', en: 'Always on (nodes and endpoints bill with or without traffic)' },
              { zh: '風控（CRO），platform 由 CTO 營運', en: 'Risk (CRO), on a platform run by the CTO' },
              { zh: 'Feature 工程同 model；有時係行業 accelerator [!conv]', en: 'Feature engineering and models; sometimes an industry accelerator [!conv]' },
            ],
          },
          {
            head: { zh: '管理層 report （9）', en: 'Executive reporting (9)' },
            cells: [
              { zh: 'Looker platform 同 user authorization （報價）；每次 refresh 嘅 BigQuery query', en: 'Looker platform and user licences (quoted); a BigQuery query per refresh' },
              { zh: 'Authorization 係固定；query 隨 user 數同 refresh 次數', en: 'Licences are fixed; queries follow user count and refresh rate' },
              { zh: '財務同營運（CFO／COO）', en: 'Finance and operations (CFO or COO)' },
              { zh: 'LookML 語義 model 同 dashboard；細但睇得見 [!conv]', en: 'The LookML semantic model and dashboards; small but visible [!conv]' },
            ],
          },
          {
            head: { zh: 'AI 調查（10）', en: 'AI investigation (10)' },
            cells: [
              { zh: 'Gemini model token；Agent Runtime 運行時間；agent 行 SQL 嘅 BigQuery compute', en: 'Gemini model tokens; Agent Runtime compute; BigQuery compute for the agent\'s SQL' },
              { zh: '隨個案數量', en: 'Follows case volume' },
              { zh: '風控營運（CRO）', en: 'Risk operations (CRO)' },
              { zh: 'Agent 建置、評估同護欄；之後係管理服務 [!conv]', en: 'Agent build, evaluation and guard rails; then a managed service [!conv]' },
            ],
          },
        ],
        caption: {
          zh: 'Meter 同 unit price 係公開資料 [!fact]；budget 歸屬同 SI 工作分佈係行業慣例，每間公司唔同 [!conv]。',
          en: 'Meters and unit prices are public [!fact]; budget ownership and the split of SI work follow industry convention and vary by company [!conv].',
        },
      },
    },
    {
      t: 'callout',
      kind: 'conv',
      title: { zh: '由呢 張 table 讀出嚟嘅三件事', en: 'Three things this table tells you' },
      body: {
        zh: '- **Google 嘅收入大部分喺顧客走咗之後先發生。** 同步路徑得 Spanner 同 Cloud Run；其餘八步全部係 data 同 AI platform。\n- **AI 嗰一步 token 收入唔大，但佢令下面每一層多咗 usage**：更多 query、更新鮮嘅 data、更多 feature。所以評估 AI 用例嘅消費，要連埋佢帶動嘅 data platform 消費一齊計 [!assume]。\n- **SI 最大嘅工時喺中間（pipeline 同 data model），最高風險喺最左（ledger migration），最容易展示喺最右（dashboard 同 agent）。** 一個好嘅 partner 計劃會用右邊嘅可見成果去支持中間嘅基礎工作。',
        en: '- **Most of Google\'s revenue occurs after the shopper has left.** The synchronous path is only Spanner and Cloud Run; the other eight steps are all data and AI platform.\n- **The AI step earns little in tokens but raises usage in every layer beneath it**: more queries, fresher data, more features. So when sizing an AI use case, count the data platform consumption it pulls through as well [!assume].\n- **The SI\'s largest block of hours is in the middle (pipelines and data modelling), the highest risk is at the far left (ledger migration) and the easiest thing to show is at the far right (dashboards and the agent).** A good partner plan uses the visible results on the right to sustain the foundation work in the middle.',
      },
    },

    { t: 'h', text: { zh: '四種故障', en: 'Four failure modes' } },
    {
      t: 'cards',
      cols: 2,
      items: [
        {
          title: { zh: '重複 event', en: 'Duplicate events' },
          tag: { zh: '第 3–5 步', en: 'Steps 3–5' },
          kind: 'ingest',
          body: {
            zh: '**現象：** 成交額 dashboard 高過 ledger。**原因：** Pub/Sub 預設係 at-least-once；worker 重啟或者 ack 遲咗，同一個 event 會再送一次。**設計：** 每個 event 帶住唯一 id（由 `payment_id` 加提交時間派生）；streaming 入面 dedup；fact table 用 `MERGE` 做到 [[idempotency]]。**檢查：** 每日用 ledger 總數對 fact table 總數（[[reconciliation]]），唔啱就響警報。',
            en: '**Symptom:** dashboard volume is higher than the ledger. **Cause:** Pub/Sub is at-least-once by default; a worker restart or a late ack delivers the same event again. **Design:** every event carries a unique id (derived from `payment_id` and commit time); deduplicate in the stream; use `MERGE` in the fact table for [[idempotency]]. **Check:** reconcile ledger totals against fact-table totals daily ([[reconciliation]]) and alert on any difference.',
          },
        },
        {
          title: { zh: '遲到 data', en: 'Late data' },
          tag: { zh: '第 4–6 步', en: 'Steps 4–6' },
          kind: 'transform',
          body: {
            zh: '**現象：** 尋日嘅成交額今日變咗。**原因：** Pipeline 塞車或者 upstream 重送，event 喺 window 關閉之後先到。**設計：** 用 event time 同 [[watermark]]，定明容許遲幾耐；incremental model 重新處理最近幾日；太遲嘅去 [[dead-letter-queue]] 再人手處理。**溝通：** 同財務講清楚數字幾時先算「定咗」，例如 T+2。',
            en: '**Symptom:** yesterday\'s volume changed today. **Cause:** the pipeline backed up or upstream resent, and events arrived after the window closed. **Design:** use event time and a [[watermark]] with a stated allowed lateness; have the incremental model reprocess the last few days; route anything later to a [[dead-letter-queue]] for manual handling. **Communication:** agree with finance when a number is final, for example T+2.',
          },
        },
        {
          title: { zh: 'Schema 改咗，dashboard 壞咗', en: 'A schema change breaks the dashboard' },
          tag: { zh: '第 2 → 9 步', en: 'Steps 2 → 9' },
          kind: 'analytics',
          body: {
            zh: '**現象：** 星期一朝早 COO 嘅 dashboard 空白，或者更差：有數但係錯。**原因：** App team 將 `amount_minor` 改名或者改單位，downstream 冇人知。**設計：** 上 downstream 之間有 [[data-contract]]（column、類型、單位、通知期）；Dataform assertion 喺錯數去到 dashboard 之前攔住；Knowledge Catalog 嘅 lineage 話你知改一個 column 會影響邊啲表同 report。**責任：** 呢個係跨團隊問題，技術工具只係幫手。',
            en: '**Symptom:** on Monday morning the COO\'s dashboard is blank, or worse, shows numbers that are wrong. **Cause:** the app team renamed `amount_minor` or changed its unit and nobody downstream knew. **Design:** a [[data-contract]] between upstream and downstream (fields, types, units, notice period); Dataform assertions that stop bad data before it reaches the dashboard; lineage in Knowledge Catalog showing which tables and reports a column change touches. **Ownership:** this is a cross-team problem and the tooling only assists.',
          },
        },
        {
          title: { zh: 'Agent permission 過大', en: 'An over-permissioned agent' },
          tag: { zh: '第 10 步', en: 'Step 10' },
          kind: 'ai',
          body: {
            zh: '**現象：** Agent 讀到唔應該讀嘅卡資料，或者自己封咗 merchant；又或者一晚行咗幾千條大 query。**原因：** 為咗快，畀咗 agent 一個 permission 好闊嘅 service account。**設計：** Agent 有自己嘅 identity 同 [[least-privilege]]；只讀已 masking 敏感 column 嘅 marts；寫入動作一定經人批准；每條 query 有 maximum bytes billed；全部工具調用入 audit log。**原則：** Agent 做到乜，應該由 permission 決定，唔係靠 prompt 叫佢「唔好做」。',
            en: '**Symptom:** the agent reads card data it should not see, or blocks a merchant on its own, or runs thousands of large queries overnight. **Cause:** to save time the agent was given a broadly privileged service account. **Design:** the agent has its own identity and [[least-privilege]]; it reads only marts with sensitive columns masked; any write goes through human approval; each query has a maximum bytes billed; every tool call is in the audit log. **Principle:** what an agent can do should be decided by permissions, not by a prompt asking it not to.',
          },
        },
      ],
    },

    { t: 'h', text: { zh: '點樣同管理層講', en: 'How to say it to executives' } },
    {
      t: 'say',
      audience: { zh: '對 CRO（風控總監）', en: 'To a CRO' },
      en: "Let me walk you through one payment. It commits in the ledger in about twelve milliseconds, and the customer is done. Within two seconds of that commit, we have scored it against the merchant's own history, and if it looks wrong we hold settlement automatically. That hold is reversible. Anything irreversible, like blocking the merchant, waits for one of your analysts. The agent does the legwork: it pulls thirty days of history, writes up the evidence and makes a recommendation in a few minutes. Your analyst makes the decision, and the audit log shows who approved what, on which evidence. So the question I'd put to you is not whether to trust the model. It's where you want the threshold, given what a false hold costs you against what a missed case costs you.",
      zh: '等我用一筆付款講一次。佢喺 ledger 大約 12 毫秒提交，顧客就完成。提交之後兩秒內，我哋已經用呢間 merchant 自己嘅歷史評咗分；如果唔對路，系統自動暫緩結算，呢個動作可以還原。封 merchant 呢類唔可以還原嘅動作，就等你嘅分析員決定。Agent 負責跑腿：攞 30 日歷史、寫好證據、幾分鐘內畀建議。決定由你嘅分析員做，audit log 會記低邊個根據乜嘢證據批准。所以我想問你嘅唔係信唔信個 model，而係門檻擺喺邊：誤擋一次嘅成本，對漏咗一單嘅成本。',
    },
    {
      t: 'say',
      audience: { zh: '對 CTO', en: 'To a CTO' },
      en: "The design has one hard line in it. Before the commit, everything is synchronous and we keep it minimal: the API and one Spanner transaction, inside a three-hundred-millisecond budget. After the commit, everything is event-driven. A change stream gives us the committed truth, so we never have a dual-write problem. Dataflow enriches it once and fans out to BigQuery for analytics and Bigtable for low-latency features. Three things I'd want us to agree on early. First, a data contract on the payment schema, because the most likely outage is a renamed column, not a failed node. Second, idempotent writes all the way down, since delivery is at-least-once. Third, the agent gets its own identity with read-only access to the marts, and a byte cap on every query. The always-on pieces, Spanner, Bigtable and streaming Dataflow, are the baseline of the bill, so those are the ones we size carefully.",
      zh: '呢個設計有一條硬線。提交之前全部同步，我哋盡量做少：API 加一個 Spanner transaction，預算 300 毫秒。提交之後全部 event 驅動。Change stream 畀我哋已提交嘅真相，所以冇 dual-write 問題。Dataflow 增強一次，然後分發去 BigQuery 做分析、去 Bigtable 做低 latency feature。有三樣嘢我想早啲同你達成共識。第一，payment schema 要有 data contract，因為最可能出事嘅係一個改咗名嘅 column，唔係一個壞咗嘅節點。第二，由頭到尾都要 idempotent 寫入，因為傳遞係 at-least-once。第三，agent 有自己嘅 identity，只讀 marts，每條 query 有 bytes 上限。長開嘅部分，即係 Spanner、Bigtable 同 streaming Dataflow，係 bill 嘅地基，所以呢幾樣要仔細計大細。',
    },

    {
      t: 'quiz',
      id: 'quiz:architecture/payment-case',
      title: { zh: '應用題：一筆付款', en: 'Application questions: one payment' },
      questions: [
        {
          q: {
            zh: '產品經理想喺 checkout 回覆之前，將 transaction 同步寫入 BigQuery，「等 dashboard real-time」。最好嘅回應係？',
            en: 'A product manager wants the payment written synchronously to BigQuery before the checkout responds, "so the dashboard is real time". What is the best response?',
          },
          options: [
            { zh: '好，BigQuery 夠快', en: 'Fine; BigQuery is fast enough' },
            { zh: '唔好：咁會將analytics platform 嘅 latency 同故障帶入 300 毫秒同步路徑。應該提交之後用 change stream asynchronous 送出，幾秒內一樣查得到', en: 'No: that puts the analytical platform\'s latency and failures inside the 300 ms synchronous path. Emit asynchronously from a change stream after commit; the row is still queryable within seconds' },
            { zh: '改用 Bigtable 做 ledger', en: 'Use Bigtable as the ledger instead' },
            { zh: '叫顧客等耐啲', en: 'Ask shoppers to wait longer' },
          ],
          answer: 1,
          explain: {
            zh: '同步路徑上面每加一樣嘢，就加一個令付款失敗嘅理由。Dashboard 需要嘅係幾秒到幾分鐘嘅新鮮度，asynchronous 已經做得到。仲有 dual-write 問題：database 成功、BigQuery 失敗，兩邊就唔一致。',
            en: 'Every dependency added to the synchronous path is another reason a payment can fail. A dashboard needs freshness of seconds to minutes, which the asynchronous path already gives. There is also the dual-write problem: if the database succeeds and BigQuery fails, the two disagree.',
          },
        },
        {
          q: {
            zh: '財務發現 fact table 嘅日成交額比 Spanner ledger 多 0.3%。最可能嘅原因同第一個要查嘅位係？',
            en: 'Finance finds daily volume in the fact table is 0.3% higher than the Spanner ledger. What is the most likely cause and the first place to look?',
          },
          options: [
            { zh: 'Spanner 漏咗 transaction；查 Spanner', en: 'Spanner lost transactions; inspect Spanner' },
            { zh: '匯率錯；查 Looker', en: 'A wrong exchange rate; inspect Looker' },
            { zh: 'At-least-once 傳遞造成重複 event，而 dedup 或者 `MERGE` 有漏洞；查原始層入面同一個 `payment_id` 有冇多過一行', en: 'At-least-once delivery produced duplicate events and the deduplication or `MERGE` has a gap; check the raw layer for more than one row per `payment_id`' },
            { zh: 'BigQuery 自動四捨五入', en: 'BigQuery rounds automatically' },
          ],
          answer: 2,
          explain: {
            zh: 'System of record 係 Spanner，所以先假設 replica 錯。replica 多過正本，通常係重複；replica 少過正本，通常係遲到或者丟咗。每日 reconciliation 就係為咗早啲發現呢類問題。',
            en: 'Spanner is the system of record, so assume the copy is wrong first. A copy that is higher than the original usually means duplicates; lower usually means late or dropped data. Daily reconciliation exists to catch exactly this early.',
          },
        },
        {
          q: {
            zh: 'CRO 想將詐騙評分由「authorization 後監察」改做「authorization 前攔截」。architecture 上最大嘅改變係？',
            en: 'The CRO wants fraud scoring moved from post-authorisation monitoring to pre-authorisation blocking. What is the biggest architectural change?',
          },
          options: [
            { zh: '要買多啲 Looker authorization', en: 'More Looker licences' },
            { zh: 'Feature query 同 model 推論要入同步路徑：要喺 300 毫秒預算內完成、availability 要同支付一樣高，仲要有 model 壞咗時嘅 fallback 規則', en: 'The feature lookup and model inference move into the synchronous path: they must finish inside the 300 ms budget, be as available as payments themselves, and have a fallback rule for when the model is down' },
            { zh: 'Dataform 要改做每分鐘行', en: 'Dataform must run every minute' },
            { zh: '冇分別，只係改個設定', en: 'Nothing changes; it is a setting' },
          ],
          answer: 1,
          explain: {
            zh: '線前同線後係兩種工程要求。搬入同步路徑之後，Bigtable 同 model endpoint 變成支付嘅關鍵依賴，capacity、多區 deployment 同 fallback 都要重新設計。呢個亦會增加長開嘅消費。',
            en: 'Before the line and after it are two different engineering standards. Once moved into the synchronous path, Bigtable and the model endpoint become critical dependencies of payments, so capacity, multi-zone deployment and fallback all need redesign. It also raises always-on consumption.',
          },
        },
        {
          q: {
            zh: 'Agent go-live 一個月，BigQuery bill 升咗好多，但 Gemini token 費用好少。點解？',
            en: 'A month after the agent goes live, the BigQuery bill has risen sharply while Gemini token charges are small. Why?',
          },
          options: [
            { zh: 'Agent 每次調查都行多條 SQL，SQL 計入 BigQuery compute；如果冇 bytes 上限同 partition filter，每個個案可以掃好多 data', en: 'Each investigation runs several SQL queries billed as BigQuery compute; without a byte cap and partition filters, one case can scan a great deal of data' },
            { zh: 'Google 將 token 計入 BigQuery', en: 'Google bills tokens under BigQuery' },
            { zh: 'Looker user 多咗', en: 'Looker gained users' },
            { zh: 'Spanner 加咗節點', en: 'Spanner added nodes' },
          ],
          answer: 0,
          explain: {
            zh: 'Agent 嘅成本有兩個 meter。控制方法：每條 query 設 maximum bytes billed、agent 只讀已 aggregation 同 partition 好嘅 marts、限制每個個案嘅步數，或者將 agent 嘅 workload 放入一個有上限嘅 reservation。',
            en: 'An agent has two meters. Controls: a maximum bytes billed on each query, agent access limited to aggregated and partitioned marts, a cap on steps per case, or placing the agent workload in a reservation with a ceiling.',
          },
        },
        {
          q: {
            zh: '呢筆 transaction 係 merchant 平均 unit price 嘅 29.7 倍，agent 建議封 merchant。分析員拒絕，因為呢間舖當晚做緊新手機開售。呢件事說明乜？',
            en: 'This payment is 29.7 times the merchant\'s average ticket and the agent recommends a block. The analyst rejects it because the shop was running a new phone launch that night. What does this show?',
          },
          options: [
            { zh: 'Agent 冇用，應該停', en: 'The agent is useless and should be switched off' },
            { zh: '人手批准攔住咗一個唔可逆嘅錯誤；呢個結論應該寫返做 label，「推廣活動」亦應該加做 feature 或者 agent 嘅上下文', en: 'Human approval stopped an irreversible mistake; the outcome should be written back as a label, and "promotion running" should become a feature or part of the agent\'s context' },
            { zh: '應該將門檻調到最高', en: 'The threshold should be set to maximum' },
            { zh: '分析員唔應該可以推翻 agent', en: 'Analysts should not be able to overrule the agent' },
          ],
          answer: 1,
          explain: {
            zh: '呢個就係將可逆動作（暫緩結算）自動化、唔可逆動作（封 merchant）留畀人嘅原因。每一次人推翻 model 都係 training data；冇 feedback loop 嘅系統唔會進步。',
            en: 'This is why the reversible action (holding settlement) is automated and the irreversible one (blocking) is left to a person. Every human override is training data; a system with no feedback loop does not improve.',
          },
        },
        {
          q: {
            zh: '你要向 partner 解釋呢個項目應該點分階段。邊個次序最合理？',
            en: 'You have to explain to a partner how to phase this programme. Which order makes most sense?',
          },
          options: [
            { zh: '先起 agent 做 demo，之後先補 data', en: 'Build the agent first for the demo and fix the data later' },
            { zh: '評估 → CDC 同原始層 → fact table 同 reconciliation → dashboard → feature 同評分 → agent；每一階段都交出業務睇得到嘅嘢', en: 'Assessment → CDC and raw layer → fact table and reconciliation → dashboard → features and scoring → agent, with something the business can see at each stage' },
            { zh: '一次過做晒，十八個月後一齊 go-live', en: 'Do everything at once and go live in eighteen months' },
            { zh: '先買晒所有 authorization', en: 'Buy all the licences first' },
          ],
          answer: 1,
          explain: {
            zh: '每一層都靠下面一層。reconciliation 通過先至知 data 信得過；dashboard 令業務早啲見到價值；有咗可信嘅歷史先 training 到 model；有咗定義清楚嘅 marts，agent 先唔會答錯。大爆炸式 delivery 係 data 項目最常見嘅失敗方式 [!conv]。',
            en: 'Each layer depends on the one below. Reconciliation proves the data can be trusted; the dashboard shows value early; trustworthy history is needed to train the model; clearly defined marts keep the agent from being wrong. Big-bang delivery is the most common way data programmes fail [!conv].',
          },
        },
        {
          q: {
            zh: '客戶 CFO 問：「如果 transaction 量加一倍，雲 bill 會唔會加一倍？」根據呢個案例，最準確嘅答案係？',
            en: 'The customer\'s CFO asks: "If volume doubles, does the cloud bill double?" Based on this case, what is the most accurate answer?',
          },
          options: [
            { zh: '會，雲係按 usage 收費', en: 'Yes; cloud is pay-as-you-go' },
            { zh: '唔會變', en: 'It will not change' },
            { zh: '唔會成比例：長開嘅 capacity （Spanner、Bigtable、streaming Dataflow、slot）係一級一級咁加，有餘量就唔使加；按量嘅部分（ingestion GiB、token、on-demand query）就會跟住升', en: 'Not proportionally: always-on capacity (Spanner, Bigtable, streaming Dataflow, slots) steps up in increments and may not move at all if there is headroom; the metered parts (ingested GiB, tokens, on-demand queries) rise with volume' },
            { zh: '會加四倍', en: 'It will quadruple' },
          ],
          answer: 2,
          explain: {
            zh: '答 CFO 要分開兩類 meter 講，再講明假設（而家嘅使用率係幾多）。呢個答法比「按 usage 收費」準確，亦都顯示你睇得明張 bill。',
            en: 'Answer a CFO by separating the two kinds of meter and stating the assumption (current utilisation). It is more accurate than "pay as you go" and shows you can read the bill.',
          },
        },
      ],
    },
    { t: 'sources', items: SRC },
  ],
};
