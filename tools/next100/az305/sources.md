# az305 sources: Microsoft AZ-305 Designing Microsoft Azure Infrastructure Solutions

Every question in this bank is original, written by Tigertest from the sources below. No official
sample, practice assessment, past or commercial question is used, reworded or otherwise.

## Outline (skills measured)

- Study guide for Exam AZ-305: Designing Microsoft Azure Infrastructure Solutions (Microsoft Learn)
  https://learn.microsoft.com/en-gb/credentials/certifications/resources/study-guides/az-305
  fetched 2026-12-12 (stored copy retrieved 2026-11-29; page last updated 2026-10-30). No retirement
  notice. Skills measured as of April 17, 2026: Design identity, governance, and monitoring
  solutions 25-30%; Design data storage solutions 20-25%; Design business continuity solutions
  15-20%; Design infrastructure solutions 30-35%. Gave every sub-skill (logging, authentication,
  authorization, secrets, governance structure, compliance, identity governance; relational,
  semi-structured and unstructured storage, data integration and analysis; backup and DR,
  high availability; compute, application architecture, migrations, networking). Passing score
  700 or greater. Page gives no duration or question count.

## Format

- Microsoft Certified: Azure Solutions Architect Expert (certification page, Microsoft Learn)
  https://learn.microsoft.com/certifications/azure-solutions-architect
  fetched 2026-12-12 (metadata updated 2026-11-05). Required exam AZ-305; the Azure Administrator
  Associate certification is a prerequisite; English version updated April 17, 2026; no retirement
  date filled in; renewal by free online assessment on Microsoft Learn. Page gives no exam length.
- Exam length and question count: not stated on either Microsoft page above, so not used.

## Service documentation and architecture guidance (Microsoft Learn)

Cloud limits, tiers and SLAs change; each fact below is dated by the fetch date and the page date.

- Azure Storage redundancy
  https://learn.microsoft.com/azure/storage/common/storage-redundancy
  fetched 2026-12-12 (page last updated 2026-08-11). LRS one datacenter; ZRS synchronous across
  three or more zones; GRS LRS in primary then asynchronous copy to secondary region; GZRS ZRS in
  primary plus asynchronous secondary; RA- variants allow reads from the secondary endpoint
  (-secondary suffix), without RA the secondary is unreadable until failover. Durability LRS 11
  nines, ZRS 12 nines, GRS/GZRS 16 nines. Only geo options survive a region outage, and they need a
  customer-initiated account failover to restore writes. Microsoft recommends ZRS in primary plus a
  secondary region for HA, GZRS for DR resilience. Archive tier not supported on ZRS, GZRS, RA-GZRS.
  Premium block blob and page blob accounts listed only under LRS and ZRS. Azure Files does not
  support RA-GRS or RA-GZRS. Geo priority replication gives block blob RPO of 15 minutes or less.
- Access tiers for blob data
  https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-overview
  fetched 2026-12-12 (page last updated 2026-06-15). Hot, cool (minimum 30 days), cold (90 days),
  archive (180 days, offline, must be rehydrated to an online tier, up to 15 hours). Early deletion
  charge is prorated. Account default tier can be hot, cool or cold, never archive. Tier can be set
  only on block blobs. Lifecycle management moves and expires data but cannot rehydrate archived
  blobs. Smart tier moves data among hot, cool and cold automatically.
- Overview of business continuity with Azure SQL Database
  https://learn.microsoft.com/en-us/azure/sql-database/sql-database-business-continuity
  fetched 2026-12-12 (page last updated 2026-04-02). Zone redundancy RTO typically under 30 seconds,
  RPO 0. Failover groups and active geo-replication RTO typically under 60 seconds, RPO 0 or more.
  Geo-restore RTO and RPO typically minutes or hours. Comparison: failover groups fail over several
  databases at once, keep read-write and read-only listener endpoints so connection strings do not
  change, one secondary, must be in another region; active geo-replication allows multiple
  replicas, can be in the same region, connection string changes after failover. PITR up to 35 days
  in every tier except Basic; LTR when PITR is not enough.
