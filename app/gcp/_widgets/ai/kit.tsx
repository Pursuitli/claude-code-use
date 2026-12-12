'use client';
import React from 'react';
import { useLang } from '@/lib/gcp/store';

export interface B { zh: string; en: string }
export const b = (zh: string, en: string): B => ({ zh, en });

/** const z = useZ(); z(b('中文', 'English')) or z('中文', 'English') */
export function useZ() {
  const lang = useLang();
  return (a: B | string, en?: string): string => (typeof a === 'string' ? (lang === 'zh' ? a : en ?? a) : a[lang]);
}

export function Field({ label, children }: { label: React.ReactNode; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-[11px] font-semibold uppercase tracking-[0.06em] text-fg3">{label}</div>
      <div className="mt-0.5 text-[13.5px] leading-[1.6] text-fg2">{children}</div>
    </div>
  );
}

/** Horizontal score bar, 0..1. Width = value / max. */
export function Meter({ value, max = 1, tone }: { value: number; max?: number; tone?: 'ok' | 'warn' | 'bad' | 'brand' }) {
  const w = Math.max(0, Math.min(1, max > 0 ? value / max : 0));
  const bg = tone === 'ok' ? 'bg-ok' : tone === 'warn' ? 'bg-warn' : tone === 'bad' ? 'bg-bad' : 'bg-brand';
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-well">
      <div className={`h-full rounded-full ${bg}`} style={{ width: `${w * 100}%` }} />
    </div>
  );
}
