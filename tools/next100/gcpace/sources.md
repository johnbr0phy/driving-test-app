# Google Cloud Associate Cloud Engineer (gcpace) sources

Every question is original, written for Tigertest from Google Cloud's official exam guide and
Google Cloud's own product documentation. No Google sample questions, no prep-site questions, no
course quizzes and no exam dumps were used, reworded or not. Prep sites, forums and AI answers
confirm no fact.

## Outline

- [GUIDE] **Associate Cloud Engineer Certification exam guide**, Google Cloud,
  https://services.google.com/fh/files/misc/associate_cloud_engineer_exam_guide_english.pdf,
  fetched 2026-12-12 (the guide the certification page links as the standard exam guide). The PDF
  carries no version number or date; it is the version that names Agent Runtime on Gemini
  Enterprise Agent Platform (formerly Vertex AI Agent Engine), Gemini Cloud Assist, Gemini CLI,
  Google Antigravity, Application Design Center, Cloud Hub, Database Center, Managed Lustre and
  Cloud NGFW policies. Sections and weights: 1 Setting up a cloud solution environment ~20%
  (1.1 projects and accounts, 1.2 billing); 2 Planning and implementing a cloud solution ~30%
  (2.1 compute, 2.2 storage and data, 2.3 networking, 2.4 tooling); 3 Ensuring the successful
  operation of a cloud solution ~30% (3.1 compute, 3.2 storage and data, 3.3 networking,
  3.4 monitoring and logging); 4 Configuring access and security ~20% (4.1 IAM, 4.2 service
  accounts). Every bullet was read; the categories in spec.json map to these subsections.
  The guide has no case studies, so the bank has none.

## Format and status

- [CERT] **Associate Cloud Engineer certification page**, Google Cloud,
  https://cloud.google.com/certification/cloud-engineer (read as ?hl=ca copy of the same page),
  fetched 2026-12-12. Standard exam: 2 hours, 50 to 60 multiple choice and multiple select
  questions, registration 125 USD plus tax, English, Japanese, Spanish, Portuguese, online
  proctored or onsite at a test center, valid 3 years, no prerequisites, 6+ months hands-on
  experience recommended. Renewal: exam (1 hour, 20 questions) or Google Skills renewal path
  (not modelled). No passing score is published (pass or fail only). No notice of retirement or
  replacement on the page: the exam is current. Re-read 2026-12-12 in the second run (first
  search of the run): still no retirement or change notice; the page still links the same standard
  exam guide PDF and a renewal guide.

## Storage and data (sections 2.2 and 3.2)

- [GCS-CLASS] **Storage classes**, Cloud Storage docs,
  https://docs.cloud.google.com/storage/docs/storage-classes, fetched 2026-12-12. Minimum storage
  durations: Standard none, Nearline 30 days, Coldline 90 days, Archive 365 days; retrieval fees
  on Nearline, Coldline and Archive only; access guidance about once a month (Nearline), at most
  once a quarter (Coldline), less than once a year (Archive); default class is Standard when none
  is set; objects in one bucket can have different classes; changing a bucket's default class
  does not change existing objects; Archive data is available in milliseconds.
- [GCS-LIFE] **Object Lifecycle Management**, https://docs.cloud.google.com/storage/docs/lifecycle,
  fetched 2026-12-12. Actions Delete, SetStorageClass, AbortIncompleteMultipartUpload; conditions
  (age, createdBefore, numNewerVersions, isLive, daysSinceNoncurrentTime, matchesStorageClass and
  others); allowed SetStorageClass transitions go only to colder classes (Standard to Nearline,
  Coldline or Archive; Nearline to Coldline or Archive; Coldline to Archive); time in the old
  class counts toward the new class's minimum; config changes take up to 24 hours to take effect;
  actions are asynchronous; Delete takes precedence over SetStorageClass; with Object Versioning
  a Delete of the live version makes it noncurrent; Delete waits for object holds and retention.
- [GCS-PRICE] **Cloud Storage pricing, early deletion**, https://cloud.google.com/storage/pricing,
  fetched 2026-12-12 (no prices used). Deleting, replacing or moving an object before its minimum
  duration is charged as if stored for the minimum; a rewrite (such as changing an object's class
  by rewrite) is early deletion; lifecycle class changes and Autoclass buckets are exempt; with
  versioning the charge applies when the noncurrent version is deleted; Standard has no retrieval
  fee.
- [GCS-UBLA] **Uniform bucket-level access**,
  https://docs.cloud.google.com/storage/docs/uniform-bucket-level-access, fetched 2026-12-12.
  Turns off ACLs so only bucket-level IAM grants access; can be turned off only within 90
  consecutive days, then permanent; required for managed folders, IAM Conditions on the bucket,
  hierarchical namespace, and federated identities.
