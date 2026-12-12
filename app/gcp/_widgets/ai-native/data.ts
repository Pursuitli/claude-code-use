/* ------------------------------------------------------------------
   Fictional APAC partner-performance dataset for the Module 10 widgets.

   Everything here is INVENTED. Partner names, numbers, events and notes
   are illustrative; nothing describes a real company or any Google
   internal scorecard. The data is generated deterministically (seeded
   PRNG + error-diffusion rounding) and then a handful of explicit
   "events" are applied, so the guided investigations have real answers.

   Grain: partner x market x industry x quarter (performance rows) and
   partner x market x quarter (capacity rows).
------------------------------------------------------------------- */

export type PType = 'gsi' | 'rsi' | 'ai';
export type MarketId = 'HK' | 'SG' | 'ID' | 'TH' | 'MY' | 'VN' | 'AU';
export type IndustryId = 'fsi' | 'retail' | 'telco' | 'public';
export interface Bi { zh: string; en: string }

export const QUARTERS = ['25Q2', '25Q3', '25Q4', '26Q1', '26Q2', '26Q3'];
export const LAST_Q = QUARTERS.length - 1;

export const MARKETS: { id: MarketId; name: Bi; asean: boolean }[] = [
  { id: 'HK', name: { zh: '香港', en: 'Hong Kong' }, asean: false },
  { id: 'SG', name: { zh: '新加坡', en: 'Singapore' }, asean: true },
  { id: 'ID', name: { zh: '印尼', en: 'Indonesia' }, asean: true },
  { id: 'TH', name: { zh: '泰國', en: 'Thailand' }, asean: true },
  { id: 'MY', name: { zh: '馬來西亞', en: 'Malaysia' }, asean: true },
  { id: 'VN', name: { zh: '越南', en: 'Vietnam' }, asean: true },
  { id: 'AU', name: { zh: '澳洲', en: 'Australia' }, asean: false },
];
export const ASEAN: MarketId[] = MARKETS.filter((m) => m.asean).map((m) => m.id);

export const INDUSTRIES: { id: IndustryId; name: Bi }[] = [
  { id: 'fsi', name: { zh: '金融服務', en: 'Financial services' } },
  { id: 'retail', name: { zh: '零售消費', en: 'Retail & consumer' } },
  { id: 'telco', name: { zh: '電訊媒體', en: 'Telco & media' } },
  { id: 'public', name: { zh: '公營機構', en: 'Public sector' } },
];

export const PTYPES: { id: PType; name: Bi; short: string }[] = [
  { id: 'gsi', name: { zh: '全球 SI（GSI）', en: 'Global SI (GSI)' }, short: 'GSI' },
  { id: 'rsi', name: { zh: 'Region SI', en: 'Regional SI' }, short: 'Regional SI' },
  { id: 'ai', name: { zh: 'AI-native 精品', en: 'AI-native boutique' }, short: 'AI-native' },
];

type IndMix = Partial<Record<IndustryId, number>>;
export interface Partner {
  id: string; name: string; type: PType;
  /** quarter index of the first funded activity; 0 = tenured before the window */
  since: number;
  /** quarterly growth of new qualified opportunities */
  g: number;
  /** multiplier on pilot -> production conversion */
  p2p: number;
  markets: { m: MarketId; scale: number; inds: IndMix }[];
}

