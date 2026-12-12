'use client';
import React, { useState } from 'react';
import { cx, Panel, Button, Eyebrow } from '../../_components/ui';
import { B, b, Field, useZ } from './kit';

type Fail = 'stale' | 'table' | 'acl' | 'cite';
interface Stage { id: string; phase: 'index' | 'query'; name: B; what: B; perm: B | null; gcp: string; fails: Partial<Record<Fail, B>> }

const FAILS: Record<Fail, { name: B; symptom: B; fix: B }> = {
  stale: { name: b('過期 index', 'Stale index'),
    symptom: b('答案引用上個月已經改咗嘅 policy；源文件其實已更新。', 'The answer quotes a policy that changed last month; the source document was already updated.'),
    fix: b('Incremental 同步連刪除一齊同步；監察「源頭更新時間 vs index 時間」；答案顯示文件日期。', 'Incremental sync that also propagates deletes; monitor source-modified vs indexed time; show document dates in answers.') },
  table: { name: b('表格結構冇咗', 'Lost table structure'),
    symptom: b('問「50 歲嘅保費係幾多」，答咗隔籬嗰格嘅數。', 'Asked "what is the premium at age 50", it answers with the neighbouring cell.'),
    fix: b('用識版面嘅 parser（Layout Parser）將表格保留做結構；表頭跟住每個 chunk；真正嘅表格 data 放入 database 用 SQL 問。', 'A layout-aware parser (Layout Parser) that keeps tables as structure; headers travel with each chunk; truly tabular data goes in a database and is asked in SQL.') },
  acl: { name: b('Permission 洩漏', 'ACL leak'),
    symptom: b('初級員工問到管理層薪酬 file 嘅內容。', 'A junior employee gets content from the executive-pay file.'),
    fix: b('同步時連 ACL 同群組成員一齊攞；retrieval 時以 user identity filter （pre-filter）；絕對唔好靠 prompt 叫 model「唔好講」。', 'Sync ACLs and group membership with the content; filter as the user at retrieval (pre-filter); never rely on a prompt telling the model not to say it.') },
  cite: { name: b('冇引用', 'No citation'),
    symptom: b('答案睇落啱，但冇人講得出出自邊份文件，compliance 唔收貨。', 'The answer looks right but nobody can say which document it came from, so compliance rejects it.'),
    fix: b('Chunk 保留來源 metadata（文件、頁、段）；生成時要求逐句引用；用 check-grounding 驗證每句有冇支持。', 'Chunks keep source metadata (document, page, section); require per-claim citations at generation; verify support with a grounding check.') },
};

