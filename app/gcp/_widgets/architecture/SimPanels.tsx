'use client';

import React from 'react';
import { ArrowDownLeft, ArrowUpRight, ChevronDown } from 'lucide-react';
import { useLang } from '@/lib/gcp/store';
import { ConfChip, Eyebrow, RT, cx } from '../../_components/ui';
import { KIND_VAR } from '../../_components/Flow';
import type { B, GovTag, SimEdge, SimNode, SimScenario, StoryKey } from './types';
import { GOV_NAME, SI_HOW, SI_NAME, SI_ORDER, STAGE_NAME, STORY_Q, UNIT_NAME } from './data';
import { P } from './lib';
import type { Lens } from './SimDiagram';

const MODE: Record<SimEdge['mode'], B> = {
  stream: { zh: 'Streaming · 秒級', en: 'stream · seconds' },
  batch: { zh: 'Batch · 按 scheduling', en: 'batch · scheduled' },
  req: { zh: '按需 · 毫秒至秒', en: 'on request · ms to s' },
};

/** The three arrow styles = three latency classes. */
export function ModeLegend() {
  const lang = useLang();
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[11.5px] text-fg3">
      {(['stream', 'batch', 'req'] as const).map((m) => (
        <span key={m} className="inline-flex items-center gap-1.5">
          <svg width="30" height="10" aria-hidden>
            <line x1="1" y1="5" x2="29" y2="5" stroke="var(--color-fg3)" strokeWidth="1.5" strokeDasharray={m === 'batch' ? '6 4' : m === 'req' ? '1.5 4' : undefined} />
            {m === 'batch' ? <rect x="11" y="1.5" width="7" height="7" rx="1.5" fill="var(--color-fg3)" />
              : m === 'req' ? <circle cx="15" cy="5" r="3" fill="var(--color-canvas)" stroke="var(--color-fg3)" strokeWidth="1.6" />
              : <circle cx="15" cy="5" r="3" fill="var(--color-fg3)" />}
          </svg>
          {MODE[m][lang]}
        </span>
      ))}
    </div>
  );
}

function Section({ title, hot, children }: { title: string; hot?: boolean; children: React.ReactNode }) {
  return (
    <div className={cx('border-l-2 py-0.5 pl-3', hot ? 'border-brand' : 'border-rule')}>
      <Eyebrow className={hot ? 'text-brand' : undefined}>{title}</Eyebrow>
      <div className="mt-1 text-[13.5px] leading-[1.7] text-fg2">{children}</div>
    </div>
  );
}

