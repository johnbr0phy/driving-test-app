# Prometheus Certified Associate practice

Checked 2027-01-01. CNCF lists PCA as an active entry-level certification. The Linux Foundation offers it in English and lists no prerequisites. The current outline linked from the program and the curriculum repository has five weights and 26 competencies. Neither gives a numbered syllabus edition or a required Prometheus release. No replacement outline, retirement date or scheduled exam change appeared in the reviewed notices.

## Test design

The Linux Foundation publishes 60 multiple-choice questions in 90 minutes, online with remote proctoring. Its multiple-choice FAQ sets 75% as the passing score. The exception in the instructions is for CNPA, a different certification. Each independent practice test has 60 single-answer questions and a target of 45 correct. The published percentages give fractional counts of 10.8, 12, 16.8, 9.6 and 10.8. Largest-remainder rounding gives the practice allocation below. CNCF does not specify an exact count for each domain.

| CNCF domain | Weight | Questions per test | Training sets and totals |
| --- | --- | --- | --- |
| Observability Concepts | 18% | 11 | OBS 44 |
| Prometheus Fundamentals | 20% | 12 | FUN 48 |
| PromQL | 28% | 17 | SEL 32 and AGG 36 |
| Instrumentation and Exporters | 16% | 9 | INS 36 |
| Alerting & Dashboarding | 18% | 11 | ALT 44 |

There are four practice tests and 240 distinct questions. Selectors, timestamps and rates form one PromQL set. Operators, aggregation and histograms form the other. Every competency is represented. Architecture and limits share one topic.

## Scope and attribution

The Cloud Native Computing Foundation publishes the PCA curriculum under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) or later. This plan uses the public headings and weights, combines two related objectives and divides PromQL for study. The Prometheus Authors publish the project and documentation under Apache 2.0. The OpenTelemetry Authors publish their documentation under CC BY 4.0. CNCF articles inform service-level examples. Examples, scenarios, data and questions are independently authored. No actual exam material, sample items, recalled questions, logos or certification badges are used. Neither CNCF nor The Linux Foundation endorses this practice.

The technical baseline is standard Prometheus 3.x behavior checked against 3.17.0, supported 3.13 LTS interfaces and Alertmanager 0.35.1. Use ordinary metric names, the documented text format where specified, standard float samples unless explicitly identified and default query behavior. Label histogram examples as classic or native when it matters. Exclude experimental flags, exact UI paths, vendor-specific discovery details, prereleases and version trivia. Any OpenTelemetry conventions apply in that stated context.

## Source register

All pages below were fetched on 2027-01-01. Fact tags pair the key below with inclusive, one-based line numbers in the archived text and a short subject. HTML text excludes executable elements. Markdown retains its original lines and the curriculum PDF uses layout-preserving text extraction. Private copies and hashes record the reviewed versions.

### Exam owner and policies

