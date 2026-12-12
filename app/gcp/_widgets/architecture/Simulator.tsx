'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play, X } from 'lucide-react';
import { useLang } from '@/lib/gcp/store';
import { Button, ConfChip, Panel, Segmented, SimBadge, cx } from '../../_components/ui';
import { KindLegend } from '../../_components/Flow';
import type { B, StoryKey } from './types';
import { SCENARIOS } from './data';
import { SimDiagram, type Lens } from './SimDiagram';
import { LensSummary, ModeLegend, NodeDetail, Story } from './SimPanels';

const LENSES: { value: Lens; label: B; note: B; conf?: 'illus' | 'conv' }[] = [
  { value: 'products', label: { zh: '產品', en: 'Products' },
    note: { zh: '每格係一個 storage 或處理 data 嘅系統；顏色係佢所屬嘅階段；箭嘴係 data 移動，款式代表 latency。', en: 'Each box is a system that holds or processes data; colour is its stage; arrows are data movement and their style shows latency.' } },
  { value: 'cons', label: { zh: 'Consumption 收入', en: 'Consumption revenue' }, conf: 'illus',
    note: { zh: '邊啲組件令 Google Cloud 有收入、按咩單位計。橫條同百分比係示意，用嚟睇相對大細。變暗嘅格唔係 Google 收費，或者免費。', en: 'Which components earn Google Cloud revenue and on what meter. Bars and percentages are illustrative, for relative size only. Dimmed boxes are not billed by Google, or are free.' } },
  { value: 'si', label: { zh: 'SI／GSI 價值', en: 'SI / GSI value' }, conf: 'conv',
    note: { zh: '實施 partner 通常喺邊度賺錢。數字係項目嘅先後次序（1 評估 → 7 managed service）。呢個係行業慣例，唔係 Google 嘅官方方法。', en: 'Where an implementation partner typically earns. Numbers give the usual order of engagement (1 assessment → 7 managed service). This is industry convention, not an official Google method.' } },
  { value: 'gov', label: { zh: 'Governance', en: 'Governance' },
    note: { zh: '每格下面列出喺嗰度生效嘅控制：catalog、lineage、行／欄 permission、key、駐留、perimeter。governance 唔係一格，係橫跨成幅圖嘅一層。', en: 'Each box lists the controls in force there: catalog, lineage, row/column security, keys, residency, perimeter. Governance is not a box but a layer under the whole diagram.' } },
];

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setReduced(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return reduced;
}

