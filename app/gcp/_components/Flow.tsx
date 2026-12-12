'use client';

import React, { useMemo, useState } from 'react';
import type { FlowDiagram, FlowNode, Kind } from '@/lib/gcp/types';
import { tx, useLang } from '@/lib/gcp/store';
import { RT, cx } from './ui';

/* Data-driven left-to-right architecture diagram. Layout is computed:
   columns are evenly spaced, nodes stack inside a column, edges are curves.
   Click a node to read its note. */

export const KIND_VAR: Record<Kind, string> = {
  source: 'var(--color-k-source)', ingest: 'var(--color-k-ingest)', store: 'var(--color-k-store)',
  transform: 'var(--color-k-transform)', analytics: 'var(--color-k-analytics)', ai: 'var(--color-k-ai)',
  app: 'var(--color-k-app)', gov: 'var(--color-k-gov)', neutral: 'var(--color-k-neutral)',
};

const NW = 148; const NH = 52; const VGAP = 14; const CGAP = 58; const PADX = 10; const HEAD = 26;

/** Rough text width so labels can be shrunk instead of clipped (CJK ~1em, Latin ~0.56em). */
function textW(s: string, size: number) {
  let w = 0;
  for (const ch of s) w += /[⺀-￯]/.test(ch) ? size : size * 0.56;
  return w;
}
function fit(s: string, size: number, max: number) {
  const w = textW(s, size);
  return w <= max ? size : Math.max(8.5, (size * max) / w);
}