- `index` [CNCF certification directory](https://www.cncf.io/training/certification/) 122,157-160 Live PCA listing and audience.
- `pca` [CNCF Prometheus Certified Associate](https://www.cncf.io/training/certification/pca/) 114-117,127-147 Public scope, exam format, five weights and links to the current curriculum and handbook.
- `lf` [Linux Foundation Prometheus Certified Associate](https://training.linuxfoundation.org/certification/prometheus-certified-associate/) 142-160,166-205,239-247 Level, all competencies, proctoring, prerequisites and duration.
- `pdf` [CNCF PCA exam curriculum PDF](https://raw.githubusercontent.com/cncf/curriculum/master/PCA_Curriculum.pdf) 9-62 Direct curriculum with five domain weights and 26 competencies.
- `curr` [CNCF PCA curriculum directory](https://raw.githubusercontent.com/cncf/curriculum/main/pca/README.md) 13-64 Current weight table and competency list.
- `repo` [CNCF curriculum index](https://raw.githubusercontent.com/cncf/curriculum/main/README.md) 22,30 Link to the PCA outline and CC BY 4.0+ license.
- `guide` [Linux Foundation multiple-choice instructions](https://docs.linuxfoundation.org/tc-docs/certification/important-instructions-mc) 7-11 Online delivery, 60 questions and 90 minutes. Only CNPA has the stated exception.
- `faq` [Linux Foundation multiple-choice FAQ](https://docs.linuxfoundation.org/tc-docs/certification/faq-mc) 105-124 Duration, passing score of at least 75%, scoring and language link.
- `lang` [Linux Foundation handbook language table](https://docs.linuxfoundation.org/tc-docs/certification/lf-handbook2/language) 13 PCA row confirms English.
- `bulletin` [Linux Foundation candidate handbook](https://docs.linuxfoundation.org/tc-docs/certification/lf-handbook2) 3-13 Handbook for PSI remote proctoring.
- `rules` [Linux Foundation exam rules and policies](https://docs.linuxfoundation.org/tc-docs/certification/lf-handbook2/exam-rules-and-policies) 15-41 Location, independent work and conduct during the exam.
- `terms` [Linux Foundation certification and confidentiality agreement](https://docs.linuxfoundation.org/tc-docs/certification/lf-cert-agreement) 34,53-63,101-107 Confidentiality, ownership and certification marks.
- `news` [CNCF announcements](https://www.cncf.io/announcements/) 114-143 Recent notices checked for changes to PCA.

### Releases, stability and change checks

- `distro` [Prometheus project downloads](https://prometheus.io/download/) 15,24,36 Prometheus 3.17.0, 3.13.7 LTS and Alertmanager 0.35.1.
- `life` [Prometheus release cycle](https://prometheus.io/docs/introduction/release-cycle/) 138-145 Prometheus 3.13 support window and limits.
- `stable` [Prometheus API stability policy](https://prometheus.io/docs/prometheus/latest/stability/) 115-137 Stable interfaces, service discovery exceptions and experimental exclusions.
- `tag` [Prometheus 3.17.0 release notes](https://raw.githubusercontent.com/prometheus/prometheus/v3.17.0/CHANGELOG.md) 5-44,294-297 Release changes to names, schema labels, features and query behavior.
- `atag` [Alertmanager 0.35.1 release notes](https://raw.githubusercontent.com/prometheus/alertmanager/v0.35.1/CHANGELOG.md) 7-38 Connection timeout fix, event changes and route inheritance clarification.
- `project` [Prometheus documentation license](https://raw.githubusercontent.com/prometheus/docs/main/LICENSE) 1-7 Apache License 2.0 for the project documentation repository.
- `promo` [Prometheus software license](https://raw.githubusercontent.com/prometheus/prometheus/main/LICENSE) 1-7 Apache License 2.0 for the monitoring server.
- `otspec` [OpenTelemetry specification status](https://opentelemetry.io/docs/specs/status/) 911-951 Status of tracing, metrics and logs.
- `otchange` [OpenTelemetry specification changelog](https://raw.githubusercontent.com/open-telemetry/opentelemetry-specification/main/CHANGELOG.md) 8-47,47-81 Unreleased changes separated from specification 1.64.0.
- `cnbase` [CNCF SRE introduction](https://www.cncf.io/blog/2020/07/17/site-reliability-engineering-sre-101-with-devops-vs-sre/) 129-136 Earlier budget terminology reviewed for conflict only.

### Signals and service levels

- `metric` [OpenTelemetry metrics](https://opentelemetry.io/docs/concepts/signals/metrics/) Metric aggregation across requests.
- `primer` [OpenTelemetry observability primer](https://opentelemetry.io/docs/concepts/observability-primer/) Choosing signals, user experience, logs and request paths.
- `logs` [OpenTelemetry logs data model](https://opentelemetry.io/docs/specs/otel/logs/data-model/) Event time, context, severity, event bodies and identifying resources.
- `trace` [OpenTelemetry traces](https://opentelemetry.io/docs/concepts/signals/traces/) Trace hierarchy, propagation, span events, links, status and kinds.
- `otapi` [OpenTelemetry tracing API](https://opentelemetry.io/docs/specs/otel/trace/api/) Parent context, root and child spans.
- `cnpractice` [CNCF SRE best practices](https://www.cncf.io/blog/2021/04/28/site-reliability-engineering-sre-best-practices/) Good and valid event counts, targets and consequences in agreements.
- `cnlevel` [CNCF service level objectives with Prometheus](https://www.cncf.io/blog/2020/11/13/a-guide-to-setting-up-kubernetes-service-level-objectives-slos-with-prometheus-and-linkerd/) Windows, allowed errors and remaining error budget.

### Collection, storage and exposition

- `basic` [Prometheus overview](https://prometheus.io/docs/introduction/overview/) Pull collection, architecture, autonomy and fidelity limits.
- `types` [Prometheus metric types](https://prometheus.io/docs/concepts/metric_types/) Counters, gauges, distributions and histogram sample types.
- `hist` [Prometheus histograms and summaries](https://prometheus.io/docs/practices/histograms/) Quantiles, aggregation, signed observations and thresholds.
- `push` [Prometheus Pushgateway guidance](https://prometheus.io/docs/practices/pushing/) Batch use, lifetime of pushed series and host metrics.
- `hsd` [Prometheus HTTP service discovery](https://prometheus.io/docs/prometheus/latest/http_sd/) Snapshots, refresh behavior and discovery formats.
- `cfg` [Prometheus server configuration](https://prometheus.io/docs/prometheus/latest/configuration/configuration/) Scrapes, relabeling, discovery, failure handling and inherited settings.
- `storage` [Prometheus storage](https://prometheus.io/docs/prometheus/latest/storage/) Recovery, local durability and retention.
- `fed` [Prometheus federation](https://prometheus.io/docs/prometheus/latest/federation/) Hierarchy, source series selection and transport.
- `agent` [Prometheus agent mode](https://prometheus.io/docs/prometheus/latest/prometheus_agent/) Forwarding samples and feature boundaries.
- `vers` [Prometheus 3 migration guide](https://prometheus.io/docs/prometheus/latest/migration/) Change to scrape Content-Type handling, checked against current configuration.
- `jobs` [Prometheus jobs and instances](https://prometheus.io/docs/concepts/jobs_instances/) Target identity and automatically generated scrape metrics.
- `model` [Prometheus data model](https://prometheus.io/docs/concepts/data_model/) Identity of series, sample types and labels.
- `fmt` [Prometheus exposition formats](https://prometheus.io/docs/instrumenting/exposition_formats/) Prometheus text format metadata, line syntax, ordering and timestamps.

### PromQL and instrumentation

- `query` [Prometheus querying basics](https://prometheus.io/docs/prometheus/latest/querying/basics/) Selectors, modifiers, evaluation time, staleness and graphing.
- `functions` [Prometheus query functions](https://prometheus.io/docs/prometheus/latest/querying/functions/) Rates, changes, prediction, time aggregation and histogram queries.
- `opers` [Prometheus query operators](https://prometheus.io/docs/prometheus/latest/querying/operators/) Boolean results, matching, set operations and aggregation.
- `appl` [Prometheus instrumentation practices](https://prometheus.io/docs/practices/instrumentation/) Event timestamps and metrics for serving, batch and pipeline workloads.
- `export` [Prometheus client library guidance](https://prometheus.io/docs/instrumenting/writing_clientlibs/) Collection, registration and behavior of metric interfaces.
- `node` [Prometheus Node Exporter guide](https://prometheus.io/docs/guides/node-exporter/) Sources of host operating system metrics.
- `multi` [Prometheus multi-target exporter guide](https://prometheus.io/docs/guides/multi-target-exporter/) Scrape and probe results, probe parameters, target identity and relabeling.
- `write` [Prometheus exporter guidance](https://prometheus.io/docs/instrumenting/writing_exporters/) Collection timing, caching, labels and failure reporting.
- `name` [Prometheus metric and label naming](https://prometheus.io/docs/practices/naming/) Units, metric scope, dimensions and cardinality.

### Dashboards and alerting

- `browse` [Prometheus expression browser](https://prometheus.io/docs/visualization/browser/) Ad hoc table and graph views.
- `graph` [Prometheus guide to Grafana](https://prometheus.io/docs/visualization/grafana/) Data source connection for a Prometheus dashboard.
- `rec` [Prometheus recording rules](https://prometheus.io/docs/prometheus/latest/configuration/recording_rules/) Configuration, validation, groups and precomputing a panel query.
- `hapi` [Prometheus HTTP API](https://prometheus.io/docs/prometheus/latest/querying/api/) Stable query endpoints, timestamps, intervals and responses.
- `arule` [Prometheus alerting rules](https://prometheus.io/docs/prometheus/latest/configuration/alerting_rules/) Pending and firing states, templates, annotations and synthetic series.
- `am` [Alertmanager overview](https://prometheus.io/docs/alerting/latest/alertmanager/) Notification processing, clustering, grouping, inhibition and silences.
- `amcfg` [Alertmanager configuration](https://prometheus.io/docs/alerting/latest/configuration/) Routing, inheritance, batching timers and inhibition conditions.
- `alert` [Prometheus alerting practices](https://prometheus.io/docs/practices/alerting/) Actionable pages for request traffic, pipelines, batches, capacity and monitoring.

## Current versions and change review

```source-review
[
  {
    "kind": "exam",
    "topic": "Current PCA outline and format",
    "authority": "https://www.cncf.io/training/certification/pca/",
    "crossCheck": "https://training.linuxfoundation.org/certification/prometheus-certified-associate/",
    "edition": "Live English PCA listing and linked unnumbered curriculum",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Both program pages list the same five weights and a proctored multiple-choice exam. The directory lists PCA and current CNCF notices show no superseding announcement."
  },
  {
    "kind": "exam",
    "topic": "Competencies and weighting",
    "authority": "https://raw.githubusercontent.com/cncf/curriculum/master/PCA_Curriculum.pdf",
    "crossCheck": "https://raw.githubusercontent.com/cncf/curriculum/main/pca/README.md",
    "edition": "PCA curriculum PDF linked by the CNCF curriculum index",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current curriculum directory and the linked PDF agree on all 26 competencies. Neither lists a mandatory product version or dated successor."
  },
  {
    "kind": "exam",
    "topic": "Exam length, delivery and passing score",
    "authority": "https://docs.linuxfoundation.org/tc-docs/certification/important-instructions-mc",
    "crossCheck": "https://docs.linuxfoundation.org/tc-docs/certification/faq-mc",
    "edition": "Linux Foundation multiple-choice instructions and FAQ",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "PCA follows the standard 60 questions and 90 minutes. The exception names only CNPA. The pass threshold is 75%. The handbook language table confirms English for PCA."
  },
  {
    "kind": "guidance",
    "topic": "Candidate materials and exam integrity",
    "authority": "https://docs.linuxfoundation.org/tc-docs/certification/lf-cert-agreement",
    "crossCheck": "https://docs.linuxfoundation.org/tc-docs/certification/lf-handbook2/exam-rules-and-policies",
    "edition": "Current Linux Foundation agreement and handbook",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The agreement protects examination content. Scope comes from the public curriculum and technical claims come from published documentation. Practice is for independent study outside the exam."
  },
  {
    "kind": "product",
    "topic": "Prometheus collection, exposition, data model and PromQL",
    "authority": "https://prometheus.io/download/",
    "crossCheck": "https://raw.githubusercontent.com/prometheus/prometheus/v3.17.0/CHANGELOG.md",
    "edition": "Prometheus 3.17.0",
    "checked": "2027-01-01",
    "effective": "2026-12-10",
    "outcome": "confirmed",
    "finding": "The download listing and release notes agree. New unquoted-name support, optional histogram conversions and schema metadata changes do not affect the ordinary names and explicit sample types used here."
  },
  {
    "kind": "product",
    "topic": "Prometheus 3.x compatibility and discovery",
    "authority": "https://prometheus.io/docs/prometheus/latest/stability/",
    "crossCheck": "https://prometheus.io/docs/introduction/release-cycle/",
    "edition": "Supported 3.x interfaces including 3.13 LTS",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The stability policy covers the query language, rules, ingestion format, stable v1 endpoints and file and HTTP discovery. The release calendar lists 3.13 as supported through July 2027. No experimental behavior is required."
  },
  {
    "kind": "product",
    "topic": "Scrape protocol migration",
    "authority": "https://prometheus.io/docs/prometheus/latest/configuration/configuration/",
    "crossCheck": "https://prometheus.io/docs/prometheus/latest/migration/",
    "edition": "Prometheus 3.x scrape configuration",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "A missing response Content-Type needs a configured fallback protocol under Prometheus 3. Exposition syntax is checked for its specified format separately from negotiation."
  },
  {
    "kind": "guidance",
    "topic": "Instrumentation, naming and distribution queries",
    "authority": "https://prometheus.io/docs/practices/instrumentation/",
    "crossCheck": "https://prometheus.io/docs/practices/histograms/",
    "edition": "Current Prometheus instrumentation and histogram guidance",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The project guidance distinguishes observations from counters and quantiles computed in a client from quantiles computed from buckets. Naming advice and recommended instrumentation are presented as practices."
  },
  {
    "kind": "product",
    "topic": "Dashboard queries and rule evaluation",
    "authority": "https://prometheus.io/docs/prometheus/latest/querying/api/",
    "crossCheck": "https://prometheus.io/docs/prometheus/latest/configuration/recording_rules/",
    "edition": "Prometheus v1 HTTP API and current rule definitions",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Dashboard practice uses stable instant and range queries and rule groups for repeated computations. Browser layout and menu versions are excluded."
  },
  {
    "kind": "product",
    "topic": "Notification grouping, routing and inhibition",
    "authority": "https://prometheus.io/docs/alerting/latest/configuration/",
    "crossCheck": "https://raw.githubusercontent.com/prometheus/alertmanager/v0.35.1/CHANGELOG.md",
    "edition": "Alertmanager 0.35.1",
    "checked": "2027-01-01",
    "effective": "2026-11-24",
    "outcome": "confirmed",
    "finding": "The current configuration documents the clarified route inheritance rules. The latest release fixes HTTP connection timeouts. Changes in the event recorder and optional integrations are outside scope."
  },
  {
    "kind": "standard",
    "topic": "Trace relationships and log fields",
    "authority": "https://opentelemetry.io/docs/specs/status/",
    "crossCheck": "https://raw.githubusercontent.com/open-telemetry/opentelemetry-specification/main/CHANGELOG.md",
    "edition": "OpenTelemetry specification 1.64.0",
    "checked": "2027-01-01",
    "effective": "2026-12-17",
    "outcome": "confirmed",
    "finding": "The status page supports stable tracing and logs. The changelog separates the December release from unreleased work. Claims use the published trace API and logs data model without SDK-specific extensions."
  },
  {
    "kind": "guidance",
    "topic": "Service indicators, targets and error budgets",
    "authority": "https://www.cncf.io/blog/2021/04/28/site-reliability-engineering-sre-best-practices/",
    "crossCheck": "https://www.cncf.io/blog/2020/11/13/a-guide-to-setting-up-kubernetes-service-level-objectives-slos-with-prometheus-and-linkerd/",
    "edition": "CNCF service-level guidance checked against the published budget formula",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "resolved",
    "finding": "The older article calls observed availability minus target the budget. That difference measures remaining percentage points. For a success SLI, use good events divided by valid events and define the original allowance as one minus target. Compute the share spent relative to that positive allowance over the same window. Exclude the ambiguous availability example in the best-practices article.",
    "conflict": "https://www.cncf.io/blog/2020/07/17/site-reliability-engineering-sre-101-with-devops-vs-sre/"
  }
]
```
