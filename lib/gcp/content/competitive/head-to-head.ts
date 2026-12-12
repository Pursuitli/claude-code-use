import type { Chapter } from '../../types';

export const chapter: Chapter = {
  id: 'competitive/head-to-head',
  title: { zh: '正面交鋒：真實強弱', en: 'Head to head: real strengths and weaknesses' },
  summary: {
    zh: '三份誠實評估：Google Cloud 真係贏嘅地方、competitor 真係贏嘅地方、同「睇客人現有 architecture」究竟即係睇乜。然後九場正面交鋒，每場有三至五個真實分別、邊個幾時贏、competitor seller 會埋嘅陷阱問題，同一段肯認輸嘅英文講法。',
    en: 'Three honest assessments: where Google Cloud really wins, where competitors really win, and what “it depends on the customer’s architecture” actually depends on. Then nine head-to-heads, each with three to five real discriminators, who wins when, the trap question the competitor’s seller will plant, and a spoken English position that concedes what is true.',
  },
  minutes: 35,
  outcomes: [
    { zh: '講得出 Google Cloud 六個有證據嘅優勢，同要識認嘅真弱點', en: 'State six evidenced Google Cloud advantages and the genuine weaknesses you must be able to concede' },
    { zh: '將「it depends」拆成七個可以問客人嘅具體問題', en: 'Break “it depends” into seven concrete questions you can ask a customer' },
    { zh: '九場正面交鋒，每場講得出邊個幾時贏', en: 'For each of nine head-to-heads, say who wins when' },
    { zh: '認得出 competitor seller 埋嘅陷阱問題，用認咗事實嘅方式答', en: 'Recognise a competitor’s planted trap question and answer it by conceding the facts' },
  ],
  blocks: [
    {
      t: 'p',
      body: {
        zh: '你做過 sales，知道客人點樣分辨邊個 seller 信得過：**肯講自己幾時會輸嗰個**。Google Cloud 嘅 partner manager 每日面對嘅 SI 都同時有 AWS、Microsoft、Databricks practice，佢哋一聽就知你係咪背稿。呢章嘅目的唔係幫 Google 辯護，係俾你一套講出嚟唔會俾人拆穿嘅立場。',
        en: 'You have sold, so you know how a customer picks the seller they trust: **the one who says when they would lose**. The SIs a Google Cloud partner manager works with every day also run AWS, Microsoft and Databricks practices, and they can hear a script at once. This chapter does not defend Google; it gives you a position that survives being challenged.',
      },
    },
    {
      t: 'callout', kind: 'key', title: { zh: '一個原則', en: 'One principle' },
      body: {
        zh: '企業 Data & AI deal 好少係「邊個產品好啲」決定。決定嘅通常係：**data 喺邊、identity 喺邊、未用完嘅 commit 喺邊、團隊識乜**。產品優勢只喺呢四樣打和嘅時候先至決定勝負。[!conv]',
        en: 'Enterprise Data & AI deals are rarely decided by which product is better. They are usually decided by **where the data is, where identity is, where the unspent commit is and what the team knows**. Product advantage decides only when those four are a draw. [!conv]',
      },
    },

    { t: 'h', id: 'google-wins', text: { zh: '一、Google Cloud 真係贏嘅地方', en: '1. Where Google Cloud really wins' } },
    {
      t: 'cards', cols: 2,
      items: [
        { kind: 'analytics', title: { zh: 'Serverless 分析同按 query pricing', en: 'Serverless analytics and per-query pricing' }, body: {
          zh: 'BigQuery 完全無 cluster；on-demand **$6.25/TiB**，閒住唔使錢。Redshift Serverless 仍然有 4 RPU 底價（約 $1.50/hour），Snowflake 要 size warehouse。對突發、ad hoc 嘅工作同細 platform 團隊，呢個係真優勢。[!fact]',
          en: 'BigQuery has no clusters at all; on-demand is **$6.25 per TiB** and idle costs nothing. Redshift Serverless still has a 4-RPU floor (about $1.50 an hour) and Snowflake needs warehouse sizing. For spiky, ad hoc work and small platform teams this is a real advantage. [!fact]' } },
        { kind: 'ai', title: { zh: '自家 model + 自家晶片 + data，同一個棧', en: 'First-party models, own chips and data in one stack' }, body: {
          zh: 'Google 係唯一同時有頂級自家 model （Gemini 4）同自家晶片（TPU）嘅 hyperscaler；Gemini 可以喺 BigQuery SQL 入面直接 call。Databricks 同 Snowflake 每個 token 都要租，AWS 無領先嘅自家 model。[!fact] TPU「inference 性價比好 80%」係 vendor 自己講，唔好當獨立 data 引用。',
          en: 'Google is the only hyperscaler with both a top first-party model (Gemini 4) and its own chips (TPUs), and Gemini is callable from BigQuery SQL. Databricks and Snowflake rent every token; AWS has no leading first-party model. [!fact] The “80% better inference price-performance” TPU figure is a vendor claim; do not quote it as independent.' } },
        { kind: 'source', title: { zh: 'Google 自己嘅 data 引力：Ads、GA4、Workspace', en: 'Google’s own data gravity: Ads, GA4, Workspace' }, body: {
          zh: '客人嘅 Google Ads 同 GA4 data 本身就落 BigQuery；Workspace 公司嘅文件同郵件本身就喺 Google。喺零售、媒體、消費品，呢個將「第二個雲」變成「data 本來就喺度」。[!fact]',
          en: 'A customer’s Google Ads and GA4 data lands in BigQuery natively, and a Workspace company’s documents and mail are already with Google. In retail, media and consumer goods that turns “a second cloud” into “the data is already here”. [!fact]' } },
        { kind: 'store', title: { zh: '全球一致嘅 deal database：Spanner', en: 'A globally consistent transactional database: Spanner' }, body: {
          zh: '分散式 SQL 入面生產紀錄最長；multi-region 同 dual-region SLA 99.999%。Dojo（英國支付，每年 20 億+ deal）、Mercari/Merpay 都用佢做 deal 核心。Aurora DSQL 同 Azure HorizonDB 都係新產品。[!fact]',
          en: 'The longest production record in distributed SQL, with a 99.999% SLA for multi-region and dual-region. Dojo (UK payments, 2B+ transactions a year) and Mercari/Merpay run their transaction core on it. Aurora DSQL and Azure HorizonDB are both new. [!fact]' } },
        { kind: 'gov', title: { zh: '做第二個雲嘅開放姿態', en: 'An open posture suited to being the second cloud' }, body: {
          zh: 'Borderless Lakehouse 可以 zero-copy federate Databricks Unity Catalog、AWS Glue、Snowflake Horizon（GA 2026-11-02）；Claude 喺 platform 上面；Gemini 經 Databricks 同 Snowflake 賣；Spanner Omni（GA 2026-09-30）同 AlloyDB Omni 可以喺 Google 以外行。即係 Google 可以「加入」而唔使「取代」。[!fact]',
          en: 'The borderless Lakehouse federates Databricks Unity Catalog, AWS Glue and Snowflake Horizon with zero copy (GA 2 Nov 2026); Claude is on the platform; Gemini is sold through Databricks and Snowflake; Spanner Omni (GA 30 Sep 2026) and AlloyDB Omni run outside Google. So Google can join an estate without replacing it. [!fact]' } },
        { kind: 'app', title: { zh: '勢頭同 seat 以外嘅買法', en: 'Momentum, and a way to buy other than per seat' }, body: {
          zh: '三大入面份額升得最快（Synergy：13% → 16%，2026 Q3），margin 約 36%。Gemini Enterprise 有 pay-as-you-go（$0 seat fee，按 usage），對唔肯為每個員工畀 $30 嘅 CFO 係一個唔同嘅傾法。[!fact]',
          en: 'The fastest share gain of the big three (Synergy: 13% to 16%, Q3 2026) at about a 36% margin. Gemini Enterprise offers pay-as-you-go (a $0 seat fee, billed on consumption), a different conversation for a CFO who will not pay $30 for every employee. [!fact]' } },
      ],
    },

    { t: 'h', id: 'competitors-win', text: { zh: '二、competitor 真係贏嘅地方', en: '2. Where competitors really win' } },
    {
      t: 'cards', cols: 2,
      items: [
        { tag: 'Microsoft', title: { zh: '分發、EA bundle、M365 identity 引力', en: 'Distribution, EA bundling and M365 identity gravity' }, body: {
          zh: 'CIO 可以喺**現有**contract、identity 系統同 security review 入面加 Copilot、Fabric capacity 同 Azure usage。Google 要贏一份新商業關係、一個新 identity federation 設計，通常仲要一間新 SI。E7（$99）將 E5、Copilot、Agent 365 包埋，seat 已經以百萬計。所以「Gemini Enterprise 對 Copilot」好少係 model quality 決定。[!fact]',
          en: 'A CIO can add Copilot, Fabric capacity and Azure consumption to a contract, identity system and security review that **already exist**. Google must win a new commercial relationship, a new identity federation design and usually a new SI. E7 at $99 bundles E5, Copilot and Agent 365, with seats already in the millions. That is why Gemini Enterprise versus Copilot is rarely decided on model quality. [!fact]' } },
        { tag: 'AWS', title: { zh: '廣度、裝機量同 partner 深度', en: 'Breadth, installed base and partner depth' }, body: {
          zh: '最多企業 data 已經喺 S3，最多 app 已經喺 AWS。留喺 AWS 嘅方案唔使搬 data、唔使新 contract，仲可以扣 EDP。Marketplace 同 partner ecosystem 最大。AWS 唔使產品最好，只要「夠好兼且已經喺度」。[!fact]',
          en: 'More enterprise data is already in S3 and more applications already on AWS than anywhere else. An answer that stays on AWS moves no data, needs no new contract and burns down the EDP. Its marketplace and partner ecosystem are the largest. AWS does not need the best product, only one that is good enough and already there. [!fact]' } },
        { tag: 'Databricks', title: { zh: 'Spark 為本嘅 ML／工程團隊同 open source 心智', en: 'Spark-centric ML and engineering teams, and open-source mindshare' }, body: {
          zh: '一隊寫 Spark 同 Python 嘅工程師唔會因為 BigQuery 易用就轉。data 永遠喺客人個 bucket、Unity Catalog open source、三個雲一樣：對「我要擁有自己 data」嘅 CTO，呢個論點 BigQuery 原生 storage 答唔到。Run-rate 增長超過 80%（2026 Q2，自行公佈）。[!fact]',
          en: 'A team of engineers writing Spark and Python will not switch because BigQuery is easier. Data always in the customer’s bucket, an open-source Unity Catalog, the same on three clouds: for a CTO who says “I must own my data”, BigQuery’s native storage has no answer to that argument. Run-rate growing more than 80% (Q2 2026, self-reported). [!fact]' } },
        { tag: 'Snowflake', title: { zh: 'SQL analyst 嘅簡單、data 分享、multi-cloud 中立', en: 'SQL-analyst simplicity, data sharing and multi-cloud neutrality' }, body: {
          zh: '幾乎唔使 tuning，每個團隊一個 warehouse，analyst 最鍾意。Marketplace 同 zero-copy 分享嘅 network 效應比 BigQuery sharing 強。喺 AWS、Azure、Google Cloud 體驗一樣，對唔想押注單一雲嘅客人係真賣點。[!fact]',
          en: 'Near-zero tuning, a warehouse per team, loved by analysts. Its Marketplace and zero-copy sharing have a stronger network effect than BigQuery sharing. The same experience on AWS, Azure and Google Cloud is a real selling point for a customer unwilling to bet on one cloud. [!fact]' } },
        { tag: 'OpenAI / Anthropic', title: { zh: 'Model 心智同直接嘅開發者關係', en: 'Model mindshare and direct developer relationships' }, body: {
          zh: '開發者同員工自己揀佢哋，唔使 IT 推。Menlo 報告企業 LLM API 開支 Anthropic 55%、OpenAI 31%、Google 9%；Claude Code 同 Codex 攞咗約 70% 企業 AI coding 開支（Menlo 係 Anthropic 投資者，只可以當方向）。OpenAI 仲有 Frontier 連 FDE 直接爭 agent control plane。[!fact]',
          en: 'Developers and employees choose them without IT pushing. Menlo reports enterprise LLM API spend at Anthropic 55%, OpenAI 31%, Google 9%, and Claude Code plus Codex at about 70% of enterprise AI coding spend (Menlo is an Anthropic investor; directional only). OpenAI also has Frontier, with FDEs, competing directly for the agent control plane. [!fact]' } },
        { tag: { zh: 'Google 自己嘅弱點 1', en: 'Google’s own weakness 1' }, title: { zh: '企業 sales 覆蓋同關係深度', en: 'Enterprise sales coverage and relationship depth' }, body: {
          zh: 'Google 通常以第二或第三個雲入場，多數只做分析或 AI。「企業 sales 同支援較薄」係長期嘅行內印象，但研究搵到嘅公開 analyst 評論係 2016–17 年嘅，無 2026 年嘅量化證據。所以當**聲譽**處理，唔好當現況 data 講。[!conv]',
          en: 'Google usually enters as the second or third cloud, often for analytics or AI only. Thinner enterprise sales and support is a long-running industry impression, but the public analyst commentary the research found dates from 2016–17, with no 2026 quantified evidence. Treat it as **reputation**, not current measurement. [!conv]' } },
        { tag: { zh: 'Google 自己嘅弱點 2', en: 'Google’s own weakness 2' }, title: { zh: '改名同停產嘅聲譽', en: 'Naming churn and the deprecation reputation' }, body: {
          zh: 'Agentspace → Gemini Enterprise；Vertex AI → Gemini Enterprise Agent Platform → Gemini platform，大約一年內。Partner 要重新認證，買家會混亂。Killed by Google 列出 312 個已停產嘅 Google 產品（多數係消費者產品）[!fact]。公道講法：改名係品牌層面，data product 嘅 API、IAM role 同 billing SKU 保留舊名；被停產嘅多數係消費者產品，唔係企業雲服務。但客人嘅擔心係真，要正面答，contract 入面嘅 deprecation 條款要同客人一齊睇 [!conv]。',
          en: 'Agentspace to Gemini Enterprise; Vertex AI to Gemini Enterprise Agent Platform to Gemini platform, in about a year. Partners must re-certify and buyers get confused. Killed by Google lists 312 discontinued Google products, mostly consumer [!fact]. The fair framing: renames are brand-level, with the data products’ APIs, IAM roles and billing SKUs keeping the old names, and the discontinued products are mostly consumer ones, not enterprise cloud services. But the customer’s worry is real and must be answered directly, by reading the deprecation terms in the contract together [!conv].' } },
        { tag: { zh: 'Google 自己嘅弱點 3', en: 'Google’s own weakness 3' }, title: { zh: '企業 LLM API 份額同第三方引力', en: 'Enterprise LLM API share and third-party gravity' }, body: {
          zh: '雲收入升緊，但企業 model 開支份額跌緊（Menlo：21% → 9%）。Snowflake 同 Databricks 最大嘅承諾同 Marketplace deal 喺 AWS 同 Azure；Azure Databricks 係 first-party；OpenAI model 喺 Google Cloud 唔係 GA 主打。Partner 計劃嘅 Diamond 門檻偏向大型 GSI。管理層自己都講 capacity 受限。[!fact]',
          en: 'Cloud revenue is rising while share of enterprise model spend falls (Menlo: 21% to 9%). Snowflake’s and Databricks’ largest commitments and marketplace volume are on AWS and Azure; Azure Databricks is first-party; OpenAI models are not a GA headline on Google Cloud. The partner programme’s Diamond bar favours large GSIs. Management itself cites capacity constraints. [!fact]' } },
      ],
    },

    { t: 'h', id: 'depends', text: { zh: '三、「睇客人現有 architecture」即係睇乜', en: '3. What “it depends on the existing architecture” actually depends on' } },
    {
      t: 'p',
      body: {
        zh: '「It depends」係 consultant 最令人討厭嘅答案，除非你即刻講埋 depends on **乜**。下面七樣嘢，每樣都可以喺第一次會議問到，問完你就知呢單係攻、共存定係走。',
        en: '“It depends” is the most irritating answer a consultant gives, unless you immediately say **on what**. Each of the seven factors below can be asked in a first meeting, and once asked you know whether the deal is an attack, a coexistence play or a walk-away.',
      },
    },
    {
      t: 'matrix',
      m: {
        title: { zh: '七個決定因素', en: 'Seven deciding factors' },
        cols: [{ zh: '因素', en: 'Factor' }, { zh: '要問嘅問題', en: 'The question to ask' }, { zh: '傾向 Google', en: 'Tilts toward Google' }, { zh: '傾向現有 vendor', en: 'Tilts toward the incumbent' }],
        rows: [
          { head: { zh: 'Data 引力同 egress', en: 'Data gravity and egress' }, cells: [
            { zh: '呢個結果要用嘅 data，而家實際喺邊個雲、幾大、每日變幾多？', en: 'Where does the data for this outcome physically sit, how big is it and how much changes daily?' },
            { zh: 'Data 已經喺 Google（Ads、GA4、Workspace），或者係新 data。', en: 'The data is already with Google (Ads, GA4, Workspace), or it is new data.' },
            { zh: '幾百 TB 喺 S3 或 ADLS 而且日日更新。一次性搬出嚟唔貴（BigQuery Omni 由 AWS N. Virginia cross-cloud 傳輸 $0.09/GiB [!fact]），貴嘅係持續同步同重寫 pipeline。', en: 'Hundreds of terabytes in S3 or ADLS, updated daily. A one-off move is not expensive (BigQuery Omni cross-cloud transfer from AWS N. Virginia is $0.09 per GiB [!fact]); continuous sync and pipeline rewrites are.' },
          ] },
          { head: { zh: 'Iceberg 互通', en: 'Iceberg interop' }, cells: [
            { zh: '啲表係咪 open format？邊個 catalog 管？另一個 engine 可唔可以原地讀？', en: 'Are the tables in an open format? Which catalog owns them? Can another engine read them in place?' },
            { zh: '表係 Iceberg，catalog 係 Unity、Glue 或 Horizon：borderless Lakehouse 可以 federate，唔使搬。', en: 'Tables are Iceberg and the catalog is Unity, Glue or Horizon: the borderless Lakehouse can federate without moving them.' },
            { zh: 'Data 喺專有原生 format （Snowflake native table、Redshift managed storage），要 export 先讀到。', en: 'Data is in a proprietary native format (Snowflake native tables, Redshift managed storage) and must be exported to be read.' },
          ] },
          { head: { zh: 'Identity 資產', en: 'Identity estate' }, cells: [
            { zh: '員工用乜登入？Entra ID、Google identity、Okta？permission 喺邊度定義？', en: 'How do employees sign in: Entra ID, Google identity, Okta? Where are permissions defined?' },
            { zh: 'Workspace 公司；或者 workload 係機器對機器，唔涉及員工 identity。', en: 'A Workspace company; or a machine-to-machine workload with no employee identity involved.' },
            { zh: 'Entra ID + M365：Copilot 同 Fabric 繼承現有 permission；Google 要做 federation 同 ACL 同步（做得到，但係一個項目）。', en: 'Entra ID plus M365: Copilot and Fabric inherit existing permissions; Google needs federation and ACL sync (possible, but a project).' },
          ] },
          { head: { zh: '現有 commit contract', en: 'Existing commit contracts' }, cells: [
            { zh: '有無 EDP（AWS）、MACC（Microsoft）或者 Google commit？幾時到期？用咗幾多？', en: 'Is there an EDP (AWS), a MACC (Microsoft) or a Google commit? When does it expire and how much is used?' },
            { zh: '已經有 Google commit 未用完；或者現有 commit 就快 renewal，有得傾。', en: 'An unspent Google commit already exists; or the incumbent commit is near renewal and negotiable.' },
            { zh: '未用完嘅 EDP／MACC 對買家係「免費錢」，仲可以用嚟買 Marketplace 上面嘅 Snowflake、Databricks。', en: 'An unspent EDP or MACC is “free money” to the buyer, and can also buy Snowflake or Databricks through the marketplace.' },
          ] },
          { head: { zh: '團隊技能', en: 'Skills on the team' }, cells: [
            { zh: 'Data team 每日寫乜？T-SQL、Spark/Python、定係標準 SQL？有幾多人？', en: 'What does the data team write every day: T-SQL, Spark/Python or standard SQL? How many people?' },
            { zh: 'SQL 為主、platform 團隊細、想少管基建。', en: 'SQL-first, a small platform team, a wish to manage less infrastructure.' },
            { zh: '一隊 Spark 工程師（Databricks）；或者 T-SQL + Power BI 團隊（Fabric）。再培訓成本通常大過 licence 差價 [!conv]。', en: 'A team of Spark engineers (Databricks); or a T-SQL and Power BI team (Fabric). Retraining usually costs more than any licence difference [!conv].' },
          ] },
          { head: { zh: 'BI 工具', en: 'BI tool' }, cells: [
            { zh: '管理層睇嘅 dashboard 喺邊個工具？有幾多 report？', en: 'Which tool holds the dashboards executives read? How many reports exist?' },
            { zh: 'Looker、Tableau 或者未標準化。', en: 'Looker, Tableau, or not yet standardised.' },
            { zh: 'Power BI 幾千份 report：Fabric Direct Lake 係最短路徑。Google 唔應該叫人換 BI，應該做 Power BI 下面嘅 data source。', en: 'Thousands of Power BI reports: Fabric Direct Lake is the shortest path. Google should not ask anyone to change BI tool, but be a source beneath Power BI.' },
          ] },
          { head: { zh: '監管同地區', en: 'Regulation and region' }, cells: [
            { zh: 'Data 要留喺邊個司法管轄區？regulator 要求乜（audit 權、exit plan、集中風險）？', en: 'In which jurisdiction must data stay? What does the regulator require (audit rights, exit plans, concentration risk)?' },
            { zh: '所需地區 Google 有 region（例如香港、新加坡、雅加達、曼谷），或者監管要求分散集中風險。', en: 'Google has a region where it is needed (Hong Kong, Singapore, Jakarta, Bangkok, for example), or the regulator wants concentration risk spread.' },
            { zh: '需要嘅國家 Google 無 region 而 competitor 有：Azure 列出約 77 個 region，遠多過 Google 嘅 43 個。', en: 'Google has no region in the required country and a rival does: Azure lists roughly 77 regions against Google’s 43.' },
          ] },
        ],
        caption: {
          zh: 'Region 數：Google 43 個 region／130 個 zone，AWS 40／127，Azure 約 77（已有或即將推出）[!fact]。Region 數已經唔係 Google 對 AWS 嘅弱點，但對 Azure 仍然係。',
          en: 'Region counts: Google 43 regions and 130 zones, AWS 40 and 127, Azure roughly 77 available or announced [!fact]. Region count is no longer a Google weakness against AWS, but it still is against Azure.',
        },
      },
    },
    {
      t: 'tree',
      tree: {
        id: 'tree:competitive/fight-coexist-walk',
        title: { zh: '攻、共存、經對方 platform 賣，定係走？', en: 'Fight, coexist, sell through, or walk?' },
        intro: { zh: '用上面嘅因素行一次。呢個係作者嘅 inference 框架 [!assume]，唔係 Google 嘅官方方法。', en: 'Walk a deal through the factors above. This is the author’s reasoning aid [!assume], not an official Google method.' },
        root: 'q1',
        nodes: {
          q1: { q: { zh: '呢個結果要用嘅 data，主要喺邊？', en: 'Where does the data for this outcome mainly sit?' }, help: { zh: '問嘅係「呢個結果」嘅 data，唔係成間公司。', en: 'Ask about the data for this outcome, not the whole company.' }, options: [
            { label: { zh: '喺 Google，或者係全新 data', en: 'With Google, or it is new data' }, next: 'q2' },
            { label: { zh: '喺 AWS／Azure，或者喺 Databricks／Snowflake', en: 'On AWS or Azure, or in Databricks or Snowflake' }, next: 'q3' },
          ] },
          q2: { q: { zh: '現有 vendor 嘅 contract （EA、EDP）入面，係咪已經包咗一個「夠好」嘅對應產品？', en: 'Does the incumbent’s contract (EA, EDP) already include a good-enough equivalent?' }, options: [
            { label: { zh: '無', en: 'No' }, next: 'r_lead' },
            { label: { zh: '有，例如 Fabric capacity 或 Copilot seat', en: 'Yes, for example Fabric capacity or Copilot seats' }, next: 'r_outcome' },
          ] },
          q3: { q: { zh: '呢個結果可唔可以原地讀 data 嚟做（Iceberg federation、connector）？', en: 'Can the outcome be delivered by reading the data in place (Iceberg federation, connectors)?' }, options: [
            { label: { zh: '可以', en: 'Yes' }, next: 'q4' },
            { label: { zh: '唔可以，data 一定要搬', en: 'No, the data would have to move' }, next: 'q5' },
          ] },
          q4: { q: { zh: '對呢個結果，Google 有無現有 platform 做唔到或者做得明顯差嘅不對稱優勢？', en: 'For this outcome, does Google have an asymmetric advantage the incumbent platform cannot match?' }, help: { zh: '例如：要同 Ads／GA4 data 合併、多模態（圖、片、語音）、Spanner 級數嘅 consistency、按 usage 而唔係按 seat 買。', en: 'For example: joining with Ads or GA4 data, multimodal (image, video, voice), Spanner-class consistency, buying on consumption rather than per seat.' }, options: [
            { label: { zh: '有，而且客人自己都認', en: 'Yes, and the customer agrees' }, next: 'r_wedge' },
            { label: { zh: '無明顯優勢', en: 'No clear advantage' }, next: 'r_through' },
          ] },
          q5: { q: { zh: '有無逼客人郁嘅 event （renewal、成本爆煲、監管期限）？', en: 'Is there a compelling event forcing a move (a renewal, a cost wall, a regulatory deadline)?' }, options: [
            { label: { zh: '有，而且有日期', en: 'Yes, with a date' }, next: 'r_migrate' },
            { label: { zh: '無', en: 'No' }, next: 'r_walk' },
          ] },
          r_lead: { result: { zh: '正面攻：Google 主導', en: 'Compete head-on: Google leads' }, why: { zh: 'Data 喺你度，competitor 無現成 contract 優勢。用產品同 partner 嘅行業 IP 贏。', en: 'The data is with you and the rival has no contract advantage in place. Win on product and the partner’s industry IP.' }, caveat: { zh: '仍然要問 identity 同技能：Workspace 定 M365？團隊寫乜？', en: 'Still ask about identity and skills: Workspace or M365? What does the team write?' } },
          r_outcome: { result: { zh: '用結果去攻，預咗要打價錢', en: 'Lead with the outcome and expect a price fight' }, why: { zh: 'Competitor 會話「已經包咗」。你要證明包咗嗰樣嘢做唔到呢個具體結果，或者總成本其實高（capacity 要加大、seat 用唔盡）。', en: 'The rival will say it is already included. You must show that what is included cannot deliver this specific outcome, or that total cost is in fact higher (capacity must grow, seats sit unused).' }, caveat: { zh: '如果「包咗嗰樣」真係做得到，認輸，搵第二個 workload。', en: 'If the bundled product genuinely does the job, concede and find another workload.' } },
          r_wedge: { result: { zh: '共存 + 楔子 workload', en: 'Coexist and land a wedge workload' }, why: { zh: '原地讀 data，唔郁現有 platform，只做 Google 有不對稱優勢嗰一個結果。現有 vendor 唔會視為威脅，客人唔使冒險。', en: 'Read the data in place, leave the incumbent platform untouched and deliver only the outcome where Google has an asymmetric edge. The incumbent sees no threat and the customer takes no risk.' }, caveat: { zh: 'Federation 有成本同 latency；cross-cloud join 有上限（BigQuery Omni 每次 cross-cloud 傳輸上限 60 GB）。先做技術驗證。', en: 'Federation has cost and latency, and cross-cloud joins are capped (BigQuery Omni transfers at most 60 GB per cross-cloud join). Validate technically first.' } },
          r_through: { result: { zh: '經對方 platform 賣：贏 token，唔好爭 platform', en: 'Sell through their platform: win the tokens, not the platform' }, why: { zh: 'Gemini 喺 Databricks 同 Snowflake 入面原生有得用。客人留喺原有 platform，Google 仍然賺 model usage。', en: 'Gemini is native inside Databricks and Snowflake. The customer stays on its platform and Google still earns model consumption.' }, caveat: { zh: '呢種收入點樣計入 Google seller 或 partner 嘅業績並無公開資料 [!assume]。面試唔好講到好似知內部規則。', en: 'How such revenue is credited to a Google seller or partner is not public [!assume]. Do not speak in an interview as if you know the internal rules.' } },
          r_migrate: { result: { zh: 'Migration 一個有邊界嘅 workload，配 migration 工廠型 partner', en: 'Migrate one bounded workload with a migration-factory partner' }, why: { zh: '有日期嘅 event 令搬遷成本變得合理。揀一個範圍清楚嘅 workload，唔好一次過搬晒。', en: 'A dated event justifies the cost of moving. Choose one clearly bounded workload rather than everything at once.' }, caveat: { zh: '如果時間唔夠（例如 renewal 剩九個月），先傾短期延期，唔好承諾做唔到嘅時間表。', en: 'If time is short (nine months to a renewal, say), negotiate a short extension first rather than promise an impossible timeline.' } },
          r_walk: { result: { zh: '走，或者長線培育', en: 'Walk away, or nurture for the long term' }, why: { zh: 'Data 要搬、無逼客人郁嘅 event、Google 無不對稱優勢：呢單會燒晒 partner 嘅 pre-sales 預算然後輸。最好嘅做法係留個好印象，等 renewal 年。', en: 'The data must move, nothing forces the customer to act and Google has no asymmetric edge: this deal will burn the partner’s pre-sales budget and lose. Leave a good impression and return in the renewal year.' }, caveat: { zh: '走之前確認一次：會唔會有一個全新、唔使搬 data 嘅 workload？', en: 'Before walking, check once more for a brand-new workload that needs no data moved.' } },
        },
      },
    },

    { t: 'h', id: 'radar', text: { zh: '四、形狀比較', en: '4. Comparing shapes' } },
    {
      t: 'widget', id: 'competitive/radar',
      title: { zh: '五個 platform、八個維度（示意）', en: 'Five platforms, eight dimensions (illustrative)' },
      caption: {
        zh: '一次揀兩三個嚟比。留意 Google 同 Microsoft 嘅形狀幾乎相反：一個強喺自家 model 同易用、弱喺分發；另一個相反。[!illus] 分數係作者判斷。',
        en: 'Compare two or three at a time. Notice that Google’s and Microsoft’s shapes are almost opposite: one strong on first-party models and ease and weak on distribution, the other the reverse. [!illus] Scores are the author’s judgement.',
      },
    },
    {
      t: 'widget', id: 'competitive/scorecard',
      title: { zh: '加權比較：改權重，睇排名點變', en: 'Weighted comparison: change the weights, watch the ranking move' },
      caption: {
        zh: '試下「Microsoft 銀行」同「Spark ML 團隊」兩個 preset：Google 喺兩個都唔係第一。再試「細團隊、AI 主導」。重點唔係邊個贏，而係**邊條準則一郁，排名就反轉**：嗰條就係你第一次會議要問清楚嘅嘢。[!illus]',
        en: 'Try the “Microsoft-standard bank” and “Spark ML team” presets: Google is first in neither. Then try “Lean, AI-led team”. The point is not who wins but **which criterion flips the ranking when it moves**: that is the one to pin down in the first meeting. [!illus]',
      },
    },

    { t: 'h', id: 'h2h', text: { zh: '五、九場正面交鋒', en: '5. Nine head-to-heads' } },
    {
      t: 'p',
      body: {
        zh: '每場有：真實分別（有 list price）、邊個幾時贏、competitor seller 會埋嘅陷阱問題 [!conv]，同一段肯認事實嘅英文講法。陷阱問題係行內常見套路嘅整理，唔係引述任何 vendor 嘅官方 sales 材料。',
        en: 'Each has: real discriminators with list prices, who wins when, the trap question the rival seller will plant [!conv], and a spoken English position that concedes the facts. The trap questions summarise common field tactics; they are not quotations from any vendor’s official sales material.',
      },
    },
    {
      t: 'details', summary: 'BigQuery vs Snowflake',
      blocks: [
        { t: 'matrix', m: {
          cols: [{ zh: '分別', en: 'Discriminator' }, 'BigQuery', 'Snowflake'],
          rows: [
            { head: { zh: 'Pricing 單位', en: 'Pricing unit' }, cells: [
              { zh: '按 bytes scanned **$6.25/TiB**，或者 slot **$0.04 / $0.06 / $0.10** 每 slot-hour。', en: 'Per scan at **$6.25 per TiB**, or slots at **$0.04 / $0.06 / $0.10** per slot-hour.' },
              { zh: '按 warehouse 開住嘅時間：**$2–4/credit**（新加坡 $2.50–5.00）。', en: 'Per warehouse uptime: **$2–4 per credit** ($2.50–5.00 in Singapore).' } ] },
            { head: { zh: '運維', en: 'Operations' }, cells: [
              { zh: '完全無 cluster。', en: 'No clusters at all.' },
              { zh: '要揀 warehouse size 同 auto-suspend，但已經係業界最簡單之一。', en: 'Needs warehouse sizing and auto-suspend, yet is among the simplest in the industry.' } ] },
            { head: { zh: '雲中立', en: 'Cloud neutrality' }, cells: [
              { zh: '去 AWS／Azure 只可以靠 Omni（on-demand $9.125/TiB；AWS 6 個 region、Azure 1 個；無 DML、無 BigQuery ML）。', en: 'Reaches AWS and Azure only through Omni (on-demand $9.125 per TiB; six AWS regions, one Azure; no DML, no BigQuery ML).' },
              { zh: '三個雲同一個產品。', en: 'The same product on three clouds.' } ] },
            { head: 'AI', cells: [
              { zh: '自家 Gemini 同 TPU，SQL 入面直接用。', en: 'First-party Gemini and TPUs, used directly from SQL.' },
              { zh: '每個 model 都係租（Anthropic、OpenAI、Gemini）。', en: 'Every model is rented (Anthropic, OpenAI, Gemini).' } ] },
            { head: { zh: 'Data 分享', en: 'Data sharing' }, cells: [
              { zh: 'BigQuery sharing（前稱 Analytics Hub）：功能齊，network 較細。', en: 'BigQuery sharing (formerly Analytics Hub): complete features, a smaller network.' },
              { zh: 'Marketplace network 效應較強。', en: 'A stronger Marketplace network effect.' } ] },
          ],
          caption: { zh: '**邊個幾時贏**：Google 贏喺客人有 Ads／GA4 data、想 serverless、或者 AI 主導。Snowflake 贏喺 data 喺 AWS／Azure、團隊以 SQL analyst 為主、或者 multi-cloud 一致好重要。突發 ad hoc 工作偏向 BigQuery；穩定可預測嘅併發喺 Snowflake 較易預算。', en: '**Who wins when**: Google when the customer has Ads or GA4 data, wants serverless or is AI-led. Snowflake when the data lives on AWS or Azure, the team is SQL-analyst-heavy or multi-cloud sameness matters. Spiky ad hoc work favours BigQuery; steady, predictable concurrency is easier to budget on Snowflake.' },
        } },
        { t: 'callout', kind: 'warn', title: { zh: 'Competitor 會埋嘅陷阱', en: 'The trap the rival plants' }, body: {
          zh: '「問下 Google：analyst 對住最大 張 table 行一句無 filter 嘅 query，張單係幾多？同埋 BigQuery 可唔可以喺你 data 所在嘅 AWS 原生行？」\n\n**點答**：兩樣都認。On-demand 真係按 bytes scanned 計，所以 production 要用 reservation 同 quota 封頂（slot 模式下最壞情況係慢，唔係貴）。Omni 唔係完整 BigQuery。然後問返：你哋而家有幾多 warehouse 係開住無人用？',
          en: '“Ask Google what the bill is when an analyst runs an unfiltered query on your biggest table. And can BigQuery run natively on AWS, where your data is?”\n\n**How to answer**: concede both. On-demand really is billed per scan, so production should run on reservations and quotas that cap spend (under slots the worst case is slow, not expensive). Omni is not full BigQuery. Then ask in return: how many of your warehouses are running right now with nobody using them?' } },
        { t: 'say', en: 'If your data is in AWS and your analysts are happy, Snowflake is a good answer and I would not ask you to move it. Where BigQuery earns a place is the workload that is spiky, or AI-heavy, or built on your Google Ads and GA4 data. There you pay per query instead of per hour of warehouse, and Gemini runs inside the SQL. So the question I would ask is which workload, not which platform.', zh: '如果你啲 data 喺 AWS 而 analyst 用得開心，Snowflake 係好答案，我唔會叫你搬。BigQuery 值得有一席位嘅係突發、AI 重、或者建喺 Google Ads 同 GA4 data 上面嘅 workload：嗰度你按 query 畀錢而唔係按 warehouse 鐘數，Gemini 就喺 SQL 入面行。所以我會問邊個 workload，唔係邊個 platform。' },
      ],
    },
    {
      t: 'details', summary: 'BigQuery vs Databricks',
      blocks: [
        { t: 'matrix', m: {
          cols: [{ zh: '分別', en: 'Discriminator' }, 'BigQuery', 'Databricks'],
          rows: [
            { head: { zh: '用家', en: 'Persona' }, cells: [
              { zh: 'SQL analyst 同 analytics engineer。', en: 'SQL analysts and analytics engineers.' },
              { zh: 'Data engineer 同 ML engineer（Spark、Python）。', en: 'Data and ML engineers (Spark, Python).' } ] },
            { head: { zh: 'Storage', en: 'Storage' }, cells: [
              { zh: '原生 storage 專有；開放選項係 Lakehouse 嘅 managed Iceberg 表（GA）。', en: 'Native storage is proprietary; the open option is managed Iceberg tables in Lakehouse (GA).' },
              { zh: '永遠係客人個 bucket 入面嘅 open format。', en: 'Always open formats in the customer’s bucket.' } ] },
            { head: { zh: '運維同成本', en: 'Operations and cost' }, cells: [
              { zh: '最簡單；兩個 meter。', en: 'The simplest; two meters.' },
              { zh: '要熟手工程師；DBU（$0.15–0.40）× SKU × cloud VM 難預測。', en: 'Needs skilled engineers; DBU ($0.15–0.40) × SKU × cloud VM is hard to forecast.' } ] },
            { head: { zh: 'Spark／ML 深度', en: 'Spark and ML depth' }, cells: [
              { zh: 'Managed Service for Apache Spark（前稱 Dataproc）係配角；BigQuery ML 適合 SQL 人。', en: 'Managed Service for Apache Spark (formerly Dataproc) is a supporting act; BigQuery ML suits SQL people.' },
              { zh: '標竿。', en: 'The benchmark.' } ] },
            { head: { zh: '商業關係', en: 'Commercial relationship' }, cells: [
              { zh: 'Borderless Lakehouse 可以 federate Unity Catalog；Gemini Enterprise 有 Databricks connector。', en: 'The borderless Lakehouse federates Unity Catalog; Gemini Enterprise has a Databricks connector.' },
              { zh: '喺 Google Cloud 上面行同賣，Gemini 係原生 model：單可以係「both」。', en: 'Runs and sells on Google Cloud with Gemini as a native model: the deal can be “both”.' } ] },
          ],
          caption: { zh: '**邊個幾時贏**：Databricks 贏喺已經有 Spark 資產或者要 multi-cloud 治理（Unity Catalog）。BigQuery 贏喺全新analytics workload 同 Gemini-in-SQL。喺 Google Cloud 上面，最常見嘅好結果係兩個都用。', en: '**Who wins when**: Databricks where a Spark estate or multi-cloud governance (Unity Catalog) already exists. BigQuery for greenfield analytics and Gemini-in-SQL. On Google Cloud the most common good outcome is both.' },
        } },
        { t: 'callout', kind: 'warn', title: { zh: 'Competitor 會埋嘅陷阱', en: 'The trap the rival plants' }, body: {
          zh: '「你啲 data 係用 open format 放喺自己個 bucket，定係鎖喺 Google 嘅專有 storage 入面？你嘅 exit plan 係乜？」\n\n**點答**：認咗先：BigQuery 原生 storage 係專有。然後講選擇：重視可攜性嘅 data 集可以由第一日用 managed Iceberg 表，放喺你自己嘅 Cloud Storage，Spark、Flink、Trino 都讀到。再補一句：open format 減低 data 層嘅鎖定，但 Unity Catalog、notebook 同 DBU contract 一樣係黐身嘅。',
          en: '“Is your data in an open format in your own bucket, or locked in Google’s proprietary storage? What is your exit plan?”\n\n**How to answer**: concede first: BigQuery native storage is proprietary. Then give the choice: datasets where portability matters can use managed Iceberg tables from day one, in your own Cloud Storage, readable by Spark, Flink and Trino. Then add: open formats reduce lock-in at the data layer, but Unity Catalog, notebooks and a DBU contract are sticky too.' } },
        { t: 'say', en: 'I would not try to take Spark away from a team that is good at it. Databricks is the benchmark for that work, and it runs on Google Cloud. What I would add is BigQuery for the analysts who just want SQL without managing clusters, reading the same Iceberg tables through catalog federation. One copy of the data, two engines, each used by the people it suits.', zh: '一隊用得好 Spark 嘅團隊，我唔會嘗試攞走佢哋嘅 Spark。Databricks 係嗰類工作嘅標竿，而且佢喺 Google Cloud 上面行得。我會加嘅係 BigQuery，俾只想寫 SQL、唔想管 cluster 嘅 analyst，經 catalog federation 讀同一批 Iceberg 表。一份 data、兩個 engine，各自俾啱用嘅人用。' },
      ],
    },
    {
      t: 'details', summary: 'BigQuery vs Amazon Redshift',
      blocks: [
        { t: 'matrix', m: {
          cols: [{ zh: '分別', en: 'Discriminator' }, 'BigQuery', 'Redshift'],
          rows: [
            { head: { zh: '預設地位', en: 'Default status' }, cells: [
              { zh: '通常係「分析專用嘅第二個雲」。', en: 'Usually the analytics-only second cloud.' },
              { zh: 'Data 喺 S3 而 EDP 未用完嗰陣嘅預設。', en: 'The default when the data is in S3 and the EDP is unspent.' } ] },
            { head: 'Serverless', cells: [
              { zh: '設計上就係 serverless，無底價。', en: 'Serverless by design, with no floor.' },
              { zh: 'Redshift Serverless **$0.375/RPU-hour**，最少 4 RPU（約 $1.50/hour）；3 年 reservation 最多慳 45%。', en: 'Redshift Serverless at **$0.375 per RPU-hour** with a 4-RPU minimum (about $1.50/hour); reservations save up to 45% over three years.' } ] },
            { head: { zh: 'AWS 嘅追趕', en: 'AWS closing the gap' }, cells: [
              { zh: '易用度同整合仍然領先。', en: 'Still ahead on ease and integration.' },
              { zh: 'S3 Tables（managed Iceberg）+ Athena + SageMaker Lakehouse 正喺度拉近。', en: 'S3 Tables (managed Iceberg), Athena and SageMaker Lakehouse are narrowing it.' } ] },
            { head: { zh: 'Migration 成本', en: 'Migration cost' }, cells: [
              { zh: 'BigQuery Migration Service 有 Redshift SQL 翻譯；Partner Cross-Cloud Interconnect for AWS 係定額收費。', en: 'BigQuery Migration Service translates Redshift SQL; Partner Cross-Cloud Interconnect for AWS is flat-rate.' },
              { zh: '成本主要係重寫 pipeline 同雙軌運行，唔係 query 價錢。', en: 'Cost is dominated by pipeline rewrites and dual running, not query price.' } ] },
          ],
          caption: { zh: '**邊個幾時贏**：好少係純取代。Google 贏嘅係「分析專用第二個雲」嘅單；AWS 保住貼近 app 嘅 warehouse。', en: '**Who wins when**: rarely a pure displacement. Google wins analytics-only second-cloud deals; AWS keeps the warehouses that sit next to applications.' },
        } },
        { t: 'callout', kind: 'warn', title: { zh: 'Competitor 會埋嘅陷阱', en: 'The trap the rival plants' }, body: {
          zh: '「將 200 TB 搬出 S3 要幾多 egress？邊個重寫 400 條 pipeline？你個 EDP 本身已經包咗 Redshift。」\n\n**點答**：分開兩樣。Egress 係嚇人字眼：用有文件嘅 $0.09/GiB 計，200 TiB × 1,024 × $0.09 = **$18,432**，一次性 [!illus]。真正貴嘅係重寫 pipeline、雙軌運行同持續同步，呢樣要認。所以唔好提全面 migration：提一個新 workload，或者原地讀 Iceberg 表。',
          en: '“What will egress cost to move 200 TB out of S3? Who rewrites 400 pipelines? Your EDP already covers Redshift.”\n\n**How to answer**: separate the two. Egress is the scare word: at the documented $0.09 per GiB, 200 TiB × 1,024 × $0.09 = **$18,432**, once [!illus]. The real cost is rewriting pipelines, dual running and continuous sync, and that you concede. So do not propose a wholesale migration: propose one new workload, or reading Iceberg tables in place.' } },
        { t: 'say', en: 'Your operational analytics next to your AWS applications should stay where it is. Moving it would cost you a pipeline rewrite for very little gain. The one-off egress is actually small, on the order of eighteen thousand dollars for two hundred terabytes at list price. The rewrite is the real cost. So I would rather land one new workload that needs Gemini or your marketing data, prove it, and leave the rest alone.', zh: '貼住 AWS app 嘅營運分析應該留喺原地，搬佢要重寫 pipeline，得益好少。一次性 egress 其實唔多，200 TB 按 list price 大約一萬八千美元；重寫先係真成本。所以我寧願落一個需要 Gemini 或者你哋營銷 data 嘅新 workload，證明咗先，其餘唔郁。' },
      ],
    },
    {
      t: 'details', summary: 'BigQuery vs Microsoft Fabric',
      blocks: [
        { t: 'matrix', m: {
          cols: [{ zh: '分別', en: 'Discriminator' }, 'BigQuery', 'Microsoft Fabric'],
          rows: [
            { head: { zh: '靠乜入場', en: 'What it rides in on' }, cells: [
              { zh: '配 Looker；要新 contract 同 identity 設計。', en: 'Pairs with Looker; needs a new contract and identity design.' },
              { zh: '靠 Power BI 同 EA。F64 起睇 report 唔使 Pro licence。', en: 'Rides Power BI and the EA. From F64, report viewers need no Pro licence.' } ] },
            { head: { zh: 'Pricing', en: 'Pricing' }, cells: [
              { zh: '按 query 或 slot：跟 usage 升跌。', en: 'Per query or slot: tracks usage up and down.' },
              { zh: 'Capacity 池：每月固定，reservation 慳約 41%；難 size、會 throttle [!conv]。', en: 'A capacity pool: fixed monthly, about 41% off with a reservation; hard to size and it throttles [!conv].' } ] },
            { head: { zh: '規模同成熟度', en: 'Scale and maturity' }, cells: [
              { zh: '極大規模同工程主導嘅工作較成熟。', en: 'More mature at very large scale and for engineering-led work.' },
              { zh: '同 Office、Teams、Excel 整合最好；極大規模下 engine 未及 competitor 成熟 [!conv]。', en: 'The best integration with Office, Teams and Excel; engines less proven at very large scale [!conv].' } ] },
            { head: { zh: '共存', en: 'Coexistence' }, cells: [
              { zh: '可以做 Power BI 下面嘅 data source [!conv]。', en: 'Can sit beneath Power BI as a data source [!conv].' },
              { zh: 'OneLake shortcut 可以讀其他雲嘅 data，所以 Fabric 可以坐喺 Google 存放嘅 data 上面 [!conv]。', en: 'OneLake shortcuts can read data in other clouds, so Fabric can sit on top of data that Google hosts [!conv].' } ] },
          ],
          caption: { zh: '**邊個幾時贏**：Fabric 贏喺 Microsoft 標準化、BI 主導嘅公司。BigQuery 贏喺大規模、工程主導或者營銷 data 主導嘅工作。', en: '**Who wins when**: Fabric in Microsoft-standardised, BI-led shops. BigQuery for large-scale, engineering-led or marketing-data-led work.' },
        } },
        { t: 'callout', kind: 'warn', title: { zh: 'Competitor 會埋嘅陷阱', en: 'The trap the rival plants' }, body: {
          zh: '「Fabric capacity 已經喺你個 EA 入面，analyst 日日用 Power BI。點解要多一個 platform、一份 contract、一套 identity 設計？」\n\n**點答**：對標準 report 嚟講，呢個論點係啱嘅，認咗佢。然後問一條具體問題：你哋有無一個 workload 令 capacity 要升級或者俾人 throttle？嗰個 workload（通常係大、突發、或者 AI 重）先係 BigQuery 嘅位，而 report 繼續用 Power BI 睇。',
          en: '“Fabric capacity is already in your EA and your analysts live in Power BI. Why add another platform, contract and identity design?”\n\n**How to answer**: for standard reporting the argument is right, so concede it. Then ask one specific question: is there a workload that is forcing a capacity upgrade or getting throttled? That workload (usually large, spiky or AI-heavy) is BigQuery’s place, and the reports go on being read in Power BI.' } },
        { t: 'say', en: 'For your standard management reporting, Fabric is the sensible choice. You already own it, and your people already know Power BI. I am not going to argue with that. Where I would ask for a look is the one workload that does not fit a fixed capacity pool, the one that is large and unpredictable. That can run on BigQuery, paid per query, and your analysts keep Power BI on top.', zh: '你哋嘅標準管理 report，用 Fabric 係合理嘅：你已經擁有佢，啲人亦都識 Power BI，我唔會同你拗。我想睇嘅係唔啱固定 capacity 池嗰一個 workload，即係又大又難預測嗰個。嗰個可以喺 BigQuery 按 query 計，analyst 繼續喺上面用 Power BI。' },
      ],
    },
    {
      t: 'details', summary: 'Spanner vs Aurora DSQL / CockroachDB / Cosmos DB / Azure HorizonDB',
      blocks: [
        { t: 'matrix', m: {
          cols: [{ zh: '分別', en: 'Discriminator' }, 'Spanner', 'Aurora DSQL', { zh: 'CockroachDB / Cosmos DB / HorizonDB', en: 'CockroachDB / Cosmos DB / HorizonDB' }],
          rows: [
            { head: { zh: '生產紀錄', en: 'Production record' }, cells: [
              { zh: '最長：Google 自己嘅服務同 Dojo、Mercari 等支付客戶。', en: 'The longest: Google’s own services and payments customers such as Dojo and Mercari.' },
              { zh: '新產品；Postgres 功能範圍較窄 [!conv]。', en: 'New; a narrower Postgres feature set [!conv].' },
              { zh: 'Azure HorizonDB：分散式 Postgres，Ignite 2026 先 GA [!fact]。CockroachDB：成熟嘅 multi-cloud／on-prem 選擇 [!conv]。Cosmos DB：多 model NoSQL、可調 consistency，唔係 relational competitor [!conv]。', en: 'Azure HorizonDB: distributed Postgres, GA only at Ignite 2026 [!fact]. CockroachDB: the established multi-cloud and on-prem option [!conv]. Cosmos DB: multi-model NoSQL with tunable consistency, not a relational peer [!conv].' } ] },
            { head: { zh: '起步價', en: 'Price floor' }, cells: [
              { zh: '每 node-hour **$0.90 / $1.23 / $1.71**；100 PU 約 $66/月起。Multi-region 貴好多（nam3 每 node-hour $3.705）。', en: '**$0.90 / $1.23 / $1.71** per node-hour; from about $66 a month at 100 PU. Multi-region costs far more (nam3 at $3.705 per node-hour).' },
              { zh: 'Serverless，縮到零：**$8 每百萬 DPU**，每月免費 100,000 DPU；storage $0.33/GB-month。', en: 'Serverless and scales to zero: **$8 per million DPUs**, 100,000 free each month; storage $0.33 per GB-month.' },
              { zh: '無核實到嘅 list price。', en: 'No verified list prices.' } ] },
            { head: { zh: 'PostgreSQL 相容', en: 'PostgreSQL compatibility' }, cells: [
              { zh: 'PostgreSQL interface 係方言；Google 文件自己講 migration「好可能要改寫」。', en: 'The PostgreSQL interface is a dialect; Google’s own docs say migrations will likely need rework.' },
              { zh: 'Postgres 相容，但功能子集。', en: 'Postgres-compatible, but a subset.' },
              { zh: 'HorizonDB 定位係分散式 Postgres。', en: 'HorizonDB is positioned as distributed Postgres.' } ] },
            { head: { zh: '離開個雲', en: 'Leaving the cloud' }, cells: [
              { zh: 'Spanner Omni（可下載版）2026-09-30 GA。', en: 'Spanner Omni (the downloadable version) went GA on 30 Sep 2026.' },
              { zh: '只喺 AWS。', en: 'AWS only.' },
              { zh: 'CockroachDB 邊度都行得 [!conv]。', en: 'CockroachDB runs anywhere [!conv].' } ] },
          ],
          caption: { zh: '**邊個幾時贏**：Spanner 贏喺極大、要長期驗證過嘅全球或者零 RPO workload。DSQL 贏喺 app 喺 AWS 嘅情況。CockroachDB 贏喺「獨立於任何雲」係硬性要求嗰陣。大部分 app 其實唔需要分散式 SQL：一個 primary 頂得住就用 AlloyDB 或 Aurora。', en: '**Who wins when**: Spanner for very large, long-proven global or zero-RPO workloads. DSQL for AWS-resident applications. CockroachDB when independence from any cloud is a hard requirement. Most applications do not need distributed SQL at all: if one primary carries the writes, use AlloyDB or Aurora.' },
        } },
        { t: 'callout', kind: 'warn', title: { zh: 'Competitor 會埋嘅陷阱', en: 'The trap the rival plants' }, body: {
          zh: '「DSQL 縮到零、講 Postgres。點解要按 node 畀錢、仲要改寫去一個專有方言？離開 Google 嗰陣點算？」\n\n**點答**：起步價同方言兩樣都認。然後將問題拉返去風險：你個 workload 係咪支付 ledger 呢類唔可以出錯嘅核心？如果係，你要買嘅係呢個類別最長嘅生產紀錄同 99.999% SLA。如果唔係，DSQL 或者 AlloyDB 可能真係啱啲。離場問題用 Spanner Omni 答。',
          en: '“DSQL scales to zero and speaks Postgres. Why pay per node and rewrite to a proprietary dialect? And what happens when you leave Google?”\n\n**How to answer**: concede both the price floor and the dialect. Then bring it back to risk: is this workload a core that cannot be wrong, such as a payments ledger? If so, you are buying the longest production record in the category and a 99.999% SLA. If not, DSQL or AlloyDB may genuinely fit better. Answer the exit question with Spanner Omni.' } },
        { t: 'say', en: 'If your application lives on AWS and the workload is moderate, Aurora DSQL is cheaper to start and I would say so. Spanner is for the ledger that cannot be wrong and cannot go down, at a scale where one primary no longer carries the writes. You do pay more, and you will rework some SQL, because its Postgres interface is a dialect. What you get is the longest production record in this category and a five-nines SLA.', zh: '如果你個 app 喺 AWS 而 workload 中等，Aurora DSQL 起步平啲，我會照直講。Spanner 係俾唔可以錯、唔可以停嘅 ledger 用，規模大到一個 primary 頂唔住寫入嗰種。你要畀多啲錢，亦要改寫部分 SQL，因為佢嘅 Postgres interface 係方言。換返嚟嘅係呢個類別最長嘅生產紀錄同五個九嘅 SLA。' },
      ],
    },
    {
      t: 'details', summary: 'AlloyDB vs Amazon Aurora',
      blocks: [
        { t: 'matrix', m: {
          cols: [{ zh: '分別', en: 'Discriminator' }, 'AlloyDB', 'Aurora'],
          rows: [
            { head: { zh: 'Architecture', en: 'Architecture' }, cells: [
              { zh: 'PostgreSQL 相容，compute 同 storage 分離；寫入只有一個 primary。', en: 'PostgreSQL-compatible with separated compute and storage; writes go through one primary.' },
              { zh: '相同思路；另有 MySQL 版本。', en: 'The same idea; also comes in a MySQL flavour.' } ] },
            { head: { zh: 'Pricing', en: 'Pricing' }, cells: [
              { zh: '**$0.06608/vCPU-hour** + $0.0112/GiB-hour memory；storage 約 $0.30/GiB-month；**無 per-I/O 收費**。', en: '**$0.06608 per vCPU-hour** plus $0.0112 per GiB-hour memory; storage about $0.30 per GiB-month; **no per-I/O charge**.' },
              { zh: 'Serverless **$0.12/ACU-hour**；storage $0.10/GB-month；Standard 另收 **$0.20 每百萬 I/O**（或者畀貴啲用 I/O-Optimized）。', en: 'Serverless **$0.12 per ACU-hour**; storage $0.10 per GB-month; Standard adds **$0.20 per million I/Os** (or pay more for I/O-Optimized).' } ] },
            { head: { zh: '分析同 AI', en: 'Analytics and AI' }, cells: [
              { zh: 'In-memory columnar engine（預設用 30% RAM）做營運分析；ScaNN vector index。唔係 warehouse 替代品。', en: 'An in-memory columnar engine (30% of RAM by default) for operational analytics; the ScaNN vector index. Not a warehouse replacement.' },
              { zh: 'Aurora PostgreSQL → S3 Tables zero-ETL 仲係 preview。', en: 'Aurora PostgreSQL to S3 Tables zero-ETL is still in preview.' } ] },
            { head: { zh: '可攜性', en: 'Portability' }, cells: [
              { zh: 'AlloyDB Omni 可以喺 on-prem 同其他雲行。', en: 'AlloyDB Omni runs on-premises and on other clouds.' },
              { zh: '只喺 AWS。', en: 'AWS only.' } ] },
            { head: { zh: '裝機量同人才', en: 'Installed base and talent' }, cells: [
              { zh: '細好多。', en: 'Far smaller.' },
              { zh: '裝機量、工具同人才庫都大好多。', en: 'A vastly larger installed base, tooling and talent pool.' } ] },
          ],
          caption: { zh: '**邊個幾時贏**：喺 AWS 上面，Aurora 係預設。AlloyDB 贏喺 Google 上面嘅 Oracle／Postgres 現代化，或者要喺 deal data 隔離做營運分析同 vector search （HTAP 式需求）。兩邊嘅 I/O 成本要用客人真實 workload 計，唔可以齋睇 list price。', en: '**Who wins when**: on AWS, Aurora is the default. AlloyDB wins Oracle and Postgres modernisation on Google, or where operational analytics and vector search must sit next to transactional data (HTAP-style needs). Compare I/O cost on the customer’s real workload, not on list prices alone.' },
        } },
        { t: 'callout', kind: 'warn', title: { zh: 'Competitor 會埋嘅陷阱', en: 'The trap the rival plants' }, body: {
          zh: '「呢個城市有幾多個工程師喺 production 行過 AlloyDB？Aurora 有十年嘅 runbook。」\n\n**點答**：人才庫差距係真，認咗佢。緩解方法係：AlloyDB 對 app 嚟講就係 PostgreSQL，開發者技能可以直接用；運維差距由 partner 嘅 managed service 補。然後問返 I/O bill：你哋 Aurora 張單入面 I/O 佔幾多？',
          en: '“How many engineers in this city have run AlloyDB in production? Aurora has ten years of runbooks.”\n\n**How to answer**: the talent gap is real; concede it. The mitigation: to the application AlloyDB is PostgreSQL, so developer skills transfer directly, and a partner’s managed service covers the operations gap. Then ask about the I/O bill: what share of your Aurora bill is I/O?' } },
        { t: 'say', en: 'If the application is on AWS, use Aurora. There is no reason to put your database in a different cloud from your app. AlloyDB makes sense when you are modernising Oracle or Postgres onto Google, or when you want analytics and vector search on live transactional data without a second system. It has no per-I/O charge, which matters for write-heavy workloads. The honest gap is talent. Far more people have run Aurora.', zh: '如果個 app 喺 AWS，就用 Aurora，無理由將 database 放喺同 app 唔同嘅雲。AlloyDB 啱用嘅情況係你將 Oracle 或 Postgres 現代化搬上 Google，或者想喺 real-time deal data 上面做分析同 vector search 而唔想多一個系統。佢無 per-I/O 收費，對寫入重嘅 workload 有分別。老實講，差距喺人才：行過 Aurora 嘅人多好多。' },
      ],
    },
    {
      t: 'details', summary: 'Gemini Enterprise vs Microsoft 365 Copilot vs ChatGPT Enterprise',
      blocks: [
        { t: 'matrix', m: {
          cols: [{ zh: '分別', en: 'Discriminator' }, 'Gemini Enterprise', 'Microsoft 365 Copilot', 'ChatGPT Enterprise'],
          rows: [
            { head: { zh: 'List price', en: 'List price' }, cells: [
              { zh: 'Team **$20**、Enterprise **由 $30** 起、pay-as-you-go **$0 seat fee**。', en: 'Team **$20**, Enterprise **from $30**, pay-as-you-go with a **$0 seat fee**.' },
              { zh: '**$30**（要先有 M365），或者包喺 E7 **$99** 入面。', en: '**$30** on top of M365, or inside E7 at **$99**.' },
              { zh: '無公開。', en: 'Unpublished.' } ] },
            { head: { zh: '工作喺邊度發生', en: 'Where the work lives' }, cells: [
              { zh: 'Workspace 原生；用 connector 接 OneDrive、Outlook、SharePoint、Teams、Entra ID、Salesforce、ServiceNow 等。', en: 'Native in Workspace; connectors reach OneDrive, Outlook, SharePoint, Teams, Entra ID, Salesforce, ServiceNow and more.' },
              { zh: '就喺 Word、Excel、Teams 入面。', en: 'Inside Word, Excel and Teams.' },
              { zh: '同任何辦公套件無關。', en: 'Independent of any productivity suite.' } ] },
            { head: { zh: '採用', en: 'Adoption' }, cells: [
              { zh: 'Google 聲稱約 90% 嘅 Fortune 100 用緊（vendor 講法，唔等於全公司鋪開）。', en: 'Google claims about 90% of the Fortune 100 use it (a vendor claim, and not the same as enterprise-wide rollout).' },
              { zh: 'E7 seat 以百萬計；有 50,000+ Copilot seat 嘅客戶按年升 8 倍。', en: 'E7 seats in the millions; customers with 50,000+ Copilot seats up 8× year on year.' },
              { zh: '員工由下而上嘅拉力最強；最新 seat 數無可靠來源。', en: 'The strongest bottom-up pull; no reliable current seat count.' } ] },
            { head: { zh: 'Agent 治理', en: 'Agent governance' }, cells: [
              { zh: '統一 admin console、Agent Gateway、Model Armor；可開通 Claude，OpenAI 仲係 preview。', en: 'A unified admin console, Agent Gateway and Model Armor; Claude can be enabled, OpenAI is still preview.' },
              { zh: 'Agent 365（$15）+ Entra。', en: 'Agent 365 ($15) plus Entra.' },
              { zh: 'Frontier。', en: 'Frontier.' } ] },
          ],
          caption: { zh: '**邊個幾時贏**：Copilot 贏喺 Office 標準嘅公司。Gemini 贏喺 Workspace 公司，或者按 usage 買好過按 seat 買嘅情況。ChatGPT 贏喺員工已經用開而 IT 想 vendor 中立。', en: '**Who wins when**: Copilot in Office-standard companies. Gemini in Workspace companies, or where a consumption model beats per-seat. ChatGPT where staff already use it and IT wants vendor neutrality.' },
        } },
        { t: 'callout', kind: 'warn', title: { zh: 'Competitor 會埋嘅陷阱', en: 'The trap the rival plants' }, body: {
          zh: '「你啲文件、郵件、會議同 identity 都喺 Microsoft 365。Gemini 點樣睇到佢哋，仲要跟足每一個 permission？」\n\n**點答**：技術上做到（M365 connector、Entra ID、ACL 同步），但 connector 永遠唔會好似原生咁貼身，呢樣要認。所以唔好爭「每個員工嘅通用助理」呢個位。爭嘅係跨系統嘅 agent：橫跨 SAP、Salesforce、ServiceNow 同 data warehouse 嘅流程，嗰度 Microsoft 同樣要靠 connector。',
          en: '“Your documents, mail, meetings and identity are all in Microsoft 365. How will Gemini see them and honour every permission?”\n\n**How to answer**: technically it can (M365 connectors, Entra ID, ACL sync), but a connector is never as close as native, and you concede that. So do not fight for the position of every employee’s general assistant. Fight for cross-system agents: processes spanning SAP, Salesforce, ServiceNow and the warehouse, where Microsoft depends on connectors too.' } },
        { t: 'say', en: 'If your people live in Word, Excel and Teams, Copilot is the natural assistant inside those tools, and I would not try to replace it. Where I would bring Gemini Enterprise is the agent work that crosses systems, such as your claims platform, your CRM and your data warehouse. There, nobody is native and everyone uses connectors. You can also buy it on consumption, without a seat fee, so you pay for the processes you automate rather than for every employee.', zh: '如果你啲同事日日喺 Word、Excel、Teams，Copilot 係嗰啲工具入面最自然嘅助理，我唔會嘗試取代佢。我會帶 Gemini Enterprise 入嚟做跨系統嘅 agent 工作，例如你嘅 claims platform、CRM 同 data warehouse。嗰度無人係原生，人人都用 connector。你仲可以按 usage 買，無 seat fee，即係為自動化咗嘅流程畀錢，而唔係為每個員工畀錢。' },
      ],
    },
    {
      t: 'details', summary: { zh: 'Gemini platform vs Bedrock AgentCore vs Microsoft Foundry', en: 'Gemini platform vs Bedrock AgentCore vs Microsoft Foundry' },
      blocks: [
        { t: 'matrix', m: {
          cols: [{ zh: '分別', en: 'Discriminator' }, { zh: 'Gemini platform（前稱 Vertex AI）', en: 'Gemini platform (formerly Vertex AI)' }, 'Bedrock AgentCore', 'Microsoft Foundry'],
          rows: [
            { head: { zh: 'Model 選擇', en: 'Model choice' }, cells: [
              { zh: '唯一有頂級自家 model 加自家晶片；有 Claude；OpenAI 係「via API」／preview。', en: 'The only one with a top first-party model plus its own chips; has Claude; OpenAI is “via API” or preview.' },
              { zh: 'Claude 同 OpenAI 都 GA；無領先自家 model。', en: 'Claude and OpenAI both GA; no leading first-party model.' },
              { zh: '11,000+ model，OpenAI 同 Claude 都有。', en: '11,000+ models, with both OpenAI and Claude.' } ] },
            { head: 'Runtime', cells: [
              { zh: 'ADK（open source）+ Agent Runtime；可以 host LangGraph、LlamaIndex 等。', en: 'ADK (open source) plus Agent Runtime; also hosts LangGraph, LlamaIndex and others.' },
              { zh: 'Framework-agnostic；**$0.1276/vCPU-hour** + $0.0169/GB-hour，按秒計。', en: 'Framework-agnostic; **$0.1276 per vCPU-hour** plus $0.0169 per GB-hour, billed per second.' },
              { zh: 'Foundry Agent Service；Copilot Studio 做 low-code。', en: 'Foundry Agent Service; Copilot Studio for low-code.' } ] },
            { head: { zh: '企業 context', en: 'Enterprise context' }, cells: [
              { zh: 'Workspace + BigQuery + Knowledge Catalog。', en: 'Workspace, BigQuery and Knowledge Catalog.' },
              { zh: '貼近 app 資產；據報新增「AWS Context」圖譜（二手資料）。', en: 'Close to the application estate; reportedly added “AWS Context” graphs (secondary source).' },
              { zh: 'Microsoft IQ（Work + Fabric + Foundry）：最強嘅「公司圖譜」，約 60,000 客戶。', en: 'Microsoft IQ (Work, Fabric and Foundry): the strongest company graph, about 60,000 customers.' } ] },
            { head: { zh: '協議', en: 'Protocols' }, cells: [
              { zh: 'MCP 同 A2A（A2A 而家屬 Linux Foundation 項目）。', en: 'MCP and A2A (A2A is now a Linux Foundation project).' },
              { zh: 'MCP。', en: 'MCP.' },
              { zh: 'MCP。', en: 'MCP.' } ] },
          ],
          caption: { zh: '**邊個幾時贏**：邊個已經揸住 data 同 identity，邊個就贏。Google 贏喺 model 加晶片嘅經濟同 data／AI 整合，輸喺裝機量。', en: '**Who wins when**: whoever already holds the data and identity. Google wins on model-plus-chip economics and data-and-AI integration, and loses on installed base.' },
        } },
        { t: 'callout', kind: 'warn', title: { zh: 'Competitor 會埋嘅陷阱', en: 'The trap the rival plants' }, body: {
          zh: '「Google 可唔可以喺你現有 commit 下面，喺你團隊已經用緊嘅 console，同時俾你 GA 嘅 OpenAI 同 Claude？」\n\n**點答**：照直答：Claude 有；OpenAI 喺 Google Cloud 唔係 GA 主打。然後轉去 Google 真正嘅分別：如果你想要嘅係每個 token 嘅成本同 latency 長遠可控，擁有 model 同晶片嗰間公司同轉售人哋 model 嗰間，議價位置唔同。再加一句：ADK 係 open source 同 model-agnostic，你唔會因為揀咗 framework 而鎖死 model。',
          en: '“Can Google give you GA OpenAI and Claude, under your existing commit, in the console your team already uses?”\n\n**How to answer**: plainly: Claude yes; OpenAI is not a GA headline on Google Cloud. Then move to Google’s real difference: if you care about cost and latency per token staying under control over time, a company that owns the model and the chips bargains from a different position than one reselling others’ models. And add: ADK is open source and model-agnostic, so choosing the framework does not lock in the model.' } },
        { t: 'say', en: 'All three platforms will run your agents, and all three speak MCP. The practical question is where your data and your identity already are, because that is where the agent has the least distance to travel. If that is AWS or Microsoft, their platform is the path of least resistance. Google’s case is different. We own the model and the chips, so the unit economics are in our hands. And the agent sits right next to BigQuery when your data is there.', zh: '三個 platform 都行到你嘅 agent，三個都支援 MCP。實際問題係你嘅 data 同 identity 已經喺邊，因為 agent 喺嗰度行嘅距離最短。如果喺 AWS 或 Microsoft，佢哋嘅 platform 係阻力最少嘅路。Google 嘅理由唔同：我哋擁有 model 同晶片，單位經濟喺自己手；而當你嘅 data 喺 BigQuery，agent 就喺隔離。' },
      ],
    },
    {
      t: 'details', summary: { zh: 'Google vs 獨立 model 商（OpenAI、Anthropic）：點解係 co-opetition', en: 'Google vs the standalone model providers (OpenAI, Anthropic): why it is co-opetition' },
      blocks: [
        { t: 'matrix', m: {
          cols: [{ zh: '角度', en: 'Angle' }, 'Anthropic', 'OpenAI'],
          rows: [
            { head: { zh: '同 Google 嘅 partner 關係', en: 'Partnership with Google' }, cells: [
              { zh: 'Claude 行喺 Google TPU、喺 Google Cloud 轉售、計入客人 commit；Gemini agent 同 Antigravity 都可以揀 Claude。Alphabet 持有大額股份（確實百分比未搵到）。', en: 'Claude runs on Google TPUs, is resold on Google Cloud and counts toward commits; the Gemini agent and Antigravity both offer Claude. Alphabet holds a large equity stake (exact percentage not found).' },
              { zh: '最薄：Google 頁面寫 OpenAI model「via API」，喺 Gemini agent 入面係 preview。分發重心喺 Microsoft Foundry 同 Amazon Bedrock。', en: 'The thinnest: Google’s pages list OpenAI models “via API”, in preview inside the Gemini agent. Its distribution weight is on Microsoft Foundry and Amazon Bedrock.' } ] },
            { head: { zh: '同 Google 嘅競爭', en: 'Competition with Google' }, cells: [
              { zh: '每個 Claude token 都唔係 Gemini token；Claude Enterprise（$20/seat + usage）爭 seat；Claude Code 爭開發者。', en: 'Every Claude token is one not served by Gemini; Claude Enterprise ($20 a seat plus usage) fights for the seat; Claude Code fights for the developer.' },
              { zh: 'ChatGPT Enterprise 爭 seat；Codex 爭開發者；Frontier 連 FDE 爭 agent control plane。', en: 'ChatGPT Enterprise fights for the seat; Codex for the developer; Frontier, with FDEs, for the agent control plane.' } ] },
            { head: { zh: '佢哋贏 Google 嘅地方', en: 'Where they beat Google' }, cells: [
              { zh: '企業 LLM API 開支份額同 coding（Menlo，方向性）。', en: 'Share of enterprise LLM API spend and coding (Menlo, directional).' },
              { zh: '品牌同員工由下而上嘅採用。', en: 'Brand and bottom-up employee adoption.' } ] },
            { head: { zh: 'Google 贏佢哋嘅地方', en: 'Where Google beats them' }, cells: [
              { zh: 'Data platform、identity、residency 控制、commit contract：model 商一樣都無，要靠 hyperscaler。', en: 'The data platform, identity, residency controls and the commit contract: the labs have none of these and rely on a hyperscaler.' },
              { zh: '同左。再加：Google 有自家晶片，compute 唔使租。', en: 'The same. In addition, Google has its own chips and does not rent its compute.' } ] },
          ],
          caption: { zh: '**一句總結**：model 商擁有開發者同知識工作者；hyperscaler 擁有 contract、data 同 compute。Google 嘅 seller 寧願客人喺 Google Cloud 上面用 Claude，都唔想佢喺 Bedrock 用，因為前者至少帶嚟基建收入同留住 data。', en: '**In one line**: the labs own the developer and the knowledge worker; the hyperscalers own the contract, the data and the compute. A Google seller would rather a customer use Claude on Google Cloud than on Bedrock, because the former at least brings infrastructure revenue and keeps the data close.' },
        } },
        { t: 'callout', kind: 'warn', title: { zh: 'Competitor 會埋嘅陷阱', en: 'The trap the rival plants' }, body: {
          zh: '「點解要經中間人買？直接同我哋簽，新 model 最快攞到，我哋嘅工程師同你一齊落地。」\n\n**點答**：直接關係有真價值（最快攞新功能、lab 自己嘅 FDE），認咗佢。然後問三條 hyperscaler 先答到嘅問題：呢筆開支計唔計入你現有 commit？model 處理 data 嘅地點受唔受你現有 residency 同 VPC 控制？你嘅 agent 用嘅 identity 同 audit，同你 data platform 係咪同一套？[!assume]',
          en: '“Why buy through a middleman? Sign with us directly, get new models first, and our engineers deploy alongside you.”\n\n**How to answer**: a direct relationship has real value (first access to features, the lab’s own FDEs); concede it. Then ask three questions only a hyperscaler can answer: does this spend count toward your existing commit? Is the place where the model processes data under your existing residency and VPC controls? Do your agents use the same identity and audit as your data platform? [!assume]' } },
        { t: 'say', en: 'I do not see OpenAI and Anthropic as simply competitors. Claude runs on our TPUs and is sold on Google Cloud, so when a customer picks Claude on our platform we still win the infrastructure and keep the data close. Where we do compete is for the seat and for the developer. There I think we should be honest. They have the mindshare today. What we have is the governed data, the identity and the contract. So I position the lab’s model as a choice inside our platform, not as an enemy outside it.', zh: '我唔會將 OpenAI 同 Anthropic 單純當 competitor。Claude 行喺我哋嘅 TPU、喺 Google Cloud 賣，所以客人喺我哋 platform 揀 Claude，我哋仍然贏基建同留住 data。真正競爭嘅係 seat 同開發者，嗰度我認為要老實：而家心智喺佢哋度。我哋有嘅係受治理嘅 data、identity 同 contract。所以我會將 lab 嘅 model 定位做我哋 platform 入面嘅一個選擇，而唔係 platform 外面嘅敵人。' },
      ],
    },

    { t: 'h', id: 'honest', text: { zh: '六、七句贏到信任嘅老實說話', en: '6. Seven honest sentences that earn credibility' } },
    {
      t: 'p',
      body: {
        zh: '對住一個多疑嘅客人，或者一個同時賣 AWS 同 Microsoft 嘅 SI partner，下面每句都係先認一個事實，再講 Google 嘅位置。背英文，因為面試同客戶會議都係用英文講。',
        en: 'With a sceptical customer, or an SI partner who also sells AWS and Microsoft, each sentence below concedes a fact first and then states Google’s position. Learn the English: it is what you will say in the interview and in the customer meeting.',
      },
    },
    {
      t: 'cards', cols: 2,
      items: [
        { tag: '1', title: { zh: '關於市場地位', en: 'On market position' }, body: { zh: '“We’re number three. We’re the fastest-growing of the three, but in most accounts we’re the second cloud, and I’d rather plan for that than pretend otherwise.”', en: '“We’re number three. We’re the fastest-growing of the three, but in most accounts we’re the second cloud, and I’d rather plan for that than pretend otherwise.”' } },
        { tag: '2', title: { zh: '關於 Microsoft', en: 'On Microsoft' }, body: { zh: '“If your people live in Office, Copilot is the natural assistant and Fabric is the natural BI platform. I’m not here to replace either. I’m here for the workload they don’t fit.”', en: '“If your people live in Office, Copilot is the natural assistant and Fabric is the natural BI platform. I’m not here to replace either. I’m here for the workload they don’t fit.”' } },
        { tag: '3', title: { zh: '關於 data 引力', en: 'On data gravity' }, body: { zh: '“Your data is in S3, so the cheapest answer for most of your analytics is to stay on AWS. Let’s talk about the one thing you can’t do there today.”', en: '“Your data is in S3, so the cheapest answer for most of your analytics is to stay on AWS. Let’s talk about the one thing you can’t do there today.”' } },
        { tag: '4', title: { zh: '關於 Databricks 同 Snowflake', en: 'On Databricks and Snowflake' }, body: { zh: '“Databricks is the benchmark for Spark and ML engineering, and Snowflake is the easiest warehouse for analysts. Both run on Google Cloud, and Gemini runs inside both. This doesn’t have to be either-or.”', en: '“Databricks is the benchmark for Spark and ML engineering, and Snowflake is the easiest warehouse for analysts. Both run on Google Cloud, and Gemini runs inside both. This doesn’t have to be either-or.”' } },
        { tag: '5', title: { zh: '關於改名', en: 'On the renames' }, body: { zh: '“Yes, Vertex AI has been renamed twice in a year, and that’s frustrating. Here’s the mapping of old names to new, and exactly which APIs and SDKs changed and which didn’t. And let’s read the deprecation terms in your contract together.”', en: '“Yes, Vertex AI has been renamed twice in a year, and that’s frustrating. Here’s the mapping of old names to new, and exactly which APIs and SDKs changed and which didn’t. And let’s read the deprecation terms in your contract together.”' } },
        { tag: '6', title: { zh: '關於 model 份額', en: 'On model share' }, body: { zh: '“Developers reach for Claude and GPT first today. The data I’ve seen is from an Anthropic investor, but the direction is real. That’s why Claude is on our platform, and why ADK is open source and model-agnostic.”', en: '“Developers reach for Claude and GPT first today. The data I’ve seen is from an Anthropic investor, but the direction is real. That’s why Claude is on our platform, and why ADK is open source and model-agnostic.”' } },
        { tag: '7', title: { zh: '關於幾時唔應該揀 Google', en: 'On when not to choose Google' }, body: { zh: '“If the data would have to move, nothing is forcing you to act, and we don’t have a clear advantage for this outcome, you shouldn’t choose us for it. I’d rather tell you that now than lose your trust in a year.”', en: '“If the data would have to move, nothing is forcing you to act, and we don’t have a clear advantage for this outcome, you shouldn’t choose us for it. I’d rather tell you that now than lose your trust in a year.”' } },
      ],
    },
    {
      t: 'callout', kind: 'warn', title: { zh: '第五句要小心', en: 'A caution on sentence five' },
      body: {
        zh: '「API、IAM role、billing SKU 無變」呢句只對 Knowledge Catalog、Lakehouse、Managed Spark、Managed Airflow 呢批 2026 年 4 月嘅改名係有文件支持 [!fact]。但 AI platform 嘅 SDK 有改（`google-cloud-aiplatform` → `google-cloud-agentplatform`），部分 IAM role 亦改咗名。所以講之前先分清楚係邊個產品，唔好一句講死。',
        en: '“The APIs, IAM roles and billing SKUs didn’t change” is documented only for the April 2026 renames of Knowledge Catalog, Lakehouse, Managed Spark and Managed Airflow [!fact]. But the AI platform’s SDK did change (`google-cloud-aiplatform` to `google-cloud-agentplatform`) and some IAM roles were renamed. So be clear which product you mean before saying it flatly.',
      },
    },

    {
      t: 'quiz', id: 'quiz:competitive/head-to-head',
      questions: [
        {
          q: { zh: 'AWS seller 同客人講：「搬 200 TB 出 S3 嘅 egress 會好貴。」最好嘅回應係乜？', en: 'An AWS seller tells the customer: “Egress to move 200 TB out of S3 will be very expensive.” What is the best response?' },
          options: [
            { zh: '否認：egress 係免費嘅', en: 'Deny it: egress is free' },
            { zh: '將一次性 egress（按 $0.09/GiB 約 $18,000）同真正成本（重寫 pipeline、雙軌運行、持續同步）分開，然後提議唔使大規模搬 data 嘅方案', en: 'Separate one-off egress (about $18,000 at $0.09 per GiB) from the real costs (pipeline rewrites, dual running, continuous sync), then propose something that needs no bulk move' },
            { zh: '承諾 Google 會全數補貼所有 migration 成本', en: 'Promise that Google will subsidise every migration cost' },
            { zh: '轉話題去講 Gemini 幾勁', en: 'Change the subject to how strong Gemini is' },
          ],
          answer: 1,
          explain: { zh: '200 TiB × 1,024 × $0.09 = $18,432。Egress 係嚇人字眼，重寫先係真成本。認咗真成本、拆穿假成本，再提議一個新 workload 或者原地讀 Iceberg：呢個先係可信嘅位置。承諾補貼係作內部流程。', en: '200 TiB × 1,024 × $0.09 = $18,432. Egress is the scare word; rewriting is the real cost. Concede the real cost, deflate the false one, then propose a new workload or reading Iceberg in place: that is the credible position. Promising subsidies invents an internal process.' },
        },
        {
          q: { zh: '一間保險公司全公司用 M365 E5，CIO 話 Copilot 已經喺 renewal 方案入面。Google 最合理嘅定位係乜？', en: 'An insurer runs M365 E5 company-wide and the CIO says Copilot is already in the renewal proposal. What is Google’s most reasonable position?' },
          options: [
            { zh: '用 benchmark 證明 Gemini model 好過 Copilot 背後嘅 model', en: 'Use benchmarks to prove Gemini beats the model behind Copilot' },
            { zh: '叫客人轉用 Workspace', en: 'Ask the customer to move to Workspace' },
            { zh: '認咗 Copilot 係 Office 入面嘅自然助理，將 Gemini Enterprise 定位喺跨系統（claims platform、CRM、data warehouse）嘅 agent，用按 usage pricing 入場', en: 'Concede that Copilot is the natural assistant inside Office, and position Gemini Enterprise for cross-system agents (claims platform, CRM, warehouse), entering on consumption pricing' },
            { zh: '等 Copilot 失敗先返嚟', en: 'Wait for Copilot to fail and come back later' },
          ],
          answer: 2,
          explain: { zh: '「Gemini Enterprise 對 Copilot」好少係 model quality 決定，決定嘅係 identity、contract 同工作喺邊度發生。跨系統流程嗰度人人都要靠 connector，Google 無先天劣勢；pay-as-you-go（$0 seat fee）避開同 $30 seat 正面比。', en: 'Gemini Enterprise versus Copilot is rarely decided on model quality; identity, contract and where the work lives decide it. In cross-system processes everyone relies on connectors, so Google has no built-in handicap, and pay-as-you-go with a $0 seat fee avoids a head-on comparison with a $30 seat.' },
        },
        {
          q: { zh: '一間 fintech 嘅 app 喺 AWS，要一個新嘅 deal database，寫入量中等，團隊熟 Postgres，預算緊。你代表 Google，最誠實嘅建議係乜？', en: 'A fintech’s application runs on AWS. It needs a new transactional database with moderate write volume; the team knows Postgres and the budget is tight. Representing Google, what is the most honest advice?' },
          options: [
            { zh: 'Spanner multi-region，因為支付一定要五個九', en: 'Spanner multi-region, because payments always need five nines' },
            { zh: '留喺 AWS 用 Aurora 或 Aurora DSQL；如果將來寫入量超過一個 primary 或者要零 RPO 跨 region，先再傾 Spanner', en: 'Stay on AWS with Aurora or Aurora DSQL; revisit Spanner if writes later outgrow one primary or zero-RPO multi-region becomes a requirement' },
            { zh: 'Bigtable，因為夠快', en: 'Bigtable, because it is fast' },
            { zh: 'BigQuery，因為 serverless', en: 'BigQuery, because it is serverless' },
          ],
          answer: 1,
          explain: { zh: 'Database 應該同 app 喺同一個雲。寫入量中等即係一個 primary 頂得住，唔需要分散式 SQL。Spanner 嘅 Postgres interface 係方言，要改寫。呢個係「competitor 贏」嘅清楚例子，講出嚟反而贏信任。Bigtable 無 relational transaction，BigQuery 唔係 OLTP。', en: 'A database belongs in the same cloud as its application. Moderate writes mean one primary suffices and distributed SQL is unnecessary. Spanner’s Postgres interface is a dialect and needs rework. This is a clear case of the competitor winning, and saying so earns trust. Bigtable has no relational transactions and BigQuery is not OLTP.' },
        },
        {
          q: { zh: 'Databricks seller 問客人：「你啲 data 喺 BigQuery 入面係咪 open format？」邊個回答最準確？', en: 'A Databricks seller asks the customer: “Is your data in BigQuery in an open format?” Which reply is most accurate?' },
          options: [
            { zh: '係，BigQuery 全部都係 Iceberg', en: 'Yes, everything in BigQuery is Iceberg' },
            { zh: '唔係，而且無辦法', en: 'No, and nothing can be done about it' },
            { zh: 'BigQuery 原生 storage 係專有 format；但 Lakehouse（前稱 BigLake）嘅 managed Iceberg 表係 GA，data 放喺客人自己嘅 Cloud Storage，其他 engine 讀得到', en: 'BigQuery native storage is proprietary; but managed Iceberg tables in Lakehouse (formerly BigLake) are GA, with data in the customer’s own Cloud Storage and readable by other engines' },
            { zh: 'Open format 唔重要', en: 'Open formats do not matter' },
          ],
          answer: 2,
          explain: { zh: '先認事實（原生係專有），再講選項（managed Iceberg GA，Iceberg V3 仲係 preview）。話「全部都係 Iceberg」會即刻俾技術人員拆穿。', en: 'Concede the fact (native is proprietary), then give the option (managed Iceberg is GA; Iceberg V3 is still preview). Claiming everything is Iceberg will be exposed at once by any technical person.' },
        },
        {
          q: { zh: '面試官問：「Google 一年內將 Vertex AI 改名兩次，你點同 partner 解釋？」邊個答案最好？', en: 'An interviewer asks: “Google renamed Vertex AI twice in a year. How do you explain that to partners?” Which answer is best?' },
          options: [
            { zh: '話改名代表創新速度快，partner 應該開心', en: 'Say renaming shows speed of innovation and partners should be pleased' },
            { zh: '認咗改名令 partner 要重新認證、令買家混亂；俾一張新舊名對照同講清楚邊啲技術層面有變、邊啲無；再講自己會點幫 partner 減低 switching cost', en: 'Concede that renames cost partners re-certification and confuse buyers; give a mapping of old to new names and say exactly which technical surfaces changed and which did not; then say how you would reduce the partner’s switching cost' },
            { zh: '話自己唔覺得有問題', en: 'Say you do not see a problem' },
            { zh: '怪市場部', en: 'Blame marketing' },
          ],
          answer: 1,
          explain: { zh: 'Partner manager 嘅價值係吸收摩擦，唔係否認摩擦。認咗成本、俾對照表、分清楚（例如 SDK package 名真係改咗）、再講行動：呢個係可信嘅次序。', en: 'A partner manager’s value is absorbing friction, not denying it. Concede the cost, supply the mapping, be precise (the SDK package name really did change), then describe the action: that is the credible order.' },
        },
        {
          q: { zh: '客人嘅 lakehouse 喺 Databricks（AWS），表係 Iceberg，由 Unity Catalog 管。佢想試用 Gemini 做一個多模態質檢 use case。邊個做法最啱？', en: 'A customer’s lakehouse is on Databricks (AWS), with Iceberg tables governed by Unity Catalog. It wants to try Gemini for a multimodal quality-inspection use case. Which approach fits best?' },
          options: [
            { zh: '建議先將成個 lakehouse 搬去 BigQuery', en: 'Recommend moving the whole lakehouse to BigQuery first' },
            { zh: '共存：data 留喺原地，經 catalog federation 原地讀，或者直接喺 Databricks 入面用原生嘅 Gemini；只為呢個 use case 落一個細 workload', en: 'Coexist: leave the data where it is, read it in place through catalog federation or use Gemini natively inside Databricks; land one small workload for this use case only' },
            { zh: '話 Gemini 只可以喺 Google Cloud 用', en: 'Say Gemini can only be used on Google Cloud' },
            { zh: '放棄，因為 data 唔喺 Google', en: 'Give up, because the data is not on Google' },
          ],
          answer: 1,
          explain: { zh: 'Iceberg + Unity Catalog 即係可以原地讀（borderless Lakehouse federation GA 2026-11-02）；Gemini 亦係 Databricks 原生 model。唔郁現有 platform、只做 Google 有不對稱優勢（多模態）嗰個結果，係風險最低嘅入場方式。', en: 'Iceberg plus Unity Catalog means the data can be read in place (borderless Lakehouse federation went GA on 2 Nov 2026), and Gemini is also native inside Databricks. Leaving the incumbent platform alone and delivering only the outcome where Google has an asymmetric edge (multimodal) is the lowest-risk way in.' },
        },
      ],
    },
    {
      t: 'sources',
      items: [
        { label: 'BigQuery pricing (on-demand, editions, Omni, cross-cloud transfer)', url: 'https://cloud.google.com/bigquery/pricing', date: '2026-12-12' },
        { label: 'BigQuery Omni introduction (regions, limits)', url: 'https://docs.cloud.google.com/bigquery/docs/omni-introduction', date: '2026-12-12' },
        { label: 'Lakehouse release notes (managed Iceberg, catalog federation GA)', url: 'https://docs.cloud.google.com/lakehouse/docs/release-notes', date: '2026-12-12' },
        { label: 'Lakehouse for Apache Iceberg (formerly BigLake)', url: 'https://cloud.google.com/products/lakehouse', date: '2026-12-12' },
        { label: 'Snowflake pricing guide', url: 'https://snowflake.com/pricing/pricing-guide', date: '2026-12-12' },
        { label: 'Databricks pricing', url: 'https://www.databricks.com/product/pricing', date: '2026-12-12' },
        { label: 'Databricks Data + AI Summit 2026 recap (Flexera)', url: 'https://www.flexera.com/blog/perspectives/databricks-data-ai-summit-2026-recap-genie-one-ltap-lakehouse-rt-and-every-major-launche/', date: '2026-12-12' },
        { label: 'Amazon Redshift pricing', url: 'https://aws.amazon.com/redshift/pricing/', date: '2026-12-12' },
        { label: 'Amazon Aurora pricing', url: 'https://aws.amazon.com/rds/aurora/pricing/', date: '2026-12-12' },
        { label: 'Aurora DSQL pricing', url: 'https://aws.amazon.com/rds/aurora/dsql/pricing/', date: '2026-12-12' },
        { label: 'Bedrock AgentCore pricing', url: 'https://aws.amazon.com/bedrock/agentcore/pricing/', date: '2026-12-12' },
        { label: 'OpenAI on Amazon Bedrock', url: 'https://aws.amazon.com/bedrock/openai/', date: '2026-12-12' },
        { label: 'Microsoft Fabric pricing', url: 'https://azure.microsoft.com/en-us/pricing/details/microsoft-fabric/', date: '2026-12-12' },
        { label: 'Microsoft Ignite 2026: Azure HorizonDB, Fabric, Microsoft IQ', url: 'https://azure.microsoft.com/en-us/blog/microsoft-ignite-2026-whats-new-in-azure-the-platform-purpose-built-for-ai/', date: '2026-12-12' },
        { label: 'Microsoft Foundry', url: 'https://azure.microsoft.com/en-us/products/ai-foundry', date: '2026-12-12' },
        { label: 'Directions on Microsoft: M365 E7, Copilot and Agent 365 prices', url: 'https://www.directionsonmicrosoft.com/m365-e7-to-launch-may-1-for-99-per-user-per-month/', date: '2026-12-12' },
        { label: 'TNW: Copilot seats, Foundry and Agent 365', url: 'https://thenextweb.com/news/copilot-daily-users-nadella-foundry-agent-365', date: '2026-12-12' },
        { label: 'Spanner pricing', url: 'https://cloud.google.com/spanner/pricing', date: '2026-12-12' },
        { label: 'Spanner SLA', url: 'https://cloud.google.com/spanner/sla', date: '2026-12-12' },
        { label: 'Spanner PostgreSQL interface', url: 'https://docs.cloud.google.com/spanner/docs/postgresql-interface', date: '2026-12-12' },
        { label: 'Spanner Omni is now GA', url: 'https://cloud.google.com/blog/products/databases/spanner-omni-deploy-anywhere-version-of-spanner-is-now-ga', date: '2026-12-12' },
        { label: 'Dojo on Spanner (customer story)', url: 'https://cloud.google.com/customers/dojo', date: '2026-12-12' },
        { label: 'AlloyDB pricing', url: 'https://cloud.google.com/alloydb/pricing', date: '2026-12-12' },
        { label: 'AlloyDB Omni overview', url: 'https://docs.cloud.google.com/alloydb/omni/docs/overview', date: '2026-12-12' },
        { label: 'Gemini for business pricing', url: 'https://cloud.google.com/gemini/pricing', date: '2026-12-12' },
        { label: 'Gemini for business FAQ (connectors, governance)', url: 'https://cloud.google.com/gemini/faq', date: '2026-12-12' },
        { label: 'Gemini platform (model garden, third-party models)', url: 'https://cloud.google.com/gemini/platform', date: '2026-12-12' },
        { label: 'What’s new in the Gemini agent (Claude opt-in, OpenAI preview, Databricks/Snowflake querying)', url: 'https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent', date: '2026-12-12' },
        { label: 'Gemini platform name changes', url: 'https://docs.cloud.google.com/gemini/platform/name-changes', date: '2026-12-12' },
        { label: 'Agent Platform release notes (SDK and IAM renames)', url: 'https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes', date: '2026-12-12' },
        { label: 'ADK documentation', url: 'https://adk.dev/', date: '2026-12-12' },
        { label: 'A2A protocol', url: 'https://a2a-protocol.org/latest/', date: '2026-12-12' },
        { label: 'Antigravity pricing (models offered)', url: 'https://antigravity.google/pricing', date: '2026-12-12' },
        { label: 'OpenAI Frontier', url: 'https://openai.com/business/frontier/', date: '2026-12-12' },
        { label: 'Claude models overview', url: 'https://platform.claude.com/docs/en/about-claude/models/overview', date: '2026-12-12' },
        { label: 'Claude pricing (plans)', url: 'https://claude.com/pricing', date: '2026-12-12' },
        { label: 'Menlo Ventures: 2026 State of Enterprise AI (Anthropic investor)', url: 'https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/', date: '2026-12-12' },
        { label: 'Synergy Research Q3 2026 share, via CRN Asia', url: 'https://www.crnasia.com/news-network/2026/cloud-market-share-q3-google-cloud-gains-as-aws-loses-ground-anthropic-and-spacex-crack-into-top-10', date: '2026-12-12' },
        { label: 'Futurum: Alphabet Q3 FY2026 (TPU, Gemini Enterprise adoption claim)', url: 'https://futurumgroup.com/insights/alphabet-q3-fy-2026-cloud-ai-growth-contrasts-with-search-challenges/', date: '2026-12-12' },
        { label: 'Killed by Google', url: 'https://killedbygoogle.com/', date: '2026-12-12' },
        { label: 'CRN Australia: Google partner programme tiers and reaction', url: 'https://www.crn.com.au/news/2026/cloud/google-partner-program-tiering-system-changes', date: '2026-12-12' },
        { label: 'Google Cloud locations', url: 'https://cloud.google.com/about/locations', date: '2026-12-12' },
        { label: 'Azure geographies', url: 'https://azure.microsoft.com/en-us/explore/global-infrastructure/geographies/', date: '2026-12-12' },
      ],
    },
  ],
};
