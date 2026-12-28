# DP-600 (Microsoft Fabric Analytics Engineer Associate): sources

Every question is original, written by Tigertest from the facts in `facts.py`. No official practice assessment, sample question, exam dump or commercial prep question was read or used.

Owner: Microsoft. Exam DP-600, Implementing Analytics Solutions Using Microsoft Fabric, earns Microsoft Certified: Fabric Analytics Engineer Associate. Checked 2026-12-22: neither the study guide nor the exam page carries a retirement or replacement notice.

## Outline

- Study guide for Exam DP-600: Implementing Analytics Solutions Using Microsoft Fabric. https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-600 . Fetched 2026-12-22. Skills measured as of October 19, 2026: Maintain a data analytics solution 25-30%, Prepare data 45-50%, Implement and manage semantic models 25-30%, with the full list of skills under each. Change log against the previous version: "Query and analyze data" minor change, the rest no change. Pass mark: "A score of 700 or greater is required to pass." No newer outline is announced on the page.

## Format

- Exam DP-600: Implementing Analytics Solutions Using Microsoft Fabric (the exam page). https://learn.microsoft.com/en-us/credentials/certifications/exams/dp-600 . Fetched 2026-12-22 (last updated 10/19/2026). 100 minutes, proctored, may contain interactive components, first retake 24 hours after a failed attempt and a varying wait after that, offered in English, Japanese, Chinese (Simplified), German, French, Spanish and Portuguese (Brazil), scheduled through Pearson VUE, price varies by country (not quoted anywhere in the bank or the landing page). The certification is renewed every 12 months by a free online assessment on Microsoft Learn.
- Pass mark conversion for `passPct`: Microsoft reports a scaled score and 700 is the cut on a scale that tops out at 1000, so `passPct` is 70 by the awsdea convention. It is a practice target, not the share of questions needed on the real exam. Microsoft does not publish the number of questions.
- Per-test counts: the midpoints 27.5, 47.5 and 27.5 scaled to 50 give 14, 23 and 13 (the tie on the spare seat goes to the first domain in outline order). Each domain is then split by its count of skill bullets; the working is in `spec.json` `blueprintComment`.

## Product documentation (Microsoft Learn)

The study guide's "Find documentation" row points to the Microsoft Fabric documentation on Microsoft Learn, and its skills name Power BI, Power Query, T-SQL, KQL and DAX features that Microsoft documents there too. Every page below is Microsoft's own, was fetched on 2026-12-22, and gave the rules quoted word for word in `facts.py` EVIDENCE. Facts shared with the DP-700 sheet (version control, deployment pipelines, workspace and item access, OneLake security, labels and endorsement, shortcuts and mirroring, star schema loading, some KQL and T-SQL rules) were taken from `tools/next100/dp700/facts.py` and each quote was fetched again on 2026-12-22. Fabric and Power BI defaults and limits change, so a fact is rechecked on its page before it is edited.


### Maintain: security and governance
- Fabric permission model. https://learn.microsoft.com/en-us/fabric/security/permission-model . Fetched 2026-12-22. Gave: workspace and item access.
- Workspace roles. https://learn.microsoft.com/en-us/fabric/fundamentals/roles-workspaces . Fetched 2026-12-22. Gave: workspace and item access.
- Share items. https://learn.microsoft.com/en-us/fabric/fundamentals/share-items . Fetched 2026-12-22. Gave: workspace and item access.
- Warehouse row-level security. https://learn.microsoft.com/en-us/fabric/data-warehouse/row-level-security . Fetched 2026-12-22. Gave: row, column, object and file-level access.
- Warehouse column-level security. https://learn.microsoft.com/en-us/fabric/data-warehouse/column-level-security . Fetched 2026-12-22. Gave: row, column, object and file-level access.
- OneLake security model. https://learn.microsoft.com/en-us/fabric/onelake/security/get-started-onelake-security . Fetched 2026-12-22. Gave: row, column, object and file-level access.
- Semantic model row-level security. https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security . Fetched 2026-12-22. Gave: semantic model row-level and object-level security.
- Semantic model row-level security. https://learn.microsoft.com/en-us/power-bi/guidance/rls-guidance . Fetched 2026-12-22. Gave: semantic model row-level and object-level security.
- Semantic model object-level security. https://learn.microsoft.com/en-us/fabric/security/service-admin-object-level-security . Fetched 2026-12-22. Gave: semantic model row-level and object-level security.
- Manage Direct Lake models. https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-manage . Fetched 2026-12-22. Gave: semantic model row-level and object-level security.
- Endorsement overview. https://learn.microsoft.com/en-us/fabric/governance/endorsement-overview . Fetched 2026-12-22. Gave: sensitivity labels and endorsement.
- Information protection. https://learn.microsoft.com/en-us/fabric/governance/information-protection . Fetched 2026-12-22. Gave: sensitivity labels and endorsement.

