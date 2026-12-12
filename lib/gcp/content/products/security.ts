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
  psf: S('Google Cloud partner funding: Partner Services Funds and Deal Acceleration Funds', 'https://cloud.google.com/blog/topics/partners/partner-consumption-packs-accelerate-journey-to-the-cloud'),
};

/* ------------------------------------------------------------------ */

const iamData: Product = {
  id: 'iam-data-access',
  name: 'IAM + BigQuery fine-grained access controls',
  category: { zh: '身份與細粒度數據權限', en: 'Identity and fine-grained data access' },
  tagline: { zh: '由「邊個可以入呢個 project」一路收窄到「呢個人見到呢一行、呢一欄嘅乜嘢」。', en: 'From "who may enter this project" all the way down to "what this person sees in this row and this column".' },
  problem: {
    zh: '一張客戶表入面，客服要睇聯絡資料、分析師要睇消費行為但唔應該見身份證號碼、香港團隊唔應該見新加坡客戶。傳統做法係為每個群組複製一張「刪減版」表，結果係幾十張副本、冇人知邊張先啱，亦冇辦法向監管機構證明邊個睇過乜。',
    en: "In one customer table, service agents need contact details, analysts need spending behaviour but must not see ID numbers, and the Hong Kong team must not see Singapore customers. The traditional fix is a cut-down copy of the table per audience, which ends as dozens of copies, no agreement on which is right, and no way to prove to a regulator who saw what.",
  },
  before: {
    zh: '[!conv] 三種：(1) 每個群組一張副本表或者一個 view，人手維護；(2) 權限寫死喺 BI 工具入面，直接查數據庫就繞過咗；(3) 靠應用層過濾（每條 query 加 `WHERE tenant_id = …`），一個漏寫就係事故。',
    en: "[!conv] Three patterns: (1) a copied table or a view per audience, maintained by hand; (2) permissions hard-coded in the BI tool and bypassed by anyone who queries the database directly; (3) application-layer filtering (`WHERE tenant_id = …` on every query), where one omission is an incident.",
  },
  how: {
    zh: '五層，由粗到細，全部喺查詢執行時由 BigQuery 強制執行：\n\n1. **IAM role**：喺 organization → folder → project → dataset → table 向下繼承。典型 analyst = dataset 上面嘅 `bigquery.dataViewer` + 某個 project 嘅 `bigquery.jobUser`（先可以跑 query）[!fact]。\n2. **[[authorized-view|Authorized view]]**：用戶只有 view 所在 dataset 嘅權限，view 本身獲授權讀源表；用戶見唔到源表 [!fact]。\n3. **[[row-access-policy|Row-level security]]**：`CREATE ROW ACCESS POLICY … GRANT TO (群組) FILTER USING (region = "APAC")`。唔喺任何 policy 名單入面嘅人，一行都見唔到 [!fact]。\n4. **Column-level security**：建立 taxonomy 同 **[[policy-tag|policy tag]]**（例如 `PII > 身份證`），貼喺欄位上；只有獲得 Fine-Grained Reader role 嘅人可以讀。用戶要同時有 dataset 權限同 policy tag 權限 [!fact]。\n5. **[[dynamic-data-masking|Dynamic data masking]]**：喺 policy tag 上面加 data policy，Masked Reader 見到嘅係 null、預設值、hash 或者自訂函數嘅結果；原有 query 唔使改 [!fact]。\n\n**同 Knowledge Catalog 嘅關係**：Knowledge Catalog（前稱 Dataplex Universal Catalog）係 metadata 同管治嘅平面：搵數據、血緣、數據質素、business glossary、data product 同佢嘅 access group [!fact]。Policy tag 本身由 Policy Tag Manager 提供，API 仍然係 `datacatalog.googleapis.com`，並無被淘汰；另外有以 Resource Manager tag 為基礎嘅 data governance tag（Preview）[!fact]。所以準確講法係：**政策喺 catalog／taxonomy 定義一次，BigQuery 喺每條 query 執行**。',
    en: "Five layers, coarse to fine, all enforced by BigQuery at query time:\n\n1. **IAM roles**: inherited down organization → folder → project → dataset → table. A typical analyst holds `bigquery.dataViewer` on the dataset plus `bigquery.jobUser` on a project (needed to run queries at all) [!fact].\n2. **Authorized views**: users have access only to the dataset holding the view, and the view itself is authorised to read the source table, which users never see [!fact].\n3. **Row-level security**: `CREATE ROW ACCESS POLICY … GRANT TO (group) FILTER USING (region = \"APAC\")`. Anyone not on a policy's grantee list sees no rows at all [!fact].\n4. **Column-level security**: build a taxonomy of **policy tags** (for example `PII > National ID`) and attach them to columns; only holders of the Fine-Grained Reader role can read them. A user needs both dataset permission and policy-tag permission [!fact].\n5. **Dynamic data masking**: attach a data policy to the policy tag so that Masked Readers receive null, a default value, a hash or the output of a custom routine; existing queries need no change [!fact].\n\n**How Knowledge Catalog fits**: Knowledge Catalog (formerly Dataplex Universal Catalog) is the metadata and governance plane: discovery, lineage, data quality, business glossary, and data products with their access groups [!fact]. Policy tags themselves come from Policy Tag Manager, whose API is still `datacatalog.googleapis.com` and is not deprecated; there are also data governance tags built on Resource Manager tags (Preview) [!fact]. So the accurate phrasing is: **policy is defined once in the catalog and taxonomy, and BigQuery enforces it on every query**.",
  },
  where: {
    zh: '包住 BigQuery 每一張表嘅最內幾層。佢哋喺引擎入面執行，所以無論請求嚟自 Looker、notebook、API 定 AI agent 都一樣生效；Lakehouse 嘅 Iceberg 表都支援 row／column security 同 masking（2026-11-18 GA）[!fact]。',
    en: "The innermost layers around every BigQuery table. They are enforced in the engine, so they apply equally to requests from Looker, a notebook, an API or an AI agent; Lakehouse Iceberg tables support row and column security and masking too (GA 2026-11-18) [!fact].",
  },
  useWhen: [
    { zh: '同一張表要服務唔同敏感度嘅群組，唔想維護多個副本。', en: 'One table serves audiences of different sensitivity and you do not want to maintain copies.' },
    { zh: '有 PII、財務或者按地區／法律實體分隔嘅要求（銀行、保險、醫療）。', en: 'There are PII, financial, or regional and legal-entity segregation requirements (banking, insurance, healthcare).' },
    { zh: '準備開放數據俾 AI agent 或者自助分析：權限一定要喺數據層，而唔係應用層。', en: 'You are opening data to AI agents or self-service analytics: permissions must live in the data layer, not the application.' },
    { zh: '要向審計證明「邊個可以見到乜」係由政策決定，而唔係靠人手副本。', en: 'You must show auditors that who-sees-what is set by policy, not by hand-made copies.' },
  ],
  notWhen: [
    { zh: '用緊 BigQuery **Standard edition**：row／column security 同 masking 都冇，要 Enterprise、Enterprise Plus 或 on-demand [!fact]。', en: 'You are on BigQuery **Standard edition**: row and column security and masking are absent; you need Enterprise, Enterprise Plus or on-demand [!fact].' },
    { zh: '數據根本唔應該入倉：最好嘅保護係唔好收集，或者入倉前用 Sensitive Data Protection 去識別化。', en: 'The data should not be in the warehouse at all: the best protection is not collecting it, or de-identifying with Sensitive Data Protection before it lands.' },
    { zh: '想靠佢防止有合法權限嘅人將數據抄走：呢個係 VPC Service Controls 嘅工作。', en: 'You expect it to stop someone with legitimate access from copying data out: that is the job of VPC Service Controls.' },
    { zh: '只有一個細團隊、全部人都可以睇晒：dataset 級 IAM 就夠，唔好過度設計。', en: 'A single small team where everyone may see everything: dataset-level IAM is enough, do not over-engineer.' },
  ],
  alternatives: [
    { name: 'Snowflake Horizon', note: { zh: 'Row access policy、masking policy、tag-based masking，概念上好接近。', en: 'Row access policies, masking policies and tag-based masking; conceptually very close.' } },
    { name: 'Databricks Unity Catalog', note: { zh: 'Row filter、column mask，再加上跨 notebook／ML 資產嘅統一權限；喺 Spark 為主嘅客人度更自然。', en: 'Row filters and column masks plus unified permissions across notebooks and ML assets; more natural in Spark-centred accounts.' } },
    { name: 'AWS Lake Formation', note: { zh: 'AWS 喺 S3／Glue 上面做 row、column、cell 級權限嘅服務。', en: 'The AWS service for row-, column- and cell-level permissions over S3 and Glue.' } },
    { name: 'Microsoft Purview + Fabric', note: { zh: '同 Entra ID、Microsoft 365 嘅敏感度標籤一體化，係 Microsoft 客人嘅強項。', en: 'Integrated with Entra ID and Microsoft 365 sensitivity labels, a real strength in Microsoft accounts.' } },
    { name: 'Immuta / Privacera', note: { zh: '跨平台嘅第三方政策引擎，適合同時有幾個數據平台嘅大企業 [!conv]。', en: 'Third-party cross-platform policy engines for enterprises running several data platforms [!conv].' } },
  ],
  pricing: {
    zh: 'IAM、row-level security、column-level security 同 masking 本身冇獨立收費，但有兩個間接成本 [!fact]：(1) 要 Enterprise／Enterprise Plus edition（$0.06／$0.10 每 slot-小時，對比 Standard $0.04）或者 on-demand；(2) Knowledge Catalog 嘅血緣、數據質素同 profiling 按 Premium 處理 $0.089/DCU-小時計，metadata 儲存約 $2/GiB-月。',
    en: "IAM, row-level security, column-level security and masking carry no separate charge, but there are two indirect costs [!fact]: (1) they require Enterprise or Enterprise Plus edition ($0.06 or $0.10 per slot-hour against $0.04 for Standard) or on-demand; (2) Knowledge Catalog lineage, data quality and profiling bill as Premium processing at $0.089 per DCU-hour, with metadata storage about $2 per GiB-month.",
  },
  googleMoney: {
    zh: '直接收入唔多；商業效果係**令客人升 edition**：受監管客人需要 row／column security、CMEK、VPC-SC，就一定要 Enterprise（比 Standard 貴 50%）；要 Assured Workloads 就要 Enterprise Plus（比 Standard 貴 150%）[!fact]。第二個效果係「解鎖」：安全團隊批准咗，敏感數據先可以入 BigQuery，之後先有消費 [!assume]。',
    en: "Little direct revenue; the commercial effect is **edition uplift**: regulated customers need row and column security, CMEK and VPC-SC, which means Enterprise (50% above Standard), and Assured Workloads means Enterprise Plus (150% above Standard) [!fact]. The second effect is unlocking: sensitive data only enters BigQuery once security signs off, and consumption follows that [!assume].",
  },
  partnerMoney: {
    zh: '[!conv]\n\n- 數據分類同權限模型設計：taxonomy、policy tag、群組同角色對應，通常 4–8 週，係數據平台項目嘅標準工作包。\n- 舊倉權限遷移：將 Teradata／Oracle 嘅 role 同 view 轉成 IAM + policy tag。\n- 管治營運模式：邊個係 data owner、申請同審批流程、定期權限覆核。\n- 審計證據包：為內審同監管機構準備「邊個可以見到乜」嘅報告。',
    en: "[!conv]\n\n- Data classification and access-model design: taxonomy, policy tags, group and role mapping, typically 4–8 weeks and a standard work package in a data-platform project.\n- Access migration from a legacy warehouse: converting Teradata or Oracle roles and views into IAM + policy tags.\n- Governance operating model: who the data owners are, request and approval flows, periodic access reviews.\n- Audit evidence packs: the who-can-see-what reporting for internal audit and regulators.",
  },
  pitch: {
    cfo: { zh: '一張表服務所有人，唔使再為每個部門養一份副本同對數；審計問「邊個睇到乜」可以即刻出報告。', en: 'One table serves everyone, with no per-department copies to store and reconcile, and when audit asks who can see what, the report is immediate.' },
    cto: { zh: '政策喺引擎執行，唔係喺 BI 工具或者應用層，所以無論由邊個入口嚟，包括 AI agent，都繞唔過。政策用 tag 管理，一次定義、套用喺幾千個欄位。', en: 'Policy is enforced in the engine, not in the BI tool or the application, so no entry point can bypass it, AI agents included. Policies are managed by tag: define once, apply to thousands of columns.' },
    cdo: { zh: '可以放心開放更多數據俾更多人：敏感欄位自動遮蔽，分類同血緣喺 Knowledge Catalog 睇得到，管治由「擋」變成「放得安心」。', en: 'You can open more data to more people with confidence: sensitive columns are masked automatically, classification and lineage are visible in Knowledge Catalog, and governance changes from blocking to enabling safely.' },
  },
  interviewQs: [
    {
      q: { zh: 'Column-level security 同 dynamic data masking 有咩分別？', en: 'What is the difference between column-level security and dynamic data masking?' },
      a: { zh: 'Column-level security 係「見唔見到」：冇 Fine-Grained Reader 嘅人 `SELECT *` 會直接失敗，要改 query 剔走嗰欄。Masking 係「見到乜」：Masked Reader 嘅 query 照跑，但嗰欄變成 null／hash／預設值。兩者用同一個 policy tag，所以可以設計成：會計睇原值、分析師睇遮蔽值、銷售完全睇唔到 [!fact]。', en: "Column-level security decides whether you see the column: without Fine-Grained Reader a `SELECT *` fails outright and the query must be changed to exclude it. Masking decides what you see: a Masked Reader's query runs, but the column comes back as null, a hash or a default. Both hang off the same policy tag, so you can design accounting with raw values, analysts with masked values, and sales with nothing [!fact]." },
    },
    {
      q: { zh: '一個 analyst 有 dataset 嘅 dataViewer，但跑唔到 query，點解？', en: 'An analyst has dataViewer on the dataset but cannot run a query. Why?' },
      a: { zh: '讀數據同跑 job 係兩個權限。Query 係一個 job，屬於 project，要喺某個 project 有 `bigquery.jobUser`（只可以喺 project 級授予）；而且 on-demand 查詢嘅費用係計落跑 job 嗰個 project [!fact]。呢個設計令「數據喺邊個 project」同「邊個 project 俾錢」可以分開。', en: "Reading data and running jobs are separate permissions. A query is a job, which belongs to a project, so the analyst needs `bigquery.jobUser` on some project (grantable at project level only), and on-demand query cost is billed to the project that runs the job [!fact]. The design separates which project holds the data from which project pays." },
    },
    {
      q: { zh: 'AI agent 查數據時，權限點保證？', en: 'How are permissions guaranteed when an AI agent queries the data?' },
      a: { zh: '原則係 agent 唔應該有自己嘅「超級權限」。因為 row／column policy 喺 BigQuery 引擎執行，只要 agent 係以最終用戶身份（或者一個權限同樣受限嘅 service account）去查，佢見到嘅就同嗰個用戶一樣。風險位係將 agent 接上一個大權限 service account，然後喺 prompt 度「叫佢唔好講」：呢個唔係控制 [!assume]。', en: "The principle is that the agent should hold no super-privilege of its own. Because row and column policies are enforced in the BigQuery engine, an agent that queries as the end user (or as an equally restricted service account) sees exactly what that user would. The risk is wiring the agent to a broad service account and then asking it in the prompt not to tell: that is not a control [!assume]." },
    },
    {
      q: { zh: '點解話 authorized view 而家少咗人用？', en: 'Why are authorized views used less than they were?' },
      a: { zh: '佢仍然有用（例如只暴露匯總結果，或者跨團隊分享一個精選介面），但每個群組一個 view 會好快增生。Row／column policy 同 masking 令一張表可以服務所有人，政策集中管理。Google 文件亦將 row／column policy 列為 authorized view 嘅替代方案 [!fact]。', en: "They remain useful (exposing only aggregates, or sharing a curated interface across teams), but one view per audience multiplies quickly. Row and column policies and masking let one table serve everyone with centrally managed policy. Google's documentation lists row- and column-level policies as alternatives to authorized views [!fact]." },
    },
  ],
  sources: [SRC.bqAccess, SRC.bqRls, SRC.bqCls, SRC.bqMask, SRC.bqAuthView, SRC.bqEd, SRC.kc, SRC.kcPrice],
};

