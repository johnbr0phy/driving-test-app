"""Original items with source-backed review repairs."""
ROWS = [("Which platform capability coordinates collaboration, monitoring and improvement across a model's "
  'operational lifecycle?',
  ['MLOps tooling', 'Model Garden catalog', 'Feature Store', 'Agent Search'],
  'MLOps tooling supports collaboration and ongoing monitoring and improvement. A model catalog, feature '
  'service or search application serves a narrower purpose within an AI system.',
  'study',
  'p6 MLOps tools'),
 ('A team has labeled data but limited experience implementing training algorithms. Which option reduces '
  'custom model-building effort?',
  ['Custom training with a selected framework',
   'AutoML model training',
   'Manual editing of model weights',
   'Self-managed training infrastructure'],
  'AutoML helps teams create and train models with less technical effort. Custom training provides '
  'flexibility but requires the team to supply more of the training implementation.',
  'study',
  'p6 AutoML and custom training'),
 ('Which model-building path lets a team supply its own training code and ML framework?',
  ['AutoML training', 'Supervised API tuning', 'Custom training', 'Prompt optimization'],
  'Custom training allows teams to train models using an ML framework and their own implementation. AutoML '
  'and managed tuning provide more predefined training paths, while prompt optimization changes inputs.',
  'study',
  'p6 Model Builder: fully custom with ML framework'),
 ('Before choosing Gemma, a team wants its documented intended uses and limitations. Which resource directly '
  'addresses these?',
  ['The billing summary', 'The deployment activity log', 'The inference request schema', 'The model card'],
  'The Gemma model card contains intended usage and limitations. Request schemas describe API inputs, while '
  'billing and activity records concern resource use.',
  'gemma-card',
  'Usage and limitations'),
 ("A team requires control over a model's deployment environment within its own Google Cloud project. Which "
  'approach fits?',
  ['Self-deploying the model',
   'Using a serverless model-as-a-service API',
   'Using a browser-only assistant',
   'Using a managed translation API'],
  "Self-deployed models run within the customer's Google Cloud project and VPC network. Model-as-a-service "
  'offerings avoid manual deployment and use a different operating model.',
  'open-models',
  'Overview of self-deployed models'),
 ("An open model's weights are downloadable. What should a team check before publishing commercial outputs?",
  ['Whether cloud hosting makes the outputs unrestricted',
   'Whether the model license permits the planned use',
   'Whether weight access includes ownership of the training data',
   'Whether attribution replaces the license conditions'],
  'Downloadable weights do not remove model licensing conditions. Google permits publishing open-model '
  'outputs subject to the applicable terms; hosting or attribution does not substitute for checking those '
  'terms.',
  'open-models',
  'Self-deploy open models: publish outputs subject to licensing terms'),
 ('A developer wants to experiment quickly with Gemini prompts before planning production deployment. Which '
  'tool is positioned for this?',
  ['Model Registry', 'Cloud SQL', 'Google AI Studio', 'Cloud Storage'],
  'Google AI Studio is positioned for quick prototyping with the Gemini API. Model Registry manages '
  'versions, while the storage services do not provide this prompt-prototyping environment.',
  'study',
  'p5 Google AI Studio'),
 ('Which studio does the study guide position for building and deploying production AI applications at '
  'scale?',
  ['Google AI Studio', 'Looker Studio', 'Android Studio', 'Agent Studio'],
  'The guide positions Agent Studio for production-oriented application development and Google AI Studio for '
  'rapid prototyping.',
  'study',
  'p5 Agent Studio'),
 ('A tool returns the current stock count to an agent. What is this within the reasoning loop?',
  ['An observation', 'An action selection', 'A goal definition', 'A proposed plan'],
  'The returned count is observed information that can inform the next reasoning step. Selecting or planning '
  "an action occurs separately from receiving the tool's result.",
  'study',
  'p6 reasoning loop: observes, interprets, reasons, acts'),
 ('An agent must choose its next step from available tools. Which component supplies the learned '
  'decision-making capability?',
  ['The document storage bucket',
   'The model',
   'The API transport connection',
   'The application activity log'],
  'The model supplies learned reasoning and generation capabilities. Tools provide interactions with '
  'external systems, while storage and logs support the system without deciding how to pursue its goal.',
  'study',
  'p6 agent components: model and tools'),
 ('Which evidence shows that a booking tool actually changed the reservation system?',
  ['The model produced a natural-language confirmation',
   'The model selected the booking function and arguments',
   'The application confirmed that the reservation was created',
   'The function declaration described a booking operation'],
  'A declaration or selected call describes a possible action, and generated text alone is not proof of '
  'execution. The application must report the completed reservation rather than merely acknowledge a '
  'request.',
  'functions',
  'Application executes function; tool result returned to model'),
 ('A support process must follow explicitly defined conversational transitions. Which agent design most '
  'directly represents that requirement?',
  ['An unconstrained generative conversation',
   'A document-only retrieval assistant',
   'A single free-form instruction',
   'A deterministic flow'],
  'Deterministic agents follow predefined paths and actions. Explicit transitions provide the specified '
  'control over conversation structure.',
  'study',
  'p6 deterministic agents'),
 ('Which agent type uses both predefined conversation paths and LLM-directed responses?',
  ['Hybrid agent', 'Deterministic agent', 'Generative agent', 'Retrieval-only agent'],
  'Hybrid agents combine deterministic paths and generative capabilities. A purely deterministic or '
  'generative design does not itself provide that combination.',
  'study',
  'p6 Types of agents'),
 ('Which playbook component contains sample conversations that demonstrate desired interactions?',
  ['Goals', 'Examples', 'Instructions', 'Tools'],
  'Examples demonstrate interactions through sample conversations. Goals describe intent, instructions give '
  'process steps, and tools connect the playbook to capabilities.',
  'playbooks',
  'Playbook data: Goals, Instructions, Examples'),
 ('Which tooling resource provides a collection of business documents for an agent to retrieve from?',
  ['A function declaration', 'A playbook example', 'A data store', 'A model checkpoint'],
  'A data store supplies reference information. Function declarations describe operations, examples '
  'demonstrate interactions, and checkpoints hold model parameters.',
  'study',
  'p5 Tooling: Data stores provide access to information'),
 ('What does a function declaration describe for the model?',
  ['The selected function with concrete argument values',
   'The returned data from an executed operation',
   "The user's requested business outcome",
   'The available operation and its parameter schema'],
  'The declaration describes an available function and accepted parameters. A model-generated call specifies '
  'concrete arguments; a function response contains execution results.',
  'functions',
  'Function declarations and function calls'),
 ('A release manager needs to distinguish successive versions of a model. Which named service supports that '
  'record?',
  ['Model Registry', 'Model Monitoring', 'Agent Search', 'Feature Store'],
  'Model Registry tracks model versions. Monitoring follows performance, search retrieves information, and '
  'Feature Store manages features rather than the version record itself.',
  'study',
  'p9 versioning with Model Registry'),
 ('Which tooling concept connects an agent to an external service through an API?',
  ['A model weight', 'An extension', 'A context window', 'A training label'],
  'Extensions connect to external services through APIs. Weights, context windows and labels are model or '
  'data concepts rather than service integrations.',
  'study',
  'p5 tooling: extensions'),
 ("In the study guide's tooling taxonomy, what is the role of a plugin?",
  ['Holding examples for final model evaluation',
   'Controlling the number of input tokens',
   'Adding a skill or integration',
   'Storing learned model parameters'],
  'The guide describes plugins as adding skills and integrations. Evaluation datasets, context limits and '
  'model parameters have separate roles.',
  'study',
  'p5 tooling: plugins'),
 ('A team needs an autoscaling HTTPS endpoint for its application. Which Cloud Run resource fits?',
  ['Job', 'Worker pool', 'Instance', 'Service'],
  'A Cloud Run service provides a reliable HTTPS endpoint with request-driven scaling. A Cloud Run instance '
  'is a singleton runtime rather than a horizontally scaling service.',
  'cloudrun',
  'Services versus instances; autoscaling'),
 ('A scheduled Cloud Run workload must process a file batch and then exit. Which resource fits?',
  ['Job', 'Service', 'Worker pool', 'Instance'],
  'Cloud Run jobs execute work and finish when that work is complete. A job can be scheduled and can divide '
  'independent work into tasks; request-serving and continuously running resources address different '
  'execution patterns.',
  'cloudrun',
  'Cloud Run jobs; When to use Cloud Run jobs'),
 ('A developer wants JavaScript automation using built-in Gmail and Calendar libraries. Which tool is '
  'designed for that workflow?',
  ['AppSheet', 'Apps Script', 'Model Registry', 'Cloud SQL'],
  'Apps Script provides JavaScript and built-in libraries for Workspace services. AppSheet is a no-code '
  'application tool, while the other services manage models or relational data.',
  'appscript',
  'Apps Script overview'),
 ('A business team wants forms and workflow logic without writing application code. Which tool is the '
  'closest fit?',
  ['Apps Script', 'Cloud Run', 'AppSheet', 'Custom training'],
  'AppSheet supports no-code applications and automations, including forms and workflow logic. Apps Script '
  'and Cloud Run are code-oriented tools.',
  'appsheet',
  'No-code applications; capture data; workflow logic'),
 ('A retrieval pipeline needs a bucket of original PDF files. Which storage product directly supplies that '
  'object store?',
  ['Cloud SQL', 'Model Registry', 'Feature Store', 'Cloud Storage'],
  'Cloud Storage stores objects in buckets and can hold source documents. Relational databases, model '
  'registries and feature services organize different kinds of resources.',
  'storage',
  'Objects stored in buckets'),
 ('An application needs managed PostgreSQL tables for business records. Which Google Cloud service fits this '
  'relational requirement?',
  ['Cloud SQL', 'Cloud Storage', 'Model Garden', 'Cloud Text-to-Speech'],
  'Cloud SQL is a managed relational database service supporting PostgreSQL, MySQL and SQL Server. Cloud '
  'Storage is an object store rather than a managed PostgreSQL database.',
  'cloudsql',
  'Cloud SQL overview'),
 ('A factory runs visual inspection on a server beside its production line. Which deployment pattern is '
  'illustrated?',
  ['Hybrid-cloud deployment', 'Edge deployment', 'Multicloud deployment', 'Serverless deployment'],
  'Edge deployment places processing close to where activity and data originate. The location described '
  'establishes an edge pattern; it does not establish multiple clouds or provider-managed serverless '
  'execution.',
  'study',
  'p6 AI on the edge'),
 ("Which Google model is designed for local generative-AI capabilities through Android's AICore service?",
  ['Gemini Pro', 'Imagen', 'Gemini Nano', 'Veo'],
  'Gemini Nano runs through AICore for on-device capabilities. This local operating model is the relevant '
  'distinction from cloud-oriented image, video or larger model offerings.',
  'nano',
  'Gemini Nano and Android AICore'),
 ('A team has a compatible model and needs an efficient runtime across mobile and edge devices. Which tool '
  'fits?',
  ['Model Registry', 'Agent Search', 'Cloud SQL', 'LiteRT'],
  'LiteRT supports conversion, optimization and runtime execution for on-device AI across edge platforms. '
  'The other products do not provide that local model runtime.',
  'litert',
  'Efficient conversion, runtime and optimization; cross-platform deployment'),
 ('Which type of computation is TPU hardware specifically designed to accelerate?',
  ['Large matrix operations',
   'Network packet forwarding',
   'Relational index lookups',
   'General-purpose file compression'],
  'TPUs are designed for large matrix operations central to machine learning. Other compute-intensive '
  'operations do not define this accelerator specialization.',
  'hypercomputer',
  'Performance-optimized infrastructure: TPUs'),
 ('What does AI Hypercomputer goodput measure?',
  ['Peak advertised accelerator capacity',
   'Actual productive machine-learning work',
   'Total provisioned storage capacity',
   'Time spent on system overhead'],
  'Goodput concerns actual machine-learning productivity. Scheduling and runtime improvements aim to spend '
  'more accelerator time on useful computation and less on overhead, rather than merely maximizing '
  'advertised capacity.',
  'hypercomputer',
  'System architecture; Benefits: High performance and goodput'),
 ('When using a supported Cloud Run source deployment, what happens to the submitted application code?',
  ['A virtual machine image is built for the deployment',
   'A function definition replaces every application endpoint',
   'A container image is built for the deployment',
   'A Kubernetes cluster is provisioned for the application'],
  'Cloud Run can build a container image from source code in supported languages and deploy it. Source '
  'deployment removes the requirement to supply a prebuilt container image; it does not convert the '
  'application into a virtual machine or require provisioning a Kubernetes cluster.',
  'cloudrun',
  'What is Cloud Run? source-based deployment'),
 ('Which responsibility primarily moves to the provider when a team uses cloud infrastructure?',
  ["Choosing the model's business objective",
   'Reviewing the quality of generated answers',
   'Deciding which staff may access application data',
   'Operating the underlying physical hardware'],
  'The cloud provider operates physical infrastructure. The application team retains responsibility for its '
  'objectives, output quality and access decisions.',
  'cloud-benefits',
  'On-demand infrastructure and physical hardware maintenance'),
 ('An organization denies access to a model; its project defines no local model policy. What applies?',
  ["The organization's denial remains effective",
   'The project allows access under its default',
   'The denial applies only to organization-level users',
   'The project must repeat the denial to activate it'],
  'An organization policy can apply through the resource hierarchy. The allow-all default applies only when '
  'no policy is set or inherited, so an inherited denial remains relevant.',
  'orgmodels',
  'Policy evaluations; default when no policy set or inherited'),
 ('A team repeats the same multi-step ML workflow for each release. Which platform capability automates that '
  'sequence?',
  ['Model Registry', 'Agent Platform Pipelines', 'Agent Search', 'Cloud Translation'],
  'Agent Platform Pipelines automate ML tasks and workflows. Registry versioning records artifacts, while '
  'search and translation address different functions.',
  'study',
  'p9 automate with Agent Platform Pipelines'),
 ('A model policy permits prediction but must restrict further training. Which model action should it '
  'control?',
  ['predict', 'deploy', 'tune', 'search'],
  'The tune action controls whether users can tune a model. Predict controls inference, and deploy concerns '
  'deploying models without a managed API.',
  'orgmodels',
  'Model actions: predict, deploy, tune'),
 ('Who handles model-specific support for a self-deployed offering licensed through Cloud Marketplace?',
  ['Google Cloud platform support',
   'Cloud Marketplace support',
   'The Model Garden community forum',
   'The publisher listed on its model card'],
  'For model-specific issues, Google directs customers to the partner and provides its support contact '
  'information in the Model Garden card. This differs from platform or purchasing support.',
  'open-models',
  'Considerations: support provided directly by partner')]