- Automated backups in Azure SQL Database
  https://learn.microsoft.com/en-us/azure/azure-sql/database/automated-backups-overview?view=azuresql
  fetched 2026-12-12 (page dated 2026-11-10). Full weekly, differential every 12 or 24 hours, log
  about every 10 minutes. PITR 7 days default, 1 to 35 days (Basic 1 to 7). LTR up to 10 years.
  Backup storage redundancy LRS, ZRS, GRS (default), GZRS; geo-restore only with GRS or GZRS backup
  storage. Hyperscale uses storage snapshots and its backup redundancy is set only at creation.
  Deleted databases keep PITR backups for their retention period; LTR backups survive server
  deletion.
- Availability through redundancy (Azure SQL Database)
  https://learn.microsoft.com/en-us/azure/azure-sql/database/high-availability-sla-local-zone-redundancy?view=azuresql
  fetched 2026-12-12 (page last updated 2026-10-23). General Purpose, Basic, Standard use remote
  storage; Business Critical and Premium use local SSD with up to three secondary replicas; read
  scale-out gives a read-only replica at no extra charge. Zone redundancy available in General
  Purpose, Business Critical, Hyperscale and Premium, not Basic or Standard; for Business Critical
  and Premium it costs nothing extra. Hyperscale zone redundancy needs at least one HA replica and
  zone- or geo-zone-redundant backup storage.
- vCore purchasing model (Azure SQL Database)
  https://learn.microsoft.com/en-us/azure/azure-sql/database/service-tiers-sql-database-vcore?view=azuresql
  fetched 2026-12-12 (page last updated 2026-10-01). General Purpose and Business Critical up to
  4 TB, Hyperscale up to 128 TB; General Purpose 5 to 10 ms storage latency, Business Critical 1 to
  2 ms; in-memory tables only in Business Critical; Hyperscale up to 4 read scale-out replicas and
  is the default tier for new OLTP and HTAP workloads. Serverless bills compute used per second and
  autoscales. Azure Hybrid Benefit not available for new Hyperscale databases.
- Load-balancing options (Azure Architecture Center)
  https://learn.microsoft.com/azure/architecture/guide/technology-choices/load-balancing-overview
  fetched 2026-12-12 (page last updated 2025-11-12). Global: Front Door (HTTP(S), layer 7, SSL
  offload, path-based routing, fast failover, caching, site acceleration) and Traffic Manager (DNS
  based, non-HTTP(S), fails over slower than Front Door because of DNS caching and TTL). Regional:
  Application Gateway (layer 7, TLS offload, WAF, also layer 4 TCP and TLS), Load Balancer (layer 4
  TCP and UDP, zone redundant, regional or cross-region). Decision tree: internet-facing single
  region web app to Application Gateway; global with acceleration to Front Door; global needing
  per-request app-layer processing to Front Door plus Application Gateway; API only to Front Door
  plus API Management; IaaS VMs behind Front Door use Load Balancer. A regional router for global
  back ends is a regional single point of failure.
- Choose an Azure compute service (Azure Architecture Center)
  https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/compute-decision-tree
  fetched 2026-12-12 (page last updated 2026-02-19). Lift and shift (rehost) vs cloud optimized.
  AKS gives direct Kubernetes API and control plane access; Container Apps is serverless on
  Kubernetes without Kubernetes API access; Container Instances runs single containers or groups
  without orchestration or autoscaling; Batch runs large-scale parallel and HPC jobs and can scale
  to zero after a job; Functions is event-driven FaaS; App Service hosts web apps and APIs; Azure
  VMware Solution runs VMware workloads natively. All these platforms are regional and need an
  external router for multi-region.
- Technology choices for Azure solutions (Azure Architecture Center hub)
  https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/technology-choices-overview
  fetched 2026-12-12. Index used to reach the messaging, hybrid networking, identity and data
  guides below.
- Choose between Azure Event Grid, Event Hubs, and Service Bus
  https://learn.microsoft.com/en-us/azure/service-bus-messaging/compare-messaging-services
  fetched 2026-12-12 (page last updated 2026-06-12). Event Grid reactive event routing, MQTT and
  HTTP, dead-lettering, no ordering. Event Hubs big data streaming, ordering per partition, Kafka
  protocol, Capture and replay, no duplicate detection or dead-lettering. Service Bus enterprise
  transactional messaging, FIFO with sessions, transactions, duplicate detection, dead-lettering,
  topics and subscriptions. Event: publisher has no expectation of handling; message: contract
  between publisher and consumer.
