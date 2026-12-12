'use client';
import React, { useMemo, useState } from 'react';
import type { ComponentType } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Kind } from '@/lib/gcp/types';
import { useLang } from '@/lib/gcp/store';
import { cx, Eyebrow, Segmented, SimBadge, Stat } from '../../_components/ui';
import { KIND_VAR } from '../../_components/Flow';

type B = { zh: string; en: string };
const PRICE_NOTE: B = {
  zh: '價錢係 list price，us-central1，2026-12-12 查核。',
  en: 'Prices are list price, us-central1, checked 2026-12-12.',
};

/* ================================================================
   1. ecosystem — the whole portfolio on the seven-stage flow
================================================================ */

type Tag = 'tx' | 'olap' | 'stream' | 'gov';
type StageKey = 'source' | 'ingest' | 'store' | 'transform' | 'analytics' | 'ai' | 'app' | 'gov';

interface Item {
  key: string;
  name: string;
  former?: string;
  stage: StageKey;
  tags: Tag[];
  what: B;
  shape: B;
  price: B;
  href?: string;
  /** not a Google Cloud product: a placeholder for what sits outside */
  outside?: boolean;
}

const STAGES: { key: StageKey; label: B; hint: B }[] = [
  { key: 'source', label: { zh: '1 源頭', en: '1 Sources' }, hint: { zh: 'Data 出世嘅地方：operational database', en: 'Where data is born: operational databases' } },
  { key: 'ingest', label: { zh: '2 ingestion', en: '2 Ingestion' }, hint: { zh: '將 data 搬離源頭', en: 'Getting data out of the source' } },
  { key: 'store', label: { zh: '3 storage', en: '3 Storage' }, hint: { zh: '分析用嘅長期 storage', en: 'Long-term storage for analytics' } },
  { key: 'transform', label: { zh: '4 transformation', en: '4 Transformation' }, hint: { zh: '清洗、合併、orchestration', en: 'Clean, join, orchestrate' } },
  { key: 'analytics', label: { zh: '5 分析', en: '5 Analytics' }, hint: { zh: 'Query 同 BI', en: 'Query and BI' } },
  { key: 'ai', label: { zh: '6 AI', en: '6 AI' }, hint: { zh: 'Model 同 agent', en: 'Models and agents' } },
  { key: 'app', label: { zh: '7 應用', en: '7 Applications' }, hint: { zh: 'Data 返去業務', en: 'Data back into the business' } },
];