### Maintain: analytics development lifecycle
- Git integration process. https://learn.microsoft.com/en-us/fabric/cicd/git-integration/git-integration-process . Fetched 2026-12-22. Gave: version control.
- Power BI Desktop projects. https://learn.microsoft.com/en-us/power-bi/developer/projects/projects-overview . Fetched 2026-12-22. Gave: Power BI Desktop projects.
- Power BI Desktop project semantic model folder. https://learn.microsoft.com/en-us/power-bi/developer/projects/projects-dataset . Fetched 2026-12-22. Gave: Power BI Desktop projects.
- Deployment pipelines intro. https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/intro-to-deployment-pipelines . Fetched 2026-12-22. Gave: deployment pipelines.
- Deployment process. https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/understand-the-deployment-process . Fetched 2026-12-22. Gave: deployment pipelines.
- Deployment rules. https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/create-rules . Fetched 2026-12-22. Gave: deployment pipelines.
- Assign a workspace. https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/assign-pipeline . Fetched 2026-12-22. Gave: deployment pipelines.
- Fabric impact analysis. https://learn.microsoft.com/en-us/fabric/governance/impact-analysis . Fetched 2026-12-22. Gave: impact analysis.
- Semantic model impact analysis. https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-dataset-impact-analysis . Fetched 2026-12-22. Gave: impact analysis.
- XMLA endpoint connectivity. https://learn.microsoft.com/en-us/power-bi/enterprise/service-premium-connect-tools . Fetched 2026-12-22. Gave: XMLA endpoint.
- Power BI Desktop templates. https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-templates . Fetched 2026-12-22. Gave: templates, data source files and shared semantic models.
- Data sources in Power BI Desktop. https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-data-sources . Fetched 2026-12-22. Gave: templates, data source files and shared semantic models.
- Build permission for shared semantic models. https://learn.microsoft.com/en-us/power-bi/connect-data/service-datasets-build-permissions . Fetched 2026-12-22. Gave: templates, data source files and shared semantic models.
- Semantic models across workspaces. https://learn.microsoft.com/en-us/power-bi/connect-data/service-datasets-across-workspaces . Fetched 2026-12-22. Gave: templates, data source files and shared semantic models.

### Prepare data: get data
- Data movement decision guide. https://learn.microsoft.com/en-us/fabric/data-factory/decision-guide-data-movement . Fetched 2026-12-22. Gave: connections and ingestion choices.
- Data source management. https://learn.microsoft.com/en-us/fabric/data-factory/data-source-management . Fetched 2026-12-22. Gave: connections and ingestion choices.
- OneLake catalog explore. https://learn.microsoft.com/en-us/fabric/governance/onelake-catalog-explore . Fetched 2026-12-22. Gave: OneLake catalog and Real-Time hub.
- Real-Time hub overview. https://learn.microsoft.com/en-us/fabric/real-time-hub/real-time-hub-overview . Fetched 2026-12-22. Gave: OneLake catalog and Real-Time hub.
- Decision guide: data store. https://learn.microsoft.com/en-us/fabric/fundamentals/decision-guide-data-store . Fetched 2026-12-22. Gave: choosing a data store.
- OneLake shortcuts. https://learn.microsoft.com/en-us/fabric/onelake/onelake-shortcuts . Fetched 2026-12-22. Gave: shortcuts and mirroring.
- Mirroring troubleshooting. https://learn.microsoft.com/en-us/fabric/mirroring/troubleshooting . Fetched 2026-12-22. Gave: shortcuts and mirroring.
- OneLake security model. https://learn.microsoft.com/en-us/fabric/onelake/security/get-started-onelake-security . Fetched 2026-12-22. Gave: shortcuts and mirroring.
- OneLake integration for semantic models. https://learn.microsoft.com/en-us/fabric/enterprise/powerbi/onelake-integration-overview . Fetched 2026-12-22. Gave: OneLake integration for Eventhouse and semantic models.
- Eventhouse OneLake availability. https://learn.microsoft.com/en-us/fabric/real-time-intelligence/event-house-onelake-availability . Fetched 2026-12-22. Gave: OneLake integration for Eventhouse and semantic models.