- Choose a hybrid network architecture (Azure Architecture Center)
  https://learn.microsoft.com/en-us/azure/architecture/reference-architectures/hybrid-networking/hybrid-connectivity-options
  fetched 2026-12-12 (page last updated 2026-08-12). VPN Gateway site-to-site over the public
  internet, IPsec/IKE encrypted, SLA covers only the gateway, suits light traffic. ExpressRoute
  private dedicated circuit via a provider or ExpressRoute Direct (10, 100 or 400 Gbps ports), not
  encrypted by default (MACsec on ExpressRoute Direct or IPsec over ExpressRoute), lower and more
  consistent latency, suits large mission-critical workloads. Site-to-site VPN can be a coexisting
  backup path for ExpressRoute private peering. Regional continuity needs a second gateway or
  circuit in the failover region.
- Hub-spoke network topology in Azure (Azure Architecture Center)
  https://learn.microsoft.com/en-us/azure/architecture/networking/architecture/hub-spoke
  fetched 2026-12-12 (page dated 2026-04-10). Hub holds Azure Firewall (spoke egress), VPN or
  ExpressRoute gateway, Azure Bastion (RDP and SSH without public IPs). Peering is nontransitive;
  spoke-to-spoke traffic goes through a hub firewall or NVA with UDRs and allow forwarded traffic,
  or a direct spoke peering. Gateway transit: hub allows gateway transit, spokes use remote gateway.
  Private Link exposes single resources without peering. DDoS Protection on perimeter networks.
- Choose the right authentication method for your Microsoft Entra hybrid identity solution
  https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/choose-ad-authn
  fetched 2026-12-12 (page last updated 2025-04-09). PHS simplest, least infrastructure; PTA when
  on-premises account states, password policies and sign-in hours must be enforced at sign-in (one
  or more agents, three recommended, not in a perimeter network); federation (AD FS) when Entra ID
  cannot natively meet the need, such as third-party MFA needing a federated IdP. Leaked
  credentials report needs PHS (Entra ID P2). PHS recommended alongside any method as a backup;
  switching PTA to PHS is manual through Entra Connect. Seamless SSO with PHS when Windows devices
  cannot be Entra joined.

## Governance and identity

- What are Azure management groups?
  https://learn.microsoft.com/en-gb/azure/governance/management-groups/overview
  fetched 2026-12-12 (page last updated 2025-07-21). 10,000 management groups per directory; up to
  six levels of depth not counting root or subscription level; one parent per management group or
  subscription; root cannot be moved or deleted; governance and access cascade by inheritance; no
  one has default access to root, Global Administrators can elevate; new subscriptions default to
  root.
- Management groups (Cloud Adoption Framework, Ready)
  https://learn.microsoft.com/en-nz/azure/cloud-adoption-framework/ready/azure-best-practices/organize-subscriptions
  fetched 2026-12-12 (page last updated 2025-12-19). Keep the hierarchy flat, ideally three to four
  levels; use management groups for policy assignment, not to mirror the org chart or billing;
  separate dev, test and prod by subscription, not by management group; do not create management
  groups only for regions unless data residency requires it; set a dedicated default management
  group so new subscriptions do not land in root; limit policy assignments at root; do not give
  workload teams RBAC at management group scope; use tags (enforced or appended by Azure Policy) to
  query across the hierarchy; sandbox group isolated with looser policies; decommissioned group for
  cancelled landing zones.
- What is Azure role-based access control (Azure RBAC)?
  https://learn.microsoft.com/en-gb/azure/role-based-access-control/overview
  fetched 2026-12-12 (page last updated 2024-03-12). Four scopes: management group, subscription,
  resource group, resource. Additive model: effective permissions are the sum of assignments.
  Deny assignments block access even when a role allows it. Conditions on assignments.
