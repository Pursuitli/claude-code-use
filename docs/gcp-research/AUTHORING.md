# Authoring guide for the /gcp learning portal

You are one of several authors working **in parallel in the same working tree** (`/home/user/claude-code-use`). Read this whole file before writing.

## The learner

One person: CEO of an enterprise tech consulting / SI firm (Opptymizer), based in Hong Kong. Strong in enterprise sales, partnerships, fintech, has run an OpenAI partner business, builds and ships AI apps himself, fluent in LLMs / agents / APIs / software development and commercial strategy. **Weak in enterprise data infrastructure** (has heard of BigQuery, Spanner, AlloyDB; never operated them). He is preparing for a senior **Google Cloud Data & AI ecosystem / partner-management** interview (APAC). Target: L100 → L200/L300, able to hold architecture, partner-strategy and executive conversations.

So: never explain what an API or an LLM is; always explain data-infrastructure terms from first principles; bridge from software/fintech/LLM-app knowledge he already has (payment ledgers, Postgres behind an app, vector stores, API rate limits, unit economics).

## Non-negotiable quality rules

1. **Accuracy over polish.** Real mechanisms, real limits. Analogies first, then the actual mechanism, and say where the analogy breaks. No oversimplification that leaves a wrong mental model.
2. **Not Google marketing.** State genuine weaknesses and when a competitor is the right answer.
3. **Facts come from the research files** in `docs/gcp-research/R1…R5*.md` (researched 2026-12-12 against live pages). Read the ones relevant to you **in full**, especially each file's "Renames & gotchas". Do not contradict them from memory. A claim tagged UNVERIFIED there must be hedged or left out. You may do a few web lookups to fill a specific gap, but do not re-research.
4. **Label confidence** inline with chips: `[!fact]` documented (give a source), `[!illus]` illustrative example/number you made up to explain a mechanism, `[!conv]` industry convention / rule of thumb, `[!assume]` inference. Fictional companies and all simulator numbers are `[!illus]`. **Never invent internal Google sales processes** or present a framework as official Google methodology; partner-program mechanics that are not public are `[!assume]` or `[!conv]`.
5. **Product names: use the current name and give the former name once**, because the job description and interviewers mix them. Key renames (details + URLs in R1/R3/R5): Dataplex Universal Catalog → **Knowledge Catalog**; BigLake → **Lakehouse** (BigLake metastore → Lakehouse runtime catalog; "cross-cloud Lakehouse" → **borderless Lakehouse**; "BigQuery Borderless Lakehouse" is the JD's phrase, not a SKU); Cloud Composer → **Managed Service for Apache Airflow**; Dataproc / Serverless Spark → **Managed Service for Apache Spark**; Looker Studio → **Data Studio**; Analytics Hub → **BigQuery sharing**; Vertex AI → Gemini Enterprise Agent Platform → **Gemini platform**; Vertex AI Studio → Agent Studio → **Studio**; Vertex AI Search → **Agent Search**; Agent Engine → **Agent Runtime**; Vector Search → **Agent Retrieval**; Agentspace → **Gemini Enterprise**; Partner Advantage → **Google Cloud Partner Network**. Where the brief/JD uses an older label (e.g. "Agent Studio", "Cloud Composer", "Dataproc"), write e.g. `Managed Service for Apache Airflow（前稱 Cloud Composer）`.
6. **Sources**: every product card and every chapter with factual claims ends with sources (`sources` field / a `{ t: 'sources' }` block) using URLs that appear in the research files (or that you fetched yourself). `date: '2026-12-12'`. Never invent a URL.
7. **No decorative UI.** Every button, slider, tab must do something real. Every calculation must be correct; state the formula in the UI or caption.

## Language

- Primary language **Traditional Chinese in natural Hong Kong written style with Cantonese flavour** (係、嘅、唔、咗、喺、點解、邊個 are welcome; keep it professional, not slangy). Keep ALL product names and technical terms in English (`OLTP`, `partition`, `slot`, `utilization`), with a Chinese gloss the first time: `分區（partition）`.
- Every learner-facing text field is bilingual `{ zh, en }`. English must be natural professional English (it is what he will say in the interview), not a literal translation. Keep fields tight: most fields 2–5 sentences. Progressive disclosure beats walls of text.
- `say`, `pitch.*.en`, interview `strong.en` are **spoken English**: what a senior person would actually say aloud. Concrete, no buzzword soup.

## Files you may touch

Only the files assigned to you in your brief. Never edit: `lib/gcp/types.ts`, `lib/gcp/curriculum.ts`, `lib/gcp/store.ts`, anything in `app/gcp/_components/`, `app/gcp/_widgets/registry.tsx`, index files, other authors' files, or anything outside `/gcp`. If you believe a shared file needs a change, do not make it: say so in your final report.

Do **not** run `next build`, `next dev`, `npm install`, or git commands (other authors share the tree; the lead builds and commits). Verify with:

```sh
cd /home/user/claude-code-use && npx tsc --noEmit -p . 2>&1 | grep -E "<your file paths>"
```

Errors in other authors' files are not yours; ignore them. Yours must be zero.

## Content model

Read `lib/gcp/types.ts` (authoritative) and `lib/gcp/curriculum.ts` (chapter list, titles). A chapter file exports `export const chapter: Chapter = { id, title, summary, minutes, outcomes, blocks }` — keep the `id` and use the title from `curriculum.ts`. Content is **plain data** (no JSX, no functions, no imports other than types and your own data).

Rich-text mini-markdown (fields typed `Rich`): blank line = paragraph; lines starting `- ` = bullets; `1. ` = numbered; `**bold**`; `` `code` ``; `[label](https://…)` external or `[label](/gcp/…/)` internal; `[[glossary-id]]` or `[[glossary-id|shown text]]` = glossary popover (only renders as a link if that id exists; ids are kebab-case of the English term, e.g. `oltp`, `columnar-storage`, `partition-pruning`); chips `[!fact] [!illus] [!conv] [!assume]`. No headings, tables or nested lists inside rich text — use blocks for those.

Block types (`Block` union): `h` (section heading; give it an `id`), `p`, `callout` (kinds key/warn/tip/bridge/fact/illus/conv/assume), `concept`, `product`, `flow`, `widget`, `matrix`, `tree`, `quiz`, `cards`, `steps`, `levels`, `say`, `scenario`, `interview`, `code`, `details`, `sources`.

- **`concept`** (`Concept`): the fixed teaching sequence. All fields matter: `oneLine`, `plain`, `analogy`, `bridge` (from his dev/fintech/LLM knowledge), `flow` and/or `widget` (every concept needs a visual), `example` (realistic business example), `why`, `relates` (2–4), `misconceptions` (2–3, the ones people really hold), `levels.l100/l200/l300` (L100 = one-liner for an executive; L200 = mechanism + trade-offs; L300 = internals, limits, failure modes, numbers), `money` where relevant, `say` (one or two spoken English sentences), `check` (one question that tests understanding, not recall; plausible distractors).
- **`product`** (`Product`): answers the eleven questions (problem, before, how, where, useWhen, notWhen, alternatives, googleMoney, partnerMoney, pitch to CFO/CTO/CDO in zh+en, interviewQs 3–5 with real answers) plus `pricing` with current list prices from research and `sources`.
- **`flow`** (`FlowDiagram`): columns of nodes, left to right, with edges. Max ~6 columns × ~4 nodes; labels short (≤ 14 Latin chars or ≤ 8 CJK chars fits best; `sub` for a second line). `kind` colours a node by data-flow stage: source / ingest / store / transform / analytics / ai / app / gov / neutral. Give important nodes a `note` (shown on click). `animated: true` on edges where data is moving.
- **`tree`** (`DecisionTree`): question nodes with options → result nodes with `why` and an honest `caveat`.
- **`scenario`** (`Scenario`): branching judgement exercise; each option has `score` 0/1/2 and feedback that explains the reasoning, not just "correct".
- **`quiz`**: end each chapter with one (5–8 questions, id like `quiz:<chapter-id>`). Test application ("a customer says X; what do you recommend?"), not definitions.
- **`matrix`**: comparison table; first col is the row head.

Chapter shape that works: a 2–3 sentence orientation `p` → a "big picture" `flow` or widget → sections (`h`) of concept/product blocks interleaved with short `p`/`callout` glue → a `say` or two → `quiz` → `sources`. Avoid long runs of `p`.

## Glossary

Your glossary file exports `terms: GlossaryTerm[]` (`{ id, en, zh, def: { zh, en }, mod, see }`) for the terms your chapters teach (8–25 terms; `see` = chapter id like `foundations/storage`). Definitions are one or two precise sentences. Optional `cards: Flashcard[]` for question-style flashcards.

## Widgets (interactive React components)

File: `app/gcp/_widgets/<module>/<YourFile>.tsx` (or the sub-file named in your brief), starting with `'use client';`, exporting `widgets: Record<string, ComponentType<any>>`. Content references them as `'<module>/<key>'` via `{ t: 'widget', id }` or `Concept.widget` / `Product.widget`. They render client-side only (no SSR), so `window` is safe.

Use the shared kit (read the files, they are short):

- `app/gcp/_components/ui.tsx`: `cx`, `RT`, `T`, `Eyebrow`, `Panel`, `Button`, `Segmented`, `Disclosure`, `Slider`, `Stat`, `SimBadge`, `ConfChip`, `fmt` (`usd`, `usdK`, `pct`, `num`, `bytes`), `SayIt`.
- `app/gcp/_components/charts.tsx`: `Bars`, `Lines`, `Legend`, `SERIES` (Recharts wrappers that already follow the chart rules).
- `app/gcp/_components/Flow.tsx`: `FlowView`, `KIND_VAR`, `KindLegend`.
- `lib/gcp/store.ts`: `useLang()`, `useT()`, `tx(l, lang)`.
- `lib/gcp/sql/engine.ts` (`useQuery(sql)`, `queryObjects`, `runSql`, `useSqlEngine`) and `lib/gcp/sql/datasets.ts` (`DATASETS`, table/column metadata): an in-browser DuckDB with fictional `bank.*`, `shop.*`, `pay.*`, `sales.*` tables, if your widget wants real query results.

Rules:

- **Styling = Tailwind v4 utilities with the portal tokens only.** Planes `bg-canvas` (page) `bg-panel` (card) `bg-well` (inset); borders `border-rule` / `border-rule2`; text `text-fg` (headings) `text-fg2` (body) `text-fg3` (secondary) `text-fg4` (faint); accent `text-brand` `bg-brand` `bg-brandsoft` `text-onbrand`; status `text-ok/warn/bad` with `bg-oksoft/warnsoft/badsoft`. In SVG use `var(--color-fg)`, `var(--color-rule)`, `var(--color-k-store)` etc. (see `app/gcp/gcp.css`). **No hard-coded hex colours**; everything must read correctly in light AND dark mode. Typical sizes: body 13.5–14.5px, labels 11.5–12.5px, `rounded-xl border border-rule` cards.
- Colour encodes meaning: stage colours `k-*` for data-flow stages, chart series `SERIES[i]` in fixed order, status colours only for status. Text never wears a series colour. One y-axis per chart. Legend when ≥ 2 series.
- **Responsive**: works at 375px wide. Wide SVGs go in `overflow-x-auto` with a `minWidth`; grids collapse (`grid sm:grid-cols-2`). SVG text ≥ 9.5px at rendered size.
- Bilingual: all visible strings via `useLang()` (`lang === 'zh' ? … : …`).
- Simulations carry `<SimBadge />` and say what is simulated. Show the formula behind any number. Respect `prefers-reduced-motion` for animation (CSS classes `gc-flowing`, `gc-pulse`, `gc-fade` already do).
- Keep each widget self-contained and under ~350 lines; prefer several focused widgets over one giant one. No new npm dependencies (available: react, recharts, lucide-react).

## Final report

When done, reply with: files written, counts (concepts / products / widgets / quiz questions / glossary terms), anything you could not verify, and any shared-file change you think the lead should make. Keep it under 15 lines.

## Terms of art are written in English (owner, 2026-12-12)

In the Chinese text, Cantonese carries only the grammar: particles, connectives and everyday
verbs. Every technical or business term is written in English, the way people at Google say
it: "data warehouse", never 數據倉; "partition", "governance", "pipeline", "consumption",
"funding", "gross margin". The glossary keeps the Chinese name of each term as a gloss.
`scripts/gcp-english-terms.py` applies the rule to all content and widgets; run it from the
repo root after adding content (it is idempotent) and extend its list when a new term appears.
