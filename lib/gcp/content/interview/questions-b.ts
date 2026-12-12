import type { InterviewQ } from '../../types';

/* Module 11 question bank, second half: partner strategy (10), commercial
   judgement (8), leadership and executive communication (12).
   Facts and figures come from docs/gcp-research/R5-partner-ecosystem.md
   (checked 2026-12-12). Anything about Google-internal process is worded as
   an interpretation. Text in [square brackets] inside a strong answer is a
   slot for the learner's own true story. */

const partner: InterviewQ[] = [
  {
    id: 'partner-where-to-invest',
    cat: 'partner',
    q: {
      en: `You have a region with dozens of partners and a limited amount of funding and of your own time. How do you decide which partners to invest in?`,
      zh: `你個區有幾十間 partner，但資金同你自己嘅時間都有限。你點決定投資喺邊幾間身上？`,
    },
    assessing: {
      en: `Whether you allocate scarce resources on evidence or on logo size and relationships. The interviewer wants explicit criteria, a tiering you would actually run, and a sign that you know what a partner's real commitment looks like from inside the partner.`,
      zh: `睇你分配有限資源係靠證據，定係靠 logo 大細同交情。面試官想聽到明確準則、一個你真係會行嘅分層方法，同埋你知唔知由 partner 內部睇「真承諾」係咩樣。`,
    },
    framework: {
      en: `1. Name the outcome first: workloads in production and the consumption that follows, not partner count or badges.
2. Score each partner on three things you can check: **capacity** (people who delivered recently, in country), **access** (accounts and contracts they already hold in your whitespace), **commitment** (a named owner with a number, people hired at their own cost).
3. Tier into few / some / many: a joint plan for a handful, one programme play for the middle, self-service for the tail.
4. Keep a deliberate minority bet (for example an AI-native boutique) so the portfolio is not only incumbents.
5. Set a review date and the evidence that moves a partner up or down.`,
      zh: `1. 先講清楚成果：上到 production 嘅 workload 同隨之而來嘅 consumption，唔係 partner 數目或者 badge。
2. 每間 partner 用三樣可以查證嘅嘢評分：**capacity**（最近真係交付過、人喺當地）、**access**（喺你嘅 whitespace 入面已經有嘅客同合約）、**commitment**（有名有姓、揹住數嘅負責人，自己出錢請咗人）。
3. 分三層：少數幾間做 joint plan，中層俾一個 programme play，長尾自助。
4. 刻意留少量另類注碼（例如 AI-native boutique），唔好成個組合得返現有大行。
5. 定好幾時檢討，同埋咩證據會令 partner 升級或者降級。`,
    },
    strong: {
      en: `I'd rank them by where the next hour of my time or dollar of funding produces the most production consumption, and I'd use three tests I can check. Capacity that is real: certified people who have delivered in the last twelve months, in country, not a slide of badge counts. Access: do they already hold a relationship or a signed master agreement in the accounts I'm trying to open. And commitment: is Google Cloud a line in their P&L that somebody owns.

Having run an SI, I know the third test is the tell. A partner who has put three engineers on the bench at their own cost behaves very differently from one who says "give us funding and then we'll hire".

In practice that gives me three groups. Five to eight partners get a joint plan and a monthly meeting with their leadership. A middle group gets one clear play and the standard programmes. The tail is self-service. I'd also keep one or two bets on AI-native boutiques on purpose. The tier thresholds reported in the trade press this year favour large firms, but in data and AI a small senior team is often the one that gets a pilot into production.

Then I re-cut the list every two quarters on workloads that went live, not pipeline that was promised.`,
      zh: `我會睇下一個鐘嘅時間或者下一蚊資金，放喺邊度可以帶嚟最多 production consumption，用三個可以查證嘅測試去排。第一係真嘅 capacity：過去十二個月真係交付過、人喺當地嘅認證工程師，唔係一張寫滿 badge 數目嘅 slide。第二係 access：喺我想打開嘅客入面，佢哋有冇現成關係或者已簽嘅 master agreement。第三係 commitment：Google Cloud 喺佢哋 P&L 入面係咪有一行、有人負責。

我自己做過 SI，知道第三個測試最能夠睇穿。一間自己出錢擺三個工程師喺 bench 嘅 partner，同一間話「你俾咗 funding 我哋先請人」嘅 partner，行為完全唔同。

實際上會分成三組。五至八間做 joint plan，每個月同佢哋管理層開會。中間嗰組俾一個清晰 play 加標準 programme。長尾就自助。我亦會刻意留一兩注喺 AI-native boutique。今年行業媒體報道嘅 tier 門檻對大行有利，但喺 data 同 AI，往往係細而資深嘅團隊先至將 pilot 推到 production。

之後每兩季按「真係 go-live 咗嘅 workload」重新排一次，唔係按應承咗嘅 pipeline。`,
    },
    weak: {
      en: `I would focus on our most strategic partners, the big global names, because they have the most reach and the strongest brands. I'd build win-win relationships with their leadership, align on a joint business plan and make sure we give them the support they need to grow with us. Over time the best partners will naturally rise to the top.`,
      why: {
        en: `No criteria, no trade-off and no numbers: "strategic" is asserted, not tested. It equates size with value, which is exactly the bias the question probes. The interviewer concludes the candidate would spread resources by relationship and could not defend an allocation to a VP.`,
        zh: `冇準則、冇取捨、冇數字：「strategic」只係講出嚟，冇驗證過。將規模等同價值，正正係呢條題目要試嘅偏見。面試官會覺得呢個人會按交情派資源，喺 VP 面前講唔出點解咁分。`,
      },
    },
    followups: [
      { en: `A Diamond-tier GSI's regional head complains that you are giving attention to a twenty-person boutique. What do you say?`, zh: `一間 Diamond 級 GSI 嘅區域主管投訴你將注意力放喺一間得廿人嘅 boutique 度。你點答？` },
      { en: `Which single data point would make you move a partner out of your top group?`, zh: `邊一個數據會令你將一間 partner 踢出頭嗰組？` },
      { en: `How would your criteria differ between Hong Kong and Indonesia?`, zh: `你嘅準則喺香港同印尼會有咩唔同？` },
      { en: `How do you verify "capacity" when every partner's deck says they have a hundred certified engineers?`, zh: `個個 partner 份 deck 都話有一百個認證工程師，你點查證「capacity」？` },
    ],
  },
  {
    id: 'partner-gsi-vs-boutique',
    cat: 'partner',
    q: {
      en: `GSI, regional SI or AI-native boutique: how do you decide which one to bring into a given deal?`,
      zh: `GSI、區域 SI 定係 AI-native boutique：一單 deal 你點決定帶邊個入場？`,
    },
    assessing: {
      en: `Whether you understand that the three partner types have different business models and different things they are good at, and whether you match them to the deal's actual constraint instead of having a favourite. A senior answer also covers combining them and the cost of doing so.`,
      zh: `睇你明唔明三類 partner 嘅商業模式同強項根本唔同，同埋你係咪按單 deal 真正嘅限制去配對，而唔係有個心水。資深嘅答案仲會講到點樣組合，同組合嘅代價。`,
    },
    framework: {
      en: `1. Ask what the deal is short of: executive access, contract vehicle, industry process knowledge, engineering depth, speed, or scale of people.
2. Map each partner type to what it supplies and what it costs (time to mobilise, price, neutrality, key-person risk).
3. Check the customer's constraints: procurement rules, regulator, language, an existing preferred vendor.
4. Decide on one accountable prime; add a second partner only for a named gap.
5. State the risk of your choice and how you will see it early.`,
      zh: `1. 問單 deal 缺乜：高層 access、合約渠道、行業流程知識、工程深度、速度，定係人手規模。
2. 將每類 partner 對應佢提供到乜、代價係乜（動員時間、價錢、中立性、關鍵人物風險）。
3. 睇客嘅限制：採購規則、監管、語言、現有 preferred vendor。
4. 定一個負全責嘅 prime；有講得出嘅缺口先加第二間。
5. 講明你個選擇嘅風險，同點樣及早見到。`,
    },
    strong: {
      en: `It depends on what the deal is short of, so that's the first thing I work out.

If it's short of executive access and it involves changing a business process across several countries, that's GSI territory. They hold the C-suite relationship and they can put two hundred people on a rollout. The cost is that they're multi-cloud by design, they take longer to mobilise, and a mid-sized deal may not get their best people.

If the constraint is local, meaning the regulator, the language, or an existing vendor contract, a regional SI is usually right. The public example I'd point to is BIDV in Vietnam, where Cloud Ace built the analytics platform and Google's customer story says it was delivered in seven months against a twelve-month plan.

If the constraint is "nobody here has actually put an agent into production", I want an AI-native boutique: five senior people who build and operate the thing. What they usually can't do is pass a bank's vendor onboarding alone, or scale.

So quite often the real answer is a pairing: the boutique builds the first use case under the paper of a firm that already has the contract. I've sat on both sides of that arrangement as an SI. It works when one party is clearly accountable and the margin split is agreed before the pitch, not after the win.`,
      zh: `要睇單 deal 缺乜，所以我第一步係搞清楚呢樣。

如果缺嘅係高層 access，而且要跨幾個國家改業務流程，咁就係 GSI 嘅範圍。佢哋有 C-suite 關係，亦擺得出二百人做 rollout。代價係佢哋天生 multi-cloud、動員慢，而中型 deal 未必攞到佢哋最好嘅人。

如果限制係本地因素，即係監管、語言或者現有 vendor 合約，通常區域 SI 先啱。我會舉嘅公開例子係越南 BIDV：Cloud Ace 起個 analytics 平台，Google 嘅客戶故事話原定十二個月，七個月就交付。

如果限制係「呢度冇人真係將 agent 放過上 production」，我就要 AI-native boutique：五個資深嘅人，自己起、自己營運。佢哋通常做唔到嘅，係單獨通過銀行嘅 vendor onboarding，或者 scale。

所以好多時真正答案係配搭：boutique 喺一間已經有合約嘅公司名下做第一個 use case。呢種安排我做 SI 嗰陣兩邊都坐過。要行得通，就要有一方清楚負全責，而且 margin 點分要喺 pitch 之前講好，唔係贏咗先講。`,
    },
    weak: {
      en: `For large enterprise deals I would always bring a GSI because customers trust the big brands and they have the scale. Boutiques are good for smaller customers and proofs of concept. Regional SIs sit somewhere in the middle. Ultimately I'd pick whichever partner has the best relationship with us and is most motivated to win.`,
      why: {
        en: `It sorts partners by customer size, not by what the deal needs, and it chooses by the vendor's convenience ("best relationship with us"). No mention of contracts, mobilisation time, neutrality or combining partners. The interviewer hears someone who has not watched a GSI staff a mid-sized deal with a junior team.`,
        zh: `按客嘅大細分 partner，而唔係按單 deal 需要乜；又用 vendor 自己方便（「同我哋關係最好」）嚟揀。完全冇提合約、動員時間、中立性或者組合 partner。面試官會覺得呢個人未見過 GSI 派一隊 junior 去做中型 deal。`,
      },
    },
    followups: [
      { en: `The customer's CIO insists on their incumbent GSI, which has no Google Cloud data practice in this country. What do you do?`, zh: `客嘅 CIO 堅持用現有嗰間 GSI，但佢喺呢個國家冇 Google Cloud data practice。你點做？` },
      { en: `When you pair a boutique under a prime, who owns the customer relationship after go-live?`, zh: `將 boutique 放喺 prime 下面，go-live 之後客戶關係屬於邊個？` },
      { en: `Give me a deal where you would deliberately bring no partner at all.`, zh: `舉一單你會刻意唔帶任何 partner 嘅 deal。` },
    ],
  },
  {
    id: 'partner-how-si-makes-money',
    cat: 'partner',
    q: {
      en: `Walk me through how an SI actually makes money on a Google Cloud data or AI project, and what that means for how you would manage them.`,
      zh: `講下一間 SI 喺一個 Google Cloud data 或 AI 項目實際點賺錢，同埋呢樣嘢對你點管理佢哋有咩啟示。`,
    },
    assessing: {
      en: `Partner unit economics, which the job description names directly. The interviewer checks that you can do the arithmetic (resale margin, services margin, utilisation) and then draw a management consequence from it, instead of treating partners as a free sales channel.`,
      zh: `Partner 單位經濟學，JD 直接點名。面試官要睇你識唔識計數（resale margin、services margin、utilisation），再由條數推出管理上嘅結論，而唔係當 partner 係免費銷售渠道。`,
    },
    framework: {
      en: `1. List the revenue lines: resale, project services, managed services, own IP, vendor funding and rebates.
2. Put a rough margin on each and say which is a rule of thumb [!conv].
3. Find the variable that moves profit most (for services: utilisation and realisation).
4. Translate into what the partner's CEO worries about this quarter: bench, cash, pipeline visibility, follow-on work.
5. Derive two or three things you will do differently because of it.`,
      zh: `1. 列出收入線：resale、項目 services、managed services、自家 IP、vendor funding 同 rebate。
2. 每條線俾個大約 margin，講明邊啲係行規 [!conv]。
3. 搵出最影響利潤嘅變數（services 就係 utilisation 同 realisation）。
4. 翻譯成 partner 個 CEO 今季擔心嘅嘢：bench、現金、pipeline 能見度、後續工作。
5. 由此推出兩三樣你會因此而做得唔同嘅嘢。`,
    },
    strong: {
      en: `Mostly on people, not on the cloud bill. Reselling the platform is thin: typically single digits to low teens after the customer's discount, and thinner as the deal grows. It's worth doing because it gives the partner the billing relationship. The profit is in services, where a well-run project typically earns 30 to 45 percent delivery margin, and later in managed services.

That means the number that decides whether a partner makes money is utilisation. The SPI benchmark published this year put average billable utilisation at about 66 percent for 2025, the lowest it has recorded, with average EBITDA just under 10 percent. So a typical services firm has very little room for people sitting idle. Google quotes a Canalys study of up to seven dollars of partner revenue per dollar of cloud spend. I'd treat that as a ceiling: Google commissioned it, and it covers a partner doing the full lifecycle over three years.

What it means for how I manage them: when I ask a partner for a free workshop or a pilot team, I'm asking them to spend bench. So I owe them three things: pipeline they can plan staffing against, a short path from interest to signed SOW, and a view of the follow-on work. One more detail: Google's Marketplace documentation excludes professional services from commit drawdown, so the partner's fee usually comes from a different customer budget than the cloud commit. I'd rather know that in week one than in procurement.`,
      zh: `主要靠人，唔係靠張 cloud 單。Resell 個平台好薄：扣咗客嘅折扣之後通常係單位數至十零個百分點，單越大越薄。值得做係因為 partner 攞到 billing 關係。利潤喺 services，做得好嘅項目 delivery margin 通常有三成至四成半，之後仲有 managed services。

即係話，決定 partner 賺唔賺錢嘅數字係 utilisation。今年出嘅 SPI benchmark 話 2025 年平均 billable utilisation 大約 66%，係有紀錄以來最低，平均 EBITDA 唔夠 10%。所以一般 services 公司好難容得下人坐喺度冇嘢做。Google 引用過 Canalys 一份研究，話每一蚊 cloud 消費最多帶嚟七蚊 partner 收入。我會當佢係上限：份研究係 Google 委託做嘅，而且講緊做足成個 lifecycle、為期三年嘅 partner。

對管理嘅啟示：我叫 partner 免費做 workshop 或者擺隊人做 pilot，其實係叫佢燒 bench。所以我欠佢三樣嘢：可以用嚟排人手嘅 pipeline、由有興趣到簽 SOW 嘅短路徑，同埋後續工作嘅能見度。仲有一個細節：Google 嘅 Marketplace 文件講明 professional services 唔計入 commit drawdown，所以 partner 嘅收費通常嚟自客嘅另一個 budget，唔係 cloud commit。呢樣嘢我寧願第一個星期知，好過去到採購先知。`,
    },
    weak: {
      en: `Partners make money by reselling Google Cloud and getting a margin on the consumption, plus they get incentives and rebates from Google. So the more the customer consumes, the more the partner earns, which means our interests are fully aligned. My job is to help them sell more cloud so that we both grow.`,
      why: {
        en: `It gets the economics backwards: resale is the thin line and services is where profit sits, so interests are not automatically aligned. Nothing on utilisation or bench. The interviewer concludes the candidate has not seen a partner P&L, which is fatal for a role defined by partner unit economics.`,
        zh: `成盤數倒轉咗：resale 係最薄嗰條線，利潤喺 services，所以雙方利益唔係自動一致。完全冇提 utilisation 或者 bench。面試官會斷定呢個人未睇過 partner 嘅 P&L，對一個以 partner 單位經濟學為核心嘅職位係致命傷。`,
      },
    },
    followups: [
      { en: `If utilisation is the key number, why would a partner ever agree to do an unfunded proof of concept?`, zh: `如果 utilisation 係關鍵數字，partner 點解仲肯做冇 funding 嘅 POC？` },
      { en: `How does the picture change for a partner that only does services and never resells?`, zh: `如果 partner 淨係做 services、完全唔 resell，成幅圖有咩唔同？` },
      { en: `You quoted a seven-to-one multiplier. Would you use that number with a partner's CFO?`, zh: `你提到七比一個 multiplier。你會唔會喺 partner 個 CFO 面前用呢個數？` },
      { en: `Where does a partner's own IP, such as a packaged agent on the Marketplace, fit in this model?`, zh: `Partner 自家 IP，例如上咗 Marketplace 嘅 agent，喺呢個模型邊度？` },
    ],
  },
  {
    id: 'partner-billable-vs-outcome',
    cat: 'partner',
    q: {
      en: `Explain the difference in margin between billable work and fixed-price or outcome-based work, and why AI is shifting the mix.`,
      zh: `解釋 billable 工作同 fixed-price 或 outcome-based 工作喺 margin 上有咩分別，同埋點解 AI 令個比例改變緊。`,
    },
    assessing: {
      en: `"Billable vs fixed-price outcome margins" is a phrase from the job description. The interviewer checks that you understand who carries delivery risk under each model, why AI breaks hours-based pricing, and what a platform vendor should do when its partners take on more risk.`,
      zh: `「Billable vs fixed-price outcome margins」係 JD 原文。面試官要睇你明唔明每種模式邊個揹交付風險、點解 AI 會打爛按鐘收費，同埋 partner 揹多咗風險嗰陣平台 vendor 應該做乜。`,
    },
    framework: {
      en: `1. Define each model by **who carries the risk**: time and materials (customer), fixed price (partner on effort), outcome (partner on result).
2. State the margin shape: stable and capped versus wider spread, both up and down.
3. Explain the force changing the mix (here: AI cuts the hours, so hours stop being a good unit of value).
4. Name the hard part honestly (defining the outcome and the baseline; dependencies the partner does not control).
5. Conclude with what you would do about it in your role.`,
      zh: `1. 用**邊個揹風險**去定義每種模式：time and materials（客揹）、fixed price（partner 揹工作量）、outcome（partner 揹結果）。
2. 講 margin 嘅形狀：穩定但封頂，對比上落都闊。
3. 解釋改變比例嘅力量（呢度係 AI 令工時減少，工時唔再係好嘅價值單位）。
4. 老實講難處（點定義 outcome 同 baseline；partner 控制唔到嘅依賴）。
5. 最後講你喺呢個職位會做乜。`,
    },
    strong: {
      en: `The difference is who holds the risk. On time and materials the partner bills hours, the customer carries the overrun, and the margin is steady but capped at rate minus cost. On fixed price the partner carries the overrun. As a rule of thumb that can be worth five to fifteen points more margin when the estimate is right, and it can go negative when it isn't. Outcome pricing goes one step further: the partner is paid on a result that partly depends on the customer's data and adoption.

AI is shifting the mix because it attacks the unit. If an agent-assisted team does the job in sixty percent of the hours, a partner billing by the hour has just cut its own revenue. Under a fixed price it keeps that gain. Customers are pushing from the other side as well, asking for results instead of headcount. You can see the direction publicly: Globant reported about 20 million dollars of annual recurring revenue from subscription AI pods for 2025, and Bain has written that it expects renewal pricing to compress by more than the usual 20 to 30 percent.

When I priced fixed work as an SI, what hurt us was never the engineering. It was the customer's data not being ready and nobody having agreed the baseline. So with partners moving to fixed and outcome pricing, my job is to take platform uncertainty off the table before they sign: a scoped use case, a data-readiness check, and a clear estimate of run cost.`,
      zh: `分別在於邊個揹風險。Time and materials 係 partner 按鐘收錢、客揹超支，margin 穩定，但封頂喺收費減成本。Fixed price 就係 partner 揹超支；按行規，估得準可以多五至十五個百分點 margin，估錯就可以變負數。Outcome pricing 再行前一步：partner 按結果收錢，而個結果有部分要睇客嘅數據同採用情況。

AI 改變個比例，係因為佢打中咗計價單位。如果一隊用 agent 輔助嘅人用六成工時就做完，按鐘收費嘅 partner 即係自己削自己收入；用 fixed price 就可以留低呢個得益。客亦由另一邊推，要結果唔要人頭。公開資料都見到方向：Globant 報 2025 年訂閱式 AI pod 有大約二千萬美元 ARR；Bain 寫過預期續約價格壓縮會超過慣常嘅 20 至 30%。

我做 SI 報 fixed price 嗰陣，真正傷到我哋嘅從來唔係工程，而係客嘅數據未 ready，同埋冇人講好 baseline。所以 partner 轉向 fixed 同 outcome 定價，我嘅工作係喺佢哋簽約之前攞走平台方面嘅不確定性：一個 scope 清楚嘅 use case、一次 data-readiness 檢查，同一個清楚嘅 run cost 估算。`,
    },
    weak: {
      en: `Billable work is lower margin because you're just selling hours, while outcome-based work is higher margin because you're selling value. With AI everyone is moving to outcome-based pricing because customers want to pay for outcomes, not effort. I'd encourage all our partners to move to outcome-based models as quickly as possible since that's where the industry is going.`,
      why: {
        en: `It treats outcome pricing as simply "higher margin" and never mentions risk, which is the whole point. "Everyone is moving" is unsupported; much established services work is still bought on time and materials. The interviewer concludes the candidate has never had to eat a fixed-price overrun.`,
        zh: `將 outcome pricing 當成純粹「margin 高啲」，完全冇提風險，而風險先係重點。「人人都轉緊」冇根據；好多成熟嘅 services 工作仲係按 time and materials 買。面試官會覺得呢個人未試過自己食 fixed-price 超支。`,
      },
    },
    followups: [
      { en: `A partner wants to price an agent deployment on outcome. The customer's data quality is unknown. How do you advise them?`, zh: `有 partner 想用 outcome 方式為一個 agent 部署定價，但客嘅數據質素未知。你點建議？` },
      { en: `If AI cuts delivery hours by forty percent, what happens to the base of a GSI's staffing pyramid?`, zh: `如果 AI 令交付工時減四成，GSI 人手金字塔個底會點？` },
      { en: `Does a partner on fixed price have an incentive to under-build the solution, and why should Google care?`, zh: `做 fixed price 嘅 partner 會唔會有誘因起少啲？Google 點解要理？` },
    ],
  },
  {
    id: 'partner-practice-bench',
    cat: 'partner',
    q: {
      en: `What is a practice bench, and how would you get a partner to build one for Google Cloud data and AI?`,
      zh: `乜嘢係 practice bench？你點令一間 partner 為 Google Cloud data 同 AI 起一個？`,
    },
    assessing: {
      en: `Whether you see a bench as the partner sees it: inventory that costs money every month it is not billed. The interviewer wants to hear how you lower the partner's risk of hiring ahead of demand, and what you ask for in return.`,
      zh: `睇你識唔識用 partner 嘅角度睇 bench：一批每個月冇 bill 就蝕錢嘅存貨。面試官想聽你點降低 partner 喺需求未到就請人嘅風險，同埋你要求佢交換乜。`,
    },
    framework: {
      en: `1. Define the term in money: who is on the bench, what a month of it costs.
2. State the partner's dilemma: no bench means no capacity to win; too much bench destroys margin.
3. List the levers that reduce the risk: visible pipeline, a funded first engagement, training, an anchor customer.
4. State the ask in return: a named leader, staged hiring, a date.
5. Size it small first and scale on evidence.`,
      zh: `1. 用錢去定義：邊啲人喺 bench、一個月成本幾多。
2. 講出 partner 嘅兩難：冇 bench 就冇 capacity 贏單；bench 太多就食晒 margin。
3. 列出減風險嘅槓桿：睇得見嘅 pipeline、有 funding 嘅第一個項目、培訓、一個 anchor customer。
4. 講明交換條件：有名有姓嘅主管、分階段請人、日期。
5. 由細做起，有證據先加大。`,
    },
    strong: {
      en: `A bench is the group of trained people a partner has available but not billing right now. A practice is the business around them: a leader with a P&L, defined offerings, references. I think of a bench as inventory. Take a pod of six engineers at, say, ten thousand US dollars each a month fully loaded. That's an illustrative figure, but it means sixty thousand a month going out before the first invoice. So when I ask a partner to "build a bench", I'm asking their CEO to carry that.

Nobody does that on enthusiasm. They do it when the risk looks manageable, so my job is to make it manageable. First, real pipeline: three named opportunities with stages and dates, not a market-size slide. Second, a first engagement where the new team is at least partly paid while it learns, which is what pilot and workshop funding is for. Third, training and access to Google's engineers so the first delivery doesn't fail.

In return I ask for specifics: a named practice lead who owns a number, and hiring in stages. Six people now, the next six when two projects are signed. I'd rather have a partner with six people at eighty percent utilisation than fifty people with certificates and no work, because the second one quietly redeploys them to another cloud within two quarters. [Use your own example: how you decided to staff a new practice at your firm, and what made you commit.]`,
      zh: `Bench 係 partner 手上受過訓練、隨時用得、但而家冇 bill 緊嘅人。Practice 就係圍住佢哋嘅生意：一個揹 P&L 嘅主管、定義好嘅 offering、reference。我當 bench 係存貨。假設一個六人工程師 pod，每人每月全包成本一萬美元。呢個係示意數字，但即係話未出第一張 invoice 之前每月要流走六萬。所以我叫 partner「起 bench」，其實係叫佢個 CEO 揹呢筆數。

冇人會靠熱情去做呢件事。風險睇落管得住先會做，所以我嘅工作就係令佢管得住。第一，真 pipeline：三個有名、有階段、有日期嘅機會，唔係一張 market size slide。第二，第一個項目令新團隊邊學邊至少有部分收入，pilot 同 workshop funding 就係為咗呢樣。第三，培訓同接觸到 Google 工程師，等第一次交付唔好衰。

交換條件我會要具體嘢：一個有名有姓、揹數嘅 practice lead，同埋分階段請人。而家六個，簽到兩個項目再加六個。我寧願 partner 有六個人、utilisation 八成，好過五十個有證書但冇嘢做嘅人，因為後者兩季之內就會靜靜雞俾人調去做第二朵雲。［用你自己嘅例子：你喺自己公司點決定為新 practice 配人，係乜令你落決定。］`,
    },
    weak: {
      en: `A practice bench is the team of certified consultants a partner has for a particular technology. To get a partner to build one I'd show them the size of the market opportunity, get executive sponsorship on both sides, and set certification targets in the joint business plan. Once they see the opportunity, they will invest in the people.`,
      why: {
        en: `It defines the bench as a headcount of certificates and assumes a market-size slide makes a CEO hire. No cost of bench, no risk reduction, nothing asked in return. The interviewer hears programme vocabulary without the partner's economics behind it.`,
        zh: `將 bench 定義成有證書嘅人頭，又假設一張 market size slide 就可以令 CEO 請人。冇講 bench 成本、冇減風險、冇交換條件。面試官聽到嘅係 programme 術語，但背後冇 partner 嘅經濟邏輯。`,
      },
    },
    followups: [
      { en: `The partner hired the six people and your three opportunities slipped a quarter. What do you do now?`, zh: `Partner 請咗六個人，但你嗰三個機會全部滑咗一季。你而家點做？` },
      { en: `How do you tell a real bench from "paper certifications"?`, zh: `你點分真 bench 同「紙上證書」？` },
      { en: `Would you rather a partner hire new people or retrain an existing AWS or Azure team? Why?`, zh: `你寧願 partner 請新人，定係將現有 AWS 或 Azure 團隊轉型？點解？` },
    ],
  },
  {
    id: 'partner-fde',
    cat: 'partner',
    q: {
      en: `What is Forward Deployed Engineering, and where does it fit alongside partners? The role description talks about "FDE production sprints".`,
      zh: `乜嘢係 Forward Deployed Engineering？佢同 partner 之間點配合？職位描述提到「FDE production sprints」。`,
    },
    assessing: {
      en: `Whether you know the concept accurately, can separate what Google has said publicly from what you are inferring, and can explain how a scarce vendor engineering resource should be used so that it builds partner capacity instead of competing with it.`,
      zh: `睇你對呢個概念認識準唔準確、分唔分到 Google 公開講過乜同你自己推斷乜，同埋講唔講到一種稀缺嘅 vendor 工程資源應該點用，先至係幫 partner 起能力而唔係同佢爭生意。`,
    },
    framework: {
      en: `1. Define the role by what it does and how it differs from pre-sales engineering.
2. State the public facts with their source and date [!fact]; label your reading of internal jargon as a reading [!assume].
3. Identify the scarce resource and the rule for spending it (new pattern, reusable, a partner learning alongside).
4. Name the conflict (the partner fears losing services revenue) and how roles and exit are agreed upfront.
5. Say how you would know it worked.`,
      zh: `1. 用「做乜」去定義呢個角色，同 pre-sales 工程有咩分別。
2. 講公開事實連出處同日期 [!fact]；你對內部術語嘅理解要標明係理解 [!assume]。
3. 指出稀缺資源係乜，同用佢嘅規則（新模式、可重用、有 partner 喺旁邊學）。
4. 點出衝突（partner 驚冇咗 services 收入），同點樣事先講好角色同退場。
5. 講你點知佢有效。`,
    },
    strong: {
      en: `A forward deployed engineer is an engineer who sits with the customer after the sale, writes production code on the vendor's platform, and carries what they learn back to the product team. Palantir invented the role. What separates it from a customer engineer or solutions architect is that an FDE ships and owns delivery, where pre-sales stops at the technical win.

What Google has said publicly is that it doesn't want to become a services company. In April this year it announced a 750 million dollar partner fund and said its FDEs are embedded with seven large integrators. Accenture then announced a thousand-person FDE group in September. I don't know how Google allocates its FDEs internally, so I'll tell you how I read "production sprint": a small pod, time-boxed, typically eight to sixteen weeks in my experience, with one job, which is getting one use case into production.

On fit: FDEs are the scarcest thing in the system, so I'd spend them only where the pattern is new and repeatable, and always with partner engineers in the same pod. The FDE is there to get the first one live and transfer the method. The partner does the next ten and runs them. The tension is that a partner can see a vendor engineer as taking its revenue, so I'd agree roles and the handover date before the sprint starts. My measure of success is whether the partner delivered the second use case without us.`,
      zh: `Forward deployed engineer 係成交之後坐喺客度、喺 vendor 平台上面寫 production code、再將學到嘅嘢帶返俾產品團隊嘅工程師。呢個角色係 Palantir 發明嘅。佢同 customer engineer 或者 solutions architect 嘅分別係：FDE 要 ship、要負責交付；pre-sales 去到 technical win 就停。

Google 公開講過嘅係佢唔想變成 services 公司。今年四月佢宣布咗七億五千萬美元嘅 partner 基金，話佢嘅 FDE 已經進駐七間大型 integrator。九月 Accenture 再宣布成立一千人嘅 FDE 團隊。Google 內部點分配 FDE 我唔知，所以我講我點理解「production sprint」：一個細 pod、有時限，以我經驗通常八至十六個星期，得一個任務，就係將一個 use case 推上 production。

配合方面：FDE 係成個系統入面最稀缺嘅嘢，所以我只會用喺模式新而且可以重複嘅地方，而且同一個 pod 一定要有 partner 工程師。FDE 嘅作用係令第一個 go-live，再將方法轉移；跟住嗰十個由 partner 做同營運。張力在於 partner 可能覺得 vendor 工程師搶佢收入，所以 sprint 開始之前我會同佢講好角色同交接日期。我量度成功嘅標準係：第二個 use case，partner 冇我哋都交付到。`,
    },
    weak: {
      en: `FDEs are Google's elite engineers who go on site to help customers deploy AI. At Google the FDE sprints run for six weeks and are allocated by the regional leadership to the top strategic accounts. I'd make sure my partners' biggest deals get FDE support, because having Google engineers in the room always helps close and deliver.`,
      why: {
        en: `It states internal allocation rules and sprint lengths as fact; none of that is public, and an interviewer from inside will know it is invented. It also treats FDEs as a free add-on for every big deal, missing scarcity and the conflict with partner services revenue.`,
        zh: `將內部分配規則同 sprint 長度當事實講；呢啲全部都冇公開，內部嘅面試官一聽就知係作出嚟。又當 FDE 係每單大 deal 都可以加嘅免費配件，睇唔到稀缺性，亦睇唔到同 partner services 收入嘅衝突。`,
      },
    },
    followups: [
      { en: `A partner's delivery head says your FDEs are taking billable work from his team. How do you respond?`, zh: `Partner 個交付主管話你啲 FDE 搶咗佢團隊嘅 billable 工作。你點回應？` },
      { en: `You have one FDE pod for the quarter and three partners asking for it. How do you choose?`, zh: `呢季你得一個 FDE pod，但有三間 partner 爭。你點揀？` },
      { en: `How is this different from the professional-services teams vendors have always had?`, zh: `呢樣嘢同 vendor 一向都有嘅 professional services 團隊有咩分別？` },
      { en: `Why are Accenture and others building their own FDE units instead of relying on the vendor's?`, zh: `點解 Accenture 等公司要自己起 FDE 團隊，而唔係靠 vendor 嗰隊？` },
    ],
  },
  {
    id: 'partner-multicloud-gsi',
    cat: 'partner',
    q: {
      en: `How do you work with a multi-cloud GSI whose default recommendation is AWS or Azure?`,
      zh: `一間 multi-cloud GSI 預設推薦 AWS 或 Azure，你點同佢合作？`,
    },
    assessing: {
      en: `Realism about Google's position and about how a GSI decides. The interviewer wants to see that you find the level at which a decision can be changed (practice, account, individual) and that you can say where you would not spend effort.`,
      zh: `睇你對 Google 嘅位置同 GSI 點做決定夠唔夠現實。面試官想見到你搵得出可以改變決定嘅層面（practice、account、個人），亦講得出邊度你唔會嘥力。`,
    },
    framework: {
      en: `1. Accept the starting position with a number; do not argue the firm should "prefer" you.
2. Ask why the default exists: installed base, skills, incentives, the customer's existing contracts.
3. Find the unit where the default can change: a practice lead, a specific account, a workload type.
4. Offer something that improves their economics there (a way to win, pipeline, funding certainty, speed).
5. Say where you will not compete and how you measure progress.`,
      zh: `1. 用數字接受起點；唔好拗間公司「應該」偏向你。
2. 問個預設點解存在：installed base、技能、誘因、客現有嘅合約。
3. 搵出可以改變預設嘅單位：一個 practice lead、一個特定 account、一類 workload。
4. 喺嗰度俾啲改善佢哋盤數嘅嘢（贏單方法、pipeline、funding 確定性、速度）。
5. 講明邊度你唔會爭，同點量度進展。`,
    },
    strong: {
      en: `I wouldn't try to change the firm's default. I'd change it one practice and one account at a time.

The starting point is a fact. On Synergy's numbers for the third quarter of this year, Google has about 16 percent of cloud infrastructure against 26 for AWS and 19 for Microsoft. A GSI's skills and installed base mirror that. Their people are rational: they recommend what they can staff and what the customer already has a contract for. Even the firms closest to Google run the same play with other vendors. Accenture announced FDE programmes with Microsoft, ServiceNow and SAP in the same year as the one with Google.

So I look for where Google improves their economics. Three places, usually. Data and AI workloads, where the platform gives them a way to win a deal against another integrator. Accounts where they are not the Azure or AWS incumbent, so a Google-led proposal is how they get in. And the individual practice lead whose own number depends on Google revenue. That person is my real partner, and I make them successful inside their firm: pipeline they can show their boss, fast answers, no surprises on funding.

Then I'd pick three accounts with them and write joint plans. And I'd be honest about where not to fight. In an account standardised on Microsoft 365 with an enterprise agreement, their team will lead with Azure, and I'd put my effort elsewhere unless there's a specific data workload to carve out.`,
      zh: `我唔會試圖改變成間公司嘅預設，我會逐個 practice、逐個 account 去改。

起點係事實。按 Synergy 今年第三季嘅數字，Google 佔雲基建大約 16%，AWS 26%，Microsoft 19%。GSI 嘅技能同 installed base 就係咁嘅比例。佢哋啲人好理性：推薦自己配得到人、客又已經有合約嘅嘢。就算同 Google 最親嘅公司，都同其他 vendor 玩同一套。Accenture 同 Google 搞 FDE 嘅同一年，亦同 Microsoft、ServiceNow 同 SAP 宣布咗 FDE 計劃。

所以我會搵 Google 可以改善佢哋盤數嘅地方，通常有三個。第一係 data 同 AI workload，個平台俾到佢哋一個贏另一間 integrator 嘅方法。第二係佢哋唔係 Azure 或 AWS incumbent 嘅 account，用 Google 主導嘅方案先入到去。第三係嗰個自己條數靠 Google 收入嘅 practice lead。呢個人先係我真正嘅 partner，我要令佢喺自己公司入面成功：有 pipeline 可以俾老闆睇、答覆快、funding 冇驚嚇。

之後同佢哋揀三個 account 寫 joint plan。我亦會老實講邊度唔打。一個用 Microsoft 365、簽咗 enterprise agreement 嘅 account，佢哋隊人會先推 Azure；除非有個特定 data workload 可以切出嚟，否則我會將力放喺第二度。`,
    },
    weak: {
      en: `I'd meet their global alliance lead and make the case that Google Cloud has the best AI and data platform, so they should be leading with us. I'd share our roadmap, offer more funding than AWS and Microsoft, and ask for a commitment to make Google their preferred cloud for AI. With the right executive alignment the field will follow.`,
      why: {
        en: `It tries to win at the level where the decision cannot be moved, and with product superiority and funding it cannot promise. A GSI's field follows staffing and installed base, not a global memo. The interviewer concludes the candidate has not seen how GSIs actually choose a platform on a deal.`,
        zh: `喺一個郁唔到決定嘅層面去爭，仲要靠產品優越感同一啲應承唔到嘅 funding。GSI 前線跟嘅係人手同 installed base，唔係一份全球備忘。面試官會覺得呢個人未見過 GSI 喺一單 deal 入面實際點揀平台。`,
      },
    },
    followups: [
      { en: `The GSI's Google practice lead you invested in leaves for a competitor. What have you actually built?`, zh: `你落咗重本嗰個 GSI Google practice lead 跳咗去對手度。你實際上起到乜？` },
      { en: `The same GSI is delivering an Azure migration in an account where you are pitching BigQuery. Friend or competitor?`, zh: `同一間 GSI 喺你 pitch 緊 BigQuery 嘅 account 做緊 Azure 遷移。係朋友定對手？` },
      { en: `Would you ever prefer a Google-only partner over a GSI? When?`, zh: `你會唔會寧願揀淨做 Google 嘅 partner 而唔揀 GSI？幾時？` },
    ],
  },
  {
    id: 'partner-sourced-vs-influenced',
    cat: 'partner',
    q: {
      en: `What is the difference between partner-sourced and partner-influenced business, why does it matter, and how do you stop people gaming it?`,
      zh: `Partner-sourced 同 partner-influenced 嘅生意有咩分別？點解重要？你點防止人玩數？`,
    },
    assessing: {
      en: `Whether you understand attribution as a management tool and its failure modes from both sides. Candidates who have been a partner should be able to say how the numbers get inflated, and that under-crediting a partner is as damaging as over-crediting.`,
      zh: `睇你明唔明 attribution 係管理工具，同埋由兩邊睇佢點樣失靈。做過 partner 嘅人應該講得出啲數點樣俾人吹大，亦知道少計 partner 功勞同多計一樣傷。`,
    },
    framework: {
      en: `1. Define both terms plainly and say that exact credit rules are company-specific.
2. Say what decision the distinction feeds (where incentive and coverage money goes).
3. List how it is gamed, in both directions.
4. Give controls that are cheap: evidence at the time, counter-signature, sampling, an outcome metric downstream.
5. Prefer measuring what is hard to fake.`,
      zh: `1. 簡單定義兩個詞，講明實際計功規則每間公司唔同。
2. 講呢個分別用嚟做咩決定（誘因同 coverage 嘅錢去邊）。
3. 列出兩個方向嘅玩數方法。
4. 俾啲平嘅控制：當時嘅證據、對方加簽、抽查、下游嘅成果指標。
5. 盡量量度難造假嘅嘢。`,
    },
    strong: {
      en: `Sourced means the partner found the opportunity; we didn't know about it. Influenced means the opportunity already existed and the partner materially helped it close or land. I don't know Google's exact crediting rules, which aren't public, so I'll talk about the principle.

It matters because it tells me where demand is created. A partner with a lot of sourced business is opening accounts my sellers can't reach, and that deserves a different level of investment from one that's attached to deals we'd have won anyway. If I mix the two, I'll fund the wrong partners.

I've seen the gaming from the partner side. The classic move is registering late, after the vendor's seller has told you about a deal. The other is "influence" stamped on anything where the partner attended one meeting. And it runs the other way too: a seller who quietly re-labels a partner-sourced deal as his own. That one costs you more, because the partner stops bringing you deals.

The controls I'd use are simple. Evidence at the time of registration, like a dated customer meeting, before our own opportunity record exists. A confirmation from the account seller. A sample audit each quarter, say one in ten. And above all, I'd weight the scorecard towards what's hard to fake: workloads live and consumption twelve months later. Registration counts are easy to inflate. Production isn't.`,
      zh: `Sourced 即係個機會係 partner 搵返嚟，我哋本身唔知。Influenced 即係個機會已經存在，partner 實質幫手令佢成交或者落地。Google 實際點計功我唔知，冇公開，所以我講原則。

重要係因為佢話我知需求喺邊度產生。Sourced 生意多嘅 partner，開緊我啲 seller 掂唔到嘅 account，值得嘅投資水平同一間只係黐喺我哋本身都贏到嘅 deal 上面嘅 partner 唔同。兩樣撈埋，我就會 fund 錯 partner。

玩數我喺 partner 嗰邊見過。經典一招係遲登記：vendor 個 seller 同你講咗有單 deal，你先去 register。另一招係 partner 出席過一次會，就蓋個「influence」印。反方向都有：seller 靜靜雞將 partner-sourced 嘅 deal 改成自己嘅。呢種代價更大，因為 partner 以後唔會再帶 deal 俾你。

我會用嘅控制好簡單。登記嗰陣要有當時嘅證據，例如有日期嘅客戶會議，而且早過我哋自己嘅 opportunity 紀錄。Account seller 確認。每季抽查，譬如十單抽一單。最緊要係 scorecard 偏重難造假嘅嘢：十二個月後 live 咗嘅 workload 同 consumption。登記數量好易吹大，production 吹唔到。`,
    },
    weak: {
      en: `Sourced is when the partner brings the deal and influenced is when they help with it. Both are important because partners are a key part of our go-to-market. To prevent gaming I'd make sure there are strict rules and that everyone follows the deal registration process. If there is a dispute, the system of record decides.`,
      why: {
        en: `The definitions are right but the answer never says what decision depends on the distinction, never describes how gaming actually happens, and hides behind "the system". The interviewer learns nothing about judgement and suspects the candidate has not managed an attribution fight.`,
        zh: `定義啱，但冇講呢個分別影響咩決定，冇描述玩數實際點發生，又匿喺「系統」後面。面試官睇唔到任何判斷力，會懷疑呢個人未處理過 attribution 之爭。`,
      },
    },
    followups: [
      { en: `A seller and a partner both claim they found the same deal, and both have emails to prove it. How do you rule?`, zh: `Seller 同 partner 都話單 deal 係自己搵，兩邊都有 email 證明。你點判？` },
      { en: `If you had to drop one of the two metrics from your scorecard, which would it be?`, zh: `如果 scorecard 要刪走兩個指標其中一個，你刪邊個？` },
      { en: `Your region's partner-influenced number is ninety percent. Is that good news?`, zh: `你個區嘅 partner-influenced 數字係九成。係咪好消息？` },
    ],
  },
  {
    id: 'partner-msa-vs-skill',
    cat: 'partner',
    q: {
      en: `One partner already has a master services agreement in place with the customer. Another is clearly better skilled but has no contract. Who do you back? And what do you understand by a "confirmed MSA fast lane"?`,
      zh: `一間 partner 同客已經有 master services agreement，另一間明顯技術好啲但冇合約。你撐邊間？同埋你點理解「confirmed MSA fast lane」？`,
    },
    assessing: {
      en: `Two things: whether you handle unfamiliar internal jargon honestly (state an interpretation, ask) instead of bluffing, and whether you weigh speed to contract against delivery risk with numbers and a structure such as prime and subcontractor.`,
      zh: `兩樣嘢：遇到唔熟嘅內部術語，你係老實處理（講出理解、再問）定係吹水；同埋你會唔會用數字同結構（例如 prime 加 subcontractor）去衡量簽約速度同交付風險。`,
    },
    framework: {
      en: `1. When a term is unfamiliar, give your reading, label it as a reading, and ask [!assume].
2. Put a number on what the contract saves (weeks or months of onboarding) and on what a failed delivery costs.
3. Check the contract really covers this scope (cloud, data, AI, liability, data protection).
4. Look for the structure that gets both: prime plus specialist subcontractor; state its cost.
5. Let the deciding factor be what is critical on this deal: the date or the difficulty.`,
      zh: `1. 遇到唔熟嘅術語，講出你嘅理解、標明係理解、再問 [!assume]。
2. 用數字講份合約慳到乜（幾多星期或者幾多個月 onboarding），同交付失敗嘅代價。
3. 查清份合約係咪真係包呢個範圍（cloud、data、AI、責任、資料保護）。
4. 搵兩樣都攞到嘅結構：prime 加專門 subcontractor；講明代價。
5. 由呢單 deal 嘅關鍵決定：係日期定係難度。`,
    },
    strong: {
      en: `Let me take the phrase first, because it isn't a public term and I don't want to pretend otherwise. My reading is this: where a partner already has a master agreement signed and confirmed valid with the customer, new work needs only a statement of work, so you skip legal negotiation and vendor onboarding. If you mean something different, for instance pre-agreed terms between the customer and Google, please correct me.

On the choice: at a bank in this region, getting a new vendor through procurement, security and legal typically takes three to six months in my experience. So an existing agreement is a real asset, not a convenience. But a pilot that fails on delivery costs more than three months. It can close the account for a couple of years.

So I ask what's critical on this deal. If the work is fairly standard and the customer has a budget deadline, I back the contract holder. If it's hard, say the first production agent on messy data, skill wins. In that case I'd try to get both: the contract holder primes and the specialist delivers as a named subcontractor. I've run that structure as an SI. The price is margin stacked on margin, often ten to twenty percent, and blurred accountability, so I'd want it written down who answers to the customer.

One check before any of this: read whether the agreement actually covers cloud and AI work and its data terms. Often it was written for staff augmentation.`,
      zh: `我先講個術語，因為佢唔係公開用語，我唔想扮識。我嘅理解係：partner 同客已經有一份簽咗、確認有效嘅 master agreement，新工作只需要一份 statement of work，所以可以跳過法律談判同 vendor onboarding。如果你哋嘅意思唔同，例如係客同 Google 之間預先講好嘅條款，請糾正我。

講返點揀：喺呢個區嘅銀行，一間新 vendor 過採購、保安同法務，以我經驗通常要三至六個月。所以現成合約係真資產，唔止係方便。但 pilot 交付失敗嘅代價大過三個月，可以令個 account 關門一兩年。

所以我會問呢單 deal 乜嘢最關鍵。如果工作算標準、客又有 budget 死線，我撐有合約嗰間。如果好難，譬如喺亂嘅數據上面做第一個 production agent，就係技術贏。呢種情況我會試兩樣都要：有合約嗰間做 prime，專門嗰間以具名 subcontractor 身份交付。呢個結構我做 SI 嗰陣行過。代價係 margin 疊 margin，通常一成至兩成，同埋責任變模糊，所以我要白紙黑字寫明邊個向客負責。

做呢啲之前仲有一樣要查：睇清楚份合約係咪真係包 cloud 同 AI 工作，同佢嘅資料條款。好多時份合約當初係為 staff augmentation 而寫。`,
    },
    weak: {
      en: `The confirmed MSA fast lane is Google's process for accelerating deals where the paperwork is already done, so I would always use the partner with the MSA because speed is everything in sales. The other partner can be brought in later for a different project. Time kills deals, so I'd take the fastest route to signature.`,
      why: {
        en: `It bluffs a definition of an internal term as if it were known fact, and then applies a slogan ("time kills deals") with no weighing of delivery risk. The interviewer sees two red flags: comfort with inventing knowledge, and optimising for the signature over production.`,
        zh: `將一個內部術語嘅定義當成已知事實咁吹，之後套句口號（「time kills deals」），完全冇衡量交付風險。面試官見到兩個紅旗：好自在咁作知識，同埋只求簽約唔理 production。`,
      },
    },
    followups: [
      { en: `The contract holder refuses to subcontract to the specialist. Now what?`, zh: `有合約嗰間拒絕判俾專門嗰間。咁點？` },
      { en: `How would you find out, across forty target accounts, which partners hold valid agreements?`, zh: `四十個目標 account，你點查出邊啲 partner 持有有效合約？` },
      { en: `Would you ever help the better-skilled partner get its own agreement in place? At what point is that worth the months?`, zh: `你會唔會幫技術好嗰間自己簽返份合約？幾時先值得花嗰幾個月？` },
    ],
  },
  {
    id: 'partner-first-90-days',
    cat: 'partner',
    q: {
      en: `What would your first ninety days in this role look like?`,
      zh: `你上任頭九十日會點做？`,
    },
    assessing: {
      en: `Whether you would learn before acting, produce something useful early, and avoid the two classic errors of a senior hire: reorganising in month one, or listening for a quarter with nothing to show. For this candidate, also whether he is honest about what he has to learn.`,
      zh: `睇你會唔會先學後做、及早交到有用嘅嘢，同避開資深新人兩個經典錯誤：第一個月就重組，或者聽足一季但乜都交唔出。對呢位候選人，仲要睇佢對自己要學乜夠唔夠老實。`,
    },
    framework: {
      en: `1. Split into learn / diagnose / act, with one concrete output at each point.
2. Name who you would talk to and what data you would pull.
3. Commit to a written diagnosis by about day 45 that leadership can disagree with.
4. Choose two or three things to do, and say what you will not touch yet.
5. State your own learning gaps and how you will close them.`,
      zh: `1. 分成學習／診斷／行動，每個階段有一樣具體產出。
2. 講明你會搵邊啲人傾、攞咩數據。
3. 承諾大約第 45 日交一份書面診斷，等管理層可以唔同意。
4. 揀兩三樣嘢做，亦講明暫時唔掂乜。
5. 講出自己嘅學習缺口同點補。`,
    },
    strong: {
      en: `Thirty days of listening with a specific list, a written diagnosis by day forty-five, and two or three plays running by day ninety.

In the first month I'd talk to the field sellers and their managers in each market, the leaders of the ten partners that matter most, and at least five customers who went through a pilot, including ones that stalled. In parallel I'd pull whatever data exists on pipeline by partner, funded engagements, and what happened to them afterwards. The question I'm trying to answer is where the funnel leaks: before the pilot, between pilot and production, or after go-live when consumption doesn't ramp.

Around day forty-five I'd put one page in front of my manager: here's what I think is going on, here are the three numbers behind it, here's what I propose. I'd expect to be wrong on some of it, which is the point of writing it early.

By day ninety I'd want two or three joint account plans being executed with named partners, one visible result, and a regular rhythm with the field. A visible result can also be a pilot we stopped. What I wouldn't do in that time is redesign the partner tiers or the coverage model.

And I'd be learning hard on two fronts. Internal process, which I can't know from outside. And depth on the data platform, where I'm stronger on AI and applications than on warehouse internals. I'd book time with the customer engineers for that every week.`,
      zh: `頭三十日帶住清單去聽，第四十五日交書面診斷，第九十日有兩三個 play 行緊。

第一個月我會同每個市場嘅前線 seller 同佢哋經理傾，同最重要嗰十間 partner 嘅領導傾，再搵最少五個做過 pilot 嘅客，包括卡住咗嘅。同時攞晒現有數據：按 partner 分嘅 pipeline、有 funding 嘅項目，同佢哋之後點。我想答嘅問題係個漏斗喺邊度漏：pilot 之前、pilot 同 production 之間，定係 go-live 之後 consumption 升唔上。

大約第四十五日，我會擺一頁紙喺上司面前：我認為發生緊乜、背後三個數字、我建議點做。我預咗有啲會錯，早啲寫出嚟就係為咗呢樣。

去到第九十日，我想有兩三個 joint account plan 同具名 partner 執行緊、有一個睇得見嘅成果，同埋同前線有固定節奏。睇得見嘅成果亦可以係我哋叫停咗一個 pilot。呢段時間我唔會做嘅，係重新設計 partner 分層或者 coverage 模式。

同時我會喺兩方面搏命學。一係內部流程，外面嘅人冇可能知。二係 data 平台嘅深度：我喺 AI 同應用方面強過 warehouse 內部原理。呢樣我會每個星期約 customer engineer 補。`,
    },
    weak: {
      en: `In the first thirty days I would meet all the stakeholders and build relationships. In the next thirty I would develop a comprehensive regional partner strategy, and in the final thirty I'd start executing it and driving results. I'm a fast learner and I'd bring my CEO experience to quickly make an impact and transform how the team works with partners.`,
      why: {
        en: `A template with no content: no named people, no data, no question being answered, no output. "Transform how the team works" before knowing how it works is the month-one arrogance interviewers screen for. No acknowledgement of anything to learn.`,
        zh: `得個範本冇內容：冇講搵邊個、冇數據、冇要答嘅問題、冇產出。未知團隊點運作就話要「transform」，正係面試官要篩走嘅第一個月自大。亦冇承認自己有嘢要學。`,
      },
    },
    followups: [
      { en: `What would you want from me, as your manager, in the first two weeks?`, zh: `頭兩個星期，你想我呢個上司俾你乜？` },
      { en: `On day forty-five your diagnosis contradicts the regional sales leader's view. How do you handle it?`, zh: `第四十五日你個診斷同區域銷售主管嘅睇法相反。你點處理？` },
      { en: `Which of your instincts as a founder would you deliberately hold back in the first quarter?`, zh: `你作為創辦人嘅邊啲本能，頭一季會刻意收起？` },
    ],
  },
];

