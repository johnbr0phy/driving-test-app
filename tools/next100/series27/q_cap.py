"""Original Series 27 practice. See facts.py and sources.md."""

Q = [
    # Block 1
    (
        "A six-month-old basic-method broker has $2.4 million aggregate indebtedness and a $100,000 floor. What's its minimum net capital?",
        '$300,000',
        ['$100,000', '$160,000', '$240,000'],
        'In the first 12 months of business the debt ratio cannot exceed eight to one. Divide $2.4 million by eight. The $300,000 result exceeds the dollar floor.',
        'F154 SEA 15c3-1(a),(a)(1)(i)',
    ),
    ("Only two independent outside market makers regularly quote both sides of a limited-market stock in reasonable size. With no deemed ready market, what's the standard haircut?",
     "40% on each side",
     ["15% on each side", "40% on the larger side", "15% on the larger side"],
     "SEC Rule 15c3-1 applies 40% to both long and short positions in this case. Charging just the larger side would leave one position out.",
     "F211 SEA 15c3-1(c)(2)(vi)(K)(ii)"),
    ("A dealer holds only an unlisted call priced at $7. Its strike is $36 and the stock trades at $41. What per-share value enters net worth?",
     "$5",
     ["$2", "$7", "$0"],
     "Use intrinsic value for the unlisted call. The stock exceeds the strike by $5. The other $2 of premium is time value.",
     "F185 SEA 15c3-1(c)(2)(i)(B)(2) and /01"),
    ("A fully disclosed introducer receives but never holds customer securities. It joins a firm commitment underwriting without agreeing to buy. What's its SEC capital floor?",
     "$50,000",
     ["$5,000", "$25,000", "$250,000"],
     "A qualifying introducer that receives but does not hold customer securities has a $50,000 net capital minimum. Participation in the underwriting is permitted at this level without a commitment to buy shares.",
     "F159 SEA 15c3-1(a)(2)(iv) and /01"),
    (
        "A broker owes its subsidiary an ordinary unsecured, unsubordinated trade payable. How much enters the parent's standalone aggregate indebtedness?",
        'Full outstanding balance',
        ['Excess over subsidiary equity', 'Balance due within 30 days', 'Amount net of subsidiary cash'],
        'Common ownership alone does not remove the liability from a standalone computation. Include the entire payable absent a specific exclusion.',
        'F174 SEA 15c3-1(c)(1)/09',
    ),
    (
        'What event starts the 30-day aging period for dividends receivable in a net capital calculation?',
        'Payable date',
        ['Declaration date', 'Ex-dividend date', 'Record date'],
        'Count from the date the dividend is payable. Earlier dates determine entitlement or announce the distribution, without starting the receivable aging period.',
        'F178 SEA 15c3-1(c)(2)(iv)(C)',
    ),
    ("An investor commits $310,000 permanently and adds $90,000 withdrawable at will. How much qualifies absent other restrictions?",
     "$310,000",
     ["$0", "$90,000", "$400,000"],
     "Subtract the separately withdrawable capital. Only the $310,000 committed without a withdrawal option remains eligible under these assumptions.",
     "F189 SEA 15c3-1(c)(2)(i)(G)"),
    (
        'Without special relief, whose opinion validates coverage of a pending insurance claim for net capital purposes?',
        'Outside counsel',
        ['Internal counsel', 'Independent accountant', 'Insurance broker'],
        'Outside counsel must support both validity and policy coverage within seven business days of discovery. Written acknowledgment by the insurer is a separate condition.',
        'F180 SEA 15c3-1(c)(2)(iv)(D) and /01',
    ),
    ("A $710,000 irrevocable letter of credit secures borrowed securities worth $680,000. What's the broker's net capital deduction?",
     "$6,800",
     ["$7,100", "$30,000", "$71,000"],
     "The 1% deduction uses the market value of the borrowed securities. Applying it to the letter's face amount would give $7,100.",
     "F195 SEA 15c3-1(c)(2)(iv)(G)"),
    (
        'A fully secured business equipment loan has installments due in 8 and 18 months. Which portion enters aggregate indebtedness?',
        'The 8-month installment',
        ['The 18-month installment', 'Both installments', 'Neither installment'],
        'Only the portion with at least one year left qualifies as fixed debt here. The eight-month installment is current even though the equipment secures the whole loan.',
        'F170 SEA 15c3-1(c)(1)(viii) and /03',
    ),
    ("A qualifying negotiable bank CD matures in 80 days. After the required credit assessment, what's the haircut on $800,000?",
     "$1,000",
     ["$2,000", "$4,000", "$8,000"],
     "The 30-to-under-91-day bracket uses one eighth of one percent. Multiply $800,000 by 0.00125. The next bracket would double that charge.",
     "F206 SEA 15c3-1(c)(2)(vi)(E),(I)"),
    (
        "None of a corporation's subordinated debt qualifies as equity. Without SEC relief, how long may its debt-equity percentage exceed 70%?",
        '90 days',
        ['30 days', '60 days', '120 days'],
        'The rule limits the time above 70% to 90 days. A longer period requires a grant from the SEC following application.',
        'F216 SEA 15c3-1(d)',
    ),
    (
        "A single underwriting commitment has a $64,000 base charge and $23,000 unrealized profit. What's the adjusted deduction before add-backs?",
        '$41,000',
        ['$23,000', '$64,000', '$87,000'],
        'Unrealized profit on that commitment reduces the charge, down to a minimum of zero. Subtract $23,000 from $64,000. A loss would increase the deduction.',
        'F215 SEA 15c3-1(c)(2)(viii)(C)',
    ),
    (
        "A consolidated computation starts with $975,000 net worth. Distribution of subsidiary assets would incur $58,000 tax. What's the adjusted figure?",
        '$917,000',
        ['$946,000', '$975,000', '$1,033,000'],
        'Reduce consolidated net worth by the estimated tax reasonably expected on distribution. The anticipated $58,000 cost reduces the available amount even before an actual distribution.',
        'F225 SEA 15c3-1c(c)(1)-(4)',
    ),
    # Block 2
    ("A Treasury bill reverse repo has a $2 million contract price including accrued interest. The bills are worth $2.4 million. What extra net capital is required?",
     "$30,000",
     ["$40,000", "$200,000", "$240,000"],
     "For Treasury bills, use 105% of the contract price, or $2.1 million. The $2.4 million market value exceeds this by $300,000. Ten percent of that excess is $30,000.",
     "F164 SEA 15c3-1(a)(9)"),
    (
        'Book equity is $760,000 after recognizing a $140,000 satisfactory subordinated loan as debt. What is adjusted worth before other changes?',
        '$900,000',
        ['$620,000', '$760,000', '$1,040,000'],
        'For net capital, exclude liabilities under satisfactory subordination agreements. Because the loan was treated as a liability on the books, add $140,000 back once.',
        'F190 SEA 15c3-1(c)(2)(ii)',
    ),
    (
        'Which haircut schedule applies to a bond unconditionally guaranteed for principal and interest by Canada?',
        'US government securities',
        ['Municipal obligations', 'Nonconvertible corporate debt', 'Bank money market instruments'],
        'A full Canadian federal guarantee of both principal and interest brings the debt under the US government schedule. Use the applicable maturity bracket.',
        'F204 SEA 15c3-1(c)(2)(vi)(C)',
    ),
    ("A $480,000 stock loan payable matches a receivable on borrowed stock by class, issue and quantity. With no other exclusions, how much counts toward aggregate indebtedness?",
     "$72,000",
     ["$0", "$480,000", "$408,000"],
     "The exclusion covers 85% of the matching payable, or $408,000. Include the other 15%, which is $72,000.",
     "F173 SEA 15c3-1(c)(1)(xv)"),
    (
        'A carrier has a $250,000 dollar minimum. Absent a higher designation, below what capital level must it notify FINRA under the dollar test?',
        '$375,000',
        ['$300,000', '$312,500', '$500,000'],
        'The FINRA warning line is 150% of the minimum dollar amount. Multiplying $250,000 by 1.5 gives $375,000. Notice must be prompt and within 24 hours.',
        'F221 FINRA 4120(a)(1)(A)-(B)',
    ),
    (
        "A corporate stock fail to receive is 34 days old. Contract value is $72,000 and market value $77,000. What's the aging deduction?",
        '$5,000',
        ['$10,800', '$11,550', '$72,000'],
        'After 30 calendar days deduct the excess of market over contract. This fail to receive produces a $5,000 charge. Applying a stock haircut would answer a different question.',
        'F193 SEA 15c3-1(c)(2)(iv)(E),(a)(8)(v)',
    ),
    (
        'An alternative-method carrier voluntarily adopts daily customer reserves and wants the 2% debit reduction. What advance written notice applies?',
        'At least 30 days',
        ['At least 15 days', 'At least 60 days', 'No advance notice'],
        'The voluntary daily firm must notify its designated examining authority in writing at least 30 days beforehand. Mandatory daily firms can use the reduction without that advance notice.',
        'F165 SEA 15c3-1(a)(1)(ii)(A), SEC daily reserve FAQs 3-4',
    ),
    (
        "Senior cumulative nonconvertible preferred stock has current dividends and assessed minimal credit risk. What's the haircut on a $170,000 long position?",
        '$17,000',
        ['$11,900', '$25,500', '$34,000'],
        'Cumulative nonconvertible preferred ranking ahead of all other stock qualifies here for 10%. The ordinary common stock rate would overstate the deduction.',
        'F208 SEA 15c3-1(c)(2)(vi)(H)-(I)',
    ),
    ("A clearing firm knows of a continuing FINRA warning condition from day one. Without permission, when does the automatic expansion restriction begin?",
     "Business day 16",
     ["Business day 5", "Business day 6", "Business day 15"],
     "The condition must persist for more than 15 consecutive business days. The separate five-day knowledge requirement is already met, so the restriction starts on day 16.",
     "F222 FINRA 4120(b)(1),(3)"),
    ("Four business days ago, a broker made two free stock shipments to one dealer. The $4,000 and $7,000 remain unpaid. What's the total deduction?",
     "$6,000",
     ["$2,000", "$5,000", "$11,000"],
     "Combine same-day shipments to one broker before applying the $5,000 allowance. Deduct $6,000 of the $11,000 total. After seven business days the full outstanding amount is deducted.",
     "F176 SEA 15c3-1(c)(2)(iv)(B) and /01"),
    (
        'Stock lent as principal rises from $150,000 to $166,000 against $153,000 cash collateral. No margin call is issued. What charge applies?',
        '$13,000',
        ['$3,000', '$16,000', '$19,000'],
        "Compare today's market value with the collateral actually received. The $16,000 price increase overstates the exposure because collateral exceeded the initial value by $3,000.",
        'F192 SEA 15c3-1(c)(2)(iv)(B) and /071, /08',
    ),
    (
        "Unhedged residual-category stocks total $400,000 long and $160,000 short. Before concentration, what's the SEC haircut?",
        '$69,000',
        ['$36,000', '$60,000', '$84,000'],
        'Charge 15% on $400,000 and on the $60,000 of shorts above one quarter of that long side. The total is $60,000 plus $9,000. Netting the sides would understate it.',
        'F209 SEA 15c3-1(c)(2)(vi)(J)',
    ),
    (
        'How long may a nonmunicipal underwriting good-faith deposit remain outstanding after issuer settlement before age requires a deduction?',
        '11 business days',
        ['7 business days', '16 business days', '30 business days'],
        'A nonmunicipal good-faith deposit becomes a deduction after 11 business days from settlement with the issuer. The longer 60-day period applies to municipals.',
        'F179 SEA 15c3-1(c)(2)(iv)(C)',
    ),
    (
        'A dealer owes $290,000 unsecured and $180,000 adequately secured by unsold long inventory. What enters aggregate indebtedness?',
        '$290,000',
        ['$110,000', '$180,000', '$470,000'],
        'Exclude the borrowing adequately secured by securities carried long and unsold. The separate unsecured borrowing remains in full without netting one loan against the other.',
        'F167 SEA 15c3-1(c)(1)(i)-(ii)',
    ),
    # Block 3
    ("To claim consolidation benefits for a controlled majority-owned subsidiary, what distribution window must counsel's opinion support?",
     "30 calendar days",
     ["15 calendar days", "15 business days", "30 business days"],
     "The opinion must show the relevant net assets can be distributed within 30 calendar days. A FINRA member also needs prior written approval for the capital benefit.",
     "F224 SEA 15c3-1c(a)-(b),(d), FINRA 4150(b)"),
    (
        "A dealer holds $325,000 market value of unhedged Treasury notes maturing in exactly five years. What's the haircut?",
        '$13,000',
        ['$6,500', '$9,750', '$16,250'],
        'Five years starts the 4% bracket for US government securities. The 3% bracket ends just before five years. Apply 4% to $325,000.',
        'F201 SEA 15c3-1(c)(2)(vi)(A)(1)',
    ),
    (
        'A dealer wants to leave the alternative net capital method. What does the SEC rule require?',
        'SEC approval on application',
        ['Written notice to its examiner', 'Examiner approval on application', 'Written notice to the SEC'],
        'The dealer elects the method by notifying its examining authority in writing. Once elected, the method continues until the SEC approves a change.',
        'F156 SEA 15c3-1(a)(1)(ii)',
    ),
    (
        "An ordinary municipal bond trades with interest and matures in six years. What's the base deduction on $360,000 market value?",
        '$18,000',
        ['$14,400', '$19,800', '$21,600'],
        'Six years lies in the five-to-under-seven-year bracket for performing municipal bonds. Apply 5% to the market value. The next bracket uses 5.5%.',
        'F203 SEA 15c3-1(c)(2)(vi)(B)(2)',
    ),
    (
        'Before any reserve offset, which balance enters aggregate indebtedness?',
        'Customer free credit',
        ["General partner's credit", 'Deferred tax liability', 'Qualifying subordinated loan'],
        'An ordinary customer free credit is money the firm owes. General partner credits, deferred taxes and debt under satisfactory subordination agreements qualify for exclusions.',
        'F166 SEA 15c3-1(c)(1),(xii)-(xiii)',
    ),
    (
        "A corporate fail to deliver ages six business days. Contract exceeds market by $4,000 and the applicable haircut is $9,000. What's the standard deduction?",
        '$13,000',
        ['$4,000', '$5,000', '$9,000'],
        'The ordinary five-business-day aging point has passed. Add the $4,000 contract premium to the $9,000 haircut. A market premium would reduce the charge.',
        'F198 SEA 15c3-1(c)(2)(ix)',
    ),
    (
        "A parent absorbs the broker's rent. What evidence supports leaving this expense out of the net capital deduction?",
        'Parent can pay from independent resources',
        ["Parent owns all of the broker's equity", 'Rent appears in the consolidated accounts', 'Lease extends beyond the next fiscal year'],
        'The broker must demonstrate the payer has enough resources independent of the broker to cover the expense. Common ownership alone does not establish that capacity.',
        'F188 SEA 15c3-1(c)(2)(i)(F)',
    ),
    (
        "A standard alternative-method broker has $16 million in prescribed aggregate debit items. What's its minimum absent other requirements?",
        '$320,000',
        ['$250,000', '$480,000', '$800,000'],
        'Compare the $250,000 floor with 2% of $16 million. The higher figure is $320,000. The 5% warning threshold serves a different purpose.',
        'F155 SEA 15c3-1(a)(1)(ii)',
    ),
    (
        'A registered open-end fund outside Rule 2a-7 is limited by prospectus to Treasury bonds. What haircut applies to its redeemable shares?',
        '7%',
        ['2%', '10%', '15%'],
        'The qualifying government bond fund takes a 7% charge. The 2% treatment requires a qualifying money market fund. Holding fund shares differs from owning Treasuries directly.',
        'F205 SEA 15c3-1(c)(2)(vi)(D) and /03',
    ),
    (
        'A $67,000 receivable becomes doubtful. A $19,000 reserve already reduces book equity. What further deduction applies?',
        '$48,000',
        ['$19,000', '$67,000', '$86,000'],
        'Deduct the doubtful amount net of established reserves. Taking the full $67,000 again would count the $19,000 loss allowance twice.',
        'F181 SEA 15c3-1(c)(2)(iv)(E)',
    ),
    (
        'A single nonemergency $800,000 withdrawal uses 40% of excess net capital. Absent exceptions, what SEC advance notice applies?',
        'Two business days',
        ['One business day', 'Three business days', 'Five business days'],
        'The withdrawal exceeds both $500,000 and 30% of excess net capital. The SEC advance notice must precede it by two business days. A later filing alone is insufficient.',
        'F217 SEA 15c3-1(e)(1),(4)',
    ),
    ("An introducing broker routinely forwards customer checks payable to itself. If no special exception applies, what's its SEC net capital minimum?",
     "$250,000",
     ["$25,000", "$50,000", "$100,000"],
     "Checks payable to the introducing firm generally bring it within the carrying minimum. Prompt forwarding alone cannot preserve a lower introducing minimum in this case.",
     "F157 SEA 15c3-1(a)(2)(i),(iv) and interpretation (iv)/02"),
    (
        "When may a FINRA member parent take its subsidiary's required fidelity deductible charge instead?",
        "It guarantees the subsidiary's net capital in writing",
        ["It pays the subsidiary's annual premium directly", 'It prepares consolidated financial statements', 'It arranges joint coverage through one insurer'],
        "The parent must itself be a FINRA member and guarantee the subsidiary's net capital in writing. Purchasing a common policy does not transfer the charge.",
        'F199 SEA 15c3-1(c)(2)(xiv), FINRA 4360(c)',
    ),
    ("A sole proprietor has $84,000 personal liabilities and $57,000 nonbusiness assets. What deduction applies to business net worth?",
     "$27,000",
     ["$0", "$57,000", "$84,000"],
     "Personal liabilities reduce capital only to the extent they exceed nonbusiness assets. Subtract $57,000 from $84,000, leaving $27,000.",
     "F191 SEA 15c3-1(c)(2)(iii)"),
    # Block 4
    ("Tentative capital is $2 million. A single qualifying common stock position worth $380,000 clears the size tests. What's the additional concentration charge?",
     "$27,000",
     ["$18,000", "$57,000", "$38,000"],
     "Ten percent of tentative capital is $200,000. Apply the additional 15% charge to the $180,000 excess. Using half the normal rate would understate the common stock charge.",
     "F212 SEA 15c3-1(c)(2)(vi)(M)(1),(3)"),
    (
        'At the deadline, a firm has $600,000 customer payables and $410,000 deposited against a $370,000 reserve requirement. How much indebtedness remains?',
        '$230,000',
        ['$40,000', '$190,000', '$370,000'],
        'The exclusion covers amounts both required and deposited. Use $370,000, leaving $230,000 in aggregate indebtedness. The voluntary excess gives no additional exclusion.',
        'F169 SEA 15c3-1(c)(1)(vii) and /02',
    ),
    (
        "A $750,000 equity withdrawal is the sole change to $3 million excess capital in 30 days. What's the SEC notice timing?",
        'Two business days after withdrawal',
        ['Two business days before withdrawal', 'One business day before withdrawal', 'One business day after withdrawal'],
        'The withdrawal equals 25% of excess capital and exceeds $500,000. It crosses the 20% reporting line but stays below the advance notice trigger of over 30%.',
        'F218 SEA 15c3-1(e)(1)(ii)-(iii),(4)',
    ),
    ("An open commitment covers marketable, unlisted shares in the residual category. They lack Nasdaq NMS designation. What initial deduction rate applies?",
     "30%",
     ["15%", "20%", "40%"],
     "Use 30% for this open commitment. The ordinary inventory rate does not apply because the class and issue lack the specified exchange listing or designation.",
     "F214 SEA 15c3-1(c)(2)(viii)(A)"),
    (
        "An unresolved short stock difference worth $48,000 reaches 21 business days after discovery. Without an extension, what's the total deduction?",
        '$36,000',
        ['$12,000', '$24,000', '$48,000'],
        'At 21 business days the cumulative charge is 75% of market value. The full $48,000 charge applies at 28 business days.',
        'F196 SEA 15c3-1(c)(2)(v)(A),(C)',
    ),
    (
        'Which details must match to fully offset a fail-to-receive payable with a fail-to-deliver receivable in aggregate indebtedness?',
        'Security issue and quantity',
        ['Security class and price', 'Execution date and quantity', 'Trade value and counterparty'],
        'The matching provision requires the same issue and quantity. Matching the issuer or the dollar amount alone is insufficient.',
        'F168 SEA 15c3-1(c)(1)(iii)',
    ),
    (
        "A private reverse repo's $800,000 resale price excludes $6,000 accrued interest. Market value is $790,000. Before offsets, what's the deficit?",
        '$16,000',
        ['$4,000', '$6,000', '$10,000'],
        'Include accrued interest in the contract price, giving $806,000. Subtract the $790,000 market value to find the $16,000 deficit.',
        'F194 SEA 15c3-1(c)(2)(iv)(F)(1)-(2)',
    ),
    (
        'What SEC dollar floor applies to a broker operating under the special-bank-account exemption in Rule 15c3-3(k)(2)(i)?',
        '$100,000',
        ['$5,000', '$50,000', '$250,000'],
        'The special-account exemption carries a $100,000 minimum. The $50,000 tier concerns a different type of fully disclosed introducing business.',
        'F158 SEA 15c3-1(a)(2)(ii), 15c3-3(k)(2)(i)',
    ),
    (
        'A performing one-year municipal discount note trades with interest and matures in 120 days. Which haircut applies?',
        '0.25%',
        ['0.125%', '0.5%', '1.0%'],
        'The original term qualifies for the short municipal schedule. With 91 to under 181 days remaining, the rate is one quarter of one percent.',
        'F202 SEA 15c3-1(c)(2)(vi)(B)(1)',
    ),
    (
        "A dealer omitted a $26,000 proprietary gain and a $17,000 short-position loss. What's the marking adjustment before haircuts?",
        'Increase worth by $9,000',
        ['Reduce worth by $9,000', 'Increase worth by $43,000', 'Reduce worth by $43,000'],
        'Mark both long and short positions to market. Add the omitted gain and subtract the loss, for a net increase of $9,000.',
        'F184 SEA 15c3-1(c)(2)(i)(A)-(B)',
    ),
    (
        'When does an otherwise collectible mutual fund redemption receivable become nonallowable from age alone?',
        'After 16 business days',
        ['After 7 business days', 'After 11 business days', 'After 30 business days'],
        'The mutual fund redemption rule applies once the receivable exceeds 16 business days. The seven-business-day rule covers ordinary free shipments.',
        'F177 SEA 15c3-1(c)(2)(iv)(B)',
    ),
    (
        "A market maker's 30-day averages are 50 stocks above $5 and 20 at $5. What does the market-making test require?",
        '$145,000',
        ['$100,000', '$125,000', '$175,000'],
        'Charge $2,500 for each market above $5 and $1,000 for each at or below $5. The result is $125,000 plus $20,000. Other applicable minimums still matter.',
        'F162 SEA 15c3-1(a)(4)',
    ),
    (
        'A carrier plans covered distributions. What period does FINRA use to aggregate net amounts against 10% of excess capital?',
        '35 rolling calendar days',
        ['30 rolling calendar days', '35 rolling business days', '30 rolling business days'],
        'FINRA requires prior written approval above the 10% limit measured over 35 rolling calendar days. The SEC withdrawal notice test uses a separate 30-day window.',
        'F220 FINRA 4110(c)(2)',
    ),
    (
        'A firm carries $92,000 equipment, $18,000 prepaid rent and $30,000 goodwill. With no related debt, what net capital deduction applies?',
        '$140,000',
        ['$48,000', '$110,000', '$122,000'],
        'The equipment is fixed, the rent is prepaid and goodwill is intangible. Deduct all three carrying amounts. There is no excluded fixed debt to reduce the charge.',
        'F175 SEA 15c3-1(c)(2)(iv)(A)',
    ),
]