export function FlowView({ d, compact }: { d: FlowDiagram; compact?: boolean }) {
  const lang = useLang();
  const [sel, setSel] = useState<string | null>(null);

  const layout = useMemo(() => {
    const maxN = Math.max(...d.cols.map((c) => c.nodes.length), 1);
    const hasHead = d.cols.some((c) => c.label);
    const top = hasHead ? HEAD + 8 : 6;
    const H = top + maxN * NH + (maxN - 1) * VGAP + 8;
    const W = PADX * 2 + d.cols.length * NW + (d.cols.length - 1) * CGAP;
    const pos: Record<string, { x: number; y: number; col: number; node: FlowNode }> = {};
    d.cols.forEach((c, ci) => {
      const x = PADX + ci * (NW + CGAP);
      const colH = c.nodes.length * NH + (c.nodes.length - 1) * VGAP;
      const y0 = top + (H - top - 8 - colH) / 2;
      c.nodes.forEach((n, ni) => { pos[n.id] = { x, y: y0 + ni * (NH + VGAP), col: ci, node: n }; });
    });
    return { W, H, pos, top, hasHead };
  }, [d]);

  const selNode = sel ? layout.pos[sel]?.node : null;
  const linked = useMemo(() => {
    if (!sel) return null;
    const s = new Set<string>([sel]);
    d.edges.forEach((e) => { if (e.from === sel) s.add(e.to); if (e.to === sel) s.add(e.from); });
    return s;
  }, [sel, d.edges]);

  return (
    <figure className="rounded-xl border border-rule bg-panel">
      {d.title && <figcaption className="border-b border-rule2 px-4 py-2.5 text-[13px] font-semibold text-fg">{tx(d.title, lang)}</figcaption>}
      <div className="overflow-x-auto px-2 py-3">
        <svg viewBox={`0 0 ${layout.W} ${layout.H}`} role="img" aria-label={tx(d.title, lang) || 'diagram'}
          style={{ minWidth: Math.min(layout.W, compact ? 420 : 560), width: '100%', maxWidth: layout.W * 1.25, display: 'block', margin: '0 auto' }}>
          <defs>
            <marker id="gc-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0.8 L7 4 L0 7.2 Z" fill="var(--color-fg4)" />
            </marker>
          </defs>
          {layout.hasHead && d.cols.map((c, ci) => c.label ? (
            <text key={ci} x={PADX + ci * (NW + CGAP) + NW / 2} y={HEAD - 8} textAnchor="middle"
              fontSize={fit(tx(c.label, lang), 10.5, NW + 30)} fontWeight={600} fill="var(--color-fg3)" style={{ letterSpacing: '0.04em' }}>
              {tx(c.label, lang).toUpperCase()}
            </text>) : null)}

          {d.edges.map((e, i) => {
            const a = layout.pos[e.from]; const b = layout.pos[e.to];
            if (!a || !b) return null;
            let path: string; let lx: number; let ly: number;
            if (a.col === b.col) {
              const down = b.y > a.y;
              const x = a.x + NW / 2; const y1 = down ? a.y + NH : a.y; const y2 = down ? b.y : b.y + NH;
              path = `M${x} ${y1} L${x} ${y2}`; lx = x + 6; ly = (y1 + y2) / 2 + 3;
            } else {
              const fwd = b.col > a.col;
              const x1 = fwd ? a.x + NW : a.x; const x2 = fwd ? b.x : b.x + NW;
              const y1 = a.y + NH / 2; const y2 = b.y + NH / 2;
              const mx = (x1 + x2) / 2;
              path = `M${x1} ${y1} C${mx} ${y1}, ${mx} ${y2}, ${x2 + (fwd ? -2 : 2)} ${y2}`;
              lx = mx; ly = (y1 + y2) / 2 - 4;
            }
            const dim = linked && !(linked.has(e.from) && linked.has(e.to) && (e.from === sel || e.to === sel));
            const label = tx(e.label, lang);
            return (
              <g key={i} opacity={dim ? 0.18 : 1}>
                <path d={path} fill="none" stroke="var(--color-fg4)" strokeWidth={1.4} markerEnd="url(#gc-arrow)"
                  className={e.animated ? 'gc-flowing' : undefined} strokeDasharray={!e.animated && e.dashed ? '4 4' : undefined} />
                {label && (
                  <text x={lx} y={ly} textAnchor={a.col === b.col ? 'start' : 'middle'} fontSize={fit(label, 9.5, CGAP + 40)} fill="var(--color-fg3)"
                    stroke="var(--color-panel)" strokeWidth={3} paintOrder="stroke">{label}</text>
                )}
              </g>
            );
          })}

          {Object.values(layout.pos).map(({ x, y, node }) => {
            const c = KIND_VAR[node.kind ?? 'neutral'];
            const active = sel === node.id;
            const dim = linked && !linked.has(node.id);
            const label = tx(node.label, lang); const sub = tx(node.sub, lang);
            return (
              <g key={node.id} transform={`translate(${x} ${y})`} opacity={dim ? 0.3 : 1}
                onClick={() => setSel(active ? null : node.id)} style={{ cursor: 'pointer' }}
                role="button" tabIndex={0} aria-label={label}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSel(active ? null : node.id); } }}>
                <rect width={NW} height={NH} rx={8} fill="var(--color-canvas)" stroke={active ? c : 'var(--color-rule)'} strokeWidth={active ? 2 : 1} />
                <rect width={4} height={NH - 16} x={0} y={8} rx={2} fill={c} />
                <text x={14} y={sub ? 22 : NH / 2 + 4} fontSize={fit(label, 12, NW - 22)} fontWeight={600} fill="var(--color-fg)">{label}</text>
                {sub && <text x={14} y={38} fontSize={fit(sub, 10, NW - 22)} fill="var(--color-fg3)">{sub}</text>}
                {node.note && <circle cx={NW - 9} cy={9} r={2.5} fill={c} className={active ? undefined : 'gc-pulse'} />}
              </g>
            );
          })}
        </svg>
      </div>
      {selNode?.note ? (
        <div className="gc-fade border-t border-rule2 px-4 py-3 text-[13.5px] leading-[1.7]">
          <div className="mb-1 flex items-center gap-2 text-[13px] font-semibold text-fg">
            <span className="h-2.5 w-2.5 rounded-sm" style={{ background: KIND_VAR[selNode.kind ?? 'neutral'] }} />
            {tx(selNode.label, lang)}
          </div>
          <RT text={selNode.note} />
        </div>
      ) : (
        Object.values(layout.pos).some((p) => p.node.note) && (
          <div className="border-t border-rule2 px-4 py-2 text-[12px] text-fg3">{lang === 'zh' ? '撳任何一格睇解釋。' : 'Click any box for its explanation.'}</div>
        )
      )}
      {d.caption && <div className={cx('border-t border-rule2 px-4 py-2.5 text-[12.5px] leading-[1.65] text-fg3')}><RT text={d.caption} /></div>}
    </figure>
  );
}

/** Legend of the eight stage colours, reused by the simulator and the product map. */
export function KindLegend({ kinds }: { kinds?: Kind[] }) {
  const lang = useLang();
  const NAMES: Record<Kind, { zh: string; en: string }> = {
    source: { zh: 'Data source', en: 'Sources' }, ingest: { zh: 'Ingestion', en: 'Ingestion' }, store: { zh: 'Storage', en: 'Storage' },
    transform: { zh: 'Transformation', en: 'Transformation' }, analytics: { zh: '分析', en: 'Analytics' }, ai: { zh: 'AI', en: 'AI' },
    app: { zh: '業務應用', en: 'Applications' }, gov: { zh: 'Governance', en: 'Governance' }, neutral: { zh: '其他', en: 'Other' },
  };
  const list = kinds ?? (['source', 'ingest', 'store', 'transform', 'analytics', 'ai', 'app', 'gov'] as Kind[]);
  return (
    <div className="flex flex-wrap gap-x-3.5 gap-y-1.5 text-[11.5px] text-fg3">
      {list.map((k) => (
        <span key={k} className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: KIND_VAR[k] }} />{NAMES[k][lang]}</span>
      ))}
    </div>
  );
}
