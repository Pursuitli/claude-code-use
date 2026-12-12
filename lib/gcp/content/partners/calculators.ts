import type { Chapter } from '../../types';

export const chapter: Chapter = {
  id: 'partners/calculators',
  title: { zh: '六個財務計算機', en: 'Six financial calculators' },
  summary: {
    zh: `六個計算機，三個由 partner 角度（項目損益、utilization、fixed price），一個橫跨兩邊（partner 每 $1 雲支出賺幾多 services），兩個由 Google 角度（consumption 爬升、pre-sales 投資 payback）。每個都有公式、驗算例子同引導練習。所有數字都係示意。`,
    en: `Six calculators: three from the partner’s side (project P&L, utilization, fixed price), one spanning both (services earned per $1 of cloud spend), and two from Google’s side (consumption ramp, pre-sales payback). Each shows its formula, a worked check and guided exercises. Every number is illustrative.`,
  },
  minutes: 30,
  outcomes: [
    { zh: '心算得出 utilization、realisation 同超支對 margin 嘅影響', en: 'Estimate in your head what utilization, realisation and overrun do to margin' },
    { zh: '解釋點解 partner 喺 go-live 前賺錢、Google 喺 go-live 後賺錢，同呢個時間差引起嘅行為', en: 'Explain why the partner earns before go-live and Google after, and the behaviour that timing gap causes' },
    { zh: '用 payback period 同每個 production win 嘅資金，判斷一筆 pre-sales 投資值唔值', en: 'Judge a pre-sales investment by payback and funding per production win' },
    { zh: '用 partner CEO 嘅角度決定起唔起一個 20 人嘅 Google bench', en: 'Decide, as a partner CEO, whether to build a 20-person Google bench' },
  ],
  blocks: [
    {
      t: 'p',
      body: {
        zh: `上一章講概念，呢章畀你親手拉數。做法：先睇預設值同「驗算」嗰行，確認你明條公式；再做練習，估咗答案先拉。目標係練到唔使計算機都講得出方向同大約幅度，因為同 GSI managing partner 或者 Google sales director 傾嗰陣，你冇時間開 spreadsheet。`,
        en: `The last chapter covered the concepts; here you move the numbers yourself. First read the defaults and the “Check” line to confirm you follow the formula; then do the exercises, guessing the answer before you move a slider. The aim is to be able to state the direction and rough size without a calculator, because in a conversation with a GSI managing partner or a Google sales director there is no time to open a spreadsheet.`,
      },
    },
    {
      t: 'callout', kind: 'illus',
      title: { zh: '呢啲數字係乜', en: 'What these numbers are' },
      body: {
        zh: `全部預設值都係為咗解釋機制而揀嘅整數，以美元計，大致參考香港同新加坡本地 delivery 嘅水平（每日 $800–1,800 嘅 GSI 本地 rate 範圍 [!conv]）。佢哋唔係任何公司嘅真實 data。Google 嘅 gross margin 係示意：Google 冇公開產品層面嘅 gross margin；公開嘅係 Google Cloud 2026 年第三季營業利潤率大約 36% [!fact]。`,
        en: `Every default is a round number chosen to show a mechanism, in US dollars, loosely based on onshore delivery in Hong Kong and Singapore (the US$800–1,800 a day range for GSI onshore rates [!conv]). They are not any company’s real data. Google’s gross margin here is illustrative: Google does not publish product-level gross margin; what is public is a Google Cloud operating margin of about 36% in Q3 2026 [!fact].`,
      },
    },

    { t: 'h', id: 'project-pnl', text: { zh: '① consultant 項目損益', en: '1 · Consulting project profitability' } },
    { t: 'widget', id: 'partners/project-pnl' },
    {
      t: 'callout', kind: 'key', title: { zh: '留意乜', en: 'What to notice' },
      body: {
        zh: `成本係按**可用**時數計，收入係按**可收費**時數計。所以收入少一蚊，gross margin 就少一蚊。條 gross margin 曲線係彎嘅：utilization 愈低，每跌一點就愈傷。`,
        en: `Cost is charged on **available** hours; revenue is earned on **billable** hours. So a dollar of revenue lost is a dollar of gross profit lost. The margin curve bends: the lower utilization is, the more each further point hurts.`,
      },
    },
    {
      t: 'details', summary: { zh: '練習 1A：utilization 由 75% 跌到 65%，margin 點變？點解？', en: 'Exercise 1A: utilization falls from 75% to 65%. What happens to margin, and why?' },
      blocks: [{ t: 'p', body: {
        zh: `75%：收入 $225,000、gross margin $65,000、gross margin 28.9%。65%：收入 $195,000、gross margin $35,000、gross margin 17.9%。Utilization 跌 10 點，gross margin 跌 11 點，gross margin 金額跌 46%。原因：$160,000 嘅成本一蚊都冇少，所以少收嘅 $30,000 全數由 gross margin 度扣。打和點係 53.3%（$80 ÷ $150）。`,
        en: `At 75%: revenue $225,000, gross profit $65,000, margin 28.9%. At 65%: revenue $195,000, gross profit $35,000, margin 17.9%. Ten points of utilization cost eleven points of margin and 46% of the profit in dollars. The reason: the $160,000 of cost does not move, so the $30,000 of revenue lost comes entirely out of profit. Break-even is 53.3% ($80 ÷ $150).`,
      } }],
    },
    {
      t: 'details', summary: { zh: '練習 1B：重設，再將 realisation 由 100% 拉到 90%（即係打九折）', en: 'Exercise 1B: reset, then take realisation from 100% to 90% (a 10% discount)' },
      blocks: [{ t: 'p', body: {
        zh: `Gross margin 由 33.3% 跌到 25.9%，gross margin 由 $80,000 跌到 $56,000（少 30%），打和 utilization 由 53.3% 升到 59.3%。一個九折令利潤少三成。所以 partner 嘅 seller 為咗贏單俾 discount，delivery lead 會好大反應。`,
        en: `Margin falls from 33.3% to 25.9%, gross profit from $80,000 to $56,000 (down 30%), and break-even utilization rises from 53.3% to 59.3%. A 10% discount removes 30% of the profit. That is why a delivery lead reacts strongly when the partner’s seller discounts to win.`,
      } }],
    },

    { t: 'h', id: 'utilization', text: { zh: '② 工程師 utilization', en: '2 · Engineer utilization' } },
    { t: 'widget', id: 'partners/utilization' },
    {
      t: 'callout', kind: 'key', title: { zh: '留意乜', en: 'What to notice' },
      body: {
        zh: `同一個人，用淨可用時數做分母係 80%，用 2,000 小時做分母係 72%。比較兩間 partner 之前，先問分母。另外，「唔收費」嘅日子有三種：培訓同考證書（投資）、內部同 pre-sales（投資）、bench（等待）。只有最後一種係純成本。`,
        en: `The same person is at 80% on net available hours and 72% on a 2,000-hour basis. Ask about the denominator before comparing two partners. Also, unbilled days come in three kinds: training and certification (investment), internal and pre-sales (investment), bench (waiting). Only the last is pure cost.`,
      },
    },
    {
      t: 'details', summary: { zh: '練習 2A：bench 由 20 日加到 40 日', en: 'Exercise 2A: raise bench from 20 to 40 days' },
      blocks: [{ t: 'p', body: {
        zh: `Utilization 由 80.0% 跌到 71.1%；每人 gross margin 由 30.6% 跌到 21.9%；20 人嘅 practice gross margin 由 $1.32M 跌到 $0.84M。每人多一個月冇工開，成個 practice 就少賺 $480,000。呢個就係 pipeline 可見度對 partner 嘅價值。`,
        en: `Utilization falls from 80.0% to 71.1%; margin per consultant from 30.6% to 21.9%; gross profit for the 20-person practice from $1.32M to $0.84M. One more unassigned month per person costs the practice $480,000. That is what pipeline visibility is worth to a partner.`,
      } }],
    },
    {
      t: 'details', summary: { zh: '練習 2B：重設，再將培訓由 10 日加到 20 日（一次考證書衝刺）', en: 'Exercise 2B: reset, then raise training from 10 to 20 days (a certification push)' },
      blocks: [{ t: 'p', body: {
        zh: `Utilization 跌到 75.6%，每人少收 $12,000，20 人合共 $240,000。呢個就係你叫 partner「年底前多考 20 張證書」嘅價錢。問自己：你拎乜嘢去換？一個有資金嘅 engagement，或者兩個有名嘅 account 引薦，先叫對等。`,
        en: `Utilization falls to 75.6%, revenue per head drops $12,000, and across 20 people that is $240,000. That is the price of asking a partner for “20 more certifications by year-end”. Ask yourself what you are bringing in exchange: a funded engagement or two named-account introductions would be a fair trade.`,
      } }],
    },

    { t: 'h', id: 'fixed-price', text: { zh: '③ Fixed-price 項目 gross margin', en: '3 · Fixed-price project margin' } },
    { t: 'widget', id: 'partners/fixed-price' },
    {
      t: 'callout', kind: 'key', title: { zh: '留意乜', en: 'What to notice' },
      body: {
        zh: `T&M 嘅 margin 係一條平線；fixed price 係一個分佈。預設情境入面，計劃 gross margin 33.3%，但概率加權之後得 20.7%，仲有 5% 機會蝕本。平均數唔夠用：partner 嘅 CFO 睇嘅係條尾。`,
        en: `T&M margin is a flat line; fixed price is a distribution. In the default case the planned margin is 33.3%, but probability-weighted it is 20.7%, with a 5% chance of a loss. The mean is not enough: a partner’s CFO looks at the tail.`,
      },
    },
    {
      t: 'details', summary: { zh: '練習 3A：超支保持 +20%，將 change order 收回比例拉到 50%', en: 'Exercise 3A: keep the overrun at +20% and set change-order recovery to 50%' },
      blocks: [{ t: 'p', body: {
        zh: `實際 gross margin 由 20.0% 升到 27.3%；概率加權 gross margin 由 20.7% 升到 27.9%；蝕本機會由 5% 變 0%。Change order 紀律唔係行政瑣事，佢將條尾斬走。`,
        en: `Actual margin rises from 20.0% to 27.3%; the probability-weighted margin from 20.7% to 27.9%; the chance of a loss from 5% to 0%. Change-order discipline is not administration: it cuts off the tail.`,
      } }],
    },
    {
      t: 'details', summary: { zh: '練習 3B：重設，超支設 0%，AI 慳工時設 20%', en: 'Exercise 3B: reset, set overrun to 0% and the AI saving to 20%' },
      blocks: [{ t: 'p', body: {
        zh: `Fixed price：gross margin 46.7%，gross margin $140,000。睇「同樣工時用 T&M 做」嗰格：收入跌到 $240,000，gross margin 得 $80,000。同一個生產力提升，喺 fixed price 之下係多賺 $40,000，喺 T&M 之下係少賺 $20,000。呢個就係 AI 推住 services 行業離開按工時收費嘅原因。`,
        en: `Fixed price: margin 46.7%, gross profit $140,000. Now read the “Same hours on T&M” tile: revenue falls to $240,000 and gross profit to $80,000. The same productivity gain is worth $40,000 more under fixed price and $20,000 less under T&M. That is why AI pushes the services industry away from charging by the hour.`,
      } }],
    },

    { t: 'h', id: 'partner-revenue', text: { zh: '④ Partner 實施收入', en: '4 · Partner implementation revenue' } },
    { t: 'widget', id: 'partners/partner-revenue' },
    {
      t: 'callout', kind: 'fact', title: { zh: '$7.05 呢個數嘅出處同限制', en: 'Where $7.05 comes from, and its limits' },
      body: {
        zh: `[!fact] Canalys 同 Google Cloud 合作委託嘅研究（2025 年 6 月發佈）：客戶每用 US$1 喺 Google Cloud，partner「up to」US$7.05 收入，以三年計。呢個係**上限**，適用於覆蓋 Advise 至 Manage 全個生命週期嘅 partner，而且係 vendor 委託嘅研究。計算機預設用 $3 [!illus]。你喺面試引用嗰陣要講明「up to」同「Google-commissioned」。`,
        en: `[!fact] A Canalys study commissioned with Google Cloud (published June 2025): for each US$1 a customer spends on Google Cloud, partners earn “up to” US$7.05 over three years. It is a **ceiling**, for partners covering the whole lifecycle from Advise to Manage, and it is a vendor-commissioned study. The calculator defaults to $3 [!illus]. If you quote it in an interview, say “up to” and “Google-commissioned”.`,
      },
    },
    {
      t: 'details', summary: { zh: '練習 4A：閂晒其他階段，淨係留 Build', en: 'Exercise 4A: switch off every stage except Build' },
      blocks: [{ t: 'p', body: {
        zh: `實際 multiplier 由 $3.00 跌到 $0.72；三年 services 收入由 $6.0M 跌到 $1.44M；services gross margin $504,000。一間「淨係做 build」嘅 boutique 引用 $7.05 嚟寫 business case，係用錯咗數。佢真正嘅問題係：下一步加 Design（25%）定 Manage（18%）？`,
        en: `The effective multiplier falls from $3.00 to $0.72; three-year services revenue from $6.0M to $1.44M; services gross profit $504,000. A build-only boutique that quotes $7.05 in its business case is using the wrong number. Its real question is whether to add Design (25%) or Manage (18%) next.`,
      } }],
    },
    {
      t: 'details', summary: { zh: '練習 4B：重設，比較 resale gross margin 同 services gross margin', en: 'Exercise 4B: reset and compare resale profit with services profit' },
      blocks: [{ t: 'p', body: {
        zh: `Resale：$2M × 8% = $160,000。Services：$2.1M。Services 佔合計 gross margin 93%。所以 partner 肯做薄利嘅 resale 唔係為咗 resale 本身，而係為咗出賬權同 usage data，嗰啲先帶嚟 services。`,
        en: `Resale: $2M × 8% = $160,000. Services: $2.1M. Services are 93% of total gross profit. So a partner accepts thin resale not for the resale itself but for billing ownership and usage data, which are what bring the services.`,
      } }],
    },

    { t: 'h', id: 'consumption', text: { zh: '⑤ Hyperscaler 雲端 consumption 收入', en: '5 · Hyperscaler cloud consumption revenue' } },
    { t: 'widget', id: 'partners/consumption' },
    {
      t: 'callout', kind: 'key', title: { zh: '留意乜', en: 'What to notice' },
      body: {
        zh: `呢個係 Google 同佢個 seller 見到嘅畫面。Commit 係簽名；consumption 先係收入。Pilot 期間條線係平嘅，go-live 之後先爬。所以對 Google 嚟講，最值錢嘅唔係簽幾大張 commit，而係**go-live 日期提早幾多**。Commit 點樣按年或按期結算，各 contract 唔同 [!conv]。`,
        en: `This is the picture Google and its seller see. A commit is a signature; consumption is the revenue. The line is flat during the pilot and climbs only after go-live. So what is worth most to Google is not the size of the commit but **how much earlier the go-live date is**. How a commit is settled, by year or over the term, varies by contract [!conv].`,
      },
    },
    {
      t: 'details', summary: { zh: '練習 5A：將 go-live 由第 6 個月推遲到第 9 個月', en: 'Exercise 5A: move go-live from month 6 to month 9' },
      blocks: [{ t: 'p', body: {
        zh: `第一年 consumption 由 $435K 跌到 $210K；三年合計由 $2.835M 跌到 $2.565M，少咗 $270K，即 3 ×（$100K − $10K）。每遲一個月 go-live，就少一個月嘅「穩定期減 pilot」。呢個數就係你同 partner 講「點解要用 production sprint」、同客戶講「點解要早啲搞掂風險審批」嘅依據。`,
        en: `Year-1 consumption falls from $435K to $210K; the three-year total from $2.835M to $2.565M, a loss of $270K, which is 3 × ($100K − $10K). Each month of delay removes one month of “steady state minus pilot”. That number is your case to the partner for a production sprint, and to the customer for clearing risk review early.`,
      } }],
    },
    {
      t: 'details', summary: { zh: '練習 5B：重設，將每年 commit 由 $600K 拉到 $1.2M（即穩定期 usage）', en: 'Exercise 5B: reset, then raise the annual commit from $600K to $1.2M (the steady-state run-rate)' },
      blocks: [{ t: 'p', body: {
        zh: `第一年用唔夠 $765K，而且三年計都係差 $765K：第二、三年啱啱用到 commit，冇多出嚟補返第一年。一張按穩定期 usage、由第一日起計嘅 commit，因為有 ramp，數學上係用唔夠嘅。Seller 為咗今期個數簽大咗，出年就變成客戶同 Google 之間嘅 shortfall 對話。`,
        en: `Year 1 is $765K under, and the three-year total is also $765K under: years two and three only just meet the commit, with nothing spare to make up year one. A commit sized at the steady-state run-rate from day one cannot be met, because of the ramp. A seller who oversizes it for this period’s number creates next year’s shortfall conversation between the customer and Google.`,
      } }],
    },

    { t: 'h', id: 'presales-payback', text: { zh: '⑥ Pre-sales 投資 payback period', en: '6 · Pre-sales investment payback' } },
    { t: 'widget', id: 'partners/presales-payback' },
    {
      t: 'callout', kind: 'key', title: { zh: '留意乜', en: 'What to notice' },
      body: {
        zh: `兩條線嘅形狀唔同。Partner 嘅現金升得早、但 SOW 做完就停；Google 嘅現金升得遲、但一直升。另外要分清「贏咗嘅話幾耐 payback」同「計埋風險幾耐 payback」：40% 機會即係平均要 funding 2.5 個 POC 先有一個 go-live，每個 production win 實際用 $100,000 資金。呢個 model 係教學用嘅簡化，唔係 Google 審批資金嘅方法（嗰啲準則冇公開）。`,
        en: `The two lines have different shapes. The partner’s cash rises early and stops when the SOW ends; Google’s rises late and keeps rising. Also separate “payback if it wins” from “risk-adjusted payback”: at 40% you fund 2.5 POCs on average for each one that goes live, so each production win really costs $100,000 of funding. This model is a teaching simplification, not how Google approves funding (those criteria are not public).`,
      },
    },
    {
      t: 'details', summary: { zh: '練習 6A：將 go-live 機會由 40% 拉到 20%，再拉到 10%', en: 'Exercise 6A: take the production probability from 40% to 20%, then 10%' },
      blocks: [{ t: 'p', body: {
        zh: `20%：Google 計埋風險嘅 payback period 由 4 個月變 8 個月，每個 win 嘅資金由 $100K 變 $200K；partner 嘅預期淨值由 $22,000 跌到 $1,000。10%：Google go-live 後要 16 個月先 payback，但仲係回到； partner 變咗負 $9,500，喺呢個 model 入面唔 payback。**Partner 會早過 Google 退出**：Google 嘅年金收入頂得住低 conversion rate，partner 一次過嘅 SOW 頂唔住。所以 partner 對 POC 嘅 qualify 會嚴過 Google 嘅 seller，呢個係合理嘅，唔係唔合作。`,
        en: `At 20%: Google’s risk-adjusted payback goes from 4 months to 8 and funding per win from $100K to $200K; the partner’s expected net falls from $22,000 to $1,000. At 10%: Google needs 16 months after go-live but still pays back, while the partner is at minus $9,500 and never pays back in this model. **The partner drops out before Google does**: Google’s annuity can tolerate a low conversion rate; the partner’s one-off SOW cannot. So a partner qualifies a POC harder than Google’s seller does, which is rational, not uncooperative.`,
      } }],
    },
    {
      t: 'details', summary: { zh: '練習 6B：重設，將「由贏單到 go-live」由 4 個月拉到 8 個月', en: 'Exercise 6B: reset, then stretch “build time from win to go-live” from 4 months to 8' },
      blocks: [{ t: 'p', body: {
        zh: `Google 嘅 payback 由第 10 個月推到第 14 個月，24 個月回報倍數由 4.5× 跌到 3.5×。Partner 嘅 SOW gross margin 總額冇變（呢個 model 假設 SOW 價錢固定）。如果 partner 係 T&M，build 長咗佢仲會收多咗。同一個延誤，對 Google 係損失，對 partner 可以係中性甚至有利。呢個就係下一章嘅起點。`,
        en: `Google’s payback moves from month 10 to month 14 and its 24-month return multiple falls from 4.5× to 3.5×. The partner’s total SOW profit does not change (the model holds the SOW price fixed). If the partner were on T&M, a longer build would earn it more. The same delay is a loss to Google and neutral or even positive for the partner. That is where the next chapter starts.`,
      } }],
    },

    { t: 'h', id: 'synthesis', text: { zh: '綜合練習：起唔起一個 20 人嘅 Google bench', en: 'Synthesis: whether to build a 20-person Google bench' } },
    {
      t: 'scenario',
      s: {
        id: 'scenario:partners/bench-20',
        title: { zh: '你係 partner 嘅 CEO', en: 'You are the partner’s CEO' },
        context: {
          zh: `[!illus] Lumen Harbour Consulting 係一間虛構嘅 SI，總部喺香港，新加坡有辦事處，180 人，有 AWS 同 Azure 兩個 practice。Google 嘅 partner manager 同你講：未來十二個月區內有幾間銀行同保險公司嘅 data 同 AI 項目，想你起一個 20 人嘅 Google Cloud data & AI practice。你要決定點做。`,
          en: `[!illus] Lumen Harbour Consulting is a fictional SI headquartered in Hong Kong with an office in Singapore, 180 people, and AWS and Azure practices. Google’s partner manager tells you that several banks and insurers in the region have data and AI programmes coming in the next twelve months, and asks you to build a 20-person Google Cloud data and AI practice. You have to decide how.`,
        },
        facts: [
          { k: { zh: '每人每年 loaded cost', en: 'Loaded cost per head per year' }, v: '$150,000' },
          { k: { zh: 'Bill rate', en: 'Bill rate' }, v: { zh: '$150／小時', en: '$150 per hour' } },
          { k: { zh: '20 人 bench 每月成本', en: 'Monthly cost of a 20-person bench' }, v: '$250,000' },
          { k: { zh: '打和 utilization', en: 'Break-even utilization' }, v: '55.6%' },
          { k: { zh: '由請人到第一日 bill', en: 'Hire to first billed day' }, v: { zh: '約 3 個月', en: 'about 3 months' } },
          { k: { zh: 'Google 口頭提出', en: 'Google’s verbal offer' }, v: { zh: '「有 pipeline」、兩個 POC 嘅資金', en: '“There is pipeline”, funding for two POCs' } },
        ],
        steps: [
          {
            prompt: { zh: '第一步：起幾大？', en: 'Step one: how big do you start?' },
            options: [
              { label: { zh: '即刻請齊 20 人，表示決心', en: 'Hire all 20 now to show commitment' }, score: 0, feedback: { zh: '三個月 ramp 就先沉 $750,000，而你手上只有一句「有 pipeline」。如果頭兩張單遲咗一季，再多沉 $750,000。決心唔係用 bench 嘅大細嚟表示。', en: 'The three-month ramp alone sinks $750,000, against nothing firmer than “there is pipeline”. If the first two deals slip a quarter, another $750,000 goes. Commitment is not shown by the size of the bench.' } },
              { label: { zh: '先由 AWS／Azure practice 轉 6 個人做核心，講明按已簽 SOW 嘅數量分階段加到 20', en: 'Reskill six people from the AWS and Azure practices as a core, with staged growth to 20 as SOWs are signed' }, score: 2, feedback: { zh: '6 人每月成本 $75,000，三個月沉 $225,000，係全數嘅三成。轉技能快過新請，而且呢班人已經識客戶行業。分階段令你嘅風險同 Google 嘅 pipeline 兌現速度掛鈎。', en: 'Six people cost $75,000 a month, so three months sinks $225,000, 30% of the full amount. Reskilling is faster than hiring and these people already know the clients’ industries. Staging ties your risk to how fast Google’s pipeline turns real.' } },
              { label: { zh: '等 Google 帶到第一張已簽嘅單先請人', en: 'Wait until Google brings a signed deal before hiring anyone' }, score: 0, feedback: { zh: '冇合資格嘅人，Google 嘅 seller 唔會帶你入 account；等到有單先請人，已經遲咗三個月，張單會去咗有 bench 嘅 competitor 度。', en: 'With no qualified people, Google’s sellers will not take you into accounts; hiring after the deal appears is three months late, and the deal goes to a competitor with a bench.' } },
            ],
          },
          {
            prompt: { zh: '第二步：你向 Google 嘅 partner manager 要乜嘢做交換？', en: 'Step two: what do you ask Google’s partner manager for in exchange?' },
            options: [
              { label: { zh: '更高嘅資金比例', en: 'A higher funding percentage' }, score: 1, feedback: { zh: '資金有用，但佢只係 funding 個別 engagement，唔會填滿 bench。冇單可以做，幾高嘅比例都係零。', en: 'Funding helps, but it pays for individual engagements and does not fill a bench. A high percentage of no work is still nothing.' } },
              { label: { zh: '一份 joint account plan：有名嘅 account、每個 account 嘅 Google seller、預計時間，同埋頭兩個有資金嘅 engagement', en: 'A joint account plan: named accounts, the Google seller on each, expected timing, and the first two funded engagements' }, score: 2, feedback: { zh: 'Bench 嘅成本 = 人數 × 成本 × 等待時間。你控制到前兩樣，Google 影響到第三樣。有名、有 seller、有日期嘅 pipeline，直接縮短等待時間；資金再減輕頭幾個 engagement 嘅成本。', en: 'Bench cost = heads × cost × waiting time. You control the first two; Google influences the third. A pipeline with names, sellers and dates shortens the wait directly, and funding lightens the first engagements.' } },
              { label: { zh: '保證升上 Diamond', en: 'A guaranteed move to Diamond' }, score: 0, feedback: { zh: 'Tier 係按成績計出嚟嘅，partner manager 承諾唔到；而且招牌本身唔會令任何人 billable。', en: 'Tier is earned on results and is not a partner manager’s to promise; and a badge makes no one billable.' } },
            ],
          },
          {
            prompt: { zh: '第三步：頭幾個 engagement 點 pricing？', en: 'Step three: how do you price the first engagements?' },
            options: [
              { label: { zh: 'T&M，因為新 practice 估唔準工時', en: 'T&M, because a new practice cannot estimate well' }, score: 1, feedback: { zh: '穩陣，margin 可預測。但你同 Google 嘅誘因唔啱：佢要快 go-live，你嘅收入隨時間增加。而且你嘅工程師用咗 AI 工具慳到嘅工時，全部變成少收。', en: 'Safe, with a predictable margin. But your incentive does not match Google’s: it wants a fast go-live while your revenue grows with time. And every hour your engineers save with AI tooling becomes revenue you do not bill.' } },
              { label: { zh: '細範圍嘅 fixed price：一個 use case、8–12 星期、acceptance 標準同 go-live 掛鈎，客戶責任同 change order 寫清楚', en: 'A tightly scoped fixed price: one use case, 8–12 weeks, acceptance tied to go-live, with client obligations and change orders written down' }, score: 2, feedback: { zh: '細範圍令超支條尾短；acceptance 同 go-live 掛鈎令你同 Google、同客戶三方對齊；fixed price 令 AI 生產力變成你嘅 margin。前提係 SOW 寫得夠緊。', en: 'A small scope keeps the overrun tail short; acceptance tied to go-live aligns you with Google and the customer; fixed price turns AI productivity into your margin. It depends on a tightly written SOW.' } },
              { label: { zh: '按客戶慳到嘅成本分成', en: 'A share of the customer’s cost savings' }, score: 1, feedback: { zh: '方向啱，但太早。新 practice 未有 baseline data，客戶嘅 data quality 同採用率你又控制唔到。做完兩三個 fixed-price 項目、有自己嘅 data 之後先試。', en: 'The right direction, too early. A new practice has no baseline data, and you do not control the customer’s data quality or adoption. Try it after two or three fixed-price projects have given you your own numbers.' } },
            ],
          },
          {
            prompt: { zh: '第四步：六個月後，practice 有 12 人，utilization 58%。AWS practice lead 想借 5 個人三個月。', en: 'Step four: six months in, the practice has 12 people at 58% utilization. The AWS practice lead wants to borrow five of them for three months.' },
            options: [
              { label: { zh: '拒絕：呢班人係 Google practice 嘅', en: 'Refuse: these people belong to the Google practice' }, score: 0, feedback: { zh: '58% 啱啱高過 55.6% 嘅打和點。拒絕即係揀繼續差唔多冇錢賺，同時令內部兩個 practice 對立。', en: '58% is barely above the 55.6% break-even. Refusing means choosing to stay near zero profit while setting two internal practices against each other.' } },
              { label: { zh: '借，但要有召回條款；同時拎 data 去搵 Google partner manager：邊幾個 named account 遲咗、點解、下一季有乜實在嘅嘢', en: 'Lend them with a recall clause; and take the data to Google’s partner manager: which named accounts slipped, why, and what is firm for next quarter' }, score: 2, feedback: { zh: '借人即刻改善公司整體 utilization，召回條款保住 Google 嗰邊嘅 capacity。更重要係用事實同 Google 重新對一次 pipeline。Bench 流向有已簽工作嘅地方；想佢留喺 Google，Google 就要帶嚟工作。', en: 'Lending improves firm-wide utilization at once, and the recall clause protects capacity for Google. More important is resetting the pipeline with Google on facts. A bench flows to where the signed work is; if Google wants it to stay, Google has to bring work.' } },
              { label: { zh: '解散 Google practice', en: 'Close the Google practice' }, score: 0, feedback: { zh: '六個月同 58% 未夠判斷。你會蝕晒已經投入嘅證書、reference 同同 Google seller 建立嘅關係。先做重新對齊，俾多一季。', en: 'Six months and 58% is too little to judge on. You would write off the certifications, the references and the relationships with Google’s sellers. Realign first and give it another quarter.' } },
            ],
          },
        ],
        debrief: {
          zh: `四個決定背後係同一條數：**bench 成本 = 人數 × loaded cost × 等待時間**。分階段減人數；joint account plan 同資金減等待時間；細範圍 fixed price 令頭幾個項目同 Google 嘅時間表一致；借人同重新對齊係 utilization 跌嗰陣嘅 security 閥。

調轉角度：如果你係 Google 嘅 partner manager，呢四步話你知 partner CEO 需要你拎乜嘢上枱。唔係「我哋好重視呢段合作」，而係名、seller、日期同資金。`,
          en: `One sum sits behind all four decisions: **bench cost = heads × loaded cost × waiting time**. Staging cuts the heads; a joint account plan and funding cut the wait; a tightly scoped fixed price puts the first projects on Google’s timetable; lending people and realigning are the safety valve when utilization dips.

Now turn it around: if you are Google’s partner manager, these four steps tell you what the partner’s CEO needs you to put on the table. Not “we value this partnership”, but names, sellers, dates and funding.`,
        },
      },
    },
    {
      t: 'say',
      audience: { zh: '用一句講晒六個計算機', en: 'The six calculators in one answer' },
      en: `The partner makes most of its money before go-live, on hours or a fixed price. Google makes its money after go-live, on consumption. So I look at every investment twice: what it does to the partner's utilization and margin, and what it does to the go-live date. A month earlier in production is usually worth more to Google than a bigger commit.`,
      zh: `Partner 大部分錢喺 go-live 之前賺，按工時或者包價。Google 嘅錢喺 go-live 之後賺，按 consumption。所以每一筆投資我都睇兩次：佢對 partner 嘅 utilization 同 margin 有乜影響，同佢對 go-live 日期有乜影響。對 Google 嚟講，早一個月上 production 通常比一張更大嘅 commit 更值錢。`,
    },
    {
      t: 'quiz', id: 'quiz:partners/calculators',
      questions: [
        {
          q: { zh: '一個 consultant 全年可用 1,800 小時，bill 咗 1,350 小時，標準價 $160，realisation 90%。佢嘅全年收入係？', en: 'A consultant has 1,800 available hours, bills 1,350, at a standard rate of $160 with 90% realisation. What is the annual revenue?' },
          options: ['$216,000', '$194,400', '$259,200', '$172,800'],
          answer: 1,
          explain: { zh: '1,350 × $160 × 90% = $194,400。Utilization 係 75%（1,350 ÷ 1,800），但收入睇 billable 時數，唔係可用時數。', en: '1,350 × $160 × 90% = $194,400. Utilization is 75% (1,350 ÷ 1,800), but revenue is driven by billable hours, not available hours.' },
        },
        {
          q: { zh: '一個團隊 loaded cost 每小時 $90，bill rate $150，realisation 100%。打和 utilization 係？', en: 'A team has a loaded cost of $90 an hour and a bill rate of $150 with 100% realisation. What is break-even utilization?' },
          options: ['40%', '50%', '60%', '75%'],
          answer: 2,
          explain: { zh: '打和 utilization = loaded cost ÷（bill rate × realisation）= $90 ÷ $150 = 60%。如果再打九折，就變 66.7%。', en: 'Break-even utilization = loaded cost ÷ (bill rate × realisation) = $90 ÷ $150 = 60%. With a 10% discount it becomes 66.7%.' },
        },
        {
          q: { zh: 'Google funding 一個 $60,000 嘅 POC。上 production 嘅機會 30%，go-live 後每月 consumption $100,000，示意 gross margin 50%。計埋風險，go-live 後幾耐 payback？', en: 'Google funds a $60,000 POC. The chance of reaching production is 30%; monthly consumption once live is $100,000 at an illustrative 50% gross margin. What is the risk-adjusted payback after go-live?' },
          options: [{ zh: '1.2 個月', en: '1.2 months' }, { zh: '2 個月', en: '2 months' }, { zh: '4 個月', en: '4 months' }, { zh: '12 個月', en: '12 months' }],
          answer: 2,
          explain: { zh: '每月 gross margin $50,000；× 30% = $15,000 預期 gross margin；$60,000 ÷ $15,000 = 4 個月。贏咗先計就係 1.2 個月，但嗰個數冇計輸咗嗰七成。', en: 'Monthly gross profit $50,000; × 30% = $15,000 expected; $60,000 ÷ $15,000 = 4 months. Counting only a win gives 1.2 months, but that ignores the 70% that do not make it.' },
        },
        {
          q: { zh: '一個 workload 穩定期每月用 $200,000，pilot 期 usage 係 10%。go-live 遲咗兩個月，contract 期內 Google 少咗幾多 consumption？', en: 'A workload will run at $200,000 a month in steady state; pilot usage is 10% of that. Go-live slips two months. How much consumption does Google lose inside the term?' },
          options: ['$40,000', '$200,000', '$360,000', '$400,000'],
          answer: 2,
          explain: { zh: '每遲一個月少（穩定期 − pilot）= $200,000 − $20,000 = $180,000；兩個月 $360,000。前提係條 ramp 喺 contract 期內行得完。', en: 'Each month of delay loses (steady − pilot) = $200,000 − $20,000 = $180,000; two months is $360,000. This holds as long as the ramp still completes inside the term.' },
        },
        {
          q: { zh: '一間淨係做 Build 嘅 boutique 喺 business case 寫：「客戶每用 $1 Google Cloud，我哋賺 $7.05。」最準確嘅批評係？', en: 'A build-only boutique writes in its business case: “For every $1 of Google Cloud spend, we earn $7.05.” What is the most accurate criticism?' },
          options: [
            { zh: '個數應該係 $5.32', en: 'The number should be $5.32' },
            { zh: '$7.05 係 Google 委託研究入面覆蓋全生命週期嘅上限；Build 只佔 24%，即最多約 $1.69', en: '$7.05 is the ceiling in a Google-commissioned study for a full-lifecycle partner; Build is 24% of it, so at most about $1.69' },
            { zh: 'Multiplier 只適用於 GSI', en: 'The multiplier only applies to GSIs' },
            { zh: '冇問題，呢個係 Google 官方數字', en: 'Nothing; it is an official Google number' },
          ],
          answer: 1,
          explain: { zh: '$7.05 × 24% = $1.69，而且仍然係「最多」。引用 vendor 委託研究嘅數字，要帶埋佢嘅條件一齊講。', en: '$7.05 × 24% = $1.69, and that is still an “up to”. A number from a vendor-commissioned study has to be quoted with its conditions.' },
        },
        {
          q: { zh: 'POC 上 production 嘅機會跌到好低嗰陣，邊個會先唔想再做？點解？', en: 'When the chance of a POC reaching production gets very low, who wants to stop first, and why?' },
          options: [
            { zh: 'Google，因為佢出資金', en: 'Google, because it pays the funding' },
            { zh: 'Partner，因為佢嘅回報係一次過嘅 SOW，頂唔住低 conversion rate；Google 嘅回報係持續嘅 consumption', en: 'The partner, because its return is a one-off SOW that cannot absorb a low conversion rate; Google’s return is ongoing consumption' },
            { zh: '客戶，因為佢冇得益', en: 'The customer, because it gains nothing' },
            { zh: '兩邊同時', en: 'Both at the same moment' },
          ],
          answer: 1,
          explain: { zh: '年金式收入可以用少數嘅成功攤分多數嘅失敗；一次過嘅項目 gross margin 做唔到。所以 partner 對機會嘅 qualify 會嚴啲，partner manager 要預咗。', en: 'An annuity lets a few wins carry many losses; a one-off project profit cannot. So the partner qualifies opportunities harder, and a partner manager should expect that.' },
        },
      ],
    },
    {
      t: 'sources',
      items: [
        { label: 'Google Cloud blog — Canalys study: maximizing partner growth with Google Cloud (the “up to $7.05” multiplier and stage split)', url: 'https://cloud.google.com/blog/topics/partners/new-study-on-maximizing-partner-growth-with-google-cloud/', date: '2026-12-12' },
        { label: 'Deltek — Professional services billable utilization at a historic low (SPI 2026 benchmark)', url: 'https://www.deltek.com/resources/articles/professional-services-billable-utilization-historic-low/', date: '2026-12-12' },
        { label: 'Verdict — Alphabet Q3 2026 results (Google Cloud operating income)', url: 'https://www.verdict.co.uk/alphabet-reports-25-revenue-growth-q3-2026/', date: '2026-12-12' },
        { label: '9to5Google — Alphabet Q3 2026 earnings (Google Cloud revenue)', url: 'https://9to5google.com/2026/10/28/alphabet-q3-2026-earnings/', date: '2026-12-12' },
        { label: 'Google Cloud blog — Partner Consumption Packs (PSF and DAF named)', url: 'https://cloud.google.com/blog/topics/partners/partner-consumption-packs-accelerate-journey-to-the-cloud', date: '2026-12-12' },
      ],
    },
  ],
};
