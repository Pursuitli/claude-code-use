# R2 — Google Cloud operational (transactional / NoSQL) databases

Researched 2026-12-12. All prices are USD list prices for **Iowa (us-central1)** unless stated, read from the live pricing pages on 2026-12-12. Monthly figures are my arithmetic at 730 h/month. Tags: `[VERIFIED <url>]` = seen on a page fetched today; `[UNVERIFIED – from memory/secondary]` = not confirmed today. All competitor (AWS/Azure/OSS) statements are from memory unless tagged otherwise.

Source shorthand used below (all fetched 2026-12-12):

- SP-PRICE https://cloud.google.com/spanner/pricing · SP-ED https://docs.cloud.google.com/spanner/docs/editions-overview · SP-SLA https://cloud.google.com/spanner/sla · SP-Q https://docs.cloud.google.com/spanner/quotas · SP-COL https://docs.cloud.google.com/spanner/docs/columnar-engine · SP-PERF https://docs.cloud.google.com/spanner/docs/performance · SP-REP https://docs.cloud.google.com/spanner/docs/replication · SP-TT https://docs.cloud.google.com/spanner/docs/true-time-external-consistency
- AL-PRICE https://cloud.google.com/alloydb/pricing · AL-OV https://docs.cloud.google.com/alloydb/docs/overview · AL-SLA https://cloud.google.com/alloydb/sla · AL-Q https://docs.cloud.google.com/alloydb/quotas · AL-STOR https://cloud.google.com/blog/products/databases/alloydb-for-postgresql-intelligent-scalable-storage
- SQL-PRICE https://cloud.google.com/sql/pricing · SQL-ED https://docs.cloud.google.com/sql/docs/editions-intro · SQL-SLA https://cloud.google.com/sql/sla · SQL-HA https://docs.cloud.google.com/sql/docs/mysql/high-availability · SQL-Q https://docs.cloud.google.com/sql/docs/quotas
- BT-PRICE https://cloud.google.com/bigtable/pricing · BT-OV https://docs.cloud.google.com/bigtable/docs/overview · BT-ED https://docs.cloud.google.com/bigtable/docs/editions-overview · BT-PERF https://docs.cloud.google.com/bigtable/docs/performance · BT-SLA https://cloud.google.com/bigtable/sla · BT-Q https://docs.cloud.google.com/bigtable/quotas
- FS-PRICE https://cloud.google.com/firestore/pricing · FS-EPRICE https://cloud.google.com/firestore/enterprise/pricing · FS-ED https://docs.cloud.google.com/firestore/docs/editions-overview · FS-SLA https://cloud.google.com/firestore/sla · FS-Q https://docs.cloud.google.com/firestore/quotas
- NEXT26 https://cloud.google.com/blog/products/databases/whats-new-for-google-cloud-databases-at-next26 (dated 2026-04-22)

---

## 0. Renames & gotchas (read first)

