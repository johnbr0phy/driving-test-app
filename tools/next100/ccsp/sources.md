# ISC2 CCSP Certified Cloud Security Professional (ccsp): sources

All 200 questions are original, written by Tigertest from the ISC2 CCSP Certification Exam Outline
(effective August 1, 2026) and from the standards, laws and public guidance named below. No ISC2
official study guide, practice test, sample question, course material or commercial prep question
was copied or paraphrased, and no prep site, forum or AI answer was used to confirm a fact.
Checked 2026-12-04.

## Outline (official)
- ISC2, "CCSP Certification Exam Outline", effective August 1, 2026 (EXAMS-CCSP-Exam-Outline-English-01-2026-V2),
  https://edge.sitecorecloud.io/internationf173-xmc4e73-prodbc0f-9660/media/Project/ISC2/Main/Media/documents/exam-outlines/EXAMS-CCSP-Exam-Outline-English-01-2026-V2.pdf
  (fetched 2026-12-04), linked from https://www.isc2.org/certifications/ccsp/ccsp-certification-exam-outline
  (fetched 2026-12-04). Gave: six domains with average weights (1 Cloud Concepts, Architecture and
  Design 17%; 2 Cloud Data Security 20%; 3 Cloud Platform and Infrastructure Security 17%; 4 Cloud
  Application Security 16%; 5 Cloud Security Operations 17%; 6 Legal, Risk and Compliance 13%), every
  subdomain and its examples (roles, essential characteristics, building blocks, service categories,
  deployment models, related technologies, product certifications Common Criteria and FIPS 140, storage
  types, data security technologies, RTO, RPO, OWASP Top 10, ASVS, API Top 10, LLM Top 10, SAST, DAST,
  IAST, SCA, ISO/IEC 20000-1, ISO/IEC 27037, 27050, 27018, 27036, SOC, SSAE, ISAE, GDPR, PIPEDA, FERPA,
  HIPAA, NERC CIP). Tag: "ISC2 CCSP outline".
- ISC2 news, "ISC2 CCSP exam outline revised" (June 2026),
  https://www.isc2.org/insights/2026/06/isc2-ccsp-exam-outline-revised (fetched 2026-12-04): new outline
  in place from August 1, 2026. https://www.isc2.org/certifications/ccsp (fetched 2026-12-04): six domain
  names, five years of experience required. No newer outline was listed.

## Format (official)
- From the outline above: 3 hours, 100 to 150 items, multiple choice and advanced item types, passing
  grade 700 out of 1000 points, English, Chinese, German and Japanese, Pearson VUE test centers.
  These facts go only in the spec's facts, landing and FAQs, never in questions. The practice tests use
  a 70% target as the nearest percent to the scaled 700 of 1000; the real score is scaled.

## Cloud concepts and architecture
- NIST SP 800-145, The NIST Definition of Cloud Computing (Sept 2011),
  https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf (fetched 2026-12-04):
  five essential characteristics, three service models and what the consumer controls, four deployment
  models. Tag: "NIST SP 800-145". Landing page https://csrc.nist.gov/pubs/sp/800/145/final (fetched 2026-12-04).
- NIST SP 500-292, NIST Cloud Computing Reference Architecture,
  https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication500-292.pdf (fetched 2026-12-04):
  five actors (consumer, provider, auditor, broker, carrier), broker intermediation, aggregation and
  arbitrage, scope of control by layer. Tag: "NIST SP 500-292".
- NIST SP 800-144, Guidelines on Security and Privacy in Public Cloud Computing,
  https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-144.pdf (fetched 2026-12-04):
  customer accountability, data location, transborder flows, eDiscovery metadata, multi-tenancy logical
  separation, insiders, right to audit, negotiated terms, hypervisor exposure, internet-facing
  administration. Tag: "NIST SP 800-144".
- NIST SP 800-125, Guide to Security for Full Virtualization Technologies,
  https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-125.pdf (fetched 2026-12-04):
  bare metal and hosted hypervisors, hardening, management access, VM escape, snapshots, dormant VMs,
  sprawl, introspection. Tag: "NIST SP 800-125".
- NIST SP 800-190, Application Container Security Guide,
  https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-190.pdf (fetched 2026-12-04): shared
  kernel, secrets at runtime, trusted registries, version tags, immutability, container-specific host OS,
  grouping by sensitivity, orchestrator node security, egress, rogue containers. Tag: "NIST SP 800-190".