const ITEMS: Item[] = [
  { key: 'cloud-sql', name: 'Cloud SQL', stage: 'source', tags: ['tx'], href: '/gcp/products/operational/#cloud-sql',
    what: { zh: '代管嘅 MySQL、PostgreSQL、SQL Server：engine 係原裝，Google 幫你做 patch、backup、failover。', en: 'Managed MySQL, PostgreSQL and SQL Server: the stock engine, with Google doing patching, backups and failover.' },
    shape: { zh: 'OLTP · relational · 向上 scaling （得一個寫入節點）', en: 'OLTP · relational · scale-up (one writer)' },
    price: { zh: '按 vCPU 小時＋memory GiB 小時＋storage。Enterprise vCPU $0.0413/小時；HA 雙倍。', en: 'Per vCPU-hour + memory GiB-hour + storage. Enterprise vCPU $0.0413/h; HA doubles it.' } },
  { key: 'alloydb', name: 'AlloyDB', stage: 'source', tags: ['tx'], href: '/gcp/products/operational/#alloydb',
    what: { zh: 'PostgreSQL 兼容，但 storage 層重寫過（計算同 storage 分離），另加 memory 內 columnar engine 同 vector search。', en: 'PostgreSQL-compatible with a rebuilt, disaggregated storage layer, plus an in-memory columnar engine and vector search.' },
    shape: { zh: 'OLTP＋營運分析（HTAP）· relational · 單一寫入，讀可以橫向加', en: 'OLTP + operational analytics (HTAP) · relational · single writer, reads scale out' },
    price: { zh: '按 vCPU 小時 $0.06608＋memory $0.0112/GiB 小時＋storage 約 $0.30/GiB 月；冇按 I/O 收費。', en: 'vCPU-hour $0.06608 + memory $0.0112/GiB-h + storage ≈ $0.30/GiB-month; no per-I/O charge.' } },
  { key: 'spanner', name: 'Spanner', stage: 'source', tags: ['tx'], href: '/gcp/products/operational/#spanner',
    what: { zh: 'Relational、強一致，而且寫入可以 horizontal scaling；跨 zone／跨 region synchronous replication，RPO 係零。', en: 'Relational and strongly consistent, with writes that scale horizontally; synchronous replication across zones or regions, zero RPO.' },
    shape: { zh: 'OLTP · relational · horizontal scaling · 最高 99.999% SLA', en: 'OLTP · relational · scale-out · up to 99.999% SLA' },
    price: { zh: '按 node 小時（1 node = 1,000 PU）：Standard $0.90、Enterprise $1.23、Enterprise Plus $1.71；100 PU 約 $66/月起，另計 storage。', en: 'Per node-hour (1 node = 1,000 PU): Standard $0.90, Enterprise $1.23, Enterprise Plus $1.71; 100 PU is about $66/month, plus storage.' } },
  { key: 'bigtable', name: 'Bigtable', stage: 'source', tags: ['tx', 'stream'], href: '/gcp/products/operational/#bigtable',
    what: { zh: '一張按 row key 排序嘅巨型 map：TB 至 PB 級、毫秒級嘅 key 讀寫。冇 join，冇多行 transaction。', en: 'One giant map sorted by row key: millisecond key reads and writes over terabytes to petabytes. No joins, no multi-row transactions.' },
    shape: { zh: '營運 serving · wide-column key-value · horizontal scaling · throughput 優先', en: 'Operational serving · wide-column key-value · scale-out · throughput first' },
    price: { zh: '按 node 小時 $0.65（約 $475/月）＋SSD storage 約 $0.17/GiB 月；node 閒置都照計。', en: 'Per node-hour $0.65 (≈ $475/month) + SSD storage ≈ $0.17/GiB-month; idle nodes still bill.' } },
  { key: 'firestore', name: 'Firestore', stage: 'source', tags: ['tx'], href: '/gcp/products/operational/#firestore',
    what: { zh: 'Serverless 文件 database：冇 instance 要管，mobile／web client 可以 real-time 同步同離線。', en: 'Serverless document database: no instances to manage, real-time sync and offline support for mobile and web clients.' },
    shape: { zh: 'App 後端 · 文件 model · serverless 自動 scaling', en: 'App backend · document model · serverless auto-scaling' },
    price: { zh: '按操作收費（Standard）：讀 $0.03／10 萬份文件、寫 $0.09／10 萬，另計 storage；有每日免費額度。', en: 'Per operation (Standard): reads $0.03 per 100k documents, writes $0.09 per 100k, plus storage; daily free quota.' } },
  { key: 'outside', name: 'SaaS · on-prem · AWS/Azure', stage: 'source', tags: [], outside: true,
    what: { zh: '唔喺 Google Cloud 嘅源頭：SAP、Salesforce、Oracle、核心銀行系統、S3 上面嘅 Iceberg 表。大部分企業 data 其實喺呢度。', en: 'Sources outside Google Cloud: SAP, Salesforce, Oracle, core banking, Iceberg tables on S3. Most enterprise data actually starts here.' },
    shape: { zh: '各式各樣；決定咗你用邊個 ingestion 工具', en: 'Mixed; it decides which ingestion tool you need' },
    price: { zh: '唔係 Google 產品。留意對方雲嘅 egress 收費。', en: 'Not a Google product. Watch the other cloud’s egress charges.' } },

  { key: 'pubsub', name: 'Pub/Sub', stage: 'ingest', tags: ['stream'], href: '/gcp/products/pipelines/#pubsub',
    what: { zh: '全球性嘅 asynchronous message 服務：producer 發 event，downstream 各自 subscription，互不阻塞。', en: 'Global asynchronous messaging: producers publish events, each consumer subscribes independently.' },
    shape: { zh: 'Streaming · event ingestion · 典型 latency 約 100 ms', en: 'Streaming · event ingestion · typical latency ~100 ms' },
    price: { zh: '按 throughput $40/TiB（每月首 10 GiB 免費）；直寫 BigQuery／Cloud Storage 嘅 subscription $50/TiB。', en: 'Per throughput, $40/TiB (first 10 GiB/month free); BigQuery or Cloud Storage subscriptions $50/TiB.' } },
  { key: 'datastream', name: 'Datastream', stage: 'ingest', tags: ['stream'], href: '/gcp/products/pipelines/#datastream',
    what: { zh: 'Serverless CDC：讀源 database 嘅 log，將變更近 real-time replication 去 BigQuery、Cloud Storage 或 Iceberg 表。', en: 'Serverless CDC: reads the source database log and replicates changes in near real time to BigQuery, Cloud Storage or Iceberg tables.' },
    shape: { zh: 'Streaming replication · database → analytics platform', en: 'Streaming replication · database → analytics platform' },
    price: { zh: '按處理嘅 GiB：CDC $2.00/GiB（首 2,500 GiB），之後遞減；backfill 每月首 500 GiB 免費。', en: 'Per GiB processed: CDC $2.00/GiB (first 2,500 GiB), then tiered down; backfill first 500 GiB/month free.' } },

  { key: 'cloud-storage', name: 'Cloud Storage', stage: 'store', tags: ['olap'], href: '/gcp/products/analytics/#cloud-storage',
    what: { zh: 'Object store：原始 file、Iceberg／Parquet 表、backup、AI training data 都放呢度。', en: 'Object store: raw files, Iceberg/Parquet tables, backups and AI training data all live here.' },
    shape: { zh: 'File／物件 · 幾乎無上限 · 唔支援逐行 transaction', en: 'Files / objects · practically unlimited · no row-level transactions' },
    price: { zh: '按 GiB 月（Standard 約 $0.020，Archive 約 $0.0012）＋操作次數＋讀取費＋network egress。', en: 'Per GiB-month (Standard ≈ $0.020, Archive ≈ $0.0012) + operations + retrieval + network egress.' } },
  { key: 'lakehouse', name: 'Lakehouse', former: 'BigLake', stage: 'store', tags: ['olap', 'gov'], href: '/gcp/products/analytics/#lakehouse',
    what: { zh: 'Cloud Storage 上面嘅 Apache Iceberg 表＋Lakehouse runtime catalog：一份表定義，多個 engine 共用。', en: 'Apache Iceberg tables on Cloud Storage plus the Lakehouse runtime catalog: one table definition shared by many engines.' },
    shape: { zh: 'Open format 分析 storage · 多 engine · 可以 federate 去其他雲嘅 catalog', en: 'Open-format analytical storage · multi-engine · federates to catalogs in other clouds' },
    price: { zh: 'Data 按 Cloud Storage 收；表管理 $0.12/DCU 小時起；metadata $0.04/GiB 月起；query 按 engine （BigQuery／Spark）收。', en: 'Data bills as Cloud Storage; table management from $0.12/DCU-hour; metadata from $0.04/GiB-month; queries bill on the engine (BigQuery or Spark).' } },
  { key: 'bq-storage', name: 'BigQuery storage', stage: 'store', tags: ['olap'], href: '/gcp/products/analytics/#bigquery',
    what: { zh: 'BigQuery 自己嘅 columnar storage （Capacitor format，放喺 Colossus），同計算分開 scaling、分開收費。', en: 'BigQuery’s own columnar storage (Capacitor format on Colossus), scaled and billed separately from compute.' },
    shape: { zh: '分析 · columnar · 代管（唔係 open format）', en: 'Analytical · columnar · managed (not an open format)' },
    price: { zh: 'Active logical 約 $0.023/GiB 月；90 日冇改動自動變 long-term 約 $0.016；每月首 10 GiB 免費。', en: 'Active logical ≈ $0.023/GiB-month; untouched for 90 days it becomes long-term ≈ $0.016; first 10 GiB/month free.' } },

  { key: 'dataflow', name: 'Dataflow', stage: 'transform', tags: ['stream', 'olap'], href: '/gcp/products/pipelines/#dataflow',
    what: { zh: '代管嘅 Apache Beam runner：同一套 model 寫 batch 同 streaming pipeline，自動 scaling。', en: 'Managed Apache Beam runner: one model for batch and streaming pipelines, with autoscaling.' },
    shape: { zh: 'Streaming／batch 處理 · 落地之前要 transformation 先用', en: 'Stream / batch processing · for transform-before-load' },
    price: { zh: '按 worker 資源每秒計：batch $0.056/vCPU 小時，streaming $0.069/vCPU 小時，另計 memory 同 shuffle。', en: 'Per second of worker resources: batch $0.056/vCPU-hour, streaming $0.069/vCPU-hour, plus memory and shuffle.' } },
  { key: 'dataproc', name: 'Managed Service for Apache Spark', former: 'Dataproc', stage: 'transform', tags: ['olap'], href: '/gcp/products/pipelines/#dataproc',
    what: { zh: '代管 Spark／Hadoop，兩種模式：clusters 同 serverless。現有 Spark code 搬過嚟就用得。', en: 'Managed Spark / Hadoop in two modes, clusters and serverless. Existing Spark code runs as it is.' },
    shape: { zh: 'Batch／ML 處理 · open format · code 為主（唔係 SQL 為主）', en: 'Batch / ML processing · open formats · code-first rather than SQL-first' },
    price: { zh: 'Serverless $0.06/DCU 小時（premium $0.089）；clusters 喺 Compute Engine 之上加 $0.010/vCPU 小時管理費。', en: 'Serverless $0.06/DCU-hour (premium $0.089); clusters add a $0.010/vCPU-hour fee on top of Compute Engine.' } },
  { key: 'dataform', name: 'Dataform', stage: 'transform', tags: ['olap'], href: '/gcp/products/pipelines/#dataform',
    what: { zh: 'BigQuery 入面嘅 SQL transformation （ELT）：SQLX、依賴圖、assertion、Git。BigQuery pipelines 背後就係佢。', en: 'SQL transformation (ELT) inside BigQuery: SQLX, dependency graph, assertions, Git. It is the engine behind BigQuery pipelines.' },
    shape: { zh: 'Batch ELT · 純 SQL · 只對 BigQuery', en: 'Batch ELT · SQL only · BigQuery only' },
    price: { zh: '本身免費；你畀嘅係佢觸發嘅 BigQuery 計算。', en: 'Free in itself; you pay for the BigQuery compute it triggers.' } },
  { key: 'composer', name: 'Managed Service for Apache Airflow', former: 'Cloud Composer', stage: 'transform', tags: ['olap'], href: '/gcp/products/pipelines/#composer',
    what: { zh: '代管 Airflow：一個 DAG 跨好多系統（SAP 抽數 → Spark → BigQuery → 通知）嘅 orchestration。', en: 'Managed Airflow: orchestration when one DAG spans many systems (SAP extract → Spark → BigQuery → notify).' },
    shape: { zh: 'Orchestration （唔處理 data 本身）· batch', en: 'Orchestration (does not process the data itself) · batch' },
    price: { zh: 'Gen 3 按 $0.06/DCU 小時＋database storage；環境開住就計。', en: 'Gen 3 at $0.06/DCU-hour + database storage; the environment bills while it exists.' } },

  { key: 'bigquery', name: 'BigQuery', stage: 'analytics', tags: ['olap'], href: '/gcp/products/analytics/#bigquery',
    what: { zh: 'Serverless data warehouse：冇 cluster 要管，SQL 掃幾十億行幾秒有答案；仲內置 ML 同 Gemini function。', en: 'Serverless data warehouse: no clusters, SQL over billions of rows in seconds, with ML and Gemini functions built in.' },
    shape: { zh: 'OLAP · columnar · 計算同 storage 分離 · 秒級 latency，唔啱做 OLTP', en: 'OLAP · columnar · compute separated from storage · seconds-level latency, not for OLTP' },
    price: { zh: '二揀一：on-demand $6.25/TiB bytes scanned，或者 slot 小時（Standard $0.04／Enterprise $0.06／Enterprise Plus $0.10）。', en: 'Pick one: on-demand $6.25 per TiB scanned, or slot-hours (Standard $0.04 / Enterprise $0.06 / Enterprise Plus $0.10).' } },
  { key: 'looker', name: 'Looker', stage: 'analytics', tags: ['olap', 'gov'], href: '/gcp/products/analytics/#looker',
    what: { zh: '企業 BI，核心係 LookML semantic layer：metric 定義一次，dashboard 同 AI agent 都用同一個答案。', en: 'Enterprise BI built on the LookML semantic layer: define a metric once, and dashboards and AI agents get the same answer.' },
    shape: { zh: '受 governance 嘅 BI · 唔儲 data，SQL 推落 data warehouse 執行', en: 'Governed BI · stores no data, pushes SQL down to the warehouse' },
    price: { zh: 'Platform 年費（要搵 sales 報價）＋按 user 類型收費；背後嘅 query 另外計 BigQuery。', en: 'Annual platform fee (quote from sales) + per-user licences; the queries behind it bill as BigQuery.' } },
  { key: 'data-studio', name: 'Data Studio', former: 'Looker Studio', stage: 'analytics', tags: ['olap'], href: '/gcp/products/analytics/#looker',
    what: { zh: '免費嘅自助 dashboard 工具；而家亦係打開 BigQuery data agent 嘅地方。冇 LookML 嗰種中央 metric 層。', en: 'Free self-service dashboards, and now also where BigQuery data agents are opened. No central metric layer like LookML.' },
    shape: { zh: '個人／團隊探索 · 輕量', en: 'Personal / team exploration · lightweight' },
    price: { zh: '免費；Data Studio Pro 係收費版（價錢冇喺公開頁面度）。', en: 'Free; Data Studio Pro is the paid tier (price not on the public page).' } },

  { key: 'gemini', name: 'Gemini platform', former: 'Vertex AI', stage: 'ai', tags: [], href: '/gcp/ai/platform/',
    what: { zh: 'Google Cloud 嘅 model 同 agent platform （Vertex AI → Gemini Enterprise Agent Platform）。data platform 嘅表、catalog、semantic layer 就係佢嘅 context。', en: 'Google Cloud’s model and agent platform (Vertex AI → Gemini Enterprise Agent Platform). The data platform’s tables, catalog and semantic layer are its context.' },
    shape: { zh: 'Model inference＋agent 執行', en: 'Model inference + agent runtime' },
    price: { zh: '按 token 同執行資源收費；詳情喺 AI 模組。', en: 'Billed on tokens and runtime resources; details in the AI module.' } },
  { key: 'bq-ai', name: 'BigQuery AI functions', stage: 'ai', tags: ['olap'], href: '/gcp/products/analytics/#bigquery',
    what: { zh: '喺 SQL 入面直接叫 model：AI.GENERATE、AI.IF、AI.CLASSIFY、vector search。data 唔使搬出 data warehouse。', en: 'Call models from SQL: AI.GENERATE, AI.IF, AI.CLASSIFY, vector search. The data never leaves the warehouse.' },
    shape: { zh: '批量 AI inference · 以表為單位', en: 'Bulk AI inference · table at a time' },
    price: { zh: 'BigQuery 計算＋model （Agent Platform）收費，兩張單。', en: 'BigQuery compute plus model (Agent Platform) charges: two meters.' } },

  { key: 'agents', name: 'Data agents · Gemini Enterprise', stage: 'app', tags: [], href: '/gcp/ai/platform/',
    what: { zh: '業務 user 用自然語言問 data：BigQuery data agent 可以發佈去 Data Studio 同 Gemini Enterprise。', en: 'Business users ask data questions in natural language: BigQuery data agents can be published to Data Studio and Gemini Enterprise.' },
    shape: { zh: '對話式分析 · quality 取決於 semantic layer 同 catalog', en: 'Conversational analytics · quality depends on the semantic layer and catalog' },
    price: { zh: '每條問題最終都係 BigQuery query；Looker 對話分析超出額度按 data token 收（$3／1M input、$20／1M output，2027-02-01 起計）。', en: 'Every question ends as BigQuery queries; Looker conversational analytics bills data tokens above the allowance ($3 per 1M input, $20 per 1M output, from 2027-02-01).' } },
  { key: 'serving', name: 'Reverse ETL → Spanner / Bigtable', stage: 'app', tags: ['tx', 'stream'], href: '/gcp/products/operational/',
    what: { zh: '分析結果（風險分數、推薦）由 BigQuery 用 EXPORT DATA 或 continuous query 寫返去 operational database，畀 app 毫秒級讀取。', en: 'Analytical results (risk scores, recommendations) are written back from BigQuery with EXPORT DATA or continuous queries, so the app can read them in milliseconds.' },
    shape: { zh: '分析 → 營運 嘅回程', en: 'The return leg: analytics → operations' },
    price: { zh: 'BigQuery reservation（Enterprise 或以上）＋目標 database 嘅 node。', en: 'A BigQuery reservation (Enterprise or above) plus the target database’s nodes.' } },

  { key: 'knowledge-catalog', name: 'Knowledge Catalog', former: 'Dataplex Universal Catalog', stage: 'gov', tags: ['gov'], href: '/gcp/products/analytics/#knowledge-catalog',
    what: { zh: 'Metadata、lineage、data quality、business glossary、data product；而家定位做畀 AI agent 用嘅 context graph。', en: 'Metadata, lineage, data quality, business glossary and data products; now positioned as the context graph for AI agents.' },
    shape: { zh: 'Governance · 橫跨所有階段', en: 'Governance · spans every stage' },
    price: { zh: '按 DCU 小時：standard $0.06、premium $0.089（lineage、quality、profiling）；metadata storage 約 $2/GiB 月；搜尋同 API 免費。', en: 'Per DCU-hour: standard $0.06, premium $0.089 (lineage, quality, profiling); metadata storage ≈ $2/GiB-month; search and API calls are free.' } },
  { key: 'sdp', name: 'Sensitive Data Protection', former: 'Cloud DLP', stage: 'gov', tags: ['gov'], href: '/gcp/products/security/',
    what: { zh: '發現、分類、去識別化敏感 data （identity 證號碼、卡號）。', en: 'Discovers, classifies and de-identifies sensitive data such as ID and card numbers.' },
    shape: { zh: 'Governance · scan 型 workload', en: 'Governance · scanning workload' },
    price: { zh: '按 scan 嘅 GB：storage inspection job $1.00/GB。', en: 'Per GB scanned: storage inspection jobs $1.00/GB.' } },
  { key: 'iam', name: 'IAM · VPC-SC · CMEK', stage: 'gov', tags: ['gov'], href: '/gcp/products/security/',
    what: { zh: '邊個可以做咩（IAM）、data 出唔出得去（VPC Service Controls）、條 key 喺邊個手（CMEK）。', en: 'Who can do what (IAM), whether data can leave (VPC Service Controls), and who holds the key (CMEK).' },
    shape: { zh: '保安控制 · 橫跨所有階段', en: 'Security controls · span every stage' },
    price: { zh: '詳情喺「data governance 與 security 產品」一章。', en: 'Covered in the governance and security chapter.' } },
];

