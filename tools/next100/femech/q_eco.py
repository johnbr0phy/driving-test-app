Q = [
    (
        'A machine will sell for $36,300 in two years. At 10% annual compound interest, what is that receipt worth today?',
        '$30,000',
        ['$29,040', '$30,250', '$33,000'],
        'Discount the future receipt by two annual factors. Dividing $36,300 by 1.10² yields $30,000. A divisor of 1.20 would apply simple interest instead.',
        'F029 Finance, 7.3, present value',
    ),
    (
        'Total machining cost rises from $6,800 at 400 parts to $7,400 at 450. What is the incremental cost per added part?',
        '$12.00 per part',
        ['$16.44 per part', '$17.00 per part', '$1.33 per part'],
        'The cost change of $600 accompanies 50 extra parts. Dividing the changes gives $12 per added part. The final total divided by 450 gives the average over all parts.',
        'F034 Economics, 7.3, average and marginal costs',
    ),
    (
        'A plant deposits $5,000 each year-end at 6% annually. What is the balance immediately after deposit three?',
        '$15,918',
        ['$16,873', '$16,854', '$14,168'],
        "The first deposit earns interest for two years, the second for one and the third for none. The total is $5,000(1.06² + 1.06 + 1) = $15,918. One more year of growth would overstate the balance at deposit three.",
        'F030 Finance, 8.2, future value of an ordinary annuity',
    ),
    (
        'A prototype design has no resale value. Which cost should a firm exclude when deciding whether to finish construction?',
        'The fee paid for completed drawings',
        ['A fee due only if the project is canceled', "A machine's resale value lost by proceeding", 'A tooling payment triggered by completion'],
        'The past design fee cannot be recovered under either choice. A cancellation fee changes the cost of stopping, and lost resale value changes the cost of continuing.',
        'F032 Economics, 2.1, sunk costs',
    ),
    (
        'A fee-free loan has $18,000 outstanding at 1% per month. How much principal does the next $750 month-end payment retire?',
        '$570',
        ['$750', '$180', '$930'],
        "One month's interest on the opening balance is $180. The payment covers that interest first, leaving $750 - $180 = $570 to reduce the balance.",
        'F031 Finance, 8.3, amortization schedule',
    ),
    (
        'Each unit sells for $65 and costs $45 in variable expenses. How many units recover $18,000 in fixed costs?',
        '900 units',
        ['400 units', '277 units', '720 units'],
        'The amount available to cover fixed expense is $65 - $45 = $20 per sale. Dividing $18,000 by $20 gives 900 units. Using the full sale price would ignore variable expense.',
        'F035 Accounting, 3.2, break-even in units',
    ),
    (
        'Using a lathe internally prevents either a $3,200 net rental or a $4,700 net subcontract. What opportunity cost applies?',
        '$4,700',
        ['$3,200', '$7,900', '$1,500'],
        'Using the lathe internally sacrifices $4,700 of net income from the best alternative. Rental and subcontracting are mutually exclusive uses, so adding both overstates the sacrifice.',
        'F033 Economics, 2.1, opportunity cost',
    ),
    (
        'Choose between two feasible machines for maximum net benefit. Upgrading adds $32,000 present cost and $40,000 present benefit. Which incremental benefit-cost ratio and decision follow?',
        '1.25, choose the upgrade',
        ['1.25, keep the basic machine', '0.80, choose the upgrade', '0.80, keep the basic machine'],
        'Divide the additional benefit by the additional cost at their common valuation date. The ratio of 40,000 to 32,000 equals 1.25. The extra benefit exceeds the extra cost, so the upgrade yields a larger net surplus.',
        'F036 Investments 6, Benefit-Cost Ratio Method, pairwise comparisons',
    ),
]

CHECKS = [
    (round(36300/1.1**2),30000),
    ((7400-6800)/(450-400),12),
    (round(5000*sum(1.06**i for i in range(3))),15918),
    (750-18000*.01,570),
    (18000/(65-45),900),
    (max(3200,4700),4700),
    (40000/32000,1.25),
]
