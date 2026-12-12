'use client';

import React, { useEffect, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Pause, Play, RotateCcw, X } from 'lucide-react';
import { useLang } from '@/lib/gcp/store';
import { Button, Eyebrow, Panel, RT, SimBadge, cx } from '../../_components/ui';
import { KIND_VAR } from '../../_components/Flow';
import { JEDGES, JNODES, OWNER_NAME, STEPS, TXN, type Owner, type Rec } from './journey-data';

/* ---------- diagram geometry ---------- */
const W = 1040; const NW = 148; const NH = 52; const PAD = 12;
const GAP = (W - PAD * 2 - 6 * NW) / 5; const ROW_Y = [14, 120]; const LANE_Y = 190; const H = 204;
const box = (id: string) => { const n = JNODES.find((x) => x.id === id)!; return { x: PAD + n.col * (NW + GAP), y: ROW_Y[n.row], n }; };

function edgePath(from: string, to: string) {
  const a = box(from); const b = box(to);
  if (a.n.col === b.n.col) {
    const down = b.y > a.y; const x = a.x + NW / 2;
    return `M${x} ${down ? a.y + NH : a.y} L${x} ${down ? b.y - 3 : b.y + NH + 3}`;
  }
  if (a.n.row === b.n.row && Math.abs(a.n.col - b.n.col) === 1) {
    const fwd = b.x > a.x; const y = a.y + NH / 2;
    return `M${fwd ? a.x + NW : a.x} ${y} L${fwd ? b.x - 3 : b.x + NW + 3} ${y}`;
  }
  const xa = a.x + NW / 2; const xb = b.x + NW / 2; const r = 8; const s = xb < xa ? -1 : 1;
  return `M${xa} ${a.y + NH} L${xa} ${LANE_Y - r} Q${xa} ${LANE_Y} ${xa + s * r} ${LANE_Y} L${xb - s * r} ${LANE_Y} Q${xb} ${LANE_Y} ${xb} ${LANE_Y - r} L${xb} ${b.y + NH + 3}`;
}
const stepOf = (id: string) => STEPS.findIndex((s) => s.nodes.includes(id));
const edgeStep = (f: string, t: string) => STEPS.findIndex((s) => s.edges.some(([a, b]) => a === f && b === t));

function useReducedMotion() {
  const [r, setR] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setR(mq.matches); on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return r;
}

type Decision = 'approved' | 'rejected' | null;

function Diagram({ step, decision, reduced }: { step: number; decision: Decision; reduced: boolean }) {
  const lang = useLang();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={lang === 'zh' ? '一筆付款嘅旅程' : 'Journey of one payment'} style={{ minWidth: 980, width: '100%', display: 'block' }}>
      <defs>
        {(['fg4', 'fg2', 'brand'] as const).map((c) => (
          <marker key={c} id={`pj-arrow-${c}`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M0 0.8 L7 4 L0 7.2 Z" fill={`var(--color-${c})`} />
          </marker>
        ))}
      </defs>
      {JEDGES.map(([f, t]) => {
        const closing = f === 'human' && t === 'api';
        const es = closing ? (decision === 'approved' ? step : 99) : edgeStep(f, t);
        const state = es === step ? 'active' : es < step ? 'done' : 'future';
        const d = edgePath(f, t);
        const c = state === 'active' ? 'brand' : state === 'done' ? 'fg2' : 'fg4';
        return (
          <g key={`${f}-${t}`} opacity={state === 'future' ? 0.55 : 1}>
            <path d={d} fill="none" stroke={`var(--color-${c})`} strokeWidth={state === 'active' ? 2.2 : 1.3} strokeDasharray={state === 'future' ? '3 4' : undefined} markerEnd={`url(#pj-arrow-${c})`} />
            {state === 'active' && !reduced && (
              <circle key={`${step}-${decision}`} r={4.5} fill="var(--color-brand)"><animateMotion dur="1.6s" repeatCount="indefinite" path={d} /></circle>
            )}
          </g>
        );
      })}
      {JNODES.map((n) => {
        const { x, y } = box(n.id);
        const s = stepOf(n.id);
        const active = s === step; const future = s > step;
        const c = KIND_VAR[n.kind];
        return (
          <g key={n.id} transform={`translate(${x} ${y})`} opacity={future ? 0.5 : 1}>
            <rect width={NW} height={NH} rx={8} fill={active ? 'var(--color-brandsoft)' : 'var(--color-canvas)'} stroke={active ? 'var(--color-brand)' : 'var(--color-rule)'} strokeWidth={active ? 2.2 : 1} />
            <rect x={0} y={8} width={4} height={NH - 16} rx={2} fill={c} />
            <text x={13} y={22} fontSize={12} fontWeight={600} fill="var(--color-fg)">{n.label}</text>
            <text x={13} y={38} fontSize={10.4} fill="var(--color-fg3)">{n.sub[lang]}</text>
            <circle cx={2} cy={2} r={9} fill={active ? 'var(--color-brand)' : 'var(--color-well)'} stroke="var(--color-canvas)" strokeWidth={1.5} />
            <text x={2} y={5.6} textAnchor="middle" fontSize={10} fontWeight={700} fill={active ? 'var(--color-onbrand)' : 'var(--color-fg3)'}>{s + 1}</text>
          </g>
        );
      })}
    </svg>
  );
}

