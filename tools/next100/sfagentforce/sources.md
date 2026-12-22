# Salesforce Certified Agentforce Specialist

Every question is original. No assessment items, past questions or exam dumps were used.

## Outline and format

- Salesforce Certified Agentforce Specialist Exam Guide, https://help.salesforce.com/s/articleView?id=005298924&language=en_US&type=1 fetched 2026-12-22. Outline, weights and format. Questions align to the Spring '26 release. No retirement or replacement notice on the page.
- Salesforce credential page, https://trailhead.salesforce.com/credentials/agentforcespecialist fetched 2026-12-22. Credential is current; no retirement notice. Exam code AI-201.

Format: 60 scored multiple-choice questions plus up to 5 unscored, 105 minutes, 72% to pass. No prerequisite. English, French and Japanese.
Weights: Prompt Engineering 20%, Data 360 Fundamentals 20%, AI Agents 35%, Testing, Deployment and Maintenance 10%, Governance and Observability 10%, Multi-Agent Orchestration 5%.
Objectives (summarised): Prompt Builder use, access, template types, grounding, lifecycle, writing practice, Trust Layer, model access; Data Library, chunking, indexing, retrievers; how agents work, Agent Script, hybrid reasoning, filters, variables and template expressions, standard and custom topics and actions, channels, security context, Employee or Service agent, Agent API; Testing Center, sandbox to production; monitoring, analytics and optimisation; multi-agent fit, MCP and A2A.
An older 2024 to 2025 outline (Prompt Engineering 30%, Agentforce Concepts 30% and others) on admin.salesforce.com is superseded and not used. That page (its address still says salesforce-ai-specialist-exam) shows the earlier name of the credential.

## Product guidance

Current English Trailhead units and Salesforce product pages, continuously updated with no fixed edition. Tags match the source tags in facts.py.

