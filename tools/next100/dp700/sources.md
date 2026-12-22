# DP-700 (Microsoft Fabric Data Engineer Associate): sources

Every question is original, written by Tigertest from the facts in `facts.py`. No official practice assessment, sample question, exam dump or commercial prep question was read or used.

Owner: Microsoft. Exam DP-700, Implementing Data Engineering Solutions Using Microsoft Fabric, earns Microsoft Certified: Fabric Data Engineer Associate. Checked 2026-12-21: neither the study guide nor the certification page carries a retirement or replacement notice.

## Outline

- Study Guide for Exam DP-700: Implementing Data Engineering Solutions Using Microsoft Fabric. https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-700 . Fetched 2026-12-21 (page updated 2026-12-08). Skills measured as of October 19, 2026: Implement and manage an analytics solution 30-35%, Ingest and transform data 30-35%, Monitor and optimize an analytics solution 30-35%, with the full list of skills under each. Change log against the previous version: minor changes to "Configure Microsoft Fabric workspace settings" and "Optimize performance" only. Pass mark: "A score of 700 or greater is required to pass." No newer outline is announced on the page.

## Format

- Microsoft Certified: Fabric Data Engineer Associate (the DP-700 exam and certification page). https://learn.microsoft.com/en-us/credentials/certifications/exams/dp-700 (redirects to https://learn.microsoft.com/en-us/credentials/certifications/fabric-data-engineer-associate/ ). Fetched 2026-12-21 (last updated 10/19/2026). 100 minutes, proctored, may contain interactive components, first retake 24 hours after a failed attempt, offered in English, Japanese, Chinese (Simplified), Chinese (Traditional), German, French, Italian, Korean, Spanish and Portuguese (Brazil), scheduled through Pearson VUE, price varies by country (not quoted anywhere in the bank or the landing page). Certification renews by a free online assessment (study guide: associate certifications expire annually).
- Pass mark conversion for `passPct`: Microsoft reports a scaled score and 700 is the cut on a scale that tops out at 1000, so `passPct` is 70 by the awsdea convention. It is a practice target, not the share of questions needed on the real exam. Microsoft does not publish the number of questions.

## Product documentation (Microsoft Learn)

The study guide's "Find documentation" row points to the Microsoft Fabric documentation on Microsoft Learn. Every page below is Microsoft's own, was fetched on 2026-12-21, and gave the rules quoted word for word in `facts.py` EVIDENCE. Fabric defaults and limits change, so a fact is rechecked on its page before it is edited.


### Implement and manage: workspace settings and lifecycle
- Spark workspace settings. https://learn.microsoft.com/en-us/fabric/data-engineering/workspace-admin-settings . Fetched 2026-12-21. Gave: Spark workspace settings.
- Custom Spark pools. https://learn.microsoft.com/en-us/fabric/data-engineering/create-custom-spark-pools . Fetched 2026-12-21. Gave: Spark workspace settings.
- Starter pools. https://learn.microsoft.com/en-us/fabric/data-engineering/configure-starter-pools . Fetched 2026-12-21. Gave: Spark workspace settings.
- High concurrency. https://learn.microsoft.com/en-us/fabric/data-engineering/high-concurrency-overview . Fetched 2026-12-21. Gave: Spark performance, Spark workspace settings.
- Airflow workspace settings. https://learn.microsoft.com/en-us/fabric/data-factory/apache-airflow-jobs-workspace-settings . Fetched 2026-12-21. Gave: domains, OneLake and Airflow settings.
- Airflow job concepts. https://learn.microsoft.com/en-us/fabric/data-factory/apache-airflow-jobs-concepts . Fetched 2026-12-21. Gave: domains, OneLake and Airflow settings.
- Fabric domains. https://learn.microsoft.com/en-us/fabric/governance/domains . Fetched 2026-12-21. Gave: domains, OneLake and Airflow settings.
- OneLake diagnostics. https://learn.microsoft.com/en-us/fabric/onelake/onelake-diagnostics-overview . Fetched 2026-12-21. Gave: domains, OneLake and Airflow settings.
- Git integration process. https://learn.microsoft.com/en-us/fabric/cicd/git-integration/git-integration-process . Fetched 2026-12-21. Gave: version control.
- Deployment pipelines intro. https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/intro-to-deployment-pipelines . Fetched 2026-12-21. Gave: deployment pipelines and database projects.
- Deployment process. https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/understand-the-deployment-process . Fetched 2026-12-21. Gave: deployment pipelines and database projects.
- Deployment rules. https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/create-rules . Fetched 2026-12-21. Gave: deployment pipelines and database projects.
- Assign a workspace. https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/assign-pipeline . Fetched 2026-12-21. Gave: deployment pipelines and database projects.
- Warehouse source control. https://learn.microsoft.com/en-us/fabric/data-warehouse/source-control . Fetched 2026-12-21. Gave: deployment pipelines and database projects.