- [GCS-LOCK] **Retention policies and Bucket Lock**,
  https://docs.cloud.google.com/storage/docs/bucket-lock, fetched 2026-12-12. Objects can be
  deleted or replaced only once older than the retention period (403 retentionPolicyNotMet
  otherwise); locking is irreversible: the policy cannot be removed or shortened, only lengthened;
  a bucket with a locked policy cannot be deleted until every object has met the period;
  replacing an object restarts its age; works with Object Versioning.
- [GCS-AUTO] **Autoclass**, https://docs.cloud.google.com/storage/docs/autoclass, fetched
  2026-12-12. Objects not accessed for 30 days move to Nearline (default terminal class); with
  Archive as terminal class, 90 days to Coldline and 365 days to Archive; reading object data moves
  it back to Standard (metadata reads do not); objects under 128 KiB stay in Standard; no retrieval
  or early deletion fees beyond enablement charges; cannot be combined with lifecycle
  SetStorageClass rules or matchesStorageClass conditions.

- [SQL-HA] **About high availability**, Cloud SQL for MySQL docs,
  https://docs.cloud.google.com/sql/docs/mysql/high-availability, fetched 2026-12-12. An HA
  (regional) instance has a primary and a standby in two zones of one region; writes are
  synchronously replicated to both zones' disks before commit; the standby cannot serve reads;
  primary and standby share one static IP, so clients reconnect to the same address; failover
  starts after several missed one-second heartbeats (zone outage, hardware failure), can be started
  by hand, closes existing connections and leaves the instance unavailable for about 60 seconds;
  failback moves the primary back once the zone recovers; an HA instance costs twice a standalone
  one; HA covers zones, and region outages need the separate disaster recovery setup.

- [BQ-COST] **Estimate and control costs**, BigQuery docs,
  https://docs.cloud.google.com/bigquery/docs/best-practices-costs, fetched 2026-12-12. A query
  with the bq --dry_run flag returns the bytes it would process; on a non-clustered table a LIMIT
  clause does not change the data read, while on a clustered table it can reduce bytes scanned; a
  query whose estimated bytes exceed the maximum bytes billed setting fails without a charge; table
  preview shows data at no charge and without using quota; custom daily query quotas limit data
  processed per day; the pricing calculator estimates monthly cost. Whether a dry run is free is
  not stated on this page and was not used.

## IAM (section 4.1, also 1.1)

- [IAM-ROLES] **Roles overview**, https://docs.cloud.google.com/iam/docs/roles-overview, fetched
  2026-12-12. Three role types (basic, predefined, custom); Viewer read-only, Editor adds
  state-changing actions, Owner adds managing roles and permissions and setting up billing for a
  project; do not grant basic roles in production unless there is no alternative; Google updates
  predefined roles' permissions; custom roles are created in an organization or project, never a
  folder; you maintain custom roles yourself; not every permission can go in a custom role and a
  project-level custom role cannot hold organization- or folder-only permissions; launch stages are
  informational, DISABLED stops a role taking effect.
- [IAM-HIER] **Using resource hierarchy for access control**,
  https://docs.cloud.google.com/iam/docs/resource-hierarchy-access-control, fetched 2026-12-12.
  Resources inherit their parent's allow policies; the effective allow policy is the union of the
  resource's own policy and the inherited one; roles granted at a folder are inherited by its
  projects and subfolders; a project-level role applies to every VM regardless of per-VM policies.
- [IAM-ALLOW] **Understanding allow policies**, https://docs.cloud.google.com/iam/docs/allow-policies,
  fetched 2026-12-12. A role binding binds principals to one role, optionally with a condition;
  etag protects read-modify-write (mismatch fails the update; retry the whole cycle); changes are
  eventually consistent; deleted principals carry the deleted: prefix and a recreated principal
  with the same name does not get the old bindings; IAM Conditions need policy version 3 and the
  etag.
- [IAM-DENY] **Deny policies overview**, https://docs.cloud.google.com/iam/docs/deny-overview,
  fetched 2026-12-12. IAM checks deny policies before allow policies; a denied permission is blocked
  whatever roles are granted; deny policies are inherited down the hierarchy; attached to an
  organization, folder or project; exception principals are exempt.
- [RM-MOVE] **Move a project**, Google Cloud Resource Manager,
  https://docs.cloud.google.com/resource-manager/docs/moving-projects-folders, fetched 2026-12-12.
  IAM and organization policies attached directly to a project move with it; the project is also
  affected by the policies it inherits from its parents, so after a move it inherits from the new
  parent.

## Service accounts (section 4.2)

- [SA-OVR] **Service accounts overview**, https://docs.cloud.google.com/iam/docs/service-account-overview,
  fetched 2026-12-12. Default service accounts and service agents; the default Compute Engine and
  App Engine service accounts may get Editor when created, and Google recommends turning off that
  automatic grant; service account keys are a security risk and a more secure alternative should
  be chosen; a service account is both a principal and a resource with its own allow policy;
  Service Account User lets a user attach the account to resources; Service Account Token Creator
  lets a user impersonate it; disabled accounts can be re-enabled.
