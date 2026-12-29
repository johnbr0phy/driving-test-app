"""Reviewed source candidates for the English GH-900 outline."""

FACTS = [
    ('F001', 'GIT', 'rule', 'Version history lets a team start a fix from an earlier release of its code.', 'What is version control?, Keep a history'),
    ('F002', 'GIT', 'sequence', 'Git developers can commit locally before synchronizing with a server.', 'What is Git?, Introduction'),
    ('F003', 'GIT', 'role', 'GitHub provides cloud hosting for Git repositories.', 'What is GitHub?, GitHub and Git'),
    ('F004', 'GIT', 'definition', 'A GitHub repository holds project files and their individual revision histories.', 'GitHub glossary, repository'),
    ('F005', 'GIT', 'definition', 'Git uses a unique hash to identify a commit.', 'Commits, About commits'),
    ('F006', 'GIT', 'rule', 'The git status command distinguishes untracked files, modified files and staged changes.', 'About Git, Basic Git commands'),
    ('F007', 'GIT', 'rule', 'Use git add to stage a change.', 'About Git, Basic Git commands'),
    ('F008', 'GIT', 'rule', 'A commit records a snapshot of all tracked files in the repository.', "Save your work with commits, What's in a commit"),
    ('F009', 'GIT', 'rule', 'The Blame view shows the revision history of individual lines in a file.', 'Viewing and understanding files, Viewing the line-by-line revision history for a file'),
    ('F010', 'GIT', 'rule', 'GitHub uses the email in the local Git configuration to match command-line commits to a GitHub account.', 'Setting your commit email address, Setting your email address for a single repository'),
    ('F011', 'GIT', 'definition', 'A Git branch represents a parallel version of a repository.', 'GitHub glossary, branch'),
    ('F012', 'GIT', 'rule', 'Creating a branch with git branch leaves the current branch checked out.', 'Create a new Git branch, Create a new branch, Git Command Line'),
    ('F013', 'GIT', 'rule', 'Use git checkout -b with a branch name to create and switch to that branch.', 'Git command reference, Branches, Git command line'),
    ('F014', 'GIT', 'rule', 'Cloning from GitHub can give a developer a local copy of a remote repository.', 'Cloning a repository, Introduction'),
    ('F015', 'GIT', 'definition', 'Cloning normally assigns origin as the shorthand name for the remote URL.', 'Clone an existing Git repo, Clone any Git repo, Git Command Line'),
    ('F018', 'GIT', 'sequence', 'Git pull fetches changes before merging or rebasing.', 'Update code with fetch, merge, and pull, Introduction, Git commands'),
    ('F020', 'GIT', 'rule', 'Use git push to send local branch commits to a remote repository.', 'Pushing commits to a remote repository, Introduction'),
    ('F022', 'GIT', 'rule', "The repository's default branch serves as the default base for pull requests.", 'Changing the default branch, About changing the default branch'),
    ('F023', 'GIT', 'rule', 'Organization members sign in through their own user accounts.', 'Types of GitHub accounts, Organization accounts'),
    ('F024', 'GIT', 'rule', 'A user can belong to several GitHub organizations.', 'Types of GitHub accounts, Organization accounts'),
    ('F026', 'GIT', 'rule', 'To move from an organization to a personal account, create the personal account and transfer the repositories.', 'Converting an organization into a user, Introduction'),
    ('F027', 'GIT', 'condition', 'An email already verified for a managed user account cannot be used to register a personal account.', 'Creating an account on GitHub, Signing up for a new personal account'),
    ('F028', 'GIT', 'role', 'GitHub Enterprise Cloud owners can manage policies and billing for several organizations through an enterprise account.', 'About organizations, Organizations and enterprise accounts'),
    ('F032', 'GIT', 'rule', 'GitHub flow recommends keeping each commit to one self-contained change.', 'GitHub flow, Make changes'),
    ('F033', 'GIT', 'sequence', 'A contributor can open a pull request for discussion after a commit, before the code is finished.', 'Hello World, Step 4: Open a pull request'),
    ('F034', 'GIT', 'rule', 'To revise an open pull request, add commits to its head branch.', 'Creating a pull request, Making changes to files in your pull request'),
    ('F035', 'GIT', 'rule', 'Merging a pull request incorporates changes from the compare branch into the base branch.', 'Components of the GitHub flow, What are pull requests?'),
    ('F036', 'GIT', 'rule', 'One way to update a pull request branch is to rebase its changes onto the latest base branch.', 'Keeping your pull request in sync with the base branch, About keeping your pull request in sync'),
    ('F037', 'GIT', 'rule', 'Squash and merge places all the pull request changes in one commit on the base branch.', 'Pull request merges, Strategy and result table'),
    ('F038', 'GIT', 'sequence', 'A repository can automatically delete the head branch after a pull request merges.', 'Merging a pull request, About pull request merges'),
    ('F039', 'GIT', 'number', 'GitHub Markdown uses one # per heading level, from one to six.', 'What is Markdown?, Declare headings'),
    ('F040', 'GIT', 'rule', 'Double asterisks or double underscores create bold text.', 'What is Markdown?, Emphasize text'),
    ('F041', 'GIT', 'rule', 'Use > to quote text in GitHub Markdown.', 'Basic writing and formatting syntax, Quoting text'),
    ('F042', 'GIT', 'rule', 'Single backticks mark inline code or commands.', 'Basic writing and formatting syntax, Quoting code'),
    ('F043', 'GIT', 'rule', 'An optional language identifier enables syntax highlighting for a fenced code block.', 'Creating and highlighting code blocks, Syntax highlighting'),
    ('F044', 'GIT', 'rule', 'Place a backslash before a pipe to display that pipe as content in a Markdown table cell.', 'Organizing information with tables, Formatting content within your table'),
    ('F045', 'GIT', 'rule', 'Use the <summary> tag to label the contents of a <details> block.', 'Organizing information with collapsed sections, Creating a collapsed section'),
    ('F046', 'GIT', 'rule', 'In a GitHub conversation, an issue reference in a list expands to show its title and state.', 'Autolinked references and URLs, Issues and pull requests'),
    ('F047', 'GIT', 'rule', 'Prefix a task with a hyphen, a space and [ ] for a checkbox, or use [x] for a completed task.', 'About tasklists, Creating tasklists'),
    ('F048', 'GIT', 'rule', 'To render a Mermaid diagram, use a fenced code block with the mermaid language identifier and Mermaid syntax.', 'Creating diagrams, Creating Mermaid diagrams'),
    ('F050', 'GIT', 'rule', 'In a GitHub Desktop partial commit, changed lines highlighted in blue are included.', 'Committing and reviewing changes to your project in GitHub Desktop, Creating a partial commit'),
    ('F052', 'GIT', 'rule', 'Use GitHub Desktop to check out a pull request branch to run checks or make changes.', 'Viewing a pull request in GitHub Desktop, Introduction'),
    ('F053', 'GIT', 'rule', 'GitHub Mobile lets a contributor edit files in a pull request.', 'GitHub Mobile, About GitHub Mobile'),
    ('F055', 'GIT', 'rule', 'Code search in GitHub Mobile uses the same syntax as GitHub code search on the web.', 'Using GitHub Code Search, Using GitHub code search on GitHub Mobile'),
    ('F057', 'REP', 'rule', 'When a repository has several READMEs, GitHub looks in .github first for the one to display.', 'About the repository README file, About READMEs'),
    ('F058', 'REP', 'rule', 'GitHub recognizes contributing guidelines filenames regardless of capitalization.', 'Setting guidelines for repository contributors, Adding a CONTRIBUTING.md file'),
    ('F060', 'REP', 'rule', 'A license cannot be set as a default community health file.', 'Creating a default community health file, Supported file types'),
    ('F061', 'REP', 'rule', 'SECURITY.md should tell readers which project versions are supported and how to report vulnerabilities.', 'Adding a security policy to your repository, Adding a security policy to your repository'),
    ('F062', 'REP', 'condition', "For code owner review requests, the pull request's base branch must contain CODEOWNERS.", 'About code owners, CODEOWNERS file location'),
    ('F064', 'REP', 'rule', 'Default community health files go in a public repository named .github.', 'Creating a default community health file, About default community health files'),
    ('F066', 'REP', 'rule', 'A repository used as a template cannot contain files stored with Git LFS.', 'Creating a template repository, Creating a template repository'),
    ('F067', 'REP', 'role', 'Read access to a template is enough to generate a repository from it.', 'Creating a repository from a template, Who can use this feature?'),
    ('F068', 'REP', 'rule', 'Branches generated from a template have unrelated histories.', 'Creating a repository from a template, About repository templates'),
    ('F069', 'REP', 'rule', 'Archiving a repository prevents adding or removing teams and collaborators.', 'Archiving repositories, About repository archival'),
    ('F070', 'REP', 'rule', 'Restoring a deleted repository does not bring back its team permissions.', 'Restoring a deleted repository, About repository restoration'),
    ('F072', 'REP', 'rule', "In the web editor, a slash in a new file's name creates a subdirectory.", 'Creating new files, Creating new files'),
    ('F074', 'REP', 'number', 'Files larger than 100 MiB require Git LFS for tracking on GitHub.', 'About large files on GitHub, File size limits'),
    ('F075', 'REP', 'rule', 'In the filename field, the prefix ../ moves a file up one directory.', 'Moving a file to a new location, Moving a file to a new location on GitHub'),
    ('F077', 'REP', 'rule', "Deleting a file leaves sensitive data from it in the repository's Git history.", 'Deleting files in a repository, About file and directory deletion'),
    ('F078', 'REP', 'rule', 'Pulse lists open and merged pull requests alongside open and closed issues.', 'Using Pulse to view a summary of repository activity, About Pulse'),
    ('F079', 'REP', 'rule', 'Repository traffic counts full clones and excludes fetches.', 'Viewing traffic to a repository, Viewing traffic to a repository'),
    ('F081', 'REP', 'rule', 'Starring repositories and topics can help you discover similar projects.', 'Saving repositories with stars, About stars'),
    ('F083', 'REP', 'role', 'Read access to an organization-owned repository is enough to view its Repository insights page.', 'Viewing repository insights, Prerequisites'),
    ('F085', 'COL', 'number', 'GitHub lets a repository pin up to three issues above its issue list.', 'Pinning an issue to your repository, Pinning an issue to your repository'),
    ('F086', 'COL', 'condition', 'Both repositories must have the same account owner for an issue transfer.', 'Transferring an issue to another repository, Transferring an issue to another repository'),
    ('F087', 'COL', 'rule', "A duplicate reference comment uses the phrase 'Duplicate of' followed by the original issue or pull request number.", 'Marking issues or pull requests as a duplicate, Marking duplicates'),
    ('F089', 'COL', 'rule', 'GitHub prevents moving discussions to or from the Polls category.', 'Managing discussions, Changing the category for a discussion'),
    ('F090', 'COL', 'role', 'Read access lets someone review and comment on proposed pull request changes.', 'Pull request reviews, Pull request reviews'),
    ('F093', 'COL', 'condition', 'GitHub interprets closing keywords in a pull request description only when the target is the default branch.', 'Linking a pull request to an issue, About linked issues and pull requests'),
    ('F095', 'COL', 'rule', 'Comma-separated label values in an issue filter match either label.', 'Filtering and searching issues and pull requests, About search terms'),
    ('F096', 'COL', 'rule', 'The search qualifier user-review-requested:@me finds pull requests that specifically request your review.', 'Searching issues and pull requests, Search by pull request review status and reviewer'),
    ('F097', 'COL', 'rule', 'Issue templates belong in .github/ISSUE_TEMPLATE on the default branch.', 'About issue and pull request templates, Issue templates'),
    ('F100', 'COL', 'rule', 'Several pull request templates can share a PULL_REQUEST_TEMPLATE subdirectory inside docs.', 'Creating a pull request template for your repository, Adding a pull request template'),
    ('F102', 'COL', 'rule', 'The subscriptions page lists only threads a user subscribed to manually.', 'Managing your subscriptions, Benefits of unsubscribing from the subscriptions page'),
    ('F104', 'COL', 'condition', 'Removing the Saved flag from a notification older than three months makes it disappear from the inbox within a day.', 'Triaging a single notification, Saving a single notification'),
    ('F105', 'COL', 'rule', 'The inbox query reason:review-requested covers review requests to you or your team.', 'Inbox filters, Supported reason: queries'),
    ('F106', 'COL', 'rule', "Sharing a secret gist's URL lets the recipient read it.", 'Creating gists, About gists'),
    ('F107', 'COL', 'rule', 'GitHub lets other users fork or clone a gist as a Git repository.', 'Forking and cloning gists, Forking and cloning gists'),
    ('F108', 'COL', 'role', 'In a private organization repository with a wiki enabled, Write is the minimum standard repository role for editing wiki pages.', 'About wikis, About wikis'),
    ('F109', 'COL', 'rule', "Only changes pushed to a wiki's default branch become visible to readers.", 'Adding or editing wiki pages, Cloning wikis to your computer'),
    ('F110', 'COL', 'rule', "GitHub Pages recognizes index.html, index.md or README.md as a site's entry file.", 'Creating a GitHub Pages site, Creating your site'),
    ('F111', 'COL', 'role', 'A repository maintainer or administrator can configure the GitHub Pages publishing source.', 'Configuring a publishing source for your GitHub Pages site, Who can use this feature?'),
    ('F113', 'DEV', 'rule', 'GitHub Actions looks for workflow files in the .github/workflows directory.', 'Quickstart for GitHub Actions, Creating your first workflow'),
    ('F114', 'DEV', 'rule', 'The on key specifies which events start a GitHub Actions workflow.', 'Workflows, Workflow triggers'),
    ('F115', 'DEV', 'rule', 'GitHub Actions jobs run in parallel by default, with no dependencies between them.', 'Understanding GitHub Actions, Jobs'),
    ('F116', 'DEV', 'number', 'Each GitHub Actions runner can execute one job at a time.', 'Understanding GitHub Actions, Runners'),
    ('F117', 'DEV', 'condition', 'A manual run requires a workflow configured for the workflow_dispatch event.', 'Manually running a workflow, Configuring a workflow to run manually'),
    ('F118', 'DEV', 'rule', 'A matrix strategy can test code on several operating systems or language versions.', 'Running variations of jobs in a workflow, About matrix strategies'),
    ('F119', 'DEV', 'rule', 'A workflow can store build and test results as artifacts for use after the run ends.', 'Workflow artifacts, About workflow artifacts'),
    ('F120', 'DEV', 'rule', 'In VS Code, Copilot can suggest code from a description written in a comment.', 'Getting code suggestions in your IDE with GitHub Copilot, Visual Studio Code, Getting code suggestions'),
    ('F122', 'DEV', 'role', 'In agent mode, Copilot chooses which files to edit and can run commands to carry out the task.', 'Using agent mode in your IDE, Introduction'),
    ('F123', 'DEV', 'sequence', 'Assigning an issue to Copilot starts work on a pull request.', 'Using Copilot in the cloud on GitHub, Assigning an issue to Copilot'),
    ('F124', 'DEV', 'rule', 'Switching models in Copilot Chat leaves the model for inline suggestions unchanged.', 'Changing the AI model for GitHub Copilot Chat, Introduction, before Changing the AI model'),
    ('F125', 'DEV', 'condition', 'Copilot Free is unavailable to individuals who already have a Copilot seat through an organization.', 'Getting started with a GitHub Copilot plan, Accessing Copilot Free'),
    ('F128', 'DEV', 'rule', 'A codespace runs Linux even if the developer uses another operating system locally.', 'What are GitHub Codespaces?, Introduction'),
    ('F130', 'DEV', 'rule', 'Developers can create multiple codespaces for the same repository branch.', 'Creating a codespace for a repository, About creating a codespace for a repository'),
    ('F131', 'DEV', 'rule', 'Rebuilding a codespace applies changes to its dev container configuration.', 'Understanding the codespace lifecycle, Rebuilding a codespace'),
    ('F133', 'DEV', 'rule', 'When creating a codespace, GitHub clones the repository into /workspaces.', 'Deep dive into GitHub Codespaces, About the directory structure of a codespace'),
    ('F134', 'DEV', 'condition', 'Changing a public forwarded port to HTTPS in Codespaces makes the port private.', 'Forwarding ports in your codespace, Using HTTPS forwarding'),
    ('F136', 'DEV', 'rule', 'The > shortcut opens a repository or pull request in a new github.dev tab.', 'Keyboard shortcuts, Source code editing, > row'),
    ('F137', 'DEV', 'condition', 'GitHub requires users to sign in to use the github.dev editor.', 'Keyboard shortcuts, Source code editing, > row'),
    ('F138', 'DEV', 'rule', 'The github.dev editor keeps uncommitted work in local browser storage.', 'Using VS Code for the Web from GitHub, About VS Code for the Web'),
    ('F139', 'DEV', 'condition', 'The github.dev editor comes without dedicated compute resources.', 'Using VS Code for the Web from GitHub, Codespaces and VS Code for the Web, Compute row'),
    ('F140', 'DEV', 'rule', 'The github.dev editor lets users change branches without stashing edits.', 'Using VS Code for the Web from GitHub, Using source control'),
    ('F141', 'PRJ', 'rule', 'Changing the assignee in a project also updates the linked issue.', 'About Projects, Staying up-to-date'),
    ('F142', 'PRJ', 'rule', 'A project table cannot group items by title, labels, reviewers or linked pull requests.', 'Customizing the table layout, Grouping by field values'),
    ('F143', 'PRJ', 'condition', 'People can still add cards to a board column after it reaches its limit.', 'Customizing the board layout, Setting a limit on the number of items in a column'),
    ('F144', 'PRJ', 'rule', 'A project roadmap uses date or iteration fields to position its items.', 'Customizing the roadmap layout, Setting the start and target date fields'),
    ('F145', 'PRJ', 'rule', 'Project Insights excludes archived and deleted items.', 'About insights for Projects, Introduction, before About current charts'),
    ('F147', 'PRJ', 'rule', 'Changes to labels in one repository leave labels in other repositories unchanged.', 'Managing labels, About labels'),
    ('F148', 'PRJ', 'number', 'A new iteration field initially creates three iterations.', 'About iteration fields, Introduction, before Adding an iteration field'),
    ('F149', 'PRJ', 'condition', 'Public and internal projects show only issue fields with Public visibility.', 'About issue fields in projects, Issue fields in public and internal projects'),
    ('F150', 'PRJ', 'condition', 'Turning on auto-add does not add existing items just because they already match the filter.', 'Adding items automatically, About automatically adding items'),
    ('F153', 'PRJ', 'rule', 'Deleting a milestone leaves its issues and pull requests intact.', 'Creating and editing milestones for issues and pull requests, Deleting milestones'),
    ('F154', 'PRJ', 'rule', 'Saved replies belong to a personal account and work across repositories and organizations.', 'About saved replies, About saved replies, account scope'),
    ('F156', 'PRJ', 'number', 'GitHub allows up to ten assignees on an issue or pull request.', 'Assigning issues and pull requests to other GitHub users, About issue and pull request assignees'),
    ('F157', 'ADM', 'condition', 'A security key can be added once two-factor authentication is configured with a TOTP mobile app or text messages.', 'About two-factor authentication, Second factor options'),
    ('F159', 'ADM', 'rule', 'For personal GitHub sign-in in a browser with 2FA enabled, a passkey meets both authentication requirements.', 'About passkeys, About passkeys'),
    ('F160', 'ADM', 'rule', 'GitHub supports using a passkey for sudo mode.', 'About passkeys, Additional uses of passkeys'),
    ('F161', 'ADM', 'condition', 'A user with 2FA can upgrade an eligible security key to a passkey.', 'Managing your passkeys, Registering a passkey'),
    ('F162', 'ADM', 'condition', 'Generating a fresh set of recovery codes invalidates the previous set.', 'Configuring two-factor authentication recovery methods, Generating a new set of recovery codes'),
    ('F166', 'ADM', 'role', 'Billing managers can view metered usage for the organization and its repositories.', 'Adding a billing manager to your organization, Billing manager permissions'),
    ('F169', 'ADM', 'role', 'For an enterprise with managed users, its external identity provider provisions GitHub user accounts.', 'About Enterprise Managed Users, Enterprise Managed Users, external identity management and provisioning'),
    ('F174', 'ADM', 'condition', 'When a public repository becomes private, GitHub moves its public forks into a new network.', 'Setting repository visibility, Making a repository private'),
    ('F175', 'ADM', 'rule', 'Protected branches block force pushes by default.', 'About protected branches, Allow force pushes'),
    ('F176', 'ADM', 'rule', 'Collaborators subject to enforced linear history cannot push merge commits to the protected branch.', 'About protected branches, Require linear history'),
    ('F178', 'ADM', 'condition', 'Several rulesets can simultaneously govern one branch.', 'About rulesets, About rule layering'),
    ('F179', 'ADM', 'role', 'Repository read access permits viewing the active rulesets.', 'About rulesets, Reading rulesets'),
    ('F180', 'ADM', 'rule', 'Access permissions flow from parent teams to their child teams.', 'About organization teams, Nested teams'),
    ('F182', 'ADM', 'condition', 'A secret team can neither have a parent team nor contain child teams.', 'Changing team visibility, Secret teams'),
    ('F183', 'ADM', 'condition', 'An outside collaborator cannot join an organization team.', 'Adding outside collaborators to repositories in your organization, About outside collaborators'),
    ('F184', 'ADM', 'rule', 'Organization base permissions do not give outside collaborators access.', 'Setting base permissions for an organization, About base permissions'),
    ('F187', 'COM', 'rule', 'A repository can configure its own sponsor button using .github/FUNDING.yml on the default branch.', 'Displaying a sponsor button in your repository, Configuring the sponsor button'),
    ('F189', 'COM', 'rule', 'For public repositories the community profile checklist looks for files such as CONTRIBUTING and LICENSE in a supported location.', 'About community profiles for public repositories, Using the community profile checklist'),
    ('F190', 'COM', 'rule', "Following a person puts their public activity on the follower's personal dashboard.", 'Following people, About followers'),
    ('F192', 'COM', 'rule', 'Marketplace lists both GitHub Actions and apps.', 'About GitHub Marketplace for apps, Types of tools'),
    ('F194', 'COM', 'condition', 'A public repository is one requirement for publishing an action in GitHub Marketplace.', 'Publishing actions in GitHub Marketplace, Requirements for publishing an action'),
    ('F195', 'COM', 'definition', 'InnerSource applies open source development practices to proprietary software.', 'An introduction to innersource, What is innersource?'),
    ('F196', 'COM', 'condition', 'A topic name is public even when it originates in a private repository.', 'Classifying your repository with topics, Adding topics to your repository'),
    ('F199', 'COM', 'rule', 'A fork lets a contributor propose changes without affecting the upstream repository.', 'Fork a repository, About forks'),
    ('F201', 'GIT', 'rule', 'In GitHub Desktop, reverting creates another commit and keeps the original commit in history.', 'Reverting a commit in GitHub Desktop, Effect on commit history'),
    ('F202', 'ADM', 'role', 'For a project manager running an organization-owned repository without access to sensitive or destructive actions, GitHub recommends the standard Maintain role.', 'Repository roles for an organization, Maintain recommendation'),
    ('F203', 'ADM', 'condition', 'Users of managed accounts cannot edit their profile name or email address on GitHub.', 'About Enterprise Managed Users, How are usernames and profile information managed for EMUs?'),
    ('F204', 'ADM', 'role', 'The GitHub App manager role alone does not authorize installing or uninstalling apps for an organization.', 'Roles in an organization, GitHub App managers'),
    ('F205', 'COM', 'rule', 'A fork of a public repository is public and its visibility cannot be changed independently.', 'Forks, Visibility of forks'),
    ('F206', 'ADM', 'condition', 'An Enterprise Managed Users account on GitHub.com cannot fork an external public repository from outside the enterprise.', 'Abilities and restrictions of managed user accounts, Forks outside the enterprise'),
    ('F207', 'ADM', 'role', 'An organization owner can grant the security manager role to a team or to an individual member.', 'Managing security managers in your organization, Assigning the security manager role'),
    ('F208', 'COM', 'rule', 'GitHub Sponsors accepts sponsorship on behalf of a personal account or an organization for a sponsored organization profile.', 'About GitHub Sponsors, About GitHub Sponsors'),
    ('F211', 'GIT', 'rule', 'To publish all local tags to a named remote, use git push REMOTE-NAME --tags.', 'Pushing commits to a remote repository, Pushing tags'),
    ('F212', 'GIT', 'condition', 'Personal accounts can own unlimited public and private repositories on both GitHub Free and Pro.', 'Types of GitHub accounts, Personal accounts'),
    ('F214', 'REP', 'role', 'Admin permission lets a repository collaborator turn that repository into a template.', 'Creating a template repository, Who can use this feature?'),
    ('F215', 'REP', 'number', 'Pulse uses a seven-day interval until the viewer changes the period.', 'Using Pulse to view a summary of repository activity, Accessing Pulse'),
    ('F216', 'COL', 'rule', 'The subscriptions page offers filtering by repository and notification reason only.', 'Managing your subscriptions, Benefits of unsubscribing from the subscriptions page'),
    ('F217', 'DEV', 'sequence', 'A codespace starts with a shallow clone on the host virtual machine before creation of the development container.', 'Deep dive into GitHub Codespaces, Step 1, VM and storage are assigned to your codespace and Step 2, Dev container is created'),
    ('F218', 'DEV', 'rule', 'A repository can provide different choices of development environments through multiple dev container configurations.', 'What are GitHub Codespaces?, Customizing GitHub Codespaces'),
    ('F219', 'DEV', 'condition', 'A repository minimum machine specification can restrict the available Codespaces machine types.', 'Creating a codespace for a repository, Creating a codespace for a repository, web browser step 4, Configure advanced options, note in step 2'),
    ('F220', 'PRJ', 'condition', 'Removing an organization issue field from a project preserves the field and its existing values.', 'About issue fields in projects, Removing an issue field from a project'),
    ('F221', 'PRJ', 'number', 'A user can create up to 100 saved replies per personal account.', 'About saved replies, Introduction'),
    ('F222', 'ADM', 'rule', 'When active rulesets target the same branch or tag, the strictest version of a repeated rule applies.', 'About rulesets, About rule layering'),
    ('F223', 'COM', 'condition', 'Offering paid plans for an organization-owned Marketplace app requires publisher verification for the organization.', 'About GitHub Marketplace for apps, Apps'),
    ('F224', 'COM', 'condition', 'GitHub may recommend a public repository starred by a user you follow.', 'Following people, About followers'),
    ('F225', 'DEV', 'rule', 'Both Copilot Business and Enterprise include shared AI credits. Enterprise includes more per seat and priority access to new models and features.', 'Plans for GitHub Copilot, Organization and enterprise plans, How the billing models differ'),
    ('F226', 'GIT', 'condition', "When an organization uses SAML SSO with personal accounts, each member's GitHub personal account links to their identity at the identity provider.", 'Types of GitHub accounts, Personal accounts'),
    ('F227', 'GIT', 'rule', 'In GitHub Desktop, the Appearance pane controls tab size when displaying diffs.', 'Committing and reviewing changes to your project in GitHub Desktop, Choosing how to display diffs'),
    ('F228', 'COM', 'condition', 'For the community profile checklist, a Markdown issue template in .github/ISSUE_TEMPLATE on the default branch needs valid name and about keys in its YAML frontmatter.', 'About community profiles for public repositories, Using the community profile checklist as a repository maintainer'),
    ('F229', 'DEV', 'rule', 'Users approve agent mode commands before execution by default. Editor or administrator settings can allow automatic execution.', 'Using agent mode in your IDE, Introduction'),
    ('F230', 'GIT', 'sequence', 'Deleting the branch after merging retains the pull request and commit history.', 'GitHub flow, Delete your branch'),
    ('F231', 'REP', 'sequence', 'When generating from a template, users may copy the default branch alone or all branches.', 'Creating a repository from a template, About repository templates'),
    ('F232', 'GIT', 'sequence', 'After signing in to two accounts in GitHub Mobile, long-press Profile and select the other account.', 'GitHub Mobile, Adding, switching, or signing out of accounts'),
    ('F233', 'DEV', 'sequence', 'In VS Code agent mode, a new prompt can redirect an ongoing task before it finishes.', 'Using agent mode in your IDE, Steering an agent while it works'),
    ('F234', 'COM', 'role', 'In the GitHub InnerSource model, maintainers direct the project and manage daily contributions.', 'An introduction to innersource · GitHub, The anatomy of an innersource project'),
    ('F235', 'ADM', 'number', 'Each child team has one immediate parent even though a parent can have many children.', 'About organization teams, Nested teams'),
    ('F236', 'COM', 'number', 'An action repository requires one root action.yml or action.yaml for Marketplace. Subfolder metadata is not listed automatically.', 'Publishing actions in GitHub Marketplace, Prerequisites'),
    ('F238', 'REP', 'sequence', 'An archived repository and its issues and pull requests remain searchable.', 'Archiving repositories, About repository archival'),
    ('F239', 'COM', 'number', 'A single repository accepts at most 20 topics.', 'Classifying your repository with topics, About topics'),
    ('F241', 'DEV', 'role', 'A managed user account is ineligible for Copilot Free.', 'Getting started with a GitHub Copilot plan, Accessing Copilot Free'),
    ('F242', 'ADM', 'role', 'An organization can require 2FA for its members, billing managers and outside collaborators.', 'About two-factor authentication, Requiring two-factor authentication in your organization'),
    ('F243', 'GIT', 'sequence', 'Start from Current Branch and then choose Pull Requests in GitHub Desktop.', 'Viewing a pull request in GitHub Desktop, Opening a pull request branch in GitHub Desktop'),
    ('F244', 'REP', 'role', 'Write permission allows deleting a file directly from a repository.', 'Deleting files in a repository, Who can use this feature?'),
    ('F245', 'ADM', 'number', 'Assigning the billing manager role alone uses no paid organization licenses.', 'Adding a billing manager to your organization, Adding a billing manager to your organization'),
    ('F246', 'COL', 'condition', 'When an issue moves between repositories, GitHub matches its milestone by both name and due date.', 'Transferring an issue to another repository, Transferring an issue to another repository'),
    ('F247', 'COL', 'role', 'Read does not permit moving a discussion. Triage permits changing between non-poll categories.', 'Managing discussions, Who can use this feature?'),
    ('F248', 'COL', 'number', 'A pull request can have up to ten manually linked issues.', 'Linking a pull request to an issue, Manually linking a pull request to an issue using the pull request sidebar'),
    ('F249', 'COL', 'sequence', 'Using Undo on a duplicate marking adds a timeline event recording that the item was unmarked.', 'Marking issues or pull requests as a duplicate, Unmarking duplicates'),
    ('F250', 'COL', 'number', 'GitHub limits the notifications inbox to 15 custom filters.', 'Inbox filters, Custom filter limitations'),
    ('F251', 'COL', 'number', 'An advanced issue filter supports up to five levels of nested parentheses.', 'Filtering and searching issues and pull requests, Using parentheses for more complicated filters'),
    ('F252', 'REP', 'rule', 'Repository Traffic updates visitor counts hourly.', 'Viewing traffic to a repository, Viewing traffic to a repository'),
    ('F253', 'REP', 'rule', 'A push ruleset that restricts file creation in the root repository also applies to every fork in its network.', 'Creating new files, Creating new files'),
    ('F254', 'REP', 'number', 'The maximum size for an individual file added to a repository through a browser is 25 MiB.', 'About large files on GitHub, File size limits'),
    ('F255', 'PRJ', 'rule', 'Historical charts in GitHub Projects count merged pull requests in the Completed category.', 'About insights for Projects, About historical charts'),
    ('F256', 'PRJ', 'condition', 'Commenting on an issue makes a person eligible to be assigned that issue.', 'Assigning issues and pull requests to other GitHub users, About issue and pull request assignees'),
    ('F257', 'GIT', 'role', 'When organization or enterprise rulesets target branches in a repository, changing the default branch requires an organization or enterprise administrator.', 'Changing the default branch, Prerequisites'),
    ('F258', 'GIT', 'rule', 'A fast-forward merge advances the branch to an existing descendant commit without creating a new merge commit.', 'GitHub glossary, fast-forward'),
    ('F259', 'GIT', 'number', 'A single GitHub organization can own up to 100,000 repositories.', 'About organizations, About feature availability'),
    ('F260', 'ADM', 'number', 'GitHub recommends assigning the organization owner role to at least two people.', 'Roles in an organization, Organization owners'),
    ('F261', 'ADM', 'number', 'By default, an unauthenticated visitor to an enterprise with managed users receives a 404 error.', 'About Enterprise Managed Users, How do managed user accounts authenticate to GitHub?'),
    ('F262', 'ADM', 'role', 'Once a pull request passes all required branch protection checks, a user with repository write access can add it to the merge queue.', 'About protected branches, Require merge queue'),
    ('F263', 'COM', 'number', 'A repository sponsor button can include up to four custom funding URLs.', 'Displaying a sponsor button in your repository, About FUNDING files'),
    ('F264', 'GIT', 'sequence', 'A shared .git-blame-ignore-revs file must be in the repository root.', 'Viewing and understanding files, Ignore commits in the blame view'),
    ('F265', 'GIT', 'sequence', 'A local user.email overrides the global default for future commits in that repository. Existing commits keep the previous address.', 'Setting your commit email address, Setting your email address for a single repository'),
    ('F266', 'GIT', 'sequence', 'For gh pr create, --base names the target and --head names the source branch.', 'Creating a pull request, Creating the pull request'),
    ('F267', 'GIT', 'sequence', 'GitHub Rebase and merge creates new commit IDs and updates committer information even if the base is an ancestor of the head.', 'Pull request merges, Rebase and merge your commits'),
    ('F268', 'DEV', 'number', 'The default idle timeout before a codespace stops is 30 minutes.', 'Understanding the codespace lifecycle, Timeouts for GitHub Codespaces'),
    ('F269', 'REP', 'number', 'When GitHub displays a README, content beyond 500 KiB is truncated.', 'About the repository README file, About READMEs'),
    ('F270', 'COL', 'rule', 'A wiki page takes its title from the filename and its rendering format from the extension.', 'Adding or editing wiki pages, About wiki filenames'),
    ('F271', 'ADM', 'number', 'Each repository can have up to 75 repository rulesets.', 'About rulesets, About rulesets'),
    ('F272', 'DEV', 'sequence', 'In VS Code with default keybindings, pressing Tab accepts the current Copilot inline suggestion.', 'Getting code suggestions in your IDE with GitHub Copilot, Getting code suggestions'),
]

