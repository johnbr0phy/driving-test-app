# AI-200 sources (Microsoft Certified: Azure AI Cloud Developer Associate)

Every question in this bank is original, written by Tigertest from the fact sheet in `facts.py`.
No question copies or rewords Microsoft's practice assessment, exam sandbox, sample questions or
any commercial prep. Facts were read from Microsoft Learn pages only; prep sites (Tutorials Dojo,
Udemy, MindMesh and similar, which the searches also returned) were not used to confirm anything.

Cloud limits, defaults and service names change. Every number fact below was read on the current
Microsoft Learn page on 2026-12-04, and the page's own "last updated" date is recorded beside it.
When a limit or default changes, fix the fact here first, then the questions tagged with it.

## Exam status and outline

- Study guide for Exam AI-200: Developing AI Cloud Solutions on Azure
  https://learn.microsoft.com/credentials/certifications/resources/study-guides/ai-200
  fetched 2026-12-04 (page last updated 2026-10-30). No beta or retirement banner. The page has
  no "skills measured as of" date, so the outline is dated by the page's 2026-10-30 update.
  Gave: audience profile (back-end AI solutions on Azure; SDKs, data services, monitoring,
  messaging, vector databases, Python, containers), passing score "700 or greater", and the skills
  measured with weights:
  - Develop containerized solutions on Azure 20-25% (ACR and ACR Tasks; App Service containers
    with environment variables and secrets; Container Apps environments, revisions and KEDA
    scaling; AKS manifests; monitoring and troubleshooting AKS and Container Apps).
  - Develop AI solutions by using Azure data management services 25-30% (Cosmos DB for NoSQL:
    SDK and queries, indexing policies and consistency for RUs, embeddings and vector search,
    change feed processor; Azure Database for PostgreSQL: SDK connections, schema and data
    types, indexing and pgvector overhead, compute and memory for vector workloads, vector search
    and RAG with metadata filters, connection optimization; Azure Managed Redis: caching,
    expiration, invalidation and vector indexing).
  - Connect to and consume Azure services 20-25% (Service Bus with dead-letter queues, topics
    and subscriptions; Event Grid filters, custom events and retries; Azure Functions triggers,
    bindings, configuration and deployment).
  - Secure, monitor, and troubleshoot Azure solutions 20-25% (Key Vault secrets, rotation and
    retrieval; App Configuration; OpenTelemetry tracing; KQL over logs and metrics).
- Exam AI-200 exam page
  https://learn.microsoft.com/credentials/certifications/exams/ai-200/
  fetched 2026-12-04 (last updated 10/07/2026). Gave: 120 minutes, proctored, 13 languages
  (English, Arabic (Saudi Arabia), Chinese (Simplified), Chinese (Traditional), French, German,
  Indonesian (Indonesia), Italian, Japanese, Korean, Portuguese (Brazil), Russian, Spanish), the
  four skill areas without weights. No beta label.
- Microsoft Certified: Azure AI Cloud Developer Associate (certification page)
  https://learn.microsoft.com/credentials/certifications/azure-ai-cloud-developer-associate/
  fetched 2026-12-04 (at a glance last updated 10/07/2026). Gave: earned with Exam AI-200,
  Intermediate level, 120 minutes, "This exam will be proctored. You may have interactive
  components to complete as part of this exam." No beta label.
- Microsoft Tech Community, Skills Hub blog, "New Microsoft Certified: Azure AI Cloud Developer
  Associate" (posted 2026-05-05)
  https://techcommunity.microsoft.com/t5/the-skills-hub-blog/new-microsoft-certified-azure-ai-cloud-developer-associate/ba-p/4494116
  fetched 2026-12-04. Gave: AI-200 was "currently in beta" in May 2026 with general availability
  expected in July 2026. Read with the study guide and exam pages above, which carry no beta label
  in their October 2026 versions: the exam is treated as generally available.
