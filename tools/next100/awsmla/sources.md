# AWSMLA sources (AWS Certified Machine Learning Engineer - Associate)

Every question in this bank is original, written by Tigertest from the fact sheet in `facts.py`.
No question copies or rewords AWS's sample questions, official practice question sets, exam prep
courses or any commercial prep. Facts are read from AWS's own pages only (aws.amazon.com and
docs.aws.amazon.com); prep sites returned by searches (Tutorials Dojo, Pluralsight, k21academy,
Educative and similar) were not used to confirm anything.

## Exam status and version

- AWS Certification: AWS Certified Machine Learning Engineer - Associate (exam overview page)
  https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/
  fetched 2026-12-12 (stored copy retrieved 2026-12-07). Gave:
  - MLA-C01 (current): 65 questions, multiple choice and multiple response, 130 minutes, Pearson
    VUE test center or online proctored, valid 3 years. "The last day to take the current exam
    (MLA-C01) in English is September 28, 2026." MLA-C01 stays available in Japanese, Korean
    and Simplified Chinese until MLA-C02 reaches general availability.
  - MLA-C02 (updated): beta registration opened 2026-09-01, beta delivery began 2026-09-29,
    English only in beta; 85 questions, multiple choice and multiple response, 170 minutes,
    3 years; the page's table shows the code ME1-C02 for the beta. GA registration and delivery
    dates "TBD". Beta results typically within 5 business days.
  - Decision: MLA-C01 is retired in English and MLA-C02 is the live English version, so this
    bank follows the MLA-C02 exam guide (see the outline section).

## Outline (MLA-C02 exam guide)

- AWS Certified Machine Learning Engineer - Associate (MLA-C02) exam guide, overview page
  https://docs.aws.amazon.com/aws-certification/latest/machine-learning-engineer-associate-02/machine-learning-engineer-associate-02.html
  fetched 2026-12-12 (stored copy 2026-12-11). The page gives no version number or date.
  Gave: question types (multiple choice, one correct of four; multiple response, two or more
  correct of five or more; ordering and matching are not mentioned), 50 scored and 15 unscored
  questions, scaled score 100 to 1,000, minimum passing score 720, compensatory scoring,
  unanswered counted wrong, no penalty for guessing. Domains: 1 Data Preparation for ML and AI
  28%; 2 ML Model and Foundation Model (FM) Development 24%; 3 Deployment and Orchestration of ML
  and AI Workflows 24%; 4 Operating, Monitoring, and Securing ML and AI Solutions 24%.
- Domain 1 page
  https://docs.aws.amazon.com/aws-certification/latest/machine-learning-engineer-associate-02/machine-learning-engineer-associate-02-domain1.html
  fetched 2026-12-12. Task 1.1 collect and store data (S3, EBS, EFS, RDS, DynamoDB, OpenSearch;
  storage decisions; streaming with Kinesis, Flink, Kafka; Parquet, JSON, CSV, ORC; merging with
  Glue and Spark; vector stores OpenSearch, RDS pgvector, S3; text, image, audio data; Feature
  Store ingestion). Task 1.2 transformation and feature engineering (Glue, DataBrew, EMR Spark,
  Data Wrangler; Feature Store; streaming transforms with Lambda and Spark; scaling,
  standardization, splitting, binning, log transform, normalization; embedding models;
  tokenization; RAG chunking and metadata; masking and anonymizing; data for FM fine-tuning,
  continued pre-training and distillation). Task 1.3 data quality and bias (DataBrew, Glue Data
  Quality; labeling; dataset splitting, shuffling, augmentation; bias metrics; class imbalance;
  prompt-response pair validation; outliers, imputation, deduplication).
