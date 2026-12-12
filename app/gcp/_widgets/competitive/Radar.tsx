'use client';

import React, { useState } from 'react';
import { useLang } from '@/lib/gcp/store';
import { SERIES } from '../../_components/charts';
import { Eyebrow, Panel, SimBadge, cx } from '../../_components/ui';
import { PLATS, RADAR, type PlatId } from './data';

const W = 400; const H = 330; const CX = W / 2; const CY = 168; const R = 108;
const COLOR: Record<PlatId, string> = { gcp: SERIES[0], aws: SERIES[1], azure: SERIES[2], dbx: SERIES[3], snow: SERIES[4] };
const SHORT: Record<PlatId, string> = { gcp: 'Google Cloud', aws: 'AWS', azure: 'Microsoft', dbx: 'Databricks', snow: 'Snowflake' };

function pt(i: number, n: number, v: number): [number, number] {
  const a = (Math.PI * 2 * i) / n - Math.PI / 2;
  return [CX + Math.cos(a) * R * (v / 5), CY + Math.sin(a) * R * (v / 5)];
}
function twoLines(s: string): string[] {
  if (s.length <= 13 || !/[ -]/.test(s)) return [s];
  const mid = s.length / 2; let best = -1;
  for (let i = 0; i < s.length; i++) if ((s[i] === ' ' || s[i] === '-') && (best < 0 || Math.abs(i - mid) < Math.abs(best - mid))) best = i;
  return [s.slice(0, best + (s[best] === '-' ? 1 : 0)), s.slice(best + 1)];
}

