'use client';

import React, { useState } from 'react';
import { AlertTriangle, ArrowRight, Building2, Coins, Lightbulb, Link2, Sparkles, ThumbsDown, ThumbsUp } from 'lucide-react';
import type { Block, Concept, Matrix, Product } from '@/lib/gcp/types';
import { tx, useLang } from '@/lib/gcp/store';
import { Widget } from '../_widgets/registry';
import { FlowView, KIND_VAR } from './Flow';
import { InterviewCard, QuestionView, QuizView, ScenarioView, TreeView } from './assess';
import { BookmarkButton, Disclosure, Eyebrow, LearnedToggle, Panel, RT, SayIt, Segmented, SourceList, cx } from './ui';

/* ---------------- L100 / L200 / L300 ---------------- */

export function Levels({ l100, l200, l300 }: { l100: any; l200: any; l300: any }) {
  const lang = useLang();
  const [lv, setLv] = useState<'l100' | 'l200' | 'l300'>('l100');
  const body = { l100, l200, l300 }[lv];
  const hint = {
    l100: { zh: '一句講得明：俾非技術高層聽', en: 'The one-liner for a non-technical executive' },
    l200: { zh: '機制同 trade-off：同 architect 傾得落', en: 'Mechanism and trade-offs: hold your own with an architect' },
    l300: { zh: '內部運作同限制：答得到追問', en: 'Internals and limits: survive the follow-up questions' },
  }[lv];
  return (
    <div className="rounded-lg border border-rule2 bg-panel p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Segmented size="sm" value={lv} onChange={setLv} options={[{ value: 'l100', label: 'L100' }, { value: 'l200', label: 'L200' }, { value: 'l300', label: 'L300' }]} />
        <span className="text-[11.5px] text-fg3">{hint[lang]}</span>
      </div>
      <div key={lv} className="gc-fade mt-3 text-[14px] leading-[1.75]"><RT text={body} /></div>
    </div>
  );
}

function Row({ icon, label, children }: { icon?: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-1 flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-fg3">{icon}{label}</div>
      <div className="text-[14px] leading-[1.75]">{children}</div>
    </div>
  );
}

/* ---------------- concept ---------------- */

export function ConceptCard({ c, chapterId }: { c: Concept; chapterId: string }) {
  const lang = useLang();
  const zh = lang === 'zh';
  const href = `/gcp/${chapterId}/#${c.id}`;
  return (
    <section id={c.id} className="scroll-mt-24 rounded-xl border border-rule bg-canvas">
      <header className="flex items-start justify-between gap-3 border-b border-rule2 px-4 py-3.5 sm:px-5">
        <div className="min-w-0">
          <h3 className="text-[18px] leading-snug font-semibold tracking-[-0.01em] text-fg">
            {tx(c.title, lang)}
            {zh && <span lang="en" className="ml-2 text-[13.5px] font-medium text-fg3">{c.en}</span>}
          </h3>
          <div className="mt-1 text-[14px] leading-[1.65] text-fg2"><RT text={c.oneLine} /></div>
        </div>
        <BookmarkButton id={`c:${c.id}`} title={`${c.en}`} href={href} />
      </header>

      <div className="space-y-4 px-4 py-4 sm:px-5">
        <Row label={zh ? '係咩 · 白話解釋' : 'What it is'}><RT text={c.plain} /></Row>

        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-lg bg-panel p-3.5">
            <Row icon={<Lightbulb className="h-3.5 w-3.5" />} label={zh ? '生活比喻' : 'Analogy'}><RT text={c.analogy} /></Row>
          </div>
          {c.bridge && (
            <div className="rounded-lg bg-brandsoft/50 p-3.5">
              <Row icon={<Link2 className="h-3.5 w-3.5" />} label={zh ? '由你已經識嘅嘢搭橋' : 'Bridge from what you know'}><RT text={c.bridge} /></Row>
            </div>
          )}
        </div>

        {c.flow && <FlowView d={c.flow} />}
        {c.widget && <Widget id={c.widget} />}

        <div className="grid gap-4 md:grid-cols-2">
          <Row icon={<Building2 className="h-3.5 w-3.5" />} label={zh ? '業務例子' : 'Business example'}><RT text={c.example} /></Row>
          <Row label={zh ? '企業點解需要' : 'Why an enterprise needs it'}><RT text={c.why} /></Row>
        </div>

        <Levels {...c.levels} />

        <Disclosure summary={zh ? `常見誤解（${c.misconceptions.length}）` : `Common misconceptions (${c.misconceptions.length})`}>
          <div className="space-y-3">
            {c.misconceptions.map((m, i) => (
              <div key={i}>
                <div className="flex gap-2 font-medium text-fg"><AlertTriangle className="mt-1 h-3.5 w-3.5 shrink-0 text-warn" /><span>{tx(m.wrong, lang)}</span></div>
                <div className="mt-1 pl-[22px] text-fg2"><RT text={m.right} /></div>
              </div>
            ))}
          </div>
        </Disclosure>

        {c.relates.length > 0 && (
          <Disclosure summary={zh ? '同其他組件嘅關係' : 'How it relates to other components'}>
            <ul className="space-y-2">
              {c.relates.map((r, i) => (
                <li key={i} className="flex gap-2">
                  <ArrowRight className="mt-1.5 h-3.5 w-3.5 shrink-0 text-fg4" />
                  <div><span className="font-semibold text-fg">{r.href ? <a className="text-brand hover:underline" href={r.href}>{tx(r.label, lang)}</a> : tx(r.label, lang)}</span>：<RT text={r.note} className="inline [&>p]:inline" /></div>
                </li>
              ))}
            </ul>
          </Disclosure>
        )}

        {c.money && (c.money.google || c.money.partner) && (
          <Disclosure summary={zh ? '邊個喺呢度賺錢' : 'Who makes money here'}>
            <div className="grid gap-4 md:grid-cols-2">
              {c.money.google && <Row icon={<Coins className="h-3.5 w-3.5" />} label="Google"><RT text={c.money.google} /></Row>}
              {c.money.partner && <Row icon={<Coins className="h-3.5 w-3.5" />} label={zh ? 'Partner / SI' : 'Partner / SI'}><RT text={c.money.partner} /></Row>}
            </div>
          </Disclosure>
        )}

        <SayIt en={c.say} />

        {c.check && (
          <div className="rounded-lg border border-rule2 p-3.5">
            <Eyebrow className="mb-2">{zh ? '你真係明未？' : 'Do you actually get it?'}</Eyebrow>
            <QuestionView q={c.check} />
          </div>
        )}
        <div className="flex justify-end"><LearnedToggle id={`c:${c.id}`} /></div>
      </div>
    </section>
  );
}

