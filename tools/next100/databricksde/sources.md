# databricksde sources: Databricks Certified Data Engineer Associate

Every question in this bank is original, written by Tigertest from the sources below. No official
sample, past or commercial questions were used, in whole or reworded.

## Outline (exam guide)

- Databricks Certified Data Engineer Associate Exam Guide, August 2026.
  https://www.databricks.com/sites/default/files/2026-10/Databricks-Certified-Data-Engineer-Associate-Exam-Guide-August-2026.pdf
  fetched 2026-12-12. Exam version published May 4, 2026; guide updated August 6, 2026 (newest of the
  guides a search returned; older guides from Mar 2025, Jul 2025, Nov 2025 and May 2026 exist).
  Gave: 7 sections and weights: 1 Databricks Intelligence Platform 6%; 2 Data Ingestion and Loading 21%;
  3 Data Transformation and Modeling 22%; 4 Working with Lakeflow Jobs 16%; 5 Implementing CI/CD 10%;
  6 Troubleshooting, Monitoring, and Optimization 10%; 7 Governance and Security 15%. Objectives per
  section. Names: Declarative Automation Bundles (formerly Databricks Asset Bundles), Lakeflow
  Declarative Pipelines / Spark Declarative Pipelines (formerly DLT), Git folders (formerly Repos),
  Lakeflow Jobs (formerly Workflows).

- Objectives per section (exam guide, August 2026, re-read 2026-12-12):
  1 Platform: architecture, Delta Lake, Unity Catalog; compute types, limits, cost models, choosing
  compute. 2 Ingestion: batch, streaming and incremental ingestion from local files and Lakeflow
  Connect; COPY INTO for incremental loads to UC tables; Auto Loader schema enforcement and evolution;
  Lakeflow Connect for enterprise sources; JDBC, ODBC or REST landing orchestrated by Lakeflow Jobs;
  choosing an ingestion method; semi-structured and unstructured data into Delta tables.
  3 Transformation: bronze to silver cleaning; joins and unions; column, row and table changes;
  deduplication and aggregation; basic Spark tuning parameters; gold objects (materialized views,
  views, streaming tables, tables); data quality checks. 4 Lakeflow Jobs: retries, conditional tasks,
  branching, looping; task types and DAG dependencies; schedules and triggers; time-based vs
  data-driven triggers. 5 CI/CD: Git folder workflows (branch, commit, push, pull request); bundle
  variables and target overrides; deploying bundles across dev, test, prod; Databricks CLI validate,
  deploy, manage. 6 Troubleshooting: run history trends; pipeline health in the Jobs UI; skew, shuffle
  and spill in the Spark UI; liquid clustering and predictive optimization; cluster startup failures,
  library conflicts, out-of-memory. 7 Governance: managed vs external tables and conversion; GRANT,
  REVOKE and DENY across the securable hierarchy; column masks and row filters; ABAC policies.
  Registration fee in the guide is left out (fees change).

## Format (exam guide, same file)

- 45 scored multiple-choice questions plus up to 10 unscored items; 90 minutes; online proctored or
  test center; English, Japanese, Brazilian Portuguese, Korean; no test aids; valid 2 years, renewed by
  the renewal exam or the current full exam; no prerequisites, 6 months hands-on recommended.
- Passing score: not stated in the guide.

- Databricks: Data Engineer Associate certification page.
  https://www.databricks.com/en/learn/certification/data-engineer-associate
  fetched 2026-12-12 (page modified 12/07/2026). Gave: exam current, links the August 2026 guide;
  45 scored multiple-choice questions, 90 minutes, Kryterion proctoring online or test center,
  retake after 14 days, valid 2 years, recertify on the current version. "Databricks doesn't publish
  passing scores." The 70% pass line in the practice tests is Tigertest's own, not Databricks'.

## Platform and feature documentation (docs.databricks.com)

- Configure schema inference and evolution in Auto Loader.
  https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/schema.md
  fetched 2026-12-12. Gave: sampling (first 50 GB or 1000 files), JSON/CSV/XML inferred as strings
  unless cloudFiles.inferColumnTypes is true, schema kept in _schemas under cloudFiles.schemaLocation,
  stream stops with UnknownFieldException on a new column, the five schemaEvolutionMode values and
  defaults (addNewColumns with no schema given, none when a schema is given), _rescued_data contents,
  schema hints used only when no schema is given, partition columns not part of schema evolution.
  Re-read 2026-12-12 (source check): Auto Loader adds _rescued_data automatically when it infers the
  schema; with a provided schema it is included only by setting rescuedDataColumn; fields named in
  another case than the schema go to _rescued_data.
