import type { Chapter, Source } from '../../types';

const t = (zh: string, en: string) => ({ zh, en });
const D = '2026-12-12';
const s = (label: string, url: string): Source => ({ label, url, date: D });

const S = {
  search: s('Agent Search on Gemini platform (formerly Vertex AI Search)', 'https://cloud.google.com/products/gemini-enterprise-agent-platform/agent-search'),
  names: s('Gemini platform docs: name changes (Vector Search → Agent Retrieval)', 'https://docs.cloud.google.com/gemini/platform/name-changes'),
  overview: s('Gemini platform docs: overview', 'https://docs.cloud.google.com/gemini/platform/overview'),
  bqVec: s('BigQuery docs: introduction to vector search', 'https://docs.cloud.google.com/bigquery/docs/vector-search-intro'),
  bqGen: s('BigQuery docs: generative AI overview (AI functions)', 'https://docs.cloud.google.com/bigquery/docs/generative-ai-overview'),
  bqRel: s('BigQuery release notes', 'https://docs.cloud.google.com/bigquery/docs/release-notes'),
  bqCa: s('BigQuery docs: conversational analytics and data agents', 'https://docs.cloud.google.com/bigquery/docs/conversational-analytics'),
  caApi: s('Conversational Analytics API overview', 'https://docs.cloud.google.com/gemini/data-agents/conversational-analytics-api/overview'),
  lookerCa: s('Looker docs: Conversational Analytics overview', 'https://docs.cloud.google.com/looker/docs/conversational-analytics-overview'),
  scann: s('AlloyDB docs: create a ScaNN index', 'https://docs.cloud.google.com/alloydb/docs/ai/create-scann-index'),
  spVec: s('Spanner docs: approximate nearest neighbours', 'https://docs.cloud.google.com/spanner/docs/find-approximate-nearest-neighbors'),
  spGraph: s('Spanner docs: Spanner Graph overview', 'https://docs.cloud.google.com/spanner/docs/graph/overview'),
  kc: s('Knowledge Catalog docs: introduction', 'https://docs.cloud.google.com/knowledge-catalog/docs/introduction'),
  a2a: s('A2A protocol site (v1.0)', 'https://a2a-protocol.org/latest/'),
  a2aBlog: s('A2A blog (Agentic AI Foundation, Aug 2026)', 'https://a2a-protocol.org/latest/blog/'),
  mcp: s('Google Cloud: supported remote MCP servers', 'https://docs.cloud.google.com/mcp/supported-products'),
  adk: s('Agent Development Kit docs (adk.dev)', 'https://adk.dev/'),
  identity: s('Agent Identity overview', 'https://docs.cloud.google.com/gemini-enterprise-agent-platform/govern/agent-identity-overview'),
  geConn: s('Gemini Enterprise docs: connectors and data stores', 'https://docs.cloud.google.com/gemini/enterprise/docs/connectors/introduction-to-connectors-and-data-stores'),
  plugins: s('Blog: Introducing partner plugins', 'https://cloud.google.com/blog/topics/partners/introducing-partner-plugins'),
  whatsNew: s('Blog: What\'s new with the Gemini agent (9 Dec 2026)', 'https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent'),
  wrap: s('Blog: Google Cloud Next 2026 wrap-up', 'https://cloud.google.com/blog/topics/google-cloud-next/google-cloud-next-2026-wrap-up'),
  updates: s('Blog: latest updates in Gemini this month (Dec 2026)', 'https://cloud.google.com/blog/products/ai-machine-learning/sharing-the-latest-updates-in-gemini-this-month'),
  price: s('Gemini platform pricing (embeddings, grounding)', 'https://cloud.google.com/gemini-enterprise-agent-platform/generative-ai/pricing'),
};