const STAGES: Stage[] = [
  { id: 'sync', phase: 'index', name: b('1 連接同同步', '1 Connect & sync'),
    what: b('Connector 由源系統（SharePoint、Drive、Confluence）拉內容，連埋每份文件嘅 ACL 同群組成員。', 'Connectors pull content from source systems (SharePoint, Drive, Confluence) together with each document\'s ACL and group membership.'),
    perm: b('Permission 喺呢度「收集」：ACL 同內容一齊入 index。', 'Permissions are captured here: the ACL enters the index with the content.'),
    gcp: 'Agent Search / Gemini Enterprise connectors',
    fails: { stale: b('源頭：同步 scheduling 太疏，或者冇同步刪除同 permission 變更。', 'Origin: sync runs too rarely, or does not propagate deletes and permission changes.'), acl: b('源頭之一：只同步內容，冇同步 ACL。', 'One origin: content was synced without its ACL.') } },
  { id: 'parse', phase: 'index', name: b('2 解析同切 chunk', '2 Parse & chunk'),
    what: b('將 PDF、scan 件、簡報變成文字同結構，再切成 retrieval 單位。', 'Turn PDFs, scans and slides into text and structure, then cut them into retrieval units.'),
    perm: null, gcp: 'Layout Parser · AI.PARSE_DOCUMENT / AI.CHUNK_DOCUMENT (BigQuery)',
    fails: { table: b('源頭：按固定字數切，表格同表頭被切開。', 'Origin: fixed-size chunking separates table cells from their headers.'), cite: b('源頭之一：chunk 冇帶住文件名、頁碼。', 'One origin: chunks do not carry document name and page.') } },
  { id: 'embed', phase: 'index', name: b('3 Embedding 同建 index', '3 Embed & index'),
    what: b('每個 chunk 計 vector，連關鍵字 index 一齊建（hybrid 要兩樣）。', 'Compute a vector per chunk and build a keyword index alongside (hybrid needs both).'),
    perm: null, gcp: 'Gemini Embedding · Agent Retrieval / BigQuery / AlloyDB',
    fails: { stale: b('次要源頭：換咗 embedding model 但冇重建 index。', 'Secondary origin: the embedding model changed but the index was not rebuilt.') } },
  { id: 'query', phase: 'query', name: b('4 理解問題', '4 Understand the query'),
    what: b('改寫問題、拆解多步問題、決定要搵文件定係要問 database。', 'Rewrite the question, decompose multi-step ones, decide whether to search documents or query a database.'),
    perm: null, gcp: 'Gemini (query rewrite / routing)', fails: {} },
  { id: 'retrieve', phase: 'query', name: b('5 retrieval （hybrid）', '5 Retrieve (hybrid)'),
    what: b('Vector （語意）+ 關鍵字（型號、contract 編號、人名）一齊搵，再合併。', 'Vector (meaning) plus keyword (part numbers, contract IDs, names) searched together, then merged.'),
    perm: b('Permission 喺呢度「執行」：以 user identity filter，user 冇權睇嘅 chunk 唔會返回。', 'Permissions are enforced here: results are filtered as the user, so chunks the user may not read are never returned.'),
    gcp: 'Agent Search · AI.SEARCH (BigQuery hybrid)',
    fails: { acl: b('源頭：冇用 user identity filter，或者攞咗 top-k 先至 filter。', 'Origin: no per-user filter, or filtering only after taking the top-k.') } },
  { id: 'rerank', phase: 'query', name: b('6 重新排序', '6 Rerank'),
    what: b('用較貴但較準嘅 model，將幾十個候選重新排，淨返最相關嘅幾個入 context。', 'A costlier, more accurate model reorders a few dozen candidates and keeps only the most relevant for the context.'),
    perm: null, gcp: 'Ranking API · AI.RANK', fails: {} },
  { id: 'gen', phase: 'query', name: b('7 生成連引用', '7 Generate with citations'),
    what: b('Model 只根據 retrieval 到嘅內容作答，每個結論指返去來源。', 'The model answers only from what was retrieved and points each claim back to its source.'),
    perm: b('太遲：內容入咗 context 之後，prompt 攔唔住洩漏。', 'Too late: once content is in the context, no prompt reliably stops a leak.'),
    gcp: 'Grounded generation API · Gemini',
    fails: { cite: b('源頭：冇要求引用，或者引用冇驗證。', 'Origin: citations were not required, or not verified.') } },
  { id: 'check', phase: 'query', name: b('8 驗證同評估', '8 Check & evaluate'),
    what: b('檢查每句有冇來源支持；記錄 trace；定期用評估集跑回歸。', 'Check each sentence for support; log the trace; rerun the evaluation set regularly.'),
    perm: null, gcp: 'Check-grounding API · Agent evaluation · Unified Trace Viewer',
    fails: { stale: b('喺呢度先「見到」徵狀，但源頭喺第 1 步。', 'The symptom is seen here, but the origin is step 1.') } },
];

