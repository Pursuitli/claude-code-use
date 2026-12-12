'use client';
import React, { useMemo, useState } from 'react';
import type { ComponentType } from 'react';
import Link from 'next/link';
import { useLang } from '@/lib/gcp/store';
import { Eyebrow, Segmented, SimBadge, Slider, Stat, cx, fmt } from '../../_components/ui';
import { KIND_VAR } from '../../_components/Flow';
import type { Kind } from '@/lib/gcp/types';

type B = { zh: string; en: string };
const useL = () => { const lang = useLang(); return (b: B) => b[lang]; };

/** Toggle chip whose height follows its label (labels wrap on narrow screens). */
function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={on}
      className={cx('rounded-lg px-2.5 py-1.5 text-left text-[12.5px] leading-snug font-medium transition-colors',
        on ? 'bg-brand text-onbrand' : 'border border-rule bg-canvas text-fg hover:bg-panel')}>
      {children}
    </button>
  );
}

/* =====================================================================
   map — the seven-stage map used across the whole portal
===================================================================== */

interface Stage { kind: Kind; name: B; job: B; payment: B; asks: B; fail: B; href?: string; more?: B }
const STAGES: Stage[] = [
  { kind: 'source', name: { zh: 'Data source', en: 'Sources' },
    job: { zh: '業務發生嘅地方。data 係做生意嘅副產品：核心銀行、支付 switch、CRM、App、感應器、文件。', en: 'Where business happens. Data is a by-product of operating: core banking, the payment switch, CRM, the app, sensors, documents.' },
    payment: { zh: '客人拍卡。authorization 系統喺 ledger 寫低一行 transaction；App 同時射出一個 JSON event；merchant POS 印一張收據。', en: 'A customer taps a card. The authorisation system writes one ledger row; the app emits a JSON event; the merchant POS prints a receipt.' },
    asks: { zh: '邊個係 system of record？邊個 team 擁有？可唔可以直接讀，定要經 API？', en: 'Which system is the system of record? Which team owns it? Can we read it directly or only through an API?' },
    fail: { zh: 'Data 孤島（data silo）：同一個客人喺五個系統有五個 ID。', en: 'Data silos: the same customer has five IDs in five systems.' },
    href: '/gcp/foundations/landscape/#sources', more: { zh: '本章第 2 節', en: 'Section 2 of this chapter' } },
  { kind: 'ingest', name: { zh: 'Ingestion', en: 'Ingestion' },
    job: { zh: '將 data 由源頭搬出嚟，而唔拖慢源頭。分批量（batch，每晚一次）同 streaming （streaming，逐筆 real-time）。', en: 'Getting data out of the source without slowing the source down. Batch (once a night) or streaming (record by record, continuously).' },
    payment: { zh: 'Transaction event 入 message queue；ledger 嘅變更用 CDC（讀 database log）抄出嚟，唔使對生產庫落 query。', en: 'The transaction event goes onto a message queue; ledger changes are copied out with CDC (reading the database log), with no query load on production.' },
    asks: { zh: '要幾新鮮（秒、分鐘、一日）？源頭頂唔頂得住？漏咗或者重複咗點算？', en: 'How fresh must it be (seconds, minutes, a day)? Can the source take the load? What happens on loss or duplicates?' },
    fail: { zh: '夜晚 batch 跑唔切，朝早 report 用舊數。', en: 'The nightly batch overruns and the morning report shows stale numbers.' },
    href: '/gcp/foundations/pipelines/', more: { zh: '第 4 章：data pipeline', en: 'Chapter 4: pipelines' } },
  { kind: 'store', name: { zh: 'Storage', en: 'Storage' },
    job: { zh: '放低 data 嘅地方，按用途揀形狀：operational database （服務 App）、data warehouse （分析）、data lake （平平放原始 file）、lakehouse （兩者合一）。', en: 'Where data rests, shaped for its use: operational databases (serving the app), warehouse (analysis), lake (cheap raw files), lakehouse (both).' },
    payment: { zh: '原始 transaction 落湖或倉嘅 raw 層，一筆不改；三年歷史全部喺度。', en: 'The raw transaction lands unchanged in the raw layer of a lake or warehouse; three years of history stay there.' },
    asks: { zh: 'Row-oriented 定 columnar？open format 定專有 format？storage 同 compute 係咪分開收費？', en: 'Row or column layout? Open or proprietary format? Are storage and compute billed separately?' },
    fail: { zh: 'Data 沼澤（data swamp）：乜都掉入去，冇人知有乜。', en: 'The data swamp: everything is dumped in and nobody knows what is there.' },
    href: '/gcp/foundations/storage/', more: { zh: '第 2、3 章：database、storage architecture', en: 'Chapters 2 and 3: databases, storage architectures' } },
  { kind: 'transform', name: { zh: 'Transformation', en: 'Transformation' },
    job: { zh: '將原始 data 變成可信、可用嘅表：清洗、dedup、join、統一定義（例如「活躍客戶」點計）。', en: 'Turning raw data into trusted, usable tables: clean, deduplicate, join, and pin down definitions (what counts as an "active customer").' },
    payment: { zh: 'Transaction join merchant 同客戶資料，換算成 HKD，剔走測試 transaction，砌成「每日 merchant transaction 額」表。', en: 'Transactions are joined to merchant and customer data, converted to HKD, test transactions removed, and rolled into a "daily merchant volume" table.' },
    asks: { zh: 'ETL 定 ELT？邏輯寫喺邊（SQL、Spark）？改咗一條規則，downstream 邊啲表受影響？', en: 'ETL or ELT? Where does the logic live (SQL, Spark)? If a rule changes, which downstream tables are affected?' },
    fail: { zh: '財務同 sales 各自計「收入」，兩個數唔同。', en: 'Finance and Sales each compute "revenue" and the two numbers disagree.' },
    href: '/gcp/foundations/pipelines/', more: { zh: '第 4 章：data pipeline', en: 'Chapter 4: pipelines' } },
  { kind: 'analytics', name: { zh: '分析', en: 'Analytics' },
    job: { zh: '人問問題：dashboard、report、即興 SQL、監管報送。一條 query 掃好多行、只用幾欄。', en: 'People asking questions: dashboards, reports, ad-hoc SQL, regulatory returns. One query scans many rows but few columns.' },
    payment: { zh: 'CFO 睇「上月各地區 transaction 額同手續費收入」；風控睇拒付率趨勢。', en: 'The CFO looks at last month\'s volume and fee income by region; risk looks at the chargeback-rate trend.' },
    asks: { zh: '邊個可以睇邊啲數？metric 定義喺邊度統一（semantic layer）？一條 query 幾錢？', en: 'Who may see which numbers? Where are metric definitions unified (a semantic layer)? What does a query cost?' },
    fail: { zh: '一百個 dashboard，冇人信任何一個。', en: 'A hundred dashboards and nobody trusts any of them.' },
    href: '/gcp/foundations/databases/#analytical-db', more: { zh: '第 2 章：分析型 database', en: 'Chapter 2: analytical databases' } },
  { kind: 'ai', name: { zh: 'AI', en: 'AI' },
    job: { zh: '機器用 data：ML model （評分、預測）同 LLM（RAG、agent）。食嘅係 upstream 整理好嘅 data，所以 data quality 就係 AI quality。', en: 'Machines using the data: ML models (scoring, forecasting) and LLMs (RAG, agents). They consume what the upstream stages prepared, so data quality is AI quality.' },
    payment: { zh: 'Fraud model 用呢張卡過去 90 日嘅 feature 評分；客服 agent 用 RAG 搵返爭議 transaction 同條款文件。', en: 'A fraud model scores the payment using the card\'s 90-day features; a service agent uses RAG to retrieve the disputed transaction and the policy document.' },
    asks: { zh: 'Training／retrieval 用嘅 data 有冇 permission 同 lineage？feature 幾新鮮？model 答錯可以追到源頭嗎？', en: 'Is the training or retrieval data permissioned and traceable? How fresh are the features? Can a wrong answer be traced to its source?' },
    fail: { zh: 'Demo 好靚，上唔到生產，因為 data 未準備好。', en: 'A great demo that never reaches production because the data was not ready.' },
    href: '/gcp/ai/rag-agents/', more: { zh: '模組 5：企業 AI', en: 'Module 5: enterprise AI' } },
  { kind: 'app', name: { zh: '業務應用', en: 'Applications' },
    job: { zh: '洞察返到業務流程先有價值：App 入面嘅推薦、CRM 入面嘅客戶分數、自動凍結可疑 transaction。', en: 'Insight only pays when it returns to a business process: a recommendation in the app, a score in the CRM, an automatic hold on a suspicious payment.' },
    payment: { zh: '評分喺 100 ms 內返到 authorization 系統決定批定拒；客戶分層每晚寫返入 CRM（reverse ETL）。', en: 'The score returns to the authorisation system within 100 ms to approve or decline; customer segments are written back to the CRM nightly (reverse ETL).' },
    asks: { zh: '要幾快？邊個 database 負責 serve？寫返去營運系統有冇風險？', en: 'How fast? Which database serves it? What is the risk of writing back into an operational system?' },
    fail: { zh: '分析做完擺喺 PowerPoint，冇改變任何決定。', en: 'The analysis ends in a slide and changes no decision.' },
    href: '/gcp/architecture/payment-case/', more: { zh: '模組 4：一筆 payment transaction 嘅旅程', en: 'Module 4: the journey of one payment' } },
];
const GOV: Stage = { kind: 'gov', name: { zh: 'Governance （橫跨全部）', en: 'Governance (under everything)' },
  job: { zh: '唔係一個階段，而係每個階段都要做嘅嘢：catalog （有乜 data）、lineage （由邊度嚟）、quality、permission、私隱、data sovereignty。', en: 'Not a stage but something every stage must do: catalog (what data exists), lineage (where it came from), quality, access, privacy, sovereignty.' },
  payment: { zh: '卡號喺 ingestion 時 tokenise；analyst 只見到 masking 後嘅欄；監管要求 transaction data 留喺香港。', en: 'The card number is tokenised at ingestion; analysts see only masked columns; the regulator requires the transaction data to stay in Hong Kong.' },
  asks: { zh: '邊個擁有呢份 data？邊個批准 access？出事可唔可以證明邊個睇過？', en: 'Who owns this data? Who approves access? After an incident, can we prove who looked at it?' },
  fail: { zh: '項目尾聲先諗 governance，結果過唔到 compliance，上唔到線。', en: 'Governance is left to the end, compliance says no, and the project cannot go live.' },
  href: '/gcp/foundations/governance/', more: { zh: '第 6 章：governance', en: 'Chapter 6: governance' } };

