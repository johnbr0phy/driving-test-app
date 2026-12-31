# Google Cloud Professional Machine Learning Engineer

All questions are original. Tigertest prepares independent English practice for the standard global certification exam. This bank excludes renewal paths. No live, recalled or sample questions, training exercises or third-party preparation material were used.

## Sitting and scope

Checked 2026-12-31. The live directory lists Machine Learning Engineer separately from Data Engineer. The former covers model design, training, deployment, evaluation and monitoring. The latter is a separate credential for data workloads. Overlapping tools such as Dataflow and BigQuery belong here only where an ML engineer needs them. Google Cloud offers the standard exam in English and Japanese. This practice follows the linked English guide dated June 1, 2026. I found no later effective guide, retirement or replacement in the directory, exam page or certification notices. The 2027 label dates the practice edition. Google can change the exam at any time.

The standard certification exam allows two hours for 50 to 60 multiple-choice questions, with remote or test-center proctoring. The guide allows Python or SQL interpretation without directly testing coding. Google reports pass or fail and the public information gives no percentage cutoff. Use raw scores. The 200 practice items make four separate 50-item single-best-answer tests. The five training sets reuse those items. No claim about the exact official option count, item mix or passing score follows from these design choices.

The guide gives approximately 13%, 16%, 21%, 20%, 18% and 13%. Normalizing the sum of 101 by largest remainder gives 6, 8, 10, 10, 9 and 7 items per form, with monitoring taking the tie over low-code AI. The pools contain 24, 32, 40, 40, 36 and 28 items. The first training set joins the first two pools. Every form samples all 14 objectives. Before drafting, set manual review at 30 or more two-constraint scenarios per form. The automated case filter detects clinical subjects and cannot measure cloud scenarios. Keep stems within 22 words and options within eight.

## How to locate evidence

Each uppercase source code in the fact sheet maps to a page below. Follow the fragment after the code to the relevant heading or use the opening text or table where marked. The final phrase identifies the decision within that section. Several fragments mean the fact uses multiple passages. Product pages are living references. The posted revision dates below identify the versions read, and the dated review distinguishes a release from a page update.

## Exam scope and changes