- Domain 2 page
  https://docs.aws.amazon.com/aws-certification/latest/machine-learning-engineer-associate-02/machine-learning-engineer-associate-02-domain2.html
  fetched 2026-12-12. Task 2.1 modeling approach (Bedrock FM selection, fine-tuning strategy,
  model and algorithm choice, managed vs custom, RAG patterns, cost and latency tradeoffs,
  Textract, Rekognition, Comprehend, Transcribe). Task 2.2 training (SageMaker AI built-in
  algorithms, script mode, automatic model tuning, early stopping, distributed training,
  overfitting, underfitting, catastrophic forgetting, ensembles, epochs, steps, batch size,
  prompt engineering, retrieval and embedding tuning). Task 2.3 evaluation (MLflow on SageMaker
  AI, Bedrock evaluations, Prompt Management; baselines and drift; shadow variants; explaining
  outputs; convergence; human evaluation; BLEU, ROUGE, BERTScore, semantic similarity;
  LLM-as-a-judge; RAG retrieval monitoring).
- Domain 3 page
  https://docs.aws.amazon.com/aws-certification/latest/machine-learning-engineer-associate-02/machine-learning-engineer-associate-02-domain3.html
  fetched 2026-12-12. Task 3.1 deployment infrastructure (compute and targets, multi-model and
  multi-container, real-time vs batch, FM deployment options, Bedrock Custom Model Import,
  agents, RAG retrieval and reranking). Task 3.2 provisioning (on-demand vs provisioned, stacks,
  containers, SageMaker AI endpoints in a VPC, SDK, CLI and Boto3 deployment, auto scaling
  metrics, Bedrock knowledge bases, retrieval pipelines, agent state, GPU scaling). Task 3.3
  CI/CD and orchestration (deployment strategies and rollback, CodeBuild, CodeCommit,
  CodeDeploy, CodePipeline, CodeConnections, training and inference jobs, automated testing,
  retraining, Model Registry and MLflow versions, Bedrock Prompt Management, agent versions,
  prompt testing, fine-tuned FM versions, knowledge base refresh).
- Domain 4 page
  https://docs.aws.amazon.com/aws-certification/latest/machine-learning-engineer-associate-02/machine-learning-engineer-associate-02-domain4.html
  fetched 2026-12-12. Task 4.1 monitoring (CloudWatch generative AI observability, Bedrock Model
  Evaluation, drift, A/B testing, agent failures). Task 4.2 cost and performance (inference
  instance families, CloudWatch, AgentCore Observability, X-Ray, dashboards, capacity, cost
  quotas, purchasing options, FM inference and token costs). Task 4.3 security (CodeGuru,
  Inspector, least privilege, IAM roles, CloudTrail, AWS Config, VPCs, subnets and security
  groups, Bedrock API keys vs IAM credentials, Bedrock Guardrails).
- Comparison of MLA-C01 and MLA-C02
  https://docs.aws.amazon.com/aws-certification/latest/machine-learning-engineer-associate-02/mla-02-comparison.html
  fetched 2026-12-12. Gave: MLA-C01 in use until 2026-09-28, MLA-C02 from 2026-09-29; C01 weights
  28/26/22/24, C02 28/24/24/24; added skills (vector stores, embeddings, RAG chunking, masking,
  FM fine-tuning data, Bedrock FM selection, NLP metrics, agents, Bedrock knowledge bases,
  Prompt Management, Guardrails, Bedrock API keys, CodeGuru and Inspector). Removed: EFS and
  FSx training-data loading, fine-tuning on Bedrock or JumpStart custom datasets (as a C01
  skill), model size reduction (pruning, compression), SageMaker Neo edge optimization, bring
  your own container, EventBridge infrastructure monitoring, provisioned concurrency and quota
  troubleshooting. These removed topics are left out of the bank.
- Out-of-scope AWS services and features (MLA-C02)
  https://docs.aws.amazon.com/aws-certification/latest/machine-learning-engineer-associate-02/mla-02-out-of-scope-services.html
  fetched 2026-12-12. Gave the excluded list (for example Route 53, Cognito, GuardDuty, WAF,
  Security Hub, ACM, IoT services, DeepRacer). No question uses these.