export function Simulator({ scenario }: { scenario?: string }) {
  const lang = useLang();
  const zh = lang === 'zh';
  const [sid, setSid] = useState(SCENARIOS.some((s) => s.id === scenario) ? (scenario as string) : SCENARIOS[0].id);
  const [lens, setLens] = useState<Lens>('products');
  const [sel, setSel] = useState<string | null>(null);
  const [story, setStory] = useState<StoryKey | null>(null);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState<'0.5' | '1' | '2'>('1');
  const reduced = useReducedMotion();
  const svg = useRef<SVGSVGElement>(null);

  const sc = SCENARIOS.find((s) => s.id === sid) ?? SCENARIOS[0];
  const node = sel ? sc.nodes.find((n) => n.id === sel) ?? null : null;
  const focus = useMemo(() => {
    const st = story ? sc.story.find((s) => s.k === story) : null;
    return st ? new Set(st.focus) : null;
  }, [story, sc]);

  // Play / pause drives the SVG's own animation clock (SMIL), so packets freeze in place.
  useEffect(() => {
    const el = svg.current;
    if (!el || reduced) return;
    if (playing) el.unpauseAnimations(); else el.pauseAnimations();
  }, [playing, reduced, sid, speed]);

  const pickScenario = (id: string) => { setSid(id); setSel(null); setStory(null); };
  const lensInfo = LENSES.find((l) => l.value === lens) ?? LENSES[0];

  return (
    <Panel pad={false} className="overflow-hidden">
      <div className="border-b border-rule2 px-4 py-3.5 sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-[15px] font-semibold text-fg">{zh ? '企業 data architecture simulator' : 'Enterprise data architecture simulator'}</div>
          <SimBadge>{zh ? '虛構公司 · 示意 architecture 同數字' : 'Fictional companies · illustrative architecture and numbers'}</SimBadge>
        </div>
        <Segmented className="mt-3" size="sm" value={sid} onChange={pickScenario} options={SCENARIOS.map((s) => ({ value: s.id, label: s.name[lang] }))} />
        <p className="mt-2.5 text-[13.5px] leading-[1.7] text-fg2"><span className="font-semibold text-fg">{sc.company[lang]}</span> · {sc.blurb[lang]}</p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-rule2 bg-panel px-4 py-2.5 sm:px-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11.5px] font-semibold tracking-wide text-fg3 uppercase">{zh ? '鏡頭' : 'Lens'}</span>
          <Segmented size="sm" value={lens} onChange={setLens} options={LENSES.map((l) => ({ value: l.value, label: l.label[lang] }))} />
        </div>
        {reduced ? (
          <span className="text-[11.5px] text-fg3">{zh ? '系統設定咗減少動態效果：用靜態箭嘴顯示 data 方向。' : 'Reduced motion is on: static arrows show the direction of data.'}</span>
        ) : (
          <div className="flex items-center gap-2">
            <Button size="sm" onClick={() => setPlaying((p) => !p)} title={playing ? (zh ? '暫停 data 流動' : 'Pause data flow') : (zh ? '播放 data 流動' : 'Play data flow')}>
              {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}{playing ? (zh ? '暫停' : 'Pause') : (zh ? '播放' : 'Play')}
            </Button>
            <Segmented size="sm" value={speed} onChange={setSpeed} options={[{ value: '0.5', label: '0.5×' }, { value: '1', label: '1×' }, { value: '2', label: '2×' }]} />
          </div>
        )}
      </div>

      <div className="overflow-x-auto px-2 pt-3 pb-2 sm:px-3">
        <SimDiagram ref={svg} sc={sc} lens={lens} sel={sel} focus={focus} onSelect={setSel} animate={!reduced} speed={Number(speed)} />
      </div>
      <div className="px-4 pb-1 text-[11px] text-fg4 sm:hidden">{zh ? '← 橫向掃睇成幅圖 →' : '← scroll sideways to see the whole diagram →'}</div>

      <div className="space-y-2 border-t border-rule2 px-4 py-3 sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2"><KindLegend /><ModeLegend /></div>
        <p className="text-[12.5px] leading-[1.65] text-fg3">
          <span className="font-semibold text-fg2">{lensInfo.label[lang]}</span>{lensInfo.conf && <ConfChip kind={lensInfo.conf} />} · {lensInfo.note[lang]}
          {!reduced && (zh ? ' 動畫入面粒子嘅速度只係示意 latency 級別，唔係真實比例。' : ' Packet speed in the animation only signals the latency class; it is not to scale.')}
        </p>
      </div>

      <div className="grid gap-0 border-t border-rule2 lg:grid-cols-2">
        <div className={cx('min-w-0 px-4 py-4 sm:px-5', 'border-b border-rule2 lg:border-r lg:border-b-0')}>
          {node ? (
            <>
              <div className="mb-2 flex justify-end">
                <button type="button" onClick={() => setSel(null)} className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[12px] text-fg3 hover:bg-well hover:text-fg">
                  <X className="h-3.5 w-3.5" />{zh ? '返回總覽' : 'Back to overview'}
                </button>
              </div>
              <NodeDetail sc={sc} node={node} lens={lens} onSelect={setSel} />
            </>
          ) : <LensSummary sc={sc} lens={lens} onSelect={setSel} />}
        </div>
        <div className="min-w-0 px-4 py-4 sm:px-5">
          <Story sc={sc} open={story} onOpen={setStory} />
        </div>
      </div>
    </Panel>
  );
}