1. **Docs moved host.** `cloud.google.com/<product>/docs/...` now 301-redirects to `docs.cloud.google.com/...`; pricing, SLA, blog and customer pages stay on `cloud.google.com` [VERIFIED by redirects observed today].
2. **Spanner has editions** (Standard / Enterprise / Enterprise Plus) since 2024-09-24; multi-region and dual-region need **Enterprise Plus**; Graph, full-text search, vector search, columnar engine, managed autoscaler need **Enterprise** or higher [VERIFIED SP-ED]. "Cloud Spanner" is still the name in the SLA text; product name is "Spanner".
3. **Spanner columnar engine is GA** (announced GA at Next '26, 2026-04-22; preview Feb 2026) [VERIFIED NEXT26; SP-COL carries no Preview label]. **Spanner Omni** (downloadable Spanner) went Preview at Next '26 and **GA on 2026-09-30** [VERIFIED https://cloud.google.com/blog/products/databases/spanner-omni-deploy-anywhere-version-of-spanner-is-now-ga].
4. **Bigtable now has editions**: Enterprise (the old product) and **Enterprise Plus** (in-memory tier, 64 TB/node tiered storage, SQL on Data Boost) [VERIFIED BT-ED, BT-PRICE]. "Cloud Bigtable" → "Bigtable".
5. **Firestore has editions**: Standard (per-document pricing; Native or Datastore mode) and **Enterprise** (per-unit pricing; Native mode or **MongoDB compatibility**; new query engine; text + geo search) [VERIFIED FS-ED]. "Datastore" is now "Firestore in Datastore mode", recommended only for legacy App Engine apps [VERIFIED https://docs.cloud.google.com/firestore/docs/firestore-or-datastore].
6. **AlloyDB Express** (Preview): scale-to-zero, ~2-second provisioning, 1–2 "compute unit" instances, max 20 GB, aimed at coding agents; billing "starts from December 2026" [VERIFIED AL-PRICE, AL-OV]. The `alloydb_ai_nl` natural-language extension is still Preview and Google now steers users to **QueryData** / conversational analytics instead [VERIFIED https://docs.cloud.google.com/alloydb/docs/ai/natural-language-overview].
7. **Memorystore's lead engine is Valkey** (versions 7.2, 8.0, 9.0, 9.1), not Redis [VERIFIED https://docs.cloud.google.com/memorystore/docs/valkey/product-overview].
8. **Adjacent renames visible on these pages**: Dataplex → **Knowledge Catalog**; Vertex AI → **Gemini Enterprise Agent Platform** / "Agent Platform"; BigLake Iceberg → "Lakehouse for Apache Iceberg"; umbrella = **Agentic Data Cloud** [VERIFIED NEXT26, SP-PRICE, AL create-ScaNN doc]. Confirm with the analytics/AI slices.
9. **Cloud SQL default edition differs by path**: console defaults to Enterprise Plus; API/gcloud default depends on engine version [VERIFIED SQL-ED]. Enterprise SLA 99.95% *excludes* maintenance; Enterprise Plus 99.99% *includes* it [VERIFIED SQL-ED].
10. **Stockholm region carve-out**: regional SLAs are lower there (Spanner regional 99.95%, AlloyDB 99.95%) [VERIFIED SP-SLA, AL-SLA]. All five SLA pages show "last modified October 14, 2026".

---

## 1. Cloud SQL (MySQL, PostgreSQL, SQL Server)

**Problem.** Run a standard open-source or SQL Server engine without owning patching, backups, failover, replication. It is the lift-and-shift default: the engine is the real community/Microsoft engine, so compatibility is near total.

**How it works.** One primary VM per instance with network block storage (Persistent Disk or Hyperdisk). HA ("regional") adds a standby VM in a second zone; storage is a regional disk **synchronously replicated to both zones before commit is acknowledged**; a per-second heartbeat triggers failover, and connections take roughly 60 s to re-establish [VERIFIED SQL-HA]. Read replicas use the engine's native **asynchronous** replication, can be cross-region, cascading, or external [VERIFIED https://docs.cloud.google.com/sql/docs/postgres/replication]. **Writes never scale out**: one primary, scale up only. Two editions: **Enterprise** (general-purpose + N4 machines, 99.95% SLA excl. maintenance, 7-day PITR logs, planned-operation downtime "few minutes") and **Enterprise Plus** (N2/C4/C4A/C4D, 99.99% incl. maintenance, sub-second planned downtime, local-SSD **data cache** claiming up to 4x reads, up to 3x write throughput, 35-day PITR, managed read pools, advanced DR with switchover + write endpoint, managed connection pooling) [VERIFIED SQL-ED]. pgvector is supported for vector search [VERIFIED https://cloud.google.com/sql].

**Limits.** Enterprise up to 96 vCPU / 624–640 GB; Enterprise Plus up to 128 vCPU / 864 GB (N2), C4D up to 192 vCPU / 1,512 GB [VERIFIED SQL-PRICE, SQL-ED]. Storage 64 TB (128 TB with Hyperdisk); PostgreSQL single table max 32 TB; shared-core 3 TB [VERIFIED SQL-Q and replication doc]. Versions supported per DMS matrix: MySQL 5.6–9.7, PostgreSQL 9.6–18, SQL Server 2017–2025 [VERIFIED https://docs.cloud.google.com/database-migration/docs/supported-databases]. No BYOL for SQL Server [VERIFIED SQL-PRICE]. Max ~10 replicas per primary [UNVERIFIED – from memory].

**Use when** a single node handles the write load, the app expects exact MySQL/PG/SQL Server behaviour, or it's a packaged app. **Not when** writes exceed one machine, you need >99.99% or zero-RPO multi-region, or heavy analytics on the same instance (use AlloyDB/BigQuery).

**Alternatives.** GCP: AlloyDB (PG, more performance), Spanner (scale-out). AWS RDS / Aurora; Azure SQL Database, Azure Database for PostgreSQL/MySQL Flexible Server; self-managed on GCE/GKE [UNVERIFIED – from memory].

**Pricing (us-central1, MySQL/PG)** [VERIFIED SQL-PRICE]: Enterprise vCPU $0.0413/h, memory $0.007/GiB-h; HA doubles both ($0.0826, $0.014). Enterprise Plus N2 vCPU $0.0537/h, memory $0.0091/GiB-h (HA $0.1074, $0.0182). SSD $0.000232877/GiB-h (≈$0.17/GiB-mo; HA ≈$0.34), backups ≈$0.08/GiB-mo, idle IPv4 $0.01/h. CUD prices shown are 25% (1-yr) and 52% (3-yr) below list. SQL Server licence per core-hour: Enterprise $0.47, Standard $0.13, Web $0.01134, Express $0; 4-core minimum; CUDs don't apply to licences. Worked example (mine): 4 vCPU/16 GiB Enterprise HA ≈ $0.554/h ≈ $405/mo before storage.

**Customers.** **Airwallex** (APAC-founded payments): 5,000+ databases, four DBAs, 99.99% on Cloud SQL Enterprise Plus for PostgreSQL [VERIFIED https://cloud.google.com/customers/airwallex-cloudsql]. **Global Payments**: SQL Server for high-priority transactions, PG/MySQL for value-added services; sub-second planned downtime, <1 min RTO, zero RPO, quarterly failover drills [VERIFIED https://cloud.google.com/blog/topics/financial-services/how-global-payments-built-a-resilient-architecture-for-scale-with-cloud-sql]. **CME Group** quoted on Cloud SQL + BigQuery [VERIFIED NEXT26]. **Square Enix** mobile-game backends on GKE + Cloud SQL Enterprise Plus [UNVERIFIED – search snippet of https://cloud.google.com/customers/intl/ja-jp/square-enix-infra].

---

## 2. AlloyDB for PostgreSQL

**Problem.** PostgreSQL compatibility with commercial-grade performance, availability and built-in analytics/AI — the Oracle/SQL Server "modernise to open" target and the answer to Aurora PostgreSQL.

**How it works.** Compute and storage are disaggregated. A **cluster** holds one **primary instance** (the only writer; HA = active + standby node in two zones) and optional **read pool instances** (up to 20 read nodes per cluster, load-balanced) [VERIFIED AL-OV]. The storage layer has three parts: (1) a low-latency **regional log store** where the primary synchronously persists WAL at commit; (2) a **log processing service (LPS)** that understands PostgreSQL WAL and continuously replays it into materialised blocks; (3) sharded, zone-failure-tolerant **regional block storage**. The primary ships only WAL (no full-page writes); replicas get WAL streamed to refresh caches and read blocks from shared storage, so adding read nodes adds no storage cost and restart recovery is short [VERIFIED AL-STOR, AL-PRICE]. The **columnar engine** is an *in-memory* column store (default 30% of instance RAM) with its own planner/executor and auto-columnarisation; it accelerates scans/joins/aggregates on primary or read pools [VERIFIED https://docs.cloud.google.com/alloydb/docs/columnar-engine/about]. Marketing claims: >4x faster than standard PostgreSQL for OLTP, up to 100x for analytics [VERIFIED https://cloud.google.com/alloydb]. Maintenance swaps servers with typically <1 s primary downtime [VERIFIED AL-OV]. Cross-region: up to 5 **asynchronous** read-only secondary clusters, promotable [VERIFIED https://docs.cloud.google.com/alloydb/docs/cross-region-replication/about-cross-region-replication].

**AlloyDB AI.** `vector` (customised pgvector), `alloydb_scann` (**ScaNN** tree-quantisation ANN index: faster build and smaller memory than HNSW), `google_ml_integration` (AI functions `ai.if`, `ai.rank`, `ai.generate`, `ai.forecast`; model endpoints incl. OpenAI/Anthropic), `alloydb_ai_nl` (NL→SQL, Preview) [VERIFIED AL-OV, https://docs.cloud.google.com/alloydb/docs/ai/create-scann-index, NEXT26]. Next '26: ScaNN to 10 billion vectors, up to 6x faster than HNSW in stock PG (Preview); lakehouse federation to BigQuery/Iceberg and one-click reverse ETL from BigQuery (Preview) [VERIFIED NEXT26].

**AlloyDB Omni.** Downloadable engine (same core, your storage) for on-prem, other clouds, laptop; includes columnar engine and AlloyDB AI; no disaggregated storage layer [VERIFIED https://docs.cloud.google.com/alloydb/omni/docs/overview].

**Limits.** Up to 288 vCPU / 2,232 GiB per node [VERIFIED AL-PRICE]; storage default quota 16 TiB, max 128 TiB per cluster [VERIFIED AL-Q]; PG 14–18 [VERIFIED DMS matrix]. SLA 99.99% for HA instances [VERIFIED AL-SLA]; "inclusive of maintenance" [UNVERIFIED – from memory].

**vs Cloud SQL.** Same single-writer model; AlloyDB adds shared log-structured storage (cheap, lag-light read scale), columnar engine, ScaNN, higher ceilings; Cloud SQL is cheaper at the low end, offers MySQL and SQL Server, and is unmodified community PostgreSQL. **vs Aurora.** Similar disaggregated idea; differences Google stresses: no per-I/O charges ("no opaque I/O charges" [VERIFIED AL-PRICE]), in-memory columnar HTAP, ScaNN, Omni portability. Aurora's counters: MySQL flavour, Serverless v2, Global Database, Limitless/DSQL for scale-out [UNVERIFIED – from memory].

**Use when** PG app needs more throughput/HA than Cloud SQL, mixed OLTP + operational analytics, vector/hybrid search next to transactional data, Oracle exits. **Not when** writes must scale beyond one primary or you need synchronous multi-region (Spanner); tiny/hobby workloads (cost floor); MySQL/SQL Server.

**Alternatives.** Cloud SQL PG, Spanner PG interface; Aurora PostgreSQL, Azure Database for PostgreSQL / HorizonDB, Neon, Crunchy, self-managed PG [UNVERIFIED – from memory].

**Pricing (us-central1)** [VERIFIED AL-PRICE]: N2/C4A vCPU $0.06608/h, memory $0.0112/GiB-h (1-yr CUD $0.04956/$0.0084; 3-yr $0.0317184/$0.005376). Storage $0.0004109/GiB-h (≈$0.30/GiB-mo), billed on use, shared by all instances. Standard backup ≈$0.10/GiB-mo. HA primary = 2 nodes billed. Worked example (mine): 2 vCPU/16 GiB ≈ $0.311/h ≈ $227/mo per node, ≈ $455/mo HA. Express: $0.115 per CU-hour, free tier 50 CU + 2 GB/month for 12 months.

**Customers.** **Urban Outfitters (URBN)**: IBM Sterling OMS moved to AlloyDB with two read replicas [VERIFIED https://cloud.google.com/blog/products/databases/urban-outfitters-moves-sterling-oms-to-alloydb-for-postgresql/]. **Cynergy Bank** (UK): app launch to account view in under three seconds with AlloyDB [VERIFIED https://cloud.google.com/customers/cynergy-bank]. **Apex Fintech**: margin calculations 50% faster, risk for 100,000 accounts in about a minute, no separate analytics system [VERIFIED https://cloud.google.com/blog/products/databases/alloydb-omni-secure-hybrid-database-modernization-for-finance].

---

## 3. Spanner

**Problem.** A relational, strongly consistent database whose **writes scale horizontally** and which survives zone or region loss with zero RPO and no manual sharding or failover.

**How it works.** Tables are ordered by primary key and automatically cut into **splits** (contiguous key ranges) that Spanner moves and re-splits by load and size. Each split is replicated by its own **Paxos** group; voting replicas vote on every write; one replica is leader; replica types are read-write, read-only (non-voting) and witness (vote, no data serving) [VERIFIED SP-REP]. Transactions spanning splits use two-phase commit across Paxos groups [UNVERIFIED – from memory, Spanner OSDI 2012 paper]. **TrueTime** is a clock API returning time with a bounded uncertainty; before a commit becomes visible Spanner **waits out the uncertainty** ("commit wait", typically a few ms, overlapping replication), so commit timestamps reflect real-time order. That yields **external consistency** — stricter than linearizability because it covers multi-row, multi-object transactions [VERIFIED SP-TT] — and lock-free consistent snapshot reads at a timestamp from any replica. **Interleaved tables** physically co-locate child rows under the parent key (depth ≤ 7) so parent-child reads and transactions stay inside one split [VERIFIED SP-Q, https://docs.cloud.google.com/spanner/docs/schema-and-data-model]. Monotonic keys create hotspots; hash or bit-reverse them [VERIFIED same]. Compute is **nodes / processing units** (1 node = 1,000 PU), decoupled from storage on Colossus.

**Configurations & SLA** [VERIFIED SP-SLA, SP-PRICE, SP-ED]: regional = 3 read-write replicas in 3 zones, **99.99%**; dual-region = 6 replicas across two regions in one country (au, de, in, jp listed), **99.999%**; multi-region = 5+ replicas (e.g. nam3), **99.999%**. Dual/multi need Enterprise Plus. Custom read-only replicas need Enterprise+.

**Editions** [VERIFIED SP-ED]: **Standard** — regional only, GoogleSQL + PostgreSQL dialects, key-value, BigQuery federation, Data Boost, reverse ETL, 7-day PITR. **Enterprise** — adds Spanner Graph, full-text search, vector search (KNN + ANN), columnar engine, managed autoscaler, tiered storage (SSD/HDD), incremental backups, Spanner queues. **Enterprise Plus** — adds multi-/dual-region, geo-partitioning (still Preview per SP-Q).

**Multi-model.** **Spanner Graph**: ISO **GQL**-compatible, maps existing tables to property graphs without migration; **not available in the PostgreSQL interface** [VERIFIED https://docs.cloud.google.com/spanner/docs/graph/overview]. **Full-text search**: search indexes, transactionally consistent results, spelling correction, ranking [VERIFIED https://docs.cloud.google.com/spanner/docs/full-text-search]. **Vector search** KNN + ANN [VERIFIED https://docs.cloud.google.com/spanner/docs/find-approximate-nearest-neighbors]. **Columnar engine (GA)**: default "Ressi" format is PAX (row-friendly); columnar engine adds column-dedicated block runs built during background compaction and merged with fresh updates at query time, so it stays strongly consistent; "up to 200x" scan speed-up; costs extra storage only; high-churn data benefits least [VERIFIED SP-COL]. **Data Boost**: serverless, isolated compute for analytics/exports/federated queries, billed per SPU [VERIFIED SP-PRICE]. **PostgreSQL interface**: PG wire protocol and dialect, but not full PostgreSQL — migrations "likely require some rework" [VERIFIED https://docs.cloud.google.com/spanner/docs/postgresql-interface]. A Cassandra interface also exists [VERIFIED nav on SP-ED].

**Limits** [VERIFIED SP-Q, SP-PERF]: 10 TiB storage per node (1,024 GiB per 100 PU below one node); 100 databases/instance; 5,000 tables/db; 1,024 columns; 10 MiB cell; 8 KiB key; commit 100 MiB and **80,000 mutations**; 20 joins/query. Approx. peak per node, regional SSD: 22,500 reads/s or 3,500 writes/s (22,500 with throughput-optimised writes); multi-region 15,000 / 2,700.

**Use when** write throughput or data size outgrows one primary; zero-RPO regional or multi-region HA; ledgers, payments, inventory, identity, game state; consolidating shards. **Not when** the app depends on deep PostgreSQL/MySQL features and extensions (stored procedures, triggers, arbitrary extensions) — use AlloyDB/Cloud SQL; tiny workloads sensitive to the floor; pure analytics (BigQuery).

**Alternatives.** GCP: AlloyDB, Bigtable (if no SQL/transactions needed). Elsewhere: Aurora DSQL, CockroachDB, YugabyteDB, TiDB, Azure Cosmos DB (NoSQL, tunable consistency), DynamoDB global tables (NoSQL) [UNVERIFIED – from memory].

**Pricing (us-central1)** [VERIFIED SP-PRICE]: per node-hour incl. all 3 replicas — Standard **$0.90**, Enterprise **$1.23**, Enterprise Plus **$1.71**; nam3 multi-region (EP) **$3.705**; dual-region (EP, "au" shown) $4.617. CUD 20% 1-yr / 40% 3-yr. One-hour minimum per provisioned capacity. Storage regional SSD $0.000410959/GiB-h (≈$0.30/GiB-mo), HDD ≈$0.06; nam3 SSD ≈$0.52/GiB-mo. Backup regional ≈$0.10/GiB-mo. Data Boost $1.17 per 1,000 SPU-hours. Multi-region adds replication charges ($0.04/GiB intra-NA). **Cost floor (my arithmetic):** 100 PU Standard regional = $0.09/h ≈ **$66/mo** + storage; 100 PU Enterprise ≈ $90/mo; 1 node Standard ≈ $657/mo; 1 node nam3 ≈ $2,705/mo. 100 PU as the minimum size [UNVERIFIED – from memory; pricing page prices "per 100 processing units"]. Free trial: 90 days, 10 GiB [VERIFIED SP-PRICE].

**Customers.** **Dojo** (UK payments): 2B+ transactions/yr, >£40B; transaction processing relies on Spanner [VERIFIED https://cloud.google.com/customers/dojo]. **Mercari / Merpay** (Japan mobile payments) chose Spanner [VERIFIED https://cloud.google.com/blog/products/databases/mercari-chose-cloud-spanner-to-help-power-merpay]. **Current** (US challenger bank): availability incidents "reduced to zero" after migrating [VERIFIED https://cloud.google.com/blog/products/databases/current-challenger-bank-database-resilience-spanner]. **Mercado Libre**: internal NewSQL service on Spanner; Omni for cross-cloud resilience [VERIFIED NEXT26]. Gaming: **Niantic (Pokémon GO)**, **Embark Studios** [VERIFIED https://cloud.google.com/blog/products/databases/choosing-cloud-spanner-for-game-development]. Google itself: Gmail migrated to Spanner [VERIFIED https://cloud.google.com/spanner].

---

## 4. Bigtable

**Problem.** Very high-throughput, low-latency key-based reads/writes over terabytes to petabytes of sparse data, where a relational engine is too slow or too expensive per byte.

**How it works.** A table is one giant **sorted map**: row key → column families → column qualifiers → timestamped cells (multiple versions); sparse (unused columns cost nothing). Only the **row key is indexed**, and rows are stored in lexicographic key order, so schema design *is* row-key design: put the fields you filter on at the front, avoid monotonically increasing keys (hotspots), keep related rows adjacent for range scans. Tables are sharded into **tablets** (contiguous row ranges, like HBase regions) stored as immutable **SSTables** on **Colossus**, plus a shared write log; **nodes hold no data, only pointers**, so rebalancing and node recovery move metadata, not bytes. A per-zone primary process splits hot/large tablets and redistributes them [all VERIFIED BT-OV]. Replication = add clusters (other zones/regions); it is asynchronous and eventually consistent across clusters, multi-primary; transactions are single-row only [UNVERIFIED – from memory]. APIs: native, **HBase** client [VERIFIED BT-OV], Cassandra-compatible client [UNVERIFIED – from memory], and **GoogleSQL for Bigtable** — SELECT only: no DML/DDL, no JOIN, subqueries, UNION or CTEs — plus **continuous materialized views** (incrementally maintained SQL aggregates) and logical views [VERIFIED https://docs.cloud.google.com/bigtable/docs/googlesql-overview, https://docs.cloud.google.com/bigtable/docs/continuous-materialized-views]. **Data Boost** = serverless isolated read compute for batch/analytics.

**Performance & limits** [VERIFIED BT-PERF, BT-Q, BT-ED]: per SSD node ≈17,000 reads/s or 14,000 writes/s (1 KB rows), <5 ms; HDD 500 reads/s; in-memory tier (Enterprise Plus, Preview at Next '26) 40,000–120,000 reads/s per node, sub-ms. Row key ≤4 KB; cell ≤10 MB recommended (100 MB hard); row ≤100 MB recommended (256 MB hard); ~100 column families. Storage per node: 5 TB SSD; tiered storage up to 32 TB/node (64 TB Enterprise Plus), tiered storage Preview.

**SLA** [VERIFIED BT-SLA]: 99.999% only with multi-cluster routing across **3+ regions**; 99.99% multi-cluster in <3 regions; 99.9% single cluster or single-cluster routing.

**Use when** time-series/IoT telemetry, adtech profiles and bidding, fraud/ML feature serving, personalisation, financial tick data, operational data fabric; known access patterns by key. **Not when** you need multi-row ACID, joins, secondary indexes or ad-hoc SQL (Spanner/AlloyDB); <~1 TB with modest QPS (cost floor, use Firestore); analytics (BigQuery).

**Alternatives.** GCP: Spanner (non-relational/Cassandra interface), Firestore. Elsewhere: DynamoDB, Amazon Keyspaces, Cosmos DB (Cassandra/Table API), Apache Cassandra/ScyllaDB/DataStax Astra, HBase, Aerospike [UNVERIFIED – from memory].

**Pricing (us-central1)** [VERIFIED BT-PRICE]: node **$0.65/h Enterprise** (≈$475/mo), **$0.85/h Enterprise Plus**; CUD 20%/40%. In-memory multiplier on the EP node: 1.0 @40k QPS, 1.235 @80k, 1.471 @120k. SSD $0.000232877/GiB-h (≈$0.17/GiB-mo); HDD ≈$0.026/GiB-mo; standard backup ≈$0.026, hot backup ≈$0.12. Data Boost $0.845 per 1,000 SPU-hours. Nodes bill while idle; each replicated cluster is billed separately. Floor: 1 node ≈ $475/mo + storage.

**Customers** (named on https://cloud.google.com/bigtable [VERIFIED]): **OpenX** — 150B+ ad requests/day with Bigtable + Memorystore; **Home Depot** personalisation; **Equifax** data fabric; **Macy's** mainframe scale-out; **MLB** tracking at 30 fps; **Sift**. **Ravelin** fraud detection for online retailers [VERIFIED https://cloud.google.com/blog/products/databases/how-ravelin-scales-fraud-detection-with-bigtable]. **Airwallex** real-time AI features with Zipline + Bigtable [VERIFIED as article title on NEXT26; article not read].

---

## 5. Firestore

**Problem.** Serverless document database for app backends: no capacity planning, automatic scaling, strong consistency, plus real-time sync and offline support for mobile/web clients.

**How it works.** Data is JSON-like **documents** in **collections** (subcollections to depth 100). Fully serverless: no instances; you pay per operation. Multi-region replication is synchronous with strongly consistent queries and ACID multi-document transactions [VERIFIED https://docs.cloud.google.com/firestore/mongodb-compatibility/docs/overview]. In **Standard** edition every query must be served by an index (single-field indexes automatic, composite ones declared), so query cost scales with result size, not collection size — which is also why ad-hoc filtering/joins are limited. Client SDKs open **real-time listeners** that push changes and cache locally for offline use; Firebase Security Rules gate direct-from-client access [VERIFIED FS-ED for real-time/offline; rules from memory]. Three access modes: **Native**, **Datastore mode** (legacy App Engine API, no real-time) and **MongoDB compatibility** (Enterprise only; existing MongoDB drivers and MQL) [VERIFIED FS-ED]. **Enterprise** edition: new query engine ("180+ stages/operators", queries with or without an index, joins/aggregations), SSD storage, text and geospatial search (Preview at Next '26), 16 MiB documents in MongoDB mode, claims up to 5x performance [VERIFIED FS-ED, NEXT26]. Mode is fixed at database creation.

**Limits** [VERIFIED FS-Q, FS-ED]: document 1 MiB (16 MiB MongoDB compat); 40,000 index entries per document; index entry 7.5 KiB; request 10 MiB; 100 databases/project. Sequential document IDs/monotonic indexed fields cause hotspotting; "500/50/5" ramp-up guidance [UNVERIFIED – from memory].

**SLA** [VERIFIED FS-SLA]: multi-region 99.999%, regional 99.99%.

**Use when** mobile/web apps, user profiles, catalogs, game/player state, chat, session/agent state; spiky or unknown load; small teams. **Not when** relational joins/complex transactions dominate, very high sustained write rates to narrow key ranges, heavy scans/analytics (per-read billing gets expensive), or you need full MongoDB feature parity — test first.

**Alternatives.** GCP: Bigtable, Spanner, MongoDB Atlas on Google Cloud (Marketplace). Elsewhere: DynamoDB, Amazon DocumentDB, Azure Cosmos DB (NoSQL / MongoDB API), MongoDB Atlas, Couchbase [UNVERIFIED – from memory].

**Pricing (us-central1)**. Standard [VERIFIED FS-PRICE]: reads **$0.03 / 100k docs**, writes **$0.09 / 100k**, deletes $0.01 / 100k, storage ≈$0.15/GiB-mo ($0.000205479/GiB-h), CUD 20%/40%. Free per day: 50,000 reads, 20,000 writes, 20,000 deletes, 1 GiB; one free database per project. Enterprise [VERIFIED FS-EPRICE]: read units $0.05 / million (4 KiB tranches), write units $0.26 / million (1 KiB tranches), real-time update units $0.30 / million, storage ≈$0.24/GiB-mo. Multi-region nam5 costs more ($0.06/$0.18/$0.02 per 100k) [UNVERIFIED – from memory].

**Customers.** **SeaMe** (social commerce, China/APAC): moved Standard → Enterprise with MongoDB compatibility to stop inventory overselling; 20% faster feature delivery [VERIFIED https://cloud.google.com/customers/seame]. **The Home Depot** ships mobile/web apps on Firestore; **Mayo Clinic**, **Dialpad**, **HighLevel** named [VERIFIED https://cloud.google.com/firestore]. "750,000+ monthly active developers" [VERIFIED same].

---

## 6. Memorystore (brief)

Managed in-memory store: **Valkey** (strategic; cluster mode enabled or disabled; one primary + 0–5 replicas per shard spread across zones), Redis Cluster, Redis (Basic/Standard tiers to 300 GB) and Memcached [VERIFIED https://docs.cloud.google.com/memorystore/docs/valkey/product-overview, https://docs.cloud.google.com/memorystore/docs/redis/memorystore-for-redis-overview, https://cloud.google.com/memorystore]. Scales to 250 nodes, "up to 99.99% SLA" [VERIFIED https://cloud.google.com/memorystore]. Valkey 9.0 GA with Bloom and JSON modules, ACLs, managed migration from self-managed Redis/Valkey [VERIFIED NEXT26]. Use for cache, sessions, leaderboards, rate limiting, low-latency vector lookups; not a system of record. Price (us-central1) per node-hour: shared-core-nano (1.4 GB) $0.0318, standard-small $0.1425, highmem-medium $0.1923; CUD 20%/40% [VERIFIED https://cloud.google.com/memorystore/valkey/pricing]. Alternatives: ElastiCache/MemoryDB, Azure Managed Redis, Redis Cloud [UNVERIFIED – from memory].

---

## 7. Database Migration Service and Datastream

**DMS** moves databases *into Cloud SQL and AlloyDB*: homogeneous (MySQL, PostgreSQL, SQL Server from on-prem, RDS, Aurora, Azure) and heterogeneous (**Oracle → Cloud SQL for PostgreSQL / AlloyDB**, incl. RAC, Exadata; not Autonomous DB), one-time or continuous (snapshot + CDC, minimal-downtime cutover), with Gemini-assisted schema/code conversion [VERIFIED https://docs.cloud.google.com/database-migration/docs/overview, .../supported-databases]. Homogeneous migrations are free; heterogeneous are billed like Datastream below [VERIFIED https://cloud.google.com/database-migration/pricing]. DMS does not target Spanner; Spanner migrations use the Spanner migration tool/Dataflow [UNVERIFIED – from memory].

**Datastream** is serverless **CDC**: reads source logs (binlog, WAL/logical replication, LogMiner, change streams) and lands backfill + changes in **BigQuery**, **Cloud Storage**, or **Iceberg tables**; sources: MySQL, Oracle, PostgreSQL, AlloyDB, SQL Server, MongoDB, **Spanner**, Salesforce (+ Preview SaaS sources) [VERIFIED https://docs.cloud.google.com/datastream/docs/overview, .../sources, .../destinations]. Pricing [VERIFIED https://cloud.google.com/datastream/pricing]: CDC $2.00/GiB (0–2,500 GiB/mo), $1.50 (–5,000), $1.20 (–10,000), $0.80 above; backfill first 500 GiB/mo free then $0.40/GiB; "processed bytes" can be 2–5x source size; **free tier 100 GiB CDC/month for AlloyDB and Spanner → BigQuery**. AWS analogue: DMS + zero-ETL integrations; Azure: Fabric mirroring; OSS: Debezium [UNVERIFIED – from memory].

---

## 8. Paths between operational DBs and BigQuery

| Direction | Mechanism | Notes |
|---|---|---|
| DB → BQ, replicate | **Datastream** CDC to BigQuery/Iceberg | Near-real-time copy; AlloyDB, Cloud SQL, Spanner, Oracle etc. [VERIFIED above] |
| BQ reads DB in place | **Federated queries** `EXTERNAL_QUERY` | Spanner, Cloud SQL, AlloyDB GA; Oracle/MySQL/PostgreSQL/SAP Datasphere Preview; query written in source dialect; slower than native storage [VERIFIED https://docs.cloud.google.com/bigquery/docs/federated-queries-intro] |
| BQ reads Spanner as tables | **Spanner external datasets** | Read-only tables mirroring a GoogleSQL or PG Spanner database, queried in BigQuery SQL [VERIFIED https://docs.cloud.google.com/bigquery/docs/spanner-external-datasets]; use **Data Boost** to isolate from OLTP [VERIFIED https://docs.cloud.google.com/bigquery/docs/spanner-federated-queries]; columnar engine accelerates these [VERIFIED NEXT26] |
| BQ reads Cloud SQL | `EXTERNAL_QUERY`; point the connection at a **read replica** | [VERIFIED https://docs.cloud.google.com/bigquery/docs/cloud-sql-federated-queries] |
| BQ reads Bigtable | **Bigtable external tables** | [VERIFIED https://docs.cloud.google.com/bigquery/docs/external-data-bigtable]; Bigtable Data Boost for isolation [UNVERIFIED – from memory] |
| BQ → Spanner | `EXPORT DATA` **reverse ETL** (batch or continuous) | Needs BigQuery Enterprise/Enterprise Plus reservation [VERIFIED https://docs.cloud.google.com/bigquery/docs/export-to-spanner] |
| BQ → Bigtable | `EXPORT DATA` reverse ETL | [VERIFIED https://docs.cloud.google.com/bigquery/docs/export-to-bigtable] |
| BQ → DB, streaming | **Continuous queries** | Destinations: BigQuery tables, Iceberg managed tables, Pub/Sub, **Bigtable**, **Spanner** [VERIFIED https://docs.cloud.google.com/bigquery/docs/continuous-queries-introduction] |
| BQ ↔ AlloyDB | Lakehouse federation from AlloyDB to BigQuery/Iceberg; one-click reverse ETL BigQuery → AlloyDB | Both **Preview** [VERIFIED NEXT26] |

---

## 9. Decision guide

| Question | Cloud SQL | AlloyDB | Spanner | Bigtable | Firestore | BigQuery |
|---|---|---|---|---|---|---|
| Write scale-out | No (1 primary) | No (1 primary) | **Yes** | **Yes** | Yes (serverless) | Batch/stream ingest, not OLTP |
| Consistency across regions | Async replicas | Async secondary clusters | **Synchronous, external consistency** | Eventual between clusters | Strong (multi-region) | n/a |
| Top SLA | 99.99% (EP) | 99.99% | **99.999%** (multi/dual) | 99.999% (3+ regions, multi-cluster) | 99.999% (multi-region) | 99.99% [UNVERIFIED – from memory] |
| SQL / compatibility | Real MySQL, PG, SQL Server | PG-compatible + extras | GoogleSQL or PG *dialect* (subset) | Key API, HBase; SELECT-only SQL | Document API, MongoDB API | GoogleSQL analytics |
| Transactions | Full ACID, one node | Full ACID, one node | Full ACID, distributed | Single row | Multi-document ACID | Not for OLTP |
| HTAP | Weak | **In-memory columnar** | Columnar engine + Data Boost | Data Boost, CMVs | No | It *is* the analytics side |
| Typical latency | ms | ms | single-digit ms (higher for multi-region writes) | <5 ms; sub-ms in-memory | single-digit ms reads | seconds |
| Schema | Rigid relational | Rigid relational | Relational + graph/search/vector | Sparse wide-column | Flexible documents | Columnar tables |
| List-price floor | ~tens of $/mo shared-core | ~$227/mo per 2-vCPU node | ~$66/mo (100 PU) | ~$475/mo (1 node) | $0 (free tier) | pay per query |

**Discriminating questions, in order:**
1. *Is it analytics or serving?* Scans over billions of rows with seconds-level latency → BigQuery. Everything below is serving.
2. *Do you need relational semantics (joins, multi-row transactions, constraints)?* No → Bigtable (huge, key-shaped, throughput-first) or Firestore (documents, app-facing, serverless).
3. *Will one primary carry the write load and is async cross-region DR acceptable?* Yes → Cloud SQL (cheapest, exact engine, MySQL/SQL Server) or AlloyDB (PG with more headroom, HTAP, vector).
4. *No — need write scale-out, zero-RPO region failure, or 99.999%* → Spanner, and budget for schema/key redesign.
5. *How deep is the PostgreSQL dependency?* Extensions, PL/pgSQL, triggers → AlloyDB/Cloud SQL. Spanner's PG interface is a dialect, not PostgreSQL.

**Where the marketing shorthand is wrong:**
- **"Spanner is for global apps."** Most value is regional: 3-zone synchronous replication at 99.99%, online scaling, no maintenance windows, no sharding. Standard edition is regional-only and starts near $66/month; Spanner is not inherently expensive at small scale, it is expensive in *multi-region* (≈3x compute, ≈1.7x storage, plus replication) [arithmetic from SP-PRICE].
- **"Spanner multi-region = low latency everywhere."** Writes commit through a Paxos quorum led from one leader region; distant writers pay cross-region round trips. Multi-region buys availability and local *reads*, not local writes (geo-partitioning, still Preview, addresses this).
- **"AlloyDB scales horizontally."** Reads do (read pools); **writes are single-primary**. Cross-region secondaries are asynchronous (non-zero RPO). It is not a distributed SQL database.
- **"AlloyDB columnar engine replaces a warehouse."** It is an in-memory accelerator sized by RAM (default 30%); good for operational analytics on hot data, not petabyte history.
- **"BigQuery can serve the app."** No row-level low-latency OLTP, DML quotas, seconds-scale latency; Google's own docs push serving out to Spanner/Bigtable via reverse ETL "without exhausting quotas and limits on BigQuery" [VERIFIED export-to-spanner doc].
- **"Bigtable has SQL now."** SELECT only, no joins/DML; it is still a key-design database. And its 99.999% needs three regions with multi-cluster routing, which is eventually consistent.
- **"Firestore is MongoDB-compatible."** It is a MongoDB-compatible *API* on Firestore's engine (Enterprise edition only); validate driver/feature coverage and the different pricing unit before promising a lift-and-shift.
- **"Cloud SQL Enterprise Plus = AlloyDB lite."** EP improves availability and I/O on the stock engine; it does not change the single-node storage architecture.
- **"Multi-model Spanner replaces Neo4j/Elastic/pgvector."** Graph, search, vector and columnar need Enterprise edition; Graph is GoogleSQL-only. Good for consolidation when the data already lives in Spanner; specialist engines still win on feature depth [judgement].

**Honest AWS/Azure mapping** [UNVERIFIED – from memory]: Cloud SQL ≈ RDS / Azure SQL & Flexible Server; AlloyDB ≈ Aurora PostgreSQL; Spanner ≈ Aurora DSQL (newer, PG-dialect, fewer features), CockroachDB, YugabyteDB, Cosmos DB for scale; Bigtable ≈ DynamoDB / Keyspaces / Cassandra; Firestore ≈ DynamoDB / DocumentDB / Cosmos DB / MongoDB Atlas; Memorystore ≈ ElastiCache; Datastream ≈ AWS DMS / zero-ETL.

---

## 10. Open items not verified today

- Explicit "minimum instance size 100 PU" sentence; two-phase-commit detail (paper); Bigtable cross-cluster consistency wording and Cassandra client doc (URL guess 404'd); Cloud SQL max replicas; Firestore multi-region (nam5) prices; AlloyDB SLA "including maintenance"; BigQuery SLA; all competitor product facts.
- Dual-region Spanner price quoted is the page's default selection ("au"); a US dual-region does not exist in the listed set (au, de, in, jp).
- Memorystore node memory sizes other than shared-core-nano were not extracted.