## AWS documentation (facts)

Cloud limits and defaults change. Every number below was read on the current AWS page on the
fetch date; recheck the page before editing a fact or a question that rests on it.

- Inference options in Amazon SageMaker AI
  https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html
  fetched 2026-12-12 (no page date shown). Tag "SM inference options". Gave: real-time payload
  up to 25 MB, 60 s regular and 8 min streaming responses; serverless payload up to 4 MB and
  60 s; batch transform for large datasets with no persistent endpoint, processing of days;
  asynchronous payload up to 1 GB and up to one hour, can scale to 0.
- Serverless Inference
  https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints.html
  fetched 2026-12-12. Tag "SM serverless". Gave: memory 1024 to 6144 MB in 1 GB steps; 5 GB
  ephemeral disk; 10 GB max container image; max concurrency per endpoint up to 200; scales to
  0 with no requests; cold starts, OverheadLatency metric; Provisioned Concurrency keeps the
  endpoint warm and must be at most the maximum concurrency; not supported: GPUs, multi-model
  endpoints, VPC configuration, network isolation, data capture, multiple production variants,
  Model Monitor, inference pipelines; a real-time endpoint cannot be converted to serverless;
  serverless to real-time is one-way.
- Asynchronous Inference
  https://docs.aws.amazon.com/sagemaker/latest/dg/async-inference.html
  fetched 2026-12-12. Tag "SM async". Gave: payload placed in S3 and passed as a pointer in
  InvokeEndpointAsync; SageMaker queues the request and returns an identifier and output
  location; result written to S3; optional SNS success or error notifications; instance count
  can autoscale to zero; AsyncInferenceConfig in the endpoint configuration means the endpoint
  takes only asynchronous invocations.
- Deployment guardrails for updating models in production
  https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails.html
  fetched 2026-12-12. Tag "SM guardrails". Gave: guardrails apply only to asynchronous and
  real-time endpoints; options are blue/green (all at once, canary, linear) and rolling.
- Blue/Green Deployments
  https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails-blue-green.html
  fetched 2026-12-12. Tag "SM blue/green". Gave: green fleet provisioned, traffic shifted, blue
  fleet terminated after the baking period; canary shifts a small portion then the rest (two
  steps); linear shifts a fixed portion in equally spaced steps; all at once in one step;
  CloudWatch alarms tripped in any baking period roll all traffic back to blue; billed for both
  fleets during multi-step or baked updates.
- Use rolling deployments
  https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails-rolling.html
  fetched 2026-12-12. Tag "SM rolling". Gave: batch size 5 to 50% of fleet capacity; old
  instances cleaned up batch by batch, so less extra capacity than blue/green; recommended for
  large models or large endpoints; rollback in batches or 100% (blue/green rollback when
  RollbackMaximumBatchSize is omitted or 100%); MaximumExecutionTimeoutInSeconds max 28800 s;
  CloudWatch alarms must exist before deploying.
- Deployment guardrails exclusions
  https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails-exclusions.html
  fetched 2026-12-12. Tag "SM guardrail exclusions". Gave: new endpoint configuration must keep
  the same variant name; Marketplace containers and Inf1 endpoints fall back to all-at-once
  blue/green with no baking; rolling also excludes serverless and multi-variant endpoints.
- Real-time inference
  https://docs.aws.amazon.com/sagemaker/latest/dg/realtime-endpoints.html
  fetched 2026-12-12. Tag "SM real-time". Gave: fully managed endpoints with autoscaling for
  low-latency interactive workloads; links to scaling, validation and Clarify pages.
- Validation of models in production
  https://docs.aws.amazon.com/sagemaker/latest/dg/model-validation.html
  fetched 2026-12-12. Tag "SM validation". Gave: each request goes to one production variant,
  which answers the caller; a shadow variant receives a replicated portion of a production
  variant's requests and its responses are logged, not returned to the caller.
