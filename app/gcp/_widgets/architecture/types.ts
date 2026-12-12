/* Typed data model of the architecture simulator. Scenario files are plain
   data so a fact can be corrected without touching the components. */
import type { Kind } from '@/lib/gcp/types';

export type B = { zh: string; en: string };
export const z = (zh: string, en: string): B => ({ zh, en });

/** The seven fixed stages (columns) plus the governance band underneath. */
export type Stage = Exclude<Kind, 'neutral'>;
export const STAGES: Exclude<Stage, 'gov'>[] = ['source', 'ingest', 'store', 'transform', 'analytics', 'ai', 'app'];

/** What Google Cloud meters on a component. */
export type Unit = 'slots' | 'bytes' | 'node' | 'vcpu' | 'gib' | 'tokens' | 'seats' | 'ops' | 'dcu' | 'pages' | 'free';
/** Where an implementation partner typically earns. */
export type SiRole = 'assess' | 'migrate' | 'pipeline' | 'model' | 'accel' | 'agent' | 'managed';
export type GovTag = 'catalog' | 'lineage' | 'rowcol' | 'keys' | 'residency' | 'perimeter' | 'dlp' | 'iam' | 'audit';

/** A Google Cloud product, described once and reused by every scenario. */
export interface Prod {
  /** short label that fits a diagram box */
  name: string;
  /** current name with the former name, shown in the detail panel */
  full: B;
  units: Unit[];
  meter: B;
  /** the mechanism: how it works and what it is good at */
  why: B;
  /** the honest alternative */
  alt: B;
  gov: B;
  tags: GovTag[];
}

export interface SimNode {
  id: string;
  stage: Stage;
  label: string;
  /** the system's role in this company */
  sub: B;
  /** key into the product library; absent = not a Google Cloud product */
  p?: string;
  /** what data it holds or produces here */
  holds: B;
  /** why this product in this scenario */
  why: B;
  alt?: B;
  /** scenario-specific governance note (the product's generic note is shown as well) */
  gov?: B;
  tags?: GovTag[];
  /** illustrative weight of the monthly Google Cloud bill; normalised over the scenario */
  share?: number;
  si?: { role: SiRole; note: B };
}

export interface SimEdge {
  from: string;
  to: string;
  /** stream = continuous, seconds · batch = scheduled, hours · req = on request, milliseconds */
  mode: 'stream' | 'batch' | 'req';
  what: B;
  /** edges that skip a column travel in a lane above or below the boxes */
  lane?: 'top' | 'bottom';
}

export type StoryKey = 'gen' | 'oltp' | 'reach' | 'xform' | 'dash' | 'agents' | 'gov' | 'products' | 'cons' | 'si';

export interface SimScenario {
  id: string;
  name: B;
  company: B;
  blurb: B;
  /** the one thing that makes this industry's architecture different */
  hard: B;
  nodes: SimNode[];
  edges: SimEdge[];
  story: { k: StoryKey; a: B; focus: string[] }[];
}