- AZ-204 retirement (context only, from the earlier research run in
  /tmp/fastbuild/az204-research/sources.md, fetched 2026-12-04): the AZ-204 study guide banner
  says the exam retired on July 31, 2026; a Microsoft staff reply on the Tech Community (2026-03-07)
  says AI-200 "covers similar ground as AZ-204, but with a greater focus on code and
  observability." The AI-200 study guide's "Get trained" link still points at the AZ-204 training
  page. Microsoft's own pages do not call AI-200 the AZ-204 successor in so many words, so the
  landing says AZ-204 was retired and AI-200 is the current Azure developer associate exam.

## Format (landing and FAQ only, never in questions)

- 120 minutes; proctored; may include interactive components; 700 or greater to pass (scaled
  score; shown on Tigertest as 70%). Question count is not published on the AI-200 pages.
- Not confirmed and left out: question count, renewal interval for this certification, price
  (varies by country), retake rules.

## Containers (segments CON and ORC)

- Azure Container Registry service tiers. https://learn.microsoft.com/azure/container-registry/container-registry-skus
  fetched 2026-12-04 (last updated 2026-10-16). Tag `ACR tiers`. Premium-only features
  (geo-replication, private endpoints, retention policy for untagged manifests, connected
  registries); anonymous pull on Standard and Premium, not Basic.
- Automate container image builds and maintenance with ACR Tasks. https://learn.microsoft.com/en-us/azure/container-registry/container-registry-tasks-overview
  fetched 2026-12-04 (last updated 2024-09-19). Tag `ACR Tasks`. Quick task `az acr build` builds
  in Azure without a local Docker Engine and pushes by default; commit trigger on by default, pull
  request trigger off; timer triggers; Linux/AMD64 default platform.
- About base image updates for ACR Tasks. https://learn.microsoft.com/ro-ro/azure/container-registry/container-registry-tasks-base-images
  fetched 2026-12-04 (last updated 2024-09-19). Tag `ACR base images`. Detects FROM dependencies;
  run the task once first; Docker Hub and MCR checked every 10 to 60 minutes, ACR base images
  trigger immediately; trigger on by default; runtime image only; stable tag needed.
- Recommendations for tagging and versioning container images. https://learn.microsoft.com/en-us/azure/container-registry/container-registry-image-tag-version
  fetched 2026-12-04 (last updated 2026-02-10). Tag `ACR tagging`. Unique tags for deployments,
  stable tags for base images; digest is a SHA-256 manifest hash; untagged manifests remain; lock
  with write-enabled false.
- Configure a custom container for Azure App Service. https://learn.microsoft.com/azure/app-service/configure-custom-container
  fetched 2026-12-04 (last updated 2026-10-12). Tag `App Service container`. App settings injected
  as environment variables; port 80 default and WEBSITES_PORT; one HTTP port; AcrPull plus
  acrUseManagedIdentityCreds; persistent /home storage off by default on Linux custom containers.
- Use Key Vault references as app settings in App Service and Azure Functions. https://learn.microsoft.com/en-in/azure/app-service/app-service-key-vault-references
  fetched 2026-12-04 (last updated 2026-04-27). Tag `App Service KV refs`. Two reference
  syntaxes; system-assigned identity by default, keyVaultReferenceIdentity for user-assigned; Key
  Vault Secrets User role; 24-hour refetch for versionless references; literal string on failure.
- Revisions in Azure Container Apps. https://learn.microsoft.com/azure/container-apps/revisions
  fetched 2026-12-04 (last updated 2025-10-27). Tag `ACA revisions`. Single mode default;
  revision-scope (properties.template) vs application-scope (properties.configuration) changes;
  labels; 100 inactive revisions by default.
- Traffic splitting in Azure Container Apps. https://learn.microsoft.com/azure/container-apps/traffic-splitting
  fetched 2026-12-04 (last updated 2025-06-16). Tag `ACA traffic`. Multiple revision mode
  required; weights total 100%; split by revision name or label.
