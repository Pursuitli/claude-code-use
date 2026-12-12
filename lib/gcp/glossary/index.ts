import type { GlossaryTerm, Flashcard } from '../types';
import * as f1 from './parts/f1';
import * as f2 from './parts/f2';
import * as f3 from './parts/f3';
import * as p1 from './parts/p1';
import * as p2 from './parts/p2';
import * as p3 from './parts/p3';
import * as bq1 from './parts/bq1';
import * as bq2 from './parts/bq2';
import * as arch from './parts/arch';
import * as ai from './parts/ai';
import * as comp from './parts/comp';
import * as partners from './parts/partners';
import * as dealsroi from './parts/dealsroi';
import * as ainative from './parts/ainative';
import * as interview from './parts/interview';
import * as core from './parts/core';

const PARTS = [f1, f2, f3, p1, p2, p3, bq1, bq2, arch, ai, comp, partners, dealsroi, ainative, interview, core];

const seen = new Set<string>();
export const GLOSSARY: GlossaryTerm[] = PARTS.flatMap((m) => m.terms)
  .filter((t) => (seen.has(t.id) ? false : (seen.add(t.id), true)))
  .sort((a, b) => a.en.localeCompare(b.en));
export const GLOSSARY_BY_ID: Record<string, GlossaryTerm> = Object.fromEntries(GLOSSARY.map((t) => [t.id, t]));
export const EXTRA_CARDS: Flashcard[] = PARTS.flatMap((m) => m.cards);
