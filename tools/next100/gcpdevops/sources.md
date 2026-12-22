# Google Cloud Professional Cloud DevOps Engineer (gcpdevops) sources

Every question is original, written for Tigertest from Google Cloud's official exam guide, Google
Cloud's own product documentation and Google's published SRE books. No Google sample questions,
no prep-site questions, no course quizzes and no exam dumps were used, reworded or not. Prep
sites, forums and AI answers confirm no fact.

## Outline

- [GUIDE] **Professional Cloud DevOps Engineer exam guide** (the version headed "This exam guide
  will be live on November 23", file name dated 11/23/26, so in force since 2026-11-23), Google
  Cloud,
  https://services.google.com/fh/files/misc/112326_professional_cloud_devops_engineer_exam_guide_english.pdf,
  fetched 2026-12-21. Sections and weights: 1 Establishing and bootstrapping foundational
  infrastructure and organizational governance ~18% (1.1 resource hierarchy, shared networking,
  IAM, service accounts; 1.2 infrastructure as code; 1.3 CI/CD architecture; 1.4 runtime
  environments, fleets, patching; 1.5 development environments); 2 Building, implementing and
  maintaining CI/CD pipelines ~30% (2.1 building pipelines; 2.2 auditing and deployment
  strategies; 2.3 configuration and secrets; 2.4 securing the pipeline); 3 Applying site
  reliability engineering practices ~18% (3.1 SLIs, SLOs, error budgets; 3.2 service lifecycle,
  capacity, autoscaling; 3.3 mitigating incidents); 4 Implementing observability practices and
  troubleshooting issues ~22% (4.1 telemetry; 4.2 logs and traces; 4.3 metrics, dashboards,
  alerts; 4.4 troubleshooting); 5 Optimizing performance and cost ~12% (5.1 performance and
  utilization; 5.2 FinOps). Every bullet was read. The guide has no case studies.

## Format and status

- [CERT] **Professional Cloud DevOps Engineer certification page**, Google Cloud,
  https://cloud.google.com/learn/certification/cloud-devops-engineer, fetched 2026-12-21 (first
  search of the run). Two hours, 50 to 60 multiple choice and multiple select questions, English
  and Japanese, online proctored or onsite at a test center, no prerequisites, recommended 3+
  years of industry experience including 1+ years designing and managing production systems on
  Google Cloud. No passing score is published (pass or fail only). No notice of retirement or
  replacement: the exam is current, and the page links the exam guide above. The fee is on the
  page but is not used in questions.

## Section 1: organization, networking, infrastructure as code, environments

- [ORGPOL-EVAL] **Hierarchy evaluation**, Organization Policy docs,
  https://docs.cloud.google.com/organization-policy/hierarchy-evaluation, fetched 2026-12-21. Deny
  wins when list rules merge; boolean rules do not merge; RestoreDefault; inheritFromParent.
- [ORGPOL] **Organization Policy overview**, https://docs.cloud.google.com/organization-policy/overview,
  fetched 2026-12-21. Not retroactive; dry-run mode logs but does not deny; tags for conditional
  enforcement; descendants inherit by default.
- [RM-HIER] **About resource hierarchy**, Resource Manager docs,
  https://docs.cloud.google.com/resource-manager/docs/cloud-platform-resource-hierarchy, fetched
  2026-12-21. One parent per resource; folders need an organization resource.
- [SVPC] **Shared VPC**, VPC docs, https://docs.cloud.google.com/vpc/docs/shared-vpc, fetched
  2026-12-21. Same organization; one host per service project; not host and service at once;
  subnet-level grants; existing instances cannot be moved onto a shared network; Network Admin and
  Security Admin split.
- [SA-KEYS] **Best practices for managing service account keys**, IAM docs,
  https://docs.cloud.google.com/iam/docs/best-practices-for-managing-service-account-keys, fetched
  2026-12-21. Keys not kept in Secret Manager; organization policy constraints against key
  creation; expiry only for temporary access; upload the public key; no Editor role where keys
  can be created.
