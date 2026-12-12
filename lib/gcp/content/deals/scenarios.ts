import type { Chapter } from '../../types';

export const chapter: Chapter = {
  id: 'deals/scenarios',
  title: { zh: '模擬 pursuit：保險、銀行、零售', en: 'Simulated pursuits: insurance, banking, retail' },
  summary: {
    zh: `三個虛構但寫實嘅 pursuit。主角係一間用緊 Microsoft Azure 同 Snowflake、想 deployment 企業 AI agent 嘅保險公司：由發掘機會、砌方案、應付 Microsoft 反擊、設計 pilot，一路去到 production。之後係一間 region 銀行同一個零售集團。每個案例最後都講一個可以帶走嘅原則。`,
    en: `Three fictional but realistic pursuits. The headline case is an insurer on Microsoft Azure and Snowflake that wants enterprise AI agents: from finding the opportunity, building the solution and handling Microsoft's counter, to structuring the pilot and reaching production. A regional bank and a retail group follow. Each ends with a principle you can carry elsewhere.`,
  },
  minutes: 35,
  outcomes: [
    { zh: '完整講出保險案例：機會、差異化方案、Microsoft 反擊、pilot 設計、轉 production', en: 'Tell the insurance case end to end: opportunity, differentiated solution, Microsoft’s counter, pilot design, conversion to production' },
    { zh: '準確講出 borderless Lakehouse catalog federation 而家做到乜、有乜要喺 pilot 驗證', en: 'State accurately what borderless Lakehouse catalog federation does today and what must be validated in a pilot' },
    { zh: '面對偏向另一朵雲嘅 GSI 現任，識得揀入場位同處理方法', en: 'Choose an entry point and an approach when the incumbent GSI leans toward another cloud' },
    { zh: '喺業務線（CMO）主導嘅 deal 入面，同時處理預算持有人同 data team', en: 'Handle both the budget holder and the data team in a business-led (CMO) deal' },
    { zh: '承認幾時 competitor 先係啱嘅答案', en: 'Recognise when the competitor is the right answer' },
  ],
  blocks: [
    { t: 'callout', kind: 'illus', title: { zh: '全部係虛構', en: 'Everything here is fictional' }, body: {
      zh: `Lion Rock Insurance、Harbour Trust Bank、Merlion Mart Group 都係虛構公司，所有金額、人數、百分比都係示意 [!illus]。產品能力同狀態（GA／Preview）來自研究 file，有來源；角色分工同資金安排係行業慣例或者建議做法，**唔係 Google 內部流程**。`,
      en: `Lion Rock Insurance, Harbour Trust Bank and Merlion Mart Group are fictional, and every amount, headcount and percentage is illustrative [!illus]. Product capabilities and status (GA or Preview) come from the research files and are sourced; role splits and funding arrangements are industry convention or a proposed practice, **not Google's internal process**.`,
    } },

    /* ======================= INSURANCE ======================= */
    { t: 'h', id: 'insurance', text: { zh: '案例一：保險公司，Azure + Snowflake，想要 AI agent', en: 'Case 1: an insurer on Azure and Snowflake that wants AI agents' } },
    { t: 'p', body: {
      zh: `**Lion Rock Insurance（獅子山保險）** [!illus]：香港總部，一般保險同人壽都做，東南亞有三個市場。IT 係標準嘅 Microsoft 佈局：Microsoft 365、Azure、啱啱續咗三年嘅 Enterprise Agreement。data warehouse 係 Snowflake（行喺 Azure），仲有兩年約。COO 今年嘅目標係將 claims 週期減三成。董事會問咗兩次：「我哋嘅 AI agent 策略係乜？」CIO 嘅答案係「我哋有 Copilot」。`,
      en: `**Lion Rock Insurance** [!illus]: headquartered in Hong Kong, writing general and life business, with three South-East Asian markets. IT is a standard Microsoft estate: Microsoft 365, Azure and an Enterprise Agreement just renewed for three years. The warehouse is Snowflake (running on Azure) with two years left. The COO's target this year is a 30% shorter claims cycle. The board has asked twice: "What is our AI agent strategy?" The CIO's answer is "we have Copilot".`,
    } },
    {
      t: 'flow',
      d: {
        title: { zh: '現時 architecture （簡化）', en: 'Current architecture (simplified)' },
        cols: [
          { label: { zh: '來源', en: 'Sources' }, nodes: [
            { id: 'core', label: { zh: '保單／claims 系統', en: 'Policy / claims' }, sub: 'Azure SQL', kind: 'source', note: { zh: '核心 deal 系統。每晚 batch 抽去 Snowflake。', en: 'Core transactional systems. Extracted to Snowflake in a nightly batch.' } },
            { id: 'docs', label: { zh: 'Claims 文件', en: 'Claims documents' }, sub: 'SharePoint', kind: 'source', note: { zh: '醫療報告、維修報價、相片、電郵。每年幾百萬份 [!illus]。claims 員人手打開逐份睇。', en: 'Medical reports, repair quotes, photos, emails. Millions a year [!illus]. Handlers open and read each one manually.' } },
          ] },
          { label: { zh: 'Data warehouse', en: 'Warehouse' }, nodes: [
            { id: 'sf', label: 'Snowflake', sub: { zh: '喺 Azure，仲有 2 年約', en: 'on Azure, 2 years left' }, kind: 'store', note: { zh: 'CDO 嘅團隊好熟、好滿意。保單、claims、客戶嘅 structured data 全部喺度。', en: 'The CDO’s team knows it well and likes it. All structured policy, claims and customer data is here.' } },
          ] },
          { label: { zh: '分析', en: 'Analytics' }, nodes: [
            { id: 'pbi', label: 'Power BI', kind: 'analytics' },
          ] },
          { label: 'AI', nodes: [
            { id: 'cop', label: 'M365 Copilot', sub: { zh: '部分員工', en: 'some staff' }, kind: 'ai', note: { zh: '幫手寫電郵同總結文件。冇接入 claims 流程。', en: 'Helps write emails and summarise documents. Not connected to the claims process.' } },
            { id: 'fdry', label: 'Foundry', sub: { zh: '實驗中', en: 'experiments' }, kind: 'ai', note: { zh: 'IT 團隊做緊兩個 POC，冇業務負責人。Microsoft Foundry（前稱 Azure AI Foundry／Azure AI Studio）。', en: 'The IT team is running two POCs with no business owner. Microsoft Foundry (formerly Azure AI Foundry / Azure AI Studio).' } },
          ] },
          { label: { zh: 'User', en: 'Users' }, nodes: [
            { id: 'handler', label: { zh: 'Claims 員', en: 'Claims handlers' }, sub: { zh: '人手處理', en: 'manual handling' }, kind: 'app' },
          ] },
        ],
        edges: [
          { from: 'core', to: 'sf', label: { zh: '每晚', en: 'nightly' }, animated: true }, { from: 'sf', to: 'pbi' },
          { from: 'docs', to: 'handler', dashed: true, label: { zh: '人手', en: 'by hand' } }, { from: 'docs', to: 'cop', dashed: true },
          { from: 'pbi', to: 'handler' },
        ],
        caption: { zh: `留意條虛線：文件同 structured data 之間冇自動連接。呢個就係空白位。`, en: `Note the dashed lines: nothing automated connects the documents to the structured data. That is the whitespace.` },
      },
    },

    { t: 'h', id: 'insurance-opportunity', text: { zh: '第一步：發掘機會', en: 'Step 1: identifying the opportunity' } },
    {
      t: 'cards', cols: 3,
      items: [
        { tag: { zh: 'Whitespace', en: 'Whitespace' }, kind: 'ai', title: { zh: '空白位喺 agent，唔喺 data warehouse', en: 'The whitespace is agents, not the warehouse' }, body: { zh: `Snowflake 有兩年約，CDO 滿意：取代冇機會。Copilot 做緊個人生產力。**冇人做緊嘅**係：喺 claims 同核保文件上面行嘅流程 agent。呢格係空白。`, en: `Snowflake has two years to run and the CDO likes it: no chance of displacement. Copilot covers personal productivity. **Nobody covers** process agents running on claims and underwriting documents. That cell is open.` } },
        { tag: { zh: '邊個帶路', en: 'Who opens the door' }, kind: 'transform', title: { zh: 'Partner 識 COO', en: 'The partner knows the COO' }, body: { zh: `一間有保險 practice 嘅 partner 幫 Lion Rock 做過 claims 系統升級，同 COO 同 claims 轉型主管有信任，仲有現成 MSA。Google 只識 CDO。冇呢個 partner，呢個 deal 會喺 CIO 嗰度以「我哋有 Copilot」完結。`, en: `A partner with an insurance practice upgraded Lion Rock's claims system, is trusted by the COO and the Head of Claims Transformation, and holds an MSA. Google knows only the CDO. Without this partner the deal ends at the CIO with "we have Copilot".` } },
        { tag: { zh: '觸發 event', en: 'Trigger' }, kind: 'gov', title: { zh: '三個壓力同時出現', en: 'Three pressures at once' }, body: { zh: `COO 嘅 claims 週期目標（業務）、董事會問 agent 策略（高層）、CRO 需要對任何 AI 決定有 audit 線索（監管）。三個人、三個理由，但指向同一個 workload。`, en: `The COO's cycle-time target (business), the board asking about agent strategy (executive), and the CRO needing an audit trail for any AI decision (regulatory). Three people, three reasons, one workload.` } },
      ],
    },
    { t: 'callout', kind: 'key', title: { zh: '問題點定義', en: 'How the problem is framed' }, body: {
      zh: `Microsoft 會將問題定義成「員工生產力」：每人一個 Copilot。你同 partner 要將佢定義成「**一個業務流程嘅週期時間**」：一單 claims 由收到文件到作出決定要幾耐。兩個定義帶出兩套完全唔同嘅評估準則。第一套你一定輸，第二套你有得打。`,
      en: `Microsoft will frame the problem as employee productivity: a Copilot for everyone. You and the partner frame it as **the cycle time of one business process**: how long from receiving a claim's documents to a decision. The two framings produce entirely different evaluation criteria. On the first you lose; on the second you can compete.`,
    } },

    { t: 'h', id: 'insurance-solution', text: { zh: '第二步：砌一個有差異嘅方案', en: 'Step 2: constructing a differentiated solution' } },
    {
      t: 'flow',
      d: {
        title: { zh: '建議 architecture：data 留喺原地，agent 喺上面', en: 'Proposed architecture: data stays in place, agents on top' },
        cols: [
          { label: { zh: '原地 data', en: 'Data in place' }, nodes: [
            { id: 'docs2', label: { zh: 'Claims 文件', en: 'Claims documents' }, sub: 'SharePoint', kind: 'source', note: { zh: '唔搬。Gemini Enterprise 有 Microsoft SharePoint、OneDrive、Entra ID connector，支援 federated（原地 query）同 ingested（建 index）兩種模式，並同步文件層面嘅 access permission [!fact]。', en: 'Not moved. Gemini Enterprise has connectors for Microsoft SharePoint, OneDrive and Entra ID, with federated (query in place) and ingested (indexed) modes, and syncs document-level permissions [!fact].' } },
            { id: 'sf2', label: 'Snowflake', sub: { zh: 'Iceberg 表', en: 'Iceberg tables' }, kind: 'store', note: { zh: 'Snowflake 留低做 data warehouse。需要畀 agent 讀嘅表以 Iceberg format 由 Horizon Catalog 管理。', en: 'Snowflake stays as the warehouse. Tables the agents need are held as Iceberg tables under Horizon Catalog.' } },
          ] },
          { label: { zh: '聯邦 access', en: 'Federated access' }, nodes: [
            { id: 'conn', label: { zh: 'Connector', en: 'Connectors' }, sub: 'Gemini Enterprise', kind: 'ingest' },
            { id: 'fed', label: { zh: 'Catalog federation', en: 'Catalog federation' }, sub: 'Lakehouse', kind: 'ingest', note: { zh: 'Borderless Lakehouse（前稱 cross-cloud Lakehouse；Lakehouse 前稱 BigLake）嘅 catalog federation：BigQuery 經 Snowflake Horizon Catalog 原地讀 Iceberg 表，zero-copy。Snowflake Horizon 做遠端 catalog 喺 2026 年 11 月 2 日 GA，cross-cloud caching 同日 GA [!fact]。', en: 'Catalog federation in the borderless Lakehouse (formerly cross-cloud Lakehouse; Lakehouse was BigLake): BigQuery reads Iceberg tables in place through Snowflake Horizon Catalog, zero copy. Snowflake Horizon as a remote catalog went GA on 2 November 2026, as did cross-cloud caching [!fact].' } },
          ] },
          { label: { zh: 'Agent', en: 'Agents' }, nodes: [
            { id: 'ip', label: { zh: 'Partner claims IP', en: 'Partner claims IP' }, sub: { zh: '文件分類、評測集', en: 'taxonomy, eval set' }, kind: 'transform', note: { zh: 'Partner 嘅 claims 文件分類法、抽取 column 定義、已標註嘅評測集同人手覆核流程 [!illus]。冇佢，頭三個月都用嚟定義「乜嘢叫齊文件」。', en: 'The partner’s claims-document taxonomy, extraction schema, labelled evaluation set and human-review flow [!illus]. Without it, the first three months go on defining what "a complete file" means.' } },
            { id: 'agents', label: { zh: 'Claims agent', en: 'Claims agents' }, sub: 'ADK · Agent Runtime', kind: 'ai', note: { zh: '喺 Gemini platform（前稱 Gemini Enterprise Agent Platform，再之前係 Vertex AI）上面用 ADK 砌，deployment 去 Agent Runtime（前稱 Agent Engine）。按 usage 收費。', en: 'Built with ADK on the Gemini platform (formerly Gemini Enterprise Agent Platform, before that Vertex AI) and deployed to Agent Runtime (formerly Agent Engine). Billed on consumption.' } },
          ] },
          { label: { zh: 'Governance', en: 'Governance' }, nodes: [
            { id: 'gov', label: 'Agent Identity', sub: 'Agent Gateway', kind: 'gov', note: { zh: '每個 agent 有自己嘅 encryption identity （基於 SPIFFE），audit 紀錄歸屬到 agent [!fact]。Agent Gateway 係 agent 對工具同 agent 對 agent traffic 嘅 policy 執行點；部分 deployment 模式（GKE、cross-cloud、load balancer）仲係 Preview [!fact]。', en: 'Each agent has its own cryptographic identity (SPIFFE-based) and audit records attribute actions to the agent [!fact]. Agent Gateway is the policy enforcement point for agent-to-tool and agent-to-agent traffic; some deployment modes (GKE, cross-cloud, load balancer) are still Preview [!fact].' } },
            { id: 'armor', label: 'Model Armor', sub: 'Knowledge Catalog', kind: 'gov', note: { zh: 'Model Armor 篩查 prompt 同回應（prompt injection、敏感資料），所有 Gemini Enterprise 版本都包 [!fact]。Knowledge Catalog（前稱 Dataplex Universal Catalog）管 data；Iceberg 表嘅 row／column security 同 masking 喺 2026 年 11 月 18 日 GA [!fact]。', en: 'Model Armor screens prompts and responses (prompt injection, sensitive data) and is included in all Gemini Enterprise editions [!fact]. Knowledge Catalog (formerly Dataplex Universal Catalog) governs the data; row and column security and masking on Iceberg tables went GA on 18 November 2026 [!fact].' } },
          ] },
          { label: { zh: 'User', en: 'Users' }, nodes: [
            { id: 'wb', label: { zh: 'Claims 員工作台', en: 'Handler workbench' }, sub: 'Gemini Enterprise', kind: 'app', note: { zh: 'Claims 員喺 Gemini Enterprise app（前稱 Agentspace）入面用 agent。按座位收費，同 platform 嘅 usage 收費分開買 [!fact]。', en: 'Handlers use the agents inside the Gemini Enterprise app (formerly Agentspace). Sold per seat, bought separately from the platform’s consumption [!fact].' } },
          ] },
        ],
        edges: [
          { from: 'docs2', to: 'conn', animated: true }, { from: 'sf2', to: 'fed', animated: true },
          { from: 'conn', to: 'agents' }, { from: 'fed', to: 'agents' }, { from: 'ip', to: 'agents' },
          { from: 'agents', to: 'gov' }, { from: 'agents', to: 'armor' }, { from: 'gov', to: 'wb' }, { from: 'armor', to: 'wb' },
        ],
        caption: { zh: `一句講晒：Snowflake 唔郁、SharePoint 唔郁、Entra ID 唔郁；新嘢只係 agent 層同佢嘅 governance。`, en: `In one line: Snowflake does not move, SharePoint does not move, Entra ID does not move; only the agent layer and its governance are new.` },
      },
    },
    {
      t: 'matrix',
      m: {
        title: { zh: '準確度檢查：乜嘢係 GA，乜嘢要喺 pilot 驗證', en: 'Accuracy check: what is GA and what must be validated in the pilot' },
        cols: [{ zh: '項目', en: 'Item' }, { zh: '狀態', en: 'Status' }, { zh: '對呢個客嘅含意', en: 'What it means for this customer' }],
        rows: [
          { head: { zh: 'Catalog federation：Snowflake Horizon', en: 'Catalog federation: Snowflake Horizon' }, cells: [
            { zh: 'GA（2026-11-02）[!fact]', en: 'GA (2026-11-02) [!fact]' },
            { zh: '可以寫入 production 設計。', en: 'Safe to put in a production design.' },
          ] },
          { head: { zh: '只限 Iceberg 表', en: 'Iceberg tables only' }, cells: [
            { zh: 'Federation 讀嘅係 Iceberg 表（V2 GA、V3 Preview）[!fact]；Snowflake 原生 format 嘅表點處理，要對住文件確認 [!assume]', en: 'Federation reads Iceberg tables (V2 GA, V3 Preview) [!fact]; how tables in Snowflake’s native format are handled must be confirmed against the docs [!assume]' },
            { zh: 'Discovery 要問：agent 需要嘅表而家係咪 Iceberg？如果唔係，CDO 肯唔肯將嗰幾 張 table 轉做 Iceberg？', en: 'Ask in discovery: are the tables the agents need Iceberg today? If not, will the CDO convert those few tables?' },
          ] },
          { head: { zh: 'Cross-cloud network', en: 'Cross-cloud network' }, cells: [
            { zh: 'Cross-cloud caching GA [!fact]；文件記載嘅定額收費 Partner Cross-Cloud Interconnect 係對 **AWS** [!fact]', en: 'Cross-cloud caching is GA [!fact]; the documented flat-rate Partner Cross-Cloud Interconnect is for **AWS** [!fact]' },
            { zh: '呢個客嘅 Snowflake 喺 **Azure**。network 路徑、egress 成本同 latency 係 pilot 一定要量度嘅風險 [!assume]。唔好喺簡報度講「零 egress」。', en: 'This customer’s Snowflake is on **Azure**. Network path, egress cost and latency are risks the pilot must measure [!assume]. Do not say "zero egress" in the pitch.' },
          ] },
          { head: { zh: 'SharePoint connector 同 permission', en: 'SharePoint connector and permissions' }, cells: [
            { zh: 'Connector、federated／ingested 模式、ACL 同步有文件記載 [!fact]', en: 'Connectors, federated and ingested modes, and ACL sync are documented [!fact]' },
            { zh: 'Pilot 要用真實 permission 測試：一個 claims 員睇唔到嘅文件，agent 代佢做嘢時都唔可以讀到。', en: 'The pilot must test real permissions: a document a handler cannot see must not be readable by an agent acting for that handler.' },
          ] },
          { head: 'Agent Gateway', cells: [
            { zh: '部分模式仲係 Preview [!fact]', en: 'Some modes still Preview [!fact]' },
            { zh: '同 CRO 講 governance 時，逐項講明邊樣 GA、邊樣 Preview。風險官最憎事後先發現。', en: 'When presenting governance to the CRO, state item by item what is GA and what is Preview. Risk officers hate finding out afterwards.' },
          ] },
          { head: { zh: 'Data residency', en: 'Data residency' }, cells: [
            { zh: 'Gemini Enterprise Standard／Plus 有 data residency、CMEK、VPC Service Controls、audit 紀錄 [!fact]；Google Cloud 香港 region（asia-east2）存在，但研究 file 冇逐項核實邊個 model 喺邊個 region 提供 [!assume]', en: 'Gemini Enterprise Standard and Plus offer data residency, CMEK, VPC Service Controls and audit logs [!fact]; a Google Cloud Hong Kong region (asia-east2) exists, but the research files did not verify which models are served in which region [!assume]' },
            { zh: '保險客戶資料會唔會離開香港，係 CRO 第一條問題。入去之前要對住官方文件核實。', en: 'Whether insurance customer data leaves Hong Kong is the CRO’s first question. Verify against official documentation before the meeting.' },
          ] },
        ],
      },
    },
    { t: 'callout', kind: 'tip', title: { zh: '畀 CRO 嘅 governance 故事（三句）', en: 'The governance story for the CRO (three sentences)' }, body: {
      zh: `（1）每個 agent 有自己嘅 identity，佢做過嘅每一步都有 audit 紀錄，歸屬到 agent 同佢代表嘅人。（2）Agent 只讀到嗰個 claims 員本身有權睇嘅文件同 data 列。（3）超過某個金額或者信心唔夠嘅個案，一定要人批：agent 準備，人決定。第三句最重要，因為佢將 agent 由「自動決定」變成「輔助決定」，model risk 嘅級別完全唔同。`,
      en: `(1) Each agent has its own identity, and every step it takes is logged and attributed to the agent and the person it acts for. (2) An agent can read only the documents and data rows that handler is already entitled to see. (3) Cases above a set amount or below a confidence threshold always go to a person: the agent prepares, a human decides. The third matters most, because it moves the agent from automated decision to decision support, a very different model-risk class.`,
    } },

    { t: 'h', id: 'insurance-counter', text: { zh: '第三步：Microsoft 反擊', en: 'Step 3: Microsoft’s counter' } },
    { t: 'p', body: {
      zh: `CIO 將你嘅方案話咗畀 Microsoft 嘅客戶團隊知。兩個星期後，Microsoft 提出：喺現有 EA 入面加 Copilot 座位同 Foundry usage，「唔使新 contract、唔使新 security 評審、唔使新 vendor」。呢個反擊係真實而且有力嘅。捆綁優勢通常唔係輸喺 model quality，係輸喺 procurement 阻力 [!conv]。`,
      en: `The CIO tells Microsoft's account team about your proposal. Two weeks later Microsoft offers to add Copilot seats and Foundry consumption inside the existing EA: "no new contract, no new security review, no new vendor". The counter is real and strong. Bundling contests are rarely lost on model quality; they are lost on procurement friction [!conv].`,
    } },
    {
      t: 'matrix',
      m: {
        cols: [{ zh: 'Microsoft 嘅講法', en: 'What Microsoft says' }, { zh: '邊度係真', en: 'What is true' }, { zh: '你嘅回應', en: 'Your response' }],
        rows: [
          { head: { zh: '「Copilot 已經包喺 EA。」', en: '"Copilot is already in the EA."' }, cells: [
            { zh: 'M365 Copilot 列價係 M365 之上每人每月 US$30，或者包喺 US$99 嘅 E7 [!fact]。成交價可以有 discount。對 Office 入面嘅生產力，佢係合理選擇。', en: 'M365 Copilot lists at US$30 per user per month on top of M365, or inside E7 at US$99 [!fact]. Deals may be discounted. For productivity inside Office it is a reasonable choice.' },
            { zh: '唔爭座位。講明：「Copilot 繼續用。我哋講嘅係 claims 流程，唔係員工助手。」將範圍收窄到捆綁蓋唔到嘅 workload。', en: 'Do not fight for seats. Say: "Keep Copilot. We are talking about the claims process, not an employee assistant." Narrow the scope to the workload the bundle does not cover.' },
          ] },
          { head: { zh: '「Foundry 都砌到 agent，仲有 OpenAI 同 Claude。」', en: '"Foundry builds agents too, with OpenAI and Claude."' }, cells: [
            { zh: '真。Foundry 係多 model platform [!fact]。IT 團隊已經有兩個 POC。', en: 'True. Foundry is a multi-model platform [!fact]. The IT team already runs two POCs.' },
            { zh: '唔好鬥 platform。問：「嗰兩個 POC 有冇業務負責人同 go-live 日期？」再擺出 partner 嘅 claims IP 同八個星期嘅時間表。比嘅係 time to value。', en: 'Do not fight platform against platform. Ask: "Do those two POCs have a business owner and a go-live date?" Then show the partner’s claims IP and an eight-week timeline. The comparison is time to value.' },
          ] },
          { head: { zh: '「唔使新 security 評審。」', en: '"No new security review."' }, cells: [
            { zh: 'Vendor 層面係真。但一個會讀客戶醫療報告嘅 agent，無論用邊個 platform，都要過 model risk 同 data 使用評審。', en: 'True at vendor level. But an agent that reads customers’ medical reports needs model-risk and data-use review on any platform.' },
            { zh: '將 CRO 一早拉入嚟。佢嘅評審係兩邊都要過嘅，呢樣令 Microsoft 嘅「零阻力」冇咁絕對。', en: 'Bring the CRO in early. Her review applies to both sides, which makes Microsoft’s "zero friction" less absolute.' },
          ] },
          { head: { zh: '「新 vendor 要幾個月 procurement。」', en: '"A new vendor means months of procurement."' }, cells: [
            { zh: '如果直接同 Google 簽新 contract，係真。', en: 'True if a new contract is signed directly with Google.' },
            { zh: '用 partner 嘅現成 MSA 簽 pilot 嘅 SOW。platform 部分點樣 procurement （直接、經 reseller、經 Marketplace）要同客嘅 procurement 一早傾，唔好留到 Stage 4。', en: 'Sign the pilot SOW under the partner’s existing MSA. How the platform part is procured (direct, via a reseller, via a marketplace) must be worked out with customer procurement early, not left to Stage 4.' },
          ] },
        ],
        caption: { zh: `誠實結論：如果 COO 最後覺得「claims 員每人一個 Copilot 已經夠」，咁 Microsoft 贏係合理嘅，你應該早啲知道。所以第一步嘅問題定義咁重要。`, en: `The honest conclusion: if the COO decides "a Copilot for each handler is enough", Microsoft winning is reasonable and you should learn that early. This is why the framing in step 1 matters so much.` },
      },
    },

    { t: 'h', id: 'insurance-pilot', text: { zh: '第四步：設計 pilot', en: 'Step 4: structuring the pilot' } },
    {
      t: 'matrix',
      m: {
        title: { zh: 'Pilot charter（示意）', en: 'Pilot charter (illustrative)' },
        cols: [{ zh: '項目', en: 'Item' }, { zh: '內容', en: 'Content' }],
        rows: [
          { head: { zh: '範圍', en: 'Scope' }, cells: [{ zh: '一條產品線（汽車保險 claims）、一個市場（香港）、一個團隊（20 個 claims 員）[!illus]', en: 'One product line (motor claims), one market (Hong Kong), one team (20 handlers) [!illus]' }] },
          { head: { zh: 'Success criteria', en: 'Success criteria' }, cells: [{ zh: `- 文件分類同 column 抽取準確率 ≥ 92%，用 2,000 份已標註歷史個案量度
- 每單人手處理時間中位數由 18 分鐘減到 ≤ 6 分鐘
- permission 測試 100% 通過（agent 讀唔到 user 冇權睇嘅文件）
- cross-cloud 讀取 Snowflake 嘅 latency 同成本喺雙方同意嘅上限之內

全部係示意數字 [!illus]`, en: `- Classification and field-extraction accuracy ≥ 92%, measured on 2,000 labelled historical cases
- Median manual handling time per claim from 18 minutes to ≤ 6
- Permission tests pass 100% (the agent cannot read a document the user may not see)
- Latency and cost of cross-cloud reads from Snowflake inside a ceiling both sides agreed

All illustrative numbers [!illus]` }] },
          { head: { zh: '負責人同日期', en: 'Owner and dates' }, cells: [{ zh: 'Claims 轉型主管簽 acceptance。八個星期。第十個星期 COO 主持 go / no-go。', en: 'The Head of Claims Transformation signs acceptance. Eight weeks. The COO chairs go / no-go in week ten.' }] },
          { head: { zh: 'Production 路線', en: 'Production path' }, cells: [{ zh: '達標 → 第一期：汽車保險全香港團隊。範圍、SOW 估算、目標 architecture 附喺 charter。COO 確認預算範圍。', en: 'If met → phase one: all Hong Kong motor claims teams. Scope, SOW estimate and target architecture are attached. The COO confirms the budget range.' }] },
          { head: { zh: '退出條件', en: 'Exit criteria' }, cells: [{ zh: '第四個星期中期檢查：如果準確率低過 80% 或者 data permission 仲未批，就停，並寫低原因。', en: 'Mid-point check in week four: if accuracy is below 80% or data access is still not approved, stop and record why.' }] },
          { head: { zh: '資金', en: 'Funding' }, cells: [{ zh: `三方出資 [!conv]：客出自己嘅人同 data；partner 以 discount 價投入團隊；platform vendor 嘅 partner 資金補貼部分 partner 成本。Google 公開提過嘅機制有 Deal Acceleration Funds（funding 評估、workshop 同 POC）[!fact] 同 Gemini Enterprise Transformation 計劃（資金撥作售前、方案開發、POC 同 MVP，據傳媒報道）[!fact]。金額、比例、上限同審批準則**冇公開** [!assume]。`, en: `Three-way funding [!conv]: the customer contributes its people and data; the partner invests its team at a reduced rate; the platform vendor's partner funding offsets part of the partner's cost. Publicly named Google mechanisms include Deal Acceleration Funds (assessments, workshops and POCs) [!fact] and the Gemini Enterprise Transformation programme (funding earmarked for presales, solution development, POCs and MVPs, as reported in trade press) [!fact]. Amounts, percentages, caps and approval criteria are **not public** [!assume].` }] },
        ],
      },
    },

    { t: 'h', id: 'insurance-production', text: { zh: '第五步：轉做 production 同 consumption 路徑', en: 'Step 5: converting to production and a consumption path' } },
    {
      t: 'steps',
      items: [
        { title: { zh: '第一期（go-live）', en: 'Phase one (go-live)' }, body: { zh: `汽車保險 claims，全香港。Consumption 有兩部分：claims 員嘅 Gemini Enterprise 座位，同 agent 喺 platform 上面嘅 usage （model token、Agent Runtime、經 BigQuery 讀 Snowflake 嘅 query）。Partner 簽 production SOW 同之後嘅 managed services。`, en: `Motor claims, all of Hong Kong. Consumption has two parts: Gemini Enterprise seats for handlers, and the agents' usage on the platform (model tokens, Agent Runtime, BigQuery queries reading Snowflake). The partner signs the production SOW and the managed services that follow.` } },
        { title: { zh: '第二個 workload', en: 'The second workload' }, body: { zh: `核保文件。用同一套 connector、同一套 governance、同一個 partner 團隊，所以邊際成本低好多。呢個就係 land → expand 嘅意思：第一個 workload 嘅價值，一半係佢留低嘅基礎。`, en: `Underwriting documents. Same connectors, same governance, same partner team, so the marginal cost is far lower. This is what land and expand means: half the value of workload one is the foundation it leaves.` } },
        { title: { zh: '其他市場', en: 'Other markets' }, body: { zh: `東南亞三個市場。每個市場有自己嘅 data residency 同外判規則（例如新加坡 MAS 嘅外判指引同 Notice 658，2024 年 12 月 11 日生效 [!fact]），要逐個過。`, en: `The three South-East Asian markets. Each has its own data-residency and outsourcing rules (for example MAS's outsourcing guidelines and Notice 658 in Singapore, effective 11 December 2024 [!fact]) and must be cleared one by one.` } },
        { title: { zh: '兩年後：Snowflake renewal', en: 'In two years: the Snowflake renewal' }, body: { zh: `到時你已經喺入面兩年，agent 日日讀緊嗰啲 data。data warehouse 搬唔搬，係嗰陣先傾嘅事，而且答案可能係「唔搬」：Snowflake 繼續做 data warehouse、agent 喺 Google，係一個合理嘅長期狀態。`, en: `By then you have been inside for two years and agents read that data daily. Whether the warehouse moves is a conversation for then, and the answer may be no: Snowflake as the warehouse with agents on Google is a reasonable long-term state.` } },
      ],
    },
    {
      t: 'scenario',
      s: {
        id: 'scenario:deals/insurance',
        title: { zh: '你嚟做：Lion Rock Insurance', en: 'Your turn: Lion Rock Insurance' },
        context: {
          zh: `你係 platform vendor 嘅 partner manager。上面嘅背景全部適用。五個決定點，每個揀一個。`,
          en: `You are the platform vendor's partner manager. All the background above applies. Five decision points; choose one at each.`,
        },
        facts: [
          { k: { zh: 'Microsoft EA', en: 'Microsoft EA' }, v: { zh: '啱續 3 年', en: 'just renewed, 3 years' } },
          { k: 'Snowflake', v: { zh: '喺 Azure，仲有 2 年', en: 'on Azure, 2 years left' } },
          { k: { zh: 'Google 識邊個', en: 'Google knows' }, v: 'CDO' },
          { k: { zh: 'Partner 識邊個', en: 'Partner knows' }, v: { zh: 'COO、claims 轉型主管', en: 'COO, Head of Claims Transformation' } },
          { k: { zh: 'Partner MSA', en: 'Partner MSA' }, v: { zh: '有', en: 'in place' } },
          { k: { zh: 'COO 目標', en: 'COO target' }, v: { zh: 'Claims 週期 −30%', en: 'claims cycle −30%' } },
        ],
        steps: [
          {
            prompt: { zh: `CDO 請你嚟做一場「Google data 同 AI platform 概覽」。你點用呢個機會？`, en: `The CDO invites you to present "an overview of Google's data and AI platform". How do you use the slot?` },
            options: [
              { label: { zh: '做一場完整嘅 platform 簡報，重點比較 BigQuery 同 Snowflake', en: 'Give a full platform presentation, centred on BigQuery versus Snowflake' }, score: 0, feedback: { zh: `你喺 CDO 滿意、仲有兩年約嘅產品上面開戰。佢會變成 blocker，而你仲未見到有預算嘅人。`, en: `You open a fight over a product the CDO likes with two years left on contract. She becomes a blocker, and you still have not met anyone with a budget.` } },
              { label: { zh: '簡報改成「喺你現有 Snowflake 之上做 claims agent」，並請 partner 安排 COO 嘅人出席', en: 'Reshape it as "claims agents on top of your existing Snowflake" and have the partner bring the COO’s people' }, score: 2, feedback: { zh: `你保護咗 CDO 嘅投資（Snowflake 留低），將話題帶去空白位，仲用 partner 嘅關係將業務線帶入房。一場會議做咗 Stage 0 三件事。`, en: `You protect the CDO's investment (Snowflake stays), move the topic to the whitespace, and use the partner's relationship to get the business line into the room. One meeting does three Stage 0 jobs.` } },
              { label: { zh: '推掉，直接叫 partner 帶你見 COO', en: 'Decline, and ask the partner to take you straight to the COO' }, score: 1, feedback: { zh: `見 COO 係啱嘅，但推掉 CDO 嘅邀請會得失你唯一嘅關係。佢之後要評你嘅方案。兩樣都要做。`, en: `Reaching the COO is right, but declining the CDO's invitation costs you your only relationship, and she will later evaluate your design. Do both.` } },
            ],
          },
          {
            prompt: { zh: `Discovery 發現：agent 需要嘅六張 Snowflake 表，只有兩張係 Iceberg format。你點處理？`, en: `Discovery reveals that of the six Snowflake tables the agents need, only two are in Iceberg format. What do you do?` },
            options: [
              { label: { zh: '照講「zero-copy 讀 Snowflake」，細節遲啲先算', en: 'Keep saying "zero-copy access to Snowflake" and sort out details later' }, score: 0, feedback: { zh: `CDO 一定會喺技術評審發現。到時你失去嘅唔止呢一點，係成個方案嘅可信度。`, en: `The CDO will find out in technical review. What you lose then is not this one point but the credibility of the whole proposal.` } },
              { label: { zh: '同 CDO 講清楚限制，一齊揀：將其餘四 張 table 轉 Iceberg、用 connector 讀、或者 pilot 只用嗰兩張', en: 'Tell the CDO the limitation plainly and choose together: convert the other four to Iceberg, read them through a connector, or scope the pilot to the two' }, score: 2, feedback: { zh: `講出限制會增加信任，而且將 CDO 由評審人變成共同設計者。Pilot 範圍收窄到兩 張 table 通常係最快嘅路。`, en: `Naming the limitation builds trust and turns the CDO from judge into co-designer. Narrowing the pilot to the two tables is usually the fastest route.` } },
              { label: { zh: '建議將六 張 table replication 去 BigQuery', en: 'Propose copying all six tables into BigQuery' }, score: 1, feedback: { zh: `技術上最簡單，但你啱啱放棄咗自己嘅差異化（data 唔使搬），仲製造咗一個 CDO 要管嘅第二份 data。只可以做後備方案。`, en: `Technically simplest, but you have just given up your differentiator (data does not move) and created a second copy the CDO must govern. Keep it as a fallback only.` } },
            ],
          },
          {
            prompt: { zh: `Microsoft 提出喺 EA 入面加 Copilot 座位同 Foundry usage，CIO 好鍾意。COO 問你：「點解我唔就咁用 Microsoft？」`, en: `Microsoft offers Copilot seats and Foundry consumption inside the EA and the CIO likes it. The COO asks you: "Why would I not just use Microsoft?"` },
            options: [
              { label: { zh: '解釋 Gemini model 點解好過 OpenAI', en: 'Explain why Gemini models are better than OpenAI’s' }, score: 0, feedback: { zh: `COO 唔買 model。而且 Foundry 都有 Claude 同 OpenAI，model 比較贏唔到捆綁。`, en: `The COO does not buy models. And Foundry offers Claude and OpenAI too; a model comparison does not beat a bundle.` } },
              { label: { zh: '提出 platform 費用減到同 Microsoft 一樣', en: 'Offer to match Microsoft’s price on the platform' }, score: 0, feedback: { zh: `你冇權承諾 platform discount，而且鬥價即係接受咗 Microsoft 嘅問題定義。捆綁嘅邊際價錢你鬥唔過。`, en: `You have no authority to promise platform discount, and a price contest accepts Microsoft's framing. You cannot beat a bundle on marginal price.` } },
              { label: { zh: '「Copilot 你繼續用。問題係邊個八個星期內令汽車 claims 由 18 分鐘變 6 分鐘。我哋帶住做過呢件事嘅團隊同現成嘅 claims model；你可以用同一套 success criteria 量兩邊。」', en: '"Keep Copilot. The question is who gets motor claims from 18 minutes to 6 within eight weeks. We bring a team that has done this and a claims model that already exists; measure both sides against the same success criteria."' }, score: 2, feedback: { zh: `你冇攻擊現任，將比較拉返去 COO 嘅數字，並主動提出同一把尺。如果 Microsoft 喺呢把尺上面贏，咁佢應該贏。`, en: `You do not attack the incumbent, you return the comparison to the COO's number, and you volunteer a common yardstick. If Microsoft wins on that yardstick, it should win.` } },
              { label: { zh: '叫 partner 私下同 COO 講 CIO 偏幫 Microsoft', en: 'Have the partner tell the COO privately that the CIO is biased toward Microsoft' }, score: 0, feedback: { zh: `玩辦公室政治會燒咗 partner 多年嘅關係，而且 CIO 遲早知道。`, en: `Playing office politics burns the partner's years of relationship, and the CIO will find out.` } },
            ],
          },
          {
            prompt: { zh: `COO 同意做 pilot。Partner 想即刻開工，話 success criteria「做住先，邊做邊定」。你有權決定放唔放 pilot 資金。`, en: `The COO agrees to a pilot. The partner wants to start at once and says the success criteria can be "settled as we go". You control whether pilot funding is released.` },
            options: [
              { label: { zh: '放資金，保持氣勢最重要', en: 'Release the funding; momentum matters most' }, score: 0, feedback: { zh: `冇標準嘅 pilot 完咗之後，Microsoft 只需要講一句「我哋都做到」。你冇任何雙方簽過名嘅嘢去反駁。`, en: `After a pilot with no criteria, Microsoft need only say "we can do that too". You have nothing both sides signed to answer with.` } },
              { label: { zh: '用一個星期同 COO 嘅團隊簽好 charter（標準、baseline、負責人、日期、production 路線、退出條件），簽咗先放資金', en: 'Spend one week signing the charter with the COO’s team (criteria, baseline, owner, dates, production path, exit criteria), then release the funding' }, score: 2, feedback: { zh: `一個星期換嚟：COO 親自承諾「達標就上 production」。呢個承諾就係由 technical win 去 business win 嘅橋。`, en: `One week buys the COO's own commitment that "if it meets the bar we go to production". That commitment is the bridge from technical win to business win.` } },
              { label: { zh: '唔放，要求 partner 自費做', en: 'Withhold it and ask the partner to self-fund' }, score: 1, feedback: { zh: `保護咗預算，但問題唔係錢，係冇標準。Partner 自費做一個冇標準嘅 pilot，結果一樣。`, en: `It protects the budget, but the problem is not money; it is the missing criteria. A self-funded pilot with no criteria ends the same way.` } },
            ],
          },
          {
            prompt: { zh: `Pilot 第八個星期：準確率 94%、處理時間 7 分鐘（目標 ≤ 6）、permission 測試全過、cross-cloud 讀取成本高過同意上限兩成。COO 好開心。你點帶去 go / no-go 會議？`, en: `Pilot week eight: accuracy 94%, handling time 7 minutes (target ≤ 6), permission tests all passed, cross-cloud read cost 20% above the agreed ceiling. The COO is delighted. How do you take this into the go / no-go meeting?` },
            options: [
              { label: { zh: '宣布全部達標', en: 'Announce that everything was met' }, score: 0, feedback: { zh: `四項有兩項未達。喺 COO 開心嘅時候講大話，production 之後成本超支就會變成你嘅信譽問題。`, en: `Two of four were missed. Overstating while the COO is happy turns the later cost overrun into your credibility problem.` } },
              { label: { zh: '照實報告：兩項達標、兩項未達，各自原因同修正方案（例如將最常讀嘅 data cache 或者改為每日同步；流程入面邊一步仲慢），建議有條件 go', en: 'Report it straight: two met, two missed, the cause and fix for each (for example caching or daily-syncing the most-read data; which step in the flow is still slow), and recommend a conditional go' }, score: 2, feedback: { zh: `有條件 go 係成熟嘅結果。成本問題好可能同 Azure 上面嘅 Snowflake 有關，呢個係一早標明嘅風險，而家有 data 去設計 production。照實講嘅人，下一個 workload 先有人信。`, en: `A conditional go is a mature outcome. The cost issue likely relates to Snowflake being on Azure, a risk flagged from the start, and you now have data to design production properly. People who report straight are believed on the next workload.` } },
              { label: { zh: '要求延長 pilot 四個星期直到全部達標', en: 'Ask for a four-week extension until everything is met' }, score: 1, feedback: { zh: `延長係可以，但要有具體目標同新日期，唔係「做到得為止」。延長一次之後再延長，就係 pilot purgatory 嘅開始。`, en: `An extension is possible, but only with a specific target and a new date, not "until it works". A second extension after the first is how pilot purgatory begins.` } },
            ],
          },
        ],
        debrief: {
          zh: `**可以帶走嘅原則：對住捆綁嘅現任，唔好鬥佢嘅主場；搵佢蓋唔到嘅 workload，令現有投資留低，用 partner 嘅行業 IP 將比較變成「邊個最快交到業務結果」。** 另外兩點：（1）對技術限制誠實（Iceberg、Azure cross-cloud 成本）係贏得 technical evaluator 嘅方法，唔係弱點；（2） success criteria 係你對付「我哋都做到」嘅唯一武器。`,
          en: `**The transferable principle: against a bundled incumbent, do not fight on its home ground; find the workload its bundle does not cover, let existing investments stay, and use the partner's industry IP to turn the comparison into "who delivers the business outcome soonest".** Two more: (1) honesty about technical limits (Iceberg, cross-cloud cost from Azure) is how you win the technical evaluator, not a weakness; (2) success criteria are your only answer to "we can do that too".`,
        },
      },
    },

    /* ======================= BANK ======================= */
    { t: 'h', id: 'bank', text: { zh: '案例二：region 銀行，Oracle + Teradata，GSI 偏向 AWS', en: 'Case 2: a regional bank on Oracle and Teradata with an AWS-leaning GSI' } },
    { t: 'p', body: {
      zh: `呢個案例嘅難處唔係 competitor 嘅產品，係**現任 GSI**。佢喺銀行入面有幾百人，寫緊核心系統現代化嘅藍圖，而佢個團隊嘅業績係計 AWS 嘅。你唔可以繞過佢，亦唔可以靠佢。`,
      en: `The difficulty in this case is not a competitor's product; it is the **incumbent GSI**. It has hundreds of people inside the bank, is writing the core-modernisation blueprint, and its team is measured on AWS. You cannot go around it and you cannot rely on it.`,
    } },
    {
      t: 'scenario',
      s: {
        id: 'scenario:deals/bank',
        title: { zh: 'Harbour Trust Bank：核心現代化 + real-time 反 fraud', en: 'Harbour Trust Bank: core modernisation + real-time fraud' },
        context: {
          zh: `**Harbour Trust Bank** [!illus]：香港同東南亞嘅 region 銀行。核心系統喺自己 data 中心嘅 Oracle，data warehouse 係 Teradata（8 個月後 renewal）。董事會批咗一個五年嘅核心現代化計劃，一間全球 GSI 做緊藍圖。另一邊，fraud 損失升緊，Head of Fraud 想由「隔日 batch 偵測」變成「deal 當刻攔截」。

相關產品事實：Database Migration Service 支援 Oracle 去 AlloyDB，有 Gemini 輔助嘅 schema 同程式碼 transformation；Datastream 可以將 Oracle 嘅變更（CDC）近 real-time 送去 BigQuery；BigQuery Migration Service 支援 Teradata；BigQuery continuous queries 可以將結果持續寫去 Bigtable 或者 Spanner [!fact]。`,
          en: `**Harbour Trust Bank** [!illus]: a regional bank in Hong Kong and South-East Asia. The core runs on Oracle in its own data centres; the warehouse is Teradata (renewal in 8 months). The board has approved a five-year core-modernisation programme and a global GSI is writing the blueprint. Separately, fraud losses are rising and the Head of Fraud wants to move from next-day batch detection to blocking at the moment of the transaction.

Relevant product facts: Database Migration Service supports Oracle to AlloyDB with Gemini-assisted schema and code conversion; Datastream delivers Oracle changes (CDC) to BigQuery in near real time; BigQuery Migration Service supports Teradata; BigQuery continuous queries can write results continuously to Bigtable or Spanner [!fact].`,
        },
        facts: [
          { k: { zh: '核心', en: 'Core' }, v: { zh: 'Oracle，自建機房', en: 'Oracle, on-premises' } },
          { k: { zh: 'Data warehouse', en: 'Warehouse' }, v: { zh: 'Teradata，8 個月後 renewal', en: 'Teradata, renews in 8 months' } },
          { k: { zh: '現任 GSI', en: 'Incumbent GSI' }, v: { zh: '有 MSA，團隊計 AWS 數', en: 'MSA in place, team measured on AWS' } },
          { k: { zh: 'Google footprint', en: 'Google footprint' }, v: { zh: '細，有少量未用 commit', en: 'small, some unused commit' } },
          { k: { zh: '業務 sponsor', en: 'Business sponsor' }, v: { zh: 'Head of Fraud（向 CRO 匯報）', en: 'Head of Fraud (reports to CRO)' } },
          { k: { zh: '監管', en: 'Regulator' }, v: { zh: '雲外判要風險評估同退出計劃', en: 'cloud outsourcing needs risk assessment and exit plan' } },
        ],
        steps: [
          {
            prompt: { zh: `三個可能嘅入場位。你季度資源只夠主攻一個。`, en: `Three possible entry points. You can resource one this quarter.` },
            options: [
              { label: { zh: '核心現代化：金額最大', en: 'Core modernisation: the largest prize' }, score: 0, feedback: { zh: `藍圖喺 GSI 手，佢個團隊計 AWS 數。你會用一年時間同佢鬥，而核心現代化本身就係五年嘅事。金額最大唔等於最易贏。`, en: `The blueprint is in the GSI's hands and its team is measured on AWS. You would spend a year fighting them, on a programme that itself takes five. The largest prize is not the most winnable.` } },
              { label: { zh: 'Real-time 反 fraud：有業務 sponsor、有可量度嘅損失、冇現任方案', en: 'Real-time fraud: a business sponsor, a measurable loss, no incumbent solution' }, score: 2, feedback: { zh: `痛點有金額、sponsor 有動機、時間以月計。而且佢需要嘅 data pipeline （Oracle 嘅 CDC、real-time feature）之後正正係核心現代化用得著嘅基礎。`, en: `The pain has a monetary value, the sponsor is motivated, and the timeline is in months. And the pipelines it needs (CDC from Oracle, real-time features) are exactly the foundation core modernisation will later need.` } },
              { label: { zh: 'Teradata migration：8 個月後 renewal', en: 'Teradata migration: renewal in 8 months' }, score: 1, feedback: { zh: `Renewal 係真正嘅觸發，值得並行準備。但 8 個月做銀行 data warehouse migration 好趕，而且冇業務 sponsor，只得成本故事。更現實嘅目標係令銀行續短約，留返下一次嘅窗口。`, en: `The renewal is a real trigger and worth preparing in parallel. But eight months is tight for a bank warehouse migration and there is only a cost story, no business sponsor. A more realistic aim is a short renewal that preserves the next window.` } },
            ],
          },
          {
            prompt: { zh: `反 fraud 需要 implementation partner。現任 GSI 有 MSA 同幾百人喺入面。你點處理佢？`, en: `Fraud needs an implementation partner. The incumbent GSI has the MSA and hundreds of people inside. How do you handle them?` },
            options: [
              { label: { zh: '繞過佢，直接帶一間 Google 專門嘅 boutique 入去', en: 'Go around them and bring in a Google-specialist boutique directly' }, score: 1, feedback: { zh: `Boutique 嘅技術同忠誠度都好，但冇 MSA（幾個月 procurement），而且 GSI 會將佢睇成入侵者，喺每個 architecture 會議度反對。可以做，但要預咗阻力。`, en: `The boutique has the skill and the loyalty, but no MSA (months of procurement), and the GSI will treat it as an intruder and object at every architecture meeting. Possible, but expect resistance.` } },
              { label: { zh: '搵 GSI 入面嘅 Google practice 主管，提出一個具體嘅細範圍：反 fraud 由佢哋嘅 Google 團隊做，如有需要 boutique 做 subcontractor', en: 'Go to the GSI’s own Google practice lead with a specific, bounded scope: fraud delivered by their Google team, with the boutique as a subcontractor if needed' }, score: 2, feedback: { zh: `大型 GSI 入面每朵雲都有 practice，佢哋之間都有競爭。你畀 Google practice 一個可以贏嘅機會，佢哋就會喺 GSI 內部幫你爭。用返 GSI 嘅 MSA，速度最快。要直接問清楚：呢個客嘅客戶主管會唔會阻。`, en: `A large GSI has a practice for every cloud and they compete with each other. Give the Google practice a winnable opportunity and it will argue your case inside the GSI. Using the GSI's MSA is fastest. Ask directly whether the account lead at this customer will obstruct.` } },
              { label: { zh: '向銀行 CIO 投訴 GSI 偏幫 AWS', en: 'Complain to the bank’s CIO that the GSI is biased toward AWS' }, score: 0, feedback: { zh: `CIO 揀呢間 GSI，批評 GSI 即係批評 CIO 嘅判斷。而且 GSI 明日仲喺度，你未必。`, en: `The CIO chose this GSI; criticising it criticises the CIO's judgement. And the GSI will still be there tomorrow; you may not.` } },
            ],
          },
          {
            prompt: { zh: `Head of Fraud 想即刻做 POC。CRO 嘅團隊（外判同雲風險）未有人接觸過。`, en: `The Head of Fraud wants a POC immediately. Nobody has yet approached the CRO's team (outsourcing and cloud risk).` },
            options: [
              { label: { zh: '先做 POC，用合成 data，風險評審等有結果先做', en: 'Run the POC first on synthetic data and leave risk review until there is a result' }, score: 1, feedback: { zh: `合成 data 可以避開初期審批，但證明唔到喺真實 deal 模式上有效；而且 production 設計（data residency、退出計劃）遲早要過評審。可以用嚟爭取時間，但要同步開始評審。`, en: `Synthetic data avoids early approvals but cannot prove performance on real transaction patterns; and the production design (data residency, exit plan) must pass review eventually. Use it to buy time, but start the review in parallel.` } },
              { label: { zh: 'POC 第一個星期就約風險團隊，將 production 設計（用邊個 region、data 點 encryption、退出計劃）一齊畀佢哋睇', en: 'Book the risk team in week one of the POC and show them the production design (which region, how data is encrypted, the exit plan) alongside it' }, score: 2, feedback: { zh: `區內 regulator 嘅共通點係唔禁公有雲，但要求風險評估、通知或批准、audit 權同退出計劃 [!conv]。呢啲係幾個月嘅工作，同 POC 並行做先唔會喺 Stage 5 卡死。Head of Fraud 向 CRO 匯報，呢條線本身就係你嘅優勢。`, en: `The common thread among regional regulators is that they do not ban public cloud but require risk assessment, notification or approval, audit rights and an exit plan [!conv]. That is months of work; only running it alongside the POC avoids a stall at Stage 5. The Head of Fraud reports to the CRO, a line that works in your favour.` } },
              { label: { zh: '等風險團隊批咗先開始任何工作', en: 'Wait for the risk team’s approval before any work begins' }, score: 0, feedback: { zh: `風險團隊需要具體設計先評到。冇設計就冇嘢可以批，你只係將兩樣嘢都推遲。`, en: `The risk team needs a concrete design to assess. With no design there is nothing to approve; you merely delay both.` } },
            ],
          },
          {
            prompt: { zh: `POC 成功。GSI 嘅藍圖團隊提出：「反 fraud 做得好，但為咗 consistency，production 應該喺 AWS 重做，同核心現代化用同一朵雲。」`, en: `The POC succeeds. The GSI's blueprint team proposes: "Fraud went well, but for consistency production should be rebuilt on AWS, the same cloud as core modernisation."` },
            options: [
              { label: { zh: '同意，保持同 GSI 嘅關係', en: 'Agree, to preserve the relationship with the GSI' }, score: 0, feedback: { zh: `你用自己嘅資金幫 competitor 做咗 POC。`, en: `You have funded the competitor's POC.` } },
              { label: { zh: '請 Head of Fraud 同 CRO 回答一條問題：重做要幾耐、期間 fraud 損失係幾多？並提出反 fraud 嘅 data pipeline 可以服務將來嘅核心，無論核心去邊朵雲', en: 'Ask the Head of Fraud and the CRO one question: how long does a rebuild take and what are fraud losses in the meantime? And show that the fraud pipelines can serve the future core whichever cloud it lands on' }, score: 2, feedback: { zh: `「consistency」係 architecture 論點；「latency 幾個月嘅 fraud 損失」係業務論點，而且有金額。由 sponsor 自己講出口，比你講有力十倍。同時你冇否定 GSI 嘅藍圖，只係將反 fraud 同佢脫鈎。`, en: `"Consistency" is an architecture argument; "months of fraud losses while we rebuild" is a business argument with a monetary value. It is ten times stronger from the sponsor's mouth than from yours. And you do not reject the GSI's blueprint; you decouple fraud from it.` } },
              { label: { zh: '提出將成個核心都搬去 Google', en: 'Propose moving the whole core to Google as well' }, score: 0, feedback: { zh: `你將一個贏咗嘅細仗變成一個贏唔到嘅大仗。核心係之後嘅事，等反 fraud 喺 production 行咗一年先傾。`, en: `You turn a small battle already won into a large one you cannot win. The core is for later, once fraud has run in production for a year.` } },
            ],
          },
        ],
        debrief: {
          zh: `**可以帶走嘅原則：現任 GSI 唔係一個整體。佢入面有唔同雲嘅 practice 同唔同嘅激勵；搵啱嗰個人，畀佢一個可以贏嘅範圍。** 入場位揀「有業務 sponsor、有金額、冇現任方案」嗰個，唔好揀金額最大嗰個。受監管行業嘅風險評審要同 POC 並行，唔好排喺後面。`,
          en: `**The transferable principle: an incumbent GSI is not one entity. It contains practices for different clouds with different incentives; find the right person and give them a scope they can win.** Enter where there is a business sponsor, a monetary value and no incumbent solution, not where the prize is largest. In regulated industries, run risk review alongside the POC, not after it.`,
        },
      },
    },

    /* ======================= RETAIL ======================= */
    { t: 'h', id: 'retail', text: { zh: '案例三：零售集團，AWS 上面嘅 Databricks，CMO 主導', en: 'Case 3: a retail group on Databricks on AWS, led by the CMO' } },
    { t: 'p', body: {
      zh: `呢個案例嘅買家唔係 IT。CMO 有預算、有時限（大型促銷季），但佢需要嘅 data 喺一個忠於 Databricks 嘅 data team 手上。仲有一個誠實嘅問題：Databricks 自己都有 agent 產品（Agent Bricks、Genie One），而且 Gemini model 喺 Databricks 入面原生可用（據二手報道）。有時「留喺 Databricks 做」先係啱嘅答案。`,
      en: `The buyer in this case is not IT. The CMO has a budget and a deadline (the peak sales season), but the data she needs is held by a data team loyal to Databricks. There is also an honest question: Databricks has its own agent products (Agent Bricks, Genie One), and Gemini models are reported to be natively available inside Databricks. Sometimes "do it on Databricks" is the right answer.`,
    } },
    {
      t: 'scenario',
      s: {
        id: 'scenario:deals/retail',
        title: { zh: 'Merlion Mart Group：customer 360 + 行銷 agent', en: 'Merlion Mart Group: customer 360 + marketing agents' },
        context: {
          zh: `**Merlion Mart Group** [!illus]：新加坡總部嘅零售同電商集團，五個品牌。data platform 係 AWS 上面嘅 Databricks（仲有 15 個月約），data engineering 團隊好強。CMO 想要兩樣嘢：跨品牌認得出同一個客（customer 360），同埋用 agent 將 campaign 由「兩個星期」縮到「兩日」。距離年底促銷季仲有五個月。

相關產品事實：borderless Lakehouse 嘅 catalog federation 支援 Databricks Unity Catalog 同 AWS Glue（GA，2026 年 11 月 2 日）；對 AWS 有定額收費嘅 Partner Cross-Cloud Interconnect [!fact]。Databricks 都行喺 Google Cloud，但功能上有時落後過佢喺 AWS／Azure 嘅版本（據二手報道）。`,
          en: `**Merlion Mart Group** [!illus]: a Singapore-headquartered retail and e-commerce group with five brands. The data platform is Databricks on AWS (15 months left on contract) with a strong data-engineering team. The CMO wants two things: to recognise the same customer across brands (customer 360) and to use agents to cut campaign lead time from two weeks to two days. The year-end peak season is five months away.

Relevant product facts: catalog federation in the borderless Lakehouse supports Databricks Unity Catalog and AWS Glue (GA, 2 November 2026); a flat-rate Partner Cross-Cloud Interconnect exists for AWS [!fact]. Databricks also runs on Google Cloud, though features there are reported to lag its AWS and Azure versions at times.`,
        },
        facts: [
          { k: { zh: 'Data platform', en: 'Data platform' }, v: { zh: 'Databricks on AWS，仲有 15 個月', en: 'Databricks on AWS, 15 months left' } },
          { k: { zh: '買家', en: 'Buyer' }, v: { zh: 'CMO，有自己預算', en: 'CMO, own budget' } },
          { k: { zh: 'Data team', en: 'Data team' }, v: { zh: '向 CTO 匯報，鍾意 Databricks', en: 'reports to CTO, likes Databricks' } },
          { k: { zh: '時限', en: 'Deadline' }, v: { zh: '5 個月後促銷季', en: 'peak season in 5 months' } },
          { k: { zh: 'Google footprint', en: 'Google footprint' }, v: { zh: 'BI 用 Looker；廣告投放用 Google', en: 'Looker for BI; advertising on Google' } },
          { k: { zh: 'Partner', en: 'Partner' }, v: { zh: '未有', en: 'none yet' } },
        ],
        steps: [
          {
            prompt: { zh: `CMO 話：「我有預算，唔使理 IT，你哋直接幫我做。」你點回應？`, en: `The CMO says: "I have the budget; ignore IT and just build it for me." How do you respond?` },
            options: [
              { label: { zh: '照做。Economic buyer 講咗，就係咁', en: 'Do it. The economic buyer has spoken' }, score: 0, feedback: { zh: `CMO 嘅 data 喺 data team 手上。冇佢哋開 permission，你連 pilot 都做唔到；有佢哋反對，你過唔到 CTO 嘅 architecture 評審。業務線主導嘅 deal 最常見嘅死法就係呢個。`, en: `The CMO's data is in the data team's hands. Without their access you cannot even run the pilot; with their opposition you will not pass the CTO's architecture review. This is the most common death of a business-led deal.` } },
              { label: { zh: '接受 CMO 做 sponsor，但請佢幫你約 data team 主管，以「喺 Databricks 之上加嘢，唔係取代」嘅姿態入去', en: 'Accept the CMO as sponsor, but ask her to set up a meeting with the head of data, entering as "adding on top of Databricks, not replacing it"' }, score: 2, feedback: { zh: `你用 economic buyer 嘅權力打開門，但用共存嘅姿態保護 technical evaluator 嘅投資。data team 由潛在 blocker 變成設計參與者。`, en: `You use the economic buyer's authority to open the door, and coexistence to protect the technical evaluator's investment. The data team moves from potential blocker to design participant.` } },
              { label: { zh: '先同 CTO 傾，等佢同意先返嚟搵 CMO', en: 'Talk to the CTO first and return to the CMO once he agrees' }, score: 1, feedback: { zh: `尊重 IT 係啱嘅，但你將主導權交咗畀冇時限壓力嘅一方。五個月好快過。要兩邊同時行。`, en: `Respecting IT is right, but you hand the initiative to the side with no deadline pressure. Five months pass quickly. Work both in parallel.` } },
            ],
          },
          {
            prompt: { zh: `Data team 主管問：「Agent Bricks 都做到 agent，Gemini model 我哋喺 Databricks 都叫到。點解要多一個 platform？」`, en: `The head of data asks: "Agent Bricks builds agents too, and we can call Gemini models from Databricks. Why add another platform?"` },
            options: [
              { label: { zh: '話 Databricks 嘅 agent 產品唔成熟', en: 'Say Databricks’ agent products are immature' }, score: 0, feedback: { zh: `你冇證據，而且佢比你更熟 Databricks。攻擊佢揀嘅 platform 只會令佢企硬。`, en: `You have no evidence and he knows Databricks better than you. Attacking the platform he chose only hardens him.` } },
              { label: { zh: '承認喺 data engineer 砌嘅 agent 上面 Databricks 係合理選擇；然後指出 CMO 嘅用例需要嘅係行銷人員自己用嘅工具、同廣告同分析 data 嘅連接，同一個做過零售行銷嘅 partner。建議用同一套 success criteria 比較', en: 'Concede that for agents built by data engineers Databricks is a reasonable choice; then point out that the CMO’s use case needs a tool marketers use themselves, a link to advertising and analytics data, and a partner who has done retail marketing. Propose comparing on the same success criteria' }, score: 2, feedback: { zh: `承認 competitor 啱嘅地方，你之後講嘅嘢先有人信。差異化唔係 model （兩邊都叫到 Gemini），係 user 係邊個、data 喺邊、同邊個幫手落地。Google 廣告同分析 data 匯出去 BigQuery 係長期存在嘅功能，但呢個入門網站嘅研究冇重新核實，入去之前自己確認 [!assume]。`, en: `Conceding where the competitor is right is what makes the rest believable. The differentiator is not the model (both can call Gemini) but who the user is, where the data lives and who helps land it. Export of Google advertising and analytics data to BigQuery is a long-standing capability, but this portal's research did not re-verify it; confirm before the meeting [!assume].` } },
              { label: { zh: '建議將所有 data 搬去 BigQuery，一勞永逸', en: 'Propose moving all the data to BigQuery once and for all' }, score: 0, feedback: { zh: `仲有 15 個月約、團隊滿意、五個月時限。migration 喺呢度係三重錯誤。`, en: `Fifteen months left on contract, a satisfied team, a five-month deadline. Migration here is wrong three times over.` } },
            ],
          },
          {
            prompt: { zh: `要揀 partner。三個候選。`, en: `A partner must be chosen. Three candidates.` },
            options: [
              { label: { zh: '全球 GSI：規模大，零售 practice 喺歐美，區內團隊主要做 SAP', en: 'A global GSI: large, retail practice in Europe and the US, regional team mostly SAP' }, score: 0, feedback: { zh: `IP 喺另一個洲、區內 bench 做唔同嘅嘢。五個月內佢哋仲組緊團隊。`, en: `The IP is on another continent and the regional bench does something else. In five months they will still be assembling the team.` } },
              { label: { zh: '區內行銷分析 boutique：有零售 customer 360 data model、識 CMO 嘅團隊、30 人、Google 同 Databricks 都做', en: 'A regional marketing-analytics boutique: has a retail customer-360 data model, knows the CMO’s team, 30 people, works on both Google and Databricks' }, score: 2, feedback: { zh: `行業 IP、同 economic buyer 嘅關係、兩個 platform 都識（對共存方案正好）。風險係 30 人嘅 bench：要具名確認邊個人幾時可以開工，同埋促銷季前有冇其他項目搶人。`, en: `Industry IP, a relationship with the economic buyer, and fluency on both platforms (ideal for coexistence). The risk is a 30-person bench: confirm by name who starts when and whether another project competes for them before peak.` } },
              { label: { zh: 'Databricks 專門嘅 data engineering 公司：data team 嘅現任 partner', en: 'A Databricks-specialist data-engineering firm: the data team’s current partner' }, score: 1, feedback: { zh: `Data team 信佢，有 MSA。但佢冇行銷 IP，而且佢嘅自然傾向係全部喺 Databricks 做。可以做 data 層嘅合作方，唔適合帶頭。`, en: `The data team trusts it and it has an MSA. But it has no marketing IP and its natural instinct is to do everything on Databricks. A possible collaborator on the data layer, not the lead.` } },
            ],
          },
          {
            prompt: { zh: `設計 pilot。CMO 想要嘅 success criteria 係「campaign 效果好咗」。`, en: `Designing the pilot. The CMO's proposed success criterion is "campaigns perform better".` },
            options: [
              { label: { zh: '接受，CMO 開心最重要', en: 'Accept it; a happy CMO matters most' }, score: 0, feedback: { zh: `促銷季本身就會令數字升。冇對照組，冇人分得清係 agent 嘅功勞定係季節。CFO 一問就答唔到。`, en: `The peak season will lift the numbers on its own. Without a control group nobody can separate the agents from the season, and the CFO's first question goes unanswered.` } },
              { label: { zh: '兩個標準：（1）campaign 由構思到 go-live 嘅時間，由 10 個工作天減到 ≤ 2；（2）用 holdout 對照組量度 agent 產生嘅名單同人手名單嘅 conversion rate 差異', en: 'Two criteria: (1) campaign lead time from idea to launch, from 10 working days to ≤ 2; (2) conversion of agent-built audiences against hand-built ones, measured with a holdout control group' }, score: 2, feedback: { zh: `第一個標準量效率，唔受季節影響。第二個用對照組隔離效果。兩個都有 baseline、有數字。Holdout 係行銷界量度 incremental 嘅標準做法 [!conv]。`, en: `The first measures efficiency and is unaffected by the season. The second isolates the effect with a control. Both have a baseline and a number. A holdout is the standard way to measure incrementality in marketing [!conv].` } },
              { label: { zh: '用技術 metric：identity 配對準確率同 query latency', en: 'Use technical metrics: identity-match accuracy and query latency' }, score: 1, feedback: { zh: `呢啲係必要嘅內部檢查，但 CMO 唔會為「配對準確率」批 production 預算。可以做第三、四個標準，唔可以做頭兩個。`, en: `These are necessary internal checks, but a CMO does not approve a production budget for "match accuracy". They can be criteria three and four, not one and two.` } },
            ],
          },
        ],
        debrief: {
          zh: `**可以帶走嘅原則：業務線主導嘅 deal，economic buyer 同 data 擁有人係兩個人；用前者嘅權力開門，用共存保護後者嘅投資，兩邊要同時行。** 另外：承認 competitor 喺邊度係啱嘅（data engineer 砌嘅 agent 留喺 Databricks 做係合理），你喺其他地方講嘅嘢先有人信；同埋行銷用例嘅 success criteria 一定要有對照組。`,
          en: `**The transferable principle: in a business-led deal the economic buyer and the data owner are two different people; use the first's authority to open the door and coexistence to protect the second's investment, working both at once.** Also: concede where the competitor is right (agents built by data engineers staying on Databricks is reasonable) so the rest of what you say is believed; and success criteria for marketing use cases must include a control group.`,
        },
      },
    },

    { t: 'say', audience: { zh: '面試：講一個你會點樣喺 Microsoft 客戶度贏 agent workload', en: 'Interview: how would you win an agent workload at a Microsoft-standardised customer' },
      en: `I would not compete with Copilot for seats; in a Microsoft-standardised company that is their home ground. I would look for a process workload the bundle does not cover, say claims handling, and come in with a partner who already has the claims data model and the relationship with the COO. The design leaves Snowflake and SharePoint where they are: agents read the documents through connectors and the Iceberg tables through catalog federation, which went GA in November. Then I would agree success criteria with the COO before the pilot starts, so that when Microsoft says "we can do that too", there is a signed yardstick to measure both of us against.`,
      zh: `我唔會同 Copilot 爭座位；喺一間 Microsoft 標準嘅公司，嗰度係佢主場。我會搵一個捆綁蓋唔到嘅流程 workload，例如 claims 處理，帶一個已經有 claims data model、又識 COO 嘅 partner 入去。設計上 Snowflake 同 SharePoint 都唔郁：agent 經 connector 讀文件，經 catalog federation 讀 Iceberg 表，呢個功能 11 月 GA。之後喺 pilot 開始之前同 COO 定好 success criteria，等 Microsoft 話「我哋都做到」嗰陣，有一把簽咗名嘅尺去量兩邊。` },

    {
      t: 'quiz', id: 'quiz:deals/scenarios',
      questions: [
        {
          q: { zh: '保險案例入面，點解唔可以同客講「cross-cloud 讀 Snowflake 零 egress 成本」？', en: 'In the insurance case, why can you not tell the customer "zero egress cost reading Snowflake across clouds"?' },
          options: [
            { zh: '因為 catalog federation 仲係 Preview', en: 'Because catalog federation is still in Preview' },
            { zh: '因為文件記載嘅定額收費 cross-cloud interconnect 係對 AWS，而呢個客嘅 Snowflake 喺 Azure；成本同 latency 要喺 pilot 量度', en: 'Because the documented flat-rate cross-cloud interconnect is for AWS, and this customer’s Snowflake is on Azure; cost and latency must be measured in the pilot' },
            { zh: '因為 Snowflake 唔支援 Iceberg', en: 'Because Snowflake does not support Iceberg' },
            { zh: '因為 BigQuery 讀唔到其他雲嘅 data', en: 'Because BigQuery cannot read data in other clouds' },
          ],
          answer: 1,
          explain: { zh: `Snowflake Horizon 嘅 catalog federation 同 cross-cloud caching 都係 GA（2026-11-02）[!fact]。但研究 file 記載嘅 Partner Cross-Cloud Interconnect 係對 AWS [!fact]。客嘅 Snowflake 喺 Azure，所以 network 成本係一個要量度嘅風險，唔係一個可以承諾嘅數字。`, en: `Catalog federation with Snowflake Horizon and cross-cloud caching are both GA (2026-11-02) [!fact]. But the Partner Cross-Cloud Interconnect documented in the research is for AWS [!fact]. The customer's Snowflake is on Azure, so network cost is a risk to measure, not a number to promise.` },
        },
        {
          q: { zh: 'Microsoft 提出將 Copilot 同 Foundry 加入現有 EA。以下邊個回應最好？', en: 'Microsoft offers to add Copilot and Foundry to the existing EA. Which response is best?' },
          options: [
            { zh: '將 platform 價錢減到同 Microsoft 一樣', en: 'Match Microsoft’s price on the platform' },
            { zh: '將範圍收窄到一個流程 workload，同意 Copilot 留低，提出用同一套 success criteria 比較', en: 'Narrow the scope to one process workload, agree Copilot stays, and propose comparing on the same success criteria' },
            { zh: '話畀客聽 OpenAI 已經唔係 Azure 獨家', en: 'Tell the customer that OpenAI is no longer exclusive to Azure' },
            { zh: '要求客取消 EA', en: 'Ask the customer to cancel the EA' },
          ],
          answer: 1,
          explain: { zh: `捆綁嘅邊際價錢你鬥唔過，而且 partner manager 冇權承諾 platform discount。可以贏嘅係一個捆綁冇蓋到嘅 workload，同一把雙方同意嘅尺。`, en: `You cannot beat a bundle on marginal price, and a partner manager has no authority over platform discount. What can be won is a workload the bundle does not cover, and a yardstick both sides agreed.` },
        },
        {
          q: { zh: '銀行案例：點解揀反 fraud 做入場位，而唔係金額更大嘅核心現代化？', en: 'Bank case: why enter through fraud rather than the larger core modernisation?' },
          options: [
            { zh: '因為反 fraud 技術上最簡單', en: 'Because fraud is technically simplest' },
            { zh: '因為反 fraud 有業務 sponsor、有可量度嘅損失、冇現任方案，而且佢嘅 data pipeline 之後服務到核心', en: 'Because fraud has a business sponsor, a measurable loss and no incumbent solution, and its pipelines later serve the core' },
            { zh: '因為 GSI 唔識做反 fraud', en: 'Because the GSI cannot do fraud' },
            { zh: '因為 regulator 唔理反 fraud', en: 'Because regulators ignore fraud systems' },
          ],
          answer: 1,
          explain: { zh: `入場位睇三樣：sponsor、金額、有冇人佔住。核心現代化三樣都對你不利（藍圖喺一間計 AWS 數嘅 GSI 手）。反 fraud 唔簡單，亦一樣要過風險評審。`, en: `An entry point is judged on three things: sponsor, monetary value, whether someone already holds it. Core modernisation is against you on all three (the blueprint is held by a GSI measured on AWS). Fraud is not simple and must pass risk review like anything else.` },
        },
        {
          q: { zh: '零售案例：data team 主管話「Agent Bricks 都做到」。點解「承認佢部分啱」係好策略？', en: 'Retail case: the head of data says "Agent Bricks can do this". Why is conceding that he is partly right a good strategy?' },
          options: [
            { zh: '因為 Google 同 Databricks 係合作 partner，唔可以批評', en: 'Because Google and Databricks are partners and criticism is forbidden' },
            { zh: '因為佢真係部分啱，而且你承認咗，之後講 user、data 來源同 partner IP 嘅差異先有人信', en: 'Because he is partly right, and conceding it is what makes your points on users, data sources and partner IP believable' },
            { zh: '因為咁樣可以拖時間', en: 'Because it buys time' },
            { zh: '因為 CMO 會決定一切，data team 嘅意見唔重要', en: 'Because the CMO decides everything and the data team’s view does not matter' },
          ],
          answer: 1,
          explain: { zh: `Technical evaluator 比你更熟佢自己嘅 platform。你否定佢，佢會變 blocker；你承認佢啱嘅地方，佢會聽你講唔同嘅地方。而且有時留喺 Databricks 做真係啱嘅答案，早知好過遲知。`, en: `The technical evaluator knows his platform better than you. Deny him and he becomes a blocker; concede where he is right and he listens to where you differ. And sometimes staying on Databricks really is the right answer; better to learn it early.` },
        },
        {
          q: { zh: '三個案例嘅共通點係乜？', en: 'What do the three cases have in common?' },
          options: [
            { zh: '全部都係取代現任 data warehouse', en: 'All displace the incumbent warehouse' },
            { zh: '全部都係以共存入場：現有投資留低，攞一個有業務 sponsor 嘅新 workload，用 partner 帶路', en: 'All enter by coexistence: existing investments stay, a new workload with a business sponsor is taken, and a partner opens the door' },
            { zh: '全部都係靠價錢贏', en: 'All are won on price' },
            { zh: '全部都由 CIO 做 economic buyer', en: 'In all of them the CIO is the economic buyer' },
          ],
          answer: 1,
          explain: { zh: `Snowflake、Teradata／Oracle、Databricks 喺第一步都冇被取代。三個 economic buyer 都喺業務線（COO、Head of Fraud／CRO、CMO）。三個案例都係 partner 嘅關係或者 IP 決定咗入唔入到去。`, en: `Snowflake, Teradata and Oracle, and Databricks are all left in place at the first step. All three economic buyers sit in the business line (COO, Head of Fraud and CRO, CMO). In all three, the partner's relationship or IP decides whether you get in.` },
        },
      ],
    },
    {
      t: 'sources',
      items: [
        { label: 'Lakehouse release notes (catalog federation providers GA and cross-cloud caching GA, 2026-11-02; Iceberg security GA 2026-11-18)', url: 'https://docs.cloud.google.com/lakehouse/docs/release-notes', date: '2026-12-12' },
        { label: 'Google Cloud Blog — Introducing the borderless Lakehouse', url: 'https://cloud.google.com/blog/products/data-analytics/introducing-the-borderless-lakehouse', date: '2026-12-12' },
        { label: 'Lakehouse for Apache Iceberg (formerly BigLake) — product page', url: 'https://cloud.google.com/products/lakehouse', date: '2026-12-12' },
        { label: 'Gemini Enterprise docs — connectors and data stores (federated vs ingested, ACL sync)', url: 'https://docs.cloud.google.com/gemini/enterprise/docs/connectors/introduction-to-connectors-and-data-stores', date: '2026-12-12' },
        { label: 'Gemini for business FAQ (app vs platform bought separately; controls)', url: 'https://cloud.google.com/gemini/faq', date: '2026-12-12' },
        { label: 'Agent Identity overview (SPIFFE-based)', url: 'https://docs.cloud.google.com/gemini-enterprise-agent-platform/govern/agent-identity-overview', date: '2026-12-12' },
        { label: 'Model Armor overview', url: 'https://docs.cloud.google.com/model-armor/overview', date: '2026-12-12' },
        { label: 'Microsoft Foundry — product page', url: 'https://azure.microsoft.com/en-us/products/ai-foundry', date: '2026-12-12' },
        { label: 'Directions on Microsoft — M365 E7 at US$99 per user per month', url: 'https://www.directionsonmicrosoft.com/m365-e7-to-launch-may-1-for-99-per-user-per-month/', date: '2026-12-12' },
        { label: 'Google Cloud Blog — Partner consumption packs (PSF, DAF)', url: 'https://cloud.google.com/blog/topics/partners/partner-consumption-packs-accelerate-journey-to-the-cloud', date: '2026-12-12' },
        { label: 'CRN Asia — Google Cloud US$750M partner bet, GET programme and FDEs', url: 'https://www.crnasia.com/news-network/2026/google-cloud-s-750m-partner-bet-scaling-gemini-ai-with-fdes', date: '2026-12-12' },
        { label: 'MAS — Guidelines on Outsourcing (Banks)', url: 'https://www.mas.gov.sg/regulation/guidelines/guidelines-on-outsourcing-banks', date: '2026-12-12' },
        { label: 'Database Migration Service overview (Oracle to AlloyDB)', url: 'https://docs.cloud.google.com/database-migration/docs/overview', date: '2026-12-12' },
        { label: 'Datastream overview (CDC sources and destinations)', url: 'https://docs.cloud.google.com/datastream/docs/overview', date: '2026-12-12' },
        { label: 'BigQuery Migration Service introduction (Teradata and other sources)', url: 'https://docs.cloud.google.com/bigquery/docs/migration-intro', date: '2026-12-12' },
        { label: 'BigQuery continuous queries introduction', url: 'https://docs.cloud.google.com/bigquery/docs/continuous-queries-introduction', date: '2026-12-12' },
        { label: 'Databricks pricing (Agent Bricks naming)', url: 'https://www.databricks.com/product/pricing', date: '2026-12-12' },
      ],
    },
  ],
};
