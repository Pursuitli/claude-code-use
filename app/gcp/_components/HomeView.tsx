'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { JD, MODULES, RESEARCH_DATE, chapterHref, chapterMeta } from '@/lib/gcp/curriculum';
import { actions, tx, useStore } from '@/lib/gcp/store';
import { ConfChip, Eyebrow, cx } from './ui';
import { OfflineCard } from './Offline';

const GOALS: { zh: string; en: string; href: string }[] = [
  { zh: '睇得明一幅企業 data architecture 圖', en: 'Read an enterprise data architecture diagram', href: '/gcp/architecture/simulator/' },
  { zh: '解釋到 BigQuery、Spanner、AlloyDB 點解各有用途', en: 'Explain why BigQuery, Spanner and AlloyDB serve different purposes', href: '/gcp/products/map/' },
  { zh: '寫得出同睇得明基本分析 SQL', en: 'Run and understand fundamental analytical SQL', href: '/gcp/bigquery/playground/' },
  { zh: '明白 data infrastructure 點樣成就 AI', en: 'Understand how data infrastructure enables AI', href: '/gcp/ai/governance/' },
  { zh: '講得出 Google Cloud 技術同商業上嘅差異化', en: 'Discuss Google Cloud’s technical and commercial differentiation', href: '/gcp/competitive/head-to-head/' },
  { zh: '明白 SI 同 GSI 嘅 partner economics', en: 'Understand SI and GSI partner economics', href: '/gcp/partners/economics/' },
  { zh: '主導企業 Data & AI 合作討論', en: 'Lead enterprise Data & AI partnership discussions', href: '/gcp/deals/lifecycle/' },
  { zh: '同 Google 技術團隊同企業高層自信溝通', en: 'Communicate confidently with Google technical teams and executives', href: '/gcp/interview/reasoning/' },
];

/* Prerequisite map: modules laid out in dependency layers. */
function PrereqMap() {
  const s = useStore(); const lang = s.lang;
  const layers: string[][] = [['foundations', 'partners', 'interview'], ['products', 'bigquery', 'ai', 'roi'], ['architecture', 'competitive', 'ai-native'], ['deals']];
  const W = 232; const H = 50; const CG = 56; const VG = 16; const PAD = 8;
  const rows = Math.max(...layers.map((l) => l.length));
  const width = PAD * 2 + layers.length * W + (layers.length - 1) * CG;
  const height = PAD * 2 + rows * H + (rows - 1) * VG;
  const pos: Record<string, { x: number; y: number }> = {};
  layers.forEach((l, li) => l.forEach((id, i) => { pos[id] = { x: PAD + li * (W + CG), y: PAD + i * (H + VG) }; }));
  return (
    <div className="overflow-x-auto rounded-xl border border-rule bg-panel p-3">
      <svg viewBox={`0 0 ${width} ${height}`} style={{ minWidth: 760, width: '100%' }} role="img" aria-label="Prerequisite map">
        <defs><marker id="pm-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0.8 L7 4 L0 7.2 Z" fill="var(--color-fg4)" /></marker></defs>
        {MODULES.flatMap((m) => m.prereq.map((p) => {
          const a = pos[p]; const b = pos[m.id];
          const x1 = a.x + W; const y1 = a.y + H / 2; const x2 = b.x - 2; const y2 = b.y + H / 2; const mx = (x1 + x2) / 2;
          return <path key={`${p}-${m.id}`} d={`M${x1} ${y1} C${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`} fill="none" stroke="var(--color-fg4)" strokeWidth={1.2} markerEnd="url(#pm-arrow)" opacity={0.7} />;
        }))}
        {MODULES.map((m) => {
          const p = pos[m.id];
          const done = m.chapters.filter((c) => s.done[`${m.id}/${c.slug}`]).length;
          const full = done === m.chapters.length;
          const title = tx(m.title, lang);
          return (
            <a key={m.id} href={`/gcp/${m.id}/`}>
              <g transform={`translate(${p.x} ${p.y})`}>
                <rect width={W} height={H} rx={9} fill="var(--color-canvas)" stroke={full ? 'var(--color-ok)' : 'var(--color-rule)'} />
                <rect x={10} y={13} width={24} height={24} rx={6} fill={full ? 'var(--color-ok)' : 'var(--color-brand)'} />
                <text x={22} y={29.5} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="var(--color-onbrand)">{m.n}</text>
                <text x={44} y={23} fontSize={title.length > 26 ? 10 : 11.5} fontWeight={600} fill="var(--color-fg)">{title.length > 34 ? title.slice(0, 33) + '…' : title}</text>
                <text x={44} y={38} fontSize={10} fill="var(--color-fg3)">{done}/{m.chapters.length} · {m.weight}%</text>
              </g>
            </a>
          );
        })}
      </svg>
    </div>
  );
}