- [SA-TYPES] **Service account types**, https://docs.cloud.google.com/iam/docs/service-account-types,
  fetched 2026-12-12. Compute Engine default: project-number-compute@developer.gserviceaccount.com;
  App Engine default: project-id@appspot.gserviceaccount.com; user-managed:
  name@project-id.iam.gserviceaccount.com; the iam.automaticIamGrantsForDefaultServiceAccounts
  constraint is enforced by default for organizations created after May 3, 2024; service agents
  are created and managed by Google, are not listed in the project, and their roles should not be
  revoked unless a role recommendation says so. Re-read 2026-12-12 (#service-agents section, page
  last updated 2026-12-03) for GCPACE-IAM-029: a warning box says not to revoke the roles granted
  to service agents unless a role recommendation suggests it, since some Google Cloud services will
  no longer work; a custom organization policy can stop users revoking them; service agents are not
  created in your projects, so they are not shown with the project's service accounts.
- [IAM-REC] **Overview of role recommendations**, https://docs.cloud.google.com/iam/docs/recommender-overview,
  fetched 2026-12-12 (page last updated 2026-10-22), read to check GCPACE-IAM-029. The IAM
  recommender does make role recommendations for service agents, but only for basic roles (Owner,
  Editor or Viewer); it makes none for service agents with other roles. Supports F126; no new fact.
- [SA-SHORT] **Create short-lived credentials (direct)**,
  https://docs.cloud.google.com/iam/docs/create-short-lived-credentials-direct, fetched 2026-12-12.
  Types: OAuth 2.0 access tokens, OIDC ID tokens, self-signed JWTs, self-signed blobs; access token
  maximum lifetime 1 hour by default, up to 12 hours when the service account is listed in the
  constraints/iam.allowServiceAccountCredentialLifetimeExtension policy; caller needs Service
  Account Token Creator on the service account; IAM and Service Account Credentials APIs enabled;
  gcloud auth print-access-token --impersonate-service-account.
- [GKE-WI] **About Workload Identity Federation for GKE**,
  https://docs.cloud.google.com/kubernetes-engine/docs/concepts/workload-identity, fetched
  2026-12-12. Gives each application in the cluster its own identity through Kubernetes
  ServiceAccounts; fixed pool PROJECT_ID.svc.id.goog; the GKE metadata server on every node
  intercepts credential requests; recommended over keys and over the node's Compute Engine service
  account, which all workloads on the node share; IAM policies can name the Kubernetes
  ServiceAccount directly with principal:// identifiers.

- [SA-ATTACH] **Attach service accounts to resources**,
  https://docs.cloud.google.com/iam/docs/attach-service-accounts, fetched 2026-12-12 (top-up
  round). Attaching needs iam.serviceAccounts.actAs (Service Account User) on the service account;
  for a service account in another project, the iam.disableCrossProjectServiceAccountUsage boolean
  constraint must not be enforced on the project containing the service account; it is enforced by
  default and can be configured only at project level; most resources take their service account
  at creation, Compute Engine instances are the exception (F135, F136).
- [ORG-BASE] **Manage Google Cloud security baseline constraints**, Organization Policy docs,
  https://docs.cloud.google.com/organization-policy/manage-baseline-constraints, fetched
  2026-12-12 (top-up round). Organizations created on or after May 3, 2024 get baseline constraints
  enforced by default, among them iam.managed.disableServiceAccountKeyCreation,
  iam.managed.disableServiceAccountKeyUpload, iam.automaticIamGrantsForDefaultServiceAccounts,
  iam.allowedPolicyMemberDomains and storage.uniformBucketLevelAccess (F137). The page does not
  say whether existing keys are affected; not used.

## Compute Engine (sections 2.1 and 3.1)

- [CE-SPOT] **Spot VMs**, https://docs.cloud.google.com/compute/docs/instances/spot, fetched
  2026-12-12 (read from character 100000). Termination action STOP when set or not specified,
  DELETE optional; no minimum or maximum runtime unless you limit it; not covered by any SLA;
  cannot live migrate or automatically restart on host events; for fault-tolerant work such as
  batch or stateless applications; a MIG tries to recreate preempted Spot VMs from the template
  when resources are available. Preemption notice settings were not used (page now gives 0 or
  120 seconds, other pages differ).
- [CE-MIG] **Instance groups**, https://docs.cloud.google.com/compute/docs/instance-groups, fetched
  2026-12-12. Unmanaged groups have no autoscaling, autohealing, rolling updates or multi-zone
  support; MIG health checks recreate UNHEALTHY VMs while load balancer health checks only route
  traffic; zonal MIG one zone, regional MIG several zones in a region; a MIG must reference an
  existing instance template; stateful MIGs keep instance name, attached disks and metadata.
- [CE-TPL] **Instance templates**, https://docs.cloud.google.com/compute/docs/instance-templates,
  fetched 2026-12-12. Templates cannot be updated after creation (create a new one); regional
  templates are recommended and usable only in their region; global templates in any region.