function StageMap() {
  const t = useL();
  const lang = useLang();
  const [sel, setSel] = useState(0);
  const all = [...STAGES, GOV];
  const s = all[sel];
  const rows: [B, B][] = [
    [{ zh: '做咩', en: 'Its job' }, s.job],
    [{ zh: '一筆卡 transaction 喺呢度', en: 'One card payment, here' }, s.payment],
    [{ zh: '呢度要問嘅問題', en: 'Questions to ask here' }, s.asks],
    [{ zh: '典型出事方式', en: 'How it typically fails' }, s.fail],
  ];
  return (
    <div className="rounded-xl border border-rule bg-panel p-3 sm:p-4">
      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4 lg:grid-cols-7">
        {STAGES.map((st, i) => (
          <button key={i} type="button" onClick={() => setSel(i)} aria-pressed={sel === i}
            className={cx('relative rounded-lg border bg-canvas px-2.5 py-2 text-left transition-colors', sel === i ? 'border-fg3' : 'border-rule hover:border-fg4')}>
            <span className="mb-1.5 block h-1 w-7 rounded-full" style={{ background: KIND_VAR[st.kind] }} />
            <span className="gc-num block text-[10.5px] font-semibold text-fg4">{i + 1}</span>
            <span className="block text-[13px] leading-tight font-semibold text-fg">{t(st.name)}</span>
            {lang === 'zh' && <span lang="en" className="block text-[11px] text-fg3">{st.name.en}</span>}
          </button>
        ))}
      </div>
      <button type="button" onClick={() => setSel(7)} aria-pressed={sel === 7}
        className={cx('mt-1.5 flex w-full items-center gap-2 rounded-lg border bg-canvas px-3 py-2 text-left transition-colors', sel === 7 ? 'border-fg3' : 'border-rule hover:border-fg4')}>
        <span className="h-1 w-7 shrink-0 rounded-full" style={{ background: KIND_VAR.gov }} />
        <span className="text-[13px] font-semibold text-fg">{t(GOV.name)}</span>
        <span className="hidden text-[11.5px] text-fg3 sm:inline">{t({ zh: 'Catalog · lineage · quality · permission · sovereignty', en: 'catalog · lineage · quality · access · sovereignty' })}</span>
      </button>
      <div key={sel} className="gc-fade mt-3 rounded-lg border border-rule2 bg-canvas p-3.5">
        <div className="flex items-center gap-2 text-[14.5px] font-semibold text-fg">
          <span className="h-2.5 w-2.5 rounded-sm" style={{ background: KIND_VAR[s.kind] }} />{t(s.name)}
        </div>
        <dl className="mt-2 grid gap-x-5 gap-y-2.5 sm:grid-cols-2">
          {rows.map(([k, v], i) => (
            <div key={i}>
              <dt className="text-[11.5px] font-semibold tracking-[0.04em] text-fg3 uppercase">{t(k)}</dt>
              <dd className="mt-0.5 text-[13.5px] leading-[1.7] text-fg2">{t(v)}</dd>
            </div>
          ))}
        </dl>
        {s.href && s.more && <Link href={s.href} className="mt-3 inline-block text-[12.5px] font-medium text-brand hover:underline">{t({ zh: '深入：', en: 'Go deeper: ' })}{t(s.more)} →</Link>}
      </div>
      <div className="mt-2 text-[12px] leading-[1.6] text-fg3">{t({ zh: '撳每一格。成個 portal 都用呢七個階段同同一套顏色；例子係虛構嘅支付公司。', en: 'Click each box. The whole portal uses these seven stages and the same colours; the example is a fictional payments company.' })}</div>
    </div>
  );
}

