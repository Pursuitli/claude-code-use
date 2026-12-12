'use client';

import React, { useEffect, useState } from 'react';
import { Check, Download, WifiOff } from 'lucide-react';
import { useLang } from '@/lib/gcp/store';

const CACHE = 'gcp-offline-v1';
const KEY = 'gcp-offline';
type Saved = { build: string; at: string; engine: boolean };
type Item = { url: string; bytes: number };

/** Registers the offline worker. Mounted once by the shell. */
export function useOfflineWorker() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) return;
    navigator.serviceWorker.register('/gcp-sw.js', { scope: '/gcp/' }).catch(() => { /* offline stays unavailable */ });
  }, []);
}

async function pool<T>(items: T[], n: number, job: (t: T) => Promise<void>) {
  let i = 0;
  await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const it = items[i++]; await job(it); } }));
}

export function OfflineCard() {
  const zh = useLang() === 'zh';
  const [saved, setSaved] = useState<Saved | null>(null);
  const [state, setState] = useState<'idle' | 'busy' | 'error'>('idle');
  const [pct, setPct] = useState(0);
  const [failed, setFailed] = useState(0);
  const [supported, setSupported] = useState(true);
  const [online, setOnline] = useState(true);

  useEffect(() => {
    setSupported('serviceWorker' in navigator && 'caches' in window);
    try { const raw = localStorage.getItem(KEY); if (raw) setSaved(JSON.parse(raw)); } catch { /* ignore */ }
    const sync = () => setOnline(navigator.onLine);
    sync(); window.addEventListener('online', sync); window.addEventListener('offline', sync);
    return () => { window.removeEventListener('online', sync); window.removeEventListener('offline', sync); };
  }, []);

  async function download() {
    setState('busy'); setPct(0); setFailed(0);
    try {
      await navigator.serviceWorker.ready;
      const m: { build: string; pages: string[]; data: string[]; assets: Item[]; engine: Item[] } =
        await (await fetch('/gcp/offline-manifest.json/', { cache: 'no-store' })).json();
      const items: Item[] = [...m.pages.map((url) => ({ url, bytes: 60_000 })), ...m.data.map((url) => ({ url, bytes: 200_000 })), ...m.assets, ...m.engine];
      const total = items.reduce((a, b) => a + b.bytes, 0);
      const cache = await caches.open(CACHE);
      let got = 0; let bad = 0;
      await pool(items, 5, async (it) => {
        try {
          const res = await fetch(it.url, { cache: 'reload' });
          if (!res.ok) throw new Error(String(res.status));
          await cache.put(it.url, res);
        } catch { bad += 1; setFailed(bad); }
        got += it.bytes; setPct(Math.round((got / total) * 100));
      });
      if (bad > 0) { setState('error'); return; }
      const s: Saved = { build: m.build, at: new Date().toISOString(), engine: m.engine.length > 0 };
      localStorage.setItem(KEY, JSON.stringify(s)); setSaved(s); setState('idle');
      try { await navigator.storage?.persist?.(); } catch { /* best effort */ }
    } catch { setState('error'); }
  }

  const when = saved ? new Date(saved.at).toLocaleString(zh ? 'zh-HK' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' }) : '';
  return (
    <section className="mt-10 rounded-xl border border-rule bg-panel p-5">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brandsoft text-brand">
          {saved ? <Check className="h-4.5 w-4.5" /> : <WifiOff className="h-4.5 w-4.5" />}
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-[15px] font-semibold text-fg">{zh ? '離線閱讀（搭飛機用）' : 'Read offline (for flights)'}</h2>
          <p className="mt-1 text-[13px] leading-[1.65] text-fg2">
            {zh
              ? '有 network 嘅時候撳一次，全部章節、互動組件同 SQL 實驗室都會存喺呢部機嘅呢個瀏覽器度，之後飛行模式都開到。大約 45 MB，建議用 Wi-Fi。'
              : 'Press once while you are online. Every chapter, every interactive and the SQL lab are stored in this browser on this device and then open in flight mode. About 45 MB; Wi-Fi recommended.'}
          </p>
          {!supported && <p className="mt-2 text-[13px] text-bad">{zh ? '呢個瀏覽器唔支援離線 storage （例如私人瀏覽模式）。請用一般模式嘅 Safari 或 Chrome。' : 'This browser cannot store pages offline (private browsing, for example). Use Safari or Chrome in normal mode.'}</p>}
          {supported && (
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <button type="button" disabled={state === 'busy' || !online} onClick={download}
                className="inline-flex items-center gap-2 rounded-lg bg-brand px-3.5 py-2 text-[13px] font-semibold text-onbrand disabled:opacity-50">
                <Download className="h-4 w-4" />
                {state === 'busy' ? (zh ? `下載緊… ${pct}%` : `Downloading… ${pct}%`) : saved ? (zh ? '重新下載最新版' : 'Download the latest again') : (zh ? '下載離線版' : 'Download for offline')}
              </button>
              {saved && state !== 'busy' && <span className="text-[12.5px] text-ok">{zh ? `已存好 · ${when}` : `Saved · ${when}`}</span>}
              {!online && <span className="text-[12.5px] text-fg3">{zh ? '而家離線：睇緊嘅係已存版本' : 'You are offline: this is the saved copy'}</span>}
            </div>
          )}
          {state === 'busy' && <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-well"><div className="h-full rounded-full bg-brand transition-[width]" style={{ width: `${pct}%` }} /></div>}
          {state === 'error' && <p className="mt-2 text-[13px] text-bad">{zh ? `有 ${failed || '啲'} 個 file 下載唔到，離線版未齊。請檢查 network 再撳一次。` : `${failed || 'Some'} files could not be downloaded, so the offline copy is incomplete. Check the connection and press again.`}</p>}
          <p className="mt-3 text-[12px] leading-[1.6] text-fg3">
            {zh
              ? '留意：每部機、每個瀏覽器要各自下載；清除瀏覽器資料會連離線版一齊清走。上機前請開飛行模式試開一兩章。'
              : 'Note: each device and each browser needs its own download, and clearing browser data removes it. Before boarding, switch on flight mode and open a chapter or two to check.'}
          </p>
        </div>
      </div>
    </section>
  );
}
