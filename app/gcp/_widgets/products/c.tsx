'use client';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { ComponentType } from 'react';
import { Check, Eye, Minus, Pause, Play, RotateCcw, ShieldAlert, ShieldCheck, StepForward, X } from 'lucide-react';
import type { FlowDiagram, Kind } from '@/lib/gcp/types';
import { useLang } from '@/lib/gcp/store';
import { Button, cx, Eyebrow, fmt, Panel, Segmented, SimBadge, Slider, Stat } from '../../_components/ui';
import { FlowView, KIND_VAR } from '../../_components/Flow';
import { Lines, SERIES } from '../../_components/charts';

type B = { zh: string; en: string };
const tb = (v: string | B, lang: 'zh' | 'en') => (typeof v === 'string' ? v : v[lang]);
/** Plain text with `code` spans. */
function Tk({ t }: { t: string }) {
  return <>{t.split('`').map((x, i) => (i % 2 ? <code key={i} className="gc-mono rounded bg-well px-1 text-[0.92em]">{x}</code> : x))}</>;
}

/* ================================================================
   1. pipeline-builder — source × freshness × team → recommended pipeline
================================================================ */

type Src = 'db' | 'events' | 'files' | 'saas';
type Fresh = 'daily' | 'hourly' | 'seconds';
type Team = 'sql' | 'spark' | 'beam' | 'none';

interface Stage {
  id: string;
  role: B;
  product: string | B;
  sub?: string | B;
  kind: Kind;
  why: B;
  rejected: { name: string | B; why: B };
  unit: B;
  /** bills around the clock even when idle */
  alwaysOn?: boolean;
  /** what the team has to write and maintain */
  code: 'none' | 'sql' | 'python';
}

const SRC_LABEL: Record<Src, B> = {
  db: { zh: 'Operational database', en: 'Operational DB' },
  events: { zh: 'Event 流', en: 'Event stream' },
  files: { zh: 'File', en: 'Files' },
  saas: { zh: 'SaaS API', en: 'SaaS API' },
};
const FRESH_LABEL: Record<Fresh, B> = {
  daily: { zh: '每日', en: 'Daily' },
  hourly: { zh: '每小時', en: 'Hourly' },
  seconds: { zh: '秒級', en: 'Seconds' },
};
const TEAM_LABEL: Record<Team, B> = {
  sql: { zh: 'SQL analyst', en: 'SQL analysts' },
  spark: { zh: 'Spark 工程師', en: 'Spark engineers' },
  beam: { zh: 'Beam／Java 工程師', en: 'Beam / Java engineers' },
  none: { zh: '冇 data engineer', en: 'No data engineers' },
};