### Prepare data: transform data (model and enrich)
- Warehouse T-SQL surface area. https://learn.microsoft.com/en-us/fabric/data-warehouse/tsql-surface-area . Fetched 2026-12-22. Gave: enrich data with new columns or tables, star schema for a lakehouse or warehouse, views, functions and stored procedures.
- Dimensional modeling: dimension tables. https://learn.microsoft.com/en-us/fabric/data-warehouse/dimensional-modeling-dimension-tables . Fetched 2026-12-22. Gave: denormalize data, enrich data with new columns or tables, star schema for a lakehouse or warehouse, views, functions and stored procedures.
- Materialized lake views. https://learn.microsoft.com/en-us/fabric/data-engineering/materialized-lake-views/overview-materialized-lake-view . Fetched 2026-12-22. Gave: views, functions and stored procedures.
- Warehouse IDENTITY columns. https://learn.microsoft.com/en-us/fabric/data-warehouse/identity . Fetched 2026-12-22. Gave: enrich data with new columns or tables.
- Dimensional modeling: load tables. https://learn.microsoft.com/en-us/fabric/data-warehouse/dimensional-modeling-load-tables . Fetched 2026-12-22. Gave: star schema for a lakehouse or warehouse.
- Dimensional modeling: fact tables. https://learn.microsoft.com/en-us/fabric/data-warehouse/dimensional-modeling-fact-tables . Fetched 2026-12-22. Gave: denormalize data, star schema for a lakehouse or warehouse.

### Prepare data: transform data (clean and shape)
- T-SQL COUNT. https://learn.microsoft.com/en-us/sql/t-sql/functions/count-transact-sql . Fetched 2026-12-22. Gave: aggregate data.
- T-SQL GROUP BY. https://learn.microsoft.com/en-us/sql/t-sql/queries/select-group-by-transact-sql . Fetched 2026-12-22. Gave: aggregate data.
- KQL arg_max(). https://learn.microsoft.com/en-us/kusto/query/arg-max-aggregation-function . Fetched 2026-12-22. Gave: aggregate data.
- KQL dcount(). https://learn.microsoft.com/en-us/kusto/query/dcount-aggregation-function . Fetched 2026-12-22. Gave: aggregate data.
- KQL summarize operator. https://learn.microsoft.com/en-us/kusto/query/summarize-operator . Fetched 2026-12-22. Gave: aggregate data.
- KQL bin function. https://learn.microsoft.com/en-us/kusto/query/bin-function . Fetched 2026-12-22. Gave: aggregate data.
- Power Query group by. https://learn.microsoft.com/en-us/power-query/group-by . Fetched 2026-12-22. Gave: aggregate data.
- KQL join operator. https://learn.microsoft.com/en-us/kusto/query/join-operator . Fetched 2026-12-22. Gave: merge or join data.
- Power Query merge queries. https://learn.microsoft.com/en-us/power-query/merge-queries-overview . Fetched 2026-12-22. Gave: merge or join data.
- Power Query append queries. https://learn.microsoft.com/en-us/power-query/append-queries . Fetched 2026-12-22. Gave: merge or join data.
- KQL lookup operator. https://learn.microsoft.com/en-us/kusto/query/lookup-operator . Fetched 2026-12-22. Gave: merge or join data.
- T-SQL UNION. https://learn.microsoft.com/en-us/sql/t-sql/language-elements/set-operators-union-transact-sql . Fetched 2026-12-22. Gave: merge or join data.
- KQL union operator. https://learn.microsoft.com/en-us/kusto/query/union-operator . Fetched 2026-12-22. Gave: merge or join data.
- Power Query duplicates. https://learn.microsoft.com/en-us/power-query/working-with-duplicates . Fetched 2026-12-22. Gave: duplicate, missing and null values, filter data.
- Power Query fill values. https://learn.microsoft.com/en-us/power-query/fill-values-column . Fetched 2026-12-22. Gave: duplicate, missing and null values.
- T-SQL COALESCE. https://learn.microsoft.com/en-us/sql/t-sql/language-elements/coalesce-transact-sql . Fetched 2026-12-22. Gave: duplicate, missing and null values.
- T-SQL ISNULL. https://learn.microsoft.com/en-us/sql/t-sql/functions/isnull-transact-sql . Fetched 2026-12-22. Gave: duplicate, missing and null values.
- T-SQL NULLIF. https://learn.microsoft.com/en-us/sql/t-sql/language-elements/nullif-transact-sql . Fetched 2026-12-22. Gave: duplicate, missing and null values.
- KQL null values. https://learn.microsoft.com/en-us/kusto/query/scalar-data-types/null-values . Fetched 2026-12-22. Gave: duplicate, missing and null values.
- Dimensional modeling: load tables. https://learn.microsoft.com/en-us/fabric/data-warehouse/dimensional-modeling-load-tables . Fetched 2026-12-22. Gave: duplicate, missing and null values.
- T-SQL ROW_NUMBER. https://learn.microsoft.com/en-us/sql/t-sql/functions/row-number-transact-sql . Fetched 2026-12-22. Gave: duplicate, missing and null values.
- T-SQL TRY_CAST. https://learn.microsoft.com/en-us/sql/t-sql/functions/try-cast-transact-sql . Fetched 2026-12-22. Gave: convert column data types.
- Warehouse data types. https://learn.microsoft.com/en-us/fabric/data-warehouse/data-types . Fetched 2026-12-22. Gave: convert column data types.
- Power Query data types. https://learn.microsoft.com/en-us/power-query/data-types . Fetched 2026-12-22. Gave: convert column data types.
- Power Query Text/CSV connector. https://learn.microsoft.com/en-us/power-query/connectors/text-csv . Fetched 2026-12-28. Gave: alternate data type detection settings.
- KQL toint function. https://learn.microsoft.com/en-us/kusto/query/toint-function . Fetched 2026-12-22. Gave: convert column data types.
- KQL string operators. https://learn.microsoft.com/en-us/kusto/query/datatypes-string-operators . Fetched 2026-12-22. Gave: filter data.
- KQL where operator. https://learn.microsoft.com/en-us/kusto/query/where-operator . Fetched 2026-12-22. Gave: filter data.
- Power Query replace values. https://learn.microsoft.com/en-us/power-query/replace-values . Fetched 2026-12-22. Gave: filter data.