/* scale = qualified opportunities per quarter at the start of the window */
export const PARTNERS: Partner[] = [
  { id: 'calloway', name: 'Calloway Global Services', type: 'gsi', since: 0, g: 1.03, p2p: 0.95, markets: [
    { m: 'SG', scale: 20, inds: { fsi: 0.5, telco: 0.3, public: 0.2 } }, { m: 'AU', scale: 18, inds: { fsi: 0.4, retail: 0.3, public: 0.3 } },
    { m: 'HK', scale: 10, inds: { fsi: 0.7, retail: 0.3 } }, { m: 'ID', scale: 8, inds: { telco: 0.6, fsi: 0.4 } } ] },
  { id: 'brightmoor', name: 'Brightmoor Consulting', type: 'gsi', since: 0, g: 1.02, p2p: 0.75, markets: [
    { m: 'SG', scale: 14, inds: { fsi: 0.6, public: 0.4 } }, { m: 'ID', scale: 16, inds: { public: 0.45, telco: 0.3, fsi: 0.25 } },
    { m: 'TH', scale: 8, inds: { fsi: 0.5, retail: 0.5 } }, { m: 'MY', scale: 8, inds: { fsi: 0.5, public: 0.5 } } ] },
  { id: 'stenhouse', name: 'Stenhouse Technology', type: 'gsi', since: 0, g: 1.03, p2p: 1.0, markets: [
    { m: 'AU', scale: 20, inds: { public: 0.4, fsi: 0.35, retail: 0.25 } }, { m: 'SG', scale: 10, inds: { telco: 0.5, fsi: 0.5 } },
    { m: 'HK', scale: 8, inds: { fsi: 0.6, telco: 0.4 } } ] },
  { id: 'orrin', name: 'Orrin & Vale', type: 'gsi', since: 0, g: 1.03, p2p: 0.9, markets: [
    { m: 'HK', scale: 12, inds: { fsi: 0.7, public: 0.3 } }, { m: 'SG', scale: 10, inds: { fsi: 0.6, retail: 0.4 } },
    { m: 'MY', scale: 8, inds: { telco: 0.5, fsi: 0.5 } }, { m: 'VN', scale: 8, inds: { fsi: 0.5, telco: 0.5 } } ] },
  { id: 'harbourline', name: 'Harbourline Cloud', type: 'rsi', since: 0, g: 1.04, p2p: 1.0, markets: [
    { m: 'HK', scale: 30, inds: { fsi: 0.8, retail: 0.2 } }, { m: 'SG', scale: 8, inds: { fsi: 0.5, retail: 0.5 } } ] },
  { id: 'nusa', name: 'Nusa Data Works', type: 'rsi', since: 0, g: 1.13, p2p: 1.0, markets: [
    { m: 'ID', scale: 16, inds: { retail: 0.45, telco: 0.35, fsi: 0.2 } }, { m: 'MY', scale: 10, inds: { retail: 0.6, fsi: 0.4 } } ] },
  { id: 'chaophraya', name: 'Chao Phraya Systems', type: 'rsi', since: 0, g: 1.09, p2p: 1.25, markets: [
    { m: 'TH', scale: 24, inds: { retail: 0.4, telco: 0.3, fsi: 0.3 } }, { m: 'VN', scale: 8, inds: { retail: 0.6, telco: 0.4 } } ] },
  { id: 'mekong', name: 'Mekong Stack', type: 'rsi', since: 3, g: 1.1, p2p: 0.9, markets: [
    { m: 'VN', scale: 26, inds: { fsi: 0.4, retail: 0.35, telco: 0.25 } } ] },
  { id: 'coolabah', name: 'Coolabah Data', type: 'rsi', since: 0, g: 1.05, p2p: 1.05, markets: [
    { m: 'AU', scale: 22, inds: { retail: 0.45, public: 0.3, fsi: 0.25 } } ] },
  { id: 'kestrel', name: 'Kestrel Agents', type: 'ai', since: 0, g: 1.04, p2p: 1.3, markets: [
    { m: 'SG', scale: 4, inds: { fsi: 0.5, retail: 0.5 } }, { m: 'HK', scale: 3, inds: { retail: 1 } } ] },
  { id: 'tidepool', name: 'Tidepool AI', type: 'ai', since: 0, g: 1.06, p2p: 0.9, markets: [
    { m: 'AU', scale: 10, inds: { retail: 0.6, telco: 0.4 } }, { m: 'SG', scale: 6, inds: { telco: 0.5, retail: 0.5 } } ] },
  { id: 'ninefold', name: 'Ninefold Labs', type: 'ai', since: 3, g: 1.1, p2p: 0.9, markets: [
    { m: 'VN', scale: 14, inds: { retail: 0.6, fsi: 0.4 } }, { m: 'TH', scale: 7, inds: { retail: 1 } } ] },
];
export const PARTNER_BY_ID: Record<string, Partner> = Object.fromEntries(PARTNERS.map((p) => [p.id, p]));

