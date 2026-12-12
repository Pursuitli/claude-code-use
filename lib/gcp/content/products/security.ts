import type { Chapter, Product, Source } from '../../types';

const D = '2026-12-12';
const S = (label: string, url: string): Source => ({ label, url, date: D });

const SRC = {
  bqAccess: S('BigQuery: IAM roles and access control', 'https://docs.cloud.google.com/bigquery/docs/access-control'),
  bqGov: S('BigQuery: data governance overview', 'https://docs.cloud.google.com/bigquery/docs/data-governance'),
  bqRls: S('BigQuery: introduction to row-level security', 'https://docs.cloud.google.com/bigquery/docs/row-level-security-intro'),
  bqCls: S('BigQuery: introduction to column-level access control', 'https://docs.cloud.google.com/bigquery/docs/column-level-security-intro'),
  bqMask: S('BigQuery: introduction to data masking', 'https://docs.cloud.google.com/bigquery/docs/column-data-masking-intro'),
  bqAuthView: S('BigQuery: authorized views', 'https://docs.cloud.google.com/bigquery/docs/authorized-views'),
  bqEd: S('BigQuery editions: feature availability', 'https://docs.cloud.google.com/bigquery/docs/editions-intro'),
  kc: S('Knowledge Catalog introduction', 'https://docs.cloud.google.com/dataplex/docs/introduction'),
  kcRename: S('Knowledge Catalog: transition from Dataplex Universal Catalog', 'https://docs.cloud.google.com/knowledge-catalog/docs/transition-dataplex-universal-catalog'),
  kcPrice: S('Knowledge Catalog pricing', 'https://cloud.google.com/dataplex/pricing'),
  sdpPrice: S('Sensitive Data Protection pricing', 'https://cloud.google.com/sensitive-data-protection/pricing'),
  vpcsc: S('VPC Service Controls overview', 'https://docs.cloud.google.com/vpc-service-controls/docs/overview'),
  cmek: S('Cloud KMS: customer-managed encryption keys', 'https://docs.cloud.google.com/kms/docs/cmek'),
  sov: S('Google sovereign cloud portfolio', 'https://cloud.google.com/sovereign-cloud'),
  aw: S('Assured Workloads overview', 'https://docs.cloud.google.com/assured-workloads/docs/overview'),
  axt: S('Access Transparency overview', 'https://docs.cloud.google.com/assured-workloads/access-transparency/docs/overview'),
  mas: S('MAS Guidelines on Outsourcing (Banks)', 'https://www.mas.gov.sg/regulation/guidelines/guidelines-on-outsourcing-banks'),
  hkma: S('HKMA Practice Guide on Cloud Adoption (2026-01-08; secondary reading, not opened in full)', 'https://brdr.hkma.gov.hk/eng/doc-ldg/docId/getPdf/20260108-3-EN/20260108-3-EN.pdf'),
  bot: S('Google Cloud compliance: Bank of Thailand', 'https://cloud.google.com/security/compliance/bot-thailand'),
  eco: S('Google Cloud partner ecosystem post (2026-04-22)', 'https://cloud.google.com/blog/topics/partners/how-google-cloud-partner-ecosystem-is-building-the-agentic-enterprise'),
  psf: S('Google Cloud partner funding: Partner Services Funds and Deal Acceleration Funds', 'https://cloud.google.com/blog/topics/partners/partner-consumption-packs-accelerate-journey-to-the-cloud'),
};

/* ------------------------------------------------------------------ */

const iamData: Product = {
  id: 'iam-data-access',
  name: 'IAM + BigQuery fine-grained access controls',
  category: { zh: 'Identity 與細 granularity data permission', en: 'Identity and fine-grained data access' },
  tagline: { zh: '由「邊個可以入呢個 project」一路收窄到「呢個人見到呢一行、呢一欄嘅乜嘢」。', en: 'From "who may enter this project" all the way down to "what this person sees in this row and this column".' },
  problem: {
    zh: '一張客戶表入面，客服要睇聯絡資料、analyst 要睇消費行為但唔應該見 identity 證號碼、香港團隊唔應該見新加坡客戶。傳統做法係為每個群組 replication 一張「刪減版」表，結果係幾十張 replica、冇人知邊張先啱，亦冇辦法向 regulator 證明邊個睇過乜。',
    en: "In one customer table, service agents need contact details, analysts need spending behaviour but must not see ID numbers, and the Hong Kong team must not see Singapore customers. The traditional fix is a cut-down copy of the table per audience, which ends as dozens of copies, no agreement on which is right, and no way to prove to a regulator who saw what.",
  },
  before: {
    zh: '[!conv] 三種：(1) 每個群組一張 replica 表或者一個 view，人手維護；(2) permission 寫死喺 BI 工具入面，直接查 database 就繞過咗；(3) 靠應用層 filter （每條 query 加 `WHERE tenant_id = …`），一個漏寫就係事故。',
    en: "[!conv] Three patterns: (1) a copied table or a view per audience, maintained by hand; (2) permissions hard-coded in the BI tool and bypassed by anyone who queries the database directly; (3) application-layer filtering (`WHERE tenant_id = …` on every query), where one omission is an incident.",
  },
  how: {
    zh: '五層，由粗到細，全部喺 query 執行時由 BigQuery 強制執行：\n\n1. **IAM role**：喺 organization → folder → project → dataset → table 向下繼承。典型 analyst = dataset 上面嘅 `bigquery.dataViewer` + 某個 project 嘅 `bigquery.jobUser`（先可以跑 query）[!fact]。\n2. **[[authorized-view|Authorized view]]**：user 只有 view 所在 dataset 嘅 permission，view 本身獲 authorization 讀源表；user 見唔到源表 [!fact]。\n3. **[[row-access-policy|Row-level security]]**：`CREATE ROW ACCESS POLICY … GRANT TO (群組) FILTER USING (region = "APAC")`。唔喺任何 policy 名單入面嘅人，一行都見唔到 [!fact]。\n4. **Column-level security**：建立 taxonomy 同 **[[policy-tag|policy tag]]**（例如 `PII > identity 證`），貼喺 column 上；只有獲得 Fine-Grained Reader role 嘅人可以讀。user 要同時有 dataset permission 同 policy tag permission [!fact]。\n5. **[[dynamic-data-masking|Dynamic data masking]]**：喺 policy tag 上面加 data policy，Masked Reader 見到嘅係 null、預設值、hash 或者自訂 function 嘅結果；原有 query 唔使改 [!fact]。\n\n**同 Knowledge Catalog 嘅關係**：Knowledge Catalog（前稱 Dataplex Universal Catalog）係 metadata 同 governance 嘅平面：搵 data、lineage、data quality、business glossary、data product 同佢嘅 access group [!fact]。Policy tag 本身由 Policy Tag Manager 提供，API 仍然係 `datacatalog.googleapis.com`，並無被淘汰；另外有以 Resource Manager tag 為基礎嘅 data governance tag（Preview）[!fact]。所以準確講法係：**policy 喺 catalog／taxonomy 定義一次，BigQuery 喺每條 query 執行**。',
    en: "Five layers, coarse to fine, all enforced by BigQuery at query time:\n\n1. **IAM roles**: inherited down organization → folder → project → dataset → table. A typical analyst holds `bigquery.dataViewer` on the dataset plus `bigquery.jobUser` on a project (needed to run queries at all) [!fact].\n2. **Authorized views**: users have access only to the dataset holding the view, and the view itself is authorised to read the source table, which users never see [!fact].\n3. **Row-level security**: `CREATE ROW ACCESS POLICY … GRANT TO (group) FILTER USING (region = \"APAC\")`. Anyone not on a policy's grantee list sees no rows at all [!fact].\n4. **Column-level security**: build a taxonomy of **policy tags** (for example `PII > National ID`) and attach them to columns; only holders of the Fine-Grained Reader role can read them. A user needs both dataset permission and policy-tag permission [!fact].\n5. **Dynamic data masking**: attach a data policy to the policy tag so that Masked Readers receive null, a default value, a hash or the output of a custom routine; existing queries need no change [!fact].\n\n**How Knowledge Catalog fits**: Knowledge Catalog (formerly Dataplex Universal Catalog) is the metadata and governance plane: discovery, lineage, data quality, business glossary, and data products with their access groups [!fact]. Policy tags themselves come from Policy Tag Manager, whose API is still `datacatalog.googleapis.com` and is not deprecated; there are also data governance tags built on Resource Manager tags (Preview) [!fact]. So the accurate phrasing is: **policy is defined once in the catalog and taxonomy, and BigQuery enforces it on every query**.",
  },
  where: {
    zh: '包住 BigQuery 每一 張 table 嘅最內幾層。佢哋喺 engine 入面執行，所以無論 request 嚟自 Looker、notebook、API 定 AI agent 都一樣生效；Lakehouse 嘅 Iceberg 表都支援 row／column security 同 masking（2026-11-18 GA）[!fact]。',
    en: "The innermost layers around every BigQuery table. They are enforced in the engine, so they apply equally to requests from Looker, a notebook, an API or an AI agent; Lakehouse Iceberg tables support row and column security and masking too (GA 2026-11-18) [!fact].",
  },
  useWhen: [
    { zh: '同一 張 table 要服務唔同敏感度嘅群組，唔想維護多個 replica。', en: 'One table serves audiences of different sensitivity and you do not want to maintain copies.' },
    { zh: '有 PII、財務或者按地區／法律實體分隔嘅要求（銀行、保險、醫療）。', en: 'There are PII, financial, or regional and legal-entity segregation requirements (banking, insurance, healthcare).' },
    { zh: '準備開放 data 俾 AI agent 或者自助分析：permission 一定要喺 data 層，而唔係應用層。', en: 'You are opening data to AI agents or self-service analytics: permissions must live in the data layer, not the application.' },
    { zh: '要向 audit 證明「邊個可以見到乜」係由 policy 決定，而唔係靠人手 replica。', en: 'You must show auditors that who-sees-what is set by policy, not by hand-made copies.' },
  ],
  notWhen: [
    { zh: '用緊 BigQuery **Standard edition**：row／column security 同 masking 都冇，要 Enterprise、Enterprise Plus 或 on-demand [!fact]。', en: 'You are on BigQuery **Standard edition**: row and column security and masking are absent; you need Enterprise, Enterprise Plus or on-demand [!fact].' },
    { zh: 'Data 根本唔應該入倉：最好嘅保護係唔好收集，或者入倉前用 Sensitive Data Protection 去識別化。', en: 'The data should not be in the warehouse at all: the best protection is not collecting it, or de-identifying with Sensitive Data Protection before it lands.' },
    { zh: '想靠佢防止有合法 permission 嘅人將 data 抄走：呢個係 VPC Service Controls 嘅工作。', en: 'You expect it to stop someone with legitimate access from copying data out: that is the job of VPC Service Controls.' },
    { zh: '只有一個細團隊、全部人都可以睇晒：dataset 級 IAM 就夠，唔好過度設計。', en: 'A single small team where everyone may see everything: dataset-level IAM is enough, do not over-engineer.' },
  ],
  alternatives: [
    { name: 'Snowflake Horizon', note: { zh: 'Row access policy、masking policy、tag-based masking，概念上好接近。', en: 'Row access policies, masking policies and tag-based masking; conceptually very close.' } },
    { name: 'Databricks Unity Catalog', note: { zh: 'Row filter、column mask，再加上跨 notebook／ML 資產嘅統一 permission；喺 Spark 為主嘅客人度更自然。', en: 'Row filters and column masks plus unified permissions across notebooks and ML assets; more natural in Spark-centred accounts.' } },
    { name: 'AWS Lake Formation', note: { zh: 'AWS 喺 S3／Glue 上面做 row、column、cell 級 permission 嘅服務。', en: 'The AWS service for row-, column- and cell-level permissions over S3 and Glue.' } },
    { name: 'Microsoft Purview + Fabric', note: { zh: '同 Entra ID、Microsoft 365 嘅敏感度標籤一體化，係 Microsoft 客人嘅強項。', en: 'Integrated with Entra ID and Microsoft 365 sensitivity labels, a real strength in Microsoft accounts.' } },
    { name: 'Immuta / Privacera', note: { zh: '跨 platform 嘅第三方 policy engine，適合同時有幾個 data platform 嘅大企業 [!conv]。', en: 'Third-party cross-platform policy engines for enterprises running several data platforms [!conv].' } },
  ],
  pricing: {
    zh: 'IAM、row-level security、column-level security 同 masking 本身冇獨立收費，但有兩個間接成本 [!fact]：(1) 要 Enterprise／Enterprise Plus edition（$0.06／$0.10 每 slot-小時，對比 Standard $0.04）或者 on-demand；(2) Knowledge Catalog 嘅 lineage、data quality 同 profiling 按 Premium 處理 $0.089/DCU-小時計，metadata storage 約 $2/GiB-月。',
    en: "IAM, row-level security, column-level security and masking carry no separate charge, but there are two indirect costs [!fact]: (1) they require Enterprise or Enterprise Plus edition ($0.06 or $0.10 per slot-hour against $0.04 for Standard) or on-demand; (2) Knowledge Catalog lineage, data quality and profiling bill as Premium processing at $0.089 per DCU-hour, with metadata storage about $2 per GiB-month.",
  },
  googleMoney: {
    zh: '直接收入唔多；商業效果係**令客人升 edition**：受監管客人需要 row／column security、CMEK、VPC-SC，就一定要 Enterprise（比 Standard 貴 50%）；要 Assured Workloads 就要 Enterprise Plus（比 Standard 貴 150%）[!fact]。第二個效果係「解鎖」：security 團隊批准咗，敏感 data 先可以入 BigQuery，之後先有消費 [!assume]。',
    en: "Little direct revenue; the commercial effect is **edition uplift**: regulated customers need row and column security, CMEK and VPC-SC, which means Enterprise (50% above Standard), and Assured Workloads means Enterprise Plus (150% above Standard) [!fact]. The second effect is unlocking: sensitive data only enters BigQuery once security signs off, and consumption follows that [!assume].",
  },
  partnerMoney: {
    zh: '[!conv]\n\n- data 分類同 permission model 設計：taxonomy、policy tag、群組同角色對應，通常 4–8 週，係 data platform 項目嘅標準工作包。\n- 舊倉 permission migration：將 Teradata／Oracle 嘅 role 同 view 轉成 IAM + policy tag。\n- governance 營運模式：邊個係 data owner、申請同審批流程、定期 permission 覆核。\n- audit 證據包：為內審同 regulator 準備「邊個可以見到乜」嘅報告。',
    en: "[!conv]\n\n- Data classification and access-model design: taxonomy, policy tags, group and role mapping, typically 4–8 weeks and a standard work package in a data-platform project.\n- Access migration from a legacy warehouse: converting Teradata or Oracle roles and views into IAM + policy tags.\n- Governance operating model: who the data owners are, request and approval flows, periodic access reviews.\n- Audit evidence packs: the who-can-see-what reporting for internal audit and regulators.",
  },
  pitch: {
    cfo: { zh: '一 張 table 服務所有人，唔使再為每個部門養一份 replica 同對數；audit 問「邊個睇到乜」可以即刻出報告。', en: 'One table serves everyone, with no per-department copies to store and reconcile, and when audit asks who can see what, the report is immediate.' },
    cto: { zh: 'Policy 喺 engine 執行，唔係喺 BI 工具或者應用層，所以無論由邊個入口嚟，包括 AI agent，都繞唔過。policy 用 tag 管理，一次定義、套用喺幾千個 column。', en: 'Policy is enforced in the engine, not in the BI tool or the application, so no entry point can bypass it, AI agents included. Policies are managed by tag: define once, apply to thousands of columns.' },
    cdo: { zh: '可以放心開放更多 data 俾更多人：敏感 column 自動 masking，分類同 lineage 喺 Knowledge Catalog 睇得到，governance 由「擋」變成「放得安心」。', en: 'You can open more data to more people with confidence: sensitive columns are masked automatically, classification and lineage are visible in Knowledge Catalog, and governance changes from blocking to enabling safely.' },
  },
  interviewQs: [
    {
      q: { zh: 'Column-level security 同 dynamic data masking 有咩分別？', en: 'What is the difference between column-level security and dynamic data masking?' },
      a: { zh: 'Column-level security 係「見唔見到」：冇 Fine-Grained Reader 嘅人 `SELECT *` 會直接失敗，要改 query 剔走嗰欄。Masking 係「見到乜」：Masked Reader 嘅 query 照跑，但嗰欄變成 null／hash／預設值。兩者用同一個 policy tag，所以可以設計成：會計睇原值、analyst 睇 masking 值、sales 完全睇唔到 [!fact]。', en: "Column-level security decides whether you see the column: without Fine-Grained Reader a `SELECT *` fails outright and the query must be changed to exclude it. Masking decides what you see: a Masked Reader's query runs, but the column comes back as null, a hash or a default. Both hang off the same policy tag, so you can design accounting with raw values, analysts with masked values, and sales with nothing [!fact]." },
    },
    {
      q: { zh: '一個 analyst 有 dataset 嘅 dataViewer，但跑唔到 query，點解？', en: 'An analyst has dataViewer on the dataset but cannot run a query. Why?' },
      a: { zh: '讀 data 同跑 job 係兩個 permission。Query 係一個 job，屬於 project，要喺某個 project 有 `bigquery.jobUser`（只可以喺 project 級授予）；而且 on-demand query 嘅費用係計落跑 job 嗰個 project [!fact]。呢個設計令「data 喺邊個 project」同「邊個 project 俾錢」可以分開。', en: "Reading data and running jobs are separate permissions. A query is a job, which belongs to a project, so the analyst needs `bigquery.jobUser` on some project (grantable at project level only), and on-demand query cost is billed to the project that runs the job [!fact]. The design separates which project holds the data from which project pays." },
    },
    {
      q: { zh: 'AI agent 查 data 時，permission 點保證？', en: 'How are permissions guaranteed when an AI agent queries the data?' },
      a: { zh: '原則係 agent 唔應該有自己嘅「超級 permission」。因為 row／column policy 喺 BigQuery engine 執行，只要 agent 係以最終 user identity （或者一個 permission 同樣受限嘅 service account）去查，佢見到嘅就同嗰個 user 一樣。風險位係將 agent 接上一個大 permission service account，然後喺 prompt 度「叫佢唔好講」：呢個唔係控制 [!assume]。', en: "The principle is that the agent should hold no super-privilege of its own. Because row and column policies are enforced in the BigQuery engine, an agent that queries as the end user (or as an equally restricted service account) sees exactly what that user would. The risk is wiring the agent to a broad service account and then asking it in the prompt not to tell: that is not a control [!assume]." },
    },
    {
      q: { zh: '點解話 authorized view 而家少咗人用？', en: 'Why are authorized views used less than they were?' },
      a: { zh: '佢仍然有用（例如只暴露匯總結果，或者跨團隊分享一個精選介面），但每個群組一個 view 會好快增生。Row／column policy 同 masking 令一 張 table 可以服務所有人，policy 集中管理。Google 文件亦將 row／column policy 列為 authorized view 嘅替代方案 [!fact]。', en: "They remain useful (exposing only aggregates, or sharing a curated interface across teams), but one view per audience multiplies quickly. Row and column policies and masking let one table serve everyone with centrally managed policy. Google's documentation lists row- and column-level policies as alternatives to authorized views [!fact]." },
    },
  ],
  sources: [SRC.bqAccess, SRC.bqRls, SRC.bqCls, SRC.bqMask, SRC.bqAuthView, SRC.bqEd, SRC.kc, SRC.kcPrice],
};

