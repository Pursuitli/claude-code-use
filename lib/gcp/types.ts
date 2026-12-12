/* ------------------------------------------------------------------
   Content model for the /gcp learning portal.

   ALL teaching content is plain serialisable data (no JSX, no functions)
   so a server page can hand one chapter to the client renderer and the
   search index can be built by walking the same objects.
------------------------------------------------------------------- */

/** Bilingual text. A bare string is shown in both languages (use it for
 *  product names, code, or zh-only body text). `zh` is Traditional Chinese
 *  (Hong Kong written style, technical terms kept in English). */
export type L = string | { zh: string; en?: string };

/** Rich text: an `L` whose strings use the mini-markdown understood by <RT>:
 *  blank line = paragraph · `- ` bullets · `1. ` numbered · **bold** · *em*
 *  · `code` · [label](https://url) · [[glossary-id]] or [[glossary-id|label]]
 *  · confidence chips [!fact] [!illus] [!conv] [!assume]. */
export type Rich = L;

/** How much to trust a statement. Rendered as a small chip. */
export type Conf = 'fact' | 'illus' | 'conv' | 'assume';

export interface Source {
  label: string;
  url: string;
  /** ISO date the page was checked, e.g. '2026-12-12'. */
  date?: string;
}

/* ---------------- diagrams (data-driven) ---------------- */

/** Colour family of a node = its stage in the enterprise data flow. */
export type Kind =
  | 'source' | 'ingest' | 'store' | 'transform' | 'analytics' | 'ai' | 'app' | 'gov' | 'neutral';

export interface FlowNode {
  id: string;
  label: L;
  sub?: L;
  kind?: Kind;
  /** Shown in the detail strip when the node is clicked. */
  note?: Rich;
}
export interface FlowEdge {
  from: string;
  to: string;
  label?: L;
  dashed?: boolean;
  /** Draw moving dots along the edge (data in motion). */
  animated?: boolean;
}
/** Left-to-right column diagram. Nodes stack vertically inside a column;
 *  edges are drawn between any two nodes. */
export interface FlowDiagram {
  title?: L;
  cols: { label?: L; nodes: FlowNode[] }[];
  edges: FlowEdge[];
  caption?: Rich;
}

/* ---------------- assessment ---------------- */

export interface QuizQ {
  q: L;
  options: L[];
  /** index into options */
  answer: number;
  explain: Rich;
}

export interface TreeQuestion {
  q: L;
  help?: Rich;
  options: { label: L; next: string }[];
}
export interface TreeResult {
  result: L;
  why: Rich;
  caveat?: Rich;
}
export interface DecisionTree {
  id: string;
  title: L;
  intro?: Rich;
  root: string;
  nodes: Record<string, TreeQuestion | TreeResult>;
}

/** Branching judgement exercise (deal scenarios, fund / stop decisions). */
export interface Scenario {
  id: string;
  title: L;
  context: Rich;
  /** optional fact table shown next to the context */
  facts?: { k: L; v: L }[];
  steps: {
    prompt: Rich;
    options: { label: L; score: 0 | 1 | 2; feedback: Rich }[];
  }[];
  debrief: Rich;
}

export type InterviewCat =
  | 'tech' | 'product' | 'partner' | 'competitive' | 'commercial' | 'leadership' | 'case';

export interface InterviewQ {
  id: string;
  cat: InterviewCat;
  q: { zh: string; en: string };
  /** What the interviewer is really testing. */
  assessing: Rich;
  /** How to reason your way to an answer (the transferable part). */
  framework: Rich;
  strong: { en: string; zh?: string };
  weak: { en: string; why: Rich };
  followups: L[];
}

/* ---------------- teaching blocks ---------------- */

/** One foundational concept, taught in the fixed sequence the learner asked for. */
export interface Concept {
  id: string;
  title: L;
  /** canonical English term, always shown */
  en: string;
  oneLine: Rich;
  /** plain-language explanation */
  plain: Rich;
  analogy: Rich;
  /** bridge from what the learner already knows (software dev / fintech / LLM apps) */
  bridge?: Rich;
  flow?: FlowDiagram;
  /** id of an interactive widget, e.g. 'foundations/rowcol' */
  widget?: string;
  example: Rich;
  why: Rich;
  relates: { label: L; note: Rich; href?: string }[];
  misconceptions: { wrong: L; right: Rich }[];
  levels: { l100: Rich; l200: Rich; l300: Rich };
  /** how Google / a partner earns from this, when relevant */
  money?: { google?: Rich; partner?: Rich };
  /** a sentence you could say in an English interview */
  say: string;
  check?: QuizQ;
  prereq?: string[];
}

/** One Google Cloud product, answering the eleven questions in the brief. */
export interface Product {
  id: string;
  name: string;
  category: L;
  tagline: L;
  /** rename / status note, e.g. "formerly Dataplex Universal Catalog" */
  status?: Rich;
  problem: Rich;
  before: Rich;
  how: Rich;
  where: Rich;
  flow?: FlowDiagram;
  widget?: string;
  useWhen: Rich[];
  notWhen: Rich[];
  alternatives: { name: string; note: Rich }[];
  pricing?: Rich;
  googleMoney: Rich;
  partnerMoney: Rich;
  pitch: {
    cfo: { zh: string; en: string };
    cto: { zh: string; en: string };
    cdo: { zh: string; en: string };
  };
  interviewQs: { q: L; a: Rich }[];
  sources: Source[];
}

export interface Matrix {
  title?: L;
  /** first column header, then one per column */
  cols: L[];
  rows: { head: L; cells: Rich[]; }[];
  caption?: Rich;
  /** highlight a column (0-based over `cols` excluding the head column) */
  highlight?: number;
}

export type Block =
  | { t: 'h'; text: L; id?: string }
  | { t: 'p'; body: Rich }
  | { t: 'callout'; kind: 'key' | 'warn' | 'tip' | 'fact' | 'illus' | 'conv' | 'assume' | 'bridge'; title?: L; body: Rich }
  | { t: 'concept'; c: Concept }
  | { t: 'product'; p: Product }
  | { t: 'flow'; d: FlowDiagram }
  | { t: 'widget'; id: string; title?: L; caption?: Rich; props?: Record<string, unknown> }
  | { t: 'matrix'; m: Matrix }
  | { t: 'tree'; tree: DecisionTree }
  | { t: 'quiz'; id: string; title?: L; questions: QuizQ[] }
  | { t: 'cards'; cols?: 2 | 3; items: { title: L; body: Rich; tag?: L; kind?: Kind }[] }
  | { t: 'steps'; items: { title: L; body: Rich }[] }
  | { t: 'levels'; l100: Rich; l200: Rich; l300: Rich }
  | { t: 'say'; audience?: L; en: string; zh?: string }
  | { t: 'scenario'; s: Scenario }
  | { t: 'interview'; q: InterviewQ }
  | { t: 'code'; lang: 'sql' | 'bash' | 'text'; code: string; caption?: Rich }
  | { t: 'details'; summary: L; blocks: Block[] }
  | { t: 'sources'; items: Source[] };

export interface Chapter {
  /** `${moduleId}/${chapterSlug}` */
  id: string;
  title: L;
  summary: Rich;
  /** estimated minutes */
  minutes: number;
  /** what the learner can do afterwards */
  outcomes: L[];
  blocks: Block[];
}

export interface GlossaryTerm {
  id: string;
  en: string;
  zh: string;
  def: { zh: string; en: string };
  /** module id it belongs to */
  mod: string;
  /** chapter id where it is taught */
  see?: string;
}

export interface Flashcard {
  id: string;
  mod: string;
  front: L;
  back: Rich;
}