- Microsoft Learn training module: Design authentication and authorization solutions (AZ-305
  learning path; module updated 2026-10-28)
  https://learn.microsoft.com/training/modules/design-authentication-authorization-solutions
  fetched 2026-12-12. Units read:
  - Design managed identities
    https://learn.microsoft.com/en-us/training/modules/design-authentication-authorization-solutions/9-one-design-managed-identities
    (unit dated 2025-02-18). System-assigned identity tied to one resource's lifecycle, deleted with
    it, used only by that resource; user-assigned is a standalone resource shared by many, good
    for pre-authorization in provisioning and for frequently recycled resources; Azure handles
    credential rotation.
  - Design for Azure Key Vault
    https://learn.microsoft.com/en-us/training/modules/design-authentication-authorization-solutions/10-design-for-azure-key-vault
    (unit dated 2025-02-18). Premium tier gives HSM-protected keys, Standard software keys; soft
    delete is a recycle bin against accidental deletion; purge protection is a time-based lock
    against a malicious insider; separate vaults per application to limit blast radius.
  - Design for access reviews
    https://learn.microsoft.com/en-us/training/modules/design-authentication-authorization-solutions/8-design-for-access-reviews
    (unit dated 2025-02-18). Reviews of app access, group membership, access packages, and PIM
    Entra and Azure resource roles; reviewers are resource owners, delegates or end users
    self-attesting; reviewer choice cannot change after start; automatic removal actions.
  - Design for conditional access
    https://learn.microsoft.com/en-us/training/modules/design-authentication-authorization-solutions/6-design-for-conditional-access
    (unit dated 2025-02-18). Signals who, where, which device; decisions allow, require MFA, deny;
    block overrides other assignments; needs Entra ID P1 or P2; report-only mode to measure impact
    first; block legacy authentication.
  - Design for Microsoft Entra business-to-business (B2B)
    https://learn.microsoft.com/en-us/training/modules/design-authentication-authorization-solutions/4-design-business-business
    (unit updated 2026-10-28). Partners invited as guest users sign in with their own identities;
    you control their access and its duration.
- Microsoft Learn training module: Design governance (AZ-305; module updated 2026-10-28)
  https://learn.microsoft.com/en-gb/training/modules/design-governance/
  fetched 2026-12-12. Units read:
  - Design for Azure Policy
    https://learn.microsoft.com/en-gb/training/modules/design-governance/7-design-for-azure-policy
    (unit dated 2024-12-04). Policy evaluates resource state regardless of who made the change;
    RBAC controls who can do what; a permitted action that yields a noncompliant resource is still
    blocked by policy; initiatives group policies; policies inherit down the hierarchy; evaluation
    on create, update, new or changed assignment, and a standard cycle every 24 hours; bulk
    remediation for existing resources; policy can reapply removed tags.
  - Design for resource groups
    https://learn.microsoft.com/en-gb/training/modules/design-governance/5-design-for-resource-groups
    (unit dated 2024-12-04). One resource group per resource; group by lifecycle; resources may sit
    in other regions than the group, whose region stores metadata; policies, roles and locks at
    group level.
  - Design for resource tags
    https://learn.microsoft.com/en-gb/training/modules/design-governance/6-design-for-resource-tags
    (unit dated 2024-12-04). Tags on a resource group are not inherited by its resources; Azure
    Policy can require tags on new resources and reapply removed ones; accounting tags for billing.
  - Design for subscriptions
    https://learn.microsoft.com/en-gb/training/modules/design-governance/4-design-for-subscriptions
    (unit dated 2024-12-04). Subscriptions are units of management, scale and billing and a policy
    boundary; separate subscriptions to scale past limits, for PCI-type extra policies, for HPC,
    IoT or SAP; shared services subscription for common network resources such as ExpressRoute;
    virtual networks cannot span subscriptions, connect them with peering or VPN.
