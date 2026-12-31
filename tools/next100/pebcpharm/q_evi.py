Q = [
    # Set 1
    ("Across drug trials, which finding best validates a prognostic marker as a surrogate for hospital admissions?",
     "Marker effects predict effects on admissions",
     ["Baseline marker levels predict future admissions", "Independent laboratories reproduce the marker readings", "Higher doses produce larger marker reductions"],
     "A marker may predict prognosis without capturing treatment benefit. Look for trial evidence that treatment effects on the marker predict effects on admissions.",
     "F141 Health Canada ICH E9 2.2.6, surrogate variables"),
    (
        "A trial assigns patients to aspirin, counselling, both or neither. Which design examines their interaction?",
        "Factorial trial", ["Crossover trial", "Parallel two-arm trial", "Stepped-wedge trial"],
        "A two-by-two factorial trial includes each intervention alone, the combination and neither. Those four groups allow assessment of whether one intervention changes the other's effect.",
        "F145 Health Canada ICH E9 3.1.3, factorial designs",
    ),
    (
        "A trial tests repeatedly for benefit without adjustment. Which risk rises across interim analyses?",
        "Concluding an ineffective drug works", ["Failing to detect real benefit", "Losing balance at randomization", "Misclassifying treatment exposure"],
        "Repeated opportunities to declare significance increase the overall chance of a false positive. A prespecified multiplicity strategy can control this type I error.",
        "F149 Health Canada ICH E9 5.6, multiplicity",
    ),
    (
        "Annual admissions affect 13% on treatment and 18% on usual care. What's the absolute risk reduction?",
        "5 percentage points", ["7 percentage points", "13 percentage points", "31 percentage points"],
        "Subtract the treated risk of 13% from the usual-care risk of 18%. The absolute difference over one year is five percentage points.",
        "F153 UBC Therapeutics Letter 15, table 1(c)",
    ),
    (
        "A test has 96% specificity. Among 750 disease-free people, how many false positives are expected?",
        "30", ["24", "36", "48"],
        "Specificity is the true-negative fraction among people without disease. The other 4% test positive, giving 750 × 0.04 = 30 false positives.",
        "F157 PHAC diagnostic guide, footnote a",
    ),
    # Set 2
    (
        "Which trial method tends to balance both recorded and unrecorded prognostic factors at baseline?",
        "Random treatment allocation", ["Matching by disease severity", "Blinded outcome assessment", "Adjustment for baseline covariates"],
        "Random allocation tends to distribute known and unknown prognostic factors similarly between groups. Matching and adjustment rely on identified factors.",
        "F142 Health Canada ICH E9 2.3.2, randomisation",
    ),
    (
        "A patient randomized to placebo switches to active tablets. How does intention-to-treat classify subsequent outcomes?",
        "In the original group", ["In the new treatment group", "In a separate switcher group", "Outside the primary analysis"],
        "Intention-to-treat preserves the original random allocation even after a treatment switch. Moving the patient would change the basis of the comparison.",
        "F146 ICH E9(R1) introduction, intention-to-treat",
    ),
    (
        "An unplanned subgroup suggests greater benefit in older adults. Which analysis tests this difference?",
        "Treatment-by-age interaction", ["Overall treatment effect", "Age-adjusted baseline risk", "Separate tests within each age group"],
        "An interaction assesses whether the effect of treatment differs by age. Because the subgroup was unplanned, interpret the finding as exploratory.",
        "F150 Health Canada ICH E9 5.7, subgroups",
    ),
    (
        "Treatment prevents 25 first admissions per 1000 patients over two years. What's the two-year NNT?",
        "40", ["20", "25", "50"],
        "The two-year absolute reduction is 25 ÷ 1000 = 0.025. Its reciprocal is 40 patients treated for two years to prevent one admission.",
        "F154 UBC Therapeutics Letter 15, table 1(d) and time horizon",
    ),
    (
        "Screening finds 63 true positives, 21 false positives and 7 false negatives. What's the positive predictive value?",
        "75%", ["70%", "85%", "90%"],
        "The 84 positive results include 63 true positives and 21 false positives. Dividing 63 by 84 gives 75%. False negatives belong outside this denominator.",
        "F158 PHAC diagnostic guide, predictive values and footnote b",
    ),
    # Set 3
    (
        "A trial compares an injection with a tablet. What should the active-tablet group also receive for double-dummy masking?",
        "Matching placebo injection", ["Matching placebo tablet", "Lower-dose active injection", "Lower-dose active tablet"],
        "Each group receives its active product and a placebo matching the other dosage form. Both groups therefore experience the same routes of administration.",
        "F143 Health Canada ICH E9 2.3.1 and glossary, double-dummy",
    ),
    (
        "Equivalence margins are −4 and +4 points. Which two-sided confidence interval establishes equivalence?",
        "−3 to +2 points", ["−5 to +1 points", "−1 to +6 points", "−6 to +5 points"],
        "Both confidence limits must fall inside the prespecified margins. The interval from −3 to +2 stays above −4 and below +4.",
        "F147 Health Canada ICH E9 3.3.2, equivalence",
    ),
    (
        "One-year relapses affect 18/300 treated patients and 24/200 controls. What's the treatment risk ratio?",
        "0.50", ["0.25", "0.75", "2.00"],
        "Treated risk is 18 ÷ 300 = 0.06 and control risk is 24 ÷ 200 = 0.12. Dividing treated by control risk gives 0.50.",
        "F151 UBC Therapeutics Letter 15, table 1(a)",
    ),
    (
        "Two patients have five-year risks of 6% and 18%. With equal proportional reductions, how do their absolute benefits compare?",
        "Second patient gains three times as much", ["First patient gains three times as much", "Second patient gains twice as much", "Both patients gain equally"],
        "For the same proportional reduction and time horizon, absolute benefit scales with baseline risk. The second patient's risk is 18 ÷ 6 = 3 times the first patient's risk.",
        "F155 UBC Therapeutics Letter 15, table 1 and absolute benefit",
    ),
    (
        "A patient tests negative. Which denominator estimates the probability that this result is correct?",
        "True negatives plus false negatives", ["True negatives plus false positives", "True positives plus false negatives", "True positives plus false positives"],
        "Negative predictive value asks what share of negative results are correct. Divide true negatives by all negative results, including false negatives.",
        "F159 PHAC diagnostic guide, predictive values and footnote b",
    ),
    # Set 4
    (
        "In a crossover trial, one drug remains active into the next period. Which bias threatens comparison?",
        "Differential carryover", ["Allocation bias", "Selective reporting", "Differential attrition"],
        "A residual effect in the second period can alter the response to the next treatment. Unequal carryover can distort a within-patient comparison.",
        "F144 Health Canada ICH E9 3.1.2, crossover",
    ),
    (
        "Higher scores are better. New minus control has lower confidence bound −3 points against a −5 margin. Which conclusion follows?",
        "Noninferiority without established superiority", ["Inferiority beyond the margin", "Superiority without established equivalence", "Failure to establish noninferiority"],
        "The lower bound of −3 is above the prespecified −5 margin, which supports noninferiority. Because that bound is below zero, superiority has not been established.",
        "F148 Health Canada ICH E9 3.3.2, non-inferiority",
    ),
    (
        "The two-year stroke risk ratio versus placebo is 0.72. What's the relative risk reduction?",
        "28%", ["18%", "38%", "72%"],
        "The ratio means treated patients have 72% of the control risk. Subtracting 0.72 from 1 gives a proportional reduction of 0.28, or 28%.",
        "F152 UBC Therapeutics Letter 15, table 1(b)",
    ),
    (
        "A screen misses 18 of 120 confirmed cases. What is its sensitivity?",
        "85%", ["15%", "75%", "82%"],
        "Of 120 affected people, 102 tested positive and 18 tested negative. Sensitivity is 102 ÷ 120 = 85%.",
        "F156 PHAC diagnostic guide, footnote a",
    ),
    (
        "Prevalence drops from 20% to 10%. Sensitivity and specificity remain 90%. What happens to positive predictive value?",
        "Falls to 50%", ["Falls to 10%", "Remains near 69%", "Rises to 90%"],
        "Among 1000 people at 10% prevalence, 90 of 100 cases test positive and 90 of 900 others test falsely positive. The positive predictive value falls to 90 ÷ 180 = 50%.",
        "F160 PHAC diagnostic guide, change in prevalence",
    ),
]

CHECKS = [
    ((18 / 300) / (24 / 200), 0.5),
    (round(100 * (1 - 0.72)), 28),
    (18 - 13, 5),
    (1000 / 25, 40),
    (18 / 6, 3),
    ((120 - 18) * 100 / 120, 85),
    (750 * 4 / 100, 30),
    (63 / (63 + 21) * 100, 75),
    ((90 / (90 + 90)) * 100, 50),
]