const sdp: Product = {
  id: 'sensitive-data-protection',
  name: 'Sensitive Data Protection',
  category: { zh: '敏感 data 發現、分類與去識別化', en: 'Sensitive data discovery, classification and de-identification' },
  tagline: { zh: '答三條問題：敏感 data 喺邊？有幾敏感？點樣令佢可以 security 噉用？', en: 'Answers three questions: where is the sensitive data, how sensitive is it, and how can it be made safe to use?' },
  status: { zh: '前稱 **Cloud DLP**（Data Loss Prevention）[!fact]。API 名仍然係 DLP。', en: 'Formerly **Cloud DLP** (Data Loss Prevention) [!fact]. The API is still called DLP.' },
  problem: {
    zh: '你冇辦法保護你唔知道存在嘅 data。大企業嘅 PII 散落喺幾千 張 table、備註欄、log、客服對話同上載嘅文件入面；人手盤點永遠追唔上。而且 AI 項目令問題更急：將客服對話餵俾 model 之前，要先搵出同處理入面嘅 identity 證號碼同信用卡號。',
    en: "You cannot protect data you do not know exists. An enterprise's PII is scattered across thousands of tables, free-text fields, logs, chat transcripts and uploaded documents, and manual inventories never catch up. AI projects make it urgent: before chat transcripts are fed to a model, the ID and card numbers inside them must be found and dealt with.",
  },
  before: {
    zh: '[!conv] 用試算表做 data 清單、問卷式嘅私隱影響評估、自己寫 regex scan、或者買 on-prem DLP 產品（主要掃 email 同端點，唔係掃 data warehouse）。',
    en: "[!conv] Spreadsheet data inventories, questionnaire-style privacy impact assessments, home-made regex scanners, or on-prem DLP products that mostly watch email and endpoints, not the warehouse.",
  },
  how: {
    zh: '三個功能：\n\n- **Discovery（發現）**：持續為整個 organization、folder 或 project 嘅 data 資產產生 data profile，報告去到 project、table、column 級，標示敏感度同 data 風險 [!fact]。呢個係「先掃一次全貌」嘅工具。\n- **Inspection（檢查）**：對指定內容或者 storage 位置做深入 scan，用內置同自訂嘅 [[infotype|infoType]] 偵測器（例如信用卡號、護照號碼、電郵）搵出敏感內容同位置。\n- **De-identification（[[de-identification|去識別化]]）**：將搵到嘅值 transformation：masking、取代、token 化（包括可以保留 format 嘅 encryption）、分桶、日期偏移等，令 data 仍然可以用嚟分析或者 training。\n\nDiscovery 嘅結果可以用嚟決定邊啲 column 要貼 policy tag（Google 文件亦係咁建議 [!fact]），所以佢同上一個產品係「搵出嚟 → 鎖起佢」嘅關係。',
    en: "Three functions:\n\n- **Discovery**: continuously generates data profiles for the assets of an organization, folder or project, reported at project, table and column level with sensitivity and data-risk ratings [!fact]. It is the tool for a first full picture.\n- **Inspection**: a deep scan of specific content or storage, using built-in and custom infoType detectors (card numbers, passport numbers, emails and so on) to find sensitive content and where it sits.\n- **De-identification**: transforms what was found: masking, replacement, tokenisation (including format-preserving encryption), bucketing, date shifting and more, so the data stays usable for analysis or training.\n\nDiscovery output can drive which columns get policy tags (Google's documentation recommends exactly this [!fact]), so it relates to the previous product as find it → lock it.",
  },
  where: {
    zh: '兩個位置：(1) 喺 governance 平面，持續 scan BigQuery、Cloud Storage 等，將分類結果交俾 catalog 同 security 團隊；(2) 喺 pipeline 入面，作為落地之前或者送去 AI model 之前嘅一個去識別化步驟（例如 Dataflow 入面 call 佢）。',
    en: "Two places: (1) on the governance plane, continuously scanning BigQuery, Cloud Storage and others and feeding classifications to the catalog and the security team; (2) inside a pipeline, as a de-identification step before landing or before data goes to an AI model (called from Dataflow, for example).",
  },
  useWhen: [
    { zh: 'Migration 或者整合 data 之前，要知道敏感 data 喺邊（好多項目嘅第一個工作包）。', en: 'Before a migration or consolidation, to learn where the sensitive data is (the first work package of many projects).' },
    { zh: '有 unstructured 文字（備註、對話、文件）可能藏有 PII。', en: 'There is unstructured text (notes, transcripts, documents) that may hide PII.' },
    { zh: '要將生產 data 畀開發、分析、外判商或者 AI training 用，但唔可以畀真實 identity。', en: 'Production data must go to development, analytics, vendors or AI training without real identities.' },
    { zh: '監管要求持續證明「我哋知道個人資料喺邊」。', en: 'A regulator expects continuing evidence that you know where personal data lives.' },
  ],
  notWhen: [
    { zh: '已經清楚知道邊啲 column 敏感、只係要控制邊個睇：直接用 policy tag 同 masking，唔使 scan。', en: 'You already know which columns are sensitive and only need to control who sees them: use policy tags and masking directly, with no scanning.' },
    { zh: '想逐字節掃晒成個 PB 級 data lake：$1/GB 嘅 storage 檢查會係一張好大嘅單，要用抽樣同 discovery [!fact]。', en: 'You want to scan every byte of a petabyte lake: storage inspection at $1 per GB becomes a very large bill; use sampling and discovery [!fact].' },
    { zh: '以為佢係「防止員工外洩」嘅端點 DLP：佢唔監控 email、USB 或者瀏覽器。', en: 'You think it is endpoint DLP that stops staff leaking data: it does not watch email, USB or browsers.' },
    { zh: '要 100% 準確：偵測係概率性嘅，有誤報同漏報，高風險場合要人手覆核。', en: 'You need 100% accuracy: detection is probabilistic with false positives and negatives, and high-risk cases need human review.' },
  ],
  alternatives: [
    { name: 'BigQuery dynamic data masking', note: { zh: 'Query 時 masking，data 本身冇變；SDP 嘅去識別化係永久改寫 data。兩者互補。', en: 'Masks at query time and leaves the stored data unchanged; SDP de-identification rewrites the data permanently. They complement each other.' } },
    { name: 'Amazon Macie', note: { zh: 'AWS 嘅敏感 data 發現服務，主要針對 S3。', en: 'AWS’s sensitive-data discovery service, focused on S3.' } },
    { name: 'Microsoft Purview', note: { zh: '分類同敏感度標籤橫跨 Microsoft 365 同 Azure data，係 Microsoft 客人嘅預設。', en: 'Classification and sensitivity labels spanning Microsoft 365 and Azure data; the default in Microsoft accounts.' } },
    { name: 'BigID / OneTrust / Securiti', note: { zh: 'Cross-cloud、跨 SaaS 嘅私隱同 data 發現 platform，連埋私隱 compliance 流程（DSAR、同意管理）[!conv]。multi-cloud 大企業常用。', en: 'Cross-cloud, cross-SaaS privacy and discovery platforms that include privacy workflows (DSAR, consent management) [!conv]. Common in multi-cloud enterprises.' } },
  ],
  pricing: {
    zh: '[!fact]\n\n- 內容方法（API real-time call）：檢查 **$3.00/GB**、transformation **$2.00/GB**。\n- storage 檢查 job：**$1.00/GB**。\n- Discovery：按 usage 或者 subscription 模式計。\n- 風險分析：按 BigQuery compute 計。\n\n示意 [!illus]：完整檢查 10 TB = 10,000 GB × $1 = **$10,000**；所以實務上會抽樣，或者用 discovery 先做全貌、再針對高風險表做深入檢查。',
    en: "[!fact]\n\n- Content methods (live API calls): inspection **$3.00 per GB**, transformation **$2.00 per GB**.\n- Storage inspection jobs: **$1.00 per GB**.\n- Discovery: consumption or subscription mode.\n- Risk analysis: bills as BigQuery compute.\n\nIllustrative [!illus]: a full inspection of 10 TB = 10,000 GB × $1 = **$10,000**, which is why in practice you sample, or use discovery for the overview and deep-inspect only the high-risk tables.",
  },
  googleMoney: {
    zh: '按 scan 同 transformation 嘅 GB 收費，本身係中等大細嘅收入。更重要嘅係佢嘅「通行證」作用：私隱團隊一日未知道敏感 data 喺邊、點處理，就一日唔批 data 上雲或者俾 AI 用。SDP 縮短嘅係審批時間，而唔只係 scan 時間 [!assume]。',
    en: "It bills per GB scanned and transformed, a mid-sized revenue line. More important is its role as a pass: until the privacy team knows where sensitive data is and how it will be handled, nothing is approved for the cloud or for AI. What SDP shortens is the approval cycle, not just the scan [!assume].",
  },
  partnerMoney: {
    zh: '[!conv]\n\n- data 私隱／敏感 data 評估：2–6 週嘅固定範圍 consultant 項目，常常係受監管客人嘅第一張 SOW，亦係 hyperscaler 評估類資金會 funding 嘅類型（金額唔公開）。\n- 去識別化 pipeline：為測試環境、分析同 AI training 建立脫敏 data 流。\n- 分類標準同 policy 設計，接駁 policy tag。\n- 持續嘅私隱營運服務：新 data source go-live 時嘅 scan 同報告。',
    en: "[!conv]\n\n- Data privacy or sensitive-data assessment: a fixed-scope 2–6 week engagement, often the first SOW at a regulated customer and the kind of work hyperscaler assessment funds subsidise (amounts not public).\n- De-identification pipelines: producing sanitised data flows for test environments, analytics and AI training.\n- Classification standards and policy design, wired to policy tags.\n- Ongoing privacy operations: scanning and reporting as new sources come online.",
  },
  pitch: {
    cfo: { zh: '由每年請 consultant 做一次人手 data 盤點，變成持續自動 scan；罰款同事故風險有 data 支持，唔再靠估。', en: 'It replaces an annual consultant-led manual inventory with continuous automated scanning, and puts evidence behind your fine and incident exposure instead of guesses.' },
    cto: { zh: '係一個 API 同 managed scan 服務，可以放入 pipeline 或者 AI 應用嘅輸入／輸出位；偵測器可以自訂，結果可以直接驅動 policy tag。', en: 'It is an API and a managed scanning service that drops into a pipeline or the input and output of an AI application; detectors are customisable and results can drive policy tags directly.' },
    cdo: { zh: '你可以答到董事會嘅問題：我哋有幾多個人資料、喺邊、邊個接觸到。之後先有條件講 data 共享同 AI。', en: 'You can answer the board’s question: how much personal data do we hold, where is it, and who can reach it. Only then can you credibly talk about data sharing and AI.' },
  },
  interviewQs: [
    {
      q: { zh: 'Sensitive Data Protection 同 BigQuery 嘅 dynamic masking 幾時用邊個？', en: 'When do you use Sensitive Data Protection and when BigQuery dynamic masking?' },
      a: { zh: 'Masking：data 留喺 BigQuery，唔同人睇到唔同程度，原始值仍然存在。SDP 去識別化：data 要離開受控範圍（去測試環境、外判商、model training），所以要永久改寫。另外，SDP 嘅發現功能係 masking 嘅前置：先知道邊啲 column 敏感，先知道 tag 應該貼邊度。', en: "Masking: the data stays in BigQuery, different people see different degrees, and the original value still exists. SDP de-identification: the data is leaving the controlled zone (test environments, vendors, model training) and must be rewritten permanently. Also, SDP discovery comes before masking: you learn which columns are sensitive, and therefore where the tags go." },
    },
    {
      q: { zh: 'Token 化同 hash 有咩分別？點解銀行在意？', en: 'How do tokenisation and hashing differ, and why does a bank care?' },
      a: { zh: 'Hash 係單向：同一輸入得同一輸出，可以用嚟 join，但還原唔到，而且對低熵 data （例如電話號碼）可以被撞返出嚟。Token 化用 key 做可逆 transformation，持有 key 嘅 authorization 系統可以還原；保留 format 嘅做法令 downstream 系統嘅 column 長度同驗證唔使改。銀行在意，因為佢哋要「分析時睇唔到真卡號，但爭議處理時可以合法還原」。key 由 Cloud KMS 管，所以又接返去 key 控制嘅故事。', en: "Hashing is one-way: the same input gives the same output, which supports joins, but it cannot be reversed and low-entropy data such as phone numbers can be brute-forced. Tokenisation is a keyed, reversible transformation that an authorised system holding the key can undo; format-preserving variants keep field lengths and validation intact downstream. Banks care because they want analysts never to see a real card number while dispute handling can lawfully recover it. The key sits in Cloud KMS, which ties back to the key-control story." },
    },
    {
      q: { zh: '客人想喺用 Gemini 處理客服對話之前保護 PII，你會點設計？', en: 'A customer wants to protect PII before Gemini processes support transcripts. How do you design it?' },
      a: { zh: '三層。(1) 入口：對話落地時用 SDP 檢查同去識別化（姓名、identity 證、卡號換成 token 或者類型佔位符），原文另存喺 permission 嚴格嘅位置。(2) access：BigQuery 表用 policy tag 同 masking。(3) 邊界同 audit：VPC-SC perimeter、CMEK、audit log。再講清楚偵測唔係 100%，所以高風險輸出要抽樣覆核。', en: "Three layers. (1) At the door: inspect and de-identify transcripts with SDP as they land (names, ID and card numbers replaced by tokens or type placeholders), keeping originals in a tightly restricted location. (2) Access: policy tags and masking on the BigQuery tables. (3) Boundary and audit: a VPC-SC perimeter, CMEK, audit logs. And say clearly that detection is not 100%, so high-risk outputs are sampled for review." },
    },
  ],
  sources: [SRC.sdpPrice, SRC.bqCls, SRC.bqGov],
};

