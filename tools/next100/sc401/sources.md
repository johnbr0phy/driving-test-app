# SC-401 (Microsoft Certified: Information Security Administrator Associate): sources

Every question is original, written by Tigertest from the facts in `facts.py`. No official practice assessment, sample question, exam dump or commercial prep question was read or used.

Owner: Microsoft. Exam SC-401, Administering Information Security in Microsoft 365, earns Microsoft Certified: Information Security Administrator Associate. It follows the retired SC-400. Checked 2026-12-28. Neither the study guide nor the exam page carries a retirement or replacement notice, and no newer outline is announced.

## Outline

- Study guide for Exam SC-401: Administering Information Security in Microsoft 365. https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-401 . Fetched 2026-12-28. Skills measured as of October 28, 2026: Implement information protection 30-35%, Implement data loss prevention and retention 30-35%, Manage risks, alerts, and activities 30-35%, with the full list of skills under each (20, 19 and 26 skill bullets). Change log against the previous version: a minor change to "Implement and manage sensitivity labels in Purview", no change to the audience profile or the skill area name. Pass mark: "A score of 700 or greater is required to pass." The guide also says localized exams are updated about eight weeks after the English one, that 30 more minutes can be requested when the exam is not offered in the preferred language, that most questions cover generally available features, and that associate certifications expire annually and renew by a free online assessment.

## Format

- Exam SC-401: Administering Information Security in Microsoft 365 (the exam page). https://learn.microsoft.com/en-us/credentials/certifications/exams/sc-401 . Fetched 2026-12-28. "You will have 100 minutes to complete this assessment", proctored, may contain interactive components, first retake 24 hours after the first attempt and later waits vary, offered in English, Portuguese (Brazil), French, German, Japanese, Chinese (Simplified) and Spanish, scheduled through Pearson VUE. The price varies by country and is not quoted anywhere in the bank or the landing page.
- Pass mark conversion for `passPct`: Microsoft reports a scaled score and 700 is the cut on a scale that tops out at 1000, so `passPct` is 70 by the awsdea convention (cut over the top of the scale). It is a practice target, not the share of questions needed on the real exam. Microsoft does not publish the number of questions.

- Microsoft scoring and reports. https://learn.microsoft.com/en-us/credentials/certifications/exam-scoring-reports . Fetched 2026-12-28. Scaled exam results.

## Product documentation (Microsoft Learn)

- eDiscovery access and permissions. https://learn.microsoft.com/en-us/purview/edisc-settings-access-permissions . Fetched 2026-12-28. Role assignments and case access.

The study guide's "Find documentation" row points to the Microsoft Purview and Microsoft security documentation on Microsoft Learn. Every page below is Microsoft's own, was reopened on 2026-12-28 and supports the passages in `facts.py` EVIDENCE. Each page was found by a web search limited to learn.microsoft.com or by following a link from a page already read. Purview defaults and limits change, so a fact is rechecked on its page before it is edited.

### Implement information protection: data classification
- Learn about SITs. https://learn.microsoft.com/en-us/purview/sit-sensitive-information-type-learn-about . Fetched 2026-12-28. Gave: sensitive info types.
- SIT limits. https://learn.microsoft.com/en-us/purview/sit-limits . Fetched 2026-12-28. Gave: sensitive info types.
- Create a custom SIT. https://learn.microsoft.com/en-us/purview/sit-create-a-custom-sensitive-information-type . Fetched 2026-12-28. Gave: sensitive info types.
- Document fingerprinting. https://learn.microsoft.com/en-us/purview/sit-document-fingerprinting . Fetched 2026-12-28. Gave: EDM and fingerprinting.
- Learn about EDM SITs. https://learn.microsoft.com/en-us/purview/sit-learn-about-exact-data-match-based-sits . Fetched 2026-12-28. Gave: EDM and fingerprinting.
- Get started with EDM. https://learn.microsoft.com/en-us/purview/sit-get-started-exact-data-match-based-sits-overview . Fetched 2026-12-28. Gave: EDM and fingerprinting.
- Get started with trainable classifiers. https://learn.microsoft.com/en-us/purview/trainable-classifiers-get-started-with . Fetched 2026-12-28. Gave: classifiers, OCR and explorers.
- Learn about trainable classifiers. https://learn.microsoft.com/en-us/purview/trainable-classifiers-learn-about . Fetched 2026-12-28. Gave: classifiers, OCR and explorers.
- Learn about OCR. https://learn.microsoft.com/en-us/purview/ocr-learn-about . Fetched 2026-12-28. Gave: classifiers, OCR and explorers.
- Content explorer. https://learn.microsoft.com/en-us/purview/data-classification-content-explorer . Fetched 2026-12-28. Gave: classifiers, OCR and explorers.

