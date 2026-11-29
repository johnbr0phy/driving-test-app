"""Original items with source-backed review repairs."""
ROWS = [('A salesperson needs help composing a response within an existing email thread. Which Workspace '
  'integration fits?',
  ['Gemini in Meet', 'Gemini in Slides', 'Gemini in Sheets', 'Gemini in Gmail'],
  'Gemini in Gmail supports drafting emails and working with thread details. The other integrations apply AI '
  'within meetings, presentations or spreadsheets.',
  'workspace',
  'Conquer your inbox'),
 ('Where does Meet save the generated notes document after a meeting?',
  ["The organizer's Google Drive",
   "Each attendee's personal Google Keep",
   "The meeting's Google Chat history",
   "The presenter's shared Slides deck"],
  "Meet saves the generated notes document in the meeting organizer's Google Drive. Links may be shared "
  'through other channels; those links do not change where the document is stored.',
  'meet-notes',
  'After the meeting: notes document stored in organizer Google Drive'),
 ('A presenter wants an illustration generated directly in an existing deck. Which integration is designed '
  'for this workflow?',
  ['Gemini in Drive', 'Gemini in Slides', 'Gemini in Gmail', 'Gemini in Meet'],
  'The study guide identifies image generation in Slides as a Workspace integration. This keeps the '
  'image-creation workflow inside the presentation application.',
  'study',
  'p5 Google Workspace with Gemini'),
 ('A team wants to organize tabular sales data using natural-language requests. Which Workspace integration '
  'is the closest fit?',
  ['Gemini in Vids', 'Gemini in Meet', 'Gemini in Sheets', 'Gemini in Gmail'],
  'Gemini in Sheets supports spreadsheet creation and work with tables through natural-language prompts. '
  'This matches a tabular-data workflow.',
  'workspace',
  'Become a data expert instantly'),
 ('Which Google offering is positioned as an everyday conversational assistant for brainstorming and content '
  'creation?',
  ['Customer Experience Insights', 'Agent Assist', 'Gemini Notebook', 'Gemini app'],
  'The Gemini app is the everyday AI assistant for brainstorming, content creation and analysis. Notebook '
  'focuses on supplied source material; Agent Assist and Customer Experience Insights target contact-center '
  'workflows.',
  'workspace',
  'Gemini: secure everyday AI assistant at work'),
 ('An analyst repeatedly applies the same review instructions in Gemini. Which feature packages those '
  'instructions for reuse?',
  ['A Gem', 'A conversation profile', 'A model checkpoint', 'A search data store'],
  'Gems are personalized assistants in Gemini that follow specific instructions. Conversation profiles '
  'configure Agent Assist, while model checkpoints and search data stores serve different purposes.',
  'study',
  'p8 Gems'),
 ('What happens when a user selects a citation in a Gemini Notebook chat response?',
  ['It starts a web search for related publications',
   'It opens the quoted material in source context',
   'It adds the response to the saved notes',
   'It displays a comparison of conflicting sources'],
  'Selecting a citation navigates to its quote in context. Saving a response as a note is a separate action; '
  'selecting a citation does not initiate a new research or comparison task.',
  'notebook-chat',
  'Select a citation to review the quote in context'),
 ('Which material grounds a Gemini Notebook Audio Overview?',
  ['The preceding chat conversations across the account',
   'The highest-ranked web pages for the notebook title',
   'The business files supplied as notebook sources',
   'The documents recently opened across Workspace'],
  'Audio Overviews turn the business files supplied as notebook sources into an audio explanation. They are '
  'not automatically grounded in account-wide chat history or recently opened files.',
  'workspace',
  'Turn trusted business files into audio overviews'),
 ('What can a researcher control through source selection in Gemini Notebook chat?',
  ['Which documents other collaborators can open',
   'Which sources appear in the notebook library',
   'Which documents are synchronized with Drive',
   'Which sources inform the next answer'],
  'Source selection lets the user choose the material used to answer a question. It is a chat grounding '
  'control rather than a document sharing, library membership or synchronization setting.',
  'notebook-chat',
  'Select which sources the model should use'),
 ('An employee portal needs answers across connected company repositories. Which offering targets that '
  'organization-wide search experience?',
  ['Gemini Enterprise', 'Cloud Translation', 'Cloud Text-to-Speech', 'Contact Center as a Service'],
  'Gemini Enterprise integrates search and conversational agents with internal sources and organizational '
  'websites or dashboards. The other offerings have different primary roles.',
  'study',
  'p5 Gemini Enterprise'),
 ('Which Agent Search feature lets one application query website and document data stores together?',
  ['Query expansion', 'Blended search', 'Dynamic faceting', 'Search-as-you-type'],
  'Blended search connects multiple data stores to one search application, including website and document '
  'stores. The other choices concern query interpretation, result filtering or the timing of suggestions.',
  'search-details',
  'Blended Search'),
 ('Which retrieval approach considers the meaning of a query as well as its literal words?',
  ['Chronological ranking', 'Exact-title matching', 'Semantic search', 'File-type filtering'],
  'Semantic search matches meaning and intent, complementing keyword search. Chronology, exact titles and '
  'file types are different retrieval or filtering criteria.',
  'search-details',
  'Search: understand intent; keyword and semantic search'),
 ('What does Agent Search include with grounded generated answers to identify supporting evidence?',
  ['A numerical truth-probability badge',
   'A reviewer approval status',
   'A list of suggested follow-up queries',
   'Citations to source documents'],
  'Grounded AI answer generation can cite the source documents used to support its response. A citation '
  'identifies evidence; it is not a probability of truth or a record of human approval.',
  'search-details',
  'Grounded AI answer generation'),
 ('What does an Agent Assist conversation profile contain?',
  ['Parameters controlling suggestions in a conversation',
   'The sequence of all messages already exchanged',
   'The final summary submitted at call wrap-up',
   'The individual utterance from one participant'],
  'A conversation profile contains suggestion-control parameters. Conversation messages, individual '
  'utterances and wrap-up summaries are content produced or recorded during the session rather than that '
  'configuration.',
  'assist-basics',
  'Conversation profiles; messages'),
 ('Two human agents handle different portions of a call. What summary does each receive at wrap-up?',
  ['The full conversation across both agents',
   'The segment in which that agent participated',
   'The conversation before the handoff occurred',
   'The conversation after the final handoff'],
  'For multiple human agents, Agent Assist divides the session into segments and shows each agent the '
  'summary of the segment in which they participated.',
  'assist-features',
  'Generative AI session summarization: multiple human agents'),
 ('A support agent needs timely reminders about required procedural steps during a call. Which feature fits?',
  ['Knowledge-assist document suggestions',
   'Conversation sentiment analysis',
   'Agent coaching cards',
   'Generative session summarization'],
  'Agent coaching can present procedural reminders and next-action suggestions during a conversation. '
  'Document recommendations, sentiment and session summaries address other aspects of assistance.',
  'assist-features',
  'Agent coaching'),
 ('Managers want to identify recurring contact reasons across thousands of customer conversations. Which '
  'product is the closest fit?',
  ['Agent Assist', 'Cloud Text-to-Speech', 'Cloud Translation', 'Customer Experience Insights'],
  'Customer Experience Insights analyzes communications to surface patterns and topics. Agent Assist '
  'primarily helps agents during conversations, while speech synthesis and translation perform narrower '
  'transformations.',
  'insights-overview',
  'Conversation analytics and topic modeling'),
 ('A conversation receives a positive sentiment result. Which interpretation is supported by that result '
  'alone?',
  ['The analyzed language expresses a positive tone',
   "The customer's issue was fully resolved",
   "The agent's factual statements were correct",
   'The required procedure was followed'],
  'Sentiment analysis characterizes emotional tone. It is not, by itself, evidence of case resolution, '
  'factual correctness or procedural compliance.',
  'insights-sentiment',
  'Sentiment analysis: emotional intent'),
 ('Customers should receive automated replies before escalation to a person. Which contact-center component '
  'handles that initial conversation?',
  ['A human-agent coaching card',
   'A virtual agent',
   'A conversation analytics dashboard',
   'A wrap-up summarizer'],
  'A virtual agent can communicate directly with end users and attempt to resolve requests before handoff. '
  'Coaching and summarization assist human workflows rather than replacing this initial interaction.',
  'assist-basics',
  'Virtual agent stage and handoff stage'),
 ('A company needs the cloud-native platform beneath its customer-service conversations and AI assistance. '
  'Which offering fills that role?',
  ['Agent Assist', 'Customer Experience Insights', 'Contact Center as a Service', 'Cloud Natural Language'],
  'CCaaS provides the enterprise platform on which customer-experience capabilities can be built. '
  'Assistance, conversation analytics and language analysis are individual capabilities rather than that '
  'platform foundation.',
  'study',
  'p5 CCaaS foundation'),
 ('Speech-to-Text misrecognizes uncommon product names. Which feature can bias recognition toward those '
  'terms?',
  ['Speaker diarization', 'Automatic punctuation', 'Word-level timestamps', 'Model adaptation'],
  'Model adaptation helps Speech-to-Text recognize supplied words and phrases, including uncommon names and '
  'domain-specific vocabulary. Diarization, punctuation and timestamps address different properties of a '
  'transcript.',
  'speech-adaptation',
  'Overview; Improve recognition of words and phrases'),
 ('A diarized transcript marks words with speaker numbers. What do those numbers represent?',
  ['Distinct voices detected in the recording',
   'Verified employee identities from a directory',
   'Confidence levels for recognized vocabulary',
   "Rankings of each speaker's emotional tone"],
  "Speaker diarization distinguishes voices and assigns speaker numbers. It does not establish a person's "
  'verified identity, and the labels are not confidence or sentiment scores.',
  'diarization',
  'Speaker diarization: word tags identify individual voices'),
 ('Which speech characteristic can a team choose through the Text-to-Speech voice selection?',
  ['The output file encoding', 'The regional accent', 'The audio sample rate', 'The playback volume'],
  'Available voices vary by language and, for some languages, regional accent. Encoding, sample rate and '
  'volume are audio-output settings rather than the choice of speaker voice.',
  'voice',
  'Voices; Other audio output settings'),
 ('A team needs a deliberate pause within a synthesized announcement. Which supported control expresses it?',
  ['A higher audio sample rate',
   'A different voice locale',
   'SSML break markup',
   'A different audio encoding'],
  'Supported SSML break markup inserts a pause at a specified place in speech. Voice locale, sample rate and '
  'encoding control other aspects of the output.',
  'ssml',
  'break element'),
 ('A finance workflow needs named fields from scanned supplier forms. Which Document AI capability produces '
  'this output?',
  ['Document type classification',
   'Page boundary splitting',
   'Image readability assessment',
   'Key-value pair extraction'],
  'Document AI can extract key-value pairs into structured fields. Classification identifies a document '
  'type, splitting separates documents, and readability assessment examines image quality.',
  'docai',
  'Document AI components: identify key-value pairs'),
 ('Which result is specifically produced by OCR when processing a photographed sign?',
  ['Recognized text from the image',
   'Translated wording in another language',
   'A spoken rendition of the message',
   "An assessment of the writer's attitude"],
  'OCR recognizes text contained in an image. Translation, speech synthesis and sentiment analysis are '
  'additional operations rather than the defining OCR result.',
  'docai',
  'Digitize documents using OCR to get text and layout'),
 ('A photo catalog needs tags such as furniture or vehicle. Which Vision capability is appropriate?',
  ['Text detection', 'Label detection', 'Face detection', 'Document translation'],
  'Image labeling identifies concepts represented in an image. OCR detects written text, while face '
  'detection and translation do not supply general object or scene labels.',
  'vision',
  'Image labeling: detect objects and concepts'),
 ('Which Natural Language result identifies the organizations and locations mentioned in a customer message?',
  ["The message's emotional tone",
   "The message's content category",
   'The recognized entities',
   "The message's grammatical dependencies"],
  'Entity analysis identifies named and common entities in text. Sentiment, content classification and '
  'syntax analysis answer different questions about the same message.',
  'language',
  'Entity analysis; content classification; syntactic analysis'),
 ("A review names a hotel but the analyst wants the writer's attitude toward it. Which analysis fits?",
  ['Syntax analysis', 'Entity extraction alone', 'Content classification', 'Entity sentiment analysis'],
  'Entity sentiment combines entity identification with the emotional opinion expressed about that entity. '
  "Recognizing the hotel name alone does not determine the writer's attitude toward it.",
  'language',
  'Entity sentiment analysis')]
