"""Original benign business and responsible-AI study items."""
ROWS = [('Which approach combines top-down and bottom-up contributions to an AI adoption strategy?',
  ['Executives choose use cases; staff implement approved specifications',
   'Teams run pilots independently; leaders approve each tool purchase',
   'Staff nominate models; executives standardize one model for all work',
   'Leaders set priorities; staff propose applications from work experience'],
  'The study guide combines leadership vision and strategy with employees identifying practical '
  'applications and providing feedback. It does not reduce participation to implementation or '
  'purchasing approval.',
  'study',
  'p10 top-down and bottom-up strategy'),
 ('Which measure describes a business outcome rather than a model or service characteristic?',
  ['Reduction in customer support costs',
   'Response tokens generated per second',
   'Accuracy on a classification dataset',
   'Percentage of requests served successfully'],
  'Reduced support costs are a direct business outcome. Model accuracy, generation speed and service '
  'availability are technical measures that may contribute to that outcome.',
  'business-usecase',
  'Business goal and success criteria: direct financial gains'),
 ('A workflow routes records using a complete, fixed lookup table. Which starting approach best fits '
  'that requirement?',
  ['Train a classifier on previous routing decisions',
   'Implement the specified lookup rules',
   'Generate routing decisions with a language model',
   'Cluster records before choosing their destinations'],
  'The business-use-case guide asks whether a goal requires generative AI, traditional AI or no AI. An '
  'exact, complete lookup rule can be implemented directly without learning or generating the routing '
  'decision.',
  'business-usecase',
  'Type of AI/ML: determine whether AI is required'),
 ('Private employee records will be inputs to a new assistant. Which planning requirement does this '
  'data sensitivity determine?',
  ['Response latency', 'Serving capacity', 'Privacy safeguards', 'Output modality'],
  'The sensitivity of data informs privacy requirements. Latency, capacity and modality are separate '
  'needs that must also be assessed.',
  'study',
  'p10 needs: privacy'),
 ('A field application must work where internet access is unreliable. Which planning constraint is '
  'raised?',
  ['Scale', 'Customization', 'Data sensitivity', 'Connectivity'],
  'Connectivity concerns the network access available to the solution. Unreliable access can constrain '
  'service interactions and deployment choices.',
  'study',
  'p10 needs: connectivity'),
 ('Which activity assesses existing capabilities before an AI use case is implemented?',
  ['Map current tools to required functions',
   'Define the desired business outcomes',
   'Forecast financial benefits after adoption',
   'Plan employee adoption communications'],
  'A capability assessment examines what current offerings and processes can contribute to the business '
  'objective. Communication and presentation decisions have different roles.',
  'business-usecase',
  'Analyze existing business offerings and capabilities'),
 ('An operations team schedules recurring training as AI tools evolve. Which practice does this '
  'implement?',
  ['Incident escalation', 'Continuous learning', 'Capacity forecasting', 'Release versioning'],
  'Ongoing skill development supports a culture of operational excellence. It is distinct from '
  'responding to a particular incident, forecasting capacity or recording versions.',
  'ai-operations',
  'Foster a culture of operational excellence: continuous learning'),
 ('Which group captures the implementation resources highlighted in the study guide?',
  ['Latency, privacy and connectivity',
   'Accuracy, fluency and groundedness',
   'People, budget and time',
   'Input, context and response'],
  'The guide identifies people with relevant expertise, available money and project timelines as '
  'resource considerations. The other groups describe requirements or model behavior.',
  'study',
  'p10 resources'),
 ('Which metric best captures staff effort for an AI-assisted writing workflow that includes mandatory '
  'review?',
  ['Model response time per generation',
   'Drafting time before the review starts',
   'Review time after the draft is generated',
   'Total preparation and review time per completed document'],
  'Employee efficiency should reflect the work needed to finish the task, including required review. A '
  'generation-only or review-only measure captures part of that effort.',
  'business-usecase',
  'Operational efficiency; employee working hours'),
 ('What does measuring the current business process provide before an AI rollout?',
  ['An observed baseline for later comparison',
   "A forecast of the rollout's eventual return",
   'A target representing the desired improvement',
   'A benchmark of competing organizations'],
  'Current process measurements establish the observed starting point. They are not themselves a '
  'prediction, desired target or external benchmark, and a before-after comparison alone does not prove '
  'causation.',
  'business-strategy',
  'Baseline current metrics before release'),
 ('What should a business-process-change assessment examine when adopting an AI assistant?',
  ['The expected financial return on the investment',
   'Changes to employee interactions and handoffs',
   'The inventory of existing technical capabilities',
   'The criteria used to compare model accuracy'],
  'Adoption can change user interactions and backend workflows. A process-change assessment identifies '
  'how those workflows need to adapt.',
  'business-usecase',
  'Business process change'),
 ('A team revises its AI service using feedback and measured results. Which strategic practice is this?',
  ['Initial resource allocation', 'Use-case exploration', 'Continuous improvement', 'Model pretraining'],
  'Continuous improvement refines solutions using feedback and operational data. It differs from '
  'initial planning, searching for new uses or pretraining a model.',
  'study',
  'p10 continuous improvement'),
 ('Which concern is specifically about responsible use of AI rather than protecting AI assets from '
  'unauthorized activity?',
  ['Access to stored model artifacts',
   'Integrity of the deployment pipeline',
   'Permissions on the source database',
   'Fair treatment of people affected by outputs'],
  'Responsible AI addresses ethical use and avoiding harmful outcomes, including fairness. Secure AI '
  'protects systems and assets; the two goals complement each other.',
  'study',
  'p10 Responsible AI and Secure AI; p9 Fairness'),
 ('Which concept concerns helping people understand how a model arrives at its outputs?',
  ['Explainability', 'Scalability', 'Availability', 'Pseudonymization'],
  'Explainability helps people understand model decisions, including relevant influences. It differs '
  'from scaling capacity, maintaining service access or transforming identifiers.',
  'ai-governance',
  'Use explainable AI'),
 ('Clear ownership of AI development, deployment and outcomes implements which governance principle?',
  ['Fairness', 'Accountability', 'Transparency', 'Privacy'],
  'Accountability establishes who is responsible for the system and its outcomes. Fairness, '
  'transparency and privacy address other responsible-AI concerns.',
  'ai-governance',
  'Establish accountability'),
 ('Which information belongs in a data-lineage record?',
  ['Model accuracy on each evaluation case',
   'Current access roles for each employee',
   'Data origins and transformation history',
   'Monthly charges for each cloud resource'],
  'Data lineage traces data origins, movement and transformation. Evaluation results, access policies '
  'and billing records describe different aspects of the system.',
  'ai-governance',
  'Track data lineage'),
 ('Which Sensitive Data Protection method can support authorized re-identification of protected values?',
  ['Character masking', 'Cryptographic hashing', 'Redaction', 'AES-SIV encryption'],
  'AES-SIV-encrypted values can be re-identified with the original cryptographic key and required '
  'output information. Hashing, masking and redaction do not provide that decryption mechanism.',
  'privacy',
  'Supported cryptographic methods: deterministic encryption'),
 ('What distinguishes format-preserving encryption from a transformation that changes the input format?',
  ['Retention of the input character set and length',
   'Existence of a cryptographic key',
   'Support for controlled reversal',
   'Replacement of the original sensitive value'],
  'Format-preserving encryption specifically retains the character set and length of the input value. '
  'Key use, reversibility and substitution are not unique to this form of transformation.',
  'privacy',
  'Supported cryptographic methods: format preserving encryption'),
 ('An organization needs a role with its own selected permissions. Which IAM construct defines that '
  'set?',
  ['A basic role', 'A custom role', 'A service account', 'A Google group'],
  'A custom role can contain the permissions the organization needs. Service accounts and groups '
  'identify principals; they do not themselves define a permission set.',
  'iam-secure',
  'Use limited predefined or custom roles; custom roles'),
 ('Which IAM principal type represents an application workload?',
  ['Google group', 'Google Account', 'Service account', 'Workforce identity'],
  'Service accounts represent workloads in IAM. Google Accounts, groups and workforce identities '
  'support human access.',
  'iam',
  'Principals: human users and workloads'),
 ('Which relationship is recorded by an IAM allow-policy binding?',
  ['A permission grouped inside a role definition',
   'A workload represented by a service identity',
   'A project contained within an organization',
   'Principals granted a role on a resource'],
  'An allow-policy binding associates principals with a role at a resource. Role contents, workload '
  'identity and resource hierarchy are related concepts but are not the binding itself.',
  'iam',
  'Allow policies and role bindings'),
 ('Teams operate several AI platforms with different security settings. Which SAIF element addresses '
  'consistent organizational protection?',
  ['Harmonize platform-level controls',
   'Extend detection and response',
   'Automate defenses',
   'Contextualize AI system risks'],
  'Harmonizing platform-level controls addresses consistent security across the organization. '
  'Monitoring incidents, automating defenses and assessing business context are complementary SAIF '
  'elements.',
  'saif',
  'Harmonize platform-level controls'),
 ('An organization adds AI-service alerts to its incident workflow. Which SAIF principle does that '
  'apply?',
  ['Contextualize AI risks in business processes',
   'Extend detection and response to AI',
   'Harmonize platform-level controls',
   'Expand existing security foundations'],
  'Bringing AI events into ongoing incident operations extends detection and response. Business-risk '
  'context and consistent platform controls complement that work but describe different principles.',
  'saif',
  'Extend detection and response'),
 ("A risk review examines how failures of an AI assistant would affect the company's approval workflow. "
  'Which SAIF element fits?',
  ['Automate defenses',
   'Harmonize platform-level controls',
   'Contextualize AI system risks',
   'Extend detection and response'],
  'Contextualizing AI risks considers the surrounding business process and consequences. Automation, '
  'control consistency and incident response have different immediate purposes.',
  'saif',
  'Contextualize AI system risks in surrounding business processes'),
 ('An evaluation sample comes from one city although the service targets all locations. Which bias '
  'concern is raised?',
  ['Automation bias', 'Confirmation bias', 'Label bias', 'Selection bias'],
  'Selection bias concerns differences between the sampled and intended populations. A geographically '
  'restricted sample may not represent all intended users.',
  'glossary',
  'selection bias; coverage bias')]
