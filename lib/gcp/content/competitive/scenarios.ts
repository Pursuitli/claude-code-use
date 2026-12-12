import type { Chapter } from '../../types';

export const chapter: Chapter = {
  id: 'competitive/scenarios',
  title: { zh: '競爭 deal 情境演練', en: 'Competitive deal scenarios' },
  summary: {
    zh: '六個虛構但寫實嘅競爭 deal。每個你要決定點樣喺現有 vendor 面前定位 Google Cloud、帶邊類 partner、喺邊個 workload 落腳。最好嘅答案好多時唔係「全部取代」，而係共存、落一個楔子 workload，或者走。',
    en: 'Six fictional but realistic competitive deals. In each you decide how to position Google Cloud against the incumbent, which kind of partner to bring and which workload to land on. The best answer is often not to displace everything, but to coexist, land a wedge workload or walk away.',
  },
  minutes: 30,
  outcomes: [
    { zh: '用六步框架拆任何一個有現有 vendor 嘅 account', en: 'Break down any account with an incumbent using a six-step framework' },
    { zh: '分得出「現有 vendor 嘅真鎖定」同「客人口中嘅反對」', en: 'Tell the incumbent’s real lock-in apart from the objection the customer voices' },
    { zh: '為一個楔子 workload 揀啱 partner 類型同證明 metric', en: 'Choose the right partner profile and proof metric for a wedge workload' },
    { zh: '認得出應該走嘅 deal，同講得出點解', en: 'Recognise a deal to walk away from and say why' },
  ],
  blocks: [
    {
      t: 'p',
      body: {
        zh: '前兩章俾咗你事實。呢章練判斷。每個情境三至四步，每步三個選項，分數 0／1／2：2 分係最佳，1 分係講得通但有更好，0 分係風險大。揀完會見到你揀嗰個同最佳嗰個嘅理由。**理由比分數重要**：面試官唔會問你揀乜，會問你點解。',
        en: 'The previous two chapters gave you facts. This one trains judgement. Each scenario has three or four steps with three options scored 0, 1 or 2: 2 is best, 1 is defensible but not best, 0 is risky. After choosing you see the reasoning for your pick and for the best one. **The reasoning matters more than the score**: an interviewer will not ask what you chose but why.',
      },
    },
    {
      t: 'callout', kind: 'illus', title: { zh: '全部係示意', en: 'Everything here is illustrative' },
      body: {
        zh: '所有公司、人物、數字都係虛構 [!illus]。產品事實同 list price 係真嘅（來源見前兩章同章末）。框架係作者嘅整理，**唔係 Google 嘅官方 sales 方法** [!assume]；Google 內部點樣分配 partner、點樣計 seller 業績，並無公開資料，呢度唔會扮知。',
        en: 'Every company, person and number is fictional [!illus]. Product facts and list prices are real (sources in the previous two chapters and at the end of this one). The framework is the author’s own, **not an official Google sales methodology** [!assume]; how Google assigns partners or credits sellers internally is not public, and nothing here pretends otherwise.',
      },
    },

    { t: 'h', id: 'framework', text: { zh: '六步框架', en: 'The six-step framework' } },
    {
      t: 'steps',
      items: [
        { title: { zh: '1. 現有 vendor 嘅真鎖定', en: '1. The incumbent’s real lock-in' }, body: {
          zh: '客人講嘅反對（「已經包喺 EA」）同真正嘅鎖定（identity、data 引力、未用完嘅 commit、團隊技能）通常唔同。先搵真嗰個，因為你繞唔過佢，只可以避開佢。',
          en: 'The objection a customer voices (“it’s already in our EA”) usually differs from the real lock-in (identity, data gravity, unspent commit, team skills). Find the real one first, because you cannot break it; you can only go around it.' } },
        { title: { zh: '2. 客人未滿足嘅結果', en: '2. The customer’s unmet outcome' }, body: {
          zh: '有預算、有負責人、而現有 platform 做唔到或者做得好辛苦嘅一個業務結果。無呢樣嘢，你只係另一個想換走人哋 vendor 嘅 seller。',
          en: 'One business outcome that has budget and an owner and that the incumbent platform cannot deliver, or delivers painfully. Without it you are just another seller trying to swap out someone’s supplier.' } },
        { title: { zh: '3. Google 對「嗰個」結果嘅不對稱優勢', en: '3. Google’s asymmetric advantage for THAT outcome' }, body: {
          zh: '唔係「Google 普遍有乜好」，而係對呢個結果，Google 有乜係現有 vendor 無嘅：Ads／GA4 data、多模態 Gemini、Spanner 級 consistency、按 query 或按 usage 買。如果答唔出，去第 6 步之前就應該停。',
          en: 'Not what is generally good about Google, but what Google has for this outcome that the incumbent lacks: Ads or GA4 data, multimodal Gemini, Spanner-class consistency, buying per query or on consumption. If you cannot answer, stop before step 6.' } },
        { title: { zh: '4. 最細而贏得到嘅 workload', en: '4. The smallest winnable workload' }, body: {
          zh: '細到唔使搬大量 data、唔使改 identity、唔使 CIO 推翻自己之前嘅決定；但大到有一個管理層關心嘅數字。',
          en: 'Small enough to need no bulk data move, no identity change and no CIO reversing an earlier decision; large enough to carry a number an executive cares about.' } },
        { title: { zh: '5. 幫你減風險嘅 partner', en: '5. The partner who de-risks it' }, body: {
          zh: '問三樣：佢有無呢個行業嘅 IP（唔係通用 AI 技能）？佢喺現有 vendor 嗰邊有無利益衝突？個 workload 嘅大細啱唔啱佢嘅 delivery 模式？一個十週嘅楔子俾四十人嘅 GSI 團隊做，同俾五個人嘅專門店做，係兩個結果。',
          en: 'Ask three things: does it have IP in this industry (not generic AI skills)? Does it have a conflict of interest on the incumbent’s side? Does the size of the workload fit its delivery model? A ten-week wedge delivered by a forty-person GSI team and by a five-person specialist are two different outcomes.' } },
        { title: { zh: '6. 證明 metric', en: '6. The proof metric' }, body: {
          zh: '開始之前寫低：一個業務 metric、baseline、目標、量度方法、同「達唔到就停」嘅條件。無呢樣嘢嘅 POC 係免費 consultant 服務。',
          en: 'Written down before starting: one business metric, its baseline, the target, how it is measured and the condition under which you stop. A POC without this is free consulting.' } },
      ],
    },

    { t: 'h', id: 's-a', text: { zh: '情境 A：Azure + M365 標準化嘅 region 銀行', en: 'Scenario A: a regional bank standardised on Azure and M365' } },
    {
      t: 'scenario',
      s: {
        id: 'scn:competitive/bank-fabric',
        title: { zh: '「Fabric 同 Copilot 已經喺我哋個 EA 入面」', en: '“Fabric and Copilot are already in our EA”' },
        context: {
          zh: 'Harbourline Bank [!illus] 係一間總部喺香港、業務遍及東南亞嘅 region 銀行。IT 全面 Microsoft 標準化。你（Google Cloud partner manager）同一間 partner 第一次見 CIO。佢開場就話：「多謝你哋嚟，但 Fabric 同 Copilot 已經喺我哋個 EA 入面。」',
          en: 'Harbourline Bank [!illus] is a regional bank headquartered in Hong Kong with operations across Southeast Asia. IT is fully Microsoft-standardised. You, the Google Cloud partner manager, and a partner are meeting the CIO for the first time. The CIO opens with: “Thanks for coming, but Fabric and Copilot are already in our EA.”',
        },
        facts: [
          { k: { zh: '員工', en: 'Employees' }, v: '8,000' },
          { k: { zh: 'Identity', en: 'Identity' }, v: 'Entra ID + M365 E5' },
          { k: { zh: 'Data platform', en: 'Data platform' }, v: 'Fabric F256, Power BI' },
          { k: { zh: 'EA renewal', en: 'EA renewal' }, v: { zh: '14 個月後', en: 'in 14 months' } },
          { k: { zh: '數碼營銷', en: 'Digital marketing' }, v: 'Google Ads + GA4' },
        ],
        steps: [
          {
            prompt: { zh: 'CIO 講完嗰句。你第一個回應係乜？', en: 'The CIO has just said it. What is your first response?' },
            options: [
              { label: { zh: '攞 benchmark 出嚟，證明 BigQuery 同 Gemini 喺效能同 model quality 上面贏 Fabric 同 Copilot。', en: 'Bring out benchmarks showing BigQuery and Gemini beat Fabric and Copilot on performance and model quality.' }, score: 0, feedback: {
                zh: '你喺攻擊 CIO 自己做嘅決定，而且攻錯地方。真鎖定係 EA、Entra identity 同 Power BI 技能，唔係產品效能。Benchmark 贏咗，contract、identity 同再培訓成本仍然喺度。',
                en: 'You are attacking a decision the CIO made, and in the wrong place. The real lock-in is the EA, Entra identity and Power BI skills, not product performance. Win the benchmark and the contract, identity and retraining costs are all still there.' } },
              { label: { zh: '同意佢：對標準 report 同 Office 助理，嗰個係合理選擇。然後問：有無一個已經有預算、但現有 platform 做得好辛苦嘅結果？', en: 'Agree: for standard reporting and the Office assistant that is a sensible choice. Then ask: is there an outcome that already has budget but that the current platform struggles to deliver?' }, score: 2, feedback: {
                zh: '認咗事實令 CIO 放低戒心，然後將對話由「邊個 platform」轉去「邊個結果」。呢個係框架第 1、2 步：唔好撞真鎖定，去搵未滿足嘅結果。',
                en: 'Conceding the fact lowers the CIO’s guard, and then the conversation moves from which platform to which outcome. These are steps 1 and 2 of the framework: do not hit the real lock-in; look for the unmet outcome.' } },
              { label: { zh: '提出用 credits 同 discount，令 Google 嘅總成本低過 EA 入面嘅 Fabric。', en: 'Offer credits and discounts so that Google’s total cost undercuts Fabric inside the EA.' }, score: 1, feedback: {
                zh: '價錢有時係入場券，但而家未有 workload，你係喺度同一樣「已經畀咗錢」嘅嘢鬥平。而且你唔應該喺未知有咩機制可用之前承諾 funding。先搵結果，後傾商業條款。',
                en: 'Price is sometimes the ticket in, but with no workload defined you are competing on cost against something already paid for. Nor should you promise funding before knowing which mechanisms apply. Find the outcome first; discuss commercials later.' } },
            ],
          },
          {
            prompt: { zh: '傾落去發現三件事：（1）營銷部想做 customer 360，但 GA4 同 Ads data 要每星期人手匯出；（2）反詐騙團隊月尾跑 graph 分析會令 Fabric capacity throttle；（3）有人提議全行 8,000 人試 AI 助理。你揀邊個做楔子？', en: 'Discovery surfaces three things: (1) marketing wants a customer 360, but GA4 and Ads data are exported by hand every week; (2) the fraud team’s month-end graph analysis throttles Fabric capacity; (3) someone suggests an AI assistant trial for all 8,000 staff. Which do you choose as the wedge?' },
            options: [
              { label: { zh: '營銷分析：GA4 同 Ads data 原生落 BigQuery，同 CRM 抽取嘅 data 合併；管理層繼續用 Power BI 睇。', en: 'Marketing analytics: GA4 and Ads data land natively in BigQuery and join with CRM extracts; executives go on reading it in Power BI.' }, score: 2, feedback: {
                zh: '呢個係 Google 嘅不對稱優勢：data 本身已經喺 Google 度。唔使郁員工 identity，唔使搬核心銀行 data，CMO 有預算同數字。Power BI 留喺上面，CIO 唔使推翻任何決定。',
                en: 'This is Google’s asymmetric advantage: the data is already with Google. No employee identity changes, no core banking data moves, and the CMO has budget and a number. Power BI stays on top, so the CIO reverses nothing.' } },
              { label: { zh: '反詐騙 graph 分析：痛點最清楚，搬去 BigQuery 就唔會 throttle。', en: 'Fraud graph analysis: the pain is clearest, and on BigQuery it would not throttle.' }, score: 1, feedback: {
                zh: '痛係真嘅，但第一個 workload 就要將最敏感嘅 deal data 搬出 Azure，security 同 compliance 審查會拖好耐，Microsoft 亦可以用加大 capacity 解決。適合做第二階段，等信任建立咗先。',
                en: 'The pain is real, but making the first workload one that moves the most sensitive transaction data out of Azure invites a long security and compliance review, and Microsoft can answer with more capacity. A good phase two, once trust exists.' } },
              { label: { zh: '全行 AI 助理：用 Gemini Enterprise 取代 Copilot，8,000 個 seat 嘅單最大。', en: 'The bank-wide assistant: replace Copilot with Gemini Enterprise; 8,000 seats is the biggest deal.' }, score: 0, feedback: {
                zh: '正面撞向最硬嘅鎖定：文件、郵件、identity 全部喺 M365，Copilot 已經喺 EA。Gemini Enterprise 有 M365 connector，但喺人哋主場鬥 seat，贏面最低，仲會令 CIO 將你歸類做麻煩。',
                en: 'A head-on collision with the hardest lock-in: documents, mail and identity are all in M365 and Copilot is already in the EA. Gemini Enterprise has M365 connectors, but fighting for seats on someone else’s home ground has the lowest odds and marks you as trouble to the CIO.' } },
            ],
          },
          {
            prompt: { zh: '揀邊類 partner delivery 呢個營銷分析楔子？', en: 'Which kind of partner should deliver this marketing-analytics wedge?' },
            options: [
              { label: { zh: '而家幫銀行管 Microsoft 資產嘅 GSI（佢哋都有 Google practice）。', en: 'The GSI that currently runs the bank’s Microsoft estate (it has a Google practice too).' }, score: 1, feedback: {
                zh: '佢哋有關係同門禁卡，呢個有價值。但負責呢個 account 嘅係佢哋 Microsoft practice，個人利益係保護 EA。十週嘅細項目亦唔啱佢哋嘅 delivery 模式。留返 scaling 階段先請佢哋入嚟。',
                en: 'It has the relationships and the building passes, which is worth something. But the account is run by its Microsoft practice, whose personal interest is protecting the EA, and a ten-week job does not fit its delivery model. Bring it in at the scale-up stage.' } },
              { label: { zh: '一間專做 Google data、有銀行營銷分析 accelerator 同本地監管 delivery 經驗嘅 region 專門店。', en: 'A regional Google data specialist with banking marketing-analytics accelerators and local regulatory delivery experience.' }, score: 2, feedback: {
                zh: '行業 IP（現成嘅 customer 360 model）、無 Microsoft 利益衝突、細團隊啱細 workload。對佢哋嚟講呢單係重要客戶，會派最好嘅人。',
                en: 'Industry IP (a ready customer-360 model), no Microsoft conflict of interest and a small team that fits a small workload. For this firm the bank is a marquee account, so it will send its best people.' } },
              { label: { zh: '唔用 partner，由 Google 自己嘅團隊直接做。', en: 'No partner: have Google’s own team deliver it.' }, score: 0, feedback: {
                zh: 'Google 公開嘅立場係「我哋唔係服務公司」，delivery 靠 partner [!fact]。而且你個角色就係 partner manager。無 partner 即係無本地 delivery 能力、無行業 IP，go-live 之後亦無人 scaling。',
                en: 'Google’s public stance is “we’re not a services company”; delivery goes through partners [!fact]. And your role is partner manager. No partner means no local delivery capacity, no industry IP and nobody to expand the work after go-live.' } },
            ],
          },
          {
            prompt: { zh: '點樣定義證明同商業結構？', en: 'How do you define the proof and the commercial shape?' },
            options: [
              { label: { zh: '十週 pilot，一個 metric （例如受眾名單更新由五日變當日），按 usage pricing，唔要 commit；CMO 同 CIO 一齊簽 success criteria 同 go-live 路徑。', en: 'A ten-week pilot with one metric (audience lists refreshed same-day instead of after five days, say), on consumption pricing with no commit; CMO and CIO jointly sign the success criteria and the path to production.' }, score: 2, feedback: {
                zh: '一個業務 metric、有 baseline、兩個負責人簽名、有 go-live 路徑。按 query pricing 令 pilot 成本同 usage 掛鈎，CIO 唔使為一個實驗去 procurement 委員會。',
                en: 'One business metric with a baseline, two accountable signatures and a path to production. Per-query pricing ties pilot cost to usage, so the CIO need not take an experiment to the procurement committee.' } },
              { label: { zh: '要求先簽三年 commit 換最好 discount。', en: 'Ask for a three-year commit up front in exchange for the best discount.' }, score: 1, feedback: {
                zh: '未證明價值就要 commit，會將一個營銷實驗變成 procurement 項目，仲要同 14 個月後嘅 EA renewal 撞期。Commit 係證明之後嘅對話。',
                en: 'Asking for a commit before proving value turns a marketing experiment into a procurement project, and one that collides with the EA renewal in 14 months. The commit is the conversation after the proof.' } },
              { label: { zh: '免費、無限期 POC，等客人慢慢試。', en: 'A free, open-ended POC so the customer can explore at leisure.' }, score: 0, feedback: {
                zh: '無 success criteria、無期限、無負責人嘅 POC 唔會變生產。佢只會燒 partner 嘅 pre-sales 預算，然後喺 EA renewal 嗰陣俾 Microsoft 攞嚟壓價。',
                en: 'A POC with no success criteria, deadline or owner never becomes production. It burns the partner’s pre-sales budget and then serves as Microsoft’s bargaining chip at the EA renewal.' } },
            ],
          },
        ],
        debrief: {
          zh: '呢單嘅目標唔係贏 Fabric，係**喺 Microsoft 嘅 account 入面攞到一個 Google 有不對稱優勢嘅立足點**：data 已經喺 Google（GA4、Ads）、唔使郁 identity、Power BI 留低。14 個月後 EA renewal 嗰陣，銀行手上有一個行緊嘅 Google workload，同 Microsoft 傾價都多個籌碼，CIO 會多謝你。',
          en: 'The goal of this deal is not to beat Fabric but **to gain a foothold inside a Microsoft account where Google has an asymmetric advantage**: the data is already with Google (GA4, Ads), identity is untouched and Power BI stays. When the EA renews in 14 months the bank will hold a running Google workload and an extra card in its Microsoft negotiation, and the CIO will thank you for it.',
        },
      },
    },

    { t: 'h', id: 's-b', text: { zh: '情境 B：全 AWS + Snowflake 嘅支付公司', en: 'Scenario B: a payments company all-in on AWS with Snowflake' } },
    {
      t: 'scenario',
      s: {
        id: 'scn:competitive/payments-snowflake',
        title: { zh: 'Real-time 反詐騙撞到成本同 latency 牆', en: 'Real-time fraud hits cost and latency walls' },
        context: {
          zh: 'PayNimbus [!illus] 係新加坡一間數碼原生支付公司，所有 app 喺 AWS，分析喺 Snowflake（經 AWS Marketplace 買）。反詐騙主管話：authorization 嗰一刻嘅風險評分 p99 要 380 ms，目標係 100 ms；Snowflake 開支按年升咗 70%。',
          en: 'PayNimbus [!illus] is a digital-native payments company in Singapore. Every application runs on AWS and analytics runs on Snowflake, bought through AWS Marketplace. The head of fraud says that risk scoring at authorisation has a p99 of 380 ms against a 100 ms target, and Snowflake spend is up 70% year on year.',
        },
        facts: [
          { k: { zh: '每日 deal', en: 'Transactions per day' }, v: { zh: '4,000 萬', en: '40 million' } },
          { k: { zh: '評分 p99', en: 'Scoring p99' }, v: '380 ms → 100 ms' },
          { k: { zh: 'Snowflake 開支', en: 'Snowflake spend' }, v: { zh: '按年 +70%', en: '+70% YoY' } },
          { k: 'AWS EDP', v: { zh: '仲有 18 個月', en: '18 months left' } },
          { k: { zh: 'Event streaming', en: 'Event stream' }, v: 'Amazon MSK' },
        ],
        steps: [
          {
            prompt: { zh: '第一步做乜？', en: 'What is your first move?' },
            options: [
              { label: { zh: '請佢哋畫出評分路徑：authorization 嗰一刻，feature 由邊度讀？', en: 'Ask them to trace the scoring path: at authorisation, where are the features read from?' }, score: 2, feedback: {
                zh: '一畫就見到：佢哋喺 authorization 嗰陣直接 query Snowflake 攞 feature。data warehouse 係設計嚟掃好多行，唔係幾毫秒內讀一行。latency 牆係 architecture 問題（將 warehouse 當 online store 用），唔係 vendor 問題。先診斷，後推銷。',
                en: 'The trace shows it at once: they query Snowflake for features at authorisation. A warehouse is built to scan many rows, not to read one row in a few milliseconds. The latency wall is an architecture problem (a warehouse used as an online store), not a vendor problem. Diagnose before you sell.' } },
              { label: { zh: '話 Snowflake 慢，BigQuery 快啲，建議轉。', en: 'Say Snowflake is slow, BigQuery is faster, and recommend switching.' }, score: 0, feedback: {
                zh: 'BigQuery 一樣係analytics engine，latency 係秒級，放喺 authorization 路徑同樣唔啱。你會喺第一次技術會議就失去信用。',
                en: 'BigQuery is an analytical engine too, with seconds-level latency, and equally wrong in the authorisation path. You would lose credibility in the first technical meeting.' } },
              { label: { zh: '提議用 Spanner 做新嘅 deal ledger。', en: 'Propose Spanner as a new transaction ledger.' }, score: 1, feedback: {
                zh: 'Spanner 喺支付 ledger 有真實案例，但客人無話 ledger 有問題，痛喺反詐騙評分。你喺答一條無人問嘅問題，仲要係最難搬嗰樣嘢。',
                en: 'Spanner has real payments-ledger references, but the customer did not say the ledger is the problem; the pain is fraud scoring. You are answering a question nobody asked, about the hardest thing to move.' } },
            ],
          },
          {
            prompt: { zh: '知道根源之後，Google 可以老實贏邊一部分？', en: 'Knowing the root cause, which part can Google honestly win?' },
            options: [
              { label: { zh: 'Authorization 內嘅 real-time 評分：將 feature store 同 model 搬去 Google Cloud（Bigtable + Gemini platform）。', en: 'Inline scoring at authorisation: move the feature store and the model to Google Cloud (Bigtable plus the Gemini platform).' }, score: 0, feedback: {
                zh: '支付 app 喺 AWS。100 ms 嘅預算入面加一個 cross-cloud 來回，仲多一個故障域，呢個係幫倒忙。authorization 內嘅 feature 讀取應該用同 app 同一個雲嘅低 latency database。老實講：呢部分 AWS 贏。',
                en: 'The payment application is on AWS. Adding a cross-cloud round trip, and a second failure domain, to a 100 ms budget makes things worse. Feature reads inside authorisation belong in a low-latency database in the same cloud as the app. Say it plainly: AWS wins this part.' } },
              { label: { zh: '近 real-time （秒級）反詐騙分析：merchant 風險、洗錢戶口 network 偵測、authorization 後監察。event 由 MSK 鏡像去 Pub/Sub，用 BigQuery continuous queries 計，結果推返去佢哋嘅 serving store。', en: 'Near-real-time (seconds-level) fraud analytics: merchant risk, mule-account network detection, post-authorisation monitoring. Events are mirrored from MSK into Pub/Sub, computed with BigQuery continuous queries, and results are pushed back to their serving store.' }, score: 2, feedback: {
                zh: '呢個係最細而贏得到嘅 workload：秒級先係 BigQuery 嘅範圍；Pub/Sub 有由 MSK 同 Kinesis 匯入嘅 import topic [!fact]；只鏡像 event 流，唔使搬歷史 data；同時減走 Snowflake 上面最燒 credit 嘅 query。authorization 內評分留喺 AWS，你要主動講。',
                en: 'This is the smallest winnable workload: seconds-level is BigQuery’s range; Pub/Sub has import topics for MSK and Kinesis [!fact]; only the event stream is mirrored, with no historical data move; and it removes the most credit-hungry queries from Snowflake. Inline scoring stays on AWS, and you say so yourself.' } },
              { label: { zh: '將全部 Snowflake 分析搬去 BigQuery 嚟慳錢。', en: 'Move all Snowflake analytics to BigQuery to save money.' }, score: 1, feedback: {
                zh: '成本痛係真嘅，但 Snowflake 開支扣緊 AWS EDP（仲有 18 個月），data 引力喺 AWS，全面 migration 要重寫所有 pipeline。可能係兩年後嘅對話，唔係第一個 workload。',
                en: 'The cost pain is real, but Snowflake spend is burning down an AWS EDP with 18 months left, the data gravity is on AWS and a full migration means rewriting every pipeline. Possibly a conversation in two years, not a first workload.' } },
            ],
          },
          {
            prompt: { zh: 'CFO 話：「多一個雲即係多一筆 egress 同多一張單。」點答？', en: 'The CFO says: “Another cloud means egress and a second bill.” How do you answer?' },
            options: [
              { label: { zh: '計俾佢睇：假設每日鏡像 2 TiB event，Pub/Sub 由 MSK 匯入係 $80/TiB，即 2 × 30 × $80 = 每月 $4,800，另加 AWS 嗰邊嘅出口費；同而家反詐騙 query 燒嘅 Snowflake credit 比。再寫明停止條件。', en: 'Show the arithmetic: assume 2 TiB of events mirrored daily; Pub/Sub import from MSK is $80 per TiB, so 2 × 30 × $80 = $4,800 a month, plus AWS-side data-transfer charges; compare that with the Snowflake credits the fraud queries burn today. And write down the stop condition.' }, score: 2, feedback: {
                zh: 'CFO 要嘅係一條可以核對嘅算式，唔係保證。2 TiB 係假設 [!illus]，$80/TiB 係 list price [!fact]。主動講埋 AWS 嗰邊嘅費用同停止條件，令你個數字可信。量大咗可以再睇定額收費嘅 Partner Cross-Cloud Interconnect。',
                en: 'A CFO wants arithmetic that can be checked, not an assurance. The 2 TiB is an assumption [!illus]; $80 per TiB is the list price [!fact]. Volunteering the AWS-side charges and a stop condition makes your number credible. At higher volume, look at the flat-rate Partner Cross-Cloud Interconnect.' } },
              { label: { zh: '「Egress 好少錢，唔使擔心。」', en: '“Egress is very little money; don’t worry about it.”' }, score: 0, feedback: {
                zh: '持續鏡像嘅成本唔係零，而且 CFO 聽過太多「唔使擔心」。無數字嘅保證只會令佢更加懷疑。',
                en: 'Continuous mirroring is not free, and the CFO has heard “don’t worry” too often. An assurance without a number only deepens the suspicion.' } },
              { label: { zh: '提出用 Google credits 包第一年嘅成本。', en: 'Offer Google credits to cover the first year’s cost.' }, score: 1, feedback: {
                zh: 'Credits 可以減低試用門檻，但無答到「第二年點」。而且你未確認有咩 funding 機制可以用，就唔應該承諾。先俾算式，credits 係加分項。',
                en: 'Credits lower the barrier to trying, but do not answer what happens in year two. And you should not promise funding before confirming which mechanisms apply. Give the arithmetic first; credits are a bonus.' } },
            ],
          },
          {
            prompt: { zh: '帶邊類 partner？', en: 'Which kind of partner do you bring?' },
            options: [
              { label: { zh: '一間 AWS 同 Google 兩邊都做、有 streaming 同反詐騙 feature engineering 經驗嘅 data engineering 專門店。', en: 'A data-engineering specialist that works on both AWS and Google, with streaming and fraud feature-engineering experience.' }, score: 2, feedback: {
                zh: '呢個 workload 一半喺 AWS（MSK、serving store）、一半喺 Google。Partner 要兩邊都識，客人嘅 AWS 工程師先會信。反詐騙 IP 縮短由 event 到 feature 嘅時間。',
                en: 'Half of this workload is on AWS (MSK, the serving store) and half on Google. The partner must know both or the customer’s AWS engineers will not trust it. Fraud IP shortens the path from events to features.' } },
              { label: { zh: '客人現有嘅 Snowflake 專門 SI。', en: 'The customer’s existing Snowflake specialist SI.' }, score: 1, feedback: {
                zh: '佢哋最熟現有資產，但生意靠 Snowflake usage，將最貴嘅 query 搬走同佢哋利益相反。可以請佢哋做交接，唔好俾佢哋主導。',
                en: 'It knows the estate best, but its business depends on Snowflake consumption, and moving the most expensive queries away runs against its interest. Involve it in the handover; do not let it lead.' } },
              { label: { zh: '一間提議派四十人團隊嘅大型 GSI。', en: 'A large GSI proposing a forty-person team.' }, score: 0, feedback: {
                zh: '十週嘅楔子唔使四十人。團隊大細同 workload 唔配，會將一個實驗變成一個轉型計劃，數碼原生公司嘅工程主管會即刻拒絕。',
                en: 'A ten-week wedge does not need forty people. A team out of proportion to the workload turns an experiment into a transformation programme, which a digital-native engineering lead will refuse on sight.' } },
            ],
          },
        ],
        debrief: {
          zh: '呢個情境嘅重點係**主動放棄一部分**。authorization 內評分應該留喺 AWS，你講出嚟，工程主管先會信你講嘅其餘嘢。Google 落腳嘅係秒級分析呢個窄楔子，而唔係 Snowflake 或者 ledger。留意真正嘅 competitor 唔係 Snowflake，係 AWS 嘅 data 引力同 EDP。',
          en: 'The point of this scenario is **giving up part of the deal on purpose**. Inline scoring belongs on AWS, and saying so is what makes the engineering lead believe the rest. Google lands on the narrow wedge of seconds-level analytics, not on Snowflake or the ledger. Note that the real competitor is not Snowflake but AWS’s data gravity and the EDP.',
        },
      },
    },

    { t: 'h', id: 's-c', text: { zh: '情境 C：Azure 上面有 Databricks lakehouse 嘅製造商', en: 'Scenario C: a manufacturer with a Databricks lakehouse on Azure' } },
    {
      t: 'scenario',
      s: {
        id: 'scn:competitive/manufacturer-databricks',
        title: { zh: '想喺供應鏈 data 上面行 agent', en: 'Agents on supply-chain data' },
        context: {
          zh: 'Meridian Precision [!illus] 係一間喺泰國同越南有廠嘅精密零件製造商。data team 花咗三年喺 Azure Databricks 建 lakehouse（Unity Catalog，Iceberg 表），ERP 係 SAP。COO 想要 agent：預測 vendor 延誤、自動重排生產計劃、同埋用相片做來料質檢。',
          en: 'Meridian Precision [!illus] makes precision components with plants in Thailand and Vietnam. Its data team spent three years building a lakehouse on Azure Databricks (Unity Catalog, Iceberg tables), and the ERP is SAP. The COO wants agents: predict supplier delays, re-plan production automatically and inspect incoming goods from photos.',
        },
        facts: [
          { k: { zh: 'Lakehouse', en: 'Lakehouse' }, v: 'Azure Databricks' },
          { k: 'Catalog', v: 'Unity Catalog (Iceberg)' },
          { k: 'ERP', v: 'SAP' },
          { k: { zh: 'Data team', en: 'Data team' }, v: { zh: '25 人，Spark／Python', en: '25 people, Spark/Python' } },
          { k: { zh: '質檢相片', en: 'Inspection photos' }, v: { zh: '每日 12 萬張', en: '120,000 a day' } },
        ],
        steps: [
          {
            prompt: { zh: '你點樣開場？', en: 'How do you open?' },
            options: [
              { label: { zh: '建議將 lakehouse 搬去 BigQuery，「咁先用到 Gemini 嘅全部能力」。', en: 'Recommend moving the lakehouse to BigQuery “to get the full power of Gemini”.' }, score: 0, feedback: {
                zh: '呢句唔啱事實（Gemini 喺 Databricks 入面係原生 model），仲要求 25 個 Spark 工程師放棄三年心血。Azure Databricks 係 first-party，喺客人 Microsoft contract 入面。你一句就同 data team 結怨。',
                en: 'It is factually wrong (Gemini is a native model inside Databricks) and it asks 25 Spark engineers to abandon three years of work. Azure Databricks is first-party and inside the customer’s Microsoft contract. One sentence, and the data team is your enemy.' } },
              { label: { zh: '講明 Databricks 留低，然後問：呢三個 agent 結果入面，邊個係現有 platform 做得最辛苦？', en: 'State that Databricks stays, then ask: of these three agent outcomes, which does the current platform find hardest?' }, score: 2, feedback: {
                zh: '先解除威脅，再搵未滿足嘅結果。答案好可能係相片質檢（多模態）同跨 SAP、vendor 入口網站嘅重排流程：嗰兩個先係 Google 可能有不對稱優勢嘅地方。',
                en: 'Remove the threat first, then look for the unmet outcome. The answer is probably photo inspection (multimodal) and the re-planning process that spans SAP and supplier portals: those are where Google may have an asymmetric edge.' } },
              { label: { zh: '向 COO 推 Gemini Enterprise seat，俾所有計劃員用。', en: 'Pitch Gemini Enterprise seats to the COO for every planner.' }, score: 1, feedback: {
                zh: 'Gemini Enterprise 有 Databricks 同 SAP 嘅連接方式，將來可能係啱嘅前端。但未知邊個結果、未同 data team 對齊就賣 seat，係將產品放喺問題前面。',
                en: 'Gemini Enterprise has ways to connect to Databricks and SAP and may be the right front end later. But selling seats before knowing the outcome, and before aligning with the data team, puts the product ahead of the problem.' } },
            ],
          },
          {
            prompt: { zh: '點樣將 Gemini 帶入嚟？', en: 'How do you bring Gemini in?' },
            options: [
              { label: { zh: '兩條路分開用：貼住 lakehouse data 嘅 agent（延誤預測、相片質檢）直接喺 Databricks 入面用原生嘅 Gemini；跨 SAP 同 vendor 系統嘅流程先考慮 Gemini platform／Gemini Enterprise，經 federation 原地讀 data。', en: 'Use two routes for two jobs: agents that sit on lakehouse data (delay prediction, photo inspection) use Gemini natively inside Databricks; only the process that spans SAP and supplier systems considers the Gemini platform or Gemini Enterprise, reading data in place through federation.' }, score: 2, feedback: {
                zh: '「贏 token，唔好爭 platform。」第一條路唔使新 contract （Databricks commit 可以用喺 Gemini token [!fact]），data team 零阻力。第二條路只喺真係跨系統嗰陣先用。留意：經 Databricks 賣嘅 Gemini usage 點樣計入 Google 同 partner 嘅業績，並無公開資料 [!assume]。',
                en: '“Win the tokens, not the platform.” The first route needs no new contract (committed Databricks spend applies to Gemini tokens [!fact]) and meets no resistance from the data team. The second is used only where work genuinely crosses systems. Note: how Gemini consumption sold through Databricks is credited to Google or to the partner is not public [!assume].' } },
              { label: { zh: '堅持所有 agent 都要用 ADK 建、喺 Google Cloud 嘅 Agent Runtime 行，先有完整治理。', en: 'Insist that every agent be built with ADK and run on Agent Runtime in Google Cloud for complete governance.' }, score: 1, feedback: {
                zh: '技術上講得通，治理亦係真論點。但客人已經有 Unity Catalog 同 Unity AI Gateway 做治理，你係叫佢哋建第二個 control plane。對跨系統流程可以，對貼住 lakehouse 嘅 agent 係多餘。',
                en: 'Technically sound, and governance is a real argument. But the customer already governs with Unity Catalog and Unity AI Gateway, so you are asking for a second control plane. Fine for the cross-system process; unnecessary for agents that sit on the lakehouse.' } },
              { label: { zh: '每晚將供應鏈表抄一份去 BigQuery。', en: 'Copy the supply-chain tables to BigQuery every night.' }, score: 0, feedback: {
                zh: '表已經係 Iceberg，Unity Catalog 可以被 federate，原地讀就得。每晚抄一份即係兩份 data、兩套 permission、持續嘅 cross-cloud 傳輸成本，仲令 data team 多一樣嘢要維護。',
                en: 'The tables are already Iceberg and Unity Catalog can be federated, so reading in place is enough. A nightly copy means two copies, two permission models, ongoing cross-cloud transfer cost and one more thing for the data team to maintain.' } },
            ],
          },
          {
            prompt: { zh: '揀邊類 partner？', en: 'Which kind of partner?' },
            options: [
              { label: { zh: '一間同時有 Databricks 同 Google practice、熟 SAP 同製造業供應鏈嘅 SI。', en: 'An SI with both Databricks and Google practices that knows SAP and manufacturing supply chains.' }, score: 2, feedback: {
                zh: 'Data team 信佢（因為佢哋唔會威脅 lakehouse），COO 信佢（因為佢哋識供應鏈）。行業 IP 喺度：vendor 延誤 feature、重排規則。呢類 partner 係將「共存」變成現實嘅人。',
                en: 'The data team trusts it (it does not threaten the lakehouse) and the COO trusts it (it knows supply chains). The industry IP is here: supplier-delay features, re-planning rules. This kind of partner turns coexistence into something real.' } },
              { label: { zh: '一間只做 Google、Gemini 技術好強嘅精品 consultant。', en: 'A Google-only boutique with very strong Gemini skills.' }, score: 1, feedback: {
                zh: 'Gemini 技能係需要嘅，但佢哋唔識 Databricks 同 SAP，data team 會當佢哋係嚟搶地盤。可以做相片質檢嘅分包，唔應該做主 partner。',
                en: 'Gemini skill is needed, but with no Databricks or SAP knowledge the data team will see a land grab. A possible subcontractor for photo inspection, not the lead.' } },
              { label: { zh: '全交俾客人現有、以 Microsoft 為主嘅 SI，希望佢哋會推薦 Google。', en: 'Leave it all to the customer’s existing Microsoft-led SI and hope it recommends Google.' }, score: 0, feedback: {
                zh: '希望唔係策略。佢哋嘅預設答案會係 Microsoft Foundry 同 Copilot Studio，因為嗰度佢哋有人、有認證、有激勵。',
                en: 'Hope is not a strategy. Its default answer will be Microsoft Foundry and Copilot Studio, because that is where its people, certifications and incentives are.' } },
            ],
          },
          {
            prompt: { zh: '用乜做證明 metric？', en: 'What is the proof metric?' },
            options: [
              { label: { zh: '一間廠、一類零件：重排一次計劃嘅計劃員工時，同提前五日以上預警到嘅延誤比例；先量 baseline，同時記低每次重排嘅 token 成本。', en: 'One plant, one component family: planner hours per re-plan, and the share of delays flagged at least five days ahead; baseline first, and record the token cost per re-plan.' }, score: 2, feedback: {
                zh: 'COO 關心嘅數字（工時、預警率）、範圍細、有 baseline，仲順手得到單位成本：呢個係 scaling 去其他廠嘅商業論證。',
                en: 'Numbers the COO cares about (hours, early-warning rate), a small scope, a baseline, and a unit cost as a by-product: that is the business case for extending to other plants.' } },
              { label: { zh: 'Gemini 對 GPT 喺測試集上面嘅準確度比較。', en: 'Gemini versus GPT accuracy on a test set.' }, score: 1, feedback: {
                zh: '揀 model 時有用，但佢證明嘅係 model，唔係業務結果。COO 唔會因為準確度高兩個百分點而批預算。',
                en: 'Useful when choosing a model, but it proves the model, not the business outcome. A COO does not fund two extra points of accuracy.' } },
              { label: { zh: 'Deployment 咗幾多個 agent。', en: 'The number of agents deployed.' }, score: 0, feedback: {
                zh: '活動 metric，唔係結果 metric。連 GSI 自己公佈嘅 agent 數（「已建」「go-live」「上架」）都係各有各計，無 audit。',
                en: 'An activity metric, not an outcome. Even the agent counts GSIs publish (“built”, “live”, “listed”) are each counted differently and unaudited.' } },
            ],
          },
        ],
        debrief: {
          zh: '喺呢單，Google 最好嘅結果可能係**無攞到 platform，但攞到 model usage 同一個跨系統 agent 嘅位**。Databricks 喺 Google 嘅世界入面同時係 competitor 同渠道；Azure Databricks 係 first-party 呢個結構你郁唔到。識得話「我哋經你現有 platform 賣」嘅 partner manager，比堅持要搬 lakehouse 嗰個有用得多。',
          en: 'In this deal Google’s best outcome may be **not the platform, but the model consumption and a place for one cross-system agent**. In Google’s world Databricks is competitor and channel at once, and you cannot change the fact that Azure Databricks is first-party. A partner manager who can say “we’ll sell through your existing platform” is far more useful than one who insists on moving the lakehouse.',
        },
      },
    },

    { t: 'h', id: 's-d', text: { zh: '情境 D：直接同 OpenAI 試 ChatGPT Enterprise 嘅保險公司', en: 'Scenario D: an insurer piloting ChatGPT Enterprise directly with OpenAI' } },
    {
      t: 'scenario',
      s: {
        id: 'scn:competitive/insurer-chatgpt',
        title: { zh: '員工已經鍾意 ChatGPT', en: 'The employees already like ChatGPT' },
        context: {
          zh: 'Lotus Mutual [!illus] 係一間 region 保險公司，直接同 OpenAI 簽咗 600 個 seat 嘅 ChatGPT Enterprise 試用，員工反應好好。OpenAI 而家提議用 Frontier 加佢哋嘅 forward-deployed engineer 做 claims 分流 agent。保險公司嘅 claims 歷史 data 兩年前已經搬咗上 BigQuery。你經營過 OpenAI partner 生意，呢個場景你好熟：不過今次你坐喺另一邊。',
          en: 'Lotus Mutual [!illus] is a regional insurer that signed a 600-seat ChatGPT Enterprise pilot directly with OpenAI; employees love it. OpenAI now proposes claims-triage agents built on Frontier with its own forward-deployed engineers. The insurer moved its claims history to BigQuery two years ago. You have run an OpenAI partner business, so you know this scene well, except this time you sit on the other side.',
        },
        facts: [
          { k: { zh: 'ChatGPT 試用', en: 'ChatGPT pilot' }, v: { zh: '600 seat', en: '600 seats' } },
          { k: { zh: 'Claims 歷史', en: 'Claims history' }, v: 'BigQuery' },
          { k: { zh: '核心 claims 系統', en: 'Core claims system' }, v: { zh: 'On-prem', en: 'On-premises' } },
          { k: { zh: '辦公套件', en: 'Productivity suite' }, v: 'Microsoft 365' },
          { k: { zh: '每年 claims', en: 'Claims per year' }, v: { zh: '90 萬宗', en: '900,000' } },
        ],
        steps: [
          {
            prompt: { zh: '你點樣回應個 ChatGPT 試用？', en: 'How do you respond to the ChatGPT pilot?' },
            options: [
              { label: { zh: '提醒 CIO 將客戶資料放入 ChatGPT 有洩漏風險。', en: 'Warn the CIO that putting customer data into ChatGPT risks leakage.' }, score: 0, feedback: {
                zh: 'FUD。ChatGPT Enterprise 係企業產品，CIO 已經做過審查。你係喺度質疑佢嘅判斷，仲要用一個你舉唔到證據嘅指控。你賣過 OpenAI，你知呢招幾令人反感。',
                en: 'This is FUD. ChatGPT Enterprise is an enterprise product and the CIO has done the review. You are questioning that judgement with an allegation you cannot evidence. Having sold OpenAI, you know how badly this lands.' } },
              { label: { zh: '唔爭個試用。將兩個決定分開：員工用乜助理，同「喺受治理嘅 claims data 上面行動嘅 agent 喺邊度行、邊個管」。', en: 'Do not contest the pilot. Separate two decisions: which assistant employees use, and where agents that act on governed claims data run and who governs them.' }, score: 2, feedback: {
                zh: '助理呢個位 OpenAI 有員工拉力，你爭唔贏亦唔使爭。Agent 喺 claims data 上面做決定係另一回事：data、identity、audit、residency 都喺 Google 呢邊。將戰場搬去你有優勢嘅地方。',
                en: 'For the assistant OpenAI has employee pull; you will not win it and need not. Agents making decisions on claims data are a different matter: the data, identity, audit and residency are all on Google’s side. Move the contest to where you hold the advantage.' } },
              { label: { zh: '提出免費做一個同樣大細嘅 Gemini Enterprise 試用，同 ChatGPT 平行比較。', en: 'Offer a free Gemini Enterprise pilot of the same size to run alongside ChatGPT.' }, score: 1, feedback: {
                zh: '可以令客人見到另一個選擇，但員工已經有喜好，平行試用會變成人氣比賽，而你係後嚟嗰個。除非有具體嘅跨系統 use case，否則勝算唔高。',
                en: 'It shows the customer an alternative, but employees already have a favourite, so a parallel pilot becomes a popularity contest in which you arrived second. Unless there is a specific cross-system use case, the odds are poor.' } },
            ],
          },
          {
            prompt: { zh: 'OpenAI 提議 Frontier + FDE 做 claims 分流。Google 喺呢個結果上面嘅不對稱優勢係乜？', en: 'OpenAI proposes Frontier plus FDEs for claims triage. What is Google’s asymmetric advantage for this outcome?' },
            options: [
              { label: { zh: 'Data 同治理：claims 歷史已經喺 BigQuery，agent 喺同一套 IAM、audit 同 residency 控制下面行，唔使將 data 接駁去第三方 platform；claims 文件同相片用多模態處理。', en: 'Data and governance: the claims history is already in BigQuery, so agents run under the same IAM, audit and residency controls without connecting the data out to a third-party platform; claims documents and photos are handled multimodally.' }, score: 2, feedback: {
                zh: 'Model 商無 data 層：Frontier 要將 data 駁入嚟，等於多一個治理邊界。對受監管嘅保險公司，「agent 就喺 data 隔離、同一套 permission」係 compliance 團隊聽得明嘅論點。呢個係結構優勢，唔係功能比較。',
                en: 'A model lab has no data layer: Frontier must have the data connected in, which adds a governance boundary. For a regulated insurer, “the agent sits next to the data under one permission model” is an argument the compliance team understands. It is a structural advantage, not a feature comparison.' } },
              { label: { zh: 'Model quality：Gemini 4 喺 benchmark 上面贏 GPT-6。', en: 'Model quality: Gemini 4 beats GPT-6 on benchmarks.' }, score: 1, feedback: {
                zh: 'Benchmark 每幾個月就易手，員工已經覺得 GPT 夠好。model quality 喺呢單唔係決定因素；就算贏咗，下個版本又要再打過。',
                en: 'Benchmarks change hands every few months, and employees already find GPT good enough. Model quality is not the deciding factor here, and even a win must be re-fought at the next release.' } },
              { label: { zh: '價錢：token 價平過 OpenAI。', en: 'Price: cheaper tokens than OpenAI.' }, score: 0, feedback: {
                zh: 'Claims 分流嘅價值係每宗 claims 慳幾多人工時間同賠付準確度，token 成本係零頭。鬥 token 價係將一個業務決定矮化成商品 procurement。',
                en: 'The value of claims triage lies in handler time saved per claim and payout accuracy; token cost is a rounding error. Competing on token price shrinks a business decision into commodity procurement.' } },
            ],
          },
          {
            prompt: { zh: '揀邊類 partner？', en: 'Which kind of partner?' },
            options: [
              { label: { zh: '一間有保險 claims 流程 IP 同監管經驗、最好兼有 OpenAI practice 嘅專門 SI。', en: 'A specialist SI with insurance claims-process IP and regulatory experience, ideally with an OpenAI practice as well.' }, score: 2, feedback: {
                zh: 'Claims 規則、fraud metric、監管報告：呢啲係行業 IP。兼有 OpenAI practice 反而係優點：客人會覺得佢哋中立，佢哋亦可以老實講邊啲用 ChatGPT、邊啲喺 Google 上面做。呢個就係你自己公司嘅 profile。',
                en: 'Claims rules, fraud indicators, regulatory reporting: this is industry IP. Having an OpenAI practice too is an advantage: the customer sees neutrality, and the partner can say honestly what belongs in ChatGPT and what belongs on Google. That is the profile of your own firm.' } },
              { label: { zh: '一間有專門 Gemini Enterprise 業務部門嘅大型 GSI。', en: 'A large GSI with a dedicated Gemini Enterprise business group.' }, score: 1, feedback: {
                zh: '有產能、有 Google 嘅工程師支援，適合 scaling 階段。但第一個楔子佢哋會派大團隊同大報價，同 OpenAI 自己嘅 FDE 相比顯得笨重。',
                en: 'It has capacity and Google engineering support, which suits the scale-up phase. For a first wedge it will bring a big team and a big quote, and look heavy next to OpenAI’s own FDEs.' } },
              { label: { zh: '唔用 partner，叫 Google 派自己嘅 FDE 直接做。', en: 'No partner: ask Google to send its own FDEs.' }, score: 0, feedback: {
                zh: 'Google 公開講嘅係佢哋嘅 FDE 同 partner 並肩工作，而唔係取代 partner [!fact]。邊個客人攞到 Google FDE、點樣批，並無公開資料 [!assume]，你唔可以當佢係隨手可得。而且無 partner 即係無 claims IP。',
                en: 'Google’s public position is that its FDEs work alongside partners rather than replace them [!fact]. Which customers get Google FDEs, and how that is approved, is not public [!assume], so you cannot treat it as available on request. And no partner means no claims IP.' } },
            ],
          },
          {
            prompt: { zh: 'CIO 問：「你哋個 platform 行唔行到 OpenAI model？我想一個 control plane 管晒。」', en: 'The CIO asks: “Can your platform run OpenAI models? I want one control plane for everything.”' },
            options: [
              { label: { zh: '照直講：Claude 喺 platform 上面有得用；OpenAI model Google 寫明係「via API」，喺 Gemini agent 入面係 preview，我會同你確認今日嘅狀態。ADK 係 model-agnostic，agent 可以 call OpenAI 嘅 API。', en: 'Plainly: Claude is available on the platform; Google describes OpenAI models as “via API” and in preview inside the Gemini agent, and I will confirm today’s status for you. ADK is model-agnostic, so an agent can call OpenAI’s API.' }, score: 2, feedback: {
                zh: '準確、有分寸、兼且答到佢真正嘅問題（一個 control plane）。將 preview 同 GA 分清楚，技術盡職審查嗰陣你就唔會出事。',
                en: 'Accurate, measured, and it answers the real question (one control plane). Keeping preview and GA distinct means nothing unravels in technical due diligence.' } },
              { label: { zh: '「得，三間主要 lab 嘅 model 而家全部都喺 Google Cloud 完整提供。」', en: '“Yes, all three leading labs’ models are fully available on Google Cloud today.”' }, score: 0, feedback: {
                zh: '將 preview 講成 GA。Google 自己嘅講法係「once live」先會係三間齊。客人嘅 architecture 師一查就知，你之前講嘅所有嘢都會俾人重新懷疑。',
                en: 'This describes a preview as GA. Google’s own wording is that it will have all three “once live”. The customer’s architect will check, and everything you said earlier comes under suspicion again.' } },
              { label: { zh: '「唔得，你應該全部標準化用 Gemini。」', en: '“No. You should standardise on Gemini for everything.”' }, score: 1, feedback: {
                zh: '夠坦白，但錯過咗重點：客人要嘅係治理統一，唔係 model 單一。Google 嘅 platform 本身就係多 model （Claude 喺度），你將自己嘅賣點講細咗。',
                en: 'Frank, but it misses the point: the customer wants unified governance, not a single model. Google’s platform is multi-model by design (Claude is there), so you have undersold your own position.' } },
            ],
          },
        ],
        debrief: {
          zh: '同 model 商競爭，唔好喺佢哋嘅強項（員工拉力、model 心智）上面打。打佢哋無嘅嘢：**data platform、identity、residency、同一份 contract**。最好嘅結局通常係共存：ChatGPT 做通用助理，受治理嘅 claims agent 喺 data 旁邊行。留意 OpenAI 而家帶住自己嘅 FDE 嚟：佢唔止係 model vendor，仲係你 partner 嘅服務 competitor。',
          en: 'When competing with a model lab, do not fight on its strengths (employee pull, model mindshare). Fight on what it lacks: **a data platform, identity, residency and the single contract**. The best ending is usually coexistence: ChatGPT as the general assistant, governed claims agents running next to the data. Note that OpenAI now arrives with its own FDEs: it is not only a model supplier but a services competitor to your partner.',
        },
      },
    },

    { t: 'h', id: 's-e', text: { zh: '情境 E：有 data sovereignty 限制嘅政府相關機構', en: 'Scenario E: a government-linked entity with data-sovereignty constraints' } },
    {
      t: 'scenario',
      s: {
        id: 'scn:competitive/sovereign-utility',
        title: { zh: '「我哋要 sovereign cloud」', en: '“We need a sovereign cloud”' },
        context: {
          zh: 'Sentral Grid [!illus] 係某東南亞國家一間政府持股嘅電力公司，準備招標做智能電錶 data platform 同 AI 預測。招標文件草稿寫住要「sovereign cloud」。喺呢個虛構設定入面，Google 喺該國無 cloud region，而一個 competitor 有 [!illus]。',
          en: 'Sentral Grid [!illus] is a government-owned electricity utility in a Southeast Asian country, preparing a tender for a smart-meter data platform and AI forecasting. The draft tender asks for a “sovereign cloud”. In this fictional setting Google has no cloud region in the country and one competitor does [!illus].',
        },
        facts: [
          { k: { zh: '智能電錶', en: 'Smart meters' }, v: { zh: '900 萬個', en: '9 million' } },
          { k: { zh: '招標', en: 'Tender' }, v: { zh: '六個月後', en: 'in six months' } },
          { k: { zh: 'Google 本地 region', en: 'Google in-country region' }, v: { zh: '無', en: 'None' } },
          { k: { zh: 'Competitor 本地 region', en: 'Competitor in-country region' }, v: { zh: '有', en: 'Yes' } },
        ],
        steps: [
          {
            prompt: { zh: '第一步做乜？', en: 'What is your first move?' },
            options: [
              { label: { zh: '將「sovereign」拆開問：係 data 存放地點、處理地點、邊個可以營運同接觸、邊個揸 key、斷網都要行得、定係法律管轄權？每類 data 分別要邊樣？', en: 'Take “sovereign” apart: does it mean where data is stored, where it is processed, who may operate and access it, who holds the keys, the ability to run disconnected, or legal jurisdiction? And which applies to which class of data?' }, score: 2, feedback: {
                zh: '「sovereignty」係六個唔同要求嘅統稱，每個對應唔同產品同成本。未拆開就答，你唔係答多咗（最貴方案）就係答少咗（唔 compliance）。通常只有部分 data 類別要最嚴格嗰級。',
                en: '“Sovereignty” is an umbrella for six different requirements, each mapping to a different product and cost. Answer before separating them and you either over-answer (the most expensive option) or under-answer (non-compliant). Usually only some data classes need the strictest tier.' } },
              { label: { zh: '簡報 Google 嘅 sovereign cloud 產品組合。', en: 'Present Google’s sovereign cloud portfolio.' }, score: 0, feedback: {
                zh: '未知要求就講產品。Google 有三層方案（Data Boundary、Dedicated、Google Distributed Cloud），你唔知邊層啱，簡報晒三層只會令客人覺得複雜。',
                en: 'Product before requirement. Google has three tiers (Data Boundary, Dedicated, Google Distributed Cloud); without knowing which applies, presenting all three only looks complicated.' } },
              { label: { zh: '強調 Google 有 43 個 region，最近嗰個就喺新加坡。', en: 'Stress that Google has 43 regions and the nearest is in Singapore.' }, score: 1, feedback: {
                zh: '數字係真嘅，但對一個寫住「sovereign」嘅招標，鄰國 region 好可能正正係佢哋想排除嘅嘢。你可能幫 competitor 確認咗你唔合格。',
                en: 'The number is true, but for a tender that says “sovereign”, a region in a neighbouring country may be exactly what it intends to exclude. You may have confirmed for the competitor that you do not qualify.' } },
            ],
          },
          {
            prompt: { zh: '拆開之後：可識別個人嘅電錶 data 要喺境內處理，由本地審查過嘅人員營運；匿名化後嘅分析 data 可以喺境外。你點設計？', en: 'After separating them: identifiable meter data must be processed in-country and operated by locally cleared staff; anonymised analytical data may go offshore. How do you design it?' },
            options: [
              { label: { zh: '分兩層：受規管 data 用 Google Distributed Cloud 放喺境內、由本地 partner 營運；匿名化後嘅分析同 AI 用鄰近公有 region，加 Data Boundary 控制（客人自己揸 key、Key Access Justifications）。同時講明 Distributed Cloud 嘅服務 catalog 細過公有雲。', en: 'Two tiers: regulated data on Google Distributed Cloud in-country, operated by a local partner; anonymised analytics and AI in a nearby public region with Data Boundary controls (customer-held keys, Key Access Justifications). And say plainly that Distributed Cloud’s service catalogue is smaller than the public cloud’s.' }, score: 2, feedback: {
                zh: '每類 data 用啱嗰級控制：最嚴格嘅留喺境內同本地營運，其餘用到公有雲嘅完整分析同 AI 能力。主動講出服務 catalog 嘅限制，等客人唔會喺技術評審先發現。',
                en: 'Each data class gets the right tier of control: the strictest stays in-country under local operation, and the rest gets the public cloud’s full analytics and AI. Volunteering the catalogue limitation means the customer does not discover it during technical evaluation.' } },
              { label: { zh: '全部放喺 air-gapped 嘅 Google Distributed Cloud，最 security。', en: 'Put everything on air-gapped Google Distributed Cloud: the safest option.' }, score: 1, feedback: {
                zh: 'Compliance 一定過，但匿名 data 根本唔使呢級保護。你令客人為全部 data 畀最貴嘅價，仲放棄咗公有雲上面較完整嘅服務。過度設計都係輸標嘅原因。',
                en: 'It will certainly comply, but anonymised data does not need this level of protection. The customer pays the top price for all its data and gives up the fuller service set on the public cloud. Over-engineering loses tenders too.' } },
              { label: { zh: '主張新加坡 region 加 encryption 已經滿足境內要求。', en: 'Argue that the Singapore region plus encryption already satisfies the in-country requirement.' }, score: 0, feedback: {
                zh: '要求寫明係「境內處理」同「本地人員營運」。encryption 解決唔到地點同營運者嘅問題。同 regulator 拗定義，係政府項目入面最快出局嘅方法。',
                en: 'The requirement says in-country processing and local operating staff. Encryption addresses neither location nor operator. Arguing definitions with a regulator is the fastest way out of a government deal.' } },
            ],
          },
          {
            prompt: { zh: '帶邊類 partner？', en: 'Which kind of partner?' },
            options: [
              { label: { zh: '一間有本地審查過嘅人員、有 data 中心營運能力同政府 procurement 資格嘅本地營運商或 SI。', en: 'A local operator or SI with locally cleared staff, data-centre operating capability and government procurement standing.' }, score: 2, feedback: {
                zh: '喺 sovereignty deal 入面，partner 唔止係 delivery 者，仲係**方案嘅一部分**：「由本地審查人員營運」呢個要求只有佢哋滿足到。Google 公開嘅 sovereign 模式本身就係 partner 營運。',
                en: 'In a sovereignty deal the partner is not only the deliverer but **part of the solution**: only it can satisfy “operated by locally cleared staff”. Google’s public sovereign models are themselves partner-operated.' } },
              { label: { zh: '一間由 region 總部派人嘅全球 GSI。', en: 'A global GSI staffing from its regional hub.' }, score: 1, feedback: {
                zh: '技能同規模都有，但無本地審查人員同本地營運實體。可以做技術設計同 AI 部分，要同本地營運商合組先得。',
                en: 'It has the skills and scale but no locally cleared staff or local operating entity. It can do the technical design and the AI part, in a consortium with a local operator.' } },
              { label: { zh: '一間 AI 技術好強嘅初創。', en: 'A startup with very strong AI skills.' }, score: 0, feedback: {
                zh: '政府相關機構嘅招標睇資格、財力同營運紀錄。初創可以做分包，做主 partner 連資格審查都未必過到。',
                en: 'A government-linked tender weighs standing, financial strength and operating record. A startup can subcontract; as lead it may not pass pre-qualification.' } },
            ],
          },
          {
            prompt: { zh: '消息話招標評分會俾「境內公有雲 region」40% 比重。你點做？', en: 'You learn that the tender will give 40% of the score to “an in-country public cloud region”. What do you do?' },
            options: [
              { label: { zh: '趁招標文件未出，同 partner 一齊爭取將準則改為以控制結果為本（營運者 sovereignty、key 控制、斷網營運）；如果準則唔變，核心標書唔投，只跟分析／AI 部分或者等下一期。', en: 'Before the tender issues, work with the partner to move the criteria toward control outcomes (operator sovereignty, key control, disconnected operation); if they do not change, no-bid the core and pursue only the analytics and AI lot, or wait for the next phase.' }, score: 2, feedback: {
                zh: '影響準則只可以喺文件出之前做，而且要用客人自己嘅目標去講。如果 40% 比重唔變，你由零分起步去追，partner 會燒幾個月 pursuit 成本然後輸。識得幾時唔投，係保護 partner 關係嘅一部分。',
                en: 'Criteria can be influenced only before the document issues, and only in terms of the customer’s own goals. If the 40% weighting stands, you start from zero on it and the partner burns months of pursuit cost before losing. Knowing when not to bid is part of protecting the partner relationship.' } },
              { label: { zh: '同客人講 Google 好快會喺該國開 region。', en: 'Tell the customer that Google will open a region in the country soon.' }, score: 0, feedback: {
                zh: '永遠唔好承諾未公佈嘅 roadmap。就算已公佈嘅 region 都可以遲好多：Google 嘅馬來西亞 region 2022 年 8 月宣佈，到 2026 年 12 月研究仍然確認唔到已經啟用 [!fact]。政府客人會將你嘅說話寫入會議紀錄。',
                en: 'Never promise an unannounced roadmap. Even announced regions can take years: Google’s Malaysia region was announced in August 2022, and by December 2026 the research could not confirm it had launched [!fact]. A government customer will put your words in the minutes.' } },
              { label: { zh: '照投，用 Google Distributed Cloud 做境內答案，接受評分上嘅劣勢。', en: 'Bid anyway with Google Distributed Cloud as the in-country answer, accepting the scoring disadvantage.' }, score: 1, feedback: {
                zh: '如果 partner 清楚成本同勝算仍然想投（例如為咗建立資格同關係），係講得通嘅。但要係 partner 知情下嘅決定，唔係你為咗 pipeline 數字推佢哋落場。',
                en: 'Defensible if the partner, knowing the cost and the odds, still wants to bid (to build standing and relationships, for example). But it must be the partner’s informed decision, not you pushing it in for the sake of a pipeline number.' } },
            ],
          },
        ],
        debrief: {
          zh: 'Sovereignty deal 有三課。第一，**先拆定義**，唔同 data 類別要唔同級數嘅控制。第二，partner 係方案嘅一部分，唔係 delivery 外判。第三，region 數仍然係 Google 對 Azure 嘅真弱點（43 對約 77）；當準則寫死咗要境內公有 region 而你無，最專業嘅做法係唔投核心部分。各 hyperscaler 都有自己嘅 sovereign 方案，competitor 嘅具體能力要逐個國家查證 [!assume]。',
          en: 'A sovereignty deal teaches three things. First, **separate the definitions**: different data classes need different tiers of control. Second, the partner is part of the solution, not outsourced delivery. Third, region count is still a real Google weakness against Azure (43 against roughly 77); when the criteria fix on an in-country public region you do not have, the professional move is not to bid the core. Every hyperscaler has its own sovereign offering, and a competitor’s specific capability must be verified country by country [!assume].',
        },
      },
    },

    { t: 'h', id: 's-f', text: { zh: '情境 F：Teradata 九個月後 renewal 嘅零售集團', en: 'Scenario F: a retail group with a Teradata renewal in nine months' } },
    {
      t: 'scenario',
      s: {
        id: 'scn:competitive/retail-teradata',
        title: { zh: '現有 GSI 偏向 AWS', en: 'The incumbent GSI leans AWS' },
        context: {
          zh: 'Orchid Retail Group [!illus] 喺五個市場有超市同藥房。data warehouse 係 on-prem Teradata，九個月後 renewal，CFO 想走。負責維護 Teradata 嘅 GSI 已經向 CIO 推薦 Redshift。集團每年喺 Google Ads 花好多錢，會員 app 用 GA4。',
          en: 'Orchid Retail Group [!illus] runs supermarkets and pharmacies in five markets. Its warehouse is on-premises Teradata with a renewal due in nine months, and the CFO wants out. The GSI that maintains Teradata has already recommended Redshift to the CIO. The group spends heavily on Google Ads and its loyalty app uses GA4.',
        },
        facts: [
          { k: 'Teradata', v: { zh: '60 TB，2,500 個 job', en: '60 TB, 2,500 jobs' } },
          { k: { zh: 'Renewal', en: 'Renewal' }, v: { zh: '九個月後', en: 'in nine months' } },
          { k: { zh: '現有 GSI', en: 'Incumbent GSI' }, v: { zh: '推薦 Redshift', en: 'recommends Redshift' } },
          { k: { zh: '會員', en: 'Loyalty members' }, v: { zh: '1,100 萬', en: '11 million' } },
          { k: { zh: '營銷 data', en: 'Marketing data' }, v: 'Google Ads + GA4' },
        ],
        steps: [
          {
            prompt: { zh: 'CFO 問：「九個月內搬得晒嗎？我唔想再續。」', en: 'The CFO asks: “Can it all move in nine months? I don’t want to renew.”' },
            options: [
              { label: { zh: '「得，九個月內全部搬晒。」', en: '“Yes, everything will move within nine months.”' }, score: 0, feedback: {
                zh: '2,500 個 job，九個月要評估、翻譯、測試、雙軌運行同切換，風險極高。你一係過期（客人被迫以最差條件臨時 renewal），一係為趕期而出 data 錯。承諾做唔到嘅時間表係輸掉成個 account 嘅方法。',
                en: 'With 2,500 jobs, assessing, translating, testing, dual-running and cutting over in nine months is extremely risky. Either you overrun (forcing an emergency renewal on the worst terms) or you rush and ship wrong data. Promising an impossible timeline is how you lose the whole account.' } },
              { label: { zh: '老實講九個月唔夠穩陣。建議客人而家就同 Teradata 傾一個短期或者縮細 capacity 嘅延期，然後分批搬：最有價值嘅領域先行，逐批退役。', en: 'Say plainly that nine months is not safe. Advise negotiating a short or reduced-capacity extension with Teradata now, then migrating in waves: the most valuable domain first, retiring capacity wave by wave.' }, score: 2, feedback: {
                zh: '你幫 CFO 解決咗佢真正嘅問題（唔想俾 renewal 綁死），而唔係佢問嘅問題。有延期做後備，Teradata 嘅談判優勢就無咗，你嘅 delivery 風險亦都細咗。呢個先係值得信任嘅 consultant。',
                en: 'You solved the CFO’s real problem (not being trapped by the renewal) rather than the question asked. With an extension as a fallback, Teradata’s leverage disappears and your delivery risk shrinks. That is what a trusted adviser does.' } },
              { label: { zh: '建議用最快嘅 lift-and-shift 方法，邊個 platform 快就揀邊個。', en: 'Recommend the fastest lift-and-shift, to whichever platform is quickest.' }, score: 1, feedback: {
                zh: '回應到時間壓力，但放棄咗揀 platform 嘅理由。如果準則只係「快」，現有 GSI 嘅 Redshift 方案會贏，因為佢哋最熟呢 2,500 個 job。',
                en: 'It answers the time pressure but abandons any reason for choosing a platform. If the only criterion is speed, the incumbent GSI’s Redshift proposal wins, because it knows these 2,500 jobs best.' } },
            ],
          },
          {
            prompt: { zh: '邊個領域做第一批，先顯到 Google 嘅不對稱優勢？', en: 'Which domain goes first to show Google’s asymmetric advantage?' },
            options: [
              { label: { zh: '營銷同顧客分析：Google Ads 同 GA4 data 原生喺 BigQuery，同會員同 sales data 合併，做個人化同廣告 ROI。CMO 做 sponsor。', en: 'Marketing and customer analytics: Google Ads and GA4 data are native in BigQuery and join with loyalty and sales data for personalisation and media ROI. The CMO sponsors.' }, score: 2, feedback: {
                zh: '呢個係 Redshift 無嘅嘢：data 已經喺 Google。結果係收入（廣告回報、回購率），唔止係慳成本。第一批有業務 sponsor 同收入數字，之後幾批嘅預算就易批。',
                en: 'This is what Redshift does not have: the data is already with Google. The outcome is revenue (media return, repeat purchase), not only cost saving. With a business sponsor and a revenue number in the first wave, the later waves are easier to fund.' } },
              { label: { zh: '財務 report：定義最清楚、最穩定。', en: 'Finance reporting: the best defined and most stable.' }, score: 1, feedback: {
                zh: '低風險嘅第一批，技術上合理。但 BigQuery 喺呢度同 Redshift 無分別，你無證明到點解要揀 Google。適合做第二批。',
                en: 'A low-risk first wave and technically reasonable. But here BigQuery is no different from Redshift, so you have not shown why to choose Google. A good second wave.' } },
              { label: { zh: '全面同 Redshift 鬥每 TB 嘅價錢。', en: 'Compete with Redshift across the board on price per terabyte.' }, score: 0, feedback: {
                zh: '60 TB 嘅 storage 同 query 成本，兩邊 list price 差距唔會決定一個多年嘅 platform 選擇，而 AWS 一樣有 discount 可以俾。鬥價係將你最弱嘅牌打出嚟。',
                en: 'On 60 TB the list-price difference in storage and query cost will not decide a multi-year platform choice, and AWS has discounts to give too. Competing on price plays your weakest card.' } },
            ],
          },
          {
            prompt: { zh: '點處理嗰間推薦 Redshift 嘅現有 GSI？', en: 'How do you handle the incumbent GSI that recommends Redshift?' },
            options: [
              { label: { zh: '搵佢哋入面嘅 Google practice 負責人，俾佢哋一個角色（佢哋最熟現有 job）；同時引入一間專做 Teradata migration 嘅 partner 做評估，用 BigQuery Migration Service 嘅自動 SQL 翻譯出一份有事實嘅報告，等客人比較兩個目標。', en: 'Find the Google practice lead inside it and give it a role (it knows the existing jobs best); also bring in a Teradata-migration specialist for the assessment, using BigQuery Migration Service’s automated SQL translation to produce a fact-based report so the customer can compare the two targets.' }, score: 2, feedback: {
                zh: '大型 GSI 入面每個 hyperscaler 都有 practice，「偏向 AWS」通常係負責呢個 account 嘅團隊，唔係成間公司。俾佢哋角色可以化解阻力；專門 partner 嘅評估俾客人一個獨立嘅事實基礎。BigQuery Migration Service 支援 Teradata 做來源 [!fact]。',
                en: 'A large GSI has a practice for every hyperscaler; “leaning AWS” usually describes the account team, not the firm. Giving it a role defuses resistance, and the specialist’s assessment gives the customer an independent factual basis. BigQuery Migration Service supports Teradata as a source [!fact].' } },
              { label: { zh: '建議客人用一間只做 Google 嘅 partner 取代現有 GSI。', en: 'Advise the customer to replace the incumbent GSI with a Google-only partner.' }, score: 1, feedback: {
                zh: '立場清晰，但現有 GSI 揸住 2,500 個 job 嘅知識同 CIO 嘅關係。將佢哋變成敵人，佢哋會喺每個會議質疑你嘅方案，而且佢哋質疑得有道理嘅地方唔少。',
                en: 'A clean position, but the incumbent GSI holds the knowledge of 2,500 jobs and the relationship with the CIO. Make it an enemy and it will challenge your proposal in every meeting, often with good reason.' } },
              { label: { zh: '直接叫現有 GSI 嘅 account team 改為推薦 BigQuery。', en: 'Simply ask the incumbent GSI’s account team to recommend BigQuery instead.' }, score: 0, feedback: {
                zh: '佢哋已經公開推薦咗 Redshift，個人信用同團隊技能都押咗落去。無新事實、無新角色、無新誘因，佢哋無理由改口。',
                en: 'The team has publicly recommended Redshift and staked its credibility and skills on it. With no new facts, no new role and no new incentive it has no reason to change its advice.' } },
            ],
          },
          {
            prompt: { zh: '點樣影響評審同證明？', en: 'How do you influence the evaluation and the proof?' },
            options: [
              { label: { zh: '提議一個有期限嘅評估加 pilot：抽 200 個有代表性嘅 job 量度自動翻譯成功率；跑最重嘅 20 條 query 比成本同時間；go-live 一個營銷 use case。建議評審準則加入「幾耐可以用到自家同廣告 data」。', en: 'Propose a time-boxed assessment and pilot: measure the automated translation rate on a representative sample of 200 jobs; run the 20 heaviest queries for cost and time; put one marketing use case live. Suggest adding “time to activate first-party and advertising data” to the evaluation criteria.' }, score: 2, feedback: {
                zh: '三個量度得到嘅事實取代兩邊嘅聲稱。加一條同客人業務目標掛鈎、而 Google 有結構優勢嘅準則，係正當嘅影響方式：準則係客人自己嘅目標，唔係為 Google 度身訂造嘅規格。',
                en: 'Three measurable facts replace two sets of claims. Adding a criterion tied to the customer’s business goal, where Google has a structural advantage, is a legitimate way to influence: the criterion is the customer’s own objective, not a specification tailored to Google.' } },
              { label: { zh: '提出探討有無 partner funding 可以減輕 migration 成本。', en: 'Offer to explore whether partner funding can offset migration cost.' }, score: 1, feedback: {
                zh: 'Google 有公開講過 funding partner 做評估、POC 同 migration 嘅機制，AWS 同 Microsoft 一樣有；金額同批核條件都無公開 [!fact]。funding 可以拉平成本，但 competitor 一樣有，所以佢唔會幫你贏，只係令你唔會因為價錢輸。',
                en: 'Google has publicly described funding for partner-delivered assessments, POCs and migrations, and so have AWS and Microsoft; amounts and approval rules are unpublished [!fact]. Funding can level the cost, but the rival has it too, so it does not win the deal; it only stops you losing on price.' } },
              { label: { zh: '寄一份顯示慳 40% 嘅 TCO 試算表俾 CFO。', en: 'Send the CFO a TCO spreadsheet showing 40% savings.' }, score: 0, feedback: {
                zh: 'CFO 手上已經有 AWS 同 GSI 各自嘅 TCO，每份都話自己平。無量度過嘅事實支持，你嗰份只係第三份 vendor 試算表。',
                en: 'The CFO already holds TCOs from AWS and the GSI, each showing itself cheapest. Without measured facts behind it, yours is just a third vendor spreadsheet.' } },
            ],
          },
        ],
        debrief: {
          zh: 'Renewal 日期係逼客人郁嘅 event，但亦係陷阱：趕期嘅人會輸。先用延期拆走時間壓力，再用 Ads／GA4 呢個 Redshift 無嘅優勢揀第一批，然後俾現有 GSI 一個角色而唔係一個敵人。留意呢單嘅 competitor 有三個：Teradata（renewal）、AWS（Redshift）、同 GSI 嘅 account team：每個要用唔同方法處理。',
          en: 'A renewal date is a compelling event and also a trap: whoever rushes loses. Take the time pressure away with an extension, choose the first wave on the Ads and GA4 advantage that Redshift lacks, and give the incumbent GSI a role rather than an enemy. Note that this deal has three competitors, Teradata (the renewal), AWS (Redshift) and the GSI’s account team, each handled differently.',
        },
      },
    },

    { t: 'h', id: 'patterns', text: { zh: '六個情境嘅共通模式', en: 'The patterns across the six scenarios' } },
    {
      t: 'matrix',
      m: {
        cols: [{ zh: '情境', en: 'Scenario' }, { zh: '真鎖定', en: 'Real lock-in' }, { zh: 'Google 嘅不對稱優勢', en: 'Google’s asymmetric advantage' }, { zh: '最佳動作', en: 'Best move' }, { zh: 'Partner 類型', en: 'Partner profile' }],
        rows: [
          { head: { zh: 'A 銀行／Microsoft', en: 'A Bank / Microsoft' }, cells: [{ zh: 'EA、Entra identity、Power BI 技能', en: 'EA, Entra identity, Power BI skills' }, { zh: 'GA4／Ads data 已經喺 Google', en: 'GA4 and Ads data already with Google' }, { zh: '楔子：營銷分析，Power BI 留低', en: 'Wedge: marketing analytics, Power BI stays' }, { zh: '有銀行營銷 IP 嘅 Google 專門店', en: 'Google specialist with banking marketing IP' }] },
          { head: { zh: 'B 支付／AWS + Snowflake', en: 'B Payments / AWS + Snowflake' }, cells: [{ zh: 'Data 引力、EDP', en: 'Data gravity, the EDP' }, { zh: '秒級 streaming 分析', en: 'Seconds-level streaming analytics' }, { zh: '放棄 authorization 內評分；落近 real-time 分析', en: 'Give up inline scoring; land near-real-time analytics' }, { zh: '跨 AWS／Google 嘅 data engineering 專門店', en: 'Data-engineering specialist across AWS and Google' }] },
          { head: { zh: 'C 製造／Azure Databricks', en: 'C Manufacturer / Azure Databricks' }, cells: [{ zh: 'First-party contract、Spark 團隊', en: 'First-party contract, the Spark team' }, { zh: '多模態、跨系統 agent', en: 'Multimodal, cross-system agents' }, { zh: '經 Databricks 賣 Gemini；共存', en: 'Sell Gemini through Databricks; coexist' }, { zh: '兼有 Databricks 同 Google practice 嘅 SI', en: 'SI with both Databricks and Google practices' }] },
          { head: { zh: 'D 保險／ChatGPT', en: 'D Insurer / ChatGPT' }, cells: [{ zh: '員工喜好、直接關係', en: 'Employee preference, direct relationship' }, { zh: 'Data 同治理喺同一個 platform', en: 'Data and governance on one platform' }, { zh: '共存：助理歸 ChatGPT，claims agent 歸 Google', en: 'Coexist: assistant to ChatGPT, claims agents to Google' }, { zh: '有 claims IP 嘅保險專門 SI', en: 'Insurance specialist with claims IP' }] },
          { head: { zh: 'E 政府相關／sovereignty', en: 'E Government-linked / sovereignty' }, cells: [{ zh: '招標準則、本地 region', en: 'Tender criteria, in-country region' }, { zh: '分層 sovereign 方案', en: 'Tiered sovereign options' }, { zh: '拆定義；準則唔變就唔投核心', en: 'Separate the definitions; no-bid the core if criteria hold' }, { zh: '本地營運商', en: 'Local operator' }] },
          { head: { zh: 'F 零售／Teradata', en: 'F Retail / Teradata' }, cells: [{ zh: 'Renewal 期限、GSI 知識', en: 'Renewal deadline, GSI knowledge' }, { zh: 'Ads／GA4 data', en: 'Ads and GA4 data' }, { zh: '延期拆彈；營銷領域先行', en: 'Defuse with an extension; marketing domain first' }, { zh: 'Migration 專門 partner + 現有 GSI 嘅 Google practice', en: 'Migration specialist plus the GSI’s Google practice' }] },
        ],
        caption: { zh: '六個入面無一個係「全部取代」。兩個要主動放棄一部分（B、E），三個係共存（A、C、D），一個係分批 migration （F）。[!illus]', en: 'None of the six is “displace everything”. Two involve giving up part on purpose (B, E), three are coexistence (A, C, D) and one is a phased migration (F). [!illus]' },
      },
    },
    {
      t: 'say', audience: { zh: '面試官問「你點樣喺競爭 deal 入面定位 Google Cloud」', en: 'When asked “how do you position Google Cloud in a competitive deal?”' },
      en: 'I start by working out what really locks the customer in, which is usually identity, data gravity or an unspent commitment, not the product the customer names. Then I look for one outcome that has budget and that the incumbent struggles with, and I ask whether Google has an advantage for that specific outcome. If it does, I land the smallest workload that proves it, with a partner who has industry IP and no conflict on the incumbent’s side, and we agree the success metric before we start. And if Google doesn’t have that advantage, I say so and step back, because the partner’s pre-sales budget is not mine to burn.',
      zh: '我會先搵出真正鎖住客人嘅嘢，通常係 identity、data 引力或者未用完嘅 commit，而唔係客人口中嗰個產品。然後搵一個有預算、現有 vendor 做得辛苦嘅結果，問 Google 對呢個具體結果有無優勢。有嘅話，我會落一個最細而證明到嘅 workload，配一間有行業 IP、喺現有 vendor 嗰邊無利益衝突嘅 partner，開始之前先講好成功 metric。如果 Google 無嗰個優勢，我會講出嚟然後退後，因為 partner 嘅 pre-sales 預算唔係我可以亂燒嘅。',
    },

    {
      t: 'quiz', id: 'quiz:competitive/scenarios',
      questions: [
        {
          q: { zh: '客人話：「我哋已經同 AWS 簽咗 EDP。」根據六步框架，呢句說話屬於邊一步，應該點處理？', en: 'A customer says: “We have already signed an EDP with AWS.” Under the six-step framework, which step is this and how should you treat it?' },
          options: [
            { zh: '第 2 步：呢個係未滿足嘅結果', en: 'Step 2: it is the unmet outcome' },
            { zh: '第 1 步：呢個係真鎖定，繞唔過；去搵一個唔使同佢正面撞嘅 workload', en: 'Step 1: it is real lock-in that cannot be broken; look for a workload that does not collide with it' },
            { zh: '第 6 步：呢個係證明 metric', en: 'Step 6: it is the proof metric' },
            { zh: '唔關事，EDP 唔影響 Google', en: 'Irrelevant: an EDP does not affect Google' },
          ],
          answer: 1,
          explain: { zh: '未用完嘅 commit 對買家係「免費錢」，仲可以用嚟買 Marketplace 上面嘅 Snowflake 同 Databricks。佢係真鎖定。你嘅工作係搵一個價值大到值得喺 commit 以外另外畀錢嘅結果，或者等 renewal。', en: 'Unspent commit is “free money” to the buyer and can also buy Snowflake or Databricks through the marketplace. It is real lock-in. Your job is to find an outcome valuable enough to pay for outside the commit, or to wait for the renewal.' },
        },
        {
          q: { zh: '邊個情況最應該走（或者只做長線培育）？', en: 'Which situation most clearly calls for walking away (or nurturing only for the long term)?' },
          options: [
            { zh: '客人 data 喺 Iceberg，想試多模態 use case', en: 'The customer’s data is in Iceberg and it wants to try a multimodal use case' },
            { zh: '客人有 GA4 同 Ads data，想做營銷分析', en: 'The customer has GA4 and Ads data and wants marketing analytics' },
            { zh: 'Data 喺專有 format 要搬、無 renewal 或者成本 event 逼客人郁、Google 對個結果無明顯優勢', en: 'The data is in a proprietary format and must move, no renewal or cost event forces action, and Google has no clear edge for the outcome' },
            { zh: '客人 Teradata 九個月後 renewal', en: 'The customer’s Teradata renews in nine months' },
          ],
          answer: 2,
          explain: { zh: '三樣一齊出現（要搬 data、無逼迫 event、無不對稱優勢）就係燒 pre-sales 預算然後輸嘅配方。其餘三個各有一個清楚嘅入口。', en: 'All three together (data must move, no compelling event, no asymmetric advantage) is the recipe for burning pre-sales budget and losing. Each of the other three has a clear way in.' },
        },
        {
          q: { zh: '一個十週、五人嘅楔子 workload，客人係數碼原生公司。邊類 partner 最啱？', en: 'A ten-week, five-person wedge workload at a digital-native customer. Which partner profile fits best?' },
          options: [
            { zh: '提議四十人團隊同轉型路線圖嘅大型 GSI', en: 'A large GSI proposing a forty-person team and a transformation roadmap' },
            { zh: '有相關行業 IP、團隊細、喺現有 vendor 嗰邊無利益衝突嘅專門店', en: 'A specialist with relevant industry IP, a small team and no conflict on the incumbent’s side' },
            { zh: '客人現有、生意靠現有 vendor usage 嘅 SI', en: 'The customer’s existing SI, whose business depends on the incumbent’s consumption' },
            { zh: '唔使 partner', en: 'No partner' },
          ],
          answer: 1,
          explain: { zh: '三條問題：行業 IP、利益衝突、delivery 模式配唔配 workload 大細。GSI 適合 scaling 階段；現有 SI 適合做交接；無 partner 即係無人 scaling。', en: 'Three questions: industry IP, conflict of interest, and whether the delivery model fits the workload’s size. A GSI suits the scale-up phase; the existing SI suits the handover; no partner means nobody to expand the work.' },
        },
        {
          q: { zh: '政府客人問 Google 幾時會喺佢哋國家開 region。你知道內部有傳聞但無公開公佈。點答？', en: 'A government customer asks when Google will open a region in its country. You have heard internal rumours, but nothing is announced. How do you answer?' },
          options: [
            { zh: '「好快，你可以放心規劃。」', en: '“Soon. You can plan on it.”' },
            { zh: '「我只可以講已經公開公佈嘅嘢。而家嘅方案係用今日有嘅選項設計：境內用 Google Distributed Cloud，其餘用鄰近 region 加 sovereignty 控制。」', en: '“I can only speak to what has been publicly announced. So today’s design uses options available today: Google Distributed Cloud in-country and a nearby region with sovereignty controls for the rest.”' },
            { zh: '「無計劃。」', en: '“There is no plan.”' },
            { zh: '轉話題', en: 'Change the subject' },
          ],
          answer: 1,
          explain: { zh: '唔承諾未公佈嘅 roadmap，亦唔作一個否定答案。用今日有嘅嘢設計。已公佈嘅 region 都可以遲好耐：馬來西亞 region 2022 年宣佈，2026 年底研究仍未能確認啟用。', en: 'Promise no unannounced roadmap, and invent no denial either. Design with what exists today. Even announced regions can take years: the Malaysia region was announced in 2022 and the research could not confirm its launch by late 2026.' },
        },
        {
          q: { zh: '製造業客人嘅 lakehouse 喺 Azure Databricks。Google 最現實嘅「贏」係乜？', en: 'A manufacturer’s lakehouse is on Azure Databricks. What is Google’s most realistic win?' },
          options: [
            { zh: '將 lakehouse 搬去 BigQuery', en: 'Moving the lakehouse to BigQuery' },
            { zh: '將 Azure Databricks 換成 Google Cloud 上面嘅 Databricks', en: 'Swapping Azure Databricks for Databricks on Google Cloud' },
            { zh: 'Gemini usage （經 Databricks 原生提供）加一個跨系統 agent 嘅位，lakehouse 原封不動', en: 'Gemini consumption (served natively through Databricks) plus a place for one cross-system agent, with the lakehouse left untouched' },
            { zh: '無嘢可以贏', en: 'Nothing can be won' },
          ],
          answer: 2,
          explain: { zh: 'Azure Databricks 係 first-party，三年嘅 Spark 資產唔會搬。但 Gemini 係 Databricks 原生 model，Databricks commit 可以用喺 Gemini token。贏 token 唔贏 platform，都係贏。', en: 'Azure Databricks is first-party and three years of Spark assets will not move. But Gemini is a native model in Databricks, and committed Databricks spend applies to Gemini tokens. Winning the tokens without the platform is still a win.' },
        },
      ],
    },
    {
      t: 'sources',
      items: [
        { label: 'Pub/Sub pricing (import topics from Kinesis, MSK)', url: 'https://cloud.google.com/pubsub/pricing', date: '2026-12-12' },
        { label: 'BigQuery pricing', url: 'https://cloud.google.com/bigquery/pricing', date: '2026-12-12' },
        { label: 'BigQuery Migration Service (Teradata, Redshift, Snowflake sources)', url: 'https://docs.cloud.google.com/bigquery/docs/migration-intro', date: '2026-12-12' },
        { label: 'Lakehouse release notes (catalog federation: Unity Catalog, Glue, Horizon)', url: 'https://docs.cloud.google.com/lakehouse/docs/release-notes', date: '2026-12-12' },
        { label: 'Google Cloud sovereign cloud portfolio (Data Boundary, Dedicated, Distributed Cloud)', url: 'https://cloud.google.com/sovereign-cloud', date: '2026-12-12' },
        { label: 'Assured Workloads overview (regional data boundaries)', url: 'https://docs.cloud.google.com/assured-workloads/docs/overview', date: '2026-12-12' },
        { label: 'Google Cloud locations', url: 'https://cloud.google.com/about/locations', date: '2026-12-12' },
        { label: 'Azure geographies', url: 'https://azure.microsoft.com/en-us/explore/global-infrastructure/geographies/', date: '2026-12-12' },
        { label: 'Google to establish three new cloud regions in APAC (Aug 2022 announcement)', url: 'https://futurecio.tech/google-to-establish-three-new-cloud-regions-in-apac/', date: '2026-12-12' },
        { label: 'Databricks Data + AI Summit 2026 recap (Gemini tokens under Databricks commit)', url: 'https://www.flexera.com/blog/perspectives/databricks-data-ai-summit-2026-recap-genie-one-ltap-lakehouse-rt-and-every-major-launche/', date: '2026-12-12' },
        { label: 'Gemini for business FAQ (connectors incl. Microsoft 365, Databricks, Snowflake)', url: 'https://cloud.google.com/gemini/faq', date: '2026-12-12' },
        { label: 'Gemini platform (third-party models; “all three” claim once live)', url: 'https://cloud.google.com/gemini/platform', date: '2026-12-12' },
        { label: 'What’s new in the Gemini agent (OpenAI in preview)', url: 'https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent', date: '2026-12-12' },
        { label: 'OpenAI Frontier (Enterprise Frontier Program, forward-deployed engineers)', url: 'https://openai.com/business/frontier/', date: '2026-12-12' },
        { label: 'CRN Asia: Google Cloud’s $750M partner fund and “not a services company”', url: 'https://www.crnasia.com/news-network/2026/google-cloud-s-750m-partner-bet-scaling-gemini-ai-with-fdes', date: '2026-12-12' },
        { label: 'Welcome to Google Cloud Next ’26 (Google FDEs alongside SIs)', url: 'https://cloud.google.com/blog/topics/google-cloud-next/welcome-to-google-cloud-next26', date: '2026-12-12' },
        { label: 'Partner Consumption Packs (Partner Services Funds, Deal Acceleration Funds)', url: 'https://cloud.google.com/blog/topics/partners/partner-consumption-packs-accelerate-journey-to-the-cloud', date: '2026-12-12' },
        { label: 'AWS Migration Acceleration Program', url: 'https://aws.amazon.com/migration-acceleration-program/', date: '2026-12-12' },
        { label: 'Snowflake Q3 FY27 (AWS Marketplace volume)', url: 'https://itbrief.com.au/story/snowflake-raises-outlook-as-ai-products-drive-growth', date: '2026-12-12' },
      ],
    },
  ],
};
