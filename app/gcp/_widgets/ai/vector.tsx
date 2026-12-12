'use client';
import React, { useMemo, useState } from 'react';
import { cx, Panel, Segmented, SimBadge, Eyebrow } from '../../_components/ui';
import { B, b, Meter, useZ } from './kit';

type Opt = 'search' | 'retrieval' | 'bq' | 'alloy' | 'spanner';
const OPTS: Record<Opt, { name: string; what: B; caveat: B }> = {
  search: { name: 'Agent Search',
    what: b('全 managed：connector、解析、切 chunk、embedding、ACL、ranking 一手包辦。你唔使見到 vector。', 'Fully managed: connectors, parsing, chunking, embeddings, ACLs and ranking in one service. You never see a vector.'),
    caveat: b('控制權最少：chunk 策略、embedding model、排序邏輯可調嘅位有限；按 query 計錢，量大要計數。', 'Least control: limited say over chunking, embedding model and ranking logic; priced per query, so do the sums at volume.') },
  retrieval: { name: 'Agent Retrieval',
    what: b('專用 vector database （前稱 Vertex AI Vector Search）。自己帶 embedding，攞低 latency、大規模 ANN。', 'The purpose-built vector database (formerly Vertex AI Vector Search). Bring your own embeddings for low-latency ANN at scale.'),
    caveat: b('Vector 同業務 data 分開兩度：要自己同步，亦唔可以同業務表做 SQL join。', 'Vectors live apart from business data: you own the sync, and you cannot SQL-join to business tables.') },
  bq: { name: 'BigQuery VECTOR_SEARCH',
    what: b('Vector 係 data warehouse 入面一個 column。同幾十億行業務 data join、filter、aggregate，一句 SQL 搞掂。', 'The vector is just a column in the warehouse. Join, filter and aggregate against billions of business rows in one SQL statement.'),
    caveat: b('係analytics engine，唔係 serving engine：每個 query 以秒計，唔啱面向 user 嘅 real-time query。Vector index 喺 Standard edition 用唔到。', 'An analytical engine, not a serving engine: queries take seconds, so it is wrong for user-facing lookups. Vector indexes are not available on Standard edition.') },
  alloy: { name: 'AlloyDB (ScaNN index)',
    what: b('Vector 同 transaction data 喺同一個 PostgreSQL：同一個 transaction 寫入，SQL filter + vector search 一齊做。', 'Vectors sit in the same PostgreSQL as transactional data: written in the same transaction, with SQL filters and vector search in one query.'),
    caveat: b('單一 primary 寫入，scale 靠加大機同 read pool；有固定嘅 instance 成本。', 'Single-primary writes, scaling by bigger machines and read pools; a fixed instance cost floor.') },
  spanner: { name: 'Spanner vector search',
    what: b('Data 已經喺 Spanner（全球一致、horizontal scaling）就用佢：KNN + ANN，同埋 Graph、全文搜尋喺同一個庫。', 'Use it when the data already lives in Spanner (globally consistent, horizontally scaled): KNN + ANN alongside Graph and full-text search in one database.'),
    caveat: b('Vector search 要 Enterprise edition 或以上；為咗 vector 先搬去 Spanner 唔抵。', 'Vector search needs Enterprise edition or higher; migrating to Spanner just for vectors is not worth it.') },
};
const ORDER: Opt[] = ['search', 'retrieval', 'bq', 'alloy', 'spanner'];

interface Choice { v: string; label: B; pts: Partial<Record<Opt, number>>; why: B }
interface Q { id: string; q: B; choices: Choice[] }