function buildPipeline(src: Src, fresh: Fresh, team: Team): { stages: Stage[]; warn?: B } {
  const stages: Stage[] = [];
  let warn: B | undefined;
  let multiEngineBatch = false;

  /* ---- ingest (+ optional processing) ---- */
  if (src === 'db') {
    if (fresh === 'daily') {
      stages.push({
        id: 'ingest', role: { zh: 'Ingestion', en: 'Ingest' }, product: 'Batch load job', sub: { zh: '匯出 → Cloud Storage → load', en: 'export → Cloud Storage → load' }, kind: 'ingest', code: 'sql',
        why: { zh: '每日一次已經夠：源頭 scheduling 匯出（Cloud Scheduler 已經夠用），再用 BigQuery load job 載入；load job 用共享 slot 池係免費。', en: 'Once a day is enough: the source exports on a schedule (Cloud Scheduler is plenty) and a BigQuery load job loads it, free on the shared slot pool.' },
        rejected: { name: 'Datastream', why: { zh: 'CDC 由 $2.00/GiB 起，係為冇人要求嘅新鮮度俾錢。但如果要捕捉 delete，或者源頭頂唔順每晚大 query，就應該改用佢。', en: 'CDC starts at $2.00 per GiB, paying for freshness nobody asked for. Switch to it if deletes must be captured or the source cannot take a heavy nightly query.' } },
        unit: { zh: '免費（共享池）+ Cloud Storage', en: 'Free (shared pool) + Cloud Storage' },
      });
    } else {
      stages.push({
        id: 'ingest', role: { zh: 'Ingestion', en: 'Ingest' }, product: 'Datastream', sub: { zh: 'CDC：讀 database log', en: 'CDC: reads the database log' }, kind: 'ingest', code: 'none', alwaysOn: true,
        why: { zh: 'Serverless CDC：讀 transaction log，insert／update／delete 全部跟到，直接合併入 BigQuery，唔使寫 code。', en: 'Serverless CDC: reads the transaction log, follows inserts, updates and deletes, and merges straight into BigQuery with no code.' },
        rejected: fresh === 'hourly'
          ? { name: { zh: '每小時 batch 抽取', en: 'Hourly batch extract' }, why: { zh: '每日 24 次大 query 打落生產庫，而且 `updated_at` query 見唔到被刪除嘅行。', en: 'Twenty-four heavy queries a day against production, and an `updated_at` query never sees deleted rows.' } }
          : { name: 'Debezium + Kafka + Dataflow', why: { zh: 'Latency 可以再低啲，但要營運三至四個組件同寫入程式。', en: 'Latency can be a little lower, but you operate three or four components and write the sink.' } },
        unit: { zh: '每 GiB 處理量（$2.00 起，分級遞減）', en: 'Per GiB processed (from $2.00, tiered down)' },
      });
      if (fresh === 'seconds') warn = { zh: 'Datastream 係近乎 real-time （秒至分鐘級），唔係毫秒級。如果應用要即刻對每筆 transaction 作出反應，應該由應用自己發 event 去 Pub/Sub，而唔係等 CDC。', en: 'Datastream is near real time (seconds to minutes), not milliseconds. If an application must react to each transaction immediately, have the application publish events to Pub/Sub instead of waiting for CDC.' };
    }
  }

  if (src === 'events' || (src === 'saas' && fresh === 'seconds')) {
    stages.push({
      id: 'ingest', role: { zh: 'Ingestion', en: 'Ingest' }, product: 'Pub/Sub', sub: src === 'saas' ? { zh: '接 SaaS webhook', en: 'receives SaaS webhooks' } : { zh: 'Event 匯流排', en: 'event bus' }, kind: 'ingest', code: 'none',
      why: src === 'saas'
        ? { zh: '大部分 SaaS API 有 rate limit，輪詢做唔到秒級；唯一實際嘅路係 SaaS 推 webhook，用 Pub/Sub 接住。', en: 'Most SaaS APIs are rate-limited, so polling cannot reach seconds. The only practical route is SaaS webhooks received by Pub/Sub.' }
        : { zh: '緩衝尖峰、解耦生產者同消費者；之後加第二個消費者唔使改應用。', en: 'Absorbs bursts and decouples producers from consumers; a second consumer later needs no application change.' },
      rejected: { name: 'Managed Service for Apache Kafka', why: { zh: '只有應用已經用 Kafka API 先值得：你要規劃 partition 同 cluster 大細。', en: 'Worth it only if applications already speak the Kafka API: you plan partitions and cluster size.' } },
      unit: { zh: '每 TiB throughput（$40）', en: 'Per TiB of throughput ($40)' },
    });
    if (src === 'saas') warn = { zh: '先確認個 SaaS 有冇 webhook 或者 event streaming；冇嘅話，秒級係做唔到，要同業務傾返每小時。', en: 'First confirm the SaaS offers webhooks or event streaming. If not, seconds is not achievable and the business must settle for hourly.' };

    if (fresh === 'seconds' && team === 'beam') {
      stages.push({
        id: 'process', role: { zh: '處理', en: 'Process' }, product: 'Dataflow', sub: { zh: 'Streaming · Apache Beam', en: 'streaming · Apache Beam' }, kind: 'transform', code: 'python', alwaysOn: true,
        why: { zh: '團隊寫得 Beam，就可以喺落地前做視窗、dedup、enrich，同時寫 BigQuery 同其他目的地；pipeline 內預設 exactly-once。', en: 'The team can write Beam, so windows, deduplication and enrichment happen before landing, with several sinks at once and exactly-once inside the pipeline by default.' },
        rejected: { name: 'Pub/Sub BigQuery subscription', why: { zh: '最簡單，但落地之前乜都做唔到。如果其實唔使落地前 transformation，就應該用佢，慳返 24×7 嘅 worker。', en: 'Simplest, but nothing can happen before landing. If you do not actually need pre-landing transformation, use it and save the 24×7 workers.' } },
        unit: { zh: 'vCPU-小時（streaming $0.069）+ memory + Streaming Engine', en: 'vCPU-hours (streaming $0.069) + memory + Streaming Engine' },
      });
    } else if (fresh === 'seconds' && team === 'spark') {
      stages.push({
        id: 'process', role: { zh: '處理', en: 'Process' }, product: 'Managed Spark', sub: { zh: 'Structured Streaming', en: 'Structured Streaming' }, kind: 'transform', code: 'python', alwaysOn: true,
        why: { zh: '揀佢嘅理由係技能：團隊已經識 Spark，Structured Streaming 做到秒級，唔使學新框架。', en: 'Chosen for skills: the team already knows Spark, Structured Streaming reaches seconds, and there is no new framework to learn.' },
        rejected: { name: 'Dataflow', why: { zh: 'Google 嘅新 streaming 預設選擇，自動 scaling 更省心，但團隊要由頭學 Beam。', en: 'Google’s default for new streaming with easier autoscaling, but the team would learn Beam from scratch.' } },
        unit: { zh: 'DCU-小時（$0.06／$0.089）或 VM + $0.010/vCPU-小時', en: 'DCU-hours ($0.06 / $0.089) or VMs + $0.010 per vCPU-hour' },
      });
    } else if (fresh === 'seconds' && team === 'sql') {
      stages.push({
        id: 'process', role: { zh: '處理', en: 'Process' }, product: 'BQ continuous query', sub: { zh: '+ BigQuery subscription', en: '+ BigQuery subscription' }, kind: 'transform', code: 'sql', alwaysOn: true,
        why: { zh: 'BigQuery subscription 將 event 直接落表；continuous query 用 SQL 持續處理同輸出。成條線只有 SQL。要 Enterprise 或 Enterprise Plus reservation。', en: 'A BigQuery subscription lands events straight in a table; a continuous query processes and emits them in SQL. The whole path is SQL. Needs an Enterprise or Enterprise Plus reservation.' },
        rejected: { name: 'Dataflow', why: { zh: '要 Java／Python 工程師維護。不過 continuous query 嘅 join 同 windowing 仲係 Preview；邏輯複雜就要請人寫 Dataflow。', en: 'Needs Java or Python engineers to maintain. But joins and windowing in continuous queries are still Preview; complex logic means hiring for Dataflow.' } },
        unit: { zh: 'Slot-小時（Enterprise $0.06）+ $50/TiB subscription', en: 'Slot-hours (Enterprise $0.06) + $50 per TiB subscription' },
      });
    } else {
      stages.push({
        id: 'process', role: { zh: '落地', en: 'Land' }, product: 'BigQuery subscription', sub: { zh: '唔使 pipeline code', en: 'no pipeline code' }, kind: 'ingest', code: 'none',
        why: fresh === 'seconds'
          ? { zh: '冇人維護 pipeline code，所以唔寫：event 原樣、近乎 real-time 落表，之後用 SQL 處理。', en: 'Nobody can maintain pipeline code, so there is none: events land as-is in near real time and SQL does the rest.' }
          : { zh: '答案只需要每小時或者每日，所以 event 持續原樣落表，transformation 按 scheduling 用 SQL 做。', en: 'The answer is only needed hourly or daily, so events land continuously as-is and SQL transforms on a schedule.' },
        rejected: { name: 'Dataflow', why: fresh === 'seconds'
          ? { zh: '冇工程師維護 Beam code 同處理半夜嘅 pipeline 故障。', en: 'No engineers to maintain Beam code or handle a pipeline failure at night.' }
          : { zh: '為一個每小時先要嘅答案養住 24×7 嘅 streaming worker。', en: 'Keeping 24×7 streaming workers alive for an answer needed once an hour.' } },
        unit: { zh: '每 TiB（$50）', en: 'Per TiB ($50)' },
      });
    }
  }

  if (src === 'files') {
    stages.push({
      id: 'ingest', role: { zh: '落地', en: 'Land' }, product: 'Cloud Storage', sub: { zh: '原始 file 區', en: 'raw landing zone' }, kind: 'store', code: 'none',
      why: { zh: 'File 先原樣落 bucket：平、耐用，出錯可以重新載入。', en: 'Files land untouched in a bucket first: cheap, durable, and reloadable when something goes wrong.' },
      rejected: { name: { zh: '直接上載入 BigQuery', en: 'Upload straight into BigQuery' }, why: { zh: '冇咗原始 replica，重算同 audit 都做唔到。', en: 'No raw copy is kept, so reprocessing and audit become impossible.' } },
      unit: { zh: '每 GiB-月（Standard 約 $0.020）', en: 'Per GiB-month (Standard ≈ $0.020)' },
    });
    if (team === 'spark') {
      multiEngineBatch = true;
      stages.push({
        id: 'process', role: { zh: '處理', en: 'Process' }, product: 'Managed Spark', sub: { zh: 'serverless batch', en: 'serverless batch' }, kind: 'transform', code: 'python',
        why: { zh: '團隊識 Spark，可以處理 SQL 做唔到嘅解析（巢狀 log、unstructured file）；serverless 模式跑完即停。', en: 'The team knows Spark and can do parsing beyond SQL (nested logs, unstructured files); serverless mode stops charging when the job ends.' },
        rejected: { name: 'BigQuery load job', why: { zh: '免費兼更簡單。如果 file 已經係乾淨嘅 CSV／Parquet，應該用佢，唔好為咗有 Spark 而用 Spark。', en: 'Free and simpler. If the files are already clean CSV or Parquet, use it and do not run Spark for its own sake.' } },
        unit: { zh: 'DCU-小時（$0.06；最少 12 DCU）', en: 'DCU-hours ($0.06; 12 DCU minimum)' },
      });
    } else if (team === 'beam') {
      multiEngineBatch = true;
      stages.push({
        id: 'process', role: { zh: '處理', en: 'Process' }, product: 'Dataflow', sub: { zh: 'Batch · Apache Beam', en: 'batch · Apache Beam' }, kind: 'transform', code: 'python',
        why: { zh: '團隊識 Beam，可以喺入倉前解析同清洗；同一套 code 將來可以轉做 streaming。', en: 'The team knows Beam and can parse and clean before loading; the same code can become streaming later.' },
        rejected: { name: 'BigQuery load job', why: { zh: '免費兼更簡單。file 乾淨就應該用佢。', en: 'Free and simpler. Use it when the files are clean.' } },
        unit: { zh: 'vCPU-小時（batch $0.056；FlexRS $0.0336）', en: 'vCPU-hours (batch $0.056; FlexRS $0.0336)' },
      });
    } else {
      stages.push({
        id: 'process', role: { zh: '載入', en: 'Load' }, product: 'BigQuery load job', sub: 'Avro · CSV · JSON · ORC · Parquet', kind: 'ingest', code: 'sql',
        why: { zh: '`LOAD DATA` 一句 SQL，用共享 slot 池係免費；團隊唔使識任何處理 engine。', en: 'One `LOAD DATA` statement, free on the shared slot pool; the team needs no processing engine.' },
        rejected: { name: 'Managed Spark / Dataflow', why: { zh: '為 `LOAD DATA` 免費做到嘅嘢起 cluster，仲要搵人維護。', en: 'A cluster, and people to maintain it, for something `LOAD DATA` does for free.' } },
        unit: { zh: '免費（共享池）', en: 'Free (shared pool)' },
      });
    }
    if (fresh === 'seconds') warn = { zh: 'File 唔係連續到達，所以「秒級」無意義。最好做到嘅係 file 一到就觸發載入（分鐘級）。真係要秒級，就要改 data source：叫 upstream 改發 event。', en: 'Files do not arrive continuously, so seconds is meaningless here. The best achievable is a load triggered when each file arrives (minutes). Real seconds means changing the source: ask upstream to emit events.' };
  }

  if (src === 'saas' && fresh !== 'seconds') {
    if (fresh === 'daily') {
      stages.push({
        id: 'ingest', role: { zh: 'Ingestion', en: 'Ingest' }, product: 'Data Transfer Service', sub: { zh: 'BigQuery scheduling 載入', en: 'scheduled loads into BigQuery' }, kind: 'ingest', code: 'none',
        why: { zh: 'BigQuery 內置嘅 scheduling 載入，支援一批 SaaS 來源，唔使寫 code。', en: 'Scheduled loads built into BigQuery for a set of SaaS sources, with no code.' },
        rejected: { name: { zh: '自己寫 API 抽取程式', en: 'Custom API extraction code' }, why: { zh: '每次 SaaS 改 API、改 rate limit 你都要跟住改。長尾來源用 partner connector（例如 Fivetran）更實際。', en: 'Every API or rate-limit change at the SaaS becomes your maintenance. For long-tail sources a partner connector (Fivetran, for example) is more practical.' } },
        unit: { zh: '視乎來源；載入後俾 BigQuery storage 同 compute', en: 'Depends on the source; then BigQuery storage and compute' },
      });
    } else {
      stages.push({
        id: 'ingest', role: { zh: 'Ingestion', en: 'Ingest' }, product: 'Datastream / connector', sub: { zh: 'Salesforce 等；其餘用 partner', en: 'Salesforce etc.; partner for the rest' }, kind: 'ingest', code: 'none', alwaysOn: true,
        why: { zh: 'Datastream 支援 Salesforce（其他 SaaS 來源係 Preview）；清單以外嘅用 partner connector。', en: 'Datastream supports Salesforce (other SaaS sources are in Preview); anything off the list goes through a partner connector.' },
        rejected: { name: 'Data Transfer Service', why: { zh: 'Scheduling 載入為主，未必做到每小時；要逐個來源核實。', en: 'Built around scheduled loads and may not reach hourly; check source by source.' } },
        unit: { zh: '每 GiB（Datastream）或者 partner 牌費', en: 'Per GiB (Datastream) or a partner licence' },
      });
    }
  }
  /* ---- store ---- */
  stages.push({
    id: 'store', role: { zh: 'Storage', en: 'Store' }, product: 'BigQuery', sub: { zh: 'raw 層', en: 'raw layer' }, kind: 'analytics', code: 'none',
    why: { zh: '所有路徑嘅匯合點：原始 data 先落 raw 層，保留可以重算嘅底稿。', en: 'Where every path converges: raw data lands in a raw layer first, keeping a base you can recompute from.' },
    rejected: { name: { zh: '入倉前先 transformation （ETL）', en: 'Transform before loading (ETL)' }, why: { zh: '要另外一部 ETL 伺服器，而且原始 data 冇咗，邏輯改咗就冇得重算。', en: 'Needs a separate ETL server and discards the raw data, so a logic change cannot be recomputed.' } },
    unit: { zh: 'Storage 每 GiB-月 + query 每 TiB 或 slot-小時', en: 'Storage per GiB-month + queries per TiB or slot-hour' },
  });

  /* ---- transform ---- */
  if (team === 'none') {
    stages.push({
      id: 'transform', role: { zh: 'Transformation', en: 'Transform' }, product: 'BigQuery pipelines', sub: { zh: '控制台 · 底層係 Dataform', en: 'console · Dataform underneath' }, kind: 'transform', code: 'sql',
      why: { zh: '喺控制台用圖形方式串起 SQL 同 data preparation 再 scheduling，唔使 Git 同 CI/CD。', en: 'Chain SQL and data preparations visually in the console and schedule them, with no Git or CI/CD.' },
      rejected: { name: { zh: 'Dataform repo + Git', en: 'Dataform repo + Git' }, why: { zh: '更嚴謹，但需要工程流程同識用嘅人；等團隊成熟先升級。', en: 'More rigorous, but it needs an engineering workflow and people who can use it; upgrade when the team matures.' } },
      unit: { zh: '工具免費；俾 BigQuery compute', en: 'Tool is free; you pay BigQuery compute' },
    });
  } else {
    stages.push({
      id: 'transform', role: { zh: 'Transformation', en: 'Transform' }, product: 'Dataform', sub: { zh: 'SQLX · 測試 · Git', en: 'SQLX · tests · Git' }, kind: 'transform', code: 'sql',
      why: team === 'sql'
        ? { zh: 'Analyst 用 SQL 寫 transformation，有依賴圖、assertion 同 Git；compute 全部喺 BigQuery。', en: 'Analysts write transformations in SQL with a dependency graph, assertions and Git; all compute stays in BigQuery.' }
        : { zh: '就算有工程師，業務邏輯（marts、metric）都應該用 SQL 寫，等 analyst 睇得明、改得到。', en: 'Even with engineers, business logic (marts, metrics) belongs in SQL so analysts can read and change it.' },
      rejected: team === 'sql'
        ? { name: 'dbt', why: { zh: '同樣好；已經用緊就留低。全新、全 Google 就揀 Dataform：免費同原生整合。', en: 'Equally good; keep it if it is already in use. Greenfield and all-Google favours Dataform: free and natively integrated.' } }
        : { name: team === 'spark' ? { zh: '全部建模喺 Spark 做', en: 'All modelling in Spark' } : { zh: '業務邏輯寫喺 Beam code', en: 'Business logic in Beam code' }, why: { zh: '每次改一個 metric 都要工程師改 code 同重新 deployment，analyst 參與唔到。', en: 'Every metric change needs an engineer to edit and redeploy code, and analysts are locked out.' } },
      unit: { zh: '工具免費；俾 BigQuery compute', en: 'Tool is free; you pay BigQuery compute' },
    });
  }

  /* ---- orchestrate ---- */
  if (multiEngineBatch) {
    stages.push({
      id: 'orch', role: { zh: 'Orchestration', en: 'Orchestrate' }, product: 'Managed Airflow', sub: { zh: '前稱 Cloud Composer', en: 'formerly Cloud Composer' }, kind: 'gov', code: 'python', alwaysOn: true,
      why: { zh: '流程跨幾個系統：等 file 到 → 跑處理 job → 觸發 Dataform。要一個識等、識 retry 嘅指揮。', en: 'The process spans systems: wait for the file → run the processing job → trigger Dataform. It needs a conductor that can wait and retry.' },
      rejected: { name: { zh: 'Dataform scheduling', en: 'Dataform schedule' }, why: { zh: '佢只管 BigQuery 入面嘅 SQL，等唔到 file、亦觸發唔到 Spark／Dataflow job。步驟少嘅話可以考慮 Workflows。', en: 'It only manages SQL inside BigQuery and cannot wait for a file or trigger a Spark or Dataflow job. With few steps, consider Workflows.' } },
      unit: { zh: 'DCU-小時（$0.06，長開）', en: 'DCU-hours ($0.06, always on)' },
    });
  } else {
    stages.push({
      id: 'orch', role: { zh: 'Orchestration', en: 'Orchestrate' }, product: { zh: '內置 scheduling', en: 'Built-in schedule' }, sub: { zh: 'Dataform workflow／pipeline', en: 'Dataform workflow / pipeline' }, kind: 'gov', code: 'none',
      why: { zh: '成條鏈都喺 BigQuery 入面（ingestion 係 managed 服務自己跑），Dataform 嘅 workflow configuration 已經有依賴同 scheduling。', en: 'The whole chain is inside BigQuery (ingestion runs itself as a managed service), and Dataform workflow configurations already give dependencies and scheduling.' },
      rejected: { name: 'Managed Airflow', why: { zh: '為一條 SQL 鏈養一個長開環境（月費 ≈ 平均 DCU × 730 × $0.06），仲要人維護 Python DAG。', en: 'An always-on environment (monthly ≈ average DCUs × 730 × $0.06) and Python DAGs to maintain, for a single SQL chain.' } },
      unit: { zh: '免費', en: 'Free' },
    });
  }
  return { stages, warn };
}