- [CE-AS] **Autoscaling groups of VMs**, https://docs.cloud.google.com/compute/docs/autoscaler,
  fetched 2026-12-12. Signals: average CPU utilization, HTTP load balancing serving capacity,
  Cloud Monitoring metrics, and schedules; initialization period default 60 seconds (formerly
  cool-down); scale-in stabilization period default 10 minutes; autoscaling cannot be used with
  unmanaged instance groups. Re-read 2026-12-12: Understand autoscaler decisions,
  https://docs.cloud.google.com/compute/docs/autoscaler/understanding-autoscaler-decisions (stored
  copy dated 2026-11-26): when scaling in, the autoscaler sets the recommended size from peak load
  over the stabilization period, which can look like a delay; scale-in controls add a second limit
  and do not switch the stabilization off.
- [CE-DISK] **Storage options / disks**, https://docs.cloud.google.com/compute/docs/disks, fetched
  2026-12-12. Regional disks replicate across two zones against zonal failure; Hyperdisk
  performance is independent of capacity while Persistent Disk performance rises with size; Local
  SSD is physically attached. Local SSD on stop corrected 2026-12-12 (see CE-STOP): stopping from
  the guest OS discards Local SSD data unless it is backed up first; a stop from Google Cloud
  offers a choice to discard or preserve it, and preserving is a Preview option. The earlier line
  "lost if the VM stops for any reason" is outdated.
- [CE-STOP] **Stop or restart a Compute Engine instance**,
  https://docs.cloud.google.com/compute/docs/instances/stop-start-instance, fetched 2026-12-12
  (stored copy dated 2026-11-29). Stopping an instance from Google Cloud with Local SSD disks
  attached gives the choice to discard or preserve their data (preserve marked Preview); stopping
  from the guest OS discards Local SSD data unless it is first backed up to durable storage. Also
  re-read 2026-12-12: About Local SSD disks,
  https://docs.cloud.google.com/compute/docs/disks/local-ssd (its warning says data may be lost if
  the instance stops; the persistence section did not load).
- [CE-SNAP] **About disk snapshots**, https://docs.cloud.google.com/compute/docs/disks/snapshots,
  fetched 2026-12-12. First snapshot full, later ones only new or changed data; deleting a snapshot
  moves still-needed data to the next one; standard snapshots stored in multi-region or regional
  Cloud Storage locations; a schedule attached to a disk cannot be deleted until detached; archive
  snapshots are cheaper for long-term retention, recover slower, and cannot come from schedules;
  instant snapshots exist only until the source disk is deleted; a machine image backs up a whole
  VM with all its disks; snapshots work on disks attached to running VMs.

## Billing (section 1.2)

- [BILL-BUDGET] **Create, edit, or delete budgets and budget alerts**, Cloud Billing docs,
  https://docs.cloud.google.com/billing/docs/how-to/budgets, fetched 2026-12-12. An alerts-only
  budget does not cap usage or spending; spend cap budgets, where supported, pause the named
  services until the cap is lifted by hand; default threshold rules at 50%, 90% and 100% of the
  amount on actual spend; actual thresholds fire on cumulative cost, forecasted thresholds on
  projected cost by the end of the period, and custom-range budgets cannot fire forecasted alerts;
  default email recipients are Billing Account Administrators and Billing Account Users, and for a
  single-project budget Project Owners can be added; scope can be the billing account or chosen
  projects, folders, organizations, services or one label; budget types: specified amount, or last
  period's spend (recurring periods only); credits included by default; Pub/Sub programmatic
  notifications go out several times a day; creating a billing-account budget needs Billing Account
  Costs Manager or Billing Account Administrator; first notification can take several hours;
  periods start at midnight Pacific Time. Quota (50,000 budgets) not used.
- [BILL-ACCESS] **Overview of Cloud Billing access control and permissions**,
  https://docs.cloud.google.com/billing/docs/how-to/billing-access, fetched 2026-12-12. Billing
  Account Administrator manages payment, exports, costs, links and other users' roles but cannot
  create billing accounts; Billing Account User only lets a user link projects to the account
  (with a project-side role) and can be granted broadly; Billing Account Viewer and Costs Manager
  cannot link or unlink projects; Costs Manager manages budgets and exports cost data but not
  pricing data; Billing Account Creator creates self-serve billing accounts and is granted at the
  organization; the creator of a billing account becomes its administrator; Project Billing Manager
  links and unlinks a project with no rights over its resources; linking needs Project Billing
  Manager (or Owner, a superset) on the project plus Billing Account User on the account; billing
  accounts are not IAM parents of projects.
- [BILL-EXPORT] **Export Cloud Billing data to BigQuery**,
  https://docs.cloud.google.com/billing/docs/how-to/export-data-bigquery, fetched 2026-12-12.
  Export types standard usage cost, detailed usage cost (adds resource-level cost such as one VM)
  and pricing; with a US or EU multi-region dataset the first enablement of usage cost export
  backfills from the start of the previous month, a regional dataset gets no backfill, pricing data has no backfill;
  re-enabling or changing the destination does not backfill; dataset location cannot be changed;
  data exports throughout the day.