- Auto Loader in production.
  https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/production.md
  fetched 2026-12-12. Gave: availableNow processes files that arrived before query start; default
  1000 files per micro-batch (file limit hard, byte limit soft); checkpoint location must have no
  lifecycle policy; cleanSource deletes or moves source files; RocksDB tracks discovered files so each
  is ingested one time; with file events run streams at least every 7 days.
- Manage data quality with pipeline expectations.
  https://docs.databricks.com/aws/en/ldp/expectations.md
  fetched 2026-12-12. Gave: warn (default, rows kept), ON VIOLATION DROP ROW, ON VIOLATION FAIL UPDATE
  (atomic rollback, no metrics); @dp.expect / expect_or_drop / expect_or_fail / expect_all*; only Python
  groups expectations; only streaming tables, materialized views and temporary views support
  expectations; metrics in the Tables tab View data quality or the event log.
- File arrival triggers.
  https://docs.databricks.com/aws/en/jobs/file-arrival-triggers.md
  fetched 2026-12-12. Gave: needs Unity Catalog volume or external location; best effort check every
  minute; without file events 50 jobs per workspace and 10,000 files per location; minimum time between
  triggers and wait after last change settings; READ on location and CAN MANAGE on the job.
- Automating jobs with schedules and triggers.
  https://docs.databricks.com/aws/en/jobs/triggers.md
  fetched 2026-12-12. Gave: trigger types (manual, scheduled, table update, file arrival, continuous,
  model update and job completion in Beta); default one active run per job; runs over max concurrency
  skipped when queueing is off; pausing a trigger leaves active runs running; continuous trigger cannot
  be combined with other triggers.
- Run jobs continuously.
  https://docs.databricks.com/aws/en/jobs/continuous.md
  fetched 2026-12-12. Gave: one running instance; under 60 s between runs; exponential backoff on
  failure; no task dependencies; retry policies not allowed; Pause, Resume, Restart run.
- Trigger jobs when source tables are updated.
  https://docs.databricks.com/aws/en/jobs/trigger-table-update.md
  fetched 2026-12-12. Gave: supported UC tables, MVs, streaming tables and views; run-as needs SELECT
  (plus USE CATALOG, USE SCHEMA); any or all tables; up to 25 tables (10 without file events); views
  fire when any dependent table changes.
- Run jobs on a schedule.
  https://docs.databricks.com/aws/en/jobs/scheduled.md
  fetched 2026-12-12. Gave: simple and advanced (Quartz cron) schedules; DST time zones can skip or
  delay hourly runs, use UTC for every absolute hour; 10 s minimum interval; not for low-latency jobs.
- Configure task dependencies (Run if).
  https://docs.databricks.com/aws/en/jobs/run-if.md
  fetched 2026-12-12. Gave: the six Run if options and default All succeeded; Upstream failed vs
  Excluded results; Excluded counts as success upstream; cancel propagation.
- Configure and edit tasks.
  https://docs.databricks.com/aws/en/jobs/configure-task.md
  fetched 2026-12-12. Gave: task types; default no retries; timeout applies to each retry; Timed Out
  status; duration warning threshold; disable task.
  Re-read 2026-12-12 (source check): the retry default depends on the job configuration; for most
  configurations no retries; continuous jobs use exponential backoff; serverless jobs auto-optimize
  retries by default.
- If/else condition task. https://docs.databricks.com/aws/en/jobs/tasks/if-else.md fetched 2026-12-12.
  Gave: == and != compare strings (12.0 == 12 is false), > >= < <= compare numbers; Depends on
  defaults to (true) branch; operands from task values and job parameters.
- For each task. https://docs.databricks.com/aws/en/jobs/tasks/for-each.md fetched 2026-12-12.
  Gave: JSON array inputs, {{input}} and {{input.key}}, concurrency default 1, no nested For each.
- Disabled tasks. https://docs.databricks.com/aws/en/jobs/disabled-tasks.md fetched 2026-12-12.
  Gave: disabled tasks skipped with Disabled termination code; repair uses each task's run state.
