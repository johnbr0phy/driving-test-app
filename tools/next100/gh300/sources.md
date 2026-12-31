# GitHub Copilot GH-300

All questions are original. Tigertest is independent of GitHub and Microsoft. Neither company endorses this practice test.

## Scope and version

This is the 2027 practice edition for the worldwide English exam. On December 31, 2026, GitHub listed the certification and Microsoft Learn still offered Pearson VUE scheduling. Neither the exam nor the credential retirement list named GH-300 for the next 12 months. These schedules can change. The product and exam checks below use the editions in force on the review date.

The English guide updated July 9 specifies skills effective August 7, 2026. Its change log identifies minor edits to IDE use, feature capabilities and troubleshooting. The overview and booking page both repeat the features heading. The detailed guide defines a single features domain and includes testing within developer productivity. These six detailed sections govern the allocation. The GitHub directory separately lists testing in its unweighted overview. No later English outline, correction or replacement turned up in the current listing, linked guide, change log or retirement checks.

| Practice domain | Guide range | Per form | Four forms |
| --- | --- | --- | --- |
| RAI, responsible use | 15-20% | 9 | 36 |
| FTR, product features and administration | 25-30% | 14 | 56 |
| ARC, data and architecture | 10-15% | 6 | 24 |
| PRM, prompts and context | 10-15% | 7 | 28 |
| DEV, development and testing | 10-15% | 7 | 28 |
| PRV, privacy and safeguards | 10-15% | 7 | 28 |

Microsoft lists a proctored 100-minute exam with possible interactive components and a scaled passing score of 700. The four independent practice forms each use 50 single-answer questions. These are editorial choices. Display the raw correct count only. The official question count can vary.

## Changes and exclusions

- Exclude targeted model rules due to retire on January 12, 2027 and the defaults for on-demand scanning changing January 29. GitHub.com review settings are a separate workflow.

- The guide still mentions Spark. GitHub stopped new users and app creation on August 4 and offered export through August 31. The retired inference service also affects some deployed apps. Omit Spark workflows. Cover Spaces, summaries and code review under the same objective.
- GitHub announced retirement of the VS Code Local harness in February 2027. Omit workflows that depend on choosing it. Omit Start Implementation, runSubagent and VS Code prompt file commands because client manuals place them under Local. Use the standalone Copilot CLI, generally available since February 2026.
- The guide permits commonly used preview features. Use current instructions with the client and setting specified. Treat prompt files and the named REST seat endpoints as preview where documented. Limit prompt file examples to supported JetBrains sessions. The overview and IDE guide disagree on Xcode, and the VS Code manual restricts prompt files to the retiring Local harness.
- Copilot review can approve when administrators opt in. The September preview reached general availability on October 28. Keep that case separate from the default assessment comment and from the cloud agent submitting its own work. GitHub confirmed general availability of the optional review scans on December 15. The September CLI and app exclusion rollout supersedes older unsupported-client advice.
- Omit the fallback review effort due to change on January 14, 2027, and the licensed-member billing default changed on December 30, 2026. The review policy for authors without licenses is a separate opt-in. Enterprise Copilot access is rolling out and still requires assignment. Omit fixed plan counts and automatic entitlement assumptions.
- Exclude model and plan prices, feature quotas, release-specific model lists, custom key routing, and any fixed public code match length. GitHub describes a lexeme count and an approximate character count. Neither justifies an exact character boundary. Keep client limitations, seat type and opt-out scope explicit. Omit disputed or unverified features.

## Use of sources

GitHub Docs by GitHub and contributors and Microsoft .NET documentation by Microsoft and contributors use Creative Commons Attribution 4.0 International. The links below identify the sources, license and relevant topics. The facts are independently worded summaries of product behavior and applicable guidance. The scenarios and examples are new. Use Microsoft Learn credential and course pages for factual verification only. No provider text, prompts, sample code, logos, badges, screens, official practice items, exam material or recalled questions are reproduced. Respect the separate terms for GitHub, Microsoft Learn and exam confidentiality. Names identify the exam and the software.

Each tag in the fact sheet points to the corresponding page below. Its section or procedure and dated text line numbers locate the decision. The current GitHub.com documentation is continuously maintained. Where no commencement date is published, the review records the relevant product surface and a separate official check. Recheck the guide, retirement lists and product changes before release and after material feature changes.

## Exam and change notices

