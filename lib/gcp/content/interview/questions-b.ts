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
2. 每間 partner 用三樣可以查證嘅嘢評分：**capacity**（最近真係 delivery 過、人喺當地）、**access**（喺你嘅 whitespace 入面已經有嘅客同 contract）、**commitment**（有名有姓、揹住數嘅負責人，自己出錢請咗人）。
3. 分三層：少數幾間做 joint plan，中層俾一個 programme play，長尾自助。
4. 刻意留少量另類注碼（例如 AI-native boutique），唔好成個組合得返現有大行。
5. 定好幾時檢討，同埋咩證據會令 partner 升級或者降級。`,
    },
    strong: {
      en: `I'd rank them by where the next hour of my time or dollar of funding produces the most production consumption, and I'd use three tests I can check. Capacity that is real: certified people who have delivered in the last twelve months, in country, not a slide of badge counts. Access: do they already hold a relationship or a signed master agreement in the accounts I'm trying to open. And commitment: is Google Cloud a line in their P&L that somebody owns.

Having run an SI, I know the third test is the tell. A partner who has put three engineers on the bench at their own cost behaves very differently from one who says "give us funding and then we'll hire".

In practice that gives me three groups. Five to eight partners get a joint plan and a monthly meeting with their leadership. A middle group gets one clear play and the standard programmes. The tail is self-service. I'd also keep one or two bets on AI-native boutiques on purpose. The tier thresholds reported in the trade press this year favour large firms, but in data and AI a small senior team is often the one that gets a pilot into production.

Then I re-cut the list every two quarters on workloads that went live, not pipeline that was promised.`,
      zh: `我會睇下一個鐘嘅時間或者下一蚊資金，放喺邊度可以帶嚟最多 production consumption，用三個可以查證嘅測試去排。第一係真嘅 capacity：過去十二個月真係 delivery 過、人喺當地嘅認證工程師，唔係一張寫滿 badge 數目嘅 slide。第二係 access：喺我想打開嘅客入面，佢哋有冇現成關係或者已簽嘅 master agreement。第三係 commitment：Google Cloud 喺佢哋 P&L 入面係咪有一行、有人負責。

我自己做過 SI，知道第三個測試最能夠睇穿。一間自己出錢擺三個工程師喺 bench 嘅 partner，同一間話「你俾咗 funding 我哋先請人」嘅 partner，行為完全唔同。

實際上會分成三組。五至八間做 joint plan，每個月同佢哋管理層開會。中間嗰組俾一個清晰 play 加標準 programme。長尾就自助。我亦會刻意留一兩注喺 AI-native boutique。今年行業媒體報道嘅 tier 門檻對大行有利，但喺 data 同 AI，往往係細而資深嘅團隊先至將 pilot 推到 production。

