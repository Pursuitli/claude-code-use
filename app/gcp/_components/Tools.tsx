'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { RotateCcw, Search, Trash2 } from 'lucide-react';
import { MODULES } from '@/lib/gcp/curriculum';
import { EXTRA_CARDS, GLOSSARY } from '@/lib/gcp/glossary';
import { actions, tx, useStore } from '@/lib/gcp/store';
import { Button, Eyebrow, RT, Segmented, cx } from './ui';

/* ---------------- glossary ---------------- */

export function GlossaryView() {
  const s = useStore(); const lang = s.lang; const zh = lang === 'zh';
  const [q, setQ] = useState('');
  const [mod, setMod] = useState('all');
  const list = useMemo(() => {
    const k = q.trim().toLowerCase();
    return GLOSSARY.filter((t) => (mod === 'all' || t.mod === mod) && (!k || `${t.en} ${t.zh} ${t.def.zh} ${t.def.en}`.toLowerCase().includes(k)));
  }, [q, mod]);
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: 'center' }), 60);
  }, []);
  const letters = useMemo(() => Array.from(new Set(list.map((t) => t.en[0].toUpperCase()))), [list]);
  return (
    <div>
      <h1 className="text-[32px] font-semibold tracking-[-0.025em] text-fg">{zh ? '中英詞彙表' : 'Bilingual glossary'}</h1>
      <p className="mt-2 max-w-[70ch] text-[14.5px] leading-[1.7] text-fg3">{zh ? `${GLOSSARY.length} 個詞。英文係面試要用嘅講法，中文幫你理解。內文入面有虛線底嘅詞，撳一下都會彈出同一個解釋。` : `${GLOSSARY.length} terms. English is what you will say in the interview; Chinese is for understanding. Dotted terms in the text open the same definitions.`}</p>
      <div className="sticky top-[52px] z-10 -mx-1 mt-5 flex flex-wrap items-center gap-2 bg-canvas/90 px-1 py-2.5 backdrop-blur">
        <label className="flex h-9 min-w-[220px] flex-1 items-center gap-2 rounded-lg border border-rule bg-panel px-3 sm:max-w-[340px]">
          <Search className="h-3.5 w-3.5 text-fg3" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={zh ? 'Filter 詞彙…' : 'Filter terms…'} className="w-full bg-transparent text-[13.5px] text-fg outline-none placeholder:text-fg4" />
        </label>
        <select value={mod} onChange={(e) => setMod(e.target.value)} className="h-9 rounded-lg border border-rule bg-panel px-2.5 text-[13px] text-fg">
          <option value="all">{zh ? '全部單元' : 'All modules'}</option>
          {MODULES.map((m) => <option key={m.id} value={m.id}>M{m.n} · {tx(m.title, lang)}</option>)}
        </select>
        <span className="gc-num text-[12px] text-fg3">{list.length}</span>
      </div>
      {list.length === 0 && <div className="mt-8 rounded-xl border border-dashed border-rule p-8 text-center text-[14px] text-fg3">{zh ? '冇符合嘅詞。' : 'No matching terms.'}</div>}
      {letters.map((L) => (
        <section key={L} className="mt-6">
          <div className="gc-num mb-2 text-[13px] font-semibold text-fg4">{L}</div>
          <dl className="divide-y divide-rule2 rounded-xl border border-rule">
            {list.filter((t) => t.en[0].toUpperCase() === L).map((t) => {
              const m = MODULES.find((x) => x.id === t.mod);
              return (
                <div key={t.id} id={t.id} className="scroll-mt-32 grid gap-1.5 p-4 target:bg-brandsoft/50 sm:grid-cols-[240px_1fr] sm:gap-6">
                  <dt>
                    <div lang="en" className="text-[14.5px] font-semibold text-fg">{t.en}</div>
                    {t.zh !== t.en && <div className="text-[13.5px] text-fg2">{t.zh}</div>}
                    {m && <Link href={t.see ? `/gcp/${t.see}/` : `/gcp/${m.id}/`} className="mt-1 inline-block text-[11.5px] font-medium text-brand hover:underline">M{m.n} →</Link>}
                  </dt>
                  <dd className="text-[13.5px] leading-[1.7]">
                    <p className="text-fg2">{t.def.zh}</p>
                    <p lang="en" className="mt-1 text-fg3">{t.def.en}</p>
                  </dd>
                </div>
              );
            })}
          </dl>
        </section>
      ))}
    </div>
  );
}

