'use client';

import React, { useState } from 'react';
import { Check, Minus, Wrench, X } from 'lucide-react';
import { Eyebrow, SimBadge, cx } from '../../_components/ui';
import { useZ } from './kit';
import { LINKS, PARTIES, SITUATIONS, type LinkId, type Party, type St } from './incentives';

/* Four parties, six pairwise links. Pick a situation: each link is marked
   aligned / in conflict / unaffected with an icon and a word (never colour
   alone), and the lever a partner manager would pull is listed. */

const POS: Record<Party, { x: number; y: number }> = { google: { x: 10, y: 12 }, seller: { x: 390, y: 12 }, partner: { x: 10, y: 248 }, customer: { x: 390, y: 248 } };
const NW = 160; const NH = 60;
const STROKE: Record<St, string> = { a: 'var(--color-ok)', c: 'var(--color-bad)', n: 'var(--color-rule)' };
/** where along the link the badge sits (diagonals are offset so they do not collide) */
const AT: Record<LinkId, number> = { gs: 0.5, pc: 0.5, gp: 0.5, sc: 0.5, gc: 0.3, sp: 0.3 };

function Glyph({ s, x, y }: { s: St; x: number; y: number }) {
  const p = s === 'a' ? 'M-4 0 L-1 3 L4 -3' : s === 'c' ? 'M-3 -3 L3 3 M3 -3 L-3 3' : 'M-3.5 0 L3.5 0';
  return <path d={p} transform={`translate(${x} ${y})`} fill="none" stroke={s === 'n' ? 'var(--color-fg3)' : STROKE[s]} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />;
}

export function IncentiveMap() {
  const z = useZ();
  const [id, setId] = useState(SITUATIONS[0].id);
  const sit = SITUATIONS.find((x) => x.id === id) ?? SITUATIONS[0];
  const word = (s: St) => (s === 'a' ? z('一致', 'aligned') : s === 'c' ? z('衝突', 'conflict') : z('無影響', 'neutral'));
  const center = (p: Party) => ({ x: POS[p].x + NW / 2, y: POS[p].y + NH / 2 });

  return (
    <div className="rounded-xl border border-rule bg-canvas">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule2 px-4 py-3">
        <div className="text-[14.5px] font-semibold text-fg">{z('四方誘因地圖', 'The four-party incentive map')}</div>
        <SimBadge>{z('示意 model · 行業慣例，唔係 Google 內部流程', 'Illustrative model · industry convention, not a Google process')}</SimBadge>
      </div>
      <div className="space-y-4 p-4">
        <div>
          <Eyebrow>{z('揀一個處境', 'Pick a situation')}</Eyebrow>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {SITUATIONS.map((x) => (
              <button key={x.id} type="button" aria-pressed={x.id === id} onClick={() => setId(x.id)}
                className={cx('rounded-lg border px-2.5 py-1.5 text-left text-[12.5px] font-medium', x.id === id ? 'border-brand/40 bg-brandsoft text-brand' : 'border-rule text-fg2 hover:bg-panel')}>
                {z(...x.label)}
              </button>
            ))}
          </div>
          <p className="mt-2 text-[13.5px] leading-[1.65] text-fg2">{z(...sit.ctx)}</p>
        </div>

        <div className="overflow-x-auto rounded-lg border border-rule2 bg-panel p-2">
          <svg viewBox="0 0 560 320" style={{ minWidth: 500 }} className="w-full" role="img" aria-label={z('四方之間六條關係線', 'Six links between the four parties')}>
            {LINKS.map((l) => {
              const a = center(l.a); const b = center(l.b);
              const st: St = sit.links[l.id]?.s ?? 'n';
              const t = AT[l.id];
              const mx = a.x + (b.x - a.x) * t; const my = a.y + (b.y - a.y) * t;
              const w = word(st); const bw = 30 + w.length * (/[一-鿿]/.test(w) ? 11.5 : 6.2);
              return (
                <g key={l.id}>
                  <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={STROKE[st]} strokeWidth={st === 'n' ? 1.25 : 2.25} strokeDasharray={st === 'c' ? '7 5' : undefined} />
                  <rect x={mx - bw / 2} y={my - 11} width={bw} height={22} rx={11} fill="var(--color-canvas)" stroke={STROKE[st]} strokeWidth={1.25} />
                  <Glyph s={st} x={mx - bw / 2 + 13} y={my} />
                  <text x={mx - bw / 2 + 23} y={my + 4} fontSize={11.5} fontWeight={600} fill="var(--color-fg)">{w}</text>
                </g>
              );
            })}
            {PARTIES.map((p) => (
              <g key={p.id}>
                <rect x={POS[p.id].x} y={POS[p.id].y} width={NW} height={NH} rx={10} fill="var(--color-canvas)" stroke="var(--color-fg3)" strokeWidth={1.25} />
                <text x={POS[p.id].x + NW / 2} y={POS[p.id].y + 25} textAnchor="middle" fontSize={13.5} fontWeight={700} fill="var(--color-fg)">{z(...p.name)}</text>
                <text x={POS[p.id].x + NW / 2} y={POS[p.id].y + 43} textAnchor="middle" fontSize={10.5} fill="var(--color-fg3)">{z(...p.short)}</text>
              </g>
            ))}
          </svg>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2">
          {PARTIES.map((p) => (
            <div key={p.id} className="rounded-lg border border-rule2 bg-panel px-3.5 py-3">
              <div className="text-[13px] font-semibold text-fg">{z(...p.name)}</div>
              <div className="mt-0.5 text-[11.5px] leading-snug text-fg3">{z('平時量度：', 'Measured on: ')}{z(...p.metrics)}</div>
              <div className="mt-1.5 text-[13px] leading-[1.6] text-fg2"><span className="font-semibold text-fg">{z('呢個處境想要：', 'Wants here: ')}</span>{z(...sit.want[p.id])}</div>
            </div>
          ))}
        </div>

        <div>
          <Eyebrow>{z('六條關係線', 'The six links')}</Eyebrow>
          <ul className="mt-1.5 space-y-1.5">
            {LINKS.map((l) => {
              const e = sit.links[l.id]; const st: St = e?.s ?? 'n';
              const Icon = st === 'a' ? Check : st === 'c' ? X : Minus;
              const name = (p: Party) => z(...PARTIES.find((q) => q.id === p)!.name);
              return (
                <li key={l.id} className="flex gap-2.5 text-[13px] leading-[1.6]">
                  <span className={cx('mt-0.5 inline-flex h-5 shrink-0 items-center gap-1 rounded-full px-1.5 text-[11px] font-semibold', st === 'a' ? 'bg-oksoft text-ok' : st === 'c' ? 'bg-badsoft text-bad' : 'bg-well text-fg3')}>
                    <Icon className="h-3 w-3" />{word(st)}
                  </span>
                  <span className="text-fg2"><span className="font-semibold text-fg">{name(l.a)} ↔ {name(l.b)}</span>{e ? <>：{z(...e.n)}</> : <span className="text-fg3">{z('：呢個處境冇直接拉扯。', ': no direct pull in this situation.')}</span>}</span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="rounded-lg border-l-[3px] border-brand bg-brandsoft/60 px-4 py-3">
          <Eyebrow className="text-brand"><Wrench className="mr-1 inline h-3.5 w-3.5 align-[-2px]" />{z('Partner manager 可以拉嘅槓桿', 'The lever a partner manager pulls')}</Eyebrow>
          <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[13.5px] leading-[1.65] text-fg">
            {sit.levers.map((lv, i) => <li key={i}>{z(...lv)}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}
