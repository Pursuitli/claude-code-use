import type { GlossaryTerm, Flashcard } from '../../types';

/** Glossary terms (mod: 'interview'). id = kebab-case of the English term. */
export const terms: GlossaryTerm[] = [
  { id: 'answer-first', en: 'Answer-first', zh: '結論先行', mod: 'interview', see: 'interview/reasoning',
    def: { zh: '第一句就講結論或者建議，之後先講理由、風險同要求。高層聽完第一句就應該知道你想佢決定乜。', en: 'State the conclusion or recommendation in the first sentence, then the reasons, the risk and the ask. An executive should know what you want decided after one sentence.' } },
  { id: 'pyramid-principle', en: 'Pyramid principle', zh: '金字塔原理', mod: 'interview', see: 'interview/reasoning',
    def: { zh: '由 Barbara Minto 提出嘅表達結構：最頂係一個結論，下面係兩至四個支持論點，每個論點再有證據。', en: "Barbara Minto's structure for communication: one conclusion on top, two to four supporting arguments below it, each with its own evidence." } },
  { id: 'mece', en: 'MECE', zh: '互斥而完整', mod: 'interview', see: 'interview/reasoning',
    def: { zh: 'Mutually Exclusive, Collectively Exhaustive：將問題分成唔重疊、加埋又冇遺漏嘅幾份。用嚟檢查你嘅分段有冇計重或者漏咗。', en: 'Mutually Exclusive, Collectively Exhaustive: splitting a problem into parts that do not overlap and together leave nothing out. A check against double counting and gaps.' } },
  { id: 'driver-tree', en: 'Driver tree', zh: '驅動因素樹', mod: 'interview', see: 'interview/reasoning',
    def: { zh: '將一個結果 metric 拆成相乘或者相加嘅因素，例如 consumption = 活躍客戶數 × 每客 production workload 數 × 每個 workload 嘅 usage。每個押注都要指得出佢推動邊個分支。', en: 'A breakdown of an outcome metric into the factors that multiply or add up to it, for example consumption = active customers × production workloads per customer × usage per workload. Every bet should point at one branch.' } },
  { id: 'discriminator', en: 'Discriminator', zh: '分辨因素', mod: 'interview', see: 'interview/cases',
    def: { zh: '喺呢個客人身上，真正令兩個選項結果唔同嘅因素。competitor 都做到嘅功能唔係 discriminator。', en: 'A factor that actually produces a different outcome between two options for this particular customer. A feature the competitor also has is not a discriminator.' } },
  { id: 'discriminating-question', en: 'Discriminating question', zh: '分辨問題', mod: 'interview', see: 'interview/reasoning',
    def: { zh: '一條答案會直接改變你推薦嘅問題，例如「一部主機頂唔頂得住你嘅寫入量？」。', en: 'A question whose answer directly changes your recommendation, such as "can one primary server carry your write load?"' } },
  { id: 'star', en: 'STAR', zh: 'STAR 行為題結構', mod: 'interview', see: 'interview/reasoning',
    def: { zh: 'Situation、Task、Action、Result：行為面試題最常見嘅答題結構。弱點係冇要求你講學到乜。', en: 'Situation, Task, Action, Result: the most common structure for behavioural answers. Its weakness is that it does not ask what you learned.' } },
  { id: 'carr', en: 'CARR', zh: 'CARR（背景、行動、結果、反思）', mod: 'interview', see: 'interview/reasoning',
    def: { zh: 'Context、Action、Result、Reflection：STAR 嘅變體，將背景 compression，加上反思（代價同下次點做）。資深職位嘅面試通常會追問反思嗰部分。', en: 'Context, Action, Result, Reflection: a variant of STAR that compresses the set-up and adds reflection (the cost, and what you would change). Senior interviews usually probe the reflection.' } },
  { id: 'so-what-test', en: 'So-what test', zh: '「咁又點」測試', mod: 'interview', see: 'interview/reasoning',
    def: { zh: '每講一個事實就問自己「咁又點？」，直到講到對方要做嘅決定或者佢嘅 metric 為止。', en: 'After every fact, ask "so what?" until you reach the decision the listener has to make or a metric they own.' } },
  { id: 'kill-criteria', en: 'Kill criteria', zh: '停損條件', mod: 'interview', see: 'interview/cases',
    def: { zh: '落注之前就寫低嘅條件：到咗某個日期達唔到某個數，就停止投資並將資源調走。', en: 'Conditions written down before the money is spent: if a stated number is not reached by a stated date, funding stops and the resources move.' } },
  { id: 'leading-indicator', en: 'Leading indicator', zh: '領先指標', mod: 'interview', see: 'interview/reasoning',
    def: { zh: '比結果早出現、可以預示結果嘅 metric，例如有 success criteria 嘅 pilot 數目。相對嘅係 lagging indicator（滯後 metric），例如 consumption 收入。', en: 'A metric that moves before the outcome and predicts it, such as the number of pilots with written success criteria. Its opposite is a lagging indicator, such as consumption revenue.' } },
  { id: 'time-to-impact', en: 'Time-to-impact', zh: '見效時間', mod: 'interview', see: 'interview/cases',
    def: { zh: '由使錢到見到可量度結果要幾耐。比較投資選項嘅時候，同預期回報一樣重要。', en: 'How long it takes from spending the money to a measurable result. When comparing investments it matters as much as expected return.' } },
  { id: 'expected-value', en: 'Expected value', zh: '期望值', mod: 'interview', see: 'interview/cases',
    def: { zh: '成功機會 × 成功時嘅回報。用嚟比較大小同風險都唔同嘅投資選項。', en: 'Probability of success × the pay-off if it succeeds. Used to compare options of different size and risk.' } },
  { id: 'hedging', en: 'Hedging (precise)', zh: '精確地留有餘地', mod: 'interview', see: 'interview/reasoning',
    def: { zh: '講明一個說法嘅把握程度同範圍，例如 "as of December 2026, list price, US region"。同含糊嘅 "maybe" 唔同：精確嘅 hedge 會增加可信度。', en: 'Stating how sure you are and the scope of a claim, e.g. "as of December 2026, list price, US region". Unlike a vague "maybe", a precise hedge adds credibility.' } },
  { id: 'reframe', en: 'Reframe', zh: '重新定框', mod: 'interview', see: 'interview/reasoning',
    def: { zh: '將一條以產品為中心嘅問題（「X 好定 Y 好？」）轉成以客人成果為中心（「呢個客人想達到乜？」），然後先比較。', en: "Turning a product-centred question (\"is X better than Y?\") into one about the customer's outcome (\"what is this customer trying to achieve?\") before comparing." } },
];