- Uptime Institute, Tier Classification System, https://uptimeinstitute.com/tiers (fetched 2026-12-04):
  Tier I to IV definitions. Tag: "Uptime Tiers".
- FIPS 140-3, Security Requirements for Cryptographic Modules (March 2019),
  https://csrc.nist.gov/pubs/fips/140-3/final (fetched 2026-12-04): four security levels, supersedes
  FIPS 140-2. Tag: "FIPS 140-3".
- Common Criteria Part 1 and Part 3, https://www.commoncriteriaportal.org/files/ccfiles/ccpart1v2.3.pdf
  and https://commoncriteriaportal.org/files/ccfiles/ccpart3v2.3.pdf (fetched 2026-12-04): TOE,
  Protection Profile, Security Target, EAL1 to EAL7 names. Tag: "CC Part 1" / "CC Part 3".
- CSA STAR levels, https://cloudsecurityalliance.org/star/levels/ (fetched 2026-12-04): Level 1 CAIQ
  self-assessment; Level 2 STAR Certification (ISO/IEC 27001), STAR Attestation (SOC 2), C-STAR.
  Tag: "CSA STAR levels". CSA Security Guidance v5 domain list,
  https://cloudsecurityalliance.org/research/guidance (fetched 2026-12-04).
- NIST AI RMF 1.0, https://www.nist.gov/itl/ai-risk-management-framework (fetched 2026-12-04): Govern,
  Map, Measure, Manage; trustworthy AI characteristics. Tag: "NIST AI RMF".

## Data security
- Securosis, "Data Security Lifecycle 2.0", https://securosis.com/blog/data-security-lifecycle-2-0/
  (fetched 2026-12-04), the lifecycle model incorporated into the CSA Guidance: Create, Store, Use,
  Share, Archive, Destroy; functions access, process, store; movement between locations in any phase.
  Tag: "DSL 2.0".
- NIST SP 800-88 Rev. 2, Guidelines for Media Sanitization (Sept 2025),
  https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-88r2.pdf (fetched 2026-12-04):
  clear, purge, destroy; cryptographic erase and its conditions; cloud storage. Tag: "NIST SP 800-88r2".
- NIST SP 800-57 Part 1 Rev. 5, Recommendation for Key Management,
  https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-57pt1r5.pdf (fetched 2026-12-04):
  cryptoperiod, key states, DEK, KEK, key wrapping, confidentiality and integrity needs, backup.
  Tag: "NIST SP 800-57".
- NIST SP 800-188, De-Identifying Government Datasets (Sept 2023),
  https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-188.pdf (fetched 2026-12-04):
  de-identification, pseudonymization, anonymization caveat, quasi-identifiers, redaction or
  suppression, k-anonymity, differential privacy, synthetic data. Tag: "NIST SP 800-188".
- NIST SP 800-92, Guide to Computer Security Log Management,
  https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-92.pdf (fetched 2026-12-04):
  SIEM, normalization, aggregation, correlation, NTP, digests, SHA over MD5, retention versus
  preservation, rotation, three-tier infrastructure. Tag: "NIST SP 800-92".
- NIST SP 800-86, Guide to Integrating Forensic Techniques into Incident Response,
  https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf (fetched 2026-12-04):
  collection, examination, analysis, reporting; volatile data first; chain of custody; work on copies;
  message digests; preserve when unsure. Tag: "NIST SP 800-86".
- NIST AI 100-2e2025, Adversarial Machine Learning (March 2025),
  https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-2e2025.pdf (fetched 2026-12-04): evasion, data and
  model poisoning, backdoors, membership inference, model extraction, data reconstruction, direct and
  indirect prompt injection. Tag: "NIST AI 100-2".
- HHS, "Guidance on HIPAA and Cloud Computing",
  https://www.hhs.gov/hipaa/for-professionals/special-topics/health-information-technology/cloud-computing/index.html
  (fetched 2026-12-04): CSP is a business associate even for no-view encrypted storage, BAA required,
  encryption alone does not meet the Security Rule, breach safe harbor and key compromise, incident
  reporting. Tag: "HHS cloud guidance".

## Application security and identity
- OWASP Top 10:2025, https://top10.owasp.org/2025/ (fetched 2026-12-04): A01 to A10 titles.
  Tag: "OWASP Top 10:2025".
- OWASP API Security Top 10 2023, https://owasp.org/projects/api-security-project (fetched 2026-12-04).
  Tag: "OWASP API Top 10 2023".
- OWASP Top 10 for LLM Applications 2025, https://genai.owasp.org/llm-top-10/ (fetched 2026-12-04).
  Tag: "OWASP LLM Top 10 2025".
