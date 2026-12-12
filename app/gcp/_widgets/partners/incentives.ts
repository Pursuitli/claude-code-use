/* Data for the four-party incentive map. Everything here is a teaching model
   built from general channel practice; none of it describes an internal
   Google process or compensation plan. Pairs are [zh, en]. */

export type Party = 'google' | 'seller' | 'partner' | 'customer';
export type LinkId = 'gs' | 'gp' | 'gc' | 'sp' | 'sc' | 'pc';
export type St = 'a' | 'c' | 'n';
type B = [string, string];

export const PARTIES: { id: Party; name: B; short: B; metrics: B }[] = [
  { id: 'google', name: ['Google Cloud', 'Google Cloud'], short: ['consumption · commit', 'consumption · commit'], metrics: ['consumption 增長、commit、上咗 production 嘅 workload', 'consumption growth, committed spend, workloads in production'] },
  { id: 'seller', name: ['Google field seller', 'Google field seller'], short: ['今期 quota', 'this period’s quota'], metrics: ['今期 quota 達標、forecast 準確、單嘅風險要低', 'quota attainment this period, forecast accuracy, low deal risk'] },
  { id: 'partner', name: ['SI partner', 'SI partner'], short: ['utilization · margin', 'utilization · margin'], metrics: ['utilization、margin、pipeline、bench payback、reference', 'utilization, margin, pipeline, bench payback, reference wins'] },
  { id: 'customer', name: ['客戶', 'End customer'], short: ['成果 · 風險 · 成本', 'outcome · risk · cost'], metrics: ['業務成果、風險、總成本、唔好被綁死', 'business outcome, risk, total cost, not being locked in'] },
];

export const LINKS: { id: LinkId; a: Party; b: Party }[] = [
  { id: 'gs', a: 'google', b: 'seller' }, { id: 'gp', a: 'google', b: 'partner' }, { id: 'gc', a: 'google', b: 'customer' },
  { id: 'sp', a: 'seller', b: 'partner' }, { id: 'sc', a: 'seller', b: 'customer' }, { id: 'pc', a: 'partner', b: 'customer' },
];

export interface Situation {
  id: string; label: B; ctx: B;
  want: Record<Party, B>;
  links: Partial<Record<LinkId, { s: St; n: B }>>;
  levers: B[];
}

