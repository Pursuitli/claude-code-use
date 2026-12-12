'use client';
import React, { useState } from 'react';
import { cx, Panel, Segmented, Button, SimBadge, Eyebrow } from '../../_components/ui';
import { B, b, Field, useZ } from './kit';

type Sys = 'crm' | 'erp' | 'docs' | 'opdb' | 'dw' | 'api';
type Actor = Sys | 'human' | 'policy' | 'agent';
type Tone = 'ok' | 'warn' | 'bad';
interface Step { to: Actor; title: B; mech: B; ident: B; back: B; tone: Tone }
interface Run { steps: Step[]; outcome: B; tone: Tone; lesson: B }
interface Scn { id: string; short: B; ask: B; good: Run; poor: Run }

const SYS: Record<Sys, { name: B; eg: string; x: number; y: number; c: string }> = {
  crm:  { name: b('CRM', 'CRM'), eg: 'Salesforce', x: 20, y: 24, c: 'var(--color-k-app)' },
  erp:  { name: b('ERP', 'ERP'), eg: 'SAP', x: 20, y: 148, c: 'var(--color-k-app)' },
  docs: { name: b('文件庫', 'Documents'), eg: 'SharePoint / Drive', x: 20, y: 272, c: 'var(--color-k-source)' },
  opdb: { name: b('營運 database', 'Operational DB'), eg: 'AlloyDB / Cloud SQL', x: 470, y: 24, c: 'var(--color-k-store)' },
  dw:   { name: b('Data warehouse', 'Data warehouse'), eg: 'BigQuery', x: 470, y: 148, c: 'var(--color-k-analytics)' },
  api:  { name: b('企業 API', 'Enterprise APIs'), eg: 'Apigee gateway', x: 470, y: 272, c: 'var(--color-k-ingest)' },
};
const BW = 150; const BH = 50; const AX = 320; const AY = 173;

const ACT_USER = b('以 user identity （OAuth 代表登入 user；user 睇唔到嘅，agent 都睇唔到）', 'Act-as-user (OAuth on behalf of the signed-in user; the agent sees only what the user may see)');
const AGENT_ID = b('Agent 自己嘅 identity （Agent Identity），permission 收到最細', 'The agent\'s own identity (Agent Identity), scoped to least privilege');
const BROAD_SA = b('一個 permission 好闊嘅 service account（所有 user 共用）', 'One broad service account shared by every user');