- Testing models with production variants
  https://docs.aws.amazon.com/sagemaker/latest/dg/model-ab-testing.html
  fetched 2026-12-12. Tag "SM A/B testing". Gave: traffic share is a variant's weight over the
  sum of weights; TargetVariant in InvokeEndpoint overrides the random distribution;
  UpdateEndpointWeightsAndCapacities changes weights without updating the endpoint.
- Shadow variants (model shadow deployments)
  https://docs.aws.amazon.com/sagemaker/latest/dg/model-shadow-deployment.html
  fetched 2026-12-12. Tag "SM shadow". Gave: long-running shadow variants validate a candidate
  component before promotion; defined with ShadowProductionVariants in the endpoint config.
- Automatic scaling: Auto scaling policy overview
  https://docs.aws.amazon.com/sagemaker/latest/dg/endpoint-auto-scaling-policy.html
  fetched 2026-12-12. Tag "SM autoscaling". Gave: target tracking recommended in most cases;
  step scaling needed to scale out from zero active instances; scheduled actions from CLI or
  Application Auto Scaling API only; target tracking example InvocationsPerInstance 70 per
  instance per minute; minimum capacity at least 1; zero traffic scales in to the minimum;
  default scale-in and scale-out cooldowns 300 seconds each.
- Multi-model endpoints
  https://docs.aws.amazon.com/sagemaker/latest/dg/multi-model-endpoints.html
  fetched 2026-12-12. Tag "SM multi-model". Gave: many models on a shared serving container
  and fleet; ideal for many models on the same ML framework; models loaded from S3 and cached
  on first invocation (cold start for rarely used models); unused models unloaded from memory
  when memory is high but kept on the storage volume; CPU and GPU models; works with
  PrivateLink and VPCs, auto scaling, A/B testing, and serial pipelines with only one
  multi-model container; models with much higher TPS or latency needs belong on dedicated
  endpoints.
- Multi-container endpoints
  https://docs.aws.amazon.com/sagemaker/latest/dg/multi-container-endpoints.html
  fetched 2026-12-12. Tag "SM multi-container". Gave: multiple containers with different models
  or frameworks on one endpoint, run in sequence as a pipeline or called one by one by direct
  invocation. (No container limit on this page; the 15-container figure was not used.)
- Inference pipelines in Amazon SageMaker AI
  https://docs.aws.amazon.com/sagemaker/latest/dg/inference-pipelines.html
  fetched 2026-12-12. Tag "SM pipelines". Gave: a linear sequence of two to fifteen containers;
  works for real-time and batch transform; all containers run on each instance; set with the
  Containers parameter instead of PrimaryContainer; immutable, updated by deploying a new one
  with UpdateEndpoint; no extra cost.
- Understand the hyperparameter tuning strategies available in Amazon SageMaker AI
  https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-how-it-works.html
  fetched 2026-12-12. Tag "SM AMT strategies". Gave: grid search supports only categorical
  parameters and runs every combination; random search does not depend on earlier jobs, so it
  can run the maximum concurrent jobs; Bayesian optimization treats tuning as regression and
  uses earlier results; Hyperband is multi-fidelity, uses intermediate results, stops
  underperformers, only for iterative algorithms that publish metrics at resource levels such as
  epochs; with Hyperband TrainingJobEarlyStoppingType must be OFF.
- Best Practices for Hyperparameter Tuning
  https://docs.aws.amazon.com/sagemaker/latest/dg/automatic-model-tuning-considerations.html
  fetched 2026-12-12. Tag "SM AMT best practices". Gave: Hyperband for large jobs; Bayesian
  cannot massively scale because it is sequential; random search runs the most parallel jobs;
  grid search reproduces results; up to 30 hyperparameters at once; SageMaker assumes linear
  scaling at first, ScalingType Auto detects log scale; MaxParallelTrainingJobs limits parallel
  jobs; in distributed mode HPO uses the objective metric of the last running job; a random
  seed gives up to 100% reproducibility for random search and Hyperband, improved for Bayesian.
