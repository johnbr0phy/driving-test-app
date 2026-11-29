"""Original prompting items repaired against independent context review."""
ROWS = [('Which prompt component tells the model the work it should perform?',
  ['Background context', 'A worked example', 'Task instructions', 'A model version name'],
  'Task instructions specify what the model should do and how to approach it. Background information '
  'and examples can help, but serve distinct prompt roles.',
  'prompting',
  'Components of a prompt: instructions'),
 ("A prompt includes the company's return policy before asking for a reply. What role does that policy "
  'play?',
  ['A target output format',
   'A worked response example',
   'A sampling parameter',
   'Task-relevant context'],
  'The policy supplies background information needed for the task. It is neither an example reply nor a '
  'control over sampling or response structure.',
  'prompting',
  'Components of a prompt: contextual information'),
 ('Which prompt component specifies JSON, a table or a bulleted list for the answer?',
  ['Response format', 'Task objective', 'Persona', 'Context'],
  'The response-format component specifies the presentation structure. Objectives state goals, personas '
  'identify a role, and context supplies information for the task.',
  'prompting',
  'Components of a prompt: response format'),
 ('What does role prompting primarily guide?',
  ["The response's machine-readable schema",
   "The response's tone and perspective",
   'The sampling probability distribution',
   "The retrieved passages' relevance ranking"],
  'Assigning a role guides style, tone and focus. Response schemas, sampling controls and retrieval '
  'ranking are distinct ways of influencing an AI workflow.',
  'study',
  'p8 role prompting'),
 ('A prompt gives instructions and source material but no demonstrations. Which prompting approach does '
  'it use?',
  ['One-shot prompting', 'Few-shot prompting', 'Zero-shot prompting', 'Fine-tuning'],
  'Zero-shot prompting supplies no task demonstrations. Instructions and context do not themselves make '
  'the prompt one-shot or few-shot.',
  'study',
  'p8 zero-shot prompting'),
 ('A prompt contains one completed input-output example followed by a new input. Which approach is '
  'this?',
  ['Zero-shot prompting', 'Prompt tuning', 'Model pretraining', 'One-shot prompting'],
  'One-shot prompting supplies one task demonstration. The example is part of the request rather than a '
  'model-training operation.',
  'study',
  'p8 one-shot prompting'),
 ('Which material constitutes a few-shot demonstration for a classification task?',
  ['An example input paired with its expected category',
   'A category list accompanied by definitions',
   'A list of document titles from the target domain',
   'A paragraph describing the intended audience'],
  'A few-shot demonstration shows an example input and the desired output. Category definitions and '
  'domain context can also help but do not alone demonstrate an input-output mapping.',
  'prompting',
  'Few-shot examples: input and corresponding output'),
 ('A prompt requests numeric ratings, but its demonstrations use text labels. Which prompt defect is '
  'present?',
  ['Redundant examples',
   'Conflicting instructions and examples',
   'Undefined domain terminology',
   'Irrelevant background context'],
  'The requested and demonstrated output conventions conflict. This differs from repeating an example, '
  'leaving terminology undefined or including off-task background.',
  'prompting',
  'Conflicting instructions and examples'),
 ('What do labels and delimiters contribute to a prompt containing directions and reference documents?',
  ['An enforced priority hierarchy between documents',
   'A guarantee that reference content is trustworthy',
   'Clearer structure for parsing the supplied information',
   'A requirement that the response repeat those labels'],
  'Labels and delimiters help the model parse prompt sections. They do not independently establish '
  'trust, enforce priority rules or require the same markup in the response.',
  'prompting',
  'Structure: ordering, labeling and delimiters'),
 ('A prompt attempts several distinct cognitive operations in one pass. Which redesign does Google '
  'recommend testing?',
  ['Assign a more specialized persona',
   'Add demonstrations of the final output',
   'Specify a more compact answer format',
   'Separate the operations into individual prompts'],
  'Google identifies too many distinct cognitive actions in a single pass as a prompt-design issue and '
  'recommends separate prompts. Roles, examples and output formats may help other issues but do not '
  'themselves reduce the operations per request.',
  'prompting',
  'Prompt and system design issues: too many tasks'),
 ('Which workflow is prompt chaining?',
  ['Using one response as input to a later prompt',
   'Sending the same prompt to unrelated models',
   'Adding several examples to a single prompt',
   'Adjusting weights with a training dataset'],
  'Prompt chaining connects prompts by passing information from one response into a subsequent prompt. '
  'Multiple examples in one request are not a chain.',
  'glossary',
  'prompt chaining'),
 ('Which approach combines intermediate reasoning with actions that obtain information through tools?',
  ['Zero-shot classification', 'ReAct', 'Role prompting alone', 'Output-format prompting'],
  'ReAct combines reasoning and action, allowing interaction with tools as part of solving a task. '
  'Assigning a role or specifying a format alone does not create that loop.',
  'study',
  'p8 ReAct'),
 ('A demonstration includes intermediate reasoning before its conclusion. Which prompting technique '
  'does this illustrate?',
  ['Role prompting', 'Zero-shot prompting', 'Chain-of-thought prompting', 'Prompt tuning'],
  'Worked intermediate reasoning illustrates chain-of-thought prompting. A role assignment, absence of '
  'demonstrations or learned prompt parameters is a different technique. The demonstration does not '
  'guarantee correctness.',
  'study',
  'p8 chain-of-thought'),
 ('On a model that supports it, which parameter primarily adjusts randomness during token sampling?',
  ['Output-token limit', 'Context-window capacity', 'Number of input examples', 'Temperature'],
  'Temperature influences randomness in token selection where the model supports this setting. It does '
  'not control context capacity or guarantee factual correctness. Some current models ignore custom '
  'sampling settings.',
  'parameters',
  'Temperature; model support caveat'),
 ('An application must limit how much text a model can generate per response. Which control caps that '
  'length?',
  ['Maximum output tokens', 'Input context capacity', 'Sampling temperature', 'Source-document count'],
  'The maximum output-token setting limits generated length. Context capacity concerns accepted input '
  'and other context use; temperature concerns sampling behavior.',
  'parameters',
  'Maximum output tokens'),
 ('Which output property do configured safety filters primarily assess?',
  ['Support for factual claims in cited sources',
   'Potentially harmful content categories',
   'Compliance with a requested JSON structure',
   'Fluency and grammatical accuracy'],
  'Safety filters screen potentially harmful content under configured categories. Factual grounding, '
  'output structure and language quality require different checks.',
  'study',
  'p8 safety settings; p9 model limitations'),
 ('Which prompt component briefly restates key constraints and response requirements near the end?',
  ['Persona', 'Context', 'Recap', 'Few-shot examples'],
  'A recap re-emphasizes key prompt requirements, especially constraints and output format. It differs '
  'from assigning a role, supplying background or showing completed examples.',
  'prompting',
  'Components of a prompt: recap'),
 ('What does a prompt template separate from the task-specific values inserted for each request?',
  ['The predicted answer from its confidence score',
   'The trained weights from the model architecture',
   'The evaluation rating from its reference answer',
   'The reusable instructions from the variable inputs'],
  'A prompt template provides a reusable instruction structure with insertion points for changing '
  'inputs. It is a request-construction tool rather than a model artifact or evaluation result.',
  'prompting',
  'Sample prompt template')]