const QS: Q[] = [
  { id: 'home', q: b('要搜尋嘅 data 而家喺邊？', 'Where does the data to be searched live today?'), choices: [
    { v: 'docs', label: b('文件（Drive、SharePoint、PDF）', 'Documents (Drive, SharePoint, PDFs)'), pts: { search: 3, retrieval: 1 }, why: b('文件未入 database：有 connector 同解析嘅 managed 服務慳最多功夫', 'Documents are not in a database: a managed service with connectors and parsing saves the most work') },
    { v: 'bq', label: b('BigQuery', 'BigQuery'), pts: { bq: 3 }, why: b('Data 已喺 BigQuery：喺原地加 vector 欄，唔使搬', 'Data is already in BigQuery: add a vector column in place, move nothing') },
    { v: 'pg', label: b('PostgreSQL／AlloyDB', 'PostgreSQL / AlloyDB'), pts: { alloy: 3 }, why: b('Data 已喺 PostgreSQL：AlloyDB vector 同 transaction data 同庫', 'Data is already in PostgreSQL: AlloyDB keeps vectors beside transactional rows') },
    { v: 'sp', label: b('Spanner', 'Spanner'), pts: { spanner: 3 }, why: b('Data 已喺 Spanner：就地用，唔好另起一個庫', 'Data is already in Spanner: use it in place rather than add a store') },
    { v: 'none', label: b('未有／全新', 'Nowhere yet / greenfield'), pts: { search: 1, retrieval: 1, alloy: 1 }, why: b('冇 data 重力，按其他條件揀', 'No data gravity; the other answers decide') },
  ] },
  { id: 'lat', q: b('Query latency 要求？', 'Query latency requirement?'), choices: [
    { v: 'fast', label: b('Real-time （約 100 ms 內，面向 user）', 'Interactive (about 100 ms, user-facing)'), pts: { retrieval: 3, alloy: 2, spanner: 2, search: 1, bq: -3 }, why: b('Real-time serving：專用 vector 庫同營運 database 啱；BigQuery 以秒計，扣分', 'Interactive serving suits the vector database and operational databases; BigQuery answers in seconds, so it loses points') },
    { v: 'sec', label: b('幾秒可以（chat、內部工具）', 'A few seconds is fine (chat, internal tools)'), pts: { search: 1, bq: 1, alloy: 1, spanner: 1, retrieval: 1 }, why: b('幾秒內：全部都做到', 'Within seconds: all five can do it') },
    { v: 'batch', label: b('Batch （分析、dedup、clustering）', 'Batch (analytics, dedup, clustering)'), pts: { bq: 3 }, why: b('Batch 分析：data warehouse 嘅強項', 'Batch analytics is what a warehouse is for') },
  ] },
  { id: 'join', q: b('要唔要同業務 data SQL join／filter？', 'Do you need SQL joins / filters against business data?'), choices: [
    { v: 'no', label: b('唔使，純語意搜尋', 'No, pure semantic search'), pts: { search: 1, retrieval: 1 }, why: b('純語意搜尋：專用服務最簡單', 'Pure semantic search: the dedicated services are simplest') },
    { v: 'meta', label: b('簡單 metadata filter', 'Simple metadata filters'), pts: { retrieval: 1, alloy: 1, spanner: 1, bq: 1, search: 1 }, why: b('簡單 filter：全部都支援', 'Simple filters: all five support them') },
    { v: 'rich', label: b('要，複雜 join（例如只搜「有存貨、呢個客買得」嘅產品）', 'Yes, rich joins (e.g. only products in stock that this customer may buy)'), pts: { alloy: 3, bq: 3, spanner: 2, retrieval: -2, search: -2 }, why: b('複雜 join：vector 要同 data 喺同一個 SQL engine；獨立 vector 庫扣分', 'Rich joins: vectors must sit in the same SQL engine as the data; standalone vector stores lose points') },
  ] },
  { id: 'fresh', q: b('新 data 幾耐要搜得到？', 'How quickly must new data be searchable?'), choices: [
    { v: 'day', label: b('每日更新得', 'Daily is fine'), pts: { bq: 1, search: 1 }, why: b('每日更新：batch pipeline 夠用', 'Daily refresh: a batch pipeline is enough') },
    { v: 'min', label: b('幾分鐘內', 'Within minutes'), pts: { retrieval: 1, alloy: 1, spanner: 1 }, why: b('分鐘級：要支援 streaming 更新嘅 index', 'Minutes: needs an index that takes streaming updates') },
    { v: 'txn', label: b('即刻，同 transaction 一致', 'Immediately, consistent with the transaction'), pts: { alloy: 3, spanner: 3, bq: -1, search: -1 }, why: b('Transaction 一致：vector 要同行 data 喺同一個 transaction 寫入，只有營運 database 做到', 'Transactional consistency: the vector must be written in the same transaction as the row, which only an operational database does') },
  ] },
  { id: 'size', q: b('大約幾多個 vector？', 'Roughly how many vectors?'), choices: [
    { v: 's', label: b('少過 100 萬', 'Under 1 million'), pts: { alloy: 1, search: 1 }, why: b('細規模：乜都得，揀最少新組件嗰個', 'Small: anything works, so pick the option that adds the fewest components') },
    { v: 'm', label: b('100 萬至 1 億', '1 million to 100 million'), pts: {}, why: b('中規模：規模唔係決定因素', 'Mid-size: scale is not the deciding factor') },
    { v: 'l', label: b('超過 10 億', 'Over 1 billion'), pts: { retrieval: 3, bq: 2, spanner: 1 }, why: b('十億級：專用 vector 庫同 data warehouse 最穩陣', 'Billions: the vector database and the warehouse are the safest bets') },
  ] },
  { id: 'team', q: b('團隊想唔想自己管 pipeline（解析、chunk、embedding、ACL）？', 'Does the team want to own the pipeline (parsing, chunking, embeddings, ACLs)?'), choices: [
    { v: 'no', label: b('唔想，要快 go-live', 'No, we want speed to production'), pts: { search: 4 }, why: b('唔想砌 pipeline：managed retrieval 幫你全包', 'No appetite for building the pipeline: managed retrieval does all of it') },
    { v: 'yes', label: b('想，要完全控制', 'Yes, we want full control'), pts: { retrieval: 1, alloy: 1, bq: 1, spanner: 1, search: -1 }, why: b('要控制：自己揀 embedding 同 index', 'Wants control: choose your own embeddings and index') },
  ] },
];

