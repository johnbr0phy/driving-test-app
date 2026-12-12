# CLEP College Algebra fact sheet. Sources: sources.md. Topic plan: topics.json.
# Segments: ALG algebraic operations, EQN equations and inequalities, FUN functions and their
# properties, NUM number systems and operations (College Board outline, 25/25/30/20).
# Tags: "OS" is OpenStax College Algebra 2e; "OS IA2e" is OpenStax Intermediate Algebra 2e.
FACTS = [
    # ALG: exponents and radicals
    ("F001", "ALG", "rule", "When powers with the same base are multiplied, the exponents are added: a^m times a^n is a^(m+n).", "OS 1 key equations, product rule"),
    ("F002", "ALG", "rule", "When powers with the same base are divided, the exponent of the denominator is subtracted from the exponent of the numerator: a^m / a^n is a^(m-n).", "OS 1 key equations, quotient rule"),
    ("F003", "ALG", "rule", "Raising a power to a power multiplies the exponents: (a^m)^n is a^(mn).", "OS 1 key equations, power rule"),
    ("F004", "ALG", "number", "Any nonzero base raised to the exponent 0 equals 1.", "OS 1 key equations, zero exponent rule"),
    ("F005", "ALG", "rule", "A negative exponent means the reciprocal of the base to the positive exponent: a^(-n) is 1 / a^n.", "OS 1 key equations, negative rule"),
    ("F006", "ALG", "rule", "A power of a product or a quotient applies to every factor: (ab)^n is a^n b^n and (a/b)^n is a^n / b^n.", "OS 1 key equations, power of a product and quotient"),
    ("F007", "ALG", "rule", "In a rational exponent a^(m/n), the denominator n is the index of the root and the numerator m is the power: a^(m/n) is (the nth root of a)^m.", "OS 2 key equations, rational exponents"),
    ("F008", "ALG", "rule", "The principal square root of a nonnegative number is the nonnegative number whose square is that number, so the radical sign alone never gives a negative value.", "OS 1 key concepts, 1.3"),
    ("F010", "ALG", "condition", "Radicals can be added or subtracted only when they have the same index and the same radicand.", "OS 1 key concepts, 1.3"),
    ("F011", "ALG", "rule", "To clear a radical from a two-term denominator such as a + the square root of b, multiply numerator and denominator by its conjugate, a - the square root of b.", "OS 1 key concepts, 1.3"),
    ("F012", "ALG", "sign", "An odd root of a negative number is a negative real number, while an even root of a negative number is not a real number.", "OS 1 key concepts 1.3; OS 3 key concepts 3.2"),
    # ALG: polynomials and factoring
    ("F014", "ALG", "definition", "The degree of a polynomial is its highest power of the variable, and the leading coefficient is the coefficient of the term with that power.", "OS 1 key concepts, 1.4"),
    ("F015", "ALG", "condition", "Every term of a polynomial has a nonnegative whole-number exponent on the variable, so a term with a negative or fractional exponent makes the expression not a polynomial.", "OS 1 key concepts, 1.4"),
    ("F017", "ALG", "rule", "To multiply two polynomials, multiply every term of the first by every term of the second, then combine like terms.", "OS 1 key concepts, 1.4"),
    ("F018", "ALG", "rule", "The square of a binomial has a middle term: (x + a)^2 is x^2 + 2ax + a^2, not x^2 + a^2.", "OS 1 key equations, perfect square trinomial"),
    ("F019", "ALG", "rule", "A difference of squares factors as a^2 - b^2 = (a + b)(a - b).", "OS 1 key equations, difference of squares"),
    ("F020", "ALG", "rule", "A sum of cubes factors as a^3 + b^3 = (a + b)(a^2 - ab + b^2).", "OS 1 key equations, sum of cubes"),
    ("F021", "ALG", "rule", "A difference of cubes factors as a^3 - b^3 = (a - b)(a^2 + ab + b^2).", "OS 1 key equations, difference of cubes"),
    ("F022", "ALG", "sequence", "In any factoring problem, the greatest common factor is factored out first, before any other method.", "OS 1 key concepts, 1.5"),
    ("F023", "ALG", "rule", "A trinomial x^2 + bx + c factors as (x + p)(x + q) where p times q is c and p plus q is b.", "OS 1 key concepts, 1.5"),
    ("F024", "ALG", "rule", "To factor ax^2 + bx + c by grouping, find two numbers whose product is ac and whose sum is b, split the middle term with them, then factor each pair.", "OS 1 key concepts, 1.5"),
    # ALG: rational expressions and polynomial division
    ("F025", "ALG", "condition", "A rational expression is simplified by canceling common factors of the numerator and denominator, never terms that are added or subtracted.", "OS 1 key concepts, 1.6"),
    ("F028", "ALG", "rule", "Division Algorithm: the dividend equals the divisor times the quotient plus the remainder.", "OS 5 key concepts 5.4; OS 5 key equations"),
    ("F029", "ALG", "condition", "Synthetic division works for a divisor of the form x - k, so dividing by x + 3 uses k = -3.", "OS 5 key concepts, 5.4"),
    ("F030", "ALG", "rule", "Remainder Theorem: when a polynomial f(x) is divided by x - k, the remainder is f(k).", "OS 5 key concepts, 5.5"),
    # ALG: logarithm properties
    ("F031", "ALG", "definition", "log_b(x) = y means b^y = x, where b > 0, b is not 1, and x > 0.", "OS 6 key equations, definition of the logarithm"),
    ("F032", "ALG", "definition", "The common logarithm log x has base 10 and the natural logarithm ln x has base e.", "OS 6 key equations, common and natural log"),
    ("F036", "ALG", "rule", "Change of base: log_b M equals log M / log b in any other base, such as base 10 or base e on a calculator.", "OS 6 key equations, change-of-base formula"),
    ("F037", "ALG", "rule", "Because logarithmic and exponential functions are inverses, log_b(b^x) = x and b^(log_b x) = x for x > 0.", "OS 6 key concepts, 6.3"),
    # ALG and EQN: absolute value
    ("F038", "ALG", "definition", "The absolute value |x| equals x when x >= 0 and equals -x when x < 0, so it is never negative.", "OS 2 key equations, absolute value"),
    # EQN: lines
    ("F039", "EQN", "rule", "The slope through two points is the change in y over the change in x: m = (y2 - y1) / (x2 - x1).", "OS 2 key equations, slope"),
    ("F040", "EQN", "rule", "Point-slope form of a line through (x1, y1) with slope m is y - y1 = m(x - x1).", "OS 2 key equations, point-slope"),
    ("F041", "EQN", "rule", "In slope-intercept form y = mx + b, m is the slope and b is the y-intercept.", "OS 2 key concepts, 2.2"),
    ("F042", "EQN", "number", "A horizontal line y = c has slope 0, while a vertical line x = c has an undefined slope.", "OS 2 key concepts, 2.2"),
    ("F043", "EQN", "rule", "Parallel lines have the same slope and different y-intercepts.", "OS 2 key concepts 2.2; OS 4 key concepts"),
    ("F044", "EQN", "rule", "Perpendicular lines that are not horizontal and vertical have slopes that are negative reciprocals, so the product of the slopes is -1.", "OS 2 key concepts 2.2; OS 4 key concepts"),
    # EQN: quadratic equations
    ("F045", "EQN", "condition", "The zero-product property, if ab = 0 then a = 0 or b = 0, applies only when one side of the equation is 0.", "OS 2.5 quadratic equations, zero-product property"),
    ("F046", "EQN", "rule", "Square root property: if x^2 = k, then x = + or - the square root of k, giving two solutions when k > 0.", "OS 2 key equations, square root property"),
    ("F047", "EQN", "sequence", "Completing the square: make the leading coefficient 1, move the constant to the other side, then add the square of half the x-coefficient to both sides.", "OS 2.5 quadratic equations, completing the square"),
    ("F048", "EQN", "rule", "Quadratic formula: the solutions of ax^2 + bx + c = 0 (a not 0) are x = (-b + or - the square root of (b^2 - 4ac)) / (2a).", "OS 2 key equations, quadratic formula"),
    ("F049", "EQN", "condition", "Before a, b and c are read for the quadratic formula, the equation must be written as ax^2 + bx + c = 0, with each sign kept.", "OS 2.5 quadratic equations, quadratic formula"),
    ("F050", "EQN", "rule", "The discriminant b^2 - 4ac tells the solutions of a quadratic: positive gives two real solutions, zero gives one real solution, and negative gives two complex solutions.", "OS IA2e 9.3 discriminant; OS 2 key concepts"),
    # EQN: other equations
    ("F051", "EQN", "condition", "In a rational equation, any solution that makes a denominator zero in the original equation is rejected.", "OS 2 key concepts, 2.2"),
    ("F052", "EQN", "sequence", "To solve a radical equation, isolate the radical, raise both sides to the power of the index, then check every solution in the original equation.", "OS 2 key concepts, 2.6"),
    ("F054", "EQN", "rule", "An equation in quadratic form, where one exponent is double the other (such as x^4 and x^2), is solved by substituting u for the smaller power.", "OS 2 key concepts, 2.6"),
    # EQN: absolute value
    ("F055", "EQN", "rule", "An equation |A| = c with c > 0 splits into two equations, A = c or A = -c.", "OS 2 key concepts, 2.6"),
    ("F057", "EQN", "rule", "For c > 0, |A| < c becomes the single compound inequality -c < A < c, and |A| > c becomes the two pieces A < -c or A > c.", "OS 2 key concepts, 2.7"),
    # EQN: linear inequalities
    ("F058", "EQN", "rule", "Multiplying or dividing both sides of an inequality by a negative number reverses the inequality sign.", "OS 2 key concepts 2.7; OS 2 key equations"),
    ("F059", "EQN", "sign", "In interval notation a square bracket includes the endpoint and a parenthesis excludes it.", "OS 2 key concepts, 2.7"),
    # EQN: systems
    ("F061", "EQN", "rule", "In elimination, a result that is false (such as 0 = 5) means the system has no solution, and an identity (such as 0 = 0) means infinitely many solutions.", "OS 7 key concepts, 7.1 and 7.2"),
    ("F062", "EQN", "role", "A system of two linear equations with no solution is inconsistent and graphs as parallel lines; a dependent system graphs as the same line.", "OS 7 key concepts, 7.1"),
    ("F063", "EQN", "rule", "Elimination multiplies one or both equations by constants so one variable's coefficients are opposites, then adds the equations.", "OS 7 key concepts, 7.1"),
    ("F064", "EQN", "number", "A line and a parabola, or a line and a circle, meet in zero, one or two points.", "OS 7 key concepts, 7.3"),
    ("F066", "EQN", "sign", "When graphing an inequality, a strict inequality (< or >) gets a dashed boundary and an inequality with 'or equal to' gets a solid one.", "OS 7 key concepts, 7.3"),
    # EQN: exponential and logarithmic equations
    ("F067", "EQN", "rule", "One-to-one property of exponentials: if b^S = b^T, then S = T, so both sides are first rewritten as powers of a common base.", "OS 6 key equations, one-to-one property"),
    ("F068", "EQN", "rule", "When the two sides of an exponential equation have no common base, take the logarithm of both sides and use the power rule to bring the exponent down.", "OS 6 key concepts, 6.6"),
    ("F069", "EQN", "rule", "An equation log_b S = c is solved by rewriting it in exponential form, b^c = S.", "OS 6 key equations, definition of a logarithm"),
    ("F070", "EQN", "rule", "One-to-one property of logarithms: if log_b S = log_b T, then S = T.", "OS 6 key equations, one-to-one property"),
    ("F071", "EQN", "condition", "A solution of a logarithmic equation that makes any log argument zero or negative in the original equation is extraneous and is rejected.", "OS 6 key concepts, 6.6"),
    ("F072", "EQN", "rule", "Compound interest: A = P(1 + r/n)^(nt), where n is the number of compounding periods per year and t is in years.", "OS 6 key equations, compound interest"),
    ("F073", "EQN", "rule", "Continuous growth: A = Pe^(rt), with e as the base.", "OS 6 key equations, continuous growth"),
    ("F074", "EQN", "rule", "For A = A0 e^(kt), the doubling time is ln 2 / k when k > 0 and the half-life is -ln 2 / k when k < 0.", "OS 6 key equations, half-life and doubling time"),
    # FUN: definition, evaluation and rate of change
    ("F075", "FUN", "definition", "A relation is a function when each input has exactly one output.", "OS 3 key concepts, 3.1"),
    ("F076", "FUN", "rule", "Vertical line test: a graph is a function when no vertical line crosses it more than once.", "OS 3 key concepts, 3.1"),
    ("F077", "FUN", "rule", "A function is one-to-one when each output comes from only one input, which a graph shows by passing the horizontal line test.", "OS 3 key concepts, 3.1"),
    ("F078", "FUN", "rule", "The average rate of change of f from x = a to x = b is (f(b) - f(a)) / (b - a), using only the endpoints.", "OS 3 key concepts, 3.3"),
    ("F079", "FUN", "rule", "A piecewise function is evaluated with the formula whose condition contains the input.", "OS 3 key concepts, 3.2"),
    # FUN: domain and range
    ("F080", "FUN", "condition", "The domain of a function excludes every input that makes a denominator zero.", "OS 3 key concepts 3.2; OS 5.6 rational functions"),
    ("F081", "FUN", "condition", "The domain of a function excludes every input that makes the radicand of an even root negative.", "OS 3 key concepts, 3.2"),
    ("F082", "FUN", "condition", "The domain of a logarithmic function is found by setting its argument greater than zero.", "OS 6 key concepts, 6.4"),
    # FUN: algebra and composition of functions
    ("F083", "FUN", "rule", "In the composition f(g(x)), the output of g becomes the input of f, and f(g(x)) is generally not equal to g(f(x)).", "OS 3 key concepts, 3.4"),
    ("F084", "FUN", "condition", "The domain of f(g(x)) holds only the inputs in the domain of g whose outputs g(x) are in the domain of f.", "OS 3 key concepts, 3.4"),
    ("F085", "FUN", "condition", "The quotient function (f/g)(x) is undefined wherever g(x) = 0, even if f and g are defined there.", "OS 3 key concepts 3.2 and 3.4"),
    # FUN: intercepts and symmetry
    ("F086", "FUN", "rule", "An x-intercept is found by setting y = 0 and solving, and the y-intercept by setting x = 0.", "OS 4 key concepts, 4.2"),
    ("F087", "FUN", "rule", "An even function satisfies f(-x) = f(x) and its graph is symmetric about the y-axis.", "OS 3 key concepts, 3.5"),
    ("F088", "FUN", "rule", "An odd function satisfies f(-x) = -f(x) and its graph is symmetric about the origin.", "OS 3 key concepts, 3.5"),
    # FUN: transformations
    ("F089", "FUN", "rule", "Adding a constant k to the output, f(x) + k, shifts the graph up k units when k > 0 and down when k < 0.", "OS 3 key concepts, 3.5"),
    ("F090", "FUN", "rule", "Adding a constant h to the input, f(x + h), shifts the graph horizontally opposite the sign: left h units when h > 0.", "OS 3 key concepts 3.5; OS 6 key concepts 6.4"),
    ("F091", "FUN", "rule", "Multiplying the output by -1, -f(x), reflects the graph across the x-axis.", "OS 3 key concepts, 3.5"),
    ("F092", "FUN", "rule", "Multiplying the input by -1, f(-x), reflects the graph across the y-axis.", "OS 3 key concepts, 3.5"),
    ("F093", "FUN", "rule", "In a f(x), |a| > 1 stretches the graph vertically and 0 < |a| < 1 compresses it vertically.", "OS 3 key concepts 3.5; OS 6 key concepts 6.2"),
    # FUN: inverse functions
    ("F094", "FUN", "rule", "g is the inverse of f when f(g(x)) = x and g(f(x)) = x.", "OS 3 key concepts, 3.7"),
    ("F095", "FUN", "condition", "Only a one-to-one function has an inverse; a function that is not one-to-one needs its domain restricted first, as x^2 does to x >= 0.", "OS 3 key concepts 3.7; OS 5 key concepts 5.7"),
    ("F096", "FUN", "sequence", "To find an inverse from a formula, write y = f(x), solve for x, then swap x and y.", "OS 3 key concepts, 3.7"),
    ("F097", "FUN", "rule", "The graph of an inverse function is the reflection of the original graph across the line y = x.", "OS 3 key concepts, 3.7"),
    ("F098", "FUN", "rule", "If (a, b) is on the graph of f, then (b, a) is on the graph of its inverse, so the domain and range trade places.", "OS 3 key concepts, 3.7"),
    # FUN: quadratic and polynomial graphs
    ("F099", "FUN", "sign", "In f(x) = a(x - h)^2 + k the vertex is (h, k), so h has the opposite sign of the number in the parentheses.", "OS 5.1 quadratic functions"),
    ("F100", "FUN", "rule", "For f(x) = ax^2 + bx + c the vertex has x = -b/(2a), and its y-value is f(-b/(2a)).", "OS 5.1 quadratic functions"),
    ("F101", "FUN", "sign", "A parabola opens up and its vertex is a minimum when a > 0, and opens down with a maximum when a < 0.", "OS 5.1 quadratic functions"),
    ("F102", "FUN", "sign", "A polynomial of even degree has both ends going the same way: both up when the leading coefficient is positive, both down when it is negative.", "OS 5.2 power and polynomial functions"),
    ("F103", "FUN", "sign", "A polynomial of odd degree has ends going opposite ways: with a positive leading coefficient it falls to the left and rises to the right.", "OS 5.2 power and polynomial functions"),
    ("F104", "FUN", "number", "A polynomial of degree n has at most n x-intercepts and at most n - 1 turning points.", "OS 5 key concepts, 5.2"),
    ("F105", "FUN", "sign", "At a zero of odd multiplicity a polynomial graph crosses the x-axis, and at a zero of even multiplicity it touches the axis and turns back.", "OS 5 key concepts, 5.3"),
    ("F106", "FUN", "condition", "Intermediate Value Theorem: if a polynomial's values f(a) and f(b) have opposite signs, it has a zero between a and b.", "OS 5 key concepts, 5.3"),
    ("F108", "FUN", "rule", "Factor Theorem: k is a zero of f(x) exactly when (x - k) is a factor of f(x).", "OS 5 key concepts, 5.5"),
    ("F110", "FUN", "rule", "Descartes' Rule of Signs: the number of positive real zeros equals the number of sign changes in f(x) or is less than it by an even number.", "OS 5 key concepts, 5.5"),
    ("F111", "FUN", "number", "Counting multiplicity, a polynomial of degree n has exactly n complex zeros and n linear factors.", "OS 5 key concepts, 5.5"),
    ("F112", "FUN", "sign", "The graph of a polynomial is smooth and continuous, with no breaks or sharp corners.", "OS 5 key concepts, 5.3"),
    # FUN: rational functions and variation
    ("F113", "FUN", "rule", "A rational function has a vertical asymptote where a denominator factor is zero and does not cancel with the numerator.", "OS 5.6 rational functions"),
    ("F115", "FUN", "rule", "When the denominator of a rational function has the higher degree, the horizontal asymptote is y = 0.", "OS 5.6 rational functions"),
    ("F116", "FUN", "rule", "When numerator and denominator have equal degree, the horizontal asymptote is the ratio of their leading coefficients.", "OS 5.6 rational functions"),
    ("F117", "FUN", "rule", "When the numerator's degree is one more than the denominator's, a rational function has a slant asymptote and no horizontal asymptote.", "OS 5.6 rational functions"),
    ("F118", "FUN", "rule", "A graph never crosses a vertical asymptote but may cross a horizontal or slant asymptote.", "OS 5.6 rational functions"),
    ("F119", "FUN", "rule", "In direct variation y = kx^n the ratio y / x^n is constant, and in inverse variation y = k / x^n the product y x^n is constant.", "OS 5 key concepts 5.8; OS 5 key equations"),
    # FUN: exponential and logarithmic graphs
    ("F120", "FUN", "number", "The graph of f(x) = b^x passes through (0, 1) and has the horizontal asymptote y = 0.", "OS 6 key concepts, 6.2"),
    ("F121", "FUN", "number", "The range of f(x) = b^x is all positive numbers, (0, infinity).", "OS 6 key concepts, 6.2"),
    ("F122", "FUN", "sign", "f(x) = b^x increases when b > 1 and decreases when 0 < b < 1.", "OS 6 key concepts, 6.2 and 6.7"),
    ("F123", "FUN", "number", "The graph of f(x) = log_b x passes through (1, 0), has the vertical asymptote x = 0, and has range all real numbers.", "OS 6 key concepts, 6.4"),
    # NUM: real numbers
    ("F125", "NUM", "definition", "A rational number can be written as a fraction of integers, so its decimal terminates or repeats; an irrational number's decimal does neither.", "OS 1 key concepts, 1.1"),
    # NUM: complex numbers
    ("F129", "NUM", "definition", "The imaginary unit i has i^2 = -1, and for a > 0 the square root of -a is i times the square root of a.", "OS 2 key concepts, 2.4"),
    ("F130", "NUM", "number", "Powers of i repeat every fourth power: i, -1, -i, 1, so i^n depends on the remainder when n is divided by 4.", "OS 2 key concepts, 2.4"),
    ("F131", "NUM", "rule", "Complex numbers are added or subtracted by combining the real parts and the imaginary parts separately.", "OS 2 key equations, adding complex numbers"),
    ("F132", "NUM", "rule", "Complex numbers are multiplied with the distributive property, and each i^2 in the product is replaced by -1.", "OS 2 key concepts, 2.4"),
    ("F133", "NUM", "rule", "To divide by c + di, multiply numerator and denominator by its complex conjugate, c - di.", "OS 2 key concepts, 2.4"),
    ("F134", "NUM", "role", "In the complex plane the real part is plotted on the horizontal axis and the imaginary part on the vertical axis.", "OS 2 key concepts, 2.4"),
    ("F135", "NUM", "condition", "Square roots of negative numbers are written as multiples of i before multiplying, because the square root of ab equals the square root of a times the square root of b only for nonnegative a and b.", "OS 1 key concepts 1.3; OS 2 key concepts 2.4"),
    # NUM: factorials and binomial coefficients
    ("F136", "NUM", "number", "0! = 1 and 1! = 1; for n >= 2, n! is the product of the whole numbers from n down to 1.", "OS 9 key equations, factorial"),
    ("F137", "NUM", "rule", "Factorials are recursive: n! = n times (n - 1)!, so n! / (n - 1)! = n.", "OS 9 key concepts, 9.1"),
    ("F140", "NUM", "rule", "The binomial coefficient C(n, r), the coefficient in a binomial expansion, is computed as n! / (r!(n - r)!).", "OS 9 key equations; OS 9 key concepts, binomial coefficient equals C(n, r)"),
    # NUM: binomial theorem
    ("F144", "NUM", "rule", "Binomial Theorem: (x + y)^n is the sum of C(n, k) x^(n-k) y^k for k = 0 to n.", "OS 9 key equations, binomial theorem"),
    ("F145", "NUM", "number", "The expansion of (x + y)^n has n + 1 terms.", "OS 9.6 binomial theorem"),
    ("F146", "NUM", "number", "In each term of the expansion of (x + y)^n, the exponents of x and y add up to n.", "OS 9.6 binomial theorem"),
    ("F147", "NUM", "rule", "The (r + 1)th term of (x + y)^n is C(n, r) x^(n-r) y^r, so r is one less than the term number.", "OS 9 key equations; OS 9.6 binomial theorem"),
    ("F148", "NUM", "rule", "Binomial coefficients are symmetric: C(n, r) = C(n, n - r).", "OS 9.6 binomial theorem"),
    ("F150", "NUM", "sign", "When a binomial is a difference, such as (x - y)^n, the signs of the terms alternate, because -y to an odd power is negative.", "OS 9.6 binomial theorem"),
    ("F151", "NUM", "rule", "When a term of the binomial carries a coefficient, as in (x + 2y)^n, the whole term, coefficient included, is raised to its power in each term.", "OS 9.6 binomial theorem, tenth term steps"),
    # Restated after the fact gate (2026-12-12): each carries the condition the first version lacked.
    ("F153", "ALG", "condition", "Product rule for logarithms: log_b(MN) = log_b M + log_b N holds only for M > 0 and N > 0, with base b > 0 and b not 1.", "OS 6 key equations, product rule and definition of the logarithm"),
    ("F154", "ALG", "condition", "Quotient rule for logarithms: log_b(M/N) = log_b M - log_b N holds only for M > 0 and N > 0, with base b > 0 and b not 1.", "OS 6 key equations, quotient rule and definition of the logarithm"),
    ("F155", "ALG", "condition", "Power rule for logarithms: log_b(M^n) = n log_b M holds only for M > 0, with base b > 0 and b not 1.", "OS 6 key equations, power rule and definition of the logarithm"),
    # Added after the fact gate (2026-12-12) to refill thin topics and categories.
    ("F158", "NUM", "rule", "The square root of a whole number that is not a perfect square is irrational.", "OpenStax Contemporary Mathematics 3.5 irrational numbers"),
    ("F159", "NUM", "rule", "A rational number plus or minus an irrational number is irrational, and a nonzero rational number times or divided by an irrational number is irrational.", "OpenStax Contemporary Mathematics 3.5 irrational numbers"),
    ("F160", "NUM", "condition", "The irrational numbers are not closed under multiplication: the product or quotient of two irrational numbers can be rational, as when an irrational square root is multiplied by itself.", "OpenStax Contemporary Mathematics 3.5 irrational numbers"),
    ("F161", "NUM", "rule", "For real numbers a and b, |a - b| is the distance between a and b on the number line.", "OS 2.7 absolute value inequalities, distance"),
    ("F162", "NUM", "rule", "A complex number times its conjugate is a real number: (a + bi)(a - bi) = a^2 + b^2.", "OS 2.4 complex numbers, multiplying by the conjugate"),
    ("F164", "NUM", "condition", "A complex number a + bi is a real number when b = 0 and a pure imaginary number when a = 0 and b is not 0, so every real number is also a complex number.", "OS 2.4 complex numbers, real and pure imaginary"),
]