- Set scaling rules in Azure Container Apps. https://learn.microsoft.com/azure/container-apps/scale-app
  fetched 2026-12-04 (last updated 2026-05-20). Tag `ACA scaling`. Defaults 0 and 10 replicas,
  1,000 configurable maximum; HTTP concurrentRequests default 10; 30-second polling for custom
  rules; 300-second cool down only to zero; scale-to-zero trap with ingress off; secretRef or
  managed identity for KEDA rules; ceil formula.
- Manage secrets in Azure Container Apps. https://learn.microsoft.com/azure/container-apps/manage-secrets
  fetched 2026-12-04 (last updated 2026-11-11). Tag `ACA secrets`. Secrets are app-scoped; changes
  need a restart or new revision; Key Vault references need managed identity and Key Vault Secrets
  User; versionless references refreshed within 30 minutes.
- Logging in Azure Container Apps. https://learn.microsoft.com/azure/container-apps/logging
  fetched 2026-12-04 (last updated 2026-06-04). Tag `ACA logging`. Console logs from stdout and
  stderr; system logs for service-level events; HTTP logs opt-in.
- View log streams in Azure Container Apps. https://learn.microsoft.com/azure/container-apps/log-streaming
  fetched 2026-12-04 (last updated 2025-06-25). Tag `ACA log stream`. `az containerapp logs show`,
  `--type` default console, `--tail` default 20, up to 300.
- Troubleshooting in Azure Container Apps. https://learn.microsoft.com/azure/container-apps/troubleshooting
  fetched 2026-12-04 (last updated 2026-10-16). Tag `ACA troubleshoot`. Endpoint not responding:
  ingress and target port; Provisioning or Degraded: health probes.
- Quickstart: Deploy an AKS cluster using Azure CLI. https://learn.microsoft.com/azure/aks/learn/quick-kubernetes-deploy-cli
  fetched 2026-12-04 (last updated 2026-07-08). Tag `AKS quickstart`. az aks get-credentials,
  kubectl apply -f, kubectl get nodes, LoadBalancer service.
- Tutorial: Deploy an application to AKS. https://learn.microsoft.com/azure/aks/tutorial-kubernetes-deploy-application
  fetched 2026-12-04 (last updated 2026-07-01). Tag `AKS tutorial`. EXTERNAL-IP pending until
  assigned; image references use the ACR login server.
- Authenticate with ACR from AKS. https://learn.microsoft.com/en-us/azure/aks/cluster-container-registry-integration
  fetched 2026-12-04 (last updated 2026-09-15). Tag `AKS ACR`. --attach-acr assigns AcrPull to the
  kubelet managed identity; az aks check-acr.
- Kubernetes events for troubleshooting. https://learn.microsoft.com/azure/aks/events
  fetched 2026-12-04 (last updated 2025-07-01). Tag `AKS events`. Events kept one hour; Warning and
  Normal; kubectl describe pod.
- Pod is stuck in CrashLoopBackOff mode. https://learn.microsoft.com/en-us/troubleshoot/azure/azure-kubernetes/pod-stuck-crashloopbackoff-mode
  fetched 2026-12-04 (last updated 2026-06-15). Tag `AKS CrashLoop`. Meaning and causes.

## Data services (segments COS, PGS, RED)

- Request units in Cosmos DB. https://learn.microsoft.com/en-us/cosmos-db/request-units
  fetched 2026-12-04 (last updated 2025-11-10). Tag `Cosmos RUs`. 1 KB point read is 1 RU; point
  reads cheaper than queries; fewer indexed properties lower write RUs.
- Indexing policies in Azure Cosmos DB. https://learn.microsoft.com/azure/cosmos-db/index-policy
  fetched 2026-12-04 (last updated 2026-04-27). Tag `Cosmos indexing`. Default policy; more
  precise path wins; composite indexes for multi-property ORDER BY, order rules, range filter
  last; online transformation.
- Consistency levels in Azure Cosmos DB. https://learn.microsoft.com/azure/cosmos-db/consistency-levels
  fetched 2026-12-04 (last updated 2026-04-27). Tag `Cosmos consistency`. Five levels in order;
  half read throughput for strong and bounded staleness; no strong with multiple write regions;
  session tokens partition-bound.
