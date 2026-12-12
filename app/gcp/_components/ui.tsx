'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { Bookmark, BookmarkCheck, Check, ChevronDown, ExternalLink, Languages } from 'lucide-react';
import type { Conf, L, Rich, Source } from '@/lib/gcp/types';
import { actions, tx, useLang, useStore } from '@/lib/gcp/store';
import { GLOSSARY_BY_ID } from '@/lib/gcp/glossary';

export function cx(...a: (string | false | null | undefined)[]) { return a.filter(Boolean).join(' '); }

/* ---------------- confidence chips ---------------- */

const CONF: Record<Conf, { zh: string; en: string; cls: string; tip: { zh: string; en: string } }> = {
  fact:   { zh: '有文件', en: 'Documented', cls: 'bg-oksoft text-ok', tip: { zh: '來自官方文件或公開發佈，見來源連結。', en: 'From official documentation or a public release; see sources.' } },
  illus:  { zh: '示意', en: 'Illustrative', cls: 'bg-brandsoft text-brand', tip: { zh: '為咗解釋機制而砌嘅例子或數字，唔係任何公司嘅真實 data。', en: 'An example or number built to explain a mechanism, not real company data.' } },
  conv:   { zh: '行業慣例', en: 'Convention', cls: 'bg-well text-fg3', tip: { zh: '業界常見做法或經驗法則，各公司會唔同。', en: 'Common industry practice or rule of thumb; varies by company.' } },
  assume: { zh: '假設', en: 'Assumption', cls: 'bg-warnsoft text-warn', tip: { zh: '合理推斷，未有公開資料證實。唔好當係 Google 官方流程。', en: 'A reasoned inference with no public confirmation. Not an official Google process.' } },
};

export function ConfChip({ kind }: { kind: Conf }) {
  const lang = useLang();
  const c = CONF[kind];
  return (
    <span title={c.tip[lang]} className={cx('mx-0.5 inline-flex items-center rounded px-1.5 py-px align-[1px] text-[10.5px] font-semibold tracking-wide whitespace-nowrap', c.cls)}>
      {c[lang]}
    </span>
  );
}

/* ---------------- glossary term popover ---------------- */

export function Term({ id, label }: { id: string; label?: string }) {
  const lang = useLang();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const term = GLOSSARY_BY_ID[id];
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', close); document.removeEventListener('keydown', esc); };
  }, [open]);
  if (!term) return <>{label ?? id}</>;
  return (
    <span ref={ref} className="relative inline">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open}
        className="border-b border-dotted border-fg4 text-inherit hover:border-brand hover:text-brand">
        {label ?? (lang === 'en' ? term.en : term.zh === term.en ? term.en : `${term.zh}`)}
      </button>
      {open && (
        <span role="dialog" className="gc-fade absolute left-0 top-full z-40 mt-1.5 block w-[min(340px,78vw)] rounded-lg border border-rule bg-canvas p-3.5 text-left text-[13px] leading-[1.6] font-normal text-fg2 shadow-lg shadow-black/10">
          <span className="block text-[13.5px] font-semibold text-fg">{term.en}<span className="ml-2 font-normal text-fg3">{term.zh !== term.en ? term.zh : ''}</span></span>
          <span className="mt-1.5 block">{term.def[lang]}</span>
          {lang === 'zh' && <span className="mt-1.5 block text-fg3">{term.def.en}</span>}
          <Link href={`/gcp/glossary/#${term.id}`} className="mt-2 inline-block text-[12px] font-medium text-brand">{lang === 'zh' ? '去詞彙表 →' : 'Open glossary →'}</Link>
        </span>
      )}
    </span>
  );
}

/* ---------------- rich text ---------------- */

const INLINE = /(\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`\n]+`|\[\[[^\]]+\]\]|\[!(?:fact|illus|conv|assume)\]|\[[^\]\n]+\]\((?:https?:\/\/[^)\s]+|\/[^)\s]*)\))/g;

