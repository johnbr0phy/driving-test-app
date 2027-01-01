# GitHub Administration GH-100

All questions are original. This is independent English-language practice for GitHub Administration. GitHub and Microsoft do not sponsor or endorse it.

## Exam and date decision

Checked 2026-12-31. The live English credential listing links to scheduling. Availability depends on location and time. The linked GH-100 study guide calls the role GitHub Enterprise Administrator. Its skills section and change log explicitly adopt the revised July 2026 objectives even though the page metadata shows a May edit. The listing confirms the same five ranges. The guide gives no day in July. The two published retirement schedules cover the next 12 months and list neither GH-100 nor GitHub Administration. No later replacement or correction surfaced in the owner checks. The 2027 practice title describes the study year. No separate 2027 syllabus or guaranteed future exam availability is implied.

The proctored exam allows 100 minutes and may include interactive tasks. The technical passing score is 700 on a scale of 1 to 1,000. No fixed item count or raw passing percentage is assumed. Tigertest uses four separate 50-question forms with one best answer per item and reports the number correct.

| Domain | Published range | Per practice form |
| --- | --- | --- |
| Identity and access | 15-20% | 9 |
| Enterprise operations | 10-15% | 7 |
| Security and compliance | 25-30% | 15 |
| Actions administration | 20-25% | 12 |
| Usage and costs | 10-15% | 7 |

Use the current Enterprise Cloud documentation, including distinctions between personal accounts, managed users and data residency. Identify Server scenarios as version 3.23, generally available December 15, 2026. The guide covers both deployments without mandating a Server release. Cloud guidance is continuously maintained. A null effective date means the material gives no single exact start date for the reviewed topic.

Exclude the January 1, 2027 billing API lookback change and the January 5 change for user tokens in newly registered apps. Omit preview path exceptions, changing runner versions, rollout-specific event behavior and the corrected cost center assignment permission. The Server data submission page describes only unrotated logs, while the bundle table includes rotated files in extended collections. Neither claim about rotated files is used. Both pages give the same default collection windows. The Cloud dormancy page gives inconsistent statements about issue comments. Omit them. For Dependabot, specify active projects and omit pause thresholds. The changelog records the inactivity change and the earlier notice.

## Rights and scope

Use public objectives, published product behavior and independently written scenarios only. The Microsoft candidate agreement and security rules protect assessment content. No exam items, practice assessments, recollections, dumps, private course content or copied answer choices are used. Product names identify the technologies. GitHub Docs by GitHub and contributors is available under CC BY 4.0. The linked documentation and license credit those sources. The fact summaries use new wording. No official logos or endorsements are included.

Keep administrative decisions central. Actions content covers policy, sharing, access, health and allocation. Security content covers governance, detection, reporting and response authority. Exclude exploit procedures and offensive tooling.

## Scope decisions after source review

For managed users, distinguish the setup identity from a provisioned administrator. For personal accounts, keep SAML scope separate from organization two-factor enforcement. Specify built-in roles where custom grants could change permissions. Assume ordinary administrative access and no exception unless the item identifies one. Apply repository security features to eligible projects with the relevant settings enabled. Use public GitHub.com projects for repository advisories. Keep license models, Cloud plans and Server versions explicit wherever they affect the result.

For policy outcomes, the dated GitHub Docs sections control. Change records supplement the product guides on precise timings and release status. The optional scan cadence for inactive repositories is 30 days in the CodeQL announcement. The general guide describes this as monthly. The enterprise-team limit concerns enterprise teams with managed membership. It does not change the personal-account team synchronization limit.

## Scope, eligibility and use of materials

