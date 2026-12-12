'use client';

import React, { forwardRef, useMemo } from 'react';
import { useLang } from '@/lib/gcp/store';
import { KIND_VAR } from '../../_components/Flow';
import type { SimEdge, SimNode, SimScenario } from './types';
import { STAGES } from './types';
import { GOV_NAME, SI_NAME, SI_ORDER, STAGE_NAME, UNIT_NAME } from './data';
import { P } from './lib';

export type Lens = 'products' | 'cons' | 'si' | 'gov';

/* Geometry (viewBox units). Seven fixed columns, a lane above and below the
   boxes for arrows that skip a column, and the governance band underneath. */
const W = 1100; const PADX = 8; const NW = 124; const GAP = 36; const NH = 64; const VG = 12;
const HEAD = 26; const LANE = 24; const BAND = 58;

interface Box { x: number; y: number; w: number; h: number; col: number; node: SimNode }

function textW(s: string, size: number) {
  let w = 0;
  for (const ch of s) w += /[⺀-￯]/.test(ch) ? size : size * 0.56;
  return w;
}
function fit(s: string, size: number, max: number, min = 9.6) {
  const w = textW(s, size);
  return w <= max ? size : Math.max(min, (size * max) / w);
}

/** Break a label into at most two balanced lines, preferring spaces over a split inside CJK text. */
function wrap2(s: string, size: number, max: number): string[] {
  if (textW(s, size) <= max) return [s];
  const cjk = (ch: string) => /[⺀-￯]/.test(ch);
  const noStart = '）)，、。：／·'; const noEnd = '（(';
  let best = -1; let bestScore = Infinity;
  for (let i = 1; i < s.length; i++) {
    const atSpace = s[i] === ' ';
    if (!atSpace && !((cjk(s[i]) || cjk(s[i - 1])) && s[i - 1] !== ' ' && !noStart.includes(s[i]) && !noEnd.includes(s[i - 1]))) continue;
    const w1 = textW(s.slice(0, i).trim(), size); const w2 = textW(s.slice(i).trim(), size);
    const lead = '·+→'.includes(s.slice(i).trim()[0] ?? '');
    const score = Math.max(w1, w2) + (atSpace ? 0 : 14) + (lead ? 30 : 0) + (w1 > max ? 1000 : 0) + (w2 > max ? 200 : 0);
    if (score < bestScore) { bestScore = score; best = i; }
  }
  return best < 0 ? [s] : [s.slice(0, best).trim(), s.slice(best).trim()];
}

/** Polyline with rounded corners, so lane edges read as one arrow. */
function roundPoly(pts: [number, number][], r = 7) {
  const p = pts.filter((q, i) => i === 0 || q[0] !== pts[i - 1][0] || q[1] !== pts[i - 1][1]);
  let d = `M${p[0][0]} ${p[0][1]}`;
  for (let i = 1; i < p.length - 1; i++) {
    const [x0, y0] = p[i - 1]; const [x, y] = p[i]; const [x2, y2] = p[i + 1];
    const d1 = Math.hypot(x - x0, y - y0); const d2 = Math.hypot(x2 - x, y2 - y);
    const rr = Math.min(r, d1 / 2, d2 / 2);
    d += ` L${x - ((x - x0) / d1) * rr} ${y - ((y - y0) / d1) * rr} Q${x} ${y} ${x + ((x2 - x) / d2) * rr} ${y + ((y2 - y) / d2) * rr}`;
  }
  const l = p[p.length - 1];
  return `${d} L${l[0]} ${l[1]}`;
}

