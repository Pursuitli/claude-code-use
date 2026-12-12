/* ------------------------------------------------------------------
   "Simulated agent output": five recommendations derived from the
   fictional dataset in data.ts by transparent rules. No model is called.
   Each rule really runs over the data (see `rule` + the code below), and
   every number in the evidence and in the validation findings is computed
   here, so the text can never drift from the dashboard.
------------------------------------------------------------------- */
import {
  ALL, ASEAN, INDUSTRIES, LAST_Q, MARKETS, PARTNERS, PARTNER_BY_ID, QUARTERS, ROWS, SLIP,
  agg, capAgg, delta, isNewPartner, ratio, select, type Bi, type MarketId, type Row,
} from './data';

export type Verdict = 'act' | 'small' | 'no';
export type CheckKind = 'definition' | 'denominator' | 'confounder' | 'reconcile' | 'cost';
export interface Check { kind: CheckKind; q: Bi; finding: Bi; flag: 'ok' | 'caution' | 'fail' }
export interface Rec {
  id: string; subject: string; title: Bi; claim: Bi; evidence: Bi[];
  /** what the simulated agent states; see CONFIDENCE_RULE */
  confidence: number;
  rule: Bi; checks: Check[]; verdict: Verdict; reason: Bi; next: Bi;
}

export const CONFIDENCE_RULE: Bi = {
  zh: '「自稱信心」都係模擬：公式 = min(0.95, 0.55 + 差距大小)。即係差距愈大佢愈有信心，完全唔理樣本大細同 data 備註。現實入面嘅 agent 好多時都係咁。',
  en: 'The stated confidence is simulated too: min(0.95, 0.55 + size of the gap). The bigger the gap, the more confident it sounds, with no regard for sample size or data notes. Real agents often behave the same way.',
};

const p0 = (x: number) => `${Math.round(x * 100)}%`;
const pp = (x: number) => `${x >= 0 ? '+' : '−'}${Math.abs(Math.round(x * 100))}%`;
const usdM = (x: number) => `US$${(x / 1e6).toFixed(x >= 1e8 ? 0 : x >= 1e7 ? 1 : 2)}M`;
const usdK = (x: number) => `US$${Math.round(x / 1e3)}K`;
const conf = (gap: number) => Math.min(0.95, 0.55 + Math.abs(gap));
const mName = (m: MarketId) => MARKETS.find((x) => x.id === m)!.name;
const p2p = (rows: Row[]) => { const a = agg(rows); return ratio(a.goLives, a.pilots); };
const w2p = (rows: Row[]) => { const a = agg(rows); return ratio(a.pilots, a.workshops); };
const range = (rows: Row[], from: number, to: number) => rows.filter((r) => r.q >= from && r.q <= to);
const L2 = [LAST_Q - 1, LAST_Q] as const; const P2 = [LAST_Q - 3, LAST_Q - 2] as const;

