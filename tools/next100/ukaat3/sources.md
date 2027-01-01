# Sources for `ukaat3` (AAT Level 3 Diploma in Accounting)

Every question is original, written by Tigertest from the facts in `facts.py`, which come from
AAT's qualification specification and the primary UK sources below (GOV.UK, HMRC notices,
legislation guidance, ICO, IFRS Foundation, Microsoft support). No AAT sample assessment, mark
scheme, practice assessment, past paper, textbook, publisher pocket notes or commercial question
bank was used or reworded. Research done 2026-12-06.

## Qualification outline and assessment format (official)
- AAT, "AAT Level 3 Diploma in Accounting qualification specification", qualification number
  603/6337/X, version 5.13, published 23 September 2026:
  https://aat.org.uk/files/AAT-Level-3-Diploma-in-Accounting-qualification-specification.pdf
  (fetched 2026-12-06). Gave:
  - Section 4.3: four mandatory units, 400 guided learning hours (TQT 620): Business Awareness,
    Financial Accounting: Preparing Financial Statements, Management Accounting Techniques, Tax
    Processes for Businesses. "The four units are assessed individually through computer-based
    end-of-unit assessments." No synoptic assessment at Level 3 in Q2022.
  - Section 9: all assessments set and marked by AAT, computer based, time-limited, on demand at
    approved venues. Question types "may include multiple-choice questions, numeric gap-fill
    questions, or question tools that replicate workplace activities such as completing an
    extended trial balance". Business Awareness has some extended written responses.
  - Section 10: unit weightings in the qualification grade: Business Awareness 15%, Financial
    Accounting: Preparing Financial Statements 40%, Management Accounting Techniques 30%, Tax
    Processes for Businesses 15%. Grades Distinction 90-100%, Merit 80-89%, Pass 70-79%,
    Unclassified 0-69% or failure of any assessment; "AAT maintains a pass mark of 70% across all
    assessments".
  - Test specifications (Section 11):
    - Business Awareness: partially computer, partially human marked, 2 hours 30 minutes. LO1
      business types, structures, governance and legal framework 25%; LO2 external and internal
      environment 20%; LO3 professional ethics 20%; LO4 new technologies and data security 15%;
      LO5 communicating information to stakeholders 20%.
    - Financial Accounting: Preparing Financial Statements: computer marked, 2 hours 30 minutes.
      LO1 accounting principles 5%; LO2 advanced double entry 10%; LO3 acquisition and disposal of
      non-current assets 10%; LO4 depreciation 10%; LO5 period end adjustments 10%; LO6 trial
      balance and ETB 15%; LO7 financial statements for sole traders and partnerships 20%; LO8
      profitability ratios 10%; LO9 incomplete records 10%.
    - Management Accounting Techniques: partially computer, partially human marked, 2 hours 30
      minutes. LO1 purpose of management accounting 10%; LO2 techniques for costs 15%; LO3
      attributing costs 20%; LO4 budget deviations 15%; LO5 spreadsheet techniques 15%; LO6
      short-term decision making 15%; LO7 cash management 10%.
    - Tax Processes for Businesses (FA2025 and FA2026 versions, same LO weights): computer marked,
      1 hour 30 minutes. LO1 VAT legislation 25%; LO2 calculate VAT 30%; LO3 review and verify VAT
      returns 20%; LO4 payroll principles 15%; LO5 reporting within the organisation 10%. The
      FA2026 unit applies to assessments from 25 January 2027; Northern Ireland rules are not
      assessed; calculation of income tax, NIC and student loan amounts is excluded (figures are
      given).
  - Scope of content used for the facts: the formulas the spec itself states (ROCE with capital
    employed = capital + non-current liabilities, gross and net profit margin, expense/revenue
    percentage, sales revenue, net purchases with carriage inwards, cost of sales, buffer
    inventory, re-order level, maximum inventory, minimum re-order quantity, EOQ, inventory,
    receivables and payables days, working capital cycle); straight-line (percentage or useful
    life, with or without residual value, full year or pro rata) and diminishing balance (full
    year) depreciation; part-exchange; accruals, prepayments and their reversal; irrecoverable
    debts, recovery, specific and general allowances; inventory at lower of cost and NRV item by
    item (IAS 2); IAS 16 capital and revenue expenditure; accounts that can carry either balance
    (VAT, disposals, bank, irrecoverable debts); errors and the suspense account; ETB for sole
    traders only; partnership appropriation and current accounts (interest calculations not
    required); marginal v absorption costing; FIFO and AVCO; high-low; job, batch, unit and
    service costing; allocation, apportionment, direct and step-down reapportionment; overhead
    absorption by machine or labour hours; ABC cost pools and drivers; under and over absorption;
    fixed, flexed and rolling budgets; total variances only (sales price, materials, labour,
    variable overhead, fixed production); the listed spreadsheet functions and tools; CVP
    (break-even, margin of safety, target profit, profit-volume ratio); cash budgets and funding;
    the five ethical principles, threats and safeguards, professional scepticism, whistleblowing,
    money laundering (placement, layering, integration, tipping off, failure to disclose,
    prejudicing an investigation, internal reports and SARs); business types, governance,
    structures, span of control, risk and the four risk responses; PESTLE, supply and demand,
    inflation types, sustainability; automation, AI, blockchain, cloud accounting, outsourcing
    and offshoring, the seven data protection principles, integrity controls, big data's five
    Vs, visualising and communicating information.
