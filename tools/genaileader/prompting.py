"""Original prompting items, continuing the two-item reviewed pilot."""
ROWS = [
# 003 C
('Which prompt component tells the model the work it should perform?',
 ['Background context','A worked example','Task instructions','A model version name'],
 'Task instructions specify what the model should do and how to approach it. Background information and examples can help, but serve distinct prompt roles.','prompting','Components of a prompt: instructions'),
# 004 D
('A prompt includes the company\'s return policy before asking for a reply. What role does that policy play?',
 ['A target output format','A worked response example','A sampling parameter','Task-relevant context'],
 'The policy supplies background information needed for the task. It is neither an example reply nor a control over sampling or response structure.','prompting','Components of a prompt: contextual information'),
# 005 A
('A downstream system expects three named fields. Which prompt addition directly communicates the required response structure?',
 ['A specified JSON schema or field format','A longer background description','An alternative model persona','A higher response-token allowance'],
 'A response-format instruction describes the requested structure, such as JSON fields. Context length, persona and token allowance do not specify those fields. A prompt alone is not a guarantee of schema compliance.','prompting','Response format'),
# 006 B
('What does assigning a professional persona in a prompt primarily influence?',
 ['The date of the model\'s training cutoff','The style and perspective of the response','The number of stored model parameters','The permissions of connected data sources'],
 'Role prompting guides tone, style and focus. It does not retrain the model, change its knowledge cutoff or grant access to external information.','study','p8 role prompting'),
# 007 C
('A prompt gives instructions and source material but no demonstrations. Which prompting approach does it use?',
 ['One-shot prompting','Few-shot prompting','Zero-shot prompting','Fine-tuning'],
 'Zero-shot prompting supplies no task demonstrations. Instructions and context do not themselves make the prompt one-shot or few-shot.','study','p8 zero-shot prompting'),
# 008 D
('A prompt contains one completed input-output example followed by a new input. Which approach is this?',
 ['Zero-shot prompting','Prompt tuning','Model pretraining','One-shot prompting'],
 'One-shot prompting supplies one task demonstration. The example is part of the request rather than a model-training operation.','study','p8 one-shot prompting'),
# 009 A
('A prompt succeeds on ordinary inputs but fails on unusual valid cases. Which example change is most useful?',
 ['Include demonstrations of those edge cases','Repeat the easiest example several times','Replace examples with longer role descriptions','Remove examples with uncommon input forms'],
 'Relevant examples can demonstrate how to handle edge cases. Repeating only easy cases leaves the unclear behavior unaddressed. The revised prompt still needs evaluation.','prompting','Examples and edge cases'),
# 010 B
('A prompt says to return category names, but its examples return numbers. What should be repaired first?',
 ['The size of the context window','The conflict between directions and examples','The model\'s deployment region','The maximum number of output tokens'],
 'Instructions and examples should communicate consistent expectations. Conflicting output conventions make the intended behavior unclear; increasing capacity does not resolve the contradiction.','prompting','Conflicting or contradictory instructions and examples'),
# 011 C
('What is the principal purpose of delimiting a supplied document separately from the task directions?',
 ['To change the model\'s stored vocabulary','To increase the input-token allowance','To clarify the roles of prompt sections','To replace the need for relevant context'],
 'Delimiters and labels organize a prompt so the model can distinguish directions from supplied material. They do not change the underlying vocabulary or context capacity.','prompting','Structure: ordering, labeling and delimiters'),
# 012 D
('A request combines several dependent analyses and repeatedly misses a step. Which prompt redesign is appropriate to test?',
 ['Increase randomness across all outputs','Remove the intermediate task requirements','Repeat the entire request in one paragraph','Break the work into explicit subtasks'],
 'Breaking complex work into smaller tasks can make the requirements easier to follow. The redesigned approach must be tested rather than assumed to improve every model or task.','prompting','Break down complex tasks'),
# 013 A
('Which workflow is prompt chaining?',
 ['Using one response as input to a later prompt','Sending the same prompt to unrelated models','Adding several examples to a single prompt','Adjusting weights with a training dataset'],
 'Prompt chaining connects prompts by passing information from one response into a subsequent prompt. Multiple examples in one request are not a chain.','glossary','prompt chaining'),
# 014 B
('Which approach combines intermediate reasoning with actions that obtain information through tools?',
 ['Zero-shot classification','ReAct','Role prompting alone','Output-format prompting'],
 'ReAct combines reasoning and action, allowing interaction with tools as part of solving a task. Assigning a role or specifying a format alone does not create that loop.','study','p8 ReAct'),
# 015 C
('A demonstration includes intermediate steps before its final conclusion. Which prompting technique does this illustrate?',
 ['Entity extraction','Semantic retrieval','Chain-of-thought prompting','Model quantization'],
 'Worked intermediate reasoning exemplifies chain-of-thought prompting. This describes a prompt technique, not proof that the reasoning or final answer is correct.','study','p8 chain-of-thought'),
# 016 D
('On a model that supports it, which parameter primarily adjusts randomness during token sampling?',
 ['Output-token limit','Context-window capacity','Number of input examples','Temperature'],
 'Temperature influences randomness in token selection where the model supports this setting. It does not control context capacity or guarantee factual correctness. Some current models ignore custom sampling settings.','parameters','Temperature; model support caveat'),
# 017 A
('An application must limit how much text a model can generate per response. Which control caps that length?',
 ['Maximum output tokens','Input context capacity','Sampling temperature','Source-document count'],
 'The maximum output-token setting limits generated length. Context capacity concerns accepted input and other context use; temperature concerns sampling behavior.','parameters','Maximum output tokens'),
# 018 B
('An answer passes the configured content-safety filters. Which conclusion is justified?',
 ['Its claims have been verified against sources','It was not blocked by those safety settings','Its instructions were followed without omissions','It is suitable for every business decision'],
 'Safety filters screen configured harmful-content categories. Passing those filters does not prove factual accuracy, instruction adherence or suitability for a particular decision.','study','p8 safety settings; p9 model limitations'),
# 019 C
('A team has two revised prompts for the same task. How should it choose between them?',
 ['Choose the longer prompt without testing','Choose the prompt with the newest wording','Compare outputs on representative task examples','Compare only the number of instruction lines'],
 'Prompt design is iterative. Comparing performance on representative examples tests the behavior needed for the task instead of treating wording length or novelty as evidence.','prompting','Iterate and evaluate prompts'),
# 020 D
('A service applies the same task instructions to changing customer inputs. What does a prompt template provide?',
 ['A copy of the model\'s learned parameters','A replacement for the evaluation dataset','A fixed answer for all customer requests','Reusable structure with variable input fields'],
 'A template combines stable instructions and organization with places for changing inputs. It does not imply that every request should receive the same answer.','prompting','Sample prompt template'),
]
