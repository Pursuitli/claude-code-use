import type { Chapter } from '../../types';

export const chapter: Chapter = {
  id: 'interview/reasoning',
  title: { zh: '推理方法與高層溝通', en: 'Reasoning methods and executive communication' },
  summary: {
    zh: '呢章唔俾你背答案。佢教你七套推理次序去拆未見過嘅題目，再教你點樣用結論先行嘅英文，喺九十秒內對住 CFO、CDO 或者 Google VP 講清楚一個決定。',
    en: `This chapter gives you no answers to memorise. It teaches seven reasoning orders for questions you have not seen, then how to deliver a decision in ninety seconds of answer-first English to a CFO, a CDO or a Google VP.`,
  },
  minutes: 30,
  outcomes: [
    { zh: '聽到一條未見過嘅題目，十秒內認得出佢屬於邊一類，並用嗰類嘅推理次序開口', en: `Classify an unfamiliar question within ten seconds and start with the reasoning order for that type` },
    { zh: '用「結論 → 三個理由 → 風險 → 要求」喺九十秒內用英文答完', en: `Answer in ninety seconds of English using conclusion, three reasons, risk, ask` },
    { zh: '對五個 C-level 角色分別用佢哋自己嘅 metric 講 data 同 AI', en: `Speak about data and AI to five C-level personas in their own metrics` },
    { zh: '唔識嘅時候識得點樣答，而唔係作一個產品事實', en: `Handle what you do not know without inventing a product fact` },
    { zh: '有一份十四日嘅溫習計劃，每日指向 portal 入面嘅章節', en: `Follow a 14-day revision plan that points into the portal's chapters` },
  ],
  blocks: [
    {
      t: 'p',
      body: {
        zh: '你嘅強項係 sales、partner 同 AI 應用；弱項係 data infrastructure。面試官好快會搵到條邊界。準備五十條答案幫唔到你應付第五十一條；準備七套推理次序先得。呢章先講面試其實測緊乜，再逐套教，最後處理英文表達。',
        en: `Your strengths are sales, partnerships and AI applications; your gap is data infrastructure. An interviewer finds that boundary quickly. Fifty prepared answers do not help with question fifty-one; seven reasoning orders do. This chapter starts with what the interview is testing, then teaches each order, then deals with English delivery.`,
      },
    },
    {
      t: 'callout', kind: 'conv', title: { zh: '先講清楚：我哋唔知道嘅嘢', en: 'First, what nobody outside knows' },
      body: {
        zh: `Google 呢個職位實際嘅面試流程、評分表同評審準則**並無公開**。呢章入面所有「面試官想睇乜」嘅講法，都係由職位描述嘅六項要求推斷出嚟 [!assume]，再加上資深 partner／ecosystem 系統職位面試嘅一般做法 [!conv]。公開嘅應徵者分享通常提到幾個方向：同職位相關嘅知識、處理陌生問題嘅思考方式、領導力、同人合作嘅方式 [!conv]。當佢係背景，唔好當係內部消息。`,
        en: `Google's actual interview process, scorecard and rubric for this role are **not public**. Every statement here about "what the interviewer wants" is inferred from the six qualifications in the job description [!assume], plus general practice in senior partner and ecosystem interviews [!conv]. Public candidate accounts commonly mention a few dimensions: role-related knowledge, how you think through unfamiliar problems, leadership, and how you work with people [!conv]. Treat that as context, not inside knowledge.`,
      },
    },
    {
      t: 'flow',
      d: {
        title: { zh: '由一條陌生題目到一個九十秒答案', en: 'From an unfamiliar question to a ninety-second answer' },
        cols: [
          { label: { zh: '聽', en: 'Listen' }, nodes: [
            { id: 'q', label: { zh: '陌生題目', en: 'New question' }, kind: 'source', note: { zh: '唔好即刻答。用一句覆述題目，或者問一條澄清問題。呢五秒係你最平嘅思考時間。', en: `Do not answer at once. Restate the question in one sentence or ask one clarifying question. Those five seconds are the cheapest thinking time you will get.` } },
          ] },
          { label: { zh: '分類', en: 'Classify' }, nodes: [
            { id: 't1', label: { zh: '選型／對比', en: 'Select / compare' }, kind: 'transform', note: { zh: '「幾時用 X？」「點解 X 唔係 Y？」用工具 1 同 2。', en: `"When would you use X?" "Why X over Y?" Use toolkits 1 and 2.` } },
            { id: 't2', label: { zh: '策略／投資', en: 'Strategy / invest' }, kind: 'transform', note: { zh: '「點樣增長？」「點樣分配預算？」「估吓有幾大？」用工具 3、4、6。', en: `"How would you grow…?" "How would you allocate…?" "How big is…?" Use toolkits 3, 4 and 6.` } },
            { id: 't3', label: { zh: '人／經歷', en: 'People / past' }, kind: 'transform', note: { zh: '「兩個 partner 爭同一個客」「講一次你…」用工具 5 同 7。', en: `"Two partners want the same account." "Tell me about a time…" Use toolkits 5 and 7.` } },
          ] },
          { label: { zh: '推理', en: 'Reason' }, nodes: [
            { id: 'r', label: { zh: '行嗰套次序', en: 'Walk the order' }, sub: { zh: '講出聲', en: 'aloud' }, kind: 'analytics', note: { zh: '邊諗邊講你行緊邊一步。面試官評估嘅係你點諗，唔止係你個答案。', en: `Say which step you are on as you think. The interviewer is assessing how you think, not only where you land.` } },
          ] },
          { label: { zh: '表達', en: 'Deliver' }, nodes: [
            { id: 'a', label: { zh: '結論先行', en: 'Answer first' }, sub: { zh: '90 秒', en: '90 seconds' }, kind: 'app', note: { zh: '推理係由下而上，表達係由上而下：結論 → 三個理由 → 風險 → 要求。', en: `You reason bottom-up and deliver top-down: conclusion, three reasons, risk, ask.` } },
            { id: 'c', label: { zh: 'Trade-off 同反面', en: 'Trade-off' }, sub: { zh: '幾時相反', en: 'when opposite' }, kind: 'gov', note: { zh: '每個答案都要有一句「喺咩情況下我會建議相反嘅做法」。呢句分開資深同宣傳。', en: `Every answer carries one sentence on when you would recommend the opposite. That sentence separates seniority from marketing.` } },
          ] },
        ],
        edges: [
          { from: 'q', to: 't1' }, { from: 'q', to: 't2' }, { from: 'q', to: 't3' },
          { from: 't1', to: 'r' }, { from: 't2', to: 'r' }, { from: 't3', to: 'r' },
          { from: 'r', to: 'a', animated: true }, { from: 'r', to: 'c', animated: true },
        ],
        caption: { zh: '撳每個節點睇說明。分類同推理次序係行業慣用做法 [!conv]，唔係 Google 官方方法。', en: `Click a node for its note. The classification and the orders are common practice [!conv], not an official Google method.` },
      },
    },

    /* ---------------- 1. what is tested ---------------- */
    { t: 'h', id: 'what-is-tested', text: { zh: '一、呢個面試其實測緊乜', en: '1. What this interview is really testing' } },
    {
      t: 'p',
      body: {
        zh: '職位描述列咗六項優先條件。每一題都可以對返其中一兩項。下面 張 table 講每一項嘅強訊號同弱訊號聽落係點，同埋弱嘅話應該返去邊一章。',
        en: `The job description lists six preferred qualifications. Every question maps to one or two of them. The table shows what a strong and a weak signal sound like for each, and which chapter to revisit if yours is weak.`,
      },
    },
    {
      t: 'matrix',
      m: {
        title: { zh: '六項條件：強訊號對弱訊號', en: 'Six qualifications: strong versus weak signals' },
        cols: [{ zh: 'JD 條件', en: 'JD qualification' }, { zh: '強訊號聽落係點', en: 'A strong signal sounds like' }, { zh: '弱訊號聽落係點', en: 'A weak signal sounds like' }, { zh: '溫返邊度', en: 'Revise' }],
        rows: [
          {
            head: { zh: '1. Data + AI 與業務線流利度', en: '1. Data + AI and line-of-business fluency' },
            cells: [
              { zh: '由 workload 講起：「寫入量一部主機頂唔頂得住？要唔要跨 region 零 RPO？」先講機制同限制，再講產品名，最後講返 CFO 關心嘅數字。', en: `Starts from the workload: "can one primary carry the writes, and do you need zero RPO across regions?" Mechanism and limits first, product name second, then the number a CFO cares about.` },
              { zh: '背產品清單同宣傳語：「Spanner 係全球規模嘅 database」。一追問機制或者價錢就停。舊名新名混亂。', en: `Recites the product list and taglines: "Spanner is a globally scalable database." Stops at the first follow-up on mechanism or price. Mixes old and new names.` },
              { zh: '[database 基礎](/gcp/foundations/databases/)、[operational database](/gcp/products/operational/)、[BigQuery 效能與成本](/gcp/bigquery/performance-cost/)、[AI platform 地圖](/gcp/ai/platform/)', en: `[Database fundamentals](/gcp/foundations/databases/), [Operational databases](/gcp/products/operational/), [BigQuery performance and cost](/gcp/bigquery/performance-cost/), [AI platform map](/gcp/ai/platform/)` },
            ],
          },
          {
            head: { zh: '2. SI、GSI 與 AI 原生 ecosystem', en: '2. SI, GSI and AI-native ecosystem' },
            cells: [
              { zh: '用 partner 嘅損益表講嘢：utilization、bench 成本、fixed-price 嘅風險由邊個揹。講得出點解一個 managing partner 會話「唔投資」。', en: `Speaks in the partner's P&L: utilisation, bench cost, who carries fixed-price risk. Can explain why a managing partner would say no.` },
              { zh: '只講 Google 想要乜：「我哋要 partner 攞多啲認證」。當 partner 係渠道，唔係一盤有自己 margin 嘅生意。', en: `Talks only about what Google wants: "we need partners to get more certifications." Treats the partner as a channel, not a business with its own margin.` },
              { zh: '[consultant 業務單位 economics](/gcp/partners/economics/)、[六個財務計算機](/gcp/partners/calculators/)、[Co-sell 與誘因對齊](/gcp/partners/alignment/)', en: `[Services unit economics](/gcp/partners/economics/), [Six calculators](/gcp/partners/calculators/), [Co-sell and incentive alignment](/gcp/partners/alignment/)` },
            ],
          },
          {
            head: { zh: '3. competitive deal 執行', en: '3. Competitive deal execution' },
            cells: [
              { zh: '先承認 competitor 真實嘅強項，再講喺呢個客人身上邊個因素會分勝負，最後講幾時應該讓 competitor 贏或者同 competitor 共存。', en: `Concedes the competitor's real strength, names the factor that decides it for this customer, and says when to let the competitor win or coexist.` },
              { zh: '「BigQuery 快啲平啲」。冇條件、冇數字、冇輸嘅情況。', en: `"BigQuery is faster and cheaper." No conditions, no numbers, no losing case.` },
              { zh: '[正面交鋒](/gcp/competitive/head-to-head/)、[競爭情境演練](/gcp/competitive/scenarios/)、[sales 生命週期](/gcp/deals/lifecycle/)', en: `[Head to head](/gcp/competitive/head-to-head/), [Competitive scenarios](/gcp/competitive/scenarios/), [Sales lifecycle](/gcp/deals/lifecycle/)` },
            ],
          },
          {
            head: { zh: '4. ROI 與 delivery 紀律', en: '4. Investment ROI and delivery rigor' },
            cells: [
              { zh: '每筆錢都有假設、milestone 同停損條件。分得清 leading metric （有 success criteria 嘅 pilot）同 lagging metric （consumption）。', en: `Every dollar has an assumption, a milestone and a kill criterion. Separates leading indicators (pilots with success criteria) from lagging ones (consumption).` },
              { zh: '「我會投資喺最好嘅 partner 度」。冇講點定義最好、幾時停。', en: `"I would invest in the best partners." No definition of best, no stopping rule.` },
              { zh: '[投資與 delivery 紀律](/gcp/roi/rigor/)、[funnel dashboard](/gcp/roi/funnel/)', en: `[Investment and delivery discipline](/gcp/roi/rigor/), [Funnel dashboard](/gcp/roi/funnel/)` },
            ],
          },
          {
            head: { zh: '5. AI 原生與分析速度', en: '5. AI-native and analytical velocity' },
            cells: [
              { zh: '講得出自己每星期點樣用 agent 同 scorecard 做實事，同埋點樣驗證 AI 嘅輸出先至行動。你有真實經驗，要用。', en: `Describes concretely how you use agents and scorecards each week and how you validate the output before acting. You have real experience here; use it.` },
              { zh: '「我成日用 AI 提高生產力」。冇例子、冇講點樣查錯。', en: `"I use AI a lot for productivity." No example, no validation step.` },
              { zh: '[AI 原生工作方法](/gcp/ai-native/playbook/)、[APAC Partner dashboard](/gcp/ai-native/dashboard/)', en: `[AI-native playbook](/gcp/ai-native/playbook/), [APAC partner dashboard](/gcp/ai-native/dashboard/)` },
            ],
          },
          {
            head: { zh: '6. 高層氣場與清晰度', en: '6. Executive presence and clarity' },
            cells: [
              { zh: '第一句就係結論。九十秒內講完。數字有出處同限制。被質疑時唔急唔辯，先確認對方嘅擔心再答。', en: `The first sentence is the conclusion. Done in ninety seconds. Numbers come with a source and a caveat. When challenged, acknowledges the concern before answering.` },
              { zh: '由背景講起，三分鐘後先到重點。用形容詞代替數字。被打斷就亂。', en: `Starts with background and reaches the point after three minutes. Adjectives instead of numbers. Loses the thread when interrupted.` },
              { zh: '呢一章，同埋[八個案例演練](/gcp/interview/cases/)', en: `This chapter, and the [eight case exercises](/gcp/interview/cases/)` },
            ],
          },
        ],
        caption: { zh: '「強／弱訊號」係作者根據 JD 同一般面試做法嘅推斷 [!assume]，唔係 Google 嘅評分準則。', en: `The strong and weak signals are the author's inference from the JD and general interview practice [!assume], not Google's rubric.` },
      },
    },

    /* ---------------- 2. toolkits ---------------- */
    { t: 'h', id: 'toolkits', text: { zh: '二、七套推理工具（加一套：唔識點算）', en: '2. Seven reasoning toolkits (plus one for when you do not know)' } },
    {
      t: 'callout', kind: 'key',
      body: {
        zh: '每套工具都係一個**次序**，唔係一個答案。用法：聽完題目，講一句「Let me structure this」，然後照次序行。每套後面有一個細例子，數字凡係示意都會標明。',
        en: `Each toolkit is an **order**, not an answer. To use one: after the question, say "Let me structure this," then walk the order. Each is followed by a small worked example; illustrative numbers are labelled.`,
      },
    },

    { t: 'p', body: { zh: '**工具 1：產品選型題**（「呢個客應該用乜？」「幾時用 X？」）', en: `**Toolkit 1: product selection** ("what should this customer use?", "when would you use X?")` } },
    {
      t: 'steps',
      items: [
        { title: { zh: 'Workload 形狀', en: 'Workload shape' }, body: { zh: '先問係分析定係服務應用（serving）？讀多定寫多？data 量、併發、latency 要求係點？\n\n例子：一間印尼電子錢包，付款 ledger 每秒幾千筆寫入，要 real-time 查餘額。呢個係 OLTP serving，唔係分析。', en: `Is it analytics or serving an application? Read-heavy or write-heavy? What volume, concurrency and latency?\n\nExample: an Indonesian e-wallet's payment ledger takes several thousand writes per second and must return balances instantly. That is OLTP serving, not analytics.` } },
        { title: { zh: '限制', en: 'Constraints' }, body: { zh: 'Availability 同 RPO、data 要留喺邊個國家、現有應用依賴邊種 SQL、團隊識乜、預算下限。\n\n例子：監管要求 data 留喺印尼；應用係自己寫嘅，冇用大量 PostgreSQL extension；唔接受 region 故障時丟失 deal。', en: `Availability and RPO, data residency, which SQL dialect the application depends on, team skills, the cost floor.\n\nExample: the regulator requires data in Indonesia; the application is home-built with few PostgreSQL extensions; losing transactions in a failure is unacceptable.` } },
        { title: { zh: '收窄到兩個', en: 'Shortlist of two' }, body: { zh: '排除明顯唔啱嘅，剩返兩個。\n\n例子：BigQuery 唔做逐行低 latency deal，排除。剩返 AlloyDB（單一寫入主機）同 Spanner（寫入可以 horizontal scaling）[!fact]。', en: `Remove the clearly wrong options until two remain.\n\nExample: BigQuery does not serve row-level low-latency transactions, so it is out. That leaves AlloyDB (one write primary) and Spanner (writes scale out) [!fact].` } },
        { title: { zh: '分辨問題', en: 'The discriminating question' }, body: { zh: '搵一條答案會直接改變推薦嘅問題（[[discriminating-question|discriminating question]]）。\n\n例子：「兩年後嘅高峰寫入量，一部最大嘅主機頂唔頂得住？」', en: `Find the one question whose answer flips the recommendation.\n\nExample: "Will your peak write load two years from now fit on one large primary?"` } },
        { title: { zh: '推薦 + 代價 + 咩會令我改變主意', en: 'Recommendation, caveat, what would change my mind' }, body: { zh: '例子：「如果頂得住，我會推薦 AlloyDB，因為佢兼容 PostgreSQL，migration 風險低；代價係寫入只有一個主機。如果寫入會超過一部機，或者要跨 region 零 RPO，我會轉推 Spanner，並 reservation 時間重新設計 schema 同主鍵。」', en: `Example: "If it fits, I would recommend AlloyDB because it is PostgreSQL-compatible and the migration risk is low; the cost is a single write primary. If writes will outgrow one machine, or you need zero RPO across regions, I would switch to Spanner and budget time to redesign the schema and keys."` } },
      ],
    },

    { t: 'p', body: { zh: '**工具 2：「點解 X 唔係 Y」競爭題**', en: `**Toolkit 2: the "why X over Y" competitive question**` } },
    {
      t: 'steps',
      items: [
        { title: { zh: '承認（concede）', en: 'Concede' }, body: { zh: '先講 competitor 一個真實、具體嘅強項。咁樣你之後講嘅嘢先有人信。\n\n例子（BigQuery 對 Microsoft Fabric）：「Fabric 同 Power BI、Entra ID 同現有嘅 Enterprise Agreement 連埋一齊，對一間全 Microsoft 嘅公司嚟講，procurement 同 identity 管理幾乎零阻力。」', en: `Open with one real, specific strength of the competitor. It buys credibility for everything after.\n\nExample (BigQuery versus Microsoft Fabric): "Fabric comes with Power BI, Entra ID and the Enterprise Agreement the customer already has. For a Microsoft-standardised company, procurement and identity are almost frictionless."` } },
        { title: { zh: '重新定框到客人嘅成果', en: `Reframe to the customer's outcome` }, body: { zh: '由「邊個產品好」轉去「呢個客想達到乜」（[[reframe]]）。\n\n例子：「所以問題唔係邊個倉好啲，而係你想解決嘅係 report，定係幾十 TB 嘅營銷同 deal data 上面嘅分析同 AI。」', en: `Move from "which product is better" to "what is this customer trying to achieve".\n\nExample: "So the question is not which warehouse is better. It is whether the problem is reporting, or analytics and AI over tens of terabytes of marketing and transaction data."` } },
        { title: { zh: '分辨因素', en: 'Discriminator' }, body: { zh: '只講一至兩個喺呢個客身上真係有分別嘅因素（[[discriminator]]）。\n\n例子：收費單位唔同。Fabric 係買一個 capacity 池；BigQuery 可以按 query bytes scanned 或者按 slot 收費 [!fact]。usage 起伏大嘅工作，按 query 通常著數啲 [!conv]。', en: `Name only one or two factors that actually differ for this customer.\n\nExample: the pricing unit differs. Fabric is a purchased capacity pool; BigQuery can bill per bytes scanned or per slot [!fact]. Spiky workloads usually favour per-query billing [!conv].` } },
        { title: { zh: '證明', en: 'Proof' }, body: { zh: '一個數字或者一個公開客戶，講埋日期同出處。\n\n例子：「BigQuery on-demand 嘅 list price 係每 TiB 6.25 美元，每月頭 1 TiB 免費，呢個係 2026 年 12 月美國區嘅價錢。」[!fact]', en: `One number or one public customer, with its date and source.\n\nExample: "BigQuery on-demand lists at $6.25 per TiB scanned with the first TiB each month free; that is the US price as of December 2026." [!fact]` } },
        { title: { zh: '幾時我唔會推薦 X', en: 'When I would NOT recommend X' }, body: { zh: '例子：「如果你嘅需求主要係 Power BI report，data 量唔大，團隊全部識 T-SQL，咁留喺 Fabric 係合理嘅，我唔會叫你搬。」', en: `Example: "If the need is mostly Power BI reporting on modest data and the team is all T-SQL, staying on Fabric is reasonable and I would not ask you to move."` } },
      ],
    },

    { t: 'p', body: { zh: '**工具 3：增長策略／市場題**（「點樣喺 ASEAN 增加 consumption？」）', en: `**Toolkit 3: growth strategy and market questions** ("how would you increase consumption across ASEAN?")` } },
    {
      t: 'steps',
      items: [
        { title: { zh: '分段', en: 'Segment' }, body: { zh: '將市場切成唔重疊嘅幾份（[[mece|MECE]]）：按國家、行業、客戶類型（digital native 對傳統企業）。講明你揀邊個切法同點解。', en: `Cut the market into non-overlapping parts: by country, industry, or customer type (digital native versus traditional enterprise). Say which cut you chose and why.` } },
        { title: { zh: 'Driver tree（驅動因素樹）', en: 'Driver tree' }, body: { zh: '將結果拆成相乘嘅因素（[[driver-tree|driver tree]]）。Consumption = 活躍客戶數 × 每客 production workload 數 × 每個 workload 嘅 usage。每個分支問：邊個槓桿推得郁？', en: `Consumption = active customers × production workloads per customer × usage per workload. For each branch ask which lever moves it.` } },
        { title: { zh: '限制', en: 'Constraints' }, body: { zh: '邊個國家有 region、監管要求、partner 有幾多識做嘅人、competitor 喺邊度根深蒂固。', en: `Which countries have a region, regulatory requirements, partner delivery capacity, where competitors are entrenched.` } },
        { title: { zh: '三個押注', en: 'Three bets' }, body: { zh: '唔多過三個。每個講明推動邊個分支、喺邊個市場、搵邊類 partner。', en: `No more than three. For each: which branch it moves, in which market, with which type of partner.` } },
        { title: { zh: 'Metric', en: 'Metrics' }, body: { zh: '每個押注一個 [[leading-indicator|leading metric]]同一個 lagging metric，再加檢討日期。', en: `One leading and one lagging metric per bet, plus a review date.` } },
        { title: { zh: '風險', en: 'Risks' }, body: { zh: '最大嘅一至兩個風險，同埋你刻意唔做嘅嘢。完整例子見[案例 5](/gcp/interview/cases/)。', en: `The one or two largest risks, and what you deliberately will not do. A full worked example is in [case 5](/gcp/interview/cases/).` } },
      ],
    },

    { t: 'p', body: { zh: '**工具 4：投資分配題**（「俾你一筆預算，點分？」）', en: `**Toolkit 4: investment allocation** ("here is a budget; how do you split it?")` } },
    {
      t: 'steps',
      items: [
        { title: { zh: '目標', en: 'Objective' }, body: { zh: '先問清楚或者自己定：筆錢係用嚟買今年嘅 consumption，定係買 partner 明年嘅能力？時間範圍唔同，答案唔同。\n\n例子：一季有 20 萬美元 partner 資金，目標係十二個月內嘅 production workload [!illus]。', en: `Ask or state it: is the money buying this year's consumption or next year's partner capability? The horizon changes the answer.\n\nExample: $200K of partner funding for a quarter, with the objective of production workloads within twelve months [!illus].` } },
        { title: { zh: '選項', en: 'Options' }, body: { zh: '列出三至五個可以使錢嘅地方：workshop、pilot、partner 人員培訓、聯合市場活動、共同 delivery。', en: `List three to five places the money can go: workshops, pilots, partner enablement, joint marketing, co-delivery.` } },
        { title: { zh: '期望值同見效時間', en: 'Expected value and time-to-impact' }, body: { zh: '每個選項估：成功機會 × 成功時嘅回報（[[expected-value|期望值]]），同埋幾耐見效（[[time-to-impact]]）。講明啲數係假設。\n\n例子：一個 4 萬美元嘅 pilot，三成機會轉 production，轉咗每年 30 萬 consumption，期望值係 9 萬 [!illus]。', en: `For each option estimate probability × pay-off and how long it takes to show. Label the numbers as assumptions.\n\nExample: a $40K pilot with a 30% chance of reaching production worth $300K a year has an expected value of $90K [!illus].` } },
        { title: { zh: '組合同護欄', en: 'Portfolio and guardrails' }, body: { zh: '大部分放喺有證據嘅做法，一部分放喺建立能力，一小部分做實驗。護欄：單一 partner 唔多過某個比例；冇書面 success criteria 嘅 pilot 唔批。', en: `Most on what has evidence, some on building capability, a little on experiments. Guardrails: a cap per partner; no pilot funded without written success criteria.` } },
        { title: { zh: '停損條件', en: 'Kill criteria' }, body: { zh: '[[kill-criteria|停損條件]]要喺使錢之前寫低：到邊日、達唔到邊個數，就停同調走。完整例子見[案例 6](/gcp/interview/cases/)。', en: `Written before the money moves: by which date, missing which number, the funding stops and moves. A full example is in [case 6](/gcp/interview/cases/).` } },
      ],
    },

    { t: 'p', body: { zh: '**工具 5：Partner 衝突／stakeholder 題**（「兩個 partner 爭同一個客」「field seller 唔肯用你推薦嘅 partner」）', en: `**Toolkit 5: partner conflict and stakeholder questions** ("two partners want the same deal", "the field seller refuses your recommended partner")` } },
    {
      t: 'steps',
      items: [
        { title: { zh: '先攞事實同規則', en: 'Facts and rules first' }, body: { zh: '邊個先登記個機會？客人同邊個有現成 contract 或者關係？計劃嘅書面規則點講？未清楚事實之前唔表態。\n\n注意：Google deal registration 嘅具體規則並無公開；面試時講「我會先查計劃規則」，唔好作規則出嚟 [!assume]。', en: `Who registered the opportunity first? Who holds an existing contract or relationship with the customer? What do the written programme rules say? Take no side before the facts are clear.\n\nNote: Google's deal-registration rules are not public; in the interview say "I would check the programme rules first" rather than inventing them [!assume].` } },
        { title: { zh: '每一方嘅利益', en: `Each party's interest` }, body: { zh: 'Partner A 要保護已投入嘅售前成本；partner B 有行業方案；field seller 要今季嘅數；客人要一個 delivery 到嘅團隊。講出嚟，唔好只講立場。', en: `Partner A wants to protect its pre-sales cost; partner B has the industry solution; the field seller wants this quarter's number; the customer wants a team that delivers. Name interests, not positions.` } },
        { title: { zh: '用客人成果做裁決標準', en: `Use the customer's outcome as the tie-breaker` }, body: { zh: '邊個安排最大機會令個 workload 上到 production？呢個標準各方都難以反對。', en: `Which arrangement gives the workload the best chance of reaching production? That criterion is hard for any party to argue against.` } },
        { title: { zh: '提出選項', en: 'Offer options' }, body: { zh: '通常有三個：一方做主導；分工（一個做 data platform、一個做行業應用）；或者由客人揀，你保證過程公平。', en: `Usually three: one leads; split the scope (one does the data platform, one the industry application); or the customer chooses and you guarantee a fair process.` } },
        { title: { zh: '決定、親自溝通、修正制度', en: 'Decide, communicate in person, fix the system' }, body: { zh: '親自打電話俾輸嗰方，講原因同佢下一個機會。然後問：係咪規則唔清楚先搞成咁？改咗佢，下次唔使再靠人情解決。', en: `Call the losing party yourself with the reason and their next opportunity. Then ask whether an unclear rule caused this, and change it so the next case does not depend on goodwill.` } },
      ],
    },

    { t: 'p', body: { zh: '**工具 6：估算題**（「一間中型銀行每年會用幾多 BigQuery？」）', en: `**Toolkit 6: estimation** ("how much BigQuery would a mid-size bank consume a year?")` } },
    {
      t: 'steps',
      items: [
        { title: { zh: '定義要估乜', en: 'Define the quantity' }, body: { zh: '「我估嘅係 list price 嘅每年 BigQuery 開支，分 storage 同 compute 兩部分，未計 discount。」', en: `"I am estimating annual BigQuery spend at list price, split into storage and compute, before discounts."` } },
        { title: { zh: '拆成公式', en: 'Write the formula' }, body: { zh: 'Storage = data 量 × 每 GiB 月費；compute = slot 數 × 每 slot 每小時價錢 × 小時數。', en: `Storage = volume × price per GiB-month; compute = slots × price per slot-hour × hours.` } },
        { title: { zh: '講出假設', en: 'State assumptions' }, body: { zh: '假設 300 TiB 活躍 data；用 Enterprise edition，平均 500 個 slot 全日運行 [!illus]。', en: `Assume 300 TiB of active data; Enterprise edition with an average of 500 slots running around the clock [!illus].` } },
        { title: { zh: '計', en: 'Compute' }, body: { zh: 'Storage：300 × 1,024 GiB × 約 0.023 美元 ≈ 每月 7,100 美元。compute：500 × 0.06 美元 × 730 小時 = 每月 21,900 美元。合計約每月 2.9 萬，每年約 35 萬美元。unit price 係 2026-12-12 美國區 list price [!fact]，數量係假設 [!illus]。', en: `Storage: 300 × 1,024 GiB × about $0.023 ≈ $7,100 a month. Compute: 500 × $0.06 × 730 hours = $21,900 a month. Total about $29K a month, roughly $350K a year. Unit prices are US list prices on 2026-12-12 [!fact]; the quantities are assumptions [!illus].` } },
        { title: { zh: '合理性檢查同敏感度', en: 'Sanity check and sensitivity' }, body: { zh: '「呢個數係幾十萬美元嘅級別，唔係幾萬亦唔係幾千萬。最敏感嘅假設係 slot 數；如果佢哋用 autoscaling 而唔係全日開，compute 可以細一半。」面試官要嘅係呢句，唔係個精確數字。', en: `"This is hundreds of thousands of dollars, not tens of thousands or tens of millions. The most sensitive assumption is the slot count; with autoscaling instead of always-on, compute could halve." The interviewer wants that sentence, not a precise figure.` } },
      ],
    },

    { t: 'p', body: { zh: '**工具 7：行為題**（「講一次你…」），用 [[carr|CARR]]', en: `**Toolkit 7: behavioural** ("tell me about a time…"), using CARR` } },
    {
      t: 'steps',
      items: [
        { title: { zh: 'Context：兩句', en: 'Context: two sentences' }, body: { zh: '邊間公司、你咩角色、有幾大鑊。唔好講公司歷史。\n\n例子結構：「我做 CEO 嗰陣，我哋最大嘅 partner 項目連續兩季達唔到目標，佔我哋收入兩成。」（換成你自己嘅真實數字。）', en: `Which company, your role, what was at stake. No company history.\n\nShape: "As CEO, our largest partner programme had missed target for two quarters and it was twenty percent of our revenue." (Use your own real numbers.)` } },
        { title: { zh: 'Action：你自己嘅決定', en: 'Action: your own decision' }, body: { zh: '用「I decided」，唔好用「we」。講你揀咗乜、放棄咗乜、點解。資深職位嘅面試官想聽嘅係判斷，唔係勤力。', en: `Say "I decided", not "we". What you chose, what you gave up, and why. For a senior role the interviewer is listening for judgement, not effort.` } },
        { title: { zh: 'Result：數字', en: 'Result: numbers' }, body: { zh: '金額、百分比、時間。冇數字就講可觀察嘅變化（renewal 咗、scaling 到第二個部門）。', en: `Money, percentage, time. If there is no number, give an observable change (renewed, expanded to a second department).` } },
        { title: { zh: 'Reflection：代價同下次', en: 'Reflection: the cost and next time' }, body: { zh: '講一個真實代價或者你做錯嘅地方，同埋而家會點做。呢部分最多人漏，亦最多追問。', en: `Name one real cost or mistake and what you do differently now. This is the part most people skip and the part most often probed.` } },
        { title: { zh: '扣返呢份工', en: 'Link to this role' }, body: { zh: '一句：「呢個就係點解我會喺 pilot 開始之前堅持要有書面 success criteria。」', en: `One sentence: "That is why I insist on written success criteria before a pilot starts."` } },
      ],
    },

    { t: 'p', body: { zh: '**加一套：唔識點算**', en: `**Plus one: when you do not know**` } },
    {
      t: 'steps',
      items: [
        { title: { zh: '講你知道嘅', en: 'Say what you do know' }, body: { zh: '「我未實際操作過 Spanner 嘅 geo-partitioning。我知道嘅係：多 region 配置下，寫入要經一個 leader region 嘅多數決，所以遠處寫入會慢啲。」', en: `"I have not worked hands-on with Spanner geo-partitioning. What I do know is that in a multi-region configuration a write commits through a quorum led from one region, so distant writers pay extra latency."` } },
        { title: { zh: '由第一原理推', en: 'Reason from first principles' }, body: { zh: '「所以按道理，將某啲行固定喺某個 region，應該係為咗令本地寫入快啲同滿足 data residency 要求。」', en: `"So by first principles, pinning certain rows to a region should be about faster local writes and data residency."` } },
        { title: { zh: '講你會點查', en: 'Say how you would find out' }, body: { zh: '「我會查產品文件確認佢而家係 Preview 定 GA，再搵 customer engineer 核對，先至同客人講。」', en: `"I would check the documentation for whether it is Preview or GA today and confirm with a customer engineer before telling a customer."` } },
      ],
    },
    {
      t: 'callout', kind: 'warn', title: { zh: '唔好作產品事實', en: 'Never bluff a product fact' },
      body: {
        zh: '面試官好可能比你熟呢啲產品。一個作出嚟嘅限制或者價錢俾人拆穿，會令你之前講啱嘅嘢都打折。相反，「我唔肯定，我會咁樣查」本身就係呢份工需要嘅行為：你將來要喺客人同 partner 面前代表 Google 講嘢。Google 喺 2026 年改咗好多產品名（例如 Vertex AI 而家叫 Gemini platform），所以「以 2026 年 12 月計」呢類講法唔係示弱，係準確。',
        en: `The interviewer may well know these products better than you. One invented limit or price, once caught, discounts everything you got right. "I am not sure, and here is how I would check" is itself the behaviour the job needs: you will speak for Google in front of customers and partners. Google renamed many products in 2026 (Vertex AI is now the Gemini platform, for example), so phrases like "as of December 2026" are accuracy, not weakness.`,
      },
    },
    { t: 'widget', id: 'interview/answer-builder', title: { zh: '練習：用骨架砌一個答案', en: 'Practice: build an answer on the scaffold' }, caption: { zh: '揀題型，逐格填英文，睇字數同估計時間（字數 ÷ 140 × 60 秒）。草稿只 storage 喺你部裝置嘅瀏覽器。', en: `Pick a type, fill each part in English, watch the word count and estimated time (words ÷ 140 × 60 seconds). Drafts are stored only in this browser.` } },

    /* ---------------- 3. executive communication ---------------- */
    { t: 'h', id: 'executive-communication', text: { zh: '三、高層溝通', en: '3. Executive communication' } },
    {
      t: 'callout', kind: 'bridge',
      body: {
        zh: '你做 CEO 向董事會匯報嘅時候已經係咁做：先講要佢哋批乜，再講原因。面試只係將同一個習慣搬去一個你冇咁熟嘅題材。廣東話講嘢習慣先鋪排背景，最後先到結論；英文高層溝通係倒轉。',
        en: `You already do this when you brief your own board as CEO: the approval you need first, the reasons after. The interview moves the same habit to a subject you know less well. Cantonese speech tends to build up background and land the conclusion last; executive English runs the other way.`,
      },
    },
    { t: 'p', body: { zh: '**[[answer-first|結論先行]]嘅四段結構**', en: `**The four-part answer-first structure**` } },
    {
      t: 'steps',
      items: [
        { title: { zh: '結論（≤ 15 秒）', en: 'Conclusion (within 15 seconds)' }, body: { zh: '一句。「I would recommend…」或者「The short answer is…」。如果真係要睇情況，就講「It depends on one thing: …」，然後即刻講嗰樣嘢。', en: `One sentence. "I would recommend…" or "The short answer is…". If it truly depends, say "It depends on one thing:" and name it immediately.` } },
        { title: { zh: '三個理由（到 60 秒）', en: 'Three reasons (by 60 seconds)' }, body: { zh: '用 First, Second, Third 數出嚟。每個理由一句論點加一個證據。多過三個聽眾記唔住 [!conv]。', en: `Count them: first, second, third. Each is one claim plus one piece of evidence. Listeners do not retain more than three [!conv].` } },
        { title: { zh: '風險或者 trade-off （到 85 秒）', en: 'Risk or trade-off (by 85 seconds)' }, body: { zh: '「The main risk is…」「Where I would not do this is…」。主動講，好過等人問。', en: `"The main risk is…" or "Where I would not do this is…". Volunteering it beats being asked.` } },
        { title: { zh: '要求或者下一步', en: 'The ask or next step' }, body: { zh: '「So what I need from you is…」。喺面試入面可以係「我好樂意深入講其中任何一點」，然後停。停低本身係一種氣場。', en: `"So what I need from you is…". In an interview it can be "happy to go deeper on any of those," and then stop. Stopping is itself presence.` } },
      ],
    },
    {
      t: 'callout', kind: 'conv', title: { zh: '九十秒答案', en: 'The ninety-second answer' },
      body: {
        zh: '從容嘅英文語速大約每分鐘 140 字，九十秒即係大約 210 字 [!conv]。示範答案寫到 250 至 350 字，係因為案例題可以講兩分鐘；一般題目以九十秒為目標。超過兩分鐘冇停，面試官通常已經想打斷你。用下面嘅計時器練：節奏標記係結論 15 秒、理由 60 秒、要求 85 秒。',
        en: `An unhurried English pace is about 140 words a minute, so ninety seconds is about 210 words [!conv]. The model answers for cases run 250 to 350 words because a case can take two minutes; aim at ninety seconds for ordinary questions. Past two minutes without a pause, the interviewer usually wants to interrupt. Practise with the timer below: conclusion by 15 seconds, reasons by 60, ask by 85.`,
      },
    },
    { t: 'widget', id: 'interview/pitch-timer', title: { zh: '練習：對住唔同高層限時講', en: 'Practice: timed pitches to different executives' }, caption: { zh: '揀聽眾同時限，抽一條題，開聲用英文答。講完之後自己評分，記錄 storage 喺呢部裝置。', en: `Choose the listener and the time, draw a prompt, answer aloud in English. Rate yourself afterwards; the log stays on this device.` } },
    { t: 'p', body: { zh: '**用對方嘅 metric 講嘢。** JD 點名五個角色。同一個 data platform，對每個人要講唔同嘅成果。', en: `**Speak in the listener's metrics.** The JD names five personas. The same data platform is a different outcome for each of them.` } },
    {
      t: 'matrix',
      m: {
        title: { zh: '五個 C-level 角色：佢哋嘅 metric 同你嘅開場白', en: 'Five C-level personas: their metrics and your opening line' },
        cols: [{ zh: '角色', en: 'Persona' }, { zh: '佢嘅考核 metric', en: 'Measured on' }, { zh: '對佢重要嘅 data／AI 成果', en: 'The data / AI outcome that matters' }, { zh: '用呢啲字', en: 'Words to use' }, { zh: '避免', en: 'Words to avoid' }, { zh: '英文開場白', en: 'Sample opening line' }],
        rows: [
          { head: 'CFO', cells: [
            { zh: '現金流、營運利潤、預測準確度、成本可預測性', en: `Cash flow, operating margin, forecast accuracy, cost predictability` },
            { zh: '停用舊系統慳到嘅牌費同硬件、月結快幾多日、開支有冇上限', en: `Licence and hardware retired, days cut from the close, a ceiling on spend` },
            { zh: 'payback、run-rate、committed spend、cost per query、write-off', en: `payback, run-rate, committed spend, cost per query, write-off` },
            { zh: 'slot、serverless、petabyte、lakehouse、任何冇解釋嘅產品名', en: `slots, serverless, petabytes, lakehouse, any unexplained product name` },
            `"There are three numbers in this proposal: what you stop paying, what you start paying, and when the first exceeds the second."`,
          ] },
          { head: 'CDO', cells: [
            { zh: 'Data quality、governance 同 compliance、data product 嘅重用、AI 就緒度', en: `Data quality, governance and compliance, reuse of data products, AI readiness` },
            { zh: '一個 metric 只有一個定義；agent 答案追溯到來源；新 data 集幾耐可以用', en: `One definition per metric; agent answers traceable to source; time to make a new dataset usable` },
            { zh: 'lineage、data product、governed access、time-to-data、open formats', en: `lineage, data product, governed access, time-to-data, open formats` },
            { zh: '「single source of truth」呢類承諾、「搬晒過嚟」、「AI 會自動搞掂」', en: `promises of a "single source of truth", "move everything", "the AI handles it"` },
            `"You do not have to move your data to govern it; the question is whether an agent can tell which revenue number is the official one."`,
          ] },
          { head: 'CRO', cells: [
            { zh: 'Bookings、pipeline coverage、win rate、forecast 準確度', en: `Bookings, pipeline coverage, win rate, forecast accuracy` },
            { zh: 'Seller 多咗時間見客；forecast 誤差細咗；知道邊啲客就快流失', en: `More selling time per rep; a smaller forecast miss; knowing which accounts are about to churn` },
            { zh: 'win rate、selling time、forecast variance、next best action', en: `win rate, selling time, forecast variance, next best action` },
            { zh: 'data model、ETL、architecture 圖、「要先清理 data 十二個月」', en: `data model, ETL, architecture diagrams, "twelve months of data clean-up first"` },
            `"Your forecast missed by twenty percent last quarter; I want to show you which deals the data said were at risk six weeks earlier."`,
          ] },
          { head: 'CMO', cells: [
            { zh: '獲客成本、ROAS、客戶終身價值、品牌增長', en: `Customer acquisition cost, ROAS, lifetime value, brand growth` },
            { zh: '第一方 data 連埋廣告 data；證明邊個渠道帶到 incremental；campaign 快啲 go-live', en: `First-party data joined with ad data; proof of which channel is incremental; faster campaign launch` },
            { zh: 'incrementality、first-party data、audience、time-to-campaign', en: `incrementality, first-party data, audience, time-to-campaign` },
            { zh: 'schema、pipeline、SQL、「data warehouse」', en: `schema, pipeline, SQL, "data warehouse"` },
            `"You are spending on four channels and can prove incrementality on one; this is about the other three."`,
          ] },
          { head: { zh: 'Chief Supply Chain Officer', en: 'Chief Supply Chain Officer' }, cells: [
            { zh: '預測準確度、庫存週轉、準時足量 delivery （OTIF）、營運資金', en: `Forecast accuracy, inventory turns, on-time in-full (OTIF), working capital` },
            { zh: '早啲知道供應延誤；庫存減少而唔缺貨；SAP data 同外部訊號放埋一齊', en: `Earlier warning of supply delays; less inventory without stock-outs; SAP data joined with external signals` },
            { zh: 'forecast error、days of inventory、stock-out、lead time、working capital', en: `forecast error, days of inventory, stock-out, lead time, working capital` },
            { zh: '冇定義嘅「real-time」、「digital twin」、「control tower」等口號', en: `undefined "real-time", slogans such as "digital twin" or "control tower"` },
            `"A three-day delay in learning about a late supplier is inventory you hold just in case; I want to talk about making that the same day."`,
          ] },
        ],
        caption: { zh: '各角色嘅 metric 係行業一般情況 [!conv]；真實客人要先問清楚佢今年嘅三個目標。開場白係示範 [!illus]。', en: `The metrics per persona are typical industry practice [!conv]; with a real customer, ask for this year's three objectives first. Opening lines are illustrations [!illus].` },
      },
    },
    { t: 'p', body: { zh: '**將 telemetry 濃縮成一個決定。** JD 第六項要求你將複雜嘅 region data 變成清晰嘅決定。下面係同一份季度 data 嘅兩個講法；數字全部係示意。', en: `**Distilling telemetry into a decision.** The sixth qualification asks you to turn complex regional data into a clear decision. Below are two versions of the same quarterly data; every number is illustrative.` } },
    {
      t: 'cards', cols: 2,
      items: [
        {
          tag: { zh: '之前：流水帳', en: 'Before: rambling' }, kind: 'neutral',
          title: { zh: '乜都講咗，冇講要做乜', en: 'Everything reported, nothing decided' },
          body: {
            zh: `"So this quarter in ASEAN we had a lot of activity. We ran fourteen workshops across five countries, partner certifications are up, and pipeline is growing nicely, about eighteen percent. Indonesia was a bit slow, there were some delays with a few pilots, I think partly because of the regulation and also some partners were busy. Singapore did well. We also onboarded two new partners. Conversion is a little lower than last quarter but we are working on it, and overall I think the trend is positive…" [!illus]\n\n問題：冇結論、冇原因、冇要求。聽嘅人要自己搵重點。`,
            en: `"So this quarter in ASEAN we had a lot of activity. We ran fourteen workshops across five countries, partner certifications are up, and pipeline is growing nicely, about eighteen percent. Indonesia was a bit slow, there were some delays with a few pilots, I think partly because of the regulation and also some partners were busy. Singapore did well. We also onboarded two new partners. Conversion is a little lower than last quarter but we are working on it, and overall I think the trend is positive…" [!illus]\n\nThe problem: no conclusion, no cause, no ask. The listener has to find the point.`,
          },
        },
        {
          tag: { zh: '之後：一個決定', en: 'After: a decision' }, kind: 'app',
          title: { zh: '一個問題、一個原因、一個要求', en: 'One problem, one cause, one ask' },
          body: {
            zh: `"One decision needed: I want to move 150 thousand dollars from new pilots to finishing stalled ones. Partner-sourced pipeline in ASEAN is up 18 percent, but pilot-to-production conversion fell from 34 to 22 percent. The drop is concentrated in Indonesian financial services: seven of twelve stalled pilots have no written success criteria and are waiting on data-residency sign-off. So I recommend we stop funding pilots without signed success criteria and put two co-delivery sprints on the five largest stalled ones. The risk is that next quarter's new-pilot count falls. I need your approval this week." [!illus]\n\n同一批 data；先講決定，只留支持個決定嘅三個數字。`,
            en: `"One decision needed: I want to move 150 thousand dollars from new pilots to finishing stalled ones. Partner-sourced pipeline in ASEAN is up 18 percent, but pilot-to-production conversion fell from 34 to 22 percent. The drop is concentrated in Indonesian financial services: seven of twelve stalled pilots have no written success criteria and are waiting on data-residency sign-off. So I recommend we stop funding pilots without signed success criteria and put two co-delivery sprints on the five largest stalled ones. The risk is that next quarter's new-pilot count falls. I need your approval this week." [!illus]\n\nSame data; the decision comes first and only the three numbers that support it survive.`,
          },
        },
      ],
    },
    {
      t: 'callout', kind: 'tip', title: { zh: '濃縮嘅三條問題', en: 'Three questions that do the distilling' },
      body: {
        zh: `1. 邊個數字變咗，變咗幾多？（唔係「邊啲活動做咗」）\n2. 變化集中喺邊度？（國家、行業、partner；通常八成問題嚟自一兩格）\n3. 咁又點？我要對方決定乜？（[[so-what-test|so-what test]]）`,
        en: `1. Which number changed, and by how much? (Not "which activities happened".)\n2. Where is the change concentrated? (Country, industry, partner; most of the problem usually sits in one or two cells.)\n3. So what? What do I need this person to decide?`,
      },
    },
    { t: 'p', body: { zh: '**應付有敵意或者存疑嘅高層。** 面試官可能會扮呢個角色去睇你嘅反應。', en: `**Handling a hostile or sceptical executive.** An interviewer may play this role to see how you react.` } },
    {
      t: 'steps',
      items: [
        { title: { zh: '唔好即刻辯護', en: 'Do not defend at once' }, body: { zh: '停一秒。敵意通常包住一個具體擔心。即刻反駁等於話佢個擔心唔成立。', en: `Pause for a second. Hostility usually wraps a specific concern. An instant rebuttal tells them the concern is invalid.` } },
        { title: { zh: '用佢嘅字覆述個擔心', en: 'Restate the concern in their words' }, body: { zh: `"So the concern is that you have paid for a pilot before and nothing reached production. That is a fair concern."`, en: `"So the concern is that you have paid for a pilot before and nothing reached production. That is a fair concern."` } },
        { title: { zh: '承認真嘅部分', en: 'Concede what is true' }, body: { zh: `"And it is common: most surveys agree that the majority of pilots never show measurable P&L impact, even if the exact percentage is disputed." [!fact]`, en: `"And it is common: most surveys agree that the majority of pilots never show measurable P&L impact, even if the exact percentage is disputed." [!fact]` } },
        { title: { zh: '俾一個可以驗證嘅事實，唔係形容詞', en: 'Give one checkable fact, not an adjective' }, body: { zh: `"What I would change is the entry condition: no pilot starts without a named business owner, a baseline and a production budget line."`, en: `"What I would change is the entry condition: no pilot starts without a named business owner, a baseline and a production budget line."` } },
        { title: { zh: '提一個細、可逆嘅下一步', en: 'Offer a small, reversible next step' }, body: { zh: `"Could we take one use case and write those three things down together before anyone spends money?" 如果佢仍然唔同意，就講："I may not change your mind today. What evidence would?"`, en: `"Could we take one use case and write those three things down together before anyone spends money?" If they still disagree: "I may not change your mind today. What evidence would?"` } },
      ],
    },
    { t: 'say', audience: { zh: '被質疑嘅時候', en: 'When challenged' }, en: `That is a fair challenge, and I would rather address it than talk past it. Let me say what I agree with, where I see it differently, and what evidence would settle it.`, zh: '呢個質疑合理，我寧願正面回應。我先講我同意嘅部分，再講我睇法唔同嘅地方，同埋咩證據可以解決呢個分歧。' },

    /* ---------------- 4. English delivery ---------------- */
    { t: 'h', id: 'english-delivery', text: { zh: '四、廣東話思維嘅英文表達', en: '4. English delivery for a Cantonese speaker' } },
    {
      t: 'p',
      body: {
        zh: '你嘅英文唔係問題；問題係用廣東話諗、real-time 翻譯嗰半秒，同埋廣東話嘅語序（原因先、結論後）。解決方法唔係學多啲生字，而係將三十句常用句練到唔使諗。下面按用途分組。',
        en: `Your English is not the issue. The issue is the half-second of translating from Cantonese, and Cantonese order (reasons first, conclusion last). The fix is not more vocabulary; it is thirty high-frequency sentences drilled until they need no thought. They are grouped by purpose below.`,
      },
    },
    {
      t: 'matrix',
      m: {
        title: { zh: '呢個職位嘅三十句高頻英文', en: 'Thirty high-frequency sentences for this role' },
        cols: [{ zh: '你想表達', en: 'What you want to say' }, { zh: '自然嘅英文', en: 'Natural English' }, { zh: '用法', en: 'Use' }],
        rows: [
          { head: { zh: '我直接講結論', en: 'Straight to the conclusion' }, cells: [`"The short answer is yes, with one condition."`, { zh: '開場。之後即刻講嗰個條件。', en: `Opening. Name the condition immediately.` }] },
          { head: { zh: '我會咁樣拆呢條題', en: 'Here is how I would break it down' }, cells: [`"Let me structure this in three parts."`, { zh: '案例題開頭；等於預告你嘅次序。', en: `Start of a case; it previews your order.` }] },
          { head: { zh: '要睇情況', en: 'It depends' }, cells: [`"It depends on one thing: whether a single primary can carry the write load."`, { zh: '唔好齋講 "it depends"。講明睇乜。', en: `Never a bare "it depends". Name what it depends on.` }] },
          { head: { zh: '等我諗一諗', en: 'Give me a moment' }, cells: [`"Let me take a few seconds to think about that."`, { zh: '爭取時間。靜五秒完全可以接受。', en: `Buying time. Five seconds of silence is fine.` }] },
          { head: { zh: '我想確認我理解啱條題', en: 'Checking I understood' }, cells: [`"Before I answer, can I check one thing: is the customer already on Azure for the applications as well?"`, { zh: '爭取時間，同時顯示你會先問後答。', en: `Buys time and shows you ask before you answer.` }] },
          { head: { zh: '我邊諗邊講', en: 'Thinking aloud' }, cells: [`"I'll think out loud here, so stop me if I go off track."`, { zh: '陌生題目；邀請對方修正你。', en: `Unfamiliar questions; invites correction.` }] },
          { head: { zh: '呢個數大約係…', en: 'A number with its caveat' }, cells: [`"Roughly 6 dollars a terabyte at list price, as of December 2026; I'd verify the regional rate before quoting a customer."`, { zh: '數字 + 範圍 + 日期。精確嘅 [[hedging|hedge]]。', en: `Number, scope, date. A precise hedge.` }] },
          { head: { zh: '呢個係級數，唔係精確數字', en: 'Order of magnitude' }, cells: [`"That's an order-of-magnitude estimate, not a forecast."`, { zh: '估算題收尾。', en: `Closing an estimate.` }] },
          { head: { zh: '呢個數係 vendor 自己講嘅', en: 'Vendor-claimed number' }, cells: [`"That figure comes from a study Google commissioned, so I'd treat it as directional."`, { zh: '引用 TEI 或者 partner 倍數研究時。', en: `When citing a TEI or partner-multiplier study.` }] },
          { head: { zh: '我有把握／冇咁有把握', en: 'Calibrating confidence' }, cells: [`"I'm confident about the mechanism; I'm less sure about the current limit."`, { zh: '將確定同唔確定分開。', en: `Separates what you know from what you do not.` }] },
          { head: { zh: '我唔肯定', en: 'I am not sure' }, cells: [`"I don't know that detail. Here is what I do know, and how I'd find out."`, { zh: '唔識嘅產品細節。', en: `An unknown product detail.` }] },
          { head: { zh: 'Competitor 呢方面真係好', en: 'Conceding a strength' }, cells: [`"Snowflake is genuinely strong there, and I wouldn't argue otherwise."`, { zh: '競爭題第一步。', en: `Step one of a competitive answer.` }] },
          { head: { zh: '平心而論', en: 'In fairness' }, cells: [`"To be fair to Microsoft, the bundle is hard to beat on procurement."`, { zh: '承認，然後轉折。', en: `Concede, then turn.` }] },
          { head: { zh: '但係分別喺…', en: 'Where it differs' }, cells: [`"Where it differs for this customer is the pricing unit."`, { zh: '由承認轉去 discriminator。', en: `Moves from the concession to the discriminator.` }] },
          { head: { zh: '我唔會推薦我哋嘅情況', en: 'When I would not recommend us' }, cells: [`"If most of the data already sits in AWS and the team is happy, I'd leave it there."`, { zh: '顯示你唔係推銷員。', en: `Shows you are not a salesperson.` }] },
          { head: { zh: '我有少少唔同睇法', en: 'Polite disagreement' }, cells: [`"I see it slightly differently, and let me explain why."`, { zh: '同面試官意見唔同。', en: `Disagreeing with the interviewer.` }] },
          { head: { zh: '我想反駁一下', en: 'Pushing back' }, cells: [`"Can I push back on one part of that?"`, { zh: '先請准，再講。比 "I disagree" 順耳。', en: `Ask permission, then say it. Lands better than "I disagree".` }] },
          { head: { zh: '你講得啱，我修正', en: 'Accepting a correction' }, cells: [`"That's a fair point. Let me revise what I said."`, { zh: '俾人指正之後。唔好辯護。', en: `After being corrected. Do not defend.` }] },
          { head: { zh: '兩樣都啱，視乎…', en: 'Both hold' }, cells: [`"Both can be true: it's cheaper to start and more expensive at multi-region scale."`, { zh: '處理表面矛盾。', en: `Resolving an apparent contradiction.` }] },
          { head: { zh: '代價係…', en: 'The trade-off' }, cells: [`"The trade-off is a schema redesign, and that's months, not weeks."`, { zh: '每個推薦都要有。', en: `Every recommendation needs one.` }] },
          { head: { zh: '最大風險係…', en: 'The main risk' }, cells: [`"The main risk is partner capacity, not demand."`, { zh: '策略題第三段。', en: `Third part of a strategy answer.` }] },
          { head: { zh: '咩會令我改變主意', en: 'What would change my mind' }, cells: [`"What would change my mind is evidence that the write volume fits on one node."`, { zh: '顯示你嘅結論有條件。', en: `Shows the conclusion is conditional.` }] },
          { head: { zh: '由客人角度睇', en: `From the customer's side` }, cells: [`"From the CFO's side of the table, this is a question about payback."`, { zh: 'Transformation 視角。', en: `Changing perspective.` }] },
          { head: { zh: '由 partner 嘅損益睇', en: `From the partner's P&L` }, cells: [`"For the partner, this only works if the bench is billable within two quarters."`, { zh: 'Partner 經濟題。', en: `Partner economics.` }] },
          { head: { zh: '我自己嘅決定係…', en: 'My own decision' }, cells: [`"The call I made was to stop the project, and it cost us the quarter."`, { zh: '行為題；用 I，講代價。', en: `Behavioural; use "I" and name the cost.` }] },
          { head: { zh: '回頭睇，我會…', en: 'In hindsight' }, cells: [`"Looking back, I'd have set the success criteria before we started."`, { zh: '反思。', en: `Reflection.` }] },
          { head: { zh: '總結一句', en: 'Summing up' }, cells: [`"So, in one line: start with AlloyDB, and plan the exit to Spanner if writes triple."`, { zh: '收尾，然後停。', en: `Close, then stop.` }] },
          { head: { zh: '我講到呢度，你想深入邊一點？', en: 'Handing back' }, cells: [`"I'll pause there. Which part would you like me to go deeper on?"`, { zh: '將選擇權交返面試官。', en: `Returns control to the interviewer.` }] },
          { head: { zh: '我需要你做嘅係…', en: 'The ask' }, cells: [`"What I'd need from you is a decision on the budget by Friday."`, { zh: '向 VP 匯報嘅最後一句。', en: `Last sentence of a VP update.` }] },
          { head: { zh: '我無內部資料', en: 'No inside knowledge' }, cells: [`"I don't know how Google runs this internally; here's how I'd approach it from the outside."`, { zh: '被問到 Google 內部流程。', en: `When asked about Google's internal process.` }] },
        ],
        caption: { zh: '每日揀五句，開聲講十次。目標係唔使諗就講得出。', en: `Take five a day and say each aloud ten times. The goal is to produce them without thinking.` },
      },
    },
    {
      t: 'matrix',
      m: {
        title: { zh: '高層英文入面常見嘅港式英文陷阱', en: 'Common Hong Kong English traps in executive speech' },
        cols: [{ zh: '常見講法', en: 'Common phrasing' }, { zh: '問題', en: 'Why it hurts' }, { zh: '改為', en: 'Say instead' }],
        rows: [
          { head: `"Actually… / Basically… / Honestly…"`, cells: [{ zh: '由「其實」「基本上」直譯嘅口頭禪。"Honestly" 仲暗示你之前唔老實。', en: `Fillers translated from Cantonese. "Honestly" also implies you were not honest before.` }, { zh: '直接開始，或者用 "The key point is…"', en: `Just start, or use "The key point is…"` }] },
          { head: `"Because A, B and C… so I think X."`, cells: [{ zh: '原因先行。聽嘅人等咗三十秒先知你想講乜。', en: `Reasons first. The listener waits thirty seconds for the point.` }, `"I'd recommend X, for three reasons."`] },
          { head: `"I will revert to you."`, cells: [{ zh: '香港同新加坡常用，但其他地方 "revert" 係「變返原狀」。', en: `Common in Hong Kong and Singapore; elsewhere "revert" means "return to a previous state".` }, `"I'll get back to you by Friday."`] },
          { head: `"We discussed about the pricing."`, cells: [{ zh: 'discuss 後面唔使 about。', en: `"Discuss" takes no "about".` }, `"We discussed pricing."`] },
          { head: `"Can you elaborate more?" / "repeat again"`, cells: [{ zh: '重複：elaborate 已經係「多講啲」。', en: `Redundant: "elaborate" already means "say more".` }, `"Could you say more about that?"`] },
          { head: `"It is very difficult to say…"`, cells: [{ zh: '聽落似避答。', en: `Sounds like evasion.` }, `"There are two scenarios. In the first…"`] },
          { head: `"Maybe we can consider to explore…"`, cells: [{ zh: '層層客氣，冇立場。亦唔係 "consider to"。', en: `Stacked politeness with no position. Also not "consider to".` }, `"I'd explore X first."`] },
          { head: `"I have ever worked with…"`, cells: [{ zh: '「曾經」直譯。', en: `A direct translation of "曾經".` }, `"I've worked with…"`] },
          { head: `"The customer is very headache about cost."`, cells: [{ zh: '「好頭痛」直譯。', en: `A direct translation of "好頭痛".` }, `"Cost is a real concern for the customer."`] },
          { head: `"Our solution is very powerful and comprehensive."`, cells: [{ zh: '形容詞冇證據，高層會自動忽略。', en: `Adjectives without evidence; executives tune them out.` }, { zh: '換成一個數字或者一個客戶名。', en: `Replace with one number or one customer name.` }] },
          { head: { zh: '句尾升調', en: 'Rising tone at the end of statements' }, cells: [{ zh: '陳述句聽落變咗問題，似唔肯定。', en: `Statements sound like questions, which reads as uncertainty.` }, { zh: '結論句尾降調，然後停。', en: `Drop the pitch at the end of a conclusion, then pause.` }] },
          { head: { zh: '講得太快', en: 'Speaking too fast' }, cells: [{ zh: '緊張會加速；口音加速度會令人聽唔清數字。', en: `Nerves speed you up; accent plus speed makes numbers hard to catch.` }, { zh: '數字前後各停半秒。', en: `Pause half a second before and after each number.` }] },
        ],
        caption: { zh: '呢啲係常見觀察 [!conv]。口音唔係問題；語序同填充詞先係。', en: `These are common observations [!conv]. Accent is not the problem; word order and fillers are.` },
      },
    },

    /* ---------------- 5. questions to ask ---------------- */
    { t: 'h', id: 'questions-to-ask', text: { zh: '五、你問面試官嘅問題', en: '5. Your questions for the interviewer' } },
    {
      t: 'p',
      body: {
        zh: '「你有冇問題？」唔係客套，係最後一條面試題。好嘅問題顯示你已經用呢個職位嘅角度諗嘢。揀三條；因應面試官係 hiring manager、同級定係跨部門嘅人而調整。',
        en: `"Do you have any questions?" is not a courtesy; it is the last interview question. A good question shows you already think from inside the role. Choose three, and adapt to whether the interviewer is the hiring manager, a peer or cross-functional.`,
      },
    },
    {
      t: 'matrix',
      m: {
        title: { zh: '九條問題同佢哋點解顯示資深', en: 'Nine questions and why each signals seniority' },
        cols: [{ zh: '問題（英文照講）', en: 'Question' }, { zh: '點解顯示資深', en: 'Why it signals seniority' }],
        rows: [
          { head: `"A year from now, what would have to be true for you to say this hire was a clear success?"`, cells: [{ zh: '你問嘅係成果，唔係職責。答案亦話你知實際嘅考核 metric。', en: `You ask about outcomes, not duties. The answer also tells you the real measures.` }] },
          { head: `"Where does the region lose most often today: at the technical evaluation, at procurement, or between pilot and production?"`, cells: [{ zh: '顯示你用 funnel 診斷問題，並且預咗有輸嘅地方。', en: `Shows you diagnose with a funnel and expect there to be losing points.` }] },
          { head: `"How is this role's contribution measured when a partner and a field seller both touch the same deal?"`, cells: [{ zh: '你明白 sourced 同 influenced 嘅歸屬問題係 partner 工作最大嘅摩擦來源。', en: `You understand that attribution between sourced and influenced is the main friction in partner work.` }] },
          { head: `"Which partner capability is the scarcest in ASEAN right now: data engineers, industry architects, or people who can run a production AI system?"`, cells: [{ zh: '你將限制放喺 delivery 能力，而唔係需求。', en: `You locate the constraint in delivery capacity, not demand.` }] },
          { head: `"When partner investment and field priorities disagree, how does that usually get resolved here?"`, cells: [{ zh: '你預咗有衝突，想知決策機制，而唔係假設一切順利。', en: `You expect conflict and ask about the decision mechanism instead of assuming harmony.` }] },
          { head: `"With the move to the Google Cloud Partner Network tiers and competencies this year, what has changed in how regional partners behave?"`, cells: [{ zh: '顯示你做咗功課（計劃喺 2026 年初取代 Partner Advantage [!fact]），並且關心實際行為。', en: `Shows homework (the programme replaced Partner Advantage in early 2026 [!fact]) and interest in real behaviour.` }] },
          { head: `"Google has said publicly that it works through partners rather than building its own deployment company. How does that play out with FDEs in this region?"`, cells: [{ zh: '引用公開立場 [!fact]，再問本地實況；唔係扮識內部安排。', en: `Cites the public position [!fact], then asks about local reality; it does not pretend to know internal arrangements.` }] },
          { head: `"What do your best partner managers do in their first ninety days that the average ones don't?"`, cells: [{ zh: '你想知卓越嘅標準，而且準備照做。', en: `You want the standard of excellence and intend to meet it.` }] },
          { head: `"Is there anything in my background that gives you pause for this role? I'd rather address it now."`, cells: [{ zh: '主動面對弱點（你嘅情況好可能係 data infrastructure 嘅深度），俾你一個機會即場回應。', en: `Confronts the weak spot directly (in your case, probably depth in data infrastructure) and gives you a chance to answer it in the room.` }] },
        ],
        caption: { zh: '避免問網上查到嘅嘢（福利、辦公室）同埋會顯示你冇準備嘅問題（「你哋有咩產品？」）。', en: `Avoid anything you could look up (benefits, offices) and anything that shows no preparation ("what products do you have?").` },
      },
    },

    /* ---------------- 6. 14-day plan ---------------- */
    { t: 'h', id: 'revision-plan', text: { zh: '六、十四日溫習計劃', en: '6. A 14-day revision plan' } },
    {
      t: 'p',
      body: {
        zh: '每日大約九十分鐘：六十分鐘睇內容，三十分鐘開聲用英文講。次序先補你最弱嘅 data 基礎，再疊產品、競爭、partner，最後全部用嚟練口。如果時間少過十四日，保留第 1 至 5 日同最後三日。',
        en: `About ninety minutes a day: sixty on content, thirty speaking English aloud. The order fixes your weakest area first (data foundations), then stacks products, competition and partners, and ends with speaking practice. With fewer than fourteen days, keep days 1 to 5 and the last three.`,
      },
    },
    {
      t: 'steps',
      items: [
        { title: { zh: '第 1 日：全景同 database', en: 'Day 1: landscape and databases' }, body: { zh: '[全景](/gcp/foundations/landscape/)、[database](/gcp/foundations/databases/)。口述練習：用六十秒向一個 CFO 解釋 OLTP 同 OLAP 嘅分別。', en: `[Landscape](/gcp/foundations/landscape/), [Databases](/gcp/foundations/databases/). Speak: explain OLTP versus OLAP to a CFO in sixty seconds.` } },
        { title: { zh: '第 2 日：storage architecture 同 pipeline', en: 'Day 2: storage architectures and pipelines' }, body: { zh: '[倉、湖、lakehouse 與 Iceberg](/gcp/foundations/storage/)、[data pipeline](/gcp/foundations/pipelines/)。口述：點解 open table format 對一個怕 lock-in 嘅 CDO 重要。', en: `[Warehouse, lake, lakehouse, Iceberg](/gcp/foundations/storage/), [Pipelines](/gcp/foundations/pipelines/). Speak: why an open table format matters to a CDO worried about lock-in.` } },
        { title: { zh: '第 3 日：distributed 系統同 governance', en: 'Day 3: distributed systems and governance' }, body: { zh: '[ACID、scaling、replication、consistency](/gcp/foundations/distributed/)、[governance](/gcp/foundations/governance/)。呢日係 Spanner 對 AlloyDB 嘅底。', en: `[ACID, scaling, replication, consistency](/gcp/foundations/distributed/), [Governance](/gcp/foundations/governance/). This day underpins Spanner versus AlloyDB.` } },
        { title: { zh: '第 4 日：產品地圖同analytics platform', en: 'Day 4: product map and analytics' }, body: { zh: '[產品地圖](/gcp/products/map/)、[analytics platform](/gcp/products/analytics/)。將新舊產品名各講一次（Knowledge Catalog 前稱 Dataplex；Lakehouse 前稱 BigLake）。', en: `[Product map](/gcp/products/map/), [Analytics](/gcp/products/analytics/). Say each renamed product once with its old name (Knowledge Catalog, formerly Dataplex; Lakehouse, formerly BigLake).` } },
        { title: { zh: '第 5 日：operational database', en: 'Day 5: operational databases' }, body: { zh: '[operational database](/gcp/products/operational/)，然後做[案例 2](/gcp/interview/cases/)。', en: `[Operational databases](/gcp/products/operational/), then [case 2](/gcp/interview/cases/).` } },
        { title: { zh: '第 6 日：BigQuery', en: 'Day 6: BigQuery' }, body: { zh: '[基本功](/gcp/bigquery/basics/)、[效能與成本](/gcp/bigquery/performance-cost/)，喺 [SQL 實驗室](/gcp/bigquery/playground/)寫五條 query。親手做過，你講 slot 同 partition 先有底氣。', en: `[Basics](/gcp/bigquery/basics/), [Performance and cost](/gcp/bigquery/performance-cost/), and five queries in the [SQL playground](/gcp/bigquery/playground/). Having done it by hand is what makes slots and partitions sound credible.` } },
        { title: { zh: '第 7 日：AI platform', en: 'Day 7: the AI platform' }, body: { zh: '[platform 地圖](/gcp/ai/platform/)、[governance 同 data 就緒度](/gcp/ai/governance/)。你識 LLM；集中喺名稱同企業 governance。然後做[案例 4](/gcp/interview/cases/)。', en: `[Platform map](/gcp/ai/platform/), [Governance and data readiness](/gcp/ai/governance/). You know LLMs; focus on names and enterprise governance. Then [case 4](/gcp/interview/cases/).` } },
        { title: { zh: '第 8 日：競爭', en: 'Day 8: competition' }, body: { zh: '[比較矩陣](/gcp/competitive/landscape/)、[正面交鋒](/gcp/competitive/head-to-head/)，然後做[案例 1 同 8](/gcp/interview/cases/)。每個 competitor 練一句承認佢強項嘅英文。', en: `[Comparison matrices](/gcp/competitive/landscape/), [Head to head](/gcp/competitive/head-to-head/), then [cases 1 and 8](/gcp/interview/cases/). Practise one conceding sentence per competitor.` } },
        { title: { zh: '第 9 日：Partner economics', en: 'Day 9: partner economics' }, body: { zh: '[單位 economics](/gcp/partners/economics/)、[計算機](/gcp/partners/calculators/)、[誘因對齊](/gcp/partners/alignment/)，然後做[案例 3](/gcp/interview/cases/)。', en: `[Unit economics](/gcp/partners/economics/), [Calculators](/gcp/partners/calculators/), [Incentive alignment](/gcp/partners/alignment/), then [case 3](/gcp/interview/cases/).` } },
        { title: { zh: '第 10 日：deal 同投資紀律', en: 'Day 10: deals and investment discipline' }, body: { zh: '[sales 生命週期](/gcp/deals/lifecycle/)、[投資與 delivery 紀律](/gcp/roi/rigor/)、[funnel dashboard](/gcp/roi/funnel/)，然後做[案例 6](/gcp/interview/cases/)。', en: `[Sales lifecycle](/gcp/deals/lifecycle/), [Investment and delivery discipline](/gcp/roi/rigor/), [Funnel dashboard](/gcp/roi/funnel/), then [case 6](/gcp/interview/cases/).` } },
        { title: { zh: '第 11 日：architecture 同 AI 原生工作方法', en: 'Day 11: architecture and the AI-native playbook' }, body: { zh: '[一筆 payment transaction 嘅旅程](/gcp/architecture/payment-case/)（由你熟嘅 fintech 入手）、[AI 原生工作方法](/gcp/ai-native/playbook/)。然後做[案例 5 同 7](/gcp/interview/cases/)。', en: `[The journey of one payment](/gcp/architecture/payment-case/) (it starts from the fintech you know), [AI-native playbook](/gcp/ai-native/playbook/). Then [cases 5 and 7](/gcp/interview/cases/).` } },
        { title: { zh: '第 12 日：題庫第一輪', en: 'Day 12: question bank, first pass' }, body: { zh: '[面試題庫](/gcp/interview/questions/)：每類揀三條，先開聲答九十秒，再開卡。將答得差嘅記低。', en: `[Question bank](/gcp/interview/questions/): three per category, answer aloud for ninety seconds before opening the card. Note the ones that went badly.` } },
        { title: { zh: '第 13 日：模擬面試', en: 'Day 13: mock interview' }, body: { zh: '搵人或者錄音：八個案例連做，每個兩分鐘。用上面嘅計時器對七個聽眾各講一次。重聽錄音，數填充詞。', en: `With a person or a recorder: all eight cases back to back, two minutes each. One timed pitch per persona with the timer above. Listen back and count the fillers.` } },
        { title: { zh: '第 14 日：收窄同休息', en: 'Day 14: narrow down and rest' }, body: { zh: '只溫第 12 日記低嘅弱題、三十句英文、同你嘅三個行為故事。重新核實你打算引用嘅五個數字。準備三條問面試官嘅問題。早啲瞓。', en: `Only the weak questions from day 12, the thirty sentences, and your three behavioural stories. Re-verify the five numbers you intend to quote. Prepare three questions for the interviewer. Sleep early.` } },
      ],
    },

    /* ---------------- quiz ---------------- */
    {
      t: 'quiz', id: 'quiz:interview/reasoning',
      questions: [
        {
          q: { zh: '面試官問：「一個零售客想用 Gemini 做客服 agent，你會推薦佢將對話狀態放喺邊個 database？」你從未諗過呢條題。最好嘅開頭係？', en: `The interviewer asks: "A retailer wants a Gemini customer-service agent. Which database should hold the conversation state?" You have never considered this. What is the best opening?` },
          options: [
            { zh: '「Spanner，因為佢係 Google 最強嘅 database。」', en: `"Spanner, because it is Google's most powerful database."` },
            { zh: '「等我由 workload 講起：呢個係高併發、按 session key 讀寫、文件形狀嘅 data，唔需要跨 session 嘅 deal…」', en: `"Let me start from the workload: this is high-concurrency, keyed by session, document-shaped data with no cross-session transactions…"` },
            { zh: '「呢個要睇情況，每個客都唔同。」', en: `"It depends; every customer is different."` },
            { zh: '「我唔熟 database，不如講返 agent 嘅設計。」', en: `"I am not strong on databases; let me talk about the agent design instead."` },
          ],
          answer: 1,
          explain: { zh: '選型題嘅次序係 workload 形狀 → 限制 → 收窄 → 分辨問題 → 推薦同代價。由 workload 開始，就算最後揀嘅產品唔係面試官心目中嗰個，個推理都企得住。齋講「睇情況」冇講睇乜；轉移話題等於承認弱點而冇嘗試。', en: `Selection questions go workload shape, constraints, shortlist, discriminating question, recommendation with caveat. Starting from the workload makes the reasoning hold even if you land on a different product than the interviewer had in mind. A bare "it depends" names nothing; changing the subject concedes the gap without trying.` },
        },
        {
          q: { zh: '被問「點解客人應該揀 Google 而唔係 Microsoft？」，邊個第一句最好？', en: `Asked "why should a customer choose Google over Microsoft?", which first sentence is best?` },
          options: [
            { zh: '「Google 嘅 AI 明顯領先。」', en: `"Google's AI is clearly ahead."` },
            { zh: '「Microsoft 喺 identity 管理同現有 contract 上面有真正嘅優勢，所以我唔會喺嗰度同佢爭；我會問個客想解決嘅係生產力定係 data 上面嘅分析同 AI。」', en: `"Microsoft has a real advantage in identity and the existing contract, so I would not fight there; I would ask whether the problem is productivity or analytics and AI on the data."` },
            { zh: '「我哋有 BigQuery、Spanner、AlloyDB、Gemini…」', en: `"We have BigQuery, Spanner, AlloyDB, Gemini…"` },
            { zh: '「Microsoft 嘅產品有好多問題。」', en: `"Microsoft's products have many problems."` },
          ],
          answer: 1,
          explain: { zh: '競爭題嘅次序係承認 → 重新定框到客人成果 → 分辨因素 → 證明 → 幾時唔推薦自己。先承認一個真實強項，之後嘅說法先可信。產品清單同貶低 competitor 都係弱訊號。', en: `The competitive order is concede, reframe to the customer's outcome, discriminator, proof, when you would not recommend yourself. Conceding a real strength first is what makes the rest credible. A product list and disparagement are both weak signals.` },
        },
        {
          q: { zh: '你向一位 VP 匯報：region pipeline 升咗，但 pilot 轉 production 嘅比率跌咗。第一句應該係？', en: `You brief a VP: regional pipeline is up but pilot-to-production conversion is down. What should the first sentence be?` },
          options: [
            { zh: '「今季我哋做咗好多活動，等我逐個國家講。」', en: `"We ran a lot of activity this quarter; let me go country by country."` },
            { zh: '「我需要你批准將部分 pilot 資金調去完成已經卡住嘅項目，原因有三個。」', en: `"I need your approval to move some pilot funding to finishing the stalled ones, for three reasons."` },
            { zh: '「整體趨勢係正面嘅。」', en: `"Overall the trend is positive."` },
            { zh: '「Conversion 跌咗，不過我哋跟進緊。」', en: `"Conversion is down, but we are working on it."` },
          ],
          answer: 1,
          explain: { zh: '結論先行：第一句係你要對方做嘅決定。之後先講邊個數變咗、集中喺邊度、風險係乜。其餘三個選項都要聽嘅人自己搵重點。', en: `Answer-first: the first sentence is the decision you need. Then which number changed, where it is concentrated, and the risk. The other three make the listener find the point.` },
        },
        {
          q: { zh: '面試官問一個你唔知嘅產品限制（例如某個功能而家係 Preview 定 GA）。點答最好？', en: `The interviewer asks about a product limit you do not know (say, whether a feature is Preview or GA today). What is the best response?` },
          options: [
            { zh: '有信心咁估一個，講得夠肯定就得。', en: `Guess confidently; certainty carries it.` },
            { zh: '「我唔肯定佢而家嘅狀態。我知道嘅係佢解決邊個問題同背後嘅機制；我會查文件同問 customer engineer，先至同客人講。」', en: `"I am not sure of its current status. I do know what problem it solves and the mechanism behind it; I would check the documentation and a customer engineer before telling a customer."` },
            { zh: '「呢個太技術，唔係我嘅範疇。」', en: `"That is too technical for my role."` },
            { zh: '講第二個你熟嘅產品。', en: `Talk about a different product you know.` },
          ],
          answer: 1,
          explain: { zh: '講你知道嘅、由第一原理推、再講你會點查。作一個產品事實嘅風險最大：面試官可能比你熟，而呢份工正正需要你喺客人面前唔亂講。', en: `Say what you know, reason from first principles, say how you would verify. Inventing a product fact is the highest-risk move: the interviewer may know better, and the job requires you not to misstate things in front of customers.` },
        },
        {
          q: { zh: '你對住一位 CFO 開場。邊一句最啱？', en: `You are opening with a CFO. Which line fits best?` },
          options: [
            { zh: '「BigQuery 係 serverless 嘅，separation of storage and compute，可以 scan petabyte。」', en: `"BigQuery is serverless, separates storage from compute and scans petabytes."` },
            { zh: '「呢個建議有三個數字：你停止支付嘅、你開始支付嘅、同埋前者幾時超過後者。」', en: `"There are three numbers in this proposal: what you stop paying, what you start paying, and when the first exceeds the second."` },
            { zh: '「我哋嘅 lakehouse architecture 支援 Iceberg。」', en: `"Our lakehouse architecture supports Iceberg."` },
            { zh: '「AI 會改變你嘅行業。」', en: `"AI will transform your industry."` },
          ],
          answer: 1,
          explain: { zh: 'CFO 用 payback、現金流同成本可預測性去衡量。產品機制可以留俾 CTO；口號冇人會記得。', en: `A CFO measures in payback, cash and predictability. Product mechanics belong with the CTO; slogans are forgotten.` },
        },
        {
          q: { zh: '行為題：「講一次你同 partner 有衝突。」邊個答法最弱？', en: `Behavioural: "tell me about a conflict with a partner." Which answer is weakest?` },
          options: [
            { zh: '兩句背景，然後「I decided to…」，結果有數字，最後講代價同下次點做。', en: `Two sentences of context, then "I decided to…", a result with numbers, and finally the cost and what you would change.` },
            { zh: '「We had some misalignment, but we worked together as a team and in the end everyone was happy.」', en: `"We had some misalignment, but we worked together as a team and in the end everyone was happy."` },
            { zh: '承認你最初判斷錯，再講你點樣修正。', en: `Admitting your first call was wrong and explaining how you corrected it.` },
            { zh: '講埋個衝突暴露咗邊條規則唔清楚，同你點樣改咗佢。', en: `Adding which unclear rule the conflict exposed and how you changed it.` },
          ],
          answer: 1,
          explain: { zh: '「We」同「everyone was happy」令面試官睇唔到你自己嘅判斷、結果同反思。CARR 嘅重點係你自己嘅決定、數字同代價。', en: `"We" and "everyone was happy" hide your own judgement, the result and the reflection. CARR is built around your own decision, numbers and the cost.` },
        },
        {
          q: { zh: '估算題：「一個客每年 BigQuery 會用幾多？」你計到大約 35 萬美元。之後最應該講乜？', en: `Estimation: "how much BigQuery would this customer use a year?" You reach about $350K. What should you say next?` },
          options: [
            { zh: '乜都唔講，等面試官反應。', en: `Nothing; wait for the reaction.` },
            { zh: '「呢個係幾十萬美元嘅級別。最敏感嘅假設係 slot 數；如果用 autoscaling，compute 可以細一半。unit price 係 list price，未計 discount。」', en: `"This is hundreds of thousands of dollars. The most sensitive assumption is the slot count; with autoscaling, compute could halve. Unit prices are list, before discount."` },
            { zh: '「準確數字係 347,592 美元。」', en: `"The exact figure is $347,592."` },
            { zh: '「我唔肯定啱唔啱。」', en: `"I am not sure this is right."` },
          ],
          answer: 1,
          explain: { zh: '估算題考嘅係結構、假設同敏感度。講級別、指出最敏感嘅假設、講明價錢嘅範圍，就顯示你知道個數有幾可信。假裝精確同無條件嘅唔肯定都幫唔到手。', en: `Estimation tests structure, assumptions and sensitivity. Stating the order of magnitude, the most sensitive assumption and the scope of the prices shows you know how far the number can be trusted. False precision and unqualified doubt both fail.` },
        },
      ],
    },

    {
      t: 'sources',
      items: [
        { label: 'BigQuery pricing (on-demand, editions, storage)', url: 'https://cloud.google.com/bigquery/pricing', date: '2026-12-12' },
        { label: 'AlloyDB overview (single primary, read pools)', url: 'https://docs.cloud.google.com/alloydb/docs/overview', date: '2026-12-12' },
        { label: 'Spanner replication (Paxos, leader region)', url: 'https://docs.cloud.google.com/spanner/docs/replication', date: '2026-12-12' },
        { label: 'Spanner quotas and limits (geo-partitioning status)', url: 'https://docs.cloud.google.com/spanner/quotas', date: '2026-12-12' },
        { label: 'Microsoft Fabric pricing (capacity units)', url: 'https://azure.microsoft.com/en-us/pricing/details/microsoft-fabric/', date: '2026-12-12' },
        { label: 'Gemini platform name changes (Vertex AI renames)', url: 'https://docs.cloud.google.com/gemini/platform/name-changes', date: '2026-12-12' },
        { label: 'Introducing Google Cloud Partner Network', url: 'https://cloud.google.com/blog/topics/partners/introducing-google-cloud-partner-network', date: '2026-12-12' },
        { label: 'Cloud Wars: Google Cloud ecosystem stance on AI deployment (13 July 2026)', url: 'https://cloudwars.com/ai/google-cloud-stands-apart-in-ai-deployment-wars-ecosystem-handles-100/', date: '2026-12-12' },
        { label: 'MIT NANDA report coverage: pilot failure rate (contested)', url: 'https://finance.yahoo.com/news/mit-report-95-generative-ai-105412686.html', date: '2026-12-12' },
      ],
    },
  ],
};