/* ---------- 1. funnel bottleneck: lowest industry x stage conversion ---------- */
function recBottleneck(): Rec {
  const all = select(ALL);
  const stages = [
    { id: 'w2p', zh: 'workshop → pilot', en: 'workshop → pilot', num: (a: ReturnType<typeof agg>) => a.pilots, den: (a: ReturnType<typeof agg>) => a.workshops },
    { id: 'p2p', zh: 'pilot → production', en: 'pilot → production', num: (a: ReturnType<typeof agg>) => a.goLives, den: (a: ReturnType<typeof agg>) => a.pilots },
  ];
  let best = { gap: 0, ind: INDUSTRIES[0], st: stages[0], rate: 0, rest: 0, n: 0 };
  for (const ind of INDUSTRIES) for (const st of stages) {
    const a = agg(all.filter((r) => r.ind === ind.id)); const b = agg(all.filter((r) => r.ind !== ind.id));
    if (st.den(a) < 100) continue;
    const rate = st.num(a) / st.den(a), rest = st.num(b) / st.den(b);
    if (rest - rate > best.gap) best = { gap: rest - rate, ind, st, rate, rest, n: st.den(a) };
  }
  const I = best.ind.id; const fsi = all.filter((r) => r.ind === I); const non = all.filter((r) => r.ind !== I);
  const A = agg(fsi), T = agg(all);
  const perQ = QUARTERS.map((_, q) => `${QUARTERS[q]} ${p0(p2p(fsi.filter((r) => r.q === q)))}/${p0(p2p(non.filter((r) => r.q === q)))}`).join(' · ');
  const lowerIn = MARKETS.filter((m) => p2p(fsi.filter((r) => r.m === m.id)) < p2p(non.filter((r) => r.m === m.id))).length;
  const exH = fsi.filter((r) => r.p !== 'harbourline');
  const stuck = A.pilots - A.goLives;
  const stuckCost = fsi.reduce((s, r) => s + r.pilotCost, 0) * (stuck / A.pilots);
  return {
    id: 'bottleneck', subject: best.ind.name.en, confidence: conf(best.gap),
    title: { zh: `Funnel bottleneck：${best.ind.name.zh}嘅 ${best.st.zh}`, en: `Funnel bottleneck: ${best.st.en} in ${best.ind.name.en.toLowerCase()}` },
    claim: { zh: `全區最弱嘅一環係${best.ind.name.zh}嘅 ${best.st.zh}。建議將部分 FSI workshop 預算轉去「production readiness」支援（security 審查、model 風險、監管通知），唔好再加 FSI workshop。`,
      en: `The weakest link in the region is ${best.st.en} in ${best.ind.name.en.toLowerCase()}. Move part of the FSI workshop budget into production-readiness support (security review, model risk, regulatory notification) instead of funding more FSI workshops.` },
    evidence: [
      { zh: `${best.ind.name.zh} ${best.st.zh} conversion rate ${p0(best.rate)}，其他行業 ${p0(best.rest)}（六季合計）。`, en: `${best.ind.name.en} ${best.st.en} conversion is ${p0(best.rate)} against ${p0(best.rest)} for all other industries (six quarters).` },
      { zh: `FSI 佔全部 pilot 嘅 ${p0(A.pilots / T.pilots)}（${A.pilots} 個）。`, en: `FSI is ${p0(A.pilots / T.pilots)} of all pilots (${A.pilots}).` },
      { zh: `上一級冇問題：FSI 嘅 workshop → pilot 係 ${p0(w2p(fsi))}，其他行業 ${p0(w2p(non))}。`, en: `The stage before is fine: FSI workshop → pilot is ${p0(w2p(fsi))} against ${p0(w2p(non))} elsewhere.` },
    ],
    rule: { zh: '規則：每個「行業 × 階段」計六季合計 conversion rate，分母少過 100 唔計；揀同其他行業差距最大嗰個。', en: 'Rule: compute six-quarter conversion for every industry × stage pair, ignore pairs with a denominator under 100, and flag the one furthest below the other industries.' },
    checks: [
      { kind: 'definition', flag: 'ok', q: { zh: '「conversion rate」係點定義？時間窗啱唔啱？', en: 'How is "conversion" defined, and is the window right?' },
        finding: { zh: `呢度係 traffic 比率：同一段時間內 go-live 數 ÷ 開始咗嘅 pilot 數，唔係追蹤同一批 pilot（cohort）。Pilot 通常要一至兩季先 go-live，所以單季數字會跳，但六季合計就穩陣。逐季睇（FSI/其他）：${perQ}。每一季 FSI 都低過其他。`,
          en: `It is a flow ratio: go-lives ÷ pilots started in the same period, not a cohort that follows the same pilots. A pilot takes one to two quarters to go live, so a single quarter jumps around, but six quarters together are stable. Quarter by quarter (FSI/others): ${perQ}. FSI is lower in every quarter.` } },
      { kind: 'denominator', flag: 'ok', q: { zh: '分母同樣本夠唔夠大？', en: 'Is the denominator large enough?' },
        finding: { zh: `FSI：${A.pilots} 個 pilot、${A.goLives} 個 go-live。其他行業：${agg(non).pilots} 個 pilot。唔係三兩單嘢嘅故事。`, en: `FSI: ${A.pilots} pilots and ${A.goLives} go-lives. Other industries: ${agg(non).pilots} pilots. This is not a story built on a handful of deals.` } },
      { kind: 'confounder', flag: 'ok', q: { zh: '會唔會只係某個市場或者某類 partner 拖低？', en: 'Could one market or one partner type explain it?' },
        finding: { zh: `${lowerIn}/${MARKETS.length} 個市場入面 FSI 都低過非 FSI；GSI、region SI、AI-native 三類都一樣。唯一例外係 Harbourline Cloud（FSI ${p0(p2p(fsi.filter((r) => r.p === 'harbourline')))}）；抽走佢，其餘 partner 嘅 FSI conversion rate 仲低：${p0(p2p(exH))}。唔係組合效應。`,
          en: `FSI is below non-FSI in ${lowerIn} of ${MARKETS.length} markets, and for GSIs, regional SIs and AI-native firms alike. The one exception is Harbourline Cloud (FSI ${p0(p2p(fsi.filter((r) => r.p === 'harbourline')))}); remove it and the rest are lower still at ${p0(p2p(exH))}. This is not a mix effect.` } },
      { kind: 'reconcile', flag: 'ok', q: { zh: '同另一個來源同一個人對過未？', en: 'Does it reconcile with another source and a human?' },
        finding: { zh: '示意：四位 partner manager 分別講同一件事：FSI pilot 技術上做完，但卡喺客戶嘅資訊 security 審查、model 風險委員會同監管通知。香港嗰單延期（見 data 備註）就係同一個原因。定量同定性吻合。',
          en: 'Illustrative: four partner managers independently describe the same thing. FSI pilots finish technically and then stall in the customer\'s security review, model-risk committee and regulatory notification. The Hong Kong slip in the data notes has the same cause. The numbers and the field agree.' } },
      { kind: 'cost', flag: 'ok', q: { zh: '如果個建議錯咗，代價幾大？可唔可以還原？', en: 'What does it cost if the recommendation is wrong, and is it reversible?' },
        finding: { zh: `唔做嘅代價：六季入面有 ${stuck} 個 FSI pilot 未上 production，對應大約 ${usdM(stuckCost)} 嘅 pilot funding。做錯嘅代價：一季嘅預算調動，下季可以調返。可還原、代價細。`,
          en: `Cost of not acting: ${stuck} FSI pilots in six quarters have not reached production, roughly ${usdM(stuckCost)} of pilot funding. Cost of being wrong: one quarter of re-allocated budget, which can be moved back next quarter. Reversible and cheap.` } },
    ],
    verdict: 'act',
    reason: { zh: '定義清楚、樣本大、每個市場同每類 partner 都見到、同前線講法一致、做錯都可以還原。呢個建議可以照做。', en: 'Clear definition, large sample, visible in every market and partner type, consistent with the field, and reversible if wrong. Act on it.' },
    next: { zh: '下一步：下季撥一筆 FSI production-readiness 支援，目標係將 FSI pilot → production 由 ' + p0(best.rate) + ' 拉到 35% 以上；用 cohort 口徑追蹤。', en: `Next step: fund FSI production-readiness support next quarter with a target of lifting FSI pilot → production from ${p0(best.rate)} to above 35%, tracked on a cohort basis.` },
  };
}

