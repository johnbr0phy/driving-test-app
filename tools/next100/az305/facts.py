"""Fact sheet for az305 (Microsoft AZ-305 Designing Microsoft Azure Infrastructure Solutions).

AZ-305 is a design exam: each fact is a design choice (which service, tier or setting fits which
requirement, and the limit, SLA, RPO or RTO that decides it), not admin recall. Facts that can
change are dated by the page they come from; every source tag names an entry in sources.md.

Source tags: AUTHN = Choose the right authentication method for Microsoft Entra hybrid identity;
AAMOD = Learn module Design authentication and authorization solutions; MG = What are Azure
management groups; CAF-MG = Cloud Adoption Framework, management groups; GOVMOD = Learn module
Design governance; RBAC = What is Azure RBAC; MONMOD = Learn module Design a solution to log and
monitor; AMDS = Azure Monitor data sources; AMDP = Azure Monitor data platform; SQLBC = Overview of
business continuity with Azure SQL Database; SQLBAK = Automated backups in Azure SQL Database;
SQLHA = Availability through redundancy (Azure SQL Database); SQLVC = vCore purchasing model;
RELMOD = Learn module Design a data storage solution for relational data; NRMOD = Learn module
Design a data storage solution for non-relational data; REDUN = Azure Storage redundancy;
TIERS = Access tiers for blob data; COSCON = Cosmos DB consistency level choices; COSREL =
Reliability in Azure Cosmos DB; INTMOD = Learn module Design data integration; BDRMOD = Learn module
Design a solution for backup and disaster recovery; HADR = Learn module Describe high availability
and disaster recovery strategies; VMAV = Availability options for Azure Virtual Machines; LB =
Load-balancing options (Architecture Center); COMPDT = Choose an Azure compute service
(Architecture Center); CMPMOD = Learn module Design an Azure compute solution; FXSCALE = Azure
Functions hosting options; MSG = Choose between Event Grid, Event Hubs and Service Bus; APPMOD =
Learn module Design an application architecture; MIGMOD = Learn module Design migrations; HYBNET =
Choose a hybrid network architecture; HUB = Hub-spoke network topology; NETMOD = Learn module
Design network solutions. Ids are fixed: a cut fact leaves a gap, and a new fact takes the next
free number.
"""
_ROWS = {}


def _add(segment, topic, rows):
    _ROWS.setdefault(segment, []).extend((topic, *r) for r in rows)


# --- Authentication and authorization (IDN) -----------------------------------------------
_add("IDN", "hybrid sign-in methods", [
    ("F001", "condition", "Password hash synchronization is the hybrid sign-in method that needs the least on-premises infrastructure.", "AUTHN decision tree"),
    ("F002", "condition", "Pass-through authentication fits when on-premises account states, password policies and sign-in hours must be enforced at the moment of sign-in.", "AUTHN pass-through authentication"),
    ("F003", "condition", "Federation with AD FS fits when Microsoft Entra ID cannot meet a sign-in need natively, such as a third-party MFA product that requires a federated identity provider.", "AUTHN federated authentication"),
    ("F004", "rule", "Microsoft recommends enabling password hash synchronization as a backup alongside pass-through authentication or federation.", "AUTHN recommendations"),
    ("F005", "condition", "The leaked credentials report in Microsoft Entra ID Protection works only when password hash synchronization is enabled.", "AUTHN password hash synchronization"),
    ("F006", "number", "Microsoft recommends three pass-through authentication agents, and the agents must not be placed in a perimeter network.", "AUTHN pass-through authentication"),
])
_add("IDN", "managed identities and Key Vault", [
    ("F010", "condition", "A system-assigned managed identity is deleted with its resource and can be used only by that resource.", "AAMOD design managed identities"),
    ("F011", "condition", "A user-assigned managed identity fits resources that are recycled often or must be granted access before they are provisioned, because many resources can share it.", "AAMOD design managed identities"),
    ("F012", "condition", "HSM-protected keys in Azure Key Vault need the Premium tier; the Standard tier protects keys in software.", "AAMOD design for Azure Key Vault"),
    ("F013", "condition", "Key Vault soft delete guards against accidental deletion, while purge protection adds a time-based lock that also stops a malicious insider from purging.", "AAMOD design for Azure Key Vault"),
    ("F014", "rule", "Microsoft Learn advises a separate key vault for each application to limit the blast radius of a compromise.", "AAMOD design for Azure Key Vault"),
])
_add("IDN", "conditional access and access reviews", [
    ("F016", "condition", "Conditional Access policies need Microsoft Entra ID P1 or P2 licences.", "AAMOD design for conditional access"),
    ("F017", "rule", "When one Conditional Access policy blocks a sign-in and another grants it, the block wins.", "AAMOD design for conditional access"),
    ("F018", "rule", "Report-only mode measures a Conditional Access policy's impact before the policy is enforced.", "AAMOD design for conditional access"),
    ("F019", "rule", "The reviewers chosen for an access review cannot be changed after the review starts.", "AAMOD design for access reviews"),
    ("F020", "condition", "Access reviews can cover group membership, application access, access packages, and Microsoft Entra and Azure resource roles managed in PIM.", "AAMOD design for access reviews"),
    ("F021", "condition", "Microsoft Entra B2B invites partners as guest users who sign in with their own identities while you control their access and its duration.", "AAMOD design B2B"),
])