### Implement information protection: sensitivity labels
- Learn about sensitivity labels. https://learn.microsoft.com/en-us/purview/sensitivity-labels . Fetched 2026-12-28. Gave: label policies and containers, label settings, priority and encryption.
- Create sensitivity labels. https://learn.microsoft.com/en-us/purview/create-sensitivity-labels . Fetched 2026-12-28. Gave: label settings, priority and encryption.
- Get started with sensitivity labels. https://learn.microsoft.com/en-us/purview/get-started-with-sensitivity-labels . Fetched 2026-12-28. Gave: label settings, priority and encryption.
- Encryption with sensitivity labels. https://learn.microsoft.com/en-us/purview/encryption-sensitivity-labels . Fetched 2026-12-28. Gave: label settings, priority and encryption.
- Labels for Teams, groups and sites. https://learn.microsoft.com/en-us/purview/sensitivity-labels-teams-groups-sites . Fetched 2026-12-28. Gave: label policies and containers.
- Labels for files in SharePoint and OneDrive. https://learn.microsoft.com/en-us/purview/sensitivity-labels-sharepoint-onedrive-files . Fetched 2026-12-28. Gave: label policies and containers.
- Automatically apply a sensitivity label. https://learn.microsoft.com/en-us/purview/apply-sensitivity-label-automatically . Fetched 2026-12-28. Gave: auto-labeling and Defender for Cloud Apps.
- Defender for Cloud Apps label integration. https://learn.microsoft.com/en-us/defender-cloud-apps/azip-integration . Fetched 2026-12-28. Gave: auto-labeling and Defender for Cloud Apps.

### Implement information protection: client, scanner and message encryption
- Information protection client. https://learn.microsoft.com/en-us/purview/information-protection-client . Fetched 2026-12-28. Gave: information protection client and scanner.
- Information protection scanner. https://learn.microsoft.com/en-us/purview/deploy-scanner . Fetched 2026-12-28. Gave: information protection client and scanner.
- Scanner prerequisites. https://learn.microsoft.com/en-us/purview/deploy-scanner-prereqs . Fetched 2026-12-28. Gave: information protection client and scanner.
- Configure and install the scanner. https://learn.microsoft.com/en-us/purview/deploy-scanner-configure-install . Fetched 2026-12-28. Gave: information protection client and scanner.
- Message encryption FAQ. https://learn.microsoft.com/en-us/purview/ome-faq . Fetched 2026-12-28. Gave: message encryption.
- Message encryption. https://learn.microsoft.com/en-us/purview/ome . Fetched 2026-12-28. Gave: message encryption.
- Revoke encrypted email. https://learn.microsoft.com/en-us/purview/revoke-ome-encrypted-mail . Fetched 2026-12-28. Gave: message encryption.

### Data loss prevention and retention: DLP policies
- DLP policy reference. https://learn.microsoft.com/en-us/purview/dlp-policy-reference . Fetched 2026-12-28. Gave: Adaptive Protection and file policies, DLP policy design and deployment, DLP rule and policy precedence.
- Create and deploy DLP policies. https://learn.microsoft.com/en-us/purview/dlp-create-deploy-policy . Fetched 2026-12-28. Gave: DLP policy design and deployment.
- Adaptive Protection in DLP. https://learn.microsoft.com/en-us/purview/dlp-adaptive-protection-learn . Fetched 2026-12-28. Gave: Adaptive Protection and file policies.
- Migrate file policies to Purview. https://learn.microsoft.com/en-us/defender-cloud-apps/migrate-file-policies-to-purview . Fetched 2026-12-28. Defender DLP file policy retirement for SharePoint and OneDrive on January 6, 2027 and non-Microsoft workloads on April 30, 2027.
- Governance actions. https://learn.microsoft.com/en-us/defender-cloud-apps/governance-actions . Fetched 2026-12-28. Gave: Adaptive Protection and file policies.