export function RagPipeline() {
  const z = useZ();
  const [i, setI] = useState(0);
  const [fail, setFail] = useState<Fail | null>(null);
  const st = STAGES[i];

  return (
    <Panel>
      <Eyebrow>{z('企業 RAG pipeline：逐步行', 'Enterprise RAG pipeline: step through it')}</Eyebrow>
      <div className="mt-3">
        <div className="text-[12px] font-medium text-fg3">{z('揀一個失效模式，睇佢喺邊一步種低：', 'Pick a failure mode to see where it originates:')}</div>
        <div className="mt-1 flex flex-wrap gap-1.5">
          {(Object.keys(FAILS) as Fail[]).map((f) => (
            <button key={f} type="button" aria-pressed={fail === f} onClick={() => setFail(fail === f ? null : f)}
              className={cx('rounded-lg border px-2.5 py-1 text-[12.5px] font-medium', fail === f ? 'border-bad bg-badsoft text-bad' : 'border-rule bg-canvas text-fg2 hover:bg-panel')}>
              {z(FAILS[f].name)}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 overflow-x-auto">
        <div className="flex min-w-[720px] items-stretch gap-1.5">
          {STAGES.map((s, k) => {
            const origin = fail != null && s.fails[fail] != null;
            return (
              <React.Fragment key={s.id}>
                {k === 3 && <div className="mx-1 w-px self-stretch bg-rule" />}
                <button type="button" onClick={() => setI(k)} aria-pressed={k === i}
                  className={cx('relative flex-1 rounded-lg border px-2 py-2 text-left', k === i ? 'border-brand bg-brandsoft' : 'border-rule bg-canvas hover:bg-panel', origin && 'ring-2 ring-bad')}>
                  <div className="text-[10.5px] font-semibold uppercase tracking-wide text-fg3">{s.phase === 'index' ? z('建 index 時', 'Index time') : z('Query 時', 'Query time')}</div>
                  <div className="mt-0.5 text-[12.5px] font-semibold leading-snug text-fg">{z(s.name)}</div>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {s.perm && s.id !== 'gen' && <span className="rounded bg-oksoft px-1 py-px text-[10px] font-semibold text-ok">{z('Permission', 'ACL')}</span>}
                    {origin && <span className="rounded bg-badsoft px-1 py-px text-[10px] font-semibold text-bad">{z('源頭', 'origin')}</span>}
                  </div>
                </button>
              </React.Fragment>
            );
          })}
        </div>
      </div>

      <div className="mt-2 flex items-center gap-2">
        <Button size="sm" onClick={() => setI((v) => Math.max(0, v - 1))} disabled={i === 0}>{z('上一步', 'Back')}</Button>
        <Button size="sm" variant="primary" onClick={() => setI((v) => Math.min(STAGES.length - 1, v + 1))} disabled={i === STAGES.length - 1}>{z('下一步', 'Next')}</Button>
        <span className="gc-num text-[12.5px] text-fg3">{i + 1} / {STAGES.length}</span>
      </div>

      <div key={st.id} className="gc-fade mt-3 rounded-lg border border-rule bg-panel p-3.5">
        <div className="text-[14.5px] font-semibold text-fg">{z(st.name)}</div>
        <p className="mt-1 text-[13.5px] leading-[1.6] text-fg2">{z(st.what)}</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <Field label={z('Permission 喺呢步做乜', 'Permissions at this step')}>
            {st.perm ? <span className={st.id === 'gen' ? 'text-bad' : 'text-ok'}>{z(st.perm)}</span> : <span className="text-fg3">{z('呢步唔處理 permission。', 'Not handled at this step.')}</span>}
          </Field>
          <Field label={z('Google Cloud 上對應嘅組件', 'Corresponding Google Cloud piece')}>{st.gcp}</Field>
        </div>
        {(Object.keys(st.fails) as Fail[]).length > 0 && (
          <div className="mt-3 border-t border-rule2 pt-3">
            <div className="text-[11px] font-semibold uppercase tracking-[0.06em] text-fg3">{z('喺呢步種低嘅失效', 'Failures that originate here')}</div>
            <ul className="mt-1 space-y-1 text-[13px] leading-[1.55] text-fg2">
              {(Object.keys(st.fails) as Fail[]).map((f) => (
                <li key={f} className={cx('flex gap-1.5', fail === f && 'font-medium text-fg')}><span className="shrink-0 text-bad">●</span><span><span className="font-semibold">{z(FAILS[f].name)}：</span>{z(st.fails[f]!)}</span></li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {fail && (
        <div className="gc-fade mt-3 rounded-lg border border-bad/40 bg-badsoft p-3.5">
          <div className="text-[14px] font-semibold text-fg">{z(FAILS[fail].name)}</div>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            <Field label={z('User 見到嘅徵狀', 'Symptom the user sees')}>{z(FAILS[fail].symptom)}</Field>
            <Field label={z('點樣修', 'The fix')}>{z(FAILS[fail].fix)}</Field>
          </div>
          <p className="mt-2 text-[12.5px] text-fg3">{z('紅框 = 種低呢個問題嘅步驟。留意：四個失效冇一個源頭喺「model」嗰步之內解決到。', 'Red outline = steps where this problem originates. Note that none of the four can be fixed inside the model step alone.')}</p>
        </div>
      )}
    </Panel>
  );
}
