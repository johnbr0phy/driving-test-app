# cfal2: deferred 2026-12-12

No free candidate-level source could be read for about a third of the 2027 Level II outline. The 2027 topic outline PDF needs a CFA Institute sign-in. sources.md lists the modules with no source under "Could not be sourced" (time series, machine learning, big data, economic growth, IAS 19 and IFRS 2, financial institutions, residual income, multiples, arbitrage-free valuation and OAS, ETFs, real estate valuation, Standards guidance II to VII).

facts.py (145 facts) passes check_facts, but no topics.json was written, since a plan without those modules would misrepresent the exam.

Next run: find free pages (open textbooks, university finance notes, IFRS pages) for the modules above, then write topics.json and trim the spec's landing text and aliases to what the facts cover.

## Second attempt: still deferred, 2026-12-12

What changed:
- A second research pass (14 web searches) found free sources for most of the first gap list and
  added 68 facts (F156 to F223): time series (AR(1), unit roots, Dickey-Fuller, cointegration,
  ARCH), machine learning (bias and variance, overfitting, cross-validation, ridge and lasso),
  economic growth (growth accounting, capital deepening, Solow steady state), IAS 19 (cost
  components, P&L versus OCI), IFRS 2 (equity- and cash-settled awards, vesting conditions),
  residual income, justified multiples, arbitrage-free valuation and OAS, ETF creation and
  redemption, direct capitalisation of real estate, and Standards guidance II(A) and III(B).
  check_facts PASS (213 facts, 5 definitions). sources.md records every page, dated.
- No fact on the sheet has been through a fact gate. The first run deferred in research, and this
  run did not gate the new facts either (see below).

Why it is still deferred:
1. Some outline modules still have no free candidate-level source: Big Data Projects, Analysis of
   Financial Institutions, Integration of FSA Techniques, and Standards guidance for III(A), III(C)
   to VII. sources.md lists them under "Still not sourced after the second pass". A topics.json
   that left these out would misrepresent the exam, so none was written, and the spec's landing
   text and aliases were not trimmed.
2. This run could not start fresh reader sub-agents, so no gate could run (fact gate, options-only,
   source check, blind review). The workflow allows only fresh readers for those roles, so no
   questions were written.

What would unblock it:
- Fetch the per-Standard guidance pages listed in sources.md (one search each, or a decision that
  links on an owner page already read may be fetched).
- Find free sources for financial institutions (for example a bank regulator's CAMELS or Basel III
  liquidity page) and for big data project steps (a university text-mining course page).
- Then write topics.json over every outline area, run the fact gate on all 213+ facts, and build
  the bank in an environment where reader sub-agents can be started.

## Third attempt: research done, gate next, 2026-12-12

- 2026-12-12: ten more searches added 37 facts (F224 to F260): Big Data Projects (precision,
  recall, F1, accuracy on skewed data, stemming, lemmatization, stop words), Analysis of Financial
  Institutions (Basel III capital, leverage, LCR and NSFR minimums from the BIS September 2026
  monitoring report; CAMELS from the FDIC 1996 UFIRS checked against the FFIEC December 2026
  revision), the IAS 19 discount rate, the five-way DuPont identity, and Standards guidance III(A),
  III(C), IV(A) and V(A). check_facts PASS (250 facts, 6 definitions). topics.json written over all
  ten topic areas; --used cannot pass until a bank exists.
- 2026-12-12: still thin, with no free candidate-level source found: Integration of FSA Techniques
  (one fact, the DuPont identity, flagged for the gate), insurers' metrics, IAS 19 net interest,
  Portfolio Construction's "Economics and Investment Markets" module, and Standards guidance for
  III(D), IV(C), V(C) and VII. Corporate Finance sits at its 60% minimum (10 facts for a pool of 16).
- Next: run the fact gate on all 250 facts (none has passed one), then decide whether the thin
  areas above are acceptable or need another source before writing questions.