- Microsoft Learn training module: Design a solution to log and monitor Azure resources (AZ-305;
  module updated 2026-10-28)
  https://learn.microsoft.com/en-gb/training/modules/design-solution-to-log-monitor-azure-resources/
  fetched 2026-12-12. Units read:
  - Design for Azure Monitor Logs (Log Analytics) workspaces
    https://learn.microsoft.com/en-gb/training/modules/design-solution-to-log-monitor-azure-resources/3-design-for-log-analytics
    (unit dated 2025-01-06). Centralized, decentralized and hybrid workspace models; recommended
    single central workspace; workspace-context vs resource-context access (resource-context gives
    granular RBAC); retention 30 to 730 days then archive; separate workspaces for data sovereignty,
    to avoid outbound transfer charges, or for groups that must not see each other's data;
    workspaces need not be split for scale; dedicated clusters for customer-managed keys.
  - Design for Azure Monitor data sources
    https://learn.microsoft.com/en-gb/training/modules/design-solution-to-log-monitor-azure-resources/2-design-for-azure-monitor-data-sources
    (unit dated 2025-01-06). Azure Monitor Agent with data collection rules collects Windows
    events, performance counters, Syslog, IIS and custom logs; DCRs assigned by association and
    enforced at scale with Azure Policy.
- Azure Monitor data sources and data collection methods
  https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/data-sources
  fetched 2026-12-12. Resource logs are collected only after a diagnostic setting is created;
  diagnostic settings send data to a Log Analytics workspace, archive it to a storage account, or
  stream it to an event hub for services outside Azure; activity log collected automatically and
  can be sent to a workspace at no charge; Entra ID sign-in and audit logs routed the same way;
  guest OS data needs Azure Monitor Agent plus a data collection rule; Application Insights for
  application monitoring.
- Azure Monitor data platform
  https://learn.microsoft.com/en-us/azure/azure-monitor/data-platform
  fetched 2026-12-12 (page last updated 2026-08-10). Metrics in a time-series store, logs in Log
  Analytics; Application Insights gives distributed tracing; forwarding to external tools through
  Event Hubs.

## Business continuity

- Microsoft Learn learning path: AZ-305 Design business continuity solutions
  https://learn.microsoft.com/en-us/training/paths/design-business-continuity-solutions
  fetched 2026-12-12. Two modules, units read below.
- Module: Design a solution for backup and disaster recovery (updated 2026-06-23)
  https://learn.microsoft.com/en-us/training/modules/design-solution-for-backup-disaster-recovery/
  - Design for Azure Backup
    https://learn.microsoft.com/en-us/training/modules/design-solution-for-backup-disaster-recovery/3-design-for-azure-backup
    (unit dated 2025-07-01). Backup vault is for Azure Backup only; Recovery Services vault for
    Azure Backup or Site Recovery; use separate vaults for Backup and Site Recovery; vault storage
    LRS, ZRS or GRS (GRS for region-wide outages); immutable vault against ransomware; multi-user
    authorization with Resource Guard; MARS agent for files, folders and system state; DPM or MABS
    for on-premises Hyper-V and VMware VMs; backup policy scoped to a vault, Azure Policy to
    propagate it.
  - Design for Azure blob backup and recovery
    https://learn.microsoft.com/en-us/training/modules/design-solution-for-backup-disaster-recovery/4-design-for-azure-blob-backup-recovery
    (unit dated 2025-07-01). Operational backup for blobs is continuous and local to the source
    account; blob and container soft delete 1 to 365 days, default 7; container soft delete does
    not protect against account deletion; versioning keeps previous versions; point-in-time restore
    for block blobs; CanNotDelete and ReadOnly resource locks.
  - Design for Azure Site Recovery
    https://learn.microsoft.com/en-us/training/modules/design-solution-for-backup-disaster-recovery/8-design-for-azure-site-recovery
    (unit dated 2025-07-01). Replicates Azure VMs region to region and on-premises Hyper-V, VMware
    and physical servers to Azure; continuous replication for Azure and VMware VMs, as low as 30
    seconds for Hyper-V; recovery plans sequence multi-tier failover with Automation runbooks; test
    failover without affecting replication; Backup protects data, Site Recovery keeps workloads
    running.
