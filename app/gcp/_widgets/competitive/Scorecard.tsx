'use client';

import React, { useMemo, useState } from 'react';
import { ChevronDown, Minus, Plus, RotateCcw } from 'lucide-react';
import { useLang } from '@/lib/gcp/store';
import { Button, Eyebrow, Panel, SimBadge, cx } from '../../_components/ui';
import { CRITERIA, PLATS, PRESETS, type PlatId } from './data';

type Weights = Record<string, number>;
type Scores = Record<string, Record<PlatId, number>>;

const baseScores = (): Scores => Object.fromEntries(CRITERIA.map((c) => [c.id, { ...c.scores }]));
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** Weighted comparison of five data platforms. A thinking tool: the default
 *  scores are the author's illustrative judgement and every one is editable. */
export function Scorecard() {
  const lang = useLang();
  const zh = lang === 'zh';
  const [w, setW] = useState<Weights>(PRESETS[0].w);
  const [scores, setScores] = useState<Scores>(baseScores);
  const [open, setOpen] = useState<string | null>('ms');

  const totalW = CRITERIA.reduce((a, c) => a + (w[c.id] ?? 0), 0);
  const ranking = useMemo(() => PLATS.map((p) => {
    const sum = CRITERIA.reduce((a, c) => a + (w[c.id] ?? 0) * scores[c.id][p.id], 0);
    return { ...p, value: totalW > 0 ? sum / totalW : 0 };
  }).sort((a, b) => b.value - a.value), [w, scores, totalW]);
  const edited = CRITERIA.some((c) => PLATS.some((p) => scores[c.id][p.id] !== c.scores[p.id]));
  const presetId = PRESETS.find((p) => CRITERIA.every((c) => p.w[c.id] === w[c.id]))?.id;
  const top = ranking[0]; const second = ranking[1];
  const tie = totalW > 0 && Math.abs(top.value - second.value) < 0.15;

  const bump = (cid: string, pid: PlatId, d: number) =>
    setScores((s) => ({ ...s, [cid]: { ...s[cid], [pid]: clamp(s[cid][pid] + d, 1, 5) } }));

  return (
    <Panel>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SimBadge>{zh ? '思考工具 · 分數係示意判斷，唔係裁決' : 'Thinking tool · scores are illustrative judgement, not a verdict'}</SimBadge>
        <Button size="sm" variant="ghost" onClick={() => { setW(PRESETS[0].w); setScores(baseScores()); }}><RotateCcw className="h-3.5 w-3.5" />{zh ? '重設' : 'Reset'}</Button>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <span className="text-[12px] text-fg3">{zh ? '客人類型：' : 'Customer profile:'}</span>
        {PRESETS.map((p) => (
          <button key={p.id} type="button" aria-pressed={presetId === p.id} onClick={() => setW(p.w)}
            className={cx('rounded-full border px-2.5 py-1 text-[12px] font-medium transition-colors', presetId === p.id ? 'border-brand/40 bg-brandsoft text-brand' : 'border-rule text-fg3 hover:text-fg')}>
            {p.name[lang]}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-5 lg:grid-cols-[1fr_300px]">
        {/* criteria */}
        <div className="min-w-0 space-y-1.5">
          <Eyebrow>{zh ? 'Procurement 準則同權重（0 = 唔關事，5 = 決定性）' : 'Buying criteria and weights (0 = irrelevant, 5 = decisive)'}</Eyebrow>
          {CRITERIA.map((c) => {
            const isOpen = open === c.id;
            return (
              <div key={c.id} className="rounded-lg border border-rule2">
                <div className="flex items-center gap-3 px-3 py-2">
                  <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : c.id)} className="flex min-w-0 flex-1 items-center gap-1.5 text-left">
                    <ChevronDown className={cx('h-4 w-4 shrink-0 text-fg3 transition-transform', isOpen && 'rotate-180')} />
                    <span className="min-w-0">
                      <span className="block text-[13px] font-semibold text-fg">{c.name[lang]}</span>
                      <span className="block truncate text-[11.5px] text-fg3">{c.ask[lang]}</span>
                    </span>
                  </button>
                  <input type="range" min={0} max={5} step={1} value={w[c.id] ?? 0} aria-label={`${c.name[lang]} ${zh ? '權重' : 'weight'}`}
                    onChange={(e) => setW({ ...w, [c.id]: Number(e.target.value) })}
                    className="h-1.5 w-[84px] shrink-0 cursor-pointer appearance-none rounded-full bg-rule accent-[var(--color-brand)] sm:w-[120px]" />
                  <span className="gc-num w-4 shrink-0 text-right text-[13px] font-semibold text-fg">{w[c.id] ?? 0}</span>
                </div>
                {isOpen && (
                  <div className="gc-fade space-y-2 border-t border-rule2 px-3 py-2.5">
                    {PLATS.map((p) => {
                      const s = scores[c.id][p.id]; const changed = s !== c.scores[p.id];
                      return (
                        <div key={p.id} className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-0.5">
                          <div className="text-[12.5px] font-semibold text-fg">{p.name}{changed && <span className="ml-1.5 rounded bg-warnsoft px-1 text-[10px] font-semibold text-warn">{zh ? `你改咗（原本 ${c.scores[p.id]}）` : `edited (was ${c.scores[p.id]})`}</span>}</div>
                          <div className="row-span-2 flex items-center gap-1 self-start">
                            <button type="button" aria-label="-1" disabled={s <= 1} onClick={() => bump(c.id, p.id, -1)} className="flex h-6 w-6 items-center justify-center rounded border border-rule text-fg3 hover:bg-well disabled:opacity-40"><Minus className="h-3 w-3" /></button>
                            <span className="gc-num w-5 text-center text-[13.5px] font-semibold text-fg">{s}</span>
                            <button type="button" aria-label="+1" disabled={s >= 5} onClick={() => bump(c.id, p.id, 1)} className="flex h-6 w-6 items-center justify-center rounded border border-rule text-fg3 hover:bg-well disabled:opacity-40"><Plus className="h-3 w-3" /></button>
                          </div>
                          <div className="text-[12px] leading-[1.55] text-fg3">{c.why[p.id][lang]}</div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* ranking */}
        <div>
          <Eyebrow>{zh ? '加權排名（1–5）' : 'Weighted ranking (1–5)'}</Eyebrow>
          {totalW === 0 ? (
            <p className="mt-2 rounded-lg bg-warnsoft px-3 py-2 text-[12.5px] text-fg2">{zh ? '所有權重都係 0：無準則就無排名。' : 'Every weight is 0: no criteria, no ranking.'}</p>
          ) : (
            <ol className="mt-2 space-y-2.5">
              {ranking.map((p, i) => (
                <li key={p.id}>
                  <div className="flex items-baseline justify-between gap-2 text-[12.5px]">
                    <span className={cx('font-semibold', i === 0 ? 'text-fg' : 'text-fg2')}>{i + 1}. {p.name}</span>
                    <span className="gc-num font-semibold text-fg">{p.value.toFixed(2)}</span>
                  </div>
                  <div className="mt-1 h-2.5 rounded-full bg-well" role="img" aria-label={`${p.name} ${p.value.toFixed(2)} / 5`}>
                    <div className="h-full rounded-full" style={{ width: `${(p.value / 5) * 100}%`, background: 'var(--color-s1)', opacity: i === 0 ? 1 : 0.55 }} />
                  </div>
                </li>
              ))}
            </ol>
          )}
          {totalW > 0 && (
            <p className="mt-3 rounded-lg bg-panel px-3 py-2 text-[12.5px] leading-[1.6] text-fg2">
              {tie
                ? (zh ? `${top.name} 同 ${second.name} 相差少過 0.15：呢個差距細過分數本身嘅誤差，唔好當有贏家。去問客人邊條準則先係真正決定性。` : `${top.name} and ${second.name} are within 0.15: smaller than the error in the scores themselves, so there is no winner here. Ask the customer which criterion is truly decisive.`)
                : (zh ? `呢個權重下面 ${top.name} 領先 ${(top.value - second.value).toFixed(2)} 分。試下改一條你唔同意嘅分數，睇排名穩唔穩。` : `With these weights ${top.name} leads by ${(top.value - second.value).toFixed(2)}. Change one score you disagree with and see whether the ranking holds.`)}
              {edited && (zh ? ' 你已經改過預設分數。' : ' You have edited the default scores.')}
            </p>
          )}
          <p className="mt-2.5 text-[11.5px] leading-[1.6] text-fg3">
            {zh ? '公式：platform 得分 = Σ(權重 × 分數) ÷ Σ權重。分數 1–5 係作者嘅示意判斷，每一個都可以撳開準則去改。真實 deal 入面，邊條準則有份、權重幾多，係客人講，唔係你講。' : 'Formula: platform score = Σ(weight × score) ÷ Σ weights. The 1–5 scores are the author’s illustrative judgement; open a criterion to change any of them. In a real deal the customer, not you, decides which criteria count and how much.'}
          </p>
        </div>
      </div>
    </Panel>
  );
}