- Troubleshoot and repair job failures.
  https://docs.databricks.com/aws/en/jobs/repair-job-failures.md fetched 2026-12-12. Gave: Repair run
  re-runs unsuccessful tasks and their dependents from the beginning; successful tasks not re-run unless
  included; unfinished tasks cannot be repaired; repair parameters override; Restart run resets
  continuous backoff; Task run details page shows output and error.
- Use task values to pass information between tasks.
  https://docs.databricks.com/aws/en/jobs/task-values.md fetched 2026-12-12. Gave:
  dbutils.jobs.taskValues.set/get in Python notebooks only; 48 KiB JSON limit; JSON-serializable
  values; {{tasks.<task>.values.<key>}} reference recommended; debugValue for manual runs.
- Monitor Lakeflow Jobs. https://docs.databricks.com/aws/en/jobs/monitor.md fetched 2026-12-12.
  Gave: Runs tab matrix and list views; run history kept up to 60 days; matrix colours; Succeeded with
  failures when leaf tasks succeed; system.lakeflow tables for account-wide run records; Top 5 error types.
- Diagnose job performance. https://docs.databricks.com/aws/en/jobs/diagnose-job-performance.md
  fetched 2026-12-12. Gave: Spark UI for slow stages; quota or capacity delays cluster launch; instance
  pools cut start time.
- Spark UI diagnosis guide and sub-pages, fetched 2026-12-12:
  https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/index (5-step order),
  https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/long-spark-stage-page (skew when Max
  task duration is 50% or more above the 75th percentile; spill when execution memory runs low; fixes),
  https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/jobs-timeline (red failed jobs and
  removed executors, gaps, many small jobs),
  https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/failing-spark-jobs (event log first
  for removed executors: autoscaling, spot loss, executor OOM),
  https://docs.databricks.com/aws/en/optimizations/spark-ui-guide/spark-memory-issues (executor OOM
  causes and fixes; ratio of memory to cores matters).
- Adaptive query execution. https://docs.databricks.com/aws/en/optimizations/aqe fetched 2026-12-12.
  Gave: on by default; sort merge to broadcast at runtime (30MB), coalesce partitions, skew join
  (factor 5 x median and over 256MB), empty relations; shuffle partitions default 200 or auto;
  broadcast joins never skew-optimized; not for streaming queries.
- Liquid clustering. https://docs.databricks.com/aws/en/tables/clustering fetched 2026-12-12. Gave:
  replaces partitioning and ZORDER, not compatible with them; up to four keys; ALTER TABLE CLUSTER BY
  then OPTIMIZE FULL to recluster existing data; incremental OPTIMIZE; keys change without rewrite;
  GA on DBR 15.4 LTS and above.
- Automatic liquid clustering. https://docs.databricks.com/aws/en/tables/automatic-liquid-clustering
  fetched 2026-12-12. Gave: CLUSTER BY AUTO; needs predictive optimization; CREATE OR REPLACE without
  CLUSTER BY AUTO turns it off.
- Predictive optimization. https://docs.databricks.com/aws/en/optimizations/predictive-optimization
  fetched 2026-12-12. Gave: runs OPTIMIZE, VACUUM, ANALYZE on UC managed tables only; enabled by
  default; account, catalog, schema inheritance; serverless jobs compute; history in
  system.storage.predictive_optimization_operations_history; deletedFileRetentionDuration 7 days.

## Governance (docs.databricks.com)

- Privileges and securable objects in Unity Catalog (SQL reference).
  https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-privileges.md fetched 2026-12-12.
  Gave: securable list; privilege inheritance model 1.0; owner or MANAGE plus usage on parents needed
  to manage privileges; TABLE covers managed and external tables.
- Manage privileges in Unity Catalog.
  https://docs.databricks.com/aws/en/data-governance/unity-catalog/manage-privileges/index.md
  fetched 2026-12-12. Gave: owners have all privileges; ownership transfer rules; MANAGE; REVOKE
  succeeds even if never granted; users have no data access by default; workspace catalog defaults.
- Unity Catalog permissions concepts.
  https://docs.databricks.com/aws/en/data-governance/unity-catalog/access-control/permissions-concepts.md
  fetched 2026-12-12. Gave: catalog.schema.table namespace; grants inherit to current and future
  children; metastore grants do not inherit except READ METADATA; read needs USE CATALOG, USE SCHEMA
  and SELECT; write needs MODIFY; creator is initial owner; ownership does not inherit; MANAGE gives no
  data access; BROWSE at catalog level; MODIFY covers INSERT, UPDATE, DELETE; ALL PRIVILEGES excludes
  MANAGE and READ METADATA; denials inherit like grants (ABAC DENY policies).