- AAT, "Qualifications 2022 resources" and "Qualification specifications and outlines" pages
  (search results 2026-12-06): AAT publishes the specification above and separate Qualification
  Technical Information; the QTI PDF link returned 404 on 2026-12-06, so nothing from it is used.

## VAT (UK, Finance Act 2025 and 2026 rules)
- GOV.UK, "Budget 2026: overview of tax legislation and rates, Annex A: rates and allowances":
  https://www.gov.uk/government/publications/budget-2026-overview-of-tax-legislation-and-rates-ootlar/annex-a-rates-and-allowances
  (fetched 2026-12-06): VAT standard 20%, reduced 5%, zero 0% for 2026-27 and 2027-28;
  registration threshold £90,000 and deregistration threshold £88,000 for both years.
- GOV.UK, "How VAT works: VAT thresholds": https://www.gov.uk/how-vat-works/vat-thresholds
  (fetched 2026-12-06): register above £90,000; may cancel below £88,000; Flat Rate Scheme join
  £150,000 or less, leave above £230,000; Cash Accounting and Annual Accounting join £1.35 million
  or less, leave above £1.6 million.
- GOV.UK, "VAT rates": https://www.gov.uk/vat-rates (search result 2026-12-06, rates confirmed by
  the Budget 2026 annex above).
- HMRC, "Who should register for VAT (VAT Notice 700/1)", last updated 5 August 2026:
  https://www.gov.uk/government/publications/vat-notice-7001-should-i-be-registered-for-vat/vat-notice-7001-should-i-be-registered-for-vat
  (fetched 2026-12-06): historic test at each month end over the previous 12 months, tell HMRC
  within 30 days of the end of the month the threshold was passed, registered from the first day
  of the second month after; future test on the next 30 days alone, tell HMRC within 30 days,
  registered from the date the expectation arose; voluntary registration; exception where
  supplies will not pass the deregistration threshold in the next 12 months.
- HMRC, "Flat Rate Scheme for small businesses (VAT Notice 733)", last updated 18 December 2025:
  https://www.gov.uk/guidance/flat-rate-scheme-for-small-businesses-vat-notice-733--2 (fetched
  2026-12-06): join at £150,000 or less excluding VAT; leave above £230,000 VAT-inclusive income,
  checked on the anniversary of joining; limited cost business (goods under 2% of turnover, or
  over 2% but under £1,000 a year) uses 16.5%; 1% off in the first year of VAT registration;
  flat rate applied to VAT-inclusive turnover; VAT reclaimable on single capital purchases of
  £2,000 or more including VAT; cannot be combined with the Cash Accounting Scheme; can be
  combined with Annual Accounting; VAT invoices still show the normal rate.
- GOV.UK, "VAT Flat Rate Scheme: overview": https://www.gov.uk/vat-flat-rate-scheme (fetched
  2026-12-06).
- GOV.UK, "How VAT works: VAT schemes": https://www.gov.uk/how-vat-works/vat-schemes (fetched
  2026-12-06): annual accounting is one return a year instead of four; cash accounting pays VAT
  when the customer pays.
- HMRC, "Annual accounting scheme (VAT Notice 732)", last updated 22 November 2024:
  https://www.gov.uk/guidance/vat-annual-accounting-notice-732 (fetched 2026-12-06): join up to
  £1,350,000, stay until above £1,600,000; 9 monthly interim payments of 10% of last year's
  liability, or 3 quarterly payments of 25% on request; annual return and balancing payment due
  2 months after the year end; interim payments electronic.
- GOV.UK, "VAT Cash Accounting Scheme" search results and Notice 731 summary (2026-12-06): pay VAT
  when the customer pays; not available with the Flat Rate Scheme; thresholds as above.
