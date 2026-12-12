/* Pure arithmetic behind the partners/* calculators. No React here so every
   formula can be checked in isolation. All money in USD; all numbers are
   illustrative inputs chosen by the learner. */

export const HOURS_PER_WEEK = 40;
export const WORK_DAYS = 260; // 52 weeks x 5 days
export const HOURS_PER_DAY = 8;

/* ---------- 1. T&M project P&L ---------- */
export interface ProjectIn { team: number; weeks: number; util: number; rate: number; realisation: number; costRate: number }
export function projectPnl(i: ProjectIn) {
  const available = i.team * i.weeks * HOURS_PER_WEEK;
  const billable = available * i.util;
  const revenue = billable * i.rate * i.realisation;
  const cost = available * i.costRate; // people are paid for every hour, billed or not
  const gp = revenue - cost;
  const fullRevenue = available * i.rate * i.realisation;
  return { available, billable, revenue, cost, gp, margin: revenue > 0 ? gp / revenue : 0, breakEvenUtil: fullRevenue > 0 ? cost / fullRevenue : 0 };
}

/* ---------- 2. Engineer utilization over a year ---------- */
export interface UtilIn { leave: number; training: number; internal: number; bench: number; rate: number; realisation: number; costYear: number; heads: number }
export function utilization(i: UtilIn) {
  const availableDays = Math.max(1, WORK_DAYS - i.leave);
  const billableDays = Math.max(0, availableDays - i.training - i.internal - i.bench);
  const availableHours = availableDays * HOURS_PER_DAY;
  const billableHours = billableDays * HOURS_PER_DAY;
  const util = billableHours / availableHours;
  const revenue = billableHours * i.rate * i.realisation;
  const gp = revenue - i.costYear;
  const fullRevenue = availableHours * i.rate * i.realisation;
  return {
    availableDays, billableDays, availableHours, billableHours, util,
    utilOn2000: billableHours / 2000,
    revenue, gp, margin: revenue > 0 ? gp / revenue : 0,
    breakEvenUtil: fullRevenue > 0 ? i.costYear / fullRevenue : 0,
    firmRevenue: revenue * i.heads, firmGp: gp * i.heads,
    benchDayCost: HOURS_PER_DAY * i.rate * i.realisation,
    marginAt: (u: number) => (u > 0 && fullRevenue > 0 ? 1 - i.costYear / (fullRevenue * u) : 0),
  };
}

/* ---------- 3. Fixed-price project ---------- */
export interface FixedIn { price: number; estHours: number; costRate: number; overrun: number; recovered: number; ai: number }
/** Illustrative outcome distribution: overrun vs estimate, with a probability. */
export const OVERRUN_CASES = [
  { o: -0.1, p: 0.10 }, { o: 0, p: 0.25 }, { o: 0.1, p: 0.25 }, { o: 0.25, p: 0.20 }, { o: 0.5, p: 0.15 }, { o: 1, p: 0.05 },
];
export function fixedPrice(i: FixedIn) {
  const impliedRate = i.estHours > 0 ? i.price / i.estHours : 0;
  const one = (overrun: number) => {
    const actualHours = i.estHours * (1 + overrun) * (1 - i.ai);
    const overrunHours = Math.max(0, actualHours - i.estHours);
    const coRevenue = overrunHours * i.recovered * impliedRate; // change orders billed at the implied rate
    const revenue = i.price + coRevenue;
    const cost = actualHours * i.costRate;
    const gp = revenue - cost;
    return { actualHours, overrunHours, coRevenue, revenue, cost, gp, margin: revenue > 0 ? gp / revenue : 0 };
  };
  const now = one(i.overrun);
  const plannedCost = i.estHours * i.costRate;
  const cases = OVERRUN_CASES.map((c) => ({ ...c, ...one(c.o) }));
  const expGp = cases.reduce((a, c) => a + c.p * c.gp, 0);
  const expRev = cases.reduce((a, c) => a + c.p * c.revenue, 0);
  const tmRevenue = now.actualHours * impliedRate;
  return {
    ...now, impliedRate, plannedCost,
    plannedMargin: i.price > 0 ? (i.price - plannedCost) / i.price : 0,
    breakEvenOverrun: plannedCost > 0 ? i.price / plannedCost - 1 : 0,
    cases, expectedGp: expGp, expectedMargin: expRev > 0 ? expGp / expRev : 0,
    lossProb: cases.reduce((a, c) => a + (c.gp < 0 ? c.p : 0), 0),
    tm: { revenue: tmRevenue, gp: tmRevenue - now.cost, margin: impliedRate > 0 ? 1 - i.costRate / impliedRate : 0 },
  };
}