/* =====================================================================
   rowcol — which storage blocks does a query read?
===================================================================== */

const COLS = ['txn_id', 'account_id', 'txn_date', 'amount', 'category', 'channel'] as const;
const DATA: (string | number)[][] = [
  [500001, 1004, '03-01', 42.5, 'Dining', 'mobile'],
  [500002, 1004, '03-01', 310, 'Dining', 'mobile'],
  [500003, 1004, '03-01', 18, 'Groceries', 'mobile'],
  [500004, 1017, '03-02', 96.4, 'Groceries', 'mobile'],
  [500005, 1017, '03-02', 1250, 'Groceries', 'web'],
  [500006, 1017, '03-02', 27, 'Dining', 'web'],
  [500007, 1023, '03-03', 64, 'Travel', 'mobile'],
  [500008, 1023, '03-03', 205, 'Travel', 'atm'],
];
const NR = DATA.length; const NC = COLS.length; const ROWS_PER_PAGE = 2;
type QId = 'lookup' | 'sum' | 'filter' | 'insert';
type Layout = 'row' | 'col';

function RowCol() {
  const t = useL();
  const [layout, setLayout] = useState<Layout>('row');
  const [q, setQ] = useState<QId>('lookup');
  const [row, setRow] = useState(3);
  const [ccol, setCcol] = useState(4);

  const r = q === 'insert' ? NR - 1 : row;
  const calc = (lay: Layout) => {
    // cells the query actually needs
    const need = (ri: number, ci: number) =>
      q === 'lookup' || q === 'insert' ? ri === r : q === 'sum' ? ci === 3 : ci === 3 || ci === 4;
    const block = (ri: number, ci: number) => (lay === 'row' ? Math.floor(ri / ROWS_PER_PAGE) : ci);
    const touched = new Set<number>();
    let needed = 0;
    for (let ri = 0; ri < NR; ri++) for (let ci = 0; ci < NC; ci++) if (need(ri, ci)) { needed++; touched.add(block(ri, ci)); }
    const per = lay === 'row' ? ROWS_PER_PAGE * NC : NR;
    const total = lay === 'row' ? NR / ROWS_PER_PAGE : NC;
    return { need, block, touched, needed, blocks: touched.size, total, values: touched.size * per };
  };
  const cur = calc(layout); const other = calc(layout === 'row' ? 'col' : 'row');

  const answer = useMemo(() => {
    if (q === 'sum') return fmt.num(DATA.reduce((a, d) => a + (d[3] as number), 0), 1);
    if (q === 'filter') return fmt.num(DATA.filter((d) => d[4] === 'Dining').reduce((a, d) => a + (d[3] as number), 0), 1);
    return DATA[r].join(' · ');
  }, [q, r]);

  const runs = useMemo(() => {
    const out: { v: string | number; n: number }[] = [];
    DATA.forEach((d) => { const v = d[ccol]; const last = out[out.length - 1]; if (last && last.v === v) last.n++; else out.push({ v, n: 1 }); });
    return out;
  }, [ccol]);

  const QS: { id: QId; label: B; sql: string; kind: B }[] = [
    { id: 'lookup', label: { zh: '攞一筆 transaction 成條紀錄', en: 'Fetch one whole record' }, sql: `SELECT * FROM transactions WHERE txn_id = ${DATA[row][0]}`, kind: { zh: 'OLTP 式讀取', en: 'OLTP-style read' } },
    { id: 'insert', label: { zh: '寫入一筆新 transaction', en: 'Insert one new payment' }, sql: `INSERT INTO transactions VALUES (${DATA[NR - 1][0]}, …)`, kind: { zh: 'OLTP 式寫入', en: 'OLTP-style write' } },
    { id: 'sum', label: { zh: '全部行加總一欄', en: 'Sum one column, all rows' }, sql: 'SELECT SUM(amount) FROM transactions', kind: { zh: 'OLAP 式 scan', en: 'OLAP-style scan' } },
    { id: 'filter', label: { zh: 'Filter 後加總', en: 'Filter, then sum' }, sql: `SELECT SUM(amount) FROM transactions WHERE category = 'Dining'`, kind: { zh: 'OLAP 式 scan', en: 'OLAP-style scan' } },
  ];
  const qd = QS.find((x) => x.id === q)!;
  const write = q === 'insert';
  const better = cur.values < other.values;

  const cell = (ri: number, ci: number) => {
    const inBlock = cur.touched.has(cur.block(ri, ci));
    const needed = cur.need(ri, ci);
    return (
      <div key={`${ri}-${ci}`} title={`${COLS[ci]} = ${DATA[ri][ci]}`}
        className={cx('gc-mono gc-num truncate rounded-[3px] px-1 py-[3px] text-center text-[10.5px] leading-tight',
          needed ? 'bg-brand font-semibold text-onbrand' : inBlock ? 'bg-warnsoft text-warn' : 'bg-well text-fg4')}>
        {DATA[ri][ci]}
      </div>
    );
  };
  const blockBox = (i: number, label: string, children: React.ReactNode) => (
    <div key={i} className={cx('rounded-md border p-1', cur.touched.has(i) ? 'border-fg3 bg-canvas' : 'border-rule2 bg-canvas opacity-70')}>
      <div className="gc-mono mb-1 flex items-center justify-between px-0.5 text-[9.5px] font-semibold text-fg3">
        <span>{label}</span>{cur.touched.has(i) && <span className="text-fg">{write ? t({ zh: '寫', en: 'WRITE' }) : t({ zh: '讀', en: 'READ' })}</span>}
      </div>
      {children}
    </div>
  );

  return (
    <div className="rounded-xl border border-rule bg-panel p-3 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Segmented value={layout} onChange={setLayout} options={[{ value: 'row', label: t({ zh: 'Row-oriented 佈局', en: 'Row layout' }) }, { value: 'col', label: t({ zh: 'Columnar 佈局', en: 'Column layout' }) }]} />
        <SimBadge>{t({ zh: '簡化 model · 8 行 × 6 欄', en: 'Simplified model · 8 rows × 6 columns' })}</SimBadge>
      </div>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {QS.map((x) => <Chip key={x.id} on={q === x.id} onClick={() => setQ(x.id)}>{t(x.label)}</Chip>)}
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <code className="gc-mono rounded bg-well px-2 py-1 text-[11.5px] text-fg">{qd.sql}</code>
        <span className="text-[11.5px] font-medium text-fg3">{t(qd.kind)}</span>
        {q === 'lookup' && (
          <span className="flex items-center gap-1 text-[11.5px] text-fg3">{t({ zh: '揀邊一行：', en: 'Pick the row:' })}
            {DATA.map((_, i) => <button key={i} type="button" onClick={() => setRow(i)} className={cx('gc-num h-5 w-5 rounded text-[11px] font-semibold', row === i ? 'bg-brand text-onbrand' : 'bg-well text-fg3 hover:text-fg')}>{i + 1}</button>)}
          </span>
        )}
      </div>

      <div className="mt-3 overflow-x-auto">
        <div style={{ minWidth: 500 }}>
          {layout === 'row' ? (
            <div className="space-y-1.5">
              <div className="grid grid-cols-6 gap-1 px-[5px]">{COLS.map((c) => <div key={c} className="gc-mono truncate text-center text-[10px] font-semibold text-fg3">{c}</div>)}</div>
              {Array.from({ length: NR / ROWS_PER_PAGE }, (_, p) => blockBox(p, `${t({ zh: '頁', en: 'page' })} ${p + 1}`,
                <div className="grid grid-cols-6 gap-1">{[0, 1].flatMap((k) => COLS.map((_, ci) => cell(p * ROWS_PER_PAGE + k, ci)))}</div>))}
            </div>
          ) : (
            <div className="grid grid-cols-6 gap-1.5">
              {COLS.map((c, ci) => blockBox(ci, c, <div className="grid gap-1">{DATA.map((_, ri) => cell(ri, ci))}</div>))}
            </div>
          )}
        </div>
      </div>
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] text-fg3">
        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-brand" />{t({ zh: 'Query 真正需要嘅值', en: 'Values the query needs' })}</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm border border-warn/40 bg-warnsoft" />{t({ zh: '順帶讀咗但用唔著', en: 'Read along with them, not needed' })}</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-well" />{t({ zh: '冇掂過', en: 'Untouched' })}</span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-4">
        <Stat label={write ? t({ zh: '要寫嘅 block', en: 'Blocks written' }) : t({ zh: '讀咗幾多個 block', en: 'Blocks read' })} value={`${cur.blocks} / ${cur.total}`}
          sub={t(layout === 'row' ? { zh: '1 block = 1 頁 = 2 行', en: '1 block = 1 page = 2 rows' } : { zh: '1 block = 1 欄嘅全部值', en: '1 block = all values of 1 column' })} />
        <Stat label={t({ zh: '經過 I/O 嘅值', en: 'Values through I/O' })} value={`${cur.values} / ${NR * NC}`} sub={t({ zh: 'block 數 × 每 block 嘅值', en: 'blocks × values per block' })} />
        <Stat label={t({ zh: '真正需要嘅值', en: 'Values needed' })} value={cur.needed} sub={`${t({ zh: '浪費', en: 'wasted' })} ${fmt.pct(1 - cur.needed / cur.values)} = 1 − ${cur.needed}/${cur.values}`} />
        <Stat label={t({ zh: '另一種佈局', en: 'The other layout' })} value={`${other.blocks} blocks · ${other.values}`} tone={better ? 'ok' : cur.values === other.values ? undefined : 'bad'}
          sub={better ? t({ zh: '而家呢種佈局啱呢條 query', en: 'This layout suits this query' }) : cur.values === other.values ? t({ zh: '打和', en: 'A tie' }) : t({ zh: '另一種佈局平啲', en: 'The other layout is cheaper' })} />
      </div>
      <div className="mt-2 rounded-lg border border-rule2 bg-canvas px-3 py-2 text-[12.5px] leading-[1.65] text-fg2">
        <span className="font-semibold text-fg">{t({ zh: '結果：', en: 'Result: ' })}</span><span className="gc-mono">{answer}</span>
        <div className="mt-1 text-fg3">
          {q === 'lookup' || q === 'insert'
            ? t(layout === 'row'
              ? { zh: 'Row-oriented：成條紀錄相鄰放喺同一頁，index 直接指去嗰頁，一次 I/O 搞掂。所以 OLTP 鍾意 row-oriented。', en: 'Row layout: the whole record sits together on one page and an index points straight at it: one I/O. That is why OLTP likes rows.' }
              : { zh: 'Columnar：一條紀錄嘅六個值散落六個 block，讀或寫一條紀錄要掂晒六個。逐筆寫入喺 columnar 係貴嘅，所以 columnar engine 鍾意成批寫。', en: 'Column layout: the six values of one record live in six blocks, so reading or writing one record touches all six. Row-at-a-time writes are expensive, which is why column engines prefer batched writes.' })
            : t(layout === 'col'
              ? { zh: 'Columnar：只讀 query 提到嘅欄，其餘欄完全唔使掂。真實嘅分析表有幾十至幾百欄，差距會大好多。所以 OLAP 鍾意 columnar。', en: 'Column layout: only the columns named in the query are read; the rest are never touched. Real analytical tables have tens to hundreds of columns, so the gap is far larger. That is why OLAP likes columns.' }
              : { zh: 'Row-oriented：amount 夾雜喺每一頁入面，要讀晒所有頁先攞得齊，大部分讀返嚟嘅值都用唔著。', en: 'Row layout: amount is interleaved on every page, so every page must be read and most of what comes back is thrown away.' })}
        </div>
      </div>

      <div className="mt-3 rounded-lg border border-rule2 bg-canvas p-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Eyebrow>{t({ zh: 'Columnar 嘅第二個著數：相似嘅值排埋一齊，好壓', en: 'The second win of columns: similar values sit together and compress' })}</Eyebrow>
          <Segmented size="sm" value={String(ccol)} onChange={(v) => setCcol(Number(v))} options={COLS.map((c, i) => ({ value: String(i), label: c }))} />
        </div>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          <div>
            <div className="text-[11.5px] font-medium text-fg3">{t({ zh: '原本：8 個值', en: 'As stored: 8 values' })}</div>
            <div className="mt-1 flex flex-wrap gap-1">{DATA.map((d, i) => <span key={i} className="gc-mono rounded bg-well px-1.5 py-0.5 text-[11px] text-fg2">{d[ccol]}</span>)}</div>
          </div>
          <div>
            <div className="text-[11.5px] font-medium text-fg3">{t({ zh: `Run-length encoding：${runs.length} 個（值 × 次數）`, en: `Run-length encoding: ${runs.length} (value × count) pairs` })}</div>
            <div className="mt-1 flex flex-wrap gap-1">{runs.map((x, i) => <span key={i} className="gc-mono rounded bg-brandsoft px-1.5 py-0.5 text-[11px] text-brand">{x.v} × {x.n}</span>)}</div>
          </div>
        </div>
        <div className="mt-2 text-[12px] leading-[1.6] text-fg3">
          {runs.length === NR
            ? t({ zh: '呢欄每個值都唔同，run-length 壓唔到（8 → 8）。高基數（high cardinality）嘅欄，例如 ID 同金額，要靠其他編碼。', en: 'Every value in this column is different, so run-length encoding gains nothing (8 → 8). High-cardinality columns such as IDs and amounts rely on other encodings.' })
            : t({ zh: `8 個值變 ${runs.length} 段。row-oriented 入面呢啲值被其他欄隔開，冇得咁壓。data 愈有序、重複愈多，壓得愈勁；壓細咗即係讀少啲 byte。`, en: `8 values become ${runs.length} runs. In a row layout these values are separated by other columns and cannot be packed this way. The more ordered and repetitive the data, the better it compresses, and smaller means fewer bytes to read.` })}
        </div>
      </div>
      <div className="mt-2 text-[12px] leading-[1.6] text-fg3">
        {t({ zh: 'Model 假設：row-oriented 一頁放 2 行，並有 index 可以直達某一頁；columnar 每欄一個 block，一讀就讀晒成個 block。真實 engine 嘅頁係幾 KB 至幾 MB，columnar 仲會再分段同記低每段最大最細值嚟跳過，但比例關係一樣。', en: 'Model assumptions: a row-layout page holds 2 rows and an index can jump to a page; in column layout each column is one block, read whole. Real engines use pages of kilobytes to megabytes, and column formats further split columns into chunks with min/max statistics for skipping, but the proportions hold.' })}
      </div>
    </div>
  );
}

