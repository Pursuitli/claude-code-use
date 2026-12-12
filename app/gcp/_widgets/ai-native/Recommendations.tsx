'use client';

import React, { useMemo, useState } from 'react';
import { AlertTriangle, Bot, CheckCircle2, ChevronRight, Circle, RotateCcw, XCircle } from 'lucide-react';
import { Button, Disclosure, SimBadge, cx } from '../../_components/ui';
import { useL } from './kit';
import { CONFIDENCE_RULE, buildRecs, type CheckKind, type Verdict } from './recs';

const KIND: Record<CheckKind, { zh: string; en: string }> = {
  definition: { zh: '1 · 定義同時間窗', en: '1 · Definition and window' },
  denominator: { zh: '2 · 分母同樣本', en: '2 · Denominator and sample' },
  confounder: { zh: '3 · 第二個解釋', en: '3 · Confounder' },
  reconcile: { zh: '4 · 對數同問人', en: '4 · Reconcile: one source, one human' },
  cost: { zh: '5 · 錯咗嘅代價同可逆性', en: '5 · Cost if wrong and reversibility' },
};
const VERDICT: Record<Verdict, { zh: string; en: string; cls: string }> = {
  act: { zh: '照做', en: 'Act', cls: 'bg-oksoft text-ok border-ok/30' },
  small: { zh: '細步試', en: 'Act small', cls: 'bg-warnsoft text-warn border-warn/30' },
  no: { zh: '唔好做', en: 'Do not act', cls: 'bg-badsoft text-bad border-bad/30' },
};
const FLAG = {
  ok: { Icon: CheckCircle2, zh: '企得住', en: 'Holds', cls: 'text-ok bg-oksoft' },
  caution: { Icon: AlertTriangle, zh: '有保留', en: 'Caution', cls: 'text-warn bg-warnsoft' },
  fail: { Icon: XCircle, zh: '企唔住', en: 'Fails', cls: 'text-bad bg-badsoft' },
} as const;

interface Progress { opened: CheckKind[]; pick?: Verdict }

