'use client';

import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { Button, Eyebrow, SimBadge } from '../../_components/ui';
import { useLang } from '@/lib/gcp/store';

/** Bilingual string picker for widget chrome. */
export function useZ() {
  const lang = useLang();
  return (zh: string, en: string) => (lang === 'zh' ? zh : en);
}

/** Calculator state with a working reset. */
export function useInputs<S extends object>(defaults: S) {
  const [s, setS] = useState<S>(defaults);
  const set = <K extends keyof S>(k: K) => (v: S[K]) => setS((p) => ({ ...p, [k]: v }));
  return { s, set, reset: () => setS(defaults) };
}

/** Shared calculator frame: title, simulation badge, reset, inputs left, outputs right. */
export function Calc({ title, sim, onReset, inputs, children }: {
  title: string; sim?: string; onReset: () => void; inputs: React.ReactNode; children: React.ReactNode;
}) {
  const z = useZ();
  return (
    <div className="rounded-xl border border-rule bg-canvas">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule2 px-4 py-3">
        <div className="text-[14.5px] font-semibold text-fg">{title}</div>
        <div className="flex flex-wrap items-center gap-2">
          <SimBadge>{sim}</SimBadge>
          <Button size="sm" onClick={onReset}><RotateCcw className="h-3.5 w-3.5" />{z('重設', 'Reset')}</Button>
        </div>
      </div>
      <div className="grid gap-5 p-4 lg:grid-cols-[minmax(0,290px)_minmax(0,1fr)]">
        <div className="space-y-4">{inputs}</div>
        <div className="min-w-0 space-y-4">{children}</div>
      </div>
    </div>
  );
}

export function Stats({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">{children}</div>;
}

/** The formula behind the numbers, in plain text. */
export function Formula({ lines, example }: { lines: string[]; example?: string }) {
  const z = useZ();
  return (
    <div className="rounded-lg bg-well px-3.5 py-3">
      <Eyebrow>{z('公式', 'Formula')}</Eyebrow>
      <div className="mt-1.5 space-y-0.5 font-mono text-[12px] leading-[1.65] text-fg2">
        {lines.map((l, i) => <div key={i}>{l}</div>)}
      </div>
      {example && <div className="mt-2 border-t border-rule pt-2 text-[12px] leading-[1.6] text-fg3"><span className="font-semibold text-fg2">{z('驗算：', 'Check: ')}</span>{example}</div>}
    </div>
  );
}

export function ChartBox({ title, children, note }: { title: string; children: React.ReactNode; note?: string }) {
  return (
    <div className="rounded-lg border border-rule2 p-3">
      <div className="mb-2 text-[12.5px] font-semibold text-fg">{title}</div>
      {children}
      {note && <div className="mt-2 text-[11.5px] leading-snug text-fg3">{note}</div>}
    </div>
  );
}

export const months = (v: number, z: (zh: string, en: string) => string) =>
  Number.isFinite(v) ? `${v.toFixed(1)} ${z('個月', 'mo')}` : z('唔 payback', 'never');