# --- Governance (GOV) ---------------------------------------------------------------------
_add("GOV", "management group and subscription design", [
    ("F030", "number", "A management group hierarchy supports up to six levels of depth, not counting the root level or the subscription level.", "MG hierarchy limits"),
    ("F033", "rule", "New subscriptions are placed under the root management group unless a default management group is set.", "MG default; CAF-MG default management group"),
    ("F034", "rule", "Cloud Adoption Framework: keep the management group hierarchy flat, ideally three to four levels.", "CAF-MG recommendations"),
    ("F035", "rule", "Cloud Adoption Framework: separate development, test and production by subscription, not by management group.", "CAF-MG recommendations"),
    ("F036", "rule", "Cloud Adoption Framework: use management groups to assign policy, not to mirror the organization chart or billing.", "CAF-MG recommendations"),
    ("F037", "condition", "Cloud Adoption Framework: create management groups for regions only when data residency requires it.", "CAF-MG recommendations"),
    ("F038", "rule", "Cloud Adoption Framework: do not give workload teams Azure RBAC roles at management group scope.", "CAF-MG recommendations"),
    ("F039", "condition", "A workload gets its own subscription when it needs extra policies, such as PCI controls, or would exceed a subscription's limits.", "GOVMOD design for subscriptions"),
    ("F040", "condition", "A virtual network cannot span subscriptions, so networks in different subscriptions are joined by peering or VPN.", "GOVMOD design for subscriptions"),
    ("F041", "condition", "A resource group's region stores only its metadata, and its resources can sit in other regions.", "GOVMOD design for resource groups"),
])
_add("GOV", "Azure Policy, tags and RBAC", [
    ("F043", "condition", "Azure Policy evaluates the state of a resource whoever made the change, while Azure RBAC controls which actions a user may perform.", "GOVMOD design for Azure Policy"),
    ("F044", "rule", "A deployment that Azure RBAC allows is still stopped when a deny policy marks the resulting resource noncompliant.", "GOVMOD design for Azure Policy"),
    ("F046", "rule", "Resources that already exist are brought into compliance with a remediation task, not by the policy assignment alone.", "GOVMOD design for Azure Policy"),
    ("F047", "condition", "Tags on a resource group are not inherited by its resources, so Azure Policy is used to require or reapply them.", "GOVMOD design for resource tags"),
    ("F048", "rule", "Cloud Adoption Framework: keep policy assignments at the root management group to a minimum.", "CAF-MG recommendations"),
])
_add("GOV", "Azure Policy, tags and RBAC", [
    ("F050", "rule", "Azure RBAC is additive: a user's effective permissions are the sum of all role assignments that apply.", "RBAC additive model"),
    ("F051", "condition", "A deny assignment blocks an action even when a role assignment grants it.", "RBAC deny assignments"),
])

# --- Logging and monitoring (MON) ---------------------------------------------------------
_add("MON", "log routing and collection", [
    ("F060", "condition", "Resource logs are collected only after a diagnostic setting is created for the resource.", "AMDS resource logs"),
    ("F061", "condition", "To send Azure logs to a SIEM or tool outside Azure, a diagnostic setting streams them to an event hub.", "AMDS diagnostic settings; AMDP"),
    ("F062", "condition", "A diagnostic setting that sends data to a storage account is the option for archiving it.", "AMDS diagnostic settings"),
    ("F063", "rule", "The activity log is collected automatically and can be sent to a Log Analytics workspace at no charge.", "AMDS activity log"),
    ("F064", "condition", "Guest OS data such as Windows events, Syslog and performance counters needs the Azure Monitor Agent with a data collection rule.", "AMDS guest OS; MONMOD data sources"),
    ("F065", "rule", "Data collection rules can be associated with machines at scale by Azure Policy.", "MONMOD data sources"),
    ("F066", "condition", "Microsoft Entra sign-in and audit logs are routed to a workspace, storage account or event hub through diagnostic settings.", "AMDS Microsoft Entra logs"),
])
_add("MON", "workspace design", [
    ("F068", "rule", "Microsoft Learn recommends a single central Log Analytics workspace unless a requirement calls for more.", "MONMOD Log Analytics workspaces"),
    ("F069", "condition", "Separate Log Analytics workspaces are justified by data sovereignty, by avoiding outbound data transfer charges, or by groups that must not see each other's data, not by scale.", "MONMOD Log Analytics workspaces"),
    ("F070", "condition", "Resource-context access lets users read log data only for the resources they have access to, without permission on the whole workspace.", "MONMOD Log Analytics workspaces"),
    ("F071", "number", "Log Analytics retention can be set from 30 to 730 days, after which data can move to archive.", "MONMOD Log Analytics workspaces"),
    ("F072", "condition", "Customer-managed keys for Log Analytics data need a dedicated cluster.", "MONMOD Log Analytics workspaces"),
])
_add("MON", "log routing and collection", [
    ("F074", "condition", "Application Insights provides distributed tracing across the components of an application.", "AMDP; AMDS application monitoring"),
    ("F076", "condition", "Logic Apps runs are monitored in the Azure portal and Azure Monitor Logs, while Azure Functions uses Application Insights.", "CMPMOD Logic Apps vs Functions"),
])

