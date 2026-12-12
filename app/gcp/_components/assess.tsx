'use client';

import React, { useMemo, useState } from 'react';
import { Check, ChevronRight, CircleHelp, RotateCcw, X } from 'lucide-react';
import type { DecisionTree, InterviewQ, QuizQ, Scenario, TreeQuestion, TreeResult } from '@/lib/gcp/types';
import { actions, tx, useLang, useStore } from '@/lib/gcp/store';
import { BookmarkButton, Button, Eyebrow, LearnedToggle, Panel, RT, Segmented, cx } from './ui';

/* ---------------- single question ---------------- */

export function QuestionView({ q, onAnswered, n }: { q: QuizQ; onAnswered?: (correct: boolean) => void; n?: number }) {
  const lang = useLang();
  const [pick, setPick] = useState<number | null>(null);
  const done = pick !== null;
  return (
    <div>
      <div className="flex gap-2 text-[14.5px] leading-[1.6] font-medium text-fg">
        {n != null && <span className="gc-num text-fg4">{n}.</span>}<span>{tx(q.q, lang)}</span>
      </div>
      <div className="mt-2.5 grid gap-1.5">
        {q.options.map((o, i) => {
          const right = i === q.answer;
          return (
            <button key={i} type="button" disabled={done}
              onClick={() => { setPick(i); onAnswered?.(right); }}
              className={cx('flex items-start gap-2.5 rounded-lg border px-3 py-2 text-left text-[13.5px] leading-[1.55] transition-colors',
                !done && 'border-rule hover:border-brand hover:bg-brandsoft/40',
                done && right && 'border-ok/40 bg-oksoft text-fg',
                done && !right && pick === i && 'border-bad/40 bg-badsoft text-fg',
                done && !right && pick !== i && 'border-rule2 text-fg3')}>
              <span className={cx('mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border text-[10.5px] font-semibold',
                done && right ? 'border-ok bg-ok text-canvas' : done && pick === i ? 'border-bad bg-bad text-canvas' : 'border-fg4 text-fg3')}>
                {done && right ? <Check className="h-3 w-3" /> : done && pick === i ? <X className="h-3 w-3" /> : String.fromCharCode(65 + i)}
              </span>
              <span>{tx(o, lang)}</span>
            </button>
          );
        })}
      </div>
      {done && (
        <div className="gc-fade mt-2.5 rounded-lg bg-panel px-3.5 py-3 text-[13.5px] leading-[1.7]">
          <div className={cx('mb-1 text-[12px] font-semibold', pick === q.answer ? 'text-ok' : 'text-bad')}>
            {pick === q.answer ? (lang === 'zh' ? '啱。' : 'Correct.') : (lang === 'zh' ? '未啱。' : 'Not quite.')}
          </div>
          <RT text={q.explain} />
        </div>
      )}
    </div>
  );
}

/* ---------------- quiz ---------------- */

export function QuizView({ id, title, questions }: { id: string; title?: string; questions: QuizQ[] }) {
  const s = useStore(); const lang = s.lang;
  const [run, setRun] = useState(0);
  const [answers, setAnswers] = useState<Record<number, boolean>>({});
  const answered = Object.keys(answers).length;
  const score = Object.values(answers).filter(Boolean).length;
  const best = s.quiz[id];
  const record = (i: number, ok: boolean) => {
    const next = { ...answers, [i]: ok };
    setAnswers(next);
    if (Object.keys(next).length === questions.length) actions.recordQuiz(id, Object.values(next).filter(Boolean).length, questions.length);
  };
  return (
    <Panel className="bg-canvas">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-[14px] font-semibold text-fg">
          <CircleHelp className="h-4 w-4 text-brand" />{title || (lang === 'zh' ? '理解檢查' : 'Knowledge check')}
        </div>
        <div className="flex items-center gap-3 text-[12px] text-fg3">
          {best && <span className="gc-num">{lang === 'zh' ? '最佳' : 'Best'} {best.score}/{best.total}</span>}
          <span className="gc-num">{answered}/{questions.length}</span>
          {answered > 0 && <button type="button" onClick={() => { setAnswers({}); setRun((r) => r + 1); }} className="inline-flex items-center gap-1 font-medium text-brand hover:underline"><RotateCcw className="h-3 w-3" />{lang === 'zh' ? '重做' : 'Retry'}</button>}
        </div>
      </div>
      <div key={run} className="mt-4 space-y-6">
        {questions.map((q, i) => <QuestionView key={i} q={q} n={i + 1} onAnswered={(ok) => record(i, ok)} />)}
      </div>
      {answered === questions.length && (
        <div className="gc-fade mt-5 rounded-lg border border-rule bg-panel px-4 py-3 text-[13.5px] text-fg">
          {lang === 'zh' ? `得分 ${score}/${questions.length}。` : `Score ${score}/${questions.length}. `}
          {score === questions.length ? (lang === 'zh' ? '全部答啱，可以繼續。' : 'All correct — move on.') : (lang === 'zh' ? '睇返解釋，再做一次直到全啱。' : 'Read the explanations and retry until you get them all.')}
        </div>
      )}
    </Panel>
  );
}

