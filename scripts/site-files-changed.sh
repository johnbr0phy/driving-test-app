#!/usr/bin/env bash
# Lists the files the site uses that changed between two commits, one a line.
# Empty output means a production deploy would change nothing. Used by the
# Actions production deploy (.github/workflows/deploy-production.yml) and by
# scripts/vercel-ignore-build.sh, so both skip the same commits: docs, tests,
# tools, bots and the mobile shell do not change the site.
#
#   bash scripts/site-files-changed.sh <previous-sha> [<current-sha>]
set -euo pipefail
PREV="$1"
CUR="${2:-HEAD}"
git diff --name-only "$PREV" "$CUR" -- . \
  ':(exclude)docs/**' ':(exclude)tests/**' ':(exclude)tools/**' \
  ':(exclude).github/**' ':(exclude).claude/**' ':(exclude)agentic-rewrite/**' \
  ':(exclude)mobile/**' ':(exclude)audits/**' ':(exclude)ralph-loop/**' \
  ':(exclude)functions/**' ':(exclude)*.md' ':(exclude)playwright.config.ts'