# --- Relational data (REL) ----------------------------------------------------------------
_add("REL", "Azure SQL Database tiers", [
    ("F080", "number", "Azure SQL Database General Purpose and Business Critical support up to 4 TB per database, while Hyperscale supports up to 128 TB.", "SQLVC service tiers"),
    ("F081", "number", "Business Critical storage latency is 1 to 2 ms, against 5 to 10 ms for General Purpose.", "SQLVC service tiers"),
    ("F082", "condition", "In-memory OLTP tables in Azure SQL Database need the Business Critical tier.", "SQLVC service tiers"),
    ("F083", "number", "Hyperscale supports up to four read scale-out replicas.", "SQLVC service tiers"),
    ("F084", "condition", "Serverless compute in Azure SQL Database autoscales and bills per second for the compute used.", "SQLVC serverless"),
    ("F085", "condition", "Azure Hybrid Benefit is not available for new Hyperscale databases.", "SQLVC service tiers"),
    ("F086", "condition", "Business Critical and Premium give a read-only replica through read scale-out at no extra charge.", "SQLHA redundancy by tier"),
    ("F087", "condition", "General Purpose, Basic and Standard use remote storage, while Business Critical and Premium use local SSD with up to three secondary replicas.", "SQLHA redundancy by tier"),
])
_add("REL", "platform choice, scaling and security", [
    ("F089", "condition", "Elastic pools fit many databases with varying, unpredictable demand, billed hourly on the pool's capacity with no per-database charge.", "RELMOD database scalability"),
    ("F090", "condition", "Sharding with the shard map manager fits when data must sit in different locations or each part must scale independently.", "RELMOD database scalability"),
    ("F091", "condition", "Elastic query supports reporting queries that span several Azure SQL databases.", "RELMOD database scalability"),
    ("F092", "condition", "SQL Managed Instance fits a lift-and-shift that needs instance-scoped features such as SQL Server Agent, CLR, Database Mail, Service Broker or linked servers.", "RELMOD design for Azure SQL Managed Instance"),
])
_add("REL", "platform choice, scaling and security", [
    ("F094", "rule", "Transparent data encryption encrypts the database, backups and logs at rest with no application change, and it is on by default.", "RELMOD security for data at rest"),
    ("F095", "condition", "Dynamic data masking hides values in query results while the stored data stays unchanged.", "RELMOD security for data in use"),
])