/* ---------------- product ---------------- */

export function ProductCard({ p, chapterId }: { p: Product; chapterId: string }) {
  const lang = useLang();
  const zh = lang === 'zh';
  const [tab, setTab] = useState<'what' | 'fit' | 'money' | 'pitch' | 'qa'>('what');
  const [aud, setAud] = useState<'cfo' | 'cto' | 'cdo'>('cfo');
  return (
    <section id={p.id} className="scroll-mt-24 rounded-xl border border-rule bg-canvas">
      <header className="flex items-start justify-between gap-3 px-4 pt-4 sm:px-5">
        <div className="min-w-0">
          <Eyebrow>{tx(p.category, lang)}</Eyebrow>
          <h3 className="mt-1 text-[21px] leading-tight font-semibold tracking-[-0.015em] text-fg">{p.name}</h3>
          <p className="mt-1 text-[14px] leading-[1.6] text-fg2">{tx(p.tagline, lang)}</p>
          {p.status && <div className="mt-2 inline-block rounded-md bg-warnsoft px-2.5 py-1 text-[12.5px] leading-[1.55] text-fg2"><RT text={p.status} /></div>}
        </div>
        <BookmarkButton id={`p:${p.id}`} title={p.name} href={`/gcp/${chapterId}/#${p.id}`} />
      </header>

      <div className="mt-3.5 overflow-x-auto border-b border-rule2 px-4 sm:px-5">
        <div className="flex gap-4 text-[13px] font-medium whitespace-nowrap">
          {([
            ['what', zh ? '問題與原理' : 'Problem & mechanism'],
            ['fit', zh ? '幾時用／唔用' : 'When (not) to use'],
            ['money', zh ? '點賺錢' : 'How money is made'],
            ['pitch', zh ? '點同高層講' : 'Executive pitch'],
            ['qa', zh ? '面試技術題' : 'Interview Q&A'],
          ] as const).map(([k, label]) => (
            <button key={k} type="button" onClick={() => setTab(k)} aria-selected={tab === k}
              className={cx('-mb-px border-b-2 pb-2.5 transition-colors', tab === k ? 'border-brand text-fg' : 'border-transparent text-fg3 hover:text-fg')}>{label}</button>
          ))}
        </div>
      </div>

      <div key={tab} className="gc-fade space-y-4 px-4 py-4 sm:px-5">
        {tab === 'what' && (
          <>
            <Row label={zh ? '1 · 解決咩問題' : '1 · The problem it solves'}><RT text={p.problem} /></Row>
            <Row label={zh ? '2 · 未有佢之前企業點做' : '2 · How enterprises coped before'}><RT text={p.before} /></Row>
            <Row label={zh ? '3 · 點樣運作' : '3 · How it works'}><RT text={p.how} /></Row>
            {p.flow && <FlowView d={p.flow} />}
            {p.widget && <Widget id={p.widget} />}
            <Row label={zh ? '4 · 喺企業 architecture 入面嘅位置' : '4 · Where it sits in the architecture'}><RT text={p.where} /></Row>
          </>
        )}
        {tab === 'fit' && (
          <>
            <div className="grid gap-3 md:grid-cols-2">
              <div className="rounded-lg border border-ok/25 bg-oksoft/40 p-3.5">
                <div className="mb-2 flex items-center gap-1.5 text-[12.5px] font-semibold text-ok"><ThumbsUp className="h-3.5 w-3.5" />{zh ? '5 · 應該用' : '5 · Use it when'}</div>
                <ul className="space-y-2 text-[13.5px] leading-[1.65]">{p.useWhen.map((u, i) => <li key={i} className="flex gap-2"><span className="text-ok">•</span><RT text={u} /></li>)}</ul>
              </div>
              <div className="rounded-lg border border-bad/25 bg-badsoft/40 p-3.5">
                <div className="mb-2 flex items-center gap-1.5 text-[12.5px] font-semibold text-bad"><ThumbsDown className="h-3.5 w-3.5" />{zh ? '6 · 唔應該用' : '6 · Do not use it when'}</div>
                <ul className="space-y-2 text-[13.5px] leading-[1.65]">{p.notWhen.map((u, i) => <li key={i} className="flex gap-2"><span className="text-bad">•</span><RT text={u} /></li>)}</ul>
              </div>
            </div>
            <Row label={zh ? '7 · 替代方案' : '7 · Alternatives'}>
              <div className="mt-1 divide-y divide-rule2 rounded-lg border border-rule2">
                {p.alternatives.map((a, i) => (
                  <div key={i} className="grid gap-1 px-3.5 py-2.5 text-[13.5px] sm:grid-cols-[180px_1fr] sm:gap-4">
                    <div className="font-semibold text-fg">{a.name}</div><RT text={a.note} />
                  </div>
                ))}
              </div>
            </Row>
          </>
        )}
        {tab === 'money' && (
          <>
            {p.pricing && <Row label={zh ? 'Pricing 模式' : 'Pricing model'}><RT text={p.pricing} /></Row>}
            <div className="grid gap-3 md:grid-cols-2">
              <div className="rounded-lg bg-panel p-3.5"><Row icon={<Coins className="h-3.5 w-3.5" />} label={zh ? '8 · Google 點賺錢' : '8 · How Google earns'}><RT text={p.googleMoney} /></Row></div>
              <div className="rounded-lg bg-panel p-3.5"><Row icon={<Sparkles className="h-3.5 w-3.5" />} label={zh ? '9 · SI 點賺錢' : '9 · How an SI earns'}><RT text={p.partnerMoney} /></Row></div>
            </div>
          </>
        )}
        {tab === 'pitch' && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Eyebrow>{zh ? '10 · 對唔同高層嘅講法' : '10 · The pitch by audience'}</Eyebrow>
              <Segmented size="sm" value={aud} onChange={setAud} options={[{ value: 'cfo', label: 'CFO' }, { value: 'cto', label: 'CTO' }, { value: 'cdo', label: 'CDO' }]} />
            </div>
            <div key={aud} className="gc-fade grid gap-3 md:grid-cols-2">
              <div className="rounded-lg bg-panel p-3.5 text-[14px] leading-[1.75] text-fg2"><Eyebrow className="mb-1.5">中文</Eyebrow>{p.pitch[aud].zh}</div>
              <div lang="en" className="rounded-lg border-l-[3px] border-brand bg-brandsoft/60 p-3.5 text-[14px] leading-[1.7] text-fg"><Eyebrow className="mb-1.5 text-brand">English</Eyebrow>{p.pitch[aud].en}</div>
            </div>
          </>
        )}
        {tab === 'qa' && (
          <div className="space-y-2">
            <Eyebrow>{zh ? '11 · 面試可能遇到嘅技術題' : '11 · Technical questions you may get'}</Eyebrow>
            {p.interviewQs.map((q, i) => <Disclosure key={i} summary={tx(q.q, lang)}><RT text={q.a} /></Disclosure>)}
          </div>
        )}
        <div className="flex flex-wrap items-end justify-between gap-3 border-t border-rule2 pt-3.5">
          <SourceList items={p.sources} />
          <LearnedToggle id={`p:${p.id}`} />
        </div>
      </div>
    </section>
  );
}