function PipelineBuilder() {
  const lang = useLang();
  const zh = lang === 'zh';
  const [src, setSrc] = useState<Src>('db');
  const [fresh, setFresh] = useState<Fresh>('hourly');
  const [team, setTeam] = useState<Team>('sql');

  const { stages, warn, diagram } = useMemo(() => {
    const r = buildPipeline(src, fresh, team);
    const flowStages = r.stages.filter((s) => s.id !== 'orch');
    const orch = r.stages.find((s) => s.id === 'orch')!;
    const d: FlowDiagram = {
      cols: [
        { label: { zh: 'Data source', en: 'Source' }, nodes: [{ id: 'src', label: SRC_LABEL[src], sub: FRESH_LABEL[fresh], kind: 'source' }] },
        ...flowStages.map((s, i) => ({ label: s.role, nodes: [{ id: `s${i}`, label: s.product, sub: s.sub, kind: s.kind, note: s.why }] })),
        { label: orch.role, nodes: [{ id: 'orch', label: orch.product, sub: orch.sub, kind: orch.kind, note: orch.why }] },
      ],
      edges: [
        { from: 'src', to: 's0', animated: true },
        ...flowStages.slice(1).map((_, i) => ({ from: `s${i}`, to: `s${i + 1}`, animated: true })),
        { from: 'orch', to: `s${flowStages.length - 1}`, dashed: true, label: { zh: 'Scheduling', en: 'schedules' } },
      ],
    };
    return { ...r, diagram: d };
  }, [src, fresh, team]);

  const managed = new Set(stages.map((s) => tb(s.product, 'en'))).size;
  const alwaysOn = stages.filter((s) => s.alwaysOn);
  const codeKinds = stages.some((s) => s.code === 'python') ? (zh ? 'SQL + Python／Java' : 'SQL + Python / Java') : 'SQL';

  const pick = <V extends string>(label: string, value: V, set: (v: V) => void, opts: Record<V, B>) => (
    <div>
      <Eyebrow className="mb-1.5">{label}</Eyebrow>
      <Segmented size="sm" value={value} onChange={set} options={(Object.keys(opts) as V[]).map((k) => ({ value: k, label: opts[k][lang] }))} />
    </div>
  );

  return (
    <Panel className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-[14.5px] font-semibold text-fg">{zh ? 'Pipeline 砌圖' : 'Pipeline builder'}</div>
        <SimBadge>{zh ? '教學規則 · 唔係官方選型工具' : 'Teaching rules · not an official selector'}</SimBadge>
      </div>
      <div className="grid gap-3 lg:grid-cols-3">
        {pick(zh ? '1 · data source' : '1 · Source', src, setSrc, SRC_LABEL)}
        {pick(zh ? '2 · 新鮮度要求' : '2 · Freshness need', fresh, setFresh, FRESH_LABEL)}
        {pick(zh ? '3 · 團隊背景' : '3 · Team profile', team, setTeam, TEAM_LABEL)}
      </div>

      <FlowView d={diagram} />

      {warn && (
        <div className="rounded-lg border-l-[3px] border-warn bg-warnsoft/70 px-3.5 py-2.5 text-[13.5px] leading-[1.7] text-fg2">
          <span className="font-semibold text-warn">{zh ? '要留意：' : 'Watch out: '}</span><Tk t={warn[lang]} />
        </div>
      )}

      <div className="grid gap-2.5 sm:grid-cols-3">
        <Stat label={zh ? '要認識嘅產品數目' : 'Products to know'} value={managed} sub={zh ? '越少越易營運' : 'Fewer is easier to run'} />
        <Stat label={zh ? '團隊要維護嘅 code' : 'Code the team maintains'} value={codeKinds} tone={codeKinds === 'SQL' ? 'ok' : 'warn'} />
        <Stat label={zh ? '長開（全日計錢）嘅組件' : 'Always-on (billed all day)'} value={alwaysOn.length} sub={alwaysOn.map((s) => tb(s.product, lang)).join(' · ') || (zh ? '冇：冇工作就冇費用' : 'None: no work, no charge')} tone={alwaysOn.length ? 'warn' : 'ok'} />
      </div>

      <div className="divide-y divide-rule2 rounded-xl border border-rule">
        {stages.map((s) => (
          <div key={s.id} className="grid gap-x-4 gap-y-1.5 px-3.5 py-3 md:grid-cols-[170px_1fr]">
            <div>
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 shrink-0 rounded-sm" style={{ background: KIND_VAR[s.kind] }} />
                <span className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-fg3">{s.role[lang]}</span>
              </div>
              <div className="mt-1 text-[14px] font-semibold text-fg">{tb(s.product, lang)}</div>
              <div className="mt-0.5 text-[11.5px] leading-snug text-fg3">{s.unit[lang]}</div>
            </div>
            <div className="space-y-1.5 text-[13.5px] leading-[1.65] text-fg2">
              <div className="flex gap-2"><Check className="mt-1 h-3.5 w-3.5 shrink-0 text-ok" /><span><Tk t={s.why[lang]} /></span></div>
              <div className="flex gap-2 text-fg3"><X className="mt-1 h-3.5 w-3.5 shrink-0 text-bad" /><span><span className="font-semibold text-fg2">{zh ? '冇揀：' : 'Rejected: '}{tb(s.rejected.name, lang)}</span>{zh ? '。' : '. '}<Tk t={s.rejected.why[lang]} /></span></div>
            </div>
          </div>
        ))}
      </div>
      <p className="text-[12px] leading-[1.6] text-fg3">
        {zh
          ? '規則：先睇 data source 決定 ingestion 方式，再用新鮮度同團隊技能決定要唔要獨立處理 engine；transformation 一律用 SQL；只有跨 engine 嘅 batch 流程先開 Airflow。價錢係 us-central1 list price（2026-12-12）。'
          : 'Rules: the source decides ingestion; freshness and team skills decide whether a separate processing engine is needed; transformation is always SQL; Airflow appears only for multi-engine batch flows. Prices are us-central1 list prices (2026-12-12).'}
      </p>
    </Panel>
  );
}