### Data loss prevention and retention: Endpoint DLP
- Device onboarding overview. https://learn.microsoft.com/en-us/purview/device-onboarding-overview . Fetched 2026-12-28. Gave: device requirements and onboarding.
- Learn about Endpoint DLP. https://learn.microsoft.com/en-us/purview/endpoint-dlp-learn-about . Fetched 2026-12-28. Gave: device requirements and onboarding, endpoint DLP settings.
- Configure endpoint DLP settings. https://learn.microsoft.com/en-us/purview/dlp-configure-endpoint-settings . Fetched 2026-12-28. Gave: endpoint DLP settings.
- Learn about just-in-time protection. https://learn.microsoft.com/en-us/purview/endpoint-dlp-learn-about-jit . Fetched 2026-12-28. Gave: just-in-time protection and monitoring.
- Get started with just-in-time protection. https://learn.microsoft.com/en-us/purview/endpoint-dlp-get-started-jit . Fetched 2026-12-28. Gave: just-in-time protection and monitoring.
- Purview extension for Chrome. https://learn.microsoft.com/en-us/purview/dlp-chrome-learn-about . Fetched 2026-12-28. Gave: just-in-time protection and monitoring.

### Data loss prevention and retention: retention
- Learn about retention. https://learn.microsoft.com/en-us/purview/retention . Fetched 2026-12-28. Gave: principles of retention and scopes, retention labels and label policies.
- Adaptive scopes. https://learn.microsoft.com/en-us/purview/purview-adaptive-scopes . Fetched 2026-12-28. Gave: principles of retention and scopes.
- Auto-apply retention labels. https://learn.microsoft.com/en-us/purview/apply-retention-labels-automatically . Fetched 2026-12-28. Gave: retention labels and label policies.
- Publish retention labels. https://learn.microsoft.com/en-us/purview/create-apply-retention-labels . Fetched 2026-12-28. Gave: retention labels and label policies.
- Disposition of content. https://learn.microsoft.com/en-us/purview/disposition . Fetched 2026-12-28. Gave: retention labels and label policies.
- Preservation Lock. https://learn.microsoft.com/en-us/purview/retention-preservation-lock . Fetched 2026-12-28. Gave: retention policies and recovering content.
- Limits for retention. https://learn.microsoft.com/en-us/purview/retention-limits . Fetched 2026-12-28. Gave: retention policies and recovering content.
- Create retention policies. https://learn.microsoft.com/en-us/purview/create-retention-policies . Fetched 2026-12-28. Gave: retention policies and recovering content.
- Retention for SharePoint and OneDrive. https://learn.microsoft.com/en-us/purview/retention-policies-sharepoint . Fetched 2026-12-28. Gave: retention policies and recovering content.
- Retention for Exchange. https://learn.microsoft.com/en-us/purview/retention-policies-exchange . Fetched 2026-12-28. Gave: retention policies and recovering content.

### Risks, alerts and activities: Insider Risk Management
- IRM permissions. https://learn.microsoft.com/en-us/purview/insider-risk-management-permissions . Fetched 2026-12-28. Gave: IRM roles, templates and connectors.
- IRM policy templates. https://learn.microsoft.com/en-us/purview/insider-risk-management-policy-templates . Fetched 2026-12-28. Gave: IRM roles, templates and connectors.
- Get started with IRM. https://learn.microsoft.com/en-us/purview/insider-risk-management-configure . Fetched 2026-12-28. Gave: IRM roles, templates and connectors.
- IRM policy timeframes. https://learn.microsoft.com/en-us/purview/insider-risk-management-settings-policy-timeframes . Fetched 2026-12-28. Gave: IRM settings and forensic evidence.
- IRM privacy settings. https://learn.microsoft.com/en-us/purview/insider-risk-management-settings-privacy . Fetched 2026-12-28. Gave: IRM settings and forensic evidence.
- IRM priority user groups. https://learn.microsoft.com/en-us/purview/insider-risk-management-settings-priority-user-groups . Fetched 2026-12-28. Gave: IRM settings and forensic evidence.
- IRM alert settings. https://learn.microsoft.com/en-us/purview/insider-risk-management-settings-alerts . Fetched 2026-12-28. Gave: IRM settings and forensic evidence.
- IRM forensic evidence. https://learn.microsoft.com/en-us/purview/insider-risk-management-forensic-evidence . Fetched 2026-12-28. Gave: IRM settings and forensic evidence.
- IRM forensic evidence. https://learn.microsoft.com/en-us/purview/insider-risk-management-forensic-evidence-configure . Fetched 2026-12-28. Gave: IRM settings and forensic evidence.
- IRM Adaptive Protection. https://learn.microsoft.com/en-us/purview/insider-risk-management-adaptive-protection . Fetched 2026-12-28. Gave: insider risk levels, alerts and cases.
- IRM cases. https://learn.microsoft.com/en-us/purview/insider-risk-management-cases . Fetched 2026-12-28. Gave: insider risk levels, alerts and cases.
- IRM notice templates. https://learn.microsoft.com/en-us/purview/insider-risk-management-notices . Fetched 2026-12-28. Gave: insider risk levels, alerts and cases.