const SCN: Scn[] = [
  {
    id: 'renewal', short: b('分析：APAC renewal 收入', 'Analysis: APAC renewals'),
    ask: b('點解上季 APAC renewal 收入跌咗？邊啲客有風險？', 'Why did APAC renewal revenue drop last quarter and which accounts are at risk?'),
    good: {
      tone: 'ok',
      steps: [
        { to: 'dw', tone: 'ok', title: b('先問 context：邊 張 table、邊個定義先啱', 'Ask for context first: which table, which definition'),
          mech: b('Knowledge Catalog 嘅 context lookup（經 MCP server）', 'Knowledge Catalog context lookup (through its MCP server)'), ident: AGENT_ID,
          back: b('「renewal 收入」= 語意層入面已審核嘅 metric；來源係 certified 表 sales.renewals；「APAC」嘅地區定義喺 glossary。', '"Renewal revenue" = a reviewed metric in the semantic layer; source is the certified table sales.renewals; the "APAC" region definition is in the glossary.') },
        { to: 'dw', tone: 'ok', title: b('問數', 'Ask the numbers'),
          mech: b('NL2SQL 經語意層（Conversational Analytics API over Looker／BigQuery）', 'NL2SQL through the semantic layer (Conversational Analytics API over Looker / BigQuery)'), ident: ACT_USER,
          back: b('Renewal 收入按季 −12%；跌幅集中喺兩個客戶分層。Row-level security 照樣生效。', 'Renewal revenue −12% quarter on quarter, concentrated in two customer segments. Row-level security still applies.') },
        { to: 'crm', tone: 'ok', title: b('搵未來 90 日到期嘅 renewal', 'Find renewals due in the next 90 days'),
          mech: b('Connector／MCP server（Salesforce）', 'Connector / MCP server (Salesforce)'), ident: ACT_USER,
          back: b('14 個 opportunity 有風險標記；客戶 ID 同 data warehouse 嘅 customer key 對得上。', '14 opportunities flagged at risk; account IDs match the warehouse customer key.') },
        { to: 'docs', tone: 'ok', title: b('搵原因：QBR 簡報同 support 升級紀錄', 'Find the reasons: QBR decks and support escalations'),
          mech: b('Agent Search（已同步 ACL，retrieval 時按 user filter）', 'Agent Search (ACLs synced, filtered per user at retrieval time)'), ident: ACT_USER,
          back: b('3 份文件連引用；有 1 份董事會文件因為 user 冇 permission，根本冇被 retrieval 出嚟。', '3 documents with citations; one board paper was never retrieved because the user has no access to it.') },
        { to: 'agent', tone: 'ok', title: b('綜合答案', 'Compose the answer'),
          mech: b('Model inference；每個數字同結論都帶來源', 'Model reasoning; every figure and claim carries its source'), ident: b('冇新調用', 'No new call'),
          back: b('只讀，冇寫入動作，所以唔使人手批准。', 'Read-only, no write action, so no human approval is needed.') },
      ],
      outcome: b('答案正確而且有根據：−12%，兩個分層，14 個風險客連原因同引用。', 'A correct, grounded answer: −12%, two segments, 14 at-risk accounts with reasons and citations.'),
      lesson: b('Agent 每一步都有「正確答案」可以攞：有人定義過 metric、認證過 張 table、同步過 permission。', 'At every step there was a right answer to fetch: someone had defined the metric, certified the table and synced the permissions.'),
    },
    poor: {
      tone: 'bad',
      steps: [
        { to: 'dw', tone: 'warn', title: b('冇 catalog，自己估邊 張 table', 'No catalog: guess the table'),
          mech: b('直接 SQL：列出 dataset 入面所有表', 'Direct SQL: list every table in the dataset'), ident: BROAD_SA,
          back: b('搵到 renewals_v2、renewals_final、rev_apac_copy 三張，冇描述、冇 owner、冇 lineage。', 'Finds renewals_v2, renewals_final and rev_apac_copy: no descriptions, no owner, no lineage.') },
        { to: 'dw', tone: 'bad', title: b('問數', 'Ask the numbers'),
          mech: b('Model 自己寫 SQL，冇語意層', 'Model-written SQL with no semantic layer'), ident: BROAD_SA,
          back: b('揀咗 rev_apac_copy（五個月冇更新，日本計咗兩次）。得出 −31%。Service account 繞過咗 row-level policy。', 'Picks rev_apac_copy (not refreshed for five months, Japan counted twice). Result: −31%. The service account bypasses the row-level policy.') },
        { to: 'crm', tone: 'warn', title: b('搵到期 renewal', 'Find renewals due'),
          mech: b('Connector（Salesforce）', 'Connector (Salesforce)'), ident: BROAD_SA,
          back: b('CRM 嘅 account ID 同 data warehouse 對唔上（冇 master customer key），只可以用公司名模糊配對，配到四成。', 'CRM account IDs do not match the warehouse (no master customer key); fuzzy name matching links only 40%.') },
        { to: 'docs', tone: 'bad', title: b('搵原因', 'Find the reasons'),
          mech: b('Vector search，index 冇同步 ACL', 'Vector search over an index without ACL sync'), ident: BROAD_SA,
          back: b('Retrieval 到一份只限董事會嘅文件，內容入咗答案。', 'Retrieves a board-only document, and its content goes into the answer.') },
        { to: 'agent', tone: 'bad', title: b('綜合答案', 'Compose the answer'),
          mech: b('同一個 model、同一段 agent code', 'Same model, same agent code'), ident: b('冇新調用', 'No new call'),
          back: b('講得好有信心，但數字錯、名單錯，仲洩露咗受限文件。', 'Confident, but the number is wrong, the list is wrong, and a restricted document leaked.') },
      ],
      outcome: b('自信但錯嘅答案：−31%（實際 −12%），風險名單唔齊，仲有 permission 洩漏。', 'A confident wrong answer: −31% (actual −12%), an incomplete risk list, and a permission leak.'),
      lesson: b('Model 冇變。變嘅係 data：重複表、過期 data、冇共同 key、冇 permission 同步。呢個就係「data readiness 決定 AI 成敗」嘅具體樣貌。', 'The model did not change. The data did: duplicate tables, stale data, no shared key, no permission sync. This is what "data readiness decides AI outcomes" looks like in practice.'),
    },
  },
  {
    id: 'refund', short: b('動作：退款', 'Action: refund'),
    ask: b('幫 order 70012 退款，同埋通知個客。', 'Refund order 70012 and notify the customer.'),
    good: {
      tone: 'ok',
      steps: [
        { to: 'opdb', tone: 'ok', title: b('讀訂單', 'Read the order'),
          mech: b('MCP server 上嘅參數化工具 get_order(order_id)，唔係自由 SQL', 'A parameterised tool get_order(order_id) on an MCP server, not free-form SQL'), ident: ACT_USER,
          back: b('Order 70012：$480，9 日前送達，信用卡付款。', 'Order 70012: $480, delivered 9 days ago, paid by card.') },
        { to: 'api', tone: 'ok', title: b('查退款 policy', 'Check refund policy'),
          mech: b('REST 經 API gateway（Apigee）：GET /refunds/eligibility', 'REST through the API gateway (Apigee): GET /refunds/eligibility'), ident: AGENT_ID,
          back: b('合資格（14 日內）。金額超過 $200，policy 要求人手批准。', 'Eligible (inside the 14-day window). Amount is above $200, so policy requires human approval.') },
        { to: 'human', tone: 'warn', title: b('人手批准關卡', 'Human approval gate'),
          mech: b('Agent 暫停，將「擬議動作 + 證據」交俾主管', 'The agent pauses and hands the proposed action plus evidence to a supervisor'), ident: b('批准人嘅 identity 寫入 audit 紀錄', 'The approver\'s identity is written to the audit log'),
          back: b('主管睇到訂單、policy 結果、金額，撳批准。', 'The supervisor sees the order, the policy result and the amount, and approves.') },
        { to: 'erp', tone: 'ok', title: b('執行退款', 'Execute the refund'),
          mech: b('Connector（SAP）：開 credit memo，帶 idempotency key', 'Connector (SAP): create a credit memo with an idempotency key'), ident: AGENT_ID,
          back: b('Credit memo 已建立。retry 都唔會退兩次。', 'Credit memo created. A retry cannot refund twice.') },
        { to: 'crm', tone: 'ok', title: b('記錄個案、用範本通知客人', 'Log the case and notify from a template'),
          mech: b('Connector（Salesforce）', 'Connector (Salesforce)'), ident: ACT_USER,
          back: b('Case 已關閉，電郵已發出。', 'Case closed, email sent.') },
      ],
      outcome: b('退款完成，有批准人、有 audit 軌跡，全程約兩分鐘。', 'Refund done with a named approver and an audit trail, in about two minutes.'),
      lesson: b('寫入動作 = 參數化工具 + policy 檢查 + 按風險設批准 + idempotency。讀可以放鬆，寫一定要收緊。', 'A write action = parameterised tool + policy check + risk-based approval + idempotency. Reads can be loose; writes must be tight.'),
    },
    poor: {
      tone: 'warn',
      steps: [
        { to: 'opdb', tone: 'bad', title: b('讀訂單', 'Read the order'),
          mech: b('Model 寫嘅直接 SQL', 'Model-written direct SQL'), ident: BROAD_SA,
          back: b('Migration 之後新舊兩個訂單系統都有「70012」。Agent 攞咗舊系統嗰張：$1,480。', 'After a migration both the old and new order systems contain a "70012". The agent picks the legacy one: $1,480.') },
        { to: 'api', tone: 'warn', title: b('查退款 policy', 'Check refund policy'),
          mech: b('REST 經 API gateway', 'REST through the API gateway'), ident: AGENT_ID,
          back: b('訂單狀態冇同步到，仲顯示「處理中」；資格：未能判定。', 'Order status never synced and still shows "processing"; eligibility: undetermined.') },
        { to: 'policy', tone: 'bad', title: b('Policy 攔截', 'Policy block'),
          mech: b('Agent Gateway 上嘅規則：退款金額要同付款紀錄一致', 'A rule at the Agent Gateway: refund amount must match the payment record'), ident: b('執行點喺 gateway，唔靠 prompt', 'Enforced at the gateway, not by the prompt'),
          back: b('$1,480 ≠ 付款紀錄 $480。調用被拒。', '$1,480 ≠ the $480 payment record. The call is denied.') },
        { to: 'crm', tone: 'warn', title: b('升級俾人手', 'Escalate to a human'),
          mech: b('Connector（Salesforce）', 'Connector (Salesforce)'), ident: AGENT_ID,
          back: b('Case 標記為「需人手處理」。', 'Case flagged "needs manual handling".') },
      ],
      outcome: b('冇出事，但都冇自動化到：每單都升級俾人，business case 歸零。', 'Nothing went wrong, but nothing was automated either: every case escalates, and the business case falls to zero.'),
      lesson: b('管控救到你唔出錯，救唔到你個 ROI。data 唔 ready，agent 只會變成一個好貴嘅轉介工具。', 'Controls save you from the error; they cannot save the ROI. With unready data the agent becomes an expensive way to open a ticket.'),
    },
  },
  {
    id: 'claim', short: b('決策支援：claims', 'Decision support: claim'),
    ask: b('總結 claim #CL-2291，建議批定唔批。', 'Summarise claim #CL-2291 and recommend approve or deny.'),
    good: {
      tone: 'ok',
      steps: [
        { to: 'opdb', tone: 'ok', title: b('讀 claims 個案', 'Read the claim record'),
          mech: b('MCP server 工具 get_claim(claim_id)', 'MCP server tool get_claim(claim_id)'), ident: ACT_USER,
          back: b('水浸損毀，索償 $18,400，保單號碼同生效日期齊全。', 'Water damage, $18,400 claimed, policy number and effective dates present.') },
        { to: 'docs', tone: 'ok', title: b('讀保單條款、公證行報告、相', 'Read policy wording, adjuster report, photos'),
          mech: b('Agent Search + Layout Parser（表格保留結構）；文件有版本同生效日期 metadata', 'Agent Search + Layout Parser (tables keep their structure); documents carry version and effective-date metadata'), ident: ACT_USER,
          back: b('啱版本嘅條款：水浸保障上限 $15,000，自負額 $500。附頁碼引用。', 'The correct version of the wording: water-damage limit $15,000, deductible $500. Cited to the page.') },
        { to: 'dw', tone: 'ok', title: b('查索償歷史同風險 feature', 'Check claim history and risk features'),
          mech: b('SQL 讀一個受 governance 嘅 view（PII column 已 mask）', 'SQL against a governed view (PII columns masked)'), ident: AGENT_ID,
          back: b('同一客戶（已 dedup）三年內冇其他索償；冇 fraud metric。', 'The same customer (deduplicated) has no other claims in three years; no fraud indicators.') },
        { to: 'policy', tone: 'warn', title: b('Policy 攔截：agent 唔可以落決定', 'Policy block: the agent may not decide'),
          mech: b('Gateway 層嘅 Semantic Governance Policy：禁止調用 set_claim_status', 'Semantic Governance Policy at the gateway: set_claim_status is forbidden'), ident: b('只容許寫「建議」欄', 'May only write the "recommendation" field'),
          back: b('Agent 寫入建議：批 $15,000（索償 $18,400 減自負額 $500 = $17,900，以上限 $15,000 封頂），連三條引用。', 'The agent writes a recommendation: approve $15,000 ($18,400 claimed less the $500 deductible = $17,900, capped at the $15,000 limit) with three citations.') },
        { to: 'human', tone: 'ok', title: b('Claims 主任決定', 'The adjuster decides'),
          mech: b('人手審批介面：建議、證據、引用並排', 'Review screen: recommendation, evidence and citations side by side'), ident: b('決定由持牌人員作出並記錄', 'The decision is made and recorded by a licensed human'),
          back: b('兩分鐘核對完，批出 $15,000。', 'Checked in two minutes; $15,000 approved.') },
      ],
      outcome: b('建議正確、可追溯；人做決定，agent 慳咗閱讀同計數嘅時間。', 'A correct, traceable recommendation; a human decides, and the agent saved the reading and arithmetic.'),
      lesson: b('受監管嘅決定：agent 做準備，人做決定，policy 喺 gateway 強制執行，唔係寫喺 prompt 度祈禱。', 'For regulated decisions the agent prepares, a human decides, and policy is enforced at the gateway rather than hoped for in the prompt.'),
    },
    poor: {
      tone: 'bad',
      steps: [
        { to: 'opdb', tone: 'ok', title: b('讀 claims 個案', 'Read the claim record'),
          mech: b('MCP server 工具 get_claim(claim_id)', 'MCP server tool get_claim(claim_id)'), ident: ACT_USER,
          back: b('水浸損毀，索償 $18,400。', 'Water damage, $18,400 claimed.') },
        { to: 'docs', tone: 'bad', title: b('讀保單條款', 'Read the policy wording'),
          mech: b('Scan PDF 當純文字切 chunk；冇版本 metadata', 'Scanned PDFs chunked as plain text; no version metadata'), ident: ACT_USER,
          back: b('搵到 2023 年已被取代嘅條款；保障上限個表畀切散咗，model 讀成 $50,000。', 'Finds the superseded 2023 wording; the limits table was shredded by chunking and the model reads the limit as $50,000.') },
        { to: 'dw', tone: 'bad', title: b('查索償歷史', 'Check claim history'),
          mech: b('直接 SQL 讀原始表', 'Direct SQL on raw tables'), ident: BROAD_SA,
          back: b('同一個客有兩個 customer ID（冇 dedup），之前兩次水浸索償喺另一個 ID 下面，查唔到。', 'The same customer has two customer IDs (never deduplicated); two earlier water claims sit under the other ID and are missed.') },
        { to: 'human', tone: 'warn', title: b('Claims 主任決定', 'The adjuster decides'),
          mech: b('人手審批介面', 'Review screen'), ident: b('決定由人作出', 'A human decides'),
          back: b('建議寫「全數批出 $18,400」。主任要自己由頭核對，或者信咗就批錯。', 'The recommendation says "approve the full $18,400". The adjuster must redo the work from scratch, or trusts it and approves wrongly.') },
      ],
      outcome: b('建議錯（應該係 $15,000，仲要留意重複索償）。人手關卡變成唯一防線。', 'A wrong recommendation (it should be $15,000, with a repeat-claim flag). The human gate becomes the only line of defence.'),
      lesson: b('三個 data 問題：文件解析（表格）、版本管理（過期條款）、主 data （重複客戶）。冇一個係 model 問題。', 'Three data problems: document parsing (tables), version control (superseded wording), master data (duplicate customers). None is a model problem.'),
    },
  },
];

