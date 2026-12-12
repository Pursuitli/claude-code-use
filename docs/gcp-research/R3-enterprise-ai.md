# R3 — Google Cloud enterprise AI platform (state as of 2026-12-12)

Method: every `[VERIFIED url]` claim was read on that page on 2026-12-12 (page text fetched directly). `[UNVERIFIED]` = memory or secondary press only. Google renamed this stack twice in 2026 and the docs are mid-migration (old and new names coexist on the same pages), so quote names carefully.

## 0. Renames & gotchas

**The JD phrase decoded.** "The Gemini platform (ADK, Agent Studio, Agent Search), Antigravity, and Gemini Enterprise" maps onto the three pillars on Google Cloud's current "Gemini for business" site: *Work* = the Gemini agent / Gemini Enterprise, *Build* = the Gemini platform, *Code* = Google Antigravity. The site's own FAQ: "The Gemini agent is a single, universal agent for everyday business work… Google Cloud's open agentic platform gives developers APIs, models, and governance tools… Google Antigravity is our agentic development platform built for software engineers." [VERIFIED https://cloud.google.com/gemini]

| Old name | Intermediate name (Next '26, 22 Apr 2026) | Name today | Source |
|---|---|---|---|
| Vertex AI (platform) | Gemini Enterprise Agent Platform | **Gemini platform** ("or, simply Gemini") | [VERIFIED https://docs.cloud.google.com/gemini/platform/name-changes] |
| Vertex AI Studio | Agent Studio on Gemini Enterprise Agent Platform | **Studio** (docs still link "Agent Studio quickstart") | same page; [VERIFIED https://docs.cloud.google.com/gemini/platform/studio] |
| Vertex AI Search | Agent Search on Gemini Enterprise Agent Platform | **Agent search on the Gemini platform** | name-changes page; product page says "Agent Search on Gemini platform (formerly Vertex AI Search)" [VERIFIED https://cloud.google.com/products/gemini-enterprise-agent-platform/agent-search] |
| Vertex AI Search for Commerce | AI Commerce Search on Gemini for customer experience | same | name-changes page |
| Vertex AI Vector Search / Vector Search 2.0 | Vector Search / **Agent Retrieval** | Vector search in Gemini / Agent retrieval | name-changes page |
| Vertex AI Agent Engine (+ Sessions, Memory Bank, Code Execution) | **Agent Runtime**; Gemini Enterprise Agent Platform Sessions / Memory Bank / Code Execution | Agent runtime; "Gemini platform Sessions", "Gemini platform Memory Bank" | name-changes page; [VERIFIED https://docs.cloud.google.com/gemini/platform/overview] |
| Vertex AI Model Garden | Gemini Enterprise Agent Platform Model Garden | Model garden | name-changes page |
| Gen AI evaluation service on Vertex AI | Gemini Enterprise Agent Platform Evals | (Agent evaluation) | name-changes page |
| Vertex AI Media Studio | Agent Media Studio | Agent Media Studio | name-changes page |
| Vertex AI SDK (`google-cloud-aiplatform`) | Agent Platform SDK `google-cloud-agentplatform` 2.0.1 (18 Sep 2026); IAM roles renamed "Agent Platform User" etc. | same | [VERIFIED https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes] |
| Google Agentspace | Gemini Enterprise (9 Oct 2025) → "Gemini Enterprise app" (Apr 2026) | "classic version of Gemini Enterprise"; new experience = **the Gemini agent** sold as **Gemini for business** plans | Agentspace→Gemini Enterprise Oct 2025 [UNVERIFIED – memory]; "classic version" banner [VERIFIED https://docs.cloud.google.com/gemini/enterprise/docs]; Gemini agent announced 8 Oct 2026 [VERIFIED https://cloud.google.com/blog/products/ai-machine-learning/welcome-to-gemini-at-work-2026] |
| NotebookLM Enterprise | — | **Gemini Notebook for enterprise / for business** | [VERIFIED https://cloud.google.com/gemini/faq] (page still says "NotebookLM" once) |
| Agent Designer (no-code, in the app) vs Agent Studio (low-code, platform) | both existed at Next '26 | Still two things; do not conflate | [VERIFIED https://cloud.google.com/blog/topics/google-cloud-next/google-cloud-next-2026-wrap-up] |
| Dataplex Universal Catalog | — | **Knowledge Catalog** (URL `/dataplex/docs/introduction` redirects to `/knowledge-catalog/docs/introduction`) | [VERIFIED https://docs.cloud.google.com/knowledge-catalog/docs/introduction] |
| Gemini Code Assist IDE extensions | — | "legacy"; superseded by Antigravity IDE extensions | [VERIFIED https://antigravity.google/docs/enterprise] |
| ADK docs at google.github.io/adk-docs | — | 301 → **adk.dev** | [VERIFIED https://adk.dev/] |
| Gemini API docs at ai.google.dev/gemini-api/docs | — | 301 → **aistudio.google.com/docs** | [VERIFIED https://aistudio.google.com/docs/pricing] |
| A2A governance: Google → Linux Foundation (June 2025) | — | Linux Foundation's **Agentic AI Foundation (AAIF)**, Growth Stage project, 27 Aug 2026 | LF June 2025 [UNVERIFIED – memory]; AAIF [VERIFIED https://a2a-protocol.org/latest/blog/] |
| Model tiers Pro / Flash / Flash-Lite | — | Gemini 4 uses element names: **Carbon / Neon / Hydrogen** (+ Argon, deprecated) | [VERIFIED https://aistudio.google.com/docs/models] |

Gotchas:
- When "Gemini platform" replaced "Gemini Enterprise Agent Platform" is not stated on any page read. The 8 Oct 2026 keynote post does not use the term; the 9 Dec 2026 posts and docs (last updated 2026-12-11) do. Release notes and several doc URLs (`/gemini-enterprise-agent-platform/...`) still carry the April name. Treat both as live; say "Gemini platform, formerly Gemini Enterprise Agent Platform, formerly Vertex AI".
- "Gemini Enterprise" is overloaded: (a) the umbrella brand from Next '26, (b) the employee app with Business/Standard/Plus/Frontline editions (now "classic"), (c) the licence name Antigravity binds to. The FAQ states the Agent Platform is **not** included with the app; they are bought separately (seats vs consumption). [VERIFIED https://cloud.google.com/gemini/faq]
- `cloud.google.com/gemini-enterprise` now canonicalises to `cloud.google.com/gemini`; `/products/gemini-enterprise-agent-platform` to `/gemini/platform`. [VERIFIED by fetch]

## 1. Gemini model lineup and pricing

Pricing pages: Gemini Developer API https://aistudio.google.com/docs/pricing ; Google Cloud ("Gemini platform pricing") https://cloud.google.com/gemini-enterprise-agent-platform/generative-ai/pricing (also served at /vertex-ai/generative-ai/pricing). All figures below USD per 1M tokens, standard tier, read from those two pages.

**Gemini 4 (current generation).** Rolled out Oct–Dec 2026: Argon announced ~1 Oct 2026 to trusted cyber defenders [VERIFIED https://blog.google/intl/en-mena/company-news/technology/gemini-4-argon-our-next-era-of-frontier-intelligence/]; on Google Cloud, Carbon GA 10 Nov, Hydrogen GA 12 Nov, Neon GA 18 Nov 2026 [VERIFIED https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes].

| Model (ID) | Positioning (Google's words) | Input | Output | Notes |
|---|---|---|---|---|
| Gemini 4 Carbon (`gemini-4-carbon`) | "most intelligent… long-running agentic coding, knowledge work and science, defensive cybersecurity" | $4.00 | $20.00 | Was $2/$10 on Cloud through 30 Nov 2026 |
| Gemini 4 Neon (`gemini-4-neon`) | "fast reasoning model, quality close to Carbon at faster speeds and lower cost"; the Gemini agent is tuned for it | $3.00 | $15.00 | cache read $0.15 |
| Gemini 4 Hydrogen (`gemini-4-hydrogen`) | "high-throughput, low-latency agentic frontier model" | $1.50 | $7.50 | default model in Antigravity free tier |
| Gemini 4 Argon (`gemini-4-argon`) | first Gemini 4 release | $4.00 | $20.00 | Deprecated on the Gemini API; routes to Carbon after 15 Dec 2026 |

All four: 1M context, 64K max output ("up to 1M with Long Decode"); text, image, audio, video, documents in. [VERIFIED https://cloud.google.com/gemini/platform ; https://aistudio.google.com/docs/models]. Cloud adds ~10% for non-global (regional/jurisdictional) endpoints, Priority tier at 1.8x, Flex/Batch/Deferred at 0.5x, and "Cyber Permissive" variants. [VERIFIED Cloud pricing page]. Rough mapping to the old tiers (my inference, not Google's wording): Carbon ≈ Pro/Ultra slot, Neon ≈ Pro-speed, Hydrogen ≈ Flash.

**Gemini 3.x (previous generation, still widely deployed).**
- Gemini 3.1 Pro Preview: $2.00 in / $12.00 out (≤200K); $4.00 / $18.00 (>200K). Gemini 3 Pro Preview is shut down.
- Gemini 3.8 Flash, 3.7 Flash, 3.6 Flash: introductory $0.75 / $3.75 through 31 Dec 2026, then $1.50 / $7.50 from 1 Jan 2027. Gemini 3.5 Flash: $1.50 / $9.00.
- Gemini 3.5 Flash-Lite: $0.30 / $2.50. Gemini 3.1 Flash-Lite: $0.25 / $1.50. Gemini 3 Flash Preview: $0.50 / $3.00.
- Gemini 2.5 Pro and 2.5 Flash are deprecated on the Gemini API (route to 3.8 Flash and 3.5 Flash-Lite); 2.5 Flash-Lite $0.10 / $0.40 for past users only. [VERIFIED https://aistudio.google.com/docs/pricing ; https://aistudio.google.com/docs/models ; Cloud pricing page]

**Thinking.** Output prices include thinking tokens; Studio exposes "adjustable thinking levels". [VERIFIED https://aistudio.google.com/docs/pricing ; https://docs.cloud.google.com/gemini/platform/studio]

**Live API (real-time voice/video over WebSocket).** Gemini 4 Live (`gemini-4-live`, 128K context), Gemini 3.8 Live and "3.8 Live Extended Thinking", Gemini 4 Live Translate. Price: text $0.75 in / $4.50 out; audio $3.00 in / $12.00 out per 1M tokens. Speech: Gemini Transcribe 1 / Transcribe Live 1; Gemini 3.8 Flash TTS (130 languages) and Flash-Lite TTS. [VERIFIED https://aistudio.google.com/docs/models ; pricing page]

**Image.** Nano Banana 3 (`gemini-nano-banana-3`, GA on Cloud 8 Dec 2026, 1K–8K, ~$0.034 per 1K image), Nano Banana 2.1, Nano Banana 2 (= Gemini 3.1 Flash Image), Nano Banana 2 Lite, Nano Banana Pro (= Gemini 3 Pro Image, $0.134 per 1K/2K image). Original Nano Banana (2.5 Flash Image) shuts down 15 Mar 2027. Imagen 4 is shut down on the Gemini API but still priced on Cloud ($0.04/image). [VERIFIED same pages]

**Video / world / music.** Veo 3.1 on Cloud: $0.40 (video+audio, 720p/1080p), Fast $0.10–0.12, Lite $0.05–0.08; the page labels these "per video" — historically Veo was priced per second, so confirm the unit before quoting. Gemini Omni 1.2 Flash (video generation/editing, GA 5 Nov 2026), Genie 4 (interactive worlds), Lyria 3.5 (music). [VERIFIED Cloud pricing page ; https://aistudio.google.com/docs/models]

**Embeddings.** Gemini Embedding (`gemini-embedding-001`, text): $0.15 per 1M input tokens on Cloud. Gemini Embedding 2 (`gemini-embedding-2`, unified multimodal, Preview on Cloud): text $0.20, image $0.45, audio $6.50, video $12.00 per 1M tokens. [VERIFIED Cloud pricing page]

**Agents-as-models.** Gemini Deep Research / Deep Research Max (previews), "Antigravity Agent" (`antigravity-preview-09-2026`, managed agent in a Linux sandbox), Gemini Robotics ER 2, Gemini Decision 1 (Decisions API). [VERIFIED https://aistudio.google.com/docs/models]

**Grounding prices.** Google Search or Maps grounding on Gemini 3/4: 5,000 queries/month free, then $14 per 1,000. Grounding with your data: $2.50 per 1,000 prompts. [VERIFIED Cloud pricing page]

## 2. The Gemini platform (ex-Vertex AI, ex-Gemini Enterprise Agent Platform)

**Next '26 (22–24 Apr 2026, Las Vegas).** Google announced Gemini Enterprise Agent Platform as "the evolution of Vertex AI"; "all Vertex AI services and roadmap evolutions will be delivered exclusively through the Agent Platform, rather than as a standalone service." [VERIFIED https://cloud.google.com/blog/products/ai-machine-learning/introducing-gemini-enterprise-agent-platform]. Docs now define it as "a unified platform to build, deploy, govern, and optimize enterprise-grade AI agents and model-based solutions" with four pillars. [VERIFIED https://docs.cloud.google.com/gemini/platform/overview]

**Build**
- **Model garden**: "over 200 foundation models". Third-party on the platform today: Anthropic Claude (Opus 5.5, Sonnet 5.5, and "Fable 5.2" are named on the platform page), xAI Grok 4.7, Meta (Muse Ember 1.1 preview, 8 Dec 2026), DeepSeek V4.1 Flash (preview), Gemma 4 open models; OpenAI models "via API", arriving inside the Gemini agent in preview. Google's claim: once live, the only hyperscaler with "all three leading closed source LLMs" in one platform. [VERIFIED https://cloud.google.com/gemini/platform ; https://cloud.google.com/gemini ; https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent ; release notes]. Llama and Mistral availability: listed historically [UNVERIFIED – memory]; the name-changes page still cites "Claude/Llama/Deepseek".
- **Studio (Agent Studio)**: the browser workspace. Two descriptions coexist: prompt design, model comparison, grounding, tuning (the old Vertex AI Studio role) and "a low-code visual canvas for designing, prototyping, and managing agent reasoning loops and workflows", exportable to ADK. It can deploy a prompt as a web app. [VERIFIED https://docs.cloud.google.com/gemini/platform/studio ; overview page ; Next wrap-up]
- **Agent Development Kit (ADK)**: open-source, model-agnostic, code-first framework. Languages: Python (`google-adk`), TypeScript (`@google/adk`), Go (`google.golang.org/adk/v2`), Java, Kotlin. [VERIFIED https://adk.dev/]. Versions today: Python **2.16.1** (uploaded 10 Dec 2026) [VERIFIED https://pypi.org/project/google-adk/]; TypeScript **2.6.0** [VERIFIED https://www.npmjs.com/package/@google/adk]. Concepts: LLM agents; workflow agents (sequential, parallel, loop) and custom agents; **graph workflows (new in ADK 2.0)** with routes, human input, retries; multi-agent routing and delegation; tools (function, MCP, OpenAPI, Google Search grounding); A2A expose/consume; sessions (with rewind), state, events, memory, artifacts, context compression and caching; callbacks and plugins; evaluation with user and environment simulation; observability; live voice agents; models beyond Gemini (Claude, OpenAI, Gemma, via LiteLLM/Ollama/Apigee AI Gateway). Deployment targets: Agent Runtime, Cloud Run, GKE, or any container. [VERIFIED https://adk.dev/]. Scale claim: "more than six trillion tokens are processed monthly on Gemini models through ADK" (April 2026). [VERIFIED introducing-gemini-enterprise-agent-platform post]
- **Managed Agents API** (Agents API + Interactions API): config-driven, REST-first agents in a managed sandbox, no framework code. [VERIFIED overview page]
- **Agent Garden**: prebuilt agents and templates. **CodeMender**: autonomous code-security agent. **RAG Engine**; **Vector Search**; **Agent Retrieval** (ex-Vector Search 2.0). [VERIFIED overview and name-changes pages]
- **Agent Search**: out-of-the-box search and RAG over websites, structured and unstructured data; exposes Layout Parser, ranking, grounded-generation and check-grounding APIs for DIY RAG; vertical variants for commerce, media, healthcare; connectors to Jira, Confluence, Salesforce. Relationship to keep straight: Agent Search is the retrieval engine; Gemini Enterprise (the app) is the packaged employee product built on that lineage. [VERIFIED https://cloud.google.com/products/gemini-enterprise-agent-platform/agent-search]

**Scale**
- **Agent Runtime** (ex-Agent Engine): managed serverless runtime; "sub-second cold starts", multi-day long-running agents; hosts ADK, LangChain, LangGraph, LlamaIndex, AG2 and A2A agents. **Sessions** (history, custom session IDs), **Memory Bank** (long-term memories, Memory Profiles; own console page since 6 Nov 2026), **Code Execution**, Example Store. [VERIFIED https://docs.cloud.google.com/gemini/platform/scale ; release notes]
- **Agent Sandbox** (GA Dec 2026): isolated execution with bring-your-own-container, computer use, snapshot API, shell. [VERIFIED https://cloud.google.com/blog/products/ai-machine-learning/sharing-the-latest-updates-in-gemini-this-month]
- **Deferred tier / Deferred scheduling**: up to 50% off for non-urgent agent work; ADK support from google-adk v2.10.0 (16 Nov 2026). **Provisioned Throughput**: per-GSU commitments (1 week $7.14, 1 year $2.74 global, as listed); a single PT commitment can cover a `us` or `eu` jurisdiction. [VERIFIED Cloud pricing page ; https://docs.cloud.google.com/gemini/platform/resources/data-residency]

**Govern**
- **Agent Identity**: per-agent cryptographic identity "based on the SPIFFE standard"; not shareable, not impersonable, no long-lived keys (contrast with service accounts); supported on Agent Runtime, Gemini Enterprise, Cloud Run, GKE. [VERIFIED https://docs.cloud.google.com/gemini-enterprise-agent-platform/govern/agent-identity-overview]
- **Agent Registry**: catalogue of agents, tools, MCP servers and (GA Dec 2026) skills. **Agent Gateway**: policy enforcement point for agent-to-tool and agent-to-agent traffic, works with Model Armor; still Preview for GKE, cross-cloud and load-balancer modes. **Semantic Governance Policy** (GA Dec 2026), **Agent Anomaly Detection** (GA Dec 2026), **Verify AI** (AI-image detection + C2PA, GA 9 Dec 2026). [VERIFIED overview page ; release notes ; latest-updates post]

**Optimize**: Agent evaluation (multi-turn autoraters, online evaluation on live traffic), Agent Simulation (synthetic users, virtualised tools), Observability (Unified Trace Viewer; Cloud Trace/Logging/Monitoring), Agent Optimizer (prompt refinement from failure clusters). [VERIFIED overview page ; introducing post]

**Protocols.**
- **A2A (Agent2Agent)**: open agent-to-agent protocol, Apache 2.0, now copyright The Linux Foundation and a Growth Stage project of the Agentic AI Foundation (27 Aug 2026); spec **v1.0**; six official SDKs (Python, Go, Java, JS, .NET, Rust), "170+ community partners"; `a2a-sdk` Python 1.4.1. Positioning line from the site: "MCP connects an agent to tools, APIs, and data. A2A connects it to other agents. Use both." [VERIFIED https://a2a-protocol.org/latest/ ; https://a2a-protocol.org/latest/blog/ ; https://pypi.org/project/a2a-sdk/]
- **Google-managed remote MCP servers**: HTTPS endpoints of the form `https://<service>.googleapis.com/mcp`, including BigQuery, AlloyDB, Spanner, Cloud SQL, Bigtable, Firestore, Agent Search, Agent Registry, Apigee API hub, Compute Engine, GKE, Cloud Run, Cloud Logging/Monitoring/Trace, Security Command Center (preview), Maps Grounding Lite, and Workspace (Gmail, Drive, Docs, Sheets, Slides, Calendar, Chat). [VERIFIED https://docs.cloud.google.com/mcp/supported-products]
- **MCP Toolbox for Databases** (open-source MCP server for databases, ex "Gen AI Toolbox"): [UNVERIFIED – memory; GitHub and the old docs URL were not reachable today].

**Data terms.**
- Training: "Google won't use your data to train or fine-tune any AI/ML models without your prior permission or instruction", covering GA and pre-GA managed models. Zero data retention needs customer action: abuse-monitoring prompt logging exception, no Google Search grounding (stores queries up to 3 days; use Web Grounding for Enterprise instead), Maps grounding stores 30 days, Interactions API defaults to `store=true`. [VERIFIED https://docs.cloud.google.com/gemini/platform/resources/zero-data-retention]
- Residency: data at rest stays in the chosen location; ML processing location follows the endpoint; global endpoints give no residency guarantee; `us` and `eu` jurisdictional multi-region endpoints keep processing in-jurisdiction (EU excludes UK and Switzerland). [VERIFIED https://docs.cloud.google.com/gemini/platform/resources/data-residency]

## 3. Gemini Enterprise / Gemini for business / the Gemini agent

**History.** Gemini Enterprise launched 9 Oct 2025 as the successor to Agentspace [UNVERIFIED – memory]. At Next '26 it became the umbrella ("an end-to-end system for the agentic era") containing the Agent Platform and the **Gemini Enterprise app**. [VERIFIED https://cloud.google.com/blog/products/ai-machine-learning/the-new-gemini-enterprise-one-platform-for-agent-development]. On 8 Oct 2026 (Gemini at Work) Thomas Kurian introduced **the Gemini agent**, "a single, universal agent for work"; on 9 Dec 2026 it began a phased global rollout with self-serve plans. [VERIFIED welcome-to-gemini-at-work-2026 ; https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent]

**What the Gemini agent is.** One cloud-hosted agent reachable from web, mobile, CLI, Workspace, Microsoft 365 and Slack; persistent execution, scheduled and event-driven tasks; dynamic sub-agents; reusable **skills** and a skills registry; four memory types; dynamic model routing across Gemini 4 Neon/Argon/Hydrogen, with admin opt-in to Claude Opus 5.5 / Sonnet 5.5 and OpenAI in preview. **Minis** (preview): personal minis act for one user; team minis get their own Workspace account and `name@agents.company.com` address. [VERIFIED both posts]

**Current plans** [VERIFIED https://cloud.google.com/gemini/pricing]
- Team Standard: from $20/seat/month (30-day trial, up to 5 seats); Team Premium: from $100, 5x usage; up to 200 seats.
- Enterprise: from $30/seat/month, pooled quota, residency/compliance, unlimited seats.
- Pay-as-you-go: $0 seat fee, consumption billed; Flexible Savings Plans.
- Workspace customers get the Gemini agent in their Workspace plan. Existing Gemini Enterprise contracts and pricing are unchanged.

**Classic editions (still what most existing customers hold)**: Business (≤500 users per docs; marketing FAQ says ≤300; SaaS at business.gemini.google, 25 GiB/user), Standard (30 GiB), Plus (75 GiB), Pay-as-you-go, Frontline (add-on, ≥150 Standard/Plus users, 2 GiB, admin-provisioned agents only). [VERIFIED https://docs.cloud.google.com/gemini/enterprise/docs/editions]. List prices of $21 (Business) and $30 (Standard/Plus) per seat/month appeared in search snippets of Google pages; today's pages show only "from $30". [UNVERIFIED – search snippet]. Third-party agents, Agent Marketplace and Data Insights need Standard/Plus. [VERIFIED https://cloud.google.com/gemini/faq]

**Prebuilt agents**: Deep Research, Gemini Notebook for enterprise (ex-NotebookLM Enterprise; also sold standalone, up to 5,000 licences self-serve), Data Insights agent (preview). **No-code**: Agent Designer (schedule- or trigger-based agents with a visual flow). **Bring your own**: publish from Agent Platform/ADK, or connect external agents over A2A. [VERIFIED FAQ ; Next wrap-up]

**Connectors**: Google Workspace, Microsoft (OneDrive, Outlook, SharePoint, Entra ID, Teams), ServiceNow, Jira, Confluence, Salesforce, Slack, BigQuery, Databricks, Snowflake, Postgres. Federated (query in place) vs ingested (indexed) modes; ACL/identity sync for document-level permissions. [VERIFIED FAQ ; https://docs.cloud.google.com/gemini/enterprise/docs/connectors/introduction-to-connectors-and-data-stores ; Gemini-at-Work post]. Dec 2026: 20+ validated **partner plugins** (MCP connector + vendor-written skills) and "300+ MCP connectors": Adobe, Airtable, Atlassian, Box, Datadog, D&B, GitHub, HubSpot, Linear, Lovable, monday.com, MongoDB, Neo4j, Oracle (NetSuite), Pendo, Quantum Metric, S&P Global, Salesforce, ServiceNow, Slack, Smartsheet, Stripe, Supermetrics, Workday, Zendesk, ZoomInfo. SAP appears as a zero-copy federation source, not in the plugin list. [VERIFIED https://cloud.google.com/blog/topics/partners/introducing-partner-plugins ; Next wrap-up]

**Governance**: unified admin console (inspect/block every agent, connector, skill, plugin; model availability; live spend), Google Cloud Identity + Microsoft Entra ID + Okta, per-task micro-VM sandboxes, Agent Gateway, Model Armor in all editions, approval checkpoints, audit attribution to the agent identity. [VERIFIED whats-new-gemini-agent ; FAQ]

**Versus Workspace Gemini**: the Gemini app in Workspace is the everyday assistant over Workspace data, included in Workspace; Gemini Enterprise spans non-Google systems, hosts Google, custom and partner agents, and offers HIPAA/residency controls. [VERIFIED FAQ]

## 4. Google Antigravity

- **What**: Google's "agentic development platform". Launched 18 Nov 2025 as an agent-first IDE with an **Agent Manager** surface for running multiple agents and reviewing their **artifacts**. [VERIFIED https://antigravity.google/blog/ ; https://antigravity.google/blog/introducing-google-antigravity-2/]
- **Antigravity 2.0** (19 May 2026, I/O): a standalone desktop app with no IDE, plus **Antigravity CLI (`agy`)**, **Antigravity SDK**, IDE extensions (20 Aug 2026: VS Code, Visual Studio, JetBrains, Android Studio, Zed, Xcode, Eclipse) and a web app with remote cloud agents. Features: dynamic subagents, async tasks, JSON hooks, scheduled tasks, projects spanning several folders, `/goal`, `/grill-me`, `/schedule`, `/browser` (browser agent now explicit), `/swarm`, voice mode, Remote Control, custom agents, plugin marketplace (29 Oct 2026), MCP Apps, "Antigravity for Knowledge Work" (9 Nov 2026). Desktop app version referenced in docs: v2.38.0+. [VERIFIED same pages ; https://antigravity.google/docs/plans/]
- **Models**: Gemini 4 Carbon/Neon/Hydrogen/Argon, Gemini 3.x Flash, 3.1 Pro, "Orchestrator" (Carbon planner + Hydrogen executor), Claude Sonnet 5.5 and Opus 5.5. [VERIFIED https://antigravity.google/pricing]
- **Pricing**: Individual $0 (Gemini 4 Hydrogen, weekly quota); Google AI Pro and Ultra give higher 5-hourly quotas (consumer prices not on the page; press reports $20 Pro, $100 and $200 Ultra [UNVERIFIED – secondary]); personal Google accounts only. **Business via Google Cloud**: Gemini Enterprise Standard/Plus seats from $30/seat/month with pooled seat credits ($10 Standard, $15 Plus per month) or Pay-as-you-go with $0 seat fee; Google Cloud ToS, spend caps, admin controls; third-party models need admin opt-in and bill per token. [VERIFIED https://antigravity.google/pricing]
- **Enterprise**: sign-in with Google Cloud SSO, Workforce Identity Federation or ADC; VPC Service Controls; regional residency for first-party models, third-party inference only in global/us/eu; the standalone Antigravity IDE is not supported for enterprise; no BYOK for enterprise. [VERIFIED https://antigravity.google/docs/enterprise/ ; plans page]
- **Related tools**: Gemini Code Assist IDE extensions are called "legacy" in Antigravity docs. The Antigravity CLI stores settings under `~/.gemini/antigravity-cli/`, i.e. it descends from Gemini CLI. [VERIFIED enterprise docs]. Current status of Gemini CLI as a separate product, Jules (async GitHub coding agent) and Firebase Studio (browser app-building IDE): [UNVERIFIED – not confirmed on a live page today; one secondary source says the Gemini CLI free plan ended 18 Jun 2026].

## 5. Connecting agents to enterprise data

- **Knowledge Catalog** (ex-Dataplex): unifies technical metadata and business semantics into a "context graph" used to ground agents; enabled by default in the Gemini agent (preview). Google's own benchmark: agents grounded in it are "nearly 4x more accurate, up to 33% lower latency, up to 75% fewer tokens". Reads metric definitions from Databricks, dbt, LookML, SAP. [VERIFIED https://docs.cloud.google.com/knowledge-catalog/docs/introduction ; whats-new-gemini-agent ; Gemini-at-Work post]
- **Conversational Analytics API** (`geminidataanalytics.googleapis.com`): build data agents over BigQuery, Looker, Data Studio, and (preview) AlloyDB, Spanner, Cloud SQL; replaces the deprecated Data QnA API. [VERIFIED https://docs.cloud.google.com/gemini/data-agents/conversational-analytics-api/overview]
- **Agentic Data Cloud / borderless lakehouse**: zero-copy federation to Palantir, Salesforce Data360, SAP, ServiceNow, Workday; in-place natural-language querying of Databricks and Snowflake from the Gemini agent (preview, 9 Dec 2026). [VERIFIED Next wrap-up ; whats-new-gemini-agent]
- **Managed MCP servers** for BigQuery, AlloyDB, Spanner, Cloud SQL, Bigtable, Firestore, Apigee API hub (see §2). **Looker**: plugin to build and query Looker from Antigravity (post title seen, body not read). [VERIFIED https://docs.cloud.google.com/mcp/supported-products ; link on whats-new post]
- AlloyDB AI natural language, Spanner Graph / GraphRAG, Apigee as API-to-MCP gateway, Application Integration connectors: [UNVERIFIED – memory; no live page read today]. Apigee AI Gateway is named as an ADK model connector. [VERIFIED https://adk.dev/]

## 6. Security and governance

- **Model Armor**: screens prompts and responses for prompt injection/jailbreaks, harmful content, sensitive data (via **Sensitive Data Protection**), documents; works for models on any cloud; token-based pricing; standalone or inside Security Command Center; built into Agent Gateway and all Gemini Enterprise editions. [VERIFIED https://docs.cloud.google.com/model-armor/overview ; FAQ]
- **AI Protection (Security Command Center)**: AI asset inventory, vulnerability and secret findings for agents on Agent Runtime, threat detection, AI Security dashboard. SCC Enterprise tier shuts down 21 May 2027 (moves to Premium). [VERIFIED https://docs.cloud.google.com/security-command-center/docs/ai-protection-overview]
- **Agent identity and access**: SPIFFE-based Agent Identity, Agent Registry, Agent Gateway, Semantic Governance Policy, Agent Anomaly/Threat Detection (§2). Memory Bank and Sessions permissions were removed from broad IAM roles on 7 Dec 2026 (breaking change). [VERIFIED release notes]
- **Controls on Gemini Enterprise Standard/Plus**: data residency, Cloud Audit Logs, CMEK via Cloud KMS, VPC Service Controls, FedRAMP and HIPAA, document-level ACLs. Agent Search: HIPAA, ISO 27000-series, SOC 1/2/3, Access Transparency being expanded. [VERIFIED https://cloud.google.com/gemini/faq ; agent-search page]
- **Indemnification**: two-pronged generative AI IP indemnity (training data; generated output), announced 12 Oct 2023. [VERIFIED https://cloud.google.com/blog/products/ai-machine-learning/protecting-customers-with-generative-ai-indemnification]. Whether current Service Specific Terms extend it unchanged to third-party models and agents: [UNVERIFIED].
- **SAIF**: Google's Secure AI Framework, practitioner guidance incl. securing agents. [VERIFIED https://saif.google/]
- **Agentic Defense**: Google Threat Intelligence + Security Operations + Wiz. [VERIFIED Next wrap-up]

## 7. Partner motion

- **$750 million innovation fund** for partners (models, tools, engineering support, incentives) announced at Next '26. [VERIFIED https://cloud.google.com/blog/topics/google-cloud-next/google-cloud-next-2026-wrap-up]. "120,000-partner ecosystem": [UNVERIFIED – secondary].
- **Agent Marketplace / Agent Gallery**: partners sell agents directly inside Gemini Enterprise; launched with 70+ partner-built agents (Accenture, Adobe, Atlassian, Deloitte, Lovable, Oracle, Palo Alto Networks, Replit, S&P Global, Salesforce, ServiceNow, Workday). "Thousands" of partner agents in Google Cloud Marketplace. [VERIFIED Next wrap-up ; https://cloud.google.com/blog/topics/google-cloud-next/welcome-to-google-cloud-next26]
- **AI Solution Finder** is the current discovery surface for partner plugins/agents (named in Oct and Dec 2026 posts). "AI Agent Finder" was the 2025 name [UNVERIFIED – memory].
- **Forward-deployed engineers**: Google Cloud FDE teams work alongside Accenture, Capgemini, Cognizant, Deloitte, HCLTech, PwC and TCS; SIs have "more than 330,000 consultants trained on Google Cloud AI". Early model access programme for Accenture, BCG, Deloitte, McKinsey. [VERIFIED welcome-to-google-cloud-next26]
- **GSI commitments**: Accenture set up a dedicated "Gemini Enterprise Business Group"; consulting partners put "more than a hundred thousand" staff through Gemini hackathons in one month (Oct 2026). [VERIFIED welcome-to-gemini-at-work-2026]
- **Salesforce**: expanded partnership 9 Dec 2026 ("Salesforce in Gemini", Slack and Tableau integrations). [VERIFIED whats-new-gemini-agent]
- How a partner ships: build on ADK → deploy to Agent Runtime → register in Agent Registry → publish to Gemini Enterprise or list in Agent Marketplace; or expose an external agent over A2A; or ship a plugin (MCP connector + skills) reviewed by Google. [VERIFIED FAQ ; partner-plugins post]. Validation programme names and tiers: [UNVERIFIED].

## 8. Customer examples (all quoted from Google posts)

1. **BNP Paribas** (banking): Gemini Enterprise in LLM@CIB assistant for 65,000+ employees, credit memos. [VERIFIED welcome-to-gemini-at-work-2026]
2. **Bradesco** (banking, Brazil): document review from 1 hour to 5 minutes, 60% fewer risk inconsistencies, >10% financial efficiencies. [same]
3. **SOMPO** (insurance, Japan): 10,000+ custom agents across 34,000 employees; model development from one week to one day. [same]
4. **Wesfarmers** (retail, Australia): Bunnings internal agent saved 500,000 staff hours; shopping agents up to 3x conversion at Kmart and Officeworks. [same]
5. **Ulta Beauty** (retail, US): shopping assistant over 30,000 products, 3x digital conversion. [same]
6. **AirAsia Next** (aviation/digital, APAC): Gemini agent across BigQuery, source repos and Workspace, monitoring production data and producing fixes. [VERIFIED whats-new-gemini-agent]
7. **Carrier** (manufacturing): Semantic Governance Policy as a single gateway-level control point for a multi-agent data assistant. [VERIFIED sharing-the-latest-updates-in-gemini-this-month]
8. **Payhawk** (fintech): expense submission time cut by over 50% using Memory Bank. **Orange Spain**: 1,000+ custom agents. **BBVA**: turning staff expertise into reusable skills. **PayPal**: 10 million multi-model requests routed weekly. [VERIFIED introducing-gemini-enterprise-agent-platform ; Gemini-at-Work ; whats-new posts]

Scale figures for the interview: "nearly 500 Google Cloud customers each processed more than one trillion tokens" in the last year; "nearly 80% of all Google Cloud customers are using our AI products"; "nearly 90% of the Fortune 100 use Gemini Enterprise". [VERIFIED welcome-to-gemini-at-work-2026]

## Open items to re-check before publishing
- Exact date and announcement of the "Gemini platform" name.
- Agent Runtime, Sessions and Memory Bank unit prices (not read).
- Veo pricing unit (per video vs per second).
- Consumer Google AI Pro/Ultra prices; status of Gemini CLI, Jules, Firebase Studio.
- MCP Toolbox for Databases, AlloyDB AI NL, Spanner Graph, Apigee MCP, Application Integration current names.
- The release-notes page showed an entry dated 15 Dec 2026 (after today); dates on that page may be scheduled or mis-rendered.
