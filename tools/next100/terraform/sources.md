# Terraform Associate (004) sources (HashiCorp Certified: Terraform Associate)

Every question in this bank is original, written by Tigertest from the fact sheet in `facts.py`.
No question copies or rewords HashiCorp's sample questions, the exam itself or any commercial
prep. Facts were read from HashiCorp's own pages (developer.hashicorp.com, and the HashiCorp
certification help pages now hosted on ibm.com and hashicorp-certifications.zendesk.com). Prep
sites the searches also returned (KodeKloud, Udemy, Training Camp) were not used to confirm
anything.

Terraform behaviour changes between versions. The 004 exam tests Terraform 1.12, so every fact
below was read on the v1.12.x page of the docs where the exam content list links one, and stems
name Terraform 1.12 where behaviour changed between versions.

## Exam status and outline

- HashiCorp Certified: Terraform Associate (004), exam page
  https://developer.hashicorp.com/certifications/terraform-associate
  fetched 2026-12-12. Live version is 004 (003 is mentioned only for recertification of older
  credentials; no retirement banner for 004). Gave: hour-long multiple-choice exam, online
  proctored, 1 hour, tests Terraform 1.12, English, 2-year credential, audience (cloud engineer
  who can tell Terraform Enterprise features from Community edition), the 8 objective domains.
  Price is on the page but is not used (fees change).
- Exam Content List - Terraform Associate (004)
  https://developer.hashicorp.com/terraform/tutorials/certification-004/associate-review-004
  fetched 2026-12-12. Gave: every sub-objective 1a to 8d with the docs pages each maps to;
  "tests Terraform version 1.12 and includes HCP Terraform content"; new in 004 versus 003: 4f
  (resource dependencies), 4g (custom conditions), 4h (sensitive data and Vault), 8c (workspaces
  and projects); provider-specific knowledge not required. No domain weights are published.
- Learning Path - Terraform Associate 004
  https://developer.hashicorp.com/terraform/tutorials/certification-004/associate-study-004
  fetched 2026-12-12. Confirms Terraform 1.12 and HCP Terraform content. Sample questions page
  exists and was NOT used.

## Format, scoring, retakes

- HashiCorp Certifications Frequently Asked Questions (IBM support, HashiCorp certification team)
  https://www.ibm.com/support/pages/node/7272557
  fetched 2026-12-12. Gave: Associate pass or fail shown at once in Certiverse; "We do not share
  your score percentage or our scoring threshold"; per-objective report; no free retake for
  Associate; 7 days between attempts; at most 4 attempts in a rolling 365 days.
- Pass/Fail status (HashiCorp certification help center)
  https://hashicorp-certifications.zendesk.com/hc/en-us/articles/360049698591
  fetched 2026-12-12. Same: score percentage and threshold are not shared; objective report
  about 48 hours later.
- Exam rules and requirements
  https://hashicorp-certifications.zendesk.com/hc/en-us/articles/26234761626125
  fetched 2026-12-12. No format or scoring detail.

Pass mark: HashiCorp publishes none, so the practice tests use 70% as Tigertest's own practice
mark, and the landing and FAQ say so. The question count is not published on the owner's pages
read, so the spec does not state one.

## Terraform documentation (v1.12.x) read for the fact sheet

All fetched 2026-12-12 (stored copies dated 2026-12-07 to 2026-12-10), v1.12.x unless noted.

- Provider requirements: https://developer.hashicorp.com/terraform/language/v1.12.x/providers/requirements
  required_providers in the terraform block; source address [HOSTNAME/]NAMESPACE/TYPE, hostname
  defaults to registry.terraform.io; omitted version accepts any; ~> lets only the rightmost
  component increment (~> 1.0.4 = patch releases of 1.0); reusable modules set a minimum (>=),
  root modules also a maximum (~>); local names unique per module; built-in terraform provider
  (terraform_remote_state) needs no declaration.
- Dependency lock file: https://developer.hashicorp.com/terraform/language/v1.12.x/files/dependency-lock
  .terraform.lock.hcl in the root module working directory, written by init, commit it; records
  provider version, constraints (informational) and hashes; does not record module versions;
  -upgrade disregards selections; checksum mismatch is an error; terraform providers lock for
  other platforms.
- provider block: https://developer.hashicorp.com/terraform/language/v1.12.x/block/provider
  alias, provider = aws.west, default config is the block without alias, define providers in
  root module, child needs configuration_aliases for aliased configs, provider arguments cannot
  use computed resource attributes, version argument in provider block deprecated.
- State purpose: https://developer.hashicorp.com/terraform/language/v1.12.x/state/purpose
  one remote object per resource instance; metadata and dependency order for deletes; attribute
  cache for performance; -refresh=false treats cached state as record of truth.
- terraform init: https://developer.hashicorp.com/terraform/cli/v1.12.x/commands/init
  backend, modules, providers, lock file; safe to rerun; -upgrade, -backend-config (partial
  config), -backend=false, -migrate-state, -reconfigure, -get=false, -lockfile=readonly,
  -from-module.
