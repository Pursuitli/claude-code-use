'use client';

import React, { useEffect, useMemo, useState } from 'react';
import type { ComponentType } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import { Button, Disclosure, Panel, Segmented, SimBadge, Slider, Stat, cx, fmt } from '../../_components/ui';
import { Lines } from '../../_components/charts';
import { useLang } from '@/lib/gcp/store';
import { ALL_TABLES } from '@/lib/gcp/sql/datasets';
import { ON_DEMAND_USD_PER_TIB, TIB, estimateCost } from '@/lib/gcp/sql/cost';

/* Widgets for bigquery/basics and bigquery/performance-cost.
   Every simulator bills against the PRETEND production-scale table described in
   lib/gcp/sql/datasets.ts (bank.transactions: 3 billion rows, 181 daily partitions)
   using the estimator in lib/gcp/sql/cost.ts. Nothing here calls Google Cloud. */

type Lang = 'zh' | 'en';
type B = { zh: string; en: string };
function useL() { const lang = useLang() as Lang; return { lang, l: (zh: string, en: string) => (lang === 'zh' ? zh : en), b: (v: B) => v[lang] }; }

const TX = ALL_TABLES.find((t) => t.schema === 'bank' && t.name === 'transactions')!;
const TX_ROW_BYTES = TX.columns.reduce((a, c) => a + c.bytes, 0);
const TX_DAYS = 181; // 2026-01-01 .. 2026-06-30, one partition per day
const usdOf = (bytes: number) => (bytes / TIB) * ON_DEMAND_USD_PER_TIB;
const money = (v: number) => (v > 0 && v < 0.0001 ? '< $0.0001' : v < 10 ? fmt.usd(v, v < 0.1 ? 4 : 2) : fmt.usd(v, 0));

function Formula({ children }: { children: React.ReactNode }) {
  return <div className="gc-mono rounded-lg bg-well px-3 py-2 text-[11.5px] leading-[1.7] text-fg2">{children}</div>;
}
function Head({ title, sub, badge = true }: { title: string; sub?: string; badge?: boolean }) {
  return (
    <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
      <div className="min-w-0"><div className="text-[14.5px] font-semibold text-fg">{title}</div>{sub && <div className="mt-0.5 text-[12.5px] leading-snug text-fg3">{sub}</div>}</div>
      {badge && <SimBadge />}
    </div>
  );
}

/* ================================================================
   1. hierarchy — org → project → dataset → table / view / routine, plus jobs
================================================================ */

interface HNode { id: string; depth: number; type: B; name: string; what: B; iam: B; billing: B; location: B; pays?: B }
const HN: HNode[] = [
  { id: 'org', depth: 0, type: { zh: 'Organization', en: 'Organization' }, name: 'examplebank.com',
    what: { zh: '成間公司嘅根節點，對應公司嘅 Google Workspace／Cloud Identity 網域。', en: 'The root node for the whole company, tied to its Google Workspace / Cloud Identity domain.' },
    iam: { zh: '喺呢度 authorization 會一路向下繼承到所有 folder、project、dataset。組織 policy （例如「資源只可以開喺邊啲 region」）都喺呢層落。', en: 'A grant here is inherited by every folder, project and dataset below. Organization policies (for example "resources may only be created in these regions") are set here.' },
    billing: { zh: '本身唔出單。可以將 reservation 指派俾成個 organization。', en: 'Nothing is billed here directly. A reservation can be assigned to the whole organization.' },
    location: { zh: '冇位置。', en: 'No location.' } },
  { id: 'folder', depth: 1, type: { zh: 'Folder', en: 'Folder' }, name: 'apac-data',
    what: { zh: '將 project 分組（按業務線、地區、環境）。純粹係管理用。', en: 'Groups projects by business line, region or environment. Purely administrative.' },
    iam: { zh: 'Authorization 向下繼承；reservation 亦可以指派到 folder。', en: 'Grants inherit downwards; a reservation can also be assigned to a folder.' },
    billing: { zh: '本身唔出單。', en: 'Nothing is billed here directly.' },
    location: { zh: '冇位置。', en: 'No location.' } },
  { id: 'pdata', depth: 2, type: { zh: 'Project（放 data）', en: 'Project (owns data)' }, name: 'bank-data-prod',
    what: { zh: 'Project 係 Google Cloud 嘅基本單位：API 開關、配額、bill 都掛喺 project。呢個 project 擁有 dataset。', en: 'The project is the basic unit of Google Cloud: API enablement, quotas and billing hang off it. This one owns the datasets.' },
    iam: { zh: 'Data team 喺呢度有 `bigquery.dataOwner`／`dataEditor`；analyst 通常唔需要喺呢度有任何 project 級 permission。', en: 'The data team holds `bigquery.dataOwner` / `dataEditor` here; analysts usually need no project-level role here at all.' },
    billing: { zh: '**Storage bill**入呢個 project（邊個擁有 dataset，邊個俾 storage 費）。', en: '**Storage is billed here** (the project that owns the dataset pays for storage).' },
    location: { zh: 'Project 本身冇位置；位置係 dataset 嘅屬性。', en: 'A project has no location; location is a property of each dataset.' },
    pays: { zh: '俾 storage', en: 'pays storage' } },
  { id: 'dataset', depth: 3, type: { zh: 'Dataset', en: 'Dataset' }, name: 'bank  ·  asia-east2',
    what: { zh: '表嘅容器，類似 Postgres 入面嘅 schema。亦係設定預設到期日、storage billing 模式（logical／physical）嘅地方。', en: 'A container for tables, much like a schema in Postgres. Also where default expiration and the storage billing model (logical / physical) are set.' },
    iam: { zh: '最常用嘅 authorization 層：俾 analyst group `bigquery.dataViewer` 喺呢個 dataset。', en: 'The most common place to grant access: give the analyst group `bigquery.dataViewer` on this dataset.' },
    billing: { zh: 'Storage billing 模式按 dataset 揀。費用入擁有佢嘅 project。', en: 'The storage billing model is chosen per dataset. The cost lands on the owning project.' },
    location: { zh: '**位置喺建立嗰刻定死，之後改唔到**（例如 `asia-east2` 香港、`asia-southeast1` 新加坡，或者 `US`／`EU` multi-region）。data sovereignty 嘅答案就喺呢度。', en: '**Location is fixed at creation and cannot be changed** (for example `asia-east2` Hong Kong, `asia-southeast1` Singapore, or the `US` / `EU` multi-regions). This is where the data-sovereignty answer lives.' } },
  { id: 'table', depth: 4, type: { zh: 'Table', en: 'Table' }, name: 'transactions',
    what: { zh: '真正 storage data 嘅地方（Capacitor columnar file，放喺 Colossus）。partition 同 clustering 係 table 嘅屬性。', en: 'Where data is physically stored (Capacitor columnar files on Colossus). Partitioning and clustering are properties of the table.' },
    iam: { zh: '可以單獨喺 table authorization；再細緻啲有 row-level 同 column-level 控制（Enterprise 以上或 on-demand）。', en: 'Roles can be granted on a single table; finer still are row-level and column-level controls (Enterprise and above, or on-demand).' },
    billing: { zh: '按 storage bytes 計；連續 90 日冇改過嘅表或 partition 自動轉 long-term 價。', en: 'Billed by bytes stored; a table or partition unmodified for 90 days drops to the long-term rate automatically.' },
    location: { zh: '跟 dataset。', en: 'Inherits the dataset location.' } },
  { id: 'view', depth: 4, type: { zh: 'View', en: 'View' }, name: 'v_daily_spend',
    what: { zh: '一句 storage 起嘅 SQL。普通 view 唔儲 data，每次 query 都重新行一次底層 SQL；materialized view 先會預先計好。', en: 'A stored SQL statement. A plain view stores no data and re-runs its SQL every time; a materialized view is the precomputed kind.' },
    iam: { zh: '可以單獨 authorization，常用嚟只開放部分 column 俾 downstream 團隊。', en: 'Can be granted on its own, commonly used to expose only some columns to downstream teams.' },
    billing: { zh: '普通 view 冇 storage 費；query 照底層表 bytes scanned 計。', en: 'A plain view has no storage cost; queries bill for what they scan in the underlying tables.' },
    location: { zh: '跟 dataset。', en: 'Inherits the dataset location.' } },
  { id: 'routine', depth: 4, type: { zh: 'Routine', en: 'Routine' }, name: 'mask_account()',
    what: { zh: 'Function 同 stored procedure 嘅統稱：可重用嘅 SQL／JavaScript／Python 邏輯。', en: 'The collective name for functions and stored procedures: reusable SQL / JavaScript / Python logic.' },
    iam: { zh: '可以單獨 authorization。', en: 'Can be granted on its own.' },
    billing: { zh: '本身唔收費；被 query 調用時計入嗰個 query 嘅 compute。', en: 'No charge by itself; its work is billed as part of the query that calls it.' },
    location: { zh: '跟 dataset。', en: 'Inherits the dataset location.' } },
  { id: 'pjob', depth: 2, type: { zh: 'Project（行 query）', en: 'Project (runs queries)' }, name: 'bank-analytics',
    what: { zh: 'Analyst 同 BI 工具用呢個 project 嚟「行」query。佢可以完全冇自己嘅 data。', en: 'Analysts and BI tools use this project to *run* queries. It may hold no data of its own.' },
    iam: { zh: 'Analyst 喺呢度要有 `bigquery.jobUser`（只可以喺 project 層 authorization），先可以開 job。', en: 'Analysts need `bigquery.jobUser` here (grantable at project level only) to create jobs.' },
    billing: { zh: '**On-demand compute bill**入呢個 project：邊個 project 行 job，邊個俾 scan 費。', en: '**On-demand compute is billed here**: the project that runs the job pays for the bytes scanned.' },
    location: { zh: 'Project 冇位置；job 會喺佢讀嘅 dataset 所在位置執行。', en: 'No location; a job executes in the location of the datasets it reads.' },
    pays: { zh: '俾 on-demand compute', en: 'pays on-demand compute' } },
  { id: 'job', depth: 3, type: { zh: 'Job', en: 'Job' }, name: 'query job  bquxjob_4f1a…',
    what: { zh: '**每一次 query、載入（load）、匯出（extract）、replication （copy）都係一個 job。** Job 屬於 project，唔屬於 dataset。Connection（連去外部 data source 嘅憑證）同樣屬於 project。', en: '**Every query, load, extract and copy is a job.** Jobs belong to the project, not to a dataset. Connections (credentials for external sources) also belong to the project.' },
    iam: { zh: '開 job 要 `jobUser`；讀 data 要另外喺 dataset 有 `dataViewer`。兩樣缺一不可。', en: 'Creating a job needs `jobUser`; reading the data separately needs `dataViewer` on the dataset. Both are required.' },
    billing: { zh: 'Job 記低 scan 咗幾多 bytes、用咗幾多 slot-ms、邊個行。`INFORMATION_SCHEMA.JOBS` 就係成個 FinOps 嘅 data 來源。', en: 'A job records bytes scanned, slot-milliseconds used and who ran it. `INFORMATION_SCHEMA.JOBS` is the raw material of BigQuery FinOps.' },
    location: { zh: 'Job 有位置，必須同佢讀寫嘅 dataset 一致；一句 query 唔可以 join 兩個唔同位置嘅 dataset。', en: 'A job has a location that must match the datasets it touches; one query cannot join datasets in two different locations.' } },
  { id: 'padmin', depth: 2, type: { zh: 'Project（管理 slot）', en: 'Project (administration)' }, name: 'bank-bq-admin',
    what: { zh: '用 capacity pricing 嘅公司會開一個「administration project」專門買 slot 同管 reservation。', en: 'Companies on capacity pricing keep an "administration project" whose only job is to buy slots and hold reservations.' },
    iam: { zh: 'Platform 團隊喺呢度有 `bigquery.resourceAdmin`。', en: 'The platform team holds `bigquery.resourceAdmin` here.' },
    billing: { zh: '**Slot（capacity） bill**入呢個 project，之後可以按 usage 分攤返俾各個消費 project。', en: '**Slot (capacity) charges land here**, and can then be attributed back to the consuming projects.' },
    location: { zh: 'Project 冇位置；reservation 同 commitment 係 regional。', en: 'No location; reservations and commitments are regional.' },
    pays: { zh: '俾 slot（如用 capacity）', en: 'pays slots (if on capacity)' } },
  { id: 'resv', depth: 3, type: { zh: 'Reservation', en: 'Reservation' }, name: 'prod-etl  ·  asia-east2',
    what: { zh: '一池 slot（有 baseline 同 autoscale 上限），指派俾 organization、folder 或者 project。被指派嘅 project 行 query 就唔再按 TiB 計。', en: 'A pool of slots (with a baseline and an autoscale ceiling) assigned to an organization, folder or project. Queries from an assigned project stop being billed per TiB.' },
    iam: { zh: '由 `resourceAdmin` 建立同指派。', en: 'Created and assigned by `resourceAdmin`.' },
    billing: { zh: '按 slot-hour 計，入 administration project。', en: 'Billed per slot-hour to the administration project.' },
    location: { zh: 'Regional：香港 dataset 嘅 query 要用香港 region 嘅 reservation。', en: 'Regional: queries on a Hong Kong dataset need a reservation in the Hong Kong region.' } },
];

