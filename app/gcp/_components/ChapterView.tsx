'use client';

import React, { useEffect, useMemo } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, Clock, Target } from 'lucide-react';
import type { Block, Chapter } from '@/lib/gcp/types';
import { RESEARCH_DATE, chapterHref, chapterMeta, neighbours } from '@/lib/gcp/curriculum';
import { actions, tx, useStore } from '@/lib/gcp/store';
import { BlockView } from './blocks';
import { BookmarkButton, Eyebrow, RT, cx } from './ui';

function toc(blocks: Block[], lang: 'zh' | 'en') {
  const out: { id: string; label: string; depth: number }[] = [];
  for (const b of blocks) {
    if (b.t === 'h' && b.id) out.push({ id: b.id, label: tx(b.text, lang), depth: 0 });
    else if (b.t === 'concept') out.push({ id: b.c.id, label: tx(b.c.title, lang), depth: 1 });
    else if (b.t === 'product') out.push({ id: b.p.id, label: b.p.name, depth: 1 });
  }
  return out;
}

export function ChapterView({ chapter }: { chapter: Chapter }) {
  const s = useStore(); const lang = s.lang; const zh = lang === 'zh';
  const meta = chapterMeta(chapter.id)!;
  const { prev, next } = neighbours(chapter.id);
  const done = !!s.done[chapter.id];
  const items = useMemo(() => toc(chapter.blocks, lang), [chapter, lang]);
  const learnIds = useMemo(() => chapter.blocks.flatMap((b) => (b.t === 'concept' ? [`c:${b.c.id}`] : b.t === 'product' ? [`p:${b.p.id}`] : [])), [chapter]);
  const learned = learnIds.filter((id) => s.learned[id]).length;

  useEffect(() => { actions.setLast(chapter.id); }, [chapter.id]);

  const nav = (id: string | null, dir: 'prev' | 'next') => {
    if (!id) return <span />;
    const m = chapterMeta(id)!;
    return (
      <Link href={chapterHref(m.module.id, m.chapter.slug)}
        className={cx('group flex max-w-[48%] flex-col rounded-xl border border-rule px-4 py-3 transition-colors hover:border-brand', dir === 'next' && 'items-end text-right')}>
        <span className="flex items-center gap-1 text-[11.5px] font-medium text-fg3">
          {dir === 'prev' && <ArrowLeft className="h-3 w-3" />}{dir === 'prev' ? (zh ? '上一章' : 'Previous') : (zh ? '下一章' : 'Next')}{dir === 'next' && <ArrowRight className="h-3 w-3" />}
        </span>
        <span className="mt-0.5 text-[13.5px] font-semibold text-fg group-hover:text-brand">{tx(m.chapter.title, lang)}</span>
      </Link>
    );
  };

  return (
    <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_200px] xl:gap-10">
      <article className="min-w-0">
        <header className="border-b border-rule pb-6">
          <div className="flex items-center gap-2 text-[12.5px] text-fg3">
            <Link href="/gcp/" className="hover:text-brand">{zh ? '總覽' : 'Overview'}</Link><span>/</span>
            <Link href={`/gcp/${meta.module.id}/`} className="hover:text-brand">M{meta.module.n} · {tx(meta.module.title, lang)}</Link>
          </div>
          <div className="mt-3 flex items-start justify-between gap-3">
            <h1 className="text-[30px] leading-[1.15] font-semibold tracking-[-0.025em] text-fg sm:text-[36px]">{tx(chapter.title, lang)}</h1>
            <BookmarkButton id={`ch:${chapter.id}`} title={tx(chapter.title, lang)} href={chapterHref(meta.module.id, meta.chapter.slug)} className="mt-1.5" />
          </div>
          <RT text={chapter.summary} className="mt-3 max-w-[72ch] text-[15.5px] leading-[1.75] text-fg2" />
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12.5px] text-fg3">
            <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{zh ? `約 ${chapter.minutes} 分鐘` : `~${chapter.minutes} min`}</span>
            {learnIds.length > 0 && <span className="gc-num">{zh ? `已掌握 ${learned}/${learnIds.length}` : `${learned}/${learnIds.length} understood`}</span>}
            <span>{zh ? `資料查閱日期 ${RESEARCH_DATE}` : `Researched ${RESEARCH_DATE}`}</span>
          </div>
          {chapter.outcomes.length > 0 && (
            <div className="mt-5 rounded-xl bg-panel p-4">
              <Eyebrow><Target className="mr-1 inline h-3.5 w-3.5 align-[-2px]" />{zh ? '讀完你應該做到' : 'After this chapter you can'}</Eyebrow>
              <ul className="mt-2 grid gap-1.5 text-[13.5px] leading-[1.6] text-fg2 sm:grid-cols-2">
                {chapter.outcomes.map((o, i) => <li key={i} className="flex gap-2"><Check className="mt-1 h-3.5 w-3.5 shrink-0 text-ok" /><span>{tx(o, lang)}</span></li>)}
              </ul>
            </div>
          )}
        </header>

        <div className="mt-6 space-y-6">
          {chapter.blocks.length === 0 && <div className="rounded-xl border border-dashed border-rule p-8 text-center text-[14px] text-fg3">{zh ? '呢章內容仲未寫好。' : 'This chapter has not been written yet.'}</div>}
          {chapter.blocks.map((b, i) => <BlockView key={i} b={b} chapterId={chapter.id} />)}
        </div>

        <footer className="mt-12 border-t border-rule pt-6">
          <button type="button" onClick={() => actions.toggleDone(chapter.id)} aria-pressed={done}
            className={cx('flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-3.5 text-[14.5px] font-semibold transition-colors',
              done ? 'border-ok/40 bg-oksoft text-ok' : 'border-brand bg-brand text-onbrand hover:opacity-90')}>
            <Check className="h-4 w-4" />{done ? (zh ? '已完成呢章（撳一下取消）' : 'Chapter completed (click to undo)') : (zh ? '標記呢章為已完成' : 'Mark this chapter as complete')}
          </button>
          <div className="mt-4 flex justify-between gap-3">{nav(prev, 'prev')}{nav(next, 'next')}</div>
        </footer>
      </article>

      <aside className="gc-noprint hidden xl:block">
        {items.length > 1 && (
          <div className="sticky top-[76px] max-h-[calc(100vh-100px)] overflow-y-auto pb-6">
            <Eyebrow>{zh ? '本章內容' : 'On this page'}</Eyebrow>
            <ul className="mt-2 space-y-0.5 border-l border-rule text-[12.5px] leading-snug">
              {items.map((it) => {
                const key = learnIds.find((x) => x.endsWith(`:${it.id}`));
                return (
                  <li key={it.id}>
                    <a href={`#${it.id}`} className={cx('-ml-px flex items-center gap-1.5 border-l border-transparent py-1 text-fg3 hover:border-brand hover:text-brand', it.depth ? 'pl-5' : 'pl-3 font-semibold text-fg2')}>
                      <span className="flex-1">{it.label}</span>{key && s.learned[key] && <Check className="h-3 w-3 shrink-0 text-ok" />}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </aside>
    </div>
  );
}
