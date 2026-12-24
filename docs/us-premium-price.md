# US Premium price test

Premium remains a single purchase. There is no change to access. This test is **off by default**. Public price copy follows the mode on its own (see the last section). Set the server variable `US_PREMIUM_PRICE_TEST` on the deployment being tested and rebuild so public structured data matches the checkout mode.

| Setting | US web offer | Report |
|---|---|---|
| Unset, `off`, or unknown | Standard $9.99 | Existing analytics only |
| `baseline` | $9.99 for everyone | Separate cohort to check measurement |
| `split` | $9.99 control or $16.99 challenger | Concurrent 50/50 comparison |

Only visitors on eligible US web pages with analytics permitted can join. The price API uses the IP country. Other countries, even those that use USD, gifts, native shells, passive upgrade pages, children's pages, class or quiz members, test browsers, bots and internal accounts remain outside the experiment. Existing entitlements, including free school access, are unchanged.

## Results in Admin

Open [Admin > Ops > A/B tests](https://www.tigertest.io/admin?tab=ops&view=ab) and look under Running. The US Premium price card uses the same report as the command below. The $16.99 comparison has its own version (`usPriceSplit2`) so it cannot pick up offers from earlier versions or the $9.99 baseline. The page gets aggregate numbers only. Refresh requests a fresh report.

The first rows show browsers, purchases, refunds and net revenue so far. They include purchases during windows that are still open. Net per 1,000 browsers so far is preliminary: browsers still inside their seven days are in the denominator. The comparison below them counts only complete seven-day windows. A pending rate means there are no complete windows yet. The card says "Too early to call" until each price has 100 buyers in completed windows. Check any warnings about unmatched payments or different prices before comparing groups. After enrollment stops, the report moves to Ended A/B tests if anyone saw a price. Refunds and open windows can still change the results.

## How to check the baseline

Use a private terminal with existing Firebase Admin read access to Firestore and Firebase Auth. These commands print aggregates only. Keep all output private and out of git.

```sh
node --env-file=.env.local --import tsx scripts/report-premium-price.ts history 2026-11-16 2026-12-13
node --env-file=.env.local --import tsx scripts/report-premium-price.ts baseline
node --env-file=.env.local --import tsx scripts/report-premium-price.ts split
```

The history dates are inclusive UTC. The country series began on November 12, 2026. `analytics/paywalls.byCountry.US` counts every open, including repeat visits. Historical US payments come from the payment ledger for those dates, including payments that had no recorded paywall. Gifts and internal accounts are excluded. Treat net cents per 1,000 opens as a historical reference only. The stored aggregates cannot reconstruct unique US browsers.

## How the test works

1. The standard price endpoint announces the enabled version. Eligible browsers request an offer using their existing browser ID. The server hashes the version and browser ID. Half the hash space selects the higher price during the split. New tabs and return visits keep the same assignment while browser storage persists. Different devices may see different prices.
2. The client hides experimental prices from inline prompts until an offer opens. It records the first visible price in an active purchase modal or a cancellation retry card. Firestore creates one `premiumPriceExposures` document per hash. Prefetching a wallet never counts as a purchase.
3. Hosted and wallet checkout send the displayed amount and currency. The server computes the assignment again. A stale or inconsistent offer gets a refresh message before Stripe can charge it. Experimental checkout uses explicit amounts on the existing Stripe product with adaptive pricing disabled. A browser that never received a test quote uses standard checkout.
4. `premiumPriceCheckouts` links a Stripe session to its test-specific browser hash locally. Only the test version goes to Stripe. The webhook records the payment timestamp and original session ID, including for recovered sessions. The report joins these records after settlement. Full and partial refunds reduce revenue whenever reported.

## Reading the result

Use **net USD cents per 1,000 exposed browsers** for the split decision. Each arm shows all exposed browsers and the subset with seven complete days since first exposure. Conversion and revenue use only that mature subset. Count payments settled within the first seven days. A fully refunded payment contributes zero revenue, but its browser still counts as a buyer and in conversion. Net means after refunds, before payment processing fees. A null rate means there are no mature browsers yet.

Choose a sample size and end date before evaluating the split, using the baseline conversion rate. Compare the concurrent arms. Check conversion, refund share, sample balance, unmatched payments and mismatched prices before interpreting any lift. At equal refund rates, the higher price breaks even if conversion stays above 9.99 / 16.99, or about 58.8% of control. Recheck after the 14-day refund period. Missing exposures or session links can lower attributed results. The report flags unmatched purchases and price discrepancies.

## Checking the split

Assignments are not stored, only shown offers. The arm is a pure hash of the browser ID, so the report recomputes it for every US guest in `learnerDays` (guests who answered a question) from the first to the last offer day. The card shows how many of those guests belong to each price and how many of them saw it. Signed-in learners are left out because `learnerDays` stores their account ID, not the browser ID. The same guests are eligible either way, so a few who never qualified for the test sit in both arms.

- Similar shown shares: an uneven number of shown browsers is most likely chance in the hash.
- Different shown shares: one arm is losing offers between the quote and the paywall. Look there before trusting the comparison.

## Verification and rollback

Run the fake Stripe and Firebase tests without a live purchase.

```sh
node --test tests/us-premium-price.test.cjs tests/guest-checkout-flow.test.cjs tests/checkout-steps.test.cjs tests/pricing.test.cjs
```

Unset the flag and redeploy to end enrollment. Existing Stripe sessions can still settle at the price already accepted. The webhook continues recording them. Start a fresh experiment version before rerunning a finished comparison.

## Public price copy

The homepage, About, developer and quiz pages, DMV and exam FAQs, exam facts, translations and llms.txt name the US price through `usPremiumPriceText()` in `lib/pricing.ts`. It returns "$9.99" in every mode except `split`, where it returns "$9.99 or $16.99" in the copy's language. `next.config.ts` passes the mode to server and client bundles as `NEXT_PUBLIC_US_PRICE_SPLIT`, so the switch is still one variable and a rebuild. The structured US offer shows the same range as an AggregateOffer. Emails keep $9.99. The admin price report shows both prices. New public copy that states the US price uses `usPremiumPriceText()`, not a literal.