const commercial: InterviewQ[] = [
  {
    id: 'comm-pilot-funding-request',
    cat: 'commercial',
    q: {
      en: `A partner comes to you asking for funding for a pilot at one of your accounts. What do you need to see before you say yes?`,
      zh: `一間 partner 嚟搵你，要求為你其中一個 account 嘅 pilot 攞 funding。你要見到乜先會話得？`,
    },
    assessing: {
      en: `Investment discipline. The interviewer wants a short list of evidence that predicts whether a pilot reaches production, a rough return test, and proof that you would say no. Reciting Google's funding rules would be a mistake: they are not public.`,
      zh: `投資紀律。面試官想聽一張短清單，列出可以預測 pilot 上唔上到 production 嘅證據、一個粗略嘅回報測試，同埋你真係會講「唔得」嘅證明。背 Google 嘅 funding 規則反而係錯，因為冇公開。`,
    },
    framework: {
      en: `1. Treat the request as an investment case: what is bought, what return, by when.
2. Ask for the evidence that predicts conversion: a business owner with a metric, a production path with budget and date, data that is ready.
3. Check that the others have something at stake too (the customer and the partner).
4. Apply a return test and say it is your own rule of thumb [!illus].
5. Define the exit before you start: what result stops the spend.`,
      zh: `1. 當個要求係一宗投資個案：買乜、回報幾多、幾時見到。
2. 要可以預測轉化嘅證據：有業務負責人同指標、有 budget 同日期嘅 production 路徑、ready 嘅數據。
3. 睇其他人有冇落注（客同 partner）。
4. 套一個回報測試，講明係你自己嘅經驗法則 [!illus]。
5. 開始之前定好退場：乜嘢結果會停止使錢。`,
    },
    strong: {
      en: `Five things, on one page. I'd expect a good partner to bring most of them without being asked.

One, a named business owner at the customer, not only IT, with a metric and today's baseline. Two, the production path: if the pilot works, who signs, from which budget, by what date. If nobody can answer that, it's a demo and not a pilot. Three, data readiness: is the data accessible and has security approved its use. In my experience that's what makes pilots late. Four, what the others are putting in: the partner's named team, and ideally some payment or dedicated people from the customer. Five, the expected production consumption and when it starts.

Then a rough return test. My personal rule of thumb, and it isn't any vendor's policy, is that expected first-year production consumption should be something like five to ten times the funding. Below that I'd ask why we're doing it.

I'd also agree the stop conditions upfront. The evidence on pilots is contested but it points one way. The MIT study everyone quotes claimed about 95 percent of generative AI pilots show no measurable P&L impact. The method has been criticised, but Gartner and McKinsey point in the same direction. So I assume most requests shouldn't be funded as submitted. When I say no, I say what's missing, because usually it's fixable, and usually it's the business owner.`,
      zh: `五樣嘢，一頁紙。好嘅 partner 唔使我問都會帶齊大部分。

第一，客嗰邊有名有姓嘅業務負責人，唔可以淨係 IT，仲要有指標同今日嘅 baseline。第二，production 路徑：pilot 成功嘅話邊個簽、用邊個 budget、幾時。答唔到嘅話，嗰個係 demo，唔係 pilot。第三，data readiness：數據攞唔攞到、保安批咗未。以我經驗，pilot 遲就係遲喺呢度。第四，其他人落咗乜：partner 具名嘅團隊，最好客都有俾錢或者派專人。第五，預期 production consumption 幾多、幾時開始。

之後做個粗略回報測試。我自己嘅經驗法則，唔係任何 vendor 嘅政策，係預期第一年 production consumption 應該有 funding 嘅五至十倍左右。低過呢個數我會問點解要做。

停止條件我亦會事先講好。關於 pilot 嘅證據有爭議，但方向一致。人人引用嗰份 MIT 研究聲稱大約 95% 嘅 generative AI pilot 冇可量度嘅 P&L 影響。方法受過批評，但 Gartner 同 McKinsey 都指向同一方向。所以我假設大部分申請照原樣都唔應該批。我講「唔得」嗰陣會講明缺乜，因為通常補得返，而通常缺嘅係業務負責人。`,
    },
    weak: {
      en: `I'd look at how strategic the account is and how strong our relationship with the partner is. If it's a key logo and a trusted partner, I would approve it, because pilots are how we get our foot in the door. Google has DAF and PSF funds for exactly this, which cover fifty percent of the pilot, so the risk to us is limited.`,
      why: {
        en: `It funds on logo and friendship, which is how budgets get spent on pilots that never convert. It also quotes a funding percentage as fact; the fund names are public but the rates are not. The interviewer concludes: no criteria, no exit, and willing to invent internal detail.`,
        zh: `靠 logo 同交情批錢，預算就係咁樣花喺永遠唔會轉化嘅 pilot 上面。仲將一個 funding 百分比當事實講；基金名係公開嘅，但比率冇公開。面試官嘅結論：冇準則、冇退場，仲肯作內部細節。`,
      },
    },
    followups: [
      { en: `The customer will not put in any money of its own. Do you still fund it?`, zh: `客自己一蚊都唔肯出。你仲 fund 唔 fund？` },
      { en: `Your seller says the pilot is needed to keep a competitor out, even though there is no business owner. What do you do?`, zh: `你個 seller 話做 pilot 係為咗擋住對手，雖然冇業務負責人。你點做？` },
      { en: `How did you arrive at five to ten times, and when would you go below it?`, zh: `五至十倍點嚟？幾時你會接受低過呢個數？` },
      { en: `Would you rather fund ten small pilots or two large ones with the same budget?`, zh: `同一個 budget，你寧願 fund 十個細 pilot 定兩個大嘅？` },
    ],
  },
  {
    id: 'comm-late-pilot',
    cat: 'commercial',
    q: {
      en: `A funded pilot is three months late and the partner is asking for more time and more money. Do you continue or stop?`,
      zh: `一個有 funding 嘅 pilot 遲咗三個月，partner 要求更多時間同更多錢。你繼續定叫停？`,
    },
    assessing: {
      en: `Whether you can make a kill decision without being captured by sunk cost or by the relationship, and whether you diagnose the cause before deciding. The interviewer also listens for how you would stop something without damaging the customer or the partner.`,
      zh: `睇你做叫停決定嗰陣會唔會俾 sunk cost 或者交情綁住，同埋你會唔會先診斷原因再決定。面試官亦會聽你點樣叫停而唔傷到客同 partner。`,
    },
    framework: {
      en: `1. Ignore what has been spent; ask what the next dollar buys.
2. Find the cause of the delay: customer dependency, scope, partner skill, or loss of sponsorship.
3. Re-test the original conditions: sponsor, data, production path.
4. Choose between a short gated extension with a pass/fail test and a clean stop.
5. Whatever you choose, communicate it yourself and record what was learned.`,
      zh: `1. 唔好理已經使咗幾多；問下一蚊買到乜。
2. 搵出延誤原因：客方依賴、scope、partner 技術，定係冇咗 sponsor。
3. 重新測試原先嘅條件：sponsor、數據、production 路徑。
4. 喺「短期、有關卡、有合格標準嘅延期」同「乾淨叫停」之間揀。
5. 無論揀邊樣，都要親自溝通，同記低學到乜。`,
    },
    strong: {
      en: `Neither yet. First I need to know why it's late, because the four usual causes lead to different answers.

If it's late because the customer couldn't provide data access or environments, that's fixable and it isn't really the partner's fault. If the scope grew, the pilot has turned into a project and needs to be re-cut. If the partner's team isn't good enough, more money buys more of the same. And if the business sponsor has gone quiet, it's already dead and nobody has said so.

So I'd make two calls, one to the partner's delivery lead and one to the customer's business owner. The test is simple. Is the owner still asking for it, and is there still a production decision with a date and a budget behind it?

If yes, I'd extend, but as a gate and not an open cheque. Four weeks, a narrower scope, one pass-or-fail criterion written down, and I'd ask the partner to carry part of the extra cost. On a fixed price they're already losing money every week, so they want it finished as much as I do.

If no, I'd stop it, and I'd tell the partner and the customer myself. Having been the partner in that conversation, I can say the worst version is a pilot nobody cancels and everybody stops attending. A clean stop with reasons keeps the relationship and frees their engineers for work that pays.`,
      zh: `暫時兩樣都唔係。我要先知點解遲，因為四個常見原因會帶去唔同答案。

如果係客俾唔到 data access 或者環境，咁補得返，亦唔算 partner 錯。如果 scope 大咗，個 pilot 已經變成項目，要重新切。如果 partner 隊人唔夠好，加錢只會買到更多同樣嘅嘢。如果業務 sponsor 冇晒聲氣，咁其實已經死咗，只係冇人講。

所以我會打兩個電話，一個俾 partner 嘅交付主管，一個俾客嘅業務負責人。測試好簡單：負責人仲有冇追住要？背後仲有冇一個有日期、有 budget 嘅 production 決定？

有嘅話我會延，但係一道關卡，唔係空白支票。四個星期、收窄 scope、寫低一條合格或者唔合格嘅標準，同埋我會要求 partner 分擔部分額外成本。做 fixed price 嘅話佢哋每個星期都蝕緊，想做完嘅心同我一樣。

冇嘅話我會叫停，而且我親自同 partner 同客講。我做過嗰場對話入面嘅 partner，可以話最差嘅版本係一個冇人取消、但人人都唔再出席嘅 pilot。講明原因、乾淨叫停，先保得住關係，亦放返佢哋啲工程師去做有錢收嘅工作。`,
    },
    weak: {
      en: `We've already invested a lot in this pilot and the account is strategic, so I would give the partner a little more time. Stopping now would waste everything we've put in and would damage the relationship with both the customer and the partner. I'd ask the partner to add more resources and report weekly until it's back on track.`,
      why: {
        en: `Textbook sunk-cost reasoning: the decision is justified by what was spent, not by what the next dollar buys. No diagnosis of why it is late, no test, no end date. The interviewer concludes this person will carry zombie pilots on the books indefinitely.`,
        zh: `教科書式 sunk cost 思維：用已經使咗嘅錢去支持決定，而唔係下一蚊買到乜。冇診斷點解遲、冇測試、冇完結日期。面試官會斷定呢個人會無限期養住一堆喪屍 pilot。`,
      },
    },
    followups: [
      { en: `The account seller wants it kept alive because the renewal is next quarter. Does that change your decision?`, zh: `Account seller 想保住佢，因為下季要續約。會唔會改變你嘅決定？` },
      { en: `How do you tell the customer's sponsor you are stopping without making the partner look bad?`, zh: `你點同客個 sponsor 講要叫停，而又唔令 partner 冇面？` },
      { en: `What would you change in how the next pilot is set up so you are not here again?`, zh: `下一個 pilot 嘅設定你會改乜，等唔使再嚟到呢一步？` },
    ],
  },
  {
    id: 'comm-poc-success-criteria',
    cat: 'commercial',
    q: {
      en: `How do you set success criteria for a proof of concept so that it actually leads to production?`,
      zh: `你點為一個 POC 定 success criteria，令佢真係通向 production？`,
    },
    assessing: {
      en: `Delivery rigour and hands-on AI credibility. The interviewer checks that your criteria are measurable, agreed before the start by the person who owns the budget, and linked to a decision. For AI work they also listen for evaluation sets and run cost, which is where this candidate's builder background should show.`,
      zh: `交付紀律同落手做 AI 嘅可信度。面試官要睇你啲準則係咪可量度、開始前已經同揸 budget 嗰個人講好、同一個決定掛鈎。AI 工作仲會聽你有冇講 evaluation set 同 run cost，呢位候選人嘅 builder 背景應該喺呢度顯出嚟。`,
    },
    framework: {
      en: `1. Start from the decision: what will the customer do if it passes, and who decides.
2. Write three kinds of criteria: business (metric versus baseline), technical (quality on a held-out test set, latency, cost per unit), readiness (security, integration, ownership).
3. Fix thresholds and the test data before building.
4. Time-box it and keep the scope to one workflow.
5. Check the criteria are neither trivially easy nor impossible.`,
      zh: `1. 由決定開始：過咗關客會做乜，邊個話事。
2. 寫三類準則：業務（指標對 baseline）、技術（喺留起嘅測試集上面嘅質素、latency、每單位成本）、就緒程度（保安、整合、歸屬）。
3. 起嘢之前定好門檻同測試數據。
4. 設時限，scope 只限一個流程。
5. 檢查準則唔係易到冇意義，亦唔係冇可能達到。`,
    },
    strong: {
      en: `I write them backwards from the decision. Before anyone builds, I want one sentence signed off by the budget owner: "If the pilot achieves X, we will go to production by this date with this budget." If the customer won't write that sentence, the criteria don't matter.

Then three kinds of criteria. A business one against a baseline. A technical one. And a readiness one.

Let me make it concrete with an invented example: document handling in trade finance. Business: cut handling time per case from two days to four hours. Technical: at least 95 percent field-level accuracy on five hundred documents the team has never seen, held back before we start, and a run cost under an agreed amount per document. Readiness: security review passed, and one integration into the real workflow system and not a standalone screen.

The held-back test set is the part people skip. I build AI products myself, and without a fixed evaluation set everyone judges the demo by feel, and the feeling changes with whoever is in the room. I'd add the run cost for the same reason: a pilot that works at a cost per transaction the business can't accept has not passed.

I'd time-box it to six or eight weeks on one workflow. The trade-off is calibration. Criteria that are too easy prove nothing to the CFO, and criteria set at perfection kill something that would have been worth deploying at ninety percent with a human check.`,
      zh: `我由決定倒返轉頭寫。未有人落手起嘢之前，我要揸 budget 嗰個人簽一句說話：「如果 pilot 達到 X，我哋會喺呢個日期之前、用呢筆 budget 上 production。」如果客唔肯寫呢句，啲準則有冇都冇分別。

之後係三類準則：一條對 baseline 嘅業務準則、一條技術準則、一條就緒準則。

我用一個虛構例子講具體啲：貿易融資嘅文件處理。業務：每宗個案處理時間由兩日減到四個鐘。技術：喺五百份團隊未見過、開始之前已經留起嘅文件上面，欄位層面準確度最少 95%，同埋每份文件嘅 run cost 低過講好嘅數。就緒：過咗保安審查，同埋有一個接入真正流程系統嘅整合，唔係一個獨立畫面。

留起測試集呢步最多人跳過。我自己有做 AI 產品，冇一個固定嘅 evaluation set，人人都係憑感覺判斷個 demo，而感覺會跟住房入面有邊個而變。Run cost 我都會加，原因一樣：pilot 行得通，但每宗交易成本業務接受唔到，就唔算過關。

時限我會定六至八個星期，只做一個流程。取捨在於校準。準則太易，喺 CFO 面前證明唔到乜；要求完美，又會殺死一啲九成準確加人手覆核已經值得部署嘅嘢。`,
    },
    weak: {
      en: `The success criteria should be agreed with the customer at the kickoff. Typically we would show that the solution works technically, that the users like it, and that it demonstrates clear business value. After the POC we'd present the results to the stakeholders and discuss next steps towards a production rollout.`,
      why: {
        en: `"Works", "users like it" and "clear value" cannot be failed, so they cannot be passed either. Nothing ties the result to a decision, and "discuss next steps" is where pilots go to die. The interviewer concludes the candidate has run demos, not gated pilots.`,
        zh: `「行得通」、「用戶鍾意」、「有清晰價值」呢啲準則冇可能唔合格，所以亦冇可能算合格。結果同任何決定都冇掛鈎，而「傾下一步」正係 pilot 死嘅地方。面試官會覺得呢個人做過 demo，冇做過有關卡嘅 pilot。`,
      },
    },
    followups: [
      { en: `The pilot hits 91 percent against a 95 percent threshold. The sponsor still wants to go ahead. What do you advise?`, zh: `Pilot 做到 91%，門檻係 95%，但 sponsor 仍然想做。你點建議？` },
      { en: `Who should own the evaluation set: the customer, the partner or Google?`, zh: `Evaluation set 應該由邊個擁有：客、partner 定 Google？` },
      { en: `How do you set criteria for an agent whose output is a judgement, not a field you can mark right or wrong?`, zh: `如果 agent 嘅輸出係判斷，唔係可以打剔打交嘅欄位，你點定準則？` },
    ],
  },
  {
    id: 'comm-sow-price-review',
    cat: 'commercial',
    q: {
      en: `A partner sends you a statement of work for a data platform project that you are co-funding. How do you review the price?`,
      zh: `Partner 傳咗一份你有份出資嘅 data platform 項目 statement of work 俾你。你點審個價？`,
    },
    assessing: {
      en: `"SOW pricing" is in the job description. The interviewer checks whether you can read a services estimate critically (effort, rates, assumptions, acceptance, change control) and whether you know the limit of your standing: it is the partner's contract with the customer.`,
      zh: `「SOW pricing」喺 JD 入面。面試官要睇你識唔識批判咁讀一份 services 報價（工作量、rate、假設、驗收、change control），同埋你知唔知自己身份嘅界線：嗰份係 partner 同客之間嘅合約。`,
    },
    framework: {
      en: `1. Be clear about your standing: you review because your money is in it, not because you set the partner's price.
2. Rebuild the price: roles, days, rates. Compare with market ranges [!conv].
3. Read the assumptions and dependencies; that is where overruns hide.
4. Check acceptance criteria and change control exist and are objective.
5. Sanity-check services against the consumption it should produce, and look for both failure modes: padded and under-priced.`,
      zh: `1. 搞清楚自己身份：你審係因為你有錢喺入面，唔係因為你幫 partner 定價。
2. 重組個價：角色、日數、rate，同市場範圍比 [!conv]。
3. 讀假設同依賴；超支就係匿喺嗰度。
4. 睇有冇客觀嘅 acceptance criteria 同 change control。
5. 將 services 同佢應該帶嚟嘅 consumption 對一對，兩種毛病都要搵：報大數同報得太平。`,
    },
    strong: {
      en: `I read it the way I used to write them. One thing first: it's the partner's contract and their price to set. I'm reviewing because Google's money is in the deal, so my question is whether this SOW will deliver a production workload, and not whether I'd have charged the same.

I start by rebuilding the number: which roles, how many days, at what rate. As a rough market guide, an onshore integrator consultant in Hong Kong or Singapore is typically somewhere between eight hundred and eighteen hundred US dollars a day, and offshore a few hundred. Those are rules of thumb, but they tell me quickly whether a price is padded with senior days or suspiciously cheap.

Cheap worries me more. An under-priced fixed-price SOW usually means the partner plans to recover the margin through change requests, or hasn't understood the data work. So the second thing I read is the assumptions page: who provides data access, by when, in what quality, and what happens if they don't.

Third, acceptance criteria. Are they objective, and is there a change-control clause? Fourth, what's missing: is there anything for run and handover, or does it end at go-live?

Last, a ratio check. If the services cost four hundred thousand and the workload will consume fifty thousand a year, I want to understand why Google is co-funding it at all. If something looks off, I ask the partner to walk me through it. In my experience the conversation tells me more than the document.`,
      zh: `我會用以前自己寫 SOW 嘅方法去讀。先講一樣：呢份係 partner 嘅合約，價錢由佢哋定。我審係因為 Google 有錢喺單 deal 入面，所以我問嘅係呢份 SOW 交唔交到一個 production workload，唔係我自己會唔會收同一個價。

我第一步係重組個數：邊啲角色、幾多日、咩 rate。粗略嘅市場參考係：香港或新加坡 onshore integrator 顧問通常每日八百至千八美元，offshore 就幾百。呢啲係行規，但好快話到我知個價係塞咗資深人日，定係平得可疑。

平我反而更擔心。Fixed-price SOW 報得太低，通常代表 partner 打算靠 change request 賺返啲 margin，或者未明啲 data 工作。所以第二樣我讀假設嗰頁：邊個提供 data access、幾時、咩質素、俾唔到又點。

第三係 acceptance criteria：客唔客觀、有冇 change control 條款。第四係睇缺咗乜：有冇包營運同交接，定係去到 go-live 就完。

最後做個比例檢查。如果 services 收四十萬，而個 workload 一年只 consume 五萬，我要明白 Google 點解要出資。如果有嘢唔對路，我會叫 partner 親自解釋一次。以我經驗，嗰場對話話到我知嘅嘢多過份文件。`,
    },
    weak: {
      en: `I'd check that the SOW is within the approved funding limit and that it follows the standard template. Pricing is really the partner's business, so as long as the customer is happy with the number and the scope looks complete, I wouldn't interfere. If the price seems high I'd ask them to sharpen their pencil to help us win.`,
      why: {
        en: `It reduces review to form-checking and a discount request. No effort build-up, no assumptions, no acceptance criteria, and no awareness that an under-priced SOW is the more dangerous one. The interviewer hears someone who would co-fund a project that was always going to overrun.`,
        zh: `將審核變成對表格同叫人減價。冇重組工作量、冇睇假設、冇睇 acceptance criteria，亦唔知報得太平嘅 SOW 先最危險。面試官聽到嘅係一個會出資俾註定超支嘅項目嘅人。`,
      },
    },
    followups: [
      { en: `The price is forty percent below what you think the work needs. The customer is delighted. Do you say anything?`, zh: `個價比你認為所需嘅低四成，客好開心。你出唔出聲？` },
      { en: `Which three assumptions would you look for first in a data migration SOW?`, zh: `一份 data migration SOW，你第一時間會搵邊三個假設？` },
      { en: `How would an AI tool that analyses SOWs change the way you do this review, and what would you still check yourself?`, zh: `如果有 AI 工具幫你分析 SOW，你嘅審核方法會點變？邊啲你仍然會自己查？` },
    ],
  },
  {
    id: 'comm-funnel-bottleneck',
    cat: 'commercial',
    q: {
      en: `What does a healthy partner funnel look like, and how do you diagnose where it is stuck?`,
      zh: `一個健康嘅 partner 漏斗係點？你點診斷佢卡喺邊度？`,
    },
    assessing: {
      en: `Analytical method. The interviewer wants a staged funnel that runs past the signature into production and consumption, the two measures per stage (conversion and time), and a diagnostic habit of segmenting and then reading real deals. Invented benchmark percentages presented as fact count against you.`,
      zh: `分析方法。面試官想聽一個有階段、一路行過簽約去到 production 同 consumption 嘅漏斗，每個階段兩個量度（轉化率同時間），同埋先分組、再睇真實 deal 嘅診斷習慣。將自己作嘅 benchmark 百分比當事實講會扣分。`,
    },
    framework: {
      en: `1. Draw the stages end to end, past closed-won to production and consumption ramp.
2. For each stage measure two things: conversion rate and time in stage.
3. Compare against your own history or the best segment, not an invented benchmark.
4. Segment the weak stage (partner, country, industry, deal size) to see whether the problem is general or local.
5. Read five real deals at that stage to find the cause before prescribing a fix.`,
      zh: `1. 由頭到尾畫出各階段，行過 closed-won 去到 production 同 consumption 爬升。
2. 每個階段量兩樣：轉化率同停留時間。
3. 同自己嘅歷史或者最好嗰組比，唔係同一個作出嚟嘅 benchmark 比。
4. 將弱嗰個階段分組（partner、國家、行業、deal 大細），睇問題係普遍定局部。
5. 讀嗰個階段五單真 deal 搵原因，先好開藥。`,
    },
    strong: {
      en: `Healthy means the funnel keeps its shape all the way to consumption, not just to signature. I'd lay it out as: qualified opportunity, workshop or assessment, pilot, production decision, go-live, and consumption against plan at six and twelve months. At each step I look at two numbers, the conversion rate and how long deals sit there.

Diagnosis is finding the step where one of those two breaks. Let me use made-up numbers. A hundred workshops, thirty pilots, six in production. The team's instinct will be to run more workshops. The numbers say the opposite: the top is fine and four out of five pilots die.

Then I segment that step. Is it every partner or two of them? One country? One type of use case? And then I read five actual stalled deals, because the cause is never in the dashboard. In my experience there's a short list of patterns. Lots of workshops and few pilots means weak qualification. Pilots that don't convert usually have no business owner or the data isn't ready. Signed but slow to go live points to partner delivery capacity or the customer's procurement. Live but flat consumption is an adoption problem.

Each of those has a different fix and a different owner, which is why I'd resist a general "improve the funnel" initiative. I'd also be careful with benchmarks. I'd compare each segment with our own best segment, because I don't have a reliable external number for what conversion "should" be.`,
      zh: `健康嘅意思係個漏斗一路去到 consumption 都保持到形狀，唔止去到簽約。我會咁排：qualified opportunity、workshop 或 assessment、pilot、production 決定、go-live，同六個月同十二個月嘅 consumption 對計劃。每一步我睇兩個數：轉化率，同 deal 喺嗰度停幾耐。

診斷就係搵出邊一步其中一個數斷咗。我用虛構數字講：一百個 workshop、三十個 pilot、六個上 production。團隊嘅本能係做多啲 workshop。但數字講相反：頂部冇問題，五個 pilot 死四個。

之後我將嗰一步分組。係個個 partner 都係，定係其中兩間？一個國家？一類 use case？然後我會讀五單真係卡住嘅 deal，因為原因永遠唔喺 dashboard 入面。以我經驗，模式得幾種。Workshop 多、pilot 少，即係 qualification 弱。Pilot 轉化唔到，通常係冇業務負責人或者數據未 ready。簽咗但遲遲未 go-live，指向 partner 交付 capacity 或者客嘅採購。Live 咗但 consumption 平，係採用問題。

每一種嘅解法同負責人都唔同，所以我會抗拒一個籠統嘅「改善漏斗」計劃。Benchmark 我亦會小心用。我會將每一組同我哋自己最好嗰組比，因為我冇一個可靠嘅外部數字話轉化率「應該」係幾多。`,
    },
    weak: {
      en: `A healthy funnel has three times pipeline coverage and a steady flow of deal registrations from partners. Industry best practice is a thirty percent conversion from pilot to production. If the funnel is stuck I'd work with the partners to generate more pipeline through joint marketing events and enablement, because more at the top always means more at the bottom.`,
      why: {
        en: `It stops at signature, quotes a "best practice" percentage with no source, and prescribes more top-of-funnel activity without finding where the loss is. The interviewer concludes the candidate manages activity, not conversion, and is comfortable asserting numbers he cannot support.`,
        zh: `去到簽約就停、引用一個冇出處嘅「best practice」百分比、未搵到邊度漏就開藥叫做多啲漏斗頂部活動。面試官會覺得呢個人管理嘅係活動量唔係轉化，仲好自在咁講一啲撐唔住嘅數字。`,
      },
    },
    followups: [
      { en: `Your data shows pilots convert at twice the rate with one partner than with the rest. What do you do with that?`, zh: `數據顯示其中一間 partner 嘅 pilot 轉化率係其他嘅兩倍。你會點用呢個發現？` },
      { en: `Time in stage is fine but deal size is shrinking every quarter. What might be happening?`, zh: `停留時間正常，但 deal 大細每季都縮。可能發生緊乜？` },
      { en: `Which of these stages would you trust an AI agent to monitor for you, and what would you ask it to flag?`, zh: `邊啲階段你會放心交俾 AI agent 幫你監察？你會叫佢 flag 乜？` },
      { en: `How do you handle the fact that stage definitions differ between countries?`, zh: `各國對階段嘅定義唔同，你點處理？` },
    ],
  },
  {
    id: 'comm-consumption-milestones',
    cat: 'commercial',
    q: {
      en: `How would you tie partner investment to post-sale consumption milestones?`,
      zh: `你會點將對 partner 嘅投資同售後 consumption milestone 掛鈎？`,
    },
    assessing: {
      en: `Whether you can design an incentive that pays for production and not for activity, while respecting what the partner can control and can afford. The interviewer also checks that you do not claim to know Google's actual claim rules.`,
      zh: `睇你設計唔設計到一個為 production 而唔係為活動量俾錢嘅誘因，同時顧及 partner 控制到乜、負擔到乜。面試官亦會睇你有冇扮識 Google 實際嘅 claim 規則。`,
    },
    framework: {
      en: `1. State what you want to buy: a workload in production that keeps being used.
2. Break the payment into tranches along the path (start, go-live, usage at a later date).
3. Choose milestones the partner can influence and that you can measure objectively.
4. Balance back-loading against the partner's cash flow and bench cost.
5. Decide in advance what happens when the customer, not the partner, causes the miss.`,
      zh: `1. 講明你想買乜：一個上咗 production 而且持續有人用嘅 workload。
2. 將付款沿住條路分期（開始、go-live、之後某日嘅使用量）。
3. 揀 partner 影響到、你又可以客觀量度嘅 milestone。
4. 喺「押後付款」同 partner 嘅現金流、bench 成本之間取平衡。
5. 事先決定如果未達標係客而唔係 partner 造成，點處理。`,
    },
    strong: {
      en: `By paying in stages, with the largest stage on the thing I actually want, which is a workload still being used months after go-live.

A caveat first: I don't know Google's claim rules. What's public is that its partner tooling can generate funding claims from consumption milestones, so the idea of linking the two clearly exists. The design below is how I'd think about it, not a description of the programme.

Say there are three tranches. A smaller one at signed SOW and kickoff, because the partner has to staff the team and that costs cash from day one. A second at go-live, evidenced by the workload running in production. A third when consumption reaches an agreed level at, say, ninety and a hundred and eighty days.

Two trade-offs matter. The first is cash. If I push seventy percent to the back, a twenty-person boutique simply can't afford to play, and I'm left with only large partners. So the split should differ by partner size. The second is control. Consumption depends on the customer's adoption, which the partner influences but doesn't own. So I'd mix the dollar milestone with ones closer to the partner's work, such as data volume loaded, active users, or a second use case live. And I'd agree in advance what happens if the customer freezes the programme.

I'd watch one side effect too. A partner paid on consumption has no incentive to optimise the customer's bill, so I'd keep cost-efficiency in the acceptance criteria.`,
      zh: `分期俾，最大嗰期放喺我真正想要嘅嘢上面，即係一個 go-live 幾個月之後仲有人用嘅 workload。

先講個但書：Google 嘅 claim 規則我唔知。公開嘅係佢嘅 partner 工具可以由 consumption milestone 產生 funding claim，所以將兩者掛鈎呢個概念明顯存在。下面係我會點諗，唔係描述個計劃。

假設分三期。細啲嗰期喺簽 SOW 同 kickoff 俾，因為 partner 要配人，第一日就要現金。第二期喺 go-live，以 workload 喺 production 行緊為證。第三期喺 consumption 去到講好嘅水平，譬如第九十日同第一百八十日。

有兩個取捨要緊。第一係現金。如果我將七成推到最後，一間廿人嘅 boutique 根本玩唔起，我就淨返大 partner。所以比例應該按 partner 規模而唔同。第二係控制權。Consumption 取決於客嘅採用，partner 影響到但話唔到事。所以我會將金額 milestone 同啲貼近 partner 工作嘅 milestone 撈埋，例如載入咗幾多數據、活躍用戶、第二個 use case 上線。如果客凍結成個計劃點算，我亦會事先講好。

仲有一個副作用我會留意。按 consumption 收錢嘅 partner 冇誘因幫客優化張單，所以我會將成本效益留喺 acceptance criteria 入面。`,
    },
    weak: {
      en: `I would only pay partners once the customer hits the consumption target, because that way we only pay for results and there's no risk to Google. Partners who believe in their solution should be happy to be paid on outcomes. It keeps everyone accountable and focused on what matters, which is consumption.`,
      why: {
        en: `Paying entirely at the end pushes all risk and all financing onto the partner, for an outcome the partner does not control. Small specialist partners drop out and large ones price the risk in. The interviewer concludes the candidate has not thought about partner cash flow, which is odd for a former SI owner.`,
        zh: `全部押到最後先俾，即係將所有風險同資金壓力推晒俾 partner，而個結果 partner 又控制唔到。細嘅專門 partner 會退出，大嘅就將風險計入價錢。面試官會覺得呢個人冇諗過 partner 嘅現金流，對一個做過 SI 老闆嘅人嚟講好奇怪。`,
      },
    },
    followups: [
      { en: `The workload went live but consumption is at forty percent of plan after six months. Does the partner get the last tranche?`, zh: `Workload go-live 咗，但六個月後 consumption 只係計劃嘅四成。Partner 攞唔攞到最後一期？` },
      { en: `How would you stop a partner from inflating consumption to hit a milestone, for example with inefficient queries?`, zh: `你點防止 partner 為咗達標而谷大 consumption，例如用低效嘅 query？` },
      { en: `What milestone would you use for an agent deployment where usage is priced per seat, not per query?`, zh: `如果 agent 部署係按 seat 而唔係按 query 收費，你會用咩 milestone？` },
    ],
  },
  {
    id: 'comm-optimisation-lower-bill',
    cat: 'commercial',
    q: {
      en: `A partner runs a cost-optimisation exercise and cuts your customer's Google Cloud bill by thirty percent. Is that good or bad for Google?`,
      zh: `一間 partner 做咗成本優化，將你個客嘅 Google Cloud 賬單減咗三成。對 Google 係好事定壞事？`,
    },
    assessing: {
      en: `Long-term judgement under a short-term incentive. The interviewer wants to see that you side with the customer's interest, can explain the commercial logic of doing so, and are honest about the tension with a consumption-measured seller instead of pretending it does not exist.`,
      zh: `喺短期誘因之下嘅長線判斷。面試官想見到你企喺客嘅利益嗰邊、解釋到咁做嘅商業邏輯，同埋老實面對同一個按 consumption 計數嘅 seller 之間嘅張力，唔係扮冇事。`,
    },
    framework: {
      en: `1. Answer the question directly, then separate time horizons.
2. Quantify the short-term loss and what has to happen for it to come back.
3. Distinguish removing waste from moving workload away.
4. Turn the saving into the business case for the next workload.
5. Name who is hurt this quarter and how you handle that conversation.`,
      zh: `1. 直接答，再分開短線同長線。
2. 量化短期損失，同要發生乜先賺得返。
3. 分清楚「除走浪費」同「搬走 workload」。
4. 將慳到嘅錢變成下一個 workload 嘅 business case。
5. 點出今季邊個受傷，同你點處理嗰場對話。`,
    },
    strong: {
      en: `Good, and I'd say so to the customer. But I wouldn't pretend nobody is hurt this quarter.

Take the arithmetic. On a bill of a million dollars a year, thirty percent is three hundred thousand of consumption gone. If the account seller is measured on consumption, that's a real hole, and I'd speak to that seller before the exercise starts and not after. I don't know how Google's plans treat it, but the tension exists at every cloud vendor.

Why it's still good. A customer paying for waste finds out eventually, usually from a competitor or from their own finance team, and then the conversation is about trust. A CFO who has seen unit costs fall is the one who approves the next workload. In data platforms most of this saving is plain hygiene, such as partitioning tables so queries scan less, or moving steady workloads from on-demand to committed capacity. That's what a competent partner should be doing anyway.

So my job is to make the saving the opening of the next conversation. The three hundred thousand becomes the budget for the second use case, and I'd want the partner to arrive with that proposal in the same meeting as the savings report. For the partner, optimisation is also paid, repeatable work.

The one thing I would check is what kind of "optimisation" it was. Removing waste is healthy. If the bill dropped because workloads moved to another platform, that's a different conversation.`,
      zh: `好事，我亦會咁同客講。但我唔會扮今季冇人受傷。

計下條數。一年一百萬美元嘅賬單，三成即係三十萬 consumption 冇咗。如果 account seller 係按 consumption 計數，呢個係真窿，所以我會喺優化開始之前搵嗰位 seller 傾，唔係之後。Google 嘅計劃點處理我唔知，但呢個張力每間雲 vendor 都有。

點解仍然係好事。客為浪費俾錢，遲早會發現，通常係對手或者自己財務部話佢知，到時傾嘅就係信任問題。見過單位成本跌嘅 CFO，先會批下一個 workload。喺 data 平台，慳到嘅錢大部分只係基本衛生，例如將 table 做 partition 令 query 掃少啲，或者將穩定嘅 workload 由 on-demand 轉去 committed capacity。呢啲本來就係合格 partner 應該做嘅。

所以我嘅工作係將慳到嘅錢變成下一場對話嘅開頭。嗰三十萬變成第二個 use case 嘅 budget，我會要 partner 喺交節省報告嘅同一個會議就帶埋呢份提案嚟。對 partner 嚟講，優化亦係有錢收、可以重複做嘅工作。

我會查一樣嘢：嗰次係邊一種「優化」。除走浪費係健康。如果賬單跌係因為 workload 搬咗去第二個平台，就係另一場對話。`,
    },
    weak: {
      en: `It's bad in the short term because we lose consumption revenue and it makes it harder for the team to hit the number. I'd have a conversation with the partner about aligning on growth priorities, since they are supposed to help us grow the account, not shrink it. Maybe the optimisation could be phased so it doesn't hit this quarter.`,
      why: {
        en: `It puts the vendor's quarter ahead of the customer and proposes delaying a saving the customer is entitled to. That is a values failure as much as a commercial one. The interviewer concludes this person would damage customer trust to protect a number.`,
        zh: `將 vendor 自己一季嘅數放喺客前面，仲提議拖延客應得嘅節省。呢個既係商業判斷失誤，亦係價值觀問題。面試官會斷定呢個人會為保條數而傷害客戶信任。`,
      },
    },
    followups: [
      { en: `The account seller asks you to get the partner to delay the optimisation by one quarter. What do you say?`, zh: `Account seller 叫你令 partner 將優化推遲一季。你點答？` },
      { en: `How would you tell the difference between optimisation and a partner quietly moving workloads to another cloud?`, zh: `你點分「優化」同「partner 靜靜雞將 workload 搬去第二朵雲」？` },
      { en: `Should Google fund partners to do cost optimisation? Make the case either way.`, zh: `Google 應唔應該出資俾 partner 做成本優化？正反任揀一邊講。` },
    ],
  },
  {
    id: 'comm-deal-reg-dispute',
    cat: 'commercial',
    q: {
      en: `Two partners both claim the same opportunity under deal registration, and the customer's decision is four weeks away. How do you resolve it? And what do you take "deal registration SLAs" to mean?`,
      zh: `兩間 partner 都用 deal registration 話同一個機會係自己嘅，而客四個星期後就要決定。你點解決？同埋你點理解「deal registration SLAs」？`,
    },
    assessing: {
      en: `Fairness, speed and backbone in a conflict where someone will be unhappy. The interviewer checks that you establish facts, ask the customer, decide quickly and tell the loser yourself, and that you treat the jargon honestly.`,
      zh: `喺一個一定有人唔開心嘅衝突入面，睇你夠唔夠公平、快同有腰骨。面試官要睇你會唔會先查事實、問客、快手決定、親自通知輸嗰方，同老實處理個術語。`,
    },
    framework: {
      en: `1. State your reading of the jargon as a reading [!assume].
2. Establish a dated timeline of who did what with the customer.
3. Ask what the customer wants; their preference outranks your process.
4. Apply the written rule consistently and decide fast, since delay helps the competitor.
5. Deliver the decision to the loser personally, with reasons, and fix the ambiguity that caused the dispute.`,
      zh: `1. 講出你對術語嘅理解，標明係理解 [!assume]。
2. 整理一條有日期嘅時間線：邊個同客做過乜。
3. 問客想點；客嘅取向大過你嘅流程。
4. 一致咁套用成文規則，快啲決定，因為拖延只會幫對手。
5. 親自將決定連原因話俾輸嗰方知，再補返造成爭議嘅含糊位。`,
    },
    strong: {
      en: `Quickly, on facts, and with the customer's view counting most.

On the phrase: I read "deal registration SLA" as a committed turnaround time, meaning a partner who registers an opportunity gets a yes or no within a set number of days. I don't know the actual rule, so that's my interpretation. The reason it matters is the same reason this dispute is urgent. While nobody knows who owns the deal, neither partner invests in it, and a competitor uses those weeks.

So within a few days I'd do three things. Build a dated timeline: who registered when, and what each can show about real work with the customer, such as meetings, a proposal, or a named sponsor. A registration with nothing behind it is a land grab. Then ask the account seller, and if appropriate the customer directly, who they see as their partner on this. The customer decides who they buy from, whatever my process says. Then apply whatever the written rule is, the same way I'd apply it to anyone.

I'd make the call inside a week and phone the losing partner myself, with the reasons. If they have a real skill the deal needs, I'd try to find them a defined role. What I wouldn't do is split it down the middle to keep everyone happy. From the partner side I can tell you a fifty-fifty ruling means neither firm staffs it properly.

Afterwards I'd fix whatever in the rule allowed two valid registrations to exist.`,
      zh: `快、按事實，而且客嘅睇法最重。

先講個詞：我理解「deal registration SLA」係一個承諾嘅回覆時間，即係 partner 登記咗機會之後，喺指定日數內會收到得或者唔得。實際規則我唔知，所以呢個係我嘅理解。佢重要嘅原因，同呢單爭議點解急係同一個：一日冇人知單 deal 屬於邊個，兩間 partner 都唔會落本，而對手就會用呢幾個星期。

所以我會喺幾日內做三樣嘢。整理一條有日期嘅時間線：邊個幾時登記、各自攞得出乜證明同客做過實事，例如會議、提案或者有名有姓嘅 sponsor。登記背後乜都冇嘅，就係霸位。之後問 account seller，適合嘅話直接問客，佢哋當邊間係呢件事嘅 partner。客決定同邊個買，唔理我個流程點寫。再之後套用成文規則，對邊個都一樣咁套。

我會喺一個星期內拍板，然後親自打電話俾輸嗰間 partner 講原因。如果佢哋有單 deal 真係需要嘅技能，我會試下搵個清楚界定嘅角色俾佢哋。我唔會做嘅係為咗個個開心而對半分。由 partner 嗰邊睇，我可以話你知五五分嘅裁決代表兩間都唔會認真配人。

事後我會補返規則入面容許兩個有效登記並存嘅漏洞。`,
    },
    weak: {
      en: `I'd check the system to see who registered first, and the first registration wins because those are the rules. If the partners are still unhappy I'd escalate it to the partner operations team or my manager to make the final decision, so that it's seen as neutral. I'd try to stay out of it to preserve my relationship with both partners.`,
      why: {
        en: `A timestamp alone rewards land-grabbing, the customer is never asked, and the decision is pushed upward to avoid discomfort. "Stay out of it" is the opposite of what the role is paid for. The interviewer concludes the candidate avoids conflict and will let disputes stall deals.`,
        zh: `淨睇時間戳等於獎勵霸位；冇問過客；又為咗避開尷尬將決定推上去。「唔好捲入去」同呢個職位收人工要做嘅嘢啱啱相反。面試官會覺得呢個人怕衝突，會任由爭議拖死單 deal。`,
      },
    },
    followups: [
      { en: `The partner that registered first is your largest; the one doing the real work is small. Does that affect your ruling?`, zh: `先登記嗰間係你最大嘅 partner，真係做嘢嗰間好細。會唔會影響你嘅裁決？` },
      { en: `The losing partner's CEO threatens to take the deal to a competing cloud. How do you respond?`, zh: `輸嗰間 partner 個 CEO 威脅將單 deal 帶去對手嘅雲。你點回應？` },
      { en: `What turnaround time would you want for registration decisions, and what would it cost to deliver it?`, zh: `登記決定你想要幾快嘅回覆時間？做到嘅代價係乜？` },
    ],
  },
];

export const questions: InterviewQ[] = [...partner, ...commercial];