### Implement and manage: security and governance
- Fabric permission model. https://learn.microsoft.com/en-us/fabric/security/permission-model . Fetched 2026-12-21. Gave: row, column and object-level security, workspace and item access.
- Workspace roles. https://learn.microsoft.com/en-us/fabric/fundamentals/roles-workspaces . Fetched 2026-12-21. Gave: workspace and item access.
- Share items. https://learn.microsoft.com/en-us/fabric/fundamentals/share-items . Fetched 2026-12-21. Gave: workspace and item access.
- Warehouse row-level security. https://learn.microsoft.com/en-us/fabric/data-warehouse/row-level-security . Fetched 2026-12-21. Gave: row, column and object-level security.
- Dynamic data masking. https://learn.microsoft.com/en-us/fabric/data-warehouse/dynamic-data-masking . Fetched 2026-12-21. Gave: dynamic data masking.
- Warehouse column-level security. https://learn.microsoft.com/en-us/fabric/data-warehouse/column-level-security . Fetched 2026-12-21. Gave: row, column and object-level security.
- OneLake security model. https://learn.microsoft.com/en-us/fabric/onelake/security/get-started-onelake-security . Fetched 2026-12-21. Gave: OneLake security.
- Endorsement overview. https://learn.microsoft.com/en-us/fabric/governance/endorsement-overview . Fetched 2026-12-21. Gave: labels, endorsement and audit.
- Track user activities. https://learn.microsoft.com/en-us/fabric/admin/track-user-activities . Fetched 2026-12-21. Gave: labels, endorsement and audit.
- Information protection. https://learn.microsoft.com/en-us/fabric/governance/information-protection . Fetched 2026-12-21. Gave: labels, endorsement and audit.

### Implement and manage: orchestration
- Decision guide: copy, dataflow, Spark. https://learn.microsoft.com/en-us/fabric/fundamentals/decision-guide-pipeline-dataflow-spark . Fetched 2026-12-21. Gave: choosing an orchestration tool.
- Invoke pipeline activity. https://learn.microsoft.com/en-us/fabric/data-factory/invoke-pipeline-activity . Fetched 2026-12-21. Gave: choosing an orchestration tool.
- Pipeline runs. https://learn.microsoft.com/en-us/fabric/data-factory/pipeline-runs . Fetched 2026-12-21. Gave: schedules and event triggers.
- Pipeline parameters. https://learn.microsoft.com/en-us/fabric/data-factory/parameters . Fetched 2026-12-21. Gave: parameters and dynamic expressions.
- Develop and run notebooks. https://learn.microsoft.com/en-us/fabric/data-engineering/author-execute-notebook . Fetched 2026-12-21. Gave: parameters and dynamic expressions.
- Notebook public API. https://learn.microsoft.com/en-us/fabric/data-engineering/notebook-public-api . Fetched 2026-12-21. Gave: parameters and dynamic expressions.
- Notebook activity. https://learn.microsoft.com/en-us/fabric/data-factory/notebook-activity . Fetched 2026-12-21. Gave: parameters and dynamic expressions.

