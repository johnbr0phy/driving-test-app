"""Original FE Environmental practice problems. Source tags refer to facts.py."""

from math import comb, sqrt

Q = [
    # Form 1
    (
        'Four independent sensors each fail calibration with probability 0.2. What is the probability that exactly two fail?',
        '0.1536',
        ['0.0256', '0.1024', '0.1808'],
        'A particular pair failing while the others pass has probability 0.2² × 0.8² = 0.0256. There are six possible pairs, so the probability is 6 × 0.0256 = 0.1536. Including three and four failures gives 0.1808.',
        'F017 [binom] Binomial formula',
    ),
    (
        'Mean salinity has shifted. What is the probability of failing to reject the null of unchanged salinity?',
        "One minus the test's power",
        ['One minus the significance level', 'The selected significance level', 'The power against that shift'],
        'Failing to reject a false null hypothesis is a type II error. At a specified shift its probability is one minus power. Significance instead controls false rejection when the mean truly stays unchanged.',
        'F024 [s2] Table 9.2 and error probabilities',
    ),
    # Form 2
    (
        'Five chloride results in mg/L are 18, 20, 20, 21 and 26. What is their sample standard deviation?',
        '3.00 mg/L',
        ['2.68 mg/L', '3.20 mg/L', '2.45 mg/L'],
        'The mean is 21 mg/L. The squared deviations sum to 9 + 1 + 1 + 0 + 25 = 36. Divide by 5 - 1 and take the square root to get 3.00 mg/L. Using all five as the divisor gives 2.68 mg/L.',
        'F016 [statstd] Sample variance and standard deviation',
    ),
    (
        'Salinity and conductivity have correlation 0.85. What share of salinity variation does linear regression with intercept explain?',
        '72%',
        ['85%', '28%', '15%'],
        'Simple linear regression with an intercept gives R² = 0.85² = 0.7225. The unexplained share is about 28%. Reporting 85% confuses correlation with the fraction of variation explained.',
        'F023 [reg] Coefficient of determination',
    ),
    # Form 3
    (
        'During 40% of inspections flow was high. Both flow and turbidity were high during 14%. Among high-flow inspections, how often was turbidity high?',
        '35%',
        ['5.6%', '26%', '54%'],
        'Restrict the denominator to inspections with high flow. The joint fraction divided by that group fraction is 0.14/0.40 = 0.35, or 35%. Multiplying the two fractions would treat the joint observation as a separate probability.',
        'F019 [s4] Multiplication rule',
    ),
    (
        'Which objective does ordinary least squares minimize when predicting runoff from rainfall?',
        'Sum of squared runoff residuals',
        ['Sum of absolute runoff residuals', 'Sum of squared rainfall residuals', 'Sum of squared perpendicular residuals'],
        'Ordinary least squares holds the predictor values fixed and minimizes the sum of squared errors in the response, here runoff. Perpendicular error also allows movement along the rainfall axis.',
        'F025 [reg] Least squares criterion',
    ),
    # Form 4
    (
        'Overflow occurs on 28% of days, pump trips on 16% and both on 7%. How often does at least one occur?',
        '37% of days',
        ['44% of days', '30% of days', '51% of days'],
        'The separate event fractions add to 44%, counting the joint 7% twice. Subtract that overlap once to obtain 37%. Removing it twice would give the fraction with exactly one event.',
        'F020 [s4] Addition rule',
    ),
    (
        'Nine independent normal readings average 42 mg/L with sample standard deviation 6 mg/L. For t = 2.306, what interval estimates the mean?',
        '37.4 to 46.6 mg/L',
        ['28.2 to 55.8 mg/L', '40.5 to 43.5 mg/L', '38.1 to 45.9 mg/L'],
        'The standard error is 6/√9 = 2 mg/L. The margin is 2.306 × 2 = 4.612 mg/L. Subtract and add that margin to 42 for limits of 37.4 and 46.6 mg/L. Using 6 as the standard error makes the interval three times too wide.',
        'F021 [s1] Error bound and interval format',
    ),
]

CHECKS = [
    (round(comb(4,2)*.2**2*.8**2,4), 0.1536),  # F017
    (sqrt(sum((v-21)**2 for v in [18,20,20,21,26])/4), 3),  # F016
    (round(.85**2*100), 72),  # F023
    (round(100*.14/.4), 35),  # F019
    (28+16-7, 37),  # F020
    ((round(42-2.306*6/sqrt(9),1),round(42+2.306*6/sqrt(9),1)), (37.4,46.6)),  # F021
]