/* ---------- 4. Partner services revenue per $ of cloud spend ---------- */
/** Canalys (commissioned with Google Cloud, 2025): share of the "up to $7.05" multiplier by lifecycle stage. */
export const STAGES = [
  { id: 'advise', share: 0.11 }, { id: 'design', share: 0.25 }, { id: 'procure', share: 0.05 },
  { id: 'build', share: 0.24 }, { id: 'adopt', share: 0.17 }, { id: 'manage', share: 0.18 },
] as const;
export type StageId = (typeof STAGES)[number]['id'];
export const CANALYS_MAX = 7.05;
export const CANALYS_Y1 = 0.516;
export interface PartnerRevIn { spend3y: number; multiplier: number; covered: Record<StageId, boolean>; svcMargin: number; resale: boolean; resaleMargin: number }
export function partnerRevenue(i: PartnerRevIn) {
  const coveredShare = STAGES.reduce((a, s) => a + (i.covered[s.id] ? s.share : 0), 0);
  const byStage = STAGES.map((s) => ({ id: s.id, share: s.share, revenue: i.covered[s.id] ? i.spend3y * i.multiplier * s.share : 0 }));
  const services = i.spend3y * i.multiplier * coveredShare;
  const servicesGp = services * i.svcMargin;
  const resaleGp = i.resale ? i.spend3y * i.resaleMargin : 0;
  return { coveredShare, effectiveMultiplier: i.multiplier * coveredShare, byStage, services, servicesGp, resaleGp, totalGp: servicesGp + resaleGp, year1: services * CANALYS_Y1 };
}

/* ---------- 5. Hyperscaler consumption ramp ---------- */
export interface ConsumptionIn { steady: number; pilotPct: number; goLive: number; ramp: number; commitYear: number; gm: number }
export const TERM_MONTHS = 36;
export function consumptionAt(i: ConsumptionIn, m: number) {
  const pilot = i.steady * i.pilotPct;
  if (m <= i.goLive) return pilot;
  const f = i.ramp <= 0 ? 1 : Math.min(1, (m - i.goLive) / i.ramp);
  return pilot + (i.steady - pilot) * f;
}
export function consumption(i: ConsumptionIn) {
  const series = Array.from({ length: TERM_MONTHS }, (_, k) => consumptionAt(i, k + 1));
  const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
  const y1 = sum(series.slice(0, 12));
  const total = sum(series);
  const commitMonth = i.commitYear / 12;
  const cross = series.findIndex((v) => v >= commitMonth);
  const slipped = sum(Array.from({ length: TERM_MONTHS }, (_, k) => consumptionAt({ ...i, goLive: i.goLive + 3 }, k + 1)));
  return {
    series, y1, total, commitMonth, commitTotal: i.commitYear * 3,
    y1Gap: y1 - i.commitYear, termGap: total - i.commitYear * 3,
    crossMonth: cross < 0 ? null : cross + 1,
    gp: total * i.gm, slipLoss: total - slipped,
  };
}