const FILTERS: { value: 'all' | Tag; label: B }[] = [
  { value: 'all', label: { zh: '全部', en: 'All' } },
  { value: 'tx', label: { zh: 'Transaction／營運', en: 'Transactional' } },
  { value: 'olap', label: { zh: '分析', en: 'Analytical' } },
  { value: 'stream', label: { zh: 'Streaming', en: 'Streaming' } },
  { value: 'gov', label: { zh: 'Governance', en: 'Governance' } },
];

function Ecosystem() {
  const lang = useLang();
  const t = (b: B) => b[lang];
  const [filter, setFilter] = useState<'all' | Tag>('all');
  const [sel, setSel] = useState<string>('bigquery');
  const item = ITEMS.find((i) => i.key === sel)!;
  const lit = (i: Item) => filter === 'all' || i.tags.includes(filter);
  const count = ITEMS.filter(lit).length;

  const chip = (i: Item) => (
    <button key={i.key} type="button" onClick={() => setSel(i.key)} aria-pressed={sel === i.key}
      className={cx('w-full rounded-lg border px-2 py-1.5 text-left text-[12px] leading-[1.3] font-medium transition-opacity',
        sel === i.key ? 'border-brand bg-brandsoft text-fg' : 'border-rule bg-canvas text-fg2 hover:bg-well',
        i.outside && 'border-dashed', !lit(i) && 'opacity-25')}>
      {i.name}
      {i.former && <span className="block text-[10.5px] font-normal text-fg3">{lang === 'zh' ? '前稱 ' : 'formerly '}{i.former}</span>}
    </button>
  );

  return (
    <div className="rounded-xl border border-rule bg-panel p-3.5 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Segmented size="sm" value={filter} onChange={setFilter} options={FILTERS.map((f) => ({ value: f.value, label: t(f.label) }))} />
        <span className="text-[11.5px] text-fg3">{lang === 'zh' ? `亮起 ${count} / ${ITEMS.length} 個` : `${count} of ${ITEMS.length} lit`}</span>
      </div>

      <div className="mt-3 overflow-x-auto">
        <div style={{ minWidth: 860 }}>
          <div className="grid grid-cols-7 gap-1.5">
            {STAGES.map((s, si) => (
              <div key={s.key} className="rounded-lg border border-rule2 bg-canvas p-1.5">
                <div className="mb-1.5 flex items-center gap-1.5 px-0.5">
                  <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: KIND_VAR[s.key as Kind] }} />
                  <span className="text-[11.5px] font-semibold text-fg">{t(s.label)}</span>
                  {si < STAGES.length - 1 && <ArrowRight className="ml-auto h-3 w-3 text-fg4" />}
                </div>
                <div className="mb-1.5 min-h-[28px] px-0.5 text-[10.5px] leading-[1.3] text-fg3">{t(s.hint)}</div>
                <div className="space-y-1">{ITEMS.filter((i) => i.stage === s.key).map(chip)}</div>
              </div>
            ))}
          </div>
          <div className="mt-1.5 rounded-lg border border-rule2 bg-canvas p-1.5">
            <div className="mb-1.5 flex items-center gap-1.5 px-0.5">
              <span className="h-2 w-2 rounded-full" style={{ background: KIND_VAR.gov }} />
              <span className="text-[11.5px] font-semibold text-fg">{lang === 'zh' ? 'Governance 同保安：喺所有階段下面' : 'Governance and security: underneath every stage'}</span>
            </div>
            <div className="grid grid-cols-3 gap-1">{ITEMS.filter((i) => i.stage === 'gov').map(chip)}</div>
          </div>
        </div>
      </div>

      <div key={item.key} className="gc-fade mt-3 rounded-lg border border-rule bg-canvas p-3.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="text-[15.5px] font-semibold text-fg">
            {item.name}{item.former && <span className="ml-2 text-[12px] font-normal text-fg3">{lang === 'zh' ? '前稱' : 'formerly'} {item.former}</span>}
          </div>
          {item.href && (
            <Link href={item.href} className="inline-flex items-center gap-1 text-[12.5px] font-medium text-brand hover:underline">
              {lang === 'zh' ? '開產品卡' : 'Open the product card'}<ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
        <p className="mt-1.5 text-[13.5px] leading-[1.65] text-fg2">{t(item.what)}</p>
        <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
          <div className="rounded-lg bg-well px-3 py-2">
            <Eyebrow>{lang === 'zh' ? 'Workload 形狀' : 'Workload shape'}</Eyebrow>
            <div className="mt-1 text-[13px] leading-[1.55] text-fg">{t(item.shape)}</div>
          </div>
          <div className="rounded-lg bg-well px-3 py-2">
            <Eyebrow>{lang === 'zh' ? '收費單位' : 'Pricing unit'}</Eyebrow>
            <div className="mt-1 text-[13px] leading-[1.55] text-fg">{t(item.price)}</div>
          </div>
        </div>
      </div>
      <p className="mt-2 text-[11.5px] leading-[1.5] text-fg3">
        {lang === 'zh'
          ? 'Operational database 放喺「源頭」，因為 data 喺嗰度出世；佢哋同時係「應用」階段嘅 serving 層（睇 Reverse ETL）。BigQuery 橫跨 storage 同分析，所以出現兩次。虛線框唔係 Google 產品。'
          : 'Operational databases sit under Sources because data is born there; they are also the serving layer at the Applications stage (see Reverse ETL). BigQuery spans storage and analytics, so it appears twice. Dashed boxes are not Google products.'} {t(PRICE_NOTE)}
      </p>
    </div>
  );
}