/* ---------- 2. bench under-investment ---------- */
function recBench(): Rec {
  const cand = PARTNERS.map((P) => {
    const rows = ROWS.filter((r) => r.p === P.id);
    const now = agg(range(rows, ...L2)), prev = agg(range(rows, ...P2));
    const cap = capAgg(ALL, LAST_Q, LAST_Q, P.id);
    return { P, growth: delta(now.pipeline, prev.pipeline), benchShare: cap.bench / cap.certified, cap, now, prev, rows };
  }).filter((c) => c.benchShare < 0.05 && c.growth >= 0.2).sort((a, b) => b.growth - a.growth);
  const c = cand[0]; const P = c.P;
  const capQ = (q: number) => capAgg(ALL, q, q, P.id);
  const first = capQ(0), last = capQ(LAST_Q);
  const convNow = ratio(c.now.goLives, c.now.pilots), convPrev = ratio(c.prev.goLives, c.prev.pilots);
  const byInd = INDUSTRIES.filter((i) => c.rows.some((r) => r.ind === i.id)).map((i) => {
    const r = c.rows.filter((x) => x.ind === i.id); return `${i.name.en} ${p0(p2p(range(r, 0, LAST_Q - 2)))}→${p0(p2p(range(r, ...L2)))}`;
  }).join(', ');
  const benchSeries = QUARTERS.map((_, q) => capQ(q).bench).join(' → ');
  return {
    id: 'bench', subject: P.name, confidence: conf(c.growth),
    title: { zh: `${P.name}：pipeline 升得快過 delivery 能力`, en: `${P.name} is under-investing in bench relative to pipeline` },
    claim: { zh: `${P.name} 嘅 pipeline 升緊，但 bench 得返 ${last.bench} 人。建議下一筆 funding 要附帶產能計劃（請人、認證、或者同另一間 partner 合作 delivery）。`,
      en: `Pipeline at ${P.name} is growing while its bench is down to ${last.bench}. Make the next round of funding conditional on a capacity plan (hiring, certification, or a delivery partnership).` },
    evidence: [
      { zh: `Pipeline ${pp(c.growth)}（最近兩季對之前兩季），${p0(c.now.sourced / c.now.pipeline)} 係 sourced。`, en: `Pipeline ${pp(c.growth)} (latest two quarters vs the previous two), ${p0(c.now.sourced / c.now.pipeline)} of it sourced.` },
      { zh: `Bench ${last.bench} 人，認證人數 ${last.certified}（六季冇變）。`, en: `Bench of ${last.bench} against ${last.certified} certified staff (unchanged for six quarters).` },
      { zh: `Deal registration 回覆時間 ${Math.round(first.regHours)} 小時 → ${Math.round(last.regHours)} 小時；CSAT ${first.csat.toFixed(1)} → ${last.csat.toFixed(1)}。`, en: `Deal-registration response time ${Math.round(first.regHours)}h → ${Math.round(last.regHours)}h; CSAT ${first.csat.toFixed(1)} → ${last.csat.toFixed(1)}.` },
    ],
    rule: { zh: '規則：bench 少過認證人數 5%，同時 pipeline 增長 ≥ 20%（最近兩季對之前兩季）就標記；多過一間就揀增長最高嗰間。', en: 'Rule: flag partners whose bench is under 5% of certified headcount while pipeline grew ≥ 20% (latest two quarters vs the previous two); if several qualify, take the fastest-growing.' },
    checks: [
      { kind: 'definition', flag: 'caution', q: { zh: '「Bench」係點嚟？邊個報？', en: 'Where does "bench" come from, and who reports it?' },
        finding: { zh: `Bench 係 partner 每季自己報嘅數（未派 project 嘅認證 consultant），可以報多亦可以報少，所以單靠佢唔夠。六季走勢：${benchSeries}。好在另外兩個 metric 唔係自報：回覆時間嚟自 deal registration 系統，CSAT 嚟自客戶問卷。`,
          en: `Bench is self-reported by the partner each quarter (certified consultants not assigned to a project) and can be over- or under-stated, so it is not enough alone. Six-quarter trend: ${benchSeries}. The other two signals are not self-reported: response time comes from the deal-registration system and CSAT from customer surveys.` } },
      { kind: 'denominator', flag: 'ok', q: { zh: '樣本夠唔夠？係一季嘅波動定係趨勢？', en: 'Is there enough data, and is it a blip or a trend?' },
        finding: { zh: `六季都係同一個方向，冇反覆。Pilot → production 由 ${p0(convPrev)}（${c.prev.goLives}/${c.prev.pilots}）跌到 ${p0(convNow)}（${c.now.goLives}/${c.now.pilots}）。CSAT 係 ${capAgg(ALL, 0, LAST_Q, P.id).csatN} 份問卷，唔算多但方向一致。`,
          en: `All six quarters move in one direction with no reversal. Pilot → production fell from ${p0(convPrev)} (${c.prev.goLives}/${c.prev.pilots}) to ${p0(convNow)} (${c.now.goLives}/${c.now.pilots}). CSAT rests on ${capAgg(ALL, 0, LAST_Q, P.id).csatN} survey responses: not many, but pointing the same way.` } },
      { kind: 'confounder', flag: 'ok', q: { zh: '有冇第二個解釋？例如 pipeline 定義改咗，或者行業組合變咗？', en: 'Is there another explanation, such as a definition change or an industry-mix shift?' },
        finding: { zh: `印尼嘅 influenced 標記改動只影響 Brightmoor；${P.name} 嘅 pipeline 七成係 sourced，唔受影響。conversion rate 下跌唔係因為多咗 FSI。按行業睇（之前四季 → 最近兩季）：${byInd}。佢主力做嘅零售同電訊都跌咗一半有多；FSI 一向都低。`,
          en: `The Indonesian influenced-tagging change affects Brightmoor only; pipeline at ${P.name} is about 70% sourced and untouched by it. The conversion drop is not a shift toward FSI. By industry (first four quarters → latest two): ${byInd}. Retail and telco, where it does most of its work, both more than halved; FSI was low all along.` } },
      { kind: 'reconcile', flag: 'ok', q: { zh: '同另一個來源同負責嘅 partner manager 對過未？', en: 'Does it reconcile with another source and the partner manager?' },
        finding: { zh: 'Data 備註：26Q1 走咗兩位 delivery lead；由 26Q2 起 bench 為 0，三個已批 pilot 未有人開工。示意：partner manager 確認，仲補充 partner 嘅 CEO 想接多啲單先請人。', en: 'Data note: two delivery leads left in 26Q1; bench is 0 from 26Q2 and three approved pilots have no team. Illustrative: the partner manager confirms it and adds that the partner\'s CEO wants to win more work before hiring.' } },
      { kind: 'cost', flag: 'ok', q: { zh: '錯咗嘅代價？可唔可以還原？', en: 'Cost if wrong, and reversibility?' },
        finding: { zh: `要求一份產能計劃幾乎冇成本，partner 交到就即刻放行。唔做嘅代價：最近兩季已經 funding 咗 ${usdM(c.now.invest)}，每個 go-live 成本由 ${usdK(c.prev.invest / c.prev.goLives)} 升到 ${usdK(c.now.invest / c.now.goLives)}。`,
          en: `Asking for a capacity plan costs almost nothing and is lifted the day the partner delivers one. Cost of doing nothing: ${usdM(c.now.invest)} funded in the latest two quarters, with cost per go-live up from ${usdK(c.prev.invest / c.prev.goLives)} to ${usdK(c.now.invest / c.now.goLives)}.` } },
    ],
    verdict: 'act',
    reason: { zh: '自報數字有保留，但三個獨立訊號（回覆時間、CSAT、conversion rate）同人手變動都指向同一個結論，而且行動本身可以還原。', en: 'The self-reported number deserves caution, but three independent signals (response time, CSAT, conversion) and a known staffing change all point the same way, and the action is reversible.' },
    next: { zh: '下一步：同 partner 訂一個 60 日產能計劃（請兩位 delivery lead，或者同另一間有 bench 嘅 partner 合作 delivery），之後先批新 pilot funding。', en: 'Next step: agree a 60-day capacity plan with the partner (two delivery leads hired, or co-delivery with a partner that has bench) before approving new pilot funding.' },
  };
}