export const SITUATIONS: Situation[] = [
  {
    id: 'pilot-stall',
    label: ['Pilot 有資金，客戶遲遲唔上 production', 'Pilot funded, customer slow to go to production'],
    ctx: ['POC 三個月前技術上過咗關。客戶嘅風險同 data team 未簽字，冇 go-live 日期。', 'The POC passed technically three months ago. The customer’s risk and data teams have not signed off, and there is no go-live date.'],
    want: {
      google: ['Workload 上 production。未有 usage 之前，筆資金一蚊都未賺返。', 'The workload in production. Until usage starts, the funding has earned nothing.'],
      seller: ['一個可以放入 forecast 嘅日期；冇嘅話，佢會轉去今期收得成嘅 account。', 'A date he can forecast. Without one he moves to an account that will close this period.'],
      partner: ['後面張實施 SOW。而家 POC 團隊坐喺 bench，或者已經調走。', 'The implementation SOW that follows. Meanwhile the POC team sits on the bench or has been reassigned.'],
      customer: ['喺風險、data governance 同營運成本上面安心，先肯承諾。', 'Comfort on risk, data governance and run cost before it commits.'],
    },
    links: {
      gp: { s: 'a', n: ['兩邊都要上 production 先有錢：Google 收 consumption，partner 收實施 SOW。', 'Both earn only at production: consumption for Google, the implementation SOW for the partner.'] },
      gs: { s: 'c', n: ['筆資金要有人繼續跟先有回報；seller 嘅時鐘叫佢轉場。', 'The funding only pays back if someone stays on the account; the seller’s clock says move on.'] },
      sp: { s: 'c', n: ['Seller 注意力走咗，partner 仲揸住一隊人，覺得被掉低。', 'The seller’s attention leaves while the partner still holds a team, and the partner feels abandoned.'] },
      sc: { s: 'c', n: ['Seller 追日期；客戶未準備好俾。', 'The seller pushes for a date the customer is not ready to give.'] },
      pc: { s: 'c', n: ['客戶想免費延長 pilot；partner 冇能力再貼 bench。', 'The customer asks for another free extension; the partner cannot fund more bench time.'] },
    },
    levers: [
      ['下一筆資金同 production milestone 掛鈎，唔係同「POC 完成」掛鈎。', 'Tie the next tranche of funding to a production milestone, not to “POC complete”.'],
      ['同客戶嘅風險負責人寫低 go-live 條件：邊幾樣嘢未過、邊個負責、幾時。做一個兩星期嘅 production-readiness sprint 逐樣清。', 'Write the go-live conditions with the customer’s risk owner: what is open, who owns it, by when. Run a two-week production-readiness sprint to clear them.'],
      ['Executive sponsor 配對：Google 同 partner 各出一個高層，一齊見客戶嘅 sponsor。', 'An executive sponsor pair: one senior person each from Google and the partner, meeting the customer’s sponsor together.'],
    ],
  },
  {
    id: 'scope',
    label: ['Partner 想做大個 scope', 'Partner wants a bigger scope'],
    ctx: ['客戶想一個 use case go-live。Partner 建議先做九個月嘅 data platform 項目。', 'The customer asked for one use case live. The partner proposes a nine-month data-platform programme first.'],
    want: {
      google: ['第一個 workload 盡快 go-live，之後再擴。', 'A first workload in production soon, then expansion.'],
      seller: ['今期收得成嘅最細嗰件事。', 'The smallest thing that closes this period.'],
      partner: ['一張夠大嘅 SOW，令一隊人九個月都有 utilization。', 'A SOW large enough to keep a team utilised for nine months.'],
      customer: ['用最少錢、最少風險見到成果。', 'The outcome, with the least spend and risk.'],
    },
    links: {
      sp: { s: 'c', n: ['速度對範圍：seller 要快，partner 要大。', 'Speed versus scope: the seller wants fast, the partner wants large.'] },
      pc: { s: 'c', n: ['Partner 想賣大 SOW；客戶想先睇一個細嘅證明。', 'The partner wants the big SOW; the customer wants a small proof first.'] },
      gp: { s: 'c', n: ['「先起地基」會推遲第一筆 consumption；Google 寧願先 land 再 expand。', 'Foundation-first delays the first consumption; Google would rather land, then expand.'] },
      sc: { s: 'a', n: ['兩邊都想第一步行細啲。', 'Both want a small first step.'] },
      gc: { s: 'a', n: ['先有一個上咗線嘅成果，對兩邊都係最好嘅擴張理由。', 'One result in production is the best case for expansion on both sides.'] },
    },
    levers: [
      ['分階段：第一個 use case 用 fixed price，8–12 星期 go-live；platform 工程做第二階段，由講好嘅成果觸發。', 'Phase it: the first use case at a fixed price, live in 8–12 weeks; the platform work as phase two, triggered by an agreed result.'],
      ['用 joint account plan 俾 partner 睇到第一階段後面嘅 pipeline，等佢知細 SOW 唔係全部。', 'Use the joint account plan to show the partner the pipeline behind phase one, so the small SOW is not the whole prize.'],
      ['資金跟第一階段 go-live 走。', 'Attach funding to the phase-one go-live.'],
    ],
  },
  {
    id: 'quarter-end',
    label: ['Seller 就嚟到期末', 'Seller near the end of the sales period'],
    ctx: ['距離結算仲有三個星期。Seller 想簽咗張 commit；partner 張 SOW 未傾掂；客戶 procurement 未行完程序。', 'Three weeks to close. The seller wants the commit signed; the partner’s SOW is not agreed; customer procurement is not finished.'],
    want: {
      google: ['簽 commit，但後面要有 delivery 計劃。', 'A signed commit, with a delivery plan behind it.'],
      seller: ['今期簽到。', 'The signature this period.'],
      partner: ['SOW 同 commit 一齊簽，唔好被留低。', 'Its SOW signed with the commit, not left behind.'],
      customer: ['用個死線攞多啲 discount；自己唔急。', 'To use the deadline for a better price; it is in no hurry.'],
    },
    links: {
      sc: { s: 'c', n: ['客戶識睇日曆：seller 愈急，客戶愈有籌碼。', 'The customer can read a calendar: the more urgent the seller, the more leverage the customer has.'] },
      sp: { s: 'c', n: ['為咗簡化文件，seller 可能將 commit 同 partner 張 SOW 拆開；partner 驚被踢走。', 'To simplify the paper the seller may split the commit from the partner’s SOW; the partner fears being cut out.'] },
      gs: { s: 'c', n: ['冇 delivery 計劃嘅 commit，會變成出年嘅「用唔夠」問題。', 'A commit signed without a delivery plan becomes next year’s under-consumption problem.'] },
      gp: { s: 'a', n: ['Partner 張 SOW 正正係將 commit 變成 consumption 嘅嘢。', 'The partner’s SOW is what turns the commit into consumption.'] },
    },
    levers: [
      ['一早畫好文件流程（MEDDPICC 嘅 Paper process）：邊個簽、幾多重審批、要幾耐。', 'Map the paper process early (the P in MEDDPICC): who signs, how many approvals, how long.'],
      ['揀同客戶已經有 MSA 嘅 partner：SOW 可以幾日內簽，唔使再行 vendor onboarding。', 'Pick a partner that already holds an MSA with the customer: the SOW can be signed in days, with no vendor onboarding.'],
      ['一份 joint close plan，兩張文件都有日期；唔好為咗個日期犧牲 delivery 計劃。', 'One joint close plan with dates for both papers; do not trade the delivery plan for the date.'],
    ],
  },
  {
    id: 'multicloud',
    label: ['客戶要求 multi-cloud', 'Customer asks for multi-cloud'],
    ctx: ['客戶嘅 architecture 委員會要求 data platform 唔可以依賴單一雲。Partner 同時有 AWS 同 Azure practice。', 'The customer’s architecture board requires that the data platform not depend on one cloud. The partner also has AWS and Azure practices.'],
    want: {
      google: ['分析同 AI workload 落喺 Google Cloud。', 'The analytics and AI workloads on Google Cloud.'],
      seller: ['成個 workload，全部。', 'This workload, all of it.'],
      partner: ['邊朵雲都好，有 services 做就得；會用 bench 最鬆、資金最好嗰個 practice 去做。', 'The services work on any cloud; it staffs from whichever practice has people free and better funding.'],
      customer: ['可搬遷、有議價能力、有 exit plan（regulator 會問）。', 'Portability, bargaining power and an exit plan (regulators ask for one).'],
    },
    links: {
      gp: { s: 'c', n: ['Partner 係 multi-cloud：佢可以將工作帶去另一朵雲。', 'The partner is multi-cloud: it can steer the work to another cloud.'] },
      sp: { s: 'c', n: ['Seller 懷疑 partner 帶埋 competitor 入嚟，開始收埋資料。', 'The seller suspects the partner of bringing a competitor in and starts withholding information.'] },
      gc: { s: 'c', n: ['Google 想集中；客戶想留有選擇。', 'Google wants concentration; the customer wants optionality.'] },
      pc: { s: 'a', n: ['Partner 嘅中立，正係客戶信佢嘅原因。', 'The partner’s independence is exactly why the customer trusts it.'] },
    },
    levers: [
      ['爭 partner 嘅 bench：令 Google practice 成為有證書、有資金、有 pipeline 嗰個。', 'Compete for the partner’s bench: make the Google practice the one with certified people, funding and pipeline.'],
      ['唔好同個要求打對台：老實講 open table format 同 cross-cloud 功能做到乜、做唔到乜。', 'Do not fight the requirement: say honestly what open table formats and cross-cloud features do and do not give.'],
      ['同 partner 逐個 account 講好 rules of engagement：邊啲 named account 佢會帶 Google 入去。', 'Agree rules of engagement with the partner account by account: the named accounts where it leads with Google.'],
    ],
  },
  {
    id: 'optimise',
    label: ['Partner 做成本優化，consumption 跌', 'Optimisation work cuts consumption'],
    ctx: ['Partner 做完 FinOps review，發現客戶可以慳 25% 賬單。', 'The partner’s FinOps review finds the customer can cut its bill by 25%.'],
    want: {
      google: ['長線：一個信任 platform、會再擴張嘅客戶。短線：個數會跌。', 'Long term: a customer that trusts the platform and expands. Short term: the number falls.'],
      seller: ['唔好喺今期發生。', 'Not in this period.'],
      partner: ['一個收費嘅優化項目，同埋「可信 consultant」嘅位置。', 'A paid optimisation project and the trusted-adviser position.'],
      customer: ['賬單細啲。', 'A lower bill.'],
    },
    links: {
      sp: { s: 'c', n: ['Partner 嘅好工作，直接減咗 seller 今期嘅數。', 'The partner’s good work directly reduces the seller’s number this period.'] },
      sc: { s: 'c', n: ['客戶想慳；seller 嘅量度 metric 係 usage。', 'The customer wants to save; the seller is measured on usage.'] },
      gs: { s: 'c', n: ['公司嘅長線利益同個人嘅今期數字分開咗。', 'The company’s long-term interest and the individual’s period number diverge.'] },
      pc: { s: 'a', n: ['兩邊都想張單合理。', 'Both want a sensible bill.'] },
      gc: { s: 'a', n: ['長線嚟講，覺得 platform 抵用嘅客戶先會留低同加碼。', 'Over time, a customer that finds the platform good value is the one that stays and expands.'] },
    },
    levers: [
      ['優化同下一個 workload 綁埋一齊：慳返嘅錢喺同一個 commit 入面投去新 use case。', 'Pair the optimisation with the next workload: reinvest the saving in a new use case inside the same commit.'],
      ['Seller 要早過客戶知：優化結果先喺 joint account plan 度過一次。', 'The seller hears first: findings go through the joint account plan before they reach the customer.'],
      ['用成個 account 十二個月嘅淨 consumption 增長嚟量 partner，唔係逐個項目計。', 'Measure the partner on net consumption growth across the account over twelve months, not project by project.'],
    ],
  },
  {
    id: 'direct',
    label: ['Seller 想直接做，唔經 partner', 'Seller wants to go direct'],
    ctx: ['個機會係 partner 帶入嚟、登記咗。而家張單大咗，seller 建議 delivery 改由 Google 自己嘅專業服務同工程師做。', 'The partner brought and registered the opportunity. Now that it is large, the seller suggests Google’s own professional services and engineers deliver it instead.'],
    want: {
      google: ['公開立場係 platform 公司、靠 partner delivery；需要 partner 繼續投資。', 'Its public position is a platform company with partner-led delivery; it needs partners to keep investing.'],
      seller: ['控制權同速度，少啲人要協調。', 'Control and speed, with fewer parties to coordinate.'],
      partner: ['搵單同 delivery 嘅功勞都要認；唔係嘅話，下次唔會再帶單嚟。', 'Credit for sourcing and for delivery; otherwise it stops bringing deals.'],
      customer: ['有人負責、做得掂就得；對渠道政治冇興趣。', 'Someone accountable and capable; no interest in channel politics.'],
    },
    links: {
      sp: { s: 'c', n: ['最直接嘅衝突：邊個做 delivery、邊個攞功勞。', 'The most direct conflict: who delivers and who gets the credit.'] },
      gs: { s: 'c', n: ['公司要 partner ecosystem；個別 seller 想簡單啲。', 'The company wants the partner ecosystem; the individual seller wants simplicity.'] },
      gp: { s: 'a', n: ['Google 公開講明自己唔係 services 公司；partner 肯投資 bench 正係靠呢個承諾。', 'Google says publicly it is not a services company; partners invest in a bench on the strength of that.'] },
      sc: { s: 'a', n: ['兩邊都想快、想有一個人負全責。', 'Both want speed and one accountable owner.'] },
    },
    levers: [
      ['Rules of engagement 喺張單出現之前就寫好：登記咗嘅機會點處理、Google 嘅專家同 partner 各做邊部分。', 'Rules of engagement written before the deal exists: how a registered opportunity is treated, which pieces Google specialists and the partner each do.'],
      ['用事實上報（登記日期、已做嘅工作），唔好用情緒。', 'Escalate with facts (registration date, work already done), not with emotion.'],
      ['俾 seller 睇 partner 對佢個數有乜用：有 delivery 人手，consumption 先會早啲嚟。', 'Show the seller what the partner does for his number: delivery capacity is what makes consumption arrive sooner.'],
    ],
  },
];
