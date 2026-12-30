"""Original Series 27 practice. See facts.py and sources.md."""

Q = [
    # Block 1
    (
        "Adjusted collateral falls below a secured demand note's unpaid principal. Who must receive immediate written notice?",
        'Lender and examining authority',
        ['Lender and independent accountant', 'Examining authority and custodian', 'Custodian and independent accountant'],
        "Notify the lender and the broker's examining authority immediately. The lender's period to add collateral runs from transmission of that notice.",
        'F247 SEA 15c3-1d(b)(6)',
    ),
    ("A cash customer resells ordinary stock before paying. No exception applies. How long is delayed payment suspended?",
     "90 calendar days",
     ["60 calendar days", "60 business days", "90 business days"],
     "Regulation T removes delayed payment privileges for 90 calendar days following the sale. The customer may still trade by paying in full by the trade date.",
     "F237 Reg T 220.8(c)"),
    (
        "A short bond has $80,000 principal and $56,000 market value. What's maintenance under FINRA's general bond schedule?",
        '$16,800',
        ['$2,800', '$4,000', '$24,000'],
        'Compare 5% of principal, or $4,000, with 30% of market value, or $16,800. Use the larger amount. Applying 30% to par would overstate it.',
        'F230 FINRA 4210(c)(4)',
    ),
    (
        "A clearing participant documents a long-sale stock fail on Monday's settlement. With no holidays, what's the ordinary Regulation SHO closeout deadline?",
        "Thursday's opening",
        ["Tuesday's opening", "Wednesday's close", "Thursday's close"],
        'For a documented long sale, close out by the start of regular trading on the third settlement day following settlement. Tuesday is day one and Thursday is day three.',
        'F241 Regulation SHO 204(a),(a)(1)',
    ),
    (
        'A customer buys $3,400 of margin stock in a new margin account. What minimum deposit satisfies Reg T and FINRA?',
        '$2,000',
        ['$850', '$1,700', '$3,400'],
        "Regulation T gives $1,700 at 50%, but FINRA's $2,000 equity floor is higher. The purchase exceeds $2,000, so the purchase cost cap does not reduce the deposit.",
        'F226 Reg T 220.12(a), FINRA 4210(b)',
    ),
    # Block 2
    (
        "A customer shorts 800 shares now at $12 each. What maintenance amount does FINRA's standard schedule require?",
        '$4,000',
        ['$2,000', '$2,880', '$4,800'],
        'Compare $5 per share with 30% of market value. At $12 the percentage gives $3.60 per share, so use $5 times 800 shares.',
        'F229 FINRA 4210(c)(2)-(3)',
    ),
    (
        "What's the shortest stated term for an ordinary nontemporary subordinated loan under the SEC capital rule?",
        'One year',
        ['Six months', 'Two years', 'Three years'],
        'An ordinary satisfactory subordination agreement has a minimum one-year term and must be written and enforceable. Temporary financing has separate eligibility rules.',
        'F244 SEA 15c3-1d(b)(1)-(4)',
    ),
    (
        "A standard margin account holds $44,000 long stock against $35,000 debt. What's the FINRA maintenance deficiency?",
        '$2,000',
        ['$6,500', '$9,000', '$11,000'],
        'Equity is $44,000 minus $35,000, or $9,000. FINRA requires 25% of market value, or $11,000. The deficiency is the $2,000 gap.',
        'F228 FINRA 4210(c)(1)',
    ),
    (
        'A carrier adds an introducing firm. How far in advance must FINRA receive identifying notice at the latest?',
        'Ten business days',
        ['Five business days', 'Fifteen business days', 'Twenty business days'],
        "Send the notice as early as possible and at least ten business days before carrying the new firm's accounts. The notice identifies the introducing firm by name and CRD number.",
        'F243 FINRA 4311(b)(3)',
    ),
    (
        "A secured demand note is backed by $220,000 qualifying unrestricted common stock. Ignoring concentration, what's its collateral value?",
        '$154,000',
        ['$66,000', '$187,000', '$198,000'],
        'The secured demand note uses a 30% deduction for ordinary residual-category stock. Subtract $66,000 from $220,000. The usual 15% inventory haircut would overstate collateral.',
        'F245 SEA 15c3-1d(a)(2)(iii),(b)(6)',
    ),
    # Block 3
    (
        'An unmet $7,500 Regulation T call expires with a $4,200 deficiency. What amount must liquidation cover?',
        '$4,200',
        ['$3,300', '$7,500', '$11,700'],
        'The creditor liquidates enough to meet the call or eliminate the current deficiency, whichever takes less. Covering $4,200 clears the remaining deficiency here.',
        'F234 Reg T 220.4(d)',
    ),
    ("A dealer sends a secured demand note deficiency notice Friday. Without cure, reduction or holiday, when must collateral sales begin?",
     "Monday at noon",
     ["Monday at close", "Tuesday at noon", "Tuesday at close"],
     "The lender can add enough collateral before noon on the next business day. At noon Monday the dealer must start selling for the lender's account if the deficiency remains.",
     "F248 SEA 15c3-1d(b)(6)(i)-(iii)"),
    (
        'No correspondent exceeds the extension ratio this month. When must a FINRA-examined clearing firm report that result?',
        'Within five business days',
        ['Within ten business days', 'Within 15 business days', 'Within 17 business days'],
        'The clearing firm must report even when no correspondent exceeds the threshold. File that result within five business days after month-end.',
        'F239 FINRA 4230(b)',
    ),
    (
        'A regular-way stock purchase creates a Regulation T call Tuesday. Without holidays or extensions, when is payment due?',
        'Friday',
        ['Wednesday', 'Thursday', 'Monday'],
        'Add two business days to the one-business-day settlement cycle. Wednesday, Thursday and Friday are the three business days after this trade.',
        'F232 Reg T 220.2 and 220.4(c), SEA 15c6-1(a)',
    ),
    ("A secured demand note started at $600,000. What total cap does the SEC place on principal reductions for collateral shortfalls?",
     "$90,000",
     ["$60,000", "$120,000", "$180,000"],
     "The total cap is 15% of original principal, or $90,000. Any reduction requires prior written consent from the broker and examining authority and must meet the applicable capital tests.",
     "F249 SEA 15c3-1d(b)(6)(iii)"),
    # Block 4
    (
        'A carrier wants its fully disclosed introducer to send customer statements on its behalf. What FINRA action is required?',
        'Prior written approval',
        ['Prior written acknowledgment', 'Notice after the first mailing', 'Annual review of statement samples'],
        'The agreement assigns statement responsibility to the carrier. FINRA must approve in writing before the introducer prepares or sends statements for it.',
        'F238 FINRA 4311(c)(2)',
    ),
    (
        "A firm has adopted FINRA's intraday rules. Two trades cannot be sequenced or grouped. Which order must it assume?",
        'Order giving the highest intraday deficit',
        ['Order giving the lowest intraday deficit', 'Purchases before sales in every case', 'Sales before purchases in every case'],
        'When sequencing cannot be proved and no permitted grouping applies, compute using the order producing the largest deficit. A fixed purchase-first convention can miss it.',
        'F236 FINRA 4210(d)(2)(B)(vi), Notice 26-10',
    ),
    (
        "An eligible dealer needs temporary subordination for an underwriting. What's the longest permitted agreement term?",
        '45 days',
        ['30 days', '60 days', '90 days'],
        'The temporary agreement can run for up to 45 days from its effective date. A dealer can use this exception on at most three occasions in a 12-month period.',
        'F250 SEA 15c3-1d(c)(5)(i)',
    ),
    ("A broker has no stock loan or borrowing agreement. Under Regulation SHO's locate requirement, what must it reasonably expect before accepting a short sale?",
     "Borrowing for delivery when due",
     ["Buying for delivery when due", "Borrowing by the closeout deadline", "Buying by the closeout deadline"],
     "The broker must document reasonable grounds to believe it can borrow the shares for timely delivery. A later closeout deadline for a delivery failure does not extend the locate requirement.",
     "F242 Regulation SHO 203(b)(1)-(2)"),
    (
        'A client shorts $12,000 of ordinary stock without cover. What total margin does Regulation T require, including sale proceeds?',
        '$18,000',
        ['$3,600', '$6,000', '$12,000'],
        'The total requirement is 150% of market value. The $12,000 proceeds cover part of the $18,000 total, leaving $6,000 to supply separately.',
        'F227 Reg T 220.12(c)',
    ),
]

CHECKS = [
    (max(80000*5//100,56000*30//100),16800),  # F230
    (max(3400//2,2000),2000),  # F226
    (max(5*800,12*800*30//100),4000),  # F229
    (44000//4-(44000-35000),2000),  # F228
    (220000*70//100,154000),  # F245
    (min(7500,4200),4200),  # F234
    (600000*15//100,90000),  # F249
    (12000*150//100,18000),  # F227
]