/* ================================================================
   2. lakehouse-federation — what moves and what does not
================================================================ */

type Loc = 'gcs' | 's3' | 'azure';
type Eng = 'bigquery' | 'spark' | 'trino' | 'snowflake' | 'databricks';
type Mode = 'borderless' | 'omni';
type Cloud = 'gcp' | 'aws' | 'azure';

const CLOUD_NAME: Record<Cloud, string> = { gcp: 'Google Cloud', aws: 'AWS', azure: 'Azure' };
const LOCS: { value: Loc; label: string; cloud: Cloud }[] = [
  { value: 'gcs', label: 'Cloud Storage', cloud: 'gcp' },
  { value: 's3', label: 'Amazon S3', cloud: 'aws' },
  { value: 'azure', label: 'Azure (ADLS)', cloud: 'azure' },
];
const ENGS: { value: Eng; label: string }[] = [
  { value: 'bigquery', label: 'BigQuery' },
  { value: 'spark', label: 'Spark' },
  { value: 'trino', label: 'Trino' },
  { value: 'snowflake', label: 'Snowflake' },
  { value: 'databricks', label: 'Databricks' },
];

interface Verdict {
  engineCloud: Cloud;
  cross: 'none' | 'bytes' | 'results';
  catalog: 'runtime' | 'federated' | 'remote';
  meta: B; rest: B; query: B; egress: B; status: B;
}

