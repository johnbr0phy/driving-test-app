# Search quality checklist for exam pages

Use this checklist when planning an exam, checking a page before release or
investigating a change in search traffic.

Start with the learner's task. For example, a Pennsylvania cosmetology candidate
can check local requirements and start the Pennsylvania paper. A second spelling
of the same exam usually belongs on the existing page.

## Google Search guidance

- [Guidance on generative AI](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)
  recommends manual fact-checking and review of all AI-generated content before
  publication. Include titles, descriptions, structured data and image alt text.
  Explain how material was created when that helps readers assess it.
- [Helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
  puts the reader first. Clear sources and relevant expertise matter especially
  for health, finances and safety.
- [Scaled content abuse](https://developers.google.com/search/docs/essentials/spam-policies#scaled-content)
  concerns pages made primarily to manipulate rankings with little benefit for
  visitors. [Doorway abuse](https://developers.google.com/search/docs/essentials/spam-policies#doorways)
  includes near-identical regional or keyword pages that funnel visitors to the
  same destination. These guidelines give no safe daily publishing limit.

## Before release

### Verify the material

Check the current official outline, edition, jurisdiction and effective date.
For each question, confirm that the cited material supports the answer and
explanation. Consider whether another choice could also fit the scenario.
For clinical, licensing and safety topics, involve someone qualified to check
exceptions and the consequences of errors.

Distinguish official length, timing and scoring from the practice format.
Label a practice target clearly. Link the source, show when it was checked and
give readers a straightforward way to report an error.

### Describe the free experience accurately

Follow the first practice link as a new learner. Check individual, classroom
and Premium access separately. Use [the dashboard's counts](../lib/examFreeCounts.ts)
when describing a full bank. For a page offering free examples and additional
paid training, one option is "Try these sample questions for free. Premium
unlocks more training sets."

Use the number of eligible examples on the page or omit the number. Compare
the visible questions with the [topic metadata](../app/questions/%5Bexam%5D/%5Btopic%5D/page.tsx),
[related links](../components/exam/ExamRelatedTests.tsx), share previews,
structured data and [text summaries](../lib/llmsTxt.ts).

Useful test cases include `/questions/acca-fa/interpretation-and-ratios`,
`/questions/nclex/pharmacology`, a full ten-question sample and a synthetic
pool with excluded image questions. Check the separate most-missed and fully
free cases too.

### Check the destination

| Page | What a visitor should be able to do |
| --- | --- |
| Exam | Try a representative question and learn why the answer fits. |
| State | Find local requirements, see a relevant example and start the correct state paper. |
| Topic | Study one skill with explained examples and continue to relevant practice. |
| Teacher | Create a class with the correct exam selected and see what students can practise. |

Compare a new page with its closest existing alternative. For state variants,
check the [local facts and start button](../components/exam/StateExamLanding.tsx).
Shared national questions can be appropriate. Prefer a verified local example
in the [sample selection](../components/exam/ExamSampleQuestions.tsx) when
available. Compare sets of prompts independently of display order.

### Decide how the page should appear in search

Follow the [SEO conventions](claude/seo.md), including the duplicate check
before launch and the weekly audit after deployment.

- **Publish** when the page is ready and the promised task works. Check the 200
  response, rendered text, contextual links, canonical and sitemap entry.
  Keep practice sessions and results out of search.
- **Hold a new page from search** when it is suitable for visitors but still
  needs work as a search destination. The [index hold](../lib/indexHold.ts)
  matches exact paths. Check child URLs separately. Verify sitemap exclusion
  and a crawlable response with `X-Robots-Tag: noindex, follow`.
  [Crawlers must see the directive](https://developers.google.com/search/docs/crawling-indexing/block-indexing).
  Keep private drafts behind access controls. When lifting the hold, verify
  the header is gone and check the canonical, sitemap and sibling links.
- **Improve an existing page** when it already serves the task. Keep established
  indexed URLs off the hold list. Check links, queries and the replacement
  before proposing redirects. Avoid bulk removal based on template similarity.

## After release

Use the [Search Console report](../scripts/gsc-report.ts) alongside URL
Inspection. Include national, state, DMV, translated, teacher and topic paths.
Check the grouping of `/questions/<exam>/<topic>`, `/teach/<exam>` and
`/<exam>-practice-test/<state>` explicitly.

Keep a stable comparison group and rotate additional checks across recent
launches and recurring issues. Distinguish successful inspections, exclusions
and API errors. Keep raw reports and product metrics private.

Suggested review points are 7 and 28 days after deployment. Compare pages of
similar age and purpose. Check indexing, selected canonicals, impressions and
clicks. Practice starts and class creation can show whether visitors complete
the intended task. These intervals are planning suggestions. Indexing and
rankings are never guaranteed.

## If traffic drops

1. **Confirm the change.** Check Google's [diagnostic guide](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops)
   and [status dashboard](https://status.search.google.com/). Allow for reporting
   delays. Compare complete periods, equivalent weekdays and seasonal history.
   Split clicks and impressions by family, query, device and country.
2. **Open Search Console.** Check Manual Actions, Security Issues, Page indexing
   and Sitemaps. For a [manual action](https://support.google.com/webmasters/answer/9044175?hl=en),
   address the full affected scope and cause, then request review with evidence.
   Automated ranking changes can occur without a notice. An indexing status
   alone cannot establish a spam violation.
3. **Check the release.** Compare affected URLs with working examples. Inspect
   indexed and live views, response codes, robots rules, canonical targets,
   links and rendered content against the last good deployment. Reverse a
   confirmed regression and verify the fix.
4. **Follow the evidence.** For unknown or discovered URLs, check discovery and
   crawl history. For crawled but unindexed pages, inspect duplication and
   usefulness too. For indexed pages, separate demand, position and click-through
   changes. Record the change and a recheck date. [Repeated submissions do not
   speed up crawling](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl).