- [INFRAMGR] **Infrastructure Manager overview**,
  https://docs.cloud.google.com/infrastructure-manager/docs/overview, fetched 2026-12-21. Runs
  Terraform in a Cloud Build job that is then discarded; not an application deployment tool.
- [GKE-CHAN] **About release channels**, GKE docs,
  https://docs.cloud.google.com/kubernetes-engine/docs/concepts/release-channels, fetched
  2026-12-21. Extended channel up to 24 months on a minor version; Autopilot always in a channel.
- [GKE-MAINT] **Maintenance windows and exclusions**, GKE docs,
  https://docs.cloud.google.com/kubernetes-engine/docs/concepts/maintenance-windows-and-exclusions,
  fetched 2026-12-21. Exclusion scopes need a release channel; emergency upgrades ignore windows;
  exclusions do not recur; no node pool exclusions on Autopilot.

## Section 3: site reliability engineering

- [SRE-SLO] **Site Reliability Engineering (Google, O'Reilly 2016), chapter 4, Service Level
  Objectives**, https://sre.google/sre-book/service-level-objectives/, fetched 2026-12-21. SLI, SLO
  and SLA roles; do not set targets from current performance; over-reliance when a service beats
  its SLO; distributions over averages.
- [SRE-RISK] **Site Reliability Engineering, chapter 3, Embracing Risk**,
  https://sre.google/sre-book/embracing-risk/, fetched 2026-12-21. Request success rate as
  availability; who sets and who measures the SLO; what spends the error budget; cost of a nine.
- [SRE-WB-SLO] **The Site Reliability Workbook (Google, O'Reilly 2018), chapter 2, Implementing
  SLOs**, https://sre.google/workbook/implementing-slos/, fetched 2026-12-21. Where to measure an
  SLI; four-week rolling window; a 100% SLO leaves only reactive work.
- [SRE-WB-ALERT] **The Site Reliability Workbook, chapter 5, Alerting on SLOs**,
  https://sre.google/workbook/alerting-on-slos/, fetched 2026-12-21. Precision, recall, burn rate,
  duration clauses, multiwindow multi-burn-rate alerts and the 1/12 short window.

## Section 1, continued: infrastructure as code, fleets, development environments, CI/CD architecture

- [KCC] **Config Connector overview**, Google Cloud docs,
  https://docs.cloud.google.com/config-connector/docs/overview, fetched 2026-12-21.
  Kubernetes add-on for Google Cloud resources; reconciles with its own IAM service account, so control who can create its objects.
- [FLEET] **Fleet concepts (how fleets work)**, Google Cloud docs,
  https://docs.cloud.google.com/kubernetes-engine/fleet-management/docs/fleet-concepts, fetched 2026-12-21.
  One fleet per host project; one fleet per cluster; namespace sameness; untrusted clusters in their own fleet.
- [WKS] **Cloud Workstations architecture**, Google Cloud docs,
  https://docs.cloud.google.com/workstations/docs/architecture, fetched 2026-12-21.
  Persistent disk mounted at /home; idle timeout reset by network requests; a cluster per region.
- [CB-POOL] **Private pools overview, Cloud Build**, Google Cloud docs,
  https://docs.cloud.google.com/build/docs/private-pools/private-pools-overview, fetched 2026-12-21.
  Default pool against private pool feature table; service producer network.
- [AR-REMOTE] **Create remote repositories, Artifact Registry**, Google Cloud docs,
  https://docs.cloud.google.com/artifact-registry/docs/repositories/remote-repo, fetched 2026-12-21.
  Cached copies; custom upstream URL fixed after creation; standard-mode upstreams; upstream access inside VPC Service Controls.
- [CD-EXEC] **Cloud Deploy execution environment**, Google Cloud docs,
  https://docs.cloud.google.com/deploy/docs/execution-environment, fetched 2026-12-21.
  Default execution service account, clouddeploy.jobRunner, private clusters inside a VPC Service Controls perimeter.

## Section 2: CI/CD pipelines, secrets and supply chain security

- [CB-TRIG] **Create and manage build triggers**, Google Cloud docs,
  https://docs.cloud.google.com/build/docs/automating-builds/create-manage-triggers, fetched 2026-12-21.
  Trigger service account overrides the build config; region must match the private pool; included and ignored files; skip ci; single-commit checkout.
- [CB-USERSA] **Run builds with a user-managed service account**, Google Cloud docs,
  https://docs.cloud.google.com/build/docs/securing-builds/configure-user-specified-service-accounts, fetched 2026-12-21.
  Logs cannot go to a Google-owned log bucket.
- [CB-SECRET] **Use secrets from Secret Manager, Cloud Build**, Google Cloud docs,
  https://docs.cloud.google.com/build/docs/securing-builds/use-secrets, fetched 2026-12-21.
  bash entrypoint for secrets in args; trigger users inherit the build service account's secret access.
- [CB-APPROVE] **Gate builds on approval**, Google Cloud docs,
  https://docs.cloud.google.com/build/docs/securing-builds/gate-builds-on-approval, fetched 2026-12-21.
  Pending builds and the Cloud Build Approver role.
- [CB-SUBS] **Substitute variable values**, Google Cloud docs,
  https://docs.cloud.google.com/build/docs/configuring-builds/substitute-variable-values, fetched 2026-12-21.
  Underscore rule, SHORT_SHA, ALLOW_LOOSE on manual and triggered builds.
- [CB-PROV] **Generate and validate build provenance**, Google Cloud docs,
  https://docs.cloud.google.com/build/docs/securing-builds/generate-validate-build-provenance, fetched 2026-12-21.
  No provenance for an explicit docker push or for artifacts outside Artifact Registry; attachments and cleanup policies.
- [BINAUTHZ] **Binary Authorization overview**, Google Cloud docs,
  https://docs.cloud.google.com/binary-authorization/docs/overview, fetched 2026-12-21.
  Attestations record path and digest; continuous validation.
- [BINAUTHZ-KEY] **Binary Authorization key concepts**, Google Cloud docs,
  https://docs.cloud.google.com/binary-authorization/docs/key-concepts, fetched 2026-12-21.
  One policy per project, default rule, dry-run enforcement, exempt images, attestors.
- [CD-AUTO] **Automate your deployment, Cloud Deploy**, Google Cloud docs,
  https://docs.cloud.google.com/deploy/docs/automation, fetched 2026-12-21.
  Automations per pipeline; phase advancement only for canary; wait time; repair and automatic rollback.
- [CD-PROMOTE] **Promote a release**, Google Cloud docs,
  https://docs.cloud.google.com/deploy/docs/promote-release, fetched 2026-12-21.
  Approver role; a rejected rollout must be promoted again.
- [CD-ARCH] **Cloud Deploy service architecture**, Google Cloud docs,
  https://docs.cloud.google.com/deploy/docs/architecture, fetched 2026-12-21.
  Skaffold through Cloud Build; rendered manifests in Cloud Storage; a release keeps its pipeline instance.
- [CD-ROLLBACK] **Roll back a target**, Google Cloud docs,
  https://docs.cloud.google.com/deploy/docs/roll-back, fetched 2026-12-21.
  A rollback is a new rollout of the last good release.
- [CD-POLICY] **Deploy policies**, Google Cloud docs,
  https://docs.cloud.google.com/deploy/docs/deploy-policy, fetched 2026-12-21.
  Restricting rollout actions; selectors ANDed inside, ORed between.
- [CD-CANARY] **Use a canary deployment strategy**, Google Cloud docs,
  https://docs.cloud.google.com/deploy/docs/deployment-strategies/canary, fetched 2026-12-21.
  Phases and the stable phase; Cloud Run splits traffic itself; controller and child rollouts.
- [CD-VERIFY] **Verify your deployment**, Google Cloud docs,
  https://docs.cloud.google.com/deploy/docs/verify-deployment, fetched 2026-12-21.
  Exit code decides; all containers must succeed; Cloud Run verification runs in the execution environment.
- [RUN-ROLL] **Rollbacks, gradual rollouts and traffic migration, Cloud Run**, Google Cloud docs,
  https://docs.cloud.google.com/run/docs/rollouts-rollbacks-traffic-migration, fetched 2026-12-21.
  Tags for testing without traffic; traffic changes need no redeploy and do not re-run health checks.
- [AR-CLEAN] **Cleanup policy overview, Artifact Registry**, Google Cloud docs,
  https://docs.cloud.google.com/artifact-registry/docs/repositories/cleanup-policy-overview, fetched 2026-12-21.
  Keep beats delete; a keep policy deletes nothing; about one day to take effect.
- [AA-SCAN] **Container scanning overview, Artifact Analysis**, Google Cloud docs,
  https://docs.cloud.google.com/artifact-analysis/docs/container-scanning-overview, fetched 2026-12-21.
  Scans by digest, 30-day continuous analysis, on-demand scanning.
- [SM-BEST] **Secret Manager best practices**, Google Cloud docs,
  https://docs.cloud.google.com/secret-manager/docs/best-practices, fetched 2026-12-21.
  Pin versions; use the API, not files or environment variables; disable before destroy; expiration; regional secrets.
- [SM-ROTATE] **About rotation schedules, Secret Manager**, Google Cloud docs,
  https://docs.cloud.google.com/secret-manager/docs/rotation-recommendations, fetched 2026-12-21.
  Rotation notifies through Pub/Sub; rotation adds a new version.
- [KMS-ROTATE] **Key rotation, Cloud KMS**, Google Cloud docs,
  https://docs.cloud.google.com/kms/docs/key-rotation, fetched 2026-12-21.
  No automatic rotation of asymmetric keys; no re-encryption; old versions stay active; manual rotation and the schedule.
- [WIF] **Workload Identity Federation**, Google Cloud docs,
  https://docs.cloud.google.com/iam/docs/workload-identity-federation, fetched 2026-12-21.
  Pools per environment, attribute conditions and mappings, Workload Identity User for impersonation.

## Section 3, continued: autoscaling, capacity, incidents

- [MIG-AS] **Autoscaling groups of instances**, Google Cloud docs,
  https://docs.cloud.google.com/compute/docs/autoscaler, fetched 2026-12-21.
  Largest signal wins; 10-minute stabilization; initialization period; independent of autohealing.
- [GKE-HPA] **Horizontal Pod autoscaling**, Google Cloud docs,
  https://docs.cloud.google.com/kubernetes-engine/docs/concepts/horizontalpodautoscaler, fetched 2026-12-21.
  Not with VPA on CPU or memory; requests required; no scale-down with a missing metric; 300-second stabilization.
- [RUN-AS] **About instance autoscaling in Cloud Run services**, Google Cloud docs,
  https://docs.cloud.google.com/run/docs/about-instance-autoscaling, fetched 2026-12-21.
  60% targets; 429 at maximum instances; the maximum can be exceeded briefly; no memory scaling; scale from zero on a request; minimum instances cost.
- [RESV] **About reservations, Compute Engine**, Google Cloud docs,
  https://docs.cloud.google.com/compute/docs/instances/reservations-overview, fetched 2026-12-21.
  Zonal capacity assurance, charged while it exists, shared within one organization, needs quota.
- [SRE-INC] **Site Reliability Engineering, chapter 14, Managing Incidents**, Google, O Reilly 2016,
  https://sre.google/sre-book/managing-incidents/, fetched 2026-12-21.
  Incident roles, handoff, when to declare an incident.
- [SRE-PM] **Site Reliability Engineering, chapter 15, Postmortem Culture**, Google, O Reilly 2016,
  https://sre.google/sre-book/postmortem-culture/, fetched 2026-12-21.
  Postmortem triggers, blamelessness, review.
- [SRE-TOIL] **Site Reliability Engineering, chapter 5, Eliminating Toil**, Google, O Reilly 2016,
  https://sre.google/sre-book/eliminating-toil/, fetched 2026-12-21.
  What toil is; at least 50% engineering work.

## Section 4: observability and troubleshooting

- [LOG-ROUTE] **Route log entries (routing and storage overview)**, Google Cloud docs,
  https://docs.cloud.google.com/logging/docs/routing/overview, fetched 2026-12-21.
  Inclusion and exclusion filters, independent sinks, _Required and _Default sinks, no retroactive routing, one-hop limit.
- [GKE-EXCL] **Control log ingestion, GKE**, Google Cloud docs,
  https://docs.cloud.google.com/kubernetes-engine/docs/how-to/exclude-logs, fetched 2026-12-21.
  Exclusions do not reduce entries.write calls; excluded entries are not in Logs Explorer or Error Reporting.
- [LOG-TS] **Troubleshoot routing and storing logs**, Google Cloud docs,
  https://docs.cloud.google.com/logging/docs/export/troubleshoot, fetched 2026-12-21.
  Cloud Storage delay, BigQuery schema mismatch, deduplication.
- [LOG-AGG] **Aggregated sinks**, Google Cloud docs,
  https://docs.cloud.google.com/logging/docs/export/aggregated_sinks, fetched 2026-12-21.
  Folder and organization sinks; writer identity permissions.
- [LOG-BUCKET] **Configure log buckets**, Google Cloud docs,
  https://docs.cloud.google.com/logging/docs/buckets, fetched 2026-12-21.
  Region fixed, Log Analytics upgrade and lock irreversible, retention 30 days by default and 1 to 3650 days, log views.
- [LOG-AUDIT] **Cloud Audit Logs overview**, Google Cloud docs,
  https://docs.cloud.google.com/logging/docs/audit, fetched 2026-12-21.
  The four audit log types, defaults, buckets, Private Logs Viewer, public resources.
- [LOG-LBM] **Log-based metrics overview**, Google Cloud docs,
  https://docs.cloud.google.com/logging/docs/logs-based-metrics, fetched 2026-12-21.
  Counter and distribution; no backfill; excluded logs; charges.
- [MON-UPTIME] **Create public uptime checks**, Google Cloud docs,
  https://docs.cloud.google.com/monitoring/uptime-checks, fetched 2026-12-21.
  Three checkers, two-region notification default, 2xx, no JavaScript, VPC Service Controls.
- [MON-PRIV] **Create private uptime checks**, Google Cloud docs,
  https://docs.cloud.google.com/monitoring/uptime-checks/private-checks, fetched 2026-12-21.
  Service Directory, no redirects, no SSL validation.
- [MON-SYN] **Synthetic monitoring overview**, Google Cloud docs,
  https://docs.cloud.google.com/monitoring/uptime-checks/introduction, fetched 2026-12-21.
  Synthetic monitors are Node.js Cloud Run functions testing a sequence.
- [MON-ALERT] **Alerting overview**, Google Cloud docs,
  https://docs.cloud.google.com/monitoring/alerts, fetched 2026-12-21.
  Absence and forecast conditions, snooze, no time-of-day schedule.
- [MON-NOTIF] **Troubleshoot missing notifications**, Google Cloud docs,
  https://docs.cloud.google.com/monitoring/alerts/troubleshoot-missing-notifications, fetched 2026-12-21.
  Webhooks and private endpoints, Pub/Sub publish permission, SMS.
- [MON-SCOPE] **Metrics scopes (configure observability scopes)**, Google Cloud docs,
  https://docs.cloud.google.com/monitoring/settings, fetched 2026-12-21.
  Default scope, scoping project and what it stores.
- [OPS-AGENT] **Ops Agent overview**, Google Cloud docs,
  https://docs.cloud.google.com/stackdriver/docs/solutions/agents/ops-agent, fetched 2026-12-21.
  Not on EC2 or on-premises; OTLP traces.
- [GMP] **Google Cloud Managed Service for Prometheus**, Google Cloud docs,
  https://docs.cloud.google.com/stackdriver/docs/managed-prometheus, fetched 2026-12-21.
  Managed and self-deployed collection, 24 months, billing by samples.
- [TRACE] **Cloud Trace overview**, Google Cloud docs,
  https://docs.cloud.google.com/trace/docs/overview, fetched 2026-12-21.
  OpenTelemetry recommended; trace scopes.

## Section 5: performance and cost

- [SPOT] **Spot VMs**, Google Cloud docs,
  https://docs.cloud.google.com/compute/docs/instances/spot, fetched 2026-12-21.
  Preemption, 30-second shutdown, no SLA, termination action, managed instance groups, no runtime limit.
- [CUD] **Committed use discounts for Compute Engine**, Google Cloud docs,
  https://docs.cloud.google.com/compute/docs/instances/committed-use-discounts-overview, fetched 2026-12-21.
  No cancellation, monthly billing, resource-based against flexible commitments, order of application. Discount percentages on the page were not used.
- [SUD] **Sustained use discounts**, Google Cloud docs,
  https://docs.cloud.google.com/compute/docs/sustained-use-discounts, fetched 2026-12-21.
  More than 25% of a month, not on CUD-covered usage, monthly reset, App Engine and Dataflow excluded. Percentages not used.
- [RIGHTSIZE] **Apply machine type recommendations for VM instances**, Google Cloud docs,
  https://docs.cloud.google.com/compute/docs/instances/apply-machine-type-recommendations-for-instances, fetched 2026-12-21.
  8 days of utilization, 24 hours for a new VM, stop and restart to apply.
- [RECO] **Recommender overview**, Google Cloud docs,
  https://docs.cloud.google.com/recommender/docs/overview, fetched 2026-12-21.
  Roles per recommender.
- [NET-TIER] **Network Service Tiers overview**, Google Cloud docs,
  https://docs.cloud.google.com/network-tiers/docs/overview, fetched 2026-12-21.
  Premium default and global IPs, Standard regional and cheaper, Cloud CDN, ephemeral IP change.
- [RUN-BILL] **Billing settings for Cloud Run services**, Google Cloud docs,
  https://docs.cloud.google.com/run/docs/configuring/billing-settings, fetched 2026-12-21.
  Request-based and instance-based billing; jobs.
- [PT] **Provisioned Throughput overview, Vertex AI**, Google Cloud docs,
  https://docs.cloud.google.com/vertex-ai/generative-ai/docs/provisioned-throughput/overview, fetched 2026-12-21.
  Fixed-cost, fixed-term subscription for a model and location.
- [COST-CULTURE] **Foster a culture of cost awareness, Well-Architected Framework**, Google Cloud docs,
  https://docs.cloud.google.com/architecture/framework/cost-optimization/foster-culture-cost-awareness, fetched 2026-12-21.
  Labels for cost allocation, enforced with Terraform.

## What could not be confirmed, and what was left out

- The exam guide's page "Application deployment and testing strategies"
  (docs.cloud.google.com/architecture/application-deployment-and-testing-strategies) returned no
  body text on 2026-12-21, so recreate, rolling, blue/green and shadow strategies are covered only
  through Cloud Deploy canaries and Cloud Run traffic splitting. No fact rests on that page.
- The managed instance group rolling update page returned 404 at the address tried; maxSurge and
  maxUnavailable are not on the sheet.
- No passing score is published. The 70% practice line follows the gcpace convention.
- Certification validity and renewal rules sit in Google's Renewal FAQs, which were not read; the
  spec does not state a validity period.
- Left out as changing or priced: the exam fee, discount percentages for Spot VMs and committed or
  sustained use, quota numbers, per-project limits and pricing.
- Newer guide bullets with no fact yet: Application Design Center, Dynamic Workload Scheduler, GKE
  Agent Sandbox, Antigravity, Gemini Cloud Assist, Model Context Protocol servers, Parameter
  Manager, Certificate Manager, token consumption, VPC Flow Logs and Cloud Service Mesh telemetry.
  Provisioned Throughput has one fact. A later pass should add sources for these.
- All fact passages were collected through a page reader that returns quotes of at most 125
  characters; each was then matched against the live page with
  `python3 -I tools/fastbuild/review.py quotes tools/next100/gcpdevops`.