function verdict(loc: Loc, eng: Eng, mode: Mode): Verdict {
  const dataCloud = LOCS.find((l) => l.value === loc)!.cloud;
  const google = eng === 'bigquery' || eng === 'spark';
  const rest: B = { zh: `Data file 留喺 ${LOCS.find((l) => l.value === loc)!.label}，冇 replication。`, en: `Data files stay in ${LOCS.find((l) => l.value === loc)!.label}. Nothing is copied.` };

  if (loc === 'gcs') {
    const third = eng === 'snowflake' || eng === 'databricks';
    return {
      engineCloud: 'gcp', cross: 'none', catalog: 'runtime', rest,
      meta: third
        ? { zh: 'Engine 向 Lakehouse runtime catalog 嘅 Iceberg REST endpoint 攞表定義。研究文件列明嘅 engine 係 BigQuery、Spark、Flink、Trino、Hive；Snowflake／Databricks 理論上識 Iceberg REST 就接得，但要逐個版本驗證。', en: 'The engine asks the Lakehouse runtime catalog’s Iceberg REST endpoint for the table definition. The documented engines are BigQuery, Spark, Flink, Trino and Hive; Snowflake or Databricks can connect in principle because they speak Iceberg REST, but verify it per release.' }
        : { zh: 'Engine 向 Lakehouse runtime catalog 攞表定義（Iceberg REST endpoint）。一份定義，BigQuery、Spark、Flink、Trino、Hive 共用。', en: 'The engine asks the Lakehouse runtime catalog (Iceberg REST endpoint) for the table definition. One definition is shared by BigQuery, Spark, Flink, Trino and Hive.' },
      query: { zh: 'Engine 喺 Google Cloud 入面直接讀 Cloud Storage 嘅 Parquet 檔。冇嘢 cross-cloud。', en: 'The engine reads the Parquet files from Cloud Storage inside Google Cloud. Nothing crosses a cloud boundary.' },
      egress: { zh: '冇 cross-cloud egress（假設 engine 同 bucket 喺同一個 region）。如果你將 engine 放喺 AWS／Azure 嚟讀呢個 bucket，Google 嘅 network egress 就會出現。', en: 'No cross-cloud egress, assuming engine and bucket share a region. Run the engine in AWS or Azure against this bucket and Google network egress appears.' },
      status: third
        ? { zh: '推斷：第三方 engine 讀 Google catalog 唔喺已驗證嘅 engine 名單。', en: 'Inference: third-party engines reading Google’s catalog are not on the verified engine list.' }
        : { zh: 'Managed Iceberg 表 GA（2026-04）；Iceberg V2 GA、V3 preview；Iceberg 表嘅行／列級保安 GA（2026-11-18）。', en: 'Managed Iceberg tables GA (2026-04); Iceberg V2 GA, V3 preview; row and column security on Iceberg tables GA (2026-11-18).' },
    };
  }

  if (!google) {
    const cat = eng === 'snowflake' ? 'Snowflake Horizon' : eng === 'databricks' ? 'Unity Catalog' : loc === 's3' ? 'AWS Glue' : 'Unity Catalog / Horizon';
    return {
      engineCloud: dataCloud, cross: 'none', catalog: 'remote', rest,
      meta: { zh: `表定義喺 ${cat}。呢個 engine 喺自己主場運行，Google 唔喺條路上面。`, en: `The table definition is in ${cat}. This engine runs at home; Google is not in the path.` },
      query: { zh: `Engine 喺 ${CLOUD_NAME[dataCloud]} 入面讀 file。冇嘢 cross-cloud。`, en: `The engine reads the files inside ${CLOUD_NAME[dataCloud]}. Nothing crosses a cloud boundary.` },
      egress: { zh: '冇。重點係：同一批表，BigQuery 可以經 catalog federation 同時讀到，唔使搬（切去 BigQuery 睇）。', en: 'None. The point: BigQuery can read these same tables at the same time through catalog federation, without moving them (switch to BigQuery to see).' },
      status: { zh: '呢個就係「留喺 Snowflake／Databricks 再 federate」嘅起點。', en: 'This is the starting point of “stay on Snowflake or Databricks and federate”.' },
    };
  }

  if (eng === 'bigquery' && mode === 'omni') {
    return {
      engineCloud: dataCloud, cross: 'results', catalog: 'federated', rest,
      meta: { zh: 'BigQuery 控制面喺 Google Cloud；表以 external table 形式登記。', en: 'The BigQuery control plane stays in Google Cloud; the tables are registered as external tables.' },
      query: { zh: `BigQuery Omni：BigQuery 嘅 data 面喺 ${CLOUD_NAME[dataCloud]} 入面運行，喺 data 隔籬 scan。只有 query 結果 cross-cloud 返嚟。`, en: `BigQuery Omni: the BigQuery data plane runs inside ${CLOUD_NAME[dataCloud]} and scans next to the data. Only query results cross back.` },
      egress: { zh: '只有結果先有傳輸費（cross-cloud join 每次傳輸上限 60 GB）。Omni on-demand $9.125/TiB（AWS us-east-1），貴過本土嘅 $6.25；冇 DML，冇 BigQuery ML。', en: 'Transfer cost applies to results only (cross-cloud joins are capped at 60 GB per transfer). Omni on-demand is $9.125/TiB (AWS us-east-1) against $6.25 at home; no DML, no BigQuery ML.' },
      status: loc === 's3'
        ? { zh: 'GA；AWS 有 6 個 region。Omni 係另一套機制，唔屬於 borderless Lakehouse。', en: 'GA; six AWS regions. Omni is a separate mechanism, not part of borderless Lakehouse.' }
        : { zh: 'GA；Azure 只有 East US 2。Omni 係另一套機制，唔屬於 borderless Lakehouse。', en: 'GA; Azure East US 2 only. Omni is a separate mechanism, not part of borderless Lakehouse.' },
    };
  }

  // borderless: Google engine, data in another cloud
  if (loc === 's3') {
    return {
      engineCloud: 'gcp', cross: 'bytes', catalog: 'federated', rest,
      meta: { zh: 'Catalog federation：Lakehouse runtime catalog 向 AWS Glue／Unity Catalog／Snowflake Horizon 攞 metadata。zero-copy，表仍然由對方 catalog 擁有。', en: 'Catalog federation: the Lakehouse runtime catalog fetches metadata from AWS Glue, Unity Catalog or Snowflake Horizon. Zero copy; the other catalog still owns the table.' },
      query: { zh: '計算喺 Google Cloud。query 要用嘅 bytes 由 S3 經 Partner Cross-Cloud Interconnect 過嚟；cross-cloud caching 令重複讀取唔使再 cross-cloud。', en: 'Compute is in Google Cloud. The bytes a query needs travel from S3 over Partner Cross-Cloud Interconnect; cross-cloud caching keeps repeat reads from crossing again.' },
      egress: { zh: '呢度就係 egress 出現嘅位。Interconnect 係定額收費（1G–100G），冇按量 egress，但每小時 interconnect 費照計。冇 interconnect 就係 AWS 標準 data transfer out，掃得多就貴。', en: 'This is where egress would appear. The interconnect is flat-rate (1G–100G) with no variable egress, though the hourly interconnect fee still applies. Without it you pay standard AWS data transfer out, which grows with every scan.' },
      status: { zh: 'Remote catalog（Unity、Glue、Horizon、Workday）同 cross-cloud caching：GA（2026-11-02）。', en: 'Remote catalogs (Unity, Glue, Horizon, Workday) and cross-cloud caching: GA (2026-11-02).' },
    };
  }
  return {
    engineCloud: 'gcp', cross: 'bytes', catalog: 'federated', rest,
    meta: { zh: 'Catalog federation：經 Unity Catalog 或 Snowflake Horizon 攞 metadata（如果嗰個 catalog 管住 Azure 上面嘅表）。', en: 'Catalog federation: metadata comes through Unity Catalog or Snowflake Horizon, if that catalog governs the tables on Azure.' },
    query: { zh: '計算喺 Google Cloud，bytes 要由 Azure 過嚟。', en: 'Compute is in Google Cloud, so the bytes have to come over from Azure.' },
    egress: { zh: '研究時只見到 AWS 有定額嘅 Partner Cross-Cloud Interconnect。Azure 要當係標準 egress 計，或者改用 BigQuery Omni（切換上面嘅模式）。報價前要再查。', en: 'At research time the flat-rate Partner Cross-Cloud Interconnect was documented for AWS only. For Azure, budget for standard egress or use BigQuery Omni (switch the mode above). Re-check before quoting.' },
    status: { zh: '未驗證 Azure 嘅 interconnect；唔好當 GA 咁講。', en: 'An Azure interconnect is not verified; do not present it as GA.' },
  };
}

