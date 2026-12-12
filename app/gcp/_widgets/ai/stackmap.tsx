'use client';
import React, { useState } from 'react';
import type { Kind } from '@/lib/gcp/types';
import { cx, Panel, Segmented, Eyebrow } from '../../_components/ui';
import { KIND_VAR } from '../../_components/Flow';
import { B, b, Field, useZ } from './kit';

type Vendor = 'none' | 'openai' | 'anthropic' | 'microsoft' | 'aws';

interface Box {
  id: string; name: string; kind: Kind;
  one: B; former: B; buyer: B; meter: B;
  /** nearest equivalents; '—' = none or not verified in the research files; '*' = from memory, not re-verified */
  eq: Record<Exclude<Vendor, 'none'>, string>;
}
interface Layer { id: string; label: B; hint: B; boxes: Box[] }

const NONE = '—';

const LAYERS: Layer[] = [
  {
    id: 'surface', label: b('使用介面', 'Surfaces'), hint: b('員工同開發者真正掂到嘅產品；按 seat 收費為主', 'What employees and developers touch; mostly seat-priced'),
    boxes: [
      { id: 'ge', name: 'Gemini Enterprise / Gemini agent', kind: 'app',
        one: b('Work 支柱：員工用嘅企業搜尋 + agent 產品，跨 Google 同非 Google 系統。', 'The Work pillar: the employee-facing enterprise search and agent product, spanning Google and non-Google systems.'),
        former: b('Google Agentspace（至 2025-10）→ Gemini Enterprise → 新體驗叫 Gemini agent，以 Gemini for business plan 發售；舊版叫 classic', 'Google Agentspace (until Oct 2025) → Gemini Enterprise → the new experience is the Gemini agent, sold as Gemini for business plans; the older one is "classic"'),
        buyer: b('CIO、業務部門主管、HR／營運', 'CIO, line-of-business heads, HR / operations'),
        meter: b('每 seat 每月：Team Standard 由 $20、Team Premium 由 $100、Enterprise 由 $30；另有 Pay-as-you-go（$0 seat，按 usage）', 'Per seat per month: Team Standard from $20, Team Premium from $100, Enterprise from $30; or pay-as-you-go ($0 seat, consumption)'),
        eq: { openai: 'ChatGPT Enterprise / Business; Frontier', anthropic: 'Claude Enterprise', microsoft: 'Microsoft 365 Copilot (+ Copilot Studio, Agent 365)', aws: 'Quick' } },
      { id: 'agy', name: 'Google Antigravity', kind: 'app',
        one: b('Code 支柱：agentic development platform。桌面 app、CLI（agy）、SDK、IDE extension、雲端 agent。', 'The Code pillar: the agentic development platform. Desktop app, CLI (agy), SDK, IDE extensions, cloud agents.'),
        former: b('2025-11 以 agent-first IDE 推出；2.0（2026-05）變成獨立桌面 app。Gemini Code Assist IDE extension 而家叫 legacy', 'Launched Nov 2025 as an agent-first IDE; 2.0 (May 2026) became a standalone desktop app. Gemini Code Assist IDE extensions are now "legacy"'),
        buyer: b('CTO、工程 VP；SI 嘅 delivery 主管', 'CTO, VP Engineering; delivery leaders at SIs'),
        meter: b('企業：Gemini Enterprise Standard／Plus seat 由 $30，附 pooled seat credit（$10／$15），或 Pay-as-you-go；第三方 model 按 token', 'Business: Gemini Enterprise Standard/Plus seats from $30 with pooled seat credits ($10/$15), or pay-as-you-go; third-party models bill per token'),
        eq: { openai: 'Codex', anthropic: 'Claude Code', microsoft: 'GitHub Copilot', aws: 'Kiro' } },
      { id: 'ws', name: 'Gemini in Workspace', kind: 'app',
        one: b('Gmail、Docs、Sheets、Meet 入面嘅日常助手，只睇 Workspace data；包喺 Workspace plan。', 'The everyday assistant inside Gmail, Docs, Sheets and Meet, over Workspace data only; included in Workspace plans.'),
        former: b('Duet AI for Workspace（2023–24）*', 'Duet AI for Workspace (2023–24)*'),
        buyer: b('IT／協作工具負責人', 'IT / collaboration owner'),
        meter: b('包喺 Workspace seat 入面', 'Included in the Workspace seat'),
        eq: { openai: NONE, anthropic: NONE, microsoft: 'Microsoft 365 Copilot (in Office apps)', aws: NONE } },
    ],
  },
  {
    id: 'frame', label: b('Agent 框架同協議', 'Agent frameworks & protocols'), hint: b('Open source；本身唔收錢，目的係將 workload 帶去下面兩層', 'Open source; free in themselves, they pull workloads onto the layers below'),
    boxes: [
      { id: 'adk', name: 'ADK', kind: 'ai',
        one: b('Agent Development Kit：open source、model-agnostic、code-first 嘅 agent 框架（Python、TypeScript、Go、Java、Kotlin）。', 'Agent Development Kit: open-source, model-agnostic, code-first agent framework (Python, TypeScript, Go, Java, Kotlin).'),
        former: b('冇改名；文件由 google.github.io/adk-docs 搬去 adk.dev', 'No rename; docs moved from google.github.io/adk-docs to adk.dev'),
        buyer: b('開發者、platform 工程團隊、SI 工程師', 'Developers, platform engineering, SI engineers'),
        meter: b('免費（Apache 2.0）。錢喺 model token 同 runtime 度收', 'Free (Apache 2.0). Money is made on model tokens and the runtime'),
        eq: { openai: 'Agents SDK; AgentKit', anthropic: 'Claude Agent SDK', microsoft: 'Microsoft Agent Framework; Copilot Studio (low-code)', aws: 'Strands Agents; AgentCore harness' } },
      { id: 'studio', name: 'Studio / Agent Designer', kind: 'ai',
        one: b('Studio：platform 上嘅瀏覽器工作台（prompt、比較 model、low-code agent canvas，可 export 去 ADK）。Agent Designer：Gemini Enterprise app 入面嘅 no-code。兩樣嘢，唔好撈亂。', 'Studio: the browser workspace on the platform (prompts, model comparison, low-code agent canvas, exportable to ADK). Agent Designer: no-code inside the Gemini Enterprise app. Two things; do not conflate.'),
        former: b('Vertex AI Studio → Agent Studio → Studio', 'Vertex AI Studio → Agent Studio → Studio'),
        buyer: b('Prompt／AI 工程師；業務分析員（Agent Designer）', 'Prompt / AI engineers; business analysts (Agent Designer)'),
        meter: b('工具本身唔另收；按所用 model token', 'No separate charge for the tool; pays for model tokens used'),
        eq: { openai: 'AgentKit (Agent Builder)*', anthropic: 'Claude Console (Workbench)*', microsoft: 'Foundry portal; Copilot Studio', aws: 'Bedrock console*' } },
      { id: 'a2a', name: 'A2A protocol', kind: 'neutral',
        one: b('Agent 對 agent 嘅開放協議（v1.0）：agent card 用嚟發現對方識做乜，task 用嚟委派工作。', 'The open agent-to-agent protocol (v1.0): agent cards for discovery, tasks for delegation.'),
        former: b('由 Google 發起，捐俾 Linux Foundation；2026-08 成為 Agentic AI Foundation 嘅 Growth Stage project', 'Started by Google, donated to the Linux Foundation; a Growth Stage project of the Agentic AI Foundation since Aug 2026'),
        buyer: b('企業 architecture 師；ISV', 'Enterprise architects; ISVs'),
        meter: b('免費（Apache 2.0）', 'Free (Apache 2.0)'),
        eq: { openai: NONE, anthropic: NONE, microsoft: 'A2A support in Microsoft Agent Framework*', aws: 'A2A support in AgentCore*' } },
      { id: 'mcp', name: 'MCP + managed MCP servers', kind: 'neutral',
        one: b('MCP 將 agent 接去工具同 data。Google 為自己嘅服務提供 managed remote MCP server（https://<service>.googleapis.com/mcp）：BigQuery、AlloyDB、Spanner、Cloud SQL、Workspace 等。', 'MCP connects an agent to tools and data. Google runs managed remote MCP servers for its own services (https://<service>.googleapis.com/mcp): BigQuery, AlloyDB, Spanner, Cloud SQL, Workspace and more.'),
        former: b('MCP 係 Anthropic 2024 年 open source 嘅協議*，唔係 Google 嘅', 'MCP is the protocol Anthropic open-sourced in 2024*; it is not Google\'s'),
        buyer: b('開發者；data platform 負責人', 'Developers; data-platform owners'),
        meter: b('協議免費；調用背後嘅服務照正常收費（例如 BigQuery query）', 'Protocol is free; the service behind each call bills normally (e.g. the BigQuery query)'),
        eq: { openai: 'MCP support in Agents SDK*', anthropic: 'MCP (originator)', microsoft: 'MCP support in Foundry / Copilot Studio*', aws: 'AgentCore gateway' } },
    ],
  },
  {
    id: 'platform', label: b('Platform 服務（Gemini platform）', 'Platform services (Gemini platform)'), hint: b('Build 支柱；按 usage 收費，計入 Google Cloud commit', 'The Build pillar; consumption-priced, counts toward the Google Cloud commitment'),
    boxes: [
      { id: 'runtime', name: 'Agent Runtime', kind: 'ai',
        one: b('Managed serverless agent 執行環境，連 Sessions、Memory Bank、Code Execution；可以行 ADK、LangGraph、LlamaIndex、A2A agent。', 'Managed serverless agent runtime with Sessions, Memory Bank and Code Execution; hosts ADK, LangGraph, LlamaIndex and A2A agents.'),
        former: b('Vertex AI Agent Engine（更早叫 Reasoning Engine*）', 'Vertex AI Agent Engine (earlier Reasoning Engine*)'),
        buyer: b('Platform 工程；AI platform 負責人', 'Platform engineering; head of AI platform'),
        meter: b('按 usage （unit price 今次研究冇核實到）', 'Consumption (unit prices were not verified in this research)'),
        eq: { openai: 'Frontier (agent execution)', anthropic: 'Claude Managed Agents', microsoft: 'Foundry Agent Service', aws: 'Bedrock AgentCore Runtime' } },
      { id: 'search', name: 'Agent Search', kind: 'ai',
        one: b('Managed 企業 retrieval 同 RAG：connector、Layout Parser、ranking、grounded generation、check-grounding API。', 'Managed enterprise retrieval and RAG: connectors, Layout Parser, ranking, grounded-generation and check-grounding APIs.'),
        former: b('Vertex AI Search（更早：Enterprise Search／Gen App Builder*）', 'Vertex AI Search (earlier: Enterprise Search / Gen App Builder*)'),
        buyer: b('數碼／知識管理負責人；應用團隊', 'Digital / knowledge-management owners; application teams'),
        meter: b('按 query 同 index data 量；用自己 data grounding 每 1,000 個 prompt $2.50', 'Per query and indexed data; grounding with your data $2.50 per 1,000 prompts'),
        eq: { openai: 'File search / vector stores*', anthropic: NONE, microsoft: 'Foundry IQ; Azure AI Search*', aws: 'Bedrock Knowledge Bases*' } },
      { id: 'retrieval', name: 'Agent Retrieval', kind: 'store',
        one: b('專用 vector database 服務：低 latency ANN，自己控制 embedding 同 index。', 'The purpose-built vector database service: low-latency ANN where you control embeddings and index.'),
        former: b('Vertex AI Vector Search／Vector Search 2.0（更早：Matching Engine*）', 'Vertex AI Vector Search / Vector Search 2.0 (earlier: Matching Engine*)'),
        buyer: b('ML／搜尋工程團隊', 'ML / search engineering teams'),
        meter: b('按 usage （index 服務同 storage）', 'Consumption (index serving and storage)'),
        eq: { openai: 'Vector stores*', anthropic: NONE, microsoft: 'Azure AI Search (vector)*', aws: 'OpenSearch / S3 Vectors*' } },
      { id: 'evals', name: 'Evals & Observability', kind: 'gov',
        one: b('Optimize 支柱：agent evaluation（multi-turn autorater、線上評估）、Agent Simulation、Unified Trace Viewer、Agent Optimizer。', 'The Optimize pillar: agent evaluation (multi-turn autoraters, online evaluation), Agent Simulation, Unified Trace Viewer, Agent Optimizer.'),
        former: b('Gen AI evaluation service on Vertex AI', 'Gen AI evaluation service on Vertex AI'),
        buyer: b('AI platform 負責人；風險／QA', 'Head of AI platform; risk / QA'),
        meter: b('評估本身都係 model call：按 token', 'Evaluation is itself model calls: per token'),
        eq: { openai: 'Frontier (evaluation); Evals*', anthropic: NONE, microsoft: 'Foundry Control Plane', aws: 'AgentCore (observability, evaluations*)' } },
      { id: 'govern', name: 'Agent Identity / Gateway / Registry + Model Armor', kind: 'gov',
        one: b('Govern 支柱：每個 agent 有自己嘅 SPIFFE identity；Registry 登記 agent、工具、MCP server、skill；Gateway 做 policy 執行點；Model Armor 篩 prompt 同 response。', 'The Govern pillar: a SPIFFE identity per agent; a Registry of agents, tools, MCP servers and skills; a Gateway as policy enforcement point; Model Armor screening prompts and responses.'),
        former: b('2026 年 Next 新推出；Model Armor 係獨立產品', 'New at Next 2026; Model Armor is a separate product'),
        buyer: b('CISO、風險 compliance、企業 architecture', 'CISO, risk & compliance, enterprise architecture'),
        meter: b('Model Armor 按 token；Gateway 部分模式仲係 Preview', 'Model Armor per token; some Gateway modes are still Preview'),
        eq: { openai: 'Frontier (identity / governance)', anthropic: NONE, microsoft: 'Agent 365; Foundry Control Plane; Azure AI Content Safety', aws: 'AgentCore identity / policy; Bedrock Guardrails' } },
    ],
  },
  {
    id: 'model', label: b('Model', 'Models'), hint: b('按 token 收費；Model Garden 入面第三方 model 一樣計入 commit', 'Priced per token; third-party models in Model Garden also count toward the commitment'),
    boxes: [
      { id: 'gemini', name: 'Gemini 4 (Carbon / Neon / Hydrogen)', kind: 'ai',
        one: b('Google 自家 model。Carbon 最強、Neon 快而接近 Carbon、Hydrogen 高 throughput 低 latency。全部 1M context、多模態輸入。', 'Google\'s own models. Carbon is the most capable, Neon fast and close to Carbon, Hydrogen high-throughput and low-latency. All 1M context, multimodal in.'),
        former: b('舊 tier 叫 Pro／Flash／Flash-Lite；Gemini 4 改用元素名。Argon 已 deprecated', 'Older tiers were Pro / Flash / Flash-Lite; Gemini 4 uses element names. Argon is deprecated'),
        buyer: b('開發者；AI platform 負責人；CFO 睇 unit price', 'Developers; head of AI platform; the CFO looks at unit price'),
        meter: b('每 1M token（input／output）：Carbon $4／$20、Neon $3／$15、Hydrogen $1.50／$7.50', 'Per 1M tokens (input/output): Carbon $4/$20, Neon $3/$15, Hydrogen $1.50/$7.50'),
        eq: { openai: 'GPT-6 family', anthropic: 'Claude Fable 5.2 / Opus 5.5 / Sonnet 5.5 / Haiku 5.5', microsoft: 'Foundry Models (OpenAI, Anthropic and others; no frontier model of its own)', aws: 'Amazon Ergo; third-party models on Bedrock' } },
      { id: 'garden', name: 'Model Garden', kind: 'ai',
        one: b('超過 200 個基礎 model 嘅 catalog：Claude、Grok、Meta、DeepSeek、Gemma 等，用同一套 IAM、network 同 bill。', 'A catalogue of 200+ foundation models: Claude, Grok, Meta, DeepSeek, Gemma and others, under one IAM, network and bill.'),
        former: b('Vertex AI Model Garden', 'Vertex AI Model Garden'),
        buyer: b('AI platform 負責人；procurement （一張 contract）', 'Head of AI platform; procurement (one contract)'),
        meter: b('按各 model 自己嘅 token 價', 'Each model\'s own token price'),
        eq: { openai: NONE, anthropic: NONE, microsoft: 'Foundry Models (11,000+ models)', aws: 'Bedrock' } },
      { id: 'embed', name: 'Gemini Embedding', kind: 'ai',
        one: b('gemini-embedding-001（文字）同 Gemini Embedding 2（統一多模態，Cloud 上 Preview）。', 'gemini-embedding-001 (text) and Gemini Embedding 2 (unified multimodal, Preview on Cloud).'),
        former: b('text-embedding-00x／gecko 系列*', 'text-embedding-00x / gecko family*'),
        buyer: b('開發者', 'Developers'),
        meter: b('文字每 1M input token $0.15（001）／$0.20（Embedding 2）', 'Text $0.15 per 1M input tokens (001) / $0.20 (Embedding 2)'),
        eq: { openai: 'text-embedding-3*', anthropic: NONE, microsoft: 'OpenAI embeddings via Foundry*', aws: 'Titan / Nova embeddings on Bedrock*' } },
    ],
  },
  {
    id: 'infra', label: b('基建', 'Infrastructure'), hint: b('自家晶片係 Google model unit price 嘅底氣', 'Own silicon is what underwrites Google\'s model unit price'),
    boxes: [
      { id: 'tpu', name: 'TPU + GPU compute', kind: 'neutral',
        one: b('Google 自研 AI 晶片（TPU，第八代）同 Nvidia GPU。Gemini 同 Google Cloud 上嘅 Claude 都喺 TPU 上面行。', 'Google\'s own AI chips (TPU, eighth generation) plus Nvidia GPUs. Gemini, and Claude on Google Cloud, run on TPUs.'),
        former: b('冇改名', 'No rename'),
        buyer: b('AI lab、做 training 嘅大客；一般企業唔直接買', 'AI labs and large training customers; ordinary enterprises do not buy it directly'),
        meter: b('按晶片小時／承諾 capacity；Google Cloud 2026 Q3 增長入面包埋 TPU 硬件 sales，Alphabet 冇分開披露', 'Per chip-hour / committed capacity; Google Cloud\'s Q3 2026 growth includes TPU hardware sales that Alphabet does not break out'),
        eq: { openai: NONE, anthropic: NONE, microsoft: NONE, aws: 'Trainium3 / Trainium4' } },
    ],
  },
  {
    id: 'data', label: b('旁邊嘅 data 層', 'The data layer alongside'), hint: b('Agent 答得啱唔啱，主要睇呢層', 'Whether the agent is right is mostly decided here'),
    boxes: [
      { id: 'bq', name: 'BigQuery', kind: 'analytics',
        one: b('Serverless data warehouse：agent 嘅 structured data 來源。有 SQL 內嘅 AI function、VECTOR_SEARCH、Conversational Analytics、managed MCP server。', 'The serverless warehouse: the agent\'s source of structured data. AI functions in SQL, VECTOR_SEARCH, Conversational Analytics, a managed MCP server.'),
        former: b('冇改名', 'No rename'),
        buyer: b('CDO、data platform 負責人', 'CDO, head of data platform'),
        meter: b('On-demand $6.25／TiB bytes scanned，或者 slot-hour（$0.04–0.10）', 'On-demand $6.25 per TiB scanned, or slot-hours ($0.04–0.10)'),
        eq: { openai: NONE, anthropic: NONE, microsoft: 'Fabric Data Warehouse', aws: 'Redshift' } },
      { id: 'kc', name: 'Knowledge Catalog', kind: 'gov',
        one: b('Metadata、lineage、data quality、business glossary 砌成嘅 context graph；agent 經 LookupContext API 或者 MCP server 攞「邊 張 table 先係啱」。', 'A context graph of metadata, lineage, data quality and business glossary; agents ask it "which table is the right one" via the LookupContext API or its MCP server.'),
        former: b('Data Catalog → Dataplex Catalog → Dataplex Universal Catalog → Knowledge Catalog（2026-04）', 'Data Catalog → Dataplex Catalog → Dataplex Universal Catalog → Knowledge Catalog (Apr 2026)'),
        buyer: b('CDO、data governance 負責人', 'CDO, data-governance lead'),
        meter: b('DCU-hour（$0.06 標準／$0.089 進階）+ metadata storage （約 $2／GiB／月）', 'DCU-hours ($0.06 standard / $0.089 premium) + metadata storage (about $2 per GiB-month)'),
        eq: { openai: 'Frontier (business context)', anthropic: NONE, microsoft: 'Purview; OneLake catalog; Fabric IQ', aws: 'SageMaker Catalog; Glue Data Catalog' } },
      { id: 'dbs', name: 'AlloyDB / Spanner / Cloud SQL', kind: 'store',
        one: b('營運 database：agent 讀寫 transaction data 嘅地方。AlloyDB 有 ScaNN vector index；Spanner 有 vector、Graph、全文搜尋；全部有 managed MCP server。', 'Operational databases: where agents read and write transactional data. AlloyDB has the ScaNN vector index; Spanner has vector, Graph and full-text search; all have managed MCP servers.'),
        former: b('冇改名', 'No rename'),
        buyer: b('應用 architecture 師、DBA', 'Application architects, DBAs'),
        meter: b('vCPU、memory、storage （Spanner 按 processing unit／node）', 'vCPU, memory, storage (Spanner per processing unit / node)'),
        eq: { openai: NONE, anthropic: NONE, microsoft: 'Azure SQL; Azure Database for PostgreSQL; Azure HorizonDB', aws: 'Aurora; Aurora DSQL; RDS' } },
      { id: 'looker', name: 'Looker (LookML)', kind: 'analytics',
        one: b('語意層（semantic layer）：「收入」「活躍客戶」點計只定義一次，dashboard 同 agent 用同一個定義。', 'The semantic layer: how "revenue" or "active customer" is calculated is defined once and shared by dashboards and agents.'),
        former: b('冇改名（Looker Studio 就改返做 Data Studio）', 'No rename (Looker Studio, however, reverted to Data Studio)'),
        buyer: b('BI 負責人、CDO、CFO 團隊', 'Head of BI, CDO, the CFO\'s team'),
        meter: b('Platform 費（搵 sales 報價）+ user licence；Conversational Analytics 超出配額按 data token', 'Platform fee (sales quote) + user licences; Conversational Analytics overage in data tokens'),
        eq: { openai: NONE, anthropic: NONE, microsoft: 'Power BI semantic models', aws: 'Quick (QuickSight lineage)' } },
    ],
  },
];