TOPICS = {
    "F001": "Version control and history",
    "F002": "Version control and history",
    "F003": "Version control and history",
    "F004": "Version control and history",
    "F005": "Version control and history",
    "F006": "Version control and history",
    "F007": "Version control and history",
    "F008": "Version control and history",
    "F009": "Version control and history",
    "F010": "Version control and history",
    "F011": "Branches and remote changes",
    "F012": "Branches and remote changes",
    "F013": "Branches and remote changes",
    "F014": "Branches and remote changes",
    "F015": "Branches and remote changes",
    "F018": "Branches and remote changes",
    "F020": "Branches and remote changes",
    "F022": "Branches and remote changes",
    "F023": "Accounts and organizations",
    "F024": "Accounts and organizations",
    "F026": "Accounts and organizations",
    "F027": "Accounts and organizations",
    "F028": "Accounts and organizations",
    "F032": "GitHub flow",
    "F033": "GitHub flow",
    "F034": "GitHub flow",
    "F035": "GitHub flow",
    "F036": "GitHub flow",
    "F037": "GitHub flow",
    "F038": "GitHub flow",
    "F039": "Markdown",
    "F040": "Markdown",
    "F041": "Markdown",
    "F042": "Markdown",
    "F043": "Markdown",
    "F044": "Markdown",
    "F045": "Markdown",
    "F046": "Markdown",
    "F047": "Markdown",
    "F048": "Markdown",
    "F050": "Desktop and Mobile",
    "F052": "Desktop and Mobile",
    "F053": "Desktop and Mobile",
    "F055": "Desktop and Mobile",
    "F057": "Key repository files",
    "F058": "Key repository files",
    "F060": "Key repository files",
    "F061": "Key repository files",
    "F062": "Key repository files",
    "F064": "Key repository files",
    "F066": "Templates and maintenance",
    "F067": "Templates and maintenance",
    "F068": "Templates and maintenance",
    "F069": "Templates and maintenance",
    "F070": "Templates and maintenance",
    "F072": "Managing files",
    "F074": "Managing files",
    "F075": "Managing files",
    "F077": "Managing files",
    "F078": "Repository insights and stars",
    "F079": "Repository insights and stars",
    "F081": "Repository insights and stars",
    "F083": "Repository insights and stars",
    "F085": "Issues, discussions and pull requests",
    "F086": "Issues, discussions and pull requests",
    "F087": "Issues, discussions and pull requests",
    "F089": "Issues, discussions and pull requests",
    "F090": "Issues, discussions and pull requests",
    "F093": "Links, filters and templates",
    "F095": "Links, filters and templates",
    "F096": "Links, filters and templates",
    "F097": "Links, filters and templates",
    "F100": "Links, filters and templates",
    "F102": "Notifications",
    "F104": "Notifications",
    "F105": "Notifications",
    "F106": "Gists, wikis and Pages",
    "F107": "Gists, wikis and Pages",
    "F108": "Gists, wikis and Pages",
    "F109": "Gists, wikis and Pages",
    "F110": "Gists, wikis and Pages",
    "F111": "Gists, wikis and Pages",
    "F113": "GitHub Actions",
    "F114": "GitHub Actions",
    "F115": "GitHub Actions",
    "F116": "GitHub Actions",
    "F117": "GitHub Actions",
    "F118": "GitHub Actions",
    "F119": "GitHub Actions",
    "F120": "Copilot assistance and plans",
    "F122": "Copilot assistance and plans",
    "F123": "Copilot assistance and plans",
    "F124": "Copilot assistance and plans",
    "F125": "Copilot assistance and plans",
    "F128": "Codespaces and containers",
    "F130": "Codespaces and containers",
    "F131": "Codespaces and containers",
    "F133": "Codespaces and containers",
    "F134": "Codespaces and containers",
    "F136": "Browser editor",
    "F137": "Browser editor",
    "F138": "Browser editor",
    "F139": "Browser editor",
    "F140": "Browser editor",
    "F141": "Project layouts and insights",
    "F142": "Project layouts and insights",
    "F143": "Project layouts and insights",
    "F144": "Project layouts and insights",
    "F145": "Project layouts and insights",
    "F147": "Fields and automation",
    "F148": "Fields and automation",
    "F149": "Fields and automation",
    "F150": "Fields and automation",
    "F153": "Milestones, replies and assignees",
    "F154": "Milestones, replies and assignees",
    "F156": "Milestones, replies and assignees",
    "F157": "Account protection",
    "F159": "Account protection",
    "F160": "Account protection",
    "F161": "Account protection",
    "F162": "Account protection",
    "F166": "Repository and organization roles",
    "F169": "Enterprise identity and policy",
    "F174": "Visibility and branch protections",
    "F175": "Visibility and branch protections",
    "F176": "Visibility and branch protections",
    "F178": "Visibility and branch protections",
    "F179": "Visibility and branch protections",
    "F180": "Teams and external access",
    "F182": "Teams and external access",
    "F183": "Teams and external access",
    "F184": "Teams and external access",
    "F187": "Open source and sponsorship",
    "F189": "Open source and sponsorship",
    "F190": "Following and Marketplace",
    "F192": "Following and Marketplace",
    "F194": "Following and Marketplace",
    "F195": "InnerSource and discovery",
    "F196": "InnerSource and discovery",
    "F199": "InnerSource and discovery",
    "F201": "Desktop and Mobile",
    "F202": "Repository and organization roles",
    "F203": "Enterprise identity and policy",
    "F204": "Repository and organization roles",
    "F205": "InnerSource and discovery",
    "F206": "Enterprise identity and policy",
    "F207": "Repository and organization roles",
    "F208": "Open source and sponsorship",
    "F211": "Branches and remote changes",
    "F212": "Accounts and organizations",
    "F214": "Templates and maintenance",
    "F215": "Repository insights and stars",
    "F216": "Notifications",
    "F217": "Codespaces and containers",
    "F218": "Codespaces and containers",
    "F219": "Codespaces and containers",
    "F220": "Fields and automation",
    "F221": "Milestones, replies and assignees",
    "F222": "Visibility and branch protections",
    "F223": "Following and Marketplace",
    "F224": "Following and Marketplace",
    "F225": "Copilot assistance and plans",
    "F226": "Accounts and organizations",
    "F227": "Desktop and Mobile",
    "F228": "Open source and sponsorship",
    "F229": "Copilot assistance and plans",
    "F230": "GitHub flow",
    "F231": "Templates and maintenance",
    "F232": "Desktop and Mobile",
    "F233": "Copilot assistance and plans",
    "F234": "InnerSource and discovery",
    "F235": "Teams and external access",
    "F236": "Following and Marketplace",
    "F238": "Templates and maintenance",
    "F239": "InnerSource and discovery",
    "F241": "Copilot assistance and plans",
    "F242": "Account protection",
    "F243": "Desktop and Mobile",
    "F244": "Managing files",
    "F245": "Repository and organization roles",
    "F246": "Issues, discussions and pull requests",
    "F247": "Issues, discussions and pull requests",
    "F248": "Links, filters and templates",
    "F249": "Issues, discussions and pull requests",
    "F250": "Notifications",
    "F251": "Links, filters and templates",
    "F252": "Repository insights and stars",
    "F253": "Managing files",
    "F254": "Managing files",
    "F255": "Project layouts and insights",
    "F256": "Milestones, replies and assignees",
    "F257": "Branches and remote changes",
    "F258": "Branches and remote changes",
    "F259": "Accounts and organizations",
    "F260": "Repository and organization roles",
    "F261": "Enterprise identity and policy",
    "F262": "Visibility and branch protections",
    "F263": "Open source and sponsorship",
    "F264": "Version control and history",
    "F265": "Version control and history",
    "F266": "GitHub flow",
    "F267": "GitHub flow",
    "F268": "Codespaces and containers",
    "F269": "Key repository files",
    "F270": "Gists, wikis and Pages",
    "F271": "Visibility and branch protections",
    "F272": "Copilot assistance and plans"
}