- OWASP ASVS, https://owasp.org/www-project-asvs/ and https://devguide.owasp.org/03-requirements/05-asvs
  (fetched 2026-12-04): ASVS 5.0.0, Levels 1 to 3. Tag: "OWASP ASVS".
- NIST SP 800-218 SSDF v1.1, https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf
  (fetched 2026-12-04): PO, PS, PW, RV groups; PS.3 provenance and SBOM; PW.1 threat modeling; PW.4
  reuse; PW.7 code review; RV.1.3 disclosure. Tag: "NIST SP 800-218".
- NISTIR 8397, Guidelines on Minimum Standards for Developer Verification of Software,
  https://nvlpubs.nist.gov/nistpubs/ir/2021/NIST.IR.8397.pdf (fetched 2026-12-04): verification
  techniques, hardcoded secret scanning, 80% statement coverage, fuzzing, historical tests, SCA.
  Tag: "NISTIR 8397".
- GSA, Application Security Testing Buyer's Guide (January 2023),
  https://origin-www.gsa.gov/system/files/Application%20Security%20Testing%20Buyers%20Guide_January_2023.pdf
  (fetched 2026-12-04): SAST, DAST, IAST, SCA strengths and weaknesses, RASP. Tag: "GSA AST guide".
- Microsoft Threat Modeling Tool threats, https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool-threats
  (fetched 2026-12-04): STRIDE category descriptions. Tag: "MS STRIDE".
- OASIS SAML 2.0 Technical Overview, https://docs.oasis-open.org/security/saml/Post2.0/sstc-saml-tech-overview-2.0.html
  (fetched 2026-12-04): IdP, SP, assertions and statement types. Tag: "OASIS SAML overview".
- OpenID Connect Core 1.0, https://openid.net/specs/openid-connect-core-1_0.html (fetched 2026-12-04):
  identity layer on OAuth 2.0, ID Token as JWT, OP and RP. Tag: "OIDC Core".
- RFC 6749, OAuth 2.0, https://datatracker.ietf.org/doc/html/rfc6749 (fetched 2026-12-04): roles,
  access and refresh tokens. Tag: "RFC 6749".
- NIST SP 800-63B-4, https://pages.nist.gov/800-63-4/sp800-63b.html (fetched 2026-12-04): AALs,
  phishing resistance at AAL3, restricted PSTN, no email OOB, 15 and 8 character minimums, no periodic
  change, biometrics only with a physical authenticator. Tag: "NIST SP 800-63B-4".
  Rechecked at review: https://pages.nist.gov/800-63-4/sp800-63b/authenticators and
  https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-63B-4.pdf (fetched 2026-12-04):
  sec. 3.1.3.1 "Email SHALL NOT be used for out-of-band authentication"; PSTN (SMS or voice) is the one
  restricted authenticator; smartphone apps are out-of-band devices. The final text does not bar VoIP by
  name, so the email item offers no VoIP option and stays single-answer.

## Operations and continuity
- NIST SP 800-34 Rev. 1, Contingency Planning Guide,
  https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf (fetched 2026-12-04):
  BIA steps, MTD, RTO, RPO, alternate sites, seven-step process, BCP, COOP, DRP, ISCP. Tag: "NIST SP 800-34".
  Rechecked at review (fetched 2026-12-04): "Because the RTO must ensure that the MTD is not exceeded,
  the RTO must normally be shorter than the MTD." The RTO item states that work must be reprocessed after
  recovery, so a shorter RTO is the only answer.
- NIST SP 800-61 Rev. 3 (April 2025), https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf
  and https://csrc.nist.gov/pubs/sp/800/61/r3/final (fetched 2026-12-04): CSF 2.0 functions as the
  incident response model, Rev. 2 phase mapping, ID.IM improvement. Tag: "NIST SP 800-61r3".
- NIST SP 800-115, Technical Guide to Information Security Testing and Assessment,
  https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-115.pdf (fetched 2026-12-04):
  review, target identification, validation techniques; scanner limits; overt and covert testing.
  Tag: "NIST SP 800-115".
- NIST SP 800-128, Security-Focused Configuration Management,
  https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-128.pdf (fetched 2026-12-04):
  baseline, change control, CCB, security impact analysis, four phases, configuration items.
  Tag: "NIST SP 800-128".
- NIST risk response glossary entry, https://csrc.nist.gov/glossary/term/risk_response (fetched
  2026-12-04): accept, avoid, mitigate, share, transfer; NISTIR 8286 positive risk options.
  Tag: "NIST risk response".
