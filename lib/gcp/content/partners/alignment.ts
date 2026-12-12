import type { Chapter } from '../../types';

export const chapter: Chapter = {
  id: 'partners/alignment',
  title: { zh: 'Co-sell 與四方誘因對齊', en: 'Co-sell and aligning four sets of incentives' },
  summary: {
    zh: `JD 後半句係「align partner executives with quota-carrying field sellers」。呢章先講 co-sell 嘅零件（tier、competency、deal registration、sourced 對 influenced、資金），分清楚邊啲係 Google 公開講過、邊啲只係行業慣例；再講核心：Google、Google 嘅 seller、SI partner 同客戶四方各自想要乜，喺邊度一致、喺邊度衝突，同 partner manager 實際用乜嘢機制將佢哋拉埋一齊。`,
    en: `The second half of the JD sentence is “align partner executives with quota-carrying field sellers”. This chapter first covers the parts of co-selling (tiers, competencies, deal registration, sourced versus influenced, funding), separating what Google has made public from what is only industry convention. Then the core: what Google, Google’s seller, the SI partner and the customer each want, where they align, where they conflict, and the mechanisms a partner manager actually uses to pull them together.`,
  },
  minutes: 30,
  outcomes: [
    { zh: '講得出 Google Cloud Partner Network 公開咗嘅結構，同邊啲規則冇公開', en: 'Describe what is public about the Google Cloud Partner Network and which rules are not' },
    { zh: '解釋 partner-sourced 同 partner-influenced 嘅分別，同點解呢個分別會引起行為同爭拗', en: 'Explain partner-sourced versus partner-influenced, and why the distinction drives behaviour and disputes' },
    { zh: '用 seller、partner manager、partner 內部各角色自己嘅量度 metric 去同佢哋傾', en: 'Talk to sellers, partner managers and each partner-side role in terms of what they are measured on' },
    { zh: '畫出四方誘因地圖，指出一個處境入面邊條線衝突、用邊個槓桿', en: 'Draw the four-party incentive map, name the conflicting link in a situation and the lever for it' },
    { zh: '處理三種常見衝突：seller 想直接做、資金申請計劃弱、兩間 partner 爭同一張單', en: 'Handle three common conflicts: a seller going direct, a weak funding request, two partners claiming one deal' },
  ],
  blocks: [
    {
      t: 'p',
      body: {
        zh: `你做過企業 sales，又做過 OpenAI 嘅 partner，所以 co-sell 嘅感覺你有。你未必有嘅係 hyperscaler 內部嗰一面：前線 seller 揹住乜嘢數、partner 團隊同佢哋係乜關係、同點解一個對公司好嘅 partner 決定，個別 seller 可能會抗拒。呢章所有關於「seller 點樣被量度」嘅內容都係行業慣例 [!conv]。**Google 實際嘅 compensation plan 同內部流程冇公開，我亦唔會扮知。**`,
        en: `You have sold to enterprises and run an OpenAI partner business, so you know what co-selling feels like. What you may lack is the inside of a hyperscaler: the number a field seller carries, how the partner team relates to the field, and why an individual seller may resist a partner decision that is good for the company. Everything here about how sellers are measured is industry convention [!conv]. **Google’s actual compensation plan and internal processes are not public, and this chapter does not pretend to know them.**`,
      },
    },

    { t: 'h', id: 'whos-who', text: { zh: '邊個係邊個：Google 嗰邊同 partner 嗰邊', en: 'Who is who: the Google side and the partner side' } },
    {
      t: 'matrix',
      m: {
        cols: [{ zh: '角色', en: 'Role' }, { zh: '做乜', en: 'What they do' }, { zh: '通常點量度 [!conv]', en: 'Usually measured on [!conv]' }, { zh: '佢最想聽到你講乜', en: 'What they most want to hear from you' }],
        rows: [
          { head: { zh: 'Field sales rep／account executive（Google）', en: 'Field sales rep / account executive (Google)' }, cells: [
            { zh: '擁有個 account 同個數。JD 講嘅「quota-carrying field seller」主要就係佢。', en: 'Owns the account and the number. This is chiefly who the JD means by “quota-carrying field seller”.' },
            { zh: '今期 quota 達標、forecast 準確。雲端行業普遍有按 usage 計嘅成分。', en: 'Quota attainment this period and forecast accuracy. Usage-based elements are common across the cloud industry.' },
            { zh: '「呢個 partner 會令 workload 早啲 go-live，而且唔會加你嘅風險。」', en: '“This partner gets the workload live sooner and does not add risk to your deal.”' },
          ] },
          { head: { zh: 'Customer engineer（CE，Google 嘅叫法）', en: 'Customer engineer (CE, Google’s term)' }, cells: [
            { zh: '售前技術負責人：architecture、demo、POC、technical win。', en: 'The technical pre-sales owner: architecture, demos, POCs, the technical win.' },
            { zh: 'Technical win、佢支援嘅 account 嘅成績。', en: 'Technical wins and the results of the accounts supported.' },
            { zh: '「Partner 嘅工程師識做，唔使你幫佢哋補底。」', en: '“The partner’s engineers know what they are doing; you will not have to cover for them.”' },
          ] },
          { head: { zh: 'Specialist seller（data／AI 專家 sales）', en: 'Specialist seller (data / AI)' }, cells: [
            { zh: '跨 account 嘅產品專家，幫 account 團隊贏某一類 workload。', en: 'A product-area expert across accounts who helps account teams win a class of workload.' },
            { zh: '佢嗰個產品範疇嘅數。', en: 'The number for their product area.' },
            { zh: '「呢個 partner 喺你嗰類 workload 有已 go-live 嘅 reference。」', en: '“This partner has live references in your class of workload.”' },
          ] },
          { head: { zh: 'Partner sales manager（PSM）', en: 'Partner sales manager (PSM)' }, cells: [
            { zh: '貼住前線，同 partner 一齊跟進緊嘅機會。', en: 'Field-aligned; works live opportunities with partners.' },
            { zh: '通常揹 partner-attached 嘅數。', en: 'Usually carries a partner-attached number.' },
            { zh: '「呢張單 partner 有人、有日期。」', en: '“The partner has people and dates on this deal.”' },
          ] },
          { head: { zh: 'Partner development manager（PDM）', en: 'Partner development manager (PDM)' }, cells: [
            { zh: '擁有同 partner 嘅關係同 business plan：能力、practice 建設、證書、聯合方案。職銜各公司唔同，有啲將 PSM 同 PDM 合埋。', en: 'Owns the partner relationship and business plan: capability, practice build, certifications, joint offerings. Titles vary; some firms merge PSM and PDM.' },
            { zh: 'Partner 嘅成長：capacity、competency、partner 帶嚟嘅 pipeline。', en: 'The partner’s growth: capacity, competencies, pipeline the partner brings.' },
            { zh: '「我哋嘅 practice 計劃有數、有人名、有時間表。」', en: '“Our practice plan has numbers, names and a timetable.”' },
          ] },
          { head: { zh: 'Alliance lead（partner）', en: 'Alliance lead (partner)' }, cells: [
            { zh: 'Partner 內部負責同 Google 成段關係嘅人。', en: 'The person inside the partner who owns the Google relationship.' },
            { zh: '經呢個 alliance 嘅 bookings、攞到嘅資金、tier。', en: 'Bookings through the alliance, funding earned, tier.' },
            { zh: '「Google 嘅 seller 會主動帶你入呢幾個 account。」', en: '“Google’s sellers will take you into these accounts.”' },
          ] },
          { head: { zh: 'Practice lead（partner）', en: 'Practice lead (partner)' }, cells: [
            { zh: '揸住 Google practice 嘅損益。', en: 'Runs the P&L of the Google practice.' },
            { zh: 'Utilization、margin、人數。', en: 'Utilization, margin, headcount.' },
            { zh: '「呢條 pipeline 兩季內會令你嘅人 billable。」', en: '“This pipeline makes your people billable within two quarters.”' },
          ] },
          { head: { zh: 'Delivery lead（partner）', en: 'Delivery lead (partner)' }, cells: [
            { zh: '對個別項目嘅 delivery 負責。', en: 'Accountable for delivery on individual projects.' },
            { zh: '項目 margin、準時 acceptance、客戶滿意度。', en: 'Project margin, on-time acceptance, client satisfaction.' },
            { zh: '「範圍唔會靜靜雞加大；卡住嗰陣 Google 嘅工程師會幫手。」', en: '“Scope will not grow quietly, and Google’s engineers will help when you are blocked.”' },
          ] },
          { head: { zh: 'Client partner／seller（partner）', en: 'Client partner / seller (partner)' }, cells: [
            { zh: '擁有 partner 同客戶嘅關係。通常唔理係邊朵雲。', en: 'Owns the partner’s relationship with the customer. Usually cloud-neutral.' },
            { zh: '呢個 account 嘅 bookings，邊朵雲都計。', en: 'Bookings on the account, on any cloud.' },
            { zh: '「帶 Google 入去會令你張 SOW 大啲、快啲簽。」', en: '“Bringing Google in makes your SOW larger and faster to sign.”' },
          ] },
        ],
        caption: { zh: '「Align partner executives with quota-carrying field sellers」實際上係將上面兩組人配對：alliance lead 對 PDM、practice lead 對 seller 嘅主管、client partner 對 account executive。每一對都要搵到一個雙方 metric 都郁嘅目標。', en: '“Aligning partner executives with quota-carrying field sellers” in practice means pairing the two groups above: alliance lead with PDM, practice lead with the sellers’ manager, client partner with account executive. Each pair needs a target that moves both sides’ metrics.' },
      },
    },

    { t: 'h', id: 'cosell-mechanics', text: { zh: 'Co-sell 嘅零件：公開嘅同未公開嘅', en: 'The parts of co-selling: what is public and what is not' } },
    {
      t: 'matrix',
      m: {
        cols: [{ zh: '零件', en: 'Part' }, { zh: 'Google 公開咗嘅 [!fact]', en: 'What Google has made public [!fact]' }, { zh: '行內一般做法 [!conv]', en: 'General practice [!conv]' }, { zh: '冇公開', en: 'Not public' }],
        rows: [
          { head: { zh: 'Partner 計劃', en: 'Partner programme' }, cells: [
            { zh: '**Google Cloud Partner Network**（前稱 Partner Advantage），2025 年 12 月 16 日公佈，2026 年第一季正式推出。設計重點：簡單、成果、自動化；由量度計劃工作轉為認可客戶成果。', en: '**Google Cloud Partner Network** (formerly Partner Advantage), announced 16 December 2025 with formal rollout in Q1 2026. Design pillars: simplicity, outcomes, automation; a shift from measuring programme work to recognising customer outcomes.' },
            { zh: '所有 hyperscaler 都有分級 partner 計劃。', en: 'Every hyperscaler runs a tiered partner programme.' },
            { zh: '完整條款喺 partner 入口網站。', en: 'The full terms sit in the partner portal.' },
          ] },
          { head: 'Tiers', cells: [
            { zh: '三級：**Select、Premier、Diamond**；Diamond「intentionally selective」。CRN 報道嘅門檻：Select US$250k partner co-sell ACV；Premier US$2M；Diamond US$20M 加 20 個 partner 實施嘅 workload、30 個 co-sell-influenced 機會、200 張專業證書。呢啲係傳媒報道嘅數字，唔係 Google 網頁上面嘅。', en: 'Three tiers: **Select, Premier, Diamond**; Diamond is “intentionally selective”. Thresholds as reported by CRN: Select US$250k partner co-sell ACV; Premier US$2M; Diamond US$20M plus 20 partner-implemented workloads, 30 co-sell-influenced opportunities and 200 professional certifications. These are press-reported figures, not from a Google page.' },
            { zh: 'Tier 帶嚟招牌、資金資格同 seller 嘅注意力。', en: 'Tier brings a badge, funding eligibility and seller attention.' },
            { zh: '權威門檻；地區同 partner 類型嘅差異。', en: 'The authoritative thresholds; variation by region and partner type.' },
          ] },
          { head: { zh: 'Competency（取代 specialization）', en: 'Competencies (replacing specializations)' }, cells: [
            { zh: '兩個維度：**Capacity**（證書同 sales credential）同 **Capability**（對已驗證成交機會嘅售前售後貢獻）。獨立於 tier；有 Advanced 級。CRN 報道推出時有 21 個：6 個 solution、5 個 product、10 個 industry。追蹤係自動化嘅。', en: 'Two dimensions: **Capacity** (certifications and sales credentials) and **Capability** (pre- and post-sales contribution to validated closed/won opportunities). Earned independently of tier, with an Advanced level. CRN reports 21 at launch: 6 solution, 5 product, 10 industry. Tracking is automated.' },
            { zh: '面試官可能仲用舊詞：Specialization、Expertise、Sell／Service／Build。', en: 'An interviewer may still use the older words: Specialization, Expertise, Sell / Service / Build.' },
            { zh: 'Sell／Service／Build 喺新計劃入面仲係咪正式模式，未能確認。', en: 'Whether Sell / Service / Build survive as formal models in the new programme is unconfirmed.' },
          ] },
          { head: 'Deal registration', cells: [
            { zh: 'Tier 門檻用「partner co-sell ACV」同「co-sell-influenced opportunities」表達（CRN 報道），即係 Google 有記錄 partner 參與嘅機會。', en: 'Tier thresholds are expressed in “partner co-sell ACV” and “co-sell-influenced opportunities” (per CRN), so Google does record the opportunities partners take part in.' },
            { zh: 'Partner 喺 vendor 度登記一個機會去認領佢；可能帶嚟價格保護、獎勵資格同衝突規則。', en: 'A partner records an opportunity with the vendor to claim it; it may bring price protection, incentive eligibility and conflict rules.' },
            { zh: '審批規則、保護期、discount 水平。', en: 'Approval rules, protection windows, discount levels.' },
          ] },
          { head: { zh: 'Sourced 對 influenced', en: 'Sourced vs influenced' }, cells: [
            { zh: 'Competency 嘅 Capability 維度計售前**同**售後貢獻。', en: 'The Capability dimension of a competency counts pre-sales **and** post-sales contribution.' },
            { zh: 'Sourced：partner 搵到個機會。Influenced：機會係 vendor 或者其他人搵到，partner 有實質幫手。', en: 'Sourced: the partner found the opportunity. Influenced: the vendor or someone else found it and the partner materially helped.' },
            { zh: '兩種各自點計 credit 同獎勵。', en: 'How each is credited and rewarded.' },
          ] },
          { head: { zh: 'Marketplace private offer', en: 'Marketplace private offers' }, cells: [
            { zh: '合資格 Marketplace 支出 100% 計入客戶 commit（Professional Services 除外）；Channel Private Offer 計最終價 100%，「up to an allowable 25% cap」；platform 費 1.5–3%。', en: 'Eligible Marketplace spend counts 100% toward the customer’s commit (Professional Services excluded); Channel Private Offers count 100% of the final price “up to an allowable 25% cap”; fees of 1.5–3%.' },
            { zh: 'Private offer 係 ISV 或 channel partner 俾個別客戶嘅議 pricing。', en: 'A private offer is a negotiated price from an ISV or channel partner to one customer.' },
            { zh: '個別客戶 contract 入面個上限點用。', en: 'How a cap applies inside an individual customer’s contract.' },
          ] },
          { head: { zh: '工具', en: 'Tooling' }, cells: [
            { zh: 'Partner Network Hub、Earnings Hub、Statement of Work Analyzer；其後加入 Partner Agent、Agentic Earnings Hub（起草 SOW、按 consumption milestone 產生 claim request）、Earnings Potential Modeler、Partner Finder。', en: 'Partner Network Hub, Earnings Hub, Statement of Work Analyzer; later Partner Agent, Agentic Earnings Hub (drafts SOWs and generates claim requests from consumption milestones), Earnings Potential Modeler and Partner Finder.' },
            { zh: '領取資金通常要交「proof of execution」：已簽 SOW、delivery 物。', en: 'Claiming funds usually needs “proof of execution”: a signed SOW and deliverables.' },
            { zh: 'Claim 嘅證據規則同審批時限。', en: 'Claim evidence rules and approval SLAs.' },
          ] },
        ],
        caption: { zh: '留意一個訊號：Google 公開講 Agentic Earnings Hub 會「按 consumption milestone 產生 claim request」。即係至少有部分 partner 收益係同 usage milestone 掛鈎，方向同下面講嘅「資金跟 production 走」一致。', en: 'One signal worth noting: Google says publicly that the Agentic Earnings Hub “generates claim requests from consumption milestones”. So at least some partner earnings are linked to usage milestones, which points the same way as “funding follows production” below.' },
      },
    },
    {
      t: 'concept',
      c: {
        id: 'sourced-vs-influenced',
        title: { zh: 'Partner-sourced 對 partner-influenced', en: 'Partner-sourced vs partner-influenced' },
        en: 'Partner-sourced vs partner-influenced revenue',
        oneLine: { zh: 'Sourced：partner 搵到個機會。Influenced：機會係人哋搵，partner 幫手贏或者 delivery。點計 credit 會改變所有人嘅行為。', en: 'Sourced: the partner found the opportunity. Influenced: someone else found it and the partner helped win or deliver it. How credit is counted changes everyone’s behaviour.' },
        plain: {
          zh: `行內通用定義 [!conv]：
- **Partner-sourced**：partner 發現需求、帶入嚟、通常經 deal registration 記錄。
- **Partner-influenced**：vendor 嘅 seller（或者另一間 partner）搵到，partner 喺售前（workshop、POC、方案）或者售後（實施、採用）有實質貢獻。
- **Co-sell**：vendor 嘅 seller 同 partner 一齊做同一個機會，各自賣自己嗰部分。**Resell**：partner 做 vendor 產品嘅 contract 同出賬方。

Google 實際點樣界定同計算呢兩種 credit，冇公開。`,
          en: `The common definitions [!conv]:
- **Partner-sourced**: the partner found the need, brought it in, and usually recorded it through deal registration.
- **Partner-influenced**: the vendor’s seller (or another partner) found it, and the partner contributed materially pre-sale (workshop, POC, solution) or post-sale (implementation, adoption).
- **Co-sell**: the vendor’s seller and the partner work one opportunity together, each selling its own part. **Resell**: the partner is the contracting and billing party for the vendor’s product.

How Google actually defines and counts the two kinds of credit is not public.`,
        },
        analogy: {
          zh: `足球嘅入球同助攻。唔啱嘅地方：足球有記分牌，邊個入球冇爭議。Co-sell 入面「邊個搵到」好多時真係講唔清，因為客戶同時同幾間公司傾過。`,
          en: `A goal and an assist in football. Where it breaks: football has a scoreboard and no one disputes who scored. In co-selling “who found it” is often truly unclear, because the customer has been talking to several firms at once.`,
        },
        bridge: {
          zh: `即係 marketing attribution：first-touch 對 multi-touch。你用 first-touch，啲 channel 就爭住搶第一下接觸；你用 last-touch，就爭住喺成交前出現。歸因規則一改，行為跟住改。`,
          en: `It is marketing attribution: first-touch versus multi-touch. Reward first touch and channels race to touch first; reward last touch and they crowd in just before the close. Change the attribution rule and behaviour follows.`,
        },
        flow: {
          title: { zh: '兩條路去到同一張單', en: 'Two routes to the same deal' },
          cols: [
            { label: { zh: '邊個發現', en: 'Who finds it' }, nodes: [
              { id: 'pf', label: { zh: 'Partner 發現需求', en: 'Partner finds the need' }, kind: 'source' },
              { id: 'gf', label: { zh: 'Google seller 發現', en: 'Google seller finds it' }, kind: 'source' },
            ] },
            { label: { zh: '記錄', en: 'Record' }, nodes: [
              { id: 'reg', label: 'Deal registration', kind: 'gov', note: { zh: '[!conv] 登記日期係之後有爭拗嗰陣最硬嘅證據。Google 嘅審批同保護規則冇公開。', en: '[!conv] The registration date is the hardest evidence if a dispute follows. Google’s approval and protection rules are not public.' } },
              { id: 'inv', label: { zh: '邀請 partner', en: 'Partner invited' }, kind: 'gov' },
            ] },
            { label: { zh: '一齊做', en: 'Work it together' }, nodes: [{ id: 'co', label: 'Co-sell', sub: { zh: 'workshop · POC · 方案', en: 'workshop · POC · solution' }, kind: 'transform' }] },
            { label: { zh: '成交同 delivery', en: 'Close and deliver' }, nodes: [{ id: 'won', label: 'Closed-won', sub: { zh: '之後上 production', en: 'then production' }, kind: 'app' }] },
            { label: 'Credit', nodes: [
              { id: 's', label: 'Sourced', kind: 'analytics', note: { zh: '獎勵「帶新生意入嚟」。', en: 'Rewards bringing in new business.' } },
              { id: 'i', label: 'Influenced', kind: 'analytics', note: { zh: '獎勵「幫手贏同令佢 go-live」。', en: 'Rewards helping to win and getting it live.' } },
            ] },
          ],
          edges: [
            { from: 'pf', to: 'reg' }, { from: 'gf', to: 'inv' }, { from: 'reg', to: 'co' }, { from: 'inv', to: 'co' }, { from: 'co', to: 'won', animated: true },
            { from: 'won', to: 's' }, { from: 'won', to: 'i', dashed: true },
          ],
        },
        example: {
          zh: `[!illus] 一間 region 銀行想做客戶 data platform。Boutique A 三個月前同 data 主管做咗 workshop 並登記咗機會。之後 Google 嘅 account executive 同 CFO 傾到一張大好多嘅 commit，並拉咗 GSI B 入嚟做 programme。A 話係佢 sourced；B 話冇佢張單唔會咁大；AE 話 CFO 係佢自己嘅關係。三個人講嘅都係真嘅。`,
          en: `[!illus] A regional bank wants a customer-data platform. Boutique A ran a workshop with the head of data three months ago and registered the opportunity. Later Google’s account executive reached the CFO, grew it into a much larger commit, and brought in GSI B to run the programme. A says it sourced the deal; B says it would not be this large without them; the AE says the CFO is his own relationship. All three are telling the truth.`,
        },
        why: {
          zh: `呢個分別驅動行為：
- **淨係獎 sourced**：partner 會乜都搶先登記、唔肯幫 seller 自己搵到嘅單、收埋同其他 vendor 傾緊嘅機會。
- **Influenced 同 sourced 一樣獎**：partner 會喺張單就嚟贏嗰陣先貼上去攞 credit（drive-by attach）。
- **爭拗**通常關於三樣：時間（邊個先）、證據（做咗乜）、同兩間 partner 之間點分。

所以好嘅設計會分開獎，而且將獎勵同「上咗 production」掛鈎，唔止同「簽咗」掛鈎。`,
          en: `The distinction drives behaviour:
- **Reward only sourced**: partners register everything early, decline to help on deals the seller found, and hide opportunities they are also discussing with other vendors.
- **Reward influenced the same as sourced**: partners attach themselves to a deal just before it closes to collect credit (drive-by attach).
- **Disputes** are usually about three things: timing (who was first), evidence (what was done), and the split between two partners.

A good design rewards the two separately and ties reward to “in production”, not only to “signed”.`,
        },
        relates: [
          { label: 'Deal registration', note: { zh: 'Sourced 聲稱嘅證據。', en: 'The evidence behind a sourced claim.' } },
          { label: 'Competency', note: { zh: 'Capability 維度計售前同售後貢獻。', en: 'Its Capability dimension counts pre- and post-sales contribution.' } },
          { label: { zh: '兩間 partner 爭同一張單', en: 'Two partners, one deal' }, note: { zh: '本章第三個情境題。', en: 'The third scenario in this chapter.' } },
        ],
        misconceptions: [
          { wrong: { zh: 'Influenced 係安慰獎。', en: 'Influenced is the consolation prize.' }, right: { zh: '據 CRN 報道，Diamond 門檻本身就計「co-sell-influenced opportunities」同 partner 實施嘅 workload。對 Google 嚟講，令 workload go-live 嘅 partner 同帶單嚟嘅一樣重要。', en: 'As CRN reports it, the Diamond threshold itself counts “co-sell-influenced opportunities” and partner-implemented workloads. To Google, the partner that gets a workload live matters as much as the one that brings the deal.' } },
          { wrong: { zh: '登記咗即係獨家。', en: 'Registration means exclusivity.' }, right: { zh: '行內做法各有不同，Google 嘅規則冇公開。唔好向 partner 承諾你控制唔到嘅保護。', en: 'Practice varies across the industry and Google’s rules are not public. Do not promise a partner protection you do not control.' } },
          { wrong: { zh: 'Credit 爭拗係因為有人貪心。', en: 'Credit disputes happen because someone is greedy.' }, right: { zh: '多數係量度設計嘅問題：每個人都按自己嘅 metric 理性行事。解決方法係事前講好 rules of engagement，唔係事後講道德。', en: 'Mostly they are a measurement-design problem: each person is acting rationally on their own metric. The fix is rules of engagement agreed beforehand, not moral argument afterwards.' } },
        ],
        levels: {
          l100: { zh: 'Sourced 係 partner 帶單嚟；influenced 係 partner 幫手贏或者 delivery。兩樣都有價值，但要分開計。', en: 'Sourced means the partner brought the deal; influenced means it helped win or deliver it. Both are valuable and should be counted separately.' },
          l200: { zh: '歸因規則決定行為：獎 sourced 鼓勵搶登記，獎 influenced 鼓勵臨尾貼單。Deal registration 係用嚟減少爭拗嘅時間戳。', en: 'The attribution rule sets behaviour: rewarding sourced encourages a race to register, rewarding influenced encourages late attachment. Deal registration is the timestamp that reduces disputes.' },
          l300: { zh: `實務上最難嘅係多方情況：一間 boutique sourced、一間 GSI prime、一間 ISV 經 Marketplace 賣軟件，全部都想喺同一張單度攞到認可。要事前寫低：邊個係 contract 方、邊個做邊部分、每一方嘅貢獻點樣記錄。Google 公開嘅方向係自動化追蹤，每次成功嘅客戶 engagement 會計入所有合資格嘅 tier 同 competency [!fact]；但逐張單嘅 credit 規則冇公開。`, en: `The hardest cases in practice are multi-party: a boutique sourced it, a GSI is prime, and an ISV sells software through Marketplace, all wanting recognition on one deal. Write down beforehand who contracts, who does which part, and how each party’s contribution is recorded. Google’s stated direction is automated tracking, with each successful customer engagement counting toward every eligible tier and competency [!fact]; the deal-by-deal credit rules are not public.` },
        },
        money: {
          google: { zh: 'Sourced 帶嚟 Google 自己掂唔到嘅新需求；influenced 令已有嘅機會贏得到、上得到線。', en: 'Sourced brings demand Google could not reach itself; influenced gets existing opportunities won and live.' },
          partner: { zh: 'Credit 影響 tier、competency 同資金資格，所以 partner 會為佢爭。', en: 'Credit affects tier, competencies and funding eligibility, which is why partners fight for it.' },
        },
        say: `Sourced means the partner brought us demand we wouldn't have found. Influenced means they helped us win it or get it into production. I want both recognised, separately, and I want the rules agreed before the deal, because every credit dispute I've seen was really a measurement problem.`,
        check: {
          q: { zh: '一個 partner 計劃淨係獎 sourced。最可能出現乜嘢副作用？', en: 'A partner programme rewards only sourced revenue. What side effect is most likely?' },
          options: [
            { zh: 'Partner 會投資更多喺 delivery quality', en: 'Partners invest more in delivery quality' },
            { zh: 'Partner 搶住登記，但對 seller 搵到嘅單同 go-live 之後嘅採用唔上心', en: 'Partners race to register, and lose interest in seller-found deals and in adoption after go-live' },
            { zh: 'Partner 會減少登記', en: 'Partners register less' },
            { zh: '冇副作用', en: 'No side effect' },
          ],
          answer: 1,
          explain: { zh: '人會做有獎嘅嘢。如果 delivery 同採用冇認可，partner 嘅人手就會放去搵新單，而唔係令已簽嘅單 go-live。對一間靠 consumption 嘅公司嚟講，呢個係錯嘅誘因。', en: 'People do what is rewarded. If delivery and adoption earn no recognition, partner effort goes to finding new deals rather than getting signed ones live. For a company that lives on consumption, that is the wrong incentive.' },
        },
      },
    },
    {
      t: 'cards', cols: 2,
      items: [
        { title: 'Deal Acceleration Funds (DAF)', tag: { zh: '有文件', en: 'Documented' }, kind: 'ingest', body: { zh: '[!fact] Google 公開講嘅用途：funding assessment、workshop 同 proof of concept。即係售前。', en: '[!fact] Stated use: funding assessments, workshops and proofs of concept. That is, pre-sale.' } },
        { title: 'Partner Services Funds (PSF)', tag: { zh: '有文件', en: 'Documented' }, kind: 'transform', body: { zh: '[!fact] funding partner delivery 嘅服務，例如 cloud foundation 同 migration 計劃。「Consumption Packs」係預先批准嘅範本，有預設資金水平（2022 年 4 月推出時有九個）。', en: '[!fact] Funds partner-delivered services such as cloud foundations and migration plans. “Consumption Packs” are pre-approved templates with pre-set funding levels (nine at launch in April 2022).' } },
        { title: { zh: 'US$750M agentic AI partner 基金', en: 'US$750M partner fund for agentic AI' }, tag: { zh: '有文件', en: 'Documented' }, kind: 'ai', body: { zh: '[!fact] 2026 年 4 月 22 日公佈。涵蓋：俾 ISV 起 agent 嘅實戰支援、Google FDE 同大型 SI 合作、俾 services partner 嘅 deployment 同 usage 獎勵、培訓同 workshop。冇公開分配比例。', en: '[!fact] Announced 22 April 2026. It covers hands-on support for ISVs building agents, Google FDEs working with major SIs, deployment and usage incentives for services partners, and training and workshops. No allocation breakdown is public.' } },
        { title: 'Gemini Enterprise Transformation (GET) program', tag: { zh: '有文件', en: 'Documented' }, kind: 'app', body: { zh: '[!fact] 據 CRN Asia：partner 報名攞培訓同資源；資金 reservation 俾 presales、方案開發、POC 同 MVP；Google 期望 partner 建立 sales 同 FDE capacity 同考 AI 證書。', en: '[!fact] Per CRN Asia: partners enrol for training and resources; funding is earmarked for presales, solution development, POCs and MVPs; Google expects partners to build sales and FDE capacity and earn AI certifications.' } },
        { title: { zh: '冇公開嘅嘢', en: 'What is not public' }, tag: { zh: '唔好估', en: 'Do not guess' }, kind: 'neutral', body: { zh: '資金比例、每張單嘅上限、審批準則同時限、claim 要乜證據；deal registration 規則；sourced／influenced 嘅 credit；seller 嘅 compensation。面試被問到，講你知嘅機制，再講明細節喺 partner 入口網站、你未見過。', en: 'Funding percentages, caps per deal, approval criteria and timing, claim evidence; deal-registration rules; sourced and influenced credit; seller compensation. If asked in an interview, give the mechanism you know and say the detail lives in the partner portal, which you have not seen.' } },
        { title: { zh: '三間 hyperscaler 嘅共通點', en: 'What all three hyperscalers share' }, tag: { zh: '行業慣例', en: 'Convention' }, kind: 'gov', body: { zh: '[!conv] 三間都 funding partner 嘅售前同早期 delivery （assessment、POC、migration），因為 consumption 會跟住嚟；三間都冇公開資金比例、審批準則同 seller 嘅 compensation 規則。AWS 有 Migration Acceleration Program（MAP），公開頁面冇列金額；Microsoft 亦有同類計劃。細節同樣要睇各自嘅 partner 入口。', en: '[!conv] All three fund the partner’s pre-sales and early delivery (assessment, POC, migration) because consumption follows; none publishes funding percentages, approval criteria or seller compensation rules. AWS has the Migration Acceleration Program (MAP), with no amounts on its public page; Microsoft runs comparable programmes. The details likewise sit in their partner portals.' } },
      ],
    },

    { t: 'h', id: 'field-sellers', text: { zh: 'Quota-carrying field seller 點樣諗嘢', en: 'How a quota-carrying field seller thinks' } },
    {
      t: 'concept',
      c: {
        id: 'consumption-based-compensation',
        title: { zh: 'Consumption-based compensation（按 usage 計酬）', en: 'Consumption-based compensation' },
        en: 'Consumption-based compensation',
        oneLine: { zh: 'Seller 嘅回報同已確認嘅 usage （或者 usage 增長）掛鈎，唔止同簽約掛鈎。', en: 'The seller is rewarded on recognised usage, or its growth, and not only on the signature.' },
        plain: {
          zh: `呢個係雲端行業公開討論過嘅做法 [!conv]；任何一間公司嘅計劃細節都冇公開，**包括 Google**。以下係呢種設計「通常」帶嚟嘅行為，唔係 Google 嘅事實：
- Seller 關心 go-live 日期同 ramp，唔止關心簽約日期。
- 一張簽咗但冇人用嘅 commit 對佢價值有限，甚至係負擔。
- 佢對 forecast 準確度好敏感：usage 唔似簽約，唔可以靠最後一星期衝出嚟。
- 喺今期令 usage 下跌嘅嘢（例如成本優化、項目延誤）會直接傷到佢。
- 佢仍然係按期計：長線好處佢明，但佢個數係今期嘅。`,
          en: `This is a practice discussed publicly across the cloud industry [!conv]; no company’s plan detail is public, **Google’s included**. What follows is the behaviour this kind of design usually produces, not a fact about Google:
- The seller cares about the go-live date and the ramp, not only the signing date.
- A commit that is signed but unused is of limited value to them, even a liability.
- They are sensitive to forecast accuracy: unlike a signature, usage cannot be pulled in during the last week.
- Anything that lowers usage this period (cost optimisation, a project delay) hurts them directly.
- They are still measured by period: they understand the long-term benefit, but the number is this period’s.`,
        },
        analogy: {
          zh: `佣金按水錶讀數計，唔係按鋪咗幾粗嘅喉計。唔啱嘅地方：seller 自己擰唔到個水喉。令 usage 出現嘅係 delivery，而 delivery 多數喺 partner 手上。呢個正正係 seller 需要 partner、同時又對 partner 冇安全感嘅原因。`,
          en: `Commission on the meter reading, not on the size of the pipe installed. Where it breaks: the seller cannot turn the tap. Delivery is what makes usage appear, and delivery is mostly in the partner’s hands. That is exactly why a seller needs partners and is uneasy about them at the same time.`,
        },
        bridge: {
          zh: `你做 OpenAI partner 嗰陣見過：按 token 收費嘅生意，簽咗 enterprise contract 唔等於有收入，要客戶嘅 app 真係 go-live、有 traffic 先有。你當時點樣追客戶 go-live，呢度嘅 seller 就係點樣諗。`,
          en: `You saw this running an OpenAI partner business: with per-token pricing, a signed enterprise contract is not revenue until the customer’s app is live and has traffic. The way you chased customers to go live then is how the seller thinks here.`,
        },
        flow: {
          title: { zh: '按簽約計同按 usage 計，seller 喺邊度得到回報', en: 'Where the seller is rewarded: on signature versus on usage' },
          cols: [
            { label: { zh: '簽約', en: 'Sign' }, nodes: [{ id: 'c', label: 'Commit', sub: { zh: '簽名', en: 'signature' }, kind: 'gov', note: { zh: '按簽約計酬：回報喺呢度發生，之後嘅事同 seller 關係細。', en: 'Paid on bookings: the reward happens here, and what follows matters little to the seller.' } }] },
            { label: { zh: 'Delivery', en: 'Deliver' }, nodes: [{ id: 'd', label: { zh: 'Partner delivery', en: 'Partner delivery' }, sub: 'SOW · FDE', kind: 'transform', note: { zh: 'Seller 控制唔到呢一段，但佢個數靠呢一段。', en: 'The seller does not control this stretch, yet their number depends on it.' } }] },
            { label: { zh: 'Go-live', en: 'Go live' }, nodes: [{ id: 'g', label: 'Production', kind: 'app' }] },
            { label: { zh: 'Usage', en: 'Usage' }, nodes: [{ id: 'u', label: 'Consumption', sub: { zh: '逐月爬升', en: 'ramps monthly' }, kind: 'store', note: { zh: '按 usage 計酬：回報喺呢度逐月發生。go-live 每遲一個月，今年個數就少一個月。', en: 'Paid on usage: the reward accrues here month by month. Each month go-live slips is a month missing from this year’s number.' } }] },
          ],
          edges: [{ from: 'c', to: 'd' }, { from: 'd', to: 'g', animated: true }, { from: 'g', to: 'u', animated: true }],
          caption: { zh: '[!conv] 行業慣例示意圖，唔係任何公司嘅實際計劃。', en: '[!conv] An illustration of industry convention, not any company’s actual plan.' },
        },
        example: {
          zh: `[!illus] 用上一章 consumption 計算機嘅預設值：第 6 個月 go-live，第一年 consumption 係 $435,000；遲到第 9 個月，第一年變 $210,000，少咗一半有多。同一張 commit、同一個客戶。如果 seller 今年嘅量度同 usage 有關，partner 嘅 delivery 速度就係佢今年最大嘅變數。`,
          en: `[!illus] On the defaults in the previous chapter’s consumption calculator: with go-live in month 6, year-one consumption is $435,000; slip to month 9 and it is $210,000, less than half. Same commit, same customer. If the seller’s year is measured on usage, the partner’s delivery speed is the largest variable in it.`,
        },
        why: {
          zh: `呢個係同 seller 講 partner 價值嘅入口。唔好講「partner ecosystem 好重要」，要講「呢個 partner 有人、有 MSA、八星期可以 go-live，即係你今年多幾個月 usage」。調返轉，你亦要預咗 seller 會抗拒乜：加長時間嘅大 scope、今期做嘅成本優化、同一個可能帶另一朵雲入嚟嘅 partner。`,
          en: `This is the way in when explaining a partner’s value to a seller. Do not say “the ecosystem matters”; say “this partner has people, an MSA and can be live in eight weeks, which is several more months of usage in your year”. In reverse, expect what the seller will resist: a large scope that adds time, cost optimisation done this period, and a partner who might bring another cloud in.`,
        },
        relates: [
          { label: 'Commit', note: { zh: '簽咗嘅承諾；同實際 usage 之間有 ramp 嘅差距。', en: 'The signed commitment; the ramp separates it from actual usage.' }, href: '/gcp/partners/calculators/' },
          { label: { zh: 'Partner-attached 嘅數', en: 'The partner-attached number' }, note: { zh: 'PSM 通常揹嘅 metric，將 partner 團隊同前線綁埋。[!conv]', en: 'The metric a PSM usually carries, tying the partner team to the field. [!conv]' } },
          { label: 'Forecast', note: { zh: 'Usage forecast 要靠 delivery 計劃，所以 seller 需要 partner 嘅日期。', en: 'A usage forecast rests on the delivery plan, so the seller needs the partner’s dates.' } },
        ],
        misconceptions: [
          { wrong: { zh: 'Seller 淨係想簽單。', en: 'Sellers only care about closing.' }, right: { zh: '喺有 usage 成分嘅量度之下，簽咗但唔用嘅單幫唔到佢幾多。佢關心 go-live，只係冇工具自己去推。', en: 'Where usage is part of the measure, a deal signed but unused does little for them. They care about go-live; they just lack the means to drive it themselves.' } },
          { wrong: { zh: '按 usage 計，seller 就會長線思考。', en: 'Usage-based pay makes sellers think long-term.' }, right: { zh: '佢仍然係按期量度。usage 計酬將注意力由「簽約日」移去「go-live 日」，但冇移去三年後。', en: 'They are still measured by period. Usage-based pay moves attention from the signing date to the go-live date, not to three years out.' } },
          { wrong: { zh: '我知道 Google 點樣出糧俾 seller。', en: 'I know how Google pays its sellers.' }, right: { zh: '冇公開。面試講「喺按 usage 量度嘅環境，通常會⋯⋯」，唔好講「Google 嘅 seller 係⋯⋯」。', en: 'It is not public. In an interview say “where sellers are measured on usage, typically…”, not “Google’s sellers are…”.' } },
        ],
        levels: {
          l100: { zh: '如果 seller 嘅回報跟 usage 走，佢最關心嘅就係 workload 幾時 go-live。', en: 'If a seller’s reward follows usage, what they care about most is when the workload goes live.' },
          l200: { zh: 'Usage 計酬令 seller 依賴 delivery，而 delivery 喺 partner 手上。所以 partner manager 嘅價值，係將 partner 嘅 delivery 計劃變成 seller 信得過嘅日期。', en: 'Usage-based pay makes the seller depend on delivery, and delivery is in the partner’s hands. A partner manager’s value is turning the partner’s delivery plan into dates the seller can trust.' },
          l300: { zh: `張力位：(1) 成本優化同 workload 整合令 usage 跌；(2) commit 簽得太大，之後用唔夠；(3) partner 嘅 T&M 誘因係拉長，seller 嘅誘因係縮短；(4) 期末。處理方法係將 delivery milestone 放入 forecast 對話：邊個 workload、邊個 partner、邊日 go-live、go-live 後頭三個月預計 usage。咁樣 seller 嘅 forecast 同 partner 嘅項目計劃就係同一份文件。`, en: `The points of tension: (1) cost optimisation and workload consolidation lower usage; (2) an oversized commit is later under-consumed; (3) a T&M partner is rewarded for stretching while the seller is rewarded for shortening; (4) period-end. The way through is to bring delivery milestones into the forecast conversation: which workload, which partner, which go-live date, expected usage in the first three months live. Then the seller’s forecast and the partner’s project plan are the same document.` },
        },
        money: {
          google: { zh: 'Google 嘅收入喺 usage 發生時確認；按 usage 量度 seller，係令前線同公司收入方式一致。', en: 'Google’s revenue is recognised as usage occurs; measuring sellers on usage lines the field up with how the company earns.' },
          partner: { zh: '明白呢點嘅 partner 會拎「go-live 日期」去同 seller 傾，而唔係拎「我哋有幾多證書」。', en: 'A partner who understands this brings a go-live date to the seller, not a count of certifications.' },
        },
        say: `I don't know the details of Google's compensation plan and I wouldn't guess. But wherever sellers are measured on consumption, the partner conversation changes: the question is no longer who gets the deal, it's who gets the workload live soonest.`,
        check: {
          q: { zh: '一個按 usage 量度嘅 seller，手上有一個簽咗 commit 但 pilot 停滯嘅客戶。邊個 partner 建議對佢最有吸引力？', en: 'A seller measured on usage has a customer with a signed commit and a stalled pilot. Which partner proposal appeals to them most?' },
          options: [
            { zh: '九個月嘅 data platform 重整項目', en: 'A nine-month data-platform re-foundation programme' },
            { zh: '十星期、範圍固定、有 go-live 日期嘅 production sprint', en: 'A ten-week, fixed-scope production sprint with a go-live date' },
            { zh: '雲端成本優化 review', en: 'A cloud cost-optimisation review' },
            { zh: '一系列高層 AI workshop', en: 'A series of executive AI workshops' },
          ],
          answer: 1,
          explain: { zh: '佢要嘅係一個可以放入 forecast 嘅 go-live 日期。九個月項目推遲 usage，優化減少 usage，workshop 冇 usage。', en: 'They want a go-live date that can go into the forecast. The nine-month programme delays usage, optimisation reduces it, and workshops produce none.' },
        },
      },
    },

    { t: 'h', id: 'four-party-map', text: { zh: '四方誘因地圖', en: 'The four-party incentive map' } },
    {
      t: 'p',
      body: {
        zh: `成章嘅核心。四方各自有一套量度同一個時間尺度。呢個地圖係一個教學 model [!conv]，用嚟幫你喺任何處境快速問三條問題：邊個想要乜？邊兩方而家係拉緊？我有邊個槓桿？揀唔同處境，睇邊條線變紅。`,
        en: `This is the centre of the chapter. Each of the four parties has its own measures and its own time horizon. The map is a teaching model [!conv] for asking three questions quickly in any situation: who wants what, which two parties are pulling against each other right now, and which lever do I have? Pick different situations and watch which links turn to conflict.`,
      },
    },
    { t: 'widget', id: 'partners/incentive-map' },
    {
      t: 'matrix',
      m: {
        title: { zh: '四方：量度、時間尺度、最驚乜', en: 'The four parties: measures, horizon, biggest fear' },
        cols: [{ zh: '一方', en: 'Party' }, { zh: '想要', en: 'Wants' }, { zh: '時間尺度', en: 'Horizon' }, { zh: '最驚', en: 'Fears most' }],
        rows: [
          { head: 'Google Cloud', cells: [{ zh: 'Consumption 增長、commit、上咗 production 嘅 workload', en: 'Consumption growth, committed spend, workloads in production' }, { zh: '多年', en: 'Multi-year' }, { zh: '簽咗嘅 commit 變唔到 usage；pilot 停喺 pilot', en: 'Signed commits that do not become usage; pilots that stay pilots' }] },
          { head: { zh: 'Google field seller', en: 'Google field seller' }, cells: [{ zh: '今期 quota 達標、forecast 準、單嘅風險低', en: 'Quota attainment this period, forecast accuracy, low deal risk' }, { zh: '今季／今個半年', en: 'This quarter or half' }, { zh: '控制唔到嘅延誤；partner 帶 competitor 入 account', en: 'Delay they cannot control; a partner bringing a competitor into the account' }] },
          { head: 'SI partner', cells: [{ zh: 'Utilization、margin、pipeline、bench payback、reference', en: 'Utilization, margin, pipeline, bench payback, reference wins' }, { zh: '項目期，加 practice 嘅年度損益', en: 'The project, plus the practice’s annual P&L' }, { zh: '養住 bench 冇單開；做完售前俾人踢走', en: 'A bench with no work; doing the pre-sales and then being cut out' }] },
          { head: { zh: '客戶', en: 'End customer' }, cells: [{ zh: '業務成果、風險受控、總成本、唔好被綁死', en: 'Business outcome, controlled risk, total cost, not being locked in' }, { zh: '業務個案嘅 payback period', en: 'The payback period of its business case' }, { zh: '項目失敗要自己孭；監管問責；轉唔到 vendor', en: 'Owning a failed project; regulatory accountability; being unable to switch supplier' }] },
        ],
      },
    },
    {
      t: 'matrix',
      m: {
        title: { zh: '常見衝突同佢背後嘅機制', en: 'Common conflicts and the mechanism behind each' },
        cols: [{ zh: '衝突', en: 'Conflict' }, { zh: '點解會發生', en: 'Why it happens' }, { zh: '槓桿', en: 'Lever' }],
        rows: [
          { head: { zh: 'Seller 要快，partner 要大', en: 'Seller wants speed, partner wants scope' }, cells: [
            { zh: 'Seller 嘅回報喺 go-live 之後；partner 嘅回報喺 go-live 之前，T&M 之下愈長愈多。', en: 'The seller is rewarded after go-live; the partner before it, and under T&M the longer the better.' },
            { zh: '分階段；第一階段 fixed price 並同 go-live 掛鈎；用 pipeline 俾 partner 睇到後面嘅工作。', en: 'Phase it; price phase one as a fixed price tied to go-live; show the partner the work behind it through the pipeline.' },
          ] },
          { head: { zh: 'Partner 係 multi-cloud', en: 'The partner is multi-cloud' }, cells: [
            { zh: 'Partner 嘅 client partner 按 bookings 量度，邊朵雲都計；人手會流去 bench 最鬆、資金最好嘅 practice。', en: 'The partner’s client partner is measured on bookings on any cloud; people flow to the practice with the freest bench and the best funding.' },
            { zh: '爭 bench，唔好爭忠誠：令 Google practice 有 pipeline、有資金、有 reference。逐個 account 講好 rules of engagement。', en: 'Compete for the bench, not for loyalty: give the Google practice pipeline, funding and references. Agree rules of engagement account by account.' },
          ] },
          { head: { zh: 'Google 自己嘅專業服務對 partner services', en: 'Google’s own professional services vs partner services' }, cells: [
            { zh: 'Google 有自己嘅 FDE 同專業服務人員；公開立場係同 partner 合作而唔係取代 [!fact]。個別 account 入面，邊個做邊部分可以含糊。', en: 'Google has its own FDEs and professional-services people; its public position is that they work with partners rather than replace them [!fact]. Inside one account, who does which part can be unclear.' },
            { zh: '事前分工：Google 嘅專家做定義清楚嘅技術難點，partner 做整體 delivery 同營運。寫入 joint account plan。', en: 'Divide the work beforehand: Google specialists on defined technical problems, the partner on overall delivery and operations. Write it into the joint account plan.' },
          ] },
          { head: { zh: 'Partner 之間嘅 channel conflict', en: 'Channel conflict between partners' }, cells: [
            { zh: '兩間 partner 喺同一個 account 各有關係，credit 同 tier 都同成交掛鈎。', en: 'Two partners each have a relationship in the account, and credit and tier both depend on the win.' },
            { zh: '由客戶想要乜開始；prime 同分判；貢獻逐項記錄；唔好承諾你控制唔到嘅 credit。', en: 'Start from what the customer wants; prime and subcontract; record each contribution; do not promise credit you do not control.' },
          ] },
          { head: { zh: '成本優化令 consumption 跌', en: 'Optimisation work that reduces consumption' }, cells: [
            { zh: '客戶同 partner 都想張單合理；seller 今期個數受影響。', en: 'The customer and the partner both want a sensible bill; the seller’s number this period takes the hit.' },
            { zh: '將慳到嘅錢喺同一個 commit 入面投去下一個 workload；seller 要早過客戶知；用成個 account 嘅淨增長量 partner。', en: 'Reinvest the saving in the next workload inside the same commit; the seller hears before the customer; measure the partner on net growth across the account.' },
          ] },
        ],
        caption: { zh: '留意每一行嘅「點解」都唔係關於人品，而係關於量度同時間。所以解法都係結構性嘅。', en: 'Notice that no “why” in this table is about character; each is about measurement and timing. That is why every fix is structural.' },
      },
    },
    { t: 'h', id: 'mechanisms', text: { zh: '六個對齊機制', en: 'Six alignment mechanisms' } },
    {
      t: 'steps',
      items: [
        { title: { zh: 'Joint account plan（聯合 account 計劃）', en: 'Joint account plan' }, body: { zh: '每個 named account 一頁：客戶嘅業務目標、目標 workload、Google 同 partner 各自嘅關係人、下一步同日期、需要嘅資金。Seller 同 partner 嘅 client partner 一齊寫，唔係 partner 團隊自己寫完 send 出去。[!conv]', en: 'One page per named account: the customer’s business goal, target workloads, each side’s contacts, next steps with dates, funding needed. Written by the seller and the partner’s client partner together, not drafted by the partner team and emailed round. [!conv]' } },
        { title: { zh: 'Named-account mapping（逐個 account 配對）', en: 'Named-account mapping' }, body: { zh: '將 Google 嘅 account 名單同 partner 嘅客戶名單對一次：邊度 partner 有 MSA、有高層關係、有 Google 冇嘅行業知識。結果係一張短名單，每個 account 有一個 Google seller 同一個 partner 負責人。呢個就係 bench 需要嘅「有名嘅 pipeline」。[!conv]', en: 'Lay Google’s account list against the partner’s client list: where the partner holds an MSA, an executive relationship, or industry knowledge Google lacks. The output is a short list with one Google seller and one partner owner per account. This is the “named pipeline” a bench needs. [!conv]' } },
        { title: { zh: '資金同 production milestone 掛鈎', en: 'Funding tied to production milestones' }, body: { zh: '第一筆 funding POC；第二筆喺 go-live 或者達到 usage milestone 先放。咁樣 partner 嘅回報同 Google 嘅回報發生喺同一點。公開訊號：Google 嘅 Agentic Earnings Hub 按 consumption milestone 產生 claim request [!fact]；實際資金規則冇公開。', en: 'A first tranche funds the POC; the second is released at go-live or a usage milestone. That puts the partner’s reward and Google’s at the same point. The public signal: Google’s Agentic Earnings Hub generates claim requests from consumption milestones [!fact]; the actual funding rules are not public.' } },
        { title: { zh: 'Executive sponsorship pair（高層配對）', en: 'Executive sponsorship pairs' }, body: { zh: 'Google 一個高層對 partner 一個高層，每季傾一次。用途有兩樣：前線解決唔到嘅衝突有地方上報；同埋一齊見客戶嘅 sponsor 去解開卡住嘅決定。[!conv]', en: 'One senior person at Google matched with one at the partner, meeting quarterly. Two uses: a place to escalate what the field cannot resolve, and a joint visit to the customer’s sponsor to unblock a stalled decision. [!conv]' } },
        { title: { zh: 'Shared scorecard（共用計分表）', en: 'Shared scorecard' }, body: { zh: '兩邊睇同一 張 table、同一個定義。建議 metric [!illus]：partner-attached pipeline、POC 去到 production 嘅 conversion rate、由贏單到 go-live 嘅日數、go-live 後 6 同 12 個月嘅 consumption、已派上項目嘅合資格人數、一個客戶成果 metric。有前線（seller）關心嘅數，亦有 partner 關心嘅數。', en: 'Both sides look at one table with one set of definitions. Suggested measures [!illus]: partner-attached pipeline, POC-to-production conversion, days from win to go-live, consumption at 6 and 12 months live, qualified people staffed on projects, and one customer-outcome measure. It carries numbers the field cares about and numbers the partner cares about.' } },
        { title: { zh: 'Rules of engagement（合作規則）', en: 'Rules of engagement' }, body: { zh: '喺張單出現之前寫好：登記咗嘅機會點處理、Google 專家同 partner 點分工、兩間 partner 撞咗點算、partner 喺邊啲 account 帶 Google 做首選。事前講好只需要一個鐘；事後爭拗要用一季。[!conv]', en: 'Written before any deal exists: how a registered opportunity is treated, how Google specialists and the partner divide work, what happens when two partners collide, and the accounts where the partner leads with Google. It takes an hour to agree beforehand and a quarter to argue afterwards. [!conv]' } },
      ],
    },

    { t: 'h', id: 'scenarios', text: { zh: '三個判斷練習', en: 'Three judgement exercises' } },
    {
      t: 'callout', kind: 'assume',
      body: {
        zh: `下面嘅情境係虛構嘅 [!illus]，用嚟練判斷。佢哋唔係描述 Google 內部嘅審批或者上報流程；嗰啲冇公開。`,
        en: `The scenarios below are fictional [!illus] and exist to practise judgement. They do not describe Google’s internal approval or escalation processes, which are not public.`,
      },
    },
    {
      t: 'scenario',
      s: {
        id: 'scenario:partners/go-direct',
        title: { zh: 'Seller 想直接做，唔經 partner', en: 'The seller wants to go direct' },
        context: {
          zh: `一間 region 保險公司嘅 claims AI 項目。機會係一間 Premier boutique 五個月前登記嘅。而家張單變咗一份 US$3M 嘅三年 commit。Account executive 同你講：「呢間 partner 慢。我想用我哋自己嘅專業服務同工程師做，快啲 go-live。」`,
          en: `A claims-AI programme at a regional insurer. A Premier boutique registered the opportunity five months ago. It has now grown into a US$3M three-year commit. The account executive tells you: “This partner is slow. I want our own professional services and engineers to deliver it so we go live sooner.”`,
        },
        facts: [
          { k: { zh: '登記', en: 'Registered' }, v: { zh: '五個月前，由 partner', en: 'Five months ago, by the partner' } },
          { k: { zh: 'Partner 已做', en: 'Partner has done' }, v: { zh: '兩個自費 discovery workshop', en: 'Two discovery workshops at its own cost' } },
          { k: 'MSA', v: { zh: 'Partner 同客戶有', en: 'In place between partner and customer' } },
          { k: { zh: 'AE 嘅期限', en: 'The AE’s deadline' }, v: { zh: '想兩季內見到 usage', en: 'Wants usage within two quarters' } },
        ],
        steps: [
          {
            prompt: { zh: '你第一步做乜？', en: 'What is your first move?' },
            options: [
              { label: { zh: '同意：account 係 AE 嘅', en: 'Agree: the account is the AE’s' }, score: 0, feedback: { zh: '你啱啱教識咗區內每一間 partner：帶單俾 Google，大咗就會被攞走。下一季嘅 partner-sourced pipeline 會細咗。', en: 'You have just taught every partner in the region that a deal brought to Google is taken away once it grows. Next quarter’s partner-sourced pipeline will be smaller.' } },
              { label: { zh: '即刻向 partner 組織嘅高層上報', en: 'Escalate to partner-organisation leadership at once' }, score: 1, feedback: { zh: '可能最後要上報，但而家你未有事實，亦未試過同 AE 解決。未做功課就上報，會燒咗你同 AE 嘅關係。', en: 'Escalation may come, but you have no facts yet and have not tried to solve it with the AE. Escalating before doing the work burns your relationship with the AE.' } },
              { label: { zh: '先攞事實：「慢」具體係乜、partner 做咗乜、客戶想邊個負責', en: 'Get the facts first: what exactly is “slow”, what the partner has done, who the customer wants accountable' }, score: 2, feedback: { zh: '「慢」係一個徵狀。原因可能係 partner 嘅人手、客戶嘅審批、或者範圍。原因唔同，解法就唔同。而且 AE 嘅目標（兩季內有 usage）係合理嘅，你要解決嘅係佢個問題，唔係同佢對抗。', en: '“Slow” is a symptom. The cause may be the partner’s staffing, the customer’s approvals or the scope, and each has a different fix. And the AE’s goal (usage within two quarters) is legitimate: your job is to solve their problem, not to oppose them.' } },
            ],
          },
          {
            prompt: { zh: '事實：partner 兩個合資格嘅 data engineer 要下個月先得閒；客戶嘅 CIO 信 partner 嘅 account lead；客戶對新 vendor 嘅准入要三個月以上。你建議乜？', en: 'The facts: the partner’s two qualified data engineers are not free until next month; the customer’s CIO trusts the partner’s account lead; onboarding a new vendor at this customer takes more than three months. What do you propose?' },
            options: [
              { label: { zh: 'Partner 繼續做 delivery 負責人；Google 嘅工程師補頭六星期嗰個具體缺口；partner 交出人名同日期；全部寫入一份計劃', en: 'The partner stays delivery lead; Google engineers cover the specific gap for the first six weeks; the partner commits names and dates; all of it in one plan' }, score: 2, feedback: { zh: '呢個解決咗 AE 真正嘅問題（時間），保住咗客戶嘅信任關係，亦用咗 partner 已有嘅 MSA。Google 專家做定義清楚嘅一段，唔係取代 partner。能唔能夠咁樣調動 Google 嘅工程師要睇內部安排，嗰部分冇公開。', en: 'This solves the AE’s real problem (time), keeps the relationship the customer trusts, and uses the MSA the partner already holds. Google specialists take a defined piece rather than replacing the partner. Whether Google engineers can be deployed that way depends on internal arrangements that are not public.' } },
              { label: { zh: '今次 Google 自己做，下一張單留俾 partner', en: 'Google delivers this one and the partner gets the next' }, score: 1, feedback: { zh: '聽落公平，但 partner 唔會信有「下一張」。而且經 Google 直接 delivery 一樣要過客戶嘅 contract 同准入程序，未必快過。', en: 'It sounds fair, but the partner will not believe in “the next one”. And direct delivery still has to pass the customer’s contracting and onboarding, so it may not be faster.' } },
              { label: { zh: '叫 partner 快啲請人', en: 'Tell the partner to hire faster' }, score: 0, feedback: { zh: '請人加 training 要三個月。呢個答案唔解決今季嘅問題，亦冇俾 partner 任何理由去投資。', en: 'Hiring and training takes three months. It does not solve this quarter’s problem and gives the partner no reason to invest.' } },
            ],
          },
          {
            prompt: { zh: 'AE 問：「咁對我有乜好處？」', en: 'The AE asks: “What is in it for me?”' },
            options: [
              { label: { zh: '提醒佢公司重視 partner ecosystem', en: 'Remind them the company values the partner ecosystem' }, score: 1, feedback: { zh: '係事實，但唔係佢個數。policy 可以令人服從，唔會令人投入。', en: 'True, but it is not their number. Policy gets compliance, not commitment.' } },
              { label: { zh: '俾佢睇兩個 go-live 日期：聯合團隊下個月開工，對比重新行准入要等一季以上；再講 go-live 每早一個月值幾多 usage', en: 'Show two go-live dates: the joint team starting next month versus more than a quarter waiting on fresh onboarding; and what each month earlier is worth in usage' }, score: 2, feedback: { zh: '你用佢嘅語言（go-live 日期、今年嘅 usage）講 partner 嘅價值。用上一章嘅算法：每早一個月，就多一個月「穩定期減 pilot」嘅 usage。', en: 'You are stating the partner’s value in the AE’s language (go-live date, this year’s usage). By the previous chapter’s arithmetic, each month earlier is one more month of “steady state minus pilot”.' } },
              { label: { zh: '應承幫佢將張單記做 Google-sourced', en: 'Offer to have the deal recorded as Google-sourced' }, score: 0, feedback: { zh: '呢個係將登記咗嘅事實改寫。你會失去 partner 嘅信任，亦令 scorecard 嘅 data 失真。', en: 'That rewrites a registered fact. You lose the partner’s trust and corrupt the scorecard’s data.' } },
            ],
          },
        ],
        debrief: {
          zh: `三步嘅共通點：將「要唔要 partner」嘅立場之爭，變成「邊個方案最早 go-live」嘅事實問題。AE 唔係反對 partner，佢係反對延誤。你嘅工作係令 partner 等於更早，而唔係更遲；做唔到嗰陣，要老實同 partner 講佢差乜。`,
          en: `What the three steps share: turning a position fight over “partner or no partner” into a factual question of “which option goes live soonest”. The AE is not against partners; they are against delay. Your job is to make the partner mean sooner rather than later, and when it cannot, to tell the partner honestly what it lacks.`,
        },
      },
    },
    {
      t: 'scenario',
      s: {
        id: 'scenario:partners/weak-funding-ask',
        title: { zh: 'GSI 要資金，但計劃好弱', en: 'A GSI asks for funding with a weak plan' },
        context: {
          zh: `一間 GSI 嘅 alliance lead 想 Google funding 佢喺五間銀行做「AI discovery workshop」。份計劃書得兩頁：冇客戶 sponsor 嘅名、冇 success criteria、冇講 workshop 之後點行。呢間 GSI 好大，而且同另外兩間 hyperscaler 都有深厚合作。`,
          en: `A GSI’s alliance lead wants Google to fund “AI discovery workshops” at five banks. The plan is two pages: no customer sponsors named, no success criteria, nothing on what follows a workshop. The GSI is large and has deep relationships with the other two hyperscalers.`,
        },
        steps: [
          {
            prompt: { zh: '你點回應？', en: 'How do you respond?' },
            options: [
              { label: { zh: '批：呢間 GSI 係策略 partner', en: 'Approve: this GSI is strategic' }, score: 0, feedback: { zh: '五個冇 sponsor、冇下一步嘅 workshop，最可能嘅結果係五份 slides。用 pre-sales payback 計算機諗：go-live 機會低，每個 production win 嘅資金成本就好高。', en: 'Five workshops with no sponsor and no next step most likely produce five slide decks. Think of the pre-sales payback calculator: a low chance of production makes the funding cost per production win very high.' } },
              { label: { zh: '直接拒絕', en: 'Decline outright' }, score: 1, feedback: { zh: '保住咗紀律，但冇俾對方一條路。Alliance lead 會將同一份計劃拎去另一間 hyperscaler。', en: 'It keeps discipline but gives them no way forward. The alliance lead takes the same plan to another hyperscaler.' } },
              { label: { zh: '要求重寫：每個 account 要有 sponsor、use case、success criteria、之後嘅 SOW 同人手；表示願意先 funding 合資格嘅兩個', en: 'Ask for a rebuild: per account, a sponsor, a use case, success criteria, the SOW that follows and who staffs it; offer to back the two that qualify first' }, score: 2, feedback: { zh: '你將「要唔要 funding」變成「點樣先值得 funding」。五個入面揀兩個，partner 自己都會做一次 qualify。實際批唔批要跟計劃嘅規則，嗰啲冇公開；呢度練嘅係你提出要求嘅標準。', en: 'You turn “fund or not” into “what would make this worth funding”. Choosing two of five makes the partner qualify its own list. Actual approval follows programme rules that are not public; what you are practising here is the standard you ask for.' } },
            ],
          },
          {
            prompt: { zh: 'Alliance lead 話：「另一間 hyperscaler 唔會問咁多嘢。」', en: 'The alliance lead says: “The other hyperscaler does not ask this many questions.”' },
            options: [
              { label: { zh: '跟對方條件', en: 'Match the other side’s terms' }, score: 0, feedback: { zh: '你用自己嘅資金去鬥邊個標準低。贏咗都只係買到五個冇下文嘅 workshop。', en: 'You are spending funds to compete on who has the lower bar. Winning buys five workshops that lead nowhere.' } },
              { label: { zh: '企硬標準，但令佢容易達到：約一個工作會議一齊寫計劃，拉埋每個 account 嘅 Google seller，第二筆資金同 production milestone 掛鈎', en: 'Hold the bar and make it easy to clear: one working session to write the plan together, with the Google seller for each account in the room, and a second tranche tied to a production milestone' }, score: 2, feedback: { zh: '門檻高但你幫手過。拉埋 seller 入嚟有額外好處：計劃一寫好，就已經係 joint account plan。你同另一間 hyperscaler 嘅分別唔係錢多錢少，而係做完真係有單。', en: 'The bar is high, and you help them over it. Bringing the sellers in has a further benefit: once written, the plan is already a joint account plan. What separates you from the other hyperscaler is not the amount of money but that real deals come out of it.' } },
              { label: { zh: '向上投訴呢間 GSI 唔合作', en: 'Complain upward that the GSI is uncooperative' }, score: 0, feedback: { zh: '對方只係做緊佢嘅工作：為 practice 攞最多資金。問題係計劃，唔係人。', en: 'They are only doing their job, which is to win as much funding for the practice as possible. The problem is the plan, not the person.' } },
            ],
          },
          {
            prompt: { zh: '兩個 workshop 做完：一個變成已簽嘅 production sprint SOW，一個冇下文。你點處理個結果？', en: 'Two workshops are done: one became a signed SOW for a production sprint, one went nowhere. What do you do with the result?' },
            options: [
              { label: { zh: '兩個都放上 shared scorecard，季度檢討時一齊睇，用 conversion rate 決定下一輪', en: 'Put both on the shared scorecard, review them together at the quarterly meeting, and use the conversion rate to decide the next round' }, score: 2, feedback: { zh: '二揀一係 50% conversion，仲要知點解另一個冇下文。咁先會學到下次點揀 account。亦令資金對話由「關係」變成「data」。', en: 'One of two is 50% conversion, and you still need to know why the other died. That is how the next account selection improves. It also moves the funding conversation from relationship to data.' } },
              { label: { zh: '淨係宣傳贏咗嗰個', en: 'Publicise only the win' }, score: 1, feedback: { zh: '對士氣有用，但你同 partner 都學唔到嘢，下一輪會重複同一個錯。', en: 'Good for morale, but neither you nor the partner learns anything, and the next round repeats the same mistake.' } },
              { label: { zh: '以後唔再 funding 呢間 GSI', en: 'Stop funding this GSI' }, score: 0, feedback: { zh: '兩個樣本、50% conversion，唔係停嘅理由。', en: 'Two samples at 50% conversion is no reason to stop.' } },
            ],
          },
        ],
        debrief: {
          zh: `資金係投資，唔係關係維繫費。三步都係同一個原則：要求一個連去 production 嘅計劃、幫 partner 寫出嚟、之後用結果去校正。對 GSI 高層，你可以直接講：「我哋唔係問多咗嘢，而係想你嘅人做完 workshop 之後真係有 billable 嘅工作。」呢句係用佢嘅 metric 講你嘅要求。`,
          en: `Funding is an investment, not a relationship fee. All three steps apply one principle: ask for a plan that leads to production, help the partner write it, then use results to recalibrate. To the GSI’s executive you can say it directly: “We are not asking more questions for their own sake; we want your people to have billable work after the workshop.” That states your requirement in their metric.`,
        },
      },
    },
    {
      t: 'scenario',
      s: {
        id: 'scenario:partners/two-partners-one-deal',
        title: { zh: '兩間 partner 爭同一張單', en: 'Two partners claim the same deal' },
        context: {
          zh: `一間銀行嘅客戶 data platform。Boutique A 三個月前同 data 主管做完 workshop 之後登記咗機會。GSI B 話佢已經做咗 CFO 嘅 consultant 一年，而且同銀行有 MSA。客戶未揀。兩間都搵你。`,
          en: `A customer-data platform at a bank. Boutique A registered the opportunity three months ago after a workshop with the head of data. GSI B says it has advised the CFO for a year and holds an MSA with the bank. The customer has not chosen. Both come to you.`,
        },
        steps: [
          {
            prompt: { zh: '你最先要搞清楚乜？', en: 'What do you establish first?' },
            options: [
              { label: { zh: '邊間先登記', en: 'Who registered first' }, score: 1, feedback: { zh: '有關，亦係最硬嘅證據，但佢答嘅係「credit 點計」，唔係「張單點贏」。次序錯咗。', en: 'Relevant, and the hardest evidence, but it answers “how is credit counted”, not “how is the deal won”. The order is wrong.' } },
              { label: { zh: '客戶想邊個負責邊部分，同邊個有 contract 可以開工', en: 'Which party the customer wants accountable for which part, and who has paper to start work' }, score: 2, feedback: { zh: '客戶嘅選擇先於 Google 內部嘅 credit。如果客戶要 B 做 programme、要 A 嘅工程師，答案已經出咗一半。', en: 'The customer’s choice comes before Google’s internal credit. If the customer wants B running the programme and A’s engineers, half the answer is already there.' } },
              { label: { zh: '邊間 tier 高', en: 'Which partner has the higher tier' }, score: 0, feedback: { zh: 'Tier 反映過去嘅整體成績，唔係呢張單嘅事實。按 tier 判，細 partner 就唔會再帶單嚟。', en: 'Tier reflects overall past results, not the facts of this deal. Decide by tier and smaller partners stop bringing deals.' } },
            ],
          },
          {
            prompt: { zh: '客戶話：想 B 負責（有 MSA、有 programme governance），但鍾意 A 嘅 data engineer。你建議乜？', en: 'The customer says it wants B accountable (the MSA, programme governance) but likes A’s data engineers. What do you propose?' },
            options: [
              { label: { zh: 'B 做 prime，A 喺 B 嘅 MSA 之下分判做 data engineering；各自嘅貢獻（A 嘅發掘同售前、B 嘅 delivery）寫低', en: 'B as prime, A subcontracting the data engineering under B’s MSA; each contribution (A’s discovery and pre-sales, B’s delivery) written down' }, score: 2, feedback: { zh: '客戶得到佢要嘅組合；張單可以即刻用現有 MSA 開始；A 有收入同記錄。前提係 B 嘅 MSA 容許分判，同兩間喺 rate 上面傾得掂。', en: 'The customer gets the combination it asked for; work can start at once on the existing MSA; A has revenue and a record. It depends on B’s MSA permitting subcontracting and the two agreeing a rate.' } },
              { label: { zh: '全部歸 B', en: 'Give it all to B' }, score: 0, feedback: { zh: '客戶講明想要 A 嘅工程師，而你亦等於話俾所有 boutique 知：登記冇用。', en: 'The customer said it wants A’s engineers, and you would be telling every boutique that registering is pointless.' } },
              { label: { zh: '等佢哋自己傾掂', en: 'Let them sort it out between themselves' }, score: 0, feedback: { zh: '兩間喺客戶面前互相拆台，最大機會係客戶覺得 Google 陣營混亂，轉去另一個方案。', en: 'Two partners undermining each other in front of the customer most likely leaves the customer thinking the Google camp is disorganised and looking at another option.' } },
            ],
          },
          {
            prompt: { zh: 'A 嘅 CEO 話：「張單係我哋搵嘅。如果乜都冇，我哋以後唔登記。」', en: 'A’s CEO says: “We found this deal. If we get nothing for that, we stop registering.”' },
            options: [
              { label: { zh: '應承佢一定攞到 sourced credit', en: 'Promise that A will get sourced credit' }, score: 0, feedback: { zh: 'Credit 規則唔係你一個人話事。應承咗做唔到，比唔應承更傷。', en: 'Credit rules are not yours alone to decide. A promise you cannot keep does more damage than no promise.' } },
              { label: { zh: '同佢講「規則係咁」', en: 'Tell them “those are the rules”' }, score: 1, feedback: { zh: '可能係事實，但你冇處理佢真正嘅擔心：帶單俾 Google 值唔值。', en: 'Possibly true, but it does not address the real concern: whether bringing deals to Google is worth it.' } },
              { label: { zh: '確保 A 嘅貢獻喺計劃容許嘅範圍內有記錄；同時喺下一個合適嘅 named account 俾 A 做首選，並帶佢見嗰個 account 嘅 seller', en: 'Make sure A’s contribution is recorded as far as the programme allows; and give A first position on the next suitable named account, with an introduction to that account’s seller' }, score: 2, feedback: { zh: '你只承諾你控制到嘅嘢：記錄、下一個機會、同 seller 嘅引薦。對一間 boutique 嚟講，下一張單嘅 pipeline 往往比今次嘅 credit 更值錢。', en: 'You promise only what you control: the record, the next opportunity and an introduction to the seller. For a boutique, pipeline for the next deal is often worth more than credit on this one.' } },
            ],
          },
        ],
        debrief: {
          zh: `次序係：客戶想要乜 → 邊個有 paper 可以開工 → 各方做邊部分 → 貢獻點記錄。Credit 排最後，因為佢係結果，唔係起點。而成件事最好嘅預防，係一早同兩間 partner 講好 rules of engagement。`,
          en: `The order is: what the customer wants → who has paper to start → who does which part → how contributions are recorded. Credit comes last, because it is an outcome, not a starting point. And the best prevention for the whole episode is rules of engagement agreed with both partners long before.`,
        },
      },
    },

    { t: 'h', id: 'say-it', text: { zh: '點樣講你嘅對齊方法', en: 'How to explain your alignment approach' } },
    {
      t: 'say',
      audience: { zh: '對 Google 嘅 sales VP', en: 'To a Google sales VP' },
      en: `I don't ask your sellers to like partners; I ask them to look at go-live dates. For every named account I want one page that both the seller and the partner have signed up to: the workload, who delivers it, and the date it's in production. If a partner can't put names and a date on that page, they shouldn't be in the account, and I'll tell them so myself.`,
      zh: `我唔會要求你嘅 seller 鍾意 partner；我要求佢哋睇 go-live 日期。每一個 named account 我都要一頁紙，seller 同 partner 都認：邊個 workload、邊個 delivery、邊日上 production。如果 partner 喺嗰頁紙寫唔出人名同日期，佢就唔應該喺嗰個 account，我會親自同佢講。`,
    },
    {
      t: 'say',
      audience: { zh: '對 GSI 嘅 partner（practice 負責人）', en: 'To a GSI partner who runs the practice' },
      en: `You're carrying a bench for us, so let me be specific about what you get back. Here are the accounts where your firm already has an MSA and a relationship, and here's the Google seller on each one. I'll put funding behind the first engagements, tied to getting them into production, because that's the point where you get your follow-on work and we get consumption. If the pipeline I've named doesn't turn into billable work in two quarters, I'd expect you to move those people, and I'd rather you told me early.`,
      zh: `你為我哋養住一個 bench，所以我講清楚你換到乜。呢幾個 account 你公司已經有 MSA 同關係，每個 account 嘅 Google seller 係邊個我都寫咗。頭幾個 engagement 我會放資金，同上 production 掛鈎，因為嗰一點你有後續工作、我哋有 consumption。如果我講得出名嘅 pipeline 兩季內變唔到 billable 嘅工作，我預咗你會調走啲人；我寧願你早啲話我知。`,
    },
    {
      t: 'say',
      audience: { zh: '面試：一句講晒四方對齊', en: 'Interview: four-party alignment in one answer' },
      en: `Four parties, four clocks. Google wants consumption over years, the seller wants it this half, the partner earns before go-live, and the customer only cares about the outcome and the risk. The one point where all four meet is a workload in production, so I build everything around that date: the account plan, the funding milestones and the scorecard.`,
      zh: `四方，四個鐘。Google 要嘅係多年嘅 consumption，seller 要今個半年，partner 喺 go-live 之前賺錢，客戶只關心成果同風險。四方唯一交匯嘅一點係 workload 上咗 production，所以我將所有嘢圍住嗰個日期嚟砌：account plan、資金 milestone 同 scorecard。`,
    },
    {
      t: 'quiz', id: 'quiz:partners/alignment',
      questions: [
        {
          q: { zh: '面試官用咗「specialization」同「Partner Advantage」兩個詞。你點回應最好？', en: 'The interviewer uses the words “specialization” and “Partner Advantage”. What is the best response?' },
          options: [
            { zh: '糾正佢：呢啲詞已經過時', en: 'Correct them: those terms are out of date' },
            { zh: '照用佢嘅詞，順帶提一句而家叫 Google Cloud Partner Network、specialization 由 competency（capacity 加 capability）取代，然後繼續答問題', en: 'Use their words, mention in passing that it is now the Google Cloud Partner Network with competencies (capacity plus capability) replacing specializations, and carry on answering' },
            { zh: '扮冇聽過舊名', en: 'Act as if you have not heard the old names' },
            { zh: '淨係用舊詞', en: 'Use only the old terms' },
          ],
          answer: 1,
          explain: { zh: '新計劃 2025 年 12 月公佈、2026 年第一季推出，內部同外面仲會混用新舊名。識得兩套、輕輕帶過，顯示你跟得貼又唔賣弄。', en: 'The new programme was announced in December 2025 and rolled out in Q1 2026, so old and new names are still mixed inside and outside. Knowing both and passing over it lightly shows you are current without showing off.' },
        },
        {
          q: { zh: '一個 partner 問你：「DAF 會出我 POC 成本嘅幾多 %？」你點答？', en: 'A partner asks: “What percentage of my POC cost will DAF cover?” How do you answer (as a candidate, not yet inside Google)?' },
          options: [
            { zh: '「通常係 50%。」', en: '“Usually 50%.”' },
            { zh: '「DAF 公開講嘅用途係 assessment、workshop 同 POC；比例同上限冇公開，喺 partner 入口嘅計劃條款度。我可以講嘅係點樣寫一份令資金值得批嘅計劃。」', en: '“DAF’s stated purpose is assessments, workshops and POCs; percentages and caps are not public and sit in the programme terms in the partner portal. What I can speak to is how to write a plan that makes the funding worth approving.”' },
            { zh: '「Google 唔 funding POC。」', en: '“Google does not fund POCs.”' },
            { zh: '「視乎你係咪 Diamond。」', en: '“It depends on whether you are Diamond.”' },
          ],
          answer: 1,
          explain: { zh: '資金名同用途係公開嘅；比例、上限、審批準則都冇。亂講一個數係面試入面最易被識穿嘅錯。', en: 'The fund’s name and purpose are public; percentages, caps and approval criteria are not. Inventing a number is the easiest mistake for an interviewer to catch.' },
        },
        {
          q: { zh: 'Partner 做完 FinOps review，會幫客戶慳 25% 賬單。Account executive 好唔高興。最好嘅處理係？', en: 'A partner’s FinOps review will cut the customer’s bill by 25%. The account executive is unhappy. What is the best handling?' },
          options: [
            { zh: '叫 partner 壓住份報告', en: 'Ask the partner to hold the report back' },
            { zh: '同 AE、partner 一齊計劃：慳到嘅預算喺同一個 commit 入面投去邊個新 workload、幾時 go-live；份報告同新 use case 一齊交俾客戶', en: 'Plan with the AE and partner which new workload the saved budget goes to inside the same commit and when it goes live; present the report and the new use case to the customer together' },
            { zh: '話俾 AE 知長線係好事，叫佢接受', en: 'Tell the AE it is good in the long run and to accept it' },
            { zh: '以後唔好俾呢個 partner 做優化', en: 'Stop this partner doing optimisation work' },
          ],
          answer: 1,
          explain: { zh: '壓住報告會毀咗客戶對 partner 同 Google 嘅信任。淨係講「長線好」冇解決 AE 今期嘅問題。將優化同下一個 workload 綁埋，三方都有得着。', en: 'Holding the report back destroys the customer’s trust in the partner and in Google. Saying “good in the long run” does not solve the AE’s problem this period. Pairing the optimisation with the next workload gives all three something.' },
        },
        {
          q: { zh: '一間 multi-cloud GSI 喺你嘅 named account 帶咗另一朵雲嘅方案入去。最有效嘅長線回應係？', en: 'A multi-cloud GSI takes another cloud’s proposal into one of your named accounts. What is the most effective long-run response?' },
          options: [
            { zh: '將佢由所有 account 移除', en: 'Remove it from all accounts' },
            { zh: '要求佢簽獨家協議', en: 'Demand an exclusivity agreement' },
            { zh: '搞清楚點解佢嘅 Google practice 喺嗰個 account 冇被用（冇人、冇資金、冇 seller 關係），再逐個 account 講好 rules of engagement', en: 'Find out why its Google practice was not used in that account (no people, no funding, no seller relationship), then agree rules of engagement account by account' },
            { zh: '叫 seller 唔好再同佢分享資料', en: 'Tell sellers to stop sharing information with it' },
          ],
          answer: 2,
          explain: { zh: 'GSI 嘅 client partner 係按 bookings 量度，邊朵雲都計。佢揀邊朵雲，多數反映內部邊個 practice 有人、有資金。你要爭嘅係嗰個 bench，而唔係忠誠。', en: 'The GSI’s client partner is measured on bookings on any cloud. Which cloud they bring mostly reflects which internal practice has people and funding. What you compete for is that bench, not loyalty.' },
        },
        {
          q: { zh: '以下邊個 scorecard metric，最能夠同時反映 Google、seller 同 partner 三方嘅利益？', en: 'Which scorecard measure best reflects the interests of Google, the seller and the partner at once?' },
          options: [
            { zh: 'Partner 嘅證書數目', en: 'The partner’s certification count' },
            { zh: '登記咗嘅機會數目', en: 'The number of registered opportunities' },
            { zh: '由贏單到上 production 嘅日數', en: 'Days from win to production' },
            { zh: '舉辦咗嘅 workshop 數目', en: 'The number of workshops held' },
          ],
          answer: 2,
          explain: { zh: 'Go-live 快：Google 早啲有 consumption、seller 今期有數、fixed-price 嘅 partner margin 高啲兼可以早啲開下一張 SOW。其餘三個都係活動量，唔係成果。', en: 'A faster go-live gives Google consumption sooner, the seller a number this period, and a fixed-price partner a higher margin and an earlier follow-on SOW. The other three measure activity, not results.' },
        },
        {
          q: { zh: '期末前三星期，seller 想將 commit 同 partner 嘅 SOW 分開簽，先簽 commit。最大嘅風險係？', en: 'Three weeks before period-end the seller wants to sign the commit separately from the partner’s SOW, commit first. What is the biggest risk?' },
          options: [
            { zh: 'Partner 會唔開心', en: 'The partner will be unhappy' },
            { zh: 'Commit 簽咗但冇 delivery 計劃：usage 遲遲唔嚟，出年變成用唔夠嘅問題，而 partner 嘅人已經調咗去其他項目', en: 'A commit with no delivery plan behind it: usage does not arrive, next year it becomes an under-consumption problem, and the partner’s people have been reassigned' },
            { zh: '客戶會要求更大 discount', en: 'The customer will ask for a bigger discount' },
            { zh: '冇風險，先簽先贏', en: 'No risk; sign what you can' },
          ],
          answer: 1,
          explain: { zh: 'Commit 係簽名，consumption 先係收入；中間靠 delivery。SOW 一甩，partner 嘅 bench 就會流去其他有已簽工作嘅地方。解法係一早畫好兩張文件嘅流程，尤其係揀有 MSA 嘅 partner。', en: 'A commit is a signature; consumption is the revenue; delivery connects them. Once the SOW is dropped, the partner’s bench flows to other signed work. The fix is mapping the paper process for both documents early, and above all choosing a partner with an MSA in place.' },
        },
      ],
    },
    {
      t: 'sources',
      items: [
        { label: 'Google Cloud blog — Introducing Google Cloud Partner Network', url: 'https://cloud.google.com/blog/topics/partners/introducing-google-cloud-partner-network', date: '2026-12-12' },
        { label: 'CRN Australia — Google partner program tiering system changes (reported thresholds, 21 competencies)', url: 'https://www.crn.com.au/news/2026/cloud/google-partner-program-tiering-system-changes', date: '2026-12-12' },
        { label: 'Google Cloud blog — How the partner ecosystem is building the agentic enterprise (US$750M fund, Agentic Earnings Hub)', url: 'https://cloud.google.com/blog/topics/partners/how-google-cloud-partner-ecosystem-is-building-the-agentic-enterprise', date: '2026-12-12' },
        { label: 'CRN Asia — Google Cloud’s $750M partner bet (GET program, FDE approach)', url: 'https://www.crnasia.com/news-network/2026/google-cloud-s-750m-partner-bet-scaling-gemini-ai-with-fdes', date: '2026-12-12' },
        { label: 'Google Cloud blog — Partner Consumption Packs (PSF and DAF)', url: 'https://cloud.google.com/blog/topics/partners/partner-consumption-packs-accelerate-journey-to-the-cloud', date: '2026-12-12' },
        { label: 'Google Cloud docs — Marketplace commit drawdown', url: 'https://docs.cloud.google.com/marketplace/docs/commit-drawdown', date: '2026-12-12' },
        { label: 'Google Cloud blog — Upgrades to Google Cloud Marketplace for partners', url: 'https://cloud.google.com/blog/topics/partners/upgrades-to-google-cloud-marketplace-for-partners', date: '2026-12-12' },
        { label: 'Cloud Wars — Google Cloud stands apart in AI deployment wars (Ichhpurani briefing)', url: 'https://cloudwars.com/ai/google-cloud-stands-apart-in-ai-deployment-wars-ecosystem-handles-100/', date: '2026-12-12' },
        { label: 'AWS — Migration Acceleration Program', url: 'https://aws.amazon.com/migration-acceleration-program/', date: '2026-12-12' },
      ],
    },
  ],
};