### Prepare data: query and analyze data
- Warehouse visual query editor. https://learn.microsoft.com/en-us/fabric/data-warehouse/visual-query-editor . Fetched 2026-12-22. Gave: visual query editor.
- Warehouse SQL query editor. https://learn.microsoft.com/en-us/fabric/data-warehouse/sql-query-editor . Fetched 2026-12-22. Gave: SQL queries.
- T-SQL HAVING. https://learn.microsoft.com/en-us/sql/t-sql/queries/select-having-transact-sql . Fetched 2026-12-22. Gave: SQL queries.
- T-SQL ranking functions. https://learn.microsoft.com/en-us/sql/t-sql/functions/row-number-transact-sql . Fetched 2026-12-22. Gave: SQL queries.
- T-SQL ranking functions. https://learn.microsoft.com/en-us/sql/t-sql/functions/dense-rank-transact-sql . Fetched 2026-12-22. Gave: SQL queries.
- T-SQL TOP. https://learn.microsoft.com/en-us/sql/t-sql/queries/top-transact-sql . Fetched 2026-12-22. Gave: SQL queries.
- T-SQL COUNT. https://learn.microsoft.com/en-us/sql/t-sql/functions/count-transact-sql . Fetched 2026-12-22. Gave: SQL queries.
- Warehouse T-SQL surface area. https://learn.microsoft.com/en-us/fabric/data-warehouse/tsql-surface-area . Fetched 2026-12-22. Gave: SQL queries.
- T-SQL AVG. https://learn.microsoft.com/en-us/sql/t-sql/functions/avg-transact-sql . Fetched 2026-12-22. Gave: SQL queries.
- KQL take operator. https://learn.microsoft.com/en-us/kusto/query/take-operator . Fetched 2026-12-22. Gave: KQL queries.
- KQL top operator. https://learn.microsoft.com/en-us/kusto/query/top-operator . Fetched 2026-12-22. Gave: KQL queries.
- KQL project and extend. https://learn.microsoft.com/en-us/kusto/query/project-operator . Fetched 2026-12-22. Gave: KQL queries.
- KQL project and extend. https://learn.microsoft.com/en-us/kusto/query/extend-operator . Fetched 2026-12-22. Gave: KQL queries.
- KQL coalesce function. https://learn.microsoft.com/en-us/kusto/query/coalesce-function . Fetched 2026-12-22. Gave: KQL queries.
- DAX queries. https://learn.microsoft.com/en-us/dax/dax-queries . Fetched 2026-12-22. Gave: DAX queries.
- DAX TOPN. https://learn.microsoft.com/en-us/dax/topn-function-dax . Fetched 2026-12-22. Gave: DAX queries.
- DAX SUMMARIZECOLUMNS. https://learn.microsoft.com/en-us/dax/summarizecolumns-function-dax . Fetched 2026-12-22. Gave: DAX queries.
- DAX query view. https://learn.microsoft.com/en-us/power-bi/transform-model/dax-query-view . Fetched 2026-12-22. Gave: DAX queries.