export function NodeDetail({ sc, node, lens, onSelect }: { sc: SimScenario; node: SimNode; lens: Lens; onSelect: (id: string) => void }) {
  const lang = useLang();
  const zh = lang === 'zh';
  const prod = node.p ? P[node.p] : undefined;
  const total = sc.nodes.reduce((s, n) => s + (n.share ?? 0), 0);
  const tags = node.tags ?? prod?.tags ?? [];
  const byId = Object.fromEntries(sc.nodes.map((n) => [n.id, n]));
  const ins = sc.edges.filter((e) => e.to === node.id);
  const outs = sc.edges.filter((e) => e.from === node.id);
  const alt = node.alt ?? prod?.alt;

  return (
    <div className="gc-fade space-y-3.5" key={node.id}>
      <div>
        <div className="flex items-center gap-2 text-[11.5px] font-medium text-fg3">
          <span className="h-2.5 w-2.5 rounded-sm" style={{ background: KIND_VAR[node.stage] }} />
          {STAGE_NAME[node.stage][lang]}
          {!prod && <span className="rounded bg-well px-1.5 py-px text-[10.5px] font-semibold">{zh ? '唔係 Google Cloud 產品' : 'Not a Google Cloud product'}</span>}
        </div>
        <div className="mt-1 text-[16px] font-semibold text-fg">{prod ? prod.full[lang] : node.label}</div>
        <div className="text-[13px] text-fg3">{node.sub[lang]}</div>
      </div>

      <Section title={zh ? '呢度有咩 data' : 'What data it holds or produces'} hot={lens === 'products'}><RT text={node.holds} /></Section>
      <Section title={zh ? (prod ? '點解用呢個產品' : '佢喺 architecture 入面嘅角色') : (prod ? 'Why this product' : 'Its role in the architecture')} hot={lens === 'products'}>
        <RT text={node.why} />
        {prod && <div className="mt-1.5 text-fg3"><RT text={prod.why} /></div>}
      </Section>
      {alt && <Section title={zh ? '老實講嘅替代方案' : 'The honest alternative'}><RT text={alt} /></Section>}

      <Section title={zh ? 'Governance 同 permission 喺呢度點運作' : 'How governance and access control apply here'} hot={lens === 'gov'}>
        {node.gov && <RT text={node.gov} />}
        {prod && <div className={cx(node.gov && 'mt-1.5 text-fg3')}><RT text={prod.gov} /></div>}
        {tags.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {tags.map((t) => <span key={t} className="rounded-full border border-rule px-2 py-px text-[11px] font-medium text-fg2">{GOV_NAME[t][lang]}</span>)}
          </div>
        )}
      </Section>

      <Section title={zh ? 'Google Cloud consumption' : 'Google Cloud consumption'} hot={lens === 'cons'}>
        {prod ? (
          <>
            <div className="mb-1 flex flex-wrap items-center gap-1.5">
              {prod.units.map((u) => <span key={u} className="gc-mono rounded bg-well px-1.5 py-px text-[11px] text-fg">{UNIT_NAME[u][lang]}</span>)}
              {node.share ? <span className="gc-num text-[12.5px] font-semibold text-fg">≈ {Math.round((node.share / total) * 100)}% {zh ? '嘅每月 bill' : 'of the monthly bill'}<ConfChip kind="illus" /></span> : null}
            </div>
            <RT text={prod.meter} />
          </>
        ) : <p>{zh ? '呢個系統唔係 Google 收費（自家機房、其他雲或第三方軟件）。但佢決定咗有幾多 data 流入後面收費嘅組件。' : 'Google does not bill for this system (own data centre, another cloud or third-party software). It does determine how much data flows into the billed components behind it.'}</p>}
      </Section>

      {node.si && (
        <Section title={`${zh ? 'SI／GSI 價值' : 'SI / GSI value'} · ${SI_NAME[node.si.role][lang]}`} hot={lens === 'si'}>
          <RT text={node.si.note} />
          <p className="mt-1.5 text-fg3">{SI_HOW[node.si.role][lang]}<ConfChip kind="conv" /></p>
        </Section>
      )}

      {(ins.length > 0 || outs.length > 0) && (
        <div>
          <Eyebrow>{zh ? 'Data 流入同流出（箭嘴）' : 'Data in and out (the arrows)'}</Eyebrow>
          <ul className="mt-1.5 space-y-1 text-[12.5px] leading-[1.55]">
            {[...ins.map((e) => ({ e, dir: 'in' as const })), ...outs.map((e) => ({ e, dir: 'out' as const }))].map(({ e, dir }, i) => {
              const other = byId[dir === 'in' ? e.from : e.to];
              return (
                <li key={i} className="flex items-start gap-1.5">
                  {dir === 'in' ? <ArrowDownLeft className="mt-0.5 h-3.5 w-3.5 shrink-0 text-fg4" /> : <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-fg4" />}
                  <span>
                    <button type="button" onClick={() => onSelect(other.id)} className="font-medium text-fg underline decoration-rule underline-offset-2 hover:decoration-brand">{other.label}</button>
                    <span className="text-fg3"> · {e.what[lang]} · </span><span className="text-fg4">{MODE[e.mode][lang]}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

/** Shown when no box is selected: what the current lens says about the whole diagram. */
export function LensSummary({ sc, lens, onSelect }: { sc: SimScenario; lens: Lens; onSelect: (id: string) => void }) {
  const lang = useLang();
  const zh = lang === 'zh';
  const total = sc.nodes.reduce((s, n) => s + (n.share ?? 0), 0);
  const pick = (n: SimNode, extra?: React.ReactNode) => (
    <button key={n.id} type="button" onClick={() => onSelect(n.id)} className="inline-flex items-center gap-1.5 rounded-md border border-rule px-2 py-0.5 text-[12px] font-medium text-fg hover:border-brand">
      <span className="h-2 w-2 rounded-sm" style={{ background: KIND_VAR[n.stage] }} />{n.label}{extra}
    </button>
  );

  if (lens === 'cons') {
    const rows = sc.nodes.filter((n) => n.share).sort((a, b) => (b.share ?? 0) - (a.share ?? 0));
    const max = rows[0]?.share ?? 1;
    return (
      <div>
        <Eyebrow>{zh ? '每月 Google Cloud bill 嘅大概分佈' : 'Rough split of the monthly Google Cloud bill'}<ConfChip kind="illus" /></Eyebrow>
        <ul className="mt-2 space-y-1.5">
          {rows.map((n) => (
            <li key={n.id}>
              <button type="button" onClick={() => onSelect(n.id)} className="grid w-full grid-cols-[minmax(0,1fr)_38px] items-center gap-2 text-left">
                <span className="min-w-0">
                  <span className="flex items-baseline justify-between gap-2 text-[12.5px]">
                    <span className="truncate font-medium text-fg">{n.label}</span>
                    <span className="shrink-0 text-[11px] text-fg3">{(P[n.p ?? '']?.units ?? []).filter((u) => u !== 'free').map((u) => UNIT_NAME[u][lang]).join(' + ')}</span>
                  </span>
                  <span className="mt-0.5 block h-1.5 rounded-full bg-well"><span className="block h-1.5 rounded-full bg-brand" style={{ width: `${((n.share ?? 0) / max) * 100}%` }} /></span>
                </span>
                <span className="gc-num text-right text-[12.5px] font-semibold text-fg">{Math.round(((n.share ?? 0) / total) * 100)}%</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-2.5 text-[12px] leading-[1.6] text-fg3">
          {zh ? '佔比 = 組件嘅示意權重 ÷ 全部權重總和。數字係砌出嚟講解用，唔係任何公司嘅 bill。真正要記嘅係規律：長開嘅組件（database node、streaming job）同 query compute 佔大頭，storage 好少係主角。'
            : 'Share = a component\'s illustrative weight ÷ the sum of all weights. The numbers are constructed for teaching, not taken from any bill. The pattern is what to remember: always-on components (database nodes, streaming jobs) and query compute dominate; storage is rarely the headline.'}
        </p>
      </div>
    );
  }
  if (lens === 'si') {
    return (
      <div>
        <Eyebrow>{zh ? 'Partner 由邊度賺錢（按項目先後）' : 'Where a partner earns, in engagement order'}<ConfChip kind="conv" /></Eyebrow>
        <ol className="mt-2 space-y-2">
          {SI_ORDER.map((r, i) => {
            const ns = sc.nodes.filter((n) => n.si?.role === r);
            return (
              <li key={r} className={cx('flex gap-2.5', ns.length === 0 && 'opacity-45')}>
                <span className="gc-num flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-brandsoft text-[11.5px] font-semibold text-brand">{i + 1}</span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 text-[13px] font-semibold text-fg">{SI_NAME[r][lang]}{ns.map((n) => pick(n))}</div>
                  <div className="text-[12.5px] leading-[1.6] text-fg3">{ns.length ? SI_HOW[r][lang] : (zh ? '呢個場景冇明顯機會。' : 'No obvious opportunity in this scenario.')}</div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    );
  }
  if (lens === 'gov') {
    const tags = Object.keys(GOV_NAME) as GovTag[];
    return (
      <div>
        <Eyebrow>{zh ? '每種控制覆蓋邊啲組件' : 'Which components each control covers'}</Eyebrow>
        <ul className="mt-2 space-y-2">
          {tags.map((t) => {
            const ns = sc.nodes.filter((n) => (n.tags ?? P[n.p ?? '']?.tags ?? []).includes(t));
            if (!ns.length) return null;
            return (
              <li key={t} className="grid grid-cols-[76px_minmax(0,1fr)] gap-2">
                <span className="pt-0.5 text-[12.5px] font-semibold text-fg">{GOV_NAME[t][lang]}</span>
                <span className="flex flex-wrap gap-1.5">{ns.map((n) => pick(n))}</span>
              </li>
            );
          })}
        </ul>
        <p className="mt-2.5 text-[12px] leading-[1.6] text-fg3">{zh ? '留意邊啲組件控制最少：通常係 data source 同業務應用兩端，亦即係最易出事嘅位。' : 'Notice which components carry the fewest controls: usually the two ends, sources and applications, which is where incidents tend to start.'}</p>
      </div>
    );
  }
  return (
    <div>
      <Eyebrow>{zh ? '呢個行業難喺邊' : 'What makes this industry hard'}</Eyebrow>
      <p className="mt-1.5 text-[13.5px] leading-[1.75] text-fg2">{sc.hard[lang]}</p>
      <Eyebrow className="mt-4">{zh ? '由 system of record 開始睇' : 'Start from the systems of record'}</Eyebrow>
      <div className="mt-1.5 flex flex-wrap gap-1.5">{sc.nodes.filter((n) => n.stage === 'source').map((n) => pick(n))}</div>
      <p className="mt-3 text-[12.5px] leading-[1.6] text-fg3">{zh ? '撳圖上任何一格：睇佢有咩 data、點解用呢個產品、替代方案、governance、consumption 同 partner 角色。' : 'Click any box in the diagram for its data, why this product, the alternative, governance, consumption and the partner role.'}</p>
    </div>
  );
}

/** The ten questions of the brief, answered for the scenario. Opening one highlights its boxes. */
export function Story({ sc, open, onOpen }: { sc: SimScenario; open: StoryKey | null; onOpen: (k: StoryKey | null) => void }) {
  const lang = useLang();
  return (
    <div>
      <Eyebrow>{lang === 'zh' ? '十條問題（撳開會喺圖上標示相關組件）' : 'Ten questions (opening one highlights its components)'}</Eyebrow>
      <ul className="mt-2 divide-y divide-rule2 rounded-lg border border-rule2">
        {sc.story.map((s, i) => {
          const on = open === s.k;
          return (
            <li key={s.k}>
              <button type="button" aria-expanded={on} onClick={() => onOpen(on ? null : s.k)}
                className={cx('flex w-full items-center gap-2.5 px-3 py-2 text-left text-[13px] font-medium hover:bg-panel', on ? 'text-brand' : 'text-fg')}>
                <span className="gc-num w-4 shrink-0 text-[11.5px] text-fg4">{i + 1}</span>
                <span className="min-w-0 flex-1">{STORY_Q[s.k][lang]}</span>
                <ChevronDown className={cx('h-4 w-4 shrink-0 text-fg3 transition-transform', on && 'rotate-180')} />
              </button>
              {on && <div className="gc-fade px-3 pb-3 pl-[38px] text-[13.5px] leading-[1.75] text-fg2"><RT text={s.a} /></div>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