## Resource hierarchy, projects and organization policies (section 1.1)

- [ORGPOL] **Organization Policy overview**,
  https://docs.cloud.google.com/resource-manager/docs/organization-policy/overview, fetched
  2026-12-12. IAM controls who can act; Organization Policy controls what configurations are
  allowed; descendants inherit a policy by default and a child can override it; legacy managed
  (list or boolean) constraints are merged by hierarchy evaluation, managed constraints are not
  merged; new policies are usually not retroactive (existing non-compliant resources must be fixed
  by hand); a dry-run policy logs violations without denying; tags can make a constraint conditional;
  examples gcp.resourceLocations (in:us-locations), iam.disableServiceAccountCreation,
  compute.vmExternalIpAccess (allowed list of VMs).
- [RM-HIER] **Resource hierarchy**,
  https://docs.cloud.google.com/resource-manager/docs/cloud-platform-resource-hierarchy, fetched
  2026-12-12. Every resource but the top one has exactly one parent; organization is the root,
  folders optional and nestable; one organization per Workspace or Cloud Identity account; a new
  organization's allow policy grants Project Creator and Billing Account Creator to the whole
  domain; the super admin's main job is to assign Organization Administrator; projects with no
  parent only for free trial or free tier users; project ID chosen by user, project number
  assigned and read-only, display name mutable; billing accounts are not IAM parents.
- [RM-PROJ] **Create a project**,
  https://docs.cloud.google.com/resource-manager/docs/creating-managing-projects, fetched
  2026-12-12. Project ID 6 to 30 characters, lowercase letters, digits and hyphens, starts with a
  letter, cannot end with a hyphen, permanent after creation, never reusable (deleted projects
  included); project name 4 to 30 characters, changeable, not unique; creation needs
  resourcemanager.projects.create (Project Creator); project quota, soft-deleted projects count
  against it and are fully deleted after 30 days; gcloud projects create with --organization or
  --folder.

## GKE (sections 2.1 and 3.1)

- [GKE-MODE] **About GKE modes of operation**,
  https://docs.cloud.google.com/kubernetes-engine/docs/concepts/choose-cluster-mode, fetched
  2026-12-12. Autopilot (recommended for most workloads) has GKE manage nodes and scaling;
  Standard gives you node pools, node settings and scaling; Autopilot prevents privileged Pods,
  Standard allows privileged mode; Autopilot clusters run only Autopilot workloads, Standard
  clusters can run Autopilot-mode workloads through a compute class.
- [GKE-CMP] **Compare features in Autopilot and Standard clusters**,
  https://docs.cloud.google.com/kubernetes-engine/docs/resources/autopilot-standard-feature-comparison,
  fetched 2026-12-12. Autopilot clusters are regional, Standard regional or zonal; in Standard you
  pay for node capacity whether Pods use it or not; Autopilot's pre-configured features (node
  auto-upgrade, auto-repair, Workload Identity Federation, Shielded GKE Nodes, Secure Boot) cannot
  be changed or disabled; Workload Identity Federation is optional and off by default in Standard;
  Standard needs manual node provisioning by default, cluster autoscaler and node auto-provisioning
  optional; Autopilot scales node count and size from the Pods; both default to the Regular
  release channel; max Pods per node Autopilot 256, Standard 110 default and 512 maximum (not used:
  limits change).

## Cloud Run (sections 2.1 and 3.1)

- [RUN-TRAFFIC] **Rollbacks, gradual rollouts, and traffic migration**,
  https://docs.cloud.google.com/run/docs/rollouts-rollbacks-traffic-migration, fetched 2026-12-12.
  gcloud run deploy --no-traffic deploys a revision that serves no traffic (the start of a gradual
  rollout); rollback with gcloud run services update-traffic --to-revisions REVISION=100, which
  changes routing at once without rerunning deployment health checks; splits by
  REVISION=PERCENT pairs, which add up to 100 (stated for YAML); once traffic is split, later
  deployments keep the split until all traffic is sent to the latest revision (--to-latest); a
  revision tag gives a dedicated URL to test a revision without serving it traffic (--tag), and
  --to-tags moves traffic to it.
- [RUN-SCALE] **About instance autoscaling in Cloud Run services**,
  https://docs.cloud.google.com/run/docs/about-instance-autoscaling, fetched 2026-12-12. Services
  scale to zero when idle; scaling uses CPU utilization and request concurrency with a default
  target of 60%; idle instances may be kept up to 15 minutes to cut cold starts; minimum instances
  reduce cold starts but cost money even with no requests; maximum instances limit cost and avoid
  overloading backing services; with instance-based billing, scaling from zero is triggered only by
  a request. Default concurrency and maximum instance numbers are not on this page and were not
  used.

## Networking (sections 2.3 and 3.3)