- Module: Describe high availability and disaster recovery strategies (updated 2026-10-21)
  https://learn.microsoft.com/en-us/training/modules/describe-high-availability-disaster-recovery-strategies/
  - Describe Azure high availability and disaster recovery features for Azure Virtual Machines
    https://learn.microsoft.com/en-us/training/modules/describe-high-availability-disaster-recovery-strategies/4-describe-azure-high-availability-disaster-recovery-features
    (unit dated 2026-08-10). Availability sets protect within one datacenter (up to three fault
    domains, update domains); zones protect against datacenter failure with under 1 ms round trip
    typically; one availability set per tier; sets and zones cannot be combined; neither protects
    against in-guest failure (use AGs or FCIs); Site Recovery stated monthly RTO of two hours and
    may not meet RPO for SQL Server.
  - Describe recovery time objective and recovery point objective
    https://learn.microsoft.com/en-us/training/modules/describe-high-availability-disaster-recovery-strategies/2-describe-recovery-time-objective-recovery-point-objective
    (unit dated 2026-08-10). RTO is the maximum time to bring resources online; RPO the maximum data
    loss the business accepts; overall RTO is set by the slowest component; log backups every 30
    minutes cannot meet a 15-minute RPO; HA and DR get separate RTO and RPO targets; HADR spend
    proportional to cost of downtime.
  - Describe high availability and disaster recovery for PaaS deployments
    https://learn.microsoft.com/en-us/training/modules/describe-high-availability-disaster-recovery-strategies/5-describe-high-availability-disaster-recovery-options
    (unit dated 2026-08-10). Active geo-replication is Azure SQL Database only; auto-failover
    groups cover SQL Database and SQL Managed Instance; node failure drops connections, so apps
    need retry logic for transient faults.
  - Explore high availability and disaster recovery solution for IaaS
    https://learn.microsoft.com/en-us/training/modules/describe-high-availability-disaster-recovery-strategies/6-explore-iaas-high-availability-disaster-recovery-solution
    (unit dated 2026-08-10). SQL Server on VMs: availability groups need no shared storage; FCIs
    protect HA but not DR; distributed AGs are Enterprise Edition only and remove the single WSFC
    as a point of failure; log shipping meets most DR goals and protects FCIs; database-centric DR
    generally gives lower RPO than Site Recovery.

## Data storage

- Microsoft Learn learning path: AZ-305 Design data storage solutions
  https://learn.microsoft.com/en-us/training/paths/design-data-storage-solutions
  fetched 2026-12-12. Modules: non-relational data, relational data, data integration.
- Module: Design a data storage solution for non-relational data (updated 2026-06-23)
  https://learn.microsoft.com/en-us/training/modules/design-data-storage-solution-for-non-relational-data
  - Design for Azure storage accounts
    https://learn.microsoft.com/en-us/training/modules/design-data-storage-solution-for-non-relational-data/3-design-for-azure-storage-accounts
    (unit dated 2025-05-12). Standard general-purpose v2 for most scenarios; premium block blobs for
    high transaction rates, small objects, low latency; premium file shares for SMB and NFS;
    premium page blobs for VM disks and databases. Separate accounts for a different region,
    redundancy, network exposure, compliance isolation or billing.
  - Design for Azure Files
    https://learn.microsoft.com/en-us/training/modules/design-data-storage-solution-for-non-relational-data/6-design-for-azure-files
    (unit dated 2025-05-12). SMB, NFS 4.1, REST; SSD shares support LRS and ZRS only, GRS and GZRS
    only on HDD shares; premium, transaction optimized, hot, cool tiers; provisioned v2 recommended
    for new deployments; Azure File Sync caches shares on Windows Server; Blob for large read-heavy
    sequential workloads, Azure Files for random access, Azure NetApp Files for enterprise NAS
    migrations and latency-sensitive workloads such as SAP HANA.
  - Design for Azure managed disks
    https://learn.microsoft.com/en-us/training/modules/design-data-storage-solution-for-non-relational-data/7-design-for-azure-disk-solutions
    (unit dated 2025-05-12). Ultra Disk for the most IO-intensive workloads (SAP HANA, top-tier
    databases); Premium SSD v2 tunes capacity, IOPS and throughput independently without downtime;
    Standard SSD for web servers and dev/test; Standard HDD for backup and infrequent access; ADE vs
    SSE vs encryption at host; disk caching unsupported at 4 TiB and larger; default cache ReadWrite
    for OS disks and ReadOnly for data disks.
  - Design for storage security
    https://learn.microsoft.com/en-us/training/modules/design-data-storage-solution-for-non-relational-data/8-design-for-storage-security
    (unit dated 2025-05-12). SAS gives granular delegated access with a validity period; storage
    firewall limits the public endpoint to IPs or subnets; private endpoint puts a network interface
    in the VNet; secure transfer required by default; customer-managed keys must be in Key Vault.