/* ================================================================
   2. pubsub-sim — topic, two subscriptions, ack / redelivery, backlog
================================================================ */

interface SubState { backlog: number; delivered: number; acked: number; redelivered: number }
interface Sim { t: number; published: number; a: SubState; b: SubState; hist: { t: number; a: number; b: number }[] }
const SUB0: SubState = { backlog: 0, delivered: 0, acked: 0, redelivered: 0 };
const SIM0: Sim = { t: 0, published: 0, a: SUB0, b: SUB0, hist: [{ t: 0, a: 0, b: 0 }] };

/** One simulated second for one subscription.
 *  backlog' = backlog + published − acked;  delivered = min(capacity, backlog + published);
 *  acked = delivered × (1 − noAck);  redelivered = delivered × noAck (stay in backlog). */
function stepSub(s: SubState, pub: number, cap: number, noAck: number): SubState {
  const waiting = s.backlog + pub;
  const delivered = Math.min(cap, waiting);
  const acked = delivered * (1 - noAck);
  return { backlog: waiting - acked, delivered: s.delivered + delivered, acked: s.acked + acked, redelivered: s.redelivered + (delivered - acked) };
}

const PRESETS: { key: string; label: B; pub: number; capA: number; capB: number; noAck: number }[] = [
  { key: 'ok', label: { zh: '健康', en: 'Healthy' }, pub: 20, capA: 40, capB: 30, noAck: 0 },
  { key: 'slow', label: { zh: 'B 太慢', en: 'Slow subscriber B' }, pub: 20, capA: 40, capB: 10, noAck: 0 },
  { key: 'crash', label: { zh: 'B 成日未 ack 就死', en: 'B crashes before ack' }, pub: 20, capA: 40, capB: 30, noAck: 0.4 },
  { key: 'burst', label: { zh: 'Traffic 尖峰', en: 'Traffic burst' }, pub: 60, capA: 40, capB: 30, noAck: 0 },
];

