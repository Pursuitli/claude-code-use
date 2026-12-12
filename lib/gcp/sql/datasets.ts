/* Synthetic sample data for the in-browser SQL playground.
   Everything is generated deterministically from a seed: fictional
   customers, merchants and deals. Nothing here is real company data.

   `sim` describes the PRETEND production-scale table that the cost
   simulator bills against (the local table holds a few thousand rows;
   the simulated table holds billions). */

export interface ColumnMeta { name: string; type: 'INTEGER' | 'BIGINT' | 'DOUBLE' | 'VARCHAR' | 'DATE' | 'TIMESTAMP' | 'BOOLEAN'; desc: { zh: string; en: string }; /** simulated bytes per row, BigQuery logical sizes */ bytes: number }
export interface TableMeta {
  schema: string; name: string; desc: { zh: string; en: string };
  columns: ColumnMeta[];
  sim: { rows: number; partitionBy?: string; clusterBy?: string[]; from?: string; to?: string; /** distinct values of the first cluster column */ clusterCard?: number };
}
export interface DatasetMeta { schema: string; title: { zh: string; en: string }; desc: { zh: string; en: string }; tables: TableMeta[] }

function rng(seed: number) {
  let a = seed >>> 0;
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const pick = <T,>(r: () => number, xs: T[], w?: number[]): T => {
  if (!w) return xs[Math.floor(r() * xs.length)];
  const tot = w.reduce((a, b) => a + b, 0); let x = r() * tot;
  for (let i = 0; i < xs.length; i++) { x -= w[i]; if (x <= 0) return xs[i]; }
  return xs[xs.length - 1];
};
const D0 = Date.UTC(2026, 0, 1);
const DAY = 86400000;
const iso = (ms: number) => new Date(ms).toISOString().slice(0, 10);
const ts = (ms: number) => new Date(ms).toISOString().slice(0, 19).replace('T', ' ');
const r2 = (x: number) => Math.round(x * 100) / 100;
/** log-normal-ish positive amount */
const amt = (r: () => number, median: number, spread = 1) => r2(median * Math.exp((r() + r() + r() - 1.5) * spread));

const CITIES = ['Hong Kong', 'Singapore', 'Jakarta', 'Bangkok', 'Kuala Lumpur', 'Manila'];
const COUNTRIES = ['HK', 'SG', 'ID', 'TH', 'MY', 'PH', 'VN', 'JP', 'AU'];
const SURNAMES = ['Chan', 'Wong', 'Lee', 'Tan', 'Lim', 'Ng', 'Santos', 'Wijaya', 'Nguyen', 'Suzuki', 'Kumar', 'Cheung', 'Lau', 'Ho', 'Rahman', 'Siriporn'];
const GIVEN = ['Alex', 'Mei', 'Jun', 'Priya', 'Ken', 'Siti', 'Minh', 'Hana', 'Wei', 'Arif', 'Grace', 'Tom', 'Yuki', 'Nok', 'Ravi', 'Ivy'];

export type Rows = Record<string, unknown>[];

export function generate(): Record<string, Rows> {
  const out: Record<string, Rows> = {};

  /* ---------------- bank ---------------- */
  let r = rng(11);
  const customers: Rows = [];
  for (let i = 1; i <= 300; i++) {
    customers.push({ customer_id: i, name: `${pick(r, GIVEN)} ${pick(r, SURNAMES)}`, segment: pick(r, ['Mass', 'Affluent', 'Private'], [70, 24, 6]), city: pick(r, CITIES, [30, 22, 16, 12, 12, 8]), join_date: iso(D0 - Math.floor(r() * 2500) * DAY) });
  }
  const accounts: Rows = [];
  let aid = 1000;
  for (const c of customers) {
    const n = 1 + (r() < 0.55 ? 1 : 0) + (r() < 0.2 ? 1 : 0);
    const prods = ['Savings', 'Current', 'Credit Card', 'Mortgage'];
    for (let k = 0; k < n; k++) {
      const seg = c.segment as string;
      accounts.push({ account_id: aid++, customer_id: c.customer_id, product: prods[k === 0 ? 0 : 1 + Math.floor(r() * 3)], opened_date: iso(D0 - Math.floor(r() * 2000) * DAY), balance: amt(r, seg === 'Private' ? 900000 : seg === 'Affluent' ? 120000 : 9000, 0.9) });
    }
  }
  const txns: Rows = [];
  const cats = ['Groceries', 'Dining', 'Transport', 'Utilities', 'Travel', 'Shopping', 'Salary', 'Transfer', 'Cash'];
  for (let i = 1; i <= 6000; i++) {
    const a = accounts[Math.floor(r() * accounts.length)];
    const day = Math.floor(r() * 181);
    const ms = D0 + day * DAY + Math.floor(r() * DAY);
    const cat = pick(r, cats, [16, 14, 12, 8, 5, 14, 6, 15, 10]);
    const credit = cat === 'Salary' || (cat === 'Transfer' && r() < 0.45);
    const abroad = cat === 'Travel' || r() < 0.06;
    const amount = cat === 'Salary' ? amt(r, 32000, 0.5) : cat === 'Travel' ? amt(r, 2400, 0.9) : cat === 'Transfer' ? amt(r, 5000, 1.2) : amt(r, 260, 0.9);
    txns.push({
      txn_id: 500000 + i, account_id: a.account_id, txn_ts: ts(ms), txn_date: iso(ms), amount, direction: credit ? 'credit' : 'debit',
      channel: pick(r, ['mobile', 'web', 'atm', 'branch'], [58, 20, 14, 8]), category: cat,
      merchant_country: abroad ? pick(r, COUNTRIES) : 'HK', is_flagged: amount > 20000 && !credit ? r() < 0.25 : r() < 0.006,
    });
  }
  out['bank.customers'] = customers; out['bank.accounts'] = accounts; out['bank.transactions'] = txns;

  /* ---------------- shop (e-commerce) ---------------- */
  r = rng(23);
  const pcat: [string, number, string[]][] = [
    ['Electronics', 380, ['Wireless Earbuds', 'Smart Watch', 'Tablet 11', 'Mechanical Keyboard', '4K Monitor', 'Power Bank']],
    ['Home', 70, ['Rice Cooker', 'Air Purifier', 'Desk Lamp', 'Bedding Set', 'Storage Box']],
    ['Beauty', 35, ['Sunscreen SPF50', 'Sheet Mask 10pk', 'Hair Serum', 'Cleanser']],
    ['Fashion', 55, ['Running Shoes', 'Rain Jacket', 'Canvas Tote', 'Linen Shirt']],
    ['Grocery', 12, ['Jasmine Rice 5kg', 'Instant Noodles 30pk', 'Oolong Tea', 'Oat Milk 6pk']],
  ];
  const products: Rows = []; let pid = 1;
  for (const [cat, med, names] of pcat) for (const n of names) { const price = amt(r, med, 0.4); products.push({ product_id: pid++, product_name: n, category: cat, unit_price: price, unit_cost: r2(price * (0.45 + r() * 0.3)) }); }
  const sc: Rows = [];
  for (let i = 1; i <= 400; i++) sc.push({ customer_id: i, country: pick(r, ['HK', 'SG', 'MY', 'TH', 'ID', 'PH'], [26, 20, 16, 14, 16, 8]), signup_date: iso(D0 - Math.floor(r() * 900) * DAY + 120 * DAY), tier: pick(r, ['Standard', 'Plus', 'VIP'], [72, 22, 6]) });
  const orders: Rows = []; const items: Rows = [];
  for (let i = 1; i <= 2400; i++) {
    const c = sc[Math.floor(Math.pow(r(), 1.6) * sc.length)];
    const day = Math.floor(r() * 181);
    const status = pick(r, ['delivered', 'shipped', 'cancelled', 'returned'], [82, 8, 6, 4]);
    orders.push({ order_id: 70000 + i, customer_id: c.customer_id, order_date: iso(D0 + day * DAY), status, channel: pick(r, ['app', 'web', 'marketplace'], [55, 30, 15]) });
    const n = 1 + Math.floor(r() * 3.2);
    const seen = new Set<number>();
    for (let k = 0; k < n; k++) {
      const p = products[Math.floor(r() * products.length)];
      if (seen.has(p.product_id as number)) continue; seen.add(p.product_id as number);
      items.push({ order_id: 70000 + i, product_id: p.product_id, quantity: 1 + Math.floor(r() * r() * 4), unit_price: p.unit_price, discount: pick(r, [0, 0.05, 0.1, 0.2], [60, 18, 14, 8]) });
    }
  }
  out['shop.customers'] = sc; out['shop.products'] = products; out['shop.orders'] = orders; out['shop.order_items'] = items;

  /* ---------------- pay (payment company) ---------------- */
  r = rng(37);
  const mccs = ['Food & Beverage', 'Retail', 'Travel', 'Gaming', 'Digital Goods', 'Remittance', 'Marketplace', 'Subscription'];
  const mnames = ['Lotus', 'Harbour', 'Orchid', 'Peak', 'Mango', 'Bamboo', 'Jade', 'Coral', 'Pearl', 'Tiger', 'Lantern', 'Delta', 'Nimbus', 'Atlas', 'Kopi', 'Sampan'];
  const merchants: Rows = [];
  for (let i = 1; i <= 120; i++) {
    const mcc = pick(r, mccs);
    merchants.push({ merchant_id: i, merchant_name: `${pick(r, mnames)} ${mcc.split(' ')[0]} ${100 + i}`, mcc_category: mcc, country: pick(r, ['HK', 'SG', 'ID', 'TH', 'MY', 'PH', 'VN'], [22, 22, 18, 12, 10, 9, 7]), onboarded_date: iso(D0 - Math.floor(r() * 1100) * DAY), risk_tier: pick(r, ['low', 'medium', 'high'], [62, 28, 10]) });
  }
  const mt: Rows = [];
  for (let i = 1; i <= 8000; i++) {
    const m = merchants[Math.floor(Math.pow(r(), 2.2) * merchants.length)];
    const day = Math.floor(r() * 181);
    const ms = D0 + day * DAY + Math.floor(r() * DAY);
    const method = pick(r, ['card', 'wallet', 'bank_transfer', 'stablecoin'], [52, 28, 12, 8]);
    const high = m.risk_tier === 'high';
    const amount = amt(r, m.mcc_category === 'Travel' ? 420 : m.mcc_category === 'Remittance' ? 600 : 48, 1.0);
    const fraud = r() < (high ? 0.035 : m.risk_tier === 'medium' ? 0.009 : 0.003) * (method === 'card' ? 1.4 : 0.8);
    const status = fraud && r() < 0.5 ? 'chargeback' : pick(r, ['approved', 'declined', 'refunded'], [88, high ? 14 : 7, 3]);
    const rate = method === 'card' ? 0.029 : method === 'wallet' ? 0.018 : method === 'stablecoin' ? 0.006 : 0.009;
    mt.push({ txn_id: 9000000 + i, merchant_id: m.merchant_id, txn_ts: ts(ms), txn_date: iso(ms), amount_usd: amount, currency: pick(r, ['USD', 'HKD', 'SGD', 'IDR', 'THB', 'USDC'], [30, 20, 18, 14, 10, 8]), method, status, fee_usd: status === 'declined' ? 0 : r2(amount * rate + 0.1), is_fraud: fraud });
  }
  out['pay.merchants'] = merchants; out['pay.merchant_txns'] = mt;

  /* ---------------- sales (regional sales performance) ---------------- */
  r = rng(53);
  const regions: [string, string[]][] = [['Greater China', ['HK', 'TW']], ['ASEAN', ['SG', 'ID', 'TH', 'MY', 'VN', 'PH']], ['ANZ', ['AU', 'NZ']], ['Japan & Korea', ['JP', 'KR']], ['India', ['IN']]];
  const reps: Rows = []; let rid = 1;
  for (const [region, cs] of regions) for (let k = 0; k < 5; k++) reps.push({ rep_id: rid++, rep_name: `${pick(r, GIVEN)} ${pick(r, SURNAMES)}`, region, country: pick(r, cs), quota_usd: Math.round((800000 + r() * 1400000) / 50000) * 50000 });
  const partners = ['Northwind Consulting', 'Meridian Digital', 'Kestrel Data', 'Banyan Systems', 'Summit Analytics'];
  const deals: Rows = [];
  for (let i = 1; i <= 900; i++) {
    const rep = reps[Math.floor(r() * reps.length)];
    const created = D0 - 60 * DAY + Math.floor(r() * 220) * DAY;
    const stage = pick(r, ['Closed Won', 'Closed Lost', 'Negotiation', 'Proposal', 'Qualified', 'Prospect'], [22, 24, 10, 14, 16, 14]);
    const closed = stage.startsWith('Closed');
    deals.push({
      deal_id: 3000 + i, rep_id: rep.rep_id, account_name: `${pick(r, mnames)} ${pick(r, ['Bank', 'Insurance', 'Retail', 'Logistics', 'Telecom', 'Manufacturing', 'Health'])} ${i % 97}`,
      industry: pick(r, ['Financial Services', 'Retail', 'Manufacturing', 'Telecom', 'Public Sector', 'Healthcare'], [28, 20, 18, 12, 10, 12]),
      product_line: pick(r, ['Data Analytics', 'Databases', 'AI Platform', 'Infrastructure', 'Workspace'], [26, 16, 24, 24, 10]),
      stage, amount_usd: Math.round(amt(r, 140000, 1.0) / 1000) * 1000, created_date: iso(created), close_date: closed ? iso(created + (20 + Math.floor(r() * 110)) * DAY) : null,
      partner: r() < 0.58 ? pick(r, partners) : null,
    });
  }
  out['sales.reps'] = reps; out['sales.deals'] = deals;
  return out;
}

const c = (name: string, type: ColumnMeta['type'], bytes: number, zh: string, en: string): ColumnMeta => ({ name, type, bytes, desc: { zh, en } });

export const DATASETS: DatasetMeta[] = [
  {
    schema: 'bank', title: { zh: '零售銀行', en: 'Retail bank' }, desc: { zh: '一間虛構銀行嘅客戶、戶口同交易流水。', en: 'Customers, accounts and transaction records of a fictional bank.' },
    tables: [
      { schema: 'bank', name: 'customers', desc: { zh: '客戶主檔（每個客一行）', en: 'Customer master (one row per customer)' }, sim: { rows: 4_000_000 },
        columns: [c('customer_id', 'INTEGER', 8, '客戶編號（主鍵）', 'Customer id (primary key)'), c('name', 'VARCHAR', 18, '姓名', 'Name'), c('segment', 'VARCHAR', 9, '客群：Mass / Affluent / Private', 'Segment'), c('city', 'VARCHAR', 12, '城市', 'City'), c('join_date', 'DATE', 8, '開戶日期', 'Join date')] },
      { schema: 'bank', name: 'accounts', desc: { zh: '戶口（一個客可以有多個）', en: 'Accounts (a customer may hold several)' }, sim: { rows: 7_000_000 },
        columns: [c('account_id', 'INTEGER', 8, '戶口編號（主鍵）', 'Account id (primary key)'), c('customer_id', 'INTEGER', 8, '所屬客戶（外鍵）', 'Owning customer (foreign key)'), c('product', 'VARCHAR', 12, '產品類別', 'Product type'), c('opened_date', 'DATE', 8, '開立日期', 'Opened date'), c('balance', 'DOUBLE', 8, '結餘', 'Balance')] },
      { schema: 'bank', name: 'transactions', desc: { zh: '交易流水（事實表，最大嗰張）', en: 'Transaction records (the fact table, by far the largest)' },
        sim: { rows: 3_000_000_000, partitionBy: 'txn_date', clusterBy: ['account_id'], from: '2026-01-01', to: '2026-06-30', clusterCard: 7_000_000 },
        columns: [c('txn_id', 'BIGINT', 8, '交易編號', 'Transaction id'), c('account_id', 'INTEGER', 8, '戶口（外鍵）', 'Account (foreign key)'), c('txn_ts', 'TIMESTAMP', 8, '交易時間', 'Timestamp'), c('txn_date', 'DATE', 8, '交易日期（分區欄）', 'Date (partition column)'), c('amount', 'DOUBLE', 8, '金額', 'Amount'), c('direction', 'VARCHAR', 7, 'debit / credit', 'debit / credit'), c('channel', 'VARCHAR', 8, '渠道', 'Channel'), c('category', 'VARCHAR', 11, '類別', 'Category'), c('merchant_country', 'VARCHAR', 4, '商戶所在地', 'Merchant country'), c('is_flagged', 'BOOLEAN', 1, '被風控標記', 'Flagged by risk rules')] },
    ],
  },
  {
    schema: 'shop', title: { zh: '電商平台', en: 'E-commerce' }, desc: { zh: '一個虛構電商嘅客戶、產品、訂單同訂單明細。', en: 'Customers, products, orders and order lines of a fictional online shop.' },
    tables: [
      { schema: 'shop', name: 'customers', desc: { zh: '客戶', en: 'Customers' }, sim: { rows: 30_000_000 }, columns: [c('customer_id', 'INTEGER', 8, '客戶編號', 'Customer id'), c('country', 'VARCHAR', 4, '國家／地區', 'Country'), c('signup_date', 'DATE', 8, '註冊日期', 'Signup date'), c('tier', 'VARCHAR', 9, '會員級別', 'Membership tier')] },
      { schema: 'shop', name: 'products', desc: { zh: '產品目錄', en: 'Product catalogue' }, sim: { rows: 500_000 }, columns: [c('product_id', 'INTEGER', 8, '產品編號', 'Product id'), c('product_name', 'VARCHAR', 22, '名稱', 'Name'), c('category', 'VARCHAR', 12, '類別', 'Category'), c('unit_price', 'DOUBLE', 8, '標價', 'List price'), c('unit_cost', 'DOUBLE', 8, '成本', 'Unit cost')] },
      { schema: 'shop', name: 'orders', desc: { zh: '訂單（每張單一行）', en: 'Orders (one row per order)' }, sim: { rows: 600_000_000, partitionBy: 'order_date', clusterBy: ['customer_id'], from: '2026-01-01', to: '2026-06-30', clusterCard: 30_000_000 }, columns: [c('order_id', 'INTEGER', 8, '訂單編號', 'Order id'), c('customer_id', 'INTEGER', 8, '客戶（外鍵）', 'Customer (foreign key)'), c('order_date', 'DATE', 8, '下單日期（分區欄）', 'Order date (partition column)'), c('status', 'VARCHAR', 10, '狀態', 'Status'), c('channel', 'VARCHAR', 12, '渠道', 'Channel')] },
      { schema: 'shop', name: 'order_items', desc: { zh: '訂單明細（每件貨一行）', en: 'Order lines (one row per product in an order)' }, sim: { rows: 1_500_000_000, clusterBy: ['order_id'], clusterCard: 600_000_000 }, columns: [c('order_id', 'INTEGER', 8, '訂單（外鍵）', 'Order (foreign key)'), c('product_id', 'INTEGER', 8, '產品（外鍵）', 'Product (foreign key)'), c('quantity', 'INTEGER', 8, '數量', 'Quantity'), c('unit_price', 'DOUBLE', 8, '成交單價', 'Unit price'), c('discount', 'DOUBLE', 8, '折扣率 0–1', 'Discount rate 0–1')] },
    ],
  },
  {
    schema: 'pay', title: { zh: '支付公司', en: 'Payment company' }, desc: { zh: '一間虛構支付公司嘅商戶同商戶交易（包括 stablecoin）。', en: 'Merchants and merchant transactions of a fictional payment company (stablecoin included).' },
    tables: [
      { schema: 'pay', name: 'merchants', desc: { zh: '商戶主檔', en: 'Merchant master' }, sim: { rows: 2_000_000 }, columns: [c('merchant_id', 'INTEGER', 8, '商戶編號', 'Merchant id'), c('merchant_name', 'VARCHAR', 24, '商戶名', 'Merchant name'), c('mcc_category', 'VARCHAR', 16, '行業類別', 'Merchant category'), c('country', 'VARCHAR', 4, '國家／地區', 'Country'), c('onboarded_date', 'DATE', 8, '上線日期', 'Onboarded date'), c('risk_tier', 'VARCHAR', 8, '風險級別', 'Risk tier')] },
      { schema: 'pay', name: 'merchant_txns', desc: { zh: '商戶交易（事實表）', en: 'Merchant transactions (fact table)' },
        sim: { rows: 12_000_000_000, partitionBy: 'txn_date', clusterBy: ['merchant_id'], from: '2026-01-01', to: '2026-06-30', clusterCard: 2_000_000 },
        columns: [c('txn_id', 'BIGINT', 8, '交易編號', 'Transaction id'), c('merchant_id', 'INTEGER', 8, '商戶（外鍵）', 'Merchant (foreign key)'), c('txn_ts', 'TIMESTAMP', 8, '交易時間', 'Timestamp'), c('txn_date', 'DATE', 8, '交易日期（分區欄）', 'Date (partition column)'), c('amount_usd', 'DOUBLE', 8, '金額（美元）', 'Amount in USD'), c('currency', 'VARCHAR', 5, '原幣種', 'Original currency'), c('method', 'VARCHAR', 12, '支付方式', 'Payment method'), c('status', 'VARCHAR', 11, '狀態', 'Status'), c('fee_usd', 'DOUBLE', 8, '手續費收入', 'Fee revenue'), c('is_fraud', 'BOOLEAN', 1, '事後確認為欺詐', 'Confirmed fraud')] },
    ],
  },
  {
    schema: 'sales', title: { zh: '區域銷售', en: 'Regional sales' }, desc: { zh: '一間虛構科技公司喺亞太區嘅銷售代表同 pipeline。', en: 'Sales reps and pipeline of a fictional technology company in APAC.' },
    tables: [
      { schema: 'sales', name: 'reps', desc: { zh: '銷售代表同 quota', en: 'Sales reps and quota' }, sim: { rows: 5_000 }, columns: [c('rep_id', 'INTEGER', 8, '代表編號', 'Rep id'), c('rep_name', 'VARCHAR', 16, '姓名', 'Name'), c('region', 'VARCHAR', 14, '區域', 'Region'), c('country', 'VARCHAR', 4, '國家／地區', 'Country'), c('quota_usd', 'INTEGER', 8, '半年 quota', 'Half-year quota')] },
      { schema: 'sales', name: 'deals', desc: { zh: '商機（pipeline）', en: 'Opportunities (pipeline)' }, sim: { rows: 4_000_000, partitionBy: 'created_date', clusterBy: ['rep_id'], from: '2025-11-02', to: '2026-06-09', clusterCard: 5_000 }, columns: [c('deal_id', 'INTEGER', 8, '商機編號', 'Deal id'), c('rep_id', 'INTEGER', 8, '負責代表（外鍵）', 'Owner rep (foreign key)'), c('account_name', 'VARCHAR', 22, '客戶名', 'Account'), c('industry', 'VARCHAR', 18, '行業', 'Industry'), c('product_line', 'VARCHAR', 14, '產品線', 'Product line'), c('stage', 'VARCHAR', 11, '階段', 'Stage'), c('amount_usd', 'INTEGER', 8, '金額', 'Amount'), c('created_date', 'DATE', 8, '建立日期（分區欄）', 'Created date (partition column)'), c('close_date', 'DATE', 8, '結案日期（未結案為 NULL）', 'Close date (NULL while open)'), c('partner', 'VARCHAR', 20, '合作 partner（冇就 NULL）', 'Partner attached (NULL if none)')] },
    ],
  },
];

export const ALL_TABLES: TableMeta[] = DATASETS.flatMap((d) => d.tables);