- Manage consistency levels. https://learn.microsoft.com/azure/cosmos-db/how-to-manage-consistency
  fetched 2026-12-04 (last updated 2026-05-12). Tag `Cosmos manage consistency`. Session is the
  default; the traditional override only relaxes.
- Vector search in Azure Cosmos DB for NoSQL. https://learn.microsoft.com/azure/cosmos-db/vector-search
  fetched 2026-12-04 (last updated 2026-08-05). Tag `Cosmos vector`. Policy defaults (1536,
  cosine); float16 halves storage; flat 505, quantizedFlat and diskANN 4,096 dimensions; 1,000
  vector minimum; TOP N with VectorDistance; no shared throughput; drop and re-add to change.
- Change feed processor. https://learn.microsoft.com/azure/cosmos-db/change-feed-processor
  fetched 2026-12-04 (last updated 2026-05-18). Tag `Cosmos CFP`. Four components; .NET and Java
  only; leases; at least once; retry from checkpoint; start time only on first lease init.
- Change feed modes. https://learn.microsoft.com/azure/cosmos-db/change-feed-modes
  fetched 2026-12-04 (last updated 2026-06-02). Tag `Cosmos CF modes`. Latest version mode is
  default, no deletes, soft delete with TTL; all versions and deletes needs continuous backup.
- Azure Cosmos DB client library for Python (azure-cosmos 4.17.1). https://learn.microsoft.com/en-us/python/api/overview/azure/cosmos-readme
  fetched 2026-12-04 (last updated 2026-09-16). Tag `Cosmos Python SDK`. Parameterized
  query_items, enable_cross_partition_query, id values must be strings, async client queries
  cross-partition by default.
- How to enable and use pgvector. https://learn.microsoft.com/en-us/azure/postgresql/extensions/how-to-use-pgvector
  fetched 2026-12-04 (last updated 2026-07-10). Tag `PG pgvector`. Allowlist then CREATE EXTENSION
  vector per database; vector(n); operators.
- Optimize performance when using pgvector. https://learn.microsoft.com/en-us/azure/postgresql/extensions/how-to-optimize-performance-pgvector
  fetched 2026-12-04 (last updated 2026-07-10). Tag `PG pgvector perf`. Exact search without
  index; IVFFlat vs HNSW; lists and probes; m, ef_construction, ef_search defaults; matching
  operator class; inner product for normalized vectors; 2,000-dimension index limit; partial
  indexes; partitions; EXPLAIN.
- Tune PostgreSQL for pgvector (Microsoft Learn training unit). https://learn.microsoft.com/en-us/training/modules/optimize-vector-search-azure-database-postgresql/2-tune-postgresql-pgvector
  fetched 2026-12-04 (ms.date 2026-01-26). Tag `PG tuning`. shared_buffers start at 25% and hold
  indexes; cache hit ratio below 99%; work_mem per session; effective_cache_size 75%; 6,144 bytes
  per 1536-dim vector; 768 or 1,024 dimensions often enough.
- Enable and use DiskANN. https://learn.microsoft.com/azure/postgresql/extensions/how-to-use-pgdiskann
  fetched 2026-12-04 (last updated 2026-07-13). Tag `PG DiskANN`. pg_diskann with CASCADE; USING
  diskann; 16,000 dimensions with product quantization from v0.6; l_value_is default 100;
  max_parallel_maintenance_workers.
- PgBouncer in Azure Database for PostgreSQL. https://learn.microsoft.com/azure/postgresql/connectivity/concepts-pgbouncer
  fetched 2026-12-04 (last updated 2026-11-11). Tag `PG PgBouncer`. pgbouncer.enabled without
  restart; port 6432; transaction pool mode default; not on Burstable.
- Connection pooling best practices. https://learn.microsoft.com/en-us/azure/postgresql/flexible-server/concepts-connection-pooling-best-practices
  fetched 2026-12-04 (last updated 2026-07-08). Tag `PG pooling`. Each new connection starts a
  process.
