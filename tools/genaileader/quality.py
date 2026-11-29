"""Original output-quality items, continuing the two-item reviewed pilot."""
ROWS = [
# 003 C
('An assistant must answer from company procedures unavailable on the public web. Which grounding source fits?',
 ['Public search results alone','The pretrained model\'s stored knowledge','The company\'s connected document collection','Public map listings for company offices'],
 'Grounding can use the organization\'s document collection through Agent Search or RAG Engine. Public search or general pretrained knowledge does not supply private procedures that were never made available there.','grounding','Grounding with Agent Search and RAG Engine'),
# 004 D
('An answer depends on newly published public information. Which grounding option can connect the model to web results?',
 ['A fixed prompt example','A stored model checkpoint','A static training label table','Grounding with Google Search'],
 'Google Search grounding connects supported models to information from search results. A fixed checkpoint or example does not itself retrieve new public information.','grounding','Grounding with Google Search'),
# 005 A
('In RAG, what does the retrieval stage select in response to the user\'s query?',
 ['Relevant material from the knowledge source','Updated weights for the language model','A replacement model vocabulary','The final wording of the generated answer'],
 'Retrieval finds information relevant to the query. That information then guides generation; it does not update the model\'s weights or itself compose the final response.','rag','Retrieval'),
# 006 B
('After relevant passages are retrieved, how are they normally used in retrieval-augmented generation?',
 ['As new weights replacing the original model','As context accompanying the user query','As labels for an immediate training run','As an independent evaluation set only'],
 'The retrieved material is added to the context alongside the query. RAG supplies runtime information rather than requiring an immediate update to learned model weights.','rag','Generation; context augmentation'),
# 007 C
('What is document chunking in a RAG preparation workflow?',
 ['Assigning a model version to each document','Converting documents into output probabilities','Splitting documents into smaller text units','Combining every document into one prediction'],
 'Chunking divides documents into smaller units during transformation before indexing. These units can be embedded and retrieved as relevant pieces of the knowledge source.','rag','Data transformation; embedding; retrieval'),
# 008 D
('A response accurately reflects a source that contains an error. Which description can still apply to the response?',
 ['Factually correct and ungrounded','Factually correct and source-independent','Unsupported by the supplied source','Grounded but factually incorrect'],
 'Groundedness concerns support from source material. A source can itself be wrong, so faithful use of it does not guarantee factual correctness.','glossary','groundedness: grounded model not always factual'),
# 009 A
('What does a model\'s knowledge cutoff indicate?',
 ['A boundary on the information covered by its training','The date after which it stops accepting requests','The expiry date of every generated response','The time at which its context window resets'],
 'A cutoff concerns the information available in the model\'s training. Later events may require current external context or grounding; the cutoff is not a service expiry.','study','p9 knowledge cutoff'),
# 010 B
('An assistant invents a nonexistent policy while writing fluent, confident prose. Which limitation does this illustrate?',
 ['A context-window expansion','A hallucination','A supervised training label','A deterministic retrieval result'],
 'Hallucinations are inaccurate or unsupported generated content. Fluency and confidence do not establish that the described policy exists.','study','p9 hallucinations'),
# 011 C
('A model scores well on common requests. Which evaluation addition targets weaknesses in rare but valid situations?',
 ['More copies of the highest-scoring examples','Only requests with the shortest responses','Representative edge-case scenarios','Only inputs already used during training'],
 'Rare and atypical cases can expose weaknesses hidden by average performance on common requests. Evaluation should deliberately include relevant edge cases.','study','p9 edge cases'),
# 012 D
('For a high-impact decision, what does human-in-the-loop oversight add to a model workflow?',
 ['A guaranteed replacement for all model evaluation','Automatic approval of every fluent response','A fixed increase in the model\'s context capacity','Human review and accountable judgment'],
 'Human oversight adds review and accountability in high-stakes uses. It does not guarantee correctness or replace evaluation, and it is distinct from changing model capacity.','study','p9 sensitive applications and high-risk decisions'),
# 013 A
('Which review arrangement addresses both release-time defects and issues discovered in actual use?',
 ['Review before deployment plus continuing feedback afterward','Repeated training-set checks with no deployed feedback','A one-time signoff followed only by uptime measurement','User ratings collected only before a first release'],
 'Predeployment review can catch defects before impact, while postdeployment review and feedback address experience in use. One phase does not make the other unnecessary.','study','p9 pre-generation and post-generation review'),
# 014 B
('An evaluator checks whether a response respected the requested constraints. Which targeted metric matches this assessment?',
 ['Text quality','Instruction following','Response latency','Training throughput'],
 'Instruction-following evaluation measures adherence to the prompt\'s instructions and constraints. Text quality evaluates linguistic properties rather than compliance with every requested requirement.','eval-metrics','Targeted quality metrics: INSTRUCTION_FOLLOWING'),
# 015 C
('An evaluator scores fluency, coherence and grammar. Which targeted quality dimension is being measured?',
 ['Source groundedness','Tool-use correctness','Text quality','Service availability'],
 'Text quality concerns the linguistic quality of a response. It does not by itself measure factual support, tool-call correctness or operational availability.','eval-metrics','Targeted quality metrics: TEXT_QUALITY'),
# 016 D
('A team applies the same scoring guidelines to every evaluation example. Which rubric type is this?',
 ['A prompt-specific adaptive rubric','An input-token count','A production request sample','A static rubric'],
 'A static rubric uses a fixed set of guidelines across examples. Adaptive rubrics instead tailor evaluation criteria to individual prompts.','eval-metrics','Static rubrics'),
# 017 A
('A specialized acceptance rule is not represented by the built-in metrics. Which evaluation option can express that rule?',
 ['Custom evaluation logic','A different model display name','A larger output-token allowance','An additional deployment region'],
 'The evaluation service supports custom functions for specialized requirements. This lets a team define evaluation logic beyond the built-in metrics without confusing evaluation with deployment or generation settings.','evaluation','Custom functions'),
# 018 B
('Which evaluation approach uses deterministic comparisons when reference answers are available?',
 ['An LLM judge with an adaptive rubric','Computation-based metrics','A human-review escalation queue','A free-form user satisfaction survey'],
 'Computation-based metrics use deterministic algorithms such as ROUGE or BLEU against available references. They differ from asking an LLM judge to assess a response.','evaluation','Computation-based metrics'),
# 019 C
('A deployed model\'s accuracy changes as production data evolves. Which lifecycle activity helps detect that change?',
 ['Initial model selection','Source-file archiving','Drift monitoring','Static prompt formatting'],
 'Model monitoring watches deployed behavior for changes over time. Initial selection alone cannot reveal later performance changes caused by evolving usage or data.','study','p9 drift monitoring'),
# 020 D
('Two candidate models are being compared for a business task. Which evaluation design makes their results comparable?',
 ['Different tasks chosen separately for each model','Only each model\'s own preferred examples','Different acceptance rules for the two candidates','Shared representative examples and evaluation criteria'],
 'Comparison should assess candidates against the same intended tasks and criteria. Different tasks or rules can make score differences reflect the evaluation setup rather than model suitability.','evaluation','Use cases: compare models on specific tasks and criteria'),
]