# --- Semi-structured and unstructured data (NRL) ------------------------------------------
_add("NRL", "storage accounts and blob tiers", [
    ("F100", "condition", "Premium block blob accounts fit high transaction rates, small objects and workloads that need low latency.", "NRMOD design for storage accounts"),
    ("F101", "condition", "A separate storage account is needed when data must differ in region, redundancy, network exposure, compliance isolation or billing.", "NRMOD design for storage accounts"),
    ("F102", "number", "Minimum storage durations are 30 days for the cool tier, 90 days for cold and 180 days for archive.", "TIERS access tiers"),
    ("F103", "condition", "Archived blobs are offline and must be rehydrated to an online tier, which can take up to 15 hours.", "TIERS access tiers"),
    ("F104", "rule", "A storage account's default access tier can be hot, cool or cold, never archive.", "TIERS access tiers"),
    ("F105", "rule", "Lifecycle management can move and expire blobs but cannot rehydrate archived blobs.", "TIERS access tiers"),
    ("F106", "condition", "The archive tier is not supported on ZRS, GZRS or RA-GZRS accounts.", "REDUN; TIERS"),
])
_add("NRL", "files and disks", [
    ("F108", "condition", "SSD Azure file shares support only LRS and ZRS, so GRS or GZRS file shares must be HDD shares.", "NRMOD design for Azure Files; REDUN"),
    ("F109", "condition", "Azure NetApp Files fits enterprise NAS migrations and latency-sensitive workloads such as SAP HANA.", "NRMOD design for Azure Files"),
    ("F110", "condition", "Blob Storage fits large, read-heavy sequential workloads, while Azure Files fits random access workloads.", "NRMOD design for Azure Files"),
    ("F111", "condition", "Premium SSD v2 sets capacity, IOPS and throughput independently and changes them without downtime.", "NRMOD design for managed disks"),
    ("F112", "condition", "Ultra Disk fits the most IO-intensive workloads, such as SAP HANA and top-tier databases.", "NRMOD design for managed disks"),
    ("F113", "number", "Host disk caching is not supported for managed disks of 4 TiB and larger.", "NRMOD design for managed disks"),
])
_add("NRL", "Cosmos DB and Table storage", [
    ("F116", "condition", "Azure Table Storage indexes only PartitionKey and RowKey, while Cosmos DB for Table indexes every property automatically.", "RELMOD design for Cosmos DB and Table Storage"),
    ("F117", "condition", "Table Storage apps move to Cosmos DB for Table with few code changes to gain single-digit millisecond latency and dedicated throughput per table.", "RELMOD design for Cosmos DB and Table Storage"),
    ("F118", "sequence", "Cosmos DB consistency levels from strongest to weakest are strong, bounded staleness, session, consistent prefix and eventual.", "COSCON"),
    ("F119", "rule", "Cosmos DB strong consistency cannot be used with multiple write regions.", "COSCON; COSREL"),
    ("F120", "number", "Cosmos DB strong and bounded staleness reads cost twice the request units of the three weaker levels.", "COSCON"),
    ("F121", "number", "For a multi-region Cosmos DB account, bounded staleness can lag by no less than 100,000 writes or 300 seconds.", "COSCON"),
    ("F122", "condition", "Cosmos DB session consistency gives read-your-writes within one client session.", "COSCON"),
])
_add("NRL", "storage security", [
    ("F124", "condition", "A private endpoint gives a storage account a network interface inside the virtual network, while the storage firewall only limits the public endpoint to chosen IPs or subnets.", "NRMOD design for storage security"),
    ("F125", "condition", "A shared access signature gives delegated access to chosen storage resources and permissions for a set validity period.", "NRMOD design for storage security"),
    ("F126", "condition", "Customer-managed keys for Azure Storage are kept in Azure Key Vault.", "NRMOD design for storage security"),
])

# --- Data integration and analysis (INT) --------------------------------------------------
_add("INT", "data movement and pipelines", [
    ("F130", "condition", "Azure Data Factory runs existing SSIS packages in the cloud on an Azure-SSIS integration runtime.", "INTMOD Azure Data Factory"),
    ("F131", "condition", "Azure Data Factory reaches on-premises or private network data through a self-hosted integration runtime.", "INTMOD Azure Data Factory"),
    ("F132", "condition", "Azure Data Factory supports cross-region data flows and sharing across factories, which Synapse pipelines do not.", "INTMOD Azure Synapse Analytics"),
])
_add("INT", "analytics platforms and data paths", [
    ("F134", "condition", "A Synapse dedicated SQL pool is a persisted MPP data warehouse, while serverless SQL queries files in the data lake on demand.", "INTMOD Azure Synapse Analytics"),
    ("F135", "condition", "Azure Synapse Link for Cosmos DB gives near real-time analytics on operational data.", "INTMOD Azure Synapse Analytics"),
    ("F136", "rule", "Microsoft recommends Microsoft Fabric over new Azure Synapse Analytics deployments.", "INTMOD Azure Synapse Analytics"),
    ("F137", "condition", "Azure Databricks provides managed Apache Spark for big data and machine learning, with Databricks SQL for analysts who query the lake.", "INTMOD Azure Databricks"),
    ("F138", "condition", "A hot data path returns results in seconds or less, while a cold path is a batch layer that precalculates aggregate views.", "INTMOD hot, warm and cold paths"),
    ("F139", "condition", "A warm data path gives near real-time results by using Stream Analytics with warm storage such as SQL Database or Cosmos DB.", "INTMOD hot, warm and cold paths"),
])