- HMRC, "VAT guide (VAT Notice 700)", last updated 25 November 2026:
  https://www.gov.uk/guidance/vat-guide-notice-700 (fetched 2026-12-06, read to character
  200,000): para 3.6 exempt suppliers cannot normally recover VAT on their costs; 7.3.2 prompt
  payment discount, VAT on the amount actually paid; 10.3 business entertainment blocked; 10.6.1
  customer repays input tax not paid within 6 months; 14.2 basic tax point (goods sent or
  collected; services performed), invoice within 14 days, earlier invoice or payment; 14.3
  continuous supplies; 14.4 sale or return, 12 months; 16.2.3 VAT invoice within 30 days of the
  tax point; 16.6 simplified invoice for supplies of £250 or less; 17.5 total VAT on an invoice
  may be rounded down to a whole penny.
- HMRC, "How to fill in and submit your VAT Return (VAT Notice 700/12)", last updated 19 December
  2025: https://www.gov.uk/guidance/how-to-fill-in-and-submit-your-vat-return-vat-notice-70012
  (fetched 2026-12-06): boxes 1, 3, 4, 5, 6 and 7; boxes 6 and 7 exclude VAT; exports zero-rated
  so not in box 1; postponed import VAT in box 1 and box 4; return and payment usually due 1
  calendar month and 7 days after the period end; annual accounting 2 months.
- GOV.UK, "Sending a VAT Return: When to do a VAT Return": https://www.gov.uk/submit-vat-return
  (search result 2026-12-06): one calendar month and 7 days.
- GOV.UK, "Charge, reclaim and record VAT: Keeping VAT records":
  https://www.gov.uk/charge-reclaim-record-vat/keeping-vat-records (search result 2026-12-06):
  keep VAT records for at least 6 years (10 years for OSS or MOSS, not used).
- GOV.UK, "Sending a VAT Return: Correct errors in your VAT Return":
  https://www.gov.uk/submit-vat-return/correct-errors-in-your-vat-return (fetched 2026-12-06):
  correct on the next return errors from the previous 4 years with a net value of £10,000 or
  less, or between £10,000 and £50,000 but under 1% of box 6 sales; otherwise, and for deliberate
  errors, report separately; net value goes in box 1 or box 4.
- GOV.UK, "Check how to tell HMRC about VAT Return errors", updated 8 September 2025:
  https://www.gov.uk/guidance/check-if-you-need-to-report-errors-in-your-vat-return (fetched
  2026-12-06): form VAT652 can no longer be used.
- HMRC, "Penalty points and penalties if you submit your VAT Return late", updated 1 March 2023:
  https://www.gov.uk/guidance/penalty-points-and-penalties-if-you-submit-your-vat-return-late
  (fetched 2026-12-06): one point per late return; thresholds annual 2, quarterly 4, monthly 5;
  nil and repayment returns count.
- HMRC, "Relief from VAT on bad debts (VAT Notice 700/18)", updated 18 September 2025:
  https://www.gov.uk/guidance/relief-from-vat-on-bad-debts-notice-70018 (fetched 2026-12-06):
  VAT already accounted for and paid; debt written off to a separate bad debt account; at least 6
  months from the later of payment due date and supply date; claim within 4 years and 6 months;
  claimed in box 4; cash accounting users do not need it.
- HMRC, "Business entertainment (VAT Notice 700/65)", updated 3 June 2026:
  https://www.gov.uk/guidance/business-entertainment-and-vat-notice-70065 (fetched 2026-12-06):
  UK business contacts blocked; overseas customers not blocked if reasonable and for business;
  employees recoverable; directors or partners alone not input tax; mixed groups, only the
  employee share recoverable.
- HMRC, "Motoring expenses (VAT Notice 700/64)", updated 19 December 2024:
  https://www.gov.uk/guidance/vat-on-motoring-expenses-notice-70064 (fetched 2026-12-06): car
  purchase VAT generally blocked, recoverable for taxis, driving instruction, self-drive hire and
  cars used exclusively for business; leased cars 50% block; selling a blocked car is exempt;
  road fuel scale charge by CO2 emissions, output tax, all-or-nothing for cars with private fuel.
- HMRC, "Partial exemption (VAT Notice 706)", updated 16 December 2025:
  https://www.gov.uk/guidance/partial-exemption-vat-notice-706 (fetched 2026-12-06): de minimis
  when exempt input tax is no more than £625 a month on average and no more than half of all
  input tax.
- GOV.UK, "Completing your VAT Return to account for import VAT" (search result 2026-12-06):
  postponed VAT accounting in box 1 and box 4, import value in box 7.

