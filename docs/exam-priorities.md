# How to choose the next Tigertest exams

Use this for a count, a recommendation or a replacement. A request for specific
exams takes precedence. If John specifies an exclusive list, keep that boundary.
Respect a stop immediately. Selection does not change the review or release rules.

## Start with the next paying customer

1. Refresh main, open PRs, planned builds and the last private shortlist. Compare
   candidates worldwide, including exams outside the backlog. Look across careers,
   issuers and countries. For a large list, split research by market, then compare all
   markets on one scale. No quotas for a country, issuer or build method.
2. Read live payments through the Stripe connector first. Use paid production
   Checkout Sessions for Tigertest Premium. Attribute by session `metadata.location`
   (see `lib/checkoutSteps.ts`), match successful payments and subtract refunds.
   Separate gifts, schools, test mode, unknown locations and repeat purchases.
   Do not count missing attribution as DMV. Report the period, data lag and currency.
   If the connector is unavailable, say so and use the fallback. Do not substitute
   an old planning document, ask for credentials or estimate unobserved sales.
   Compare dated first purchases and net receipts with distinct visitors,
   paywall conversion, searches without a result, requests and relevant search
   impressions. Use comparable periods and markets. Record sample sizes and sources.
   Use only authorized aggregates. Keep private data and working rankings out of Git.
   Never ask for a database key or load one into a cloud session.
3. For each candidate, check the current issuer, code, language, exam date, blueprint
   and written assessment. Look for exam-specific candidate counts, fees, retake rules,
   job or licence consequences, official free practice and competing paid alternatives.
   Explain how people will find us and what they would pay us for. Label proxies.
   Attempts, registrations and members are different measures. A high exam fee does
   not establish a market for practice. A sibling sale, a search or a default
   `sells: 1` is never a sale of the proposed exam.
4. Exclude retired or replaced versions, impractical simulations, tests without keyed
   answers and tests with no lawful path to sufficient primary evidence. Keep free
   school exams out of a paid growth queue. Check [Premium rules](claude/premium.md),
   local prices in `lib/pricing.ts`, and v2 eligibility. Plan for rights, translation,
   expert review, engineering and likely update frequency. A missing blueprint or
   unresolved review is a blocker for writing, even with a high commercial score.
5. Follow [the duplicate check](../.claude/skills/build-tests/SKILL.md#1-pick) before
   recommending, queuing and building. Search aliases, predecessor codes, open PRs and
   existing state families. Resolve each REVIEW individually in `notDuplicate`. Block
   every BLOCK. Check the proposed list against itself. A locale, exam section, new
   name or a second form of the same exam does not earn another slot.

## Compare value consistently

When supported by data, rank by conservative **incremental 12-month contribution**.
Estimate reachable new visitors × first-purchase conversion × net local receipts
per sale, less incremental acquisition, writing, review, localization, engineering
and first-year upkeep. Use observed comparable conversion, refund and payment costs.
Show low and base cases, assumptions and dates. Allow for people who would already
buy Premium on another exam. One unlock can serve multiple tests. Recalculate after
each selection. Break close ties by contribution per constrained build day.

Without credible conversion or cost data, use one transparent **priority score**
for the whole comparison. Do not invent a profit forecast. Score these inputs from
1 (weak) to 5 (strong). Use the middle for mixed evidence.

| Input | Weight | High scores need |
| --- | ---: | --- |
| Reachable demand | 25 | Exam-level scale and a plausible way to reach those buyers |
| Willingness to pay | 20 | High stakes, paid practice evidence and a reason to buy |
| Competitive opening | 15 | A concrete gap versus the best free and paid substitutes |
| Delivery and upkeep | 15 | Accessible primary facts, supported format, low recurring cost |
| Tigertest evidence | 15 | Relevant sales or qualified direct demand in a comparable market |
| Local receipts | 10 | Full-price market or measured comparable net receipts |

Multiply each rating by its weight and divide by five. Give no extra credit for
having convenient source documents beyond delivery. Use 2 for unmeasured Tigertest
demand, 3 for close paid analogues, 4 for multiple relevant purchases or corroborated
direct intent and 5 only for strong direct commercial evidence. For unverified
competitive openings cap that rating at 3. Use 5 for full local price, 3 for unknown
buyer mix and 2 for reduced prices unless measured receipts support another value.

Subtract 0 for dated exam-level volume or direct purchases with specific exam evidence
(A), 5 for documented commercial proxies such as fees or mandatory licensing (B),
and 10 for mostly inferred demand (C). Subtract 5 for partial buyer overlap or 10
for a likely same-buyer sequence. Record the specific overlap. An additional test
for the same audience needs independent evidence of incremental buyers. Compare it
with the best remaining unrelated candidate, even when the next local exam is easy.
Resolve ties by stronger evidence, then greater demand, then lower delivery cost.

## Fill every requested slot

- Keep a private ranked reserve. Record rank, issuer, audience, dated evidence links,
  competition, confidence, overlap, risk and the next validation step. Say which data
  was unavailable. Give John the picks and why they beat the next alternatives.
- For a delegated pick outside the backlog, check the name and aliases first. Register
  the vetted candidate in `tools/queue/backlog.json` with owner, region, engine, search
  terms, genuine siblings and any required distinction. Recheck its ID before writing.
- If a pick is blocked, deferred or fails review, preserve the research and record
  the reason. Take the next highest eligible worldwide candidate, run every gate and
  build it. Repeat until the requested number is complete. Use additional standard
  batches within the existing size limits. If the reserve runs out, research more.
  Never count an attempt, duplicate, failed review or deferral as a completed exam.
  Report each original, reason, replacement and outcome. If a hard constraint
  prevents completion, state the exact shortfall.
- Recheck demand, acquisition, first purchases and refunds after 30 and 90 days
  when available. Compare by launch age before funding more of a family.
