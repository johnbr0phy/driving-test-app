CAT = "cgaStats"; SEG = "STA"
Q = [
("Mean price is $200,000, median $190,000 and standard deviation $30,000. What is the coefficient of variation in percent?",
     "15.0",
     ["15.8", "6.7", "6.3"],
     "Divide the standard deviation by the mean and multiply by 100: $30,000 / $200,000 x 100 = 15.0. Using the median gives 15.8.",
     "F211 WPAM 2027, Chapter 10, statistical definitions, p. 10-55"),
("Prices per square foot are normal with mean $150 and standard deviation $10. Approximately what share lies between $130 and $170?",
     "95 percent",
     ["68 percent", "80 percent", "99 percent"],
     "The range runs two standard deviations each side of the mean, which holds about 95 percent of values. One standard deviation, $140 to $160, holds about 68 percent.",
     "F212 WPAM 2027, Glossary, Statistical Terms, p. G-9"),
("Nine sale prices have equal mean and median. Raising the highest by $90,000 puts the mean where relative to the median?",
     "$10,000 above",
     ["$10,000 below", "$90,000 above", "$90,000 below"],
     "The middle sale remains fifth, so the median stays fixed. The high sale pulls the mean up by $90,000 ÷ 9 = $10,000.",
     "F213 NIST e-Handbook, Section 1.3.5.1, Measures of Location, Mean and Median"),
("For 36 independent sales from one market, sample standard deviation is $24,000. What is the mean’s estimated standard error?",
     "$4,000",
     ["$667", "$1,333", "$144,000"],
     "Divide the standard deviation by the square root of the sample size: $24,000 / 6 = $4,000. Dividing by 36 gives $667.",
     "F215 WPAM 2027, Glossary, Statistical Terms, p. G-10"),
]
CHECKS = [(90000/9, 10000), (30000/200000*100, 15), (24000/(36**0.5), 4000)]