### Semantic models: design and build
- Storage mode in Power BI Desktop. https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-storage-mode . Fetched 2026-12-22. Gave: storage modes.
- Direct Lake overview. https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview . Fetched 2026-12-22. Gave: storage modes.
- Composite models. https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-composite-models . Fetched 2026-12-22. Gave: large storage format and composite models, storage modes.
- Star schema guidance. https://learn.microsoft.com/en-us/power-bi/guidance/star-schema . Fetched 2026-12-22. Gave: star schema and relationships.
- Active and inactive relationship guidance. https://learn.microsoft.com/en-us/power-bi/guidance/relationships-active-inactive . Fetched 2026-12-22. Gave: star schema and relationships.
- Many-to-many relationship guidance. https://learn.microsoft.com/en-us/power-bi/guidance/relationships-many-to-many . Fetched 2026-12-22. Gave: star schema and relationships.
- Model relationships. https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand . Fetched 2026-12-22. Gave: star schema and relationships.
- Auto date/time guidance. https://learn.microsoft.com/en-us/power-bi/guidance/auto-date-time . Fetched 2026-12-22. Gave: star schema and relationships.
- DAX variables guidance. https://learn.microsoft.com/en-us/power-bi/guidance/dax-variables . Fetched 2026-12-22. Gave: DAX calculations.
- DAX SELECTEDVALUE function. https://learn.microsoft.com/en-us/dax/selectedvalue-function-dax . Fetched 2026-12-22. Gave: DAX calculations.
- DAX SELECTEDVALUE guidance. https://learn.microsoft.com/en-us/power-bi/guidance/dax-selectedvalue . Fetched 2026-12-22. Gave: DAX calculations.
- DAX CALCULATE. https://learn.microsoft.com/en-us/dax/calculate-function-dax . Fetched 2026-12-22. Gave: DAX calculations.
- DAX CALCULATE. https://learn.microsoft.com/en-us/power-bi/guidance/dax-avoid-avoid-filter-as-filter-argument . Fetched 2026-12-22. Gave: DAX calculations.
- DAX USERELATIONSHIP. https://learn.microsoft.com/en-us/dax/userelationship-function-dax . Fetched 2026-12-22. Gave: DAX calculations.
- DAX REMOVEFILTERS. https://learn.microsoft.com/en-us/dax/removefilters-function-dax . Fetched 2026-12-22. Gave: DAX calculations.
- DAX TREATAS. https://learn.microsoft.com/en-us/dax/treatas-function . Fetched 2026-12-22. Gave: DAX calculations.
- DAX RANKX. https://learn.microsoft.com/en-us/dax/rankx-function-dax . Fetched 2026-12-22. Gave: DAX calculations.
- DAX OFFSET. https://learn.microsoft.com/en-us/dax/offset-function-dax . Fetched 2026-12-22. Gave: DAX calculations.
- DAX INDEX. https://learn.microsoft.com/en-us/dax/index-function-dax . Fetched 2026-12-22. Gave: DAX calculations.
- DAX ISINSCOPE. https://learn.microsoft.com/en-us/dax/isinscope-function-dax . Fetched 2026-12-22. Gave: DAX calculations.
- DAX SUMX. https://learn.microsoft.com/en-us/dax/sumx-function-dax . Fetched 2026-12-22. Gave: DAX calculations.
- DAX column and measure references. https://learn.microsoft.com/en-us/power-bi/guidance/dax-column-measure-references . Fetched 2026-12-22. Gave: DAX calculations.
- DAX ALLSELECTED. https://learn.microsoft.com/en-us/dax/allselected-function-dax . Fetched 2026-12-22. Gave: DAX calculations.
- Calculation groups. https://learn.microsoft.com/en-us/power-bi/transform-model/calculation-groups . Fetched 2026-12-22. Gave: calculation groups, format strings and field parameters.
- Dynamic format strings. https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-dynamic-format-strings . Fetched 2026-12-22. Gave: calculation groups, format strings and field parameters.
- Field parameters. https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-field-parameters . Fetched 2026-12-22. Gave: calculation groups, format strings and field parameters.
- Large semantic models. https://learn.microsoft.com/en-us/power-bi/enterprise/service-premium-large-models . Fetched 2026-12-22. Gave: large storage format and composite models.

### Semantic models: optimize enterprise-scale models
- Direct Lake overview. https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview . Fetched 2026-12-22. Gave: Direct Lake fallback and refresh, Direct Lake on OneLake or on SQL endpoint.
- How Direct Lake works. https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-how-it-works . Fetched 2026-12-22. Gave: Direct Lake fallback and refresh, Direct Lake on OneLake or on SQL endpoint.
- Direct Lake query performance. https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-understand-storage . Fetched 2026-12-22. Gave: Direct Lake fallback and refresh.
- Manage Direct Lake models. https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-manage . Fetched 2026-12-22. Gave: Direct Lake on OneLake or on SQL endpoint.
- Develop Direct Lake models. https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-develop . Fetched 2026-12-22. Gave: Direct Lake on OneLake or on SQL endpoint.
- Incremental refresh overview. https://learn.microsoft.com/en-us/power-bi/connect-data/incremental-refresh-overview . Fetched 2026-12-22. Gave: incremental refresh.
- DAX DIVIDE guidance. https://learn.microsoft.com/en-us/power-bi/guidance/dax-divide-function-operator . Fetched 2026-12-22. Gave: DAX performance.
- DAX filter argument guidance. https://learn.microsoft.com/en-us/power-bi/guidance/dax-avoid-avoid-filter-as-filter-argument . Fetched 2026-12-22. Gave: DAX performance.
- DAX error functions guidance. https://learn.microsoft.com/en-us/power-bi/guidance/dax-error-functions . Fetched 2026-12-22. Gave: DAX performance.
- DAX BLANK guidance. https://learn.microsoft.com/en-us/power-bi/guidance/dax-avoid-converting-blank . Fetched 2026-12-22. Gave: DAX performance.
- DAX COUNTROWS guidance. https://learn.microsoft.com/en-us/power-bi/guidance/dax-countrows . Fetched 2026-12-22. Gave: DAX performance.
- DAX variables guidance. https://learn.microsoft.com/en-us/power-bi/guidance/dax-variables . Fetched 2026-12-22. Gave: DAX performance.
- Bi-directional relationship guidance. https://learn.microsoft.com/en-us/power-bi/guidance/relationships-bidirectional-filtering . Fetched 2026-12-22. Gave: query and visual performance.
- Performance analyzer. https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-performance-analyzer . Fetched 2026-12-22. Gave: query and visual performance.
- Data reduction techniques for Import modeling. https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction . Fetched 2026-12-22. Gave: query and visual performance.
- User-defined aggregations. https://learn.microsoft.com/en-us/power-bi/transform-model/aggregations-advanced . Fetched 2026-12-22. Gave: query and visual performance.

