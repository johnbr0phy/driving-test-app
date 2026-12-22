# CompTIA SecAI+ CY0-001: sources

Every question is original, written by Tigertest from the documents below. No CompTIA sample question, past paper or commercial prep was used or read.

## Outline and format
- CompTIA SecAI+ CY0-001 V1 Certification Exam Objectives, Document Version 4.0, https://lecbyo.files.cmp.optimizely.com/download/856bb680aa9f11f09c4adeeca108c729 (CompTIA's own file host), fetched 2026-12-22. Domains and weights: 1.0 Basic AI Concepts Related to Cybersecurity 17%, 2.0 Securing AI Systems 40%, 3.0 AI-assisted Security 24%, 4.0 AI Governance, Risk, and Compliance 19%. An older version 1.1 is still online and was not used.
- CompTIA SecAI+ certification page, https://www.comptia.org/en-us/certifications/secai/, fetched 2026-12-22. Launched February 17, 2026; maximum of 60 questions, multiple-choice and performance-based; 60 minutes; passing score 600 on a scale of 100 to 900; English and Japanese; estimated retirement 3 years after launch. No retirement or replacement announced.
- Pass mark conversion: 600 of 900 is shown as a 67% practice target (cut over the top of the scale, the awsdea convention). CompTIA publishes no percentage. Performance-based questions are not modelled.
- Weights in 50 questions: 8.5, 20, 12, 9.5 become 9, 20, 12, 9. Domains 1 and 4 tie for the last question; domain 1 takes it.

## Subject sources (all fetched 2026-12-22)
NIST
- Adversarial Machine Learning: A Taxonomy and Terminology of Attacks and Mitigations (NIST AI 100-2e2025, March 2025), https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-2e2025.pdf. Attack types, attacker roles, mitigations and their limits, glossary of training methods.
- AI Risk Management Framework 1.0 (NIST AI 100-1, January 2023), https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf. Four functions, trustworthy characteristics, bias categories, profiles, actor tasks.
- Generative AI Profile (NIST AI 600-1, July 2024), https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf. Confabulation, data privacy, disinformation, intellectual property.
- SSDF Community Profile for Generative AI (NIST SP 800-218A, July 2024), https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218A.pdf. Storage of weights, data and reward models.
- Secure Software Development Framework 1.1 (NIST SP 800-218, February 2022), https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf. Fuzz testing. Read, but no fact rests on it after the fact gate.
- Software Supply Chain Security in DevSecOps CI/CD Pipelines (NIST SP 800-204D, February 2024), https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-204D.pdf. Composition analysis, transitive dependencies, secret scanning.
- Guidelines for Evaluating Differential Privacy Guarantees (NIST SP 800-226, March 2025), https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-226.pdf. Epsilon, local and central models.
- De-Identifying Government Datasets (NIST SP 800-188, September 2023), https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-188.pdf. Pseudonymization.
- Guide to Intrusion Detection and Prevention Systems (NIST SP 800-94, February 2007, still the final edition on csrc.nist.gov), https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf. Signature and anomaly detection, profiles, false positives. Old, but only its settled concepts are used, no figures.
- Digital Identity Guidelines: Authentication and Authenticator Management (NIST SP 800-63B-4, July 2025), https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-63B-4.pdf, fetched 2026-12-22. Voice and face biometrics, injection attacks.
- Incident Response Recommendations (NIST SP 800-61 Revision 3, April 2025), https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf. Inventories and shadow IT. Read, but no fact rests on it after the fact gate.

MITRE and MIT
- MITRE ATLAS data, version 2026.08, https://raw.githubusercontent.com/mitre-atlas/atlas-data/main/dist/v6/ATLAS-2026.08.yaml. Tactics, techniques, mitigations. The change log lists a newer 2026.11 that renames some techniques, so facts test behavior and controls, not technique names or numbers.
- MIT AI Risk Repository, December 2026 update, https://airisk.mit.edu/risks. The two taxonomies and the limits of the repository. Its counts change with each update and are not tested.

OWASP Cheat Sheet Series (genai.owasp.org is not cited)
- LLM Prompt Injection Prevention, https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html. Injection types, filter limits, approvals.
- AI Agent Security, https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html. Tool permissions, hooks, approvals, memory.
- RAG Security, https://cheatsheetseries.owasp.org/cheatsheets/RAG_Security_Cheat_Sheet.html. Chunk access control, embeddings, index integrity, logs.
- MCP Security, https://cheatsheetseries.owasp.org/cheatsheets/MCP_Security_Cheat_Sheet.html. Rug pulls, shadowing, pinning, data minimization.
- Secure AI Model Ops, https://cheatsheetseries.owasp.org/cheatsheets/Secure_AI_Model_Ops_Cheat_Sheet.html. Limits, shadow and canary releases, monitoring.
- Secure Coding with AI, https://cheatsheetseries.owasp.org/cheatsheets/Secure_Coding_with_AI_Cheat_Sheet.html. Invented packages, rules files, CI agents, ownership.

Model Context Protocol (documentation version 2026-07-28)
- Security Best Practices, https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices. Token passthrough and audience checks.
- Local Server Security, https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/local-server-security. stdio trust, pinning, remote or local.
- Server Concepts, https://modelcontextprotocol.io/docs/2026-07-28/learn/server-concepts. Tools, resources, prompts.
- Architecture, https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture. Host, client, server, transports.

Google for Developers
- Machine Learning Glossary, https://developers.google.com/machine-learning/crash-course/glossary. Training, tuning, prompting, data balance, fairness and citation metrics.
- Machine Learning Crash Course, Thresholds and the confusion matrix, https://developers.google.com/machine-learning/crash-course/classification/thresholding. Effect of the decision threshold.

Law
- Regulation (EU) 2024/1689 (AI Act), consolidated text of 27 July 2026, https://publications.europa.eu/resource/cellar/b1730fb2-8f1c-11f1-9262-01aa75ed71a1.0001.03/DOC_1 (EUR-Lex itself answered with an empty bot check). Articles 2, 3, 5, 6, 25, 26, 50, 53, 73, 99 and Annex III.
  - The July 2026 amendment moved the high-risk duties to 2 December 2027 (Annex III) and 2 August 2028 (Annex I), and added two prohibitions from 2 December 2026. Dates of application are therefore not tested; facts state what the Act requires, not since when.

## Not confirmed or left out
- ISO/IEC 42001 and the other ISO AI standards are paid and were not read, so no fact rests on them.
- The OECD AI principles were not read: no fact.
- The CVE AI Working Group and the OWASP Machine Learning Security Top 10 were not opened: no fact. "Model skewing" is named in objective 2.6 without a source here; feedback and data manipulation are covered as poisoning.
- OWASP published a 2026 LLM Top 10 while the objectives still use names from the first list (insecure plug-in design, overreliance, model denial of service). Rank numbers and edition names are not tested.
- Job titles in objective 4.1 (AI risk analyst, AI auditor and others) have no single official definition. Only the actor groups of the NIST AI RMF are used.
- Low-code and no-code tools, ticketing and change approvals in objective 3.3 have no settled official text; the pipeline, agent and review facts cover that ground.
- Fees, voucher prices and bundles are not stated.
- nvlpubs.nist.gov was slow on 2026-12-22: a first run of the quote check timed out on two PDFs and the next run passed in full. A timeout there is the server, not the citation.
