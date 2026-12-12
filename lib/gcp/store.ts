'use client';
import { useSyncExternalStore } from 'react';
import type { L } from './types';

/* Learner state, kept in localStorage under one key. */

export type Lang = 'zh' | 'en';
export type Theme = 'light' | 'dark' | 'system';

export interface Bookmark { id: string; title: string; href: string; at: number }

export interface State {
  lang: Lang;
  theme: Theme;
  /** chapter id -> completed timestamp */
  done: Record<string, number>;
  /** concept / product / interview-question ids marked as understood */
  learned: Record<string, number>;
  /** quiz id -> best result */
  quiz: Record<string, { score: number; total: number }>;
  bookmarks: Bookmark[];
  /** flashcard id -> Leitner box 0..3 (3 = known) */
  cards: Record<string, number>;
  last?: string;
}

const KEY = 'gcp-portal-v1';
const DEFAULT: State = { lang: 'zh', theme: 'system', done: {}, learned: {}, quiz: {}, bookmarks: [], cards: {} };

let state: State = DEFAULT;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === 'undefined') return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) state = { ...DEFAULT, ...JSON.parse(raw) };
  } catch { /* private mode: keep defaults */ }
}

function emit() {
  try { window.localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* ignore */ }
  listeners.forEach((l) => l());
}

export function update(fn: (s: State) => State) {
  load();
  state = fn(state);
  emit();
}

function subscribe(cb: () => void) {
  load();
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY && e.newValue) { try { state = { ...DEFAULT, ...JSON.parse(e.newValue) }; cb(); } catch { /* ignore */ } }
  };
  window.addEventListener('storage', onStorage);
  return () => { listeners.delete(cb); window.removeEventListener('storage', onStorage); };
}

/** Subscribe to the whole learner state. Server render sees the defaults. */
export function useStore(): State {
  return useSyncExternalStore(subscribe, () => { load(); return state; }, () => DEFAULT);
}

export function useLang(): Lang { return useStore().lang; }

/** Resolve bilingual text for a language; falls back to zh. */
export function tx(l: L | undefined, lang: Lang): string {
  if (l == null) return '';
  if (typeof l === 'string') return l;
  return lang === 'en' ? l.en ?? l.zh : l.zh;
}

/** Hook form: const t = useT(); t(label) */
export function useT() {
  const lang = useLang();
  return (l: L | undefined) => tx(l, lang);
}

export const actions = {
  setLang: (lang: Lang) => update((s) => ({ ...s, lang })),
  setTheme: (theme: Theme) => update((s) => ({ ...s, theme })),
  toggleDone: (id: string) => update((s) => {
    const done = { ...s.done };
    if (done[id]) delete done[id]; else done[id] = Date.now();
    return { ...s, done };
  }),
  toggleLearned: (id: string) => update((s) => {
    const learned = { ...s.learned };
    if (learned[id]) delete learned[id]; else learned[id] = Date.now();
    return { ...s, learned };
  }),
  recordQuiz: (id: string, score: number, total: number) => update((s) => {
    const prev = s.quiz[id];
    if (prev && prev.total === total && prev.score >= score) return s;
    return { ...s, quiz: { ...s.quiz, [id]: { score, total } } };
  }),
  toggleBookmark: (b: Omit<Bookmark, 'at'>) => update((s) => {
    const has = s.bookmarks.some((x) => x.id === b.id);
    return { ...s, bookmarks: has ? s.bookmarks.filter((x) => x.id !== b.id) : [{ ...b, at: Date.now() }, ...s.bookmarks] };
  }),
  setCard: (id: string, box: number) => update((s) => ({ ...s, cards: { ...s.cards, [id]: Math.max(0, Math.min(3, box)) } })),
  setLast: (id: string) => update((s) => (s.last === id ? s : { ...s, last: id })),
  reset: () => update((s) => ({ ...DEFAULT, lang: s.lang, theme: s.theme })),
};
