# GitHub Advanced Security GH-500

All questions are original. Tigertest is independent of GitHub and Microsoft. Neither company endorses this practice test.

## Exam and edition

Checked 2026-12-31 for the 2027 worldwide English practice edition. GitHub lists the credential and Microsoft Learn offers English scheduling through Pearson VUE. The exam and credential retirement lists name neither GH-500 nor GitHub Advanced Security for the next 12 months. These lists can change.

The study guide identifies July 2026 as the effective month for substantial revisions to the skills and groupings. It gives no day. The certification page displays an earlier update date, but its six domains and ranges match the guide. The guide's December 31 update stamp leaves July as the stated skills date. The owner directory, linked guide, change log, exam listing and retirement checks revealed no later English objective set, correction affecting the plan or announced replacement. Use the dated English outline for this practice edition.

The exam targets candidates with GitHub Advanced Security, CI/CD and secure development experience. Microsoft lists a proctored 100-minute assessment with possible interactive tasks and a minimum scaled score of 700 on a scale of 1 to 1,000. The question count can change. GitHub exams do not provide in-exam access to Microsoft Learn. The four 50-question single-answer forms are a practice format. Show the raw count correct and leave the percentage threshold unset because Microsoft does not define a raw passing percentage.

| Area in guide order | Guide lines | Weight | Per form | Four forms |
| --- | --- | --- | --- | --- |
| ECO, security features and access | 68-93 | 15-20% | 9 | 36 |
| SEC, Secret Protection | 94-114 | 15-20% | 9 | 36 |
| DEP, supply chain security | 115-134 | 15-20% | 9 | 36 |
| COD, Code Security | 135-150 | 10-15% | 7 | 28 |
| OPS, security operations | 151-169 | 15-20% | 9 | 36 |
| ADM, security administration | 170-191 | 10-15% | 7 | 28 |

The six ranges allow 18% in each larger domain and 14% in each smaller one. Each practice form samples 50 topics with different decisions. The target is 40 cases per form. Check for at least 30 decisions involving two or more relevant constraints on each completed form. The five training sets combine Code Security and administration for a single set on configuration and ownership.

## Product scope and change decisions

Use GitHub.com as the baseline, with licenses, roles and Enterprise Cloud conditions specified where material. Assume an active repository with the relevant features enabled unless the case concerns eligibility or enablement. Use the configuration REST reference for API version 2026-03-10, the latest listed version. Unversioned requests fall back to the older 2022-11-28 API. The remaining GitHub Docs pages describe continuously updated services. Unless an edition gives a start date, the checks below apply to the service as documented on the review date. The change notices supplement the GitHub Docs references.

- Use published security settings, policies, existing alert records, reporting, mitigation and remediation. Keep general Git, Actions workflow authoring and Copilot prompting outside this bank. CodeQL topics concern service administration, coverage and interpreting existing results. Omit query construction, operational vulnerability discovery, attack techniques, ways to evade controls and live system exercises.
- In August GitHub added a shared configuration option to CodeQL default setup. September brought enterprise enforcement choices. The October 1 activity change governs the GitHub.com weekly schedule. Validation alone does not start it. Preserve the separate treatment of inactive repositories. The October 15 autofix release does not remove documented limits on validation.
- The October 16 enterprise license policy release covers Enterprise Cloud, including data residency. Keep that policy distinct from license checks in the dependency review action. Exclude the Copilot review license preview.
- The October 28 release replaced the October 23 public monitoring preview notice. It confirms the verified-domain restriction for data residency. The December 22 addition of generic results to public monitoring does not expand the separate workflow log feature released December 8.
- Use the November 16 one-year expiration for GitHub.com Dependabot dismissal requests. The new interval differs from delegated push reviews. Omit timing on deployed Server versions. The November 20 custom advisory permissions govern eligible organizations. Exclude preview grants of repository permissions through custom organization roles.
- The March 3 assignment release mentions organization and enterprise lists. The Dependabot alert reference limits assignment visibility to the repository. Omit that disputed detail. Inactive repository alert archiving announced December 8 is distinct from alert dismissal or repair.
- From February 1, 2027, Dependabot updates using Docker on self-hosted runners require Docker Engine 23.0.0 or higher. Recheck on that date. No planned item relies on the runner version. Exclude preview secret campaigns, the SARIF completion webhook preview, changing detector lists and preview-only criteria.

## Decisions after source review

Use repository push protection before receipt, a required dependency review workflow across repositories and the severity selected in a code scanning rule as separate controls. For inventory, distinguish SPDX from the way the file is delivered. Context matters for a newly reviewed advisory on unchanged dependencies and for the limited rights to manage confidential comments. Workflow log coverage applies to eligible Enterprise Cloud accounts with Secret Protection or a combined license and the relevant policy and repository setting. Enterprise Cloud license policy uses Code Security. A GitHub.com default setup schedule requires qualifying activity under that setup. The enterprise owner's creator role and repository rights matter for custom pattern trials.

## Rights and method

Use only the public exam identity, timing, score, skills coverage and weighting facts for alignment. Microsoft Learn restricts reuse of site content and the candidate agreement protects the confidentiality of exam material. Do not reproduce training materials, guide text, practice assessments, sandbox content, recalled items, exam tasks, answers or brand artwork. Use the names only to identify the exam and technologies. No license to brand assets is claimed.

The GitHub Docs references below credit GitHub, Inc. and the GitHub Docs contributors. GitHub Docs copyright 2026 GitHub, Inc. The documentation is available under Creative Commons Attribution 4.0 International, linked below with the repository's license and warranty disclaimer. We condensed the product behavior into independent factual statements and use original scenarios. No documentation code, artwork or examples are reused.

Source tags in facts.py identify the entries below. Locators use one-based lines in the normalized text captures from the review date, including page navigation. Additional tags after a plus sign refer to other supporting ranges checked on the same date. The heading in each locator identifies the corresponding section on the live page.

