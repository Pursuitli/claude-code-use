'use client';
import React, { useMemo, useState } from 'react';
import { cx, Panel, Button, SimBadge, Eyebrow, Stat } from '../../_components/ui';
import { B, b, Meter, useZ } from './kit';

interface Dim { id: string; name: B; statements: B[]; blocker: B; engage: B }

/* The ladder, bottom rung first. */
const DIMS: Dim[] = [
  { id: 'catalog', name: b('1 盤點同 catalog', '1 Inventory & catalog'),
    statements: [
      b('重要嘅 data 資產有清單：喺邊、邊個 owner、幾耐更新一次。', 'Important data assets are inventoried: where they are, who owns them, how often they refresh.'),
      b('同一個題目（例如「客戶」）有一張公認嘅權威表，而唔係幾張 replica。', 'Each subject (e.g. "customer") has one agreed authoritative table rather than several copies.'),
    ],
    blocker: b('冇人講得出邊 張 table 先係啱。Agent 同新同事一樣，只可以靠估。', 'Nobody can say which table is the right one. The agent, like a new hire, can only guess.'),
    engage: b('Data 資產盤點 + Knowledge Catalog 落地（自動收集 metadata、定 owner、標記 certified 資產）', 'Data-estate discovery + Knowledge Catalog rollout (harvest metadata, assign owners, mark certified assets)') },
  { id: 'quality', name: b('2 quality', '2 Quality'),
    statements: [
      b('關鍵表有自動化 quality 檢查（完整、唯一、及時），唔合格有人收到通知。', 'Key tables have automated quality checks (completeness, uniqueness, timeliness) and someone is alerted on failure.'),
      b('客戶、產品等主 data 已 dedup，跨系統有共同 key。', 'Master data such as customer and product is deduplicated, with a shared key across systems.'),
    ],
    blocker: b('Data 有重複、過期、對唔上。Agent 會好有信心咁答錯。', 'Data is duplicated, stale or unjoinable. The agent will be confidently wrong.'),
    engage: b('Data quality 規則同 pipeline 整治；主 data dedup 同 key 對齊', 'Data-quality rules and pipeline remediation; master-data deduplication and key alignment') },
  { id: 'access', name: b('3 permission 同 governance', '3 Access & governance'),
    statements: [
      b('Data 已分級（公開／內部／機密／PII），permission 按角色管理，唔係逐個人批。', 'Data is classified (public / internal / confidential / PII) and access is role-based, not granted person by person.'),
      b('文件庫嘅 permission 乾淨：冇大量「全公司可讀」嘅敏感文件。', 'Document permissions are clean: no large pool of sensitive files readable by the whole company.'),
    ],
    blocker: b('Permission 本身係亂嘅。Agent 一接上去，就將一直存在嘅過度分享變成一句 prompt 就問得出。', 'Permissions are already a mess. Connecting an agent turns long-standing oversharing into something one prompt can surface.'),
    engage: b('Data 分級、IAM 同 row／column 級 permission 設計；文件庫 permission 清理；敏感 data scan', 'Classification, IAM and row/column-level policy design; document-permission clean-up; sensitive-data scanning') },
  { id: 'semantic', name: b('4 語意層', '4 Semantic layer'),
    statements: [
      b('核心 metric （收入、活躍客戶、流失）得一個定義，寫喺 code 或者語意 model 入面，唔係各部門各自一條 SQL。', 'Core metrics (revenue, active customer, churn) have one definition held in code or a semantic model, not one SQL per department.'),
      b('表同 column 有業務描述同 glossary，新人唔使問人都睇得明。', 'Tables and columns carry business descriptions and a glossary a newcomer can read without asking.'),
    ],
    blocker: b('「收入」有三個定義。NL2SQL 每次都可能答到唔同嘅數，CFO 一次就唔再信。', '"Revenue" has three definitions. NL2SQL may return a different number each time, and the CFO stops trusting it after once.'),
    engage: b('語意層建設（LookML／BigQuery 語意 model、business glossary、verified queries）', 'Semantic-layer build (LookML / BigQuery semantic models, business glossary, verified queries)') },
  { id: 'retrieval', name: b('5 retrieval', '5 Retrieval'),
    statements: [
      b('Unstructured 內容（contract、policy、SOP）有可搜尋嘅 index，會跟源頭更新，而且尊重原有 permission。', 'Unstructured content (contracts, policies, SOPs) has a searchable index that follows the source and respects source permissions.'),
    ],
    blocker: b('知識仲鎖喺 PDF 同 share drive。Agent 只識答公開知識，唔識答你公司嘅事。', 'Knowledge is still locked in PDFs and shared drives. The agent can answer public knowledge, not your company\'s.'),
    engage: b('企業 retrieval 落地（Agent Search／Gemini Enterprise connector、ACL 同步、解析同評估集）', 'Enterprise retrieval rollout (Agent Search / Gemini Enterprise connectors, ACL sync, parsing and an evaluation set)') },
  { id: 'actions', name: b('6 有動作嘅 agent', '6 Agents with actions'),
    statements: [
      b('關鍵系統（CRM、ERP、核心系統）有穩定、有文件、有 permission 控制嘅 API，寫入動作有 audit 紀錄同批准流程。', 'Key systems (CRM, ERP, core) expose stable, documented, access-controlled APIs, and write actions have audit logs and an approval flow.'),
    ],
    blocker: b('系統冇 security 嘅寫入口。Agent 只可以講，唔可以做。', 'Systems have no safe way to be written to. The agent can talk but not act.'),
    engage: b('API 化同 agent 接入層（Apigee、MCP server、Agent Gateway policy、人手批准流程）', 'API enablement and the agent access layer (Apigee, MCP servers, Agent Gateway policy, human-approval flows)') },
];

