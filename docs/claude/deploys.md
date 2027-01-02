# Production release and deploy

How a merge to main reaches www.tigertest.io, and how to undo the Dec 2026 move of the build onto GitHub Actions.

## The path

1. **Merge to main.** `.github/workflows/checks.yml` runs on the push.
2. **Release** (`.github/workflows/release.yml`). After every Checks run on main once the oldest waiting commit has waited 3 hours, at 8:07, 14:07 and 20:07 ET, and in an hourly catch-up that ships only when a commit has waited over 6 hours, it moves the `production` branch to the newest main commit whose checks passed. Run it by hand ("Run workflow") to ship now. GitHub fires only a few of the scheduled slots, often hours late, which is why the Checks trigger exists.
   After a hotfix goes straight to `production`, merge it back into main at once. Until a main commit containing it passes Checks, the release has nothing it can ship: it warns and waits, without failing. It fails only when `production` holds a commit that is not on main, which needs a merge back by hand. While it waits, look at why Checks on main is red: that is the real blocker, and each day without a release gives the evidence step more sources to reload.
3. **Deploy** (`.github/workflows/deploy-production.yml`). When the release moved `production` it calls this workflow (a push made with the workflow token starts no other workflow, so `on: push` would never see it). It also runs on a hand push to `production` and by hand. It:
   - checks out `production`;
   - asks the Vercel API for the commit of the newest ready production deploy (`meta.deployedSha`, which this workflow sets, or `meta.githubCommitSha` on older Git deploys) and skips when `scripts/site-files-changed.sh` lists nothing between the two (docs, tests, tools, bots, `.github`, mobile and `*.md` don't count). The same script backs `scripts/vercel-ignore-build.sh`;
   - makes room on the runner (16 GB swap file, removes unused SDKs), runs `vercel pull --environment=production`, then `vercel build --prod` with `NODE_OPTIONS=--max-old-space-size=12288`, logging build minutes and peak memory (RAM plus swap) in the run summary;
   - uploads with `vercel deploy --prebuilt --prod --archive=tgz`;
   - after an upload (the fallback's too), calls `.github/workflows/indexnow.yml` to send changed pages to Bing.

   "Run workflow" inputs: **force** builds even when nothing changed (for example after a failed deploy, or to pick up a changed Vercel env var); **build_only** builds without deploying, to measure a build.

Vercel builds nothing on its own: `vercel.json` has `"git": {"deploymentEnabled": false}`, so pushes to any branch create no Vercel deployment. Crons, env vars, domains and functions are unchanged; they come from the project and from `vercel.json` in the build output.

## Spanish batch releases

The Vercel build command is `npm run build`. In production, `scripts/release-spanish.cjs --build` runs before Next reads headers, server code or page metadata. It writes the build's public `spanish-release.json` from the live site's previous record and the plan in `lib/spanishRelease.json`. The committed empty file is for development. Keep it empty in Git. The same logic runs on fallback builds. Build-only runs have no effect on the live record.

If a batch is due but the sitemap is unavailable, the build keeps the known live batches. If the record cannot be read after retries, has been reordered, or disagrees with a more advanced sitemap, the build stops to protect existing pages. Check `/spanish-release.json` and `/sitemaps/exams.xml` on the live site and restore the published plan order if necessary. Retry Deploy production with force once the record is readable. A missing record is valid for the first release only when the sitemap has none of these URLs. See [seo.md](seo.md) for the schedule and pause switch.

## Why

Nov to Dec 2026, Vercel build machines were about 61% of the bill (~$170 to $185 a month): each production build ran ~15 minutes on an Elastic-chosen Turbo machine because the webpack compile needed over 13.6 GB. The repo is public, so GitHub's standard runners are free.

## Memory

A standard runner has 4 CPUs, 16 GB of RAM and, as set up here, 16 GB of swap. The Vercel build peaked just over 13.6 GB, so it fits in RAM only barely; swap turns a near miss into a slower build rather than an out-of-memory kill. The run summary records the peak. First measured run (Dec 5 2026, build_only, commit 7a23fbf): build succeeded in 23 minutes, peak 25.7 GB of RAM plus swap (about 10 GB in swap), `.next` 12 GB, `.vercel/output` 552 MB. So it fits only because of the swap file; do not shrink it. The biggest single cause is about 1,800 tiny per-exam `"use client"` wrapper pages (dashboard, stats, drill) whose client manifests total ~1.6 GB; merging them into shared `app/[slug]/...` routes lowers the peak and is the fix if builds get slow or fail here.

## Env file quirk

`vercel pull` writes the production env to a dotenv file, and its loader turns the escaped newlines in `FIREBASE_SERVICE_ACCOUNT_KEY` into real ones, which broke `JSON.parse` during the build (pages that read Firestore at build time fell back to fixed data). `lib/firebase-admin.ts` re-escapes and parses again.

## When a build fails

If `vercel build` fails on the runner (out of memory, say), the workflow hands the same commit to Vercel with `vercel deploy --prod` (a remote build on Vercel's own machine, the old cost) so production does not fall behind, then fails the run so someone looks at it. A build error in the code fails there too; production keeps serving the last good deploy either way. To retry after a fix, run Deploy production by hand.

## Rollback to Vercel builds

1. Revert the PR that added this (or just delete the `"git"` block from `vercel.json` and the `deploy` job from `release.yml`), merge.
2. The next release run moves `production` to that commit; Vercel's Git integration builds it, gated again by `scripts/vercel-ignore-build.sh`.
3. To ship before then, run Release by hand.

Reverting only `vercel.json` while keeping the `deploy` job would build every release twice; revert both. In an emergency, any earlier deploy can be promoted from the Vercel dashboard (Deployments, "Promote to Production").

## Secrets

`VERCEL_TOKEN` (scoped to the driving-test-app project, expires 2027-12-06), `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID` are repository secrets. When the token expires, deploys fail at `vercel pull`: make a new token in Vercel (Account Settings, Tokens) and replace the secret.

## No build cache

The workflow does not restore `.next/cache`. It checks out `production` rather than the ref that started the run, and code scanning flags caching in that shape as cache poisoning (`actions/cache-poisoning/direct-cache`, high). Runner minutes are free, so a cold build costs time only.