_TOPIC_RANGES = [
    ("exponents and radicals", "F001", "F013"),
    ("polynomials and factoring", "F014", "F024"),
    ("rational expressions and polynomial division", "F025", "F030"),
    ("logarithm properties", "F031", "F037"),
    ("absolute value", "F038", "F038"),
    ("lines and slope", "F039", "F044"),
    ("quadratic equations", "F045", "F050"),
    ("rational, radical and quadratic-form equations", "F051", "F054"),
    ("absolute value", "F055", "F057"),
    ("linear inequalities", "F058", "F060"),
    ("systems of equations and inequalities", "F061", "F066"),
    ("exponential and logarithmic equations", "F067", "F074"),
    ("function definition and rate of change", "F075", "F079"),
    ("domain and range", "F080", "F082"),
    ("algebra and composition of functions", "F083", "F085"),
    ("intercepts and symmetry", "F086", "F088"),
    ("transformations", "F089", "F093"),
    ("inverse functions", "F094", "F098"),
    ("quadratic and polynomial graphs", "F099", "F112"),
    ("rational functions and variation", "F113", "F119"),
    ("exponential and logarithmic graphs", "F120", "F124"),
    ("real numbers", "F125", "F128"),
    ("complex numbers", "F129", "F135"),
    ("factorials and binomial coefficients", "F136", "F143"),
    ("binomial theorem", "F144", "F152"),
]

# Facts added or restated after the fact gate (2026-12-12), outside the ranges above.
_EXTRA_TOPICS = {
    "F153": "logarithm properties",
    "F154": "logarithm properties",
    "F155": "logarithm properties",
    "F158": "real numbers",
    "F159": "real numbers",
    "F160": "real numbers",
    "F161": "real numbers",
    "F162": "complex numbers",
    "F164": "complex numbers",
}

TOPICS = dict(_EXTRA_TOPICS)
for _name, _lo, _hi in _TOPIC_RANGES:
    for _f in FACTS:
        if _lo <= _f[0] <= _hi:
            TOPICS[_f[0]] = _name
