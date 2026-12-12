import type { L } from './types';

/* The curriculum skeleton: every module and chapter, in teaching order.
   Chapter bodies live in lib/gcp/content/<module>/<chapter>.ts. */

export interface ChapterRef { slug: string; title: L; minutes: number }
export interface ModuleRef {
  id: string;
  n: number;
  title: L;
  blurb: L;
  /** share of the curriculum, per the brief */
  weight: number;
  /** which of the six job-description qualifications it serves */
  jd: number[];
  /** module ids that should be studied first */
  prereq: string[];
  chapters: ChapterRef[];
}

export const MODULES: ModuleRef[] = [
  {
    id: 'foundations', n: 1, weight: 20, jd: [1], prereq: [],
    title: { zh: '數據基礎設施基本功', en: 'Data Infrastructure Fundamentals' },
    blurb: { zh: '由第一原理講起：數據喺邊度嚟、點樣儲存、點樣流動、點樣管治。未講任何 Google 產品之前先打好底。', en: 'From first principles: where data comes from, how it is stored, moved and governed — before any Google product is named.' },
    chapters: [
      { slug: 'landscape', minutes: 25, title: { zh: '全景：咩係數據基礎設施', en: 'The landscape: what data infrastructure is' } },
      { slug: 'databases', minutes: 40, title: { zh: '數據庫：OLTP、OLAP、行式列式、SQL', en: 'Databases: OLTP, OLAP, row vs column, SQL' } },
      { slug: 'storage', minutes: 40, title: { zh: '儲存架構：倉、湖、湖倉與 Iceberg', en: 'Storage architectures: warehouse, lake, lakehouse, Iceberg' } },
      { slug: 'pipelines', minutes: 35, title: { zh: '數據管道：攝取、轉換、編排', en: 'Pipelines: ingestion, transformation, orchestration' } },
      { slug: 'distributed', minutes: 40, title: { zh: '分佈式系統：ACID、擴展、複製、一致性', en: 'Distributed systems: ACID, scaling, replication, consistency' } },
      { slug: 'governance', minutes: 30, title: { zh: '管治：目錄、血緣、質量、主權', en: 'Governance: catalog, lineage, quality, sovereignty' } },
    ],
  },
  {
    id: 'products', n: 2, weight: 15, jd: [1], prereq: ['foundations'],
    title: { zh: 'Google Cloud 數據產品生態', en: 'Google Cloud Data Product Ecosystem' },
    blurb: { zh: '每個產品答十一條問題：解決咩問題、點運作、幾時用、幾時唔好用、Google 同 partner 點賺錢、點同 CFO 講。', en: 'Eleven questions per product: the problem, the mechanism, when (not) to use it, how Google and partners earn, how to pitch it.' },
    chapters: [
      { slug: 'map', minutes: 30, title: { zh: '產品地圖與選型決策樹', en: 'Product map and decision trees' } },
      { slug: 'analytics', minutes: 45, title: { zh: '分析平台：BigQuery、Lakehouse、Knowledge Catalog、Looker', en: 'Analytics: BigQuery, Lakehouse, Knowledge Catalog, Looker' } },
      { slug: 'operational', minutes: 45, title: { zh: '營運數據庫：Cloud SQL、AlloyDB、Spanner、Bigtable、Firestore', en: 'Operational databases: Cloud SQL, AlloyDB, Spanner, Bigtable, Firestore' } },
      { slug: 'pipelines', minutes: 40, title: { zh: '數據流動：Pub/Sub、Dataflow、Dataproc、Datastream、Dataform、Composer', en: 'Data movement: Pub/Sub, Dataflow, Dataproc, Datastream, Dataform, Composer' } },
      { slug: 'security', minutes: 25, title: { zh: '數據管治與安全產品', en: 'Data governance and security products' } },
    ],
  },
  {
    id: 'bigquery', n: 3, weight: 10, jd: [1], prereq: ['foundations'],
    title: { zh: 'BigQuery 互動深入', en: 'BigQuery Interactive Deep Dive' },
    blurb: { zh: '由零開始：資源模型、查詢點執行、分區分群、slot 同定價，再喺瀏覽器入面親手寫 SQL。', en: 'From zero: resource model, query execution, partitioning, slots and pricing — then write SQL in the browser.' },
    chapters: [
      { slug: 'basics', minutes: 35, title: { zh: '基本功：資源模型與查詢執行', en: 'Basics: resource model and query execution' } },
      { slug: 'playground', minutes: 60, title: { zh: 'SQL 實驗室', en: 'SQL playground' } },
      { slug: 'performance-cost', minutes: 40, title: { zh: '效能與成本：分區、分群、slot、定價', en: 'Performance and cost: partitioning, clustering, slots, pricing' } },
      { slug: 'lakehouse-ai', minutes: 35, title: { zh: 'Lakehouse、BigQuery ML 與權限管治', en: 'Lakehouse, BigQuery ML and access governance' } },
      { slug: 'dashboard', minutes: 20, title: { zh: '由原始數據到 Dashboard', en: 'From raw data to a dashboard' } },
      { slug: 'migration-handson', minutes: 45, title: { zh: '遷移策略與真實 GCP 動手實驗', en: 'Migration strategy and hands-on labs in real GCP' } },
    ],
  },
  {
    id: 'architecture', n: 4, weight: 5, jd: [1, 3], prereq: ['foundations', 'products'],
    title: { zh: '企業數據架構模擬器', en: 'Enterprise Data Architecture Simulator' },
    blurb: { zh: '睇住數據由源頭流到 AI 同業務應用；六個行業場景，邊度產生雲消耗、邊度係 SI 嘅價值。', en: 'Watch data flow from source to AI and applications across six industries — where consumption is generated and where an SI adds value.' },
    chapters: [
      { slug: 'simulator', minutes: 35, title: { zh: '六大行業架構模擬器', en: 'Six-industry architecture simulator' } },
      { slug: 'payment-case', minutes: 30, title: { zh: '完整案例：一筆支付交易嘅旅程', en: 'Full case: the journey of one payment' } },
    ],
  },
  {
    id: 'ai', n: 5, weight: 15, jd: [1], prereq: ['foundations'],
    title: { zh: 'Google Cloud 企業 AI 生態', en: 'Google Cloud Enterprise AI Ecosystem' },
    blurb: { zh: '你已經識 LLM。呢度集中講企業部署、架構取捨、商業定位，同埋 AI 點樣接返數據平台。', en: 'You know LLMs. This is about enterprise deployment, architectural trade-offs, commercial positioning and the link back to the data platform.' },
    chapters: [
      { slug: 'platform', minutes: 40, title: { zh: '平台地圖：Gemini、Agent Platform、ADK、Gemini Enterprise、Antigravity', en: 'Platform map: Gemini, Agent Platform, ADK, Gemini Enterprise, Antigravity' } },
      { slug: 'rag-agents', minutes: 40, title: { zh: 'RAG、向量檢索與 Agent 編排', en: 'RAG, vector retrieval and agent orchestration' } },
      { slug: 'governance', minutes: 35, title: { zh: '管治、評估、安全與數據就緒度', en: 'Governance, evaluation, security and data readiness' } },
    ],
  },
  {
    id: 'competitive', n: 6, weight: 9, jd: [3], prereq: ['products', 'ai'],
    title: { zh: '競爭格局', en: 'Competitive Landscape' },
    blurb: { zh: 'Google Cloud、AWS、Azure、Databricks、Snowflake、OpenAI、Anthropic。唔係宣傳：邊度贏、邊度輸、邊度睇客人現有架構。', en: 'Google Cloud vs AWS, Azure, Databricks, Snowflake, OpenAI, Anthropic. Not marketing: where it wins, loses, and where it depends.' },
    chapters: [
      { slug: 'landscape', minutes: 35, title: { zh: '產品對照與比較矩陣', en: 'Product equivalence and comparison matrices' } },
      { slug: 'head-to-head', minutes: 35, title: { zh: '正面交鋒：真實強弱', en: 'Head to head: real strengths and weaknesses' } },
      { slug: 'scenarios', minutes: 30, title: { zh: '競爭交易情境演練', en: 'Competitive deal scenarios' } },
    ],
  },
  {
    id: 'partners', n: 7, weight: 10, jd: [2], prereq: [],
    title: { zh: 'SI、GSI 與 Partner 經濟學', en: 'SI, GSI and Partner Economics' },
    blurb: { zh: '顧問公司點賺錢：utilization、T&M 對 fixed price、bench、FDE。再用計算機睇清楚每個決定對 margin 嘅影響。', en: 'How services firms make money: utilization, T&M vs fixed price, bench, FDE — with calculators that show the margin consequence.' },
    chapters: [
      { slug: 'economics', minutes: 40, title: { zh: '顧問業務單位經濟學', en: 'Services unit economics' } },
      { slug: 'calculators', minutes: 30, title: { zh: '六個財務計算機', en: 'Six financial calculators' } },
      { slug: 'alignment', minutes: 30, title: { zh: 'Co-sell 與四方誘因對齊', en: 'Co-sell and aligning four sets of incentives' } },
    ],
  },
  {
    id: 'deals', n: 8, weight: 6, jd: [3], prereq: ['competitive', 'partners'],
    title: { zh: '競爭性交易執行', en: 'Competitive Deal Execution' },
    blurb: { zh: '由 Stage 0–1 發掘機會到上線擴張：account mapping、whitespace、partner IP、RFP 影響、POC。', en: 'From Stage 0–1 opportunity creation to production and expansion: account mapping, whitespace, partner IP, RFP influence, POC.' },
    chapters: [
      { slug: 'lifecycle', minutes: 35, title: { zh: '企業銷售生命週期', en: 'The enterprise sales lifecycle' } },
      { slug: 'scenarios', minutes: 35, title: { zh: '模擬 pursuit：保險、銀行、零售', en: 'Simulated pursuits: insurance, banking, retail' } },
    ],
  },
  {
    id: 'roi', n: 9, weight: 10, jd: [4], prereq: ['partners'],
    title: { zh: '投資回報與交付紀律', en: 'Investment ROI and Delivery Rigor' },
    blurb: { zh: 'Pre-sales 資金、POC 成功標準、SOW 定價、deal registration、consumption milestone：點樣將 pilot 變成 production。', en: 'Pre-sales funding, POC success criteria, SOW pricing, deal registration, consumption milestones: turning pilots into production.' },
    chapters: [
      { slug: 'rigor', minutes: 35, title: { zh: '投資與交付紀律', en: 'Investment and delivery discipline' } },
      { slug: 'funnel', minutes: 35, title: { zh: '漏斗儀表板與決策練習', en: 'Funnel dashboard and decision exercises' } },
    ],
  },
  {
    id: 'ai-native', n: 10, weight: 5, jd: [5], prereq: ['roi'],
    title: { zh: 'AI 原生 Partner 管理', en: 'AI-Native Partner Management' },
    blurb: { zh: '用 scorecard 同 AI agent 做 account 分層、whitespace、partner 配對、漏斗診斷，同埋點樣驗證 AI 建議先好行動。', en: 'Using governed scorecards and AI agents for segmentation, whitespace, partner matching and funnel diagnosis — and validating before acting.' },
    chapters: [
      { slug: 'playbook', minutes: 25, title: { zh: 'AI 原生工作方法', en: 'The AI-native operating playbook' } },
      { slug: 'dashboard', minutes: 35, title: { zh: 'APAC Partner 績效儀表板（模擬）', en: 'APAC partner performance dashboard (simulated)' } },
    ],
  },
  {
    id: 'interview', n: 11, weight: 5, jd: [6], prereq: [],
    title: { zh: '高層溝通與面試準備', en: 'Executive Communication and Interview Prep' },
    blurb: { zh: '五十幾條真實面試題，強答案對弱答案，追問，同埋最重要：遇到唔識嘅題目點樣推理。', en: '50+ realistic questions with strong and weak answers, follow-ups, and above all how to reason through what you have not seen.' },
    chapters: [
      { slug: 'reasoning', minutes: 30, title: { zh: '推理方法與高層溝通', en: 'Reasoning methods and executive communication' } },
      { slug: 'questions', minutes: 90, title: { zh: '面試題庫', en: 'Question bank' } },
      { slug: 'cases', minutes: 60, title: { zh: '八個案例演練', en: 'Eight case exercises' } },
    ],
  },
];

