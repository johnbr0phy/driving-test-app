#!/usr/bin/env bash
# The checks a PR gets from checks.yml and question-banks.yml, in one place for
# the workflows that merge their own PRs (question-audit.yml, search-gaps.yml).
# A PR opened with the workflow token starts no other workflow, so those runs
# check the working tree themselves before they open and merge it.
set -euo pipefail
push=false
case "${1:-}" in
  "") ;;
  --push) push=true ;;
  *) echo "Usage: bash scripts/automerge-checks.sh [--push]" >&2; exit 2 ;;
esac
if [[ $# -gt 1 ]]; then
  echo "Usage: bash scripts/automerge-checks.sh [--push]" >&2
  exit 2
fi

base="${GITHUB_BASE_REF:-main}"
if $push; then
  cd "$(git rev-parse --show-toplevel)"
  branch="$(git symbolic-ref --quiet --short HEAD)"
  case "$branch" in
    "$base"|main|production) echo "Push mode requires a PR branch." >&2; exit 2 ;;
  esac
  head="$(git rev-parse HEAD)"
  if [[ -n "$(git status --porcelain --untracked-files=all)" ]]; then
    echo "Commit the final changes before running push checks." >&2
    exit 2
  fi
fi

fetch_base() {
  git fetch --no-tags "$@" origin "+refs/heads/$base:refs/remotes/origin/$base"
  base_sha="$(git rev-parse "refs/remotes/origin/$base")"
}

check_banks_against_base() {
  python3 -I tools/evidence/verify.py changed --base "$base_sha"
  python3 -I tools/evidence/difficulty.py changed --base "$base_sha"
  node scripts/translation-review.cjs --base "$base_sha"
}

require_same_checkout() {
  if [[ "$(git symbolic-ref --quiet HEAD)" != "refs/heads/$branch" ||
        "$(git rev-parse HEAD)" != "$head" ||
        -n "$(git status --porcelain --untracked-files=all)" ]]; then
    echo "Checkout changed during checks. Not pushing. Rerun on the final commit." >&2
    exit 2
  fi
}

remote_base() {
  git ls-remote --exit-code origin "refs/heads/$base" | cut -f1
}

# Match the PR evidence gate first: don't spend a full build on unverified sources.
fetch_base
python3 -I -m unittest discover -s tools/evidence
check_banks_against_base

npm run typecheck
npm run lint
npm test
# Needs gh with read access to pull requests; exits early when the branch adds no ID block or bank.
npx tsx scripts/check-open-pr-ids.ts
npx tsx scripts/build-training-parts.ts --check
python3 -I tools/build_state_exam_facts.py --check
python3 -I scripts/review-question-banks.py
python3 -I tools/check_banks.py
python3 -I tools/check_answer_patterns.py --all --baseline tools/answer_patterns_baseline.json
python3 -I tools/check_option_reuse.py --all --baseline tools/option_reuse_baseline.json
python3 -I tools/check_stem_length.py --all --baseline tools/stem_length_baseline.json
python3 -I tools/check_length_rank.py --all --baseline tools/length_rank_baseline.json
python3 -I tools/check_freshness.py
python3 -I tools/build_exam_sources.py --check

if $push; then
  # A final exam build can run the page checks here in the same checked checkout.
  if [[ -n "${EXAMS:-}" ]]; then
    npm run verify:exams
  fi
  require_same_checkout
  latest="$(remote_base)"
  if [[ "$latest" != "$base_sha" ]]; then
    # Only these three checks compare the unchanged checkout to the PR base.
    echo "PR base moved. Checking the new base once."
    previous="$base_sha"
    if [[ "$(git rev-parse --is-shallow-repository)" == true ]]; then
      # The open PR check may have fetched the new tip at depth one.
      fetch_base --deepen=32
    else
      fetch_base
    fi
    if ! git merge-base --is-ancestor "$previous" "$base_sha" ||
       ! git merge-tree --write-tree "$head" "$base_sha" >/dev/null; then
      echo "Cannot confirm a clean merge with the updated base. Update your branch before pushing." >&2
      exit 2
    fi
    check_banks_against_base
    npx tsx scripts/check-open-pr-ids.ts
    require_same_checkout
    latest="$(remote_base)"
    if [[ "$latest" != "$base_sha" ]]; then
      echo "PR base moved again. Rerun against the current base." >&2
      exit 2
    fi
  fi
  git push origin "$head:refs/heads/$branch"
fi