- Quickstart: Use Python to connect to Azure Database for PostgreSQL. https://learn.microsoft.com/en-gb/azure/postgresql/connectivity/connect-python
  fetched 2026-12-04 (last updated 2026-07-14). Tag `PG Python`. psycopg 3; Entra token scope
  used as password; sslmode=require; %s placeholders.
- Azure Managed Redis architecture. https://learn.microsoft.com/azure/redis/architecture
  fetched 2026-12-04 (last updated 2026-08-18). Tag `Redis architecture`. Port 10000; RediSearch
  not with OSS clustering.
- Redis modules in Azure Managed Redis. https://learn.microsoft.com/azure/redis/redis-modules
  fetched 2026-12-04 (last updated 2026-11-17). Tag `Redis modules`. Modules chosen at creation
  with Redis 7.4.
- Memory management for Azure Managed Redis. https://learn.microsoft.com/azure/redis/best-practices-memory-management
  fetched 2026-12-04 (last updated 2026-08-18). Tag `Redis memory`. volatile-lru default; no TTL
  means no eviction.
- Implement data operations (Microsoft Learn training unit). https://learn.microsoft.com/en-us/training/modules/implement-data-operations-azure-managed-redis/4-implement-data-operations
  fetched 2026-12-04 (ms.date 2025-11-21). Tag `Redis data ops`. SETEX, EXPIRE, TTL -1 and -2,
  SCAN not KEYS, RedisCluster for OSS policy.
- Index and query vector data (Microsoft Learn training unit). https://learn.microsoft.com/en-us/training/modules/implement-vector-storage-azure-managed-redis/2-index-query-vector-data
  fetched 2026-12-04 (ms.date 2025-11-23). Tag `Redis vectors`. FLAT vs HNSW; vectors as bytes;
  DIM must match the model; filter before =>; dialect 2.
- Cache-Aside pattern (Azure Architecture Center). https://learn.microsoft.com/azure/architecture/patterns/cache-aside
  fetched 2026-12-04 (last updated 2026-11-24). Tag `Cache-aside`. Read steps; update the store,
  then invalidate.

## Messaging and Functions (segments MSG and FUN)

- Service Bus dead-letter queues. https://learn.microsoft.com/azure/service-bus-messaging/service-bus-dead-letter-queues
  fetched 2026-12-04 (last updated 2026-07-22). Tag `SB DLQ`.
- Message transfers, locks, and settlement. https://learn.microsoft.com/azure/service-bus-messaging/message-transfers-locks-settlement
  fetched 2026-12-04 (last updated 2026-10-06). Tag `SB locks`.
- Topic filters and actions. https://learn.microsoft.com/azure/service-bus-messaging/topic-filters
  fetched 2026-12-04 (last updated 2026-10-30). Tag `SB filters`.
- Service Bus quotas. https://learn.microsoft.com/azure/service-bus-messaging/service-bus-quotas
  fetched 2026-12-04 (last updated 2026-10-14). Tag `SB quotas`.
- Message sessions. https://learn.microsoft.com/azure/service-bus-messaging/message-sessions
  fetched 2026-12-04 (last updated 2026-10-30). Tag `SB sessions`.
- Duplicate detection. https://learn.microsoft.com/azure/service-bus-messaging/duplicate-detection
  fetched 2026-12-04 (last updated 2026-10-13). Tag `SB duplicates`.
- Event Grid message delivery and retry. https://learn.microsoft.com/azure/event-grid/delivery-and-retry
  fetched 2026-12-04 (last updated 2026-02-12). Tag `EG retry`.
- Event filtering for Event Grid subscriptions. https://learn.microsoft.com/azure/event-grid/event-filtering
  fetched 2026-12-04 (last updated 2026-02-09). Tag `EG filters`.
- Endpoint validation with Event Grid events schema. https://learn.microsoft.com/en-ie/AZURE/event-grid/end-point-validation-event-grid-events-schema
  fetched 2026-12-04 (last updated 2026-03-27). Tag `EG validation`.
