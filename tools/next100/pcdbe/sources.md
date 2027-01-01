# Google Cloud Professional Cloud Database Engineer

All questions are original. Tigertest writes English practice for the standard Professional Cloud Database Engineer exam. Google uses PCDBE in its credential announcements. This bank focuses on application databases, including operational sizing, transaction processing, database migration and recovery. The separate Professional Data Engineer and Cloud Architect exams have their own guides.

## Exam and edition decision

Checked 2026-12-31. The Cloud Database Engineer entry in Google's professional directory leads to an active certification page with registration and two links to the same English guide. The directory's Next 2026 update notice directs readers to the credential guides for product scope. The linked PDF and the versioned English v1.2 PDF are identical. Both have four pages and 11 numbered objectives. Neither specifies an effective date. The July 2022 announcement marks the credential's launch. The current links and matching versioned guide establish which outline applies.

Google lists 50 to 60 multiple-choice questions in two hours. English and Japanese sittings are proctored online or at a testing center. The appointment includes extra administrative time. A prior certification is optional. Google recommends at least five years of database and IT experience overall, including two years working directly on Google Cloud databases. The worldwide scope refers to the common blueprint. Candidates must be at least 18 and satisfy Google's trade restrictions. Availability depends on location and scheduling. Google reports pass or fail based on performance across the whole exam. The public exam information gives no percentage cutoff.

2027 denotes the Tigertest practice edition. On December 31 the listing still offered the standard exam, with a two-year credential validity period. The February 1, 2027 retirement concerns shorter renewal exams for Cloud Digital Leader, Associate Cloud Engineer, Professional Cloud Architect and Professional Data Engineer. PCDBE has a separate Google Skills renewal route. The provider change in early 2026 preserved the exam format. Checks of the live directory, current and versioned guides, program notices, retirement guidance, renewal material and certification announcements found no replacement, correction or announced 2027 end date for this standard English guide. Google reserves the right to update exams. Recheck the directory and linked guide before publication if the sitting changes.

## Practice blueprint

| Section | Guide pages | Approximate share | Per test | Four tests |
| --- | --- | --- | --- | --- |
| Design and capacity planning | 1 to 2 | 32% | 16 | 64 |
| Management and optimization | 2 to 3 | 25% | 13 | 52 |
| Migration and replication | 3 | 23% | 11 | 44 |
| Scalable deployment and recovery | 3 to 4 | 20% | 10 | 40 |

At 50 questions the middle sections receive 12.5 and 11.5 slots. The larger section receives the extra slot. Each form covers objectives 1.1 through 1.4, 2.1 through 2.5, 3.1 and 4.1. Each question has one best answer and contributes one point to the raw practice score. Each of the four forms uses 50 distinct questions. The five training sets regroup the same questions by task. Connection planning and security share objective 1.3. The security training set also includes user access from 2.1, which the tests count under management.

## Rights and source boundaries

Google and Google Cloud are trademarks of Google LLC. Tigertest is independent of Google. Google has no affiliation with Tigertest and does not endorse this practice. Names identify the credential and services in plain text. No logos, badges, product artwork or screenshots are used. Google's confidentiality and conduct rules prohibit publishing or reconstructing exam content. This work uses the public outline for topic selection and public technical documentation to establish facts. It excludes official questions, practice questions, recalled content, candidate reports and training materials. All situations, response choices and explanations are independently written.

Google publishes the technical references linked below. On pages carrying the Creative Commons Attribution 4.0 notice, the Google Developers attribution terms and exclusions apply. Product names and trademarks remain separate from the content license. The references establish operational facts expressed in original words. This bibliography credits the underlying documents. No exam material is licensed or reproduced here.

## Technical currency and exclusions

A document's updated date identifies the revision captured for the fact sheet. Change decisions use dated entries in release histories and the detailed instructions for the specific service, edition, engine, topology and operation. Some page footers precede the newest entry. The body of each release history governs the timing of that announcement. Where a feature has a dated launch but the broader procedure spans multiple changes, the review states the relevant launch separately. No preview-only feature is required.

Use Cloud SQL for PostgreSQL on supported production versions unless a fact names a different engine. Keep ordinary replica promotion separate from Cloud SQL advanced DR and from planned switchover. For AlloyDB distinguish regional failover, standalone promotion and planned switchover. Exclude AlloyDB's preview cross-region failover that recreates the original cluster automatically, PostgreSQL 19 preview behavior, changed pgtt behavior, Bigtable structured row keys and Spanner isolation assumptions that depend on an unspecified default. A product SLA applies only under its published conditions.

For homogeneous PostgreSQL migrations the quick-start guide contrasts the two workflows. The general limitations page also includes broad existing-instance language. Omit the disputed case of an existing destination with user data. Use the explicit demotion rules only for standard jobs. For keyless change capture restrict the claim to quick-start with a stated replica identity. Exclude general claims about standard replication of keyless tables. For Oracle to PostgreSQL, exclude BFILE and user-defined type conversions because the limitations page also lists those types as unsupported. For migrations to Spanner distinguish bulk import, live change capture, forward cutover and reverse replication. Do not infer rollout dates or universal timing guarantees from examples.

The current migration notices take precedence over the older preview listing for quick-start and over early guidance that implied automatic PITR activation after a standard PostgreSQL migration. Recheck PITR after that promotion. Automatic recovery behavior in advanced DR concerns a different operation. Exclude the disputed Bigtable autoscaling ratio because a prose example reverses the bound in the table. For in-memory Bigtable cases require SSD and Enterprise Plus.

Reference tags match the fact sheet. Each L range identifies numbered lines in the December 31 review capture. The descriptive locator next to it identifies the topic within the linked article.

## Certification and scheduling