const VENDORS: { value: Vendor; label: string }[] = [
  { value: 'none', label: 'Google' }, { value: 'openai', label: 'OpenAI' }, { value: 'anthropic', label: 'Anthropic' },
  { value: 'microsoft', label: 'Microsoft' }, { value: 'aws', label: 'AWS' },
];

export function StackMap() {
  const z = useZ();
  const [sel, setSel] = useState<string>('ge');
  const [vendor, setVendor] = useState<Vendor>('none');
  const all = LAYERS.flatMap((l) => l.boxes);
  const box = all.find((x) => x.id === sel) ?? all[0];

  return (
    <Panel>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Eyebrow>{z('Google AI stack：撳一格睇詳情', 'Google AI stack: click a box')}</Eyebrow>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[12px] text-fg3">{z('疊加最接近嘅對應產品', 'Overlay nearest equivalents')}</span>
          <Segmented size="sm" value={vendor} onChange={setVendor} options={VENDORS} />
        </div>
      </div>

      <div className="mt-4 space-y-2.5">
        {LAYERS.map((layer) => (
          <div key={layer.id} className={cx('rounded-lg border border-rule2 p-2.5', layer.id === 'data' ? 'border-dashed bg-well/40' : 'bg-panel')}>
            <div className="flex flex-wrap items-baseline gap-x-2">
              <span className="text-[12px] font-semibold text-fg">{z(layer.label)}</span>
              <span className="text-[11.5px] text-fg3">{z(layer.hint)}</span>
            </div>
            <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {layer.boxes.map((x) => {
                const on = x.id === sel;
                const eq = vendor === 'none' ? null : x.eq[vendor];
                return (
                  <button key={x.id} type="button" onClick={() => setSel(x.id)} aria-pressed={on}
                    className={cx('rounded-lg border bg-canvas px-3 py-2 text-left transition-colors', on ? 'border-brand ring-1 ring-brand' : 'border-rule hover:border-fg4')}
                    style={{ borderLeftWidth: 4, borderLeftColor: KIND_VAR[x.kind] }}>
                    <div className="text-[13px] font-semibold leading-snug text-fg">{x.name}</div>
                    {eq != null && (
                      <div className={cx('mt-1 text-[11.5px] leading-snug', eq === NONE ? 'text-fg4' : 'text-fg2')}>
                        <span className="text-fg3">≈ </span>{eq === NONE ? z('冇直接對應／未核實', 'no direct equivalent / not verified') : eq}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="gc-fade mt-4 rounded-lg border border-rule bg-panel p-4" key={box.id}>
        <div className="text-[15px] font-semibold text-fg">{box.name}</div>
        <p className="mt-1 text-[14px] leading-[1.65] text-fg2">{z(box.one)}</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <Field label={z('前稱／來歷', 'Former names')}>{z(box.former)}</Field>
          <Field label={z('邊個買', 'Buyer persona')}>{z(box.buyer)}</Field>
          <Field label={z('Pricing 單位', 'Pricing meter')}>{z(box.meter)}</Field>
        </div>
        <div className="mt-3 grid gap-x-4 gap-y-1.5 border-t border-rule2 pt-3 text-[12.5px] sm:grid-cols-2">
          {VENDORS.filter((v) => v.value !== 'none').map((v) => (
            <div key={v.value} className="flex gap-2">
              <span className="w-[74px] shrink-0 font-medium text-fg3">{v.label}</span>
              <span className={box.eq[v.value as Exclude<Vendor, 'none'>] === NONE ? 'text-fg4' : 'text-fg2'}>{box.eq[v.value as Exclude<Vendor, 'none'>]}</span>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-3 text-[11.5px] leading-snug text-fg3">
        {z('左邊色條 = data 流階段顏色。「≈」係最接近嘅對應，唔代表功能一樣。— = 冇直接對應，或者研究文件冇核實到。* = 憑記憶、今次冇重新核實嘅名。價錢係 2026-12-12 嘅 list price（美元）。',
          'Left stripe = data-flow stage colour. "≈" is the nearest equivalent, not feature parity. — = no direct equivalent, or not verified in the research files. * = a name from memory, not re-verified this time. Prices are list prices in USD as of 2026-12-12.')}
      </p>
    </Panel>
  );
}