- ABAC overview. https://docs.databricks.com/aws/en/data-governance/unity-catalog/abac/index.md
  fetched 2026-12-12. Gave: governed tags; row filter, column mask, GRANT and DENY (Beta) policies;
  policies attach to catalog, schema, table (metastore Beta) and apply when tags match.
- ABAC row filter and column mask policies.
  https://docs.databricks.com/aws/en/data-governance/unity-catalog/abac/policies.md fetched 2026-12-12.
  Gave: CREATE POLICY ... ROW FILTER or COLUMN MASK, TO and EXCEPT principals, MATCH COLUMNS has_tag;
  UDF with EXECUTE; MANAGE or ownership to create; DBR 16.4+ or serverless.
- ABAC policy evaluation.
  https://docs.databricks.com/aws/en/data-governance/unity-catalog/abac/policy-evaluation.md
  fetched 2026-12-12. Gave: one distinct row filter per table and one mask per column per user, else
  error; manual filter or mask conflicts with an ABAC one on the same target; unsupported runtime fails
  closed; views check base tables as the owner.
  Re-read 2026-12-12 (source check): users on older runtimes can read the table only when exempt
  from the policies; on dedicated access mode, Databricks delegates enforcement to serverless compute.
- Manually apply row filters and column masks.
  https://docs.databricks.com/aws/en/data-governance/unity-catalog/filters-and-masks/manually-apply.md
  fetched 2026-12-12. Gave: ALTER TABLE SET ROW FILTER f ON (cols) and DROP ROW FILTER; ALTER COLUMN
  SET MASK and DROP MASK; filter returns boolean; mask returns the column's type; one row filter per
  table; is_account_group_member; owner or MANAGE plus SELECT to apply; drop filter before its function.
- Convert an external table to a managed Unity Catalog table.
  https://docs.databricks.com/aws/en/tables/convert-external-managed fetched 2026-12-12. Gave:
  ALTER TABLE ... SET MANAGED (no MOVE or COPY for external tables); Delta only; DBR 17.3 LTS+ or
  serverless; OWNER or MANAGE; copies data and log with brief write block; history kept; old data
  kept 14 days for rollback; running streams must be restarted.
- Unity Catalog managed tables. https://docs.databricks.com/aws/en/tables/managed fetched 2026-12-12.
  Gave: default and recommended type; Delta default, Iceberg with USING iceberg; dropped managed table
  recoverable with UNDROP for 7 days by default, then data purged; predictive optimization by default.
- External tables. https://docs.databricks.com/aws/en/tables/external fetched 2026-12-12. Gave:
  LOCATION in a registered external location; CREATE EXTERNAL TABLE on the location plus USE CATALOG,
  USE SCHEMA, CREATE TABLE; formats DELTA, CSV, JSON, AVRO, PARQUET, ORC, TEXT; DROP removes metadata
  only; UC privileges not enforced on direct file access.

## CI/CD (docs.databricks.com)

- Substitutions and variables in Declarative Automation Bundles (formerly Databricks Asset Bundles).
  https://docs.databricks.com/dev-tools/bundles/variables fetched 2026-12-12. Gave: top-level
  variables mapping (description, default, lookup, type complex); ${var.name}; precedence --var, then
  BUNDLE_VAR_ env vars, then variable-overrides.json, then targets variables, then default; variables
  are deploy-time, run-time values go in job parameters; lookup resolves names to IDs and fails on
  zero or several matches; ${bundle.target} replaces ${bundle.environment};
  databricks bundle validate --output json shows resolved values.
- Configure bundles (databricks.yml). https://docs.databricks.com/aws/en/dev-tools/bundles/settings
  fetched 2026-12-12. Gave: one databricks.yml at the bundle root; bundle name required; include,
  variables, workspace, resources, targets, run_as mappings; exactly one target may be default: true;
  target settings override top-level ones and unset ones fall back; run_as user or service principal.
- Bundle CLI commands. https://docs.databricks.com/aws/en/dev-tools/cli/bundle-commands fetched
  2026-12-12. Gave: init from a template; validate checks configuration syntax and returns the bundle
  identity; deploy uses -t/--target or the default target and matches resources by ID; run starts a
  job, pipeline, app or script; destroy permanently deletes deployed jobs, pipelines and artifacts
  (prompts unless --auto-approve); summary; generate config for existing jobs and pipelines;
  deployment bind links a bundle resource to an existing one; --force-lock only for a stale lock.
