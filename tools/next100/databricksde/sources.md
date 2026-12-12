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
