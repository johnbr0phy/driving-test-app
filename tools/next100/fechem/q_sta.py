from math import comb, sqrt

Q = [
    # Form 1
    (
        "An inspection rejects 0, 2 or 5 parts with probabilities 0.5, 0.3 and 0.2 respectively. What is the expected count?",
        "1.60 parts", ["2.33 parts", "1.90 parts", "3.10 parts"],
        "Weight each count by its probability. The expected count is 0 × 0.5 + 2 × 0.3 + 5 × 0.2 = 1.60. Averaging the three counts equally would give 2.33.",
        "F013 Introductory Statistics 2e 4.2 mean of a discrete variable",
    ),
    (
        "Four measurements of length are 3, 5, 7 and 9 mm. What is the sample variance?",
        "6.67 mm²", ["5.00 mm²", "2.58 mm²", "2.24 mm²"],
        "The mean is 6 mm, so the squared deviations sum to 9 + 1 + 1 + 9 = 20 mm². Divide by 4 − 1 for the sample variance of 6.67 mm². Dividing by four gives 5.00 mm².",
        "F017 Introductory Statistics 2e 2.7 sample variance",
    ),
    # Form 2
    (
        "Five independent samples each have a 20% chance of failing inspection. What is the probability exactly two fail?",
        "20.48%", ["5.12%", "2.05%", "0.51%"],
        "There are ten ways to select the two failures. The probability is 10 × 0.2² × 0.8³ = 0.2048. Omitting the factor of ten would count just one ordering.",
        "F014 Woolf 13.9, Introductory Statistics 2e 4.3 binomial distribution, Woolf eq. 3 with k successes",
    ),
    (
        "For an independent normal sample with known population standard deviation, how does quadrupling sample size affect a fixed-confidence z interval?",
        "It halves the margin of error", ["It quarters the margin of error", "It doubles the margin of error", "It leaves the margin unchanged"],
        "At fixed confidence the critical value stays the same. The margin divides by the square root of sample size, so quadrupling the size halves the margin. The population standard deviation does not shrink.",
        "F018 Introductory Statistics 2e 8.1 standard error and margin",
    ),
    # Form 3
    (
        "Line X made 90 of 300 lots, including 9 of 24 rejects. What percentage of rejects came from X?",
        "37.5%", ["10.0%", "30.0%", "3.0%"],
        "Restrict the denominator to the 24 rejected lots. Nine came from X, giving 9/24 = 37.5%. Using 90 as the denominator gives the rejection rate within X instead.",
        "F015 Woolf 13.4 conditional probability",
    ),
    (
        "A line predicts y = 14 + 3x. At x = 5, observed y is 26. What is the signed residual?",
        "−3 response units", ["+3 response units", "−12 response units", "+12 response units"],
        "At x = 5 the predicted response is 14 + 15 = 29. Subtract that prediction from the observed 26 to get −3. Reversing the order changes the sign.",
        "F019 Introductory Statistics 2e 12.3 residuals",
    ),
    # Form 4
    (
        "A gauge reads 46 mm. The population mean is 52 mm and variance is 9 mm². What is the standard score?",
        "−2.00", ["+2.00", "−0.67", "+0.67"],
        "The standard deviation is √9 = 3 mm. Subtract the mean from the reading and divide by 3 to obtain (46 − 52)/3 = −2. Dividing by the variance would give −0.67.",
        "F016 Woolf 13.1 eq. 6",
    ),
    ("A filling line's subgroup averages stay steady, but within-subgroup spread grows. Which chart directly tracks that spread?",
     "R chart",
     ["X-bar chart", "np chart", "c chart"],
     "An R chart plots the range within each subgroup over time. An X-bar chart tracks shifts in the process center, which can stay steady as the ranges increase.",
     "F020 Woolf 13.2 X-bar and R charts"),
]

CHECKS = [
    (.5*0+.3*2+.2*5, 1.6),  # F013
    (round(100*comb(5,2)*.2**2*.8**3,2), 20.48),  # F014
    (9/24*100, 37.5),  # F015
    ((46-52)/sqrt(9), -2),  # F016
    (round(sum((x-6)**2 for x in [3,5,7,9])/3,2), 6.67),  # F017
    (26-(14+3*5), -3),  # F019
]
