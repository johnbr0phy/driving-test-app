"""Original output-quality items repaired against independent source/context review."""
ROWS = [("Which grounding option connects a model to document collections stored in Google's managed retrieval "
  'application?',
  ['Google Search', 'Google Maps', 'Agent Search', 'Parallel web search'],
  'Grounding with Agent Search connects model responses to website data or document collections stored '
  'in that service. This differs from public-web or geospatial grounding sources.',
  'grounding',
  'Grounding with Agent Search'),
 ('A supported model must use broad public-web information. Which Google grounding option serves this '
  'purpose?',
  ['Google Maps', 'Agent Search', 'RAG Engine', 'Google Search'],
  "Google Search grounding uses results from Google's search engine across a broad range of topics. "
  'Maps targets geospatial information; Agent Search and RAG Engine connect to configured data '
  'collections.',
  'grounding',
  'Grounding with Google Search'),
 ("In RAG, what does the retrieval stage select in response to the user's query?",
  ['Relevant material from the knowledge source',
   'Updated weights for the language model',
   'A replacement model vocabulary',
   'The final wording of the generated answer'],
  'Retrieval finds information relevant to the query. That information then guides generation; it does '
  "not update the model's weights or itself compose the final response.",
  'rag',
  'Retrieval'),
 ('After relevant passages are retrieved, how are they normally used in retrieval-augmented generation?',
  ['As new weights replacing the original model',
   'As context accompanying the user query',
   'As labels for an immediate training run',
   'As an independent evaluation set only'],
  'The retrieved material is added to the context alongside the query. RAG supplies runtime information '
  'rather than requiring an immediate update to learned model weights.',
  'rag',
  'Generation; context augmentation'),
 ('During RAG preparation, what does chunking do to a document?',
  ['Ranks its passages against a query',
   'Encodes its meaning in a numerical vector',
   'Divides its content into smaller retrievable units',
   'Arranges its terms into a search index'],
  'Chunking divides content into smaller units before embedding and indexing. Ranking, embedding and '
  'indexing are related retrieval operations with different roles.',
  'rag',
  'Data transformation: chunking'),
 ('A response accurately reflects a source that contains an error. Which description can still apply to '
  'the response?',
  ['Factually correct and ungrounded',
   'Factually correct and source-independent',
   'Unsupported by the supplied source',
   'Grounded but factually incorrect'],
  'Groundedness concerns support from source material. A source can itself be wrong, so faithful use of '
  'it does not guarantee factual correctness.',
  'glossary',
  'groundedness: grounded model not always factual'),
 ("What does a model's knowledge cutoff describe?",
  ['The currency boundary of its training information',
   'The age limit imposed on retrieved documents',
   'The retention period for conversation history',
   'The oldest information permitted in a prompt'],
  'The cutoff concerns the information available during model training. Newer information may still be '
  'supplied through prompts or grounding; it is not a rule restricting those inputs.',
  'study',
  'p9 knowledge cutoff'),
 ('An assistant invents a nonexistent policy while writing confident prose. Which limitation does this '
  'illustrate?',
  ['Sampling bias', 'Hallucination', 'Knowledge cutoff', 'Context truncation'],
  'A hallucination is inaccurate or unsupported generated content. A cutoff limits training-information '
  'currency, while truncation and bias describe different potential problems.',
  'study',
  'p9 hallucinations'),
 ('What does edge-case evaluation primarily investigate?',
  ['Average performance on frequent requests',
   'Agreement with the most common training label',
   'Behavior on rare or atypical valid inputs',
   'Response speed at peak concurrent usage'],
  'Edge cases are rare or atypical scenarios that can expose model weaknesses. They differ from '
  'typical-case averages and service-load testing.',
  'study',
  'p9 edge cases'),
 ('Which workflow directly integrates human judgment into an AI decision process?',
  ['Authors select training infrastructure before development',
   'Operators inspect server utilization after release',
   'Users accept the default recommendation without review',
   'Reviewers assess proposed decisions before approval'],
  'Human-in-the-loop workflows integrate human input and feedback into model use. Reviewing proposed '
  'decisions provides direct oversight; infrastructure operation or unexamined acceptance does not '
  'provide that judgment.',
  'study',
  'p9 Humans in the loop; high-risk decisions'),
 ("What distinguishes post-generation human review in the study guide's deployment lifecycle?",
  ['Reviewing outputs and user feedback during actual use',
   'Validating candidate outputs before release',
   'Preparing labels for the initial training dataset',
   'Selecting a model architecture before prototyping'],
  'The guide describes post-generation review as continuing human review and feedback after deployment. '
  'Predeployment validation and initial model development occur at different points.',
  'study',
  'p9 post-generation review'),
 ('An evaluator checks whether a response respected the requested constraints. Which targeted metric '
  'matches this assessment?',
  ['Text quality', 'Instruction following', 'Response latency', 'Training throughput'],
  "Instruction-following evaluation measures adherence to the prompt's instructions and constraints. "
  'Text quality evaluates linguistic properties rather than compliance with every requested '
  'requirement.',
  'eval-metrics',
  'Targeted quality metrics: INSTRUCTION_FOLLOWING'),
 ('An evaluator scores fluency, coherence and grammar. Which targeted quality dimension is being '
  'measured?',
  ['Source groundedness', 'Tool-use correctness', 'Text quality', 'Service availability'],
  'Text quality concerns the linguistic quality of a response. It does not by itself measure factual '
  'support, tool-call correctness or operational availability.',
  'eval-metrics',
  'Targeted quality metrics: TEXT_QUALITY'),
 ('What distinguishes a static evaluation rubric from an adaptive one?',
  ['Using the same judge model for each example',
   'Keeping the evaluation dataset the same size',
   'Assigning a numerical rather than a textual result',
   'Applying the same scoring criteria across examples'],
  'A static rubric keeps its criteria fixed across examples. An adaptive rubric tailors criteria to '
  'individual prompts; judge identity, dataset size and result encoding do not define this distinction.',
  'eval-metrics',
  'Static rubrics; adaptive rubrics'),
 ('A team has written a deterministic validator for its own output rules. Which evaluation method can '
  'incorporate it?',
  ['Custom functions',
   'Targeted text-quality rubrics',
   'General adaptive rubrics',
   'Static LLM-judge rubrics'],
  'Custom functions let the team provide its own evaluation logic for specialized requirements. '
  'Rubric-based judging instead uses scoring criteria interpreted by the evaluator.',
  'evaluation',
  'Custom functions'),
 ('Which evaluation approach uses deterministic comparisons when reference answers are available?',
  ['An LLM judge with an adaptive rubric',
   'Computation-based metrics',
   'A human-review escalation queue',
   'A free-form user satisfaction survey'],
  'Computation-based metrics use deterministic algorithms such as ROUGE or BLEU against available '
  'references. They differ from asking an LLM judge to assess a response.',
  'evaluation',
  'Computation-based metrics'),
 ('Which Google tool does the study guide associate with detecting changes in deployed model accuracy?',
  ['Model Registry', 'Feature Store', 'Model Monitoring', 'Agent Platform Pipelines'],
  'The guide links Model Monitoring with drift monitoring and accuracy changes over time. Registry '
  'tracks versions, Feature Store manages features, and Pipelines automate workflows.',
  'study',
  'p9 Drift monitoring'),
 ('Which evaluation-data source directly samples how an AI application is being used in practice?',
  ['A general benchmark leaderboard',
   "The model's pretraining corpus",
   'A set of hypothetical marketing examples',
   'Production request logs'],
  'The evaluation service can sample production logs to assess real-world model usage. Benchmark tasks '
  "and synthetic scenarios can be useful but are not observations of that application's actual "
  'requests.',
  'evaluation',
  'Evaluation dataset generation: production logs')]
