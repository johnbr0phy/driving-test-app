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
  replacement on the page: the exam is current.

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
  revoked unless a role recommendation says so.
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
  unmanaged instance groups.
- [CE-DISK] **Storage options / disks**, https://docs.cloud.google.com/compute/docs/disks, fetched
  2026-12-12. Regional disks replicate across two zones against zonal failure; Hyperdisk
  performance is independent of capacity while Persistent Disk performance rises with size; Local
  SSD is physically attached and its data is lost if the VM stops for any reason.
- [CE-SNAP] **About disk snapshots**, https://docs.cloud.google.com/compute/docs/disks/snapshots,
  fetched 2026-12-12. First snapshot full, later ones only new or changed data; deleting a snapshot
  moves still-needed data to the next one; standard snapshots stored in multi-region or regional
  Cloud Storage locations; a schedule attached to a disk cannot be deleted until detached; archive
  snapshots are cheaper for long-term retention, recover slower, and cannot come from schedules;
  instant snapshots exist only until the source disk is deleted; a machine image backs up a whole
  VM with all its disks; snapshots work on disks attached to running VMs.