function PubSubSim() {
  const lang = useLang();
  const zh = lang === 'zh';
  const [pub, setPub] = useState(20);
  const [capA, setCapA] = useState(40);
  const [capB, setCapB] = useState(10);
  const [noAck, setNoAck] = useState(0);
  const [running, setRunning] = useState(false);
  const [sim, setSim] = useState<Sim>(SIM0);
  const params = useRef({ pub, capA, capB, noAck });
  params.current = { pub, capA, capB, noAck };

  const tick = () => setSim((s) => {
    const p = params.current;
    const a = stepSub(s.a, p.pub, p.capA, 0);
    const b = stepSub(s.b, p.pub, p.capB, p.noAck);
    const t = s.t + 1;
    return { t, published: s.published + p.pub, a, b, hist: [...s.hist, { t, a: Math.round(a.backlog), b: Math.round(b.backlog) }].slice(-90) };
  });

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(tick, 400);
    return () => window.clearInterval(id);
  }, [running]);

  const reset = () => { setRunning(false); setSim(SIM0); };
  const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const steadyB = pub - capB * (1 - noAck);
  const ageB = pub > 0 ? sim.b.backlog / pub : 0;
  const maxBacklog = Math.max(200, sim.a.backlog, sim.b.backlog);

  const subCard = (name: string, role: B, s: SubState, cap: number, color: string, extra?: React.ReactNode) => (
    <div className="rounded-lg border border-rule2 bg-panel p-3">
      <div className="flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-sm" style={{ background: color }} />
        <span className="text-[13px] font-semibold text-fg">{name}</span>
        <span className="text-[11.5px] text-fg3">{role[lang]}</span>
      </div>
      <div className="mt-2 flex items-baseline justify-between text-[11.5px] text-fg3">
        <span>{zh ? 'Backlog（未 ack）' : 'Backlog (unacked)'}</span>
        <span className="gc-num text-[15px] font-semibold text-fg">{fmt.num(s.backlog)}</span>
      </div>
      <div className="mt-1 h-2 overflow-hidden rounded-full bg-well">
        <div className="h-full rounded-full" style={{ width: `${Math.min(100, (s.backlog / maxBacklog) * 100)}%`, background: color }} />
      </div>
      <dl className="gc-num mt-2.5 grid grid-cols-3 gap-2 text-[11.5px] text-fg3">
        <div><dt>{zh ? '已派送' : 'Delivered'}</dt><dd className="text-[13px] font-semibold text-fg">{fmt.num(s.delivered)}</dd></div>
        <div><dt>{zh ? '已 ack' : 'Acked'}</dt><dd className="text-[13px] font-semibold text-fg">{fmt.num(s.acked)}</dd></div>
        <div><dt>{zh ? '重派' : 'Redelivered'}</dt><dd className={cx('text-[13px] font-semibold', s.redelivered > 0 ? 'text-warn' : 'text-fg')}>{fmt.num(s.redelivered)}</dd></div>
      </dl>
      <div className="mt-2 text-[11.5px] leading-snug text-fg3">{zh ? `處理能力 ${cap} 條/秒` : `Capacity ${cap} msg/s`}</div>
      {extra}
    </div>
  );

  return (
    <Panel className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-[14.5px] font-semibold text-fg">{zh ? 'Pub/Sub 模擬：fan-out、ack 同 backlog' : 'Pub/Sub simulation: fan-out, acks and backlog'}</div>
        <SimBadge />
      </div>

      <div className="flex flex-wrap gap-1.5">
        {PRESETS.map((p) => (
          <Button key={p.key} size="sm" onClick={() => { setPub(p.pub); setCapA(p.capA); setCapB(p.capB); setNoAck(p.noAck); setSim(SIM0); setRunning(!reduced); }}>{p.label[lang]}</Button>
        ))}
      </div>

      <div className="grid gap-x-5 gap-y-3 sm:grid-cols-2">
        <Slider label={zh ? '發佈速度' : 'Publish rate'} value={pub} onChange={setPub} min={0} max={80} step={5} format={(v) => `${v} ${zh ? '條/秒' : 'msg/s'}`} />
        <Slider label={zh ? 'Subscription 者 A 處理能力' : 'Subscriber A capacity'} value={capA} onChange={setCapA} min={0} max={80} step={5} format={(v) => `${v} ${zh ? '條/秒' : 'msg/s'}`} />
        <Slider label={zh ? 'Subscription 者 B 處理能力' : 'Subscriber B capacity'} value={capB} onChange={setCapB} min={0} max={80} step={5} format={(v) => `${v} ${zh ? '條/秒' : 'msg/s'}`} />
        <Slider label={zh ? 'B 處理完但冇 ack 嘅比例' : 'Share of B’s work never acked'} value={noAck} onChange={setNoAck} min={0} max={0.8} step={0.1} format={(v) => fmt.pct(v)}
          hint={zh ? '模擬 subscription 者喺 ack 之前死咗或者超過 ack deadline：message 會再派。' : 'Models a subscriber dying before the ack or missing the ack deadline: the message is delivered again.'} />
      </div>

      <div className="grid items-stretch gap-2.5 md:grid-cols-[150px_1fr]">
        <div className="flex flex-row gap-2.5 md:flex-col">
          <div className="flex-1 rounded-lg border border-rule2 bg-panel p-3">
            <div className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-fg3">{zh ? '發佈者' : 'Publisher'}</div>
            <div className="gc-num mt-1 text-[15px] font-semibold text-fg">{fmt.num(sim.published)}</div>
            <div className="text-[11.5px] text-fg3">{zh ? '已發佈' : 'published'}</div>
          </div>
          <div className="flex-1 rounded-lg border border-rule2 bg-panel p-3">
            <div className="flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-fg3"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: KIND_VAR.ingest }} />Topic</div>
            <div className="mt-1 text-[12px] leading-snug text-fg3">{zh ? '每個 subscription 各得一份 replica' : 'Each subscription gets its own copy'}</div>
          </div>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {subCard('Subscription A', { zh: '風控（快）', en: 'fraud (fast)' }, sim.a, capA, SERIES[0])}
          {subCard('Subscription B', { zh: 'Data warehouse 載入', en: 'warehouse loader' }, sim.b, capB, SERIES[1],
            <div className="gc-num mt-1 text-[11.5px] leading-snug text-fg3">{zh ? `最舊未 ack message 年齡 ≈ ${fmt.num(ageB, 1)} 秒` : `Oldest unacked age ≈ ${fmt.num(ageB, 1)} s`}</div>)}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button variant="primary" size="sm" onClick={() => setRunning((r) => !r)}>
          {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}{running ? (zh ? '暫停' : 'Pause') : (zh ? '開始' : 'Run')}
        </Button>
        <Button size="sm" onClick={tick} disabled={running}><StepForward className="h-3.5 w-3.5" />{zh ? '行一秒' : 'Step 1 s'}</Button>
        <Button size="sm" variant="ghost" onClick={reset}><RotateCcw className="h-3.5 w-3.5" />{zh ? '重設' : 'Reset'}</Button>
        <span className="gc-num text-[12px] text-fg3">t = {sim.t} s</span>
      </div>

      <div>
        <Eyebrow className="mb-1.5">{zh ? '每個 subscription 嘅 backlog（message 數）' : 'Backlog per subscription (messages)'}</Eyebrow>
        <Lines data={sim.hist} x="t" height={190} fmt={(v) => fmt.num(v)}
          series={[{ key: 'a', label: 'Subscription A' }, { key: 'b', label: 'Subscription B' }]} />
      </div>

      <div className={cx('rounded-lg border-l-[3px] px-3.5 py-2.5 text-[13.5px] leading-[1.7] text-fg2', steadyB > 0 ? 'border-warn bg-warnsoft/70' : 'border-ok bg-oksoft/60')}>
        {steadyB > 0
          ? (zh
            ? `B 每秒只 ack 到 ${fmt.num(capB * (1 - noAck), 1)} 條，但每秒入 ${pub} 條：backlog 每秒淨增長約 ${fmt.num(steadyB, 1)} 條，而且唔會自己停。A 完全唔受影響，發佈者亦冇被拖慢。真實系統入面，未 ack message 預設只保留 7 日，之後就冇咗。`
            : `B acknowledges only ${fmt.num(capB * (1 - noAck), 1)} msg/s against ${pub} msg/s arriving: backlog grows by about ${fmt.num(steadyB, 1)} msg/s and will not stop on its own. A is untouched and the publisher is not slowed. In the real service unacknowledged messages are kept 7 days by default and then dropped.`)
          : (zh
            ? `兩個 subscription 都追得上。${noAck > 0 ? `但 B 有 ${fmt.pct(noAck)} 嘅工作冇 ack，嗰啲 message 會重派：B 嘅 downstream 已經見過佢哋一次，所以一定要冪等（at-least-once）。` : '試吓拉低 B 嘅處理能力，或者加大「冇 ack」比例。'}`
            : `Both subscriptions keep up. ${noAck > 0 ? `But ${fmt.pct(noAck)} of B’s work is never acked, so those messages are redelivered: B’s downstream has already seen them once and must be idempotent (at-least-once).` : 'Try lowering B’s capacity or raising the never-acked share.'}`)}
      </div>

      <p className="text-[12px] leading-[1.6] text-fg3">
        {zh
          ? '公式（每個 subscription、每一秒）：派送 = min(處理能力, backlog + 發佈)；ack = 派送 × (1 − 冇 ack 比例)；新 backlog = backlog + 發佈 − ack；重派 = 派送 − ack。最舊 message 年齡用 backlog ÷ 發佈速度估算。模擬用期望值，冇隨機；真實 Pub/Sub 仲有 ack deadline 延長、flow control 同 dead-letter topic，呢度冇模擬。'
          : 'Formula (per subscription, per second): delivered = min(capacity, backlog + published); acked = delivered × (1 − never-acked share); new backlog = backlog + published − acked; redelivered = delivered − acked. Oldest-message age is estimated as backlog ÷ publish rate. The simulation uses expected values with no randomness; real Pub/Sub also has ack-deadline extension, flow control and dead-letter topics, which are not modelled.'}
      </p>
    </Panel>
  );
}