/** Radar of illustrative 1–5 scores on eight vendor-level dimensions. */
export function Radar() {
  const lang = useLang();
  const zh = lang === 'zh';
  const [on, setOn] = useState<PlatId[]>(['gcp', 'azure', 'dbx']);
  const [axis, setAxis] = useState(3);
  const n = RADAR.length;
  const toggle = (id: PlatId) => setOn((cur) => (cur.includes(id) ? (cur.length > 1 ? cur.filter((x) => x !== id) : cur) : PLATS.map((p) => p.id).filter((x) => x === id || cur.includes(x))));
  const a = RADAR[axis];

  return (
    <Panel>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SimBadge>{zh ? '示意分數 · 作者判斷' : 'Illustrative scores · author’s judgement'}</SimBadge>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label={zh ? '比較邊幾個' : 'Vendors compared'}>
          {PLATS.map((p) => {
            const active = on.includes(p.id);
            return (
              <button key={p.id} type="button" aria-pressed={active} onClick={() => toggle(p.id)}
                className={cx('inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[12px] font-medium transition-colors', active ? 'border-rule bg-panel text-fg' : 'border-rule2 text-fg4 hover:text-fg2')}>
                <span className="h-2.5 w-2.5 rounded-sm" style={{ background: COLOR[p.id], opacity: active ? 1 : 0.3 }} />{SHORT[p.id]}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-2 grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-center">
        <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto w-full max-w-[460px]" role="img"
          aria-label={zh ? '八個維度嘅雷達圖，分數見右邊表格' : 'Radar chart over eight dimensions; scores are in the table'}>
          {[1, 2, 3, 4, 5].map((lv) => (
            <polygon key={lv} points={RADAR.map((_, i) => pt(i, n, lv).join(',')).join(' ')} fill="none" stroke="var(--color-grid)" strokeWidth={1} />
          ))}
          {RADAR.map((ax, i) => {
            const [x, y] = pt(i, n, 5); const [lx, ly] = pt(i, n, 6.05);
            const lines = zh ? [ax.name.zh] : twoLines(ax.name.en);
            const anchor = Math.abs(lx - CX) < 8 ? 'middle' : lx > CX ? 'start' : 'end';
            return (
              <g key={ax.id}>
                <line x1={CX} y1={CY} x2={x} y2={y} stroke={i === axis ? 'var(--color-fg3)' : 'var(--color-grid)'} strokeWidth={i === axis ? 1.5 : 1} />
                <text x={lx} y={ly - (lines.length - 1) * 6} textAnchor={anchor} dominantBaseline="middle" fontSize={11.5} fontWeight={i === axis ? 700 : 500}
                  fill={i === axis ? 'var(--color-fg)' : 'var(--color-fg3)'} className="cursor-pointer" onClick={() => setAxis(i)}>
                  {lines.map((ln, li) => <tspan key={li} x={lx} dy={li === 0 ? 0 : 13}>{ln}</tspan>)}
                </text>
              </g>
            );
          })}
          {PLATS.filter((p) => on.includes(p.id)).map((p) => (
            <g key={p.id}>
              <polygon points={RADAR.map((ax, i) => pt(i, n, ax.scores[p.id]).join(',')).join(' ')} fill={COLOR[p.id]} fillOpacity={0.1} stroke={COLOR[p.id]} strokeWidth={2} strokeLinejoin="round" />
              {RADAR.map((ax, i) => { const [x, y] = pt(i, n, ax.scores[p.id]); return <circle key={ax.id} cx={x} cy={y} r={3} fill={COLOR[p.id]} stroke="var(--color-canvas)" strokeWidth={1.5} />; })}
            </g>
          ))}
          <text x={CX + 4} y={CY - R - 3} fontSize={9.5} fill="var(--color-fg4)">5</text>
          <text x={CX + 4} y={CY - R * 0.2 - 3} fontSize={9.5} fill="var(--color-fg4)">1</text>
        </svg>

        <div>
          <Eyebrow>{zh ? '撳維度睇分數同理由' : 'Pick a dimension for scores and reasoning'}</Eyebrow>
          <div className="mt-1.5 flex flex-wrap gap-1">
            {RADAR.map((ax, i) => (
              <button key={ax.id} type="button" aria-pressed={i === axis} onClick={() => setAxis(i)}
                className={cx('rounded-md px-2 py-1 text-[11.5px] font-medium', i === axis ? 'bg-brandsoft text-brand' : 'bg-well text-fg3 hover:text-fg')}>{ax.name[lang]}</button>
            ))}
          </div>
          <div key={a.id} className="gc-fade mt-2.5 rounded-lg border border-rule2 bg-panel p-3">
            <div className="text-[13.5px] font-semibold text-fg">{a.name[lang]}</div>
            <dl className="mt-1.5 space-y-1">
              {PLATS.map((p) => (
                <div key={p.id} className={cx('flex items-center gap-2 text-[12.5px]', on.includes(p.id) ? 'text-fg' : 'text-fg4')}>
                  <span className="h-2.5 w-2.5 shrink-0 rounded-sm" style={{ background: COLOR[p.id], opacity: on.includes(p.id) ? 1 : 0.3 }} />
                  <dt className="w-[92px] shrink-0">{SHORT[p.id]}</dt>
                  <dd className="flex flex-1 items-center gap-2">
                    <span className="h-1.5 flex-1 rounded-full bg-well"><span className="block h-full rounded-full bg-fg3" style={{ width: `${(a.scores[p.id] / 5) * 100}%` }} /></span>
                    <span className="gc-num w-3 text-right font-semibold">{a.scores[p.id]}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 text-[12.5px] leading-[1.6] text-fg2">{a.why[lang]}</p>
          </div>
        </div>
      </div>
      <p className="mt-2.5 text-[11.5px] leading-[1.6] text-fg3">
        {zh ? '點樣讀：每條軸 1（弱）至 5（強），係作者根據研究資料作出嘅示意判斷，唔係任何分析機構嘅評分。重點係形狀：無一個 vendor 八條軸都贏，Google 嘅形狀係「自家 model 同易用好強、分發同 multi-cloud 中立弱」。' : 'How to read: each axis runs 1 (weak) to 5 (strong) and is the author’s illustrative judgement from the research, not an analyst rating. The shape is the point: no vendor wins all eight axes, and Google’s shape is strong on first-party models and ease, weak on distribution and multi-cloud neutrality.'}
      </p>
    </Panel>
  );
}
