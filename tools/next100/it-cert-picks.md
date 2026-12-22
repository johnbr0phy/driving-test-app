# IT certification picks, 2026-12-22 (network, security and cloud vendors)

Builds stopped the same day to save credits. Demand is judgement: no sales or search data was read. All six cleared `scripts/check-duplicates.ts` with the rows below. No 2027 retirement was found for any, but Cisco's roadmap page would not load.

| Order | Id | Exam | State | Why, and what to watch |
|---|---|---|---|---|
| 1 | ccnacyber | Cisco CCNA Cybersecurity 200-201 | research done, see its NOTES.md | Entry-level security operations exam with open sources |
| 2 | secai | CompTIA SecAI+ CY0-001 | fact gate round 1 done, see its NOTES.md | New in February 2026; some performance-based items, number not published |
| 3 | vcpvcf | VMware VCP-VCF Administrator 2V0-17.25 | not started | 60 multiple-choice questions, 135 minutes; techdocs.broadcom.com opens |
| 4 | netsecpro | Palo Alto Network Security Professional | not started | June 2026 datasheet has the blueprint; overlaps with pangfweng |
| 5 | ccnpscor | Cisco SCOR 350-701 v2.0 | not started | v2.0 since August 27 2026; www.cisco.com refuses automated reads, so sources are the main risk |
| 6 | vaultassoc | HashiCorp Vault Associate 003 | not started | developer.hashicorp.com opens; pairs with terraform |

Passed over: ENARSI 300-410 (sources mostly on www.cisco.com) and Prometheus PCA (lower demand, the reserve).

Rows for `tools/queue/backlog.json` (`candidates`), not added there yet. The builders read them:

```json
[
    {"id": "ccnacyber", "name": "Cisco CCNA Cybersecurity 200-201", "owner": "Cisco", "region": "GLOBAL", "engine": "v1", "siblings": ["ccna", "secplus", "cysa"], "sells": 1.0, "search": ["ccna cybersecurity", "cyberops associate", "cbrops", "200-201"], "note": "Build to exam topics v1.2 (learningcontent.cisco.com PDF). Formerly CyberOps Associate. www.cisco.com refuses automated reads: source from NIST, RFCs, MITRE ATT&CK, FIRST CVSS and tool documentation.", "notDuplicate": "CCNA 200-301 tests routing, switching and network fundamentals. 200-201 is a separate Cisco exam for security operations analysts: monitoring, host and network intrusion analysis, incident response."},
    {"id": "secai", "name": "CompTIA SecAI+ CY0-001", "owner": "CompTIA", "region": "GLOBAL", "engine": "v1", "siblings": ["secplus", "securityx", "cysa"], "sells": 1.0, "search": ["secai+", "secai plus", "comptia ai security", "cy0-001"], "note": "Build to the CY0-001 objectives. Launched February 2026. Sources: NIST AI RMF and AI 600-1, MITRE ATLAS, OWASP LLM Top 10 (owasp.org opens, genai.owasp.org refuses).", "notDuplicate": "Separate CompTIA exam on securing AI systems, AI-assisted security and AI governance, with its own code and objectives. Security+ and A+ are general exams; ausecurity is an Australian guard licence."},
    {"id": "vcpvcf", "name": "VMware VCP-VCF Administrator 2V0-17.25", "owner": "Broadcom", "region": "GLOBAL", "engine": "v1", "siblings": ["cloudplus", "serverplus"], "sells": 1.0, "search": ["vcp", "vmware certified professional", "vcf administrator", "2v0-17.25"], "note": "Build to the Broadcom exam guide for VMware Cloud Foundation 9.0. Sources: techdocs.broadcom.com."},
    {"id": "netsecpro", "name": "Palo Alto Networks Network Security Professional", "owner": "Palo Alto Networks", "region": "GLOBAL", "engine": "v1", "siblings": ["pangfweng", "fortigate"], "sells": 1.0, "search": ["netsec professional", "network security professional", "netsec-pro", "palo alto network security"], "note": "Build to the June 2026 datasheet blueprint. Sources: docs.paloaltonetworks.com.", "notDuplicate": "Broad entry-level portfolio exam (NGFW, SASE, CDSS, management). pangfweng is the specialist NGFW engineer exam with its own blueprint; ausecurity is an Australian guard licence."},
    {"id": "ccnpscor", "name": "Cisco CCNP Security SCOR 350-701", "owner": "Cisco", "region": "GLOBAL", "engine": "v1", "siblings": ["ccnpencor", "ccna", "fortigate"], "sells": 1.0, "search": ["scor", "350-701", "ccnp security"], "note": "Build to v2.0 (in force since August 27 2026). www.cisco.com refuses automated reads: use securitydocs.cisco.com, developer.cisco.com, duo.com/docs, docs.umbrella.com, RFCs and NIST.", "notDuplicate": "CCNP Security core exam. ccnpencor is the enterprise networking core; ausecurity is an Australian guard licence."},
    {"id": "vaultassoc", "name": "HashiCorp Vault Associate 003", "owner": "HashiCorp", "region": "GLOBAL", "engine": "v1", "siblings": ["terraform", "kcna"], "sells": 1.0, "search": ["vault associate", "hashicorp vault"], "note": "Build to the current 003 exam content list. Sources: developer.hashicorp.com.", "notDuplicate": "HashiCorp Vault secrets management exam. AI-200 is a Microsoft developer exam, matched only on the word associate; terraform is a different HashiCorp product exam."}
]
```