- Bundle deployment modes. https://docs.databricks.com/aws/en/dev-tools/bundles/deployment-modes.md
  fetched 2026-12-12. Gave: development mode prefixes names with [dev <short user name>], marks
  pipelines development: true, allows --cluster-id override, pauses schedules and triggers, allows
  concurrent runs, disables the deployment lock; production mode fails unless pipelines have
  development: false, checks git.branch (bypass with --force), recommends run_as a service principal
  and otherwise requires run_as and permissions, blocks cluster overrides; presets override mode
  defaults and resource settings override presets.
- Run Git operations on Databricks Git folders (formerly Repos).
  https://docs.databricks.com/aws/en/repos/git-operations-with-repos fetched 2026-12-12. Gave: clone
  with Create > Git folder (CAN MANAGE on the parent folder and Git credentials); Create Branch from a
  base branch; switching branches carries uncommitted changes unless they conflict; Commit & Push is
  one step with a required message; pull clears notebook state; merge (recommended for beginners),
  rebase (force pushes) and reset (hard reset plus force push, discards local and remote changes);
  conflict resolution then Mark As Resolved; pull requests are created in the Git provider; source
  notebook outputs not committed by default; sparse checkout set only at clone time.

## Ingestion beyond Auto Loader (docs.databricks.com)

- COPY INTO (SQL reference). https://docs.databricks.com/sql/language-manual/delta-copy-into.html
  fetched 2026-12-12. Gave: loads files into an existing Delta table; retryable and idempotent, skips
  files already loaded even if modified; force = true reloads; FILES list up to 1000 names, not with
  PATTERN; FILEFORMAT values; COPY_OPTIONS mergeSchema default false; VALIDATE checks without writing
  (VALIDATE n ROWS); concurrent runs only on distinct file sets; external location READ FILES; Auto
  Loader recommended for directories with very many files.
- Get started using COPY INTO. https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/copy-into/
  fetched 2026-12-12. Gave: empty placeholder Delta table with CREATE TABLE IF NOT EXISTS plus
  mergeSchema = true lets COPY INTO infer the schema (DBR 11.3 LTS+); the empty table cannot take
  INSERT INTO or MERGE INTO before the first load; sources include Unity Catalog volumes; Databricks
  suggests streaming tables to SQL users for more scalable file ingestion.
- Ingestion overview. https://docs.databricks.com/aws/en/ingestion/overview fetched 2026-12-12. Gave:
  Lakeflow Connect managed connectors (database CDC: MySQL, PostgreSQL, Oracle, SQL Server; SaaS:
  Salesforce, HubSpot, Jira, Workday; file; streaming; query-based); managed connectors read and write
  incrementally; start with the most managed layer (connectors, then pipelines, then Structured
  Streaming); Lakehouse Federation queries external sources without copying; Add data UI uploads
  local files.
- Lakeflow Connect managed connectors. https://docs.databricks.com/aws/en/ingestion/lakeflow-connect/
  fetched 2026-12-12. Gave: connection is a UC securable holding source credentials; database
  connectors add an ingestion gateway and staging storage; destination tables are streaming tables;
  query-based and streaming pipelines run on serverless; first run ingests everything, later runs
  only changes; a custom schedule creates a Lakeflow job; gateway runs as a continuous task; failed
  connectors retry with exponential backoff and resume from the last cursor.
- Create or modify a table using file upload. https://docs.databricks.com/aws/en/ingestion/create-or-modify-table
  fetched 2026-12-12. Gave: for small local CSV, TSV, JSON, Avro, Parquet, Excel or text files; up to
  10 files and under 2 GB per upload; zip and tar not supported; creates a managed Delta table; needs
  running compute and permission to create tables in the schema; 50-row preview; types inferred for
  CSV and JSON unless detection is turned off, then all STRING; files already in cloud storage go
  through the add data UI or COPY INTO.

## Transformation and gold objects (docs.databricks.com)

- Streaming tables (Lakeflow Declarative Pipelines concepts).
  https://docs.databricks.com/aws/en/ldp/concepts/streaming-tables fetched 2026-12-12. Gave: Delta
  table with incremental processing; each input row handled once; suited to append-only ingestion
  from Auto Loader or message buses; owned by one pipeline, several flows may append; a changed
  query affects only new rows; full refresh re-reads all source data; joins do not recompute when a
  dimension table changes (materialized views do); AUTO CDC for updates and deletes; unbounded
  streams need a watermark; no CLONE.