function inline(text: string, key: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  let last = 0; let i = 0;
  for (const m of text.matchAll(INLINE)) {
    const tok = m[0]; const at = m.index ?? 0;
    if (at > last) out.push(text.slice(last, at));
    const k = `${key}-${i++}`;
    if (tok.startsWith('**')) out.push(<strong key={k}>{inline(tok.slice(2, -2), k)}</strong>);
    else if (tok.startsWith('`')) out.push(<code key={k}>{tok.slice(1, -1)}</code>);
    else if (tok.startsWith('[[')) { const [id, label] = tok.slice(2, -2).split('|'); out.push(<Term key={k} id={id.trim()} label={label?.trim()} />); }
    else if (tok.startsWith('[!')) out.push(<ConfChip key={k} kind={tok.slice(2, -1) as Conf} />);
    else if (tok.startsWith('[')) {
      const mm = tok.match(/^\[([^\]]+)\]\((.+)\)$/)!;
      const ext = mm[2].startsWith('http');
      out.push(ext
        ? <a key={k} href={mm[2]} target="_blank" rel="noreferrer noopener">{mm[1]}<ExternalLink className="ml-0.5 inline h-[0.8em] w-[0.8em] align-[-0.05em] opacity-60" /></a>
        : <Link key={k} href={mm[2]}>{mm[1]}</Link>);
    } else out.push(<em key={k}>{tok.slice(1, -1)}</em>);
    last = at + tok.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** Renders the mini-markdown described on `Rich` in lib/gcp/types.ts. */
export function RT({ text, className }: { text: Rich | undefined; className?: string }) {
  const lang = useLang();
  const src = tx(text, lang);
  if (!src) return null;
  const paras = src.trim().split(/\n\s*\n/);
  return (
    <div className={cx('gc-rt', className)}>
      {paras.map((p, pi) => {
        const lines = p.split('\n').map((l) => l.trimEnd());
        if (lines.every((l) => /^\s*- /.test(l))) return <ul key={pi}>{lines.map((l, li) => <li key={li}>{inline(l.replace(/^\s*- /, ''), `${pi}-${li}`)}</li>)}</ul>;
        if (lines.every((l) => /^\s*\d+[.)] /.test(l))) return <ol key={pi}>{lines.map((l, li) => <li key={li}>{inline(l.replace(/^\s*\d+[.)] /, ''), `${pi}-${li}`)}</li>)}</ol>;
        return <p key={pi}>{lines.map((l, li) => <React.Fragment key={li}>{li > 0 && <br />}{inline(l, `${pi}-${li}`)}</React.Fragment>)}</p>;
      })}
    </div>
  );
}

/** Plain bilingual label. */
export function T({ v }: { v: L | undefined }) { const lang = useLang(); return <>{tx(v, lang)}</>; }

/* ---------------- layout primitives ---------------- */

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cx('text-[11px] font-semibold uppercase tracking-[0.08em] text-fg3', className)}>{children}</div>;
}

export function Panel({ children, className, pad = true }: { children: React.ReactNode; className?: string; pad?: boolean }) {
  return <div className={cx('rounded-xl border border-rule bg-canvas', pad && 'p-4 sm:p-5', className)}>{children}</div>;
}

export function Button({ children, onClick, variant = 'soft', size = 'md', disabled, className, type = 'button', title }: {
  children: React.ReactNode; onClick?: () => void; variant?: 'primary' | 'soft' | 'ghost'; size?: 'sm' | 'md'; disabled?: boolean; className?: string; type?: 'button' | 'submit'; title?: string;
}) {
  return (
    <button type={type} title={title} onClick={onClick} disabled={disabled}
      className={cx('inline-flex items-center justify-center gap-1.5 rounded-lg font-medium transition-colors disabled:opacity-45',
        size === 'sm' ? 'h-8 px-2.5 text-[12.5px]' : 'h-9 px-3.5 text-[13.5px]',
        variant === 'primary' && 'bg-brand text-onbrand hover:opacity-90',
        variant === 'soft' && 'border border-rule bg-canvas text-fg hover:bg-panel',
        variant === 'ghost' && 'text-fg3 hover:bg-well hover:text-fg',
        className)}>
      {children}
    </button>
  );
}