/* =====================================================================
   oltpolap — classify a workload from four signals
===================================================================== */

const LAT = ['10 ms', '100 ms', '1 s', '10 s', '≥ 1 min'];
const CONC = [10, 100, 1_000, 10_000, 100_000];
interface WL { rowsExp: number; write: boolean; lat: number; conc: number }
const PRESETS: { id: string; name: B; w: WL; note: B }[] = [
  { id: 'pay', name: { zh: '畀錢一個 merchant', en: 'Pay a merchant' }, w: { rowsExp: 1, write: true, lat: 1, conc: 3 },
    note: { zh: '教科書式 OLTP：讀寫幾行（兩個戶口、一筆 transaction），要 ACID，慢咗客人就企喺收銀機前面等。', en: 'Textbook OLTP: read and write a handful of rows (two accounts, one transaction), ACID required, and a slow answer leaves the customer standing at the till.' } },
  { id: 'balance', name: { zh: 'App 查餘額', en: 'Balance check in the app' }, w: { rowsExp: 0, write: false, lat: 1, conc: 4 },
    note: { zh: '只讀都可以係 OLTP：靠 key 攞一行，極多人同時做。', en: 'Read-only can still be OLTP: fetch one row by key, at very high concurrency.' } },
  { id: 'fraud', name: { zh: '單張卡嘅 fraud 檢查', en: 'Fraud check on one card' }, w: { rowsExp: 2, write: false, lat: 0, conc: 3 },
    note: { zh: '聽落似「分析」，但形狀係 OLTP：按 key 讀一張卡最近嘅 transaction 同預先計好嘅 feature，幾十毫秒內答。feature 本身係 OLAP 一早掃歷史計出嚟，再推去營運庫 serve。', en: 'It sounds like analytics but its shape is OLTP: read one card\'s recent transactions and precomputed features by key, answer in tens of milliseconds. The features themselves were computed earlier by an OLAP scan of history and pushed to an operational store for serving.' } },
  { id: 'monthend', name: { zh: '月結：各地區收入', en: 'Month-end revenue by region' }, w: { rowsExp: 8, write: false, lat: 3, conc: 0 },
    note: { zh: '教科書式 OLAP：掃成個月上億行，但只用 region、amount、date 幾欄；等十秒冇問題。', en: 'Textbook OLAP: scan a month of 100 million rows but only the region, amount and date columns; ten seconds is fine.' } },
  { id: 'trend', name: { zh: '三年趨勢分析', en: '3-year trend' }, w: { rowsExp: 9, write: false, lat: 4, conc: 0 },
    note: { zh: '十億行、幾個 analyst。喺營運庫跑呢條 query 會搶晒 I/O，拖慢支付。', en: 'A billion rows, a few analysts. Run this on the operational database and it eats the I/O and slows payments.' } },
  { id: 'live', name: { zh: '每個 merchant 嘅 real-time sales dashboard', en: 'Live sales dashboard for every merchant' }, w: { rowsExp: 5, write: false, lat: 2, conc: 3 },
    note: { zh: '混合型：要 aggregation 好多行（似 OLAP），但上萬 merchant 同時開住、要一秒內答（似 OLTP）。兩種純 engine 都唔舒服，所以先有預先 aggregation、real-time OLAP engine 同 HTAP 呢啲設計。', en: 'A hybrid: it aggregates many rows (OLAP-like) but ten thousand merchants have it open and expect an answer in a second (OLTP-like). Neither pure engine is comfortable, which is why pre-aggregation, real-time OLAP engines and HTAP designs exist.' } },
];