const TONE_CLS: Record<Tone, string> = { ok: 'border-ok/40 bg-oksoft text-ok', warn: 'border-warn/40 bg-warnsoft text-warn', bad: 'border-bad/40 bg-badsoft text-bad' };
const TONE_VAR: Record<Tone, string> = { ok: 'var(--color-ok)', warn: 'var(--color-warn)', bad: 'var(--color-bad)' };

export function AgentConnect() {
  const z = useZ();
  const [sid, setSid] = useState('renewal');
  const [ready, setReady] = useState<'good' | 'poor'>('good');
  const [n, setN] = useState(0); // steps revealed
  const scn = SCN.find((s) => s.id === sid) ?? SCN[0];
  const run = scn[ready];
  const cur = n > 0 ? run.steps[n - 1] : null;
  const done = n >= run.steps.length;
  const reset = () => setN(0);
  const actorName = (a: Actor) => a === 'human' ? z('人手批准', 'Human approval') : a === 'policy' ? z('Policy 攔截', 'Policy block') : a === 'agent' ? 'Agent' : `${z(SYS[a].name)} · ${SYS[a].eg}`;

  return (
    <Panel>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Eyebrow>{z('企業 agent 點樣接六類系統', 'How an enterprise agent reaches six kinds of system')}</Eyebrow>
        <SimBadge>{z('模擬軌跡 · 示意數字同公司', 'Simulated trajectory · illustrative numbers and company')}</SimBadge>
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <div className="text-[12px] font-medium text-fg3">{z('1. 揀一個 user 要求', '1. Pick a user request')}</div>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {SCN.map((s) => (
              <button key={s.id} type="button" onClick={() => { setSid(s.id); reset(); }} aria-pressed={s.id === sid}
                className={cx('rounded-lg border px-2.5 py-1.5 text-left text-[12.5px] font-medium', s.id === sid ? 'border-brand bg-brandsoft text-brand' : 'border-rule bg-canvas text-fg2 hover:bg-panel')}>
                {z(s.short)}
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="text-[12px] font-medium text-fg3">{z('2. data 就緒度', '2. Data readiness')}</div>
          <Segmented className="mt-1" size="sm" value={ready} onChange={(v) => { setReady(v); reset(); }}
            options={[{ value: 'good', label: z('好', 'Good') }, { value: 'poor', label: z('差', 'Poor') }]} />
        </div>
      </div>

      <div className="mt-3 rounded-lg border border-rule2 bg-panel px-3.5 py-2.5 text-[14px] leading-[1.6] text-fg">
        <span className="mr-1.5 text-[11.5px] font-semibold text-fg3">{z('User：', 'User:')}</span>「{z(scn.ask)}」
      </div>

      <div className="mt-3 overflow-x-auto">
        <svg viewBox="0 0 640 346" className="w-full" style={{ minWidth: 560 }} role="img" aria-label={z('Agent 同六類企業系統', 'Agent and six enterprise systems')}>
          {(Object.keys(SYS) as Sys[]).map((k) => {
            const s = SYS[k]; const left = s.x < 300;
            const x1 = left ? s.x + BW : s.x; const y1 = s.y + BH / 2;
            const x2 = left ? AX - 62 : AX + 62;
            const active = cur?.to === k;
            const visited = run.steps.slice(0, n).some((st) => st.to === k);
            return (
              <g key={k}>
                <line x1={x1} y1={y1} x2={x2} y2={AY} stroke={active ? TONE_VAR[cur!.tone] : visited ? 'var(--color-fg3)' : 'var(--color-rule)'}
                  strokeWidth={active ? 2.5 : 1.5} className={active ? 'gc-flowing' : undefined} />
                <rect x={s.x} y={s.y} width={BW} height={BH} rx={9} fill="var(--color-canvas)" stroke={active ? TONE_VAR[cur!.tone] : s.c} strokeWidth={active ? 2.5 : 1.5} />
                <rect x={s.x} y={s.y} width={5} height={BH} rx={2} fill={s.c} />
                <text x={s.x + 14} y={s.y + 21} fontSize={12.5} fontWeight={600} fill="var(--color-fg)">{z(s.name)}</text>
                <text x={s.x + 14} y={s.y + 37} fontSize={10.5} fill="var(--color-fg3)">{s.eg}</text>
              </g>
            );
          })}
          {/* agent */}
          <rect x={AX - 62} y={AY - 34} width={124} height={68} rx={12} fill="var(--color-brandsoft)" stroke="var(--color-brand)" strokeWidth={cur?.to === 'agent' ? 3 : 1.5} />
          <text x={AX} y={AY - 6} textAnchor="middle" fontSize={13} fontWeight={700} fill="var(--color-fg)">Agent</text>
          <text x={AX} y={AY + 11} textAnchor="middle" fontSize={10} fill="var(--color-fg3)">ADK · Agent Runtime</text>
          <text x={AX} y={AY + 24} textAnchor="middle" fontSize={10} fill="var(--color-fg3)">Agent Gateway</text>
          {/* human gate */}
          {(['human', 'policy'] as const).map((g) => {
            const on = cur?.to === g; const y = g === 'human' ? 44 : 268;
            const used = run.steps.slice(0, n).some((st) => st.to === g);
            return (
              <g key={g} opacity={on || used ? 1 : 0.45}>
                <line x1={AX} y1={g === 'human' ? y + 34 : y} x2={AX} y2={g === 'human' ? AY - 34 : AY + 34} stroke={on ? TONE_VAR[cur!.tone] : 'var(--color-rule)'} strokeWidth={on ? 2.5 : 1.5} strokeDasharray="4 4" />
                <rect x={AX - 58} y={y} width={116} height={34} rx={17} fill="var(--color-canvas)" stroke={on ? TONE_VAR[cur!.tone] : 'var(--color-k-gov)'} strokeWidth={on ? 2.5 : 1.5} />
                <text x={AX} y={y + 21} textAnchor="middle" fontSize={11.5} fontWeight={600} fill="var(--color-fg)">{g === 'human' ? z('人手批准', 'Human approval') : z('Policy 執行點', 'Policy check')}</text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-2">
        <Button variant="primary" onClick={() => setN((v) => Math.min(run.steps.length, v + 1))} disabled={done}>
          {n === 0 ? z('開始', 'Start') : z('下一步', 'Next step')}
        </Button>
        <Button onClick={() => setN((v) => Math.max(0, v - 1))} disabled={n === 0}>{z('上一步', 'Back')}</Button>
        <Button variant="ghost" onClick={reset} disabled={n === 0}>{z('重設', 'Reset')}</Button>
        <span className="gc-num text-[12.5px] text-fg3">{z('步驟', 'Step')} {n} / {run.steps.length}</span>
      </div>

      {cur && (
        <div key={`${sid}-${ready}-${n}`} className="gc-fade mt-3 rounded-lg border border-rule bg-panel p-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className={cx('rounded-full border px-2 py-0.5 text-[11px] font-semibold', TONE_CLS[cur.tone])}>{n}</span>
            <span className="text-[14px] font-semibold text-fg">{z(cur.title)}</span>
            <span className="text-[12px] text-fg3">→ {actorName(cur.to)}</span>
          </div>
          <div className="mt-2.5 grid gap-3 sm:grid-cols-3">
            <Field label={z('經乜嘢機制', 'Mechanism')}>{z(cur.mech)}</Field>
            <Field label={z('用邊個 identity', 'Whose identity')}>{z(cur.ident)}</Field>
            <Field label={z('返回乜嘢', 'What comes back')}>{z(cur.back)}</Field>
          </div>
        </div>
      )}

      {n > 1 && (
        <ol className="mt-3 space-y-1 text-[12.5px] text-fg3">
          {run.steps.slice(0, n - 1).map((s, i) => (
            <li key={i} className="flex gap-2"><span className="gc-num w-4 shrink-0 text-fg4">{i + 1}</span><span><span className="text-fg2">{z(s.title)}</span> · {z(s.mech)}</span></li>
          ))}
        </ol>
      )}

      {done && (
        <div className={cx('gc-fade mt-3 rounded-lg border p-3.5', TONE_CLS[run.tone])}>
          <div className="text-[12px] font-semibold uppercase tracking-[0.06em]">{z('結果', 'Outcome')}</div>
          <p className="mt-1 text-[14px] leading-[1.6] text-fg">{z(run.outcome)}</p>
          <p className="mt-1.5 text-[13.5px] leading-[1.6] text-fg2">{z(run.lesson)}</p>
          <button type="button" className="mt-2 text-[12.5px] font-medium text-brand hover:underline" onClick={() => { setReady(ready === 'good' ? 'poor' : 'good'); reset(); }}>
            {ready === 'good' ? z('→ 轉做「data 就緒度：差」再行一次', '→ Run it again with data readiness: poor') : z('→ 轉做「data 就緒度：好」再行一次', '→ Run it again with data readiness: good')}
          </button>
        </div>
      )}
      <p className="mt-3 text-[11.5px] leading-snug text-fg3">
        {z('模擬嘅係 agent 嘅軌跡（trajectory），唔係真 API 調用。兩種就緒度之下，model 同 agent code 完全一樣，只有 data 狀況唔同。機制名係 Google Cloud 現有產品；公司、訂單、金額全部虛構。',
          'What is simulated is the agent\'s trajectory, not live API calls. Model and agent code are identical under both readiness settings; only the state of the data differs. Mechanism names are real Google Cloud products; the company, orders and amounts are fictional.')}
      </p>
    </Panel>
  );
}
