#!/usr/bin/env bash
# The checks a PR gets from checks.yml and question-banks.yml, in one place for
# the workflows that merge their own PRs (question-audit.yml, search-gaps.yml).
# A PR opened with the workflow token starts no other workflow, so those runs
# check the working tree themselves before they open and merge it.
set -euo pipefail
npm run typecheck
npm run lint
npm test
# Needs gh with read access to pull requests; exits early when the branch adds no ID block or bank.
npx tsx scripts/check-open-pr-ids.ts
# The preceding step fetches the base, including on shallow bot checkouts.
python3 -I -m unittest discover -s tools/evidence
python3 -I tools/evidence/difficulty.py changed --base "origin/${GITHUB_BASE_REF:-main}"
python3 -I tools/evidence/verify.py changed --base "origin/${GITHUB_BASE_REF:-main}"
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