/* ---------------- matrix ---------------- */

export function MatrixView({ m }: { m: Matrix }) {
  const lang = useLang();
  return (
    <figure className="rounded-xl border border-rule">
      {m.title && <figcaption className="border-b border-rule2 px-4 py-2.5 text-[13px] font-semibold text-fg">{tx(m.title, lang)}</figcaption>}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-[13px] leading-[1.6]">
          <thead>
            <tr className="bg-panel">
              {m.cols.map((c, i) => (
                <th key={i} className={cx('border-b border-rule px-3.5 py-2.5 align-bottom text-[12px] font-semibold text-fg', i === 0 && 'sticky left-0 z-10 min-w-[120px] bg-panel', i > 0 && 'min-w-[170px]', m.highlight != null && i === m.highlight + 1 && 'text-brand')}><RT text={c} /></th>
              ))}
            </tr>
          </thead>
          <tbody>
            {m.rows.map((r, ri) => (
              <tr key={ri} className="border-b border-rule2 last:border-0">
                <th scope="row" className="sticky left-0 z-10 bg-canvas px-3.5 py-2.5 align-top text-[12.5px] font-semibold text-fg">{tx(r.head, lang)}</th>
                {r.cells.map((c, ci) => <td key={ci} className={cx('px-3.5 py-2.5 align-top text-fg2', m.highlight === ci && 'bg-brandsoft/40')}><RT text={c} /></td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {m.caption && <div className="border-t border-rule2 px-4 py-2.5 text-[12.5px] leading-[1.65] text-fg3"><RT text={m.caption} /></div>}
    </figure>
  );
}

/* ---------------- code ---------------- */

export function CodeBlock({ code, lang: l, caption }: { code: string; lang: string; caption?: any }) {
  const lang = useLang();
  const [copied, setCopied] = useState(false);
  return (
    <figure className="overflow-hidden rounded-xl border border-rule">
      <div className="flex items-center justify-between border-b border-rule2 bg-panel px-3.5 py-1.5">
        <span className="gc-mono text-[11px] font-semibold uppercase tracking-wider text-fg3">{l}</span>
        <button type="button" className="text-[11.5px] font-medium text-fg3 hover:text-brand"
          onClick={() => { navigator.clipboard?.writeText(code).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1200); }).catch(() => {}); }}>
          {copied ? (lang === 'zh' ? '已複製' : 'Copied') : (lang === 'zh' ? '複製' : 'Copy')}
        </button>
      </div>
      <pre className="gc-mono overflow-x-auto bg-well/60 px-3.5 py-3 text-[12.5px] leading-[1.65] text-fg"><code>{code}</code></pre>
      {caption && <figcaption className="border-t border-rule2 px-3.5 py-2 text-[12.5px] leading-[1.6] text-fg3"><RT text={caption} /></figcaption>}
    </figure>
  );
}

/* ---------------- callout ---------------- */

const CALLOUT: Record<string, { zh: string; en: string; bar: string; bg: string; text: string }> = {
  key:    { zh: '重點', en: 'Key idea', bar: 'border-brand', bg: 'bg-brandsoft/60', text: 'text-brand' },
  tip:    { zh: '貼士', en: 'Tip', bar: 'border-ok', bg: 'bg-oksoft/60', text: 'text-ok' },
  warn:   { zh: '小心', en: 'Watch out', bar: 'border-warn', bg: 'bg-warnsoft/70', text: 'text-warn' },
  bridge: { zh: '由你已經識嘅嘢搭橋', en: 'Bridge from what you know', bar: 'border-brand', bg: 'bg-panel', text: 'text-brand' },
  fact:   { zh: '有文件嘅事實', en: 'Documented fact', bar: 'border-ok', bg: 'bg-panel', text: 'text-ok' },
  illus:  { zh: '示意例子（唔係真實 data）', en: 'Illustrative example (not real data)', bar: 'border-brand', bg: 'bg-panel', text: 'text-brand' },
  conv:   { zh: '行業慣例（唔係 Google 官方流程）', en: 'Industry convention (not an official Google process)', bar: 'border-fg4', bg: 'bg-panel', text: 'text-fg3' },
  assume: { zh: '假設／推斷', en: 'Assumption / inference', bar: 'border-warn', bg: 'bg-warnsoft/60', text: 'text-warn' },
};

/* ---------------- dispatcher ---------------- */

export function BlockView({ b, chapterId }: { b: Block; chapterId: string }) {
  const lang = useLang();
  switch (b.t) {
    case 'h':
      return <h2 id={b.id} className="scroll-mt-24 pt-6 text-[23px] leading-tight font-semibold tracking-[-0.02em] text-fg">{tx(b.text, lang)}</h2>;
    case 'p':
      return <RT text={b.body} className="max-w-[76ch] text-[15px] leading-[1.8]" />;
    case 'callout': {
      const c = CALLOUT[b.kind];
      return (
        <div className={cx('rounded-lg border-l-[3px] py-3 pr-4 pl-4', c.bar, c.bg)}>
          <Eyebrow className={c.text}>{b.title ? tx(b.title, lang) : c[lang]}</Eyebrow>
          <RT text={b.body} className="mt-1.5 text-[14px] leading-[1.75]" />
        </div>
      );
    }
    case 'concept': return <ConceptCard c={b.c} chapterId={chapterId} />;
    case 'product': return <ProductCard p={b.p} chapterId={chapterId} />;
    case 'flow': return <FlowView d={b.d} />;
    case 'widget':
      return (
        <div>
          {b.title && <div className="mb-2 text-[15px] font-semibold text-fg">{tx(b.title, lang)}</div>}
          <Widget id={b.id} props={b.props} />
          {b.caption && <RT text={b.caption} className="mt-2 text-[12.5px] leading-[1.65] text-fg3" />}
        </div>
      );
    case 'matrix': return <MatrixView m={b.m} />;
    case 'tree': return <TreeView tree={b.tree} />;
    case 'quiz': return <QuizView id={b.id} title={b.title ? tx(b.title, lang) : undefined} questions={b.questions} />;
    case 'cards':
      return (
        <div className={cx('grid gap-3', b.cols === 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2')}>
          {b.items.map((it, i) => (
            <div key={i} className="rounded-xl border border-rule bg-canvas p-4">
              {it.kind && <div className="mb-2 h-1 w-8 rounded-full" style={{ background: KIND_VAR[it.kind] }} />}
              {it.tag && <Eyebrow className="mb-1">{tx(it.tag, lang)}</Eyebrow>}
              <div className="text-[14.5px] font-semibold text-fg">{tx(it.title, lang)}</div>
              <RT text={it.body} className="mt-1.5 text-[13.5px] leading-[1.7]" />
            </div>
          ))}
        </div>
      );
    case 'steps':
      return (
        <ol className="space-y-0">
          {b.items.map((it, i) => (
            <li key={i} className="relative flex gap-3.5 pb-5 last:pb-0">
              {i < b.items.length - 1 && <span className="absolute top-7 bottom-0 left-[13px] w-px bg-rule" />}
              <span className="gc-num z-10 flex h-[27px] w-[27px] shrink-0 items-center justify-center rounded-full border border-rule bg-canvas text-[12px] font-semibold text-fg">{i + 1}</span>
              <div className="min-w-0 pt-0.5">
                <div className="text-[14.5px] font-semibold text-fg">{tx(it.title, lang)}</div>
                <RT text={it.body} className="mt-1 text-[14px] leading-[1.75]" />
              </div>
            </li>
          ))}
        </ol>
      );
    case 'levels': return <Levels l100={b.l100} l200={b.l200} l300={b.l300} />;
    case 'say': return <SayIt en={b.en} zh={b.zh} audience={b.audience} />;
    case 'scenario': return <ScenarioView s={b.s} />;
    case 'interview': return <InterviewCard q={b.q} />;
    case 'code': return <CodeBlock code={b.code} lang={b.lang} caption={b.caption} />;
    case 'details':
      return <Disclosure summary={tx(b.summary, lang)}><div className="space-y-4">{b.blocks.map((x, i) => <BlockView key={i} b={x} chapterId={chapterId} />)}</div></Disclosure>;
    case 'sources': return <Panel className="bg-panel"><SourceList items={b.items} /></Panel>;
    default: return null;
  }
}