### Ingest and transform: loading patterns and batch ingestion
- Incremental copy tutorial. https://learn.microsoft.com/en-us/fabric/data-factory/tutorial-incremental-copy-data-warehouse-lakehouse . Fetched 2026-12-21. Gave: full and incremental loads.
- Dataflow Gen2 incremental refresh. https://learn.microsoft.com/en-us/fabric/data-factory/dataflow-gen2-incremental-refresh . Fetched 2026-12-21. Gave: full and incremental loads.
- Decision guide: data store. https://learn.microsoft.com/en-us/fabric/fundamentals/decision-guide-data-store . Fetched 2026-12-21. Gave: choosing a data store.
- OneLake shortcuts. https://learn.microsoft.com/en-us/fabric/onelake/onelake-shortcuts . Fetched 2026-12-21. Gave: OneLake shortcut errors, OneLake shortcuts.
- Mirroring overview. https://learn.microsoft.com/en-us/fabric/mirroring/overview . Fetched 2026-12-21. Gave: mirroring.
- Mirroring troubleshooting. https://learn.microsoft.com/en-us/fabric/mirroring/troubleshooting . Fetched 2026-12-21. Gave: mirroring.
- Copy activity. https://learn.microsoft.com/en-us/fabric/data-factory/copy-data-activity . Fetched 2026-12-21. Gave: pipeline and warehouse ingestion.
- Warehouse ingest data. https://learn.microsoft.com/en-us/fabric/data-warehouse/ingest-data . Fetched 2026-12-21. Gave: pipeline and warehouse ingestion.
- Dataflow Gen2 fast copy. https://learn.microsoft.com/en-us/fabric/data-factory/dataflows-gen2-fast-copy . Fetched 2026-12-21. Gave: pipeline and warehouse ingestion.

### Ingest and transform: batch transformation
- Dimensional modeling: load tables. https://learn.microsoft.com/en-us/fabric/data-warehouse/dimensional-modeling-load-tables . Fetched 2026-12-21. Gave: dimensional model preparation, duplicate, missing and late-arriving data.
- Dimensional modeling: dimension tables. https://learn.microsoft.com/en-us/fabric/data-warehouse/dimensional-modeling-dimension-tables . Fetched 2026-12-21. Gave: dimensional model preparation, duplicate, missing and late-arriving data.
- Dimensional modeling: fact tables. https://learn.microsoft.com/en-us/fabric/data-warehouse/dimensional-modeling-fact-tables . Fetched 2026-12-21. Gave: dimensional model preparation.
- KQL join operator. https://learn.microsoft.com/en-us/kusto/query/join-operator . Fetched 2026-12-21. Gave: transform, group and aggregate.
- KQL arg_max(). https://learn.microsoft.com/en-us/kusto/query/arg-max-aggregation-function . Fetched 2026-12-21. Gave: transform, group and aggregate.
- KQL dcount(). https://learn.microsoft.com/en-us/kusto/query/dcount-aggregation-function . Fetched 2026-12-21. Gave: transform, group and aggregate.
- KQL summarize operator. https://learn.microsoft.com/en-us/kusto/query/summarize-operator . Fetched 2026-12-21. Gave: transform, group and aggregate.
- Warehouse T-SQL surface area. https://learn.microsoft.com/en-us/fabric/data-warehouse/tsql-surface-area . Fetched 2026-12-21. Gave: T-SQL errors, transform, group and aggregate.

### Ingest and transform: streaming
- Eventstream Eventhouse destination. https://learn.microsoft.com/en-us/fabric/real-time-intelligence/event-streams/add-destination-kql-database . Fetched 2026-12-21. Gave: Eventstream processing.
- Eventstream event processor editor. https://learn.microsoft.com/en-us/fabric/real-time-intelligence/event-streams/process-events-using-event-processor-editor . Fetched 2026-12-21. Gave: Eventstream processing.
- Eventstream lakehouse destination. https://learn.microsoft.com/en-us/fabric/real-time-intelligence/event-streams/add-destination-lakehouse . Fetched 2026-12-21. Gave: Eventstream processing.
- Eventstream settings. https://learn.microsoft.com/en-us/fabric/real-time-intelligence/event-streams/configure-settings . Fetched 2026-12-21. Gave: Eventstream and Eventhouse performance, Eventstream processing.
- Default and derived streams. https://learn.microsoft.com/en-us/fabric/real-time-intelligence/event-streams/create-default-derived-streams . Fetched 2026-12-21. Gave: Eventstream processing.
- Query acceleration. https://learn.microsoft.com/en-us/fabric/real-time-intelligence/query-acceleration-overview . Fetched 2026-12-21. Gave: native tables, shortcuts and query acceleration.
- KQL database OneLake shortcuts. https://learn.microsoft.com/en-us/fabric/real-time-intelligence/onelake-shortcuts . Fetched 2026-12-21. Gave: OneLake shortcut errors, native tables, shortcuts and query acceleration.
- Eventhouse OneLake availability. https://learn.microsoft.com/en-us/fabric/real-time-intelligence/event-house-onelake-availability . Fetched 2026-12-21. Gave: native tables, shortcuts and query acceleration.
- Lakehouse streaming data. https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-streaming-data . Fetched 2026-12-21. Gave: Spark structured streaming.
- KQL update policy. https://learn.microsoft.com/en-us/kusto/management/update-policy . Fetched 2026-12-21. Gave: Eventhouse and Eventstream errors, KQL stream processing.
- KQL materialized views. https://learn.microsoft.com/en-us/kusto/management/materialized-views/materialized-view-overview . Fetched 2026-12-21. Gave: KQL stream processing.
- Stream Analytics window functions. https://learn.microsoft.com/en-us/azure/stream-analytics/stream-analytics-window-functions . Fetched 2026-12-21. Gave: windowing functions.

