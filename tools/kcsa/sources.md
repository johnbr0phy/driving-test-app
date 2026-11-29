# KCSA primary sources

Every question is original, authored from the public primary documentation below. No exam samples, recalled questions, dumps or commercial question banks were used. All URLs fetched 2026-11-29.

## Official outline and format

- owner: https://training.linuxfoundation.org/certification/kubernetes-and-cloud-native-security-associate-kcsa/ (fetched 2026-11-29).
- format: https://docs.linuxfoundation.org/tc-docs/certification/important-instructions-mc.md (fetched 2026-11-29).
- pass: https://docs.linuxfoundation.org/tc-docs/certification/faq-mc.md (fetched 2026-11-29).

Curriculum: https://github.com/cncf/curriculum/blob/master/KCSA%20Curriculum.pdf (fetched 2026-11-29). The public PDF has no effective year. The current owner webpage explicitly includes Authorization; that word is absent from the PDF. The six domain weights agree. The owner confirms 60 multiple-choice questions, 90 minutes and a 75% pass threshold. A universal four-choice, single-answer rule is not established by these sources.

## Substantive primary documentation

- overview: https://kubernetes.io/docs/concepts/security/cloud-native-security/ (fetched 2026-11-29).
- checklist: https://kubernetes.io/docs/concepts/security/security-checklist/ (fetched 2026-11-29).
- kubelet: https://kubernetes.io/docs/reference/access-authn-authz/kubelet-authn-authz/ (fetched 2026-11-29).
- communication: https://kubernetes.io/docs/concepts/architecture/control-plane-node-communication/ (fetched 2026-11-29).
- volumes: https://kubernetes.io/docs/concepts/storage/persistent-volumes/ (fetched 2026-11-29).
- kubeconfig: https://kubernetes.io/docs/tasks/access-application-cluster/configure-access-multiple-clusters/ (fetched 2026-11-29).
- pod-security-admission: https://kubernetes.io/docs/concepts/security/pod-security-admission/ (fetched 2026-11-29).
- pod-security-standards: https://kubernetes.io/docs/concepts/security/pod-security-standards/ (fetched 2026-11-29).
- rbac: https://kubernetes.io/docs/reference/access-authn-authz/rbac/ (fetched 2026-11-29).
- network-policy: https://kubernetes.io/docs/concepts/services-networking/network-policies/ (fetched 2026-11-29).
- secrets: https://kubernetes.io/docs/concepts/configuration/secret/ (fetched 2026-11-29).
- quotas: https://kubernetes.io/docs/concepts/policy/resource-quotas/ (fetched 2026-11-29).
- auditing: https://kubernetes.io/docs/tasks/debug/debug-cluster/audit/ (fetched 2026-11-29).
- security-context: https://kubernetes.io/docs/tasks/configure-pod-container/security-context/ (fetched 2026-11-29).
- whitepaper: https://tag-security.cncf.io/community/resources/security-whitepaper/v2/cloud-native-security-whitepaper/ (fetched 2026-11-29).

Question-specific sections and propositions are recorded in pilot-fact-map.json. Kubernetes documentation is CC BY 4.0, https://github.com/kubernetes/website/blob/main/LICENSE. Questions and explanations independently paraphrase technical facts; no source illustrations, logos or lengthy text are reproduced. Cloud Native Security Whitepaper v2 is the May 2022 edition, consulted for stable lifecycle and assurance principles, not current law.

## Product scope

Four planned representative 50-question practices from 200 original items; not four full 60-question mocks. Four separate topic training steps. Four independently authored choices and one best answer per practice item. Only defensive security recognition, configuration purposes, evidence and controls are tested. No exploit procedures, evasion or attack replication. No claims of endorsement, official question access or guaranteed certification. No protected certification logos are used. Frequently changing legal obligations, fees and experimental controls are not question material.

## Pilot repair sources, fetched 2026-11-29

- Client credential plugins: https://kubernetes.io/docs/reference/access-authn-authz/authentication/
- In-process CEL admission policies: https://kubernetes.io/docs/reference/access-authn-authz/validating-admission-policy/
- Mesh peer authentication modes: https://istio.io/latest/docs/concepts/security/
- NIST OSCAL, an example of machine-readable compliance tooling: https://pages.nist.gov/OSCAL/

OSCAL is used as an illustrative public compliance tool within the automation topic; the owner outline does not name it individually. The current CNCF curriculum repository, https://github.com/cncf/curriculum, identifies its documents as current and available under CC BY 4.0+. The KCSA PDF last changed at commit 007442fa374ea3bd6e9217450388041803ad06ce on 2024-06-24; no newer KCSA outline was found in the owner update screen.

- SPDX overview, fetched 2026-11-29: https://spdx.dev/about/overview/ supports the SBOM contrast in CF002.