## Not confirmed

- The number of questions: Microsoft does not publish it, so no count is stated anywhere.
- The exam fee: the exam page says the price varies by country, so no fee is stated.
- The raw share of questions needed to pass: Microsoft publishes only the scaled 700.
- Weights below the three skill areas: Microsoft gives none, so the split inside each area follows its count of skill bullets.

## Left out

- Format facts (time, pass mark, retakes, renewal, languages) are in `spec.json` only, never in questions.
- Pages that the repository fetcher could not read (HTTP 404 on 2026-12-22: fabric/data-warehouse/create-table-as-select, fabric/data-warehouse/views, power-bi/collaborate-share/service-datasets-share, fabric/fundamentals/direct-lake-fallback, sql/t-sql/queries/select-qualify-transact-sql) support no fact.

## Round 2 settlement (2026-12-22)

- Large semantic models, re-read 2026-12-22 at https://learn.microsoft.com/en-us/fabric/enterprise/powerbi/service-premium-large-models (where the power-bi/enterprise URL now lands). The page says "The default size limit is 1 GB" and also that the large format is "required for semantic models to grow beyond 10 GB", and that Desktop upload is "still limited to 10 GB". A question on the default limit therefore has two defensible answers (1 GB and 10 GB). DP600-SEM-028 no longer asks for the figure: it now rests on F671 (large format advised for any model that XMLA-based tools write to), which the same page states. F670 is not used by any question.
- The other blind-read disagreements (DP600-OPT-006, DP600-QRY-006, DP600-ALM-007, DP600-GET-011) were checked against the saved passages of F709, F504, F105 and F214. Each key is what the passage says and was kept; the stems were reworded, and GET-011 no longer offers a later step of the same flow as a wrong option.
- Giveaway rewrites moved these questions to other approved facts of the same topic: SEC-007 (F005), SEC-014 (F024), ALM-016 (F125), MDL-020 (F341), CLN-012 (F412), CLN-022 (F440), QRY-005 (F502), QRY-013 (F520), SEM-005 (F656), SEM-020 (F642), SEM-032 (F679), OPT-018 (F773).

## Round 3 settlement (2026-12-22)

- Blind-read disagreements DP600-GET-022, DP600-QRY-006 and DP600-OPT-006 were checked against the saved passages of F245 ("all new tables"; existing tables only with Apply to existing tables), F504 ("only the table with load enabled selected") and F709 ("prevents Direct Lake mode for the entire model"). Each key is what the passage says, so all three are unchanged.
- DP600-SEC-005 (F040): the four options now share one shape (what a user needs in order to promote), same fact and key.
- Giveaway rewrites, each on its same fact: DP600-ALM-002 (F110) no longer names cache.abf in the stem and sets localSettings.json against other project files that sound just as local; DP600-GET-002 (F210) now asks which models are listed without access (discoverable, against the endorsement badges); DP600-GET-010 (F213) now asks which item's tables show up in Real-Time hub.

## Second run, round 1 settlement (2026-12-22)

