'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useOfflineWorker } from './Offline';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { BookA, Bookmark, Check, ChevronDown, GraduationCap, Layers, Library, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { MODULES, chapterHref } from '@/lib/gcp/curriculum';
import { actions, tx, useStore } from '@/lib/gcp/store';
import { cx } from './ui';

interface Hit { t: string; s: string; x: string; h: string; k: string }

function useDark(theme: string) {
  const [sysDark, setSysDark] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    setSysDark(mq.matches);
    const on = (e: MediaQueryListEvent) => setSysDark(e.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return theme === 'dark' || (theme === 'system' && sysDark);
}

/* ---------------- search ---------------- */

function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const s = useStore(); const lang = s.lang;
  const router = useRouter();
  const [q, setQ] = useState('');
  const [index, setIndex] = useState<Hit[] | null>(null);
  const [cur, setCur] = useState(0);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setQ(''); setCur(0);
    setTimeout(() => input.current?.focus(), 30);
    if (!index) fetch('/gcp/search-index.json').then((r) => r.json()).then(setIndex).catch(() => setIndex([]));
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  const hits = useMemo(() => {
    const terms = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!index || terms.length === 0) return [];
    const scored: { h: Hit; score: number }[] = [];
    for (const h of index) {
      const title = h.t.toLowerCase(); const body = h.x.toLowerCase();
      let score = 0; let ok = true;
      for (const term of terms) {
        const inT = title.includes(term); const inB = body.includes(term);
        if (!inT && !inB) { ok = false; break; }
        score += inT ? (title.startsWith(term) ? 12 : 8) : 1;
      }
      if (ok) scored.push({ h, score: score + (h.k === 'chapter' ? 2 : h.k === 'term' ? 1 : 0) });
    }
    return scored.sort((a, b) => b.score - a.score).slice(0, 30).map((x) => x.h);
  }, [q, index]);

  useEffect(() => { setCur(0); }, [q]);
  if (!open) return null;
  const go = (h: Hit) => { onClose(); router.push(h.h); };
  const KIND: Record<string, { zh: string; en: string }> = {
    chapter: { zh: '章節', en: 'Chapter' }, concept: { zh: '概念', en: 'Concept' }, product: { zh: '產品', en: 'Product' },
    term: { zh: '詞彙', en: 'Term' }, interview: { zh: '面試題', en: 'Interview' }, section: { zh: '段落', en: 'Section' }, tool: { zh: '互動', en: 'Interactive' },
  };
  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center bg-black/40 px-3 pt-[10vh] backdrop-blur-[2px]" onMouseDown={onClose}>
      <div role="dialog" aria-modal="true" aria-label="Search" className="gc-fade w-full max-w-[620px] overflow-hidden rounded-xl border border-rule bg-canvas shadow-2xl shadow-black/30" onMouseDown={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-2.5 border-b border-rule px-4">
          <Search className="h-4 w-4 text-fg3" />
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') onClose();
              if (e.key === 'ArrowDown') { e.preventDefault(); setCur((c) => Math.min(c + 1, hits.length - 1)); }
              if (e.key === 'ArrowUp') { e.preventDefault(); setCur((c) => Math.max(c - 1, 0)); }
              if (e.key === 'Enter' && hits[cur]) go(hits[cur]);
            }}
            placeholder={lang === 'zh' ? '搜尋概念、產品、詞彙、面試題…（中英都得）' : 'Search concepts, products, terms, interview questions…'}
            className="h-12 w-full bg-transparent text-[15px] text-fg outline-none placeholder:text-fg4" />
          <button type="button" onClick={onClose} className="rounded border border-rule px-1.5 py-0.5 text-[11px] text-fg3">Esc</button>
        </div>
        <div className="max-h-[56vh] overflow-y-auto p-1.5">
          {!index && <div className="px-3 py-6 text-center text-[13px] text-fg3">{lang === 'zh' ? '載入 index 中…' : 'Loading index…'}</div>}
          {index && q.trim() && hits.length === 0 && <div className="px-3 py-6 text-center text-[13px] text-fg3">{lang === 'zh' ? '搵唔到。試下英文產品名或者短啲嘅關鍵字。' : 'Nothing found. Try the English product name or a shorter keyword.'}</div>}
          {index && !q.trim() && <div className="px-3 py-6 text-center text-[13px] text-fg3">{lang === 'zh' ? `已 index ${index.length} 個項目。試下：OLTP、Iceberg、slot、utilization、Snowflake` : `${index.length} items indexed. Try: OLTP, Iceberg, slot, utilization, Snowflake`}</div>}
          {hits.map((h, i) => (
            <button key={h.h + i} type="button" onMouseEnter={() => setCur(i)} onClick={() => go(h)}
              className={cx('flex w-full items-start gap-3 rounded-lg px-3 py-2 text-left', i === cur ? 'bg-brandsoft' : '')}>
              <span className="mt-0.5 w-[52px] shrink-0 rounded bg-well px-1 py-0.5 text-center text-[10.5px] font-semibold text-fg3">{KIND[h.k]?.[lang] ?? h.k}</span>
              <span className="min-w-0">
                <span className="block truncate text-[14px] font-medium text-fg">{h.t}</span>
                <span className="block truncate text-[12px] text-fg3">{h.s}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- sidebar ---------------- */

function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const s = useStore(); const lang = s.lang;
  const path = usePathname() ?? '';
  const activeMod = MODULES.find((m) => path.startsWith(`/gcp/${m.id}/`))?.id;
  const [open, setOpen] = useState<Record<string, boolean>>({});
  useEffect(() => { if (activeMod) setOpen((o) => ({ ...o, [activeMod]: true })); }, [activeMod]);
  const total = MODULES.reduce((a, m) => a + m.chapters.length, 0);
  const done = MODULES.reduce((a, m) => a + m.chapters.filter((c) => s.done[`${m.id}/${c.slug}`]).length, 0);
  const link = (href: string, icon: React.ReactNode, label: string, count?: number) => (
    <Link href={href} onClick={onNavigate}
      className={cx('flex items-center gap-2.5 rounded-md px-2.5 py-1.5 text-[13px] font-medium transition-colors', path === href ? 'bg-brandsoft text-brand' : 'text-fg2 hover:bg-well hover:text-fg')}>
      {icon}<span className="flex-1">{label}</span>{count ? <span className="gc-num text-[11px] text-fg4">{count}</span> : null}
    </Link>
  );
  return (
    <nav className="flex h-full flex-col">
      <Link href="/gcp/" onClick={onNavigate} className="flex items-center gap-2.5 px-4 pt-4 pb-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-onbrand"><Layers className="h-4 w-4" /></span>
        <span className="leading-tight">
          <span className="block text-[13.5px] font-semibold text-fg">Data &amp; AI Executive</span>
          <span className="block text-[11.5px] text-fg3">{lang === 'zh' ? 'Google Cloud 學習 platform' : 'Google Cloud learning portal'}</span>
        </span>
      </Link>
      <div className="px-4 pb-3">
        <div className="flex items-center justify-between text-[11px] text-fg3">
          <span>{lang === 'zh' ? '整體進度' : 'Overall progress'}</span><span className="gc-num">{done}/{total}</span>
        </div>
        <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-well"><div className="h-full rounded-full bg-brand transition-all" style={{ width: `${(done / total) * 100}%` }} /></div>
      </div>
      <div className="flex-1 overflow-y-auto px-2 pb-4">
        {link('/gcp/', <GraduationCap className="h-4 w-4" />, lang === 'zh' ? '課程總覽' : 'Curriculum overview')}
        <div className="mt-3 mb-1 px-2.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-fg4">{lang === 'zh' ? '十一個單元' : 'Eleven modules'}</div>
        {MODULES.map((m) => {
          const isOpen = !!open[m.id];
          const d = m.chapters.filter((c) => s.done[`${m.id}/${c.slug}`]).length;
          return (
            <div key={m.id} className="mb-0.5">
              <button type="button" onClick={() => setOpen((o) => ({ ...o, [m.id]: !isOpen }))} aria-expanded={isOpen}
                className={cx('flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-[13px] font-medium transition-colors hover:bg-well', activeMod === m.id ? 'text-fg' : 'text-fg2')}>
                <span className={cx('gc-num flex h-5 w-5 shrink-0 items-center justify-center rounded text-[10.5px] font-semibold', d === m.chapters.length ? 'bg-ok text-canvas' : activeMod === m.id ? 'bg-brand text-onbrand' : 'bg-well text-fg3')}>
                  {d === m.chapters.length ? <Check className="h-3 w-3" /> : m.n}
                </span>
                <span className="flex-1 leading-snug">{tx(m.title, lang)}</span>
                <ChevronDown className={cx('h-3.5 w-3.5 shrink-0 text-fg4 transition-transform', isOpen && 'rotate-180')} />
              </button>
              {isOpen && (
                <div className="mt-0.5 mb-1.5 ml-[19px] border-l border-rule pl-2">
                  {m.chapters.map((c) => {
                    const href = chapterHref(m.id, c.slug);
                    const isDone = !!s.done[`${m.id}/${c.slug}`];
                    return (
                      <Link key={c.slug} href={href} onClick={onNavigate}
                        className={cx('flex items-start gap-2 rounded-md px-2 py-1.5 text-[12.5px] leading-snug transition-colors', path === href ? 'bg-brandsoft font-medium text-brand' : 'text-fg3 hover:bg-well hover:text-fg')}>
                        <span className={cx('mt-[3px] flex h-3 w-3 shrink-0 items-center justify-center rounded-full border', isDone ? 'border-ok bg-ok text-canvas' : 'border-fg4')}>{isDone && <Check className="h-2 w-2" />}</span>
                        <span>{tx(c.title, lang)}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
        <div className="mt-3 mb-1 px-2.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-fg4">{lang === 'zh' ? '工具' : 'Tools'}</div>
        {link('/gcp/glossary/', <BookA className="h-4 w-4" />, lang === 'zh' ? '中英詞彙表' : 'Bilingual glossary')}
        {link('/gcp/flashcards/', <Library className="h-4 w-4" />, lang === 'zh' ? '字卡' : 'Flashcards')}
        {link('/gcp/bookmarks/', <Bookmark className="h-4 w-4" />, lang === 'zh' ? '書籤' : 'Bookmarks', s.bookmarks.length)}
      </div>
    </nav>
  );
}

/* ---------------- shell ---------------- */

export function Shell({ children }: { children: React.ReactNode }) {
  const s = useStore(); const lang = s.lang;
  const dark = useDark(s.theme);
  useOfflineWorker();
  const path = usePathname() ?? '';
  const [drawer, setDrawer] = useState(false);
  const [search, setSearch] = useState(false);
  const [read, setRead] = useState(0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setSearch(true); }
      if (e.key === '/' && !/input|textarea|select/i.test((e.target as HTMLElement)?.tagName ?? '') && !(e.target as HTMLElement)?.isContentEditable) { e.preventDefault(); setSearch(true); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setRead(h > 0 ? Math.min(1, window.scrollY / h) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, [path]);

  useEffect(() => { setDrawer(false); }, [path]);
  useEffect(() => { document.documentElement.style.colorScheme = dark ? 'dark' : 'light'; document.body.style.background = dark ? '#0c0e12' : '#ffffff'; return () => { document.body.style.background = ''; }; }, [dark]);

  return (
    <div className={cx('gc-root', dark && 'gc-dark')} lang={lang === 'zh' ? 'zh-Hant-HK' : 'en'}>
      <div className="gc-noprint fixed top-0 right-0 left-0 z-50 h-[3px]"><div className="h-full bg-brand transition-[width] duration-150" style={{ width: `${read * 100}%` }} /></div>

      <aside className="gc-noprint fixed top-0 bottom-0 left-0 z-30 hidden w-[284px] border-r border-rule bg-panel lg:block"><Sidebar /></aside>

      {drawer && (
        <div className="fixed inset-0 z-[55] lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setDrawer(false)} />
          <aside className="gc-fade absolute top-0 bottom-0 left-0 w-[min(300px,86vw)] border-r border-rule bg-panel shadow-2xl">
            <button type="button" onClick={() => setDrawer(false)} aria-label="Close menu" className="absolute top-3.5 right-3 rounded-md p-1.5 text-fg3 hover:bg-well"><X className="h-4 w-4" /></button>
            <Sidebar onNavigate={() => setDrawer(false)} />
          </aside>
        </div>
      )}

      <div className="lg:pl-[284px]">
        <header className="gc-noprint sticky top-0 z-20 flex h-[52px] items-center gap-2 border-b border-rule bg-canvas/85 px-3 backdrop-blur-md sm:px-5">
          <button type="button" onClick={() => setDrawer(true)} aria-label="Open menu" className="rounded-md p-2 text-fg2 hover:bg-well lg:hidden"><Menu className="h-[18px] w-[18px]" /></button>
          <button type="button" onClick={() => setSearch(true)}
            className="flex h-9 min-w-0 flex-1 items-center gap-2 rounded-lg border border-rule bg-panel px-3 text-left text-[13px] text-fg3 transition-colors hover:border-fg4 sm:max-w-[380px]">
            <Search className="h-3.5 w-3.5 shrink-0" /><span className="flex-1 truncate">{lang === 'zh' ? '搜尋全站…' : 'Search everything…'}</span>
            <kbd className="hidden rounded border border-rule bg-canvas px-1.5 text-[10.5px] font-medium sm:inline">⌘K</kbd>
          </button>
          <div className="flex-1" />
          <div className="flex items-center rounded-lg bg-well p-0.5 text-[12px] font-semibold">
            {(['zh', 'en'] as const).map((l) => (
              <button key={l} type="button" onClick={() => actions.setLang(l)} aria-pressed={lang === l}
                className={cx('rounded-md px-2 py-1 transition-colors', lang === l ? 'bg-canvas text-fg shadow-sm shadow-black/10' : 'text-fg3 hover:text-fg')}>{l === 'zh' ? '中' : 'EN'}</button>
            ))}
          </div>
          <button type="button" onClick={() => actions.setTheme(dark ? 'light' : 'dark')} aria-label="Toggle dark mode" title={lang === 'zh' ? '深色／淺色' : 'Dark / light'}
            className="rounded-md p-2 text-fg2 hover:bg-well">{dark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}</button>
        </header>
        <main className="mx-auto w-full max-w-[1120px] px-4 pt-6 pb-24 sm:px-7 lg:px-10">{children}</main>
      </div>
      <SearchDialog open={search} onClose={() => setSearch(false)} />
    </div>
  );
}
