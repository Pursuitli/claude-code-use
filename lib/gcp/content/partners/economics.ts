import type { Chapter } from '../../types';

export const chapter: Chapter = {
  id: 'partners/economics',
  title: { zh: 'Consultant 業務單位 economics', en: 'Services unit economics' },
  summary: {
    zh: `你本身就係經營 SI 嘅人，所以呢章唔教你做 consultant。佢做三件事：俾你準確嘅詞彙（utilization、realisation、bench、FDE、MSA／SOW），俾你一個計得通嘅 unit-economics model，同埋補返你最少見到嘅一面：hyperscaler 點睇同一盤數。`,
    en: `You already run an SI, so this chapter does not teach consulting. It does three things: gives you the exact vocabulary (utilization, realisation, bench, FDE, MSA/SOW), a unit-economics model that adds up, and the side you see least: how a hyperscaler reads the same numbers.`,
  },
  minutes: 40,
  outcomes: [
    { zh: '用 GSI managing partner 嘅語言講 utilization、realisation、leverage 同三種 margin', en: 'Talk utilization, realisation, leverage and the three margins in a GSI managing partner’s terms' },
    { zh: '解釋 T&M、fixed price、outcome-based 各自邊個揹風險，同點解 AI 推住行業轉向', en: 'Explain who carries the risk under T&M, fixed price and outcome-based pricing, and why AI is pushing the shift' },
    { zh: '講清楚 bench 係一項投資，同 partner manager 要拎乜嘢去換', en: 'Explain a bench as an investment, and what a partner manager must bring in exchange' },
    { zh: '講得出 FDE 同 production sprint 係乜，同邊啲係 Google 公開講過、邊啲唔係', en: 'Say what an FDE and a production sprint are, and separate what Google has said publicly from what it has not' },
    { zh: '老實咁處理「Confirmed MSA fast-lane」呢類冇公開定義嘅用語', en: 'Handle a term with no public definition, such as “Confirmed MSA fast-lane”, honestly' },
  ],
  blocks: [
    {
      t: 'p',
      body: {
        zh: `JD 入面有一句好密嘅說話：「consulting and implementation partner unit economics (billable vs. fixed-price outcome margins, Forward Deployed Engineering production sprints, practice benches, and Confirmed MSA fast-lanes), and how to align partner executives with quota-carrying field sellers」。呢章逐個拆開前半句；後半句（對齊 partner 高層同 Google 嘅 seller）喺[第三章](/gcp/partners/alignment/)。`,
        en: `The job description packs a lot into one sentence: “consulting and implementation partner unit economics (billable vs. fixed-price outcome margins, Forward Deployed Engineering production sprints, practice benches, and Confirmed MSA fast-lanes), and how to align partner executives with quota-carrying field sellers”. This chapter unpacks the first half term by term; the second half (aligning partner executives with Google’s sellers) is [chapter three](/gcp/partners/alignment/).`,
      },
    },
    {
      t: 'callout', kind: 'key',
      title: { zh: 'JD 用語對照', en: 'Decoding the JD' },
      body: {
        zh: `- **billable vs. fixed-price outcome margins**：按工時收費（T&M）同包價／按成果收費，兩種 margin 嘅形狀唔同。見「contract 類型」。
- **Forward Deployed Engineering production sprints**：工程師入駐客戶環境，限時將 pilot 推上 production。「production sprint」嘅 Google 內部定義冇公開，下面會標明係推斷。
- **practice benches**：partner 為某一門技術預先養住、受過 training 嘅人手。
- **Confirmed MSA fast-lanes**：冇任何公開定義。合理解讀係「partner 同客戶已經有簽好嘅 MSA，新工作只需要一張 SOW」。
- **quota-carrying field sellers**：揹 quota 嘅 Google 前線 sales。`,
        en: `- **billable vs. fixed-price outcome margins**: charging by the hour (T&M) versus a fixed price or an outcome fee; the margin has a different shape in each. See “Contract types”.
- **Forward Deployed Engineering production sprints**: engineers embedded in the customer’s environment, time-boxed to get a pilot into production. Google’s internal definition of “production sprint” is not public; the reading below is labelled as inference.
- **practice benches**: the trained people a partner keeps ahead of demand for one technology.
- **Confirmed MSA fast-lanes**: no public definition exists. The reasonable reading is “the partner already holds a signed MSA with the customer, so new work needs only a SOW”.
- **quota-carrying field sellers**: Google’s front-line sellers who own a number.`,
      },
    },
    {
      t: 'flow',
      d: {
        title: { zh: '一個客戶項目入面，錢點樣流', en: 'How money moves in one customer programme' },
        cols: [
          { label: { zh: '客戶預算', en: 'Customer budget' }, nodes: [
            { id: 'cloud', label: { zh: '雲端預算', en: 'Cloud budget' }, kind: 'source', note: { zh: '通常係 IT／platform 團隊嘅預算，按 usage 出賬。', en: 'Usually the IT or platform team’s budget, billed on usage.' } },
            { id: 'svc', label: { zh: '項目預算', en: 'Project budget' }, kind: 'source', note: { zh: '業務部門或者 transformation office 嘅錢。同雲端預算往往唔係同一個人批。', en: 'Money from a business unit or transformation office. Often approved by a different person from the cloud budget.' } },
          ] },
          { label: { zh: 'Contract', en: 'Paper' }, nodes: [
            { id: 'commit', label: 'Commit', sub: { zh: '客戶 ↔ Google', en: 'customer ↔ Google' }, kind: 'gov', note: { zh: '客戶承諾幾年內用幾多錢，換 discount。簽咗唔等於用咗。', en: 'The customer commits to spend an amount over a term for a discount. Signed is not the same as consumed.' } },
            { id: 'mkt', label: 'Marketplace', sub: { zh: 'ISV 軟件', en: 'ISV software' }, kind: 'gov', note: { zh: '[!fact] 喺 Google Cloud Marketplace 買嘅合資格軟件，100% 計入 commit；Professional Services 唔計。', en: '[!fact] Eligible software bought on Google Cloud Marketplace counts 100% toward the commit; Professional Services do not.' } },
            { id: 'sow', label: 'MSA + SOW', sub: { zh: '客戶 ↔ partner', en: 'customer ↔ partner' }, kind: 'gov', note: { zh: 'Partner 嘅 services 行自己張 contract，用另一個預算。', en: 'The partner’s services run on their own contract, from a different budget.' } },
          ] },
          { label: { zh: '邊個收錢', en: 'Who earns' }, nodes: [
            { id: 'g', label: 'Google', sub: 'consumption', kind: 'store', note: { zh: '收入喺 usage 發生嗰陣先確認。所以 Google 最緊張 workload 幾時上 production。', en: 'Revenue is recognised as usage happens. That is why Google cares most about when the workload reaches production.' } },
            { id: 'isv', label: 'ISV', sub: { zh: 'Authorization／subscription', en: 'licence / subscription' }, kind: 'app' },
            { id: 'p', label: 'SI partner', sub: 'services', kind: 'transform', note: { zh: '收入係工時或者 delivery 物。大部分錢喺 go-live 之前賺。', en: 'Revenue is hours or deliverables. Most of it is earned before go-live.' } },
          ] },
          { label: { zh: 'Google 回流', en: 'Flows back' }, nodes: [
            { id: 'fund', label: { zh: 'Partner 資金', en: 'Partner funding' }, sub: 'PSF · DAF', kind: 'ai', note: { zh: '[!fact] Google 公開講過嘅資金名：Deal Acceleration Funds funding assessment、workshop、POC；Partner Services Funds funding partner delivery 嘅服務。比例、上限、審批條件都冇公開。', en: '[!fact] Named publicly by Google: Deal Acceleration Funds pay for assessments, workshops and POCs; Partner Services Funds pay for partner-delivered services. Percentages, caps and approval criteria are not public.' } },
          ] },
        ],
        edges: [
          { from: 'cloud', to: 'commit' }, { from: 'cloud', to: 'mkt' }, { from: 'svc', to: 'sow' },
          { from: 'commit', to: 'g', animated: true }, { from: 'mkt', to: 'isv' }, { from: 'mkt', to: 'g', dashed: true, label: { zh: 'Platform 費', en: 'fee' } },
          { from: 'sow', to: 'p', animated: true }, { from: 'g', to: 'fund' }, { from: 'fund', to: 'p', dashed: true },
        ],
        caption: { zh: '兩條主線：consumption 入 Google，services 入 partner。兩條線嘅時間唔同：partner 喺 go-live 前賺，Google 喺 go-live 後賺。成個 module 嘅張力都係由呢度嚟。', en: 'Two main lines: consumption to Google, services to the partner. Their timing differs: the partner earns before go-live, Google after. Most of the tension in this module starts here.' },
      },
    },

    { t: 'h', id: 'partner-types', text: { zh: 'Partner 類型：邊個點賺錢、想喺 hyperscaler 度攞乜', en: 'Partner types: how each earns and what each wants from a hyperscaler' } },
    {
      t: 'matrix',
      m: {
        cols: [{ zh: '類型', en: 'Type' }, { zh: '點賺錢', en: 'How it earns' }, { zh: '想喺 hyperscaler 度攞乜', en: 'What it wants from a hyperscaler' }, { zh: '公開見到嘅例子', en: 'Examples seen in public' }],
        rows: [
          { head: { zh: 'GSI（全球系統整合商）', en: 'GSI (global systems integrator)' }, cells: [
            { zh: '金字塔人手加 offshore；T&M 同 fixed price，慢慢轉向 outcome。切入點係 C-suite 關係、行業流程、change management。[!conv]', en: 'A staffing pyramid with offshore leverage; T&M and fixed price, moving toward outcome. Its wedge is the C-suite relationship, industry process and change management. [!conv]' },
            { zh: '大型 account 嘅 co-sell、聯合投資、工程師入駐、早期產品 access、最高 tier 嘅招牌。', en: 'Co-sell into large accounts, joint investment, embedded engineers, early product access, and the top-tier badge.' },
            { zh: 'Accenture（1,000 人 FDE 團隊、近 50,000 名 Google Cloud 技能人員）、Deloitte、Capgemini、Cognizant（Diamond）、TCS、Infosys、HCLTech。[!fact]', en: 'Accenture (a 1,000-person FDE workforce on nearly 50,000 Google Cloud-skilled people), Deloitte, Capgemini, Cognizant (Diamond), TCS, Infosys, HCLTech. [!fact]' },
          ] },
          { head: { zh: 'Boutique／region SI', en: 'Boutique / regional SI' }, cells: [
            { zh: '單一雲嘅深度工程；resale margin 加項目加 managed services。人手結構扁平，多數有證書。[!conv]', en: 'Deep single-cloud engineering; resale margin plus projects plus managed services. Flatter staffing, mostly certified engineers. [!conv]' },
            { zh: 'Lead 同 pipeline、POC 資金、同本地 seller 嘅關係、tier 同 competency 嘅認可。', en: 'Leads and pipeline, POC funding, relationships with the local sellers, tier and competency recognition.' },
            { zh: 'APAC：Cloud Ace（Diamond 兼 MSP；越南 BIDV）、GoPomelo（Premier；泰國、新加坡、越南、馬來西亞、香港）。[!fact]', en: 'APAC: Cloud Ace (Diamond and MSP; BIDV in Vietnam), GoPomelo (Premier; Thailand, Singapore, Vietnam, Malaysia, Hong Kong). [!fact]' },
          ] },
          { head: { zh: 'AI-native services 公司', en: 'AI-native services firm' }, cells: [
            { zh: '細而資深嘅團隊，起一個 AI 系統再營運；outcome 或者 subscription 收費；睇每人收入多過睇人數。[!conv]', en: 'Small senior teams that build and then operate an AI system; outcome or subscription pricing; revenue per head matters more than headcount. [!conv]' },
            { zh: 'Sandbox credits、技術培訓、轉介，同埋接觸到大企業客戶。', en: 'Sandbox credits, technical upskilling, referrals, and access to enterprise accounts.' },
            { zh: 'Google 自己列嘅「AI-native services partners」：Altimetrik、Artefact、Covasant、deepsense.ai、Distyl.ai、Northslope、Quantium、Tribe.ai、Tryolabs。66degrees 約兩成員工係 FDE。[!fact]', en: 'Google’s own “AI-native services partners” list: Altimetrik, Artefact, Covasant, deepsense.ai, Distyl.ai, Northslope, Quantium, Tribe.ai, Tryolabs. About a fifth of 66degrees’ workforce are FDEs. [!fact]' },
          ] },
          { head: 'ISV', cells: [
            { zh: '軟件 authorization 或 subscription；自己嘅產品跑喺雲上面，客戶用得多，ISV 同雲都賺。', en: 'Software licences or subscriptions; its product runs on the cloud, so more customer usage earns for both.' },
            { zh: 'Marketplace 上架同 commit drawdown（客戶可以用已承諾嘅雲預算買佢）、seller 幫手 co-sell、技術整合。', en: 'A Marketplace listing with commit drawdown (customers can buy it from cloud budget already committed), sellers who co-sell it, technical integration.' },
            { zh: 'Agent Gallery／Marketplace 上有 agent 嘅公司包括 Salesforce、ServiceNow、Workday、Atlassian、Adobe。[!fact]', en: 'Firms with agents listed in the Agent Gallery / Marketplace include Salesforce, ServiceNow, Workday, Atlassian and Adobe. [!fact]' },
          ] },
          { head: { zh: 'Reseller／distributor', en: 'Reseller / distributor' }, cells: [
            { zh: '做雲服務嘅 contract 同出賬方，賺差價同 rebate。Margin 薄：單位數至十幾 %，單愈大愈薄。[!conv]', en: 'The contracting and billing party for the cloud; earns the spread and rebates. Margins are thin: single digits to low teens, thinner as deals grow. [!conv]' },
            { zh: 'Discount 同 rebate、信貸條款、出賬工具。', en: 'Discount and rebates, credit terms, billing tooling.' },
            { zh: 'SADA（2023 年底被 Insight 收購，而家用 Insight 品牌；收購金額係二手報道）。', en: 'SADA (acquired by Insight in late 2023 and now branded Insight; the price is reported second-hand).' },
          ] },
          { head: { zh: 'MSP（managed service provider）', en: 'MSP (managed service provider)' }, cells: [
            { zh: '3–5 年 contract 幫客戶營運 platform；unit price 低啲但可預測，靠自動化同 offshore 逐年改善 margin。[!conv]', en: 'Runs the platform for the customer on 3–5-year terms; a lower rate but predictable, with margin improving through automation and offshoring. [!conv]' },
            { zh: '長期 account 擁有權、營運工具、同埋客戶 renewal 嘅保護。', en: 'Long-term account ownership, operations tooling, and protection at renewal.' },
            { zh: 'Cloud Ace 喺 Google 客戶頁被稱為「Diamond Partner and MSP」。[!fact]', en: 'Cloud Ace is described on a Google customer page as a “Diamond Partner and MSP”. [!fact]' },
          ] },
        ],
        caption: { zh: '一間公司可以同時係幾種：好多 boutique 又 resell、又做項目、又做 managed services。分類嘅用處係睇清楚佢邊一樣最賺錢，因為嗰樣先決定佢嘅行為。', en: 'One firm can be several of these: many boutiques resell, run projects and offer managed services. The value of the taxonomy is seeing which line earns the most, because that line drives behaviour.' },
      },
    },

    { t: 'h', id: 'revenue-mechanics', text: { zh: '收入機制：utilization、realisation、leverage', en: 'Revenue mechanics: utilization, realisation, leverage' } },
    {
      t: 'concept',
      c: {
        id: 'billable-utilization',
        title: { zh: 'Billable utilization（可收費使用率）', en: 'Billable utilization' },
        en: 'Billable utilization',
        oneLine: { zh: '可用時數入面，有幾多 % 收到客戶錢。Services 公司最敏感嘅一個數。', en: 'The share of available hours that a client pays for. The most sensitive number in a services firm.' },
        plain: {
          zh: `**utilization = billable hours ÷ available hours**。分母有幾種計法：全年 2,080 小時、慣常嘅 2,000 小時、或者扣咗假期之後嘅時數。所以聽到一個數，第一句要問「用乜嘢做分母」。

行內目標 [!conv]：analyst／consultant 80–90%，senior／manager 70–80%，senior manager／director 50–65%，partner 20–40%；全公司計 billable 人手大約 70–75%。

姊妹 metric **realisation（實收率）**：實際 bill 到嘅金額 ÷（標準價 × 做咗嘅工時），健康水平 85–95% [!conv]。**每人收入 = billable hours × bill rate × realisation**。`,
          en: `**utilization = billable hours ÷ available hours**. The denominator varies: 2,080 hours a year, the customary 2,000, or hours net of leave. So the first question on hearing a number is “on what basis?”.

Conventional targets [!conv]: analyst/consultant 80–90%, senior/manager 70–80%, senior manager/director 50–65%, partner 20–40%; firm-wide about 70–75% on billable headcount.

Its sibling is **realisation**: the amount actually billed ÷ (standard rate × hours worked), healthy at 85–95% [!conv]. **Revenue per consultant = billable hours × bill rate × realisation**.`,
        },
        analogy: {
          zh: `好似酒店入住率：間房嘅成本每晚都要畀，今晚冇人住，呢晚嘅收入永遠追唔返。唔啱嘅地方：房唔會辭職。人長期 95% utilization 會走，長期坐 bench 都會走；而且「唔 billable」嘅時間有一部分係投資（考證書、pre-sales），唔係浪費。`,
          en: `Like hotel occupancy: the room costs the same every night, and a night unsold is gone for good. Where it breaks: rooms do not resign. People leave after a long stretch at 95%, and after a long stretch on the bench; and part of the non-billable time is investment (certification, pre-sales), not waste.`,
        },
        bridge: {
          zh: `你買 provisioned throughput 或者 reservation GPU：有冇 request 入嚟，capacity 都照計錢。Utilization 就係同一回事，只係「capacity」換成人嘅工時，而 loaded cost 就係嗰張固定賬單。`,
          en: `Think of provisioned throughput or reserved GPUs: you pay for the capacity whether or not requests arrive. Utilization is the same idea with people’s hours as the capacity and loaded cost as the fixed bill.`,
        },
        flow: {
          title: { zh: '一個 consultant 嘅一年（示意）', en: 'One consultant’s year (illustrative)' },
          cols: [
            { label: { zh: '全年', en: 'Year' }, nodes: [{ id: 'y', label: { zh: '260 個工作天', en: '260 working days' }, sub: '2,080 h', kind: 'neutral' }] },
            { label: { zh: '可用', en: 'Available' }, nodes: [{ id: 'a', label: { zh: '225 日', en: '225 days' }, sub: '1,800 h', kind: 'source', note: { zh: '減 35 日年假同公眾假期。', en: 'Less 35 days of leave and public holidays.' } }] },
            { label: { zh: '可收費', en: 'Billable' }, nodes: [
              { id: 'b', label: { zh: '180 日', en: '180 days' }, sub: '1,440 h · 80%', kind: 'transform', note: { zh: '1,440 ÷ 1,800 = 80%。如果用 2,000 小時做分母就係 72%。', en: '1,440 ÷ 1,800 = 80%. On a 2,000-hour basis the same person is at 72%.' } },
              { id: 'n', label: { zh: '45 日唔收費', en: '45 days unbilled' }, sub: { zh: '培訓 · 內部 · bench', en: 'training · internal · bench' }, kind: 'neutral', note: { zh: '10 日培訓、15 日內部同 pre-sales、20 日 bench。', en: '10 days training, 15 days internal and pre-sales, 20 days bench.' } },
            ] },
            { label: { zh: '收入', en: 'Revenue' }, nodes: [{ id: 'r', label: '$216,000', sub: { zh: '× $150 × 實收 100%', en: '× $150 × 100% realised' }, kind: 'analytics' }] },
            { label: { zh: 'Gross margin', en: 'Gross profit' }, nodes: [{ id: 'g', label: '$66,000', sub: '30.6%', kind: 'app', note: { zh: '減每年 loaded cost $150,000。打和 utilization 係 55.6%。', en: 'Less a loaded cost of $150,000 a year. Break-even utilization is 55.6%.' } }] },
          ],
          edges: [{ from: 'y', to: 'a' }, { from: 'a', to: 'b' }, { from: 'a', to: 'n', dashed: true }, { from: 'b', to: 'r' }, { from: 'r', to: 'g' }],
          caption: { zh: '[!illus] 全部係示意數字。自己拉下啲數：[utilization 計算機](/gcp/partners/calculators/)。', en: '[!illus] All numbers are illustrative. Move them yourself in the [utilization calculator](/gcp/partners/calculators/).' },
        },
        example: {
          zh: `[!illus] 一個 20 人嘅 data practice，每小時 $150、每人 loaded cost $150,000。Utilization 80% 嗰陣，收入 $4.32M、gross margin $1.32M。如果每人多 20 日 bench，utilization 跌到 71%，gross margin 變 $0.84M。Utilization 跌 9 點，gross margin 跌 36%。`,
          en: `[!illus] A 20-person data practice at $150 an hour and $150,000 loaded cost per head. At 80% utilization it makes $4.32M revenue and $1.32M gross profit. Add 20 bench days per person and utilization falls to 71%, gross profit to $0.84M. Nine points of utilization cost 36% of the profit.`,
        },
        why: {
          zh: `你叫 partner「留一隊人俾 Google 呢張單」，即係叫佢將 utilization 拉低。Google 嘅 POC 資金對 partner 嚟講，唔只係幫客戶減價，仲改變咗佢 bench 嗰盤數 [!conv]。識得用呢個角度講，practice lead 先會覺得你明佢。`,
          en: `Asking a partner to “hold a team for this Google deal” is asking it to take utilization down. To the partner, Google’s POC funding is not just a discount for the customer; it changes the partner’s bench arithmetic [!conv]. A practice lead hears that you understand the business when you frame it that way.`,
        },
        relates: [
          { label: 'Realisation', note: { zh: 'Utilization 高但 realisation 低，通常係 fixed-price 項目超支：工時記咗，但收唔到錢。', en: 'High utilization with low realisation usually means fixed-price overruns: the hours are booked but not paid for.' } },
          { label: { zh: 'Practice bench', en: 'Practice bench' }, note: { zh: 'Bench 係 utilization 嘅另一面：為未來嘅單預先養人。', en: 'The bench is the other face of utilization: people held ahead of future work.' } },
          { label: { zh: 'Leverage（金字塔）', en: 'Leverage (the pyramid)' }, note: { zh: '唔同層級嘅 utilization 目標唔同；blended margin 由底層賺返嚟。', en: 'Targets differ by level; the blended margin is earned by the base.' } },
          { label: { zh: '計算機', en: 'Calculators' }, note: { zh: '項目損益同 utilization 兩個計算機。', en: 'The project P&L and utilization calculators.' }, href: '/gcp/partners/calculators/' },
        ],
        misconceptions: [
          { wrong: { zh: 'Utilization 愈高愈好。', en: 'Higher utilization is always better.' }, right: { zh: '長期高過 85–90%，就冇時間考證書、做 pre-sales、接下一張單，流失率亦會升。一個 95% 嘅 practice 係接唔到你下一個機會嘅 practice。', en: 'Held above 85–90%, there is no time for certification, pre-sales or the next deal, and attrition rises. A practice at 95% is a practice that cannot staff your next opportunity.' } },
          { wrong: { zh: 'Utilization 就等於 margin。', en: 'Utilization equals margin.' }, right: { zh: 'Margin 仲睇 bill rate、realisation 同人手成本組合。90% utilization 但打咗大 discount，可以賺少過 75% 收足價。', en: 'Margin also depends on bill rate, realisation and cost mix. A team at 90% on heavily discounted rates can earn less than one at 75% on full rates.' } },
          { wrong: { zh: '印度 IT 公司報 80% 以上，SPI 平均得 66%，即係後者管得差。', en: 'Indian IT firms report over 80% and the SPI average is 66%, so the latter are badly run.' }, right: { zh: '定義同樣本唔同。Offshore delivery 工廠通常只計 delivery 人員，甚至扣走 trainee；SPI 嘅調查對象偏向中型公司同軟件商嘅 PS 團隊。比較之前先對齊分母。', en: 'Different definitions and samples. Offshore delivery factories usually count delivery staff only, sometimes excluding trainees; SPI’s survey leans toward mid-size firms and software vendors’ PS teams. Align the denominator before comparing.' } },
        ],
        levels: {
          l100: { zh: 'Services 公司賣嘅係工時。Utilization 係賣得出嘅比例，跌幾點，利潤就跌好多。', en: 'Services firms sell hours. Utilization is the share that gets sold, and a few points of it move profit a lot.' },
          l200: { zh: `人工係固定成本，所以收入每跌一蚊，gross margin 就跌一蚊。行內經驗：全公司 utilization 每一點，大約值 1–1.5 點 delivery gross margin [!conv]。打和 utilization = loaded cost ÷（bill rate × realisation）。`, en: `Payroll is fixed, so each dollar of revenue lost is a dollar of gross profit lost. Rule of thumb: one point of firm-wide utilization is worth about 1–1.5 points of delivery margin [!conv]. Break-even utilization = loaded cost ÷ (bill rate × realisation).` },
          l300: { zh: `[!fact] SPI 2026 benchmark（509 間公司）：2025 年平均 billable utilization 66.4%，係調查史上最低（2021 年 73.2%）；表現最好嘅一批 75.0%，其餘 64.9%；平均 EBITDA 9.9%，對比 SPI 預期嘅 15%。要留意三樣：分母（2,000 定 2,080 定淨時數）；「productive non-billable」（證書、pre-sales、solution 開發）同真正閒置要分開報；fixed-price 超支會令 utilization 好睇但 realisation 差。`, en: `[!fact] SPI’s 2026 benchmark (509 organisations): average billable utilization was 66.4% in 2025, the lowest in the survey’s history (73.2% in 2021); high performers 75.0%, the rest 64.9%; average EBITDA 9.9% against SPI’s 15% expectation. Watch three things: the denominator (2,000, 2,080 or net hours); “productive non-billable” time (certification, pre-sales, solution build) reported separately from true idle time; and fixed-price overruns, which flatter utilization while realisation suffers.` },
        },
        money: {
          google: { zh: 'Google 唔靠 partner 嘅 utilization 賺錢，但 partner 有冇人手，決定 consumption 幾快到。', en: 'Google does not earn from a partner’s utilization, but the partner’s free capacity decides how fast consumption arrives.' },
          partner: { zh: '每一日 bench 係一日嘅 bill rate 冇咗，成本照畀。Pipeline 可見度同資金係兩樣最直接減 bench 嘅嘢。', en: 'Each bench day is a day’s bill rate lost with the cost still paid. Pipeline visibility and funding are the two things that reduce bench most directly.' },
        },
        say: `When I ask a partner to hold a team for a Google pursuit, I know I'm asking them to take utilization down. So I come with the pipeline or the funding that pays for those unbilled weeks.`,
        check: {
          q: { zh: '一個 partner 嘅 Google practice 報 92% utilization。作為 Google 嘅 partner manager，你第一樣擔心乜？', en: 'A partner’s Google practice reports 92% utilization. As Google’s partner manager, what is your first concern?' },
          options: [
            { zh: '冇嘢要擔心，呢個係健康嘅數', en: 'Nothing; that is a healthy number' },
            { zh: '佢冇餘力做 pre-sales、考證書同接下一張單，仲有流失風險', en: 'It has no slack for pre-sales, certification or the next deal, and attrition risk is rising' },
            { zh: '佢嘅 bill rate 一定係太低', en: 'Its bill rates must be too low' },
            { zh: '佢好快會要求更多資金', en: 'It will soon ask for more funding' },
          ],
          answer: 1,
          explain: { zh: '對 partner 嘅 CFO 嚟講 92% 好靚，但對你嚟講，呢個 practice 已經冇 capacity。你下一個機會要等人，或者要 partner 再請人。', en: 'To the partner’s CFO 92% looks excellent. To you it means the practice has no capacity: your next opportunity waits for people, or the partner must hire.' },
        },
      },
    },
    {
      t: 'p',
      body: {
        zh: `**Leverage（槓桿）**係第二個機制。一個 partner 帶住幾多人：策略 consultant 大約 1 : 6–10，SI 可以去到 1 : 20–40 以上 [!conv]。Partner 層自己嗰盤數通常係蝕嘅（佢嘅時間用嚟賣嘢），利潤由下面嗰層賺返嚟。所以 AI 首先壓嘅係金字塔底層：初級工時少咗，如果價錢仲係跟工時走，成座塔嘅 gross margin 會跌。拉下面個 model 睇。`,
        en: `**Leverage** is the second mechanism: how many people one partner carries. Strategy firms run about 1 : 6–10, SIs 1 : 20–40 or more [!conv]. The partner layer usually loses money on its own (partner time goes on selling); the profit is earned by the layers below. That is why AI presses on the base of the pyramid first: with fewer junior hours, if price still follows hours, the whole pyramid’s margin falls. Try it in the model below.`,
      },
    },
    {
      t: 'widget', id: 'partners/pyramid',
      caption: {
        zh: `試兩樣：(1) 將 AI 慳工時拉到 30%，喺 T&M 同 fixed price 之間切換，睇 gross margin 由跌變升。(2) 將 offshore 拉到 50%：綜合 gross margin 跌，因為收入細咗但 partner 同 manager 嘅成本冇變。Offshore 每小時嘅 gross margin 高啲，但金額細好多；要靠平價贏到更多量先划算。將 consultant 人數加到 25，就見到每個 partner 嘅 gross margin 超返起點。`,
        en: `Try two things. (1) Set the AI saving to 30% and switch between T&M and fixed price: the margin goes from falling to rising. (2) Set offshore to 50%: the blended margin falls, because revenue shrinks while partner and manager cost does not. Offshore earns a higher margin percentage per hour but far fewer dollars; it pays only when the lower price wins more volume. Raise consultants to 25 and gross profit per partner passes where it started.`,
      },
    },
    {
      t: 'matrix',
      m: {
        title: { zh: '三種 margin，同上市公司嘅實數', en: 'Three margins, with public-company figures' },
        cols: [{ zh: '公司（最近財年）', en: 'Company (latest fiscal year)' }, { zh: '收入', en: 'Revenue' }, { zh: 'Gross margin', en: 'Gross margin' }, { zh: 'Operating margin', en: 'Operating margin' }, { zh: '其他', en: 'Other' }],
        rows: [
          { head: 'Accenture FY2026', cells: ['US$74.2B, +6%', { zh: '業績摘要冇列', en: 'Not in the release summary' }, { zh: 'GAAP 15.4%；經調整 15.8%', en: 'GAAP 15.4%; adjusted 15.8%' }, { zh: '約 814,000 人，即每人收入約 US$91k（自行計算）[!fact]', en: 'About 814,000 people, so roughly US$91k revenue per head (own arithmetic) [!fact]' }] },
          { head: 'Globant FY2025', cells: ['US$2,454.9M, +1.6%', { zh: 'IFRS 35.0%；經調整 37.9%', en: 'IFRS 35.0%; adjusted 37.9%' }, { zh: '經調整 15.2%', en: 'Adjusted 15.2%' }, { zh: '26,906 名 IT 專業人員，每人約 US$91k（自行計算）；AI Pods ARR US$20.6M [!fact]', en: '26,906 IT professionals, about US$91k each (own arithmetic); AI Pods ARR US$20.6M [!fact]' }] },
          { head: 'EPAM FY2025', cells: ['US$5.457B, +15.4%', { zh: 'Q4 GAAP 30.1%', en: 'Q4 GAAP 30.1%' }, '—', { zh: 'Q4 utilization 75.4%。二手來源，引用前要核實。', en: 'Q4 utilization 75.4%. Secondary source; check before quoting.' }] },
          { head: 'Infosys FY2026', cells: ['US$20,158M, +3.1% cc', '—', { zh: '20.3%（IFRS）', en: '20.3% (IFRS)' }, { zh: 'Utilization 84.4%（唔計 trainee）。二手來源。', en: 'Utilization 84.4% excluding trainees. Secondary source.' }] },
          { head: 'TCS FY2026', cells: [{ zh: '約 US$30B, +4.6%', en: 'About US$30B, +4.6%' }, '—', '25%', { zh: '人數 584,519。二手來源。', en: 'Headcount 584,519. Secondary source.' }] },
        ],
        caption: {
          zh: `**Gross margin** = 收入減 delivery 人手成本（包埋 bench）。**Contribution margin** = 再減 practice 自己嘅直接開支（practice 管理層、pre-sales、專屬培訓），即係呢個 practice 對公司總部開支嘅貢獻；各公司定義唔同 [!conv]。**Operating margin** = 再減 sales 同行政開支。讀法 [!conv]：以本地人手為主嘅 consultant 公司大約 30–35% gross、13–16% operating；靠 offshore 嘅印度公司 operating 20–25%，utilization 喺八十出頭。差距就係金字塔同工資差。`,
          en: `**Gross margin** = revenue less delivery payroll (bench included). **Contribution margin** = less the practice’s own direct costs (practice leadership, pre-sales, dedicated training), that is, what the practice contributes toward firm overhead; definitions vary by firm [!conv]. **Operating margin** = less sales and administration. How to read the table [!conv]: onshore-heavy consultancies run about 30–35% gross and 13–16% operating; offshore-leveraged Indian firms run 20–25% operating on utilization in the low 80s. The gap is the pyramid and the wage difference.`,
        },
      },
    },

    { t: 'h', id: 'contract-types', text: { zh: 'Contract 類型：邊個揹風險', en: 'Contract types: who carries the risk' } },
    {
      t: 'concept',
      c: {
        id: 'contract-types',
        title: { zh: 'T&M、fixed price、outcome-based', en: 'T&M vs fixed price vs outcome-based' },
        en: 'Time & materials vs fixed price vs outcome-based',
        oneLine: { zh: '同一份工作嘅三種 pricing。分別在於邊個揹 delivery 風險，同邊個袋走生產力提升。', en: 'Three ways to price the same work. They differ in who carries delivery risk and who keeps productivity gains.' },
        plain: {
          zh: `- **Time & materials（T&M）**：客戶畀工時 × unit price。工時超咗係客戶嘅問題。Partner 嘅 margin 穩定，但有上限。
- **Fixed price**：客戶畀一個 delivery 物嘅價錢。工時超咗係 partner 嘅問題。Margin 可以比 T&M 高 5–15 點，亦可以變負數 [!conv]。
- **Outcome-based**：收費同業務成果掛鈎（慳咗幾多成本、deflect 咗幾多 ticket）。Partner 揹工時風險再加成果風險，而成果有一部分取決於客戶（data、採用率）。

JD 講「billable vs. fixed-price outcome margins」，講緊嘅就係呢條軸：由賣工時，去到賣結果。`,
          en: `- **Time & materials (T&M)**: the client pays hours × rate. An overrun is the client’s problem. The partner’s margin is stable and capped.
- **Fixed price**: the client pays a price for a deliverable. An overrun is the partner’s problem. Margin can be 5–15 points above T&M, or negative [!conv].
- **Outcome-based**: the fee is tied to a business result (cost removed, tickets deflected). The partner carries effort risk plus outcome risk, and part of the outcome depends on the client (data, adoption).

When the JD says “billable vs. fixed-price outcome margins”, this is the axis it means: from selling hours to selling results.`,
        },
        analogy: {
          zh: `的士咪錶、機場接送包價、同「趕到班機先收錢」。唔啱嘅地方：做項目嗰陣，塞唔塞車有一半係乘客話事。客戶幾時開放 data、幾時俾環境、幾時簽收，都直接影響工時。`,
          en: `A taxi meter, a fixed airport transfer, and “pay only if you make the flight”. Where it breaks: on a project the passenger controls half the traffic. When the client opens up data, provides environments and signs off all drive the effort.`,
        },
        bridge: {
          zh: `同 LLM pricing 一樣：按 token 收費（T&M）、按 seat 月費（fixed）、按解決咗嘅 ticket 收費（outcome）。按 token 賣嘅一方唔介意你用多咗；包價嗰方就想你愈有效率愈好。誘因跟住 pricing 單位走。`,
          en: `It maps onto LLM pricing: per token (T&M), per seat per month (fixed), per resolved ticket (outcome). The per-token seller does not mind your waste; the flat-price seller wants you efficient. Incentives follow the unit of charge.`,
        },
        flow: {
          title: { zh: '風險喺邊個身上，margin 就係乜形狀', en: 'Who holds the risk sets the shape of the margin' },
          cols: [
            { label: { zh: 'Contract', en: 'Contract' }, nodes: [
              { id: 'tm', label: 'T&M', sub: { zh: '工時 × unit price', en: 'hours × rate' }, kind: 'source' },
              { id: 'fp', label: 'Fixed price', sub: { zh: 'Delivery 物 pricing', en: 'price per deliverable' }, kind: 'transform' },
              { id: 'ob', label: 'Outcome', sub: { zh: '按成果收費', en: 'fee per result' }, kind: 'ai' },
            ] },
            { label: { zh: '邊個揹風險', en: 'Risk sits with' }, nodes: [
              { id: 'r1', label: { zh: '客戶：工時', en: 'Client: effort' }, kind: 'neutral', note: { zh: '客戶要自己管 scope；partner 冇誘因做快啲。', en: 'The client must manage scope; the partner has no incentive to go faster.' } },
              { id: 'r2', label: { zh: 'Partner：工時', en: 'Partner: effort' }, kind: 'neutral', note: { zh: 'Partner 用 change order 同 acceptance criteria 保護自己。', en: 'The partner defends itself with change orders and acceptance criteria.' } },
              { id: 'r3', label: { zh: 'Partner：工時＋成果', en: 'Partner: both risks' }, kind: 'neutral', note: { zh: '最難係定義成果同 baseline，同客戶 data 或採用率唔到位嗰陣邊個負責。[!conv]', en: 'The hard part is defining the outcome and its baseline, and who pays when the client’s data or adoption falls short. [!conv]' } },
            ] },
            { label: { zh: 'Margin 形狀', en: 'Margin shape' }, nodes: [
              { id: 'm1', label: { zh: '平、有上限', en: 'Flat, capped' }, kind: 'analytics' },
              { id: 'm2', label: { zh: '分佈，有長尾', en: 'Spread with a tail' }, kind: 'analytics', note: { zh: '平均可能高過 T&M，但睇平均唔夠：要睇蝕本嗰條尾有幾長。', en: 'The mean may beat T&M, but the mean is not enough: look at how long the loss tail is.' } },
              { id: 'm3', label: { zh: '分佈最闊', en: 'The widest spread' }, kind: 'analytics' },
            ] },
            { label: { zh: 'AI 慳工時歸邊個', en: 'AI saving goes to' }, nodes: [
              { id: 'a1', label: { zh: '客戶', en: 'The client' }, kind: 'app', note: { zh: '工時少咗，bill 都少咗。Partner 愈有效率，收入愈少。', en: 'Fewer hours means a smaller bill. The more efficient the partner, the less it earns.' } },
              { id: 'a2', label: 'Partner', kind: 'app', note: { zh: '價錢不變，成本跌。直到下次 renewal 客戶壓價為止。', en: 'Price holds, cost falls. Until the client presses on price at renewal.' } },
            ] },
          ],
          edges: [
            { from: 'tm', to: 'r1' }, { from: 'fp', to: 'r2' }, { from: 'ob', to: 'r3' },
            { from: 'r1', to: 'm1' }, { from: 'r2', to: 'm2' }, { from: 'r3', to: 'm3' },
            { from: 'm1', to: 'a1' }, { from: 'm2', to: 'a2' }, { from: 'm3', to: 'a2' },
          ],
        },
        example: {
          zh: `[!illus] 一個估 2,500 小時嘅項目，loaded cost 每小時 $80，報價 $300,000（即隱含 $120／小時）。準時完成：gross margin 33.3%，T&M 同 fixed price 一樣。超支 20%：fixed price 跌到 20.0%，T&M 仲係 33.3%（客戶畀多咗）。超支 50%：fixed price 打和。反過嚟，AI 工具慳到 20% 工時：fixed price gross margin 由 $100,000 升到 $140,000；T&M 就由 $100,000 跌到 $80,000，因為 bill 少咗。`,
          en: `[!illus] A project estimated at 2,500 hours, loaded cost $80 an hour, priced at $300,000 (an implied $120 an hour). On time: 33.3% margin under either contract. A 20% overrun: fixed price falls to 20.0%, T&M stays at 33.3% (the client pays more). A 50% overrun: fixed price breaks even. In the other direction, AI tooling saves 20% of the effort: fixed-price gross profit rises from $100,000 to $140,000; T&M falls from $100,000 to $80,000, because less is billed.`,
        },
        why: {
          zh: `AI 令「工時」變成一個差嘅 pricing 單位，公開證據 [!fact]：Globant 將 AI Pods 用每個 pod 月費、token 計量 capacity 嘅方式賣，FY2025 有 US$20.6M ARR，CEO 話公司由按 seat 轉向按 token subscription；Bain 預期 AI-native delivery 會令 renewal 壓價超過以往嘅 20–30%；Gartner analyst 話 vendor 而家普遍預先承諾每年慳 5–10% 成本；Capgemini 直頭將角色叫做「Outcome Deployed Engineers」。但轉變唔係一刀切：TCS CEO（2025 年 7 月）話有啲客戶由 T&M 開始再轉 fixed price，亦有啲「prefer to do it on T&M」。

對 partner manager 最有用嘅一點：**contract 類型決定 partner 同 Google 喺時間上啱唔啱 line**。Fixed price 或者 outcome 嘅 partner 想快啲 acceptance，同 Google 想快啲上 production 一致；T&M 嘅 partner 冇呢個誘因。`,
          en: `AI makes the hour a poor unit of charge, and the public evidence says so [!fact]: Globant sells AI Pods as a monthly subscription per pod with token-metered capacity, reported US$20.6M of ARR from them in FY2025, and its CEO describes a move from seat-based to token-based subscription; Bain expects AI-native delivery to push renewal price compression beyond the usual 20–30%; a Gartner analyst says providers now commonly commit to 5–10% annual cost reductions upfront; Capgemini named the role “Outcome Deployed Engineers”. The shift is not uniform: TCS’s CEO (July 2025) said some clients start on T&M and move to fixed price, while some “prefer to do it on T&M”.

The most useful point for a partner manager: **the contract type decides whether the partner’s clock matches Google’s**. A fixed-price or outcome partner wants acceptance fast, which matches Google’s wish for production fast; a T&M partner has no such incentive.`,
        },
        relates: [
          { label: 'Change order', note: { zh: 'Fixed-price 項目保住 margin 嘅主要工具。', en: 'The main margin defence on fixed-price work.' } },
          { label: 'Realisation', note: { zh: 'Fixed-price 超支會以 realisation 下跌嘅形式出現。', en: 'A fixed-price overrun shows up as falling realisation.' } },
          { label: { zh: 'Fixed-price 計算機', en: 'Fixed-price calculator' }, note: { zh: '睇超支分佈同 AI 慳工時嘅效果。', en: 'See the overrun distribution and the effect of an AI saving.' }, href: '/gcp/partners/calculators/' },
        ],
        misconceptions: [
          { wrong: { zh: 'Fixed price 嘅 margin 高啲。', en: 'Fixed price has the higher margin.' }, right: { zh: '佢有較高嘅上限，同一條會蝕本嘅尾。冇 scope 控制同 change order 紀律，預期 margin 可以低過 T&M。要睇分佈。', en: 'It has a higher ceiling and a loss-making tail. Without scope control and change-order discipline the expected margin can be below T&M. Look at the distribution.' } },
          { wrong: { zh: 'Outcome-based 對客戶一定好，所以客戶一定鍾意。', en: 'Outcome-based is always better for the client, so clients love it.' }, right: { zh: '好多 CFO 要嘅係可預測。Bain 亦指出 token 嘅定義未清晰、pricing 要俾 CFO 預計得到 [!fact]。定義成果同 baseline 本身就係一輪談判。', en: 'Many CFOs want predictability first. Bain also notes that token definitions are unclear and pricing must be predictable for CFOs [!fact]. Defining the outcome and its baseline is a negotiation in itself.' } },
          { wrong: { zh: 'T&M 就嚟冇人用。', en: 'T&M is about to disappear.' }, right: { zh: '成熟服務嘅 procurement 方式變得慢；新類別（例如 agent delivery）先容易用新 pricing。兩種會並存好耐。', en: 'Buying patterns for established services change slowly; new categories (agent delivery, for example) adopt new pricing more easily. The two will coexist for a long time.' } },
        ],
        levels: {
          l100: { zh: 'T&M 賣工時，風險喺客戶；fixed price 賣結果，風險喺 partner。AI 令行業由前者行去後者。', en: 'T&M sells hours and the client holds the risk; fixed price sells a result and the partner holds it. AI is moving the industry from the first to the second.' },
          l200: { zh: `Fixed-price margin =（價錢 − 實際工時 × 成本 unit price）÷ 價錢。打和超支 = 價錢 ÷ 計劃成本 − 1。風險來源 [!conv]：scope 含糊、客戶依賴（data access、環境、簽收）、change control 弱。`, en: `Fixed-price margin = (price − actual effort × cost rate) ÷ price. Break-even overrun = price ÷ planned cost − 1. The risk drivers [!conv]: ambiguous scope, client dependencies (data access, environments, sign-off) and weak change control.` },
          l300: { zh: `睇一個 partner 嘅 contract 組合：fixed price 佔比高，代表佢有估算同 delivery 紀律，亦代表佢對客戶嗰邊嘅延誤好敏感（data 未準備好，蝕嘅係佢）。Infosys 嘅 fixed-price 收入佔比據報喺 2025 年 3 月係 54%（二手來源）。Outcome contract 要寫清楚四樣：量度 metric、baseline、歸因方法、客戶責任未履行嗰陣點處理。Managed services（3–5 年）係另一條路：unit price 低啲，但 margin 隨住自動化逐年改善 [!conv]。`, en: `Read a partner’s contract mix: a high fixed-price share signals estimating and delivery discipline, and also sensitivity to client-side delay (if the data is not ready, the partner pays). Infosys’ fixed-price share was reported at 54% of revenue in March 2025 (secondary source). An outcome contract must pin down four things: the metric, the baseline, the attribution method, and what happens when the client misses its obligations. Managed services (3–5 years) is the other route: a lower rate with margin that improves as automation grows [!conv].` },
        },
        money: {
          google: { zh: 'Google 嘅收入喺 go-live 之後先開始。一個包價嘅 partner 同 Google 一樣想早啲 acceptance。', en: 'Google’s revenue starts after go-live. A partner on a fixed price wants early acceptance just as Google does.' },
          partner: { zh: 'Fixed price 之下，AI 慳到嘅工時係 partner 嘅利潤；T&M 之下就係少咗收入。呢個係 partner 自己轉型嘅財務理由。', en: 'Under fixed price the hours AI saves are the partner’s profit; under T&M they are lost revenue. That is the partner’s own financial case for changing its model.' },
        },
        say: `On time and materials the client carries the effort risk and the partner's margin is flat. On fixed price the partner carries it, so the margin is a distribution with a tail. That's also why a fixed-price partner wants production as fast as Google does.`,
        check: {
          q: { zh: '一間 SI 用咗 AI coding 工具，build 工時少咗 25%。邊種 contract 之下佢嘅 gross margin 會升？', en: 'An SI adopts AI coding tools and build effort falls 25%. Under which contract does its gross profit rise?' },
          options: [
            { zh: 'T&M，因為做得快咗', en: 'T&M, because it works faster' },
            { zh: 'Fixed price，因為價錢不變而成本跌', en: 'Fixed price, because the price holds while cost falls' },
            { zh: '兩種都升', en: 'Both' },
            { zh: '兩種都唔升', en: 'Neither' },
          ],
          answer: 1,
          explain: { zh: 'T&M 之下工時少咗，bill 亦少咗，gross margin 金額跌。Fixed price 之下慳到嘅成本全數變利潤，直到 renewal 時客戶要求分享。', en: 'Under T&M fewer hours means a smaller bill and less gross profit in dollars. Under fixed price the saving is all profit, until the client asks to share it at renewal.' },
        },
      },
    },

    { t: 'h', id: 'bench-fde', text: { zh: 'Bench 同 Forward Deployed Engineering', en: 'The bench and Forward Deployed Engineering' } },
    {
      t: 'concept',
      c: {
        id: 'practice-bench',
        title: { zh: 'Practice bench（預備人手）', en: 'Practice bench' },
        en: 'Practice bench',
        oneLine: { zh: 'Partner 為某一門技術預先請、預先 training 嘅人：有人工嘅存貨。', en: 'People a partner hires and trains ahead of demand for one technology: inventory with a salary.' },
        plain: {
          zh: `「Bench」有兩個意思。狹義：兩個項目之間冇工開嘅人。廣義（JD 講嘅「practice benches」）：一個 practice 可以隨時派出去嘅合資格人手。起一個 bench 係一項投資：人工喺有收入之前就要畀，考證書嘅時間又唔收費。一個 consultant 一個月冇 bill，蝕嘅就係成個月嘅 loaded cost，冇嘢抵銷 [!conv]。`,
          en: `“Bench” has two meanings. Narrow: people between projects with nothing to bill. Broad (the JD’s “practice benches”): the qualified people a practice can deploy at short notice. Building a bench is an investment: salaries are paid before revenue, and certification time is unbilled. A consultant unbilled for a month costs the full loaded month with nothing to offset it [!conv].`,
        },
        analogy: {
          zh: `航空公司開新航線之前要先有飛機同機組。唔啱嘅地方：飛機唔會俾人挖角，亦唔會自己轉去飛第二條線。Bench 上面嘅人會走；而一間 multi-cloud 嘅 partner 可以將同一批人轉去做 AWS 或 Azure 嘅單。你嘅真正 competitor 係 partner 內部另外兩個 practice lead。`,
          en: `An airline needs aircraft and crew before it opens a route. Where it breaks: aircraft are not poached and do not reassign themselves. People on a bench leave, and a multi-cloud partner can move the same people to AWS or Azure work. Your real competitors are the other two practice leads inside the partner.`,
        },
        bridge: {
          zh: `Warm pool 對 cold start：預先開定嘅 instance 要畀錢，但 request 一到就接得住。冇 bench 嘅 partner 就係 cold start，張單要等佢請人、training、考證書。`,
          en: `A warm pool versus a cold start: instances kept running cost money but take the request the moment it arrives. A partner with no bench is a cold start; the deal waits while it hires, trains and certifies.`,
        },
        flow: {
          title: { zh: 'Bench 嘅投資循環', en: 'The bench investment loop' },
          cols: [
            { label: { zh: '投入', en: 'Invest' }, nodes: [
              { id: 'hire', label: { zh: '請人／轉技能', en: 'Hire / reskill' }, kind: 'source' },
              { id: 'cert', label: { zh: '培訓、考證書', en: 'Train, certify' }, kind: 'ingest', note: { zh: '唔收費嘅時間。[!fact] Google Cloud Partner Network 嘅 competency 分 Capacity（證書同 sales credential）同 Capability（對已驗證成交機會嘅售前售後貢獻）。', en: 'Unbilled time. [!fact] A competency in the Google Cloud Partner Network has two dimensions: Capacity (certifications and sales credentials) and Capability (pre- and post-sales contribution to validated closed/won opportunities).' } },
            ] },
            { label: { zh: '等', en: 'Wait' }, nodes: [{ id: 'bench', label: 'Bench', sub: { zh: '成本照畀', en: 'cost keeps running' }, kind: 'neutral', note: { zh: '呢度每一個月都係純成本。Pipeline 可見度決定呢段幾長。', en: 'Every month here is pure cost. Pipeline visibility decides how long it lasts.' } }] },
            { label: { zh: '回收', en: 'Recover' }, nodes: [{ id: 'bill', label: { zh: '上項目', en: 'Staffed' }, sub: 'billable', kind: 'transform' }] },
            { label: { zh: '複利', en: 'Compound' }, nodes: [
              { id: 'ref', label: { zh: 'Reference、IP', en: 'References, IP' }, kind: 'analytics' },
              { id: 'tier', label: { zh: 'Tier、competency', en: 'Tier, competency' }, kind: 'gov' },
            ] },
            { label: { zh: 'Google 可以加嘅嘢', en: 'What Google can add' }, nodes: [
              { id: 'pipe', label: 'Pipeline', sub: { zh: 'named accounts', en: 'named accounts' }, kind: 'app', note: { zh: '最有價值嘅一樣：令 bench 嗰段時間縮短。', en: 'The most valuable input: it shortens the bench period.' } },
              { id: 'fund', label: { zh: '資金、培訓', en: 'Funding, training' }, kind: 'ai', note: { zh: '資金 funding 嘅係個別 engagement（workshop、POC、服務），唔係人工。比例同上限冇公開。', en: 'Funding pays for specific engagements (workshops, POCs, services), not salaries. Percentages and caps are not public.' } },
            ] },
          ],
          edges: [
            { from: 'hire', to: 'cert' }, { from: 'cert', to: 'bench' }, { from: 'bench', to: 'bill', animated: true }, { from: 'bill', to: 'ref' }, { from: 'bill', to: 'tier' },
            { from: 'pipe', to: 'bench', dashed: true }, { from: 'fund', to: 'cert', dashed: true },
          ],
        },
        example: {
          zh: `[!illus] 一個 20 人嘅 bench，每人 loaded cost $150,000，一年 $3M，即每月 $250,000。由請人到第一日 bill 如果要三個月，先沉咗 $750,000。之後喺 80% utilization、$150／小時之下，每年 gross margin $1.32M（每月 $110,000），大約七個月先賺返嗰 $750,000。Partner CEO 計嘅就係呢條數。`,
          en: `[!illus] A 20-person bench at $150,000 loaded cost each is $3M a year, $250,000 a month. If it takes three months from hiring to the first billed day, $750,000 is sunk first. After that, at 80% utilization and $150 an hour, gross profit is $1.32M a year ($110,000 a month), so it takes about seven months to earn the $750,000 back. That is the sum a partner CEO does.`,
        },
        why: {
          zh: `Bench 係 partner 要被「說服」先肯做嘅投資，而 partner manager 就係去說服嘅人。你拎得出嘅嘢：有名有姓嘅 account pipeline、頭幾個 engagement 嘅資金、培訓名額、同 seller 嘅引薦。Google 嘅 tier 門檻本身亦計 capacity：據 CRN 報道，Diamond 要 200 張專業證書（Google 冇公開確認嘅數字）。`,
          en: `A bench is an investment a partner has to be persuaded to make, and the partner manager is the one persuading. What you can bring: a named-account pipeline, funding for the first engagements, training seats, and introductions to sellers. Google’s tier thresholds also count capacity: CRN reports 200 professional certifications for Diamond (a press-reported figure, not confirmed on a Google page).`,
        },
        relates: [
          { label: 'Utilization', note: { zh: '起 bench 嘅頭幾個月，practice 嘅 utilization 一定難睇。', en: 'For the first months of a bench build, the practice’s utilization will look poor.' } },
          { label: { zh: 'Competency（前稱 specialization）', en: 'Competency (formerly specialization)' }, note: { zh: 'Google 用 capacity 同 capability 兩個維度量度 partner。', en: 'Google measures partners on two dimensions, capacity and capability.' }, href: '/gcp/partners/alignment/' },
          { label: { zh: '20 人 bench 決策練習', en: 'The 20-person bench exercise' }, note: { zh: '下一章最後嘅情境題。', en: 'The scenario that ends the next chapter.' }, href: '/gcp/partners/calculators/' },
        ],
        misconceptions: [
          { wrong: { zh: 'Bench 即係浪費。', en: 'A bench is waste.' }, right: { zh: '閒置係成本，但有準備嘅 capacity 係贏單嘅條件。問題唔係「有冇 bench」，而係「bench 幾耐先上到項目」。', en: 'Idle time is a cost, but ready capacity is a condition of winning. The question is not whether there is a bench but how long before it is staffed.' } },
          { wrong: { zh: 'Google 嘅資金會幫 partner 出 bench 嘅人工。', en: 'Google’s funding pays for the bench.' }, right: { zh: '公開資料入面，資金係跟個別 engagement 走（assessment、workshop、POC、delivery 服務）。佢減輕 bench 嘅成本，但唔會包起。', en: 'In the public record funding follows specific engagements (assessments, workshops, POCs, delivered services). It lightens the bench cost; it does not underwrite it.' } },
          { wrong: { zh: '證書多即係 delivery 能力強。', en: 'More certifications mean more delivery capability.' }, right: { zh: 'Google 自己嘅框架都將 capacity 同 capability 分開。證書話你知有幾多人；上咗 production 嘅 workload 先話你知做唔做得掂。', en: 'Google’s own framework separates capacity from capability. Certifications tell you how many people there are; workloads in production tell you whether they can deliver.' } },
        ],
        levels: {
          l100: { zh: 'Bench 係 partner 預先養住嘅專才。冇 bench 就接唔到單，但養住就要錢。', en: 'A bench is the specialists a partner keeps ready. Without one it cannot take the deal; keeping one costs money.' },
          l200: { zh: 'Bench 成本 = 人數 × loaded cost × 等待時間。payback 取決於 ramp 時間、穩定期 utilization 同 bill rate。Pipeline 可見度同資金係兩個槓桿。', en: 'Bench cost = heads × loaded cost × waiting time. Payback depends on ramp time, steady-state utilization and bill rate. Pipeline visibility and funding are the two levers.' },
          l300: { zh: `實際做法係分階段：先 6 人核心（由 AWS／Azure practice 轉技能，比新請快），見到兩三張已簽嘅 SOW 先加到 20。風險有三：技能錯配（請咗 data engineer，但單係 agent 開發）、被其他 practice 借走、流失。APAC 仲要加一樣：語言同當地監管經驗，令 bench 唔可以輕易跨國調動。`, en: `In practice a bench is staged: a core of six first (reskilled from the AWS or Azure practice, which is faster than hiring), growing to 20 only after two or three signed SOWs. Three risks: skill mismatch (data engineers hired, agent work sold), people borrowed by other practices, and attrition. APAC adds a fourth: language and local regulatory experience mean a bench does not move easily across borders.` },
        },
        money: {
          google: { zh: 'Partner 嘅 bench 就係 Google 嘅 delivery capacity。冇 bench，簽咗嘅 commit 變唔到 consumption。', en: 'The partner’s bench is Google’s delivery capacity. Without it a signed commit does not become consumption.' },
          partner: { zh: 'Bench 嘅回報唔只係項目 gross margin：仲有 tier、reference、同下一張單嘅入場券。', en: 'The return on a bench is more than project margin: tier, references, and a seat at the next deal.' },
        },
        say: `A bench is inventory with a salary. If I want a partner to build twenty Google data engineers, I owe them a view of the pipeline that will bill those people within two quarters.`,
        check: {
          q: { zh: 'Partner 嘅 practice lead 話：「你帶單嚟，我就請人。」Google 嘅 seller 話：「你有人，我先帶你入 account。」點樣打破僵局？', en: 'The partner’s practice lead says: “Bring deals and I will hire.” Google’s seller says: “Show me people and I will take you into accounts.” How do you break the deadlock?' },
          options: [
            { zh: '叫 partner 先請齊 20 人表示誠意', en: 'Ask the partner to hire all 20 first as a show of commitment' },
            { zh: '叫 seller 先將三個 account 交俾 partner', en: 'Ask the seller to hand three accounts to the partner first' },
            { zh: '分階段對換：Google 俾有名嘅 account pipeline 同頭幾個有資金嘅 engagement；partner 先組 6 人核心，按已簽 SOW 嘅數量加人', en: 'A staged exchange: Google gives a named-account pipeline and the first funded engagements; the partner forms a core of six and adds people as SOWs are signed' },
            { zh: '等市場自己解決', en: 'Wait for the market to sort it out' },
          ],
          answer: 2,
          explain: { zh: '兩邊都唔肯行第一步，係因為風險喺先行嗰個身上。分階段、每一步都有對方嘅承諾做交換，令雙方嘅風險都細到行得落去。', en: 'Neither moves first because the risk sits with whoever does. Staging it, with each step matched by a commitment from the other side, makes the risk small enough for both to proceed.' },
        },
      },
    },
    {
      t: 'concept',
      c: {
        id: 'forward-deployed-engineering',
        title: { zh: 'Forward Deployed Engineering（FDE）', en: 'Forward Deployed Engineering (FDE)' },
        en: 'Forward Deployed Engineering',
        oneLine: { zh: '工程師入駐客戶環境，喺 vendor 嘅 platform 上面寫出真正上 production 嘅系統。', en: 'Engineers embedded in the customer’s environment who write the production system on the vendor’s platform.' },
        plain: {
          zh: `[!fact] 源自 Palantir（2010 年代初，內部叫「Delta」）；去到大約 2016 年，Palantir 嘅 FDE 多過產品工程師。FDE 做三件事：入駐客戶、喺 vendor platform 上起 production 系統、將學到嘅嘢帶返去改產品。同 customer engineer／solutions architect 嘅分別 [!conv]：CE 主要喺售前，FDE 喺售後寫 production code、對 delivery 負責。

呢個角色喺 2025–2026 年擴散得好快 [!fact]：OpenAI 嘅 FDE 團隊 2025 年初由兩個人開始，分 scoping、對住 evals 做 validation、delivery 三個階段；2026 年 1–8 月 FDE 職位空缺按年升超過 1,000%（Lightcast data，Fortune 報道）。`,
          en: `[!fact] It began at Palantir in the early 2010s (internal name “Delta”); until about 2016 Palantir had more FDEs than product engineers. An FDE does three things: embeds with the customer, builds the production system on the vendor’s platform, and takes what is learned back into the product. The difference from a customer engineer or solutions architect [!conv]: the CE is mostly pre-sale; the FDE writes production code after the sale and owns delivery.

The role spread quickly in 2025–2026 [!fact]: OpenAI’s FDE team started with two people at the beginning of 2025 and works in three phases (scoping, validation against evals, delivery); FDE job postings rose more than 1,000% in January–August 2026 against a year earlier (Lightcast data reported by Fortune).`,
        },
        analogy: {
          zh: `設備廠派工程師長駐客戶廠房，直到部機喺客戶條生產線上面真係開到為止。唔啱嘅地方：FDE 仲會改返部「機」本身（產品回饋）；而且呢種做法唔能夠線性擴張，所以 vendor 先要靠 partner。`,
          en: `An equipment maker stationing an engineer in the customer’s plant until the machine actually runs on the customer’s line. Where it breaks: an FDE also changes the machine itself (product feedback), and the model does not scale linearly, which is why vendors need partners.`,
        },
        bridge: {
          zh: `你自己 ship AI app 嗰陣做過：坐喺客戶度，搞掂 SSO、data permission、evals、同埋佢哋個古怪嘅內部 API，個 agent 先真係用得。Demo 同 production 之間嗰段路，就係 FDE 嘅工作。`,
          en: `You have done this yourself shipping AI apps: sitting with the client, getting through SSO, data permissions, evals and their odd internal API before the agent is really usable. The stretch between demo and production is the FDE’s job.`,
        },
        flow: {
          title: { zh: '由 pilot 到 production：FDE pod 喺邊度出現', en: 'From pilot to production: where the FDE pod sits' },
          cols: [
            { label: { zh: '起點', en: 'Start' }, nodes: [{ id: 'pilot', label: { zh: 'Pilot 做完', en: 'Pilot done' }, sub: { zh: '未 go-live', en: 'not live' }, kind: 'source', note: { zh: '[!fact] 66degrees CEO：「So many customers get stuck in a POC trap.」', en: '[!fact] 66degrees’ CEO: “So many customers get stuck in a POC trap.”' } }] },
            { label: { zh: '入駐', en: 'Embed' }, nodes: [
              { id: 'pod', label: { zh: 'Partner FDE pod', en: 'Partner FDE pod' }, sub: { zh: '2–6 名資深工程師', en: '2–6 senior engineers' }, kind: 'transform', note: { zh: '[!conv] 常見組合：2–6 名資深工程師加一個 domain lead，8–16 星期做到第一個 production use case。', en: '[!conv] A typical pod: 2–6 senior engineers plus a domain lead, 8–16 weeks to a first production use case.' } },
              { id: 'gfde', label: 'Google FDE', sub: { zh: '同 partner 配對', en: 'with the partner' }, kind: 'ai', note: { zh: '[!fact] Google 公開講：自己嘅 FDE 同大型 SI 合作，工程師團隊入駐 Accenture、Capgemini、Cognizant、Deloitte、HCLTech、PwC、TCS；另外有專屬嘅 Google FDE 跟住 partner 嘅項目，亦為一定數量嘅 partner 員工免費提供 FDE 培訓。', en: '[!fact] Google’s public statements: its FDEs work with major SIs, with engineer teams embedded at Accenture, Capgemini, Cognizant, Deloitte, HCLTech, PwC and TCS; dedicated Google FDEs shadow partner projects, and a set number of partner staff get free FDE training.' } },
            ] },
            { label: { zh: '限時衝刺', en: 'Time-boxed push' }, nodes: [{ id: 'sprint', label: 'Production sprint', sub: { zh: '喺客戶環境', en: 'customer environment' }, kind: 'gov', note: { zh: '[!assume] 呢個詞嘅 Google 內部定義冇公開。合理解讀見下面。', en: '[!assume] Google’s internal definition of this term is not public. See the reading below.' } }] },
            { label: { zh: 'Go-live', en: 'Live' }, nodes: [{ id: 'prod', label: 'Production', kind: 'app' }] },
            { label: { zh: '回報', en: 'Returns' }, nodes: [
              { id: 'cons', label: 'Consumption', sub: 'Google', kind: 'store' },
              { id: 'sow', label: { zh: '後續 SOW', en: 'Follow-on SOW' }, sub: 'Partner', kind: 'transform' },
              { id: 'fb', label: { zh: '產品回饋', en: 'Product feedback' }, kind: 'neutral' },
            ] },
          ],
          edges: [
            { from: 'pilot', to: 'pod' }, { from: 'pilot', to: 'gfde', dashed: true }, { from: 'pod', to: 'sprint', animated: true }, { from: 'gfde', to: 'sprint', dashed: true },
            { from: 'sprint', to: 'prod', animated: true }, { from: 'prod', to: 'cons' }, { from: 'prod', to: 'sow' }, { from: 'prod', to: 'fb', dashed: true },
          ],
        },
        example: {
          zh: `[!fact] Accenture 喺 2026 年 9 月成立 Accenture Gemini Enterprise Business Group：一支 1,000 人嘅 FDE 團隊，建基於近 50,000 名有 Google Cloud 技能嘅員工；Google 負責 training 最多 1,000 名 Accenture FDE。Capgemini 嘅「Outcome Deployed Engineers」以 pod 形式同 Google FDE 一齊喺客戶環境入面工作。Google 嘅 2026 年 4 月 US$750M agentic AI partner 基金，其中一項用途就係 Google FDE 同大型 SI 合作。`,
          en: `[!fact] In September 2026 Accenture formed the Accenture Gemini Enterprise Business Group: a 1,000-person FDE workforce built on nearly 50,000 Google Cloud-skilled people, with Google training up to 1,000 Accenture FDEs. Capgemini’s “Outcome Deployed Engineers” work in pods inside client environments alongside Google FDEs. One stated use of Google’s US$750M agentic-AI partner fund (April 2026) is Google FDEs working with major SIs.`,
        },
        why: {
          zh: `Google 嘅公開立場係唔自己起一間 delivery 公司。Kevin Ichhpurani（President, Global Partner Ecosystem）：「Rather than go down the process of building a Deploy Company, we have actively taken a very different approach」；Samrah Khan：「We're not a services company. We are a technology platform.」[!fact] 所以對呢份工嚟講，FDE 唔係 Google 自己做晒，而係要 partner 起 FDE capacity，Google 嘅 FDE 去配對同帶。冇公開嘅嘢 [!fact]：Google FDE 嘅人數、點分配去邊個 account、收唔收錢、點量度。面試唔好扮知。`,
          en: `Google’s public position is that it will not build its own deployment company. Kevin Ichhpurani (President, Global Partner Ecosystem): “Rather than go down the process of building a Deploy Company, we have actively taken a very different approach”; Samrah Khan: “We're not a services company. We are a technology platform.” [!fact] So for this role, FDE does not mean Google doing it all; it means partners building FDE capacity with Google’s FDEs pairing and coaching. What is not public [!fact]: how many FDEs Google has, how they are allocated to accounts, whether they are charged for, and how they are measured. Do not pretend to know in the interview.`,
        },
        relates: [
          { label: { zh: 'Customer engineer（CE）', en: 'Customer engineer (CE)' }, note: { zh: '售前技術負責人；FDE 係售後寫 production code 嘅人。', en: 'The pre-sales technical owner; the FDE writes production code after the sale.' } },
          { label: { zh: 'Outcome-based pricing', en: 'Outcome-based pricing' }, note: { zh: 'FDE pod 通常唔係按工時賣：按月固定 capacity，或者同成果掛鈎。[!conv]', en: 'FDE pods are rarely sold by the hour: fixed monthly capacity, or tied to an outcome. [!conv]' } },
          { label: { zh: 'Pilot-to-production', en: 'Pilot to production' }, note: { zh: '投資同 delivery 紀律嗰個 module 會深入講。', en: 'Covered in depth in the investment and delivery module.' }, href: '/gcp/roi/rigor/' },
        ],
        misconceptions: [
          { wrong: { zh: 'FDE 只係 consultant 或者 solutions architect 改個名。', en: 'FDE is a consultant or solutions architect with a new title.' }, right: { zh: '分別喺三樣：寫 production code、喺客戶環境入面做、對 go-live 負責。出 slides 同 reference architecture 嘅唔係 FDE。', en: 'The difference is threefold: production code, inside the customer’s environment, accountable for go-live. Producing slides and reference architectures is not FDE work.' } },
          { wrong: { zh: 'Google 嘅 FDE 會搶 partner 嘅生意。', en: 'Google’s FDEs take work from partners.' }, right: { zh: '公開立場係同 partner 配對。但張力係真嘅：個別 account 入面，邊個做邊部分要事先講清楚。第三章有呢個情境。', en: 'The public position is pairing with partners. The tension is real, though: in any one account, who does which part must be agreed in advance. Chapter three has this scenario.' } },
          { wrong: { zh: 'FDE 有公開嘅 rate card。', en: 'There is a published FDE rate card.' }, right: { zh: '冇任何 vendor 公開 FDE 價錢。見到嘅模式 [!conv]：vendor 自己出錢當投資，換 platform 承諾；SI 以每月固定 capacity 賣 pod；或者同成果掛鈎。', en: 'No vendor publishes FDE pricing. The patterns seen [!conv]: the vendor funds its FDEs as an investment against a platform commitment; an SI sells a pod as fixed monthly capacity; or the fee is linked to an outcome.' } },
        ],
        levels: {
          l100: { zh: 'FDE 係將 AI pilot 變成真正 go-live 系統嘅工程師。Google 揀同 partner 一齊做，唔係自己起一間服務公司。', en: 'FDEs are the engineers who turn an AI pilot into a live system. Google has chosen to do this with partners rather than build a services company.' },
          l200: { zh: 'FDE pod 細而資深，限時做一個 use case go-live。對 Google 嚟講回報係 consumption 同產品回饋；對 partner 嚟講係後續 SOW 同一種唔按工時賣嘅新產品。', en: 'An FDE pod is small and senior, time-boxed to one use case in production. Google’s return is consumption and product feedback; the partner’s is the follow-on SOW and a new offer that is not sold by the hour.' },
          l300: { zh: `經濟上嘅難處：FDE 係資深人手，金字塔好扁，傳統 leverage 用唔到，所以要用 fixed capacity 或者 outcome pricing 先有 margin。組織上嘅難處：FDE 同 partner 原有嘅 T&M delivery 團隊誘因唔同（一個想快，一個想長）。競爭背景 [!fact]：OpenAI、Anthropic、Microsoft、Amazon 喺 2026 年都各自成立咗 AI 實施單位；Accenture 同 Microsoft、ServiceNow、SAP 都有 FDE 計劃，所以 GSI 嘅 FDE capacity 唔係 Google 獨享。`, en: `The economic difficulty: FDEs are senior, the pyramid is flat and classic leverage does not apply, so margin needs fixed-capacity or outcome pricing. The organisational difficulty: an FDE pod and the partner’s existing T&M delivery teams have different incentives (one wants speed, the other duration). The competitive context [!fact]: OpenAI, Anthropic, Microsoft and Amazon each set up AI-implementation units in 2026; Accenture also has FDE programmes with Microsoft, ServiceNow and SAP, so a GSI’s FDE capacity is not Google’s alone.` },
        },
        money: {
          google: { zh: 'FDE 縮短由簽約到 consumption 嘅時間。Google 點樣為自己嘅 FDE 計成本或收費，冇公開。', en: 'FDEs shorten the time from signature to consumption. How Google costs or charges for its own FDEs is not public.' },
          partner: { zh: 'FDE pod 俾 partner 一種高 unit price、唔按工時計嘅產品，同埋入到客戶環境之後睇到下一個 use case 嘅位置。', en: 'An FDE pod gives the partner a high-rate offer not priced by the hour, and a position inside the customer’s environment from which the next use case is visible.' },
        },
        say: `An FDE is the engineer who closes the gap between a demo and a system running in the customer's environment. Google has said publicly it would rather pair its FDEs with partners than build a deployment company, so my job is to make sure the partner's pod and Google's engineers are working to one plan.`,
        check: {
          q: { zh: '一間 GSI 話：「我哋有 300 個 Google 認證 consultant，唔需要 FDE。」最好嘅回應係乜？', en: 'A GSI says: “We have 300 Google-certified consultants; we do not need FDEs.” What is the best response?' },
          options: [
            { zh: '同意：證書已經證明咗能力', en: 'Agree: certifications already prove capability' },
            { zh: '問佢過去十二個月有幾多個 pilot 上咗 production、平均用咗幾耐；證書係 capacity，go-live 先係 capability', en: 'Ask how many pilots reached production in the last twelve months and how long each took; certifications are capacity, go-lives are capability' },
            { zh: '話 Google 會派自己嘅 FDE 去做', en: 'Say Google will send its own FDEs to do it' },
            { zh: '建議佢將 300 人全部改叫 FDE', en: 'Suggest renaming all 300 as FDEs' },
          ],
          answer: 1,
          explain: { zh: 'Google 自己嘅 competency 框架都分 capacity 同 capability。用 go-live data 嚟傾，先唔會變成爭論個名。', en: 'Google’s own competency framework separates capacity from capability. Talking in go-live data keeps it from becoming an argument about a title.' },
        },
      },
    },
    {
      t: 'callout', kind: 'assume',
      title: { zh: '「Production sprint」：公開嘅同推斷嘅', en: '“Production sprint”: what is public and what is inferred' },
      body: {
        zh: `「Forward Deployed Engineering production sprints」呢個講法喺 JD 出現，但 Google 冇公開過「production sprint」嘅正式定義。

**合理解讀** [!assume]：一段限時嘅衝刺（行內 FDE pod 通常係 8–16 星期做第一個 use case [!conv]），由 FDE 喺**客戶自己嘅環境**入面，將一個已經驗證過嘅 pilot 推到 production：接通真實 data 同 identity permission、過 security 同風險審批、設好 evals 同監控、交到營運團隊手上。同 POC 嘅分別係完成標準：POC 證明「做得到」，production sprint 嘅終點係「有真實 user、有真實 usage」。

**面 pilot 講**：直接講你嘅理解，再問對方團隊實際點定義同點量度。唔好當自己知道 Google 內部流程。`,
        en: `The phrase “Forward Deployed Engineering production sprints” is in the JD, but Google has published no formal definition of “production sprint”.

**A reasonable reading** [!assume]: a time-boxed push (FDE pods conventionally take 8–16 weeks to a first use case [!conv]) in which FDEs, working **inside the customer’s own environment**, take an already validated pilot into production: connect real data and identity, clear security and risk review, set up evals and monitoring, hand over to the operations team. The difference from a POC is the exit condition: a POC proves it can work; a production sprint ends with real users and real usage.

**In the interview**: state your understanding, then ask how the team actually defines and measures it. Do not claim to know Google’s internal process.`,
      },
    },

    { t: 'h', id: 'contract-plumbing', text: { zh: 'Contract 水喉：MSA、SOW、change order、acceptance', en: 'Contract plumbing: MSA, SOW, change orders, acceptance' } },
    {
      t: 'concept',
      c: {
        id: 'msa-sow',
        title: { zh: 'MSA 同 SOW', en: 'MSA and SOW' },
        en: 'Master Services Agreement and Statement of Work',
        oneLine: { zh: 'MSA 係簽一次嘅法律框架；SOW 係每個項目嘅範圍、價錢同 acceptance，掛喺 MSA 下面。', en: 'The MSA is the legal framework signed once; the SOW is each engagement’s scope, price and acceptance, under the MSA.' },
        plain: {
          zh: `全部係行內通用意思 [!conv]，各公司細節唔同。
- **MSA（Master Services Agreement）**：雙方之間嘅總條款：責任上限、IP、保密、付款、data 保護。簽一次。
- **SOW（Statement of Work）**：每個 engagement 一份：範圍、delivery 物、時間表、價錢、假設、acceptance。
- **Change order**：改 SOW 嘅範圍、時間或價錢嘅簽署修訂。Fixed-price 項目保 margin 嘅主要工具。
- **Acceptance criteria**：delivery 物嘅客觀測試，通常有「deemed acceptance」期（過咗若干日冇反對就當 acceptance）。acceptance 觸發出單同收入確認。

留意仲有另一套文件：客戶同 Google 之間嘅 commit contract。Partner 嘅 SOW 同佢係兩回事。`,
          en: `These are the common industry meanings [!conv]; details differ by company.
- **MSA (Master Services Agreement)**: the umbrella terms between two parties: liability caps, IP, confidentiality, payment, data protection. Signed once.
- **SOW (Statement of Work)**: one per engagement: scope, deliverables, timeline, price, assumptions, acceptance.
- **Change order**: a signed amendment to an SOW for scope, time or price. The main margin defence on fixed-price work.
- **Acceptance criteria**: objective tests for a deliverable, often with a “deemed acceptance” period (accepted if no objection within so many days). Acceptance triggers invoicing and revenue recognition.

Note there is a separate set of paper: the customer’s commit contract with Google. The partner’s SOW is a different thing.`,
        },
        analogy: {
          zh: `MSA 好似開公司戶口：KYC 做一次，之後每筆轉賬只需要一張指示。唔啱嘅地方：SOW 嘅範圍同價錢每次都要傾；而且 MSA 可能過咗期，或者唔包新嘅國家、新嘅法律實體、新類型嘅 data。`,
          en: `An MSA is like opening a corporate bank account: KYC once, and each payment afterwards needs only an instruction. Where it breaks: an SOW’s scope and price are negotiated every time; and an MSA may have expired, or may not cover a new country, a new legal entity or a new class of data.`,
        },
        bridge: {
          zh: `你做 fintech 熟嘅：merchant onboarding（underwriting、盡職審查）做一次，之後每筆 deal 先可以 real-time 過。MSA 係 onboarding，SOW 係 deal。`,
          en: `From your fintech work: merchant onboarding (underwriting, due diligence) happens once, and only then can each transaction clear instantly. The MSA is the onboarding; the SOW is the transaction.`,
        },
        flow: {
          title: { zh: '由揀 partner 到出單：有冇 MSA 嘅分別', en: 'From partner choice to invoice: with and without an MSA' },
          cols: [
            { label: { zh: '新 vendor 要行', en: 'New vendor only' }, nodes: [
              { id: 'onb', label: { zh: 'Vendor 准入', en: 'Vendor onboarding' }, sub: { zh: 'Security、第三方風險', en: 'security, vendor risk' }, kind: 'gov', note: { zh: '受監管行業通常最慢嘅一步。[!conv]', en: 'Usually the slowest step in a regulated industry. [!conv]' } },
              { id: 'msa', label: { zh: 'MSA 談判', en: 'MSA negotiation' }, sub: { zh: '法務：幾星期至幾個月', en: 'legal: weeks to months' }, kind: 'gov' },
            ] },
            { label: { zh: '每個項目', en: 'Every engagement' }, nodes: [{ id: 'sow', label: 'SOW', sub: { zh: '幾日至幾星期', en: 'days to weeks' }, kind: 'transform', note: { zh: '已經有 MSA 嘅 partner 由呢度開始。', en: 'A partner with an MSA in place starts here.' } }] },
            { label: { zh: 'Delivery', en: 'Deliver' }, nodes: [
              { id: 'del', label: { zh: 'Delivery', en: 'Delivery' }, kind: 'app' },
              { id: 'co', label: 'Change order', sub: { zh: '範圍變咗', en: 'when scope moves' }, kind: 'neutral' },
            ] },
            { label: { zh: '收錢', en: 'Get paid' }, nodes: [
              { id: 'acc', label: { zh: 'Acceptance', en: 'Acceptance' }, kind: 'analytics' },
              { id: 'inv', label: { zh: '出單、確認收入', en: 'Invoice, recognise' }, kind: 'store' },
            ] },
          ],
          edges: [
            { from: 'onb', to: 'msa' }, { from: 'msa', to: 'sow' }, { from: 'sow', to: 'del', animated: true }, { from: 'del', to: 'co', dashed: true }, { from: 'co', to: 'del', dashed: true },
            { from: 'del', to: 'acc' }, { from: 'acc', to: 'inv' },
          ],
        },
        example: {
          zh: `[!illus] 一間保險公司想三個月內上一個 claims agent。Partner A 同佢有簽咗嘅 MSA：SOW 兩星期簽好，第三個星期開工。Partner B 技術更強但係新 vendor：准入加 MSA 要四個月，未開工已經過咗客戶個期限。對 Google 嚟講，用[consumption 計算機](/gcp/partners/calculators/)嘅預設值，go-live 每遲一個月就係少 $90,000 嘅 consumption。`,
          en: `[!illus] An insurer wants a claims agent live within three months. Partner A holds a signed MSA: the SOW is signed in two weeks and work starts in week three. Partner B is technically stronger but a new vendor: onboarding plus an MSA take four months, past the customer’s deadline before work begins. For Google, on the defaults in the [consumption calculator](/gcp/partners/calculators/), each month of delay is $90,000 of consumption lost.`,
        },
        why: {
          zh: `喺 Stage 0–1（發掘同 qualify）揀 partner 嗰陣，「邊個已經同呢個客戶有 paper」係一個實在嘅 filter 條件，同技術能力同樣重要。呢個亦係理解「Confirmed MSA fast-lane」最自然嘅入口。`,
          en: `When choosing a partner at Stage 0–1 (prospecting and qualifying), “who already has paper with this customer” is a hard selection criterion, as important as technical skill. It is also the most natural way into “Confirmed MSA fast-lane”.`,
        },
        relates: [
          { label: 'Commit', note: { zh: '客戶同 Google 之間嘅 usage 承諾；同 partner 嘅 MSA 無關。', en: 'The customer’s spend commitment to Google; unrelated to the partner’s MSA.' } },
          { label: { zh: 'Paper process（MEDDPICC 嘅 P）', en: 'Paper process (the P in MEDDPICC)' }, note: { zh: '文件要經邊啲人、要幾耐。', en: 'Who the paper must pass through and how long it takes.' }, href: '/gcp/deals/lifecycle/' },
          { label: 'Change order', note: { zh: '同客戶關係好唔代表可以唔寫。', en: 'A good client relationship is no reason to skip writing one.' } },
        ],
        misconceptions: [
          { wrong: { zh: '有 MSA 即係有生意。', en: 'An MSA means there is business.' }, right: { zh: 'MSA 冇任何購買承諾。佢只係令下一張 SOW 可以快啲簽。', en: 'An MSA carries no commitment to buy. It only makes the next SOW quicker to sign.' } },
          { wrong: { zh: 'SOW 係行政文件。', en: 'An SOW is paperwork.' }, right: { zh: 'Margin 喺 SOW 入面決定：假設、客戶責任、acceptance 標準寫得鬆，fixed price 就會超支而收唔返。', en: 'Margin is decided in the SOW: loose assumptions, client obligations and acceptance criteria are how a fixed price overruns with nothing recovered.' } },
          { wrong: { zh: '提 change order 會傷害客戶關係。', en: 'Raising a change order damages the relationship.' }, right: { zh: '唔提先傷：partner 默默蝕住做，quality 同人手就會被抽走。及早、有根據咁提，係專業嘅表現。', en: 'Not raising one does more damage: a partner quietly working at a loss starts pulling quality and people. Raising it early with evidence is the professional move.' } },
        ],
        levels: {
          l100: { zh: 'MSA 係一次過嘅法律框架，SOW 係每個項目嘅訂單。有 MSA，新工作可以好快開始。', en: 'The MSA is the one-time legal framework; the SOW is the order for each project. With an MSA in place new work starts quickly.' },
          l200: { zh: '時間成本唔對稱：MSA 加 vendor 准入以月計，SOW 以星期計。所以已有 MSA 嘅 partner 喺趕時間嘅單入面價值高好多。', en: 'The time costs are lopsided: an MSA plus vendor onboarding takes months, an SOW takes weeks. So a partner with an MSA in place is worth far more on a time-pressed deal.' },
          l300: { zh: `要核實嘅細節：MSA 係咪仲有效；包唔包呢個法律實體同國家；data 保護附件夠唔夠應付新嘅 data 類別（例如將客戶 data 交俾 AI model 處理）；分判條款容唔容許另一間公司喺 MSA 持有人之下做嘢。最後呢樣好有用：技術強但冇 MSA 嘅 boutique，可以做有 MSA 嘅 GSI 嘅分判商。`, en: `Details to verify: is the MSA still in force; does it cover this legal entity and country; is the data-protection schedule adequate for a new class of data (for example, passing customer data to an AI model); does the subcontracting clause allow another firm to work under the MSA holder. The last is useful: a technically strong boutique with no MSA can subcontract to a GSI that has one.` },
        },
        money: {
          google: { zh: '文件行得快，consumption 就早啲開始。', en: 'Faster paper means consumption starts sooner.' },
          partner: { zh: '已簽嘅 MSA 係一項資產：佢令 partner 喺趕時間嘅單入面變成預設選擇。', en: 'A signed MSA is an asset: it makes the partner the default choice on a time-pressed deal.' },
        },
        say: `The MSA is the legal umbrella you sign once; the SOW is the scope, price and acceptance for each piece of work. When I pick a partner early in a deal, I check who already has an MSA with that customer, because it can take a quarter off the timeline.`,
        check: {
          q: { zh: '兩間 partner 技術相若。A 同個保險客戶有 MSA；B 嘅 AI 團隊更強但冇 MSA。客戶要一季內 go-live。你點安排？', en: 'Two partners are technically close. A holds an MSA with the insurer; B has the stronger AI team but no MSA. The customer wants to be live within a quarter. What do you arrange?' },
          options: [
            { zh: '揀 B，技術最緊要', en: 'Choose B; technical strength matters most' },
            { zh: '揀 A 做 contract 方；如果需要 B 嘅專長，探討由 B 喺 A 嘅 MSA 之下做分判', en: 'Choose A as the contracting party; if B’s expertise is needed, explore B subcontracting under A’s MSA' },
            { zh: '兩間都帶入去，等客戶揀', en: 'Bring both in and let the customer choose' },
            { zh: '等 B 行完准入程序', en: 'Wait for B to finish onboarding' },
          ],
          answer: 1,
          explain: { zh: '期限係一季，B 單係准入同 MSA 就用晒。用 A 嘅 paper 解決時間問題，用分判解決能力問題。前提係 A 嘅 MSA 容許分判，同兩間肯合作。', en: 'The deadline is one quarter, and B would spend all of it on onboarding and the MSA. Use A’s paper to solve the time problem and subcontracting to solve the skill problem, provided A’s MSA permits subcontracting and the two will work together.' },
        },
      },
    },
    {
      t: 'callout', kind: 'assume',
      title: { zh: '「Confirmed MSA fast-lane」：冇公開定義', en: '“Confirmed MSA fast-lane”: no public definition' },
      body: {
        zh: `[!fact] 用「MSA fast lane」、「MSA fast-lane」、「confirmed MSA」加 Google Cloud 同 partner 嘅字眼去搜尋，搵唔到任何公開用法。呢個好大機會係內部或者個別團隊嘅用語。

**解讀一**（較可能）[!assume]：partner 同客戶之間已經有一份簽咗、確認有效嘅 MSA，新工作只需要一張 SOW，跳過法務談判、vendor 准入同 procurement 審查，由幾個月變成幾日至幾星期。引申：喺 Stage 0–1，手上有 MSA 嘅 partner 價值更高，「邊間 partner 喺呢個客戶度有 MSA」會變成揀 partner 嘅條件。

**解讀二** [!assume]：「MSA」指客戶同 Google 之間嘅主 contract，「fast lane」指預先批准咗嘅商業條款。

兩個解讀都未被證實。唔好當事實咁講。`,
        en: `[!fact] Searching for “MSA fast lane”, “MSA fast-lane” and “confirmed MSA” with Google Cloud and partner context returns no public use of the phrase. It is most likely internal or team-specific jargon.

**Reading one** (more likely) [!assume]: the partner already holds a signed MSA with the customer, confirmed as valid, so new work needs only a SOW, skipping legal negotiation, vendor onboarding and procurement review: days or weeks instead of months. The consequence: at Stage 0–1 a partner with an in-place MSA is worth more, and “which partners hold an MSA at this customer” becomes a selection criterion.

**Reading two** [!assume]: “MSA” means the customer’s master agreement with Google, and “fast lane” means pre-approved commercial terms.

Neither reading is confirmed. Do not present either as fact.`,
      },
    },
    {
      t: 'say',
      audience: { zh: '面試官問你「Confirmed MSA fast-lane」', en: 'When asked about “Confirmed MSA fast-lanes”' },
      en: `I haven't seen that term defined publicly, so let me tell you how I read it and you can correct me. I take it to mean a partner that already has a signed, valid MSA with the customer, so new work can start under an SOW in days instead of going through months of legal and vendor onboarding. If that's right, then early in a deal I'd map which partners hold paper at the account, because it directly shortens time to production. Is that how your team uses it?`,
      zh: `我未見過呢個詞有公開定義，所以我講我嘅理解，唔啱請指正。我理解係 partner 同客戶已經有一份簽咗、有效嘅 MSA，新工作可以幾日內用 SOW 開始，唔使行幾個月法務同 vendor 准入。如果係咁，我喺張單早期就會搞清楚邊間 partner 喺呢個 account 有 paper，因為佢直接縮短上 production 嘅時間。你哋團隊係咪咁用？`,
    },

    { t: 'h', id: 'resale-marketplace', text: { zh: 'Resale margin 同 Marketplace 經濟', en: 'Resale margin and Marketplace economics' } },
    {
      t: 'cards', cols: 2,
      items: [
        { title: { zh: 'Resale：薄，但有用', en: 'Resale: thin but useful' }, tag: { zh: '行業慣例', en: 'Convention' }, kind: 'neutral', body: {
          zh: `Hyperscaler resale margin 扣咗客戶 discount 之後係單位數至十幾 %，單愈大愈薄；rebate 同資金補返一部分 [!conv]。Partner 照做 resale，係因為佢帶嚟出賬權、account 控制權、同埋賣 services 需要嘅 usage data。真正賺錢係 services（30–45% gross）同 managed services。`,
          en: `Hyperscaler resale margin after the customer’s discount is single digits to low teens and shrinks with deal size; rebates and funding make up part of the return [!conv]. Partners resell anyway because it brings billing ownership, account control and the usage data needed to sell services. The money is in services (30–45% gross) and managed services.` } },
        { title: { zh: 'Marketplace platform 費', en: 'Marketplace fee' }, tag: { zh: '有文件', en: 'Documented' }, kind: 'gov', body: {
          zh: `[!fact] Google Cloud Marketplace 2025 年 5 月收費表：standard offer 3%；private offer 新單細過 US$1M 收 3%，US$1M–10M 收 2%，US$10M 或以上收 1.5%；channel shift、migration 同原生 renewal 1.5%。另外有 Marketplace Customer Credit Program：第一次買合資格 ISV 方案，客戶最多有 3% Google Cloud credits。`,
          en: `[!fact] Google Cloud Marketplace fee schedule from May 2025: standard offer 3%; private offer on a new deal under US$1M 3%, US$1M–10M 2%, US$10M and above 1.5%; channel shifts, migrations and native renewals 1.5%. There is also a Marketplace Customer Credit Program: up to 3% in Google Cloud credits on a first purchase of an eligible ISV solution.` } },
        { title: 'Commit drawdown', tag: { zh: '有文件', en: 'Documented' }, kind: 'store', body: {
          zh: `[!fact] 客戶喺 Marketplace 嘅支出「100%」計入佢對 Google 嘅 commitment。例外包括 Google Maps、Google Ads、唔係跑喺 Google Cloud 上面嘅服務，同埋 **Professional Services**。經 channel partner 買嘅 Channel Private Offer（2025 年 6 月 9 日起）：最終 private-offer 價錢 100% 計入，「up to an allowable 25% cap」。個別客戶 contract 入面個上限點用，冇公開。`,
          en: `[!fact] “100%” of a customer’s Marketplace spend counts toward its commitment to Google. Exclusions include Google Maps, Google Ads, services not running on Google Cloud, and **Professional Services**. For Channel Private Offers bought through a channel partner (from 9 June 2025), 100% of the final private-offer price draws down, “up to an allowable 25% cap”. How a cap applies in an individual customer’s contract is not public.` } },
        { title: { zh: '對 SI 嘅含意', en: 'What it means for an SI' }, tag: { zh: '推論', en: 'Inference' }, kind: 'transform', body: {
          zh: `因為 Professional Services 唔計入 drawdown，SI 嘅 services 要用客戶另一筆預算，唔可以用已經 commit 咗嘅雲預算畀。除非將 delivery 包裝成合資格嘅 Marketplace 產品（例如上架嘅 agent 或方案）。呢個係 GSI 將 IP 產品化、放上 Agent Gallery 嘅商業理由之一 [!assume]。`,
          en: `Because Professional Services are excluded from drawdown, an SI’s services are paid from a separate budget and cannot be bought with cloud budget already committed. Unless the delivery is packaged as an eligible Marketplace product (a listed agent or solution, for example). That is one commercial reason GSIs productise IP and list it in the Agent Gallery [!assume].` } },
        { title: { zh: 'Services multiplier', en: 'The services multiplier' }, tag: { zh: 'Google 委託嘅研究', en: 'Google-commissioned study' }, kind: 'analytics', body: {
          zh: `[!fact] Canalys（同 Google Cloud 合作委託，2025 年）：客戶每用 US$1 喺 Google Cloud，partner **最多**有 US$7.05 收入，以三年計、覆蓋全個生命週期嘅 partner 先有。分拆：Advise 11%、Design 25%、Procure 5%、Build 24%、Adopt 17%、Manage 18%；第一年佔 51.6%。要當係「Google 公佈嘅講法」，唔係獨立量度。`,
          en: `[!fact] Canalys (commissioned with Google Cloud, 2025): for each US$1 a customer spends on Google Cloud, partners earn **up to** US$7.05, over three years and for partners covering the whole lifecycle. The split: Advise 11%, Design 25%, Procure 5%, Build 24%, Adopt 17%, Manage 18%; year one is 51.6%. Treat it as Google’s published claim, not an independent measurement.` } },
        { title: { zh: '點解 Google 要理 partner 賺唔賺', en: 'Why Google cares whether partners make money' }, tag: { zh: '推論', en: 'Inference' }, kind: 'ai', body: {
          zh: `同一項研究話 partner services「influenced nearly 80%」Google Cloud 2024 年嘅按年新增收入 [!fact]（同樣係委託研究）。邏輯好直接：partner 嘅 practice 賺到錢，佢先會將 bench 放喺 Google；bench 喺 Google，簽咗嘅 commit 先變到 consumption。`,
          en: `The same study says partner services “influenced nearly 80%” of Google Cloud’s year-on-year incremental revenue growth in 2024 [!fact] (again, a commissioned study). The logic is direct: a partner whose practice makes money puts its bench on Google, and a bench on Google is what turns signed commits into consumption.` } },
      ],
    },
    {
      t: 'say',
      audience: { zh: '同 GSI managing partner 講 unit economics', en: 'Talking unit economics with a GSI managing partner' },
      en: `I'm not going to ask you to build a Google practice on faith. Let's put your numbers on the table: the bench you'd carry, the utilization you need to break even, and the pipeline I can name that fills it. If the payback is longer than three quarters on those numbers, we should start smaller.`,
      zh: `我唔會叫你憑信念起一個 Google practice。不如將你盤數擺出嚟：你要養嘅 bench、打和要幾多 utilization、同我講得出名嘅、可以填滿佢嘅 pipeline。如果用呢啲數計，payback period 長過三季，我哋就應該由細啲開始。`,
    },
    {
      t: 'quiz', id: 'quiz:partners/economics',
      questions: [
        {
          q: { zh: '一個 partner 話佢嘅 Google practice utilization 係 78%。你最應該追問乜？', en: 'A partner says its Google practice runs at 78% utilization. What should you ask first?' },
          options: [
            { zh: '點解唔係 90%', en: 'Why it is not 90%' },
            { zh: '分母係乜，同 realisation 幾多', en: 'What the denominator is, and what realisation is' },
            { zh: '佢有幾多張證書', en: 'How many certifications it has' },
            { zh: '佢嘅 bill rate 係咪全行最高', en: 'Whether its bill rate is the highest in the market' },
          ],
          answer: 1,
          explain: { zh: '同一個人，用 1,800 小時做分母係 80%，用 2,000 就係 72%。而且 utilization 高但 realisation 低（fixed-price 超支）嘅 practice 其實唔賺錢。', en: 'The same person is at 80% on an 1,800-hour basis and 72% on 2,000. And a practice with high utilization but low realisation (fixed-price overruns) is not actually making money.' },
        },
        {
          q: { zh: '一個 fixed-price 項目：價錢 $300,000、估 2,500 小時、成本 $80／小時。實際做咗 3,000 小時，冇 change order。gross margin 係幾多？', en: 'A fixed-price project: price $300,000, estimate 2,500 hours, cost $80 an hour. It takes 3,000 hours with no change orders. What is the gross margin?' },
          options: ['33.3%', '25.0%', '20.0%', '0%'],
          answer: 2,
          explain: { zh: '成本 = 3,000 × $80 = $240,000；gross margin $60,000；$60,000 ÷ $300,000 = 20.0%。計劃係 33.3%：20% 嘅工時超支食咗 13 點 margin。', en: 'Cost = 3,000 × $80 = $240,000; gross profit $60,000; $60,000 ÷ $300,000 = 20.0%. The plan was 33.3%: a 20% effort overrun took 13 points of margin.' },
        },
        {
          q: { zh: '你想 partner 盡快將一個 pilot 推上 production。邊種 contract 之下，partner 嘅誘因同你最一致？', en: 'You want a partner to get a pilot into production quickly. Under which contract is the partner’s incentive closest to yours?' },
          options: [
            { zh: 'T&M，因為佢可以加人', en: 'T&M, because it can add people' },
            { zh: 'Fixed price 或者同 go-live 掛鈎嘅收費，因為愈快 acceptance 佢愈賺', en: 'Fixed price or a fee tied to go-live, because faster acceptance earns it more' },
            { zh: '冇分別', en: 'It makes no difference' },
            { zh: 'T&M 加每月封頂', en: 'T&M with a monthly cap' },
          ],
          answer: 1,
          explain: { zh: 'T&M 之下時間愈長收入愈多；fixed price 之下時間愈短 margin 愈高。contract 類型決定 partner 個鐘行得快定慢。', en: 'Under T&M more time means more revenue; under fixed price less time means more margin. The contract type sets how fast the partner’s clock runs.' },
        },
        {
          q: { zh: '客戶簽咗一份好大嘅 Google Cloud commit，問可唔可以用佢嚟畀 SI 嘅實施費。按公開文件，答案係？', en: 'A customer has signed a large Google Cloud commit and asks whether it can pay the SI’s implementation fees from it. Per the public documentation, the answer is?' },
          options: [
            { zh: '可以，所有同 Google Cloud 有關嘅支出都計', en: 'Yes; all spend related to Google Cloud counts' },
            { zh: '一般唔可以：Professional Services 喺 Marketplace commit drawdown 嘅例外名單入面；合資格嘅 Marketplace 軟件先計', en: 'Generally no: Professional Services are on the exclusion list for Marketplace commit drawdown; eligible Marketplace software counts' },
            { zh: '可以，但上限 25%', en: 'Yes, capped at 25%' },
            { zh: '要睇 partner 係咪 Diamond', en: 'It depends on whether the partner is Diamond' },
          ],
          answer: 1,
          explain: { zh: 'Google 嘅 commit drawdown 文件明確將 Professional Services 列為例外。25% 上限係講 Channel Private Offer 嘅軟件，唔係 services。所以 SI 嘅錢通常要另一筆預算。', en: 'Google’s commit-drawdown documentation lists Professional Services as an exclusion. The 25% cap concerns software bought as a Channel Private Offer, not services. So the SI’s fees normally need a separate budget.' },
        },
        {
          q: { zh: '面試官問：「你點睇 Forward Deployed Engineering production sprints？」最穩陣嘅答法係？', en: 'The interviewer asks: “How do you think about Forward Deployed Engineering production sprints?” What is the soundest way to answer?' },
          options: [
            { zh: '詳細描述 Google 內部嘅 sprint 流程', en: 'Describe Google’s internal sprint process in detail' },
            { zh: '講 FDE 嘅公開事實同你對「production sprint」嘅理解（限時、喺客戶環境、以 go-live 為終點），講明係你嘅解讀，再問對方點定義同量度', en: 'Give the public facts on FDEs and your reading of “production sprint” (time-boxed, in the customer’s environment, ending at go-live), say it is your reading, then ask how they define and measure it' },
            { zh: '話呢個只係 agile sprint 嘅另一個名', en: 'Say it is just another name for an agile sprint' },
            { zh: '轉去講 Palantir 嘅歷史', en: 'Switch to Palantir’s history' },
          ],
          answer: 1,
          explain: { zh: '「production sprint」冇公開定義。資深嘅人會分清楚自己知嘅同推斷嘅，然後用一條好問題將對話帶返去對方嘅實際做法。', en: '“Production sprint” has no public definition. A senior person separates what they know from what they infer, then uses a good question to bring the conversation to how the team actually works.' },
        },
        {
          q: { zh: '一間 SI 嘅 consultant 層有一半轉咗 offshore，但綜合 gross margin 反而跌咗。最可能嘅原因係？', en: 'An SI moves half its consultant layer offshore and its blended gross margin falls. What is the most likely reason?' },
          options: [
            { zh: 'Offshore 人手成本高過本地', en: 'Offshore staff cost more than onshore' },
            { zh: '收入跌得多（offshore unit price 低），而 partner 同 manager 層嘅成本冇變，金字塔唔夠闊去攤分', en: 'Revenue fell sharply (offshore rates are lower) while partner and manager cost stayed the same, and the pyramid is not wide enough to spread it' },
            { zh: 'Offshore 嘅 utilization 一定低', en: 'Offshore utilization is always lower' },
            { zh: '客戶唔接受 offshore', en: 'Clients reject offshore' },
          ],
          answer: 1,
          explain: { zh: 'Offshore 層本身嘅 gross margin 通常更高，但每人收入低好多。要靠更大嘅 leverage（1 : 20–40）先攤薄到上層成本。呢個就係印度公司 operating margin 高嘅結構原因。', en: 'The offshore layer itself usually has a higher margin percentage but far lower revenue per head. It takes much greater leverage (1 : 20–40) to spread the upper-layer cost. That is the structural reason Indian firms post high operating margins.' },
        },
        {
          q: { zh: '一間 multi-cloud GSI 嘅 Google practice lead 同你講：「AWS practice 上季搶走咗我四個 data engineer。」呢件事話你知乜？', en: 'The Google practice lead at a multi-cloud GSI tells you: “The AWS practice took four of my data engineers last quarter.” What does that tell you?' },
          options: [
            { zh: '呢間 GSI 唔忠誠，應該降級', en: 'The GSI is disloyal and should be deprioritised' },
            { zh: 'Bench 會流向有已簽工作嘅地方：Google 嘅 pipeline 喺呢間 partner 入面唔夠實在', en: 'A bench flows to where the signed work is: Google’s pipeline inside this partner is not concrete enough' },
            { zh: '佢需要更多證書', en: 'It needs more certifications' },
            { zh: 'AWS 畀嘅資金一定多啲', en: 'AWS must be paying more funding' },
          ],
          answer: 1,
          explain: { zh: 'Partner 內部分配人手嘅準則係 utilization。你要同 practice lead 一齊俾佢老細睇到有名有姓、有日期嘅 Google 工作，bench 先留得住。', en: 'Inside a partner, people are allocated by utilization. You and the practice lead need to show their leadership named, dated Google work for the bench to stay.' },
        },
      ],
    },
    {
      t: 'sources',
      items: [
        { label: 'Deltek — Professional services billable utilization at a historic low (SPI 2026 benchmark)', url: 'https://www.deltek.com/resources/articles/professional-services-billable-utilization-historic-low/', date: '2026-12-12' },
        { label: 'Certinia — Analyzing the 2026 SPI Professional Services Maturity Benchmark', url: 'https://certinia.com/blog/analyzing-the-2026-spi-research-professional-services-maturity-benchmark-report/', date: '2026-12-12' },
        { label: 'Accenture — Fourth-quarter and full-year fiscal 2026 results (via Finviz)', url: 'https://finviz.com/news/397511/accenture-reports-fourth-quarter-and-full-year-fiscal-2026-results', date: '2026-12-12' },
        { label: 'Globant — 2025 fourth-quarter and full-year results', url: 'https://investors.globant.com/2026-02-26-Globant-Reports-2025-Fourth-Quarter-Financial-Results', date: '2026-12-12' },
        { label: 'Bain — AI Pods as a Service', url: 'https://www.bain.com/insights/ai-pods-as-a-service-modular-scalable-and-built-for-speed/', date: '2026-12-12' },
        { label: 'Outlook Business — AI pushes IT services to outcome-based deals', url: 'https://www.outlookbusiness.com/in-depth/ai-pushes-it-services-to-outcome-based-deals-as-clients-demand-results', date: '2026-12-12' },
        { label: 'The Pragmatic Engineer — Forward Deployed Engineers', url: 'https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers', date: '2026-12-12' },
        { label: 'Fortune — Forward deployed engineers, a fast-growing role', url: 'https://fortune.com/2026/09/03/forward-deployed-engineers-fast-growing-six-figure-silicon-valley-job-integrate-ai-with-customers-tech-careers-palantir/', date: '2026-12-12' },
        { label: 'Google Cloud blog — How the partner ecosystem is building the agentic enterprise (US$750M fund, FDEs, AI-native partners)', url: 'https://cloud.google.com/blog/topics/partners/how-google-cloud-partner-ecosystem-is-building-the-agentic-enterprise', date: '2026-12-12' },
        { label: 'CRN Asia — Google Cloud’s $750M partner bet: scaling Gemini AI with FDEs', url: 'https://www.crnasia.com/news-network/2026/google-cloud-s-750m-partner-bet-scaling-gemini-ai-with-fdes', date: '2026-12-12' },
        { label: 'Cloud Wars — Google Cloud stands apart in AI deployment wars', url: 'https://cloudwars.com/ai/google-cloud-stands-apart-in-ai-deployment-wars-ecosystem-handles-100/', date: '2026-12-12' },
        { label: 'Accenture newsroom — Accenture Gemini Enterprise Business Group', url: 'https://newsroom.accenture.com/news/2026/accenture-and-google-cloud-deepen-partnership-with-formation-of-new-accenture-gemini-enterprise-business-group', date: '2026-12-12' },
        { label: 'TechCrunch — Google Cloud and the AI deployment wars (Accenture deal)', url: 'https://techcrunch.com/2026/09/08/google-cloud-races-to-catch-up-in-the-ai-deployment-wars-with-accenture-deal/', date: '2026-12-12' },
        { label: 'Capgemini — Google Cloud AI Enterprise Hub (Outcome Deployed Engineers)', url: 'https://www.capgemini.com/ca-en/news/press-releases/capgemini-unveils-google-cloud-ai-enterprise-hub-to-accelerate-agentic-ai-enterprise-transformation/', date: '2026-12-12' },
        { label: 'Google Cloud blog — Introducing Google Cloud Partner Network', url: 'https://cloud.google.com/blog/topics/partners/introducing-google-cloud-partner-network', date: '2026-12-12' },
        { label: 'CRN Australia — Google partner program tiering changes', url: 'https://www.crn.com.au/news/2026/cloud/google-partner-program-tiering-system-changes', date: '2026-12-12' },
        { label: 'Google Cloud docs — Marketplace commit drawdown', url: 'https://docs.cloud.google.com/marketplace/docs/commit-drawdown', date: '2026-12-12' },
        { label: 'Google Cloud blog — Upgrades to Google Cloud Marketplace for partners (fees, channel private offers)', url: 'https://cloud.google.com/blog/topics/partners/upgrades-to-google-cloud-marketplace-for-partners', date: '2026-12-12' },
        { label: 'Google Cloud blog — Canalys study: maximizing partner growth with Google Cloud', url: 'https://cloud.google.com/blog/topics/partners/new-study-on-maximizing-partner-growth-with-google-cloud/', date: '2026-12-12' },
        { label: 'Google Cloud blog — Partner Consumption Packs (PSF, DAF)', url: 'https://cloud.google.com/blog/topics/partners/partner-consumption-packs-accelerate-journey-to-the-cloud', date: '2026-12-12' },
        { label: 'Google Cloud customer story — BIDV (Cloud Ace)', url: 'https://cloud.google.com/customers/bidv', date: '2026-12-12' },
        { label: 'Google Cloud customer story — King’s Stella (GoPomelo)', url: 'https://cloud.google.com/customers/kings-stella', date: '2026-12-12' },
      ],
    },
  ],
};
