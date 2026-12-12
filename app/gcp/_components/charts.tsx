'use client';

import React from 'react';
import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

/* Thin wrappers over Recharts that bake in the portal's chart rules:
   one axis, thin marks (bars <= 24px, 4px rounded data-end), 2px lines,
   recessive hairline grid, text in text tokens (never the series colour),
   a legend whenever there are two or more series, hover tooltip always.
   Series colours come from --color-s1..s8 IN ORDER; never cycle or reorder. */

export const SERIES = ['var(--color-s1)', 'var(--color-s2)', 'var(--color-s3)', 'var(--color-s4)', 'var(--color-s5)', 'var(--color-s6)', 'var(--color-s7)', 'var(--color-s8)'];

export interface SeriesDef { key: string; label: string; color?: string }
type Row = Record<string, string | number | null | undefined>;
type Fmt = (v: number) => string;

const tick = { fontSize: 11, fill: 'var(--color-fg3)' };

function Tip({ active, payload, label, fmt }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-rule bg-canvas px-3 py-2 text-[12px] shadow-lg shadow-black/10">
      <div className="mb-1 font-semibold text-fg">{label}</div>
      {payload.map((p: any) => (
        <div key={p.dataKey} className="flex items-center gap-2 text-fg2">
          <span className="h-2 w-2 rounded-sm" style={{ background: p.color ?? p.fill }} />
          <span className="flex-1">{p.name}</span>
          <span className="gc-num font-semibold text-fg">{fmt ? fmt(Number(p.value)) : p.value}</span>
        </div>
      ))}
    </div>
  );
}

export function Legend({ series }: { series: SeriesDef[] }) {
  if (series.length < 2) return null;
  return (
    <div className="mb-2 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-fg2">
      {series.map((s, i) => <span key={s.key} className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: s.color ?? SERIES[i] }} />{s.label}</span>)}
    </div>
  );
}

/** Vertical bars. `stacked` stacks the series; `colorBy` colours each bar of a
 *  single series by an index into SERIES (use only when bars ARE the categories). */
export function Bars({ data, x, series, fmt, height = 240, stacked, horizontal, refLine, colorByIndex }: {
  data: Row[]; x: string; series: SeriesDef[]; fmt?: Fmt; height?: number; stacked?: boolean; horizontal?: boolean;
  refLine?: { value: number; label: string }; colorByIndex?: boolean;
}) {
  return (
    <div>
      <Legend series={series} />
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={data} layout={horizontal ? 'vertical' : 'horizontal'} margin={{ top: 8, right: 12, bottom: 0, left: 0 }} barCategoryGap="28%">
          <CartesianGrid stroke="var(--color-grid)" vertical={!!horizontal} horizontal={!horizontal} />
          {horizontal ? (
            <>
              <XAxis type="number" tick={tick} tickLine={false} axisLine={false} tickFormatter={fmt as any} />
              <YAxis type="category" dataKey={x} tick={tick} tickLine={false} axisLine={{ stroke: 'var(--color-axis)' }} width={110} />
            </>
          ) : (
            <>
              <XAxis dataKey={x} tick={tick} tickLine={false} axisLine={{ stroke: 'var(--color-axis)' }} interval="preserveStartEnd" />
              <YAxis tick={tick} tickLine={false} axisLine={false} tickFormatter={fmt as any} width={56} />
            </>
          )}
          <Tooltip cursor={{ fill: 'var(--color-well)', opacity: 0.6 }} content={<Tip fmt={fmt} />} />
          {refLine && (horizontal
            ? <ReferenceLine x={refLine.value} stroke="var(--color-fg3)" strokeDasharray="6 4" strokeWidth={1.5} label={{ value: refLine.label, fontSize: 11, fill: 'var(--color-fg3)', position: 'top' }} />
            : <ReferenceLine y={refLine.value} stroke="var(--color-fg3)" strokeDasharray="6 4" strokeWidth={1.5} label={{ value: refLine.label, fontSize: 11, fill: 'var(--color-fg3)', position: 'insideTopRight' }} />)}
          {series.map((s, i) => (
            <Bar key={s.key} dataKey={s.key} name={s.label} fill={s.color ?? SERIES[i]} maxBarSize={24} stackId={stacked ? 'a' : undefined}
              radius={stacked ? (i === series.length - 1 ? (horizontal ? [0, 4, 4, 0] : [4, 4, 0, 0]) : 0) : (horizontal ? [0, 4, 4, 0] : [4, 4, 0, 0])}
              stroke={stacked ? 'var(--color-canvas)' : undefined} strokeWidth={stacked ? 1.5 : 0} isAnimationActive={false}>
              {colorByIndex && series.length === 1 && data.map((_, di) => <Cell key={di} fill={SERIES[di % SERIES.length]} />)}
            </Bar>
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function Lines({ data, x, series, fmt, height = 240, refLine }: {
  data: Row[]; x: string; series: SeriesDef[]; fmt?: Fmt; height?: number; refLine?: { value: number; label: string };
}) {
  return (
    <div>
      <Legend series={series} />
      <ResponsiveContainer width="100%" height={height}>
        <LineChart data={data} margin={{ top: 8, right: 14, bottom: 0, left: 0 }}>
          <CartesianGrid stroke="var(--color-grid)" vertical={false} />
          <XAxis dataKey={x} tick={tick} tickLine={false} axisLine={{ stroke: 'var(--color-axis)' }} interval="preserveStartEnd" minTickGap={24} />
          <YAxis tick={tick} tickLine={false} axisLine={false} tickFormatter={fmt as any} width={56} />
          <Tooltip cursor={{ stroke: 'var(--color-axis)' }} content={<Tip fmt={fmt} />} />
          {refLine && <ReferenceLine y={refLine.value} stroke="var(--color-fg3)" strokeDasharray="6 4" strokeWidth={1.5} label={{ value: refLine.label, fontSize: 11, fill: 'var(--color-fg3)', position: 'insideTopRight' }} />}
          {series.map((s, i) => (
            <Line key={s.key} type="monotone" dataKey={s.key} name={s.label} stroke={s.color ?? SERIES[i]} strokeWidth={2} dot={false}
              activeDot={{ r: 4, stroke: 'var(--color-canvas)', strokeWidth: 2 }} isAnimationActive={false} />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