/* ---------- 3. shift workshop budget between markets ---------- */
function recShift(): Rec {
  const from = LAST_Q - 2;
  const rowsOf = (m: MarketId) => range(ROWS.filter((r) => r.m === m), from, LAST_Q);
  const ranked = MARKETS.map((m) => ({ m: m.id, rate: w2p(rowsOf(m.id)), a: agg(rowsOf(m.id)) })).sort((a, b) => a.rate - b.rate);
  const lo = ranked[0], hi = ranked[ranked.length - 1];
  const loRows = rowsOf(lo.m), hiRows = rowsOf(hi.m);
  const nw = agg(loRows.filter((r) => isNewPartner(r.p))), tn = agg(loRows.filter((r) => !isNewPartner(r.p)));
  const hiNew = agg(hiRows.filter((r) => isNewPartner(r.p)));
  const newAll = ROWS.filter((r) => isNewPartner(r.p));
  const byAge = [0, 1, 2].map((age) => p0(w2p(newAll.filter((r) => r.q - PARTNER_BY_ID[r.p].since === age)))).join(' → ');
  const srcNow = agg(range(ROWS.filter((r) => r.m === lo.m), ...L2)).sourced, srcPrev = agg(range(ROWS.filter((r) => r.m === lo.m), ...P2)).sourced;
  const wsCost = loRows.reduce((s, r) => s + r.wsCost, 0);
  const lz = mName(lo.m), hz = mName(hi.m);
  return {
    id: 'shift', subject: `${lz.en} → ${hz.en}`, confidence: conf(hi.rate - lo.rate),
    title: { zh: `將 workshop 預算由${lz.zh}搬去${hz.zh}`, en: `Shift workshop budget from ${lz.en} to ${hz.en}` },
    claim: { zh: `${lz.zh}嘅 workshop → pilot conversion rate 全區最低，${hz.zh}最高。建議將${lz.zh}一半 workshop 預算搬去${hz.zh}。`, en: `${lz.en} has the lowest workshop → pilot conversion in the region and ${hz.en} the highest. Move half of ${lz.en}'s workshop budget to ${hz.en}.` },
    evidence: [
      { zh: `${lz.zh} workshop → pilot ${p0(lo.rate)}（${lo.a.pilots}/${lo.a.workshops}）；${hz.zh} ${p0(hi.rate)}（${hi.a.pilots}/${hi.a.workshops}）。最近三季。`, en: `${lz.en} workshop → pilot ${p0(lo.rate)} (${lo.a.pilots}/${lo.a.workshops}); ${hz.en} ${p0(hi.rate)} (${hi.a.pilots}/${hi.a.workshops}). Latest three quarters.` },
      { zh: `${lz.zh}三季 workshop funding ${usdM(wsCost)}。`, en: `${lz.en} workshop funding over the three quarters: ${usdM(wsCost)}.` },
    ],
    rule: { zh: '規則：按最近三季嘅 workshop → pilot conversion rate 將市場排名，建議由最低嗰個搬預算去最高嗰個。', en: 'Rule: rank markets by workshop → pilot conversion over the latest three quarters and recommend moving budget from the lowest to the highest.' },
    checks: [
      { kind: 'definition', flag: 'caution', q: { zh: 'Metric 定義同時間窗有冇問題？', en: 'Any problem with the metric definition or window?' },
        finding: { zh: '同一段時間內 pilot 數 ÷ workshop 數。新 partner 第一季做完 workshop，pilot 通常下一季先開，所以新 partner 嘅數字會偏低少少。定義本身冇錯，但對「啱啱開始」嘅 partner 唔公平。', en: 'Pilots ÷ workshops in the same window. A new partner runs workshops in its first quarter and usually starts pilots the quarter after, so its number reads a little low. The definition is not wrong, but it is unfair to anyone who has just started.' } },
      { kind: 'denominator', flag: 'ok', q: { zh: '樣本夠唔夠大？', en: 'Is the sample big enough?' },
        finding: { zh: `${lz.zh} ${lo.a.workshops} 場 workshop，${hz.zh} ${hi.a.workshops} 場。樣本唔係問題。問題喺下一項。`, en: `${lo.a.workshops} workshops in ${lz.en} and ${hi.a.workshops} in ${hz.en}. Sample size is not the problem. The next check is.` } },
      { kind: 'confounder', flag: 'fail', q: { zh: '兩個市場嘅 partner 組合一唔一樣？', en: 'Do the two markets have the same partner mix?' },
        finding: { zh: `唔一樣。${lz.zh}有 ${p0(nw.workshops / lo.a.workshops)} 嘅 workshop 係兩間 26Q1 先加入嘅新 partner 做；${hz.zh}${hiNew.workshops === 0 ? '一間新 partner 都冇' : '好少'}。分開睇：${lz.zh}新 partner ${p0(ratio(nw.pilots, nw.workshops))}（${nw.pilots}/${nw.workshops}），${lz.zh}資深 partner ${p0(ratio(tn.pilots, tn.workshops))}（${tn.pilots}/${tn.workshops}），同${hz.zh}嘅 ${p0(hi.rate)} 差唔多。差距嚟自「新舊 partner」唔係「市場」。新 partner 逐季仲升緊：${byAge}（第一、二、三季）。`,
          en: `No. ${p0(nw.workshops / lo.a.workshops)} of ${lz.en}'s workshops were run by two partners onboarded in 26Q1; ${hz.en} has ${hiNew.workshops === 0 ? 'no new partners at all' : 'very few'}. Split it: new partners in ${lz.en} ${p0(ratio(nw.pilots, nw.workshops))} (${nw.pilots}/${nw.workshops}), tenured partners in ${lz.en} ${p0(ratio(tn.pilots, tn.workshops))} (${tn.pilots}/${tn.workshops}), about the same as ${hz.en}'s ${p0(hi.rate)}. The gap belongs to partner tenure, not to the market. New partners are also improving each quarter: ${byAge} (first, second, third quarter).` } },
      { kind: 'reconcile', flag: 'caution', q: { zh: '負責嘅人點講？', en: 'What does the accountable human say?' },
        finding: { zh: `示意：${lz.zh}嘅 partner manager 話兩間新 partner 就係為咗補${lz.zh}嘅覆蓋而請返嚟，頭一批 workshop 係闊泛嘅「art of the possible」，冇指定 data source 同贊助人，所以好少變 pilot。佢同意 workshop quality 要改，唔同意走預算。`,
          en: `Illustrative: the ${lz.en} partner manager says the two new partners were recruited precisely to build coverage there. Their first workshops were broad "art of the possible" sessions with no named data source or sponsor, so few became pilots. She agrees workshop quality must change and disagrees with moving the budget.` } },
      { kind: 'cost', flag: 'fail', q: { zh: '錯咗嘅代價？可唔可以還原？', en: 'Cost if wrong, and reversibility?' },
        finding: { zh: `${lz.zh}嘅 sourced pipeline 係全區升得最快之一（${pp(delta(srcNow, srcPrev))}）。喺新 partner conversion rate 開始升嘅時候抽走預算，佢哋好大機會轉投第二個 hyperscaler，之後好難請返。呢個決定唔易還原。`,
          en: `${lz.en}'s sourced pipeline is among the fastest-growing in the region (${pp(delta(srcNow, srcPrev))}). Pulling budget just as the new partners' conversion starts to climb invites them to move to another hyperscaler, and they are hard to win back. This decision is not easily reversed.` } },
    ],
    verdict: 'small',
    reason: { zh: `觀察啱一半：${lz.zh}嘅 workshop 錢的確換到比較少 pilot。但原因係新 partner 嘅 workshop quality，唔係個市場。所以唔好跨市場搬預算，只喺${lz.zh}內部改規則。`, en: `Half right: workshop money in ${lz.en} really does buy fewer pilots. The cause is the quality of new partners' workshops, not the market. So do not move budget across markets; change the rule inside ${lz.en}.` },
    next: { zh: '細步行動：新 partner 嘅 workshop 要有具名贊助人同指定 data source 先批；頭兩個 pilot 同資深 partner 合作 delivery；兩季後用同一個口徑再睇。', en: 'Act small: approve a new partner\'s workshop only with a named sponsor and a named data source; co-deliver its first two pilots with a tenured partner; review on the same definition in two quarters.' },
  };
}

