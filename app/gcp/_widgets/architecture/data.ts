import type { B, GovTag, SiRole, SimScenario, Stage, StoryKey, Unit } from './types';
import { z } from './types';
import { bank } from './scenarios/bank';
import { stablecoin } from './scenarios/stablecoin';
import { insurer } from './scenarios/insurer';
import { ecommerce } from './scenarios/ecommerce';
import { retail } from './scenarios/retail';
import { manufacturing } from './scenarios/manufacturing';

/** The six industry scenarios. All companies are fictional; all shares are illustrative. */
export const SCENARIOS: SimScenario[] = [bank, stablecoin, insurer, ecommerce, retail, manufacturing];

export const STAGE_NAME: Record<Stage, B> = {
  source: z('Data source', 'Data sources'), ingest: z('Data ingestion', 'Data ingestion'), store: z('Storage', 'Storage'),
  transform: z('Transformation', 'Transformation'), analytics: z('分析', 'Analytics'), ai: z('AI', 'AI'),
  app: z('業務應用', 'Business applications'), gov: z('Governance', 'Governance'),
};

export const UNIT_NAME: Record<Unit, B> = {
  slots: z('slot-hour', 'slot-hours'), bytes: z('bytes', 'bytes'), node: z('node-hour', 'node-hours'),
  vcpu: z('vCPU-hour', 'vCPU-hours'), gib: z('GiB', 'GiB'), tokens: z('token', 'tokens'), seats: z('seat', 'seats'),
  ops: z('操作次數', 'operations'), dcu: z('DCU-hour', 'DCU-hours'), pages: z('頁數', 'pages'), free: z('免費', 'free'),
};

/** In the order an engagement usually unfolds. */
export const SI_ORDER: SiRole[] = ['assess', 'migrate', 'pipeline', 'model', 'accel', 'agent', 'managed'];
export const SI_NAME: Record<SiRole, B> = {
  assess: z('評估', 'Assessment'), migrate: z('Migration', 'Migration'), pipeline: z('Pipeline 開發', 'Pipeline build'),
  model: z('Data 建模', 'Data modelling'), accel: z('行業加速器', 'Industry accelerator'),
  agent: z('Agent 開發', 'Agent build'), managed: z('Managed service', 'Managed service'),
};
export const SI_HOW: Record<SiRole, B> = {
  assess: z('細額、pricing 固定；好多時由雲 vendor 嘅 partner 資金補貼，目的係攞到之後嘅大項目。', 'Small and fixed-price; often subsidised by vendor partner funding, with the aim of winning the larger work that follows.'),
  migrate: z('按 milestone 收費；風險喺切換，利潤喺工具同重複經驗。', 'Milestone-based; the risk is in the cutover and the margin is in tooling and repetition.'),
  pipeline: z('T&M 或固 pricing；人月多，但門檻唔高，價格壓力大。', 'T&M or fixed price; many person-months but a low barrier, so price pressure is heavy.'),
  model: z('通常係最大嗰舊人月；需要行業知識，所以 rate 高啲。', 'Usually the largest block of effort; it needs industry knowledge, so rates are higher.'),
  accel: z('Partner 自己嘅 IP：做一次、賣多次，gross margin 最高，亦係同其他 partner 嘅分別。', 'The partner\'s own IP: built once and sold many times, with the highest margin and the clearest differentiation.'),
  agent: z('而家需求最大；通常由細 pilot 開始，難在由 pilot 行到 production。', 'Where demand is strongest now; usually starts as a small pilot, and the hard part is getting from pilot to production.'),
  managed: z('按月經常性收入；令 partner 留喺客戶度，亦令 consumption 持續增長。', 'Monthly recurring revenue; it keeps the partner in the account and keeps consumption growing.'),
};

export const GOV_NAME: Record<GovTag, B> = {
  catalog: z('Catalog', 'catalog'), lineage: z('lineage', 'lineage'), rowcol: z('行／欄 permission', 'row/col'), keys: z('key', 'keys'),
  residency: z('駐留', 'residency'), perimeter: z('perimeter', 'perimeter'), dlp: z('敏感 data', 'sensitive data'),
  iam: z('IAM', 'IAM'), audit: z('audit', 'audit'),
};

export const STORY_Q: Record<StoryKey, B> = {
  gen: z('產生咩 data？', 'What data is generated?'),
  oltp: z('Transaction data 存喺邊？', 'Where is transactional data stored?'),
  reach: z('點樣去到analytics platform？', 'How does it reach the analytical platform?'),
  xform: z('點樣 transformation？', 'How is it transformed?'),
  dash: z('Dashboard 點樣用啲數？', 'How do dashboards consume it?'),
  agents: z('AI agent 點樣攞到企業知識？', 'How do AI agents access enterprise knowledge?'),
  gov: z('Governance 點運作？', 'How does governance operate?'),
  products: z('用咗邊啲 Google Cloud 產品？', 'Which Google Cloud products are involved?'),
  cons: z('邊啲組件產生 consumption？', 'Which components generate consumption?'),
  si: z('SI／GSI 喺邊度有價值？', 'Where does an SI or GSI add value?'),
};