CHECKS = [
    (max(2400000//8,100000),300000),  # F154
    (41-36,5),  # F185
    (400000-90000,310000),  # F189
    (680000//100,6800),  # F195
    (800000//800,1000),  # F206
    (64000-23000,41000),  # F215
    (975000-58000,917000),  # F225
    ((2400000-2000000*105//100)//10,30000),  # F164
    (760000+140000,900000),  # F190
    (480000*15//100,72000),  # F173
    (250000*150//100,375000),  # F221
    (77000-72000,5000),  # F193
    (170000//10,17000),  # F208
    (4000+7000-5000,6000),  # F176
    (166000-153000,13000),  # F192
    ((400000+160000-400000//4)*15//100,69000),  # F209
    (325000*4//100,13000),  # F201
    (360000*5//100,18000),  # F203
    (9000+4000,13000),  # F198
    (max(250000,16000000*2//100),320000),  # F155
    (67000-19000,48000),  # F181
    (84000-57000,27000),  # F191
    ((380000-2000000//10)*15//100,27000),  # F212
    (600000-min(410000,370000),230000),  # F169
    (750000*100//3000000,25),  # F218
    (48000*75//100,36000),  # F196
    (800000+6000-790000,16000),  # F194
    (26000-17000,9000),  # F184
    (50*2500+20*1000,145000),  # F162
    (92000+18000+30000,140000),  # F175
]