export const JD: { n: number; title: L; body: L }[] = [
  { n: 1, title: { zh: 'Data + AI 與業務線流利度', en: 'Data + AI & line-of-business fluency' }, body: { zh: 'L200/L300 掌握 BigQuery Borderless Lakehouse、Knowledge Catalog、Spanner、AlloyDB、Gemini 平台（ADK、Agent Studio、Agent Search）、Antigravity、Gemini Enterprise，並能向 CFO、CMO、CSCO、CRO、CDO 講業務成果。', en: 'L200/L300 command of BigQuery Borderless Lakehouse, Knowledge Catalog, Spanner, AlloyDB, the Gemini platform (ADK, Agent Studio, Agent Search), Antigravity and Gemini Enterprise; pitching outcomes to CFO, CMO, CSCO, CRO, CDO.' } },
  { n: 2, title: { zh: 'SI、GSI 與 AI 原生生態', en: 'SI, GSI & AI-native ecosystem mastery' }, body: { zh: 'Partner 單位經濟學：billable 對 fixed-price outcome margin、FDE production sprint、practice bench、Confirmed MSA fast-lane；令 partner 高層同揹 quota 嘅 field seller 同一陣線。', en: 'Partner unit economics: billable vs fixed-price outcome margins, FDE production sprints, practice benches, confirmed-MSA fast lanes; aligning partner executives with quota-carrying field sellers.' } },
  { n: 3, title: { zh: '競爭性交易執行', en: 'Competitive deal execution' }, body: { zh: '喺 Stage 0–1 結合平台差異化同 partner 行業 IP，贏 Databricks、Snowflake、AWS、Azure 或獨立模型供應商。', en: 'Winning against Databricks, Snowflake, AWS, Azure or standalone model providers by combining platform differentiation with partner industry IP at Stage 0–1.' } },
  { n: 4, title: { zh: '投資回報與交付紀律', en: 'Investment ROI & delivery rigor' }, body: { zh: '管理 pre-sales workshop 同 pilot 預算、SOW 定價、技術合規、deal registration SLA、售後 consumption milestone，將 pilot 轉成 production。', en: 'Governing workshop and pilot budgets, SOW pricing, technical compliance, deal-registration SLAs and post-sale consumption milestones to convert pilots into production.' } },
  { n: 5, title: { zh: 'AI 原生與分析速度', en: 'AI-native & analytical velocity' }, body: { zh: '日常用 governed scorecard 同 AI agent 做 whitespace 分層、度身訂造 partner pitch、診斷漏斗樽頸。', en: 'Daily use of governed scorecards and AI agents to segment whitespace, tailor partner pitches and diagnose funnel bottlenecks.' } },
  { n: 6, title: { zh: '高層氣場與清晰度', en: 'Executive presence & clarity' }, body: { zh: '將複雜嘅區域數據濃縮成清晰、可行動嘅決定，俾 Sales、Product、Region 同 Partner C-suite 嘅 VP/Director。', en: 'Distilling complex regional telemetry into clear, action-oriented decisions for VP and Director leaders and partner C-suites.' } },
];

export const RESEARCH_DATE = '2026-12-12';

export function moduleById(id: string) { return MODULES.find((m) => m.id === id); }
export function chapterHref(moduleId: string, slug: string) { return `/gcp/${moduleId}/${slug}/`; }
export function allChapterIds(): string[] {
  return MODULES.flatMap((m) => m.chapters.map((c) => `${m.id}/${c.slug}`));
}
export function neighbours(id: string) {
  const ids = allChapterIds();
  const i = ids.indexOf(id);
  return { prev: i > 0 ? ids[i - 1] : null, next: i >= 0 && i < ids.length - 1 ? ids[i + 1] : null };
}
export function chapterMeta(id: string) {
  const [mid, slug] = id.split('/');
  const m = moduleById(mid);
  const c = m?.chapters.find((x) => x.slug === slug);
  return m && c ? { module: m, chapter: c } : null;
}