export function useLayout(sc: SimScenario) {
  return useMemo(() => {
    const cols = STAGES.map((s) => sc.nodes.filter((n) => n.stage === s));
    const gov = sc.nodes.filter((n) => n.stage === 'gov');
    const maxN = Math.max(...cols.map((c) => c.length), 1);
    const top = HEAD + LANE;
    const areaH = maxN * NH + (maxN - 1) * VG;
    const bottom = top + areaH;
    const bandY = bottom + LANE + 2;
    const H = bandY + BAND + 4;
    const pos: Record<string, Box> = {};
    cols.forEach((c, ci) => {
      const x = PADX + ci * (NW + GAP);
      const colH = c.length * NH + (c.length - 1) * VG;
      const y0 = top + (areaH - colH) / 2;
      c.forEach((n, ni) => { pos[n.id] = { x, y: y0 + ni * (NH + VG), w: NW, h: NH, col: ci, node: n }; });
    });
    const gx0 = PADX + 96; const gg = 8;
    const gw = (W - PADX - 8 - gx0 - (gov.length - 1) * gg) / Math.max(gov.length, 1);
    gov.forEach((n, i) => { pos[n.id] = { x: gx0 + i * (gw + gg), y: bandY + 9, w: gw, h: BAND - 18, col: -1, node: n }; });

    // Edge paths. Lane edges get their own offset so parallel lanes do not overlap.
    let nt = 0; let nb = 0;
    const paths = sc.edges.map((e) => {
      const a = pos[e.from]; const b = pos[e.to];
      if (!a || !b) return '';
      if (a.col === b.col) {
        const down = b.y > a.y; const x = a.x + NW / 2;
        return `M${x} ${down ? a.y + NH : a.y} L${x} ${down ? b.y - 2 : b.y + NH + 2}`;
      }
      const fwd = b.col > a.col;
      const x1 = fwd ? a.x + NW : a.x; const x2 = fwd ? b.x - 2 : b.x + NW + 2;
      if (Math.abs(b.col - a.col) === 1 && !e.lane) {
        const y1 = a.y + NH / 2; const y2 = b.y + NH / 2; const mx = (x1 + x2) / 2;
        return `M${x1} ${y1} C${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
      }
      const isTop = e.lane !== 'bottom';
      const k = isTop ? nt++ : nb++;
      const ly = isTop ? top - 7 - k * 6 : bottom + 7 + k * 6;
      const dy = isTop ? 13 : NH - 13;
      const s = fwd ? 1 : -1;
      const xa = x1 + s * (9 + k * 5); const xb = x2 - s * (11 + k * 5);
      return roundPoly([[x1, a.y + dy], [xa, a.y + dy], [xa, ly], [xb, ly], [xb, b.y + dy], [x2, b.y + dy]]);
    });
    const total = sc.nodes.reduce((s, n) => s + (n.share ?? 0), 0);
    const maxShare = Math.max(...sc.nodes.map((n) => n.share ?? 0), 1);
    return { cols, gov, pos, paths, top, bottom, bandY, H, total, maxShare };
  }, [sc]);
}

const PACKETS: Record<SimEdge['mode'], { n: number; dur: number }> = {
  stream: { n: 3, dur: 2.7 }, batch: { n: 1, dur: 5.4 }, req: { n: 1, dur: 3.3 },
};
const DASH: Record<SimEdge['mode'], string | undefined> = { stream: undefined, batch: '6 4', req: '1.5 4' };

interface Props {
  sc: SimScenario;
  lens: Lens;
  sel: string | null;
  focus: Set<string> | null;
  onSelect: (id: string | null) => void;
  animate: boolean;
  speed: number;
}

export const SimDiagram = forwardRef<SVGSVGElement, Props>(function SimDiagram({ sc, lens, sel, focus, onSelect, animate, speed }, ref) {
  const lang = useLang();
  const L = useLayout(sc);
  const linked = useMemo(() => {
    if (!sel) return null;
    const s = new Set<string>([sel]);
    sc.edges.forEach((e) => { if (e.from === sel) s.add(e.to); if (e.to === sel) s.add(e.from); });
    return s;
  }, [sel, sc]);

  const second = (n: SimNode): string => {
    const prod = n.p ? P[n.p] : undefined;
    if (lens === 'cons') {
      if (n.share) return (prod?.units ?? []).filter((u) => u !== 'free').slice(0, 2).map((u) => UNIT_NAME[u][lang]).join(' + ');
      if (prod) return lang === 'zh' ? '免費／計落其他組件' : 'free / billed elsewhere';
      return lang === 'zh' ? '唔係 Google 收費' : 'not billed by Google';
    }
    if (lens === 'si' && n.si) return `${SI_ORDER.indexOf(n.si.role) + 1} · ${SI_NAME[n.si.role][lang]}`;
    if (lens === 'gov') return (n.tags ?? prod?.tags ?? []).slice(0, 3).map((t) => GOV_NAME[t][lang]).join(' · ');
    return n.sub[lang];
  };
  const lensOff = (n: SimNode) => (lens === 'cons' && !n.share) || (lens === 'si' && !n.si);

  return (
    <svg ref={ref} viewBox={`0 0 ${W} ${L.H}`} role="img"
      aria-label={lang === 'zh' ? `${sc.name.zh}data architecture 圖` : `${sc.name.en} data architecture`}
      style={{ minWidth: 1040, width: '100%', display: 'block' }}>
      <defs>
        <marker id="arch-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7.5" markerHeight="7.5" orient="auto-start-reverse">
          <path d="M0 0.8 L7 4 L0 7.2 Z" fill="var(--color-fg3)" />
        </marker>
      </defs>

      {/* stage headers: colour = stage */}
      {STAGES.map((s, ci) => {
        const x = PADX + ci * (NW + GAP);
        const label = STAGE_NAME[s][lang];
        return (
          <g key={s}>
            <rect x={x} y={3} width={NW} height={19} rx={5} fill={KIND_VAR[s]} opacity={0.14} />
            <rect x={x} y={3} width={4} height={19} rx={2} fill={KIND_VAR[s]} />
            <text x={x + NW / 2 + 2} y={16.5} textAnchor="middle" fontSize={fit(label, 11, NW - 14)} fontWeight={700} fill="var(--color-fg)">{label}</text>
          </g>
        );
      })}

      {/* governance band spans every stage */}
      <rect x={PADX} y={L.bandY} width={W - PADX * 2} height={BAND} rx={9} fill={KIND_VAR.gov} opacity={lens === 'gov' ? 0.2 : 0.1} />
      <rect x={PADX} y={L.bandY} width={W - PADX * 2} height={BAND} rx={9} fill="none" stroke={KIND_VAR.gov} strokeOpacity={0.55} strokeDasharray="4 4" />
      <text x={PADX + 12} y={L.bandY + 26} fontSize={11.5} fontWeight={700} fill="var(--color-fg)">{STAGE_NAME.gov[lang]}</text>
      <text x={PADX + 12} y={L.bandY + 41} fontSize={9.8} fill="var(--color-fg3)">{lang === 'zh' ? '橫跨所有階段' : 'spans all stages'}</text>

      {/* edges */}
      {sc.edges.map((e, i) => {
        const d = L.paths[i];
        if (!d) return null;
        const hot = sel != null && (e.from === sel || e.to === sel);
        const dim = (sel != null && !hot) || (focus != null && !(focus.has(e.from) && focus.has(e.to)));
        const pk = PACKETS[e.mode];
        const dur = pk.dur / speed;
        const colour = KIND_VAR[L.pos[e.from].node.stage];
        return (
          <g key={`${sc.id}-${i}`} opacity={dim ? 0.13 : 1}>
            <path d={d} fill="none" stroke={hot ? 'var(--color-fg)' : 'var(--color-fg4)'} strokeWidth={hot ? 1.8 : 1.3}
              strokeDasharray={DASH[e.mode]} markerEnd="url(#arch-arrow)">
              <title>{`${L.pos[e.from].node.label} → ${L.pos[e.to].node.label}: ${e.what[lang]}`}</title>
            </path>
            {animate && !dim && (
              <g key={speed}>
                {Array.from({ length: pk.n }, (_, k) => {
                  const begin = `-${((k * dur) / pk.n).toFixed(2)}s`;
                  const motion = <animateMotion dur={`${dur.toFixed(2)}s`} begin={begin} repeatCount="indefinite" path={d} />;
                  if (e.mode === 'batch') return <rect key={k} x={-4} y={-4} width={8} height={8} rx={1.5} fill={colour}>{motion}</rect>;
                  if (e.mode === 'req') return <circle key={k} r={3.4} fill="var(--color-canvas)" stroke={colour} strokeWidth={1.8}>{motion}</circle>;
                  return <circle key={k} r={3} fill={colour}>{motion}</circle>;
                })}
              </g>
            )}
          </g>
        );
      })}

      {/* nodes */}
      {Object.values(L.pos).map(({ x, y, w, h, node }) => {
        const c = KIND_VAR[node.stage];
        const active = sel === node.id;
        const op = Math.min(lensOff(node) ? 0.42 : 1, focus && !focus.has(node.id) ? 0.28 : 1, linked && !linked.has(node.id) ? 0.5 : 1);
        const band = node.stage === 'gov';
        const pct = lens === 'cons' && node.share ? Math.round((node.share / L.total) * 100) : null;
        const sub = second(node);
        const lines = band ? [sub] : wrap2(sub, 10.2, w - 20);
        return (
          <g key={node.id} transform={`translate(${x} ${y})`} opacity={op} style={{ cursor: 'pointer' }}
            role="button" tabIndex={0} aria-pressed={active} aria-label={`${node.label}: ${node.sub[lang]}`}
            onClick={() => onSelect(active ? null : node.id)}
            onKeyDown={(ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); onSelect(active ? null : node.id); } }}>
            <rect width={w} height={h} rx={8} fill="var(--color-canvas)" stroke={active ? c : 'var(--color-rule)'} strokeWidth={active ? 2.2 : 1} />
            <rect x={0} y={7} width={4} height={h - 14} rx={2} fill={c} />
            <text x={12} y={band ? 16 : 19} fontSize={fit(node.label, 11.6, w - 20)} fontWeight={600} fill="var(--color-fg)">{node.label}</text>
            {lines.map((ln, li) => (
              <text key={li} x={12} y={(band ? 30 : 33) + li * 12.5} fontSize={fit(ln, 10.2, w - 20)} fill="var(--color-fg3)">{ln}</text>
            ))}
            {pct != null && !band && (
              <>
                <rect x={12} y={52} width={w - 52} height={4} rx={2} fill="var(--color-rule)" />
                <rect x={12} y={52} width={Math.max(3, ((node.share ?? 0) / L.maxShare) * (w - 52))} height={4} rx={2} fill="var(--color-brand)" />
                <text x={w - 8} y={58} textAnchor="end" fontSize={11} fontWeight={700} fill="var(--color-fg)">{pct}%</text>
              </>
            )}
            {lens === 'si' && node.si && <circle cx={w - 10} cy={10} r={4} fill="var(--color-brand)" />}
          </g>
        );
      })}
    </svg>
  );
});