- ISO/IEC 20000-1:2018, https://www.iso.org/standard/70636.html (fetched 2026-12-04). Tag: "ISO/IEC 20000-1".
- ISO/IEC 27037:2012, https://www.iso.org/standard/44381.html (fetched 2026-12-04): identification,
  collection, acquisition and preservation of digital evidence. Tag: "ISO/IEC 27037".

## Legal, risk and compliance
- Regulation (EU) 2016/679 (GDPR), https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0679
  (fetched 2026-12-04): Art 3(2), 4, 5, 17, 20, 25, 28, 30, 32, 33, 34, 35, 37, 44 to 47. Tag: "GDPR Art".
- ISO/IEC 27017:2015, https://www.iso.org/standard/43757.html; ISO/IEC 27018:2019,
  https://www.iso.org/standard/76559.html; ISO/IEC 27050-1:2019, https://www.iso.org/standard/78647.html;
  ISO/IEC 27036-1:2021, https://www.iso.org/standard/82905.html (all fetched 2026-12-04). Tag: "ISO/IEC 270xx".
- Journal of Accountancy (AICPA), "The 3 faces of SOC",
  https://www.journalofaccountancy.com/newsletters/2016/jun/3-face-of-soc.html (fetched 2026-12-04):
  SOC 1, 2, 3 subject matter, users, Type 1 and Type 2. Tag: "JofA SOC".
- Office of the Privacy Commissioner of Canada, PIPEDA fair information principles,
  https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/p_principle/?cID=7010g000001YZB6
  (fetched 2026-12-04). Tag: "OPC PIPEDA".
- US Department of Education, "What is FERPA?", https://studentprivacy.ed.gov/faq/what-ferpa (fetched
  2026-12-04). Tag: "ED FERPA".
- FERC, Cyber and Grid Security, https://ferc.gov/cyber-and-grid-security (fetched 2026-12-04): NERC
  developed the CIP standards, FERC Order No. 706 approved them. Tag: "FERC NERC CIP".

## Could not be confirmed (left out)
- Whether the CCSP is delivered as CAT: the outline gives 100 to 150 items in 3 hours but the pages read
  do not say "adaptive", so no copy says CAT.
- PCI tokenization details (the PCI supplement could not be opened), DLP and IRM architectures (no CSA
  guidance PDF could be opened), data center temperature ranges, ITIL process definitions, India DPDP
  Act details: no questions on these.
- Exam fees, retake waiting periods and endorsement steps change and are left out of the copy.

## Left out on purpose
- Questions about the exam itself, any single state's privacy law, and anything from ISC2's paid
  official materials or third-party question banks.

## Question review, 2026-12-21

Rechecked the following items against the primary sources listed below.

https://www.edpb.europa.eu/sites/default/files/files/file1/edpb_guidelines_3_2018_territorial_scope_after_public_consultation_en_1.pdf

- NIST SP 800-88 Rev. 2, read 2026-12-21. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-88r2.pdf
  CCSP-CON-018

- NIST SP 800-57 Part 1 Rev. 5, read 2026-12-21. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-57pt1r5.pdf
  CCSP-DAT-007, CCSP-DAT-011

- NIST SP 800-188, read 2026-12-21. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-188.pdf
  CCSP-DAT-013

- NIST AI 100-2e2025, read 2026-12-21. https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-2e2025.pdf
  CCSP-DAT-034

- NIST SP 800-144, read 2026-12-21. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-144.pdf
  CCSP-LEG-022, CCSP-LEG-024, CCSP-PLT-018

- NIST SP 800-128, read 2026-12-21. https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-128.pdf
  CCSP-OPS-001

- NIST SP 800-115, read 2026-12-21. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-115.pdf
  CCSP-OPS-015, CCSP-OPS-012

- NIST SP 800-34 Rev. 1, read 2026-12-21. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf
  CCSP-PLT-007

- NIST SP 800-125, read 2026-12-21. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-125.pdf
  CCSP-CON-015, CCSP-PLT-023

- NIST SP 800-86, read 2026-12-21. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
  CCSP-DAT-030

- EDPB Guidelines 3/2018 on the territorial scope of the GDPR, read 2026-12-21. https://www.edpb.europa.eu/sites/default/files/files/file1/edpb_guidelines_3_2018_territorial_scope_after_public_consultation_en_1.pdf
  CCSP-LEG-010

- NIST SP 800-190, read 2026-12-21. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-190.pdf
  CCSP-DAT-020