const vpcKms: Product = {
  id: 'vpc-sc-kms',
  name: 'VPC Service Controls + Cloud KMS (CMEK / EKM) + Access Transparency',
  category: { zh: '防外洩邊界 · key 控制 · 營運者透明度', en: 'Exfiltration perimeter · key control · operator transparency' },
  tagline: { zh: '答 regulator 最常問嘅三條：data 走唔走得出去？鎖匙喺邊個手？雲 vendor 自己嘅人掂唔掂到？', en: 'Answers the three questions regulators ask most: can the data leave, who holds the keys, and can the provider’s own staff touch it?' },
  problem: {
    zh: 'IAM 答嘅係「邊個可以做乜」，但有三個風險佢答唔到。(1) 有效憑證被偷：攻擊者用真嘅 token 喺自己屋企登入，IAM 會放行。(2) 有 permission 嘅內部人將 data 抄去自己嘅 project 或者公開 bucket。(3) 客人對雲 vendor 嘅不信任：「Google 嘅工程師睇唔睇到我啲 data？法庭命令嚟到點算？」呢三條唔解決，銀行嘅風險委員會唔會批。',
    en: "IAM answers who may do what, but three risks are beyond it. (1) Stolen valid credentials: an attacker with a real token logs in from home and IAM waves them through. (2) An insider with legitimate access copies data to their own project or a public bucket. (3) Distrust of the provider itself: can Google's engineers see my data, and what happens when a court order arrives? Until all three are answered, a bank's risk committee will not approve.",
  },
  before: {
    zh: '[!conv] 喺自己機房，答案係實體：防火牆、專線、自己嘅 HSM、自己嘅 DBA。初期上雲嘅做法係將呢套搬上去：所有 traffic 經私有 network、自己喺 VM 上面 encryption 先至存入。問題係 managed 服務（BigQuery、Cloud Storage）嘅 API 係公開端點，傳統 network 防火牆圍唔住。',
    en: "[!conv] On-prem the answer was physical: firewalls, leased lines, your own HSMs, your own DBAs. Early cloud adopters carried that up: all traffic on private networks, encrypt on your own VMs before storing. The catch is that managed services (BigQuery, Cloud Storage) expose public API endpoints that a traditional network firewall cannot fence in.",
  },
  how: {
    zh: '三件工具，各答一條問題：\n\n**1. VPC Service Controls（走唔走得出去）**：圍住 managed 服務畫一個 **[[service-perimeter|service perimeter]]**。Perimeter 入面嘅資源可以自由溝通；跨越邊界嘅 request 預設被擋，除非符合 ingress／egress rule 或者 access level（identity、裝置、來源 IP／VPC）[!fact]。所以：用偷返嚟嘅憑證喺未 authorization network access 會被擋；`bq` 或 `gcloud storage cp` 將 data 抄去 perimeter 外面嘅資源亦會被擋 [!fact]。有 dry-run 模式可以先觀察、後執行。佢獨立於 IAM，Google 建議兩者一齊用 [!fact]。\n\n**2. Cloud KMS：CMEK 同 EKM（鎖匙喺邊個手）**：Google Cloud 預設已經用 AES-256 encryption 所有靜態 data，但 key 由 Google 擁有同管理 [!fact]。**[[cmek|CMEK]]** 改為用你喺 Cloud KMS 入面擁有嘅 key：位置、輪換、停用同銷毀由你控制，仲可以銷毀 key 嚟令 data 永久不可讀（[[crypto-shredding]]）[!fact]。Autokey 可以自動開 key。**[[ekm|Cloud EKM]]** 再進一步：key 放喺 Google 以外嘅 key 管理系統，配合 **[[key-access-justifications|Key Access Justifications]]**，每次用 key 都附帶原因代碼，你可以拒絕 [!fact]。\n\n**3. Access Transparency／Access Approval（vendor 嘅人掂唔掂到）**：[[access-transparency|Access Transparency]] 提供 Google 員工 access 你內容嘅紀錄（邊個、喺邊、點解）；Access Approval 要求事前得到你批准 [!fact]。\n\n比喻：VPC-SC 係大廈外牆同出入口，CMEK 係你自己保管嘅夾萬鎖匙，Access Transparency 係管理處職員入過你單位嘅登記簿。比喻失效嘅地方：CMEK 係伺服器端 encryption，服務喺你 authorization 下會幫合法 user 解密，所以佢**唔會**阻止一個有 IAM permission 嘅人讀 data。',
    en: "Three tools, each answering one question:\n\n**1. VPC Service Controls (can it leave?)**: you draw a **service perimeter** around managed services. Resources inside talk freely; requests crossing the boundary are blocked by default unless they satisfy ingress or egress rules or access levels (identity, device, source IP or VPC) [!fact]. So access with stolen credentials from an unauthorised network is blocked, and so is `bq` or `gcloud storage cp` copying data to a resource outside the perimeter [!fact]. A dry-run mode lets you observe before enforcing. It is independent of IAM and Google recommends using both [!fact].\n\n**2. Cloud KMS: CMEK and EKM (who holds the keys?)**: Google Cloud already encrypts all data at rest with AES-256 by default, but Google owns and manages those keys [!fact]. **CMEK** switches to keys you own in Cloud KMS: location, rotation, disabling and destruction are yours, and destroying a key makes the data permanently unreadable (crypto-shredding) [!fact]. Autokey provisions keys automatically. **Cloud EKM** goes further: keys live in a key manager outside Google, and with **Key Access Justifications** every key use carries a reason code you can deny [!fact].\n\n**3. Access Transparency / Access Approval (can the provider's people touch it?)**: Access Transparency gives you logs of Google staff access to your content (who, where, why); Access Approval requires your approval beforehand [!fact].\n\nAnalogy: VPC-SC is the building's walls and doors, CMEK is the safe key you keep yourself, Access Transparency is the logbook of management staff who entered your unit. Where it breaks: CMEK is server-side encryption, and under your authorisation the service decrypts for legitimate users, so it does **not** stop someone with IAM access from reading the data.",
  },
  where: {
    zh: '喺 IAM 外面、細 granularity permission 外面嘅兩層：VPC-SC 包住成個 data platform （BigQuery、Cloud Storage、Pub/Sub、Dataflow 等嘅 project）；CMEK 喺每個 storage 服務嘅靜態 encryption 層。佢哋通常喺項目最開頭嘅 landing zone 階段就要定，後補好痛。',
    en: "Two layers outside IAM and the fine-grained controls: VPC-SC wraps the whole data platform (the projects holding BigQuery, Cloud Storage, Pub/Sub, Dataflow and so on); CMEK sits at the at-rest encryption layer of each storage service. Both are normally decided at the landing-zone stage at the very start; retrofitting hurts.",
  },
  useWhen: [
    { zh: '受監管行業（銀行、保險、醫療、政府），或者任何有大量個人資料嘅 platform。', en: 'Regulated industries (banking, insurance, healthcare, government) or any platform holding personal data at scale.' },
    { zh: '風險評估入面有「憑證被盜」同「內部人外洩」呢兩項：VPC-SC 係針對呢兩項嘅控制。', en: 'The risk assessment lists stolen credentials and insider exfiltration: VPC-SC is the control aimed at both.' },
    { zh: 'Contract、監管或者內部 policy 要求客人自己控制 key，或者要有「一鍵令 data 不可讀」嘅退出能力。', en: 'Contract, regulation or internal policy requires customer-controlled keys, or a kill switch that renders data unreadable on exit.' },
    { zh: '客人明確問「Google 員工可唔可以 access」：Access Transparency／Approval 同 EKM + Key Access Justifications 係具體答案。', en: 'The customer asks outright whether Google staff can access the data: Access Transparency and Approval, and EKM with Key Access Justifications, are the concrete answers.' },
  ],
  notWhen: [
    { zh: '細型、非敏感嘅分析項目：VPC-SC 會令開發、第三方工具整合同除錯明顯變慢，成本可能大過風險。', en: 'Small, non-sensitive analytics projects: VPC-SC noticeably slows development, third-party tool integration and debugging, and the cost can exceed the risk.' },
    { zh: '以為 CMEK 可以防止有 permission 嘅 user 讀 data：唔會。佢控制嘅係 key 生命週期，唔係 query permission。', en: 'You believe CMEK stops authorised users reading data: it does not. It governs the key lifecycle, not query permissions.' },
    { zh: '冇人負責營運 key：誤刪或者停用 CMEK key 等於自己整停自己嘅 platform，data 可能永久冇咗。', en: 'Nobody owns key operations: deleting or disabling a CMEK key by mistake takes down your own platform and can lose the data for good.' },
    { zh: '用緊 BigQuery Standard edition：CMEK 同 VPC-SC 都唔支援 [!fact]。', en: 'You are on BigQuery Standard edition: neither CMEK nor VPC-SC is supported [!fact].' },
    { zh: '想靠 VPC-SC 保護 metadata：佢主要控制 data 移動，metadata 要靠 IAM [!fact]。', en: 'You want VPC-SC to protect metadata: it mainly governs data movement, and metadata relies on IAM [!fact].' },
  ],
  alternatives: [
    { name: 'AWS', note: { zh: '冇一個完全對應 VPC-SC 嘅單一產品：通常組合 VPC endpoint（PrivateLink）、endpoint policy、SCP 同 resource policy 去達到類似效果 [!conv]。key 係 AWS KMS／External Key Store。', en: 'No single product matches VPC-SC: a similar effect is usually assembled from VPC endpoints (PrivateLink), endpoint policies, SCPs and resource policies [!conv]. Keys are AWS KMS and External Key Store.' } },
    { name: 'Azure', note: { zh: 'Private Link／private endpoint 加 Azure Policy；key 係 Key Vault／Managed HSM；營運者 access 係 Customer Lockbox [!conv]。', en: 'Private Link and private endpoints plus Azure Policy; keys are Key Vault and Managed HSM; operator access is Customer Lockbox [!conv].' } },
    { name: 'Client-side encryption', note: { zh: '入雲之前自己 encryption，雲永遠見唔到明文。最強，但 BigQuery 就冇辦法對密文做分析，所以只適合少量極敏感 column。', en: 'Encrypt before the data reaches the cloud so the provider never sees plaintext. Strongest, but BigQuery cannot analyse ciphertext, so it only suits a few extremely sensitive fields.' } },
    { name: 'Confidential Computing', note: { zh: '保護「使用中」嘅 data （memory encryption）。係另一層，唔係替代 [!conv]。', en: 'Protects data in use (memory encryption). An additional layer, not a substitute [!conv].' } },
  ],
  pricing: {
    zh: 'Cloud KMS 按 key 版本數量同加解密操作次數收費，冇最低消費 [!fact]（具體 unit price 呢次冇核實）。VPC Service Controls 同 Access Transparency 嘅 pricing 同資格，喺今次查閱嘅頁面上面冇列明，報價前要查 [!assume]。間接成本先係大頭：BigQuery 要 Enterprise 或以上 edition，仲有設計同營運 perimeter 嘅人力。',
    en: "Cloud KMS bills by number of key versions and cryptographic operations with no minimum [!fact] (exact unit prices were not verified in this pass). Pricing and eligibility for VPC Service Controls and Access Transparency were not stated on the pages checked, so confirm before quoting [!assume]. The indirect costs are the larger part: BigQuery must be Enterprise edition or above, plus the people who design and run the perimeter.",
  },
  googleMoney: {
    zh: '呢組產品幾乎唔係收入來源，而係**入場券**：冇佢哋，受監管客人嘅核心 data 根本唔會上嚟，後面嘅 BigQuery、AI 消費就係零。第二重效果同上面一樣係 edition 升級（Standard → Enterprise／Enterprise Plus）[!fact]。所以 Google 嘅賬係：security 功能嘅價值 = 佢解鎖嘅 workload 嘅消費 [!assume]。',
    en: "This group is barely a revenue line; it is the **entry ticket**. Without it a regulated customer's core data never arrives and the BigQuery and AI consumption behind it is zero. The second effect, as above, is edition uplift (Standard → Enterprise or Enterprise Plus) [!fact]. Google's arithmetic is that the value of a security feature equals the consumption of the workloads it unlocks [!assume].",
  },
  partnerMoney: {
    zh: '呢度係 partner 一個實在嘅收入池 [!conv]：\n\n- **Landing zone／cloud foundation**：organization 結構、network、perimeter、key 層級、logging，通常 6–12 週 fixed-price，係幾乎每個企業客人嘅第一個項目；Google 公開提過 partner 資金會 funding cloud foundation 類服務 [!fact]（金額唔公開）。\n- **compliance 評估同監管對照文件**：將 HKMA、MAS 等要求逐條對應到控制措施，幫客人準備俾 regulator 嘅文件。\n- **EKM 整合**：同第三方 key 管理 vendor 一齊實施。\n- **Managed security／platform 營運**：perimeter 例外處理、key 輪換、access 覆核、audit log 監察，按月收費。\n\nPerimeter 設計錯會整壞 pipeline，所以有經驗嘅 partner 喺呢度有 pricing 能力。',
    en: "This is a solid revenue pool for partners [!conv]:\n\n- **Landing zone / cloud foundation**: organization structure, networking, perimeters, key hierarchy, logging; typically 6–12 weeks fixed-price and the first project at almost every enterprise customer. Google has said publicly that partner funds cover cloud-foundation services [!fact] (amounts not public).\n- **Compliance assessments and regulatory mapping**: mapping HKMA, MAS and similar requirements line by line to controls and preparing the customer's regulator submission.\n- **EKM integration**: implemented together with a third-party key-management vendor.\n- **Managed security and platform operations**: perimeter exceptions, key rotation, access reviews, audit-log monitoring, billed monthly.\n\nA badly designed perimeter breaks pipelines, so experienced partners have pricing power here.",
  },
  pitch: {
    cfo: { zh: '呢筆唔係功能開支，係解鎖：冇呢幾層，最有價值嘅 data 上唔到雲，成個 platform 嘅回報就打折。亦都係將「一次外洩事故」嘅尾部風險變成可以 audit 嘅控制。', en: 'This is not a feature cost, it is an unlock: without these layers the most valuable data cannot move and the return on the whole platform is discounted. It also turns the tail risk of a breach into controls that can be audited.' },
    cto: { zh: '就算憑證被偷，喺 perimeter 外面都用唔到；就算有人有讀 permission，都抄唔出去。key 由你控制，可以放喺 Google 以外，每次使用都有原因紀錄。我會建議 landing zone 階段就做，唔好後補。', en: 'A stolen credential is useless outside the perimeter, and someone with read access still cannot copy data out. You control the keys, they can sit outside Google, and every use carries a recorded reason. I would do this at the landing-zone stage, not as a retrofit.' },
    cdo: { zh: '你可以攞住具體控制措施去同 regulator 同風險委員會傾：data 喺邊、鎖匙喺邊個手、vendor access 有紀錄。敏感 data 域因此可以納入 platform，而唔係永遠留喺舊系統。', en: 'You can go to the regulator and the risk committee with concrete controls: where the data is, who holds the keys, and a record of provider access. That is what lets sensitive data domains join the platform instead of staying on legacy systems forever.' },
  },
  interviewQs: [
    {
      q: { zh: 'IAM 已經有，點解仲要 VPC Service Controls？', en: 'IAM is already there. Why VPC Service Controls as well?' },
      a: { zh: 'IAM 係以 identity 為本：憑證啱就放行，唔理 request 由邊度嚟、data 去邊度。VPC-SC 係以環境為本：就算 identity 啱，request 唔係嚟自 authorization network、或者目的地喺 perimeter 外面，都擋。佢針對 IAM 處理唔到嘅三件事：被盜憑證、內部人外洩、IAM 設錯令 data 公開 [!fact]。', en: "IAM is identity-based: a valid credential passes regardless of where the request comes from or where the data is going. VPC-SC is context-based: even with the right identity, a request from an unauthorised network or to a destination outside the perimeter is blocked. It covers three things IAM cannot: stolen credentials, insider exfiltration, and data exposed by a misconfigured IAM policy [!fact]." },
    },
    {
      q: { zh: '預設 encryption、CMEK、EKM 三者有咩分別？', en: 'What separates default encryption, CMEK and EKM?' },
      a: { zh: '分別在於「key 由邊個控制、放喺邊」。預設：Google 擁有同管理 key，你睇唔到亦管唔到。CMEK：key 喺 Google 嘅 Cloud KMS 入面，但由你擁有同控制生命週期。EKM：key 喺 Google 以外，Google 每次要用都要向外部系統 request，配合 Key Access Justifications 可以按原因拒絕。控制力越高，營運責任同故障風險亦越高：外部 key 系統停咗，你嘅 data 就用唔到。', en: "The difference is who controls the key and where it lives. Default: Google owns and manages the keys and you can neither see nor manage them. CMEK: keys sit in Google's Cloud KMS but you own them and control the lifecycle. EKM: keys sit outside Google, Google must request each use from the external system, and with Key Access Justifications you can deny by reason. More control means more operational responsibility and failure risk: if the external key system is down, your data is unusable." },
    },
    {
      q: { zh: '客人問：「Google 會唔會將我嘅 data 交俾外國政府？」你點答？', en: 'A customer asks: "Will Google hand my data to a foreign government?" How do you answer?' },
      a: { zh: '唔好扮律師、亦唔好保證。講三層事實：(1) 透明度：Access Transparency 記錄 Google 人員嘅 access，Access Approval 可以要求事前批准；(2) 技術控制：用 EKM + Key Access Justifications，key 喺你手，冇你放行就解唔到密；(3) 如果仍然唔夠，就係 sovereignty 雲嘅層級問題（Data Boundary → Dedicated → air-gapped）。然後建議同客人嘅法律同 compliance 團隊一齊睇 contract 條款。', en: "Do not play lawyer and do not give guarantees. State three layers of fact: (1) transparency: Access Transparency logs Google personnel access and Access Approval can require prior consent; (2) technical control: with EKM and Key Access Justifications the keys are in your hands and nothing decrypts without your release; (3) if that is still not enough, it becomes a sovereign-tier question (Data Boundary → Dedicated → air-gapped). Then suggest reviewing the contract terms with the customer's legal and compliance teams." },
    },
    {
      q: { zh: 'VPC-SC 實施上最常見嘅問題係咩？', en: 'What is the most common problem when implementing VPC-SC?' },
      a: { zh: '太遲做同太快強制執行。Perimeter 一開，所有跨邊界嘅合法 traffic （第三方 SaaS、CI/CD、另一個 project 嘅 pipeline、analyst 喺屋企）都會即刻斷。正確做法係先用 dry-run 模式收集違規紀錄，逐條決定係加 ingress／egress rule 定係改 architecture，然後先 enforce [!fact]。呢個過程就係 partner 嘅價值。', en: "Doing it too late and enforcing too fast. The moment a perimeter is on, every legitimate cross-boundary flow (third-party SaaS, CI/CD, another project's pipeline, analysts at home) breaks. The right way is dry-run mode first: collect violation logs, decide rule by rule whether to add an ingress or egress rule or change the architecture, and only then enforce [!fact]. That process is where a partner earns its fee." },
    },
  ],
  sources: [SRC.vpcsc, SRC.cmek, SRC.sov, SRC.axt, SRC.bqEd, SRC.psf],
};