/* ================================================================
   3. perimeter — toggle six controls, run four attacks
================================================================ */

type Ctl = 'iam' | 'vpc' | 'kms' | 'fine' | 'mask' | 'audit';
type Atk = 'stolen' | 'insider' | 'operator' | 'copy';
type Effect = 'block' | 'limit' | 'detect' | 'none';

const CTLS: { key: Ctl; name: string; q: B }[] = [
  { key: 'iam', name: 'IAM (least privilege)', q: { zh: 'Identity：邊個可以做乜', en: 'Identity: who may do what' } },
  { key: 'vpc', name: 'VPC Service Controls', q: { zh: '邊界：由邊度嚟、去邊度', en: 'Perimeter: from where, to where' } },
  { key: 'kms', name: 'CMEK / EKM + KAJ', q: { zh: 'Key：邊個解到密', en: 'Keys: who can decrypt' } },
  { key: 'fine', name: 'Row / column security', q: { zh: '細 granularity：見到邊啲行同欄', en: 'Fine-grained: which rows and columns' } },
  { key: 'mask', name: 'Dynamic data masking', q: { zh: 'Masking：見到乜嘢值', en: 'Masking: what value is shown' } },
  { key: 'audit', name: 'Audit Logs + Access Transparency', q: { zh: 'Audit：邊個做過乜', en: 'Audit: who did what' } },
];

const ATKS: { key: Atk; label: B; story: B }[] = [
  { key: 'stolen', label: { zh: '被盜憑證', en: 'Stolen credential' }, story: { zh: 'Analyst 嘅 token 被釣魚偷走；攻擊者喺公司 network 外面用佢查 `bank.customers`。', en: 'An analyst’s token is phished; the attacker queries `bank.customers` from outside the corporate network.' } },
  { key: 'insider', label: { zh: '內部人 SELECT *', en: 'Insider SELECT *' }, story: { zh: '一個有 dataset 讀 permission、但唔屬於 PII 群組嘅 analyst，對客戶表跑 `SELECT *`。', en: 'An analyst with dataset read access, but not in the PII group, runs `SELECT *` on the customer table.' } },
  { key: 'operator', label: { zh: '雲營運者 access', en: 'Cloud operator access' }, story: { zh: '雲 vendor 嘅支援人員喺處理事故時，嘗試 access 客戶內容。', en: 'A support engineer at the cloud provider attempts to access customer content while handling an incident.' } },
  { key: 'copy', label: { zh: '抄去外面 project', en: 'Copy to external project' }, story: { zh: '有讀 permission 嘅員工用 `bq` 將客戶表抄去自己個人 project。', en: 'An employee with read access uses `bq` to copy the customer table into a personal project.' } },
];