export const chapter: Chapter = {
  id: 'ai/rag-agents',
  title: t('RAG、vector retrieval 與 Agent orchestration', 'RAG, vector retrieval and agent orchestration'),
  summary: t(
    '你識砌 RAG demo。呢章講企業版難喺邊：permission、新鮮度、表格、評估；vector 喺 Google Cloud 應該住喺邊個產品；MCP 同 A2A 點分點合；同埋最重要嘅一題：企業 agent 點樣 security 咁接 CRM、ERP、文件庫、database、data warehouse 同 API。',
    'You can build a RAG demo. This chapter covers where the enterprise version is hard: permissions, freshness, tables, evaluation; which Google Cloud product your vectors should live in; how MCP and A2A differ and combine; and the central question of how an enterprise agent safely reaches CRM, ERP, document stores, databases, the warehouse and APIs.',
  ),
  minutes: 40,
  outcomes: [
    t('指出企業 RAG 四個常見失效（過期、表格、permission 洩漏、冇引用）各自喺 pipeline 邊一步種低', 'Locate where in the pipeline each of four common enterprise RAG failures (stale, tables, ACL leak, no citation) originates'),
    t('為一個 workload 揀 vector 應該放喺 Agent Search、Agent Retrieval、BigQuery、AlloyDB 定 Spanner，並講得出理由', 'Choose between Agent Search, Agent Retrieval, BigQuery, AlloyDB and Spanner for a vector workload, with reasons'),
    t('準確講出 MCP 同 A2A 嘅分別，同埋點樣一齊用', 'State precisely how MCP and A2A differ and how they are used together'),
    t('畫得出一個企業 agent 接六類系統嘅 architecture，講清楚每條線用乜機制、用邊個 identity、邊度要人手批准', 'Sketch an enterprise agent reaching six kinds of system and say which mechanism, whose identity and where human approval applies on each line'),
  ],
  blocks: [
    { t: 'p', body: t(
      '你做過 RAG：切 chunk、embedding、top-k、塞入 prompt。企業版嘅分別唔喺呢四步，喺四步之間嘅縫：**邊個有權睇邊個 chunk**、**源文件改咗 index 知唔知**、**表格切完仲係咪表格**、**答案出自邊度**。呢啲全部係 data engineering 同 governance 問題，唔係 model 問題。對 partner 嚟講，亦即係大部分服務收入嘅所在。',
      'You have built RAG: chunk, embed, top-k, stuff the prompt. The enterprise version differs not in those four steps but in the seams between them: **who may see which chunk**, **whether the index knows the source changed**, **whether a table is still a table after chunking**, and **where the answer came from**. All of these are data-engineering and governance problems, not model problems. For a partner, that is also where most of the services revenue is.',
    ) },

    { t: 'h', id: 'rag', text: t('企業 RAG：難嘅部分', 'Enterprise RAG: the hard parts') },
    { t: 'widget', id: 'ai/rag-pipeline', title: t('企業 RAG pipeline', 'The enterprise RAG pipeline'), caption: t('八個步驟：三個喺建 index 時、五個喺 query 時。揀一個失效模式，睇佢喺邊一步種低。留意 permission 要喺兩個位處理：同步時收集，retrieval 時執行。', 'Eight steps: three at index time, five at query time. Pick a failure mode to see where it originates. Note that permissions are handled in two places: captured at sync, enforced at retrieval.') },
    { t: 'concept', c: {
      id: 'acl-trimming', en: 'Permission-aware retrieval (ACL trimming)',
      title: t('Permission 感知 retrieval （ACL trimming）', 'Permission-aware retrieval (ACL trimming)'),
      oneLine: t('Retrieval 結果要按**提問嗰個 user**喺源系統嘅 permission filter：佢喺 SharePoint 開唔到嘅文件，agent 都唔可以用嚟答佢。', 'Retrieval results are filtered by the permissions of **the user asking** in the source system: a document they cannot open in SharePoint must not be used to answer them.'),
      plain: t('建 index 時，連每份文件嘅 ACL（邊啲人、邊啲群組可讀）一齊同步；亦要同步 identity 對照（SharePoint 嘅 user = Google 嘅邊個）。query 時，系統先搵出 user 屬於邊啲群組，再只喺佢有權睇嘅 chunk 入面搜尋。重點係**filter 要喺 retrieval 入面做**，唔係攞完結果先篩，更加唔係靠 prompt。', 'At index time each document\'s ACL (which people and groups may read it) is synced with it, along with identity mapping (which Google identity a SharePoint user corresponds to). At query time the system resolves the user\'s groups, then searches only among chunks they may read. The point is that **filtering happens inside retrieval**, not after the results are fetched, and certainly not through the prompt.'),
      analogy: t('圖書館嘅閉架書庫：管理員根據你張證嘅級別，淨係去你有權借嘅書架搵書。唔係將所有書攞出嚟，再叫你「唔好睇機密嗰幾本」。\n\n類比唔啱嘅位：真實 ACL 會不停變（人轉部門、文件改分享），所以 index 入面嘅 permission 會過期，要持續同步。', 'A closed-stack library: the librarian fetches only from shelves your card level allows. They do not bring out every book and ask you not to read the confidential ones.\n\nWhere the analogy breaks: real ACLs change constantly (people move teams, sharing changes), so the permissions held in the index go stale and need continuous sync.'),
      bridge: t('同多租戶 SaaS 入面每個 query 都要加 `WHERE tenant_id = ?` 一樣：隔離要喺 data 層強制，唔可以信應用層「記得加」。Postgres 嘅 row-level security 就係呢個諗法；ACL trimming 係佢喺搜尋 index 上嘅版本。', 'It is the same as adding `WHERE tenant_id = ?` to every query in multi-tenant SaaS: isolation is enforced at the data layer, not left to the application to remember. Postgres row-level security is this idea; ACL trimming is its version for a search index.'),
      flow: {
        cols: [
          { label: t('建 index', 'Index time'), nodes: [
            { id: 'src', label: 'SharePoint', sub: t('文件 + ACL', 'docs + ACLs'), kind: 'source', note: t('內容同 permission 一齊拉。只拉內容就已經輸咗。', 'Content and permissions are pulled together. Pulling content alone has already lost.') },
            { id: 'idp', label: t('Identity 對照', 'Identity map'), sub: 'Entra ID / Okta', kind: 'gov', note: t('將源系統嘅 user 同群組對去登入 identity。Gemini Enterprise 支援 Google Cloud Identity、Entra ID、Okta。[!fact]', 'Maps source-system users and groups to sign-in identities. Gemini Enterprise supports Google Cloud Identity, Entra ID and Okta. [!fact]') },
          ] },
          { nodes: [
            { id: 'idx', label: t('Index', 'Index'), sub: t('chunk + ACL 標籤', 'chunks + ACL tags'), kind: 'store', note: t('每個 chunk 帶住「邊啲群組可讀」。', 'Each chunk carries "which groups may read".') },
          ] },
          { label: t('Query', 'Query time'), nodes: [
            { id: 'user', label: t('User 提問', 'User asks'), sub: t('已登入', 'signed in'), kind: 'app' },
            { id: 'filter', label: t('按 user filter', 'Filter as user'), sub: t('先 filter，後排序', 'filter, then rank'), kind: 'gov', note: t('先收窄到 user 有權睇嘅 chunk，再搵 top-k。倒轉做（先 top-k 後 filter）會令結果好少，亦可能經排序洩漏資訊。', 'Narrow to chunks the user may read, then take the top-k. Doing it the other way (top-k, then filter) leaves few results and can leak information through ranking.') },
          ] },
          { nodes: [
            { id: 'llm', label: t('生成', 'Generate'), sub: t('只見到有權嘅內容', 'sees permitted content only'), kind: 'ai', note: t('Model 根本冇見過 user 冇權睇嘅嘢，所以冇嘢可以洩。', 'The model never sees what the user may not read, so there is nothing to leak.') },
          ] },
        ],
        edges: [
          { from: 'src', to: 'idx', animated: true }, { from: 'idp', to: 'idx', dashed: true }, { from: 'idx', to: 'filter' },
          { from: 'user', to: 'filter', animated: true }, { from: 'idp', to: 'filter', dashed: true, label: t('群組', 'groups') }, { from: 'filter', to: 'llm', animated: true },
        ],
      },
      example: t('一間銀行將 HR、compliance 同業務嘅 SharePoint 接入企業搜尋。客戶經理問「今年花紅 policy」，應該只見到公開俾全體員工嗰份，唔係薪酬委員會嘅草稿。兩份文件 vector 好相似；分得開佢哋嘅只有 ACL。[!illus]', 'A bank connects HR, compliance and business SharePoint sites to enterprise search. A relationship manager asking about "this year\'s bonus policy" should see only the all-staff version, not the remuneration committee\'s draft. The two documents have very similar vectors; only the ACL separates them. [!illus]'),
      why: t('企業搜尋項目最常見嘅叫停原因就係試行時有人搜到唔應該見到嘅嘢。而且問題通常唔係搜尋造成：文件本身一直都係過度分享，只係以前冇人搵得到。Agent 將「靠冇人知」嘅 security 變成零。', 'The most common reason an enterprise-search project is halted is someone finding something they should not during the pilot. And search usually did not cause it: the file was always overshared, just undiscoverable. An agent reduces security-by-obscurity to nothing.'),
      relates: [
        { label: 'Agent Search / Gemini Enterprise connectors', note: t('Connector 有 ACL 同 identity 同步，做文件級 permission；分 federated 同 ingested 兩種模式。[!fact]', 'Connectors sync ACLs and identity for document-level permissions, in federated and ingested modes. [!fact]'), href: '/gcp/ai/platform/' },
        { label: t('BigQuery row-level／column-level security', 'BigQuery row- and column-level security'), note: t('Structured data 嘅對應機制：以 user identity query，policy 自動生效。', 'The equivalent for structured data: query as the user and the policies apply automatically.') },
        { label: t('Identity 傳遞', 'Identity propagation'), note: t('ACL trimming 要知道「提問嘅係邊個」，即係 agent 要以 user identity 去攞 data。見下面。', 'ACL trimming needs to know who is asking, so the agent must fetch data as the user. See below.') },
      ],
      misconceptions: [
        { wrong: t('「喺 system prompt 寫明唔好洩露機密資料就得。」', '"Telling the model in the system prompt not to reveal confidential material is enough."'), right: t('內容一入 context，就冇可靠方法攔住。Prompt injection、改寫提問、或者 model 自己出錯都會洩。permission 一定要喺 retrieval 層強制。', 'Once content is in the context there is no reliable way to hold it back. Prompt injection, a rephrased question or plain model error will leak it. Permissions must be enforced at the retrieval layer.') },
        { wrong: t('「我哋用一個 service account 讀晒所有嘢，再喺應用層 filter。」', '"We read everything with one service account and filter in the application."'), right: t('即係將源系統花咗多年建立嘅 permission model，用你自己寫嘅 code 重做一次，而且一定會漂移。應該同步源系統嘅 ACL，或者以 user identity 即場 query （federated）。', 'That re-implements, in your own code, a permission model the source systems took years to build, and it will drift. Sync the source ACLs instead, or query live as the user (federated).') },
        { wrong: t('「permission 同步咗一次就得。」', '"Syncing permissions once is enough."'), right: t('人離職、轉部門、文件取消分享都要反映。permission 新鮮度同內容新鮮度一樣要監察；高度敏感嘅 data source 用 federated 模式即場查，唔好入 index。', 'Leavers, team moves and revoked shares must all be reflected. Permission freshness needs monitoring just like content freshness; for highly sensitive sources use federated mode and query live rather than indexing.') },
      ],
      levels: {
        l100: t('Agent 只可以用提問者本身有權睇嘅資料作答。', 'An agent may only answer from material the person asking is already allowed to see.'),
        l200: t('同步時連 ACL 同群組一齊入 index；query 時按 user 群組先 filter 再排序。Federated 模式係即場以 user identity 問源系統，permission 永遠最新但較慢、功能受源系統 API 所限；ingested 模式快、排序好，但 permission 有同步 latency。', 'ACLs and groups enter the index at sync; at query time results are filtered by the user\'s groups before ranking. Federated mode queries the source live as the user, so permissions are always current but it is slower and limited by the source API; ingested mode is fast and ranks better but permissions lag by the sync interval.'),
        l300: t('難位：(1) 巢狀群組同跨系統 identity 對照（Entra 群組 → Google identity）要展開；(2) 「任何有連結嘅人」呢類分享點處理；(3) filter 選擇性好高時，vector ANN index 嘅 recall 會跌（pre-filter 對 post-filter 嘅 trade-off）[!conv]；(4) 衍生內容：總結、embedding、cache、agent 記憶都要繼承來源 permission，否則 Memory 會變成旁路；(5) audit 要記錄「以邊個 identity retrieval 咗邊啲文件」。', 'The hard parts: (1) nested groups and cross-system identity mapping (Entra groups → Google identities) must be expanded; (2) how to treat "anyone with the link" sharing; (3) when filters are highly selective, ANN vector-index recall drops (the pre-filter vs post-filter trade-off) [!conv]; (4) derived content such as summaries, embeddings, caches and agent memory must inherit source permissions, or memory becomes a side channel; (5) audit must record which documents were retrieved under whose identity.'),
      },
      money: {
        google: t('Permission 處理得好，企業先肯將敏感 data source 接入，seat 同 query usage 先會擴大。', 'Only when permissions are handled well will enterprises connect sensitive sources, which is what expands seats and query volume.'),
        partner: t('Permission 同內容盤點、過度分享清理、identity 對照設計：通常係企業搜尋項目入面最大嘅一筆服務，而且喺任何 AI go-live 之前就要做。[!conv]', 'Permission and content audits, oversharing clean-up and identity-mapping design: usually the largest services line in an enterprise-search project, and needed before any AI goes live. [!conv]'),
      },
      say: 'Permissions have to be enforced inside retrieval, under the identity of the person asking. If restricted content reaches the model\'s context, no prompt will reliably keep it out of the answer.',
      check: {
        q: t('試行期間，一個實習生問 agent 一條普通問題，答案引用咗一份董事會文件。最可能嘅根本原因係？', 'During a pilot an intern asks an ordinary question and the answer cites a board paper. The most likely root cause?'),
        options: [t('Model hallucinate', 'The model hallucinated'), t('System prompt 寫得唔夠嚴', 'The system prompt was not strict enough'), t('Index 用一個高 permission service account 建立，retrieval 時冇按 user filter （或者份文件本身就過度分享）', 'The index was built with a privileged service account and retrieval is not filtered per user (or the file itself was overshared)'), t('Embedding model 太舊', 'The embedding model is outdated')],
        answer: 2,
        explain: t('引用到真文件就唔係 hallucination。內容入到 context 代表 retrieval 層冇按 user permission filter，或者源頭 permission 本身就錯。改 prompt 醫唔到。', 'A citation to a real document is not a hallucination. Content reaching the context means retrieval was not filtered by the user\'s permissions, or the source permission was wrong to begin with. A prompt change will not fix it.'),
      },
    } },
    { t: 'cards', cols: 2, items: [
      { title: t('新鮮度', 'Freshness'), kind: 'ingest', body: t('要同步三樣：新增、修改、**刪除**（同 permission 變更）。漏咗刪除，agent 會引用已撤回嘅 policy。監察「源頭修改時間 − index 時間」；對變得快或者好敏感嘅源頭用 federated 即場查。', 'Three things must sync: additions, changes and **deletions** (and permission changes). Miss deletions and the agent quotes withdrawn policies. Monitor source-modified minus indexed time; use federated live queries for fast-changing or sensitive sources.') },
      { title: t('表格同 PDF 嘅 chunking', 'Chunking tables and PDFs'), kind: 'transform', body: t('按固定字數切會將表格同表頭分開，數字就失去意思。用識版面嘅 parser（Agent Search 嘅 **Layout Parser**；BigQuery 嘅 `AI.PARSE_DOCUMENT`、`AI.CHUNK_DOCUMENT`，2026 年 GA [!fact]）。真正嘅表格 data （價目表、費率表）應該入 database，用 SQL 問。', 'Fixed-size chunking separates table cells from headers and the numbers lose meaning. Use a layout-aware parser (the **Layout Parser** in Agent Search; `AI.PARSE_DOCUMENT` and `AI.CHUNK_DOCUMENT` in BigQuery, GA in 2026 [!fact]). Truly tabular data (price lists, rate tables) belongs in a database and is asked in SQL.') },
      { title: t('Hybrid search', 'Hybrid search'), kind: 'analytics', body: t('Vector search 識意思，唔識精確字串：產品型號、contract 編號、人名、錯誤碼要關鍵字搜尋。企業內容充滿呢類字，所以 production 幾乎一定係 vector + 關鍵字合併（[[hybrid-search|hybrid search]]）。BigQuery 嘅 `AI.SEARCH` 支援 semantic 或者 hybrid。[!fact]', 'Vector search knows meaning, not exact strings: part numbers, contract IDs, names and error codes need keyword search. Enterprise content is full of them, so production is almost always vector plus keyword, merged ([[hybrid-search|hybrid search]]). `AI.SEARCH` in BigQuery supports semantic or hybrid. [!fact]') },
      { title: t('Reranking', 'Reranking'), kind: 'ai', body: t('第一輪 retrieval 求快求全（攞幾十個候選）；reranker 用貴啲嘅 model 逐個對住問題評分，淨返最好嘅幾個。通常係提升答案 quality 最抵嘅一步，因為 context 短咗、準咗，token 成本亦跌。[!conv] Google 有 ranking API 同 `AI.RANK`。', 'First-pass retrieval aims for speed and recall (a few dozen candidates); a reranker scores each against the question with a costlier model and keeps the best few. Usually the cheapest quality gain available, because the context gets shorter and sharper and token cost falls too. [!conv] Google offers a ranking API and `AI.RANK`.') },
      { title: t('引用', 'Citations'), kind: 'gov', body: t('受監管行業唔收冇出處嘅答案。Chunk 要帶住文件、頁、段；生成時逐個結論引用；用 **check-grounding API** 驗證每句有冇來源支持。引用亦係俾 user 自己核對嘅最平方法。', 'Regulated industries will not accept an unsourced answer. Chunks must carry document, page and section; generation cites per claim; the **check-grounding API** verifies each sentence is supported. Citations are also the cheapest way to let users check for themselves.') },
      { title: t('評估', 'Evaluation'), kind: 'gov', body: t('分開量度 retrieval 同生成。retrieval：啱嘅文件有冇喺 top-k 入面（recall@k）。生成：答案有冇根據（groundedness）、啱唔啱、有冇引用。冇一個由業務專家寫嘅「問題 + 標準答案 + 來源」評估集，就冇辦法知改咗 chunking 之後係好咗定差咗。詳見[governance 章](/gcp/ai/governance/)。', 'Measure retrieval and generation separately. Retrieval: is the right document in the top-k (recall@k). Generation: is the answer grounded, correct and cited. Without an evaluation set of question, reference answer and source written by business experts, you cannot tell whether a chunking change helped or hurt. See the [governance chapter](/gcp/ai/governance/).') },
    ] },

    { t: 'h', id: 'vectors', text: t('Vector 應該住喺邊：一個產品選擇', 'Where vectors should live: a product choice') },
    { t: 'p', body: t(
      'Embedding 同 ANN 你識。喺 Google Cloud 要答嘅係另一條問題：**vector 放喺邊個產品**。Google 有五個答案，因為佢將 vector search 當成一種功能加入每個 data product，而唔係只賣一個 vector 庫。揀法好簡單：**vector 跟 data 走**。data 已經喺邊、要同乜嘢 join、要幾快，決定晒。',
      'You know embeddings and ANN. On Google Cloud the question is a different one: **which product holds the vectors**. Google has five answers, because it added vector search as a feature of every data product instead of selling only a vector store. The selection rule is simple: **vectors follow the data**. Where the data already lives, what it must join to, and how fast it must answer decide it.',
    ) },
    { t: 'matrix', m: {
      title: t('五個放 vector 嘅地方', 'Five places to keep vectors'),
      cols: [t('', ''), t('係乜', 'What it is'), t('最啱', 'Best for'), t('代價', 'The cost'), t('要知嘅事實', 'Facts to know')],
      rows: [
        { head: 'Agent Search', cells: [
          t('全 managed retrieval pipeline（前稱 Vertex AI Search）。你見唔到 vector。', 'Fully managed retrieval pipeline (formerly Vertex AI Search). You never see the vectors.'),
          t('文件搜尋同 RAG，要快 go-live、要 permission 同 connector。', 'Document search and RAG that must ship fast with permissions and connectors.'),
          t('控制權最少；按 query 計。', 'Least control; priced per query.'),
          t('有 Layout Parser、ranking、grounded-generation、check-grounding API。[!fact]', 'Layout Parser, ranking, grounded-generation and check-grounding APIs. [!fact]'),
        ] },
        { head: 'Agent Retrieval', cells: [
          t('專用 vector database （前稱 Vertex AI Vector Search／Vector Search 2.0）。', 'The purpose-built vector database (formerly Vertex AI Vector Search / Vector Search 2.0).'),
          t('面向 user、低 latency、超大規模嘅語意搜尋同推薦。', 'User-facing, low-latency, very large-scale semantic search and recommendations.'),
          t('Vector 同業務 data 分開：自己同步，冇 SQL join。', 'Vectors live apart from business data: you own the sync, and there are no SQL joins.'),
          t('文件入面兩個名並存：「Vector search」同「Agent retrieval」。[!fact]', 'Both names coexist in the docs: "Vector search" and "Agent retrieval". [!fact]'),
        ] },
        { head: 'BigQuery', cells: [
          t('`VECTOR_SEARCH`、`AI.SEARCH`、`CREATE VECTOR INDEX`：vector 係表入面一個 column。', '`VECTOR_SEARCH`, `AI.SEARCH`, `CREATE VECTOR INDEX`: the vector is a column in a table.'),
          t('分析型：同幾十億行業務 data join、dedup、clustering、batch 配對。', 'Analytical: joins with billions of business rows, dedup, clustering, batch matching.'),
          t('以秒計嘅 latency，唔啱 real-time serving。[!conv]', 'Latency in seconds; wrong for interactive serving. [!conv]'),
          t('Index 類型 IVF 同基於 ScaNN 嘅；有自動 embedding 生成（GA）；**Standard edition 冇 vector index**。[!fact]', 'Index types IVF and a ScaNN-based one; autonomous embedding generation (GA); **no vector indexes on Standard edition**. [!fact]'),
        ] },
        { head: 'AlloyDB (ScaNN)', cells: [
          t('PostgreSQL 相容 database，`alloydb_scann` index 加 pgvector。', 'A PostgreSQL-compatible database with the `alloydb_scann` index plus pgvector.'),
          t('Vector 同 transaction data 同一個庫：同一個 transaction 寫入，SQL filter + vector 一齊。', 'Vectors beside transactional data: written in the same transaction, SQL filters and vectors together.'),
          t('單一 primary 寫入；有 instance 成本下限。', 'Single-primary writes; an instance cost floor.'),
          t('ScaNN 比 HNSW 建 index 快、memory 細；Next \'26 公佈去到 100 億 vector （Preview）。[!fact]', 'ScaNN builds faster with less memory than HNSW; Next \'26 announced scale to 10 billion vectors (Preview). [!fact]'),
        ] },
        { head: 'Spanner', cells: [
          t('全球一致嘅分散式 SQL，內置 KNN + ANN vector search。', 'Globally consistent distributed SQL with built-in KNN + ANN vector search.'),
          t('Data 已經喺 Spanner；要 vector、Graph、全文搜尋喺同一個庫。', 'Data already in Spanner; vectors, Graph and full-text search wanted in one database.'),
          t('唔值得為咗 vector 先搬去 Spanner。', 'Not worth migrating to Spanner for vectors alone.'),
          t('Vector search 要 **Enterprise edition** 或以上。[!fact]', 'Vector search needs **Enterprise edition** or higher. [!fact]'),
        ] },
      ],
      caption: t('「專用 vector 庫一定快過 database 入面嘅 vector」呢個講法而家唔一定啱；差距視乎規模、filter 同 recall 要求，要用自己嘅 data 測。[!conv]', '"A dedicated vector store always beats vectors inside a database" no longer holds by default; the gap depends on scale, filters and recall targets and has to be tested on your own data. [!conv]'),
    } },
    { t: 'tree', tree: {
      id: 'tree:vector-home', title: t('我啲 vector 住喺邊？', 'Where do my vectors live?'),
      intro: t('由 data 重力開始問，唔係由「邊個 vector 庫最快」開始。', 'Start from data gravity, not from "which vector store is fastest".'),
      root: 'q1',
      nodes: {
        q1: { q: t('要搜尋嘅主要係文件（PDF、SharePoint、Drive），而且想盡快 go-live？', 'Is it mainly documents (PDFs, SharePoint, Drive), and do you want to ship fast?'), help: t('即係你唔想自己管解析、chunk、embedding、permission 同步。', 'Meaning you do not want to own parsing, chunking, embeddings and permission sync.'), options: [{ label: t('係', 'Yes'), next: 'r_search' }, { label: t('唔係，係 database／data warehouse 入面嘅 data，或者我要完全控制', 'No: it is data in a database / warehouse, or I want full control'), next: 'q2' }] },
        q2: { q: t('Vector search 要唔要同 transaction data real-time 一致（寫入即搜到、同一個 transaction）？', 'Must vector search be transactionally consistent with operational data (searchable on write, same transaction)?'), options: [{ label: t('要', 'Yes'), next: 'q3' }, { label: t('唔使', 'No'), next: 'q4' }] },
        q3: { q: t('Data 喺邊個營運 database （或者要全球多地寫入）？', 'Which operational database holds the data (or do you need multi-region writes)?'), options: [{ label: t('PostgreSQL／AlloyDB', 'PostgreSQL / AlloyDB'), next: 'r_alloy' }, { label: t('Spanner，或者要全球一致', 'Spanner, or global consistency is required'), next: 'r_spanner' }] },
        q4: { q: t('Query 係面向 user 嘅 real-time query （約 100 ms），定係分析／batch？', 'Are queries user-facing and interactive (about 100 ms), or analytical / batch?'), options: [{ label: t('分析／batch，要同業務表 join', 'Analytical / batch, joined to business tables'), next: 'r_bq' }, { label: t('Real-time，面向 user', 'Interactive, user-facing'), next: 'q5' }] },
        q5: { q: t('要唔要複雜 SQL filter／join（例如存貨、價錢、客戶資格）？', 'Do you need rich SQL filters / joins (stock, price, customer eligibility)?'), options: [{ label: t('要', 'Yes'), next: 'r_alloy' }, { label: t('唔使，純語意，規模好大', 'No: pure semantic, very large scale'), next: 'r_retrieval' }] },
        r_search: { result: 'Agent Search', why: t('成條 pipeline 由 Google 管：connector、Layout Parser、embedding、ACL、ranking。最快由文件去到有 permission、有引用嘅答案。', 'Google runs the whole pipeline: connectors, Layout Parser, embeddings, ACLs, ranking. The fastest route from documents to permissioned, cited answers.'), caveat: t('你調唔到太多。如果 retrieval quality 係你嘅核心競爭力，或者 query 量好大，要計數同考慮自己砌。', 'You cannot tune much. If retrieval quality is your core differentiator, or query volume is very high, do the sums and consider building.') },
        r_alloy: { result: 'AlloyDB (ScaNN index)', why: t('Vector 同行 data 同一個 transaction、同一句 SQL：filter 同 vector search 由同一個 planner 處理，冇同步問題。', 'Vectors and rows share a transaction and a SQL statement: one planner handles filters and vector search, and there is nothing to sync.'), caveat: t('寫入只有一個 primary。vector 量極大而且同 transaction data 無關，就唔好塞入營運 database。現有細規模 Cloud SQL PostgreSQL 用 pgvector 都可能夠。[!assume]', 'Writes go to a single primary. If vectors are huge and unrelated to transactional data, keep them out of the operational database. For a small existing Cloud SQL PostgreSQL, pgvector may be enough. [!assume]') },
        r_spanner: { result: 'Spanner vector search', why: t('Data 已經喺 Spanner，或者真係需要多地區強一致：就地搜尋，仲可以同 Spanner Graph 同全文搜尋一齊用。', 'The data is already in Spanner, or multi-region strong consistency is genuinely needed: search in place, combinable with Spanner Graph and full-text search.'), caveat: t('要 Enterprise edition 或以上；Graph 唔支援 PostgreSQL 介面。[!fact] 專門 engine 喺功能深度上仍然有優勢。', 'Needs Enterprise edition or higher; Graph is not available in the PostgreSQL interface. [!fact] Specialist engines still lead on feature depth.') },
        r_bq: { result: 'BigQuery VECTOR_SEARCH', why: t('Data 已經喺 data warehouse：加一個 vector column，就可以同任何業務表 join，唔使另起一個系統。啱實體配對、相似客戶、內容 clustering、batch RAG 準備。', 'The data is already in the warehouse: add a vector column and join it to any business table without another system. Good for entity matching, look-alike customers, content clustering and batch RAG preparation.'), caveat: t('唔係 serving engine。Vector index 喺 Standard edition 用唔到。[!fact] 面向 user 嘅 query 要另一層。', 'Not a serving engine. Vector indexes are unavailable on Standard edition. [!fact] User-facing queries need another tier.') },
        r_retrieval: { result: 'Agent Retrieval', why: t('專為低 latency、大規模 ANN 而設；你完全控制 embedding 同 index。', 'Built for low-latency ANN at scale, with full control over embeddings and index.'), caveat: t('多一個系統要同步同管 permission；冇 SQL join。如果你其實需要 connector 同解析，Agent Search 會慳好多功夫。', 'One more system to sync and secure, and no SQL joins. If you actually need connectors and parsing, Agent Search saves a lot of work.') },
      },
    } },
    { t: 'widget', id: 'ai/vector-choice', title: t('Vector 選址工具', 'Vector placement tool'), caption: t('同上面棵樹同一個邏輯，但將 trade-off 變成分數，等你見到第二選擇差幾遠。', 'The same logic as the tree above, turned into scores so you can see how close the runner-up is.') },

    { t: 'h', id: 'beyond', text: t('Vector 以外：企業知識嘅另外三個來源', 'Beyond vectors: three other sources of enterprise knowledge') },
    { t: 'callout', kind: 'key', title: t('最常見嘅設計錯誤', 'The most common design mistake'), body: t(
      '將 structured data 塞入 vector 庫。「上季 APAC 收入幾多」唔係語意相似問題，係一個要 `SUM` 同 `GROUP BY` 嘅問題。vector retrieval 攞到嘅係幾行「睇落相關」嘅 data，然後 model 自己加，一定錯。**數字用 SQL 問，文字用 retrieval 搵。** 企業 agent 兩樣都要，而且要識分流。',
      'Stuffing structured data into a vector store. "What was APAC revenue last quarter" is not a semantic-similarity question; it needs `SUM` and `GROUP BY`. Vector retrieval returns a few rows that look relevant, the model adds them up, and it is wrong. **Ask numbers in SQL; find text with retrieval.** An enterprise agent needs both and must route between them.',
    ) },
    { t: 'cards', cols: 3, items: [
      { title: t('NL2SQL 經語意層', 'NL2SQL through a semantic layer'), kind: 'analytics', tag: t('Structured', 'structured'), body: t(
        'Model 直接對住原始 schema 寫 SQL 會錯，因為 schema 冇講「收入」點計、邊 張 table 先係啱。解法係俾佢一個**語意層**：Looker 嘅 LookML，或者 BigQuery **data agent**（知識來源最多 100 個 + 指示 + **verified queries**（前稱 golden queries）+ glossary）。[!fact]\n\n**Conversational Analytics API**（`geminidataanalytics.googleapis.com`）係俾你自己嘅 agent call 嘅入口：支援 BigQuery、Looker、Data Studio，同（preview）AlloyDB、Spanner、Cloud SQL。[!fact] 經 Looker 嘅話，join、metric 同 permission 都由 LookML 決定。',
        'A model writing SQL straight against raw schema gets it wrong, because the schema does not say how "revenue" is calculated or which table is right. The fix is a **semantic layer**: LookML in Looker, or a BigQuery **data agent** (up to 100 knowledge sources + instructions + **verified queries**, formerly golden queries, + glossary). [!fact]\n\nThe **Conversational Analytics API** (`geminidataanalytics.googleapis.com`) is how your own agent calls it: BigQuery, Looker, Data Studio and (preview) AlloyDB, Spanner, Cloud SQL. [!fact] Through Looker, joins, metrics and permissions all come from LookML.',
      ) },
      { title: t('Knowledge graph／GraphRAG', 'Knowledge graph / GraphRAG'), kind: 'store', tag: t('關係', 'relationships'), body: t(
        '有啲問題係關於**關係**：「呢個 vendor 出事會影響邊啲產品同客？」「呢兩個帳戶背後係咪同一個實益擁有人？」vector 搵相似，圖搵連接。[[graphrag|GraphRAG]] = 沿住圖行幾步攞 context，再生成。\n\nGoogle 嘅圖功能係加喺現有 database 上：**BigQuery Graph**（2026-08 GA）同 **Spanner Graph**（ISO GQL 相容，將現有表對映做 property graph，唔使搬 data；要 Enterprise edition）。[!fact] 圖嘅成本喺建模同維護實體關係，唔喺 engine。',
        'Some questions are about **relationships**: "if this supplier fails, which products and customers are hit?" "are these two accounts behind the same beneficial owner?" Vectors find similarity; graphs find connections. [[graphrag|GraphRAG]] = walk a few hops of the graph for context, then generate.\n\nGoogle adds graph to existing databases: **BigQuery Graph** (GA Aug 2026) and **Spanner Graph** (ISO GQL-compatible, mapping existing tables to a property graph without moving data; needs Enterprise edition). [!fact] The cost of a graph lies in modelling and maintaining entity relationships, not in the engine.',
      ) },
      { title: t('Knowledge Catalog 做 context', 'Knowledge Catalog as context'), kind: 'gov', tag: t('metadata', 'metadata'), body: t(
        '[[knowledge-catalog|Knowledge Catalog]]（前稱 Dataplex Universal Catalog）唔儲業務 data，儲**關於 data 嘅知識**：有乜表、每個 column 點解、lineage、quality 分數、business glossary、邊個係 certified。Google 叫佢「context graph」。\n\nAgent 經語意搜尋、`LookupContext` API 或者佢嘅 remote MCP server 問：「renewal 收入應該睇邊 張 table？」佢亦讀 Databricks、dbt、LookML、SAP 入面嘅 metric 定義。Google 自己嘅 benchmark：接咗佢嘅 agent 準確度接近 4 倍、token 少最多 75%；係 vendor 數字。[!fact]',
        '[[knowledge-catalog|Knowledge Catalog]] (formerly Dataplex Universal Catalog) stores no business data. It stores **knowledge about the data**: which tables exist, what each column means, lineage, quality scores, the business glossary, what is certified. Google calls it a "context graph".\n\nAgents ask it, through semantic search, the `LookupContext` API or its remote MCP server, "which table should I use for renewal revenue?" It also reads metric definitions from Databricks, dbt, LookML and SAP. Google\'s own benchmark: agents grounded in it are nearly 4x more accurate with up to 75% fewer tokens; a vendor figure. [!fact]',
      ) },
    ] },

    { t: 'h', id: 'orchestration', text: t('Agent orchestration 模式', 'Agent orchestration patterns') },
    { t: 'matrix', m: {
      cols: [t('模式', 'Pattern'), t('點運作', 'How it works'), t('幾時用', 'Use when'), t('風險', 'Risk'), t('ADK 入面', 'In ADK')],
      rows: [
        { head: t('單一 agent + 工具', 'Single agent with tools'), cells: [
          t('一個 model、一個 loop、一組工具。model 決定下一步 call 邊個。', 'One model, one loop, one set of tools. The model picks the next call.'),
          t('預設起點。工具少過約十幾個、一個領域、一種 user。[!conv]', 'The default starting point. Fewer than a dozen or so tools, one domain, one kind of user. [!conv]'),
          t('工具多咗會揀錯；context 會脹。', 'With more tools it picks wrongly and the context bloats.'),
          t('LLM agent', 'LLM agent'),
        ] },
        { head: t('Workflow／graph', 'Workflow / graph'), cells: [
          t('流程由 code 定：順序、平行、loop、分支。model 只做每一步入面嘅工作。', 'Code fixes the flow: sequence, parallel, loop, branch. The model works only inside each step.'),
          t('流程已知、要 audit、要可重現：KYC、claims、reconciliation、文件處理。', 'The process is known and must be auditable and repeatable: KYC, claims, reconciliation, document processing.'),
          t('遇到流程以外嘅情況唔識變通；要設計例外路徑同人手介入。', 'Rigid outside the designed path; needs designed exception routes and human hand-offs.'),
          t('Workflow agent；graph workflow（2.0）', 'Workflow agents; graph workflows (2.0)'),
        ] },
        { head: t('Supervisor + 專家', 'Supervisor + specialists'), cells: [
          t('一個 supervisor 理解要求，分派俾各有自己工具、指示同 permission 嘅專家 agent，再整合。', 'A supervisor interprets the request, delegates to specialist agents each with its own tools, instructions and permissions, and integrates the results.'),
          t('真係跨領域（財務 + 法務 + sales）；唔同團隊擁有唔同 agent；permission 要分隔。', 'Genuinely cross-domain work (finance + legal + sales); different teams own different agents; permissions must be separated.'),
          t('Latency 同 token 成本倍增；錯誤逐層放大；好難 debug 同評估。', 'Latency and token cost multiply; errors compound across hops; hard to debug and evaluate.'),
          t('Multi-agent routing／delegation；跨組織用 A2A', 'Multi-agent routing / delegation; A2A across organisations'),
        ] },
      ],
    } },
    { t: 'callout', kind: 'warn', title: t('幾時 multi-agent 係過度設計', 'When multi-agent is over-engineering'), body: t(
      '大部分 demo 入面嘅「五個 agent 團隊」可以用一個 agent 加幾個工具做到，而且更快、更平、更易測。真正需要多 agent 嘅理由只有幾個 [!conv]：\n\n- **permission 邊界**：HR agent 同財務 agent 唔應該共用工具同 data permission。\n- **組織邊界**：唔同團隊或者唔同公司各自擁有同發佈自己嘅 agent。\n- **Context 隔離**：一個子任務會產生大量中間內容，唔想污染主 context。\n- **平行**：獨立子任務同時做。\n\n「角色扮演」（一個做 researcher、一個做 critic）唔係理由。每加一個 agent 就加一層出錯機會；如果每一跳有九成半機會啱，五跳之後得返 0.95⁵ ≈ 77%。[!illus]',
      'Most "team of five agents" demos can be done by one agent with a few tools, faster, cheaper and easier to test. There are only a few real reasons for multiple agents [!conv]:\n\n- **Permission boundaries**: an HR agent and a finance agent should not share tools and data access.\n- **Organisational boundaries**: different teams or companies own and publish their own agents.\n- **Context isolation**: a subtask generates a lot of intermediate material you do not want in the main context.\n- **Parallelism**: independent subtasks run at once.\n\n"Role play" (one researcher, one critic) is not a reason. Every added agent adds a chance of error; if each hop is right 95% of the time, five hops leave 0.95⁵ ≈ 77%. [!illus]',
    ) },

    { t: 'h', id: 'protocols', text: t('MCP 同 A2A：準確嘅分別', 'MCP and A2A: the precise difference') },
    { t: 'concept', c: {
      id: 'mcp-vs-a2a', en: 'MCP vs A2A',
      title: t('MCP 對 A2A', 'MCP vs A2A'),
      oneLine: t('**MCP** 將一個 agent 接去**工具同 data**（對方係被動嘅能力）。**A2A** 將一個 agent 接去**另一個 agent**（對方有自己嘅 inference、狀態同主人）。兩樣一齊用。', '**MCP** connects an agent to **tools and data** (the other side is a passive capability). **A2A** connects an agent to **another agent** (the other side has its own reasoning, state and owner). You use both.'),
      plain: t('MCP server 暴露 tool（可以 call 嘅 function）、resource（可以讀嘅 data）同 prompt。Agent 揀一個 tool、傳參數、攞返結果；點樣用個結果由 call 嗰個 agent 決定。\n\nA2A 嘅對方係一個黑盒 agent。佢用 **agent card**（一份 JSON，講明我係邊個、識做乜、點認證、endpoint 喺邊）自我介紹。你交俾佢一個 **task**；task 有生命週期（進行中、要補資料、完成），可以行好耐、可以 streaming 進度、可以中途問返你。佢內部用乜 model、乜工具、乜 prompt，你唔知亦唔使知。', 'An MCP server exposes tools (callable functions), resources (readable data) and prompts. The agent picks a tool, passes arguments and gets a result; what to do with the result is up to the calling agent.\n\nIn A2A the other side is an opaque agent. It introduces itself with an **agent card** (a JSON document saying who it is, what it can do, how to authenticate and where its endpoint is). You hand it a **task**; a task has a lifecycle (working, input required, completed), can run for a long time, stream progress and come back with questions. Which model, tools and prompts it uses inside you neither know nor need to.'),
      analogy: t('MCP 似公司入面嘅**內部系統同 API**：你自己撳掣、自己睇結果、自己決定下一步。A2A 似**外判俾另一間公司**：你俾佢一份工作說明，佢用自己嘅人同方法做，做完交貨，中途可能打嚟問你嘢。\n\n類比唔啱嘅位：界線有時模糊，一個 agent 可以包裝成 MCP tool 俾人 call。分別在於你想唔想保留對方嘅自主、長時間狀態同獨立 identity。', 'MCP is like the **internal systems and APIs** in a company: you press the button, read the result and decide the next step. A2A is like **outsourcing to another firm**: you hand over a statement of work, they do it with their own people and methods, deliver, and may call you with questions meanwhile.\n\nWhere the analogy breaks: the line can blur, since an agent can be wrapped as an MCP tool. The difference is whether you want to preserve the other side\'s autonomy, long-running state and separate identity.'),
      bridge: t('你用 OpenAI function calling 寫過 tool：MCP 就係將嗰個 tool 定義同傳輸標準化，等一個 tool server 可以俾任何 agent 用，唔使每個 framework 寫一次 adapter。A2A 冇直接嘅 OpenAI 對應物；最接近係 Agents SDK 嘅 handoff，但 handoff 只喺同一個 process 入面，A2A 係跨 network、跨 vendor、跨公司。', 'You have written tools with OpenAI function calling: MCP standardises that tool definition and its transport so one tool server serves any agent without an adapter per framework. A2A has no direct OpenAI counterpart; the nearest is a handoff in the Agents SDK, but a handoff stays inside one process, whereas A2A crosses networks, vendors and companies.'),
      flow: {
        cols: [
          { label: t('其他 agent', 'Other agents'), nodes: [
            { id: 'sap', label: t('SAP procurement agent', 'SAP procurement agent'), sub: t('另一 vendor', 'another vendor'), kind: 'ai', note: t('由 SAP 或者 partner 擁有同營運。對外只公佈 agent card。', 'Owned and operated by SAP or a partner. Publishes only an agent card.') },
            { id: 'legal', label: t('法務覆核 agent', 'Legal review agent'), sub: t('另一團隊', 'another team'), kind: 'ai', note: t('有自己嘅工具同 permission；你嘅 agent 掂唔到佢背後嘅 contract 庫。', 'Has its own tools and permissions; your agent cannot touch the contract store behind it.') },
          ] },
          { nodes: [
            { id: 'me', label: t('你嘅 agent', 'Your agent'), sub: 'ADK', kind: 'app', note: t('向上用 A2A 委派任務，向下用 MCP call 工具。', 'Delegates tasks upward over A2A and calls tools downward over MCP.') },
          ] },
          { label: t('MCP server', 'MCP servers'), nodes: [
            { id: 'm1', label: 'BigQuery MCP', sub: 'bigquery.googleapis.com/mcp', kind: 'analytics', note: t('Google managed 嘅 remote MCP server。[!fact]', 'A Google-managed remote MCP server. [!fact]') },
            { id: 'm2', label: 'Salesforce MCP', sub: t('partner plugin', 'partner plugin'), kind: 'app', note: t('Partner plugin = MCP connector + vendor 寫嘅 skill。[!fact]', 'A partner plugin = an MCP connector plus vendor-written skills. [!fact]') },
            { id: 'm3', label: t('自家 API', 'In-house APIs'), sub: t('經 API gateway', 'via API gateway'), kind: 'ingest', note: t('將現有 REST API 包做 MCP tool。', 'Existing REST APIs wrapped as MCP tools.') },
          ] },
        ],
        edges: [
          { from: 'me', to: 'sap', label: 'A2A', animated: true }, { from: 'me', to: 'legal', label: 'A2A', animated: true },
          { from: 'me', to: 'm1', label: 'MCP' }, { from: 'me', to: 'm2', label: 'MCP' }, { from: 'me', to: 'm3', label: 'MCP' },
        ],
        caption: t('A2A 官網嘅定位句：「MCP connects an agent to tools, APIs, and data. A2A connects it to other agents. Use both.」[!fact]', 'The positioning line on the A2A site: "MCP connects an agent to tools, APIs, and data. A2A connects it to other agents. Use both." [!fact]'),
      },
      example: t('一個 procurement agent 收到「補 500 件零件」：經 **MCP** 查 BigQuery 嘅存貨同過往價錢（工具）；經 **A2A** 將「同 vendor 確認交期同報價」交俾 vendor 自己嘅 agent（另一間公司，要幾個鐘先回覆）；再經 **A2A** 交俾內部法務 agent 覆核條款；最後經 **MCP** call ERP 開 procurement 單（寫入，要批准）。[!illus]', 'A procurement agent is asked to "reorder 500 parts": over **MCP** it checks stock and past prices in BigQuery (tools); over **A2A** it hands "confirm lead time and quote" to the supplier\'s own agent (another company, replying hours later); over **A2A** again it asks the internal legal agent to review terms; finally over **MCP** it calls the ERP to raise the purchase order (a write, needing approval). [!illus]'),
      why: t('對 Google 嘅 partner ecosystem，呢兩個協議就係「點樣接入」嘅答案。ISV 出 MCP server 或者 plugin，佢嘅產品就變成 agent 可用嘅工具；SI 或者 ISV 出 A2A agent，就可以上架 Gemini Enterprise 而唔使搬去 Google 嘅 runtime。唔識分，就答唔到「partner 嘅 agent 點同我哋整合」。', 'For Google\'s partner ecosystem these two protocols are the answer to "how do you plug in". An ISV ships an MCP server or plugin and its product becomes a tool agents can use; an SI or ISV ships an A2A agent and it can be listed in Gemini Enterprise without moving to Google\'s runtime. Without the distinction you cannot answer "how does a partner\'s agent integrate with ours".'),
      relates: [
        { label: t('Google managed 嘅 remote MCP server', 'Google-managed remote MCP servers'), note: t('`https://<service>.googleapis.com/mcp`：BigQuery、AlloyDB、Spanner、Cloud SQL、Bigtable、Firestore、Agent Search、Agent Registry、Apigee API hub、Cloud Run、GKE、Logging／Monitoring，同 Workspace（Gmail、Drive、Docs、Sheets、Calendar、Chat）。[!fact]', '`https://<service>.googleapis.com/mcp`: BigQuery, AlloyDB, Spanner, Cloud SQL, Bigtable, Firestore, Agent Search, Agent Registry, Apigee API hub, Cloud Run, GKE, Logging / Monitoring, and Workspace (Gmail, Drive, Docs, Sheets, Calendar, Chat). [!fact]') },
        { label: 'Agent Registry + Agent Gateway', note: t('Registry 登記有邊啲 agent、工具、MCP server、skill；Gateway 係 agent-to-tool 同 agent-to-agent traffic 嘅 policy 執行點。兩個協議嘅 traffic 都經佢管。', 'The Registry catalogues agents, tools, MCP servers and skills; the Gateway is the policy enforcement point for agent-to-tool and agent-to-agent traffic. Both protocols\' traffic is governed through it.'), href: '/gcp/ai/governance/' },
        { label: 'ADK', note: t('ADK 原生支援 MCP tool，亦可以用 A2A 對外提供同使用 agent。', 'ADK natively supports MCP tools and can expose and consume agents over A2A.'), href: '/gcp/ai/platform/' },
      ],
      misconceptions: [
        { wrong: t('「A2A 同 MCP 係競爭標準，Google 對 Anthropic。」', '"A2A and MCP are rival standards, Google against Anthropic."'), right: t('佢哋解決唔同層嘅問題，Google 自己兩樣都用：成個 Google Cloud 嘅 managed MCP server 就係證明。A2A 而家亦唔係 Google 擁有，係 Linux Foundation 轄下 Agentic AI Foundation 嘅項目。[!fact]', 'They solve different layers, and Google uses both: the managed MCP servers across Google Cloud are the proof. Nor does Google own A2A now; it is a project of the Agentic AI Foundation under the Linux Foundation. [!fact]') },
        { wrong: t('「有咗 MCP，接系統嘅 security 問題就解決咗。」', '"With MCP, the security of connecting systems is solved."'), right: t('MCP 係接線標準，唔係保安 model。用邊個 identity、有乜 permission、tool 嘅描述有冇被落毒、寫入要唔要批准，全部要另外設計。第三方 MCP server 等同第三方 code，要審查先好裝。', 'MCP is a wiring standard, not a security model. Whose identity, which permissions, whether a tool description has been poisoned, and whether writes need approval all have to be designed separately. A third-party MCP server is third-party code and needs review before it is installed.') },
        { wrong: t('「每樣嘢都應該係一個 agent，用 A2A 連起嚟。」', '"Everything should be an agent, connected over A2A."'), right: t('如果對方只係查一個數或者寫一行紀錄，佢係工具，用 MCP 或者直接 function call。只有當對方需要自己 inference、長時間運行、或者屬於另一個擁有者，先值得做成 agent。', 'If the other side just looks up a number or writes a record, it is a tool: use MCP or a plain function call. Only when it must reason for itself, run for a long time or belongs to another owner is it worth making it an agent.') },
      ],
      levels: {
        l100: t('MCP 係 agent 同工具之間嘅標準插頭；A2A 係 agent 同 agent 之間嘅標準語言。', 'MCP is the standard plug between an agent and its tools; A2A is the standard language between agents.'),
        l200: t('MCP：client-server，server 暴露 tools／resources／prompts，agent 同步 call 攞結果。A2A：對等，用 agent card 發現能力，用有狀態嘅 task 委派工作，支援長時間任務、streaming 同中途補資料。設計規則：無狀態嘅能力做 tool；有自主同獨立擁有權嘅做 agent。', 'MCP: client-server; the server exposes tools / resources / prompts and the agent calls synchronously for a result. A2A: peer to peer; agent cards for capability discovery, stateful tasks for delegation, with long-running work, streaming and mid-task input. Design rule: stateless capabilities are tools; things with autonomy and separate ownership are agents.'),
        l300: t('A2A：spec **v1.0**，Apache 2.0，版權屬 The Linux Foundation，2026-08-27 成為 Agentic AI Foundation 嘅 Growth Stage project；六個官方 SDK（Python、Go、Java、JS、.NET、Rust）；`a2a-sdk` Python 1.4.1；「170+ community partners」。[!fact] 實際難位唔喺協議：跨 agent 嘅**identity 同 authorization 傳遞**（遠端 agent 用邊個 identity 做嘢）、**信任**（agent card 講嘅能力係咪真）、**跨跳嘅 trace 同評估**、同埋**錯誤同成本歸屬**。Agent Gateway 處理 agent-to-agent traffic policy；部分模式（GKE、cross-cloud、load balancer）仲係 Preview。[!fact]', 'A2A: spec **v1.0**, Apache 2.0, copyright The Linux Foundation, a Growth Stage project of the Agentic AI Foundation since 27 Aug 2026; six official SDKs (Python, Go, Java, JS, .NET, Rust); `a2a-sdk` Python 1.4.1; "170+ community partners". [!fact] The practical difficulty is not the protocol: **identity and authorisation propagation** across agents (under whose identity does the remote agent act), **trust** (is the capability on an agent card real), **tracing and evaluation across hops**, and **attribution of errors and cost**. The Agent Gateway handles agent-to-agent traffic policy; some modes (GKE, cross-cloud, load balancer) are still Preview. [!fact]'),
      },
      money: {
        google: t('協議本身免費。價值在於令更多第三方系統同 agent 可以接入 Gemini Enterprise 同 platform，拉動 seat 同 usage；亦係對「封閉 ecosystem」質疑嘅回應。[!assume]', 'The protocols are free. The value is in making more third-party systems and agents pluggable into Gemini Enterprise and the platform, pulling seats and consumption, and in answering the "closed ecosystem" objection. [!assume]'),
        partner: t('ISV：出 MCP server／plugin 就係產品進入 agent 世界嘅門票。SI：為客戶嘅內部系統砌 MCP server、設計邊樣做 tool 邊樣做 agent、砌可上架嘅 A2A agent。', 'ISVs: shipping an MCP server or plugin is the entry ticket to the agent world. SIs: build MCP servers for a customer\'s internal systems, design what is a tool and what is an agent, and build listable A2A agents.'),
      },
      say: 'MCP connects an agent to tools and data. A2A connects an agent to other agents that have their own reasoning and their own owner. They are complementary, and Google runs both: managed MCP servers for its data services, and A2A for partner agents in Gemini Enterprise.',
      check: {
        q: t('一間 ISV 有一個 pricing engine：輸入產品同數量，返回價錢。佢想俾客戶嘅 agent 用。最啱嘅接入方式？', 'An ISV has a pricing engine: product and quantity in, price out. It wants customers\' agents to use it. The right integration?'),
        options: [t('做成 A2A agent，因為 A2A 係最新標準', 'Make it an A2A agent because A2A is the newest standard'), t('做成 MCP server 上嘅一個 tool', 'Expose it as a tool on an MCP server'), t('叫客將 pricing 表塞入 vector 庫', 'Have customers load the price table into a vector store'), t('俾客一個 database 帳戶直接 query', 'Give customers a database account to query directly')],
        answer: 1,
        explain: t('無狀態、輸入輸出明確、唔使自己 inference：呢個係工具，唔係 agent。做成 A2A agent 只會加 latency 同複雜度。vector 庫答唔到精確計算；直接開 database 會繞過 ISV 嘅業務邏輯同 permission。', 'Stateless, with clear inputs and outputs and no reasoning of its own: this is a tool, not an agent. Making it an A2A agent only adds latency and complexity. A vector store cannot do exact calculation; direct database access bypasses the ISV\'s business logic and permissions.'),
      },
    } },

    { t: 'h', id: 'connect', text: t('核心一題：企業 agent 點樣接企業系統', 'The central question: how an enterprise agent connects to enterprise systems') },
    { t: 'p', body: t(
      '面試幾乎一定會問某個版本嘅「你個 agent 點樣接 Salesforce／SAP／我哋個 data warehouse？」好嘅答案有三層：**用乜機制**（connector、MCP server、API gateway、SQL）、**用邊個 identity**（user 定 agent）、**寫入點管**（policy 同批准）。下面個模擬將三層放埋一齊，仲加多一個掣：data 就緒度。',
      'An interview will almost certainly ask some version of "how does your agent connect to Salesforce / SAP / our warehouse?" A good answer has three layers: **which mechanism** (connector, MCP server, API gateway, SQL), **whose identity** (the user\'s or the agent\'s), and **how writes are controlled** (policy and approval). The simulation below puts the three together and adds one more switch: data readiness.',
    ) },
    { t: 'widget', id: 'ai/agent-connect', title: t('Agent 接六類企業系統：逐步睇軌跡', 'An agent and six kinds of enterprise system: step through the trajectory'), caption: t('揀一個 user 要求，逐步睇 agent call 邊個系統、經乜機制、用邊個 identity、返回乜嘢、邊度有人手批准或者 policy 攔截。然後將「data 就緒度」轉做「差」再行一次：model 同 code 冇變，結果變晒。', 'Pick a request and step through which system the agent calls, by which mechanism, under whose identity, what returns, and where a human approval or policy block fires. Then switch data readiness to poor and run it again: the model and code are unchanged, the outcome is not.') },
    { t: 'matrix', m: {
      title: t('四種接入機制', 'Four connection mechanisms'),
      cols: [t('機制', 'Mechanism'), t('係乜', 'What it is'), t('最啱', 'Best for'), t('要小心', 'Watch out'), t('Google Cloud 上', 'On Google Cloud')],
      rows: [
        { head: t('Connector', 'Connector'), cells: [
          t('Vendor 寫好嘅整合：處理認證、分頁、schema、ACL 同步。分 ingested（入 index）同 federated（即場查）。', 'A vendor-built integration that handles auth, paging, schema and ACL sync. Ingested (indexed) or federated (queried live).'),
          t('讀取同搜尋 SaaS 內容：SharePoint、Jira、Salesforce、ServiceNow。', 'Reading and searching SaaS content: SharePoint, Jira, Salesforce, ServiceNow.'),
          t('功能受 connector 所限；ingested 有同步 latency；寫入能力通常有限。', 'Bounded by what the connector supports; ingested mode lags; write capability is usually limited.'),
          t('Gemini Enterprise／Agent Search connector；Dec 2026 起有 partner plugin。[!fact]', 'Gemini Enterprise / Agent Search connectors; partner plugins since Dec 2026. [!fact]'),
        ] },
        { head: 'MCP server', cells: [
          t('標準協議暴露一組具名、有 schema 嘅 tool。', 'A standard protocol exposing a set of named, schema\'d tools.'),
          t('俾 agent 做具體動作同 query；一個 server 可以俾多個 agent 同多個 framework 用。', 'Specific actions and lookups for agents; one server serves many agents and frameworks.'),
          t('Tool 太多會揀錯；第三方 server 要審查；tool 描述可以被用嚟 prompt injection。', 'Too many tools cause wrong picks; third-party servers need vetting; tool descriptions can carry prompt injection.'),
          t('Google managed 嘅 remote MCP server（BigQuery、AlloyDB、Spanner、Cloud SQL、Workspace…）；Agent Registry 登記。[!fact]', 'Google-managed remote MCP servers (BigQuery, AlloyDB, Spanner, Cloud SQL, Workspace…); catalogued in Agent Registry. [!fact]'),
        ] },
        { head: t('API gateway', 'API gateway'), cells: [
          t('企業現有 REST API 前面嘅一層：認證、quota、rate limit、版本、audit。', 'A layer in front of existing enterprise REST APIs: auth, quotas, rate limits, versioning, audit.'),
          t('核心系統嘅寫入同業務操作：退款、開單、改地址。業務規則留喺 API 後面。', 'Writes and business operations on core systems: refunds, orders, address changes. Business rules stay behind the API.'),
          t('前提係系統有 API。好多舊系統冇，要先做 API 化，呢個本身係一個項目。', 'It presumes the system has APIs. Many legacy systems do not, and API enablement is a project in itself.'),
          t('Apigee。Apigee API hub 有 managed MCP server。[!fact] 用 Apigee 將 API 自動包做 MCP tool 嘅做法，今次冇喺 live page 核實。[!assume]', 'Apigee. Apigee API hub has a managed MCP server. [!fact] Using Apigee to wrap APIs as MCP tools automatically was not verified on a live page here. [!assume]'),
        ] },
        { head: t('直接 SQL', 'Direct SQL'), cells: [
          t('Agent 生成 SQL，直接喺 database 或者 data warehouse 執行。', 'The agent generates SQL and runs it on the database or warehouse.'),
          t('分析型、只讀、探索性問題；最好經語意層（NL2SQL），唔係對住原始 schema。', 'Analytical, read-only, exploratory questions; ideally through a semantic layer (NL2SQL), not raw schema.'),
          t('對營運 database 自由寫 SQL 好危險：錯嘅 join、全表 scan、寫入。寫入一定要用參數化 tool。', 'Free-form SQL on an operational database is dangerous: wrong joins, full scans, writes. Writes must use parameterised tools.'),
          t('Conversational Analytics API；BigQuery data agent；AlloyDB AI natural language（Preview）。[!fact]', 'Conversational Analytics API; BigQuery data agents; AlloyDB AI natural language (Preview). [!fact]'),
        ] },
      ],
      caption: t('經驗法則 [!conv]：**讀文件用 connector，讀數字用[[semantic-layer|語意層]]上嘅 SQL，做動作用 gateway 後面嘅參數化 tool**。MCP 係將後兩樣標準化咁交俾 agent 嘅方法。', 'Rule of thumb [!conv]: **read documents through connectors, read numbers through SQL over a [[semantic-layer|semantic layer]], take actions through parameterised tools behind a gateway**. MCP is how the last two are handed to agents in a standard way.'),
    } },
    { t: 'concept', c: {
      id: 'identity-propagation', en: 'Identity propagation: act-as-user vs service identity',
      title: t('Identity 傳遞：以 user identity vs 服務 identity', 'Identity propagation: act-as-user vs service identity'),
      oneLine: t('Agent 去攞 data 或者做動作嗰陣，後端系統見到嘅「係邊個」：係提問嘅**user**，定係 **agent 自己**？呢個決定揀錯，permission model 就成個穿。', 'When the agent fetches data or acts, who does the backend system see: the **user** who asked, or the **agent itself**? Get this choice wrong and the whole permission model has a hole in it.'),
      plain: t('**以 user identity （act-as-user）**：agent 攞住 user 嘅委派憑證（OAuth token）去 call 後端。後端照常執行自己嘅 permission：user 睇唔到嘅，agent 都睇唔到。audit 紀錄寫 user 個名。\n\n**服務 identity**：agent 用自己嘅 identity call 後端，permission 係 agent 嘅。所有 user 經佢都得到同一個 permission，所以要 agent 自己（或者 gateway）再做一次 authorization 檢查。\n\n兩樣都有用：**讀 user data 用 user identity；系統性、自動化、冇 user 在場嘅工作用 agent identity，而且 permission 收到最細。**', '**Act-as-user**: the agent calls the backend carrying the user\'s delegated credential (an OAuth token). The backend applies its own permissions as usual: what the user cannot see, the agent cannot see. The audit log names the user.\n\n**Service identity**: the agent calls the backend as itself, with the agent\'s permissions. Every user gets the same access through it, so the agent (or a gateway) has to do its own authorisation check.\n\nBoth have a place: **read user data as the user; do systemic, automated, user-absent work as the agent, scoped to least privilege.**'),
      analogy: t('以 user identity = 你俾 authorization 書個助理，佢攞住你張證去銀行辦事，銀行按**你**嘅 permission 處理。服務 identity = 公司嘅司機有自己張通行證，邊個叫佢去攞文件，保安都只認佢張證；如果張證通行全幢大廈，任何人叫佢，都等於攞到全幢大廈嘅 permission。\n\n類比唔啱嘅位：agent 會被 prompt injection「說服」，助理一般唔會咁易俾一張字條騙到。所以 agent 嘅證要比人嘅證收得更窄。', 'Act-as-user = you give your assistant a letter of authority, they go to the bank with your card and the bank applies **your** permissions. Service identity = the company driver has his own pass; whoever sends him for a file, security recognises only his pass, and if it opens the whole building, anyone who can send him effectively has the whole building.\n\nWhere the analogy breaks: an agent can be "persuaded" by prompt injection in a way an assistant is rarely fooled by a note. So an agent\'s pass must be narrower than a person\'s.'),
      bridge: t('你做過 OAuth：user 同意之後 app 攞 token 代佢 call API，就係 act-as-user。用一條後端 API key 讀晒所有客戶 data、再喺 app 入面 filter，就係服務 identity。Agent 嘅新問題係：中間多咗一個會被輸入內容影響決定嘅 model。', 'You have done OAuth: after consent the app holds a token and calls APIs for the user. That is act-as-user. One backend API key reading every customer\'s data with filtering in the app is service identity. What is new with agents is that a model whose decisions can be swayed by its inputs now sits in the middle.'),
      flow: {
        cols: [
          { nodes: [{ id: 'u', label: t('User', 'User'), sub: t('SSO 登入', 'SSO sign-in'), kind: 'app' }] },
          { nodes: [{ id: 'a', label: 'Agent', sub: 'Agent Identity', kind: 'ai', note: t('每個 agent 一個基於 SPIFFE 標準嘅 encryption identity：唔可以共用、唔可以冒充、冇長期 key。支援 Agent Runtime、Gemini Enterprise、Cloud Run、GKE。[!fact]', 'A cryptographic identity per agent based on the SPIFFE standard: not shareable, not impersonable, no long-lived keys. Supported on Agent Runtime, Gemini Enterprise, Cloud Run and GKE. [!fact]') }] },
          { nodes: [{ id: 'g', label: 'Agent Gateway', sub: t('Policy 執行點', 'policy enforcement'), kind: 'gov', note: t('檢查「呢個 agent、代呢個 user、call 呢個 tool、帶呢啲參數」容唔容許。', 'Checks whether this agent, for this user, may call this tool with these arguments.') }] },
          { nodes: [
            { id: 'r', label: t('讀：以 user identity', 'Read: as the user'), sub: 'BigQuery · Drive · CRM', kind: 'analytics', note: t('User 嘅委派 token 傳落去；row-level security 同文件 ACL 自動生效。', 'The user\'s delegated token is passed down; row-level security and document ACLs apply automatically.') },
            { id: 'w', label: t('寫：agent identity', 'Write: as the agent'), sub: t('窄 permission + 批准', 'narrow scope + approval'), kind: 'store', note: t('Agent 只有幾個參數化動作嘅 permission；audit 同時記低 agent、user 同批准人。', 'The agent holds permission for a few parameterised actions only; audit records agent, user and approver.') },
          ] },
        ],
        edges: [
          { from: 'u', to: 'a', animated: true, label: t('提問 + token', 'request + token') }, { from: 'a', to: 'g', animated: true },
          { from: 'g', to: 'r', label: t('User token', 'user token') }, { from: 'g', to: 'w', label: t('agent identity', 'agent identity'), dashed: true },
        ],
      },
      example: t('一個 sales agent 接 BigQuery。用服務 identity （一個有全公司讀權嘅 service account）：香港嘅 sales 問「我啲客」，model 生成嘅 SQL 漏咗地區條件，佢見到全球客戶。用 user identity：同一句 SQL，BigQuery 嘅 row access policy 自動只返回香港嘅行。後者唔使信 model 寫啱 SQL。[!illus]', 'A sales agent connects to BigQuery. With a service identity (a service account with company-wide read): a Hong Kong rep asks about "my accounts", the generated SQL omits the region filter, and she sees global customers. Acting as the user: the same SQL, and BigQuery\'s row access policy returns only Hong Kong rows. The second design does not depend on the model writing correct SQL. [!illus]'),
      why: t('Security 團隊審 agent 項目，第一條問題就係呢條。答「我哋用一個 service account」通常即場被打回頭。答得出「讀用 user identity、寫用收窄嘅 agent identity 加批准、全部經 gateway audit」先過到關。', 'This is the first question a security team asks of an agent project. "We use one service account" is usually rejected on the spot. "Reads as the user, writes as a narrowly scoped agent identity with approval, all audited through a gateway" is what gets through.'),
      relates: [
        { label: 'Agent Identity', note: t('取代「agent 共用 service account key」嘅做法。', 'Replaces the practice of agents sharing a service-account key.'), href: '/gcp/ai/governance/' },
        { label: t('ACL trimming', 'ACL trimming'), note: t('以 user identity retrieval 文件，就係 ACL trimming 嘅 identity 基礎。', 'Retrieving documents as the user is the identity basis of ACL trimming.') },
        { label: t('人手批准', 'Human approval'), note: t('Identity 解決「邊個可以做」；批准解決「呢一次應唔應該做」。', 'Identity settles who may act; approval settles whether this particular action should happen.'), href: '/gcp/ai/governance/' },
      ],
      misconceptions: [
        { wrong: t('「以 user identity 一定最 security，所以所有嘢都用 user identity。」', '"Act-as-user is always safest, so use it for everything."'), right: t('Scheduling 任務、event 觸發嘅 agent 冇 user 在場。而且 user permission 通常比任務需要嘅闊：一個被 injection 騙咗嘅 agent 攞住高層嘅 token，可以做到高層做到嘅所有嘢。高風險動作應該用比 user 更窄嘅 agent permission，再加批准。', 'Scheduled and event-driven agents have no user present. And a user\'s permissions are usually wider than the task needs: an agent tricked by injection while holding an executive\'s token can do anything the executive can. High-risk actions should use an agent scope narrower than the user\'s, plus approval.') },
        { wrong: t('「Agent identity 即係 service account。」', '"An agent identity is just a service account."'), right: t('Service account 可以被多個 workload 共用、可以被冒充、可以有長期 key。Agent Identity 係每個 agent 獨立、唔可共用、冇長期 key，所以 audit 紀錄可以準確歸到某一個 agent。[!fact]', 'A service account can be shared by workloads, impersonated and given long-lived keys. Agent Identity is per agent, not shareable and has no long-lived keys, so audit entries attribute to one specific agent. [!fact]') },
      ],
      levels: {
        l100: t('Agent 讀 data 時用提問者嘅 permission；自己做動作時用一張收得好窄嘅證，重要動作要人批准。', 'An agent reads with the asker\'s permissions, acts with a very narrow pass of its own, and gets a human to approve important actions.'),
        l200: t('讀：OAuth 委派，user token 一路傳到 data source，由 data source 執行 ACL 同 row-level policy。寫：agent identity + 最小 permission 嘅參數化 tool + policy 檢查 + 按風險批准。audit 要記三樣：agent、代表邊個 user、邊個批准。', 'Reads: OAuth delegation, the user token carried to the data source, which enforces ACLs and row-level policies. Writes: agent identity + least-privilege parameterised tools + policy checks + risk-based approval. Audit records three things: the agent, the user it acted for, and the approver.'),
        l300: t('難位：(1) cross-cloud、跨 SaaS 嘅 token 交換（Workforce Identity Federation、Entra／Okta 對映），每個 SaaS 嘅 OAuth scope granularity 唔同；(2) 長時間同 async 任務：user token 過期之後點算；(3) 多 agent 鏈：委派鏈每一跳都要收窄 permission，唔可以放大（confused deputy 問題）；(4) Memory 同 cache 可能將用 user A identity 攞到嘅內容，喺 user B 嘅 session 重用；(5) Memory Bank 同 Sessions 嘅 permission 喺 2026-12-07 由闊嘅 IAM role 移除，係 breaking change。[!fact]', 'The hard parts: (1) token exchange across clouds and SaaS (Workforce Identity Federation, Entra / Okta mapping), with different OAuth scope granularity per SaaS; (2) long-running and async tasks: what happens when the user token expires; (3) multi-agent chains: each hop of delegation must narrow permissions, never widen them (the confused-deputy problem); (4) memory and caches can reuse content fetched as user A in user B\'s session; (5) Memory Bank and Sessions permissions were removed from broad IAM roles on 7 Dec 2026, a breaking change. [!fact]'),
      },
      money: {
        partner: t('Identity 同 permission 設計係 agent 項目入面最需要資深 consultant 嘅部分，亦係 security 團隊肯唔肯批 go-live 嘅關鍵。識做呢樣嘅 SI 唔多。[!conv]', 'Identity and permission design is the part of an agent project that most needs senior consultants, and it decides whether security signs off on go-live. Few SIs do it well. [!conv]'),
      },
      say: 'For reads, the agent acts as the user, so the source system\'s own permissions apply. For writes, it uses its own narrowly scoped identity through a gateway, with human approval for anything high-risk, and the audit log records the agent, the user and the approver.',
      check: {
        q: t('一個每晚自動行嘅 reconciliation agent，冇 user 在場。佢應該用乜 identity？', 'A reconciliation agent runs automatically every night with no user present. Which identity should it use?'),
        options: [t('財務總監嘅帳戶，因為佢有晒 permission', 'The finance director\'s account, since it has every permission'), t('Agent 自己嘅 identity，只有 reconciliation 需要嘅幾 張 table 同幾個動作嘅 permission', 'The agent\'s own identity, with access only to the tables and actions reconciliation needs'), t('一個有 project owner permission 嘅共用 service account', 'A shared service account with project-owner rights'), t('最後一個登入過嘅 user', 'Whoever signed in last')],
        answer: 1,
        explain: t('冇 user 在場就冇得 act-as-user。借用真人帳戶會破壞 audit，亦令 agent 得到遠超所需嘅 permission。答案係獨立嘅 agent identity 加最小 permission。', 'With no user present there is no one to act as. Borrowing a real person\'s account destroys the audit trail and gives the agent far more than it needs. The answer is a dedicated agent identity with least privilege.'),
      },
    } },
    { t: 'steps', items: [
      { title: t('寫入動作 1：參數化 tool，唔好自由發揮', 'Write actions 1: parameterised tools, not free rein'), body: t('俾 agent 嘅係 `refund_order(order_id, amount, reason)`，唔係「一條可以執行任何 SQL 嘅連線」。業務規則留喺 API 後面，model 只負責填參數。', 'Give the agent `refund_order(order_id, amount, reason)`, not "a connection that runs any SQL". Business rules stay behind the API; the model only fills in arguments.') },
      { title: t('2：policy 喺 gateway 執行，唔係喺 prompt', '2: policy enforced at the gateway, not in the prompt'), body: t('「退款唔可以超過付款額」「agent 唔可以改 claims 狀態」係 code 同 policy，唔係一句指示。Agent Gateway 同 Semantic Governance Policy（2026-12 GA）就係呢層。[!fact]', '"A refund may not exceed the payment" and "the agent may not set claim status" are code and policy, not an instruction. The Agent Gateway and Semantic Governance Policy (GA Dec 2026) are that layer. [!fact]') },
      { title: t('3：按風險設人手批准', '3: human approval by risk'), body: t('可逆、低金額：自動。唔可逆、高金額、對外溝通：暫停，將擬議動作同證據交俾人。Gemini Enterprise 有 approval checkpoint；ADK graph workflow 有等人手輸入嘅節點。[!fact]', 'Reversible and low value: automatic. Irreversible, high value or external communication: pause and hand a person the proposed action and evidence. Gemini Enterprise has approval checkpoints; ADK graph workflows have human-input nodes. [!fact]') },
      { title: t('4：Idempotency 同 audit', '4: idempotency and audit'), body: t('Agent 會 retry。每個寫入帶 idempotency key，retry 唔會退兩次錢。audit 記低 agent、user、批准人、參數同結果。呢個同你做支付 API 嘅做法一模一樣。', 'Agents retry. Every write carries an idempotency key so a retry cannot refund twice. Audit records agent, user, approver, arguments and result. This is exactly how you build a payments API.') },
    ] },
    { t: 'say', audience: t('俾 CTO：agent 點接你啲系統', 'To a CTO: how the agent connects to your systems'), en: 'We use three routes. Documents come through connectors that carry the source permissions with them. Numbers come from SQL through your semantic layer, run as the user, so row-level security still applies. Actions go through parameterised tools behind your API gateway, under the agent\'s own narrow identity, with human approval above a risk threshold. Nothing writes to a core system through free-form SQL.', zh: '我哋用三條路。文件經 connector，連源頭 permission 一齊帶過嚟。數字經你嘅語意層用 SQL 問，以 user identity 執行，所以 row-level security 照樣生效。動作經你 API gateway 後面嘅參數化 tool，用 agent 自己嘅窄 permission identity，超過風險門檻就要人手批准。冇任何嘢會用自由 SQL 寫入核心系統。' },
    { t: 'say', audience: t('俾面試官：MCP 同 A2A', 'To the interviewer: MCP and A2A'), en: 'MCP is how an agent reaches tools and data, and A2A is how it works with another agent that has its own owner and its own reasoning. For partners that gives two clean ways in: an ISV ships an MCP server so its product becomes a tool, and an SI or ISV ships an A2A agent that can be listed in Gemini Enterprise without moving onto Google\'s runtime.', zh: 'MCP 係 agent 接工具同 data 嘅方法；A2A 係佢同另一個有自己主人、自己 inference 嘅 agent 合作嘅方法。對 partner 嚟講即係兩條清晰嘅接入路：ISV 出 MCP server，產品就變成工具；SI 或者 ISV 出 A2A agent，就可以上架 Gemini Enterprise 而唔使搬上 Google 嘅 runtime。' },

    { t: 'quiz', id: 'quiz:ai/rag-agents', questions: [
      { q: t('一間保險公司嘅 RAG 成日答錯保費，因為保費表喺 PDF 入面。最好嘅修正？', 'An insurer\'s RAG keeps getting premiums wrong because the rate tables are in PDFs. The best fix?'),
        options: [t('換一個更大嘅 model', 'Switch to a larger model'), t('將 top-k 由 5 加到 50', 'Raise top-k from 5 to 50'), t('用識版面嘅 parser 保留表格結構；真正嘅費率表入 database 用 SQL 問', 'Use a layout-aware parser to keep table structure; put true rate tables in a database and ask in SQL'), t('將 chunk 切細啲', 'Make the chunks smaller'),
        ], answer: 2, explain: t('問題喺解析同 chunking：表格被切散。大 model 同多啲 chunk 都醫唔到已經冇咗結構嘅 data。精確數字查表係 SQL 嘅工作。', 'The problem is parsing and chunking: the table was shredded. A bigger model or more chunks cannot repair data that has lost its structure. Looking up exact figures is a job for SQL.') },
      { q: t('電商想做「同呢件相似、有存貨、而且呢個客嘅會員級別買得」嘅推薦，要 100 ms 內返回，商品同存貨 data 喺 PostgreSQL。vector 放邊？', 'An e-commerce firm wants "similar to this item, in stock, and purchasable at this customer\'s tier" within 100 ms; catalogue and stock are in PostgreSQL. Where do the vectors go?'),
        options: ['BigQuery VECTOR_SEARCH', 'AlloyDB (ScaNN)', 'Agent Search', t('一個獨立 vector 庫，再喺應用層 join', 'A standalone vector store, joined in the application')],
        answer: 1, explain: t('要低 latency、要同 real-time transaction data （存貨、資格）做 SQL filter：vector 應該同 data 喺同一個營運 database。BigQuery 太慢；獨立 vector 庫要自己同步存貨，仲要喺應用層 join。', 'Low latency plus SQL filters on live transactional data (stock, eligibility): the vectors belong in the same operational database. BigQuery is too slow; a standalone store means syncing stock yourself and joining in the application.') },
      { q: t('Data team 想喺 2 億條客戶紀錄入面搵重複客戶（名同地址相似），每星期行一次。', 'A data team wants to find duplicate customers (similar names and addresses) among 200 million records, once a week.'),
        options: ['Agent Retrieval', 'Spanner vector search', 'BigQuery VECTOR_SEARCH', 'Agent Search'],
        answer: 2, explain: t('Batch、分析型、data 已喺 data warehouse、要同其他 column join：呢個係 BigQuery 嘅工作。latency 唔重要。', 'Batch, analytical, data already in the warehouse, joined to other columns: this is BigQuery\'s job. Latency does not matter.') },
      { q: t('CFO 問 agent「上季收入」，三次得到三個唔同嘅數。最可能嘅原因同修正？', 'The CFO asks the agent for "last quarter\'s revenue" three times and gets three numbers. The likely cause and fix?'),
        options: [t('Temperature 太高；調低', 'Temperature too high; lower it'), t('「收入」冇單一定義，model 每次對住原始表寫唔同嘅 SQL；加語意層同 verified queries', '"Revenue" has no single definition and the model writes different SQL on raw tables each time; add a semantic layer and verified queries'), t('Vector index 過期；重建', 'The vector index is stale; rebuild it'), t('要換 Carbon', 'Needs Carbon instead')],
        answer: 1, explain: t('數字問題嘅唔一致幾乎一定係定義問題。語意層將 metric 定義一次；verified queries 俾常見問題一個審核過嘅 SQL。', 'Inconsistent numbers are almost always a definition problem. A semantic layer defines the metric once; verified queries give common questions a reviewed SQL.') },
      { q: t('一個 SI 建議用八個 agent（planner、researcher、writer、critic…）做一個內部 policy 問答。你點睇？', 'An SI proposes eight agents (planner, researcher, writer, critic…) for an internal policy Q&A. Your view?'),
        options: [t('好，agent 越多越聰明', 'Good: more agents, more intelligence'), t('過度設計：一個 agent 加 retrieval 工具就夠；多 agent 要有 permission、組織或者 context 隔離嘅理由', 'Over-engineered: one agent with a retrieval tool is enough; multi-agent needs a permission, organisational or context-isolation reason'), t('應該用 A2A 連佢哋', 'They should be connected over A2A'), t('應該每個 agent 用唔同 model', 'Each agent should use a different model')],
        answer: 1, explain: t('角色扮演唔係用多 agent 嘅理由。每一跳都加 latency、成本同出錯機會，亦更難評估。', 'Role play is not a reason for multiple agents. Every hop adds latency, cost and a chance of error, and makes evaluation harder.') },
      { q: t('Vendor 有自己嘅報價 agent，行喺佢自己嘅環境，回覆可能要幾個鐘。你嘅 procurement agent 點同佢合作？', 'A supplier runs its own quoting agent in its own environment, and replies can take hours. How does your procurement agent work with it?'),
        options: [t('MCP tool call，同步等', 'An MCP tool call, waiting synchronously'), t('A2A：用 agent card 發現能力，交一個可以長時間運行嘅 task', 'A2A: discover capabilities from the agent card and hand over a long-running task'), t('直接 query 佢個 database', 'Query its database directly'), t('將佢啲文件 ingest 入你個 vector 庫', 'Ingest its documents into your vector store')],
        answer: 1, explain: t('對方有自己嘅擁有者、inference 同長時間狀態：呢個係 agent，唔係工具。A2A 嘅 task 生命週期就係為咗呢種情況。', 'The other side has its own owner, reasoning and long-running state: an agent, not a tool. The A2A task lifecycle exists for exactly this.') },
      { q: t('Security 團隊問：「你個 agent 用乜 identity 讀 BigQuery？」最好嘅答案？', 'The security team asks: "Under what identity does your agent read BigQuery?" The best answer?'),
        options: [t('一個有 BigQuery Admin 嘅 service account，我哋喺 prompt 入面限制佢', 'A service account with BigQuery Admin; we restrict it in the prompt'), t('以登入 user 嘅 identity，所以 row-level 同 column-level security 照樣生效；寫入先用收窄嘅 agent identity', 'As the signed-in user, so row- and column-level security still apply; writes use a narrowly scoped agent identity'), t('用開發者自己個帳戶', 'The developer\'s own account'), t('匿名', 'Anonymously')],
        answer: 1, explain: t('以 user identity 讀，令 data source 自己嘅 permission 繼續生效，唔使信 model 寫啱 SQL。Prompt 唔係 permission 控制。', 'Reading as the user keeps the data source\'s own permissions in force, with no reliance on the model writing correct SQL. A prompt is not an access control.') },
    ] },
    { t: 'sources', items: [S.search, S.names, S.overview, S.bqVec, S.bqGen, S.bqRel, S.bqCa, S.caApi, S.lookerCa, S.scann, S.spVec, S.spGraph, S.kc, S.a2a, S.a2aBlog, S.mcp, S.adk, S.identity, S.geConn, S.plugins, S.whatsNew, S.updates, S.wrap, S.price] },
  ],
};