/** Optional extra flashcards (question on the front, answer on the back). */
export const cards: Flashcard[] = [
  { id: 'iv-card-competitive', mod: 'interview',
    front: { zh: '「點解揀 X 唔揀 Y？」嘅五步推理次序係乜？', en: 'What is the five-step order for a "why X over Y" question?' },
    back: { zh: '1. 承認 Y 一個真實強項\n2. 重新定框到客人嘅成果\n3. 講一至兩個 discriminator\n4. 俾證明（數字、客戶）\n5. 講幾時你唔會推薦 X', en: "1. Concede one real strength of Y\n2. Reframe to the customer's outcome\n3. Name one or two discriminators\n4. Give proof (a number, a customer)\n5. Say when you would not recommend X" } },
  { id: 'iv-card-unknown', mod: 'interview',
    front: { zh: '被問到一個你唔識嘅產品細節，應該點答？', en: 'You are asked a product detail you do not know. What do you say?' },
    back: { zh: '三句：我知道嘅係乜；由第一原理推斷應該係點；我會點樣查證。唔好作一個產品事實出嚟。', en: 'Three sentences: what I do know; what first principles suggest; how I would verify it. Never invent a product fact.' } },
  { id: 'iv-card-90s', mod: 'interview',
    front: { zh: '九十秒答案嘅時間分配？', en: 'How is a 90-second answer paced?' },
    back: { zh: '結論 ≤ 15 秒；三個理由連證據到 60 秒；風險同 trade-off 到 85 秒；最後一句係要求。大約 210 個英文字（140 wpm）。[!conv]', en: 'Conclusion by 15 s; three reasons with evidence by 60 s; risk and trade-off by 85 s; the last sentence is the ask. About 210 English words at 140 wpm. [!conv]' } },
];