- [FW] **VPC firewall rules**, Cloud NGFW docs, https://docs.cloud.google.com/firewall/docs/firewalls,
  fetched 2026-12-12. Implied deny ingress and implied allow egress for unmatched traffic; default
  network rules at priority 65534: default-allow-internal (10.128.0.0/9, all TCP, UDP, ICMP),
  default-allow-ssh (tcp:22 from 0.0.0.0/0), default-allow-rdp (tcp:3389), default-allow-icmp;
  priority 0 to 65535, default 1000, lowest number wins; at equal priority deny beats allow;
  stateful: return traffic of an allowed connection is allowed and cannot be denied; a rule is
  ingress or egress, tied to one VPC network, not shared with peered or VPN-connected networks;
  targets default to all instances, can be network tags or service accounts, never both in one
  rule; omitted ingress source means 0.0.0.0/0 (IPv4 only); egress to TCP 25 on external addresses
  is blocked; firewall rules do not apply to metadata server traffic (169.254.169.254); rule
  logging records matching connections and can cost money; a rule can be disabled without deleting
  it; source ports not supported; a bare number is a protocol number, not a port.
- [VPC] **VPC networks**, https://docs.cloud.google.com/vpc/docs/vpc, fetched 2026-12-12.
  Networks, routes and firewall rules are global, subnets regional; auto mode makes one subnet per
  region inside 10.128.0.0/9, custom mode makes none; auto to custom conversion is one-way; each
  new project gets an auto mode default network (an organization policy can turn it off); custom
  mode is recommended for production; four unusable addresses in every primary IPv4 subnet range;
  subnet routes let instances reach each other by internal IP but ingress still needs allow rules
  in custom networks; a subnet serves every zone in its region.

- [PEER] **VPC Network Peering**, https://docs.cloud.google.com/vpc/docs/vpc-peering (linked from
  the VPC networks page), fetched 2026-12-12. Peering is not transitive (A peered with B and C does
  not connect B and C); no subnet range may match, contain or fit within a range in the peered
  network; firewall rules and policies are not exchanged; networks in different projects and
  organizations can peer; subnet routes are always exchanged, static and dynamic routes only when
  export and import are set; same latency and throughput as within one network; regular network
  pricing; peered networks stay administratively separate.
- [SVPC] **Shared VPC**, https://docs.cloud.google.com/vpc/docs/shared-vpc (linked from the VPC
  networks page), fetched 2026-12-12. A host project holds Shared VPC networks and attached service
  projects use its subnets; a project cannot be host and service at once; a service project
  attaches to only one host project; Shared VPC Admins hold Compute Shared VPC Admin and Project IAM
  Admin, granted at the organization or folders; Network User can be granted on the whole host
  project (all current and future subnets) or on single subnets; Network Admins control network
  resources except firewall rules and SSL certificates, which Security Admins manage; host and
  service projects must be in the same organization; resources are billed to the service project
  where they are, and egress to the project holding the instance.

- [PGA] **Private Google Access**, https://docs.cloud.google.com/vpc/docs/private-google-access
  (linked from the VPC networks page), fetched 2026-12-12. Lets VMs with only internal IP addresses
  reach Google APIs and services; enabled subnet by subnet; no effect on VMs with external IP
  addresses; not general internet access.
- [NAT] **Cloud NAT overview**, https://docs.cloud.google.com/nat/docs/overview (linked from the
  Cloud NAT docs index on the VPC page), fetched 2026-12-12. Public NAT lets resources without
  external IPv4 addresses reach the internet; no unsolicited inbound connections, only responses;
  the gateway is regional, created in the region of the subnets that need it and configured on a
  Cloud Router; software-defined, not proxy VMs or appliances; serves only the subnets named in
  its configuration; Private NAT translates between private networks.

Fetch limit: the hourly web fetch limit ran out after the VPC page; work resumed after the hour.

## Logging and audit logs (section 3.4)

- [LOG-ROUTE] **Route log entries**, Cloud Logging docs,
  https://docs.cloud.google.com/logging/docs/routing/overview, fetched 2026-12-12. Every project,
  billing account, folder and organization has a _Required and a _Default sink; _Required routes
  Admin Activity, System Event and Access Transparency audit logs and cannot be modified or deleted;
  _Default routes everything else and can be modified or disabled; sink destinations: a log bucket,
  a BigQuery dataset, a Cloud Storage bucket, a Pub/Sub topic or another project (third-party tools
  such as Splunk receive through Pub/Sub); one inclusion filter and any number of exclusion filters
  per sink; exclusion filters do not reduce entries.write quota; sinks cannot route entries
  retroactively (copy-logs for existing entries); Cloud Storage sinks are processed hourly and may
  take hours to start; aggregated sinks at an organization or folder. Intercepting sinks corrected
  2026-12-12 (the earlier "override lower routing" was too wide): an intercepting aggregated sink
  affects only entries that match its inclusion filter and no exclusion filter; it keeps those
  entries from sinks in child resources except the _Required sink, and each entry still reaches the
  _Required sink of the resource where it originated; entries that do not match are routed by the
  originating project's own sinks; a non-intercepting sink does not change routing to other sinks.
  Source for the correction: **Aggregated sinks overview**,
  https://docs.cloud.google.com/logging/docs/export/aggregated_sinks_overview, fetched 2026-12-12
  (stored copy dated 2026-12-10).