之後每兩季按「真係 go-live 咗嘅 workload」重新排一次，唔係按應承咗嘅 pipeline。`,
    },
    weak: {
      en: `I would focus on our most strategic partners, the big global names, because they have the most reach and the strongest brands. I'd build win-win relationships with their leadership, align on a joint business plan and make sure we give them the support they need to grow with us. Over time the best partners will naturally rise to the top.`,
      why: {
        en: `No criteria, no trade-off and no numbers: "strategic" is asserted, not tested. It equates size with value, which is exactly the bias the question probes. The interviewer concludes the candidate would spread resources by relationship and could not defend an allocation to a VP.`,
        zh: `冇準則、冇 trade-off、冇數字：「strategic」只係講出嚟，冇驗證過。將規模等同價值，正正係呢條題目要試嘅偏見。面試官會覺得呢個人會按交情派資源，喺 VP 面前講唔出點解咁分。`,
      },
    },
    followups: [
      { en: `A Diamond-tier GSI's regional head complains that you are giving attention to a twenty-person boutique. What do you say?`, zh: `一間 Diamond 級 GSI 嘅 region 主管投訴你將注意力放喺一間得廿人嘅 boutique 度。你點答？` },
      { en: `Which single data point would make you move a partner out of your top group?`, zh: `邊一個 data 會令你將一間 partner 踢出頭嗰組？` },
      { en: `How would your criteria differ between Hong Kong and Indonesia?`, zh: `你嘅準則喺香港同印尼會有咩唔同？` },
      { en: `How do you verify "capacity" when every partner's deck says they have a hundred certified engineers?`, zh: `個個 partner 份 deck 都話有一百個認證工程師，你點查證「capacity」？` },
    ],
  },
  {
    id: 'partner-gsi-vs-boutique',
    cat: 'partner',
    q: {
      en: `GSI, regional SI or AI-native boutique: how do you decide which one to bring into a given deal?`,
      zh: `GSI、region SI 定係 AI-native boutique：一單 deal 你點決定帶邊個入場？`,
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
      zh: `1. 問單 deal 缺乜：高層 access、contract 渠道、行業流程知識、工程深度、速度，定係人手規模。
2. 將每類 partner 對應佢提供到乜、代價係乜（動員時間、價錢、中立性、關鍵人物風險）。
3. 睇客嘅限制：procurement 規則、監管、語言、現有 preferred vendor。
4. 定一個負全責嘅 prime；有講得出嘅缺口先加第二間。
5. 講明你個選擇嘅風險，同點樣及早見到。`,
    },
    strong: {
      en: `It depends on what the deal is short of, so that's the first thing I work out.

If it's short of executive access and it involves changing a business process across several countries, that's GSI territory. They hold the C-suite relationship and they can put two hundred people on a rollout. The cost is that they're multi-cloud by design, they take longer to mobilise, and a mid-sized deal may not get their best people.

If the constraint is local, meaning the regulator, the language, or an existing vendor contract, a regional SI is usually right. The public example I'd point to is BIDV in Vietnam, where Cloud Ace built the analytics platform and Google's customer story says it was delivered in seven months against a twelve-month plan.

If the constraint is "nobody here has actually put an agent into production", I want an AI-native boutique: five senior people who build and operate the thing. What they usually can't do is pass a bank's vendor onboarding alone, or scale.

So quite often the real answer is a pairing: the boutique builds the first use case under the paper of a firm that already has the contract. From running an SI, my view is that it works only when one party is clearly accountable and the margin split is agreed before the pitch, not after the win.`,
      zh: `要睇單 deal 缺乜，所以我第一步係搞清楚呢樣。

如果缺嘅係高層 access，而且要跨幾個國家改業務流程，咁就係 GSI 嘅範圍。佢哋有 C-suite 關係，亦擺得出二百人做 rollout。代價係佢哋天生 multi-cloud、動員慢，而中型 deal 未必攞到佢哋最好嘅人。

如果限制係本地因素，即係監管、語言或者現有 vendor contract，通常 region SI 先啱。我會舉嘅公開例子係越南 BIDV：Cloud Ace 起個 analytics platform，Google 嘅客戶故事話原定十二個月，七個月就 delivery。

如果限制係「呢度冇人真係將 agent 放過上 production」，我就要 AI-native boutique：五個資深嘅人，自己起、自己營運。佢哋通常做唔到嘅，係單獨通過銀行嘅 vendor onboarding，或者 scale。

所以好多時真正答案係配搭：boutique 喺一間已經有 contract 嘅公司名下做第一個 use case。以我經營 SI 嘅角度，呢種安排要行得通，就要有一方清楚負全責，而且 margin 點分要喺 pitch 之前講好，唔係贏咗先講。`,
    },
    weak: {
      en: `For large enterprise deals I would always bring a GSI because customers trust the big brands and they have the scale. Boutiques are good for smaller customers and proofs of concept. Regional SIs sit somewhere in the middle. Ultimately I'd pick whichever partner has the best relationship with us and is most motivated to win.`,
      why: {
        en: `It sorts partners by customer size, not by what the deal needs, and it chooses by the vendor's convenience ("best relationship with us"). No mention of contracts, mobilisation time, neutrality or combining partners. The interviewer hears someone who has not watched a GSI staff a mid-sized deal with a junior team.`,
        zh: `按客嘅大細分 partner，而唔係按單 deal 需要乜；又用 vendor 自己方便（「同我哋關係最好」）嚟揀。完全冇提 contract、動員時間、中立性或者組合 partner。面試官會覺得呢個人未見過 GSI 派一隊 junior 去做中型 deal。`,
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
      zh: `Partner 單位 economics，JD 直接點名。面試官要睇你識唔識計數（resale margin、services margin、utilisation），再由條數推出管理上嘅結論，而唔係當 partner 係免費 sales 渠道。`,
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

That means the number that decides whether a partner makes money is utilisation. The SPI benchmark published this year put average billable utilisation at about 66 percent for 2025, the lowest it has recorded, with average EBITDA just under 10 percent. So a typical services firm has very little room for people sitting idle. Google quotes a 2025 Canalys study of up to seven dollars of partner revenue per dollar of cloud spend. I'd treat that as a ceiling: Google commissioned it, and it covers a partner doing the full lifecycle over three years.

What it means for how I manage them: when I ask a partner for a free workshop or a pilot team, I'm asking them to spend bench. So I owe them three things: pipeline they can plan staffing against, a short path from interest to signed SOW, and a view of the follow-on work. One more detail: Google's Marketplace documentation excludes professional services from commit drawdown, so the partner's fee usually comes from a different customer budget than the cloud commit. I'd rather know that in week one than in procurement.`,
      zh: `主要靠人，唔係靠張 cloud 單。Resell 個 platform 好薄：扣咗客嘅 discount 之後通常係單位數至十零個百分點，單越大越薄。值得做係因為 partner 攞到 billing 關係。利潤喺 services，做得好嘅項目 delivery margin 通常有三成至四成半，之後仲有 managed services。

即係話，決定 partner 賺唔賺錢嘅數字係 utilisation。今年出嘅 SPI benchmark 話 2025 年平均 billable utilisation 大約 66%，係有紀錄以來最低，平均 EBITDA 唔夠 10%。所以一般 services 公司好難容得下人坐喺度冇嘢做。Google 引用過 Canalys 2025 年一份研究，話每一蚊 cloud 消費最多帶嚟七蚊 partner 收入。我會當佢係上限：份研究係 Google 委託做嘅，而且講緊做足成個 lifecycle、為期三年嘅 partner。

對管理嘅啟示：我叫 partner 免費做 workshop 或者擺隊人做 pilot，其實係叫佢燒 bench。所以我欠佢三樣嘢：可以用嚟排人手嘅 pipeline、由有興趣到簽 SOW 嘅短路徑，同埋後續工作嘅能見度。仲有一個細節：Google 嘅 Marketplace 文件講明 professional services 唔計入 commit drawdown，所以 partner 嘅收費通常嚟自客嘅另一個 budget，唔係 cloud commit。呢樣嘢我寧願第一個星期知，好過去到 procurement 先知。`,
    },
    weak: {
      en: `Partners make money by reselling Google Cloud and getting a margin on the consumption, plus they get incentives and rebates from Google. So the more the customer consumes, the more the partner earns, which means our interests are fully aligned. My job is to help them sell more cloud so that we both grow.`,
      why: {
        en: `It gets the economics backwards: resale is the thin line and services is where profit sits, so interests are not automatically aligned. Nothing on utilisation or bench. The interviewer concludes the candidate has not seen a partner P&L, which is fatal for a role defined by partner unit economics.`,
        zh: `成盤數倒轉咗：resale 係最薄嗰條線，利潤喺 services，所以雙方利益唔係自動一致。完全冇提 utilisation 或者 bench。面試官會斷定呢個人未睇過 partner 嘅 P&L，對一個以 partner 單位 economics 為核心嘅職位係致命傷。`,
      },
    },
    followups: [
      { en: `If utilisation is the key number, why would a partner ever agree to do an unfunded proof of concept?`, zh: `如果 utilisation 係關鍵數字，partner 點解仲肯做冇 funding 嘅 POC？` },
      { en: `How does the picture change for a partner that only does services and never resells?`, zh: `如果 partner 淨係做 services、完全唔 resell，成幅圖有咩唔同？` },
      { en: `You quoted a seven-to-one multiplier. Would you use that number with a partner's CFO?`, zh: `你提到七比一個 multiplier。你會唔會喺 partner 個 CFO 面前用呢個數？` },
      { en: `Where does a partner's own IP, such as a packaged agent on the Marketplace, fit in this model?`, zh: `Partner 自家 IP，例如上咗 Marketplace 嘅 agent，喺呢個 model 邊度？` },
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
      zh: `「Billable vs fixed-price outcome margins」係 JD 原文。面試官要睇你明唔明每種模式邊個揹 delivery 風險、點解 AI 會打爛按鐘收費，同埋 partner 揹多咗風險嗰陣 platform vendor 應該做乜。`,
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

AI is shifting the mix because it attacks the unit. If an agent-assisted team does the job in sixty percent of the hours, a partner billing by the hour has just cut its own revenue. Under a fixed price it keeps that gain. You can see the direction publicly: Globant reported about 20 million dollars of annual recurring revenue from subscription AI pods for 2025, and Bain has written that it expects renewal pricing to compress by more than the usual 20 to 30 percent.

From pricing fixed work as an SI, I know the engineering is rarely what hurts. It's the customer's data not being ready and nobody having agreed the baseline. [Use your own example of a fixed-price project here.] So with partners moving to fixed and outcome pricing, my job is to take platform uncertainty off the table before they sign: a scoped use case, a data-readiness check, and a clear estimate of run cost.`,
      zh: `分別在於邊個揹風險。Time and materials 係 partner 按鐘收錢、客揹超支，margin 穩定，但封頂喺收費減成本。Fixed price 就係 partner 揹超支；按行規，估得準可以多五至十五個百分點 margin，估錯就可以變負數。Outcome pricing 再行前一步：partner 按結果收錢，而個結果有部分要睇客嘅 data 同採用情況。

AI 改變個比例，係因為佢打中咗 pricing 單位。如果一隊用 agent 輔助嘅人用六成工時就做完，按鐘收費嘅 partner 即係自己削自己收入；用 fixed price 就可以留低呢個得益。公開資料都見到方向：Globant 報 2025 年 subscription 式 AI pod 有大約二千萬美元 ARR；Bain 寫過預期 renewal 價格 compression 會超過慣常嘅 20 至 30%。

我做 SI 報過 fixed price，知道真正傷人嘅好少係工程，而係客嘅 data 未 ready，同埋冇人講好 baseline。［呢度用你自己一個 fixed-price 項目嘅例子。］所以 partner 轉向 fixed 同 outcome pricing，我嘅工作係喺佢哋簽約之前攞走 platform 方面嘅不確定性：一個 scope 清楚嘅 use case、一次 data-readiness 檢查，同一個清楚嘅 run cost 估算。`,
    },
    weak: {
      en: `Billable work is lower margin because you're just selling hours, while outcome-based work is higher margin because you're selling value. With AI everyone is moving to outcome-based pricing because customers want to pay for outcomes, not effort. I'd encourage all our partners to move to outcome-based models as quickly as possible since that's where the industry is going.`,
      why: {
        en: `It treats outcome pricing as simply "higher margin" and never mentions risk, which is the whole point. "Everyone is moving" is unsupported; much established services work is still bought on time and materials. The interviewer concludes the candidate has never had to eat a fixed-price overrun.`,
        zh: `將 outcome pricing 當成純粹「margin 高啲」，完全冇提風險，而風險先係重點。「人人都轉緊」冇根據；好多成熟嘅 services 工作仲係按 time and materials 買。面試官會覺得呢個人未試過自己食 fixed-price 超支。`,
      },
    },
    followups: [
      { en: `A partner wants to price an agent deployment on outcome. The customer's data quality is unknown. How do you advise them?`, zh: `有 partner 想用 outcome 方式為一個 agent deployment pricing，但客嘅 data quality 未知。你點建議？` },
      { en: `If AI cuts delivery hours by forty percent, what happens to the base of a GSI's staffing pyramid?`, zh: `如果 AI 令 delivery 工時減四成，GSI 人手金字塔個底會點？` },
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
      zh: `Bench 係 partner 手上受過 training、隨時用得、但而家冇 bill 緊嘅人。Practice 就係圍住佢哋嘅生意：一個揹 P&L 嘅主管、定義好嘅 offering、reference。我當 bench 係存貨。假設一個六人工程師 pod，每人每月全包成本一萬美元。呢個係示意數字，但即係話未出第一張 invoice 之前每月要流走六萬。所以我叫 partner「起 bench」，其實係叫佢個 CEO 揹呢筆數。

冇人會靠熱情去做呢件事。風險睇落管得住先會做，所以我嘅工作就係令佢管得住。第一，真 pipeline：三個有名、有階段、有日期嘅機會，唔係一張 market size slide。第二，第一個項目令新團隊邊學邊至少有部分收入，pilot 同 workshop funding 就係為咗呢樣。第三，培訓同接觸到 Google 工程師，等第一次 delivery 唔好衰。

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
      zh: `Forward deployed engineer 係成交之後坐喺客度、喺 vendor platform 上面寫 production code、再將學到嘅嘢帶返俾產品團隊嘅工程師。呢個角色係 Palantir 發明嘅。佢同 customer engineer 或者 solutions architect 嘅分別係：FDE 要 ship、要負責 delivery；pre-sales 去到 technical win 就停。

Google 公開講過嘅係佢唔想變成 services 公司。今年四月佢宣布咗七億五千萬美元嘅 partner 基金，話佢嘅 FDE 已經進駐七間大型 integrator。九月 Accenture 再宣布成立一千人嘅 FDE 團隊。Google 內部點分配 FDE 我唔知，所以我講我點理解「production sprint」：一個細 pod、有時限，以我經驗通常八至十六個星期，得一個任務，就係將一個 use case 推上 production。

配合方面：FDE 係成個系統入面最稀缺嘅嘢，所以我只會用喺模式新而且可以重複嘅地方，而且同一個 pod 一定要有 partner 工程師。FDE 嘅作用係令第一個 go-live，再將方法轉移；跟住嗰十個由 partner 做同營運。張力在於 partner 可能覺得 vendor 工程師搶佢收入，所以 sprint 開始之前我會同佢講好角色同交接日期。我量度成功嘅標準係：第二個 use case，partner 冇我哋都 delivery 到。`,
    },
    weak: {
      en: `FDEs are Google's elite engineers who go on site to help customers deploy AI. At Google the FDE sprints run for six weeks and are allocated by the regional leadership to the top strategic accounts. I'd make sure my partners' biggest deals get FDE support, because having Google engineers in the room always helps close and deliver.`,
      why: {
        en: `It states internal allocation rules and sprint lengths as fact; none of that is public, and an interviewer from inside will know it is invented. It also treats FDEs as a free add-on for every big deal, missing scarcity and the conflict with partner services revenue.`,
        zh: `將內部分配規則同 sprint 長度當事實講；呢啲全部都冇公開，內部嘅面試官一聽就知係作出嚟。又當 FDE 係每單大 deal 都可以加嘅免費配件，睇唔到稀缺性，亦睇唔到同 partner services 收入嘅衝突。`,
      },
    },
    followups: [
      { en: `A partner's delivery head says your FDEs are taking billable work from his team. How do you respond?`, zh: `Partner 個 delivery 主管話你啲 FDE 搶咗佢團隊嘅 billable 工作。你點回應？` },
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
2. 問個預設點解存在：installed base、技能、誘因、客現有嘅 contract。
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

起點係事實。按 Synergy 今年第三季嘅數字，Google 佔雲基建大約 16%，AWS 26%，Microsoft 19%。GSI 嘅技能同 installed base 就係咁嘅比例。佢哋啲人好理性：推薦自己配得到人、客又已經有 contract 嘅嘢。就算同 Google 最親嘅公司，都同其他 vendor 玩同一套。Accenture 同 Google 搞 FDE 嘅同一年，亦同 Microsoft、ServiceNow 同 SAP 宣布咗 FDE 計劃。

所以我會搵 Google 可以改善佢哋盤數嘅地方，通常有三個。第一係 data 同 AI workload，個 platform 俾到佢哋一個贏另一間 integrator 嘅方法。第二係佢哋唔係 Azure 或 AWS incumbent 嘅 account，用 Google 主導嘅方案先入到去。第三係嗰個自己條數靠 Google 收入嘅 practice lead。呢個人先係我真正嘅 partner，我要令佢喺自己公司入面成功：有 pipeline 可以俾老闆睇、答覆快、funding 冇驚嚇。

之後同佢哋揀三個 account 寫 joint plan。我亦會老實講邊度唔打。一個用 Microsoft 365、簽咗 enterprise agreement 嘅 account，佢哋隊人會先推 Azure；除非有個特定 data workload 可以切出嚟，否則我會將力放喺第二度。`,
    },
    weak: {
      en: `I'd meet their global alliance lead and make the case that Google Cloud has the best AI and data platform, so they should be leading with us. I'd share our roadmap, offer more funding than AWS and Microsoft, and ask for a commitment to make Google their preferred cloud for AI. With the right executive alignment the field will follow.`,
      why: {
        en: `It tries to win at the level where the decision cannot be moved, and with product superiority and funding it cannot promise. A GSI's field follows staffing and installed base, not a global memo. The interviewer concludes the candidate has not seen how GSIs actually choose a platform on a deal.`,
        zh: `喺一個郁唔到決定嘅層面去爭，仲要靠產品優越感同一啲應承唔到嘅 funding。GSI 前線跟嘅係人手同 installed base，唔係一份全球備忘。面試官會覺得呢個人未見過 GSI 喺一單 deal 入面實際點揀 platform。`,
      },
    },
    followups: [
      { en: `The GSI's Google practice lead you invested in leaves for a competitor. What have you actually built?`, zh: `你落咗重本嗰個 GSI Google practice lead 跳咗去 competitor 度。你實際上起到乜？` },
      { en: `The same GSI is delivering an Azure migration in an account where you are pitching BigQuery. Friend or competitor?`, zh: `同一間 GSI 喺你 pitch 緊 BigQuery 嘅 account 做緊 Azure migration。係朋友定 competitor？` },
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
4. 俾啲平嘅控制：當時嘅證據、對方加簽、抽查、downstream 嘅成果 metric。
5. 盡量量度難造假嘅嘢。`,
    },
    strong: {
      en: `Sourced means the partner found the opportunity; we didn't know about it. Influenced means the opportunity already existed and the partner materially helped it close or land. I don't know Google's exact crediting rules, which aren't public, so I'll talk about the principle.

It matters because it tells me where demand is created. A partner with a lot of sourced business is opening accounts my sellers can't reach, and that deserves a different level of investment from one that's attached to deals we'd have won anyway. If I mix the two, I'll fund the wrong partners.

I know from the partner side how the gaming works. The classic move is registering late, after the vendor's seller has told you about a deal. The other is "influence" stamped on anything where the partner attended one meeting. And it runs the other way too: a seller who quietly re-labels a partner-sourced deal as his own. That one costs you more, because the partner stops bringing you deals.

The controls I'd use are simple. Evidence at the time of registration, like a dated customer meeting, before our own opportunity record exists. A confirmation from the account seller. A sample audit each quarter, say one in ten. And above all, I'd weight the scorecard towards what's hard to fake: workloads live and consumption twelve months later. Registration counts are easy to inflate. Production isn't.`,
      zh: `Sourced 即係個機會係 partner 搵返嚟，我哋本身唔知。Influenced 即係個機會已經存在，partner 實質幫手令佢成交或者落地。Google 實際點計功我唔知，冇公開，所以我講原則。

重要係因為佢話我知需求喺邊度產生。Sourced 生意多嘅 partner，開緊我啲 seller 掂唔到嘅 account，值得嘅投資水平同一間只係黐喺我哋本身都贏到嘅 deal 上面嘅 partner 唔同。兩樣撈埋，我就會 fund 錯 partner。

由 partner 嗰邊，我知啲數點玩。經典一招係遲登記：vendor 個 seller 同你講咗有單 deal，你先去 register。另一招係 partner 出席過一次會，就蓋個「influence」印。反方向都有：seller 靜靜雞將 partner-sourced 嘅 deal 改成自己嘅。呢種代價更大，因為 partner 以後唔會再帶 deal 俾你。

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
      { en: `If you had to drop one of the two metrics from your scorecard, which would it be?`, zh: `如果 scorecard 要刪走兩個 metric 其中一個，你刪邊個？` },
      { en: `Your region's partner-influenced number is ninety percent. Is that good news?`, zh: `你個區嘅 partner-influenced 數字係九成。係咪好消息？` },
    ],
  },
  {
    id: 'partner-msa-vs-skill',
    cat: 'partner',
    q: {
      en: `One partner already has a master services agreement in place with the customer. Another is clearly better skilled but has no contract. Who do you back? And what do you understand by a "confirmed MSA fast lane"?`,
      zh: `一間 partner 同客已經有 master services agreement，另一間明顯技術好啲但冇 contract。你撐邊間？同埋你點理解「confirmed MSA fast lane」？`,
    },
    assessing: {
      en: `Two things: whether you handle unfamiliar internal jargon honestly (state an interpretation, ask) instead of bluffing, and whether you weigh speed to contract against delivery risk with numbers and a structure such as prime and subcontractor.`,
      zh: `兩樣嘢：遇到唔熟嘅內部術語，你係老實處理（講出理解、再問）定係吹水；同埋你會唔會用數字同結構（例如 prime 加 subcontractor）去衡量簽約速度同 delivery 風險。`,
    },
    framework: {
      en: `1. When a term is unfamiliar, give your reading, label it as a reading, and ask [!assume].
2. Put a number on what the contract saves (weeks or months of onboarding) and on what a failed delivery costs.
3. Check the contract really covers this scope (cloud, data, AI, liability, data protection).
4. Look for the structure that gets both: prime plus specialist subcontractor; state its cost.
5. Let the deciding factor be what is critical on this deal: the date or the difficulty.`,
      zh: `1. 遇到唔熟嘅術語，講出你嘅理解、標明係理解、再問 [!assume]。
2. 用數字講份 contract 慳到乜（幾多星期或者幾多個月 onboarding），同 delivery 失敗嘅代價。
3. 查清份 contract 係咪真係包呢個範圍（cloud、data、AI、責任、資料保護）。
4. 搵兩樣都攞到嘅結構：prime 加專門 subcontractor；講明代價。
5. 由呢單 deal 嘅關鍵決定：係日期定係難度。`,
    },
    strong: {
      en: `Let me take the phrase first, because it isn't a public term and I don't want to pretend otherwise. My reading is this: where a partner already has a master agreement signed and confirmed valid with the customer, new work needs only a statement of work, so you skip legal negotiation and vendor onboarding. If you mean something different, for instance pre-agreed terms between the customer and Google, please correct me.

On the choice: at a bank in this region, getting a new vendor through procurement, security and legal typically takes three to six months in my experience. So an existing agreement is a real asset, not a convenience. But a pilot that fails on delivery costs more than three months.

So I ask what's critical on this deal. If the work is fairly standard and the customer has a budget deadline, I back the contract holder. If it's hard, say the first production agent on messy data, skill wins. In that case I'd try to get both: the contract holder primes and the specialist delivers as a named subcontractor. Anyone who has run an SI knows that structure. The price is margin stacked on margin, often ten to twenty percent, and blurred accountability, so I'd want it written down who answers to the customer.

One check before any of this: read whether the agreement actually covers cloud and AI work and its data terms. Often it was written for staff augmentation.`,
      zh: `我先講個術語，因為佢唔係公開用語，我唔想扮識。我嘅理解係：partner 同客已經有一份簽咗、確認有效嘅 master agreement，新工作只需要一份 statement of work，所以可以跳過法律談判同 vendor onboarding。如果你哋嘅意思唔同，例如係客同 Google 之間預先講好嘅條款，請糾正我。

講返點揀：喺呢個區嘅銀行，一間新 vendor 過 procurement、保安同法務，以我經驗通常要三至六個月。所以現成 contract 係真資產，唔止係方便。但 pilot delivery 失敗嘅代價大過三個月。

所以我會問呢單 deal 乜嘢最關鍵。如果工作算標準、客又有 budget 死線，我撐有 contract 嗰間。如果好難，譬如喺亂嘅 data 上面做第一個 production agent，就係技術贏。呢種情況我會試兩樣都要：有 contract 嗰間做 prime，專門嗰間以具名 subcontractor identity delivery。做過 SI 嘅人都熟呢個結構。代價係 margin 疊 margin，通常一成至兩成，同埋責任變模糊，所以我要白紙黑字寫明邊個向客負責。

做呢啲之前仲有一樣要查：睇清楚份 contract 係咪真係包 cloud 同 AI 工作，同佢嘅資料條款。好多時份 contract 當初係為 staff augmentation 而寫。`,
    },
    weak: {
      en: `The confirmed MSA fast lane is Google's process for accelerating deals where the paperwork is already done, so I would always use the partner with the MSA because speed is everything in sales. The other partner can be brought in later for a different project. Time kills deals, so I'd take the fastest route to signature.`,
      why: {
        en: `It bluffs a definition of an internal term as if it were known fact, and then applies a slogan ("time kills deals") with no weighing of delivery risk. The interviewer sees two red flags: comfort with inventing knowledge, and optimising for the signature over production.`,
        zh: `將一個內部術語嘅定義當成已知事實咁吹，之後套句口號（「time kills deals」），完全冇衡量 delivery 風險。面試官見到兩個紅旗：好自在咁作知識，同埋只求簽約唔理 production。`,
      },
    },
    followups: [
      { en: `The contract holder refuses to subcontract to the specialist. Now what?`, zh: `有 contract 嗰間拒絕判俾專門嗰間。咁點？` },
      { en: `How would you find out, across forty target accounts, which partners hold valid agreements?`, zh: `四十個目標 account，你點查出邊啲 partner 持有有效 contract？` },
      { en: `Would you ever help the better-skilled partner get its own agreement in place? At what point is that worth the months?`, zh: `你會唔會幫技術好嗰間自己簽返份 contract？幾時先值得花嗰幾個月？` },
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
2. 講明你會搵邊啲人傾、攞咩 data。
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

第一個月我會同每個市場嘅前線 seller 同佢哋經理傾，同最重要嗰十間 partner 嘅領導傾，再搵最少五個做過 pilot 嘅客，包括卡住咗嘅。同時攞晒現有 data：按 partner 分嘅 pipeline、有 funding 嘅項目，同佢哋之後點。我想答嘅問題係個 funnel 喺邊度漏：pilot 之前、pilot 同 production 之間，定係 go-live 之後 consumption 升唔上。

大約第四十五日，我會擺一頁紙喺上司面前：我認為發生緊乜、背後三個數字、我建議點做。我預咗有啲會錯，早啲寫出嚟就係為咗呢樣。

去到第九十日，我想有兩三個 joint account plan 同具名 partner 執行緊、有一個睇得見嘅成果，同埋同前線有固定節奏。睇得見嘅成果亦可以係我哋叫停咗一個 pilot。呢段時間我唔會做嘅，係重新設計 partner 分層或者 coverage 模式。

同時我會喺兩方面搏命學。一係內部流程，外面嘅人冇可能知。二係 data platform 嘅深度：我喺 AI 同應用方面強過 warehouse 內部原理。呢樣我會每個星期約 customer engineer 補。`,
    },
    weak: {
      en: `In the first thirty days I would meet all the stakeholders and build relationships. In the next thirty I would develop a comprehensive regional partner strategy, and in the final thirty I'd start executing it and driving results. I'm a fast learner and I'd bring my CEO experience to quickly make an impact and transform how the team works with partners.`,
      why: {
        en: `A template with no content: no named people, no data, no question being answered, no output. "Transform how the team works" before knowing how it works is the month-one arrogance interviewers screen for. No acknowledgement of anything to learn.`,
        zh: `得個範本冇內容：冇講搵邊個、冇 data、冇要答嘅問題、冇產出。未知團隊點運作就話要「transform」，正係面試官要篩走嘅第一個月自大。亦冇承認自己有嘢要學。`,
      },
    },
    followups: [
      { en: `What would you want from me, as your manager, in the first two weeks?`, zh: `頭兩個星期，你想我呢個上司俾你乜？` },
      { en: `On day forty-five your diagnosis contradicts the regional sales leader's view. How do you handle it?`, zh: `第四十五日你個診斷同 region sales 主管嘅睇法相反。你點處理？` },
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
2. 要可以預測 conversion 嘅證據：有業務負責人同 metric、有 budget 同日期嘅 production 路徑、ready 嘅 data。
3. 睇其他人有冇落注（客同 partner）。
4. 套一個回報測試，講明係你自己嘅經驗法則 [!illus]。
5. 開始之前定好退場：乜嘢結果會停止使錢。`,
    },
    strong: {
      en: `Five things, on one page. I'd expect a good partner to bring most of them without being asked.

One, a named business owner at the customer, not only IT, with a metric and today's baseline. Two, the production path: if the pilot works, who signs, from which budget, by what date. If nobody can answer that, it's a demo and not a pilot. Three, data readiness: is the data accessible and has security approved its use. In my experience that's what makes pilots late. Four, what the others are putting in: the partner's named team, and ideally some payment or dedicated people from the customer. Five, the expected production consumption and when it starts.

Then a rough return test. My personal rule of thumb, and it isn't any vendor's policy, is that expected first-year production consumption should be something like five to ten times the funding. Below that I'd ask why we're doing it.

I'd also agree the stop conditions upfront. The evidence on pilots is contested but it points one way. The MIT study from August 2025 that everyone quotes claimed about 95 percent of generative AI pilots show no measurable P&L impact. The method has been criticised, but Gartner and McKinsey point in the same direction. So I assume most requests shouldn't be funded as submitted. When I say no, I say what's missing, because usually it's fixable, and usually it's the business owner.`,
      zh: `五樣嘢，一頁紙。好嘅 partner 唔使我問都會帶齊大部分。

第一，客嗰邊有名有姓嘅業務負責人，唔可以淨係 IT，仲要有 metric 同今日嘅 baseline。第二，production 路徑：pilot 成功嘅話邊個簽、用邊個 budget、幾時。答唔到嘅話，嗰個係 demo，唔係 pilot。第三，data readiness：data 攞唔攞到、保安批咗未。以我經驗，pilot 遲就係遲喺呢度。第四，其他人落咗乜：partner 具名嘅團隊，最好客都有俾錢或者派專人。第五，預期 production consumption 幾多、幾時開始。

之後做個粗略回報測試。我自己嘅經驗法則，唔係任何 vendor 嘅 policy，係預期第一年 production consumption 應該有 funding 嘅五至十倍左右。低過呢個數我會問點解要做。

停止條件我亦會事先講好。關於 pilot 嘅證據有爭議，但方向一致。人人引用嗰份 2025 年八月嘅 MIT 研究聲稱大約 95% 嘅 generative AI pilot 冇可量度嘅 P&L 影響。方法受過批評，但 Gartner 同 McKinsey 都指向同一方向。所以我假設大部分申請照原樣都唔應該批。我講「唔得」嗰陣會講明缺乜，因為通常補得返，而通常缺嘅係業務負責人。`,
    },
    weak: {
      en: `I'd look at how strategic the account is and how strong our relationship with the partner is. If it's a key logo and a trusted partner, I would approve it, because pilots are how we get our foot in the door. Google has DAF and PSF funds for exactly this, which cover fifty percent of the pilot, so the risk to us is limited.`,
      why: {
        en: `It funds on logo and friendship, which is how budgets get spent on pilots that never convert. It also quotes a funding percentage as fact; the fund names are public but the rates are not. The interviewer concludes: no criteria, no exit, and willing to invent internal detail.`,
        zh: `靠 logo 同交情批錢，預算就係咁樣花喺永遠唔會 conversion 嘅 pilot 上面。仲將一個 funding 百分比當事實講；基金名係公開嘅，但比率冇公開。面試官嘅結論：冇準則、冇退場，仲肯作內部細節。`,
      },
    },
    followups: [
      { en: `The customer will not put in any money of its own. Do you still fund it?`, zh: `客自己一蚊都唔肯出。你仲 fund 唔 fund？` },
      { en: `Your seller says the pilot is needed to keep a competitor out, even though there is no business owner. What do you do?`, zh: `你個 seller 話做 pilot 係為咗擋住 competitor，雖然冇業務負責人。你點做？` },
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
3. 重新測試原先嘅條件：sponsor、data、production 路徑。
4. 喺「短期、有關卡、有合格標準嘅延期」同「乾淨叫停」之間揀。
5. 無論揀邊樣，都要親自溝通，同記低學到乜。`,
    },
    strong: {
      en: `Neither yet. First I need to know why it's late, because the four usual causes lead to different answers.

If it's late because the customer couldn't provide data access or environments, that's fixable and it isn't really the partner's fault. If the scope grew, the pilot has turned into a project and needs to be re-cut. If the partner's team isn't good enough, more money buys more of the same. And if the business sponsor has gone quiet, it's already dead and nobody has said so.

So I'd make two calls, one to the partner's delivery lead and one to the customer's business owner. The test is simple. Is the owner still asking for it, and is there still a production decision with a date and a budget behind it?

If yes, I'd extend, but as a gate and not an open cheque. Four weeks, a narrower scope, one pass-or-fail criterion written down, and I'd ask the partner to carry part of the extra cost. On a fixed price they're already losing money every week, so they want it finished as much as I do.

If no, I'd stop it, and I'd tell the partner and the customer myself. Seen from the partner's side of that conversation, the worst version is a pilot nobody cancels and everybody stops attending. A clean stop with reasons keeps the relationship and frees their engineers for work that pays.`,
      zh: `暫時兩樣都唔係。我要先知點解遲，因為四個常見原因會帶去唔同答案。

如果係客俾唔到 data access 或者環境，咁補得返，亦唔算 partner 錯。如果 scope 大咗，個 pilot 已經變成項目，要重新切。如果 partner 隊人唔夠好，加錢只會買到更多同樣嘅嘢。如果業務 sponsor 冇晒聲氣，咁其實已經死咗，只係冇人講。

所以我會打兩個電話，一個俾 partner 嘅 delivery 主管，一個俾客嘅業務負責人。測試好簡單：負責人仲有冇追住要？背後仲有冇一個有日期、有 budget 嘅 production 決定？

有嘅話我會延，但係一道關卡，唔係空白支票。四個星期、收窄 scope、寫低一條合格或者唔合格嘅標準，同埋我會要求 partner 分擔部分額外成本。做 fixed price 嘅話佢哋每個星期都蝕緊，想做完嘅心同我一樣。

冇嘅話我會叫停，而且我親自同 partner 同客講。由 partner 嗰邊睇嗰場對話，最差嘅版本係一個冇人取消、但人人都唔再出席嘅 pilot。講明原因、乾淨叫停，先保得住關係，亦放返佢哋啲工程師去做有錢收嘅工作。`,
    },
    weak: {
      en: `We've already invested a lot in this pilot and the account is strategic, so I would give the partner a little more time. Stopping now would waste everything we've put in and would damage the relationship with both the customer and the partner. I'd ask the partner to add more resources and report weekly until it's back on track.`,
      why: {
        en: `Textbook sunk-cost reasoning: the decision is justified by what was spent, not by what the next dollar buys. No diagnosis of why it is late, no test, no end date. The interviewer concludes this person will carry zombie pilots on the books indefinitely.`,
        zh: `教科書式 sunk cost 思維：用已經使咗嘅錢去支持決定，而唔係下一蚊買到乜。冇診斷點解遲、冇測試、冇完結日期。面試官會斷定呢個人會無限期養住一堆喪屍 pilot。`,
      },
    },
    followups: [
      { en: `The account seller wants it kept alive because the renewal is next quarter. Does that change your decision?`, zh: `Account seller 想保住佢，因為下季要 renewal。會唔會改變你嘅決定？` },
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
      zh: `Delivery 紀律同落手做 AI 嘅可信度。面試官要睇你啲準則係咪可量度、開始前已經同揸 budget 嗰個人講好、同一個決定掛鈎。AI 工作仲會聽你有冇講 evaluation set 同 run cost，呢位候選人嘅 builder 背景應該喺呢度顯出嚟。`,
    },
    framework: {
      en: `1. Start from the decision: what will the customer do if it passes, and who decides.
2. Write three kinds of criteria: business (metric versus baseline), technical (quality on a held-out test set, latency, cost per unit), readiness (security, integration, ownership).
3. Fix thresholds and the test data before building.
4. Time-box it and keep the scope to one workflow.
5. Check the criteria are neither trivially easy nor impossible.`,
      zh: `1. 由決定開始：過咗關客會做乜，邊個話事。
2. 寫三類準則：業務（metric 對 baseline）、技術（喺留起嘅測試集上面嘅 quality、latency、每單位成本）、就緒程度（保安、整合、歸屬）。
3. 起嘢之前定好門檻同測試 data。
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

我用一個虛構例子講具體啲：貿易融資嘅文件處理。業務：每宗個案處理時間由兩日減到四個鐘。技術：喺五百份團隊未見過、開始之前已經留起嘅文件上面，column 層面準確度最少 95%，同埋每份文件嘅 run cost 低過講好嘅數。就緒：過咗保安審查，同埋有一個接入真正流程系統嘅整合，唔係一個獨立畫面。

留起測試集呢步最多人跳過。我自己有做 AI 產品，冇一個固定嘅 evaluation set，人人都係憑感覺判斷個 demo，而感覺會跟住房入面有邊個而變。Run cost 我都會加，原因一樣：pilot 行得通，但每宗 deal 成本業務接受唔到，就唔算過關。

時限我會定六至八個星期，只做一個流程。trade-off 在於校準。準則太易，喺 CFO 面前證明唔到乜；要求完美，又會殺死一啲九成準確加人手覆核已經值得 deployment 嘅嘢。`,
    },
    weak: {
      en: `The success criteria should be agreed with the customer at the kickoff. Typically we would show that the solution works technically, that the users like it, and that it demonstrates clear business value. After the POC we'd present the results to the stakeholders and discuss next steps towards a production rollout.`,
      why: {
        en: `"Works", "users like it" and "clear value" cannot be failed, so they cannot be passed either. Nothing ties the result to a decision, and "discuss next steps" is where pilots go to die. The interviewer concludes the candidate has run demos, not gated pilots.`,
        zh: `「行得通」、「user 鍾意」、「有清晰價值」呢啲準則冇可能唔合格，所以亦冇可能算合格。結果同任何決定都冇掛鈎，而「傾下一步」正係 pilot 死嘅地方。面試官會覺得呢個人做過 demo，冇做過有關卡嘅 pilot。`,
      },
    },
    followups: [
      { en: `The pilot hits 91 percent against a 95 percent threshold. The sponsor still wants to go ahead. What do you advise?`, zh: `Pilot 做到 91%，門檻係 95%，但 sponsor 仍然想做。你點建議？` },
      { en: `Who should own the evaluation set: the customer, the partner or Google?`, zh: `Evaluation set 應該由邊個擁有：客、partner 定 Google？` },
      { en: `How do you set criteria for an agent whose output is a judgement, not a field you can mark right or wrong?`, zh: `如果 agent 嘅輸出係判斷，唔係可以打剔打交嘅 column，你點定準則？` },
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
      zh: `「SOW pricing」喺 JD 入面。面試官要睇你識唔識批判咁讀一份 services 報價（工作量、rate、假設、acceptance、change control），同埋你知唔知自己 identity 嘅界線：嗰份係 partner 同客之間嘅 contract。`,
    },
    framework: {
      en: `1. Be clear about your standing: you review because your money is in it, not because you set the partner's price.
2. Rebuild the price: roles, days, rates. Compare with market ranges [!conv].
3. Read the assumptions and dependencies; that is where overruns hide.
4. Check acceptance criteria and change control exist and are objective.
5. Sanity-check services against the consumption it should produce, and look for both failure modes: padded and under-priced.`,
      zh: `1. 搞清楚自己 identity：你審係因為你有錢喺入面，唔係因為你幫 partner pricing。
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

Last, a ratio check. If the services cost four hundred thousand and the workload will consume fifty thousand a year, I want to understand why Google is co-funding it at all. If something looks off, I ask the partner to walk me through it.`,
      zh: `我會用以前自己寫 SOW 嘅方法去讀。先講一樣：呢份係 partner 嘅 contract，價錢由佢哋定。我審係因為 Google 有錢喺單 deal 入面，所以我問嘅係呢份 SOW 交唔交到一個 production workload，唔係我自己會唔會收同一個價。

我第一步係重組個數：邊啲角色、幾多日、咩 rate。粗略嘅市場參考係：香港或新加坡 onshore integrator consultant 通常每日八百至千八美元，offshore 就幾百。呢啲係行規，但好快話到我知個價係塞咗資深人日，定係平得可疑。

平我反而更擔心。Fixed-price SOW 報得太低，通常代表 partner 打算靠 change request 賺返啲 margin，或者未明啲 data 工作。所以第二樣我讀假設嗰頁：邊個提供 data access、幾時、咩 quality、俾唔到又點。

第三係 acceptance criteria：客唔客觀、有冇 change control 條款。第四係睇缺咗乜：有冇包營運同交接，定係去到 go-live 就完。

最後做個比例檢查。如果 services 收四十萬，而個 workload 一年只 consume 五萬，我要明白 Google 點解要出資。如果有嘢唔對路，我會叫 partner 親自解釋一次。`,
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
      zh: `一個健康嘅 partner funnel 係點？你點診斷佢卡喺邊度？`,
    },
    assessing: {
      en: `Analytical method. The interviewer wants a staged funnel that runs past the signature into production and consumption, the two measures per stage (conversion and time), and a diagnostic habit of segmenting and then reading real deals. Invented benchmark percentages presented as fact count against you.`,
      zh: `分析方法。面試官想聽一個有階段、一路行過簽約去到 production 同 consumption 嘅 funnel，每個階段兩個量度（conversion rate 同時間），同埋先分組、再睇真實 deal 嘅診斷習慣。將自己作嘅 benchmark 百分比當事實講會扣分。`,
    },
    framework: {
      en: `1. Draw the stages end to end, past closed-won to production and consumption ramp.
2. For each stage measure two things: conversion rate and time in stage.
3. Compare against your own history or the best segment, not an invented benchmark.
4. Segment the weak stage (partner, country, industry, deal size) to see whether the problem is general or local.
5. Read five real deals at that stage to find the cause before prescribing a fix.`,
      zh: `1. 由頭到尾畫出各階段，行過 closed-won 去到 production 同 consumption 爬升。
2. 每個階段量兩樣：conversion rate 同停留時間。
3. 同自己嘅歷史或者最好嗰組比，唔係同一個作出嚟嘅 benchmark 比。
4. 將弱嗰個階段分組（partner、國家、行業、deal 大細），睇問題係普遍定局部。
5. 讀嗰個階段五單真 deal 搵原因，先好開藥。`,
    },
    strong: {
      en: `Healthy means the funnel keeps its shape all the way to consumption, not just to signature. I'd lay it out as: qualified opportunity, workshop or assessment, pilot, production decision, go-live, and consumption against plan at six and twelve months. At each step I look at two numbers, the conversion rate and how long deals sit there.

Diagnosis is finding the step where one of those two breaks. Let me use made-up numbers. A hundred workshops, thirty pilots, six in production. The team's instinct will be to run more workshops. The numbers say the opposite: the top is fine and four out of five pilots die.

Then I segment that step. Is it every partner or two of them? One country? One type of use case? And then I read five actual stalled deals, because the cause is never in the dashboard. In my experience there's a short list of patterns. Lots of workshops and few pilots means weak qualification. Pilots that don't convert usually have no business owner or the data isn't ready. Signed but slow to go live points to partner delivery capacity or the customer's procurement. Live but flat consumption is an adoption problem.

Each of those has a different fix and a different owner, which is why I'd resist a general "improve the funnel" initiative. I'd also be careful with benchmarks. I'd compare each segment with our own best segment, because I don't have a reliable external number for what conversion "should" be.`,
      zh: `健康嘅意思係個 funnel 一路去到 consumption 都保持到形狀，唔止去到簽約。我會咁排：qualified opportunity、workshop 或 assessment、pilot、production 決定、go-live，同六個月同十二個月嘅 consumption 對計劃。每一步我睇兩個數：conversion rate，同 deal 喺嗰度停幾耐。

診斷就係搵出邊一步其中一個數斷咗。我用虛構數字講：一百個 workshop、三十個 pilot、六個上 production。團隊嘅本能係做多啲 workshop。但數字講相反：頂部冇問題，五個 pilot 死四個。

之後我將嗰一步分組。係個個 partner 都係，定係其中兩間？一個國家？一類 use case？然後我會讀五單真係卡住嘅 deal，因為原因永遠唔喺 dashboard 入面。以我經驗，模式得幾種。Workshop 多、pilot 少，即係 qualification 弱。Pilot conversion 唔到，通常係冇業務負責人或者 data 未 ready。簽咗但遲遲未 go-live，指向 partner delivery capacity 或者客嘅 procurement。Live 咗但 consumption 平，係採用問題。

每一種嘅解法同負責人都唔同，所以我會抗拒一個籠統嘅「改善 funnel」計劃。Benchmark 我亦會小心用。我會將每一組同我哋自己最好嗰組比，因為我冇一個可靠嘅外部數字話 conversion rate「應該」係幾多。`,
    },
    weak: {
      en: `A healthy funnel has three times pipeline coverage and a steady flow of deal registrations from partners. Industry best practice is a thirty percent conversion from pilot to production. If the funnel is stuck I'd work with the partners to generate more pipeline through joint marketing events and enablement, because more at the top always means more at the bottom.`,
      why: {
        en: `It stops at signature, quotes a "best practice" percentage with no source, and prescribes more top-of-funnel activity without finding where the loss is. The interviewer concludes the candidate manages activity, not conversion, and is comfortable asserting numbers he cannot support.`,
        zh: `去到簽約就停、引用一個冇出處嘅「best practice」百分比、未搵到邊度漏就開藥叫做多啲 funnel 頂部活動。面試官會覺得呢個人管理嘅係活動量唔係 conversion，仲好自在咁講一啲撐唔住嘅數字。`,
      },
    },
    followups: [
      { en: `Your data shows pilots convert at twice the rate with one partner than with the rest. What do you do with that?`, zh: `Data 顯示其中一間 partner 嘅 pilot conversion rate 係其他嘅兩倍。你會點用呢個發現？` },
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
2. 將付款沿住條路分期（開始、go-live、之後某日嘅使 usage）。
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

有兩個 trade-off 要緊。第一係現金。如果我將七成推到最後，一間廿人嘅 boutique 根本玩唔起，我就淨返大 partner。所以比例應該按 partner 規模而唔同。第二係控制權。Consumption 取決於客嘅採用，partner 影響到但話唔到事。所以我會將金額 milestone 同啲貼近 partner 工作嘅 milestone 撈埋，例如載入咗幾多 data、活躍 user、第二個 use case go-live。如果客凍結成個計劃點算，我亦會事先講好。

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
      { en: `What milestone would you use for an agent deployment where usage is priced per seat, not per query?`, zh: `如果 agent deployment 係按 seat 而唔係按 query 收費，你會用咩 milestone？` },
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

點解仍然係好事。客為浪費俾錢，遲早會發現，通常係 competitor 或者自己財務部話佢知，到時傾嘅就係信任問題。見過單位成本跌嘅 CFO，先會批下一個 workload。喺 data platform，慳到嘅錢大部分只係基本衛生，例如將 table 做 partition 令 query 掃少啲，或者將穩定嘅 workload 由 on-demand 轉去 committed capacity。呢啲本來就係合格 partner 應該做嘅。

所以我嘅工作係將慳到嘅錢變成下一場對話嘅開頭。嗰三十萬變成第二個 use case 嘅 budget，我會要 partner 喺交節省報告嘅同一個會議就帶埋呢份提案嚟。對 partner 嚟講，優化亦係有錢收、可以重複做嘅工作。

我會查一樣嘢：嗰次係邊一種「優化」。除走浪費係健康。如果賬單跌係因為 workload 搬咗去第二個 platform，就係另一場對話。`,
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
4. 一致咁套用成文規則，快啲決定，因為拖延只會幫 competitor。
5. 親自將決定連原因話俾輸嗰方知，再補返造成爭議嘅含糊位。`,
    },
    strong: {
      en: `Quickly, on facts, and with the customer's view counting most.

On the phrase: I read "deal registration SLA" as a committed turnaround time, meaning a partner who registers an opportunity gets a yes or no within a set number of days. I don't know the actual rule, so that's my interpretation. The reason it matters is the same reason this dispute is urgent. While nobody knows who owns the deal, neither partner invests in it, and a competitor uses those weeks.

So within a few days I'd do three things. Build a dated timeline: who registered when, and what each can show about real work with the customer, such as meetings, a proposal, or a named sponsor. A registration with nothing behind it is a land grab. Then ask the account seller, and if appropriate the customer directly, who they see as their partner on this. The customer decides who they buy from, whatever my process says. Then apply whatever the written rule is, the same way I'd apply it to anyone.

I'd make the call inside a week and phone the losing partner myself, with the reasons. If they have a real skill the deal needs, I'd try to find them a defined role. What I wouldn't do is split it down the middle to keep everyone happy. From the partner side I can tell you a fifty-fifty ruling means neither firm staffs it properly.

Afterwards I'd fix whatever in the rule allowed two valid registrations to exist.`,
      zh: `快、按事實，而且客嘅睇法最重。

先講個詞：我理解「deal registration SLA」係一個承諾嘅回覆時間，即係 partner 登記咗機會之後，喺指定日數內會收到得或者唔得。實際規則我唔知，所以呢個係我嘅理解。佢重要嘅原因，同呢單爭議點解急係同一個：一日冇人知單 deal 屬於邊個，兩間 partner 都唔會落本，而 competitor 就會用呢幾個星期。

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
      { en: `The losing partner's CEO threatens to take the deal to a competing cloud. How do you respond?`, zh: `輸嗰間 partner 個 CEO 威脅將單 deal 帶去 competitor 嘅雲。你點回應？` },
      { en: `What turnaround time would you want for registration decisions, and what would it cost to deliver it?`, zh: `登記決定你想要幾快嘅回覆時間？做到嘅代價係乜？` },
    ],
  },
];

