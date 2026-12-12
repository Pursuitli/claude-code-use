'use client';

import React, { useMemo, useState } from 'react';
import { useLang } from '@/lib/gcp/store';
import { Eyebrow, Panel, Segmented, cx } from '../../_components/ui';
import { EQ_ROWS, VENDORS, VENDOR_NAME, type EqCell, type LayerTag, type VendorId } from './data';

type Filter = 'all' | LayerTag;
const DEFAULT_ON: VendorId[] = ['gcp', 'aws', 'azure', 'dbx', 'snow'];

function MemMark({ lang }: { lang: 'zh' | 'en' }) {
  return (
    <span title={lang === 'zh' ? '產品名憑研究員記憶，當日無喺官方頁面重新核實' : 'Name from the researcher’s memory; not re-checked on a live vendor page'}
      className="ml-1 inline-flex h-[15px] items-center rounded bg-warnsoft px-1 align-[1px] text-[10px] font-semibold text-warn">?</span>
  );
}

/** Interactive product-equivalence map. Rows = capabilities, columns = vendors. */
export function Equivalence() {
  const lang = useLang();
  const zh = lang === 'zh';
  const [filter, setFilter] = useState<Filter>('all');
  const [on, setOn] = useState<VendorId[]>(DEFAULT_ON);
  const [sel, setSel] = useState<{ row: string; v: VendorId } | null>({ row: 'dw', v: 'gcp' });

  const rows = useMemo(() => EQ_ROWS.filter((r) => filter === 'all' || r.layer === filter), [filter]);
  const cols = VENDORS.filter((v) => on.includes(v.id));
  const toggle = (id: VendorId) => setOn((cur) => (cur.includes(id) ? (cur.length > 1 ? cur.filter((x) => x !== id) : cur) : VENDORS.map((v) => v.id).filter((x) => x === id || cur.includes(x))));

  const selRow = sel ? EQ_ROWS.find((r) => r.id === sel.row) : undefined;
  const selCell: EqCell | undefined = sel && selRow ? selRow.cells[sel.v] : undefined;
  const layerLabel: Record<LayerTag, string> = { data: zh ? 'Data' : 'Data', ai: 'AI', gov: zh ? '治理' : 'Governance' };

  return (
    <Panel>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Segmented<Filter> size="sm" value={filter} onChange={setFilter} options={[
          { value: 'all', label: zh ? `全部 (${EQ_ROWS.length})` : `All (${EQ_ROWS.length})` },
          { value: 'data', label: layerLabel.data }, { value: 'ai', label: layerLabel.ai }, { value: 'gov', label: layerLabel.gov },
        ]} />
        <div className="flex flex-wrap gap-1.5" role="group" aria-label={zh ? '顯示邊啲 vendor' : 'Vendors shown'}>
          {VENDORS.map((v) => {
            const active = on.includes(v.id);
            return (
              <button key={v.id} type="button" aria-pressed={active} onClick={() => toggle(v.id)}
                className={cx('rounded-full border px-2.5 py-1 text-[12px] font-medium transition-colors',
                  active ? 'border-brand/40 bg-brandsoft text-brand' : 'border-rule text-fg3 hover:text-fg')}>
                {v.short}
              </button>
            );
          })}
        </div>
      </div>
      <p className="mt-2 text-[12px] leading-snug text-fg3">
        {zh ? '撳任何一格睇成熟度、pricing 單位同注意事項。' : 'Click any cell for maturity, pricing meter and caveats.'}
        <MemMark lang={lang} /> {zh ? '= 產品名憑記憶，未喺官方頁面重新核實。「—」= 無對應產品。' : '= name from memory, not re-checked on a vendor page. “—” = no equivalent product.'}
      </p>

      {/* desktop: table */}
      <div className="mt-3 hidden overflow-x-auto rounded-lg border border-rule md:block">
        <table className="w-full border-collapse text-left text-[12.5px] leading-[1.45]" style={{ minWidth: 150 + cols.length * 150 }}>
          <thead>
            <tr className="bg-panel">
              <th className="sticky left-0 z-10 w-[150px] border-b border-rule bg-panel px-3 py-2 text-[11.5px] font-semibold text-fg">{zh ? '能力' : 'Capability'}</th>
              {cols.map((v) => <th key={v.id} className={cx('border-b border-rule px-3 py-2 text-[11.5px] font-semibold', v.id === 'gcp' ? 'text-brand' : 'text-fg')}>{v.name}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b border-rule2 last:border-0">
                <th scope="row" className="sticky left-0 z-10 bg-canvas px-3 py-2 align-top font-semibold text-fg">
                  {r.cap[lang]}
                  <span className="mt-0.5 block text-[10.5px] font-medium tracking-wide text-fg4 uppercase">{layerLabel[r.layer]}</span>
                </th>
                {cols.map((v) => {
                  const c = r.cells[v.id];
                  const active = sel?.row === r.id && sel.v === v.id;
                  if (!c) return <td key={v.id} className="px-3 py-2 align-top text-fg4">—</td>;
                  return (
                    <td key={v.id} className="p-1 align-top">
                      <button type="button" aria-pressed={active} onClick={() => setSel({ row: r.id, v: v.id })}
                        className={cx('w-full rounded-md px-2 py-1.5 text-left transition-colors', active ? 'bg-brandsoft text-fg ring-1 ring-brand/40' : 'text-fg2 hover:bg-well')}>
                        {c.name}{c.mem && <MemMark lang={lang} />}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {selRow && selCell && sel && (
        <div key={`${sel.row}-${sel.v}`} className="gc-fade mt-3 hidden rounded-lg border border-rule2 bg-panel p-3.5 md:block" aria-live="polite">
          <Eyebrow>{selRow.cap[lang]} · {VENDOR_NAME[sel.v]}</Eyebrow>
          <div className="mt-1 text-[14.5px] font-semibold text-fg">{selCell.name}{selCell.mem && <MemMark lang={lang} />}</div>
          <p className="mt-1 text-[12.5px] leading-[1.6] text-fg3">{zh ? '呢個能力係：' : 'What this capability is: '}{selRow.what[lang]}</p>
          <p className="mt-1.5 text-[13.5px] leading-[1.7] text-fg2">{selCell.note[lang]}</p>
        </div>
      )}

      {/* mobile: one card per capability */}
      <div className="mt-3 space-y-2.5 md:hidden">
        {rows.map((r) => (
          <div key={r.id} className="rounded-lg border border-rule p-3">
            <div className="flex items-baseline justify-between gap-2">
              <div className="text-[14px] font-semibold text-fg">{r.cap[lang]}</div>
              <span className="text-[10.5px] font-medium tracking-wide text-fg4 uppercase">{layerLabel[r.layer]}</span>
            </div>
            <p className="mt-0.5 text-[12px] leading-snug text-fg3">{r.what[lang]}</p>
            <dl className="mt-2 divide-y divide-rule2">
              {cols.map((v) => {
                const c = r.cells[v.id];
                const active = sel?.row === r.id && sel.v === v.id;
                return (
                  <div key={v.id} className="py-1.5">
                    <button type="button" disabled={!c} aria-expanded={active} onClick={() => setSel(active ? null : { row: r.id, v: v.id })} className="flex w-full items-baseline gap-2 text-left">
                      <dt className={cx('w-[78px] shrink-0 text-[11.5px] font-semibold', v.id === 'gcp' ? 'text-brand' : 'text-fg3')}>{v.short}</dt>
                      <dd className={cx('min-w-0 text-[12.5px] leading-[1.45]', c ? 'text-fg' : 'text-fg4')}>{c ? c.name : '—'}{c?.mem && <MemMark lang={lang} />}</dd>
                    </button>
                    {active && c && <p className="gc-fade mt-1 ml-[86px] text-[12.5px] leading-[1.6] text-fg2">{c.note[lang]}</p>}
                  </div>
                );
              })}
            </dl>
          </div>
        ))}
      </div>
    </Panel>
  );
}