const FX: Record<Atk, Record<Ctl, { e: Effect; why: B }>> = {
  stolen: {
    iam: { e: 'limit', why: { zh: '憑證係有效嘅，IAM 會放行；最小 permission 只係將損失限制喺嗰個 analyst 本來攞到嘅範圍。', en: 'The credential is valid, so IAM lets it through; least privilege only caps the loss at what that analyst could reach.' } },
    vpc: { e: 'block', why: { zh: 'Request 唔係嚟自 authorization network，喺 perimeter 邊界被擋。', en: 'The request does not come from an authorised network and is blocked at the perimeter.' } },
    kms: { e: 'none', why: { zh: 'CMEK 係伺服器端 encryption：服務會為有 IAM permission 嘅 identity 解密。', en: 'CMEK is server-side encryption: the service decrypts for an identity that holds IAM access.' } },
    fine: { e: 'limit', why: { zh: '攻擊者只見到嗰個 analyst 獲准嘅行，同埋冇 policy tag 嘅欄。', en: 'The attacker sees only that analyst’s permitted rows and the columns without policy tags.' } },
    mask: { e: 'limit', why: { zh: 'PII 欄返回 masking 值（null／hash），唔係原值。', en: 'PII columns come back masked (null or hash), not raw.' } },
    audit: { e: 'detect', why: { zh: 'Data access 有紀錄：異常來源同 query 量可以被發現，但唔會被阻止。', en: 'Data access is logged: the unusual origin and query volume can be noticed, but nothing is stopped.' } },
  },
  insider: {
    iam: { e: 'none', why: { zh: '佢有合法嘅 dataset 讀 permission；呢個係佢嘅工作需要。', en: 'They hold legitimate dataset read access; the job requires it.' } },
    vpc: { e: 'none', why: { zh: '佢喺 perimeter 入面，request 完全合法。', en: 'They are inside the perimeter and the request is entirely legitimate.' } },
    kms: { e: 'none', why: { zh: '有 IAM permission 就會被解密。', en: 'With IAM access the data is decrypted for them.' } },
    fine: { e: 'block', why: { zh: '冇 Fine-Grained Reader，`SELECT *` 喺貼咗 tag 嘅欄直接 access denied；row policy 再隱藏其他地區嘅行。', en: 'Without Fine-Grained Reader, `SELECT *` fails with access denied on tagged columns; row policies also hide other regions’ rows.' } },
    mask: { e: 'limit', why: { zh: '作為 Masked Reader，query 照跑，但 PII 欄變成 masking 值。', en: 'As a Masked Reader the query runs, but PII columns come back masked.' } },
    audit: { e: 'detect', why: { zh: 'Query 同被拒絕嘅嘗試都有紀錄。', en: 'The query and any denied attempts are logged.' } },
  },
  operator: {
    iam: { e: 'none', why: { zh: '客人嘅 IAM 管嘅係客人自己嘅 user，唔係 vendor 嘅人員。', en: 'The customer’s IAM governs the customer’s own users, not provider personnel.' } },
    vpc: { e: 'none', why: { zh: 'Perimeter 管嘅係客人資源之間嘅 API traffic。', en: 'The perimeter governs API traffic to and between the customer’s resources.' } },
    kms: { e: 'limit', why: { zh: 'EKM + Key Access Justifications：每次用 key 都有原因代碼，客人可以拒絕。單用 Cloud KMS 嘅 CMEK 就只有「停用／銷毀 key」呢個總掣。', en: 'EKM with Key Access Justifications: each key use carries a reason code the customer can deny. CMEK in Cloud KMS alone gives only the master switch of disabling or destroying the key.' } },
    fine: { e: 'none', why: { zh: 'Row／column policy 針對客人嘅 query user。', en: 'Row and column policies apply to the customer’s querying users.' } },
    mask: { e: 'none', why: { zh: 'Masking 規則針對客人嘅 query user。', en: 'Masking rules apply to the customer’s querying users.' } },
    audit: { e: 'detect', why: { zh: 'Access Transparency 記錄邊個、喺邊、點解；Access Approval 可以要求事前批准。', en: 'Access Transparency records who, where and why; Access Approval can require consent beforehand.' } },
  },
  copy: {
    iam: { e: 'none', why: { zh: '佢對源表有讀 permission，對自己個 project 有寫 permission。', en: 'They have read on the source table and write on their own project.' } },
    vpc: { e: 'block', why: { zh: '目的地喺 perimeter 外面：egress 被擋。', en: 'The destination is outside the perimeter: egress is blocked.' } },
    kms: { e: 'none', why: { zh: '服務會為有 permission 嘅 replication 工作解密。', en: 'The service decrypts for an authorised copy job.' } },
    fine: { e: 'limit', why: { zh: '佢只可以帶走自己讀到嘅行同欄。', en: 'They can only take the rows and columns they can read.' } },
    mask: { e: 'limit', why: { zh: '帶走嘅 PII 係 masking 值。', en: 'Any PII taken is masked.' } },
    audit: { e: 'detect', why: { zh: 'Replication／匯出 job 有紀錄，可以追查。', en: 'The copy or export job is logged and traceable.' } },
  },
};

const RANK: Record<Effect, number> = { block: 3, limit: 2, detect: 1, none: 0 };

function outcome(atk: Atk, on: Record<Ctl, boolean>): { best: Effect; by: Ctl | null; undermined: boolean } {
  let best: Effect = 'none'; let by: Ctl | null = null;
  // Without least-privilege IAM (everyone holds broad admin / data-owner roles) the same identity
  // can alter row policies and masking, so those layers do not hold for the customer-side attacks.
  const undermined = !on.iam && atk !== 'operator' && (on.fine || on.mask);
  for (const c of CTLS) {
    if (!on[c.key]) continue;
    if (!on.iam && atk !== 'operator' && (c.key === 'fine' || c.key === 'mask')) continue;
    const e = FX[atk][c.key].e;
    if (RANK[e] > RANK[best]) { best = e; by = c.key; }
  }
  return { best, by, undermined };
}

function verdictText(atk: Atk, best: Effect): B {
  if (best === 'block') return atk === 'insider' ? { zh: '被擋：PII 讀唔到', en: 'Blocked: PII is unreadable' } : { zh: '被擋', en: 'Blocked' };
  if (best === 'limit') return atk === 'operator' ? { zh: '受客人控制：可以拒絕 key 使用', en: 'Customer-controlled: key use can be denied' } : { zh: '部分成功：損失被縮細', en: 'Partly succeeds: the loss is reduced' };
  if (best === 'detect') return { zh: '成功，但有紀錄', en: 'Succeeds, but is logged' };
  return atk === 'operator' ? { zh: '只靠 vendor 內部控制同 contract；你睇唔到亦拒絕唔到', en: 'Relies on the provider’s internal controls and contract; you can neither see nor refuse' } : { zh: '成功，而且冇人知', en: 'Succeeds, and nobody knows' };
}

const TONE: Record<Effect, { cls: string; icon: React.ReactNode; label: B }> = {
  block: { cls: 'bg-oksoft text-ok', icon: <ShieldCheck className="h-3.5 w-3.5" />, label: { zh: '擋住', en: 'Blocks' } },
  limit: { cls: 'bg-warnsoft text-warn', icon: <Minus className="h-3.5 w-3.5" />, label: { zh: '縮細', en: 'Limits' } },
  detect: { cls: 'bg-brandsoft text-brand', icon: <Eye className="h-3.5 w-3.5" />, label: { zh: '只記錄', en: 'Detects' } },
  none: { cls: 'bg-well text-fg3', icon: <X className="h-3.5 w-3.5" />, label: { zh: '冇作用', en: 'No effect' } },
};