export interface Row {
  p: string; m: MarketId; ind: IndustryId; q: number;
  sourced: number; influenced: number;
  qualified: number; workshops: number; pilots: number; goLives: number;
  wsCost: number; pilotCost: number; consumption: number;
}
export interface Cap { p: string; m: MarketId; q: number; certified: number; bench: number; regHours: number; csat: number; csatN: number }

/* ---- model parameters (all illustrative; shown in the widget caption) ---- */
export const MODEL = {
  wsRate: { gsi: 0.45, rsi: 0.5, ai: 0.55 } as Record<PType, number>,        // qualified -> funded workshop
  w2pTenured: 0.55,                                                           // workshop -> pilot, tenured partner
  w2pNew: [0.12, 0.22, 0.34],                                                  // workshop -> pilot in a new partner's 1st, 2nd, 3rd quarter
  p2p: { fsi: 0.27, retail: 0.52, telco: 0.48, public: 0.45 } as Record<IndustryId, number>, // pilot -> production
  wsUnit: { gsi: 20000, rsi: 13000, ai: 11000 } as Record<PType, number>,     // funded cost per workshop, US$
  pilotUnit: { gsi: 70000, rsi: 45000, ai: 38000 } as Record<PType, number>,  // funded cost per pilot, US$
  deal: { gsi: 900000, rsi: 380000, ai: 260000 } as Record<PType, number>,    // pipeline per qualified opportunity
  dealInd: { fsi: 1.3, retail: 0.8, telco: 1.1, public: 1.2 } as Record<IndustryId, number>,
  sourcedShare: { gsi: 0.3, rsi: 0.7, ai: 0.6 } as Record<PType, number>,
  base: { gsi: 300000, rsi: 170000, ai: 90000 } as Record<PType, number>,     // starting quarterly consumption per unit of scale
  ramp: { gsi: 85000, rsi: 55000, ai: 45000 } as Record<PType, number>,       // quarterly consumption added per go-live, next quarter on
  drift: -0.012,                                                              // organic change of the installed base per quarter (optimisation)
};

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
/** Rounds a series to integers while carrying the remainder forward, so ratios stay close to the model. */
function diffuser(start = 0.5) { let c = start; return (x: number) => { const v = Math.max(0, Math.floor(x + c)); c = x + c - v; return v; }; }

/* Events applied on top of the model. Each one also appears in NOTES. */
const NUSA_P2P = [1, 1, 0.95, 0.8, 0.6, 0.45];   // delivery starved of bench
const RETAG_FROM = 4;                              // 26Q2: influenced-tagging rule change, Indonesia CRM, Brightmoor
const RETAG_MULT = 3.4;
const MEGA = { p: 'brightmoor', m: 'ID' as MarketId, ind: 'public' as IndustryId, q: 5, amount: 22_000_000 };
export const SLIP = { p: 'harbourline', m: 'HK' as MarketId, ind: 'fsi' as IndustryId, q: 5, goLives: 4 };