/* ---------------- decision tree ---------------- */

export function TreeView({ tree }: { tree: DecisionTree }) {
  const lang = useLang();
  const [path, setPath] = useState<{ node: string; choice: string }[]>([]);
  const [cur, setCur] = useState(tree.root);
  const node = tree.nodes[cur];
  const isResult = node && 'result' in node;
  const outcomes = useMemo(() => Object.entries(tree.nodes).filter(([, n]) => 'result' in n) as [string, TreeResult][], [tree]);
  const reset = () => { setPath([]); setCur(tree.root); };
  return (
    <Panel>
      <div className="flex items-start justify-between gap-3">
        <div>
          <Eyebrow>{lang === 'zh' ? '選型決策樹' : 'Decision tree'}</Eyebrow>
          <div className="mt-1 text-[15px] font-semibold text-fg">{tx(tree.title, lang)}</div>
        </div>
        {path.length > 0 && <Button size="sm" variant="ghost" onClick={reset}><RotateCcw className="h-3.5 w-3.5" />{lang === 'zh' ? '重新開始' : 'Restart'}</Button>}
      </div>
      {tree.intro && path.length === 0 && <div className="mt-2 text-[13.5px] leading-[1.7] text-fg2"><RT text={tree.intro} /></div>}

      {path.length > 0 && (
        <ol className="mt-3 space-y-1 border-l-2 border-rule pl-3 text-[12.5px] text-fg3">
          {path.map((p, i) => {
            const n = tree.nodes[p.node] as TreeQuestion;
            return (
              <li key={i}>
                <button type="button" className="text-left hover:text-brand" onClick={() => { setCur(p.node); setPath(path.slice(0, i)); }}>
                  {tx(n.q, lang)} <span className="font-semibold text-fg2">→ {p.choice}</span>
                </button>
              </li>
            );
          })}
        </ol>
      )}

      {!node ? <div className="mt-3 text-bad">Missing node: {cur}</div> : isResult ? (
        <div className="gc-fade mt-4 rounded-lg border border-ok/30 bg-oksoft/60 p-4">
          <Eyebrow className="text-ok">{lang === 'zh' ? '建議' : 'Recommendation'}</Eyebrow>
          <div className="mt-1 text-[17px] font-semibold text-fg">{tx((node as TreeResult).result, lang)}</div>
          <div className="mt-2 text-[13.5px] leading-[1.7]"><RT text={(node as TreeResult).why} /></div>
          {(node as TreeResult).caveat && (
            <div className="mt-3 rounded-md bg-warnsoft px-3 py-2 text-[13px] leading-[1.65] text-fg2">
              <span className="font-semibold text-warn">{lang === 'zh' ? '留意：' : 'Caveat: '}</span>
              <RT text={(node as TreeResult).caveat} className="inline [&>p]:inline" />
            </div>
          )}
        </div>
      ) : (
        <div key={cur} className="gc-fade mt-4">
          <div className="text-[15px] font-medium text-fg">{tx((node as TreeQuestion).q, lang)}</div>
          {(node as TreeQuestion).help && <div className="mt-1.5 text-[13px] leading-[1.65] text-fg3"><RT text={(node as TreeQuestion).help} /></div>}
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {(node as TreeQuestion).options.map((o, i) => (
              <button key={i} type="button" onClick={() => { setPath([...path, { node: cur, choice: tx(o.label, lang) }]); setCur(o.next); }}
                className="flex items-center justify-between gap-2 rounded-lg border border-rule px-3.5 py-2.5 text-left text-[13.5px] leading-[1.5] font-medium text-fg transition-colors hover:border-brand hover:bg-brandsoft/40">
                <span>{tx(o.label, lang)}</span><ChevronRight className="h-4 w-4 shrink-0 text-fg4" />
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-4 border-t border-rule2 pt-3">
        <Eyebrow>{lang === 'zh' ? '呢棵樹嘅所有結果' : 'All outcomes of this tree'}</Eyebrow>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {outcomes.map(([id, o]) => (
            <span key={id} className={cx('rounded-md border px-2 py-1 text-[12px]', id === cur ? 'border-ok/40 bg-oksoft font-semibold text-ok' : 'border-rule2 text-fg3')}>{tx(o.result, lang)}</span>
          ))}
        </div>
      </div>
    </Panel>
  );
}

/* ---------------- branching scenario ---------------- */

export function ScenarioView({ s }: { s: Scenario }) {
  const lang = useLang();
  const [picks, setPicks] = useState<number[]>([]);
  const step = picks.length;
  const finished = step >= s.steps.length;
  const score = picks.reduce((a, p, i) => a + s.steps[i].options[p].score, 0);
  const max = s.steps.length * 2;
  return (
    <Panel>
      <div className="flex items-start justify-between gap-3">
        <div>
          <Eyebrow>{lang === 'zh' ? '情境演練' : 'Scenario exercise'}</Eyebrow>
          <div className="mt-1 text-[16px] font-semibold text-fg">{tx(s.title, lang)}</div>
        </div>
        {picks.length > 0 && <Button size="sm" variant="ghost" onClick={() => setPicks([])}><RotateCcw className="h-3.5 w-3.5" />{lang === 'zh' ? '重做' : 'Restart'}</Button>}
      </div>
      <div className="mt-3 grid gap-4 lg:grid-cols-[1fr_260px]">
        <div className="text-[14px] leading-[1.75]"><RT text={s.context} /></div>
        {s.facts && (
          <dl className="h-fit rounded-lg bg-panel p-3 text-[12.5px]">
            {s.facts.map((f, i) => (
              <div key={i} className={cx('flex justify-between gap-3 py-1.5', i > 0 && 'border-t border-rule2')}>
                <dt className="text-fg3">{tx(f.k, lang)}</dt><dd className="text-right font-medium text-fg">{tx(f.v, lang)}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      <div className="mt-5 space-y-5">
        {s.steps.slice(0, Math.min(step + 1, s.steps.length)).map((st, si) => {
          const pick = picks[si];
          const answered = pick !== undefined;
          return (
            <div key={si} className="gc-fade border-t border-rule2 pt-4">
              <div className="flex gap-2.5">
                <span className="gc-num flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-[12px] font-semibold text-onbrand">{si + 1}</span>
                <div className="text-[14.5px] leading-[1.65] font-medium text-fg"><RT text={st.prompt} /></div>
              </div>
              <div className="mt-3 grid gap-2 pl-[34px]">
                {st.options.map((o, oi) => (
                  <div key={oi}>
                    <button type="button" disabled={answered} onClick={() => setPicks([...picks, oi])}
                      className={cx('w-full rounded-lg border px-3.5 py-2.5 text-left text-[13.5px] leading-[1.55] transition-colors',
                        !answered && 'border-rule text-fg hover:border-brand hover:bg-brandsoft/40',
                        answered && pick === oi && (o.score === 2 ? 'border-ok/40 bg-oksoft text-fg' : o.score === 1 ? 'border-warn/40 bg-warnsoft text-fg' : 'border-bad/40 bg-badsoft text-fg'),
                        answered && pick !== oi && 'border-rule2 text-fg3')}>
                      {tx(o.label, lang)}
                    </button>
                    {answered && (pick === oi || o.score === 2) && (
                      <div className="gc-fade mt-1.5 mb-1 rounded-md bg-panel px-3.5 py-2.5 text-[13px] leading-[1.7]">
                        <span className={cx('mr-1.5 text-[11.5px] font-semibold', o.score === 2 ? 'text-ok' : o.score === 1 ? 'text-warn' : 'text-bad')}>
                          {o.score === 2 ? (lang === 'zh' ? '最佳選擇' : 'Best choice') : o.score === 1 ? (lang === 'zh' ? '可以，但有更好' : 'Defensible, not best') : (lang === 'zh' ? '風險大' : 'Risky')}
                          {pick === oi ? (lang === 'zh' ? '（你揀嘅）' : ' (your pick)') : ''}
                        </span>
                        <RT text={o.feedback} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {finished && (
        <div className="gc-fade mt-5 rounded-lg border border-brand/30 bg-brandsoft/50 p-4">
          <div className="flex items-baseline justify-between gap-3">
            <Eyebrow className="text-brand">{lang === 'zh' ? '總結' : 'Debrief'}</Eyebrow>
            <span className="gc-num text-[13px] font-semibold text-fg">{lang === 'zh' ? '判斷分' : 'Judgement score'} {score}/{max}</span>
          </div>
          <div className="mt-2 text-[14px] leading-[1.75]"><RT text={s.debrief} /></div>
        </div>
      )}
    </Panel>
  );
}

/* ---------------- interview question ---------------- */

const CAT: Record<InterviewQ['cat'], { zh: string; en: string }> = {
  tech: { zh: '技術 architecture', en: 'Architecture' }, product: { zh: '產品選型', en: 'Product selection' }, partner: { zh: 'Partner 策略', en: 'Partner strategy' },
  competitive: { zh: '競爭', en: 'Competitive' }, commercial: { zh: '商業判斷', en: 'Commercial judgement' }, leadership: { zh: '領導與溝通', en: 'Leadership' }, case: { zh: '案例', en: 'Case' },
};
export const INTERVIEW_CATS = CAT;

export function InterviewCard({ q, n }: { q: InterviewQ; n?: number }) {
  const lang = useLang();
  const [tab, setTab] = useState<'think' | 'strong' | 'weak' | 'follow'>('think');
  const [open, setOpen] = useState(false);
  const [showZh, setShowZh] = useState(false);
  return (
    <div id={q.id} className="scroll-mt-24 rounded-xl border border-rule bg-canvas">
      <div className="flex items-start gap-3 p-4">
        <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="min-w-0 flex-1 text-left">
          <div className="flex flex-wrap items-center gap-2">
            {n != null && <span className="gc-num text-[12px] font-semibold text-fg4">Q{n}</span>}
            <span className="rounded bg-well px-1.5 py-0.5 text-[11px] font-semibold text-fg3">{CAT[q.cat][lang]}</span>
          </div>
          <div lang="en" className="mt-1.5 text-[15px] leading-[1.5] font-semibold text-fg">{q.q.en}</div>
          <div className="mt-1 text-[13.5px] leading-[1.6] text-fg3">{q.q.zh}</div>
        </button>
        <div className="flex shrink-0 items-center gap-1">
          <BookmarkButton id={`iq:${q.id}`} title={q.q.en} href={`/gcp/interview/questions/#${q.id}`} />
        </div>
      </div>
      {!open ? (
        <button type="button" onClick={() => setOpen(true)} className="w-full border-t border-rule2 px-4 py-2 text-left text-[12.5px] font-medium text-brand hover:bg-panel">
          {lang === 'zh' ? '自己諗咗先，再撳開睇點 inference 同示範答案 →' : 'Think first, then open the reasoning and model answers →'}
        </button>
      ) : (
        <div className="gc-fade border-t border-rule2 p-4">
          <div className="rounded-lg bg-panel px-3.5 py-3 text-[13.5px] leading-[1.7]">
            <Eyebrow>{lang === 'zh' ? '面試官其實想知' : 'What the interviewer is assessing'}</Eyebrow>
            <RT text={q.assessing} className="mt-1" />
          </div>
          <Segmented className="mt-3.5" size="sm" value={tab} onChange={setTab} options={[
            { value: 'think', label: lang === 'zh' ? '點樣 inference' : 'How to reason' },
            { value: 'strong', label: lang === 'zh' ? '強答案' : 'Strong answer' },
            { value: 'weak', label: lang === 'zh' ? '弱答案' : 'Weak answer' },
            { value: 'follow', label: lang === 'zh' ? '追問' : 'Follow-ups' },
          ]} />
          <div key={tab} className="gc-fade mt-3 text-[14px] leading-[1.75]">
            {tab === 'think' && <RT text={q.framework} />}
            {tab === 'strong' && (
              <div>
                <p lang="en" className="whitespace-pre-line text-fg">{q.strong.en}</p>
                {q.strong.zh && (
                  <>
                    <button type="button" onClick={() => setShowZh((v) => !v)} className="mt-2 text-[12.5px] font-medium text-brand hover:underline">{showZh ? '收起中文' : '中文對照'}</button>
                    {showZh && <p className="gc-fade mt-1.5 whitespace-pre-line text-fg2">{q.strong.zh}</p>}
                  </>
                )}
              </div>
            )}
            {tab === 'weak' && (
              <div>
                <p lang="en" className="whitespace-pre-line rounded-lg border border-bad/25 bg-badsoft/50 px-3.5 py-2.5 text-fg2">{q.weak.en}</p>
                <div className="mt-2.5"><Eyebrow className="text-bad">{lang === 'zh' ? '點解弱' : 'Why it is weak'}</Eyebrow><RT text={q.weak.why} className="mt-1" /></div>
              </div>
            )}
            {tab === 'follow' && <ul className="list-disc space-y-1.5 pl-5">{q.followups.map((f, i) => <li key={i}>{tx(f, lang)}</li>)}</ul>}
          </div>
          <div className="mt-4 flex justify-end"><LearnedToggle id={`iq:${q.id}`} /></div>
        </div>
      )}
    </div>
  );
}
