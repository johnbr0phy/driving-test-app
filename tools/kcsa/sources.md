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

Question-specific sections and propositions are recorded in question-sources.json; the initial pilot also retains pilot-fact-map.json. Kubernetes documentation is CC BY 4.0, https://github.com/kubernetes/website/blob/main/LICENSE. Questions and explanations independently paraphrase technical facts; no source illustrations, logos or lengthy text are reproduced. Cloud Native Security Whitepaper v2 is the May 2022 edition, consulted for stable lifecycle and assurance principles, not current law.

## Product scope

Four representative 50-question practice blocks from 200 original items; not four full 60-question mocks. Four separate topic training steps. Four independently authored choices and one best answer per practice item. Only defensive security recognition, configuration purposes, evidence and controls are tested. No exploit procedures, evasion or attack replication. No claims of endorsement, official question access or guaranteed certification. No protected certification logos are used. Frequently changing legal obligations, fees and experimental controls are not question material.

## Pilot repair sources, fetched 2026-11-29

- Client credential plugins: https://kubernetes.io/docs/reference/access-authn-authz/authentication/
- In-process CEL admission policies: https://kubernetes.io/docs/reference/access-authn-authz/validating-admission-policy/
- Mesh peer authentication modes: https://istio.io/latest/docs/concepts/security/
- NIST OSCAL, an example of machine-readable compliance tooling: https://pages.nist.gov/OSCAL/

OSCAL is used as an illustrative public compliance tool within the automation topic; the owner outline does not name it individually. The current CNCF curriculum repository, https://github.com/cncf/curriculum, identifies its documents as current and available under CC BY 4.0+. The KCSA PDF last changed at commit 007442fa374ea3bd6e9217450388041803ad06ce on 2024-06-24; no newer KCSA outline was found in the owner update screen.

- SPDX overview, fetched 2026-11-29: https://spdx.dev/about/overview/ supports the SBOM contrast in CF002.

## Full-bank primary references, fetched 2026-11-29

These upstream references support original defensive study items in the six owner domains. Each question is mapped to its specific section in question-sources.json. No question material was used.