EVIDENCE = {
    "F001": {
        "url": "https://learn.microsoft.com/en-us/devops/develop/git/what-is-version-control",
        "edition": "Microsoft Learn English documentation, 2026-12-27",
        "locator": "Keep a history",
        "quote": "History lets anyone base work from any version of code, such as to fix a bug in a previous release."
    },
    "F002": {
        "url": "https://learn.microsoft.com/en-us/devops/develop/git/what-is-git",
        "edition": "Microsoft Learn English documentation, 2026-12-27",
        "locator": "Introduction",
        "quote": "Developers commit their work locally, and then sync their copy of the repository with the copy on the server."
    },
    "F003": {
        "url": "https://docs.github.com/en/get-started/start-your-journey/what-is-github",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "GitHub and Git",
        "quote": "GitHub builds on Git by hosting your Git projects, called repositories, in the cloud"
    },
    "F004": {
        "url": "https://docs.github.com/en/get-started/learning-about-github/github-glossary",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "repository",
        "quote": "A repository contains all of the project files (including documentation), and stores each file's revision history."
    },
    "F005": {
        "url": "https://docs.github.com/en/pull-requests/reference/commits",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "About commits",
        "quote": "Git assigns each commit a unique ID, called a SHA or hash"
    },
    "F006": {
        "url": "https://docs.github.com/en/get-started/using-git/about-git",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Basic Git commands",
        "quote": "git status shows the status of changes as untracked, modified, or staged."
    },
    "F007": {
        "url": "https://docs.github.com/en/get-started/using-git/about-git",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Basic Git commands",
        "quote": "git add stages a change."
    },
    "F008": {
        "url": "https://learn.microsoft.com/en-us/azure/devops/repos/git/commits?view=azure-devops",
        "edition": "Microsoft Learn English documentation, 2026-12-27",
        "locator": "What's in a commit",
        "quote": "Each commit includes the following information: A snapshot of all tracked files in your repo at the time of the commit."
    },
    "F009": {
        "url": "https://docs.github.com/en/repositories/working-with-files/using-files/viewing-and-understanding-files",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Viewing the line-by-line revision history for a file",
        "quote": "Within the blame view, you can view the line-by-line revision history for an entire file."
    },
    "F010": {
        "url": "https://docs.github.com/en/account-and-profile/how-tos/email-preferences/setting-your-commit-email-address",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Setting your email address for a single repository",
        "quote": "GitHub uses the email address set in your local Git configuration to associate commits pushed from the command line with your account on GitHub."
    },
    "F011": {
        "url": "https://docs.github.com/en/get-started/learning-about-github/github-glossary",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "branch",
        "quote": "A branch is a parallel version of a repository."
    },
    "F012": {
        "url": "https://learn.microsoft.com/en-us/azure/devops/repos/git/create-branch?view=azure-devops",
        "edition": "Microsoft Learn English documentation, 2026-12-27",
        "locator": "Create a new branch, Git Command Line",
        "quote": "To create a new branch, use the git branch command. This command doesn't switch your current branch to the new branch."
    },
    "F013": {
        "url": "https://learn.microsoft.com/en-us/azure/devops/repos/git/command-prompt?view=azure-devops",
        "edition": "Microsoft Learn English documentation, 2026-12-27",
        "locator": "Branches, Git command line",
        "quote": "Create and switch to a new branch git checkout -b branchname"
    },
    "F014": {
        "url": "https://docs.github.com/en/repositories/creating-and-managing-repositories/cloning-a-repository",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Introduction",
        "quote": "You can clone your repository to create a local copy on your computer"
    },
    "F015": {
        "url": "https://learn.microsoft.com/en-us/azure/devops/repos/git/clone?view=azure-devops",
        "edition": "Microsoft Learn English documentation, 2026-12-27",
        "locator": "Clone any Git repo, Git Command Line",
        "quote": "When you clone a remote repository, Git assigns the alias origin as shorthand for the URL of the remote repo you cloned."
    },
    "F018": {
        "url": "https://learn.microsoft.com/en-us/azure/devops/repos/git/pulling?view=azure-devops",
        "edition": "Microsoft Learn English documentation, 2026-12-27",
        "locator": "Introduction, Git commands",
        "quote": "Git pull performs a fetch and then a merge or rebase"
    },
    "F020": {
        "url": "https://docs.github.com/en/get-started/using-git/pushing-commits-to-a-remote-repository",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Introduction",
        "quote": "Use git push to push commits made on your local branch to a remote repository."
    },
    "F022": {
        "url": "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-branches-in-your-repository/changing-the-default-branch",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "About changing the default branch",
        "quote": "The default branch is the base branch for pull requests and code commits."
    },
    "F023": {
        "url": "https://docs.github.com/en/get-started/learning-about-github/types-of-github-accounts",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Organization accounts",
        "quote": "you cannot sign in to an organization. Instead, each person signs in to their user account"
    },
    "F024": {
        "url": "https://docs.github.com/en/get-started/learning-about-github/types-of-github-accounts",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Organization accounts",
        "quote": "Each user can be a member of multiple organizations."
    },
    "F026": {
        "url": "https://docs.github.com/en/organizations/managing-organization-settings/converting-an-organization-into-a-user",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Introduction",
        "quote": "It's not possible to convert an organization into a personal account, but you can create a new personal account and transfer the organization's repositories"
    },
    "F027": {
        "url": "https://docs.github.com/en/account-and-profile/how-tos/account-management/creating-an-account-on-github",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Signing up for a new personal account",
        "quote": "You can't sign up for a personal account with an email address that's already verified for a managed user account."
    },
    "F028": {
        "url": "https://docs.github.com/en/organizations/collaborating-with-groups-in-organizations/about-organizations",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Organizations and enterprise accounts",
        "quote": "Enterprise accounts are a feature of GitHub Enterprise Cloud that allow owners to centrally manage policy and billing for multiple organizations."
    },
    "F032": {
        "url": "https://docs.github.com/en/get-started/using-github/github-flow",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Make changes",
        "quote": "Ideally, each commit contains an isolated, complete change."
    },
    "F033": {
        "url": "https://docs.github.com/en/get-started/using-github/hello-world",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Step 4: Open a pull request",
        "quote": "As soon as you make a commit, you can open a pull request and start a discussion, even before the code is finished."
    },
    "F034": {
        "url": "https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/creating-a-pull-request",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Making changes to files in your pull request",
        "quote": "After you open your pull request, you can continue changing files by adding new commits to your head branch."
    },
    "F035": {
        "url": "https://learn.microsoft.com/en-us/training/modules/introduction-to-github/3-components-of-github-flow",
        "edition": "Microsoft Learn English documentation, 2026-12-27",
        "locator": "What are pull requests?",
        "quote": "the pull request's source branch (the compare branch) is merged into the base branch."
    },
    "F036": {
        "url": "https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/keeping-your-pull-request-in-sync-with-the-base-branch",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "About keeping your pull request in sync",
        "quote": "you can update by merging the base branch into your head branch or by rebasing your changes onto the latest base branch."
    },
    "F037": {
        "url": "https://docs.github.com/en/pull-requests/reference/pull-request-merges",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Strategy and result table",
        "quote": "Squash and merge Combines all commits in the pull request into a single commit on the base branch."
    },
    "F038": {
        "url": "https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/merging-a-pull-request",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "About pull request merges",
        "quote": "The repository may automatically delete the head branch after merging."
    },
    "F039": {
        "url": "https://learn.microsoft.com/en-us/training/modules/communicate-using-markdown/2-what-is-markdown",
        "edition": "Microsoft Learn English documentation, 2026-12-27",
        "locator": "Declare headings",
        "quote": "Just use one # for each heading level from 1 to 6."
    },
    "F040": {
        "url": "https://learn.microsoft.com/en-us/training/modules/communicate-using-markdown/2-what-is-markdown",
        "edition": "Microsoft Learn English documentation, 2026-12-27",
        "locator": "Emphasize text",
        "quote": "Create bold text by using two asterisks (**) or two underscores (__)."
    },
    "F041": {
        "url": "https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Quoting text",
        "quote": "You can quote text with a >."
    },
    "F042": {
        "url": "https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Quoting code",
        "quote": "You can call out code or a command within a sentence with single backticks."
    },
    "F043": {
        "url": "https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-and-highlighting-code-blocks",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Syntax highlighting",
        "quote": "You can add an optional language identifier to enable syntax highlighting in your fenced code block."
    },
    "F044": {
        "url": "https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/organizing-information-with-tables",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Formatting content within your table",
        "quote": "To include a pipe | as content within your cell, use a \\ before the pipe"
    },
    "F045": {
        "url": "https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/organizing-information-with-collapsed-sections",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Creating a collapsed section",
        "quote": "Within the <details> block, use the <summary> tag to let readers know what is inside."
    },
    "F046": {
        "url": "https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/autolinked-references-and-urls",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Issues and pull requests",
        "quote": "If you reference an issue, pull request, or discussion in a list, the reference will unfurl to show the title and state instead."
    },
    "F047": {
        "url": "https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/about-tasklists",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Creating tasklists",
        "quote": "To create a task list, preface list items with a hyphen and space followed by [ ]. To mark a task as complete, use [x]."
    },
    "F048": {
        "url": "https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Creating Mermaid diagrams",
        "quote": "To create a Mermaid diagram, add Mermaid syntax inside a fenced code block with the mermaid language identifier."
    },
    "F050": {
        "url": "https://docs.github.com/en/desktop/making-changes-in-a-branch/committing-and-reviewing-changes-to-your-project-in-github-desktop",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Creating a partial commit",
        "quote": "The lines that are still highlighted in blue will be included in the commit."
    },
    "F052": {
        "url": "https://docs.github.com/en/desktop/working-with-your-remote-repository-on-github-or-github-enterprise/viewing-a-pull-request-in-github-desktop",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Introduction",
        "quote": "You can open a pull request branch in GitHub Desktop to view the commit history, run checks, or make changes."
    },
    "F053": {
        "url": "https://docs.github.com/en/get-started/using-github/github-mobile",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "About GitHub Mobile",
        "quote": "With GitHub Mobile you can: Manage, triage, and clear notifications Read, review, and collaborate on issues and pull requests Edit files in pull requests"
    },
    "F055": {
        "url": "https://docs.github.com/en/search-github/github-code-search/using-github-code-search",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Using GitHub code search on GitHub Mobile",
        "quote": "Code search on GitHub Mobile uses the same syntax as code search on GitHub."
    },
    "F057": {
        "url": "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "About READMEs",
        "quote": "If a repository contains more than one README file, then the file shown is chosen from locations in the following order: the .github directory"
    },
    "F058": {
        "url": "https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/setting-guidelines-for-repository-contributors",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Adding a CONTRIBUTING.md file",
        "quote": "Contributing guidelines filenames are not case sensitive."
    },
    "F060": {
        "url": "https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/creating-a-default-community-health-file",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Supported file types",
        "quote": "You cannot create a default license file."
    },
    "F061": {
        "url": "https://docs.github.com/en/code-security/how-tos/report-and-fix-vulnerabilities/configure-vulnerability-reporting/add-security-policy",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Adding a security policy to your repository",
        "quote": "In the new SECURITY.md file, add information about supported versions of your project and how to report a vulnerability."
    },
    "F062": {
        "url": "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "CODEOWNERS file location",
        "quote": "For code owners to receive review requests, the CODEOWNERS file must be on the base branch of the pull request."
    },
    "F064": {
        "url": "https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/creating-a-default-community-health-file",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "About default community health files",
        "quote": "You can add default community health files to a repository called .github. The .github repository must be public."
    },
    "F066": {
        "url": "https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-template-repository",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Creating a template repository",
        "quote": "Your template repository cannot include files stored using Git LFS."
    },
    "F067": {
        "url": "https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-repository-from-a-template",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Who can use this feature?",
        "quote": "Anyone with read access to a template repository can create a repository from that template."
    },
    "F068": {
        "url": "https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-repository-from-a-template",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "About repository templates",
        "quote": "Branches created from a template have unrelated histories"
    },
    "F069": {
        "url": "https://docs.github.com/en/repositories/archiving-a-github-repository/archiving-repositories",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "About repository archival",
        "quote": "Once a repository is archived, you cannot add or remove collaborators or teams."
    },
    "F070": {
        "url": "https://docs.github.com/en/repositories/creating-and-managing-repositories/restoring-a-deleted-repository",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "About repository restoration",
        "quote": "Restoring a repository will not restore team permissions."
    },
    "F072": {
        "url": "https://docs.github.com/en/repositories/working-with-files/managing-files/creating-new-files",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Creating new files",
        "quote": "In the file name field, type the name and extension for the file. To create subdirectories, type the / directory separator."
    },
    "F074": {
        "url": "https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "File size limits",
        "quote": "GitHub blocks files larger than 100 MiB. To track files beyond this limit, you must use Git Large File Storage (Git LFS)."
    },
    "F075": {
        "url": "https://docs.github.com/en/repositories/working-with-files/managing-files/moving-a-file-to-a-new-location",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Moving a file to a new location on GitHub",
        "quote": "place your cursor at the beginning of the filename field, then either type ../ to jump up one full directory level"
    },
    "F077": {
        "url": "https://docs.github.com/en/repositories/working-with-files/managing-files/deleting-files-in-a-repository",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "About file and directory deletion",
        "quote": "If the file or directory you deleted contains sensitive data, the data will still be available in the repository's Git history."
    },
    "F078": {
        "url": "https://docs.github.com/en/repositories/viewing-activity-and-data-for-your-repository/using-pulse-to-view-a-summary-of-repository-activity",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "About Pulse",
        "quote": "Pulse includes a list of open and merged pull requests, open and closed issues"
    },
    "F079": {
        "url": "https://docs.github.com/en/repositories/viewing-activity-and-data-for-your-repository/viewing-traffic-to-a-repository",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Viewing traffic to a repository",
        "quote": "Anyone with push access to a repository can view its traffic, including full clones (not fetches)"
    },
    "F081": {
        "url": "https://docs.github.com/en/get-started/exploring-projects-on-github/saving-repositories-with-stars",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "About stars",
        "quote": "You can star repositories and topics to discover similar projects on GitHub."
    },
    "F083": {
        "url": "https://docs.github.com/en/copilot/how-tos/administer-copilot/view-repository-insights",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Prerequisites",
        "quote": "Repository insights is available for organization-owned repositories. You need read access to the repository."
    },
    "F085": {
        "url": "https://docs.github.com/en/issues/tracking-your-work-with-issues/administering-issues/pinning-an-issue-to-your-repository",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Pinning an issue to your repository",
        "quote": "You can pin up to three important issues above the issues list in your repository."
    },
    "F086": {
        "url": "https://docs.github.com/en/issues/tracking-your-work-with-issues/administering-issues/transferring-an-issue-to-another-repository",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Transferring an issue to another repository",
        "quote": "You can only transfer issues between repositories owned by the same user or organization account."
    },
    "F087": {
        "url": "https://docs.github.com/en/issues/tracking-your-work-with-issues/administering-issues/marking-issues-or-pull-requests-as-a-duplicate",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Marking duplicates",
        "quote": "issue or pull request as a duplicate, type \"Duplicate of\" followed by an issue or pull request number in the body of a new comment."
    },
    "F089": {
        "url": "https://docs.github.com/en/discussions/managing-discussions-for-your-community/managing-discussions",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Changing the category for a discussion",
        "quote": "It's not possible to move a discussion to or from the polls category."
    },
    "F090": {
        "url": "https://docs.github.com/en/pull-requests/reference/pull-request-reviews",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Pull request reviews",
        "quote": "Anyone with read access can review and comment on proposed changes"
    },
    "F093": {
        "url": "https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "About linked issues and pull requests",
        "quote": "The special keywords in a pull request description are interpreted only when the pull request targets the repository's default branch."
    },
    "F095": {
        "url": "https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/filtering-and-searching-issues-and-pull-requests",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "About search terms",
        "quote": "To filter issues using logical OR, use the comma syntax: label:\"bug\",\"wip\"."
    },
    "F096": {
        "url": "https://docs.github.com/en/search-github/searching-on-github/searching-issues-and-pull-requests",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Search by pull request review status and reviewer",
        "quote": "type:pr user-review-requested:@me matches pull requests that you have directly been asked to review."
    },
    "F097": {
        "url": "https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/about-issue-and-pull-request-templates",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Issue templates",
        "quote": "Issue templates are stored on the repository's default branch, in a hidden .github/ISSUE_TEMPLATE directory."
    },
    "F100": {
        "url": "https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/creating-a-pull-request-template-for-your-repository",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Adding a pull request template",
        "quote": "You can also store multiple pull request templates in a PULL_REQUEST_TEMPLATE subdirectory within the root or docs/ directories."
    },
    "F102": {
        "url": "https://docs.github.com/en/subscriptions-and-notifications/how-tos/managing-subscriptions-for-activity-on-github/managing-your-subscriptions",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Benefits of unsubscribing from the subscriptions page",
        "quote": "The subscriptions page shows only threads you have manually subscribed to."
    },
    "F104": {
        "url": "https://docs.github.com/en/subscriptions-and-notifications/how-tos/viewing-and-triaging-notifications/triaging-a-single-notification",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Saving a single notification",
        "quote": "If your saved notification is older than 3 months and becomes unsaved, the notification will disappear from your inbox within a day."
    },
    "F105": {
        "url": "https://docs.github.com/en/subscriptions-and-notifications/reference/inbox-filters",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Supported reason: queries",
        "quote": "to see notifications when you (or a team you're on) is requested to review a pull request, use reason:review-requested."
    },
    "F106": {
        "url": "https://docs.github.com/en/get-started/writing-on-github/editing-and-sharing-content-with-gists/creating-gists",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "About gists",
        "quote": "If you send the URL of a secret gist to a friend, they'll be able to see it."
    },
    "F107": {
        "url": "https://docs.github.com/en/get-started/writing-on-github/editing-and-sharing-content-with-gists/forking-and-cloning-gists",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Forking and cloning gists",
        "quote": "Gists are actually Git repositories, which means that you can fork or clone any gist, even if you aren't the original author."
    },
    "F108": {
        "url": "https://docs.github.com/en/communities/documenting-your-project-with-wikis/about-wikis",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "About wikis",
        "quote": "By default, only people with write access to your repository can make changes to wikis"
    },
    "F109": {
        "url": "https://docs.github.com/en/communities/documenting-your-project-with-wikis/adding-or-editing-wiki-pages",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Cloning wikis to your computer",
        "quote": "branches when working on wikis, but only changes pushed to the default branch will be made live and available to your readers."
    },
    "F110": {
        "url": "https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Creating your site",
        "quote": "GitHub Pages will look for an index.html, index.md, or README.md file as the entry file for your site."
    },
    "F111": {
        "url": "https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Who can use this feature?",
        "quote": "People with admin or maintainer permissions for a repository can configure a publishing source for a GitHub Pages site."
    },
    "F113": {
        "url": "https://docs.github.com/en/actions/get-started/quickstart",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Creating your first workflow",
        "quote": "For GitHub to discover any GitHub Actions workflows in your repository, you must save the workflow files in a directory called .github/workflows."
    },
    "F114": {
        "url": "https://docs.github.com/en/actions/concepts/workflows-and-actions/workflows",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Workflow triggers",
        "quote": "Workflow triggers are defined with the on key."
    },
    "F115": {
        "url": "https://docs.github.com/en/actions/get-started/understand-github-actions",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Jobs",
        "quote": "by default, jobs have no dependencies and run in parallel."
    },
    "F116": {
        "url": "https://docs.github.com/en/actions/get-started/understand-github-actions",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Runners",
        "quote": "Each runner can run a single job at a time."
    },
    "F117": {
        "url": "https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Configuring a workflow to run manually",
        "quote": "To run a workflow manually, the workflow must be configured to run on the workflow_dispatch event."
    },
    "F118": {
        "url": "https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/run-job-variations",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "About matrix strategies",
        "quote": "you can use a matrix strategy to test your code in multiple versions of a language or on multiple operating systems."
    },
    "F119": {
        "url": "https://docs.github.com/en/actions/concepts/workflows-and-actions/workflow-artifacts",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "About workflow artifacts",
        "quote": "you can use artifacts to save your build and test output after a workflow run has ended."
    },
    "F120": {
        "url": "https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/copilot-for-common-tasks/get-ide-code-suggestions",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Visual Studio Code, Getting code suggestions",
        "quote": "You can also describe something you want to do using natural language within a comment, and Copilot will suggest the code to accomplish your goal."
    },
    "F122": {
        "url": "https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/use-copilot-agents/use-agent-mode",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Introduction",
        "quote": "In agent mode, Copilot takes a high-level task, decides which files to change, makes the edits, and runs commands as needed"
    },
    "F123": {
        "url": "https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent/use-cloud-agent-on-github",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Assigning an issue to Copilot",
        "quote": "by assigning the issue to Copilot. Copilot will start working on the task, raise a pull request"
    },
    "F124": {
        "url": "https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/chat-with-copilot/change-the-chat-model",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Introduction, before Changing the AI model",
        "quote": "Changing the model used by Copilot Chat does not affect the model used for Copilot inline suggestions."
    },
    "F125": {
        "url": "https://docs.github.com/en/copilot/how-tos/manage-your-account/get-started-with-a-copilot-plan",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Accessing Copilot Free",
        "quote": "Copilot Free isn't available: You have a managed user account. You are assigned a Copilot seat through an organization."
    },
    "F128": {
        "url": "https://docs.github.com/en/codespaces/about-codespaces/what-are-codespaces",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Introduction",
        "quote": "Regardless of your local operating system, your codespace will run in a Linux environment."
    },
    "F130": {
        "url": "https://docs.github.com/en/codespaces/developing-in-a-codespace/creating-a-codespace-for-a-repository",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "About creating a codespace for a repository",
        "quote": "You can create more than one codespace per repository or even per branch."
    },
    "F131": {
        "url": "https://docs.github.com/en/codespaces/about-codespaces/understanding-the-codespace-lifecycle",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Rebuilding a codespace",
        "quote": "You can rebuild your codespace to implement changes you've made to your dev container configuration."
    },
    "F133": {
        "url": "https://docs.github.com/en/codespaces/about-codespaces/deep-dive",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "About the directory structure of a codespace",
        "quote": "When you create a codespace, your repository is cloned into the /workspaces directory in your codespace."
    },
    "F134": {
        "url": "https://docs.github.com/en/codespaces/developing-in-a-codespace/forwarding-ports-in-your-codespace",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Using HTTPS forwarding",
        "quote": "If you update a port with public visibility to use HTTPS, the port's visibility will automatically change to private."
    },
    "F136": {
        "url": "https://docs.github.com/en/get-started/accessibility/keyboard-shortcuts",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Source code editing, > row",
        "quote": "> Opens a repository or pull request in the github.dev editor, in a new browser tab."
    },
    "F137": {
        "url": "https://docs.github.com/en/get-started/accessibility/keyboard-shortcuts",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Source code editing, > row",
        "quote": "You must be signed in to use the editor."
    },
    "F138": {
        "url": "https://docs.github.com/en/codespaces/the-githubdev-web-based-editor",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "About VS Code for the Web",
        "quote": "saved in the browser’s local storage until you commit it."
    },
    "F139": {
        "url": "https://docs.github.com/en/codespaces/the-githubdev-web-based-editor",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Codespaces and VS Code for the Web, Compute row",
        "quote": "There is no associated compute"
    },
    "F140": {
        "url": "https://docs.github.com/en/codespaces/the-githubdev-web-based-editor",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Using source control",
        "quote": "you can switch branches without needing to stash changes."
    },
    "F141": {
        "url": "https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/about-projects",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Staying up-to-date",
        "quote": "change an assignee in your project and that change is shown in your issue."
    },
    "F142": {
        "url": "https://docs.github.com/en/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/customizing-the-table-layout",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Grouping by field values",
        "quote": "You cannot group by title, labels, reviewers, or linked pull requests."
    },
    "F143": {
        "url": "https://docs.github.com/en/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/customizing-the-board-layout",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Setting a limit on the number of items in a column",
        "quote": "Setting a limit does not restrict anyone from adding cards that would exceed the column's limit"
    },
    "F144": {
        "url": "https://docs.github.com/en/issues/planning-and-tracking-with-projects/customizing-views-in-your-project/customizing-the-roadmap-layout",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Setting the start and target date fields",
        "quote": "You can set the date or iteration fields that your roadmap will use to position items."
    },
    "F145": {
        "url": "https://docs.github.com/en/issues/planning-and-tracking-with-projects/viewing-insights-from-your-project/about-insights-for-projects",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Introduction, before About current charts",
        "quote": "Insights does not track items you have archived or deleted."
    },
    "F147": {
        "url": "https://docs.github.com/en/issues/using-labels-and-milestones-to-track-work/managing-labels",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "About labels",
        "quote": "Addition, modification, or deletion of labels in one repository has no effect on labels belonging to other repositories."
    },
    "F148": {
        "url": "https://docs.github.com/en/issues/planning-and-tracking-with-projects/understanding-fields/about-iteration-fields",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Introduction, before Adding an iteration field",
        "quote": "When you first create an iteration field, three iterations are automatically created."
    },
    "F149": {
        "url": "https://docs.github.com/en/issues/planning-and-tracking-with-projects/understanding-fields/about-issue-fields",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Issue fields in public and internal projects",
        "quote": "Only fields with Public visibility appear in public and internal projects. Restricted fields are hidden."
    },
    "F150": {
        "url": "https://docs.github.com/en/issues/planning-and-tracking-with-projects/automating-your-project/adding-items-automatically",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "About automatically adding items",
        "quote": "When you enable the auto-add workflow, existing items matching your criteria will not be added."
    },
    "F153": {
        "url": "https://docs.github.com/en/issues/using-labels-and-milestones-to-track-work/creating-and-editing-milestones-for-issues-and-pull-requests",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Deleting milestones",
        "quote": "When you delete milestones, issues and pull requests are not affected."
    },
    "F154": {
        "url": "https://docs.github.com/en/get-started/writing-on-github/working-with-saved-replies/about-saved-replies",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "About saved replies, account scope",
        "quote": "Saved replies are tied to your personal account. Once they're created, you'll be able to use them across repositories and organizations."
    },
    "F156": {
        "url": "https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/assigning-issues-and-pull-requests-to-other-github-users",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "About issue and pull request assignees",
        "quote": "Both issues and pull requests support up to 10 assignees."
    },
    "F157": {
        "url": "https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/about-two-factor-authentication",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Second factor options",
        "quote": "After you configure 2FA, using a time-based one-time password (TOTP) mobile app, or via text message, you can add a security key"
    },
    "F159": {
        "url": "https://docs.github.com/en/authentication/authenticating-with-a-passkey/about-passkeys",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "About passkeys",
        "quote": "If you use two-factor authentication (2FA), passkeys satisfy both password and 2FA requirements"
    },
    "F160": {
        "url": "https://docs.github.com/en/authentication/authenticating-with-a-passkey/about-passkeys",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Additional uses of passkeys",
        "quote": "You can also use passkeys for sudo mode"
    },
    "F161": {
        "url": "https://docs.github.com/en/authentication/authenticating-with-a-passkey/managing-your-passkeys",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Registering a passkey",
        "quote": "For 2FA users, you can upgrade existing eligible security keys into passkeys."
    },
    "F162": {
        "url": "https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/configuring-two-factor-authentication-recovery-methods",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Generating a new set of recovery codes",
        "quote": "Generating a new set of recovery codes will invalidate any codes you previously generated."
    },
    "F166": {
        "url": "https://docs.github.com/en/organizations/managing-peoples-access-to-your-organization-with-roles/adding-a-billing-manager-to-your-organization",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Billing manager permissions",
        "quote": "Billing managers can: View all metered usage for your organization and its repositories."
    },
    "F169": {
        "url": "https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/enterprise-managed-users",
        "edition": "GitHub Enterprise Cloud documentation, 2026-12-27",
        "locator": "Enterprise Managed Users, external identity management and provisioning",
        "quote": "external identity management system, or IdP: Your IdP provisions new user accounts"
    },
    "F174": {
        "url": "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/setting-repository-visibility",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Making a repository private",
        "quote": "Making a repository private GitHub will detach public forks of the public repository and put them into a new network."
    },
    "F175": {
        "url": "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Allow force pushes",
        "quote": "By default, GitHub blocks force pushes on all protected branches."
    },
    "F176": {
        "url": "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Require linear history",
        "quote": "Enforcing a linear commit history prevents collaborators from pushing merge commits to the branch."
    },
    "F178": {
        "url": "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "About rule layering",
        "quote": "Multiple rulesets can apply to the same branch at the same time"
    },
    "F179": {
        "url": "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Reading rulesets",
        "quote": "Anyone with read access to a repository can view its active rulesets."
    },
    "F180": {
        "url": "https://docs.github.com/en/organizations/organizing-members-into-teams/about-teams",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Nested teams",
        "quote": "Child teams inherit the parent's access permissions"
    },
    "F182": {
        "url": "https://docs.github.com/en/organizations/organizing-members-into-teams/changing-team-visibility",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Secret teams",
        "quote": "Secret teams cannot be nested under parent teams or have child teams."
    },
    "F183": {
        "url": "https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-outside-collaborators/adding-outside-collaborators-to-repositories-in-your-organization",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "About outside collaborators",
        "quote": "Outside collaborators cannot be added to a team, team membership is restricted to members of the organization."
    },
    "F184": {
        "url": "https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/setting-base-permissions-for-an-organization",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "About base permissions",
        "quote": "Base permissions do not apply to outside collaborators."
    },
    "F187": {
        "url": "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/displaying-a-sponsor-button-in-your-repository",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Configuring the sponsor button",
        "quote": "You can configure your sponsor button by editing a FUNDING.yml file in your repository's .github folder, on the default branch."
    },
    "F189": {
        "url": "https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/about-community-profiles-for-public-repositories",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Using the community profile checklist",
        "quote": "community profile checklist checks to see if a project includes recommended community health files, such as README, CODE_OF_CONDUCT, LICENSE, or CONTRIBUTING, in a supported location."
    },
    "F190": {
        "url": "https://docs.github.com/en/get-started/exploring-projects-on-github/following-people",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "About followers",
        "quote": "When you follow people, you'll see their public activity on your personal dashboard."
    },
    "F192": {
        "url": "https://docs.github.com/en/apps/github-marketplace/github-marketplace-overview/about-github-marketplace-for-apps",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Types of tools",
        "quote": "GitHub Marketplace offers developers two types of tools: GitHub Actions and Apps"
    },
    "F194": {
        "url": "https://docs.github.com/en/actions/how-tos/create-and-publish-actions/publish-in-github-marketplace",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Requirements for publishing an action",
        "quote": "as long as they meet these requirements: The action must be in a public repository."
    },
    "F195": {
        "url": "https://github.com/resources/articles/innersource",
        "edition": "GitHub Resources, 2026-12-27",
        "locator": "What is innersource?",
        "quote": "Innersource is a development methodology where engineers build proprietary software using best practices from large-scale open source projects"
    },
    "F196": {
        "url": "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/classifying-your-repository-with-topics",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Adding topics to your repository",
        "quote": "Topic names are always public, even if you create the topic from within a private repository."
    },
    "F199": {
        "url": "https://docs.github.com/en/pull-requests/how-tos/work-with-forks/fork-a-repo",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "About forks",
        "quote": "Forking a repository lets you propose changes to a project without affecting the upstream repository."
    },
    "F201": {
        "url": "https://docs.github.com/en/desktop/managing-commits/reverting-a-commit-in-github-desktop",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Effect on commit history",
        "quote": "When you revert to a previous commit, the revert is also a commit. The original commit also remains in the repository's history."
    },
    "F202": {
        "url": "https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/repository-roles-for-an-organization",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Maintain recommendation",
        "quote": "Maintain: Recommended for project managers who need to manage the repository without access to sensitive or destructive actions"
    },
    "F203": {
        "url": "https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/enterprise-managed-users",
        "edition": "GitHub Enterprise Cloud documentation, 2026-12-27",
        "locator": "How are usernames and profile information managed for EMUs?",
        "quote": "Managed user accounts cannot change their profile name or email address on GitHub."
    },
    "F204": {
        "url": "https://docs.github.com/en/organizations/managing-peoples-access-to-your-organization-with-roles/roles-in-an-organization",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "GitHub App managers",
        "quote": "The GitHub App manager role does not grant users access to install and uninstall GitHub Apps on an organization."
    },
    "F205": {
        "url": "https://docs.github.com/en/pull-requests/reference/forks",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Visibility of forks",
        "quote": "Public repository forks are public, and private repository forks are private. You cannot change the visibility of a fork by itself."
    },
    "F206": {
        "url": "https://docs.github.com/en/enterprise-cloud@latest/admin/managing-iam/understanding-iam-for-enterprises/abilities-and-restrictions-of-managed-user-accounts",
        "edition": "GitHub Enterprise Cloud documentation, 2026-12-27",
        "locator": "Forks outside the enterprise",
        "quote": "Managed user accounts cannot fork repositories from outside of the enterprise."
    },
    "F207": {
        "url": "https://docs.github.com/en/organizations/managing-peoples-access-to-your-organization-with-roles/managing-security-managers-in-your-organization",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "Assigning the security manager role",
        "quote": "The security manager role is an organization-level role that organization owners can assign to any member or team in the organization."
    },
    "F208": {
        "url": "https://docs.github.com/en/sponsors/getting-started-with-github-sponsors/about-github-sponsors",
        "edition": "GitHub.com documentation, 2026-12-27",
        "locator": "About GitHub Sponsors",
        "quote": "You can sponsor anyone with a sponsored developer profile or sponsored organization profile on behalf of your personal account or an organization."
    },
    "F211": {
        "url": "https://docs.github.com/en/get-started/using-git/pushing-commits-to-a-remote-repository",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "Pushing tags",
        "quote": "git push REMOTE-NAME --tags"
    },
    "F212": {
        "url": "https://docs.github.com/en/get-started/learning-about-github/types-of-github-accounts",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "Personal accounts",
        "quote": "All personal accounts can own an unlimited number of public and private repositories"
    },
    "F214": {
        "url": "https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-template-repository",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "Who can use this feature?",
        "quote": "Anyone with admin permissions to a repository can make the repository a template."
    },
    "F215": {
        "url": "https://docs.github.com/en/repositories/viewing-activity-and-data-for-your-repository/using-pulse-to-view-a-summary-of-repository-activity",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "Accessing Pulse",
        "quote": "By default, Pulse shows the last seven days of repository activity."
    },
    "F216": {
        "url": "https://docs.github.com/en/subscriptions-and-notifications/how-tos/managing-subscriptions-for-activity-on-github/managing-your-subscriptions",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "Benefits of unsubscribing from the subscriptions page",
        "quote": "You can only filter your subscriptions by repository and the reason you're receiving the notification."
    },
    "F217": {
        "url": "https://docs.github.com/en/codespaces/about-codespaces/deep-dive",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "Step 1, VM and storage are assigned to your codespace and Step 2, Dev container is created",
        "quote": "your repository is cloned onto the host VM before the container is created"
    },
    "F218": {
        "url": "https://docs.github.com/en/codespaces/about-codespaces/what-are-codespaces",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "Customizing GitHub Codespaces",
        "quote": "you can create one or more dev container configurations for your repository"
    },
    "F219": {
        "url": "https://docs.github.com/en/codespaces/developing-in-a-codespace/creating-a-codespace-for-a-repository",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "Creating a codespace for a repository, web browser step 4, Configure advanced options, note in step 2",
        "quote": "a minimum machine type specification for your repository"
    },
    "F220": {
        "url": "https://docs.github.com/en/issues/planning-and-tracking-with-projects/understanding-fields/about-issue-fields",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "Removing an issue field from a project",
        "quote": "Removing an issue field from a project does not delete the field or its values."
    },
    "F221": {
        "url": "https://docs.github.com/en/get-started/writing-on-github/working-with-saved-replies/about-saved-replies",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "Introduction",
        "quote": "You can create a maximum of 100 saved replies."
    },
    "F222": {
        "url": "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "About rule layering",
        "quote": "the most restrictive version of the rule applies."
    },
    "F223": {
        "url": "https://docs.github.com/en/apps/github-marketplace/github-marketplace-overview/about-github-marketplace-for-apps",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "Apps",
        "quote": "To publish paid plans for your app and display a marketplace badge, you must complete the publisher verification process."
    },
    "F224": {
        "url": "https://docs.github.com/en/get-started/exploring-projects-on-github/following-people",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "About followers",
        "quote": "If someone you follow stars a public repository, GitHub may recommend the repository to you."
    },
    "F225": {
        "url": "https://docs.github.com/en/copilot/get-started/plans",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "Organization and enterprise plans, How the billing models differ",
        "quote": "Copilot Enterprise includes more credits per seat and priority access to new models and features."
    },
    "F226": {
        "url": "https://docs.github.com/en/get-started/learning-about-github/types-of-github-accounts",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "Personal accounts",
        "quote": "that personal account will be linked to your identity in your organization's identity provider (IdP)"
    },
    "F227": {
        "url": "https://docs.github.com/en/desktop/making-changes-in-a-branch/committing-and-reviewing-changes-to-your-project-in-github-desktop",
        "edition": "GitHub Desktop documentation accessed 2026-12-27",
        "locator": "Choosing how to display diffs",
        "quote": "You can customize this on the Appearance pane of the Settings dialog."
    },
    "F228": {'url': 'https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/about-community-profiles-for-public-repositories', 'edition': 'GitHub.com documentation accessed 2026-12-27', 'locator': 'Using the community profile checklist as a repository maintainer', 'quote': 'valid name: and about: keys in the YAML frontmatter'},
    "F229": {
        "url": "https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/use-copilot-agents/use-agent-mode",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "Introduction",
        "quote": "by default you approve commands before they run. Your administrator, or your own editor settings, may allow some commands to run automatically."
    },
    "F230": {
        "url": "https://docs.github.com/en/get-started/using-github/github-flow",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "Delete your branch",
        "quote": "Your pull request and commit history will not be deleted."
    },
    "F231": {
        "url": "https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-repository-from-a-template",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "About repository templates",
        "quote": "files from only the default branch of the template repository or to include all branches"
    },
    "F232": {
        "url": "https://docs.github.com/en/get-started/using-github/github-mobile",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "Adding, switching, or signing out of accounts",
        "quote": "long-press Profile, then tap the account you want to switch to."
    },
    "F233": {
        "url": "https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/use-copilot-agents/use-agent-mode",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "Steering an agent while it works",
        "quote": "Submit a follow-up prompt to redirect the agent before it finishes."
    },
    "F234": {
        "url": "https://github.com/resources/articles/innersource",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "The anatomy of an innersource project",
        "quote": "responsible for driving a project’s vision and for managing day-to-day contributions."
    },
    "F235": {
        "url": "https://docs.github.com/en/organizations/organizing-members-into-teams/about-teams",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "Nested teams",
        "quote": "each child team only has one parent team"
    },
    "F236": {'url': 'https://docs.github.com/en/actions/how-tos/create-and-publish-actions/publish-in-github-marketplace', 'edition': 'GitHub.com documentation accessed 2026-12-27', 'locator': 'Prerequisites', 'quote': 'Each repository must contain a single action metadata file (action.yml or action.yaml) at the root.'},
    "F238": {
        "url": "https://docs.github.com/en/repositories/archiving-a-github-repository/archiving-repositories",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "About repository archival",
        "quote": "You can also search for issues and pull requests within archived repositories."
    },
    "F239": {
        "url": "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/classifying-your-repository-with-topics",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "About topics",
        "quote": "Add no more than 20 topics."
    },
    "F241": {
        "url": "https://docs.github.com/en/copilot/how-tos/manage-your-account/get-started-with-a-copilot-plan",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "Accessing Copilot Free",
        "quote": "You have a managed user account."
    },
    "F242": {
        "url": "https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/about-two-factor-authentication",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "Requiring two-factor authentication in your organization",
        "quote": "organization members, billing managers, and outside collaborators use two-factor authentication"
    },
    "F243": {
        "url": "https://docs.github.com/en/desktop/working-with-your-remote-repository-on-github-or-github-enterprise/viewing-a-pull-request-in-github-desktop",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "Opening a pull request branch in GitHub Desktop",
        "quote": "At the top of the drop-down menu, click Pull Requests."
    },
    "F244": {
        "url": "https://docs.github.com/en/repositories/working-with-files/managing-files/deleting-files-in-a-repository",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "Who can use this feature?",
        "quote": "People with write permissions can delete files or directories in a repository."
    },
    "F245": {
        "url": "https://docs.github.com/en/organizations/managing-peoples-access-to-your-organization-with-roles/adding-a-billing-manager-to-your-organization",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "Adding a billing manager to your organization",
        "quote": "Billing managers do not use paid licenses in your organization's subscription."
    },
    "F246": {
        "url": "https://docs.github.com/en/issues/tracking-your-work-with-issues/administering-issues/transferring-an-issue-to-another-repository",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "Transferring an issue to another repository",
        "quote": "with labels matching by name and milestones matching by both name and due date."
    },
    "F247": [{'url': 'https://docs.github.com/en/discussions/managing-discussions-for-your-community/managing-discussions', 'edition': 'GitHub.com documentation accessed 2026-12-27', 'locator': 'Who can use this feature?', 'quote': 'Repository administrators and people with triage or greater access to a repository can manage discussions in the repository.'}, {'url': 'https://docs.github.com/en/discussions/managing-discussions-for-your-community/managing-discussions', 'edition': 'GitHub.com documentation, 2026-12-27', 'locator': 'Changing the category for a discussion', 'quote': "It's not possible to move a discussion to or from the polls category."}, {'url': 'https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/repository-roles-for-an-organization', 'edition': 'Official product documentation, read 2026-12-28', 'locator': 'Permissions for each role, Discussions', 'quote': 'Move a discussion to a different category ✗ ✓ ✗ ✓ ✓ ✓'}],
    "F248": {
        "url": "https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "Manually linking a pull request to an issue using the pull request sidebar",
        "quote": "You can manually link up to ten issues to each pull request."
    },
    "F249": {
        "url": "https://docs.github.com/en/issues/tracking-your-work-with-issues/administering-issues/marking-issues-or-pull-requests-as-a-duplicate",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "Unmarking duplicates",
        "quote": "This will add a new timeline event, indicating that the issue or pull request was unmarked."
    },
    "F250": {
        "url": "https://docs.github.com/en/subscriptions-and-notifications/reference/inbox-filters",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "Custom filter limitations",
        "quote": "Creating more than 15 custom filters"
    },
    "F251": {
        "url": "https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/filtering-and-searching-issues-and-pull-requests",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "Using parentheses for more complicated filters",
        "quote": "You can nest filters using parentheses up to five levels deep."
    },
    "F252": {
        "url": "https://docs.github.com/en/repositories/viewing-activity-and-data-for-your-repository/viewing-traffic-to-a-repository",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "Viewing traffic to a repository",
        "quote": "Full clones and visitor information update hourly"
    },
    "F253": {
        "url": "https://docs.github.com/en/repositories/working-with-files/managing-files/creating-new-files",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "Creating new files",
        "quote": "Push rulesets apply to the repository's entire fork network."
    },
    "F254": {
        "url": "https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "File size limits",
        "quote": "If you add a file to a repository via a browser, the file can be no larger than 25 MiB."
    },
    "F255": {
        "url": "https://docs.github.com/en/issues/planning-and-tracking-with-projects/viewing-insights-from-your-project/about-insights-for-projects",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "About historical charts",
        "quote": "\"Completed\" items with issues that were closed as completed or merged pull requests"
    },
    "F256": {
        "url": "https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/assigning-issues-and-pull-requests-to-other-github-users",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "About issue and pull request assignees",
        "quote": "You can assign multiple people to each issue or pull request, including: yourself, anyone who has commented on the issue or pull request"
    },
    "F257": {
        "url": "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-branches-in-your-repository/changing-the-default-branch",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "Prerequisites",
        "quote": "If organizational or enterprise rulesets target branches in your repository, changing the default branch requires an organization or enterprise administrator."
    },
    "F258": {
        "url": "https://docs.github.com/en/get-started/learning-about-github/github-glossary",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "fast-forward",
        "quote": "In such a case, you do not make a new merge commit but instead just update to this revision."
    },
    "F259": {
        "url": "https://docs.github.com/en/organizations/collaborating-with-groups-in-organizations/about-organizations",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "About feature availability",
        "quote": "Organizations are limited to owning 100,000 repositories"
    },
    "F260": {
        "url": "https://docs.github.com/en/organizations/managing-peoples-access-to-your-organization-with-roles/roles-in-an-organization",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "Organization owners",
        "quote": "This role should be limited, but to no less than two people, in your organization."
    },
    "F261": {
        "url": "https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/enterprise-managed-users",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "How do managed user accounts authenticate to GitHub?",
        "quote": "By default, when an unauthenticated user attempts to access your enterprise, GitHub displays a 404 error."
    },
    "F262": {
        "url": "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "Require merge queue",
        "quote": "a user with write access to the repository can add the pull request to the queue."
    },
    "F263": {
        "url": "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/displaying-a-sponsor-button-in-your-repository",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "About FUNDING files",
        "quote": "You can add one username, package name, or project name per external funding platform and up to four custom URLs."
    },
    "F264": {'url': 'https://docs.github.com/en/repositories/working-with-files/using-files/viewing-and-understanding-files', 'edition': 'GitHub.com documentation accessed 2026-12-27', 'locator': 'Ignore commits in the blame view', 'quote': 'All revisions specified in the .git-blame-ignore-revs file, which must be in the root directory of your repository'},
    "F265": [{'url': 'https://docs.github.com/en/account-and-profile/how-tos/email-preferences/setting-your-commit-email-address', 'edition': 'GitHub.com documentation accessed 2026-12-27', 'locator': 'Setting your email address for a single repository', 'quote': 'This will override your global Git configuration settings in this one repository, but will not affect any other repositories.'}, {'url': 'https://docs.github.com/en/account-and-profile/how-tos/email-preferences/setting-your-commit-email-address', 'edition': 'Official product documentation, read 2026-12-28', 'locator': 'Setting your commit email address', 'quote': 'Any commits you made prior to changing your commit email address are still associated with your previous email address.'}],
    "F266": {'url': 'https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/creating-a-pull-request', 'edition': 'GitHub.com documentation accessed 2026-12-27', 'locator': 'Creating the pull request', 'quote': 'To specify the branch into which you want the pull request merged, use the --base or -B flags.'},
    "F267": {
        "url": "https://docs.github.com/en/pull-requests/reference/pull-request-merges",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "Rebase and merge your commits",
        "quote": "Always updates the committer information and creates new commit SHAs"
    },
    "F268": {
        "url": "https://docs.github.com/en/codespaces/about-codespaces/understanding-the-codespace-lifecycle",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "Timeouts for GitHub Codespaces",
        "quote": "By default, a codespace will time out after 30 minutes of inactivity"
    },
    "F269": {
        "url": "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "About READMEs",
        "quote": "When your README is viewed on GitHub, any content beyond 500 KiB will be truncated."
    },
    "F270": {
        "url": "https://docs.github.com/en/communities/documenting-your-project-with-wikis/adding-or-editing-wiki-pages",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "About wiki filenames",
        "quote": "The filename determines the title of your wiki page, and the file extension determines how your wiki content is rendered."
    },
    "F271": {
        "url": "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets",
        "edition": "GitHub.com documentation accessed 2026-12-27",
        "locator": "About rulesets",
        "quote": "You can have up to 75 rulesets per repository"
    },
    "F272": {'url': 'https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/copilot-for-common-tasks/get-ide-code-suggestions', 'edition': 'GitHub.com documentation accessed 2026-12-27', 'locator': 'Getting code suggestions', 'quote': 'To accept the suggestion, press Tab.'}
}