const sovereign: Product = {
  id: 'sovereign-cloud',
  name: 'Sovereign cloud: Assured Workloads, Data Boundary, Dedicated, Distributed Cloud',
  category: { zh: 'Data sovereignty 與 compliance 環境', en: 'Data sovereignty and compliant environments' },
  tagline: { zh: '三個層級，一級比一級隔離、一級比一級貴同慢：公有雲加邊界 → partner 營運嘅專屬雲 → 放入客人機房、可以斷網。', en: 'Three tiers, each more isolated, more expensive and slower-moving than the last: public cloud with a boundary → partner-operated dedicated cloud → in the customer’s data centre, disconnectable.' },
  problem: {
    zh: '「sovereignty」其實係三個唔同嘅要求，客人經常混埋講：**data sovereignty**（data 喺邊、邊個攞到 key）、**營運 sovereignty**（邊個國籍、喺邊度嘅人可以營運同支援）、**軟件 sovereignty**（vendor 斷供或者被制裁時仲行唔行到）。銀行、政府、國防、關鍵基建對呢三樣嘅要求唔同，一個公有雲 region 答唔晒。',
    en: "Sovereignty is really three different demands that customers often blur together: **data sovereignty** (where the data is and who can get the keys), **operational sovereignty** (which people, of what nationality and location, may operate and support it) and **software sovereignty** (whether it keeps running if the provider is cut off or sanctioned). Banks, governments, defence and critical infrastructure weigh these differently, and a single public-cloud region cannot answer all three.",
  },
  before: {
    zh: '[!conv] 兩個極端：留喺自己機房（security 團隊安心，但冇雲嘅彈性同 AI 能力），或者用本地 vendor 嘅私有雲（符合本地法規，但服務少、創新慢）。好多 APAC 銀行嘅「核心 data 唔上雲」policy 就係咁嚟。',
    en: "[!conv] Two extremes: stay in your own data centre (the security team is comfortable, but there is no cloud elasticity or AI capability), or use a local provider's private cloud (locally compliant, but few services and slow innovation). Many APAC banks' core-data-stays-off-cloud policies come from here.",
  },
  how: {
    zh: 'Google 嘅 sovereignty 雲組合有三層 [!fact]：\n\n1. **Google Cloud Data Boundary**（公有雲）：用軟件定義嘅駐留同 access control，涵蓋「超過 25 個」地區同監管邊界；配合 EKM、Key Access Justifications 同區內 ML 處理。落地工具係 **[[assured-workloads|Assured Workloads]]**：一個強制執行駐留、人員同 key 控制嘅 folder。region data boundary 包括澳洲、香港、印度、印尼、日本、新加坡、南韓、台灣、歐盟、沙特；另有 FedRAMP、IL、CJIS、ITAR、HIPAA 等監管套件。\n2. **Google Cloud Dedicated**（partner 營運）：隔離嘅 infrastructure，由本地 partner 按本地法律營運，設計上可以斷開連線運行最多 12 個月。例子係法國 **S3NS**（Thales）營運嘅 PREMI3NS，已取得 SecNumCloud 3.2 資格，正 scaling 去德國。\n3. **Google Distributed Cloud**（放入客人機房，包括 air-gapped）：Google 嘅軟件棧喺客人自己嘅邊界入面運行，air-gapped 模式下都有 Gemini 同企業搜尋。\n\n要老實講嘅 trade-off：越隔離，可用嘅服務越少、新功能越遲到、單位成本越高 [!assume]。大部分 APAC 金融客人嘅答案係第一層。',
    en: "Google's sovereign portfolio has three tiers [!fact]:\n\n1. **Google Cloud Data Boundary** (public cloud): software-defined residency and access controls across more than 25 regional and regulatory boundaries, with EKM, Key Access Justifications and in-region ML processing. The delivery tool is **Assured Workloads**: a folder with enforced residency, personnel and key controls. Regional data boundaries include Australia, Hong Kong, India, Indonesia, Japan, Singapore, South Korea, Taiwan, the EU and KSA; regulatory packages include FedRAMP, IL, CJIS, ITAR and HIPAA.\n2. **Google Cloud Dedicated** (partner-operated): isolated infrastructure run by a local partner under local law, designed to run disconnected for up to 12 months. The example is PREMI3NS operated by **S3NS** (Thales) in France, SecNumCloud 3.2 qualified and being extended to Germany.\n3. **Google Distributed Cloud** (in the customer's data centre, including air-gapped): Google's software stack inside the customer's own perimeter, with Gemini and enterprise search available even air-gapped.\n\nThe trade-off to state honestly: the more isolated the tier, the fewer services, the later new features arrive and the higher the unit cost [!assume]. For most APAC financial customers the answer is tier one.",
  },
  where: {
    zh: '佢唔係 data 流入面嘅一個組件，而係成個 platform「放喺邊、由邊個營運」嘅決定，喺 landing zone 之前就要定。Assured Workloads 係一個 folder：之後所有 project（BigQuery、Dataflow、AI）都繼承佢嘅限制。',
    en: "It is not a component in the data flow but the decision about where the whole platform sits and who operates it, taken before the landing zone. Assured Workloads is a folder: every project created under it (BigQuery, Dataflow, AI) inherits its constraints.",
  },
  useWhen: [
    { zh: '監管或者 policy 要求 data 同處理留喺指定地區，而且要可以證明：Assured Workloads 嘅 region data boundary。', en: 'Regulation or policy requires data and processing to stay in a named region, provably: an Assured Workloads regional data boundary.' },
    { zh: '要限制 vendor 支援人員嘅位置或 identity，或者要客人控制 key 同 access 理由。', en: 'Provider support personnel must be restricted by location or status, or the customer must control keys and access justifications.' },
    { zh: '政府、國防或者關鍵基建，法規要求本地實體營運：Dedicated（視乎該市場有冇）。', en: 'Government, defence or critical infrastructure where the law requires a local operating entity: Dedicated (where it exists in that market).' },
    { zh: '完全唔可以連公網嘅環境：Distributed Cloud air-gapped。', en: 'Environments that must never connect to the public internet: Distributed Cloud air-gapped.' },
  ],
  notWhen: [
    { zh: '實際要求只係「data 留喺香港／新加坡」：揀 region 加 organization policy 加 CMEK 往往已經夠，唔使更高層級。', en: 'The actual requirement is only that data stays in Hong Kong or Singapore: region choice plus organization policy plus CMEK is often enough, with no higher tier.' },
    { zh: '用緊 BigQuery Standard 或 Enterprise edition：Assured Workloads 要 Enterprise Plus 或 on-demand [!fact]。', en: 'You are on BigQuery Standard or Enterprise edition: Assured Workloads requires Enterprise Plus or on-demand [!fact].' },
    { zh: '客人想要最新 AI 功能第一日就用到：受限環境嘅服務清單同功能會滯後，要逐項核實 [!assume]。', en: 'The customer wants the newest AI features on day one: service lists and features lag in restricted environments and must be checked item by item [!assume].' },
    { zh: '假設 APAC 有 Google Cloud Dedicated：今次研究只見到法國同德國，唔好向客人承諾 [!assume]。', en: 'You assume Google Cloud Dedicated exists in APAC: this research found France and Germany only, so do not promise it to a customer [!assume].' },
  ],
  alternatives: [
    { name: 'AWS', note: { zh: 'AWS 有獨立嘅歐洲 sovereignty 雲同 Dedicated Local Zones、Outposts 呢類選項 [!conv]（未喺今次研究核實細節）。', en: 'AWS offers a separate European sovereign cloud plus options such as Dedicated Local Zones and Outposts [!conv] (details not verified in this research).' } },
    { name: 'Microsoft', note: { zh: 'Microsoft Sovereign Cloud 系列同 Azure Local；喺政府同已有 Microsoft contract 嘅客人度好強 [!conv]。', en: 'The Microsoft Sovereign Cloud family and Azure Local; strong with governments and customers already under Microsoft agreements [!conv].' } },
    { name: 'Oracle', note: { zh: 'Dedicated Region／Cloud@Customer：將成個 region 放入客人機房，係 Oracle database 大戶常見嘅選擇 [!conv]。', en: 'Dedicated Region and Cloud@Customer place a whole region in the customer’s data centre, a common choice for heavy Oracle database users [!conv].' } },
    { name: 'Local cloud / stay on-prem', note: { zh: '某啲市場嘅法規實際上只接受本地 vendor；呢個時候誠實嘅答案係混合 architecture，而唔係硬推公有雲。', en: 'In some markets the rules in practice accept only local providers; the honest answer then is a hybrid architecture, not forcing public cloud.' } },
  ],
  pricing: {
    zh: 'Assured Workloads 嘅價錢喺今次查閱嘅頁面冇列出；Dedicated 同 Distributed Cloud 係 contract 報價 [!assume]。可以肯定嘅間接成本：BigQuery 要 **Enterprise Plus（$0.10/slot-小時）** 或 on-demand [!fact]，即係比 Standard 貴 150%。',
    en: "Assured Workloads pricing was not on the pages checked; Dedicated and Distributed Cloud are contract-quoted [!assume]. The indirect cost that is certain: BigQuery must be **Enterprise Plus ($0.10 per slot-hour)** or on-demand [!fact], which is 150% above Standard.",
  },
  googleMoney: {
    zh: '三條線：(1) 第一層令受監管 workload 可以用公有雲，直接變成最高 edition 嘅消費；(2) 第二、三層係大額、長年期嘅 contract，通常連硬件同 partner 營運 [!assume]；(3) 策略上，sovereignty 能力係政府同國家級項目嘅入場資格，冇就連投標都唔得。',
    en: "Three lines: (1) tier one makes regulated workloads possible on public cloud, which lands as consumption on the highest edition; (2) tiers two and three are large, long-dated contracts, usually including hardware and partner operations [!assume]; (3) strategically, sovereign capability is the qualifying condition for government and national-scale programmes: without it you cannot even bid.",
  },
  partnerMoney: {
    zh: 'Sovereignty 係少數「partner 係必需品而唔係可選」嘅領域 [!conv]：\n\n- **營運者角色**：Dedicated 模式本身就係由本地 partner 營運（例如 S3NS）；Google 2026 年 4 月嘅 partner 文章亦點名 Kyndryl 嘅 Google Distributed Cloud 服務 [!fact]。\n- **sovereignty／compliance 評估**：判斷客人每個 workload 需要邊一層，通常係 4–8 週 consultant 項目，亦係進入帳戶嘅入口。\n- **Assured Workloads landing zone** 同監管文件。\n- **Air-gapped 環境嘅建設同長期營運**：硬件、安裝、已審查人員，contract 以年計。\n\n對 partner manager 嘅含義：喺政府同銀行嘅 pursuit，要盡早拉一個有本地牌照、已審查人員同監管關係嘅 partner 入局。',
    en: "Sovereignty is one of the few areas where a partner is required, not optional [!conv]:\n\n- **The operator role**: the Dedicated model is by design run by a local partner (S3NS, for example), and Google's April 2026 partner post names Kyndryl's Google Distributed Cloud services [!fact].\n- **Sovereignty and compliance assessments**: deciding which tier each workload needs, usually a 4–8 week consulting engagement and a way into the account.\n- **Assured Workloads landing zones** and regulatory documentation.\n- **Building and running air-gapped environments**: hardware, installation, cleared personnel, contracts measured in years.\n\nFor a partner manager: in government and banking pursuits, bring in a partner with local licences, cleared staff and regulator relationships early.",
  },
  pitch: {
    cfo: { zh: '唔好為所有 data 買最高層級。按 workload 分級：大部分用公有雲加邊界，只有真正需要嘅先用專屬或者 air-gapped，成本先控制到。', en: 'Do not buy the top tier for all data. Tier by workload: most on public cloud with a boundary, and only what truly needs it on dedicated or air-gapped. That is how the cost stays under control.' },
    cto: { zh: '三層用同一套 Google 技術同 API，所以唔使為 sovereignty 要求而維護兩套完全唔同嘅 platform。但要逐項核實受限環境入面有邊啲服務同版本。', en: 'All three tiers run the same Google technology and APIs, so sovereignty does not force you to maintain two unrelated platforms. But check service by service what is available, and at what version, in the restricted environments.' },
    cdo: { zh: '將「監管唔俾」變成具體問題：邊類 data、邊條規定、需要邊個控制。好多以為上唔到雲嘅 data 域，其實第一層已經答到。', en: 'Turn "the regulator will not allow it" into specific questions: which data, which rule, which control. Many data domains assumed to be off-limits are in fact answered by tier one.' },
  },
  interviewQs: [
    {
      q: { zh: 'Data residency （residency）同 data sovereignty （sovereignty）有咩分別？', en: 'What is the difference between data residency and data sovereignty?' },
      a: { zh: 'Residency 係地理：data storage 同處理喺邊個地區。Sovereignty 係管轄同控制：邊個國家嘅法律適用、邊個可以強制取得 data、邊個營運、key 喺邊個手。data 可以喺香港 region（符合 residency），但如果 key 同營運人員都喺境外，某啲 regulator 仍然會認為 sovereignty 不足。所以要分開問：位置、key、人員、法律實體。', en: "Residency is geography: the region where data is stored and processed. Sovereignty is jurisdiction and control: whose law applies, who can compel access, who operates, who holds the keys. Data can sit in the Hong Kong region (residency satisfied) while keys and operators are offshore, and some regulators will still call that insufficient sovereignty. So ask separately about location, keys, personnel and legal entity." },
    },
    {
      q: { zh: '一間香港銀行話「我哋嘅客戶 data 唔可以上公有雲」，你點回應？', en: 'A Hong Kong bank says "our customer data cannot go on public cloud". How do you respond?' },
      a: { zh: '先問係邊一條：監管規定、內部 policy、定係風險委員會嘅舒適度。APAC 嘅金融 regulator 一般唔係禁止公有雲，而係要求風險評估、通知或批准、audit 同 access 權、退出計劃 [!conv]。然後將佢哋嘅具體憂慮對返控制措施：位置（香港 region + Assured Workloads）、key （CMEK／EKM）、vendor access （Access Transparency／Approval）、外洩（VPC-SC）。最後建議搵一個熟悉 HKMA 要求嘅 partner 做評估，唔好自己代 regulator 作答。', en: "First ask which it is: a regulatory rule, an internal policy, or the comfort level of the risk committee. APAC financial regulators generally do not ban public cloud; they require risk assessment, notification or approval, audit and access rights, and an exit plan [!conv]. Then map each concrete concern to a control: location (Hong Kong region + Assured Workloads), keys (CMEK or EKM), provider access (Access Transparency and Approval), exfiltration (VPC-SC). Finally propose an assessment by a partner who knows HKMA expectations, and do not answer on the regulator's behalf." },
    },
    {
      q: { zh: '三個層級之間點揀？', en: 'How do you choose between the three tiers?' },
      a: { zh: '由最輕嗰層開始，逐條要求推上去。只需要駐留、key 同 access control → Data Boundary／Assured Workloads。法規要求由本地實體營運、唔受外國法律管轄 → Dedicated（要該市場有）。唔可以有任何對外連線，或者要喺自己設施入面 → Distributed Cloud air-gapped。每上一層都要同客人講清楚服務範圍、功能滯後同成本嘅代價。', en: "Start at the lightest tier and let each requirement push you up. Residency, keys and access control only → Data Boundary with Assured Workloads. The law demands a local operating entity outside foreign jurisdiction → Dedicated (where that market has it). No external connectivity at all, or it must sit in your own facility → Distributed Cloud air-gapped. With each step up, spell out the price in service coverage, feature lag and cost." },
    },
  ],
  sources: [SRC.sov, SRC.aw, SRC.axt, SRC.bqEd, SRC.eco],
};