- Module: Design a data storage solution for relational data (updated 2026-10-28)
  https://learn.microsoft.com/en-us/training/modules/design-data-storage-solution-for-relational-data/
  - Design for Azure Cosmos DB and Table Storage
    https://learn.microsoft.com/en-us/training/modules/design-data-storage-solution-for-relational-data/8-design-for-azure-cosmos
    (unit dated 2025-05-16). Table Storage: no latency upper bound, 20,000 operations scalability
    limit per table, one optional readable secondary region, index only on PartitionKey and RowKey,
    strong consistency in primary region, 99.99% SLA. Cosmos DB for Table: single-digit ms latency,
    dedicated throughput per table, 30+ regions, automatic indexing of all properties, five
    consistency levels, 99.999% read availability on multi-region accounts; Table Storage apps
    migrate with few code changes.
  - Design for Azure SQL Managed Instance
    https://learn.microsoft.com/en-us/training/modules/design-data-storage-solution-for-relational-data/3-design-for-azure-sql-managed-instance
    (unit dated 2025-05-16). Lift-and-shift without redesign; instance-scoped features: SQL Server
    Agent, CLR, Database Mail, distributed transactions, Service Broker, linked servers.
  - Recommend a solution for database scalability
    https://learn.microsoft.com/en-us/training/modules/design-data-storage-solution-for-relational-data/5-recommend-database-scalability
    (unit dated 2025-05-16). Elastic pools for many databases with varying, unpredictable demand
    (pool billed hourly on its capacity, no per-database charge); sharding with shard map manager
    when data must sit in different locations or scale independently; elastic query for
    cross-database reporting.
  - Design security for data at rest, data in motion, and data in use
    https://learn.microsoft.com/en-us/training/modules/design-data-storage-solution-for-relational-data/7-design-security-for-data-at-rest-data-transmission-data-use
    (unit dated 2025-05-16). TDE encrypts database, backups and logs at rest with no app change,
    on by default; TLS 1.2 or higher enforced; dynamic data masking hides values in query results
    while stored data is unchanged.
- Module: Design data integration (updated 2026-10-28)
  https://learn.microsoft.com/en-us/training/modules/design-data-integration/
  - Design a data integration solution with Azure Data Factory
    https://learn.microsoft.com/en-us/training/modules/design-data-integration/2-solution-azure-data-factory
    (unit dated 2025-06-10). Cloud ETL orchestration with pipelines; integration runtimes Azure,
    self-hosted, Azure-SSIS; serves the SSIS community; low-code data flows; 100+ connectors;
    serverless.
  - Design strategies for hot, warm, and cold data paths
    https://learn.microsoft.com/en-us/training/modules/design-data-integration/6-design-strategy-for-hot-warm-cold-data-path
    (unit dated 2025-06-10). Hot path results in seconds or less; warm path near real time
    (Stream Analytics, warm storage SQL Database or Cosmos DB); cold path batch layer with
    precalculated aggregate views.
  - Design a data integration and analytic solution with Azure Databricks
    https://learn.microsoft.com/en-us/training/modules/design-data-integration/4-solution-azure-data-brick
    (unit dated 2026-10-23). Managed Apache Spark for big data and machine learning; Databricks SQL
    for analysts querying the data lake.
  - Design a data integration and analytic solution with Azure Synapse Analytics
    https://learn.microsoft.com/en-us/training/modules/design-data-integration/5-solution-azure-synapse-analytics
    (unit dated 2025-06-10). Dedicated SQL pools (MPP, persisted warehouse) vs serverless SQL
    (on-demand lake queries), Spark pools, pipelines, Synapse Link for Cosmos DB near real-time
    analytics; Microsoft recommends Microsoft Fabric over new Synapse deployments; Data Factory
    supports cross-region data flows and sharing across factories, Synapse does not.
