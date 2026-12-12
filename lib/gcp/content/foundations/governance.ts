import type { Chapter } from '../../types';

export const chapter: Chapter = {
  id: 'foundations/governance',
  title: { zh: 'Governance：catalog、lineage、quality、sovereignty', en: 'Governance: catalog, lineage, quality, sovereignty' },
  summary: {
    zh: 'Data platform 起好之後，企業要答到五條問題：我哋有咩 data？呢個數由邊度嚟？邊個可以睇？可以放喺邊、受邊個法律管？信唔信得過？以前呢啲係 compliance 部嘅事；而家 AI agent 要靠同一套答案先至唔會答錯。',
    en: 'Once the platform exists, an enterprise must answer five questions: what data do we have, where did this number come from, who may see it, where may it live and under whose law, and can we trust it? These used to belong to compliance; now AI agents depend on the same answers to avoid being wrong.',
  },
  minutes: 30,
  outcomes: [
    { zh: '分清 technical metadata 同 business metadata，並解釋點解 AI agent 需要 catalog 做 context', en: 'Separate technical from business metadata and explain why AI agents need the catalog as context' },
    { zh: '用 column-level lineage 做影響分析，並同銀行客人講清楚佢同 BCBS 239 嘅關係', en: 'Use column-level lineage for impact analysis and explain its link to BCBS 239 to a bank' },
    { zh: '用 RBAC、ABAC、row-level、column-level 同 masking 設計一 張 table 嘅 permission', en: 'Design access to one table with RBAC, ABAC, row-level and column-level security and masking' },
    { zh: '分清 residency、sovereignty 同 localisation，並識得問「條 key 喺邊個手」', en: 'Tell residency, sovereignty and localisation apart, and know to ask who holds the keys' },
    { zh: '將「data quality」拆成六個可以量度嘅維度，並連返去 AI 答案嘅可信度', en: 'Break “data quality” into six measurable dimensions and connect it to the reliability of AI answers' },
  ],
  blocks: [
    { t: 'p', body: {
      zh: '你喺 fintech 見過 audit：audit 師指住 report 上一個數，問「呢個數點計出嚟、邊個改過、邊個睇過」。data governance 就係令呢三條問題可以喺幾分鐘內答到，而唔係幾個星期。呢章五個概念係同一套系統嘅五個面。',
      en: 'You have sat through audits in fintech: the auditor points at one number on a report and asks how it was calculated, who changed it and who has seen it. Data governance is what makes those three questions answerable in minutes rather than weeks. The five concepts here are five faces of one system.',
    } },
    { t: 'flow', d: {
      title: { zh: 'Governance 唔係一個步驟，係橫跨成條 data 流嘅一層', en: 'Governance is not a step; it is a layer across the whole data flow' },
      cols: [
        { label: { zh: 'Data 流', en: 'Data flow' }, nodes: [
          { id: 'src', label: { zh: '來源系統', en: 'Sources' }, kind: 'source' },
          { id: 'pipe', label: { zh: 'Pipeline', en: 'Pipelines' }, kind: 'transform' },
          { id: 'wh', label: { zh: '倉／lakehouse', en: 'Warehouse' }, kind: 'store' },
          { id: 'use', label: { zh: 'BI 同 AI agent', en: 'BI and AI agents' }, kind: 'ai' },
        ] },
        { label: { zh: 'Governance 層收集', en: 'Governance collects' }, nodes: [
          { id: 'cat', label: { zh: 'Catalog', en: 'Catalog' }, sub: { zh: '有咩、咩意思', en: 'what exists, what it means' }, kind: 'gov', note: { zh: '由每個系統自動收集 schema 同統計，再加上人寫嘅定義同負責人。', en: 'Harvests schemas and statistics from every system automatically, then adds human-written definitions and owners.' } },
          { id: 'lin', label: { zh: 'Lineage', en: 'Lineage' }, sub: { zh: '由邊度嚟、去邊', en: 'where from, where to' }, kind: 'gov', note: { zh: '由 pipeline 同 query log 推導出「邊個 column 由邊個 column 計出嚟」。', en: 'Derived from pipeline and query logs: which column was computed from which.' } },
          { id: 'dq', label: { zh: 'Quality', en: 'Quality' }, sub: { zh: '信唔信得過', en: 'can it be trusted' }, kind: 'gov', note: { zh: '對 data 行規則同異常偵測，結果寫返入 catalog。', en: 'Runs rules and anomaly detection on the data and writes results back to the catalog.' } },
        ] },
        { label: { zh: 'Governance 層執行', en: 'Governance enforces' }, nodes: [
          { id: 'acc', label: { zh: 'Access policy', en: 'Access policy' }, sub: { zh: '邊個睇到咩', en: 'who sees what' }, kind: 'gov', note: { zh: '按分類同 identity 屬性決定 row、column、masking。喺 query 嗰一刻執行。', en: 'Decides rows, columns and masking from classification and identity attributes. Enforced at query time.' } },
          { id: 'sov', label: { zh: '地點同密鑰', en: 'Location and keys' }, sub: { zh: '放喺邊、邊個解到密', en: 'where it sits, who can decrypt' }, kind: 'gov', note: { zh: '限制 data 同處理留喺指定地區，並控制 encryption 密鑰由邊個持有。', en: 'Keeps data and processing in permitted regions and controls who holds the encryption keys.' } },
          { id: 'aud', label: { zh: 'Audit 紀錄', en: 'Audit log' }, sub: { zh: '邊個做過咩', en: 'who did what' }, kind: 'gov', note: { zh: '每次 access 同每次 policy 改動都留紀錄，audit 時攞得出。', en: 'Every access and every policy change is recorded and can be produced on demand.' } },
        ] },
      ],
      edges: [
        { from: 'src', to: 'cat', dashed: true }, { from: 'pipe', to: 'lin', dashed: true }, { from: 'wh', to: 'dq', dashed: true },
        { from: 'cat', to: 'acc' }, { from: 'lin', to: 'aud' }, { from: 'dq', to: 'acc' }, { from: 'cat', to: 'sov' },
        { from: 'use', to: 'cat', dashed: true, label: { zh: 'agent 讀 context', en: 'agents read context' } },
      ],
      caption: { zh: '左邊係前四章講過嘅 data 流。中間係 governance 層**知道**嘅嘢，右邊係佢**執行**嘅嘢。你會喺 Module 2 見到 Knowledge Catalog（前稱 Dataplex Universal Catalog）做中間嗰一欄。', en: 'On the left is the data flow from the first four chapters. In the middle is what the governance layer **knows**; on the right, what it **enforces**. In Module 2 you will meet Knowledge Catalog (formerly Dataplex Universal Catalog) in the middle column.' },
    } },

    { t: 'h', id: 'catalog', text: { zh: '一、data catalog', en: '1. Data catalog' } },
    { t: 'concept', c: {
      id: 'data-catalog',
      title: { zh: 'Data catalog', en: 'Data catalog' },
      en: 'Data catalog',
      oneLine: { zh: '一個可以搜尋嘅清單，記低公司有咩 data、每樣係咩意思、邊個負責、信唔信得過。', en: 'A searchable inventory of what data the company has, what each item means, who owns it and whether it can be trusted.' },
      plain: {
        zh: 'Catalog 存嘅係 **[[metadata|metadata]]（關於 data 嘅 data）**，分兩種：\n\n- **Technical metadata**：機器知道嘅嘢。表名、column、類型、partition、大細、幾時更新、邊個查過。可以自動收集。\n- **Business metadata**：人先知道嘅嘢。「`cust_stat = 3` 即係休眠戶口」、呢 張 table 嘅負責人係邊個、呢個 column 係個人資料、「活躍客戶」嘅官方定義係過去 90 日有 transaction。要人寫，或者而家越來越多由 AI 起稿、人審批。\n\n**[[business-glossary|Business glossary]]** 係入面最值錢嘅部分：全公司對一個詞嘅統一定義，再連去實際嘅表同 column。冇咗佢，財務同市場部各有一個「收入」，會議就用嚟拗數。\n\n**點解 AI agent 而家需要佢**：一個 agent 接到「上季活躍客戶有幾多？」，佢要知道用邊 張 table （有十七張都叫 customer）、邊個 column、「活躍」點定義、data 夠唔夠新。呢啲答案唔喺 data 入面，喺 metadata 入面。catalog 由「俾人搵 data 嘅工具」變成「俾 agent 嘅 context 來源」，呢個係近兩年最大嘅定位轉變。',
        en: 'A catalog stores **[[metadata|metadata]] (data about data)**, of two kinds:\n\n- **Technical metadata**: what machines know. Table names, columns, types, partitioning, size, last update, who queried it. Harvested automatically.\n- **Business metadata**: what only people know. “`cust_stat = 3` means a dormant account”, who owns this table, that this column is personal data, that the official definition of “active customer” is a transaction in the past 90 days. Written by people, or increasingly drafted by AI and approved by people.\n\nThe **[[business-glossary|business glossary]]** is the most valuable part: one agreed definition per term for the whole company, linked to the actual tables and columns. Without it finance and marketing each have their own “revenue” and meetings are spent arguing about numbers.\n\n**Why AI agents now need it**: an agent asked “how many active customers last quarter?” must know which table to use (seventeen are called customer), which column, how “active” is defined, and whether the data is fresh enough. None of that is in the data; it is in the metadata. The catalog has moved from “a tool for people to find data” to “the context source for agents”, the biggest repositioning of the past two years.',
      },
      analogy: {
        zh: '圖書館 catalog。書架上嘅書係 data；catalog 卡係 metadata：書名、作者、放喺邊個架。冇 catalog 嘅圖書館，藏書再多都係廢。\n\n比喻唔準嘅地方：圖書館嘅書唔會自己改內容，亦唔會每晚多幾千本。data catalog 一定要自動同步，人手維護嘅 catalog 幾個月就過時，然後冇人再信。',
        en: 'A library catalogue. The books on the shelves are the data; the catalogue cards are metadata: title, author, shelf location. A library without a catalogue is useless however large the collection.\n\nWhere the analogy breaks: library books do not rewrite themselves, and thousands do not arrive every night. A data catalog must synchronise automatically; a hand-maintained one is stale within months and then nobody trusts it.',
      },
      bridge: {
        zh: '你寫過 function calling 嘅 tool description 同 system prompt：model 揀啱工具、填啱參數，全靠嗰幾句描述寫得好。data catalog 之於 data agent，就係 tool description 之於 LLM。一 張 table 嘅 column 叫 `c1`、`c2`、`flg_x`，冇描述，agent 就只可以估，而佢估錯嗰陣會講得好有信心。',
        en: 'You have written tool descriptions and system prompts for function calling: the model picks the right tool and fills in the right arguments only because those few sentences are good. A data catalog is to a data agent what a tool description is to an LLM. A table whose columns are `c1`, `c2`, `flg_x` with no descriptions leaves the agent guessing, and it guesses with great confidence.',
      },
      flow: {
        title: { zh: '一個 agent 答 data 問題之前要查嘅嘢', en: 'What an agent looks up before answering a data question' },
        cols: [
          { label: { zh: '問題', en: 'Question' }, nodes: [{ id: 'u', label: { zh: 'User', en: 'User' }, sub: { zh: '「活躍客戶幾多？」', en: '“active customers?”' }, kind: 'app' }] },
          { label: 'Agent', nodes: [{ id: 'ag', label: 'Data agent', kind: 'ai', note: { zh: '唔係直接寫 SQL，而係先去 catalog 搵 context。', en: 'Does not write SQL straight away; it fetches context from the catalog first.' } }] },
          { label: { zh: 'Catalog 提供', en: 'Catalog supplies' }, nodes: [
            { id: 'g', label: 'Glossary', sub: { zh: '「活躍」嘅定義', en: 'definition of “active”' }, kind: 'gov', note: { zh: '官方定義：過去 90 日有至少一筆已結算 transaction。', en: 'Official definition: at least one settled transaction in the past 90 days.' } },
            { id: 't', label: { zh: '認證表', en: 'Certified table' }, sub: { zh: '用邊張', en: 'which one to use' }, kind: 'gov', note: { zh: '十七張 customer 表入面，只有一張標記咗「已認證、可用於對外報告」。', en: 'Of seventeen customer tables only one is marked “certified, fit for external reporting”.' } },
            { id: 'fq', label: { zh: '新鮮度同 quality', en: 'Freshness, quality' }, sub: { zh: '信唔信得過', en: 'can it be trusted' }, kind: 'gov', note: { zh: '最後更新時間同最近一次 quality 檢查結果。唔合格就應該講出嚟，而唔係照答。', en: 'Last refresh time and the latest quality check result. If it failed, the agent should say so rather than answer anyway.' } },
            { id: 'pol', label: { zh: 'Policy', en: 'Policy' }, sub: { zh: '呢個 user 睇得咩', en: 'what this user may see' }, kind: 'gov', note: { zh: 'Agent 用 user 嘅 identity query，所以只見到 user 本身有權見嘅 row 同 column。', en: 'The agent queries as the user, so it sees only the rows and columns the user is entitled to.' } },
          ] },
          { label: { zh: '執行', en: 'Execute' }, nodes: [{ id: 'sql', label: 'SQL', sub: { zh: '行喺 data warehouse', en: 'runs on the warehouse' }, kind: 'store' }] },
          { label: { zh: '答案', en: 'Answer' }, nodes: [{ id: 'ans', label: { zh: '答案 + 出處', en: 'Answer + provenance' }, kind: 'analytics', note: { zh: '好嘅答案會附上用咗邊 張 table、邊個定義、data 幾時更新。', en: 'A good answer states which table, which definition and how fresh the data is.' } }] },
        ],
        edges: [
          { from: 'u', to: 'ag' }, { from: 'ag', to: 'g', dashed: true }, { from: 'ag', to: 't', dashed: true }, { from: 'ag', to: 'fq', dashed: true }, { from: 'ag', to: 'pol', dashed: true },
          { from: 'g', to: 'sql' }, { from: 't', to: 'sql' }, { from: 'sql', to: 'ans', animated: true },
        ],
      },
      example: {
        zh: '[!illus] 一間保險公司有 4,200 張 table，三個團隊各自計「續保率」，三個答案：81%、84%、78%。分別在於計唔計寬限期內嘅保單。佢哋推出一個內部 agent 俾管理層問數，第一個星期就被 CFO 發現同一條問題兩日有兩個答案。修正方法唔係換 model，而係喺 glossary 定義一個官方「續保率」，連去一張認證表，並令 agent 只可以用認證資產回答 metric 類問題。',
        en: '[!illus] An insurer has 4,200 tables and three teams each computing “renewal rate”, with three answers: 81%, 84%, 78%. The difference is whether policies inside the grace period count. They launch an internal agent for executives and within a week the CFO gets two answers to one question on two days. The fix was not a different model: define one official “renewal rate” in the glossary, link it to a certified table, and restrict the agent to certified assets for metric questions.',
      },
      why: {
        zh: '三個原因：analyst 花喺「搵 data 同確認信唔信得過」嘅時間通常多過分析本身；監管要求你知道個人資料喺邊；而家再加一個：冇 metadata 嘅 data，AI 用唔到，或者用錯。',
        en: 'Three reasons: analysts typically spend more time finding data and checking whether to trust it than analysing it; regulators require you to know where personal data sits; and now a third: data without metadata is unusable, or misused, by AI.',
      },
      relates: [
        { label: { zh: 'Lineage （下一節）', en: 'Lineage (next section)' }, note: { zh: 'Catalog 講「有咩」，lineage 講「點樣連埋」。通常係同一個產品嘅兩個功能。', en: 'The catalog says what exists; lineage says how it connects. Usually two functions of one product.' } },
        { label: { zh: 'Semantic layer', en: 'Semantic layer' }, note: { zh: 'Glossary 用文字定義 metric；semantic layer 將定義變成可以執行嘅計算邏輯。', en: 'A glossary defines a metric in words; a semantic layer turns the definition into executable logic.' } },
        { label: { zh: 'Module 5：AI data 就緒度', en: 'Module 5: AI data readiness' }, note: { zh: 'Agent 項目失敗，好多時係 metadata 未準備好，唔係 model 唔夠好。', en: 'Agent projects often fail because the metadata is not ready, not because the model is weak.' }, href: '/gcp/ai/governance/' },
      ],
      misconceptions: [
        { wrong: { zh: '買咗 catalog 工具，就有咗 data catalog。', en: 'Buying a catalog tool gives you a data catalog.' }, right: { zh: '工具只會自動填 technical metadata。Business metadata（定義、負責人、認證）係組織工作，冇人負責就永遠係空嘅。大部分 catalog 項目死喺呢度。', en: 'The tool fills in technical metadata automatically. Business metadata (definitions, owners, certification) is organisational work, and with no one accountable it stays empty. Most catalog projects die here.' } },
        { wrong: { zh: '有咗 LLM，agent 睇 schema 就識寫啱嘅 SQL，唔使 catalog。', en: 'With an LLM the agent can write correct SQL from the schema alone; no catalog needed.' }, right: { zh: 'Schema 話你知有咩 column，冇話你知邊 張 table 先係官方、「活躍」點定義、邊個 column 已經停用。SQL 語法啱同答案啱係兩回事。', en: 'A schema tells you which columns exist, not which table is official, how “active” is defined, or which column is deprecated. Syntactically valid SQL and a correct answer are different things.' } },
        { wrong: { zh: 'Catalog 係 IT 嘅文件工作。', en: 'A catalog is IT documentation work.' }, right: { zh: '定義「收入」同「活躍客戶」係業務決定。IT 可以營運個工具，但內容要業務負責人簽名。', en: 'Defining “revenue” and “active customer” is a business decision. IT can run the tool, but the content needs a business owner’s signature.' } },
      ],
      levels: {
        l100: { zh: 'Data catalog 就係公司 data 嘅搜尋 engine 加字典：搵到 data、知道佢咩意思、知道搵邊個問。', en: 'A data catalog is a search engine plus a dictionary for company data: find it, know what it means, know whom to ask.' },
        l200: { zh: '兩層：自動收集嘅 technical metadata（schema、統計、使 usage、lineage），同人手或者 AI 輔助嘅 business metadata（描述、glossary、負責人、分類、認證狀態）。價值來自將兩層連埋：一個業務詞連去實際 column，一個分類標籤觸發 access policy。trade-off：收集範圍越闊越有用，但 cross-cloud、跨工具嘅 connector quality 參差。', en: 'Two layers: automatically harvested technical metadata (schema, statistics, usage, lineage) and human or AI-assisted business metadata (descriptions, glossary, owners, classification, certification status). The value comes from linking the layers: a business term points at real columns, and a classification tag triggers an access policy. Trade-off: the wider the harvesting the more useful it is, but connectors across clouds and tools vary in quality.' },
        l300: { zh: '失敗模式：(1) **metadata 腐爛**：描述寫完冇人更新，比冇描述更危險，因為 agent 會信；要有「最後驗證日期」同負責人。(2) **AI 生成嘅描述**：可以大規模補空白，但係由 column 名同樣本 data 推斷出嚟，可能自信地錯；應該標記為未經審核。(3) **重複資產**：同一個概念有十幾張近似嘅表，搜尋排序同「認證」標記先至係真正幫到手嘅功能。(4) **agent access 方式**：語義搜尋加 structured query API，而家亦有經 MCP server 暴露 catalog；要留意 agent 攞到嘅 metadata 本身都可能敏感（column 名會洩漏業務）。[!fact] Knowledge Catalog 嘅自動收集涵蓋 BigQuery、AlloyDB、Spanner、Cloud Storage 同 Looker 等，並提供 MCP server 俾 agent 用。', en: 'Failure modes: (1) **metadata rot**: descriptions written once and never updated are more dangerous than none, because an agent believes them; keep a last-verified date and an owner. (2) **AI-generated descriptions** fill gaps at scale but are inferred from column names and sample data and can be confidently wrong; mark them as unreviewed. (3) **Duplicate assets**: a dozen near-identical tables for one concept, where search ranking and a “certified” flag are the features that really help. (4) **How agents get access**: semantic search plus a structured lookup API, and now catalogs exposed through an MCP server; note that the metadata itself can be sensitive (column names leak business facts). [!fact] Knowledge Catalog harvests automatically from BigQuery, AlloyDB, Spanner, Cloud Storage and Looker among others, and offers an MCP server for agents.' },
      },
      money: {
        google: { zh: '[!fact] catalog 本身收費好低（Knowledge Catalog 嘅搜尋同 API call 免費，自動收集嘅 technical metadata 免費 storage）。[!assume] 佢嘅商業作用係令更多 data 用得著，推動倉同 AI 嘅 consumption，並提高客人搬走嘅成本。', en: '[!fact] The catalog itself is cheap (Knowledge Catalog search and API calls are free; auto-harvested technical metadata is stored free). [!assume] Its commercial role is to make more data usable, driving warehouse and AI consumption, and to raise the cost of leaving.' },
        partner: { zh: '[!conv] 工具平，但填內容貴：glossary workshop、data 負責人制度、分類同認證流程，係以人日計嘅 consultant 服務，亦係 SI 行業知識最有用嘅地方。', en: '[!conv] The tool is cheap but filling it is not: glossary workshops, an ownership model, classification and certification processes are advisory work billed in days, and where an SI’s industry knowledge counts most.' },
      },
      say: 'A catalog used to be a search tool for analysts. Its job now is to be the context layer for agents: which table is authoritative, what the business terms mean, and whether the data is fresh. If that metadata is missing, the agent will still answer, and that is the problem.',
      check: {
        q: { zh: '客人個 data agent 對「上月收入」嘅答案同財務 report 差 6%。model 同 SQL 語法都冇問題。你最先查咩？', en: 'A customer’s data agent gives a “last month’s revenue” figure 6% away from the finance report. The model and the SQL syntax are fine. What do you check first?' },
        options: [
          { zh: '換一個更大嘅 model', en: 'Switch to a larger model' },
          { zh: 'Agent 用咗邊 張 table 同邊個「收入」定義，同財務嘅官方定義係咪同一個', en: 'Which table and which definition of “revenue” the agent used, and whether it matches finance’s official one' },
          { zh: 'Data warehouse 嘅 CPU 夠唔夠', en: 'Whether the warehouse has enough CPU' },
          { zh: '將 temperature 調到 0', en: 'Set the temperature to 0' },
        ],
        answer: 1,
        explain: { zh: '6% 呢種穩定嘅差距幾乎一定係定義問題（含唔含退款、稅、未結算 transaction），唔係 model 隨機性。呢個係 metadata 問題：glossary 要有官方定義，並指去一張認證表。', en: 'A steady 6% gap is almost always a definition problem (refunds, tax, unsettled transactions included or not), not model randomness. It is a metadata problem: the glossary needs the official definition and a pointer to one certified table.' },
      },
    } },

    { t: 'h', id: 'lineage', text: { zh: '二、data lineage', en: '2. Data lineage' } },
    { t: 'concept', c: {
      id: 'data-lineage',
      title: { zh: 'Data lineage', en: 'Data lineage' },
      en: 'Data lineage',
      oneLine: { zh: '一張圖，記低每份 data 由邊度嚟、經過咩 transformation、去咗邊。', en: 'A map of where every piece of data came from, what transformed it and where it went.' },
      plain: {
        zh: 'Lineage 有兩個精細度：\n\n- **Table-level**：表 A 餵表 B。容易收集，但太粗：改咗 A 入面一個 column，佢會話 B 成 張 table、同 B downstream 所有嘢都受影響。\n- **Column-level**：`mart.net_revenue` 係由 `stg.amount_hkd` 同 `stg.status` 計出嚟。精確好多，但要解析每一句 SQL 同每個 pipeline 嘅邏輯先做到。\n\n兩個方向，兩種用途：\n\n- **向 downstream （[[impact-analysis|impact analysis]]）**：我改呢個 column，邊啲 report、model、agent 會壞？\n- **向 upstream （溯源／provenance）**：呢個 report 上嘅數，係由邊啲來源系統嘅邊啲 column 計出嚟？\n\n**監管可追溯性**：[!fact] 巴塞爾委員會 2013 年 1 月發表嘅 [[bcbs-239|BCBS 239]]（《有效風險 data 匯總同風險報告原則》）有 14 條原則，要求銀行嘅風險 data 準確、完整、及時、可以適應新要求，最初針對全球系統重要性銀行。[!conv] 文件本身冇用「lineage」呢個字，但業界同 regulator 普遍認為：要證明一個風險數字準確同完整，你就要示範到佢由來源到報告嘅完整路徑，所以 lineage 成為咗 BCBS 239 項目嘅標準 delivery 物。',
        en: 'Lineage comes at two levels of detail:\n\n- **Table-level**: table A feeds table B. Easy to capture but coarse: change one column in A and it says all of B, and everything downstream of B, is affected.\n- **Column-level**: `mart.net_revenue` is computed from `stg.amount_hkd` and `stg.status`. Far more precise, but it requires parsing every SQL statement and every pipeline’s logic.\n\nTwo directions, two uses:\n\n- **Downstream ([[impact-analysis|impact analysis]])**: if I change this column, which reports, models and agents break?\n- **Upstream (provenance)**: which columns in which source systems produced this number on the report?\n\n**Regulatory traceability**: [!fact] [[bcbs-239|BCBS 239]] (“Principles for effective risk data aggregation and risk reporting”), published by the Basel Committee in January 2013, sets 14 principles requiring banks’ risk data to be accurate, complete, timely and adaptable, aimed first at global systemically important banks. [!conv] The text does not use the word “lineage”, but industry and supervisors broadly take the view that proving a risk number is accurate and complete means demonstrating its full path from source to report, which is why lineage became a standard deliverable of BCBS 239 programmes.',
      },
      analogy: {
        zh: '食物溯源。超市一包沙律出事，要答兩條問題：呢包嘅菜嚟自邊個農場（向 upstream）？同一個農場嘅菜仲去咗邊啲產品、邊啲分店（向 downstream）？有溯源，回收一個 batch；冇溯源，全部下架。\n\n比喻唔準嘅地方：食物只係搬運同混合；data 喺每一步都會被**計算**，所以 lineage 唔只要記「由邊度嚟」，仲要記「點計出嚟」。',
        en: 'Food traceability. A bag of salad is contaminated and two questions follow: which farm did these leaves come from (upstream), and which other products and stores received leaves from that farm (downstream)? With traceability you recall one batch; without it you clear the shelves.\n\nWhere the analogy breaks: food is only moved and mixed; data is **computed** at every step, so lineage must record not only where it came from but how it was calculated.',
      },
      bridge: {
        zh: '你用過 stack trace 同 dependency graph。lineage 就係 data 嘅 dependency graph：`npm why <package>` 話你知點解有呢個依賴，向 upstream lineage 話你知點解有呢個數。改一個共用 library 之前你會睇邊個 service 用緊佢，向 downstream lineage 就係呢件事。對 LLM app 嚟講，佢等於 citation：答案引用邊份文件；lineage 將呢條鏈再推上去，去到文件入面個數由邊度嚟。',
        en: 'You have used stack traces and dependency graphs. Lineage is the dependency graph of data: `npm why <package>` tells you why a dependency exists, upstream lineage tells you why a number exists. Before changing a shared library you check which services use it; downstream lineage is that check. For LLM apps it is the equivalent of citations: the answer cites a document, and lineage pushes the chain further up to where the number in that document came from.',
      },
      widget: 'foundations/lineage',
      example: {
        zh: '[!illus] 一間銀行嘅核心系統升級，將 transaction 狀態由 `SETTLED` 改名做 `COMPLETED`。冇人通知 data team。當晚所有 pipeline 照樣成功，但 mart 入面嘅 filter 仲搵緊 `SETTLED`，淨收入變咗零。第二朝 CFO 嘅 dashboard 同管理層個 agent 一齊報「收入跌 100%」。有 column-level lineage 嘅話，核心系統團隊改之前就會見到 `status` downstream 有一個 mart metric、兩個 dashboard metric 同兩條 agent 答案，知道要通知邊個。喺上面個圖撳 `status` 睇下。',
        en: '[!illus] A bank’s core system upgrade renames the transaction status `SETTLED` to `COMPLETED`. Nobody tells the data team. That night every pipeline succeeds, but a filter in the mart still looks for `SETTLED` and net revenue becomes zero. Next morning the CFO’s dashboard and the executives’ agent both report “revenue down 100%”. With column-level lineage the core team would have seen, before the change, that `status` feeds a mart metric, two dashboard metrics and two agent answers, and whom to warn. Click `status` in the graph above.',
      },
      why: {
        zh: '改動 security （改之前知道會影響咩）、出事時快啲搵到根源（由錯嘅數向上行）、compliance （示範個人資料去咗邊、風險數字點計）、同埋慳錢（搵出冇 downstream、冇人用嘅表同 pipeline）。',
        en: 'Safe change (know the impact before you make it), faster root cause (walk upstream from the wrong number), compliance (show where personal data went and how a risk figure was built), and cost (find tables and pipelines with no downstream consumers).',
      },
      relates: [
        { label: { zh: 'Pipeline 同 transformation', en: 'Pipelines and transformation' }, note: { zh: 'Lineage 係由 pipeline 嘅 SQL 同 job 紀錄推導出嚟；transformation 用 SQL 寫，lineage 就越完整。', en: 'Lineage is derived from pipeline SQL and job records; the more transformation is written in SQL, the more complete it is.' }, href: '/gcp/foundations/pipelines/' },
        { label: { zh: 'Data 分類', en: 'Data classification' }, note: { zh: '「個人資料」嘅標籤可以沿住 lineage 向 downstream 傳，等衍生出嚟嘅表自動繼承保護。', en: 'A “personal data” tag can propagate downstream along lineage so derived tables inherit protection automatically.' } },
        { label: { zh: 'Data quality', en: 'Data quality' }, note: { zh: 'Quality 檢查失敗時，lineage 話你知 downstream 邊啲資產要標記為「唔可信」。', en: 'When a quality check fails, lineage tells you which downstream assets to mark as untrusted.' } },
      ],
      misconceptions: [
        { wrong: { zh: '有 table-level lineage 已經夠。', en: 'Table-level lineage is enough.' }, right: { zh: '對「邊 張 table 可以刪」夠。對影響分析同個人資料追蹤唔夠：一張闊表有 200 個 column，table-level 會話所有 downstream 都受影響，結果冇人理個警告。喺 simulator 切換兩個模式對比。', en: 'Enough for “which table can I delete”. Not enough for impact analysis or tracing personal data: with a 200-column wide table, table-level lineage flags everything downstream and the warning gets ignored. Switch between the two modes in the widget to compare.' } },
        { wrong: { zh: 'Lineage 係畫一次就完成嘅文件。', en: 'Lineage is a document you draw once.' }, right: { zh: '人手畫嘅 lineage 圖喺第一次 pipeline 改動之後就錯。有用嘅 lineage 係由執行紀錄自動擷取、持續更新嘅。', en: 'A hand-drawn lineage diagram is wrong after the first pipeline change. Useful lineage is captured automatically from execution records and kept current.' } },
        { wrong: { zh: '自動 lineage 可以覆蓋所有嘢。', en: 'Automated lineage covers everything.' }, right: { zh: '佢睇唔到 platform 以外發生嘅事：有人匯出去 Excel 再上載返、Python 腳本入面嘅邏輯、第三方 SaaS。呢啲缺口正正係監管最鍾意問嘅地方。', en: 'It cannot see what happens outside the platform: an export to Excel that is re-uploaded, logic inside a Python script, a third-party SaaS. Those gaps are exactly where supervisors like to ask.' } },
      ],
      levels: {
        l100: { zh: 'Lineage 令你可以指住 report 上任何一個數，答到「佢由邊度嚟」同「改咗 upstream，邊度會壞」。', en: 'Lineage lets you point at any number on a report and answer “where did it come from” and “what breaks if the source changes”.' },
        l200: { zh: '擷取方法：解析 query log 同 pipeline 定義，建立「輸入 → 處理 → 輸出」嘅圖。Table-level 由 job 紀錄就得；column-level 要解析 SQL 表達式。用途分四類：影響分析、根源分析、compliance 舉證、清理冇人用嘅資產。trade-off：column-level 精確但 storage 同 compute 成本高，而且跨系統（例如由 data warehouse 去 BI 工具再去 agent）要各個工具都肯報告 lineage。', en: 'Capture works by parsing query logs and pipeline definitions into an “inputs → process → outputs” graph. Table-level comes from job records alone; column-level needs SQL expressions parsed. Four uses: impact analysis, root cause, compliance evidence, pruning unused assets. Trade-off: column-level is precise but costs more to store and compute, and crossing systems (warehouse to BI tool to agent) only works if each tool reports its lineage.' },
        l300: { zh: '難處：(1) `SELECT *`、動態 SQL、UDF 同 stored procedure 令 column-level 解析唔完整；(2) 直接影響（計算用到）同間接影響（只用喺 `WHERE` 或者 `JOIN` 條件）要分開，否則圖會過度連接；(3) lineage 圖本身會好大，要有保留期；(4) 跨工具要靠開放標準（例如 OpenLineage）或者各家 connector；(5) AI pipeline 入面，embedding、prompt 同 model 版本都應該係 lineage 節點，否則「agent 個答案由邊度嚟」只可以追到一半。[!fact] Knowledge Catalog 提供包括 column-level 嘅 lineage；lineage 屬於 premium 處理，按 DCU-hour 收費，而且 lineage metadata 嘅 storage 唔係免費。', en: 'Hard parts: (1) `SELECT *`, dynamic SQL, UDFs and stored procedures leave column-level parsing incomplete; (2) direct influence (used in the calculation) must be separated from indirect (used only in a `WHERE` or `JOIN` condition) or the graph over-connects; (3) the lineage graph itself grows large and needs a retention period; (4) crossing tools depends on an open standard (OpenLineage, for example) or vendor connectors; (5) in AI pipelines, embeddings, prompts and model versions should be lineage nodes too, or “where did the agent’s answer come from” can only be traced halfway. [!fact] Knowledge Catalog offers lineage including column level; lineage is premium processing billed per DCU-hour, and lineage metadata storage is not free.' },
      },
      money: {
        partner: { zh: '[!conv] 對銀行客人，BCBS 239 同類似嘅監管報告項目係長期、高預算嘅工作；lineage 擷取、補缺口（Excel 同人手步驟）同舉證文件係典型 SI 範圍。', en: '[!conv] For banks, BCBS 239 and similar regulatory-reporting programmes are long-running and well funded; lineage capture, closing the gaps (Excel and manual steps) and evidence packs are typical SI scope.' },
      },
      say: 'Lineage answers two questions: where did this number come from, and what breaks if I change that source. For a bank I would connect it straight to BCBS 239, because proving a risk figure is accurate and complete in practice means showing its path from source system to report.',
      check: {
        q: { zh: '一間銀行準備將來源系統嘅 `currency` column 由三個字母代碼改做數字代碼。data 主管問：「我哋要通知邊個？」邊樣嘢最直接答到？', en: 'A bank plans to change the source column `currency` from three-letter codes to numeric codes. The head of data asks: “Whom do we need to tell?” What answers that most directly?' },
        options: [
          { zh: 'Data catalog 嘅全文搜尋「currency」', en: 'A full-text catalog search for “currency”' },
          { zh: '由 `currency` 開始嘅 column-level downstream lineage，再睇返啲資產嘅負責人', en: 'Column-level downstream lineage from `currency`, then the owners of those assets' },
          { zh: 'Audit 紀錄入面過去一年查過嗰 張 table 嘅所有人', en: 'Everyone in the audit log who queried that table in the past year' },
          { zh: 'Data quality 報告', en: 'The data quality report' },
        ],
        answer: 1,
        explain: { zh: '搜尋會漏咗已經改咗名嘅衍生 column （例如 `amount_hkd`）。audit 紀錄會搵到查過 張 table 但冇用呢個 column 嘅人。只有 column-level lineage 可以沿住 transformation 一路跟到真正受影響嘅 metric 同 agent，再由 catalog 攞到負責人。', en: 'Search misses derived columns with different names (such as `amount_hkd`). The audit log returns people who queried the table without using this column. Only column-level lineage follows the transformations to the metrics and agents really affected; the catalog then gives you their owners.' },
      },
    } },

    { t: 'h', id: 'governance', text: { zh: '三、data governance', en: '3. Data governance' } },
    { t: 'concept', c: {
      id: 'data-governance',
      title: { zh: 'Data governance', en: 'Data governance' },
      en: 'Data governance',
      oneLine: { zh: '一套「邊個負責、邊個可以做咩、點樣證明」嘅規則，加埋自動執行呢啲規則嘅技術。', en: 'The rules for who is accountable, who may do what and how you prove it, plus the technology that enforces them automatically.' },
      plain: {
        zh: 'Governance 有「人」同「機器」兩半。\n\n**人嗰半**：每份 data 有一個 **owner**（業務上負責、有權決定邊個用得）同一個 **[[data-steward|steward]]**（日常維護定義、quality 同分類）。冇 owner 嘅 data，冇人可以批准或者拒絕 access，於是要麼人人都睇到，要麼冇人敢用。\n\n**機器嗰半**，由粗到細：\n\n- **[[data-classification|分類（classification）]]**：先知道咩係敏感。將 column 標記做「公開／內部／機密／個人資料」。可以用 scan 工具自動搵 identity 證號碼、信用卡號碼。\n- **[[rbac|RBAC]]（role-based）**：permission 跟角色。「analyst」可以讀 sales data 集。簡單，但角色會爆炸：香港 analyst、新加坡 analyst、香港高級 analyst……\n- **[[abac|ABAC]]（attribute-based）**：permission 係一條喺 query 時先計嘅規則，用 identity 同 data 嘅屬性。「user 嘅 region 等於 row 嘅 region 先睇得」。一條規則取代幾十個角色。\n- **[[row-level-security|Row-level security]]**：同一 張 table，唔同人見到唔同嘅 row。\n- **[[column-level-security|Column-level security]]**：同一 張 table，某啲 column 某啲人完全睇唔到。\n- **[[data-masking|Masking]]**：睇到個 column，但值被遮咗（只顯示尾四位、hash、或者 NULL）。analyst 可以用嚟 join 同計數，但睇唔到真值。\n- **[[audit-log|Audit]]**：每次 access 同每次改 policy 都有紀錄。\n\n**Data mesh 同 data product（一段講完）**：傳統做法係一個中央 data team 負責所有 data，佢哋變成 bottleneck。[[data-mesh|Data mesh]] 係一個組織模式：由最熟悉 data 嘅業務領域團隊擁有並發佈自己嘅 data，當佢係一件**產品**（有負責人、文件、quality 承諾、access 條款），中央只提供自助 platform 同統一嘅 governance 規則。佢係組織設計，唔係一件買得到嘅產品；細公司通常唔需要。',
        en: 'Governance has a human half and a machine half.\n\n**The human half**: every dataset has an **owner** (accountable in business terms, decides who may use it) and a **[[data-steward|steward]]** (maintains definitions, quality and classification day to day). Data with no owner has nobody to approve or refuse access, so either everyone sees it or nobody dares use it.\n\n**The machine half**, coarse to fine:\n\n- **[[data-classification|Classification]]**: first know what is sensitive. Tag columns as public / internal / confidential / personal data. Scanning tools can find ID numbers and card numbers automatically.\n- **[[rbac|RBAC]] (role-based)**: permissions follow a role. “Analysts” may read the sales dataset. Simple, but roles multiply: HK analyst, SG analyst, senior HK analyst…\n- **[[abac|ABAC]] (attribute-based)**: permission is a rule evaluated at query time from attributes of the identity and the data. “Visible only if the user’s region equals the row’s region.” One rule replaces dozens of roles.\n- **[[row-level-security|Row-level security]]**: one table, different rows for different people.\n- **[[column-level-security|Column-level security]]**: one table, some columns entirely invisible to some people.\n- **[[data-masking|Masking]]**: the column is visible but its values are obscured (last four characters, a hash, or NULL). Analysts can still join and count on it without seeing real values.\n- **[[audit-log|Audit]]**: every access and every policy change is recorded.\n\n**Data mesh and data products, in one paragraph**: traditionally one central data team owns all data and becomes the bottleneck. [[data-mesh|Data mesh]] is an organisational model: the business domain that knows the data best owns and publishes it as a **product** (with an owner, documentation, quality commitments and access terms), while the centre provides a self-service platform and common governance rules. It is organisational design, not something you can buy, and small companies rarely need it.',
      },
      analogy: {
        zh: '一間銀行大廈。門口保安睇員工證（identity 驗證）；員工證決定你上得邊層（RBAC）；金庫要兩個人同時在場先開得（職責分離）；櫃員見到客人戶口但睇唔到完整信用卡號（masking）；所有門都有出入紀錄（audit）。\n\n比喻唔準嘅地方：大廈嘅門係固定嘅。data 每日有新表、新 column、新衍生版本，policy 一定要可以**跟住 data 走**（透過分類標籤同 lineage 自動繼承），而唔係逐道門設定。',
        en: 'A bank building. Security at the door checks your badge (authentication); the badge decides which floors you reach (RBAC); the vault needs two people present (segregation of duties); a teller sees the customer’s account but not the full card number (masking); every door logs entries (audit).\n\nWhere the analogy breaks: a building’s doors are fixed. Data gains new tables, columns and derived copies every day, so policy must **travel with the data** (inherited automatically through classification tags and lineage) instead of being set door by door.',
      },
      bridge: {
        zh: '你設計過 API permission：OAuth scope（`payments:read`、`payments:write`）就係 RBAC，token 帶住一組預先定義嘅 permission。「user 只可以讀自己 `account_id` 嘅 transaction」呢條 middleware 檢查就係 ABAC 加 row-level security。分別在於：API 嘅 permission 檢查寫喺你嘅 app code 入面；data platform 嘅 user 直接寫 SQL，冇 app 層幫你擋，所以 policy 一定要由 database engine 自己執行。',
        en: 'You have designed API permissions: OAuth scopes (`payments:read`, `payments:write`) are RBAC, a token carrying a predefined set of rights. The middleware check “a user may only read transactions for their own `account_id`” is ABAC plus row-level security. The difference: API checks live in your application code; on a data platform users write SQL directly with no application layer in between, so the database engine itself must enforce policy.',
      },
      widget: 'foundations/accesscontrol',
      example: {
        zh: '[!illus] 一間 region 銀行將香港同新加坡嘅客戶 data 放喺同一個 data warehouse，方便集團報告。一開始用最簡單嘅做法：analyst 角色可以讀成張 `customers` 表。三個月後內部 audit 發現新加坡 analyst 可以睇到香港客人嘅 identity 證號碼。補救方法唔係拆成兩 張 table （集團報告會好難做），而係三條 policy：row-level 按地區 filter、identity 證同電郵做 masking、風險評級 column 用 policy tag 只開放俾風險部。喺上面個 simulator 逐個開關，睇下每條 policy 擋住咩。',
        en: '[!illus] A regional bank puts Hong Kong and Singapore customer data in one warehouse for group reporting. It starts with the simplest approach: the analyst role can read the whole `customers` table. Three months later internal audit finds that Singapore analysts can read Hong Kong customers’ ID numbers. The remedy is not two tables (group reporting would become painful) but three policies: a row-level filter by region, masking on ID number and email, and a policy tag restricting the risk rating column to the risk team. Toggle each one in the widget above to see what it blocks.',
      },
      why: {
        zh: '冇 governance 嘅 data platform 有兩種死法：鎖死（compliance 部乜都唔批，data 冇人用得）或者失控（人人都睇到所有嘢，直到出事）。細 granularity policy 令你可以開放多啲 data 俾多啲人，而每個人只見到佢應該見嘅部分。對 AI 嚟講呢點更關鍵：agent 一秒可以查幾百次，一個 permission 過大嘅 agent 就係一個自動化嘅 data 外洩工具。',
        en: 'An ungoverned data platform dies in one of two ways: locked down (compliance approves nothing and nobody can use the data) or out of control (everyone sees everything until something goes wrong). Fine-grained policy lets you open more data to more people while each sees only their share. This matters even more for AI: an agent can issue hundreds of queries a second, and an over-privileged agent is an automated data-leak tool.',
      },
      relates: [
        { label: { zh: 'Catalog 同分類', en: 'Catalog and classification' }, note: { zh: 'Policy 綁喺分類標籤度，標籤存喺 catalog：冇 catalog 就冇得做「凡係個人資料都 masking」。', en: 'Policies bind to classification tags and tags live in the catalog: without a catalog there is no “mask everything tagged personal data”.' } },
        { label: { zh: 'Data sovereignty （下一節）', en: 'Data sovereignty (next section)' }, note: { zh: 'Access control 管「公司入面邊個」；sovereignty 管「邊個國家同雲 vendor」。', en: 'Access control governs who inside the company; sovereignty governs which country and what the cloud provider can reach.' } },
        { label: { zh: 'Module 3：BigQuery permission governance', en: 'Module 3: BigQuery access governance' }, note: { zh: '你會喺嗰度見到 row access policy、policy tag 同 dynamic masking 嘅實際做法。', en: 'There you will see row access policies, policy tags and dynamic masking in practice.' }, href: '/gcp/bigquery/lakehouse-ai/' },
      ],
      misconceptions: [
        { wrong: { zh: 'Governance 即係限制，會拖慢業務。', en: 'Governance means restriction and slows the business down.' }, right: { zh: '做得好嘅 governance 係加速：因為可以細 granularity 控制，compliance 部先肯批准開放 data。冇細 granularity 控制，答案只會係「唔得」。', en: 'Done well it accelerates: compliance will approve opening data precisely because control is fine-grained. Without that, the only answer available is “no”.' } },
        { wrong: { zh: '用 view 或者喺 BI 工具入面 filter，就等於做咗 row-level security。', en: 'Filtering in a view or in the BI tool is row-level security.' }, right: { zh: '只要 user 仲有底層表嘅讀 permission，佢繞過個 view 或者換個工具就睇晒。policy 要喺 storage data 嘅 engine 執行，並且收返底層表嘅直接 permission。', en: 'As long as the user can read the underlying table, bypassing the view or using another tool reveals everything. Policy must be enforced in the engine that stores the data, with direct access to the base table removed.' } },
        { wrong: { zh: 'Agent 用一個 service account 行就得，方便啲。', en: 'Running the agent as one service account is fine and simpler.' }, right: { zh: '咁樣所有 user 經 agent 都得到 service account 嘅 permission，row-level 同 masking 全部失效。Agent 應該用提問者嘅 identity query，或者將 user 屬性傳落去 policy 度。', en: 'Then every user gets the service account’s rights through the agent, and row-level security and masking are void. The agent should query as the person asking, or pass that person’s attributes down to the policy.' } },
      ],
      levels: {
        l100: { zh: 'Data governance 即係：每份 data 有人負責，每個人只見到佢應該見嘅，而且事後查得返邊個睇過咩。', en: 'Data governance means every dataset has an accountable owner, each person sees only what they should, and you can later show who looked at what.' },
        l200: { zh: '設計次序：先分類（咩係敏感）→ 定 owner → 揀 model （RBAC 做粗 granularity 嘅 data 集 permission，ABAC 做 row 同 column）→ 用 masking 取代「唔俾睇」（保留分析價值）→ 開 audit。原則係最小 permission （least privilege）同「policy 寫一次，跟標籤自動套用」。trade-off：policy 越細，query 時嘅 compute 同管理複雜度越高；row-level filter 亦會影響某啲 query 優化。', en: 'Design order: classify (what is sensitive) → assign owners → choose the model (RBAC for coarse dataset rights, ABAC for rows and columns) → prefer masking to denial (it keeps analytical value) → switch on audit. The principles are least privilege and “write the policy once, apply it by tag”. Trade-off: finer policy means more query-time work and more to administer, and row-level filters can interfere with some query optimisations.' },
        l300: { zh: '失敗模式：(1) **推斷攻擊**：遮咗薪金，但俾人 `GROUP BY` 到得一個人嘅組別，就等於冇遮；aggregation query 要有最小人數門檻。(2) **Masking 種類要啱用途**：hash 保留 join 能力但低熵嘅值（例如電話號碼）可以被暴力還原；tokenisation 可逆但要管 token 庫；NULL 最 security 但冇分析價值。(3) **衍生 data 逃出 policy**：有人 `CREATE TABLE AS SELECT` 咗一份冇標籤嘅 replica；要靠 lineage 傳播標籤同限制匯出。(4) **Break-glass**：緊急 access 要有時限、要審批、要留紀錄。(5) **ABAC 嘅屬性來源**：user 屬性係由 identity 系統嚟，嗰邊錯咗（離職未刪、調職未改） policy 就錯。[!fact] BigQuery 提供 column-level 同 row-level access control 同 data masking；[!assume] 具體係 row access policy、掛喺 policy tag 嘅 masking rule，呢部分研究冇即日核實到語法細節。', en: 'Failure modes: (1) **inference attacks**: salary is masked, but a `GROUP BY` that isolates a group of one reveals it anyway; aggregates need a minimum group size. (2) **The masking type must fit the use**: a hash preserves joins but low-entropy values (phone numbers) can be brute-forced; tokenisation is reversible but the token vault must be guarded; NULL is safest and analytically useless. (3) **Derived data escaping policy**: someone runs `CREATE TABLE AS SELECT` and makes an untagged copy; lineage-based tag propagation and export restrictions are the defence. (4) **Break-glass**: emergency access must be time-limited, approved and logged. (5) **Where ABAC attributes come from**: they come from the identity system, and if that is wrong (leavers not removed, movers not updated) the policy is wrong. [!fact] BigQuery provides column- and row-level access control and data masking; [!assume] specifically row access policies and masking rules bound to policy tags, whose syntax details the research did not verify on the day.' },
      },
      money: {
        google: { zh: '[!fact] 細 granularity governance 係版本分級嘅賣點之一：BigQuery 嘅 row／column security 同 masking 喺 Standard edition 冇，要 Enterprise 或以上（或者 on-demand）先有。[!assume] 所以「客人需要 column-level security」可以係升級 edition 嘅理由。', en: '[!fact] Fine-grained governance is one of the edition differentiators: BigQuery row and column security and masking are absent from the Standard edition and need Enterprise or above (or on-demand). [!assume] So “the customer needs column-level security” can be a reason to move up an edition.' },
        partner: { zh: '[!conv] 分類、permission model 設計、同現有 identity 系統整合、以及俾 audit 睇嘅舉證，係受監管行業每個 data platform 項目都有嘅工作包。', en: '[!conv] Classification, access-model design, integration with the existing identity system and audit evidence form a work package in every data platform project for a regulated customer.' },
      },
      say: 'I describe governance as what lets you say yes. With row-level filters, masking and policy tags enforced in the engine, compliance can approve opening one shared table to three teams, because each team only sees its own slice. And the agent must run with the caller’s identity, otherwise all of that is bypassed.',
      check: {
        q: { zh: '客人想俾 500 個前線員工用一個 AI agent 查客戶 data。開發團隊建議 agent 用一個有全表讀 permission 嘅 service account，「快啲 go-live」。最大嘅問題係？', en: 'A customer wants 500 front-line staff to query customer data through an AI agent. The developers propose that the agent run as a service account with full read access to the table, “to launch faster”. The main problem?' },
        options: [
          { zh: 'Service account 嘅 query 會慢啲', en: 'Queries from a service account are slower' },
          { zh: '所有 row-level 同 masking policy 都係按 service account 計，500 個人實際上得到全表 access，而 audit 只見到一個 identity', en: 'All row-level and masking policies evaluate against the service account, so 500 people effectively get full-table access and the audit log shows a single identity' },
          { zh: 'Service account 唔可以用嚟查 data warehouse', en: 'A service account cannot query a warehouse' },
          { zh: '冇問題，agent 會自己判斷邊個睇得咩', en: 'No problem: the agent will judge for itself who may see what' },
        ],
        answer: 1,
        explain: { zh: 'Policy 係對「發出 query 嘅 identity」執行。用共用 service account，等於將最高 permission 經聊天介面派俾所有人，而且事後查唔到邊個問過咩。唔可以靠 prompt 叫 model「唔好講敏感資料」：prompt 係 request，唔係 access control。', en: 'Policy is enforced against the identity that issues the query. A shared service account hands the highest privilege to everyone through a chat box, and afterwards you cannot tell who asked what. Telling the model in the prompt “do not reveal sensitive data” does not help: a prompt is a request, not an access control.' },
      },
    } },

    { t: 'h', id: 'sovereignty', text: { zh: '四、data sovereignty', en: '4. Data sovereignty' } },
    { t: 'concept', c: {
      id: 'data-sovereignty',
      title: { zh: 'Data sovereignty', en: 'Data sovereignty' },
      en: 'Data sovereignty',
      oneLine: { zh: 'Data 放喺邊只係第一條問題；真正嘅問題係邊個有能力攞到佢、根據邊個國家嘅法律。', en: 'Where the data sits is only the first question; the real ones are who is able to reach it, and under which country’s law.' },
      plain: {
        zh: '三個成日被撈亂嘅詞：\n\n- **[[data-residency|Data residency]]（駐留）**：data**實際 storage 同處理嘅地理位置**。「我哋嘅 data 喺香港 region。」呢個係一個技術同 contract 事實。\n- **[[data-sovereignty|Data sovereignty]]（sovereignty）**：data**受邊個司法管轄區嘅法律同機關管轄**。data 喺香港，但營運嘅雲 vendor 係美國公司，美國法院可唔可以要求佢交出？vendor 嘅工程師可唔可以由海外登入睇到？Residency 係 sovereignty 嘅必要條件，但唔係充分條件。\n- **[[data-localisation|Data localisation]]（本地化）**：一條**法律要求**，規定某類 data （或者至少一份 replica）一定要留喺境內，有時仲限制出境傳輸。\n\n所以要問四條問題，而唔係一條：(1) data 同 backup 放喺邊？(2) **處理**喺邊度發生（包括 AI model inference、支援人員 access、日誌）？(3) 邊個營運呢個 platform、佢嘅員工受邊國法律管？(4) **encryption 密鑰喺邊個手？**\n\n第四條係技術上最有力嘅槓桿。data 喺雲上一定係 encryption 咗，分別在於條 key：\n\n- **vendor 管理**：預設。vendor 技術上解得開。\n- **[[cmek|客戶管理密鑰（CMEK）]]**：key 喺 vendor 嘅密鑰服務入面，但由你控制輪換同銷毀。你可以隨時令 data 變成讀唔到。\n- **外部密鑰**：key 放喺雲 vendor**以外**（你自己或者第三方嘅系統），vendor 每次用都要問你攞，你可以拒絕。\n\n再上一級就唔係密鑰，而係營運者：由本地 partner 營運嘅 sovereignty 雲，或者完全離線、放喺你自己機房嘅版本。越 sovereignty，功能越少、越貴、新功能越遲到。',
        en: 'Three words that are constantly confused:\n\n- **[[data-residency|Data residency]]**: the **geographic location where data is physically stored and processed**. “Our data is in the Hong Kong region.” A technical and contractual fact.\n- **[[data-sovereignty|Data sovereignty]]**: **which jurisdiction’s laws and authorities have power over the data**. The data is in Hong Kong, but the cloud provider is a US company: can a US court compel it to hand the data over? Can the provider’s engineers reach it from overseas? Residency is necessary for sovereignty but not sufficient.\n- **[[data-localisation|Data localisation]]**: a **legal requirement** that certain data (or at least a copy) must stay in-country, sometimes with limits on transfers out.\n\nSo there are four questions, not one: (1) where do the data and its backups sit? (2) Where does **processing** happen (including AI model inference, support staff access, logs)? (3) Who operates the platform, and whose law binds their staff? (4) **Who holds the encryption keys?**\n\nThe fourth is the strongest technical lever. Cloud data is always encrypted; what differs is the key:\n\n- **Provider-managed**: the default. The provider is technically able to decrypt.\n- **[[cmek|Customer-managed keys (CMEK)]]**: the key lives in the provider’s key service but you control rotation and destruction, so you can make the data unreadable at any time.\n- **External keys**: the key is held **outside** the cloud provider (in your own or a third party’s system); the provider must ask for it on every use and you can refuse.\n\nOne step further it is no longer about keys but about the operator: a sovereign cloud run by a local partner, or a fully disconnected version in your own data centre. The more sovereign, the fewer features, the higher the cost and the later new capabilities arrive.',
      },
      analogy: {
        zh: '銀行保管箱。Residency：個箱喺中環定係新加坡。Sovereignty：邊個國家嘅法院可以命令銀行開箱。密鑰控制：條鎖匙喺銀行度（佢開得），定係得你有（銀行被命令都開唔到，只可以交個鎖住嘅箱出嚟）。\n\n比喻唔準嘅地方：保管箱入面嘅嘢唔使「處理」。雲上嘅 data 要被 query、被 model 讀，嗰一刻佢喺 memory 入面係解密咗嘅。所以「處理喺邊度發生」同「靜態 storage 喺邊」同樣重要，而呢點最多人漏咗。',
        en: 'A bank safe-deposit box. Residency: is the box in Central or in Singapore. Sovereignty: which country’s court can order the bank to open it. Key control: does the bank hold a key (it can open the box), or only you (even under an order, the bank can only hand over a locked box).\n\nWhere the analogy breaks: the contents of a box are never “processed”. Cloud data is queried and read by models, and at that moment it is decrypted in memory. So where processing happens matters as much as where the data rests, and that is the point most people miss.',
      },
      bridge: {
        zh: '你做 OpenAI partner 業務時一定答過客人：「我哋嘅 prompt 會去邊？會唔會用嚟 training？邊個睇到？」嗰三條就係 AI 版嘅 sovereignty 問題。data platform 將同一套問題擴大到客人**所有**data，而且由 regulator 正式咁問。你已經識點樣答呢類問題：唔係講「放心」，而係逐項講清楚 storage 位置、處理位置、access 路徑同 contract 條款。',
        en: 'Running an OpenAI partner business you certainly fielded: “Where do our prompts go? Are they used for training? Who can see them?” Those three are the AI version of the sovereignty question. A data platform widens the same questions to **all** of the customer’s data, asked formally by a regulator. You already know how to answer this kind of question: not with reassurance, but item by item on storage location, processing location, access paths and contract terms.',
      },
      flow: {
        title: { zh: 'Sovereignty 嘅光譜：控制越多，功能越少、成本越高', en: 'The sovereignty spectrum: more control, fewer features, higher cost' },
        cols: [
          { label: { zh: '1 · 揀地區', en: '1 · Pick a region' }, nodes: [{ id: 's1', label: { zh: '境內 region', en: 'In-country region' }, sub: { zh: '只解決 residency', en: 'residency only' }, kind: 'store', note: { zh: 'Data 同 backup 留喺指定地區。vendor 管理密鑰，vendor 員工喺有理由時可以 access。大部分商業客人停喺呢度。', en: 'Data and backups stay in the chosen region. The provider manages keys and its staff may access with justification. Most commercial customers stop here.' } }] },
          { label: { zh: '2 · 自己管 key', en: '2 · Own the keys' }, nodes: [{ id: 's2', label: 'CMEK', sub: { zh: '你控制輪換同銷毀', en: 'you rotate and destroy' }, kind: 'gov', note: { zh: 'Key 喺 vendor 嘅密鑰服務，但生命週期由你話事。銷毀 key = data 永久讀唔到（crypto-shredding）。', en: 'The key lives in the provider’s key service but you control its lifecycle. Destroying the key makes the data permanently unreadable (crypto-shredding).' } }] },
          { label: { zh: '3 · 邊界同外部 key', en: '3 · Boundary and external keys' }, nodes: [{ id: 's3', label: { zh: 'Data 邊界', en: 'Data boundary' }, sub: { zh: '外部 key、access 要批准', en: 'external keys, access approval' }, kind: 'gov', note: { zh: '用軟件強制 data、處理同支援人員都留喺指定邊界；key 放喺雲以外，每次使用附帶理由，可以拒絕；vendor 員工 access 要你批准並留紀錄。仍然係公有雲。你會喺 Module 2 見到呢層叫 Assured Workloads／Data Boundary，加 Cloud EKM 同 Key Access Justifications。', en: 'Software enforces that data, processing and support staff stay inside a defined boundary; keys sit outside the cloud, each use carries a reason and can be refused; provider staff access needs your approval and is logged. Still public cloud. In Module 2 you will meet this as Assured Workloads / Data Boundary with Cloud EKM and Key Access Justifications.' } }] },
          { label: { zh: '4 · 本地營運者', en: '4 · Local operator' }, nodes: [{ id: 's4', label: { zh: 'Partner 營運 sovereignty 雲', en: 'Partner-run cloud' }, sub: { zh: '本地公司、本地法律', en: 'local firm, local law' }, kind: 'app', note: { zh: '獨立嘅基建，由受本地法律管轄嘅 partner 公司營運，雲 vendor 冇日常 access。解決「外國法院命令」呢個問題。功能少啲、遲啲。', en: 'Separate infrastructure operated by a partner company under local law; the cloud provider has no day-to-day access. This addresses the foreign court order problem. Fewer features, arriving later.' } }] },
          { label: { zh: '5 · 完全離線', en: '5 · Disconnected' }, nodes: [{ id: 's5', label: { zh: '自己機房、air-gapped', en: 'On-prem, air-gapped' }, sub: { zh: '國防、最高機密', en: 'defence, top secret' }, kind: 'neutral', note: { zh: '雲 vendor 嘅軟件行喺你自己嘅機房，可以完全唔連互聯網。控制最大；彈性、規模同新功能最少。', en: 'The provider’s software runs in your own data centre, possibly with no internet link. Maximum control; least elasticity, scale and new features.' } }] },
        ],
        edges: [{ from: 's1', to: 's2' }, { from: 's2', to: 's3' }, { from: 's3', to: 's4' }, { from: 's4', to: 's5' }],
        caption: { zh: '撳每一級睇佢解決咩、解決唔到咩。sales 上最常見嘅錯誤係一開口就推第 4、5 級：大部分監管要求喺第 1 至 3 級已經滿足。', en: 'Click each level to see what it solves and what it does not. The commonest sales mistake is leading with levels 4 and 5: most regulatory requirements are met at levels 1 to 3.' },
      },
      example: {
        zh: '[!illus] 一間香港虛擬銀行想用美國雲 vendor 嘅 AI 服務分析客戶投訴。compliance 部問四條：(1) 錄音同文字稿存喺邊？香港 region。(2) model inference 喺邊度行？如果嗰個 model 只喺美國或者新加坡提供，data 就離開咗香港，就算 storage 冇郁過。(3) vendor 嘅支援工程師睇唔睇到？要睇有冇 access 批准同紀錄。(4) 條 key 邊個揸？最後方案：storage 同 inference 都限制喺有提供嗰個 model 嘅區內地區，用客戶管理密鑰，開 access 透明紀錄，並向 regulator 提交外判風險評估。第 (2) 條係成個項目差啲漏咗嘅一條。',
        en: '[!illus] A Hong Kong virtual bank wants to analyse customer complaints with a US cloud provider’s AI service. Compliance asks four things: (1) where are the recordings and transcripts stored? The Hong Kong region. (2) Where does model inference run? If that model is only served from the US or Singapore, the data leaves Hong Kong even though storage never moved. (3) Can the provider’s support engineers see it? That depends on access approval and logging. (4) Who holds the key? Final design: storage and inference both restricted to in-region locations where the model is offered, customer-managed keys, access transparency logs on, and an outsourcing risk assessment filed with the regulator. Question (2) is the one the project nearly missed.',
      },
      why: {
        zh: '喺亞太區，呢個往往係受監管行業同政府客人「可唔可以上雲」嘅前提，唔係加分項。佢亦係雲 vendor 之間真正嘅差異化戰場：邊度有境內 region、邊個有本地 partner 營運嘅方案、AI model 喺邊啲地區可以做境內 inference。',
        en: 'In Asia-Pacific this is often the precondition for whether a regulated or public-sector customer can use cloud at all, not a bonus. It is also a real field of competition between providers: who has an in-country region, who has a locally operated option, and in which regions AI models can run inference in-country.',
      },
      relates: [
        { label: { zh: 'Replication （上一章）', en: 'Replication (previous chapter)' }, note: { zh: '多區 replication 會將 replica 放喺其他國家。high availability 同 data residency 可以直接衝突，要揀留喺一國之內嘅配置。', en: 'Multi-region replication places copies in other countries. High availability and residency can conflict directly; choose a configuration that stays inside one country.' }, href: '/gcp/foundations/distributed/' },
        { label: { zh: 'Access control', en: 'Access control' }, note: { zh: 'Governance 管公司入面嘅人；sovereignty 管公司以外嘅人（vendor、外國機關）。', en: 'Governance covers people inside the company; sovereignty covers those outside it (the provider, foreign authorities).' } },
        { label: { zh: 'Module 5：AI governance', en: 'Module 5: AI governance' }, note: { zh: 'Model inference 地點同 training data 使用條款，係 AI 時代嘅 sovereignty 問題。', en: 'Where inference runs and how training data may be used are the sovereignty questions of the AI era.' }, href: '/gcp/ai/governance/' },
      ],
      misconceptions: [
        { wrong: { zh: 'Data 放喺香港 region，就符合晒 data sovereignty 要求。', en: 'Data in the Hong Kong region means sovereignty requirements are met.' }, right: { zh: '嗰個只係 residency。仲要問處理喺邊發生、邊個營運、佢受邊國法律管、key 喺邊個手。[!conv] 業界最常引用嘅顧慮係：美國法律（例如 CLOUD Act）可以要求美國公司交出佢控制嘅 data，唔理 data 實際放喺邊。', en: 'That is only residency. You must still ask where processing happens, who operates the platform, whose law binds them and who holds the keys. [!conv] The concern most often cited is that US law (the CLOUD Act, for example) can require a US company to produce data it controls regardless of where the data physically sits.' } },
        { wrong: { zh: 'Regulator 唔准銀行用公有雲。', en: 'Regulators forbid banks from using public cloud.' }, right: { zh: '[!conv] 亞太主要 regulator 嘅共同做法唔係禁止，而係要求：風險評估、通知或者審批、audit 同 access 權、退出計劃，以及某啲市場對某啲 data 要求境內處理。講「監管唔准」通常係冇睇過條文。', en: '[!conv] The common approach among major APAC regulators is not a ban but requirements: risk assessment, notification or approval, audit and access rights, exit plans and, in some markets, in-country processing for some data. “The regulator does not allow it” usually means nobody read the text.' } },
        { wrong: { zh: 'Encryption 咗就解決晒。', en: 'Encryption solves it.' }, right: { zh: 'Encryption 只喺「你控制條 key」嘅時候先有 sovereignty 意義。vendor 管理嘅 key，vendor 解得開。而且 data 喺處理嗰刻係解密咗嘅，除非用機密 compute （confidential computing）。', en: 'Encryption carries sovereignty value only when you control the key. With provider-managed keys the provider can decrypt. And data is decrypted while being processed, unless confidential computing is used.' } },
      ],
      levels: {
        l100: { zh: '問題唔只係「data 喺邊個國家」，仲有「邊個攞得到，根據邊個國家嘅法律」。答案通常係一個組合：境內地區、自己管密鑰、同埋清楚嘅 contract。', en: 'The question is not only “which country is the data in” but “who can get it, under which country’s law”. The answer is usually a combination: an in-country region, keys you control, and a clear contract.' },
        l200: { zh: '用四條問題做框架：storage 位置、處理位置、營運者同適用法律、密鑰控制。然後將客人嘅要求對應去上面光譜嘅五級，揀滿足要求嘅**最低**一級，因為每升一級都要付出功能、成本同上市時間。特別留意三個容易漏嘅位：backup 同災難恢復地點、支援人員 access、同埋 AI inference 地點。', en: 'Frame it with four questions: storage location, processing location, operator and governing law, key control. Then map the customer’s requirement to the five-level spectrum above and choose the **lowest** level that satisfies it, because each step up costs features, money and time to market. Watch three easily missed points: backup and disaster recovery location, support staff access, and AI inference location.' },
        l300: { zh: '(1) **Metadata 都係 data**：資源名、日誌、bill 紀錄、遙測可能唔跟住 data 留喺境內。(2) **外部 key 嘅代價**：key 系統停機，你成個 platform 就讀唔到 data；availability 變咗由你自己負責。(3) **high availability 對駐留**：五個 9 通常要跨區，而跨區可能即係跨國；要揀同一國家入面嘅雙區配置，或者接受較低嘅 SLA。(4) **法律衝突冇技術解法**：兩個司法管轄區提出互相矛盾嘅要求時，只有「vendor 技術上攞唔到」（外部 key、partner 營運）先係有效防線。(5) **sovereignty 方案嘅功能差距**要逐項核對，尤其係最新嘅 AI model。[!fact] Google 嘅 sovereignty 組合分三層：Data Boundary（公有雲上嘅軟件控制，連 EKM 同 Key Access Justifications）、Google Cloud Dedicated（partner 營運，例如法國由 Thales 嘅 S3NS 營運）、Google Distributed Cloud（客戶機房，可以 air-gapped）。[!fact] Assured Workloads 嘅地區 data 邊界包括香港、新加坡、印尼、日本、南韓、台灣、印度同澳洲等。', en: '(1) **Metadata is data too**: resource names, logs, billing records and telemetry may not stay in-country with the data. (2) **The cost of external keys**: if your key system is down, your whole platform cannot read its data; availability becomes your responsibility. (3) **High availability against residency**: five nines usually needs multiple regions, which may mean multiple countries; choose a dual-region configuration inside one country or accept a lower SLA. (4) **Conflicts of law have no technical fix**: when two jurisdictions make contradictory demands, only “the provider is technically unable to comply” (external keys, partner operation) is an effective defence. (5) **Feature gaps in sovereign offerings** must be checked item by item, especially for the newest AI models. [!fact] Google’s sovereign portfolio has three tiers: Data Boundary (software controls on public cloud, with EKM and Key Access Justifications), Google Cloud Dedicated (partner-operated; in France run by Thales’s S3NS) and Google Distributed Cloud (customer premises, optionally air-gapped). [!fact] Assured Workloads regional data boundaries include Hong Kong, Singapore, Indonesia, Japan, South Korea, Taiwan, India and Australia among others.' },
      },
      money: {
        google: { zh: '[!assume] sovereignty 功能通常綁定較高嘅產品版本同額外服務（密鑰管理、受管控環境），而且有境內 region 係入場券：冇嘅話，嗰個市場嘅受監管客人根本傾唔到。', en: '[!assume] Sovereignty features are usually tied to higher product editions and extra services (key management, controlled environments), and an in-country region is the entry ticket: without one, regulated customers in that market are out of reach.' },
        partner: { zh: '[!conv] 監管對應（將條文逐條對應去技術控制）、外判風險評估文件、退出計劃同演練，係本地 SI 相對全球 GSI 有優勢嘅工作，因為要熟本地 regulator。[!fact] partner 營運嘅 sovereignty 雲模式本身亦係一個 partner 業務。', en: '[!conv] Regulatory mapping (clause by clause onto technical controls), outsourcing risk assessments, exit plans and drills are where a local SI has an edge over a global GSI, because they depend on knowing the local regulator. [!fact] The partner-operated sovereign cloud model is itself a partner business.' },
      },
      say: 'I separate three things customers tend to merge. Residency is where the data sits. Sovereignty is whose law can reach it. Localisation is a legal obligation to keep it in-country. Then I ask four questions: where is it stored, where is it processed, including AI inference, who operates the platform, and who holds the keys.',
      check: {
        q: { zh: '一間印尼銀行話：「我哋已經揀咗雅加達 region，所以 data sovereignty 搞掂。」你應該追問邊一條，先最有可能搵到漏洞？', en: 'An Indonesian bank says: “We chose the Jakarta region, so data sovereignty is done.” Which follow-up question is most likely to expose a gap?' },
        options: [
          { zh: '「你哋嘅 data 量有幾大？」', en: '“How large is your data volume?”' },
          { zh: '「你哋計劃用嘅 AI model 同災難恢復 replica，處理同 storage 喺邊度發生？條 encryption key 邊個控制？」', en: '“Where do the AI models you plan to use and your disaster recovery copy process and store data, and who controls the encryption keys?”' },
          { zh: '「你哋用緊邊個牌子嘅 BI 工具？」', en: '“Which BI tool brand do you use?”' },
          { zh: '「雅加達 region 有幾多個 zone？」', en: '“How many zones does the Jakarta region have?”' },
        ],
        answer: 1,
        explain: { zh: '揀 region 只答咗靜態 storage。最常見嘅漏洞係：DR replica 放咗喺另一個國家、AI inference 喺境外行、同埋 key 由 vendor 管理。呢三樣都可以令「data 喺境內」呢句說話喺監管面前企唔住。', en: 'Choosing a region answers only storage at rest. The commonest gaps are a DR copy in another country, AI inference running abroad, and provider-managed keys. Any of the three can make “the data is in-country” fail in front of a regulator.' },
      },
    } },

    { t: 'matrix', m: {
      title: { zh: '亞太金融監管：每個市場一行', en: 'APAC financial regulators: one line per market' },
      cols: [{ zh: '市場', en: 'Market' }, { zh: '主要規則', en: 'Main rules' }, { zh: '對雲同 data 嘅意思', en: 'What it means for cloud and data' }, { zh: '可信度', en: 'Confidence' }],
      rows: [
        { head: { zh: '新加坡（MAS）', en: 'Singapore (MAS)' }, cells: [{ zh: 'Notice 658 同 Guidelines on Outsourcing (Banks)，2023 年 12 月 11 日發表，2024 年 12 月 11 日生效', en: 'Notice 658 and the Guidelines on Outsourcing (Banks), published 11 December 2023, effective 11 December 2024' }, { zh: '外判（包括雲）要做盡職審查、保留 audit 同 access 權、管理集中風險', en: 'Outsourcing (cloud included) needs due diligence, retained audit and access rights, and management of concentration risk' }, { zh: '[!fact] 研究當日已核實 MAS 網頁', en: '[!fact] Verified on the MAS site on the research date' }] },
        { head: { zh: '香港（HKMA）', en: 'Hong Kong (HKMA)' }, cells: [{ zh: '據報 2026 年 1 月 8 日發出新嘅 Practice Guide on Cloud Adoption，取代 2022 年指引；配合 SPM 嘅 SA-2（外判）、OR-2（營運韌性）同 TM-G-1', en: 'Reportedly a new Practice Guide on Cloud Adoption issued 8 January 2026, superseding the 2022 guidance; read with SPM modules SA-2 (Outsourcing), OR-2 (Operational Resilience) and TM-G-1' }, { zh: '雲上紀錄管理、韌性設計、退出測試', en: 'Cloud record management, resilience by design, exit testing' }, { zh: '[!assume] 只有二手來源，引用前要核對原文', en: '[!assume] Secondary source only; check the original before quoting' }] },
        { head: { zh: '印尼（OJK／PDP）', en: 'Indonesia (OJK / PDP)' }, cells: [{ zh: 'POJK 11/2022；個人資料保護法 UU 27/2022 及其實施規例', en: 'POJK 11/2022; the Personal Data Protection Law (UU 27/2022) and its implementing regulation' }, { zh: '據報商業銀行將 data 中心或者處理放喺境外，要先得 OJK 批准', en: 'Reportedly a commercial bank needs OJK approval before placing a data centre or processing offshore' }, { zh: '[!assume] 只有二手來源', en: '[!assume] Secondary source only' }] },
        { head: { zh: '越南', en: 'Vietnam' }, cells: [{ zh: 'Data 法（據報 2025 年 7 月 1 日生效）、個人資料保護法（據報 2026 年 1 月 1 日生效）、network security 法下嘅 Decree 53/2022 本地化規則', en: 'The Data Law (reportedly effective 1 July 2025), the Personal Data Protection Law (reportedly effective 1 January 2026), and the localisation rules of Decree 53/2022 under the Cybersecurity Law' }, { zh: '跨境傳輸要做影響評估並向公安部提交；有本地化要求', en: 'Cross-border transfers need an impact assessment filed with the Ministry of Public Security; localisation requirements apply' }, { zh: '[!assume] 只有二手來源；細節（期限、罰則）唔好直接引用', en: '[!assume] Secondary source only; do not quote details (deadlines, penalties)' }] },
        { head: { zh: '泰國（BOT）', en: 'Thailand (BOT)' }, cells: [{ zh: 'BOT 嘅 IT 風險同第三方管理規則；據報 2025 年 9 月發出 AI 風險管理指引', en: 'BOT rules on IT risk and third-party management; AI risk management guidelines reportedly issued in September 2025' }, { zh: '有銀行公開以 BOT compliance 同 data residency 作為採用曼谷 region 嘅理由', en: 'At least one bank has publicly cited BOT compliance and data residency as reasons for adopting the Bangkok region' }, { zh: '[!assume] 規則細節只有二手來源', en: '[!assume] Rule details from a secondary source only' }] },
        { head: { zh: '馬來西亞（BNM）', en: 'Malaysia (BNM)' }, cells: [{ zh: 'RMiT（Risk Management in Technology） policy 文件，包含雲端要求', en: 'The RMiT (Risk Management in Technology) policy document, which includes cloud requirements' }, { zh: '科技同雲風險管理；最近嘅修訂日期研究未能對清', en: 'Technology and cloud risk management; the research could not reconcile the latest revision dates' }, { zh: '[!assume] 只有二手來源；另外 Google Cloud 喺馬來西亞嘅 region 未確認已經啟用', en: '[!assume] Secondary source only; also, a Google Cloud region in Malaysia is not confirmed live' }] },
      ],
      caption: { zh: '用法：呢 張 table 係幫你喺對話入面知道要問咩，唔係法律意見。同客人傾之前，要對返原文同最新版本。共通點 [!conv]：監管唔係禁止公有雲，而係要求風險評估、通知或者審批、audit 權、退出計劃，以及部分市場嘅境內處理。中國內地嘅跨境 data 規則係另一個大題目，研究 file 冇涵蓋，呢度唔作陳述。', en: 'How to use this: the table tells you what to ask in a conversation; it is not legal advice. Check the original text and current version before a customer meeting. The common thread [!conv]: regulators do not ban public cloud; they require risk assessment, notification or approval, audit rights, exit plans and, in some markets, in-country processing. Mainland China’s cross-border data rules are a major separate topic that the research files do not cover, so nothing is asserted here.' },
    } },

    { t: 'h', id: 'quality', text: { zh: '五、data quality', en: '5. Data quality' } },
    { t: 'concept', c: {
      id: 'data-quality',
      title: { zh: 'Data quality', en: 'Data quality' },
      en: 'Data quality',
      oneLine: { zh: 'Data 適唔適合佢要做嘅用途，而且可以拆成幾個量度得到嘅維度，唔係一種感覺。', en: 'Whether data is fit for the purpose it serves, broken into dimensions you can measure rather than a feeling.' },
      plain: {
        zh: '六個常用維度（[!conv] 唔同框架嘅清單略有出入）：\n\n- **完整性（completeness）**：應該有嘅值有冇？`email` 有幾多係 NULL？\n- **準確性（accuracy）**：值同現實世界啱唔啱？系統話結餘 $215,900，實際係 $251,900。\n- **及時性（timeliness）**：data 夠唔夠新？應該每日更新嘅表已經三日冇郁。\n- **consistency （consistency）**：唔同地方嘅同一個事實有冇矛盾？戶口狀態係「已結束」但結餘唔係零。\n- **唯一性（uniqueness）**：同一個實體有冇重複？同一個客有兩行。\n- **有效性（validity）**：值符唔符合 format 同範圍？`kayan(at)example` 唔係電郵。\n\n點樣管理：\n\n- **規則／expectations**：將上面每一條寫成可以自動行嘅檢查（「`customer_id` 唯一」「NULL 比例 < 1%」），喺 pipeline 入面每次都行。\n- **異常偵測**：有啲問題寫唔出規則。今日嘅行數係平時嘅 40%，冇規則會擋，但統計上好異常。系統學習歷史模式，偏離就報警。\n- **[[data-profiling|Profiling]]**：掃一次 data，攞每個 column 嘅分佈、NULL 比例、最大最細值。係寫規則之前嘅第一步。\n- **[[data-contract|Data contract]]**：data 生產者同使用者之間嘅正式協議：schema、每個 column 嘅意思、quality 門檻、更新頻率、負責人。upstream 改嘢前要守約或者先通知。\n\n**「Garbage in, hallucination out」**：傳統 BI 入面，壞 data 出一個奇怪嘅圖，人會起疑。LLM 唔會起疑：佢會將錯嘅數包裝成流暢、有信心、有解釋嘅段落。而且 agent 唔只係讀，佢會根據個數**採取行動**。所以 quality 檢查嘅結果要寫返入 catalog，等 agent 可以喺答之前睇到「呢 張 table 今日未通過檢查」，然後講出嚟或者拒絕回答。',
        en: 'Six common dimensions ([!conv] lists differ slightly between frameworks):\n\n- **Completeness**: are the values that should be there present? How many `email` values are NULL?\n- **Accuracy**: do values match the real world? The system says a balance of $215,900; it is really $251,900.\n- **Timeliness**: is the data fresh enough? A table that should refresh daily has not moved for three days.\n- **Consistency**: does the same fact agree across places? An account is “closed” but its balance is not zero.\n- **Uniqueness**: is each entity present once? One customer has two rows.\n- **Validity**: do values fit the format and range? `kayan(at)example` is not an email address.\n\nHow it is managed:\n\n- **Rules / expectations**: write each of the above as an automated check (“`customer_id` is unique”, “NULL rate < 1%”) that runs every time in the pipeline.\n- **Anomaly detection**: some problems cannot be written as rules. Today’s row count is 40% of normal; no rule blocks that, but it is statistically odd. The system learns historical patterns and alerts on deviation.\n- **[[data-profiling|Profiling]]**: scan the data once for each column’s distribution, NULL rate, minimum and maximum. The first step before writing rules.\n- **[[data-contract|Data contracts]]**: a formal agreement between a data producer and its consumers: schema, meaning of each field, quality thresholds, refresh frequency, owner. Upstream must honour it or give notice before changing anything.\n\n**“Garbage in, hallucination out”**: in traditional BI, bad data produces an odd chart and a human becomes suspicious. An LLM does not become suspicious: it wraps the wrong number in a fluent, confident, well-explained paragraph. And an agent does not just read; it **acts** on the number. So quality results must be written back to the catalog, letting the agent see “this table failed today’s checks” before answering, and say so or decline.',
      },
      analogy: {
        zh: '食品工廠嘅品質控制。原料入廠要驗（來源檢查），每條生產線有檢測點（pipeline 入面嘅規則），出廠前抽樣（發佈前檢查），而且每批有編號可以回收（lineage）。唔會等客人食完肚痛先知。\n\n比喻唔準嘅地方：食物有客觀嘅 security 標準；data quality 係相對用途而言。同一張有 2% 缺失嘅表，做市場趨勢分析綽綽有餘，做監管報告就唔合格。所以要先問「俾邊個用、用嚟做咩」。',
        en: 'Quality control in a food factory. Ingredients are tested on arrival (source checks), each line has inspection points (rules inside pipelines), samples are taken before shipping (pre-publication checks), and every batch has a number for recalls (lineage). Nobody waits for customers to fall ill.\n\nWhere the analogy breaks: food has objective safety standards; data quality is relative to use. The same table with 2% missing values is ample for marketing trend analysis and unfit for a regulatory return. So the first question is “for whom, to do what”.',
      },
      bridge: {
        zh: '你寫過 unit test 同設過 SLO。data quality 規則就係**data 嘅 unit test**，分別係：code 嘅 test 喺 deployment 前行一次；data 嘅 test 要喺每次有新 data 入嚟時都行，因為 code 冇變，data 都可以變壞。Data contract 就係 data 版嘅 OpenAPI spec 加 SLO：schema 係介面，新鮮度同 quality 門檻係服務水平。你亦見過 eval：RAG 嘅答案 quality 上限係 retrieval 嘅 quality，而 retrieval 嘅上限係源 data 嘅 quality。',
        en: 'You have written unit tests and set SLOs. Data quality rules are **unit tests for data**, with one difference: code tests run once before deployment; data tests must run on every new arrival, because data can go bad while the code stays the same. A data contract is the data version of an OpenAPI spec plus an SLO: the schema is the interface, the freshness and quality thresholds are the service level. You also know evals: a RAG answer is capped by retrieval quality, and retrieval is capped by the quality of the source data.',
      },
      widget: 'foundations/quality',
      example: {
        zh: '[!illus] 一間保險公司嘅 claims agent 用客戶主檔決定賠款過數去邊個戶口。主檔有 3% 重複客戶（同一個人兩個 ID，地址寫法唔同）。Agent 喺回答「呢個客有冇未完成嘅 claims」時只睇到其中一個 ID，答「冇」，於是批咗一宗重複 claims。model 冇錯，SQL 冇錯，錯喺唯一性。修正：主檔加 dedup 規則同唯一性檢查，未通過時 agent 嘅工具回傳「data 未通過 quality 檢查」而唔係 data。',
        en: '[!illus] An insurer’s claims agent uses the customer master to decide which account receives a payout. The master holds 3% duplicate customers (one person, two IDs, addresses written differently). Asked “does this customer have an open claim”, the agent sees only one ID, answers “no”, and a duplicate claim is approved. The model was right and the SQL was right; uniqueness was wrong. The fix: deduplication and a uniqueness check on the master, and when the check fails the agent’s tool returns “data failed quality checks” instead of data.',
      },
      why: {
        zh: '因為 quality 問題嘅成本係沿住 downstream 放大嘅：喺來源修正一行最平，喺 report 發現要追查同重算，去到監管報告或者客人面前先發現就係罰款同聲譽。而家再加上 AI：一個冇人睇嘅錯數，會被 agent 自動放大成幾千個錯嘅決定。',
        en: 'Because the cost of a quality problem grows as it moves downstream: fixing a row at source is cheapest, finding it in a report means investigation and recalculation, and finding it in a regulatory return or in front of a customer means fines and reputation. Now add AI: a wrong number nobody looks at is amplified by an agent into thousands of wrong decisions.',
      },
      relates: [
        { label: { zh: 'Lineage', en: 'Lineage' }, note: { zh: '檢查失敗時，lineage 話你知 downstream 邊啲 report 同 agent 受影響，要暫停邊個。', en: 'When a check fails, lineage tells you which downstream reports and agents are affected and which to pause.' } },
        { label: { zh: 'Catalog', en: 'Catalog' }, note: { zh: 'Quality 分數同最後檢查時間係 metadata，應該同表嘅描述放埋一齊，俾人同 agent 睇到。', en: 'Quality scores and last-check times are metadata and belong next to the table’s description, visible to people and agents.' } },
        { label: { zh: 'Pipeline', en: 'Pipelines' }, note: { zh: '規則喺 pipeline 入面行：唔合格可以攔截（唔寫入）、隔離（放去隔離區）或者只係警告。', en: 'Rules run inside pipelines: a failure can block the write, quarantine the rows, or only warn.' }, href: '/gcp/foundations/pipelines/' },
      ],
      misconceptions: [
        { wrong: { zh: 'Data quality 即係清洗 data。', en: 'Data quality means cleaning data.' }, right: { zh: 'Downstream 清洗係治標，而且每個團隊各自清洗一次，會出現幾個版本。治本係喺來源防止（輸入驗證、data contract）同持續監測。', en: 'Cleaning downstream treats symptoms, and every team cleaning separately produces several versions. The cure is prevention at source (input validation, data contracts) and continuous monitoring.' } },
        { wrong: { zh: 'Pipeline 冇報錯，即係 data 冇問題。', en: 'No pipeline errors means the data is fine.' }, right: { zh: 'Pipeline 成功只代表 code 行完。upstream 靜靜雞改咗一個狀態碼，job 照樣綠燈，個數已經錯咗。「Job 成功」同「data 正確」要分開監測。', en: 'A successful pipeline only means the code finished. Upstream silently changes a status code, the job stays green and the numbers are already wrong. “The job succeeded” and “the data is correct” must be monitored separately.' } },
        { wrong: { zh: '更強嘅 model 可以自己補救壞 data。', en: 'A stronger model can compensate for bad data.' }, right: { zh: 'Model 見唔到缺咗嘅 row，亦冇辦法知道結餘同核心系統對唔上。佢只會將見到嘅嘢講得更有說服力。', en: 'A model cannot see rows that are missing and has no way to know a balance disagrees with the core system. It only makes what it does see more persuasive.' } },
      ],
      levels: {
        l100: { zh: 'Data quality 即係：用嚟做決定嘅數，齊唔齊、啱唔啱、新唔新，而且係有人持續量度緊，唔係靠估。', en: 'Data quality means the numbers used for decisions are complete, correct and current, and someone is measuring that continuously rather than assuming it.' },
        l200: { zh: '做法：先 profiling 了解現狀 → 對關鍵資產寫規則（先做對外報告同 AI 用到嘅，唔係全部）→ 規則喺 pipeline 每次執行 → 結果寫入 catalog 並顯示趨勢 → 同 upstream 簽 data contract。每條規則要決定失敗嘅後果：攔截、隔離定係警告。trade-off：規則太鬆冇用，太嚴會令 pipeline 成日停同令人麻木（alert fatigue）；scan 本身亦要 compute 成本，可以抽樣或者只掃新增 partition。', en: 'Practice: profile first to learn the current state → write rules for critical assets (those feeding external reports and AI first, not everything) → run rules on every pipeline execution → write results to the catalog and show trends → agree data contracts with upstream. Every rule needs a decided consequence: block, quarantine or warn. Trade-off: rules that are too loose are useless, too strict and pipelines stop constantly and people go numb (alert fatigue); scanning also costs compute, so sample or scan only new partitions.' },
        l300: { zh: '(1) **準確性最難**：其他五個維度可以由 data 本身驗到；準確性要同第二個可信來源對數（reconciliation），所以最貴亦最少做。上面 simulator 最後一條規則就係咁。(2) **異常偵測嘅誤報**：季節性、假期、市場活動都會令「正常」改變；要有回饋機制。(3) **Schema drift**：upstream 加欄、改類型、改枚舉值；contract 加 schema 檢查可以喺入口攔截。(4) **遲到嘅 data**：及時性要分「event 發生時間」同「到達時間」；一 張 table 可以好新但仍然缺咗尋日遲到嘅 5%。(5) **unstructured data**：俾 RAG 用嘅文件都有 quality 維度：過期版本、重複文件、OCR 錯誤、互相矛盾嘅 policy 文件；規則式檢查幫唔到幾多，通常要靠 metadata（生效日期、版本、負責人）同 eval。[!fact] Knowledge Catalog 提供 data quality scan （規則庫同 ML 異常偵測）同 profiling，屬於按 DCU-hour 收費嘅 premium 處理。', en: '(1) **Accuracy is the hardest**: the other five dimensions can be checked from the data itself; accuracy needs reconciliation against a second trusted source, so it is the most expensive and least done. The last rule in the widget above shows this. (2) **False alarms in anomaly detection**: seasonality, holidays and campaigns shift what “normal” means; a feedback loop is needed. (3) **Schema drift**: upstream adds a column, changes a type or an enum value; a contract with schema checks blocks it at the door. (4) **Late data**: timeliness must separate event time from arrival time; a table can be fresh and still lack the 5% of yesterday that arrived late. (5) **Unstructured data**: documents feeding RAG have quality dimensions too: outdated versions, duplicates, OCR errors, policy documents that contradict each other; rule-based checks help little, and the work falls on metadata (effective date, version, owner) and evals. [!fact] Knowledge Catalog provides data quality scans (rule libraries and ML anomaly detection) and profiling, as premium processing billed per DCU-hour.' },
      },
      money: {
        partner: { zh: '[!conv] 「AI data 就緒度評估」係一個常見嘅 SI 入門項目：profiling 客人打算俾 agent 用嘅 data，量化 quality 缺口，再引伸去修正同 governance 工作。佢將一個 AI pilot 嘅失敗風險提早攤開，亦自然帶出後續項目。', en: '[!conv] An “AI data readiness assessment” is a common SI entry engagement: profile the data the customer intends to give an agent, quantify the quality gaps, then extend into remediation and governance work. It surfaces the failure risk of an AI pilot early and leads naturally to follow-on projects.' },
      },
      say: 'With BI, bad data gave you a strange chart and someone noticed. With an agent, bad data gives you a fluent, confident, wrong answer, and nobody notices. So before any agent goes to production I want quality checks on the tables it reads, and I want the results visible to the agent itself.',
      check: {
        q: { zh: '客人個 pipeline 每晚都成功，但 CFO 話收入 dashboard 連續三日同一個數。邊個 quality 維度出咗事，應該加咩檢查？', en: 'A customer’s pipeline succeeds every night, yet the CFO says the revenue dashboard has shown the same figure for three days. Which quality dimension failed and what check should be added?' },
        options: [
          { zh: '唯一性；加主鍵唯一檢查', en: 'Uniqueness; add a primary key uniqueness check' },
          { zh: '及時性；對來源嘅最新 event 時間同每日行數加新鮮度同數量檢查', en: 'Timeliness; add freshness and volume checks on the source’s latest event time and daily row count' },
          { zh: '有效性；加電郵 format 檢查', en: 'Validity; add an email format check' },
          { zh: '冇事，pipeline 成功就代表 data 正確', en: 'Nothing failed: a successful pipeline means correct data' },
        ],
        answer: 1,
        explain: { zh: 'Pipeline 成功咁處理咗零行新 data：upstream 停咗送 data，job 冇嘢做都算成功。新鮮度檢查（最新 event 時間距離而家幾耐）同數量檢查（今日行數對比平時）先捉到呢種「靜默失敗」。', en: 'The pipeline successfully processed zero new rows: upstream stopped sending, and a job with nothing to do still succeeds. A freshness check (age of the latest event) and a volume check (today’s row count against normal) are what catch this kind of silent failure.' },
      },
    } },

    { t: 'say', audience: { zh: '對 CDO', en: 'To a CDO' }, en: 'Your catalog, lineage, access policies and quality checks were built for auditors. They are about to become the context and the guardrails for your agents. The practical question is which twenty tables the first agent will read, and whether each has an owner, a definition, a policy and a passing quality check.', zh: '你嘅 catalog、lineage、access policy 同 quality 檢查，本來係為 audit 而建。佢哋即將變成 agent 嘅 context 同護欄。實際問題係：第一個 agent 會讀邊二十 張 table，每張有冇負責人、定義、policy 同通過咗嘅 quality 檢查。' },

    { t: 'quiz', id: 'quiz:foundations/governance', title: { zh: '章節測驗：governance', en: 'Chapter quiz: governance' }, questions: [
      {
        q: { zh: '一間銀行嘅風險報告入面有個數被 regulator 質疑。銀行用咗三個星期先重組到個數點計出嚟，其中兩步係有人匯出去 Excel 人手調整。邊樣能力嘅缺失最直接造成呢個情況？', en: 'A supervisor questions a figure in a bank’s risk report. The bank takes three weeks to reconstruct how it was calculated, and two steps turn out to be manual adjustments in exported Excel files. Which missing capability most directly caused this?' },
        options: [
          { zh: 'Row-level security', en: 'Row-level security' },
          { zh: '端到端嘅 lineage （包括 platform 以外嘅人手步驟）', en: 'End-to-end lineage, including manual steps outside the platform' },
          { zh: '更大嘅 data warehouse', en: 'A larger warehouse' },
          { zh: '外部密鑰管理', en: 'External key management' },
        ],
        answer: 1,
        explain: { zh: '呢個正正係 BCBS 239 想消除嘅情況：風險數字要可以追溯。自動 lineage 覆蓋到 platform 入面嘅 transformation，但 Excel 步驟係盲點；項目嘅真正工作往往係將呢啲人手步驟搬返入受控嘅 pipeline。', en: 'This is exactly what BCBS 239 aims to remove: risk figures must be traceable. Automated lineage covers transformations inside the platform, but Excel steps are a blind spot; the real work of such a programme is often moving those manual steps back into governed pipelines.' },
      },
      {
        q: { zh: '客人有一張 `transactions` 表，香港同新加坡團隊都要用。compliance 要求：各自只可以睇自己市場嘅 transaction；兩邊都唔可以睇完整卡號，但要可以按卡做 join。最合適嘅組合係？', en: 'A customer has one `transactions` table used by the Hong Kong and Singapore teams. Compliance requires that each sees only its own market’s transactions, and that neither sees full card numbers but both can still join on card. The best combination?' },
        options: [
          { zh: '拆成兩 張 table，每張 `DROP` 咗卡號欄', en: 'Split into two tables and drop the card number column from each' },
          { zh: 'Row-level 按市場 filter，加卡號欄用確定性 hash 或者 token 做 masking', en: 'A row-level filter by market, plus masking the card column with a deterministic hash or token' },
          { zh: '俾兩個團隊全表讀 permission，再簽保密協議', en: 'Give both teams full read access and have them sign a confidentiality agreement' },
          { zh: '喺 BI 工具入面隱藏卡號欄', en: 'Hide the card number column in the BI tool' },
        ],
        answer: 1,
        explain: { zh: 'Row-level 解決「邊啲 row」，masking 解決「睇唔到真值但仲用得」。確定性 hash 或者 token 令同一張卡永遠變成同一個值，所以 join 同計數仍然得。拆表同 drop 欄會破壞集團報告同 join；BI 工具隱藏可以被繞過。', en: 'Row-level security settles which rows; masking settles “cannot see the real value but can still use it”. A deterministic hash or token maps one card to one value every time, so joins and counts still work. Splitting tables and dropping the column breaks group reporting and joins; hiding in the BI tool can be bypassed.' },
      },
      {
        q: { zh: '一間越南零售商想將客戶 data 放喺新加坡 region 嘅 data warehouse。sales 同事話：「新加坡好近，冇問題。」你應該點處理？', en: 'A Vietnamese retailer wants its customer data in a warehouse in the Singapore region. A sales colleague says: “Singapore is close, no problem.” What should you do?' },
        options: [
          { zh: '同意，地理距離近就符合駐留要求', en: 'Agree: geographic proximity satisfies residency' },
          { zh: '指出越南有 data 本地化同跨境傳輸規則，建議客人嘅法律團隊先確認邊類 data 可以出境、要做咩評估，先至定 architecture', en: 'Point out that Vietnam has localisation and cross-border transfer rules, and advise that the customer’s legal team confirm which data may leave and what assessment is needed before fixing the architecture' },
          { zh: '話佢知越南完全禁止用雲', en: 'Tell them Vietnam bans cloud entirely' },
          { zh: '建議改用美國 region，因為功能最齊', en: 'Suggest a US region because it has the most features' },
        ],
        answer: 1,
        explain: { zh: '駐留同本地化係以國界計，唔係以距離計。呢度嘅正確行為係提出問題同引入法律確認，唔係自己落法律判斷：我哋手上對越南規則嘅資料只係二手來源。', en: 'Residency and localisation are defined by borders, not distance. The right behaviour is to raise the question and bring in legal confirmation, not to make the legal call yourself: what we hold on Vietnam’s rules comes from secondary sources only.' },
      },
      {
        q: { zh: '一個客人話：「我哋嘅 data 喺雲上面已經 encryption 咗，所以雲 vendor 睇唔到。」邊個回應最準確？', en: 'A customer says: “Our data is encrypted in the cloud, so the provider cannot see it.” Which response is most accurate?' },
        options: [
          { zh: '啱，encryption 咗就冇人睇到', en: 'Correct: encrypted means nobody can see it' },
          { zh: '視乎條 key 邊個控制：vendor 管理嘅 key，vendor 技術上解得開；客戶管理或者外部持有嘅 key 先至俾到你控制權', en: 'It depends on who controls the key: with provider-managed keys the provider is technically able to decrypt; customer-managed or externally held keys are what give you control' },
          { zh: '錯，雲上面嘅 data 從來唔 encryption', en: 'Wrong: cloud data is never encrypted' },
          { zh: 'Encryption 同 sovereignty 無關', en: 'Encryption has nothing to do with sovereignty' },
        ],
        answer: 1,
        explain: { zh: '預設 encryption 保護嘅係「有人偷走硬碟」，唔係「vendor 被要求交出 data」。後者要睇密鑰控制權，以及有冇 access 批准同紀錄。', en: 'Default encryption protects against a stolen disk, not against the provider being compelled to hand data over. The latter depends on key control and on access approval and logging.' },
      },
      {
        q: { zh: '客人個 AI agent pilot 做得好好，準備推去全公司。catalog 入面七成表冇描述、冇負責人。最大嘅風險係？', en: 'A customer’s AI agent pilot went well and is about to be rolled out company-wide. Seventy percent of tables in the catalog have no description and no owner. The biggest risk?' },
        options: [
          { zh: 'Agent 會行得慢啲', en: 'The agent will run more slowly' },
          { zh: 'Pilot 只用咗少數整理好嘅表；一擴大，agent 就會喺冇 context 嘅表之間估，答案有信心但錯，而且冇人負責修正', en: 'The pilot used a few well-curated tables; at scale the agent guesses among tables with no context, giving confident wrong answers with nobody accountable for fixing them' },
          { zh: 'Model 嘅 token 成本會跌', en: 'Model token costs will fall' },
          { zh: '冇風險，model 可以由 column 名推斷所有嘢', en: 'None: the model can infer everything from column names' },
        ],
        answer: 1,
        explain: { zh: 'Pilot 成功通常係因為範圍細、data 係揀過嘅。規模化嘅 bottleneck 係 metadata 覆蓋率同負責人制度，唔係 model。務實做法係按使 usage 排優先次序，先補最常用嗰批表。', en: 'Pilots usually succeed because the scope is small and the data hand-picked. The bottleneck at scale is metadata coverage and ownership, not the model. The practical approach is to prioritise by usage and fill in the most-used tables first.' },
      },
      {
        q: { zh: 'Data team 想刪走一批舊表慳 storage 費，但驚有人仲用緊。邊個組合最幫到手？', en: 'The data team wants to delete a batch of old tables to save storage but fears someone still uses them. Which combination helps most?' },
        options: [
          { zh: 'Downstream lineage （有冇嘢依賴佢）加 catalog 嘅使用統計（最近有冇人查過）', en: 'Downstream lineage (does anything depend on it) plus catalog usage statistics (has anyone queried it recently)' },
          { zh: 'Row-level security 加 masking', en: 'Row-level security plus masking' },
          { zh: '將表搬去另一個 region', en: 'Moving the tables to another region' },
          { zh: '提高 isolation level', en: 'Raising the isolation level' },
        ],
        answer: 0,
        explain: { zh: 'Lineage 答「有冇 pipeline、report 或者 agent 由佢衍生」，使用統計答「有冇人直接查佢」。兩樣都冇，先至可以 security 咁下架（最好先封存一段時間）。呢個亦係 governance 工具少有可以直接計到慳錢嘅用途。', en: 'Lineage answers whether any pipeline, report or agent derives from the table; usage statistics answer whether anyone queries it directly. With neither, it is safe to retire (ideally archive first for a while). This is also one of the few uses of governance tooling with directly countable savings.' },
      },
      {
        q: { zh: '一間保險公司考慮推行 data mesh。佢哋有 40 人嘅 data team，服務 6 個業務部門，最大投訴係「中央團隊太慢」。你嘅建議最接近邊個？', en: 'An insurer is considering data mesh. It has a 40-person data team serving six business units, and the main complaint is “the central team is too slow”. Which advice is closest to yours?' },
        options: [
          { zh: '買一個 data mesh 產品就解決到', en: 'Buy a data mesh product and it is solved' },
          { zh: 'Data mesh 係組織改動：先揀一兩個有能力嘅業務領域試行擁有自己嘅 data product，中央提供 platform 同統一 policy；業務部門冇 data engineering 能力嘅話唔好全面推', en: 'Data mesh is an organisational change: pilot one or two capable domains owning their own data products, with the centre providing the platform and common policy; do not roll it out everywhere if business units lack data engineering capability' },
          { zh: '解散中央團隊，等各部門自己搞', en: 'Disband the central team and let each unit manage on its own' },
          { zh: 'Data mesh 只適用於科技公司，保險公司唔可以用', en: 'Data mesh only suits technology companies; insurers cannot use it' },
        ],
        answer: 1,
        explain: { zh: 'Data mesh 解決嘅係中央 bottleneck，但代價係每個領域都要有人識得起同維護 data product，同埋一個夠強嘅自助 platform 同統一 governance。冇呢兩樣，結果會係六個各自為政嘅 data 孤島。', en: 'Data mesh addresses the central bottleneck at the cost of every domain needing people who can build and maintain data products, plus a strong self-service platform and common governance. Without both you end up with six disconnected silos.' },
      },
    ] },

    { t: 'sources', items: [
      { label: 'Basel Committee on Banking Supervision: Principles for effective risk data aggregation and risk reporting (BCBS 239)', url: 'https://www.bis.org/publ/bcbs239.htm', date: '2026-12-12' },
      { label: 'NIST SP 800-162: Guide to Attribute Based Access Control (ABAC)', url: 'https://csrc.nist.gov/pubs/sp/800/162/upd2/final', date: '2026-12-12' },
      { label: 'PostgreSQL documentation: Row Security Policies', url: 'https://www.postgresql.org/docs/current/ddl-rowsecurity.html', date: '2026-12-12' },
      { label: 'Zhamak Dehghani, “Data Mesh Principles and Logical Architecture”', url: 'https://martinfowler.com/articles/data-mesh-principles.html', date: '2026-12-12' },
      { label: 'Knowledge Catalog (formerly Dataplex Universal Catalog): introduction', url: 'https://docs.cloud.google.com/dataplex/docs/introduction', date: '2026-12-12' },
      { label: 'Knowledge Catalog: transition from Dataplex Universal Catalog', url: 'https://docs.cloud.google.com/knowledge-catalog/docs/transition-dataplex-universal-catalog', date: '2026-12-12' },
      { label: 'Knowledge Catalog pricing', url: 'https://cloud.google.com/dataplex/pricing', date: '2026-12-12' },
      { label: 'BigQuery: data governance overview', url: 'https://docs.cloud.google.com/bigquery/docs/data-governance', date: '2026-12-12' },
      { label: 'BigQuery: introduction to editions', url: 'https://docs.cloud.google.com/bigquery/docs/editions-intro', date: '2026-12-12' },
      { label: 'Google Cloud sovereign cloud', url: 'https://cloud.google.com/sovereign-cloud', date: '2026-12-12' },
      { label: 'Assured Workloads overview', url: 'https://docs.cloud.google.com/assured-workloads/docs/overview', date: '2026-12-12' },
      { label: 'Cloud KMS: customer-managed encryption keys (CMEK)', url: 'https://docs.cloud.google.com/kms/docs/cmek', date: '2026-12-12' },
      { label: 'MAS: Guidelines on Outsourcing (Banks)', url: 'https://www.mas.gov.sg/regulation/guidelines/guidelines-on-outsourcing-banks', date: '2026-12-12' },
      { label: 'HKMA: Practice Guide on Cloud Adoption (cited via research notes; not independently verified)', url: 'https://brdr.hkma.gov.hk/eng/doc-ldg/docId/getPdf/20260108-3-EN/20260108-3-EN.pdf', date: '2026-12-12' },
      { label: 'Future of Privacy Forum: issue brief on Vietnam’s personal data and data laws (secondary source)', url: 'https://fpf.org/blog/fpf-releases-updated-issue-brief-on-vietnams-law-on-protection-of-personal-data-and-the-law-on-data/', date: '2026-12-12' },
      { label: 'Conventus Law: regulatory framework of data centres in Indonesia (secondary source)', url: 'https://conventuslaw.com/report/regulatory-framework-of-data-centre-in-indonesia-and-its-key-issues/', date: '2026-12-12' },
      { label: 'Bank Negara Malaysia: RMiT policy document (secondary source; revision dates not reconciled)', url: 'https://www.bnm.gov.my/-/pd-rmit-nov25', date: '2026-12-12' },
      { label: 'Google Cloud: BOT Thailand compliance (secondary source)', url: 'https://cloud.google.com/security/compliance/bot-thailand', date: '2026-12-12' },
    ] },
  ],
};