# --- Backup and disaster recovery (BDR) ---------------------------------------------------
_add("BDR", "Azure Backup and Site Recovery", [
    ("F140", "condition", "A Backup vault serves Azure Backup only, while a Recovery Services vault serves Azure Backup and Azure Site Recovery.", "BDRMOD design for Azure Backup"),
    ("F141", "rule", "Microsoft Learn advises separate vaults for Azure Backup and Azure Site Recovery.", "BDRMOD design for Azure Backup"),
    ("F142", "condition", "Backup vault storage set to GRS keeps backups available through a region-wide outage.", "BDRMOD design for Azure Backup"),
    ("F143", "condition", "An immutable vault protects backups against ransomware, and multi-user authorization uses Resource Guard to protect critical operations.", "BDRMOD design for Azure Backup"),
    ("F144", "condition", "The MARS agent backs up files, folders and system state, while DPM or MABS protects on-premises Hyper-V and VMware VMs.", "BDRMOD design for Azure Backup"),
    ("F145", "condition", "Azure Site Recovery replicates Azure VMs between regions and on-premises Hyper-V, VMware and physical servers to Azure.", "BDRMOD design for Azure Site Recovery"),
    ("F146", "number", "Azure Site Recovery replicates Hyper-V VMs as often as every 30 seconds and replicates Azure and VMware VMs continuously.", "BDRMOD design for Azure Site Recovery"),
    ("F147", "rule", "Site Recovery recovery plans sequence a multi-tier failover and can run Azure Automation runbooks.", "BDRMOD design for Azure Site Recovery"),
    ("F148", "rule", "A Site Recovery test failover does not interrupt ongoing replication.", "BDRMOD design for Azure Site Recovery"),
])
_add("BDR", "blob data protection", [
    ("F150", "condition", "Operational backup for blobs is continuous and stored locally in the source storage account.", "BDRMOD blob backup and recovery"),
    ("F151", "number", "Blob and container soft delete keeps deleted data for 1 to 365 days, 7 by default.", "BDRMOD blob backup and recovery"),
    ("F152", "condition", "Container soft delete does not protect against deletion of the storage account, so a CanNotDelete lock is used for that.", "BDRMOD blob backup and recovery"),
    ("F153", "condition", "Geo-redundant storage needs a customer-initiated account failover to restore writes after a primary region outage.", "REDUN redundancy options"),
    ("F154", "number", "Geo priority replication gives block blob data an RPO of 15 minutes or less.", "REDUN redundancy options"),
])
_add("BDR", "database recovery targets", [
    ("F156", "number", "Azure SQL Database point-in-time restore keeps 7 days by default and can be set from 1 to 35 days, or 1 to 7 days in Basic.", "SQLBAK"),
    ("F157", "number", "Azure SQL Database long-term retention keeps backups for up to 10 years.", "SQLBAK"),
    ("F158", "condition", "Azure SQL Database geo-restore works only when backup storage is GRS or GZRS, and its RTO and RPO are minutes to hours.", "SQLBAK; SQLBC"),
    ("F159", "number", "Azure SQL failover groups and active geo-replication typically recover in under 60 seconds.", "SQLBC recovery comparison"),
    ("F160", "condition", "Failover groups keep read-write and read-only listener endpoints, so connection strings stay the same after failover.", "SQLBC recovery comparison"),
    ("F161", "condition", "Active geo-replication allows several readable replicas, including in the same region, while a failover group has one secondary in another region.", "SQLBC recovery comparison"),
    ("F162", "condition", "Auto-failover groups cover Azure SQL Database and SQL Managed Instance, while active geo-replication is for Azure SQL Database only.", "HADR PaaS HADR"),
    ("F163", "rule", "Hyperscale backup storage redundancy can be set only when the database is created.", "SQLBAK"),
    ("F164", "number", "For a Cosmos DB account with one write region, session, consistent prefix and eventual consistency give a region-outage RPO under 15 minutes, while strong gives zero.", "COSCON; COSREL"),
    ("F165", "number", "A single-region Cosmos DB account has a region-outage RPO under 240 minutes.", "COSCON"),
    ("F166", "condition", "Cosmos DB service-managed failover can take an hour or more, while a customer-initiated forced failover usually takes seconds.", "COSREL"),
    ("F167", "rule", "Overall RTO is set by the slowest component that must be recovered.", "HADR RTO and RPO"),
    ("F168", "condition", "Log backups taken every 30 minutes cannot meet a 15-minute RPO.", "HADR RTO and RPO"),
])