function build(): { rows: Row[]; caps: Cap[] } {
  const rnd = mulberry32(20261212);
  const noise = (amp: number) => 1 + (rnd() * 2 - 1) * amp;
  const rows: Row[] = []; const caps: Cap[] = [];
  for (const P of PARTNERS) {
    for (const pm of P.markets) {
      for (const ind of Object.keys(pm.inds) as IndustryId[]) {
        const w = pm.inds[ind]!;
        const dQ = diffuser(), dW = diffuser(), dP = diffuser(P.since > 0 ? 0.25 : 0.5), dG = diffuser();
        let cons = P.since > 0 ? 0 : pm.scale * w * MODEL.base[P.type] * MODEL.dealInd[ind] * noise(0.08);
        let prevGo = 0;
        for (let q = 0; q < QUARTERS.length; q++) {
          if (q < P.since) continue;
          const age = q - P.since;
          const qualifiedX = pm.scale * w * Math.pow(P.g, P.since > 0 ? age : q) * noise(0.05);
          const qualified = dQ(qualifiedX);
          const workshops = dW(qualified * MODEL.wsRate[P.type]);
          const w2p = (P.since > 0 ? MODEL.w2pNew[Math.min(age, 2)] : MODEL.w2pTenured) + (pm.m === 'VN' || pm.m === 'SG' ? 0.03 : 0);
          const pilots = dP(workshops * w2p * noise(0.04));
          let p2p = MODEL.p2p[ind] * P.p2p;
          if (P.id === 'harbourline' && ind === 'fsi') p2p = 0.62;       // the one partner that converts FSI pilots
          if (P.id === 'nusa') p2p *= NUSA_P2P[q];
          let goLives = dG(pilots * p2p);
          if (P.id === SLIP.p && pm.m === SLIP.m && ind === SLIP.ind && q === SLIP.q) goLives = Math.max(1, goLives - SLIP.goLives);
          const pipe = qualified * MODEL.deal[P.type] * MODEL.dealInd[ind] * noise(0.06);
          const sourced = pipe * Math.min(0.9, MODEL.sourcedShare[P.type] * noise(0.12));
          let influenced = pipe - sourced;
          if (P.id === 'brightmoor' && pm.m === 'ID' && q >= RETAG_FROM) influenced *= RETAG_MULT;
          if (P.id === MEGA.p && pm.m === MEGA.m && ind === MEGA.ind && q === MEGA.q) influenced += MEGA.amount;
          cons = cons * (1 + MODEL.drift) + prevGo * MODEL.ramp[P.type] * MODEL.dealInd[ind];
          prevGo = goLives;
          rows.push({ p: P.id, m: pm.m, ind, q, sourced: Math.round(sourced), influenced: Math.round(influenced), qualified, workshops, pilots, goLives,
            wsCost: workshops * MODEL.wsUnit[P.type], pilotCost: pilots * MODEL.pilotUnit[P.type], consumption: Math.round(cons) });
        }
      }
      /* capacity: partner x market x quarter */
      const isNew = P.since > 0;
      const cert0 = isNew ? 5 : Math.max(6, Math.round(pm.scale * (P.type === 'gsi' ? 2.6 : P.type === 'rsi' ? 1.7 : 2.2)));
      const baseReg = P.id === 'brightmoor' ? 52 : P.id === 'chaophraya' ? 15 : P.id === 'harbourline' ? 16 : P.type === 'gsi' ? 38 : P.type === 'rsi' ? 24 : 19;
      const baseCsat = P.id === 'harbourline' ? 4.7 : P.id === 'chaophraya' ? 4.6 : P.id === 'brightmoor' ? 4.0 : P.type === 'ai' ? 4.5 : 4.3;
      for (let q = P.since; q < QUARTERS.length; q++) {
        const age = q - P.since;
        let certified = Math.round(cert0 * Math.pow(isNew ? 1.3 : P.id === 'chaophraya' ? 1.07 : 1.03, age));
        let bench = Math.max(1, Math.round(certified * (P.type === 'gsi' ? 0.1 : P.type === 'rsi' ? 0.13 : 0.09) * noise(0.15)));
        let regHours = Math.round(baseReg * noise(0.12));
        let csat = Math.round((baseCsat + (rnd() - 0.5) * 0.16) * 10) / 10;
        if (P.id === 'nusa') {
          certified = cert0;
          bench = (pm.m === 'ID' ? [3, 2, 2, 1, 0, 0] : [2, 2, 1, 0, 0, 0])[q];
          regHours = [20, 24, 31, 44, 61, 74][q] + (pm.m === 'MY' ? 3 : 0);
          csat = [4.5, 4.4, 4.3, 4.1, 3.9, 3.8][q];
        }
        if (P.id === 'kestrel') bench = pm.m === 'SG' ? 1 : 0;
        if (P.id === 'chaophraya' && pm.m === 'TH') bench = [6, 6, 7, 8, 8, 9][q];
        const csatN = Math.max(2, Math.round(pm.scale * (isNew ? 0.15 : 0.45) * noise(0.2)));
        caps.push({ p: P.id, m: pm.m, q, certified, bench, regHours, csat, csatN });
      }
    }
  }
  return { rows, caps };
}