/* ---------------- flashcards (Leitner boxes) ---------------- */

interface Card { id: string; mod: string; front: string; frontSub?: string; back: React.ReactNode }

export function FlashcardsView() {
  const s = useStore(); const lang = s.lang; const zh = lang === 'zh';
  const [mod, setMod] = useState('all');
  const [mode, setMode] = useState<'due' | 'all'>('due');
  const [dir, setDir] = useState<'en' | 'zh'>('en');
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  const [seed, setSeed] = useState(1);

  const all: Card[] = useMemo(() => [
    ...GLOSSARY.map((t) => ({
      id: `g:${t.id}`, mod: t.mod,
      front: dir === 'en' ? t.en : (t.zh !== t.en ? t.zh : t.en), frontSub: dir === 'en' ? undefined : undefined,
      back: (<><div className="text-[15px] font-semibold text-fg">{t.en}{t.zh !== t.en && <span className="ml-2 font-normal text-fg3">{t.zh}</span>}</div><p className="mt-2 text-fg2">{t.def.zh}</p><p lang="en" className="mt-1.5 text-fg3">{t.def.en}</p></>),
    })),
    ...EXTRA_CARDS.map((c) => ({ id: `x:${c.id}`, mod: c.mod, front: tx(c.front, lang), back: <RT text={c.back} /> })),
  ], [dir, lang]);

  const deck = useMemo(() => {
    const pool = all.filter((c) => (mod === 'all' || c.mod === mod) && (mode === 'all' || (s.cards[c.id] ?? 0) < 3));
    // deterministic shuffle per seed so re-renders do not reshuffle
    let x = seed * 9301 + 49297;
    const rnd = () => { x = (x * 9301 + 49297) % 233280; return x / 233280; };
    return pool.map((c) => ({ c, k: rnd() - (3 - (s.cards[c.id] ?? 0)) * 0.15 })).sort((a, b) => a.k - b.k).map((v) => v.c);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [all, mod, mode, seed]);

  useEffect(() => { setI(0); setFlip(false); }, [mod, mode, seed, dir]);
  const card = deck[i];
  const known = all.filter((c) => (mod === 'all' || c.mod === mod) && (s.cards[c.id] ?? 0) >= 3).length;
  const scope = all.filter((c) => mod === 'all' || c.mod === mod).length;
  const grade = (delta: number) => {
    if (!card) return;
    actions.setCard(card.id, delta > 0 ? (s.cards[card.id] ?? 0) + 1 : 0);
    setFlip(false); setI((n) => n + 1);
  };
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (/input|select|textarea/i.test((e.target as HTMLElement)?.tagName ?? '')) return;
      if (e.key === ' ') { e.preventDefault(); setFlip((f) => !f); }
      if (e.key === '1' && flip) grade(-1);
      if (e.key === '2' && flip) grade(1);
    };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  });

  return (
    <div className="mx-auto max-w-[720px]">
      <h1 className="text-[32px] font-semibold tracking-[-0.025em] text-fg">{zh ? '字卡' : 'Flashcards'}</h1>
      <p className="mt-2 text-[14.5px] leading-[1.7] text-fg3">{zh ? '每張卡答啱三次先算「識」。答錯會跌返落第一格再出現。空白鍵反轉，1＝未識，2＝識。' : 'A card counts as known after three correct recalls; a miss sends it back to box one. Space flips, 1 = not yet, 2 = knew it.'}</p>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <select value={mod} onChange={(e) => setMod(e.target.value)} className="h-9 rounded-lg border border-rule bg-panel px-2.5 text-[13px] text-fg">
          <option value="all">{zh ? '全部單元' : 'All modules'}</option>
          {MODULES.map((m) => <option key={m.id} value={m.id}>M{m.n} · {tx(m.title, lang)}</option>)}
        </select>
        <Segmented size="sm" value={mode} onChange={setMode} options={[{ value: 'due', label: zh ? '未識嘅' : 'Not yet known' }, { value: 'all', label: zh ? '全部' : 'All' }]} />
        <Segmented size="sm" value={dir} onChange={setDir} options={[{ value: 'en', label: zh ? '睇英文' : 'English first' }, { value: 'zh', label: zh ? '睇中文' : 'Chinese first' }]} />
        <span className="gc-num ml-auto text-[12.5px] text-fg3">{zh ? `已識 ${known}/${scope}` : `${known}/${scope} known`}</span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-well"><div className="h-full rounded-full bg-ok transition-all" style={{ width: `${scope ? (known / scope) * 100 : 0}%` }} /></div>

      {scope === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-rule p-10 text-center text-[14px] text-fg3">{zh ? '呢個單元未有字卡。' : 'No cards in this module yet.'}</div>
      ) : !card ? (
        <div className="mt-8 rounded-xl border border-rule bg-panel p-10 text-center">
          <div className="text-[17px] font-semibold text-fg">{deck.length === 0 && mode === 'due' ? (zh ? '呢個範圍嘅卡你全部識晒。' : 'You know every card in this scope.') : (zh ? '今輪完成。' : 'Round complete.')}</div>
          <Button className="mt-4" variant="primary" onClick={() => setSeed((x) => x + 1)}><RotateCcw className="h-4 w-4" />{zh ? '再嚟一輪' : 'Another round'}</Button>
        </div>
      ) : (
        <>
          <button type="button" onClick={() => setFlip((f) => !f)} aria-label="Flip card"
            className="mt-6 flex min-h-[260px] w-full flex-col items-center justify-center rounded-2xl border border-rule bg-panel px-6 py-8 text-center transition-colors hover:border-fg4">
            <Eyebrow>{flip ? (zh ? '答案' : 'Answer') : (zh ? '你識唔識解釋？' : 'Can you explain it?')} · <span className="gc-num">{i + 1}/{deck.length}</span></Eyebrow>
            {!flip ? (
              <div className="mt-4 text-[26px] leading-snug font-semibold tracking-[-0.01em] text-fg">{card.front}</div>
            ) : (
              <div className="gc-fade mt-4 max-w-[56ch] text-left text-[14.5px] leading-[1.75]">{card.back}</div>
            )}
            <div className="mt-5 flex gap-1">{[0, 1, 2].map((b) => <span key={b} className={cx('h-1.5 w-6 rounded-full', (s.cards[card.id] ?? 0) > b ? 'bg-ok' : 'bg-rule')} />)}</div>
          </button>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {!flip ? <Button className="col-span-2 h-11" variant="primary" onClick={() => setFlip(true)}>{zh ? '睇答案（空白鍵）' : 'Show answer (space)'}</Button> : (
              <>
                <Button className="h-11" onClick={() => grade(-1)}>{zh ? '未識（1）' : 'Not yet (1)'}</Button>
                <Button className="h-11" variant="primary" onClick={() => grade(1)}>{zh ? '識（2）' : 'Knew it (2)'}</Button>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}

/* ---------------- bookmarks ---------------- */

export function BookmarksView() {
  const s = useStore(); const zh = s.lang === 'zh';
  const KIND: Record<string, string> = { ch: zh ? '章節' : 'Chapter', c: zh ? '概念' : 'Concept', p: zh ? '產品' : 'Product', iq: zh ? '面試題' : 'Interview' };
  return (
    <div className="mx-auto max-w-[760px]">
      <h1 className="text-[32px] font-semibold tracking-[-0.025em] text-fg">{zh ? '書籤' : 'Bookmarks'}</h1>
      <p className="mt-2 text-[14.5px] leading-[1.7] text-fg3">{zh ? '章節、概念、產品同面試題右上角都有書籤掣。書籤存喺呢個瀏覽器。' : 'Chapters, concepts, products and interview questions each have a bookmark button. Bookmarks are stored in this browser.'}</p>
      {s.bookmarks.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-rule p-10 text-center text-[14px] text-fg3">{zh ? '仲未有書籤。' : 'No bookmarks yet.'}</div>
      ) : (
        <ul className="mt-6 divide-y divide-rule2 rounded-xl border border-rule">
          {s.bookmarks.map((b) => (
            <li key={b.id} className="flex items-center gap-3 px-4 py-3">
              <span className="w-[58px] shrink-0 rounded bg-well px-1 py-0.5 text-center text-[11px] font-semibold text-fg3">{KIND[b.id.split(':')[0]] ?? ''}</span>
              <Link href={b.href} className="min-w-0 flex-1 truncate text-[14px] font-medium text-fg hover:text-brand">{b.title}</Link>
              <button type="button" aria-label="Remove" onClick={() => actions.toggleBookmark(b)} className="rounded-md p-1.5 text-fg4 hover:bg-well hover:text-bad"><Trash2 className="h-4 w-4" /></button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
