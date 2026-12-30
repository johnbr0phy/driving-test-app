"""Original FE Environmental practice problems. Source tags refer to facts.py."""

from math import sqrt

Q = [
    # Form 1
    (
        'A cap repair costs $72,000 four years from now. At 5% compounded annually, what deposit today covers it?',
        '$59,235',
        ['$57,600', '$60,000', '$87,516'],
        'Discount the future repair payment over four periods. The deposit is $72,000/(1.05)⁴, about $59,235. Dividing by 1.20 would use simple interest over all four years.',
        'F042 [fina] Equation 8.11',
    ),
    (
        'Water reuse costs $48,000/year plus $1.60/m³. At $2.80/m³ revenue, what annual sales volume breaks even?',
        '40,000 m³/year',
        ['17,143 m³/year', '30,000 m³/year', '10,909 m³/year'],
        'Each cubic meter contributes $2.80 - $1.60 = $1.20 toward fixed costs. Covering $48,000 requires 48,000/1.20 = 40,000 m³/year. Dividing by the selling price ignores variable cost.',
        'F052 [frac] Break-even in units',
    ),
    (
        'A city compares rebuilding a clarifier with replacing it. Which payment can it exclude as sunk?',
        "Nonrefundable cost of last year's survey",
        ['Rental for temporary tanks during rebuilding', 'Removal charge for the old tank under replacement', 'Overtime needed for the longer shutdown'],
        'The survey has already been paid for and cannot be recovered under either choice. Rental, removal and overtime depend on what the city decides, even if the amounts are already known.',
        'F050 [fincost] Sunk costs',
    ),
    # Form 2
    (
        'Leak repairs save $13,000 each year-end for six years. At 6% annually, what are those savings worth today?',
        '$63,925',
        ['$67,761', '$54,987', '$78,000'],
        'The six savings start one year from now. Their present worth is $13,000 × [1 - (1.06)⁻⁶]/0.06 = $63,925 rounded. Moving every saving a year earlier raises it to about $67,761.',
        'F044 [fina] Equation 8.19',
    ),
    (
        'A recovery unit costs $50,000 now and returns $60,500 once in two years. What annual IRR results?',
        '10.0% per year',
        ['9.1% per year', '10.5% per year', '21.0% per year'],
        'Set present value of the single receipt equal to cost. Then (1 + i)² = 60,500/50,000 = 1.21, so i = 0.10. Dividing the two-year gain of 21% by two misses compounding.',
        'F048 [finr] Internal rate of return equation',
    ),
    ("A plant sells recovered metal for $31,000 annually. Processing costs $6,000 and freight costs $4,000 annually. What is the net recovery credit after both costs?",
     "$21,000 per year",
     ["$25,000 per year", "$27,000 per year", "$31,000 per year"],
     "The credit is what the plant keeps after preparing and delivering the metal. Deduct both extra charges from proceeds to get $31,000 - $6,000 - $4,000 = $21,000 per year. Gross sales overstate the saving.",
     "F054 [cost] 2.4.2, pages 13-14"),
    # Form 3
    ("A $90,000 screen lasts eight years without salvage. At 8% annually, what is its equivalent annual capital cost?",
     "$15,661 per year",
     ["$14,116 per year", "$11,250 per year", "$18,450 per year"],
     "Annualize the initial price with the capital recovery factor. The result is $90,000 × 0.08/[1 - (1.08)⁻⁸] = $15,661 per year rounded. Straight division by eight leaves out the cost of capital.",
     "F047 [cost] 2.5.4.2, equations 2.7 to 2.8a"),
    (
        'A utility stores equipment in a rentable shed. Which benefit measures the opportunity cost?',
        'Net rent available from the best tenant',
        ['Maintenance incurred under both uses', 'Annual accounting depreciation on the shed', 'Market price of the stored equipment'],
        'Using a scarce building for one purpose sacrifices the benefit of the best alternative use. The lost benefit is rent after rental expenses. Costs common to both uses cancel in the comparison.',
        'F051 [fincost] Opportunity costs',
    ),
    (
        'An upgrade costs $45,000 now and saves $24,000 then $32,000 at the next two year-ends. At 10% annually, what is its net present value?',
        '+$3,264',
        ['+$1,281', '+$5,909', '+$11,000'],
        "Year one contributes $24,000/1.10 and year two contributes $32,000/1.10² in today's dollars. Together they give $48,264 rounded. Subtract the initial $45,000 for a gain of $3,264. A gain of $11,000 ignores timing.",
        'F049 [npv] Calculating NPV',
    ),
    # Form 4
    (
        'At 4% annually, what landfill fund balance results immediately after six year-end deposits of $4,000 from zero?',
        '$26,532',
        ['$24,000', '$27,593', '$30,368'],
        'The first deposit earns five years of interest and the last earns none. Summing the accumulated deposits gives $4,000 × [(1.04)⁶ - 1]/0.04, about $26,532. Beginning-of-year deposits would accumulate to about $27,593.',
        'F046 [fina] Equation 8.23',
    ),
    (
        'Moving all annual basin lease payments from year-end to year-start leaves count and amounts fixed. At 7% annually, what happens to present cost?',
        'It rises by 7.0%',
        ['It falls by 7.0%', 'It rises by 6.5%', 'It falls by 6.5%'],
        'Each payment moves one year closer to the present, so every discounted value gains a factor of 1.07. Their sum rises by 7%. Dividing by 1.07 would move the payments later.',
        'F045 [fina] Annuity due, equation 8.21',
    ),
    (
        'At 3,000 and 5,000 tons/year, hauling costs $72,000 and $98,000 respectively. Under linear pricing, what annual charge is fixed?',
        '$33,000 per year',
        ['$26,000 per year', '$39,000 per year', '$65,000 per year'],
        'The extra 2,000 tons add $26,000, so each ton costs $13 at the margin. At 3,000 tons the variable portion is $39,000. Subtract that from $72,000 to find the $33,000 fixed charge.',
        'F053 [frac] Fixed and variable costs',
    ),
]

CHECKS = [
    (round(72000/1.05**4), 59235),  # F042
    (round(48000/(2.8-1.6)), 40000),  # F052
    (round(13000*(1-1.06**-6)/.06), 63925),  # F044
    (round(100*(sqrt(60500/50000)-1),1), 10.0),  # F048
    (31000-6000-4000, 21000),  # F054
    (round(90000*.08/(1-1.08**-8)), 15661),  # F047
    (round(-45000+24000/1.1+32000/1.1**2), 3264),  # F049
    (round(4000*(1.04**6-1)/.04), 26532),  # F046
    (round((1.07-1)*100), 7),  # F045
    (72000-3000*(98000-72000)/(5000-3000), 33000),  # F053
]
