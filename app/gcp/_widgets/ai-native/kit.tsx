'use client';

import React from 'react';
import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react';
import { useLang } from '@/lib/gcp/store';
import { cx } from '../../_components/ui';
import { QUARTERS, type Bi } from './data';

/** const L = useL(); L({ zh, en }) or L('中文', 'English') */
export function useL() {
  const lang = useLang();
  return (a: Bi | string, en?: string) => (typeof a === 'string' ? (lang === 'zh' ? a : en ?? a) : a[lang]);
}

export const f = {
  usd: (v: number) => {
    if (!Number.isFinite(v)) return '–';
    const a = Math.abs(v);
    if (a >= 1e8) return `$${(v / 1e6).toFixed(0)}M`;
    if (a >= 1e6) return `$${(v / 1e6).toFixed(a >= 1e7 ? 1 : 2)}M`;
    if (a >= 1e3) return `$${Math.round(v / 1e3)}K`;
    return `$${Math.round(v)}`;
  },
  pct: (v: number) => (Number.isFinite(v) ? `${Math.round(v * 100)}%` : '–'),
  num: (v: number, d = 0) => (Number.isFinite(v) ? v.toLocaleString('en-US', { maximumFractionDigits: d, minimumFractionDigits: d }) : '–'),
  signedPct: (v: number) => (Number.isFinite(v) ? `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(Math.round(v * 100))}%` : '–'),
  signedPts: (v: number) => (Number.isFinite(v) ? `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(Math.round(v * 100))} pts` : '–'),
  range: (from: number, to: number) => (from === to ? QUARTERS[from] : `${QUARTERS[from]}–${QUARTERS[to]}`),
};

export function Select<V extends string>({ label, value, onChange, options }: { label: string; value: V; onChange: (v: V) => void; options: { value: V; label: string }[] }) {
  return (
    <label className="flex min-w-0 flex-col gap-1">
      <span className="text-[11px] font-medium text-fg3">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value as V)}
        className="h-8 max-w-full rounded-lg border border-rule bg-canvas px-2 text-[12.5px] text-fg outline-none focus-visible:border-brand">
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </label>
  );
}

/** Change against the prior period. `good` says which direction is good; 'none' keeps it neutral. */
export function Delta({ text, value, good = 'up' }: { text: string; value: number; good?: 'up' | 'down' | 'none' }) {
  if (!Number.isFinite(value)) return <span className="text-[11.5px] text-fg4">–</span>;
  const flat = Math.abs(value) < 0.005;
  const positive = good === 'none' || flat ? null : (value > 0) === (good === 'up');
  const Icon = flat ? Minus : value > 0 ? ArrowUpRight : ArrowDownRight;
  return (
    <span className={cx('gc-num inline-flex items-center gap-0.5 text-[11.5px] font-semibold', positive == null ? 'text-fg3' : positive ? 'text-ok' : 'text-bad')}>
      <Icon className="h-3 w-3" aria-hidden />{text}
    </span>
  );
}

export function Card({ title, sub, children, className, right }: { title: React.ReactNode; sub?: React.ReactNode; children: React.ReactNode; className?: string; right?: React.ReactNode }) {
  return (
    <section className={cx('min-w-0 rounded-xl border border-rule bg-canvas p-3.5 sm:p-4', className)}>
      <div className="mb-2.5 flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <h4 className="text-[13.5px] font-semibold text-fg">{title}</h4>
          {sub && <p className="mt-0.5 text-[11.5px] leading-snug text-fg3">{sub}</p>}
        </div>
        {right}
      </div>
      {children}
    </section>
  );
}