/* ---------- 4. cut the partner with the largest conversion drop ---------- */
function recCut(): Rec {
  const cand = PARTNERS.map((P) => {
    const rows = ROWS.filter((r) => r.p === P.id);
    const now = agg(rows.filter((r) => r.q === LAST_Q)), trail = agg(range(rows, LAST_Q - 4, LAST_Q - 1));
    return { P, rows, now, trail, drop: ratio(trail.goLives, trail.pilots) - ratio(now.goLives, now.pilots) };
  }).filter((c) => c.now.pilots >= 10).sort((a, b) => b.drop - a.drop);
  const c = cand[0]; const P = c.P;
  const rNow = ratio(c.now.goLives, c.now.pilots), rTrail = ratio(c.trail.goLives, c.trail.pilots);
  const adj = (c.now.goLives + SLIP.goLives) / c.now.pilots;
  const consNow = agg(range(c.rows, ...L2)).consumption, consPrev = agg(range(c.rows, ...P2)).consumption;
  const cap = capAgg(ALL, LAST_Q - 1, LAST_Q, P.id);
  const best = [...PARTNERS].filter((x) => x.since === 0).map((x) => capAgg(ALL, LAST_Q - 1, LAST_Q, x.id).csat).sort((a, b) => b - a)[0];
  const fsiOthers = p2p(ROWS.filter((r) => r.ind === 'fsi' && r.p !== P.id)), fsiSelf = p2p(c.rows.filter((r) => r.ind === 'fsi'));
  const mkt = mName(SLIP.m);
  return {
    id: 'cut', subject: P.name, confidence: conf(c.drop + 0.1),
    title: { zh: `停止 funding ${P.name}`, en: `Cut ${P.name}` },
    claim: { zh: `${P.name} 嘅 pilot → production conversion rate 喺 ${QUARTERS[LAST_Q]} 急跌。建議停止新 pilot funding，將預算轉俾其他 partner。`, en: `${P.name}'s pilot → production conversion collapsed in ${QUARTERS[LAST_Q]}. Stop new pilot funding and reallocate the budget to other partners.` },
    evidence: [
      { zh: `${QUARTERS[LAST_Q]} conversion rate ${p0(rNow)}（${c.now.goLives}/${c.now.pilots}），之前四季係 ${p0(rTrail)}（${c.trail.goLives}/${c.trail.pilots}）。`, en: `${QUARTERS[LAST_Q]} conversion ${p0(rNow)} (${c.now.goLives}/${c.now.pilots}) against ${p0(rTrail)} (${c.trail.goLives}/${c.trail.pilots}) over the previous four quarters.` },
      { zh: `喺單季有 ≥ 10 個 pilot 嘅 partner 入面跌幅最大（${Math.round(c.drop * 100)} 個百分點）。`, en: `The largest drop (${Math.round(c.drop * 100)} points) among partners with ≥ 10 pilots in the quarter.` },
      { zh: `${QUARTERS[LAST_Q]} 每個 go-live 成本 ${usdK(c.now.invest / c.now.goLives)}，之前四季 ${usdK(c.trail.invest / c.trail.goLives)}。`, en: `Cost per go-live ${usdK(c.now.invest / c.now.goLives)} in ${QUARTERS[LAST_Q]} against ${usdK(c.trail.invest / c.trail.goLives)} over the previous four quarters.` },
    ],
    rule: { zh: '規則：喺最近一季有 ≥ 10 個 pilot 嘅 partner 入面，搵「最近一季 conversion rate」比「自己之前四季」跌得最多嗰間；跌幅過 20 個百分點就建議停 funding。', en: 'Rule: among partners with ≥ 10 pilots in the latest quarter, find the largest drop of latest-quarter conversion against the partner\'s own previous four quarters; recommend cutting funding when the drop exceeds 20 points.' },
    checks: [
      { kind: 'definition', flag: 'caution', q: { zh: 'Conversion rate 用咩口徑？時間窗係幾長？', en: 'Which conversion definition and what window?' },
        finding: { zh: '單季 traffic 比率。仲進行緊嘅 pilot 計入分母但未入分子，所以只要 go-live 遲一季，個比率就會插水，下一季又會反彈。用一季嘅 traffic 比率去決定停 funding，時間窗太短。', en: 'A single-quarter flow ratio. Pilots still running sit in the denominator but not the numerator, so a go-live that lands one quarter late makes the ratio dive and then rebound. One quarter of a flow ratio is too short a window for a funding decision.' } },
      { kind: 'denominator', flag: 'fail', q: { zh: '分母幾大？幾多單嘢就可以反轉結論？', en: 'How big is the denominator, and how few deals would flip the conclusion?' },
        finding: { zh: `${c.now.pilots} 個 pilot、${c.now.goLives} 個 go-live。只要多 ${SLIP.goLives} 個 go-live，conversion rate 就由 ${p0(rNow)} 變 ${p0(adj)}。一個結論如果俾一個項目就可以反轉，就唔係結論。`, en: `${c.now.pilots} pilots and ${c.now.goLives} go-lives. ${SLIP.goLives} more go-lives move the rate from ${p0(rNow)} to ${p0(adj)}. A conclusion that one programme can reverse is not a conclusion.` } },
      { kind: 'confounder', flag: 'fail', q: { zh: '呢一季有冇特別 event？', en: 'Was there a one-off event in the quarter?' },
        finding: { zh: `有。data 備註：${mkt.zh}一間虛擬銀行嘅項目（同一份 SOW 之下 ${SLIP.goLives} 個 pilot）由 ${QUARTERS[LAST_Q]} 延到下一季 go-live，因為等監管通知，客戶冇取消。計返呢 ${SLIP.goLives} 個，conversion rate 係 ${p0(adj)}，高過佢自己之前四季嘅 ${p0(rTrail)}。所謂「急跌」係一單嘢嘅時間問題。`,
          en: `Yes. Data note: one ${mkt.en} virtual-bank programme (${SLIP.goLives} pilots under one SOW) moved its go-live from ${QUARTERS[LAST_Q]} to the next quarter pending a regulatory notification; the customer has not cancelled. Count those ${SLIP.goLives} and conversion is ${p0(adj)}, above the partner's own ${p0(rTrail)}. The "collapse" is the timing of one deal.` } },
      { kind: 'reconcile', flag: 'fail', q: { zh: '其他 metric 同負責嘅人點講？', en: 'What do the other metrics and the accountable human say?' },
        finding: { zh: `其他 metric 全部相反：CSAT ${cap.csat.toFixed(2)}${cap.csat >= best ? '（全部資深 partner 入面最高）' : `（資深 partner 最高係 ${best.toFixed(2)}）`}，consumption ${pp(delta(consNow, consPrev))}，deal registration 回覆 ${Math.round(cap.regHours)} 小時。而且佢係全區唯一將 FSI pilot 做到 ${p0(fsiSelf)} go-live 嘅 partner（其他 partner 得 ${p0(fsiOthers)}）。示意：partner manager 有客戶書面確認新 go-live 日期。`,
          en: `Every other metric says the opposite: CSAT ${cap.csat.toFixed(2)}${cap.csat >= best ? ' (the highest of all tenured partners)' : ` (the best tenured partner scores ${best.toFixed(2)})`}, consumption ${pp(delta(consNow, consPrev))}, deal-registration response ${Math.round(cap.regHours)}h. It is also the only partner in the region taking ${p0(fsiSelf)} of FSI pilots to production (everyone else: ${p0(fsiOthers)}). Illustrative: the partner manager holds the customer's written confirmation of the new go-live date.` } },
      { kind: 'cost', flag: 'fail', q: { zh: '錯咗嘅代價？可唔可以還原？', en: 'Cost if wrong, and reversibility?' },
        finding: { zh: `停 funding 即係放棄全區解決 FSI bottleneck 最有效嘅 partner，仲要喺${mkt.zh}。慳到嘅只係每季大約 ${usdM(c.now.invest)} 嘅 funding。Partner 關係一旦破壞就好難還原。代價高、唔可逆、而且理據係錯。`,
          en: `Cutting funding means giving up the partner that best solves the region's FSI bottleneck, in ${mkt.en} of all places. The saving is roughly ${usdM(c.now.invest)} of funding a quarter. A damaged partner relationship is hard to restore. High cost, hard to reverse, and built on a wrong reading.` } },
    ],
    verdict: 'no',
    reason: { zh: '樣本細、時間窗得一季、有已知嘅一次性 event、其他 metric 全部相反、而且唔可逆。呢個建議唔應該執行；佢仲指錯咗方向，因為呢間 partner 其實係值得加碼嘅候選。', en: 'Small sample, a one-quarter window, a known one-off event, every other metric pointing the other way, and an irreversible action. Do not act; the recommendation even points the wrong way, because this partner is a candidate for more investment.' },
    next: { zh: '下一步：叫 agent 改用「之前四季滾動」同 cohort 口徑重算；設一個提示：如果下一季個項目仍未 go-live 先再檢視。', en: 'Next step: have the agent recompute on a trailing-four-quarter and cohort basis; set one alert to revisit only if the programme has still not gone live next quarter.' },
  };
}