### Monitor and optimize: monitoring and alerts
- Monitor hub. https://learn.microsoft.com/en-us/fabric/admin/monitoring-hub . Fetched 2026-12-21. Gave: monitoring ingestion and transformation.
- Monitor pipeline runs. https://learn.microsoft.com/en-us/fabric/data-factory/monitor-pipeline-runs . Fetched 2026-12-21. Gave: alerts, monitoring ingestion and transformation.
- Workspace monitoring. https://learn.microsoft.com/en-us/fabric/fundamentals/workspace-monitoring-overview . Fetched 2026-12-21. Gave: alerts, monitoring ingestion and transformation.
- Dataflow Gen2 monitoring. https://learn.microsoft.com/en-us/fabric/data-factory/dataflows-gen2-monitor . Fetched 2026-12-21. Gave: monitoring ingestion and transformation.
- Warehouse query insights. https://learn.microsoft.com/en-us/fabric/data-warehouse/query-insights . Fetched 2026-12-21. Gave: monitoring ingestion and transformation.
- Eventstream monitoring. https://learn.microsoft.com/en-us/fabric/real-time-intelligence/event-streams/monitor . Fetched 2026-12-21. Gave: Eventhouse and Eventstream errors, monitoring ingestion and transformation.
- Semantic model refresh activity. https://learn.microsoft.com/en-us/fabric/data-factory/semantic-model-refresh-activity . Fetched 2026-12-21. Gave: semantic model refresh.
- Activator rules. https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-rules-overview . Fetched 2026-12-21. Gave: alerts.

### Monitor and optimize: errors
- Spark concurrency and queueing. https://learn.microsoft.com/en-us/fabric/data-engineering/spark-job-concurrency-and-queueing . Fetched 2026-12-21. Gave: Spark performance, notebook and Spark errors.
- Warehouse transactions. https://learn.microsoft.com/en-us/fabric/data-warehouse/transactions . Fetched 2026-12-21. Gave: T-SQL errors.
- Dataflow Gen2 gateway considerations. https://learn.microsoft.com/en-us/fabric/data-factory/gateway-considerations-output-destinations . Fetched 2026-12-21. Gave: pipeline and Dataflow Gen2 errors.
- Dataflow Gen2 refresh. https://learn.microsoft.com/en-us/fabric/data-factory/dataflow-gen2-refresh . Fetched 2026-12-21. Gave: pipeline and Dataflow Gen2 errors.
- Pipeline troubleshooting guide. https://learn.microsoft.com/en-us/fabric/data-factory/pipeline-troubleshoot-guide . Fetched 2026-12-21. Gave: pipeline and Dataflow Gen2 errors.
- KQL ingestion failures. https://learn.microsoft.com/en-us/kusto/management/ingestion-failures . Fetched 2026-12-21. Gave: Eventhouse and Eventstream errors.
- Troubleshoot OneLake security for SQL endpoints. https://learn.microsoft.com/en-us/fabric/onelake/security/troubleshoot-onelake-security-for-sql-analytics-endpoints . Fetched 2026-12-21. Gave: OneLake shortcut errors.
- Troubleshoot lakehouse errors. https://learn.microsoft.com/en-us/fabric/data-engineering/troubleshoot-lakehouse . Fetched 2026-12-21. Gave: notebook and Spark errors.
- Troubleshoot permission and capacity errors. https://learn.microsoft.com/en-us/fabric/data-engineering/troubleshoot-permissions-capacity . Fetched 2026-12-21. Gave: notebook and Spark errors.

