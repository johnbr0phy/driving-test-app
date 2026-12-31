# GitHub Actions GH-200

All questions are original. They are independent scenarios based on the public skills outline and product behavior. No official practice questions, recalled items, images or course text were used.

## Scope

The January 2026 English study guide gives five ranges. Each of four 50-question forms uses 12 workflow, 10 troubleshooting, 9 custom action, 12 enterprise and 7 secure automation questions. Each subtopic contributes one decision per paper. The proctored assessment allows 100 minutes and can include interactive tasks. Microsoft lists a scaled pass mark of 700. This bank gives a raw count only. No fixed official question count was assumed.

The exam and credential retirement schedules did not list GH-200 on 31 December 2026. This bank covers GitHub.com. It excludes server-version differences, previews, drifting image contents and prices. For runtime questions use supported actions. The Node 20 retirement notice supersedes older examples. We exclude merge-key behavior where a YAML feature listed in study guidance lacks corresponding product confirmation. Recheck the guide, service limits and support changes in March 2027.

## Documentation and change notices

GitHub Docs is the work of GitHub and its contributors under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The independent scenarios, examples and explanations use our own wording. GitHub and Microsoft do not endorse this practice product.

- outline · [Study guide for Exam GH-200 GitHub Actions](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-200), fetched 2026-12-31. Scope, current ranges, scaled score and objectives.
- exam · [GitHub Actions - Certifications](https://learn.microsoft.com/en-us/credentials/certifications/github-actions/), fetched 2026-12-31. Level, duration and possible interactive components.
- cert · [About GitHub Certifications](https://docs.github.com/en/get-started/showcase-your-expertise-with-github-certifications/about-github-certifications), fetched 2026-12-31. Distinguishing GitHub Actions from GitHub Foundations.
- found · [Study guide for Exam GH-900 GitHub Foundations](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-900), fetched 2026-12-31. The separate GH-900 skills outline.
- retire · [Exam and assessment lab retirement](https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams), fetched 2026-12-31. Exam retirement search.
- creds · [Credential retirement](https://learn.microsoft.com/en-us/credentials/support/credential-retirement), fetched 2026-12-31. Certification retirement search.
- changelog · [GitHub Changelog](https://blog.github.com/changelog/?label=actions), fetched 2026-12-31. Actions platform changes, including runner retirements.
- nodechange · [Node 20 is no longer available in GitHub Actions - GitHub Changelog](https://blog.github.com/changelog/2026-09-23-node-20-is-no-longer-available-in-github-actions/), fetched 2026-12-31. Retirement of the older JavaScript runtime.
- index · [GitHub Actions documentation](https://docs.github.com/en/actions), fetched 2026-12-31. Index of reference material by delivery area.
- licenses · [GitHub Docs licence](https://raw.githubusercontent.com/github/docs/main/LICENSE), fetched 2026-12-31. Documentation licence.
- syntax · [Workflow syntax for GitHub Actions](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax), fetched 2026-12-31. Workflow placement and triggers, Branch and path selection, File comparison, Schedules and dispatch, Input contracts, Dependencies, Matrix expansion, Matrix behavior, Environment and defaults, Workflow access.
- context · [Contexts reference](https://docs.github.com/en/actions/reference/workflows-and-actions/contexts), fetched 2026-12-31. Dependencies, Matrix behavior, Attempt identity, Log inspection.
- mat · [Running variations of jobs in a workflow](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/run-job-variations), fetched 2026-12-31. Matrix expansion, Matrix behavior.
- expression · [Evaluate expressions in workflows and actions](https://docs.github.com/en/actions/reference/workflows-and-actions/expressions), fetched 2026-12-31. Expression handling.
- command · [Workflow commands for GitHub Actions](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-commands), fetched 2026-12-31. Environment and defaults, Step communication, Action reporting and state.
- svc · [Communicating with Docker service containers](https://docs.github.com/en/actions/tutorials/use-containerized-services/use-docker-service-containers), fetched 2026-12-31. Service containers.
- manual · [Manually running a workflow](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow), fetched 2026-12-31. Manual execution.
- skip · [Skipping workflow runs](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/skip-workflow-runs), fetched 2026-12-31. Skip and schedule diagnosis.
- disable · [Disabling and enabling a workflow](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/disable-and-enable-workflows), fetched 2026-12-31. Skip and schedule diagnosis.
- rerun · [Re-running workflows and jobs](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/re-run-workflows-and-jobs), fetched 2026-12-31. Attempt identity, Partial reruns.
- reuse · [Reusing workflow configurations](https://docs.github.com/en/actions/reference/workflows-and-actions/reusing-workflow-configurations), fetched 2026-12-31. Partial reruns, Workflow consumption, Template distribution, Sharing boundaries, Reuse limits and scope.
- log · [Using workflow run logs](https://docs.github.com/en/actions/how-tos/monitor-workflows/use-workflow-run-logs), fetched 2026-12-31. Log inspection.
- debug · [Enabling debug logging](https://docs.github.com/en/actions/how-tos/monitor-workflows/enable-debug-logging), fetched 2026-12-31. Diagnostic logging.
- badge · [Adding a workflow status badge](https://docs.github.com/en/actions/how-tos/monitor-workflows/add-a-status-badge), fetched 2026-12-31. Workflow badges.
- download · [Downloading workflow artifacts](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/download-workflow-artifacts), fetched 2026-12-31. Artifact retrieval.
- api · [REST API endpoints for GitHub Actions artifacts](https://docs.github.com/en/rest/actions/artifacts), fetched 2026-12-31. Artifact API.
- types · [About custom actions](https://docs.github.com/en/actions/concepts/workflows-and-actions/custom-actions), fetched 2026-12-31. Action packaging.
- action · [Creating a JavaScript action](https://docs.github.com/en/actions/tutorials/create-actions/create-a-javascript-action), fetched 2026-12-31. Action packaging.
- metadata · [Metadata syntax reference](https://docs.github.com/en/actions/reference/workflows-and-actions/metadata-syntax), fetched 2026-12-31. Input metadata, Composite metadata, JavaScript runtime, Action outputs.
- exit · [Setting exit codes for actions](https://docs.github.com/en/actions/how-tos/create-and-publish-actions/set-exit-codes), fetched 2026-12-31. Action reporting and state.
- docker · [Dockerfile support for GitHub Actions](https://docs.github.com/en/actions/reference/workflows-and-actions/dockerfile-support), fetched 2026-12-31. Docker execution.
- market · [Publishing actions in GitHub Marketplace](https://docs.github.com/en/actions/how-tos/create-and-publish-actions/publish-in-github-marketplace), fetched 2026-12-31. Marketplace listing.
- release · [Using immutable releases and tags to manage your action's releases](https://docs.github.com/en/actions/how-tos/create-and-publish-actions/using-immutable-releases-and-tags-to-manage-your-actions-releases), fetched 2026-12-31. Release strategy.
- createtemplate · [Creating workflow templates for your organization](https://docs.github.com/en/actions/how-tos/reuse-automations/create-workflow-templates), fetched 2026-12-31. Template distribution.
- manageorg · [Disabling or limiting GitHub Actions for your organization](https://docs.github.com/en/organizations/managing-organization-settings/disabling-or-limiting-github-actions-for-your-organization), fetched 2026-12-31. Enterprise action policy.
- call · [Reuse workflows](https://docs.github.com/en/actions/how-tos/reuse-automations/reuse-workflows), fetched 2026-12-31. Reuse limits and scope.
- var · [Variables reference](https://docs.github.com/en/actions/reference/workflows-and-actions/variables), fetched 2026-12-31. Reuse limits and scope, Configuration variables.
- self · [Self-hosted runners reference](https://docs.github.com/en/actions/reference/runners/self-hosted-runners), fetched 2026-12-31. Runner routing, Scaling runners.
- group · [Managing access to self-hosted runners using groups](https://docs.github.com/en/actions/how-tos/manage-runners/self-hosted-runners/manage-access), fetched 2026-12-31. Runner access.
- labels · [Using labels with self-hosted runners](https://docs.github.com/en/actions/how-tos/manage-runners/self-hosted-runners/apply-labels), fetched 2026-12-31. Runner access.
- monitor · [Monitoring and troubleshooting self-hosted runners](https://docs.github.com/en/actions/how-tos/manage-runners/self-hosted-runners/monitor-and-troubleshoot), fetched 2026-12-31. Runner diagnostics.
- host · [GitHub-hosted runners reference](https://docs.github.com/en/actions/reference/runners/github-hosted-runners), fetched 2026-12-31. Hosted execution.
- secret · [Secrets reference](https://docs.github.com/en/actions/reference/security/secrets), fetched 2026-12-31. Secret scope, Secret configuration.
- protect · [Deployments and environments](https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments), fetched 2026-12-31. Environment review, Deployment and trigger behavior.
- token · [GITHUB_TOKEN](https://docs.github.com/en/actions/concepts/security/github_token), fetched 2026-12-31. Workflow access, Deployment and trigger behavior.
- secure · [Secure use reference](https://docs.github.com/en/actions/reference/security/secure-use), fetched 2026-12-31. Trusted automation.
- oidc · [OpenID Connect reference](https://docs.github.com/en/actions/reference/security/oidc), fetched 2026-12-31. Trusted automation.
- attest · [Using artifact attestations to establish provenance for builds](https://docs.github.com/en/actions/how-tos/secure-your-work/use-artifact-attestations/use-artifact-attestations), fetched 2026-12-31. Provenance records.
- cache · [Dependency caching reference](https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching), fetched 2026-12-31. Cache matching.
- concur · [Control the concurrency of workflows and jobs](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency), fetched 2026-12-31. Concurrency and cost.

## Review of changing sources

```source-review
[
  {
    "kind": "exam",
    "topic": "GH-200 outline and format",
    "authority": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-200",
    "crossCheck": "https://learn.microsoft.com/en-us/credentials/certifications/github-actions/",
    "edition": "English GH-200, January 2026",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Study guide lists a scaled score of 700 and five skill ranges. The exam page gives 100 minutes and warns about interactive components. The question bank uses the current English ranges."
  },
  {
    "kind": "exam",
    "topic": "GitHub Actions credential availability",
    "authority": "https://docs.github.com/en/get-started/showcase-your-expertise-with-github-certifications/about-github-certifications",
    "crossCheck": "https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams",
    "edition": "English GH-200, January 2026",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "GitHub lists Actions separately from Foundations. Cross-checked the exam and credential retirement schedules. Neither lists GH-200."
  },
  {
    "kind": "product",
    "topic": "Trigger and workflow syntax",
    "authority": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax",
    "crossCheck": "https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/run-job-variations",
    "edition": "GitHub.com, December 2026",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The current workflow syntax controls dispatch input types, path filtering, cron time zones and matrix behavior. Excluded YAML merge key handling and older numeric limits for path evaluation."
  },
  {
    "kind": "product",
    "topic": "Workflow troubleshooting",
    "authority": "https://docs.github.com/en/actions/how-tos/manage-workflow-runs/re-run-workflows-and-jobs",
    "crossCheck": "https://docs.github.com/en/actions/reference/workflows-and-actions/reusing-workflow-configurations",
    "edition": "GitHub.com, December 2026",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The rerun guide distinguishes jobs and their dependents. The reusable workflow reference separates a fresh call of a branch from a partial rerun tied to the original revision."
  },
  {
    "kind": "product",
    "topic": "Actions and packaging",
    "authority": "https://docs.github.com/en/actions/reference/workflows-and-actions/metadata-syntax",
    "crossCheck": "https://docs.github.com/en/actions/tutorials/create-actions/create-a-javascript-action",
    "edition": "GitHub.com, December 2026",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Node 20 ceased to be available. Current metadata and the September 2026 changelog take precedence over older examples. No question relies on a retired runtime."
  },
  {
    "kind": "product",
    "topic": "Enterprise policies and runner pools",
    "authority": "https://docs.github.com/en/actions/reference/runners/self-hosted-runners",
    "crossCheck": "https://docs.github.com/en/actions/reference/runners/github-hosted-runners",
    "edition": "GitHub.com, December 2026",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Runner registration, job pickup, scaling and log rules were checked against the service change history. No fixed agent release or retired OS image is required."
  },
  {
    "kind": "product",
    "topic": "Configuration and secret scope",
    "authority": "https://docs.github.com/en/actions/reference/security/secrets",
    "crossCheck": "https://docs.github.com/en/actions/reference/workflows-and-actions/variables",
    "edition": "GitHub.com, December 2026",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The two reference pages distinguish secret read times, repository configuration variable scope and separate count and storage limits."
  },
  {
    "kind": "product",
    "topic": "Deployments and permissions",
    "authority": "https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments",
    "crossCheck": "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax",
    "edition": "GitHub.com, December 2026",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Use the current environment gates and the separate workflow token permissions model. Avoid treating plan-dependent protections as universally available."
  },
  {
    "kind": "product",
    "topic": "Scheduling and caching",
    "authority": "https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency",
    "crossCheck": "https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching",
    "edition": "GitHub.com, December 2026",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "Distinguish default and explicit queues from runner limits. Cache searches use scope and version checks before restoration."
  },
  {
    "kind": "product",
    "topic": "Provenance and cloud identity",
    "authority": "https://docs.github.com/en/actions/how-tos/secure-your-work/use-artifact-attestations/use-artifact-attestations",
    "crossCheck": "https://docs.github.com/en/actions/reference/security/oidc",
    "edition": "GitHub.com, December 2026",
    "checked": "2026-12-31",
    "effective": null,
    "outcome": "confirmed",
    "finding": "The subject identifies the build product. Identity token issuance is separate from writes to repositories or cloud resources."
  }
]
```
