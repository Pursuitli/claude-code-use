# R1 — Google Cloud data analytics & data platform (research notes)

Researched 2026-12-12. All prices are USD list prices seen on that date.

**How to read the tags**
- `[VERIFIED <url>]` = I opened that page on 2026-12-12 and the fact was on it. Prices were read from the raw page HTML; other facts were read through a page-summarising fetch tool, so re-check exact wording before quoting verbatim.
- `[UNVERIFIED – from memory/secondary]` = not confirmed on a fetched official page.
- Pricing pages have a region selector. I captured the default tab of the static page, which is Iowa (us-central1) (the BigQuery and Managed Spark pages both use us-central1 in their worked examples). Hourly storage rates are converted to monthly with ×730 h and marked "≈".

---

## 0. Renames & gotchas (read first)

| Old name | Current name (Dec 2026) | When | Source |
|---|---|---|---|
| Dataplex Universal Catalog (earlier: Dataplex Catalog, Data Catalog) | **Knowledge Catalog** | 2026-04-10 (docs); launch blog 2026-04-22 | [VERIFIED https://docs.cloud.google.com/knowledge-catalog/docs/transition-dataplex-universal-catalog] (date from search snippet of the same docs set; blog https://cloud.google.com/blog/products/data-analytics/introducing-the-google-cloud-knowledge-catalog seen in search results only) |
| BigLake | **Lakehouse** (marketing page: "Lakehouse for Apache Iceberg (formerly BigLake)") | 2026-04-20 | [VERIFIED https://docs.cloud.google.com/lakehouse/docs/release-notes] [VERIFIED https://cloud.google.com/products/lakehouse] |
| BigLake metastore | **Lakehouse runtime catalog** | 2026-04-20 | [VERIFIED https://docs.cloud.google.com/lakehouse/docs/release-notes] |
| Cross-cloud Lakehouse (preview name at Next '26, 2026-04-22) | **borderless Lakehouse** | 2026-07-31 (release note); blog 2026-07-29 at Next Tokyo | [VERIFIED https://docs.cloud.google.com/lakehouse/docs/release-notes] [VERIFIED https://cloud.google.com/blog/products/data-analytics/introducing-the-borderless-lakehouse] |
| Cloud Composer | **Managed Service for Apache Airflow** (Gen 3 / Gen 2 / Legacy Gen 1 replace "Composer 3/2/1") | 2026-04-15 | [VERIFIED https://docs.cloud.google.com/composer/docs/release-notes] |
| Dataproc + Google Cloud Serverless for Apache Spark (earlier: Dataproc Serverless) | **Managed Service for Apache Spark** (two deployment modes: clusters, serverless) | 2026-04-03 | [VERIFIED https://docs.cloud.google.com/dataproc/docs/release-notes] |
| Looker Studio / Looker Studio Pro | **Data Studio / Data Studio Pro** (name reverted) | 2026-04-10 | [VERIFIED https://cloud.google.com/blog/products/data-analytics/looker-studio-is-data-studio] |
| Vertex AI | **Gemini Enterprise Agent Platform** ("Agent Platform"); some pages say "Gemini platform" | 2026-04-22 | Seen as the name used throughout BigQuery docs [VERIFIED https://docs.cloud.google.com/bigquery/docs/bqml-introduction]; rename date from search results (https://cloud.google.com/blog/products/ai-machine-learning/introducing-gemini-enterprise-agent-platform, not opened) |
| Analytics Hub | **BigQuery sharing** | date not on page (2025) | [VERIFIED https://docs.cloud.google.com/bigquery/docs/analytics-hub-introduction] |
| Golden queries | **Verified queries** | — | [VERIFIED https://docs.cloud.google.com/bigquery/docs/conversational-analytics] |
| BigQuery console "Capacity management" | **Workload management** | 2026-06-30 | [VERIFIED https://docs.cloud.google.com/bigquery/docs/release-notes] |
| Cloud DLP | **Sensitive Data Protection** | (2023) | [VERIFIED https://cloud.google.com/sensitive-data-protection/pricing] |

**Gotchas**
- Renames are brand-only. APIs, gcloud groups, IAM roles and billing SKUs keep the old words: `dataplex.googleapis.com` / `gcloud dataplex` / `roles/dataplex.*`; `gcloud biglake`; Dataproc API and IAM names; SKUs still read "Dataplex…" and "Cloud Composer 3…". [VERIFIED transition page, Lakehouse release notes, Dataproc release notes, https://cloud.google.com/composer/pricing]
- Doc URLs still use old path segments (`/dataplex/`, `/biglake/`, `/composer/`, `/dataproc/`) alongside new ones (`/knowledge-catalog/`, `/lakehouse/`, `/managed-spark/`).
- "Borderless Lakehouse" is an official Google term, but it is an architecture/solution name, not a SKU. The product is "Lakehouse"; "BigQuery Borderless Lakehouse" as one phrase is not a product name (see §2).
- BigQuery Omni still exists as its own doc and price list (it runs BigQuery compute inside AWS/Azure). Borderless Lakehouse is a different mechanism (catalog federation + interconnect + caching, compute in Google Cloud). The Omni page does not mention borderless Lakehouse. [VERIFIED https://docs.cloud.google.com/bigquery/docs/omni-introduction]
- The BigQuery pricing page now labels legacy streaming inserts as "Storage Write API (REST)" and the modern path as "Storage Write API (gRPC)". [VERIFIED https://cloud.google.com/bigquery/pricing]
- A spend-based "BigQuery CUD" (1-yr ≈10% off, 3-yr ≈20% off list) now appears on BigQuery editions, Knowledge Catalog, Managed Spark and Managed Airflow price tables, next to the older slot "Resource CUDs". [VERIFIED the four pricing pages]
- The BigQuery ML intro page still labels `AI.FORECAST`/TimesFM "(Preview)" while release notes show TimesFM forecasting GA in Connected Sheets (2026-07-01). Check the function reference before stating its status.

---

## 1. BigQuery

### 1.1 Architecture
- **Dremel** = query engine. Query becomes an execution tree; leaves are **slots** (read from storage, compute), mixers aggregate; **shuffle** moves data between stages over Jupiter; **Borg** schedules it all. [VERIFIED https://cloud.google.com/blog/products/bigquery/bigquery-under-the-hood] (2016-01-27; old but still the canonical explainer)
- **Colossus** = Google's distributed file system; handles replication and recovery. **Jupiter** network = 1 Petabit/s bisection bandwidth, which is why storage and compute can be physically separate. [VERIFIED same]
- **Capacitor** = columnar storage format: nested/repeated fields via definition/repetition levels, RLE/dictionary encodings, row reordering to improve compression, per-file statistics, background re-optimisation; written to Colossus with Reed-Solomon encoding, encrypted at rest. [VERIFIED https://cloud.google.com/blog/products/bigquery/inside-capacitor-bigquerys-next-generation-columnar-storage-format] (2016-04-26). That Capacitor replaced ColumnIO: [UNVERIFIED – from memory/secondary].
- Storage and compute scale independently; storage designed for 11 nines annual durability, replicated across zones. [VERIFIED https://docs.cloud.google.com/bigquery/docs/storage_overview]
- **Slot** = virtual compute unit. BigQuery picks the slot count per query; fair scheduling across projects then jobs inside a reservation; plan is a dynamic DAG of stages; idle baseline/committed slots are lent to other reservations in the same admin project (not across editions). Autoscaling moves in multiples of 50 slots. [VERIFIED https://docs.cloud.google.com/bigquery/docs/slots]

### 1.2 Resource hierarchy
Organization → folders → **project** → **dataset** (has a location that cannot be changed) → tables / views / functions / procedures. **Jobs** (query, load, extract, copy) and **connections** belong to the project, not the dataset. Reservations are bought in an "administration project" and assigned to org, folder or project. On-demand queries bill the project that runs the job; storage bills the project that owns the dataset. [VERIFIED https://docs.cloud.google.com/bigquery/docs/resource-hierarchy]

### 1.3 Getting data in
| Method | Use when | Source |
|---|---|---|
| Batch load jobs (Avro, CSV, JSON, ORC, Parquet; `LOAD DATA`) | Bulk, not time-critical; free on the shared slot pool | [VERIFIED https://docs.cloud.google.com/bigquery/docs/loading-data] |
| Storage Write API (gRPC) | High-throughput streaming, custom sources | same |
| Dataflow | Need transformation before landing | same |
| BigQuery Data Transfer Service | Scheduled loads from SaaS, Cloud Storage, other warehouses | same |
| Pub/Sub BigQuery subscription | Messages straight to a table, no pipeline code | same |
| Datastream | CDC from operational databases | same |
| External tables / federated queries | Query in place (Cloud Storage, Spanner, AWS, Azure) | same |
| BigQuery sharing | Consume someone else's dataset with zero copy | same |

Limits: 1,500 load jobs per table per day; 100,000 per project per day; CSV/JSON files 4 GB compressed, 5 TB uncompressed. [VERIFIED https://docs.cloud.google.com/bigquery/quotas]

### 1.4 Partitioning, clustering, materialized views
- Partition types: time-unit column (DATE / TIMESTAMP / DATETIME), ingestion time (`_PARTITIONTIME`), integer range. Granularity hourly/daily/monthly/yearly (DATE: no hourly). One partitioning column only. [VERIFIED https://docs.cloud.google.com/bigquery/docs/partitioned-tables]
- Limits: **10,000 partitions per table**; **4,000 partitions modified per job**; 30,000 partition modifications per table per day. [VERIFIED https://docs.cloud.google.com/bigquery/quotas]
- Clustering: **up to 4 columns**, order matters; automatic re-clustering is free; a dry run cannot give an exact cost for a clustered table; worthwhile above ~64 MB per table/partition. Partition when you need a firm pre-run cost estimate or partitions average ≥10 GB. [VERIFIED https://docs.cloud.google.com/bigquery/docs/clustered-tables]
- `require_partition_filter` option: [UNVERIFIED – from memory/secondary].
- Materialized views: precomputed, incrementally refreshed in the background; **smart tuning** rewrites base-table queries to use the MV (incremental MVs only); `max_staleness` 30 min–3 days; non-incremental MVs via `allow_non_incremental_definition`. Limits: 100 MVs per base table from one project, 500 from the org. Standard edition cannot create or refresh MVs. [VERIFIED https://docs.cloud.google.com/bigquery/docs/materialized-views-intro] [VERIFIED quotas page]

### 1.5 Pricing (seen 2026-12-12, default tab = us-central1) [VERIFIED https://cloud.google.com/bigquery/pricing]
**Compute**
| Model | Price | Notes |
|---|---|---|
| On-demand | **$6.25 per TiB** scanned | First 1 TiB/month free. Up to 2,000 concurrent slots per project (20,000 per org per quotas page). |
| Standard edition | **$0.04 / slot-hour** | No slot commitments. Max 1,600 slots per reservation. "BigQuery CUD": $0.036 (1-yr), $0.032 (3-yr). |
| Enterprise edition | **$0.06 / slot-hour** | Resource CUD: $0.048 (1-yr), $0.036 (3-yr). BigQuery CUD: $0.054 / $0.048. |
| Enterprise Plus edition | **$0.10 / slot-hour** | Resource CUD: $0.08 (1-yr), $0.06 (3-yr). BigQuery CUD: $0.09 / $0.08. |

Billed per second with a 1-minute minimum; **fluid scaling** (GA 2026-06-03) removes the minimum. Slot commitments: 50-slot minimum, steps of 50, regional, shareable across the org. Flat-rate has not been sold since 2023-07-05.

**Storage** (first 10 GiB/month free)
| Type | Hourly rate on page | ≈ per GiB-month |
|---|---|---|
| Active logical | $0.000031507 | ≈ $0.023 |
| Long-term logical (unmodified 90 days) | $0.000021918 | ≈ $0.016 |
| Active physical | $0.000054795 | ≈ $0.040 |
| Long-term physical | $0.000027397 | ≈ $0.020 |

Logical = uncompressed bytes, time travel and fail-safe free. Physical = compressed bytes, time travel and fail-safe billed. Chosen per dataset.

**Ingest / read**
- Batch load: free on the shared pool.
- Storage Write API (gRPC): **$0.025 per GiB**, first 2 TiB/month free.
- Legacy streaming ("Storage Write API (REST)"): $0.01 per 200 MiB (= $0.05/GiB).
- Storage Read API: $1.10 per TiB, first 300 TiB/month free.
- BigQuery Omni on-demand: $9.125 per TiB (AWS us-east-1 tab); Enterprise edition only in Omni regions, 100 slots = $7.50/h.

**Gemini in BigQuery**: SQL/Python code assist, data canvas and data preparation are included at no extra cost on every edition and on on-demand. [VERIFIED https://cloud.google.com/products/gemini/pricing]

### 1.6 Editions feature gates [VERIFIED https://docs.cloud.google.com/bigquery/docs/editions-intro]
| | Standard | Enterprise | Enterprise Plus | On-demand |
|---|---|---|---|---|
| SLA | 99.9% | 99.99% | 99.99% | 99.99% |
| Baseline slots / commitments | No | Yes (1-yr 20%, 3-yr 40%) | Yes | n/a |
| BigQuery ML, BI Engine | No | Yes | Yes | Yes |
| Row/column security, masking | No | Yes | Yes | Yes |
| CMEK, VPC-SC | No | Yes | Yes | Yes |
| Continuous queries | No | Yes | Yes | No |
| Assured Workloads | No | No | Yes | Yes |
| Managed disaster recovery | No | No | Yes | No |

### 1.7 Cost controls [VERIFIED https://docs.cloud.google.com/bigquery/docs/best-practices-costs]
Dry run (`--dry_run`) and console validator; **maximum bytes billed** (query fails free of charge if estimate exceeds it); **custom daily quotas** per project and per user; reservations with max slots and autoscaling from a zero baseline; commitments; compute cost attribution to consuming projects; slot estimator; budgets and alerts; table preview is free; `LIMIT` does not cut bytes billed on non-clustered tables; table/partition expiration. Project caps (scheduling policies) GA 2026-11-11 on Enterprise/Enterprise Plus; reservation groups GA. [VERIFIED release notes; https://cloud.google.com/blog/products/data-analytics/unveiling-new-bigquery-capabilities-for-the-agentic-era]

### 1.8 BigQuery ML and AI functions
- Model types: built-in (linear/logistic regression, k-means, matrix factorisation, PCA, ARIMA_PLUS, contribution analysis); imported (ONNX, TensorFlow, TFLite, XGBoost); remote models over Agent Platform endpoints; Agent Platform-trained (DNN, boosted trees, AutoML). [VERIFIED https://docs.cloud.google.com/bigquery/docs/bqml-introduction]
- Generative functions [VERIFIED https://docs.cloud.google.com/bigquery/docs/generative-ai-overview]:
  - General purpose: `AI.GENERATE` (scalar, Gemini, multimodal, optional output schema), `AI.GENERATE_TEXT` (table function over remote models incl. Claude, Mistral, Llama), `AI.GENERATE_TABLE` (structured output).
  - Managed (BigQuery picks the model): `AI.IF` (BOOL filter), `AI.SCORE`, `AI.CLASSIFY`, `AI.AGG`; `AI.COUNT_TOKENS` to estimate cost.
  - Billing: BigQuery compute plus Agent Platform model charges.
- 2026 GA dates [VERIFIED https://docs.cloud.google.com/bigquery/docs/release-notes]: `AI.KEY_DRIVERS` 09-29; `AI.AGG` 10-13; `AI.CHUNK_DOCUMENT` 10-21; `AI.TRANSLATE` 10-22; `AI.PARSE_DOCUMENT` 11-02; optimized mode for `AI.IF`/`AI.CLASSIFY`, `AI.RANK`, `AI.SEARCH` rerank 11-17; built-in `embeddinggemma-300m` for `AI.EMBED`/`AI.SIMILARITY` 11-24. Preview: TabFM via `AI.PREDICT`/`AI.EVALUATE`; TimesFM 3.0 for `AI.FORECAST`/`AI.DETECT_ANOMALIES`; `CREATE AI INDEX`.
- Google's claim: optimized mode cuts token use 230x versus row-by-row LLM calls. [VERIFIED Next '26 BigQuery blog]
- `ML.GENERATE_TEXT` / `ML.GENERATE_EMBEDDING` are the older names of `AI.GENERATE_TEXT` / `AI.GENERATE_EMBEDDING`: [UNVERIFIED – from memory/secondary].
- Vector search: `VECTOR_SEARCH`, `AI.SEARCH` (semantic or hybrid), `AI.SIMILARITY`; `CREATE VECTOR INDEX` (IVF; ScaNN-based — the TreeAH name was not on the page); autonomous embedding generation (GA); AI indexes (Preview). Vector indexes are not available on Standard edition. [VERIFIED https://docs.cloud.google.com/bigquery/docs/vector-search-intro]
- **BigQuery Graph** GA 2026-08-31; graph measures GA 2026-11-10; from 2027-04-26 limited to Enterprise/Enterprise Plus. [VERIFIED release notes]

### 1.9 Agentic and studio features
- **Conversational analytics** in BigQuery: GA 2026-06-23. **Data agents** = knowledge sources (tables, views, graphs, UDFs, Lakehouse tables; max 100) + instructions + verified queries + glossary terms. Publishable to Data Studio and Gemini Enterprise (GA 2026-10-14), callable through the Conversational Analytics API. [VERIFIED https://docs.cloud.google.com/bigquery/docs/conversational-analytics] [VERIFIED release notes]
- **Data Engineering Agent** GA, **Data Science Agent** GA, BigQuery remote MCP server GA, ADK toolset GA, **Data Agent Kit** (Preview; skills/MCP tools for VS Code, Gemini CLI, Codex, Claude Code). [VERIFIED Next '26 BigQuery blog]
- **Data canvas**, **data preparation**, data insights: GA. [VERIFIED https://cloud.google.com/products/gemini/pricing]
- **BigQuery pipelines**: powered by Dataform; tasks = SQL, notebooks, data preparations, SQLX tables/views/assertions; scheduled; console only. [VERIFIED https://docs.cloud.google.com/bigquery/docs/pipelines-introduction]
- **Continuous queries**: always-on SQL; sinks = BigQuery tables, Iceberg managed tables, Pub/Sub, Bigtable, Spanner; needs Enterprise/Enterprise Plus reservation with `CONTINUOUS` assignment; runs max 2 days as a user, 150 days as a service account; joins/windowing in Preview. [VERIFIED https://docs.cloud.google.com/bigquery/docs/continuous-queries-introduction]
- **BigQuery Omni**: BigQuery data plane inside AWS (6 regions) and Azure (East US 2); cross-cloud joins capped at 60 GB per transfer; no DML or BigQuery ML. [VERIFIED https://docs.cloud.google.com/bigquery/docs/omni-introduction]
- **BigQuery sharing**: exchanges, listings, read-only linked datasets, shared Pub/Sub topics, data egress controls, data clean rooms, commercial listings through Cloud Marketplace; no charge for exchanges/listings. [VERIFIED https://docs.cloud.google.com/bigquery/docs/analytics-hub-introduction]
- **BigQuery Migration Service**: assessment, batch/interactive/API SQL translation (Gemini-enhanced), MCP server, Data Transfer Service, validation (Preview). Sources: Teradata, Redshift, Snowflake, Oracle, Netezza, Hive/Hadoop/Spark, Databricks. Migration API is free. [VERIFIED https://docs.cloud.google.com/bigquery/docs/migration-intro]

### 1.10 Governance
- IAM roles (grantable at org/folder/project and, for data roles, dataset/table/view/routine): `bigquery.admin`, `dataOwner`, `dataEditor`, `dataViewer`, `metadataViewer`, `user`, `jobUser` (project level only), `readSessionUser`, `resourceAdmin`, `connectionAdmin`/`connectionUser`, `studioUser`/`studioAdmin`. Typical analyst = `dataViewer` on the dataset + `jobUser` on a project. [VERIFIED https://docs.cloud.google.com/bigquery/docs/access-control]
- Column- and row-level access control, data masking, VPC Service Controls, audit logs, default encryption, data clean rooms, Sensitive Data Protection scanning; Knowledge Catalog is the metadata engine behind it. [VERIFIED https://docs.cloud.google.com/bigquery/docs/data-governance]
- Mechanics — row access policies (`CREATE ROW ACCESS POLICY`), policy tags + taxonomies for column security, dynamic masking rules bound to policy tags, authorized views/datasets/routines, CMEK per dataset/table: [UNVERIFIED – from memory/secondary] (availability by edition is verified in §1.6).

---

## 2. "BigQuery Borderless Lakehouse"

**Verdict.** "Borderless Lakehouse" is official Google wording. The solutions page is titled "Google Cloud borderless Lakehouse"; the product page is "Lakehouse for Apache Iceberg (formerly BigLake)" with the tagline "Borderless Lakehouse for the agentic era". Google does not use "BigQuery Borderless Lakehouse" as a product name; the job description is combining the engine (BigQuery) with the architecture name. Safe phrasing: "Google Cloud's borderless Lakehouse, with BigQuery as the primary engine". [VERIFIED https://cloud.google.com/solutions/data-lakehouse] [VERIFIED https://cloud.google.com/products/lakehouse]

**Timeline**
- 2026-04-20: BigLake → Lakehouse; BigLake metastore → Lakehouse runtime catalog. [VERIFIED Lakehouse release notes]
- 2026-04-22 (Next '26): "cross-cloud Lakehouse" Preview; managed Iceberg tables GA; Iceberg REST catalog Preview. [VERIFIED https://cloud.google.com/blog/products/data-analytics/the-future-of-data-lakehouse-for-the-agentic-era]
- 2026-07-29/31 (Next Tokyo): renamed **borderless Lakehouse**. [VERIFIED blog + release notes]
- 2026-11-02: cross-cloud caching GA; remote catalog providers Databricks Unity Catalog, AWS Glue, Snowflake Horizon, Workday Data Lake GA. [VERIFIED release notes]

**What it comprises** [VERIFIED https://docs.cloud.google.com/biglake/docs/introduction and the pages above]
1. **Open format**: Apache Iceberg (V2 GA, V3 Preview, V1 unsupported) on Cloud Storage.
2. **Lakehouse runtime catalog**: serverless metastore with an **Iceberg REST catalog** endpoint and a Hive catalog endpoint (GA 2026-10-14). One table definition, many engines: BigQuery, Spark, Flink, Trino, Hive; AlloyDB access in Preview.
3. **Managed table services**: compaction, clustering, snapshot expiry, garbage collection, multi-table transactions, CDC, Storage Write API ingest (Preview).
4. **Catalog federation** (zero copy): AWS Glue, Databricks Unity Catalog, Snowflake Horizon, Workday Data Lake, SAP Business Data Cloud; Salesforce named in the blog.
5. **Cross-cloud network**: Partner Cross-Cloud Interconnect for AWS (flat-rate, 1G–100G, no variable egress; hourly interconnect fee still applies) plus cross-cloud caching.
6. **Governance**: Knowledge Catalog; row/column security and masking on Iceberg tables GA 2026-11-18.
7. **Engines and agents**: BigQuery, Managed Service for Apache Spark (Lightning Engine), conversational analytics on Lakehouse tables, Data Agent Kit.

**Pricing** [VERIFIED https://cloud.google.com/products/lakehouse]: table management compute from $0.12 per DCU-hour; metadata storage from $0.04 per GiB-month after 1 GiB free; Class A operations $6.00 per million (5,000 free/month); Class B $0.90 per million (50,000 free/month). Data storage bills as Cloud Storage; queries bill as BigQuery or Spark.

**Claims to use with care**: "117% ROI" is a Forrester TEI estimate commissioned by Google; Google states it was named a Leader in the 2026 Gartner Magic Quadrant for Data Lakehouse Platforms. [VERIFIED solutions page]

---

## 3. Knowledge Catalog

- Current name: **Knowledge Catalog (formerly Dataplex Universal Catalog)**. Lineage of names: Data Catalog → Dataplex Catalog → Dataplex Universal Catalog → Knowledge Catalog. No migration needed. [VERIFIED https://docs.cloud.google.com/knowledge-catalog/docs/transition-dataplex-universal-catalog]
- Positioning: a "context graph" / semantic foundation that grounds AI agents, on top of classic catalog functions. [VERIFIED https://docs.cloud.google.com/dataplex/docs/introduction]
- Functions [VERIFIED same]:
  - Catalog: entries and **aspects** (typed metadata); automatic harvesting from BigQuery, AlloyDB, Spanner, Cloud Storage, Looker, Lakehouse runtime catalog; connectors for Oracle, PostgreSQL, Collibra.
  - **Lineage**, including column level.
  - **Data quality** scans (rule libraries, ML anomaly detection) and **data profiling**.
  - **Business glossary**; governance review workflow.
  - **Data insights** and AI-generated descriptions (Gemini); enrichment agents that mine wikis, READMEs, chat logs (Preview).
  - **Data products**: curated asset bundles with access groups, contracts and aspects; assets can be BigQuery, Agent Platform, Cloud Storage, Iceberg, Looker, Bigtable, Spanner, data agents. [VERIFIED https://docs.cloud.google.com/dataplex/docs/data-products-overview]
  - Agent access: semantic search, `LookupContext` API, verified queries, hosted remote **MCP server**, ADK bindings.
- Pricing [VERIFIED https://cloud.google.com/dataplex/pricing]:
  - Standard processing **$0.06 per DCU-hour** (100 DCU-hours/month free): Cloud Storage metadata harvesting.
  - Premium processing **$0.089 per DCU-hour**: lineage, data quality, profiling.
  - Metadata storage $0.002739726 per GiB-hour (≈ **$2 per GiB-month**); first 1 MiB free; auto-ingested technical metadata free (lineage metadata is not).
  - Data insights and enrichment: **data tokens**, $3 per 1M input, $20 per 1M output (enrichment billing starts at GA).
  - Free: API calls, catalog search, lake/zone/asset organisation.

---

## 4. Adjacent products

### Cloud Storage
Object store; the storage layer under Lakehouse/Iceberg tables and external tables. [VERIFIED https://cloud.google.com/storage/pricing]
| Class | Hourly rate (default regional tab) | ≈ per GiB-month | Min. duration | Retrieval fee |
|---|---|---|---|---|
| Standard | $0.000027397 | ≈ $0.020 | none | $0 |
| Nearline | $0.000013699 | ≈ $0.010 | 30 days | $0.01/GiB |
| Coldline | $0.000005479 | ≈ $0.004 | 90 days | $0.02/GiB |
| Archive | $0.000001644 | ≈ $0.0012 | 365 days | $0.05/GiB |

New on the page: **Rapid Cache** (read cache) and **Rapid Bucket** (zonal high-performance bucket). Autoclass moves objects between classes automatically. Use for raw/landing zones and open-format tables; not for row-level transactional access.

### Dataflow
Managed Apache Beam runner (Java, Python, Go) for batch and streaming with one model; autoscaling; exactly-once by default; templates and a job builder. Use for streaming ETL and transform-before-load; not needed when a Pub/Sub BigQuery subscription or SQL ELT is enough. [VERIFIED https://docs.cloud.google.com/dataflow/docs/overview]
Pricing, per second [VERIFIED https://cloud.google.com/dataflow/pricing]: batch $0.056/vCPU-h, $0.003557/GB-h, shuffle $0.011/GiB; FlexRS $0.0336/vCPU-h; streaming $0.069/vCPU-h, Streaming Engine $0.018/GiB or $0.089 per compute unit; Dataflow Prime DCU $0.06 batch, $0.089 streaming. CUDs: 20% (1-yr), 40% (3-yr).

### Managed Service for Apache Spark (formerly Dataproc)
Managed Spark/Hadoop in two modes: **clusters** and **serverless**. **Lightning Engine** = vectorised engine, Google claims up to 4.9x faster than open-source Spark. Use for existing Spark/Hadoop code, ML on Spark, open-format processing; prefer BigQuery for SQL analytics. [VERIFIED https://cloud.google.com/dataproc/pricing]
Pricing: serverless $0.06 per DCU-hour standard, $0.089 premium (Lightning Engine; interactive sessions are premium); 1-minute minimum; default workload minimum 12 DCUs. Clusters: **$0.010 per vCPU-hour** management fee on top of Compute Engine; Lightning Engine add-on $0.0025 per vCPU-hour from 2026-06-01.

### Pub/Sub
Global asynchronous messaging; typical latency ~100 ms; per-message leasing rather than partitions. Use for event ingestion and service decoupling; Google also offers Managed Service for Apache Kafka when Kafka compatibility is required. [VERIFIED https://docs.cloud.google.com/pubsub/docs/overview]
Pricing [VERIFIED https://cloud.google.com/pubsub/pricing]: throughput **$40 per TiB**, first 10 GiB/month free; BigQuery and Cloud Storage subscriptions $50 per TiB; import topics $50 (Kinesis) or $80 per TiB (Cloud Storage, Event Hubs, MSK, Confluent); storage $0.27 per GiB-month; Single Message Transforms $40 per TiB.

### Managed Service for Apache Airflow (formerly Cloud Composer)
Managed Airflow for cross-system orchestration. **Airflow 3 is GA** (since 2026-04-15); newest listed build Airflow 3.3.1; Airflow 2.11.1 is the last 2.x; new Gen 3 environments default to Airflow 3 from December 2026; no new Gen 2 versions after April 2027. [VERIFIED https://docs.cloud.google.com/composer/docs/release-notes]
Pricing (Gen 3) [VERIFIED https://cloud.google.com/composer/pricing]: $0.06 per DCU-hour (SKU is per 1,000 milli-DCU-hours), database storage ≈ $0.17 per GiB-month. Use when a DAG spans many systems; for BigQuery-only SQL chains use pipelines/Dataform.

### Dataform
SQLX-based ELT for BigQuery: dependency graph, assertions, Git (GitHub, GitLab, Azure DevOps, Bitbucket), workflow configurations. Engine behind BigQuery pipelines. **Free**; you pay BigQuery compute and Cloud Logging. [VERIFIED https://docs.cloud.google.com/dataform/docs/overview] [VERIFIED https://cloud.google.com/dataform/pricing]

### Datastream
Serverless CDC. Sources: Oracle, MySQL, PostgreSQL, AlloyDB, SQL Server, MongoDB, Spanner, Salesforce (Preview: SFMC, Dataverse, ServiceNow, Workday). Destinations: BigQuery, Cloud Storage. [VERIFIED https://docs.cloud.google.com/datastream/docs/overview]
Pricing [VERIFIED https://cloud.google.com/datastream/pricing]: CDC $2.00/GiB (first 2,500 GiB), $1.50, $1.20, $0.80 above 10,000 GiB; backfill first 500 GiB/month free then $0.40/GiB; AlloyDB and Spanner CDC first 100 GiB/month free.

### Looker, Data Studio, semantic layer
- **Looker** = governed enterprise BI built on the **LookML** semantic model. Editions Standard / Enterprise / Embed; each includes 10 Standard + 2 Developer users; platform price is "call sales", 1–3 year terms; user types Developer / Standard / Viewer. [VERIFIED https://cloud.google.com/looker/pricing]
- **Conversational Analytics in Looker**: questions resolve through LookML, so joins, metrics and permissions come from the model; data agents span up to 5 Explores. Billed in data tokens above the included allowance: **$3 per 1M input, $20 per 1M output**; overage billing starts 2027-02-01. [VERIFIED https://docs.cloud.google.com/looker/docs/conversational-analytics-overview] [VERIFIED looker pricing]
- **Data Studio** (formerly Looker Studio): free self-service dashboards; now also the place to open BigQuery data agents and Colab data apps. Data Studio Pro is the paid tier (price not on the page). Google's line: Data Studio for personal exploration, Looker for governed metrics. [VERIFIED https://cloud.google.com/blog/products/data-analytics/looker-studio-is-data-studio]
- BigQuery Graph ↔ Looker integration (Preview): graphs exposed as Looker views so a metric is identical in dashboards and agents. [VERIFIED Next '26 BigQuery blog]

---

## 5. Governance, security, sovereignty

| Product | What it does | Source |
|---|---|---|
| **Sensitive Data Protection** (ex-Cloud DLP) | Discovers, classifies, de-identifies sensitive data. Inspection $3.00/GB and transformation $2.00/GB via content methods; storage inspection jobs $1.00/GB; discovery priced by consumption or subscription mode; risk analysis bills as BigQuery. | [VERIFIED https://cloud.google.com/sensitive-data-protection/pricing] |
| **IAM** | Who can do what on which resource; inherited down org → folder → project → resource. | [VERIFIED https://docs.cloud.google.com/bigquery/docs/access-control] |
| **VPC Service Controls** | Service perimeters around managed services; ingress/egress rules; access levels; dry-run mode. Stops exfiltration with valid credentials. Complements IAM. | [VERIFIED https://docs.cloud.google.com/vpc-service-controls/docs/overview] |
| **Cloud KMS / CMEK / Autokey** | Customer-owned keys in Cloud KMS (location, rotation, destruction under customer control); Autokey provisions keys on demand. | [VERIFIED https://docs.cloud.google.com/kms/docs/cmek] |
| **Cloud EKM + Key Access Justifications** | Keys held outside Google; each key use carries a reason code that can be denied. | [VERIFIED https://cloud.google.com/sovereign-cloud] |
| **Assured Workloads** | Folders with enforced residency, personnel and key controls. Regional data boundaries include Australia, Hong Kong, India, Indonesia, Japan, Singapore, South Korea, Taiwan, EU, KSA; regulatory packages FedRAMP, IL2/4/5, CJIS, ITAR, HIPAA. | [VERIFIED https://docs.cloud.google.com/assured-workloads/docs/overview] |
| **Access Transparency / Access Approval** | Logs of Google staff access to customer data (who, where, why) / customer approval before access. | [VERIFIED https://docs.cloud.google.com/assured-workloads/access-transparency/docs/overview] |

**Sovereign cloud portfolio** [VERIFIED https://cloud.google.com/sovereign-cloud]
1. **Google Cloud Data Boundary** (public cloud): software-defined residency and access controls across "more than 25" regional and regulatory boundaries; EKM and Key Access Justifications; in-region ML processing.
2. **Google Cloud Dedicated** (partner-operated): isolated infrastructure run by a local partner under local law; designed to run up to 12 months disconnected. France: **S3NS** (Thales) operates PREMI3NS, SecNumCloud 3.2 qualified; being extended to Germany.
3. **Google Distributed Cloud** (on-premises, including air-gapped): Google stack inside the customer's perimeter, with Gemini and enterprise search available air-gapped.

BigQuery tie-in: Assured Workloads support requires Enterprise Plus or on-demand (§1.6).

---

## 6. Customer stories (all pages opened 2026-12-12)

| Company | Sector / region | What they did | Published numbers | URL |
|---|---|---|---|---|
| **BharatPe** | Payments, India | BigQuery + Gemini for merchant KYC and chargebacks | 2 PB/day across 1,000+ workflows; KYC 2 days → 5 s; chargebacks 48 h → seconds; queries 30 min → seconds | [VERIFIED https://cloud.google.com/customers/bharatpe-ai] |
| **BIDV** | Bank, Vietnam | Hybrid analytics + MLOps platform on BigQuery (raw/staging/gold), with partner Cloud Ace | 26M+ retail customers; model deployment 60+ → <30 days; delivery 12 → 7 months | [VERIFIED https://cloud.google.com/customers/bidv] |
| **Bank of East Asia** | Bank, Hong Kong | Unified data lakehouse on BigQuery for real-time customer decisioning | none published | [VERIFIED https://cloud.google.com/transform/what-japac-banks-learned-about-ai-transformation] (2026-04-17) |
| **M Lhuillier** | Financial services, Philippines | Core systems to Google Cloud; BigQuery data warehouse | 10+ systems; 2-year plan done in 8 months; 25M+ customers, 3,000+ branches | [VERIFIED https://cloud.google.com/customers/mlhuillier] |
| **Definity** | Insurance, Canada | Data platform on Google Cloud | All critical insurance data ingested in 10 months ("about half" industry norm); users doubled | [VERIFIED https://cloud.google.com/blog/products/data-analytics/unveiling-new-bigquery-capabilities-for-the-agentic-era] |
| **Myer** | Retail, Australia | BigQuery data agents over loyalty data | 50+ insight projects; analyst dependency −50%; $2M variance diagnosed in 30 min; ~270 brands segmented in 3 h | [VERIFIED https://cloud.google.com/customers/myer] |
| **Etsy** | Retail marketplace, US | Migrated to Google Cloud Lakehouse (Iceberg) | 3 PB migrated; joins up to 60% faster; setup in weeks not months | [VERIFIED https://cloud.google.com/customers/etsy-lakehouse] |
| **Target (Roundel)** | Retail media, US | Lakehouse + Managed Spark + BigQuery for ad measurement | Reporting latency 2 days → 2 hours | [VERIFIED https://cloud.google.com/customers/target] |
| **Delivery Hero** | Delivery/finance, Germany | SAP BW finance data modernised on BigQuery | Billing processing 10 h → 3 h; delivery time −40%; €100K+/yr saved | [VERIFIED https://cloud.google.com/customers/deliveryherounifiedglobalfinancedata] |
| **Grupo Bafar** | Food manufacturing, Mexico | SAP + Salesforce unified on BigQuery via Cortex Framework; AI agents for sales | 3 hours/day saved per sales executive | [VERIFIED https://cloud.google.com/customers/grupobafar] |
| **Wasco Berhad** | Energy/industrial manufacturing, Malaysia | Safety observations analysed in BigQuery + Gemini | Analysis weeks → minutes; 13 countries | [VERIFIED https://cloud.google.com/customers/wasco] |
| **Spotify** | Media | Iceberg on Google Cloud across BigQuery, Dataflow and OSS engines | quote only | [VERIFIED https://cloud.google.com/blog/products/data-analytics/the-future-of-data-lakehouse-for-the-agentic-era] |

Not found as current official stories in this pass: DBS, Bank Mandiri, CIMB, PayPay, Krungthai, HSBC. An older ANZ payments-data story exists only on Computerworld (search result, not opened).

---

## 7. Open items
- US multi-region prices were not read separately from us-central1; confirm on the region selector before publishing.
- Data Studio Pro price; Assured Workloads price; Access Transparency eligibility: not on the pages opened.
- Row-level / column-level / masking mechanics and `require_partition_filter` are from memory.
- Exact GA status of `AI.FORECAST`, `AI.GENERATE_TABLE`, `VECTOR_SEARCH` index types: check the SQL reference.
- Knowledge Catalog rename date (2026-04-10) and the Agent Platform rename date (2026-04-22) came from search snippets of official pages, not from a page I read in full.

## 8. URLs seen only in search results (not opened)
- https://cloud.google.com/blog/products/data-analytics/introducing-the-google-cloud-knowledge-catalog
- https://cloud.google.com/blog/products/ai-machine-learning/introducing-gemini-enterprise-agent-platform
- https://cloud.google.com/blog/products/data-analytics/borderless-lakehouse-integrates-with-gemini (ja; 2026-10-16, interconnect + caching GA)
- https://cloud.google.com/blog/topics/google-cloud-next/next26-day-1-recap
- https://cloud.google.com/resources/content/forrester-tei-data-takehouse
- https://cloud.google.com/customers/pvxpartners , https://cloud.google.com/customers/erste-digital