function Perimeter() {
  const lang = useLang();
  const zh = lang === 'zh';
  const [on, setOn] = useState<Record<Ctl, boolean>>({ iam: true, vpc: false, kms: false, fine: false, mask: false, audit: false });
  const [atk, setAtk] = useState<Atk>('stolen');
  const res = outcome(atk, on);
  const count = CTLS.filter((c) => on[c.key]).length;
  const setAll = (v: boolean) => setOn({ iam: v, vpc: v, kms: v, fine: v, mask: v, audit: v });
  const worst = res.best === 'none' || res.best === 'detect';

  return (
    <Panel className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-[14.5px] font-semibold text-fg">{zh ? '縱深防禦：邊一層擋邊一種攻擊' : 'Defence in depth: which layer stops which attack'}</div>
        <SimBadge>{zh ? '規則模擬 · 唔係滲透測試' : 'Rule-based · not a penetration test'}</SimBadge>
      </div>

      <div>
        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
          <Eyebrow>{zh ? `1 · 開關控制層（已開 ${count}/6）` : `1 · Toggle the layers (${count}/6 on)`}</Eyebrow>
          <div className="flex gap-1.5">
            <Button size="sm" variant="ghost" onClick={() => setAll(true)}>{zh ? '全開' : 'All on'}</Button>
            <Button size="sm" variant="ghost" onClick={() => setAll(false)}>{zh ? '全閂' : 'All off'}</Button>
          </div>
        </div>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {CTLS.map((c) => (
            <button key={c.key} type="button" role="switch" aria-checked={on[c.key]} onClick={() => setOn((o) => ({ ...o, [c.key]: !o[c.key] }))}
              className={cx('flex items-start gap-2.5 rounded-lg border px-3 py-2.5 text-left transition-colors', on[c.key] ? 'border-brand/40 bg-brandsoft/60' : 'border-rule bg-canvas hover:bg-panel')}>
              <span className={cx('mt-0.5 flex h-4 w-7 shrink-0 items-center rounded-full p-0.5 transition-colors', on[c.key] ? 'justify-end bg-brand' : 'justify-start bg-rule')}>
                <span className="h-3 w-3 rounded-full bg-canvas" />
              </span>
              <span className="min-w-0">
                <span className="block text-[13px] font-semibold text-fg">{c.name}</span>
                <span className="block text-[11.5px] leading-snug text-fg3">{c.q[lang]}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <Eyebrow className="mb-1.5">{zh ? '2 · 揀一種攻擊' : '2 · Pick an attack'}</Eyebrow>
        <Segmented size="sm" value={atk} onChange={setAtk} options={ATKS.map((a) => ({ value: a.key, label: a.label[lang] }))} />
        <p className="mt-2 text-[13.5px] leading-[1.7] text-fg2"><Tk t={ATKS.find((a) => a.key === atk)!.story[lang]} /></p>
      </div>

      <div className="divide-y divide-rule2 rounded-xl border border-rule">
        {CTLS.map((c, i) => {
          const f = FX[atk][c.key];
          const moot = !on.iam && atk !== 'operator' && (c.key === 'fine' || c.key === 'mask');
          const active = on[c.key] && !moot;
          const tone = TONE[active ? f.e : 'none'];
          return (
            <div key={c.key} className={cx('grid gap-x-3 gap-y-1 px-3.5 py-2.5 sm:grid-cols-[190px_92px_1fr]', !on[c.key] && 'opacity-55')}>
              <div className="text-[13px] font-semibold text-fg"><span className="gc-num mr-1.5 text-fg4">{i + 1}</span>{c.name}</div>
              <div>
                <span className={cx('inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11.5px] font-semibold whitespace-nowrap', on[c.key] ? tone.cls : 'bg-well text-fg4')}>
                  {on[c.key] ? tone.icon : null}{on[c.key] ? (moot ? (zh ? '被架空' : 'Undermined') : tone.label[lang]) : (zh ? '已閂' : 'Off')}
                </span>
              </div>
              <div className="text-[13px] leading-[1.6] text-fg2">
                {moot && on[c.key]
                  ? (zh ? '冇最小 permission IAM：人人都係 admin／data owner，同一個 identity 可以自己改 row policy 同 masking 規則。' : 'Without least-privilege IAM everyone is an admin or data owner, and the same identity can change the row policies and masking rules.')
                  : <Tk t={f.why[lang]} />}
              </div>
            </div>
          );
        })}
      </div>

      <div className={cx('flex items-start gap-2.5 rounded-lg border-l-[3px] px-3.5 py-3', res.best === 'block' ? 'border-ok bg-oksoft/60' : worst ? 'border-bad bg-badsoft/60' : 'border-warn bg-warnsoft/70')}>
        {res.best === 'block' ? <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-ok" /> : <ShieldAlert className={cx('mt-0.5 h-4 w-4 shrink-0', worst ? 'text-bad' : 'text-warn')} />}
        <div className="text-[13.5px] leading-[1.7] text-fg2">
          <span className="font-semibold text-fg">{zh ? '結果：' : 'Outcome: '}{verdictText(atk, res.best)[lang]}</span>
          {res.by && <span>{zh ? `（最強嘅一層：${CTLS.find((c) => c.key === res.by)!.name}）` : ` (strongest layer: ${CTLS.find((c) => c.key === res.by)!.name})`}</span>}
          {res.undermined && <div className="mt-1 text-fg3">{zh ? 'Row／column security 同 masking 開咗，但因為 IAM 冇做最小 permission 而被架空。' : 'Row and column security and masking are on, but broad IAM roles undermine them.'}</div>}
        </div>
      </div>

      <div>
        <Eyebrow className="mb-1.5">{zh ? '而家呢個組合對四種攻擊嘅結果' : 'This configuration against all four attacks'}</Eyebrow>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {ATKS.map((a) => {
            const r = outcome(a.key, on);
            return (
              <button key={a.key} type="button" onClick={() => setAtk(a.key)}
                className={cx('rounded-lg border px-3 py-2.5 text-left transition-colors hover:bg-panel', a.key === atk ? 'border-brand/50' : 'border-rule2')}>
                <div className="text-[12.5px] font-semibold text-fg">{a.label[lang]}</div>
                <span className={cx('mt-1.5 inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11.5px] font-semibold', r.best === 'none' ? 'bg-badsoft text-bad' : TONE[r.best].cls)}>
                  {r.best === 'none' ? <ShieldAlert className="h-3.5 w-3.5" /> : TONE[r.best].icon}{r.best === 'none' ? (zh ? '成功' : 'Succeeds') : TONE[r.best].label[lang]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="text-[12px] leading-[1.6] text-fg3">
        {zh
          ? '判斷規則：每種攻擊嘅結果 = 已開控制層入面最強嘅作用（擋住 > 縮細 > 只記錄 > 冇作用）。「IAM」開 = 最小 permission；閂 = 人人都有廣泛 admin 角色，row／column 同 masking 因此失效。每一格嘅作用係根據產品文件所講嘅範圍，屬教學簡化。'
          : 'Rule: the outcome of each attack is the strongest effect among enabled layers (blocks > limits > detects > no effect). IAM on means least privilege; off means everyone holds broad admin roles, which voids row and column security and masking. Each cell follows the scope stated in product documentation and is a teaching simplification.'}
      </p>
    </Panel>
  );
}

export const widgets: Record<string, ComponentType<any>> = {
  'pipeline-builder': PipelineBuilder,
  'pubsub-sim': PubSubSim,
  perimeter: Perimeter,
};