/* ------------------------------------------------------------------ */

export const chapter: Chapter = {
  id: 'products/security',
  title: { zh: 'Data governance 與 security 產品', en: 'Data governance and security products' },
  summary: {
    zh: '將 Module 1 嘅 governance 同 sovereignty 概念對返落產品：邊個見到乜（IAM 同細 granularity permission）、敏感 data 喺邊（Sensitive Data Protection）、走唔走得出去同鎖匙喺邊個手（VPC-SC、KMS）、放喺邊同邊個營運（sovereignty 雲）。同埋點解呢啲決定一單 deal 嘅生死。',
    en: 'Maps the governance and sovereignty concepts from Module 1 onto products: who sees what (IAM and fine-grained controls), where the sensitive data is (Sensitive Data Protection), whether it can leave and who holds the keys (VPC-SC, KMS), and where it sits and who operates it (sovereign cloud). And why these decide whether a deal lives or dies.',
  },
  minutes: 25,
  outcomes: [
    { zh: '用六層「縱深防禦」講得出每個產品擋邊一種風險、擋唔到邊一種。', en: 'Use six layers of defence in depth to say which risk each product stops and which it does not.' },
    { zh: '將監管式要求（駐留、key、營運者 access、audit、PII 最小化、刪除權）對應到具體產品。', en: 'Map regulator-style requirements (residency, keys, operator access, audit, PII minimisation, erasure) to specific products.' },
    { zh: '解釋 Google sovereignty 雲三個層級同各自嘅代價。', en: 'Explain the three tiers of Google’s sovereign portfolio and what each costs you.' },
    { zh: '講得出點解 security 異議會喺 Stage 1–2 拖死 deal，同埋 compliance 工作點樣變成 partner 收入。', en: 'Explain why security objections stall deals at Stage 1–2 and how compliance work becomes partner revenue.' },
  ],
  blocks: [
    {
      t: 'p',
      body: {
        zh: 'Module 1 已經講過 catalog、lineage、governance 同 sovereignty 係乜。呢一章只做對應：每一個「regulator 或者 CISO 會問嘅問題」由邊個 Google Cloud 產品回答。記住一個原則：**冇一個產品可以單獨答晒**；每一層擋一種風險，漏咗一層就有一種攻擊過到。',
        en: 'Module 1 covered what catalogs, lineage, governance and sovereignty are. This chapter only maps: which Google Cloud product answers each question a regulator or CISO will ask. One principle to keep: **no single product answers everything**; each layer stops one kind of risk, and a missing layer lets one kind of attack through.',
      },
    },
    {
      t: 'callout', kind: 'key', title: { zh: '點解 partner manager 要識呢章', en: 'Why a partner manager needs this chapter' },
      body: {
        zh: '- **security 同 sovereignty 異議係 deal 殺手**：佢哋通常喺早期（Stage 1–2）出現，由唔喺 sales 對話入面嘅人提出（CISO、compliance、風險委員會）。答唔到，deal 唔會輸俾 competitor，而係無限期「等 compliance」[!conv]。\n- **最有價值嘅 data 最受監管**：客戶、transaction、健康 data 唔上得嚟，platform 就只剩低邊緣 workload，消費細、AI 用例弱 [!assume]。\n- **compliance 工作本身係 partner 收入池**：評估、landing zone、監管對照文件、managed security，全部係服務收入，而且係進入帳戶嘅第一張 SOW [!conv]。\n- **Edition 升級**：呢章大部分控制要 BigQuery Enterprise 或 Enterprise Plus [!fact]。',
        en: "- **Security and sovereignty objections kill deals**: they tend to surface early (Stage 1–2) and come from people outside the sales conversation (the CISO, compliance, the risk committee). Left unanswered, the deal is not lost to a competitor; it waits on compliance indefinitely [!conv].\n- **The most valuable data is the most regulated**: if customer, transaction and health data cannot move, the platform is left with edge workloads, small consumption and weak AI use cases [!assume].\n- **Compliance work is itself a partner revenue pool**: assessments, landing zones, regulatory mapping and managed security are all services revenue and often the first SOW in the account [!conv].\n- **Edition uplift**: most controls in this chapter need BigQuery Enterprise or Enterprise Plus [!fact].",
      },
    },
    {
      t: 'flow',
      d: {
        title: { zh: '圍住一張 BigQuery 表嘅縱深防禦', en: 'Defence in depth around one BigQuery table' },
        cols: [
          { label: { zh: '1 identity', en: '1 Identity' }, nodes: [
            { id: 'req', label: { zh: 'Request', en: 'Request' }, sub: { zh: '人 · service account · agent', en: 'user · service account · agent' }, kind: 'source', note: { zh: '任何要讀 data 嘅主體：analyst、pipeline 嘅 service account、AI agent。', en: 'Any principal asking for data: an analyst, a pipeline service account, an AI agent.' } },
            { id: 'iam', label: 'IAM', sub: { zh: '邊個可以做乜', en: 'who may do what' }, kind: 'gov', note: { zh: 'Identity 同角色，由 organization 向下繼承。擋：冇 permission 嘅人。擋唔到：攞住有效憑證嘅攻擊者。', en: 'Identities and roles inherited down from the organization. Stops: people without permission. Does not stop: an attacker holding a valid credential.' } },
          ] },
          { label: { zh: '2 network 邊界', en: '2 Perimeter' }, nodes: [
            { id: 'vpc', label: 'VPC Service Controls', sub: { zh: '由邊度嚟、去邊度', en: 'from where, to where' }, kind: 'gov', note: { zh: '睇 request 嘅環境：來源 network、目的地 project。擋：perimeter 外面用被盜憑證；將 data 抄去外面。擋唔到：perimeter 入面嘅合法讀取。', en: 'Looks at context: source network, destination project. Stops: stolen credentials used from outside; copies to resources outside. Does not stop: legitimate reads inside the perimeter.' } },
          ] },
          { label: { zh: '3 encryption／key', en: '3 Keys' }, nodes: [
            { id: 'kms', label: 'CMEK / EKM', sub: 'Cloud KMS', kind: 'gov', note: { zh: '客人控制 key 嘅位置同生命週期；EKM + Key Access Justifications 可以按原因拒絕。針對：vendor access、退出時嘅 crypto-shredding。擋唔到：有 IAM permission 嘅 user。', en: 'The customer controls key location and lifecycle; EKM with Key Access Justifications can deny by reason. Aimed at: provider access, and crypto-shredding on exit. Does not stop: a user with IAM access.' } },
          ] },
          { label: { zh: '4 細 granularity permission', en: '4 Fine-grained' }, nodes: [
            { id: 'row', label: { zh: 'Row policy', en: 'Row policy' }, sub: { zh: '見到邊啲行', en: 'which rows' }, kind: 'gov', note: { zh: 'Row access policy：按群組 filter 行（例如地區）。', en: 'Row access policies filter rows by group (by region, for example).' } },
            { id: 'col', label: 'Policy tags', sub: { zh: '見到邊啲欄', en: 'which columns' }, kind: 'gov', note: { zh: 'Column-level security：冇 Fine-Grained Reader 就讀唔到貼咗 tag 嘅欄。', en: 'Column-level security: without Fine-Grained Reader, tagged columns cannot be read.' } },
          ] },
          { label: { zh: '5 masking', en: '5 Masking' }, nodes: [
            { id: 'mask', label: { zh: 'Data masking', en: 'Data masking' }, sub: 'null · hash · default', kind: 'gov', note: { zh: 'Masked Reader 嘅 query 照跑，但敏感欄變成 masking 值。', en: 'A Masked Reader’s query runs, but sensitive columns return masked values.' } },
            { id: 'tbl', label: { zh: 'BigQuery 表', en: 'BigQuery table' }, sub: 'bank.customers', kind: 'analytics', note: { zh: '被保護嘅資產 [!illus]。', en: 'The asset being protected [!illus].' } },
          ] },
          { label: { zh: '6 audit', en: '6 Audit' }, nodes: [
            { id: 'aud', label: 'Cloud Audit Logs', sub: { zh: '邊個做過乜', en: 'who did what' }, kind: 'gov', note: { zh: '記錄管理操作同 data access。唔擋任何嘢，但令事後追查同阻嚇成為可能。', en: 'Records admin operations and data access. It blocks nothing, but it makes investigation and deterrence possible.' } },
            { id: 'axt', label: 'Access Transparency', sub: { zh: 'Google 員工 access', en: 'Google staff access' }, kind: 'gov', note: { zh: 'Vendor 人員 access 你內容嘅紀錄；Access Approval 可以要求事前批准。', en: 'A record of provider personnel accessing your content; Access Approval can require prior consent.' } },
          ] },
        ],
        edges: [
          { from: 'req', to: 'iam' },
          { from: 'iam', to: 'vpc', animated: true },
          { from: 'vpc', to: 'kms', animated: true },
          { from: 'kms', to: 'row', animated: true },
          { from: 'kms', to: 'col', animated: true },
          { from: 'row', to: 'mask', animated: true },
          { from: 'col', to: 'mask', animated: true },
          { from: 'mask', to: 'tbl' },
          { from: 'tbl', to: 'aud', dashed: true, label: { zh: '記錄', en: 'logged' } },
          { from: 'kms', to: 'axt', dashed: true },
        ],
        caption: {
          zh: '由左到右係一個 request 要過嘅關卡。呢個係教學用嘅邏輯次序，唔係 Google 內部嘅實際執行次序 [!illus]。重點係每一層答嘅問題都唔同。',
          en: 'Left to right are the gates one request must pass. This is a logical teaching order, not Google’s actual internal evaluation order [!illus]. The point is that each layer answers a different question.',
        },
      },
    },
    {
      t: 'widget', id: 'products/perimeter',
      title: { zh: '互動：開關每一層，試四種攻擊', en: 'Interactive: toggle each layer, try four attacks' },
      caption: { zh: '閂咗某一層之後，睇吓邊一種攻擊會過到。結果係根據各產品文件所講嘅作用範圍而寫嘅規則，唔係真實滲透測試 [!illus]。', en: 'Switch a layer off and see which attack gets through. Outcomes are rules written from each product’s documented scope, not a real penetration test [!illus].' },
    },

    { t: 'h', id: 'who-sees-what', text: { zh: '邊個見到乜', en: 'Who sees what' } },
    { t: 'callout', kind: 'bridge', body: { zh: '你寫多租戶 SaaS 嗰陣，每條 query 都要加 `WHERE tenant_id = ?`，或者用 Postgres 嘅 row-level security 交俾 database 強制執行。BigQuery 嘅 row access policy 就係後者；policy tag 就好似喺 schema 上面標明「呢欄係 PII」，然後由 database 而唔係應用去決定邊個攞到原值。', en: 'When you build multi-tenant SaaS, every query carries `WHERE tenant_id = ?`, or you let Postgres row-level security enforce it in the database. BigQuery row access policies are the latter; a policy tag is like marking a column as PII in the schema and letting the database, not the application, decide who gets the raw value.' } },
    { t: 'product', p: iamData },
    { t: 'product', p: sdp },

    { t: 'h', id: 'boundary-keys', text: { zh: '走唔走得出去、鎖匙喺邊個手', en: 'Can it leave, and who holds the keys' } },
    { t: 'product', p: vpcKms },

    { t: 'h', id: 'sovereignty', text: { zh: '放喺邊、邊個營運', en: 'Where it sits and who operates it' } },
    { t: 'product', p: sovereign },

    { t: 'h', id: 'rest', text: { zh: '其餘你要認得嘅名', en: 'The other names you should recognise' } },
    {
      t: 'cards', cols: 3,
      items: [
        { kind: 'gov', tag: { zh: 'Governance 平面', en: 'Governance plane' }, title: 'Knowledge Catalog', body: { zh: '前稱 Dataplex Universal Catalog。搵 data、column 級 lineage、data quality scan、business glossary、data product。API 同 IAM role 仍然叫 `dataplex` [!fact]。詳細喺「analytics platform」一章。', en: 'Formerly Dataplex Universal Catalog. Discovery, column-level lineage, data-quality scans, business glossary, data products. The API and IAM roles are still called `dataplex` [!fact]. Covered in detail in the analytics chapter.' } },
        { kind: 'gov', tag: { zh: 'Audit', en: 'Audit' }, title: 'Cloud Audit Logs', body: { zh: '記錄邊個喺幾時對邊個資源做過乜。VPC Service Controls 嘅違規都係經佢睇 [!fact]。將 log 匯出去 BigQuery 就可以用 SQL 做 access 分析。', en: 'Records who did what to which resource and when. VPC Service Controls violations are viewed through it too [!fact]. Export the logs to BigQuery and access analysis becomes SQL.' } },
        { kind: 'gov', tag: { zh: 'Vendor access', en: 'Provider access' }, title: 'Access Transparency / Access Approval', body: { zh: '前者係 Google 人員 access 紀錄（邊個、喺邊、點解），後者係事前批准 [!fact]。適用條件呢次冇核實 [!assume]。', en: 'The former is a log of Google personnel access (who, where, why); the latter is prior approval [!fact]. Eligibility conditions were not verified in this pass [!assume].' } },
        { kind: 'gov', tag: { zh: 'Key', en: 'Keys' }, title: 'Cloud KMS Autokey', body: { zh: '建立資源時自動開 key 同 authorization，令 CMEK 唔使靠人手，減少配置錯誤 [!fact]。', en: 'Creates keys and grants on demand as resources are created, taking the manual work and misconfiguration out of CMEK [!fact].' } },
        { kind: 'gov', tag: { zh: 'Security 共享', en: 'Safe sharing' }, title: { zh: 'BigQuery sharing 同 data clean room', en: 'BigQuery sharing and data clean rooms' }, body: { zh: '前稱 Analytics Hub。zero-copy 分享 dataset，有 data egress control；clean room 令兩間公司可以聯合分析而唔交換原始行 [!fact]。', en: 'Formerly Analytics Hub. Zero-copy dataset sharing with data egress controls; clean rooms let two companies analyse jointly without exchanging raw rows [!fact].' } },
        { kind: 'gov', tag: { zh: 'Compliance 環境', en: 'Compliant environment' }, title: 'Assured Workloads', body: { zh: '一個強制執行駐留、人員同 key 控制嘅 folder；有香港、新加坡、印尼、日本等 region data boundary [!fact]。', en: 'A folder with enforced residency, personnel and key controls, with regional data boundaries for Hong Kong, Singapore, Indonesia, Japan and others [!fact].' } },
      ],
    },

    { t: 'h', id: 'regulator', text: { zh: '監管要求 → 產品', en: 'Regulator requirements → products' } },
    {
      t: 'matrix',
      m: {
        title: { zh: '六條監管式要求，各自由邊個產品回答', en: 'Six regulator-style requirements and the product that answers each' },
        cols: [{ zh: '要求', en: 'Requirement' }, { zh: 'Regulator 實際想知', en: 'What the regulator really wants to know' }, { zh: '主要產品', en: 'Primary products' }, { zh: '老實嘅限制', en: 'Honest limits' }],
        rows: [
          { head: { zh: 'Data residency', en: 'Data residency' }, cells: [
            { zh: 'Data 同處理喺邊個司法管轄區？可唔可以證明？', en: 'In which jurisdiction are the data and its processing, and can you prove it?' },
            { zh: 'Region 選擇（dataset 位置建立後唔改得 [!fact]）；Assured Workloads region data boundary；Google Cloud Data Boundary', en: 'Region choice (a dataset location cannot be changed after creation [!fact]); Assured Workloads regional data boundaries; Google Cloud Data Boundary' },
            { zh: 'Assured Workloads 要 BigQuery Enterprise Plus 或 on-demand [!fact]；受限環境入面唔係所有服務都有 [!assume]。', en: 'Assured Workloads needs BigQuery Enterprise Plus or on-demand [!fact]; not every service is available in restricted environments [!assume].' },
          ] },
          { head: { zh: 'Key 控制', en: 'Key control' }, cells: [
            { zh: '邊個可以解密？客人可唔可以單方面令 data 不可讀？', en: 'Who can decrypt, and can the customer unilaterally make the data unreadable?' },
            { zh: 'Cloud KMS CMEK（Autokey）；Cloud EKM + Key Access Justifications', en: 'Cloud KMS CMEK (Autokey); Cloud EKM + Key Access Justifications' },
            { zh: 'Key 營運責任落喺客人度；遺失 key = 遺失 data。CMEK 唔限制有 permission user 嘅讀取。', en: 'Key operations become the customer’s responsibility; a lost key is lost data. CMEK does not restrict reads by authorised users.' },
          ] },
          { head: { zh: '營運者 access 透明度', en: 'Operator access transparency' }, cells: [
            { zh: '雲 vendor 嘅員工幾時、點解掂過我啲 data？我可唔可以拒絕？', en: 'When and why did provider staff touch my data, and can I refuse?' },
            { zh: 'Access Transparency；Access Approval；Key Access Justifications', en: 'Access Transparency; Access Approval; Key Access Justifications' },
            { zh: '適用服務同資格要逐項核實 [!assume]。', en: 'Covered services and eligibility must be checked item by item [!assume].' },
          ] },
          { head: { zh: 'Audit 軌跡', en: 'Audit trail' }, cells: [
            { zh: '邊個喺幾時讀過或者改過乜？保留幾耐？', en: 'Who read or changed what, when, and how long is it retained?' },
            { zh: 'Cloud Audit Logs；Knowledge Catalog lineage （data 點嚟）', en: 'Cloud Audit Logs; Knowledge Catalog lineage (where data came from)' },
            { zh: 'Log 有保留期同 storage 成本；長期保留要自己匯出。有 log 唔等於有人睇。', en: 'Logs have retention periods and storage cost; long retention means exporting them yourself. Having logs is not the same as someone reading them.' },
          ] },
          { head: { zh: 'PII 最小化', en: 'PII minimisation' }, cells: [
            { zh: '每個人係咪只見到工作需要嘅個人資料？', en: 'Does each person see only the personal data the job requires?' },
            { zh: 'Sensitive Data Protection（發現同去識別化）；policy tag、column-level security、dynamic masking、row-level security', en: 'Sensitive Data Protection (discovery and de-identification); policy tags, column-level security, dynamic masking, row-level security' },
            { zh: '偵測係概率性嘅；細 granularity 控制唔支援 Standard edition [!fact]。', en: 'Detection is probabilistic; fine-grained controls are unavailable on Standard edition [!fact].' },
          ] },
          { head: { zh: '刪除權', en: 'Right to erasure' }, cells: [
            { zh: '當事人要求刪除，你搵唔搵到晒佢嘅 data、刪唔刪得乾淨？', en: 'When a data subject asks for deletion, can you find all their data and remove it completely?' },
            { zh: '**冇單一產品**。組合：SDP discovery + Knowledge Catalog lineage （搵出所有 replica）→ BigQuery DML `DELETE` → 按客戶或 data 域分 key 嘅 CMEK 做 crypto-shredding [!fact]', en: '**No single product.** A combination: SDP discovery + Knowledge Catalog lineage (find every copy) → BigQuery DML `DELETE` → crypto-shredding with CMEK keys split by customer or data domain [!fact]' },
            { zh: '刪除後 data 仲會喺 time travel／fail-safe 同 backup 入面保留一段時間 [!assume]；downstream replica 同匯出檔要另外處理。呢個係流程設計問題，唔係買產品。', en: 'After deletion, data lingers for a period in time travel, fail-safe and backups [!assume]; downstream copies and exports need separate handling. This is process design, not a product purchase.' },
          ] },
        ],
        caption: { zh: '呢個表係將常見監管主題同產品作用範圍配對嘅教學整理，唔係任何 regulator 嘅官方對照表，亦唔係法律意見 [!conv]。', en: 'This table is a teaching synthesis that pairs common regulatory themes with product scope. It is not any regulator’s official mapping and not legal advice [!conv].' },
      },
    },

    { t: 'h', id: 'apac-fsi', text: { zh: 'APAC 金融服務嘅角度', en: 'The APAC financial-services angle' } },
    {
      t: 'p',
      body: {
        zh: '共同點 [!conv]：APAC 嘅金融 regulator 一般**唔係禁止**公有雲，而係要求風險評估、通知或者事前批准、audit 同 access 權、退出計劃，部分市場要求某類 data 喺境內處理。所以對話唔係「可唔可以」，而係「要準備咩證據」。下面每一格係面試夠用嘅一句；未能喺官方頁面核實嘅已經標明。',
        en: 'The common thread [!conv]: APAC financial regulators generally **do not ban** public cloud; they require risk assessment, notification or prior approval, audit and access rights, an exit plan and, in some markets, in-country processing for certain data. So the conversation is not whether, but what evidence to prepare. Each card below is an interview-grade one-liner; anything not verified on an official page is marked.',
      },
    },
    {
      t: 'cards', cols: 2,
      items: [
        { tag: { zh: '香港', en: 'Hong Kong' }, title: 'HKMA', body: { zh: '據二手資料，HKMA 喺 2026 年 1 月 8 日發出新嘅 **Practice Guide on Cloud Adoption**，取代 2022 年嘅雲端指引，涵蓋雲端紀錄管理、韌性設計同退出測試；同 SPM 嘅 SA-2（外判）、OR-2（營運韌性）並行 [!assume]（未喺官方文件核實全文，引用前要查）。Google Cloud 有香港 region 同 Assured Workloads 香港 data boundary [!fact]。', en: 'According to secondary sources, the HKMA issued a new **Practice Guide on Cloud Adoption** on 8 January 2026, superseding its 2022 cloud guidance and covering cloud record management, resilience by design and exit testing, alongside SPM modules SA-2 (Outsourcing) and OR-2 (Operational Resilience) [!assume] (not verified against the full official text; check before citing). Google Cloud has a Hong Kong region and an Assured Workloads Hong Kong data boundary [!fact].' } },
        { tag: { zh: '新加坡', en: 'Singapore' }, title: 'MAS', body: { zh: '**Notice 658**（具約束力嘅要求）同 **Guidelines on Outsourcing (Banks)** 喺 2023 年 12 月 11 日發佈，2024 年 12 月 11 日生效 [!fact]。重點係外判風險管理、audit 權同對服務 vendor 嘅監督。', en: '**Notice 658** (binding requirements) and the **Guidelines on Outsourcing (Banks)** were published on 11 December 2023 and took effect on 11 December 2024 [!fact]. The emphasis is outsourcing risk management, audit rights and oversight of service providers.' } },
        { tag: { zh: '印尼', en: 'Indonesia' }, title: 'OJK / PDP', body: { zh: '據二手資料，POJK 11/2022 要求商業銀行將 data 中心或者處理放喺境外之前要得到 OJK 批准；個人資料保護法（UU 27/2022）嘅實施細則喺 2026 年公佈 [!assume]。實際含義：雅加達 region 同境內處理係常見起點。', en: 'According to secondary sources, POJK 11/2022 requires OJK approval before a commercial bank places a data centre or processing offshore, and the implementing regulation for the PDP Law (UU 27/2022) was promulgated in 2026 [!assume]. In practice the Jakarta region and in-country processing are the usual starting point.' } },
        { tag: { zh: '越南 · 泰國', en: 'Vietnam · Thailand' }, title: { zh: 'Data 法同 BOT', en: 'Data laws and the BOT' }, body: { zh: '據二手資料，越南嘅 data 法同個人資料保護法喺 2025–2026 年生效，跨境傳輸要做影響評估；泰國央行（BOT）有 IT 風險同第三方管理規定，並喺 2025 年發出 AI 風險管理指引 [!assume]。細節變得快，一定要同本地法律 consultant 或者 partner 確認。', en: 'According to secondary sources, Vietnam’s Data Law and Personal Data Protection Law took effect across 2025–2026 with impact assessments for cross-border transfers, and the Bank of Thailand has IT-risk and third-party rules and issued AI risk-management guidelines in 2025 [!assume]. Details move fast; always confirm with local counsel or a partner.' } },
      ],
    },
    {
      t: 'callout', kind: 'warn', title: { zh: '面試時嘅分寸', en: 'Judgement in the interview' },
      body: {
        zh: '唔好講「Google Cloud 符合 HKMA 要求」。compliance 係**受 regulator 自己**嘅責任：雲 vendor 提供控制措施同證明文件，銀行負責風險評估同向 regulator 交代。正確講法係「Google Cloud 提供呢啲控制同文件去支持你哋嘅評估，我哋嘅 partner 可以幫手做對照」。',
        en: 'Do not say "Google Cloud is HKMA compliant". Compliance is the **regulated institution’s own** responsibility: the provider supplies controls and attestations, and the bank owns the risk assessment and the conversation with the regulator. The right phrasing is "Google Cloud provides these controls and documents to support your assessment, and our partners can help with the mapping".',
      },
    },
    { t: 'h', id: 'objection-to-revenue', text: { zh: 'Security 異議點樣變成 partner 收入', en: 'How a security objection becomes partner revenue' } },
    {
      t: 'steps',
      items: [
        { title: { zh: '異議出現', en: 'The objection lands' }, body: { zh: 'CISO 話「客戶 data 唔上得」。唔好同佢辯論；提議一個有範圍、有 delivery 物嘅評估 [!conv]。', en: 'The CISO says customer data cannot move. Do not debate; propose a scoped assessment with deliverables [!conv].' } },
        { title: { zh: '評估（2–6 週）', en: 'Assessment (2–6 weeks)' }, body: { zh: 'Partner 將客人嘅 policy 同監管要求逐條對應控制措施，指出差距。Hyperscaler 有資金 funding 評估、workshop 同 POC，但金額同審批準則唔公開 [!fact]。', en: 'The partner maps the customer’s policies and regulatory requirements to controls line by line and identifies gaps. Hyperscalers fund assessments, workshops and POCs, but amounts and approval criteria are not public [!fact].' } },
        { title: { zh: 'Landing zone（6–12 週）', en: 'Landing zone (6–12 weeks)' }, body: { zh: 'Organization 結構、Assured Workloads folder、perimeter、key 層級、logging。呢個時候 edition 同 committed spend 嘅討論先變得具體。', en: 'Organization structure, the Assured Workloads folder, perimeters, key hierarchy, logging. This is when the edition and commitment discussion becomes concrete.' } },
        { title: { zh: '第一個受監管 workload', en: 'First regulated workload' }, body: { zh: '揀一個有業務價值嘅 data 域 go-live，證明控制有效。之後每個新 data 域都重用同一套 landing zone。', en: 'Bring one data domain with business value into production to prove the controls work. Every later domain reuses the same landing zone.' } },
        { title: { zh: 'Managed security／data ops', en: 'Managed security and data ops' }, body: { zh: 'Access 覆核、perimeter 例外、key 輪換、監管報告變成月費服務。對 SI 嚟講係最穩定嘅收入 [!conv]。', en: 'Access reviews, perimeter exceptions, key rotation and regulatory reporting become a monthly service: the steadiest revenue an SI has [!conv].' } },
      ],
    },
    {
      t: 'say', audience: { zh: '對 CISO', en: 'To a CISO' },
      en: "I won't tell you one product makes this safe. Identity controls who can ask, the service perimeter controls where data can go, your own keys control who can decrypt, and row and column policies control what each person actually sees. Take any one away and I can name the attack that gets through.",
      zh: '我唔會同你講有一個產品就 security。identity 控制邊個可以問，service perimeter 控制 data 去得邊，你自己嘅 key 控制邊個解到密，row 同 column policy 控制每個人實際見到乜。攞走任何一層，我都講得出邊種攻擊會過到。',
    },
    {
      t: 'say', audience: { zh: '對面試官（partner 策略）', en: 'To the interviewer (partner strategy)' },
      en: "In regulated accounts I treat the security review as the first sale, not an obstacle after it. I'd bring a partner with regulator credibility in at qualification, fund a scoped assessment, and use the landing zone as the foundation every later workload builds on. That is where the deal either accelerates or quietly dies.",
      zh: '喺受監管嘅帳戶，我會將 security 審查當成第一單 sales，而唔係成交之後嘅障礙。我會喺確認需求階段就拉一個喺 regulator 面前有公信力嘅 partner 入嚟，funding 一個有範圍嘅評估，再用 landing zone 做之後每個 workload 嘅地基。Deal 就係喺呢度加速，或者靜靜雞死。',
    },
    {
      t: 'quiz', id: 'quiz:products/security',
      questions: [
        {
          q: { zh: '一個 analyst 嘅 OAuth token 被釣魚偷走，攻擊者喺自己屋企用佢查 BigQuery。邊一個控制係專門擋呢種情況？', en: 'An analyst’s OAuth token is phished and the attacker queries BigQuery from home. Which control is aimed squarely at this?' },
          options: ['CMEK', { zh: 'VPC Service Controls', en: 'VPC Service Controls' }, { zh: 'Row-level security', en: 'Row-level security' }, 'Sensitive Data Protection'],
          answer: 1,
          explain: { zh: '憑證係有效嘅，所以 IAM 會放行；CMEK 係伺服器端 encryption，服務會為有 permission 嘅 identity 解密。VPC-SC 睇 request 嘅來源 network，唔喺 authorization 範圍就擋 [!fact]。Row-level security 只會減少攻擊者見到嘅範圍。', en: 'The credential is valid, so IAM lets it through; CMEK is server-side encryption and the service decrypts for an authorised identity. VPC-SC looks at the source network and blocks requests from outside the authorised context [!fact]. Row-level security would only narrow what the attacker sees.' },
        },
        {
          q: { zh: '客人用 BigQuery Standard edition，想加 column-level security 同 CMEK。你要講咩？', en: 'A customer on BigQuery Standard edition wants column-level security and CMEK. What must you tell them?' },
          options: [
            { zh: '可以直接開，冇額外成本', en: 'They can switch it on at no extra cost' },
            { zh: '兩樣 Standard 都唔支援，要升 Enterprise（或用 on-demand）；slot unit price 由 $0.04 升到 $0.06', en: 'Neither is supported on Standard; they need Enterprise (or on-demand), and the slot price goes from $0.04 to $0.06' },
            { zh: '要買 Sensitive Data Protection', en: 'They must buy Sensitive Data Protection' },
            { zh: '要用 Google Distributed Cloud', en: 'They must use Google Distributed Cloud' },
          ],
          answer: 1,
          explain: { zh: 'Row／column security、masking、CMEK、VPC-SC 喺 Standard edition 都冇 [!fact]。呢個係 security 要求直接帶動 edition 升級嘅例子，亦係報價時最易漏嘅位。', en: 'Row and column security, masking, CMEK and VPC-SC are all absent from Standard edition [!fact]. It is a clear case of a security requirement driving edition uplift, and the item most often missed in a quote.' },
        },
        {
          q: { zh: '風險委員會問：「Google 嘅工程師可唔可以睇我哋嘅 data？」最完整嘅答案組合係？', en: 'The risk committee asks: "Can Google engineers see our data?" The most complete combination to answer with?' },
          options: [
            { zh: 'IAM + row-level security', en: 'IAM + row-level security' },
            { zh: 'Access Transparency／Access Approval + Cloud EKM 同 Key Access Justifications', en: 'Access Transparency / Access Approval + Cloud EKM with Key Access Justifications' },
            { zh: 'VPC Service Controls + Dataform', en: 'VPC Service Controls + Dataform' },
            { zh: 'Dynamic data masking', en: 'Dynamic data masking' },
          ],
          answer: 1,
          explain: { zh: '客人自己嘅 IAM、row policy 同 masking 管嘅係客人自己嘅 user。vendor access 要靠透明度（紀錄同事前批准）同 key 控制（key 喺 Google 以外，每次使用有原因代碼可以拒絕）[!fact]。', en: 'The customer’s own IAM, row policies and masking govern the customer’s own users. Provider access is addressed by transparency (logs and prior approval) and key control (keys outside Google, each use carrying a reason code that can be denied) [!fact].' },
        },
        {
          q: { zh: '一間保險公司想將生產 claims data 俾外判 AI 團隊 training model，但唔可以暴露保單持有人 identity。最啱嘅做法係？', en: 'An insurer wants an outsourced AI team to train on production claims data without exposing policyholder identities. The best approach?' },
          options: [
            { zh: '俾外判團隊 Masked Reader role 直接查生產表', en: 'Give the vendor the Masked Reader role on the production tables' },
            { zh: '用 Sensitive Data Protection 檢查同去識別化，產生一份脫敏 data 集放喺獨立 project', en: 'Inspect and de-identify with Sensitive Data Protection, producing a sanitised dataset in a separate project' },
            { zh: '開 CMEK 就得', en: 'Turn on CMEK and that is enough' },
            { zh: '叫外判團隊簽保密協議就得', en: 'Have the vendor sign an NDA and that is enough' },
          ],
          answer: 1,
          explain: { zh: 'Data 要離開受控範圍，應該永久去識別化而唔係靠 query 時 masking；仲要搵出備註欄入面嘅隱藏 PII，呢個係 SDP 嘅強項。Masking 只覆蓋已經貼咗 tag 嘅欄。CMEK 同保密協議都冇減少暴露嘅 data。', en: 'The data is leaving the controlled zone, so it should be de-identified permanently, not masked at query time, and hidden PII in free-text fields must be found, which is where SDP is strong. Masking only covers columns already tagged. Neither CMEK nor an NDA reduces the data exposed.' },
        },
        {
          q: { zh: '一個印尼銀行客人話「監管要求 data 留喺境內」。你第一步應該係？', en: 'An Indonesian bank says "the regulator requires data to stay in-country". Your first step?' },
          options: [
            { zh: '即刻建議 Google Distributed Cloud air-gapped', en: 'Recommend Google Distributed Cloud air-gapped straight away' },
            { zh: '話佢知 Google Cloud 完全符合 OJK 規定', en: 'Tell them Google Cloud is fully OJK compliant' },
            { zh: '問清楚係邊類 data、邊條規定，然後由最輕嘅層級（雅加達 region + Assured Workloads）開始，再拉本地 partner 做評估', en: 'Clarify which data and which rule, start from the lightest tier (Jakarta region + Assured Workloads) and bring in a local partner for an assessment' },
            { zh: '建議佢哋留喺機房', en: 'Advise them to stay on-prem' },
          ],
          answer: 2,
          explain: { zh: '由要求推上去，唔好一開始就買最貴嗰層。compliance 係銀行自己嘅責任，你唔可以代佢宣稱符合。Assured Workloads 有印尼 region data boundary [!fact]；本地 partner 帶嚟監管經驗同公信力。', en: 'Let requirements push you up the tiers; do not start at the most expensive one. Compliance is the bank’s own responsibility and you cannot assert it on their behalf. Assured Workloads has an Indonesia regional data boundary [!fact], and a local partner brings regulatory experience and credibility.' },
        },
        {
          q: { zh: '一個有 dataViewer permission 嘅內部員工，用 `bq` 將客戶表抄去自己個人 project。邊一層可以擋？', en: 'An employee with dataViewer uses `bq` to copy the customer table into a personal project. Which layer can stop it?' },
          options: [
            { zh: 'IAM：佢冇讀 permission', en: 'IAM: they lack read permission' },
            { zh: 'CMEK：冇 key 就抄唔到', en: 'CMEK: the copy fails without the key' },
            { zh: 'VPC Service Controls：目的地喺 perimeter 外面', en: 'VPC Service Controls: the destination is outside the perimeter' },
            { zh: 'Cloud Audit Logs：會阻止 replication', en: 'Cloud Audit Logs: it blocks the copy' },
          ],
          answer: 2,
          explain: { zh: '佢有合法讀 permission，所以 IAM 唔擋。VPC-SC 會阻止將 data 抄去 perimeter 外面嘅資源 [!fact]。Audit log 只會記錄，唔會阻止，但對事後追查同阻嚇好重要。', en: 'They have legitimate read access, so IAM does not stop them. VPC-SC prevents copying data to resources outside the perimeter [!fact]. Audit logs only record, they do not block, though they matter for investigation and deterrence.' },
        },
      ],
    },
    {
      t: 'sources',
      items: [SRC.bqAccess, SRC.bqGov, SRC.bqRls, SRC.bqCls, SRC.bqMask, SRC.bqAuthView, SRC.bqEd, SRC.kc, SRC.kcRename, SRC.kcPrice, SRC.sdpPrice, SRC.vpcsc, SRC.cmek, SRC.sov, SRC.aw, SRC.axt, SRC.mas, SRC.hkma, SRC.bot, SRC.psf, SRC.eco],
    },
  ],
};