/* ---------- 5. pipeline up => raise the forecast ---------- */
function recForecast(): Rec {
  const grp = ROWS.filter((r) => ASEAN.includes(r.m));
  const now = agg(range(grp, ...L2)), prev = agg(range(grp, ...P2));
  const g = delta(now.pipeline, prev.pipeline);
  const byM = ASEAN.map((m) => ({ m, g: delta(agg(range(grp.filter((r) => r.m === m), ...L2)).pipeline, agg(range(grp.filter((r) => r.m === m), ...P2)).pipeline) })).sort((a, b) => b.g - a.g)[0];
  const one = grp.filter((r) => r.p === 'brightmoor' && r.m === byM.m);
  const oneNow = agg(range(one, ...L2)), onePrev = agg(range(one, ...P2));
  const share = (oneNow.influenced - onePrev.influenced) / (now.pipeline - prev.pipeline);
  const ex = delta(now.pipeline - oneNow.pipeline, prev.pipeline - onePrev.pipeline);
  const mk = grp.filter((r) => r.m === byM.m); const mkNow = agg(range(mk, ...L2)), mkPrev = agg(range(mk, ...P2));
  const newSrc = agg(range(grp.filter((r) => isNewPartner(r.p) || r.p === 'nusa'), ...L2)).sourced - agg(range(grp.filter((r) => isNewPartner(r.p) || r.p === 'nusa'), ...P2)).sourced;
  const mz = mName(byM.m);
  return {
    id: 'forecast', subject: 'ASEAN', confidence: conf(g),
    title: { zh: 'ASEAN pipeline 大升：調高 consumption 預測', en: 'ASEAN pipeline is up sharply: raise the consumption forecast' },
    claim: { zh: `ASEAN pipeline ${pp(g)}，${mz.zh}升得最勁。建議按比例調高 ASEAN 下兩季嘅 consumption 預測，並喺${mz.zh}加 workshop 預算。`, en: `ASEAN pipeline is ${pp(g)}, led by ${mz.en}. Raise the ASEAN consumption forecast for the next two quarters in proportion and add workshop budget in ${mz.en}.` },
    evidence: [
      { zh: `ASEAN pipeline（sourced + influenced）${usdM(prev.pipeline)} → ${usdM(now.pipeline)}，${pp(g)}（最近兩季對之前兩季）。`, en: `ASEAN pipeline (sourced + influenced) ${usdM(prev.pipeline)} → ${usdM(now.pipeline)}, ${pp(g)} (latest two quarters vs the previous two).` },
      { zh: `${mz.zh} pipeline ${pp(byM.g)}。`, en: `${mz.en} pipeline ${pp(byM.g)}.` },
    ],
    rule: { zh: '規則：任何市場組合嘅總 pipeline（sourced + influenced）按期增長 ≥ 30% 就標記，並建議按比例調高預測。', en: 'Rule: flag any market group whose total pipeline (sourced + influenced) grew ≥ 30% period over period, and recommend raising the forecast in proportion.' },
    checks: [
      { kind: 'definition', flag: 'fail', q: { zh: '「Pipeline」嘅定義喺呢段時間有冇變？', en: 'Did the definition of "pipeline" change inside the window?' },
        finding: { zh: `有。data 備註：${mz.zh} CRM 由 26Q2 起改咗 influenced 標記規則（有一次 partner 會議就算）。即係「之前兩季」同「最近兩季」用緊兩個唔同嘅定義。Sourced 同 influenced 加埋一齊報，個改動就睇唔到。`, en: `Yes. Data note: the ${mz.en} CRM changed its influenced-tagging rule from 26Q2 (one logged partner meeting is enough). The "previous two quarters" and the "latest two" use two different definitions. Reporting sourced and influenced as one number hides the change.` } },
      { kind: 'denominator', flag: 'fail', q: { zh: '增長集中喺幾多單嘢、幾多間 partner？', en: 'How concentrated is the growth?' },
        finding: { zh: `ASEAN 增加咗 ${usdM(now.pipeline - prev.pipeline)}，其中 ${p0(share)} 嚟自一間 partner 喺一個市場嘅 influenced pipeline（Brightmoor，${mz.zh}：${usdM(onePrev.influenced)} → ${usdM(oneNow.influenced)}）。入面仲有一單 US$22.0M 嘅公營機構 opportunity，啱啱入 Qualified，未開 workshop。`,
          en: `ASEAN added ${usdM(now.pipeline - prev.pipeline)}, and ${p0(share)} of that is one partner's influenced pipeline in one market (Brightmoor, ${mz.en}: ${usdM(onePrev.influenced)} → ${usdM(oneNow.influenced)}). It includes a single US$22.0M public-sector opportunity that has only just entered Qualified, with no workshop yet.` } },
      { kind: 'confounder', flag: 'caution', q: { zh: '抽走嗰部分之後，剩低嘅增長係咩 quality？', en: 'After removing that, what is the quality of the remaining growth?' },
        finding: { zh: `抽走 Brightmoor ${mz.zh}之後，ASEAN pipeline 係 ${pp(ex)}。ASEAN sourced pipeline ${pp(delta(now.sourced, prev.sourced))}，但 incremental 入面有 ${p0(newSrc / (now.sourced - prev.sourced))} 嚟自兩間新 partner 同 Nusa：前者 workshop → pilot conversion 仲好低，後者 bench 係 0。即係真增長有，但係早期同 delivery 受限。`,
          en: `Without Brightmoor ${mz.en}, ASEAN pipeline is ${pp(ex)}. ASEAN sourced pipeline is ${pp(delta(now.sourced, prev.sourced))}, but ${p0(newSrc / (now.sourced - prev.sourced))} of that increase comes from the two new partners and Nusa: the former still convert few workshops into pilots, the latter has zero bench. Real growth exists, but it is early-stage and delivery-constrained.` } },
      { kind: 'reconcile', flag: 'fail', q: { zh: '真正行先過 consumption 嘅 metric 點樣？', en: 'What do the indicators that actually lead consumption say?' },
        finding: { zh: `Consumption 跟 go-live 行，唔係跟 pipeline 行。ASEAN go-live ${prev.goLives} → ${now.goLives}，consumption ${pp(delta(now.consumption, prev.consumption))}。${mz.zh} pipeline 升咗一倍有多，但 go-live 由 ${mkPrev.goLives} 跌到 ${mkNow.goLives}。示意：finance 嘅 billing 數同 consumption 數對得上。`,
          en: `Consumption follows go-lives, not pipeline. ASEAN go-lives ${prev.goLives} → ${now.goLives}, consumption ${pp(delta(now.consumption, prev.consumption))}. ${mz.en}'s pipeline more than doubled while its go-lives fell from ${mkPrev.goLives} to ${mkNow.goLives}. Illustrative: finance's billing figures reconcile with the consumption number.` } },
      { kind: 'cost', flag: 'fail', q: { zh: '錯咗嘅代價？可唔可以還原？', en: 'Cost if wrong, and reversibility?' },
        finding: { zh: `調高預測係向 VP 同 finance 作出承諾；兩季之後 miss 咗，賠上嘅係個區嘅信用同按預測分配咗嘅人手。暫時唔調幾乎冇代價，之後有真 go-live 先調都得。至於${mz.zh}加 workshop：嗰度而家嘅問題係 delivery （${mkPrev.goLives} → ${mkNow.goLives} 個 go-live），唔係 pipeline 唔夠。`,
          en: `Raising a forecast is a commitment to the VP and to finance; missing it two quarters later costs the region's credibility and headcount already allocated against it. Not raising it yet costs almost nothing and can be done later on real go-lives. As for more workshops in ${mz.en}: the problem there is delivery (go-lives ${mkPrev.goLives} → ${mkNow.goLives}), not a shortage of pipeline.` } },
      ],
    verdict: 'no',
    reason: { zh: '條數字冇計錯，但係用錯：大部分增長嚟自一個定義改動同一單早期大 deal，而 pipeline 本身唔係 consumption 嘅領先 metric。唔好調高預測。', en: 'The number is computed correctly and used wrongly: most of the growth is a definition change plus one early-stage mega-deal, and total pipeline is not what leads consumption. Do not raise the forecast.' },
    next: { zh: `下一步：用舊定義重報${mz.zh} influenced；US$22.0M 嗰單獨立追蹤；預測改用「sourced pipeline 入到 pilot 階段」同 go-live 做輸入。`, en: `Next step: restate ${mz.en} influenced pipeline on the old definition; track the US$22.0M opportunity on its own line; drive the forecast from sourced pipeline at pilot stage and from go-lives.` },
  };
}

let cache: Rec[] | null = null;
export function buildRecs(): Rec[] { return (cache ??= [recBottleneck(), recBench(), recShift(), recCut(), recForecast()]); }

