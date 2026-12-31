from math import sqrt

Q = [
    # Form 1
    (
        "A replacement fund earns 6% compounded annually. What will a $125,000 deposit grow to in four years, nearest dollar?",
        "$157,810", ["$148,877", "$155,000", "$167,278"],
        "Four annual compounding periods give $125,000 × 1.06⁴ = $157,810 after rounding. Simple interest would give $155,000 because it omits earnings on prior interest.",
        "F153 Principles of Finance 7.3 future value",
    ),
    (
        "A $50,000 investment returns $9,000, $16,000, $21,000 then $12,000 yearly, evenly within each year. What is simple payback?",
        "3.33 years", ["3.19 years", "3.67 years", "3.45 years"],
        "Receipts total $46,000 after three years, leaving $4,000 to recover. Uniform receipts of $12,000 in year four take another 4,000/12,000 of a year. The four-year average misses the changing annual amounts.",
        "F157 Principles of Finance 16.1 payback period",
    ),
    # Form 2
    ("At 8% annually, what amount at the end of year 2 equals $60,000 at the end of year 5, rounded to dollars?",
     "$47,630",
     ["$44,102", "$51,440", "$48,387"],
     "There are three annual intervals from the end of year 2 to the end of year 5. Discount the payment by dividing $60,000 by 1.08³, giving $47,630.",
     "F154 Principles of Finance 7.3 present value"),
    (
        "Discounted benefits total $86,000. Discounted operating costs are $31,000, plus $50,000 up front. What is the NPV?",
        "A gain of $5,000", ["A gain of $55,000", "A loss of $5,000", "A loss of $55,000"],
        "The present value of all costs is $31,000 + $50,000 = $81,000. Subtracting this from $86,000 leaves $5,000. Omitting initial capital would leave an apparent $55,000 gain.",
        "F158 Principles of Finance 16.2 net present value",
    ),
    # Form 3
    ("At 7% annually, equal year-end lease payments have present cost $40,000. What happens to present cost if each payment moves one year earlier?",
     "It rises by $2,800",
     ["It falls by $2,800", "It rises by $2,617", "It falls by $2,617"],
     "Moving the entire schedule one period earlier removes one discount factor from each payment. Present cost rises by 0.07 × $40,000 = $2,800.",
     "F155 Principles of Finance 8.2 annuity due"),
    (
        "A project costs $100,000 now and returns $121,000 only at year 2. What is its annual IRR?",
        "10.0% per year", ["10.5% per year", "21.0% per year", "17.4% per year"],
        "Zero net present value requires $100,000 = $121,000/(1 + r)². Taking the square root of 1.21 gives 1 + r = 1.10. Dividing the two-year gain by two ignores compounding.",
        "F159 Principles of Finance 16.3 IRR and NPV profiles",
    ),
    # Form 4
    (
        "A permanent fund yields 5% annually. What principal supports $12,000 in yearly withdrawals starting one year from now?",
        "$240,000", ["$252,000", "$228,571", "$228,000"],
        "The first withdrawal is one period away. The level perpetuity is worth $12,000/0.05 = $240,000 today. An immediate first payment would require another $12,000.",
        "F156 Principles of Finance 8.1 level perpetuities",
    ),
    (
        "Annual fixed costs are $84,000. Units sell for $35 and have $21 variable cost. What output breaks even?",
        "6,000 units per year", ["4,000 units per year", "2,400 units per year", "1,500 units per year"],
        "Each unit contributes $35 − $21 = $14 toward fixed costs. Dividing $84,000 by $14 gives 6,000 units. Using the sale price would overlook variable costs.",
        "F160 Principles of Accounting, Volume 2: Managerial Accounting 3.2 break-even in units",
    ),
]

CHECKS = [
    (round(125000*1.06**4), 157810),  # F153
    (round(60000/1.08**3), 47630),  # F154
    (round(.07*40000), 2800),  # F155
    (12000/.05, 240000),  # F156
    (round(3+(50-9-16-21)/12,2), 3.33),  # F157
    (86000-31000-50000, 5000),  # F158
    (round(100*(sqrt(121/100)-1),1), 10),  # F159
    (84000/(35-21), 6000),  # F160
]