function OltpOlap() {
  const t = useL();
  const [pid, setPid] = useState<string | null>('pay');
  const [w, setW] = useState<WL>(PRESETS[0].w);
  const set = (p: Partial<WL>) => { setW((o) => ({ ...o, ...p })); setPid(null); };

  // each signal: -1 leans OLTP, +1 leans OLAP, 0 does not decide
  const sig: { name: B; lean: -1 | 0 | 1; why: B }[] = [
    { name: { zh: '每個 request 掂幾多行', en: 'Rows touched per request' }, lean: w.rowsExp <= 3 ? -1 : w.rowsExp >= 5 ? 1 : 0,
      why: w.rowsExp <= 3 ? { zh: '≤ 1,000 行：index 直接搵到，唔使掃表。', en: '≤ 1,000 rows: an index finds them, no scan needed.' } : w.rowsExp >= 5 ? { zh: '≥ 100,000 行：一定要掃大量 data，columnar 同平行 compute 先頂得住。', en: '≥ 100,000 rows: large scans, which need columnar storage and parallel compute.' } : { zh: '1 萬行左右：兩邊都做到，睇其他訊號。', en: 'Around 10,000 rows: either can do it; look at the other signals.' } },
    { name: { zh: '有冇逐行改 data', en: 'Changes individual rows' }, lean: w.write ? -1 : 0,
      why: w.write ? { zh: '逐筆寫入加 transaction 保證（ACID）係 OLTP 嘅本業。', en: 'Row-at-a-time writes with transactional guarantees (ACID) are what OLTP is built for.' } : { zh: '只讀唔決定乜：OLTP 同 OLAP 都有大量讀。', en: 'Read-only decides nothing: both OLTP and OLAP read a lot.' } },
    { name: { zh: '可以等幾耐', en: 'Latency budget' }, lean: w.lat <= 1 ? -1 : w.lat >= 3 ? 1 : 0,
      why: w.lat <= 1 ? { zh: '≤ 100 ms：有人或者有系統 real-time 等緊。', en: '≤ 100 ms: a person or a system is waiting inline.' } : w.lat >= 3 ? { zh: '≥ 10 秒都得：係人問問題，唔係 transaction 路徑。', en: '≥ 10 s is acceptable: a person asking a question, not a transaction path.' } : { zh: '1 秒：互動式分析或者慢少少嘅 serving，未能決定。', en: '1 s: interactive analytics or slowish serving; not decisive.' } },
    { name: { zh: '同時幾多個 request', en: 'Concurrent requests' }, lean: CONC[w.conc] >= 1000 ? -1 : 1,
      why: CONC[w.conc] >= 1000 ? { zh: '≥ 1,000：每個 request 一定要輕，先撐得住咁多人。', en: '≥ 1,000: each request must be light to sustain that many callers.' } : { zh: '≤ 100：少數 analyst 或 scheduling job，每個 request 可以好重。', en: '≤ 100: a few analysts or scheduled jobs, so each request can be heavy.' } },
  ];
  const oltp = sig.filter((s) => s.lean === -1).length; const olap = sig.filter((s) => s.lean === 1).length;
  const verdict: 'oltp' | 'olap' | 'mixed' = olap === 0 && oltp >= 2 ? 'oltp' : oltp === 0 && olap >= 2 ? 'olap' : 'mixed';
  const V = {
    oltp: { title: { zh: 'OLTP：用 operational database', en: 'OLTP: an operational database' }, body: { zh: 'Row-oriented storage 加 index，逐筆 transaction，毫秒級，高並發。', en: 'Row storage plus indexes, one transaction at a time, milliseconds, high concurrency.' }, cls: 'border-[var(--color-k-app)]' },
    olap: { title: { zh: 'OLAP：用分析型 database／data warehouse', en: 'OLAP: an analytical database / warehouse' }, body: { zh: 'Columnar storage 加平行 scan，少數重型 query，秒級。', en: 'Columnar storage plus parallel scans, a few heavy queries, seconds.' }, cls: 'border-[var(--color-k-analytics)]' },
    mixed: { title: { zh: '混合型：訊號互相矛盾', en: 'Mixed: the signals conflict' }, body: { zh: '常見解法：喺 OLAP 預先計好，再放去營運庫或 cache serve；或者用 HTAP／real-time OLAP engine。講得出點解矛盾，比夾硬分類重要。', en: 'Common answers: precompute in OLAP and serve from an operational store or cache; or use an HTAP / real-time OLAP engine. Being able to say why the signals conflict matters more than forcing a label.' }, cls: 'border-warn' },
  }[verdict];
  const preset = PRESETS.find((p) => p.id === pid);

  return (
    <div className="rounded-xl border border-rule bg-panel p-3 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Eyebrow>{t({ zh: '揀一個 workload，或者自己拉', en: 'Pick a workload, or set your own' })}</Eyebrow>
        <SimBadge>{t({ zh: '經驗法則 · 門檻係示意', en: 'Rule of thumb · thresholds are illustrative' })}</SimBadge>
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {PRESETS.map((p) => <Chip key={p.id} on={pid === p.id} onClick={() => { setPid(p.id); setW(p.w); }}>{t(p.name)}</Chip>)}
      </div>

      <div className="mt-3 grid gap-4 lg:grid-cols-2">
        <div className="space-y-3.5 rounded-lg border border-rule2 bg-canvas p-3.5">
          <Slider label={t({ zh: '每個 request 掂幾多行', en: 'Rows touched per request' })} value={w.rowsExp} min={0} max={9} onChange={(v) => set({ rowsExp: v })} format={(v) => fmt.num(10 ** v)} hint={t({ zh: '對數尺：每格 ×10', en: 'Log scale: each step is ×10' })} />
          <Slider label={t({ zh: '可以等幾耐', en: 'Latency budget' })} value={w.lat} min={0} max={4} onChange={(v) => set({ lat: v })} format={(v) => LAT[v]} />
          <Slider label={t({ zh: '同時幾多個 request', en: 'Concurrent requests' })} value={w.conc} min={0} max={4} onChange={(v) => set({ conc: v })} format={(v) => fmt.num(CONC[v])} />
          <div className="flex items-center justify-between gap-3">
            <span className="text-[12.5px] font-medium text-fg2">{t({ zh: '有冇逐行改 data', en: 'Changes individual rows' })}</span>
            <Segmented size="sm" value={w.write ? 'y' : 'n'} onChange={(v) => set({ write: v === 'y' })} options={[{ value: 'n', label: t({ zh: '只讀', en: 'Read only' }) }, { value: 'y', label: t({ zh: '有寫', en: 'Writes' }) }]} />
          </div>
        </div>

        <div>
          <div className="space-y-1.5">
            <div className="flex justify-between px-1 text-[10.5px] font-semibold tracking-wide text-fg3"><span>← OLTP</span><span>OLAP →</span></div>
            {sig.map((s, i) => (
              <div key={i} className="rounded-lg border border-rule2 bg-canvas px-3 py-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12.5px] font-semibold text-fg">{t(s.name)}</span>
                  <span className="grid w-[84px] shrink-0 grid-cols-3 gap-0.5" aria-label={s.lean === -1 ? 'OLTP' : s.lean === 1 ? 'OLAP' : 'neutral'}>
                    {[-1, 0, 1].map((k) => <span key={k} className="h-2 rounded-sm" style={{ background: s.lean === k ? (k === -1 ? 'var(--color-k-app)' : k === 1 ? 'var(--color-k-analytics)' : 'var(--color-fg4)') : 'var(--color-well)' }} />)}
                  </span>
                </div>
                <div className="mt-0.5 text-[12px] leading-[1.55] text-fg3">{t(s.why)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={cx('mt-3 rounded-lg border-l-[3px] bg-canvas py-2.5 pr-3.5 pl-3.5', V.cls)}>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-[14.5px] font-semibold text-fg">{t(V.title)}</span>
          <span className="gc-num text-[11.5px] text-fg3">OLTP {oltp} · OLAP {olap} · {t({ zh: '中性', en: 'neutral' })} {4 - oltp - olap}</span>
        </div>
        <div className="mt-1 text-[13px] leading-[1.65] text-fg2">{t(V.body)}</div>
        {preset && <div className="mt-1.5 text-[13px] leading-[1.65] text-fg2"><span className="font-semibold text-fg">{t(preset.name)}：</span>{t(preset.note)}</div>}
      </div>
      <div className="mt-2 text-[12px] leading-[1.6] text-fg3">
        {t({ zh: '判斷規則：四個訊號各自傾向 OLTP、OLAP 或中性。冇 OLAP 訊號而且 ≥ 2 個 OLTP 訊號 → OLTP；冇 OLTP 訊號而且 ≥ 2 個 OLAP 訊號 → OLAP；其餘 → 混合。門檻（1,000 行、100 ms、1,000 並發）係方便教學嘅經驗值，唔係標準。', en: 'Rule: each of four signals leans OLTP, OLAP or neutral. No OLAP signal and ≥ 2 OLTP signals → OLTP; no OLTP signal and ≥ 2 OLAP signals → OLAP; anything else → mixed. The thresholds (1,000 rows, 100 ms, 1,000 concurrent) are teaching rules of thumb, not a standard.' })}
      </div>
    </div>
  );
}

/* =====================================================================
   datatypes — one card payment as structured / semi-structured / unstructured
===================================================================== */

type Form = 'structured' | 'semi' | 'unstructured';
type Fit = 'ok' | 'warn' | 'bad';
const QUESTIONS: { q: B; fit: Record<Form, { f: Fit; why: B }> }[] = [
  { q: { zh: '呢個月餐飲類總共碌咗幾多錢？', en: 'How much was spent on dining this month?' }, fit: {
    structured: { f: 'ok', why: { zh: '一條 SQL：SUM(amount) WHERE category = \'Dining\'。column 同類型一早定好。', en: 'One SQL statement: SUM(amount) WHERE category = \'Dining\'. Columns and types are fixed in advance.' } },
    semi: { f: 'warn', why: { zh: '做到，但要先由 JSON 抽 amount 同 category 出嚟，仲要處理有啲 event 冇呢個欄或者類型唔同。', en: 'Possible, but amount and category must first be extracted from the JSON, handling events where the field is missing or typed differently.' } },
    unstructured: { f: 'bad', why: { zh: '要對每張收據做 OCR 再抽金額，貴、慢、會錯。唔好用呢個做帳。', en: 'Each receipt would need OCR and extraction: expensive, slow and error-prone. Never keep the books this way.' } } } },
  { q: { zh: '用手機錢包、裝置風險分數高嘅 transaction 有幾多？', en: 'How many wallet payments had a high device-risk score?' }, fit: {
    structured: { f: 'bad', why: { zh: '呢 張 table 冇 device 欄。要加就要改 schema、改寫入程式、補返舊 data。', en: 'The table has no device columns. Adding them means a schema change, a change to the writer and a backfill.' } },
    semi: { f: 'ok', why: { zh: 'wallet.device_score 係 event 入面嘅巢狀欄；App team 幾時加都得，唔使問 database team。', en: 'wallet.device_score is a nested field in the event; the app team could add it at any time without asking the database team.' } },
    unstructured: { f: 'bad', why: { zh: '收據同錄音入面冇呢樣資料。', en: 'The receipt and the call recording do not contain it.' } } } },
  { q: { zh: '客人點解要爭議呢筆 transaction？', en: 'Why is the customer disputing this payment?' }, fit: {
    structured: { f: 'bad', why: { zh: '最多得一個 dispute_reason_code。「點解」唔喺度。', en: 'At most there is a dispute_reason_code. The "why" is not here.' } },
    semi: { f: 'warn', why: { zh: '可能有 dispute event 同 reason code，但客人講過乜唔會喺入面。', en: 'There may be a dispute event with a reason code, but not what the customer actually said.' } },
    unstructured: { f: 'ok', why: { zh: '通話紀錄講到明：收據寫 2 位，佢話得自己一個食。要靠 LLM 或者人先讀得明，但答案只喺呢度有。', en: 'The call transcript says it: the receipt shows two covers and she says she ate alone. It takes an LLM or a person to read, but the answer exists only here.' } } } },
];

const JSON_EVENT = `{
  "event": "payment.authorized",
  "txn_id": 500006,
  "ts": "2026-03-02T19:42:07+08:00",
  "amount": { "value": 27.00, "currency": "HKD" },
  "account_id": 1017,
  "merchant": { "name": "Harbour Noodle", "mcc": "5812",
                "country": "HK" },
  "channel": "mobile",
  "wallet": { "type": "device_token", "device_score": 0.82 },
  "tags": ["dining", "contactless"]
}`;

function DataTypes() {
  const t = useL();
  const [form, setForm] = useState<Form>('structured');
  const [qi, setQi] = useState(0);
  const FORMS: { id: Form; name: B; where: B; good: B; cost: B }[] = [
    { id: 'structured', name: { zh: 'Structured', en: 'Structured' },
      where: { zh: '住喺：relational database、data warehouse 嘅表', en: 'Lives in: relational database and warehouse tables' },
      good: { zh: '啱：記帳、對數、aggregation、join、監管 report。寫入時已經驗證（schema-on-write）。', en: 'Good for: bookkeeping, reconciliation, aggregation, joins, regulatory reports. Validated when written (schema-on-write).' },
      cost: { zh: '代價：要改結構就要協調（migration）；表達唔到表以外嘅嘢。', en: 'Cost: changing the shape needs coordination (a migration); it cannot express what does not fit the table.' } },
    { id: 'semi', name: { zh: 'Semi-structured', en: 'Semi-structured' },
      where: { zh: '住喺：event stream、log、API payload、文件 database、湖入面嘅 JSON／Avro／Parquet 檔', en: 'Lives in: event streams, logs, API payloads, document databases, JSON / Avro / Parquet files in a lake' },
      good: { zh: '啱：變得快嘅 event、巢狀同可有可無嘅欄、唔同產品線有唔同屬性。結構跟住 data 行（self-describing）。', en: 'Good for: fast-changing events, nested and optional fields, attributes that differ by product line. The structure travels with the data (self-describing).' },
      cost: { zh: '代價：讀嘅人要自己處理缺欄同類型漂移（schema-on-read）；冇人睇住就會亂。', en: 'Cost: the reader must cope with missing fields and type drift (schema-on-read); without discipline it becomes a mess.' } },
    { id: 'unstructured', name: { zh: 'Unstructured', en: 'Unstructured' },
      where: { zh: '住喺：物件 storage （object storage）、文件管理系統、電郵、錄音系統', en: 'Lives in: object storage, document management systems, email, call-recording systems' },
      good: { zh: '啱：保留原貌同上下文；「點解」通常只喺呢度。LLM、OCR、語音轉文字、embedding 令佢變得可以查。', en: 'Good for: keeping the original and its context; the "why" usually lives only here. LLMs, OCR, speech-to-text and embeddings make it queryable.' },
      cost: { zh: '代價：用之前要先抽取或者 vector 化；結果係機率性嘅；permission 同私隱最難管。', en: 'Cost: it must be extracted or embedded before use; results are probabilistic; access and privacy are the hardest to govern.' } },
  ];
  const f = FORMS.find((x) => x.id === form)!;
  const fit = QUESTIONS[qi].fit;
  const FITCLS: Record<Fit, string> = { ok: 'bg-oksoft text-ok', warn: 'bg-warnsoft text-warn', bad: 'bg-badsoft text-bad' };
  const FITTXT: Record<Fit, B> = { ok: { zh: '直接答到', en: 'Answers directly' }, warn: { zh: '答到，要加工', en: 'Possible with work' }, bad: { zh: '答唔到／唔應該', en: 'Cannot / should not' } };
  const row: [string, string, string][] = [['txn_id', 'INTEGER', '500006'], ['account_id', 'INTEGER', '1017'], ['txn_ts', 'TIMESTAMP', '2026-03-02 19:42:07'], ['amount', 'DECIMAL', '27.00'], ['direction', 'VARCHAR', 'debit'], ['channel', 'VARCHAR', 'mobile'], ['category', 'VARCHAR', 'Dining'], ['merchant_country', 'VARCHAR', 'HK']];

  return (
    <div className="rounded-xl border border-rule bg-panel p-3 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Segmented value={form} onChange={setForm} options={FORMS.map((x) => ({ value: x.id, label: t(x.name) }))} />
        <SimBadge>{t({ zh: '同一筆 HK$27 卡 transaction · 虛構', en: 'The same HK$27 card payment · fictional' })}</SimBadge>
      </div>

      <div key={form} className="gc-fade mt-3 grid gap-3 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="min-w-0 rounded-lg border border-rule2 bg-canvas p-3">
          {form === 'structured' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[12px]">
                <thead><tr className="text-fg3"><th className="pr-3 pb-1 font-semibold">{t({ zh: '欄', en: 'Column' })}</th><th className="pr-3 pb-1 font-semibold">{t({ zh: '類型', en: 'Type' })}</th><th className="pb-1 font-semibold">{t({ zh: '值', en: 'Value' })}</th></tr></thead>
                <tbody className="gc-mono">
                  {row.map(([c, ty, v]) => <tr key={c} className="border-t border-rule2"><td className="py-1 pr-3 text-fg">{c}</td><td className="py-1 pr-3 text-fg3">{ty}</td><td className="py-1 text-fg2">{v}</td></tr>)}
                </tbody>
              </table>
              <div className="mt-2 text-[12px] leading-[1.6] text-fg3">{t({ zh: 'bank.transactions 入面嘅一行。每一行都有齊呢啲欄，類型一樣，所以十億行都可以一齊加。', en: 'One row of bank.transactions. Every row has exactly these columns with the same types, which is why a billion of them can be summed together.' })}</div>
            </div>
          )}
          {form === 'semi' && (
            <div>
              <pre className="gc-mono overflow-x-auto rounded bg-well/70 p-2.5 text-[11.5px] leading-[1.6] text-fg">{JSON_EVENT}</pre>
              <div className="mt-2 text-[12px] leading-[1.6] text-fg3">{t({ zh: 'App 射出嚟嘅 event。有巢狀物件（amount、merchant）、陣列（tags）同只有手機錢包先有嘅 wallet。欄名跟住 data 行，但冇人保證下一個 event 一樣。', en: 'The event the app emits. It has nested objects (amount, merchant), an array (tags), and a wallet block that exists only for wallet payments. Field names travel with the data, but nothing guarantees the next event looks the same.' })}</div>
            </div>
          )}
          {form === 'unstructured' && (
            <div className="grid gap-2.5 sm:grid-cols-2">
              <div>
                <div className="mb-1 text-[11.5px] font-semibold text-fg3">{t({ zh: '收據相片（JPEG，約 400 KB）', en: 'Receipt photo (JPEG, ~400 KB)' })}</div>
                <div className="gc-mono rounded border border-dashed border-rule bg-well/60 px-3 py-2.5 text-[11px] leading-[1.7] text-fg2" style={{ transform: 'rotate(-1.2deg)' }}>
                  <div className="text-center font-semibold text-fg">HARBOUR NOODLE</div>
                  <div className="text-center text-fg3">02/03/2026 19:42</div>
                  <div className="mt-1 flex justify-between"><span>Wonton noodle x2</span><span>24.00</span></div>
                  <div className="flex justify-between"><span>Tea</span><span>3.00</span></div>
                  <div className="mt-1 flex justify-between border-t border-dashed border-rule pt-1 font-semibold text-fg"><span>TOTAL HKD</span><span>27.00</span></div>
                  <div className="text-fg3">VISA ****4417 · {t({ zh: '2 位', en: '2 covers' })}</div>
                </div>
              </div>
              <div>
                <div className="mb-1 text-[11.5px] font-semibold text-fg3">{t({ zh: '客服通話文字紀錄', en: 'Service call transcript' })}</div>
                <div className="rounded border border-rule2 bg-well/60 px-3 py-2.5 text-[12px] leading-[1.7] text-fg2">
                  {t({ zh: '「我嗰晚得自己一個人食，點解張單寫兩碗麵？我想爭議呢筆數……個職員話係落錯單，但冇退返錢畀我。」', en: '"I ate alone that night, so why does the bill show two bowls of noodles? I want to dispute this… the staff said it was keyed in wrongly but never refunded me."' })}
                </div>
              </div>
              <div className="text-[12px] leading-[1.6] text-fg3 sm:col-span-2">{t({ zh: '對電腦嚟講，相片只係一堆像素，錄音只係一段波形：冇欄、冇類型。要 OCR、語音轉文字或者 embedding 先變得可以搜尋。', en: 'To a computer the photo is pixels and the recording is a waveform: no fields, no types. OCR, speech-to-text or embeddings must come first to make them searchable.' })}</div>
            </div>
          )}
        </div>
        <div className="space-y-2 text-[13px] leading-[1.65] text-fg2">
          <div className="text-[12px] font-medium text-fg3">{t(f.where)}</div>
          <div>{t(f.good)}</div>
          <div>{t(f.cost)}</div>
        </div>
      </div>

      <div className="mt-3 rounded-lg border border-rule2 bg-canvas p-3">
        <Eyebrow>{t({ zh: '問一條業務問題，睇邊種形態答到', en: 'Ask a business question and see which form can answer it' })}</Eyebrow>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {QUESTIONS.map((x, i) => <Chip key={i} on={qi === i} onClick={() => setQi(i)}>{t(x.q)}</Chip>)}
        </div>
        <div className="mt-2.5 grid gap-2 md:grid-cols-3">
          {FORMS.map((x) => (
            <button key={x.id} type="button" onClick={() => setForm(x.id)} className={cx('rounded-lg border p-2.5 text-left', form === x.id ? 'border-fg3' : 'border-rule2 hover:border-fg4')}>
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <span className="text-[12.5px] font-semibold text-fg">{t(x.name)}</span>
                <span className={cx('rounded px-1.5 py-px text-[10.5px] font-semibold', FITCLS[fit[x.id].f])}>{t(FITTXT[fit[x.id].f])}</span>
              </div>
              <div className="mt-1 text-[12px] leading-[1.6] text-fg3">{t(fit[x.id].why)}</div>
            </button>
          ))}
        </div>
      </div>
      <div className="mt-2 text-[12px] leading-[1.6] text-fg3">{t({ zh: '重點：三種形態唔係三個年代，而係同一件業務 event 嘅三個面。企業三樣都有，各自答唔同問題。', en: 'The point: the three forms are not three eras but three faces of the same business event. An enterprise has all three, and each answers different questions.' })}</div>
    </div>
  );
}

/** Widgets addressed from content as 'foundations/<key>'. */
export const widgets: Record<string, ComponentType<any>> = {
  map: StageMap,
  rowcol: RowCol,
  oltpolap: OltpOlap,
  datatypes: DataTypes,
};
