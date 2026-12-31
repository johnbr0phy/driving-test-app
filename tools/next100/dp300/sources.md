# DP-300 practice sources

Checked 2026-12-31. Global English practice for the Azure Database Administrator Associate credential. All 200 practice questions are original. Only public exam metadata establishes scope. No actual exam items, recalls, training modules, practice assessments, sample questions or third-party preparation materials supply technical content.

## Active outline and change watch

- `study` [DP-300 study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-300) (2026-10-30), fetched 2026-12-31.
- `booking` [Azure Database Administrator Associate](https://learn.microsoft.com/en-us/credentials/certifications/azure-database-administrator-associate/) (2026-10-27), fetched 2026-12-31.
- `release` [Azure SQL Database changes](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/doc-changes-updates-release-notes-whats-new.md) (2026-12-10), fetched 2026-12-31.
- `examret` [Exam retirement calendar](https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams) (2026-11-04), fetched 2026-12-31.
- `certret` [Credential retirement calendar](https://learn.microsoft.com/en-us/credentials/support/credential-retirement) (2026-11-16), fetched 2026-12-31.
- `scoring` [Exam scoring and score reports](https://learn.microsoft.com/en-us/credentials/certifications/exam-scoring-reports) (2025-05-27), fetched 2026-12-31.
- `duration` [Exam duration and experience](https://learn.microsoft.com/en-us/credentials/support/exam-duration-exam-experience) (2026-03-31), fetched 2026-12-31.
- `mirelease` [SQL Managed Instance changes](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/managed-instance/doc-changes-updates-release-notes-whats-new.md) (2026-11-05), fetched 2026-12-31.
- `vmrelease` [SQL Server on Azure VMs changes](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/virtual-machines/windows/doc-changes-updates-release-notes-whats-new.md) (2026-09-23), fetched 2026-12-31 for F008.
- `sqlchanges` [What's New in SQL Server 2025](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/sql-server/what-s-new-in-sql-server-2025.md) (2026-09-28), fetched 2026-12-31 for F220.
- `purview` [Retirement of Microsoft Purview access policies for SQL](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/relational-databases/security/purview-access-policies-retirement.md) (2026-10-02), fetched 2026-12-31.
- `vmupdate` [Automated Patching retirement on Windows SQL VMs](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/virtual-machines/windows/automated-patching.md) (2025-09-15), fetched 2026-12-31.

The English guide names October 27, 2026 as the effective date. Its change log records a minor revision for data protection. The certification page lists English scheduling, 100 minutes and possible interactive tasks. The specific listing governs the duration here. Candidates should confirm time at booking. The generic guide says the number of items varies. The technical exam scale runs from 1 to 1,000 with 700 required. Practice results use raw counts. There is no published conversion from raw practice results.

Neither retirement calendar names DP-300 or the Azure Database Administrator Associate credential in the coming 12 months. The 2027 title identifies the practice year. It implies neither a later official edition nor confirmed availability for every future date. Recheck the outline, calendars and product changes by March 31, 2027 and before any new release.

## Practice design

The practice sets cover the same 200 decisions as four separate 50-question forms. Each question has one best answer. These exercises omit live labs and interactive components. The plan samples jobs involving SQL Database, Managed Instance, SQL Server on Azure VMs and hybrid administration. It does not try to cover every subskill, such as Fabric integration, Database watcher and Intelligent Insights.

| Practice area | Official range | Per form | Practice share | Bank |
| --- | --- | --- | --- | --- |
| Platform and migration | 15-20% | 9 | 18% | 36 |
| Security and compliance | 20-25% | 11 | 22% | 44 |
| Monitoring and tuning | 20-25% | 11 | 22% | 44 |
| Task automation | 15-20% | 8 | 16% | 32 |
| Availability and recovery | 20-25% | 11 | 22% | 44 |

Normalize range midpoints totaling 102.5 to 50 questions. Allocate the remainder in descending order of fractional parts, breaking the final tie in outline order. This keeps automation as a separate 32-question set. The first 200 decisions fill those quotas. Two alternatives per subtopic bring the evidence sheet to 236. Use any decision at most once.

Plan no more than 22 words per stem and eight per option. Aim for a median stem of 12 to 18 words. Manually verify at least 30 work cases per form. Each must require combining a workload or product condition with an operational goal or symptom. A role label or a product name by itself is insufficient. The built-in case detector checks person and age terms and misses database tasks. The manual count takes its place.

## Attribution and boundaries

- `terms` [Microsoft Learn terms of use](https://learn.microsoft.com/en-us/legal/termsofuse), fetched 2026-12-31.
- `cc` [MicrosoftDocs/sql-docs license, Creative Commons Attribution 4.0 International](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/LICENSE), fetched 2026-12-31.

Technical decisions summarize and reorganize [SQL documentation by Microsoft and contributors](https://github.com/MicrosoftDocs/sql-docs) under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). The license includes a disclaimer of warranties. The source documents are linked below. Changes include selection, paraphrase, product qualification and grouping into independent practice decisions. Microsoft does not endorse this practice. No code samples, graphics, page layout or exercise text are reproduced.

The Microsoft Learn terms recognize separately licensed documentation. Use the SQL documentation repository license for the technical guidance only. The Learn credential pages serve solely to verify public exam metadata and dates. Do not reuse their content as practice material.

## Technical references

Each key resolves the source tag in `facts.py`. Numbers after L are one-based lines of the linked Markdown file as checked on December 31, 2026, including the metadata header and blank lines. A comma separates spans and a plus joins sources. Dates in parentheses are the publisher's document revisions. The review packet separately preserves text digests and a line map because the main branch can change.

### Service choice, deployment and migration

- `compare` [Azure SQL service selection](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/azure-sql-iaas-vs-paas-what-is-overview.md) (2026-11-16), fetched 2026-12-31 for F001, F022.
- `features` [SQL Database and Managed Instance capabilities and migration paths](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/features-comparison.md) (2026-10-30), fetched 2026-12-31 for F004, F013, F015, F025, F027, F028, F031, F034, F201, F202.
- `pool` [Azure SQL elastic pool sizing](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/elastic-pool-overview.md) (2025-08-25), fetched 2026-12-31 for F007, F017.
- `svr` [Azure SQL Database serverless compute](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/serverless-tier-overview.md) (2026-09-14), fetched 2026-12-31 for F010, F011, F026.
- `vmperf` [Windows VM sizing and performance checklist](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/virtual-machines/windows/performance-guidelines-best-practices-checklist.md) (2026-03-31), fetched 2026-12-31 for F008, F022, F029.
- `sqlvmupdate` [What Is the SQL Server IaaS Agent Extension? (Windows)](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/virtual-machines/windows/sql-server-iaas-agent-extension-automate-management.md) (2026-05-06), fetched 2026-12-31 for F022.
- `sharding` [Multitenant partitioning and shard catalogs](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/saas-tenancy-app-design-patterns.md) (2025-08-21), fetched 2026-12-31 for F019.
- `partitions` [Partitioned Tables and Indexes](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/relational-databases/partitions/partitioned-tables-and-indexes.md) (2025-12-29), fetched 2026-12-31 for F002, F014, F023, F031, F035, F204.
- `compress` [Data compression](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/relational-databases/data-compression/data-compression.md) (2023-10-27), fetched 2026-12-31 for F005, F020, F032, F203.
- `arc` [Migration assessment and migration through Azure Arc](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/sql-server/azure-arc/migrate-to-azure-sql-managed-instance.md) (2026-06-25), fetched 2026-12-31 for F003, F016, F024.
- `micopy` [Copy or Move a Database](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/managed-instance/database-copy-move-how-to.md) (2025-09-15), fetched 2026-12-31 for F009, F018, F030, F036, F206.
- `replay` [Overview of Log Replay Service](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/managed-instance/log-replay-service-overview.md) (2026-01-26), fetched 2026-12-31 for F003, F012, F021, F033, F205.
- `export` [Export a Database to a BACPAC File](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/database-export.md) (2026-12-16), fetched 2026-12-31 for F006, F027.

### Principals and permissions

- `auth` [Microsoft Entra authentication for Azure SQL](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/authentication-aad-overview.md) (2026-10-07), fetched 2026-12-31 for F037, F048, F052, F059, F063, F070, F074, F208.
- `authconfig` [Configure Microsoft Entra Authentication](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/authentication-aad-configure.md) (2026-10-07), fetched 2026-12-31 for F041, F048, F052, F078.
- `vmauth` [Microsoft Entra authentication for SQL Server on Azure VMs](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/virtual-machines/windows/configure-azure-ad-authentication-for-sql-vm.md) (2025-11-18), fetched 2026-12-31 for F045, F067, F207.
- `access` [Database access and login mappings](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/logins-create-manage.md) (2026-05-28), fetched 2026-12-31 for F053, F056, F064, F071, F078.
- `roles` [Database-Level Roles](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/relational-databases/security/authentication-access/database-level-roles.md) (2025-12-11), fetched 2026-12-31 for F049, F053, F064, F075, F209, F210.
- `sqlroles` [Azure SQL Database server roles](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/security-server-roles.md) (2025-06-30), fetched 2026-12-31.
- `grant` [GRANT Object Permissions (Transact-SQL)](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/t-sql/statements/grant-object-permissions-transact-sql.md) (2025-04-09), fetched 2026-12-31 for F038, F042, F060, F071.

### Network, encryption and data controls

- `security` [Azure SQL security and transport protections](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/security-overview.md) (2026-10-06), fetched 2026-12-31 for F054, F061.
- `private` [Azure Private Link](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/private-endpoint-overview.md) (2026-10-05), fetched 2026-12-31 for F039, F076.
- `firewall` [IP Firewall Rules](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/firewall-configure.md) (2026-05-28), fetched 2026-12-31 for F050, F072, F211.
- `tde` [Transparent Data Encryption](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/transparent-data-encryption-tde-overview.md) (2026-10-14), fetched 2026-12-31 for F043, F065, F079, F212.
- `encrypt` [Always Encrypted](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/relational-databases/security/encryption/always-encrypted-database-engine.md) (2026-01-28), fetched 2026-12-31 for F046, F057, F068.
- `rls` [Row-Level Security](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/relational-databases/security/row-level-security.md) (2025-09-11), fetched 2026-12-31 for F040, F058, F077, F214.
- `masking` [Dynamic Data Masking](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/relational-databases/security/dynamic-data-masking.md) (2026-11-24), fetched 2026-12-31 for F047, F066, F080.
- `audit` [Azure SQL Database auditing](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/auditing-overview.md) (2026-10-05), fetched 2026-12-31 for F051, F213.
- `classif` [Data Discovery and Classification](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/data-discovery-and-classification-overview.md) (2026-10-07), fetched 2026-12-31 for F062.
- `ledger` [Ledger Overview](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/relational-databases/security/ledger/ledger-overview.md) (2025-08-07), fetched 2026-12-31 for F055, F073.
- `tracking` [Track Data Changes](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/relational-databases/track-changes/track-data-changes-sql-server.md) (2025-08-21), fetched 2026-12-31 for F044, F069.

### Workload diagnosis and query history

- `monitor` [Azure SQL performance and resource views](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/monitoring-with-dmvs.md) (2026-09-30), fetched 2026-12-31 for F081, F085, F096, F100, F111, F118.
- `blocking` [Understand and Resolve Blocking Problems](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/understand-resolve-blocking.md) (2024-12-04), fetched 2026-12-31 for F089, F103, F114, F215.
- `xevents` [Extended Events in Azure SQL](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/xevent-db-diff-from-svr.md) (2026-08-21), fetched 2026-12-31 for F092, F107, F122, F216.
- `plan` [Display an Actual Execution Plan](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/relational-databases/performance/display-an-actual-execution-plan.md) (2026-08-04), fetched 2026-12-31 for F090, F115.
- `qstore` [Monitor Performance by Using the Query Store](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/relational-databases/performance/monitoring-performance-by-using-the-query-store.md) (2025-08-21), fetched 2026-12-31 for F082, F097, F108, F119, F217.
- `qbest` [Best Practices for Monitoring Workloads with Query Store](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/relational-databases/performance/best-practice-with-the-query-store.md) (2026-01-26), fetched 2026-12-31 for F086, F093, F101, F104, F112, F123, F217, F218.

### Physical design and tuning

- `idx` [Index Architecture and Design Guide](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/relational-databases/sql-server-index-design-guide.md) (2026-09-14), fetched 2026-12-31 for F083, F098, F113, F219.
- `stats` [Statistics](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/relational-databases/statistics/statistics.md) (2026-12-07), fetched 2026-12-31 for F087, F102, F116, F220.
- `idxmt` [Maintain Indexes Optimally to Improve Performance and Reduce Resource Utilization](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/relational-databases/indexes/reorganize-and-rebuild-indexes.md) (2026-10-27), fetched 2026-12-31 for F091, F105, F120.
- `check` [DBCC CHECKDB (Transact-SQL)](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/t-sql/database-console-commands/dbcc-checkdb-transact-sql.md) (2026-07-10), fetched 2026-12-31 for F094, F109, F124.
- `resource` [Resource Governor](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/relational-databases/resource-governor/resource-governor.md) (2025-11-18), fetched 2026-12-31 for F088, F110, F221.
- `iq` [Intelligent Query Processing Details](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/relational-databases/performance/intelligent-query-processing-details.md) (2026-06-12), fetched 2026-12-31 for F095, F106, F117, F222.
- `tuning` [Automatic tuning options in Azure SQL](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/automatic-tuning-overview.md) (2025-02-13), fetched 2026-12-31 for F084, F099, F121.

### Scheduled work and deployments

- `aj` [sp_add_job (Transact-SQL)](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/relational-databases/system-stored-procedures/sp-add-job-transact-sql.md) (2026-08-11), fetched 2026-12-31 for F139, F149, F223.
- `ajstep` [sp_add_jobstep (Transact-SQL)](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/relational-databases/system-stored-procedures/sp-add-jobstep-transact-sql.md) (2026-06-19), fetched 2026-12-31 for F128, F147, F155.
- `ajsch` [sp_add_schedule (Transact-SQL)](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/relational-databases/system-stored-procedures/sp-add-schedule-transact-sql.md) (2026-06-19), fetched 2026-12-31 for F136, F224.
- `ajalert` [sp_add_alert (Transact-SQL)](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/relational-databases/system-stored-procedures/sp-add-alert-transact-sql.md) (2026-06-19), fetched 2026-12-31 for F131, F141.
- `miaj` [SQL Agent on Managed Instance](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/managed-instance/job-automation-managed-instance.md) (2026-07-07), fetched 2026-12-31 for F125, F133, F144, F152.
- `jobs` [Automation in Azure SQL overview](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/job-automation-overview.md) (2025-10-30), fetched 2026-12-31 for F127.
- `ej` [Elastic Jobs Overview](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/elastic-jobs-overview.md) (2026-09-10), fetched 2026-12-31 for F127, F130, F132, F135, F138, F140, F143, F146, F148, F151, F154, F156, F227, F228.
- `ejsteps` [Create and manage elastic jobs by using Transact-SQL (T-SQL)](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/elastic-jobs-tsql-create-manage.md) (2025-03-17), fetched 2026-12-31 for F140, F227.
- `deploy` [Single database provisioning requirements](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/single-database-create-quickstart.md) (2026-11-09), fetched 2026-12-31 for F129.
- `deployb` [Create an Azure SQL database with Bicep](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/single-database-create-bicep-quickstart.md) (2026-01-23), fetched 2026-12-31 for F126.
- `deploya` [Create an Azure SQL database with ARM](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/single-database-create-arm-template-quickstart.md) (2026-01-23), fetched 2026-12-31 for F126.
- `deployop` [Manage Azure SQL servers and databases](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/single-database-manage.md) (2024-09-17), fetched 2026-12-31 for F129, F142, F145, F150, F225.
- `scaleop` [Scale Single Database Resources](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/single-database-scale.md) (2024-12-04), fetched 2026-12-31 for F134, F137, F153, F226.
- `update` [Azure Update Manager for SQL VMs](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/virtual-machines/azure-update-manager-sql-vm.md) (2025-09-17), fetched 2026-12-31.

### Availability and managed recovery

- `ha` [Availability Through Local and Zone Redundancy](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/high-availability-sla-local-zone-redundancy.md) (2026-10-23), fetched 2026-12-31 for F137, F157, F179, F190, F229.
- `bc` [Cloud recovery time and data loss objectives](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/business-continuity-high-availability-disaster-recover-hadr-overview.md) (2025-04-06), fetched 2026-12-31 for F172.
- `bctest` [High Availability and Disaster Recovery Checklist](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/high-availability-disaster-recovery-checklist.md) (2025-06-13), fetched 2026-12-31 for F172, F175, F200, F230.
- `vmha` [Availability options on Azure VMs](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/virtual-machines/windows/business-continuity-high-availability-disaster-recovery-hadr-overview.md) (2025-09-17), fetched 2026-12-31 for F161.
- `vmhaopts` [Failover cluster instances on Azure VMs](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/virtual-machines/windows/failover-cluster-instance-overview.md) (2025-09-15), fetched 2026-12-31 for F161.
- `agvm` [Overview of SQL Server Always on Availability Groups](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/virtual-machines/windows/availability-group-overview.md) (2025-09-17), fetched 2026-12-31 for F183, F194.
- `ag` [Failover modes for availability groups](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/database-engine/availability-groups/windows/failover-and-failover-modes-always-on-availability-groups.md) (2025-06-16), fetched 2026-12-31 for F168, F188, F196.
- `backups` [Automatic, Geo-Redundant Backups](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/automated-backups-overview.md) (2026-11-10), fetched 2026-12-31 for F169, F176, F180, F191, F195, F231.
- `ltr` [Long-Term Retention Backups](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/long-term-retention-overview.md) (2026-11-06), fetched 2026-12-31 for F162, F184.
- `restore` [Restore Azure SQL Database](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/recovery-using-backups.md) (2026-01-26), fetched 2026-12-31 for F158, F173, F180, F187, F195, F198, F232.
- `restoremi` [Restore a database on SQL Managed Instance](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/managed-instance/point-in-time-restore.md) (2025-08-27), fetched 2026-12-31 for F165.

### Native backup and hybrid recovery

- `bkurl` [SQL Server Backup to URL for Azure Blob Storage](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/relational-databases/backup-restore/sql-server-backup-to-url.md) (2026-02-09), fetched 2026-12-31 for F166, F185.
- `bkrestore` [Restore a SQL Server Database to a Point in Time (Full Recovery Model)](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/relational-databases/backup-restore/restore-a-sql-server-database-to-a-point-in-time-full-recovery-model.md) (2017-03-17), fetched 2026-12-31 for F170, F192.
- `recovery` [Recovery Models (SQL Server)](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/relational-databases/backup-restore/recovery-models-sql-server.md) (2026-02-19), fetched 2026-12-31 for F181, F192, F199.
- `shipping` [About Log Shipping (SQL Server)](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/database-engine/log-shipping/about-log-shipping-sql-server.md) (2026-02-23), fetched 2026-12-31 for F163, F174, F234.
- `verify` [RESTORE VERIFYONLY (Transact-SQL)](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/t-sql/statements/restore-statements-verifyonly-transact-sql.md) (2018-03-30), fetched 2026-12-31 for F177.
- `copyonly` [Copy-Only Backups](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/relational-databases/backup-restore/copy-only-backups-sql-server.md) (2025-06-03), fetched 2026-12-31 for F159, F233.

### Regional replication and failover

- `geo` [Active Geo-Replication](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/active-geo-replication-overview.md) (2026-10-23), fetched 2026-12-31 for F160, F167, F175, F182, F193, F200, F236.
- `fog` [SQL Database failover groups](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/failover-group-sql-db.md) (2026-01-29), fetched 2026-12-31 for F171, F186, F197.
- `failop` [Configure a Failover Group](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/failover-group-configure-sql-db.md) (2026-01-29), fetched 2026-12-31 for F171.
- `mifog` [Managed Instance failover groups](https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/managed-instance/failover-group-sql-mi.md) (2025-09-11), fetched 2026-12-31 for F164, F178, F189, F235.

## Exclusions and revision decisions

Avoid preview features and planned retirements. The Azure SQL Database release notes still classify fixed server roles as preview in lines 33-35 and 49, although the individual roles guide describes their behavior. Exclude those roles. The June 2026 availability of Entra logins in line 77 is a separate change. The technical decisions exclude Azure SQL Data Sync, the retiring SQL VM Automated Patching feature, SQL Purview access policies, retired MIP access policies, retired Fsv2 hardware and deprecated Linux VM image workflows. The update guides record a change in the Windows VM maintenance path. The task automation domain focuses on database deployment and scheduling. Database watcher, network security perimeter, legal hold for immutable backups and additional failover group secondaries are outside this practice plan.

Do not infer that a generally available feature applies to every service, tier or version. For Azure SQL backup intervals, test the effect of an allowed interval change only. Default intervals depend on the purchasing model. Avoid pricing, SLAs, unqualified default intervals and promised recovery times. The SQL Server point-in-time and VERIFYONLY references have older article dates. Restrict their use to the documented traditional SQL Server restore behavior, with current recovery-model and engine change guidance as checks.

## Current-source review

```source-review
[
  {
    "kind": "exam",
    "topic": "Global English DP-300 scope and delivery",
    "authority": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-300",
    "crossCheck": "https://learn.microsoft.com/en-us/credentials/certifications/azure-database-administrator-associate/",
    "edition": "English skills measured from October 27, 2026",
    "checked": "2026-12-31",
    "effective": "2026-10-27",
    "outcome": "confirmed",
    "finding": "The change log and certification page identify the same October revision and five areas. English scheduling is available. Microsoft lists 100 minutes with possible interactive tasks."
  },
  {
    "kind": "exam",
    "topic": "2027 eligibility check",
    "authority": "https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams",
    "crossCheck": "https://learn.microsoft.com/en-us/credentials/support/credential-retirement",
    "edition": "November 2026 exam and credential notices",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Both rolling retirement lists cover the next 12 months and name other February 2027 retirements. Neither lists DP-300 or this certification. No future edition is assumed."
  },
  {
    "kind": "exam",
    "topic": "Scoring and item format",
    "authority": "https://learn.microsoft.com/en-us/credentials/certifications/exam-scoring-reports",
    "crossCheck": "https://learn.microsoft.com/en-us/credentials/support/exam-duration-exam-experience",
    "edition": "Technical exam scoring guide and March 2026 duration guidance",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current technical exam rule specifies 700 on a scaled 1 to 1,000 range. The duration guide allows question counts to vary. Use raw practice scores and a separate practice length."
  },
  {
    "kind": "guidance",
    "topic": "Technical reuse and attribution",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/LICENSE",
    "crossCheck": "https://learn.microsoft.com/en-us/legal/termsofuse",
    "edition": "MicrosoftDocs/sql-docs CC BY 4.0 International",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The repository license grants adaptation and sharing with attribution. The website terms recognize separate documentation licenses. Limit the adaptation to the SQL repository and supply links and change notices."
  },
  {
    "kind": "product",
    "topic": "SQL service selection and migration routes",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/features-comparison.md",
    "crossCheck": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/doc-changes-updates-release-notes-whats-new.md",
    "edition": "Microsoft SQL documentation 2026-10-30 with 2026-12-10 cross-check",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The October comparison identifies database, instance and migration differences. December release notes distinguish the preview features. Exclude Azure SQL Data Sync and retired Fsv2 hardware."
  },
  {
    "kind": "product",
    "topic": "Pool sizing and serverless compute",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/serverless-tier-overview.md",
    "crossCheck": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/doc-changes-updates-release-notes-whats-new.md",
    "edition": "Microsoft SQL documentation 2026-09-14 with 2026-12-10 cross-check",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Current General Purpose auto-pause documentation distinguishes compute use from storage charges. Keep automatic pausing scenarios on eligible single databases and exclude preview capabilities."
  },
  {
    "kind": "product",
    "topic": "Managed Instance move, copy and migration",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/managed-instance/database-copy-move-how-to.md",
    "crossCheck": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/managed-instance/doc-changes-updates-release-notes-whats-new.md",
    "edition": "Microsoft SQL documentation 2025-09-15 with 2026-11-05 cross-check",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The instance-specific procedure governs cutover and policy constraints. November release notes cover newer hardware and tier options. Use ordinary cross-instance copy behavior within a region."
  },
  {
    "kind": "product",
    "topic": "Azure Arc assessment and log replay",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/sql-server/azure-arc/migrate-to-azure-sql-managed-instance.md",
    "crossCheck": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/managed-instance/log-replay-service-overview.md",
    "edition": "Microsoft SQL documentation 2026-06-25 with 2026-01-26 cross-check",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The June Arc migration guide distinguishes a readable link from the log replay path. The January log replay guide confirms backup handling and continuous cutover."
  },
  {
    "kind": "product",
    "topic": "Windows SQL Server VMs",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/virtual-machines/windows/performance-guidelines-best-practices-checklist.md",
    "crossCheck": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/virtual-machines/windows/doc-changes-updates-release-notes-whats-new.md",
    "edition": "Microsoft SQL documentation 2026-03-31 with 2026-09-23 cross-check",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The Windows checklist and September VM updates support the extension and local SSD configuration context. Avoid Linux image deployment and VM size claims."
  },
  {
    "kind": "product",
    "topic": "Identity and SQL authorization",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/authentication-aad-overview.md",
    "crossCheck": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/doc-changes-updates-release-notes-whats-new.md",
    "edition": "Microsoft SQL documentation 2026-10-07 with 2026-12-10 cross-check",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current Entra guide separates contained and login-based users. June 2026 release notes confirm general availability of Azure SQL Database Entra server principals."
  },
  {
    "kind": "product",
    "topic": "Azure SQL Database role scope",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/relational-databases/security/authentication-access/database-level-roles.md",
    "crossCheck": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/doc-changes-updates-release-notes-whats-new.md",
    "edition": "Microsoft SQL documentation 2025-12-11 with 2026-12-10 cross-check",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The database role guide documents public and virtual master roles. Fixed server roles remain preview in the release notes, distinct from Entra logins. Exclude fixed server roles."
  },
  {
    "kind": "product",
    "topic": "Role-based access and classification",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/data-discovery-and-classification-overview.md",
    "crossCheck": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/relational-databases/security/purview-access-policies-retirement.md",
    "edition": "Microsoft SQL documentation 2026-10-07 with 2026-10-02 cross-check",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The classification guidance records retirement of MIP access controls. Separate Purview SQL access policies retire October 30, 2027. Use native SQL permissions and audit labels."
  },
  {
    "kind": "product",
    "topic": "Connectivity and encryption",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/security-overview.md",
    "crossCheck": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/features-comparison.md",
    "edition": "Microsoft SQL documentation 2026-10-06 with 2026-10-30 cross-check",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "October guidance on private endpoints, TLS and TDE matches the product capability matrix. Keep service-specific restrictions explicit and avoid the perimeter preview."
  },
  {
    "kind": "product",
    "topic": "Query history and monitoring",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/relational-databases/performance/monitoring-performance-by-using-the-query-store.md",
    "crossCheck": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/doc-changes-updates-release-notes-whats-new.md",
    "edition": "Microsoft SQL documentation 2025-08-21 with 2026-12-10 cross-check",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The Query Store reference supports saved plans and waits. Current SQL Database release notes distinguish preview monitoring options, which this plan omits."
  },
  {
    "kind": "product",
    "topic": "Database tuning and diagnostics",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/automatic-tuning-overview.md",
    "crossCheck": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/managed-instance/doc-changes-updates-release-notes-whats-new.md",
    "edition": "Microsoft SQL documentation 2025-02-13 with 2026-11-05 cross-check",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The automatic tuning matrix limits Managed Instance to plan correction. November instance changes give no extension to automatic index management."
  },
  {
    "kind": "product",
    "topic": "Engine design, statistics, workload controls and integrity",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/relational-databases/statistics/statistics.md",
    "crossCheck": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/sql-server/what-s-new-in-sql-server-2025.md",
    "edition": "Microsoft SQL documentation 2026-12-07 with 2026-09-28 cross-check",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The December statistics reference and SQL Server 2025 change list retain the conventional SQL engine behaviors selected here. Limit each fact to a supported index type, edition and compatibility level."
  },
  {
    "kind": "product",
    "topic": "Automation of jobs and database deployment",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/job-automation-overview.md",
    "crossCheck": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/features-comparison.md",
    "edition": "Microsoft SQL documentation 2025-10-30 with 2026-10-30 cross-check",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The Azure SQL automation overview and product support matrix distinguish elastic jobs from SQL Server Agent. Keep each job and deployment method on its supported platform."
  },
  {
    "kind": "product",
    "topic": "Managed Instance job options",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/managed-instance/job-automation-managed-instance.md",
    "crossCheck": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/managed-instance/doc-changes-updates-release-notes-whats-new.md",
    "edition": "Microsoft SQL documentation 2026-07-07 with 2026-11-05 cross-check",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The July guide lists Agent restrictions including alerts and idle schedules. November Managed Instance updates do not supersede those restrictions."
  },
  {
    "kind": "product",
    "topic": "Azure SQL elastic jobs",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/elastic-jobs-overview.md",
    "crossCheck": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/doc-changes-updates-release-notes-whats-new.md",
    "edition": "Microsoft SQL documentation 2026-09-10 with 2026-12-10 cross-check",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The elastic jobs overview separates private endpoints and target authentication from preview perimeter features. Current SQL Database changes do not supersede the selected constraints."
  },
  {
    "kind": "product",
    "topic": "Windows VM maintenance",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/virtual-machines/azure-update-manager-sql-vm.md",
    "crossCheck": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/virtual-machines/windows/automated-patching.md",
    "edition": "Microsoft SQL documentation 2025-09-17 with 2025-09-15 cross-check",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Azure Update Manager is the replacement path. The old Automated Patching notice gives September 17, 2027 for retirement. Leave that older feature out."
  },
  {
    "kind": "product",
    "topic": "Regional and local availability",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/high-availability-sla-local-zone-redundancy.md",
    "crossCheck": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/high-availability-disaster-recovery-checklist.md",
    "edition": "Microsoft SQL documentation 2026-10-23 with 2025-06-13 cross-check",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The October availability reference and recovery checklist distinguish zone resilience from regional recovery. Use supported tiers and avoid guarantees about elapsed recovery time."
  },
  {
    "kind": "product",
    "topic": "Managed backup and retention",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/automated-backups-overview.md",
    "crossCheck": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/doc-changes-updates-release-notes-whats-new.md",
    "edition": "Microsoft SQL documentation 2026-11-10 with 2026-12-10 cross-check",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Use November retention guidance for ordinary backups. Release notes distinguish generally available time-based immutability from preview legal hold. Neither is required here."
  },
  {
    "kind": "product",
    "topic": "Restore destinations and restrictions",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/recovery-using-backups.md",
    "crossCheck": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/managed-instance/point-in-time-restore.md",
    "edition": "Microsoft SQL documentation 2026-01-26 with 2025-08-27 cross-check",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Current service-specific instructions distinguish same-server SQL Database point-in-time recovery from eligible cross-subscription Managed Instance restores."
  },
  {
    "kind": "product",
    "topic": "Geo-replication and failover groups",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/active-geo-replication-overview.md",
    "crossCheck": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/database/failover-group-sql-db.md",
    "edition": "Microsoft SQL documentation 2026-10-23 with 2026-01-29 cross-check",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The active replication and group references distinguish the direct geo-secondary topology from pooled group constraints. Avoid preview group topologies."
  },
  {
    "kind": "product",
    "topic": "Instance failover partners",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/managed-instance/failover-group-sql-mi.md",
    "crossCheck": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/managed-instance/doc-changes-updates-release-notes-whats-new.md",
    "edition": "Microsoft SQL documentation 2025-09-11 with 2026-11-05 cross-check",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The instance guide covers regional partner setup, initial seeding and all-user-database failover. The November link update concerns SQL Server availability groups and leaves the regional instance failover requirements intact."
  },
  {
    "kind": "product",
    "topic": "Native SQL Server backup and restore",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/relational-databases/backup-restore/recovery-models-sql-server.md",
    "crossCheck": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/docs/sql-server/what-s-new-in-sql-server-2025.md",
    "edition": "Microsoft SQL documentation 2026-02-19 with 2026-09-28 cross-check",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The February 2026 recovery-model guidance and engine change list retain the full and simple recovery distinctions. Apply the conventional native backup sequence to SQL Server only."
  },
  {
    "kind": "product",
    "topic": "SQL VM availability groups and clustering",
    "authority": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/virtual-machines/windows/business-continuity-high-availability-disaster-recovery-hadr-overview.md",
    "crossCheck": "https://raw.githubusercontent.com/MicrosoftDocs/sql-docs/main/azure-sql/virtual-machines/windows/doc-changes-updates-release-notes-whats-new.md",
    "edition": "Microsoft SQL documentation 2025-09-17 with 2026-09-23 cross-check",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The availability comparison and current VM servicing notes preserve the distinction between shared-storage instance clustering and database replicas. Use Windows VM scenarios."
  }
]
```