- terraform plan: https://developer.hashicorp.com/terraform/cli/v1.12.x/commands/plan
  refresh then compare; speculative plan without -out; saved plan holds sensitive values in
  cleartext; -destroy and -refresh-only modes mutually exclusive; -refresh=false; -replace;
  -target exceptional only; -detailed-exitcode 0/1/2; -lock=false; parallelism default 10.
- terraform apply: https://developer.hashicorp.com/terraform/cli/v1.12.x/commands/apply
  automatic plan mode prompts; saved plan applies without prompt, no extra planning options;
  -auto-approve ignored with saved plan.
- terraform destroy: https://developer.hashicorp.com/terraform/cli/v1.12.x/commands/destroy
  alias for apply -destroy; plan -destroy previews; no plan file argument.
- terraform fmt: https://developer.hashicorp.com/terraform/cli/v1.12.x/commands/fmt
  current directory only unless -recursive; -check non-zero exit if unformatted; -diff;
  canonical format may change between versions.
- terraform validate: https://developer.hashicorp.com/terraform/cli/v1.12.x/commands/validate
  syntax and internal consistency; no remote state or provider API access; needs init
  (init -backend=false works); ignores variable values and state; plan includes implied validate.
- Resource graph: https://developer.hashicorp.com/terraform/internals/v1.12.x/graph
  parallel walk, node walked once dependencies done, up to 10 nodes at once; destroy and create
  nodes split on replace.
- Core workflow: https://developer.hashicorp.com/terraform/intro/v1.12.x/core-workflow
  write, plan, apply; team review of speculative plans in pull requests.
- variable block: https://developer.hashicorp.com/terraform/language/v1.12.x/block/variable
  reserved names; default is a literal; validation evaluated at plan; sensitive still in state;
  nullable default true; ephemeral (v1.10+) omitted from state and plan.
- output block: https://developer.hashicorp.com/terraform/language/v1.12.x/block/output
  sensitive hides CLI output but -json and -raw show plain text; recorded in state; ephemeral
  outputs v1.10+, not allowed in root module.
- Type constraints: https://developer.hashicorp.com/terraform/language/v1.12.x/expressions/type-constraints
  collection (list, map, set) vs structural (object, tuple); set unique and unordered; list to
  set drops duplicates; object conversion discards extra keys; optional(type, default).
- Values and variables: https://developer.hashicorp.com/terraform/language/v1.12.x/values and
  https://developer.hashicorp.com/terraform/language/v1.12.x/values/variables
  precedence highest to lowest: -var and -var-file in order given (and HCP Terraform values),
  *.auto.tfvars(.json) in lexical order, terraform.tfvars.json, terraform.tfvars, TF_VAR_
  environment variables, default; prompt when no value and no default.
- Resources overview: https://developer.hashicorp.com/terraform/language/v1.12.x/resources
  replace when an argument cannot be updated in place.
- Data sources: https://developer.hashicorp.com/terraform/language/v1.12.x/data-sources
  read-only; read at plan, deferred to apply when arguments are computed or a depended-on
  resource changes; depends_on defers; pre/postconditions allowed.
- References: https://developer.hashicorp.com/terraform/language/v1.12.x/expressions/references
  count gives list ([0], [*]), for_each gives map (["a"], splat needs values()); module.NAME.OUTPUT;
  path.module/path.root preferred to path.cwd; count cannot be unknown at plan.
- Configure a resource: https://developer.hashicorp.com/terraform/language/v1.12.x/resources/configure
  type and name form the address in state; implicit dependencies from references; depends_on
  only when Terraform cannot infer a dependency.
- Custom conditions: https://developer.hashicorp.com/terraform/language/v1.12.x/validate
  variable validation before the plan; preconditions before create; postconditions after apply or
  read; check blocks last step of plan/apply and only warn; failed postcondition does not undo
  actions; error_message required; versions: validation 0.13, pre/postconditions 1.2, check 1.5.
- Manage sensitive data: https://developer.hashicorp.com/terraform/language/v1.12.x/manage-sensitive-data
  sensitive (0.15+) redacts output but values are in state and plan files; ephemeral (1.10+)
  omitted from state and plan; ephemeral block; write-only arguments (1.11+, _wo and _wo_version);
  HCP Terraform encrypts state at rest and uses TLS; S3 encrypt option.
- Functions: https://developer.hashicorp.com/terraform/language/v1.12.x/functions
  no user-defined functions; terraform console; provider::<local-name>::<func>.
- Meta-arguments: https://developer.hashicorp.com/terraform/language/v1.12.x/meta-arguments
  count and for_each on resource, module, ephemeral (for_each also data); providers on module.
- module block: https://developer.hashicorp.com/terraform/language/v1.12.x/block/module
  source required; version only for registry sources; not both count and for_each; rerun init
  after changing source or version; local paths start ./ or ../.