/* ---------- 6. Pre-sales investment payback ---------- */
export interface PresalesIn { funding: number; partnerCost: number; pWin: number; pocMonths: number; buildMonths: number; steady: number; gm: number; sow: number; svcMargin: number }
export const HORIZON = 24;
export function presales(i: PresalesIn) {
  const goLive = i.pocMonths + i.buildMonths;
  const gMonthlyGp = i.steady * i.gm;
  const gExpected = i.pWin * gMonthlyGp;
  const sowGp = i.sow * i.svcMargin;
  const pMonthly = i.buildMonths > 0 ? sowGp / i.buildMonths : 0;
  const pExpected = i.pWin * pMonthly;
  const gPayIfWin = gMonthlyGp > 0 ? i.funding / gMonthlyGp : Infinity;
  const gPayRisk = gExpected > 0 ? i.funding / gExpected : Infinity;
  const pPayRiskRaw = pExpected > 0 ? i.partnerCost / pExpected : Infinity;
  const pPayRisk = pPayRiskRaw <= i.buildMonths ? pPayRiskRaw : Infinity; // model has no partner income after the SOW ends
  const g = (m: number) => -i.funding + gExpected * Math.max(0, m - goLive);
  const p = (m: number) => -i.partnerCost + pExpected * Math.min(i.buildMonths, Math.max(0, m - i.pocMonths));
  const series = Array.from({ length: HORIZON + 1 }, (_, m) => ({ m, google: g(m), partner: p(m) }));
  return {
    goLive, gMonthlyGp, gExpected, gPayIfWin, gPayRisk, gCalendar: goLive + gPayRisk,
    sowGp, pMonthly, pExpected, pPayRisk, pCalendar: i.pocMonths + pPayRisk,
    pExpectedNet: i.pWin * sowGp - i.partnerCost,
    fundingPerWin: i.pWin > 0 ? i.funding / i.pWin : Infinity,
    roi24: i.funding > 0 ? (gExpected * Math.max(0, HORIZON - goLive)) / i.funding : 0,
    series,
  };
}

/* ---------- Pyramid / leverage ---------- */
export const YEAR_HOURS = 2000;
export const FIXED_LAYERS = {
  partner: { rate: 400, cost: 220, util: 0.3 },
  manager: { rate: 220, cost: 120, util: 0.7 },
  offshore: { rate: 45, cost: 18 },
  consultantUtil: 0.85,
};
export interface PyramidIn { managers: number; consultants: number; rate: number; cost: number; offshore: number; ai: number; model: 'tm' | 'fp' }
export function pyramid(i: PyramidIn) {
  const F = FIXED_LAYERS; const H = YEAR_HOURS;
  const layer = (n: number, rate: number, cost: number, util: number) => ({ heads: n, revenue: n * H * util * rate, cost: n * H * cost });
  const partner = layer(1, F.partner.rate, F.partner.cost, F.partner.util);
  const mgr = layer(i.managers, F.manager.rate, F.manager.cost, F.manager.util);
  // consultant layers before AI (this is the work the client is buying)
  const onPre = layer(i.consultants * (1 - i.offshore), i.rate, i.cost, F.consultantUtil);
  const offPre = layer(i.consultants * i.offshore, F.offshore.rate, F.offshore.cost, F.consultantUtil);
  const k = 1 - i.ai; // AI-assisted delivery needs this share of the junior hours
  const on = { heads: onPre.heads * k, cost: onPre.cost * k, revenue: i.model === 'fp' ? onPre.revenue : onPre.revenue * k };
  const off = { heads: offPre.heads * k, cost: offPre.cost * k, revenue: i.model === 'fp' ? offPre.revenue : offPre.revenue * k };
  const layers = { partner, mgr, on, off };
  const all = [partner, mgr, on, off];
  const revenue = all.reduce((a, l) => a + l.revenue, 0);
  const cost = all.reduce((a, l) => a + l.cost, 0);
  const heads = all.reduce((a, l) => a + l.heads, 0);
  return { layers, revenue, cost, gp: revenue - cost, margin: revenue > 0 ? (revenue - cost) / revenue : 0, heads, leverage: heads - 1, revPerHead: heads > 0 ? revenue / heads : 0 };
}

/** Series colours for the "where the days go" strip, in fixed order. */
export const SERIES_DAYS = ['var(--color-s1)', 'var(--color-s2)', 'var(--color-s3)', 'var(--color-s4)', 'var(--color-s5)'];