export function HomeView({ stats }: { stats: { concepts: number; products: number; interview: number; interactive: number; questions: number; terms: number } }) {
  const s = useStore(); const lang = s.lang; const zh = lang === 'zh';
  const total = MODULES.reduce((a, m) => a + m.chapters.length, 0);
  const done = Object.keys(s.done).length;
  const last = s.last ? chapterMeta(s.last) : null;
  const firstTodo = MODULES.flatMap((m) => m.chapters.map((c) => ({ m, c }))).find(({ m, c }) => !s.done[`${m.id}/${c.slug}`]);
  const resume = last ?? (firstTodo ? { module: firstTodo.m, chapter: firstTodo.c } : null);
  return (
    <div>
      <header className="border-b border-rule pb-9">
        <Eyebrow>{zh ? 'Google Cloud Data & AI · 高層學習 platform' : 'Google Cloud Data & AI · executive learning portal'}</Eyebrow>
        <h1 className="mt-3 max-w-[22ch] text-[34px] leading-[1.1] font-semibold tracking-[-0.03em] text-fg sm:text-[46px]">
          {zh ? '由「聽過 BigQuery」到同 architect 同 CFO 都傾得落。' : 'From “I have heard of BigQuery” to holding the room with architects and CFOs.'}
        </h1>
        <p className="mt-5 max-w-[70ch] text-[15.5px] leading-[1.75] text-fg2">
          {zh
            ? '為一位識商業、識寫 AI 應用、但未掂過企業 data infrastructure 嘅人而寫。先由第一原理講 data，再講 Google Cloud 產品、企業 AI、競爭、partner economics 同 deal execution，最後係面試。唔係產品文件嘅翻版：每個概念都有比喻、圖、業務例子、L100 至 L300 三層解釋，同埋測試。'
            : 'Written for someone fluent in business and AI applications who has never operated enterprise data infrastructure. Data from first principles, then Google Cloud products, enterprise AI, competition, partner economics and deal execution, then the interview. Not a copy of the docs: every concept comes with an analogy, a diagram, a business example, L100–L300 explanations and a test.'}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {resume && (
            <Link href={chapterHref(resume.module.id, resume.chapter.slug)} className="inline-flex h-11 items-center gap-2 rounded-lg bg-brand px-5 text-[14.5px] font-semibold text-onbrand hover:opacity-90">
              {done === 0 && !last ? (zh ? '由第一章開始' : 'Start with chapter one') : (zh ? '繼續學習' : 'Continue')}<ArrowRight className="h-4 w-4" />
            </Link>
          )}
          {resume && <span className="text-[13px] text-fg3">M{resume.module.n} · {tx(resume.chapter.title, lang)}</span>}
        </div>
        <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-rule2 pt-6 sm:grid-cols-3 lg:grid-cols-6">
          {([
            [zh ? '完成章節' : 'Chapters done', `${done}/${total}`],
            [zh ? '基礎概念' : 'Concepts', stats.concepts],
            [zh ? '產品剖析' : 'Product deep-dives', stats.products],
            [zh ? '互動工具' : 'Interactives', stats.interactive],
            [zh ? '面試題' : 'Interview questions', stats.interview],
            [zh ? '詞彙' : 'Glossary terms', stats.terms],
          ] as const).map(([k, v]) => (
            <div key={k}><Eyebrow>{k}</Eyebrow><div className="gc-num mt-1 text-[22px] font-semibold text-fg">{v}</div></div>
          ))}
        </div>
      </header>
      <OfflineCard />

      <section className="pt-9">
        <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-fg">{zh ? '先修地圖' : 'Prerequisite map'}</h2>
        <p className="mt-1.5 mb-4 max-w-[72ch] text-[14px] leading-[1.7] text-fg3">{zh ? '箭咀代表「先讀呢個」。M1 係成個課程嘅地基；M7 同 M11 冇先修，可以隨時穿插嚟讀。' : 'An arrow means “read this first”. M1 is the foundation of everything; M7 and M11 have no prerequisites and can be read at any time.'}</p>
        <PrereqMap />
      </section>

      <section className="pt-10">
        <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-fg">{zh ? '十一個單元' : 'Eleven modules'}</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {MODULES.map((m) => {
            const d = m.chapters.filter((c) => s.done[`${m.id}/${c.slug}`]).length;
            return (
              <Link key={m.id} href={`/gcp/${m.id}/`} className="group flex flex-col rounded-xl border border-rule p-4 transition-colors hover:border-brand sm:p-5">
                <div className="flex items-center gap-2.5">
                  <span className={cx('gc-num flex h-7 w-7 items-center justify-center rounded-lg text-[12.5px] font-semibold', d === m.chapters.length ? 'bg-ok text-canvas' : 'bg-brand text-onbrand')}>{d === m.chapters.length ? <Check className="h-4 w-4" /> : m.n}</span>
                  <h3 className="flex-1 text-[15.5px] font-semibold text-fg group-hover:text-brand">{tx(m.title, lang)}</h3>
                  <span className="gc-num text-[12px] text-fg4">{m.weight}%</span>
                </div>
                <p className="mt-2 flex-1 text-[13.5px] leading-[1.65] text-fg3">{tx(m.blurb, lang)}</p>
                <div className="mt-3 flex items-center gap-2.5">
                  <div className="h-1 flex-1 overflow-hidden rounded-full bg-well"><div className="h-full rounded-full bg-brand" style={{ width: `${(d / m.chapters.length) * 100}%` }} /></div>
                  <span className="gc-num text-[11.5px] text-fg3">{d}/{m.chapters.length}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="pt-10">
        <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-fg">{zh ? '職位要求對照' : 'Mapped to the job description'}</h2>
        <p className="mt-1.5 mb-4 max-w-[72ch] text-[14px] leading-[1.7] text-fg3">{zh ? '課程圍繞職位描述嘅六項優先資格。每項撳入去就係對應單元。' : 'The curriculum is organised around the six preferred qualifications. Each links to the modules that serve it.'}</p>
        <div className="divide-y divide-rule2 rounded-xl border border-rule">
          {JD.map((j) => (
            <div key={j.n} className="grid gap-2 p-4 sm:grid-cols-[1fr_auto] sm:gap-6">
              <div>
                <div className="text-[14.5px] font-semibold text-fg"><span className="gc-num mr-2 text-fg4">#{j.n}</span>{tx(j.title, lang)}</div>
                <p className="mt-1 text-[13px] leading-[1.65] text-fg3">{tx(j.body, lang)}</p>
              </div>
              <div className="flex flex-wrap items-start gap-1.5 sm:max-w-[220px] sm:justify-end">
                {MODULES.filter((m) => m.jd.includes(j.n)).map((m) => <Link key={m.id} href={`/gcp/${m.id}/`} className="rounded-md bg-brandsoft px-2 py-1 text-[12px] font-semibold text-brand hover:underline">M{m.n}</Link>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="pt-10">
        <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-fg">{zh ? 'Success criteria：讀完你應該做到' : 'Success criteria: what you can do at the end'}</h2>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {GOALS.map((g, i) => {
            const on = !!s.learned[`goal:${i}`];
            return (
              <div key={i} className={cx('flex items-start gap-3 rounded-lg border p-3.5', on ? 'border-ok/30 bg-oksoft/50' : 'border-rule')}>
                <button type="button" aria-pressed={on} onClick={() => actions.toggleLearned(`goal:${i}`)}
                  className={cx('mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border', on ? 'border-ok bg-ok text-canvas' : 'border-fg4')}>{on && <Check className="h-3.5 w-3.5" />}</button>
                <div className="text-[13.5px] leading-[1.6] text-fg">{g[lang]} <Link href={g.href} className="ml-1 text-[12.5px] font-medium text-brand hover:underline">{zh ? '去練 →' : 'Practise →'}</Link></div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="pt-10">
        <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-fg">{zh ? '點樣睇呢個網站嘅資料可信度' : 'How to read the confidence labels'}</h2>
        <div className="mt-4 grid gap-3 text-[13.5px] leading-[1.7] sm:grid-cols-2">
          <div className="rounded-lg border border-rule p-3.5"><ConfChip kind="fact" /> {zh ? `官方文件、pricing 頁或公開發佈，附來源連結。查閱日期 ${RESEARCH_DATE}。產品名同價錢變得好快，用之前請再核實。` : `Official docs, pricing pages or public releases, with source links. Checked ${RESEARCH_DATE}. Names and prices move fast; re-verify before quoting.`}</div>
          <div className="rounded-lg border border-rule p-3.5"><ConfChip kind="illus" /> {zh ? '為解釋機制而設計嘅例子、虛構公司同數字。所有 simulator、計算機同 dashboard 都屬於呢類。' : 'Examples, fictional companies and numbers built to explain a mechanism. Every simulator, calculator and dashboard here is in this class.'}</div>
          <div className="rounded-lg border border-rule p-3.5"><ConfChip kind="conv" /> {zh ? '業界常見做法同經驗法則（例如 utilization 目標、sales 階段命名）。每間公司都唔同。' : 'Common industry practice and rules of thumb (utilization targets, sales-stage names). Every company differs.'}</div>
          <div className="rounded-lg border border-rule p-3.5"><ConfChip kind="assume" /> {zh ? '合理推斷。Google 內部 sales 流程並唔公開，呢度嘅框架唔係 Google 官方方法論。' : 'Reasoned inference. Google’s internal sales processes are not public; frameworks here are not official Google methodology.'}</div>
        </div>
        <button type="button" onClick={() => { if (window.confirm(zh ? '清除所有學習進度、書籤同字卡記錄？' : 'Clear all progress, bookmarks and flashcard history?')) actions.reset(); }} className="mt-8 text-[12.5px] text-fg4 underline hover:text-bad">{zh ? '重設我嘅學習進度' : 'Reset my progress'}</button>
      </section>
    </div>
  );
}