export function Segmented<V extends string>({ value, onChange, options, size = 'md', className }: {
  value: V; onChange: (v: V) => void; options: { value: V; label: React.ReactNode }[]; size?: 'sm' | 'md'; className?: string;
}) {
  return (
    <div role="tablist" className={cx('inline-flex max-w-full flex-wrap gap-0.5 rounded-lg bg-well p-0.5', className)}>
      {options.map((o) => (
        <button key={o.value} role="tab" aria-selected={o.value === value} type="button" onClick={() => onChange(o.value)}
          className={cx('rounded-md font-medium transition-colors', size === 'sm' ? 'px-2 py-1 text-[12px]' : 'px-3 py-1.5 text-[13px]',
            o.value === value ? 'bg-canvas text-fg shadow-sm shadow-black/10' : 'text-fg3 hover:text-fg')}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Disclosure({ summary, children, defaultOpen = false, className }: { summary: React.ReactNode; children: React.ReactNode; defaultOpen?: boolean; className?: string }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={cx('rounded-lg border border-rule2', className)}>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left text-[13.5px] font-medium text-fg hover:bg-panel">
        <span>{summary}</span>
        <ChevronDown className={cx('h-4 w-4 shrink-0 text-fg3 transition-transform', open && 'rotate-180')} />
      </button>
      {open && <div className="gc-fade border-t border-rule2 px-3.5 py-3.5 text-[14px] leading-[1.75]">{children}</div>}
    </div>
  );
}

/* ---------------- calculator inputs ---------------- */

export function Slider({ label, value, onChange, min, max, step = 1, format, hint }: {
  label: React.ReactNode; value: number; onChange: (v: number) => void; min: number; max: number; step?: number; format?: (v: number) => string; hint?: React.ReactNode;
}) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[12.5px] font-medium text-fg2">{label}</label>
        <span className="gc-num text-[13px] font-semibold text-fg">{format ? format(value) : value}</span>
      </div>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))}
        className="mt-1.5 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-rule accent-[var(--color-brand)]" />
      {hint && <div className="mt-1 text-[11.5px] leading-snug text-fg3">{hint}</div>}
    </div>
  );
}

export function Stat({ label, value, sub, tone }: { label: React.ReactNode; value: React.ReactNode; sub?: React.ReactNode; tone?: 'ok' | 'warn' | 'bad' }) {
  return (
    <div className="rounded-lg border border-rule2 bg-panel px-3.5 py-3">
      <div className="text-[11.5px] font-medium text-fg3">{label}</div>
      <div className={cx('gc-num mt-1 text-[20px] leading-tight font-semibold', tone === 'ok' ? 'text-ok' : tone === 'bad' ? 'text-bad' : tone === 'warn' ? 'text-warn' : 'text-fg')}>{value}</div>
      {sub && <div className="mt-0.5 text-[11.5px] leading-snug text-fg3">{sub}</div>}
    </div>
  );
}

/** Label every simulation honestly. */
export function SimBadge({ children }: { children?: React.ReactNode }) {
  const lang = useLang();
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-brand/30 bg-brandsoft px-2 py-0.5 text-[11px] font-semibold text-brand">
      {children ?? (lang === 'zh' ? '本地模擬 · 示意數字' : 'Local simulation · illustrative numbers')}
    </span>
  );
}

/* ---------------- formatting ---------------- */

export const fmt = {
  usd: (v: number, d = 0) => (v < 0 ? '-' : '') + '$' + Math.abs(v).toLocaleString('en-US', { maximumFractionDigits: d, minimumFractionDigits: d }),
  usdK: (v: number) => {
    const a = Math.abs(v); const s = v < 0 ? '-' : '';
    if (a >= 1e9) return `${s}$${(a / 1e9).toFixed(2)}B`;
    if (a >= 1e6) return `${s}$${(a / 1e6).toFixed(2)}M`;
    if (a >= 1e3) return `${s}$${(a / 1e3).toFixed(a >= 1e5 ? 0 : 1)}K`;
    return `${s}$${a.toFixed(0)}`;
  },
  pct: (v: number, d = 0) => `${(v * 100).toFixed(d)}%`,
  num: (v: number, d = 0) => v.toLocaleString('en-US', { maximumFractionDigits: d }),
  bytes: (b: number) => {
    const u = ['B', 'KB', 'MB', 'GB', 'TB', 'PB']; let i = 0; let x = b;
    while (x >= 1024 && i < u.length - 1) { x /= 1024; i++; }
    return `${x >= 100 || i === 0 ? x.toFixed(0) : x.toFixed(x >= 10 ? 1 : 2)} ${u[i]}`;
  },
};