function LakehouseFederation() {
  const lang = useLang();
  const t = (b: B) => b[lang];
  const [loc, setLoc] = useState<Loc>('s3');
  const [eng, setEng] = useState<Eng>('bigquery');
  const [mode, setMode] = useState<Mode>('borderless');
  const v = useMemo(() => verdict(loc, eng, mode), [loc, eng, mode]);
  const canOmni = eng === 'bigquery' && loc !== 'gcs';

  // SVG geometry
  const W = 720; const EW = 124; const EX = (i: number) => 14 + i * (EW + 18);
  const ei = ENGS.findIndex((e) => e.value === eng);
  const li = LOCS.findIndex((l) => l.value === loc);
  const SX = (i: number) => 60 + i * 220; const SW = 160;
  const ex = EX(ei) + EW / 2; const sx = SX(li) + SW / 2;
  const useRuntime = v.catalog !== 'remote';
  const useRemote = v.catalog !== 'runtime';
  const lineCol = v.cross === 'none' ? 'var(--color-ok)' : 'var(--color-warn)';
  const box = (on: boolean) => ({ fill: on ? 'var(--color-brandsoft)' : 'var(--color-canvas)', stroke: on ? 'var(--color-brand)' : 'var(--color-rule)' });

  return (
    <div className="rounded-xl border border-rule bg-panel p-3.5 sm:p-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <Eyebrow>{lang === 'zh' ? 'Data 放喺邊' : 'Where the data lives'}</Eyebrow>
          <Segmented size="sm" className="mt-1.5" value={loc} onChange={setLoc} options={LOCS.map((l) => ({ value: l.value, label: l.label }))} />
        </div>
        <div>
          <Eyebrow>{lang === 'zh' ? '邊個 engine 嚟查' : 'Which engine queries it'}</Eyebrow>
          <Segmented size="sm" className="mt-1.5" value={eng} onChange={setEng} options={ENGS} />
        </div>
      </div>
      {canOmni && (
        <div className="mt-3">
          <Eyebrow>{lang === 'zh' ? 'BigQuery 嘅計算喺邊度行' : 'Where BigQuery compute runs'}</Eyebrow>
          <Segmented size="sm" className="mt-1.5" value={mode} onChange={setMode} options={[
            { value: 'borderless', label: lang === 'zh' ? 'Google Cloud（borderless Lakehouse）' : 'Google Cloud (borderless Lakehouse)' },
            { value: 'omni', label: lang === 'zh' ? `${CLOUD_NAME[LOCS[li].cloud]} 入面（BigQuery Omni）` : `Inside ${CLOUD_NAME[LOCS[li].cloud]} (BigQuery Omni)` },
          ]} />
        </div>
      )}

      <div className="mt-3 overflow-x-auto rounded-lg border border-rule2 bg-canvas">
        <svg viewBox={`0 0 ${W} 318`} style={{ minWidth: 640, width: '100%' }} role="img"
          aria-label={lang === 'zh' ? 'Engine、catalog 同 storage 之間嘅路徑' : 'Paths between engines, catalogs and storage'}>
          <text x={14} y={16} fontSize={10.5} fill="var(--color-fg3)">{lang === 'zh' ? 'Engine （計算）' : 'Engines (compute)'}</text>
          {ENGS.map((e, i) => (
            <g key={e.value}>
              <rect x={EX(i)} y={24} width={EW} height={44} rx={8} {...box(i === ei)} strokeWidth={i === ei ? 1.6 : 1} />
              <text x={EX(i) + EW / 2} y={i === ei ? 43 : 50} textAnchor="middle" fontSize={12.5} fontWeight={600} fill="var(--color-fg)">{e.label}</text>
              {i === ei && <text x={EX(i) + EW / 2} y={59} textAnchor="middle" fontSize={10} fill="var(--color-fg3)">{lang === 'zh' ? '行喺 ' : 'runs in '}{CLOUD_NAME[v.engineCloud]}</text>}
            </g>
          ))}

          <text x={14} y={112} fontSize={10.5} fill="var(--color-fg3)">{lang === 'zh' ? 'Catalog（只有 metadata）' : 'Catalogs (metadata only)'}</text>
          <rect x={60} y={120} width={270} height={48} rx={8} {...box(useRuntime)} strokeWidth={useRuntime ? 1.6 : 1} />
          <text x={195} y={140} textAnchor="middle" fontSize={12.5} fontWeight={600} fill="var(--color-fg)">Lakehouse runtime catalog</text>
          <text x={195} y={156} textAnchor="middle" fontSize={10} fill="var(--color-fg3)">Iceberg REST endpoint · Google Cloud</text>
          <rect x={400} y={120} width={270} height={48} rx={8} {...box(useRemote)} strokeWidth={useRemote ? 1.6 : 1} />
          <text x={535} y={140} textAnchor="middle" fontSize={12.5} fontWeight={600} fill="var(--color-fg)">{lang === 'zh' ? '遠端 catalog' : 'Remote catalogs'}</text>
          <text x={535} y={156} textAnchor="middle" fontSize={10} fill="var(--color-fg3)">AWS Glue · Unity Catalog · Snowflake Horizon</text>
          {v.catalog === 'federated' && (
            <g>
              <line x1={330} y1={144} x2={400} y2={144} stroke="var(--color-k-gov)" strokeWidth={1.6} strokeDasharray="4 4" />
              <text x={365} y={136} textAnchor="middle" fontSize={9.5} fill="var(--color-fg3)">federation</text>
            </g>
          )}
          {/* engine → catalog (metadata) */}
          <line x1={ex} y1={68} x2={useRuntime ? 195 : 535} y2={120} stroke="var(--color-k-gov)" strokeWidth={1.4} strokeDasharray="4 4" />

          <text x={14} y={226} fontSize={10.5} fill="var(--color-fg3)">{lang === 'zh' ? 'Storage （Iceberg 表嘅 Parquet 檔）' : 'Storage (Parquet files of the Iceberg tables)'}</text>
          {LOCS.map((l, i) => (
            <g key={l.value}>
              <rect x={SX(i)} y={236} width={SW} height={46} rx={8} {...box(i === li)} strokeWidth={i === li ? 1.6 : 1} />
              <text x={SX(i) + SW / 2} y={256} textAnchor="middle" fontSize={12.5} fontWeight={600} fill="var(--color-fg)">{l.label}</text>
              <text x={SX(i) + SW / 2} y={272} textAnchor="middle" fontSize={10} fill="var(--color-fg3)">{CLOUD_NAME[l.cloud]}</text>
            </g>
          ))}
          {/* storage → engine (data bytes) */}
          <path d={`M ${sx + 56} 236 C ${sx + 56} 190, ${ex + 44} 120, ${ex + 44} 68`} fill="none" stroke={lineCol} strokeWidth={2.2} className="gc-flowing" />
          <text x={W - 14} y={206} textAnchor="end" fontSize={10.5} fontWeight={600} fill="var(--color-fg2)">
            {v.cross === 'none' ? (lang === 'zh' ? 'Data bytes：冇 cross-cloud' : 'Data bytes: stay in one cloud')
              : v.cross === 'bytes' ? (lang === 'zh' ? 'Data bytes：cross-cloud （interconnect＋cache）' : 'Data bytes: cross clouds (interconnect + cache)')
              : (lang === 'zh' ? '只有 query 結果 cross-cloud' : 'Only query results cross clouds')}
          </text>
          <g fontSize={10} fill="var(--color-fg3)">
            <line x1={14} y1={302} x2={40} y2={302} stroke="var(--color-k-gov)" strokeWidth={1.4} strokeDasharray="4 4" />
            <text x={46} y={305}>{lang === 'zh' ? 'metadata request' : 'metadata request'}</text>
            <line x1={170} y1={302} x2={196} y2={302} stroke="var(--color-ok)" strokeWidth={2.2} />
            <text x={202} y={305}>{lang === 'zh' ? 'Data 讀取，同一個雲' : 'data read, same cloud'}</text>
            <line x1={350} y1={302} x2={376} y2={302} stroke="var(--color-warn)" strokeWidth={2.2} />
            <text x={382} y={305}>{lang === 'zh' ? '有嘢 cross-cloud：留意成本' : 'something crosses clouds: watch cost'}</text>
          </g>
        </svg>
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {([
          [lang === 'zh' ? '表嘅 metadata' : 'Table metadata', v.meta],
          [lang === 'zh' ? '靜態 data （唔郁嘅嘢）' : 'Data at rest (what does not move)', v.rest],
          [lang === 'zh' ? 'Query 時（郁嘅嘢）' : 'At query time (what moves)', v.query],
          [lang === 'zh' ? 'Egress 成本喺邊度出現' : 'Where egress cost appears', v.egress],
        ] as [string, B][]).map(([k, b]) => (
          <div key={k} className="rounded-lg border border-rule2 bg-canvas px-3 py-2.5">
            <Eyebrow>{k}</Eyebrow>
            <div className="mt-1 text-[13px] leading-[1.6] text-fg2">{t(b)}</div>
          </div>
        ))}
      </div>
      <div className={cx('mt-2 rounded-lg px-3 py-2 text-[12.5px] leading-[1.55] text-fg2', v.cross === 'none' ? 'bg-oksoft' : 'bg-warnsoft')}>
        <span className="font-semibold text-fg">{lang === 'zh' ? '狀態：' : 'Status: '}</span>{t(v.status)}
      </div>
      <p className="mt-2 text-[11.5px] leading-[1.5] text-fg3">
        {lang === 'zh'
          ? '規則：只有當 engine 所在嘅雲 ≠ data 所在嘅雲，bytes 先會 cross-cloud。Trino、Snowflake、Databricks 喺呢度假設行喺 data 所在嘅雲（示意假設）。GA／preview 狀態係 2026-12-12 嘅研究結果，報價前要睇返 release notes。'
          : 'Rule: bytes cross a cloud boundary only when the engine’s cloud differs from the data’s cloud. Trino, Snowflake and Databricks are assumed here to run in the cloud that holds the data (an illustrative assumption). GA and preview status is as researched on 2026-12-12; check the release notes before quoting.'}
      </p>
    </div>
  );
}