- Webhook event delivery (CloudEvents abuse protection). https://learn.microsoft.com/azure/event-grid/webhook-event-delivery
  fetched 2026-12-04 (last updated 2026-02-17). Tag `EG CloudEvents`.
- Publish events to Event Grid custom topics using access keys. https://learn.microsoft.com/azure/event-grid/post-to-custom-topic
  fetched 2026-12-04 (last updated 2026-08-27). Tag `EG publish`.
- Event Grid quotas and limits. https://learn.microsoft.com/azure/event-grid/quotas-limits
  fetched 2026-12-04 (last updated 2026-05-08). Tag `EG limits`.
- Azure Functions triggers and bindings concepts. https://learn.microsoft.com/azure/azure-functions/functions-triggers-bindings
  fetched 2026-12-04 (last updated 2026-10-12). Tag `Functions bindings`.
- Azure Functions hosting options. https://learn.microsoft.com/azure/azure-functions/functions-scale
  fetched 2026-12-04 (last updated 2026-11-17). Tag `Functions hosting`.
- Azure Functions Flex Consumption plan hosting. https://learn.microsoft.com/azure/azure-functions/flex-consumption-plan
  fetched 2026-12-04 (last updated 2026-11-17). Tag `Functions Flex`.
- Azure Functions Python developer guide. https://learn.microsoft.com/en-us/azure/azure-functions/functions-reference-python
  fetched 2026-12-04 (last updated 2026-09-10). Tag `Functions Python`.
- Azure Functions HTTP trigger. https://learn.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger
  fetched 2026-12-04 (last updated 2026-09-18). Tag `Functions HTTP`.
- App settings reference for Azure Functions. https://learn.microsoft.com/azure/azure-functions/functions-app-settings
  fetched 2026-12-04 (last updated 2026-09-18). Tag `Functions settings`.

## Security and monitoring (segments SEC and MON)

- Quickstart: Key Vault secret client library for Python. https://learn.microsoft.com/azure/key-vault/secrets/quick-create-python
  fetched 2026-12-04 (last updated 2026-03-30). Tag `KV Python`.
- Key Vault recovery management with soft delete and purge protection. https://learn.microsoft.com/en-us/azure/key-vault/general/key-vault-recovery
  fetched 2026-12-04 (last updated 2026-04-10). Tag `KV recovery`.
- Key Vault throttling guidance. https://learn.microsoft.com/en-gb/azure/key-vault/general/overview-throttling
  fetched 2026-12-04 (last updated 2026-07-17). Tag `KV throttling`.
- Automate the rotation of a secret (one set of credentials). https://learn.microsoft.com/azure/key-vault/secrets/tutorial-rotation
  fetched 2026-12-04 (last updated 2026-07-08). Tag `KV rotation`.
- Keys and values in App Configuration. https://learn.microsoft.com/azure/azure-app-configuration/concept-key-value
  fetched 2026-12-04 (last updated 2025-11-21). Tag `AppConfig keys`.
- Python configuration provider. https://learn.microsoft.com/en-us/azure/azure-app-configuration/reference-python-provider
  fetched 2026-12-04 (last updated 2026-06-11). Tag `AppConfig Python`.
- App Configuration best practices. https://learn.microsoft.com/azure/azure-app-configuration/howto-best-practices
  fetched 2026-12-04 (last updated 2026-03-16). Tag `AppConfig practices`.
- Azure Monitor OpenTelemetry Distro client library for Python (1.8.12). https://learn.microsoft.com/de-de/python/api/overview/azure/monitor-opentelemetry-readme
  fetched 2026-12-04 (last updated 2026-11-06). Tag `OTel Python distro`.
- Configure Azure Monitor OpenTelemetry. https://learn.microsoft.com/azure/azure-monitor/app/opentelemetry-configuration
  fetched 2026-12-04 (last updated 2026-10-09). Tag `OTel config`.
