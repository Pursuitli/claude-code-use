'use client';

import React, { useState } from 'react';
import { useLang } from '@/lib/gcp/store';
import { Eyebrow, Panel, cx } from '../../_components/ui';
import { LINKS, STACK, VENDORS, VENDOR_NAME, type StackId, type VendorId } from './data';

type Rel = 'self' | 'competitor' | 'partner' | 'both' | 'none' | 'absent';

function linkBetween(a: VendorId, b: VendorId, layer: StackId) {
  return LINKS.find((l) => l.layer === layer && ((l.a === a && l.b === b) || (l.a === b && l.b === a)));
}

/** Rule, shown in the UI: both sell a product at the layer = competitor;
 *  a documented commercial tie at the layer = partner; both true = both. */
function relation(focus: VendorId, other: VendorId, layerId: StackId): Rel {
  const layer = STACK.find((l) => l.id === layerId)!;
  if (other === focus) return layer.plays[focus].lvl > 0 ? 'self' : 'absent';
  const compete = layer.plays[focus].lvl > 0 && layer.plays[other].lvl > 0;
  const tie = !!linkBetween(focus, other, layerId);
  if (compete && tie) return 'both';
  if (compete) return 'competitor';
  if (tie) return 'partner';
  return layer.plays[other].lvl > 0 ? 'none' : 'absent';
}

const REL_CLS: Record<Rel, string> = {
  self: 'border-brand bg-brand text-onbrand',
  competitor: 'border-bad/40 bg-badsoft text-fg',
  partner: 'border-ok/40 bg-oksoft text-fg',
  both: 'border-warn/50 bg-warnsoft text-fg',
  none: 'border-rule bg-canvas text-fg3',
  absent: 'border-dashed border-rule2 bg-transparent text-fg4',
};

/** "Who competes with whom at which layer": pick a vendor, see every other
 *  vendor marked competitor / partner / both at each layer of the stack. */