const leadership: InterviewQ[] = [
  {
    id: 'lead-seller-wants-direct',
    cat: 'leadership',
    q: {
      en: `A quota-carrying field seller wants to take a deal direct. The partner's executive believes it is their account. How do you align them?`,
      zh: `一個揹 quota 嘅前線 seller 想直接做單 deal，但 partner 個高層認為嗰個係佢哋嘅 account。你點令兩邊同一陣線？`,
    },
    assessing: {
      en: `The job description's hardest people problem: aligning partner executives with quota-carrying sellers. The interviewer checks that you start from each side's incentive, can make the partner's value concrete in the seller's own terms, and are willing to conclude that the seller is right.`,
      zh: `JD 入面最難嘅人事題：令 partner 高層同揹 quota 嘅 seller 同一陣線。面試官要睇你係咪由雙方誘因出發、用 seller 自己嘅語言講到 partner 嘅價值，同埋肯唔肯得出「seller 啱」嘅結論。`,
    },
    framework: {
      en: `1. Find out why each side wants what it wants; assume both are rational.
2. Ask what the customer needs to get to production, since that is the neutral test.
3. Express the partner's contribution in the seller's currency (speed to close, size, certainty of consumption).
4. Agree roles in writing: who leads which conversation, what each commits to.
5. Accept either outcome, and tell the losing side yourself.`,
      zh: `1. 搞清楚雙方點解要咁；假設兩邊都係理性。
2. 問客要乜先上到 production，呢個先係中立測試。
3. 用 seller 嘅貨幣去表達 partner 嘅貢獻（成交速度、規模、consumption 嘅確定性）。
4. 白紙黑字講好角色：邊個帶邊場對話、各自承諾乜。
5. 兩種結果都接受，親自通知輸嗰方。`,
    },
    strong: {
      en: `I'd begin with the seller, alone, and ask one question: what happened last time you worked with a partner? There's usually a specific story behind "I'll go direct": a partner that slowed a deal, brought a competitor's product, or discounted the services and blamed the platform. I can't comment on how the seller is paid because I don't know Google's plan. But any seller on a number wants speed and control, and that's reasonable.

Then I'd make the partner's value concrete in the seller's terms, or admit there isn't any. Three things are worth something to a seller. A contract already in place that saves months of procurement. Delivery people who will turn a signed commitment into actual usage. And industry knowledge that wins the business sponsor. If the partner brings one of those on this deal, I show the seller the arithmetic on his own forecast.

If it brings none, the seller is right, and I'd tell the partner's executive that myself and bring them a different opportunity where they do fit. I've sat in that executive's chair. What a partner resents is rarely the "no". It's finding out from the customer. [Use your own example if you have one.]

If they do work together, I'd get thirty minutes with both and leave with a single page: who owns which relationship, who presents what, and a weekly fifteen-minute call until close. Most of this conflict comes from ambiguity. Very little of it comes from bad intent.`,
      zh: `我會先單獨搵 seller，問一條問題：你上次同 partner 合作發生咗乜事？「我直接做」背後通常有個具體故事：有 partner 拖慢單 deal、帶咗 competitor 嘅產品入嚟，或者將 services 減價再賴個 platform。Seller 點出糧我評論唔到，因為我唔知 Google 嘅計劃。但任何揹數嘅 seller 都想要速度同控制權，好合理。

之後我會用 seller 嘅語言講清楚 partner 嘅價值，或者承認冇。對 seller 有價值嘅嘢有三樣：一份現成 contract，慳返幾個月 procurement；delivery 人手，將簽咗嘅 commitment 變成實際使 usage；行業知識，贏到業務 sponsor。如果 partner 喺呢單 deal 帶到其中一樣，我會用 seller 自己個 forecast 計條數俾佢睇。

如果一樣都帶唔到，咁 seller 啱，我會親自同 partner 個高層講，再帶另一個啱佢哋嘅機會俾佢哋。嗰位高層個位我坐過。Partner 唔忿嘅好少係個「唔得」，而係要由客口中先知道。［有嘅話用你自己嘅例子。］

如果真係合作，我會約兩邊傾三十分鐘，走嗰陣要有一頁紙：邊個負責邊段關係、邊個 present 乜，同埋成交之前每星期一個十五分鐘嘅電話。呢類衝突大部分嚟自含糊，好少係因為有人存心不良。`,
    },
    weak: {
      en: `I'd remind the seller that Google is a partner-first company and that working with partners is the expected way of doing business here. Then I'd set up a meeting between the seller and the partner executive to build the relationship and find a win-win. If the seller still refuses, I'd escalate to the sales manager to make sure the partner is included.`,
      why: {
        en: `It answers with policy and escalation instead of the seller's incentive, and never considers that the partner may add nothing on this deal. Forcing a partner onto a seller creates a silent enemy in the field. The interviewer concludes the candidate would lose the sellers' trust within a quarter.`,
        zh: `用 policy 同 escalation 去答，冇理 seller 嘅誘因，亦冇諗過 partner 喺呢單 deal 可能真係冇貢獻。夾硬塞個 partner 俾 seller，只會喺前線多個唔出聲嘅敵人。面試官會覺得呢個人一季之內就失去 seller 嘅信任。`,
      },
    },
    followups: [
      { en: `The seller agrees in the room and then cuts the partner out of the next customer meeting. What now?`, zh: `Seller 喺房入面應承咗，之後下一次見客就飛起 partner。咁點？` },
      { en: `How would you get sellers to bring partners in at stage zero or one instead of at the end?`, zh: `你點令 seller 喺 Stage 0 或 1 就帶 partner 入場，而唔係去到尾先帶？` },
      { en: `The partner's executive goes over your head to your VP. How do you handle it?`, zh: `Partner 個高層越過你直接搵你個 VP。你點處理？` },
    ],
  },
  {
    id: 'lead-influence-without-authority',
    cat: 'leadership',
    q: {
      en: `This role has no direct authority over Sales, Product or the country teams. How do you get things done?`,
      zh: `呢個職位對 Sales、Product 同各國團隊都冇直接權力。你點樣做到嘢？`,
    },
    assessing: {
      en: `Whether you have a working method for a matrix, not just the phrase "build relationships". The interviewer listens for understanding each function's own measure, making the ask small and specific, and a mature view of escalation.`,
      zh: `睇你喺 matrix 入面有冇一套行得通嘅方法，唔係得句「建立關係」。面試官會聽你明唔明每個部門自己嘅量度標準、識唔識將要求縮細同具體化，同埋對 escalation 嘅成熟睇法。`,
    },
    framework: {
      en: `1. Learn what each function is measured on; that is the only reason they will help.
2. Frame your ask as progress on their measure, with evidence.
3. Make the first ask small, specific and time-bound.
4. Deliver something for them before you need something from them; credit them in public.
5. When you disagree, escalate together and openly, with both positions written down.`,
      zh: `1. 搞清楚每個部門按乜嘢計數；呢個係佢哋肯幫你嘅唯一原因。
2. 將你嘅要求包裝成佢哋 metric 上嘅進展，連證據。
3. 第一個要求要細、具體、有期限。
4. 未要人幫之前先幫人做啲嘢；公開歸功於佢哋。
5. 意見不合就一齊、公開咁 escalate，兩邊立場都寫低。`,
    },
    strong: {
      en: `By working out what each group is measured on and putting my request in those terms. A sales leader cares about this quarter's number. A product manager cares about adoption and getting clean feedback from real deployments. A country lead cares about the local number and not being surprised. None of them is measured on my partner plan, so if I arrive with "please support the partner strategy" I get polite agreement and nothing else.

The mechanics I use are fairly plain. A specific, small first ask: "can your team bring this partner into these two accounts this month". Not a programme. Evidence instead of opinion: when I can show that deals with a prepared partner close faster in their own patch, I don't need authority. Something given first: a partner's field feedback is valuable to a product team, and bringing it in a usable form earns the next conversation. And credit, in writing, to the people who helped.

I'd add that I've done this from a weaker position than the one you're describing. Running an SI, I had no authority over any vendor's sellers, and the business depended on them choosing to bring us in. [Use your own example: a time you got a vendor team to back your firm on a deal, and what you offered them.]

When there's a real disagreement, I escalate with the other person and not around them: one page, both views, a decision requested. I'd do that rarely, because each escalation spends trust.`,
      zh: `靠搞清楚每個組按乜嘢計數，再用嗰套語言提出要求。sales 主管關心今季條數。Product manager 關心 adoption，同由真實 deployment 攞到乾淨嘅 feedback。國家主管關心本地條數同唔好有驚嚇。冇一個係按我個 partner 計劃計數，所以如果我走去話「請支持 partner 策略」，只會得到禮貌嘅同意，然後乜都冇。

我用嘅做法好平實。第一個要求要具體同細：「你隊人今個月可唔可以帶呢間 partner 入呢兩個 account」，唔係一個 programme。用證據唔用意見：當我攞得出 data，顯示喺佢哋自己地盤，有準備嘅 partner 參與嘅 deal 成交快啲，我就唔需要權力。先俾後攞：partner 嘅前線 feedback 對 product 團隊好有價值，整理成用得嘅形式帶俾佢哋，就賺到下一次對話。仲有白紙黑字歸功於幫過手嘅人。

我想補充，我試過喺一個比你描述更弱嘅位置做呢件事。做 SI 嗰陣，我對任何 vendor 嘅 seller 都冇權力，但盤生意就係靠佢哋自願帶我哋入場。［用你自己嘅例子：有一次你令 vendor 團隊喺一單 deal 撐你間公司，你俾咗佢哋乜。］

真係有分歧嗰陣，我會同對方一齊 escalate，唔會繞過佢：一頁紙、兩邊觀點、要求一個決定。呢招我會少用，因為每次 escalate 都係使緊信任。`,
    },
    weak: {
      en: `I'm a strong relationship builder and I've always been able to get people on board with my vision. I would invest time in building trust with all the key stakeholders, communicate the strategy clearly and make sure everyone understands the importance of the partner ecosystem. If someone isn't cooperating, I would escalate to leadership to get alignment.`,
      why: {
        en: `Self-description in place of method. "My vision" and "the importance of partners" are about the candidate's agenda, not the other functions' measures, and escalation appears as the first tool for non-cooperation. The interviewer hears a CEO used to being obeyed.`,
        zh: `用自我形容代替方法。「我嘅 vision」同「partner 嘅重要性」講嘅係候選人自己嘅議程，唔係其他部門嘅 metric；人哋唔合作，第一招就係 escalate。面試官聽到嘅係一個慣咗人哋聽佢話嘅 CEO。`,
      },
    },
    followups: [
      { en: `A country lead simply ignores your requests. He is hitting his number. What do you do?`, zh: `有個國家主管直頭唔理你嘅要求，而佢條數達標。你點做？` },
      { en: `Tell me about a time you failed to influence someone. What did you misread?`, zh: `講一次你影響唔到人嘅經歷。你睇錯咗乜？` },
      { en: `What is the one thing Product would want from you, and how would you supply it?`, zh: `Product 最想由你度攞到乜？你點供應？` },
    ],
  },
  {
    id: 'lead-no-to-partner-csuite',
    cat: 'leadership',
    q: {
      en: `You have to tell the CEO of a strategic partner that the answer to something they badly want is no. How do you do it?`,
      zh: `你要同一間策略 partner 嘅 CEO 講，佢好想要嘅嘢答案係「唔得」。你點講？`,
    },
    assessing: {
      en: `Executive presence under discomfort. The interviewer wants to hear that you deliver bad news early, in person, with the reason and without hiding behind the organisation, and that you leave the partner with something real to act on.`,
      zh: `喺唔舒服嘅場面入面嘅高層氣場。面試官想聽到你會及早、親身講壞消息，講原因，唔匿喺公司後面，同埋留低啲 partner 可以真係跟進嘅嘢。`,
    },
    framework: {
      en: `1. Decide early and deliver it yourself, by voice, before they hear it elsewhere.
2. Lead with the answer; do not make them wait through context.
3. Give the real reason and the criteria used; own the decision as yours.
4. Say what would change the answer, if anything.
5. Offer what you can do, and follow up in writing so nothing is reinterpreted later.`,
      zh: `1. 及早決定，親自用口講，趕喺佢由第二度聽到之前。
2. 先講答案；唔好要人聽完成段背景先知。
3. 講真正原因同用過嘅準則；當個決定係自己嘅去承擔。
4. 講有冇嘢可以改變答案。
5. 講你做得到乜，之後書面跟進，免得日後俾人重新詮釋。`,
    },
    strong: {
      en: `Early, by phone or in person, and with the answer in the first sentence.

Take a realistic case. The partner's CEO wants exclusivity on a set of accounts, or wants funding for a practice before there's any pipeline behind it. I'd call within a day or two of knowing the answer. Then: "I'm calling about the exclusivity request. The answer is no, and I want to explain why and what I can do instead."

Then the reason, the real one. For exclusivity: we don't know yet which partner each customer will prefer, and locking accounts would mean telling a customer who they can work with. I'd say "I decided" or "we decided". I wouldn't say "the system won't allow it" or "legal said no". I've been a partner CEO on the receiving end of answers like these. The person you respect is the one who owns it. The vague version tells you that you're dealing with someone who has no influence.

Next, what would change the answer, if anything would: "If you had three of these accounts in production in six months, I'd happily revisit it." And something concrete I can do now, such as named introductions in two of those accounts.

Then a short written note the same day, so the no doesn't get softened into a maybe as it's retold inside their firm. The measure for me is whether that CEO still picks up my calls. In my experience they do, if they never felt managed.`,
      zh: `及早，用電話或者親身，而且答案喺第一句。

舉個貼近現實嘅情況：partner 個 CEO 想獨家做一批 account，或者未有 pipeline 就想攞 funding 起 practice。我知道答案之後一兩日內就會打電話。開口係：「我打嚟係講獨家嗰個要求。答案係唔得，我想解釋原因，同埋我可以做啲乜代替。」

跟住係原因，真嗰個。以獨家為例：我哋未知每個客會偏好邊間 partner，鎖死 account 等於話俾客知佢可以同邊個合作。我會講「我決定」或者「我哋決定」，唔會講「系統唔俾」或者「法務話唔得」。呢類答覆我做 partner CEO 嗰陣收過。令人尊重嘅係肯承擔嗰個。含糊嘅版本只會話你知，你面對緊一個冇影響力嘅人。

再講有冇嘢可以改變答案：「如果六個月內你有三個呢類 account 上咗 production，我好樂意重新睇。」同埋我而家做得到嘅具體嘢，例如喺其中兩個 account 幫佢具名引薦。

同日再補一封短嘅書面確認，免得個「唔得」喺佢公司內部傳嚟傳去變咗「可能得」。我嘅量度標準係嗰位 CEO 之後仲聽唔聽我電話。以我經驗，只要佢冇覺得自己俾人「管理」緊，係會聽嘅。`,
    },
    weak: {
      en: `I would be very diplomatic and make sure to preserve the relationship. I'd explain that unfortunately our internal policies don't allow it at this time, but that we really value the partnership and will keep exploring options. I'd probably send a carefully worded email first so they have time to digest it, and then follow up with a call.`,
      why: {
        en: `Email first, blame policy, and leave the door ambiguously open: three ways of avoiding the conversation. A partner CEO reads "keep exploring options" as "maybe", and the issue returns bigger. The interviewer concludes the candidate lacks the presence the role names as a requirement.`,
        zh: `先出 email、賴 policy、再留個含糊嘅尾巴：三種逃避對話嘅方法。Partner 個 CEO 會將「繼續探討」讀成「可能得」，個問題下次返嚟只會更大。面試官會覺得呢個人冇 JD 點名要求嘅高層氣場。`,
      },
    },
    followups: [
      { en: `The CEO says, "Then we will prioritise AWS this year." What is your next sentence?`, zh: `個 CEO 話：「咁我哋今年優先做 AWS。」你下一句講乜？` },
      { en: `You personally disagree with the decision but it was made above you. How does your delivery change?`, zh: `你自己唔同意個決定，但係上面定嘅。你講法會點變？` },
      { en: `When would you bring your VP into that call, and when would you not?`, zh: `幾時你會拉埋你個 VP 入嗰個電話？幾時唔會？` },
    ],
  },
  {
    id: 'lead-missing-the-number',
    cat: 'leadership',
    q: {
      en: `It is week eight of the quarter and you can see the regional number will be missed. How do you tell your VP?`,
      zh: `一季嘅第八個星期，你睇到 region 條數會達唔到。你點同你個 VP 講？`,
    },
    assessing: {
      en: `Clarity and accountability with bad news, which the job description calls "distilling telemetry into action-oriented decisions". The interviewer checks for a headline number with a range, a cause that is analysed and not blamed, recovery actions with owners, and a specific ask.`,
      zh: `講壞消息嗰陣嘅清晰度同承擔，即係 JD 講嘅「將 telemetry 濃縮成可行動嘅決定」。面試官要睇有冇一個帶範圍嘅 headline 數字、一個分析過而唔係賴人嘅原因、有負責人嘅補救行動，同一個具體要求。`,
    },
    framework: {
      en: `1. Tell them as soon as you are reasonably sure; lateness is the real offence.
2. Headline first: expected landing as a range, and the size of the gap.
3. Cause in two or three parts, separating one-off slips from structural problems.
4. Recovery: what is being done, by whom, by when, and how much it could bring back.
5. End with what you need from them and when you will update next.`,
      zh: `1. 有合理把握就即刻講；遲講先係真正嘅罪。
2. 先講 headline：預計落點嘅範圍，同差距有幾大。
3. 原因分兩三部分，將一次性滑落同結構性問題分開。
4. 補救：做緊乜、邊個做、幾時做完、可以追返幾多。
5. 最後講你需要佢乜，同幾時再更新。`,
    },
    strong: {
      en: `That day, in five sentences, and before the forecast call where they'd otherwise find out.

With invented numbers it would sound like this. "We're going to land between 85 and 90 percent of the regional target. The gap is about four million. Two thirds of it is three deals that have moved into next quarter, two on customer procurement and one where we lost the sponsor. The other third is structural: production go-lives in one market are running six weeks behind because the partner there is short of engineers. I can recover roughly one million this quarter by pulling forward two expansions, and I need your help on one thing."

I'd keep five elements: the landing as a range, the size of the gap, the cause split into what is timing and what is a real problem, the recovery with a number I believe, and an ask.

A few things I'd take care over. I wouldn't give a single-point forecast I can't stand behind, and I wouldn't hold something back so that I can "beat" the new number later. The language stays "we". If a partner or a country team contributed to the miss, that goes in as analysis, and it's my region. And I'd separate the three slipped deals from the capacity issue, because one of those fixes itself next quarter and the other one doesn't.

Running my own company taught me that people forgive a miss explained early far more easily than one explained well but late.`,
      zh: `當日講，五句講完，而且要趕喺 forecast 會議之前，唔好等佢喺會上先發現。

用虛構數字，聽落會係咁：「我哋會落喺 region 目標嘅 85 至 90%，差距大約四百萬。三分之二係三單滑咗去下季嘅 deal，兩單卡喺客嘅 procurement，一單係我哋冇咗 sponsor。另外三分之一係結構性：有個市場嘅 production go-live 慢咗六個星期，因為當地 partner 唔夠工程師。今季我可以靠提前兩個 expansion 追返大約一百萬，另外有一樣嘢需要你幫手。」

我會保留五個元素：落點嘅範圍、差距幾大、原因分開邊啲係時間問題邊啲係真問題、有個我自己信嘅數字嘅補救，同一個要求。

有幾樣我會好小心。我唔會俾一個自己都企唔穩嘅單點 forecast，亦唔會收埋啲嘢留返之後「跑贏」新數。用字保持「我哋」。如果有 partner 或者國家團隊有份造成差距，就當分析咁寫入去，而個區始終係我嘅。我亦會將三單滑咗嘅 deal 同 capacity 問題分開講，因為一樣下季自己會好返，另一樣唔會。

經營自己公司教識我：人對一個早解釋嘅 miss，遠比一個解釋得好但遲咗嘅 miss 容易原諒。`,
    },
    weak: {
      en: `I'd prepare a detailed deck walking through the pipeline by country and by partner, so the VP has the full context of what happened. The main issues were that a couple of partners didn't deliver on their commitments and some customers delayed their decisions, which was outside our control. I'd reassure the VP that the team is working hard and we expect a strong next quarter.`,
      why: {
        en: `The headline is buried under a deck, the causes are other people, there is no number for the gap or the recovery, and the close is reassurance instead of an ask. The interviewer concludes this person will surprise their VP and then explain why it was not their fault.`,
        zh: `Headline 埋咗喺一份 deck 下面，原因全部係人哋，差距同補救都冇數字，結尾係安慰而唔係要求。面試官會斷定呢個人會俾驚嚇個 VP，然後解釋點解唔關自己事。`,
      },
    },
    followups: [
      { en: `Your VP asks, "Why am I only hearing this in week eight?" What do you say?`, zh: `你個 VP 問：「點解第八個星期先聽到？」你點答？` },
      { en: `How confident are you in the 85 to 90 percent range, and how did you build it?`, zh: `85 至 90% 呢個範圍你有幾大把握？點砌出嚟？` },
      { en: `One of the slipped deals could close this quarter with a deeper discount. Do you recommend it?`, zh: `其中一單滑咗嘅 deal，減多啲價就可以今季簽到。你建唔建議？` },
    ],
  },
  {
    id: 'lead-dashboard-to-decision',
    cat: 'leadership',
    q: {
      en: `You are handed a regional dashboard: eight countries, forty metrics, thirty partners. You have ten minutes with a VP tomorrow. What do you do with it?`,
      zh: `有人交個 region dashboard 俾你：八個國家、四十個 metric、三十間 partner。聽日你同 VP 有十分鐘。你會點處理？`,
    },
    assessing: {
      en: `The core executive skill in the job description: turning complex regional data into one clear decision. The interviewer watches whether you start from the decision instead of the data, check definitions before trusting numbers, and are prepared to leave most of it out.`,
      zh: `JD 入面最核心嘅高層技能：將複雜嘅 region data 變成一個清晰決定。面試官會睇你係咪由決定而唔係由 data 出發、信數字之前有冇查定義，同埋捨唔捨得刪走大部分內容。`,
    },
    framework: {
      en: `1. Ask what decision this VP can make this month; work backwards from it.
2. Find the two or three numbers that actually separate the options.
3. Check those numbers: same definition across countries, enough volume to mean something.
4. Write one page: recommendation, the evidence, the alternative you rejected, the risk, the ask.
5. Keep the rest in an appendix; say what you are not sure of.`,
      zh: `1. 問呢位 VP 今個月可以做咩決定；由嗰度倒推。
2. 搵出兩三個真正分得開各選項嘅數字。
3. 查清楚嗰幾個數：各國定義一唔一樣、量夠唔夠大到有意義。
4. 寫一頁紙：建議、證據、你否決咗嘅另一選項、風險、要求。
5. 其餘放附錄；講明你唔肯定乜。`,
    },
    strong: {
      en: `I'd put the dashboard aside for the first half hour and write down which decisions the VP can actually take this month. There are usually only three kinds: move people, move money, or change a priority. Forty metrics are only useful to the extent that they tell me which of those to recommend.

Then I go into the data looking for the largest unexplained difference. Suppose, as an illustration, pilots reach production at three times the rate in one market compared with another, on similar volumes. That's the lead. Before I trust it I check two things. Are the two countries counting "production" the same way? In my experience definitions drift between teams. And is it thirty deals or three?

The ten minutes then run like this. One sentence of recommendation: "Move two partner managers and about a third of the pilot budget from market A to market B for two quarters." Three numbers that support it. The option I considered and rejected, with why. The main risk. And what I need from the VP. Everything else is an appendix I can open if asked.

I'd use an AI agent to do the first pass across the forty metrics and flag outliers. It's fast and good at that. But I'd verify the two or three numbers I'm going to say aloud against the source system myself.

The discipline is leaving things out. If I show a VP eight interesting findings, I've handed my job back to them.`,
      zh: `頭半個鐘我會擺低個 dashboard，先寫低呢位 VP 今個月實際做得到咩決定。通常得三類：調人、調錢，或者改優先次序。四十個 metric 有幾有用，只在乎佢哋話唔話到我知應該建議邊一樣。

之後我先入 data 搵最大而又解釋唔到嘅差異。舉個示意例子：假設兩個市場數量相若，但其中一個嘅 pilot 上 production 比率係另一個嘅三倍。呢個就係主線。信佢之前我要查兩樣。兩個國家計「production」嘅方法一唔一樣？以我經驗，定義喺唔同團隊之間會走樣。同埋講緊三十單定三單？

嗰十分鐘會係咁：一句建議：「將兩個 partner manager 同大約三分一 pilot budget 由 A 市場調去 B 市場，為期兩季。」三個支持嘅數字。我考慮過但否決咗嘅選項同原因。主要風險。同埋我需要 VP 做乜。其餘全部係附錄，有人問先打開。

第一輪掃四十個 metric、標出異常值，我會交俾 AI agent 做，佢又快又擅長。但我準備開口講嗰兩三個數字，我會親自對返 source system。

真正嘅紀律係捨得刪。如果我俾 VP 睇八個有趣發現，即係將我份工交返俾佢。`,
    },
    weak: {
      en: `I'd go through the dashboard carefully and prepare a summary of the key highlights and lowlights for each country, so the VP gets a complete picture of the region. I'd use colour coding to show which metrics are on track and which are behind, and I'd be ready to answer any detailed questions on the data. VPs like to see that you know your numbers.`,
      why: {
        en: `It compresses the dashboard into a smaller dashboard. There is no decision, no recommendation and no ask, so the VP must do the synthesis in the meeting. The interviewer concludes the candidate reports information instead of driving decisions.`,
        zh: `將個 dashboard compression 成一個細啲嘅 dashboard。冇決定、冇建議、冇要求，個 VP 要喺會議入面自己做綜合。面試官會覺得呢個人係報告資訊，唔係推動決定。`,
      },
    },
    followups: [
      { en: `The VP disagrees with your recommendation in the first minute. What do you do with the remaining nine?`, zh: `VP 第一分鐘就唔同意你嘅建議。剩返九分鐘你點用？` },
      { en: `How do you know the difference between the two markets is not just noise?`, zh: `你點知兩個市場嘅差異唔係純粹雜訊？` },
      { en: `What makes a scorecard "governed", and why does that matter for what you just described?`, zh: `乜嘢令一個 scorecard 算係「governed」？對你啱啱講嘅嘢有咩重要？` },
      { en: `Which metric on a typical partner dashboard would you delete first?`, zh: `一般 partner dashboard 上面，你第一個會刪邊個 metric？` },
    ],
  },
  {
    id: 'lead-ai-agents-daily',
    cat: 'leadership',
    q: {
      en: `How do you use AI agents in your own daily work, and how do you know when to trust what they produce?`,
      zh: `你日常工作點用 AI agent？你點知幾時信得過佢哋嘅產出？`,
    },
    assessing: {
      en: `The job description asks for "daily use of governed scorecards and AI agents". The interviewer wants specific, real workflows, a validation method that goes beyond "I check it", and awareness of data confidentiality. This is where a hands-on builder should be clearly above other candidates.`,
      zh: `JD 要求「日常使用 governed scorecard 同 AI agent」。面試官想聽具體、真實嘅工作流程，一套唔止「我會 check」嘅驗證方法，同埋對 data 保密嘅意識。落手做嘢嘅 builder 應該喺呢題明顯拋離其他候選人。`,
    },
    framework: {
      en: `1. Name two or three real, recurring tasks, not "productivity".
2. For each, say what the agent does and what you still do.
3. Explain validation by risk: what is checked every time, what is sampled, what is tested with a fixed set.
4. State the data rule: what information goes into which tool.
5. Map it to this job's tasks (whitespace, partner pitches, funnel diagnosis) without claiming to know the internal tools.`,
      zh: `1. 講兩三個真實、重複做嘅工作，唔係一句「提升生產力」。
2. 每一個講明 agent 做乜、你自己仲做乜。
3. 按風險解釋驗證：邊啲次次查、邊啲抽查、邊啲用固定測試集試。
4. 講 data 規則：咩資料入咩工具。
5. 對應返呢份工嘅工作（whitespace、partner pitch、funnel 診斷），但唔好扮識內部工具。`,
    },
    strong: {
      en: `Every day, and I build some of them myself, so I'll be specific.

[Use your own examples here. Two or three you really run, such as: an agent that prepares an account brief before a meeting from public filings and your CRM notes; one that reads a pipeline export and flags deals with no activity or a slipped close date; one that drafts a proposal tailored to a customer's industry.]

On trust, I sort by what a mistake would cost. Anything that feeds a number I'll say to a customer or an executive gets traced to its source every time. The agent has to show me where each figure came from, and I open the source. For recurring tasks I keep a small fixed test set, cases where I already know the right answer, and re-run it whenever I change the prompt or the model. Low-stakes drafts I simply read.

Two rules sit on top. Agents propose and people decide: an agent doesn't send anything external or change a forecast by itself. And confidential customer or partner data only goes into tools the company has approved for it.

In this role I'd expect to apply the same habits to whitespace segmentation, tailoring partner pitches and spotting funnel problems. I don't know what internal tooling you have, but the discipline carries over: a governed source for the numbers, and an agent on top that I can audit.`,
      zh: `日日都用，有啲仲係我自己起嘅，所以我講具體啲。

［呢度用你自己嘅例子。兩三個你真係用緊嘅，例如：開會前由公開文件同你嘅 CRM 筆記準備 account brief 嘅 agent；讀 pipeline export、標出冇活動或者 close date 滑咗嘅 deal 嘅 agent；按客嘅行業度身起草提案嘅 agent。］

信唔信得過，我按「出錯嘅代價」分類。凡係會變成我向客或者高層講嘅數字，次次都要追返源頭。Agent 要話我知每個數字由邊度嚟，我會打開個來源睇。重複做嘅工作，我會留一個細嘅固定測試集，即係我已經知正確答案嘅個案，每次改 prompt 或者換 model 都重新跑一次。低風險嘅草稿我就直接讀。

上面仲有兩條規則。Agent 提議，人決定：agent 唔會自己對外發嘢或者改 forecast。同埋客或 partner 嘅機密資料，只可以放入公司批准咗嘅工具。

喺呢個職位，我預計會將同一套習慣用喺 whitespace 分層、度身訂造 partner pitch 同搵 funnel 問題。你哋內部有咩工具我唔知，但呢套紀律搬得過嚟：數字要有一個 governed 嘅來源，上面再放一個我 audit 得到嘅 agent。`,
    },
    weak: {
      en: `I use AI all the time. I use ChatGPT and Gemini to write emails, summarise documents and prepare presentations, and it has made me at least fifty percent more productive. I always review the output before sending it. I think everyone on the team should be using AI, and I'd make it a priority to drive AI adoption across the partner organisation.`,
      why: {
        en: `Consumer-level use described in general terms, an unsupported productivity figure, and "I review it" as the whole validation method. Nothing on evaluation, sources or data handling. For a candidate who actually builds AI products this undersells him badly; the interviewer would rank him as an ordinary user.`,
        zh: `用籠統說話形容消費者級別嘅用法、一個冇根據嘅生產力數字，成套驗證方法就得「我會睇一次」。冇提 evaluation、來源或者 data 處理。對一個真係有做 AI 產品嘅候選人嚟講，咁答係嚴重賣平自己；面試官只會當佢係普通 user。`,
      },
    },
    followups: [
      { en: `Tell me about a time an agent gave you something wrong that looked right. How did you catch it?`, zh: `講一次 agent 俾咗啲睇落啱但其實錯嘅嘢你。你點發現？` },
      { en: `How would you get a team of partner managers, some of them sceptical, to work this way?`, zh: `你點令一隊 partner manager（有啲仲好懷疑）都咁樣做嘢？` },
      { en: `What would you never delegate to an agent in this role?`, zh: `喺呢個職位，邊啲嘢你永遠唔會交俾 agent？` },
      { en: `Describe how you would build a whitespace-segmentation agent: what data, what output, what check?`, zh: `講下你會點起一個 whitespace 分層 agent：用咩 data、出咩結果、點檢查？` },
    ],
  },
  {
    id: 'lead-time-you-were-wrong',
    cat: 'leadership',
    q: {
      en: `Tell me about a time you were wrong about a deal or about a partner.`,
      zh: `講一次你對一單 deal 或者一間 partner 判斷錯咗嘅經歷。`,
    },
    assessing: {
      en: `Self-awareness and learning rate. The interviewer wants a real misjudgement that was yours, a clear account of what you missed and why, and evidence that your behaviour changed. A disguised success or a story where someone else was at fault fails.`,
      zh: `自知之明同學習速度。面試官想聽一個真係屬於你嘅判斷錯誤、清楚交代你睇漏乜同點解，同埋你行為有改變嘅證據。扮失敗嘅成功故事，或者其實係人哋錯嘅故事，都唔合格。`,
    },
    framework: {
      en: `1. Choose a true story where the error was your judgement and the stakes were real.
2. State what you believed and why it was reasonable at the time (briefly).
3. Say what happened, with a number for the cost.
4. Name the specific signal you missed or discounted.
5. Describe the habit you changed, and one later occasion where it made a difference.`,
      zh: `1. 揀一個真故事，錯嘅係你嘅判斷，而且代價係真嘅。
2. 講你當時信乜，同點解當時合理（簡短）。
3. 講結果，代價要有數字。
4. 點出你睇漏或者低估咗嘅具體訊號。
5. 講你改咗咩習慣，同之後有一次佢點樣起到作用。`,
    },
    strong: {
      en: `[This one has to be your own true story. Here is the shape that works, in about ninety seconds. Fill in every bracket with something that really happened.]

The one I learned the most from was [the deal or the partner, in one line, with its size]. I was convinced that [what you believed, for example that the sponsor had the authority to sign, or that a partner had the delivery team they said they had]. I had reasons: [one sentence]. But I was wrong.

What actually happened was [the outcome]. It cost us [a number: revenue, months, people's time].

Looking back, the signal was there. [The specific thing you saw and explained away. For example, the sponsor never brought finance into the room, or the partner kept sending the same two people.] I discounted it because I wanted the deal to be real. That was the mistake. The other party's behaviour was visible. I chose not to weigh it.

What I changed: [a concrete habit. For example, I now ask every sponsor who else has to sign and I meet that person before I forecast the deal. Or I ask a new partner to name the team and I speak to one of their delivery leads.] It has cost me some comfortable forecasts. It also [one later occasion where the habit caught a problem early].

I'd rather tell you this one than a neat one, because the same misjudgement, believing a partner's stated capacity, is the most expensive error available in the job we're discussing.`,
      zh: `［呢題一定要用你自己嘅真故事。以下係行得通嘅骨架，大約九十秒。每個括號都要填返真係發生過嘅嘢。］

我學到最多嘅一次係［嗰單 deal 或者嗰間 partner，一句講完，連規模］。我當時好確信［你信咗乜，例如個 sponsor 有權簽，或者某間 partner 真係有佢哋講嗰隊 delivery 團隊］。我有理由：［一句］。但我錯咗。

實際發生嘅係［結果］。代價係［一個數字：收入、幾多個月、同事嘅時間］。

回頭睇，個訊號一早喺度。［你見到但自己解釋咗去嘅具體嘢。例如個 sponsor 從來冇帶過財務入房，或者間 partner 次次都係派同一兩個人嚟。］我低估咗佢，因為我想單 deal 係真嘅。錯就錯喺呢度。對方嘅行為係睇得見嘅，係我揀咗唔去衡量。

我改咗乜：［一個具體習慣。例如我而家會問每個 sponsor 仲有邊個要簽，未見過嗰個人之前唔會 forecast 單 deal。又或者我會叫新 partner 講明團隊係邊幾個，再同其中一個 delivery 主管傾。］呢樣嘢令我少咗啲舒服嘅 forecast。佢亦都［之後有一次個習慣及早捉到問題］。

我寧願講呢個故事多過講個靚仔嘅，因為同一種誤判，即係信晒 partner 自己報嘅 capacity，正係我哋傾緊呢份工入面最貴嘅錯。`,
    },
    weak: {
      en: `There was a deal where I trusted a partner who turned out not to have the capability they claimed, and the project struggled. Looking back, they really oversold themselves. Fortunately I stepped in, brought in additional resources and we managed to save the project and the customer relationship. The lesson is that you have to be careful who you work with.`,
      why: {
        en: `The partner was wrong, the candidate was the rescuer, and the lesson is a platitude. Nothing identifies what he personally misjudged or what he now does differently. The interviewer concludes limited self-awareness, and wonders how he will talk about Google's partners when things go badly.`,
        zh: `錯嘅係 partner，候選人係救星，教訓係句老生常談。完全冇講佢自己判斷錯乜、而家做法有咩唔同。面試官會覺得佢自知之明有限，仲會諗：有事發生嗰陣，佢會點樣講 Google 嘅 partner。`,
      },
    },
    followups: [
      { en: `What would the other party in that story say you got wrong?`, zh: `故事入面嘅另一方會話你錯喺邊？` },
      { en: `How long did it take you to admit it, and who did you tell first?`, zh: `你用咗幾耐先承認？第一個話俾邊個知？` },
      { en: `Give me a more recent example. What are you probably wrong about right now?`, zh: `講個近啲嘅例子。你而家最有可能錯緊乜？` },
    ],
  },
  {
    id: 'lead-ceo-to-matrix',
    cat: 'leadership',
    q: {
      en: `You run your own company. Why would you be effective, or happy, inside a large matrix organisation where you do not make the final call?`,
      zh: `你自己經營一間公司。喺一個大型 matrix 機構入面，最後決定唔係你話事，你點解會做得好、做得開心？`,
    },
    assessing: {
      en: `The biggest hiring risk with this candidate: a founder who cannot operate without control. The interviewer wants an honest account of what changes, evidence that he has worked in large organisations or under others' rules before, and a credible reason for wanting it.`,
      zh: `請呢位候選人最大嘅風險：一個冇控制權就做唔到嘢嘅創辦人。面試官想聽你老實講有乜會變、有證據顯示你以前喺大機構或者人哋嘅規則之下做過嘢，同一個可信嘅理由解釋你點解想要。`,
    },
    framework: {
      en: `1. Acknowledge the concern as legitimate; do not wave it away.
2. Say specifically what you give up and what you gain.
3. Give evidence you have operated without final authority (earlier corporate roles; being a partner inside a vendor's rules).
4. Name your own risk behaviour and how you manage it.
5. Close with why the trade is one you want now.`,
      zh: `1. 承認呢個擔心合理；唔好揮手帶過。
2. 具體講你放棄乜、得到乜。
3. 俾證據顯示你喺冇最終決定權之下做過嘢（以前嘅企業職位；喺 vendor 嘅規則入面做 partner）。
4. 點出自己嘅風險行為，同點管理。
5. 最後講點解呢個交換係你而家想要嘅。`,
    },
    strong: {
      en: `It's a fair concern, and I've asked myself the same question.

What I give up is speed and the last word. In my own firm, if I see something on Monday it's changed by Wednesday. Here a good idea needs four teams to agree, and some of mine will lose.

What I gain is leverage. As CEO of a consulting firm my reach is my own team and my own customers. In this role one good decision about where partner investment goes moves outcomes across a region, through thousands of people who don't work for me.

I'm also not new to working without the final say. Earlier in my career I worked in enterprise sales and regional management in financial services, where I didn't have the last word either. [Adjust this to your actual history and add one matrix situation you handled well.] And running an SI is, in practice, a life inside other companies' rules. Every vendor programme, every customer procurement process is someone else's system, and I've had to get results through people I couldn't instruct.

The risk I know about myself is impatience: deciding alone and telling people afterwards. So I'd spend the first weeks learning how decisions are really made here, I'd write proposals down so that others can change them, and I'd ask you to tell me early if I'm moving ahead of the organisation.

I'm choosing this. I'm not here because the company needs me to leave it.`,
      zh: `呢個擔心好合理，我自己都問過同一條問題。

我放棄嘅係速度同最後話事權。喺自己公司，星期一見到問題，星期三已經改咗。喺呢度，一個好主意要四個團隊同意，而我有啲主意會輸。

我得到嘅係槓桿。做一間 consultant 公司嘅 CEO，我影響到嘅就係自己隊人同自己啲客。喺呢個職位，一個關於 partner 投資去邊嘅好決定，可以透過幾千個唔係幫我打工嘅人，帶動成個區嘅結果。

冇最終話事權咁做嘢，對我亦唔係新事。我早年喺金融服務業做企業 sales 同 region 管理，嗰陣一樣唔係我話事。［按你嘅真實經歷調整，再加一個你處理得好嘅 matrix 情況。］而經營一間 SI，實際上就係喺其他公司嘅規則入面過日子。每個 vendor programme、每個客嘅 procurement 流程都係人哋嘅系統，我一直要透過指揮唔到嘅人去攞結果。

我知自己嘅風險係冇耐性：自己決定咗先通知人。所以頭幾個星期我會學清楚呢度實際點做決定，會將提案寫低等人可以改，亦會請你喺我行快過個組織嗰陣早啲話我知。

呢個係我自己揀嘅。我嚟唔係因為間公司需要我離開。`,
    },
    weak: {
      en: `I don't see it as a big change. As a CEO I already deal with many stakeholders, like clients, staff and investors, so I'm very used to managing complexity. I'm adaptable and a team player. In fact, my entrepreneurial mindset will bring fresh energy and help the team move faster and cut through bureaucracy.`,
      why: {
        en: `Denying the change confirms the fear. Managing stakeholders as the boss is not the same as losing an argument and carrying out the decision anyway. "Cut through bureaucracy" tells a large-company interviewer that he sees their operating model as the problem.`,
        zh: `否認有改變，正好印證個擔心。以老闆 identity 管理 stakeholder，同拗輸咗仍然要執行個決定，係兩回事。「打破官僚」呢句會令大公司嘅面試官覺得，佢當人哋嘅運作模式係問題。`,
      },
    },
    followups: [
      { en: `Tell me about the last time you carried out a decision you disagreed with.`, zh: `講下你上一次執行一個自己唔同意嘅決定。` },
      { en: `What happens to your company if you take this role?`, zh: `如果你接呢份工，你間公司點算？` },
      { en: `In a year, what would make you want to leave?`, zh: `一年之後，乜嘢會令你想走？` },
      { en: `Your firm is a partner in this market. How do you handle that conflict of interest?`, zh: `你間公司喺呢個市場本身係 partner。呢個利益衝突你點處理？` },
    ],
  },
  {
    id: 'lead-why-google-why-now',
    cat: 'leadership',
    q: {
      en: `Why Google Cloud, and why now?`,
      zh: `點解係 Google Cloud？點解係而家？`,
    },
    assessing: {
      en: `Motivation, market understanding and honesty. The interviewer wants a reasoned view of Google Cloud's position that includes its weaknesses, a link between that position and this specific role, and a personal reason that is believable.`,
      zh: `動機、對市場嘅理解同誠實程度。面試官想聽你對 Google Cloud 位置有一個連弱點都包括嘅有理據睇法、呢個位置同呢個職位之間嘅關係，同一個可信嘅個人理由。`,
    },
    framework: {
      en: `1. Give a market reason with a dated number and its caveat.
2. Give a product or strategy reason that is specific to this vendor.
3. Say what is hard about its position; that is why the job exists.
4. Connect your own experience to that hard part.
5. Add the personal "why now", briefly and truthfully.`,
      zh: `1. 講一個市場理由，連有日期嘅數字同但書。
2. 講一個呢間 vendor 獨有嘅產品或策略理由。
3. 講佢個位置難喺邊；呢份工就係因為咁先存在。
4. 將自己嘅經驗接上嗰個難處。
5. 加一個簡短而真實嘅個人「點解而家」。`,
    },
    strong: {
      en: `Three reasons, and the third is the one that's about this job.

First, momentum. In the third quarter of this year Google Cloud reported about 30.7 billion dollars of revenue, roughly double the year before. I'd read that with care, because it includes AI infrastructure and chip-system sales, so it isn't like-for-like. But Synergy's share data points the same way: around 16 percent, up from 13 a year earlier.

Second, the stack. Google has its own chips, its own models, a data platform and a productivity suite in one company. For a customer who wants agents working on governed enterprise data, having the data layer and the AI layer designed together is a real advantage.

Third, and this is the honest part: Google is still number three. It often enters an account as the second or third cloud, without the long enterprise relationships Microsoft has. And its leadership has said publicly that it won't build a large services arm and will go through partners instead. So whether the growth turns into production depends on the partner ecosystem. That's precisely the problem I've lived from the other side, running an SI and running a partner business for an AI model provider. I know what makes a partner invest and what makes it quietly stop.

Why now, for me: [your own true reason. For example, what you have built or learned in the last two years that makes this the moment.]`,
      zh: `三個理由，第三個先係關於呢份工。

第一，勢頭。今年第三季 Google Cloud 報咗大約 307 億美元收入，差唔多係上年嘅兩倍。呢個數我會小心讀，因為入面包括 AI 基建同晶片系統 sales，唔係同口徑比較。但 Synergy 嘅市佔 data 指向同一方向：大約 16%，一年前係 13%。

第二，成個 stack。Google 一間公司有自己嘅晶片、自己嘅 model、data platform 同生產力套件。對一個想 agent 喺有治理嘅企業 data 上面做嘢嘅客，data 層同 AI 層一齊設計係真優勢。

第三，亦係老實嗰部分：Google 仍然係第三。佢入一個 account 嗰陣通常係第二或第三朵雲，冇 Microsoft 嗰種長年企業關係。而佢嘅管理層公開講過唔會起大型 services 部門，會靠 partner。所以增長變唔變到 production，取決於 partner ecosystem。呢個正正係我由另一邊親身經歷過嘅問題：經營 SI，同埋為一間 AI model vendor 經營 partner 業務。我知乜嘢令 partner 落本，乜嘢令佢靜靜雞收手。

至於點解係而家，對我嚟講：［你自己真實嘅理由。例如過去兩年你起咗乜、學咗乜，令而家成為時機。］`,
    },
    weak: {
      en: `Google is the leader in AI and has the best technology, with Gemini and BigQuery far ahead of the competition. I've always admired Google's culture of innovation, and it's been my dream to work here. With AI transforming every industry, now is the perfect time to join the winning team and be part of that journey.`,
      why: {
        en: `Fan language: "the leader", "far ahead", "the winning team", with no number and no acknowledgement that Google is third in cloud. Nothing connects the company's situation to the role or to him. The interviewer hears someone who wants the badge and has not studied the business.`,
        zh: `粉絲語言：「領導者」、「遙遙領先」、「贏嗰隊」，冇數字，亦冇承認 Google 喺雲市場排第三。完全冇將公司嘅處境同呢個職位或者佢自己連起嚟。面試官聽到嘅係一個想要個名牌、但冇研究過盤生意嘅人。`,
      },
    },
    followups: [
      { en: `You ran a partner business for OpenAI. Why not join a model company instead?`, zh: `你做過 OpenAI 嘅 partner 業務。點解唔去 model 公司？` },
      { en: `What is the weakest part of Google Cloud's position in Hong Kong specifically?`, zh: `單講香港，Google Cloud 嘅位置最弱喺邊？` },
      { en: `If the growth number is inflated by hardware, what would you look at to judge the underlying business?`, zh: `如果增長數字係俾硬件谷大咗，你會睇乜去判斷底層生意？` },
    ],
  },
  {
    id: 'lead-why-partner-not-direct',
    cat: 'leadership',
    q: {
      en: `You have a direct enterprise sales background. Why partner management instead of a sales leadership role?`,
      zh: `你有直接企業 sales 嘅背景。點解揀 partner management，而唔係 sales 領導職位？`,
    },
    assessing: {
      en: `Whether you understand what the partner role is (results through other companies, slower feedback, less control) and are choosing it for a reason, not treating it as a softer version of sales. The interviewer also checks you respect the sales function.`,
      zh: `睇你明唔明 partner 呢個角色係乜（透過其他公司攞結果、回饋慢、控制權少），同埋你係有理由咁揀，唔係當佢係輕鬆版嘅 sales。面試官亦會睇你尊唔尊重 sales 部門。`,
    },
    framework: {
      en: `1. State the reason in terms of where the constraint is in the market.
2. Explain the leverage arithmetic of partners versus direct coverage.
3. Say what you bring that a career vendor employee does not.
4. Admit what is harder about this role.
5. Show respect for what direct sales does and where it is the right motion.`,
      zh: `1. 用「市場 bottleneck 喺邊」去講理由。
2. 解釋 partner 對比直接 coverage 嘅槓桿數。
3. 講你有乜係一直喺 vendor 打工嘅人冇嘅。
4. 承認呢個角色難喺邊。
5. 表示尊重直銷做嘅嘢，同邊度佢先係啱嘅打法。`,
    },
    strong: {
      en: `Because in data and AI right now the constraint isn't demand. It's delivery. Customers want to buy, and what's scarce is people who can take a pilot into production inside a bank's controls. No vendor can hire enough of them. They sit in partner firms. So the place where one person can move the most outcome is in deciding which partners build that capacity and where it gets pointed.

There's simple arithmetic behind it. A direct seller covers a set number of accounts. A partner manager who gets five firms to each build a team of twenty has added a hundred delivery people to the market. That's leverage I can't get carrying a bag myself.

And it's where I have an unfair advantage. I've carried a quota, so I know what the seller across the table needs. But I've also run the partner's P&L. When a partner's CEO tells me they're "fully committed", I know which three questions show whether that's true. Someone who has only worked on the vendor side has to take that on trust.

The honest downside is that the feedback loop is longer and the credit is shared. In direct sales you know on the last day of the quarter how you did. Here the result shows up two or three quarters later, through other people. I'm comfortable with that now. Ten years ago I might not have been.

I'd add that I'm not choosing against sales. Some deals should go direct, and I'd say so.`,
      zh: `因為喺 data 同 AI，而家嘅 bottleneck 唔係需求，係 delivery。客想買，稀缺嘅係可以喺銀行嘅管控之內將 pilot 推上 production 嘅人。冇一間 vendor 請得夠，呢班人喺 partner 公司入面。所以一個人可以帶動最多成果嘅位置，就係決定邊啲 partner 起呢種 capacity，同將佢指向邊度。

背後有條簡單數。一個直銷 seller 覆蓋固定數目嘅 account。一個 partner manager 如果令五間公司每間起一隊二十人嘅團隊，就係為市場加咗一百個 delivery 人手。呢種槓桿，我自己揹住個 bag 係攞唔到嘅。

而且呢度我有唔公平嘅優勢。我揹過 quota，知對面個 seller 要乜。但我亦都管過 partner 嘅 P&L。當 partner 個 CEO 同我講佢哋「全力投入」，我知問邊三條問題就睇得出係咪真。淨係喺 vendor 嗰邊做過嘅人只能靠信。

老實講，缺點係回饋週期長，功勞要分。做直銷，季尾最後一日就知自己做成點。呢度個結果要兩三季之後、透過其他人先見到。而家嘅我接受到，十年前未必。

補充一句，我唔係揀咗企喺 sales 對面。有啲 deal 係應該直接做嘅，我會照講。`,
    },
    weak: {
      en: `I've done direct sales for many years and I'm ready for something more strategic. Partner management is about relationships and long-term thinking instead of chasing a quarterly number, which suits where I am in my career. I enjoy working with partners, and I think my network in the region would be very valuable to Google.`,
      why: {
        en: `It frames partner work as an escape from quota and implies sales is not strategic, which insults the sellers he would depend on. "Relationships" and "my network" are assets, not a reason. The interviewer concludes he wants a quieter job and does not see that this one carries a number too.`,
        zh: `將 partner 工作講成逃離 quota，仲暗示 sales 唔夠 strategic，即係得罪咗佢將來要靠嘅 seller。「關係」同「我嘅人脈」係資產，唔係理由。面試官會覺得佢想搵份靜啲嘅工，亦睇唔到呢份工一樣要揹數。`,
      },
    },
    followups: [
      { en: `How would you want to be measured in this role?`, zh: `喺呢個職位，你想人點量度你？` },
      { en: `Give me an example of a deal that should go direct with no partner.`, zh: `舉一單應該直接做、唔使 partner 嘅 deal。` },
      { en: `What are the three questions you would ask the partner CEO who says he is "fully committed"?`, zh: `Partner 個 CEO 話「全力投入」，你會問邊三條問題？` },
    ],
  },
  {
    id: 'lead-pitch-cro-cmo-csco',
    cat: 'leadership',
    q: {
      en: `Pitch me a data and AI outcome as if I were the Chief Risk Officer of a bank. Then tell me what you would change for a CMO and for a Chief Supply Chain Officer.`,
      zh: `當我係一間銀行嘅 Chief Risk Officer，向我 pitch 一個 data 同 AI 嘅成果。然後講你對住 CMO 同 Chief Supply Chain Officer 會改乜。`,
    },
    assessing: {
      en: `Line-of-business fluency from the first qualification in the job description. The interviewer checks that you lead with the executive's own measure and fear, keep product names to a minimum, size a first step, and can re-aim the same structure at a different executive without starting again.`,
      zh: `JD 第一項要求嘅業務線流利度。面試官要睇你係咪由嗰位高層自己嘅 metric 同恐懼開始、產品名用到最少、提出一個有大細嘅第一步，同埋可唔可以將同一個結構轉向另一位高層而唔使由頭嚟過。`,
    },
    framework: {
      en: `1. Open with a question or a fact about their measure, not about technology.
2. Name the decision they cannot make fast enough or safely enough today.
3. Describe the outcome in their unit (days, loss rate, cost of acquisition, inventory days).
4. Give one proof point and its limits.
5. Propose a first step small enough to approve: one process, weeks not years, with their team and a named partner.
6. For another executive keep the structure and swap the measure, the fear and the proof.`,
      zh: `1. 用關於佢哋 metric 嘅一條問題或者一個事實開場，唔係講技術。
2. 點出今日佢哋做得唔夠快或者唔夠 security 嘅決定。
3. 用佢哋嘅單位講成果（日數、損失率、獲客成本、存貨日數）。
4. 俾一個佐證同佢嘅局限。
5. 提出一個細到批得落嘅第一步：一個流程、以星期計唔係以年計、有佢哋團隊同一間具名 partner。
6. 換另一位高層，結構保留，換 metric、恐懼同佐證。`,
    },
    strong: {
      en: `To the Chief Risk Officer I'd say this.

"When the regulator asks for your total exposure to one counterparty group across all your entities, how long does it take to answer, and how many people reconcile spreadsheets to get there? In many banks it takes days, and nobody fully trusts the first number. What I'd propose is that risk data from those systems sits in one governed place where every figure traces back to its source. Then that question takes minutes. Only after that would I put an assistant on top, so your analysts can ask in plain language, with every answer showing where it came from. That's the order, because for you an answer that can't be explained is worse than a slow one. I'd start with one report, about eight weeks, your team plus a partner who has done this inside a regulated bank. You judge it on two things: time to answer, and whether your own auditors accept the trail."

For a CMO I keep the skeleton and change the measure and the fear. The measure is acquisition cost and conversion. The fear is wasted spend and misuse of customer data. The first step is one campaign with a control group.

For a supply chain officer the measure is forecast accuracy and inventory days. The fear is a stock-out or a supplier failure seen too late. The first step is one product category.

In each case the product names come last, if at all.`,
      zh: `對住 Chief Risk Officer 我會咁講。

「當 regulator 問你，跨晒所有 entity，你對某一個 deal competitor 集團嘅總風險敞口係幾多，你要幾耐先答到？要幾多人對 spreadsheet 先得出個數？好多銀行要以日計，而且第一個數冇人完全信。我建議嘅係將嗰幾個系統嘅風險 data 放喺一個有治理嘅地方，每個數字都追得返源頭，咁嗰條問題就係幾分鐘嘅事。做完呢步，我先會喺上面加一個 assistant，等你啲分析員可以用日常語言問，每個答案都顯示出處。次序係咁，因為對你嚟講，一個解釋唔到嘅答案比一個慢嘅答案更差。我會由一份報告開始，大約八個星期，你嘅團隊加一間喺受監管銀行做過呢樣嘢嘅 partner。你用兩樣嘢去判斷：答問題要幾耐，同你自己嘅 audit 接唔接受條追溯紀錄。」

對住 CMO，骨架不變，換 metric 同恐懼。metric 係獲客成本同 conversion rate。恐懼係嘥咗嘅開支同誤用客戶 data。第一步係一個有對照組嘅 campaign。

對住供應鏈主管，metric 係預測準確度同存貨日數。恐懼係斷貨，或者太遲先見到 vendor 出事。第一步係一個產品類別。

每個情況產品名都係最後先出現，甚至唔出現。`,
    },
    weak: {
      en: `I'd tell the CRO that with BigQuery, Knowledge Catalog and Gemini we can build a unified data platform with AI agents that transform risk management. Gemini is the most advanced model and can analyse all your data in real time to detect risks before they happen. For the CMO and the supply chain officer I'd show the same platform but with marketing and supply chain use cases.`,
      why: {
        en: `It leads with three product names and a claim no risk officer will believe ("detect risks before they happen"). There is no measure, no fear addressed, no first step, and the other two pitches are the same slide with a different label. The interviewer concludes he can describe the platform but cannot sell an outcome.`,
        zh: `一開口就係三個產品名，再加一句冇風險主管會信嘅說話（「喺風險發生之前偵測到」）。冇 metric、冇回應恐懼、冇第一步，另外兩個 pitch 只係同一張 slide 換個標籤。面試官會覺得佢識形容個 platform，但唔識賣成果。`,
      },
    },
    followups: [
      { en: `As the CRO: "Our data cannot leave Hong Kong and our model risk team has not approved any generative AI." Respond.`, zh: `我以 CRO identity 講：「我哋啲 data 唔可以離開香港，model risk 團隊亦未批過任何 generative AI。」請回應。` },
      { en: `Now do the CFO in thirty seconds.`, zh: `而家用三十秒 pitch 俾 CFO。` },
      { en: `Which partner type would you bring to the CRO meeting, and what would you want them to say?`, zh: `見 CRO 你會帶邊類 partner？你想佢哋講乜？` },
      { en: `Where in that pitch would a competitor with an existing Microsoft agreement attack you?`, zh: `一個已經同客有 Microsoft 協議嘅 competitor，會喺你個 pitch 邊度攻擊你？` },
    ],
  },
  {
    id: 'lead-ethical-line',
    cat: 'leadership',
    q: {
      en: `A partner offers you something improper to steer a deal their way, or asks you to bend a rule "just this once", for example backdating a registration. What do you do?`,
      zh: `有 partner 為咗令你將單 deal 帶俾佢哋而俾啲唔恰當嘅好處，或者叫你「就呢次」通融一條規則，例如將登記日期寫早。你點做？`,
    },
    assessing: {
      en: `Integrity without hesitation, and procedural maturity. The interviewer wants an immediate refusal, reporting through the proper channel, and no private handling. A good answer also separates corruption from a rule you merely think is wrong, which you challenge openly while complying.`,
      zh: `毫不猶豫嘅誠信，同程序上嘅成熟。面試官想聽 real-time 拒絕、經正式渠道舉報、唔私下處理。好嘅答案仲會分清楚貪污同一條你只係覺得唔啱嘅規則；後者你會公開提出，同時照守。`,
    },
    framework: {
      en: `1. Refuse at once and plainly; leave no room for a second attempt.
2. Report it through the company's proper channel promptly; do not investigate or settle it privately.
3. Record what happened, factually.
4. Keep working with the partner firm professionally unless told otherwise; the firm is not the individual.
5. For a rule that seems wrong but is not an integrity matter: comply, and argue for changing it in the open.`,
      zh: `1. real-time、直接拒絕；唔好留空間俾人再試。
2. 盡快經公司正式渠道舉報；唔好自己調查或者私下了結。
3. 如實記錄發生咗乜。
4. 除非另有指示，繼續專業咁同嗰間 partner 公司合作；公司唔等於嗰個人。
5. 如果條規則只係睇落唔合理、唔涉及誠信：照守，再公開爭取修改。`,
    },
    strong: {
      en: `I say no in the same conversation, in words that can't be misread. Then I report it.

For the improper offer, something like: "I can't accept that, and I need you to understand I'm obliged to report that it was offered." Then I'd report it the same day through whatever the proper channel is here, compliance or legal, and write down what was said while it's fresh. I wouldn't try to investigate it myself or handle it quietly to protect the relationship. Quiet handling is how one bad conversation becomes a shared secret. Unless I'm told otherwise, I'd keep working with the partner firm in the normal way. One person's behaviour isn't the firm's, and the customer still needs the work delivered.

The backdating request is the same answer with less drama. A registration date is a record. Changing it to alter who gets credit is falsifying a record, however sympathetic the story. I'd say no. If the partner really did the work first, there's an honest route: bring the evidence and I'll argue the case openly.

That's the distinction I'd draw in general. If I think a rule is wrong, I follow it and make the case for changing it, in writing, to the people who own it. I don't make private exceptions.

I come from financial services in Hong Kong, where this is drilled into you early. And my view is that the first refusal is the only hard one. People rarely ask twice.`,
      zh: `我會喺同一場對話就講唔得，用字要冇可能俾人誤解。之後舉報。

如果係唔恰當嘅好處，我會講類似：「呢樣嘢我唔可以收，同埋我要你明白，我有責任報告有人提出過。」然後同日經呢度嘅正式渠道舉報，即係 compliance 或者法務，趁記得清楚寫低講過乜。我唔會自己調查，亦唔會為咗保住關係而靜靜雞處理。靜靜雞處理，就係一場唔妥嘅對話變成共同秘密嘅開始。除非另有指示，我會照常同嗰間 partner 公司合作。一個人嘅行為唔等於間公司，而客仍然要有人 delivery。

改登記日期嘅要求，答案一樣，只係冇咁戲劇化。登記日期係一項紀錄。為咗改變邊個攞功勞而改佢，就係偽造紀錄，個故事幾值得同情都好。我會講唔得。如果 partner 真係先做咗嘢，有條正路：攞證據嚟，我公開幫佢爭取。

呢個亦係我一般會劃嘅界線。如果我覺得條規則唔啱，我會照守，同時用書面向負責嘅人爭取修改。我唔會私下開例外。

我出身香港嘅金融服務業，呢樣嘢好早就練到入骨。我嘅睇法係，得第一次拒絕係難嘅。啲人好少會問第二次。`,
    },
    weak: {
      en: `I have very high integrity so I would never accept anything improper. I'd politely decline and explain that it's against company policy, but I wouldn't want to make a big issue of it because that could damage an important partnership. For the registration date, it would depend on the circumstances. If the partner really did the work, a small adjustment might be the fair thing to do.`,
      why: {
        en: `Declining without reporting leaves the company exposed and the door open. "Depends on the circumstances" on falsifying a record is the answer that ends the interview. The interviewer concludes his integrity is conditional on convenience.`,
        zh: `拒絕但唔舉報，公司仍然有風險，扇門亦冇閂。對偽造紀錄答「視乎情況」，呢個答案足以令面試完結。面試官會斷定佢嘅誠信係睇方唔方便。`,
      },
    },
    followups: [
      { en: `The person asking you to backdate is not the partner. It is a senior colleague on your own side. Does anything change?`, zh: `叫你改日期嘅唔係 partner，而係你自己公司嘅資深同事。有冇嘢唔同？` },
      { en: `A partner invites you to an expensive dinner the week before a funding decision. Where is the line?`, zh: `決定 funding 前一個星期，有 partner 請你食一餐好貴嘅飯。條線喺邊？` },
      { en: `You report it and nothing seems to happen. What do you do?`, zh: `你舉報咗，但好似冇下文。你點做？` },
    ],
  },
];

export const questions: InterviewQ[] = [...partner, ...commercial, ...leadership];