/* ================================================================
   3. semantic-layer — one question, three askers
================================================================ */

interface Order { id: string; status: 'completed' | 'refunded' | 'cancelled'; gross: number; tax: number }
const ORDERS: Order[] = [
  { id: 'A-101', status: 'completed', gross: 1200, tax: 100 },
  { id: 'A-102', status: 'completed', gross: 860, tax: 72 },
  { id: 'A-103', status: 'refunded', gross: 540, tax: 45 },
  { id: 'A-104', status: 'cancelled', gross: 990, tax: 82 },
  { id: 'A-105', status: 'completed', gross: 2310, tax: 192 },
  { id: 'A-106', status: 'refunded', gross: 300, tax: 25 },
  { id: 'A-107', status: 'completed', gross: 1475, tax: 123 },
  { id: 'A-108', status: 'cancelled', gross: 615, tax: 51 },
];
const sum = (rows: Order[], f: (o: Order) => number) => rows.reduce((a, o) => a + f(o), 0);

const ASKERS: { key: string; who: B; sql: string; calc: (r: Order[]) => number; why: B }[] = [
  { key: 'llm', who: { zh: 'AI agent 直接寫 SQL', en: 'AI agent writing raw SQL' },
    sql: 'SELECT SUM(gross) FROM orders',
    calc: (r) => sum(r, (o) => o.gross),
    why: { zh: '個 column 叫 gross，model 就加晒佢。佢冇辦法知道 cancelled 單唔算數。', en: 'The column is called gross, so the model sums it. It has no way to know cancelled orders do not count.' } },
  { key: 'mkt', who: { zh: 'Marketing 嘅 dashboard', en: 'Marketing dashboard' },
    sql: "SELECT SUM(gross) FROM orders\nWHERE status <> 'cancelled'",
    calc: (r) => sum(r.filter((o) => o.status !== 'cancelled'), (o) => o.gross),
    why: { zh: '剔走 cancelled，但退款單同稅仍然計入。', en: 'Cancelled orders are removed, but refunded orders and tax are still counted.' } },
  { key: 'fin', who: { zh: 'Finance 嘅 report', en: 'Finance report' },
    sql: "SELECT SUM(gross - tax) FROM orders\nWHERE status = 'completed'",
    calc: (r) => sum(r.filter((o) => o.status === 'completed'), (o) => o.gross - o.tax),
    why: { zh: '只計完成嘅單，扣稅。呢個先係公司認可嘅 net revenue。', en: 'Completed orders only, net of tax. This is the net revenue the company actually recognises.' } },
];