- Add and modify OpenTelemetry. https://learn.microsoft.com/en-us/azure/azure-monitor/app/opentelemetry-add-modify
  fetched 2026-12-04 (last updated 2026-10-09). Tag `OTel add modify`.
- Migrate to workspace-based Application Insights resources (table structure). https://learn.microsoft.com/azure/azure-monitor/app/apm-tables
  fetched 2026-12-04 (last updated 2024-06-28). Tag `AppInsights tables`.
- KQL quick reference. https://learn.microsoft.com/en-us/kusto/query/kql-quick-reference
  fetched 2026-12-04 (last updated 2025-09-15). Tag `KQL reference`.
- String operators. https://learn.microsoft.com/kusto/query/datatypes-string-operators
  fetched 2026-12-04 (last updated 2025-03-10). Tag `KQL strings`.

## Review recheck, 2026-12-04

Pages read again on 2026-12-04 after the blind review:

- F005 (AI200-CON-005): the ACR Tasks overview trigger table (last updated 2024-09-19) lists
  Commit "Yes" and Pull request "No" under "Enabled by default"; the az acr task CLI reference
  gives --commit-trigger-enabled default True and --pull-request-trigger-enabled default False
  ("The trigger is disabled by default."). Key kept; the stem now says no trigger options are set.
- F043 (AI200-ORC-016): Set scaling rules in Azure Container Apps (last updated 2026-05-20):
  "Maximum replicas configurable are 1,000", default 10. Key kept; the old 300 limit is no longer
  an option.
- F097 (AI200-PGS-006): pgvector performance page (last updated 2026-07-10): probes start at
  lists / 10 for tables up to 1 million rows, sqrt(lists) above. The case moved to 500,000 rows,
  off the 1 million boundary.
- F171 (AI200-MSG-020): Event Grid endpoint validation page (last updated 2026-03-27): "The
  provided URL is valid for 10 minutes." Key kept.
- F246: the azure-monitor-opentelemetry README (1.8.12, 2026-11-06) says sampling environment
  variables take precedence over distro options, but its usage intro says pass-in parameters take
  priority over related environment variables. AI200-MON-007 now tests F264 instead; no question
  rests on F246.

- F244/F245: Microsoft Learn Python Azure Monitor distro documentation (read 2026-12-25) identifies the default as rate limited at 5.0 traces per second; `traces_per_second` explicitly sets that rate, while `sampling_ratio` selects fixed-percentage sampling. Corrected MON-005 and clarified MON-006; the questions scope the named Azure Monitor Python distro, not the newer Microsoft OpenTelemetry Distro.

## Could not be confirmed (left out)

- A Cosmos DB 429 status and retry header, autoscale range, and the change feed processor's
  default poll interval: not on the pages read.
- Key Vault soft-delete minimum retention (7 days) and a secrets GET limit per 10 seconds: not
  on the pages read; only the 90-day default is used.
- App Configuration request quotas per tier: not on the pages read.
- The W3C traceparent header and OpenTelemetry trace ID to operation_Id mapping: the Microsoft
  page that covers it was truncated in the fetch; left out.
- Lease container partition key, change feed ordering per partition key, Event Grid
  aeg-sas-token header: not on the pages read.
- Python OpenTelemetry span-kind mapping is stated on the page with .NET ActivityKind names; it
  is used as the Application Insights rule (Server and Consumer to requests; Client, Producer and
  Internal to dependencies), not as Python syntax.
- Function app timeouts for Linux Consumption (the page says it is retiring on 2028-09-30 while
  its table marks it retired): only the Consumption plan's 5 and 10 minute figures are used.

## Left out on purpose

- Portal click paths, pricing, SKU prices, regional availability.
- Preview features (Container Apps deployment labels, ACR service endpoints, DiskANN product
  quantization settings beyond the dimension limit, Redis 8.2, Flex Consumption container
  images, ReadConsistencyStrategy).
- Azure Container Instances, API Management, Event Hubs, Blob Storage and Queue Storage: linked
  under "Find documentation" on the study guide but not in its skills measured list.
