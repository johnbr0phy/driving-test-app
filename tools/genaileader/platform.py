"""Original platform items, continuing the four-item reviewed pilot."""
ROWS = [('Which platform capability helps data scientists and operators coordinate model maintenance across the '
  'release lifecycle?',
  ['MLOps tooling', 'Image generation', 'Speech synthesis', 'Document translation'],
  'Agent Platform MLOps tools support collaboration, monitoring and improvement of models. Individual '
  'content-generation or conversion APIs do not supply this lifecycle coordination.',
  'study',
  'p6 platform and MLOps tools'),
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
 ('A research team must use its own training code and chosen ML framework. Which platform path fits?',
  ['Prompt-only prototyping',
   'Pretrained API inference',
   'Custom model training',
   'Automated document parsing'],
  'Custom training supports training at scale using an ML framework. Calling an existing pretrained model or '
  "processor does not run the team's own training implementation.",
  'study',
  'p6 custom training'),
 ('Before choosing Gemma, a team wants its documented intended uses and limitations. Which resource directly '
  'addresses these?',
  ['The project billing summary',
   'The deployment activity log',
   'The inference request schema',
   'The Gemma model card'],
  'The Gemma model card includes usage and limitation information. Request schemas and deployment logs '
  "explain interfaces or operations rather than the model's intended use and limitations.",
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
 ("A team can download an open model's weights. What still governs permitted use of that model?",
  ['The chosen batch size',
   'The applicable model license',
   'The response token limit',
   'The deployment region label'],
  "Access to weights does not replace the model's licensing terms. The official documentation explicitly "
  'conditions use of open models on adherence to those terms.',
  'open-models',
  'Self-deploy open models: licensing terms'),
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
  'The guide distinguishes Agent Studio for production-oriented application development from Google AI '
  'Studio for rapid prototyping. The other studios address different development or analytics needs.',
  'study',
  'p5 Agent Studio'),
 ('After using a tool, an agent receives a result. What role does that result play in its reasoning loop?',
  ['An observation informing the next decision',
   'A replacement for its model parameters',
   'A permanent rewrite of its system goal',
   'A new copy of its original training set'],
  'The loop observes, interprets, reasons and acts. A tool result supplies information for another decision; '
  'receiving it is not itself retraining or a required change to the goal.',
  'study',
  'p6 reasoning loop'),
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
 ('Which benign function call changes external application state rather than merely fetching information?',
  ['Read the current room availability',
   'Retrieve an existing reservation',
   'Create an approved room booking',
   'Look up the meeting location'],
  'Creating a booking changes application state. Reading availability, retrieving a reservation or looking '
  'up a location obtains information without making that change.',
  'functions',
  'Use cases: fetching data versus taking action'),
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
 ('A chatbot needs fixed verification steps followed by flexible discussion. Which design combines these two '
  'requirements?',
  ['A hybrid agent', 'A transcript-only classifier', 'A single batch prediction', 'A static document index'],
  'A hybrid agent combines deterministic and generative behavior. It can retain fixed process steps while '
  'using generative conversation where that flexibility is appropriate.',
  'study',
  'p6 hybrid agents'),
 ('In a playbook, what distinguishes example conversations from instructions?',
  ['Examples define goals; instructions store model weights',
   'Examples demonstrate interactions; instructions specify process steps',
   'Examples assign access roles; instructions select cloud regions',
   'Examples store documents; instructions configure database schemas'],
  'Playbook instructions state the process to follow, while examples show sample conversations. They '
  'complement each other without serving as model weights, access roles or database configuration.',
  'playbooks',
  'Playbook data: Instructions and Examples'),
 ('An agent needs reference material to answer a policy question. Which resource supplies information rather '
  'than an executable action?',
  ['A function for submitting a request',
   'An extension for updating a record',
   'A document data store',
   'A tool for booking an appointment'],
  'Data stores provide access to information. Executable functions or extensions can instead perform '
  'operations in connected systems.',
  'study',
  'p5 tooling: data stores'),
 ('Before a model can select an application function, what must the application describe in its tool '
  'declaration?',
  ['The final result of the future execution',
   "The user's next conversation message",
   "The model's updated learned weights",
   'The function and its accepted parameters'],
  'Function declarations describe available functions and their parameter schemas. The model uses those '
  'declarations when selecting a call; execution results are supplied afterward.',
  'functions',
  'Submit prompt and function declarations; schema format'),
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
 ('A team has HTTP application code and wants a managed HTTPS endpoint. Which Cloud Run resource fits?',
  ['A job that runs to completion',
   'A worker pool for background processing',
   'A storage bucket for application files',
   'A request-serving service'],
  'A Cloud Run service provides a reliable HTTPS endpoint using container instances. Jobs run to completion, '
  'while worker pools serve always-on background workloads.',
  'cloudrun',
  'Services, jobs, worker pools; Cloud Run services'),
 ('A processing function should run when a file arrives in a cloud bucket. Which trigger matches?',
  ['A Cloud Storage object event',
   'A recurring scheduler invocation',
   'A Pub/Sub message from a daily timer',
   'An HTTP request from a person'],
  'Cloud Run functions can respond to Cloud Storage changes. A storage event connects execution to the '
  'upload rather than a schedule or a separate manual request.',
  'cloudrun',
  'Asynchronous workloads: changes in Cloud Storage buckets'),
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
 ('A factory camera runs its model near the production line instead of sending each image to a remote '
  'service. Which pattern is this?',
  ['Centralized cloud inference', 'Edge deployment', 'Batch-only model training', 'Remote data labeling'],
  'Edge deployment puts processing near where data is produced. This differs from forwarding each request to '
  'centralized infrastructure for inference.',
  'study',
  'p6 edge computing'),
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
 ('Which workload characteristic is Google Cloud TPU hardware specifically designed to accelerate?',
  ['Large matrix operations',
   'Relational transaction locking',
   'Document access-policy evaluation',
   'Human approval routing'],
  'TPUs are designed for large matrix operations used in machine learning. The other tasks may support an AI '
  "application but do not define the TPU's accelerator specialization.",
  'hypercomputer',
  'Performance-optimized infrastructure: TPUs'),
 ('In AI Hypercomputer, where do NVIDIA GPUs fit?',
  ['The model licensing catalog',
   'The compute accelerator infrastructure',
   'The natural-language instruction layer',
   'The document-citation index'],
  'AI Hypercomputer includes NVIDIA GPUs as compute accelerators alongside Google Cloud TPUs. These hardware '
  'resources are distinct from application instructions or information catalogs.',
  'hypercomputer',
  'System architecture: performance-optimized infrastructure'),
 ("Which description captures AI Hypercomputer's system-level design beyond supplying accelerators alone?",
  ['A prompt library independent of deployment',
   'A single model with fixed inference settings',
   'Integrated hardware, software and consumption options',
   'A document repository organized by topic'],
  'AI Hypercomputer combines performance-optimized infrastructure, open software and consumption options. '
  'Networking and storage accompany accelerators within that broader design.',
  'hypercomputer',
  'System architecture: three integrated components'),
 ('Which responsibility primarily moves to the provider when a team uses cloud infrastructure?',
  ["Choosing the model's business objective",
   'Reviewing the quality of generated answers',
   'Deciding which staff may access application data',
   'Operating the underlying physical hardware'],
  'The cloud provider operates physical infrastructure. The application team retains responsibility for its '
  'objectives, output quality and access decisions.',
  'cloud-benefits',
  'On-demand infrastructure and physical hardware maintenance'),
 ('A project has no local model policy but inherits one from its organization. Which policy governs model '
  'access?',
  ['The applicable inherited policy',
   'An automatic allow-all policy',
   "The first user's personal preferences",
   "The latest model's default temperature"],
  "Organization policies can apply through the resource hierarchy. The documentation's allow-all default "
  'applies only when no policy is set or inherited.',
  'orgmodels',
  'Policy evaluations; default if no policy set or inherited'),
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
 ("A pretrained model already meets a task's needs. Which managed path avoids building a custom training "
  'project?',
  ['Train a model from random initialization',
   'Implement a custom training loop',
   'Prepare labels and run AutoML training',
   'Invoke the pretrained model API'],
  'A managed pretrained model API enables inference with an existing model. It does not require the user to '
  'implement or conduct additional training first.',
  'open-models',
  'Model-as-a-service offerings avoid manual deployment')]
