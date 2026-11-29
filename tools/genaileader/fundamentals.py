# Additional original items, beginning at GAL-FUN-007. Keys follow A/B/C/D by ID.
ROWS = [
# 007 C
('Which statement correctly places machine learning within the wider field of artificial intelligence?',
 ['AI requires every system to learn from data','Machine learning includes every form of AI','Machine learning is one approach within AI','AI and machine learning are separate fields'],
 'Machine learning is a subfield of AI that learns from data. AI is the broader field, so not every AI method must be machine learning.','study','p3 AI and ML definitions'),
# 008 D
('Which architectural feature makes a neural network a deep-learning model?',
 ['A large vocabulary of output labels','A continuously refreshed source database','A mixture of text and image inputs','Multiple layers learning representations'],
 'Deep learning uses neural networks with many layers. Dataset freshness, input modalities and the number of labels do not by themselves establish this architecture.','study','p3 deep learning'),
# 009 A
('A system predicts delivery duration from parcel features. Why can this be a discriminative model?',
 ['It predicts an outcome from input features','It produces a newly composed parcel description','It discovers groups without target outcomes','It reconstructs missing parts of parcel photos'],
 'Discriminative models predict labels from features, including numeric outcomes in regression. They are not restricted to categorical classification.','glossary','discriminative model'),
# 010 B
('Which project falls within natural language processing even when it does not generate new prose?',
 ['Grouping product photos by visual similarity','Identifying the language of customer messages','Estimating delivery distance from coordinates','Recognizing objects in warehouse camera frames'],
 'Natural language processing covers analysis as well as generation of human language. Identifying the language of messages is a language-analysis task.','ai-glossary','NLP and LLM; study3'),
# 011 C
('A team collects support requests for supervised urgency prediction. What additional information should the training examples include?',
 ['A unique identifier for each stored request','A timestamp recording when each file arrived','An urgency outcome paired with each request','A random cluster number for each request'],
 'Supervised learning requires input examples paired with the outcomes to predict. Identifiers and timestamps may be features, but they do not supply the urgency target.','study','p3 supervised learning'),
# 012 D
('A forecast must return expected electricity use in kilowatt-hours. Which output fits a regression task?',
 ['A label from low, medium and high','A list of similar historical customers','A cluster identifier for the building','A numerical quantity such as 18.6'],
 'Regression predicts a numerical quantity. A predefined usage band would instead be a classification output, even if that band describes the same business domain.','glossary','regression model; classification model'),
# 013 A
('A support model assigns requests to billing, delivery or returns. What is its predicted output type?',
 ['A predefined class','A continuous measurement','An unlabeled cluster','A generated document'],
 'Classification predicts a class from a defined set. The department labels are categories rather than continuously measured quantities or newly discovered groups.','glossary','classification model'),
# 014 B
('After clustering customer records, how may a business analyst add meaning to the discovered groups?',
 ['Convert cluster identifiers into ranked scores','Review group characteristics and name segments','Treat each group as an existing risk grade','Assign each member the same sales forecast'],
 'A person may examine and interpret clusters after the algorithm groups related examples. The resulting group numbers do not inherently provide business rankings or identical predictions.','glossary','clustering: optional human interpretation after grouping'),
# 015 C
('Which source supplies surrogate labels during self-supervised learning?',
 ['A separately commissioned human rating panel','A business taxonomy applied by annotators','Structure already present in unlabeled examples','Final outcomes collected after model deployment'],
 'Self-supervised methods create surrogate labels from unlabeled examples. This distinguishes the approach from requiring a person to supply each training label.','glossary','self-supervised learning'),
# 016 D
('In reinforcement learning, a simulation returns a numerical result after an action. What is that result?',
 ['A policy parameter','A state description','An action selection','A reward signal'],
 'A reward is the numerical result of an action in a state, supplied by the environment. The policy determines how actions are chosen rather than being that feedback value.','glossary','reward; policy'),
# 017 A
('Which representation makes sales records structured rather than a free-form narrative?',
 ['Defined fields for date, item and amount','A scanned image of each handwritten receipt','An audio explanation of each transaction','A paragraph describing each customer visit'],
 'Structured data follows an organized representation such as fields in a relational table. The subject matter being sales does not make a recording or narrative structured.','study','p4 structured and unstructured data'),
# 018 B
('Which part of a support archive remains unstructured even when its file names follow a fixed convention?',
 ['A table of message arrival timestamps','The free-form content of voice recordings','A column of customer account identifiers','The enumerated status field for each case'],
 'A regular file-naming scheme does not impose a relational structure on the recorded speech itself. The voice content remains unstructured data.','study','p4 data types'),
# 019 C
('Which field represents a category rather than a measured numerical quantity?',
 ['Package mass in kilograms','Trip duration in minutes','Delivery service tier','Invoice value in dollars'],
 'A service tier is a named class. Mass, duration and monetary value describe quantities whose numerical relationships have meaning.','glossary','categorical data; numerical data'),
# 020 D
('Why should a numeric customer identifier usually be treated as categorical data?',
 ['Its digit count determines customer value','Its average estimates the typical customer','Its increments measure elapsed account time','Its arithmetic differences have no business size'],
 'Digits can encode an identifier rather than a quantity. Subtracting two customer identifiers does not measure how much larger one customer is than another.','glossary','numerical data: numeric-looking postal codes are categorical'),
# 021 A
('A loan example contains applicant features but no repayment outcome. What makes the example unlabeled?',
 ['The target outcome is absent','The feature values are numerical','The fields use a fixed schema','The record has not been clustered'],
 'An unlabeled example has features but lacks its target label. Its fields can still be structured, numerical and usable for prediction.','glossary','unlabeled example'),
# 022 B
('Required delivery dates are blank in many otherwise correct records. Which data-quality dimension is affected most directly?',
 ['Consistency','Completeness','Relevance','Accuracy'],
 'Completeness concerns whether needed information is present. A missing date is a completeness problem even when the values that are present are accurate.','study','p4 quality data'),
# 023 C
('Two source systems store weight in the same column using different units. Which preparation action addresses consistency?',
 ['Retain only the larger source dataset','Replace missing dates with a shared default','Convert weight values to a common unit','Remove customers outside the target market'],
 'Consistent representations require reconciling units before combining data. Removing irrelevant records or filling missing fields addresses different quality concerns.','study','p4 consistent quality data and preparation'),
# 024 D
('A warranty assistant is trained on accurate restaurant menus. Which data issue remains despite correct records?',
 ['Incomplete menu item fields','Inconsistent menu price units','Inaccurate restaurant addresses','Irrelevance to warranty questions'],
 'Data must be relevant to the intended use as well as accurate. Correct restaurant information does not provide the knowledge needed for warranty questions.','study','p4 quality data: relevance'),
# 025 A
('A supplier ledger records a verified price incorrectly in every system. Which quality problem remains?',
 ['Accuracy','Accessibility','Consistency','Completeness'],
 'A consistently repeated incorrect value is still inaccurate. Agreement between systems does not establish that the recorded value matches reality.','study','p4 quality data: accurate and consistent'),
# 026 B
('A training dataset exists, but its format cannot be used by the pipeline. What needs improvement?',
 ['The diversity of target labels','The usability of the available data','The number of deployment regions','The length of generated responses'],
 'Accessible training data must be available and usable in an appropriate format. Merely knowing where the data exists does not make it usable by the pipeline.','study','p4 accessible data'),
# 027 C
('Which activity belongs to data ingestion rather than model deployment?',
 ['Publishing a prediction endpoint','Allocating capacity for live requests','Collecting records from source systems','Making a trained model available to users'],
 'Ingestion collects source data for the pipeline. Deployment makes a trained model available for use rather than gathering its input records.','study','p4 ML lifecycle'),
# 028 D
('A pipeline has ingested customer files. What should data preparation produce for subsequent model training?',
 ['A production endpoint with request routing','A schedule for post-release monitoring','A generated answer for each new user','Cleaned data in a usable representation'],
 'Preparation cleans and transforms raw data into a usable form. Deployment and monitoring have different roles later in the lifecycle.','study','p4 data ingestion and preparation'),
# 029 A
('Which change belongs to model training rather than merely storing a new dataset?',
 ['Learning model behavior from examples','Assigning access permissions to a bucket','Archiving another copy of source files','Publishing a version label in a catalog'],
 'Training creates or refines the model using data. Storage, permissions and catalog records support the workflow without themselves teaching the model.','study','p4 model training'),
# 030 B
('A trained model passes evaluation but is unavailable to users. Which lifecycle activity makes it usable?',
 ['Source data ingestion','Model deployment','Dataset preparation','Training label review'],
 'Deployment makes a trained model available for use. Completing training and evaluation alone does not expose the model to its intended users.','study','p4 model deployment'),
# 031 C
('A model is serving customers. Which responsibility remains part of model management after launch?',
 ['Collecting the first training examples','Defining the original target outcome','Maintaining the deployed model over time','Choosing the initial learning approach'],
 'Model management continues after deployment and covers maintaining models over time. Deployment is not the end of the lifecycle.','study','p4 model management'),
# 032 D
('Which operation uses an existing model without constituting another training pass?',
 ['Refining weights on labeled examples','Learning a task-specific soft prompt','Updating parameters from new examples','Generating a response to a user input'],
 'Inference applies the trained model to an input to produce a prediction or response. Updating learned parameters is training rather than this use of the model.','glossary','inference; prompt tuning'),
# 033 A
('Which delivery pattern fits batch inference rather than predictions generated on demand?',
 ['Precomputing a weekly set of forecasts','Answering each question as it arrives','Scoring a transaction during checkout','Responding to a live spoken request'],
 'Batch inference processes multiple examples together and can prepare predictions ahead of their use. Online inference produces predictions when individual requests arrive.','glossary','batch inference; online inference'),
# 034 B
('A team repeatedly compares model versions before final testing. Which dataset should support that comparison?',
 ['The reserved final test set','A separate validation set','The eventual production request log','A combined training and test set'],
 'The validation set supports initial and repeated evaluation while selecting a model. The final test set should remain separate so it can provide a less biased final assessment.','glossary','validation set; test set'),
# 035 C
('Why keep final test examples out of both training and model-selection decisions?',
 ['To increase the number of learned parameters','To make the examples independent of the task','To preserve a less biased final evaluation','To replace the need for a validation set'],
 'The test set is only indirectly associated with training and provides a less biased evaluation. Reusing it to train or choose the model undermines that separation.','glossary','test set'),
# 036 D
('Which result most directly challenges a claim that a model generalizes well?',
 ['Comparable performance across two unseen sets','Lower error on a new representative sample','Stable quality across new customer groups','Strong training results but poor unseen results'],
 'Overfitting can produce excellent training results while failing on new data. Generalization must be supported by performance beyond the training examples.','glossary','overfitting'),
# 037 A
('Why might one foundation model serve as a starting point for several specialized business applications?',
 ['Broad training supports adaptation to many tasks','Its output format stays identical across tasks','Its parameters update whenever users send data','Its training data covers each future business rule'],
 'Foundation models learn from broad data and can be adapted to different downstream tasks. This does not guarantee knowledge of future rules or automatic learning from every user interaction.','study','p3 foundation models'),
# 038 B
('Which statement correctly relates large language models to the broader foundation-model category?',
 ['Every foundation model is exclusively text-based','LLMs specialize in understanding and generating language','LLMs are data stores used to index foundation models','Foundation models require an LLM for every prediction'],
 'An LLM is a type of foundation model designed around human language. The broader category also includes models supporting other data types and tasks.','study','p3 large language models'),
# 039 C
('How does a diffusion generator develop an image from an initially noisy representation?',
 ['By retrieving the nearest complete stored image','By sorting existing pixels into labeled groups','By iteratively removing noise from the representation','By translating each input word into a fixed pixel'],
 'Diffusion generation iteratively denoises a noisy starting representation. This describes a generative process, not retrieval of a complete existing image.','diffusion','section2.2 diffusion models: iterative denoising process'),
# 040 D
('What does prompt tuning learn while the underlying model parameters remain frozen?',
 ['A replacement output vocabulary','A rewritten plain-language instruction','A new set of retrieval documents','A task-specific prefix of input vectors'],
 'Prompt tuning learns a soft prompt: task-specific vectors prepended to the input. It differs from manually editing text instructions or updating the underlying model weights.','glossary','prompt tuning'),
# 041 A
('Which Google model family is positioned for conversational assistance and multimodal question answering?',
 ['Gemini','Imagen','Veo','Cloud Translation'],
 'Gemini supports multimodal understanding, conversation, content creation and question answering. Imagen and Veo focus on image and video generation respectively.','study','p4 Google model families'),
# 042 B
('Which requested deliverable matches Imagen\'s core generative capability?',
 ['A spoken rendition of a paragraph','An illustration based on a written brief','A video sequence continuing a still image','A structured extraction of invoice fields'],
 'Imagen generates images from text descriptions. Speech synthesis, video generation and document field extraction are different capabilities.','study','p4 Imagen'),
# 043 C
('A team has a still image and wants to generate moving content from it. Which family fits?',
 ['Gemma','Imagen','Veo','Cloud Vision'],
 'Veo supports video generation from text descriptions or still images. Cloud Vision analyzes images rather than generating the requested video.','study','p4 Veo; p7 Cloud Vision'),
# 044 D
('A model understands photographs but returns text. What must be checked before using it to create illustrations?',
 ['Whether it accepts longer written descriptions','Whether it can identify the photograph language','Whether its context window includes more photos','Whether it supports generating image output'],
 'Input and output modalities must both fit the task. Understanding image inputs does not establish that a model can generate image outputs.','study','p10 model modality'),
# 045 A
('Two models meet the accuracy requirement. A live assistant needs faster replies. Which measure should decide?',
 ['Response latency under representative use','Number of labels in the training taxonomy','Maximum duration of the original training run','Count of files in the source archive'],
 'Latency is the response-time requirement for the use case. When accuracy is already sufficient, actual response time can distinguish models for a live interaction.','study','p10 latency and model performance'),
# 046 B
('A larger model improves quality slightly but exceeds the project budget. What comparison is most useful?',
 ['Parameter count without application testing','Task performance relative to operating cost','Training duration without deployment estimates','Maximum output length across unrelated prompts'],
 'Model selection weighs accuracy, speed and efficiency against cost. A larger model is not automatically the best business fit when a smaller one meets the need.','study','p10 performance and cost tradeoffs'),
# 047 C
('A successful prototype fails during peak traffic. Which model-selection factor was inadequately assessed?',
 ['The spelling of category labels','The original dataset file extension','Availability and reliability under load','The number of prompt demonstrations'],
 'Availability and reliability include dependable performance under expected load. Prototype performance alone does not establish that the service will remain usable during peaks.','study','p10 availability and reliability'),
# 048 D
('Demand is expected to grow substantially after launch. What should the deployment design accommodate?',
 ['A fixed copy of the initial request volume','A shorter list of acceptable answer formats','A single permanent set of example prompts','An increase in required serving capacity'],
 'Scalability concerns accommodating growing demand. An AI system must be able to expand the resources needed to serve that demand rather than assuming prototype traffic will remain fixed.','ai-operations','Design for scalability'),
# 049 A
('Which landscape layer contains the interface through which employees directly use generative AI capabilities?',
 ['The application layer','The model layer','The infrastructure layer','The data ingestion layer'],
 'The generative-AI-powered application is the user-facing layer. Models and infrastructure provide underlying capabilities rather than the interface itself.','study','p4 gen AI landscape'),
# 050 B
('What distinguishes an agent layer from a model that only produces a response to one prompt?',
 ['It stores the original training dataset','It pursues a goal using available tools','It provides the physical accelerator chips','It supplies the network billing account'],
 'The agent layer uses inputs and tools to work toward a goal. A model supplies learned capabilities, while infrastructure supplies underlying computing resources.','study','p4 agent and landscape layers'),
# 051 C
('Which layer supplies deployment tools and data-management APIs that connect models with applications and agents?',
 ['Physical infrastructure','User-facing application','AI platform','Training dataset'],
 'The platform layer supplies APIs, data management and deployment tooling, bridging models and agents while simplifying infrastructure complexity.','study','p4 platform layer'),
# 052 D
('An AI application calls a learned algorithm to produce responses. Which landscape component is that algorithm?',
 ['The user interface','The storage infrastructure','The deployment platform','The generative model'],
 'The model is the trained algorithm that learns patterns and generates responses. The application and platform call or manage it rather than being that learned component.','study','p4 model layer'),
# 053 A
('Which resource belongs to the infrastructure layer rather than the application interface?',
 ['Compute accelerators and storage','A customer-facing chat screen','A reusable meeting-summary template','A generated product description'],
 'Infrastructure supplies core compute and storage resources for models and training data. User interfaces and generated content belong to different parts of the system.','study','p4 infrastructure layer'),
# 054 B
('An assistant writes an original product description from specifications. Which business capability does this demonstrate?',
 ['Discovering an existing document','Creating new content','Condensing a longer report','Scheduling a repeated handoff'],
 'Creating involves generating new content. The task does not merely retrieve an existing document or shorten a provided longer description.','study','p3 create, discover, summarize, automate'),
# 055 C
('Which output is a summary rather than newly requested creative content?',
 ['A new slogan inspired by customer preferences','A fictional story built around a product','A concise account of a supplied report','A new illustration based on brand guidelines'],
 'Summarization condenses supplied information into a shorter account. Creating a slogan, story or illustration asks for new content rather than a condensed report.','study','p3 summarize'),
# 056 D
('An assistant locates the relevant maintenance note across an archive. Which business capability is demonstrated?',
 ['Creating an original maintenance policy','Summarizing every archived document','Automating an equipment purchase','Discovering needed information'],
 'Discovery finds relevant information when needed. Locating an existing note differs from creating a new policy or summarizing all documents.','study','p3 discover'),
# 057 A
('A system passes approved service requests between teams automatically. Which capability is demonstrated?',
 ['Automating a workflow','Generating a new policy','Discovering source documents','Summarizing a long discussion'],
 'Automation handles tasks or handoffs that previously required manual work. This scenario describes execution of the process rather than content creation or summarization.','study','p3 automate'),
# 058 B
('Which dataset is most consistent with broad foundation-model pretraining rather than task-specific refinement?',
 ['A small set of approved support replies','A large collection spanning many subjects','A final held-out evaluation sample','A narrow collection of task demonstrations'],
 'Pretraining uses a large, broad dataset to establish general capability. Task-specific refinement uses examples focused on a narrower intended use.','glossary','pre-training; fine-tuning'),
# 059 C
('A model needs stable, specialized response behavior learned from approved examples. Which approach changes its learned behavior?',
 ['Retrieving the newest policy at query time','Adding a reference link to each answer','Fine-tuning on task-specific examples','Increasing the maximum response length'],
 'Fine-tuning performs further task-specific training on a pretrained model. Retrieval supplies runtime information and output limits constrain length; neither by itself performs this additional learning.','glossary','fine-tuning; study9'),
# 060 D
('Which value is normally learned during model training rather than chosen as a training setting?',
 ['The number of training epochs','The selected training batch size','The initial learning rate','A model weight parameter'],
 'Model parameters such as weights are learned during training. Hyperparameters such as batch size and learning rate govern the training process and are chosen outside that learned parameter set.','glossary','parameter; hyperparameter'),
]