- [LOG-STORE] **Store log entries**, https://docs.cloud.google.com/logging/docs/store-log-entries,
  fetched 2026-12-12. _Required retains 400 days, not changeable; _Default retains 30 days unless
  custom retention is set; system-created buckets cannot be deleted; a bucket's location and key
  management cannot change after creation; locking a bucket is irreversible and a locked bucket
  cannot be deleted; Log Analytics upgrade enables SQL queries; Logs Viewer sees _Required and the
  _Default view, Private Logs Viewer also sees Data Access audit logs; Data Access logs are stored
  in _Default and left out of its default view.
- [AUDIT] **Cloud Audit Logs overview**, https://docs.cloud.google.com/logging/docs/audit, fetched
  2026-12-12. Admin Activity logs record configuration and metadata changes (creating VMs, changing
  IAM), are always written and cannot be configured, excluded or disabled; Data Access logs record
  reads of configuration or metadata and reads or writes of user data and are off by default except
  for BigQuery; System Event logs record changes made by Google systems (such as MIG autoscaling)
  and are always written; Policy Denied logs record access denied by a security policy, are on by
  default, charged for storage, cannot be disabled but can be excluded; Logs Viewer reads Admin
  Activity, System Event and Policy Denied logs, Data Access needs Private Logs Viewer.
- [OPSAGENT] **Ops Agent overview**,
  https://docs.cloud.google.com/stackdriver/docs/solutions/agents/ops-agent, fetched 2026-12-12.
  The Ops Agent is the primary agent for Compute Engine telemetry: logs (Fluent Bit) and metrics
  and traces (OpenTelemetry Collector) in one process; system metrics and syslog or Windows Event
  Log need no configuration; collects Prometheus and OTLP metrics; curated third-party integrations
  (Apache, MySQL, nginx and others); fleet installs by agent policies; not supported on Amazon EC2
  or on-premises machines.
- [VM-OBS] **Observe and monitor VMs**, Compute Engine docs,
  https://docs.cloud.google.com/compute/docs/instances/observe-monitor-vms, fetched 2026-12-12.
  CPU utilization and network traffic are available from VM creation without an agent; memory and
  disk space utilization need the Ops Agent (the page is inconsistent on process data, so process
  metrics are left out); VM Observability tab, default one-hour timeframe; alerting policies on CPU.
- [PROC] **Monitor processes on VMs**, Cloud Monitoring docs,
  https://docs.cloud.google.com/monitoring/agent/process-metrics, fetched 2026-12-12 (page last
  updated 2026-09-18). The Ops Agent and the legacy Monitoring agent collect process metrics by
  default on Compute Engine VMs; the page does not say whether any process data shows without an
  agent. Process metrics stay out of the bank; the "Process count" distractor in the no-agent
  metric item was replaced with an Apache metric (OPSAGENT: third-party integrations).

## Not used, not confirmed, left out

- Not used: the other exam guide PDFs that the first search returned (a "v4.0" and a "063026"
  file name). The certification page links only the standard guide named above, so that guide is
  the outline. No Google sample questions, renewal guide content or prep-site material was used.
- Fix round 2026-12-12: 4 searches (Local SSD stop, aggregated sinks, autoscaler
  stabilization, process metrics); pages read are recorded above beside the facts they changed.
- Searches: 10 of 10 used (certification page, budgets, organization policy, firewall rules,
  log routing, Ops Agent, GKE modes, Cloud Run traffic, Cloud SQL HA, BigQuery costs). The hourly
  web fetch limit stopped reading once, at 17:35 UTC; reading resumed after 18:00 UTC.
- Outline tasks with no source read in this run, so no facts and no questions on them: 1.1 Cloud
  Identity users and groups, quotas and enabling APIs, asset inventory, Workforce Identity
  Federation; 2.1 OS Login, VM Manager, custom machine types, GPU and TPU choice, event-driven
  serverless (Eventarc, Cloud Run functions); 2.2 Spanner, Firestore, Bigtable, AlloyDB, data
  loading tools; 2.3 load balancer types, network service tiers, Cloud VPN and Interconnect;
  2.4 Infrastructure Manager, Terraform and the Gemini planning tools; 3.1 kubectl workloads and
  Pod autoscaling, notebooks and developer environments; 3.2 database fleet management (Database
  Center), customer-managed encryption keys, backup and restore beyond snapshots; 3.3 subnet range
  expansion, static IP reservation, custom routes, Cloud DNS; 3.4 alerting policies and custom
  metrics, VPC flow logs, Managed Service for Prometheus, Gemini Cloud Assist, Active Assist,
  Personalized Service Health; 4.2 Workload Identity Federation for workloads outside Google Cloud.
  The spec's categories still follow the outline; questions cover only the facts above.
