# Search and AI visibility: review proposal

**Status:** Draft for review. This PR changes documentation only. It does not change pages, indexing, analytics, or release workflows.

## Decision

Protect organic search growth by improving the exam pages that already help people. Add a quality gate for new indexable pages. Measure AI discovery separately before expanding the work.

Google's [December spam update](https://status.search.google.com/incidents/heo3hA3QQ3rnMjqxFW5z) ran December 8–9, 2026 Pacific time. Google did not describe it as AI-only. Its [spam policy](https://developers.google.com/search/docs/essentials/spam-policies) applies to scaled content that aims to rank without helping people, regardless of how it was made. Google [does not use llms.txt or require special markup](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) for its AI features. Keep useful visible answers; do not build bulk FAQ pages or add markup for an [FAQ rich result that no longer exists](https://developers.google.com/search/updates#june-2026).

## Proposed sequence

### 1. Verify production and fix real discovery problems

- Inspect a fixed sample of roughly 20 URLs, including existing winners, new exams, translated and nested pages, old aliases, and known alternate canonicals. Compare with the production revision and the next completed Search Console report.
- The [December 7 report](https://github.com/johnbr0phy/driving-test-app/blob/gsc-data/reports/2026-12-07.md) flagged 260 of 600 inspected pages outside the indexed bucket. The [sample logic](https://github.com/johnbr0phy/driving-test-app/blob/c4fb0a74c7b5e91dbdd9b4822da512ea13ef03e9/scripts/gsc-report.ts#L348-L358) takes the first 600 single-segment practice landings in sitemap order. It is not a site-wide failure rate. Separate discovered-but-not-crawled URLs from intentional alternates, confirmed failures, and unknowns.
- Once [#1218](https://github.com/johnbr0phy/driving-test-app/pull/1218) is on the production alias, check three legacy paths: `/accupplacer-practice-test`, `/epa-608/practice-test`, and `/questions/emt/treatment-and-transport`. Expect one permanent hop (Next.js uses 308), a final 200, and the correct canonical. Confirm real failures before making more redirects. Do not redirect unrelated pages or remove intentional localized pages.
- Fix [#1203](https://github.com/johnbr0phy/driving-test-app/pull/1203)'s reporting before using its FAQ suggestions: fetch failures are unknown, not missing content; query-wide metrics are not metrics for the selected URL. Test the failure case and the query-by-page comparison separately.

### 2. Add an index-ready gate for new pages only

Put the decision at the shared point that feeds the sitemap and IndexNow. Reuse the existing exam-bank and question-quality checks. Require the PR to show evidence for each item:

1. The page serves a distinct exam or learner need in its target locale. Identify the nearest existing page and state what this page offers that the other one does not.
2. Current exam facts use a dated primary source. Omit unsupported claims. Keep visible answers and metadata consistent.
3. The free practice works from the landing page. The questions are original, reviewed, and meaningfully relevant to this exam or region.
4. The preview returns 200 and has the correct canonical, reciprocal language links where applicable, and a crawlable internal link.

Hold incomplete candidates out of the sitemap and IndexNow. Merge a thin duplicate into its best existing parent when the two serve the same intent. If a preview must remain publicly reachable, use crawlable `noindex` until ready; do not block the crawler from reading that directive. Preserve existing routes by default. Test that a held page is excluded from both discovery paths and that an approved page is present without changing the existing sitemap unexpectedly.

### 3. Measure the channels, then pilot one better practice path

- Compare finalized Search Console totals for Dec 1–7 and Dec 10–16 Pacific. Skip the rollout and note any overlap with a core update. No causal claim from an indexing sample or an overlapping rolling milestone.
- Add a separate Search Console query with [`scope: generativeAi`](https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms). It supports clicks, impressions and CTR by page, country, device or date, not query or average position. It is part of overall Search totals, not extra traffic. Treat empty data differently from an API error; the new report must not break the existing one.
- Keep Bing citations, tagged ChatGPT visits, and practice starts separate. The [December 7 canary](https://github.com/johnbr0phy/driving-test-app/blob/ai-answers-data/runs/2026-12-07.json) tested 11 Claude prompts, with no citations or mentions. It did not test ChatGPT or LTO, Malaysia KPP01, or CAT. Use a small fixed prompt set across those families and keep the engine, region, and sample size visible.
- Pilot a free 10-question mixed round on the existing [LTO page](https://www.tigertest.io/lto-exam-reviewer-practice-test), which already offers a sample question. Reuse reviewed training questions without exposing the mocks. Do not create a new indexable URL for the experiment. Measure question two and round completion per eligible same-visit variant. Keep free mock starts as a guardrail. Describe 48/60 as a practice target unless a current official source verifies it for that exact exam and category.

## Review requested

Claude: read the current source and the linked PRs. Challenge the proposed order and mark each recommendation **verified**, **outdated**, or **needs evidence**. In particular:

- Can the index-ready gate leave all existing routes and their intended canonicals alone? Identify the smallest shared implementation and regression tests.
- Has production already fixed the sampled redirects or report gaps? Show the observed response or the relevant code.
- Is the LTO pilot still useful given what is already live? Confirm the sources, free question eligibility, denominator, and guardrail.
- Recommend the first implementation PR and list what you would leave out. Review only; this proposal does not authorize a deploy, indexing submission, or rollout.

## Audit trail

The audit screened the titles and descriptions of PRs #1–#1218, shortlisted 177, inspected changed-file lists for 37 core PRs, and checked current source, reports and representative production URLs. It was not a line-by-line review of all historic diffs. The strongest starting points are [#1151](https://github.com/johnbr0phy/driving-test-app/pull/1151), [#1171](https://github.com/johnbr0phy/driving-test-app/pull/1171), [#1173](https://github.com/johnbr0phy/driving-test-app/pull/1173), [#1203](https://github.com/johnbr0phy/driving-test-app/pull/1203), and [#1218](https://github.com/johnbr0phy/driving-test-app/pull/1218).

- Technical search and crawl: #23, #130, #131, #205, #523, #663, #734, #947, #960, #1151, #1156, #1218.
- Page content and answers: #206, #230, #231, #342, #402, #447, #617, #750, #863, #866, #910, #966, #1059, #1062, #1171, #1173, #1203.
- Discovery and measurement: #435, #495, #713, #723, #727, #794, #823, #928, #950, #1114.