const sdp: Product = {
  id: 'sensitive-data-protection',
  name: 'Sensitive Data Protection',
  category: { zh: '敏感數據發現、分類與去識別化', en: 'Sensitive data discovery, classification and de-identification' },
  tagline: { zh: '答三條問題：敏感數據喺邊？有幾敏感？點樣令佢可以安全噉用？', en: 'Answers three questions: where is the sensitive data, how sensitive is it, and how can it be made safe to use?' },
  status: { zh: '前稱 **Cloud DLP**（Data Loss Prevention）[!fact]。API 名仍然係 DLP。', en: 'Formerly **Cloud DLP** (Data Loss Prevention) [!fact]. The API is still called DLP.' },
  problem: {
    zh: '你冇辦法保護你唔知道存在嘅數據。大企業嘅 PII 散落喺幾千張表、備註欄、log、客服對話同上載嘅文件入面；人手盤點永遠追唔上。而且 AI 項目令問題更急：將客服對話餵俾模型之前，要先搵出同處理入面嘅身份證號碼同信用卡號。',
    en: "You cannot protect data you do not know exists. An enterprise's PII is scattered across thousands of tables, free-text fields, logs, chat transcripts and uploaded documents, and manual inventories never catch up. AI projects make it urgent: before chat transcripts are fed to a model, the ID and card numbers inside them must be found and dealt with.",
  },
  before: {
    zh: '[!conv] 用試算表做數據清單、問卷式嘅私隱影響評估、自己寫 regex 掃描、或者買 on-prem DLP 產品（主要掃 email 同端點，唔係掃數據倉）。',
    en: "[!conv] Spreadsheet data inventories, questionnaire-style privacy impact assessments, home-made regex scanners, or on-prem DLP products that mostly watch email and endpoints, not the warehouse.",
  },
  how: {
    zh: '三個功能：\n\n- **Discovery（發現）**：持續為整個 organization、folder 或 project 嘅數據資產產生 data profile，報告去到 project、table、column 級，標示敏感度同數據風險 [!fact]。呢個係「先掃一次全貌」嘅工具。\n- **Inspection（檢查）**：對指定內容或者儲存位置做深入掃描，用內置同自訂嘅 [[infotype|infoType]] 偵測器（例如信用卡號、護照號碼、電郵）搵出敏感內容同位置。\n- **De-identification（[[de-identification|去識別化]]）**：將搵到嘅值轉換：遮蔽、取代、token 化（包括可以保留格式嘅加密）、分桶、日期偏移等，令數據仍然可以用嚟分析或者訓練。\n\nDiscovery 嘅結果可以用嚟決定邊啲欄位要貼 policy tag（Google 文件亦係咁建議 [!fact]），所以佢同上一個產品係「搵出嚟 → 鎖起佢」嘅關係。',
    en: "Three functions:\n\n- **Discovery**: continuously generates data profiles for the assets of an organization, folder or project, reported at project, table and column level with sensitivity and data-risk ratings [!fact]. It is the tool for a first full picture.\n- **Inspection**: a deep scan of specific content or storage, using built-in and custom infoType detectors (card numbers, passport numbers, emails and so on) to find sensitive content and where it sits.\n- **De-identification**: transforms what was found: masking, replacement, tokenisation (including format-preserving encryption), bucketing, date shifting and more, so the data stays usable for analysis or training.\n\nDiscovery output can drive which columns get policy tags (Google's documentation recommends exactly this [!fact]), so it relates to the previous product as find it → lock it.",
  },
  where: {
    zh: '兩個位置：(1) 喺管治平面，持續掃描 BigQuery、Cloud Storage 等，將分類結果交俾 catalog 同安全團隊；(2) 喺 pipeline 入面，作為落地之前或者送去 AI 模型之前嘅一個去識別化步驟（例如 Dataflow 入面 call 佢）。',
    en: "Two places: (1) on the governance plane, continuously scanning BigQuery, Cloud Storage and others and feeding classifications to the catalog and the security team; (2) inside a pipeline, as a de-identification step before landing or before data goes to an AI model (called from Dataflow, for example).",
  },
  useWhen: [
    { zh: '遷移或者整合數據之前，要知道敏感數據喺邊（好多項目嘅第一個工作包）。', en: 'Before a migration or consolidation, to learn where the sensitive data is (the first work package of many projects).' },
    { zh: '有非結構化文字（備註、對話、文件）可能藏有 PII。', en: 'There is unstructured text (notes, transcripts, documents) that may hide PII.' },
    { zh: '要將生產數據畀開發、分析、外判商或者 AI 訓練用，但唔可以畀真實身份。', en: 'Production data must go to development, analytics, vendors or AI training without real identities.' },
    { zh: '監管要求持續證明「我哋知道個人資料喺邊」。', en: 'A regulator expects continuing evidence that you know where personal data lives.' },
  ],
  notWhen: [
    { zh: '已經清楚知道邊啲欄位敏感、只係要控制邊個睇：直接用 policy tag 同 masking，唔使掃描。', en: 'You already know which columns are sensitive and only need to control who sees them: use policy tags and masking directly, with no scanning.' },
    { zh: '想逐字節掃晒成個 PB 級數據湖：$1/GB 嘅儲存檢查會係一張好大嘅單，要用抽樣同 discovery [!fact]。', en: 'You want to scan every byte of a petabyte lake: storage inspection at $1 per GB becomes a very large bill; use sampling and discovery [!fact].' },
    { zh: '以為佢係「防止員工外洩」嘅端點 DLP：佢唔監控 email、USB 或者瀏覽器。', en: 'You think it is endpoint DLP that stops staff leaking data: it does not watch email, USB or browsers.' },
    { zh: '要 100% 準確：偵測係概率性嘅，有誤報同漏報，高風險場合要人手覆核。', en: 'You need 100% accuracy: detection is probabilistic with false positives and negatives, and high-risk cases need human review.' },
  ],
  alternatives: [
    { name: 'BigQuery dynamic data masking', note: { zh: '查詢時遮蔽，數據本身冇變；SDP 嘅去識別化係永久改寫數據。兩者互補。', en: 'Masks at query time and leaves the stored data unchanged; SDP de-identification rewrites the data permanently. They complement each other.' } },
    { name: 'Amazon Macie', note: { zh: 'AWS 嘅敏感數據發現服務，主要針對 S3。', en: 'AWS’s sensitive-data discovery service, focused on S3.' } },
    { name: 'Microsoft Purview', note: { zh: '分類同敏感度標籤橫跨 Microsoft 365 同 Azure 數據，係 Microsoft 客人嘅預設。', en: 'Classification and sensitivity labels spanning Microsoft 365 and Azure data; the default in Microsoft accounts.' } },
    { name: 'BigID / OneTrust / Securiti', note: { zh: '跨雲、跨 SaaS 嘅私隱同數據發現平台，連埋私隱合規流程（DSAR、同意管理）[!conv]。多雲大企業常用。', en: 'Cross-cloud, cross-SaaS privacy and discovery platforms that include privacy workflows (DSAR, consent management) [!conv]. Common in multi-cloud enterprises.' } },
  ],
  pricing: {
    zh: '[!fact]\n\n- 內容方法（API 即時 call）：檢查 **$3.00/GB**、轉換 **$2.00/GB**。\n- 儲存檢查 job：**$1.00/GB**。\n- Discovery：按用量或者訂閱模式計。\n- 風險分析：按 BigQuery 運算計。\n\n示意 [!illus]：完整檢查 10 TB = 10,000 GB × $1 = **$10,000**；所以實務上會抽樣，或者用 discovery 先做全貌、再針對高風險表做深入檢查。',
    en: "[!fact]\n\n- Content methods (live API calls): inspection **$3.00 per GB**, transformation **$2.00 per GB**.\n- Storage inspection jobs: **$1.00 per GB**.\n- Discovery: consumption or subscription mode.\n- Risk analysis: bills as BigQuery compute.\n\nIllustrative [!illus]: a full inspection of 10 TB = 10,000 GB × $1 = **$10,000**, which is why in practice you sample, or use discovery for the overview and deep-inspect only the high-risk tables.",
  },
  googleMoney: {
    zh: '按掃描同轉換嘅 GB 收費，本身係中等大細嘅收入。更重要嘅係佢嘅「通行證」作用：私隱團隊一日未知道敏感數據喺邊、點處理，就一日唔批數據上雲或者俾 AI 用。SDP 縮短嘅係審批時間，而唔只係掃描時間 [!assume]。',
    en: "It bills per GB scanned and transformed, a mid-sized revenue line. More important is its role as a pass: until the privacy team knows where sensitive data is and how it will be handled, nothing is approved for the cloud or for AI. What SDP shortens is the approval cycle, not just the scan [!assume].",
  },
  partnerMoney: {
    zh: '[!conv]\n\n- 數據私隱／敏感數據評估：2–6 週嘅固定範圍顧問項目，常常係受監管客人嘅第一張 SOW，亦係 hyperscaler 評估類資金會資助嘅類型（金額唔公開）。\n- 去識別化 pipeline：為測試環境、分析同 AI 訓練建立脫敏數據流。\n- 分類標準同政策設計，接駁 policy tag。\n- 持續嘅私隱營運服務：新數據源上線時嘅掃描同報告。',
    en: "[!conv]\n\n- Data privacy or sensitive-data assessment: a fixed-scope 2–6 week engagement, often the first SOW at a regulated customer and the kind of work hyperscaler assessment funds subsidise (amounts not public).\n- De-identification pipelines: producing sanitised data flows for test environments, analytics and AI training.\n- Classification standards and policy design, wired to policy tags.\n- Ongoing privacy operations: scanning and reporting as new sources come online.",
  },
  pitch: {
    cfo: { zh: '由每年請顧問做一次人手數據盤點，變成持續自動掃描；罰款同事故風險有數據支持，唔再靠估。', en: 'It replaces an annual consultant-led manual inventory with continuous automated scanning, and puts evidence behind your fine and incident exposure instead of guesses.' },
    cto: { zh: '係一個 API 同託管掃描服務，可以放入 pipeline 或者 AI 應用嘅輸入／輸出位；偵測器可以自訂，結果可以直接驅動 policy tag。', en: 'It is an API and a managed scanning service that drops into a pipeline or the input and output of an AI application; detectors are customisable and results can drive policy tags directly.' },
    cdo: { zh: '你可以答到董事會嘅問題：我哋有幾多個人資料、喺邊、邊個接觸到。之後先有條件講數據共享同 AI。', en: 'You can answer the board’s question: how much personal data do we hold, where is it, and who can reach it. Only then can you credibly talk about data sharing and AI.' },
  },
  interviewQs: [
    {
      q: { zh: 'Sensitive Data Protection 同 BigQuery 嘅 dynamic masking 幾時用邊個？', en: 'When do you use Sensitive Data Protection and when BigQuery dynamic masking?' },
      a: { zh: 'Masking：數據留喺 BigQuery，唔同人睇到唔同程度，原始值仍然存在。SDP 去識別化：數據要離開受控範圍（去測試環境、外判商、模型訓練），所以要永久改寫。另外，SDP 嘅發現功能係 masking 嘅前置：先知道邊啲欄位敏感，先知道 tag 應該貼邊度。', en: "Masking: the data stays in BigQuery, different people see different degrees, and the original value still exists. SDP de-identification: the data is leaving the controlled zone (test environments, vendors, model training) and must be rewritten permanently. Also, SDP discovery comes before masking: you learn which columns are sensitive, and therefore where the tags go." },
    },
    {
      q: { zh: 'Token 化同 hash 有咩分別？點解銀行在意？', en: 'How do tokenisation and hashing differ, and why does a bank care?' },
      a: { zh: 'Hash 係單向：同一輸入得同一輸出，可以用嚟 join，但還原唔到，而且對低熵數據（例如電話號碼）可以被撞返出嚟。Token 化用金鑰做可逆轉換，持有金鑰嘅授權系統可以還原；保留格式嘅做法令下游系統嘅欄位長度同驗證唔使改。銀行在意，因為佢哋要「分析時睇唔到真卡號，但爭議處理時可以合法還原」。金鑰由 Cloud KMS 管，所以又接返去金鑰控制嘅故事。', en: "Hashing is one-way: the same input gives the same output, which supports joins, but it cannot be reversed and low-entropy data such as phone numbers can be brute-forced. Tokenisation is a keyed, reversible transformation that an authorised system holding the key can undo; format-preserving variants keep field lengths and validation intact downstream. Banks care because they want analysts never to see a real card number while dispute handling can lawfully recover it. The key sits in Cloud KMS, which ties back to the key-control story." },
    },
    {
      q: { zh: '客人想喺用 Gemini 處理客服對話之前保護 PII，你會點設計？', en: 'A customer wants to protect PII before Gemini processes support transcripts. How do you design it?' },
      a: { zh: '三層。(1) 入口：對話落地時用 SDP 檢查同去識別化（姓名、身份證、卡號換成 token 或者類型佔位符），原文另存喺權限嚴格嘅位置。(2) 存取：BigQuery 表用 policy tag 同 masking。(3) 邊界同審計：VPC-SC perimeter、CMEK、audit log。再講清楚偵測唔係 100%，所以高風險輸出要抽樣覆核。', en: "Three layers. (1) At the door: inspect and de-identify transcripts with SDP as they land (names, ID and card numbers replaced by tokens or type placeholders), keeping originals in a tightly restricted location. (2) Access: policy tags and masking on the BigQuery tables. (3) Boundary and audit: a VPC-SC perimeter, CMEK, audit logs. And say clearly that detection is not 100%, so high-risk outputs are sampled for review." },
    },
  ],
  sources: [SRC.sdpPrice, SRC.bqCls, SRC.bqGov],
};