## Payroll
- GOV.UK, "Running payroll": https://www.gov.uk/running-payroll (fetched 2026-12-06): FPS on or
  before payday; payslips; pay HMRC by the 22nd, or the 19th by post; tell HMRC about a new
  employee on or before their first payday; starter checklist if there is no P45.
- GOV.UK, "Payroll information to report to HMRC" (search result 2026-12-06): EPS by the 19th of
  the following tax month; tax months run from the 6th to the 5th.
- GOV.UK, "Payroll: annual reporting and tasks": https://www.gov.uk/payroll-annual-reporting
  (fetched 2026-12-06): P60 to employees by 31 May; report expenses and benefits by 6 July.
- HMRC, "2025 to 2026: Employer further guide to PAYE and National Insurance contributions
  (CWG2)", updated 11 November 2026:
  https://www.gov.uk/government/publications/cwg2-further-guide-to-paye-and-national-insurance-contributions/2025-to-2026-employer-further-guide-to-paye-and-national-insurance-contributions
  (fetched 2026-12-06, first 100,000 characters): FPS for each pay period; last FPS or EPS of the
  year marked as the final submission.
- GOV.UK, "PAYE and payroll for employers: Keeping records":
  https://www.gov.uk/paye-for-employers/keeping-records (fetched 2026-12-06): keep records 3
  years from the end of the tax year they relate to.

## Ethics and money laundering
- AAT, "Professional ethics": https://aat.org.uk/about-aat/professional-ethics (fetched
  2026-12-06): the AAT Code of Professional Ethics is based on the IESBA Code; five fundamental
  principles (integrity, objectivity, professional competence and due care, confidentiality,
  professional behaviour).