# --- High availability (HAV) --------------------------------------------------------------
_add("HAV", "VM availability", [
    ("F170", "condition", "Availability sets protect against failures inside one datacenter, while availability zones protect against the loss of a whole datacenter.", "HADR VM HADR features; VMAV"),
    ("F171", "number", "Two or more VMs in an availability set meet the 99.95% Azure SLA for virtual machines.", "VMAV availability options"),
    ("F172", "rule", "A VM cannot use an availability set and an availability zone together.", "HADR VM HADR features"),
    ("F173", "rule", "Each application tier gets its own availability set.", "HADR VM HADR features"),
    ("F174", "condition", "Neither availability sets nor zones protect against a failure inside the guest OS, which needs availability groups or failover cluster instances.", "HADR VM HADR features"),
    ("F175", "condition", "Virtual Machine Scale Sets cost nothing themselves and can spread instances across zones, a single zone or a region.", "VMAV availability options"),
])
_add("HAV", "SQL Server and Azure SQL availability", [
    ("F177", "condition", "SQL Server availability groups need no shared storage.", "HADR IaaS HADR"),
    ("F178", "condition", "A SQL Server failover cluster instance gives high availability but not disaster recovery, so log shipping or an availability group adds DR.", "HADR IaaS HADR"),
    ("F179", "condition", "Distributed availability groups need Enterprise edition and remove the single Windows Server failover cluster as a point of failure.", "HADR IaaS HADR"),
    ("F180", "condition", "Database-native disaster recovery generally gives a lower RPO for SQL Server than Azure Site Recovery.", "HADR IaaS HADR"),
    ("F181", "number", "Azure SQL Database zone redundancy typically recovers in under 30 seconds with an RPO of zero.", "SQLBC recovery comparison"),
    ("F182", "condition", "Azure SQL Database zone redundancy is not available in the Basic or Standard tiers.", "SQLHA redundancy by tier"),
    ("F183", "condition", "Zone redundancy costs nothing extra in the Business Critical and Premium tiers.", "SQLHA redundancy by tier"),
    ("F184", "condition", "Hyperscale zone redundancy needs at least one high availability replica and zone-redundant or geo-zone-redundant backup storage.", "SQLHA redundancy by tier"),
])
_add("HAV", "storage, Cosmos DB and global routing resilience", [
    ("F186", "condition", "ZRS keeps synchronous copies across three or more availability zones, while LRS keeps all copies in one datacenter.", "REDUN redundancy options"),
    ("F187", "condition", "Without the RA- prefix, a geo-redundant account's secondary region cannot be read until failover.", "REDUN redundancy options"),
    ("F188", "rule", "Microsoft recommends GZRS for disaster resilience: ZRS in the primary region plus a copy in a secondary region.", "REDUN redundancy options"),
    ("F189", "condition", "The Cosmos DB zone redundancy premium is waived for multi-region write accounts and autoscale collections.", "COSREL"),
    ("F190", "condition", "Cosmos DB multi-region writes replicate asynchronously, so a conflict resolution policy is needed.", "COSREL"),
    ("F191", "condition", "App Service, AKS, Functions and the other Azure compute platforms are regional, so a multi-region design needs a global router in front.", "COMPDT; LB"),
    ("F192", "condition", "Placing a regional load balancer in front of back ends in several regions makes that region a single point of failure.", "LB load-balancing options"),
    ("F193", "condition", "Applications on Azure PaaS databases need retry logic, because a node failover drops open connections.", "HADR PaaS HADR"),
])

# --- Compute (CMP) ------------------------------------------------------------------------
_add("CMP", "choosing a compute service", [
    ("F200", "condition", "AKS gives direct access to the Kubernetes API and control plane, while Azure Container Apps runs on Kubernetes without that access.", "COMPDT"),
    ("F201", "condition", "Azure Container Instances runs single containers or container groups without orchestration or autoscaling.", "COMPDT"),
    ("F202", "condition", "Azure Batch fits large-scale parallel and HPC jobs and can scale its pool to zero when a job ends.", "COMPDT; CMPMOD Batch"),
    ("F203", "rule", "Azure Batch works better with one job of many tasks than many small jobs, and a new pool per short job wastes run time.", "CMPMOD Batch"),
    ("F204", "condition", "Azure VMware Solution runs VMware workloads natively in Azure.", "COMPDT"),
    ("F205", "condition", "Memory optimized VM sizes fit relational database servers, large caches and in-memory analytics.", "CMPMOD Virtual Machines"),
    ("F206", "condition", "Compute optimized VM sizes fit batch processes, network appliances and medium-traffic web servers.", "CMPMOD Virtual Machines"),
])
_add("CMP", "Functions and Logic Apps hosting", [
    ("F209", "number", "The legacy Functions Consumption plan has a 5-minute default and 10-minute maximum timeout, while Flex Consumption, Premium and Dedicated default to 30 minutes with no maximum.", "FXSCALE; CMPMOD Functions"),
    ("F210", "condition", "The Flex Consumption plan adds virtual network integration and still scales to zero, which the legacy Consumption plan cannot match.", "FXSCALE"),
    ("F211", "condition", "The Functions Premium plan always keeps at least one warm instance, so it never scales to zero.", "FXSCALE"),
    ("F212", "rule", "Microsoft recommends the Flex Consumption plan for new serverless function apps, and Linux Consumption retires on 30 September 2028.", "FXSCALE"),
    ("F213", "rule", "Functions with different load profiles go in separate function apps, because scaling happens per function app.", "CMPMOD Functions"),
    ("F214", "condition", "Durable Functions keeps state, checkpoints and restarts for stateful workflows such as function chaining.", "CMPMOD Functions"),
    ("F215", "condition", "Logic Apps Standard is single-tenant with virtual network integration and many workflows per app, while Consumption is multitenant, pay per execution, one workflow per resource.", "CMPMOD Logic Apps"),
    ("F216", "condition", "Logic Apps is design-first with a large connector library but is not suited to real-time requirements or complex business rules.", "CMPMOD Logic Apps"),
])
_add("CMP", "App Service and AKS", [
    ("F218", "condition", "App Service deployment slots need the Standard tier or higher, and a swap warms instances to production scale.", "CMPMOD App Service"),
    ("F219", "condition", "The AKS Free tier has no SLA, the Standard tier adds an uptime SLA for production, and Premium adds 24-month long-term support.", "CMPMOD AKS"),
    ("F220", "condition", "In AKS, the horizontal pod autoscaler scales pods, while the cluster autoscaler adds nodes when pods cannot be scheduled.", "CMPMOD AKS"),
    ("F221", "condition", "Functions Dedicated plans run on App Service instances, so they avoid cold starts but do not scale to zero.", "FXSCALE"),
])