- Facts read but left out on purpose: prices, fees and quotas (50,000 budgets per billing
  account, project quota sizes, Pods per node, Cloud Run default maximum instances and concurrency);
  the Spot VM preemption notice period (pages differ); process metrics without the Ops Agent (the
  page contradicts itself); whether a BigQuery dry run is free (not stated on the page read);
  the 30-day project deletion window beyond what the project page states.
- Product names checked 2026-12-12; Google renames products often (the guide itself names Agent
  Runtime, formerly Vertex AI Agent Engine). Recheck names before writing questions.

## Question review, 2026-12-21

Rechecked the following items against the primary sources listed below.

https://raw.githubusercontent.com/googleapis/googleapis/master/google/cloud/compute/v1/compute.proto

https://developers.google.com/resources/api-libraries/documentation/compute/v1/python/latest/compute_v1.regionInstanceGroupManagers.html

https://developers.google.com/resources/api-libraries/documentation/container/v1/python/latest/container_v1.projects.locations.clusters.nodePools.html

https://raw.githubusercontent.com/googleapis/googleapis/master/google/container/v1/cluster_service.proto

https://raw.githubusercontent.com/googleapis/googleapis/master/google/storage/v2/storage.proto

https://developers.google.com/resources/api-libraries/documentation/iam/v1/python/latest/iam_v1.projects.serviceAccounts.html

https://raw.githubusercontent.com/googleapis/googleapis/master/google/iam/credentials/v1/common.proto

https://raw.githubusercontent.com/googleapis/googleapis/master/google/logging/v2/logging_config.proto

https://raw.githubusercontent.com/googleapis/googleapis/master/google/iam/v1/policy.proto

https://raw.githubusercontent.com/googleapis/googleapis/master/google/cloud/audit/audit_log.proto

https://raw.githubusercontent.com/googleapis/googleapis/master/google/cloud/billing/budgets/v1/budget_model.proto

https://raw.githubusercontent.com/google/skills/main/skills/cloud/google-cloud-recipe-foundation-builder/references/admin-iam.md

https://developers.google.com/earth-engine/guides/access_control

- Google Cloud public API definitions, read 2026-12-21. https://raw.githubusercontent.com/googleapis/googleapis/master/google/cloud/compute/v1/compute.proto
  GCPACE-CMP-015, GCPACE-CMP-016, GCPACE-IAM-020

- Google API Client Library for Python, read 2026-12-21. https://developers.google.com/resources/api-libraries/documentation/compute/v1/python/latest/compute_v1.regionInstanceGroupManagers.html
  GCPACE-CMP-008

- Google API Client Library for Python, read 2026-12-21. https://developers.google.com/resources/api-libraries/documentation/container/v1/python/latest/container_v1.projects.locations.clusters.nodePools.html
  GCPACE-CMP-032

- Google Cloud public API definitions, read 2026-12-21. https://raw.githubusercontent.com/googleapis/googleapis/master/google/container/v1/cluster_service.proto
  GCPACE-CMP-032

- Google Cloud public API definitions, read 2026-12-21. https://raw.githubusercontent.com/googleapis/googleapis/master/google/storage/v2/storage.proto
  GCPACE-DAT-017

- Google API Client Library for Python, read 2026-12-21. https://developers.google.com/resources/api-libraries/documentation/iam/v1/python/latest/iam_v1.projects.serviceAccounts.html
  GCPACE-IAM-028

- Google Cloud public API definitions, read 2026-12-21. https://raw.githubusercontent.com/googleapis/googleapis/master/google/iam/credentials/v1/common.proto
  GCPACE-IAM-031

- Google Cloud public API definitions, read 2026-12-21. https://raw.githubusercontent.com/googleapis/googleapis/master/google/logging/v2/logging_config.proto
  GCPACE-OPS-008

- Google Cloud public API definitions, read 2026-12-21. https://raw.githubusercontent.com/googleapis/googleapis/master/google/iam/v1/policy.proto
  GCPACE-OPS-021

- Google Cloud public API definitions, read 2026-12-21. https://raw.githubusercontent.com/googleapis/googleapis/master/google/cloud/audit/audit_log.proto
  GCPACE-OPS-021

- Google Cloud public API definitions, read 2026-12-21. https://raw.githubusercontent.com/googleapis/googleapis/master/google/cloud/billing/budgets/v1/budget_model.proto
  GCPACE-SET-019

- Google Cloud foundation builder, IAM reference, read 2026-12-21. https://raw.githubusercontent.com/google/skills/main/skills/cloud/google-cloud-recipe-foundation-builder/references/admin-iam.md
  GCPACE-SET-036

- Google Earth Engine, controlling access, read 2026-12-21. https://developers.google.com/earth-engine/guides/access_control
  GCPACE-SET-039
