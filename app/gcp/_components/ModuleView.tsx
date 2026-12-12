'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Clock } from 'lucide-react';
import type { L, Rich } from '@/lib/gcp/types';
import { JD, MODULES, chapterHref, moduleById } from '@/lib/gcp/curriculum';
import { tx, useStore } from '@/lib/gcp/store';
import { Eyebrow, RT, cx } from './ui';

export function ModuleView({ moduleId, chapters }: { moduleId: string; chapters: { slug: string; summary: Rich; outcomes: L[] }[] }) {
  const s = useStore(); const lang = s.lang; const zh = lang === 'zh';
  const m = moduleById(moduleId)!;
  return (
    <div>
      <div className="text-[12.5px] text-fg3"><Link href="/gcp/" className="hover:text-brand">{zh ? '總覽' : 'Overview'}</Link> / M{m.n}</div>
      <h1 className="mt-3 text-[32px] leading-[1.15] font-semibold tracking-[-0.025em] text-fg sm:text-[38px]">{tx(m.title, lang)}</h1>
      <p className="mt-3 max-w-[72ch] text-[15.5px] leading-[1.75] text-fg2">{tx(m.blurb, lang)}</p>
      <div className="mt-4 flex flex-wrap gap-2 text-[12px]">
        <span className="rounded-md bg-well px-2 py-1 font-medium text-fg3">{zh ? `佔課程約 ${m.weight}%` : `~${m.weight}% of the curriculum`}</span>
        {m.jd.map((n) => <span key={n} className="rounded-md bg-brandsoft px-2 py-1 font-medium text-brand">JD #{n} · {tx(JD[n - 1].title, lang)}</span>)}
        {m.prereq.map((p) => { const pm = MODULES.find((x) => x.id === p)!; return <Link key={p} href={`/gcp/${p}/`} className="rounded-md border border-rule px-2 py-1 font-medium text-fg3 hover:text-brand">{zh ? '先修' : 'Prerequisite'}: M{pm.n}</Link>; })}
      </div>
      <div className="mt-7 space-y-3">
        {m.chapters.map((c, i) => {
          const done = !!s.done[`${m.id}/${c.slug}`];
          const extra = chapters.find((x) => x.slug === c.slug);
          return (
            <Link key={c.slug} href={chapterHref(m.id, c.slug)} className="group flex gap-4 rounded-xl border border-rule p-4 transition-colors hover:border-brand sm:p-5">
              <span className={cx('gc-num flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[13px] font-semibold', done ? 'bg-ok text-canvas' : 'bg-well text-fg3')}>{done ? <Check className="h-4 w-4" /> : `${m.n}.${i + 1}`}</span>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-[16.5px] font-semibold text-fg group-hover:text-brand">{tx(c.title, lang)}</h2>
                  <span className="inline-flex shrink-0 items-center gap-1 text-[12px] text-fg3"><Clock className="h-3 w-3" />{c.minutes}m</span>
                </div>
                {extra?.summary && <RT text={extra.summary} className="mt-1 text-[13.5px] leading-[1.65] text-fg3" />}
              </div>
              <ArrowRight className="mt-1.5 h-4 w-4 shrink-0 text-fg4 group-hover:text-brand" />
            </Link>
          );
        })}
      </div>
      <Eyebrow className="mt-8">{zh ? '提示' : 'Tip'}</Eyebrow>
      <p className="mt-1 text-[13px] leading-[1.7] text-fg3">{zh ? '每章尾有「標記為已完成」。概念同產品卡亦可以逐個標記「已掌握」，進度會存喺你部機嘅瀏覽器。' : 'Each chapter ends with “mark as complete”. Concept and product cards can be marked “understood” one by one; progress is stored in this browser.'}</p>
    </div>
  );
}