- Built-in algorithms and pretrained models in Amazon SageMaker
  https://docs.aws.amazon.com/sagemaker/latest/dg/algos.html
  fetched 2026-12-12. Tag "SM algorithms". Gave: algorithms by problem type: XGBoost, LightGBM,
  CatBoost, Linear Learner, k-NN, Factorization Machines (sparse high-dimensional interactions)
  for classification and regression; DeepAR for time-series forecasting (RNN); K-Means
  clustering; PCA dimensionality reduction; Random Cut Forest and IP Insights anomaly
  detection; LDA and NTM topic modeling; BlazingText (Word2vec and text classification);
  Seq2Seq (machine translation); Object2Vec embeddings; image classification, object detection
  and semantic segmentation (pixel-level).
- Parameters for Built-in Algorithms (common information)
  https://docs.aws.amazon.com/sagemaker/latest/dg/common-info-all-im-models.html
  fetched 2026-12-12. Tag "SM algo common". Gave: file types per algorithm (XGBoost CSV,
  LibSVM or Parquet; DeepAR JSON Lines or Parquet; Linear Learner, K-Means, PCA, RCF
  recordIO-protobuf or CSV); K-Means not parallelizable, DeepAR parallelizable.
- Common Data Formats for Training
  https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-training.html
  fetched 2026-12-12. Tag "SM training formats". Gave: CSV must have no header and the target
  in the first column; unsupervised CSV uses label_size=0; Pipe mode streams from S3 and needs
  disk only for model artifacts, File mode copies the full dataset to the instance volume;
  recordIO-protobuf stores each observation as 4-byte floats; ChannelName must be train.
- XGBoost algorithm with Amazon SageMaker AI
  https://docs.aws.amazon.com/sagemaker/latest/dg/xgboost.html
  fetched 2026-12-12. Tag "SM XGBoost". Gave: usable as built-in algorithm or framework (script
  mode); memory-bound, so general-purpose (M5) beats compute-optimized (C4) for CPU training;
  enough memory to hold the training data; GPU training from 1.2-2 with tree_method gpu_hist;
  distributed CPU training with instance_count above 1 and ShardedByS3Key (each instance about
  1/n of the files); Dask distributed GPU training supports only CSV and Parquet and not pipe
  mode.
- Linear Learner Algorithm
  https://docs.aws.amazon.com/sagemaker/latest/dg/linear-learner.html
  fetched 2026-12-12. Tag "SM Linear Learner". Gave: predictor_type regressor,
  binary_classifier or multiclass_classifier; binary labels 0 or 1, multiclass 0 to
  num_classes - 1; CSV first column is the label; hinge_loss scores are not probabilities.
- Pre-training Bias Metrics
  https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-measure-data-bias.html
  fetched 2026-12-12. Tag "SM bias metrics". Gave: Class Imbalance (CI) compares member counts
  between facets, range -1 to +1, near 0 balanced; Difference in Proportions of Labels (DPL)
  compares positive-outcome proportions, -1 to +1 for binary labels; KL, JS, Lp-norm and TVD
  measure label-distribution divergence, 0 and up; KS 0 to 1; Conditional Demographic
  Disparity (CDD) looks at outcomes by subgroup, -1 to +1.
- SageMaker Clarify availability change
  https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-availability-change.html
  fetched 2026-12-12. Tag "Clarify availability". Gave: SageMaker Clarify is no longer open to
  new customers; existing customers keep using it; replacement is the standardized bias metrics
  computed directly (pandas, scikit-learn) with MLflow, the SHAP library for explainability,
  AWS-published monitoring solutions for bias and attribution drift, and Bedrock Evaluations
  (FM evaluation only, not tabular bias) plus Bedrock Guardrails. Decision: bias metrics are
  tested as metrics (what CI or DPL measures), not as Clarify console or SDK steps.
