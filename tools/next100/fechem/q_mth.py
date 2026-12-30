Q = [
    # Form 1
    (
        "A signal follows f(t) = (t² + 3)eᵗ. Which expression gives its instantaneous slope?",
        "eᵗ(t² + 2t + 3)", ["eᵗ(t² − 2t + 3)", "eᵗ(t² + 2t)", "eᵗ(2t + 3)"],
        "The product rule gives 2teᵗ + (t² + 3)eᵗ. Factoring out eᵗ leaves t² + 2t + 3. Dropping the constant inside the second term would lose its contribution.",
        "F001 Calculus Volume 1 3.3 Product Rule",
    ),
    (
        "The function f(x) = x³ − 12x is stationary at −2 and 2. How are these points classified?",
        "Local maximum at −2 and minimum at 2", ["Local minimum at −2 and maximum at 2", "Local maxima at both points", "Local minima at both points"],
        "The second derivative is 6x. It is negative at −2, giving a local maximum, and positive at 2, giving a local minimum.",
        "F005 Calculus Volume 1 4.5 second derivative test",
    ),
    (
        "An input is sin(5t) for t ≥ 0. Which Laplace transform represents it for s > 0?",
        "5/(s² + 25)", ["s/(s² + 25)", "5/(s² + 5)", "s/(s² + 5)"],
        "For sine the numerator is the angular frequency, which is 5. Its square enters the denominator, giving s² + 25. A numerator of s with that denominator corresponds to cosine.",
        "F009 Woolf 7.5 elementary functions",
    ),
    # Form 2
    (
        "A model gives f(x,y) = 3x²y + 4xy². What is its partial derivative with respect to x?",
        "6xy + 4y²", ["3x² + 8xy", "6xy + 8xy", "3x² + 4y²"],
        "Hold y constant. The first term differentiates to 6xy and the second to 4y². Differentiating with respect to y instead gives 3x² + 8xy.",
        "F002 Calculus Volume 3 4.3 partial derivatives",
    ),
    (
        "An oscillation follows y = 4 sin(3t + 1) with the angle in radians. Which expression gives dy/dt?",
        "12 cos(3t + 1)", ["4 cos(3t + 1)", "−12 cos(3t + 1)", "−4 cos(3t + 1)"],
        "The derivative of sine is positive cosine. The phase changes at 3 radians per unit time, so the chain rule multiplies the original amplitude by three.",
        "F006 Calculus Volume 1 3.5, Calculus Volume 1 3.6 sine and Chain Rule",
    ),
    (
        "A root search gives f(4) = −3 and f′(4) = 2. Where does Newton's method evaluate the function next?",
        "At x = 5.50", ["At x = 2.50", "At x = 4.67", "At x = 3.33"],
        "Newton's update subtracts the function value divided by its slope. The next point is 4 − (−3)/2 = 5.5. Reversing numerator and denominator gives about 4.67.",
        "F010 Calculus Volume 1 4.9 eq. 4.8",
    ),
    # Form 3
    (
        "Flow is 3t² + 2 L/min at minute t. How much liquid passes from minute 1 to minute 3?",
        "30 liters", ["33 liters", "29 liters", "58 liters"],
        "An antiderivative is t³ + 2t. It equals 3 at minute 1 and 33 at minute 3, so the volume is 33 − 3 = 30 liters. Using 33 alone would include the first minute.",
        "F003 Calculus Volume 1 5.3 Fundamental Theorem, part 2",
    ),
    (
        "For y′ = 2x − y with y(1) = 5, what does one forward Euler step of 0.25 give?",
        "4.250", ["5.750", "4.375", "5.625"],
        "At x = 1 and y = 5, the slope is 2 − 5 = −3. Add 0.25 × (−3) to 5 to get 4.25. Using the new x to evaluate the slope would give 4.375.",
        "F007 Woolf 2.6 Euler's method",
    ),
    ("In a nonsingular linear system ordered x, y, z, how does Cramer's rule construct the numerator determinant for y?",
     "Replace column two with the constants",
     ["Replace row two with the constants", "Replace column one with the constants", "Replace row one with the constants"],
     "The coefficient matrix uses one column for each unknown. To solve for y, replace its column with the right-hand side and take the determinant. The denominator uses the original matrix.",
     "F011 College Algebra 2e 7.8 three equations in three variables"),
    # Form 4
    (
        "A dimensionless response equals ln(x² + 4). Which expression gives its derivative with respect to x?",
        "2x/(x² + 4)", ["1/(x² + 4)", "2x/ln(x² + 4)", "1/ln(x² + 4)"],
        "The derivative of the natural logarithm divides the derivative of its argument by that argument. Here the inner derivative is 2x, which supplies the numerator.",
        "F004 Calculus Volume 1 3.9 eq. 3.31",
    ),
    (
        "Flow readings every two minutes are 2, 5, 8 and 6 L/min. What volume does trapezoidal integration give?",
        "34 liters", ["30 liters", "38 liters", "42 liters"],
        "The first and last readings get half weight. Multiplying 2/2 + 5 + 8 + 6/2 by the two-minute interval gives 34 liters. Full weight on both ends would give 42 liters.",
        "F008 Calculus Volume 2 3.6 Trapezoidal Rule",
    ),
    ("A plate measures 3.141 cm by 2.73 cm. What is its area rounded to the appropriate number of significant figures?",
     "8.57 cm²",
     ["8.58 cm²", "8.575 cm²", "8.5749 cm²"],
     "The product before rounding is 8.57493 cm². The width has three significant figures, fewer than the length's four, so report 8.57 cm². Retaining more digits would overstate the precision.",
     "F012 Chemistry 2e 1.5 rounding measured results"),
]

CHECKS = [
    ((3**3+2*3)-(1**3+2*1), 30),  # F003
    (5+.25*(2-5), 4.25),  # F007
    (2*(2/2+5+8+6/2), 34),  # F008
    (4-(-3)/2, 5.5),  # F010
    (round(3.141*2.73,2), 8.57),  # F012
]
