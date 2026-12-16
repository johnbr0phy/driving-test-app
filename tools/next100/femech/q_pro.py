Q = [
    (
        'Calibration errors have quartiles -0.8, 0.1 and 0.6 mm in increasing order. What is the interquartile range?',
        '1.4 mm',
        ['0.2 mm', '0.7 mm', '0.9 mm'],
        'Subtract the lower quartile from the upper one. The interval crosses zero, so 0.6 - (-0.8) gives a width of 1.4 mm. The median does not enter this difference.',
        'F013 Statistics 2e, 2.3, interquartile range',
    ),
    (
        'A sample of 16 independent normal readings has unknown population variance. Which reference distribution gives a two-sided mean interval?',
        'Student t with 15 degrees of freedom',
        ['Student t with 16 degrees of freedom', 'Chi-square with 15 degrees of freedom', 'Chi-square with 16 degrees of freedom'],
        'Estimate the unknown spread with the sample standard deviation. The standardized mean then follows Student t with 16 - 1 = 15 degrees of freedom. A chi-square interval addresses the variance.',
        'F018 Statistics 2e, 8.2, Student t distribution',
    ),
    (
        'Of 300 shafts, 60 are coated, 15 fail inspection and 9 have both traits. What fraction of coated shafts fail?',
        '15 percent',
        ['3 percent', '5 percent', '60 percent'],
        'Restrict the denominator to the 60 coated shafts. Nine failed, so the conditional probability is 9/60 = 15%. Dividing by all 300 gives the joint probability.',
        'F014 Statistics 2e, 3.1, conditional probability',
    ),
    (
        'For response y versus fixed x, what quantity does an ordinary least-squares line minimize?',
        'Sum of squared vertical distances',
        ['Sum of absolute vertical distances', 'Sum of squared normal distances', 'Sum of squared horizontal distances'],
        'Each residual compares the observed y with its fitted value at the same x. Squaring those vertical differences and summing gives the objective. Perpendicular distances would also allow movement in x.',
        'F019 Statistics 2e, 12.3, least squares',
    ),
    (
        'Each independent trial starts a motor with probability 0.8. What is the chance of first starting on trial three?',
        '0.032',
        ['0.096', '0.008', '0.128'],
        'The required sequence is two failures followed by success. Its probability is (0.2)²(0.8) = 0.032. Counting success in any one of three positions would include starts before the third trial.',
        'F015 Statistics 2e, 4.4, geometric distribution',
    ),
    (
        'Using the empirical rule for normal readings, roughly what percentage exceeds the mean by more than two standard deviations?',
        '2.5 percent',
        ['5 percent', '16 percent', '0.15 percent'],
        'About 95% lie within two standard deviations. The remaining 5% is split equally between the two tails, leaving about 2.5% above the upper limit.',
        'F017 Statistics 2e, 6.1, empirical rule',
    ),
    (
        'Runout is uniform from 0.1 to 0.9 mm. How often does it fall between 0.2 and 0.5 mm?',
        '37.5 percent',
        ['30.0 percent', '33.3 percent', '62.5 percent'],
        'The favorable interval spans 0.3 mm within a total width of 0.8 mm. Their ratio is 0.375. Dividing by the upper limit alone ignores the offset of the lower limit.',
        'F016 Statistics 2e, 5.2, uniform distribution',
    ),
    (
        'A $600 trial saves $4,000 with probability 0.25 and saves nothing otherwise. What is the expected net saving?',
        '$400',
        ['$850', '$1,000', '$3,400'],
        'Gross expected savings equal 0.25 times $4,000, or $1,000. The $600 cost applies to both outcomes, so subtract it once to get $400. Weighting the cost by the success probability would miss the cost of failures.',
        'F020 Statistics 2e, 4.2, expected value and net gain',
    ),
]

CHECKS = [
    (.6-(-.8),1.4),
    (16-1,15),
    (100*9/60,15),
    (round((1-.8)**2*.8,3),.032),
    ((100-95)/2,2.5),
    (round(100*(.5-.2)/(.9-.1),1),37.5),
    (.25*4000-600,400),
]