const DEFAULT: Record<string, string> = { home: 'bq', lat: 'sec', join: 'rich', fresh: 'day', size: 'm', team: 'yes' };

export function VectorChoice() {
  const z = useZ();
  const [ans, setAns] = useState<Record<string, string>>(DEFAULT);

  const res = useMemo(() => {
    const score: Record<Opt, number> = { search: 0, retrieval: 0, bq: 0, alloy: 0, spanner: 0 };
    const reasons: Record<Opt, { pts: number; why: B }[]> = { search: [], retrieval: [], bq: [], alloy: [], spanner: [] };
    for (const q of QS) {
      const c = q.choices.find((x) => x.v === ans[q.id]);
      if (!c) continue;
      for (const o of ORDER) {
        const p = c.pts[o] ?? 0;
        if (p !== 0) { score[o] += p; reasons[o].push({ pts: p, why: c.why }); }
      }
    }
    const ranked = [...ORDER].sort((a, c) => score[c] - score[a]);
    return { score, reasons, ranked, max: Math.max(1, ...ORDER.map((o) => score[o])) };
  }, [ans]);

  const top = res.ranked[0]; const second = res.ranked[1];
  const close = res.score[top] - res.score[second] <= 1;

  return (
    <Panel>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Eyebrow>{z('我啲 vector 應該住喺邊？', 'Where should my vectors live?')}</Eyebrow>
        <SimBadge>{z('示意啟發式 · 唔係官方 sizing', 'Illustrative heuristic · not official sizing')}</SimBadge>
      </div>
      <div className="mt-3 grid gap-5 lg:grid-cols-2">
        <div className="space-y-3.5">
          {QS.map((q) => (
            <div key={q.id}>
              <div className="text-[12.5px] font-medium text-fg2">{z(q.q)}</div>
              <Segmented className="mt-1" size="sm" value={ans[q.id]} onChange={(v) => setAns((a) => ({ ...a, [q.id]: v }))}
                options={q.choices.map((c) => ({ value: c.v, label: z(c.label) }))} />
            </div>
          ))}
        </div>
        <div>
          <div className="rounded-lg border border-brand/40 bg-brandsoft/60 p-3.5">
            <div className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-brand">{z('建議', 'Recommendation')}</div>
            <div className="mt-0.5 text-[16px] font-semibold text-fg">{OPTS[top].name}</div>
            <p className="mt-1 text-[13.5px] leading-[1.6] text-fg2">{z(OPTS[top].what)}</p>
            <ul className="mt-2 space-y-1 text-[12.5px] leading-snug text-fg2">
              {res.reasons[top].filter((r) => r.pts > 0).map((r, i) => <li key={i} className="flex gap-1.5"><span className="gc-num shrink-0 font-semibold text-ok">+{r.pts}</span><span>{z(r.why)}</span></li>)}
              {res.reasons[top].filter((r) => r.pts < 0).map((r, i) => <li key={`n${i}`} className="flex gap-1.5"><span className="gc-num shrink-0 font-semibold text-bad">{r.pts}</span><span>{z(r.why)}</span></li>)}
            </ul>
            <p className="mt-2 text-[12.5px] leading-snug text-fg3"><span className="font-semibold">{z('代價：', 'The cost: ')}</span>{z(OPTS[top].caveat)}</p>
            {close && <p className="mt-2 rounded border border-warn/40 bg-warnsoft px-2 py-1.5 text-[12.5px] leading-snug text-fg2">{z(`同第二位 ${OPTS[second].name} 只差 ${res.score[top] - res.score[second]} 分：兩個都合理，由團隊技能同現有 contract 決定。`, `Only ${res.score[top] - res.score[second]} point(s) ahead of ${OPTS[second].name}: both are defensible; team skills and existing contracts decide.`)}</p>}
          </div>
          <div className="mt-3 space-y-2">
            {res.ranked.map((o) => (
              <div key={o} className="grid grid-cols-[150px_1fr_28px] items-center gap-2 text-[12.5px]">
                <span className={cx('truncate', o === top ? 'font-semibold text-fg' : 'text-fg2')}>{OPTS[o].name}</span>
                <Meter value={Math.max(0, res.score[o])} max={res.max} tone={o === top ? 'brand' : undefined} />
                <span className="gc-num text-right font-semibold text-fg">{res.score[o]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-3 text-[11.5px] leading-snug text-fg3">
        {z('公式：每個選項嘅分數 = 六條題目所揀答案嘅分數相加（每條 −3 至 +4），棒長 = 分數 ÷ 最高分。分數係作者嘅經驗法則，用嚟顯示 trade-off，唔係 benchmark。真實選型要用自己嘅 data 量同 query 做測試。',
          'Formula: each option\'s score = the sum of points from the six selected answers (−3 to +4 each); bar length = score ÷ top score. The points are the author\'s rule of thumb to expose the trade-offs, not a benchmark. Real selection needs a test with your own volume and queries.')}
      </p>
    </Panel>
  );
}
