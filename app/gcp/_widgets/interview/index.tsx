'use client';
import React, { useMemo, useState } from 'react';
import type { ComponentType } from 'react';
import { questions as A } from '@/lib/gcp/content/interview/questions-a';
import { questions as B } from '@/lib/gcp/content/interview/questions-b';
import { useStore } from '@/lib/gcp/store';
import { INTERVIEW_CATS, InterviewCard } from '../../_components/assess';
import { cx } from '../../_components/ui';
import { widgets as extra } from './extra';

const ALL = [...A, ...B];

function Bank() {
  const s = useStore(); const lang = s.lang; const zh = lang === 'zh';
  const [cat, setCat] = useState<string>('all');
  const [todo, setTodo] = useState(false);
  const list = useMemo(() => ALL.filter((q) => (cat === 'all' || q.cat === cat) && (!todo || !s.learned[`iq:${q.id}`])), [cat, todo, s.learned]);
  const done = ALL.filter((q) => s.learned[`iq:${q.id}`]).length;
  const cats = Object.keys(INTERVIEW_CATS) as (keyof typeof INTERVIEW_CATS)[];
  return (
    <div>
      <div className="sticky top-[52px] z-10 -mx-1 flex flex-wrap items-center gap-1.5 bg-canvas/90 px-1 py-2.5 backdrop-blur">
        {(['all', ...cats] as string[]).map((c) => {
          const n = c === 'all' ? ALL.length : ALL.filter((q) => q.cat === c).length;
          if (c !== 'all' && n === 0) return null;
          return (
            <button key={c} type="button" onClick={() => setCat(c)} aria-pressed={cat === c}
              className={cx('rounded-full border px-2.5 py-1 text-[12.5px] font-medium transition-colors', cat === c ? 'border-brand bg-brandsoft text-brand' : 'border-rule text-fg3 hover:text-fg')}>
              {c === 'all' ? (zh ? '全部' : 'All') : INTERVIEW_CATS[c as keyof typeof INTERVIEW_CATS][lang]} <span className="gc-num text-fg4">{n}</span>
            </button>
          );
        })}
        <label className="ml-auto flex cursor-pointer items-center gap-1.5 text-[12.5px] text-fg3">
          <input type="checkbox" checked={todo} onChange={(e) => setTodo(e.target.checked)} className="accent-[var(--color-brand)]" />{zh ? '只睇未掌握' : 'Only not yet mastered'}
        </label>
        <span className="gc-num text-[12.5px] text-fg3">{done}/{ALL.length}</span>
      </div>
      <div className="mt-2 space-y-3">
        {list.map((q) => <InterviewCard key={q.id} q={q} n={ALL.indexOf(q) + 1} />)}
        {list.length === 0 && <div className="rounded-xl border border-dashed border-rule p-8 text-center text-[14px] text-fg3">{zh ? '呢個 filter 冇題目。' : 'No questions match this filter.'}</div>}
      </div>
    </div>
  );
}

/** Widgets of this module, addressed from content as 'interview/<key>'. */
export const widgets: Record<string, ComponentType<any>> = { bank: Bank, ...extra };