- Materialized views. https://docs.databricks.com/aws/en/ldp/concepts/materialized-views fetched
  2026-12-12. Gave: cached query results refreshed on update; incremental refresh needs serverless,
  classic compute recomputes fully; result always correct; not for low latency; UDF behaviour changes
  need a manual full refresh; no CLONE; standalone MV/ST pipelines.
- What is change data capture (AUTO CDC, formerly APPLY CHANGES).
  https://docs.databricks.com/aws/en/data-engineering/what-is-cdc fetched 2026-12-12. Gave: sequencing
  column orders events, NULL sequence values unsupported, one update per key per sequence value; SCD
  type 1 keeps current state only; SCD type 2 keeps history with __START_AT and __END_AT, active rows
  have __END_AT NULL; AUTO CDC FROM SNAPSHOT diffs snapshots and misses interim changes; custom MERGE
  INTO logic described as complex and error-prone.
- Upsert into a Delta Lake table using merge. https://docs.databricks.com/aws/en/delta/merge.md
  fetched 2026-12-12. Gave: WHEN MATCHED (update or delete, clauses in order, all but the last
  conditional), WHEN NOT MATCHED (insert only, unspecified columns NULL), WHEN NOT MATCHED BY SOURCE
  (update or delete target rows with no source match); merge fails when several source rows update one
  target row, so deduplicate the source first; insert-only merge with WHEN NOT MATCHED THEN INSERT *
  avoids duplicate inserts but does not dedupe within the new batch; UPDATE SET * and INSERT * need
  matching columns unless schema evolution is on; foreachBatch for streaming merges.

## Platform (docs.databricks.com)

- Delta Lake tutorial. https://docs.databricks.com/aws/en/delta/tutorial.md fetched 2026-12-12. Gave:
  Delta is the default table format; DESCRIBE HISTORY; VERSION AS OF and TIMESTAMP AS OF; OPTIMIZE
  compacts small files; VACUUM removes old files; inserts must supply every column.
- Work with table history. https://docs.databricks.com/aws/en/tables/history.md fetched 2026-12-12.
  Gave: every write makes a version; logRetentionDuration default 30 days; deletedFileRetentionDuration
  default 7 days sets the VACUUM threshold; time travel needs log and data files; table@v123 syntax;
  RESTORE TABLE ... TO VERSION AS OF needs MODIFY, cannot restore a version whose files were vacuumed,
  and writes a dataChange commit so streams may reprocess data; history is not a long-term backup.
- Compute selection recommendations. https://docs.databricks.com/aws/en/compute/choose-compute
  fetched 2026-12-12. Gave: serverless recommended for interactive notebooks, jobs and pipelines;
  classic all-purpose compute needed for RDD APIs or R; avoid classic all-purpose compute for
  automated work; serverless SQL warehouses for BI and SQL (start in about 2 to 6 seconds), pro when
  serverless is unavailable or custom networking is needed, classic for basic exploration; serverless
  jobs default to performance-optimized mode, standard mode costs less for batch jobs that meet their
  timing.
- Configure compute for jobs. https://docs.databricks.com/aws/en/jobs/compute fetched 2026-12-12.
  Gave: serverless is the default for supported tasks in UC workspaces with serverless jobs; Spark
  Submit tasks need classic jobs compute; SQL and dbt tasks on SQL warehouses; all-purpose compute not
  recommended for production jobs; shared job compute starts with its first task, ends after its last,
  is scoped to one job run and shares one driver JVM; libraries go in a task's Dependent libraries, not
  the shared cluster configuration; serverless continuous jobs need bounded triggers such as
  availableNow.
- Ingest data as semi-structured variant type. https://docs.databricks.com/aws/en/ingestion/variant.md
  fetched 2026-12-12. Gave: VARIANT in Delta tables; parse_json fills a VARIANT column; Auto Loader
  singleVariantColumn loads each record into one VARIANT column with no schema evolution and no
  rescued data column; records up to 16 MB; COPY INTO FORMAT_OPTIONS singleVariantColumn; Kafka
  value wrapped in parse_json; store frequently queried fields as ordinary columns; VARIANT cannot be a
  clustering, partition or Z-order key, nor be compared, grouped, ordered or used in set operations.