/* ---------- log-scale latency timeline ---------- */
const T_MAX = 3.6e6; // one hour in ms
const pct = (ms: number) => (Math.log10(Math.max(ms, 1)) / Math.log10(T_MAX)) * 100;
const TICKS: [number, string, boolean][] = [[1, '1 ms', true], [10, '10 ms', false], [100, '100 ms', true], [1e3, '1 s', false], [1e4, '10 s', true], [6e4, '1 min', false], [6e5, '10 min', true], [T_MAX, '1 h', false]];

function Timeline({ step, onPick }: { step: number; onPick: (i: number) => void }) {
  const lang = useLang();
  const zh = lang === 'zh';
  const zones: [number, number, string, string][] = [
    [1, 300, zh ? '同步：顧客等緊' : 'Sync: shopper waits', 'bg-brandsoft'],
    [300, 1e4, zh ? '近 real-time：秒級' : 'Seconds', 'bg-well'],
    [1e4, T_MAX, zh ? 'Batch 同人手：分鐘級' : 'Minutes: batch, human', 'bg-panel'],
  ];
  // Several steps finish within the same second, so markers are spread over three rows by time rank.
  const rank = STEPS.map((_, i) => i).sort((x, y) => STEPS[x].tMs - STEPS[y].tMs);
  return (
    <div>
      <div className="relative h-[104px]">
        {zones.map(([a, b, label, cls]) => (
          <div key={label} className={cx('absolute top-0 bottom-[18px] overflow-hidden border-r border-rule px-1.5 pt-0.5 text-[10.5px] font-medium whitespace-nowrap text-fg3', cls)}
            style={{ left: `${pct(a)}%`, width: `${pct(b) - pct(a)}%` }}>{label}</div>
        ))}
        {STEPS.map((s, i) => (
          <button key={i} type="button" onClick={() => onPick(i)} title={`${i + 1}. ${s.title[lang]} · ${s.tplus[lang]}`}
            aria-label={`${zh ? '第 ' : 'Step '}${i + 1}${zh ? ' 步' : ''}: ${s.tplus[lang]}`}
            className={cx('gc-num absolute flex h-[19px] w-[19px] -translate-x-1/2 items-center justify-center rounded-full border text-[10.5px] font-bold',
              i === step ? 'z-10 scale-125 border-brand bg-brand text-onbrand' : i < step ? 'border-fg3 bg-canvas text-fg2' : 'border-rule bg-canvas text-fg4')}
            style={{ left: `${Math.min(98, Math.max(2, pct(s.tMs)))}%`, top: 20 + (rank.indexOf(i) % 3) * 21 }}>{i + 1}</button>
        ))}
        {TICKS.map(([ms, label, always]) => (
          <span key={ms} className={cx('gc-num absolute bottom-0 -translate-x-1/2 text-[10.5px] text-fg4', !always && 'hidden sm:inline')}
            style={{ left: `${Math.min(97, Math.max(3, pct(ms)))}%` }}>{label}</span>
        ))}
      </div>
      <p className="mt-1.5 text-[11.5px] leading-[1.55] text-fg3">
        {zh ? '對數時間軸：位置 = log₁₀(毫秒) ÷ log₁₀(3,600,000)。留意步驟編號唔等於時間先後：第 7 步（評分）比第 5、6 步更早完成，因為佢係由 streaming 分支出嚟，唔等 data warehouse。'
          : 'Log time axis: position = log₁₀(milliseconds) ÷ log₁₀(3,600,000). Step numbers are not time order: step 7 (scoring) finishes before steps 5 and 6 because it branches off the stream and does not wait for the warehouse.'}
      </p>
    </div>
  );
}