### Risks, alerts and activities: audit, alerts and eDiscovery
- Audit log retention policies. https://learn.microsoft.com/en-us/purview/audit-log-retention-policies . Fetched 2026-12-28. Gave: Purview Audit and audit retention.
- Auditing solutions overview. https://learn.microsoft.com/en-us/purview/audit-solutions-overview . Fetched 2026-12-28. Gave: Purview Audit and audit retention.
- Search the audit log. https://learn.microsoft.com/en-us/purview/audit-search . Fetched 2026-12-28. Gave: Purview Audit and audit retention.
- Turn auditing on or off. https://learn.microsoft.com/en-us/purview/audit-log-enable-disable . Fetched 2026-12-28. Gave: Purview Audit and audit retention.
- Activity explorer. https://learn.microsoft.com/en-us/purview/data-classification-activity-explorer . Fetched 2026-12-28. Gave: Activity explorer and alert response.
- DLP alert investigation. https://learn.microsoft.com/en-us/purview/dlp-alert-investigation-learn . Fetched 2026-12-28. Gave: Activity explorer and alert response.
- DLP alerts dashboard. https://learn.microsoft.com/en-us/purview/dlp-alerts-dashboard-get-started . Fetched 2026-12-28. Gave: Activity explorer and alert response.
- DLP alerts in Defender XDR. https://learn.microsoft.com/en-us/defender-xdr/dlp-investigate-alerts-defender . Fetched 2026-12-28. Gave: Activity explorer and alert response.
- eDiscovery search queries. https://learn.microsoft.com/en-us/purview/edisc-search-query . Fetched 2026-12-28. Gave: eDiscovery search.
- eDiscovery permissions. https://learn.microsoft.com/en-us/purview/edisc-permissions . Fetched 2026-12-28. Gave: eDiscovery search.
- eDiscovery holds. https://learn.microsoft.com/en-us/purview/edisc-hold-create . Fetched 2026-12-28. Gave: eDiscovery search.

### Risks, alerts and activities: data used by AI services
- Purview for Microsoft 365 Copilot. https://learn.microsoft.com/en-us/purview/ai-m365-copilot . Fetched 2026-12-28. Gave: labels and DLP for Copilot and AI apps.
- DLP for the Copilot location. https://learn.microsoft.com/en-us/purview/dlp-microsoft365-copilot-location-learn-about . Fetched 2026-12-28. Gave: labels and DLP for Copilot and AI apps.
- DSPM for AI considerations. https://learn.microsoft.com/en-us/purview/dspm-for-ai-considerations . Fetched 2026-12-28. Gave: DSPM for AI prerequisites, roles and policies.
- Permissions for AI protections. https://learn.microsoft.com/en-us/purview/ai-microsoft-purview-permissions . Fetched 2026-12-28. Gave: DSPM for AI prerequisites, roles and policies.
- DSPM for AI. https://learn.microsoft.com/en-us/purview/dspm-for-ai . Fetched 2026-12-28. Gave: DSPM for AI prerequisites, roles and policies.

## Could not be confirmed, and what follows from it

