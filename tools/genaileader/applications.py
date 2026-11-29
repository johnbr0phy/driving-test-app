"""Original application items, continuing the three-item reviewed pilot."""
ROWS = [
# 004 D
('A salesperson needs help composing a response within an existing email thread. Which Workspace integration fits?',
 ['Gemini in Meet','Gemini in Slides','Gemini in Sheets','Gemini in Gmail'],
 'Gemini in Gmail supports drafting emails and working with thread details. The other integrations apply AI within meetings, presentations or spreadsheets.','workspace','Conquer your inbox'),
# 005 A
('Which Gemini in Meet capability lets a participant concentrate on discussion while retaining a written record?',
 ['AI meeting notes','Inbox thread summaries','Spreadsheet autofill','Presentation drafting'],
 'Gemini in Meet can take meeting notes. This captures the discussion within the meeting workflow rather than requiring the participant to compose notes throughout.','workspace','Turn meetings into action'),
# 006 B
('A presenter wants an illustration generated directly in an existing deck. Which integration is designed for this workflow?',
 ['Gemini in Drive','Gemini in Slides','Gemini in Gmail','Gemini in Meet'],
 'The study guide identifies image generation in Slides as a Workspace integration. This keeps the image-creation workflow inside the presentation application.','study','p5 Google Workspace with Gemini'),
# 007 C
('A team wants to organize tabular sales data using natural-language requests. Which Workspace integration is the closest fit?',
 ['Gemini in Vids','Gemini in Meet','Gemini in Sheets','Gemini in Gmail'],
 'Gemini in Sheets supports spreadsheet creation and work with tables through natural-language prompts. This matches a tabular-data workflow.','workspace','Become a data expert instantly'),
# 008 D
('Which request fits the Gemini app as an everyday assistant without configuring a specialized cloud service?',
 ['Host a production prediction endpoint','Provision a document extraction processor','Configure a contact-center telephone queue','Brainstorm alternatives for a workshop agenda'],
 'The Gemini app supports everyday questions and complex projects, including drafting and brainstorming. Provisioning specialized infrastructure is a different workflow.','workspace','Get everyday AI help'),
# 009 A
('An analyst repeatedly applies the same review instructions in Gemini. Which feature packages those instructions for reuse?',
 ['A Gem','A conversation profile','A model checkpoint','A search data store'],
 'Gems are personalized assistants in Gemini that follow specific instructions. Conversation profiles configure Agent Assist, while model checkpoints and search data stores serve different purposes.','study','p8 Gems'),
# 010 B
('A Gemini Notebook response cites a policy. How can a researcher check what the cited passage actually supports?',
 ['Compare the response length with the file length','Open the citation and read the surrounding source','Compare the title with the wording of the prompt','Open a new chat and request the same response'],
 'Selecting a citation navigates to the quoted material in context. Reading that source supports verification; repetition or matching titles does not establish that a claim follows from it.','notebook-chat','Citations: hover for full quote; select for context'),
# 011 C
('Which Gemini Notebook output suits someone who wants to listen to an explanation based on their supplied files?',
 ['A source citation index','A document search result','An Audio Overview','A source upload report'],
 'Audio Overviews turn source-based information into an audio format. Citations and search results help navigate material but are not the requested listening format.','workspace','Get instant insights with Gemini Notebook'),
# 012 D
('A notebook contains four reports, but a question concerns only two. What controls the sources used for chat?',
 ['The order in which reports were imported','The length of the requested response','The names assigned to saved notes','The selected sources in the source panel'],
 'Gemini Notebook lets the user select which sources to use for chat. Source selection is distinct from response length or the order of imported documents.','notebook-chat','Select or deselect sources for questions'),
# 013 A
('An employee portal needs answers across connected company repositories. Which offering targets that organization-wide search experience?',
 ['Gemini Enterprise','Cloud Translation','Cloud Text-to-Speech','Contact Center as a Service'],
 'Gemini Enterprise integrates search and conversational agents with internal sources and organizational websites or dashboards. The other offerings have different primary roles.','study','p5 Gemini Enterprise'),
# 014 B
('A search app must index a company\'s public support pages. Which Agent Search data source fits?',
 ['A structured table data store','A website data store','A conversation profile','A model tuning dataset'],
 'Agent Search supports website data sources for public websites. A table store is intended for structured records, while conversation profiles and tuning datasets do not index the website.','search-details','Data sources: Website'),
# 015 C
('A search finds relevant guidance despite different wording in the query and document. Which capability helps explain this?',
 ['Sorting documents by their upload date','Requiring identical keyword sequences','Matching semantic meaning and user intent','Limiting results to exact document titles'],
 'Agent Search combines keyword and semantic search to understand intent. Semantic matching can connect differently worded queries and documents; it does not require identical phrases.','search-details','Search: keyword and semantic search'),
# 016 D
('How does grounded answer generation extend a search experience beyond returning ranked documents?',
 ['It orders matching documents by relevance','It identifies documents with matching titles','It groups matching documents by file type','It produces a response supported by source citations'],
 'Grounded answer generation creates an answer using the indexed data and supplies citations. Ranking, title matching and grouping still primarily organize search results.','search-details','Grounded AI answer generation'),
# 017 A
('What does an Agent Assist conversation profile primarily configure for a human-agent conversation?',
 ['Parameters governing assistance suggestions','Training labels for a foundation model','Telephone numbers assigned to employees','Retention periods for accounting records'],
 'A conversation profile contains parameters controlling suggestions during a conversation. It is not a general account, telephony or model-training configuration.','assist-basics','Conversation profiles'),
# 018 B
('A call involved one human agent throughout. What does Agent Assist session summarization provide at wrap-up?',
 ['A transcript of the customer\'s latest utterance','A generated summary of the entire session','A summary of the queue\'s calls that day','A suggested reply for the next incoming call'],
 'With a single human agent, the generated wrap-up summary covers the whole session. Multiple-agent sessions instead provide segments for each participating agent.','assist-features','Generative AI session summarization'),
# 019 C
('A live agent needs a procedural reminder at the relevant point in a call. Which capability supplies this?',
 ['Topic analysis across completed calls','A wrap-up summary after the session','Agent coaching cards during the session','Speaker labels in the transcript'],
 'Agent coaching cards can provide compliance reminders and suggested next actions during a session. Summaries, topic analysis and diarization support different needs.','assist-features','Agent coaching: guidance and compliance reminders'),
# 020 D
('Managers want to identify recurring contact reasons across thousands of customer conversations. Which product is the closest fit?',
 ['Agent Assist','Cloud Text-to-Speech','Cloud Translation','Customer Experience Insights'],
 'Customer Experience Insights analyzes communications to surface patterns and topics. Agent Assist primarily helps agents during conversations, while speech synthesis and translation perform narrower transformations.','insights-overview','Conversation analytics and topic modeling'),
# 021 A
('A conversation receives a positive sentiment result. Which interpretation is supported by that result alone?',
 ['The analyzed language expresses a positive tone','The customer\'s issue was fully resolved','The agent\'s factual statements were correct','The required procedure was followed'],
 'Sentiment analysis characterizes emotional tone. It is not, by itself, evidence of case resolution, factual correctness or procedural compliance.','insights-sentiment','Sentiment analysis: emotional intent'),
# 022 B
('Customers should receive automated replies before escalation to a person. Which contact-center component handles that initial conversation?',
 ['A human-agent coaching card','A virtual agent','A conversation analytics dashboard','A wrap-up summarizer'],
 'A virtual agent can communicate directly with end users and attempt to resolve requests before handoff. Coaching and summarization assist human workflows rather than replacing this initial interaction.','assist-basics','Virtual agent stage and handoff stage'),
# 023 C
('Which offering provides the cloud-native contact-center foundation beneath Google\'s customer-experience AI capabilities?',
 ['Agent Assist','Customer Experience Insights','Contact Center as a Service','Gemini Notebook'],
 'CCaaS is the enterprise contact-center solution on which customer-experience AI tools can be built. The other offerings provide assistance, analytics or research functionality.','study','p5 CCaaS foundation'),
# 024 D
('A team needs machine-readable words from recorded interviews before analysis. Which API performs that conversion?',
 ['Cloud Natural Language','Cloud Translation','Cloud Text-to-Speech','Cloud Speech-to-Text'],
 'Speech-to-Text transcribes audio into text. Natural Language analyzes text, Translation changes its language, and Text-to-Speech performs the reverse conversion to audio.','speech','Speech-to-Text: audio transcription'),
# 025 A
('A diarized transcript marks words with speaker numbers. What do those numbers represent?',
 ['Distinct voices detected in the recording','Verified employee identities from a directory','Confidence levels for recognized vocabulary','Rankings of each speaker\'s emotional tone'],
 'Speaker diarization distinguishes voices and assigns speaker numbers. It does not establish a person\'s verified identity, and the labels are not confidence or sentiment scores.','diarization','Speaker diarization: word tags identify individual voices'),
# 026 B
('An app already has a written status message and needs playable spoken output. Which API fits?',
 ['Cloud Speech-to-Text','Cloud Text-to-Speech','Cloud Natural Language','Cloud Translation'],
 'Text-to-Speech turns written text or SSML into synthesized speech. Speech-to-Text instead transcribes audio, while the other APIs do not perform the requested audio synthesis.','voice','Cloud Text-to-Speech basics'),
# 027 C
('A spoken announcement needs a controlled pause between two instructions. Which input feature can express that timing?',
 ['A speaker-diarization label','A transcription confidence score','An SSML break element','An entity sentiment value'],
 'Cloud Text-to-Speech supports SSML break elements to control pauses. Diarization, confidence and sentiment values describe analyzed content rather than instructing speech synthesis timing.','ssml','break element: controls pauses; time specifies duration'),
# 028 D
('A finance workflow needs named fields from scanned supplier forms. Which Document AI capability produces this output?',
 ['Document type classification','Page boundary splitting','Image readability assessment','Key-value pair extraction'],
 'Document AI can extract key-value pairs into structured fields. Classification identifies a document type, splitting separates documents, and readability assessment examines image quality.','docai','Document AI components: identify key-value pairs'),
# 029 A
('Which result is specifically produced by OCR when processing a photographed sign?',
 ['Recognized text from the image','Translated wording in another language','A spoken rendition of the message','An assessment of the writer\'s attitude'],
 'OCR recognizes text contained in an image. Translation, speech synthesis and sentiment analysis are additional operations rather than the defining OCR result.','docai','Digitize documents using OCR to get text and layout'),
# 030 B
('A photo catalog needs tags such as furniture or vehicle. Which Vision capability is appropriate?',
 ['Text detection','Label detection','Face detection','Document translation'],
 'Image labeling identifies concepts represented in an image. OCR detects written text, while face detection and translation do not supply general object or scene labels.','vision','Image labeling: detect objects and concepts'),
# 031 C
('Which Natural Language result identifies the organizations and locations mentioned in a customer message?',
 ['The message\'s emotional tone','The message\'s content category','The recognized entities','The message\'s grammatical dependencies'],
 'Entity analysis identifies named and common entities in text. Sentiment, content classification and syntax analysis answer different questions about the same message.','language','Entity analysis; content classification; syntactic analysis'),
# 032 D
('A review names a hotel but the analyst wants the writer\'s attitude toward it. Which analysis fits?',
 ['Syntax analysis','Entity extraction alone','Content classification','Entity sentiment analysis'],
 'Entity sentiment combines entity identification with the emotional opinion expressed about that entity. Recognizing the hotel name alone does not determine the writer\'s attitude toward it.','language','Entity sentiment analysis'),
]