- GUIDE · [Study guide for Exam GH-300: GitHub Copilot](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-300), fetched 2026-12-31. English objectives, detailed weights, scoring threshold and August change log.
- CERT · [GitHub Copilot - Certifications](https://learn.microsoft.com/en-us/credentials/certifications/github-copilot/), fetched 2026-12-31. Intermediate audience, time allowed, proctoring, possible interactive tasks, languages and booking.
- EXAMRET · [Exam and assessment lab retirement](https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams), fetched 2026-12-31. Upcoming exam retirements and recently withdrawn versions.
- RET · [Credential retirement](https://learn.microsoft.com/en-us/credentials/support/credential-retirement), fetched 2026-12-31. Credential retirement schedule for the next twelve months.
- DIRECTORY · [About GitHub Certifications](https://docs.github.com/en/get-started/showcase-your-expertise-with-github-certifications/about-github-certifications), fetched 2026-12-31. GitHub certification listing and high-level topic cross-check.
- DURATION · [Exam duration and exam experience](https://learn.microsoft.com/en-us/credentials/support/exam-duration-exam-experience), fetched 2026-12-31. Exam time versus seat time and variability of official question counts.
- SCORING · [Exam scoring and score reports](https://learn.microsoft.com/en-us/credentials/certifications/exam-scoring-reports), fetched 2026-12-31. Scaled technical scores and the limits of a percentage comparison.
- DOCS · [GitHub Copilot documentation](https://docs.github.com/en/copilot), fetched 2026-12-31. Current GitHub.com product reference and links to feature instructions.
- LOG · [GitHub Changelog](https://blog.github.com/changelog/?label=copilot), fetched 2026-12-31. Copilot release and retirement index used to locate product changes.
- SPARK · [Upcoming deprecation of GitHub Spark on github.com](https://blog.github.com/changelog/2026-08-04-upcoming-deprecation-of-github-spark-on-github-com/), fetched 2026-12-31. August 4 withdrawal of app creation and end of the export window.
- HARNESS · [VS Code retires the Local harness in February 2027](https://blog.github.com/changelog/2026-11-16-vs-code-retires-the-local-harness-in-february-2027/), fetched 2026-12-31. November 16 notice about the February 2027 change in VS Code.
- CLILOG · [GitHub Copilot CLI is now generally available](https://blog.github.com/changelog/2026-02-25-github-copilot-cli-is-now-generally-available/), fetched 2026-12-31. February 25 release of the standalone CLI.
- MIGRATE · [May 8 migration to dedicated Agents secrets](https://blog.github.com/changelog/2026-05-08-more-flexible-secrets-and-variables-for-copilot-cloud-agent/), fetched 2026-12-31.
- SCANDEC · [On-demand secret scanning in VS Code Chat from January 29, 2027](https://blog.github.com/changelog/2026-12-16-on-demand-secret-scanning-expands-to-vs-code-chat/), fetched 2026-12-31.
- ORGRULE · [Targeted model rules retire January 12, 2027](https://blog.github.com/changelog/2026-12-01-deprecation-of-org-model-targeting-rules-preview/), fetched 2026-12-31.
- APPROVEOCT · [October 28 general availability of opt-in Copilot approvals](https://blog.github.com/changelog/2026-10-28-copilot-code-review-merge-with-confidence-with-max-and-approvals/), fetched 2026-12-31.
- GHCHAT · [Repository context and backend scope on GitHub](https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github), fetched 2026-12-31.
- APPROVE · [Copilot code review can now approve pull requests](https://blog.github.com/changelog/2026-09-01-copilot-code-review-can-now-approve-pull-requests/), fetched 2026-12-31. September 1 preview of opt-in approving reviews.
- EXCLI · [Content exclusions generally available in Copilot app and CLI](https://blog.github.com/changelog/2026-09-02-content-exclusions-generally-available-in-copilot-app-and-cli/), fetched 2026-12-31. September 2 release of content exclusion in the app and CLI.
- REVLOG · [Copilot code review: Max, Adaptive, security scans generally available, new 30% off discount](https://blog.github.com/changelog/2026-12-15-copilot-code-review-max-adaptive-security-scans-and-holiday-discount/), fetched 2026-12-31. December 15 release of secret, dependency and license scans.

## Recent client and plan checks

- VPLAN · [Plan work with agents in VS Code](https://code.visualstudio.com/docs/agents/run/planning), fetched 2026-12-31. Copilot and Local planning controls and the Local removal notice.
- VSUB · [Use subagents in Visual Studio Code](https://code.visualstudio.com/docs/agents/run/subagents), fetched 2026-12-31. Copilot and Local delegation tools and migration limits.
- VPROMPT · [Use prompt files in VS Code](https://code.visualstudio.com/docs/agent-customization/prompt-files), fetched 2026-12-31. Local-only prompt files and possible name overrides in VS Code.
- VSUGGEST · [Inline suggestions from GitHub Copilot in VS Code](https://code.visualstudio.com/docs/editing/ai-powered-suggestions), fetched 2026-12-31. Inline suggestions, word acceptance, navigation and language settings.
- VBIND · [Default keyboard shortcuts reference](https://code.visualstudio.com/docs/reference/default-keybindings), fetched 2026-12-31. Default line insertion key binding and shortcut exclusions.
- VEDITS · [Review and revert agent changes](https://code.visualstudio.com/docs/agents/run/review-code-edits), fetched 2026-12-31. Undo in Copilot editor working sets and limits for scripts and terminals.
- VINSTR · [Custom instructions reference](https://code.visualstudio.com/docs/agents/reference/custom-instructions-reference/), fetched 2026-12-31. How the Copilot harness combines applicable instructions.
- BILLLOG · [Copilot code review billing will default to the organization](https://blog.github.com/changelog/2026-11-25-copilot-code-review-billing-will-default-to-the-organization/), fetched 2026-12-31. December 30 change to licensed-member billing where unset.
- PLANS · [Plans for GitHub Copilot](https://docs.github.com/en/copilot/get-started/plans), fetched 2026-12-31. Eligibility for IDE skills, supported plans and multiple enterprise access arrangements.
- ENTROLL · [What's changing with GitHub Enterprise and Copilot billing](https://docs.github.com/en/copilot/get-started/whats-changing-with-github-enterprise-and-copilot), fetched 2026-12-31. Rolling enterprise access changes and continued seat assignment requirement.

## Responsible use, controls and data flow

- INLINE · [Application card: GitHub Copilot inline suggestions](https://docs.github.com/en/copilot/responsible-use/inline-suggestions), fetched 2026-12-31. Context at the cursor, completion models, output checks, evaluation and limitations.
- CHATCHK · [Application card: GitHub Copilot Chat](https://docs.github.com/en/copilot/responsible-use/chat), fetched 2026-12-31. Chat inputs, response formatting, risks, pull request summaries and responsible use.
- AGENTSECRET · [Configure secrets and variables for Copilot cloud agent](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/configure-secrets-and-variables), fetched 2026-12-31. The dedicated settings guide supersedes the older Actions environment wording on AGENTS. GitHub migrated those settings to the Agents type.
- WORK · [Build guardrails for Copilot cloud agent](https://docs.github.com/en/copilot/tutorials/cloud-agent/build-guardrails), fetched 2026-12-31. Confirm dedicated Agents secrets for setup and tasks.
- TERMINAL · [Chat in Windows Terminal](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/chat-with-copilot/chat-in-windows-terminal), fetched 2026-12-31. Canary prerequisite at the start of this guide.
- AGENTS · [Application card: GitHub Copilot Agents](https://docs.github.com/en/copilot/responsible-use/agents), fetched 2026-12-31. Review and agent inputs, limitations, tool permissions and public code exceptions.
- AIREV · [Review AI-generated code](https://docs.github.com/en/copilot/tutorials/review-ai-generated-code), fetched 2026-12-31. Review sequence, design fit, dependency checks, test integrity and automation.
- BEST · [Best practices for using GitHub Copilot](https://docs.github.com/en/copilot/get-started/best-practices), fetched 2026-12-31. Validation and appropriate developer oversight of suggested code.
- RISK · [Risks and mitigations for GitHub Copilot cloud agent](https://docs.github.com/en/copilot/concepts/security-governance-and-network-settings/risks-and-mitigations), fetched 2026-12-31. Cloud agent permissions, signed commits, default checks and automation attribution.
- CHECK · [Review output from Copilot](https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/review-copilot-output), fetched 2026-12-31. Human review and workflow run approvals for agent changes.
- FIRE · [Customizing or disabling the firewall for GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-the-firewall), fetched 2026-12-31. Repository firewall settings, reports of blocked requests and allowed registries.
- CLISEC · [Allowing safe commands to run without manual approval](https://docs.github.com/en/copilot/concepts/customizations/allowing-safe-commands), fetched 2026-12-31. Assisted CLI permission handling in interactive and unattended use.
- P3 · [GitHub Copilot user prompt process flow](https://learn.microsoft.com/en-us/training/modules/introduction-prompt-engineering-with-github-copilot/3-github-copilot-user-prompt-process-flow), fetched 2026-12-31. Conceptual distinction between pre-generation proxy checks and outbound response checks.
- INDEXING · [Indexing repositories for GitHub Copilot](https://docs.github.com/en/copilot/concepts/prompting-and-context/repository-indexing), fetched 2026-12-31. Semantic retrieval, repository indexing triggers and workspace upload scope.
- SESSION · [About GitHub Copilot session data](https://docs.github.com/en/copilot/concepts/security-governance-and-network-settings/session-data), fetched 2026-12-31. Agent and CLI session storage, synchronization, sharing and access.

## Editors, command line and agents

- INST · [Installing the GitHub Copilot extension in your environment](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/set-up-copilot/install-copilot-extension), fetched 2026-12-31. IntelliJ plugin installation and restart.
- SUGGEST · [Getting code suggestions in your IDE with GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/copilot-for-common-tasks/get-ide-code-suggestions), fetched 2026-12-31. VS Code inline suggestions, key bindings and next edits.
- CHAT · [Asking GitHub Copilot questions in your IDE](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/chat-with-copilot/chat-in-ide), fetched 2026-12-31. JetBrains edit workflow and GitHub-aware chat commands.
- IDECHAT · [GitHub Copilot Chat cheat sheet](https://docs.github.com/en/copilot/reference/chat-cheat-sheet), fetched 2026-12-31. Environment-specific syntax for tests and documentation.
- CLI · [Installing GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli), fetched 2026-12-31. Package identifiers, installation options and installer settings.
- QS · [Getting started with GitHub Copilot CLI](https://docs.github.com/en/copilot/get-started/cli-quickstart), fetched 2026-12-31. Interactive startup, directory choice and authentication.
- CLIUSE · [Using GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/overview), fetched 2026-12-31. Directory trust, relative file references and feedback on tool requests.
- CLIPROG · [Running GitHub Copilot CLI programmatically](https://docs.github.com/en/copilot/how-tos/copilot-cli/automate-copilot-cli/run-cli-programmatically), fetched 2026-12-31. Programmatic input precedence, output controls and clarifications.
- MULTI · [Working with multiple GitHub Copilot CLI sessions](https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/work-with-multiple-sessions), fetched 2026-12-31. Session discovery and stored artifacts.
- COMMAND · [GitHub Copilot CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference), fetched 2026-12-31. CLI command meanings, context, rewinding, branching and plan restrictions.
- AGENT · [Using agent mode in your IDE](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/use-copilot-agents/use-agent-mode), fetched 2026-12-31. Agent mode, multi-file work and steering edits.
- SESSIONIDE · [Using plan mode in your IDE](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/use-copilot-agents/use-plan-mode), fetched 2026-12-31. Plan review and implementation in VS Code.
- SUB · [Using subagents in your IDE](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/use-copilot-agents/use-subagents), fetched 2026-12-31. Separate agent contexts, explicit tool selection and delegation.
- CLOUD · [Managing agent sessions](https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/manage-and-track-agents), fetched 2026-12-31. Steering, resuming, stopping and archiving work on GitHub.
- MCP · [Model Context Protocol (MCP)](https://docs.github.com/en/copilot/concepts/customizations/mcp), fetched 2026-12-31. MCP server availability, default access and repository scope.

## Collaboration and administration

- SPACES · [About GitHub Copilot Spaces](https://docs.github.com/en/copilot/concepts/prompting-and-context/spaces), fetched 2026-12-31. Source synchronization, eligibility and IDE access.
- SPACESET · [Creating GitHub Copilot Spaces](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/copilot-spaces/create-copilot-spaces), fetched 2026-12-31. How a space's description and instructions serve different purposes.
- SHARE · [Collaborating with others using GitHub Copilot Spaces](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/copilot-spaces/collaborate-with-others), fetched 2026-12-31. Editing and sharing permissions for personal and organization spaces.
- PULL · [Creating a pull request summary with GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-on-github/copilot-for-github-tasks/create-a-pr-summary), fetched 2026-12-31. Pull request summary placement and eligibility.
- REV · [Agentic code review](https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/code-review), fetched 2026-12-31. Reviews, automatic requests, approvals, repository MCP tools and optional security scans.
- REVUSE · [Using GitHub Copilot code review on GitHub](https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/copilot-code-review), fetched 2026-12-31. Requesting another review, instruction branch and attributions.
- AUTOREV · [Configuring code review by GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/configure-code-review), fetched 2026-12-31. Draft, push and automatic review settings and scan configuration.
- ORGREV · [Enabling GitHub Copilot code review in your organization](https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-organization/enable-copilot-code-review), fetched 2026-12-31. Access for unlicensed authors and rulesets for review requests.
- POL · [GitHub Copilot policies for enterprises and organizations](https://docs.github.com/en/copilot/concepts/enterprise/policies), fetched 2026-12-31. Enterprise defaults, delegated policies and interaction between licenses.
- ORG · [Managing policies and features for GitHub Copilot in your organization](https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-organization/manage-policies), fetched 2026-12-31. Organization controls and their limits in third-party hosts.
- AUDIT · [Reviewing audit logs for GitHub Copilot](https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-enterprise/review-audit-logs), fetched 2026-12-31. Enterprise search qualifiers, seat event attribution and excluded local prompts.
- ASSIGN · [GitHub Copilot seat assignment](https://docs.github.com/en/copilot/reference/copilot-billing/seat-assignment), fetched 2026-12-31. Seat assignment mechanisms and automatic assignment through a team.
- REST · [REST API endpoints for Copilot user management](https://docs.github.com/en/rest/copilot/copilot-user-management), fetched 2026-12-31. API version 2026-03-10, organization seat endpoints, request fields and response codes.
- GRANT · [Granting access to GitHub Copilot for members of your organization](https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-organization/manage-access/grant-access), fetched 2026-12-31. Organization owner role and methods of granting seats.
- REVOKE · [Revoking access to GitHub Copilot for members of your organization](https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-organization/manage-access/revoke-access), fetched 2026-12-31. Access through other assignments and end-of-cycle changes.

## Prompt design and custom instructions

- PROMPT · [Prompt engineering for GitHub Copilot](https://docs.github.com/en/copilot/concepts/prompting-and-context/prompt-engineering), fetched 2026-12-31. Prompt structure, examples, decomposition, files, issue references and ambiguity.
- SHOTS · [Zero-shot and few-shot learning - .NET](https://learn.microsoft.com/en-us/dotnet/ai/conceptual/zero-shot-learning), fetched 2026-12-31. Zero-shot and few-shot examples, baselines and unrepresentative demonstrations.
- CONTEXT · [Managing context for GitHub Copilot](https://docs.github.com/en/copilot/concepts/prompting-and-context/context-management), fetched 2026-12-31. Tokens, tool output, compaction, checkpoints and choice of session.
- FILE · [Prompt files for GitHub Copilot](https://docs.github.com/en/copilot/concepts/prompting-and-context/prompt-files), fetched 2026-12-31. Invocation of reusable prompts versus ongoing guidance.
- REPOFILE · [Your first prompt file](https://docs.github.com/en/copilot/tutorials/customization-library/prompt-files/your-first-prompt-file), fetched 2026-12-31. Prompt file placement, VS Code invocation and input fields.
- IDEFILE · [Adding repository custom instructions for GitHub Copilot in your IDE](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/customize-copilot/configure-custom-instructions/add-repository-instructions-in-your-ide), fetched 2026-12-31. JetBrains relative links and editor-specific setup.
- INSTR · [Custom instructions for GitHub Copilot](https://docs.github.com/en/copilot/concepts/prompting-and-context/custom-instructions), fetched 2026-12-31. Personal and shared instructions, scope and client-specific precedence.
- REPO · [Adding repository custom instructions for GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions), fetched 2026-12-31. Repository file names, matching paths, agent scope and response references.

## Developer productivity, testing and security

- EXPLORE · [Using GitHub Copilot to explore a codebase](https://docs.github.com/en/copilot/tutorials/explore-a-codebase), fetched 2026-12-31. Using repository, directory, line and commit context.
- DOCGEN · [Create README](https://docs.github.com/en/copilot/tutorials/customization-library/prompt-files/create-readme), fetched 2026-12-31. Relative file links for repository documentation.
- DOCAPI · [Document API](https://docs.github.com/en/copilot/tutorials/customization-library/prompt-files/document-api), fetched 2026-12-31. Documenting endpoints with OpenAPI.
- D2 · [Boost developer productivity with AI](https://learn.microsoft.com/en-us/training/modules/developer-use-cases-for-ai-with-github-copilot/2-boost-developer-productivity), fetched 2026-12-31. Development tasks involving models, migrations and sample data.
- D4 · [AI in the Software Development Lifecycle (SDLC)](https://learn.microsoft.com/en-us/training/modules/developer-use-cases-for-ai-with-github-copilot/4-ai-software-development-lifecycle), fetched 2026-12-31. Benchmarks and workload testing as performance checks.
- QUALITY · [Improving code readability and maintainability](https://docs.github.com/en/copilot/tutorials/copilot-cookbook/refactor-code/improve-code-readability), fetched 2026-12-31. Choosing simple control flow and extracting methods.
- DB · [Refactoring data access layers](https://docs.github.com/en/copilot/tutorials/copilot-cookbook/refactor-code/refactor-data-access-layers), fetched 2026-12-31. Database abstraction, connection cleanup and bound query values.
- REF · [Refactoring for performance optimization](https://docs.github.com/en/copilot/tutorials/copilot-cookbook/refactor-code/refactor-for-optimization), fetched 2026-12-31. Identifying repeated work in an optimization task.
- LEGACY · [Rewrite a large app in a new language with AI](https://docs.github.com/en/copilot/tutorials/automate-workflows/modernize-legacy-code), fetched 2026-12-31. Ordering a migration, maintaining compatibility and preserving end-to-end checks.
- TESTS · [Writing tests with GitHub Copilot](https://docs.github.com/en/copilot/tutorials/write-tests), fetched 2026-12-31. Existing test conventions, exception checks, mock interactions and corrections.
- TESTUNIT · [Generating unit tests](https://docs.github.com/en/copilot/tutorials/copilot-cookbook/testing-code/generate-unit-tests), fetched 2026-12-31. Inclusive limits and invalid inputs in unit tests.
- MOCK · [Creating mock objects to abstract layers](https://docs.github.com/en/copilot/tutorials/copilot-cookbook/testing-code/create-mock-objects), fetched 2026-12-31. Isolating a dependency in tests.
- COV · [Increasing test coverage in your company with GitHub Copilot](https://docs.github.com/en/copilot/tutorials/roll-out-at-scale/drive-downstream-impact/increase-test-coverage), fetched 2026-12-31. Logic coverage and branch analysis.
- TRACE · [Diagnosing CI test failures](https://docs.github.com/en/copilot/tutorials/copilot-cookbook/debug-errors/diagnose-ci-test-failures), fetched 2026-12-31. Workflow logs, time zones and intermittent failures.

## Privacy, exclusions and diagnostics

- EX · [Content exclusion for GitHub Copilot](https://docs.github.com/en/copilot/concepts/security-governance-and-network-settings/content-exclusion), fetched 2026-12-31. Policy scope, client behavior, semantic information and filesystem limitations.
- EXFILES · [Excluding content from GitHub Copilot](https://docs.github.com/en/copilot/how-tos/configure-content-exclusion/exclude-content-from-copilot), fetched 2026-12-31. Exclusion patterns, inheritance, propagation and verification.
- EXLOG · [Reviewing changes to content exclusions for GitHub Copilot](https://docs.github.com/en/copilot/how-tos/configure-content-exclusion/review-changes), fetched 2026-12-31. Auditing changes to exclusions and the recorded paths.
- SETTINGS · [Managing GitHub Copilot policies as an individual subscriber](https://docs.github.com/en/copilot/how-tos/manage-your-account/manage-policies), fetched 2026-12-31. Public code policies, training settings and managed licenses.
- GHDATA · [GitHub Copilot product page and FAQ](https://github.com/features/copilot), fetched 2026-12-31. Public code matching terminology and product data-use cross-check.
- MATCH · [Finding public code that matches GitHub Copilot suggestions](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/copilot-for-common-tasks/find-matching-code), fetched 2026-12-31. Tracking matches in editors and interpreting missing license information.
- COPYRIGHT · [GitHub Terms of Service](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service), fetched 2026-12-31. Section J on individual AI feature terms, ownership, licensing and training choice.
- TERMS · [GitHub Terms for Additional Products and Features](https://docs.github.com/en/site-policy/github-terms/github-terms-for-additional-products-and-features), fetched 2026-12-31. Which terms apply to individual, business and enterprise arrangements.
- CONFIG · [Configuring GitHub Copilot in your environment](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/set-up-copilot/configure-in-ide), fetched 2026-12-31. VS Code language-level suggestion configuration.
- TROUBLE · [Troubleshooting common issues with GitHub Copilot](https://docs.github.com/en/copilot/how-tos/troubleshoot-copilot/troubleshoot-common-issues), fetched 2026-12-31. Recognizing excluded files and correcting authentication issues.
- DEBUG · [Viewing logs for GitHub Copilot in your environment](https://docs.github.com/en/copilot/how-tos/troubleshoot-copilot/view-logs), fetched 2026-12-31. VS Code connectivity and reachability diagnostics.

## Publication and attribution

- SECURITY · [Exam and assessment security policies](https://learn.microsoft.com/en-us/credentials/support/exam-and-assessment-lab-security-policies), fetched 2026-12-31. Exam confidentiality and unauthorized question content.
- MSUSE · [Terms of Use](https://learn.microsoft.com/en-us/legal/termsofuse), fetched 2026-12-31. Limits on use and reproduction of Microsoft Learn material.
- TRADE · [GitHub Trademark Policy](https://docs.github.com/en/site-policy/content-removal-policies/github-trademark-policy), fetched 2026-12-31. Avoiding misleading affiliation or endorsement.
- STYLE · [Style guide](https://docs.github.com/en/contributing/style-guide-and-content-model/style-guide), fetched 2026-12-31. GitHub documentation attribution and licensing context.
- LICENSE · [GitHub Docs license, Creative Commons Attribution 4.0 International](https://raw.githubusercontent.com/github/docs/main/LICENSE), fetched 2026-12-31. GitHub Docs license text.
- DOTLIC · [Microsoft .NET Docs license, Creative Commons Attribution 4.0 International](https://raw.githubusercontent.com/dotnet/docs/main/LICENSE), fetched 2026-12-31. Microsoft .NET documentation license text.
- CCBY · [Creative Commons Attribution 4.0 International deed](https://creativecommons.org/licenses/by/4.0/), fetched 2026-12-31. Attribution, permitted uses and notice of changes.

## Edition checks

```source-review
[
  {
    "kind": "exam",
    "topic": "GH-300 scope and format",
    "authority": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-300",
    "crossCheck": "https://learn.microsoft.com/en-us/credentials/certifications/github-copilot/",
    "edition": "English GH-300 objectives effective August 7, 2026",
    "checked": "2026-12-31",
    "effective": "2026-08-07",
    "outcome": "confirmed",
    "finding": "The July 9 guide and August 7 certification page point to the same English revision. The six detailed domains govern the allocation. The repeated overview entry has no separate objectives. The exam page lists 100 minutes, proctoring and possible interactive components."
  },
  {
    "kind": "exam",
    "topic": "Scheduling and retirement",
    "authority": "https://learn.microsoft.com/en-us/credentials/certifications/github-copilot/",
    "crossCheck": "https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams",
    "edition": "Current Pearson VUE listing and November 4 exam retirement schedule",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Microsoft still offers English scheduling. The next twelve months of exam retirements omit GH-300. The November 16 credential schedule and GitHub certification directory support continued availability. No fixed end date is published."
  },
  {
    "kind": "exam",
    "topic": "Official scoring versus practice results",
    "authority": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-300",
    "crossCheck": "https://learn.microsoft.com/en-us/credentials/certifications/exam-scoring-reports",
    "edition": "August 2026 GH-300 guide and Microsoft technical exam scoring",
    "checked": "2026-12-31",
    "effective": "2026-08-07",
    "outcome": "confirmed",
    "finding": "The guide requires 700 and the scoring reference confirms a scaled threshold. The duration reference cautions that question counts vary. Use raw practice totals only."
  },
  {
    "kind": "guidance",
    "topic": "Responsible use and model limitations",
    "authority": "https://docs.github.com/en/copilot/responsible-use/chat",
    "crossCheck": "https://docs.github.com/en/copilot/responsible-use/inline-suggestions",
    "edition": "Current GitHub application cards for Chat and inline suggestions",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The cards distinguish programming language coverage, learned bias, limited context, consequential use and evaluation methods. They separate pull request text completion from GitHub.com summaries. Apply the file-size restriction only to summaries."
  },
  {
    "kind": "guidance",
    "topic": "Checking generated work",
    "authority": "https://docs.github.com/en/copilot/tutorials/review-ai-generated-code",
    "crossCheck": "https://docs.github.com/en/copilot/get-started/best-practices",
    "edition": "GitHub's current AI code review and best practice guides",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Both current guides require developer judgment about functionality, security and maintainability. Use the tutorial's named sequence only when describing that workflow. Check dependencies and tests as well as the changed implementation."
  },
  {
    "kind": "product",
    "topic": "Agent permissions and cloud safeguards",
    "authority": "https://docs.github.com/en/copilot/concepts/security-governance-and-network-settings/risks-and-mitigations",
    "crossCheck": "https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/review-copilot-output",
    "edition": "Current GitHub cloud agent controls",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The risks page and review workflow distinguish triggering a coding task, approving Actions runs and counting a review. The firewall guide separately covers outbound access. State default settings and preserve the distinction between a user request and a shared automation."
  },
  {
    "kind": "product",
    "topic": "Tool use, computer use and permission prompts",
    "authority": "https://docs.github.com/en/copilot/responsible-use/agents",
    "crossCheck": "https://docs.github.com/en/copilot/concepts/customizations/allowing-safe-commands",
    "edition": "Current agent application card and CLI assisted permissions guide",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "GitHub distinguishes local filesystem scope from optional desktop interaction. Assisted permissions leave unresolved requests for an interactive user and deny them in unattended runs. Avoid treating any approval mode as proof of safety."
  },
  {
    "kind": "product",
    "topic": "IDE setup, suggestions and chat",
    "authority": "https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/copilot-for-common-tasks/get-ide-code-suggestions",
    "crossCheck": "https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/chat-with-copilot/chat-in-ide",
    "edition": "Current GitHub Docs editor tabs for VS Code and JetBrains",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The live editor-specific instructions separate inline behavior from Chat sessions. The installer and command reference identify the appropriate IDE. Specify default bindings, platform and feature availability where relevant."
  },
  {
    "kind": "product",
    "topic": "Copilot CLI installation and interactive use",
    "authority": "https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli",
    "crossCheck": "https://docs.github.com/en/copilot/get-started/cli-quickstart",
    "edition": "Standalone Copilot CLI, following the February 25 general release",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current installer and first-session guide use the standalone copilot command. The interactive walkthrough covers project trust, file references and operation prompts."
  },
  {
    "kind": "product",
    "topic": "CLI scripting, planning and history",
    "authority": "https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference",
    "crossCheck": "https://docs.github.com/en/copilot/how-tos/copilot-cli/automate-copilot-cli/run-cli-programmatically",
    "edition": "Current standalone CLI command reference and programmatic usage",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The live command reference and scripting guide distinguish interactive slash commands from command-line options. The multiple-session guide verifies history views and session artifacts."
  },
  {
    "kind": "product",
    "topic": "Agent mode, planning and delegation",
    "authority": "https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/use-copilot-agents/use-agent-mode",
    "crossCheck": "https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/use-copilot-agents/use-subagents",
    "edition": "Current GitHub Docs IDE agent and subagent guidance",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The agent walkthrough links planning and subagent procedures. The subagent guide identifies independent context and explicit tool requirements. Use the specified IDE without relying on the outgoing Local harness selector."
  },
  {
    "kind": "product",
    "topic": "Cloud session lifecycle and storage",
    "authority": "https://docs.github.com/en/copilot/concepts/security-governance-and-network-settings/session-data",
    "crossCheck": "https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/manage-and-track-agents",
    "edition": "Current GitHub Actions and sandbox session backends",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The session reference and management procedures distinguish a temporary Actions environment from a resumable sandbox. Local CLI storage, sync eligibility and sharing are separate decisions. An administrator enabling sync gains no automatic reading access."
  },
  {
    "kind": "product",
    "topic": "MCP tools",
    "authority": "https://docs.github.com/en/copilot/concepts/customizations/mcp",
    "crossCheck": "https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/code-review",
    "edition": "Current GitHub MCP integration and review settings",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "GitHub documents different server scopes for CLI, website Chat and cloud tasks. The code review reference confirms that repository MCP setup can be retained while disabling its use in reviews."
  },
  {
    "kind": "product",
    "topic": "Spaces and source access",
    "authority": "https://docs.github.com/en/copilot/concepts/prompting-and-context/spaces",
    "crossCheck": "https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/copilot-spaces/collaborate-with-others",
    "edition": "Current personal and organization Spaces on GitHub.com",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The overview and current sharing roles distinguish linked content and source permissions. Creating a space identifies instruction scope. Access to a space alone does not expand access to its source files."
  },
  {
    "kind": "product",
    "topic": "Pull request summaries",
    "authority": "https://docs.github.com/en/copilot/how-tos/copilot-on-github/copilot-for-github-tasks/create-a-pr-summary",
    "crossCheck": "https://docs.github.com/en/copilot/responsible-use/chat",
    "edition": "Current GitHub.com pull request summary workflow",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The summary procedure describes where to place an overview. The Chat application card details file omissions, stale summaries after a push and feedback limitations. These conditions apply to the GitHub.com feature."
  },
  {
    "kind": "product",
    "topic": "Automatic reviews and approval settings",
    "authority": "https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/code-review",
    "crossCheck": "https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/configure-code-review",
    "edition": "Current Copilot code review controls after the September 1 approvals announcement",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The live review controls and ruleset instructions support separate draft and push handling and one review for overlapping triggers. An overview assessment alone supplies no required approval by default. A configured approving review is dismissed after new commits."
  },
  {
    "kind": "product",
    "topic": "Review instructions and access",
    "authority": "https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/copilot-code-review",
    "crossCheck": "https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-organization/enable-copilot-code-review",
    "edition": "Current GitHub.com code review procedure and organization policy",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The reviewer procedure describes re-reviews and head-branch instructions. The policy guide limits unlicensed access and explains how owners request reviews through rulesets. Distinguish web reviews from IDE access."
  },
  {
    "kind": "product",
    "topic": "Enterprise policies and exceptions",
    "authority": "https://docs.github.com/en/copilot/concepts/enterprise/policies",
    "crossCheck": "https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-organization/manage-policies",
    "edition": "Current GitHub enterprise and organization policy controls",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The policy reference distinguishes delegated defaults and specific multi-license restrictions. The organization page confirms the scope of Copilot settings. Avoid projecting one policy's precedence onto every feature."
  },
  {
    "kind": "product",
    "topic": "Seat changes in audit events",
    "authority": "https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-enterprise/review-audit-logs",
    "crossCheck": "https://docs.github.com/en/copilot/reference/copilot-billing/seat-assignment",
    "edition": "Current enterprise audit and seat assignment references",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Both references distinguish the actor for automatic team seats from the person changing membership. The current audit reference distinguishes agent activity from plan changes and excludes prompts submitted locally."
  },
  {
    "kind": "product",
    "topic": "Organization subscription API",
    "authority": "https://docs.github.com/en/rest/copilot/copilot-user-management",
    "crossCheck": "https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-organization/manage-access/revoke-access",
    "edition": "GitHub REST API 2026-03-10, organization Copilot seat endpoints",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "GitHub marks 2026-03-10 as its latest API revision and the named endpoints as public preview. Grant and revoke procedures confirm owner scope, cycle-end cancellation and retained access from other assignments. Use the documented 422 as a possible response, never a unique diagnosis."
  },
  {
    "kind": "product",
    "topic": "Prompt assembly, proxy checks and result handling",
    "authority": "https://docs.github.com/en/copilot/responsible-use/inline-suggestions",
    "crossCheck": "https://learn.microsoft.com/en-us/training/modules/introduction-prompt-engineering-with-github-copilot/3-github-copilot-user-prompt-process-flow",
    "edition": "Current Copilot inline application card and Microsoft Learn prompt-flow module",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The application cards and guide-linked module distinguish context assembly before generation from checks and formatting afterward. Use the course flow for the conceptual proxy stages. Avoid universal privacy guarantees, fixed match lengths and assumptions about individual model hosts."
  },
  {
    "kind": "product",
    "topic": "Indexing and retrieval",
    "authority": "https://docs.github.com/en/copilot/concepts/prompting-and-context/repository-indexing",
    "crossCheck": "https://docs.github.com/en/copilot/tutorials/explore-a-codebase",
    "edition": "Current semantic repository indexing for GitHub.com and VS Code",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The live indexing reference explains the repository context used in the current exploration workflow. Distinguish semantic retrieval from training. Keep non-GitHub workspace upload specific to enabling GitHub indexing in VS Code."
  },
  {
    "kind": "guidance",
    "topic": "Prompt examples and context choice",
    "authority": "https://docs.github.com/en/copilot/concepts/prompting-and-context/prompt-engineering",
    "crossCheck": "https://learn.microsoft.com/en-us/dotnet/ai/conceptual/zero-shot-learning",
    "edition": "Current Copilot prompting guide and March 4 Microsoft .NET guidance",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "GitHub's guidance on context, worked examples and decomposition agrees with Microsoft's distinction between a cue and a demonstration. The March 4 article includes baseline comparisons and false patterns from skewed examples."
  },
  {
    "kind": "product",
    "topic": "Conversation length and compaction",
    "authority": "https://docs.github.com/en/copilot/concepts/prompting-and-context/context-management",
    "crossCheck": "https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference",
    "edition": "Current GitHub CLI context controls and command reference",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The context guide and CLI reference document usage checks, summarization and checkpoints. Explicitly distinguish preserved instructions from details the model may lose after compaction."
  },
  {
    "kind": "product",
    "topic": "Instruction files and reusable prompts",
    "authority": "https://docs.github.com/en/copilot/concepts/prompting-and-context/custom-instructions",
    "crossCheck": "https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/add-custom-instructions/add-repository-instructions",
    "edition": "Current GitHub.com instruction scopes and client-specific prompt files",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The repository procedure confirms the instruction names, matching patterns and agent restrictions in the overview. Use the JetBrains procedure for supported prompt file behavior and the client reference for applicable instructions. Omit unverified editor availability."
  },
  {
    "kind": "guidance",
    "topic": "Exploration, generation and documentation",
    "authority": "https://docs.github.com/en/copilot/tutorials/explore-a-codebase",
    "crossCheck": "https://learn.microsoft.com/en-us/training/modules/developer-use-cases-for-ai-with-github-copilot/2-boost-developer-productivity",
    "edition": "Current GitHub exploration tutorial and guide-linked developer use cases",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The exploration steps and development module connect the relevant code to explanations, sample data and implementation work. The README and API guides illustrate documentation goals. Use new tasks and examples."
  },
  {
    "kind": "guidance",
    "topic": "Performance and refactoring",
    "authority": "https://docs.github.com/en/copilot/tutorials/copilot-cookbook/refactor-code/refactor-for-optimization",
    "crossCheck": "https://docs.github.com/en/copilot/tutorials/copilot-cookbook/refactor-code/improve-code-readability",
    "edition": "Current GitHub Copilot refactoring cookbook",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "GitHub's performance and readability guides separate repeated computation from structural complexity. The data-access guide gives distinct persistence patterns and the developer module covers workload testing. Select techniques appropriate to the stated defect."
  },
  {
    "kind": "guidance",
    "topic": "Maintaining behavior during migration",
    "authority": "https://docs.github.com/en/copilot/tutorials/automate-workflows/modernize-legacy-code",
    "crossCheck": "https://docs.github.com/en/copilot/tutorials/write-tests",
    "edition": "Current GitHub staged modernization and testing tutorials",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The modernization workflow uses dependency order, wrappers and required checks. The testing guide supports explicit expected behavior. Limit that sequence to the documented incremental approach."
  },
  {
    "kind": "guidance",
    "topic": "Test design and failure analysis",
    "authority": "https://docs.github.com/en/copilot/tutorials/write-tests",
    "crossCheck": "https://docs.github.com/en/copilot/tutorials/roll-out-at-scale/drive-downstream-impact/increase-test-coverage",
    "edition": "Current GitHub testing and coverage guides",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Both guides emphasize relevant context, expected results and edge behavior. The test, mock and CI cookbook pages support isolated dependencies, workflow logs and timing checks."
  },
  {
    "kind": "product",
    "topic": "Optional security and dependency scans",
    "authority": "https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/code-review",
    "crossCheck": "https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/configure-code-review",
    "edition": "Copilot code review security controls after the December 15, 2026 release",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current reference and configuration page retain explicit enablement for secret and dependency checks. The December release confirms general availability. Preserve added-line, severity, lockfile and license-policy limits and distinguish the separate cloud agent checks."
  },
  {
    "kind": "product",
    "topic": "Exclusion applicability, patterns and propagation",
    "authority": "https://docs.github.com/en/copilot/concepts/security-governance-and-network-settings/content-exclusion",
    "crossCheck": "https://docs.github.com/en/copilot/how-tos/configure-content-exclusion/exclude-content-from-copilot",
    "edition": "GitHub.com exclusion controls after the September 2 CLI and app release",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current concept page and configuration procedures cover organization-owned repositories and assigned users. They describe pattern behavior, propagation delays and limits on indirect information. The administration log separately identifies recorded changes."
  },
  {
    "kind": "product",
    "topic": "Public code matching",
    "authority": "https://docs.github.com/en/copilot/how-tos/manage-your-account/manage-policies",
    "crossCheck": "https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/copilot-for-common-tasks/find-matching-code",
    "edition": "Current public code controls and IDE code references",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Settings and IDE procedures distinguish inherited policy from allowed matches and visible code references. The agent application card explicitly warns about exceptions to Block. Omit fixed numeric lengths."
  },
  {
    "kind": "product",
    "topic": "Individual output rights and responsibilities",
    "authority": "https://docs.github.com/en/site-policy/github-terms/github-terms-of-service",
    "crossCheck": "https://docs.github.com/en/site-policy/github-terms/github-terms-for-additional-products-and-features",
    "edition": "GitHub Terms of Service section J and August 27 product terms",
    "checked": "2026-12-31",
    "effective": "2026-04-27",
    "outcome": "confirmed",
    "finding": "The additional terms direct individual users within scope to section J. GitHub makes no ownership claim under that section. The user must check third-party licenses. Account for separate agreements on managed plans and avoid legal conclusions about copyrightability."
  },
  {
    "kind": "product",
    "topic": "Training settings by account",
    "authority": "https://docs.github.com/en/copilot/how-tos/manage-your-account/manage-policies",
    "crossCheck": "https://docs.github.com/en/site-policy/github-terms/github-terms-of-service",
    "edition": "Current GitHub training control and individual AI terms",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The settings guide records an April 24 product change with plan and education exceptions. The April 27 individual terms address opt-out prospectively. Keep the product rollout separate from the contract date and the managed-plan data protections."
  },
  {
    "kind": "product",
    "topic": "Editor diagnostics and controls",
    "authority": "https://docs.github.com/en/copilot/how-tos/troubleshoot-copilot/troubleshoot-common-issues",
    "crossCheck": "https://docs.github.com/en/copilot/how-tos/troubleshoot-copilot/view-logs",
    "edition": "Current VS Code troubleshooting and logging procedures",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The troubleshooting guide distinguishes file restrictions and sign-in failures. The diagnostic procedure identifies network reachability. The current configuration and exclusion guides cover language settings and explicit refresh."
  },
  {
    "kind": "product",
    "topic": "Planning and the retiring Local harness",
    "authority": "https://code.visualstudio.com/docs/agents/run/planning",
    "crossCheck": "https://code.visualstudio.com/docs/agents/run/review-code-edits",
    "edition": "Current VS Code manuals and November 16, 2026 Local retirement notice",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "resolved",
    "finding": "The general planning procedure shows Start Implementation. The editor manual assigns that control to Local, which retires in February 2027. Omit that procedure. Use working-set undo only for supported Copilot editor edits.",
    "conflict": "https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/use-copilot-agents/use-plan-mode"
  },
  {
    "kind": "product",
    "topic": "Subagent tool identity",
    "authority": "https://code.visualstudio.com/docs/agents/run/subagents",
    "crossCheck": "https://code.visualstudio.com/docs/agents/run/planning",
    "edition": "Current VS Code manuals and November 16, 2026 Local retirement notice",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "resolved",
    "finding": "The GitHub overview shows runSubagent for VS Code. The client separates the Local tool from Copilot delegation. Omit the Local tool and use the JetBrains section for configured automatic delegation.",
    "conflict": "https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/use-copilot-agents/use-subagents"
  },
  {
    "kind": "product",
    "topic": "Client scope of prompt files",
    "authority": "https://code.visualstudio.com/docs/agent-customization/prompt-files",
    "crossCheck": "https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/customize-copilot/configure-custom-instructions/add-repository-instructions-in-your-ide",
    "edition": "Current VS Code manuals and November 16, 2026 Local retirement notice",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "resolved",
    "finding": "The tutorial shows a VS Code file invoked by basename. The editor manual limits prompt files to Local and permits name overrides. Omit that invocation and portable input syntax. Use the JetBrains preview instructions for supported tasks.",
    "conflict": "https://docs.github.com/en/copilot/tutorials/customization-library/prompt-files/your-first-prompt-file"
  },
  {
    "kind": "product",
    "topic": "Editor shortcuts and instructions",
    "authority": "https://code.visualstudio.com/docs/editing/ai-powered-suggestions",
    "crossCheck": "https://code.visualstudio.com/docs/agents/reference/custom-instructions-reference/",
    "edition": "Current VS Code Copilot editor manuals",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The editor's inline guide verifies word acceptance and distant next edits. The instruction reference confirms combined applicable instructions. The default shortcuts reference reserves Ctrl+Enter for line insertion in standard editing, so omit that shortcut."
  },
  {
    "kind": "product",
    "topic": "Plans and rollout",
    "authority": "https://docs.github.com/en/copilot/get-started/plans",
    "crossCheck": "https://docs.github.com/en/copilot/get-started/whats-changing-with-github-enterprise-and-copilot",
    "edition": "Current Copilot enterprise plan and access guidance",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The plans and rollout references retain Business and Enterprise while describing access for eligible enterprises. Assignment remains necessary. Restrict the organization REST procedures and data settings to their documented subscriptions."
  },
  {
    "kind": "product",
    "topic": "Cloud agent credentials and migration",
    "authority": "https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/configure-secrets-and-variables",
    "crossCheck": "https://docs.github.com/en/copilot/tutorials/cloud-agent/build-guardrails",
    "edition": "Repository and organization Agents settings",
    "checked": "2026-12-31",
    "effective": "2026-05-08",
    "outcome": "resolved",
    "conflict": "https://docs.github.com/en/copilot/responsible-use/agents",
    "finding": "The application card still describes the copilot environment. GitHub's May 8 migration announcement (MIGRATE) and current configuration guide confirm dedicated Agents secrets. The control used by Actions does not supply equivalent access."
  }
]
```