const SCALE: B[] = [b('0 冇', '0 No'), b('1 零星', '1 Patchy'), b('2 大部分', '2 Mostly'), b('3 有而且有人維護', '3 Yes, and maintained')];

/* Use cases realistic once every rung up to that level scores >= 50%. */
const REALISTIC: B[] = [
  b('公開知識同個人生產力：寫作、總結、寫 code、翻譯。唔接內部 data。', 'Public knowledge and personal productivity: writing, summarising, coding, translation. No internal data.'),
  b('喺人手揀定嘅少量文件上面做問答（例如一份 contract、一個 notebook）。', 'Q&A over a small hand-picked set of documents (one contract, one notebook).'),
  b('喺一個整理好嘅 data 域上面做 agent 輔助分析，答案要人覆核。', 'Agent-assisted analysis over one cleaned-up data domain, with a human checking answers.'),
  b('內部 copilot 可以接真實 data 同文件，因為 permission 已經信得過。', 'Internal copilots connected to real data and documents, because permissions can now be trusted.'),
  b('俾業務 user 自助問數（conversational analytics）：同一條問題，次次同一個答案。', 'Self-service numbers for business users (conversational analytics): the same question gets the same answer every time.'),
  b('跨 structured 同 unstructured data 嘅 grounded 助手，有引用，可以面向客戶。', 'Grounded assistants across structured and unstructured data, with citations, fit for customers.'),
  b('有寫入動作嘅 agent：退款、開單、更新紀錄，按風險設人手批准。', 'Agents that act: refunds, tickets, record updates, with risk-based human approval.'),
];

const N = DIMS.reduce((a, d) => a + d.statements.length, 0);