export function Layers() {
  const lang = useLang();
  const zh = lang === 'zh';
  const [focus, setFocus] = useState<VendorId>('gcp');
  const [pick, setPick] = useState<{ layer: StackId; v: VendorId } | null>({ layer: 'model', v: 'anthropic' });

  const REL_LABEL: Record<Rel, string> = {
    self: zh ? '自己' : 'Self', competitor: zh ? 'Competitor' : 'Competitor', partner: zh ? 'Partner' : 'Partner',
    both: zh ? '又係 competitor 又係 partner' : 'Both', none: zh ? '無直接關係' : 'No direct tie', absent: zh ? '唔做呢層' : 'Not at this layer',
  };
  const REL_MARK: Record<Rel, string> = { self: '●', competitor: '✕', partner: '＋', both: '±', none: '·', absent: '' };

  const pickLayer = pick ? STACK.find((l) => l.id === pick.layer) : undefined;
  const pickRel = pick ? relation(focus, pick.v, pick.layer) : undefined;
  const pickLink = pick && pick.v !== focus ? linkBetween(focus, pick.v, pick.layer) : undefined;
  const counts = { competitor: 0, partner: 0, both: 0 };
  STACK.forEach((l) => VENDORS.forEach((v) => { const r = relation(focus, v.id, l.id); if (r === 'competitor' || r === 'partner' || r === 'both') counts[r]++; }));

  return (
    <Panel>
      <Eyebrow>{zh ? '揀一個 vendor 做主角' : 'Choose the vendor to stand in'}</Eyebrow>
      <div className="mt-1.5 flex flex-wrap gap-1.5" role="tablist">
        {VENDORS.map((v) => (
          <button key={v.id} role="tab" type="button" aria-selected={focus === v.id} onClick={() => { setFocus(v.id); setPick(null); }}
            className={cx('rounded-full border px-3 py-1 text-[12.5px] font-medium transition-colors', focus === v.id ? 'border-brand bg-brand text-onbrand' : 'border-rule text-fg2 hover:bg-panel')}>
            {v.name}
          </button>
        ))}
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] text-fg3">
        {(['competitor', 'partner', 'both', 'absent'] as Rel[]).map((r) => (
          <span key={r} className="inline-flex items-center gap-1.5">
            <span className={cx('inline-flex h-4 min-w-4 items-center justify-center rounded border px-0.5 text-[10px] font-bold', REL_CLS[r])}>{REL_MARK[r]}</span>{REL_LABEL[r]}
          </span>
        ))}
      </div>

      <div className="mt-3 space-y-1.5">
        {STACK.map((l) => {
          const mine = l.plays[focus].lvl;
          return (
            <div key={l.id} className={cx('rounded-lg border p-2.5 sm:grid sm:grid-cols-[190px_1fr] sm:items-center sm:gap-3', mine > 0 ? 'border-brand/35 bg-brandsoft/30' : 'border-rule2 bg-panel/50')}>
              <div className="mb-2 sm:mb-0">
                <div className={cx('text-[13px] font-semibold', mine > 0 ? 'text-fg' : 'text-fg3')}>{l.name[lang]}</div>
                <div className="text-[11.5px] leading-snug text-fg3">{l.what[lang]}</div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {VENDORS.map((v) => {
                  const r = relation(focus, v.id, l.id);
                  const active = pick?.layer === l.id && pick.v === v.id;
                  return (
                    <button key={v.id} type="button" onClick={() => setPick({ layer: l.id, v: v.id })} aria-pressed={active}
                      title={`${v.name}: ${REL_LABEL[r]}`}
                      className={cx('inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11.5px] font-medium transition-shadow', REL_CLS[r], active && 'ring-2 ring-brand/50')}>
                      {REL_MARK[r] && <span aria-hidden className="text-[10px] font-bold">{REL_MARK[r]}</span>}
                      {v.short}
                      <span className="sr-only"> — {REL_LABEL[r]}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-3 rounded-lg border border-rule2 bg-panel p-3.5 text-[13.5px] leading-[1.7]" aria-live="polite">
        {pick && pickLayer && pickRel ? (
          <div key={`${focus}-${pick.layer}-${pick.v}`} className="gc-fade">
            <Eyebrow>{pickLayer.name[lang]} · {VENDOR_NAME[pick.v]}{pick.v !== focus ? ` ${zh ? '對' : 'vs'} ${VENDOR_NAME[focus]}` : ''} · {REL_LABEL[pickRel]}</Eyebrow>
            <p className="mt-1 text-fg2"><span className="font-semibold text-fg">{VENDOR_NAME[pick.v]}：</span>{pickLayer.plays[pick.v].what[lang]}</p>
            {pick.v !== focus && pickLayer.plays[focus].lvl > 0 && pickLayer.plays[pick.v].lvl > 0 && (
              <p className="mt-1 text-fg2"><span className="font-semibold text-fg">{zh ? '競爭：' : 'Competes: '}</span>{zh ? `兩邊喺呢層都有自己嘅產品（${VENDOR_NAME[focus]}：${pickLayer.plays[focus].what.zh}）` : `both sell their own product at this layer (${VENDOR_NAME[focus]}: ${pickLayer.plays[focus].what.en})`}</p>
            )}
            {pickLink && <p className="mt-1 text-fg2"><span className="font-semibold text-fg">{zh ? '合作：' : 'Partners: '}</span>{pickLink.note[lang]}</p>}
          </div>
        ) : (
          <p className="text-fg3">{zh ? '撳任何一粒 vendor，睇佢喺嗰層同主角嘅關係同證據。' : 'Click any vendor chip to see its relationship to the chosen vendor at that layer, with the evidence.'}</p>
        )}
      </div>

      <p className="mt-2.5 text-[12px] leading-[1.6] text-fg3">
        {zh
          ? `${VENDOR_NAME[focus]} 喺 7 層入面：純 competitor ${counts.competitor} 個位、純 partner ${counts.partner} 個位、又係 competitor 又係 partner ${counts.both} 個位。規則：兩邊喺同一層都有產品 = competitor；嗰層有公開嘅商業關係（轉售、行喺對方基建上面、原生整合）= partner；兩樣都中 = both。`
          : `${VENDOR_NAME[focus]} across the 7 layers: ${counts.competitor} pure-competitor positions, ${counts.partner} pure-partner, ${counts.both} both. Rule: both sell a product at the layer = competitor; a documented commercial tie at that layer (resale, runs on the other’s infrastructure, native integration) = partner; both true = both.`}
      </p>
    </Panel>
  );
}