### Monitor and optimize: performance
- KQL ingestion batching policy. https://learn.microsoft.com/en-us/kusto/management/batching-policy . Fetched 2026-12-21. Gave: Eventstream and Eventhouse performance.
- KQL caching policy. https://learn.microsoft.com/en-us/kusto/management/cache-policy . Fetched 2026-12-21. Gave: Eventstream and Eventhouse performance.
- KQL retention policy. https://learn.microsoft.com/en-us/kusto/management/retention-policy . Fetched 2026-12-21. Gave: Eventstream and Eventhouse performance.
- Lakehouse table maintenance. https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-table-maintenance . Fetched 2026-12-21. Gave: lakehouse table optimization, pipeline performance.
- Delta optimization and V-Order. https://learn.microsoft.com/en-us/fabric/data-engineering/delta-optimization-and-v-order . Fetched 2026-12-21. Gave: lakehouse table optimization.
- Tune file size. https://learn.microsoft.com/en-us/fabric/data-engineering/tune-file-size . Fetched 2026-12-21. Gave: lakehouse table optimization.
- Warehouse statistics. https://learn.microsoft.com/en-us/fabric/data-warehouse/statistics . Fetched 2026-12-21. Gave: warehouse and query performance.
- Warehouse result set caching. https://learn.microsoft.com/en-us/fabric/data-warehouse/result-set-caching . Fetched 2026-12-21. Gave: warehouse and query performance.
- Warehouse data clustering. https://learn.microsoft.com/en-us/fabric/data-warehouse/data-clustering . Fetched 2026-12-21. Gave: warehouse and query performance.
- Native execution engine. https://learn.microsoft.com/en-us/fabric/data-engineering/native-execution-engine-overview . Fetched 2026-12-21. Gave: Spark performance.
- Autotune. https://learn.microsoft.com/en-us/fabric/data-engineering/autotune . Fetched 2026-12-21. Gave: Spark performance.
- Intelligent cache. https://learn.microsoft.com/en-us/fabric/data-engineering/intelligent-cache . Fetched 2026-12-21. Gave: Spark performance.
- Copy activity performance. https://learn.microsoft.com/en-us/fabric/data-factory/copy-activity-performance-and-scalability-guide . Fetched 2026-12-21. Gave: pipeline performance.

## Notes on the sources

- Windowing functions: the study guide lists "Create windowing functions" under streaming. The window types (tumbling, hopping, sliding, session, snapshot) are taken from Microsoft's Azure Stream Analytics window functions page, the Microsoft reference that defines them. The facts state the window behaviour only and do not claim where in the Eventstream editor each window is set.
- KQL facts come from the Kusto documentation on Microsoft Learn, whose pages are marked as applying to Microsoft Fabric.
- Searches used: 4 of 10 (the study guide, then Dataflow Gen2 errors, eventstream troubleshooting and OneLake shortcut errors).

## Could not be confirmed

- The number of questions on the exam: Microsoft does not publish it.
- A dedicated Fabric page for notebookutils.notebook.run and runMultiple was not found at the URL tried, so notebook chaining is covered only by the parameters cell, exit value and Notebook activity facts.
- A page on eventstream source and destination error states beyond the Runtime logs and Data insights tabs was not found (the eventstream troubleshooting URL tried returned 404).

## Left out

- Fees, exam prices and anything else that varies by country.
- Preview features marked as preview on their page (interval-based schedules, run conditions, the Operations agent, the new Monitoring hub except its place in Microsoft's comparison table).
- SKU tables (node counts and VCores per capacity size) and region lists: they change often and are looked up, not recalled.
- Menu and button locations in the Fabric portal.
- PySpark and T-SQL syntax that is general language knowledge and not specific to Fabric, where no Microsoft Learn Fabric page states the rule.