- Number of questions: Microsoft does not publish it. No count is stated in the bank, the spec or the landing page.
- Subdomain weights: Microsoft gives only the three 30-35% skill areas. The split inside each area follows its count of skill bullets (see `blueprintComment` in `spec.json`).
- Defender for Cloud Apps file policies. The outline (as of October 28, 2026) still lists "Create file policies in Microsoft Defender for Cloud Apps by using a DLP policy", "Apply sensitivity labels by using Microsoft Defender for Cloud Apps" and "Respond to Defender for Cloud Apps file policy alerts", but the Defender for Cloud Apps pages reopened on 2026-12-28 say DLP file policies are being retired: SharePoint and OneDrive workloads on January 6, 2027 and non-Microsoft workloads on April 30, 2027, with migration to Microsoft Purview DLP and auto-labeling policies. The sheet therefore carries only a few facts on these skills (label integration limits, governance actions, and the migration rules that stay true after the retirement), all inside wider topics. The next run should recheck them after January 6, 2027 and drop any that no longer hold. No fact rests on a file policy alert workflow.
- The legacy eDiscovery articles (ediscovery-search-for-content, ediscovery-create-and-manage-cases, ediscovery-keyword-queries-and-search-conditions, ediscovery-overview) now say they apply only to Microsoft 365 operated by 21Vianet. They were read and not used; eDiscovery facts come from the current edisc-* pages.
- Licensing detail (which SKU unlocks which feature) is mostly left out because it changes; the few licence conditions kept are stated on the page cited.

## Left out

- Fees, exam delivery rules and other exam administration (format facts go in the landing page and FAQs only).
- Version and build numbers (anti-malware client versions, Office builds, KB numbers), and portal navigation paths, which change often.
- Communication Compliance, Compliance Manager, Microsoft Priva and Microsoft Purview Data Map beyond what a cited page says about the SC-401 skills: they are not in the SC-401 outline.
- Pages fetched and skimmed for context that gave no fact: Learn about Insider Risk Management, Plan for Insider Risk Management, Create and manage Insider Risk Management policies, policy indicators, browser signal detection, Learn about DLP, DLP policy design, Sensitivity labels in Office apps, retention settings, retention flowchart, usage rights, Rights Management, HR connector setup, Insider Risk Management activities, Protect Microsoft 365 with Defender for Cloud Apps, the Defender for Cloud Apps DLP tutorial and information protection policies, the DLP on-premises scanner, Message Encryption version comparison, Advanced Message Encryption, increase classifier accuracy, audit get started, eDiscovery overview pages, and Microsoft Purview for AI overview.

## December 28 edition review

The original question sources and their supporting product pages were reopened on 2026-12-28. The product documentation is continuously maintained and has no single effective date. Use the feature-specific conditions below.

- Microsoft exam retirement list. https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams . Fetched 2026-12-28. No replacement or end date listed for SC-401.
- Retired SC-400 outline. https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-400 . Fetched 2026-12-28. Alerts and audit already featured in this earlier exam.
- Release or scope check for Sensitive information types and classification. https://learn.microsoft.com/en-us/purview/whats-new . Fetched 2026-12-28. Checked for changes to the applicable rules.

### Product conditions checked on 2026-12-28

