import type { Chapter } from '../../types';

export const chapter: Chapter = {
  id: 'interview/cases',
  title: { zh: '八個案例演練', en: 'Eight case exercises' },
  summary: {
    zh: '八條最可能遇到嘅案例題，每條都有：兩分鐘自己試、面試官想睇乜、推理次序、一個講得出口嘅英文示範答案（連中文對照）、一個聽落合理但其實弱嘅答案、追問，同埋一件可以重用嘅工具（矩陣、決策樹、driver tree 或者角色扮演）。',
    en: `The eight cases you are most likely to meet. Each has a two-minute self-attempt, what the interviewer is assessing, the reasoning order, a model answer in spoken English with Chinese, a plausible but weak answer, follow-ups, and one reusable tool (a matrix, a decision tree, a driver tree or a role-play).`,
  },
  minutes: 60,
  outcomes: [
    { zh: '八條案例題每條都可以用英文喺兩分鐘內答完，並且有結論、數字同 trade-off', en: `Answer each of the eight cases in two minutes of English with a conclusion, numbers and a trade-off` },
    { zh: '每條題都講得出幾時你會建議相反嘅做法', en: `State, for every case, when you would recommend the opposite` },
    { zh: '分得出邊啲數字係公開事實、邊啲係你嘅假設', en: `Separate public facts from your own assumptions in every number you quote` },
    { zh: '面對 GSI 合夥人同客戶 CIO 嘅反駁時識得點樣回應', en: `Handle pushback from a GSI managing partner and a customer CIO` },
  ],
  blocks: [
    {
      t: 'p',
      body: {
        zh: '呢八條題出自呢個職位嘅準備清單。做法：每條題先用兩分鐘自己開聲答（可以用[推理方法](/gcp/interview/reasoning/)嗰章嘅計時器），然後先撳開卡。示範答案係俾你睇結構同密度，唔係俾你背。',
        en: `These eight come from the preparation brief for this role. Method: answer each aloud for two minutes first (the timer in the [reasoning chapter](/gcp/interview/reasoning/) helps), and only then open the card. The model answers show structure and density; they are not for memorising.`,
      },
    },
    {
      t: 'callout', kind: 'conv', title: { zh: '呢啲示範答案嘅界線', en: 'The limits of these model answers' },
      body: {
        zh: `- 示範答案係**示意** [!illus]。面試前換成你自己嘅經歷同你核實過嘅數字。\n- 產品名、價錢同市場數字以 2026-12-12 嘅公開資料為準 [!fact]，引用時講埋日期。\n- Google 內部嘅 sales 流程、資金比例、審批規則同薪酬計劃**並無公開**。答案入面凡係涉及呢啲，都係一般做法 [!conv] 或者推斷 [!assume]。面試時直接講「我唔知內部點運作，由外面睇我會咁做」。`,
        en: `- The model answers are **illustrative** [!illus]. Replace them with your own experience and numbers you have verified.\n- Product names, prices and market figures follow public information as of 2026-12-12 [!fact]; quote them with the date.\n- Google's internal sales process, funding percentages, approval rules and compensation plans are **not public**. Wherever an answer touches them it is general practice [!conv] or inference [!assume]. In the interview, say so: "I don't know how it works internally; from the outside, here is how I would approach it."`,
      },
    },
    {
      t: 'matrix',
      m: {
        title: { zh: '八個案例：題型同對應嘅 JD 條件', en: 'The eight cases: question type and JD qualification' },
        cols: [{ zh: '案例', en: 'Case' }, { zh: '題型（推理工具）', en: 'Type (toolkit)' }, { zh: '主要測試嘅 JD 條件', en: 'Main JD qualification tested' }, { zh: '最常見嘅失分位', en: 'Where candidates most often lose marks' }],
        rows: [
          { head: { zh: '1. BigQuery 對 Snowflake', en: '1. BigQuery vs Snowflake' }, cells: [{ zh: '競爭對比', en: 'Competitive' }, { zh: '1、3', en: '1, 3' }, { zh: '冇講 Snowflake 幾時係啱嘅選擇', en: `Never saying when Snowflake is right` }] },
          { head: { zh: '2. Spanner 對 AlloyDB', en: '2. Spanner vs AlloyDB' }, cells: [{ zh: '產品選型', en: 'Product selection' }, { zh: '1', en: '1' }, { zh: '講「Spanner 係全球 database」，講唔出寫入 scaling 同 RPO', en: `"Spanner is the global database", without write scaling or RPO` }] },
          { head: { zh: '3. 說服 GSI 投資', en: '3. Convincing a GSI' }, cells: [{ zh: 'Stakeholder／partner 經濟', en: 'Stakeholder / partner economics' }, { zh: '2', en: '2' }, { zh: '只講 Google 嘅增長，冇講 partner 嘅 bench 風險', en: `Google's growth story with no mention of the partner's bench risk` }] },
          { head: { zh: '4. Pilot 點解上唔到 production', en: '4. Why pilots fail' }, cells: [{ zh: '診斷', en: 'Diagnosis' }, { zh: '4', en: '4' }, { zh: '列原因但冇講自己會改乜', en: `Listing causes without saying what you would change` }] },
          { head: { zh: '5. ASEAN consumption', en: '5. ASEAN consumption' }, cells: [{ zh: '增長策略', en: 'Growth strategy' }, { zh: '2、4、6', en: '2, 4, 6' }, { zh: '十個方案平均分佈六個國家', en: `Ten initiatives spread evenly over six countries` }] },
          { head: { zh: '6. 一百萬 partner 預算', en: '6. The $1M partner budget' }, cells: [{ zh: '投資分配', en: 'Investment allocation' }, { zh: '4', en: '4' }, { zh: '冇停損條件', en: `No kill criteria` }] },
          { head: { zh: '7. 向 CFO 推銷 data 現代化', en: '7. Pitching a CFO' }, cells: [{ zh: '高層溝通', en: 'Executive communication' }, { zh: '1、6', en: '1, 6' }, { zh: '講技術，冇講 payback 同退出', en: `Technology talk with no payback or exit` }] },
          { head: { zh: '8. 喺 Microsoft 客戶度競爭', en: '8. Competing in a Microsoft account' }, cells: [{ zh: '競爭 + deal 策略', en: 'Competitive + deal strategy' }, { zh: '3', en: '3' }, { zh: '想正面取代 Microsoft', en: `Trying to displace Microsoft head-on` }] },
        ],
        caption: { zh: '「失分位」係作者嘅推斷 [!assume]，唔係 Google 嘅評分準則。', en: `The "lost marks" column is the author's inference [!assume], not Google's rubric.` },
      },
    },

    /* ======================= CASE 1 ======================= */
    { t: 'h', id: 'case-1', text: { zh: '案例 1：點解客人應該揀 BigQuery 而唔係 Snowflake？', en: 'Case 1: Why should a customer choose BigQuery instead of Snowflake?' } },
    {
      t: 'callout', kind: 'tip', title: { zh: '停一停，自己試兩分鐘', en: 'Pause and try it yourself first (2 minutes)' },
      body: {
        zh: `寫低或者開聲講：\n1. Snowflake 一個真實嘅強項。\n2. 三個喺某啲客人身上會令 BigQuery 勝出嘅因素。\n3. 一個你會叫客人留喺 Snowflake 嘅情況。\n4. 你會先問客人嘅一條問題。`,
        en: `Write down or say aloud:\n1. One real strength of Snowflake.\n2. Three factors that make BigQuery win for some customers.\n3. One situation where you would tell the customer to stay on Snowflake.\n4. The one question you would ask the customer first.`,
      },
    },
    {
      t: 'interview',
      q: {
        id: 'case-bq-vs-snowflake', cat: 'case',
        q: { zh: '點解客人應該揀 BigQuery 而唔係 Snowflake？', en: 'Why should a customer choose BigQuery instead of Snowflake?' },
        assessing: {
          zh: '你會唔會將一條「邊個好」嘅題轉成「喺邊種客人身上邊個好」；你知唔知兩者真正嘅分別（收費單位、營運方式、cross-cloud、AI）；同埋你夠唔夠老實講 Snowflake 幾時係啱嘅。呢條題好易答成宣傳。',
          en: `Whether you turn "which is better" into "better for which customer"; whether you know the real differences (pricing unit, operations, cross-cloud, AI); and whether you are honest about when Snowflake is right. This question is easy to answer as marketing.`,
        },
        framework: {
          zh: `1. **承認**：Snowflake 喺三個雲上面體驗一致、SQL analyst 鍾意、data 分享市場強。\n2. **重新定框**：問題係 data 同人而家喺邊，同埋 usage 嘅形狀。\n3. **分辨因素**：收費單位（按 bytes scanned 或 slot 對 warehouse 開機時間）、data 重心（Google 定 AWS／Azure）、AI 係咪主要目標。\n4. **證明**：list price、公開業績，講日期。\n5. **幾時推薦 Snowflake**：data 喺 AWS／Azure、團隊滿意、要三雲一致。\n6. **現有 Snowflake 客**：唔好由 migration 開始；用 Iceberg 同 catalog federation 共存，落一個新 workload。`,
          en: `1. **Concede**: Snowflake is the same on three clouds, SQL analysts like it, and its data-sharing marketplace is strong.\n2. **Reframe**: the question is where the data and people are today, and the shape of the usage.\n3. **Discriminators**: pricing unit (bytes scanned or slots versus warehouse uptime), centre of gravity (Google versus AWS or Azure), whether AI is the main goal.\n4. **Proof**: list prices and public results, with dates.\n5. **When Snowflake**: data in AWS or Azure, a satisfied team, three-cloud sameness required.\n6. **Existing Snowflake customer**: do not open with migration; coexist through Iceberg and catalog federation and land one new workload.`,
        },
        strong: {
          en: `The honest answer is that it depends on where the customer's data and people already are, so let me give you the rule I'd use. I'd recommend BigQuery when three things are true, and Snowflake when they're not.

First, the workload is spiky or exploratory. BigQuery has no clusters to size. You pay per query, 6 dollars 25 per tebibyte scanned at list, or per slot-hour on the editions. Snowflake bills in credits for the time a warehouse is running, which is easier to budget for steady concurrency but expensive when warehouses sit idle or oversized.

Second, the customer's centre of gravity is Google: Google Ads and GA4 data, or applications already on Google Cloud. Then the data is next door and there's no egress to pay.

Third, AI on the data is the real goal. BigQuery runs Gemini inside SQL and shares one catalog with the agent platform. Snowflake has good AI features, but it rents every model and the cloud underneath.

Now, where I'd recommend Snowflake. If most of the data sits in AWS or Azure, if the analysts are productive and happy, or if the company needs the identical product on three clouds, Snowflake is the right answer. BigQuery reaches other clouds through Omni and the borderless Lakehouse, but that's federation, not the same product everywhere. Snowflake's data-sharing marketplace is also the stronger network, and the business is healthy: product revenue grew 45 percent in its October quarter. I wouldn't call it a risky choice.

And for an existing Snowflake customer I wouldn't lead with migration at all. Both engines work with Iceberg tables, and Google's Lakehouse catalog can federate Snowflake's Horizon catalog. I'd land one new workload next to Snowflake, usually marketing data or an AI use case, measure cost per query and time to insight for ninety days, and let the numbers decide.

The first question I'd ask is: where does your data live today, and what does your usage look like across a normal week?`,
          zh: `老實講，要睇客人嘅 data 同人而家喺邊，所以我講我會用嘅準則。三樣嘢成立我會推薦 BigQuery；唔成立就推薦 Snowflake。

第一，workload 係起伏大或者探索性質。BigQuery 冇 cluster 要調大細。你可以按 query 俾錢，list price 係每 scan 1 TiB 6.25 美元，或者喺 editions 按 slot-hour 俾。Snowflake 係按 warehouse 開機時間用 credit 收費，對穩定嘅併發容易做預算，但 warehouse 閒置或者開得太大就貴。

第二，客人嘅重心喺 Google：有 Google Ads 同 GA4 data，或者應用已經喺 Google Cloud。咁 data 就喺隔籬，唔使俾 egress。

第三，真正目標係喺 data 上面做 AI。BigQuery 可以喺 SQL 入面直接用 Gemini，同 agent platform 共用一個 catalog。Snowflake 嘅 AI 功能都好，但每個 model 同下面嘅雲都係租返嚟。

咁幾時我會推薦 Snowflake？如果大部分 data 喺 AWS 或者 Azure，如果 analyst 用得順手又開心，或者公司要三個雲上面完全一樣嘅產品，Snowflake 就係啱嘅答案。BigQuery 可以透過 Omni 同 borderless Lakehouse 接觸其他雲，但嗰個係 federation，唔係到處都係同一個產品。Snowflake 嘅 data 分享市場亦係更強嘅 network，而且盤生意健康：十月嗰季產品收入增長 45%。我唔會話佢係一個有風險嘅選擇。

至於現有嘅 Snowflake 客，我完全唔會由 migration 講起。兩個 engine 都用到 Iceberg 表，Google 嘅 Lakehouse catalog 可以 federate Snowflake 嘅 Horizon catalog。我會喺 Snowflake 隔籬落一個新 workload，通常係營銷 data 或者一個 AI 用例，量度九十日嘅每 query 成本同出洞見嘅時間，由數字決定。

我第一條會問嘅問題係：你嘅 data 而家喺邊，同埋平常一個星期嘅 usage 係點樣？`,
        },
        weak: {
          en: `BigQuery is the better choice because it is serverless, faster and cheaper than Snowflake. It is built on the same infrastructure that powers Google Search and YouTube, so it scales to petabytes with no management at all. It also has Gemini built in, so customers get AI out of the box, and it integrates with the whole Google Cloud platform. Snowflake is really just a data warehouse, the credit model makes it expensive, and the company is still not profitable. A lot of customers are moving from Snowflake to BigQuery, so I would show a TCO comparison and some references and propose a migration plan.`,
          why: {
            zh: `- 「快啲平啲」冇條件、冇數字。邊個平啲要睇 usage 形狀。\n- 冇承認 Snowflake 任何強項，亦冇講佢幾時係啱嘅，聽落似宣傳單張。\n- 「Just a data warehouse」唔準確：Snowflake 有 Iceberg 表、Postgres 同 AI 產品 [!fact]。貶低 competitor 而講錯，可信度即刻跌。\n- 「好多客搬緊」冇證據。\n- 一開口就建議 migration，冇問 data 喺邊。對一個 data 喺 AWS 嘅客，呢個建議要佢俾 egress 同重寫 pipeline。`,
            en: `- "Faster and cheaper" has no condition and no number. Which is cheaper depends on the shape of the usage.\n- It concedes nothing to Snowflake and never says when Snowflake is right, so it sounds like a brochure.\n- "Just a data warehouse" is inaccurate: Snowflake has Iceberg tables, Postgres and AI products [!fact]. Disparaging a competitor with a wrong fact costs credibility at once.\n- "A lot of customers are moving" has no evidence.\n- It proposes migration before asking where the data lives. For a customer whose data is in AWS, that means egress fees and rewritten pipelines.`,
          },
        },
        followups: [
          { zh: '個客話 Snowflake 新一份三年 contract 平咗三成。你點回應？', en: `The customer says Snowflake's new three-year contract is thirty percent cheaper. How do you respond?` },
          { zh: '按 query 收費點樣令 CFO 放心？如果有人寫咗一條好貴嘅 query 點算？', en: `How do you make per-query pricing safe for a CFO? What if someone writes a very expensive query?` },
          { zh: '如果個客嘅 data 全部喺 AWS S3，你仲會唔會推 BigQuery？點樣推？', en: `If all the customer's data sits in AWS S3, would you still position BigQuery, and how?` },
          { zh: 'Snowflake 都有 Gemini 同 Claude。BigQuery 嘅 AI 優勢仲剩返乜？', en: `Snowflake also offers Gemini and Claude. What is left of BigQuery's AI advantage?` },
          { zh: '一個 SI 喺 Snowflake 有好大嘅 practice。你點樣令佢同你一齊推 BigQuery？', en: `An SI has a large Snowflake practice. How do you get them to position BigQuery with you?` },
        ],
      },
    },
    {
      t: 'matrix',
      m: {
        title: { zh: 'BigQuery 對 Snowflake：分辨因素同邊個喺幾時贏', en: 'BigQuery vs Snowflake: discriminators and who wins when' },
        cols: [{ zh: '分辨因素', en: 'Discriminator' }, 'BigQuery', 'Snowflake', { zh: '邊個喺幾時贏', en: 'Who wins when' }],
        rows: [
          { head: { zh: '收費單位', en: 'Pricing unit' }, cells: [
            { zh: 'On-demand 每 TiB 6.25 美元（每月頭 1 TiB 免費）；或者 slot：Standard 0.04、Enterprise 0.06、Enterprise Plus 0.10 美元／slot-hour [!fact]', en: `On-demand $6.25 per TiB (first TiB each month free); or slots at $0.04 / $0.06 / $0.10 per slot-hour for Standard / Enterprise / Enterprise Plus [!fact]` },
            { zh: 'Credit，按 warehouse 開機時間。AWS US East on-demand：Standard 2、Enterprise 3、Business Critical 4 美元／credit；新加坡 2.50／3.70／5.00 [!fact]', en: `Credits for warehouse uptime. AWS US East on-demand: $2 / $3 / $4 per credit for Standard / Enterprise / Business Critical; Singapore $2.50 / $3.70 / $5.00 [!fact]` },
            { zh: '起伏大、探索式：BigQuery。穩定、可預測嘅併發：Snowflake 較易做預算 [!conv]', en: `Spiky and exploratory: BigQuery. Steady, predictable concurrency: Snowflake is easier to budget [!conv]` },
          ] },
          { head: { zh: '營運', en: 'Operations' }, cells: [
            { zh: '冇 cluster；BigQuery 自己決定每條 query 用幾多 slot', en: `No clusters; BigQuery decides the slots per query` },
            { zh: '要揀 warehouse 大細同暫停策略，但調校好少', en: `Warehouses must be sized and suspended, though tuning is light` },
            { zh: '細團隊、唔想管 capacity：BigQuery。兩者都遠比自建簡單', en: `Small teams that do not want capacity management: BigQuery. Both are far simpler than self-managed` },
          ] },
          { head: { zh: 'Cross-cloud', en: 'Cross-cloud' }, cells: [
            { zh: 'Omni（compute 喺 AWS／Azure 入面，on-demand 每 TiB 9.125 美元）同 borderless Lakehouse（catalog federation）[!fact]', en: `Omni (compute inside AWS or Azure, $9.125 per TiB on-demand) and the borderless Lakehouse (catalog federation) [!fact]` },
            { zh: '三個雲上面同一個產品、同一套 SQL', en: `The same product and SQL surface on all three clouds` },
            { zh: '要三雲一致：Snowflake。主要喺 Google、偶然要讀其他雲：BigQuery', en: `Three-cloud sameness required: Snowflake. Mostly on Google with occasional reads elsewhere: BigQuery` },
          ] },
          { head: { zh: 'Data 重心', en: 'Data gravity' }, cells: [
            { zh: 'Google Ads、GA4、Google Cloud 上面嘅應用 data 就喺隔籬', en: `Google Ads, GA4 and application data on Google Cloud are adjacent` },
            { zh: '最大嘅承諾同 marketplace deal 喺 AWS 同 Azure [!fact]', en: `Its largest commitments and marketplace volume are on AWS and Azure [!fact]` },
            { zh: 'Data 喺邊，邊個就有優勢；搬 data 要俾 egress', en: `Whoever is next to the data has the edge; moving data costs egress` },
          ] },
          { head: 'AI', cells: [
            { zh: '第一方 Gemini 喺 SQL 入面（AI.GENERATE 等）；同 agent platform 共用 Knowledge Catalog', en: `First-party Gemini inside SQL (AI.GENERATE and others); Knowledge Catalog shared with the agent platform` },
            { zh: 'Cortex AI、CoWork；model （包括 Gemini、Claude、OpenAI）全部係外購', en: `Cortex AI and CoWork; every model (Gemini, Claude, OpenAI included) is bought in` },
            { zh: 'AI 係主要目標而且想要 Google model 同晶片嘅成本：BigQuery。只係喺現有倉加 AI 功能：留喺原地', en: `AI is the main goal and Google's model and chip economics matter: BigQuery. Adding AI features to an existing warehouse: stay put` },
          ] },
          { head: { zh: 'Data 分享', en: 'Data sharing' }, cells: [
            { zh: 'BigQuery sharing（前稱 Analytics Hub）、data clean room', en: `BigQuery sharing (formerly Analytics Hub), data clean rooms` },
            { zh: 'Marketplace 同 zero-copy 分享，network 較大', en: `Marketplace and zero-copy sharing with the larger network` },
            { zh: '行業 data 交換係核心需求：Snowflake 通常佔優 [!conv]', en: `Industry data exchange is core: usually Snowflake [!conv]` },
          ] },
          { head: { zh: '共存', en: 'Coexistence' }, cells: [
            { zh: 'Lakehouse catalog 可以 federate Snowflake Horizon（2026-11-02 GA）[!fact]', en: `The Lakehouse catalog federates Snowflake Horizon (GA 2026-11-02) [!fact]` },
            { zh: 'Iceberg 表（v3）同 Horizon Catalog', en: `Iceberg tables (v3) and Horizon Catalog` },
            { zh: '現有 Snowflake 客：通常係「兩者並存」，唔係取代', en: `Existing Snowflake customers: usually "both", not replacement` },
          ] },
        ],
        caption: { zh: '價錢係 2026-12-12 嘅 list price；實際 contract 價唔同。Snowflake 產品狀態部分嚟自第三方整理，引用前再核實。', en: `Prices are list prices on 2026-12-12; contract prices differ. Some Snowflake product statuses come from third-party recaps; verify before quoting.` },
      },
    },

    /* ======================= CASE 2 ======================= */
    { t: 'h', id: 'case-2', text: { zh: '案例 2：幾時你會推薦 Spanner 而唔係 AlloyDB？', en: 'Case 2: When would you recommend Spanner instead of AlloyDB?' } },
    {
      t: 'callout', kind: 'tip', title: { zh: '停一停，自己試兩分鐘', en: 'Pause and try it yourself first (2 minutes)' },
      body: {
        zh: `寫低：\n1. 你嘅預設選擇係邊個，點解。\n2. 邊三個條件會令你轉去另一個。\n3. 轉過去嘅代價。\n4. 一條可以分辨兩者嘅問題。\n\n提示：由你熟嘅支付 ledger 諗起。一個 Postgres 主機頂唔頂得住？頂唔住嗰陣你以前點做？（多數係自己 shard。）`,
        en: `Write down:\n1. Your default choice and why.\n2. The three conditions that would move you to the other.\n3. The cost of moving.\n4. One question that separates the two.\n\nHint: start from the payment ledger you know. Can one Postgres primary carry it? What did you do when it could not? (Usually: shard it yourself.)`,
      },
    },
    {
      t: 'interview',
      q: {
        id: 'case-spanner-vs-alloydb', cat: 'case',
        q: { zh: '幾時你會推薦 Spanner 而唔係 AlloyDB？', en: 'When would you recommend Spanner instead of AlloyDB?' },
        assessing: {
          zh: '你係咪真係明白兩者嘅機制分別：AlloyDB 得一個寫入主機、跨 region replication 係異步；Spanner 嘅寫入可以 horizontal scaling、跨 region 係同步。亦睇你知唔知 Spanner 嘅代價（PostgreSQL 介面只係方言、要重新設計 schema），同埋會唔會打破「Spanner 一定貴」呢個誤解。',
          en: `Whether you understand the mechanical difference: AlloyDB has one write primary and asynchronous cross-region replication; Spanner scales writes horizontally and replicates synchronously across regions. Also whether you know Spanner's cost (the PostgreSQL interface is a dialect; the schema needs redesign) and can correct the "Spanner is always expensive" myth.`,
        },
        framework: {
          zh: `1. **Workload 形狀**：兩個都係關係型 OLTP；分別喺寫入量同故障容忍度。\n2. **預設**：AlloyDB，因為 PostgreSQL 兼容，migration 風險最低。\n3. **三個轉去 Spanner 嘅條件**：寫入超過一部主機；region 故障要零 data 損失（RPO = 0）或者要 99.999%；想擺脫自己做 sharding。\n4. **代價**：schema 同主鍵重新設計；PostgreSQL 介面唔係完整 PostgreSQL；多 region 寫入 latency 同價錢。\n5. **糾正誤解**：Spanner 細規模唔貴，貴嘅係多 region。\n6. **分辨問題**：兩年後嘅高峰寫入量，同埋 region 故障時可以接受丟失幾多 data。`,
          en: `1. **Workload shape**: both are relational OLTP; the difference is write volume and failure tolerance.\n2. **Default**: AlloyDB, because PostgreSQL compatibility makes migration the lowest risk.\n3. **Three conditions for Spanner**: writes outgrow one primary; zero data loss on region failure (RPO = 0) or 99.999%; you want to stop sharding by hand.\n4. **Cost**: schema and key redesign; the PostgreSQL interface is not full PostgreSQL; multi-region write latency and price.\n5. **Correct the myth**: Spanner is not expensive at small scale; multi-region is.\n6. **Discriminating question**: peak write rate in two years, and tolerable data loss if a region fails.`,
        },
        strong: {
          en: `My default is AlloyDB, and I'd move to Spanner when one of three conditions is true.

Why AlloyDB first: it's PostgreSQL-compatible, so an existing application, its extensions and its stored procedures move with little rework. You get a 99.99 percent SLA, read pools of up to twenty nodes, and an in-memory columnar engine for operational analytics. For most Oracle or Postgres modernisations that is enough, and it's the lowest-risk migration.

The three conditions for Spanner. One: writes will outgrow a single machine. AlloyDB scales reads, but it has one write primary. Spanner splits the data automatically and scales writes horizontally. Two: you can't lose any data when a region fails. AlloyDB's cross-region replicas are asynchronous, so there's a small window of loss. Spanner's multi-region configurations replicate synchronously and carry a 99.999 percent SLA. Three: the team is already sharding a database by hand, and wants to stop.

The trade-off is real. Spanner's PostgreSQL interface is a dialect, not PostgreSQL, so expect to redesign the schema and the primary keys; that's months, not weeks. And in a multi-region setup, writes go through a quorum led from one region, so distant writers pay latency.

I'd also correct one myth. Spanner isn't expensive at small scale: a regional Standard instance starts at about 66 dollars a month at list, as of December 2026. It's multi-region that costs, roughly three times the compute.

So, two examples. A payments ledger for a wallet operating across Southeast Asia that can't lose a transaction and is doubling every year: Spanner. That's the pattern at Dojo and Mercari's Merpay. A loan-origination system coming off Oracle with a few hundred transactions a second and a lot of PL/SQL logic: AlloyDB, every time.

The question I'd ask the customer is: what's your peak write rate two years from now, and how much data can you afford to lose if a whole region goes down?`,
          zh: `我嘅預設係 AlloyDB；三個條件其中一個成立，我先會轉去 Spanner。

點解先揀 AlloyDB：佢兼容 PostgreSQL，現有應用、extension 同 stored procedure 搬過嚟唔使點改。你有 99.99% SLA、最多二十個節點嘅 read pool，同埋一個 memory 內嘅 columnar engine 做營運分析。對大部分 Oracle 或者 Postgres 現代化項目，咁已經夠，而且係風險最低嘅 migration。

轉去 Spanner 嘅三個條件。一：寫入量會超過一部機。AlloyDB 可以 scaling 讀取，但寫入得一個主機。Spanner 自動將 data 切開，寫入可以 horizontal scaling。二：一個 region 故障嘅時候一筆 data 都唔可以丟。AlloyDB 嘅跨 region replica 係異步，所以會有一小段損失。Spanner 嘅多 region 配置係 synchronous replication，有 99.999% SLA。三：團隊已經自己手動 shard 緊 database，想停。

代價係真嘅。Spanner 嘅 PostgreSQL 介面係一種方言，唔係 PostgreSQL，所以預咗要重新設計 schema 同主鍵；係以月計，唔係以星期計。而喺多 region 配置，寫入要經一個 region 帶領嘅多數決，遠處嘅寫入會有 latency。

我亦會糾正一個誤解。Spanner 細規模唔貴：以 2026 年 12 月 list price 計，一個 regional Standard instance 每月大約 66 美元起。貴嘅係多 region，compute 大約係三倍。

兩個例子。一個喺東南亞營運嘅電子錢包支付 ledger，唔可以丟 deal，每年翻一倍：Spanner。Dojo 同 Mercari 嘅 Merpay 就係呢個模式。一個由 Oracle 搬出嚟嘅貸款審批系統，每秒幾百筆 deal，有大量 PL/SQL 邏輯：一定係 AlloyDB。

我會問客人嘅問題係：兩年後你嘅高峰寫入量係幾多，同埋如果成個 region 停咗，你可以承受丟失幾多 data？`,
        },
        weak: {
          en: `Spanner is Google's globally distributed database, so I would recommend it for global applications that need unlimited scale and the highest availability. It's the database Google uses internally for its own services, so it's proven at massive scale. AlloyDB is more for traditional PostgreSQL workloads and for customers who want to migrate off Oracle at lower cost. So basically, if the customer is a large enterprise with mission-critical workloads I'd go with Spanner, and for smaller or less critical workloads AlloyDB is a good fit because Spanner is quite expensive. Both support AI and vector search, so either works well for generative AI applications.`,
          why: {
            zh: `- 「Global」係宣傳簡寫。Spanner 大部分價值其實喺單一 region：三個 zone synchronous replication、線上 scaling、唔使 shard [!fact]。\n- 用公司大細同「關鍵程度」嚟揀，而唔係用寫入量同 RPO。一間大銀行嘅關鍵系統好多時 AlloyDB 就夠。\n- 「Spanner 好貴」冇條件：regional 100 processing units 大約每月 66 美元起，貴嘅係多 region [!fact]。\n- 完全冇提代價：PostgreSQL 介面唔係完整 PostgreSQL，要重新設計 schema。\n- 冇分辨問題，冇例子。`,
            en: `- "Global" is marketing shorthand. Most of Spanner's value is regional: synchronous replication across three zones, online scaling, no sharding [!fact].\n- It selects by company size and "criticality" instead of write volume and RPO. A large bank's critical system is often fine on AlloyDB.\n- "Spanner is expensive" has no condition: regional starts near $66 a month at 100 processing units; multi-region is what costs [!fact].\n- No mention of the cost: the PostgreSQL interface is not full PostgreSQL and the schema needs redesign.\n- No discriminating question and no example.`,
          },
        },
        followups: [
          { zh: '個客話「我哋要 active-active 跨新加坡同雅加達」。Spanner 做唔做到？你會留意乜？', en: `The customer says "we need active-active across Singapore and Jakarta." Can Spanner do it, and what would you watch for?` },
          { zh: 'AlloyDB 嘅 columnar engine 可唔可以取代 data warehouse？', en: `Can AlloyDB's columnar engine replace a data warehouse?` },
          { zh: '點解唔用 Cloud SQL？幾時 Cloud SQL 先係啱嘅答案？', en: `Why not Cloud SQL? When is Cloud SQL the right answer?` },
          { zh: '個客而家用 Aurora PostgreSQL。你點樣比較 AlloyDB 同 Aurora？', en: `The customer runs Aurora PostgreSQL today. How do you compare AlloyDB with Aurora?` },
          { zh: 'Migration 去 Spanner 要重新設計 schema。你點樣同一個想做呢個項目嘅 SI 講個風險？', en: `Moving to Spanner needs a schema redesign. How do you discuss that risk with an SI that wants the project?` },
        ],
      },
    },
    {
      t: 'tree',
      tree: {
        id: 'tree-spanner-alloydb',
        title: { zh: '關係型 OLTP：AlloyDB、Spanner 定 Cloud SQL？', en: 'Relational OLTP: AlloyDB, Spanner or Cloud SQL?' },
        intro: { zh: '假設已經確定係關係型 deal workload（唔係分析，亦唔係 key-value）。問題次序同[operational database](/gcp/products/operational/)嗰章一致。', en: `Assumes a relational transactional workload (not analytics, not key-value). The question order matches the [operational databases](/gcp/products/operational/) chapter.` },
        root: 'writes',
        nodes: {
          writes: { q: { zh: '兩年後嘅高峰寫入量，一部最大嘅主機頂唔頂得住？', en: 'Will peak writes two years from now fit on one large primary?' }, help: { zh: 'AlloyDB 一個節點最大 288 vCPU。Spanner regional 每個 node 大約每秒 3,500 筆寫入（估算上限）[!fact]。唔知就由而家嘅高峰乘增長率估。', en: `One AlloyDB node goes up to 288 vCPU. A regional Spanner node peaks at roughly 3,500 writes per second (approximate) [!fact]. If unknown, estimate from today's peak times growth.` }, options: [{ label: { zh: '頂得住', en: 'Yes, it fits' }, next: 'rpo' }, { label: { zh: '頂唔住，或者已經 shard 緊', en: 'No, or already sharding' }, next: 'pgdep' }] },
          rpo: { q: { zh: '成個 region 故障嘅時候，可唔可以接受丟失最後幾秒嘅 deal？', en: 'If a whole region fails, can you accept losing the last few seconds of transactions?' }, help: { zh: 'AlloyDB 同 Cloud SQL 嘅跨 region replication 係異步（RPO 大過零）。同一 region 內嘅 zone 故障唔會丟 data。', en: `Cross-region replication in AlloyDB and Cloud SQL is asynchronous (RPO above zero). A zone failure inside one region loses nothing.` }, options: [{ label: { zh: '可以接受', en: 'Acceptable' }, next: 'size' }, { label: { zh: '唔可以，要零損失或者 99.999%', en: 'No: zero loss or 99.999%' }, next: 'pgdep' }] },
          size: { q: { zh: '係咪 MySQL／SQL Server、套裝軟件，或者細到要慳到盡？', en: 'Is it MySQL or SQL Server, a packaged application, or small and cost-sensitive?' }, options: [{ label: { zh: '係', en: 'Yes' }, next: 'cloudsql' }, { label: { zh: '唔係：PostgreSQL，要更多效能或者混合分析', en: 'No: PostgreSQL needing more headroom or mixed analytics' }, next: 'alloydb' }] },
          pgdep: { q: { zh: '應用有幾依賴 PostgreSQL 特有功能（extension、PL/pgSQL、trigger）？', en: 'How deeply does the application depend on PostgreSQL-specific features (extensions, PL/pgSQL, triggers)?' }, options: [{ label: { zh: '好依賴', en: 'Deeply' }, next: 'hard' }, { label: { zh: '唔多，或者係新應用', en: 'Lightly, or it is a new application' }, next: 'geo' }] },
          geo: { q: { zh: '要唔要頂得住成個 region 故障？', en: 'Must it survive the loss of a whole region?' }, options: [{ label: { zh: '唔使，一個 region 三個 zone 就夠', en: 'No, three zones in one region is enough' }, next: 'spanner-regional' }, { label: { zh: '要', en: 'Yes' }, next: 'spanner-multi' }] },
          cloudsql: { result: 'Cloud SQL', why: { zh: '真正嘅 MySQL、PostgreSQL 或者 SQL Server engine，兼容性最高，入門價最低。Enterprise Plus 有 99.99% SLA [!fact]。', en: `The real MySQL, PostgreSQL or SQL Server engine, the highest compatibility and the lowest entry price. Enterprise Plus carries a 99.99% SLA [!fact].` }, caveat: { zh: '寫入唔可以 horizontal scaling；跨 region replica 係異步。', en: `Writes do not scale out; cross-region replicas are asynchronous.` } },
          alloydb: { result: 'AlloyDB', why: { zh: 'PostgreSQL 兼容，99.99% SLA，read pool 最多 20 個節點，memory 內 columnar engine 做營運分析，內置 vector search （ScaNN）[!fact]。Oracle 或者 Postgres 現代化嘅預設選擇。', en: `PostgreSQL-compatible, 99.99% SLA, read pools of up to 20 nodes, an in-memory columnar engine for operational analytics and built-in vector search (ScaNN) [!fact]. The default for Oracle or Postgres modernisation.` }, caveat: { zh: '寫入得一個主機；跨 region secondary cluster 係異步。佢唔係 distributed SQL database。', en: `One write primary; cross-region secondary clusters are asynchronous. It is not a distributed SQL database.` } },
          'spanner-regional': { result: { zh: 'Spanner（regional）', en: 'Spanner (regional)' }, why: { zh: '寫入 horizontal scaling、三個 zone synchronous replication、99.99% SLA、線上擴容、冇維護窗口 [!fact]。Standard edition 100 processing units 大約每月 66 美元起（list price，2026-12-12）。', en: `Horizontal write scaling, synchronous replication across three zones, a 99.99% SLA, online resizing and no maintenance windows [!fact]. Standard edition starts near $66 a month at 100 processing units (list, 2026-12-12).` }, caveat: { zh: '要設計主鍵避免 hotspot；PostgreSQL 介面係方言，唔係完整 PostgreSQL。', en: `Keys must be designed to avoid hotspots; the PostgreSQL interface is a dialect, not full PostgreSQL.` } },
          'spanner-multi': { result: { zh: 'Spanner（multi-region 或 dual-region）', en: 'Spanner (multi-region or dual-region)' }, why: { zh: '跨 region synchronous replication，region 故障零 data 損失，99.999% SLA；需要 Enterprise Plus edition [!fact]。', en: `Synchronous replication across regions, zero data loss on region failure, a 99.999% SLA; requires Enterprise Plus edition [!fact].` }, caveat: { zh: 'Compute 價錢大約係 regional 嘅三倍；遠離 leader region 嘅寫入會慢啲。Dual-region 只喺指定國家提供（列出嘅係澳洲、德國、印度、日本）；ASEAN 要查實際可用嘅配置。', en: `Compute costs roughly three times a regional instance; writers far from the leader region are slower. Dual-region exists only in listed countries (Australia, Germany, India, Japan); check which configurations are actually available for ASEAN.` } },
          hard: { result: { zh: '難題：先量度，再決定', en: 'The hard case: measure before deciding' }, why: { zh: '你需要 Spanner 嘅 scaling 或者零 RPO，但應用好依賴 PostgreSQL。老實嘅做法係做一次評估：邊啲功能要重寫、要幾耐。有時答案係將最熱嘅一兩 張 table （例如 ledger）搬去 Spanner，其餘留喺 AlloyDB。', en: `You need Spanner's scaling or zero RPO, but the application leans heavily on PostgreSQL. The honest move is an assessment: which features need rewriting and how long it takes. Sometimes the answer is to move only the hottest tables (the ledger) to Spanner and keep the rest on AlloyDB.` }, caveat: { zh: '唔好承諾「直接搬過去」。Spanner 文件自己都話 migration「好可能需要一啲重做」[!fact]。', en: `Do not promise a lift-and-shift. Spanner's own documentation says migrations will "likely require some rework" [!fact].` } },
        },
      },
    },

    /* ======================= CASE 3 ======================= */
    { t: 'h', id: 'case-3', text: { zh: '案例 3：你會點樣說服一間 GSI 投資建立 Google Cloud AI practice？', en: 'Case 3: How would you convince a GSI to invest in a Google Cloud AI practice?' } },
    {
      t: 'callout', kind: 'tip', title: { zh: '停一停，自己試兩分鐘', en: 'Pause and try it yourself first (2 minutes)' },
      body: {
        zh: `你自己就係一間 SI 嘅 CEO。如果有個 hyperscaler 嘅 partner manager 叫你請二十個人起一個新 practice，你會問邊三條問題？寫低，然後由對面嗰邊答。`,
        en: `You are the CEO of an SI yourself. If a hyperscaler's partner manager asked you to hire twenty people for a new practice, which three questions would you ask? Write them down, then answer them from the other side of the table.`,
      },
    },
    {
      t: 'interview',
      q: {
        id: 'case-gsi-ai-practice', cat: 'case',
        q: { zh: '你會點樣說服一間 GSI 投資建立 Google Cloud AI practice？', en: 'How would you convince a GSI to invest in a Google Cloud AI practice?' },
        assessing: {
          zh: '你明唔明 partner 係一盤有自己損益表嘅生意：utilization、bench 成本、機會成本。你會唔會將一個大承諾拆成分階段、有檢討點嘅投資。亦睇你引用 Google 嘅數字時夠唔夠老實（邊啲係 Google 委託嘅研究、邊啲並無公開）。',
          en: `Whether you understand that a partner is a business with its own P&L: utilisation, bench cost, opportunity cost. Whether you turn a large commitment into a staged investment with review points. And whether you cite Google's numbers honestly (which are Google-commissioned, which are simply not public).`,
        },
        framework: {
          zh: `1. **企喺 managing partner 嘅位**：佢問三樣嘢：有冇需求？我啲人會唔會 billable？唔成功我蝕幾多？\n2. **需求**：市場數字 + 同行已經點做（承認數字嘅限制）。\n3. **Billable**：唔好叫佢先請人。將一個細 pod 綁喺已經有共同機會嘅指名客戶度。\n4. **下行風險**：Google 公開嘅 partner 資金機制可以分擔售前同 pilot 成本；比例並無公開，唔好作。\n5. **分階段要求**：兩季、一個行業方案、三個客、一個檢討點。\n6. **幾時唔應該投資**：客戶群全 Microsoft、冇 data engineering bench。`,
          en: `1. **Sit in the managing partner's chair**: three questions. Is there demand? Will my people be billable? What do I lose if it fails?\n2. **Demand**: market numbers and what peers have done, with the caveats on those numbers.\n3. **Billability**: do not ask for hiring first. Attach a small pod to named accounts where a joint opportunity already exists.\n4. **Downside**: Google's public partner funding mechanisms can share pre-sales and pilot cost; the percentages are not public, so do not invent them.\n5. **A staged ask**: two quarters, one industry offer, three accounts, one review point.\n6. **When not to invest**: an all-Microsoft client base, no data-engineering bench.`,
        },
        strong: {
          en: `I wouldn't try to convince them with Google's story. I'd build the case in their P&L, and I'd make it a staged investment, not a leap.

A managing partner is asking three questions: is there demand, will my people be billable, and what do I lose if it doesn't work.

On demand: Google Cloud revenue was about 31 billion dollars last quarter, and its share went from 13 to 16 percent in a year on Synergy's numbers. I'd add the caveat that the growth includes chip sales. More relevant to them, their peers have already moved: Accenture announced a thousand-person forward-deployed group for Gemini Enterprise in September. So the question for this firm is whether it wants to be second or fifth in its market.

On billability, the real fear is bench. Industry utilisation averaged 66 percent last year, the lowest SPI has recorded. So I wouldn't ask for fifty certified heads. I'd ask for a pod of six to eight people attached to three named accounts where we already have a joint opportunity, so they bill from the first quarter.

On downside: Google announced a 750-million-dollar partner fund in April that covers pre-sales, proofs of concept and engineers working alongside partners. I can't quote percentages, they're not public, but co-funding the assessment and the pilot changes their bench maths. Google also publishes a study showing up to seven dollars of partner revenue per dollar of consumption. Google commissioned it and it's an "up to" figure, so I'd build our own number from their rate card instead.

My ask would be two quarters: one industry offer built on their own IP, three accounts, a joint pipeline target, and a go or no-go review at six months against numbers we agree today.

And I'd be honest: if their clients are all Microsoft-standardised and they have no data-engineering bench, an AI practice on Google is the wrong first move. I'd start with data platform work, or not start.`,
          zh: `我唔會用 Google 嘅故事去說服佢。我會喺佢嘅損益表入面建立個理據，而且將佢變成分階段嘅投資，唔係一次過跳落去。

一個 managing partner 問緊三條問題：有冇需求、我啲人會唔會 billable、唔成功我蝕幾多。

需求方面：Google Cloud 上季收入大約 310 億美元，按 Synergy 嘅數字，市佔一年內由 13% 升到 16%。我會補充一句：增長包括晶片 sales。對佢更相關嘅係，同行已經郁咗：Accenture 九月宣佈為 Gemini Enterprise 成立一千人嘅 forward-deployed 團隊。所以呢間公司要答嘅係，佢想喺自己個市場排第二定第五。

Billable 方面，真正嘅恐懼係 bench。行業 utilization 上年平均 66%，係 SPI 有紀錄以嚟最低。所以我唔會要求五十個有認證嘅人。我會要求一個六至八人嘅 pod，綁喺三個我哋已經有共同機會嘅指名客戶度，等佢哋第一季就開始計時收費。

下行風險方面：Google 四月宣佈咗一個 7.5 億美元嘅 partner 基金，涵蓋售前、proof of concept 同埋同 partner 一齊做嘢嘅工程師。比例我講唔出，因為冇公開，但評估同 pilot 有人分擔成本，佢嘅 bench 數就唔同。Google 亦有發表一份研究，話每一元 consumption 最多帶嚟七元 partner 收入。嗰份係 Google 委託嘅，而且係「最多」，所以我寧願用佢自己嘅 rate card 計返我哋自己個數。

我嘅要求係兩季：一個用佢自己 IP 砌嘅行業方案、三個客、一個共同 pipeline 目標，同埋六個月後按今日講好嘅數字做一次 go／no-go 檢討。

我亦會老實講：如果佢嘅客全部係 Microsoft 標準化，而佢又冇 data engineering 嘅 bench，喺 Google 上面起 AI practice 係錯嘅第一步。我會由 data platform 工作開始，或者唔開始。`,
        },
        weak: {
          en: `I would start by showing them the size of the opportunity. Google Cloud is the fastest-growing hyperscaler, growing over a hundred percent, and Gemini is the leading AI model, so there is huge demand from customers. Partners make seven dollars for every dollar of Google Cloud consumption, so the ROI is very clear. I'd explain the benefits of the partner programme, the funding that is available and the support from our team, and I'd ask them to commit to a business plan with certification targets, say fifty certified engineers in the first year, so they can reach the top partner tier. I'd also set up executive sponsorship to show our commitment.`,
          why: {
            zh: `- 全部由 Google 嘅角度講。Partner 最大嘅問題（bench 邊個揹）冇答。\n- 「每一元賺七元」當成事實講。原文係「最多 7.05 美元」、三年期、覆蓋全生命週期嘅 partner，而且係 Google 委託嘅研究 [!fact]。Managing partner 一追問就穿。\n- 103% 增長冇講包括 TPU 硬件 sales [!fact]。\n- 先要求五十個認證，即係叫 partner 先投資、後有生意。次序倒轉咗。\n- 冇分階段、冇檢討點、冇講幾時唔應該做。`,
            en: `- Everything is told from Google's side. The partner's biggest question (who carries the bench) goes unanswered.\n- "Seven dollars per dollar" is stated as fact. The source says "up to $7.05", over three years, for partners covering the full lifecycle, in a Google-commissioned study [!fact]. A managing partner will puncture it with one follow-up.\n- The 103% growth figure is quoted without noting it includes TPU hardware sales [!fact].\n- Asking for fifty certifications first means the partner invests before there is business. The order is backwards.\n- No stages, no review point, no statement of when not to do it.`,
          },
        },
        followups: [
          { zh: '佢話：「我喺 Azure 嘅 practice 有 40% gross margin。點解要搬人去一個新 practice？」', en: `They say: "My Azure practice runs at 40% gross margin. Why would I move people to a new one?"` },
          { zh: '如果三個指名客戶入面兩個喺第一季就跌咗出 pipeline，你點做？', en: `If two of the three named accounts drop out of the pipeline in the first quarter, what do you do?` },
          { zh: '你點樣令 Google 嘅 field seller 真係帶呢個 partner 入佢哋嘅客？', en: `How do you make Google's field sellers actually bring this partner into their accounts?` },
          { zh: '一間 AI-native boutique 同一間 GSI，你嘅說法有咩唔同？', en: `How does your pitch differ for an AI-native boutique versus a GSI?` },
          { zh: '客人要 fixed-price outcome。你點樣幫 partner 處理個風險？', en: `Clients want fixed-price outcomes. How do you help the partner manage that risk?` },
        ],
      },
    },
    {
      t: 'scenario',
      s: {
        id: 'scn-gsi-managing-partner',
        title: { zh: '角色扮演：GSI managing partner 嘅三個反駁', en: 'Role-play: three objections from a GSI managing partner' },
        context: {
          zh: '你同一間 region GSI 嘅東南亞 managing partner 開會。佢間公司有一個好賺錢嘅 Azure data practice，Google Cloud 方面得十幾個工程師。你想佢起一個 Google Cloud AI practice。以下所有數字係示意 [!illus]。',
          en: `You are meeting the Southeast Asia managing partner of a regional GSI. The firm has a profitable Azure data practice and only a dozen or so Google Cloud engineers. You want a Google Cloud AI practice. All numbers below are illustrative [!illus].`,
        },
        facts: [
          { k: { zh: 'Azure practice', en: 'Azure practice' }, v: { zh: '180 人，utilization 78%', en: '180 people, 78% utilisation' } },
          { k: { zh: 'Google Cloud 團隊', en: 'Google Cloud team' }, v: { zh: '14 人，utilization 61%', en: '14 people, 61% utilisation' } },
          { k: { zh: '共同機會', en: 'Joint opportunities' }, v: { zh: '3 個指名客戶（2 個銀行、1 個零售）', en: '3 named accounts (2 banks, 1 retailer)' } },
          { k: { zh: '佢最擔心', en: 'Main worry' }, v: { zh: 'Bench 成本', en: 'Bench cost' } },
        ],
        steps: [
          {
            prompt: { zh: '佢開口就話：「上次你哋叫我投資，我請咗八個人，結果你哋嘅 seller 帶咗第二間 partner 入個客。我點解要再信？」', en: `He opens with: "Last time you asked me to invest, I hired eight people, and then your seller brought another partner into the account. Why should I trust this again?"` },
            options: [
              { label: { zh: '「嗰次係個別 seller 嘅決定，唔代表公司立場。今次唔同。」', en: `"That was one seller's decision and not our position. This time is different."` }, score: 0, feedback: { zh: '你冇承認佢嘅損失，又俾咗一個冇機制支持嘅保證。佢聽過呢句。', en: `You did not acknowledge his loss, and you gave an assurance with no mechanism behind it. He has heard this sentence before.` } },
              { label: { zh: '「你講得啱，嗰次你揹咗成本。我想了解發生咩事，然後講今次我會點樣喺開始之前，同 field 一齊將三個客寫低。」', en: `"You're right, and you carried the cost. I'd like to understand what happened, and then tell you how this time I'd get the three accounts written down with the field team before anything starts."` }, score: 2, feedback: { zh: '先承認，再問事實，然後俾一個可以驗證嘅機制（開始之前就同 field 對齊指名客戶）。你冇承諾你控制唔到嘅嘢。', en: `Concede, ask for the facts, then offer a checkable mechanism (named accounts aligned with the field before the start). You promised nothing outside your control.` } },
              { label: { zh: '「我可以保證以後你喺呢三個客有獨家。」', en: `"I can guarantee you exclusivity on these three accounts from now on."` }, score: 0, feedback: { zh: '你好可能冇權俾獨家，客人亦有權自己揀 partner。一個守唔住嘅承諾比冇承諾更差。', en: `You probably cannot grant exclusivity, and the customer is free to choose its partner. A promise you cannot keep is worse than none.` } },
            ],
          },
          {
            prompt: { zh: '佢話：「好。但係我 Azure 嗰邊每個人都 billable。你要我抽人出嚟，utilization 會跌。個數點計？」', en: `He says: "Fine. But on the Azure side everyone is billable. You want me to pull people out and my utilisation drops. Show me the maths."` },
            options: [
              { label: { zh: '講市場數字：Google Cloud 增長一倍，AI 需求好大，早入場有優勢。', en: `Quote the market: Google Cloud doubled, AI demand is enormous, early movers win.` }, score: 0, feedback: { zh: '佢問嘅係自己嘅 utilization，你答咗 Google 嘅增長。呢個就係「唔明 partner 經濟」嘅訊號。', en: `He asked about his utilisation and you answered with Google's growth. That is the signal of not understanding partner economics.` } },
              { label: { zh: '「唔使抽 Azure 嘅人。由你而家 61% utilization 嗰 14 個人開始：揀六至八個綁喺三個客度，評估同 pilot 嘅部分成本我會申請 partner 資金。我哋一齊計：要幾多個 billable 日先打和。」', en: `"Don't pull anyone from Azure. Start with the fourteen people at 61% utilisation: attach six to eight of them to the three accounts, and I'll apply for partner funding toward the assessment and pilot. Let's work out together how many billable days it takes to break even."` }, score: 2, feedback: { zh: '你用咗佢自己嘅閒置產能（唔使新請人），將投資綁喺真實機會，並且提議一齊計打和點。資金你講「會申請」而唔係「保證有」，因為審批規則你控制唔到。', en: `You used his own idle capacity (no new hires), tied the investment to real opportunities and offered to compute break-even together. On funding you said "apply for", not "guarantee", because approval is not yours to control.` } },
              { label: { zh: '「Google 會全數 funding 你頭兩季嘅 bench 成本。」', en: `"Google will fully fund your bench cost for the first two quarters."` }, score: 0, feedback: { zh: '公開嘅資金機制係 funding partner delivery 嘅評估、workshop 同 POC，比例並無公開 [!fact]。承諾全數 funding bench 係作出嚟嘅。', en: `The public funding mechanisms pay for partner-delivered assessments, workshops and POCs, and the percentages are not public [!fact]. A promise to fund the bench in full is invented.` } },
            ],
          },
          {
            prompt: { zh: '佢最後話：「就算咁，六個月後如果冇生意，我點算？」', en: `Finally: "Even so, what happens if there's no business after six months?"` },
            options: [
              { label: { zh: '「唔會嘅，需求好強。」', en: `"That won't happen; demand is strong."` }, score: 0, feedback: { zh: '否認風險唔會令佢安心。佢想知嘅係下行情況有冇計劃。', en: `Denying the risk does not reassure him. He wants to know there is a plan for the downside.` } },
              { label: { zh: '「咁我哋今日就寫低檢討條件：六個月後如果三個客入面冇一個簽 SOW，我哋就停，你啲人返去原來嘅 practice，我亦唔會再要求你加人。」', en: `"Then let's write the review condition today: if none of the three accounts has a signed SOW at six months, we stop, your people go back to their practice, and I won't ask you to add headcount."` }, score: 2, feedback: { zh: '事先講好停損條件，令個投資變成有上限嘅實驗。呢個亦顯示你對自己個計劃有紀律。', en: `Agreeing the kill criterion in advance turns the investment into a capped experiment. It also shows discipline about your own plan.` } },
              { label: { zh: '「到時我哋再傾，睇吓可以點幫你。」', en: `"We'll talk then and see how we can help."` }, score: 1, feedback: { zh: '態度友善，但冇條件、冇日期。到時雙方對「成功」嘅理解會唔同。', en: `Friendly, but no condition and no date. At six months the two sides will disagree on what success meant.` } },
            ],
          },
        ],
        debrief: {
          zh: '三個回合嘅共通點：先承認對方嘅損失或者擔心；用佢嘅數字（utilization、bench）講嘢；只承諾你控制到嘅嘢；事先寫低檢討條件。呢個同你自己做 SI 老闆時想聽到嘅嘢一樣。',
          en: `The pattern across all three turns: acknowledge the loss or the worry; speak in his numbers (utilisation, bench); promise only what you control; write the review condition down in advance. It is what you would want to hear as an SI owner yourself.`,
        },
      },
    },

    /* ======================= CASE 4 ======================= */
    { t: 'h', id: 'case-4', text: { zh: '案例 4：點解企業 AI pilot 經常上唔到 production？', en: 'Case 4: Why do enterprise AI pilots frequently fail to reach production?' } },
    {
      t: 'callout', kind: 'tip', title: { zh: '停一停，自己試兩分鐘', en: 'Pause and try it yourself first (2 minutes)' },
      body: {
        zh: `你自己 delivery 過 AI 應用。寫低：\n1. 你見過嘅 pilot 死因，按發生喺 pilot 開始之前定之後分類。\n2. 邊一個係最大嘅。\n3. 如果你管住 pilot 嘅資金，你會改邊一條規則。`,
        en: `You have shipped AI applications yourself. Write down:\n1. The causes of death you have seen, sorted by whether they were set before or after the pilot started.\n2. Which one is the largest.\n3. If you controlled pilot funding, which one rule you would change.`,
      },
    },
    {
      t: 'interview',
      q: {
        id: 'case-pilots-fail', cat: 'case',
        q: { zh: '點解企業 AI pilot 經常上唔到 production？', en: 'Why do enterprise AI pilots frequently fail to reach production?' },
        assessing: {
          zh: '你識唔識分原因嘅層次（唔係 model，而係 data、ownership、production 要求、採用、資金誘因）；引用統計數字時夠唔夠小心；最重要係你會唔會由診斷去到你自己會改嘅機制。呢條題直接對應 JD 第四項。',
          en: `Whether you can layer the causes (not the model, but data, ownership, production requirements, adoption and funding incentives); whether you handle statistics with care; and above all whether you move from diagnosis to the mechanism you yourself would change. This maps directly to the fourth JD qualification.`,
        },
        framework: {
          zh: `1. **結論先行**：主要唔係 model；原因喺 pilot 開始之前已經種低。\n2. **數字要帶限制**：MIT 嘅 95% 有爭議；方向一致。\n3. **五個原因**：冇業務負責人同 baseline；data 未就緒；production 要求遲咗出現；流程同採用；資金同誘因。\n4. **我會改乜**：改入場條件，唔係事後救火。\n5. **trade-off**：pilot 數目短期會跌；留少量預算做純探索。\n6. **metric**：leading 同 lagging 各一個。`,
          en: `1. **Answer first**: mostly not the model; the causes are set before the pilot starts.\n2. **Numbers with caveats**: MIT's 95% is disputed; the direction is consistent.\n3. **Five causes**: no business owner or baseline; data not ready; production requirements arrive late; workflow and adoption; funding and incentives.\n4. **What I would change**: the entry conditions, not a rescue afterwards.\n5. **Trade-off**: fewer pilots in the short term; keep a small budget for pure exploration.\n6. **Metrics**: one leading, one lagging.`,
        },
        strong: {
          en: `Mostly not because of the model. Pilots fail for reasons that are set before the pilot starts, and I'd group them into five.

A word on the numbers first. The MIT figure of 95 percent is widely quoted but its method is disputed. Gartner predicted that over 40 percent of agentic projects will be cancelled by the end of 2027, and in McKinsey's survey only about four in ten companies report any profit impact. So the exact percentage is contested, but the direction is consistent.

The five causes. One: no business owner and no baseline. The pilot proves the thing works, not that it's worth paying for. Two: data. The pilot ran on a clean extract; production needs current, governed data with permissions and lineage. That's why I think of AI as a data platform problem. Three: production requirements arrive late. Security review, evaluation, agent identity, cost per transaction at scale. Four: workflow. The tool sits outside the process people actually use, so adoption stalls. Five: funding and incentives. The pilot was paid from an innovation budget, there's no production budget line, and the partner was paid to finish a pilot, not to reach an outcome.

What I'd change as a partner manager is the entry condition, not the rescue. No funded pilot without four things in writing: a named business owner, a baseline with a success threshold, the production path, meaning data sources, security review and budget, and an evaluation set. And I'd tie part of the partner's funding to a production or consumption milestone, not to pilot completion.

The trade-off is that the number of pilots goes down, and some sellers won't like that. Some exploration is also legitimately worth doing without a production path, so I'd keep a small, clearly labelled budget for it.

I'd watch one leading indicator, pilots with signed success criteria, and one lagging one, conversion to production within six months.`,
          zh: `主要唔係因為 model。Pilot 失敗嘅原因喺開始之前已經種低，我會分成五個。

先講數字。MIT 嗰個 95% 好多人引用，但佢嘅方法有爭議。Gartner 預測超過四成嘅 agentic 項目會喺 2027 年底前取消；McKinsey 嘅調查入面，只有大約四成公司話有任何利潤影響。所以確實百分比有爭議，但方向一致。

五個原因。一：冇業務負責人，冇 baseline。Pilot 證明咗件嘢行得通，冇證明佢值得俾錢。二：data。Pilot 用嘅係一份乾淨嘅抽樣；production 要嘅係最新、有 governance、有 permission 同 lineage 嘅 data。所以我當 AI 係一個 data platform 問題。三：production 要求遲咗出現。security 審查、評估、agent identity、規模化之後每筆 deal 嘅成本。四：工作流程。個工具喺大家實際用嘅流程之外，所以冇人用。五：資金同誘因。Pilot 係用創新預算俾錢，冇 production 嘅預算項目，而 partner 收錢係為咗完成 pilot，唔係為咗達到成果。

作為 partner manager，我會改嘅係入場條件，唔係事後補救。冇四樣書面嘢就唔 funding pilot：一個指名嘅業務負責人、一個 baseline 連成功門檻、production 路徑（即係 data 來源、security 審查同預算）、同一套評估集。而且我會將 partner 部分資金綁喺 production 或者 consumption milestone，唔係綁喺 pilot 完成。

代價係 pilot 數目會跌，有啲 seller 唔會鍾意。有啲探索就算冇 production 路徑都值得做，所以我會留一小筆標明用途嘅預算。

我會睇一個 leading metric：有簽署 success criteria 嘅 pilot 數目；同一個 lagging metric：六個月內轉 production 嘅比率。`,
        },
        weak: {
          en: `Ninety-five percent of AI pilots fail according to MIT, and I think there are several reasons. The technology is still immature and models hallucinate, so enterprises can't trust them for production. There is also a shortage of AI talent, and many companies don't have a clear AI strategy or enough executive sponsorship. Data quality is another big issue, and so is change management. To fix this, companies need a clear AI strategy, strong governance and the right partner. Google Cloud can help with the Gemini platform, which provides enterprise-grade security and governance, and with our partner ecosystem that has the skills to take pilots to production.`,
          why: {
            zh: `- 95% 當成事實引用，冇講佢有爭議同點樣定義「失敗」[!fact]。\n- 將「model 未成熟」放第一位。多個來源指向嘅係 data、流程整合同價值不明，唔係 model quality [!fact]。\n- 原因係一張平鋪嘅清單，冇分輕重，冇講邊個喺 pilot 開始之前已經決定咗。\n- 解決方法係口號（「清晰策略、強 governance、啱嘅 partner」）再加一句產品推銷。\n- 完全冇講**你**會改乜，而呢個職位正正管住 pilot 資金同 partner 誘因。`,
            en: `- Quotes 95% as fact, with no mention that it is disputed or how "failure" was defined [!fact].\n- Puts "immature models" first. Several sources point to data, workflow integration and unclear value, not model quality [!fact].\n- The causes are a flat list with no weighting and no sense of which are decided before the pilot starts.\n- The fix is slogans ("clear strategy, strong governance, the right partner") followed by a product pitch.\n- Nothing about what **you** would change, although this role governs pilot funding and partner incentives.`,
          },
        },
        followups: [
          { zh: '一個 seller 話：「你啲入場條件會殺死我嘅 pipeline。」你點答？', en: `A seller says: "Your entry conditions will kill my pipeline." How do you answer?` },
          { zh: '個客冇 baseline data。你會唔會仲 funding 個 pilot？', en: `The customer has no baseline data. Would you still fund the pilot?` },
          { zh: '你點樣定義「production」？有五個 user 算唔算？', en: `How do you define "production"? Do five users count?` },
          { zh: 'Agent 嘅 production 要求同傳統 ML model 有咩唔同？', en: `How do production requirements for an agent differ from those for a traditional ML model?` },
          { zh: '如果 partner delivery 得差，但個客好重要，你點處理？', en: `If the partner delivers poorly but the customer is strategic, what do you do?` },
        ],
      },
    },
    {
      t: 'matrix',
      m: {
        title: { zh: '由死因到入場關卡', en: 'From cause of death to entry gate' },
        cols: [{ zh: '根本原因', en: 'Root cause' }, { zh: 'Pilot 期間見到嘅徵狀', en: 'Symptom during the pilot' }, { zh: '開始之前要有嘅嘢', en: 'What must exist before the start' }, { zh: '邊個負責', en: 'Owner' }],
        rows: [
          { head: { zh: '冇業務負責人同 baseline', en: 'No business owner or baseline' }, cells: [{ zh: 'Demo 好靚，但冇人講得出慳咗幾多', en: `A good demo, and nobody can say what it saved` }, { zh: '指名嘅業務負責人；一個 baseline 數字同成功門檻', en: `A named business owner; a baseline number and a success threshold` }, { zh: '客戶業務部門', en: `Customer line of business` }] },
          { head: { zh: 'Data 未就緒', en: 'Data not ready' }, cells: [{ zh: '用一份手動抽出嚟嘅 CSV；一接真 data，準確度就跌', en: `Runs on a hand-made extract; accuracy drops on live data` }, { zh: '列明 production data 來源、更新頻率、permission 同負責人', en: `Named production sources, refresh rate, permissions and data owner` }, { zh: '客戶 CDO + partner', en: `Customer CDO and partner` }] },
          { head: { zh: 'Production 要求遲咗出現', en: 'Production requirements arrive late' }, cells: [{ zh: 'Pilot 完咗先發現要做 security 審查同 data residency 審批', en: `Security review and residency approval discovered after the pilot ends` }, { zh: 'Security 同 compliance 清單；評估集；規模化之後嘅成本估算', en: `Security and compliance checklist; an evaluation set; a cost estimate at scale` }, { zh: '客戶 CISO + Google customer engineer', en: `Customer CISO and Google customer engineer` }] },
          { head: { zh: '流程同採用', en: 'Workflow and adoption' }, cells: [{ zh: 'User 要離開原本嘅系統先用到；usage 兩個星期後跌', en: `Users leave their normal system to use it; usage fades after two weeks` }, { zh: '嵌入邊個現有流程；邊個負責培訓同改流程', en: `Which existing workflow it sits in; who owns training and process change` }, { zh: 'Partner（變革管理）', en: `Partner (change management)` }] },
          { head: { zh: '資金同誘因', en: 'Funding and incentives' }, cells: [{ zh: 'Pilot 完成，partner 收錢，冇人申請 production 預算', en: `Pilot completes, partner is paid, nobody requests a production budget` }, { zh: '已確認嘅 production 預算項目；部分資金綁喺 production milestone', en: `A confirmed production budget line; part of funding tied to a production milestone` }, { zh: '你（partner manager）+ 客戶財務', en: `You (partner manager) and customer finance` }] },
        ],
        caption: { zh: '原因歸納自 MIT NANDA、Gartner 同 McKinsey 嘅公開報告 [!fact]；關卡設計係一般做法 [!conv]，唔係 Google 嘅官方流程。', en: `Causes are synthesised from public MIT NANDA, Gartner and McKinsey reports [!fact]; the gate design is general practice [!conv], not an official Google process.` },
      },
    },

    /* ======================= CASE 5 ======================= */
    { t: 'h', id: 'case-5', text: { zh: '案例 5：你會點樣增加 Google Cloud 喺 ASEAN 嘅 consumption？', en: 'Case 5: How would you increase Google Cloud consumption across ASEAN?' } },
    {
      t: 'callout', kind: 'tip', title: { zh: '停一停，自己試兩分鐘', en: 'Pause and try it yourself first (2 minutes)' },
      body: {
        zh: `寫低：\n1. Consumption 嘅公式（三個相乘嘅因素）。\n2. 你認為 ASEAN 而家卡喺邊個因素，點解。\n3. 三個押注，每個一句。\n4. 你**唔**會做嘅一件事。`,
        en: `Write down:\n1. The formula for consumption (three factors multiplied).\n2. Which factor you think is binding in ASEAN today, and why.\n3. Three bets, one sentence each.\n4. One thing you would **not** do.`,
      },
    },
    {
      t: 'interview',
      q: {
        id: 'case-asean-consumption', cat: 'case',
        q: { zh: '你會點樣增加 Google Cloud 喺 ASEAN 嘅 consumption？', en: 'How would you increase Google Cloud consumption across ASEAN?' },
        assessing: {
          zh: '你會唔會先拆結構（driver tree）再講方案；識唔識 ASEAN 唔係一個市場（region 分佈、監管、客戶類型都唔同）；敢唔敢揀三樣而放棄其他；同埋你用乜 metric 證明有效。亦睇你會唔會承認冇公開嘅國家級市佔 data。',
          en: `Whether you structure first (a driver tree) and propose second; whether you know ASEAN is not one market (regions, regulation and customer types differ); whether you choose three things and drop the rest; and which metrics prove it worked. Also whether you admit there is no public country-level share data.`,
        },
        framework: {
          zh: `1. **定義**：consumption 係 usage 收入；簽約唔等於 consumption。\n2. **Driver tree**：活躍客戶數 × 每客 production workload 數 × 每個 workload 嘅 usage。\n3. **分段**：按限制分三組國家，唔係逐個國家講。\n4. **搵出 bottleneck**：我嘅假設係 delivery 能力（partner 人手）多過需求。\n5. **三個押注**，每個對應一個分支。\n6. **metric + 風險 + 唔做乜**，同埋講明邊啲係要入職後用內部 data 驗證嘅假設。`,
          en: `1. **Define**: consumption is usage revenue; a signed contract is not consumption.\n2. **Driver tree**: active customers × production workloads per customer × usage per workload.\n3. **Segment**: three groups of countries by constraint, not country by country.\n4. **Find the bottleneck**: my hypothesis is delivery capacity (partner people) more than demand.\n5. **Three bets**, each on one branch.\n6. **Metrics, risks, what I will not do**, and which parts are hypotheses to validate with internal data after joining.`,
        },
        strong: {
          en: `I'd make three bets, and I'd judge them on production workloads, not on pipeline.

Let me structure it. Consumption is the number of active customers, times production workloads per customer, times usage per workload. My hypothesis, and I'd validate it with internal data in the first thirty days, is that in ASEAN the binding constraint is the middle term: getting workloads into production, which is limited by partner delivery capacity more than by demand.

ASEAN isn't one market, so I'd segment by constraint. Singapore is mature and the fight is against AWS and Microsoft incumbency. Indonesia and Thailand have in-country Google regions, Bangkok opened in January 2026, so regulated industries can now keep data local. In Vietnam, the Philippines and Malaysia I wouldn't assume a local region today, so I'd focus on digital natives and less regulated workloads.

Bet one: financial-services data modernisation in Indonesia and Thailand, with two or three partners who have regulatory credibility. Residency opens the door, BigQuery and governance land first, AI follows. BIDV in Vietnam is a reference: delivered with Cloud Ace in seven months against a twelve-month plan.

Bet two: convert the pilots we already have. I'd move funding from starting new pilots to production sprints on stalled ones. It's the fastest consumption because the customer already exists.

Bet three: grow usage in existing BigQuery customers and digital natives by putting AI on the data they already hold. The right partners there are AI-native boutiques, not the large integrators.

For metrics: the leading ones are pilots with signed success criteria and certified delivery people at the priority partners. The lagging ones are production workloads and consumption at six and twelve months.

The main risk is partner capacity: the same five partners show up in every deal. And what I would not do is spread the budget evenly across six countries. One caveat: I've found no public country-level share data for ASEAN, so the segmentation is a hypothesis until I see the real numbers.`,
          zh: `我會落三注，而且用 production workload 去衡量，唔係用 pipeline。

等我拆一拆。Consumption 等於活躍客戶數，乘以每個客嘅 production workload 數，乘以每個 workload 嘅 usage。我嘅假設係（入職頭三十日我會用內部 data 驗證）：喺 ASEAN，卡住嘅係中間嗰項，即係將 workload 推上 production，而限制佢嘅主要係 partner 嘅 delivery 能力，多過需求。

ASEAN 唔係一個市場，所以我會按限制分段。新加坡成熟，competitor 係 AWS 同 Microsoft 嘅既有地位。印尼同泰國有本地嘅 Google region，曼谷喺 2026 年 1 月開，所以受監管行業而家可以將 data 留喺本地。越南、菲律賓同馬來西亞，我今日唔會假設有本地 region，所以我會集中喺 digital native 同監管較少嘅 workload。

第一注：喺印尼同泰國做金融服務嘅 data 現代化，搵兩至三間有監管信譽嘅 partner。data residency 開門，BigQuery 同 governance 先落地，AI 跟住嚟。越南嘅 BIDV 係一個參考：同 Cloud Ace 一齊，七個月 delivery，原定十二個月。

第二注：將已經有嘅 pilot 轉成 production。我會將資金由開新 pilot 調去為卡住嘅 pilot 做 production sprint。呢個係最快嘅 consumption，因為個客已經存在。

第三注：喺現有 BigQuery 客同 digital native 度增加 usage，方法係喺佢哋已經有嘅 data 上面加 AI。呢度啱用嘅 partner 係 AI-native boutique，唔係大型 integrator。

metric 方面：leading 係有簽署 success criteria 嘅 pilot 數目，同重點 partner 嘅認證 delivery 人員數目。Lagging 係 production workload 數目，同六個月、十二個月嘅 consumption。

最大風險係 partner 能力：每個 deal 都係嗰五間 partner。而我唔會做嘅係將預算平均分落六個國家。一個限制：我搵唔到 ASEAN 國家級嘅公開市佔 data，所以個分段喺我見到真實數字之前都係假設。`,
        },
        weak: {
          en: `ASEAN is a huge opportunity with over 600 million people and a fast-growing digital economy. To increase consumption I would focus on several areas. First, recruit more partners in every country and increase the number of certifications. Second, run more marketing events and workshops to generate pipeline, especially around generative AI, because every customer is interested in AI. Third, work closely with the field sales team on the top accounts. Fourth, leverage our GSI partners such as Accenture and Deloitte. Fifth, focus on key industries such as financial services, retail, telecom and the public sector. I'd track pipeline and certifications every quarter to make sure we're on target.`,
          why: {
            zh: `- 由人口同「機會好大」開始，冇定義 consumption，冇拆 driver。\n- 五個「重點」即係冇重點；每個國家、每個行業都做。\n- 活動 metric （partner 數、認證數、活動數、pipeline）全部係 input。Pipeline 唔等於 consumption。\n- 冇講 bottleneck 喺邊。如果問題係 pilot 上唔到 production，加多啲 workshop 只會製造更多卡住嘅 pilot。\n- 冇提 region 分佈同監管，而呢啲決定咗邊個國家可以做受監管嘅 workload。\n- 冇風險、冇 trade-off、冇假設。`,
            en: `- Opens with population and "huge opportunity"; never defines consumption or breaks down the drivers.\n- Five "focus areas" is no focus: every country and every industry.\n- The metrics (partners, certifications, events, pipeline) are all inputs. Pipeline is not consumption.\n- No view on the bottleneck. If pilots are not reaching production, more workshops only create more stalled pilots.\n- No mention of where regions exist or of regulation, which decide where regulated workloads can run at all.\n- No risks, no trade-offs, no stated assumptions.`,
          },
        },
        followups: [
          { zh: '如果內部 data 顯示 bottleneck 其實係需求，唔係 delivery 能力，你嘅三注會點變？', en: `If internal data shows the bottleneck is demand rather than delivery capacity, how do your three bets change?` },
          { zh: '點解唔由新加坡開始？最大嘅客都喺嗰度。', en: `Why not start with Singapore? The largest customers are there.` },
          { zh: '印尼嘅銀行話 regulator 未批。你同 partner 可以做啲乜？', en: `An Indonesian bank says its regulator has not approved. What can you and the partner do?` },
          { zh: '你點樣喺十二個月內增加 partner 嘅 delivery 能力？', en: `How would you increase partner delivery capacity within twelve months?` },
          { zh: '你點樣分辨 partner-sourced 同 partner-influenced 嘅 consumption？點解重要？', en: `How do you separate partner-sourced from partner-influenced consumption, and why does it matter?` },
        ],
      },
    },
    {
      t: 'flow',
      d: {
        title: { zh: 'ASEAN consumption 嘅 driver tree', en: 'Driver tree for ASEAN consumption' },
        cols: [
          { label: { zh: '結果', en: 'Outcome' }, nodes: [
            { id: 'cons', label: 'Consumption', sub: { zh: 'Usage 收入', en: 'usage revenue' }, kind: 'app', note: { zh: 'Consumption = 活躍客戶數 × 每客 production workload 數 × 每個 workload 嘅 usage。簽咗約但未用，唔計。', en: `Consumption = active customers × production workloads per customer × usage per workload. A signed commitment that is not used does not count.` } },
          ] },
          { label: { zh: '因素', en: 'Drivers' }, nodes: [
            { id: 'cust', label: { zh: '活躍客戶數', en: 'Active customers' }, kind: 'source', note: { zh: '新客。見效最慢：企業 sales 週期以季計。', en: `New logos. Slowest to pay back: enterprise cycles run in quarters.` } },
            { id: 'wl', label: { zh: '每客 workload', en: 'Workloads / customer' }, sub: { zh: '上到 production', en: 'in production' }, kind: 'transform', note: { zh: '假設嘅 bottleneck [!assume]：pilot 轉 production。受 partner delivery 能力同入場條件限制。', en: `The hypothesised bottleneck [!assume]: pilot-to-production conversion, limited by partner delivery capacity and entry conditions.` } },
            { id: 'use', label: { zh: '每個 workload usage', en: 'Usage / workload' }, kind: 'analytics', note: { zh: '現有 data 上面加 AI、加 user、加 data source。客人已經存在，所以見效快。', en: `AI on existing data, more users, more sources. The customer already exists, so this pays back fast.` } },
          ] },
          { label: { zh: '槓桿', en: 'Levers' }, nodes: [
            { id: 'l1', label: { zh: '本地 region', en: 'Local regions' }, sub: { zh: 'Data residency', en: 'data residency' }, kind: 'gov', note: { zh: '雅加達同曼谷（2026 年 1 月開）有 region；馬來西亞已宣佈但未確認 cloud region 啟用日期 [!fact]。', en: `Jakarta and Bangkok (opened January 2026) have regions; Malaysia is announced with no confirmed cloud-region launch date [!fact].` } },
            { id: 'l2', label: { zh: 'Partner delivery 力', en: 'Partner capacity' }, kind: 'ingest', note: { zh: '識做 data platform 同 production AI 嘅人數。認證人數係代理 metric，唔係能力本身。', en: `People who can deliver a data platform and production AI. Certifications are a proxy, not the capability itself.` } },
            { id: 'l3', label: { zh: '入場條件', en: 'Entry conditions' }, sub: { zh: 'pilot 關卡', en: 'pilot gates' }, kind: 'gov', note: { zh: '有業務負責人、baseline、production 路徑先 funding。見[案例 4](/gcp/interview/cases/)。', en: `Fund only with a business owner, a baseline and a production path. See [case 4](/gcp/interview/cases/).` } },
            { id: 'l4', label: { zh: 'Data 上面嘅 AI', en: 'AI on the data' }, kind: 'ai', note: { zh: 'BigQuery 入面嘅 Gemini、data agent、Gemini Enterprise 接現有 data。', en: `Gemini inside BigQuery, data agents, Gemini Enterprise connected to existing data.` } },
          ] },
          { label: { zh: '三注', en: 'Three bets' }, nodes: [
            { id: 'b1', label: { zh: '1 FSI 現代化', en: '1 FSI modernisation' }, sub: { zh: '印尼、泰國', en: 'ID, TH' }, kind: 'store', note: { zh: '推動「活躍客戶數」同「每客 workload」。見效 9 至 18 個月 [!assume]。', en: `Moves active customers and workloads per customer. Pays back in 9 to 18 months [!assume].` } },
            { id: 'b2', label: { zh: '2 Pilot 轉 production', en: '2 Pilot to production' }, kind: 'store', note: { zh: '推動「每客 workload」。最快：3 至 6 個月 [!assume]。', en: `Moves workloads per customer. Fastest: 3 to 6 months [!assume].` } },
            { id: 'b3', label: { zh: '3 現有客加 AI', en: '3 AI in the base' }, sub: { zh: 'digital native', en: 'digital natives' }, kind: 'store', note: { zh: '推動「每個 workload usage」。Partner 係 AI-native boutique。', en: `Moves usage per workload. The partners are AI-native boutiques.` } },
          ] },
        ],
        edges: [
          { from: 'cust', to: 'cons' }, { from: 'wl', to: 'cons' }, { from: 'use', to: 'cons' },
          { from: 'l1', to: 'cust' }, { from: 'l2', to: 'wl' }, { from: 'l3', to: 'wl' }, { from: 'l4', to: 'use' },
          { from: 'b1', to: 'l1' }, { from: 'b1', to: 'l2', dashed: true }, { from: 'b2', to: 'l3' }, { from: 'b2', to: 'l2', dashed: true }, { from: 'b3', to: 'l4' },
        ],
        caption: { zh: '由右向左讀：每一注推動一個槓桿，槓桿推動一個因素。虛線係次要影響。bottleneck 嘅位置同見效時間係假設 [!assume]，唔係 Google 嘅 data。', en: `Read right to left: each bet pulls a lever, each lever moves a driver. Dashed lines are secondary effects. The bottleneck and the payback times are hypotheses [!assume], not Google data.` },
      },
    },
    {
      t: 'matrix',
      m: {
        title: { zh: '按限制分段，唔係按國家逐個講', en: 'Segment by constraint, not country by country' },
        cols: [{ zh: '分段', en: 'Segment' }, { zh: '主要限制', en: 'Main constraint' }, { zh: '切入點', en: 'Way in' }, { zh: 'Partner 類型', en: 'Partner type' }],
        rows: [
          { head: { zh: '新加坡（region 總部）', en: 'Singapore (regional HQs)' }, cells: [{ zh: 'AWS 同 Microsoft 嘅既有地位；MAS 外判規定（Notice 658，2024 年 12 月生效）[!fact]', en: `AWS and Microsoft incumbency; MAS outsourcing rules (Notice 658, in force December 2024) [!fact]` }, { zh: '以分析同 AI 做「第二個雲」；region 總部嘅決定可以帶到其他國家', en: `Second cloud for analytics and AI; a regional HQ decision carries to other countries` }, { zh: 'GSI + 專精 boutique', en: `GSIs plus specialist boutiques` }] },
          { head: { zh: '印尼、泰國（有本地 region）', en: 'Indonesia, Thailand (local regions)' }, cells: [{ zh: '監管審批同 data 本地處理；本地 delivery 人手', en: `Regulatory approval and in-country processing; local delivery people` }, { zh: 'Data residency → data platform → AI；金融服務同大型本地企業', en: `Residency, then data platform, then AI; financial services and large local groups` }, { zh: '有監管信譽嘅本地或 region partner', en: `Local or regional partners with regulatory credibility` }] },
          { head: { zh: '越南、菲律賓、馬來西亞', en: 'Vietnam, Philippines, Malaysia' }, cells: [{ zh: '今日唔好假設有本地 Google region；據二手來源，越南嘅個人資料保護法喺 2026 年 1 月生效，跨境傳輸要做影響評估（引用前核實）', en: `Do not assume a local Google region today; per secondary sources, Vietnam's personal data protection law took effect in January 2026 and requires an impact assessment for cross-border transfers (verify before quoting)` }, { zh: 'Digital native、監管較少嘅 workload；受監管客戶要先睇跨境同 sovereignty 方案', en: `Digital natives and less regulated workloads; regulated customers need a cross-border or sovereign answer first` }, { zh: 'Region cloud-native partner（例如 Cloud Ace 喺越南銀行嘅公開案例）[!fact]', en: `Regional cloud-native partners (Cloud Ace has public bank references in Vietnam) [!fact]` }] },
        ],
        caption: { zh: 'Region 同法規資料截至 2026-12-12，部分嚟自二手來源；面試前再核實。冇公開嘅 ASEAN 國家級雲市佔 data。', en: `Region and regulatory facts are as of 2026-12-12 and partly from secondary sources; re-verify before the interview. There is no public country-level cloud share data for ASEAN.` },
      },
    },

    /* ======================= CASE 6 ======================= */
    { t: 'h', id: 'case-6', text: { zh: '案例 6：你會點樣分配一百萬美元嘅 partner 投資預算？', en: 'Case 6: How would you allocate a $1 million partner investment budget?' } },
    {
      t: 'callout', kind: 'tip', title: { zh: '停一停，自己試兩分鐘', en: 'Pause and try it yourself first (2 minutes)' },
      body: {
        zh: `寫低：\n1. 你會先問面試官嘅一條問題（目標同時間範圍）。\n2. 五個可以使錢嘅地方。\n3. 每個嘅大約比例，加埋要等於 100%。\n4. 每個嘅停損條件。\n\n提示：當佢係你自己公司嘅一百萬。`,
        en: `Write down:\n1. The one question you would ask the interviewer first (objective and horizon).\n2. Five places the money can go.\n3. A rough percentage for each, adding up to 100%.\n4. A kill criterion for each.\n\nHint: treat it as a million dollars of your own company's money.`,
      },
    },
    {
      t: 'interview',
      q: {
        id: 'case-1m-budget', cat: 'case',
        q: { zh: '你會點樣分配一百萬美元嘅 partner 投資預算？', en: 'How would you allocate a $1 million partner investment budget?' },
        assessing: {
          zh: '你有冇組合思維（唔係平均分，亦唔係全押一注）；每筆錢有冇假設、期望回報同見效時間；有冇護欄同停損條件；同埋你會唔會講明自己唔知道 Google 內部資金嘅規則。',
          en: `Whether you think in portfolios (not an even split, not one big bet); whether each dollar has an assumption, an expected return and a time to impact; whether there are guardrails and kill criteria; and whether you say plainly that you do not know Google's internal funding rules.`,
        },
        framework: {
          zh: `1. **目標**：十二個月內嘅 production consumption，定係明年嘅 partner 能力？先問，或者講明你嘅假設。\n2. **選項**：workshop、pilot、共同 delivery （production sprint）、bench 建設、市場活動、儲備。\n3. **期望值同見效時間**：成功機會 × 回報；邊個最快。\n4. **組合**：大約七成放喺最接近 production 嘅地方，一成半建立能力，其餘係 funnel 頂同儲備。\n5. **護欄**：單一 partner 上限；冇書面 success criteria 唔批。\n6. **停損條件同檢討節奏**：每季檢討，錢跟住證據走。`,
          en: `1. **Objective**: production consumption within twelve months, or partner capability for next year? Ask, or state your assumption.\n2. **Options**: workshops, pilots, co-delivery (production sprints), bench building, marketing, a reserve.\n3. **Expected value and time to impact**: probability × pay-off, and which is fastest.\n4. **Portfolio**: about seventy percent close to production, fifteen percent on capability, the rest on top-of-funnel and reserve.\n5. **Guardrails**: a cap per partner; nothing funded without written success criteria.\n6. **Kill criteria and cadence**: quarterly review; money follows evidence.`,
        },
        strong: {
          en: `First I'd confirm the objective. I'll assume it's production consumption within twelve months, not partner headcount. If the objective were capability for next year, my split would change. And a caveat: I don't know how Google's internal funds are structured or approved, so this is the portfolio logic I'd apply, not a description of the programme.

I'd put roughly a third on finishing, a third on pilots, and the last third across capability, demand and a reserve.

Specifically: 350 thousand on co-delivery sprints that take existing pilots to production. That's the highest expected value and the fastest return, because the customer, the use case and the data already exist. 300 thousand on new pilots, but only ones with a named business owner, a baseline and a production budget line. 150 thousand on bench building at two priority partners, certifying and shadowing about thirty engineers, because delivery capacity is next year's constraint. 100 thousand on workshops to keep the funnel fed. 50 thousand on joint marketing around partner industry IP. And 50 thousand held back, because I'll learn something by mid-year.

The numbers behind it, and these are my assumptions: if five sprints at 70 thousand each put three workloads into production at 400 thousand a year, that's 1.2 million of annual consumption. Six pilots at 50 thousand with half converting at 300 thousand each adds 900 thousand. So about two dollars of run-rate consumption per dollar invested in year one. I'd want to replace those conversion rates with real history before committing.

Guardrails: no single partner gets more than 40 percent, and no pilot is funded without written success criteria.

Kill criteria: any pilot with no production decision 60 days after it ends loses follow-on funding. Any partner whose funded engineers aren't staffed on a project within two quarters loses the bench money. I'd review quarterly and move money to whatever is converting.

The trade-off is that I'm underweighting marketing and new-logo generation. If the funnel is thin rather than leaky, that's the wrong call, and the data would tell me within a quarter.`,
          zh: `首先我會確認目標。我假設係十二個月內嘅 production consumption，唔係 partner 人數。如果目標係明年嘅能力，我嘅分法會唔同。另外一個限制：我唔知道 Google 內部資金點樣組成同審批，所以呢個係我會用嘅組合邏輯，唔係對個計劃嘅描述。

我會大約三分一放喺「完成」，三分一放喺 pilot，最後三分一分落能力、需求同儲備。

具體嚟講：35 萬放喺共同 delivery 嘅 sprint，將現有 pilot 推上 production。呢個期望值最高、回報最快，因為個客、用例同 data 已經存在。30 萬放喺新 pilot，但只限有指名業務負責人、baseline 同 production 預算項目嘅。15 萬放喺兩間重點 partner 嘅 bench 建設，認證同跟做大約三十個工程師，因為 delivery 能力係明年嘅限制。10 萬做 workshop，保持 funnel 有嘢入。5 萬做圍繞 partner 行業 IP 嘅聯合市場活動。仲有 5 萬留起，因為到年中我會學到啲嘢。

背後嘅數字，呢啲係我嘅假設：如果五個每個 7 萬嘅 sprint 令三個 workload 上 production，每個每年 40 萬，即係每年 120 萬 consumption。六個每個 5 萬嘅 pilot，一半 conversion，每個 30 萬，再加 90 萬。所以第一年每投資一元，大約有兩元嘅 run-rate consumption。落實之前，我會想用真實嘅歷史 data 取代呢啲 conversion rate。

護欄：單一 partner 唔多過四成；冇書面 success criteria 嘅 pilot 唔 funding。

停損條件：任何 pilot 完咗六十日都未有 production 決定，就冇後續資金。任何 partner 受 funding 嘅工程師兩季內未被派上項目，就冇 bench 嘅錢。我會每季檢討，將錢調去有 conversion 嘅地方。

代價係我輕配咗市場活動同開新客。如果個 funnel 係入口太少而唔係中間漏，呢個決定就錯，而 data 會喺一季之內話我知。`,
        },
        weak: {
          en: `I would allocate the budget across our strategic partners based on their tier and their potential. I'd give the largest share, maybe 50 percent, to our top two or three GSIs because they have the biggest customer relationships, and then 30 percent to our regional partners and 20 percent to emerging AI-native partners to encourage innovation. The money would be used for things like workshops, proofs of concept, marketing events and training, depending on each partner's business plan. I'd ask each partner to submit a plan with their expected pipeline, and I'd track the pipeline they generate every quarter to measure ROI. I'd also make sure the spending is aligned with our priority industries and solutions.`,
          why: {
            zh: `- 按 partner 級別分錢，唔係按邊種活動有回報。最大嘅 GSI 唔一定係 conversion 最好嘅。\n- 冇問目標同時間範圍。\n- 「視乎 partner 嘅 business plan」即係將分配決定外判俾 partner。\n- ROI 用 pipeline 計。Pipeline 係 input；partner 好易交出一個大數。\n- 冇假設、冇期望值、冇護欄、冇停損條件、冇儲備。\n- 冇一個數字可以俾人挑戰，所以亦冇嘢可以俾人相信。`,
            en: `- Splits by partner tier, not by which activity pays back. The largest GSI is not necessarily the best converter.\n- Never asks for the objective or the horizon.\n- "Depending on each partner's business plan" outsources the allocation decision to the partners.\n- ROI is measured in pipeline. Pipeline is an input, and a partner can always submit a big number.\n- No assumptions, no expected value, no guardrails, no kill criteria, no reserve.\n- No number that can be challenged, and so nothing that can be believed.`,
          },
        },
        followups: [
          { zh: '如果預算減半到五十萬，你會斬邊度？', en: `If the budget is halved to $500K, what do you cut?` },
          { zh: '你最大嘅 GSI 要求攞六成預算，否則佢話會將資源調去 Azure。你點做？', en: `Your largest GSI demands sixty percent of the budget or it will shift resources to Azure. What do you do?` },
          { zh: '你假設 pilot 有五成 conversion。如果實際得兩成呢？', en: `You assumed fifty percent pilot conversion. What if it is twenty?` },
          { zh: '點樣防止 partner 為咗攞資金而做冇機會上 production 嘅 pilot？', en: `How do you stop partners running pilots with no chance of production just to collect funding?` },
          { zh: '一年之後，你點樣向 VP 證明呢一百萬用得啱？', en: `A year on, how do you prove to your VP that the million was well spent?` },
        ],
      },
    },
    {
      t: 'matrix',
      m: {
        title: { zh: '示意分配表：一百萬美元，目標係十二個月內嘅 production consumption', en: 'Illustrative allocation: $1M, objective is production consumption within twelve months' },
        cols: [{ zh: '用途', en: 'Bucket' }, { zh: '金額', en: 'Amount' }, { zh: '買到乜', en: 'What it buys' }, { zh: '預期回報（假設）', en: 'Expected return (assumed)' }, { zh: '見效時間', en: 'Time to impact' }, { zh: '停損條件', en: 'Kill criterion' }],
        highlight: 0,
        rows: [
          { head: { zh: '共同 delivery sprint（FDE 式 pod）', en: 'Co-delivery sprints (FDE-style pods)' }, cells: [{ zh: '35 萬（35%）', en: '$350K (35%)' }, { zh: '5 個 × 7 萬：將已完成嘅 pilot 推上 production', en: `5 × $70K: taking finished pilots to production` }, { zh: '3/5 上 production × 40 萬／年 = 120 萬／年', en: `3 of 5 reach production × $400K/yr = $1.2M/yr` }, { zh: '3 至 6 個月', en: '3 to 6 months' }, { zh: 'Sprint 完咗 30 日未 go-live，就停止該客嘅後續資金', en: `No go-live 30 days after the sprint: stop follow-on funding for that account` }] },
          { head: { zh: '有關卡嘅 pilot', en: 'Gated pilots' }, cells: [{ zh: '30 萬（30%）', en: '$300K (30%)' }, { zh: '6 個 × 5 萬：有業務負責人、baseline、production 預算', en: `6 × $50K: each with a business owner, baseline and production budget line` }, { zh: '3/6 conversion × 30 萬／年 = 90 萬／年', en: `3 of 6 convert × $300K/yr = $900K/yr` }, { zh: '6 至 12 個月', en: '6 to 12 months' }, { zh: '完咗 60 日冇 production 決定，就冇後續資金', en: `No production decision 60 days after the end: no follow-on funding` }] },
          { head: { zh: 'Bench 建設', en: 'Bench building' }, cells: [{ zh: '15 萬（15%）', en: '$150K (15%)' }, { zh: '兩間重點 partner 共約 30 個工程師：認證同跟住真項目做', en: `About 30 engineers at two priority partners: certification plus shadowing on live projects` }, { zh: '今年唔計 consumption；明年多 4 至 6 個可以同時進行嘅項目', en: `No consumption this year; capacity for 4 to 6 more concurrent projects next year` }, { zh: '9 至 18 個月', en: '9 to 18 months' }, { zh: '兩季內受 funding 嘅人未被派上項目，停止該 partner 嘅 bench 資金', en: `Funded people not staffed on a project within two quarters: stop that partner's bench money` }] },
          { head: { zh: 'Workshop／評估', en: 'Workshops / assessments' }, cells: [{ zh: '10 萬（10%）', en: '$100K (10%)' }, { zh: '20 個 × 5 千：搵出有業務負責人嘅用例', en: `20 × $5K: finding use cases that have a business owner` }, { zh: '6/20（30%）成為合資格 pilot', en: `6 of 20 (30%) become qualified pilots` }, { zh: '1 至 3 個月（去到 pilot）', en: '1 to 3 months (to a pilot)' }, { zh: 'Conversion 低過 15% 連續兩季，改目標客戶名單', en: `Conversion under 15% for two quarters: change the target account list` }] },
          { head: { zh: '聯合市場活動', en: 'Joint marketing' }, cells: [{ zh: '5 萬（5%）', en: '$50K (5%)' }, { zh: '兩個以 partner 行業 IP 為主嘅活動', en: `Two events built on partner industry IP` }, { zh: '10 個合資格機會', en: `10 qualified opportunities` }, { zh: '3 至 9 個月', en: '3 to 9 months' }, { zh: '第一個活動少過 3 個合資格機會，取消第二個', en: `Fewer than 3 qualified opportunities from the first event: cancel the second` }] },
          { head: { zh: '儲備', en: 'Reserve' }, cells: [{ zh: '5 萬（5%）', en: '$50K (5%)' }, { zh: '年中調去 conversion 最好嘅用途', en: `Moved mid-year to whichever bucket converts best` }, { zh: '—', en: '—' }, { zh: '—', en: '—' }, { zh: '第三季未用就撥入共同 delivery', en: `Unused by Q3: goes to co-delivery` }] },
        ],
        caption: { zh: '全部數字係示意 [!illus]，唔係 Google 嘅資金規則或者任何真實計劃。公式：期望 consumption = 項目數 × conversion rate × 每個 workload 嘅每年 consumption。合計：35 + 30 + 15 + 10 + 5 + 5 = 100 萬；期望 run-rate = 120 萬 + 90 萬 = 210 萬／年，即每投資 1 元約有 2.1 元（第一年 run-rate，未扣流失）。', en: `Every number is illustrative [!illus], not Google's funding rules or any real programme. Formula: expected consumption = projects × conversion rate × annual consumption per workload. Total: 350 + 300 + 150 + 100 + 50 + 50 = $1,000K; expected run-rate = $1.2M + $0.9M = $2.1M a year, about $2.10 per dollar invested (year-one run-rate, before churn).` },
      },
    },
    {
      t: 'callout', kind: 'fact', title: { zh: '公開資料講到嘅資金機制', en: 'What is public about funding mechanisms' },
      body: {
        zh: 'Google 公開提過 Partner Services Funds（funding partner delivery 嘅服務）同 Deal Acceleration Funds（funding 評估、workshop 同 POC），亦喺 2026 年 4 月宣佈咗 7.5 億美元嘅 agentic AI partner 基金 [!fact]。funding 比例、每宗上限、審批準則同申領證據規則都**冇公開**。面試時可以講得出名稱同用途，但唔好講比例。',
        en: `Google has publicly named Partner Services Funds (for partner-delivered services) and Deal Acceleration Funds (for assessments, workshops and POCs), and announced a $750M partner fund for agentic AI in April 2026 [!fact]. Funding percentages, per-deal caps, approval criteria and claim-evidence rules are **not public**. In the interview you can name the mechanisms and their purpose; do not quote percentages.`,
      },
    },

    /* ======================= CASE 7 ======================= */
    { t: 'h', id: 'case-7', text: { zh: '案例 7：你會點樣向 CFO 推銷一個 data 現代化項目？', en: 'Case 7: How would you pitch a data modernization project to a CFO?' } },
    {
      t: 'callout', kind: 'tip', title: { zh: '停一停，自己試兩分鐘', en: 'Pause and try it yourself first (2 minutes)' },
      body: {
        zh: `寫低：\n1. CFO 會問嘅三條問題（提示：全部同錢同風險有關）。\n2. 你個建議入面嘅三個數字。\n3. 你點樣令一張按 usage 收費嘅 bill 變得可以預測。\n4. 幾時你會叫 CFO 唔好做住。\n\n然後開聲用英文講九十秒，唔好用任何產品名。`,
        en: `Write down:\n1. Three questions the CFO will ask (hint: all about money and risk).\n2. The three numbers in your proposal.\n3. How you make a usage-based bill predictable.\n4. When you would tell the CFO to wait.\n\nThen say it aloud in ninety seconds of English without a single product name.`,
      },
    },
    {
      t: 'interview',
      q: {
        id: 'case-cfo-pitch', cat: 'case',
        q: { zh: '你會點樣向 CFO 推銷一個 data 現代化項目？', en: 'How would you pitch a data modernization project to a CFO?' },
        assessing: {
          zh: '你識唔識將技術項目翻譯成 CFO 嘅語言（現金、payback、可預測性、風險）；會唔會主動講成本同雙軌運行期；同埋夠唔夠老實講幾時唔應該做。呢條題同時測 JD 第一項（向 C-level 講成果）同第六項（清晰度）。',
          en: `Whether you translate a technical programme into a CFO's language (cash, payback, predictability, risk); whether you volunteer the costs and the dual-running period; and whether you say honestly when not to proceed. It tests the first JD qualification (outcomes for the C-level) and the sixth (clarity).`,
        },
        framework: {
          zh: `1. **定框**：呢個係成本同風險嘅決定，有一個 payback 日期；唔係技術升級。\n2. **三個數字**：停止支付嘅、開始支付嘅、一次性成本；payback = 一次性成本 ÷ 每年淨節省。\n3. **可預測性**：committed use discount、開支上限同配額。\n4. **風險**：分階段、每階段有退出點；講明雙軌運行期。\n5. **上行**：一個同財務部門有關嘅成果（例如月結快啲）。只當係加分，唔好計入 payback。\n6. **幾時唔做**：啱啱續咗約、冇業務用例。`,
          en: `1. **Frame**: a cost and risk decision with a payback date, not a technology upgrade.\n2. **Three numbers**: what stops, what starts, the one-time cost; payback = one-time cost ÷ net annual saving.\n3. **Predictability**: commitment discounts, spend caps and quotas.\n4. **Risk**: phases with an exit at each; be explicit about the dual-running period.\n5. **Upside**: one outcome that matters to finance (a faster close). Treat it as a bonus; keep it out of the payback.\n6. **When not to**: a contract just renewed, no business use case.`,
        },
        strong: {
          en: `I'd pitch it as a cost and risk decision with a payback date, not as a technology upgrade. To the CFO I'd say something like this.

"There are three numbers in this proposal. Today you spend about 2.4 million a year running the current data warehouse: licences, hardware refresh and the people who keep it alive. After migration, the run cost is about 1.5 million. Getting there costs 1.8 million once, and that includes six months of paying for both systems. So you save 900 thousand a year and the payback is 24 months. Those are illustrative figures; the first thing I'd do is replace them with yours.

On predictability: I know usage-based pricing worries finance. We'd run on committed capacity, not open-ended pay-per-query, with a hard cap on what any team can spend in a day. A one- or three-year commitment also lowers the price, by roughly 10 or 20 percent at list.

On risk: we do it in three phases, and you can stop after each one. Phase one moves a single reporting domain, usually finance, in about twelve weeks. If the cost and the performance don't match the business case, you stop, and you've spent a fraction.

There's also an upside I have not counted. Delivery Hero moved its finance data off SAP BW and cut billing processing from ten hours to three. I wouldn't put that in the payback, but it's why your controller may care.

What I need from you is approval for phase one and a named owner in your team for the business case."

Two things I would not do. I wouldn't lead with a vendor ROI study; Google has one from Forrester, but it's commissioned, and a CFO will discount it. And I'd tell the CFO when to wait: if the current licence was renewed last year for three years and there's no business case beyond cost, the payback doesn't work yet, and I'd say so.`,
          zh: `我會將佢講成一個成本同風險嘅決定，有一個 payback 日期，唔係技術升級。我會同 CFO 咁講：

「呢個建議有三個數字。而家你每年大約使 240 萬去運行現有嘅 data warehouse：牌費、硬件更新，同埋維持佢運作嘅人。migration 之後，運行成本大約 150 萬。過渡嘅一次性成本係 180 萬，已經包括六個月同時為兩個系統俾錢。所以你每年慳 90 萬，payback 係 24 個月。呢啲係示意數字；我第一件事就係用你嘅數字取代佢哋。

可預測性方面：我知道按 usage 收費會令財務擔心。我哋會用承諾 capacity，唔係冇上限嘅按 query 收費，而且每個團隊每日可以使幾多有一個硬上限。簽一年或者三年承諾亦會令價錢低啲，list price 大約平一成或者兩成。

風險方面：我哋分三個階段做，每個階段之後你都可以停。第一階段只搬一個 report 範疇，通常係財務，大約十二個星期。如果成本同效能對唔上 business case，你就停，而你只係用咗一小部分。

仲有一個我冇計入嘅上行。Delivery Hero 將佢嘅財務 data 由 SAP BW 搬出嚟，bill 處理由十個鐘減到三個鐘。我唔會將呢個放入 payback，但呢個係你嘅 controller 可能會關心嘅原因。

我需要你批准第一階段，同埋喺你團隊指派一個人負責個 business case。」

兩樣嘢我唔會做。我唔會用 vendor 嘅 ROI 研究開場；Google 有一份 Forrester 做嘅，但係委託研究，CFO 會打折。而且我會話俾 CFO 知幾時應該等：如果現有牌照上年先續咗三年，而除咗成本之外冇其他 business case，payback 暫時計唔掂，我會照直講。`,
        },
        weak: {
          en: `I would explain to the CFO that data modernization is essential for the company to become AI-ready and stay competitive. Legacy data warehouses are expensive and hard to scale, while BigQuery is serverless, so you only pay for what you use and there is no infrastructure to manage. According to Forrester, customers achieve a 117 percent ROI with Google's data platform. Moving to the cloud also shifts spending from capex to opex and gives the business real-time insights and a single source of truth. With Gemini built into the platform, the company will be able to unlock the value of its data with generative AI. I'd offer a TCO assessment and a workshop as the next step.`,
          why: {
            zh: `- 第一句係「AI-ready」同「保持競爭力」。CFO 聽唔到數字、日期同佢要做嘅決定。\n- 「用幾多俾幾多」對 CFO 嚟講係風險，唔係優點：即係冇上限。答案冇處理可預測性。\n- 117% ROI 係 Google 委託 Forrester 做嘅 TEI 估算 [!fact]；當成事實講，CFO 會即刻打折。\n- 「Capex 轉 opex」唔一定係好事，視乎公司嘅資本結構同 EBITDA 目標。\n- 冇提 migration 成本同雙軌運行期。CFO 之後自己發現，你就失去信任。\n- Serverless、single source of truth、real-time 全部係 CFO 唔用嘅字。`,
            en: `- Opens with "AI-ready" and "stay competitive". The CFO hears no number, no date and no decision.\n- "Pay only for what you use" is a risk to a CFO, not a benefit: it means no ceiling. Predictability is never addressed.\n- The 117% ROI is a Forrester TEI estimate commissioned by Google [!fact]; stated as fact, a CFO discounts it immediately.\n- "Capex to opex" is not automatically good; it depends on the capital structure and EBITDA targets.\n- No migration cost and no dual-running period. When the CFO finds them later, trust is gone.\n- Serverless, single source of truth and real-time are words a CFO does not use.`,
          },
        },
        followups: [
          { zh: 'CFO 話：「上一個 data 項目超支四成。」你點答？', en: `The CFO says: "Our last data programme overran by forty percent." How do you answer?` },
          { zh: '如果每年淨節省只係 30 萬，payback 變成六年。你仲會唔會推？', en: `If the net saving is only $300K a year, payback is six years. Do you still propose it?` },
          { zh: 'CFO 問：「Microsoft 話 Fabric 包喺我哋現有 contract 入面。點解要另外俾錢？」', en: `The CFO asks: "Microsoft says Fabric is covered by our existing agreement. Why pay separately?"` },
          { zh: '你點樣同 SI 一齊定一個 CFO 會接受嘅 fixed-price SOW？', en: `How would you shape a fixed-price SOW with the SI that a CFO would accept?` },
          { zh: '同一個項目，你對 CDO 會點樣講得唔同？', en: `How would you pitch the same project differently to the CDO?` },
        ],
      },
    },
    {
      t: 'matrix',
      m: {
        title: { zh: '示意 business case：CFO 版本只有一頁', en: 'Illustrative business case: the CFO version fits on one page' },
        cols: [{ zh: '項目', en: 'Line' }, { zh: '金額（美元）', en: 'Amount (USD)' }, { zh: '點嚟', en: 'Where it comes from' }],
        rows: [
          { head: { zh: 'A. 現有每年運行成本', en: 'A. Current annual run cost' }, cells: [{ zh: '240 萬', en: '$2.4M' }, { zh: '牌費、硬件攤銷、支援 contract、營運人手。由客人嘅財務部確認', en: `Licences, hardware amortisation, support contracts, operations staff. Confirmed by the customer's finance team` }] },
          { head: { zh: 'B. migration 後每年運行成本', en: 'B. Annual run cost after migration' }, cells: [{ zh: '150 萬', en: '$1.5M' }, { zh: '雲端 committed use + 縮細咗嘅營運團隊。由評估得出', en: `Committed cloud spend plus a smaller operations team. From the assessment` }] },
          { head: { zh: 'C. 每年淨節省（A − B）', en: 'C. Net annual saving (A − B)' }, cells: [{ zh: '90 萬', en: '$0.9M' }, { zh: '240 萬 − 150 萬', en: `$2.4M − $1.5M` }] },
          { head: { zh: 'D. 一次性成本', en: 'D. One-time cost' }, cells: [{ zh: '180 萬', en: '$1.8M' }, { zh: 'SI migration 服務 140 萬 + 六個月雙軌運行 40 萬', en: `SI migration services $1.4M plus six months of dual running $0.4M` }] },
          { head: { zh: 'Payback（D ÷ C）', en: 'Payback (D ÷ C)' }, cells: [{ zh: '24 個月', en: '24 months' }, { zh: '180 萬 ÷ 90 萬 = 2.0 年', en: `$1.8M ÷ $0.9M = 2.0 years` }] },
          { head: { zh: '未計入嘅上行', en: 'Upside not counted' }, cells: [{ zh: '—', en: '—' }, { zh: '月結快啲、預測準啲、新 AI 用例。列出但唔計入 payback', en: `Faster close, better forecasts, new AI use cases. Listed, kept out of the payback` }] },
        ],
        caption: { zh: '全部數字係示意 [!illus]。公式：payback（年）= 一次性成本 ÷（現有運行成本 − 新運行成本）。CFO 最常挑戰嘅係 B（雲端 bill 會唔會超）同 D（migration 會唔會超支），所以要準備呢兩項嘅上限同假設。', en: `Every number is illustrative [!illus]. Formula: payback (years) = one-time cost ÷ (current run cost − new run cost). CFOs challenge B (will the cloud bill overrun) and D (will the migration overrun) most often, so prepare the ceiling and the assumptions for both.` },
      },
    },
    {
      t: 'matrix',
      m: {
        title: { zh: 'CFO 嘅四個反對同背後嘅擔心', en: `Four CFO objections and the worry behind each` },
        cols: [{ zh: 'CFO 講', en: 'The CFO says' }, { zh: '背後嘅擔心', en: 'The worry behind it' }, { zh: '回應（事實）', en: 'Response (facts)' }],
        rows: [
          { head: { zh: '「按 usage 收費即係冇上限。」', en: `"Usage-based means no ceiling."` }, cells: [{ zh: '預算超支，季尾先知', en: `A budget overrun discovered at quarter end` }, { zh: 'BigQuery 可以用 reservation 設定最大 slot 數、每個 project 同 user 嘅每日配額、每條 query 嘅 maximum bytes billed；committed use 有 discount [!fact]', en: `BigQuery supports reservations with a maximum slot count, daily quotas per project and per user, and a maximum bytes billed per query; commitments carry discounts [!fact]` }] },
          { head: { zh: '「我哋啱啱先續咗牌。」', en: `"We just renewed the licence."` }, cells: [{ zh: '沉沒成本同雙重支出', en: `Sunk cost and paying twice` }, { zh: '承認。建議等到 renewal 前十二至十八個月先開始，或者只將新 workload 放上去，唔郁現有系統', en: `Concede it. Propose starting twelve to eighteen months before renewal, or landing only new workloads and leaving the current system alone` }] },
          { head: { zh: '「IT 項目一定超支。」', en: `"IT programmes always overrun."` }, cells: [{ zh: '執行風險由邊個揹', en: `Who carries execution risk` }, { zh: '分階段、每階段有退出點；同 SI 傾 fixed-price，acceptance 條件寫清楚', en: `Phases with an exit at each; a fixed-price SOW with the SI and written acceptance criteria` }] },
          { head: { zh: '「AI 嘅回報我未見到。」', en: `"I have not seen a return on AI."` }, cells: [{ zh: '為潮流俾錢', en: `Paying for a trend` }, { zh: '同意。Business case 只計成本節省；AI 係未計入嘅上行', en: `Agree. The business case counts cost savings only; AI is uncounted upside` }] },
        ],
        caption: { zh: '成本控制功能見 BigQuery 文件 [!fact]；回應方式係一般做法 [!conv]。', en: `Cost-control features are from BigQuery documentation [!fact]; the response patterns are general practice [!conv].` },
      },
    },

    /* ======================= CASE 8 ======================= */
    { t: 'h', id: 'case-8', text: { zh: '案例 8：個客已經用緊 Microsoft 365 同 Azure，你點樣同 Microsoft 競爭？', en: 'Case 8: How would you compete against Microsoft in an enterprise account already using Microsoft 365 and Azure?' } },
    {
      t: 'callout', kind: 'tip', title: { zh: '停一停，自己試兩分鐘', en: 'Pause and try it yourself first (2 minutes)' },
      body: {
        zh: `寫低：\n1. Microsoft 喺呢個客度嘅三個結構性優勢。\n2. 一個 bundle 幫唔到 Microsoft 嘅 workload。\n3. 你會搵 IT 以外嘅邊個人做 sponsor。\n4. 幾時你會放棄呢個客（qualify out）。`,
        en: `Write down:\n1. Microsoft's three structural advantages in this account.\n2. One workload where the bundle does not help Microsoft.\n3. Which person outside IT you would look for as a sponsor.\n4. When you would walk away (qualify out).`,
      },
    },
    {
      t: 'interview',
      q: {
        id: 'case-vs-microsoft', cat: 'case',
        q: { zh: '個客已經用緊 Microsoft 365 同 Azure，你點樣同 Microsoft 競爭？', en: 'How would you compete against Microsoft in an enterprise account already using Microsoft 365 and Azure?' },
        assessing: {
          zh: '你夠唔夠現實：Microsoft 有 contract、identity 同桌面，正面取代唔現實。你識唔識揀戰場（一個 bundle 幫唔到佢嘅 workload）、搵業務 sponsor、用 partner 降低進入成本，同埋識唔識 qualify out。對應 JD 第三項：喺 Stage 0–1 結合 platform 差異化同 partner 行業 IP。',
          en: `Whether you are realistic: Microsoft holds the contract, the identity system and the desktop, so head-on displacement is not credible. Whether you pick the battlefield (a workload where the bundle does not help), find a business sponsor, use a partner to lower the cost of entry, and know when to qualify out. It maps to the third JD qualification: platform differentiation combined with partner industry IP at Stage 0–1.`,
        },
        framework: {
          zh: `1. **承認**：Enterprise Agreement、Entra ID、Office；加 Copilot 或者 Fabric 只係一個簽名。\n2. **重新定框**：目標唔係取代，而係成為 data 同 AI 嘅第二個雲。\n3. **揀戰場**：規模大或者 data 類型啱 Google 嘅分析；data 上面嘅 AI；同 Microsoft 工具共存。\n4. **點樣入**：業務 sponsor + 有行業 IP 嘅 partner（最好已經同個客有 contract）+ 細嘅商業起步。\n5. **老實講成本**：第二個雲有 egress、技能同 governance 成本。\n6. **Qualify out**：需求只係 BI 同 Office 入面嘅 Copilot。`,
          en: `1. **Concede**: the Enterprise Agreement, Entra ID, Office; adding Copilot or Fabric is one signature.\n2. **Reframe**: the goal is not displacement but becoming the second cloud for data and AI.\n3. **Pick the battlefield**: analytics where scale or data type suits Google; AI on that data; coexistence with Microsoft tools.\n4. **How to enter**: a business sponsor, a partner with industry IP (ideally already contracted with the customer), a small commercial start.\n5. **Be honest about cost**: a second cloud brings egress, skills and governance overhead.\n6. **Qualify out**: the need is only BI and Copilot inside Office.`,
        },
        strong: {
          en: `I wouldn't try to displace Microsoft. I'd pick one workload where the bundle doesn't help them, and enter as the second cloud for data and AI.

Let me concede the obvious first. Microsoft has the Enterprise Agreement, the identity system and the desktop. Adding Copilot at 30 dollars a user, or Fabric capacity, is one signature on a contract the CIO already manages. Azure grew 48 percent last quarter. I won't win on procurement, and I won't win on the productivity suite.

So where do I play? Three places. First, a data workload where scale or data type favours Google: marketing analytics on Google Ads and GA4 data, or very large analytical workloads where a serverless engine is simpler to run than a capacity pool. Second, AI on that data, where the customer wants a choice of models: Gemini and Claude on one platform. Third, coexistence. Gemini Enterprise connects to SharePoint, OneDrive, Outlook and Teams, and signs in with Entra ID. So I'm not asking anyone to change where they work.

How I'd enter. I'd look for a business owner outside IT, a CMO or a head of risk, with a problem the current stack isn't solving. I'd bring a partner with industry IP, ideally one that already has a contract with the customer, because otherwise Google has to win a new commercial relationship, a new identity design and a new integrator all at once. And I'd keep the commercial entry small: one production use case in ninety days with written success criteria.

I'd be honest about the cost. A second cloud means egress, a second skill set and more governance. If the data that matters sits in Azure, moving it is a real line in the business case, and I'd put it there myself.

And I'd qualify out early. If the need is Power BI reporting on moderate data and Copilot in Office, Microsoft is the right answer, and I'd rather spend the partner's time on an account we can win.`,
          zh: `我唔會嘗試取代 Microsoft。我會揀一個 bundle 幫唔到佢嘅 workload，以 data 同 AI 嘅第二個雲嘅 identity 入場。

先承認明顯嘅嘢。Microsoft 有 Enterprise Agreement、identity 系統同桌面。加 Copilot，每個 user 30 美元，或者加 Fabric capacity，只係喺 CIO 本身已經管住嘅 contract 上面多簽一個名。Azure 上季增長 48%。procurement 我贏唔到，生產力套件我亦贏唔到。

咁我喺邊度打？三個地方。第一，一個規模或者 data 類型啱 Google 嘅 data workload：Google Ads 同 GA4 data 上面嘅營銷分析，或者好大規模嘅analytics workload，serverless engine 比 capacity 池易管。第二，嗰啲 data 上面嘅 AI，而個客想有 model 選擇：Gemini 同 Claude 喺同一個 platform。第三，共存。Gemini Enterprise 可以接 SharePoint、OneDrive、Outlook 同 Teams，用 Entra ID 登入。所以我冇要求任何人改變工作嘅地方。

我會點樣入。我會搵一個 IT 以外嘅業務負責人，例如 CMO 或者風險主管，佢有一個現有系統解決唔到嘅問題。我會帶一間有行業 IP 嘅 partner，最好係已經同個客有 contract 嘅，否則 Google 要同時贏一段新嘅商業關係、一個新嘅 identity 設計同一間新嘅 integrator。而且我會將商業起步保持細：九十日內一個 production 用例，有書面 success criteria。

我會老實講成本。第二個雲意味住 egress、第二套技能同更多 governance。如果重要嘅 data 喺 Azure，搬佢係 business case 入面真實嘅一行，我會自己寫上去。

而且我會早啲 qualify out。如果需求係中等 data 量嘅 Power BI report 同 Office 入面嘅 Copilot，Microsoft 就係啱嘅答案，我寧願將 partner 嘅時間用喺一個贏到嘅客度。`,
        },
        weak: {
          en: `Microsoft is strong in productivity but Google is the leader in AI and data, so I would position Google Cloud as the innovation platform. I'd show the customer that Gemini is a better model than what Copilot uses, and that BigQuery is more scalable and more mature than Fabric. I'd also highlight that Microsoft depends on OpenAI while Google owns its full stack from chips to models. Then I'd propose replacing Copilot with Gemini Enterprise, since it's the same price, and migrating their data platform from Azure to Google Cloud with a migration incentive. I'd engage the CIO with an executive briefing and bring in our best engineers to run a proof of concept against Microsoft.`,
          why: {
            zh: `- 想正面取代。個客嘅 identity、contract 同日常工具全部喺 Microsoft；「取代 Copilot」要 CIO 推翻自己之前嘅決定。\n- 「model 好啲」好少係決定因素。呢類 deal 通常由邊個已經有 data 同 identity 決定 [!conv]。而且 Microsoft Foundry 本身亦有 OpenAI 同 Claude 等多個 model [!fact]。\n- 「同一個價錢」唔準確：Copilot 係加喺 M365 上面，仲可以包入 E7；Gemini Enterprise 係另一份新 contract [!fact]。\n- 搵 CIO 做 sponsor：佢正正係嗰個揀咗 Microsoft 嘅人。\n- 冇 partner、冇業務問題、冇講第二個雲嘅成本、冇 qualify out。\n- 「POC against Microsoft」係技術比拼；贏咗 POC 都未必有人買。`,
            en: `- It tries to displace head-on. Identity, contract and daily tools are all Microsoft; "replace Copilot" asks the CIO to reverse a decision they made.\n- "A better model" is rarely decisive. These deals are usually settled by who already holds the data and the identity [!conv]. And Microsoft Foundry itself offers multiple models, OpenAI and Claude included [!fact].\n- "Same price" is wrong in practice: Copilot is added to M365 and can be bundled into E7; Gemini Enterprise is a new contract [!fact].\n- The CIO as sponsor: the very person who chose Microsoft.\n- No partner, no business problem, no cost of a second cloud, no qualifying out.\n- A "POC against Microsoft" is a technical bake-off; winning it does not mean anyone buys.`,
          },
        },
        followups: [
          { zh: 'CIO 話：「我唔想多一個 vendor。」你點回應？', en: `The CIO says: "I don't want another vendor." How do you respond?` },
          { zh: '個客嘅 data 全部喺 Azure。你點樣處理 egress 同 latency？', en: `All the customer's data is in Azure. How do you handle egress and latency?` },
          { zh: '個客同 Microsoft 仲有未用完嘅 consumption commitment。呢個點樣影響你嘅策略？', en: `The customer still has unspent consumption commitment with Microsoft. How does that change your approach?` },
          { zh: '你搵嘅 partner 同時係 Microsoft 嘅頂級 partner。佢點解會幫你？', en: `Your chosen partner is also a top Microsoft partner. Why would it help you?` },
          { zh: '幾時你會決定呢個客唔值得追？', en: `At what point do you decide this account is not worth pursuing?` },
        ],
      },
    },
    {
      t: 'scenario',
      s: {
        id: 'scn-cio-microsoft',
        title: { zh: '角色扮演：一個全 Microsoft 客戶嘅 CIO', en: 'Role-play: the CIO of an all-Microsoft customer' },
        context: {
          zh: '一間馬來西亞嘅零售集團。CMO 想做跨渠道嘅營銷歸因，請咗你同一間有零售行業方案嘅 partner 去同 CIO 開會。CIO 上年先簽咗一份新嘅 Microsoft contract。以下數字係示意 [!illus]。',
          en: `A Malaysian retail group. The CMO wants cross-channel marketing attribution and has asked you and a partner with a retail industry solution to meet the CIO. The CIO signed a new Microsoft agreement last year. The numbers below are illustrative [!illus].`,
        },
        facts: [
          { k: { zh: '現有', en: 'In place' }, v: { zh: 'M365、Azure、Fabric（F64）、Power BI', en: 'M365, Azure, Fabric (F64), Power BI' } },
          { k: { zh: '營銷 data', en: 'Marketing data' }, v: { zh: 'Google Ads、GA4、會員 app', en: 'Google Ads, GA4, loyalty app' } },
          { k: { zh: '業務 sponsor', en: 'Business sponsor' }, v: { zh: 'CMO（廣告開支每年 1,200 萬美元）', en: 'CMO ($12M annual ad spend)' } },
          { k: { zh: 'Partner', en: 'Partner' }, v: { zh: '已經同個客有 MSA', en: 'Already holds an MSA with the customer' } },
        ],
        steps: [
          {
            prompt: { zh: 'CIO 一開口：「我哋係 Microsoft 公司。Fabric 已經俾咗錢。點解我要多一個雲？」', en: `The CIO opens: "We are a Microsoft shop. Fabric is already paid for. Why would I add another cloud?"` },
            options: [
              { label: { zh: '「因為 BigQuery 比 Fabric 成熟同快好多。等我俾你睇 benchmark。」', en: `"Because BigQuery is far more mature and faster than Fabric. Let me show you a benchmark."` }, score: 0, feedback: { zh: '你攻擊咗佢上年嘅決定，並將對話變成技術比拼。佢會防守。', en: `You attacked a decision he made last year and turned the conversation into a technical contest. He will defend.` } },
              { label: { zh: '「大部分嘢你唔應該郁。我嚟只係為咗一個問題：CMO 想知 1,200 萬廣告開支入面邊啲真係有用，而嗰啲 data 本身已經喺 Google 嗰邊。」', en: `"For most things you shouldn't. I'm here about one problem: the CMO wants to know which part of 12 million in ad spend works, and that data already sits on the Google side."` }, score: 2, feedback: { zh: '先承認佢嘅選擇，再將範圍收窄到一個有業務負責人、而且 data 重心啱 Google 嘅問題。你冇叫佢推翻任何決定。', en: `You conceded his choice, then narrowed the scope to one problem with a business owner where data gravity favours Google. You asked him to reverse nothing.` } },
              { label: { zh: '「Multi-cloud 係趨勢，大部分企業都用多過一個雲。」', en: `"Multi-cloud is the trend; most enterprises use more than one cloud."` }, score: 1, feedback: { zh: '講法冇錯，但係一個趨勢唔係一個理由。佢需要嘅係一個具體問題。', en: `Not wrong, but a trend is not a reason. He needs a specific problem.` } },
            ],
          },
          {
            prompt: { zh: 'CIO：「就算係咁，多一個 platform 即係多一套 security 審查、多一套 identity、多一隊人。呢個成本邊個計？」', en: `CIO: "Even so, another platform means another security review, another identity setup and another team. Who counts that cost?"` },
            options: [
              { label: { zh: '「你講得啱，呢個係真成本。identity 可以繼續用 Entra ID 做 federation；範圍只係一個 project 同一個 data 集；partner 會負責運作。我會將呢啲成本寫入 business case，唔會收埋。」', en: `"You're right, that's a real cost. Identity can stay federated from Entra ID; the scope is one project and one dataset; the partner runs it. I'll put those costs in the business case, not hide them."` }, score: 2, feedback: { zh: '承認成本、逐項縮細（identity、範圍、人手），並主動將佢放入 business case。咁樣 CIO 先會信你其他數字。', en: `You conceded the cost, shrank each part (identity, scope, people) and volunteered to put it in the business case. That is what makes the CIO believe your other numbers.` } },
              { label: { zh: '「Google Cloud 好 security，唔會有額外負擔。」', en: `"Google Cloud is very secure; there's no extra burden."` }, score: 0, feedback: { zh: '佢問嘅係佢團隊嘅工作量，唔係 Google 安唔 security。否認一個明顯嘅成本會令你失去可信度。', en: `He asked about his team's workload, not whether Google is secure. Denying an obvious cost loses credibility.` } },
              { label: { zh: '「我哋可以提供免費培訓同 credits 去抵銷。」', en: `"We can offer free training and credits to offset it."` }, score: 1, feedback: { zh: '有少少幫助，但冇縮細問題本身，而且你未必有權承諾 credits。', en: `Some help, but it does not shrink the problem, and you may not have the authority to promise credits.` } },
            ],
          },
          {
            prompt: { zh: 'CIO：「Microsoft 嘅 account team 話 Fabric 都做到營銷歸因。點解唔用佢？」', en: `CIO: "The Microsoft account team says Fabric can do marketing attribution too. Why not use it?"` },
            options: [
              { label: { zh: '「佢哋做唔到，Fabric 喺呢方面好弱。」', en: `"They can't; Fabric is weak at this."` }, score: 0, feedback: { zh: '一個絕對嘅否定好易俾人反證，而且你喺貶低佢嘅 platform。', en: `An absolute denial is easy to disprove, and you are disparaging his platform.` } },
              { label: { zh: '「佢可能做到。分別係 data 喺邊：廣告同 GA4 data 本身喺 Google，搬去 Fabric 要起同維護 pipeline。我建議用同一個 success criteria：九十日內 CMO 可唔可以按渠道睇到 incremental 收入。邊個方案平啲快啲達到，你就用邊個。」', en: `"It may well be able to. The difference is where the data is: the ad and GA4 data is native on Google, and moving it into Fabric means building and maintaining pipelines. I'd suggest one success criterion for both: can the CMO see incremental revenue by channel within ninety days? Use whichever gets there cheaper and faster."` }, score: 2, feedback: { zh: '唔否定 competitor；講一個真實嘅分辨因素（data 重心）；提出一個對雙方公平、由業務成果定義嘅測試。就算輸，你都保住咗關係。', en: `No denial of the competitor; one real discriminator (data gravity); a test that is fair to both sides and defined by a business outcome. Even if you lose, you keep the relationship.` } },
              { label: { zh: '「不如我哋做個 POC 比較兩個 platform 嘅 query 速度。」', en: `"Why don't we run a POC comparing query speed on both platforms?"` }, score: 1, feedback: { zh: '願意比較係好事，但速度唔係 CMO 關心嘅嘢。測試要用業務成果定義。', en: `Willingness to compare is good, but speed is not what the CMO cares about. Define the test by a business outcome.` } },
            ],
          },
          {
            prompt: { zh: 'CIO 最後話：「好，我可以考慮，但 procurement 要六個月。」你點做？', en: `The CIO ends with: "All right, I'll consider it, but procurement takes six months."` },
            options: [
              { label: { zh: '「我可以請我哋嘅 VP 打俾你哋 CEO 加快。」', en: `"I can ask our VP to call your CEO to speed it up."` }, score: 0, feedback: { zh: '越過 CIO 會毀咗你啱啱建立嘅關係。', en: `Going over the CIO's head destroys the relationship you just built.` } },
              { label: { zh: '「Partner 已經同你哋有 MSA。如果呢個項目可以作為佢現有 contract 下嘅一份 SOW，係咪可以避開新 vendor 嘅流程？我想同你嘅 procurement 確認。」', en: `"The partner already has an MSA with you. If this could be a statement of work under their existing agreement, would that avoid new-vendor onboarding? I'd like to confirm with your procurement team."` }, score: 2, feedback: { zh: '用 partner 現有嘅 contract 關係縮短週期，並且係問而唔係假設。雲 usage 點樣簽約要另外確認；你冇承諾你唔知嘅嘢。', en: `You used the partner's existing contract to shorten the cycle, and asked instead of assuming. How the cloud usage itself is contracted still needs confirming; you promised nothing you do not know.` } },
              { label: { zh: '「冇問題，我哋六個月後再傾。」', en: `"No problem, let's talk again in six months."` }, score: 0, feedback: { zh: '六個月後 CMO 嘅問題已經用第二個方法解決咗，或者已經唔再係優先。', en: `In six months the CMO's problem will have been solved another way, or will no longer be a priority.` } },
            ],
          },
        ],
        debrief: {
          zh: '四個回合：承認佢嘅選擇 → 承認第二個雲嘅成本並縮細佢 → 用 data 重心同業務成果做公平測試 → 用 partner 現有 contract 縮短 procurement。全程冇貶低 Microsoft，亦冇承諾你冇權俾嘅嘢。「有現成 MSA 嘅 partner 可以行得快啲」係一般 procurement 邏輯 [!conv]；JD 入面「Confirmed MSA fast-lane」呢個詞冇公開定義，面試時可以問清楚佢指乜 [!assume]。',
          en: `Four turns: concede his choice; concede the cost of a second cloud and shrink it; propose a fair test built on data gravity and a business outcome; shorten procurement through the partner's existing contract. At no point did you disparage Microsoft or promise something outside your authority. "A partner with an existing MSA moves faster" is ordinary procurement logic [!conv]; the JD's phrase "Confirmed MSA fast-lane" has no public definition, so ask in the interview what it refers to [!assume].`,
        },
      },
    },
    {
      t: 'matrix',
      m: {
        title: { zh: '喺 Microsoft 客戶度：邊度打、邊度唔打', en: 'In a Microsoft account: where to fight and where not to' },
        cols: [{ zh: '範疇', en: 'Area' }, { zh: 'Microsoft 嘅位置', en: `Microsoft's position` }, { zh: '你嘅做法', en: 'Your move' }],
        rows: [
          { head: { zh: '生產力套件同桌面 AI', en: 'Productivity suite and desktop AI' }, cells: [{ zh: 'M365 Copilot 每 user 每月 30 美元；E7 套裝 99 美元，包 E5、Copilot、Agent 365 [!fact]', en: `M365 Copilot at $30 per user per month; the E7 bundle at $99 includes E5, Copilot and Agent 365 [!fact]` }, { zh: '唔打。Gemini Enterprise 接 SharePoint、OneDrive、Outlook、Teams，以共存姿態出現 [!fact]', en: `Do not fight. Gemini Enterprise connects to SharePoint, OneDrive, Outlook and Teams; show up as coexistence [!fact]` }] },
          { head: { zh: 'Identity 同 security', en: 'Identity and security' }, cells: [{ zh: 'Entra ID 同 Purview 係全公司標準', en: `Entra ID and Purview are the company standard` }, { zh: '唔打。用 Entra ID 做 federation；將範圍限喺一個 project', en: `Do not fight. Federate from Entra ID; keep the scope to one project` }] },
          { head: { zh: 'BI report', en: 'BI reporting' }, cells: [{ zh: 'Power BI user 基礎大；Fabric F64 以上唔使逐個 viewer 買牌 [!fact]', en: `Large Power BI base; from Fabric F64 up, viewers need no separate licence [!fact]` }, { zh: '通常唔打。如果需求只係呢樣，qualify out', en: `Usually do not fight. If this is the whole need, qualify out` }] },
          { head: { zh: '大規模或者營銷 data 分析', en: 'Large-scale or marketing analytics' }, cells: [{ zh: 'Fabric 用 capacity 池；廣告同 GA4 data 要另外搬入去', en: `Fabric runs on a capacity pool; ad and GA4 data must be piped in` }, { zh: '打。BigQuery 喺 data 隔籬，按 query 或者 slot 收費', en: `Fight. BigQuery sits next to the data and bills per query or per slot` }] },
          { head: { zh: 'Data 上面嘅 AI 同 agent', en: 'AI and agents on the data' }, cells: [{ zh: 'Microsoft Foundry 係多 model （包括 OpenAI 同 Claude）[!fact]', en: `Microsoft Foundry is multi-model (OpenAI and Claude included) [!fact]` }, { zh: '視乎情況。Google 嘅優勢係第一方 model 同 data platform 嘅整合；唔好聲稱「只有我哋有多 model」', en: `It depends. Google's edge is first-party models integrated with the data platform; do not claim "only we are multi-model"` }] },
          { head: { zh: '商業關係', en: 'Commercial relationship' }, cells: [{ zh: '現有 Enterprise Agreement 同未用完嘅承諾', en: `An existing Enterprise Agreement and unspent commitment` }, { zh: '細起步；用有現成 contract 嘅 partner；未用完嘅 competitor 承諾對買家嚟講係「免費」嘅，要正視', en: `Start small; use a partner already under contract; unspent competitor commitment is "free" money to the buyer, so face it` }] },
        ],
        caption: { zh: '價錢同產品事實截至 2026-12-12 [!fact]；「打／唔打」係作者嘅判斷 [!assume]。', en: `Prices and product facts as of 2026-12-12 [!fact]; the fight / do-not-fight calls are the author's judgement [!assume].` },
      },
    },

    /* ======================= wrap-up ======================= */
    { t: 'h', id: 'pattern', text: { zh: '八個答案嘅共通骨架', en: 'The skeleton all eight answers share' } },
    {
      t: 'cards', cols: 3,
      items: [
        { title: { zh: '第一句係結論', en: 'The first sentence is the conclusion' }, body: { zh: '「我嘅預設係 AlloyDB…」「我會落三注…」「我唔會嘗試取代 Microsoft…」。冇一個答案由背景開始。', en: `"My default is AlloyDB…", "I'd make three bets…", "I wouldn't try to displace Microsoft…". None starts with background.` }, kind: 'app' },
        { title: { zh: '數字有出處同限制', en: 'Numbers carry a source and a caveat' }, body: { zh: '「按 Synergy 嘅數字」「list price，2026 年 12 月」「呢啲係我嘅假設」「嗰份係 Google 委託嘅」。', en: `"On Synergy's numbers", "at list, as of December 2026", "these are my assumptions", "Google commissioned it".` }, kind: 'analytics' },
        { title: { zh: '有一句講相反情況', en: 'One sentence for the opposite case' }, body: { zh: '幾時推薦 Snowflake、幾時叫 GSI 唔好投資、幾時叫 CFO 等、幾時 qualify out。', en: `When to recommend Snowflake, when to tell the GSI not to invest, when to tell the CFO to wait, when to qualify out.` }, kind: 'gov' },
      ],
    },
    { t: 'say', audience: { zh: '任何案例題嘅開場', en: 'Opening for any case' }, en: `Let me give you my answer first, then the three reasons behind it, and then where I'd recommend the opposite.`, zh: '我先講答案，再講背後三個理由，然後講喺咩情況下我會建議相反嘅做法。' },

    {
      t: 'quiz', id: 'quiz:interview/cases',
      questions: [
        {
          q: { zh: '一個客嘅 data 九成喺 AWS S3，分析團隊用 Snowflake 用得好順。佢問你應唔應該轉 BigQuery。最好嘅回應係？', en: `A customer has ninety percent of its data in AWS S3 and a happy analytics team on Snowflake. They ask whether to move to BigQuery. What is the best response?` },
          options: [
            { zh: '建議全面 migration，並提出 migration funding。', en: `Recommend a full migration and offer migration funding.` },
            { zh: '話佢而家嘅選擇合理；問有冇一個新 workload（例如 Google Ads data 或者 AI 用例）值得喺隔籬試，並用 Iceberg 共存。', en: `Say the current choice is reasonable; ask whether one new workload (Google Ads data, or an AI use case) is worth trying alongside, coexisting through Iceberg.` },
            { zh: '話 Snowflake 仲未賺錢，長遠有風險。', en: `Say Snowflake is still loss-making and risky in the long run.` },
            { zh: '俾一份 BigQuery 對 Snowflake 嘅 benchmark。', en: `Hand over a BigQuery versus Snowflake benchmark.` },
          ],
          answer: 1,
          explain: { zh: 'Data 重心同團隊滿意度都指向留低。搬 data 要俾 egress 同重寫 pipeline。老實嘅做法係承認，然後搵一個 data 重心啱 Google 嘅新 workload。Snowflake 產品收入增長緊 45%（截至 2026 年 10 月嗰季），用「有風險」嚇客唔成立。', en: `Data gravity and team satisfaction both point to staying. Moving data means egress and rewritten pipelines. The honest move is to concede and look for one new workload where gravity favours Google. Snowflake's product revenue grew 45% in the quarter to October 2026, so scaring the customer with "risk" does not hold.` },
        },
        {
          q: { zh: '一間電子錢包公司話：「我哋要 Spanner，因為我哋係全球業務。」佢而家每秒 300 筆寫入，用緊 PostgreSQL，有好多 PL/pgSQL。你點回應？', en: `An e-wallet says: "We need Spanner because we are a global business." Today it does 300 writes a second on PostgreSQL with a lot of PL/pgSQL. How do you respond?` },
          options: [
            { zh: '同意，並建議 multi-region Spanner。', en: `Agree and propose multi-region Spanner.` },
            { zh: '問兩條問題：兩年後嘅高峰寫入量，同 region 故障時可以接受丟失幾多 data。按而家嘅數字，AlloyDB 好可能夠，而且 migration 風險低好多。', en: `Ask two questions: peak writes in two years, and tolerable data loss if a region fails. On today's numbers AlloyDB is probably enough, with far lower migration risk.` },
            { zh: '話 Spanner 太貴，建議 Cloud SQL。', en: `Say Spanner is too expensive and propose Cloud SQL.` },
            { zh: '建議 BigQuery，因為佢可以 scaling 到 petabyte。', en: `Propose BigQuery because it scales to petabytes.` },
          ],
          answer: 1,
          explain: { zh: '「全球」唔係分辨因素；寫入量同 RPO 先係。每秒 300 筆遠低於一部主機嘅上限，而大量 PL/pgSQL 意味住搬去 Spanner 要重寫。「Spanner 太貴」亦唔準確：regional 細規模唔貴。BigQuery 唔做 OLTP。', en: `"Global" is not a discriminator; write volume and RPO are. Three hundred writes a second is far below one primary's ceiling, and heavy PL/pgSQL means a rewrite on Spanner. "Too expensive" is also inaccurate: regional Spanner is not expensive at small scale. BigQuery does not do OLTP.` },
        },
        {
          q: { zh: '一個 GSI 合夥人話：「你哋話每一元 consumption 有七元 partner 收入。保證到咩？」你點答？', en: `A GSI partner says: "You claim seven dollars of partner revenue per dollar of consumption. Can you guarantee that?" How do you answer?` },
          options: [
            { zh: '「係，呢個係 Canalys 嘅研究結果。」', en: `"Yes, that is what the Canalys study found."` },
            { zh: '「保證唔到。嗰個係 Google 委託研究入面嘅『最多』數字，係三年期、覆蓋全生命週期嘅 partner。我寧願用你嘅 rate card 同三個指名客戶，同你一齊計返你自己個數。」', en: `"No. It's an 'up to' figure from a study Google commissioned, over three years, for partners covering the full lifecycle. I'd rather build your own number with you from your rate card and three named accounts."` },
            { zh: '「實際數字通常仲高。」', en: `"The real figure is usually even higher."` },
            { zh: '轉話題去講 Google Cloud 嘅增長。', en: `Change the subject to Google Cloud's growth.` },
          ],
          answer: 1,
          explain: { zh: '嗰個數字係「最多 7.05 美元」，出自 Google 委託嘅 Canalys 研究（2025 年 6 月發表）。照直講佢嘅限制，再提出用對方自己嘅數字計，先係一個 managing partner 會信嘅答案。', en: `The figure is "up to $7.05" from a Canalys study commissioned by Google (published June 2025). Stating its limits and offering to compute with the partner's own numbers is the answer a managing partner will believe.` },
        },
        {
          q: { zh: '你管住 pilot 資金。一個 seller 要求 funding 一個 GenAI pilot：個客好大，但冇業務負責人，亦冇 baseline。你點做？', en: `You control pilot funding. A seller wants a GenAI pilot funded: the customer is large, but there is no business owner and no baseline. What do you do?` },
          options: [
            { zh: '批，因為個客夠大。', en: `Approve, because the customer is large.` },
            { zh: '拒絕，叫個 seller 自己諗辦法。', en: `Decline and leave the seller to work it out.` },
            { zh: '暫時唔批 pilot，但 funding 一個細 workshop，目標係搵出業務負責人同 baseline；有咗先批 pilot。', en: `Hold the pilot, but fund a small workshop whose goal is to find the business owner and the baseline; fund the pilot once they exist.` },
            { zh: '批一半金額。', en: `Approve half the amount.` },
          ],
          answer: 2,
          explain: { zh: '冇業務負責人同 baseline 係 pilot 上唔到 production 嘅頭號原因。淨係拒絕會令你同 field 對立；批一半只係平啲嘅失敗。將錢用喺補齊入場條件，先至係同 seller 企埋一邊而又守住紀律。', en: `No business owner and no baseline is the leading cause of pilots never reaching production. A flat refusal sets you against the field; half the money is just a cheaper failure. Spending on closing the entry conditions keeps you on the seller's side while holding the discipline.` },
        },
        {
          q: { zh: '面試官問：「點樣增加 ASEAN 嘅 consumption？」你答咗三注。佢追問：「你點知 bottleneck 係 partner delivery 能力？」最好嘅答法？', en: `The interviewer asks how to increase ASEAN consumption and you give three bets. The follow-up: "How do you know the bottleneck is partner delivery capacity?" What is the best answer?` },
          options: [
            { zh: '「因為業界報告都係咁講。」', en: `"Because industry reports all say so."` },
            { zh: '「我唔知，呢個係假設。我會睇三個數去驗證：pilot 轉 production 嘅比率、pilot 完到 go-live 嘅日數、同重點 partner 嘅人手 utilization。如果 bottleneck 其實係需求，我會將第二注嘅錢調去 funnel 頂。」', en: `"I don't; it's a hypothesis. I'd check three numbers to test it: pilot-to-production conversion, days from pilot end to go-live, and staffing utilisation at the priority partners. If the bottleneck turns out to be demand, I'd move the money from bet two to the top of the funnel."` },
            { zh: '「我以前喺呢個市場做過，我好肯定。」', en: `"I've worked in this market and I'm certain."` },
            { zh: '「Google 內部 data 顯示係咁。」', en: `"Google's internal data shows it."` },
          ],
          answer: 1,
          explain: { zh: '你冇內部 data，亦冇公開嘅 ASEAN 國家級 data。承認係假設、講點樣驗證、再講如果錯咗會點改，正正係呢條追問想睇嘅嘢。聲稱知道 Google 內部 data 係最差嘅選項。', en: `You have no internal data, and there is no public country-level data for ASEAN. Admitting it is a hypothesis, saying how to test it and what you would change if wrong is exactly what the follow-up is looking for. Claiming to know Google's internal data is the worst option.` },
        },
        {
          q: { zh: '一位 CFO 話：「按 usage 收費即係冇上限，我唔會簽。」邊個回應最好？', en: `A CFO says: "Usage-based pricing means no ceiling. I won't sign that." Which response is best?` },
          options: [
            { zh: '「其實長遠嚟講按 usage 係最平嘅。」', en: `"Actually, pay-per-use is the cheapest in the long run."` },
            { zh: '「呢個擔心合理。我哋可以用承諾 capacity 加硬上限：每個團隊每日嘅配額、每條 query 嘅最大 bytes scanned，同一個你批准嘅年度承諾。bill 嘅上限由你定。」', en: `"That's a fair concern. We'd use committed capacity with hard limits: a daily quota per team, a maximum scan per query, and an annual commitment you approve. You set the ceiling on the bill."` },
            { zh: '「其他客都冇呢個問題。」', en: `"Other customers have not had this problem."` },
            { zh: '「Serverless architecture 會自動優化成本。」', en: `"The serverless architecture optimises cost automatically."` },
          ],
          answer: 1,
          explain: { zh: '先承認擔心，再用具體機制回應：reservation 嘅最大 slot 數、自訂每日配額、maximum bytes billed 同承諾 discount 都係 BigQuery 文件記載嘅功能。「自動優化」同「其他客冇事」都冇處理佢嘅擔心。', en: `Concede the concern, then answer with mechanisms: maximum slots on a reservation, custom daily quotas, maximum bytes billed and commitment discounts are all documented BigQuery features. "Optimises automatically" and "others were fine" do not address the worry.` },
        },
        {
          q: { zh: '一個全 Microsoft 嘅客，需求係中等 data 量嘅 Power BI report，同埋喺 Office 入面用 Copilot。冇業務部門有未解決嘅 data 問題。你點做？', en: `An all-Microsoft customer needs Power BI reporting on moderate data and Copilot inside Office. No business unit has an unsolved data problem. What do you do?` },
          options: [
            { zh: '提出用 Gemini Enterprise 取代 Copilot，因為 model 好啲。', en: `Propose replacing Copilot with Gemini Enterprise because the model is better.` },
            { zh: '安排一個 BigQuery 對 Fabric 嘅 POC。', en: `Arrange a BigQuery versus Fabric POC.` },
            { zh: 'Qualify out：話個客 Microsoft 係啱嘅選擇，保持關係，將你同 partner 嘅時間用喺贏到嘅客度。', en: `Qualify out: tell the customer Microsoft is the right choice, keep the relationship, and spend your time and the partner's on accounts you can win.` },
            { zh: '提供大額 credits 去開個頭。', en: `Offer large credits to get started.` },
          ],
          answer: 2,
          explain: { zh: '冇業務問題、冇 data 重心優勢、冇 sponsor。喺呢度 consumption partner 嘅售前資源會傷害你同 partner 嘅關係。識得放棄同識得贏一樣係呢份工嘅判斷力。', en: `No business problem, no data-gravity advantage, no sponsor. Burning the partner's pre-sales effort here damages your relationship with the partner. Knowing when to walk away is as much part of the job as knowing how to win.` },
        },
      ],
    },

    {
      t: 'sources',
      items: [
        { label: 'BigQuery pricing (on-demand, editions, Omni, CUD)', url: 'https://cloud.google.com/bigquery/pricing', date: '2026-12-12' },
        { label: 'BigQuery cost-control best practices', url: 'https://docs.cloud.google.com/bigquery/docs/best-practices-costs', date: '2026-12-12' },
        { label: 'Lakehouse release notes (catalog federation incl. Snowflake Horizon, GA 2026-11-02)', url: 'https://docs.cloud.google.com/lakehouse/docs/release-notes', date: '2026-12-12' },
        { label: 'Snowflake pricing guide (credit prices by region)', url: 'https://snowflake.com/pricing/pricing-guide', date: '2026-12-12' },
        { label: 'Snowflake Q3 FY27 results coverage (product revenue +45%)', url: 'https://itbrief.com.au/story/snowflake-raises-outlook-as-ai-products-drive-growth', date: '2026-12-12' },
        { label: 'Spanner pricing', url: 'https://cloud.google.com/spanner/pricing', date: '2026-12-12' },
        { label: 'Spanner SLA', url: 'https://cloud.google.com/spanner/sla', date: '2026-12-12' },
        { label: 'Spanner editions overview', url: 'https://docs.cloud.google.com/spanner/docs/editions-overview', date: '2026-12-12' },
        { label: 'Spanner PostgreSQL interface', url: 'https://docs.cloud.google.com/spanner/docs/postgresql-interface', date: '2026-12-12' },
        { label: 'Spanner performance (per-node throughput)', url: 'https://docs.cloud.google.com/spanner/docs/performance', date: '2026-12-12' },
        { label: 'AlloyDB overview', url: 'https://docs.cloud.google.com/alloydb/docs/overview', date: '2026-12-12' },
        { label: 'AlloyDB cross-region replication', url: 'https://docs.cloud.google.com/alloydb/docs/cross-region-replication/about-cross-region-replication', date: '2026-12-12' },
        { label: 'AlloyDB SLA', url: 'https://cloud.google.com/alloydb/sla', date: '2026-12-12' },
        { label: 'Dojo customer story (Spanner)', url: 'https://cloud.google.com/customers/dojo', date: '2026-12-12' },
        { label: 'Mercari chose Spanner for Merpay', url: 'https://cloud.google.com/blog/products/databases/mercari-chose-cloud-spanner-to-help-power-merpay', date: '2026-12-12' },
        { label: 'Alphabet Q3 2026: Google Cloud revenue and operating income', url: 'https://www.verdict.co.uk/alphabet-reports-25-revenue-growth-q3-2026/', date: '2026-12-12' },
        { label: 'Synergy Research Q3 2026 cloud market share (via TechInsights)', url: 'https://techinsights.com/blog/global-cloud-market-q3-2026-growth', date: '2026-12-12' },
        { label: 'Accenture Gemini Enterprise Business Group (8 Sep 2026)', url: 'https://newsroom.accenture.com/news/2026/accenture-and-google-cloud-deepen-partnership-with-formation-of-new-accenture-gemini-enterprise-business-group', date: '2026-12-12' },
        { label: 'Google Cloud partner ecosystem and the $750M fund (22 Apr 2026)', url: 'https://cloud.google.com/blog/topics/partners/how-google-cloud-partner-ecosystem-is-building-the-agentic-enterprise', date: '2026-12-12' },
        { label: 'Canalys partner ecosystem multiplier study (Google-commissioned)', url: 'https://cloud.google.com/blog/topics/partners/new-study-on-maximizing-partner-growth-with-google-cloud/', date: '2026-12-12' },
        { label: 'Partner Services Funds and Deal Acceleration Funds (consumption packs post)', url: 'https://cloud.google.com/blog/topics/partners/partner-consumption-packs-accelerate-journey-to-the-cloud', date: '2026-12-12' },
        { label: 'SPI 2026 benchmark: billable utilisation 66.4% (via Deltek)', url: 'https://www.deltek.com/resources/articles/professional-services-billable-utilization-historic-low/', date: '2026-12-12' },
        { label: 'MIT NANDA "GenAI Divide" coverage (95% figure)', url: 'https://finance.yahoo.com/news/mit-report-95-generative-ai-105412686.html', date: '2026-12-12' },
        { label: 'Gartner: over 40% of agentic AI projects cancelled by end of 2027', url: 'https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027', date: '2026-12-12' },
        { label: 'McKinsey State of AI 2025', url: 'https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai-2025', date: '2026-12-12' },
        { label: 'BIDV customer story (Cloud Ace)', url: 'https://cloud.google.com/customers/bidv', date: '2026-12-12' },
        { label: 'Google Cloud region in Thailand (21 Jan 2026)', url: 'https://www.googlecloudpresscorner.com/2026-01-21-Google-Cloud-Launches-New-Cloud-Region-in-Thailand,-Bolstering-its-Commitment-to-Advancing-the-Countrys-AI-Driven-Digital-Economy', date: '2026-12-12' },
        { label: 'MAS Guidelines on Outsourcing (Banks) and Notice 658', url: 'https://www.mas.gov.sg/regulation/guidelines/guidelines-on-outsourcing-banks', date: '2026-12-12' },
        { label: 'Delivery Hero: finance data on BigQuery', url: 'https://cloud.google.com/customers/deliveryherounifiedglobalfinancedata', date: '2026-12-12' },
        { label: 'Google Cloud borderless Lakehouse (Forrester TEI claim)', url: 'https://cloud.google.com/solutions/data-lakehouse', date: '2026-12-12' },
        { label: 'Microsoft FY27 Q1 results (Azure +48%)', url: 'https://www.microsoft.com/en-us/investor/earnings/fy-2027-q1/press-release-webcast', date: '2026-12-12' },
        { label: 'Microsoft 365 E7 and Copilot pricing (Directions on Microsoft)', url: 'https://www.directionsonmicrosoft.com/m365-e7-to-launch-may-1-for-99-per-user-per-month/', date: '2026-12-12' },
        { label: 'Microsoft Fabric pricing (F SKUs)', url: 'https://azure.microsoft.com/en-us/pricing/details/microsoft-fabric/', date: '2026-12-12' },
        { label: 'Microsoft Foundry (multi-model)', url: 'https://azure.microsoft.com/en-us/products/ai-foundry', date: '2026-12-12' },
        { label: 'Gemini Enterprise FAQ (connectors, identity)', url: 'https://cloud.google.com/gemini/faq', date: '2026-12-12' },
      ],
    },
  ],
};