function SemanticLayer() {
  const lang = useLang();
  const t = (b: B) => b[lang];
  const [layer, setLayer] = useState<'off' | 'on'>('off');
  const governed = ASKERS[2];
  const usd = (n: number) => '$' + n.toLocaleString('en-US');
  const truth = governed.calc(ORDERS);

  return (
    <div className="rounded-xl border border-rule bg-panel p-3.5 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Segmented size="sm" value={layer} onChange={setLayer} options={[
          { value: 'off', label: lang === 'zh' ? '冇 semantic layer' : 'No semantic layer' },
          { value: 'on', label: lang === 'zh' ? '有 LookML measure' : 'With a LookML measure' },
        ]} />
        <SimBadge>{lang === 'zh' ? '示意 data · 8 張訂單' : 'Illustrative data · 8 orders'}</SimBadge>
      </div>
      <p className="mt-2.5 text-[13.5px] leading-[1.6] text-fg2">
        {lang === 'zh' ? '三個人問同一條問題：「上個月 revenue 幾多？」' : 'Three askers, one question: “What was revenue last month?”'}
      </p>

      <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
        {ASKERS.map((a) => {
          const use = layer === 'on' ? governed : a;
          const val = use.calc(ORDERS);
          const off = val - truth;
          return (
            <div key={a.key} className="rounded-lg border border-rule2 bg-canvas p-3">
              <div className="text-[12.5px] font-semibold text-fg">{t(a.who)}</div>
              <pre className="gc-mono mt-2 min-h-[52px] overflow-x-auto rounded-md bg-well px-2 py-1.5 text-[11px] leading-[1.5] whitespace-pre-wrap text-fg2">
                {layer === 'on' ? 'measure: net_revenue\n→ ' + governed.sql.replace('\n', ' ') : a.sql}
              </pre>
              <div className="mt-2">
                <Stat label={lang === 'zh' ? '答案' : 'Answer'} value={usd(val)} tone={off === 0 ? 'ok' : 'bad'}
                  sub={off === 0 ? (lang === 'zh' ? '同 Finance 一致' : 'Matches Finance') : (lang === 'zh' ? `多報 ${usd(off)}` : `Overstated by ${usd(off)}`)} />
              </div>
              <p className="mt-2 text-[12px] leading-[1.55] text-fg3">{layer === 'on' ? (lang === 'zh' ? '問題經 semantic layer 解析：join、filter、permission 都由 model 定義帶入。' : 'The question resolves through the semantic layer: joins, filters and permissions come from the model definition.') : t(a.why)}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-3 overflow-x-auto rounded-lg border border-rule2 bg-canvas">
        <table className="w-full min-w-[420px] text-left text-[12px]">
          <thead className="text-fg3"><tr>
            {['order', 'status', 'gross', 'tax'].map((h) => <th key={h} className="px-3 py-1.5 font-medium">{h}</th>)}
          </tr></thead>
          <tbody className="gc-num text-fg2">
            {ORDERS.map((o) => (
              <tr key={o.id} className="border-t border-rule2">
                <td className="px-3 py-1">{o.id}</td><td className="px-3 py-1">{o.status}</td>
                <td className="px-3 py-1">{usd(o.gross)}</td><td className="px-3 py-1">{usd(o.tax)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-[11.5px] leading-[1.5] text-fg3">
        {lang === 'zh'
          ? '公式：net revenue = Σ(gross − tax)，只計 status = completed。三個數都係由上面 張 table 即場計出嚟。Semantic layer 唔會令 model 變聰明；佢係將「revenue 點計」由 model 嘅猜測變成一個有人負責嘅定義。'
          : 'Formula: net revenue = Σ(gross − tax) over status = completed. All three numbers are computed live from the table above. A semantic layer does not make the model smarter; it turns “how revenue is calculated” from a guess into a definition somebody owns.'}
      </p>
    </div>
  );
}

/** Widgets addressed from content as 'products/<key>'. */
export const widgets: Record<string, ComponentType<any>> = {
  ecosystem: Ecosystem,
  'lakehouse-federation': LakehouseFederation,
  'semantic-layer': SemanticLayer,
};