# --- Application architecture (APP) -------------------------------------------------------
_add("APP", "messaging and events", [
    ("F230", "condition", "Event Grid routes discrete events reactively and gives no ordering guarantee.", "MSG messaging comparison"),
    ("F231", "condition", "Event Hubs streams big data with ordering per partition, Kafka protocol support and replay, but has no dead-lettering or duplicate detection.", "MSG; APPMOD Event Hubs"),
    ("F232", "condition", "Service Bus gives FIFO through sessions, transactions, duplicate detection and dead-lettering for enterprise messaging.", "MSG messaging comparison"),
    ("F233", "condition", "Service Bus topics fit when several receivers must each get their own copy of every message.", "APPMOD messaging solution"),
    ("F234", "number", "Queue Storage fits a queue larger than 80 GB, while Service Bus queues fit messages larger than 64 KB.", "APPMOD messaging solution"),
    ("F235", "condition", "Service Bus PeekLock gives at-least-once processing, while ReceiveAndDelete gives at-most-once processing.", "APPMOD messaging solution"),
    ("F236", "number", "One Event Hubs Standard throughput unit allows 1 MB per second or 1,000 events per second of ingress and 2 MB per second of egress.", "APPMOD Event Hubs"),
    ("F237", "number", "Event Hubs Premium keeps events for 90 days and adds resource isolation, customer-managed keys and geo-replication.", "APPMOD Event Hubs"),
])
_add("APP", "caching, APIs and configuration", [
    ("F239", "rule", "Azure Cache for Redis has been closed to new customers since 1 April 2026 and retires on 1 October 2028, with Azure Managed Redis as its replacement.", "APPMOD caching solution"),
    ("F240", "condition", "The Flash Optimized tier of Azure Managed Redis uses NVMe flash to hold large datasets at lower cost.", "APPMOD caching solution"),
    ("F241", "condition", "The cache-aside pattern loads data into the cache only when it is needed, because most databases are too large to cache whole.", "APPMOD caching solution"),
    ("F242", "condition", "API Management v2 tiers provision in minutes, and Standard v2 and Premium v2 add network isolation for private back ends.", "APPMOD API integration"),
    ("F243", "condition", "API Management workspaces for federated teams are available only in the Premium v2 tier.", "APPMOD API integration"),
    ("F244", "condition", "Azure App Configuration snapshots are immutable point-in-time copies of settings used for rollback and audit.", "APPMOD configuration management"),
    ("F245", "condition", "Azure App Configuration feature flags change feature availability without redeploying the application.", "APPMOD configuration management"),
])
_add("APP", "deployment automation", [
    ("F247", "condition", "ARM template deployments are idempotent, and what-if previews the creations, changes and deletions before deployment.", "APPMOD automated deployment"),
    ("F248", "rule", "Azure Update Manager replaced Azure Automation Update Management for patching, which retired on 31 August 2024.", "APPMOD automated deployment"),
    ("F249", "rule", "Azure Automation State Configuration retires on 30 September 2027, and new work uses Azure Machine Configuration through Azure Policy.", "APPMOD automated deployment"),
])

