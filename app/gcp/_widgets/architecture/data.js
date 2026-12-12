"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.STORY_Q = exports.GOV_NAME = exports.SI_HOW = exports.SI_NAME = exports.SI_ORDER = exports.UNIT_NAME = exports.STAGE_NAME = exports.SCENARIOS = void 0;
const types_1 = require("./types");
const bank_1 = require("./scenarios/bank");
const stablecoin_1 = require("./scenarios/stablecoin");
const insurer_1 = require("./scenarios/insurer");
const ecommerce_1 = require("./scenarios/ecommerce");
const retail_1 = require("./scenarios/retail");
const manufacturing_1 = require("./scenarios/manufacturing");
/** The six industry scenarios. All companies are fictional; all shares are illustrative. */
exports.SCENARIOS = [bank_1.bank, stablecoin_1.stablecoin, insurer_1.insurer, ecommerce_1.ecommerce, retail_1.retail, manufacturing_1.manufacturing];
exports.STAGE_NAME = {
    source: (0, types_1.z)('數據源', 'Data sources'), ingest: (0, types_1.z)('數據攝取', 'Data ingestion'), store: (0, types_1.z)('儲存', 'Storage'),
    transform: (0, types_1.z)('轉換', 'Transformation'), analytics: (0, types_1.z)('分析', 'Analytics'), ai: (0, types_1.z)('AI', 'AI'),
    app: (0, types_1.z)('業務應用', 'Business applications'), gov: (0, types_1.z)('管治', 'Governance'),
};
exports.UNIT_NAME = {
    slots: (0, types_1.z)('slot-hour', 'slot-hours'), bytes: (0, types_1.z)('bytes', 'bytes'), node: (0, types_1.z)('node-hour', 'node-hours'),
    vcpu: (0, types_1.z)('vCPU-hour', 'vCPU-hours'), gib: (0, types_1.z)('GiB', 'GiB'), tokens: (0, types_1.z)('token', 'tokens'), seats: (0, types_1.z)('seat', 'seats'),
    ops: (0, types_1.z)('操作次數', 'operations'), dcu: (0, types_1.z)('DCU-hour', 'DCU-hours'), pages: (0, types_1.z)('頁數', 'pages'), free: (0, types_1.z)('免費', 'free'),
};
/** In the order an engagement usually unfolds. */
exports.SI_ORDER = ['assess', 'migrate', 'pipeline', 'model', 'accel', 'agent', 'managed'];
exports.SI_NAME = {
    assess: (0, types_1.z)('評估', 'Assessment'), migrate: (0, types_1.z)('遷移', 'Migration'), pipeline: (0, types_1.z)('Pipeline 開發', 'Pipeline build'),
    model: (0, types_1.z)('數據建模', 'Data modelling'), accel: (0, types_1.z)('行業加速器', 'Industry accelerator'),
    agent: (0, types_1.z)('Agent 開發', 'Agent build'), managed: (0, types_1.z)('Managed service', 'Managed service'),
};
exports.SI_HOW = {
    assess: (0, types_1.z)('細額、定價固定；好多時由雲廠商嘅 partner 資金補貼，目的係攞到之後嘅大項目。', 'Small and fixed-price; often subsidised by vendor partner funding, with the aim of winning the larger work that follows.'),
    migrate: (0, types_1.z)('按里程碑收費；風險喺切換，利潤喺工具同重複經驗。', 'Milestone-based; the risk is in the cutover and the margin is in tooling and repetition.'),
    pipeline: (0, types_1.z)('T&M 或固定價；人月多，但門檻唔高，價格壓力大。', 'T&M or fixed price; many person-months but a low barrier, so price pressure is heavy.'),
    model: (0, types_1.z)('通常係最大嗰舊人月；需要行業知識，所以 rate 高啲。', 'Usually the largest block of effort; it needs industry knowledge, so rates are higher.'),
    accel: (0, types_1.z)('Partner 自己嘅 IP：做一次、賣多次，毛利最高，亦係同其他 partner 嘅分別。', 'The partner\'s own IP: built once and sold many times, with the highest margin and the clearest differentiation.'),
    agent: (0, types_1.z)('而家需求最大；通常由細 pilot 開始，難在由 pilot 行到 production。', 'Where demand is strongest now; usually starts as a small pilot, and the hard part is getting from pilot to production.'),
    managed: (0, types_1.z)('按月經常性收入；令 partner 留喺客戶度，亦令消耗持續增長。', 'Monthly recurring revenue; it keeps the partner in the account and keeps consumption growing.'),
};
exports.GOV_NAME = {
    catalog: (0, types_1.z)('目錄', 'catalog'), lineage: (0, types_1.z)('lineage', 'lineage'), rowcol: (0, types_1.z)('行／欄權限', 'row/col'), keys: (0, types_1.z)('key', 'keys'),
    residency: (0, types_1.z)('駐留', 'residency'), perimeter: (0, types_1.z)('perimeter', 'perimeter'), dlp: (0, types_1.z)('敏感數據', 'sensitive data'),
    iam: (0, types_1.z)('IAM', 'IAM'), audit: (0, types_1.z)('audit', 'audit'),
};
exports.STORY_Q = {
    gen: (0, types_1.z)('產生咩數據？', 'What data is generated?'),
    oltp: (0, types_1.z)('交易數據存喺邊？', 'Where is transactional data stored?'),
    reach: (0, types_1.z)('點樣去到分析平台？', 'How does it reach the analytical platform?'),
    xform: (0, types_1.z)('點樣轉換？', 'How is it transformed?'),
    dash: (0, types_1.z)('Dashboard 點樣用啲數？', 'How do dashboards consume it?'),
    agents: (0, types_1.z)('AI agent 點樣攞到企業知識？', 'How do AI agents access enterprise knowledge?'),
    gov: (0, types_1.z)('管治點運作？', 'How does governance operate?'),
    products: (0, types_1.z)('用咗邊啲 Google Cloud 產品？', 'Which Google Cloud products are involved?'),
    cons: (0, types_1.z)('邊啲組件產生消耗？', 'Which components generate consumption?'),
    si: (0, types_1.z)('SI／GSI 喺邊度有價值？', 'Where does an SI or GSI add value?'),
};
