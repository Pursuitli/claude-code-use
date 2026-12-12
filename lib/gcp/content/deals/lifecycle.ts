import type { Chapter } from '../../types';

export const chapter: Chapter = {
  id: 'deals/lifecycle',
  title: { zh: '企業 sales 生命週期', en: 'The enterprise sales lifecycle' },
  summary: {
    zh: `你識賣嘢，所以呢章唔教 sales。呢章教嘅係 hyperscaler partner manager 嘅視角：platform vendor 同 implementation partner 點樣一齊創造、贏、同落地一個 Data & AI workload，由 Stage 0 一路去到 production 同擴張。`,
    en: `You know how to sell, so this chapter does not teach selling. It gives the hyperscaler partner manager's view: how a platform vendor and an implementation partner jointly create, win and land a Data & AI workload, from Stage 0 through production and expansion.`,
  },
  minutes: 35,
  outcomes: [
    { zh: '用行業慣例嘅 Stage 0–5 講出每個階段嘅目標、退出條件同常見死法，並講清楚呢個唔係 Google 官方流程', en: 'Describe each stage of the conventional Stage 0–5 model (objective, exit criteria, typical failure) and say clearly that it is not an official Google process' },
    { zh: '解釋點解 JD 強調 Stage 0–1：方案形狀同評估標準喺 RFP 之前已經定咗', en: 'Explain why the JD stresses Stage 0–1: solution shape and evaluation criteria are set before any RFP' },
    { zh: '做一個 account whitespace 分析同 power map，並將 partner 嘅現有關係當成資產計入去', en: 'Build an account whitespace analysis and a power map that count the partner’s existing relationships as an asset' },
    { zh: '按六個準則揀 partner，並講得出 partner 行業 IP 點解係對付「通用 platform」簡報嘅差異化', en: 'Select a partner on six criteria and explain why partner industry IP is the differentiator against a generic platform pitch' },
    { zh: '將 MEDDICC 套落一個 platform vendor + partner 嘅聯合 pursuit，並分清每個階段邊個做乜', en: 'Map MEDDICC onto a joint vendor + partner pursuit and state who does what at each stage' },
  ],
  blocks: [
    {
      t: 'p',
      body: {
        zh: `一個 Data & AI deal 入面有三張 contract 同三個賣家：platform vendor 賣雲 consumption（通常係一張 commit contract），partner 賣 services（一張 [[sow|SOW]]），有時仲有 ISV 軟件經 marketplace 買。三樣嘢嘅時間表、預算來源同批核人都唔同。Partner manager 嘅工作，就係令三樣嘢喺同一個客、同一個時間、向同一個結果行。

下面個階段圖係全章嘅骨架。先撳一次「結果其實喺邊度決定？」，再逐個階段睇。`,
        en: `A Data & AI deal contains three contracts and three sellers: the platform vendor sells cloud consumption (usually a commit contract), the partner sells services (an [[sow|SOW]]), and sometimes ISV software is bought through the marketplace. Each has its own timetable, budget source and approver. The partner manager's job is to make all three move toward one outcome, at one customer, at one time.

The stage map below is the spine of the chapter. Press "Where is the outcome really decided?" once, then walk through the stages.`,
      },
    },
    {
      t: 'callout', kind: 'assume',
      title: { zh: '呢個階段 model 唔係 Google 嘅', en: 'This stage model is not Google’s' },
      body: {
        zh: `Google 內部嘅 sales 階段、退出條件、資金規則同佣金制度**冇公開**。下面用嘅 Stage 0–5 係業界常見編號 [!conv]：0 發掘、1 資格評估、2 探索、3 提案／technical win、4 談判、5 成交，有啲公司再加一個 delivery／consumption 階段。每間公司嘅編號都唔同。面試時咁講：「我用通用嘅階段 model 去講，貴公司實際點分階段我入職後會跟返。」`,
        en: `Google's internal sales stages, exit criteria, funding rules and compensation are **not public**. The Stage 0–5 model used here is a common industry numbering [!conv]: 0 prospect, 1 qualify, 2 discover, 3 propose / technical win, 4 negotiate, 5 closed-won, and some companies add a delivery or consumption stage. Numbering is company-specific. In the interview say: "I'll use a generic stage model; I will adopt your actual stage definitions once inside."`,
      },
    },
    { t: 'widget', id: 'deals/lifecycle', title: { zh: '互動階段圖：Stage 0 → 5 + 擴張', en: 'Interactive stage map: Stage 0 → 5 + expansion' },
      caption: { zh: `階段名同內容係行業慣例 [!conv]；「仲可以改變結果嘅空間」百分比係示意 [!illus]，用嚟講一個方向：越早越大。`, en: `Stage names and content are industry convention [!conv]; the "room left to shape the outcome" percentages are illustrative [!illus] and make one directional point: earlier is larger.` } },

    { t: 'h', id: 'stage-0-1', text: { zh: 'Stage 0–1：贏喺 RFP 之前', en: 'Stage 0–1: winning before the RFP' } },
    {
      t: 'concept',
      c: {
        id: 'stage-0-1-opportunity-development',
        title: { zh: 'Stage 0–1 機會發展', en: 'Stage 0–1 opportunity development' },
        en: 'Stage 0–1 opportunity development',
        oneLine: {
          zh: `喺客未寫低需求之前，幫佢定義問題同評估標準；到 RFP 出嗰陣，條件已經向你傾斜。`,
          en: `Help the customer define the problem and the evaluation criteria before anything is written down; by the time an RFP appears, the conditions already lean your way.`,
        },
        plain: {
          zh: `「Stage 0–1」喺業界通常指**資格評估之前同當刻** [!conv]：Stage 0 係未有預算、未有項目名，只係一個業務痛點同一個可能嘅 sponsor；Stage 1 係確認呢個機會值得投入資源。

JD 強調呢度，原因好實際：一個企業買 platform，**方案形狀**（用邊類 architecture、data 搬唔搬、邊個做 implementation）同**評估標準**（比乜、點計分）通常喺內部 business case 階段已經定咗。RFP 只係將已經定咗嘅嘢寫成文件。你喺 RFP 之後先到，只可以答人哋出嘅題目，而條題目好多時係 competitor 幫手出嘅。`,
          en: `"Stage 0–1" conventionally means **before and at qualification** [!conv]: Stage 0 has no budget and no project name, only a business pain and a possible sponsor; Stage 1 confirms the opportunity deserves resources.

The JD stresses it for a practical reason: when an enterprise buys a platform, the **solution shape** (which architecture, whether data moves, who implements) and the **evaluation criteria** (what is compared, how it is scored) are usually settled during the internal business case. The RFP only writes down what was already decided. Arrive after the RFP and you can only answer someone else's questions, often questions a competitor helped to write.`,
        },
        analogy: {
          zh: `好似招聘：職位描述寫好之後先去應徵，你同其他人鬥履歷。如果你喺對方未寫 JD 之前已經同 hiring manager 傾過佢個團隊缺乜，份 JD 出嚟就似你。分別在於：招聘只影響一個人，呢度影響嘅係幾年嘅 architecture 決定，所以操守界線更加重要（見下面 RFP 一節）。`,
          en: `Like hiring: apply after the job description is written and you compete on CVs. Talk to the hiring manager about what the team lacks before the JD exists, and the JD comes out looking like you. The difference: hiring affects one person; this affects years of architecture decisions, so the ethical line matters more (see the RFP section below).`,
        },
        bridge: {
          zh: `你做 OpenAI partner 生意時見過：客第一次問「我哋想用 LLM 做客服」嗰陣，未有預算、未有 architecture。邊個第一個幫佢將問題收窄成「先做退款 query，用現有知識庫，三個月見數字」，嗰個人就定咗之後成個項目嘅形狀。Stage 0–1 就係將呢件事變成有紀律嘅做法。`,
          en: `You saw this running an OpenAI partner business: when a customer first says "we want an LLM for customer service" there is no budget and no architecture. Whoever first narrows it to "start with refund queries, on the existing knowledge base, numbers in three months" sets the shape of everything after. Stage 0–1 is that, done with discipline.`,
        },
        flow: {
          title: { zh: '評估標準幾時定？', en: 'When are the evaluation criteria set?' },
          cols: [
            { label: { zh: 'Stage 0', en: 'Stage 0' }, nodes: [{ id: 'pain', label: { zh: '業務痛點', en: 'Business pain' }, kind: 'source', note: { zh: '未有項目名同預算。Partner 嘅駐場團隊通常最早聽到。', en: 'No project name or budget yet. The partner’s on-site team usually hears it first.' } }] },
            { label: { zh: 'Stage 1', en: 'Stage 1' }, nodes: [{ id: 'case', label: { zh: '內部 business case', en: 'Business case' }, sub: { zh: '客內部', en: 'internal' }, kind: 'transform', note: { zh: '呢度定方案形狀同比較準則。你想喺呢度出現。', en: 'Solution shape and comparison criteria are set here. This is where you want to be present.' } }] },
            { label: { zh: 'Stage 2', en: 'Stage 2' }, nodes: [{ id: 'crit', label: { zh: '評估標準', en: 'Criteria written' }, kind: 'gov', note: { zh: '企業 architecture 師或者 procurement 將準則寫成文件。', en: 'An enterprise architect or procurement turns the criteria into a document.' } }] },
            { label: { zh: 'Stage 3', en: 'Stage 3' }, nodes: [{ id: 'rfp', label: 'RFP / POC', kind: 'analytics', note: { zh: '到呢度先入場，你只可以回應，改唔到題目。', en: 'Enter here and you can only respond; the questions are fixed.' } }] },
            { label: { zh: 'Stage 4–5', en: 'Stage 4–5' }, nodes: [{ id: 'sign', label: { zh: '簽約', en: 'Contract' }, kind: 'app' }] },
          ],
          edges: [
            { from: 'pain', to: 'case', animated: true }, { from: 'case', to: 'crit', animated: true },
            { from: 'crit', to: 'rfp' }, { from: 'rfp', to: 'sign' },
          ],
          caption: { zh: `概念圖 [!conv]：唔係每個 deal 都有正式 RFP，但「準則先定、文件後出」嘅次序好普遍。`, en: `A conceptual sequence [!conv]: not every deal has a formal RFP, but "criteria first, document later" is very common.` },
        },
        example: {
          zh: `虛構例子 [!illus]：一間保險公司嘅 COO 想縮短 claims 週期。如果 Microsoft 嘅客戶經理先到，問題會被定義成「幫 claims 員每人加一個 Copilot」，評估標準就變成「同 Office 整合得幾好」。如果你同一個有 claims IP 嘅 partner 先到，問題會被定義成「將 claims 文件處理自動化，data 留喺原地」，評估標準變成「讀唔讀到 Snowflake 同 SharePoint 嘅 data、幾耐上到線」。同一個痛點，兩個唔同嘅 deal。`,
          en: `Fictional example [!illus]: an insurer's COO wants a shorter claims cycle. If Microsoft's account team arrives first, the problem becomes "give each claims handler a Copilot" and the criterion becomes "how well does it integrate with Office". If you arrive first with a partner that owns claims IP, the problem becomes "automate claims-document handling with data left in place" and the criteria become "can it read Snowflake and SharePoint data, how soon is it live". One pain, two different deals.`,
        },
        why: {
          zh: `對 partner manager 嚟講，Stage 0–1 係你最有槓桿嘅地方：邊個 partner 被帶入去、帶住乜 IP 入去，喺呢個階段決定。之後先換 partner，代價好高。`,
          en: `For a partner manager, Stage 0–1 is where you have the most leverage: which partner is brought in, carrying which IP, is decided here. Changing partner later is expensive.`,
        },
        relates: [
          { label: { zh: 'Account whitespace', en: 'Account whitespace' }, note: { zh: 'Stage 0 嘅輸入：邊度有空位、邊度值得去。', en: 'The input to Stage 0: where there is room and where it is worth going.' } },
          { label: 'MEDDICC', note: { zh: 'Stage 1 嘅檢查表：呢個機會係咪真。', en: 'The Stage 1 checklist: is this opportunity real.' } },
          { label: { zh: 'Deal registration', en: 'Deal registration' }, note: { zh: 'Partner 喺 Stage 1 登記機會，換取保護同歸屬。', en: 'The partner registers at Stage 1 in exchange for protection and attribution.' }, href: '/gcp/roi/rigor/' },
        ],
        misconceptions: [
          { wrong: { zh: 'Stage 0 即係 marketing lead。', en: 'Stage 0 just means a marketing lead.' }, right: { zh: `Lead 係有人舉手。Stage 0 機會發展係你主動去揀 account、砌假設、搵 sponsor：客可能未知自己有呢個需要。`, en: `A lead is someone raising a hand. Stage 0 opportunity development is you choosing the account, forming a hypothesis and finding a sponsor; the customer may not yet know the need exists.` } },
          { wrong: { zh: '影響 RFP 等於做手腳。', en: 'Influencing an RFP means rigging it.' }, right: { zh: `合法嘅影響係公開教育：分享 architecture 觀點、參考案例、建議以業務結果做評估準則，所有 vendor 都做得到。越界係攞 competitor 嘅機密資料、代客寫只有你符合嘅規格而唔披露、或者違反 procurement 規則。公營機構嘅規則更嚴。`, en: `Legitimate influence is open education: sharing an architectural point of view, references, and suggesting outcome-based criteria, all things any vendor may do. Crossing the line is obtaining competitor-confidential information, ghost-writing a specification only you can meet without disclosure, or breaking procurement rules. Public-sector rules are stricter.` } },
          { wrong: { zh: '早到就一定贏。', en: 'Arriving early guarantees the win.' }, right: { zh: `早到只係畀你定義問題嘅機會。如果你定義嘅問題冇預算持有人，你只係幫客免費做咗 consultant。Stage 1 嘅資格評估就係防呢樣。`, en: `Arriving early only gives you the chance to frame the problem. If the problem you frame has no budget holder, you did free consulting. Stage 1 qualification exists to prevent that.` } },
        ],
        levels: {
          l100: { zh: `大部分企業 platform 決定，喺 RFP 之前已經定咗七八成。所以要早到，同埋帶住啱嘅 partner 早到。`, en: `Most enterprise platform decisions are largely made before the RFP. So arrive early, and arrive with the right partner.` },
          l200: { zh: `Stage 0 產出一個假設（痛點、workload、量級、sponsor 候選人）；Stage 1 用 MEDDICC 驗證。trade-off：Stage 0 好花時間而且冇 real-time 回報，所以要用 whitespace 分析揀少數 account 深耕，唔可以全部都做。量度方法通常係「partner 帶入嘅新機會數」同「由 Stage 1 去到 Stage 2 嘅 conversion rate」[!conv]。`, en: `Stage 0 produces a hypothesis (pain, workload, size, candidate sponsor); Stage 1 tests it with MEDDICC. The trade-off: Stage 0 is slow and has no immediate return, so whitespace analysis is used to pick a few accounts to work deeply rather than all of them. It is usually measured by partner-sourced new opportunities and the Stage 1 to Stage 2 conversion rate [!conv].` },
          l300: { zh: `失敗模式有三個。一：sponsor 換人，Stage 0 嘅投資歸零，所以要多線接觸。二：partner 衝突，兩個 partner 都話自己先帶個機會入嚟，需要 deal registration 嘅時間戳同清楚規則（Google 嘅規則冇公開 [!assume]）。三：sourced 定 influenced 嘅爭拗，影響 partner 嘅 tier 同獎勵；GCPN 嘅 tier 門檻係用「partner co-sell ACV」同「co-sell-influenced opportunities」表達（傳媒報道）[!fact]，所以歸屬唔係小事。`, en: `Three failure modes. One: the sponsor changes and the Stage 0 investment resets, hence multi-threading. Two: partner conflict, where two partners each claim they brought the opportunity, which needs a deal-registration timestamp and clear rules (Google's rules are not public [!assume]). Three: sourced-versus-influenced disputes, which affect partner tier and incentives; GCPN tier thresholds are expressed in "partner co-sell ACV" and "co-sell-influenced opportunities" (press-reported) [!fact], so attribution is not a detail.` },
        },
        money: {
          google: { zh: `Stage 0–1 贏返嚟嘅 deal 通常 discount 壓力細啲、範圍大啲，因為唔係鬥價 [!conv]。`, en: `Deals won at Stage 0–1 usually carry less discount pressure and a larger scope because they are not price contests [!conv].` },
          partner: { zh: `Sourced 機會通常比 influenced 攞到更好嘅歸屬同獎勵 [!conv]；更實際嘅係，早入場嘅 partner 可以將自己嘅 IP 寫入方案，services 範圍自然大。`, en: `Sourced opportunities usually earn better attribution and incentives than influenced ones [!conv]; more practically, an early partner gets its IP written into the solution, which enlarges its services scope.` },
        },
        say: `Most platform decisions are shaped before any RFP exists, so I spend disproportionate effort at Stage 0 and 1: choosing the accounts with whitespace analysis, getting the right partner in early with their industry IP, and making sure the evaluation criteria are tied to a business outcome rather than a feature list.`,
        check: {
          q: { zh: '客話：「我哋下個月出 RFP，歡迎你哋投標。」你之前冇接觸過呢個 account。最合理嘅第一步係？', en: 'A customer says: "We issue the RFP next month, you are welcome to bid." You have had no prior contact. What is the most sensible first move?' },
          options: [
            { zh: '即刻組團隊準備回標，爭取用價錢贏', en: 'Assemble the bid team immediately and aim to win on price' },
            { zh: '先搵出邊個幫手寫評估標準、有冇 partner 已經喺入面，再決定投唔投同點投', en: 'First find out who shaped the criteria and whether any partner is already inside, then decide whether and how to bid' },
            { zh: '要求客將 RFP latency 三個月，等你做 discovery', en: 'Ask the customer to delay the RFP three months so you can run discovery' },
            { zh: '唔投，因為遲到一定輸', en: 'Decline, because arriving late always loses' },
          ],
          answer: 1,
          explain: { zh: `遲到唔一定輸，但盲投好大機會係陪跑。要先知道準則係咪已經向某個 competitor 傾斜、有冇一個已經有 MSA 同關係嘅 partner 可以帶你入去見 economic buyer。如果兩樣都冇，理性嘅做法可能係唔投，或者只投一個你有結構性優勢嘅細範圍。要求延期通常冇用，除非你已經有 sponsor。`, en: `Arriving late does not always lose, but a blind bid is usually column fodder. First learn whether the criteria already lean toward a competitor and whether a partner with an MSA and relationships can get you to the economic buyer. With neither, the rational move may be not to bid, or to bid only a narrow scope where you have a structural advantage. Asking for a delay rarely works unless you already have a sponsor.` },
        },
      },
    },

    { t: 'h', id: 'account-mapping', text: { zh: 'Account mapping：power map', en: 'Account mapping: the power map' } },
    {
      t: 'concept',
      c: {
        id: 'power-map',
        title: { zh: 'Power map（權力地圖）', en: 'Power map' },
        en: 'Power map',
        oneLine: { zh: `一張圖寫低邊個有錢、邊個評技術、邊個幫你、邊個可以擋你，同埋你同 partner 各自識邊個。`, en: `One picture of who holds the money, who judges the technology, who helps you, who can stop you, and which of them you and the partner each know.` },
        plain: {
          zh: `四個角色要分清：

- **Economic buyer**：擁有業務結果同預算，可以話「買」。一個 deal 只有一個。
- **Technical buyer／evaluator**：評方案啱唔啱、安唔 security。可以話「唔得」，但話唔到「買」。
- **Champion**：有影響力、有個人得益、你唔喺度都會幫你講說話。三樣缺一樣都只係「友好聯絡人」。
- **Blocker**：有否決權或者有動機反對，包括未接觸過嘅簽核人（風險、法務、procurement）。

聯合 pursuit 多咗一層：**每個人同 Google 嘅關係幾深、同 partner 嘅關係幾深**。Partner 喺客度做咗幾年 implementation，佢識嘅通常係業務同營運線；platform vendor 識嘅通常係 IT 同 data 線。兩張網疊埋先係完整覆蓋。`,
          en: `Four roles must be kept apart:

- **Economic buyer**: owns the business outcome and the budget and can say "buy". One per deal.
- **Technical buyer / evaluator**: judges whether the design is sound and safe. Can say "no" but cannot say "buy".
- **Champion**: has influence, has a personal win, and sells for you when you are absent. Missing any one of the three makes them only a friendly contact.
- **Blocker**: holds a veto or a motive to oppose, including approvers nobody has met (risk, legal, procurement).

A joint pursuit adds a layer: **how deep each person's relationship is with Google and with the partner**. A partner that has implemented at the customer for years usually knows the business and operations line; the platform vendor usually knows IT and data. Only the two networks overlaid give full coverage.`,
        },
        analogy: { zh: `似一張股權結構表（cap table）：唔係睇邊個職銜高，係睇邊個有投票權、邊個有否決權。分別在於 cap table 係寫死嘅，power map 會隨住 deal 大細同人事變動而變。`, en: `Like a cap table: you do not read titles, you read who has voting rights and who holds a veto. The difference is that a cap table is fixed, while a power map shifts with deal size and personnel changes.` },
        bridge: { zh: `你賣 fintech 方案時一定試過：CTO 好鍾意，但 Head of Compliance 一句說話就停咗成個項目。Power map 就係將呢個教訓事前寫低，再加一欄：呢個人，係我識定係我個 partner 識。`, en: `Selling fintech you have had this: the CTO loved it, and one sentence from the Head of Compliance stopped the project. A power map writes that lesson down in advance and adds one column: is this person known to me, or to my partner.` },
        widget: 'deals/power-map',
        example: { zh: `上面嘅練習 [!illus]：Google 只識 CDO；partner 識 COO（economic buyer）同 claims 轉型主管（champion）。冇 partner，Google 連 economic buyer 都見唔到；冇 Google，partner 冇 platform。兩邊都唔識嘅 CRO，係最大風險。`, en: `In the exercise above [!illus]: Google knows only the CDO; the partner knows the COO (economic buyer) and the Head of Claims Transformation (champion). Without the partner Google cannot reach the economic buyer; without Google the partner has no platform. The CRO, known to neither, is the largest risk.` },
        why: { zh: `Partner 嘅現有關係係一項資產，而且係揀 partner 嘅準則之一：一個技術最強但喺呢個客冇關係嘅 partner，未必好過一個技術夠用但識 economic buyer 嘅。`, en: `A partner's existing relationships are an asset, and a selection criterion: the technically strongest partner with no relationships at this customer is not necessarily better than an adequate one who knows the economic buyer.` },
        relates: [
          { label: 'MEDDICC', note: { zh: 'E（Economic buyer）同 C（Champion）兩格就係由 power map 填。', en: 'The E (Economic buyer) and C (Champion) cells are filled from the power map.' } },
          { label: { zh: 'Partner selection', en: 'Partner selection' }, note: { zh: '關係覆蓋係六個準則之一。', en: 'Relationship coverage is one of the six criteria.' } },
          { label: { zh: 'Executive sponsorship', en: 'Executive sponsorship' }, note: { zh: 'Platform vendor 同 partner 各自派一個高層對應客嘅 sponsor。', en: 'The vendor and the partner each assign an executive to match the customer’s sponsor.' } },
        ],
        misconceptions: [
          { wrong: { zh: 'CIO 一定係 economic buyer。', en: 'The CIO is always the economic buyer.' }, right: { zh: `AI 同 data 項目嘅預算越嚟越多喺業務線（COO、CMO、CRO）。CIO 可能係 technical buyer 甚至 blocker。睇錢由邊個預算出，唔好睇職銜。`, en: `Budgets for AI and data projects increasingly sit in the business line (COO, CMO, CRO). The CIO may be the technical buyer or even a blocker. Follow whose budget pays, not the title.` } },
          { wrong: { zh: '對我好好嘅人就係 champion。', en: 'Someone who is friendly to me is a champion.' }, right: { zh: `測試方法：請佢做一件有代價嘅事，例如安排你見 economic buyer，或者畀內部 baseline 數字你。肯做先係 champion。`, en: `Test it: ask for something that costs them, such as an introduction to the economic buyer or internal baseline numbers. Only someone who does it is a champion.` } },
        ],
        levels: {
          l100: { zh: `知道邊個話事、邊個可以擋、你識邊個、partner 識邊個。`, en: `Know who decides, who can block, whom you know and whom the partner knows.` },
          l200: { zh: `每個關鍵角色都要有至少一邊有信任關係；冇嘅就係覆蓋缺口，要有具名負責人同日期去補。每次 deal 大細變、或者有人事變動就要更新，因為批核 permission 會跟金額變。`, en: `Every key role needs a trusted relationship on at least one side; where neither has one, that is a coverage gap with a named owner and a date to close it. Update whenever deal size or personnel change, because approval authority moves with the amount.` },
          l300: { zh: `常見失效：（1）單線接觸，champion 離職就全部歸零；（2）partner 同 Google 各自向同一個人講唔同嘅故事，客覺得你哋唔夾；（3）partner 嘅關係其實係同 competitor 雲嘅 practice 建立嘅，佢個客戶主管嘅獎金同另一朵雲掛鈎。第三點要直接問，唔好估。`, en: `Common failures: (1) single-threading, where a departing champion resets everything; (2) the partner and Google telling the same person different stories, so the customer concludes you are not aligned; (3) the partner's relationship was built through its practice for a rival cloud, and its account lead is paid on that other cloud. Ask about the third directly; do not guess.` },
        },
        say: `Before I commit resources I want the power map on one page: who the economic buyer is, who evaluates, who our champion is, who can block, and for each of them whether Google or the partner holds the relationship. The gaps on that page are my action list.`,
      },
    },

    { t: 'h', id: 'whitespace', text: { zh: 'Account whitespace 分析', en: 'Account whitespace analysis' } },
    {
      t: 'concept',
      c: {
        id: 'account-whitespace',
        title: { zh: 'Account whitespace（客戶空白位）', en: 'Account whitespace' },
        en: 'Account whitespace analysis',
        oneLine: { zh: `一個表：橫係產品範疇，直係 account，每格寫明係 competitor、係自己、定係冇人；再用 propensity 訊號排優先次序。`, en: `A grid of accounts against product areas, each cell marked competitor, own footprint or open, then ranked by propensity signals.` },
        plain: {
          zh: `三個輸入相乘：

1. **Installed base（現有佈局）**：每個產品範疇而家邊個做緊，contract 幾時到期。
2. **Propensity（傾向）**：有冇時間壓力或者觸發 event：renewal 日期、雲 commit 有冇餘額要用、有冇高層 sponsor、有冇監管限期。
3. **Partner coverage（partner 覆蓋）**：有冇 partner 已經喺入面，最好已經有 [[msa|MSA]]。

輸出唔係「所有空格」，而係一張排咗序嘅短名單：邊個 account、邊個 workload、帶邊類 partner。空白唔等於機會：冇觸發 event 嘅空白，只係一個冇人急嘅格。`,
          en: `Three inputs multiplied:

1. **Installed base**: who runs each product area today and when the contract ends.
2. **Propensity**: whether there is time pressure or a trigger: a renewal date, cloud-commit headroom to consume, an executive sponsor, a regulatory deadline.
3. **Partner coverage**: whether a partner is already inside, ideally with an [[msa|MSA]] in place.

The output is not "every empty cell" but a ranked shortlist: which account, which workload, with which type of partner. Open is not the same as opportunity: an open cell with no trigger is just a cell nobody is in a hurry about.`,
        },
        analogy: { zh: `似零售嘅貨架分析：邊個貨架位係 competitor、邊個係自己、邊個空；再睇人流同租約到期日決定搶邊個位。分別在於貨架位係明碼實價，企業 account 嘅「租約」（contract 期、commit 餘額）要靠關係先問得到。`, en: `Like retail shelf analysis: which slots are the competitor's, which are yours, which are empty, then footfall and lease expiry decide which to fight for. The difference: shelf slots are openly priced, while an enterprise account's "lease" (contract term, commit headroom) can only be learned through relationships.` },
        bridge: { zh: `你做 SaaS 嘅時候應該用過 expansion 表：邊個客買咗邊個 module。Whitespace 係同一個諗法，多咗兩樣：格入面寫埋 competitor 係邊個，同埋加一欄 partner。`, en: `In SaaS you will have used an expansion table: which customer has bought which module. Whitespace is the same idea with two additions: each cell names the competitor, and there is a partner column.` },
        widget: 'deals/whitespace',
        example: { zh: `喺上面個網格度 [!illus]：將「Partner 有現成 MSA」嘅權重拉到 5、其他拉到 1，排名會由「空白最多」嘅 account 轉向「入得最快」嘅 account。再將「Cloud commit 餘額」拉高，已經有 Google commit 但未用晒嘅客會升上嚟：呢啲係最易成嘅擴張，因為錢已經承諾咗。`, en: `In the grid above [!illus]: push "Partner with in-place MSA" to 5 and the rest to 1, and the ranking moves from accounts with the most open cells to accounts you can enter fastest. Raise "Cloud commit headroom" and customers with an unconsumed Google commit rise: those are the easiest expansions because the money is already committed.` },
        why: { zh: `Partner manager 嘅資源（資金、CE 時間、自己嘅注意力）有限。Whitespace 分析令你講得出「點解係呢 8 個 play，唔係其他 60 個」。JD 講嘅 AI-native 做法，就係用 agent 去維持呢 張 table，但排序邏輯要人睇得明、驗得到（見 [AI 原生章節](/gcp/ai-native/playbook/)）。`, en: `A partner manager's resources (funding, CE time, attention) are limited. Whitespace analysis lets you say why these 8 plays and not the other 60. The AI-native practice in the JD means using agents to maintain this table, but the ranking logic must stay readable and checkable by a person (see the [AI-native chapter](/gcp/ai-native/playbook/)).` },
        relates: [
          { label: { zh: 'Commit drawdown', en: 'Commit drawdown' }, note: { zh: 'Commit 餘額係一個 propensity 訊號：客有動機用晒佢。', en: 'Commit headroom is a propensity signal: the customer has a reason to consume it.' }, href: '/gcp/partners/economics/' },
          { label: { zh: 'Displacement vs coexistence', en: 'Displacement vs coexistence' }, note: { zh: '有現任 vendor 嘅格，要決定係取代定共存。', en: 'A cell with an incumbent forces the displace-or-coexist decision.' } },
        ],
        misconceptions: [
          { wrong: { zh: '空格越多嘅 account 越值得去。', en: 'The account with the most open cells is the best target.' }, right: { zh: `空格多可能代表個客數碼化程度低、冇預算、或者全部押咗喺一間 vendor 嘅捆綁 contract （睇網格入面全部係 Microsoft 嗰間）。要睇訊號，唔好數格。`, en: `Many open cells may mean low digital maturity, no budget, or everything bundled with one vendor (see the all-Microsoft account in the grid). Read the signals; do not count cells.` } },
          { wrong: { zh: '有 competitor 嘅格就要取代。', en: 'A cell held by a competitor must be displaced.' }, right: { zh: `好多時最快嘅路係共存：competitor 嘅 data warehouse 留低，你攞佢上面嘅新 workload（agent、real-time 分析）。取代要等 renewal 窗口同一個好強嘅理由。`, en: `Often the fastest route is coexistence: the competitor's warehouse stays and you take the new workload on top (agents, real-time analytics). Displacement needs a renewal window and a strong reason.` } },
        ],
        levels: {
          l100: { zh: `一 張 table 話你知邊度有位、邊度有人急、邊度有 partner 帶路。`, en: `One table that shows where there is room, where someone is in a hurry, and where a partner can open the door.` },
          l200: { zh: `分數 = 加權訊號。權重反映策略：想快就加重 MSA 同 commit 餘額；想搶 competitor 就加重 renewal 時機。要定期用真實結果回頭校正權重（邊類 play 真係成咗）。`, en: `Score = weighted signals. Weights encode strategy: for speed, weight MSA and commit headroom; to take share, weight renewal timing. Recalibrate the weights against real outcomes (which kinds of play actually closed).` },
          l300: { zh: `Data quality 係最大問題：competitor contract 到期日通常係估嘅，要標明信心程度；partner 自己報嘅關係強度會偏高；commit 餘額係敏感資料，唔可以畀 partner 睇到其他 partner 嘅 account。仲有一個陷阱：分數高嘅 play 如果全部指向同一個 partner，個 partner 嘅 bench 會爆。排名之後要做 capacity 檢查。`, en: `Data quality is the main problem: competitor contract end dates are usually estimates and should carry a confidence label; partner-reported relationship strength is inflated; commit headroom is sensitive and one partner must not see another partner's accounts. One more trap: if the high-scoring plays all point at the same partner, its bench will not cope. Run a capacity check after ranking.` },
        },
        say: `I rank whitespace on three things multiplied together: what is installed and when it renews, whether there is a trigger that creates urgency, and whether a partner is already inside with an MSA. An open cell with no trigger is not an opportunity yet.`,
        check: {
          q: { zh: '兩個 play 分數接近。A：空白格，有高層 sponsor，但冇 partner 喺入面。B：competitor 佔住，18 個月後先 renewal，但 partner 有 MSA 同駐場團隊。你季度資源只夠做一個，想最快見到 consumption。揀邊個？', en: 'Two plays score similarly. A: an open cell with an executive sponsor but no partner inside. B: a competitor-held cell renewing in 18 months, where a partner has an MSA and an on-site team. You can resource one this quarter and want consumption soonest. Which?' },
          options: [
            { zh: 'B，因為有 MSA 就一定最快', en: 'B, because an MSA always makes it fastest' },
            { zh: 'A，但要先解決 partner 引入（搵一個已喺客 approved vendor list 嘅 partner，或者接受幾個月 procurement 時間）', en: 'A, but first solve partner onboarding (find one already on the customer’s approved vendor list, or accept months of procurement)' },
            { zh: 'B，叫客提早終止 competitor contract', en: 'B, and ask the customer to terminate the competitor contract early' },
            { zh: '兩個都做，各做一半', en: 'Both, at half effort each' },
          ],
          answer: 1,
          explain: { zh: `B 有 MSA，但 competitor contract 18 個月後先到期，客冇理由而家郁；提早終止要賠錢，極少發生。A 冇人要趕走，又有 sponsor，真正嘅阻力係 paper process，呢樣係 partner manager 可以解決嘅：揀一個已經過咗 vendor 審批嘅 partner。各做一半通常兩個都做唔成。`, en: `B has the MSA, but the competitor contract runs 18 more months and the customer has no reason to move now; early termination costs money and rarely happens. A has nobody to displace and has a sponsor; the real friction is the paper process, which a partner manager can solve by choosing a partner that has already passed vendor onboarding. Half effort on both usually lands neither.` },
        },
      },
    },

    { t: 'h', id: 'discovery', text: { zh: 'Customer discovery 同高層 sponsorship', en: 'Customer discovery and executive sponsorship' } },
    { t: 'p', body: {
      zh: `Discovery 嘅次序係**結果先，技術後**。先問「邊個數字郁咗，你老細會覺得今年成功」，再問 data 喺邊。下面每個角色有兩條開場問題：第一條搵結果，第二條搵 baseline 或者阻力。全部係你可以直接用嘅講法。`,
      en: `Discovery runs **outcome first, technology second**. Ask "which number, if it moved, would make this year a success for your boss" before asking where the data lives. Each persona below gets two opening questions: the first finds the outcome, the second finds the baseline or the obstacle. All are usable as written.`,
    } },
    {
      t: 'matrix',
      m: {
        title: { zh: '按角色嘅 outcome-first 問題', en: 'Outcome-first questions by persona' },
        cols: [{ zh: '角色', en: 'Persona' }, { zh: '佢關心乜', en: 'What they care about' }, { zh: '兩條開場問題', en: 'Two opening questions' }, { zh: '聽到乜就係機會', en: 'What signals an opportunity' }],
        rows: [
          { head: 'CFO', cells: [
            { zh: '現金、成本可預測、已承諾但未用嘅開支', en: 'Cash, cost predictability, committed spend not yet used' },
            { zh: `- 你哋而家 data 同 AI 嘅總開支，有幾多係你事前預計到嘅？
- 現有雲 commit 用唔用得晒？用唔晒嘅話點處理？`, en: `- Of your total data and AI spend today, how much could you have forecast in advance?
- Will you consume your existing cloud commitments? If not, what happens?` },
            { zh: '「賬單每個月都估唔到」或者「commit 用唔晒」', en: '"The bill surprises us every month" or "we will not consume the commit"' },
          ] },
          { head: 'CDO', cells: [
            { zh: 'Data 可信、governance、業務用唔用到', en: 'Trusted data, governance, whether the business actually uses it' },
            { zh: `- 業務部門由提出一個 data 問題到攞到可信答案，通常要幾耐？
- 邊啲 data 你唔敢畀 AI agent 掂？點解？`, en: `- How long from a business unit asking a data question to getting an answer it trusts?
- Which data would you not let an AI agent touch, and why?` },
            { zh: '「幾個星期」或者「我哋唔知個 agent 讀咗乜」', en: '"Weeks" or "we cannot see what the agent read"' },
          ] },
          { head: 'CRO', cells: [
            { zh: '監管、model 風險、audit 線索', en: 'Regulation, model risk, audit trail' },
            { zh: `- 如果 regulator 聽日問你某個 AI 決定係點作出嘅，你要幾耐先答到？
- 而家有幾多 AI 用例卡喺風險審批？卡喺邊一步？`, en: `- If the regulator asked tomorrow how a specific AI decision was made, how long would the answer take?
- How many AI use cases are waiting in risk approval today, and at which step?` },
            { zh: '「我哋答唔到」或者「排緊隊嘅有十幾個」', en: '"We could not answer" or "a dozen are queued"' },
          ] },
          { head: 'CMO', cells: [
            { zh: '獲客成本、個人化、歸因', en: 'Acquisition cost, personalisation, attribution' },
            { zh: `- 一個 campaign 由有 idea 到 go-live 要幾耐？最慢係邊一步？
- 你有幾多成客戶，係可以跨渠道認得出係同一個人？`, en: `- How long from campaign idea to launch, and which step is slowest?
- For what share of customers can you recognise the same person across channels?` },
            { zh: '「等 data team 拉名單要兩星期」', en: '"Two weeks waiting for the data team to pull a list"' },
          ] },
          { head: 'CSCO', cells: [
            { zh: '缺貨、庫存、預測準確度', en: 'Stock-outs, inventory, forecast accuracy' },
            { zh: `- 上一次缺貨或者積壓，你係幾時先知道？如果早三日知，會做乜唔同嘅決定？
- 預測用緊幾多個 data 來源？邊個你最唔信？`, en: `- When did you learn about your last stock-out or overstock? What would you have done differently three days earlier?
- How many data sources feed the forecast, and which do you trust least?` },
            { zh: '「事後先知」或者「vendor data 係人手入」', en: '"After the fact" or "supplier data is keyed in by hand"' },
          ] },
        ],
        caption: { zh: `CSCO = Chief Supply Chain Officer。問題係示範寫法 [!conv]，唔係官方 discovery 指引。`, en: `CSCO = Chief Supply Chain Officer. The questions are worked examples [!conv], not an official discovery guide.` },
      },
    },
    { t: 'callout', kind: 'key', title: { zh: 'Executive sponsorship：三邊對等', en: 'Executive sponsorship: three matched sides' }, body: {
      zh: `一個有規模嘅聯合 pursuit 需要三個具名高層：客嘅 sponsor、platform vendor 嘅 sponsor、partner 嘅 sponsor [!conv]。佢哋嘅用途唔係出席簡報，係三件事：打通卡住嘅批核、喺出事嗰陣互相打得通電話、同埋每季睇一次價值有冇實現。Partner manager 嘅責任，係確保 partner 嗰邊真係派咗一個有權調動 bench 嘅人，唔係一個掛名嘅。`,
      en: `A joint pursuit of any size needs three named executives: the customer's sponsor, the platform vendor's and the partner's [!conv]. Their use is not attending presentations but three things: unblocking stuck approvals, being reachable to each other when something breaks, and reviewing quarterly whether value is being realised. The partner manager's responsibility is that the partner really assigns someone with authority over its bench, not a figurehead.`,
    } },

    { t: 'h', id: 'partner-selection', text: { zh: 'Partner selection 同 partner 行業 IP', en: 'Partner selection and partner industry IP' } },
    {
      t: 'matrix',
      m: {
        title: { zh: '揀 partner 嘅六個準則', en: 'Six criteria for choosing the partner' },
        cols: [{ zh: '準則', en: 'Criterion' }, { zh: '問乜', en: 'What to ask' }, { zh: '點解重要', en: 'Why it matters' }, { zh: '點樣驗證', en: 'How to verify' }],
        rows: [
          { head: { zh: '行業 IP', en: 'Industry IP' }, cells: [
            { zh: '你有乜現成嘅 accelerator、data model、預製 agent 係啱呢個行業嘅？', en: 'What accelerators, data models or pre-built agents do you already have for this industry?' },
            { zh: '縮短 time to value；係對付通用 platform 簡報嘅差異化', en: 'Shortens time to value; the differentiator against a generic platform pitch' },
            { zh: '要求 demo 用真實結構嘅 data，唔好睇 slide；問邊個客用緊', en: 'Ask for a demo on realistically structured data, not slides; ask which customer runs it' },
          ] },
          { head: { zh: '同客嘅現成 MSA', en: 'Existing MSA with the customer' }, cells: [
            { zh: 'MSA 仲有效嗎？覆唔覆蓋呢類工作同呢個法律實體？', en: 'Is the MSA still valid? Does it cover this type of work and this legal entity?' },
            { zh: '慳返法務同 vendor 引入嘅幾個月 [!conv]', en: 'Saves the months of legal and vendor onboarding [!conv]' },
            { zh: '請 partner 出示 MSA 生效日期同範圍條款；同客嘅 procurement 核對', en: 'Ask the partner for the MSA’s effective dates and scope clause; confirm with customer procurement' },
          ] },
          { head: { zh: 'Bench capacity', en: 'Bench capacity' }, cells: [
            { zh: '邊幾個具名嘅人、幾時可以開工？', en: 'Which named people can start, and when?' },
            { zh: '贏咗但冇人做，go-live 就 latency，consumption 就 latency', en: 'A win with nobody to deliver delays go-live and therefore consumption' },
            { zh: '要名單同履歷，唔好只要人數；問佢哋而家喺邊個項目', en: 'Ask for names and CVs, not a headcount; ask which project they are on now' },
          ] },
          { head: { zh: '認證同 competency', en: 'Certifications and competency' }, cells: [
            { zh: '相關 competency 攞咗未？幾多人有相關認證？', en: 'Is the relevant competency earned? How many people hold relevant certifications?' },
            { zh: 'GCPN 用 competency（Capacity + Capability）取代咗 specialization [!fact]；部分資金同獎勵可能同佢掛鈎 [!assume]', en: 'GCPN replaced specializations with competencies (Capacity + Capability) [!fact]; some funding and incentives may depend on them [!assume]' },
            { zh: '喺 partner catalog 核對，唔好只聽 partner 講', en: 'Check the partner directory rather than taking the partner’s word' },
          ] },
          { head: { zh: 'Multi-cloud 傾向', en: 'Multi-cloud bias' }, cells: [
            { zh: '你喺呢個客嘅團隊，業績係計邊朵雲？', en: 'On which cloud is your team at this customer measured?' },
            { zh: '大型 GSI 每朵雲都有 practice；客戶主管會推佢自己有獎金嗰朵', en: 'Large GSIs have a practice for every cloud; the account lead pushes the one that pays them' },
            { zh: '直接問；睇佢哋喺呢個客過去三個項目用邊朵雲', en: 'Ask directly; look at which cloud their last three projects at this customer used' },
          ] },
          { head: { zh: 'Delivery 往績', en: 'Delivery track record' }, cells: [
            { zh: '上三個同類項目，有幾多個上咗 production？用咗幾耐？', en: 'Of your last three similar projects, how many reached production, and how long did they take?' },
            { zh: 'Pilot 做得靚唔等於上到線；往績係最好嘅預測', en: 'A good pilot is not a go-live; track record is the best predictor' },
            { zh: '搵 reference 客傾；睇公開客戶故事有冇具體數字', en: 'Speak to reference customers; check public customer stories for concrete numbers' },
          ] },
        ],
        caption: { zh: `準則係行業慣例 [!conv]。Google 內部點樣配對 partner 冇公開；公開嘅工具有 Partner Finder [!fact]。`, en: `The criteria are industry convention [!conv]. How Google matches partners internally is not public; a publicly named tool is Partner Finder [!fact].` },
      },
    },
    {
      t: 'cards', cols: 3,
      items: [
        { kind: 'transform', tag: { zh: 'Partner IP 第一類', en: 'Partner IP, type 1' }, title: { zh: 'Accelerator（加速器）', en: 'Accelerators' }, body: { zh: `現成嘅 migration 工具、pipeline 範本、測試套件。將「由零寫起」變成「改設定」。例：data warehouse migration 時自動比對新舊結果嘅工具。`, en: `Ready-made migration tooling, pipeline templates, test suites. They turn "write from scratch" into "configure". Example: a tool that automatically reconciles old and new results during a warehouse migration.` } },
        { kind: 'store', tag: { zh: 'Partner IP 第二類', en: 'Partner IP, type 2' }, title: { zh: '行業 data model', en: 'Industry data models' }, body: { zh: `某個行業嘅標準表結構同 metric 定義（保單、claims、KYC）。冇佢，頭三個月都係同業務爭論「乜嘢叫一單 claims」。`, en: `Standard table structures and metric definitions for an industry (policies, claims, KYC). Without one, the first three months go on arguing with the business about what counts as a claim.` } },
        { kind: 'ai', tag: { zh: 'Partner IP 第三類', en: 'Partner IP, type 3' }, title: { zh: '預製 agent', en: 'Pre-built agents' }, body: { zh: `針對一個業務流程嘅 agent，連埋 prompt、工具、評測集同人手覆核流程。公開數字：Google 嘅文章提過 TCS 有 3,000+ 個行業 agent [!fact]；傳媒報道 Accenture 喺 Google Cloud 上面建咗 450+ 個。但「已建」「已 go-live」「已上架」各間計法唔同，冇 audit。`, en: `An agent for one business process, shipped with prompts, tools, an evaluation set and a human-review flow. Public figures: a Google post cites 3,000+ industry agents at TCS [!fact]; press reports put Accenture at 450+ agents built on Google Cloud. But "built", "live" and "listed" are counted differently by each firm and none is audited.` } },
      ],
    },
    { t: 'callout', kind: 'key', title: { zh: '點解 partner IP 係差異化', en: 'Why partner IP is the differentiator' }, body: {
      zh: `Competitor 嘅簡報通常係 platform 功能：model 幾強、connector 幾多。客聽完要自己諗點樣變成一個 claims 流程。你帶住一個已經有 claims data model 同 agent 嘅 partner 入去，簡報就變成「第八個星期，呢個流程喺你嘅 data 上面行緊」。評估準則由「邊個 platform 好」變成「邊個最快交到結果」，而呢條題目，冇行業 IP 嘅 competitor 答唔到。

**技術差異化同一個道理**：唔好講功能清單，講一個只有你做到、而且對呢個客嘅結果有關係嘅機制。例如「你嘅 Snowflake data 唔使搬，agent 原地讀到」比「我哋有 lakehouse」有用十倍。

誠實一面：partner IP 嘅 quality 參差好大。一個叫 accelerator 嘅 PowerPoint 唔係 IP。上面個表嘅「點樣驗證」一欄就係防呢樣。`,
      en: `A competitor's pitch is usually platform features: how strong the model, how many connectors. The customer must then work out how that becomes a claims process. Walk in with a partner that already has a claims data model and agents, and the pitch becomes "in week eight this process is running on your data". The criterion moves from "which platform is better" to "who delivers the outcome soonest", a question a competitor without industry IP cannot answer.

**Technical differentiation follows the same rule**: not a feature list but one mechanism only you offer that matters to this customer's outcome. "Your Snowflake data does not move; the agent reads it in place" is worth ten times "we have a lakehouse".

The honest side: partner IP varies widely in quality. A PowerPoint called an accelerator is not IP. The "how to verify" column above exists for that.`,
    } },

    { t: 'h', id: 'rfp', text: { zh: 'RFP 影響：早到同遲到', en: 'RFP influence: arriving early and arriving late' } },
    {
      t: 'steps',
      items: [
        { title: { zh: '早到：教育，唔係代寫', en: 'Early: educate, do not ghost-write' }, body: { zh: `做法 [!conv]：辦 architecture workshop、分享參考 architecture 同公開案例、建議以業務結果做評估準則（例如「原地讀取現有 data warehouse」「幾耐 go-live」「有冇 audit 線索」）。全部係任何 vendor 都可以公開做嘅事。`, en: `Practice [!conv]: run architecture workshops, share reference architectures and public case studies, suggest outcome-based criteria (for example "reads the existing warehouse in place", "time to production", "audit trail present"). All are things any vendor may do openly.` } },
        { title: { zh: '操守界線', en: 'The ethical line' }, body: { zh: `唔做：攞 competitor 報價或者機密文件、代客寫規格而唔披露、送禮換取資料、喺公營 procurement 嘅靜默期接觸評審。Partner 同樣受約束：partner 越界，platform vendor 一樣會被牽連。唔肯定就問法務。`, en: `Not done: obtaining competitor pricing or confidential documents, writing the specification for the customer without disclosure, gifts in exchange for information, contacting evaluators during a public-sector quiet period. The partner is bound too: if the partner crosses the line, the platform vendor is implicated. When unsure, ask legal.` } },
        { title: { zh: '遲到第一步：診斷', en: 'Late, step one: diagnose' }, body: { zh: `睇 RFP 嘅用字：係咪用咗某個 competitor 嘅產品名詞？準則係咪計功能數量？有冇 partner 已經喺入面？呢幾樣話你知準則係邊個影響過。`, en: `Read the RFP's language: does it use a competitor's product vocabulary? Do the criteria count features? Is a partner already inside? These reveal who shaped it.` } },
        { title: { zh: '遲到第二步：三個選擇', en: 'Late, step two: three options' }, body: { zh: `（1）**重新定義**：經一個有關係嘅 partner 見 economic buyer，提出一個 RFP 冇問但佢關心嘅結果，爭取加一條準則或者一個獨立 pilot。（2）**收窄**：唔投全部，只投你有結構性優勢嘅一部分，以共存姿態入場。（3）**唔投**：寫一封有禮貌嘅 no-bid，講明你見到嘅風險，留返下一次嘅門。陪跑要用 CE 同 partner 嘅人手，係有成本嘅。`, en: `(1) **Reframe**: through a partner with relationships, reach the economic buyer with an outcome the RFP did not ask about, and win an added criterion or a separate pilot. (2) **Narrow**: do not bid the whole thing; bid the part where you have a structural advantage and enter as coexistence. (3) **No-bid**: send a courteous no-bid that names the risks you see and keeps the door open for next time. Being column fodder costs CE and partner effort.` } },
      ],
    },

    { t: 'h', id: 'displace-coexist', text: { zh: '取代定共存', en: 'Competitive displacement or coexistence' } },
    {
      t: 'matrix',
      m: {
        cols: [{ zh: '', en: '' }, { zh: '取代（displacement）', en: 'Displacement' }, { zh: '共存（coexistence）', en: 'Coexistence' }],
        rows: [
          { head: { zh: '幾時啱', en: 'When it fits' }, cells: [
            { zh: '現任 contract 12 個月內到期；客對現任有具體不滿（成本、效能、鎖定）；有高層 sponsor 肯承擔 migration 風險', en: 'Incumbent contract ends within 12 months; a concrete grievance exists (cost, performance, lock-in); a sponsor will carry migration risk' },
            { zh: '現任啱啱 renewal 或者用得滿意；新 workload（agent、real-time）係現任做得唔好嘅；客唔想搬 data', en: 'Incumbent just renewed or is liked; the new workload (agents, real time) is one the incumbent does poorly; the customer does not want to move data' },
          ] },
          { head: { zh: '技術手法', en: 'Technical approach' }, cells: [
            { zh: 'Migration：SQL transformation、data 搬遷、雙軌運行同比對', en: 'Migration: SQL translation, data transfer, parallel run and reconciliation' },
            { zh: '聯邦讀取：經 [[borderless-lakehouse|borderless Lakehouse]] 嘅 catalog federation 原地讀 Iceberg 表；connector 讀文件', en: 'Federated access: catalog federation in the [[borderless-lakehouse|borderless Lakehouse]] reads Iceberg tables in place; connectors read documents' },
          ] },
          { head: { zh: 'Partner 類型', en: 'Partner type' }, cells: [
            { zh: '有 migration 工廠嘅 SI', en: 'SI with a migration factory' },
            { zh: '有行業 agent 或者 AI 工程能力嘅 partner', en: 'Partner with industry agents or AI engineering depth' },
          ] },
          { head: { zh: '風險', en: 'Risk' }, cells: [
            { zh: '週期長、現任會大幅減價反擊、migration 延誤會傷信譽', en: 'Long cycle, the incumbent counters with deep discount, a slipped migration damages credibility' },
            { zh: '初期 consumption 細；現任可以之後推出同類功能將你擠走', en: 'Small initial consumption; the incumbent may later ship a similar feature and squeeze you out' },
          ] },
          { head: { zh: '之後', en: 'Afterwards' }, cells: [
            { zh: '成功就係大 commit', en: 'Success means a large commit' },
            { zh: '用第一個 workload 建立信任同 data 基礎，等 renewal 窗口先傾取代', en: 'Use workload one to build trust and a data foundation; raise displacement at the renewal window' },
          ] },
        ],
        caption: { zh: `誠實講：如果個客全部押喺 Microsoft、用例係 Office 入面嘅生產力，Copilot 係合理答案，硬撼係嘥資源。Catalog federation（Snowflake Horizon、Databricks Unity Catalog、AWS Glue）同 cross-cloud caching 係 2026 年 11 月 2 日 GA [!fact]。`, en: `Honestly: if the customer is all-in on Microsoft and the use case is productivity inside Office, Copilot is a reasonable answer and a frontal attack wastes resources. Catalog federation (Snowflake Horizon, Databricks Unity Catalog, AWS Glue) and cross-cloud caching went GA on 2 November 2026 [!fact].` },
      },
    },

    { t: 'h', id: 'commercial', text: { zh: '商務談判：三張 contract 一齊簽', en: 'Commercial negotiation: three contracts signed together' } },
    {
      t: 'flow',
      d: {
        title: { zh: '錢由邊度嚟、去邊度', en: 'Where the money comes from and goes' },
        cols: [
          { label: { zh: '客嘅預算', en: 'Customer budgets' }, nodes: [
            { id: 'commit', label: { zh: '雲 commit', en: 'Cloud commit' }, kind: 'source', note: { zh: '客承諾喺一段時間內用某個金額，換取 discount。Google 文件用 commitment 呢個字 [!fact]。條款同 discount 水平冇公開。', en: 'The customer commits to spend an amount over a term in return for discount. Google’s documentation uses the word commitment [!fact]. Terms and discount levels are not public.' } },
            { id: 'svc', label: { zh: 'Services 預算', en: 'Services budget' }, kind: 'source', note: { zh: '通常係另一個預算，好多時喺業務線。Professional Services 唔計入 commit drawdown [!fact]。', en: 'Usually a separate budget, often in the business line. Professional Services are excluded from commit drawdown [!fact].' } },
          ] },
          { label: { zh: 'Contract', en: 'Contracts' }, nodes: [
            { id: 'order', label: { zh: 'Commit contract', en: 'Commit contract' }, kind: 'gov' },
            { id: 'mp', label: 'Private offer', sub: 'Marketplace', kind: 'gov', note: { zh: 'Marketplace 上嘅 ISV 軟件用 private offer 議價。合資格嘅 Marketplace 開支 100% 計入 commit [!fact]，有例外項目。經 channel partner 嘅 private offer 100% 計入，上限係「可容許嘅 25%」[!fact]。', en: 'ISV software on the Marketplace is negotiated as a private offer. Eligible Marketplace spend counts 100% toward the commitment [!fact], with exclusions. Channel private offers count at 100% "up to an allowable 25% cap" [!fact].' } },
            { id: 'sow', label: 'SOW', sub: { zh: '喺 MSA 之下', en: 'under the MSA' }, kind: 'gov', note: { zh: '每個項目嘅範圍、delivery 物、價錢、假設、acceptance。有現成 MSA 就只需要簽 SOW。', en: 'Per-engagement scope, deliverables, price, assumptions, acceptance. With an MSA in place only the SOW needs signing.' } },
          ] },
          { label: { zh: '收錢嘅人', en: 'Who is paid' }, nodes: [
            { id: 'g', label: 'Google Cloud', sub: 'consumption', kind: 'store' },
            { id: 'isv', label: 'ISV', sub: { zh: '扣 marketplace 費', en: 'less marketplace fee' }, kind: 'app', note: { zh: 'Marketplace 收費（2025 年 5 月）：標準 3%；private offer 新 deal 少過 100 萬美元 3%、100 萬至 1,000 萬 2%、1,000 萬以上 1.5% [!fact]。', en: 'Marketplace fee (May 2025 schedule): standard 3%; private offer new deal under US$1M 3%, US$1M–10M 2%, US$10M and above 1.5% [!fact].' } },
            { id: 'p', label: { zh: 'Partner', en: 'Partner' }, sub: 'services', kind: 'transform' },
          ] },
        ],
        edges: [
          { from: 'commit', to: 'order' }, { from: 'commit', to: 'mp', label: { zh: 'drawdown', en: 'drawdown' } }, { from: 'svc', to: 'sow' },
          { from: 'order', to: 'g', animated: true }, { from: 'mp', to: 'isv', animated: true }, { from: 'sow', to: 'p', animated: true },
        ],
        caption: { zh: `重點：partner 嘅 services 同雲 commit 係兩個唔同嘅預算，除非 services 被包裝成合資格嘅 Marketplace 產品。所以「客有 commit 餘額」唔代表「有錢請 partner」。`, en: `The point: partner services and the cloud commit are two different budgets, unless the services are packaged as an eligible Marketplace product. So "the customer has commit headroom" does not mean "there is money to pay the partner".` },
      },
    },
    {
      t: 'matrix',
      m: {
        title: { zh: '邊個可以減乜價', en: 'Who discounts what' },
        cols: [{ zh: '項目', en: 'Item' }, { zh: '邊個決 pricing 錢', en: 'Who sets the price' }, { zh: '常見槓桿', en: 'Typical levers' }, { zh: 'Partner manager 留意', en: 'What the partner manager watches' }],
        rows: [
          { head: { zh: '雲 consumption', en: 'Cloud consumption' }, cells: [
            { zh: 'Platform vendor （透過 AE 同內部批核）', en: 'The platform vendor (through the AE and internal approval)' },
            { zh: 'Commit 金額同年期換 discount [!conv]；產品層面嘅 committed-use discount', en: 'Commit size and term in exchange for discount [!conv]; product-level committed-use discounts' },
            { zh: 'Partner 唔可以代 platform vendor 承諾 discount；discount 水平冇公開 [!assume]', en: 'A partner cannot promise the vendor’s discount; levels are not public [!assume]' },
          ] },
          { head: { zh: 'Partner services', en: 'Partner services' }, cells: [
            { zh: 'Partner', en: 'The partner' },
            { zh: '人天價、offshore 比例、固 pricing 定 T&M、分期', en: 'Day rates, offshore mix, fixed price or T&M, phasing' },
            { zh: 'Platform vendor 嘅 funding （如有）係補 partner 嘅成本，唔係 platform vendor 幫 partner pricing', en: 'Vendor funding (where available) offsets the partner’s cost; the vendor does not set the partner’s price' },
          ] },
          { head: { zh: 'ISV 軟件', en: 'ISV software' }, cells: [
            { zh: 'ISV（private offer）', en: 'The ISV (private offer)' },
            { zh: '年期、usage、經 Marketplace 買可以用 commit', en: 'Term, volume, buying through the Marketplace to use the commit' },
            { zh: '首次購買合資格 ISV 方案有最多 3% 嘅 Google Cloud credit 計劃 [!fact]', en: 'A credit programme gives up to 3% in Google Cloud credits on a first eligible ISV purchase [!fact]' },
          ] },
          { head: { zh: '轉售（resell）', en: 'Resell' }, cells: [
            { zh: '做 reseller 嘅 partner，喺 platform vendor 畀嘅價之上', en: 'The reselling partner, on top of the price the vendor gives it' },
            { zh: 'Reseller 讓出自己嘅 margin', en: 'The reseller gives up its own margin' },
            { zh: '轉售 margin 好薄（單位數至十幾 %）[!conv]，partner 冇乜空間再減', en: 'Resale margin is thin (single digits to low teens) [!conv]; the partner has little left to give' },
          ] },
        ],
      },
    },
    { t: 'callout', kind: 'warn', title: { zh: '最常見嘅談判失誤', en: 'The most common negotiation mistake' }, body: {
      zh: `三張 contract 三個時間表：commit 簽咗，但 SOW 卡喺 procurement，partner 開唔到工，consumption 係零，客開始質疑個 commit。解法係喺 Stage 2 已經問清楚 **paper process**（MEDDPICC 入面多出嚟嗰個 P）：邊個簽、要幾耐、partner 有冇 MSA。有現成 MSA 嘅 partner，喺呢度值幾個月 [!conv]。`,
      en: `Three contracts, three timetables: the commit is signed, the SOW is stuck in procurement, the partner cannot start, consumption is zero and the customer begins to question the commit. The fix is to ask about the **paper process** (the extra P in MEDDPICC) back at Stage 2: who signs, how long it takes, whether the partner holds an MSA. A partner with an MSA in place is worth months here [!conv].`,
    } },

    { t: 'h', id: 'poc-to-expansion', text: { zh: '由 POC 到 production 到擴張', en: 'From proof of concept to production to expansion' } },
    {
      t: 'steps',
      items: [
        { title: { zh: 'POC：success criteria 喺開始之前簽', en: 'POC: success criteria signed before it starts' }, body: { zh: `POC 係用嚟消除一個具名嘅風險，唔係用嚟「睇下得唔得」。開始之前要有：可量度嘅標準、baseline、客方負責人、結束日期、達標之後嘅 production 路線、退出條件。細節同檢查器喺 [投資與 delivery 紀律](/gcp/roi/rigor/)。`, en: `A POC exists to remove one named risk, not to "see if it works". Before it starts there must be: measurable criteria, a baseline, a customer owner, an end date, the production path that follows success, and exit criteria. Detail and a checker are in [Investment and delivery discipline](/gcp/roi/rigor/).` } },
        { title: { zh: 'Production deployment：另一套要求', en: 'Production deployment: a different set of requirements' }, body: { zh: `Pilot 用樣本 data 同寬鬆 permission 就得；production 要過 security 評審、data residency、identity 整合、監控、disaster recovery 同 user 培訓。一個喺 pilot 贏咗但設計唔 compliance 嘅方案，會喺呢度死。所以 pilot 第一日就要用 production 嘅 architecture 做，就算規模細。`, en: `A pilot survives on sample data and loose permissions; production must pass security review, data residency, identity integration, monitoring, disaster recovery and user training. A design that wins the pilot but is not compliant dies here. So the pilot should be built on the production architecture from day one, even at small scale.` } },
        { title: { zh: '擴張：第二個 workload', en: 'Expansion: the second workload' }, body: { zh: `Land → expand。第一個 workload 留低嘅嘢（data 接通咗、governance 過咗審、團隊識用）令第二個嘅邊際成本低好多。Cognizant 公開講過一個電訊客：第一個項目帶出十幾個新用例 [!fact]。Partner manager 要做嘅，係喺第一個 workload go-live 之前，已經同 partner 寫好擴張 backlog，同埋量度第一個嘅價值：冇數字，就冇第二個。`, en: `Land, then expand. What workload one leaves behind (data connected, governance approved, a team that knows the tools) makes workload two far cheaper at the margin. Cognizant has publicly described a telecom customer where the first engagement surfaced a dozen more use cases [!fact]. The partner manager's part is to have the expansion backlog written with the partner before workload one goes live, and to measure the value of the first: without a number there is no second.` } },
      ],
    },

    { t: 'h', id: 'meddicc', text: { zh: 'MEDDICC 套落聯合 pursuit', en: 'MEDDICC on a joint pursuit' } },
    { t: 'p', body: {
      zh: `[[meddicc|MEDDICC]] 係通用嘅資格評估框架，唔係任何一間雲 vendor 專有 [!conv]。聯合 pursuit 嘅分別係：每一格都有兩個可能嘅資料來源，而 partner 嗰邊通常識得更深。`,
      en: `[[meddicc|MEDDICC]] is a general qualification framework, not proprietary to any cloud vendor [!conv]. The difference in a joint pursuit is that each cell has two possible sources of evidence, and the partner's is often the deeper one.`,
    } },
    {
      t: 'matrix',
      m: {
        title: { zh: 'MEDDICC：platform vendor + partner', en: 'MEDDICC: platform vendor + partner' },
        cols: [{ zh: '字母', en: 'Letter' }, { zh: '要有嘅證據', en: 'Evidence required' }, { zh: 'Platform vendor 通常帶乜', en: 'What the vendor typically brings' }, { zh: 'Partner 通常帶乜', en: 'What the partner typically brings' }, { zh: '紅旗', en: 'Red flag' }],
        rows: [
          { head: 'M · Metrics', cells: [
            { zh: '客認同嘅業務數字同 baseline', en: 'A customer-agreed business number and its baseline' },
            { zh: '同類客嘅公開基準', en: 'Public benchmarks from similar customers' },
            { zh: '客內部嘅真實 baseline （佢哋做過個流程）', en: 'The real internal baseline (they have run the process)' },
            { zh: 'Metric 係技術 metric （latency、準確率），冇業務數字', en: 'Only technical metrics (latency, accuracy), no business number' },
          ] },
          { head: 'E · Economic buyer', cells: [
            { zh: '見過面，佢親口講過優先次序', en: 'Met in person and has stated the priority' },
            { zh: '高層對高層嘅會面', en: 'An executive-to-executive meeting' },
            { zh: '通常係 partner 先識（業務線關係）', en: 'Often known first by the partner (business-line relationship)' },
            { zh: '「佢好忙，由我轉達」', en: '"She is busy; I will relay it"' },
          ] },
          { head: 'D · Decision criteria', cells: [
            { zh: '寫低咗、排咗權重嘅準則', en: 'Written, weighted criteria' },
            { zh: 'Architecture 觀點同差異化機制', en: 'Architectural point of view and differentiating mechanism' },
            { zh: '行業 IP 令「time to value」成為準則', en: 'Industry IP that makes time to value a criterion' },
            { zh: '準則用咗 competitor 嘅產品名詞', en: 'The criteria use a competitor’s product vocabulary' },
          ] },
          { head: 'D · Decision process', cells: [
            { zh: '邊個委員會、邊個次序、邊個日期', en: 'Which committees, in what order, on what dates' },
            { zh: 'Security 同 architecture 評審所需文件', en: 'Documents for security and architecture review' },
            { zh: '知道內部真實流程同邊個實際話事', en: 'Knows the real internal process and who actually decides' },
            { zh: '冇人講得出下一個具體日期', en: 'Nobody can name the next concrete date' },
          ] },
          { head: 'P · Paper process', cells: [
            { zh: '法務、procurement、vendor 引入嘅步驟同時間', en: 'Legal, procurement and vendor-onboarding steps and durations' },
            { zh: 'Platform contract 範本同 Marketplace 路徑', en: 'Platform contract templates and the Marketplace route' },
            { zh: '現成 MSA，只需要 SOW', en: 'An MSA in place, so only an SOW is needed' },
            { zh: '到 Stage 4 先第一次見 procurement', en: 'First meeting with procurement happens at Stage 4' },
          ] },
          { head: 'I · Identify pain', cells: [
            { zh: '痛點有金額、有時限、有負責人', en: 'Pain with an amount, a deadline and an owner' },
            { zh: '將痛點連去一個具體 workload', en: 'Links the pain to a specific workload' },
            { zh: '日日見到個痛點點樣發生', en: 'Sees daily how the pain occurs' },
            { zh: '「想探索下 AI」', en: '"We want to explore AI"' },
          ] },
          { head: 'C · Champion', cells: [
            { zh: '有影響力、有得益、肯做有代價嘅事', en: 'Has influence, has a personal win, will do something that costs them' },
            { zh: '畀 champion 內部用嘅材料', en: 'Material the champion can use internally' },
            { zh: '長期合作建立嘅個人信任', en: 'Personal trust built over years of work' },
            { zh: '只得一個聯絡人，冇做過任何有代價嘅事', en: 'One contact who has never done anything costly for you' },
          ] },
          { head: 'C · Competition', cells: [
            { zh: '知道 competitor 係邊個、佢哋嘅 sponsor 係邊個、「乜都唔做」呢個選項幾強', en: 'Who the competitors are, who sponsors them, and how strong "do nothing" is' },
            { zh: 'Competitor 產品同 pricing 嘅認識', en: 'Knowledge of competitor products and pricing' },
            { zh: '知道現任 vendor 嘅 delivery 口碑同 renewal 日期', en: 'Knows the incumbent’s delivery reputation and renewal date' },
            { zh: '以為冇 competitor', en: 'Believing there is no competition' },
          ] },
        ],
        caption: { zh: `MEDDPICC 就係加咗 Paper process 呢一行。對 partner manager 嚟講，P 同 E 兩行最能夠顯示 partner 嘅價值。`, en: `MEDDPICC is MEDDICC with the Paper process row added. For a partner manager, the P and E rows show the partner's value most clearly.` },
      },
    },

    { t: 'h', id: 'who-does-what', text: { zh: '每個階段邊個做乜', en: 'Who does what at each stage' } },
    {
      t: 'matrix',
      m: {
        title: { zh: '角色分工（慣例，唔係 Google 官方 RACI）', en: 'Role split (convention, not an official Google RACI)' },
        cols: [{ zh: '階段', en: 'Stage' }, 'Google AE', { zh: 'Customer engineer', en: 'Customer engineer' }, { zh: 'Partner manager', en: 'Partner manager' }, { zh: 'Partner sales', en: 'Partner sales' }, { zh: 'Partner delivery', en: 'Partner delivery' }, { zh: '客', en: 'Customer' }],
        highlight: 2,
        rows: [
          { head: { zh: '0 發掘', en: '0 Prospect' }, cells: [
            { zh: '揀 account，砌假設', en: 'Picks accounts, forms the hypothesis' }, { zh: '提供 point of view', en: 'Supplies a point of view' },
            { zh: '做 whitespace；揀帶邊個 partner', en: 'Runs whitespace; chooses which partner to bring' },
            { zh: '帶關係同內部消息', en: 'Brings relationships and inside knowledge' }, { zh: '—', en: '—' }, { zh: '講痛點', en: 'Voices the pain' },
          ] },
          { head: { zh: '1 資格', en: '1 Qualify' }, cells: [
            { zh: '擁有 MEDDICC；見 economic buyer', en: 'Owns MEDDICC; meets the economic buyer' }, { zh: '初步可行性', en: 'First feasibility view' },
            { zh: '處理 deal registration 同 partner 衝突', en: 'Handles deal registration and partner conflict' },
            { zh: '登記機會；確認 MSA 同 bench', en: 'Registers the deal; confirms MSA and bench' }, { zh: '粗略評估', en: 'Rough assessment' }, { zh: '確認 sponsor', en: 'Confirms a sponsor' },
          ] },
          { head: { zh: '2 探索', en: '2 Discover' }, cells: [
            { zh: '管 sponsor 同 business case', en: 'Manages sponsor and business case' }, { zh: '帶 discovery 同目標 architecture', en: 'Leads discovery and target architecture' },
            { zh: '申請同管 workshop 資金；對齊 IP', en: 'Requests and governs workshop funding; aligns IP' },
            { zh: '粗略 SOW 同 pricing', en: 'Rough SOW and price' }, { zh: '帶 accelerator 同 data model', en: 'Brings accelerators and data models' }, { zh: '畀 baseline 同 data permission', en: 'Provides baseline and data access' },
          ] },
          { head: { zh: '3 Technical win', en: '3 Technical win' }, cells: [
            { zh: '保持 economic buyer 參與', en: 'Keeps the economic buyer engaged' }, { zh: '擁有 POC 範圍同技術評審', en: 'Owns POC scope and technical review' },
            { zh: '管 POC 資金、success criteria、stage-gate', en: 'Governs POC funding, success criteria, stage-gates' },
            { zh: '準備 production SOW', en: 'Prepares the production SOW' }, { zh: '落手做 POC', en: 'Builds the POC' }, { zh: '簽 success criteria 同 acceptance', en: 'Signs criteria and acceptance' },
          ] },
          { head: { zh: '4 談判', en: '4 Negotiate' }, cells: [
            { zh: '帶 commit 談判', en: 'Leads the commit negotiation' }, { zh: 'Consumption 估算', en: 'Consumption estimate' },
            { zh: '檢查 SOW；對齊三張 contract 嘅時間', en: 'Reviews the SOW; aligns timing of the three contracts' },
            { zh: '談 SOW；處理 private offer', en: 'Negotiates the SOW; handles the private offer' }, { zh: '確認估算同人手', en: 'Confirms estimate and staffing' }, { zh: 'Procurement、法務、簽署', en: 'Procurement, legal, signature' },
          ] },
          { head: { zh: '5 go-live', en: '5 Deploy' }, cells: [
            { zh: '保持高層關係', en: 'Maintains the executive relationship' }, { zh: 'Architecture 同 compliance 檢查', en: 'Architecture and compliance checks' },
            { zh: '追 milestone；放資金 tranche', en: 'Tracks milestones; releases funding tranches' },
            { zh: '管 change order', en: 'Manages change orders' }, { zh: 'Delivery、變更管理、培訓', en: 'Delivery, change management, training' }, { zh: 'Production acceptance', en: 'Production acceptance' },
          ] },
          { head: { zh: '+ 擴張', en: '+ Expand' }, cells: [
            { zh: 'Account planning', en: 'Account planning' }, { zh: '下一個 workload 嘅觀點', en: 'Point of view on the next workload' },
            { zh: '檢討 partner ROI；決定加碼定減碼', en: 'Reviews partner investment return; decides to increase or reduce' },
            { zh: '帶下一個機會', en: 'Brings the next opportunity' }, { zh: 'Managed services', en: 'Managed services' }, { zh: '做 reference', en: 'Acts as reference' },
          ] },
        ],
        caption: { zh: `Customer engineer 係 Google 對技術售前嘅叫法 [!conv]。有啲公司將 partner manager 分成 partner sales manager（跟 deal）同 partner development manager（跟 partner 能力）；職銜各處唔同。`, en: `Customer engineer is Google's term for technical pre-sales [!conv]. Some companies split the partner manager into a partner sales manager (works live deals) and a partner development manager (builds partner capability); titles vary.` },
      },
    },

    { t: 'h', id: 'failure-patterns', text: { zh: '每個階段嘅失敗模式同早期訊號', en: 'Failure patterns by stage and their early signals' } },
    {
      t: 'matrix',
      m: {
        cols: [{ zh: '階段', en: 'Stage' }, { zh: '失敗模式', en: 'Failure pattern' }, { zh: '最早見到嘅訊號', en: 'Earliest visible signal' }, { zh: 'Partner manager 可以做乜', en: 'What the partner manager can do' }],
        rows: [
          { head: '0–1', cells: [{ zh: '同一個機會兩個 partner 爭', en: 'Two partners claim the same opportunity' }, { zh: '兩份登記，或者 AE 分別同兩邊講咗唔同嘅嘢', en: 'Two registrations, or the AE has told each side something different' }, { zh: '即日講清楚規則同決定；拖得越耐，兩邊都唔再信你', en: 'State the rule and the decision the same day; the longer it drifts, the less either trusts you' }] },
          { head: '1', cells: [{ zh: '冇 economic buyer 嘅「機會」', en: 'An "opportunity" with no economic buyer' }, { zh: '三次會議都係同一個中層', en: 'Three meetings, same mid-level contact' }, { zh: '問 partner 邊個識業務線；冇人識就降級做培育', en: 'Ask which partner knows the business line; if none, downgrade to nurture' }] },
          { head: '2', cells: [{ zh: 'Partner 同 platform vendor 講兩個故事', en: 'Partner and vendor tell two stories' }, { zh: '客問「你哋邊個講嘅先啱？」', en: 'The customer asks "which of you is right?"' }, { zh: '開一次內部對齊會，定一份聯合方案同一個發言人', en: 'Hold one internal alignment session; agree one joint solution and one voice' }] },
          { head: '3', cells: [{ zh: 'POC 冇 success criteria', en: 'A POC without success criteria' }, { zh: 'Charter 入面冇數字、冇日期', en: 'The charter has no numbers and no dates' }, { zh: '冇標準就唔放資金', en: 'No criteria, no funding' }] },
          { head: '4', cells: [{ zh: 'SOW 卡喺 procurement', en: 'SOW stuck in procurement' }, { zh: 'Stage 2 冇人問過 paper process', en: 'Nobody asked about the paper process at Stage 2' }, { zh: '優先用有 MSA 嘅 partner；或者提早開始 vendor 引入', en: 'Prefer the partner with an MSA; or start vendor onboarding early' }] },
          { head: '5', cells: [{ zh: '簽咗但冇 consumption', en: 'Signed but no consumption' }, { zh: 'Go-live 日期第二次延後', en: 'The go-live date slips a second time' }, { zh: '搵出卡住嘅依賴（data、security、人手），升級去三邊 sponsor', en: 'Find the blocking dependency (data, security, staffing) and escalate to the three sponsors' }] },
          { head: '+', cells: [{ zh: '第一個 workload 之後冇下文', en: 'Nothing follows workload one' }, { zh: '冇人量度過價值', en: 'Nobody measured the value' }, { zh: 'Go-live 前已經寫好價值量度方法同擴張 backlog', en: 'Write the value measurement and expansion backlog before go-live' }] },
        ],
      },
    },

    { t: 'say', audience: { zh: '面試官問：你點樣同 partner 一齊做一個 pursuit？', en: 'Interviewer: how do you run a pursuit with a partner?' },
      en: `I start before there is an RFP. I use whitespace analysis to pick the account and the workload, then I choose the partner on six things: industry IP, an existing MSA with the customer, real bench capacity, competency, which cloud their team is paid on, and whether their last projects reached production. From there the AE owns the commercial relationship, the customer engineer owns the architecture, the partner owns delivery, and my job is to keep three contracts and one funding decision moving toward the same go-live date.`,
      zh: `我喺未有 RFP 之前開始。用 whitespace 分析揀 account 同 workload，再按六樣嘢揀 partner：行業 IP、同客嘅現成 MSA、真實 bench 人手、competency、佢個團隊係計邊朵雲嘅數、同埋佢上幾個項目有冇上到 production。之後 AE 管商務關係，CE 管 architecture，partner 管 delivery，我嘅工作係令三張 contract 同一個資金決定，向同一個 go-live 日期行。` },
    { t: 'say', audience: { zh: '對 partner 嘅客戶主管：點解要早啲帶我哋入去', en: 'To a partner account lead: why bring us in early' },
      en: `If you bring us in after the customer has written the requirements, we are both answering someone else's exam paper. Bring us in while the COO is still describing the problem, and we can shape it around your claims accelerator, which is the one thing the other side cannot copy.`,
      zh: `如果你等客寫好需求先帶我哋入去，我哋兩個都係答緊人哋出嘅試卷。趁 COO 仲描述緊個問題就帶我哋入去，我哋可以圍住你個 claims accelerator 去定義佢，而呢樣係對面抄唔到嘅。` },

    {
      t: 'quiz', id: 'quiz:deals/lifecycle',
      questions: [
        {
          q: { zh: '面試官問：「Google 嘅 Stage 1 退出條件係乜？」最好嘅答法係？', en: 'The interviewer asks: "What are Google’s Stage 1 exit criteria?" The best answer is?' },
          options: [
            { zh: '照背 MEDDICC 八個字母當係 Google 嘅標準', en: 'Recite the MEDDICC letters as Google’s standard' },
            { zh: '講明 Google 內部階段定義冇公開，然後講你會用嘅通用準則同點解', en: 'Say Google’s internal stage definitions are not public, then give the generic criteria you would use and why' },
            { zh: '話每間公司都一樣，冇分別', en: 'Say every company is the same' },
            { zh: '拒絕回答', en: 'Decline to answer' },
          ],
          answer: 1,
          explain: { zh: `Google 嘅階段定義冇公開。扮知係最差嘅答法，因為面試官知道真嘢。講明界線，再展示你嘅判斷（痛點、economic buyer、日期、deal 已登記、partner 已揀），先係高層嘅答法。`, en: `Google's stage definitions are not public. Pretending to know is the worst answer because the interviewer knows the real ones. Stating the boundary and then showing your judgement (pain, economic buyer, date, deal registered, partner chosen) is the senior answer.` },
        },
        {
          q: { zh: '客有 US$2M 未用嘅 Google Cloud commit。Partner 話：「咁我哋 US$500K 嘅實施費可以由 commit 出。」呢句說話有乜問題？', en: 'A customer has US$2M of unused Google Cloud commit. The partner says: "So our US$500K implementation fee can come out of the commit." What is wrong?' },
          options: [
            { zh: '冇問題，Marketplace 開支 100% 計入 commit', en: 'Nothing; Marketplace spend counts 100% toward the commit' },
            { zh: 'Professional Services 係 commit drawdown 嘅例外項目；services 通常要另一個預算，除非包裝成合資格嘅 Marketplace 產品', en: 'Professional Services are excluded from commit drawdown; services normally need a separate budget unless packaged as an eligible Marketplace product' },
            { zh: 'Commit 只可以用嚟買 BigQuery', en: 'The commit can only buy BigQuery' },
            { zh: 'Partner 要先升到 Diamond 先得', en: 'The partner must first reach Diamond tier' },
          ],
          answer: 1,
          explain: { zh: `Google 嘅 commit drawdown 文件寫明 Marketplace 開支 100% 計入，但列明例外，其中一項係 Professional Services [!fact]。所以「有 commit 餘額」唔等於「有錢畀 services」。要早啲搵出 services 預算喺邊個手。`, en: `Google's commit-drawdown documentation says Marketplace spend counts at 100% but lists exclusions, one of which is Professional Services [!fact]. So commit headroom does not mean money for services. Find out early who holds the services budget.` },
        },
        {
          q: { zh: '兩個 partner 可以揀。A：全球 GSI，有呢個客嘅 MSA，但佢喺呢個客嘅團隊過去三個項目都用 AWS。B：本地 AI-native boutique，有相關行業 agent，冇 MSA。Deal 係一個新嘅 agent workload，客想三個月內見到結果。你點做？', en: 'Two partners are available. A: a global GSI with an MSA at this customer, whose team there used AWS on its last three projects. B: a local AI-native boutique with relevant industry agents and no MSA. The deal is a new agent workload and the customer wants results in three months. What do you do?' },
          options: [
            { zh: '揀 A，因為 MSA 最重要', en: 'Choose A because the MSA matters most' },
            { zh: '揀 B，因為 IP 最重要，procurement 問題之後先算', en: 'Choose B because IP matters most and procurement can be sorted later' },
            { zh: '直接問 A 佢個團隊嘅激勵同邊朵雲掛鈎；如果 A 願意，探討 B 做 A 嘅 subcontractor，用 A 嘅 MSA 同 B 嘅 IP', en: 'Ask A directly which cloud its team is paid on; if A is willing, explore B subcontracting under A, using A’s MSA and B’s IP' },
            { zh: '兩個都帶去見客，等客揀', en: 'Bring both to the customer and let the customer choose' },
          ],
          answer: 2,
          explain: { zh: `三個月嘅時限令 MSA 好值錢，但一個業績計 AWS 嘅團隊可能會將個 workload 帶去 AWS。唔好估，直接問。Subcontract 係業界常見嘅組合方法 [!conv]：一個有 contract 通道，一個有 IP。風險係 A 可能唔肯，或者加太多 margin；所以要早傾。帶兩個去畀客揀，等於將你嘅工作交返畀客。`, en: `The three-month deadline makes the MSA valuable, but a team measured on AWS may steer the workload there. Do not guess; ask. Subcontracting is a common way to combine them [!conv]: one has the contract path, the other the IP. The risk is that A refuses or adds too much margin, so raise it early. Bringing both for the customer to choose hands your job back to the customer.` },
        },
        {
          q: { zh: 'POC 啱啱做完，技術團隊好滿意。一個月後冇任何進展。以下邊個最可能係根本原因？', en: 'A POC has just finished and the technical team is delighted. A month later nothing has moved. Which is the most likely root cause?' },
          options: [
            { zh: 'Model 唔夠準', en: 'The model was not accurate enough' },
            { zh: 'POC 開始之前冇同 economic buyer 定好 success criteria 同 production 路線', en: 'Success criteria and the production path were not agreed with the economic buyer before the POC began' },
            { zh: 'Competitor 減咗價', en: 'The competitor cut its price' },
            { zh: 'Partner 收費太貴', en: 'The partner’s fee was too high' },
          ],
          answer: 1,
          explain: { zh: `技術團隊滿意即係 technical win 攞到；冇下文即係冇 business win。最常見原因係 POC 由技術團隊發起同評審，economic buyer 從來冇承諾過「達標就買」。MIT NANDA 同 Gartner 嘅研究都指向同一方向：卡住嘅主因係整合、業務價值唔清楚同風險管控，唔係 model quality [!fact]（數字本身有爭議）。`, en: `A happy technical team means the technical win is in hand; silence means there is no business win. The usual cause is a POC initiated and judged by the technical team, with the economic buyer never committed to "if it meets the bar, we buy". MIT NANDA and Gartner point the same way: integration, unclear business value and risk controls stall pilots, not model quality [!fact] (the exact figures are contested).` },
        },
        {
          q: { zh: '一個客嘅 data warehouse 用 Snowflake，啱啱續咗三年約。佢哋想做 real-time 反 fraud 同 AI agent。最合理嘅入場策略？', en: 'A customer runs Snowflake as its warehouse and has just renewed for three years. It wants real-time fraud detection and AI agents. The most sensible entry strategy?' },
          options: [
            { zh: '提出全面 migration 去 BigQuery，用 TCO 說服佢', en: 'Propose a full migration to BigQuery and argue it on TCO' },
            { zh: '共存：Snowflake 留低，攞新 workload，data 原地讀；等 renewal 窗口先再傾 data warehouse', en: 'Coexist: Snowflake stays, take the new workloads, read data in place; revisit the warehouse at the renewal window' },
            { zh: '等三年後先返嚟', en: 'Come back in three years' },
            { zh: '叫 partner 游說 CIO 毀約', en: 'Have the partner lobby the CIO to break the contract' },
          ],
          answer: 1,
          explain: { zh: `啱啱 renewal 代表取代嘅時機最差：冇人會為咗你承認自己啱啱簽錯。但新 workload 冇現任 vendor。用共存入場，建立 data 基礎同信任，三年後嘅 renewal 就係你嘅 Stage 0。`, en: `A fresh renewal is the worst moment to displace: nobody will admit for your sake that they just signed the wrong thing. But the new workloads have no incumbent. Enter by coexistence, build a data foundation and trust, and the renewal in three years becomes your Stage 0.` },
        },
        {
          q: { zh: '你個 champion 係 data platform 主管，非常支持你。你請佢安排見 COO（預算持有人），佢話：「唔使喇，我會同佢講。」點解讀？', en: 'Your champion, the head of data platform, is very supportive. You ask for a meeting with the COO (the budget holder) and hear: "No need, I will talk to her." How do you read it?' },
          options: [
            { zh: '好事，慳返你時間', en: 'Good news; it saves you time' },
            { zh: '佢可能未係真正嘅 champion，或者冇渠道見 COO；要搵另一條路（例如 partner 嘅關係）去驗證', en: 'They may not be a true champion, or may lack access to the COO; find another route (such as the partner’s relationship) to verify' },
            { zh: '即刻升級去客嘅 CEO', en: 'Escalate immediately to the customer’s CEO' },
            { zh: '放棄呢個 deal', en: 'Abandon the deal' },
          ],
          answer: 1,
          explain: { zh: `Champion 嘅測試係肯唔肯做有代價嘅事。唔肯帶你見 economic buyer，可能係佢冇呢個影響力，或者佢喺保護自己嘅地盤。唔好同佢對抗，用 power map 搵第二條線：partner 喺業務線嘅關係通常就係答案。`, en: `The champion test is willingness to do something costly. Refusing the introduction may mean they lack the influence or are guarding their territory. Do not fight them; use the power map to find a second line. The partner's business-line relationship is usually the answer.` },
        },
        {
          q: { zh: '點解話「partner 行業 IP」係對付 competitor 通用 platform 簡報嘅差異化？', en: 'Why is partner industry IP the differentiator against a competitor’s generic platform pitch?' },
          options: [
            { zh: '因為 IP 令 partner 可以收貴啲', en: 'Because IP lets the partner charge more' },
            { zh: '因為佢將評估準則由「邊個 platform 功能多」轉成「邊個最快喺我嘅流程上面交到結果」', en: 'Because it moves the criterion from "which platform has more features" to "who delivers the outcome on my process soonest"' },
            { zh: '因為 IP 一定係獨家用喺 Google Cloud', en: 'Because the IP is always exclusive to Google Cloud' },
            { zh: '因為客唔識分 platform', en: 'Because customers cannot tell platforms apart' },
          ],
          answer: 1,
          explain: { zh: `Platform 功能係可以互相追到嘅，而且客要自己諗點用。行業 IP 將 time to value 縮短，並令呢樣嘢成為評估準則。留意：大型 GSI 嘅 IP 好多時係 cross-cloud 嘅，唔係 Google 獨有，所以先要問清楚個 IP 喺 Google Cloud 上面成熟到邊。`, en: `Platform features can be matched, and the customer still has to work out how to use them. Industry IP shortens time to value and makes that a criterion. Note that a large GSI's IP is often multi-cloud, not exclusive to Google, so ask how mature it actually is on Google Cloud.` },
        },
      ],
    },
    {
      t: 'sources',
      items: [
        { label: 'Google Cloud Blog — Introducing Google Cloud Partner Network (tiers, competencies, tooling)', url: 'https://cloud.google.com/blog/topics/partners/introducing-google-cloud-partner-network', date: '2026-12-12' },
        { label: 'CRN Australia — Google partner program tiering changes (reported tier thresholds)', url: 'https://www.crn.com.au/news/2026/cloud/google-partner-program-tiering-system-changes', date: '2026-12-12' },
        { label: 'Google Cloud Marketplace docs — Commit drawdown (100% and exclusions incl. Professional Services)', url: 'https://docs.cloud.google.com/marketplace/docs/commit-drawdown', date: '2026-12-12' },
        { label: 'Google Cloud Blog — Upgrades to Google Cloud Marketplace for partners (fees, channel private offers, credit programme)', url: 'https://cloud.google.com/blog/topics/partners/upgrades-to-google-cloud-marketplace-for-partners', date: '2026-12-12' },
        { label: 'Google Cloud Blog — How the partner ecosystem is building the agentic enterprise (partner agents, Partner Finder)', url: 'https://cloud.google.com/blog/topics/partners/how-google-cloud-partner-ecosystem-is-building-the-agentic-enterprise', date: '2026-12-12' },
        { label: 'Cognizant — Diamond partnership and Gemini Enterprise practice (telecom engagement)', url: 'https://news.cognizant.com/2026-04-22-Cognizant-Google-Cloud-Diamond-Partnership-Gemini-Enterprise-Practice', date: '2026-12-12' },
        { label: 'The Next Web — Google Cloud US$750M partner fund (reported partner agent counts)', url: 'https://thenextweb.com/news/google-cloud-750m-partner-fund-agentic-ai', date: '2026-12-12' },
        { label: 'Lakehouse release notes (catalog federation and cross-cloud caching GA, 2026-11-02)', url: 'https://docs.cloud.google.com/lakehouse/docs/release-notes', date: '2026-12-12' },
        { label: 'Yahoo Finance — MIT report on generative AI pilots', url: 'https://finance.yahoo.com/news/mit-report-95-generative-ai-105412686.html', date: '2026-12-12' },
      ],
    },
  ],
};