- Use registry modules: https://developer.hashicorp.com/terraform/registry/modules/use
  NAMESPACE/NAME/PROVIDER; private HOSTNAME/NAMESPACE/NAME/PROVIDER; constraints highly
  recommended; partner modules reviewed by HashiCorp.
- Module composition: https://developer.hashicorp.com/terraform/language/v1.12.x/modules/develop/composition
  flat tree, one level of child modules; pass dependencies in (dependency inversion); accept an
  object as input rather than detect it; avoid complex conditional branches; data-only modules.
- resource block: https://developer.hashicorp.com/terraform/language/v1.12.x/block/resource
  count vs for_each (identical vs differing instances); lifecycle create_before_destroy,
  prevent_destroy (no protection if block removed), ignore_changes, replace_triggered_by;
  lifecycle takes literal values only; self in connection and postconditions; provisioner
  on_failure default fail taints the resource; config management tools preferred.
- State locking: https://developer.hashicorp.com/terraform/language/v1.12.x/state/locking
  locks all operations that could write state; if locking fails Terraform stops; -lock=false not
  recommended; force-unlock with lock ID, only your own lock; not all backends lock.
- Local backend: https://developer.hashicorp.com/terraform/language/v1.12.x/backend/local
  default backend; terraform.tfstate relative to root module; locks with system APIs.
- Backend block: https://developer.hashicorp.com/terraform/language/v1.12.x/backend
  one backend per configuration; cannot refer to variables, locals or data; partial config with
  -backend-config file or KEY=VALUE; no plugin backends; rerun init after change; cloud and
  backend blocks exclusive; .terraform/terraform.tfstate holds backend config, may hold creds.
- Refactor state: https://developer.hashicorp.com/terraform/language/v1.12.x/state/refactor
  removed block with destroy = false plus import block in the target configuration (needs 1.7+);
  state mv is legacy; removed and import blocks recommended for new migrations.
- removed block: https://developer.hashicorp.com/terraform/language/v1.12.x/block/removed
  destroy defaults to true (removes from state and destroys); destroy = false keeps the object;
  only destroy-time provisioners allowed.
- moved block: https://developer.hashicorp.com/terraform/language/v1.12.x/block/moved
  from and to required; Terraform renames the state object before planning; no destroy.
- HCP run modes: https://developer.hashicorp.com/terraform/cloud-docs/workspaces/run/modes-and-options
  refresh-only updates state to match external changes and changes no remote object; -target for
  exceptional use, disables cost estimation; speculative plans cannot be applied and ignore the run
  queue; allow empty apply.
- Import usage (CLI): https://developer.hashicorp.com/terraform/cli/v1.12.x/import/usage
  terraform import one resource at a time; needs a resource block (body can be empty).
- terraform import: https://developer.hashicorp.com/terraform/cli/v1.12.x/commands/import
  ADDRESS ID; import block recommended instead; module and indexed addresses allowed; import each
  remote object to only one address.
- Import block: https://developer.hashicorp.com/terraform/language/v1.12.x/import
  to and id; imported on apply after plan review; idempotent, can be removed or left.
- Generate configuration: https://developer.hashicorp.com/terraform/language/v1.12.x/import/generating-configuration
  plan -generate-config-out to a new file (existing file is an error); experimental since v1.5;
  only for import targets with no resource block; review the output.
- state command: https://developer.hashicorp.com/terraform/cli/v1.12.x/commands/state
  list, show, mv, rm, pull, replace-provider, identities; modifying subcommands always write a
  backup (cannot be disabled); read-only ones do not; works with remote state.
- state rm: https://developer.hashicorp.com/terraform/cli/v1.12.x/commands/state/rm
  remote object keeps existing, unmanaged; a later plan creates a new object for it if config
  still declares it; -dry-run; removed blocks recommended instead.
- state mv: https://developer.hashicorp.com/terraform/cli/v1.12.x/commands/state/mv
  rebinding to a new address; renaming a block without a move is read as destroy and create.
- state show / state list: https://developer.hashicorp.com/terraform/cli/v1.12.x/commands/state/show
  and https://developer.hashicorp.com/terraform/cli/v1.12.x/commands/state/list
  show = one resource's attributes, for humans (show -json for scripts); list = addresses,
  filter by address or -id, root first.
- Debugging: https://developer.hashicorp.com/terraform/internals/v1.12.x/debugging
  TF_LOG TRACE, DEBUG, INFO, WARN, ERROR (decreasing verbosity), JSON = TRACE in JSON; stderr by
  default; TF_LOG_PATH needs TF_LOG; TF_LOG_CORE and TF_LOG_PROVIDER.
- Resource addressing: https://developer.hashicorp.com/terraform/cli/v1.12.x/state/resource-addressing
  [module path][resource spec]; count index 0-based; for_each key in quotes; no index = all.
- cloud block settings: https://developer.hashicorp.com/terraform/cli/cloud/settings
  organization, workspaces name or tags (not both), project, hostname default app.terraform.io;
  terraform login recommended for credentials.