- Query variant data. https://docs.databricks.com/aws/en/semi-structured/variant.md fetched
  2026-12-12. Gave: Databricks recommends VARIANT over JSON strings; raw:field colon path, dot or
  bracket for nested fields, 0-based array index; field names case sensitive; missing path returns
  NULL; :: cast; try_variant_get returns NULL on a failed cast; schema_of_variant and
  schema_of_variant_agg; variant_explode with LATERAL; is_variant_null tells a JSON null from SQL NULL.
  Runtime versions differ between this page (15.4+) and the ingestion page (15.3+), so no runtime
  fact is used.
- Lakeflow Declarative Pipelines concepts. https://docs.databricks.com/aws/en/ldp/concepts/ fetched
  2026-12-12. Gave: pipeline views are evaluated on demand, not persisted or published, usable only in
  the same pipeline; choose a materialized view for results many queries reuse, joins and
  aggregations, or sources with updates and deletes; a streaming table for continuously growing
  sources needing incremental, low-latency processing, always over a streaming source; triggered mode
  refreshes available data then stops, continuous mode keeps tables fresh; transient failures retried
  from task to flow to pipeline.

## What could not be confirmed or was left out

- Passing score: Databricks does not publish one; the 70% line is Tigertest's study line.
- Registration fee and other prices: left out (they change).
- ABAC DENY policies, metastore-level policies, identity and context attributes: Beta, left out. The
  guide's "DENY" objective is covered only through the documented rule that denials inherit like
  grants; no standalone SQL DENY statement is documented for Unity Catalog.
- Runtime version minimums for VARIANT: the two VARIANT pages disagree (15.3 vs 15.4), left out.
- Cluster startup failures and library conflicts: covered only by the job compute, Spark UI and
  diagnose-performance pages above; no separate troubleshooting page was read.
- Joins, unions and column functions: taught through MERGE, AUTO CDC and pipeline dataset choice;
  generic Spark API syntax not tested.

## Question review, 2026-12-21

Rechecked the following items against the primary sources listed below.

https://docs.databricks.com/aws/en/sql/language-manual/functions/is_account_group_member

https://docs.databricks.com/aws/en/dev-tools/databricks-utils

https://docs.databricks.com/aws/en/admin/system-tables/jobs

- Databricks on AWS documentation, read 2026-12-21. https://docs.databricks.com/aws/en/dev-tools/bundles/settings
  DBDE-CIC-005

- Databricks on AWS documentation, read 2026-12-21. https://docs.databricks.com/aws/en/sql/language-manual/functions/is_account_group_member
  DBDE-GOV-015

- Databricks on AWS documentation, read 2026-12-21. https://docs.databricks.com/aws/en/data-governance/unity-catalog/filters-and-masks/manually-apply
  DBDE-GOV-015

- Databricks on AWS documentation, read 2026-12-21. https://docs.databricks.com/aws/en/tables/external
  DBDE-GOV-022

- Databricks on AWS documentation, read 2026-12-21. https://docs.databricks.com/aws/en/ingestion/cloud-object-storage/auto-loader/schema
  DBDE-ING-008

- Databricks on AWS documentation, read 2026-12-21. https://docs.databricks.com/aws/en/ingestion/variant
  DBDE-ING-037

- Databricks on AWS documentation, read 2026-12-21. https://docs.databricks.com/aws/en/jobs/scheduled
  DBDE-JOB-015

- Databricks on AWS documentation, read 2026-12-21. https://docs.databricks.com/aws/en/dev-tools/databricks-utils
  DBDE-JOB-032

- Databricks on AWS documentation, read 2026-12-21. https://docs.databricks.com/aws/en/delta/merge
  DBDE-TRN-020, DBDE-TRN-022

- Databricks on AWS documentation, read 2026-12-21. https://docs.databricks.com/aws/en/dev-tools/cli/bundle-commands
  DBDE-CIC-012

- Databricks on AWS documentation, read 2026-12-21. https://docs.databricks.com/aws/en/jobs/monitor
  DBDE-OPT-004

- Databricks on AWS documentation, read 2026-12-21. https://docs.databricks.com/aws/en/admin/system-tables/jobs
  DBDE-OPT-005

- Databricks on AWS documentation, read 2026-12-21. https://docs.databricks.com/aws/en/admin/system-tables/
  DBDE-OPT-005