- Neighbouring syllabi: AZ-104 administration, AI-102 Foundry and AI services.

## Question review, 2026-12-21

Rechecked the following items against the primary sources listed below.

https://learn.microsoft.com/en-us/azure/container-registry/container-registry-rbac-built-in-roles-overview

https://learn.microsoft.com/en-us/kusto/query/top-operator?view=microsoft-fabric

https://learn.microsoft.com/en-us/azure/azure-monitor/reference/tables/apprequests

https://learn.microsoft.com/en-us/cli/azure/aks?view=azure-cli-latest

https://learn.microsoft.com/en-us/azure/event-grid/event-schema-key-vault

- Microsoft Learn, Azure developer documentation, read 2026-12-21. https://learn.microsoft.com/azure/app-service/configure-custom-container
  AI200-CON-013, AI200-CON-015

- Microsoft Learn, Azure developer documentation, read 2026-12-21. https://learn.microsoft.com/en-us/azure/container-registry/container-registry-rbac-built-in-roles-overview
  AI200-CON-015

- Microsoft Learn, Azure developer documentation, read 2026-12-21. https://learn.microsoft.com/en-in/azure/app-service/app-service-key-vault-references
  AI200-CON-017

- Microsoft Learn, Azure developer documentation, read 2026-12-21. https://learn.microsoft.com/en-us/azure/azure-functions/functions-reference-python
  AI200-FUN-004

- Microsoft Learn, Azure developer documentation, read 2026-12-21. https://learn.microsoft.com/de-de/python/api/overview/azure/monitor-opentelemetry-readme
  AI200-MON-002, AI200-MON-013

- Microsoft Learn, Azure developer documentation, read 2026-12-21. https://learn.microsoft.com/en-us/kusto/query/kql-quick-reference
  AI200-MON-023

- Microsoft Learn, Azure developer documentation, read 2026-12-21. https://learn.microsoft.com/en-us/kusto/query/top-operator?view=microsoft-fabric
  AI200-MON-023

- Microsoft Learn, Azure developer documentation, read 2026-12-21. https://learn.microsoft.com/en-us/azure/azure-monitor/reference/tables/apprequests
  AI200-MON-023

- Microsoft Learn, Azure developer documentation, read 2026-12-21. https://learn.microsoft.com/azure/service-bus-messaging/service-bus-dead-letter-queues
  AI200-MSG-004

- Microsoft Learn, Azure developer documentation, read 2026-12-21. https://learn.microsoft.com/en-us/cli/azure/aks?view=azure-cli-latest
  AI200-ORC-028

- Microsoft Learn, Azure developer documentation, read 2026-12-21. https://learn.microsoft.com/en-us/azure/aks/cluster-container-registry-integration
  AI200-ORC-028

- Microsoft Learn, Azure developer documentation, read 2026-12-21. https://learn.microsoft.com/en-us/training/modules/optimize-vector-search-azure-database-postgresql/2-tune-postgresql-pgvector
  AI200-PGS-026

- Microsoft Learn, Azure developer documentation, read 2026-12-21. https://learn.microsoft.com/en-us/training/modules/implement-data-operations-azure-managed-redis/4-implement-data-operations
  AI200-RED-004

- Microsoft Learn, Azure developer documentation, read 2026-12-21. https://learn.microsoft.com/en-us/azure/event-grid/event-schema-key-vault
  AI200-SEC-008

- Microsoft Learn, Azure developer documentation, read 2026-12-21. https://learn.microsoft.com/azure/key-vault/secrets/tutorial-rotation
  AI200-SEC-008

- Microsoft Learn, Azure developer documentation, read 2026-12-21. https://learn.microsoft.com/en-us/azure/azure-app-configuration/reference-python-provider
  AI200-SEC-021, AI200-SEC-024

- Microsoft Learn, Azure developer documentation, read 2026-12-21. https://learn.microsoft.com/en-us/azure/azure-monitor/app/opentelemetry-add-modify
  AI200-MON-014