/* ---------------- learner actions ---------------- */

export function BookmarkButton({ id, title, href, className }: { id: string; title: string; href: string; className?: string }) {
  const s = useStore();
  const on = s.bookmarks.some((b) => b.id === id);
  const lang = s.lang;
  return (
    <button type="button" onClick={() => actions.toggleBookmark({ id, title, href })}
      title={on ? (lang === 'zh' ? '移除書籤' : 'Remove bookmark') : (lang === 'zh' ? '加入書籤' : 'Bookmark')}
      aria-pressed={on}
      className={cx('inline-flex h-7 w-7 items-center justify-center rounded-md transition-colors hover:bg-well', on ? 'text-brand' : 'text-fg4 hover:text-fg', className)}>
      {on ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
    </button>
  );
}

export function LearnedToggle({ id, className }: { id: string; className?: string }) {
  const s = useStore();
  const on = !!s.learned[id];
  return (
    <button type="button" onClick={() => actions.toggleLearned(id)} aria-pressed={on}
      className={cx('inline-flex h-7 items-center gap-1 rounded-md border px-2 text-[12px] font-medium transition-colors',
        on ? 'border-ok/30 bg-oksoft text-ok' : 'border-rule text-fg3 hover:text-fg', className)}>
      <Check className="h-3.5 w-3.5" />{on ? (s.lang === 'zh' ? '已掌握' : 'Got it') : (s.lang === 'zh' ? '標記為已掌握' : 'Mark as understood')}
    </button>
  );
}

/* ---------------- English "say it" block ---------------- */

export function SayIt({ en, zh, audience }: { en: string; zh?: string; audience?: L }) {
  const lang = useLang();
  const [showZh, setShowZh] = useState(false);
  return (
    <div className="rounded-lg border-l-[3px] border-brand bg-brandsoft/60 py-3 pr-4 pl-4">
      <div className="flex items-center justify-between gap-3">
        <Eyebrow className="text-brand">
          <Languages className="mr-1 inline h-3.5 w-3.5 align-[-2px]" />
          {lang === 'zh' ? '面試英文講法' : 'Say it in the interview'}{audience ? ` · ${tx(audience, lang)}` : ''}
        </Eyebrow>
        {zh && <button type="button" onClick={() => setShowZh((v) => !v)} className="text-[11.5px] font-medium text-brand hover:underline">{showZh ? 'Hide 中文' : '中文對照'}</button>}
      </div>
      <p lang="en" className="mt-1.5 text-[14px] leading-[1.7] text-fg">“{en}”</p>
      {zh && showZh && <p className="gc-fade mt-1.5 text-[13.5px] leading-[1.7] text-fg2">{zh}</p>}
    </div>
  );
}

export function SourceList({ items }: { items: Source[] }) {
  const lang = useLang();
  if (!items?.length) return null;
  return (
    <div className="text-[12.5px] leading-[1.6] text-fg3">
      <Eyebrow>{lang === 'zh' ? '來源' : 'Sources'}</Eyebrow>
      <ul className="mt-1.5 space-y-1">
        {items.map((s, i) => (
          <li key={i} className="flex gap-1.5">
            <span className="text-fg4">{i + 1}.</span>
            <span>
              <a href={s.url} target="_blank" rel="noreferrer noopener" className="text-fg2 underline decoration-rule underline-offset-2 hover:text-brand hover:decoration-brand">{s.label}</a>
              {s.date && <span className="ml-1.5 text-fg4">({lang === 'zh' ? '查閱於' : 'checked'} {s.date})</span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