export function Recommendations({ embedded = false }: { embedded?: boolean }) {
  const L = useL();
  const recs = useMemo(() => buildRecs(), []);
  const [sel, setSel] = useState(recs[0].id);
  const [prog, setProg] = useState<Record<string, Progress>>({});
  const rec = recs.find((r) => r.id === sel)!;
  const p = prog[rec.id] ?? { opened: [] };
  const allOpen = p.opened.length === rec.checks.length;
  const done = recs.filter((r) => prog[r.id]?.pick).length;
  const matched = recs.filter((r) => prog[r.id]?.pick === r.verdict).length;
  const openCheck = (k: CheckKind) => setProg((s) => ({ ...s, [rec.id]: { ...p, opened: p.opened.includes(k) ? p.opened : [...p.opened, k] } }));

  return (
    <div className={cx(!embedded && 'rounded-xl border border-rule bg-canvas p-3.5 sm:p-4')}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-[15px] font-semibold text-fg"><Bot className="h-4 w-4 text-fg3" />{L('AI 建議：行動之前先驗證', 'AI recommendations: validate before acting')}</div>
        <SimBadge>{L('模擬 agent 輸出 · 冇 call 任何 model', 'Simulated agent output · no model is called')}</SimBadge>
      </div>
      <p className="mt-1.5 max-w-[80ch] text-[12.5px] leading-[1.65] text-fg3">
        {L('以下五個建議係用寫死嘅規則喺同一份虛構 data （全部市場、六季）上面計出嚟，每個都寫明用咗邊條規則。你嘅工作：逐項做五個檢查，然後自己落判斷，再睇答案。',
          'The five recommendations below are computed by fixed rules over the same fictional dataset (all markets, six quarters), and each one states the rule that produced it. Your job: work through the five checks, commit to a verdict, then see the answer.')}
      </p>

      <div className="mt-3 grid gap-3 lg:grid-cols-[250px_minmax(0,1fr)]">
        <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
          {recs.map((r, i) => {
            const pr = prog[r.id]; const on = r.id === sel;
            return (
              <button key={r.id} type="button" onClick={() => setSel(r.id)} aria-pressed={on}
                className={cx('min-w-[210px] shrink-0 rounded-lg border px-3 py-2.5 text-left transition-colors lg:min-w-0', on ? 'border-brand bg-brandsoft/50' : 'border-rule hover:bg-panel')}>
                <div className="flex items-center justify-between gap-2 text-[11px] text-fg3">
                  <span className="gc-num font-semibold">#{i + 1} · {L('自稱信心', 'stated confidence')} {r.confidence.toFixed(2)}</span>
                  {pr?.pick ? <span className={cx('rounded-full border px-1.5 py-px text-[10.5px] font-semibold', VERDICT[r.verdict].cls)}>{L(VERDICT[r.verdict])}</span>
                    : <span className="gc-num">{pr?.opened.length ?? 0}/5</span>}
                </div>
                <div className="mt-1 text-[13px] leading-snug font-semibold text-fg">{L(r.title)}</div>
              </button>
            );
          })}
          <div className="hidden text-[11.5px] leading-snug text-fg3 lg:block">
            {L(`已判斷 ${done}/5，同答案一致 ${matched} 個。`, `Verdicts given ${done}/5, matching the answer ${matched}.`)}
            {done > 0 && <Button size="sm" variant="ghost" className="mt-1" onClick={() => setProg({})}><RotateCcw className="h-3 w-3" />{L('重新開始', 'Start over')}</Button>}
          </div>
        </div>

        <div key={rec.id} className="gc-fade min-w-0 space-y-3">
          <div className="rounded-lg border border-rule2 bg-panel p-3.5">
            <div className="text-[11px] font-semibold tracking-[0.08em] text-fg3 uppercase">{L('Agent 嘅主張', 'The agent\'s claim')}</div>
            <p className="mt-1 text-[14px] leading-[1.7] text-fg">{L(rec.claim)}</p>
            <div className="mt-2.5 text-[11px] font-semibold tracking-[0.08em] text-fg3 uppercase">{L('佢引用嘅證據', 'Evidence it cites')}</div>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-[13px] leading-[1.65] text-fg2">{rec.evidence.map((e, i) => <li key={i}>{L(e)}</li>)}</ul>
            <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[12.5px] text-fg2">
              <span className="font-semibold text-fg">{L('自稱信心', 'Stated confidence')}</span>
              <span className="h-1.5 w-28 overflow-hidden rounded-full bg-rule"><span className="block h-full rounded-full bg-fg3" style={{ width: `${rec.confidence * 100}%` }} /></span>
              <span className="gc-num font-semibold text-fg">{rec.confidence.toFixed(2)}</span>
            </div>
          </div>
          <Disclosure summary={L('呢個建議點樣生成（規則）', 'How this recommendation was generated (the rule)')}>
            <p className="text-[13px] leading-[1.7] text-fg2">{L(rec.rule)}</p>
            <p className="mt-2 text-[13px] leading-[1.7] text-fg3">{L(CONFIDENCE_RULE)}</p>
          </Disclosure>

          <div>
            <div className="mb-1.5 text-[13px] font-semibold text-fg">{L('行動前檢查清單', 'Validate-before-acting checklist')} <span className="gc-num font-normal text-fg3">{p.opened.length}/5</span></div>
            <div className="space-y-1.5">
              {rec.checks.map((c) => {
                const open = p.opened.includes(c.kind); const F = FLAG[c.flag];
                return (
                  <div key={c.kind} className={cx('rounded-lg border', open ? 'border-rule' : 'border-rule2')}>
                    <button type="button" onClick={() => openCheck(c.kind)} aria-expanded={open}
                      className="flex w-full items-start gap-2.5 px-3 py-2.5 text-left hover:bg-panel">
                      {open ? <F.Icon className={cx('mt-0.5 h-4 w-4 shrink-0', F.cls.split(' ')[0])} /> : <Circle className="mt-0.5 h-4 w-4 shrink-0 text-fg4" />}
                      <span className="min-w-0 flex-1">
                        <span className="block text-[11px] font-semibold text-fg3">{L(KIND[c.kind])}</span>
                        <span className="block text-[13.5px] leading-snug font-medium text-fg">{L(c.q)}</span>
                      </span>
                      {open ? <span className={cx('shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold', F.cls)}>{L(F)}</span> : <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-fg4" />}
                    </button>
                    {open && <div className="gc-fade border-t border-rule2 px-3 py-2.5 pl-[38px] text-[13px] leading-[1.7] text-fg2"><span className="mr-1.5 text-[11px] font-semibold text-fg3">{L('Data 顯示：', 'What the data shows:')}</span>{L(c.finding)}</div>}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-lg border border-rule p-3.5">
            <div className="text-[13px] font-semibold text-fg">{L('你嘅判斷', 'Your verdict')}</div>
            {!allOpen && <p className="mt-1 text-[12.5px] text-fg3">{L(`做晒五個檢查先可以落判斷（仲差 ${5 - p.opened.length} 個）。`, `Open all five checks before you commit (${5 - p.opened.length} to go).`)}</p>}
            <div className="mt-2 flex flex-wrap gap-2">
              {(Object.keys(VERDICT) as Verdict[]).map((v) => (
                <button key={v} type="button" disabled={!allOpen || !!p.pick} onClick={() => setProg((s) => ({ ...s, [rec.id]: { ...p, pick: v } }))} aria-pressed={p.pick === v}
                  className={cx('h-9 rounded-lg border px-3.5 text-[13px] font-semibold transition-colors disabled:opacity-50',
                    p.pick === v ? VERDICT[v].cls : 'border-rule text-fg hover:border-brand hover:bg-brandsoft/40 disabled:hover:border-rule disabled:hover:bg-transparent')}>
                  {L(VERDICT[v])}
                </button>
              ))}
            </div>
            {p.pick && (
              <div className="gc-fade mt-3 space-y-2 text-[13.5px] leading-[1.7]">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-fg3">{L('審慎分析員嘅結論：', 'A careful analyst concludes:')}</span>
                  <span className={cx('rounded-full border px-2.5 py-0.5 text-[12px] font-semibold', VERDICT[rec.verdict].cls)}>{L(VERDICT[rec.verdict])}</span>
                  <span className={cx('text-[12px] font-semibold', p.pick === rec.verdict ? 'text-ok' : 'text-bad')}>{p.pick === rec.verdict ? L('同你一致', 'Matches yours') : L('同你唔同', 'Differs from yours')}</span>
                </div>
                <p className="text-fg2">{L(rec.reason)}</p>
                <p className="text-fg2">{L(rec.next)}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
