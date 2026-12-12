import type { Chapter } from '../../types';

/* ------------------------------------------------------------------
   Module 10, chapter 2. The dashboard, its partners and every number
   are FICTIONAL (generated in app/gcp/_widgets/ai-native/data.ts).
   Figures quoted in the investigations were read off that dataset;
   if data.ts changes, re-check them.
------------------------------------------------------------------- */

const D = '2026-12-12';

export const chapter: Chapter = {
  id: 'ai-native/dashboard',
  title: { zh: 'APAC Partner 績效 dashboard （模擬）', en: 'APAC partner performance dashboard (simulated)' },
  summary: {
    zh: '一個用虛構 data 砌嘅 APAC partner scorecard：12 間 partner、7 個市場、6 季。四個指導調查，每個都有真答案；之後驗證五個「AI 建議」，其中兩個係錯嘅，錯嘅原因你可以喺 dashboard 自己搵到。',
    en: 'An APAC partner scorecard built on fictional data: 12 partners, 7 markets, 6 quarters. Four guided investigations, each with a real answer, followed by five "AI recommendations" to validate. Two of them are wrong, for reasons you can find in the dashboard yourself.',
  },
  minutes: 35,
  outcomes: [
    { zh: '由一個 headline 數字（「pipeline 升 40%」）拆到真正嘅原因', en: 'Decompose a headline number ("pipeline up 40%") down to its real cause' },
    { zh: '用效率、樣本大細同產能三樣嘢一齊決定下一筆 partner 投資', en: 'Decide the next partner investment on efficiency, sample size and capacity together' },
    { zh: '喺 dashboard 搵出令 AI 建議失效嘅混淆因素', en: 'Find in the dashboard the confounder that invalidates an AI recommendation' },
    { zh: '用 60 秒向 VP 講清楚：要決定乜、三個數、風險、下一步', en: 'Give a VP a 60-second readout: the decision, three numbers, the risk, the next step' },
  ],
  blocks: [
    { t: 'p', body: {
      zh: '上一章講方法，呢章落手做。下面係一個模擬嘅 APAC partner 績效 dashboard，你當自己係 region partner 主管，啱啱收到 26Q3 嘅數。先自己睇五分鐘，然後跟住四個調查做。每個調查都由一個聽落合理嘅講法開始，結尾係審慎分析員應該得出嘅結論。',
      en: 'The last chapter was method; this one is practice. Below is a simulated APAC partner performance dashboard. You are the regional partner lead and the 26Q3 numbers have just landed. Explore for five minutes, then work through the four investigations. Each starts from a claim that sounds reasonable and ends with the conclusion a careful analyst should reach.' } },
    { t: 'callout', kind: 'illus', title: { zh: '全部係虛構', en: 'All of it is fictional' }, body: {
      zh: '12 間 partner 嘅名、所有金額、conversion rate 同「data 備註」都係作出嚟嘅，用固定種子喺你部機生成，冇 call 任何 model，亦唔代表任何真實公司或者 Google 內部嘅 scorecard。唯一真實嘅背景 event 係曼谷 cloud region 喺 2026 年 1 月啟用 [!fact]。數字嘅生成規則喺 dashboard 最底可以撳開睇。',
      en: 'The 12 partner names, every amount, every conversion rate and the "data notes" are invented, generated on your device from a fixed seed. No model is called and nothing represents a real company or any internal Google scorecard. The one real background event is the Bangkok cloud region going live in January 2026 [!fact]. The generation rules can be opened at the bottom of the dashboard.' } },

    { t: 'h', id: 'read-the-dashboard', text: { zh: '點樣讀呢個 dashboard', en: 'How to read this dashboard' } },
    { t: 'cards', cols: 3, items: [
      { kind: 'analytics', tag: { zh: '第一行', en: 'Top row' }, title: { zh: 'Filter 器', en: 'Filters' }, body: { zh: '市場（全部、ASEAN 或者單一市場）、partner 類型、行業、季度範圍。預設係最近兩季（26Q2–26Q3），每個變化都係對之前等長嘅一段。', en: 'Market (all, ASEAN, or one), partner type, industry and quarter range. The default is the latest two quarters (26Q2–26Q3), and every change is measured against the equal-length period before.' } },
      { kind: 'gov', tag: { zh: '最重要', en: 'Most important' }, title: { zh: 'Data 備註', en: 'Data notes' }, body: { zh: 'KPI 下面嗰格。一個 [[governed-scorecard|governed scorecard]] 會帶住自己嘅[[metric-change-log|變更紀錄]]：定義幾時改過、邊單大 deal、邊個 go-live 延期。大部分人唔睇，所以大部分人會中伏。', en: 'The panel under the KPIs. A [[governed-scorecard]] carries its own [[metric-change-log|change log]]: when a definition changed, which deal is outsized, which go-live slipped. Most people skip it, which is why most people get caught.' } },
      { kind: 'app', tag: { zh: '深入', en: 'Drill-down' }, title: { zh: 'Scorecard 同抽屜', en: 'Scorecard and drawer' }, body: { zh: '表可以按任何一欄排序。撳一間 partner 開抽屜，睇佢六季逐季嘅數。funnel 卡入面可以將 conversion rate 按行業、市場、partner 類型或者新舊拆開。', en: 'The table sorts on any column. Click a partner to open a drawer with its six quarters. In the funnel card you can split conversion by industry, market, partner type or tenure.' } },
    ] },
    { t: 'widget', id: 'ai-native/apac-dashboard', caption: {
      zh: '模擬 data，示意用途 [!illus]。funnel conversion rate 係同期[[flow-ratio|traffic 比率]]，唔係 cohort；認證人數、bench、回覆時間同 CSAT 唔分行業。',
      en: 'Simulated data, for illustration [!illus]. Funnel conversion is a same-period [[flow-ratio]], not a cohort; certified headcount, bench, response time and CSAT are not broken down by industry.' } },

    { t: 'h', id: 'investigation-1', text: { zh: '調查一：ASEAN pipeline 升四成，點解 consumption 幾乎冇郁？', en: 'Investigation 1: ASEAN pipeline is up 40%, so why has consumption barely moved?' } },
    { t: 'p', body: {
      zh: '星期一朝早，有人喺 chat 度話：「ASEAN pipeline +40%，今年穩陣。」你嘅工作係喺 VP 問之前知道呢句說話值幾多。',
      en: 'Monday morning, someone posts in chat: "ASEAN pipeline +40%, the year is safe." Your job is to know what that sentence is worth before the VP asks.' } },
    { t: 'steps', items: [
      { title: { zh: '重現個 headline', en: 'Reproduce the headline' }, body: { zh: '市場揀 **ASEAN**，季度用預設。Pipeline 係 **$473M，+40%**；consumption 係 **$111M，+4%**。兩個數都啱。問題係佢哋點解唔一齊郁。', en: 'Set Market to **ASEAN** and leave the quarters at the default. Pipeline is **$473M, +40%**; consumption is **$111M, +4%**. Both numbers are right. The question is why they do not move together.' } },
      { title: { zh: '將 pipeline 拆開', en: 'Split the pipeline' }, body: { zh: '睇第三格：sourced **+21%**，influenced **+52%**。增長主要嚟自 [[influenced-pipeline|influenced]]。再睇「各市場：pipeline 對 consumption」：印尼嗰條 influenced bar 高到唔合理。', en: 'Look at the third tile: sourced **+21%**, influenced **+52%**. The growth is mostly [[influenced-pipeline|influenced]]. Then look at "Pipeline vs consumption by market": Indonesia\'s influenced bar is implausibly tall.' } },
      { title: { zh: '收窄到一個市場', en: 'Narrow to one market' }, body: { zh: '市場揀**印尼**。Pipeline **+121%**，但 sourced 只係 +11%，go-live 由 11 個**跌**到 8 個。睇 data 備註：有兩條，一條講 26Q2 改咗 influenced 標記規則，一條講 26Q3 入咗一單 US$22.0M 嘅機會，仲喺 Qualified。', en: 'Set Market to **Indonesia**. Pipeline is **+121%**, yet sourced is only +11% and go-lives **fell** from 11 to 8. Read the data notes: two entries, one on an influenced-tagging rule change from 26Q2 and one on a single US$22.0M opportunity that entered in 26Q3 and is still at Qualified.' } },
      { title: { zh: '搵出係邊間 partner', en: 'Find the partner' }, body: { zh: '喺 scorecard 撳 **Brightmoor Consulting**。抽屜入面 influenced pipeline 逐季係：$36.6M（26Q1）→ $68.4M（26Q2）→ $95.3M（26Q3）。Go-live 冇跟住升。', en: 'Click **Brightmoor Consulting** in the scorecard. In the drawer its influenced pipeline by quarter runs $36.6M (26Q1) → $68.4M (26Q2) → $95.3M (26Q3). Go-lives did not follow.' } },
      { title: { zh: '睇真正行先過 consumption 嘅 metric', en: 'Look at what really leads consumption' }, body: { zh: '返去 ASEAN。Go-live **54 對 49**，pilot → production 由 44% 跌到 **36%**。Scorecard 入面 Nusa Data Works 係「有風險 · bench 係 0」。funnel 卡按「新／舊 partner」拆：新 partner 嘅 workshop → pilot 明顯低。', en: 'Go back to ASEAN. Go-lives are **54 against 49**, and pilot → production fell from 44% to **36%**. In the scorecard Nusa Data Works shows "At risk · bench is 0". Split the funnel card by partner tenure: new partners convert far fewer workshops into pilots.' } },
    ] },
    { t: 'callout', kind: 'key', title: { zh: '審慎分析員嘅結論', en: 'What a careful analyst concludes' }, body: {
      zh: '「+40%」冇計錯，但唔係好消息。ASEAN 增加咗嘅 US$135M 入面，**63% 係一間 partner 喺一個市場嘅 influenced pipeline**：一個標記規則改動加一單啱啱入 Qualified 嘅 US$22M。抽走佢，ASEAN pipeline 係 +17%，而呢部分又主要嚟自兩間新 partner 同一間冇 bench 嘅 partner。Consumption 跟 go-live 行，go-live 只係 49 → 54，所以 +4% 係合理嘅。**唔好調高預測**；要做嘅係用舊定義重報印尼 influenced，同埋處理 delivery 產能。',
      en: 'The "+40%" is computed correctly and is not good news. Of the US$135M ASEAN added, **63% is one partner\'s influenced pipeline in one market**: a tagging-rule change plus one US$22M opportunity that has only just reached Qualified. Remove it and ASEAN pipeline is +17%, most of which comes from two new partners and one partner with no bench. Consumption follows go-lives, and go-lives went from 49 to 54, so +4% is what you should expect. **Do not raise the forecast**; restate Indonesian influenced pipeline on the old definition and deal with delivery capacity.' } },

    { t: 'h', id: 'investigation-2', text: { zh: '調查二：下一筆 US$250K 應該投俾邊間 partner？', en: 'Investigation 2: which partner deserves the next US$250K?' } },
    { t: 'p', body: {
      zh: '你有 US$250K 額外嘅 pilot funding。三個「明顯」答案都係陷阱：pipeline 最大嗰間、每個 go-live 成本最低嗰間、pipeline 升得最快嗰間。',
      en: 'You have an extra US$250K of pilot funding. Three "obvious" answers are all traps: the partner with the largest pipeline, the one with the lowest cost per go-live, and the one whose pipeline is growing fastest.' } },
    { t: 'steps', items: [
      { title: { zh: '用最長嘅時間窗', en: 'Use the longest window' }, body: { zh: '撳「重設」，然後將「由」改做 **25Q2**。投資決定要睇六季，唔好睇兩季：樣本大啲，一個延期 go-live 嘅影響細啲。', en: 'Click Reset, then set From to **25Q2**. An investment decision should rest on six quarters, not two: a larger sample, and one slipped go-live matters less.' } },
      { title: { zh: '陷阱一：pipeline 最大', en: 'Trap one: the largest pipeline' }, body: { zh: 'Scorecard 按 Pipeline 排：頭四位全部係 GSI。再睇「每個 go-live 成本」：Brightmoor **$391K**，全區最高，74 個 pilot 得 20 個 go-live，sourced 佔比係最低之一。Pipeline 大唔代表錢用得有效。', en: 'Sort the scorecard by Pipeline: the top four are all GSIs. Now read cost per go-live: Brightmoor is **$391K**, the highest in the region, with 20 go-lives from 74 pilots and one of the lowest sourced shares. A large pipeline does not mean the money works.' } },
      { title: { zh: '陷阱二：成本最低', en: 'Trap two: the lowest cost' }, body: { zh: '睇「投入對成果」卡。Kestrel Agents 每個 go-live **$101K**，全區最低。但佢六季得 **8 個** go-live，bench 得 **1 人**。US$250K 大約等於佢六季總 funding 嘅三成；佢冇人手去做。', en: 'Look at the "Investment vs production wins" card. Kestrel Agents has the lowest cost per go-live at **$101K**. But that rests on **8** go-lives in six quarters and a bench of **1**. US$250K is about 30% of everything it was funded in six quarters, and it has nobody to do the work.' } },
      { title: { zh: '陷阱三：升得最快', en: 'Trap three: the fastest growth' }, body: { zh: '將「由」改返 26Q2 睇最近兩季嘅 Δ。Nusa Data Works pipeline 升 24%，但 bench 係 0，CSAT 3.85，最近兩季 26 個 pilot 得 6 個 go-live。加錢只會增加做唔到嘅 pilot。', en: 'Set From back to 26Q2 to see the latest-two-quarter deltas. Nusa Data Works\' pipeline is up 24%, but bench is 0, CSAT is 3.85 and only 6 of 26 pilots went live in the latest two quarters. More money just adds pilots that cannot be staffed.' } },
      { title: { zh: '搵齊三個條件嘅 partner', en: 'Find the partner that meets all three conditions' }, body: { zh: '條件：效率好、樣本夠大、有產能。六季睇：**Chao Phraya Systems** 每個 go-live $120K，67 個 pilot 有 38 個 go-live （57%），bench **12 人**（全區 region SI 最多），回覆時間 15 小時，CSAT 4.64，最近兩季 sourced pipeline +19%。Harbourline Cloud 幾乎一樣好（$126K，38/70，bench 9），但香港市場增長慢啲。', en: 'The conditions: good efficiency, a large enough sample, and capacity. Over six quarters **Chao Phraya Systems** costs $120K per go-live, took 38 of 67 pilots live (57%), has a bench of **12** (the most of any regional SI), responds in 15 hours, scores CSAT 4.64 and grew sourced pipeline 19% in the latest two quarters. Harbourline Cloud is nearly as good ($126K, 38 of 70, bench of 9) in a slower-growing Hong Kong market.' } },
    ] },
    { t: 'callout', kind: 'key', title: { zh: '審慎分析員嘅結論', en: 'What a careful analyst concludes' }, body: {
      zh: '**Chao Phraya Systems（泰國）**。按佢嘅往績，US$250K 大約換到兩個 production workload（250 ÷ 120）；呢個係用平均成本推算邊際效果，實際可能差啲，所以要講明。Harbourline 係合理嘅第二選擇。可以辯護嘅變化：US$200K 俾 Chao Phraya，US$50K 俾 Kestrel 但要佢先請人。**最重要嘅一點**：唔可以單靠「每個 go-live 成本」排名，要同 go-live 個數同 bench 一齊睇。',
      en: '**Chao Phraya Systems (Thailand).** On its record, US$250K buys roughly two production workloads (250 ÷ 120); that extrapolates average cost to the margin and reality may be worse, so say so. Harbourline is a reasonable second choice. A defensible variant: US$200K to Chao Phraya and US$50K to Kestrel conditional on hiring first. **The main point**: never rank on cost per go-live alone; read it together with the number of go-lives and the bench.' } },

    { t: 'h', id: 'investigation-3', text: { zh: '調查三：Agent 建議 cut Harbourline。驗證佢。', en: 'Investigation 3: the agent recommends cutting Harbourline. Verify it.' } },
    { t: 'p', body: {
      zh: 'Finance 同事轉發咗一個 agent 輸出：「Harbourline Cloud 嘅 pilot → production conversion rate 由 57% 跌到 33%，全區跌幅最大。建議停止新 pilot funding。信心 0.89。」',
      en: 'A finance colleague forwards an agent output: "Harbourline Cloud\'s pilot → production conversion fell from 57% to 33%, the largest drop in the region. Recommend stopping new pilot funding. Confidence 0.89."' } },
    { t: 'steps', items: [
      { title: { zh: '重現 agent 個數', en: 'Reproduce the agent\'s number' }, body: { zh: '「由」同「至」都揀 **26Q3**。Scorecard 入面 Harbourline 嘅 pilot → prod 係 **33%（4/12）**，Δ 係 −17 個百分點。數字啱。', en: 'Set both From and To to **26Q3**. In the scorecard Harbourline\'s pilot → prod is **33% (4/12)**, with a delta of −17 points. The number is right.' } },
      { title: { zh: '睇分母', en: 'Look at the denominator' }, body: { zh: '12 個 pilot。多四個 go-live 就係 8/12 = 67%。一個可以俾四單嘢反轉嘅結論。', en: 'Twelve pilots. Four more go-lives make 8/12 = 67%. This is a conclusion four deals can reverse.' } },
      { title: { zh: '開抽屜睇六季', en: 'Open the drawer and read six quarters' }, body: { zh: '撳 Harbourline。Pilot → prod 逐季：64%、55%、64%、62%、50%、**33%**。每季開始嘅 pilot 一直係 11 至 13 個，冇跌。只有最後一季嘅 go-live 少咗。', en: 'Click Harbourline. Pilot → prod by quarter: 64%, 55%, 64%, 62%, 50%, **33%**. Pilots started per quarter hold at 11 to 13 throughout. Only the last quarter\'s go-lives dropped.' } },
      { title: { zh: '讀 data 備註', en: 'Read the data note' }, body: { zh: '抽屜最底：一間香港虛擬銀行嘅項目（同一份 SOW 之下 4 個 pilot）由 26Q3 延到 26Q4 go-live，等緊監管通知，客戶冇取消。計返呢 4 個：8/12 = **67%**，高過佢自己之前四季嘅 57%。', en: 'At the bottom of the drawer: one Hong Kong virtual-bank programme (4 pilots under one SOW) moved its go-live from 26Q3 to 26Q4 pending a regulatory notification, and the customer has not cancelled. Count those 4 and it is 8/12 = **67%**, above the partner\'s own 57% over the previous four quarters.' } },
      { title: { zh: '睇其他 metric 同問人', en: 'Check the other metrics and ask a human' }, body: { zh: 'CSAT 4.77（資深 partner 最高），consumption +9%，回覆 17 小時。將行業揀做「金融服務」、時間拉返六季：Harbourline 嘅 FSI conversion rate 係 54%（28/52），全區 FSI 合計得 30%；抽走 Harbourline，其餘 partner 只有 23%。佢係全區最識將 FSI pilot 做 go-live 嘅 partner。', en: 'CSAT 4.77 (the highest of the tenured partners), consumption +9%, response in 17 hours. Set Industry to financial services over six quarters: Harbourline converts 54% of FSI pilots (28/52) against 30% for the region; take Harbourline out and the rest manage 23%. It is the partner in the region that best gets FSI pilots live.' } },
    ] },
    { t: 'callout', kind: 'key', title: { zh: '審慎分析員嘅結論', en: 'What a careful analyst concludes' }, body: {
      zh: '**唔好做。** Agent 個數冇錯，但建議係錯嘅：單季[[flow-ratio|traffic 比率]]、12 個 pilot 嘅分母、一個已知嘅延期，而且行動唔可逆。更諷刺嘅係，全區最大嘅 bottleneck 係 FSI 嘅 pilot → production，而 agent 想 cut 嘅正正係解決呢個問題最好嗰間 partner。回覆 finance：「數字啱，結論唔啱，原因係一單 deal 嘅時間。我會喺 26Q4 完結時用滾動四季口徑再睇。」',
      en: '**Do not act.** The agent\'s number is right and its recommendation is wrong: a single-quarter [[flow-ratio]], a denominator of 12 pilots, a known slip, and an irreversible action. The irony is that the region\'s largest bottleneck is pilot → production in FSI, and the agent wants to cut the one partner that solves it best. Reply to finance: "The number is right, the conclusion is not; the cause is the timing of one deal. I will review at the close of 26Q4 on a trailing-four-quarter basis."' } },

    { t: 'h', id: 'investigation-4', text: { zh: '調查四：越南嘅 workshop 錢係咪應該搬去新加坡？', en: 'Investigation 4: should Vietnam\'s workshop money move to Singapore?' } },
    { t: 'steps', items: [
      { title: { zh: '重現比較', en: 'Reproduce the comparison' }, body: { zh: '撳「重設」，將「由」改做 **26Q1**（三季）。funnel 卡按「市場」拆：越南 workshop → pilot 係 **34%（34/99）**，新加坡 **57%（67/118）**。樣本唔細，差距好大。', en: 'Click Reset and set From to **26Q1** (three quarters). Split the funnel card by Market: Vietnam converts **34% (34/99)** of workshops into pilots, Singapore **57% (67/118)**. Not a small sample, and a wide gap.' } },
      { title: { zh: '問：兩邊嘅 partner 係咪同一類？', en: 'Ask: is the partner mix the same?' }, body: { zh: '市場揀**越南**，拆法揀「新／舊 partner」。新 partner **25%（17/68）**，資深 partner **55%（17/31）**。越南有 69% 嘅 workshop 係兩間 26Q1 先加入嘅 partner 做。新加坡一間新 partner 都冇。', en: 'Set Market to **Vietnam** and split by partner tenure. New partners **25% (17/68)**, tenured partners **55% (17/31)**. Sixty-nine per cent of Vietnam\'s workshops were run by two partners onboarded in 26Q1. Singapore has no new partners at all.' } },
      { title: { zh: '搵對照', en: 'Find a control' }, body: { zh: '市場揀**泰國**，同一個拆法：新 partner 23%（3/13），資深 53%。即係新 partner 喺邊度都低，唔關越南事。', en: 'Set Market to **Thailand** with the same split: new partners 23% (3/13), tenured 53%. New partners convert poorly everywhere; it has nothing to do with Vietnam.' } },
      { title: { zh: '睇趨勢', en: 'Look at the trend' }, body: { zh: '開 Mekong Stack 同 Ninefold Labs 嘅抽屜。兩間第一季都係得 workshop、冇 pilot，之後逐季升。佢哋喺學習曲線上面。', en: 'Open the drawers for Mekong Stack and Ninefold Labs. Each ran workshops and no pilots in its first quarter and has improved every quarter since. They are on a learning curve.' } },
    ] },
    { t: 'callout', kind: 'key', title: { zh: '審慎分析員嘅結論', en: 'What a careful analyst concludes' }, body: {
      zh: '**細步做。** 觀察啱一半：越南嘅 workshop 錢的確換到比較少 pilot。但呢個係[[mix-effect|組合效應]]：差距屬於「新 partner」唔屬於「越南」。唔好跨市場搬預算；喺越南入面改規則：新 partner 嘅 workshop 要有具名贊助人同指定 data source 先批，頭兩個 pilot 同資深 partner 合作 delivery，兩季後再睇。',
      en: '**Act small.** The observation is half right: workshop money in Vietnam does buy fewer pilots. But it is a [[mix-effect]]: the gap belongs to new partners, not to Vietnam. Do not move budget between markets. Change the rule inside Vietnam: approve a new partner\'s workshop only with a named sponsor and a named data source, co-deliver its first two pilots with a tenured partner, and review in two quarters.' } },

    { t: 'h', id: 'ai-recommendations', text: { zh: '驗證五個 AI 建議', en: 'Validate five AI recommendations' } },
    { t: 'p', body: {
      zh: '而家調轉嚟做：下面係五個「agent 輸出」，用寫死嘅規則喺同一份 data 上面計出嚟（冇 call model）。逐個做五個檢查，自己落判斷，之後先睇答案。留意每個建議嘅「自稱信心」同最後判斷嘅關係。',
      en: 'Now the other way round. Below are five "agent outputs", computed by fixed rules over the same data (no model is called). Run the five checks on each, commit to your own verdict, then see the answer. Watch how each recommendation\'s stated confidence relates to the final verdict.' } },
    { t: 'widget', id: 'ai-native/ai-recommendations', caption: {
      zh: '模擬 agent 輸出，冇 call 任何 model [!illus]。每個檢查顯示嘅數字都係即場由 data 計出嚟；「partner manager 點講」係虛構嘅。',
      en: 'Simulated agent output; no model is called [!illus]. Every figure shown in a check is computed live from the data; what "the partner manager says" is invented.' } },
    { t: 'details', summary: { zh: '做完先睇：五個建議嘅答案同規律', en: 'Open after you finish: the five answers and the pattern' }, blocks: [
      { t: 'matrix', m: {
        cols: [{ zh: '建議', en: 'Recommendation' }, { zh: '自稱信心', en: 'Stated confidence' }, { zh: '判斷', en: 'Verdict' }, { zh: '決定性嘅檢查', en: 'The check that decides it' }],
        rows: [
          { head: { zh: 'FSI 嘅 pilot → production 係 bottleneck', en: 'FSI pilot → production is the bottleneck' }, cells: ['0.73', { zh: '**照做**', en: '**Act**' }, { zh: '五個都過：248 個 pilot，7 個市場都一樣，可還原。', en: 'All five hold: 248 pilots, true in all 7 markets, reversible.' }] },
          { head: { zh: 'Nusa bench 唔夠', en: 'Nusa is short of bench' }, cells: ['0.79', { zh: '**照做**', en: '**Act**' }, { zh: '自報數字有保留，但三個獨立訊號一致，行動可還原。', en: 'A self-reported number, yet three independent signals agree and the action is reversible.' }] },
          { head: { zh: '越南預算搬去新加坡', en: 'Move Vietnam budget to Singapore' }, cells: ['0.77', { zh: '**細步做**', en: '**Act small**' }, { zh: '混淆因素：新 partner 組合。', en: 'Confounder: the mix of new partners.' }] },
          { head: { zh: 'Cut Harbourline', en: 'Cut Harbourline' }, cells: ['0.89', { zh: '**唔好做**', en: '**Do not act**' }, { zh: '分母同一次性 event：4 個 go-live 延期一季。', en: 'Denominator and a one-off: 4 go-lives slipped a quarter.' }] },
          { head: { zh: '調高 ASEAN 預測', en: 'Raise the ASEAN forecast' }, cells: ['0.95', { zh: '**唔好做**', en: '**Do not act**' }, { zh: '定義：influenced 標記規則改咗。', en: 'Definition: the influenced tagging rule changed.' }] },
        ],
        caption: { zh: '規律：**自稱信心最高嘅兩個係錯嘅**。信心跟差距大細行，而最大嘅差距往往嚟自 data 問題，唔係嚟自現實。另外留意：錯嘅兩個建議，數字本身都冇計錯。[!illus]', en: 'The pattern: **the two with the highest stated confidence are the wrong ones**. Confidence tracks the size of the gap, and the largest gaps tend to come from data problems, not from reality. Note also that in both wrong recommendations the arithmetic itself is correct. [!illus]' },
      } },
    ] },

    { t: 'h', id: 'acting', text: { zh: '判斷練習：照唔照 AI 建議做', en: 'Judgement practice: acting on AI recommendations' } },
    { t: 'scenario', s: {
      id: 'scn:ai-native/forecast', title: { zh: 'VP 想調高 ASEAN 預測', en: 'The VP wants to raise the ASEAN forecast' },
      context: { zh: '星期二。VP 喺 chat 度問你：「Agent 話 ASEAN pipeline +40%。我聽日同全球開會，想將 ASEAN 下半年 consumption 預測調高 15%。你 OK 嗎？」你有一個鐘。', en: 'Tuesday. The VP messages you: "The agent says ASEAN pipeline is +40%. I meet global tomorrow and want to raise the ASEAN second-half consumption forecast by 15%. Are you OK with that?" You have an hour.' },
      facts: [
        { k: { zh: 'ASEAN pipeline', en: 'ASEAN pipeline' }, v: '$338M → $473M (+40%)' },
        { k: { zh: 'ASEAN consumption', en: 'ASEAN consumption' }, v: '+4%' },
        { k: { zh: 'ASEAN go-live', en: 'ASEAN go-lives' }, v: '49 → 54' },
        { k: { zh: '印尼 influenced（Brightmoor）', en: 'Indonesia influenced (Brightmoor)' }, v: '$26.8M → $112M' },
      ],
      steps: [
        { prompt: { zh: '你第一個回覆係乜？', en: 'What is your first reply?' }, options: [
          { label: { zh: '「OK，數字我睇過，冇問題。」', en: '"OK, I have seen the numbers, no objection."' }, score: 0, feedback: { zh: '個數係啱，但你未睇過佢點嚟。預測係向上承諾；兩季後 miss 咗，賠嘅係你同 VP 嘅信用。', en: 'The number is right, but you have not looked at where it comes from. A forecast is a commitment upward; missing it in two quarters costs your credibility and the VP\'s.' } },
          { label: { zh: '「唔好調。俾我 40 分鐘，我話你知呢個 40% 入面有幾多係真。」', en: '"Please hold. Give me 40 minutes and I will tell you how much of that 40% is real."' }, score: 2, feedback: { zh: '啱。清楚講咗立場、俾咗時間、承諾咗一個具體答案。VP 要嘅係可以用嘅結論，唔係「我要研究下」。', en: 'Right. It states a position, sets a time and promises a specific answer. The VP needs a usable conclusion, not "let me look into it".' } },
          { label: { zh: '「Agent 嘅數唔可信，我哋唔應該用 AI 做預測。」', en: '"The agent cannot be trusted; we should not use AI for forecasts."' }, score: 0, feedback: { zh: 'Agent 個數係啱嘅，錯嘅係點樣用佢。一竹篙打一船人，你會失去一個有用嘅工具，亦顯得你唔識用。', en: 'The agent\'s number is correct; the misuse is the problem. Dismissing the tool wholesale loses something useful and makes you look unable to work with it.' } },
          { label: { zh: '「不如調 7%，折衷。」', en: '"Let us split the difference and raise it 7%."' }, score: 1, feedback: { zh: '聽落穩陣，但冇任何分析支持 7%。你只係將一個冇根據嘅數換成另一個。', en: 'It sounds prudent and nothing supports 7%. You have swapped one unfounded number for another.' } },
        ] },
        { prompt: { zh: '你查到：63% 嘅增長嚟自 Brightmoor 喺印尼嘅 influenced pipeline（標記規則改動 + 一單 US$22M 喺 Qualified）。抽走之後係 +17%，而 go-live 只係 49 → 54。你點同 VP 講？', en: 'You find that 63% of the growth is Brightmoor\'s influenced pipeline in Indonesia (a tagging change plus one US$22M deal at Qualified). Without it, growth is +17%, and go-lives went from 49 to 54. What do you tell the VP?' }, options: [
          { label: { zh: '將成個分析（八張圖）send 過去。', en: 'Send the whole analysis, all eight charts.' }, score: 0, feedback: { zh: 'VP 聽日開會，冇時間睇八張圖。你將提煉嘅工作推返俾佢。', en: 'The VP meets tomorrow and has no time for eight charts. You have handed the distilling back.' } },
          { label: { zh: '「建議唔調。三個數：40% 入面 63% 係印尼一個標記改動加一單早期大 deal；抽走之後 +17%；go-live 49 對 54，consumption 跟 go-live 行。風險：如果嗰單 US$22M 下季入到 pilot，我會再提。下一步：星期五前用舊定義重報印尼。」', en: '"Recommend no change. Three numbers: 63% of the 40% is a tagging change in Indonesia plus one early mega-deal; without it, +17%; go-lives 49 against 54, and consumption follows go-lives. Risk: if the US$22M deal reaches pilot next quarter I will come back. Next step: Indonesia restated on the old definition by Friday."' }, score: 2, feedback: { zh: '呢個就係 decision memo 嘅口頭版：建議、三個數、風險、下一步。VP 可以直接攞去開會。', en: 'This is the decision memo spoken aloud: recommendation, three numbers, risk, next step. The VP can take it straight into the meeting.' } },
          { label: { zh: '「數字有啲問題，我哋仲查緊。」', en: '"There are some issues with the data; we are still checking."' }, score: 0, feedback: { zh: '你已經知道答案，但冇講。VP 會自己決定，好大機會照調。', en: 'You already know the answer and did not give it. The VP will decide alone and probably raise it.' } },
          { label: { zh: '「印尼團隊亂咁 tag，個數係假嘅。」', en: '"The Indonesia team tagged carelessly; the number is fake."' }, score: 1, feedback: { zh: '事實部分啱，但歸咎於人而冇證據（規則改動可能係合理決定），又冇俾 VP 一個可以用嘅結論。', en: 'The facts are right, but it blames people without evidence (the rule change may have been a reasonable decision) and gives the VP nothing to use.' } },
        ] },
        { prompt: { zh: '事後，你點樣防止同樣嘅事再發生？', en: 'Afterwards, how do you stop it happening again?' }, options: [
          { label: { zh: '禁止用 agent 做 pipeline 報告。', en: 'Ban the agent from pipeline reporting.' }, score: 0, feedback: { zh: '問題唔喺 agent。人手做嘅報告一樣會將 sourced 同 influenced 加埋。', en: 'The agent is not the problem. A hand-built report adds sourced and influenced together just the same.' } },
          { label: { zh: '提醒大家小心啲。', en: 'Remind everyone to be more careful.' }, score: 0, feedback: { zh: '冇機制嘅提醒，兩個星期就冇人記得。', en: 'A reminder without a mechanism is forgotten in two weeks.' } },
          { label: { zh: '三樣嘢：定義改動一定要入變更紀錄並有生效日期；scorecard 同 agent 預設將 sourced 同 influenced 分開報；agent 嘅 prompt contract 規定先讀變更紀錄。', en: 'Three things: every definition change goes into the change log with an effective date; the scorecard and the agent report sourced and influenced separately by default; the agent\'s prompt contract makes it read the change log first.' }, score: 2, feedback: { zh: '修正放喺系統度，唔係放喺人嘅記性度。呢個就係「governed」嘅意思。', en: 'The fix lives in the system, not in people\'s memory. That is what "governed" means.' } },
          { label: { zh: '叫 data team 改返印尼嘅規則。', en: 'Have the data team reverse the Indonesian rule.' }, score: 1, feedback: { zh: '可能啱，但呢個係業務決定，要先問點解改。而且就算改返，都冇解決「改動冇紀錄」嘅問題。', en: 'Possibly right, but it is a business decision, so first ask why it was changed. And reversing it does not solve the fact that the change went unrecorded.' } },
        ] },
      ],
      debrief: { zh: '三步嘅共通點：**快啲俾立場、用三個數講、將修正放入系統**。分析速度唔係你嘅價值，agent 已經夠快；你嘅價值係知道邊個數唔可以直接用，同埋將結論講到 VP 用得着。', en: 'What the three steps share: **take a position quickly, make the case in three numbers, put the fix into the system**. Speed of analysis is not your value; the agent is fast enough. Your value is knowing which number cannot be used as it stands and stating the conclusion in a form the VP can use.' },
    } },
    { t: 'scenario', s: {
      id: 'scn:ai-native/cut', title: { zh: 'Finance 想 cut 一間 partner', en: 'Finance wants to cut a partner' },
      context: { zh: 'Region finance 主管攞住 agent 嘅輸出嚟搵你：「Harbourline conversion rate 跌咗一半，每個 go-live 成本由 $119K 升到 $210K。我想下季凍結佢嘅 funding，將錢轉俾 Calloway。」佢唔係亂講：佢要對預算負責。', en: 'The regional finance lead brings you an agent output: "Harbourline\'s conversion has halved and cost per go-live went from $119K to $210K. I want to freeze its funding next quarter and move the money to Calloway." This is not unreasonable: finance answers for the budget.' },
      facts: [
        { k: { zh: 'Harbourline 26Q3', en: 'Harbourline 26Q3' }, v: { zh: '12 個 pilot，4 個 go-live（33%）', en: '4 go-lives from 12 pilots (33%)' } },
        { k: { zh: '之前四季', en: 'Previous four quarters' }, v: '27 / 47 (57%)' },
        { k: { zh: 'Calloway 六季', en: 'Calloway, six quarters' }, v: { zh: '33/92（36%），每個 go-live $295K', en: '33 / 92 (36%), $295K per go-live' } },
        { k: { zh: 'Data 備註', en: 'Data note' }, v: { zh: '4 個 pilot 嘅項目延到 26Q4 go-live', en: 'A 4-pilot programme slipped to 26Q4' } },
      ],
      steps: [
        { prompt: { zh: '你第一步做乜？', en: 'What is your first move?' }, options: [
          { label: { zh: '同意：數字清楚，finance 有權決定。', en: 'Agree: the numbers are clear and it is finance\'s call.' }, score: 0, feedback: { zh: '一季、12 個 pilot、有已知延期。而且錢會搬去一間每個 go-live 成本高兩倍有多嘅 partner。', en: 'One quarter, twelve pilots, a known slip. And the money would move to a partner whose cost per go-live is more than double.' } },
          { label: { zh: '即刻反對：「Harbourline 係我哋最好嘅 partner。」', en: 'Object at once: "Harbourline is our best partner."' }, score: 1, feedback: { zh: '結論可能啱，但你用關係去對抗數字，finance 唔會收貨。要用數字答數字。', en: 'Probably the right conclusion, but you are answering a number with a relationship and finance will not accept it. Answer numbers with numbers.' } },
          { label: { zh: '同佢一齊開 scorecard：睇分母、睇六季、睇 data 備註，再打俾 partner manager 確認延期。', en: 'Open the scorecard together: the denominator, six quarters, the data note; then call the partner manager to confirm the slip.' }, score: 2, feedback: { zh: '啱。同 finance 睇同一個來源，十分鐘就見到 4 個 go-live 延期；partner manager 確認客戶冇取消。', en: 'Right. Looking at the same source with finance shows the four slipped go-lives within ten minutes, and the partner manager confirms the customer has not cancelled.' } },
          { label: { zh: '叫 agent 再行一次，睇下結果一唔一樣。', en: 'Run the agent again and see whether it says the same.' }, score: 0, feedback: { zh: '同一條規則、同一份 data，結果一定一樣。重複唔等於驗證。', en: 'Same rule, same data, same result. Repetition is not verification.' } },
        ] },
        { prompt: { zh: 'Finance 接受延期嘅解釋，但話：「咁如果 26Q4 都冇 go-live 呢？我要有個保障。」', en: 'Finance accepts the slip and says: "What if it still has not gone live in 26Q4? I need some protection."' }, options: [
          { label: { zh: '「放心，一定上到。」', en: '"Do not worry, it will go live."' }, score: 0, feedback: { zh: '你保證唔到監管程序。Finance 提出嘅係合理要求。', en: 'You cannot guarantee a regulatory process. Finance is asking something reasonable.' } },
          { label: { zh: '凍結一半 funding 做折衷。', en: 'Freeze half the funding as a compromise.' }, score: 1, feedback: { zh: '仍然係向 partner 發出懲罰訊號，而理據已經唔成立。有更好嘅做法。', en: 'It still sends the partner a punitive signal after the grounds for it have gone. There is a better option.' } },
          { label: { zh: '定一個明確嘅檢查點：26Q4 完結時用滾動四季口徑再睇；如果嗰個項目未 go-live 而且滾動 conversion rate 低過 45%，再傾 funding。而家唔郁。', en: 'Set an explicit checkpoint: review at the close of 26Q4 on a trailing-four-quarter basis; if the programme is not live and trailing conversion is under 45%, reopen the funding question. No change now.' }, score: 2, feedback: { zh: '俾咗 finance 一個客觀嘅觸發條件，又冇破壞 partner 關係。呢個係將「唔可逆嘅決定」換成「可逆嘅檢查點」。', en: 'Finance gets an objective trigger and the partner relationship is intact. You have replaced an irreversible decision with a reversible checkpoint.' } },
          { label: { zh: '要求 Harbourline 寫書面保證。', en: 'Demand a written guarantee from Harbourline.' }, score: 0, feedback: { zh: '延期係客戶同監管嘅時間，唔係 partner 控制到。你會令最好嘅 partner 覺得被懷疑。', en: 'The delay is the customer\'s and the regulator\'s timing, not something the partner controls. You would make your best partner feel distrusted.' } },
        ] },
        { prompt: { zh: '你會點改 agent 條規則？', en: 'How do you change the agent\'s rule?' }, options: [
          { label: { zh: '將門檻由跌 20 個百分點改做 30。', en: 'Raise the threshold from a 20-point drop to 30.' }, score: 0, feedback: { zh: '今次跌咗 24 點，下次可以跌 35。問題唔喺門檻，喺口徑。', en: 'This time it fell 24 points; next time it could be 35. The problem is the basis, not the threshold.' } },
          { label: { zh: '改用滾動四季同 cohort 口徑；先讀變更紀錄；輸出「需要留意」同三條要問 partner manager 嘅問題，唔好輸出「cut」。', en: 'Use trailing-four-quarter and cohort bases; read the change log first; output "needs attention" plus three questions for the partner manager, never "cut".' }, score: 2, feedback: { zh: '口徑穩定咗、一次性 event 攔得住、而唔可逆嘅決定留返俾人。', en: 'A stable basis, one-off events caught, and the irreversible decision left to a human.' } },
          { label: { zh: '熄咗呢條規則。', en: 'Switch the rule off.' }, score: 1, feedback: { zh: '避免咗誤報，但真係有 partner 走下坡嘅時候（例如 Nusa）你都收唔到提示。', en: 'It avoids false alarms, and you lose the signal when a partner really is declining, as Nusa is.' } },
          { label: { zh: '叫 agent 將信心講低啲。', en: 'Tell the agent to state lower confidence.' }, score: 0, feedback: { zh: '改咗語氣，冇改分析。', en: 'That changes the tone, not the analysis.' } },
        ] },
      ],
      debrief: { zh: '留意 finance 喺呢個故事入面唔係敵人：佢嘅問題（「我點知錢用得啱？」）係合理嘅。你嘅工作係俾佢一個**更好嘅保障**（客觀檢查點），而唔係叫佢信你。另外一點：錢本來要搬去嘅 Calloway，每個 go-live 成本係 Harbourline 嘅兩倍有多。永遠要問「同乜嘢比」。', en: 'Notice that finance is not the opponent here: the question "how do I know the money is well spent?" is fair. Your job is to offer **better protection** (an objective checkpoint), not to ask for trust. One more point: Calloway, where the money was to go, costs more than twice as much per go-live as Harbourline. Always ask "compared with what".' },
    } },

    { t: 'h', id: 'readout', text: { zh: '60 秒向 VP 匯報', en: 'The 60-second readout to a VP' } },
    { t: 'p', body: {
      zh: '將四個調查同五個建議收埋做一段說話。format 同上一章嘅 [[decision-memo|decision memo]] 一樣：要決定乜 → 建議 → 三個數 → 風險 → 下一步。自己講一次，計時。',
      en: 'Fold the four investigations and five recommendations into one spoken paragraph. The format is the [[decision-memo]] from the last chapter: decision asked → recommendation → three numbers → risk → next step. Say it aloud once, and time yourself.' } },
    { t: 'say', audience: { zh: '對 APAC VP，季度檢討開場', en: 'To the APAC VP, opening the quarterly review' },
      en: "I need two decisions from you today. First, move six hundred thousand dollars of financial-services workshop budget into production-readiness support for one quarter. Second, put the next two hundred and fifty thousand of pilot funding into Chao Phraya in Thailand. Three numbers. One: financial-services pilots reach production thirty percent of the time, against forty-eight percent everywhere else, and that holds in all seven markets. Two: consumption is up four percent because go-lives are flat at eighty-three, not because pipeline is weak. Three: Chao Phraya takes fifty-seven percent of pilots live at about a hundred and twenty thousand each, and it has twelve people on the bench. The risk: you will hear that ASEAN pipeline is up forty percent. Most of that is a tagging change in Indonesia plus one early twenty-two million dollar deal, so I am not raising the forecast. And I am not cutting Harbourline, whatever the agent says; that was one bank go-live slipping a quarter. Next step: I report cohort conversion at the end of next quarter, and if financial services is not above thirty-five percent, the budget moves back.",
      zh: '今日我需要你做兩個決定。第一，將六十萬美元嘅金融服務 workshop 預算轉做 production-readiness 支援，試一季。第二，下一筆二十五萬美元 pilot funding 投俾泰國嘅 Chao Phraya。三個數。一：金融服務嘅 pilot 得三成上到 production，其他行業係四成八，七個市場都一樣。二：consumption 升百分之四，原因係 go-live 停喺八十三個，唔係 pipeline 弱。三：Chao Phraya 有五成七嘅 pilot go-live，每個大約十二萬，bench 有十二人。風險：你會聽到 ASEAN pipeline 升四成。大部分係印尼改咗標記規則，加一單啱啱入嚟嘅二千二百萬 deal，所以我唔調高預測。另外我唔會 cut Harbourline，無論 agent 點講；嗰個係一間銀行嘅 go-live 遲咗一季。下一步：下季完結我會報 cohort 口徑嘅 conversion rate；如果金融服務過唔到三成五，預算搬返轉頭。' },
    { t: 'callout', kind: 'bridge', title: { zh: '點解 pilot → production 係面試會問嘅位', en: 'Why pilot → production is where interviewers probe' }, body: {
      zh: '模擬 data 嘅 bottleneck 唔係亂揀嘅。Google Cloud partner 66degrees 嘅 CEO 公開講過：「So many customers get stuck in a POC trap.」Accenture 同 Google Cloud 新成立嘅業務部門，四個重點之一就係「bridging pilot to scale」[!fact]。JD 入面「convert pilots into production」講嘅係同一件事。你喺呢章練嘅，就係用 data 搵出卡喺邊同講得出點解。',
      en: 'The bottleneck in the simulated data was not chosen at random. The CEO of Google Cloud partner 66degrees has said publicly: "So many customers get stuck in a POC trap." One of the four focus areas of the new Accenture and Google Cloud business group is "bridging pilot to scale" [!fact]. The JD\'s "convert pilots into production" is the same thing. What you practised here is finding where it sticks, with data, and saying why.' } },

    { t: 'quiz', id: 'quiz:ai-native/dashboard', title: { zh: '小測：dashboard 同 AI 建議', en: 'Quiz: the dashboard and the AI recommendations' }, questions: [
      { q: { zh: 'ASEAN pipeline +40%，consumption +4%。邊個係最好嘅第一步？', en: 'ASEAN pipeline is +40% and consumption +4%. What is the best first step?' },
        options: [{ zh: '調高 consumption 預測', en: 'Raise the consumption forecast' }, { zh: '將 pipeline 拆成 sourced 同 influenced，再睇增長集中喺邊個市場同邊間 partner', en: 'Split pipeline into sourced and influenced, then see which market and partner the growth sits in' }, { zh: '加多啲 workshop funding 追上去', en: 'Add workshop funding to keep pace' }, { zh: '等下一季 data', en: 'Wait for next quarter\'s data' }],
        answer: 1, explain: { zh: '兩個數唔一齊郁，即係其中一個嘅組成變咗。拆開之後見到 63% 嘅增長係一間 partner 喺一個市場嘅 influenced pipeline。', en: 'When two numbers stop moving together, the composition of one has changed. The split shows that 63% of the growth is one partner\'s influenced pipeline in one market.' } },
      { q: { zh: 'Kestrel Agents 每個 go-live 成本全區最低（$101K）。點解佢唔係下一筆 US$250K 嘅最佳選擇？', en: 'Kestrel Agents has the lowest cost per go-live in the region ($101K). Why is it not the best home for the next US$250K?' },
        options: [{ zh: '因為 AI-native 公司唔可靠', en: 'Because AI-native firms are unreliable' }, { zh: '因為個比率只係建基於 8 個 go-live，而且佢 bench 得 1 人，吸收唔到', en: 'Because the ratio rests on only 8 go-lives and its bench is 1, so it cannot absorb the money' }, { zh: '因為佢 CSAT 低', en: 'Because its CSAT is low' }, { zh: '因為佢唔係 GSI', en: 'Because it is not a GSI' }],
        answer: 1, explain: { zh: '細樣本令比率唔穩定，而冇 bench 即係錢落去都冇人做。同 partner 類型無關：佢嘅 CSAT 係 4.5，唔低。', en: 'A small sample makes the ratio unstable, and no bench means the money has nobody to spend it. It has nothing to do with partner type, and its CSAT of 4.5 is not low.' } },
      { q: { zh: 'Harbourline 26Q3 嘅 conversion rate 係 33%（4/12）。邊樣資料最能夠推翻「cut 佢」嘅建議？', en: 'Harbourline\'s 26Q3 conversion is 33% (4/12). Which piece of information most undermines the recommendation to cut it?' },
        options: [{ zh: '佢係香港公司', en: 'It is a Hong Kong company' }, { zh: 'Agent 嘅信心只係 0.89', en: 'The agent\'s confidence is only 0.89' }, { zh: 'Data 備註：一個 4 個 pilot 嘅項目延到下季 go-live，客戶冇取消；計返就係 67%', en: 'The data note: a 4-pilot programme slipped to next quarter and the customer has not cancelled; counted back in, the rate is 67%' }, { zh: '其他 partner 都跌', en: 'Other partners fell too' }],
        answer: 2, explain: { zh: '一個已知嘅一次性 event 解釋晒成個跌幅。信心數字同國籍都唔係證據。', en: 'A known one-off explains the entire drop. Neither the confidence figure nor nationality is evidence.' } },
      { q: { zh: '越南 workshop → pilot 係 34%，新加坡 57%。拆開之後越南資深 partner 係 55%，新 partner 係 25%。正確嘅行動係乜？', en: 'Vietnam converts 34% of workshops into pilots and Singapore 57%. Split, Vietnam\'s tenured partners convert 55% and its new partners 25%. What is the right action?' },
        options: [{ zh: '將越南預算搬去新加坡', en: 'Move Vietnam\'s budget to Singapore' }, { zh: '乜都唔做，因為係統計假象', en: 'Do nothing; it is a statistical artefact' }, { zh: '預算留喺越南，但改新 partner 嘅 workshop 規則，並安排同資深 partner 合作 delivery', en: 'Keep the budget in Vietnam, change the workshop rules for new partners and arrange co-delivery with a tenured partner' }, { zh: '停止喺越南請新 partner', en: 'Stop recruiting new partners in Vietnam' }],
        answer: 2, explain: { zh: '差距係真嘅（新 partner 真係 conversion 得差），所以唔係「乜都唔做」。但槓桿係 partner 年資，唔係市場。', en: 'The gap is real (new partners do convert poorly), so "do nothing" is wrong. But the lever is partner tenure, not the market.' } },
      { q: { zh: '五個模擬建議入面，自稱信心最高嘅兩個（0.89 同 0.95）都係錯嘅。點解？', en: 'Of the five simulated recommendations, the two with the highest stated confidence (0.89 and 0.95) are both wrong. Why?' },
        options: [{ zh: '純粹巧合', en: 'Pure coincidence' }, { zh: '信心跟差距大細行，而最大嘅差距好多時嚟自 data 問題（定義改動、一次性 event），唔係現實', en: 'Confidence tracks the size of the gap, and the largest gaps often come from data problems (a definition change, a one-off), not from reality' }, { zh: '因為 agent 專登講大話', en: 'Because the agent lies on purpose' }, { zh: '因為信心高過 0.85 嘅建議一定係錯', en: 'Because any recommendation above 0.85 is wrong' }],
        answer: 1, explain: { zh: '異常大嘅變化先要懷疑 data。真實世界好少一季之內郁四成。呢個唔係定律，但係一個好有用嘅習慣。', en: 'An unusually large change should first make you suspect the data. The real world rarely moves 40% in a quarter. It is not a law, and it is a very useful habit.' } },
      { q: { zh: 'Nusa Data Works 嘅 bench 係 partner 自己報嘅。你點解仍然可以照「bench 唔夠」嘅建議行動？', en: 'Nusa Data Works\' bench is self-reported by the partner. Why can you still act on the "short of bench" recommendation?' },
        options: [{ zh: '因為自報數字通常都準', en: 'Because self-reported numbers are usually accurate' }, { zh: '因為 agent 信心高', en: 'Because the agent\'s confidence is high' }, { zh: '因為三個唔係自報嘅訊號（回覆時間、CSAT、conversion rate）都指向同一方向，而且要求產能計劃係可逆嘅', en: 'Because three signals that are not self-reported (response time, CSAT, conversion) point the same way, and asking for a capacity plan is reversible' }, { zh: '因為 Nusa 係細公司', en: 'Because Nusa is a small firm' }],
        answer: 2, explain: { zh: '一個弱嘅來源加三個獨立嘅佐證，再加一個可逆嘅行動，就夠做決定。唔使等完美 data。', en: 'One weak source plus three independent corroborations plus a reversible action is enough to decide. You do not wait for perfect data.' } },
      { q: { zh: '向 VP 匯報嗰陣，點解要主動提「ASEAN pipeline +40%」呢個你唔打算用嘅數？', en: 'In the readout to the VP, why raise "ASEAN pipeline +40%", a number you do not intend to use?' },
        options: [{ zh: '顯得你做咗好多功課', en: 'To show how much work you did' }, { zh: '因為 VP 一定會由其他人度聽到；你先講，佢就知道點解唔可以用嚟調預測', en: 'Because the VP will hear it from someone else; if you raise it first, the VP knows why it cannot be used to raise the forecast' }, { zh: '因為好消息要多講', en: 'Because good news deserves airtime' }, { zh: '因為 agent 報咗', en: 'Because the agent reported it' }],
        answer: 1, explain: { zh: '「風險」嗰行唔只講你個建議嘅風險，亦包括 VP 會聽到嘅錯誤講法。先打預防針，佢喺全球會議上就唔會中伏。', en: 'The risk line covers not only the risk in your recommendation but the misleading claims the VP will hear. Raise it first and the VP is not caught out in the global meeting.' } },
    ] },

    { t: 'sources', items: [
      { label: 'Google Cloud press release: new cloud region in Thailand (Bangkok, 21 January 2026)', url: 'https://www.googlecloudpresscorner.com/2026-01-21-Google-Cloud-Launches-New-Cloud-Region-in-Thailand,-Bolstering-its-Commitment-to-Advancing-the-Countrys-AI-Driven-Digital-Economy', date: D },
      { label: 'CRN Asia: Google Cloud partner fund and FDEs (66degrees "POC trap" quote)', url: 'https://www.crnasia.com/news-network/2026/google-cloud-s-750m-partner-bet-scaling-gemini-ai-with-fdes', date: D },
      { label: 'Accenture newsroom: Accenture Gemini Enterprise Business Group (focus area: bridging pilot to scale)', url: 'https://newsroom.accenture.com/news/2026/accenture-and-google-cloud-deepen-partnership-with-formation-of-new-accenture-gemini-enterprise-business-group', date: D },
      { label: 'Google Cloud blog: Introducing Google Cloud Partner Network (competencies: capacity and capability)', url: 'https://cloud.google.com/blog/topics/partners/introducing-google-cloud-partner-network', date: D },
    ] },
  ],
};