# --- Migrations (MIG) ---------------------------------------------------------------------
_add("MIG", "migration strategy and assessment", [
    ("F250", "condition", "Rehost moves a workload as-is with no code changes, while refactor makes minimal changes so the app can use PaaS services.", "MIGMOD Azure migration framework"),
    ("F251", "condition", "Rearchitect changes app code for cloud scale, such as splitting a monolith into microservices.", "MIGMOD Azure migration framework"),
    ("F252", "condition", "The Azure Migrate appliance discovers servers agentlessly and collects performance data for performance-based VM sizing and cost estimates.", "MIGMOD assess workloads"),
    ("F253", "condition", "Azure Resource Mover moves existing Azure resources between regions, subscriptions and resource groups, not from on-premises into Azure.", "MIGMOD select a migration tool"),
])
_add("MIG", "database and data migration tools", [
    ("F255", "condition", "Azure Database Migration Service moves SQL Server to Azure SQL Database offline only, but to SQL Managed Instance or SQL Server on a VM online or offline.", "MIGMOD migrate databases"),
    ("F256", "condition", "An online database migration keeps data synchronized so cutover can happen at any time with minimal downtime.", "MIGMOD migrate databases"),
    ("F257", "number", "The 120 TB Azure Data Box configuration is suggested for transfers of 40 to 480 TB.", "MIGMOD migrate offline data"),
    ("F258", "condition", "Azure Import/Export ships your own disks and can export only from Blob Storage, not from Azure Files.", "MIGMOD migrate offline data"),
    ("F259", "condition", "Azure Storage Mover migrates SMB and NFS shares through an agent near the source and can catch up after a Data Box bulk copy.", "MIGMOD online storage migration"),
    ("F260", "condition", "App Service Migration Assistant moves .NET web apps from Windows servers to Azure App Service.", "MIGMOD select a migration tool"),
])

# --- Network solutions (NET) --------------------------------------------------------------
_add("NET", "application delivery", [
    ("F270", "condition", "Azure Front Door is the global choice for HTTP(S) apps that need caching, TLS offload, path routing and fast failover.", "LB load-balancing options"),
    ("F271", "condition", "Traffic Manager is DNS-based, so it handles non-HTTP(S) traffic but fails over more slowly because of DNS caching and TTL.", "LB load-balancing options"),
    ("F272", "condition", "Application Gateway is the regional layer 7 load balancer with WAF, TLS offload and path-based or multi-site routing.", "LB; NETMOD application delivery"),
    ("F273", "condition", "Azure Load Balancer is the regional layer 4 choice for any TCP or UDP traffic.", "LB; NETMOD application delivery"),
    ("F274", "rule", "A global web app that needs per-request processing in each region uses Front Door in front of Application Gateway.", "LB decision tree"),
    ("F275", "rule", "A global API uses Front Door in front of API Management.", "LB decision tree"),
    ("F276", "condition", "Front Door Private Link connections to private origins need the Premium tier.", "NETMOD application delivery"),
])
_add("NET", "hybrid connectivity", [
    ("F278", "condition", "A site-to-site VPN crosses the public internet encrypted with IPsec, while ExpressRoute uses a private circuit and is not encrypted by default.", "HYBNET; NETMOD on-premises connectivity"),
    ("F279", "number", "ExpressRoute Direct offers 10, 100 or 400 Gbps ports.", "HYBNET"),
    ("F280", "condition", "ExpressRoute traffic is encrypted with MACsec on ExpressRoute Direct or with IPsec over ExpressRoute.", "HYBNET"),
    ("F281", "condition", "A site-to-site VPN can coexist with ExpressRoute private peering as its backup path.", "HYBNET; NETMOD on-premises connectivity"),
    ("F282", "rule", "Hybrid connectivity that must survive a region outage needs a second gateway or circuit in the failover region.", "HYBNET"),
    ("F283", "condition", "Azure Virtual WAN replaces customer-managed hubs and gives fully meshed hubs with branch-to-branch connectivity.", "NETMOD on-premises connectivity"),
])
_add("NET", "virtual network topology and routing", [
    ("F285", "condition", "Virtual network peering is not transitive, so spoke-to-spoke traffic goes through a hub firewall or NVA with user-defined routes, or a direct spoke peering.", "HUB; NETMOD connectivity patterns"),
    ("F286", "rule", "For spokes to use the hub's VPN or ExpressRoute gateway, the hub allows gateway transit and each spoke uses remote gateways.", "HUB hub-spoke topology"),
    ("F287", "number", "Microsoft Learn advises no address space larger than /16 for one virtual network.", "NETMOD network architecture"),
    ("F288", "rule", "Since 31 March 2026, new virtual networks get no default outbound internet access, so NAT Gateway, Azure Firewall, a public IP or load balancer outbound rules must be set.", "NETMOD outbound connectivity"),
    ("F289", "sequence", "Azure picks a route by longest prefix match, and for the same prefix it prefers a user-defined route, then a BGP route, then a system route.", "NETMOD outbound connectivity"),
    ("F290", "condition", "Private Link exposes a single resource to a network without peering the networks.", "HUB hub-spoke topology"),
    ("F291", "condition", "Azure Firewall filters outbound HTTP(S) and MSSQL traffic by FQDN, which network security groups cannot do.", "NETMOD connectivity patterns"),
    ("F292", "condition", "Azure Bastion gives RDP and SSH to VMs that have no public IP address.", "HUB hub-spoke topology"),
])

FACTS, TOPICS = [], {}
for _seg, _rows in _ROWS.items():
    for _topic, _fid, _typ, _text, _tag in _rows:
        FACTS.append((_fid, _seg, _typ, _text, _tag))
        TOPICS[_fid] = _topic