- AAT Comment (AAT's own site), "Study tips: fundamental principles, threats and safeguards, part
  1", 6 June 2017:
  https://www.aatcomment.org.uk/learning/study-tips/study-tips-fundamental-principles-threats-and-safeguards-part-1/
  (fetched 2026-12-06): conceptual framework (identify and evaluate threats, apply safeguards
  that eliminate or reduce them to an acceptable level); the five threats and their meanings;
  familiarity example of preparing a relative's accounts.
- HMRC, "Economic Crime Supervision Handbook ECSH23000: The Proceeds of Crime Act 2002", updated
  1 December 2026: https://www.gov.uk/hmrc-internal-manuals/economic-crime-supervision-handbook/ecsh23000
  (fetched 2026-12-06): principal offences (concealing, arranging, acquisition), failure to
  disclose in the regulated sector, nominated officer offence, tipping off, SARs to the NCA.
- Gambling Commission, "What is meant by the proceeds of crime and money laundering":
  https://www.gamblingcommission.gov.uk/guidance/duties-and-responsibilities-under-the-proceeds-of-crime-act-2002/poca-part-2-1-what-is-meant-by-the-proceeds-of-crime-and-money-laundering
  (fetched 2026-12-06): placement, layering, integration in that order; criminal property
  includes anything bought with criminal proceeds.

## Business, data and technology
- GOV.UK and Business.gov.uk setup guidance (search results 2026-12-06; Business.gov.uk "Setting
  up as a formal business" fetched):
  https://www.business.gov.uk/support/business-structures-governance-and-ethics/setting-up-formal-business/
  general partners share the business's debts; limited partners liable up to their contribution;
  LLP members not personally liable; sole traders personally responsible for losses
  (https://www.gov.uk/set-up-sole-trader).
- ICO, "A guide to the data protection principles":
  https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/
  (fetched 2026-12-06): the seven UK GDPR principles.

## Accounting standards
- IFRS Foundation, "IAS 16 Property, Plant and Equipment" summary page:
  https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment/
  (fetched 2026-12-06): initial measurement at cost; cost is purchase price including import
  duties and non-refundable purchase taxes, after trade discounts and rebates, plus costs directly
  attributable to bringing the asset to working condition. The full standard text is behind the
  IFRS Digital paywall, so exclusions (training, general overheads) rest on the search-result
  summary of IAS 16 para 19 and are used only as distractors, never as keys.
- IFRS Foundation, IAS 2 Inventories (search result summary 2026-12-06, full text paywalled):
  costs excluded from inventory include abnormal waste, storage, administrative overheads and
  selling costs; NRV deducts costs necessary to sell. The lower of cost and NRV, item by item,
  is stated in the AAT specification (FAPS 5.3.4).

## Spreadsheets
- Microsoft Support, "Excel functions (by category)":
  https://support.microsoft.com/en-us/excel/excel-functions-by-category (fetched 2026-12-06):
  COUNT, COUNTA, COUNTIF, SUMIF, ROUNDUP, ROUNDDOWN, DAYS, VLOOKUP, HLOOKUP, FORECAST.
- Microsoft Support, "Display the relationships between formulas and cells" (search result
  2026-12-06): precedents and dependents, Trace Precedents and Trace Dependents.

## Settled accounting technique
Double entry, period-end adjustments, partnership appropriation, CVP, overhead absorption,
inventory valuation and variance mechanics are the field's settled methods named in the AAT
specification; every such fact on the sheet is tagged to the specification paragraph that puts
it in scope, and every worked number is checked by hand.

## Could not be confirmed (left out)
- The current AAT Code of Professional Ethics PDF and the unit QTI documents (links not reachable
  by search, QTI 404). Threat and safeguard facts rest on AAT's own pages above.
- The AAT reference material given in the Tax Processes assessment (not published openly).
- VAT late payment penalty percentages and interest rates (changed in 2025, rates move with Bank
  Rate), the £200 late submission penalty amount, payroll penalty amounts, NIC and income tax
  rates and thresholds (the unit excludes calculating them), Companies House fees.
- The registration-timing rule for new employers (no page fetched states it).

## Left out on purpose
- Northern Ireland VAT rules (not assessed), OSS and margin schemes, the capital goods scheme.
- Partnership ETB (excluded by the spec), VAT on part-exchanges (excluded), interest on capital
  and drawings calculations (excluded).
- Extended written responses, ETB and ledger tools, spreadsheet tasks done in a live worksheet:
  reduced to four-option knowledge and calculation items.
- AAT does not publish question counts per unit assessment, so the per-test split follows the
  unit grade weights and learning outcome weights above.

## Duplicates
`check-duplicates.ts ukaat3` printed CLEAR on 2026-12-06. Siblings `aatl2` (AAT Level 2, a
different qualification: bookkeeping, costing basics, business environment) and `accafa` (ACCA
Financial Accounting, IFRS for companies) are different papers; Level 3 adds final accounts for
sole traders and partnerships, management accounting techniques, VAT and payroll and business
awareness at diploma level.

## Question review, 2026-12-21

Rechecked the following items against the primary sources listed below.

https://www.gov.uk/set-up-business-partnership

https://www.aatcomment.org.uk/learning/study-tips/foundation-certificate-aq2016/sales-and-purchases-cash-credit-transactions-double-entry-bookkeeping-part-5/

https://openstax.org/books/principles-managerial-accounting/pages/8-2-compute-and-evaluate-materials-variances

https://openstax.org/books/principles-managerial-accounting/pages/8-3-compute-and-evaluate-labor-variances

- Business.gov.uk, setting up a formal business, read 2026-12-21. https://www.business.gov.uk/support/business-structures-governance-and-ethics/setting-up-formal-business/
  UKAAT3-BUS-002

- GOV.UK, Set up a business partnership, read 2026-12-21. https://www.gov.uk/set-up-business-partnership
  UKAAT3-BUS-002

- AAT Comment, fundamental principles, threats and safeguards, part 1, read 2026-12-21. https://www.aatcomment.org.uk/learning/study-tips/study-tips-fundamental-principles-threats-and-safeguards-part-1/
  UKAAT3-ETH-003

- AAT Comment, double-entry bookkeeping part 5, read 2026-12-21. https://www.aatcomment.org.uk/learning/study-tips/foundation-certificate-aq2016/sales-and-purchases-cash-credit-transactions-double-entry-bookkeeping-part-5/
  UKAAT3-PRI-006

- OpenStax Principles of Managerial Accounting, read 2026-12-21. https://openstax.org/books/principles-managerial-accounting/pages/8-2-compute-and-evaluate-materials-variances
  UKAAT3-VAR-008

- OpenStax Principles of Managerial Accounting, read 2026-12-21. https://openstax.org/books/principles-managerial-accounting/pages/8-3-compute-and-evaluate-labor-variances
  UKAAT3-VAR-008

## Official recheck for 2027

- AAT, Level 3 Diploma in Accounting specification v5.13 (23 September 2026), https://www.aat.org.uk/files/AAT-Level-3-Diploma-in-Accounting-qualification-specification.pdf, fetched 2027-01-01: weights 15/40/30/15, 2 h 30 min x 3 and 1 h 30 min, 70% pass mark, FA2026 tax unit from 25 January 2027 with the same scope and weights as FA2025. GOV.UK VAT pages read the same day: registration £90,000, flat rate £150,000, cash and annual accounting £1.35 million in and £1.6 million out. Unchanged.
