# R4 — Competitors of Google Cloud in Data & AI

Research date: 2026-12-12. Scope: Databricks, Snowflake, AWS, Microsoft, OpenAI, Anthropic, head-to-heads, Google Cloud's real position.

**How to read the tags.** `[VERIFIED url]` = I fetched that page in this session and saw the fact on it. `[UNVERIFIED – secondary: url]` = seen only in a search-result summary of that URL, not on the fetched page. `[UNVERIFIED – from memory]` = stable background knowledge, not re-checked. Vendor pages are evidence of names and list prices, not of quality claims. Disclosure: this file was written by an Anthropic model; the Anthropic section sticks to filed or published numbers, and the one market-share study that flatters Anthropic comes from one of its investors (flagged where used).

---

## 0. Renames & gotchas (read first)

| Old name you may remember | Current name (Dec 2026) | Evidence |
|---|---|---|
| Vertex AI | **Gemini Enterprise Agent Platform** (announced Cloud Next, 22 Apr 2026; Vertex AI Studio → Agent Studio, Agent Engine → Agent Runtime) | [UNVERIFIED – secondary: https://cloud.google.com/blog/products/ai-machine-learning/introducing-gemini-enterprise-agent-platform] |
| Google Agentspace | **Gemini Enterprise** (plans now Team / Enterprise / Pay-as-you-go) | [VERIFIED https://cloud.google.com/gemini-enterprise] |
| Azure AI Studio / Azure AI Foundry | **Microsoft Foundry** | [VERIFIED https://azure.microsoft.com/en-us/products/ai-foundry] |
| Amazon SageMaker (the ML service) | **SageMaker AI**; "Amazon SageMaker" now means the whole data+AI platform (Unified Studio, Lakehouse, Catalog built on DataZone) | [VERIFIED https://aws.amazon.com/sagemaker/] |
| Amazon QuickSight / Q Business / "Quick Suite" | **Quick** (the page calls it "AWS Quick"; Amazon's re:Invent briefing says "Amazon Quick") | [VERIFIED https://aws.amazon.com/quick/] [VERIFIED https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates] |
| Snowflake Intelligence | **Snowflake CoWork** | [UNVERIFIED – secondary: https://siliconangle.com/2026/06/02/ai-agents-open-data-governance-take-center-stage-snowflake-summit/] |
| Cortex Code | **CoCo** | same source; CoWork/CoCo used in Snowflake's Q3 results [VERIFIED https://itbrief.com.au/story/snowflake-raises-outlook-as-ai-products-drive-growth] |
| Databricks Mosaic AI | **Agent Bricks** / **Unity AI Gateway** / "AI Runtime" (the pricing page no longer lists Mosaic AI) | [VERIFIED https://www.databricks.com/product/pricing] |
| AI/BI Genie | **Genie One** (business users), **Genie Code** (coding agent), Genie Agents | [VERIFIED https://www.flexera.com/blog/perspectives/databricks-data-ai-summit-2026-recap-genie-one-ltap-lakehouse-rt-and-every-major-launche/] |
| Delta Live Tables / Workflows | **Lakeflow** Pipelines / Jobs / Connect | [VERIFIED https://www.databricks.com/product/pricing] |
| Claude 4.x lineup | **Claude Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5** (Mythos = limited access) | [VERIFIED https://platform.claude.com/docs/en/about-claude/models/overview] |
| GPT-5.x | **GPT-6 family** (GPT-6.3 Astra, GPT-6 Sol/Luna/Terra…) | [VERIFIED https://aws.amazon.com/bedrock/openai/] |

Gotchas that change the usual interview answers:

1. **OpenAI is no longer Azure-only.** OpenAI models and Codex are listed as generally available on Amazon Bedrock [VERIFIED https://aws.amazon.com/bedrock/openai/]. Microsoft's right of first refusal on OpenAI compute reportedly ended in Oct 2025 [UNVERIFIED – secondary: https://www.tomshardware.com/tech-industry/artificial-intelligence/openai-and-microsofts-alliance-fractures-as-cloud-exclusivity-deal-ends-azures-single-provider-monopoly-for-chatgpt-is-officially-over].
2. **Claude is sold on all three hyperscalers** (Bedrock, Google Cloud, Microsoft Foundry) plus a "Claude Platform on AWS" [VERIFIED https://platform.claude.com/docs/en/about-claude/models/overview].
3. **Gemini is sold inside Databricks and Snowflake.** Committed Databricks spend can be applied to OpenAI, Anthropic and Gemini tokens via Unity AI Gateway [VERIFIED flexera URL above].
4. **Google Cloud's headline 103% growth includes TPU hardware sales**, which Alphabet does not break out (see §7).
5. **Anthropic is now a listed company** (Nasdaq: ANT, first trade 19 Nov 2026) [UNVERIFIED – secondary: https://thenextweb.com/news/anthropic-shares-close-17-above-their-ipo-price-on-first-day-of-trading].
6. **Azure HorizonDB is real and GA** (distributed Postgres); "Fabric HorizonDB" is public preview [VERIFIED https://azure.microsoft.com/en-us/blog/microsoft-ignite-2026-whats-new-in-azure-the-platform-purpose-built-for-ai/].
7. **Region count is no longer a Google weakness against AWS**: Google 43 regions / 130 zones; AWS 40 regions / 127 AZs. Azure remains far ahead on count (§7).

---

## 1. Databricks

**Product map.** "Data Intelligence Platform": Lakeflow (Jobs, Pipelines, Connect, 100+ connectors, ZeroBus Ingest); Databricks SQL (classic and serverless) plus a new real-time warehouse type **Lakehouse//RT** (beta); **Lakebase** (serverless Postgres, GA, from the Neon acquisition [UNVERIFIED – from memory]); **Unity Catalog** (governance, now with Business Glossary/Domains/Metrics in preview); **Unity AI Gateway** (GA: budgets, routing, MCP registry); **Agent Bricks** (GA agent platform); **Genie One** / **Genie Code** (GA); **CustomerLake** (CDP) and **Lakewatch** (SIEM); **OpenSharing** (Delta Sharing successor at the Linux Foundation); announced **LTAP** ("lake transactional/analytical processing", coming soon) [VERIFIED https://www.flexera.com/blog/perspectives/databricks-data-ai-summit-2026-recap-genie-one-ltap-lakehouse-rt-and-every-major-launche/].

**Architecture (≈130 words).** Databricks separates a vendor-run control plane from compute that runs either in the customer's cloud account (classic) or in Databricks' account (serverless). Data sits as open-format files (Delta Lake, and Iceberg) in the customer's own object storage — S3, ADLS or GCS. Spark is the general engine; **Photon**, a C++ vectorised engine, accelerates SQL [UNVERIFIED – from memory]. Unity Catalog is the single metastore and permission layer for tables, files, models and now AI traffic; it was open-sourced in June 2024, the same month Databricks bought Tabular (the Iceberg founders) [UNVERIFIED – from memory]. Managed Iceberg v3 tables are GA and the summit recap says v3 "unifies the data file layer across Delta and Iceberg", with Iceberg v4 targeted for Q4 2026 [VERIFIED flexera URL above]. The key consequence: the customer owns the storage, so egress and exit costs are lower than with a proprietary warehouse.

**Pricing.** Pay per **DBU** (per-second billing) plus, on classic compute, the cloud VM bill. "Starting at" list prices: Data Engineering $0.15/DBU; Data Warehousing (SQL) $0.22/DBU; Interactive $0.40/DBU; AI $0.07/DBU; Genie $0.07/DBU beyond free usage; Lakebase $0.069 per capacity unit; CustomerLake $0.35/DBU. Azure Databricks is priced by Microsoft. Commitment discounts exist but percentages are not published [VERIFIED https://www.databricks.com/product/pricing]. Serverless SQL is commonly quoted near $0.70/DBU in US regions [UNVERIFIED – from memory].

**Strengths.** Best-in-class for data engineering and ML on open formats; one catalog over data and AI; neutral across three clouds; fast product cadence; model-neutral (OpenAI, Anthropic and Gemini all native).
**Weaknesses.** Cost is hard to forecast (DBU × SKU × cloud VM); platform breadth creates complexity and needs skilled engineers; BI/warehouse heritage is younger than Snowflake's or BigQuery's; feature parity lags on Google Cloud — Lakebase only became GA on Google Cloud in Nov 2026, initially in five regions [UNVERIFIED – secondary: https://databricks.com/blog/lakebase-postgres-now-generally-available-google-cloud]; still private, so figures are self-reported run-rates.

**Typical customer.** Engineering-led enterprises with heavy Spark/ML, multi-cloud estates, and a preference for owning their storage. 20,000+ organisations; 70% of the Fortune 500 [VERIFIED https://www.databricks.com/company/newsroom/press-releases/databricks-grows-80-yoy-surpasses-7b-revenue-run-rate-scales].

**Scale.** Revenue run-rate **>$7B**, growing **>80%** YoY in Q2 2026; **$5B round at $190B valuation** (13 Aug 2026, led by Coatue); data-warehousing product >$1.5B run-rate growing >100%; Lakebase >$100M run-rate; 1,000+ customers above $1M; positive adjusted free cash flow over 12 months [VERIFIED same URL]. Net retention was ">140%" at the Feb 2026 update [VERIFIED https://www.databricks.com/company/newsroom/press-releases/databricks-grows-65-yoy-surpasses-5-4-billion-revenue-run-rate].

**Partner / Google angle.** Azure Databricks is a first-party Microsoft service (sold on the Azure price list) — a structural advantage Google does not have. On Google Cloud it is a marketplace ISV that drives GCS/compute consumption and competes head-on with BigQuery. Gemini models have been native in Databricks since 2025 [UNVERIFIED – secondary: https://www.databricks.com/company/newsroom/press-releases/databricks-announces-strategic-ai-partnership-google-cloud-bring]. Big SI practices (Accenture, Deloitte, etc.) are a major channel [UNVERIFIED – from memory].

---

## 2. Snowflake

**Product map.** Core warehouse (virtual warehouses incl. Gen2; **Adaptive Compute** "GA soon"); Iceberg tables with **Iceberg v3 GA (May 2026)**; **Horizon Catalog** (described as powered by Apache Polaris) with **Horizon Context** in private preview; **Openflow** (ingestion, GA); **Datastream** (preview); **Cortex Training** (preview) [VERIFIED https://atlan.com/know/snowflake/summit-2026-announcements/]. **Snowflake Postgres** went GA on 24 Feb 2026, built on Crunchy Data [UNVERIFIED – secondary: https://docs.snowflake.com/en/release-notes/2026/other/2026-02-24-snowflake-postgres-ga]. AI layer: Cortex AI functions, Cortex Agents, **CoWork** (knowledge-worker agent, formerly Snowflake Intelligence) and **CoCo** (coding agent, formerly Cortex Code); CoWork had 8,500+ accounts in Q3 [VERIFIED https://itbrief.com.au/story/snowflake-raises-outlook-as-ai-products-drive-growth]. Also Snowpark (Python/Java in-warehouse), Marketplace and zero-copy data sharing [UNVERIFIED – from memory].

**Architecture (≈120 words).** Three layers [UNVERIFIED – from memory, long-stable]: (1) storage — data is reorganised into compressed, columnar, immutable **micro-partitions** (roughly 50–500 MB uncompressed) in Snowflake-managed object storage; (2) compute — independent **virtual warehouses** (T-shirt-sized clusters, XS = 1 credit/hour, doubling per size) that can be started, suspended and multi-clustered without touching storage; (3) **cloud services** — metadata, optimiser, security, transactions. It runs on AWS, Azure and Google Cloud with the same SQL surface, which is the cross-cloud selling point. Historically storage was proprietary; Iceberg tables and the Polaris/Open Catalog work are Snowflake's answer to lock-in criticism. Governance is in Horizon.

**Pricing.** Credits. On-demand per credit, AWS US East: **Standard $2.00, Enterprise $3.00, Business Critical $4.00**; AWS Singapore: **$2.50 / $3.70 / $5.00**. Storage $23/TB-month (US East), $25 (Singapore). Serverless features bill per second in credits [VERIFIED https://snowflake.com/pricing/pricing-guide]. From 1 Apr 2026 AI features reportedly bill in separate "AI credits" at a flat rate regardless of edition [UNVERIFIED – secondary: https://medium.com/towards-data-engineering/breaking-down-snowflakes-ai-pricing-overhaul-credits-caching-and-cost-strategy-bde56f48f53f].

**Strengths.** Easiest warehouse to run (near-zero tuning); strong concurrency isolation; identical experience across clouds; data sharing/Marketplace network effect; loved by SQL analysts.
**Weaknesses.** Still GAAP loss-making (operating margin −12.9% in Q3) [VERIFIED itbrief URL]; credits make idle or badly-sized warehouses expensive; weaker than Databricks for heavy ML/streaming; it owns no cloud or frontier model, so it pays hyperscalers and model vendors for both.

**Typical customer.** Analytics- and SQL-led enterprises, financial services, retail, media; 841 Forbes Global 2000 customers [VERIFIED itbrief URL]; ~12,600 customers [UNVERIFIED – secondary: https://investors.snowflake.com/news/news-details/2026/Snowflake-and-OpenAI-Forge-200-Million-Partnership-to-Bring-Enterprise-Ready-AI-to-the-Worlds-Most-Trusted-Data-Platform/default.aspx].

**Scale (Q3 FY27, quarter to 31 Oct 2026).** Product revenue **$1.68B, +45%**; total $1.74B; **NRR 129%**; RPO $9.57B; 906 customers above $1M; FY27 product revenue guide $6.232B [VERIFIED itbrief URL].

**Partner / model angle.** $200M deals with both Anthropic and OpenAI; Gemini 3 native in Cortex since Jan 2026 [UNVERIFIED – secondary: https://www.theregister.com/2026/01/06/snowflake_google_gemini_support/]. Multi-billion-dollar Azure commitment over ~5 years; >$3B annual AWS Marketplace transactions; first-party service on Oracle OCI [VERIFIED itbrief URL]. Note what is absent from that list: no comparable Google Cloud headline — Snowflake's gravity is on AWS and Azure.

---

## 3. AWS

**Product map.** Storage: S3, **S3 Tables** (managed Iceberg). Warehouse: **Redshift** (Serverless, RA3). Query: **Athena** (preview of a DuckDB-powered engine). Catalog/governance: Glue Data Catalog, Lake Formation, **SageMaker Catalog** (built on DataZone). Processing: Glue, EMR. Streaming: Kinesis, MSK. Unified workspace: **SageMaker Unified Studio** + **SageMaker Lakehouse**. ML: **SageMaker AI**. BI/assistant: **Quick**. Databases: Aurora (PostgreSQL branching in preview), **Aurora DSQL**, DynamoDB. GenAI: **Bedrock** (300,000+ organisations run inference), **Bedrock AgentCore** ("tens of thousands" of customers), Bedrock Gateway (gated preview), **Kiro** (coding agent), own model **Amazon Ergo**, chips Trainium3/4 [VERIFIED https://www.aboutamazon.com/news/aws/aws-re-invent-2026-ai-news-updates] [VERIFIED https://aws.amazon.com/sagemaker/]. Amazon Nova models and Amazon Q still exist but were not headline items at re:Invent 2026 [UNVERIFIED – from memory].

**Architecture (≈120 words).** AWS is a toolbox, not one product. The centre of gravity is S3: everything lands there, and separate engines — Redshift (MPP warehouse with managed storage), Athena (serverless query), EMR/Glue (Spark) — read it through the Glue Data Catalog, with Lake Formation for permissions. Since 2024–25 AWS has been wrapping this in a single surface: SageMaker Unified Studio for the UI, SageMaker Lakehouse for unified access to S3 and Redshift, S3 Tables for managed Iceberg (now with an Aurora PostgreSQL → S3 Tables zero-ETL preview). AI sits beside it in Bedrock (model access) and AgentCore (agent runtime, gateway, memory, identity, policy). The integration burden still sits with the customer or the SI far more than with BigQuery or Fabric.

**Pricing (list, US East).** Redshift Serverless **$0.375/RPU-hour**, minimum 4 RPU (≈$1.50/hour); ra3.4xlarge $3.26/hour; managed storage $0.024/GB-month; Spectrum $5/TB scanned; serverless reservations up to 45% off (3-year) [VERIFIED https://aws.amazon.com/redshift/pricing/]. S3 Tables storage $0.0265/GB-month plus compaction $0.005/GB processed [VERIFIED https://aws.amazon.com/s3/pricing/]. Aurora Serverless $0.12/ACU-hour, storage $0.10/GB-month, $0.20 per million I/Os [VERIFIED https://aws.amazon.com/rds/aurora/pricing/]. Aurora DSQL $8 per million DPUs, $0.33/GB-month [VERIFIED https://aws.amazon.com/rds/aurora/dsql/pricing/]. AgentCore Runtime $0.1276/vCPU-hour and $0.0169/GB-hour (Arm); Gateway $0.005 per 1,000 calls [VERIFIED https://aws.amazon.com/bedrock/agentcore/pricing/]. Quick: $20 (Professional) or $40 (Enterprise) per user/month plus a $250 per-account fee [VERIFIED https://aws.amazon.com/quick/]. Kiro: $20–$200 per user/month [VERIFIED https://kiro.dev/pricing/]. Athena $5/TB scanned [UNVERIFIED – from memory].

**Strengths.** Largest installed base and the most data already in S3 (data gravity); deepest service catalogue; the biggest partner and marketplace ecosystem; model neutrality — Claude, OpenAI GPT-6 and Amazon's own models in one console; Claude available on-premises via AWS AI Factories [VERIFIED aboutamazon URL].
**Weaknesses.** Fragmented analytics story (many overlapping services, frequent re-packaging); Redshift is widely seen as behind BigQuery/Snowflake on ease of use [UNVERIFIED – from memory]; no leading first-party frontier model; share is falling (29% → 26% in a year, §7); InfoWorld's verdict on re:Invent 2026 was "AI galore but genuine disruption was missing" [UNVERIFIED – secondary: https://www.infoworld.com/article/4257786/aws-reinvent-2026-had-ai-galore-but-genuine-disruption-was-missing.html].

**Typical customer.** Anyone whose applications already run on AWS; digital natives; regulated enterprises with large S3 lakes.

**Scale (Q3 2026).** AWS revenue **$46.0B, +39%**, operating income $17.8B (~38.7% margin), $184B run-rate; Amazon capex ~$220B for 2026; trailing-12-month free cash flow −$42.4B [VERIFIED https://www.constellationr.com/insights/news/aws-q3-revenue-growth-surges-39-capex-stings-amazons-cash-flow]. A $578B backlog figure circulates but I could not confirm it [UNVERIFIED – from memory/secondary].

**Partner angle.** AWS Marketplace is the default procurement route for Snowflake and Databricks; AWS's deep Anthropic tie (primary cloud and training partner; up to 5 GW of Trainium committed [VERIFIED https://247wallst.com/investing/2026/11/11/anthropic-says-its-revenue-run-rate-jumped-to-an-81-billion-run-rate/]) now sits alongside an expanded OpenAI partnership.

---

## 4. Microsoft Azure

**Product map.** **Microsoft Fabric** (OneLake, Data Factory, Warehouse, Lakehouse/Spark, Real-Time Intelligence, Power BI with Direct Lake, Fabric data agents, SQL database and Cosmos DB in Fabric, Database Hub GA, Fabric apps GA, **Fabric HorizonDB** preview) [VERIFIED https://azure.microsoft.com/en-us/blog/microsoft-ignite-2026-whats-new-in-azure-the-platform-purpose-built-for-ai/]. Databases: Azure SQL (incl. Hyperscale), Cosmos DB, Azure Database for PostgreSQL, **Azure HorizonDB** (GA). **Azure Databricks** (first-party). **Purview** (governance). AI: **Microsoft Foundry** — Foundry Models (11,000+ models incl. OpenAI, Anthropic, Meta, Google, xAI), Foundry Agent Service, Foundry IQ, Control Plane, Foundry Local; used at 80,000+ enterprises [VERIFIED https://azure.microsoft.com/en-us/products/ai-foundry]. Apps: **Microsoft 365 Copilot**, Copilot Studio, **Agent 365** (agent registry/governance), **Microsoft IQ** (Work IQ + Fabric IQ + Foundry IQ; ~60,000 customers) [VERIFIED Ignite blog URL].
**Synapse status.** Not retired; Microsoft positions Fabric Data Warehouse as the modernisation path and ships a migration assistant; no retirement date found [UNVERIFIED – secondary: https://learn.microsoft.com/fabric/data-warehouse/migration-synapse-dedicated-sql-pool-warehouse].

**Architecture (≈120 words).** Fabric is a SaaS layer over Azure: one tenant-wide lake (**OneLake**, "OneDrive for data") storing everything as Delta/Parquet, with several engines (T-SQL warehouse, Spark, KQL, Power BI's VertiPaq) reading the same files. **Direct Lake** lets Power BI query those Parquet files without importing or issuing SQL. Everything is paid from one pool of **capacity units** rather than per-engine meters, and identity, security and audit come from Entra ID and Purview — the same stack that runs Microsoft 365. That is the real architecture point: Fabric, Copilot, Teams and Office share identity, licensing and admin. Foundry sits alongside for models and agents; Agent 365 registers and governs agents (50M+ agents registered) [VERIFIED https://thenextweb.com/news/copilot-daily-users-nadella-foundry-agent-365].

**Pricing.** Fabric F SKUs from **F2 (2 CU) to F2048+**; 1- or 3-year reservation saves ~41%; from **F64** upward, report viewers no longer need a Power BI Pro licence [VERIFIED https://azure.microsoft.com/en-us/pricing/details/microsoft-fabric/]. The page renders prices dynamically and returned blanks; the commonly cited US rate is ~$0.18/CU-hour (F2 ≈ $263/month, F64 ≈ $8,410/month) [UNVERIFIED – from memory]. **Microsoft 365 Copilot $30/user/month**; **Agent 365 $15**; **M365 E5 $60** (from 1 Jul 2026); **M365 E7 "Frontier Suite" $99** bundles E5 + Copilot + Agent 365 + Entra Suite (GA 1 May 2026) [VERIFIED https://www.directionsonmicrosoft.com/m365-e7-to-launch-may-1-for-99-per-user-per-month/]. SMB: Copilot Business $18–21/user/month [VERIFIED https://www.microsoft.com/en-us/microsoft-365-copilot/pricing].

**Strengths.** Distribution: an existing Enterprise Agreement, Entra identity and Office footprint in almost every large company; Power BI's installed base pulls Fabric in; first-party Databricks; multi-model Foundry (OpenAI and Claude); E7 seats already in the "millions" and customers with 50,000+ Copilot seats up 8× YoY [VERIFIED TNW URL above].
**Weaknesses.** Fabric capacity model causes throttling/"noisy neighbour" disputes and is hard to size [UNVERIFIED – from memory]; Fabric engines are less mature than Snowflake/BigQuery/Databricks at very large scale [UNVERIFIED – from memory]; Copilot value-for-money is contested and Microsoft discounts it in deals [UNVERIFIED – secondary: https://www.computerworld.com/article/3700709/m365-copilot-microsofts-generative-ai-tool-explained.html]; capacity-constrained; strategic dependence on OpenAI, which now also sells through AWS.

**Typical customer.** Microsoft-standardised enterprises and public sector; BI-led data teams; organisations buying on an EA.

**Scale (FY27 Q1, quarter to 30 Sep 2026).** Revenue $92.3B (+19%); Microsoft Cloud $63.9B (+30%); **Azure $33.2B, +48%** (first time disclosed in dollars); commercial RPO **$677B, +73%** [VERIFIED https://www.microsoft.com/en-us/investor/earnings/fy-2027-q1/press-release-webcast]. Fabric had 35,000 paid customers in Apr 2026 [UNVERIFIED – secondary: https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/TranscriptQandAFY26Q3].

**The bundling advantage, concretely.** A CIO with an EA can add Copilot, Fabric capacity and Azure consumption to a contract, identity system and security review they already have. Google must win a new commercial relationship, a new identity/federation design and usually a new SI. That is why "Gemini Enterprise vs Copilot" is rarely decided on model quality.

---

## 5. OpenAI and Anthropic — partners and competitors

### OpenAI
- **Products.** ChatGPT (Free, Go, Plus, Pro, Business 1–200 seats, Enterprise via sales; the page shows no dollar figures) [VERIFIED https://chatgpt.com/pricing/]; API platform; Agents SDK and AgentKit; Codex; **Frontier** — an enterprise platform to build, run and govern agent fleets (business context, agent execution, evaluation, identity/governance), sold through an "Enterprise Frontier Program" with forward-deployed engineers from **"The OpenAI Deployment Company"** [VERIFIED https://openai.com/business/frontier/].
- **Distribution.** Direct; Microsoft Foundry [VERIFIED Foundry URL]; Amazon Bedrock incl. Codex and "Bedrock Managed Agents, powered by OpenAI" [VERIFIED https://aws.amazon.com/bedrock/openai/]; inside Snowflake and Databricks. I found **no evidence of OpenAI models sold on Google Cloud** [UNVERIFIED – from memory].
- **Scale.** ~$40B annualised revenue (Aug 2026), with enterprise revenue overtaking consumer [VERIFIED https://thenextweb.com/news/openai-enterprise-revenue-overtakes-consumer-friar]; later single-source reports range from ~$50B to "near $70B" and are unreconciled [UNVERIFIED – secondary: https://axios.com/2026/09/29/scoop-openais-annual-recurring-revenue-nears-70b]. Last official seat figure: 7M+ ChatGPT for Work seats, 1M+ business customers (Nov 2025) [UNVERIFIED – secondary: https://openai.com/index/1-million-businesses-putting-ai-to-work/]. Stargate: ~10 GW contracted by Apr 2026, with some sites paused [UNVERIFIED – secondary: https://news.bloomberglaw.com/artificial-intelligence/openai-meets-key-ai-computing-capacity-goal-ahead-of-schedule].

### Anthropic
- **Models.** Claude **Fable 5.2** ($8/$40 per million input/output tokens), **Opus 5.5** ($4/$20), **Sonnet 5.5** ($2/$10), **Haiku 5.5** (from $0.10/$0.50); 1M-token context; available on the Claude API, Amazon Bedrock, Google Cloud (Google-managed and Anthropic-managed), Microsoft Foundry and "Claude Platform on AWS" [VERIFIED https://platform.claude.com/docs/en/about-claude/models/overview].
- **Products.** Claude apps: Pro $17–20, Max $100, Team $20–25 (standard) or $100–125 (premium) per seat, **Enterprise $20/seat/month with usage billed at API rates, 20-seat minimum** [VERIFIED https://claude.com/pricing]. Claude Code, the Agent SDK, Model Context Protocol (MCP) and Skills [UNVERIFIED – from memory]; "Claude Managed Agents for Bedrock" in preview [VERIFIED aboutamazon URL].
- **Scale.** Run-rate ~**$81B at 31 Oct 2026** per its S-1 amendment; GAAP revenue $16.96B in the September quarter; customers paying $100k+ rose from ~950 to ~11,900 in a year [VERIFIED https://247wallst.com/investing/2026/11/11/anthropic-says-its-revenue-run-rate-jumped-to-an-81-billion-run-rate/]. Earlier: $65B Series H at $965B (May 2026) [VERIFIED https://www.constellationr.com/index%2Ephp/insights/news/anthropic-nears-1t-valuation-releases-opus-48]. IPO priced at $83, raising ~$81B [UNVERIFIED – secondary: TNW IPO URL in §0].
- **Enterprise share.** Menlo Ventures (3 Nov 2026): enterprise LLM API spend Anthropic 55%, OpenAI 31%, **Google 9% (down from 21%)**. Menlo is an Anthropic investor — treat as directional [VERIFIED https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/].
- **Cloud ties.** Amazon is "primary cloud provider and training partner"; a multi-gigawatt TPU deal with Google and Broadcom starts in 2027 [UNVERIFIED – secondary: https://www.anthropic.com/news/google-broadcom-partnership-compute]. Both Alphabet and Amazon hold large equity stakes; exact percentages not found.

### Why "partner and competitor" at once
- **Partner:** Claude runs on Google TPUs and is resold on Google Cloud — it generates Google Cloud infrastructure revenue and counts toward customer commitments. Synergy now ranks Anthropic itself as a ~2% share cloud provider [VERIFIED https://www.crnasia.com/news-network/2026/cloud-market-share-q3-google-cloud-gains-as-aws-loses-ground-anthropic-and-spacex-crack-into-top-10].
- **Competitor:** every Claude or GPT token is one not served by Gemini; ChatGPT Enterprise, Claude Enterprise and Frontier compete with Gemini Enterprise for the seat and the agent control plane; Claude Code and Codex take ~70% of enterprise AI coding spend per Menlo [VERIFIED Menlo URL].
- **Interview line:** the labs own the developer and the knowledge worker; the hyperscalers own the contract, the data and the compute. Google is the only player that is fully both.

---

## 6. Head-to-heads

"Depends on existing architecture" means five concrete things: **egress** (moving data out costs money — e.g. BigQuery Omni cross-cloud transfer from AWS N. Virginia is $0.09/GiB [VERIFIED https://cloud.google.com/bigquery/pricing]); **Iceberg interop** (can the other engine read the tables in place?); **identity** (Entra ID vs Google identity vs AWS IAM); **commitments** (unspent EA/EDP/CUD money is "free" to the buyer); **skills** (T-SQL/Power BI vs Spark vs BigQuery SQL).

**BigQuery vs Snowflake.** (1) Pricing unit: BigQuery on-demand **$6.25/TiB scanned** (first TiB free) or slots at **$0.04 / $0.06 / $0.10 per slot-hour** (Standard / Enterprise / Enterprise Plus) [VERIFIED BigQuery URL]; Snowflake charges for warehouse uptime ($2–4/credit). Spiky ad-hoc work favours BigQuery; steady, predictable concurrency is easier to budget on Snowflake. (2) Operations: BigQuery has no clusters at all; Snowflake needs warehouse sizing. (3) Cloud neutrality: Snowflake is the same on all three clouds; BigQuery reaches AWS/Azure only through Omni (on-demand $9.125/TiB) [VERIFIED BigQuery URL]. (4) AI: BigQuery has first-party Gemini and TPUs; Snowflake rents every model. (5) Sharing: Snowflake Marketplace is the stronger network. **Who wins:** Google when the customer has Google Ads/GA4 data, wants serverless, or is AI-led; Snowflake when data lives in AWS/Azure, the team is SQL-analyst-heavy, or multi-cloud sameness matters.

**BigQuery vs Databricks.** (1) Persona: SQL analysts vs data/ML engineers. (2) Storage: Databricks always uses the customer's bucket in open formats; BigQuery native storage is proprietary, with BigLake/Iceberg as the open option [UNVERIFIED – from memory]. (3) Ops simplicity: BigQuery wins. (4) Spark/ML depth: Databricks wins. (5) Commercial: Databricks runs on Google Cloud, so the deal can be "both" — co-sell, not only compete. **Who wins:** Databricks when Spark estates or multi-cloud governance (Unity Catalog) already exist; BigQuery for greenfield analytics and Gemini-in-SQL.

**BigQuery vs Redshift.** (1) Redshift is the default when data is in S3 and the EDP is unspent. (2) BigQuery is serverless by design; Redshift Serverless still has a base-capacity concept (min 4 RPU) [VERIFIED Redshift URL]. (3) AWS is neutralising the gap with S3 Tables + Athena. (4) Migration cost is dominated by egress and rewriting pipelines, not by query price. **Who wins:** rarely a pure displacement; Google wins analytics-only "second cloud" deals, AWS keeps app-adjacent warehouses.

**BigQuery vs Fabric.** (1) Fabric rides Power BI and the EA; BigQuery pairs with Looker. (2) Fabric = capacity pool; BigQuery = per-query or slots. (3) Scale and maturity favour BigQuery; Office/Teams/Excel integration favours Fabric. (4) OneLake shortcuts can read data in other clouds, so Fabric can sit on top of data Google hosts [UNVERIFIED – from memory]. **Who wins:** Fabric in Microsoft-standardised, BI-led shops; BigQuery for large-scale, engineering- or marketing-data-led work.

**Spanner vs Aurora DSQL / CockroachDB / Cosmos DB.** (1) Spanner: longest production record for globally consistent SQL; priced per node — **$0.90/hour Standard, $1.23 Enterprise, $1.71 Enterprise Plus** (default region shown), SSD storage ≈ $0.30/GiB-month [VERIFIED https://cloud.google.com/spanner/pricing]. (2) DSQL: serverless, Postgres-compatible, scales to zero, **$8 per million DPUs**, free tier of 100,000 DPUs/month [VERIFIED DSQL URL] — far cheaper to start; newer, with a narrower Postgres feature set [UNVERIFIED – from memory]. (3) CockroachDB: the multi-cloud/on-prem option [UNVERIFIED – from memory]. (4) Cosmos DB: multi-model NoSQL with tunable consistency, not a relational peer [UNVERIFIED – from memory]. **Who wins:** Spanner for very large, proven global workloads; DSQL for AWS-resident apps; Cockroach when cloud independence is the requirement.

**AlloyDB vs Aurora.** (1) Both are cloud-native Postgres-compatible with separated storage. (2) AlloyDB list: $0.06608/vCPU-hour + $0.0112/GiB-hour memory, storage ≈ $0.30/GiB-month, no per-I/O charge [VERIFIED https://cloud.google.com/alloydb/pricing]; Aurora Standard charges $0.20 per million I/Os unless you pay more for I/O-Optimized [VERIFIED Aurora URL]. (3) AlloyDB adds a columnar engine for analytics and AlloyDB Omni for running outside Google [UNVERIFIED – from memory]. (4) Aurora has the vastly larger installed base, tooling and talent pool, plus MySQL. **Who wins:** Aurora by default on AWS; AlloyDB for Oracle/Postgres modernisation on Google or HTAP-style needs.

**Gemini Enterprise vs M365 Copilot vs ChatGPT Enterprise.** (1) List price: Gemini Enterprise **Team $20, Enterprise from $30, pay-as-you-go $0 seat fee** [VERIFIED Gemini Enterprise URL]; Copilot **$30** on top of M365, or $99 inside E7 [VERIFIED Directions URL]; ChatGPT Enterprise unpublished. (2) Where work lives: Copilot is inside Word/Excel/Teams; Gemini is inside Workspace and connects outward; ChatGPT is app-agnostic. (3) Adoption: Google claims ~90% of the Fortune 100 use Gemini Enterprise [VERIFIED https://futurumgroup.com/insights/alphabet-q3-fy-2026-cloud-ai-growth-contrasts-with-search-challenges/]; Microsoft has the seats; OpenAI has the employee pull. (4) Governance: Agent 365 vs Gemini Enterprise's agent gallery vs Frontier. **Who wins:** Copilot in Office-standard companies; Gemini in Workspace companies or where a consumption model beats per-seat; ChatGPT where staff already use it and IT wants vendor neutrality.

**Gemini Enterprise Agent Platform vs Bedrock AgentCore vs Microsoft Foundry.** (1) Model choice: all three are multi-model; only Google has a top first-party model plus its own chips; Foundry and Bedrock both now offer OpenAI and Claude. (2) Runtime: AgentCore is framework-agnostic and priced per vCPU-second [VERIFIED AgentCore URL]; Google has ADK + Agent Runtime; Foundry has Agent Service. (3) Enterprise context: Microsoft IQ (Work + Fabric + Foundry) is the strongest "company graph"; Google has Workspace + BigQuery; AWS added "AWS Context" graphs [UNVERIFIED – secondary: InfoQ re:Invent highlights]. (4) Protocols: MCP is supported everywhere; Google also pushes A2A [UNVERIFIED – from memory]. **Who wins:** whoever already holds the data and identity; Google wins on model+chip economics and data/AI integration, loses on installed base.

---

## 7. Google Cloud — honest strengths and weaknesses

**The numbers (Q3 2026).** Google Cloud revenue **$30.71B, +103%** YoY; operating income **$11.12B** (≈36.2% margin vs ≈23.7% a year earlier) [VERIFIED https://www.verdict.co.uk/alphabet-reports-25-revenue-growth-q3-2026/]; backlog **$561B**, with >55% expected to convert within 24 months; Alphabet capex guide $195–205B for 2026 [VERIFIED https://analyticsindiamag.com/ai-news/alphabet-revenue-jumps-25-as-google-cloud-doubles-search-growth-slows].
**Market share (Synergy, Q3 2026).** **AWS 26% (29% a year ago), Microsoft 19% (20%), Google 16% (13%)**; market $168B, +55%; Oracle 4% [VERIFIED https://www.crnasia.com/news-network/2026/cloud-market-share-q3-google-cloud-gains-as-aws-loses-ground-anthropic-and-spacex-crack-into-top-10]. No Canalys/Omdia Q3 2026 release found; Omdia's Q3 2025 figures were AWS 32 / Azure 22 / Google ~12 [UNVERIFIED – secondary: https://omdia.tech.informa.com/pr/2025/dec/global-cloud-infrastructure-spending-hits-102point6-billion-dollars-up-25percent-in-q3-2025].

**Genuine weaknesses**
1. **Growth quality.** The 103% includes TPU system (hardware) sales, which Alphabet does not disclose separately; analysts flag limited visibility and near-term margin pressure from renting third-party compute [VERIFIED Futurum URL in §6].
2. **Still number three, and smaller in absolute dollars** than AWS ($46.0B) and Azure ($33.2B) per quarter.
3. **Enterprise relationship depth.** Microsoft has the EA, identity and desktop; AWS has the application estate. Google usually enters as the second or third cloud, often for analytics/AI only. Long-running analyst criticism of thinner enterprise sales/support and a less robust partner ecosystem is real but the sources I found are old (c. 2016–17) — I found no 2026 analyst document restating it [UNVERIFIED – secondary: https://www.networkworld.com/article/949658/what-will-google-do-to-make-its-cloud-appeal-to-more-companies.html]. Treat as reputation, not current measurement.
4. **Share of enterprise model spend is falling** even as cloud revenue rises: Google 9% of enterprise LLM API spend vs 21% a year earlier (Menlo; investor-conflicted source) [VERIFIED Menlo URL].
5. **Naming churn.** Agentspace → Gemini Enterprise; Vertex AI → Gemini Enterprise Agent Platform within about a year. This costs partners re-certification and confuses buyers. Killed by Google lists 312 discontinued Google products (mostly consumer; includes Gemini CLI/Code Assist and upcoming Firebase Studio) [VERIFIED https://killedbygoogle.com/].
6. **Partner programme in transition.** The Google Cloud Partner Network (from 15 Jan 2026) has Select/Premier/Diamond tiers; Diamond needs $20M co-sell ACV and 200 certifications. Partner reaction was mixed: simpler and outcome-based, but the bar favours large global SIs over specialist boutiques [VERIFIED https://www.crn.com.au/news/2026/cloud/google-partner-program-tiering-system-changes].
7. **Capacity.** Management cites capacity constraints (e.g. on Gemini 4 Argon's launch week) [VERIFIED analyticsindiamag URL].
8. **Third-party gravity.** Snowflake's and Databricks' biggest commitments and marketplaces are on AWS and Azure; Azure Databricks is first-party; OpenAI is absent from Google Cloud.
9. **Support perception.** Commonly cited by customers; I found no current quantified evidence [UNVERIFIED – from memory].

**Genuine strengths**
1. **Fastest share gain of the big three** (+3 points in a year) and strongly profitable [VERIFIED CRN Asia / Verdict URLs].
2. **Full stack:** own chips (TPU, 8th generation claimed 80% better inference price-performance — vendor claim), own frontier models (Gemini 4 Argon), own data platform, own productivity suite [VERIFIED Futurum URL].
3. **Data+AI integration:** BigQuery is serverless and has Gemini in SQL; per-query pricing is unique.
4. **Open and multi-cloud posture:** BigQuery Omni on AWS/Azure, Iceberg support, Claude and other third-party models on the platform, Gemini sold through Databricks and Snowflake.
5. **Footprint:** 43 regions, 130 zones (page dated 27 Mar 2026) [VERIFIED https://cloud.google.com/about/locations] vs AWS 40 regions / 127 AZs [VERIFIED https://aws.amazon.com/about-aws/global-infrastructure/]; Azure lists roughly 77 regions "available or coming soon" (my count of its list) [VERIFIED https://azure.microsoft.com/en-us/explore/global-infrastructure/geographies/].
6. **Sustainability** remains a differentiator in RFPs [UNVERIFIED – from memory].

**APAC / ASEAN.** Google: Singapore and Jakarta regions, Bangkok opened Jan 2026, Malaysia announced [UNVERIFIED – secondary: https://www.googlecloudpresscorner.com/2026-01-21-Google-Cloud-Launches-New-Cloud-Region-in-Thailand,-Bolstering-its-Commitment-to-Advancing-the-Countrys-AI-Driven-Digital-Economy]. Azure lists Southeast Asia (Singapore), Malaysia West and Indonesia Central, with a second Malaysia region and Thailand South in its news [VERIFIED Azure geographies URL]. AWS has Singapore, Jakarta, Malaysia and Thailand [UNVERIFIED – from memory]. Lakebase on Google Cloud launched in asia-southeast1 among its first five regions [UNVERIFIED – secondary: Databricks blog in §1]. I found **no current country-level ASEAN share data**; older Synergy work had AWS and Microsoft leading every APAC market outside China with Google in the chasing pack [UNVERIFIED – secondary: https://www.srgresearch.com/articles/chinese-companies-control-local-public-cloud-market-aws-and-microsoft-lead-rest-apac]. Snowflake's Singapore credit price carries a ~25% premium over US East [VERIFIED Snowflake pricing guide].

---

## 8. Product-equivalence table (current names)

Cells without a tag are from the verified vendor pages cited above; *italic* = from memory, name not re-checked this session.

| Capability | Google Cloud | AWS | Microsoft | Databricks | Snowflake |
|---|---|---|---|---|---|
| Data warehouse | BigQuery | Redshift (Serverless, RA3) | Fabric Data Warehouse (*Synapse legacy*) | Databricks SQL; Lakehouse//RT (beta) | Snowflake warehouses (Gen2, Adaptive Compute) |
| Lakehouse table format / catalog | *BigLake, Iceberg tables; Lakehouse runtime catalog* | S3 Tables (Iceberg); Glue Data Catalog; SageMaker Lakehouse | OneLake (Delta; *Iceberg via shortcuts*) | Delta Lake + managed Iceberg v3; Unity Catalog | Iceberg tables (v3); Horizon Catalog (Polaris) |
| Object storage | *Cloud Storage* | S3 | *ADLS Gen2* / OneLake | customer's S3/ADLS/GCS | managed, or customer bucket for Iceberg |
| Stream ingestion | *Pub/Sub; Managed Service for Apache Kafka* | *Kinesis Data Streams; MSK*; S3 Tables PutRows | *Event Hubs; Fabric Eventstream* | ZeroBus Ingest; Lakeflow Connect | *Snowpipe Streaming*; Openflow; Datastream (preview) |
| Stream processing | *Dataflow; BigQuery continuous queries* | *Managed Service for Apache Flink* | *Fabric Real-Time Intelligence; Stream Analytics* | Spark Declarative Pipelines (real-time mode) | *Dynamic Tables* |
| Spark | *Dataproc; Serverless Spark in BigQuery* | EMR; Glue | Fabric Spark; Azure Databricks | native (Photon) | *Snowpark Connect for Spark* |
| Orchestration | *Cloud Composer; Workflows* | *MWAA; Step Functions* | Fabric Data Factory | Lakeflow Jobs | *Tasks; Openflow* |
| Transformation | *Dataform; BigQuery pipelines* | *Glue; dbt on Redshift* | *Dataflow Gen2; dbt* | Lakeflow Pipelines | *Dynamic Tables; dbt Projects on Snowflake* |
| CDC | *Datastream* | *DMS; zero-ETL integrations* | *Fabric Mirroring* | Lakeflow Connect | Openflow |
| BI / semantic layer | *Looker (LookML); Looker Studio* | Quick (QuickSight lineage) | Power BI (semantic models, Direct Lake) | *AI/BI Dashboards*; Unity Catalog Metrics | *Semantic Views*; partner BI |
| Governance catalog | *Dataplex Universal Catalog* | SageMaker Catalog (DataZone); Lake Formation | Purview; OneLake catalog | Unity Catalog | Horizon Catalog |
| Managed relational OLTP | *Cloud SQL*; AlloyDB | *RDS*; Aurora | Azure SQL; Azure Database for PostgreSQL | Lakebase | Snowflake Postgres |
| Distributed SQL | Spanner | Aurora DSQL; *Aurora Limitless* | Azure HorizonDB; *Cosmos DB for PostgreSQL* | — | *Hybrid Tables* |
| NoSQL wide-column | *Bigtable* | *Keyspaces*; DynamoDB (key-value) | *Cosmos DB (Cassandra API)* | — | — |
| Document DB | *Firestore* | *DocumentDB*; DynamoDB | Cosmos DB | — | — |
| Model platform | Gemini Enterprise Agent Platform (ex-Vertex AI) | Bedrock; SageMaker AI | Microsoft Foundry (Foundry Models) | Foundation Model Serving; AI Runtime | Cortex AI |
| Agent framework | *Agent Development Kit (ADK)* | *Strands Agents*; AgentCore harness | *Microsoft Agent Framework*; Copilot Studio | Agent Bricks | Cortex Agents |
| Agent runtime | Agent Runtime (ex-Agent Engine) | Bedrock AgentCore Runtime | Foundry Agent Service | Agent Bricks; Databricks Apps | Cortex Agents (*Snowpark Container Services*) |
| Enterprise search / assistant | Gemini Enterprise | Quick | Microsoft 365 Copilot | Genie One | CoWork |
| AI coding tool | *Gemini CLI / Gemini Code Assist; Jules* | Kiro | GitHub Copilot | Genie Code | CoCo |
| AI gateway / guardrails | *Model Armor; Apigee AI gateway* | Bedrock Gateway (gated preview); *Bedrock Guardrails* | Foundry Control Plane; *Azure AI Content Safety*; Agent 365 | Unity AI Gateway | Cortex AI Guardrails (preview) |

---

## 9. What I could not verify (do not present as fact)

- Fabric dollar prices (Microsoft's page returned blanks); the $0.18/CU-hour figure is from memory.
- ChatGPT Business/Enterprise list prices; a current ChatGPT Enterprise seat count; OpenAI's latest run-rate (sources conflict, $50–70B).
- Google's and Amazon's exact ownership percentages in Anthropic; the AWS $578B backlog figure.
- Any 2026 Canalys/Omdia share release; any current ASEAN country-level cloud share.
- Current analyst (Gartner/Forrester) wording on Google Cloud's sales-coverage and support weaknesses — paywalled; only old public commentary found.
- Google-side product names in the table marked italic (the Google slice belongs to another researcher; confirm there).
- Snowflake's own press pages and Medium recap returned HTTP 403; Snowflake product statuses come from Atlan's recap and Snowflake's pricing guide.
