CAT = "cgaStats"; SEG = "STA"
Q = [
("Sale prices have a mean of $200,000, a median of $190,000 and a standard deviation of $30,000. What is the coefficient of variation?",
 "15.0",
 ["15.8", "6.7", "6.3"],
 "Divide the standard deviation by the mean and multiply by 100: $30,000 / $200,000 x 100 = 15.0. Using the median gives 15.8.",
 "F211 WPAM 2026, Chapter 10, statistical definitions"),
("Sale prices per square foot are normally distributed with a mean of $150 and a standard deviation of $10. About what share falls between $130 and $170?",
 "95 percent",
 ["68 percent", "80 percent", "99 percent"],
 "The range runs two standard deviations each side of the mean, which holds about 95 percent of values. One standard deviation, $140 to $160, holds about 68 percent.",
 "F212 WPAM 2026, Glossary, Statistical Terms, p. G-9"),
("A few very high sales skew prices to the right. How do the mean and the median compare?",
 "Mean above the median",
 ["Median above the mean", "Mean equal to the median", "Mean above the highest sale"],
 "The few very high prices pull the mean up, while the median stays near the middle sale.",
 "F213 NIST e-Handbook, Section 1.3.5.1, Exponential Distribution"),
("A sample of 36 sales has a standard deviation of $24,000. What is the standard error of the mean?",
 "$4,000",
 ["$667", "$1,333", "$144,000"],
 "Divide the standard deviation by the square root of the sample size: $24,000 / 6 = $4,000. Dividing by 36 gives $667.",
 "F215 WPAM 2026, Glossary, Statistical Terms, p. G-10"),
]
CHECKS = [(30000/200000*100, 15), (4000.0, 4000)]