const BUILT = build();
export const ROWS: Row[] = BUILT.rows;
export const CAPS: Cap[] = BUILT.caps;

/* ---- annotations a governed scorecard would carry (the change log) ---- */
export interface Note { id: string; q: number; m?: MarketId; p?: string; kind: 'definition' | 'deal' | 'timing' | 'roster' | 'context'; text: Bi }
export const NOTES: Note[] = [
  { id: 'retag', q: RETAG_FROM, m: 'ID', p: 'brightmoor', kind: 'definition', text: {
    zh: '印尼 CRM 由 26Q2 起改咗 influenced pipeline 嘅標記規則：只要 opportunity 有一次 partner 會議紀錄就算 influenced（之前要有登記咗嘅 co-sell 角色）。Brightmoor 喺印尼嘅 influenced pipeline 因此唔可以同 26Q1 或之前直接比較。',
    en: 'From 26Q2 the Indonesia CRM changed its influenced-pipeline tagging rule: any opportunity with one logged partner meeting now counts as influenced (previously a registered co-sell role was required). Brightmoor\'s Indonesia influenced pipeline is not comparable with 26Q1 or earlier.' } },
  { id: 'mega', q: MEGA.q, m: 'ID', p: 'brightmoor', kind: 'deal', text: {
    zh: '26Q3 有一單 US$22.0M 嘅印尼公營機構 opportunity 以 influenced identity 入咗 Qualified 階段。仲未開 workshop，未有 pilot。',
    en: 'In 26Q3 a single US$22.0M Indonesian public-sector opportunity entered at stage Qualified, tagged influenced. No workshop or pilot yet.' } },
  { id: 'slip', q: SLIP.q, m: 'HK', p: 'harbourline', kind: 'timing', text: {
    zh: '一間香港虛擬銀行嘅項目（同一份 SOW 之下 4 個 pilot）原定 26Q3 go-live，因為等監管通知程序，改到 26Q4。Pilot 仍然進行緊，客戶冇取消。',
    en: 'One Hong Kong virtual-bank programme (4 pilots under one SOW) was due to go live in 26Q3 and moved to 26Q4 pending a regulatory notification. The pilots are still running; the customer has not cancelled.' } },
  { id: 'roster', q: 3, kind: 'roster', text: {
    zh: 'Mekong Stack（越南）同 Ninefold Labs（越南、泰國）喺 26Q1 加入，第一批 funded workshop 喺同一季。',
    en: 'Mekong Stack (Vietnam) and Ninefold Labs (Vietnam, Thailand) were onboarded in 26Q1; their first funded workshops ran that quarter.' } },
  { id: 'nusa', q: 4, p: 'nusa', kind: 'roster', text: {
    zh: 'Nusa Data Works 喺 26Q1 走咗兩位 delivery lead；由 26Q2 起報告 bench 為 0，三個已批嘅 pilot 未有人手開工。',
    en: 'Nusa Data Works lost two delivery leads in 26Q1; reported bench is 0 from 26Q2 and three approved pilots have no team assigned.' } },
  { id: 'bkk', q: 3, m: 'TH', kind: 'context', text: {
    zh: '背景（真實 event）：Google Cloud 曼谷 region 喺 2026 年 1 月啟用，泰國受監管行業嘅 data residency 障礙細咗。',
    en: 'Context (a real event): the Google Cloud Bangkok region went live in January 2026, lowering the data-residency barrier for regulated Thai industries.' } },
];

