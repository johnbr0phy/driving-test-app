# KCNA primary sources

Fetched2026-11-29. Every question is original, based on public primary documentation. No sample exams, question pools, dumps, commercial questions or licensed course books are used.

## Owner, format and current curriculum
- https://www.cncf.io/training/certification/kcna/ : international online multiple-choice credential, current44/28/16/12 weights, public curriculum link.
- https://raw.githubusercontent.com/cncf/curriculum/master/KCNA_Curriculum.pdf : current two-page curriculum; retrieved and extracted privately. Undated PDF matches liveowner weights. Not older46/22/16/8/8 outline.
- https://docs.linuxfoundation.org/tc-docs/certification/important-instructions-mc :60questions,90minutes; CNPAexception does not apply.
- https://docs.linuxfoundation.org/tc-docs/certification/faq-mc :75% minimum. No published exact choice-count/single-versus-multiple-response breakdown verified. Our four-option single-answer practice is explicitly representative; four50-question blocks are shorter than real60.

## Facts
Public Kubernetes project documentation (CC BY4.0) and other project-owner sources provide the facts mapped peritem inquestion-sources.json. Original wording; no official questions copied. Current foundational behavior only, no unverified version-specific feature or exact exam interface claims. Kubernetes/CNCF trademarks identify the exam; no affiliation/endorsement or logo reuse claimed.

- components: https://kubernetes.io/docs/concepts/overview/components/ (fetched2026-11-29).
- pods: https://kubernetes.io/docs/concepts/workloads/pods/ (fetched2026-11-29).
- deployments: https://kubernetes.io/docs/concepts/workloads/controllers/deployment/ (fetched2026-11-29).
- configmap: https://kubernetes.io/docs/concepts/configuration/configmap/ (fetched2026-11-29).
- namespaces: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/ (fetched2026-11-29).
- services: https://kubernetes.io/docs/concepts/services-networking/service/ (fetched2026-11-29).
- volumes: https://kubernetes.io/docs/concepts/storage/persistent-volumes/ (fetched2026-11-29).
- probes: https://kubernetes.io/docs/concepts/workloads/pods/probes/ (fetched2026-11-29).
- rbac: https://kubernetes.io/docs/reference/access-authn-authz/rbac/ (fetched2026-11-29).
- networkpolicy: https://kubernetes.io/docs/concepts/services-networking/network-policies/ (fetched2026-11-29).
- gitops: https://opengitops.dev/ (fetched2026-11-29).
- logs: https://kubernetes.io/docs/reference/kubectl/generated/kubectl_logs/ (fetched2026-11-29).
- metrics: https://prometheus.io/docs/concepts/metric_types/ (fetched2026-11-29).
- traces: https://opentelemetry.io/docs/concepts/signals/traces/ (fetched2026-11-29).
- microservices: https://glossary.cncf.io/microservices-architecture/ (fetched2026-11-29).

## Supplemental explanation sources

- secrets: https://kubernetes.io/docs/concepts/configuration/secret/ (fetched 2026-11-29), supporting related resource and telemetry distinctions.
- quotas: https://kubernetes.io/docs/concepts/policy/resource-quotas/ (fetched 2026-11-29), supporting related resource and telemetry distinctions.
- ingress: https://kubernetes.io/docs/concepts/services-networking/ingress/ (fetched 2026-11-29), supporting related resource and telemetry distinctions.
- otel_logs: https://opentelemetry.io/docs/concepts/signals/logs/ (fetched 2026-11-29), supporting related resource and telemetry distinctions.
- otel_metrics: https://opentelemetry.io/docs/concepts/signals/metrics/ (fetched 2026-11-29), supporting related resource and telemetry distinctions.
- otel_profiles: https://opentelemetry.io/docs/concepts/signals/profiles/ (fetched 2026-11-29), supporting related resource and telemetry distinctions.

## Item-level primary reference index

The generated question-sources.json maps each original question to these source keys. No sample or past exam questions were used.