export function Readiness() {
  const z = useZ();
  const [ans, setAns] = useState<Record<string, number>>({});
  const answered = Object.keys(ans).length;

  const r = useMemo(() => {
    const dims = DIMS.map((d) => {
      const vals = d.statements.map((_, i) => ans[`${d.id}:${i}`] ?? 0);
      return { d, score: vals.reduce((a, c) => a + c, 0) / (3 * vals.length) };
    });
    let level = 0;
    for (const x of dims) { if (x.score >= 0.5) level++; else break; }
    const blocker = dims.find((x) => x.score < 0.5) ?? [...dims].sort((a, c) => a.score - c.score)[0];
    const total = dims.reduce((a, x) => a + x.score, 0) / dims.length;
    return { dims, level, blocker, total };
  }, [ans]);

  const preset = (v: number[]) => {
    const o: Record<string, number> = {}; let k = 0;
    DIMS.forEach((d) => d.statements.forEach((_, i) => { o[`${d.id}:${i}`] = v[k++]; }));
    setAns(o);
  };

  return (
    <Panel>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Eyebrow>{z('Data 就緒度自評（10 條）', 'Data-readiness self-assessment (10 statements)')}</Eyebrow>
        <SimBadge>{z('示意啟發式 · 唔係 Google 官方評估', 'Illustrative heuristic · not an official Google assessment')}</SimBadge>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-[12.5px] text-fg3">
        <span>{z('試吓典型情況：', 'Try a typical profile:')}</span>
        <Button size="sm" onClick={() => preset([1, 0, 1, 0, 1, 1, 0, 1, 0, 0])}>{z('傳統企業，data 散晒', 'Legacy enterprise, scattered data')}</Button>
        <Button size="sm" onClick={() => preset([3, 2, 2, 2, 2, 1, 1, 1, 1, 1])}>{z('有 data warehouse，冇語意層', 'Has a warehouse, no semantic layer')}</Button>
        <Button size="sm" onClick={() => preset([3, 3, 3, 2, 3, 2, 3, 2, 2, 2])}>{z('數碼原生公司', 'Digital native')}</Button>
        <Button size="sm" variant="ghost" onClick={() => setAns({})}>{z('清除', 'Clear')}</Button>
      </div>

      <div className="mt-4 grid gap-5 lg:grid-cols-[1.25fr_1fr]">
        <div className="space-y-4">
          {DIMS.map((d) => (
            <div key={d.id}>
              <div className="text-[12.5px] font-semibold text-fg">{z(d.name)}</div>
              {d.statements.map((s, i) => {
                const key = `${d.id}:${i}`; const v = ans[key];
                return (
                  <div key={key} className="mt-1.5 rounded-lg border border-rule2 bg-panel px-3 py-2.5">
                    <div className="text-[13.5px] leading-[1.55] text-fg2">{z(s)}</div>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {SCALE.map((lab, n) => (
                        <button key={n} type="button" aria-pressed={v === n} onClick={() => setAns((a) => ({ ...a, [key]: n }))}
                          className={cx('rounded-md border px-2 py-1 text-[12px] font-medium', v === n ? 'border-brand bg-brandsoft text-brand' : 'border-rule bg-canvas text-fg3 hover:text-fg')}>
                          {z(lab)}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        <div className="space-y-3 lg:sticky lg:top-20 lg:self-start">
          <div className="grid grid-cols-2 gap-2">
            <Stat label={z('已答', 'Answered')} value={`${answered} / ${N}`} />
            <Stat label={z('到達梯級', 'Rung reached')} value={`${r.level} / 6`} tone={r.level >= 5 ? 'ok' : r.level >= 3 ? 'warn' : 'bad'} sub={z('由底數起，連續 ≥ 50% 嘅梯級數', 'Consecutive rungs from the bottom at ≥ 50%')} />
          </div>
          <div className="rounded-lg border border-rule2 bg-panel p-3">
            <div className="text-[11.5px] font-semibold text-fg3">{z('每個維度（平均分 ÷ 3）', 'Per dimension (mean score ÷ 3)')}</div>
            <div className="mt-2 space-y-2">
              {r.dims.map((x) => (
                <div key={x.d.id} className="grid grid-cols-[1fr_90px_38px] items-center gap-2 text-[12.5px] sm:grid-cols-[150px_1fr_38px]">
                  <span className="truncate text-fg2">{z(x.d.name)}</span>
                  <Meter value={x.score} tone={x.score >= 0.67 ? 'ok' : x.score >= 0.5 ? 'warn' : 'bad'} />
                  <span className="gc-num text-right font-semibold text-fg">{Math.round(x.score * 100)}%</span>
                </div>
              ))}
            </div>
          </div>
          {answered === 0 ? (
            <p className="rounded-lg border border-dashed border-rule px-3 py-3 text-[13px] text-fg3">{z('答幾條，或者撳上面一個典型情況，結果就會出現。', 'Answer a few statements, or click a typical profile above, to see the result.')}</p>
          ) : (
            <>
              <div className="rounded-lg border border-bad/40 bg-badsoft p-3">
                <div className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-bad">{z('最大阻礙', 'Single biggest blocker')}</div>
                <div className="mt-0.5 text-[14px] font-semibold text-fg">{z(r.blocker.d.name)}</div>
                <p className="mt-1 text-[13px] leading-[1.55] text-fg2">{z(r.blocker.d.blocker)}</p>
              </div>
              <div className="rounded-lg border border-rule2 bg-panel p-3">
                <div className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-fg3">{z('呢個水平做得到嘅 use case', 'Use cases realistic at this level')}</div>
                <ul className="mt-1.5 space-y-1 text-[13px] leading-[1.55] text-fg2">
                  {REALISTIC.slice(0, r.level + 1).map((u, i) => <li key={i} className="flex gap-1.5"><span className="text-ok">✓</span><span>{z(u)}</span></li>)}
                  {r.level < 6 && <li className="flex gap-1.5 text-fg3"><span className="text-bad">✗</span><span>{z('未得：', 'Not yet: ')}{z(REALISTIC[r.level + 1])}</span></li>}
                </ul>
              </div>
              <div className="rounded-lg border border-brand/40 bg-brandsoft/60 p-3">
                <div className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-brand">{z('Partner 會首先建議嘅服務', 'The services engagement a partner would propose first')}</div>
                <p className="mt-1 text-[13px] leading-[1.55] text-fg2">{z(r.blocker.d.engage)}</p>
              </div>
            </>
          )}
        </div>
      </div>
      <p className="mt-3 text-[11.5px] leading-snug text-fg3">
        {z('計法：維度分 = 該維度各題分數平均 ÷ 3。到達梯級 = 由第 1 級起連續達到 50% 嘅級數（梯係順序嘅：下面一級未穩，上面一級嘅分唔計）。最大阻礙 = 第一個低過 50% 嘅梯級。門檻同題目係作者設計嘅示意工具，用嚟開展對話，唔係診斷。',
          'Method: dimension score = mean of its statements ÷ 3. Rung reached = consecutive rungs from rung 1 scoring at least 50% (the ladder is ordered: a higher rung does not count while a lower one is weak). Biggest blocker = the first rung below 50%. Thresholds and statements are the author\'s illustrative design, meant to open a conversation, not to diagnose.')}
      </p>
    </Panel>
  );
}