- Classification uses the classic Content Explorer permissions. Item names require content access. The OCR image count applies to Exchange attachments.
- The detailed deleting-labels section in Create and publish sensitivity labels distinguishes local documents from files processed by SharePoint or OneDrive. The local file keeps its metadata and encryption. An uploaded encrypted file without uploader View rights is a different case. For Advanced Message Encryption, revocation requires eligible link-based delivery.
- For Adaptive Protection the DLP reference also mentions unmanaged cloud apps. The feature-specific DLP and Insider Risk Management guides agree on Exchange Online, Teams and Devices. No item tests the disputed location. Quick setup creates a separate Devices policy. Just-in-time fallback concerns classification failure. An out-of-scope user can generate an audit event.
- The shortest deletion period resolves a tie only after scope and retention take precedence. Retention shares its tenant cap with other compliance policies. SharePoint library cleanup checks eligible items weekly. Audit retention depends on licenses and add-ons. Administrative units restrict forensic evidence permissions. eDiscovery managers can receive access to additional cases through membership.
- Preview features are identified in the questions. These include the Patient data misuse and Risky browser usage templates, Adaptive Protection for data lifecycle management, and Copilot controls for sensitive prompts and external email. Billing, roles, assessments and collection prerequisites labeled DSPM for AI (classic) are specific to that experience.
- [Current Microsoft Purview Data Security Posture Management](https://learn.microsoft.com/en-us/purview/data-security-posture-management-learn-about), fetched 2026-12-28. The unified experience is distinct from DSPM for AI (classic).

### Independent review on December 28, 2026

Rechecked the difference between item locations and names, scanner components, the device file extension condition, the permissions for the DLP alerts dashboard and the Entra setup steps for Fabric assessments. Rechecked limits and wait times against their product references.

```source-review
[
  {
    "kind": "exam",
    "topic": "SC-401 objectives, scoring and assessment window",
    "authority": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-401",
    "crossCheck": "https://learn.microsoft.com/en-us/credentials/certifications/exams/sc-401",
    "edition": "English skills measured from 2026-10-28",
    "checked": "2026-12-28",
    "effective": "2026-10-28",
    "outcome": "confirmed",
    "finding": "The study guide sets three skill areas and the scaled passing score of 700. The credential page confirms the 100-minute assessment. Practice uses raw scores and single answers."
  },
  {
    "kind": "product",
    "topic": "Sensitive information types and classification",
    "authority": "https://learn.microsoft.com/en-us/purview/sit-limits",
    "crossCheck": "https://learn.microsoft.com/en-us/purview/whats-new",
    "edition": "Microsoft Purview documentation, December 2026",
    "checked": "2026-12-28",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Limits depend on the classifier and matching method."
  },
  {
    "kind": "product",
    "topic": "Sensitivity labels and protection",
    "authority": "https://learn.microsoft.com/en-us/purview/create-sensitivity-labels",
    "crossCheck": "https://learn.microsoft.com/en-us/purview/whats-new",
    "edition": "Microsoft Purview documentation, December 2026",
    "checked": "2026-12-28",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The effects of deleting a label depend on the location of a protected file and whether the service processes labels."
  },
  {
    "kind": "product",
    "topic": "Client protection and scanner deployment",
    "authority": "https://learn.microsoft.com/en-us/purview/information-protection-client",
    "crossCheck": "https://learn.microsoft.com/en-us/purview/whats-new",
    "edition": "Microsoft Purview documentation, December 2026",
    "checked": "2026-12-28",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The supported Purview client and scanner have distinct deployment and authentication requirements."
  },
  {
    "kind": "product",
    "topic": "Loss prevention and device controls",
    "authority": "https://learn.microsoft.com/en-us/purview/dlp-policy-reference",
    "crossCheck": "https://learn.microsoft.com/en-us/purview/whats-new",
    "edition": "Microsoft Purview documentation, December 2026",
    "checked": "2026-12-28",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Different locations support different enforcement actions. The deployment mode affects what users see."
  },
  {
    "kind": "product",
    "topic": "Retention and disposition",
    "authority": "https://learn.microsoft.com/en-us/purview/retention",
    "crossCheck": "https://learn.microsoft.com/en-us/purview/whats-new",
    "edition": "Microsoft Purview documentation, December 2026",
    "checked": "2026-12-28",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Scope and explicit labels matter before comparing deletion periods. Retention takes priority over deletion."
  },
  {
    "kind": "product",
    "topic": "Insider risks and role assignments",
    "authority": "https://learn.microsoft.com/en-us/purview/insider-risk-management-permissions",
    "crossCheck": "https://learn.microsoft.com/en-us/purview/whats-new",
    "edition": "Microsoft Purview documentation, December 2026",
    "checked": "2026-12-28",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Alerts, content and cases require specific roles. Administrative unit scope can narrow access."
  },
  {
    "kind": "product",
    "topic": "Audit and investigation",
    "authority": "https://learn.microsoft.com/en-us/purview/audit-log-retention-policies",
    "crossCheck": "https://learn.microsoft.com/en-us/purview/whats-new",
    "edition": "Microsoft Purview documentation, December 2026",
    "checked": "2026-12-28",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Audit retention depends on licensing and policy priority. Audit permissions do not imply case membership."
  },
  {
    "kind": "product",
    "topic": "Data protection for AI services",
    "authority": "https://learn.microsoft.com/en-us/purview/ai-m365-copilot",
    "crossCheck": "https://learn.microsoft.com/en-us/purview/whats-new",
    "edition": "Microsoft Purview documentation, December 2026",
    "checked": "2026-12-28",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Copilot can work with information the user can access. Product-specific policies and permissions determine monitoring and protection."
  }
]
```