function Hierarchy() {
  const { l, b } = useL();
  const [sel, setSel] = useState('dataset');
  const [mode, setMode] = useState<'explore' | 'pays'>('explore');
  const n = HN.find((x) => x.id === sel)!;
  const rows: [string, B][] = [[l('係乜', 'What it is'), n.what], ['IAM', n.iam], [l('Bill', 'Billing'), n.billing], [l('位置', 'Location'), n.location]];
  return (
    <Panel>
      <Head title={l('BigQuery 資源 model', 'The BigQuery resource model')} sub={l('撳任何一層，睇 permission、bill 同位置分別喺邊度決定。名稱係虛構例子。', 'Click any level to see where access, billing and location are decided. Names are fictional.')} badge={false} />
      <Segmented value={mode} onChange={setMode} size="sm" options={[{ value: 'explore', label: l('逐層睇', 'Explore levels') }, { value: 'pays', label: l('一句 query 邊個俾錢？', 'Who pays for one query?') }]} />
      <div className="mt-3 grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <div className="space-y-1">
          {HN.map((x) => (
            <button key={x.id} type="button" onClick={() => setSel(x.id)} aria-pressed={sel === x.id}
              style={{ marginLeft: x.depth * 14, width: `calc(100% - ${x.depth * 14}px)` }}
              className={cx('flex items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-left transition-colors',
                sel === x.id ? 'border-brand bg-brandsoft' : 'border-rule2 bg-panel hover:border-rule')}>
              <span className="min-w-0">
                <span className="block text-[10.5px] font-semibold uppercase tracking-wide text-fg3">{b(x.type)}</span>
                <span className="gc-mono block truncate text-[12.5px] text-fg">{x.name}</span>
              </span>
              {mode === 'pays' && x.pays && <span className="shrink-0 rounded-full bg-warnsoft px-2 py-0.5 text-[10.5px] font-semibold text-warn">{b(x.pays)}</span>}
            </button>
          ))}
        </div>
        <div className="rounded-xl border border-rule2 bg-panel p-3.5">
          {mode === 'pays' ? (
            <div className="space-y-2.5 text-[13.5px] leading-[1.7] text-fg2">
              <div className="text-[13.5px] font-semibold text-fg">{l('Analyst 喺 bank-analytics 查 bank-data-prod.bank.transactions', 'An analyst in bank-analytics queries bank-data-prod.bank.transactions')}</div>
              <ol className="list-decimal space-y-1.5 pl-5">
                <li>{l('Query 變成一個 job，屬於 bank-analytics（佢喺嗰度有 jobUser）。', 'The query becomes a job owned by bank-analytics (where the analyst holds jobUser).')}</li>
                <li>{l('BigQuery 檢查佢喺 dataset bank 有冇 dataViewer。冇就拒絕，一個 byte 都唔讀。', 'BigQuery checks for dataViewer on dataset bank. Without it the job is refused before a byte is read.')}</li>
                <li>{l('On-demand：scan 費入 bank-analytics。如果 bank-analytics 被指派咗 reservation：改為用 bank-bq-admin 買嘅 slot，冇按 TiB 收費。', 'On-demand: the scan charge goes to bank-analytics. If bank-analytics is assigned to a reservation, the job uses slots paid for by bank-bq-admin instead, with no per-TiB charge.')}</li>
                <li>{l('Storage 費一直由 bank-data-prod 俾，同邊個 query 無關。', 'Storage is always paid by bank-data-prod, whoever queries it.')}</li>
              </ol>
              <p className="text-[12.5px] text-fg3">{l('呢個分離就係「data team 擁有 data、各業務部門各自俾自己嘅 query 費」嘅基礎，亦係 chargeback 做得到嘅原因。', 'This split is what lets a data team own the data while each business unit pays for its own queries, and it is why chargeback is possible.')}</p>
            </div>
          ) : (
            <dl className="gc-fade space-y-2.5" key={n.id}>
              <div className="gc-mono text-[13px] font-semibold text-fg">{n.name}</div>
              {rows.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[11px] font-semibold uppercase tracking-wide text-fg3">{k}</dt>
                  <dd className="mt-0.5 text-[13.5px] leading-[1.65] text-fg2">{b(v).split(/(\*\*[^*]+\*\*|`[^`]+`)/).map((s, i) => s.startsWith('**') ? <strong key={i} className="font-semibold text-fg">{s.slice(2, -2)}</strong> : s.startsWith('`') ? <code key={i} className="gc-mono rounded bg-well px-1 text-[12px] text-fg">{s.slice(1, -1)}</code> : s)}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </Panel>
  );
}

/* ================================================================
   2. colscan — which columns does the query read?
================================================================ */

function ColScan() {
  const { l, b } = useL();
  const [on, setOn] = useState<Record<string, boolean>>({ amount: true, category: true });
  const cols = TX.columns.filter((c) => on[c.name]);
  const perRow = cols.reduce((a, c) => a + c.bytes, 0);
  const bytes = TX.sim.rows * perRow;
  const full = TX.sim.rows * TX_ROW_BYTES;
  const maxB = Math.max(...TX.columns.map((c) => c.bytes));
  const setAll = (v: boolean) => setOn(Object.fromEntries(TX.columns.map((c) => [c.name, v])));
  return (
    <Panel>
      <Head title={l('你 SELECT 邊幾欄，就俾邊幾欄嘅錢', 'You pay for the columns you select')} sub={l('bank.transactions 模擬為 30 億行、未 partition。撳 column 加入或移出 SELECT。', 'bank.transactions simulated at 3 billion rows, unpartitioned. Click a column to add it to or remove it from the SELECT.')} />
      <div className="mb-3 flex flex-wrap gap-2">
        <Button size="sm" onClick={() => setAll(true)}>SELECT *</Button>
        <Button size="sm" onClick={() => setOn({ amount: true, category: true })}>SELECT category, amount</Button>
        <Button size="sm" variant="ghost" onClick={() => setAll(false)}>{l('清空', 'Clear')}</Button>
      </div>
      <div className="grid gap-1.5 sm:grid-cols-2">
        {TX.columns.map((c) => (
          <button key={c.name} type="button" aria-pressed={!!on[c.name]} onClick={() => setOn((s) => ({ ...s, [c.name]: !s[c.name] }))}
            className={cx('rounded-lg border px-2.5 py-1.5 text-left transition-colors', on[c.name] ? 'border-brand bg-brandsoft' : 'border-rule2 bg-panel hover:border-rule')}>
            <div className="flex items-baseline justify-between gap-2">
              <span className="gc-mono text-[12.5px] text-fg">{c.name}</span>
              <span className="gc-num text-[11.5px] text-fg3">{c.bytes} B × 3B = {fmt.bytes(c.bytes * TX.sim.rows)}</span>
            </div>
            <div className="mt-1 h-1.5 rounded-full bg-well"><div className={cx('h-1.5 rounded-full', on[c.name] ? 'bg-brand' : 'bg-rule')} style={{ width: `${(c.bytes / maxB) * 100}%` }} /></div>
            <div className="mt-1 text-[11.5px] text-fg3">{b(c.desc)}</div>
          </button>
        ))}
      </div>
      <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
        <Stat label={l('Bytes scanned', 'Bytes scanned')} value={fmt.bytes(bytes)} sub={l(`${cols.length} / ${TX.columns.length} 欄`, `${cols.length} of ${TX.columns.length} columns`)} />
        <Stat label={l('On-demand 每次', 'On-demand, per run')} value={money(usdOf(bytes))} sub={`$${ON_DEMAND_USD_PER_TIB} / TiB`} />
        <Stat label={l('對比 SELECT *', 'Versus SELECT *')} value={fmt.pct(full ? bytes / full : 0, 0)} sub={`SELECT * = ${fmt.bytes(full)}`} tone={bytes / full > 0.6 ? 'bad' : bytes / full < 0.3 ? 'ok' : undefined} />
      </div>
      <div className="mt-3"><Formula>bytes = rows × Σ(bytes per row of each selected column) = 3,000,000,000 × {perRow} B<br />cost = bytes ÷ 2^40 × ${ON_DEMAND_USD_PER_TIB}</Formula></div>
      <p className="mt-2 text-[12px] leading-snug text-fg3">{l('留意：WHERE 入面用到嘅欄都要讀，所以都計錢。加 LIMIT 10 唔會令數字細咗（未 clustering 嘅表）。', 'Note: columns used in WHERE are read too, so they are billed. Adding LIMIT 10 does not shrink the number on a non-clustered table.')}</p>
    </Panel>
  );
}

/* ================================================================
   3. queryexec — one query through the Dremel tree
================================================================ */

const QE_SQL = `SELECT category, SUM(amount) AS total
FROM bank.transactions
WHERE txn_date BETWEEN '2026-06-24' AND '2026-06-30'
GROUP BY category`;
/** Illustrative work model: slot-seconds of work per stage and how far the stage can be parallelised. */
const QE_STAGES = [
  { id: 'S00', work: 96, par: 24, name: { zh: 'Input：讀取 + filter + 局部 aggregation', en: 'Input: scan + filter + partial aggregate' } },
  { id: 'S01', work: 12, par: 4, name: { zh: 'Shuffle 之後：最終 aggregation', en: 'After shuffle: final aggregate' } },
  { id: 'S02', work: 1, par: 1, name: { zh: 'Output：交返結果', en: 'Output: return the result' } },
];
const QE_PLAN_S = 0.4;
const QE_STEPS: { layer: 'root' | 'leaf' | 'shuffle' | 'mixer'; store?: boolean; t: B; d: B }[] = [
  { layer: 'root', t: { zh: '1. Parse 同 plan', en: '1. Parse and plan' }, d: { zh: 'Root 收到 SQL，檢查語法同 permission，將 query 拆成 stage。未讀任何 data，已經靠 metadata 決定只需要 7 個 partition、3 欄。', en: 'The root receives the SQL, checks syntax and permissions, and splits the query into stages. Before any data is read, metadata has already narrowed the work to 7 partitions and 3 columns.' } },
  { layer: 'leaf', store: true, t: { zh: '2. Leaf 由 Colossus 讀 data', en: '2. Leaves read from Colossus' }, d: { zh: '每個 leaf task 佔用一個 slot，經 Jupiter network 由 Colossus 讀 Capacitor file，只讀 txn_date、amount、category 三欄，其餘七欄完全唔掂。', en: 'Each leaf task holds one slot and reads Capacitor files from Colossus over the Jupiter network: only txn_date, amount and category. The other seven columns are never touched.' } },
  { layer: 'leaf', t: { zh: '3. 局部 aggregation', en: '3. Partial aggregation' }, d: { zh: '每個 leaf 喺自己嗰份 data 度先做一次 GROUP BY，將幾千萬行壓成最多 9 行（每個 category 一行）。越早縮細，之後要搬嘅 data 越少。', en: 'Each leaf runs its own GROUP BY on its share, collapsing tens of millions of rows into at most 9 (one per category). Shrinking early means less data to move later.' } },
  { layer: 'shuffle', t: { zh: '4. Shuffle', en: '4. Shuffle' }, d: { zh: '局部結果按 category 嘅 hash 經 memory shuffle 層重新分發，保證同一個 category 去到同一個 mixer。Shuffle 係獨立嘅服務，唔係 worker 之間直接傳。', en: 'Partial results are redistributed by hash of category through the in-memory shuffle tier, so every row for one category reaches the same mixer. Shuffle is a separate service, not workers talking to each other directly.' } },
  { layer: 'mixer', t: { zh: '5. Mixer 做最終 aggregation', en: '5. Mixers finish the aggregation' }, d: { zh: 'Mixer 將各 leaf 嘅局部總和加埋，得出每個 category 嘅最終 SUM。', en: 'Mixers add up the partial sums from the leaves to produce the final SUM per category.' } },
  { layer: 'root', t: { zh: '6. Root 交返 9 行', en: '6. Root returns 9 rows' }, d: { zh: 'Root 合併 mixer 輸出，寫入一張臨時結果表，交返俾你。bill 按第 2 步讀咗幾多 bytes 計（on-demand），同行咗幾耐無關。', en: 'The root merges mixer output, writes it to a temporary result table and returns it. On-demand billing is for the bytes read in step 2, regardless of how long it took.' } },
];

function QueryExec() {
  const { l, b } = useL();
  const [step, setStep] = useState(0);
  const [slots, setSlots] = useState(12);
  const [play, setPlay] = useState(false);
  useEffect(() => {
    if (!play) return;
    const id = window.setInterval(() => setStep((s) => { if (s >= QE_STEPS.length - 1) { setPlay(false); return s; } return s + 1; }), 2200);
    return () => window.clearInterval(id);
  }, [play]);
  const est = useMemo(() => estimateCost(QE_SQL, { partitioned: true, clustered: true }), []);
  const times = QE_STAGES.map((s) => s.work / Math.min(slots, s.par));
  const wall = QE_PLAN_S + times.reduce((a, x) => a + x, 0);
  const slotSec = QE_STAGES.reduce((a, s) => a + s.work, 0);
  const st = QE_STEPS[step];
  const running = Math.min(slots, 24);
  const W = 640; const used = new Set(['txn_date', 'amount', 'category']);
  const act = (layer: string) => st.layer === layer;
  const box = (on: boolean) => ({ fill: on ? 'var(--color-brandsoft)' : 'var(--color-canvas)', stroke: on ? 'var(--color-brand)' : 'var(--color-rule)', strokeWidth: on ? 1.6 : 1 });
  const leafX = (i: number) => 22 + i * 25;
  return (
    <Panel>
      <Head title={l('一句 query 點樣行過 Dremel 執行樹', 'One query through the Dremel execution tree')} sub={l('Stage 數目、工作量同時間係示意；bytes scanned 用課程嘅成本 model 計。', 'Stage counts, work and timings are illustrative; bytes scanned come from the course cost model.')} />
      <pre className="gc-mono mb-3 overflow-x-auto rounded-lg bg-well px-3 py-2 text-[12px] leading-[1.6] text-fg">{QE_SQL}</pre>
      <div className="overflow-x-auto">
        <svg viewBox={`0 0 ${W} 318`} style={{ minWidth: 560 }} className="w-full" role="img" aria-label={l('Dremel 執行樹', 'Dremel execution tree')}>
          {/* edges */}
          {[0, 1].map((m) => <line key={m} x1={W / 2} y1={46} x2={200 + m * 240} y2={84} stroke={act('root') && step === 5 ? 'var(--color-brand)' : 'var(--color-rule)'} strokeWidth={1.4} className={act('root') && step === 5 ? 'gc-flowing' : undefined} />)}
          {[0, 1].map((m) => <line key={m} x1={200 + m * 240} y1={116} x2={200 + m * 240} y2={140} stroke={act('mixer') ? 'var(--color-brand)' : 'var(--color-rule)'} strokeWidth={1.4} className={act('mixer') ? 'gc-flowing' : undefined} />)}
          {Array.from({ length: 24 }, (_, i) => <line key={i} x1={leafX(i) + 10} y1={196} x2={leafX(i) + 10} y2={166} stroke={act('shuffle') && i < running ? 'var(--color-brand)' : 'var(--color-rule2)'} strokeWidth={1.2} className={act('shuffle') && i < running ? 'gc-flowing' : undefined} />)}
          {Array.from({ length: 24 }, (_, i) => <line key={i} x1={leafX(i) + 10} y1={264} x2={leafX(i) + 10} y2={222} stroke={st.store && i < running ? 'var(--color-k-store)' : 'var(--color-rule2)'} strokeWidth={1.2} className={st.store && i < running ? 'gc-flowing' : undefined} />)}
          {/* root */}
          <rect x={W / 2 - 80} y={14} width={160} height={32} rx={8} {...box(act('root'))} />
          <text x={W / 2} y={34} textAnchor="middle" fontSize={12} fontWeight={600} fill="var(--color-fg)">Root server</text>
          {/* mixers */}
          {[0, 1].map((m) => (
            <g key={m}>
              <rect x={200 + m * 240 - 70} y={84} width={140} height={32} rx={8} {...box(act('mixer'))} />
              <text x={200 + m * 240} y={104} textAnchor="middle" fontSize={12} fontWeight={600} fill="var(--color-fg)">Mixer {m + 1}</text>
            </g>
          ))}
          {/* shuffle */}
          <rect x={22} y={140} width={W - 44} height={26} rx={6} fill={act('shuffle') ? 'var(--color-brandsoft)' : 'var(--color-well)'} stroke={act('shuffle') ? 'var(--color-brand)' : 'var(--color-rule)'} strokeDasharray="4 3" />
          <text x={W / 2} y={157} textAnchor="middle" fontSize={11} fill="var(--color-fg2)">{l('Memory shuffle（按 category hash 分發）', 'In-memory shuffle (hash on category)')}</text>
          {/* leaves */}
          {Array.from({ length: 24 }, (_, i) => {
            const on = i < running;
            return <rect key={i} x={leafX(i)} y={196} width={20} height={26} rx={4} fill={on ? (act('leaf') ? 'var(--color-brand)' : 'var(--color-brandsoft)') : 'var(--color-canvas)'} stroke={on ? 'var(--color-brand)' : 'var(--color-rule)'} strokeDasharray={on ? undefined : '3 2'} className={on && act('leaf') ? 'gc-pulse' : undefined} />;
          })}
          <text x={22} y={190} fontSize={10.5} fill="var(--color-fg3)" stroke="var(--color-canvas)" strokeWidth={4} paintOrder="stroke">{l(`Leaf task：24 個，同時行緊 ${running} 個（每個佔 1 個 slot）${slots < 24 ? `，${24 - running} 個排隊` : ''}`, `Leaf tasks: 24, ${running} running at once (1 slot each)${slots < 24 ? `, ${24 - running} waiting` : ''}`)}</text>
          {/* colossus */}
          <text x={22} y={257} fontSize={10.5} fill="var(--color-fg3)" stroke="var(--color-canvas)" strokeWidth={4} paintOrder="stroke">{l('Colossus 上嘅 Capacitor 欄（只讀有顏色嗰 3 欄 × 7 個 partition）', 'Capacitor columns on Colossus (only the 3 coloured columns × 7 partitions are read)')}</text>
          {TX.columns.map((c, i) => {
            const u = used.has(c.name); const x = 22 + i * 59.6;
            return (
              <g key={c.name}>
                <rect x={x} y={264} width={55} height={38} rx={5} fill={u ? 'var(--color-k-store)' : 'var(--color-well)'} opacity={u ? (st.store ? 1 : 0.55) : 1} stroke="var(--color-rule)" />
                <text x={x + 27.5} y={287} textAnchor="middle" fontSize={9.5} fill={u ? 'var(--color-canvas)' : 'var(--color-fg4)'} fontWeight={u ? 600 : 400}>{c.name.length > 9 ? c.name.slice(0, 8) + '…' : c.name}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="mt-2 rounded-lg border border-rule2 bg-panel px-3.5 py-3" aria-live="polite">
        <div className="text-[13.5px] font-semibold text-fg">{b(st.t)}</div>
        <p className="mt-1 text-[13.5px] leading-[1.7] text-fg2">{b(st.d)}</p>
      </div>
      <div className="mt-2.5 flex flex-wrap items-center gap-2">
        <Button size="sm" onClick={() => { setPlay(false); setStep((s) => Math.max(0, s - 1)); }} disabled={step === 0}><ChevronLeft className="h-4 w-4" />{l('上一步', 'Back')}</Button>
        <Button size="sm" variant="primary" onClick={() => { setPlay(false); setStep((s) => Math.min(QE_STEPS.length - 1, s + 1)); }} disabled={step === QE_STEPS.length - 1}>{l('下一步', 'Next')}<ChevronRight className="h-4 w-4" /></Button>
        <Button size="sm" onClick={() => { if (!play && step === QE_STEPS.length - 1) setStep(0); setPlay((p) => !p); }}>{play ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}{play ? l('暫停', 'Pause') : l('自動播放', 'Auto-play')}</Button>
        <Button size="sm" variant="ghost" onClick={() => { setPlay(false); setStep(0); }}><RotateCcw className="h-3.5 w-3.5" />{l('重設', 'Reset')}</Button>
        <span className="gc-num text-[12px] text-fg3">{step + 1} / {QE_STEPS.length}</span>
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div>
          <Slider label={l('可用 slot 數目', 'Slots available')} value={slots} onChange={setSlots} min={1} max={48} format={(v) => `${v} slots`}
            hint={l('S00 最多拆到 24 個平行 task，S01 最多 4 個。超過呢個數嘅 slot 幫唔到手。', 'S00 can split into at most 24 parallel tasks and S01 into 4. Slots beyond that cannot help.')} />
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <Stat label={l('完成時間（示意）', 'Wall-clock (illustrative)')} value={`${wall.toFixed(1)} s`} tone={slots >= 24 ? 'ok' : undefined} />
            <Stat label={l('總工作量', 'Total work')} value={`${slotSec} slot-s`} sub={l('slot 幾多都一樣', 'the same at any slot count')} />
            <Stat label={l('Bytes scanned', 'Bytes scanned')} value={fmt.bytes(est.bytes)} sub={l(`全表 SELECT * 係 ${fmt.bytes(est.fullScanBytes)}`, `SELECT * on the full table is ${fmt.bytes(est.fullScanBytes)}`)} />
            <Stat label={l('On-demand 費用', 'On-demand cost')} value={money(est.usd)} sub={l('同 slot 數無關', 'independent of slots')} />
          </div>
        </div>
        <div>
          <div className="mb-1.5 text-[12.5px] font-medium text-fg2">{l('Stage 時間線', 'Stage timeline')}</div>
          <div className="space-y-2">
            {[{ id: 'plan', name: { zh: 'Plan', en: 'Plan' }, t: QE_PLAN_S, n: 0 }, ...QE_STAGES.map((s, i) => ({ id: s.id, name: s.name, t: times[i], n: Math.min(slots, s.par) }))].map((s, i, arr) => {
              const before = arr.slice(0, i).reduce((a, x) => a + x.t, 0);
              return (
                <div key={s.id}>
                  <div className="flex justify-between gap-2 text-[11.5px] text-fg3"><span className="truncate">{s.id === 'plan' ? b(s.name) : `${s.id} · ${b(s.name)}`}</span><span className="gc-num shrink-0">{s.t.toFixed(1)} s{s.n ? ` · ${s.n} ${l('個 slot', s.n === 1 ? 'slot' : 'slots')}` : ''}</span></div>
                  <div className="mt-0.5 h-2.5 rounded-full bg-well"><div className="h-2.5 rounded-full bg-brand" style={{ marginLeft: `${(before / wall) * 100}%`, width: `${Math.max(1.5, (s.t / wall) * 100)}%` }} /></div>
                </div>
              );
            })}
          </div>
          <div className="mt-3"><Formula>wall = {QE_PLAN_S}s + Σ stage work ÷ min(slots, stage parallelism)<br />= {QE_PLAN_S} + 96÷{Math.min(slots, 24)} + 12÷{Math.min(slots, 4)} + 1÷1 = {wall.toFixed(1)} s</Formula></div>
        </div>
      </div>
    </Panel>
  );
}

/* ================================================================
   4. partition-cluster — which blocks does the query touch?
================================================================ */

const PC_Q: { id: string; label: B; sql: string; days?: [number, number]; acct?: boolean; trap?: boolean }[] = [
  { id: 'full', label: { zh: '全表 scan', en: 'Full scan' }, sql: 'SELECT *\nFROM bank.transactions' },
  { id: '7d', label: { zh: '最近 7 日', en: 'Last 7 days' }, sql: "SELECT category, SUM(amount)\nFROM bank.transactions\nWHERE txn_date BETWEEN '2026-06-24' AND '2026-06-30'\nGROUP BY category", days: [174, 180] },
  { id: 'acct', label: { zh: '一個戶口，全部日子', en: 'One account, all time' }, sql: 'SELECT txn_date, amount, category\nFROM bank.transactions\nWHERE account_id = 104233', acct: true },
  { id: 'acct7', label: { zh: '一個戶口，最近 7 日', en: 'One account, last 7 days' }, sql: "SELECT txn_date, amount, category\nFROM bank.transactions\nWHERE account_id = 104233\n  AND txn_date BETWEEN '2026-06-24' AND '2026-06-30'", days: [174, 180], acct: true },
  { id: 'trap', label: { zh: 'EXTRACT(MONTH) 陷阱', en: 'EXTRACT(MONTH) trap' }, sql: 'SELECT category, SUM(amount)\nFROM bank.transactions\nWHERE EXTRACT(MONTH FROM txn_date) = 3\nGROUP BY category', days: [59, 89], trap: true },
];
const PC_ROWS = 8; const PC_CW = 3.5; const PC_RH = 11;
const MONTHS = [['Jan', 0], ['Feb', 31], ['Mar', 59], ['Apr', 90], ['May', 120], ['Jun', 151]] as const;

function PartitionCluster() {
  const { l, b } = useL();
  const [part, setPart] = useState(true);
  const [clus, setClus] = useState(true);
  const [qid, setQid] = useState('7d');
  const [runs, setRuns] = useState(200);
  const q = PC_Q.find((x) => x.id === qid)!;
  const est = useMemo(() => estimateCost(q.sql, { partitioned: part, clustered: clus }), [q.sql, part, clus]);
  const tc = est.tables[0];
  const base = useMemo(() => estimateCost(q.sql, { partitioned: false, clustered: false }), [q.sql]);
  const partPruned = tc.partitionNote === 'pruned';
  const clusPruned = tc.clusterNote === 'pruned';
  const scanned = (d: number, r: number) => {
    if (partPruned && q.days && (d < q.days[0] || d > q.days[1])) return false;
    if (clusPruned) return part ? r === 3 : d >= 88 && d <= 90; // sorted blocks: one narrow band survives
    return true;
  };
  const gridW = TX_DAYS * PC_CW; const W = gridW + 16;
  const note = (): { tone: 'ok' | 'warn' | 'bad'; text: string } => {
    if (q.trap && part) return { tone: 'bad', text: l('Partition 開咗，但 query 用 EXTRACT() 包住 txn_date，BigQuery 冇辦法由 metadata 判斷邊個 partition 啱，只好全部讀。虛線框係你「以為」會讀嘅 3 月。改寫成 txn_date BETWEEN \'2026-03-01\' AND \'2026-03-31\' 就即刻得返 pruning。', 'Partitioning is on, but the query wraps txn_date in EXTRACT(), so BigQuery cannot tell from metadata which partitions qualify and reads them all. The dashed frame is the March you thought you were reading. Rewrite it as txn_date BETWEEN \'2026-03-01\' AND \'2026-03-31\' and pruning returns.') };
    if (partPruned && clusPruned) return { tone: 'ok', text: l('兩樣一齊用：partition 先剔走日子，clustering 再喺剩低嘅 partition 入面跳過唔關事嘅 block。', 'Both at work: partitioning drops the days first, then clustering skips the irrelevant blocks inside the partitions that remain.') };
    if (partPruned) return { tone: 'ok', text: l('Partition pruning：未讀 data 之前已經由 metadata 剔走範圍以外嘅 partition。', 'Partition pruning: out-of-range partitions are eliminated from metadata before any data is read.') };
    if (clusPruned) return { tone: 'ok', text: l(part ? '每個 partition 入面按 account_id 排好序，所以每個 partition 只需要讀包含呢個戶口嘅 block。但因為冇日期條件，181 個 partition 個個都要開。' : '成 張 table 按 account_id 排好序，只讀包含呢個戶口嘅一小段 block。', part ? 'Inside each partition the data is sorted by account_id, so only the blocks holding this account are read. With no date filter, though, all 181 partitions must be opened.' : 'The whole table is sorted by account_id, so only the short run of blocks holding this account is read.') };
    if (q.id === 'full') return { tone: 'warn', text: l('冇任何條件：partition 同 clustering 都幫唔到，全表、全部欄都要讀。', 'No filter at all: neither partitioning nor clustering can help, and every column of every block is read.') };
    return { tone: 'warn', text: l('Query 有條件，但表嘅設計用唔上：' + (q.days && !part ? '未 partition，日期條件剔唔走任何嘢。' : '') + (q.acct && !clus ? '未 clustering，account_id 嘅行散落每一個 block。' : ''), 'The query has a filter, but the table design cannot use it: ' + (q.days && !part ? 'not partitioned, so the date filter eliminates nothing. ' : '') + (q.acct && !clus ? 'not clustered, so rows for the account are scattered across every block.' : '')) };
  };
  const nt = note();
  return (
    <Panel>
      <Head title={l('Partition × clustering simulator', 'Partition × cluster simulator')} sub={l('bank.transactions：30 億行、181 日。每一直行係一日（partition），每格代表嗰日嘅一批 block。', 'bank.transactions: 3 billion rows, 181 days. Each vertical strip is one day (a partition); each cell stands for a batch of that day\'s blocks.')} />
      <div className="flex flex-wrap gap-x-5 gap-y-2">
        <label className="inline-flex items-center gap-2 text-[13px] text-fg2"><input type="checkbox" checked={part} onChange={(e) => setPart(e.target.checked)} className="h-4 w-4 accent-[var(--color-brand)]" /><span><span className="gc-mono text-fg">PARTITION BY txn_date</span></span></label>
        <label className="inline-flex items-center gap-2 text-[13px] text-fg2"><input type="checkbox" checked={clus} onChange={(e) => setClus(e.target.checked)} className="h-4 w-4 accent-[var(--color-brand)]" /><span><span className="gc-mono text-fg">CLUSTER BY account_id</span></span></label>
      </div>
      <div className="mt-3"><Segmented value={qid} onChange={setQid} size="sm" options={PC_Q.map((x) => ({ value: x.id, label: b(x.label) }))} /></div>
      <pre className="gc-mono mt-2.5 overflow-x-auto rounded-lg bg-well px-3 py-2 text-[12px] leading-[1.6] text-fg">{q.sql}</pre>
      <div className="mt-3 overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${PC_ROWS * PC_RH + 34}`} style={{ minWidth: 600 }} className="w-full" role="img" aria-label={l('Scan 到嘅 block', 'Blocks scanned')}>
          {MONTHS.map(([m, d]) => <text key={m} x={8 + d * PC_CW + 2} y={11} fontSize={10} fill="var(--color-fg3)">{m}</text>)}
          {Array.from({ length: TX_DAYS }, (_, d) => Array.from({ length: PC_ROWS }, (_, r) => {
            const s = scanned(d, r);
            return <rect key={`${d}-${r}`} x={8 + d * PC_CW} y={16 + r * PC_RH} width={part ? PC_CW - 0.8 : PC_CW} height={PC_RH - 1.2} fill={s ? 'var(--color-brand)' : 'var(--color-well)'} opacity={s ? 0.95 : 1} />;
          }))}
          {part && MONTHS.slice(1).map(([m, d]) => <line key={m} x1={8 + d * PC_CW - 0.4} y1={13} x2={8 + d * PC_CW - 0.4} y2={16 + PC_ROWS * PC_RH} stroke="var(--color-fg4)" strokeWidth={0.6} />)}
          {q.trap && q.days && <rect x={8 + q.days[0] * PC_CW - 1} y={14.5} width={(q.days[1] - q.days[0] + 1) * PC_CW + 1.2} height={PC_ROWS * PC_RH + 1.5} fill="none" stroke="var(--color-fg)" strokeWidth={1.2} strokeDasharray="4 3" />}
          <text x={8} y={PC_ROWS * PC_RH + 29} fontSize={10} fill="var(--color-fg3)">{part ? l('181 個每日 partition →', '181 daily partitions →') : l('未 partition：一整 張 table，block 按寫入先後排', 'Not partitioned: one table, blocks in arrival order')}</text>
        </svg>
      </div>
      <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-fg3">
        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-brand" />{l('要讀', 'Scanned')}</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm border border-rule bg-well" />{l('跳過（唔計錢）', 'Skipped (not billed)')}</span>
        <span>{l('圖中每個 partition 畫 8 格；數字用 model 計，唔係數格仔。', 'Each partition is drawn as 8 cells; the numbers come from the model, not from counting cells.')}</span>
      </div>
      <div className={cx('mt-3 rounded-lg px-3.5 py-2.5 text-[13.5px] leading-[1.65]', nt.tone === 'ok' ? 'bg-oksoft text-ok' : nt.tone === 'bad' ? 'bg-badsoft text-bad' : 'bg-warnsoft text-warn')}>{nt.text}</div>
      <div className="mt-3 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        <Stat label={l('Bytes scanned', 'Bytes scanned')} value={fmt.bytes(est.bytes)} sub={l(`冇 partition 冇 clustering：${fmt.bytes(base.bytes)}`, `With neither: ${fmt.bytes(base.bytes)}`)} tone={est.bytes < base.bytes * 0.5 ? 'ok' : undefined} />
        <Stat label={l('On-demand 每次', 'On-demand, per run')} value={money(est.usd)} sub={`$${ON_DEMAND_USD_PER_TIB} / TiB`} />
        <Stat label={l('節省', 'Saved')} value={fmt.pct(base.bytes ? 1 - est.bytes / base.bytes : 0, est.bytes / base.bytes < 0.01 ? 2 : 0)} sub={l('對比同一句 query 喺原始表', 'versus the same query on the raw table')} />
        <Stat label={l(`每月（每日 ${runs} 次）`, `Monthly (${runs} runs/day)`)} value={money(est.usd * runs * 30)} sub={l(`原始表：${money(base.usd * runs * 30)}`, `Raw table: ${money(base.usd * runs * 30)}`)} />
      </div>
      <div className="mt-3"><Slider label={l('呢句 query 每日行幾多次（dashboard 每次刷新都係一次）', 'Runs per day (every dashboard refresh is one run)')} value={runs} onChange={setRuns} min={1} max={2000} step={1} format={(v) => fmt.num(v)} /></div>
      <div className="mt-3"><Formula>
        bytes = rows × Σ(column bytes) × partition fraction × block fraction<br />
        = 3,000,000,000 × {tc.columns.length === TX.columns.length ? TX_ROW_BYTES : tc.columns.reduce((a, c) => a + (TX.columns.find((x) => x.name === c)?.bytes ?? 0), 0)} B ({tc.allColumns ? l('全部 10 欄', 'all 10 columns') : tc.columns.join(', ')}) × {tc.partitionFraction === 1 ? '1' : `${Math.round(tc.partitionFraction * TX_DAYS)}/${TX_DAYS}`} × {tc.clusterFraction === 1 ? '1' : tc.clusterFraction}<br />
        cost = bytes ÷ 2^40 × ${ON_DEMAND_USD_PER_TIB}
      </Formula></div>
      <p className="mt-2 text-[12px] leading-snug text-fg3">{l('Model 同 SQL 實驗室用嘅 lib/gcp/sql/cost.ts 一樣。Block fraction 0.002 係示意：真實數字視乎 data 排得幾齊，而且 dry run 對 clustering 表只能俾上限，實際 bill 通常更低。', 'Same model as the SQL playground (lib/gcp/sql/cost.ts). The 0.002 block fraction is illustrative: the real figure depends on how well sorted the data is, and a dry run on a clustered table gives only an upper bound; the actual bill is usually lower.')}</p>
    </Panel>
  );
}

/* ================================================================
   5. pricing-calc — on-demand vs Editions, and storage billing
================================================================ */

/* BigQuery list prices, USD, us-central1 (default tab of the pricing page).
   Read from https://cloud.google.com/bigquery/pricing on 2026-12-12. Other regions differ. */
const FREE_TIB_PER_MONTH = 1;
const SLOT_HOUR_USD = {
  standard: { payg: 0.04, y1: 0.036, y3: 0.032 },   // y1 / y3 = spend-based "BigQuery CUD" (Standard has no slot commitments)
  enterprise: { payg: 0.06, y1: 0.048, y3: 0.036 }, // y1 / y3 = resource (slot) CUD
  eplus: { payg: 0.10, y1: 0.08, y3: 0.06 },        // y1 / y3 = resource (slot) CUD
} as const;
const STANDARD_MAX_SLOTS = 1600;                     // per reservation
const HOURS_PER_MONTH = 730;
const DAYS_PER_MONTH = HOURS_PER_MONTH / 24;
const STORAGE_USD_PER_GIB_HOUR = { activeLogical: 0.000031507, longLogical: 0.000021918, activePhysical: 0.000054795, longPhysical: 0.000027397 };
const perGibMonth = (k: keyof typeof STORAGE_USD_PER_GIB_HOUR) => STORAGE_USD_PER_GIB_HOUR[k] * HOURS_PER_MONTH;

type Edition = keyof typeof SLOT_HOUR_USD;
type Commit = 'payg' | 'y1' | 'y3';
const ED_NAME: Record<Edition, string> = { standard: 'Standard', enterprise: 'Enterprise', eplus: 'Enterprise Plus' };

function PricingCalc() {
  const { l } = useL();
  const [tib, setTib] = useState(300);
  const [slots, setSlots] = useState(400);
  const [hours, setHours] = useState(8);
  const [ed, setEd] = useState<Edition>('enterprise');
  const [commit, setCommit] = useState<Commit>('payg');
  const [stTib, setStTib] = useState(50);
  const [ratio, setRatio] = useState(4);
  const [lt, setLt] = useState(50);

  const rate = SLOT_HOUR_USD[ed];
  const onDemand = Math.max(0, tib - FREE_TIB_PER_MONTH) * ON_DEMAND_USD_PER_TIB;
  const autoscale = slots * hours * DAYS_PER_MONTH * rate.payg;
  const committed = commit === 'payg' ? null : slots * HOURS_PER_MONTH * rate[commit];
  const capacity = committed ?? autoscale;
  const breakEven = capacity / ON_DEMAND_USD_PER_TIB + FREE_TIB_PER_MONTH;
  const cudHours = commit === 'payg' ? null : (rate[commit] / rate.payg) * 24;
  const best = Math.min(onDemand, autoscale, committed ?? Infinity);
  const xMax = Math.max(tib * 1.6, breakEven * 1.6, 50);
  const data = Array.from({ length: 25 }, (_, i) => {
    const x = (xMax / 24) * i;
    return { tib: fmt.num(x, 0), od: Math.max(0, x - FREE_TIB_PER_MONTH) * ON_DEMAND_USD_PER_TIB, as: autoscale, ...(committed != null ? { cm: committed } : {}) };
  });
  const series = [{ key: 'od', label: 'On-demand' }, { key: 'as', label: l(`${ED_NAME[ed]} autoscale（用幾多俾幾多）`, `${ED_NAME[ed]} autoscale (pay as you go)`) }, ...(committed != null ? [{ key: 'cm', label: l(`${ED_NAME[ed]} ${commit === 'y1' ? '1 年' : '3 年'}承諾（24×7）`, `${ED_NAME[ed]} ${commit === 'y1' ? '1-yr' : '3-yr'} commitment (24×7)`) }] : [])];

  const gib = stTib * 1024; const ltf = lt / 100;
  const logical = gib * ((1 - ltf) * perGibMonth('activeLogical') + ltf * perGibMonth('longLogical'));
  const physical = (gib / ratio) * ((1 - ltf) * perGibMonth('activePhysical') + ltf * perGibMonth('longPhysical'));
  const beRatio = ((1 - ltf) * perGibMonth('activePhysical') + ltf * perGibMonth('longPhysical')) / ((1 - ltf) * perGibMonth('activeLogical') + ltf * perGibMonth('longLogical'));

  return (
    <Panel>
      <Head title={l('On-demand 定 Editions？', 'On-demand or Editions?')} sub={l('Unit price 係 2026-12-12 喺官方價目頁讀到嘅 us-central1 牌價；工作量係你輸入嘅假設。', 'Unit prices are us-central1 list prices read from the official page on 2026-12-12; the workload is your assumption.')} />
      <div className="grid gap-x-6 gap-y-4 md:grid-cols-2">
        <div className="space-y-4">
          <Slider label={l('每月 bytes scanned （TiB）', 'TiB scanned per month')} value={tib} onChange={setTib} min={1} max={3000} step={1} format={(v) => `${fmt.num(v)} TiB`} hint={l('On-demand 只睇呢個數。', 'On-demand cares only about this number.')} />
          <Slider label={l('繁忙時平均需要幾多 slot', 'Average slots needed while busy')} value={slots} onChange={setSlots} min={50} max={ed === 'standard' ? STANDARD_MAX_SLOTS : 5000} step={50} format={(v) => `${fmt.num(v)} slots`} hint={l('Capacity 只睇 slot × 時間。Autoscale 以 50 個 slot 為單位。', 'Capacity cares only about slots × time. Autoscaling moves in steps of 50 slots.')} />
          <Slider label={l('每日繁忙幾多個鐘', 'Busy hours per day')} value={hours} onChange={setHours} min={1} max={24} step={1} format={(v) => `${v} h`} />
        </div>
        <div className="space-y-3">
          <div><div className="mb-1 text-[12.5px] font-medium text-fg2">Edition</div>
            <Segmented value={ed} onChange={(v) => { setEd(v); if (v === 'standard') setSlots((s) => Math.min(s, STANDARD_MAX_SLOTS)); }} size="sm" options={(Object.keys(ED_NAME) as Edition[]).map((k) => ({ value: k, label: `${ED_NAME[k]} $${SLOT_HOUR_USD[k].payg.toFixed(2)}` }))} /></div>
          <div><div className="mb-1 text-[12.5px] font-medium text-fg2">{l('承諾（commitment）', 'Commitment')}</div>
            <Segmented value={commit} onChange={setCommit} size="sm" options={[{ value: 'payg', label: l('冇', 'None') }, { value: 'y1', label: l(`1 年 $${rate.y1}`, `1-yr $${rate.y1}`) }, { value: 'y3', label: l(`3 年 $${rate.y3}`, `3-yr $${rate.y3}`) }]} />
            <div className="mt-1 text-[11.5px] leading-snug text-fg3">{ed === 'standard' ? l('Standard 冇 slot commitment；呢度用嘅係按消費額承諾嘅「BigQuery CUD」價，model 假設同樣 24×7 計。', 'Standard has no slot commitments; this uses the spend-based "BigQuery CUD" price, and the model assumes it is likewise paid 24×7.') : l('Resource CUD：承諾咗嘅 slot 無論用唔用都 24×7 計錢。', 'Resource CUD: committed slots are paid 24×7, used or not.')}</div></div>
          <div className="grid grid-cols-2 gap-2.5">
            <Stat label="On-demand" value={fmt.usd(onDemand)} sub={l('每月', 'per month')} tone={onDemand === best ? 'ok' : undefined} />
            <Stat label={l('Autoscale（冇承諾）', 'Autoscale (no commitment)')} value={fmt.usd(autoscale)} sub={l('每月', 'per month')} tone={autoscale === best ? 'ok' : undefined} />
            {committed != null && <Stat label={l('有承諾', 'With commitment')} value={fmt.usd(committed)} sub={cudHours != null ? l(`每日忙過 ${cudHours.toFixed(1)} 個鐘先抵過 autoscale`, `beats autoscale only above ${cudHours.toFixed(1)} busy h/day`) : undefined} tone={committed === best ? 'ok' : undefined} />}
            <Stat label={l('打和點', 'Break-even')} value={`${fmt.num(breakEven, 0)} TiB`} sub={l('每月 scan 多過呢個數，capacity 平啲', 'scan more than this per month and capacity is cheaper')} />
          </div>
        </div>
      </div>
      <div className="mt-4">
        <div className="mb-1 text-[12.5px] font-medium text-fg2">{l('每月費用（USD）對每月 bytes scanned （TiB）', 'Monthly cost (USD) against TiB scanned per month')}</div>
        <Lines data={data} x="tib" series={series} fmt={(v) => fmt.usdK(v)} height={220} />
      </div>
      <div className="mt-3"><Formula>
        on-demand = max(0, TiB − {FREE_TIB_PER_MONTH}) × ${ON_DEMAND_USD_PER_TIB} = {fmt.usd(onDemand)}<br />
        autoscale = slots × busy h/day × {DAYS_PER_MONTH.toFixed(2)} days × ${rate.payg} = {fmt.usd(autoscale)}<br />
        {committed != null && <>commitment = slots × {HOURS_PER_MONTH} h × ${rate[commit]} = {fmt.usd(committed)}<br /></>}
        break-even TiB = capacity cost ÷ ${ON_DEMAND_USD_PER_TIB} + {FREE_TIB_PER_MONTH}
      </Formula></div>
      <p className="mt-2 text-[12px] leading-snug text-fg3">{l('簡化咗嘅地方：現實入面「掃幾多 TiB」同「要幾多 slot」唔係獨立嘅，要用 INFORMATION_SCHEMA.JOBS 嘅真實 slot-ms 嚟估；呢度亦冇計 1 分鐘最低收費、baseline 加 autoscale 混合，同埋 edition 之間嘅功能差異（Standard 冇 BigQuery ML、row-level security、materialized view 刷新）。', 'Simplifications: in reality TiB scanned and slots needed are not independent, so estimate slots from real slot-ms in INFORMATION_SCHEMA.JOBS. This also ignores the 1-minute minimum, mixing a baseline with autoscale, and feature differences between editions (Standard has no BigQuery ML, row-level security or materialized view refresh).')}</p>

      <Disclosure className="mt-4" summary={l('Storage 費：logical 定 physical billing？', 'Storage: logical or physical billing?')} defaultOpen>
        <div className="grid gap-x-6 gap-y-4 md:grid-cols-2">
          <div className="space-y-4">
            <Slider label={l('Data 量（logical，未 compression）', 'Data volume (logical, uncompressed)')} value={stTib} onChange={setStTib} min={1} max={1000} step={1} format={(v) => `${fmt.num(v)} TiB`} />
            <Slider label={l('Compression 比', 'Compression ratio')} value={ratio} onChange={setRatio} min={1} max={12} step={0.5} format={(v) => `${v}×`} hint={l('logical ÷ physical。視乎 data，要喺 INFORMATION_SCHEMA.TABLE_STORAGE 度睇真實數字。', 'logical ÷ physical. Data-dependent; read the real figure from INFORMATION_SCHEMA.TABLE_STORAGE.')} />
            <Slider label={l('Long-term 佔比（90 日冇改過）', 'Long-term share (unmodified for 90 days)')} value={lt} onChange={setLt} min={0} max={100} step={5} format={(v) => `${v}%`} />
          </div>
          <div className="grid grid-cols-2 content-start gap-2.5">
            <Stat label={l('Logical billing', 'Logical billing')} value={fmt.usd(logical)} sub={l('每月', 'per month')} tone={logical <= physical ? 'ok' : undefined} />
            <Stat label={l('Physical billing', 'Physical billing')} value={fmt.usd(physical)} sub={l('每月，未計 time travel', 'per month, before time travel')} tone={physical < logical ? 'ok' : undefined} />
            <div className="col-span-2"><Stat label={l('打和 compression 比', 'Break-even compression ratio')} value={`${beRatio.toFixed(2)}×`} sub={l('Compression 比高過呢個數，physical 平啲', 'above this ratio physical billing is cheaper')} /></div>
          </div>
        </div>
        <div className="mt-3"><Formula>
          logical = GiB × (active% × ${perGibMonth('activeLogical').toFixed(4)} + long-term% × ${perGibMonth('longLogical').toFixed(4)})<br />
          physical = GiB ÷ ratio × (active% × ${perGibMonth('activePhysical').toFixed(4)} + long-term% × ${perGibMonth('longPhysical').toFixed(4)})<br />
          $/GiB-month = hourly list rate × {HOURS_PER_MONTH} h
        </Formula></div>
        <p className="mt-2 text-[12px] leading-snug text-fg3">{l('Physical billing 下，time travel 同 fail-safe 佔用嘅 bytes 都要俾錢（logical billing 下免費），所以經常大量更新／刪除嘅表未必抵。每月頭 10 GiB 免費，呢度冇扣。', 'Under physical billing the bytes held for time travel and fail-safe are billed too (they are free under logical billing), so heavily updated or deleted tables may not come out ahead. The first 10 GiB per month is free and is not deducted here.')}</p>
      </Disclosure>
    </Panel>
  );
}

/* ================================================================
   6. reservation — baseline vs autoscale over one day
================================================================ */

/** Illustrative hourly slot demand of a bank's analytics platform (00:00 to 23:00). */
const DEMAND = [100, 50, 50, 50, 100, 400, 900, 700, 300, 400, 800, 1200, 1000, 900, 1100, 1500, 1300, 800, 500, 300, 200, 600, 400, 150];
const AUTOSCALE_STEP = 50;

function Reservation() {
  const { l } = useL();
  const [baseline, setBaseline] = useState(300);
  const [max, setMax] = useState(1000);
  const [commit, setCommit] = useState<Commit>('y1');
  const cap = Math.max(max, baseline);
  const r = SLOT_HOUR_USD.enterprise;
  let auto = 0; let queued = 0; let idle = 0;
  const data = DEMAND.map((d, h) => {
    const served = Math.min(d, cap);
    const scaled = Math.min(cap - baseline, Math.ceil(Math.max(0, served - baseline) / AUTOSCALE_STEP) * AUTOSCALE_STEP);
    auto += scaled; queued += Math.max(0, d - cap); idle += Math.max(0, baseline - d);
    return { h: `${String(h).padStart(2, '0')}:00`, demand: d, paid: baseline + scaled, base: baseline };
  });
  const baseCost = baseline * 24 * r[commit];
  const autoCost = auto * r.payg;
  const total = baseCost + autoCost;
  const allAuto = DEMAND.reduce((a, d) => a + Math.ceil(Math.min(d, cap) / AUTOSCALE_STEP) * AUTOSCALE_STEP, 0) * r.payg;
  return (
    <Panel>
      <Head title={l('Baseline 同 autoscale：一日嘅 slot', 'Baseline and autoscale: one day of slots')} sub={l('需求曲線係虛構；unit price 係 Enterprise edition 2026-12-12 牌價。', 'The demand curve is fictional; unit prices are Enterprise edition list prices on 2026-12-12.')} />
      <div className="grid gap-x-6 gap-y-4 md:grid-cols-2">
        <Slider label={l('Baseline slot（24 小時都俾錢）', 'Baseline slots (paid around the clock)')} value={baseline} onChange={(v) => { setBaseline(v); if (v > max) setMax(v); }} min={0} max={1500} step={50} format={(v) => fmt.num(v)} />
        <Slider label={l('Reservation 上限（max slots）', 'Reservation ceiling (max slots)')} value={cap} onChange={(v) => setMax(Math.max(v, baseline))} min={50} max={2000} step={50} format={(v) => fmt.num(v)} hint={l('上限就係成本上限：需求超過佢，query 排隊等，唔會爆預算。', 'The ceiling is the cost cap: demand above it queues instead of blowing the budget.')} />
      </div>
      <div className="mt-3"><div className="mb-1 text-[12.5px] font-medium text-fg2">{l('Baseline 嘅價錢', 'Price of the baseline')}</div>
        <Segmented value={commit} onChange={setCommit} size="sm" options={[{ value: 'payg', label: l(`冇承諾 $${r.payg}`, `No commitment $${r.payg}`) }, { value: 'y1', label: l(`1 年 $${r.y1}`, `1-yr $${r.y1}`) }, { value: 'y3', label: l(`3 年 $${r.y3}`, `3-yr $${r.y3}`) }]} /></div>
      <div className="mt-4"><Lines data={data} x="h" series={[{ key: 'demand', label: l('需求（slot）', 'Demand (slots)') }, { key: 'paid', label: l('俾緊錢嘅 slot', 'Slots being paid for') }, { key: 'base', label: 'Baseline' }]} fmt={(v) => fmt.num(v)} height={220} /></div>
      <div className="mt-3 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        <Stat label={l('每日總費用', 'Cost per day')} value={fmt.usd(total, 0)} sub={l(`每月約 ${fmt.usd(total * DAYS_PER_MONTH)}`, `about ${fmt.usd(total * DAYS_PER_MONTH)} per month`)} tone={total <= allAuto ? 'ok' : undefined} />
        <Stat label={l('全部 autoscale（baseline 0）', 'All autoscale (baseline 0)')} value={fmt.usd(allAuto, 0)} sub={l('同一個上限', 'same ceiling')} />
        <Stat label={l('閒置 baseline', 'Idle baseline')} value={`${fmt.num(idle)} slot-h`} sub={l('俾咗錢但冇用；可借俾同一 admin project 嘅其他 reservation', 'paid but unused; can be lent to other reservations in the same admin project')} tone={idle > baseline * 8 ? 'warn' : undefined} />
        <Stat label={l('排隊嘅需求', 'Queued demand')} value={`${fmt.num(queued)} slot-h`} sub={l('超過上限，query 慢咗', 'above the ceiling; queries slow down')} tone={queued > 0 ? 'bad' : 'ok'} />
      </div>
      <div className="mt-3"><Formula>
        baseline cost = {fmt.num(baseline)} × 24 h × ${r[commit]} = {fmt.usd(baseCost, 0)}<br />
        autoscale cost = Σ ceil(max(0, min(demand, max) − baseline) ÷ {AUTOSCALE_STEP}) × {AUTOSCALE_STEP} × ${r.payg} = {fmt.num(auto)} slot-h × ${r.payg} = {fmt.usd(autoCost, 0)}
      </Formula></div>
      <p className="mt-2 text-[12px] leading-snug text-fg3">{l('試吓：baseline 0 → 全部 autoscale，最有彈性但 unit price 最貴。Baseline 拉到 1,500 → 夜晚大量閒置。最平嘅位通常係將 baseline 設喺「長期都用得晒」嘅水平，再用承諾價買佢。', 'Try it: baseline 0 means all autoscale, the most flexible and the highest unit price. Baseline 1,500 leaves large idle capacity overnight. The cheapest point is usually a baseline set at the level you can keep busy all the time, bought at a committed price.')}</p>
    </Panel>
  );
}

/* ================================================================
   7. matview — base table vs materialized view
================================================================ */

const MV_WINDOWS = [1, 7, 30, 181];
const MV_CATEGORIES = 9;
const MV_ROW_BYTES = 8 + 11 + 8; // txn_date + category + total
const MV_COL_BYTES = ['txn_date', 'category', 'amount'].reduce((a, n) => a + (TX.columns.find((c) => c.name === n)?.bytes ?? 0), 0);

function MatView() {
  const { l } = useL();
  const [win, setWin] = useState('30');
  const [qpd, setQpd] = useState(200);
  const [churn, setChurn] = useState(0);
  const days = Number(win);
  const from = new Date(Date.UTC(2026, 5, 30) - (days - 1) * 86400000).toISOString().slice(0, 10);
  const sql = `SELECT txn_date, category, SUM(amount) AS total\nFROM bank.transactions\nWHERE txn_date BETWEEN '${from}' AND '2026-06-30'\nGROUP BY txn_date, category`;
  const baseBytes = useMemo(() => estimateCost(sql, { partitioned: true, clustered: true }).bytes, [sql]);
  const baseRows = (TX.sim.rows * days) / TX_DAYS;
  const mvRows = days * MV_CATEGORIES;
  const mvBytes = mvRows * MV_ROW_BYTES;
  const dayBytes = (TX.sim.rows / TX_DAYS) * MV_COL_BYTES;        // new data per day, the 3 columns the MV needs
  const churnBytes = (churn / 100) * TX.sim.rows * MV_COL_BYTES;  // old partitions rewritten per day -> recomputed
  const refreshBytes = dayBytes + churnBytes;
  const mBase = (q: number) => usdOf(baseBytes) * q * 30;
  const mMv = (q: number) => usdOf(refreshBytes) * 30 + usdOf(mvBytes) * q * 30;
  const breakEven = refreshBytes / Math.max(1, baseBytes - mvBytes);
  const pts = [0, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000];
  const data = pts.map((q) => ({ q: String(q), base: mBase(q), mv: mMv(q) }));
  const wins = MV_WINDOWS.map((d) => ({ value: String(d), label: d === 181 ? l('全部 181 日', 'All 181 days') : l(`最近 ${d} 日`, `Last ${d} day${d > 1 ? 's' : ''}`) }));
  const Bar = ({ label, bytes, rows, maxB }: { label: string; bytes: number; rows: number; maxB: number }) => (
    <div>
      <div className="flex items-baseline justify-between gap-2 text-[12.5px]"><span className="font-medium text-fg">{label}</span><span className="gc-num text-fg3">{fmt.bytes(bytes)} · {fmt.num(rows)} {l('行', 'rows')}</span></div>
      <div className="mt-1 h-3 rounded-full bg-well"><div className="h-3 rounded-full bg-brand" style={{ width: `${Math.max(0.6, (bytes / maxB) * 100)}%` }} /></div>
    </div>
  );
  return (
    <Panel>
      <Head title={l('Dashboard 查原始表，定查 materialized view？', 'Dashboard on the base table, or on a materialized view?')} sub={l('On-demand billing、bank.transactions 已按日 partition。所有數量係模擬。', 'On-demand billing, bank.transactions partitioned by day. All volumes are simulated.')} />
      <div className="grid gap-x-6 gap-y-4 md:grid-cols-2">
        <div className="space-y-3">
          <div><div className="mb-1 text-[12.5px] font-medium text-fg2">{l('Dashboard 睇幾耐嘅 data', 'Dashboard date window')}</div><Segmented value={win} onChange={setWin} size="sm" options={wins} /></div>
          <Slider label={l('每日 query 次數', 'Queries per day')} value={qpd} onChange={setQpd} min={0} max={2000} step={1} format={(v) => fmt.num(v)} hint={l('每個 user 每次開 dashboard、每張圖都係一次 query。', 'Every chart, for every user, on every load, is a query.')} />
          <Slider label={l('每日有幾多舊 data 被改寫', 'Share of old data rewritten per day')} value={churn} onChange={setChurn} min={0} max={20} step={1} format={(v) => `${v}%`} hint={l('遲到嘅 data、更正、回填。被改嘅 partition，MV 要重新計。', 'Late-arriving data, corrections, backfills. The MV must recompute the partitions that changed.')} />
        </div>
        <div className="space-y-3">
          <div className="text-[12.5px] font-medium text-fg2">{l('每次 query 讀幾多', 'Read per query')}</div>
          <Bar label={l('原始表', 'Base table')} bytes={baseBytes} rows={baseRows} maxB={baseBytes} />
          <Bar label="Materialized view" bytes={mvBytes} rows={mvRows} maxB={baseBytes} />
          <div className="text-[12.5px] font-medium text-fg2">{l('MV 每日刷新要處理', 'MV refresh work per day')}</div>
          <Bar label={l('新 data + 被改寫嘅 partition', 'New data + rewritten partitions')} bytes={refreshBytes} rows={refreshBytes / MV_COL_BYTES} maxB={Math.max(baseBytes, refreshBytes)} />
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        <Stat label={l('查原始表／月', 'Base table / month')} value={fmt.usd(mBase(qpd))} tone={mBase(qpd) <= mMv(qpd) ? 'ok' : undefined} />
        <Stat label={l('用 MV／月', 'With MV / month')} value={fmt.usd(mMv(qpd))} sub={l(`其中刷新 ${fmt.usd(usdOf(refreshBytes) * 30)}`, `of which refresh ${fmt.usd(usdOf(refreshBytes) * 30)}`)} tone={mMv(qpd) < mBase(qpd) ? 'ok' : undefined} />
        <Stat label={l('MV payback', 'MV pays for itself at')} value={breakEven < 1 ? l('< 1 次／日', '< 1 query/day') : l(`${fmt.num(breakEven, 1)} 次／日`, `${fmt.num(breakEven, 1)} queries/day`)} sub={l('每日 query 多過呢個數', 'queries per day above this')} />
        <Stat label={l('每次 query 快咗', 'Data read per query')} value={`÷ ${fmt.num(baseBytes / mvBytes, 0)}`} sub={l('讀少咗嘅倍數', 'reduction factor')} />
      </div>
      <div className="mt-4">
        <div className="mb-1 text-[12.5px] font-medium text-fg2">{l('每月費用（USD）對每日 query 次數', 'Monthly cost (USD) against queries per day')}</div>
        <Lines data={data} x="q" series={[{ key: 'base', label: l('查原始表', 'Base table') }, { key: 'mv', label: 'Materialized view' }]} fmt={(v) => fmt.usdK(v)} height={210} />
      </div>
      <div className="mt-3"><Formula>
        base / month = queries/day × 30 × {fmt.bytes(baseBytes)} × ${ON_DEMAND_USD_PER_TIB}/TiB<br />
        MV / month = 30 × refresh ({fmt.bytes(dayBytes)} new + {churn}% × {fmt.bytes(TX.sim.rows * MV_COL_BYTES)} rewritten) + queries/day × 30 × {fmt.bytes(mvBytes)}<br />
        break-even queries/day = refresh bytes per day ÷ (base bytes − MV bytes per query)
      </Formula></div>
      <p className="mt-2 text-[12px] leading-snug text-fg3">{l('簡化咗：真實 BigQuery 喺 MV 未刷新嗰陣會「MV + 原始表嘅新增部分」一齊讀，所以結果永遠係最新；MV storage 費（呢度細到可以忽略）同刷新都入擁有 MV 嘅 project。結論方向係啱嘅：讀多寫少嘅 dashboard，MV 幾乎一定 payback；data 成日被改寫而 query 又少，就未必。', 'Simplified: real BigQuery reads "the MV plus the new part of the base table" when the MV is behind, so results are always current; MV storage (negligible here) and refresh are billed to the project that owns the view. The direction is right: for a read-heavy dashboard an MV almost always pays; with heavy rewrites and few queries it may not.')}</p>
    </Panel>
  );
}

export const widgets: Record<string, ComponentType<any>> = {
  hierarchy: Hierarchy,
  colscan: ColScan,
  queryexec: QueryExec,
  'partition-cluster': PartitionCluster,
  'pricing-calc': PricingCalc,
  reservation: Reservation,
  matview: MatView,
};
