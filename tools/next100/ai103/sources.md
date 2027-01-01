# Microsoft AI-103 practice sources

All questions are original. No real, recalled, sample, sandbox or commercial exam items were used. The bank covers the English Azure AI Apps and Agents Developer Associate exam for developers who use Python with Microsoft Foundry.

## Exam and candidate information

- [Microsoft AI-103 study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-103), fetched 2027-01-01. English scope dated April 16, 2026, tasks, relative weights and passing score. Source tag `outlineAI`.
- [Azure AI Apps and Agents Developer Associate](https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-apps-and-agents-developer-associate/), fetched 2027-01-01. Credential, Python and Foundry audience, proctoring, 100-minute assessment and possible interactive tasks. Source tag `official`.
- [Microsoft exam retirement notices](https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams), fetched 2027-01-01. Current scheduled retirements and the June 30, 2026 retirement of AI-102. Source tag `past`.
- [Microsoft Credentials directory](https://learn.microsoft.com/en-us/credentials/), fetched 2027-01-01. Owner's certification index. Source tag `dir`.
- [Microsoft credential retirement notices](https://learn.microsoft.com/en-us/credentials/support/credential-retirement), fetched 2027-01-01. Scheduled and past credentials, including the former Azure AI Engineer Associate. Source tag `retirement`.
- [Microsoft exam duration and experience](https://learn.microsoft.com/en-us/credentials/support/exam-duration-exam-experience), fetched 2027-01-01. General time allowances and variation in question counts. Source tag `examdetails`.
- [Microsoft exam scoring and score reports](https://learn.microsoft.com/en-us/credentials/certifications/exam-scoring-reports), fetched 2027-01-01. Technical score scale and the effect of difficulty on scoring. Source tag `scor`.
- [Microsoft Partner Center June announcement](https://learn.microsoft.com/en-us/partner-center/announcements/2026-june), fetched 2027-01-01. Confirmation that AI-103 succeeded AI-102. Source tag `rev4`.
- [Microsoft candidate agreement](https://learn.microsoft.com/en-us/credentials/support/certification-exam-candidate-agreement), fetched 2027-01-01. Confidentiality and restrictions on examination content. Source tag `rev7`.
- [Microsoft exam security policy](https://learn.microsoft.com/en-us/credentials/support/exam-and-assessment-lab-security-policies), fetched 2027-01-01. No access to confidential exam or lab items. Source tag `rev8`.

## Service changes and scope checks

- [Foundry model retirement schedule](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-retirement-schedule), fetched 2027-01-01. Current lifecycle entries, including upcoming image and text model changes. Source tag `schedule`.
- [Foundry Agent Service overview](https://learn.microsoft.com/en-us/azure/foundry/agents/overview), fetched 2027-01-01. Current agent types and voice availability. Source tag `agents`.
- [Foundry role-based access control](https://learn.microsoft.com/en-us/azure/foundry/concepts/rbac-foundry), fetched 2027-01-01. Checks changed role labels. Role names from older portal walkthroughs are excluded. Source tag `role`.
- [Foundry deployment options](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/deployment-types), fetched 2027-01-01. Product availability varies with deployment type and geography. Source tag `aidep`.
- [Azure OpenAI Responses API](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/responses), fetched 2027-01-01. Azure integration of Responses, conversation context and tool calls. Source tag `aireply`.
- [Azure OpenAI image generation and editing](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/dall-e), fetched 2027-01-01. Azure format support, editing masks and partial images. Source tag `imgdoc`.
- [Azure OpenAI video generation overview](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/video-generation), fetched 2027-01-01. Confirms preview status. Excluded from product questions. Source tag `viddoc`.
- [Azure AI Search and Foundry IQ release notes](https://learn.microsoft.com/en-us/azure/search/whats-new), fetched 2027-01-01. Direct index and query APIs remain available alongside managed retrieval. Source tag `searchch`.
- [Azure AI Content Safety changes](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/whats-new), fetched 2027-01-01. Revised text classification, supported APIs and April 2027 preview retirements. Source tag `acsch`.
- [Azure Language service changes](https://learn.microsoft.com/en-us/azure/ai-services/language-service/whats-new), fetched 2027-01-01. March 2027 portal retirement and continuing service endpoints. Source tag `langch`.
- [Azure Speech release notes](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/releasenotes), fetched 2027-01-01. December 2026 SDK release and changes to speech services. Source tag `speechch`.
- [Azure Document Intelligence changes](https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/whats-new?view=doc-intel-4.0.0), fetched 2027-01-01. Current v4 API and end dates for older versions. Source tag `docsch`.
- [Azure Content Understanding changes](https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/whats-new), fetched 2027-01-01. GA API, distinct preview features and updated classification workflow. Source tag `cuch`.
- [Foundry skill release status](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/skills), fetched 2027-01-01. Exclude preview skill discovery and prompt agent skill integration. Source tag `rev10`.
- [Foundry agent routing](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/configure-agent), fetched 2027-01-01. Distinguishes version pinning, default selection and project-level references. Source tag `rev11`.
- [Foundry hosted agent versions](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/manage-hosted-agent?pivots=rest), fetched 2027-01-01. Traffic splitting is unsupported. Exclude it. Source tag `rev12`.
- [Foundry spillover management](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/spillover-traffic-management?tabs=portal), fetched 2027-01-01. Checks same-resource and matching deployment qualifications. Source tag `rev13`.
- [Foundry Responses reference](https://learn.microsoft.com/en-us/rest/api/microsoft-foundry/azureopenai/responses), fetched 2027-01-01. Verifies optional output, incomplete details and tool budget. Source tag `rev14`.
- [Foundry agent image generator](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/image-generation), fetched 2027-01-01. Preview service status. Exclude agent image generation. Source tag `rev15`.
- [Azure direct image editing API](https://learn.microsoft.com/en-us/azure/foundry/reference/rest/images-create-image-edit-multipart-images-create-image-edit-json), fetched 2027-01-01. Checks supported mask, quality and stream behavior. Source tag `rev16`.
- [Content Understanding classification](https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/concepts/classifier), fetched 2027-01-01. Checks single-category video segmentation and document classification. Source tag `rev17`.
- [Azure Language key phrase extraction](https://learn.microsoft.com/en-us/azure/ai-services/language-service/key-phrase-extraction/overview), fetched 2027-01-01. Retires March 31, 2029. Exclude this feature. Source tag `rev18`.
- [Azure Language sentiment and opinion mining](https://learn.microsoft.com/en-us/azure/ai-services/language-service/sentiment-opinion-mining/overview), fetched 2027-01-01. Both retire March 31, 2029. Exclude these features. Source tag `rev19`.
- [Azure Language summarization](https://learn.microsoft.com/en-us/azure/ai-services/language-service/summarization/overview), fetched 2027-01-01. Retires March 31, 2029. Cover the general methods only. Source tag `rev20`.
- [Language model lifecycle](https://learn.microsoft.com/en-us/azure/ai-services/language-service/concepts/model-lifecycle), fetched 2027-01-01. Separates service retirement from configuration dates for custom training. Source tag `rev21`.
- [Custom named entity recognition](https://learn.microsoft.com/en-us/azure/ai-services/language-service/custom-named-entity-recognition/overview), fetched 2027-01-01. Verifies current core status without relying on named model versions. Source tag `rev22`.
- [Azure Translator dynamic dictionary](https://learn.microsoft.com/en-us/azure/ai-services/translator/text-translation/how-to/use-dynamic-dictionary), fetched 2027-01-01. Confirms supported language pair and explicit source requirement. Source tag `rev23`.
- [Azure Translator 2026-06-06 method](https://learn.microsoft.com/en-us/azure/ai-services/translator/text-translation/2026-06-06/translate-api), fetched 2027-01-01. Checks target configuration and custom reference pairs. Source tag `rev24`.
- [Document Intelligence v4 classification](https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/train/custom-classifier?view=doc-intel-4.0.0), fetched 2027-01-01. Split mode affects automatic document boundaries. Omit classifier questions. Source tag `rev25`.

## Rights and attribution

- [Microsoft Learn terms of use](https://learn.microsoft.com/en-us/legal/termsofuse), fetched 2027-01-01. Credential and change checks only. No assessment text, site content or illustrations reproduced. Source tag `learnterms`.
- [Microsoft Azure SDK for Python license](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/LICENSE), fetched 2027-01-01. MIT for Azure SDK code and documentation. Source tag `sdklic2`.
- [Microsoft Azure REST API specifications license](https://raw.githubusercontent.com/Azure/azure-rest-api-specs/main/LICENSE), fetched 2027-01-01. MIT for REST schema definitions. Source tag `sl`.
- [Azure Samples search and OpenAI license](https://raw.githubusercontent.com/Azure-Samples/azure-search-openai-demo/main/LICENSE), fetched 2027-01-01. MIT for the Azure search application repository. Source tag `rsl`.
- [Microsoft Foundry samples license](https://raw.githubusercontent.com/microsoft-foundry/foundry-samples/main/LICENSE), fetched 2027-01-01. MIT for the documented workflow implementation. Source tag `projlic`.
- [Microsoft Speech SDK examples license](https://raw.githubusercontent.com/Azure-Samples/cognitive-services-speech-sdk/master/LICENSE.md), fetched 2027-01-01. MIT for the public integration code. Source tag `speechlic`.
- [Microsoft Generative AI for Beginners license](https://raw.githubusercontent.com/microsoft/generative-ai-for-beginners/main/LICENSE), fetched 2027-01-01. MIT for the technical material used here. Source tag `stklicense`.
- [Microsoft AI Agents for Beginners license](https://raw.githubusercontent.com/microsoft/ai-agents-for-beginners/main/LICENSE), fetched 2027-01-01. MIT for the agent design material used here. Source tag `foundryagentlic`.
- [OpenAI Python library license](https://raw.githubusercontent.com/openai/openai-python/main/LICENSE), fetched 2027-01-01. Apache 2.0 for the upstream client interfaces used by the Foundry SDK. Source tag `oailic`.

## Deployment and operations

- [Azure management SDK 15.0.0 models](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/azure-mgmt-cognitiveservices_15.0.0/sdk/cognitiveservices/azure-mgmt-cognitiveservices/azure/mgmt/cognitiveservices/models/_models.py), fetched 2027-01-01. Deployment configuration, network policies and content filters. Source tag `cloudmgr`.
- [Azure management SDK release history](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/cognitiveservices/azure-mgmt-cognitiveservices/CHANGELOG.md), fetched 2027-01-01. November 2026 stable package and later beta. Source tag `svcch`.
- [Azure Identity for Python](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/identity/azure-identity/README.md), fetched 2027-01-01. Reference check only. No credential operations assessed. Source tag `azid`.
- [Azure Identity release history](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/identity/azure-identity/CHANGELOG.md), fetched 2027-01-01. Current stable authentication library. Source tag `azidch`.
- [Azure Samples RAG application architecture](https://raw.githubusercontent.com/Azure-Samples/azure-search-openai-demo/main/docs/architecture.md), fetched 2027-01-01. Service boundaries for document storage, retrieval and conversation state. Source tag `ragarch`.
- [Azure Developer CLI deployment guide for RAG](https://raw.githubusercontent.com/Azure-Samples/azure-search-openai-demo/main/docs/azd.md), fetched 2027-01-01. Deployment phases, hooks and continuous delivery. Source tag `ragazd`.
- [Azure Samples production guidance](https://raw.githubusercontent.com/Azure-Samples/azure-search-openai-demo/main/docs/productionizing.md), fetched 2027-01-01. Capacity, throttling and search scaling. Source tag `ragprod`.
- [Azure Samples private access guide](https://raw.githubusercontent.com/Azure-Samples/azure-search-openai-demo/main/docs/deploy_private.md), fetched 2027-01-01. Private networking and ingestion dependencies. Source tag `ragprivate`.
- [Azure Samples RAG feature guide](https://raw.githubusercontent.com/Azure-Samples/azure-search-openai-demo/main/docs/deploy_features.md), fetched 2027-01-01. Deployment region checks, indexing after embedding changes and persistence. Source tag `ragops`.
- [Azure Samples existing resource deployments](https://raw.githubusercontent.com/Azure-Samples/azure-search-openai-demo/main/docs/deploy_existing.md), fetched 2027-01-01. Foundry project hierarchy and service roles. Source tag `ragdeploy`.
- [Azure Samples Application Insights guide](https://raw.githubusercontent.com/Azure-Samples/azure-search-openai-demo/main/docs/monitoring.md), fetched 2027-01-01. HTTP timing, exceptions and OpenTelemetry instrumentation. Source tag `ragmon`.
- [Azure Samples document access control](https://raw.githubusercontent.com/Azure-Samples/azure-search-openai-demo/main/docs/login_and_acl.md), fetched 2027-01-01. Mapping storage permissions to indexed items. Source tag `ragsafe`.
- [Microsoft guidance on comparing language models](https://raw.githubusercontent.com/microsoft/generative-ai-for-beginners/main/02-exploring-and-comparing-different-llms/README.md), fetched 2027-01-01. Model outputs, in-context examples, retrieval and fine-tuning. Source tag `stkmodels`.
- [Microsoft guidance on small language models](https://raw.githubusercontent.com/microsoft/generative-ai-for-beginners/main/19-slm/README.md), fetched 2027-01-01. Memory and computation tradeoffs. Source tag `stksl`.
- [Microsoft production agent observability and evaluation](https://raw.githubusercontent.com/microsoft/ai-agents-for-beginners/main/10-ai-agents-production/README.md), fetched 2027-01-01. Trace structure, evaluation workflows and cost control. Source tag `agentops`.

## Foundry applications and agents

- [Azure AI Projects 2.12.1 client reference](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/azure-ai-projects_2.12.1/sdk/ai/azure-ai-projects/README.md), fetched 2027-01-01. Current project endpoints, clients, tools and GA status. Source tag `azproj`.
- [Azure AI Projects release history](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/ai/azure-ai-projects/CHANGELOG.md), fetched 2027-01-01. December stable releases, versioned APIs and explicit previews. Source tag `aaz`.
- [Azure AI Projects 2.12.1 models](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/azure-ai-projects_2.12.1/sdk/ai/azure-ai-projects/azure/ai/projects/models/_models.py), fetched 2027-01-01. Agent definitions, search resources, controls, tools and output formats. Source tag `apiagent`.
- [Azure AI Projects deployment operations](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/ai/azure-ai-projects/samples/deployments/sample_deployments.py), fetched 2027-01-01. Filter and inspect deployed models. Source tag `azdeploy`.
- [Azure AI Projects prompt agent lifecycle](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/ai/azure-ai-projects/samples/agents/sample_agent_basic.py), fetched 2027-01-01. Versioning and conversation state. Source tag `azbasic`.
- [Azure AI Projects Responses requests](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/ai/azure-ai-projects/samples/responses/sample_responses_basic.py), fetched 2027-01-01. Deployment selection and linked responses. Source tag `azrespbasic`.
- [Azure AI Projects typed response](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/ai/azure-ai-projects/samples/responses/sample_responses_structured_output.py), fetched 2027-01-01. Python schema and JSON text output. Source tag `azrespstructuredoutput`.
- [Azure AI Projects Responses event stream](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/ai/azure-ai-projects/samples/responses/sample_responses_stream_events.py), fetched 2027-01-01. Progressive text and completion. Source tag `azrespstreamevents`.
- [Azure AI Projects Search tool](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/ai/azure-ai-projects/samples/agents/tools/sample_agent_ai_search.py), fetched 2027-01-01. Index connection and source citations. Source tag `azaisearch`.
- [Azure AI Projects File Search tool](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/ai/azure-ai-projects/samples/agents/tools/sample_agent_file_search.py), fetched 2027-01-01. Add files to vector stores for retrieval. Source tag `azfilesearch`.
- [Azure AI Projects Code Interpreter](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/ai/azure-ai-projects/samples/agents/tools/sample_agent_code_interpreter_with_files.py), fetched 2027-01-01. Provide tabular input and retrieve generated files. Source tag `azcodeinterpreterwithfiles`.
- [Azure AI Projects OpenAPI tool](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/ai/azure-ai-projects/samples/agents/tools/sample_agent_openapi.py), fetched 2027-01-01. Bind an existing interface definition. Source tag `azopenapi`.
- [Azure AI Projects function calling](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/ai/azure-ai-projects/samples/agents/tools/sample_agent_function_tool.py), fetched 2027-01-01. Argument validation, execution and output correlation. Source tag `azfunctiontool`.
- [Azure AI Projects MCP approval example](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/ai/azure-ai-projects/samples/agents/tools/sample_agent_mcp.py), fetched 2027-01-01. Correlate an approval with the tool request. Source tag `azmcp`.
- [Azure AI Projects image generation tool](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/ai/azure-ai-projects/samples/agents/tools/sample_agent_image_generation.py), fetched 2027-01-01. Availability check only. The agent tool is preview and excluded. Source tag `azimagegeneration`.
- [Azure AI Projects visual input](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/ai/azure-ai-projects/samples/responses/sample_responses_image_input.py), fetched 2027-01-01. Prepare a local image for the Responses API. Source tag `azrespimageinput`.
- [Microsoft Foundry Agent Framework workflow guide](https://raw.githubusercontent.com/microsoft-foundry/foundry-samples/main/samples/python/hosted-agents/agent-framework/responses/05-workflows/README.md), fetched 2027-01-01. Sequential composition, context and final output. Source tag `wk`.
- [Microsoft Foundry workflow implementation](https://raw.githubusercontent.com/microsoft-foundry/foundry-samples/main/samples/python/hosted-agents/agent-framework/responses/05-workflows/src/agent-framework-workflows-responses/main.py), fetched 2027-01-01. Agent executors, edges and workflow output. Source tag `wkmain`.
- [Microsoft multi-agent patterns](https://raw.githubusercontent.com/microsoft/ai-agents-for-beginners/main/08-multi-agent/README.md), fetched 2027-01-01. Message exchange and handoff. Source tag `foundryagents`.
- [Microsoft guidance on agent memory](https://raw.githubusercontent.com/microsoft/ai-agents-for-beginners/main/13-agent-memory/README.md), fetched 2027-01-01. Session state, task history and durable retrieval. Source tag `llmage`.
- [Microsoft guidance on agentic retrieval](https://raw.githubusercontent.com/microsoft/ai-agents-for-beginners/main/05-agentic-rag/README.md), fetched 2027-01-01. Adaptive retrieval, state and recovery. Source tag `llmp`.
- [Microsoft prompting techniques](https://raw.githubusercontent.com/microsoft/generative-ai-for-beginners/main/05-advanced-prompts/README.md), fetched 2027-01-01. Task decomposition and critique with revision. Source tag `stktuning`.
- [Azure Samples RAG customization guide](https://raw.githubusercontent.com/Azure-Samples/azure-search-openai-demo/main/docs/customization.md), fetched 2027-01-01. Search query preparation and diagnosing answer errors. Source tag `ragcust`.
- [Azure Samples multimodal retrieval](https://raw.githubusercontent.com/Azure-Samples/azure-search-openai-demo/main/docs/multimodal.md), fetched 2027-01-01. Independently controlling vector inputs and model evidence. Source tag `ragvision`.
- [OpenAI Python Responses input contract](https://raw.githubusercontent.com/openai/openai-python/main/src/openai/types/responses/response_create_params.py), fetched 2027-01-01. Conversation controls, instructions, token budget and sampling. Source tag `genchat`.
- [OpenAI Python Responses result contract](https://raw.githubusercontent.com/openai/openai-python/main/src/openai/types/responses/response.py), fetched 2027-01-01. Output items, incomplete results and text access. Source tag `llmm`.
- [OpenAI Python Responses usage record](https://raw.githubusercontent.com/openai/openai-python/main/src/openai/types/responses/response_usage.py), fetched 2027-01-01. Input and output token detail. Source tag `oresp`.
- [OpenAI Python image resource](https://raw.githubusercontent.com/openai/openai-python/main/src/openai/resources/images.py), fetched 2027-01-01. Supported masks, image edits and streams, qualified for Azure. Source tag `edit`.
- [OpenAI Python release history](https://raw.githubusercontent.com/openai/openai-python/main/CHANGELOG.md), fetched 2027-01-01. Upstream client release, independent of Azure service availability. Source tag `oareq`.

## Evaluation and safety

- [Azure AI Evaluation 1.18.12 reference](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/azure-ai-evaluation_1.18.12/sdk/evaluation/azure-ai-evaluation/README.md), fetched 2027-01-01. Evaluation data, field mappings, targets and results. Source tag `apieval`.
- [Azure AI Evaluation release history](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/evaluation/azure-ai-evaluation/CHANGELOG.md), fetched 2027-01-01. Latest stable release and excluded unreleased changes. Source tag `evach`.
- [Azure AI Evaluation groundedness](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/evaluation/azure-ai-evaluation/azure/ai/evaluation/_evaluators/_groundedness/_groundedness.py), fetched 2027-01-01. Test whether supplied context supports the response. Source tag `eo`.
- [Azure AI Evaluation tool call accuracy](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/evaluation/azure-ai-evaluation/azure/ai/evaluation/_evaluators/_tool_call_accuracy/_tool_call_accuracy.py), fetched 2027-01-01. Concept of checking arguments against user intent. Exclude the experimental interface. Source tag `eact`.
- [Azure AI Evaluation document retrieval](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/evaluation/azure-ai-evaluation/azure/ai/evaluation/_evaluators/_document_retrieval/_document_retrieval.py), fetched 2027-01-01. Assess ranked evidence with relevance labels. Source tag `eret`.
- [Azure AI Evaluation relevance](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/evaluation/azure-ai-evaluation/azure/ai/evaluation/_evaluators/_relevance/_relevance.py), fetched 2027-01-01. Check fit to the user query. Source tag `eprompt`.
- [Azure AI Evaluation intent resolution](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/evaluation/azure-ai-evaluation/azure/ai/evaluation/_evaluators/_intent_resolution/_intent_resolution.py), fetched 2027-01-01. Status check only. Exclude the experimental interface. Source tag `eintent`.
- [Azure AI Evaluation response completeness](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/evaluation/azure-ai-evaluation/azure/ai/evaluation/_evaluators/_response_completeness/_response_completeness.py), fetched 2027-01-01. General measure of reference coverage. Exclude the experimental interface. Source tag `etruth`.
- [Azure AI Evaluation F1 score](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/evaluation/azure-ai-evaluation/azure/ai/evaluation/_evaluators/_f1_score/_f1_score.py), fetched 2027-01-01. Compare shared words against a reference. Source tag `equality`.
- [Azure AI Evaluation composite safety evaluator](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/evaluation/azure-ai-evaluation/azure/ai/evaluation/_evaluators/_content_safety/_content_safety.py), fetched 2027-01-01. Status check only. Exclude the experimental interface. Source tag `esafe`.
- [Azure Content Safety REST API 2024-09-01](https://raw.githubusercontent.com/Azure/azure-rest-api-specs/main/specification/cognitiveservices/data-plane/ContentSafety/stable/2024-09-01/contentsafety.json), fetched 2027-01-01. Text and image classification, blocklist handling and defensive document screening. Source tag `restsafe`.
- [Azure Content Safety Python 1.0.0 configuration](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/azure-ai-contentsafety_1.0.0/sdk/contentsafety/azure-ai-contentsafety/azure/ai/contentsafety/_configuration.py), fetched 2027-01-01. Older API default, excluded in favor of the stable REST contract. Source tag `safetyold`.

## Language and speech

- [Azure Text Analytics 5.4 client guide](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/textanalytics/azure-ai-textanalytics/README.md), fetched 2027-01-01. Document batches, language, opinions, entity analysis and summaries. Source tag `sdktext`.
- [Azure Text Analytics 5.4.0 models](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/azure-ai-textanalytics_5.4.0/sdk/textanalytics/azure-ai-textanalytics/azure/ai/textanalytics/_models.py), fetched 2027-01-01. Offsets, span details, entity links, errors and summaries. Source tag `azlangtext`.
- [Azure Text Analytics release history](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/textanalytics/azure-ai-textanalytics/CHANGELOG.md), fetched 2027-01-01. Stable API and changes in 5.4.0. Source tag `sdktextch`.
- [Azure Translator Text 2.0.0 guide](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/azure-ai-translation-text_2.0.0/sdk/translation/azure-ai-translation-text/README.md), fetched 2027-01-01. Target languages and scripts. Source tag `azuretr`.
- [Azure Translator Text 2.0.0 models](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/azure-ai-translation-text_2.0.0/sdk/translation/azure-ai-translation-text/azure/ai/translation/text/models/_models.py), fetched 2027-01-01. Translation options, input context and results. Source tag `aztranslator`.
- [Azure Translator Text release history](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/translation/azure-ai-translation-text/CHANGELOG.md), fetched 2027-01-01. June 2026 GA release and removed fields. Source tag `sdktransch`.
- [Microsoft Speech Python recognition](https://raw.githubusercontent.com/Azure-Samples/cognitive-services-speech-sdk/master/samples/python/console/speech_sample.py), fetched 2027-01-01. Utterances, timing, model selection and streams. Source tag `speechreg`.
- [Microsoft Speech Python translation](https://raw.githubusercontent.com/Azure-Samples/cognitive-services-speech-sdk/master/samples/python/console/translation_sample.py), fetched 2027-01-01. Source language, multiple targets and language detection. Source tag `speechtr`.
- [Microsoft Speech Python synthesis](https://raw.githubusercontent.com/Azure-Samples/cognitive-services-speech-sdk/master/samples/python/console/speech_synthesis_sample.py), fetched 2027-01-01. Voice choice, output streams and synchronization. Source tag `speechsynth`.
- [Azure AI Projects voice conversation](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/ai/azure-ai-projects/samples/agents/voice/sample_voice_agent_realtime_audio_conversation_async.py), fetched 2027-01-01. Realtime audio and event processing. Source tag `voiceaud`.

## Search, vision and extraction

- [Azure AI Search 12.1.0 Python guide](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/azure-search-documents_12.1.0/sdk/search/azure-search-documents/README.md), fetched 2027-01-01. Ingestion, clients, ranking and retrieval. Source tag `searchread`.
- [Azure AI Search 12.1.0 index models](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/azure-search-documents_12.1.0/sdk/search/azure-search-documents/azure/search/documents/indexes/models/_models.py), fetched 2027-01-01. Vector algorithms, field options, enrichment, ranking and run diagnostics. Source tag `msearch`.
- [Azure AI Search 12.1.0 query models](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/azure-search-documents_12.1.0/sdk/search/azure-search-documents/azure/search/documents/models/_models.py), fetched 2027-01-01. Vector query options and results. Source tag `searchops`.
- [Azure AI Search release history](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/search/azure-search-documents/CHANGELOG.md), fetched 2027-01-01. November 2026 GA and separate preview work. Source tag `ssearchch`.
- [Azure Samples document ingestion](https://raw.githubusercontent.com/Azure-Samples/azure-search-openai-demo/main/docs/data_ingestion.md), fetched 2027-01-01. Page layout, chunking, metadata, skills and indexing. Source tag `ragprep`.
- [Azure AI Content Understanding 1.1.0 guide](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/azure-ai-contentunderstanding_1.1.0/sdk/contentunderstanding/azure-ai-contentunderstanding/README.md), fetched 2027-01-01. Prebuilt and custom analysis across documents, images and video. Source tag `audioR`.
- [Azure AI Content Understanding 1.1.0 models](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/azure-ai-contentunderstanding_1.1.0/sdk/contentunderstanding/azure-ai-contentunderstanding/azure/ai/contentunderstanding/models/_models.py), fetched 2027-01-01. Timing, segment data, evidence and output schemas. Source tag `audioM`.
- [Azure AI Content Understanding release history](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/contentunderstanding/azure-ai-contentunderstanding/CHANGELOG.md), fetched 2027-01-01. Stable analysis and separate preview API changes. Source tag `analyzech`.
- [Azure AI Document Intelligence client guide](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/documentintelligence/azure-ai-documentintelligence/README.md), fetched 2027-01-01. Layout, figures, business forms and custom models. Source tag `sdoc`.
- [Azure AI Document Intelligence 1.0.2 models](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/azure-ai-documentintelligence_1.0.2/sdk/documentintelligence/azure-ai-documentintelligence/azure/ai/documentintelligence/models/_models.py), fetched 2027-01-01. Tables, page geometry, fields and confidence values. Source tag `docM`.
- [Azure AI Document Intelligence release history](https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/documentintelligence/azure-ai-documentintelligence/CHANGELOG.md), fetched 2027-01-01. Stable client revision and GA support. Source tag `sdocch`.

## Decisions for the 2027 practice set

The current English skills are dated April 16, 2026. The guide has one dated skills list despite its generic wording about updates. Neither retirement list names AI-103. Both distinguish the retired Azure AI Engineer Associate credential. The credential page sets a 100-minute assessment. Microsoft may include interactive tasks. It publishes no fixed AI-103 question count on the pages checked. Practice uses single answers, raw scores and explanations. Microsoft requires at least 700 on its scaled technical exam.

Each of four forms has 50 questions. Planning gets 14, near the middle of 25-30%. Generative applications and agents get 15, the low end of 30-35%, so that set fits 60 training items. Vision, language and extraction each get 7, sharing the remainder equally within their 10-15% ranges. The practice sets use the same 200 items. These are editorial counts.

Microsoft Learn supplies the exam facts and checks on releases, status and changes. Technical facts use separately licensed documentation and interface contracts. Public sources for the code examples carry their own licenses. No software, course text or diagrams are reproduced. The separately hosted MicrosoftDocs Azure AI documentation repository was unavailable. No license from a different documentation repository was applied to it. The fact tags identify the technical reference and LF line ranges in the files retrieved on January 1, 2027.

Coverage is selective within each skill area. Omit portal navigation, pricing, region lists, numeric deployment quotas, classic APIs, preview-only services and model retirement trivia. Video cases address analysis and segments. The Azure video generation and remix guide is marked preview. The retired classic Content Understanding experience is outside scope. Use current agent operations, independent task-level evaluation and defensive moderation without generating hostile inputs. Upstream SDK options alone do not establish Azure availability.

## Product boundaries checked January 1, 2027

The Azure AI Search APIs continue under the Foundry IQ name. Direct search cases use the documented SDK field and query names. Routing examples use an endpoint pinned to a version, with no override. Hosted agents do not support traffic splits. Shared toolboxes use supported tools. Exclude client-side functions in toolboxes, skill discovery and preview skill harnesses. Cost comparisons assume token metering.

Use only compatible direct image operations and exclude the preview agent image tool. Use timing and evidence from video analysis. Document categories can invoke separate analyzers. Video segmentation has a single category definition. Document confidence, routing and page segmentation cases use GA Content Understanding.

Language Studio retires March 20, 2027. Microsoft separately announces retirement of key phrase extraction, sentiment analysis, opinion mining and summarization on March 31, 2029. Exclude the affected services and retain only general summary methods. Training configuration dates differ from product retirement. Use current custom entity recognition and supported Translator options.

An SDK can expose experimental features. Exclude experimental evaluation classes, preview content safety features, preview agent capabilities and changes to retired versions. Safety checks use supported REST contracts and protect against unsafe content. Questions use original situations and exclude confidential exam examples and lab tasks.

```source-review
[
  {
    "kind": "exam",
    "topic": "English AI-103 Azure AI Apps and Agents Developer Associate scope and format",
    "authority": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-103",
    "crossCheck": "https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-apps-and-agents-developer-associate/",
    "edition": "English skills measured April 16, 2026",
    "checked": "2027-01-01",
    "effective": "2026-04-16",
    "outcome": "confirmed",
    "finding": "Credential page confirms the same five tasks and 100 minutes. The guide updated in October retains the April scope. Neither retirement list announces an AI-103 exit. AI-102 ended June 30, 2026."
  },
  {
    "kind": "exam",
    "topic": "Microsoft technical scoring",
    "authority": "https://learn.microsoft.com/en-us/credentials/certifications/exam-scoring-reports",
    "crossCheck": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-103",
    "edition": "Microsoft technical certification scoring",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Both establish 700 as the pass point. The scoring page explains the scale and variable difficulty. No linear percentage conversion is published."
  },
  {
    "kind": "product",
    "topic": "Foundry agent and project lifecycle",
    "authority": "https://raw.githubusercontent.com/Azure/azure-sdk-for-python/azure-ai-projects_2.12.1/sdk/ai/azure-ai-projects/README.md",
    "crossCheck": "https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/ai/azure-ai-projects/CHANGELOG.md",
    "edition": "Azure AI Projects 2.12.1",
    "checked": "2027-01-01",
    "effective": "2026-12-16",
    "outcome": "confirmed",
    "finding": "The December release supports hosted agents, toolboxes and agent monitors. Creating a prompt agent version and routing a pinned endpoint are separate operations. Exclude prompt agent skill references under the preview harness, preview tool discovery and all split traffic assumptions."
  },
  {
    "kind": "product",
    "topic": "Management, deployment configuration and network controls",
    "authority": "https://raw.githubusercontent.com/Azure/azure-sdk-for-python/azure-mgmt-cognitiveservices_15.0.0/sdk/cognitiveservices/azure-mgmt-cognitiveservices/azure/mgmt/cognitiveservices/models/_models.py",
    "crossCheck": "https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/cognitiveservices/azure-mgmt-cognitiveservices/CHANGELOG.md",
    "edition": "Azure management SDK 15.0.0",
    "checked": "2027-01-01",
    "effective": "2026-11-11",
    "outcome": "confirmed",
    "finding": "The stable tagged contract covers deployments. Spillover uses a compatible provisioned source and matching standard target in one resource. Upgrade choices apply only where supported. Omit preview controls, named model versions and variable quotas."
  },
  {
    "kind": "product",
    "topic": "Entra identity",
    "authority": "https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/identity/azure-identity/README.md",
    "crossCheck": "https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/identity/azure-identity/CHANGELOG.md",
    "edition": "Azure Identity 1.27.1",
    "checked": "2027-01-01",
    "effective": "2026-11-17",
    "outcome": "confirmed",
    "finding": "Managed identities and token-based clients remain supported. The role guide warns of renamed roles. No obsolete role names or sign-in procedures are assessed."
  },
  {
    "kind": "guidance",
    "topic": "Model fit, app design and deployment pipelines",
    "authority": "https://raw.githubusercontent.com/Azure-Samples/azure-search-openai-demo/main/docs/architecture.md",
    "crossCheck": "https://raw.githubusercontent.com/Azure-Samples/azure-search-openai-demo/main/docs/deploy_existing.md",
    "edition": "Azure Samples Foundry account and project architecture",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current deployment guide uses a Foundry account and a project with model deployments on the account. The app is a reference pattern. Its configuration defaults and exact resource sizes are excluded."
  },
  {
    "kind": "guidance",
    "topic": "Agent coordination, monitoring and evaluation strategy",
    "authority": "https://raw.githubusercontent.com/microsoft/ai-agents-for-beginners/main/10-ai-agents-production/README.md",
    "crossCheck": "https://raw.githubusercontent.com/Azure/azure-sdk-for-python/azure-ai-projects_2.12.1/sdk/ai/azure-ai-projects/README.md",
    "edition": "Microsoft agent production guidance and Projects v2",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The technical guidance describes traces and distinct evaluation modes. The Projects guide distinguishes supported features from experimental instrumentation. Use general telemetry concepts without preview event schemas."
  },
  {
    "kind": "product",
    "topic": "Responses and conversation state",
    "authority": "https://raw.githubusercontent.com/openai/openai-python/main/src/openai/types/responses/response_create_params.py",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/responses",
    "edition": "Python Responses contract with Azure support",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Use explicitly deployed models and stored state for linked Responses turns. Only use automatic truncation where supported. Optional results and reasons can be absent. Exclude instant access and preview operations."
  },
  {
    "kind": "product",
    "topic": "Images, masks and multimodal generation",
    "authority": "https://raw.githubusercontent.com/Azure/azure-sdk-for-python/azure-ai-projects_2.12.1/sdk/ai/azure-ai-projects/azure/ai/projects/models/_models.py",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/dall-e",
    "edition": "Foundry Python 2.12.1 image tool and supported Azure image operations",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Direct Azure generation and edit operations control. Exclude the preview agent tool even though it appears in project samples. Use shared PNG and JPEG controls and qualify transparency. Exclude preview video generation, WebP, named model versions and changing limits."
  },
  {
    "kind": "product",
    "topic": "Model lifecycle",
    "authority": "https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-retirement-schedule",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/deployment-types",
    "edition": "Foundry model retirement list and deployment guide",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The deployment guide distinguishes offering and location. The schedule has dated changes through 2027. Exclude named model versions, current capacity and region lists."
  },
  {
    "kind": "product",
    "topic": "Evaluation and error analysis",
    "authority": "https://raw.githubusercontent.com/Azure/azure-sdk-for-python/azure-ai-evaluation_1.18.12/sdk/evaluation/azure-ai-evaluation/README.md",
    "crossCheck": "https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/evaluation/azure-ai-evaluation/CHANGELOG.md",
    "edition": "Azure AI Evaluation 1.18.12",
    "checked": "2027-01-01",
    "effective": "2026-11-09",
    "outcome": "confirmed",
    "finding": "The stable SDK includes experimental evaluators. Exclude their configuration and control behavior. Use general quality measures for tool arguments and completeness. Context-based groundedness scoring is separate from hosted groundedness detection."
  },
  {
    "kind": "product",
    "topic": "Content moderation and document safeguards",
    "authority": "https://raw.githubusercontent.com/Azure/azure-rest-api-specs/main/specification/cognitiveservices/data-plane/ContentSafety/stable/2024-09-01/contentsafety.json",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/ai-services/content-safety/whats-new",
    "edition": "Azure AI Content Safety REST 2024-09-01",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "resolved",
    "finding": "The service notice supersedes the client default. Use the stable 2024-09-01 REST schema. Classification can vary by language and region. Exclude the previews retiring April 30, 2027, including multimodal analysis and hosted groundedness detection.",
    "conflict": "https://raw.githubusercontent.com/Azure/azure-sdk-for-python/azure-ai-contentsafety_1.0.0/sdk/contentsafety/azure-ai-contentsafety/azure/ai/contentsafety/_configuration.py"
  },
  {
    "kind": "product",
    "topic": "Text analysis",
    "authority": "https://raw.githubusercontent.com/Azure/azure-sdk-for-python/azure-ai-textanalytics_5.4.0/sdk/textanalytics/azure-ai-textanalytics/azure/ai/textanalytics/_models.py",
    "crossCheck": "https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/textanalytics/azure-ai-textanalytics/CHANGELOG.md",
    "edition": "Azure Text Analytics 5.4.0",
    "checked": "2027-01-01",
    "effective": "2026-02-25",
    "outcome": "confirmed",
    "finding": "Language Studio is scheduled to retire on March 20, 2027. Separate notices retire key phrase extraction, sentiment and opinion mining, and summarization on March 31, 2029. Omit those service features. Custom entity recognition remains a core feature."
  },
  {
    "kind": "product",
    "topic": "Text translation",
    "authority": "https://raw.githubusercontent.com/Azure/azure-sdk-for-python/azure-ai-translation-text_2.0.0/sdk/translation/azure-ai-translation-text/azure/ai/translation/text/models/_models.py",
    "crossCheck": "https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/translation/azure-ai-translation-text/CHANGELOG.md",
    "edition": "Azure Translator Text 2.0.0",
    "checked": "2027-01-01",
    "effective": "2026-06-06",
    "outcome": "confirmed",
    "finding": "The June API supports target controls. Dynamic dictionaries for eligible language pairs differ from discontinued dictionary lookup. Exclude unsupported language pairs and ambiguous metering."
  },
  {
    "kind": "product",
    "topic": "Speech recognition, translation and synthesis",
    "authority": "https://raw.githubusercontent.com/Azure-Samples/cognitive-services-speech-sdk/master/samples/python/console/speech_sample.py",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/ai-services/speech-service/releasenotes",
    "edition": "Microsoft Speech SDK, December 2026 release series",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The Speech SDK updates list 1.53.2 in December without a specific day. Check the active Python examples for recognition, synthesis and translation. Exclude embedded previews and retired assessment features."
  },
  {
    "kind": "product",
    "topic": "Search index, skillsets and retrieval",
    "authority": "https://raw.githubusercontent.com/Azure/azure-sdk-for-python/azure-search-documents_12.1.0/sdk/search/azure-search-documents/azure/search/documents/indexes/models/_models.py",
    "crossCheck": "https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/search/azure-search-documents/CHANGELOG.md",
    "edition": "Azure AI Search SDK 12.1.0",
    "checked": "2027-01-01",
    "effective": "2026-11-13",
    "outcome": "confirmed",
    "finding": "Foundry IQ is the new name for Azure AI Search. Indexing and query APIs remain available. Use the tagged stable contracts without preview paths."
  },
  {
    "kind": "product",
    "topic": "Content Understanding and video analysis",
    "authority": "https://raw.githubusercontent.com/Azure/azure-sdk-for-python/azure-ai-contentunderstanding_1.1.0/sdk/contentunderstanding/azure-ai-contentunderstanding/azure/ai/contentunderstanding/models/_models.py",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/whats-new",
    "edition": "Content Understanding API 2025-11-01 and Python 1.1.0",
    "checked": "2027-01-01",
    "effective": "2026-04-20",
    "outcome": "confirmed",
    "finding": "GA Content Understanding supports document field grounding and video analysis. Exclude video category routing, preview intra-page and inline analyzer features, and retired classic pro mode."
  },
  {
    "kind": "product",
    "topic": "Document analysis",
    "authority": "https://raw.githubusercontent.com/Azure/azure-sdk-for-python/azure-ai-documentintelligence_1.0.2/sdk/documentintelligence/azure-ai-documentintelligence/azure/ai/documentintelligence/models/_models.py",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/whats-new?view=doc-intel-4.0.0",
    "edition": "Document Intelligence v4.0, API 2024-11-30, Python 1.0.2",
    "checked": "2027-01-01",
    "effective": "2025-03-26",
    "outcome": "confirmed",
    "finding": "For new workloads use v4. Earlier releases are retiring. Automatic separation of multiple documents needs a separate setting in v4. Omit classifier defaults and questions about splitting in this service."
  },
  {
    "kind": "product",
    "topic": "Tool and routing release status",
    "authority": "https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/configure-agent",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/manage-hosted-agent?pivots=rest",
    "edition": "Foundry version selection",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "resolved",
    "finding": "Pinned endpoints are supported. Hosted versions use one traffic rule at 100 percent. The SDK range alone does not establish split support.",
    "conflict": "https://raw.githubusercontent.com/Azure/azure-sdk-for-python/azure-ai-projects_2.12.1/sdk/ai/azure-ai-projects/azure/ai/projects/models/_models.py"
  },
  {
    "kind": "product",
    "topic": "Azure Language service retirements",
    "authority": "https://learn.microsoft.com/en-us/azure/ai-services/language-service/key-phrase-extraction/overview",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/ai-services/language-service/sentiment-opinion-mining/overview",
    "edition": "Owner notices checked January 2027",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "resolved",
    "finding": "Microsoft has announced March 31, 2029 as the retirement date for these services and for the separate summarization service. Exclude the affected operations despite their presence in the client.",
    "conflict": "https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/textanalytics/azure-ai-textanalytics/README.md"
  },
  {
    "kind": "product",
    "topic": "Release status of image generation",
    "authority": "https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/image-generation",
    "crossCheck": "https://learn.microsoft.com/en-us/azure/foundry/reference/rest/images-create-image-edit-multipart-images-create-image-edit-json",
    "edition": "Foundry agent tool and direct Azure image API",
    "checked": "2027-01-01",
    "effective": null,
    "outcome": "resolved",
    "finding": "The image tool for agents remains in preview. Assess compatible direct image requests and their results only.",
    "conflict": "https://raw.githubusercontent.com/Azure/azure-sdk-for-python/main/sdk/ai/azure-ai-projects/samples/agents/tools/sample_agent_image_generation.py"
  }
]
```
