import type { Chapter } from '../../types';

export const chapter: Chapter = {
  id: 'roi/funnel',
  title: { zh: 'Funnel dashboard 與決策練習', en: 'Funnel dashboard and decision exercises' },
  summary: {
    zh: `上一章講 governance 嘅零件，呢章將佢哋砌成一個 funnel：partner 登記嘅機會點樣一級一級變成真實嘅雲 consumption 收入，錢喺邊度漏。之後係四個決定練習：繼續 funding、停、定係加碼。每個都冇標準答案，但有好同差嘅 inference。`,
    en: `The previous chapter covered the parts of governance; this one assembles them into a funnel: how partner-registered opportunities become real cloud consumption revenue stage by stage, and where the money leaks. Four decision exercises follow: keep funding, stop, or invest more. None has a textbook answer, but each has better and worse reasoning.`,
  },
  minutes: 35,
  outcomes: [
    { zh: '由 funnel 數字計出總投資、每個 production workload 成本、ROI 倍數同 payback period', en: 'Compute total investment, cost per production workload, ROI multiple and payback from funnel numbers' },
    { zh: '解釋點解加大 funnel 頂部改變規模但唔改變 ROI，而 downstream conversion rate 先改變 ROI', en: 'Explain why widening the top of the funnel changes scale but not ROI, while downstream conversion changes ROI' },
    { zh: '用 sunk cost、option value 同組合思維去做 funding 決定', en: 'Apply sunk cost, option value and portfolio thinking to funding decisions' },
    { zh: '向 partner 高層解釋一個停止決定，而唔傷害關係', en: 'Explain a stop decision to a partner executive without damaging the relationship' },
  ],
  blocks: [
    { t: 'p', body: {
      zh: `一個 partner 計劃係一個有七級嘅 funnel：登記 → 合資格 → workshop → pilot → technical win → go-live → 12 個月後仲有 usage。錢喺第三、四級用出去（workshop 同 pilot funding），回報喺第六、七級先出現（consumption）。中間隔住嘅 conversion rate，就係成個職位嘅槓桿。

先用「健康」預設睇一次數字，再跟住下面嘅實驗逐個試。`,
      en: `A partner programme is a seven-stage funnel: registered → qualified → workshop → pilot → technical win → go-live → still consuming after 12 months. Money goes out at stages three and four (workshop and pilot funding); the return appears only at stages six and seven (consumption). The conversion rates in between are the leverage of the whole role.

Read the numbers once on the "Healthy" preset, then work through the experiments below.`,
    } },
    { t: 'widget', id: 'roi/funnel', title: { zh: 'Funnel dashboard：由 partner 機會到 consumption 收入', en: 'Funnel dashboard: from partner opportunities to consumption revenue' },
      caption: {
        zh: `全部係本地模擬，數字係示意 [!illus]，gross margin 係假設（Google Cloud 嘅 consumption gross margin 冇公開）。「健康」預設嘅算式：200 個登記 × 50% = 100 合資格 × 40% = 40 個 workshop × 50% = 20 個 pilot × 75% = 15 個 technical win × 80% = 12 個 go-live × 75% = 9 個留存。總投資 = 40 × $25K + 20 × $150K = $1.0M + $3.0M = $4.0M。每個 production workload 成本 = $4.0M ÷ 12 = $333K。年度 consumption = 9 × $1.2M = $10.8M。ROI = $10.8M × 50% ÷ $4.0M = 1.35×。payback：穩定期每月 gross margin = 9 × $100K × 50% = $450K；頭 6 個月爬升期累計 = 3.5 × $450K = $1.575M，之後每月 $450K，第 12 個月累計 $4.275M ≥ $4.0M → 12 個月。`,
        en: `Everything is a local simulation with illustrative numbers [!illus], and the gross margin is an assumption (Google Cloud's gross margin on consumption is not public). The "Healthy" preset worked through: 200 registered × 50% = 100 qualified × 40% = 40 workshops × 50% = 20 pilots × 75% = 15 technical wins × 80% = 12 go-lives × 75% = 9 retained. Investment = 40 × $25K + 20 × $150K = $1.0M + $3.0M = $4.0M. Cost per production workload = $4.0M ÷ 12 = $333K. Annual consumption = 9 × $1.2M = $10.8M. ROI = $10.8M × 50% ÷ $4.0M = 1.35×. Payback: steady monthly gross margin = 9 × $100K × 50% = $450K; the six ramp months accumulate 3.5 × $450K = $1.575M, then $450K a month, reaching $4.275M ≥ $4.0M in month 12 → 12 months.`,
      } },

    { t: 'h', id: 'experiments', text: { zh: '引導實驗', en: 'Guided experiments' } },
    {
      t: 'steps',
      items: [
        { title: { zh: '實驗 1：將 POC → production conversion rate 減半', en: 'Experiment 1: halve POC-to-production conversion' }, body: {
          zh: `揀「健康」，將「Technical win → go-live」由 80% 拉到 40%。**預測先，再睇。**

結果：go-live 由 12 跌到 6；每個 production workload 成本由 $333K 升到 $667K（$4.0M ÷ 6），啱啱一倍；年度 consumption 由 $10.8M 跌到 $5.4M；ROI 由 1.35× 跌到約 0.68×（$5.4M × 50% ÷ $4.0M = 0.675）；payback period 由 12 個月變 21 個月。

留意：**總投資一蚊都冇變**。錢已經喺 pilot 階段用咗；conversion rate 跌，蝕嘅係回報，唔係成本。呢個就係點解 pilot 之後嘅 governance 比 pilot 之前嘅審批更值錢。`,
          en: `Select "Healthy" and pull "Technical win → go-live" from 80% to 40%. **Predict first, then look.**

Result: go-lives fall from 12 to 6; cost per production workload rises from $333K to $667K ($4.0M ÷ 6), exactly double; annual consumption falls from $10.8M to $5.4M; ROI falls from 1.35× to about 0.68× ($5.4M × 50% ÷ $4.0M = 0.675); payback goes from 12 months to 21.

Notice: **total investment has not moved by a dollar**. The money was already spent at the pilot stage; when conversion falls, what is lost is the return, not the cost. This is why governance after the pilot is worth more than approval before it.`,
        } },
        { title: { zh: '實驗 2：將登記機會加一倍', en: 'Experiment 2: double the registered opportunities' }, body: {
          zh: `返去「健康」，將登記機會由 200 拉到 400。

結果：投資由 $4.0M 變 $8.0M，consumption 由 $10.8M 變 $21.6M，**ROI 仲係 1.35×，payback period 仲係 12 個月**。funnel 頂部改變嘅係規模，唔係效率。睇敏感度條：頭兩行永遠係 +0.00×。

含意：「搵多啲 partner、登記多啲機會」係增長策略，唔係回報策略。如果 downstream conversion rate 差，加大頂部只係將同一個問題放大。`,
          en: `Return to "Healthy" and raise registrations from 200 to 400.

Result: investment goes from $4.0M to $8.0M, consumption from $10.8M to $21.6M, and **ROI is still 1.35× with payback still 12 months**. The top of the funnel changes scale, not efficiency. Look at the sensitivity strip: the first two rows are always +0.00×.

Implication: "recruit more partners, register more opportunities" is a growth strategy, not a return strategy. If downstream conversion is poor, widening the top only enlarges the same problem.`,
        } },
        { title: { zh: '實驗 3：pilot purgatory', en: 'Experiment 3: pilot purgatory' }, body: {
          zh: `揀「Pilot purgatory」。Workshop → pilot 係 75%（批得鬆），technical win → go-live 得 20%。

結果：30 個 pilot，$5.5M 投資，得 3 個 go-live；每個 production workload 成本 $1.83M；ROI 0.20×；payback period 64 個月。bottleneck 顯示「Technical win → go-live」。

而家做修正：將 workshop → pilot 收緊到 50%（冇 charter 唔批），technical win → go-live 升到 50%（有 production 路線同預算持有人）。投資跌到 $4.0M，go-live 升到 5，每個成本 $800K，ROI 0.45×，payback period 30 個月。**少批咗 10 個 pilot，多咗 2 個 production workload。** 仲未健康，但方向啱。`,
          en: `Select "Pilot purgatory". Workshop → pilot is 75% (loose approval) and technical win → go-live only 20%.

Result: 30 pilots, $5.5M invested, 3 go-lives; $1.83M per production workload; ROI 0.20×; payback 64 months. The bottleneck reads "Technical win → go-live".

Now fix it: tighten workshop → pilot to 50% (no charter, no approval) and raise technical win → go-live to 50% (a production path and budget holder exist). Investment falls to $4.0M, go-lives rise to 5, cost each $800K, ROI 0.45×, payback 30 months. **Ten fewer pilots approved, two more production workloads.** Not healthy yet, but the right direction.`,
        } },
        { title: { zh: '實驗 4：time to value', en: 'Experiment 4: time to value' }, body: {
          zh: `返去「健康」，將 consumption 爬升期由 6 個月拉到 12 個月。

結果：ROI 倍數冇變（佢用穩定期計），但 payback period 由 12 個月變 15 個月，go-live 後首 12 個月 consumption 由 $8.55M 跌到 $5.85M。採用慢唔會改變最終規模，但會推遲現金，同埋增加中途出事嘅機會。`,
          en: `Return to "Healthy" and stretch the consumption ramp from 6 months to 12.

Result: the ROI multiple is unchanged (it uses the run-rate), but payback goes from 12 months to 15 and consumption in the first 12 months after go-live falls from $8.55M to $5.85M. Slow adoption does not change the eventual size; it delays the cash and adds time for something to go wrong.`,
        } },
        { title: { zh: '實驗 5：比較「周圍派錢」同「少量大注」', en: 'Experiment 5: compare "spray and pray" with "few big bets"' }, body: {
          zh: `「周圍派錢」：600 個登記，$10.7M 投資，ROI 0.20×。「少量大注」：40 個登記，$3.7M 投資，ROI 2.26×。

但唔好就咁話大注好：「少量大注」得 4.7 個期望 go-live，輸一個就少咗兩成幾回報。期望值高，波幅都高。真實嘅組合通常係兩者混合：少數大注加一批有紀律嘅中型 pilot。`,
          en: `"Spray and pray": 600 registrations, $10.7M invested, ROI 0.20×. "Few big bets": 40 registrations, $3.7M invested, ROI 2.26×.

But do not simply conclude that big bets are better: "few big bets" has only 4.7 expected go-lives, so losing one removes over a fifth of the return. High expected value, high variance. A real portfolio is usually a mix: a few big bets plus a set of disciplined mid-sized pilots.`,
        } },
      ],
    },
    { t: 'callout', kind: 'warn', title: { zh: '個 model 冇計乜', en: 'What the model leaves out' }, body: {
      zh: `（1）人：AE、CE 同你自己嘅時間，通常比 funding 金額仲大。（2）Partner 自己嘅投資同 services 收入。（3）售前週期：由登記到 go-live 可以係 6–18 個月，payback period 係由 go-live 起計。（4）擴張：第二個 workload 嘅 consumption 冇計，所以對「land and expand」做得好嘅計劃係低估。（5） conversion rate 之間唔係獨立：收緊前面嘅關卡通常會提升後面嘅 conversion rate，但 model 當佢哋獨立。用嚟建立直覺，唔好用嚟做預測。`,
      en: `(1) People: AE, CE and your own time, usually larger than the funding itself. (2) The partner's own investment and services revenue. (3) The pre-sales cycle: registration to go-live can take 6–18 months, and payback is counted from go-live. (4) Expansion: consumption from a second workload is not counted, so programmes that land and expand well are understated. (5) Conversion rates are not independent: tightening an early gate usually raises later conversion, but the model treats them as independent. Use it to build intuition, not to forecast.`,
    } },
    {
      t: 'cards', cols: 3,
      items: [
        { title: { zh: 'Sunk cost（沉沒成本）', en: 'Sunk cost' }, tag: { zh: '決策工具 1', en: 'Decision tool 1' }, body: { zh: `已經用咗、攞唔返嘅錢。佢唔應該影響下一個決定：無論你繼續定停，嗰筆錢都係冇咗。只比較**由今日起**嘅成本同回報。聽到「我哋已經投咗咁多」就要警覺。`, en: `Money already spent and unrecoverable. It should not affect the next decision: whether you continue or stop, that money is gone. Compare only costs and returns **from today onward**. "We have already put in so much" is the warning phrase.` } },
        { title: { zh: 'Option value（選擇權價值）', en: 'Option value' }, tag: { zh: '決策工具 2', en: 'Decision tool 2' }, body: { zh: `用細錢買「遲啲先決定」嘅權利，等不確定性變細。例：唔即刻批 $150K，先用兩個星期同零資金去搵預算持有人。搵到，成功機會大升；搵唔到，你慳返 $150K。分期 funding 本身就係一串 option。`, en: `Paying a little for the right to decide later, once uncertainty has shrunk. Example: instead of approving $150K now, spend two weeks and no money finding the budget holder. If found, the odds of success jump; if not, you have saved $150K. Tranche funding is itself a chain of options.` } },
        { title: { zh: '組合思維', en: 'Portfolio thinking' }, tag: { zh: '決策工具 3', en: 'Decision tool 3' }, body: { zh: `唔係逐個 deal 問「值唔值得」，係問「呢筆錢放喺邊度期望回報最高」。每個 funding 決定都有機會成本：畀咗 A 就冇得畀 B。亦要睇集中度：全部押喺一個 partner 或者一個客，一出事就全部出事。`, en: `Not asking of each deal "is it worth it" but "where does this money have the highest expected return". Every funding decision has an opportunity cost: money given to A is not available for B. Watch concentration too: everything on one partner or one customer fails together.` } },
      ],
    },

    { t: 'h', id: 'decisions', text: { zh: '決策練習', en: 'Decision exercises' } },
    { t: 'p', body: {
      zh: `四個情境，全部虛構 [!illus]。資金規則同 permission 係練習設定，唔係任何 vendor 嘅真實規則。每個都有一個 fact table：睇清楚先揀。`,
      en: `Four situations, all fictional [!illus]. The funding rules and authority are exercise settings, not any vendor's real rules. Each has a facts table: read it before choosing.`,
    } },
    {
      t: 'scenario',
      s: {
        id: 'scenario:roi/continue-pilot',
        title: { zh: '練習 1：繼續 funding 呢個 pilot？', en: 'Exercise 1: keep funding this pilot?' },
        context: {
          zh: `一個八星期嘅 claims agent pilot，而家係第六個星期。Partner 要求延長四個星期同加 $60K。你有權批、拒絕、或者加條件。`,
          en: `An eight-week claims-agent pilot, now in week six. The partner asks for a four-week extension and a further $60K. You can approve, refuse or attach conditions.`,
        },
        facts: [
          { k: { zh: '已批 funding', en: 'Funding approved' }, v: '$200K' },
          { k: { zh: '已發放', en: 'Released to date' }, v: '$100K' },
          { k: { zh: '準確率', en: 'Accuracy' }, v: { zh: '91%（目標 92%）', en: '91% (target 92%)' } },
          { k: { zh: '處理時間', en: 'Handling time' }, v: { zh: '量唔到：冇 baseline', en: 'unmeasurable: no baseline' } },
          { k: { zh: 'Security 評審', en: 'Security review' }, v: { zh: '未排期', en: 'not booked' } },
          { k: { zh: '客方 sponsor', en: 'Customer sponsor' }, v: { zh: '兩星期前離職，未有接任', en: 'left 2 weeks ago, no successor' } },
          { k: { zh: 'Partner bench', en: 'Partner bench' }, v: { zh: '4 人全職，冇其他項目等緊', en: '4 full-time, nothing else waiting' } },
        ],
        steps: [
          {
            prompt: { zh: `Partner 話：「準確率差 1% 就達標，而家停就嘥晒之前嗰 $100K。」你點決定？`, en: `The partner says: "Accuracy is one point from target; stopping now wastes the $100K already spent." What do you decide?` },
            options: [
              { label: { zh: '批延長同 $60K：差少少就成功', en: 'Approve the extension and the $60K: it is nearly there' }, score: 0, feedback: { zh: `「嘥晒之前嗰 $100K」係 sunk cost 論點：嗰 $100K 無論點都返唔到嚟。而且真正嘅問題唔係準確率：係冇 sponsor、冇 baseline、冇 security 評審。準確率去到 95% 都冇人買。`, en: `"Wastes the $100K" is the sunk-cost argument: that $100K does not come back either way. And the real problem is not accuracy: there is no sponsor, no baseline and no security review. At 95% accuracy there would still be nobody to buy.` } },
              { label: { zh: '即刻停，餘下 $100K 收返', en: 'Stop now and reclaim the remaining $100K' }, score: 1, feedback: { zh: `講得通：三個硬性條件冇咗。但你放棄咗一個平嘅 option：用兩個星期、唔加錢，睇下客會唔會委任新 sponsor。技術結果係好嘅，值得用細成本去確認商業上仲有冇人要。`, en: `Defensible: three hard conditions are gone. But you give up a cheap option: two weeks, no extra money, to see whether the customer names a new sponsor. The technical result is good, and it is worth a small cost to learn whether anyone still wants it commercially.` } },
              { label: { zh: '唔加錢、唔發放餘款；畀兩個星期，條件係：客委任具名 sponsor、量度 baseline、排好 security 評審。三樣齊先傾延長；唔齊就停', en: 'No new money and no release of the balance; allow two weeks on condition that the customer names a sponsor, the baseline is measured and the security review is booked. All three, then discuss an extension; otherwise stop' }, score: 2, feedback: { zh: `呢個係買 option：成本係 partner 兩個星期嘅 bench（佢哋本身冇其他項目等緊），換嚟嘅係三個最大不確定性嘅答案。條件係客觀嘅，日期係定嘅，所以兩個星期後嘅決定會好易做。`, en: `This buys an option: the cost is two weeks of the partner's bench (which has nothing else waiting), and it buys answers to the three largest uncertainties. The conditions are objective and the date is fixed, so the decision in two weeks will be easy.` } },
              { label: { zh: '唔加錢，但畀佢哋照原計劃做埋最後兩個星期', en: 'No new money, but let them finish the last two weeks as planned' }, score: 1, feedback: { zh: `你冇用多錢，但亦冇改變任何嘢。兩個星期後你會有一個 92% 準確率嘅 pilot，同一樣冇 sponsor。`, en: `You spend nothing more but change nothing either. In two weeks you will have a pilot at 92% accuracy and still no sponsor.` } },
            ],
          },
          {
            prompt: { zh: `兩個星期後：客委任咗新嘅營運主管做 sponsor。佢話：「我啱啱上任，優先次序要重新睇，三個月後再傾。」baseline 量咗，security 評審未排。`, en: `Two weeks later: the customer has named a new Head of Operations as sponsor. She says: "I have just started and need to review priorities; let us talk in three months." The baseline is measured; the security review is not booked.` },
            options: [
              { label: { zh: '叫 partner 團隊留守三個月等佢', en: 'Ask the partner team to stay on standby for three months' }, score: 0, feedback: { zh: `四個人 bench 三個月，係 partner 嘅真金白銀，而且冇任何承諾。Partner 下次唔會再為你嘅 pilot 留人。`, en: `Four people on the bench for three months is real money for the partner, with no commitment in return. The partner will not hold staff for your pilots again.` } },
              { label: { zh: '停。將結果（91% 準確率、已量 baseline、設計文件）整理成一份交接文件；同新 sponsor 約定三個月後嘅具體日期同重啟條件；即日通知 partner 釋放團隊', en: 'Stop. Package the results (91% accuracy, measured baseline, design documents) into a handover; agree with the new sponsor a specific date in three months and the conditions for restart; tell the partner the same day to release the team' }, score: 2, feedback: { zh: `停唔等於放棄。你保留咗重啟嘅 option（成本近乎零），釋放咗 partner 嘅 bench，仲畀新 sponsor 一份佢可以用嚟向上匯報嘅文件。餘下 $100K 返去資金池，可以 funding 另一個 pilot。`, en: `Stopping is not abandoning. You keep the option to restart (at almost no cost), free the partner's bench, and give the new sponsor a document she can use upward. The remaining $100K returns to the pool to fund another pilot.` } },
              { label: { zh: '繞過佢，向佢上司投訴佢拖慢項目', en: 'Go over her head and complain that she is delaying the project' }, score: 0, feedback: { zh: `新上任嘅人要時間係合理嘅。你會失去一個未來嘅 sponsor，換唔到任何嘢。`, en: `A newly appointed executive needing time is reasonable. You lose a future sponsor and gain nothing.` } },
            ],
          },
        ],
        debrief: {
          zh: `**原則：停一個 pilot 嘅理由好少係技術，多數係擁有權。用細成本、有限期嘅條件去確認擁有權仲喺唔喺度；唔喺度就乾淨咁停，保留重啟嘅 option。** 留意第一步最佳答案同「即刻停」嘅分別：唔係心軟，係多買咗兩個星期嘅資訊，而成本近乎零。`,
          en: `**Principle: the reason to stop a pilot is rarely technical and usually ownership. Use low-cost, time-boxed conditions to test whether ownership still exists; if not, stop cleanly and keep the option to restart.** Note how the best first answer differs from "stop now": not softness, but two weeks of information bought at almost no cost.`,
        },
      },
    },
    {
      t: 'scenario',
      s: {
        id: 'scenario:roi/stop-project',
        title: { zh: '練習 2：一個上咗線但冇人用嘅項目', en: 'Exercise 2: a project that is live but unused' },
        context: {
          zh: `一個 data platform 項目四個月前 go-live （遲咗兩個月）。五個業務單位入面只有一個用緊。Partner 申請發放最後一期資金，仲提出要 $250K 做「第二期：推動採用」。`,
          en: `A data-platform project went live four months ago (two months late). Only one of five business units is using it. The partner applies for the final funding tranche and also proposes $250K for "phase two: driving adoption".`,
        },
        facts: [
          { k: { zh: '已承諾 funding', en: 'Funding committed' }, v: '$400K' },
          { k: { zh: '已發放', en: 'Released to date' }, v: '$300K' },
          { k: { zh: '最後一期條件', en: 'Final tranche condition' }, v: { zh: 'consumption ≥ 計劃 50%', en: 'consumption ≥ 50% of plan' } },
          { k: { zh: 'Consumption', en: 'Consumption' }, v: { zh: '$16K／月（計劃 $80K）= 20%', en: '$16K/month (plan $80K) = 20%' } },
          { k: { zh: '客方 sponsor', en: 'Customer sponsor' }, v: { zh: '仲喺度；公司啱重組', en: 'in place; company just reorganised' } },
          { k: { zh: '已接入業務單位', en: 'Business units onboarded' }, v: '1 / 5' },
          { k: { zh: 'Partner bench', en: 'Partner bench' }, v: { zh: '首席 architecture 師已調走', en: 'lead architect reassigned' } },
        ],
        steps: [
          {
            prompt: { zh: `先處理最後一期 $100K。Partner 話：「技術 delivery 已經完成，採用係客嘅事。」`, en: `First, the final $100K tranche. The partner says: "Technical delivery is complete; adoption is the customer's business."` },
            options: [
              { label: { zh: '發放：partner 做咗佢應做嘅嘢，關係重要', en: 'Release it: the partner did its part and the relationship matters' }, score: 0, feedback: { zh: `條件寫明係 consumption ≥ 50%，而家係 20%。你破例一次，之後每個 partner 都會要求同樣待遇，milestone 就失去意義。關係係靠規則一致建立嘅，唔係靠破例。`, en: `The condition says consumption ≥ 50%, and it stands at 20%. Make one exception and every partner will ask for the same, and milestones lose their meaning. Relationships are built on consistent rules, not exceptions.` } },
              { label: { zh: '按規則暫不發放，同時同 partner 一齊診斷 20% 嘅原因', en: 'Withhold under the rule, and diagnose the 20% together with the partner' }, score: 2, feedback: { zh: `規則同關係可以並存：「條件未到，所以未發放；我想同你一齊搵出原因，睇下點樣達到。」Partner 講得啱一半：採用唔完全喺佢控制之內，所以診斷好重要。`, en: `Rule and relationship can coexist: "The condition is not met, so it is not released; I want to work out the cause with you and how to get there." The partner is half right: adoption is not wholly in its control, which is why the diagnosis matters.` } },
              { label: { zh: '唔發放，並將呢個 partner 列為表現欠佳', en: 'Withhold, and mark this partner as an under-performer' }, score: 0, feedback: { zh: `未診斷就判罪。如果原因係客重組凍結咗變更計劃，partner 冇做錯嘢。`, en: `A verdict before a diagnosis. If the cause is a change freeze after the customer's reorganisation, the partner did nothing wrong.` } },
            ],
          },
          {
            prompt: { zh: `診斷結果：技術冇問題。其餘四個業務單位冇接入，係因為重組之後客凍結咗變更計劃，只有一個單位主管主動要求。Partner 嘅 $250K「推動採用」方案係培訓同推廣活動，冇具名嘅業務單位負責人。有同事話：「我哋已經投咗 $300K，唔可以畀佢失敗。」`, en: `The diagnosis: the technology works. The other four business units were not onboarded because the customer froze its change programme after the reorganisation; only one unit head asked to proceed. The partner's $250K adoption proposal is training and promotion, with no named business-unit owners. A colleague says: "We have already put in $300K; we cannot let it fail."` },
            options: [
              { label: { zh: '批 $250K：已經投咗 $300K，要保住佢', en: 'Approve the $250K: $300K is already in and must be protected' }, score: 0, feedback: { zh: `典型 sunk cost。嗰 $300K 無論你批唔批都已經用咗。問題係：**新嘅** $250K 會帶嚟幾多新 consumption？冇具名負責人嘅培訓活動，喺一個凍結變更嘅公司入面，答案接近零。`, en: `Classic sunk cost. The $300K is spent whether or not you approve. The question is: how much new consumption will the **new** $250K bring? Training with no named owners, in a company that has frozen change, is close to zero.` } },
              { label: { zh: '拒絕 $250K；改為提出 $40K，接入一個有具名主管同日期嘅業務單位；成功先逐個單位再批', en: 'Decline the $250K; instead offer $40K to onboard one business unit that has a named head and a date; fund further units one at a time on success' }, score: 2, feedback: { zh: `只睇將來嘅數：一個單位大約帶嚟 $16K／月 = $192K／年 consumption；50% gross margin 即係 $96K／年，即每月 $8K。$40K ÷ $8K = 5 個月 payback （如果成功）。而且每個單位係一個獨立 option：第一個成功先買第二個。同 $250K 一次過比，你嘅最大損失由 $250K 變成 $40K。`, en: `Looking only forward: one unit brings roughly $16K a month = $192K a year of consumption; at 50% gross margin that is $96K a year, or $8K a month. $40K ÷ $8K = payback in 5 months (if it works). And each unit is a separate option: buy the second only when the first succeeds. Against $250K in one go, your maximum loss falls from $250K to $40K.` } },
              { label: { zh: '全部停，唔再投任何錢', en: 'Stop everything and invest nothing further' }, score: 1, feedback: { zh: `如果冇任何一個單位主管肯負責，呢個係啱嘅。但 fact table 話有一個單位主動用緊，技術亦冇問題：可能有第二個。用 $40K 去試，比放棄一個已經 go-live 嘅 platform 合理。`, en: `If no unit head will take ownership, this is right. But the facts show one unit using it by choice and working technology: there may be a second. Testing with $40K is more reasonable than abandoning a platform that is already live.` } },
            ],
          },
        ],
        debrief: {
          zh: `**原則：已經用咗嘅錢唔係繼續嘅理由。只問「下一蚊帶嚟幾多」。將大筆追加投資拆成細嘅、有具名負責人嘅階段，每一階段都係一個可以唔行使嘅 option。** 另外：按規則扣起一期資金同繼續幫 partner 搵出路，係可以同時做嘅。`,
          en: `**Principle: money already spent is not a reason to continue. Ask only what the next dollar brings. Break a large follow-on investment into small stages with named owners, each one an option you may decline to exercise.** Also: withholding a tranche under the rule and continuing to help the partner find a way forward can be done at the same time.`,
        },
      },
    },
    {
      t: 'scenario',
      s: {
        id: 'scenario:roi/invest-partner',
        title: { zh: '練習 3：下年嘅 partner 投資放邊度？', en: 'Exercise 3: where does next year’s partner investment go?' },
        context: {
          zh: `你有 $500K 嘅下年度 practice 建設資金（培訓、共同聘請工程師、pilot 資金池）。兩個 partner 都想要晒。下面係過去四季嘅數字。

Partner A：區內 AI-native boutique。Partner B：全球 GSI 嘅區內團隊。`,
          en: `You have $500K of practice-building funds for next year (training, co-funded engineering hires, a pilot pool). Two partners each want all of it. Below are the last four quarters.

Partner A: a regional AI-native boutique. Partner B: the regional team of a global GSI.`,
        },
        facts: [
          { k: { zh: 'A：獲 funding pilot', en: 'A: pilots funded' }, v: { zh: '6 個，共 $900K', en: '6, $900K total' } },
          { k: { zh: 'A：上 production', en: 'A: reached production' }, v: { zh: '4 個，$3.2M 年度 consumption', en: '4, $3.2M annual consumption' } },
          { k: { zh: 'A：bench', en: 'A: bench' }, v: { zh: '25 個認證工程師，utilisation 90%', en: '25 certified engineers, 90% utilised' } },
          { k: { zh: 'B：獲 funding pilot', en: 'B: pilots funded' }, v: { zh: '10 個，共 $1.5M', en: '10, $1.5M total' } },
          { k: { zh: 'B：上 production', en: 'B: reached production' }, v: { zh: '2 個，$2.4M 年度 consumption', en: '2, $2.4M annual consumption' } },
          { k: { zh: 'B：bench', en: 'B: bench' }, v: { zh: '200 個認證，但團隊經常被調走', en: '200 certified, but teams often reassigned' } },
          { k: { zh: 'B：MSA', en: 'B: MSAs' }, v: { zh: '你 40 個目標客入面有 30 個', en: 'at 30 of your 40 target accounts' } },
        ],
        steps: [
          {
            prompt: { zh: `先計數。每個 production workload 嘅 funding 成本：A = $900K ÷ 4 = $225K；B = $1.5M ÷ 2 = $750K。每蚊 funding 帶嚟嘅年度 consumption：A = $3.2M ÷ $0.9M = 3.6；B = $2.4M ÷ $1.5M = 1.6。$500K 點分？`, en: `Do the arithmetic first. Funding cost per production workload: A = $900K ÷ 4 = $225K; B = $1.5M ÷ 2 = $750K. Annual consumption per funding dollar: A = $3.2M ÷ $0.9M = 3.6; B = $2.4M ÷ $1.5M = 1.6. How do you split the $500K?` },
            options: [
              { label: { zh: '全部畀 A：數字最好', en: 'All to A: the best numbers' }, score: 1, feedback: { zh: `數字支持 A，但有兩個問題。一：A 嘅 utilisation 已經 90%，錢要變成新人手先變到產能，請人同培訓要時間。二：集中風險，A 走兩個關鍵人或者被收購，你全年計劃就冇咗。仲有，A 入唔到 B 有 MSA 嗰 30 個客。`, en: `The numbers favour A, but there are two problems. One: A is already 90% utilised, so money becomes capacity only once it becomes new hires, and hiring and training take time. Two: concentration risk; if A loses two key people or is acquired, your year is gone. And A cannot get into the 30 accounts where B holds the MSA.` } },
              { label: { zh: '全部畀 B：規模大，MSA 多，潛力最高', en: 'All to B: scale, many MSAs, the highest potential' }, score: 0, feedback: { zh: `你用「潛力」去獎勵一個 10 個 pilot 得 2 個 go-live 嘅 conversion rate。冇條件嘅錢唔會改變 B 嘅行為，只會令 A 覺得表現好冇用。`, en: `You reward a conversion rate of 2 in 10 on the strength of "potential". Unconditional money will not change B's behaviour; it only tells A that performance does not matter.` } },
              { label: { zh: '大部分（例如 $350K）畀 A，按聘請同認證 milestone 分期；小部分（$150K）畀 B，條件係：指定兩個有 MSA 嘅目標客、一隊具名而且鎖定六個月嘅團隊、每個 pilot 都要有 charter', en: 'Most (say $350K) to A, in tranches against hiring and certification milestones; the rest ($150K) to B on conditions: two named target accounts where it has the MSA, a named team locked for six months, and a charter for every pilot' }, score: 2, feedback: { zh: `組合思維：A 係已經證明咗嘅回報，但產能有上限；B 係一個 option，佢嘅 MSA 值錢，但要先證明 transformation 到。畀 B 嘅錢買嘅係「睇下有條件嘅 B 做唔做到」嘅資訊。如果兩個指定客都上到線，下年加碼就有根據。`, en: `Portfolio thinking: A is proven return with a capacity ceiling; B is an option whose MSAs are valuable but whose conversion is unproven. The money to B buys information: can B deliver when conditions are attached. If both named accounts reach production, increasing next year has a basis.` } },
              { label: { zh: '各畀 $250K，最公平', en: '$250K each, the fairest split' }, score: 0, feedback: { zh: `公平唔係投資準則。平均分等於冇做決定，亦冇傳達任何 message。`, en: `Fairness is not an investment criterion. An even split is no decision at all and sends no message.` } },
            ],
          },
          {
            prompt: { zh: `B 嘅 region 主管打嚟：「我哋規模係嗰間 boutique 嘅十倍，你畀我哋 $150K 仲要加條件？」`, en: `B's regional head calls: "We are ten times the size of that boutique, and you give us $150K with conditions attached?"` },
            options: [
              { label: { zh: '道歉，加到 $250K', en: 'Apologise and raise it to $250K' }, score: 0, feedback: { zh: `你啱啱教識佢：打電話施壓有用。之後每個資金決定都會收到同一個電話。`, en: `You have just taught him that pressure by phone works. Every funding decision will now bring the same call.` } },
              { label: { zh: '將數字攤開：「你哋 10 個 pilot 上咗 2 個，每個成本 $750K。我想投多啲喺你哋度，因為你哋有 30 個 MSA。呢 $150K 同三個條件就係路：兩個客都 go-live，我下年帶住數字去爭取更大嘅投資。」', en: 'Lay out the numbers: "Ten pilots, two in production, $750K each. I want to invest more in you because you hold 30 MSAs. This $150K with three conditions is the path: get both accounts live and I take those numbers into next year to argue for a larger investment."' }, score: 2, feedback: { zh: `有 data、有尊重（承認 MSA 嘅價值）、有一條具體嘅路去攞多啲。你冇話佢差，你話俾佢知點樣贏。高層對高層嘅對話，數字比形容詞有用。`, en: `Data, respect (acknowledging the value of the MSAs) and a concrete path to more. You have not called him weak; you have told him how to win. Between executives, numbers work better than adjectives.` } },
              { label: { zh: '話呢個係公司 policy，你冇得決定', en: 'Say it is company policy and out of your hands' }, score: 0, feedback: { zh: `唔係事實，而且你放棄咗自己嘅判斷同權威。佢下次會直接搵你上司。`, en: `It is not true, and you give up your own judgement and authority. Next time he will go straight to your manager.` } },
            ],
          },
        ],
        debrief: {
          zh: `**原則：投資 partner 要分開三樣嘢：往績（已證明嘅 conversion rate）、產能（錢幾快變成可以 delivery 嘅人）、同通道（MSA 同關係）。好少有 partner 三樣都強；組合嘅意思係用唔同 partner 補唔同嘅位，並用有條件嘅細注去測試未證明嘅嗰個。** 仲有：規模唔係要求投資嘅理由，conversion rate 先係。`,
          en: `**Principle: partner investment separates three things: track record (proven conversion), capacity (how fast money becomes people who can deliver) and access (MSAs and relationships). Few partners are strong on all three; a portfolio uses different partners for different gaps and tests the unproven one with a small conditional stake.** And: size is not a claim on investment; conversion is.`,
        },
      },
    },
    {
      t: 'scenario',
      s: {
        id: 'scenario:roi/portfolio',
        title: { zh: '練習 4：一個預算，三個申請', en: 'Exercise 4: one budget, three requests' },
        context: {
          zh: `季尾，pilot 資金池剩 $300K。三個申請，每個 $150K，你只可以批兩個。括號入面嘅成功機會係你自己嘅估計 [!illus]。`,
          en: `Quarter-end, $300K left in the pilot pool. Three requests at $150K each; you can approve two. The success odds in brackets are your own estimates [!illus].`,
        },
        facts: [
          { k: { zh: 'X：charter', en: 'X: charter' }, v: { zh: '8/8，sponsor 強', en: '8/8, strong sponsor' } },
          { k: { zh: 'X：workload', en: 'X: workload' }, v: { zh: '$600K／年（估 60%）', en: '$600K a year (est. 60%)' } },
          { k: { zh: 'Y：charter', en: 'Y: charter' }, v: { zh: '5/8，冇預算持有人', en: '5/8, no budget holder' } },
          { k: { zh: 'Y：workload', en: 'Y: workload' }, v: { zh: '$2M／年（估 10%）', en: '$2M a year (est. 10%)' } },
          { k: { zh: 'Z：charter', en: 'Z: charter' }, v: { zh: '8/8', en: '8/8' } },
          { k: { zh: 'Z：workload', en: 'Z: workload' }, v: { zh: '$1M／年（估 50%）', en: '$1M a year (est. 50%)' } },
          { k: { zh: 'Z：partner bench', en: 'Z: partner bench' }, v: { zh: '6 個星期後先有人', en: 'no team for 6 weeks' } },
        ],
        steps: [
          {
            prompt: { zh: `期望年度 consumption = workload × 成功機會：X = $600K × 60% = $360K；Y = $2M × 10% = $200K；Z = $1M × 50% = $500K。批邊兩個？`, en: `Expected annual consumption = workload × odds: X = $600K × 60% = $360K; Y = $2M × 10% = $200K; Z = $1M × 50% = $500K. Which two do you approve?` },
            options: [
              { label: { zh: 'Y 同 Z：兩個最大嘅 workload', en: 'Y and Z: the two largest workloads' }, score: 0, feedback: { zh: `Y + Z = $200K + $500K = $700K。你被 $2M 嘅標題數字吸引咗，但冇預算持有人係硬性關卡，10% 可能已經估高咗。`, en: `Y + Z = $200K + $500K = $700K. You are drawn by the $2M headline, but a missing budget holder is a hard gate and 10% may already be generous.` } },
              { label: { zh: 'X 同 Z，Z 定好六個星期後嘅開工日期；Y 唔批，但畀一個星期去搵預算持有人，搵到就用下季資金池', en: 'X and Z, with Z’s start date fixed six weeks out; decline Y but allow one week to find a budget holder, and fund it from next quarter’s pool if found' }, score: 2, feedback: { zh: `X + Z = $360K + $500K = $860K，三個組合入面最高。Z 遲六個星期係可以接受嘅成本，只要日期同具名團隊寫低。對 Y 你買咗一個免費嘅 option：如果搵到預算持有人，成功機會可能由 10% 升到 50%，期望值由 $200K 變 $1M，到時佢係最值得 funding 嘅一個。`, en: `X + Z = $360K + $500K = $860K, the highest of the three pairs. Z's six-week delay is an acceptable cost so long as the date and the named team are written down. On Y you have bought a free option: if a budget holder is found the odds may rise from 10% to 50% and the expected value from $200K to $1M, at which point it is the most fundable of the three.` } },
              { label: { zh: 'X 同 Y：兩個都可以即刻開工', en: 'X and Y: both can start immediately' }, score: 0, feedback: { zh: `X + Y = $360K + $200K = $560K，最低。「可以即刻開工」係活動量度，唔係結果量度。`, en: `X + Y = $360K + $200K = $560K, the lowest. "Can start immediately" measures activity, not outcome.` } },
              { label: { zh: '只批 X，留返 $150K 到下季', en: 'Approve only X and carry $150K into next quarter' }, score: 1, feedback: { zh: `保守，但 Z 嘅 charter 係齊嘅，唯一問題係開工日期。放棄一個期望值 $500K 嘅 pilot 去避開六個星期嘅等待，代價太高。`, en: `Cautious, but Z's charter is complete and its only issue is the start date. Forgoing a pilot with $500K of expected value to avoid a six-week wait costs too much.` } },
            ],
          },
          {
            prompt: { zh: `Y 嘅 partner 主管話：「呢個係你 pipeline 入面最大嘅 deal，你唔批即係殺咗佢。」`, en: `The partner executive behind Y says: "This is the biggest deal in your pipeline; by not approving it you are killing it."` },
            options: [
              { label: { zh: '「唔係唔批，係未批。Charter 缺三樣，最緊要係預算持有人。你一個星期內帶到佢個名同一句確認，我下季第一個批。我可以同你一齊去見 CFO。」', en: '"It is not a no; it is a not yet. The charter is missing three things, above all the budget holder. Bring me a name and one line of confirmation within a week and it is the first approval next quarter. I can come with you to see the CFO."' }, score: 2, feedback: { zh: `講清楚缺乜、點補、幾時、同你會做乜去幫。Partner 走嘅時候有一張行動清單，唔係一個拒絕。`, en: `It states what is missing, how to fix it, by when, and what you will do to help. The partner leaves with an action list, not a refusal.` } },
              { label: { zh: '「規矩係咁，我幫唔到你。」', en: '"Those are the rules; I cannot help you."' }, score: 0, feedback: { zh: `規矩係啱，但你放棄咗幫佢過關嘅角色。Partner manager 唔係閘口保安。`, en: `The rule is right, but you have given up your role in helping it through the gate. A partner manager is not a gatekeeper.` } },
              { label: { zh: '改變主意，用 Y 換走 X', en: 'Change your mind and swap X out for Y' }, score: 0, feedback: { zh: `$200K 換 $360K 嘅期望值，仲令 X 嘅 partner（做足晒功課嗰個）學識：做足功課唔及大聲。`, en: `That trades $360K of expected value for $200K, and teaches X's partner (the one who did the homework) that homework loses to volume.` } },
            ],
          },
        ],
        debrief: {
          zh: `**原則：funding 決定係組合決定。用期望值（規模 × 成功機會）比較，唔好被最大嘅標題數字帶走；對缺咗硬性條件嘅大 deal，買一個平嘅 option 去消除不確定性，唔好用資金去賭。** 成功機會係你嘅估計，會錯；但寫低估計再事後對照，係校準判斷嘅唯一方法。`,
          en: `**Principle: a funding decision is a portfolio decision. Compare on expected value (size × odds), do not follow the largest headline number, and for a big deal missing a hard condition buy a cheap option to remove the uncertainty rather than gambling the funding.** The odds are your estimates and will be wrong; writing them down and checking afterwards is the only way to calibrate judgement.`,
        },
      },
    },

    { t: 'h', id: 'communicating-stop', text: { zh: '點樣講一個停止決定', en: 'How to communicate a stop decision' } },
    {
      t: 'steps',
      items: [
        { title: { zh: '第一句就講決定', en: 'State the decision in the first sentence' }, body: { zh: `唔好鋪墊。「我決定停止 funding 呢個 pilot」放最前，原因跟住。對方喺聽到決定之前，聽唔入任何解釋。`, en: `No preamble. "I have decided to stop funding this pilot" comes first, reasons after. Until the decision is heard, no explanation is.` } },
        { title: { zh: '講事前同意嘅標準，唔講人', en: 'Refer to the criteria agreed in advance, not to people' }, body: { zh: `「Charter 寫明第四個星期要有具名 sponsor 同已排期嘅 security 評審，兩樣都冇。」呢個就係事前寫退出條件嘅價值：停嘅係標準，唔係你個人嘅意見。`, en: `"The charter required a named sponsor and a booked security review by week four, and neither exists." This is the value of writing exit criteria in advance: the criteria stop it, not your personal opinion.` } },
        { title: { zh: '承認對方嘅投入同做得好嘅地方', en: 'Acknowledge their investment and what went well' }, body: { zh: `Partner 嘅團隊用咗六個星期，技術結果可能係好嘅。講出嚟，而且要具體。`, en: `The partner's team spent six weeks and the technical result may be good. Say so, specifically.` } },
        { title: { zh: '講重啟條件', en: 'State the restart conditions' }, body: { zh: `乜嘢改變咗你就會重新 funding。令「停」變成「未係時候」，保留 option。`, en: `What would have to change for you to fund it again. This turns "stopped" into "not yet" and keeps the option.` } },
        { title: { zh: '即日通知，等 partner 可以重新安排人手', en: 'Tell them the same day so the partner can redeploy' }, body: { zh: `拖一個星期先講，partner 就多蝕一個星期 bench。快啲講壞消息係一種尊重。`, en: `Wait a week and the partner loses another week of bench. Delivering bad news quickly is a form of respect.` } },
      ],
    },
    { t: 'say', audience: { zh: '向 partner 高層解釋停止 funding', en: 'Explaining a kill decision to a partner executive' },
      en: `I've decided to stop funding the claims pilot, and I wanted you to hear it from me today so you can redeploy the team. The reason is not the work: your team got accuracy to 91% in six weeks, which is good. The reason is that the charter we both signed needed a named customer sponsor and a booked security review by week four, and since the COO's deputy left we have neither. Without an owner on their side, more of your people's time and more of my funding won't turn into production. Here is what would change my mind: a named sponsor with the production budget, and the security review in the diary. If that happens within the quarter, this goes to the front of my queue, and I'll come with you to make the case to the new Head of Operations.`,
      zh: `我決定停止 funding claims pilot，我想你今日由我口中聽到，等你可以重新安排團隊。原因唔係你哋嘅工作：你哋團隊六個星期將準確率做到 91%，係好嘅。原因係我哋雙方簽嘅 charter 要求第四個星期前有具名客方 sponsor 同已排期嘅 security 評審，而自從 COO 副手離職之後，兩樣都冇。客嗰邊冇人負責，你哋再投人、我再投錢，都變唔到 production。乜嘢會令我改變主意：一個有 production 預算嘅具名 sponsor，同埋 security 評審排咗期。如果今季內發生，呢個項目排我隊頭，我會同你一齊去同新嘅營運主管講。` },

    {
      t: 'quiz', id: 'quiz:roi/funnel',
      questions: [
        {
          q: { zh: '一個計劃 funding 咗 40 個 workshop（每個 $25K）同 20 個 pilot（每個 $150K），最後 12 個上 production。每個 production workload 嘅投資成本係？', en: 'A programme funded 40 workshops ($25K each) and 20 pilots ($150K each), and 12 reached production. What is the investment cost per production workload?' },
          options: ['$150K', '$200K', '$333K', '$4.0M'],
          answer: 2,
          explain: { zh: `總投資 = 40 × $25K + 20 × $150K = $1.0M + $3.0M = $4.0M。÷ 12 = $333K。留意：失敗嘅 pilot 嘅成本，要由成功嘅嗰啲攤分。`, en: `Investment = 40 × $25K + 20 × $150K = $1.0M + $3.0M = $4.0M. ÷ 12 = $333K. Note that the cost of the failed pilots is carried by the successful ones.` },
        },
        {
          q: { zh: '你老細話：「ROI 太低，叫 partner 登記多一倍機會。」如果各級 conversion rate 同每個 funding 額不變，ROI 倍數會點？', en: 'Your manager says: "ROI is too low; have partners register twice as many opportunities." If every conversion rate and funding amount stays the same, what happens to the ROI multiple?' },
          options: [
            { zh: '加一倍', en: 'It doubles' },
            { zh: '唔變：投資同 consumption 按同一比例增加', en: 'It is unchanged: investment and consumption grow by the same factor' },
            { zh: '減半', en: 'It halves' },
            { zh: '視乎 gross margin', en: 'It depends on the gross margin' },
          ],
          answer: 1,
          explain: { zh: `ROI = consumption × gross margin ÷ 投資。機會加倍，workshop 同 pilot 數量加倍（投資加倍），go-live 都加倍（consumption 加倍），比率唔變。要改善 ROI，要郁 workshop 之後嘅 conversion rate、每個 workload 嘅 consumption、或者每個 funding 額。現實入面仲可能更差：硬推登記量通常會拉低 quality 同 conversion rate。`, en: `ROI = consumption × gross margin ÷ investment. Doubling opportunities doubles workshops and pilots (investment) and doubles go-lives (consumption); the ratio is unchanged. Improving ROI means moving conversion after the workshop, consumption per workload, or funding per item. In reality it may be worse: pushing registration volume usually lowers quality and conversion.` },
        },
        {
          q: { zh: '投資 $4.0M。9 個留存 workload，每個穩定期每月 consumption $100K，gross margin 50%，由 go-live 起 6 個月直線爬升。payback period 係？', en: 'Investment is $4.0M. Nine retained workloads, each at $100K of monthly consumption at steady state, 50% gross margin, a linear six-month ramp from go-live. What is the payback?' },
          options: [
            { zh: '9 個月', en: '9 months' },
            { zh: '12 個月', en: '12 months' },
            { zh: '15 個月', en: '15 months' },
            { zh: '18 個月', en: '18 months' },
          ],
          answer: 1,
          explain: { zh: `穩定期每月 gross margin = 9 × $100K × 50% = $450K。頭 6 個月爬升：(1+2+3+4+5+6) ÷ 6 = 3.5 個「滿月」→ $1.575M。仲差 $2.425M ÷ $450K = 5.4 個月 → 要到第 12 個月先過 $4.0M（第 11 個月累計 $3.825M，第 12 個月 $4.275M）。如果唔計爬升期，你會錯估成 9 個月。`, en: `Steady monthly gross margin = 9 × $100K × 50% = $450K. The six ramp months: (1+2+3+4+5+6) ÷ 6 = 3.5 "full months" → $1.575M. The remaining $2.425M ÷ $450K = 5.4 months → $4.0M is passed only in month 12 (month 11 cumulative $3.825M, month 12 $4.275M). Ignoring the ramp gives the wrong answer of 9 months.` },
        },
        {
          q: { zh: '一個項目已經用咗 $300K，結果差。有人提出再投 $250K「救返佢」。以下邊個係正確嘅分析框架？', en: 'A project has consumed $300K with poor results. Someone proposes another $250K to "rescue" it. Which is the correct frame of analysis?' },
          options: [
            { zh: '總共 $550K 嘅投資，回報夠唔夠', en: 'Whether the return justifies the total $550K' },
            { zh: '新嘅 $250K 會帶嚟幾多新增回報；$300K 唔計', en: 'How much additional return the new $250K brings; the $300K is ignored' },
            { zh: '唔投嘅話 $300K 就白費，所以一定要投', en: 'Without it the $300K is wasted, so it must be approved' },
            { zh: '視乎 partner 有幾想要', en: 'It depends on how much the partner wants it' },
          ],
          answer: 1,
          explain: { zh: `$300K 係 sunk cost：兩個選擇之下都係冇咗。決定只取決於新增嘅 $250K 同佢帶嚟嘅新增回報。同埋問：呢 $250K 放喺另一個 pilot 度會唔會更好（機會成本）。`, en: `The $300K is a sunk cost: gone under either choice. The decision depends only on the incremental $250K and the incremental return it brings. And ask whether that $250K would do better in a different pilot (opportunity cost).` },
        },
        {
          q: { zh: '一個大 deal（$2M／年）申請 $150K pilot 資金，但冇預算持有人。最好嘅做法係？', en: 'A large deal ($2M a year) applies for $150K of pilot funding but has no budget holder. The best approach is?' },
          options: [
            { zh: '批，因為 workload 大', en: 'Approve, because the workload is large' },
            { zh: '拒絕，完', en: 'Refuse, full stop' },
            { zh: '暫不批；畀一個短限期去搵預算持有人，搵到先 funding', en: 'Hold; allow a short deadline to find the budget holder, and fund once found' },
            { zh: '批一半', en: 'Approve half' },
          ],
          answer: 2,
          explain: { zh: `呢個係 option value：用一個星期同零資金，去消除最大嘅不確定性。搵到，成功機會大升，值得 funding；搵唔到，你慳返 $150K。批一半係最差：一個資金不足嘅 pilot 加一個冇人買嘅結果。`, en: `This is option value: a week and no money to remove the largest uncertainty. If found, the odds jump and it deserves funding; if not, you have saved $150K. Approving half is the worst: an under-funded pilot with nobody to buy the result.` },
        },
        {
          q: { zh: '你要話畀 partner 高層知你停咗佢哋個 pilot 嘅 funding。以下邊個開場最好？', en: 'You must tell a partner executive you have stopped funding their pilot. Which opening is best?' },
          options: [
            { zh: '「首先我想講，我哋好重視同你哋嘅合作關係⋯⋯」', en: '"First let me say how much we value our partnership..."' },
            { zh: '「我決定停止 funding 呢個 pilot，想你今日由我度聽到，等你可以重新安排團隊。原因係⋯⋯」', en: '"I have decided to stop funding this pilot and wanted you to hear it from me today so you can redeploy the team. The reason is..."' },
            { zh: '用電郵通知，避免尷尬', en: 'Send an email to avoid awkwardness' },
            { zh: '「上面決定咗，我都冇辦法。」', en: '"It was decided above me; there is nothing I can do."' },
          ],
          answer: 1,
          explain: { zh: `決定放第一句、即日講、講明點解對佢有用（可以重新安排人手）。鋪墊會令對方更焦慮；電郵係逃避；推畀「上面」會令你之後講嘅任何嘢都冇份量。`, en: `The decision first, the same day, with why that is useful to them (they can redeploy). A preamble raises anxiety; email is avoidance; blaming "above" removes the weight from anything you say afterwards.` },
        },
      ],
    },
    {
      t: 'sources',
      items: [
        { label: 'Google Cloud Blog — Partner Consumption Packs (Partner Services Funds, Deal Acceleration Funds)', url: 'https://cloud.google.com/blog/topics/partners/partner-consumption-packs-accelerate-journey-to-the-cloud', date: '2026-12-12' },
        { label: 'Google Cloud Blog — How the partner ecosystem is building the agentic enterprise (claims generated from consumption milestones)', url: 'https://cloud.google.com/blog/topics/partners/how-google-cloud-partner-ecosystem-is-building-the-agentic-enterprise', date: '2026-12-12' },
        { label: 'Yahoo Finance — MIT NANDA report on generative AI pilots (direction of pilot-to-production evidence)', url: 'https://finance.yahoo.com/news/mit-report-95-generative-ai-105412686.html', date: '2026-12-12' },
        { label: 'Verdict — Alphabet Q3 2026 results (Google Cloud operating income; gross margin on consumption is not disclosed)', url: 'https://www.verdict.co.uk/alphabet-reports-25-revenue-growth-q3-2026/', date: '2026-12-12' },
      ],
    },
  ],
};