- pbf | https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/build-a-field-generation-prompt-template | fetched 2026-12-22 | Prompt template types (F001, F002, F004, F005, F011, F012)
- flex | https://trailhead.salesforce.com/content/learn/projects/quick-start-create-prompt-builder-flex-template/build-a-flex-prompt-template | fetched 2026-12-22 | Prompt template types (F003)
- craft | https://trailhead.salesforce.com/content/learn/modules/custom-service-agents-with-prompt-builder-and-agentforce/craft-an-effective-prompt-template | fetched 2026-12-22 | Prompt template types (F007)
- pbc | https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/create-and-ground-prompt-templates | fetched 2026-12-22 | Grounding prompt templates (F008, F009, F010)
- refine | https://trailhead.salesforce.com/content/learn/modules/custom-service-agents-with-prompt-builder-and-agentforce/refine-your-prompt-template-for-accurate-agent-replies | fetched 2026-12-22 | Grounding prompt templates (F013, F019)
- tlp | https://trailhead.salesforce.com/content/learn/modules/the-einstein-trust-layer/follow-the-prompt-journey | fetched 2026-12-22 | Grounding prompt templates (F025, F031)
- route | https://trailhead.salesforce.com/content/learn/modules/agent-behavior-troubleshooting-in-agentforce/resolve-routing-action-and-prompting-issues | fetched 2026-12-22 | Grounding prompt templates (F087, F088, F091, F093, F094, F095, F096, F097)
- pbr | https://trailhead.salesforce.com/content/learn/modules/prompt-builder-basics/review-revise-and-repeat-testing-prompt-templates | fetched 2026-12-22 | Prompt testing and versions (F017, F021)
- ara | https://trailhead.salesforce.com/content/learn/modules/advanced-rag-with-data-360-and-agentforce/build-a-grounded-service-agent | fetched 2026-12-22 | Prompt testing and versions (F020)
- pet | https://trailhead.salesforce.com/content/learn/modules/prompt-engineering-techniques/improve-prompts-using-different-prompt-techniques | fetched 2026-12-22 | Prompt testing and versions (F022)
- arb | https://trailhead.salesforce.com/content/learn/modules/advanced-rag-with-data-360-and-agentforce/discover-rag-best-practices | fetched 2026-12-22 | Prompt testing and versions (F040, F046, F051)
- tlm | https://trailhead.salesforce.com/content/learn/modules/the-einstein-trust-layer/meet-the-einstein-trust-layer | fetched 2026-12-22 | Trust Layer and model access (F024)
- tlr | https://trailhead.salesforce.com/content/learn/modules/the-einstein-trust-layer/follow-the-response-journey | fetched 2026-12-22 | Trust Layer and model access (F026, F027, F028, F030, F031, F032)
- api | https://trailhead.salesforce.com/content/learn/modules/get-started-with-einstein-models-api/learn-the-basics-of-models-api | fetched 2026-12-22 | Trust Layer and model access (F029, F033)
- dci | https://trailhead.salesforce.com/content/learn/modules/data-cloud-powered-agentforce/implement-data-cloud-for-agentforce | fetched 2026-12-22 | Trust Layer and model access (F034, F066, F067)
- dce | https://trailhead.salesforce.com/content/learn/modules/data-cloud-powered-agentforce/enable-trusted-agents-with-data-cloud | fetched 2026-12-22 | Data Library or custom setup (F035, F036, F037, F059, F060, F064)
- adb | https://trailhead.salesforce.com/content/learn/modules/agentforce-data-library-basics/build-a-file-based-data-library-for-an-agent | fetched 2026-12-22 | Data Library or custom setup (F038)
- rag | https://trailhead.salesforce.com/content/learn/modules/retrieval-augmented-generation-quick-look/augment-prompts-with-relevant-knowledge | fetched 2026-12-22 | Data Library or custom setup (F041, F042, F048, F065)
- uns | https://trailhead.salesforce.com/content/learn/projects/unstructured-data-in-data-cloud/create-a-search-index-configuration | fetched 2026-12-22 | Chunking and indexing (F043, F044, F049)
- arc | https://trailhead.salesforce.com/content/learn/modules/advanced-rag-with-data-360-and-agentforce/create-a-search-index-retriever-and-prompt-template | fetched 2026-12-22 | Chunking and indexing (F047, F057, F058, F059)
- idx | https://trailhead.salesforce.com/content/learn/modules/search-index-types-data-cloud-quick-look/get-to-know-search-index-types-in-data-cloud | fetched 2026-12-22 | Vector, hybrid and enriched search (F052, F053, F054, F056)
- adu | https://trailhead.salesforce.com/content/learn/modules/agentforce-data-library-basics/upgrade-ai-with-real-world-data | fetched 2026-12-22 | Retrievers (F062, F063)
- cfg | https://trailhead.salesforce.com/content/learn/modules/agent-behavior-troubleshooting-in-agentforce/fix-configuration-and-data-issues | fetched 2026-12-22 | Data preparation for grounding (F133)
- ground | https://trailhead.salesforce.com/content/learn/modules/agent-behavior-troubleshooting-in-agentforce/troubleshoot-grounding-limits-and-common-errors | fetched 2026-12-22 | Data preparation for grounding (F069, F079, F080)
- eng | https://trailhead.salesforce.com/content/learn/modules/einstein-copilot-basics/enable-customize-copilot | fetched 2026-12-22 | Reasoning and Agent Script (F070, F072, F073)
- cond | https://trailhead.salesforce.com/content/learn/modules/programmatic-instructions-in-agentforce/use-conditional-logic-to-send-the-right-prompt-for-each-context | fetched 2026-12-22 | Reasoning and Agent Script (F074)
- nab | https://trailhead.salesforce.com/content/learn/modules/new-agentforce-builder-quick-look/explore-the-new-agentforce-builder | fetched 2026-12-22 | Reasoning and Agent Script (F075, F076, F136, F137)
- gab | https://trailhead.salesforce.com/content/learn/modules/introduction-to-agent-builder/get-to-know-agent-builder | fetched 2026-12-22 | Reasoning and Agent Script (F077)
- perm | https://trailhead.salesforce.com/content/learn/modules/programmatic-instructions-in-agentforce/give-your-agent-more-information-with-flows-actions-and-permissions | fetched 2026-12-22 | Variables, filters and determinism (F082, F089, F114, F135)
- filt | https://trailhead.salesforce.com/content/learn/modules/programmatic-instructions-in-agentforce/enforce-business-rules-with-variables-and-action-filters | fetched 2026-12-22 | Variables, filters and determinism (F083, F084, F085, F086)
- ver | https://trailhead.salesforce.com/content/learn/projects/deploy-agent-authentication/import-the-agent-and-add-customer-verification | fetched 2026-12-22 | Variables, filters and determinism (F092)
- flow | https://trailhead.salesforce.com/content/learn/modules/agent-customization-with-flows/learn-how-to-make-agent-ready-flows | fetched 2026-12-22 | Flow, Apex and prompt actions (F098, F099, F100, F101, F102, F103, F104, F105, F106, F107, F130)
- cust | https://trailhead.salesforce.com/content/learn/modules/agent-customization-quick-look/customize-your-agents | fetched 2026-12-22 | Flow, Apex and prompt actions (F108, F109)
- apex | https://trailhead.salesforce.com/content/learn/modules/agent-customization-with-apex/get-ready-to-create-an-apex-action | fetched 2026-12-22 | Flow, Apex and prompt actions (F110, F111, F113)
- dep | https://trailhead.salesforce.com/content/learn/modules/agentforce-deployment-quick-look/learn-about-the-deployment-process | fetched 2026-12-22 | Channels and connections (F115, F116)
- aapi | https://trailhead.salesforce.com/content/learn/modules/agent-api-quick-look/build-custom-ai-agents-with-agent-api | fetched 2026-12-22 | Channels and connections (F117, F118)
- sld | https://trailhead.salesforce.com/content/learn/modules/agentforce-configuration-for-slack-deployment/deploy-an-agent-in-slack | fetched 2026-12-22 | Channels and connections (F120)
- web | https://trailhead.salesforce.com/content/learn/modules/agentforce-deployment-quick-look/deploy-the-messaging-connection-to-a-website | fetched 2026-12-22 | Channels and connections (F121)
- msg | https://trailhead.salesforce.com/content/learn/modules/agentforce-deployment-quick-look/set-up-the-messaging-connection | fetched 2026-12-22 | Channels and connections (F124, F125, F127, F128)
- arch | https://trailhead.salesforce.com/content/learn/modules/agentforce-agent-planning/architect-the-right-solution | fetched 2026-12-22 | Agent user and access (F129)
- emp | https://trailhead.salesforce.com/content/learn/projects/quick-start-create-employee-agents-in-agentforce/grant-access-and-use-the-agents | fetched 2026-12-22 | Agent user and access (F132)
- tcc | https://trailhead.salesforce.com/content/learn/modules/agentforce-agent-testing/set-up-testing-criteria | fetched 2026-12-22 | Testing Center and preview (F138, F139, F140, F142)
- tct | https://trailhead.salesforce.com/content/learn/modules/agentforce-agent-testing/trust-your-agents | fetched 2026-12-22 | Testing Center and preview (F141)
- ttx | https://trailhead.salesforce.com/content/learn/modules/agentforce-testing-tools-and-strategies/explore-agent-testing-tools-and-considerations | fetched 2026-12-22 | Testing Center and preview (F143, F144, F171)
- prod | https://trailhead.salesforce.com/content/learn/modules/agentforce-deployment-quick-look/deploy-an-ai-agent-with-agentforce | fetched 2026-12-22 | Moving agents to production (F147, F148, F181)
- dx | https://trailhead.salesforce.com/content/learn/projects/create-an-agent-using-pro-code-tools/create-an-agent-from-your-dx-project | fetched 2026-12-22 | Moving agents to production (F155)
- met | https://trailhead.salesforce.com/content/learn/modules/agent-analytics-and-monitoring/monitor-agent-metrics-and-scores | fetched 2026-12-22 | Agent metrics and scores (F156, F157, F158, F160)
- sess | https://trailhead.salesforce.com/content/learn/modules/agent-analytics-and-monitoring/investigate-agent-sessions-and-intents | fetched 2026-12-22 | Agent metrics and scores (F167, F168, F169, F170)
- mstart | https://trailhead.salesforce.com/content/learn/modules/agent-analytics-and-monitoring/get-started-with-agent-monitoring | fetched 2026-12-22 | Agent metrics and scores (F161)
- scor | https://trailhead.salesforce.com/content/learn/modules/agent-analytics-and-monitoring/customize-scores-and-measures | fetched 2026-12-22 | Agent metrics and scores (F162, F163, F164, F165)
- hlth | https://trailhead.salesforce.com/content/learn/modules/agent-analytics-and-monitoring/monitor-agent-health | fetched 2026-12-22 | Sessions, intents and alerts (F166)
- mao | https://www.salesforce.com/agentforce/multi-agent-orchestration/ | fetched 2026-12-22 | Multi-agent design and protocols (F172, F173, F174)
- mcp | https://trailhead.salesforce.com/content/learn/modules/headless-tools-and-functionality/explore-headless-tools-and-functionality | fetched 2026-12-22 | Multi-agent design and protocols (F175, F178, F179)
- mas | https://www.salesforce.com/agentforce/ai-agents/multi-agent-systems/ | fetched 2026-12-22 | Multi-agent design and protocols (F177)

## Terms

- Agent topics have been called subagents since April 2026, with no change in function (Trailhead, Build a Grounded Service Agent). The exam guide still says topics. Stems say subagent and may add "(topic)" once.
- Data Cloud was renamed Data 360 in October 2025. Questions use Data 360.

## Not confirmed

- The permission sets for building and running prompt templates (Prompt Template Manager and Prompt Template User) appeared only in community posts, so no fact names them.
- Developer and Architect documentation (developer.salesforce.com, architect.salesforce.com) refuses automated readers. Nothing is cited from it.
- No new outline or retirement was announced on the exam guide or credential page.

## Left out

Fees, credit prices, menu paths, file size and job limits, setup steps for practice orgs, legacy builder screens, and any wording from Trailhead quizzes.