/* ---------------- aggregation helpers ---------------- */

export interface Filters { market: 'ALL' | 'ASEAN' | MarketId; ptype: 'ALL' | PType; industry: 'ALL' | IndustryId; from: number; to: number }
export const DEFAULT_FILTERS: Filters = { market: 'ALL', ptype: 'ALL', industry: 'ALL', from: LAST_Q - 1, to: LAST_Q };

export function marketOk(f: Pick<Filters, 'market'>, m: MarketId) { return f.market === 'ALL' || (f.market === 'ASEAN' ? ASEAN.includes(m) : f.market === m); }
export function dimOk(f: Filters, r: { p: string; m: MarketId; ind?: IndustryId }) {
  return marketOk(f, r.m) && (f.ptype === 'ALL' || PARTNER_BY_ID[r.p].type === f.ptype) && (f.industry === 'ALL' || r.ind === undefined || r.ind === f.industry);
}
export function select(f: Filters, from = f.from, to = f.to): Row[] { return ROWS.filter((r) => r.q >= from && r.q <= to && dimOk(f, r)); }

export interface Agg { sourced: number; influenced: number; pipeline: number; qualified: number; workshops: number; pilots: number; goLives: number; invest: number; consumption: number }
export function agg(rows: Row[]): Agg {
  const a: Agg = { sourced: 0, influenced: 0, pipeline: 0, qualified: 0, workshops: 0, pilots: 0, goLives: 0, invest: 0, consumption: 0 };
  for (const r of rows) {
    a.sourced += r.sourced; a.influenced += r.influenced; a.qualified += r.qualified; a.workshops += r.workshops; a.pilots += r.pilots;
    a.goLives += r.goLives; a.invest += r.wsCost + r.pilotCost; a.consumption += r.consumption;
  }
  a.pipeline = a.sourced + a.influenced;
  return a;
}
export const ratio = (a: number, b: number) => (b > 0 ? a / b : NaN);
export const delta = (now: number, prev: number) => (prev > 0 && Number.isFinite(now) ? now / prev - 1 : NaN);

/** The equal-length period immediately before [from, to]; null if it falls outside the data. */
export function priorRange(f: Filters): { from: number; to: number } | null {
  const len = f.to - f.from + 1; const from = f.from - len;
  return from < 0 ? null : { from, to: f.from - 1 };
}

export interface CapAgg { certified: number; bench: number; regHours: number; csat: number; csatN: number }
/** Capacity: headcount and bench are stocks (taken at quarter `to`); response time is a plain mean and CSAT a response-weighted mean over the range. Industry does not apply. */
export function capAgg(f: Filters, from = f.from, to = f.to, partner?: string): CapAgg {
  const c = CAPS.filter((x) => x.q >= from && x.q <= to && dimOk(f, x) && (!partner || x.p === partner));
  const end = c.filter((x) => x.q === to);
  const n = c.reduce((s, x) => s + x.csatN, 0);
  return {
    certified: end.reduce((s, x) => s + x.certified, 0), bench: end.reduce((s, x) => s + x.bench, 0),
    regHours: c.length ? c.reduce((s, x) => s + x.regHours, 0) / c.length : NaN,
    csat: n ? c.reduce((s, x) => s + x.csat * x.csatN, 0) / n : NaN, csatN: n,
  };
}

export function groupBy<K extends string>(rows: Row[], key: (r: Row) => K): Record<K, Agg> {
  const buckets = {} as Record<K, Row[]>;
  for (const r of rows) (buckets[key(r)] ??= []).push(r);
  const out = {} as Record<K, Agg>;
  for (const k of Object.keys(buckets) as K[]) out[k] = agg(buckets[k]);
  return out;
}
export const isNewPartner = (id: string) => PARTNER_BY_ID[id].since > 0;
export const ALL: Filters = { market: 'ALL', ptype: 'ALL', industry: 'ALL', from: 0, to: LAST_Q };
