import type { Chapter } from '../../types';

export const chapter: Chapter = {
  id: 'roi/rigor',
  title: { zh: '投資與 delivery 紀律', en: 'Investment and delivery discipline' },
  summary: {
    zh: `JD 有一句好長嘅說話：「governing pre-sales workshop and pilot budgets, SOW pricing, technical compliance, deal registration SLAs, and post-sale consumption milestones to convert pilots into production workloads」。呢章逐個詞拆開：每樣嘢係乜、partner manager 實際管乜、邊啲係公開嘅、邊啲唔係。`,
    en: `The JD contains one long line: "governing pre-sales workshop and pilot budgets, SOW pricing, technical compliance, deal registration SLAs, and post-sale consumption milestones to convert pilots into production workloads". This chapter takes it apart phrase by phrase: what each thing is, what a partner manager actually governs, what is public and what is not.`,
  },
  minutes: 35,
  outcomes: [
    { zh: '逐個詞解釋 JD 嗰句說話，並講清楚 Google 嘅具體規則冇公開', en: 'Explain the JD line phrase by phrase and state clearly that Google’s specific rules are not public' },
    { zh: '寫一份可以 funding 嘅 POC charter，並分得出好同差嘅 success criteria', en: 'Write a fundable POC charter and tell good success criteria from bad' },
    { zh: '睇得明 partner 點樣為 SOW pricing，並知道 partner manager 要檢查邊四樣', en: 'Read how a partner prices an SOW and know the four things a partner manager checks' },
    { zh: '解釋 deal registration 同回應時間 SLA 點解關乎 partner 信任', en: 'Explain why deal registration and response-time SLAs are about partner trust' },
    { zh: '將資金分期同 consumption milestone 掛鈎，並誠實引用 pilot 轉 production 嘅行業 data', en: 'Tie funding tranches to consumption milestones and cite the industry evidence on pilot-to-production honestly' },
  ],
  blocks: [
    { t: 'p', body: {
      zh: `雲 vendor 投資喺 partner 身上嘅錢，目的只有一個：**production workload 產生嘅 consumption**。Workshop、POC、pilot 都係中途站。呢個職位嘅核心問題係：每一蚊售前投資，最後變成幾多 consumption？邊度漏咗？

你做過 OpenAI partner 生意，知道 credit 派出去好易，變成持續 usage 好難。呢章講嘅就係將「派 credit」變成「有紀律嘅投資」嘅做法。`,
      en: `A cloud vendor invests in partners for one purpose: **consumption from production workloads**. Workshops, POCs and pilots are waypoints. The core question of this role is: for each dollar of pre-sales investment, how much consumption eventually results, and where does it leak?

Having run an OpenAI partner business, you know credits are easy to hand out and hard to turn into sustained usage. This chapter is about turning "handing out credits" into disciplined investment.`,
    } },
    { t: 'callout', kind: 'assume', title: { zh: '邊啲係公開，邊啲唔係', en: 'What is public and what is not' }, body: {
      zh: `**公開嘅** [!fact]：計劃名（Partner Services Funds、Deal Acceleration Funds、Consumption Packs、US$750M agentic AI partner fund、Gemini Enterprise Transformation 計劃）同佢哋大概 funding 乜。**冇公開嘅**：funding 百分比、每個 deal 嘅上限、審批準則、審批時間、claim 要交乜證據、deal registration 嘅保護期同規則、sourced 同 influenced 點計、sales 人員佣金。

所以呢章入面嘅 stage-gate、tranche、SLA 數字全部係**行業慣例** [!conv] 或者**建議嘅營運模式** [!assume]，唔係「Google 點做」。面試時要分清楚講。`,
      en: `**Public** [!fact]: programme names (Partner Services Funds, Deal Acceleration Funds, Consumption Packs, the US$750M agentic AI partner fund, the Gemini Enterprise Transformation programme) and roughly what they fund. **Not public**: funding percentages, per-deal caps, approval criteria, approval times, claim evidence rules, deal-registration protection windows and rules, how sourced and influenced are credited, seller compensation.

So every stage-gate, tranche and SLA number in this chapter is **industry convention** [!conv] or a **proposed operating model** [!assume], not "how Google does it". Keep that distinction when you speak in the interview.`,
    } },
    {
      t: 'matrix',
      m: {
        title: { zh: 'JD 嗰句說話，逐個詞拆', en: 'The JD line, phrase by phrase' },
        cols: [{ zh: 'JD 用字', en: 'JD phrase' }, { zh: '係乜', en: 'What it is' }, { zh: 'Partner manager 管乜', en: 'What the partner manager governs' }, { zh: '出事會點', en: 'What goes wrong without it' }],
        rows: [
          { head: 'pre-sales workshop budgets', cells: [
            { zh: 'Funding discovery workshop 同評估嘅錢', en: 'Money that funds discovery workshops and assessments' },
            { zh: '邊個機會值得一個 workshop；workshop 要交出乜', en: 'Which opportunity merits a workshop; what the workshop must produce' },
            { zh: '變成 partner 嘅免費午餐：做完冇下文', en: 'Becomes a free lunch for the partner: nothing follows' },
          ] },
          { head: 'pilot budgets', cells: [
            { zh: 'Funding POC／pilot 嘅錢，金額大過 workshop 好多', en: 'Money that funds POCs and pilots, far larger than a workshop' },
            { zh: 'Success criteria、stage-gate、分期發放', en: 'Success criteria, stage-gates, release in tranches' },
            { zh: 'Pilot purgatory：錢用咗，冇 production', en: 'Pilot purgatory: money spent, no production' },
          ] },
          { head: 'SOW pricing', cells: [
            { zh: 'Partner 點樣為實施工作 pricing', en: 'How the partner prices the implementation work' },
            { zh: '唔係幫 partner pricing；係檢查範圍、假設、acceptance 同 funding 部分', en: 'Not setting the partner’s price; checking scope, assumptions, acceptance and the funded portion' },
            { zh: '範圍含糊 → 超支 → go-live latency → consumption latency', en: 'Vague scope → overrun → late go-live → late consumption' },
          ] },
          { head: 'technical compliance', cells: [
            { zh: '設計符合 architecture、security、監管同 partner 能力要求', en: 'The design meets architecture, security, regulatory and partner-capability requirements' },
            { zh: '確保評審喺 pilot 期間做，唔係 go-live 前先做', en: 'Making sure reviews happen during the pilot, not just before go-live' },
            { zh: 'Pilot 贏咗，production 過唔到 security 評審', en: 'The pilot wins and production fails security review' },
          ] },
          { head: 'deal registration SLAs', cells: [
            { zh: 'Partner 登記機會之後，vendor 幾耐回覆', en: 'How quickly the vendor responds after a partner registers an opportunity' },
            { zh: '回應時間、衝突處理、歸屬準確', en: 'Response time, conflict handling, accurate attribution' },
            { zh: 'Partner 唔再登記，或者將機會帶去另一朵雲', en: 'Partners stop registering, or take the opportunity to another cloud' },
          ] },
          { head: 'post-sale consumption milestones', cells: [
            { zh: 'Go-live 之後 consumption 對比計劃嘅檢查點', en: 'Checkpoints of consumption against plan after go-live' },
            { zh: '30/60/90 日檢討；將資金分期同 milestone 掛鈎', en: '30/60/90-day reviews; tying funding tranches to milestones' },
            { zh: '簽咗 commit 但冇 usage', en: 'A signed commit with no usage' },
          ] },
          { head: 'convert pilots into production', cells: [
            { zh: '成件事嘅目的', en: 'The purpose of all of it' },
            { zh: 'POC-to-production conversion rate 同 time to value', en: 'POC-to-production conversion rate and time to value' },
            { zh: 'ROI 計唔到數', en: 'The investment return cannot be shown' },
          ] },
        ],
      },
    },
    {
      t: 'flow',
      d: {
        title: { zh: '投資 governance 全景：每個關卡放一次錢', en: 'The governance picture: money is released at each gate' },
        cols: [
          { label: { zh: '登記', en: 'Register' }, nodes: [{ id: 'reg', label: { zh: 'Deal registration', en: 'Deal registration' }, sub: 'SLA', kind: 'source', note: { zh: 'Partner 登記機會。vendor 喺承諾時間內回覆：接受、拒絕、或者有衝突。', en: 'The partner registers the opportunity. The vendor answers within a committed time: accepted, rejected or in conflict.' } }] },
          { label: { zh: '關卡 1', en: 'Gate 1' }, nodes: [{ id: 'ws', label: { zh: 'Workshop', en: 'Workshop' }, sub: { zh: '細額', en: 'small' }, kind: 'ingest', note: { zh: '條件：有具名業務痛點同 sponsor。產出：量化嘅 business case 同 POC charter 草稿。', en: 'Condition: a named business pain and sponsor. Output: a quantified business case and a draft POC charter.' } }] },
          { label: { zh: '關卡 2', en: 'Gate 2' }, nodes: [{ id: 'poc', label: 'POC / pilot', sub: { zh: '中額，分期', en: 'medium, in tranches' }, kind: 'transform', note: { zh: '條件：POC charter 八項齊。中期檢查唔達標就停。', en: 'Condition: all eight items of the POC charter present. A failed mid-point check stops it.' } }] },
          { label: { zh: '關卡 3', en: 'Gate 3' }, nodes: [
            { id: 'sow', label: { zh: 'Production SOW', en: 'Production SOW' }, kind: 'gov', note: { zh: '條件：success criteria 達到並簽署；SOW 範圍、假設、acceptance 清楚；技術 compliance 評審通過。', en: 'Condition: success criteria met and signed; SOW scope, assumptions and acceptance are clear; technical-compliance review passed.' } },
            { id: 'tc', label: { zh: '技術 compliance', en: 'Tech compliance' }, kind: 'gov' },
          ] },
          { label: { zh: '關卡 4', en: 'Gate 4' }, nodes: [{ id: 'live', label: 'Go-live', sub: { zh: 'Acceptance', en: 'acceptance' }, kind: 'app', note: { zh: '條件：production acceptance 標準簽署。', en: 'Condition: production acceptance criteria signed off.' } }] },
          { label: { zh: '關卡 5+', en: 'Gate 5+' }, nodes: [{ id: 'cons', label: 'Consumption', sub: '30 / 60 / 90', kind: 'analytics', note: { zh: '條件：月度 consumption 達到計劃嘅某個比例。最後一期資金喺呢度發放。', en: 'Condition: monthly consumption reaches a set share of plan. The last funding tranche is released here.' } }] },
        ],
        edges: [
          { from: 'reg', to: 'ws', animated: true }, { from: 'ws', to: 'poc', animated: true }, { from: 'poc', to: 'sow', animated: true }, { from: 'poc', to: 'tc', dashed: true },
          { from: 'tc', to: 'sow', dashed: true }, { from: 'sow', to: 'live', animated: true }, { from: 'live', to: 'cons', animated: true },
        ],
        caption: { zh: `建議嘅營運模式 [!assume]，唔係任何 vendor 嘅真實流程。原則：錢跟住證據放，唔係跟住活動放。`, en: `A proposed operating model [!assume], not any vendor's actual process. The principle: money follows evidence, not activity.` },
      },
    },

    { t: 'h', id: 'presales-investment', text: { zh: '售前投資：funding 乜、公開知道乜', en: 'Pre-sales investment: what is funded and what is publicly known' } },
    {
      t: 'matrix',
      m: {
        title: { zh: 'Google Cloud 公開提過嘅資金機制', en: 'Funding mechanisms Google Cloud has named publicly' },
        cols: [{ zh: '機制', en: 'Mechanism' }, { zh: '公開講咗乜', en: 'What is public' }, { zh: '冇公開乜', en: 'What is not public' }],
        rows: [
          { head: 'Partner Services Funds (PSF)', cells: [
            { zh: 'Funding partner delivery 嘅 services，例如雲基礎建設同 migration 計劃，集中喺優先方案範疇 [!fact]', en: 'Funds partner-delivered services such as cloud foundations and migration plans in priority solution areas [!fact]' },
            { zh: 'Funding 比例、上限、審批準則', en: 'Funding share, caps, approval criteria' },
          ] },
          { head: 'Consumption Packs', cells: [
            { zh: '預先批核嘅 PSF 範本，funding 水平預設；2022 年 4 月推出時有九個 [!fact]', en: 'Pre-approved PSF templates with pre-set funding levels; nine at launch in April 2022 [!fact]' },
            { zh: '而家有幾多個、金額幾多', en: 'How many exist today and at what amounts' },
          ] },
          { head: 'Deal Acceleration Funds (DAF)', cells: [
            { zh: 'Funding 評估、workshop 同 proof of concept [!fact]', en: 'Funds assessments, workshops and proofs of concept [!fact]' },
            { zh: '每個 deal 幾多、邊個批', en: 'How much per deal and who approves' },
          ] },
          { head: { zh: 'US$750M agentic AI partner fund（2026 年 4 月）', en: 'US$750M agentic AI partner fund (April 2026)' }, cells: [
            { zh: '涵蓋：支援 ISV 砌 agent、Google FDE 同主要 SI 合作、services partner 嘅 deployment 同 usage 獎勵、培訓同 workshop [!fact]', en: 'Covers hands-on support for ISVs building agents, Google FDEs working with major SIs, deployment and usage incentives for services partners, training and workshops [!fact]' },
            { zh: '冇分配明細', en: 'No allocation breakdown' },
          ] },
          { head: 'Gemini Enterprise Transformation (GET)', cells: [
            { zh: '據 CRN Asia 報道：partner 登記參加，獲培訓同資源；資金撥作售前、方案開發、POC 同 MVP；Google 期望 partner 建立 sales 同 FDE 能力同攞 AI 認證 [!fact]', en: 'As reported by CRN Asia: partners enrol for training and resources; funding is earmarked for presales, solution development, POCs and MVPs; Google expects partners to build sales and FDE capacity and earn AI certifications [!fact]' },
            { zh: '金額同資格細節', en: 'Amounts and eligibility detail' },
          ] },
          { head: { zh: 'Migration 獎勵（RaMP）', en: 'Migration incentives (RaMP)' }, cells: [
            { zh: 'Rapid Migration and Modernization Program 有公開條款頁；研究時讀唔到正文，內容未核實 [!assume]', en: 'The Rapid Migration and Modernization Program has a public terms page; its body could not be read during research, so the content is unverified [!assume]' },
            { zh: '獎勵水平', en: 'Incentive levels' },
          ] },
        ],
        caption: { zh: `Competitor 都有同類機制：AWS 嘅 Migration Acceleration Program 分 Assess、Mobilize、Migrate & Modernize 三個階段 [!fact]，金額同樣冇公開。三間 hyperscaler 都 funding partner 嘅售前同早期 delivery，因為 consumption 跟住嚟 [!conv]；三間都唔公開百分比同審批準則。公開工具方面，Google 提過 Earnings Hub、Statement of Work Analyzer，同埋會「由 consumption milestone 產生 claim 申請」嘅 Agentic Earnings Hub [!fact]。`, en: `Competitors have equivalents: AWS's Migration Acceleration Program has three phases, Assess, Mobilize, Migrate & Modernize [!fact], and likewise publishes no amounts. All three hyperscalers fund partner pre-sales and early delivery because consumption follows [!conv]; none publishes percentages or approval criteria. On tooling, Google has named Earnings Hub, Statement of Work Analyzer, and an Agentic Earnings Hub that "generates claim requests from consumption milestones" [!fact].` },
      },
    },
    { t: 'callout', kind: 'bridge', title: { zh: '由你識嘅嘢去諗', en: 'From what you already know' }, body: {
      zh: `當售前資金係一個創投基金：workshop 係種子輪（細額、多個、預咗大部分冇下文），pilot 係 A 輪（中額、要有 traction 先投），production 之後嘅 consumption 係回報。分別在於：創投靠少數大贏家補晒其他；呢度嘅回報（consumption gross margin）冇咁極端，所以**conversion rate**比「搵獨角獸」重要好多。仲有一點：funding 一個 POC 改變嘅唔止係客嘅價錢，仲有 partner 嘅 bench 數學：佢嘅人由 bench（零收入）變成有人畀錢 [!conv]。`,
      en: `Treat pre-sales funding as a venture fund: workshops are the seed round (small, many, most expected to go nowhere), pilots are the Series A (larger, traction required), and consumption after production is the return. The difference: venture relies on a few huge winners to cover the rest; here the return (gross margin on consumption) is far less extreme, so **conversion rate** matters much more than hunting unicorns. One more point: funding a POC changes not only the customer's price but the partner's bench maths: its people move from the bench (zero revenue) to paid work [!conv].`,
    } },

    { t: 'h', id: 'stage-gates', text: { zh: 'Workshop 預算、pilot 資金同 stage-gate', en: 'Workshop budgets, pilot funding and stage-gates' } },
    {
      t: 'cards', cols: 2,
      items: [
        { kind: 'ingest', title: { zh: 'Workshop 預算', en: 'Workshop budgets' }, body: { zh: `細額、快批。**入場條件**：具名業務痛點、具名 sponsor。**必須交出**：量化嘅 business case、目標 architecture 草圖、POC charter 草稿。交唔出呢三樣，workshop 就係一場收費嘅簡報。量度：workshop 去到 pilot 嘅 conversion rate。`, en: `Small and quickly approved. **Entry condition**: a named business pain and a named sponsor. **Must produce**: a quantified business case, a target-architecture sketch and a draft POC charter. Without those three a workshop is a paid presentation. Measured by workshop-to-pilot conversion.` } },
        { kind: 'transform', title: { zh: 'Pilot 資金', en: 'Pilot funding' }, body: { zh: `金額大，所以分期。**入場條件**：POC charter 齊全（見下面）。**中期檢查**：行到一半要有可見證據，唔達標就停。**共同出資**：客出人同 data，partner 以 discount 價出團隊，vendor 補貼部分成本 [!conv]。客一蚊都唔出嘅 pilot，客亦唔會珍惜。`, en: `Larger, so released in tranches. **Entry condition**: a complete POC charter (below). **Mid-point check**: visible evidence at the halfway mark or it stops. **Co-investment**: the customer contributes people and data, the partner its team at a reduced rate, the vendor offsets part of the cost [!conv]. A pilot the customer pays nothing for is a pilot the customer does not value.` } },
      ],
    },
    { t: 'callout', kind: 'key', title: { zh: 'Stage-gate 嘅意思', en: 'What a stage-gate is' }, body: {
      zh: `一個 [[stage-gate|stage-gate]] 係一個事先定好嘅決定點：有一張證據清單、一個有權話「停」嘅人、同一個日期。冇呢三樣，個關卡只係一個會議。**關卡嘅價值唔在於批准，在於有時會拒絕**：一個從來冇停過任何項目嘅資金流程，等於冇關卡。`,
      en: `A [[stage-gate|stage-gate]] is a decision point fixed in advance: a list of evidence, a person with authority to say stop, and a date. Without those three the gate is just a meeting. **A gate's value is not that it approves but that it sometimes refuses**: a funding process that has never stopped a project has no gates.`,
    } },

    { t: 'h', id: 'poc-criteria', text: { zh: 'POC success criteria', en: 'POC success criteria' } },
    {
      t: 'concept',
      c: {
        id: 'poc-success-criteria',
        title: { zh: 'POC success criteria', en: 'POC success criteria' },
        en: 'POC success criteria',
        oneLine: { zh: `開始之前，客同你一齊簽低：量乜、由幾多去到幾多、邊個話算、幾時完、達標之後點、唔達標點。`, en: `Before it starts, the customer and you sign what is measured, from what to what, who judges, when it ends, what follows success and what follows failure.` },
        plain: {
          zh: `一份可以 funding 嘅 POC charter 有八樣嘢：

1. **可量度**：一個數字，唔係一個形容詞。
2. **baseline**：而家係幾多。冇 baseline，任何結果都可以話係進步或者冇進步。
3. **客方負責人**：一個具名嘅人簽 acceptance。
4. **日期**：開始、結束、決定日。
5. **Production 路線**：達標之後跟住做乜，範圍同估算已經有。
6. **data permission 已確認**：開始之前，唔係「項目期間提供」。
7. **security 評審已排期**：而且睇嘅係 production 設計。
8. **Production 預算持有人**：邊個嘅預算會為 production 畀錢，佢知唔知。

第 5 同第 8 項係硬性關卡：冇 production 路線同預算持有人嘅 POC，做得幾好都冇人接手。再加一樣：**退出條件**，即係中期見到乜就停。`,
          en: `A fundable POC charter has eight things:

1. **Measurable**: a number, not an adjective.
2. **Baseline**: where things stand today. Without one any result can be called progress or no progress.
3. **Customer owner**: a named person who signs acceptance.
4. **Dates**: start, end, decision date.
5. **Production path**: what happens after success, with scope and estimate already drafted.
6. **Data access confirmed**: before the start, not "to be provided during the project".
7. **Security review booked**: and looking at the production design.
8. **Production budget holder**: whose budget pays for production, and whether they know.

Items 5 and 8 are hard gates: a POC with no production path and no budget holder has nobody to carry it forward however well it goes. Add one more: **exit criteria**, what observed at the mid-point makes you stop.`,
        },
        analogy: { zh: `似軟件嘅 acceptance test：寫 code 之前先寫測試。分別在於 acceptance test 只證明功能啱；POC charter 仲要證明「過咗測試之後有人會買」，呢部分係商業承諾，唔係技術。`, en: `Like acceptance tests in software: write the test before the code. The difference is that an acceptance test proves only that the function is right; a POC charter must also prove that someone buys once the test passes, which is a commercial commitment, not a technical one.` },
        bridge: { zh: `你砌 LLM app 時用 eval set：冇 eval，改完 prompt 你唔知係好咗定差咗。POC success criteria 就係成個項目嘅 eval set，而且要客簽名認同嗰個 eval 係啱嘅。OpenAI 嘅 FDE 團隊都係咁排：先 scoping、再對住 eval 驗證、最後先 delivery [!fact]。`, en: `Building LLM apps you use an eval set: without evals you cannot tell whether a prompt change helped. POC success criteria are the eval set for the whole project, and the customer must sign that the eval is the right one. OpenAI's FDE team sequences work the same way: scoping, then validation against evals, then delivery [!fact].` },
        widget: 'roi/poc-criteria',
        example: { zh: `虛構例子 [!illus]：「證明 AI 可以改善 claims」唔係標準。「4 月 24 日前，喺 2,000 份已標註個案上，文件分類準確率 ≥ 92%，每單處理時間中位數由 18 分鐘減到 ≤ 6 分鐘；claims 轉型主管簽 acceptance；達標就進入第一期 production，COO 已確認預算範圍」先係。`, en: `Fictional example [!illus]: "Prove AI can improve claims" is not a criterion. "By 24 April, on 2,000 labelled cases, document-classification accuracy ≥ 92% and median handling time per claim from 18 minutes to ≤ 6; the Head of Claims Transformation signs acceptance; if met, phase-one production follows and the COO has confirmed the budget range" is.` },
        why: { zh: `Success criteria 係你手上最平、最有效嘅 governance 工具：寫佢要一個星期，慳返嘅係幾個月嘅 pilot 資金同 partner bench。亦係對付 competitor「我哋都做到」嘅唯一方法。`, en: `Success criteria are the cheapest and most effective governance tool you have: a week to write, saving months of pilot funding and partner bench. They are also the only answer to a competitor's "we can do that too".` },
        relates: [
          { label: { zh: 'Stage-gate', en: 'Stage-gate' }, note: { zh: 'Charter 就係關卡 2 嘅證據清單。', en: 'The charter is the evidence list for gate 2.' } },
          { label: { zh: 'Production acceptance criteria', en: 'Production acceptance criteria' }, note: { zh: 'POC 標準證明「做得到」；production acceptance 證明「行得穩」。兩套唔同。', en: 'POC criteria prove it can be done; production acceptance proves it runs reliably. Two different sets.' } },
          { label: { zh: 'POC-to-production conversion', en: 'POC-to-production conversion' }, note: { zh: '標準嘅 quality 係 conversion rate 嘅最大單一因素 [!conv]。', en: 'The quality of the criteria is the largest single driver of conversion [!conv].' } },
        ],
        misconceptions: [
          { wrong: { zh: '標準定得鬆啲，POC 易成功，對 deal 有利。', en: 'Looser criteria make the POC easier to pass, which helps the deal.' }, right: { zh: `鬆嘅標準令 POC 易「成功」，但冇人需要為結果行動。嚴嘅標準一達到，economic buyer 就冇理由唔買。`, en: `Loose criteria make the POC easy to "pass", but nobody is obliged to act on the result. When strict criteria are met, the economic buyer has no reason left not to buy.` } },
          { wrong: { zh: 'POC 失敗係壞事。', en: 'A failed POC is a bad outcome.' }, right: { zh: `一個喺第四個星期按退出條件停咗嘅 POC，慳返後面嘅資金同 partner 人手，仲留低一個清楚嘅原因。最差嘅結果係「冇成功亦冇失敗」，拖足半年。`, en: `A POC stopped in week four on its exit criteria saves the remaining funding and partner staff and leaves a clear reason. The worst outcome is neither success nor failure, dragging on for six months.` } },
          { wrong: { zh: '技術 metric 達標就係成功。', en: 'Meeting the technical metrics means success.' }, right: { zh: `準確率 95% 但冇人改變工作方式，業務數字唔會郁。至少要有一個標準係業務流程嘅數字（時間、成本、錯誤率）。`, en: `95% accuracy with nobody changing how they work moves no business number. At least one criterion must be a business-process number (time, cost, error rate).` } },
        ],
        levels: {
          l100: { zh: `POC 開始之前，寫低點先算成功、邊個話算、成功之後買唔買。`, en: `Before a POC starts, write down what counts as success, who judges it and whether success leads to a purchase.` },
          l200: { zh: `八項檢查加退出條件。標準要三至五個，太多等於冇重點。至少一個業務 metric、一個技術 metric、一個 compliance metric （permission、data residency）。資金分期：簽 charter 放第一期，中期檢查過咗放第二期。`, en: `Eight checks plus exit criteria. Three to five criteria; more means no focus. At least one business metric, one technical metric and one compliance metric (permissions, data residency). Funding in tranches: the first on a signed charter, the second after the mid-point check.` },
          l300: { zh: `難位：（1） baseline 通常冇人量過，要用 POC 頭一兩個星期去量，否則之後冇得比；（2）AI 用例嘅準確率要講明喺邊個 data 集、邊個標註標準，否則客事後會換 data 集；（3）pilot 用樣本 data 達標，production data 分佈唔同，所以 data 集要有代表性並由客揀；（4）成本要入標準：一個每單成本高過人手嘅 agent，準確率幾高都上唔到 production。`, en: `The hard parts: (1) the baseline has usually never been measured, so spend the first week or two measuring it or there is nothing to compare against; (2) accuracy for an AI use case must name the data set and the labelling standard, or the customer changes the data set afterwards; (3) a pilot passes on sample data while production data is distributed differently, so the data set must be representative and chosen by the customer; (4) cost belongs in the criteria: an agent that costs more per case than a person does not reach production however accurate it is.` },
        },
        say: `I don't release pilot funding without a signed charter: three to five measurable criteria with a baseline, a named customer owner, an end date, and the production path with the budget holder already identified. A pilot without a production path isn't a pilot, it's a demo we are paying for.`,
        check: {
          q: { zh: 'Partner 交嚟一份 POC charter：標準係「準確率 ≥ 90%」「回應時間少過 3 秒」「user 滿意度 ≥ 4/5」，有負責人同日期。你覺得最大嘅缺口係？', en: 'A partner submits a POC charter with criteria "accuracy ≥ 90%", "response under 3 seconds" and "user satisfaction ≥ 4/5", with an owner and dates. What is the biggest gap?' },
          options: [
            { zh: '標準唔夠多', en: 'There are too few criteria' },
            { zh: '冇業務 baseline、冇 production 路線同預算持有人：三個標準全部達到，都冇人有責任買', en: 'No business baseline, no production path and no budget holder: all three can be met with nobody obliged to buy' },
            { zh: '90% 準確率定得太高', en: 'The 90% accuracy bar is too high' },
            { zh: '應該加入同 competitor 比較', en: 'A competitor comparison should be added' },
          ],
          answer: 1,
          explain: { zh: `三個標準都可以量度，睇落幾好。但全部係技術同主觀 metric，冇一個係業務流程嘅數字，亦冇講達標之後點。呢個就係「technical win 之後冇下文」嘅典型 charter。`, en: `All three criteria are measurable and look reasonable. But they are technical and subjective; none is a business-process number, and nothing says what follows success. This is the classic charter behind "technical win, then silence".` },
        },
      },
    },
    {
      t: 'matrix',
      m: {
        title: { zh: 'Success criteria：差同好', en: 'Success criteria: weak versus strong' },
        cols: [{ zh: '元素', en: 'Element' }, { zh: '差嘅寫法', en: 'Weak wording' }, { zh: '好嘅寫法', en: 'Strong wording' }, { zh: '點解', en: 'Why' }],
        highlight: 1,
        rows: [
          { head: { zh: '可量度', en: 'Measurable' }, cells: [{ zh: '「提升 claims 效率」', en: '"Improve claims efficiency"' }, { zh: '「每單處理時間中位數 ≤ 6 分鐘」', en: '"Median handling time per claim ≤ 6 minutes"' }, { zh: '形容詞冇得 acceptance', en: 'An adjective cannot be accepted or rejected' }] },
          { head: { zh: 'Baseline', en: 'Baseline' }, cells: [{ zh: '「比而家快」', en: '"Faster than today"' }, { zh: '「由 18 分鐘（3 月量度，500 單樣本）減到 ≤ 6 分鐘」', en: '"From 18 minutes (measured in March on 500 claims) to ≤ 6"' }, { zh: '冇 baseline 就冇得爭論', en: 'Without a baseline nothing can be settled' }] },
          { head: { zh: '負責人', en: 'Owner' }, cells: [{ zh: '「業務團隊會評估」', en: '"The business team will evaluate"' }, { zh: '「claims 轉型主管簽 acceptance」', en: '"The Head of Claims Transformation signs acceptance"' }, { zh: '團隊唔會簽名，人先會', en: 'Teams do not sign; people do' }] },
          { head: { zh: '日期', en: 'Date' }, cells: [{ zh: '「Q2 內完成」', en: '"Complete within Q2"' }, { zh: '「4 月 24 日完成，5 月 8 日 go / no-go」', en: '"Ends 24 April, go / no-go on 8 May"' }, { zh: '決定日同完成日係兩個日期', en: 'The decision date and the end date are two dates' }] },
          { head: { zh: 'Production 路線', en: 'Production path' }, cells: [{ zh: '「成功後探討下一步」', en: '"Explore next steps after success"' }, { zh: '「達標即啟動第一期，SOW 估算附後，COO 已確認預算範圍」', en: '"If met, phase one starts; SOW estimate attached; the COO has confirmed the budget range"' }, { zh: '將「買唔買」嘅決定提前到 POC 之前', en: 'Moves the buying decision ahead of the POC' }] },
          { head: { zh: '退出條件', en: 'Exit criteria' }, cells: [{ zh: '（冇寫）', en: '(absent)' }, { zh: '「第 4 週準確率低過 80% 或 data permission 未批，即停」', en: '"Stop in week 4 if accuracy is below 80% or data access is still not approved"' }, { zh: '事先同意點樣停，到時先停得到', en: 'Agreeing how to stop in advance is what makes stopping possible' }] },
          { head: { zh: '成本', en: 'Cost' }, cells: [{ zh: '（冇寫）', en: '(absent)' }, { zh: '「每單 AI 處理成本 ≤ 現時人手成本嘅 30%」', en: '"AI cost per case ≤ 30% of today’s manual cost"' }, { zh: '成本升級係 Gartner 列出嘅取消原因之一', en: 'Escalating cost is among the cancellation causes Gartner lists' }] },
        ],
        caption: { zh: `全部數字係示意 [!illus]。`, en: `All numbers are illustrative [!illus].` },
      },
    },

    { t: 'h', id: 'sow-pricing', text: { zh: 'SOW pricing', en: 'SOW pricing' } },
    {
      t: 'concept',
      c: {
        id: 'sow-pricing',
        title: { zh: 'SOW pricing', en: 'SOW pricing' },
        en: 'SOW pricing',
        oneLine: { zh: `Partner 嘅報價 = 人天 × unit price，再加風險溢價；partner manager 唔 pricing，但要睇得明個價由邊度嚟。`, en: `A partner's price is person-days × rate plus a risk premium; the partner manager does not set it but must be able to read where it comes from.` },
        plain: {
          zh: `一份 [[sow|SOW]]（Statement of Work）喺 [[msa|MSA]] 之下，寫明一個項目嘅範圍、delivery 物、時間表、價錢、假設同 acceptance。Partner 點計個價 [!conv]：

1. **工作量**：每個角色幾多人天。
2. **× unit price**：每個角色嘅 bill rate（onshore 同 offshore 差好遠）。
3. **+ 風險溢價**：固 pricing 項目加一個 contingency，補償範圍同依賴嘅不確定性。
4. **= 報價**；partner 嘅 margin = (報價 − 成本) ÷ 報價，成本係人天 × 每日 loaded cost。

兩種主要 contract 形式：**T&M**（time and materials，按實際人天收費，客承擔超支）同 **fixed price**（固 pricing，partner 承擔超支）。AI 項目越嚟越多第三種：按結果收費，但難處係定義結果同 baseline，同埋客嘅 data 或者採用唔達標時邊個負責 [!conv]。`,
          en: `An [[sow|SOW]] (Statement of Work) sits under an [[msa|MSA]] and states one engagement's scope, deliverables, timeline, price, assumptions and acceptance. How a partner arrives at the price [!conv]:

1. **Effort**: person-days per role.
2. **× rate**: the bill rate for each role (onshore and offshore differ widely).
3. **+ risk premium**: on fixed-price work, a contingency for uncertainty in scope and dependencies.
4. **= price**; the partner's margin = (price − cost) ÷ price, where cost is person-days × loaded daily cost.

Two main contract forms: **T&M** (time and materials: billed on actual days, the customer carries overrun) and **fixed price** (the partner carries overrun). AI work increasingly adds a third, outcome-based pricing, where the hard part is defining the outcome and its baseline, and who is responsible when the customer's data or adoption falls short [!conv].`,
        },
        analogy: { zh: `似裝修報價：按日計（T&M）定係包工包料（fixed price）。包工包料嘅師傅一定會加一筆「估唔到嘅嘢」；如果你畀嘅圖則含糊，嗰筆就會好大，或者之後用「加工程」（change order）追返。分別在於裝修嘅範圍睇得到；data 項目最大嘅未知數係客自己嘅 data quality，開工之前冇人知。`, en: `Like a renovation quote: day rate (T&M) or all-in (fixed price). An all-in contractor always adds a sum for the unforeseen; give vague drawings and that sum is large, or is recovered later through variations (change orders). The difference is that renovation scope is visible; in a data project the biggest unknown is the customer's own data quality, which nobody knows before work starts.` },
        bridge: { zh: `你自己間 SI 報過價，呢度你比面試官熟。面試要展示嘅係另一邊嘅視角：vendor 嘅 partner manager 睇 SOW，唔係睇 partner 賺幾多，係睇呢份 SOW 會唔會令 workload 準時 go-live。`, en: `You have priced work at your own SI, so here you know more than the interviewer. What the interview needs is the other side's view: a vendor partner manager reads an SOW not for how much the partner earns but for whether it will get the workload live on time.` },
        flow: {
          title: { zh: '由工作量到報價（示意）', en: 'From effort to price (illustrative)' },
          cols: [
            { label: { zh: '工作量', en: 'Effort' }, nodes: [{ id: 'eff', label: { zh: '240 人天', en: '240 person-days' }, sub: { zh: '4 人 × 60 日', en: '4 people × 60 days' }, kind: 'source' }] },
            { label: { zh: 'Unit price', en: 'Rate' }, nodes: [{ id: 'rate', label: '× US$1,200', sub: { zh: '混合日價', en: 'blended day rate' }, kind: 'transform', note: { zh: '示意。行業參考 [!conv]：GSI onshore 每日約 US$800–1,800；offshore 約 US$200–450；Big 4／策略 consultant onshore US$1,500–4,000+。', en: 'Illustrative. Industry reference [!conv]: GSI onshore about US$800–1,800 a day; offshore about US$200–450; Big 4 and strategy onshore US$1,500–4,000+.' } }] },
            { label: 'T&M', nodes: [{ id: 'tm', label: 'US$288,000', sub: { zh: 'T&M 估算', en: 'T&M estimate' }, kind: 'analytics' }] },
            { label: { zh: '風險溢價', en: 'Risk premium' }, nodes: [{ id: 'risk', label: '+15%', sub: '+ US$43,200', kind: 'gov', note: { zh: '固 pricing 先加。範圍越含糊、客嘅依賴越多，呢個數越大。', en: 'Added for fixed price. The vaguer the scope and the more customer dependencies, the larger it is.' } }] },
            { label: { zh: '固 pricing', en: 'Fixed price' }, nodes: [{ id: 'fp', label: 'US$331,200', sub: { zh: '報價', en: 'quoted price' }, kind: 'app' }] },
          ],
          edges: [{ from: 'eff', to: 'rate' }, { from: 'rate', to: 'tm' }, { from: 'tm', to: 'risk' }, { from: 'risk', to: 'fp' }],
          caption: { zh: `算式 [!illus]：240 × 1,200 = 288,000；× 1.15 = 331,200。成本（每日 loaded cost US$720）= 240 × 720 = 172,800。T&M margin = (288,000 − 172,800) ÷ 288,000 = 40%。固 pricing 如果冇超支，margin = (331,200 − 172,800) ÷ 331,200 = 47.8%；工作量超 20%（288 人天，成本 207,360）→ 37.4%；超 60%（384 人天，成本 276,480）→ 16.5%。`, en: `The arithmetic [!illus]: 240 × 1,200 = 288,000; × 1.15 = 331,200. Cost at a loaded US$720 a day = 240 × 720 = 172,800. T&M margin = (288,000 − 172,800) ÷ 288,000 = 40%. Fixed price with no overrun: (331,200 − 172,800) ÷ 331,200 = 47.8%; effort 20% over (288 days, cost 207,360) → 37.4%; 60% over (384 days, cost 276,480) → 16.5%.` },
        },
        example: { zh: `上面個例子 [!illus]：如果 vendor funding US$80,000，客實際畀 331,200 − 80,000 = US$251,200。Partner 收到嘅總數冇變；變咗嘅係客嘅門檻。呢個就係 funding 嘅用途：降低客第一步嘅成本，唔係加 partner 嘅 margin。`, en: `In the example above [!illus]: with US$80,000 of vendor funding, the customer actually pays 331,200 − 80,000 = US$251,200. What the partner receives is unchanged; what changes is the customer's threshold. That is the purpose of funding: lowering the cost of the customer's first step, not raising the partner's margin.` },
        why: { zh: `SOW 係 consumption 嘅 upstream。範圍含糊嘅固 pricing SOW 會超支，partner 會抽走高級人手止蝕，go-live latency，consumption latency。Partner manager 睇 SOW，其實係睇緊自己嘅 consumption 預測有幾可信。`, en: `The SOW sits upstream of consumption. A fixed-price SOW with vague scope overruns, the partner pulls senior people to stop the loss, go-live slips and consumption slips. Reading the SOW, the partner manager is really checking how credible the consumption forecast is.` },
        relates: [
          { label: { zh: 'Change order', en: 'Change order' }, note: { zh: '對 SOW 範圍、時間或者價錢嘅簽署修訂；固 pricing 項目嘅主要 margin 防線。', en: 'A signed amendment to SOW scope, time or price; the main margin defence on fixed-price work.' } },
          { label: { zh: 'Acceptance criteria', en: 'Acceptance criteria' }, note: { zh: 'Delivery 物嘅客觀測試；觸發開單同收入確認。', en: 'Objective tests for a deliverable; they trigger invoicing and revenue recognition.' } },
          { label: { zh: 'Partner economics', en: 'Partner economics' }, note: { zh: 'Utilisation、bench 同 margin 嘅完整算法。', en: 'The full arithmetic of utilisation, bench and margin.' }, href: '/gcp/partners/economics/' },
        ],
        misconceptions: [
          { wrong: { zh: 'Partner manager 應該壓低 partner 嘅報價。', en: 'The partner manager should push the partner’s price down.' }, right: { zh: `Services 價錢係 partner 同客之間嘅事。一個蝕本嘅 partner 會派次一級嘅人、或者下次唔再做你嘅 deal。你要嘅係一個可以準時 delivery 又有合理 margin 嘅 SOW。`, en: `The services price is between the partner and the customer. A partner losing money staffs its second team or declines your next deal. What you want is an SOW that can be delivered on time at a reasonable margin.` } },
          { wrong: { zh: '固 pricing 對客最 security。', en: 'Fixed price is safest for the customer.' }, right: { zh: `範圍清楚先係。範圍唔清楚嘅固 pricing，客畀咗風險溢價，仲會喺 change order 度再畀多次。探索性質嘅工作（discovery、POC）通常用 T&M 加上限更合理。`, en: `Only when scope is clear. With unclear scope the customer pays the risk premium and then pays again in change orders. Exploratory work (discovery, POCs) is usually better as T&M with a cap.` } },
          { wrong: { zh: 'Funding 即係 partner 多賺。', en: 'Funding means the partner earns more.' }, right: { zh: `設計得啱嘅 funding 係補客嘅第一步，或者補 partner 嘅投資風險。如果 partner 收足全價再攞 funding，就要問 funding 買咗乜。`, en: `Well-designed funding offsets the customer's first step or the partner's investment risk. If the partner charges the full price and also collects funding, ask what the funding bought.` } },
        ],
        levels: {
          l100: { zh: `報價係人天乘 unit price 加風險。範圍越清楚，風險溢價越細，go-live 越準時。`, en: `Price is days times rate plus risk. The clearer the scope, the smaller the risk premium and the more punctual the go-live.` },
          l200: { zh: `Partner manager 睇四樣：（1）**範圍清晰**：delivery 物數得出；（2）**假設**：客要準時提供乜（data permission、環境、簽核），寫咗未；（3）**acceptance**：客觀測試同 deemed acceptance 期限；（4）**funding 部分**：邊一部分由 vendor 資金支付、對應邊個 milestone。再加一樣：SOW 嘅時間表同 consumption 計劃對唔對得上。`, en: `The partner manager checks four things: (1) **scope clarity**: deliverables can be counted; (2) **assumptions**: what the customer must supply on time (data access, environments, sign-offs), and whether it is written down; (3) **acceptance**: objective tests and a deemed-acceptance period; (4) **funded portion**: which part vendor funding pays for and against which milestone. And one more: whether the SOW timeline matches the consumption plan.` },
          l300: { zh: `行業數字畀你校準 [!conv]：bill rate 大約係底薪嘅 2.5–3.5 倍；loaded cost 約 1.3–1.5 倍底薪；3 倍 multiple 加 75% utilisation 大約畀 35–45% delivery gross margin。固 pricing 可以比 T&M 多賺 5–15 個百分點，亦可以變負數。SPI 2026 基準：2025 年平均 billable utilisation 66.4%，係調查史上最低，平均 EBITDA 9.9% [!fact]。即係 partner 嘅容錯空間好細，一個超支嘅項目會影響佢對你下一個 deal 嘅投入。AI 令呢件事更複雜：Bain 預期 AI-native delivery 會令 renewal 壓價超過以往嘅 20–30% [!fact]。`, en: `Industry numbers for calibration [!conv]: bill rate is roughly 2.5–3.5× base salary; loaded cost about 1.3–1.5× salary; a 3× multiple at 75% utilisation gives roughly 35–45% delivery gross margin. Fixed price can earn 5–15 points more than T&M or go negative. The SPI 2026 benchmark: average billable utilisation of 66.4% in 2025, the lowest in the survey's history, and average EBITDA of 9.9% [!fact]. So a partner's room for error is small, and one overrun project affects how much it invests in your next deal. AI complicates this further: Bain expects AI-native delivery to widen renewal price compression beyond the usual 20–30% [!fact].` },
        },
        money: {
          partner: { zh: `Services 係 partner 賺錢嘅地方（30–45% gross margin [!conv]）；轉售雲嘅 margin 薄好多。`, en: `Services are where the partner earns (30–45% gross margin [!conv]); cloud resale is far thinner.` },
          google: { zh: `Google 唔賺 SOW 嘅錢。佢賺嘅係 SOW delivery 之後嘅 consumption，所以佢關心嘅係 SOW 會唔會準時 delivery。`, en: `Google earns nothing from the SOW itself. It earns the consumption that follows delivery, so what it cares about is whether the SOW delivers on time.` },
        },
        say: `I don't set the partner's price, but I read every SOW behind a deal I'm investing in for four things: countable scope, written customer assumptions, objective acceptance, and exactly which milestone the funded portion is tied to. A vague fixed-price SOW is an early warning that my consumption forecast is wrong.`,
        check: {
          q: { zh: '一份固 pricing SOW：範圍寫「實施 claims AI 方案」，冇列假設，acceptance 係「客戶滿意」。Partner 報價好有競爭力。你最擔心乜？', en: 'A fixed-price SOW: scope reads "implement the claims AI solution", no assumptions listed, acceptance is "customer satisfaction". The partner’s price is very competitive. What worries you most?' },
          options: [
            { zh: '價錢太平，partner 賺唔夠', en: 'The price is too low for the partner to profit' },
            { zh: '範圍同 acceptance 冇得客觀判斷：項目會喺爭拗同 change order 中延誤，go-live 日期同 consumption 預測都唔可信', en: 'Scope and acceptance cannot be judged objectively: the project will stall in disputes and change orders, so neither the go-live date nor the consumption forecast is credible' },
            { zh: '應該改做 T&M', en: 'It should be T&M instead' },
            { zh: '冇問題，固 pricing 嘅風險喺 partner 度', en: 'Nothing; on fixed price the risk is the partner’s' },
          ],
          answer: 1,
          explain: { zh: `Contract 上風險喺 partner，但後果喺你度：partner 止蝕嘅方法係抽人或者拖，go-live 就 latency。「客戶滿意」做 acceptance 即係冇 acceptance。改 T&M 唔解決範圍含糊，只係將超支轉畀客。`, en: `Contractually the risk is the partner's, but the consequence is yours: the partner stops the loss by pulling people or slowing down, and go-live slips. "Customer satisfaction" as acceptance is no acceptance. Switching to T&M does not fix vague scope; it only moves the overrun to the customer.` },
        },
      },
    },
    {
      t: 'matrix',
      m: {
        title: { zh: 'T&M 對固 pricing', en: 'T&M versus fixed price' },
        cols: [{ zh: '', en: '' }, 'T&M', { zh: '固 pricing', en: 'Fixed price' }, { zh: '按結果', en: 'Outcome-based' }],
        rows: [
          { head: { zh: '邊個承擔超支', en: 'Who carries overrun' }, cells: [{ zh: '客', en: 'The customer' }, { zh: 'Partner', en: 'The partner' }, { zh: 'Partner，仲要承擔結果', en: 'The partner, plus the outcome itself' }] },
          { head: { zh: '幾時啱', en: 'When it fits' }, cells: [{ zh: '範圍未清楚：discovery、POC', en: 'Scope still unclear: discovery, POCs' }, { zh: '範圍清楚、做過好多次：migration', en: 'Clear scope, done many times: migrations' }, { zh: '結果可量度、baseline 雙方同意、partner 控制到大部分因素', en: 'A measurable outcome, an agreed baseline, and most drivers within the partner’s control' }] },
          { head: { zh: 'Partner margin', en: 'Partner margin' }, cells: [{ zh: '穩定但有上限 [!conv]', en: 'Stable but capped [!conv]' }, { zh: '可以高 5–15 點，亦可以變負 [!conv]', en: 'Can be 5–15 points higher or negative [!conv]' }, { zh: '變化最大', en: 'Widest range' }] },
          { head: { zh: '對 consumption 嘅風險', en: 'Risk to consumption' }, cells: [{ zh: '客預算用完就停', en: 'Work stops when the customer’s budget runs out' }, { zh: '超支時 partner 抽人，go-live latency', en: 'On overrun the partner pulls staff and go-live slips' }, { zh: '定義結果嘅爭拗', en: 'Disputes over how the outcome is defined' }] },
        ],
        caption: { zh: `業界實況：TCS 行政總裁講過有啲客由 T&M 開始再轉固 pricing；Globant 將 AI Pod 以每月 subscription 加 token 計量出售 [!fact]。`, en: `Industry reality: the TCS chief executive has said some clients start on T&M and move to fixed price; Globant sells AI Pods as a monthly subscription with token-metered capacity [!fact].` },
      },
    },

    { t: 'h', id: 'technical-compliance', text: { zh: '技術 compliance', en: 'Technical compliance' } },
    { t: 'p', body: {
      zh: `「Technical compliance」喺 JD 入面冇定義。合理嘅解讀 [!assume]：確保 partner delivery 嘅設計符合四類要求。Pilot 可以用樣本 data、寬鬆 permission、一個人嘅 laptop 都做到；production 唔得。一個贏咗 pilot 但設計唔 compliance 嘅方案，會喺 go-live 前嘅評審死，而嗰陣錢同時間都用晒。`,
      en: `"Technical compliance" is not defined in the JD. A reasonable reading [!assume]: making sure the design a partner delivers meets four kinds of requirement. A pilot can run on sample data, loose permissions and one person's laptop; production cannot. A design that wins the pilot but is not compliant dies in the pre-go-live review, by which time the money and the time are spent.`,
    } },
    {
      t: 'cards', cols: 2,
      items: [
        { kind: 'gov', title: { zh: 'Architecture 評審', en: 'Architecture review' }, body: { zh: `設計有冇用啱產品、啱 region、可唔可以 scaling、成本 model 合唔合理。雲 vendor 都有自己嘅 well-architected 式檢查清單（可靠性、security、成本、營運、效能）[!conv]。Partner manager 唔做評審，但要確保 CE 喺 pilot 期間做咗。`, en: `Whether the design uses the right products and regions, scales, and has a sound cost model. Cloud vendors each have a well-architected-style checklist (reliability, security, cost, operations, performance) [!conv]. The partner manager does not perform the review but makes sure the CE does it during the pilot.` } },
        { kind: 'gov', title: { zh: 'Security 同監管', en: 'Security and regulatory' }, body: { zh: `Identity 同 permission、encryption、data residency、audit 紀錄、外判風險評估、退出計劃。區內金融 regulator 嘅共通點：唔禁公有雲，但要求風險評估、通知或批准、audit 權同退出計劃 [!conv]。例：新加坡 MAS 嘅 Notice 658 同外判指引 2024 年 12 月 11 日生效 [!fact]。`, en: `Identity and permissions, encryption, data residency, audit logs, outsourcing risk assessment, an exit plan. The common thread among regional financial regulators: public cloud is not banned, but risk assessment, notification or approval, audit rights and an exit plan are required [!conv]. Example: MAS Notice 658 and the outsourcing guidelines in Singapore took effect on 11 December 2024 [!fact].` } },
        { kind: 'ai', title: { zh: 'AI 專有嘅檢查', en: 'AI-specific checks' }, body: { zh: `Agent 讀到乜、做到乜、邊個批；prompt injection 同敏感資料防護；評測集同人手覆核點；每單成本。Gartner 預測超過四成 agentic AI 項目會喺 2027 年底前被取消，原因係成本升級、價值唔清楚或者風險管控不足（據二手報道，原文未能打開）。`, en: `What the agent can read and do and who approves; prompt-injection and sensitive-data protection; evaluation set and human-review points; cost per case. Gartner predicts more than 40% of agentic AI projects will be cancelled by the end of 2027 because of escalating cost, unclear value or inadequate risk controls (per secondary reports; the original could not be opened).` } },
        { kind: 'transform', title: { zh: 'Partner 能力要求', en: 'Partner capability requirements' }, body: { zh: `Partner 有冇相關 competency 同認證人手。GCPN 嘅 competency 分 Capacity（認證同 sales 資格）同 Capability（對已驗證成交機會嘅售前售後貢獻）[!fact]。部分資金可能要求特定 competency [!assume]。另外有 Delivery Readiness Index（據二手來源，2023 年公開，個人層面嘅 enablement 建議；而家點計分、有冇同資金掛鈎冇公開）。`, en: `Whether the partner holds the relevant competency and certified staff. GCPN competencies have two dimensions, Capacity (certifications and sales credentials) and Capability (pre- and post-sales contribution to validated closed-won opportunities) [!fact]. Some funding may require a specific competency [!assume]. There is also a Delivery Readiness Index (per a secondary source, public since 2023, individual-level enablement recommendations; how it is scored now and whether it gates funding is not public).` } },
      ],
    },
    { t: 'callout', kind: 'warn', title: { zh: '最貴嘅一句說話：「security 遲啲先講」', en: 'The most expensive sentence: "security comes later"' }, body: {
      zh: `Pilot 用寬鬆 permission 做，結果好靚。到 production，security 團隊要求每個 agent 只可以讀 user 本身有權睇嘅 data，設計要重做，效能同準確率都變。**解法：pilot 第一日就用 production 嘅 identity 同 permission model，就算 data 量細。** 慢兩個星期開始，好過 go-live 前重做兩個月。`,
      en: `The pilot runs on loose permissions and the results look excellent. At production, security requires each agent to read only what its user is entitled to see; the design is redone, and performance and accuracy both change. **The fix: use the production identity and permission model from day one of the pilot, even at small data volume.** Starting two weeks later beats rebuilding for two months before go-live.`,
    } },

    { t: 'h', id: 'deal-registration', text: { zh: 'Deal registration 同 SLA', en: 'Deal registration and its SLAs' } },
    {
      t: 'concept',
      c: {
        id: 'deal-registration-sla',
        title: { zh: 'Deal registration SLA', en: 'Deal registration SLA' },
        en: 'Deal registration SLA',
        oneLine: { zh: `Partner 將機會登記畀 vendor，換取保護同歸屬；vendor 承諾幾耐之內回覆，就係 SLA。`, en: `A partner registers an opportunity with the vendor in exchange for protection and attribution; the vendor's committed response time is the SLA.` },
        plain: {
          zh: `[[deal-registration|Deal registration]] 解決兩個問題 [!conv]：

- **保護**：partner 花時間開發一個機會，唔想 vendor 嘅 sales 將佢交畀另一個 partner，或者自己直接做。登記畀佢一個時間戳同（通常）一段保護期。
- **歸屬**：成交之後，呢個 deal 算唔算呢個 partner 嘅功勞，係 **sourced**（partner 搵返嚟）定 **influenced**（partner 有實質幫手）。歸屬影響 tier、獎勵同資金資格。

**SLA** 就係 vendor 回覆嘅時間承諾：收到登記後幾耐答覆（接受、拒絕、有衝突），有衝突幾耐解決。

Google 有機會登記機制，GCPN 嘅 tier 門檻用「partner co-sell ACV」同「co-sell-influenced opportunities」表達（傳媒報道）[!fact]。但審批規則、保護期、回應時間、sourced 同 influenced 點計，全部**冇公開** [!assume]。JD 提到「deal registration SLAs」，即係呢個職位要管呢樣，但具體數字要入職先知。`,
          en: `[[deal-registration|Deal registration]] solves two problems [!conv]:

- **Protection**: a partner that develops an opportunity does not want the vendor's seller handing it to another partner or taking it direct. Registration gives a timestamp and (usually) a protection window.
- **Attribution**: once closed, whether the deal counts as this partner's, as **sourced** (the partner found it) or **influenced** (the partner materially helped). Attribution affects tier, incentives and funding eligibility.

The **SLA** is the vendor's commitment on response time: how soon after a registration it answers (accepted, rejected, in conflict), and how soon a conflict is resolved.

Google has an opportunity-registration mechanism, and GCPN tier thresholds are expressed in "partner co-sell ACV" and "co-sell-influenced opportunities" (press-reported) [!fact]. But approval rules, protection windows, response times and the sourced-versus-influenced rules are all **not public** [!assume]. The JD's mention of "deal registration SLAs" means the role governs this, but the actual numbers are learned on the inside.`,
        },
        analogy: { zh: `似地產代理嘅「睇樓紙」：代理帶客睇樓之前請客簽一張紙，證明係佢帶嘅。冇呢張紙，代理唔會落力。分別在於睇樓紙係代理同客之間；deal registration 係 partner 同 vendor 之間，客通常唔知。`, en: `Like the viewing form an estate agent asks a buyer to sign before showing a flat, proving who introduced them. Without it the agent will not put in the effort. The difference: the viewing form is between agent and buyer; deal registration is between partner and vendor, and the customer usually does not know.` },
        bridge: { zh: `你做 partner 嗰陣一定試過：登記咗一個機會，等咗三個星期冇回音，期間 vendor 嘅 AE 自己去咗見個客。之後你仲會唔會第一時間將機會話畀佢知？呢個就係 SLA 點解關乎信任。`, en: `As a partner you will have had this: you registered an opportunity, heard nothing for three weeks, and meanwhile the vendor's AE went to see the customer alone. Would you tell them about the next opportunity first? That is why the SLA is about trust.` },
        flow: {
          title: { zh: '登記流程（通用 model）', en: 'Registration flow (generic model)' },
          cols: [
            { label: 'Partner', nodes: [{ id: 'sub', label: { zh: '提交登記', en: 'Submit' }, sub: { zh: '客、workload、金額', en: 'customer, workload, value' }, kind: 'source' }] },
            { label: { zh: 'Vendor （SLA）', en: 'Vendor (SLA)' }, nodes: [{ id: 'rev', label: { zh: '審核', en: 'Review' }, sub: { zh: '例：2 個工作天', en: 'e.g. 2 business days' }, kind: 'gov', note: { zh: '示意數字 [!illus]。檢查：機會係咪真、有冇重複登記、同現有 pipeline 有冇衝突。', en: 'Illustrative number [!illus]. Checks: is the opportunity real, is it a duplicate, does it conflict with existing pipeline.' } }] },
            { label: { zh: '結果', en: 'Outcome' }, nodes: [
              { id: 'ok', label: { zh: '接受', en: 'Accepted' }, sub: { zh: '保護期開始', en: 'protection starts' }, kind: 'app' },
              { id: 'conf', label: { zh: '衝突', en: 'Conflict' }, sub: { zh: '例：5 個工作天解決', en: 'e.g. resolved in 5 days' }, kind: 'ingest', note: { zh: '兩個 partner 登記同一個機會，或者 vendor sales 已經有呢個機會。需要一條寫明嘅規則同一個有權決定嘅人。', en: 'Two partners register the same opportunity, or the vendor’s seller already holds it. Needs a written rule and a person with authority to decide.' } },
              { id: 'rej', label: { zh: '拒絕', en: 'Rejected' }, sub: { zh: '要講原因', en: 'with a reason' }, kind: 'neutral' },
            ] },
            { label: { zh: '成交', en: 'Close' }, nodes: [{ id: 'attr', label: { zh: '歸屬', en: 'Attribution' }, sub: 'sourced / influenced', kind: 'analytics', note: { zh: '成交時確定歸屬，計入 partner 嘅 tier 同獎勵。', en: 'Attribution is fixed at close and counts toward the partner’s tier and incentives.' } }] },
          ],
          edges: [{ from: 'sub', to: 'rev', animated: true }, { from: 'rev', to: 'ok' }, { from: 'rev', to: 'conf' }, { from: 'rev', to: 'rej' }, { from: 'ok', to: 'attr' }, { from: 'conf', to: 'attr', dashed: true }],
          caption: { zh: `通用 model [!conv]，日數係示意 [!illus]。Google 嘅實際流程同時限冇公開。`, en: `A generic model [!conv]; the day counts are illustrative [!illus]. Google's actual process and time limits are not public.` },
        },
        example: { zh: `虛構例子 [!illus]：一個 partner 一季登記 40 個機會。如果平均回覆時間係 2 日，佢會繼續登記。如果係 15 日、而且有三次被拒絕但冇講原因，下一季佢登記嘅數量會跌，而你嘅 pipeline 可見度亦跟住跌。你睇到嘅係「partner 貢獻少咗」，真正原因係你嘅回應時間。`, en: `Fictional example [!illus]: a partner registers 40 opportunities a quarter. With an average response of 2 days it keeps registering. At 15 days, with three rejections given no reason, next quarter's registrations fall, and so does your pipeline visibility. What you see is "the partner is contributing less"; the real cause is your response time.` },
        why: { zh: `Partner 有得揀：同一個機會可以帶去三朵雲。邊個 vendor 回覆得快、規則清楚、歸屬公道，partner 就先搵邊個。Deal registration SLA 係少數由 partner manager 直接控制、又直接影響 pipeline 嘅嘢。`, en: `Partners have a choice: the same opportunity can go to any of three clouds. The vendor that answers fast, has clear rules and attributes fairly gets the first call. The deal-registration SLA is one of the few things a partner manager controls directly that also directly affects pipeline.` },
        relates: [
          { label: { zh: 'Sourced vs influenced', en: 'Sourced vs influenced' }, note: { zh: '歸屬嘅兩個級別，獎勵唔同。', en: 'The two levels of attribution, with different rewards.' } },
          { label: { zh: 'Partner conflict', en: 'Partner conflict' }, note: { zh: '兩個 partner 爭同一個機會：要有規則同決定人。', en: 'Two partners claim one opportunity: a rule and a decision-maker are needed.' } },
          { label: { zh: 'Stage 0–1', en: 'Stage 0–1' }, note: { zh: '登記發生喺 Stage 1，係 partner 早帶你入場嘅誘因。', en: 'Registration happens at Stage 1 and is the partner’s incentive to bring you in early.' }, href: '/gcp/deals/lifecycle/' },
        ],
        misconceptions: [
          { wrong: { zh: 'Deal registration 係行政手續。', en: 'Deal registration is administrative paperwork.' }, right: { zh: `佢係 partner 同 vendor 之間嘅信任 contract。處理得慢或者唔公道，partner 就唔再早啲話你知，Stage 0–1 就冇咗。`, en: `It is the trust contract between partner and vendor. Handle it slowly or unfairly and partners stop telling you early, and Stage 0–1 disappears.` } },
          { wrong: { zh: '登記越多越好。', en: 'More registrations are always better.' }, right: { zh: `Partner 可以為咗 tier 數字而登記唔成熟嘅機會。要睇嘅係登記去到合資格嘅 conversion rate，唔係登記數量。`, en: `Partners may register immature opportunities to hit tier numbers. Watch the registered-to-qualified conversion rate, not the count.` } },
        ],
        levels: {
          l100: { zh: `Partner 話你知有機會，你快啲、公道啲回覆，佢下次先會再話你知。`, en: `A partner tells you about an opportunity; answer quickly and fairly or it will not tell you next time.` },
          l200: { zh: `要量度三樣：回應時間（中位數同最慢嘅 10%）、衝突解決時間、拒絕時有冇講原因。要有一條寫明嘅衝突規則（例如：先登記者優先，除非另一方有 economic buyer 嘅書面邀請）。`, en: `Measure three things: response time (median and the slowest 10%), conflict-resolution time, and whether rejections carry a reason. Have a written conflict rule (for example: first to register wins unless the other party holds a written invitation from the economic buyer).` },
          l300: { zh: `難位：（1）sourced 嘅定義：partner 喺你嘅 AE 之前定之後接觸個客，證據係乜；（2）保護期到期但 deal 未完：續唔續；（3）同一個 GSI 嘅兩個國家團隊各自登記；（4）AE 唔想同 partner 分功勞而唔接受登記：呢個係激勵設計問題，partner manager 要有升級渠道。全部都係通用難題，Google 點處理冇公開 [!assume]。`, en: `The hard parts: (1) defining sourced: did the partner reach the customer before or after your AE, and what is the evidence; (2) the protection window expires before the deal closes: renew or not; (3) two country teams of the same GSI each register; (4) an AE who does not want to share credit declines the registration, an incentive-design problem for which the partner manager needs an escalation path. All are generic difficulties; how Google handles them is not public [!assume].` },
        },
        say: `Deal registration is really a trust mechanism. If a partner registers an opportunity and waits three weeks for an answer, they learn to take the next one to another cloud first. So I'd measure response time and conflict-resolution time as seriously as pipeline, and I'd want to learn your actual rules before proposing any numbers.`,
      },
    },

    { t: 'h', id: 'production-acceptance', text: { zh: 'Production acceptance 標準', en: 'Production acceptance criteria' } },
    {
      t: 'matrix',
      m: {
        title: { zh: 'POC 標準證明「做得到」；production acceptance 證明「行得穩」', en: 'POC criteria prove it can be done; production acceptance proves it runs reliably' },
        cols: [{ zh: '範疇', en: 'Area' }, { zh: 'Acceptance 要問', en: 'Acceptance question' }, { zh: '例子', en: 'Example' }],
        rows: [
          { head: { zh: '功能', en: 'Functional' }, cells: [{ zh: '喺全量真實 data 上面，結果仲達唔達標？', en: 'On full real data, do results still meet the bar?' }, { zh: '準確率喺 production data 分佈上面 ≥ 目標', en: 'Accuracy on the production data distribution ≥ target' }] },
          { head: { zh: '效能同成本', en: 'Performance and cost' }, cells: [{ zh: '喺尖峰負載下嘅 latency 同每單成本係幾多？', en: 'What are latency and cost per case at peak load?' }, { zh: '月尾尖峰時回應時間同月度成本喺預算內', en: 'Month-end peak response time and monthly cost inside budget' }] },
          { head: { zh: 'Security 同 compliance', en: 'Security and compliance' }, cells: [{ zh: 'Security 評審、監管通知／批准、audit 紀錄齊未？', en: 'Are the security review, regulatory notification or approval and audit logging complete?' }, { zh: '風險部門書面簽署', en: 'Written sign-off from the risk function' }] },
          { head: { zh: '營運', en: 'Operations' }, cells: [{ zh: '出事邊個知、邊個修、幾耐修好？', en: 'When it breaks, who knows, who fixes it, how fast?' }, { zh: '監控、警報、run book、支援值班表、回滾方法', en: 'Monitoring, alerting, a run book, a support rota, a rollback method' }] },
          { head: { zh: '採用', en: 'Adoption' }, cells: [{ zh: 'User 受過 training 未？舊流程幾時停？', en: 'Are users trained? When is the old process switched off?' }, { zh: '80% 目標 user 完成培訓；舊流程停用日期已定', en: '80% of target users trained; a date set to retire the old process' }] },
          { head: { zh: '商務', en: 'Commercial' }, cells: [{ zh: 'Acceptance 觸發乜？', en: 'What does acceptance trigger?' }, { zh: 'Partner 開單；資金 tranche 發放；consumption 計劃開始計時', en: 'Partner invoicing; a funding tranche; the consumption plan clock starts' }] },
        ],
        caption: { zh: `例子係示意 [!illus]。「採用」一行最易被忽略，亦最影響 consumption。`, en: `Examples are illustrative [!illus]. The adoption row is the easiest to overlook and the one that most affects consumption.` },
      },
    },

    { t: 'h', id: 'consumption-milestones', text: { zh: 'Consumption milestone、採用同 time to value', en: 'Consumption milestones, adoption and time to value' } },
    {
      t: 'concept',
      c: {
        id: 'consumption-milestones',
        title: { zh: 'Consumption milestone', en: 'Consumption milestones' },
        en: 'Consumption milestones',
        oneLine: { zh: `Go-live 之後，喺固定日子對比實際 consumption 同計劃，並將最後幾期資金同呢啲檢查點掛鈎。`, en: `After go-live, compare actual consumption with plan on fixed dates, and tie the last funding tranches to those checkpoints.` },
        plain: {
          zh: `雲係按 usage 收費。contract 簽咗唔等於有收入：workload 上咗線、有人用，先有 consumption。所以售後要有一條計劃曲線同幾個檢查點 [!conv]：

- **Go-live**：production acceptance 簽署，第一個月有真實 usage。
- **30／60／90 日**：月度 consumption 對比計劃。爬升期通常係幾個月，因為 user 同 data 係逐步加入。
- **穩定期**：達到計劃嘅月度水平。

**將資金分期同 milestone 掛鈎** [!assume]：唔好喺 SOW 簽署時一次過放晒資金；留一部分到 go-live，再留一部分到 consumption 達到計劃嘅某個比例。咁樣 partner 嘅激勵由「做完 delivery」變成「令客真係用」。Google 公開講過佢嘅 Agentic Earnings Hub 會由 consumption milestone 產生 claim 申請 [!fact]，即係呢個方向係公開嘅；具體規則唔係。`,
          en: `Cloud is billed on usage. A signed contract is not revenue: there is consumption only once the workload is live and being used. So post-sale there is a planned curve and a few checkpoints [!conv]:

- **Go-live**: production acceptance signed, first month of real usage.
- **30 / 60 / 90 days**: monthly consumption against plan. The ramp usually takes months because users and data are added gradually.
- **Steady state**: the planned monthly level is reached.

**Tie funding tranches to milestones** [!assume]: do not release all funding at SOW signature; hold part until go-live and part until consumption reaches a set share of plan. The partner's incentive then moves from "finish the delivery" to "get the customer actually using it". Google has said publicly that its Agentic Earnings Hub generates claim requests from consumption milestones [!fact], so the direction is public; the specific rules are not.`,
        },
        analogy: { zh: `似 SaaS 嘅 activation 同 retention 曲線：簽約係 sign-up，go-live 係 activation，30/60/90 日係 retention cohort。分別在於 SaaS 座位係預付；雲 consumption 係用幾多畀幾多，所以採用差會即刻反映喺收入度。`, en: `Like activation and retention curves in SaaS: signature is sign-up, go-live is activation, 30/60/90 days are the retention cohorts. The difference is that SaaS seats are prepaid; cloud consumption is pay-as-used, so weak adoption shows up in revenue immediately.` },
        bridge: { zh: `API 生意你見過：客攞咗 key，頭一個月試下，之後 usage 係零。Consumption milestone 就係將「攞咗 key」同「持續有 traffic」分開量，並將獎勵放喺後者。`, en: `You have seen it in an API business: the customer gets a key, experiments for a month, and usage then goes to zero. Consumption milestones measure "has a key" and "sustained traffic" separately and put the reward on the latter.` },
        widget: 'roi/milestones',
        example: { zh: `喺上面個追蹤器度 [!illus]：開「採用率停喺 40%」，T3 同 T4 都唔發放，一半資金留低。再開「第二個 workload」：總 consumption 升咗，但第一個 workload 嘅 milestone 仲係未達。呢個係一個真實嘅 governance 問題：第二個 workload 應唔應該救到第一個嘅 tranche？合理答案係唔應該，但應該為第二個 workload 另立計劃。`, en: `In the tracker above [!illus]: switch on "adoption stalls at 40%" and neither T3 nor T4 is released; half the funding is held back. Add the second workload: total consumption rises, yet the first workload's milestones are still missed. That is a real governance question: should a second workload rescue the first one's tranches? The sensible answer is no, but the second workload should get a plan of its own.` },
        why: { zh: `冇 milestone，你要等到季尾先知 consumption 冇嚟，嗰陣已經遲咗三個月。有 milestone，第 30 日就知，仲嚟得切介入。`, en: `Without milestones you learn at quarter-end that consumption never came, three months too late. With them you know at day 30, in time to intervene.` },
        relates: [
          { label: { zh: 'Customer adoption', en: 'Customer adoption' }, note: { zh: 'Consumption 落後計劃，最常見原因係採用，唔係技術。', en: 'When consumption lags plan, the usual cause is adoption, not technology.' } },
          { label: { zh: 'Time to value', en: 'Time to value' }, note: { zh: '由簽約到客見到第一個業務結果嘅時間。', en: 'Time from signature to the customer’s first business result.' } },
          { label: { zh: 'Funnel dashboard', en: 'Funnel dashboard' }, note: { zh: 'Milestone data 係 funnel 最後兩級嘅來源。', en: 'Milestone data feeds the last two stages of the funnel.' }, href: '/gcp/roi/funnel/' },
        ],
        misconceptions: [
          { wrong: { zh: '簽咗 commit 就 security。', en: 'A signed commit means the revenue is safe.' }, right: { zh: `Commit 係承諾。客用唔晒會喺 renewal 時減 commit，或者要求將餘額轉去其他用途。真正嘅健康 metric 係 consumption 對比計劃。`, en: `A commit is a promise. A customer who under-consumes cuts the commit at renewal or asks to redirect the balance. The real health measure is consumption against plan.` } },
          { wrong: { zh: 'Consumption 越高越好。', en: 'More consumption is always better.' }, right: { zh: `因為設計差（例如冇 partition 嘅 query）而高嘅 consumption，客遲早發現，跟住就係信任問題同優化項目。健康嘅 consumption 係同業務價值一齊升。`, en: `Consumption that is high because of poor design (for example unpartitioned queries) is eventually noticed by the customer, followed by a trust problem and an optimisation project. Healthy consumption rises together with business value.` } },
        ],
        levels: {
          l100: { zh: `Go-live 之後每 30 日睇一次：usage 有冇跟計劃行。冇就即刻問點解。`, en: `Every 30 days after go-live, check whether usage is following plan. If not, ask why at once.` },
          l200: { zh: `計劃曲線要喺簽 SOW 之前同 partner 同 CE 一齊定，寫入聯合計劃。Milestone 用絕對數字加限期（例如「第 9 個月或之前月度 consumption ≥ 計劃嘅 50%」），唔好用「大致達標」。Tranche 大細要夠令 partner 在乎。`, en: `Set the planned curve with the partner and the CE before the SOW is signed, and write it into the joint plan. Milestones use absolute numbers with deadlines (for example "monthly consumption ≥ 50% of plan by month 9"), never "broadly on track". The tranche must be large enough for the partner to care.` },
          l300: { zh: `難位：（1）partner 控制唔到客嘅採用決定，將資金同 consumption 掛鈎可能唔公道，所以通常只將最後一兩期掛鈎；（2）歸因：同一個 account 有幾個 workload 同幾個 partner，要用 project 或者 label 分開量度（AWS 嘅 MAP 就要求資源加 map-migrated tag，二手來源）；（3）milestone 會被 game：partner 可能叫客行一啲冇意義嘅大 query。所以要同時睇業務 metric；（4）go-live 延誤係咪 partner 嘅責任，要睇 SOW 入面嘅客方假設有冇兌現。`, en: `The hard parts: (1) the partner does not control the customer's adoption decisions, so tying funding to consumption can be unfair, which is why usually only the last one or two tranches are tied; (2) attribution: one account may have several workloads and partners, so measure by project or label (AWS's MAP requires resources to carry a map-migrated tag, per secondary sources); (3) milestones can be gamed: a partner might have the customer run large meaningless queries, so watch a business metric as well; (4) whether a slipped go-live is the partner's fault depends on whether the customer assumptions in the SOW were honoured.` },
        },
        say: `A signed commit is a promise; consumption is the revenue. So I plan the ramp with the partner before the SOW is signed, review actuals against it at 30, 60 and 90 days, and hold the last part of the funding until usage reaches an agreed share of plan.`,
        check: {
          q: { zh: 'Go-live 後 60 日，consumption 係計劃嘅 35%。Partner 話 delivery 已經完成，要求發放餘下資金。你第一步做乜？', en: 'Sixty days after go-live, consumption is at 35% of plan. The partner says delivery is complete and asks for the remaining funding. What do you do first?' },
          options: [
            { zh: '發放，因為 delivery 完成咗', en: 'Release it, because delivery is complete' },
            { zh: '拒絕，因為 milestone 未達', en: 'Refuse, because the milestone was missed' },
            { zh: '搵出 35% 嘅原因：係採用（user 冇用）、範圍（只上咗一部分）、定係計劃本身估高咗；再決定點處理 tranche 同介入', en: 'Find the cause of the 35%: adoption (users are not using it), scope (only part went live) or a plan that was too high; then decide on the tranche and the intervention' },
            { zh: '叫客行多啲 query', en: 'Ask the customer to run more queries' },
          ],
          answer: 2,
          explain: { zh: `規則話 tranche 未到期發放，但 governance 唔止係執行規則。如果原因係客嘅培訓未做，你同 partner 可以一齊補；如果係計劃估高咗，要改計劃同預測；如果係 partner 只 delivery 咗一半，先係 partner 嘅問題。先診斷，再決定。`, en: `The rule says the tranche is not yet due, but governance is more than applying a rule. If the cause is customer training not done, you and the partner can fix it together; if the plan was too high, correct the plan and the forecast; only if the partner delivered half is it the partner's problem. Diagnose, then decide.` },
        },
      },
    },
    {
      t: 'cards', cols: 2,
      items: [
        { kind: 'app', title: { zh: 'Customer adoption（客戶採用）', en: 'Customer adoption' }, body: { zh: `Consumption 嘅 upstream 係人：有幾多目標 user 真係日日用、舊流程停咗未。MIT NANDA 嘅研究指出 pilot 失敗嘅主因係「learning gap」同整合差，唔係 model quality [!fact]。Accenture 新成立嘅 Gemini Enterprise 業務組四個重點入面，兩個同呢樣有關：bridging pilot to scale 同 user adoption [!fact]。**做法**：將採用寫入 SOW（培訓、變更管理、舊流程停用日期），唔好當係客自己嘅事。`, en: `Upstream of consumption are people: how many target users really use it daily, and whether the old process has been switched off. The MIT NANDA study attributes pilot failure mainly to a "learning gap" and poor integration, not model quality [!fact]. Of the four focus areas of Accenture's new Gemini Enterprise business group, two concern this: bridging pilot to scale and user adoption [!fact]. **Practice**: write adoption into the SOW (training, change management, a date to retire the old process) rather than leaving it to the customer.` } },
        { kind: 'analytics', title: { zh: 'Time to value', en: 'Time to value' }, body: { zh: `由簽約到客見到第一個可量度嘅業務結果嘅時間。佢重要有三個原因：sponsor 嘅耐性有限；越耐越多機會畀 competitor 反攻；資金 payback period 由呢度開始計。**縮短嘅方法**：partner 行業 IP、現成 MSA、範圍收窄到一個流程、pilot 用 production architecture。公開例子：BIDV 嘅analytics platform 7 個月 delivery，原定 12 個月，由 Cloud Ace 設計同帶頭實施 [!fact]。`, en: `The time from signature to the customer's first measurable business result. It matters for three reasons: the sponsor's patience is finite; the longer it takes, the more openings for a competitor's counter-attack; and investment payback starts counting from here. **How to shorten it**: partner industry IP, an MSA already in place, scope narrowed to one process, the pilot built on the production architecture. A public example: BIDV's analytics platform was delivered in 7 months against a 12-month plan, designed and led by Cloud Ace [!fact].` } },
      ],
    },

    { t: 'h', id: 'conversion-rate', text: { zh: 'POC-to-production conversion rate', en: 'POC-to-production conversion rate' } },
    {
      t: 'concept',
      c: {
        id: 'poc-to-production-conversion',
        title: { zh: 'POC-to-production conversion rate', en: 'POC-to-production conversion rate' },
        en: 'POC-to-production conversion rate',
        oneLine: { zh: `每 funding 十個 pilot，有幾多個真係上到 production 並持續有 usage。呢個數決定成盤投資嘅回報。`, en: `Of every ten funded pilots, how many reach production and keep consuming. That number determines the return on the whole investment.` },
        plain: {
          zh: `定義：conversion rate = 上咗 production 嘅 pilot 數 ÷ 獲 funding 嘅 pilot 數，喺同一個 cohort 入面計。聽落簡單，但三樣嘢要定清楚：乜嘢叫「production」（有真實 user 同 acceptance，唔係「環境起咗」）、觀察期幾長（pilot 完成後 6 個月定 12 個月）、同埋計唔計之後流失嘅。

行業證據方向一致，但數字有爭議（見下表）。誠實嘅講法：**確實嘅失敗百分比有爭議；方向係一致嘅：大部分 pilot 去唔到可量度嘅損益影響。**`,
          en: `Definition: conversion rate = pilots that reached production ÷ pilots funded, within the same cohort. It sounds simple, but three things must be fixed: what counts as "production" (real users and acceptance, not "the environment is up"), how long the observation window is (6 or 12 months after the pilot ends), and whether later churn counts.

The industry evidence points one way, though the numbers are contested (table below). The honest framing: **the exact failure percentage is disputed; the direction is consistent: most pilots do not reach measurable P&L impact.**`,
        },
        analogy: { zh: `似藥廠嘅臨床試驗管線：一期、二期、三期，每期都淘汰一批。冇人期望十成通過，但每一期嘅通過率決定成間公司嘅研發回報。分別在於藥廠嘅淘汰係科學決定；pilot 嘅淘汰好多時係冇人決定，就咁拖到冇咗。`, en: `Like a pharmaceutical trial pipeline: phase one, two, three, each eliminating some candidates. Nobody expects everything to pass, but the pass rate at each phase determines the company's R&D return. The difference: in pharma elimination is a scientific decision; a pilot is often eliminated by nobody deciding, simply drifting until it is gone.` },
        bridge: { zh: `66degrees 嘅 CEO 公開講過：「So many customers get stuck in a POC trap.」[!fact] 你做 AI 項目應該見過同樣嘅嘢：demo 好靚，三個月後冇人用。`, en: `The CEO of 66degrees has said publicly: "So many customers get stuck in a POC trap." [!fact] You will have seen the same on AI projects: an impressive demo that nobody is using three months later.` },
        flow: {
          title: { zh: 'Pilot 卡住嘅七個根本原因（各來源綜合）', en: 'Seven root causes of stalled pilots (synthesised across sources)' },
          cols: [
            { label: { zh: '開始之前', en: 'Before the start' }, nodes: [
              { id: 'c2', label: { zh: '價值唔清楚', en: 'Unclear value' }, sub: { zh: '冇 baseline', en: 'no baseline' }, kind: 'source', note: { zh: 'Gartner 2024 同 2025 都列出。對策：POC charter 嘅 baseline 同業務 metric。', en: 'Listed by Gartner in 2024 and 2025. Countermeasure: the baseline and business metric in the POC charter.' } },
              { id: 'c6', label: { zh: '冇人負責', en: 'No owner' }, sub: { zh: '同變更管理', en: 'and change mgmt' }, kind: 'source', note: { zh: 'GSI 嘅「adoption」服務針對嘅缺口。對策：具名客方負責人同預算持有人。', en: 'The gap that GSI "adoption" offers target. Countermeasure: a named customer owner and budget holder.' } },
            ] },
            { label: { zh: 'Pilot 期間', en: 'During the pilot' }, nodes: [
              { id: 'c1', label: { zh: 'Data 未準備好', en: 'Data not ready' }, kind: 'store', note: { zh: 'Gartner 2024。對策：開始前確認 data permission 同 quality。', en: 'Gartner 2024. Countermeasure: confirm data access and quality before the start.' } },
              { id: 'c7', label: { zh: '冇評測', en: 'No evaluation' }, kind: 'ai', note: { zh: 'OpenAI 嘅 FDE 方法將「對住 eval 驗證」放喺 delivery 之前。對策：評測集係 success criteria 嘅一部分。', en: 'OpenAI’s FDE method puts validation against evals before delivery. Countermeasure: the evaluation set is part of the success criteria.' } },
            ] },
            { label: { zh: '去 production', en: 'Going to production' }, nodes: [
              { id: 'c4', label: { zh: '風險管控', en: 'Risk controls' }, kind: 'gov', note: { zh: 'Gartner。對策：security 評審喺 pilot 期間做，睇 production 設計。', en: 'Gartner. Countermeasure: security review during the pilot, on the production design.' } },
              { id: 'c5', label: { zh: '整合唔到流程', en: 'Workflow fit' }, kind: 'transform', note: { zh: 'MIT NANDA：工具唔適應流程（learning gap）。對策：partner 行業 IP 同駐場工程師。', en: 'MIT NANDA: tools do not adapt to workflows (the learning gap). Countermeasure: partner industry IP and embedded engineers.' } },
            ] },
            { label: { zh: '放大之後', en: 'At scale' }, nodes: [
              { id: 'c3', label: { zh: '成本升級', en: 'Cost escalation' }, kind: 'analytics', note: { zh: 'Gartner。對策：每單成本寫入 success criteria。', en: 'Gartner. Countermeasure: cost per case in the success criteria.' } },
            ] },
          ],
          edges: [{ from: 'c2', to: 'c1' }, { from: 'c6', to: 'c7' }, { from: 'c1', to: 'c4' }, { from: 'c7', to: 'c5' }, { from: 'c4', to: 'c3' }, { from: 'c5', to: 'c3' }],
          caption: { zh: `七個原因入面，只有「冇評測」同部分「data」係技術問題。其餘都係 governance 同擁有權，即係 partner manager 影響得到嘅範圍。`, en: `Of the seven causes only "no evaluation" and part of "data" are technical. The rest are governance and ownership, which is the range a partner manager can influence.` },
        },
        example: { zh: `示意算數 [!illus]：funding 20 個 pilot，每個 US$150,000，共 US$3.0M。如果 12 個上 production，每個 production workload 嘅 pilot 成本係 3.0M ÷ 12 = US$250,000。如果只得 3 個，就係 3.0M ÷ 3 = US$1,000,000。同一筆錢，每個成功 workload 嘅成本差四倍。[funnel dashboard](/gcp/roi/funnel/)可以自己試。`, en: `Illustrative arithmetic [!illus]: fund 20 pilots at US$150,000 each, US$3.0M in total. If 12 reach production the pilot cost per production workload is 3.0M ÷ 12 = US$250,000. If only 3 do, it is 3.0M ÷ 3 = US$1,000,000. The same money, a fourfold difference in cost per successful workload. Try it in the [funnel dashboard](/gcp/roi/funnel/).` },
        why: { zh: `Funnel 頂部（機會數量）改變嘅係規模；conversion rate 改變嘅係回報。Partner manager 資源有限，提升 conversion rate 係最高槓桿嘅工作。`, en: `The top of the funnel (number of opportunities) changes scale; conversion rate changes return. With limited resources, raising conversion is the partner manager's highest-leverage work.` },
        relates: [
          { label: { zh: 'POC success criteria', en: 'POC success criteria' }, note: { zh: '最直接嘅槓桿。', en: 'The most direct lever.' } },
          { label: { zh: 'Pilot purgatory', en: 'Pilot purgatory' }, note: { zh: 'Conversion rate 低嘅症狀：pilot 冇成功亦冇失敗。', en: 'The symptom of low conversion: pilots neither succeed nor fail.' } },
          { label: { zh: 'FDE', en: 'FDE' }, note: { zh: 'Vendor 同 GSI 嘅回應：派工程師駐場，直接做到 production。', en: 'The response of vendors and GSIs: embed engineers and build straight to production.' }, href: '/gcp/partners/alignment/' },
        ],
        misconceptions: [
          { wrong: { zh: '「95% 嘅 AI 項目失敗」係事實。', en: '"95% of AI projects fail" is a fact.' }, right: { zh: `呢個數字來自 MIT NANDA 2025 年報告，但計算方法冇解釋，樣本大小各報道唔一致，「成功」定義得好窄（短期內有可量度損益影響），而且作者有推廣 agentic architecture 嘅立場。可以引用，但要連埋呢啲保留一齊講。`, en: `The figure comes from the MIT NANDA 2025 report, but its derivation is not explained, press accounts give inconsistent sample sizes, "success" is defined narrowly (measurable P&L impact within a short window), and the authors have an interest in promoting agentic architectures. Quote it, but with those caveats attached.` } },
          { wrong: { zh: 'Conversion rate 低係因為技術未成熟。', en: 'Low conversion is because the technology is immature.' }, right: { zh: `各來源列出嘅原因大部分係 data、價值、成本、風險、整合同擁有權。MIT 報告亦指出向 vendor 買或者同 partner 合作嘅成功率（約 67%）遠高過自己內部砌 [!fact]。`, en: `The causes listed across sources are mostly data, value, cost, risk, integration and ownership. The MIT report also finds that buying from vendors or partnering succeeds far more often (about 67%) than internal builds [!fact].` } },
          { wrong: { zh: 'Conversion rate 應該越高越好，目標 100%。', en: 'Conversion should be as high as possible; aim for 100%.' }, right: { zh: `100% 即係你只 funding 肯定成功嘅嘢，冇攞任何風險，亦即係錯過咗機會。健康嘅組合會有一部分 pilot 按退出條件停咗。要壓低嘅係「冇決定」嘅比例。`, en: `100% means you fund only certainties and take no risk, which also means missed opportunity. A healthy portfolio has some pilots stopped on their exit criteria. What to drive down is the share with no decision.` } },
        ],
        levels: {
          l100: { zh: `大部分 AI pilot 去唔到 production。原因多數唔係技術，係冇人擁有、冇標準、冇預算。`, en: `Most AI pilots do not reach production. The cause is usually not technology but no owner, no criteria and no budget.` },
          l200: { zh: `按 cohort 量度，分開三個結果：上咗 production、按標準停咗、冇決定。有紀律嘅 partner manager 做四樣唔同嘅嘢：（1）冇 charter 唔 funding；（2）pilot 用 production architecture；（3）中期檢查真係會停；（4）SOW 包埋採用。`, en: `Measure by cohort and separate three outcomes: reached production, stopped on criteria, no decision. A rigorous partner manager does four things differently: (1) no charter, no funding; (2) the pilot is built on the production architecture; (3) the mid-point check really does stop things; (4) the SOW includes adoption.` },
          l300: { zh: `量度陷阱：（1）倖存者偏差，partner 只報成功嘅；（2）「production」嘅定義被放寬嚟靚數；（3）cohort 太細，一兩個 deal 就改變個比率，所以要連埋絕對數字一齊報；（4） conversion rate 高但 workload 細，consumption 一樣唔夠，所以要同「每個 production workload 嘅年度 consumption」一齊睇。McKinsey 2025 年調查：88% 受訪機構至少一個職能用 AI，23% 喺某處 scaling 緊 agentic 系統，39% 報告有企業層面 EBIT 影響（據二手來源）：用得多，見到錢嘅少。`, en: `Measurement traps: (1) survivorship bias, with partners reporting only successes; (2) the definition of "production" relaxed to flatter the number; (3) small cohorts where one or two deals move the rate, so report absolute counts alongside; (4) high conversion on small workloads still yields too little consumption, so read it together with annual consumption per production workload. McKinsey's 2025 survey: 88% of respondents use AI in at least one function, 23% are scaling an agentic system somewhere, 39% report enterprise-level EBIT impact (per a secondary source): widely used, rarely monetised.` },
        },
        say: `The exact failure rate for AI pilots is contested, and I'd be careful quoting the 95% figure without its caveats. But MIT, Gartner and McKinsey all point the same way, and the causes they list are mostly ownership, unclear value, risk controls and workflow fit rather than model quality. Those are things a partner manager can govern: no charter, no funding; build the pilot on the production architecture; and make the mid-point check a real stop decision.`,
      },
    },
    {
      t: 'matrix',
      m: {
        title: { zh: '行業證據同保留', en: 'The industry evidence and its caveats' },
        cols: [{ zh: '來源', en: 'Source' }, { zh: '講咗乜', en: 'Claim' }, { zh: '保留', en: 'Caveat' }],
        rows: [
          { head: 'MIT NANDA, 2025', cells: [
            { zh: '企業 AI 方案「95% 失敗率」；約 5% 嘅 pilot 達到快速收入增長。向 vendor 買或合作約 67% 成功，內部砌約三分一 [!fact]', en: '"The 95% failure rate for enterprise AI solutions"; about 5% of pilots achieve rapid revenue acceleration. Buying or partnering succeeds about 67% of the time, internal builds about a third as often [!fact]' },
            { zh: '計算方法冇解釋；樣本大小報道不一；成功定義窄；作者有立場', en: 'Derivation unexplained; sample sizes reported inconsistently; narrow definition of success; authors have a framing interest' },
          ] },
          { head: 'Gartner, 2025', cells: [
            { zh: '超過 40% agentic AI 項目會喺 2027 年底前取消：成本升級、價值唔清楚、風險管控不足', en: 'More than 40% of agentic AI projects will be cancelled by end-2027: escalating cost, unclear value, inadequate risk controls' },
            { zh: '係預測唔係量度；研究時讀唔到原文，經二手報道', en: 'A prediction, not a measurement; the original could not be opened during research, so via secondary reports' },
          ] },
          { head: 'Gartner, 2024', cells: [
            { zh: '至少 30% GenAI 項目會喺 2025 年底前喺 POC 後被放棄', en: 'At least 30% of GenAI projects will be abandoned after POC by end-2025' },
            { zh: '預測；冇搵到事後驗證；二手來源', en: 'A prediction; no follow-up confirming the outcome was found; secondary source' },
          ] },
          { head: 'McKinsey, 2025', cells: [
            { zh: '88% 至少一個職能用 AI；23% scaling 緊 agentic 系統；39% 有企業層面 EBIT 影響', en: '88% use AI in at least one function; 23% scaling an agentic system; 39% report enterprise-level EBIT impact' },
            { zh: '自我報告嘅問卷；二手來源', en: 'Self-reported survey; secondary source' },
          ] },
          { head: 'Accenture, 2026', cells: [
            { zh: '英國只有十分之一機構喺核心營運 deployment 或 scaling 咗 AI [!fact]（ITPro 報道）', en: 'Only one in ten UK organisations had deployed or scaled AI in core operations [!fact] (as reported by ITPro)' },
            { zh: '只限英國；Accenture 賣嘅正正係解決呢個問題嘅服務', en: 'UK only; Accenture sells the services that address this problem' },
          ] },
        ],
      },
    },

    { t: 'h', id: 'operating-rhythm', text: { zh: '投資 governance 嘅營運節奏（建議）', en: 'An investment-governance operating rhythm (proposed)' } },
    { t: 'callout', kind: 'assume', body: {
      zh: `下面係一個**建議嘅營運模式**，由行業慣例砌出嚟，唔係 Google 嘅流程。面試時可以咁講：「如果冇既定節奏，我會咁樣起步；有嘅話我跟你哋嘅。」`,
      en: `What follows is a **proposed operating model** assembled from industry convention, not Google's process. In the interview: "If no rhythm exists, this is how I would start; if one does, I will follow yours."`,
    } },
    {
      t: 'steps',
      items: [
        { title: { zh: '每日：deal registration 隊列', en: 'Daily: the deal-registration queue' }, body: { zh: `清隊列，守住回應時間。有衝突即日升級。量度：回應時間中位數同最慢 10%。`, en: `Clear the queue and hold the response time. Escalate conflicts the same day. Measure: median response time and the slowest 10%.` } },
        { title: { zh: '每週：進行中嘅 workshop 同 pilot', en: 'Weekly: workshops and pilots in flight' }, body: { zh: `每個 pilot 一行：success criteria 進度、data permission、security 評審、客方負責人仲喺唔喺度、下一個關卡日期。紅色嘅即刻傾。唔係報告會，係決定會。`, en: `One line per pilot: progress on success criteria, data access, security review, whether the customer owner is still in place, the next gate date. Reds are discussed at once. It is a decision meeting, not a reporting meeting.` } },
        { title: { zh: '每兩週：新 funding 申請', en: 'Fortnightly: new funding requests' }, body: { zh: `用同一張檢查表審：workshop 要有痛點同 sponsor；pilot 要有齊八項嘅 charter。拒絕要講原因同點樣補。量度：由申請到決定嘅時間。`, en: `Review against one checklist: a workshop needs a pain and a sponsor; a pilot needs the eight-item charter. Rejections state the reason and how to fix it. Measure: time from request to decision.` } },
        { title: { zh: '每月：consumption 對比計劃', en: 'Monthly: consumption against plan' }, body: { zh: `每個上咗線嘅 workload：實際對計劃、30/60/90 日 milestone、tranche 發放決定。落後超過某個比例就開診斷：採用、範圍、定係計劃問題。`, en: `For each live workload: actual against plan, the 30/60/90-day milestones, tranche decisions. Anything lagging past a set threshold gets a diagnosis: adoption, scope or the plan itself.` } },
        { title: { zh: '每季：組合檢討同 partner 業務檢討', en: 'Quarterly: portfolio review and partner business review' }, body: { zh: `Funnel 每一級嘅 conversion rate、每個 production workload 嘅成本、payback period。按 partner 睇：邊個嘅 pilot 上到線、邊個嘅冇。決定下一季資金同注意力點分配：加碼、維持、定減碼。同 partner 高層坦白講數字。`, en: `Conversion at each funnel stage, cost per production workload, payback. By partner: whose pilots reach production and whose do not. Decide how next quarter's funding and attention are allocated: increase, hold or reduce. Share the numbers candidly with partner executives.` } },
        { title: { zh: '每個 pilot 完結：回顧', en: 'At the end of every pilot: a retrospective' }, body: { zh: `成功、停咗、冇決定都要做：邊個根本原因、charter 漏咗乜、下一個點改。呢個係提升 conversion rate 嘅唯一長期方法。`, en: `For successes, stops and no-decisions alike: which root cause, what the charter missed, what changes next time. This is the only durable way to raise conversion.` } },
      ],
    },

    { t: 'say', audience: { zh: '面試官讀出 JD 嗰句，問你點理解', en: 'The interviewer reads the JD line and asks how you understand it' },
      en: `I read that line as one job: making sure pre-sales investment turns into production consumption. In practice that is a series of gates. A workshop is funded when there is a named pain and sponsor. A pilot is funded when there is a signed charter with measurable criteria, a baseline, an owner and a production path. The SOW has to be clear enough to deliver on time. Security and architecture reviews happen during the pilot, not after. Partners get a fast, fair answer on deal registration, because that is what keeps them bringing opportunities early. And after go-live I track consumption against plan at 30, 60 and 90 days, with the last funding tranche tied to it. Your specific rules and SLAs aren't public, so I'd learn those first.`,
      zh: `我將嗰句理解成一件事：確保售前投資變成 production consumption。實際上係一連串關卡。有具名痛點同 sponsor 先 funding workshop。有簽咗名嘅 charter（可量度標準、baseline、負責人、production 路線）先 funding pilot。SOW 要清楚到可以準時 delivery。security 同 architecture 評審喺 pilot 期間做，唔係之後。Partner 嘅 deal registration 要快同公道咁回覆，佢哋先會繼續早啲帶機會嚟。go-live 之後 30、60、90 日對比 consumption 同計劃，最後一期資金同佢掛鈎。貴公司嘅具體規則同 SLA 冇公開，我會先學。` },

    {
      t: 'quiz', id: 'quiz:roi/rigor',
      questions: [
        {
          q: { zh: '面試官問：「Google 嘅 DAF 通常 funding POC 成本嘅幾多個百分比？」你點答？', en: 'The interviewer asks: "What share of a POC’s cost does Google’s DAF typically fund?" How do you answer?' },
          options: [
            { zh: '「通常 50%。」', en: '"Typically 50%."' },
            { zh: '「DAF 公開講咗係 funding 評估、workshop 同 POC，但百分比同上限冇公開，我唔想估。我可以講我會點設計共同出資。」', en: '"DAF is publicly described as funding assessments, workshops and POCs, but percentages and caps are not public and I would rather not guess. I can describe how I would design the co-investment."' },
            { zh: '「同 AWS MAP 一樣。」', en: '"The same as AWS MAP."' },
            { zh: '「100%，Google 全數 funding。」', en: '"100%; Google funds it fully."' },
          ],
          answer: 1,
          explain: { zh: `DAF 個名同用途係公開嘅 [!fact]；比例、上限、審批準則冇公開。面試官知道真數，你估錯會即刻失分。講清楚界線再展示設計思路，係更強嘅答法。`, en: `DAF's name and purpose are public [!fact]; shares, caps and approval criteria are not. The interviewer knows the real numbers and a wrong guess costs you immediately. Stating the boundary and then showing your design thinking is the stronger answer.` },
        },
        {
          q: { zh: 'Partner 報固 pricing US$331,200（240 人天 × US$1,200 = 288,000，加 15% 風險溢價）。每日 loaded cost US$720。項目最後用咗 288 人天。Partner 嘅 margin 係？', en: 'A partner quotes a fixed price of US$331,200 (240 person-days × US$1,200 = 288,000, plus a 15% risk premium). Loaded cost is US$720 a day. The project ends up taking 288 person-days. What is the partner’s margin?' },
          options: ['47.8%', '40.0%', '37.4%', '16.5%'],
          answer: 2,
          explain: { zh: `成本 = 288 × 720 = 207,360。Margin = (331,200 − 207,360) ÷ 331,200 = 123,840 ÷ 331,200 = 37.4%。47.8% 係冇超支嘅情況；40% 係 T&M 嘅情況；16.5% 係超 60% 嘅情況。風險溢價吸收咗 20% 嘅超支，仲有少少剩。`, en: `Cost = 288 × 720 = 207,360. Margin = (331,200 − 207,360) ÷ 331,200 = 123,840 ÷ 331,200 = 37.4%. 47.8% is the no-overrun case; 40% the T&M case; 16.5% a 60% overrun. The risk premium absorbed the 20% overrun with a little to spare.` },
        },
        {
          q: { zh: '一個 pilot 喺測試環境用管理員 permission 做，結果好好。客嘅 security 團隊未參與。最可能喺邊度出事？', en: 'A pilot ran in a test environment on administrator permissions with excellent results. The customer’s security team was not involved. Where is it most likely to fail?' },
          options: [
            { zh: '商務談判：客會壓價', en: 'Commercial negotiation: the customer will push on price' },
            { zh: 'Production 前嘅 security 評審：permission model 要重做，效能同結果可能同 pilot 唔同', en: 'The pre-production security review: the permission model is redone, and performance and results may differ from the pilot' },
            { zh: 'Deal registration：partner 冇登記', en: 'Deal registration: the partner did not register' },
            { zh: '唔會出事，pilot 已經成功', en: 'Nowhere; the pilot already succeeded' },
          ],
          answer: 1,
          explain: { zh: `呢個係「技術 compliance」嘅核心：pilot 證明咗喺冇限制下做得到，冇證明喺 production 嘅限制下做得到。解法係 pilot 第一日就用 production 嘅 identity 同 permission model。`, en: `This is the heart of technical compliance: the pilot proved it works without constraints, not that it works under production constraints. The fix is to use the production identity and permission model from day one of the pilot.` },
        },
        {
          q: { zh: '一個 partner 上季登記咗 40 個機會，今季得 15 個。Partner 嘅 Google practice 人數冇變。你首先查乜？', en: 'A partner registered 40 opportunities last quarter and 15 this quarter. Its Google practice headcount is unchanged. What do you check first?' },
          options: [
            { zh: 'Partner 係咪轉咗去做 AWS', en: 'Whether the partner has switched to AWS' },
            { zh: '上季嗰 40 個登記嘅回應時間、拒絕率同有冇講原因', en: 'Last quarter’s response times, rejection rate and whether reasons were given on those 40 registrations' },
            { zh: '市場係咪轉差', en: 'Whether the market has weakened' },
            { zh: '要求 partner 交代', en: 'Demand an explanation from the partner' },
          ],
          answer: 1,
          explain: { zh: `先查自己控制到嘅嘢。登記數量急跌而人手冇變，最常見原因係 partner 覺得登記唔值得：回覆慢、被拒絕冇原因、或者登記之後 AE 自己去咗。呢啲你喺自己嘅 data 度睇得到。查完先去同 partner 傾。`, en: `Check what you control first. A sharp fall in registrations with unchanged staffing most often means the partner decided registering is not worth it: slow answers, unexplained rejections, or an AE going in alone afterwards. Your own data shows this. Then talk to the partner.` },
        },
        {
          q: { zh: '資金規則：$200K 分四期各 $50K（簽 charter、go-live、consumption 達計劃 50%、達 100%）。Partner 準時 go-live，但客嘅採用停喺計劃嘅 40%。Partner 收到幾多？', en: 'Funding rule: $200K in four $50K tranches (charter signed, go-live, consumption at 50% of plan, at 100%). The partner goes live on time but customer adoption stalls at 40% of plan. How much does the partner receive?' },
          options: ['$50K', '$100K', '$150K', '$200K'],
          answer: 1,
          explain: { zh: `T1（charter）+ T2（go-live）= $100K。40% 低過 50% 嘅門檻，T3 同 T4 都唔發放。跟住嘅問題先係重點：採用停滯係邊個嘅責任，你同 partner 可以點樣一齊補。`, en: `T1 (charter) + T2 (go-live) = $100K. 40% is below the 50% threshold, so neither T3 nor T4 is released. The next question is the important one: whose responsibility is the stalled adoption, and how can you and the partner fix it together.` },
        },
        {
          q: { zh: '有人話：「我哋嘅 POC conversion rate 係 100%，證明我哋 governance 好好。」最合理嘅回應？', en: 'Someone says: "Our POC conversion rate is 100%, which proves our governance is excellent." The most reasonable response?' },
          options: [
            { zh: '同意，100% 係目標', en: 'Agree; 100% is the goal' },
            { zh: '問三樣：production 點定義、cohort 幾大、同埋係咪只 funding 咗肯定成功嘅項目', en: 'Ask three things: how production is defined, how large the cohort is, and whether only certain successes were funded' },
            { zh: '要求將資金加倍', en: 'Ask for the funding to be doubled' },
            { zh: '話行業平均係 5%，所以佢講大話', en: 'Say the industry average is 5%, so they must be lying' },
          ],
          answer: 1,
          explain: { zh: `100% 可以係因為定義鬆（「環境起咗」就算）、樣本細（3 個入面 3 個）、或者太保守（只做穩陣嘅，錯過機會）。健康嘅組合有一部分 pilot 係按退出條件停咗嘅。5% 嗰個數字本身有爭議，唔好用嚟反駁。`, en: `100% may come from a loose definition ("the environment is up"), a small sample (3 of 3) or excessive caution (only safe bets, missing opportunity). A healthy portfolio includes some pilots stopped on their exit criteria. The 5% figure is itself contested; do not use it as a rebuttal.` },
        },
        {
          q: { zh: 'Partner 收足客 US$331,200 嘅固 pricing，另外向你申請 US$80,000 funding。你問咩問題？', en: 'A partner charges the customer the full fixed price of US$331,200 and also applies to you for US$80,000 of funding. What do you ask?' },
          options: [
            { zh: '冇問題，funding 係 partner 應得嘅', en: 'Nothing; the partner is entitled to funding' },
            { zh: '「呢 US$80,000 買咗乜？係降低客嘅價錢、補貼一項客唔肯畀錢但對 go-live 有必要嘅工作、定係純粹加 margin？」', en: '"What does the US$80,000 buy? A lower price for the customer, a piece of work the customer will not pay for but go-live needs, or simply more margin?"' },
            { zh: '要求 partner 將 SOW 價錢減 US$80,000', en: 'Require the partner to cut the SOW price by US$80,000' },
            { zh: '拒絕所有固 pricing 項目嘅 funding', en: 'Refuse funding on all fixed-price work' },
          ],
          answer: 1,
          explain: { zh: `Funding 應該改變某樣嘢：客嘅門檻、項目範圍（例如加入採用同培訓）、或者 partner 肯承擔嘅風險。如果乜都冇變，佢就只係 margin。唔一定要減價；補貼一項對 consumption 有必要嘅額外工作都係合理用途。公開資料亦顯示有條款限制用 PSF 抵銷客自己嘅雲開支（未能核實正文）[!assume]。`, en: `Funding should change something: the customer's threshold, the project scope (for example adding adoption and training) or the risk the partner will accept. If nothing changes, it is only margin. A price cut is not the only answer; paying for extra work that consumption depends on is a legitimate use. Public material also indicates terms that bar using PSF to offset the customer's own cloud spend (the body text could not be verified) [!assume].` },
        },
      ],
    },
    {
      t: 'sources',
      items: [
        { label: 'Google Cloud Blog — Partner Consumption Packs (Partner Services Funds, Deal Acceleration Funds)', url: 'https://cloud.google.com/blog/topics/partners/partner-consumption-packs-accelerate-journey-to-the-cloud', date: '2026-12-12' },
        { label: 'Google Cloud Blog — How the partner ecosystem is building the agentic enterprise (US$750M fund, Agentic Earnings Hub)', url: 'https://cloud.google.com/blog/topics/partners/how-google-cloud-partner-ecosystem-is-building-the-agentic-enterprise', date: '2026-12-12' },
        { label: 'Google Cloud Blog — Introducing Google Cloud Partner Network (competencies, Earnings Hub, Statement of Work Analyzer)', url: 'https://cloud.google.com/blog/topics/partners/introducing-google-cloud-partner-network', date: '2026-12-12' },
        { label: 'CRN Asia — Google Cloud US$750M partner bet (GET programme; 66degrees on the POC trap)', url: 'https://www.crnasia.com/news-network/2026/google-cloud-s-750m-partner-bet-scaling-gemini-ai-with-fdes', date: '2026-12-12' },
        { label: 'CRN Australia — Google partner program tiering changes', url: 'https://www.crn.com.au/news/2026/cloud/google-partner-program-tiering-system-changes', date: '2026-12-12' },
        { label: 'AWS — Migration Acceleration Program', url: 'https://aws.amazon.com/migration-acceleration-program/', date: '2026-12-12' },
        { label: 'Yahoo Finance — MIT NANDA report on generative AI pilots', url: 'https://finance.yahoo.com/news/mit-report-95-generative-ai-105412686.html', date: '2026-12-12' },
        { label: 'Gartner — Over 40% of agentic AI projects will be canceled by end of 2027 (secondary; page not opened)', url: 'https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027', date: '2026-12-12' },
        { label: 'Gartner — 30% of generative AI projects abandoned after POC by end of 2025 (secondary; page not opened)', url: 'https://www.gartner.com/en/newsroom/press-releases/2024-07-29-gartner-predicts-30-percent-of-generative-ai-projects-will-be-abandoned-after-proof-of-concept-by-end-of-2025', date: '2026-12-12' },
        { label: 'McKinsey — The state of AI 2025 (secondary)', url: 'https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai-2025', date: '2026-12-12' },
        { label: 'ITPro — Google Cloud and Accenture business group (one in ten UK organisations)', url: 'https://www.itpro.com/business/business-strategy/google-cloud-and-accenture-launch-new-business-group-to-embed-forward-deployed-engineers-with-customers', date: '2026-12-12' },
        { label: 'Accenture — Gemini Enterprise Business Group (four focus areas)', url: 'https://newsroom.accenture.com/news/2026/accenture-and-google-cloud-deepen-partnership-with-formation-of-new-accenture-gemini-enterprise-business-group', date: '2026-12-12' },
        { label: 'Deltek — SPI 2026 benchmark: billable utilisation at historic low', url: 'https://www.deltek.com/resources/articles/professional-services-billable-utilization-historic-low/', date: '2026-12-12' },
        { label: 'Bain — AI pods as a service (Globant pricing; renewal price compression)', url: 'https://www.bain.com/insights/ai-pods-as-a-service-modular-scalable-and-built-for-speed/', date: '2026-12-12' },
        { label: 'Outlook Business — AI pushes IT services to outcome-based deals (TCS on T&M and fixed price)', url: 'https://www.outlookbusiness.com/in-depth/ai-pushes-it-services-to-outcome-based-deals-as-clients-demand-results', date: '2026-12-12' },
        { label: 'The Pragmatic Engineer — Forward deployed engineers (OpenAI FDE phases)', url: 'https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers', date: '2026-12-12' },
        { label: 'Google Cloud customer story — BIDV (Cloud Ace; 7 months against a 12-month plan)', url: 'https://cloud.google.com/customers/bidv', date: '2026-12-12' },
        { label: 'MAS — Guidelines on Outsourcing (Banks)', url: 'https://www.mas.gov.sg/regulation/guidelines/guidelines-on-outsourcing-banks', date: '2026-12-12' },
      ],
    },
  ],
};