/* ---------- record view: the shape visibly changes ---------- */
function RecordView({ rec }: { rec: Rec }) {
  const lang = useLang();
  const isNew = lang === 'zh' ? '新' : 'new';
  return (
    <div className="overflow-hidden rounded-lg border border-rule2">
      <div className="flex items-center justify-between gap-2 border-b border-rule2 bg-panel px-3 py-1.5">
        <span className="gc-mono truncate text-[11.5px] font-semibold text-fg">{rec.name}</span>
        <span className="shrink-0 rounded bg-well px-1.5 py-px text-[10.5px] font-semibold text-fg3">{rec.shape === 'json' ? 'JSON' : (lang === 'zh' ? '表格行' : 'table row')}</span>
      </div>
      {rec.shape === 'json' ? (
        <div className="gc-mono overflow-x-auto bg-well px-3 py-2 text-[11.5px] leading-[1.7]">
          <div className="text-fg4">{'{'}</div>
          {rec.fields.map(([k, v, n], i) => (
            <div key={k} className={cx('pl-4 whitespace-pre-wrap', n && 'rounded bg-brandsoft')}>
              <span className="text-fg">&quot;{k}&quot;</span><span className="text-fg4">: </span><span className="text-fg2">{v}</span>{i < rec.fields.length - 1 && <span className="text-fg4">,</span>}
              {n && <span className="ml-2 font-sans text-[10px] font-semibold text-brand">{isNew}</span>}
            </div>
          ))}
          <div className="text-fg4">{'}'}</div>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="gc-mono w-full border-collapse text-left text-[11.5px]">
            <thead><tr>{rec.fields.map(([k, , n]) => (
              <th key={k} className={cx('border-b border-rule2 px-2.5 py-1.5 font-semibold whitespace-nowrap', n ? 'bg-brandsoft text-brand' : 'bg-well text-fg')}>{k}</th>
            ))}</tr></thead>
            <tbody><tr>{rec.fields.map(([k, v, n]) => (
              <td key={k} className={cx('px-2.5 py-1.5 whitespace-nowrap text-fg2', n && 'bg-brandsoft/50')}>{v}</td>
            ))}</tr></tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function Fact({ title, children, tone }: { title: string; children: React.ReactNode; tone?: 'warn' }) {
  return (
    <div className={cx('rounded-lg border px-3.5 py-2.5', tone === 'warn' ? 'border-warn/30 bg-warnsoft/50' : 'border-rule2')}>
      <Eyebrow className={tone === 'warn' ? 'text-warn' : undefined}>{title}</Eyebrow>
      <div className="mt-1 text-[13.5px] leading-[1.7] text-fg2">{children}</div>
    </div>
  );
}

const OWNERS: Owner[] = ['app', 'data', 'risk', 'partner'];

export function PaymentJourney() {
  const lang = useLang();
  const zh = lang === 'zh';
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(false);
  const [decision, setDecision] = useState<Decision>(null);
  const reduced = useReducedMotion();
  const last = STEPS.length - 1;
  const s = STEPS[step];

  useEffect(() => {
    if (!auto) return;
    if (step >= last) { setAuto(false); return; }
    const t = window.setTimeout(() => setStep((x) => Math.min(last, x + 1)), 5000);
    return () => window.clearTimeout(t);
  }, [auto, step, last]);

  const go = (i: number) => { setStep(Math.max(0, Math.min(last, i))); setAuto(false); };
  const outcome: Rec | null = decision === 'approved'
    ? { name: zh ? '批准之後' : 'after approval', shape: 'json', fields: [['status', '"APPROVED"', true], ['approved_by', '"role:risk_officer"', true], ['executed_by', '"merchant-admin API"', true], ['merchant.status', '"BLOCKED"', true], ['audit_log', 'true', true]] }
    : decision === 'rejected'
      ? { name: zh ? '否決之後' : 'after rejection', shape: 'json', fields: [['status', '"REJECTED"', true], ['decided_by', '"role:risk_officer"', true], ['auto_action', '"HOLD_PAYOUT" → released', true], ['training_label', '"false_positive"', true]] }
      : null;

  return (
    <Panel pad={false} className="overflow-hidden">
      <div className="border-b border-rule2 px-4 py-3.5 sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-[15px] font-semibold text-fg">{zh ? '一筆付款嘅旅程' : 'The journey of one payment'}</div>
          <SimBadge>{zh ? '虛構 transaction · 所有數字係示意' : 'Fictional transaction · all numbers illustrative'}</SimBadge>
        </div>
        <dl className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-1.5 text-[12.5px] sm:grid-cols-4">
          {[[zh ? '付款編號' : 'Payment id', TXN.id], [zh ? '金額' : 'Amount', TXN.amount], [zh ? 'Merchant' : 'Merchant', TXN.merchant], [zh ? '方式' : 'Method', TXN.method[lang]]].map(([k, v]) => (
            <div key={k} className="min-w-0"><dt className="text-[11px] text-fg3">{k}</dt><dd className="gc-mono truncate font-medium text-fg" title={v}>{v}</dd></div>
          ))}
        </dl>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-b border-rule2 bg-panel px-4 py-2.5 sm:px-5">
        <Button size="sm" onClick={() => go(step - 1)} disabled={step === 0}><ChevronLeft className="h-3.5 w-3.5" />{zh ? '上一步' : 'Prev'}</Button>
        <Button size="sm" variant="primary" onClick={() => go(step + 1)} disabled={step === last}>{zh ? '下一步' : 'Next'}<ChevronRight className="h-3.5 w-3.5" /></Button>
        <Button size="sm" onClick={() => { if (step === last) setStep(0); setAuto((a) => !a); }}>
          {auto ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}{auto ? (zh ? '停止自動播放' : 'Stop auto-play') : (zh ? '自動播放（每步 5 秒）' : 'Auto-play (5 s a step)')}
        </Button>
        <Button size="sm" variant="ghost" onClick={() => { go(0); setDecision(null); }}><RotateCcw className="h-3.5 w-3.5" />{zh ? '重來' : 'Restart'}</Button>
        <span className="gc-num ml-auto text-[12.5px] font-semibold text-fg">{step + 1} / {STEPS.length}</span>
      </div>

      <div className="overflow-x-auto px-2 py-3 sm:px-3"><Diagram step={step} decision={decision} reduced={reduced} /></div>
      <div className="border-t border-rule2 px-4 py-3 sm:px-5"><Timeline step={step} onPick={go} /></div>

      <div key={step} className="gc-fade border-t border-rule2 px-4 py-4 sm:px-5">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h4 className="text-[16px] font-semibold text-fg">{step + 1}. {s.title[lang]}</h4>
          <span className="gc-num rounded bg-well px-1.5 py-px text-[11.5px] font-semibold text-fg2">{s.tplus[lang]}</span>
        </div>
        <div className="mt-0.5 text-[12.5px] font-medium text-fg3"><RT text={s.product} /></div>

        <div className="mt-3.5 grid gap-4 lg:grid-cols-2">
          <div className="min-w-0 space-y-2.5">
            <Eyebrow>{zh ? '呢一刻條紀錄嘅樣（藍色 = 呢步新增）' : 'What the record looks like now (blue = added in this step)'}</Eyebrow>
            {s.recs.map((r) => <RecordView key={r.name} rec={r} />)}
            {step === last && outcome && <RecordView rec={outcome} />}
            <div className="rounded-lg bg-well px-3.5 py-2.5 text-[13px] leading-[1.7] text-fg2">
              <span className="font-semibold text-fg">{zh ? '形狀點變咗：' : 'How the shape changed: '}</span><RT text={s.changed} className="inline [&>p]:inline" />
            </div>
            {step === last && (
              <div className="rounded-lg border border-brand/40 bg-brandsoft/50 px-3.5 py-3">
                <div className="text-[13px] font-semibold text-fg">{zh ? '你係風險主任。封唔封呢個 merchant？' : 'You are the risk officer. Block this merchant?'}</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Button size="sm" variant={decision === 'approved' ? 'primary' : 'soft'} onClick={() => setDecision('approved')}><Check className="h-3.5 w-3.5" />{zh ? '批准封鎖' : 'Approve block'}</Button>
                  <Button size="sm" variant={decision === 'rejected' ? 'primary' : 'soft'} onClick={() => setDecision('rejected')}><X className="h-3.5 w-3.5" />{zh ? '否決，解除暫停' : 'Reject, release hold'}</Button>
                </div>
                <p className="mt-2 text-[12.5px] leading-[1.65] text-fg2">
                  {decision === 'approved' ? (zh ? '封鎖由應用團隊嘅 merchant-admin API 執行（圖上最後一條箭嘴返去第 1 格），紀錄寫明係邊個角色批。Agent 由頭到尾冇寫過 operational database。' : 'The block is executed by the app team\'s merchant-admin API (the final arrow back to box 1), with the approving role recorded. The agent never wrote to the operational database.')
                    : decision === 'rejected' ? (zh ? '暫停出款 real-time 解除；呢宗個案變成一個「誤報」標籤，回饋去下次 model training。可逆嘅自動動作就係為咗呢種情況。' : 'The payout hold is released at once; the case becomes a false-positive label fed into the next model training. Reversible automatic actions exist for exactly this.')
                      : (zh ? '未有人決定之前，乜都唔會被封：呢個就係 human-in-the-loop。' : 'Until a person decides, nothing is blocked: that is human-in-the-loop.')}
                </p>
              </div>
            )}
          </div>
          <div className="min-w-0 space-y-2.5">
            <Fact title={zh ? '發生咩事' : 'What happens'}><RT text={s.what} /></Fact>
            <Fact title={zh ? '用咩產品、點解' : 'Which product and why'}><RT text={s.why} /></Fact>
            <Fact title={zh ? 'Latency 預算' : 'Latency budget'}><RT text={s.budget} /></Fact>
            <Fact title={zh ? '可以出咩錯' : 'What could go wrong'} tone="warn"><RT text={s.wrong} /></Fact>
            <Fact title={zh ? '邊個負責' : 'Who is accountable'}>
              <div className="mb-1.5 flex flex-wrap gap-1.5">
                {OWNERS.map((o) => (
                  <span key={o} className={cx('rounded-full border px-2 py-px text-[11.5px] font-medium', o === s.owner ? 'border-brand bg-brand text-onbrand' : 'border-rule text-fg4')}>{OWNER_NAME[o][lang]}</span>
                ))}
              </div>
              <RT text={s.ownerNote} />
            </Fact>
          </div>
        </div>
      </div>
    </Panel>
  );
}