- `interview` [Professional Cloud Database Engineer Certification | Learn | Google Cloud](https://cloud.google.com/learn/certification/cloud-database-engineer), fetched 2026-12-31. Live registration, scope, standard format, languages, duration, experience, eligibility and the two English guide links.
- `guide` [Professional Cloud Database Engineer Exam Guide v1.2 | English](https://services.google.com/fh/files/misc/professional_cloud_database_engineer_exam_guide_english.pdf), fetched 2026-12-31. Linked four-page English blueprint, 11 numbered objectives and four approximate weights.
- `index` [Certifications | Google Cloud](https://cloud.google.com/learn/certification), fetched 2026-12-31. Official exam directory and the Next 2026 instruction to consult the individual guides.
- `version` [Professional Cloud Database Engineer Exam Guide v1.2 | English (versioned copy)](https://services.google.com/fh/files/misc/v1.2_professional_cloud_database_engineer_exam_guide_english.pdf), fetched 2026-12-31. Versioned v1.2 copy checked against the linked PDF, including all four weights.
- `retired` [Retired Exams - Cloud Certification Help](https://support.google.com/cloud-certification/answer/15608994?hl=en), fetched 2026-12-31. How Google flags a retired exam and directs candidates to replacements.
- `renewal` [Certification Renewal Options - Cloud Certification Help](https://support.google.com/cloud-certification/answer/9907853?hl=en), fetched 2026-12-31. February 2027 change to shorter renewal exams and the separate standard route.
- `skills` [New ways to keep Google Cloud certs current | Google Cloud Blog](https://cloud.google.com/blog/topics/training-certifications/new-ways-keep-google-cloud-certifications-current), fetched 2026-12-31. Google's July 2026 use of PCDBE and inclusion in the separate Google Skills renewal route.
- `score` [Google Cloud Certification FAQs - Cloud Certification Help](https://support.google.com/cloud-certification/answer/9438208?hl=en), fetched 2026-12-31. Overall pass or fail, no numerical score and possible section feedback.
- `schedule` [Registration and Scheduling - Cloud Certification Help](https://support.google.com/cloud-certification/answer/9907651?hl=en), fetched 2026-12-31. Pearson booking and delivery, with additional administrative time.
- `changes` [Upcoming Change to Exam Delivery Provider - Cloud Certification Help](https://support.google.com/cloud-certification/answer/16803278?hl=en), fetched 2026-12-31. The 2026 testing provider transition preserved format and content.
- `ga` [New Google Cloud training and certification available | Google Cloud Blog](https://cloud.google.com/blog/topics/training-certifications/new-google-cloud-training-and-certification-available), fetched 2026-12-31. Standard credential launch in 2022, distinct from the current guide revision.

## Program policies and attribution

- `policies` [Important Program Policies - Cloud Certification Help](https://support.google.com/cloud-certification/answer/10220719?hl=en), fetched 2026-12-31. Current program policies apply at booking and launch.
- `terms` [Exam Terms & Conditions | Certifications | Google Cloud](https://cloud.google.com/certification/terms), fetched 2026-12-31. Exam updates, minimum age, trade restrictions and protection of confidential exam material.
- `misconduct` [Identifying and Preventing Misconduct - Cloud Certification Help](https://support.google.com/cloud-certification/answer/9908051?hl=en), fetched 2026-12-31. Rules against sharing or reconstructing exam content and using unauthorized materials.
- `marks` [Brand Resource Center | Guidance](https://about.google/brand-resource-center/guidance/), fetched 2026-12-31. Google's brand guidance for written references.
- `media` [Books and media](https://partnermarketinghub.withgoogle.com/brands/google/use-cases/books-and-media/), fetched 2026-12-31. Plain-text references, accurate titles, credit and independence disclosure.
- `brandrules` [Trademark guidelines for proper usage](https://partnermarketinghub.withgoogle.com/brands/google/trademarks-and-terms/trademark-guidelines-for-proper-usage/), fetched 2026-12-31. Capitalization, trademark use and boundaries on claims of endorsement.
- `license` [Site Policies | Google for Developers](https://developers.google.com/terms/site-policies), fetched 2026-12-31. Attribution and exclusions on pages carrying Google's documentation license.

## Release history and service commitments

- `sqlrel` [Cloud SQL for PostgreSQL release notes](https://docs.cloud.google.com/sql/docs/postgres/release-notes), fetched 2026-12-31, updated 2026-12-10. Cloud SQL PostgreSQL release history through December 18, 2026. Extension changes, storage options, connection and read pools, upgrade cancellation and maintenance limits.
- `sqlmyrel` [Cloud SQL for MySQL release notes](https://docs.cloud.google.com/sql/docs/mysql/release-notes), fetched 2026-12-31, updated 2026-12-10. Cloud SQL for MySQL release history through December 18, 2026. Independent confirmation of MySQL 8.4 physical migration support.
- `sqlsla` [Cloud SQL Service Level Agreement SLA | Google Cloud](https://cloud.google.com/sql/sla), fetched 2026-12-31. Coverage conditions and scheduled maintenance exclusions for Enterprise HA.
- `dmrel` [Database Migration Service release notes](https://docs.cloud.google.com/database-migration/docs/release-notes), fetched 2026-12-31, updated 2026-12-10. Database Migration Service release history through December 17, 2026. Native PostgreSQL replication, physical MySQL moves and Oracle conversion changes.
- `allorel` [AlloyDB for PostgreSQL release notes](https://docs.cloud.google.com/alloydb/docs/release-notes), fetched 2026-12-31, updated 2026-12-14. AlloyDB updates through December 22, 2026. GA status of BigQuery federation and sync, vector methods, PostgreSQL 18 hot standby and lossless switchover.
- `spanrel` [Spanner release notes](https://docs.cloud.google.com/spanner/docs/release-notes), fetched 2026-12-31, updated 2026-12-17. Spanner updates through December 16, 2026. Configurable isolation, dual-region options, bulk MySQL import and incremental backup chains.
- `btrel` [Bigtable release notes](https://docs.cloud.google.com/bigtable/docs/release-notes), fetched 2026-12-31, updated 2026-12-21. Bigtable changes through December 17, 2026. In-memory availability, scaling and a preview exclusion.
- `fsnotes` [Firestore release notes | Firestore in Native mode](https://docs.cloud.google.com/firestore/docs/release-notes), fetched 2026-12-31, updated 2026-12-14. Firestore updates through December 14, 2026. Enterprise API and document changes kept separate from Standard edition assumptions.

## Cloud SQL for PostgreSQL

- `sqlauth` [IAM authentication | Cloud SQL for PostgreSQL](https://docs.cloud.google.com/sql/docs/postgres/iam-authentication), fetched 2026-12-31, updated 2026-12-29. Supports switching to group login, first replica login, context-aware access, token refresh, restored instances.
- `sqlauto` [Export and import using SQL dump files | Cloud SQL for PostgreSQL](https://docs.cloud.google.com/sql/docs/postgres/import-export/import-export-sql), fetched 2026-12-31, updated 2026-12-29. Supports scheduled export permissions, repeatable SQL export options.
- `sqlconnect` [Choose how to connect to Cloud SQL | Cloud SQL for PostgreSQL](https://docs.cloud.google.com/sql/docs/postgres/connection-options), fetched 2026-12-31, updated 2026-12-29. Supports private IP configuration options, connectors and direct access, direct client tradeoffs.
- `sqldr` [About disaster recovery (DR) in Cloud SQL | Cloud SQL for PostgreSQL](https://docs.cloud.google.com/sql/docs/postgres/intro-to-cloud-sql-disaster-recovery), fetched 2026-12-31, updated 2026-12-29. Supports regional outage objectives, planning full DR after promotion, preventing split brain, baseline after promotion, returning to the original region, designated recovery replica, healthy cross-region test, client redirection after advanced DR, recovering an Enterprise Plus primary.
- `sqlexport` [Best practices for importing and exporting data | Cloud SQL for PostgreSQL](https://docs.cloud.google.com/sql/docs/postgres/import-export), fetched 2026-12-31, updated 2026-12-29. Supports imports into template0 databases, preserving ownership at import, offloaded export tradeoff, coordinating scheduled exports.
- `sqlfeatures` [Cloud SQL for PostgreSQL features](https://docs.cloud.google.com/sql/docs/postgres/features), fetched 2026-12-31, updated 2026-12-29. Supports postgreSQL compatibility, host-based access controls, cast administration.
- `sqlha` [About high availability | Cloud SQL for PostgreSQL](https://docs.cloud.google.com/sql/docs/postgres/high-availability), fetched 2026-12-31, updated 2026-12-29. Supports regional HA commit boundary, failover exercise prerequisites, client behavior during HA testing, recovering the initial zone, unprotected zonal outage, failover attribution, explaining an HA interruption.
- `sqlins` [Use query insights to improve query performance | Cloud SQL for PostgreSQL](https://docs.cloud.google.com/sql/docs/postgres/using-query-insights), fetched 2026-12-31, updated 2026-12-29. Supports query load categories, query insights edition comparison, top normalized queries.
- `sqlkeys` [About customer-managed encryption keys (CMEK) | Cloud SQL for PostgreSQL](https://docs.cloud.google.com/sql/docs/postgres/cmek), fetched 2026-12-31, updated 2026-12-29. Supports replica encryption, enhanced backup key selection, key version rotation, unavailable primary key version, enhanced backup restoration.
- `sqllag` [Replication lag | Cloud SQL for PostgreSQL](https://docs.cloud.google.com/sql/docs/postgres/replication/replication-lag), fetched 2026-12-31, updated 2026-12-29. Supports WAL receive versus replay, lag in bytes, conflicts with vacuum, broken replication link.
- `sqlmaint` [Maintenance updates on Cloud SQL instances | Cloud SQL for PostgreSQL](https://docs.cloud.google.com/sql/docs/postgres/maintenance), fetched 2026-12-31, updated 2026-12-29. Supports staged rollout timing, maintenance notice prerequisites, rescheduling limits, deny period age restriction, user-initiated maintenance, primary and replica maintenance, maintenance downtime accounting, planned maintenance rehearsal.
- `sqlorg` [Cloud SQL organization policies | Cloud SQL for PostgreSQL](https://docs.cloud.google.com/sql/docs/postgres/org-policy/org-policy), fetched 2026-12-31, updated 2026-12-29. Supports new and existing public access, private addresses beyond RFC 1918, CMEK policy coverage, assured Workloads controls.
- `sqlpitr` [Perform point-in-time recovery (PITR) | Cloud SQL for PostgreSQL](https://docs.cloud.google.com/sql/docs/postgres/backup-recovery/pitr), fetched 2026-12-31, updated 2026-12-29. Supports cross-region backup vault, recovery of deleted instances.
- `sqlpool` [Managed Connection Pooling overview | Cloud SQL for PostgreSQL](https://docs.cloud.google.com/sql/docs/postgres/managed-connection-pooling), fetched 2026-12-31, updated 2026-12-29. Supports transaction and session pooling, pool size scope, named prepared statements, fixed server ports, client address visibility.
- `sqlquotas` [Quotas and limits | Cloud SQL for PostgreSQL](https://docs.cloud.google.com/sql/docs/postgres/quotas), fetched 2026-12-31, updated 2026-12-29. Supports per-user throttling, isolating throttled callers, quota administration.
- `sqlread` [About read pools | Cloud SQL for PostgreSQL](https://docs.cloud.google.com/sql/docs/postgres/about-read-pools), fetched 2026-12-31, updated 2026-12-29. Supports uniform pool configuration, zonal replica replacement, replication resources, freshness across connections, eligible pool conversions, concurrent read capacity changes.
- `sqlstorage` [Choose a storage option | Cloud SQL for PostgreSQL](https://docs.cloud.google.com/sql/docs/postgres/storage-options-overview), fetched 2026-12-31, updated 2026-12-29. Supports hyperdisk Balanced sizing, hyperdisk Balanced I/O, SSD on N2, N2 zonal and regional SSD ceilings.
- `sqlterraform` [Enable and disable high availability | Cloud SQL for PostgreSQL](https://docs.cloud.google.com/sql/docs/postgres/configure-ha), fetched 2026-12-31, updated 2026-12-29. Supports private Service Connect conversion, converting an existing instance, provisioning regional availability, protecting the managed instance.
- `sqlup` [Upgrade the database major version in-place | Cloud SQL for PostgreSQL](https://docs.cloud.google.com/sql/docs/postgres/upgrade-major-db-version-inplace), fetched 2026-12-31, updated 2026-12-29. Supports logical decoding after a major upgrade, major version readiness check, cancellation window, recovery to a previous major version, unsupported flags during upgrade.

## AlloyDB for PostgreSQL

- `alloarch` [AlloyDB overview | AlloyDB for PostgreSQL](https://docs.cloud.google.com/alloydb/docs/overview), fetched 2026-12-31, updated 2026-12-16. Supports AI and operational analytics, compute and storage architecture.
- `alloaudit` [About pgAudit | AlloyDB for PostgreSQL](https://docs.cloud.google.com/alloydb/docs/pgaudit/about), fetched 2026-12-31, updated 2026-12-14. Supports asynchronous audit processing.
- `allocross` [Cross-region replication overview | AlloyDB for PostgreSQL](https://docs.cloud.google.com/alloydb/docs/cross-region-replication/about-cross-region-replication), fetched 2026-12-31, updated 2026-12-14. Supports secondary cluster locality, zonal protection of a secondary leader, independent promotion, secondary backup encryption, multiple downstream clusters.
- `allofed` [Choose how to access BigQuery data from AlloyDB | AlloyDB for PostgreSQL](https://docs.cloud.google.com/alloydb/docs/choose-access-bigquery-data-from-alloydb), fetched 2026-12-31, updated 2026-12-14. Supports federated query execution, one-time import, managed periodic refresh.
- `allofunc` [Configure logging behavior | AlloyDB for PostgreSQL](https://docs.cloud.google.com/alloydb/docs/pgaudit/configure-log-behavior), fetched 2026-12-31, updated 2026-12-14. Supports relation and column auditing, role-scoped session audit.
- `alloha` [AlloyDB high availability overview | AlloyDB for PostgreSQL](https://docs.cloud.google.com/alloydb/docs/high-availability), fetched 2026-12-31, updated 2026-12-16. Supports regional WAL persistence, warming the replacement node, read availability during a drill.
- `allosize` [Sizing and deployment recommendations | AlloyDB for PostgreSQL](https://docs.cloud.google.com/alloydb/docs/use-sizing-recommendations), fetched 2026-12-31, updated 2026-12-14. Supports OLTP workload comparison, OLAP workload sizing, analytics alongside heavy writes, read pool sizing and caching.
- `allotest` [Test a primary instance for high availability | AlloyDB for PostgreSQL](https://docs.cloud.google.com/alloydb/docs/test-high-availability), fetched 2026-12-31, updated 2026-12-14. Supports emergency detection test.
- `allovector` [Choose a vector search strategy | AlloyDB for PostgreSQL](https://docs.cloud.google.com/alloydb/docs/ai/choose-index-strategy), fetched 2026-12-31, updated 2026-12-14. Supports exact search acceleration, index selection under memory pressure.

## Spanner

- `spanbackup` [Backups overview | Spanner](https://docs.cloud.google.com/spanner/docs/backup), fetched 2026-12-31, updated 2026-12-17. Supports scheduled consistency point, schedule interval limits, retention dependencies.
- `spancutmy` [Perform cutover from MySQL | Spanner](https://docs.cloud.google.com/spanner/docs/mysql-perform-cutover), fetched 2026-12-31, updated 2026-12-17. Supports forward error checks, draining pending file notifications, verifying downstream completion.
- `spanflow` [Configure fallback to MySQL | Spanner](https://docs.cloud.google.com/spanner/docs/mysql-configure-fallback), fetched 2026-12-31, updated 2026-12-17. Supports out-of-order reverse changes.
- `spanlive` [Migrate your MySQL data | Spanner](https://docs.cloud.google.com/spanner/docs/mysql-live-data-migration), fetched 2026-12-31, updated 2026-12-17. Supports live MySQL to Spanner flow, streaming CDC failures, dead-letter replay modes.
- `spanlock` [Identify transactions that might cause high latencies | Spanner](https://docs.cloud.google.com/spanner/docs/use-lock-and-transaction-insights), fetched 2026-12-31, updated 2026-12-17. Supports lock waits missing from top queries, transaction correlation.
- `spanmig` [Migrate your data | Spanner](https://docs.cloud.google.com/spanner/docs/data-migration), fetched 2026-12-31, updated 2026-12-17. Supports offline dump consistency, live backlog sizing.
- `spanmigrate` [Migrate a schema from MySQL | Spanner](https://docs.cloud.google.com/spanner/docs/migrate-mysql-schema), fetched 2026-12-31, updated 2026-12-17. Supports fixed-point conversion, temporal values, multivalued SET columns, integer key generation.
- `spanmysql` [Perform fallback to MySQL | Spanner](https://docs.cloud.google.com/spanner/docs/mysql-fallback), fetched 2026-12-31, updated 2026-12-17. Supports draining reverse replication, preserving another migration attempt.
- `spanperm` [Fine-grained access control overview | Spanner](https://docs.cloud.google.com/spanner/docs/fgac-about), fetched 2026-12-31, updated 2026-12-17. Supports privileges in non-default schemas, schema bulk grants, interleaved cascades, view security, change stream access, access after restoration.
- `spanpitr` [Point-in-time recovery (PITR) overview | Spanner](https://docs.cloud.google.com/spanner/docs/pitr), fetched 2026-12-31, updated 2026-12-17. Supports selective recovery, table recovery with dependencies, retention and schema changes.
- `spanregions` [Regional, dual-region, and multi-region configurations | Spanner](https://docs.cloud.google.com/spanner/docs/instance-configurations), fetched 2026-12-31, updated 2026-12-17. Supports regional configuration quorum, dual-region topology, dual-region recovery objectives, custom multi-region availability, leader region and latency, multi-region data locality, changing geographical footprint, application placement, compute headroom, partition between otherwise healthy regions, leader recovery.
- `spanrep` [Replication | Spanner](https://docs.cloud.google.com/spanner/docs/replication), fetched 2026-12-31, updated 2026-12-17. Supports voting without a full replica, read timestamp negotiation, optional geographic replicas.
- `spanrestore` [Restore overview | Spanner](https://docs.cloud.google.com/spanner/docs/backup/restore-backup-overview), fetched 2026-12-31, updated 2026-12-17. Supports restoring across projects, mounted backup lifecycle.
- `spanscale` [Managed autoscaler | Spanner](https://docs.cloud.google.com/spanner/docs/managed-autoscaler), fetched 2026-12-31, updated 2026-12-17. Supports managed autoscaler sizing, autoscaling priority levels, autoscaler limits on instance moves.
- `spansize` [Compute capacity, nodes and processing units | Spanner](https://docs.cloud.google.com/spanner/docs/compute-capacity), fetched 2026-12-31, updated 2026-12-17. Supports compute capacity increments, data storage limits, compute capacity by zone, reducing compute capacity, storage billing.
- `spansql` [SQL best practices | Spanner](https://docs.cloud.google.com/spanner/docs/sql-best-practices), fetched 2026-12-31, updated 2026-12-17. Supports covering indexes by dialect, sorting with an index, array parameters and null filtering, cross-split traffic, prefix searches.
- `spantf` [Use Terraform with Spanner](https://docs.cloud.google.com/spanner/docs/use-terraform), fetched 2026-12-31, updated 2026-12-17. Supports postgreSQL schema deployment.

## Bigtable

- `btalert` [Monitoring | Bigtable](https://docs.cloud.google.com/bigtable/docs/monitoring-instance), fetched 2026-12-31, updated 2026-12-21. Supports hottest node CPU, cluster storage limit, storage threshold alerts, in-memory read behavior, checking a newly added cluster, directional latency, automatic failover chart.
- `btdisk` [Choose between SSD and HDD storage | Bigtable](https://docs.cloud.google.com/bigtable/docs/choosing-ssd-hdd), fetched 2026-12-31, updated 2026-12-21. Supports HDD throughput and disk load, switching storage types.
- `btrep` [Replication overview | Bigtable](https://docs.cloud.google.com/bigtable/docs/replication-overview), fetched 2026-12-31, updated 2026-12-28. Supports consistency and standby use, full mesh replication scope, batch versus serving traffic, cluster placement for redundancy, regional client behavior, conflicting writes across regions.
- `btroute` [Routing options | Bigtable](https://docs.cloud.google.com/bigtable/docs/routing), fetched 2026-12-31, updated 2026-12-21. Supports conditional updates and failover, reserving failover destinations.
- `btscale` [Autoscaling | Bigtable](https://docs.cloud.google.com/bigtable/docs/autoscaling), fetched 2026-12-31, updated 2026-12-21. Supports bounds with 2x node scaling, anticipating rapid spikes, comparing provisioned and recommended nodes, replicated cluster autoscaling, capacity change evidence.
- `btschema` [Schema design best practices | Bigtable](https://docs.cloud.google.com/bigtable/docs/schema-design), fetched 2026-12-31, updated 2026-12-21. Supports atomic operations, retention boundaries, time-series key design, numeric key segments, hashing the full key.
- `btsize` [Understand performance | Bigtable](https://docs.cloud.google.com/bigtable/docs/performance), fetched 2026-12-31, updated 2026-12-21. Supports capacity planning for stored data, storage per node and latency, in-memory throughput and capacity.

## Firestore

- `fsdesign` [Best practices | Firestore in Native mode](https://docs.cloud.google.com/firestore/native/docs/best-practices), fetched 2026-12-31, updated 2026-12-14. Supports sequential field indexing, transaction retry responsibility, indexes at bulk load, paging cost, queues with recent deletes, moving a Firestore collection, firestore rollback cost.

## Database Migration Service

- `dmfast` [Quick-start migrations for homogeneous PostgreSQL | Database Migration Service](https://docs.cloud.google.com/database-migration/docs/about-quick-start-migrations), fetched 2026-12-31, updated 2026-12-21. Supports native replication and extension prerequisites, source transport requirements, mediated connectivity, parallel job allocation.
- `dmkeys` [Migrate tables without primary keys | Database Migration Service for heterogeneous Oracle to Cloud SQL for PostgreSQL](https://docs.cloud.google.com/database-migration/docs/oracle-to-postgresql/migrate-tables-without-pks), fetched 2026-12-31, updated 2026-12-21. Supports oracle tables without primary keys.
- `dmmy` [Known limitations | Database Migration Service for MySQL](https://docs.cloud.google.com/database-migration/docs/mysql/known-limitations), fetched 2026-12-31, updated 2026-12-21. Supports avoiding source locks, destination connectivity and reuse, DDL during a full dump.
- `dmmycut` [Promote a migration job | Database Migration Service for MySQL](https://docs.cloud.google.com/database-migration/docs/mysql/promote-migration), fetched 2026-12-31, updated 2026-12-21. Supports continuous MySQL promotion, partial MySQL release.
- `dmmyfidelity` [Migration fidelity | Database Migration Service for MySQL](https://docs.cloud.google.com/database-migration/docs/mysql/migration-fidelity), fetched 2026-12-31, updated 2026-12-21. Supports mySQL routines and views, mySQL runtime parity.
- `dmmyload` [Migrate your databases by using a Percona XtraBackup physical file | Database Migration Service for MySQL](https://docs.cloud.google.com/database-migration/docs/mysql/migrate-with-physical-xtrabackup), fetched 2026-12-31, updated 2026-12-21. Supports physical migration compatibility, supported physical sources, large physical backups, physical backup preparation.
- `dmmyopts` [Configure your source MySQL database for continuous migrations | Database Migration Service for MySQL](https://docs.cloud.google.com/database-migration/docs/mysql/configure-source-database-continuous), fetched 2026-12-31, updated 2026-12-21. Supports self-hosted source GTIDs, managed dump privileges.
- `dmora` [Known limitations and recommendations | Database Migration Service for heterogeneous Oracle to Cloud SQL for PostgreSQL](https://docs.cloud.google.com/database-migration/docs/oracle-to-postgresql/known-limitations), fetched 2026-12-31, updated 2026-12-21. Supports oracle multitenant job sizing, oracle RAC connectivity, oracle schema drift, oracle virtual key components, foreign keys during initial loading, keyless Oracle binary columns, triggers during replication, oracle sequence alignment.
- `dmoracut` [Finalize a migration | Database Migration Service for heterogeneous Oracle to Cloud SQL for PostgreSQL](https://docs.cloud.google.com/database-migration/docs/oracle-to-postgresql/finalize-migration), fetched 2026-12-31, updated 2026-12-21. Supports asynchronous Oracle promotion.
- `dmpg` [Known limitations | Database Migration Service for PostgreSQL](https://docs.cloud.google.com/database-migration/docs/postgres/known-limitations), fetched 2026-12-31, updated 2026-12-21. Supports replica identity and keyless tables, dump parallelism granularity, source capacity for additional subscriptions, extension versions across major releases, materialized results, backup policy after PostgreSQL promotion.
- `dmpgfidelity` [Migration fidelity | Database Migration Service for PostgreSQL](https://docs.cloud.google.com/database-migration/docs/postgres/migration-fidelity), fetched 2026-12-31, updated 2026-12-21. Supports choosing monitored replication sets, adding a related table.
- `dmpgverify` [Verify a migration | Database Migration Service for PostgreSQL](https://docs.cloud.google.com/database-migration/docs/postgres/verify-migration), fetched 2026-12-31, updated 2026-12-21. Supports postgreSQL acceptance evidence.

## Edition and change checks

```source-review
[
  {
    "kind": "exam",
    "topic": "English standard scope and format",
    "authority": "https://services.google.com/fh/files/misc/professional_cloud_database_engineer_exam_guide_english.pdf",
    "crossCheck": "https://cloud.google.com/learn/certification/cloud-database-engineer",
    "edition": "Professional Cloud Database Engineer English guide v1.2",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The registration listing links the four-section guide twice and gives 50 to 60 multiple-choice items in two hours. The versioned guide is identical. Google gives no separate start date for this revision."
  },
  {
    "kind": "exam",
    "topic": "Credential availability and replacements",
    "authority": "https://cloud.google.com/learn/certification",
    "crossCheck": "https://support.google.com/cloud-certification/answer/15608994?hl=en",
    "edition": "Professional credential directory following Next 2026",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The directory lists Cloud Database Engineer and refers readers to the live guide. Google describes replacement notices on retired credential pages. The active page carries registration and no retirement notice or switch date."
  },
  {
    "kind": "exam",
    "topic": "Standard sitting and renewal eligibility",
    "authority": "https://support.google.com/cloud-certification/answer/9907853?hl=en",
    "crossCheck": "https://cloud.google.com/blog/topics/training-certifications/new-ways-keep-google-cloud-certifications-current",
    "edition": "Google Skills announcement and 2027 shorter assessment transition",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Google included PCDBE in its July 2026 continuing education announcement. The February 1, 2027 transition concerns shorter assessments for four other credentials. There is no announced corresponding transition for the standard PCDBE exam."
  },
  {
    "kind": "exam",
    "topic": "Proctoring and appointment length",
    "authority": "https://support.google.com/cloud-certification/answer/9907651?hl=en",
    "crossCheck": "https://support.google.com/cloud-certification/answer/16803278?hl=en",
    "edition": "Current Pearson delivery instructions",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The February and March 2026 provider transition kept the format. The current scheduling instructions distinguish administrative appointment time from the exam duration and include onsite and remote routes."
  },
  {
    "kind": "exam",
    "topic": "Reporting and prerequisites",
    "authority": "https://support.google.com/cloud-certification/answer/9438208?hl=en",
    "crossCheck": "https://cloud.google.com/learn/certification/cloud-database-engineer",
    "edition": "Standard certification FAQ and credential listing",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Google reports the overall pass or fail result. No numeric cutoff appears in the published guidance. The listing separates recommended experience from prerequisites. These are standing instructions with no version start stated."
  },
  {
    "kind": "guidance",
    "topic": "Candidate eligibility and confidentiality",
    "authority": "https://cloud.google.com/certification/terms",
    "crossCheck": "https://support.google.com/cloud-certification/answer/9908051?hl=en",
    "edition": "Current Google Cloud Certification terms and conduct policy",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The agreement applies upon acceptance and covers age, trade restrictions and changes to content. The conduct guidance reinforces the prohibition on distributing confidential or reconstructed exam material."
  },
  {
    "kind": "guidance",
    "topic": "Independent descriptive use of marks",
    "authority": "https://partnermarketinghub.withgoogle.com/brands/google/use-cases/books-and-media/",
    "crossCheck": "https://partnermarketinghub.withgoogle.com/brands/google/trademarks-and-terms/trademark-guidelines-for-proper-usage/",
    "edition": "Current Google written reference and trademark guidance",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The published media rules permit plain name references with proper credit and an accurate description of authorship. Google requires clear independence. No separate issue date is given."
  },
  {
    "kind": "guidance",
    "topic": "Documentation attribution and scope",
    "authority": "https://developers.google.com/terms/site-policies",
    "crossCheck": "https://partnermarketinghub.withgoogle.com/brands/google/use-cases/books-and-media/",
    "edition": "Google for Developers site policies",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Google separates documentation with an attribution notice from trademarks. The media guidance governs descriptive references to names. These standing policies give no blanket license to exam content."
  },
  {
    "kind": "product",
    "topic": "Cloud SQL storage, machine limits and compatibility",
    "authority": "https://docs.cloud.google.com/sql/docs/postgres/storage-options-overview",
    "crossCheck": "https://docs.cloud.google.com/sql/docs/postgres/release-notes",
    "edition": "Cloud SQL for PostgreSQL storage and feature tables",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The release history identifies Hyperdisk Balanced on supported machine series. Keep its shared I/O budgets distinct from N2 SSD ceilings and apply the documented service restrictions to custom PostgreSQL dependencies. The tables cover several machine releases."
  },
  {
    "kind": "product",
    "topic": "Maintenance blackout age",
    "authority": "https://docs.cloud.google.com/sql/docs/postgres/maintenance",
    "crossCheck": "https://docs.cloud.google.com/sql/docs/postgres/release-notes",
    "edition": "Cloud SQL maintenance versions older than twelve months",
    "checked": "2026-12-31",
    "effective": "2025-08-15",
    "outcome": "confirmed",
    "finding": "The August 15 release entry gives the same boundary as the maintenance article. Existing recurring windows also lose effect when the maintenance version exceeds twelve months."
  },
  {
    "kind": "product",
    "topic": "Scheduling and SLA accounting",
    "authority": "https://docs.cloud.google.com/sql/docs/postgres/maintenance",
    "crossCheck": "https://cloud.google.com/sql/sla",
    "edition": "Cloud SQL maintenance procedures and Enterprise coverage",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The SLA excludes scheduled maintenance on covered Enterprise instances. The maintenance article identifies time-sensitive work as chargeable downtime and supplies the current timing, notice and reschedule rules. These provisions have no common commencement date."
  },
  {
    "kind": "product",
    "topic": "Cloud SQL network access and policy",
    "authority": "https://docs.cloud.google.com/sql/docs/postgres/connection-options",
    "crossCheck": "https://docs.cloud.google.com/sql/docs/postgres/release-notes",
    "edition": "Cloud SQL for PostgreSQL connection choices and organization controls",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Private Service Connect has additional connection options in the release history. The current service documentation distinguishes private services access, consumer networks, connector trust and organization controls. Multiple releases govern these choices."
  },
  {
    "kind": "product",
    "topic": "Managed session and transaction pooling",
    "authority": "https://docs.cloud.google.com/sql/docs/postgres/managed-connection-pooling",
    "crossCheck": "https://docs.cloud.google.com/sql/docs/postgres/release-notes",
    "edition": "Cloud SQL for PostgreSQL Managed Connection Pooling GA",
    "checked": "2026-12-31",
    "effective": "2025-09-25",
    "outcome": "confirmed",
    "finding": "The September 2025 launch is confirmed in the product history. Current pooler documentation supplies per-pool limits, direct ports, query visibility and the distinction between protocol and SQL prepared statements."
  },
  {
    "kind": "product",
    "topic": "Replication keys and protected backups",
    "authority": "https://docs.cloud.google.com/sql/docs/postgres/cmek",
    "crossCheck": "https://docs.cloud.google.com/sql/docs/postgres/release-notes",
    "edition": "Cloud SQL for PostgreSQL customer-managed keys",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Current encryption guidance separates instance, replica and vault keys and the two service agents. The product change log does not replace this key access model or announce one start date for all backup types."
  },
  {
    "kind": "product",
    "topic": "IAM and database users",
    "authority": "https://docs.cloud.google.com/sql/docs/postgres/iam-authentication",
    "crossCheck": "https://docs.cloud.google.com/sql/docs/postgres/release-notes",
    "edition": "Cloud SQL for PostgreSQL IAM login workflows",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Current authentication guidance controls group migration, token renewal, context-aware clients, replica logins and restoration. No release entry supersedes those conditions as a group."
  },
  {
    "kind": "product",
    "topic": "Performance diagnostics, quotas and replication monitoring",
    "authority": "https://docs.cloud.google.com/sql/docs/postgres/using-query-insights",
    "crossCheck": "https://docs.cloud.google.com/sql/docs/postgres/release-notes",
    "edition": "Cloud SQL for PostgreSQL Insights and Admin API guidance",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Use the edition comparison for wait events and index advice. Use the API quota table and PostgreSQL-specific WAL metrics for throttling and lag. The release log does not replace these separate controls. Preview AI diagnostics are excluded."
  },
  {
    "kind": "product",
    "topic": "Recovery, dumps and import operations",
    "authority": "https://docs.cloud.google.com/sql/docs/postgres/backup-recovery/pitr",
    "crossCheck": "https://docs.cloud.google.com/sql/docs/postgres/release-notes",
    "edition": "Cloud SQL for PostgreSQL backup and transfer workflows",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current PITR instructions distinguish deletion recovery and a remote vault. The dump and transfer guides separately govern roles, scheduling, concurrency and import prerequisites. There is no single start date for these workflows."
  },
  {
    "kind": "product",
    "topic": "PostgreSQL major version maintenance",
    "authority": "https://docs.cloud.google.com/sql/docs/postgres/upgrade-major-db-version-inplace",
    "crossCheck": "https://docs.cloud.google.com/sql/docs/postgres/release-notes",
    "edition": "Cloud SQL in-place PostgreSQL upgrades",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The March 17, 2026 cancellation update applies during the main phase. The upgrade guide excludes jobs containing replicas and supplies the slot, flag, precheck and restore steps. This review spans more than the cancellation change."
  },
  {
    "kind": "product",
    "topic": "Regional HA and provisioning",
    "authority": "https://docs.cloud.google.com/sql/docs/postgres/high-availability",
    "crossCheck": "https://docs.cloud.google.com/sql/docs/postgres/release-notes",
    "edition": "Cloud SQL for PostgreSQL regional failover and HA configuration",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Use the current HA and provisioning guides for standby health, reconnection, Private Service Connect changes, audit history and Terraform safeguards. The release history does not change these into cross-region recovery operations."
  },
  {
    "kind": "product",
    "topic": "Cross-region recovery and drills",
    "authority": "https://docs.cloud.google.com/sql/docs/postgres/intro-to-cloud-sql-disaster-recovery",
    "crossCheck": "https://docs.cloud.google.com/sql/docs/postgres/release-notes",
    "edition": "Cloud SQL standard and Enterprise Plus advanced DR",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The DR procedure distinguishes independent promotion, designated replica failover and healthy switchover. Apply the endpoint rule only when the deployment uses that endpoint. The release history spans several updates to this capability."
  },
  {
    "kind": "product",
    "topic": "Read pool deployment and scaling",
    "authority": "https://docs.cloud.google.com/sql/docs/postgres/about-read-pools",
    "crossCheck": "https://docs.cloud.google.com/sql/docs/postgres/release-notes",
    "edition": "Cloud SQL Enterprise Plus production read pools",
    "checked": "2026-12-31",
    "effective": "2025-09-08",
    "outcome": "confirmed",
    "finding": "The release history records read pool GA in September 2025. The read pool guide governs replica counts, scaling and lag. The preview banner refers to PostgreSQL 19, which is excluded."
  },
  {
    "kind": "product",
    "topic": "AlloyDB capacity and hybrid applications",
    "authority": "https://docs.cloud.google.com/alloydb/docs/use-sizing-recommendations",
    "crossCheck": "https://docs.cloud.google.com/alloydb/docs/release-notes",
    "edition": "AlloyDB for PostgreSQL sizing and architecture guidance",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The December changes introduce more machine options. Workload and cache behavior in the current sizing and architecture guides govern OLTP, analytical memory, read pools and storage growth without assuming a new machine type."
  },
  {
    "kind": "product",
    "topic": "Exact and approximate vector search",
    "authority": "https://docs.cloud.google.com/alloydb/docs/ai/choose-index-strategy",
    "crossCheck": "https://docs.cloud.google.com/alloydb/docs/release-notes",
    "edition": "AlloyDB vector strategy and columnar acceleration",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "December 2026 updates cover HNSW refresh and ScaNN builds. The current strategy guide still distinguishes full recall, write pressure and memory fit. The preview stable recall option is excluded."
  },
  {
    "kind": "product",
    "topic": "BigQuery live access and local copies",
    "authority": "https://docs.cloud.google.com/alloydb/docs/choose-access-bigquery-data-from-alloydb",
    "crossCheck": "https://docs.cloud.google.com/alloydb/docs/release-notes",
    "edition": "AlloyDB federation and synchronization",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The release history marks federation generally available on October 19 and BigQuery synchronization on November 4, 2026. The operation guide distinguishes live queries, writable imports and managed refresh. The options have different launch dates."
  },
  {
    "kind": "product",
    "topic": "Database audit setup and buffering",
    "authority": "https://docs.cloud.google.com/alloydb/docs/pgaudit/configure-log-behavior",
    "crossCheck": "https://docs.cloud.google.com/alloydb/docs/release-notes",
    "edition": "AlloyDB pgAudit configuration and logging overview",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The pgAudit configuration defines role and object scope. The overview explains asynchronous processing and backlog. No newer release entry displaces these operating rules or supplies a single start date."
  },
  {
    "kind": "product",
    "topic": "Regional availability and emergency tests",
    "authority": "https://docs.cloud.google.com/alloydb/docs/high-availability",
    "crossCheck": "https://docs.cloud.google.com/alloydb/docs/release-notes",
    "edition": "AlloyDB HA and PostgreSQL 18 hot standby",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The March 2026 entries cover PostgreSQL 18 GA and hot standby. Scope warm cache behavior to PostgreSQL 18. The current regional HA and testing guides separately govern fault injection and read pool behavior."
  },
  {
    "kind": "product",
    "topic": "Secondary clusters and DR rehearsals",
    "authority": "https://docs.cloud.google.com/alloydb/docs/cross-region-replication/about-cross-region-replication",
    "crossCheck": "https://docs.cloud.google.com/alloydb/docs/release-notes",
    "edition": "AlloyDB cross-region replication and GA switchover",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The release history confirms lossless switchover. Current replication guidance separates standard promotion, planned role reversal and backup encryption from the preview operation that rebuilds the old primary. These tasks have different release dates."
  },
  {
    "kind": "product",
    "topic": "Spanner deployment, voting and recovery",
    "authority": "https://docs.cloud.google.com/spanner/docs/instance-configurations",
    "crossCheck": "https://docs.cloud.google.com/spanner/docs/release-notes",
    "edition": "Spanner regional, dual-region and multi-region topologies",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The November 2026 release expands dual-region locations. The topology and replication guides distinguish voting, optional readers, partition detection, manual failback and leadership. The design uses no fixed count of supported locations."
  },
  {
    "kind": "product",
    "topic": "Spanner capacity and scaling",
    "authority": "https://docs.cloud.google.com/spanner/docs/compute-capacity",
    "crossCheck": "https://docs.cloud.google.com/spanner/docs/release-notes",
    "edition": "Spanner nodes, processing units and managed autoscaling",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The operational guides distinguish fixed and managed capacity, storage limits, regional CPU targets and restrictions on instance moves. The release history shows no replacement of this combination of controls."
  },
  {
    "kind": "product",
    "topic": "Spanner access and deployment",
    "authority": "https://docs.cloud.google.com/spanner/docs/fgac-about",
    "crossCheck": "https://docs.cloud.google.com/spanner/docs/release-notes",
    "edition": "Spanner database roles and Google Cloud Terraform provider",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current role guide distinguishes object grants from IAM authorization. The Terraform guide requires a separate DDL operation for the PostgreSQL dialect. The product history gives no common effective date for these operations."
  },
  {
    "kind": "product",
    "topic": "Lock analysis and SQL tuning",
    "authority": "https://docs.cloud.google.com/spanner/docs/use-lock-and-transaction-insights",
    "crossCheck": "https://docs.cloud.google.com/spanner/docs/release-notes",
    "edition": "Spanner transaction diagnostics and SQL guidance",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The December 2026 changes allow database-level isolation defaults and improve hotspot diagnosis. Use actual lock samples, key ranges, index definitions and distributed plans. Omit assumptions about unspecified transaction defaults."
  },
  {
    "kind": "product",
    "topic": "Spanner scheduling, historical reads and restore",
    "authority": "https://docs.cloud.google.com/spanner/docs/backup",
    "crossCheck": "https://docs.cloud.google.com/spanner/docs/release-notes",
    "edition": "Spanner backup chains, PITR and recovery lifecycle",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The update on incremental copies retains older dependencies. The current backup, PITR and restore articles distinguish version times, scheduled intervals, retained chains and serving during optimization. The operations span several releases."
  },
  {
    "kind": "product",
    "topic": "Migration to Spanner and fallback",
    "authority": "https://docs.cloud.google.com/spanner/docs/mysql-live-data-migration",
    "crossCheck": "https://docs.cloud.google.com/spanner/docs/release-notes",
    "edition": "Live MySQL migration, schema conversion and Dataflow replay",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The April 2026 release also supports one-time Cloud SQL for MySQL import. Live migration guidance governs ongoing capture, cutover, draining and reverse replication. The schema guide governs GoogleSQL conversions. There is no common start date."
  },
  {
    "kind": "product",
    "topic": "In-memory scaling and latency",
    "authority": "https://docs.cloud.google.com/bigtable/docs/performance",
    "crossCheck": "https://docs.cloud.google.com/bigtable/docs/release-notes",
    "edition": "Bigtable Enterprise Plus in-memory tier GA",
    "checked": "2026-12-31",
    "effective": "2026-12-11",
    "outcome": "confirmed",
    "finding": "The December 11 entry confirms general availability and the edition requirement. The performance tables distinguish throughput scaling from memory capacity. The monitoring guide treats ineligible requests separately."
  },
  {
    "kind": "product",
    "topic": "Bigtable storage, sizing and operating limits",
    "authority": "https://docs.cloud.google.com/bigtable/docs/autoscaling",
    "crossCheck": "https://docs.cloud.google.com/bigtable/docs/release-notes",
    "edition": "Bigtable HDD and SSD clusters and autoscaling",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The December 2024 change introduced 2x scaling. Current scaling instructions specify even bounds when enabled. Storage, busiest-node and automatic capacity observations use the current monitoring guidance. These limits have separate histories."
  },
  {
    "kind": "product",
    "topic": "Bigtable row and column layout",
    "authority": "https://docs.cloud.google.com/bigtable/docs/schema-design",
    "crossCheck": "https://docs.cloud.google.com/bigtable/docs/release-notes",
    "edition": "Bigtable standard key and column design",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Use the operational rules for atomic mutations, garbage collection and sorted keys. July 2026 release guidance and the design article label structured key capabilities as preview, so exclude that feature."
  },
  {
    "kind": "product",
    "topic": "Bigtable routing and continuity",
    "authority": "https://docs.cloud.google.com/bigtable/docs/replication-overview",
    "crossCheck": "https://docs.cloud.google.com/bigtable/docs/release-notes",
    "edition": "Replicated Bigtable instances and standard app profiles",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The replication and routing guides control cluster placement, conflict resolution, failover, profile selection and traffic isolation. The December changes to restore configuration do not alter full mesh replication."
  },
  {
    "kind": "product",
    "topic": "Firestore data layout, query cost and cutover",
    "authority": "https://docs.cloud.google.com/firestore/native/docs/best-practices",
    "crossCheck": "https://docs.cloud.google.com/firestore/docs/release-notes",
    "edition": "Firestore Native mode, Standard edition",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The December 2026 release notes change Enterprise document and API capabilities. Standard edition best practices govern index fanout, cursors, retries, recent deletes and phased collection migration. The guide gives no single start date."
  },
  {
    "kind": "product",
    "topic": "Quick-start PostgreSQL migrations",
    "authority": "https://docs.cloud.google.com/database-migration/docs/about-quick-start-migrations",
    "crossCheck": "https://docs.cloud.google.com/database-migration/docs/release-notes",
    "edition": "Database Migration Service native PostgreSQL replication GA",
    "checked": "2026-12-31",
    "effective": "2026-12-17",
    "outcome": "confirmed",
    "finding": "The December launch and the quick-start comparison specify native replication, independent connectivity and the per-job limit. The limitations guide explicitly distinguishes standard demotion from quick-start. No claim depends on migrating to a populated destination."
  },
  {
    "kind": "product",
    "topic": "PostgreSQL fidelity, parallelism and acceptance",
    "authority": "https://docs.cloud.google.com/database-migration/docs/postgres/known-limitations",
    "crossCheck": "https://docs.cloud.google.com/database-migration/docs/release-notes",
    "edition": "Database Migration Service for homogeneous PostgreSQL",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current guide describes replica identity for quick-start jobs. Keep standard pglogical subscriptions, schema refreshes and promotion settings separate. The December launch adds the second workflow without changing every older rule."
  },
  {
    "kind": "product",
    "topic": "Physical MySQL 8.4 migration",
    "authority": "https://docs.cloud.google.com/database-migration/docs/mysql/migrate-with-physical-xtrabackup",
    "crossCheck": "https://docs.cloud.google.com/sql/docs/mysql/release-notes",
    "edition": "Percona XtraBackup support for external MySQL 8.4",
    "checked": "2026-12-31",
    "effective": "2026-12-04",
    "outcome": "confirmed",
    "finding": "The December 4 update appears in both Cloud SQL for MySQL and Database Migration Service release notes. The physical load guide supplies architecture, source type, file and version restrictions."
  },
  {
    "kind": "product",
    "topic": "MySQL preparation and cutover",
    "authority": "https://docs.cloud.google.com/database-migration/docs/mysql/known-limitations",
    "crossCheck": "https://docs.cloud.google.com/database-migration/docs/release-notes",
    "edition": "Database Migration Service continuous MySQL guidance",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The detailed MySQL instructions govern source locks, dump ownership, connectivity, GTID, permissions, object fidelity and final promotion. New physical file support does not erase separate logical dump restrictions."
  },
  {
    "kind": "product",
    "topic": "Oracle conversion and promotion",
    "authority": "https://docs.cloud.google.com/database-migration/docs/oracle-to-postgresql/known-limitations",
    "crossCheck": "https://docs.cloud.google.com/database-migration/docs/release-notes",
    "edition": "Database Migration Service from Oracle to Cloud SQL for PostgreSQL",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The February release adds a missing-key directive. The October update enables offline schema import. Use the detailed guide for key eligibility, source structure, ordering and finalization. Omit ambiguous type conversions and changed pgtt behavior."
  }
]
```