- account: https://kubernetes.io/docs/concepts/security/service-accounts/ (fetched 2026-11-29).
- api: https://kubernetes.io/docs/reference/access-authn-authz/controlling-access/ (fetched 2026-11-29).
- audit: https://kubernetes.io/docs/tasks/debug/debug-cluster/audit/ (fetched 2026-11-29).
- authn: https://kubernetes.io/docs/reference/access-authn-authz/authentication/ (fetched 2026-11-29).
- certs: https://kubernetes.io/docs/setup/best-practices/certificates/ (fetched 2026-11-29).
- checklist: https://kubernetes.io/docs/concepts/security/security-checklist/ (fetched 2026-11-29).
- communication: https://kubernetes.io/docs/concepts/architecture/control-plane-node-communication/ (fetched 2026-11-29).
- context: https://kubernetes.io/docs/tasks/configure-pod-container/security-context/ (fetched 2026-11-29).
- controller: https://kubernetes.io/docs/reference/command-line-tools-reference/kube-controller-manager/ (fetched 2026-11-29).
- encryption: https://kubernetes.io/docs/tasks/administer-cluster/encrypt-data/ (fetched 2026-11-29).
- etcd: https://kubernetes.io/docs/tasks/administer-cluster/configure-upgrade-etcd/ (fetched 2026-11-29).
- fourcs: https://kubernetes.io/docs/concepts/security/overview/ (fetched 2026-11-29).
- fourcs-model: https://kubernetes.io/ko/docs/concepts/security/overview/ (fetched 2026-11-29).
- governance: https://contribute.cncf.io/community/tags/security-and-compliance/publications/automated-governance-maturity-model.md (fetched 2026-11-29).
- istio: https://istio.io/latest/docs/concepts/security/ (fetched 2026-11-29).
- kubeconfig: https://kubernetes.io/docs/concepts/configuration/organize-cluster-access-kubeconfig/ (fetched 2026-11-29).
- kubelet: https://kubernetes.io/docs/reference/access-authn-authz/kubelet-authn-authz/ (fetched 2026-11-29).
- multitenancy: https://kubernetes.io/docs/concepts/security/multi-tenancy/ (fetched 2026-11-29).
- network: https://kubernetes.io/docs/concepts/services-networking/network-policies/ (fetched 2026-11-29).
- overview: https://kubernetes.io/docs/concepts/security/cloud-native-security/ (fetched 2026-11-29).
- probeconcepts: https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/ (fetched 2026-11-29).
- proxy: https://kubernetes.io/docs/reference/command-line-tools-reference/kube-proxy/ (fetched 2026-11-29).
- psa: https://kubernetes.io/docs/concepts/security/pod-security-admission/ (fetched 2026-11-29).
- pss: https://kubernetes.io/docs/concepts/security/pod-security-standards/ (fetched 2026-11-29).
- quota: https://kubernetes.io/docs/concepts/policy/resource-quotas/ (fetched 2026-11-29).
- rbac: https://kubernetes.io/docs/reference/access-authn-authz/rbac/ (fetched 2026-11-29).
- rbacgood: https://kubernetes.io/docs/concepts/security/rbac-good-practices/ (fetched 2026-11-29).
- runtime: https://kubernetes.io/docs/concepts/containers/runtime-class/ (fetched 2026-11-29).
- scheduler: https://kubernetes.io/docs/reference/command-line-tools-reference/kube-scheduler/ (fetched 2026-11-29).
- scheduling: https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/ (fetched 2026-11-29).
- secrets: https://kubernetes.io/docs/concepts/security/secrets-good-practices/ (fetched 2026-11-29).
- secrettypes: https://kubernetes.io/docs/concepts/configuration/secret/ (fetched 2026-11-29).
- supplychain: https://tag-security.cncf.io/community/working-groups/supply-chain-security/supply-chain-security-paper/sscsp/ (fetched 2026-11-29).
- usernamespaces: https://kubernetes.io/docs/concepts/workloads/pods/user-namespaces/ (fetched 2026-11-29).
- vap: https://kubernetes.io/docs/reference/access-authn-authz/validating-admission-policy/ (fetched 2026-11-29).
- volume: https://kubernetes.io/docs/concepts/storage/volumes/ (fetched 2026-11-29).
- webhooks: https://kubernetes.io/docs/concepts/cluster-administration/admission-webhooks-good-practices/ (fetched 2026-11-29).
- whitepaper: https://tag-security.cncf.io/community/resources/security-whitepaper/v2/cloud-native-security-whitepaper/ (fetched 2026-11-29).
- oscal: https://pages.nist.gov/OSCAL/learn/concepts/layer/ (fetched 2026-11-29).
- oscal-assessment: https://pages.nist.gov/OSCAL/learn/concepts/layer/assessment/ (fetched 2026-11-29).
- openscap: https://www.open-scap.org/features/standards/ (fetched 2026-11-29).
- dynamic-admission: https://kubernetes.io/docs/reference/access-authn-authz/extensible-admission-controllers/ (fetched 2026-11-29).

Supplemental item sources, fetched 2026-11-29: Kubernetes ephemeral containers, https://kubernetes.io/docs/concepts/workloads/pods/ephemeral-containers/ (diagnostic containers in existing Pods); Kubernetes certificate requests, https://kubernetes.io/docs/reference/access-authn-authz/certificate-signing-requests/ (built-in signer scopes); persistent volumes, https://kubernetes.io/docs/concepts/storage/persistent-volumes/ (access modes do not enforce write protection).

Kubernetes admission controllers, https://kubernetes.io/docs/reference/access-authn-authz/admission-controllers/, fetched 2026-11-29: stable RuntimeClass admission treatment of Pod overhead. Alpha toleration controls are excluded.
