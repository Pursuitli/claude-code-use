'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import type { ComponentType } from 'react';

/* Widgets are addressed from content as '<module>/<key>' and loaded lazily,
   client-side only, so a chapter only pays for the interactives it shows. */

const LOADERS: Record<string, () => Promise<{ widgets: Record<string, ComponentType<any>> }>> = {
  foundations: () => import('./foundations'),
  products: () => import('./products'),
  bigquery: () => import('./bigquery'),
  architecture: () => import('./architecture'),
  ai: () => import('./ai'),
  competitive: () => import('./competitive'),
  partners: () => import('./partners'),
  deals: () => import('./deals'),
  roi: () => import('./roi'),
  'ai-native': () => import('./ai-native'),
  interview: () => import('./interview'),
};

const cache = new Map<string, ComponentType<any>>();

function Missing({ id }: { id: string }) {
  return <div className="rounded-lg border border-dashed border-bad/40 bg-badsoft/40 px-4 py-3 text-[13px] text-bad">Widget not found: {id}</div>;
}

function resolve(id: string): ComponentType<any> {
  const hit = cache.get(id);
  if (hit) return hit;
  const [ns, key] = id.split('/');
  const loader = LOADERS[ns];
  const C = loader
    ? dynamic(() => loader().then((m) => m.widgets[key] ?? (() => <Missing id={id} />)), {
        ssr: false,
        loading: () => <div className="h-40 animate-pulse rounded-xl border border-rule bg-panel" />,
      })
    : () => <Missing id={id} />;
  cache.set(id, C);
  return C;
}

export function Widget({ id, props }: { id: string; props?: Record<string, unknown> }) {
  const C = resolve(id);
  return <C {...(props ?? {})} />;
}