## Exam owner and delivery

- GUIDE [Study guide for Exam GH-500, GitHub Advanced Security](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-500), fetched 2026-12-31. English skills outline, audience, passing score and July 2026 change log.
- EXAM [GitHub Advanced Security certification](https://learn.microsoft.com/en-us/credentials/certifications/github-advanced-security/), fetched 2026-12-31. Credential level, duration, delivery, domain ranges, English availability and scheduling.
- EXAMS [Exam and assessment lab retirement](https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams), fetched 2026-12-31. Scheduled and recent exam retirements.
- CREDS [Credential retirement](https://learn.microsoft.com/en-us/credentials/support/credential-retirement), fetched 2026-12-31. Scheduled and recent certification retirements.
- CERT [About GitHub Certifications](https://docs.github.com/en/get-started/showcase-your-expertise-with-github-certifications/about-github-certifications), fetched 2026-12-31. GitHub's directory distinguishes this credential from Foundations, Actions, Administration and Copilot.
- REGISTER [Registering for a GitHub Certifications exam](https://docs.github.com/en/get-started/showcase-your-expertise-with-github-certifications/registering-for-a-github-certifications-exam), fetched 2026-12-31. GitHub registration, test center and online proctoring.
- SCORING [Exam scoring and score reports](https://learn.microsoft.com/en-us/credentials/certifications/exam-scoring-reports), fetched 2026-12-31. The technical exam scale and the distinction between scaled scores and percentages.
- DURATION [Exam duration and exam experience](https://learn.microsoft.com/en-us/credentials/support/exam-duration-exam-experience), fetched 2026-12-31. Variable question counts and the exclusion of GitHub exams from in-exam Learn access.

## Product changes reviewed

- CHANGES [GitHub Changelog, Security](https://blog.github.com/changelog/?label=security), fetched 2026-12-31. Security changelog index for changes to alert coverage and integrations.
- RUNNERCHANGE [Dependabot self-hosted runners will require Docker 23+](https://blog.github.com/changelog/2026-12-08-dependabot-will-require-docker-v23-or-higher-ga/), fetched 2026-12-31. February 1, 2027 change for Dependabot self-hosted runners using Docker. Excluded from the item pool.
- RUNNER [Dependabot on GitHub Actions](https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-on-actions), fetched 2026-12-31. Current requirements for that runner type. No future version assumed.
- PAUSE [Dependabot alerts now pause on inactive repositories](https://blog.github.com/changelog/2026-12-08-dependabot-alerts-on-inactive-repos-on-github-com-move-to-cold-storage-ga/), fetched 2026-12-31. Inactive repository alert archiving. Assume active repositories when testing ordinary Dependabot behavior.
- APPROVAL [Dependabot alert dismissal requests now last one year](https://blog.github.com/changelog/2026-11-16-dependabot-alert-dismissal-requests-now-last-one-year/), fetched 2026-12-31. Revised GitHub.com dismissal review period and separate Enterprise Server timing.
- ASSIGNCHANGE [Dependabot alert assignees are now generally available](https://blog.github.com/changelog/2026-03-03-dependabot-alert-assignees-are-now-generally-available/), fetched 2026-12-31. Assignment release notice. Omit the disputed visibility detail.
- LICENSECHANGE [Open source license compliance generally available](https://blog.github.com/changelog/2026-10-16-open-source-license-compliance-generally-available/), fetched 2026-12-31. Enterprise Cloud license policy availability and separate enterprise reviewer role.
- CONFIGCHANGE [Enforce GitHub Advanced Security configurations](https://blog.github.com/changelog/2026-09-15-enforce-github-advanced-security-configurations/), fetched 2026-12-31. Enterprise enforcement options.
- ROLESCHANGE [Security advisory permissions are now generally available](https://blog.github.com/changelog/2026-11-20-security-advisory-permissions-are-now-generally-available/), fetched 2026-12-31. Custom advisory permission release and limits on confidential access and merging.
- PUBLICCHANGE [Public monitoring adds triage, validity, API, and webhooks](https://blog.github.com/changelog/2026-10-23-public-monitoring-adds-triage-validity-api-and-webhooks/), fetched 2026-12-31. October 23 preview wording, superseded by the October 28 release.
- PUBLICGA [Public monitoring for enterprises generally available](https://blog.github.com/changelog/2026-10-28-public-monitoring-for-enterprises-generally-available/), fetched 2026-12-31. Public monitoring release and the data residency limitation.
- PUBLICDELTA [Public monitoring adds alerts for generic patterns](https://blog.github.com/changelog/2026-12-22-public-monitoring-adds-alerts-for-generic-patterns/), fetched 2026-12-31. Additional public monitoring alerts in December. No fixed provider inventory.
- LOGCHANGE [Secret scanning for GitHub Actions workflow logs is generally available](https://blog.github.com/changelog/2026-12-08-secret-scanning-alerts-for-github-actions-workflow-logs/), fetched 2026-12-31. Enterprise Cloud workflow log release, coverage and policy.
- SETUPCHANGE [Customize code scanning default setup at scale](https://blog.github.com/changelog/2026-08-04-customize-code-scanning-default-setup-at-scale/), fetched 2026-12-31. Default setup support for a shared configuration file.
- CODECHANGE [Scheduled code scanning skips inactive repositories](https://blog.github.com/changelog/2026-10-01-scheduled-code-scanning-skips-inactive-repositories/), fetched 2026-12-31. Weekly default setup requires qualifying activity. Server rollout differs.
- FIXCHANGE [Agentic autofix for code scanning alerts general availability](https://blog.github.com/changelog/2026-10-15-agentic-autofix-for-code-scanning-alerts-general-availability/), fetched 2026-12-31. Agentic autofix release and validation workflow.
- SARIFCHANGE [Code scanning webhook for completed SARIF uploads](https://blog.github.com/changelog/2026-12-21-new-webhook-event-for-sarif-processing-completion/), fetched 2026-12-31. Preview status of the processing completion webhook. Excluded.

## Rights and attribution

- AGREEMENT [Microsoft Certification Exam Candidate Agreement](https://learn.microsoft.com/en-us/credentials/support/certification-exam-candidate-agreement), fetched 2026-12-31. Confidentiality, exam integrity and unauthorized material.
- MSRIGHTS [Terms of Use](https://learn.microsoft.com/en-us/legal/termsofuse), fetched 2026-12-31. Restrictions on reuse of Microsoft Learn materials.
- MSMARKS [Microsoft Trademark and Brand Guidelines](https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks), fetched 2026-12-31. Accurate references and limits on logo use and endorsement.
- GHTERMS [GitHub Terms of Service](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service), fetched 2026-12-31. GitHub's terms refer to its trademark guidance.
- GHPOLICY [GitHub Trademark Policy](https://docs.github.com/en/site-policy/content-removal-policies/github-trademark-policy), fetched 2026-12-31. Misleading brand and affiliation claims.
- MARKS [GitHub Brand Toolkit, Logo](https://brand.github.com/foundations/logo), fetched 2026-12-31. Limits on brand artwork and marks.
- GLICENSE [GitHub Docs README, License](https://raw.githubusercontent.com/github/docs/main/README.md), fetched 2026-12-31. GitHub Docs distinguishes documentation licensing from code licensing.
- LICENSE [GitHub Docs license, Attribution 4.0 International](https://raw.githubusercontent.com/github/docs/main/LICENSE), fetched 2026-12-31. Documentation license, attribution and change notices.
- CCBY [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/), fetched 2026-12-31. Creative Commons Attribution 4.0 terms and license link.

## Product scope, roles and reporting

- FEATURES [GitHub security features](https://docs.github.com/en/code-security/getting-started/github-security-features), fetched 2026-12-31. Plan boundaries for Dependabot presets, Secret Protection and delegated push exceptions.
- SUITES [About GitHub Advanced Security](https://docs.github.com/en/get-started/learning-about-github/about-github-advanced-security), fetched 2026-12-31. Purchasing requirements and the contents of Code Security.
- CLOUD [About GitHub Advanced Security (Enterprise Cloud)](https://docs.github.com/en/enterprise-cloud@latest/get-started/learning-about-github/about-github-advanced-security), fetched 2026-12-31. The combined license in Enterprise Cloud.
- REPO [Managing security and analysis settings for your repository](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/managing-security-and-analysis-settings-for-your-repository), fetched 2026-12-31. Repository state following a change in security product availability.
- MANAGERS [Managing security managers in your organization](https://docs.github.com/en/organizations/managing-peoples-access-to-your-organization-with-roles/managing-security-managers-in-your-organization), fetched 2026-12-31. Assignment and scope of the security manager role.
- OVERVIEW [Security overview](https://docs.github.com/en/code-security/concepts/security-at-scale/security-overview), fetched 2026-12-31. Assessments and the distinction between historical alerts and current repository filters.
- PERMS [Security overview permissions](https://docs.github.com/en/code-security/reference/permissions/security-overview), fetched 2026-12-31. Dashboard, risk, assessment and coverage visibility by role.
- METRICS [Security overview dashboard metrics](https://docs.github.com/en/code-security/reference/security-at-scale/overview-dashboard-metrics), fetched 2026-12-31. Definition, date basis and populations of dashboard metrics.
- AUDIT [Auditing security alerts](https://docs.github.com/en/code-security/concepts/security-at-scale/audit-security-alerts), fetched 2026-12-31. Timelines, audit log, webhook events and status lookups.
- PILOT [Best practices for selecting pilot repositories](https://docs.github.com/en/code-security/concepts/security-at-scale/select-pilot-repositories), fetched 2026-12-31. Repository selection for a phased Secret Protection rollout.

## Secret Protection

- ENABLE [Enabling secret scanning for your repository](https://docs.github.com/en/code-security/how-tos/secure-your-secrets/detect-secret-leaks/enable-secret-scanning), fetched 2026-12-31. Organization settings and repository alerts.
- SCANNING [Secret scanning](https://docs.github.com/en/code-security/concepts/secret-security/secret-scanning), fetched 2026-12-31. History, branches and coverage outside source files.
- PUBLICVIEW [Public monitoring for secret scanning](https://docs.github.com/en/code-security/concepts/secret-security/public-monitoring), fetched 2026-12-31. Enterprise attribution, data residency and billing prerequisites.
- WORKFLOWLOGS [Secret scanning (Enterprise Cloud)](https://docs.github.com/en/enterprise-cloud@latest/code-security/concepts/secret-security/secret-scanning), fetched 2026-12-31. Workflow log policy, timing, supported alert types and location records.
- RECIPIENTS [Monitoring alerts from secret scanning](https://docs.github.com/en/code-security/how-tos/manage-security-alerts/manage-secret-scanning-alerts/monitoring-alerts), fetched 2026-12-31. Email and completion notices for incremental and historical scans.
- ALERTS [About secret scanning alerts](https://docs.github.com/en/code-security/concepts/secret-security/about-alerts), fetched 2026-12-31. Repository types, partner notifications, user alerts and generic classifications.
- EVALUATE [Evaluating alerts from secret scanning](https://docs.github.com/en/code-security/tutorials/remediate-leaked-secrets/evaluating-alerts), fetched 2026-12-31. Alert labels, permissions and interpretation of validity status.
- VALIDITY [Validity checks](https://docs.github.com/en/code-security/concepts/secret-security/validity-checks), fetched 2026-12-31. Periodic validation and communication with providers.
- RESOLVE [Resolving alerts from secret scanning](https://docs.github.com/en/code-security/how-tos/manage-security-alerts/manage-secret-scanning-alerts/resolving-alerts), fetched 2026-12-31. Closing a secret alert and preserving review comments.
- REMEDIATE [Remediating a leaked secret in your repository](https://docs.github.com/en/code-security/tutorials/remediate-leaked-secrets/remediating-a-leaked-secret), fetched 2026-12-31. Revocation, service continuity and GitHub token handling.
- PUSH [Push protection](https://docs.github.com/en/code-security/concepts/secret-security/push-protection), fetched 2026-12-31. Account protection, repository protection and recorded dispositions.
- REQUESTS [Bypass requests for push protection](https://docs.github.com/en/code-security/concepts/secret-security/bypass-requests), fetched 2026-12-31. Disclosure to reviewers and request expiration.
- APPROVE [Reviewing requests to bypass push protection](https://docs.github.com/en/code-security/how-tos/secure-your-secrets/manage-bypass-requests/review-bypass-requests), fetched 2026-12-31. Reviewer comments and tracking accepted exceptions.
- DEFINITIONS [Defining custom patterns for secret scanning](https://docs.github.com/en/code-security/how-tos/secure-your-secrets/customize-leak-detection/define-custom-patterns), fetched 2026-12-31. Role and testing requirements before publishing a custom pattern.
- MANAGE [Managing custom patterns](https://docs.github.com/en/code-security/how-tos/secure-your-secrets/customize-leak-detection/manage-custom-patterns), fetched 2026-12-31. Ownership, protection scope and effects of editing or removing a pattern.
- EXCLUDE [Excluding folders and files from secret scanning](https://docs.github.com/en/code-security/how-tos/secure-your-secrets/customize-leak-detection/exclude-folders-and-files), fetched 2026-12-31. Changes in alert records and limits on configuration files.

## Supply chain security

- GRAPHDATA [How the dependency graph recognizes dependencies](https://docs.github.com/en/code-security/concepts/supply-chain-security/dependency-graph-data), fetched 2026-12-31. Dependency sources, coverage, reconciliation and submission.
- SBOM [Exporting a software bill of materials for your repository](https://docs.github.com/en/code-security/how-tos/secure-your-supply-chain/establish-provenance-and-integrity/export-dependencies-as-sbom), fetched 2026-12-31. Inventory scope, SPDX, workflow artifacts and asynchronous export.
- REVIEW [Dependency review](https://docs.github.com/en/code-security/concepts/supply-chain-security/dependency-review), fetched 2026-12-31. Eligibility, dependency comparison, build timing and merge checks.
- ACTION [Configuring the dependency review action](https://docs.github.com/en/code-security/how-tos/secure-your-supply-chain/manage-your-dependency-security/configure-dependency-review-action), fetched 2026-12-31. Dependency review policy settings for scopes, licenses and exceptions.
- LICENSEPOLICY [About open source license compliance](https://docs.github.com/en/code-security/concepts/supply-chain-security/open-source-license-compliance), fetched 2026-12-31. Enterprise license rules, commit snapshots and exception governance.
- DATABASE [GitHub Advisory database](https://docs.github.com/en/code-security/concepts/vulnerability-reporting-and-management/github-advisory-database), fetched 2026-12-31. Advisory review, data exchange, risk estimates and correction rights.
- DEPALERTS [Dependabot alerts](https://docs.github.com/en/code-security/concepts/supply-chain-security/dependabot-alerts), fetched 2026-12-31. Alert triggers, required licensing, assignment, notifications and integrations.
- DEPVIEW [Viewing and updating Dependabot alerts](https://docs.github.com/en/code-security/how-tos/manage-security-alerts/manage-dependabot-alerts/view-dependabot-alerts), fetched 2026-12-31. Prioritization and the effect of dismissal or remediation on alert state.
- TRIAGE [Dependabot auto-triage rules](https://docs.github.com/en/code-security/concepts/supply-chain-security/dependabot-auto-triage-rules), fetched 2026-12-31. Scope of preset rules and reopening after risk changes.
- CUSTOMTRIAGE [Customizing auto-triage rules to prioritize Dependabot alerts](https://docs.github.com/en/code-security/how-tos/secure-your-supply-chain/manage-your-dependency-security/auto-triage-dependabot-alerts), fetched 2026-12-31. Filters, enforcement, rule precedence and application to the backlog.
- SECURITY [Dependabot security updates](https://docs.github.com/en/code-security/concepts/supply-chain-security/dependabot-security-updates), fetched 2026-12-31. Security update eligibility, version selection and grouped updates.
- OPTIONS [Dependabot options reference](https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference), fetched 2026-12-31. Group precedence, branch targeting and separate update limits.
- NOTIFY [Configuring notifications for Dependabot alerts](https://docs.github.com/en/code-security/how-tos/secure-your-supply-chain/manage-your-dependency-security/configure-dependabot-notifications), fetched 2026-12-31. Notification grouping and email headers.

## Code Security

- SETUP [About setup types for code scanning](https://docs.github.com/en/code-security/concepts/code-scanning/setup-types), fetched 2026-12-31. Activity requirements, configuration options and setup responsibilities.
- SARIF [About SARIF files for code scanning](https://docs.github.com/en/code-security/concepts/code-scanning/sarif-files), fetched 2026-12-31. Result format, supported version and alert presentation.
- CODEALERTS [Code scanning alerts](https://docs.github.com/en/code-security/concepts/code-scanning/code-scanning-alerts), fetched 2026-12-31. Classification, severity, alert grouping and pull request display.
- TOOLSTATUS [About the tool status page](https://docs.github.com/en/code-security/concepts/code-scanning/tool-status-page), fetched 2026-12-31. Reporting scope, inventory, error messages, CSV evidence and coverage.
- MERGE [Code scanning merge protection](https://docs.github.com/en/code-security/concepts/code-scanning/merge-protection), fetched 2026-12-31. Blocking conditions, scope and limitations of merge protection.
- PRCODE [Code scanning on pull requests](https://docs.github.com/en/code-security/concepts/code-scanning/code-scanning-on-pull-requests), fetched 2026-12-31. Inclusion rules for CodeQL pull request metrics.
- RESOLVECODE [Resolving code scanning alerts](https://docs.github.com/en/code-security/how-tos/manage-security-alerts/manage-code-scanning-alerts/resolve-alerts), fetched 2026-12-31. Suggested fixes, branch states, dismissal and stale configuration handling.
- AUTOFIX [About autofix for code scanning](https://docs.github.com/en/code-security/concepts/code-scanning/autofix-for-code-scanning), fetched 2026-12-31. Fix proposals, validation limits and administrative controls.

## Advisory and remediation workflows

- ADVISORY [Repository security advisories](https://docs.github.com/en/code-security/concepts/vulnerability-reporting-and-management/repository-security-advisories), fetched 2026-12-31. Identifier assignment, publication, accepted credits and fork restrictions.
- ADVPERMISSIONS [Repository security advisories](https://docs.github.com/en/code-security/reference/permissions/repository-security-advisory), fetched 2026-12-31. Reporter rights and the relationship between global and repository records.
- CLOUDADV [Repository security advisories (Enterprise Cloud)](https://docs.github.com/en/enterprise-cloud@latest/code-security/reference/permissions/repository-security-advisory), fetched 2026-12-31. Custom repository role grants, limits and continuing collaboration.
- PUBLISH [Publishing a repository security advisory](https://docs.github.com/en/code-security/how-tos/report-and-fix-vulnerabilities/fix-reported-vulnerabilities/publish-repository-advisory), fetched 2026-12-31. Publication prerequisites and temporary fork lifecycle.
- REPORTS [Managing privately reported security vulnerabilities](https://docs.github.com/en/code-security/how-tos/report-and-fix-vulnerabilities/fix-reported-vulnerabilities/manage-vulnerability-reports), fetched 2026-12-31. Private report triage and visibility of confidential discussions.
- CAMPAIGNS [About security campaigns](https://docs.github.com/en/code-security/concepts/security-at-scale/about-security-campaigns), fetched 2026-12-31. Code campaign ownership and the separate preview status of secret campaigns.
- START [Creating and managing security campaigns](https://docs.github.com/en/code-security/how-tos/manage-security-alerts/remediate-alerts-at-scale/creating-managing-security-campaigns), fetched 2026-12-31. Code campaign targeting, roles, notification, capacity and tracking.
- FIXCAMPAIGN [Fixing alerts in a security campaign](https://docs.github.com/en/code-security/how-tos/manage-security-alerts/remediate-alerts-at-scale/fixing-alerts-in-security-campaign), fetched 2026-12-31. Collaborative resolution and assignment of multiple alerts.
- TRACK [Tracking security campaigns](https://docs.github.com/en/code-security/how-tos/manage-security-alerts/remediate-alerts-at-scale/tracking-security-campaigns), fetched 2026-12-31. Campaign progress states and closed totals.
- DISMISS [Delegated alert dismissal](https://docs.github.com/en/code-security/concepts/security-at-scale/delegated-alert-dismissal), fetched 2026-12-31. Approval responsibilities and the preview caveat for custom organization role grants.
- DISMISSDEP [Enabling delegated alert dismissal for Dependabot](https://docs.github.com/en/code-security/how-tos/manage-security-alerts/manage-dependabot-alerts/enable-delegated-alert-dismissal), fetched 2026-12-31. GitHub.com review expiration and the organization policy mechanism.
- REVIEWDISMISS [Reviewing alert dismissal requests](https://docs.github.com/en/code-security/how-tos/manage-security-alerts/remediate-alerts-at-scale/review-alert-dismissal-requests), fetched 2026-12-31. Authority to review requests in the enterprise view.

## Organization and enterprise administration

- ROLLOUT [Enabling security features at scale](https://docs.github.com/en/code-security/concepts/security-at-scale/organization-security), fetched 2026-12-31. Global settings and repository configuration scope.
- CREATE [Creating a custom security configuration](https://docs.github.com/en/code-security/how-tos/secure-at-scale/configure-organization-security/establish-complete-coverage/create-custom-configuration), fetched 2026-12-31. Default configuration, unset values and treatment of existing advanced setup.
- APPLY [Applying a custom security configuration](https://docs.github.com/en/code-security/how-tos/secure-at-scale/configure-organization-security/establish-complete-coverage/apply-custom-configuration), fetched 2026-12-31. Application to archived repositories.
- DETACH [Detaching repositories from their security configurations](https://docs.github.com/en/code-security/how-tos/secure-at-scale/configure-organization-security/manage-your-coverage/detach-security-configuration), fetched 2026-12-31. Reassignment and the effect of detaching a configuration.
- API [REST API, code security configurations](https://docs.github.com/en/rest/code-security/configurations), fetched 2026-12-31. REST attachment scope, permission and license limits, default precedence and responses.
- APIVER [API Versions](https://docs.github.com/en/rest/about-the-rest-api/api-versions), fetched 2026-12-31. Version register and published support horizon.
- APIBREAK [Breaking changes](https://docs.github.com/en/rest/about-the-rest-api/breaking-changes), fetched 2026-12-31. Changes in the March 2026 version and separate Dependabot secret changes.
- ENT [Creating a custom security configuration for your enterprise (Enterprise Cloud)](https://docs.github.com/en/enterprise-cloud@latest/code-security/how-tos/secure-at-scale/configure-enterprise-security/establish-complete-coverage/create-custom-configuration), fetched 2026-12-31. Enterprise Cloud enforcement choices.
- ENFORCEMENT [Security configuration enforcement](https://docs.github.com/en/code-security/reference/security-at-scale/configuration-enforcement), fetched 2026-12-31. Exceptions to enforcement and verification of REST changes.
- STATUSES [Security configuration statuses](https://docs.github.com/en/code-security/reference/security-at-scale/configuration-statuses), fetched 2026-12-31. Status meanings, filters and audit records.
- PAID [Managing your paid use of Advanced Security](https://docs.github.com/en/code-security/how-tos/secure-at-scale/configure-organization-security/manage-usage-and-access/managing-your-github-advanced-security-license-usage), fetched 2026-12-31. Interactions between dismissal controls and paid products.
- SCALE [Configuring default setup for code scanning at scale](https://docs.github.com/en/code-security/how-tos/secure-at-scale/configure-organization-security/configure-specific-tools/code-scanning-at-scale), fetched 2026-12-31. Requirements for bulk setup and shared configuration.
- GLOBAL [Configuring global security settings for your organization](https://docs.github.com/en/code-security/how-tos/secure-at-scale/configure-organization-security/establish-complete-coverage/configure-global-settings), fetched 2026-12-31. Inactive repositories, default suite recommendations and Dependabot runner or registry boundaries.

## Edition checks

```source-review
[
  {
    "kind": "exam",
    "topic": "GH-500 English scope and format",
    "authority": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-500",
    "crossCheck": "https://learn.microsoft.com/en-us/credentials/certifications/github-advanced-security/",
    "edition": "July 2026 English skills outline",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The guide specifies July without a day. The live exam page confirms all six ranges, intermediate audience, 100 minutes, proctoring and possible interactive tasks. Its earlier page date does not announce a different outline."
  },
  {
    "kind": "exam",
    "topic": "Worldwide availability and registration",
    "authority": "https://docs.github.com/en/get-started/showcase-your-expertise-with-github-certifications/about-github-certifications",
    "crossCheck": "https://docs.github.com/en/get-started/showcase-your-expertise-with-github-certifications/registering-for-a-github-certifications-exam",
    "edition": "Current GitHub Certifications directory",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "GitHub lists Advanced Security separately and explains Pearson VUE registration. Microsoft offers an English booking route. Neither directory fixes a transition date."
  },
  {
    "kind": "exam",
    "topic": "Exam and credential retirement",
    "authority": "https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams",
    "crossCheck": "https://learn.microsoft.com/en-us/credentials/support/credential-retirement",
    "edition": "Published 12-month retirement calendars",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Neither current calendar names GH-500 or GitHub Advanced Security. Both schedules can change."
  },
  {
    "kind": "exam",
    "topic": "Scoring and practice length",
    "authority": "https://learn.microsoft.com/en-us/credentials/certifications/exam-scoring-reports",
    "crossCheck": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-500",
    "edition": "Current Microsoft technical exam scale",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The guide and current scoring page specify 700. Scores are scaled from 1 to 1,000. The duration guidance allows the question count to vary, so the practice count has no official equivalent."
  },
  {
    "kind": "guidance",
    "topic": "Exam integrity and permitted use",
    "authority": "https://learn.microsoft.com/en-us/credentials/support/certification-exam-candidate-agreement",
    "crossCheck": "https://learn.microsoft.com/en-us/legal/termsofuse",
    "edition": "Public candidate agreement and Microsoft Learn terms",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current candidate agreement and site terms limit the reuse of exam and training content. Only the public identity, skills scope, date and format facts inform the plan. No assessment material is used."
  },
  {
    "kind": "guidance",
    "topic": "GitHub Docs content license",
    "authority": "https://raw.githubusercontent.com/github/docs/main/README.md",
    "crossCheck": "https://raw.githubusercontent.com/github/docs/main/LICENSE",
    "edition": "GitHub Docs repository license, CC BY 4.0",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current repository distinguishes text from software. The linked license supplies attribution, change notice and disclaimer conditions."
  },
  {
    "kind": "product",
    "topic": "Suite availability by plan and ownership",
    "authority": "https://docs.github.com/en/get-started/learning-about-github/about-github-advanced-security",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/get-started/learning-about-github/about-github-advanced-security",
    "edition": "GitHub.com and Enterprise Cloud",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current product descriptions distinguish the two separate purchases and the existing combined license on Enterprise Cloud. Preserve ownership and plan conditions."
  },
  {
    "kind": "product",
    "topic": "Security administration and overview access",
    "authority": "https://docs.github.com/en/code-security/reference/permissions/security-overview",
    "crossCheck": "https://docs.github.com/en/organizations/managing-peoples-access-to-your-organization-with-roles/managing-security-managers-in-your-organization",
    "edition": "Organization security roles",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The live permission matrix and current role description agree on access across the organization. Coverage and assessment rights differ from alert rights."
  },
  {
    "kind": "product",
    "topic": "Dashboard and audit interpretation",
    "authority": "https://docs.github.com/en/code-security/reference/security-at-scale/overview-dashboard-metrics",
    "crossCheck": "https://docs.github.com/en/code-security/concepts/security-at-scale/security-overview",
    "edition": "Current security overview dashboard",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The metric definitions use different inclusion dates. Overview documents historical alert status with present repository attributes. The audit reference distinguishes current status from history."
  },
  {
    "kind": "product",
    "topic": "Secret Protection coverage",
    "authority": "https://docs.github.com/en/code-security/concepts/secret-security/about-alerts",
    "crossCheck": "https://docs.github.com/en/code-security/concepts/secret-security/secret-scanning",
    "edition": "GitHub.com secret scanning",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current coverage and alert references separate partner reports, user alerts and generic results. Alert location and repository ownership affect interpretation."
  },
  {
    "kind": "product",
    "topic": "Enterprise monitoring and workflow logs",
    "authority": "https://docs.github.com/en/code-security/concepts/secret-security/public-monitoring",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/code-security/concepts/secret-security/secret-scanning",
    "edition": "Enterprise Cloud, including specified residency limits",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The October 28 monitoring release superseded the preview, and the December 8 release confirmed log protection. Live guidance distinguishes public attribution from opt-in checks of future workflow runs."
  },
  {
    "kind": "product",
    "topic": "Secret validity and remediation",
    "authority": "https://docs.github.com/en/code-security/tutorials/remediate-leaked-secrets/evaluating-alerts",
    "crossCheck": "https://docs.github.com/en/code-security/tutorials/remediate-leaked-secrets/remediating-a-leaked-secret",
    "edition": "Current secret response guidance",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The response guide uses the same validity states as the evaluation guide and addresses revocation, replacement and continuity of dependent services."
  },
  {
    "kind": "product",
    "topic": "Alert routing and resolution",
    "authority": "https://docs.github.com/en/code-security/how-tos/manage-security-alerts/manage-secret-scanning-alerts/monitoring-alerts",
    "crossCheck": "https://docs.github.com/en/code-security/how-tos/manage-security-alerts/manage-secret-scanning-alerts/resolving-alerts",
    "edition": "GitHub.com repository secret alerts",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The live notification reference distinguishes historical and incremental scans. The resolution guide requires an explicit alert decision after remediation."
  },
  {
    "kind": "product",
    "topic": "Push protection and exceptions",
    "authority": "https://docs.github.com/en/code-security/concepts/secret-security/bypass-requests",
    "crossCheck": "https://docs.github.com/en/code-security/how-tos/secure-your-secrets/manage-bypass-requests/review-bypass-requests",
    "edition": "GitHub.com delegated push protection",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Current guidance distinguishes review, approval and use of the exception. This workflow has a separate deadline from a Dependabot dismissal request."
  },
  {
    "kind": "product",
    "topic": "Custom pattern lifecycle and exclusions",
    "authority": "https://docs.github.com/en/code-security/how-tos/secure-your-secrets/customize-leak-detection/define-custom-patterns",
    "crossCheck": "https://docs.github.com/en/code-security/how-tos/secure-your-secrets/customize-leak-detection/manage-custom-patterns",
    "edition": "GitHub.com custom patterns",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Live creation and management instructions distinguish trial, publication, editing and removal. File exclusions have their own alert effects."
  },
  {
    "kind": "product",
    "topic": "Dependency inventory and exchange",
    "authority": "https://docs.github.com/en/code-security/concepts/supply-chain-security/dependency-graph-data",
    "crossCheck": "https://docs.github.com/en/code-security/how-tos/secure-your-supply-chain/establish-provenance-and-integrity/export-dependencies-as-sbom",
    "edition": "Current dependency graph and SPDX export",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "GitHub identifies multiple sources and precedence rules. Export guidance covers the project's dependencies and the asynchronous response sequence."
  },
  {
    "kind": "product",
    "topic": "Pre-merge dependency review",
    "authority": "https://docs.github.com/en/code-security/concepts/supply-chain-security/dependency-review",
    "crossCheck": "https://docs.github.com/en/code-security/how-tos/secure-your-supply-chain/manage-your-dependency-security/configure-dependency-review-action",
    "edition": "Current dependency review action",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current overview and configuration guidance distinguish a reported change from a required passing check and document separate policy options."
  },
  {
    "kind": "product",
    "topic": "License rules and exceptions",
    "authority": "https://docs.github.com/en/code-security/concepts/supply-chain-security/open-source-license-compliance",
    "crossCheck": "https://docs.github.com/en/code-security/concepts/supply-chain-security/dependency-review",
    "edition": "Enterprise Cloud license compliance",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The October 16 release and current policy reference describe ruleset-based enforcement. The dependency review action has its own policy settings. Exclude the Copilot review preview."
  },
  {
    "kind": "product",
    "topic": "Dependabot notification and assignment",
    "authority": "https://docs.github.com/en/code-security/concepts/supply-chain-security/dependabot-alerts",
    "crossCheck": "https://docs.github.com/en/code-security/how-tos/secure-your-supply-chain/manage-your-dependency-security/configure-dependabot-notifications",
    "edition": "Current GitHub.com Dependabot alerts",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Current guidance supports notification grouping, ownership and assignment events. Omit assignment visibility above repository level because the March release and the live reference differ."
  },
  {
    "kind": "product",
    "topic": "Risk estimates and automated triage",
    "authority": "https://docs.github.com/en/code-security/concepts/vulnerability-reporting-and-management/github-advisory-database",
    "crossCheck": "https://docs.github.com/en/code-security/how-tos/manage-security-alerts/manage-dependabot-alerts/view-dependabot-alerts",
    "edition": "GitHub Advisory Database and Dependabot prioritization",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current database reference distinguishes probability from percentile. The alert view also considers scope and actionability. Use scores for defensive prioritization only."
  },
  {
    "kind": "product",
    "topic": "Dependabot rule scope and reopening",
    "authority": "https://docs.github.com/en/code-security/concepts/supply-chain-security/dependabot-auto-triage-rules",
    "crossCheck": "https://docs.github.com/en/code-security/how-tos/secure-your-supply-chain/manage-your-dependency-security/auto-triage-dependabot-alerts",
    "edition": "Current auto-triage behavior",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "GitHub documents curated and custom rules separately. Current references describe matching, enforcement and reopening. Exclude counts tied to preview versions."
  },
  {
    "kind": "product",
    "topic": "Security updates and grouping",
    "authority": "https://docs.github.com/en/code-security/concepts/supply-chain-security/dependabot-security-updates",
    "crossCheck": "https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference",
    "edition": "GitHub.com Dependabot updates",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current update guide and option reference distinguish version and security policies, target branches, groups and limits. No question depends on a Docker version."
  },
  {
    "kind": "product",
    "topic": "CodeQL setup and status reporting",
    "authority": "https://docs.github.com/en/code-security/concepts/code-scanning/setup-types",
    "crossCheck": "https://docs.github.com/en/code-security/how-tos/secure-at-scale/configure-organization-security/establish-complete-coverage/configure-global-settings",
    "edition": "GitHub.com default setup after the October 1 change",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current setup guide requires a qualifying event for the weekly schedule. Organization settings cover the separate inactive repository schedule. Do not extrapolate to older Server releases."
  },
  {
    "kind": "product",
    "topic": "Result presentation and pull requests",
    "authority": "https://docs.github.com/en/code-security/concepts/code-scanning/code-scanning-alerts",
    "crossCheck": "https://docs.github.com/en/code-security/concepts/code-scanning/sarif-files",
    "edition": "GitHub.com code scanning and SARIF 2.1.0",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current documentation connects tool results to alert details and pull request annotations. Use published results only. Exclude the preview processing webhook."
  },
  {
    "kind": "product",
    "topic": "Merge protection and coverage",
    "authority": "https://docs.github.com/en/code-security/concepts/code-scanning/merge-protection",
    "crossCheck": "https://docs.github.com/en/code-security/concepts/code-scanning/tool-status-page",
    "edition": "Current code scanning reports and merge rules",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The ruleset reference identifies blocking conditions and exceptions. Tool status reports default branch coverage and is distinct from the merge decision."
  },
  {
    "kind": "product",
    "topic": "Code alert closure and assisted fixes",
    "authority": "https://docs.github.com/en/code-security/how-tos/manage-security-alerts/manage-code-scanning-alerts/resolve-alerts",
    "crossCheck": "https://docs.github.com/en/code-security/concepts/code-scanning/autofix-for-code-scanning",
    "edition": "GitHub.com after the October 15 agentic autofix release",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The live guidance differentiates branch-level fixes, dismissal, single suggestions and agent-created pull requests. Use the current documented validation limits."
  },
  {
    "kind": "product",
    "topic": "Advisory handling and publication",
    "authority": "https://docs.github.com/en/code-security/concepts/vulnerability-reporting-and-management/repository-security-advisories",
    "crossCheck": "https://docs.github.com/en/code-security/how-tos/report-and-fix-vulnerabilities/fix-reported-vulnerabilities/publish-repository-advisory",
    "edition": "Current repository advisory process",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current concept and publication guides distinguish private coordination, CVE assignment, publication and resulting visibility."
  },
  {
    "kind": "product",
    "topic": "Advisory roles and private reports",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/code-security/reference/permissions/repository-security-advisory",
    "crossCheck": "https://docs.github.com/en/code-security/how-tos/report-and-fix-vulnerabilities/fix-reported-vulnerabilities/manage-vulnerability-reports",
    "edition": "Enterprise Cloud after November 20 advisory permissions release",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current permission reference sets conditions for draft access, publication and temporary forks. Report guidance describes access to private discussion. Preserve extra requirements for confidential comments."
  },
  {
    "kind": "product",
    "topic": "Code campaign eligibility and progress",
    "authority": "https://docs.github.com/en/code-security/how-tos/manage-security-alerts/remediate-alerts-at-scale/creating-managing-security-campaigns",
    "crossCheck": "https://docs.github.com/en/code-security/how-tos/manage-security-alerts/remediate-alerts-at-scale/tracking-security-campaigns",
    "edition": "GitHub.com code campaigns",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The live creation and tracking instructions define the eligible population and progress states. Only code campaigns are used. Secret campaigns are identified separately as preview."
  },
  {
    "kind": "product",
    "topic": "Delegated dismissal and review",
    "authority": "https://docs.github.com/en/code-security/how-tos/manage-security-alerts/manage-dependabot-alerts/enable-delegated-alert-dismissal",
    "crossCheck": "https://docs.github.com/en/code-security/how-tos/manage-security-alerts/remediate-alerts-at-scale/review-alert-dismissal-requests",
    "edition": "GitHub.com after the November 16 change",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current Dependabot guide confirms expiration after one year. Review authority depends on the source organization. Do not extend this timing to Server or to delegated push exceptions."
  },
  {
    "kind": "product",
    "topic": "Organization rollout and enforcement",
    "authority": "https://docs.github.com/en/code-security/how-tos/secure-at-scale/configure-organization-security/establish-complete-coverage/create-custom-configuration",
    "crossCheck": "https://docs.github.com/en/code-security/how-tos/secure-at-scale/configure-organization-security/establish-complete-coverage/apply-custom-configuration",
    "edition": "GitHub.com security configurations",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The creation and application guides distinguish new repositories, transfers, archived repositories and values left unset. The enterprise guide confirms the September 15 enforcement change."
  },
  {
    "kind": "product",
    "topic": "Configuration changes and inherited policies",
    "authority": "https://docs.github.com/en/code-security/reference/security-at-scale/configuration-statuses",
    "crossCheck": "https://docs.github.com/en/code-security/reference/security-at-scale/configuration-enforcement",
    "edition": "Current security configuration status reference",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Live references distinguish detachment, an override, and enforcement that breaks after a conflicting change. Verify effective settings independently of the request result."
  },
  {
    "kind": "product",
    "topic": "Organization configuration REST operations",
    "authority": "https://docs.github.com/en/rest/code-security/configurations",
    "crossCheck": "https://docs.github.com/en/rest/about-the-rest-api/api-versions",
    "edition": "GitHub REST API 2026-03-10",
    "checked": "2026-12-31",
    "effective": "2026-03-10",
    "outcome": "confirmed",
    "finding": "The version register confirms this release date and lists no end of support for the latest version. The change register and endpoint reference preserve the organization attachment and default rules used here."
  },
  {
    "kind": "product",
    "topic": "Shared defaults and organization controls",
    "authority": "https://docs.github.com/en/code-security/how-tos/secure-at-scale/configure-organization-security/configure-specific-tools/code-scanning-at-scale",
    "crossCheck": "https://docs.github.com/en/code-security/concepts/code-scanning/setup-types",
    "edition": "GitHub.com after the August 4 default setup update",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Both current pages describe configuration through a repository property, including organization defaults and merging with generated settings."
  }
]
```