- `components`: https://kubernetes.io/docs/concepts/overview/components/ (fetched 2026-11-29).
- `pods`: https://kubernetes.io/docs/concepts/workloads/pods/ (fetched 2026-11-29).
- `deployments`: https://kubernetes.io/docs/concepts/workloads/controllers/deployment/ (fetched 2026-11-29).
- `configmap`: https://kubernetes.io/docs/concepts/configuration/configmap/ (fetched 2026-11-29).
- `namespaces`: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/ (fetched 2026-11-29).
- `services`: https://kubernetes.io/docs/concepts/services-networking/service/ (fetched 2026-11-29).
- `volumes`: https://kubernetes.io/docs/concepts/storage/volumes/ (fetched 2026-11-29).
- `probes`: https://kubernetes.io/docs/concepts/workloads/pods/probes/ (fetched 2026-11-29).
- `rbac`: https://kubernetes.io/docs/reference/access-authn-authz/rbac/ (fetched 2026-11-29).
- `networkpolicy`: https://kubernetes.io/docs/concepts/services-networking/network-policies/ (fetched 2026-11-29).
- `gitops`: https://opengitops.dev/ (fetched 2026-11-29).
- `logs`: https://kubernetes.io/docs/reference/kubectl/generated/kubectl_logs/ (fetched 2026-11-29).
- `metrics`: https://prometheus.io/docs/concepts/metric_types/ (fetched 2026-11-29).
- `traces`: https://opentelemetry.io/docs/concepts/signals/traces/ (fetched 2026-11-29).
- `microservices`: https://glossary.cncf.io/microservices-architecture/ (fetched 2026-11-29).
- `secrets`: https://kubernetes.io/docs/concepts/configuration/secret/ (fetched 2026-11-29).
- `quotas`: https://kubernetes.io/docs/concepts/policy/resource-quotas/ (fetched 2026-11-29).
- `ingress`: https://kubernetes.io/docs/concepts/services-networking/ingress/ (fetched 2026-11-29).
- `otel_logs`: https://opentelemetry.io/docs/concepts/signals/logs/ (fetched 2026-11-29).
- `otel_metrics`: https://opentelemetry.io/docs/concepts/signals/metrics/ (fetched 2026-11-29).
- `otel_profiles`: https://opentelemetry.io/docs/concepts/signals/profiles/ (fetched 2026-11-29).
- `objects`: https://kubernetes.io/docs/concepts/overview/working-with-objects/ (fetched 2026-11-29).
- `labels`: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/ (fetched 2026-11-29).
- `annotations`: https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations/ (fetched 2026-11-29).
- `names`: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/ (fetched 2026-11-29).
- `images`: https://kubernetes.io/docs/concepts/containers/images/ (fetched 2026-11-29).
- `containers`: https://kubernetes.io/docs/concepts/containers/ (fetched 2026-11-29).
- `runtime`: https://kubernetes.io/docs/concepts/architecture/cri/ (fetched 2026-11-29).
- `init`: https://kubernetes.io/docs/concepts/workloads/pods/init-containers/ (fetched 2026-11-29).
- `lifecycle`: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/ (fetched 2026-11-29).
- `deployment`: https://kubernetes.io/docs/concepts/workloads/controllers/deployment/ (fetched 2026-11-29).
- `replicaset`: https://kubernetes.io/docs/concepts/workloads/controllers/replicaset/ (fetched 2026-11-29).
- `statefulset`: https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/ (fetched 2026-11-29).
- `daemonset`: https://kubernetes.io/docs/concepts/workloads/controllers/daemonset/ (fetched 2026-11-29).
- `job`: https://kubernetes.io/docs/concepts/workloads/controllers/job/ (fetched 2026-11-29).
- `cronjob`: https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/ (fetched 2026-11-29).
- `resources`: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/ (fetched 2026-11-29).
- `assign`: https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/ (fetched 2026-11-29).
- `taints`: https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/ (fetched 2026-11-29).
- `nodes`: https://kubernetes.io/docs/concepts/architecture/nodes/ (fetched 2026-11-29).
- `quota`: https://kubernetes.io/docs/concepts/policy/resource-quotas/ (fetched 2026-11-29).
- `service`: https://kubernetes.io/docs/concepts/services-networking/service/ (fetched 2026-11-29).
- `dns`: https://kubernetes.io/docs/concepts/services-networking/dns-pod-service/ (fetched 2026-11-29).
- `pv`: https://kubernetes.io/docs/concepts/storage/persistent-volumes/ (fetched 2026-11-29).
- `storageclass`: https://kubernetes.io/docs/concepts/storage/storage-classes/ (fetched 2026-11-29).
- `serviceaccount`: https://kubernetes.io/docs/concepts/security/service-accounts/ (fetched 2026-11-29).
- `podsecurity`: https://kubernetes.io/docs/concepts/security/pod-security-standards/ (fetched 2026-11-29).
- `logging`: https://kubernetes.io/docs/concepts/cluster-administration/logging/ (fetched 2026-11-29).
- `kubeconfig`: https://kubernetes.io/docs/concepts/configuration/organize-cluster-access-kubeconfig/ (fetched 2026-11-29).
- `debugpods`: https://kubernetes.io/docs/tasks/debug/debug-application/debug-pods/ (fetched 2026-11-29).
- `debugservices`: https://kubernetes.io/docs/tasks/debug/debug-application/debug-service/ (fetched 2026-11-29).
- `kubectl`: https://kubernetes.io/docs/reference/kubectl/quick-reference/ (fetched 2026-11-29).
- `prometheus`: https://prometheus.io/docs/concepts/metric_types/ (fetched 2026-11-29).
- `otel`: https://opentelemetry.io/docs/concepts/signals/ (fetched 2026-11-29).
- `oci`: https://opencontainers.org/about/overview/ (fetched 2026-11-29).
- `cncf`: https://www.cncf.io/about/who-we-are/ (fetched 2026-11-29).
- `contribute`: https://kubernetes.io/docs/contribute/ (fetched 2026-11-29).
- `helm`: https://helm.sh/docs/topics/charts/ (fetched 2026-11-29).
- `helmuse`: https://helm.sh/docs/intro/using_helm/ (fetched 2026-11-29).
- `otelintro`: https://opentelemetry.io/docs/what-is-opentelemetry/ (fetched 2026-11-29).
- `otelcollector`: https://opentelemetry.io/docs/collector/ (fetched 2026-11-29).
- `community`: https://kubernetes.io/community/ (fetched 2026-11-29).
- `g-continuous-integration`: https://glossary.cncf.io/continuous-integration/ (fetched 2026-11-29).
- `g-continuous-deployment`: https://glossary.cncf.io/continuous-deployment/ (fetched 2026-11-29).
- `g-blue-green-deployment`: https://glossary.cncf.io/blue-green-deployment/ (fetched 2026-11-29).
- `g-canary-deployment`: https://glossary.cncf.io/canary-deployment/ (fetched 2026-11-29).
- `g-microservices-architecture`: https://glossary.cncf.io/microservices-architecture/ (fetched 2026-11-29).
- `g-serverless`: https://glossary.cncf.io/serverless/ (fetched 2026-11-29).
- `g-service-mesh`: https://glossary.cncf.io/service-mesh/ (fetched 2026-11-29).
- `g-reliability`: https://glossary.cncf.io/reliability/ (fetched 2026-11-29).
- `g-observability`: https://glossary.cncf.io/observability/ (fetched 2026-11-29).
- `hpa`: https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/ (fetched 2026-11-29).
- `disruptions`: https://kubernetes.io/docs/concepts/workloads/pods/disruptions/ (fetched 2026-11-29).
- `access`: https://kubernetes.io/docs/concepts/security/controlling-access/ (fetched 2026-11-29).
- `securitycontext`: https://kubernetes.io/docs/tasks/configure-pod-container/security-context/ (fetched 2026-11-29).
- `networkplugins`: https://kubernetes.io/docs/concepts/extend-kubernetes/compute-storage-net/network-plugins/ (fetched 2026-11-29).
- `sigs`: https://github.com/kubernetes/community/blob/master/sig-list.md (fetched 2026-11-29).
- `g-container`: https://glossary.cncf.io/container/ (fetched 2026-11-29).
- `promoverview`: https://prometheus.io/docs/introduction/overview/ (fetched 2026-11-29).
- `alertmanager`: https://prometheus.io/docs/alerting/latest/alertmanager/ (fetched 2026-11-29).
- `g-infrastructure-as-code`: https://glossary.cncf.io/infrastructure-as-code/ (fetched 2026-11-29).
- `g-devops`: https://glossary.cncf.io/devops/ (fetched 2026-11-29).
- `g-continuous-delivery`: https://glossary.cncf.io/continuous-delivery/ (fetched 2026-11-29).
- `g-loosely-coupled-architecture`: https://glossary.cncf.io/loosely-coupled-architecture/ (fetched 2026-11-29).
- `oci_manifest`: https://raw.githubusercontent.com/opencontainers/image-spec/main/manifest.md (fetched 2026-11-29).
- `oci_config`: https://github.com/opencontainers/image-spec/blob/main/config.md (fetched 2026-11-29).

- `downward`: https://kubernetes.io/docs/concepts/workloads/pods/downward-api/ (checked 2026-11-29; Pod metadata fieldRef versus container resourceFieldRef).
- `docs_pr`: https://kubernetes.io/docs/contribute/new-content/open-a-pr/ (checked 2026-11-29; documentation contribution review workflow).