- `CERT` [Professional Machine Learning Engineer certification](https://cloud.google.com/learn/certification/machine-learning-engineer), fetched 2026-12-31. Standard exam information, registration status, delivery, languages and transition to the new guide.
- `GUIDE` [Professional Machine Learning Engineer certification exam guide, English](https://services.google.com/fh/files/misc/professional_machine_learning_engineer_exam_guide_english_new.pdf), fetched 2026-12-31. June 1, 2026 guide. Page 1 covers code interpretation. Pages 1 to 5 give the six domains and 14 objectives.
- `UPDATES` [Gemini platform release notes](https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes), fetched 2026-12-31. Updated 2026-12-21. Platform changes, including the April 22 product name table, model retirements and upcoming cache pricing.
- `DIRECTORY` [Google Cloud certifications](https://cloud.google.com/learn/certification), fetched 2026-12-31. Professional certification listings for Machine Learning Engineer and Data Engineer.
- `SUPPORT` [Cloud Certification Help](https://support.google.com/cloud-certification/), fetched 2026-12-31. Official certification help index for policies, results and retirement checks.
- `FAQ` [Google Cloud Certification FAQs](https://support.google.com/cloud-certification/answer/9438208?hl=en), fetched 2026-12-31. Exam results section on pass or fail reporting and the distinction between a result and diagnostic feedback.
- `RETIRED` [Retired exams](https://support.google.com/cloud-certification/answer/15608994?hl=en), fetched 2026-12-31. How the owner signals retired exams and alternative credentials.
- `TERMS` [Google Cloud certification exam terms and conditions](https://cloud.google.com/certification/terms), fetched 2026-12-31. Exam content update policy and section 3 on confidential information.
- `DEPRECATIONS` [Vertex AI deprecations](https://docs.cloud.google.com/vertex-ai/docs/deprecations), fetched 2026-12-31. Updated 2026-12-10. Retirement register for Feature Store variants, older training products and Vertex Explainable AI.
- `RELEASE` [Vertex AI release notes](https://docs.cloud.google.com/vertex-ai/docs/release-notes), fetched 2026-12-31. Updated 2026-12-31. Workbench and Colab Enterprise release notices, including runtime updates. The December 27, 2023 Prediction notice conflicts with current quota guidance.
- `RENAME` [Introducing Gemini Enterprise Agent Platform](https://cloud.google.com/blog/products/ai-machine-learning/introducing-gemini-enterprise-agent-platform), fetched 2026-12-31. Google Cloud launch announcement dated April 22, 2026.
- `GEMINI` [Gemini platform](https://docs.cloud.google.com/gemini/platform), fetched 2026-12-31. Updated 2026-12-11. Current platform documentation index and service names.
- `STACK` [What's new with Google Data Cloud](https://cloud.google.com/blog/products/data-analytics/whats-new-with-google-data-cloud), fetched 2026-12-31. Data platform change announcements and current BigQuery terminology.
- `BRAND` [Google Brand Resource Center guidance](https://about.google/brand-resource-center/guidance/), fetched 2026-12-31. Plain text references and links to Google information.
- `TRADEMARK` [Trademark guidelines for proper usage](https://partnermarketinghub.withgoogle.com/brands/google/trademarks-and-terms/trademark-guidelines-for-proper-usage/), fetched 2026-12-31. Informational references, ownership, product identity and endorsement limits.
- `LICENSE` [Site Policies](https://developers.google.com/terms/site-policies), fetched 2026-12-31. Updated 2025-08-06. Google documentation licenses, excluded material and attribution for adaptations.
- `CC` [Creative Commons Attribution 4.0 International deed](https://creativecommons.org/licenses/by/4.0/), fetched 2026-12-31. Commercial reuse, attribution, modification and endorsement conditions.

## SQL, low-code services and foundation models

- `BQML` [Introduction to ML in BigQuery](https://docs.cloud.google.com/bigquery/docs/bqml-introduction), fetched 2026-12-31. Updated 2026-12-28. Model families, dry runs, imports, remote endpoints and registration.
- `AUTO` [Automatic feature preprocessing](https://docs.cloud.google.com/bigquery/docs/auto-preprocessing), fetched 2026-12-31. Updated 2026-12-10. Automatic imputation, dummy encoding and timestamp processing.
- `PREDICT` [The ML.PREDICT function](https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-predict), fetched 2026-12-31. Updated 2026-12-10. Prediction arguments and image input requirements.
- `TUNED` [The CREATE MODEL statement for fine-tuning Gemini Enterprise Agent Platform Gemini models](https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-create-remote-model-tuned), fetched 2026-12-31. Updated 2026-12-22. Supervised Gemini tuning from SQL, prompt and label columns, splits and endpoint location.
- `XREG` [The CREATE MODEL statement for ARIMA_PLUS_XREG models](https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-create-multivariate-time-series), fetched 2026-12-31. Updated 2026-12-10. External predictors, series identifiers, duplicate times and trend selection.
- `EXPLAIN` [BigQuery Explainable AI overview](https://docs.cloud.google.com/bigquery/docs/xai-overview), fetched 2026-12-31. Updated 2026-12-10. Native SQL explanations, weight uncertainty and attribution methods.
- `BQRELEASE` [BigQuery release notes](https://docs.cloud.google.com/bigquery/docs/release-notes), fetched 2026-12-31. Updated 2026-12-10. BigQuery ML function changes, new methods and notices affecting model support.
- `SPLIT` [Data splits for tabular data](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/tabular-data/data-splits), fetched 2026-12-31. Updated 2026-12-23. Chronological, manual and forecasting partitions.
- `GARDEN` [Open models overview](https://docs.cloud.google.com/gemini/platform/models/open-models/choose-serving-option), fetched 2026-12-31. Updated 2026-12-23. Managed, self-deployed and custom serving of open models.
- `CACHE` [Context caching overview](https://docs.cloud.google.com/gemini/platform/models/capabilities/context-caching), fetched 2026-12-31. Updated 2026-12-25. Prefix reuse, named context caches and retention.
- `GLOSS` [Creating and using glossaries (Advanced)](https://docs.cloud.google.com/translate/docs/advanced/glossary), fetched 2026-12-31. Updated 2026-12-10. Case matching and multilingual term files in Cloud Translation.
- `GLOSSNOTES` [Cloud Translation release notes](https://docs.cloud.google.com/translate/docs/release-notes), fetched 2026-12-31. Updated 2026-12-10. Glossary support changes across translation methods.
- `OCR` [Detect and extract text from images](https://docs.cloud.google.com/vision/docs/ocr), fetched 2026-12-31. Updated 2026-12-10. Document layout, language hints and OCR processing locations.
- `VISIONRELEASE` [Vision release notes](https://docs.cloud.google.com/vision/docs/release-notes), fetched 2026-12-31. Updated 2026-12-10. OCR model behavior and withdrawal of global forwarding to regional endpoints.

## Data preparation, collaboration and evaluation

- `PROCESS` [Dataflow overview](https://docs.cloud.google.com/dataflow/docs/overview), fetched 2026-12-31. Updated 2026-12-28. Apache Beam job portability, batch and stream support, reusable templates.
- `PROCESSNOTES` [Dataflow release notes](https://docs.cloud.google.com/dataflow/docs/release-notes), fetched 2026-12-31. Updated 2026-12-28. Dataflow updates and retirement of older interfaces.
- `FEATURES` [About Feature Store on Gemini Enterprise Agent Platform](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/featurestore/latest/overview), fetched 2026-12-31. Updated 2026-12-23. Registry, serving modes, offline data, regions and monitoring resources.
- `FEATUREDATA` [Prepare data source](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/featurestore/latest/prepare-data-source), fetched 2026-12-31. Updated 2026-12-23. Entity identifiers, timestamps and direct sourcing without a registry.
- `PRIVACY` [Transformation reference](https://docs.cloud.google.com/sensitive-data-protection/docs/transformations-reference), fetched 2026-12-31. Updated 2026-12-18. Date shifts, custom numeric buckets and identifier type substitution.
- `PRIVACYRELEASE` [Sensitive Data Protection release notes](https://docs.cloud.google.com/sensitive-data-protection/docs/release-notes), fetched 2026-12-31. Updated 2026-12-18. Changes to inspection and de-identification support.
- `TAB` [Best practices for creating tabular training data](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/tabular-data/bp-tabular), fetched 2026-12-31. Updated 2026-12-23. Training leakage, categorical and text handling, missing data and forecasting.
- `SHARING` [Manage access to a Colab Enterprise notebook](https://docs.cloud.google.com/colab/docs/manage-access-notebook), fetched 2026-12-31. Updated 2026-12-15. Notebook editing, execution rights and saved outputs in revisions.
- `COLAB` [Introduction to Colab Enterprise](https://docs.cloud.google.com/colab/docs/introduction), fetched 2026-12-31. Updated 2026-12-10. Credentials, scheduled results, access audit and reserved compute.
- `RUNTIMES` [Runtimes and runtime templates](https://docs.cloud.google.com/colab/docs/runtimes), fetched 2026-12-31. Updated 2026-12-10. Sharing, regional scope, file lifecycle and disk charges.
- `EXPTS` [Introduction to Gemini platform Experiments](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/experiments/intro-vertex-ai-experiments), fetched 2026-12-31. Updated 2026-12-23. Associating pipeline jobs with experiment runs.
- `LOG` [Manually log data to an experiment run](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/experiments/log-data), fetched 2026-12-31. Updated 2026-12-23. TensorBoard bindings and duplicate metric steps.
- `METADATA` [Introduction to Gemini platform ML Metadata](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/ml-metadata/introduction), fetched 2026-12-31. Updated 2026-12-23. Lineage events and grouping by context.
- `METRICS` [Evaluate AutoML classification and regression models](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/tabular-data/classification-regression/evaluate-model), fetched 2026-12-31. Updated 2026-12-23. Classification and regression metric interpretation.
- `JUDGE` [Define your evaluation metrics](https://docs.cloud.google.com/gemini/platform/models/evaluation/define-metrics), fetched 2026-12-31. Updated 2026-12-23. Adaptive and fixed rubrics, grounding, reference metrics and custom scoring.
- `LLMJUDGE` [Evaluate a judge model](https://docs.cloud.google.com/gemini/platform/models/evaluation/judge-models), fetched 2026-12-31. Updated 2026-12-23. Human preferences and multiple-class balanced accuracy.

## Training, tuning and accelerators

- `STORAGE` [Data preparation overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/training/data-preparation-overview), fetched 2026-12-31. Updated 2026-12-23. Training storage, preprocessing, managed datasets and BigQuery logging.
- `TRAINING` [Serverless training overview](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/training/overview), fetched 2026-12-31. Updated 2026-12-23. Training images, jobs and training pipelines.
- `CODE` [Prepare training code](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/training/code-requirements), fetched 2026-12-31. Updated 2026-12-29. Cloud access, durable output paths, restart safety, metrics and GPU requirements.
- `HYPER` [Overview of hyperparameter tuning](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/training/hyperparameter-tuning-overview), fetched 2026-12-31. Updated 2026-12-23. Parameter ranges, scale, dependencies and search algorithms.
- `GEMTUNE` [About supervised fine-tuning for Gemini models](https://docs.cloud.google.com/gemini/platform/models/capabilities/tuning/supervised-tuning), fetched 2026-12-31. Updated 2026-12-25. Suitability of supervised Gemini tuning.
- `TUNESET` [Prepare supervised fine-tuning data for Gemini models](https://docs.cloud.google.com/gemini/platform/models/capabilities/tuning/supervised-tuning/prepare-data), fetched 2026-12-31. Updated 2026-12-23. File format, storage and prompt consistency.
- `DIST` [Distributed training](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/training/distributed-training), fetched 2026-12-31. Updated 2026-12-29. Pool roles, collective communication, reduction hosts and discovery.
- `ARCH` [TPU architecture](https://docs.cloud.google.com/tpu/docs/system-architecture-tpu-vm), fetched 2026-12-31. Updated 2026-12-17. TPU architecture, three-dimensional topologies and slice boundaries.
- `TPU` [Scale a model on TPUs](https://docs.cloud.google.com/tpu/docs/scaling-model-on-tpus), fetched 2026-12-31. Updated 2026-12-17. Communication bottlenecks in sharded training.
- `PARALLEL` [Training on TPU slices](https://docs.cloud.google.com/tpu/docs/training-on-tpu-pods), fetched 2026-12-31. Updated 2026-12-17. Core count, batch size and training steps.
- `TPUNOTES` [Cloud TPU release notes](https://docs.cloud.google.com/tpu/docs/release-notes), fetched 2026-12-31. Updated 2026-12-17. Changes to TPU generations and Multislice support.

## Serving and scaling

- `INFERENCE` [Overview of getting inferences on Gemini platform](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions), fetched 2026-12-31. Updated 2026-12-23. Batch and local serving, registration and forecast deployment.
- `BATCH` [Get batch inferences from a custom trained model](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/get-batch-predictions), fetched 2026-12-31. Updated 2026-12-23. Replica allocation, storage locations, data layout and service accounts.
- `CONTAINERS` [Custom container requirements for inference](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/custom-container-requirements), fetched 2026-12-31. Updated 2026-12-29. Startup, health checks, response data, repository permissions and model artifacts.
- `ROUTINES` [Custom inference routines](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/custom-prediction-routines), fetched 2026-12-31. Updated 2026-12-23. Custom inference processing and request handling.
- `REGISTRY` [Model versioning with Model Registry](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/model-registry/versioning), fetched 2026-12-31. Updated 2026-12-23. Parent selection when importing a new model version.
- `ALIAS` [How to use model version aliases](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/model-registry/model-alias), fetched 2026-12-31. Updated 2026-12-23. Version alias assignment and resolution.
- `DEPLOY` [Deploy a model by using the gcloud CLI or Gemini Enterprise API](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/deploy-model-api), fetched 2026-12-31. Updated 2026-12-23. Incoming deployment identifiers and traffic shares. Exclude GPU scaling advice.
- `NETWORK` [Choose an endpoint type](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/choose-endpoint-type), fetched 2026-12-31. Updated 2026-12-23. Endpoint isolation, perimeters, traffic splits and protocols.
- `SCALE` [Scale inference nodes by using autoscaling](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/autoscaling), fetched 2026-12-31. Updated 2026-12-23. Deployment progress, disputed quota guidance, scaling targets, response lag and mutation.

## Pipeline design, orchestration and delivery

- `PIPE` [Introduction to Gemini Enterprise Agent Platform Pipelines](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/pipelines/introduction), fetched 2026-12-31. Updated 2026-12-23. Service selection, dependency graph, compilation, lineage and costs.
- `FLOW` [Managed Airflow overview](https://docs.cloud.google.com/composer/docs/composer-3/composer-overview), fetched 2026-12-31. Updated 2026-12-21. Managed Airflow storage, zones, packages, triggers and hybrid workflows.
- `FLOWNOTES` [Managed Service for Apache Airflow release notes](https://docs.cloud.google.com/composer/docs/release-notes), fetched 2026-12-31. Updated 2026-12-21. Managed Airflow naming, orchestration availability and generation transitions.
- `TEMPLATE` [Create, upload, and use a pipeline template](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/pipelines/create-pipeline-template), fetched 2026-12-31. Updated 2026-12-23. Publishing and reading versioned pipeline templates.
- `FAIL` [Configure failure policy](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/pipelines/configure-failure-policy), fetched 2026-12-31. Updated 2026-12-23. Artifact root and failure policy.
- `REUSE` [Configure execution caching](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/pipelines/configure-caching), fetched 2026-12-31. Updated 2026-12-23. Cache identity, scope, bypass and invalidation.
- `RETRY` [Configure retries for a pipeline task](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/pipelines/configure-retries), fetched 2026-12-31. Updated 2026-12-23. Compile-time retry configuration and backoff.
- `SCHEDULE` [Schedule a pipeline run with scheduler API](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/pipelines/schedule-pipeline-run), fetched 2026-12-31. Updated 2026-12-23. Scheduling, concurrency, queue changes and backfilling.
- `MLOPS` [MLOps: Continuous delivery and automation pipelines in machine learning](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning), fetched 2026-12-31. Updated 2026-12-09. Validation, training triggers, build and deployment checks and serving consistency.
- `CD` [About custom targets](https://docs.cloud.google.com/deploy/docs/custom-targets), fetched 2026-12-31. Updated 2026-12-10. Custom deployment targets for canary releases.
- `CDNOTES` [Cloud Deploy release notes](https://docs.cloud.google.com/deploy/docs/release-notes), fetched 2026-12-31. Updated 2026-12-10. Custom target support and delivery changes.
- `CI` [Overview of Cloud Build](https://docs.cloud.google.com/build/docs/overview), fetched 2026-12-31. Updated 2026-12-10. Build step isolation and communication.
- `CINOTES` [Cloud Build release notes](https://docs.cloud.google.com/build/docs/release-notes), fetched 2026-12-31. Updated 2026-12-10. Cloud Build revision and runtime notices.

## Monitoring, responsible AI and safeguards

- `ARMOR` [Model Armor overview](https://docs.cloud.google.com/model-armor/overview), fetched 2026-12-31. Updated 2026-12-18. Connectivity, thresholds, policies, template inheritance and enforcement.
- `ARMORNOTES` [Model Armor release notes](https://docs.cloud.google.com/model-armor/release-notes), fetched 2026-12-31. Updated 2026-12-18. Filter promotions and regional exceptions.
- `SAFETY` [Safety and content filters](https://docs.cloud.google.com/gemini/platform/models/capabilities/configure-safety-filters), fetched 2026-12-31. Updated 2026-12-23. Harm scoring, response metadata and filtered prompts.
- `GLOSSARY` [Machine Learning Glossary](https://developers.google.com/machine-learning/glossary), fetched 2026-12-31. Updated 2026-12-11. Data and model parallelism, A/B tests, group fairness, measurement bias and concept drift.
- `SKEW` [Introduction to Model Monitoring](https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/model-monitoring/overview), fetched 2026-12-31. Updated 2026-12-29. Endpoint feature monitoring and the definitions of output and attribution drift.

## Limits and review dates

- The guide uses Gemini Enterprise Agent Platform, often shortened to Agent Platform. Current technical pages also use Gemini platform and retain some Vertex AI resource names. Use the guide for product names, the product reference for behavior and the release notes for transitions. Use Managed Service for Apache Airflow or Managed Airflow where older links say Cloud Composer.
- Omit expiring model identifiers, prices, quotas expressed as fixed limits, accelerator inventories, retired APIs and migration instructions. Exclude older Workbench notebooks, AutoML product lines listed for retirement, Dataflow SQL, preview rolling deployments, preview scale-to-zero and preview-only monitoring promises. Model Monitoring v1 is the generally available endpoint product in the consulted reference. References to output and attribution drift describe the concepts only.
- Recheck Gemini cache controls on January 12, 2027 and Model Armor filter promotion by January 15, 2027. No costs, alias versions or default thresholds are tested. Recheck on February 17, 2027 for the announced closure of Feature Store (Legacy) and Optimized online serving, and on March 16, 2027 for Vertex Explainable AI. Exclude all three products. The separate native BigQuery ML explanation functions are documented independently. Current Feature Store decisions concern BigQuery source data and Bigtable serving.
- Omit both competing rules about custom serving quota. The autoscaling page bases quota on maximum replica counts, while the Vertex Prediction release notice dated December 27, 2023 says quota now follows actual compute use. No dated reversal appeared in the feeds reviewed. Neither rule is used in the questions.
- The tuned model SQL reference gives incompatible defaults for MAX_ITERATIONS and conflicting descriptions of sequential split allocation. Omit both points. The tabular evaluation page gives an inconsistent false positive denominator. Omit it and avoid inconsistent equalized odds wording. Use the glossary definitions for demographic parity, equality of opportunity and predictive parity. For scaling and drift, see the review decisions below.

## Credit

Google created and shared the technical documentation linked above. Portions of this page are modifications based on work created and shared by Google and used according to terms described in the [Creative Commons 4.0 Attribution License](https://creativecommons.org/licenses/by/4.0/). Tigertest selected and summarized the technical facts in its own words. This credit applies to pages carrying the CC BY 4.0 notice, subject to their stated exceptions. No code, visual assets, third-party examples or exam materials are reproduced. The license excludes trademarks. Google Cloud and Gemini are trademarks of Google LLC. Names identify the products and certification for study. Google has no affiliation with Tigertest and does not endorse this material.

## Current source review

```source-review
[
  {
    "kind": "exam",
    "topic": "Standard Professional Machine Learning Engineer exam, global English",
    "authority": "https://services.google.com/fh/files/misc/professional_machine_learning_engineer_exam_guide_english_new.pdf",
    "crossCheck": "https://cloud.google.com/learn/certification/machine-learning-engineer",
    "edition": "June 1 English guide, sections 1 to 6",
    "checked": "2026-12-31",
    "effective": "2026-06-01",
    "outcome": "confirmed",
    "finding": "The live exam page links this guide after the platform transition. It still advertises two hours and 50 to 60 multiple-choice questions. The six sections cover low-code AI through monitoring."
  },
  {
    "kind": "exam",
    "topic": "Certification identity and status",
    "authority": "https://cloud.google.com/learn/certification/machine-learning-engineer",
    "crossCheck": "https://cloud.google.com/learn/certification",
    "edition": "Current professional certification listings",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The directory links separate exams for data engineering and ML engineering. The ML page accepts registration and shows the standard exam and a separate renewal path. Neither it nor the retirement guidance identifies a replacement."
  },
  {
    "kind": "guidance",
    "topic": "Reporting and practice scoring",
    "authority": "https://support.google.com/cloud-certification/answer/9438208?hl=en",
    "crossCheck": "https://cloud.google.com/learn/certification/machine-learning-engineer",
    "edition": "Certification FAQ, exam results",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The FAQ confirms pass or fail reporting without numeric scores. The standard exam page publishes no numerical pass threshold. Use raw practice scores."
  },
  {
    "kind": "guidance",
    "topic": "Confidentiality and updates",
    "authority": "https://cloud.google.com/certification/terms",
    "crossCheck": "https://support.google.com/cloud-certification/",
    "edition": "Certification terms, content updates and section 3",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The public certification program can change exam content and treats exam material as confidential. Use public scope and product facts only."
  },
  {
    "kind": "guidance",
    "topic": "Descriptive use of product names",
    "authority": "https://about.google/brand-resource-center/guidance/",
    "crossCheck": "https://partnermarketinghub.withgoogle.com/brands/google/trademarks-and-terms/trademark-guidelines-for-proper-usage/",
    "edition": "Brand Resource Center and trademark guidelines",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Informational references in plain text are permitted under the brand rules. Use accurate spelling, independent branding and a clear disclaimer."
  },
  {
    "kind": "guidance",
    "topic": "Documentation attribution",
    "authority": "https://developers.google.com/terms/site-policies",
    "crossCheck": "https://creativecommons.org/licenses/by/4.0/",
    "edition": "Google Developers Site Policies and page-specific notices",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Technical sources carry a CC BY 4.0 notice. Credit Google, link to the primary pages, describe changes and exclude code, marks, exam materials and images from the adaptation."
  },
  {
    "kind": "product",
    "topic": "Agent Platform naming",
    "authority": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes",
    "crossCheck": "https://cloud.google.com/blog/products/ai-machine-learning/introducing-gemini-enterprise-agent-platform",
    "edition": "April 22 platform transition and June exam terminology",
    "checked": "2026-12-31",
    "effective": "2026-04-22",
    "outcome": "confirmed",
    "finding": "The product table maps the Vertex AI service family to Agent Platform. The launch notice and linked English guide confirm the name. Current support pages also say Gemini platform."
  },
  {
    "kind": "product",
    "topic": "Lifecycle limits",
    "authority": "https://docs.cloud.google.com/vertex-ai/docs/deprecations",
    "crossCheck": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes",
    "edition": "Vertex AI deprecation register and platform change log",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The register names two Feature Store shutdowns in February 2027 and Vertex Explainable AI in March. No item depends on any of them or on an expiring model version."
  },
  {
    "kind": "product",
    "topic": "BigQuery ML selection and prediction",
    "authority": "https://docs.cloud.google.com/bigquery/docs/bqml-introduction",
    "crossCheck": "https://docs.cloud.google.com/bigquery/docs/release-notes",
    "edition": "BigQuery ML model family, automatic preprocessing and ML.PREDICT references",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current SQL references cover clustering, recommendations, data transformation, inference and registration. The release feed adds other options but does not retire these operations."
  },
  {
    "kind": "product",
    "topic": "Gemini tuning from BigQuery",
    "authority": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-create-remote-model-tuned",
    "crossCheck": "https://docs.cloud.google.com/bigquery/docs/release-notes",
    "edition": "GoogleSQL remote tuned model reference",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The reference distinguishes supervised tuning, custom and random splits and processing location restrictions. Exclude disputed iteration defaults and sequential allocation as well as specific model IDs."
  },
  {
    "kind": "product",
    "topic": "Time series with external predictors",
    "authority": "https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-create-multivariate-time-series",
    "crossCheck": "https://docs.cloud.google.com/bigquery/docs/release-notes",
    "edition": "GoogleSQL ARIMA_PLUS_XREG reference",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The training pipeline and series identifiers remain documented. New built-in forecasting options do not change the specified model's behavior."
  },
  {
    "kind": "product",
    "topic": "Interpretability in SQL",
    "authority": "https://docs.cloud.google.com/bigquery/docs/xai-overview",
    "crossCheck": "https://docs.cloud.google.com/vertex-ai/docs/deprecations",
    "edition": "BigQuery Explainable AI functions and model table",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The separate BigQuery functions are documented for supported SQL-trained models. The announced Vertex Explainable AI shutdown concerns the Vertex APIs. Avoid those APIs."
  },
  {
    "kind": "product",
    "topic": "AutoML tabular modeling",
    "authority": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/tabular-data/data-splits",
    "crossCheck": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes",
    "edition": "Tabular splits and training guidance",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Agent Platform still documents both tabular prediction and forecasting. Distinguish time splits for classifiers from horizon-aware forecast splits. Exclude deprecated AutoML product lines."
  },
  {
    "kind": "product",
    "topic": "Open-model inference options",
    "authority": "https://docs.cloud.google.com/gemini/platform/models/open-models/choose-serving-option",
    "crossCheck": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes",
    "edition": "Open models serving overview",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The live serving guide compares managed access, deployment in a project and custom serving. The release feed changes the model catalog, so restrict the decision to supported models."
  },
  {
    "kind": "product",
    "topic": "Gemini context reuse",
    "authority": "https://docs.cloud.google.com/gemini/platform/models/capabilities/context-caching",
    "crossCheck": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes",
    "edition": "Context caching API and release notices",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current service distinguishes implicit and explicit caches. The January 12, 2027 control and price changes affect particular models. Avoid price, supported model lists and fixed retention periods."
  },
  {
    "kind": "product",
    "topic": "Translation glossaries",
    "authority": "https://docs.cloud.google.com/translate/docs/advanced/glossary",
    "crossCheck": "https://docs.cloud.google.com/translate/docs/release-notes",
    "edition": "Cloud Translation Advanced glossary formats",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The release feed expands glossary support. Current format and case-handling instructions still apply to the cited term sets."
  },
  {
    "kind": "product",
    "topic": "Vision document recognition",
    "authority": "https://docs.cloud.google.com/vision/docs/ocr",
    "crossCheck": "https://docs.cloud.google.com/vision/docs/release-notes",
    "edition": "Cloud Vision OCR features",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The release notes address model output changes. The current feature page still specifies document structure, language hints and OCR location controls."
  },
  {
    "kind": "product",
    "topic": "Beam preprocessing on Dataflow",
    "authority": "https://docs.cloud.google.com/dataflow/docs/overview",
    "crossCheck": "https://docs.cloud.google.com/dataflow/docs/release-notes",
    "edition": "Dataflow overview and production releases",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The unified batch and streaming runner supports Beam pipelines and templates. Exclude old Dataflow SQL workflows."
  },
  {
    "kind": "product",
    "topic": "Sensitive inputs",
    "authority": "https://docs.cloud.google.com/sensitive-data-protection/docs/transformations-reference",
    "crossCheck": "https://docs.cloud.google.com/sensitive-data-protection/docs/release-notes",
    "edition": "Sensitive Data Protection transformation reference",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The live transformation table includes date shifts, custom bucketing and replacement by type. New inspection and de-identification formats do not replace these transforms."
  },
  {
    "kind": "product",
    "topic": "Current Feature Store architecture",
    "authority": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/featurestore/latest/overview",
    "crossCheck": "https://docs.cloud.google.com/vertex-ai/docs/deprecations",
    "edition": "Agent Platform Feature Store, latest source and registry documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Current BigQuery source, registration, monitoring and Bigtable guidance remains applicable. Remove Legacy, Optimized online serving and decisions requiring those capabilities."
  },
  {
    "kind": "product",
    "topic": "Colab Enterprise collaboration",
    "authority": "https://docs.cloud.google.com/colab/docs/introduction",
    "crossCheck": "https://docs.cloud.google.com/vertex-ai/docs/release-notes",
    "edition": "Notebook access and runtime documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Runtime image and package updates appear in the release feed. Use user identity, runtime isolation and notebook sharing rules, without fixing a runtime or framework version."
  },
  {
    "kind": "product",
    "topic": "Experiments and ML Metadata",
    "authority": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/experiments/intro-vertex-ai-experiments",
    "crossCheck": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes",
    "edition": "Agent Platform Experiments, logging and metadata",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Platform naming changes retain experiment tracking. The linked experiment and metadata references govern grouped runs, time-series storage and lineage."
  },
  {
    "kind": "product",
    "topic": "Predictive model evaluation",
    "authority": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/tabular-data/classification-regression/evaluate-model",
    "crossCheck": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes",
    "edition": "AutoML classification and regression metric table",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current tabular reference supports comparative error metrics. Omit its inconsistent false positive denominator and stick to the documented loss, F1, RMSE and MAPE behavior."
  },
  {
    "kind": "product",
    "topic": "Generative model evaluation",
    "authority": "https://docs.cloud.google.com/gemini/platform/models/evaluation/define-metrics",
    "crossCheck": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes",
    "edition": "Evaluation rubrics and judge evaluation references",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The release table tracks evaluation service renaming. The metric references still separate human calibration, static and adaptive rubrics, reference overlap, grounding and row-specific evaluation."
  },
  {
    "kind": "product",
    "topic": "Custom training and storage",
    "authority": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/training/overview",
    "crossCheck": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes",
    "edition": "Serverless training, preparation, training code and tuning references",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Current service pages retain managed and custom training options, distributed jobs and hyperparameter tuning. Use job contracts and supported frameworks without image names or SDK versions."
  },
  {
    "kind": "product",
    "topic": "Supervised Gemini tuning",
    "authority": "https://docs.cloud.google.com/gemini/platform/models/capabilities/tuning/supervised-tuning",
    "crossCheck": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes",
    "edition": "Supervised tuning and data preparation references",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The release log also mentions other tuning methods. The supervised reference governs labeled examples, prompt consistency and JSON Lines files in Cloud Storage."
  },
  {
    "kind": "product",
    "topic": "Accelerators and distributed training",
    "authority": "https://docs.cloud.google.com/tpu/docs/system-architecture-tpu-vm",
    "crossCheck": "https://docs.cloud.google.com/tpu/docs/release-notes",
    "edition": "Cloud TPU architecture and scaling guides",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The TPU release feed documents generation changes and Multislice support. Use topology, communications and batch scaling principles independent of any expiring hardware choice."
  },
  {
    "kind": "product",
    "topic": "Batch and online inference",
    "authority": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions",
    "crossCheck": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes",
    "edition": "Agent Platform inference overview, batch input and container guides",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current references cover batch jobs, local tests, deployment paths, custom containers and request processing. Apply contracts only to their specified serving method."
  },
  {
    "kind": "product",
    "topic": "Versioning and rollout",
    "authority": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/model-registry/versioning",
    "crossCheck": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes",
    "edition": "Agent Platform Model Registry and deployment API",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The name transition includes Model Registry. Current upload and alias controls govern versions. The deployment guide describes splitting endpoint traffic separately."
  },
  {
    "kind": "product",
    "topic": "Inference endpoint selection",
    "authority": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/choose-endpoint-type",
    "crossCheck": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes",
    "edition": "Online endpoint type comparison",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The service table distinguishes public access, dedicated connections, network perimeters, protocols and traffic splitting. Avoid changing timeout, payload and throughput limits."
  },
  {
    "kind": "product",
    "topic": "Online replica settings and policy",
    "authority": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/autoscaling",
    "crossCheck": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes",
    "edition": "Autoscaling reference, target configuration and scaling behavior",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "resolved",
    "finding": "The CLI deployment example says GPU node counts stay fixed. The autoscaling reference describes scaling by the higher resource utilization. Omit GPU scaling behavior entirely. Use the dedicated autoscaling reference for replica bounds, request targets, utilization calculations and mutations.",
    "conflict": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/deploy-model-api"
  },
  {
    "kind": "product",
    "topic": "Custom serving quota dispute",
    "authority": "https://docs.cloud.google.com/vertex-ai/docs/release-notes",
    "crossCheck": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes",
    "edition": "Vertex Prediction change dated December 27, 2023, compared with current autoscaling guidance",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "resolved",
    "finding": "The dated change bases quota on actual use while the scaling guide uses maximum replica counts. The platform feed supplies no dated reversal. Exclude both rules because the current behavior cannot be established.",
    "conflict": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/predictions/autoscaling"
  },
  {
    "kind": "product",
    "topic": "Pipeline orchestration and scheduling",
    "authority": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/pipelines/introduction",
    "crossCheck": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes",
    "edition": "Agent Platform Pipelines and task configuration guides",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The name table retains Pipelines. Current service documentation covers compiled templates, lineage, task dependencies, failure policy, caching, retries and schedule changes."
  },
  {
    "kind": "product",
    "topic": "Managed Apache Airflow integration",
    "authority": "https://docs.cloud.google.com/composer/docs/composer-3/composer-overview",
    "crossCheck": "https://docs.cloud.google.com/composer/docs/release-notes",
    "edition": "Managed Airflow architecture and production change notices",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Cloud Composer became Managed Service for Apache Airflow. The release feed confirms orchestration pipelines reached general availability. Exclude Gen 2 image schedules and version-specific defaults."
  },
  {
    "kind": "guidance",
    "topic": "Model validation, retraining and delivery",
    "authority": "https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning",
    "crossCheck": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/pipelines/introduction",
    "edition": "Cloud Architecture Center MLOps workflow",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current reference architecture names Agent Platform Pipelines, Cloud Build and deployment services. Use its schema, slice, runtime and delivery checks. Use separate glossary guidance for drift terminology."
  },
  {
    "kind": "product",
    "topic": "Build execution",
    "authority": "https://docs.cloud.google.com/build/docs/overview",
    "crossCheck": "https://docs.cloud.google.com/build/docs/release-notes",
    "edition": "Cloud Build step execution documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The build configuration reference still specifies containers on a shared local network. No choice depends on a builder image or trigger default."
  },
  {
    "kind": "product",
    "topic": "Custom release targets",
    "authority": "https://docs.cloud.google.com/deploy/docs/custom-targets",
    "crossCheck": "https://docs.cloud.google.com/deploy/docs/release-notes",
    "edition": "Cloud Deploy custom deployment strategies",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Target support includes custom canaries under the renderer and deployer constraints. Avoid pinning release-tool or manifest versions."
  },
  {
    "kind": "product",
    "topic": "AI filtering and enforcement",
    "authority": "https://docs.cloud.google.com/model-armor/overview",
    "crossCheck": "https://docs.cloud.google.com/model-armor/release-notes",
    "edition": "Model Armor templates, enforcement and floor settings",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The announced promotion by January 15, 2027 changes a filter alias with a regional exception. Use policy and integration semantics independent of the alias."
  },
  {
    "kind": "product",
    "topic": "Gemini safety decisions",
    "authority": "https://docs.cloud.google.com/gemini/platform/models/capabilities/configure-safety-filters",
    "crossCheck": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes",
    "edition": "Safety and content filter API",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The API distinguishes prompt feedback, response termination and harm scores. Use explicit configurable policies and exclude model-specific defaults."
  },
  {
    "kind": "guidance",
    "topic": "Fairness, metrics and measurement",
    "authority": "https://developers.google.com/machine-learning/glossary",
    "crossCheck": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/tabular-data/classification-regression/evaluate-model",
    "edition": "Google Machine Learning Glossary, classification and responsible AI entries",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The glossary distinguishes rates by denominators and supplies the fairness criteria. Apply those definitions to the classification metrics. Avoid equalized odds and the disputed denominator."
  },
  {
    "kind": "product",
    "topic": "Monitoring endpoint inputs",
    "authority": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/model-monitoring/overview",
    "crossCheck": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/release-notes",
    "edition": "Model Monitoring v1 endpoint overview",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The reference labels v1 generally available and v2 Preview. Use v1 for endpoint configuration, numerical and categorical distances and monitoring windows. Discuss output and attribution drift as concepts only."
  },
  {
    "kind": "guidance",
    "topic": "Distinguishing input and concept drift",
    "authority": "https://developers.google.com/machine-learning/glossary",
    "crossCheck": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/model-monitoring/overview",
    "edition": "Machine Learning Glossary, concept drift",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "resolved",
    "finding": "The MLOps workflow calls a feature distribution change concept drift. The glossary defines a change in the relationship between features and labels. Use that definition for concept drift and the service reference for input drift because each directly defines the relevant term.",
    "conflict": "https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning"
  }
]
```