- DP600-ALM-007 (F105): Git integration process re-read 2026-12-22 at https://learn.microsoft.com/en-us/fabric/cicd/git-integration/git-integration-process . The Branches list says "Checkout new branch (must be workspace admin)", but the permissions section adds that when the workspace setting "Allow users with at least Contributor role to change Git branch" is enabled, "Contributors with write access to all items can switch branches and check out new branches". The blind reader's second answer was right for a workspace with that setting on. The stem now says the workspace settings are at their defaults, F105 carries the condition, and the key (Branch out to another workspace: Admin, Member, Contributor in both places) is unchanged.
- DP600-GET-002 (F205) and DP600-OPT-006 (F709) were checked against their saved passages ("Long-running queries might fail if they exceed the OAuth token expiration"; "prevents Direct Lake mode for the entire model"). Both keys are what the page says. GET-002 is unchanged; OPT-006 was reworded in plain words only.
- One option shape, same fact and key: DP600-OPT-009 (F713), DP600-OPT-018 (F773), DP600-QRY-001 (F503), DP600-QRY-019 (F536), DP600-SEC-008 (F004).
- Giveaway rewrites on the same fact: DP600-SEM-026 (F660, now asks the third value), DP600-GET-003 (F221, now asks what is true of the T-SQL users), DP600-MDL-011 (F320, wrong options are the type 1, 3 and 4 moves), DP600-QRY-013 (F520), DP600-CLN-008 (F403, now asks which expression). DP600-CLN-021 moved from F432 to the approved number fact F445 (Power Query data types, Data type detection).
- Plain-word rewrites, same fact and key: DP600-CLN-019, DP600-SEC-009, DP600-SEM-032.

- Round 2 fix (2026-12-22): two items a new reader could still answer after an earlier rewording were moved to another approved fact of the same topic. DP600-CLN-008 moved from F403 to F404 (KQL dcount(), Introduction: "Calculates an estimate of the number of distinct values"). DP600-QRY-013 moved from F520 to F521 (KQL top operator, Tip: "top 5 by name is equivalent to the expression sort by name | take 5"; the same page gives desc as the default order).

## December 28 edition review

The original question sources and their supporting product pages were reopened on 2026-12-28. The product documentation is continuously maintained and has no single effective date. Use the feature-specific conditions below.

- Microsoft exam retirement list. https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams . Fetched 2026-12-28. No replacement or end date listed for DP-600.
- Release or scope check for Workspace access and security. https://learn.microsoft.com/en-us/fabric/fundamentals/whats-new . Fetched 2026-12-28. Checked for changes to the applicable rules.
- Release or scope check for OneLake shortcut placement. https://learn.microsoft.com/en-us/fabric/onelake/onelake-iceberg-tables . Fetched 2026-12-28. Checked for changes to the applicable rules.
- Core mirroring and extended capabilities. https://learn.microsoft.com/en-us/fabric/mirroring/extended-capabilities . Fetched 2026-12-28. The troubleshooting page describes core table replication. The newer source-specific documentation supports views as an extended capability for Snowflake. Restrict the table question to core mirroring.
- Release or scope check for Core mirroring and extended capabilities. https://learn.microsoft.com/en-us/fabric/mirroring/extended-capabilities-views . Fetched 2026-12-28. Checked for changes to the applicable rules.
- Release or scope check for Semantic model design and storage modes. https://learn.microsoft.com/en-us/power-bi/fundamentals/whats-new . Fetched 2026-12-28. Checked for changes to the applicable rules.

### Rechecked decisions on December 28