- guide - [Study guide for Exam GH-100: GitHub Enterprise Administrator](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-100), fetched 2026-12-31. July 2026 scope, passing score, five domain weights, changed objectives and audience.
- exam - [GitHub Administration - Certifications](https://learn.microsoft.com/en-us/credentials/certifications/github-administration/), fetched 2026-12-31. Credential name, English, 100 minutes, proctoring, possible interactive parts and scheduling.
- retire - [Exam and assessment lab retirement](https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams), fetched 2026-12-31. Published exam retirements in the next 12 months.
- creds - [Credential retirement](https://learn.microsoft.com/en-us/credentials/support/credential-retirement), fetched 2026-12-31. Published certification retirements in the next 12 months.
- cert - [About GitHub Certifications](https://docs.github.com/en/get-started/showcase-your-expertise-with-github-certifications/about-github-certifications), fetched 2026-12-31. GitHub credential index and distinctions between Administration, Actions and other credentials.
- score - [Exam scoring and score reports](https://learn.microsoft.com/en-us/credentials/certifications/exam-scoring-reports), fetched 2026-12-31. The scaled score and why it does not give a fixed raw percentage.
- duration - [Exam duration and exam experience](https://learn.microsoft.com/en-us/credentials/support/exam-duration-exam-experience), fetched 2026-12-31. Question counts can vary.
- candidate - [Exam and assessment security policies](https://learn.microsoft.com/en-us/credentials/support/exam-and-assessment-lab-security-policies), fetched 2026-12-31. Exam confidentiality and prohibitions on using disclosed material.
- agreement - [Microsoft Certification Exam - Candidate Agreement](https://learn.microsoft.com/en-us/credentials/support/certification-exam-candidate-agreement), fetched 2026-12-31. Candidate obligations and restrictions on disclosure.
- rights - [Attribution 4.0 International](https://raw.githubusercontent.com/github/docs/main/LICENSE), fetched 2026-12-31. GitHub Docs license, attribution and permitted reuse.

## Release and transition checks

- changelog - [GitHub Changelog](https://blog.github.com/changelog/), fetched 2026-12-31. Owner change register for the Enterprise, security, Actions and billing checks below.
- ghechange - [GitHub Enterprise Server 3.23 is now generally available](https://blog.github.com/changelog/2026-12-15-github-enterprise-server-3-23-ga/), fetched 2026-12-31. Enterprise Server 3.23 became generally available on December 15, 2026.
- teamchange - [Enterprise teams now support up to 15,000 members](https://blog.github.com/changelog/2026-12-16-enterprise-teams-now-support-up-to-15000-members/), fetched 2026-12-31. Updated enterprise team limits are separate from organization team synchronization limits.
- moderatechange - [Moderate role for GitHub Issues generally available](https://blog.github.com/changelog/2026-10-28-moderate-role-for-github-issues-generally-available/), fetched 2026-12-31. Role changes and the November 12 update. Avoid obsolete role assumptions.
- billchange - [Billing usage report API limited to the past 24 months](https://blog.github.com/changelog/2026-12-02-billing-usage-report-api-limited-to-the-past-24-months/), fetched 2026-12-31. January 1, 2027 change to the billing API lookback. Exclude the changing API limit.
- appchange - [New GitHub Apps and OAuth apps require expiring user tokens](https://blog.github.com/changelog/2026-12-04-require-expiring-user-tokens-for-new-github-apps-and-oauth-apps-ga-ga/), fetched 2026-12-31. January 5, 2027 change to user tokens for new apps. Exclude token expiry claims for those apps.
- runnerchange - [Self-hosted runner version enforcement date has moved](https://blog.github.com/changelog/2026-09-28-self-hosted-runner-version-enforcement-date-has-moved/), fetched 2026-12-31. Runner version enforcement changes. Avoid version numbers and transition deadlines.
- enforcechange - [Enforce GitHub Advanced Security configurations](https://blog.github.com/changelog/2026-09-15-enforce-github-advanced-security-configurations/), fetched 2026-12-31. Scope of enforced security configurations.
- retentionChange - [Actions retention now covers checks, runs, and statuses](https://blog.github.com/changelog/2026-10-01-actions-retention-now-covers-checks-runs-and-statuses/), fetched 2026-12-31. Actions retention changes for checks, runs and statuses.
- lockChange - [GitHub Actions workflow lockfiles are generally available](https://blog.github.com/changelog/2026-10-28-github-actions-workflow-lockfiles-are-generally-available/), fetched 2026-12-31. General availability of workflow lockfiles.
- controlchange - [Workflow execution protections in GitHub Actions generally available](https://blog.github.com/changelog/2026-09-17-workflow-execution-protections-in-github-actions-generally-available/), fetched 2026-12-31. Availability of workflow execution policy controls.
- pathChange - [Push rules in rulesets now support path exceptions](https://blog.github.com/changelog/2026-08-25-push-rules-in-rulesets-now-support-path-exceptions/), fetched 2026-12-31. Path exceptions remain in preview. Exclude them.
- targetChange - [pull_request_target enforcement begins December 2](https://blog.github.com/changelog/2026-12-02-github-actions-will-block-pull-request-target-by-default-in-affected-public-repo/), fetched 2026-12-31. Event enforcement change. Exclude transitional behavior.
- codeqlChange - [Periodic code scanning of inactive repositories](https://blog.github.com/changelog/2026-06-09-periodic-code-scanning-of-inactive-repositories/), fetched 2026-12-31. Periodic scanning of inactive repositories.
- teamcost - [Cost centers now support enterprise teams](https://blog.github.com/changelog/2026-06-25-assign-enterprise-teams-to-cost-centers/), fetched 2026-12-31. Team cost assignment and the correction to the original role language.
- hardlimit - [Hard budget limits now available for GitHub Advanced Security](https://blog.github.com/changelog/2026-05-28-hard-budget-limits-now-available-for-github-advanced-security/), fetched 2026-12-31. Advanced Security budget enforcement for new active committers.
- licensechange - [Download GitHub Enterprise Server licenses with the REST API](https://blog.github.com/changelog/2026-12-16-ghes-metered-license-apis-ga/), fetched 2026-12-31. Server license download options.
- hostChange - [More control over your GitHub-hosted runners](https://blog.github.com/changelog/2026-06-25-more-control-over-your-github-hosted-runners/), fetched 2026-12-31. Updated controls on standard hosted runners.

## GitHub product documentation

- rulesoverview - [About rulesets](https://docs.github.com/en/enterprise-cloud@latest/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets), fetched 2026-12-31. Scope and operation of rulesets, Overlapping rulesets.
- configrelease - [Managing releases in a repository](https://docs.github.com/en/enterprise-cloud@latest/repositories/releasing-projects-on-github/managing-releases-in-a-repository), fetched 2026-12-31. Automatic assignment of the latest release.
- mfaIntro - [About two-factor authentication and SAML single sign-on](https://docs.github.com/en/enterprise-cloud@latest/organizations/granting-access-to-your-organization-with-saml-single-sign-on/about-two-factor-authentication-and-saml-single-sign-on), fetched 2026-12-31. How two-factor authentication and SAML interact.
- usage - [Viewing usage for your GitHub Enterprise plan](https://docs.github.com/en/enterprise-cloud@latest/billing/how-tos/manage-plan-and-licenses/view-enterprise-usage), fetched 2026-12-31. Server and Cloud consumption in an enterprise subscription.
- rules - [Enforcing code governance in your enterprise with rulesets](https://docs.github.com/en/enterprise-cloud@latest/admin/enforcing-policies/enforcing-policies-for-your-enterprise/enforcing-policies-for-code-governance), fetched 2026-12-31. Enterprise-level code governance.
- domain - [Verifying or approving a domain for your organization](https://docs.github.com/en/enterprise-cloud@latest/organizations/managing-organization-settings/verifying-or-approving-a-domain-for-your-organization), fetched 2026-12-31. Notification addresses and approved domains.
- iam - [Identity and access management fundamentals](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/identity-and-access-management-fundamentals), fetched 2026-12-31. Personal accounts with SAML, Entra authentication choices, Identity provider support.
- emu - [Abilities and restrictions of managed user accounts](https://docs.github.com/en/enterprise-cloud@latest/admin/managing-iam/understanding-iam-for-enterprises/abilities-and-restrictions-of-managed-user-accounts), fetched 2026-12-31. Authentication, Repository management, Visibility and invitations, GitHub Codespaces.
- setup - [Setup user](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/setup-user), fetched 2026-12-31. Use of the setup user, Setup user sign-in, Setup user password recovery.
- saml - [Deciding whether to configure SAML for your enterprise or your organizations](https://docs.github.com/en/enterprise-cloud@latest/admin/managing-iam/using-saml-for-enterprise-iam/deciding-whether-to-configure-saml-for-your-enterprise-or-your-organizations), fetched 2026-12-31. Choosing SAML scope, Internal repositories, Organization rollout, Enterprise SAML and synchronization.
- samlOrg - [About SAML for enterprise IAM](https://docs.github.com/en/enterprise-cloud@latest/admin/managing-iam/understanding-iam-for-enterprises/about-saml-for-enterprise-iam), fetched 2026-12-31. Enterprise SAML.
- mfa - [Requiring two-factor authentication in your organization](https://docs.github.com/en/enterprise-cloud@latest/organizations/keeping-your-organization-secure/managing-two-factor-authentication-for-your-organization/requiring-two-factor-authentication-in-your-organization), fetched 2026-12-31. Organization two-factor policy, Outside collaborators, Secure methods, Investigating two-factor removals.
- orgrole - [Roles in an organization](https://docs.github.com/en/enterprise-cloud@latest/organizations/managing-peoples-access-to-your-organization-with-roles/roles-in-an-organization), fetched 2026-12-31. Repository collaborators, Organization security managers, Organization moderators, Repository collaborator network policy.
- sync - [Managing team synchronization for organizations in your enterprise](https://docs.github.com/en/enterprise-cloud@latest/admin/managing-iam/using-saml-for-enterprise-iam/managing-team-synchronization-for-organizations-in-your-enterprise), fetched 2026-12-31. Team synchronization, Disabling team synchronization.
- idpg - [Managing team memberships with identity provider groups](https://docs.github.com/en/enterprise-cloud@latest/admin/managing-iam/provisioning-user-accounts-with-scim/managing-team-memberships-with-identity-provider-groups), fetched 2026-12-31. Group disconnection, Team hierarchy, Team permissions, Linking an existing team, Manual organization membership.
- deprov - [Deprovisioning and reinstating users with SCIM](https://docs.github.com/en/enterprise-cloud@latest/admin/managing-iam/provisioning-user-accounts-with-scim/deprovisioning-and-reinstating-users), fetched 2026-12-31. Reinstating a soft-deprovisioned user, After hard deprovisioning, Okta deprovisioning.
- teams - [Teams in an enterprise](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/enterprise-fundamentals/teams-in-an-enterprise), fetched 2026-12-31. Enterprise team capabilities, Team type restrictions.
- teamCreate - [Creating enterprise teams](https://docs.github.com/en/enterprise-cloud@latest/admin/managing-accounts-and-repositories/managing-users-in-your-enterprise/create-enterprise-teams), fetched 2026-12-31. Granting organization access, Organization administrator permissions, Group synchronization limit.
- roles - [Abilities of roles in an enterprise](https://docs.github.com/en/enterprise-cloud@latest/admin/managing-accounts-and-repositories/managing-roles-in-your-enterprise/abilities-of-roles), fetched 2026-12-31. Enterprise owner scope, Enterprise app managers.
- custom - [About custom repository roles](https://docs.github.com/en/enterprise-cloud@latest/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/about-custom-repository-roles), fetched 2026-12-31. Conflicting access, Protected branch permissions.
- reprole - [Repository roles for an organization](https://docs.github.com/en/enterprise-cloud@latest/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/repository-roles-for-an-organization), fetched 2026-12-31. Repository merge configuration, Repository code ownership, Issue label administration, Release access.
- support - [About GitHub Support](https://docs.github.com/en/enterprise-server@3.23/support/learning-about-github-support/about-github-support), fetched 2026-12-31. Support entitlements, Scope of support.
- bundle - [About support bundles for GitHub Enterprise Server](https://docs.github.com/en/enterprise-server@3.23/admin/monitoring-and-managing-your-instance/monitoring-your-instance/about-support-bundles), fetched 2026-12-31. Bundle log period, High availability data, Reducing resource contention, Bundle assembly.
- diag - [Providing data to GitHub Support](https://docs.github.com/en/enterprise-server@3.23/support/contacting-github-support/providing-data-to-github-support), fetched 2026-12-31. Default log durations, Downloading extended support bundles, Diagnostic file contents.
- protected - [About protected branches](https://docs.github.com/en/enterprise-cloud@latest/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches), fetched 2026-12-31. Linked pull request reviews, Stale approvals, Latest reviewable push, Required status results, Expected source, Linear history prerequisites, Queue validation.
- releases - [Automatically generated release notes](https://docs.github.com/en/enterprise-cloud@latest/repositories/releasing-projects-on-github/automatically-generated-release-notes), fetched 2026-12-31. Release note configuration, Release note categories, Latest release designation.
- resid - [About GitHub Enterprise Cloud with data residency](https://docs.github.com/en/enterprise-cloud@latest/admin/data-residency/about-github-enterprise-cloud-with-data-residency), fetched 2026-12-31. Cloud with data residency, GHE.com API access.
- deploy - [Differences between clustering and high availability (HA)](https://docs.github.com/en/enterprise-server@3.23/admin/monitoring-and-managing-your-instance/configuring-clustering/differences-between-clustering-and-high-availability-ha), fetched 2026-12-31. Server scaling, Server failover.
- combined - [Combined GitHub Enterprise cloud and server use](https://docs.github.com/en/enterprise-cloud@latest/billing/concepts/enterprise-billing/combined-enterprise-use), fetched 2026-12-31. Mixed deployments, Cross-environment deduplication, Usage-based Server license, Volume license files.
- seats - [People who consume a license in an organization](https://docs.github.com/en/enterprise-cloud@latest/billing/reference/github-license-users), fetched 2026-12-31. Private collaborators, Mid-cycle removal, Outstanding invitations, Collaborator invitation method, Enterprise owner billing, Dormant Server users, SCIM setup user.
- orgpolicy - [Enforcing repository management policies in your enterprise](https://docs.github.com/en/enterprise-cloud@latest/admin/enforcing-policies/enforcing-policies-for-your-enterprise/enforcing-repository-management-policies-in-your-enterprise), fetched 2026-12-31. Base repository permissions, User namespace forks, Deploy key policy, Repository visibility, Enterprise branch rename policy.
- mail - [Restricting email notifications for your enterprise](https://docs.github.com/en/enterprise-cloud@latest/admin/enforcing-policies/enforcing-policies-for-your-enterprise/restricting-email-notifications-for-your-enterprise), fetched 2026-12-31. Losing notification domains.
- network - [Restricting network traffic to your enterprise with an IP allow list](https://docs.github.com/en/enterprise-cloud@latest/admin/configuring-settings/hardening-security-for-your-enterprise/restricting-network-traffic-to-your-enterprise-with-an-ip-allow-list), fetched 2026-12-31. Identity provider allow list, GitHub App addresses, User-owned resources, GitHub Pages builds, Dependabot networking.
- ruleslist - [Available rules for rulesets](https://docs.github.com/en/enterprise-cloud@latest/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets), fetched 2026-12-31. Push rules and forks, Merge queue rule scope, Minimum group size, Group check policy, Code scanning merge checks, Required workflow visibility, Evaluation and activation, Ruleset workflow events, Committer email restrictions.
- audit - [Audit log for an enterprise](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/security-and-compliance/audit-log-for-an-enterprise), fetched 2026-12-31. Retention periods.
- stream - [Streaming the audit log for your enterprise](https://docs.github.com/en/enterprise-cloud@latest/admin/monitoring-activity-in-your-enterprise/reviewing-audit-logs-for-your-enterprise/streaming-the-audit-log-for-your-enterprise), fetched 2026-12-31. Stream continuity, Delivery guarantees, Stream health, API request events.
- export - [Exporting audit log activity for your enterprise](https://docs.github.com/en/enterprise-cloud@latest/admin/monitoring-activity-in-your-enterprise/reviewing-audit-logs-for-your-enterprise/exporting-audit-log-activity-for-your-enterprise), fetched 2026-12-31. Git events in exports, Audit export limits, Interactive Git export.
- seccreate - [Creating a custom security configuration for your enterprise](https://docs.github.com/en/enterprise-cloud@latest/code-security/how-tos/secure-at-scale/configure-enterprise-security/establish-complete-coverage/create-custom-configuration), fetched 2026-12-31. Default configurations, Enterprise enforcement, Advanced setup allowed.
- enforcement - [Security configuration enforcement](https://docs.github.com/en/enterprise-cloud@latest/code-security/reference/security-at-scale/configuration-enforcement), fetched 2026-12-31. Enforcement dependencies, REST behavior.
- apply - [Applying a custom security configuration to your enterprise](https://docs.github.com/en/enterprise-cloud@latest/code-security/how-tos/secure-at-scale/configure-enterprise-security/establish-complete-coverage/apply-custom-configuration), fetched 2026-12-31. Archived repositories.
- codeql - [Configuring default setup for code scanning](https://docs.github.com/en/enterprise-cloud@latest/code-security/how-tos/find-and-fix-code-vulnerabilities/configure-code-scanning/configure-code-scanning), fetched 2026-12-31. Default setup eligibility, Switching CodeQL configurations, Default setup scheduling, All analyses fail.
- dep - [Dependabot alerts](https://docs.github.com/en/enterprise-cloud@latest/code-security/concepts/supply-chain-security/dependabot-alerts), fetched 2026-12-31. Alert triggers, Alert notifications, Notification filtering, Actions dependencies.
- depupdates - [Dependabot security updates](https://docs.github.com/en/enterprise-cloud@latest/code-security/concepts/supply-chain-security/dependabot-security-updates), fetched 2026-12-31. Update eligibility, Grouped security updates.
- advisory - [Repository security advisories](https://docs.github.com/en/enterprise-cloud@latest/code-security/concepts/vulnerability-reporting-and-management/repository-security-advisories), fetched 2026-12-31. Requesting a CVE, CVE authority, Advisories from forks, Private advisory coordination.
- ssecret - [About secret scanning alerts](https://docs.github.com/en/enterprise-cloud@latest/code-security/concepts/secret-security/about-alerts), fetched 2026-12-31. Repeated findings, Security overview coverage, Partner alerts.
- secresponse - [Delegated alert dismissal](https://docs.github.com/en/enterprise-cloud@latest/code-security/concepts/security-at-scale/delegated-alert-dismissal), fetched 2026-12-31. Delegated dismissal.
- push - [Push protection](https://docs.github.com/en/enterprise-cloud@latest/code-security/concepts/secret-security/push-protection), fetched 2026-12-31. User and repository protection, Alert state after an exception.
- pat - [Enforcing policies for personal access tokens in your enterprise](https://docs.github.com/en/enterprise-cloud@latest/admin/enforcing-policies/enforcing-policies-for-your-enterprise/enforcing-policies-for-personal-access-tokens-in-your-enterprise), fetched 2026-12-31. Default maximum lifetimes, Managed account policy coverage, Classic lifetime enforcement.
- patpolicy - [Setting a personal access token policy for your organization](https://docs.github.com/en/enterprise-cloud@latest/organizations/managing-programmatic-access-to-your-organization/setting-a-personal-access-token-policy-for-your-organization), fetched 2026-12-31. Existing noncompliant tokens, Owner approval exception, Pending approval, Token types requiring approval.
- patrequests - [Managing requests for personal access tokens in your organization](https://docs.github.com/en/enterprise-cloud@latest/organizations/managing-programmatic-access-to-your-organization/managing-requests-for-personal-access-tokens-in-your-organization), fetched 2026-12-31. Approval notifications.
- patreview - [Reviewing and revoking personal access tokens in your organization](https://docs.github.com/en/enterprise-cloud@latest/organizations/managing-programmatic-access-to-your-organization/reviewing-and-revoking-personal-access-tokens-in-your-organization), fetched 2026-12-31. SAML authorizations, Automated token reviews.
- install - [Limiting OAuth app and GitHub App access requests and installations](https://docs.github.com/en/enterprise-cloud@latest/organizations/managing-programmatic-access-to-your-organization/limiting-oauth-app-and-github-app-access-requests-and-installations), fetched 2026-12-31. Repository administrator installation, Restricting installations, OAuth approval scope.
- oauth - [About OAuth app access restrictions](https://docs.github.com/en/enterprise-cloud@latest/organizations/managing-oauth-access-to-your-organizations-data/about-oauth-app-access-restrictions), fetched 2026-12-31. Initial OAuth restrictions, Repository forks, Webhook continuity, Restoring restrictions.
- appdiff - [Differences between GitHub Apps and OAuth apps](https://docs.github.com/en/enterprise-cloud@latest/apps/oauth-apps/building-oauth-apps/differences-between-github-apps-and-oauth-apps), fetched 2026-12-31. Webhook administration, Permission granularity, Installation changes.
- rest - [Rate limits for the REST API](https://docs.github.com/en/enterprise-cloud@latest/rest/using-the-rest-api/rate-limits-for-the-rest-api), fetched 2026-12-31. Installation request limits, Shared user budget, Rate limit reporting, Regional counter differences, Enterprise audit API, Workflow REST allowance.
- auditApi - [Using the audit log API for your enterprise](https://docs.github.com/en/enterprise-cloud@latest/admin/monitoring-activity-in-your-enterprise/reviewing-audit-logs-for-your-enterprise/using-the-audit-log-api-for-your-enterprise), fetched 2026-12-31. Response timestamps, Event coverage.
- reusable - [Reusing workflow configurations](https://docs.github.com/en/enterprise-cloud@latest/actions/reference/workflows-and-actions/reusing-workflow-configurations), fetched 2026-12-31. Repository renames, Self-hosted runners and reusable workflows, Workflow environment propagation, Workflow template visibility, Template branch substitution.
- reuseHow - [Reuse workflows](https://docs.github.com/en/enterprise-cloud@latest/actions/how-tos/reuse-automations/reuse-workflows), fetched 2026-12-31. Shared workflow references, Local workflow references, Inherited secret declarations, Environment selection in reusable workflows, Nested secret forwarding.
- share - [Sharing actions and workflows with your enterprise](https://docs.github.com/en/enterprise-cloud@latest/actions/how-tos/reuse-automations/share-with-your-enterprise), fetched 2026-12-31. Outside collaborators, Downloading private actions.
- actionPolicy - [Enforcing policies for GitHub Actions in your enterprise](https://docs.github.com/en/enterprise-cloud@latest/admin/enforcing-policies/enforcing-policies-for-your-enterprise/enforcing-policies-for-github-actions-in-your-enterprise), fetched 2026-12-31. Default setup and Actions policy, Pattern exclusions, Locked dependency matching, Outside integrations, Artifact retention, Cache retention, Fork approval for private repositories, Workflow permissions, Repository runner creation.
- execution - [Governing execution of GitHub Actions workflows](https://docs.github.com/en/enterprise-cloud@latest/actions/how-tos/administer/control-workflow-execution), fetched 2026-12-31. Lockfile enforcement, Built-in and custom processes.
- groups - [Runner groups](https://docs.github.com/en/enterprise-cloud@latest/actions/concepts/runners/runner-groups), fetched 2026-12-31. Runner group membership, Standard hosted runners.
- runnerPolicy - [Controlling access to larger runners](https://docs.github.com/en/enterprise-cloud@latest/actions/how-tos/manage-runners/larger-runners/control-access), fetched 2026-12-31. Enterprise larger runner access.
- runneraccess - [Managing access to self-hosted runners using groups](https://docs.github.com/en/enterprise-cloud@latest/actions/how-tos/manage-runners/self-hosted-runners/manage-access), fetched 2026-12-31. Selected workflow access, Cross-organization access, Allowed workflow revisions, Conflicting group names, Retiring a runner group.
- azconfig - [Configuring private networking for GitHub-hosted runners in your enterprise](https://docs.github.com/en/enterprise-cloud@latest/admin/configuring-settings/configuring-private-networking-for-hosted-compute-products/configuring-private-networking-for-github-hosted-runners-in-your-enterprise), fetched 2026-12-31. Network scope.
- azure - [About Azure private networking for GitHub-hosted runners in your enterprise](https://docs.github.com/en/enterprise-cloud@latest/admin/configuring-settings/configuring-private-networking-for-hosted-compute-products/about-azure-private-networking-for-github-hosted-runners-in-your-enterprise), fetched 2026-12-31. Azure VNET eligibility, Addressing mode, Subnet location, Network configuration ownership.
- aztrouble - [Troubleshooting Azure private network configurations for GitHub-hosted runners in your enterprise](https://docs.github.com/en/enterprise-cloud@latest/admin/configuring-settings/configuring-private-networking-for-hosted-compute-products/troubleshooting-azure-private-network-configurations-for-github-hosted-runners-in-your-enterprise), fetched 2026-12-31. Azure resource locks, Subnet exhaustion.
- larger - [Managing larger runners](https://docs.github.com/en/enterprise-cloud@latest/actions/how-tos/manage-runners/larger-runners/manage-larger-runners), fetched 2026-12-31. Static IP pool capacity.
- runnerref - [Self-hosted runners reference](https://docs.github.com/en/enterprise-cloud@latest/actions/reference/runners/self-hosted-runners), fetched 2026-12-31. Ephemeral runner lifecycle, Runner update deadlines, Deprecation dates, Demand signals.
- runnerhealth - [Monitoring and troubleshooting self-hosted runners](https://docs.github.com/en/enterprise-cloud@latest/actions/how-tos/manage-runners/self-hosted-runners/monitor-and-troubleshoot), fetched 2026-12-31. Docker permissions.
- howsecret - [Using secrets in GitHub Actions](https://docs.github.com/en/enterprise-cloud@latest/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets), fetched 2026-12-31. Repository and environment secrets, CLI scope for organization secrets, CLI default repository access, Selected repository policy, Dependabot events, Conditional workflow steps.
- vault - [Configuring OpenID Connect in HashiCorp Vault](https://docs.github.com/en/enterprise-cloud@latest/actions/how-tos/secure-your-work/security-harden-deployments/oidc-in-hashicorp-vault), fetched 2026-12-31. Vault issuer configuration, Vault role policies, Vault role restrictions, Federation permissions.
- oidc - [Using OpenID Connect with reusable workflows](https://docs.github.com/en/enterprise-cloud@latest/actions/how-tos/secure-your-work/security-harden-deployments/oidc-with-reusable-workflows), fetched 2026-12-31. Reusable workflow identity.
- search - [Searching the audit log for your enterprise](https://docs.github.com/en/enterprise-cloud@latest/admin/monitoring-activity-in-your-enterprise/reviewing-audit-logs-for-your-enterprise/searching-the-audit-log-for-your-enterprise), fetched 2026-12-31. Search date range, Actor and affected user, Repository filtering, Multiple actors.
- metrics - [Viewing GitHub Actions metrics](https://docs.github.com/en/enterprise-cloud@latest/actions/how-tos/administer/view-metrics), fetched 2026-12-31. Actions job counts, Actions usage aggregation.
- dormant - [Managing dormant users](https://docs.github.com/en/enterprise-cloud@latest/admin/managing-accounts-and-repositories/managing-users-in-your-enterprise/managing-dormant-users), fetched 2026-12-31. Cloud dormancy window, Cloud activity classification.
- reports - [Accessing reports for your instance](https://docs.github.com/en/enterprise-server@3.23/admin/monitoring-activity-in-your-enterprise/exploring-user-activity-in-your-enterprise/accessing-reports-for-your-instance), fetched 2026-12-31. Server user report fields, Uncached Server reports.
- billing - [Billing reports reference](https://docs.github.com/en/enterprise-cloud@latest/billing/reference/billing-reports), fetched 2026-12-31. Metered usage intervals, Metered usage access, Enterprise report aggregation, Identifying deleted accounts, Included consumption, Report delivery.
- metered - [GitHub Actions billing](https://docs.github.com/en/enterprise-cloud@latest/billing/concepts/product-billing/github-actions), fetched 2026-12-31. Public repository compute, Responsibility for workflow costs, Storage pools, Accrued storage.
- budget - [Budgets and alerts](https://docs.github.com/en/enterprise-cloud@latest/billing/concepts/budgets-and-alerts), fetched 2026-12-31. Budget enforcement, Active committer budgets, Spending and allowance alerts, First budget cycle.
- allocation - [Cost center allocation for different products](https://docs.github.com/en/enterprise-cloud@latest/billing/reference/cost-center-allocation), fetched 2026-12-31. Competing team assignments, Actions attribution.
- budgetset - [Setting up budgets to control spending on metered products](https://docs.github.com/en/enterprise-cloud@latest/billing/how-tos/set-up-budgets), fetched 2026-12-31. Budget changes.
- costs - [Cost centers](https://docs.github.com/en/enterprise-cloud@latest/billing/concepts/cost-centers), fetched 2026-12-31. Azure billing assignment.

## Revision checks

```source-review
[
  {
    "kind": "exam",
    "topic": "English GH-100 scope, format and audience",
    "authority": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-100",
    "crossCheck": "https://learn.microsoft.com/en-us/credentials/certifications/github-administration/",
    "edition": "English GH-100, July 2026 study guide and live certification pages",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The study guide labels the revised objectives July 2026 without supplying a day. The live credential page confirms all five ranges, English, 100 minutes, proctoring and possible interactive tasks for administrators working across Cloud and Server."
  },
  {
    "kind": "exam",
    "topic": "Credential identity",
    "authority": "https://learn.microsoft.com/en-us/credentials/certifications/github-administration/",
    "crossCheck": "https://docs.github.com/en/get-started/showcase-your-expertise-with-github-certifications/about-github-certifications",
    "edition": "English GH-100, July 2026 study guide and live certification pages",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The GitHub catalog and live registration page both name Administration. The GH-100 study guide uses the longer Enterprise Administrator title. Actions and Advanced Security remain separate credentials."
  },
  {
    "kind": "exam",
    "topic": "Scoring",
    "authority": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-100",
    "crossCheck": "https://learn.microsoft.com/en-us/credentials/certifications/exam-scoring-reports",
    "edition": "English GH-100, July 2026 study guide and live certification pages",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current GH-100 guide requires 700. The scoring policy places technical exams on a 1 to 1,000 scale and explains why that figure does not give a raw pass percentage."
  },
  {
    "kind": "exam",
    "topic": "Practice form length",
    "authority": "https://learn.microsoft.com/en-us/credentials/certifications/github-administration/",
    "crossCheck": "https://learn.microsoft.com/en-us/credentials/support/exam-duration-exam-experience",
    "edition": "English GH-100, July 2026 study guide and live certification pages",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The GH-100 listing specifies assessment time but no fixed item count. Microsoft's live duration page says counts can vary. Each practice form uses 50 questions by design."
  },
  {
    "kind": "exam",
    "topic": "Published retirements",
    "authority": "https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams",
    "crossCheck": "https://learn.microsoft.com/en-us/credentials/support/credential-retirement",
    "edition": "English GH-100, July 2026 study guide and live certification pages",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The exam retirement list updated November 4 and the credential schedule updated November 16 show no GH-100 or GitHub Administration withdrawal within their stated next 12 months."
  },
  {
    "kind": "guidance",
    "topic": "Use of exam material",
    "authority": "https://learn.microsoft.com/en-us/credentials/support/exam-and-assessment-lab-security-policies",
    "crossCheck": "https://learn.microsoft.com/en-us/credentials/support/certification-exam-candidate-agreement",
    "edition": "Microsoft candidate and security policies current on 2026-12-31",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current security rules and candidate agreement protect assessment questions and answers. Use independently written items based on public objectives and product documentation only."
  },
  {
    "kind": "product",
    "topic": "Personal and managed identities",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/identity-and-access-management-fundamentals",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/admin/managing-iam/understanding-iam-for-enterprises/abilities-and-restrictions-of-managed-user-accounts",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current account comparison and managed-user restrictions distinguish account ownership, sign-in choices and contributions beyond the enterprise."
  },
  {
    "kind": "product",
    "topic": "Sign-in enforcement",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/admin/managing-iam/using-saml-for-enterprise-iam/deciding-whether-to-configure-saml-for-your-enterprise-or-your-organizations",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/organizations/granting-access-to-your-organization-with-saml-single-sign-on/about-two-factor-authentication-and-saml-single-sign-on",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Cloud SAML scope and organization two-factor requirements are distinct. Use the existing account model and enforcement level to decide which members are affected."
  },
  {
    "kind": "product",
    "topic": "Provisioning and group membership",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/admin/managing-iam/using-saml-for-enterprise-iam/managing-team-synchronization-for-organizations-in-your-enterprise",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/admin/managing-iam/provisioning-user-accounts-with-scim/managing-team-memberships-with-identity-provider-groups",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Current Cloud documentation separates team synchronization for personal accounts from group connections that can confer membership on managed users."
  },
  {
    "kind": "product",
    "topic": "SCIM account changes",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/admin/managing-iam/provisioning-user-accounts-with-scim/deprovisioning-and-reinstating-users",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/admin/managing-iam/understanding-iam-for-enterprises/abilities-and-restrictions-of-managed-user-accounts",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Cloud distinguishes soft suspension from hard deprovisioning. The account lifecycle controls which prior identity can be reinstated."
  },
  {
    "kind": "product",
    "topic": "Enterprise team delegation",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/admin/managing-accounts-and-repositories/managing-users-in-your-enterprise/create-enterprise-teams",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/enterprise-fundamentals/teams-in-an-enterprise",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Current team and creation guides distinguish repository access, organization membership and code ownership. The December 16 change raises the default to 15,000 for enterprise teams only."
  },
  {
    "kind": "product",
    "topic": "Repository permissions",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/repository-roles-for-an-organization",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/about-custom-repository-roles",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current built-in matrix includes Moderate. The custom role reference specifies inherited base permissions and prerequisites for extra privileges."
  },
  {
    "kind": "product",
    "topic": "Organization and enterprise roles",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/admin/managing-accounts-and-repositories/managing-roles-in-your-enterprise/abilities-of-roles",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/organizations/managing-peoples-access-to-your-organization-with-roles/roles-in-an-organization",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Cloud distinguishes enterprise duties from membership in individual organizations. The organization guide describes delegated security and moderation duties."
  },
  {
    "kind": "product",
    "topic": "Server diagnostics",
    "authority": "https://docs.github.com/en/enterprise-server@3.23/support/contacting-github-support/providing-data-to-github-support",
    "crossCheck": "https://docs.github.com/en/enterprise-server@3.23/admin/monitoring-and-managing-your-instance/monitoring-your-instance/about-support-bundles",
    "edition": "GitHub Enterprise Server 3.23",
    "checked": "2026-12-31",
    "effective": "2026-12-15",
    "outcome": "confirmed",
    "finding": "The 3.23 support and bundle guides agree on two and eight day collection windows and differentiate diagnostics from bundles. Omit disputed rotated-log coverage."
  },
  {
    "kind": "product",
    "topic": "Support access and handoff",
    "authority": "https://docs.github.com/en/enterprise-server@3.23/support/learning-about-github-support/about-github-support",
    "crossCheck": "https://docs.github.com/en/enterprise-server@3.23/support/contacting-github-support/providing-data-to-github-support",
    "edition": "GitHub Enterprise Server 3.23",
    "checked": "2026-12-31",
    "effective": "2026-12-15",
    "outcome": "confirmed",
    "finding": "The 3.23 support guide defines support entitlements and supported requests. The data handoff guide identifies which diagnostics an administrator can collect."
  },
  {
    "kind": "product",
    "topic": "Review and merge requirements",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current protected-branch material describes stale reviews, status checks and merge queues. The rules reference distinguishes rule-specific enforcement."
  },
  {
    "kind": "product",
    "topic": "Release management",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/repositories/releasing-projects-on-github/automatically-generated-release-notes",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/repositories/releasing-projects-on-github/managing-releases-in-a-repository",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The Cloud notes and release management guides distinguish category configuration from semantic version selection for latest status."
  },
  {
    "kind": "product",
    "topic": "Deployment selection",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/admin/data-residency/about-github-enterprise-cloud-with-data-residency",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/billing/concepts/enterprise-billing/combined-enterprise-use",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Cloud with data residency has a distinct deployment and service address. Combined licensing covers use of separate Cloud and Server deployments."
  },
  {
    "kind": "product",
    "topic": "Server availability",
    "authority": "https://docs.github.com/en/enterprise-server@3.23/admin/monitoring-and-managing-your-instance/configuring-clustering/differences-between-clustering-and-high-availability-ha",
    "crossCheck": "https://docs.github.com/en/enterprise-server@3.23/admin/monitoring-and-managing-your-instance/monitoring-your-instance/about-support-bundles",
    "edition": "GitHub Enterprise Server 3.23",
    "checked": "2026-12-31",
    "effective": "2026-12-15",
    "outcome": "confirmed",
    "finding": "The 3.23 deployment and support references distinguish high availability from clustering and identify replication diagnostics."
  },
  {
    "kind": "product",
    "topic": "License accounting",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/billing/reference/github-license-users",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/billing/concepts/enterprise-billing/combined-enterprise-use",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Current per-person seat rules and combined deployment guidance distinguish pending invitations and cross-environment deduplication. The December license download option leaves those distinctions intact."
  },
  {
    "kind": "product",
    "topic": "Enterprise protection",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/admin/enforcing-policies/enforcing-policies-for-your-enterprise/enforcing-repository-management-policies-in-your-enterprise",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/admin/configuring-settings/hardening-security-for-your-enterprise/restricting-network-traffic-to-your-enterprise-with-an-ip-allow-list",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current Cloud administration guides distinguish inherited repository policy from network allow lists. Apply each at the scope defined by its owner."
  },
  {
    "kind": "product",
    "topic": "Notification data protection",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/admin/enforcing-policies/enforcing-policies-for-your-enterprise/restricting-email-notifications-for-your-enterprise",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/organizations/managing-organization-settings/verifying-or-approving-a-domain-for-your-organization",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The Cloud notification policy depends on domain verification or approval. The organization domain guide also covers approved contractor domains."
  },
  {
    "kind": "product",
    "topic": "Ruleset behavior",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current Cloud rules catalog and overview describe the available controls and enforcement levels. Exclude path exceptions identified as preview in the August change notice."
  },
  {
    "kind": "product",
    "topic": "Audit availability and delivery",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/security-and-compliance/audit-log-for-an-enterprise",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/admin/monitoring-activity-in-your-enterprise/reviewing-audit-logs-for-your-enterprise/streaming-the-audit-log-for-your-enterprise",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current enterprise audit and streaming guides distinguish searchable event retention from delivery buffers and repeat delivery."
  },
  {
    "kind": "product",
    "topic": "Audit exports",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/admin/monitoring-activity-in-your-enterprise/reviewing-audit-logs-for-your-enterprise/exporting-audit-log-activity-for-your-enterprise",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/admin/monitoring-activity-in-your-enterprise/reviewing-audit-logs-for-your-enterprise/using-the-audit-log-api-for-your-enterprise",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current Cloud export and API references distinguish web events from Git events and the methods for retrieving each."
  },
  {
    "kind": "product",
    "topic": "Configuration controls",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/code-security/how-tos/secure-at-scale/configure-enterprise-security/establish-complete-coverage/create-custom-configuration",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/code-security/reference/security-at-scale/configuration-enforcement",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Cloud documents enforcement for repository and organization owners and explains the dependency on supporting services. The September 15 announcement confirms enterprise enforcement."
  },
  {
    "kind": "product",
    "topic": "CodeQL coverage",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/code-security/how-tos/find-and-fix-code-vulnerabilities/configure-code-scanning/configure-code-scanning",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/code-security/how-tos/secure-at-scale/configure-enterprise-security/establish-complete-coverage/apply-custom-configuration",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Current setup and application guides distinguish repository eligibility from deployment of an enterprise configuration. The June change allows periodic scans of inactive repositories."
  },
  {
    "kind": "product",
    "topic": "Dependency protection",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/code-security/concepts/supply-chain-security/dependabot-alerts",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/code-security/concepts/supply-chain-security/dependabot-security-updates",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Cloud separates the alert and notification lifecycle from eligibility for automated security updates and grouped changes."
  },
  {
    "kind": "product",
    "topic": "Advisory response",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/code-security/concepts/vulnerability-reporting-and-management/repository-security-advisories",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/code-security/concepts/supply-chain-security/dependabot-alerts",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current advisory and Dependabot guides distinguish coordination and publication from notification of downstream repositories."
  },
  {
    "kind": "product",
    "topic": "Secret detection",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/code-security/concepts/secret-security/push-protection",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/code-security/concepts/secret-security/about-alerts",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Cloud documentation distinguishes repository alerts, partner notifications and the results of push protection decisions."
  },
  {
    "kind": "product",
    "topic": "Alert dismissal authority",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/code-security/concepts/security-at-scale/delegated-alert-dismissal",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/organizations/managing-peoples-access-to-your-organization-with-roles/roles-in-an-organization",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current delegated dismissal guide and organization role definitions identify who can decide requests and who can only submit them."
  },
  {
    "kind": "product",
    "topic": "Token policies",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/admin/enforcing-policies/enforcing-policies-for-your-enterprise/enforcing-policies-for-personal-access-tokens-in-your-enterprise",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/organizations/managing-programmatic-access-to-your-organization/setting-a-personal-access-token-policy-for-your-organization",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The enterprise and organization guides differentiate a token lifetime limit from approval and access restrictions. Keep each token type explicit."
  },
  {
    "kind": "product",
    "topic": "Token review",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/organizations/managing-programmatic-access-to-your-organization/reviewing-and-revoking-personal-access-tokens-in-your-organization",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/organizations/managing-programmatic-access-to-your-organization/managing-requests-for-personal-access-tokens-in-your-organization",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The Cloud organization owner procedures distinguish pending requests from existing authorizations and specify the separate SAML review process."
  },
  {
    "kind": "product",
    "topic": "App installation and review",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/organizations/managing-oauth-access-to-your-organizations-data/about-oauth-app-access-restrictions",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/organizations/managing-programmatic-access-to-your-organization/limiting-oauth-app-and-github-app-access-requests-and-installations",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current Cloud app guides distinguish organization approval of OAuth access from installation of a GitHub App. Exclude the January user-token change for newly registered apps."
  },
  {
    "kind": "product",
    "topic": "Application permissions",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/apps/oauth-apps/building-oauth-apps/differences-between-github-apps-and-oauth-apps",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/organizations/managing-programmatic-access-to-your-organization/limiting-oauth-app-and-github-app-access-requests-and-installations",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current app comparison distinguishes scopes, webhook management and installation changes. The installation guide identifies permissions requiring owner involvement."
  },
  {
    "kind": "product",
    "topic": "API allowances",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/rest/using-the-rest-api/rate-limits-for-the-rest-api",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/admin/monitoring-activity-in-your-enterprise/reviewing-audit-logs-for-your-enterprise/using-the-audit-log-api-for-your-enterprise",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current REST limits separate user and installation budgets and include an enterprise audit limit. The audit API guide describes the corresponding enterprise endpoint."
  },
  {
    "kind": "product",
    "topic": "Workflow distribution",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/actions/reference/workflows-and-actions/reusing-workflow-configurations",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/actions/how-tos/reuse-automations/share-with-your-enterprise",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Current Cloud reuse and enterprise sharing rules distinguish repository visibility, indirect access by collaborators and caller context."
  },
  {
    "kind": "product",
    "topic": "Actions enforcement",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/admin/enforcing-policies/enforcing-policies-for-your-enterprise/enforcing-policies-for-github-actions-in-your-enterprise",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/actions/how-tos/administer/control-workflow-execution",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Cloud policies separately cover allowed actions, locked dependencies and execution controls. The September and October releases confirm general availability of execution protections and lockfiles."
  },
  {
    "kind": "product",
    "topic": "Runner group administration",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/actions/concepts/runners/runner-groups",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/actions/how-tos/manage-runners/larger-runners/control-access",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The Cloud group guide and larger runner administration procedure distinguish assignment of a runner to a group from granting organizations access to it."
  },
  {
    "kind": "product",
    "topic": "Runner workload policy",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/actions/how-tos/manage-runners/self-hosted-runners/manage-access",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/actions/concepts/runners/runner-groups",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The Cloud access guide limits the workflows a group will run. The group guide distinguishes eligible runner types and membership."
  },
  {
    "kind": "product",
    "topic": "Private networking",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/admin/configuring-settings/configuring-private-networking-for-hosted-compute-products/about-azure-private-networking-for-github-hosted-runners-in-your-enterprise",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/admin/configuring-settings/configuring-private-networking-for-hosted-compute-products/configuring-private-networking-for-github-hosted-runners-in-your-enterprise",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current Cloud Azure networking and configuration guides identify eligible runners, subnet requirements and network configuration scope."
  },
  {
    "kind": "product",
    "topic": "Network capacity",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/admin/configuring-settings/configuring-private-networking-for-hosted-compute-products/troubleshooting-azure-private-network-configurations-for-github-hosted-runners-in-your-enterprise",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/actions/how-tos/manage-runners/larger-runners/manage-larger-runners",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current Cloud troubleshooting guide addresses Azure subnet exhaustion. The larger runner guide explains why static public addresses are a different capacity measure."
  },
  {
    "kind": "product",
    "topic": "Runner availability",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/actions/how-tos/manage-runners/self-hosted-runners/monitor-and-troubleshoot",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/actions/reference/runners/self-hosted-runners",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The Cloud monitoring guide covers local health issues. The current reference separates registration deadlines and runtime eligibility. Exclude specific runner versions and historical rollout dates."
  },
  {
    "kind": "product",
    "topic": "Secret scope",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/actions/how-tos/reuse-automations/reuse-workflows",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Current Cloud guidance separates repository and environment access from the caller's handling of secrets in reusable workflows."
  },
  {
    "kind": "product",
    "topic": "External authentication",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/actions/how-tos/secure-your-work/security-harden-deployments/oidc-in-hashicorp-vault",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/actions/how-tos/secure-your-work/security-harden-deployments/oidc-with-reusable-workflows",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current Vault and reusable workflow guides identify identity claims and role restrictions for federation without storing long-lived cloud credentials."
  },
  {
    "kind": "product",
    "topic": "Activity investigation",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/admin/monitoring-activity-in-your-enterprise/reviewing-audit-logs-for-your-enterprise/using-the-audit-log-api-for-your-enterprise",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/admin/monitoring-activity-in-your-enterprise/reviewing-audit-logs-for-your-enterprise/searching-the-audit-log-for-your-enterprise",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current Cloud audit search and API guides document distinct time, actor, repository and event filters."
  },
  {
    "kind": "product",
    "topic": "Adoption reporting",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/admin/managing-accounts-and-repositories/managing-users-in-your-enterprise/managing-dormant-users",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/actions/how-tos/administer/view-metrics",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Cloud dormancy depends on qualifying activity. The Actions metrics guide distinguishes aggregate usage and job counts from user activity."
  },
  {
    "kind": "product",
    "topic": "Server reporting",
    "authority": "https://docs.github.com/en/enterprise-server@3.23/admin/monitoring-activity-in-your-enterprise/exploring-user-activity-in-your-enterprise/accessing-reports-for-your-instance",
    "crossCheck": "https://docs.github.com/en/enterprise-server@3.23/support/contacting-github-support/providing-data-to-github-support",
    "edition": "GitHub Enterprise Server 3.23",
    "checked": "2026-12-31",
    "effective": "2026-12-15",
    "outcome": "confirmed",
    "finding": "The 3.23 reporting and diagnostic guides distinguish asynchronous reports for administrators from information collected for support."
  },
  {
    "kind": "product",
    "topic": "Usage reporting",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/billing/reference/billing-reports",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/billing/concepts/product-billing/github-actions",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Cloud reporting fields and Actions billing describe included consumption, attribution, storage and net charges. Omit the January change to historical REST availability."
  },
  {
    "kind": "product",
    "topic": "Spending policies",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/billing/concepts/budgets-and-alerts",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/billing/how-tos/set-up-budgets",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current budget reference and setup guide describe alert and stop-usage behavior for each product. The May change confirms the active committer hard limit."
  },
  {
    "kind": "product",
    "topic": "Cost attribution",
    "authority": "https://docs.github.com/en/enterprise-cloud@latest/billing/concepts/cost-centers",
    "crossCheck": "https://docs.github.com/en/enterprise-cloud@latest/billing/reference/cost-center-allocation",
    "edition": "GitHub Enterprise Cloud, current release documentation",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Current cost center and allocation guides distinguish team assignments from repository usage. Exclude the actor permission corrected in the June 26 update."
  }
]
```