- Microsoft Fabric Git and deployment permissions, fetched 2026-12-28. Both dated notices take effect on February 28, 2027. The examples distinguish workspace roles from item permissions.
- [Delta Lake table replacement](https://learn.microsoft.com/en-us/fabric/data-engineering/delta-lake-replace), fetched 2026-12-28. The cold reload example assumes the old log is gone. INSERT OVERWRITE preserves the log.
- [CALCULATETABLE](https://learn.microsoft.com/en-us/dax/calculatetable-function-dax), fetched 2026-12-28. REMOVEFILTERS can modify filter context for a table expression.
- [DAX COUNT](https://learn.microsoft.com/en-us/dax/count-function-dax), fetched 2026-12-28. The comparison with COUNTROWS uses dates in the same context.
- Reopened the other product references cited above on 2026-12-28. Checked security binding, lakehouse schemas, identity inserts, column folding, measure scope, model relationships, KQL indexing and Direct Lake fallback against the current sections cited in the fact sheet.

### Independent reread, 2026-12-28

Checked the report template prompts, direct children of data sources and the visual editor load setting against Microsoft Learn. Revised the role, permission and relationship scenarios to make the prerequisites explicit. Reviewed the Direct Lake limits by storage mode and removed clues between related questions.

```source-review
[
  {
    "kind": "exam",
    "topic": "DP-600 objectives, scoring and assessment window",
    "authority": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-600",
    "crossCheck": "https://learn.microsoft.com/en-us/credentials/certifications/exams/dp-600",
    "edition": "English skills measured from 2026-10-19",
    "checked": "2026-12-28",
    "effective": "2026-10-19",
    "outcome": "confirmed",
    "finding": "The study guide sets three skill areas and the scaled passing score of 700. The credential page confirms the 100-minute assessment. Practice uses raw scores and single answers."
  },
  {
    "kind": "product",
    "topic": "Workspace access and security",
    "authority": "https://learn.microsoft.com/en-us/fabric/fundamentals/roles-workspaces",
    "crossCheck": "https://learn.microsoft.com/en-us/fabric/fundamentals/whats-new",
    "edition": "Fabric public documentation, December 2026",
    "checked": "2026-12-28",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Workspace roles grant different access through T-SQL and Spark. Separate item grants can extend a role."
  },
  {
    "kind": "product",
    "topic": "Git integration and deployment pipelines",
    "authority": "https://learn.microsoft.com/en-us/fabric/cicd/git-integration/git-integration-process",
    "crossCheck": "https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/understand-the-deployment-process",
    "edition": "Fabric public documentation, December 2026",
    "checked": "2026-12-28",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Both documents announce permission changes for February 28, 2027. Use ordinary workspaces and the current role requirements. Recheck before the transition."
  },
  {
    "kind": "product",
    "topic": "Ingestion and data movement",
    "authority": "https://learn.microsoft.com/en-us/fabric/data-factory/decision-guide-data-movement",
    "crossCheck": "https://learn.microsoft.com/en-us/fabric/fundamentals/whats-new",
    "edition": "Fabric public documentation, December 2026",
    "checked": "2026-12-28",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The guide distinguishes copying data from continuous replication, shortcuts and event ingestion."
  },
  {
    "kind": "product",
    "topic": "OneLake shortcut placement",
    "authority": "https://learn.microsoft.com/en-us/fabric/onelake/onelake-shortcuts",
    "crossCheck": "https://learn.microsoft.com/en-us/fabric/onelake/onelake-iceberg-tables",
    "edition": "Fabric public documentation, December 2026",
    "checked": "2026-12-28",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The top-level placement rule used in this bank applies to a lakehouse without schemas."
  },
  {
    "kind": "product",
    "topic": "Warehouse transformations and table loading",
    "authority": "https://learn.microsoft.com/en-us/fabric/data-warehouse/identity",
    "crossCheck": "https://learn.microsoft.com/en-us/fabric/data-warehouse/tsql-surface-area",
    "edition": "Fabric public documentation, December 2026",
    "checked": "2026-12-28",
    "effective": null,
    "outcome": "confirmed",
    "finding": "System-generated identity values need not be sequential. Explicit inserts require separate handling and a reseed."
  },
  {
    "kind": "product",
    "topic": "Visual queries and SQL analytics",
    "authority": "https://learn.microsoft.com/en-us/fabric/data-warehouse/visual-query-editor",
    "crossCheck": "https://learn.microsoft.com/en-us/fabric/fundamentals/whats-new",
    "edition": "Fabric public documentation, December 2026",
    "checked": "2026-12-28",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Visual transformations must translate into supported SQL operations."
  },
  {
    "kind": "product",
    "topic": "Direct Lake and model performance",
    "authority": "https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview",
    "crossCheck": "https://learn.microsoft.com/en-us/fabric/fundamentals/whats-new",
    "edition": "Fabric public documentation, December 2026",
    "checked": "2026-12-28",
    "effective": null,
    "outcome": "resolved",
    "finding": "Use the specific guardrails table in Direct Lake overview. It applies maximum on-disk model size across all queries and other listed limits per query. The general fallback page overstates the scope of a single table breach. Use its maintenance recommendation for file counts only.",
    "conflict": "https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-how-it-works"
  },
  {
    "kind": "product",
    "topic": "Core mirroring and extended capabilities",
    "authority": "https://learn.microsoft.com/en-us/fabric/mirroring/extended-capabilities",
    "crossCheck": "https://learn.microsoft.com/en-us/fabric/mirroring/extended-capabilities-views",
    "edition": "Fabric mirroring, December 2026",
    "checked": "2026-12-28",
    "effective": null,
    "outcome": "resolved",
    "finding": "The troubleshooting page describes core table replication. The newer source-specific documentation supports views as an extended capability for Snowflake. Restrict the table question to core mirroring.",
    "conflict": "https://learn.microsoft.com/en-us/fabric/mirroring/troubleshooting"
  },
  {
    "kind": "product",
    "topic": "Semantic model design and storage modes",
    "authority": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-storage-mode",
    "crossCheck": "https://learn.microsoft.com/en-us/power-bi/fundamentals/whats-new",
    "edition": "Power BI Desktop, December 2026",
    "checked": "2026-12-28",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Storage modes control when data are read and cached. Check the model type before applying a storage rule."
  },
  {
    "kind": "product",
    "topic": "T-SQL expressions and null handling",
    "authority": "https://learn.microsoft.com/en-us/sql/t-sql/functions/isnull-transact-sql",
    "crossCheck": "https://learn.microsoft.com/en-us/sql/t-sql/language-elements/coalesce-transact-sql",
    "edition": "Transact-SQL reference for Fabric, December 2026",
    "checked": "2026-12-28",
    "effective": null,
    "outcome": "confirmed",
    "finding": "ISNULL follows the first expression type except for a literal NULL. COALESCE uses type precedence."
  }
]
```
