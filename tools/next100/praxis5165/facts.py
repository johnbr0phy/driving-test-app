FACTS = [
    ("F001", "NUM", "rule", "For an integer greater than one, prime trial divisors need only be tested through its square root.", "ETS 5165 NUM, Prealgebra 2e Ch. 2"),
    ("F002", "NUM", "rule", "The least common multiple uses each prime to the highest power required by either positive integer.", "ETS 5165 NUM, Prealgebra 2e Ch. 2"),
    ("F003", "NUM", "condition", "A decimal that terminates or repeats from some point on is rational.", "ETS 5165 NUM, College Algebra 2e Ch. 1"),
    ("F004", "NUM", "rule", "Two irrational square roots can multiply to a rational number when the product under the root is a perfect square.", "ETS 5165 NUM, College Algebra 2e Ch. 1"),
    ("F005", "NUM", "rule", "For powers sharing a positive base, subtract exponents in a quotient and multiply exponents in a power of a power.", "ETS 5165 NUM, College Algebra 2e Ch. 1"),
    ("F006", "NUM", "rule", "For a positive base raised to m/n with positive integers m and n, the numerator gives the power and the denominator the root.", "ETS 5165 NUM, College Algebra 2e 1.3"),
    ("F007", "NUM", "rule", "Extract square factors before deciding which square roots can be combined as like terms.", "ETS 5165 NUM, College Algebra 2e Ch. 1"),
    ("F008", "NUM", "rule", "The principal square root of a real square is the absolute value of the original number.", "ETS 5165 NUM, College Algebra 2e Ch. 1"),
    ("F009", "NUM", "rule", "Multiplying the numerator and denominator by the same nonzero conjugate can remove a binomial radical denominator.", "ETS 5165 NUM, College Algebra 2e Ch. 1"),
    ("F010", "NUM", "rule", "Multiplication and division in scientific notation combine powers of ten separately from the coefficients.", "ETS 5165 NUM, College Algebra 2e Ch. 1"),
    ("F011", "NUM", "rule", "Percent change measures the change relative to the original amount.", "ETS 5165 NUM, Prealgebra 2e Ch. 6"),
    ("F012", "NUM", "rule", "The distance formula for constant speed needs a time and speed expressed in compatible units.", "ETS 5165 NUM, College Algebra 2e Ch. 2"),
    ("F013", "NUM", "rule", "The ratio of corresponding lengths is constant across similar triangles.", "ETS 5165 NUM, Prealgebra 2e Ch. 9"),
    ("F014", "NUM", "rule", "The imaginary unit has square negative one and its integer powers cycle every four steps.", "ETS 5165 NUM, College Algebra 2e Ch. 2"),
    ("F015", "NUM", "rule", "Distribute a product of complex numbers and replace each squared imaginary unit with negative one.", "ETS 5165 NUM, College Algebra 2e Ch. 2"),
    ("F016", "NUM", "rule", "Multiplying by the conjugate of a nonzero complex denominator over itself produces a real denominator.", "ETS 5165 NUM, College Algebra 2e Ch. 2"),
    ("F017", "ALG", "rule", "In a formula linear in the target variable, collect its terms and divide both sides by its resulting nonzero coefficient.", "ETS 5165 ALG, Prealgebra 2e Ch. 8"),
    ("F018", "ALG", "rule", "Multiplying or dividing both sides of an inequality by a negative number reverses the inequality.", "ETS 5165 ALG, College Algebra 2e Ch. 2"),
    ("F019", "ALG", "rule", "Both parts of a chained inequality must hold at the same time.", "ETS 5165 ALG, College Algebra 2e Ch. 2"),
    ("F020", "ALG", "rule", "An absolute value equal to a positive number permits two signs for the enclosed expression.", "ETS 5165 ALG, College Algebra 2e Ch. 2"),
    ("F021", "ALG", "rule", "Squaring both sides of a radical equation can introduce a value that fails the original sign condition.", "ETS 5165 ALG, College Algebra 2e Ch. 2"),
    ("F022", "ALG", "rule", "Distribute a multiplier to every term inside parentheses before collecting like terms in a linear equation.", "ETS 5165 ALG, Prealgebra 2e Ch. 8"),
    ("F023", "ALG", "rule", "The slope between two points with unequal inputs is the change in output divided by the corresponding change in input.", "ETS 5165 ALG, College Algebra 2e Ch. 4"),
    ("F024", "ALG", "rule", "A linear model adds its starting value at input zero to the product of rate and input.", "ETS 5165 ALG, College Algebra 2e Ch. 4"),
    ("F025", "ALG", "rule", "Replacing a variable in one equation by its expression from the other gives a single-variable equation.", "ETS 5165 ALG, College Algebra 2e Ch. 7"),
    ("F026", "ALG", "rule", "A scaled sum of two equations can eliminate a variable whose coefficients cancel.", "ETS 5165 ALG, College Algebra 2e Ch. 7"),
    ("F027", "ALG", "condition", "For two linear equations in two variables defining lines, elimination to a contradiction indicates no solution and an identity indicates coincident lines.", "ETS 5165 ALG, College Algebra 2e Ch. 7"),
    ("F028", "ALG", "rule", "Substituting a line into a quadratic equation and factoring can locate their intersection points.", "ETS 5165 ALG, College Algebra 2e Ch. 7"),
    ("F029", "ALG", "rule", "Removing a common factor divides each term by that factor inside the parentheses.", "ETS 5165 ALG, College Algebra 2e Ch. 1"),
    ("F030", "ALG", "rule", "To factor a monic quadratic over the integers, look for two integers whose product is the constant and whose sum is the linear coefficient.", "ETS 5165 ALG, College Algebra 2e Ch. 1"),
    ("F031", "ALG", "rule", "A real square equal to a positive constant gives two possible values for the squared expression's base.", "ETS 5165 ALG, College Algebra 2e Ch. 2"),
    ("F032", "ALG", "rule", "Completing the square in a monic quadratic adds the square of half the linear coefficient and compensates for that addition.", "ETS 5165 ALG, College Algebra 2e 2.5"),
    ("F033", "ALG", "rule", "For a real quadratic equation, a positive, zero or negative discriminant gives two, one or no distinct real solutions, respectively.", "ETS 5165 ALG, College Algebra 2e 2.5"),
    ("F034", "ALG", "rule", "For a real quadratic with negative discriminant, the quadratic formula yields two nonreal conjugate solutions.", "ETS 5165 ALG, College Algebra 2e 2.5"),
    ("F035", "ALG", "rule", "The remainder on division of a polynomial by x minus k is the value of that polynomial at k.", "ETS 5165 ALG, College Algebra 2e Ch. 5"),
    ("F036", "ALG", "condition", "A polynomial has a factor x minus k exactly when k is a zero.", "ETS 5165 ALG, College Algebra 2e Ch. 5"),
    ("F037", "ALG", "rule", "For an integer polynomial with nonzero constant, a reduced rational root has numerator dividing the constant and denominator dividing the leading coefficient.", "ETS 5165 ALG, College Algebra 2e Ch. 5"),
    ("F038", "ALG", "rule", "A polynomial graph crosses the horizontal axis at an odd-multiplicity zero and touches without crossing at an even-multiplicity zero.", "ETS 5165 ALG, College Algebra 2e Ch. 5"),
    ("F039", "ALG", "rule", "A nonconstant polynomial has as many complex zeros as its degree when counted with multiplicity.", "ETS 5165 ALG, College Algebra 2e Ch. 5"),
    ("F040", "ALG", "rule", "The original polynomial equals the product of divisor and quotient plus the remainder.", "ETS 5165 ALG, College Algebra 2e Ch. 5"),
    ("F041", "ALG", "rule", "Common factors may cancel in a rational expression but the original excluded inputs must remain excluded.", "ETS 5165 ALG, College Algebra 2e Ch. 1"),
    ("F042", "ALG", "rule", "A product of rational expressions multiplies the numerators together and the denominators together before reduction.", "ETS 5165 ALG, College Algebra 2e Ch. 1"),
    ("F043", "ALG", "rule", "Dividing by a nonzero rational expression requires multiplying by its reciprocal and retaining input restrictions.", "ETS 5165 ALG, College Algebra 2e Ch. 1"),
    ("F044", "ALG", "rule", "Sums and differences of rational expressions require a common denominator.", "ETS 5165 ALG, College Algebra 2e Ch. 1"),
    ("F045", "ALG", "rule", "After clearing denominators, test candidates in the original equation to reject any undefined value.", "ETS 5165 ALG, College Algebra 2e Ch. 2"),
    ("F046", "ALG", "condition", "A denominator zero can mark a hole when cancellation leaves a denominator nonzero there.", "ETS 5165 ALG, College Algebra 2e Ch. 5"),
    ("F047", "FUN", "condition", "A relation fails to define a function if one input has two different outputs.", "ETS 5165 FUN, College Algebra 2e Ch. 3"),
    ("F048", "FUN", "rule", "A piecewise function uses the formula whose input interval contains the given value.", "ETS 5165 FUN, College Algebra 2e Ch. 3"),
    ("F049", "FUN", "rule", "An even function has equal outputs at opposite inputs and an odd function has opposite outputs there.", "ETS 5165 FUN, College Algebra 2e Ch. 3"),
    ("F050", "FUN", "rule", "Adding a constant to the input shifts the graph horizontally and adding a constant to the output shifts it vertically.", "ETS 5165 FUN, College Algebra 2e Ch. 3"),
    ("F051", "FUN", "rule", "For a quadratic on the full real line, the vertex form reveals the maximum or minimum that bounds its range.", "ETS 5165 FUN, College Algebra 2e Ch. 5"),
    ("F052", "FUN", "rule", "The average rate of change is the difference in endpoint outputs divided by the difference in endpoint inputs in the same order.", "ETS 5165 FUN, Calculus Volume 1 3.4"),
    ("F053", "FUN", "rule", "To evaluate a composition, supply the inner function's output as the outer function's input.", "ETS 5165 FUN, College Algebra 2e Ch. 3"),
    ("F054", "FUN", "condition", "A composite requires an input in the inner function's domain whose output lies in the outer function's domain.", "ETS 5165 FUN, College Algebra 2e Ch. 3"),
    ("F055", "FUN", "rule", "Restricting a function to an interval where it is one-to-one permits an inverse on the corresponding range.", "ETS 5165 FUN, College Algebra 2e Ch. 3"),
    ("F056", "FUN", "rule", "An input-output pair of a one-to-one function reverses order for its inverse.", "ETS 5165 FUN, College Algebra 2e Ch. 3"),
    ("F057", "FUN", "rule", "Solving for the original input in terms of the output can give a formula for an inverse.", "ETS 5165 FUN, College Algebra 2e Ch. 3"),
    ("F058", "FUN", "condition", "Composing inverse functions in either order returns the input wherever that composition is defined.", "ETS 5165 FUN, College Algebra 2e Ch. 3"),
    ("F059", "FUN", "rule", "The nth term of an arithmetic sequence differs from the first term by n minus one common differences.", "ETS 5165 FUN, College Algebra 2e Ch. 9"),
    ("F060", "FUN", "rule", "A geometric sequence with nonzero terms repeats a common multiplier found by dividing a term by its predecessor.", "ETS 5165 FUN, College Algebra 2e Ch. 9"),
    ("F061", "FUN", "rule", "A geometric sequence indexed from one applies its common ratio n minus one times to reach term n.", "ETS 5165 FUN, College Algebra 2e Ch. 9"),
    ("F062", "FUN", "rule", "A positive exponential model multiplies by the same positive factor over each unit interval.", "ETS 5165 FUN, College Algebra 2e Ch. 6"),
    ("F063", "FUN", "rule", "For a positive initial amount the base of an exponential decay model is the fraction retained each period.", "ETS 5165 FUN, College Algebra 2e Ch. 6"),
    ("F064", "FUN", "rule", "Counting how many doubling periods have elapsed gives the exponent on two in a doubling model.", "ETS 5165 FUN, College Algebra 2e Ch. 6"),
    ("F065", "FUN", "rule", "A logarithm is the exponent needed on its base to give its positive argument.", "ETS 5165 FUN, College Algebra 2e Ch. 6"),
    ("F066", "FUN", "rule", "The sum of same-base logarithms of positive numbers equals the logarithm of their product.", "ETS 5165 FUN, College Algebra 2e Ch. 6"),
    ("F067", "FUN", "rule", "The difference of same-base logarithms of positive numbers equals the logarithm of their quotient in that order.", "ETS 5165 FUN, College Algebra 2e Ch. 6"),
    ("F068", "FUN", "rule", "A power on a positive logarithm argument can be brought out as a multiplier.", "ETS 5165 FUN, College Algebra 2e Ch. 6"),
    ("F069", "FUN", "rule", "Taking logarithms on both sides of a positive exponential equality can isolate an unknown exponent.", "ETS 5165 FUN, College Algebra 2e Ch. 6"),
    ("F070", "FUN", "rule", "Equal powers of the same positive base other than one have equal exponents.", "ETS 5165 FUN, College Algebra 2e Ch. 6"),
    ("F071", "FUN", "rule", "Multiplying a degree measure by pi over 180 gives the corresponding radian measure.", "ETS 5165 FUN, Precalculus 2e Ch. 5"),
    ("F072", "FUN", "rule", "The horizontal and vertical coordinates on the unit circle give cosine and sine respectively.", "ETS 5165 FUN, Precalculus 2e Ch. 5"),
    ("F073", "FUN", "rule", "For a terminal side off the coordinate axes, a reference angle gives the magnitudes of sine and cosine while the quadrant fixes their signs.", "ETS 5165 FUN, Precalculus 2e Ch. 5"),
    ("F074", "FUN", "rule", "At a unit-circle point with nonzero horizontal coordinate, tangent is the vertical coordinate divided by the horizontal coordinate.", "ETS 5165 FUN, Precalculus 2e Ch. 5"),
    ("F075", "FUN", "rule", "For a nonconstant sinusoid in radians the period is two pi divided by the absolute value of the input coefficient.", "ETS 5165 FUN, Precalculus 2e Ch. 6"),
    ("F076", "FUN", "rule", "For a sinusoid the magnitude of the outside multiplier is the amplitude and the vertical shift locates the midline.", "ETS 5165 FUN, Precalculus 2e Ch. 6"),
    ("F077", "CAL", "condition", "A finite two-sided limit requires the two one-sided limits to exist and agree.", "ETS 5165 CAL, Calculus Volume 1 Ch. 2"),
    ("F078", "CAL", "rule", "Canceling a common factor away from the approach point can reveal a finite limit at an excluded input.", "ETS 5165 CAL, Calculus Volume 1 Ch. 2"),
    ("F079", "CAL", "condition", "Continuity at an interior point requires a defined value equal to the two-sided limit there.", "ETS 5165 CAL, Calculus Volume 1 Ch. 2"),
    ("F080", "CAL", "condition", "A continuous graph with a sharp corner can fail to have a derivative where the one-sided slopes differ.", "ETS 5165 CAL, Calculus Volume 1 Ch. 3"),
    ("F081", "CAL", "rule", "At a differentiable point the limiting difference quotient is the tangent slope.", "ETS 5165 CAL, Calculus Volume 1 Ch. 3"),
    ("F082", "CAL", "rule", "A constant differentiates to zero and each nonconstant polynomial term differentiates by multiplying by its exponent and lowering the exponent by one.", "ETS 5165 CAL, Calculus Volume 1 Ch. 3"),
    ("F083", "CAL", "rule", "The derivative of a product adds two terms, each differentiating one factor and retaining the other.", "ETS 5165 CAL, Calculus Volume 1 Ch. 3"),
    ("F084", "CAL", "rule", "Differentiating a power of a function requires multiplying the outer derivative by the inner derivative.", "ETS 5165 CAL, Calculus Volume 1 Ch. 3"),
    ("F085", "CAL", "rule", "Differentiating position once gives velocity and differentiating velocity gives acceleration.", "ETS 5165 CAL, Calculus Volume 1 Ch. 3"),
    ("F086", "CAL", "rule", "A positive derivative throughout an interval implies increase and a negative derivative implies decrease.", "ETS 5165 CAL, Calculus Volume 1 Ch. 4"),
    ("F087", "CAL", "rule", "At an interior critical point of a continuous function a derivative change from positive to negative indicates a local maximum.", "ETS 5165 CAL, Calculus Volume 1 Ch. 4"),
    ("F088", "CAL", "rule", "A positive second derivative throughout an interval indicates concavity up and a negative one indicates concavity down.", "ETS 5165 CAL, Calculus Volume 1 Ch. 4"),
    ("F089", "CAL", "rule", "A definite integral from left to right counts area above the horizontal axis positively and area below it negatively.", "ETS 5165 CAL, Calculus Volume 1 Ch. 5"),
    ("F090", "CAL", "rule", "For a continuous integrand the derivative of the integral from a fixed lower bound to x is the integrand evaluated at x.", "ETS 5165 CAL, Calculus Volume 1 Ch. 5"),
    ("F091", "CAL", "rule", "Integrate a continuous function over a closed interval by subtracting an antiderivative's lower endpoint value from its upper endpoint value.", "ETS 5165 CAL, Calculus Volume 1 Ch. 5"),
    ("F092", "CAL", "rule", "Integrating continuous velocity over time gives displacement, which is added to the initial position to get the final position.", "ETS 5165 CAL, Calculus Volume 1 Ch. 5"),
    ("F093", "GEO", "rule", "Vertical angles have equal measures while the angles of a linear pair sum to 180 degrees.", "ETS 5165 GEO, University of Washington Theorems of Plane Geometry"),
    ("F094", "GEO", "rule", "A transversal across parallel lines creates equal alternate interior angles and supplementary same-side interior angles.", "ETS 5165 GEO, University of Washington Theorems of Plane Geometry"),
    ("F095", "GEO", "rule", "The angles opposite equal sides in a triangle have equal measures and all three angles total 180 degrees.", "ETS 5165 GEO, University of Washington Theorems of Plane Geometry"),
    ("F096", "GEO", "condition", "Any two sides of a nondegenerate triangle must sum to more than the remaining side.", "ETS 5165 GEO, University of Washington Theorems of Plane Geometry"),
    ("F097", "GEO", "condition", "Two pairs of corresponding sides and the included angle suffice to establish triangle congruence when all three pairs match.", "ETS 5165 GEO, University of Washington Theorems of Plane Geometry"),
    ("F098", "GEO", "rule", "The diagonals of a parallelogram bisect each other.", "ETS 5165 GEO, University of Washington Theorems of Plane Geometry"),
    ("F099", "GEO", "rule", "Two matching pairs of triangle angles establish similarity and hence proportional corresponding sides.", "ETS 5165 GEO, University of Washington Theorems of Plane Geometry"),
    ("F100", "GEO", "rule", "The ratio of the areas of similar triangles is the square of the corresponding length ratio.", "ETS 5165 GEO, University of Washington Theorems of Plane Geometry"),
    ("F101", "GEO", "rule", "A positive dilation of a triangle preserves its angles, so the image is similar to the original by the angle-angle criterion.", "ETS 5165 GEO, ETS Praxis Mathematics Study Companion"),
    ("F102", "GEO", "rule", "A sequence of rigid motions preserves distances and angle measures.", "ETS 5165 GEO, University of Washington Theorems of Plane Geometry"),
    ("F103", "GEO", "rule", "Successive reflections across two distinct parallel lines give a translation, while intersecting lines give a rotation.", "ETS 5165 GEO, University of Washington Theorems of Plane Geometry"),
    ("F104", "GEO", "rule", "A translation adds the same horizontal and vertical vector components to each point's coordinates.", "ETS 5165 GEO, Precalculus 2e Ch. 8"),
    ("F105", "GEO", "rule", "The squares of the legs of a right triangle sum to the square of the hypotenuse.", "ETS 5165 GEO, University of Washington Theorems of Plane Geometry"),
    ("F106", "GEO", "rule", "The shorter leg in a 30, 60, 90 degree triangle is half the hypotenuse.", "ETS 5165 GEO, University of Washington Theorems of Plane Geometry"),
    ("F107", "GEO", "rule", "The sine of either acute angle in a right triangle equals the cosine of the other.", "ETS 5165 GEO, Precalculus 2e Ch. 5"),
    ("F108", "GEO", "rule", "The tangent of an acute angle in a right triangle is the opposite leg divided by the adjacent leg.", "ETS 5165 GEO, Precalculus 2e 5.4"),
    ("F109", "GEO", "rule", "The law of cosines gives the squared opposite side as the sum of the squares of the enclosing sides minus twice their product times the cosine of the angle.", "ETS 5165 GEO, Precalculus 2e Ch. 8"),
    ("F110", "GEO", "rule", "A triangle has the same ratio of side length to sine of opposite angle for each side.", "ETS 5165 GEO, Precalculus 2e Ch. 8"),
    ("F111", "GEO", "rule", "Distinct nonvertical parallel lines have equal slopes and perpendicular lines of finite nonzero slope have slopes whose product is negative one.", "ETS 5165 GEO, College Algebra 2e Ch. 2"),
    ("F112", "GEO", "rule", "The midpoint of a segment averages its endpoint coordinates separately on each axis.", "ETS 5165 GEO, College Algebra 2e Ch. 2"),
    ("F113", "GEO", "rule", "A circle's equation sets the sum of the squared coordinate differences from the center equal to the squared radius.", "ETS 5165 GEO, ETS Praxis Mathematics Study Companion"),
    ("F114", "GEO", "rule", "The tangent at a point of a circle is perpendicular to the radius through the point of contact.", "ETS 5165 GEO, University of Washington Theorems of Plane Geometry"),
    ("F115", "GEO", "rule", "An angle inscribed in a circle that subtends a diameter is a right angle.", "ETS 5165 GEO, University of Washington Theorems of Plane Geometry"),
    ("F116", "GEO", "rule", "An arc and its sector occupy the same fraction of the circumference and disk area as the central angle does of a full turn.", "ETS 5165 GEO, Precalculus 2e Ch. 5"),
    ("F118", "GEO", "rule", "A triangle has half the area of a parallelogram with the same base and perpendicular height.", "ETS 5165 GEO, Prealgebra 2e Ch. 9"),
    ("F119", "GEO", "rule", "A circle's circumference scales with its radius and its area scales with the radius squared.", "ETS 5165 GEO, Prealgebra 2e Ch. 9"),
    ("F120", "GEO", "rule", "A rectangular prism's surface area adds the areas of all six faces while its volume multiplies its three dimensions.", "ETS 5165 GEO, Prealgebra 2e Ch. 9"),
    ("F121", "GEO", "rule", "A cylinder's volume is proportional to its height and to the square of its radius.", "ETS 5165 GEO, Prealgebra 2e Ch. 9"),
    ("F122", "GEO", "rule", "A cone has one third the volume of a cylinder of the same height and base radius.", "ETS 5165 GEO, Prealgebra 2e Ch. 9"),
    ("F123", "STA", "rule", "Stratified sampling selects individuals from every stratum while a one-stage cluster sample takes all members of selected clusters.", "ETS 5165 STA, Introductory Statistics 2e 1.2"),
    ("F124", "STA", "rule", "Systematic sampling can start at a randomly chosen position and take every kth unit thereafter.", "ETS 5165 STA, Introductory Statistics 2e 1.2"),
    ("F125", "STA", "condition", "Increasing the size of a convenience sample does not remove bias in how participants are recruited.", "ETS 5165 STA, Introductory Statistics 2e Ch. 1"),
    ("F126", "STA", "rule", "Random assignment helps isolate the effect of a treatment by limiting systematic differences between groups.", "ETS 5165 STA, Introductory Statistics 2e 1.4"),
    ("F127", "STA", "condition", "A lurking variable related to both group membership and the outcome can confound an observed association.", "ETS 5165 STA, Introductory Statistics 2e 1.4"),
    ("F128", "STA", "rule", "To limit the influence of expectations on a comparison, double blinding masks assignment from participants and researchers who interact with them.", "ETS 5165 STA, Introductory Statistics 2e 1.4"),
    ("F129", "STA", "rule", "A group's total equals its arithmetic mean multiplied by its count.", "ETS 5165 STA, Introductory Statistics 2e 2.5"),
    ("F130", "STA", "rule", "For an even number of observations, the median averages the two middle observations in sorted order.", "ETS 5165 STA, Introductory Statistics 2e 2.5"),
    ("F131", "STA", "rule", "The third quartile minus the first quartile measures the spread of the middle half of a data set.", "ETS 5165 STA, Introductory Statistics 2e Ch. 2"),
    ("F132", "STA", "rule", "An extreme observation typically affects the mean more than it affects the median.", "ETS 5165 STA, Introductory Statistics 2e 2.5"),
    ("F133", "STA", "rule", "Variance has squared units while standard deviation has the original units of measurement.", "ETS 5165 STA, Introductory Statistics 2e 2.7"),
    ("F134", "STA", "rule", "Adding the same constant to every observation leaves deviations from the mean unchanged.", "ETS 5165 STA, Introductory Statistics 2e 2.7"),
    ("F135", "STA", "rule", "A fitted slope estimates the change in predicted response for a one-unit increase in the predictor.", "ETS 5165 STA, Introductory Statistics 2e Ch. 12"),
    ("F136", "STA", "rule", "The signed residual subtracts a fitted response from the observed response.", "ETS 5165 STA, Introductory Statistics 2e 12.3"),
    ("F137", "STA", "rule", "The sign of a correlation coefficient gives the direction of linear association.", "ETS 5165 STA, Introductory Statistics 2e Ch. 12"),
    ("F138", "STA", "rule", "In simple least-squares regression with an intercept, the square of the correlation gives the proportion of response variation explained.", "ETS 5165 STA, Introductory Statistics 2e Ch. 12"),
    ("F139", "STA", "rule", "A z-score gives a signed distance from the mean in standard deviations.", "ETS 5165 STA, Introductory Statistics 2e 6.1"),
    ("F140", "STA", "rule", "About 95 percent of a normal distribution lies within two standard deviations of its mean.", "ETS 5165 STA, Introductory Statistics 2e 6.1"),
    ("F141", "STA", "rule", "Conditional probability in a two-way count table divides the joint count by the total for the conditioning group.", "ETS 5165 STA, Introductory Statistics 2e Ch. 3"),
    ("F142", "STA", "condition", "Two events are independent exactly when their joint probability equals the product of their probabilities.", "ETS 5165 STA, Introductory Statistics 2e Ch. 3"),
    ("F143", "STA", "rule", "The probability of at least one of two events is their probability sum minus their overlap.", "ETS 5165 STA, College Algebra 2e Ch. 9"),
    ("F144", "STA", "rule", "To find the probability of a sequence of draws without replacement, multiply successive probabilities using updated counts.", "ETS 5165 STA, Introductory Statistics 2e Ch. 3"),
    ("F145", "STA", "rule", "Subtracting the probability of no successes from one gives the probability of at least one success.", "ETS 5165 STA, College Algebra 2e Ch. 9"),
    ("F146", "STA", "condition", "Mutually exclusive events of positive probability cannot be independent because their intersection has probability zero.", "ETS 5165 STA, Introductory Statistics 2e Ch. 3"),
    ("F147", "STA", "rule", "If each stage always offers a fixed number of choices, multiply the stage counts to count possible sequences.", "ETS 5165 STA, College Algebra 2e Ch. 9"),
    ("F148", "STA", "rule", "Ordering a selection of distinct objects without replacement uses a product of decreasing choice counts.", "ETS 5165 STA, College Algebra 2e Ch. 9"),
    ("F149", "STA", "rule", "Counting unordered selections of distinct objects divides the ordered selection count by the number of orderings per selection.", "ETS 5165 STA, College Algebra 2e Ch. 9"),
    ("F150", "STA", "condition", "Dividing favorable outcomes by all possible outcomes gives a probability when the outcomes are equally likely.", "ETS 5165 STA, College Algebra 2e Ch. 9"),
    ("F151", "STA", "condition", "A finite probability distribution assigns nonnegative probabilities that total one.", "ETS 5165 STA, Introductory Statistics 2e Ch. 4"),
    ("F152", "STA", "rule", "The expected value of a finite discrete variable sums each possible value times its probability.", "ETS 5165 STA, Introductory Statistics 2e Ch. 4"),
]

TOPICS = {
    "F001": "Number properties and operations",
    "F002": "Number properties and operations",
    "F003": "Number properties and operations",
    "F004": "Number properties and operations",
    "F005": "Exponents and radicals",
    "F006": "Exponents and radicals",
    "F007": "Exponents and radicals",
    "F008": "Exponents and radicals",
    "F009": "Exponents and radicals",
    "F010": "Quantities and scale",
    "F011": "Quantities and scale",
    "F012": "Quantities and scale",
    "F013": "Quantities and scale",
    "F014": "Complex arithmetic",
    "F015": "Complex arithmetic",
    "F016": "Complex arithmetic",
    "F017": "Equations and constraints",
    "F018": "Equations and constraints",
    "F019": "Equations and constraints",
    "F020": "Equations and constraints",
    "F021": "Equations and constraints",
    "F022": "Equations and constraints",
    "F023": "Rates and systems",
    "F024": "Rates and systems",
    "F025": "Rates and systems",
    "F026": "Rates and systems",
    "F027": "Rates and systems",
    "F028": "Rates and systems",
    "F029": "Quadratics and equivalent forms",
    "F030": "Quadratics and equivalent forms",
    "F031": "Quadratics and equivalent forms",
    "F032": "Quadratics and equivalent forms",
    "F033": "Quadratics and equivalent forms",
    "F034": "Quadratics and equivalent forms",
    "F035": "Polynomial reasoning",
    "F036": "Polynomial reasoning",
    "F037": "Polynomial reasoning",
    "F038": "Polynomial reasoning",
    "F039": "Polynomial reasoning",
    "F040": "Polynomial reasoning",
    "F041": "Rational expressions and restrictions",
    "F042": "Rational expressions and restrictions",
    "F043": "Rational expressions and restrictions",
    "F044": "Rational expressions and restrictions",
    "F045": "Rational expressions and restrictions",
    "F046": "Rational expressions and restrictions",
    "F047": "Relations and graphs",
    "F048": "Relations and graphs",
    "F049": "Relations and graphs",
    "F050": "Relations and graphs",
    "F051": "Relations and graphs",
    "F052": "Relations and graphs",
    "F053": "Composition and inverses",
    "F054": "Composition and inverses",
    "F055": "Composition and inverses",
    "F056": "Composition and inverses",
    "F057": "Composition and inverses",
    "F058": "Composition and inverses",
    "F059": "Patterns and growth",
    "F060": "Patterns and growth",
    "F061": "Patterns and growth",
    "F062": "Patterns and growth",
    "F063": "Patterns and growth",
    "F064": "Patterns and growth",
    "F065": "Logarithms and equations",
    "F066": "Logarithms and equations",
    "F067": "Logarithms and equations",
    "F068": "Logarithms and equations",
    "F069": "Logarithms and equations",
    "F070": "Logarithms and equations",
    "F071": "Circular and periodic functions",
    "F072": "Circular and periodic functions",
    "F073": "Circular and periodic functions",
    "F074": "Circular and periodic functions",
    "F075": "Circular and periodic functions",
    "F076": "Circular and periodic functions",
    "F077": "Limits and continuity",
    "F078": "Limits and continuity",
    "F079": "Limits and continuity",
    "F080": "Limits and continuity",
    "F081": "Derivatives and rates",
    "F082": "Derivatives and rates",
    "F083": "Derivatives and rates",
    "F084": "Derivatives and rates",
    "F085": "Derivatives and rates",
    "F086": "Reading derivative signs",
    "F087": "Reading derivative signs",
    "F088": "Reading derivative signs",
    "F089": "Accumulation and area",
    "F090": "Accumulation and area",
    "F091": "Accumulation and area",
    "F092": "Accumulation and area",
    "F093": "Angles and proof",
    "F094": "Angles and proof",
    "F095": "Angles and proof",
    "F096": "Angles and proof",
    "F097": "Angles and proof",
    "F098": "Angles and proof",
    "F099": "Similarity and transformations",
    "F100": "Similarity and transformations",
    "F101": "Similarity and transformations",
    "F102": "Similarity and transformations",
    "F103": "Similarity and transformations",
    "F104": "Similarity and transformations",
    "F105": "Triangle calculations",
    "F106": "Triangle calculations",
    "F107": "Triangle calculations",
    "F108": "Triangle calculations",
    "F109": "Triangle calculations",
    "F110": "Triangle calculations",
    "F111": "Lines and circles",
    "F112": "Lines and circles",
    "F113": "Lines and circles",
    "F114": "Lines and circles",
    "F115": "Lines and circles",
    "F116": "Lines and circles",
    "F118": "Area and volume",
    "F119": "Area and volume",
    "F120": "Area and volume",
    "F121": "Area and volume",
    "F122": "Area and volume",
    "F123": "Samples and studies",
    "F124": "Samples and studies",
    "F125": "Samples and studies",
    "F126": "Samples and studies",
    "F127": "Samples and studies",
    "F128": "Samples and studies",
    "F129": "Center and spread",
    "F130": "Center and spread",
    "F131": "Center and spread",
    "F132": "Center and spread",
    "F133": "Center and spread",
    "F134": "Center and spread",
    "F135": "Regression and normal models",
    "F136": "Regression and normal models",
    "F137": "Regression and normal models",
    "F138": "Regression and normal models",
    "F139": "Regression and normal models",
    "F140": "Regression and normal models",
    "F141": "Events and conditioning",
    "F142": "Events and conditioning",
    "F143": "Events and conditioning",
    "F144": "Events and conditioning",
    "F145": "Events and conditioning",
    "F146": "Events and conditioning",
    "F147": "Counting and expected value",
    "F148": "Counting and expected value",
    "F149": "Counting and expected value",
    "F150": "Counting and expected value",
    "F151": "Counting and expected value",
    "F152": "Counting and expected value"
}

EVIDENCE = {
    "F001": [
        {
            "url": "https://openstax.org/books/prealgebra-2e/pages/2-key-concepts",
            "edition": "OpenStax Prealgebra 2e",
            "locator": "Ch. 2, key concepts, passage 37-38",
            "quote": "Test each of the primes, in order, to see if it is a factor of the number. Step 2. Start with 2 and stop when the quotient is smaller than the divisor or when a prime factor is found."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.A Number and Quantity",
            "quote": "Solves problems involving number theory properties (e.g., prime, composite, prime factorization, even, odd, factors, multiples)"
        }
    ],
    "F002": [
        {
            "url": "https://openstax.org/books/prealgebra-2e/pages/2-key-concepts",
            "edition": "OpenStax Prealgebra 2e",
            "locator": "Ch. 2, key concepts, passage 59-63",
            "quote": "Find the LCM using the prime factors method. Step 1. Find the prime factorization of each number. Step 2. Write each number as a product of primes, matching primes vertically when possible. Step 3. Bring down the primes in each column. Step 4. Multiply the factors to get the LCM."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.A Number and Quantity",
            "quote": "Solves problems involving number theory properties (e.g., prime, composite, prime factorization, even, odd, factors, multiples)"
        }
    ],
    "F003": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/1-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 1, key concepts, passage 1",
            "quote": "1.1 Real Numbers: Algebra Essentials Rational numbers may be written as fractions or terminating or repeating decimals."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.A Number and Quantity",
            "quote": "Understands the structure of the real number system and how the basic operations on numbers in this system are performed"
        }
    ],
    "F004": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/1-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 1, key concepts, passage 22",
            "quote": "If a a and b b are nonnegative, the square root of the product ab ab is equal to the product of the square roots of a a and b b See Example 2 and Example 3."
        },
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/1-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 1, key concepts, passage 21",
            "quote": "1.3 Radicals and Rational Exponents The principal square root of a number a a is the nonnegative number that when multiplied by itself equals a."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.A Number and Quantity",
            "quote": "Identifies whether the sum or product of rational and/or irrational numbers must be rational, must be irrational, or can be rational or irrational (e.g., the sum of two rational numbers must be rational, the product of two irrational numbers can be rational or irrational)"
        }
    ],
    "F005": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/1-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 1, key concepts, passage 12-13",
            "quote": "Quotients of exponential expressions with the same base can be simplified by subtracting exponents. See Example 2. Powers of exponential expressions with the same base can be simplified by multiplying exponents."
        },
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/1-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 1, key concepts, passage 15",
            "quote": "An expression with a negative exponent is defined as a reciprocal."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.A Number and Quantity",
            "quote": "Uses the properties of exponents to rewrite expressions that have radicals or expressions that have rational exponents"
        }
    ],
    "F006": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/1-3-radicals-and-rational-exponents",
            "edition": "OpenStax College Algebra 2e",
            "locator": "1.3, radicals and rational exponents, passage 146-147",
            "quote": "We raise the base to a power and take an nth root. The numerator tells us the power and the denominator tells us the root."
        },
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/1-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 1, key concepts, passage 29",
            "quote": "Radicals can be rewritten as rational exponents and rational exponents can be rewritten as radicals."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.A Number and Quantity",
            "quote": "Performs operations involving rational exponents"
        }
    ],
    "F007": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/1-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 1, key concepts, passage 21-22",
            "quote": "1.3 Radicals and Rational Exponents The principal square root of a number a a is the nonnegative number that when multiplied by itself equals a. a. See Example 1. If a a and b b are nonnegative, the square root of the product ab ab is equal to the product of the square roots of a a and b b See Example 2 and Example 3."
        },
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/1-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 1, key concepts, passage 24",
            "quote": "We can add and subtract radical expressions if they have the same radicand and the same index."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.A Number and Quantity",
            "quote": "Uses the properties of exponents to rewrite expressions that have radicals or expressions that have rational exponents"
        }
    ],
    "F008": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/1-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 1, key concepts, passage 21",
            "quote": "1.3 Radicals and Rational Exponents The principal square root of a number a a is the nonnegative number that when multiplied by itself equals a."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.A Number and Quantity",
            "quote": "Uses the properties of exponents to rewrite expressions that have radicals or expressions that have rational exponents"
        }
    ],
    "F009": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/1-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 1, key concepts, passage 26",
            "quote": "To eliminate the square root radical from the denominator, multiply both the numerator and the denominator by the conjugate of the denominator."
        },
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/1-3-radicals-and-rational-exponents",
            "edition": "OpenStax College Algebra 2e",
            "locator": "1.3, radicals and rational exponents, passage 104",
            "quote": "If the denominator is a+b c , a+b c , then the conjugate is a−b c ."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.A Number and Quantity",
            "quote": "Uses the properties of exponents to rewrite expressions that have radicals or expressions that have rational exponents"
        }
    ],
    "F010": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/1-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 1, key concepts, passage 19",
            "quote": "Scientific notation uses powers of 10 to simplify very large or very small numbers."
        },
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/1-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 1, key concepts, passage 11-12",
            "quote": "1.2 Exponents and Scientific Notation Products of exponential expressions with the same base can be simplified by adding exponents. See Example 1. Quotients of exponential expressions with the same base can be simplified by subtracting exponents."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.A Number and Quantity",
            "quote": "Uses scientific notation to represent and compare numbers and to perform calculations"
        }
    ],
    "F011": [
        {
            "url": "https://openstax.org/books/prealgebra-2e/pages/6-key-concepts",
            "edition": "OpenStax Prealgebra 2e",
            "locator": "Ch. 6, key concepts, passage 22-23",
            "quote": "Find the amount of increase: increase=new amount−original amountincrease=new amount−original amount Step 2. Find the percent increase as a percent of the original amount."
        },
        {
            "url": "https://openstax.org/books/prealgebra-2e/pages/6-key-concepts",
            "edition": "OpenStax Prealgebra 2e",
            "locator": "Ch. 6, key concepts, passage 26-27",
            "quote": "decrease=original amount−new amountdecrease=original amount−new amount Step 2. Find the percent decrease as a percent of the original amount."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.A Number and Quantity",
            "quote": "Uses proportional relationships to solve ratio, constant rate, and percent problems"
        }
    ],
    "F012": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/2-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 2, key concepts, passage 26",
            "quote": "Distance problems, for example, are solved using the d=rt d=rt formula."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.A Number and Quantity",
            "quote": "Chooses and interprets units consistently in formulas"
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.A Number and Quantity",
            "quote": "Solves problems involving dimensional analysis (e.g., feet per second to miles per hour, feet per second to kilometers per hour)"
        }
    ],
    "F013": [
        {
            "url": "https://openstax.org/books/prealgebra-2e/pages/9-key-concepts",
            "edition": "OpenStax Prealgebra 2e",
            "locator": "Ch. 9, key concepts, passage 45",
            "quote": "Properties of Similar Triangles If two triangles are similar, then their corresponding angle measures are equal and their corresponding side lengths have the same ratio."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.A Number and Quantity",
            "quote": "Uses proportional relationships to solve ratio, constant rate, and percent problems"
        }
    ],
    "F014": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/2-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 2, key concepts, passage 28",
            "quote": "2.4 Complex Numbers The square root of any negative number can be written as a multiple of i."
        },
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/2-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 2, key concepts, passage 35",
            "quote": "The powers of i i are cyclic, repeating every fourth one."
        },
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/2-4-complex-numbers",
            "edition": "OpenStax College Algebra 2e",
            "locator": "2.4, complex numbers, passage 77",
            "quote": "The difference with complex numbers is that when we get a squared term, i 2 , i 2 , it equals −1."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.A Number and Quantity",
            "quote": "Performs operations with complex numbers, including conjugates"
        }
    ],
    "F015": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/2-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 2, key concepts, passage 33",
            "quote": "To multiply complex numbers, distribute just as with polynomials."
        },
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/2-4-complex-numbers",
            "edition": "OpenStax College Algebra 2e",
            "locator": "2.4, complex numbers, passage 77-78",
            "quote": "The difference with complex numbers is that when we get a squared term, i 2 , i 2 , it equals −1. −1. (a+bi)(c+di) = ac+adi+bci+bd i 2 = ac+adi+bci−bd i 2 =−1 = (ac−bd)+(ad+bc)i Group real terms and imaginary terms."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.A Number and Quantity",
            "quote": "Performs operations with complex numbers, including conjugates"
        }
    ],
    "F016": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/2-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 2, key concepts, passage 34",
            "quote": "To divide complex numbers, multiply both numerator and denominator by the complex conjugate of the denominator to eliminate the complex number from the denominator."
        },
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/2-4-complex-numbers",
            "edition": "OpenStax College Algebra 2e",
            "locator": "2.4, complex numbers, passage 91",
            "quote": "For example, the product of a+bi a+bi and a−bi a−bi is (a+bi)(a−bi) = a 2 −abi+abi− b 2 i 2 = a 2 + b 2 (a+bi)(a−bi) = a 2 −abi+abi− b 2 i 2 = a 2 + b 2 The result is a real number."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.A Number and Quantity",
            "quote": "Performs operations with complex numbers, including conjugates"
        }
    ],
    "F017": [
        {
            "url": "https://openstax.org/books/prealgebra-2e/pages/8-key-concepts",
            "edition": "OpenStax Prealgebra 2e",
            "locator": "Ch. 8, key concepts, passage 30-32",
            "quote": "Collect the variable terms to the variable side, using the Addition or Subtraction Property of Equality. Step 3. Collect the constants to the other side, using the Addition or Subtraction Property of Equality. Step 4. Make the coefficient of the variable 1, using the Multiplication or Division Property of Equality."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.B Algebra",
            "quote": "Rearranges formulas to solve for a specified variable"
        }
    ],
    "F018": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/2-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 2, key concepts, passage 60",
            "quote": "The same algebraic rules apply, except for one: multiplying or dividing by a negative number reverses the inequality."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.B Algebra",
            "quote": "Solves linear equations and inequalities in one variable, including equations with variable coefficients"
        }
    ],
    "F019": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/2-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 2, key concepts, passage 61",
            "quote": "Compound inequalities often have three parts and can be rewritten as two independent inequalities."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.B Algebra",
            "quote": "Solves linear equations and inequalities in one variable, including equations with variable coefficients"
        }
    ],
    "F020": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/2-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 2, key concepts, passage 52",
            "quote": "To solve absolute value equations, we need to write two equations, one for the positive value and one for the negative value."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.B Algebra",
            "quote": "Solves equations using a variety of methods (e.g., graphing, factoring, using the quadratic formula)"
        }
    ],
    "F021": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/2-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 2, key concepts, passage 51",
            "quote": "We can solve radical equations by isolating the radical and raising both sides of the equation to a power that matches the index."
        },
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/1-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 1, key concepts, passage 21",
            "quote": "1.3 Radicals and Rational Exponents The principal square root of a number a a is the nonnegative number that when multiplied by itself equals a."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.B Algebra",
            "quote": "Solves simple rational and radical equations in one variable, accounting for potential extraneous solutions"
        }
    ],
    "F022": [
        {
            "url": "https://openstax.org/books/prealgebra-2e/pages/8-key-concepts",
            "edition": "OpenStax Prealgebra 2e",
            "locator": "Ch. 8, key concepts, passage 36-39",
            "quote": "Use the Distributive Property to remove any parentheses. Combine like terms. Step 2. Collect all the variable terms to one side of the equation. Use the Addition or Subtraction Property of Equality."
        },
        {
            "url": "https://openstax.org/books/prealgebra-2e/pages/7-key-concepts",
            "edition": "OpenStax Prealgebra 2e",
            "locator": "Ch. 7, key concepts, passage 3",
            "quote": "7.3 Distributive Property Distributive Property: If a,b,ca,b,c are real numbers then a(b+c)=ab+aca(b+c)=ab+ac (b+c)a=ba+ca(b+c)a=ba+ca a(b-c)=ab-aca(b-c)=ab-ac"
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.B Algebra",
            "quote": "Justifies each step in solving an equation or inequality"
        }
    ],
    "F023": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/4-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 4, key concepts, passage 5-6",
            "quote": "Slope is a rate of change. The slope of a linear function can be calculated by dividing the difference between y-values by the difference in corresponding x-values of any two points on the line."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.B Algebra",
            "quote": "Calculates the slope of a line presented as a table of values, algebraically, or graphically, and interprets it in a modeling context"
        }
    ],
    "F024": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/4-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 4, key concepts, passage 22",
            "quote": "When modeling and solving a problem, identify the variables and look for key values, including the slope and y-intercept."
        },
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/4-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 4, key concepts, passage 25",
            "quote": "Linear models may be built by identifying or calculating the slope and using the y-intercept."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.B Algebra",
            "quote": "Calculates the intercepts of a line and interprets them in a modeling context"
        }
    ],
    "F025": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/7-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 7, key concepts, passage 7",
            "quote": "In this method, we solve for one variable in one equation and substitute the result into the second equation."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.B Algebra",
            "quote": "Solves a system consisting of two linear equations in two variables algebraically and graphically"
        }
    ],
    "F026": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/7-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 7, key concepts, passage 8-9",
            "quote": "A third method of solving a system of linear equations is by addition, in which we can eliminate a variable by adding opposite coefficients of corresponding variables. See Example 4. It is often necessary to multiply one or both equations by a constant to facilitate elimination of a variable when adding the two equations together."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.B Algebra",
            "quote": "Solves a system consisting of two linear equations in two variables algebraically and graphically"
        }
    ],
    "F027": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/7-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 7, key concepts, passage 10-11",
            "quote": "Either method of solving a system of equations results in a false statement for inconsistent systems because they are made up of parallel lines that never intersect. See Example 8. The solution to a system of dependent equations will always be true because both equations describe the same line."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.B Algebra",
            "quote": "Solves a system consisting of two linear equations in two variables algebraically and graphically"
        }
    ],
    "F028": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/7-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 7, key concepts, passage 7",
            "quote": "In this method, we solve for one variable in one equation and substitute the result into the second equation."
        },
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/2-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 2, key concepts, passage 36-37",
            "quote": "2.5 Quadratic Equations Many quadratic equations can be solved by factoring when the equation has a leading coefficient of 1 or if the equation is a difference of squares. The zero-product property is then used to find solutions."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.B Algebra",
            "quote": "Solves a system consisting of a linear equation and a quadratic equation in two variables algebraically and graphically"
        }
    ],
    "F029": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/1-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 1, key concepts, passage 40",
            "quote": "1.5 Factoring Polynomials The greatest common factor, or GCF, can be factored out of a polynomial."
        },
        {
            "url": "https://openstax.org/books/prealgebra-2e/pages/7-key-concepts",
            "edition": "OpenStax Prealgebra 2e",
            "locator": "Ch. 7, key concepts, passage 3",
            "quote": "7.3 Distributive Property Distributive Property: If a,b,ca,b,c are real numbers then a(b+c)=ab+aca(b+c)=ab+ac (b+c)a=ba+ca(b+c)a=ba+ca a(b-c)=ab-aca(b-c)=ab-ac"
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.B Algebra",
            "quote": "Understands how to write algebraic expressions in equivalent forms"
        }
    ],
    "F030": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/1-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 1, key concepts, passage 42",
            "quote": "Trinomials with leading coefficient 1 can be factored by finding numbers that have a product of the third term and a sum of the second term."
        },
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/2-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 2, key concepts, passage 37",
            "quote": "The zero-product property is then used to find solutions."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.B Algebra",
            "quote": "Uses factorization to identify zeros of polynomials"
        }
    ],
    "F031": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/2-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 2, key concepts, passage 39-42",
            "quote": "Another method for solving quadratics is the square root property. The variable is squared. We isolate the squared term and take the square root of both sides of the equation. The solution will yield a positive and negative solution."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.B Algebra",
            "quote": "Solves equations using a variety of methods (e.g., graphing, factoring, using the quadratic formula)"
        }
    ],
    "F032": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/2-5-quadratic-equations",
            "edition": "OpenStax College Algebra 2e",
            "locator": "2.5, quadratic equations, passage 133",
            "quote": "Then, find 1 2 1 2 of the middle term, and add ( 1 2 b a ) 2 = b 2 4 a 2 ( 1 2 b a ) 2 = b 2 4 a 2 to both sides of the equal sign"
        },
        {
            "url": "https://openstax.org/books/prealgebra-2e/pages/7-key-concepts",
            "edition": "OpenStax Prealgebra 2e",
            "locator": "Ch. 7, key concepts, passage 3",
            "quote": "7.3 Distributive Property Distributive Property: If a,b,ca,b,c are real numbers then a(b+c)=ab+aca(b+c)=ab+ac (b+c)a=ba+ca(b+c)a=ba+ca a(b-c)=ab-aca(b-c)=ab-ac"
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.B Algebra",
            "quote": "Uses the method of completing the square to transform any quadratic equation in x into the equivalent form ( x − p)2 = q"
        }
    ],
    "F033": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/2-5-quadratic-equations",
            "edition": "OpenStax College Algebra 2e",
            "locator": "2.5, quadratic equations, passage 151",
            "quote": "Value of Discriminant Results b 2 −4ac=0 b 2 −4ac=0 One rational solution (double solution) b 2 −4ac>0, b 2 −4ac>0, perfect square Two rational solutions b 2 −4ac>0, b 2 −4ac>0, not a perfect square Two irrational solutions b 2 −4ac<0 b 2 −4ac<0 Two complex solutions"
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.B Algebra",
            "quote": "Uses different methods (e.g., discriminant analysis, graphical analysis) to determine the nature of the solutions of a quadratic equation"
        }
    ],
    "F034": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/2-5-quadratic-equations",
            "edition": "OpenStax College Algebra 2e",
            "locator": "2.5, quadratic equations, passage 135",
            "quote": "Thus, x= −b± b 2 −4ac 2a x= −b± b 2 −4ac 2a The Quadratic Formula Written in standard form, a x 2 +bx+c=0, a x 2 +bx+c=0, any quadratic equation can be solved using the quadratic formula: x= −b± b 2 −4ac 2a x= −b± b 2 −4ac 2a where a, b, and c are real numbers and a≠0."
        },
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/2-5-quadratic-equations",
            "edition": "OpenStax College Algebra 2e",
            "locator": "2.5, quadratic equations, passage 151",
            "quote": "Value of Discriminant Results b 2 −4ac=0 b 2 −4ac=0 One rational solution (double solution) b 2 −4ac>0, b 2 −4ac>0, perfect square Two rational solutions b 2 −4ac>0, b 2 −4ac>0, not a perfect square Two irrational solutions b 2 −4ac<0 b 2 −4ac<0 Two complex solutions"
        },
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/2-4-complex-numbers",
            "edition": "OpenStax College Algebra 2e",
            "locator": "2.4, complex numbers, passage 77",
            "quote": "The difference with complex numbers is that when we get a squared term, i 2 , i 2 , it equals −1."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.B Algebra",
            "quote": "Solves quadratic equations with real coefficients that have complex solutions"
        }
    ],
    "F035": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/5-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 5, key concepts, passage 41-42",
            "quote": "5.5 Zeros of Polynomial Functions To find f(k), f(k), determine the remainder of the polynomial f(x) f(x) when it is divided by x−k. x−k. This is known as the Remainder Theorem."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.B Algebra",
            "quote": "Applies the remainder theorem to find factors of polynomials"
        }
    ],
    "F036": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/5-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 5, key concepts, passage 43",
            "quote": "According to the Factor Theorem, k k is a zero of f(x) f(x) if and only if (x−k) (x−k) is a factor of f(x)."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.B Algebra",
            "quote": "Applies the remainder theorem to find factors of polynomials"
        }
    ],
    "F037": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/5-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 5, key concepts, passage 44",
            "quote": "According to the Rational Zero Theorem, each rational zero of a polynomial function with integer coefficients will be equal to a factor of the constant term divided by a factor of the leading coefficient."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.B Algebra",
            "quote": "Uses a variety of techniques to find and analyze the zero or zeros (real and complex) of polynomial functions"
        }
    ],
    "F038": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/5-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 5, key concepts, passage 28-30",
            "quote": "The multiplicity of a zero determines how the graph behaves at the x- x- intercepts. See Example 6. The graph of a polynomial will cross the horizontal axis at a zero with odd multiplicity. The graph of a polynomial will touch the horizontal axis at a zero with even multiplicity."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.B Algebra",
            "quote": "Uses zeros and factorization of a polynomial to sketch a graph of the polynomial and uses the graph to determine the zeros and the factorization of the polynomial"
        }
    ],
    "F039": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/5-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 5, key concepts, passage 49-50",
            "quote": "Allowing for multiplicities, a polynomial function will have the same number of factors as its degree. Each factor will be in the form (x−c), (x−c), where c c is a complex number."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.B Algebra",
            "quote": "Uses a variety of techniques to find and analyze the zero or zeros (real and complex) of polynomial functions"
        }
    ],
    "F040": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/5-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 5, key concepts, passage 38",
            "quote": "The Division Algorithm tells us that a polynomial dividend can be written as the product of the divisor and the quotient added to the remainder."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.B Algebra",
            "quote": "Understands how to write algebraic expressions in equivalent forms"
        }
    ],
    "F041": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/1-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 1, key concepts, passage 47",
            "quote": "1.6 Rational Expressions Rational expressions can be simplified by cancelling common factors in the numerator and denominator."
        },
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/5-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 5, key concepts, passage 59",
            "quote": "The domain of a rational function includes all real numbers except those that cause the denominator to equal zero."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.B Algebra",
            "quote": "Understands how to rewrite rational expressions"
        }
    ],
    "F042": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/1-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 1, key concepts, passage 48",
            "quote": "We can multiply rational expressions by multiplying the numerators and multiplying the denominators."
        },
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/1-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 1, key concepts, passage 47",
            "quote": "1.6 Rational Expressions Rational expressions can be simplified by cancelling common factors in the numerator and denominator."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.B Algebra",
            "quote": "Adds, subtracts, multiplies, and divides rational expressions"
        }
    ],
    "F043": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/1-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 1, key concepts, passage 49",
            "quote": "To divide rational expressions, multiply by the reciprocal of the second expression."
        },
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/5-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 5, key concepts, passage 59",
            "quote": "The domain of a rational function includes all real numbers except those that cause the denominator to equal zero."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.B Algebra",
            "quote": "Adds, subtracts, multiplies, and divides rational expressions"
        }
    ],
    "F044": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/1-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 1, key concepts, passage 50",
            "quote": "Adding or subtracting rational expressions requires finding a common denominator."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.B Algebra",
            "quote": "Adds, subtracts, multiplies, and divides rational expressions"
        }
    ],
    "F045": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/2-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 2, key concepts, passage 11-12",
            "quote": "We use the LCD to clear the fractions from an equation. See Example 3 and Example 4. All solutions to a rational equation should be verified within the original equation to avoid an undefined term, or zero in the denominator."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.B Algebra",
            "quote": "Solves simple rational and radical equations in one variable, accounting for potential extraneous solutions"
        }
    ],
    "F046": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/5-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 5, key concepts, passage 59",
            "quote": "The domain of a rational function includes all real numbers except those that cause the denominator to equal zero."
        },
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/5-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 5, key concepts, passage 61",
            "quote": "A removable discontinuity might occur in the graph of a rational function if an input causes both numerator and denominator to be zero."
        },
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/1-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 1, key concepts, passage 47",
            "quote": "1.6 Rational Expressions Rational expressions can be simplified by cancelling common factors in the numerator and denominator."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, I.B Algebra",
            "quote": "Understands how to rewrite rational expressions"
        }
    ],
    "F047": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/3-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 3, key concepts, passage 2",
            "quote": "A function is a specific type of relation in which each domain value, or input, leads to exactly one range value, or output."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.A Functions",
            "quote": "Determines whether a relation is a function"
        }
    ],
    "F048": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/3-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 3, key concepts, passage 20-21",
            "quote": "A piecewise function is described by more than one formula. See Example 11 and Example 12. A piecewise function can be graphed using each algebraic formula on its assigned subdomain."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.A Functions",
            "quote": "Evaluates functions and interprets statements that use function notation in terms of a context"
        }
    ],
    "F049": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/3-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 3, key concepts, passage 57-59",
            "quote": "Even functions are symmetric about the y- y- axis, whereas odd functions are symmetric about the origin. Even functions satisfy the condition f(x)=f(−x). f(x)=f(−x). Odd functions satisfy the condition f(x)=−f(−x)."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.A Functions",
            "quote": "Determines whether a function is odd, even, or neither and whether the graph of the function has any symmetries"
        }
    ],
    "F050": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/3-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 3, key concepts, passage 45-46",
            "quote": "3.5 Transformation of Functions A function can be shifted vertically by adding a constant to the output. See Example 1 and Example 2. A function can be shifted horizontally by adding a constant to the input."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.A Functions",
            "quote": "Describes how the graph of g ( x ) is related to the graph of f ( x )"
        }
    ],
    "F051": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/5-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 5, key concepts, passage 8",
            "quote": "Standard or vertex form is useful to easily identify the vertex of a parabola."
        },
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/5-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 5, key concepts, passage 11",
            "quote": "The domain of a quadratic function is all real numbers."
        },
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/5-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 5, key concepts, passage 13-14",
            "quote": "A quadratic function’s minimum or maximum value is given by the y- y- value of the vertex. The minimum or maximum value of a quadratic function can be used to determine the range of the function and to solve many kinds of real-world problems, including problems involving area and revenue."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.A Functions",
            "quote": "Determines the domain and range of a function from a function rule"
        }
    ],
    "F052": [
        {
            "url": "https://openstax.org/books/calculus-volume-1/pages/3-4-derivatives-as-rates-of-change",
            "edition": "OpenStax Calculus Volume 1",
            "locator": "3.4, derivatives as rates of change, passage 11",
            "quote": "The average rate of change of the function ff over that same interval is the ratio of the amount of change over that interval to the corresponding change in the xx values."
        },
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/3-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 3, key concepts, passage 23",
            "quote": "The average rate of change is determined using only the beginning and ending data."
        },
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/4-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 4, key concepts, passage 6",
            "quote": "The slope of a linear function can be calculated by dividing the difference between y-values by the difference in corresponding x-values of any two points on the line."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.A Functions",
            "quote": "Compares properties of two functions each represented in a different way (e.g., as a table of values, algebraically, graphically, or by verbal descriptions)"
        }
    ],
    "F053": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/3-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 3, key concepts, passage 35-37",
            "quote": "When functions are composed, the output of the first (inner) function becomes the input of the second (outer) function. The function produced by composing two functions is a composite function. See Example 2 and Example 3. The order of function composition must be considered when interpreting the meaning of composite functions."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.A Functions",
            "quote": "Composes functions presented as tables of values, algebraically, or graphically"
        }
    ],
    "F054": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/3-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 3, key concepts, passage 42",
            "quote": "The domain of a composite function consists of those inputs in the domain of the inner function that correspond to outputs of the inner function that are in the domain of the outer function."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.A Functions",
            "quote": "Analyzes the domain of functions resulting from composition"
        }
    ],
    "F055": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/3-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 3, key concepts, passage 74-75",
            "quote": "For a function to have an inverse, it must be one-to-one (pass the horizontal line test). A function that is not one-to-one over its entire domain may be one-to-one on part of its domain."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.A Functions",
            "quote": "Given a noninvertible function, determines the largest possible domain of the function that produces an invertible function"
        }
    ],
    "F056": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/3-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 3, key concepts, passage 76",
            "quote": "For a tabular function, exchange the input and output rows to obtain the inverse."
        },
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/3-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 3, key concepts, passage 80",
            "quote": "The graph of an inverse function is the reflection of the graph of the original function across the line y=x."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.A Functions",
            "quote": "Given that a function f has an inverse, finds values of the inverse function from a graph or a table of f"
        }
    ],
    "F057": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/3-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 3, key concepts, passage 78",
            "quote": "To find the inverse of a formula, solve the equation y=f(x) y=f(x) for x x as a function of y."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.A Functions",
            "quote": "Given a relation, finds its inverse and determines if its inverse is a function and writes an expression for the inverse function"
        }
    ],
    "F058": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/3-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 3, key concepts, passage 71",
            "quote": "3.7 Inverse Functions If g(x) g(x) is the inverse of f(x), f(x), then g(f(x))=f(g(x))=x."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.A Functions",
            "quote": "Uses composition to express the relationship between a function and its inverse"
        }
    ],
    "F059": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/9-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 9, key concepts, passage 12-13",
            "quote": "The terms of an arithmetic sequence can be found by beginning with the initial term and adding the common difference repeatedly. See Example 2 and Example 3. A recursive formula for an arithmetic sequence with common difference d d is given by a n = a n−1 +d,n≥2."
        },
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/9-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 9, key concepts, passage 16",
            "quote": "An explicit formula for an arithmetic sequence with common difference d d is given by a n = a 1 +d(n−1)."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.A Functions",
            "quote": "Translates between recursive and explicit forms of arithmetic and geometric sequences"
        }
    ],
    "F060": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/9-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 9, key concepts, passage 22-23",
            "quote": "The common ratio can be found by dividing any term in the sequence by the previous term. See Example 1. The terms of a geometric sequence can be found by beginning with the first term and multiplying by the common ratio repeatedly."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.A Functions",
            "quote": "Writes arithmetic and geometric sequences both recursively and with an explicit formula and uses them to model situations"
        }
    ],
    "F061": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/9-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 9, key concepts, passage 20",
            "quote": "9.3 Geometric Sequences A geometric sequence is a sequence in which the ratio between any two consecutive terms is a constant."
        },
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/9-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 9, key concepts, passage 23",
            "quote": "The terms of a geometric sequence can be found by beginning with the first term and multiplying by the common ratio repeatedly."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.A Functions",
            "quote": "Writes arithmetic and geometric sequences both recursively and with an explicit formula and uses them to model situations"
        }
    ],
    "F062": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/6-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 6, key concepts, passage 3-4",
            "quote": "An exponential model can be found when the growth rate and initial value are known. See Example 4. An exponential model can be found when the two data points from the model are known."
        },
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/6-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 6, key concepts, passage 73-74",
            "quote": "6.7 Exponential and Logarithmic Models The basic exponential function is f(x)=a b x . f(x)=a b x . If b>1, b>1, we have exponential growth; if 0<b<1, 0<b<1, we have exponential decay."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.A Functions",
            "quote": "Understands that linear functions grow by equal differences over equal intervals and that exponential functions grow by equal factors over equal intervals"
        }
    ],
    "F063": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/6-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 6, key concepts, passage 73-74",
            "quote": "6.7 Exponential and Logarithmic Models The basic exponential function is f(x)=a b x . f(x)=a b x . If b>1, b>1, we have exponential growth; if 0<b<1, 0<b<1, we have exponential decay."
        },
        {
            "url": "https://openstax.org/books/prealgebra-2e/pages/6-key-concepts",
            "edition": "OpenStax Prealgebra 2e",
            "locator": "Ch. 6, key concepts, passage 27",
            "quote": "Find the percent decrease as a percent of the original amount."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.A Functions",
            "quote": "Interprets the behavior of exponential functions (e.g., growth, decay)"
        }
    ],
    "F064": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/6-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 6, key concepts, passage 81",
            "quote": "Given a substance’s doubling time or half-time, we can find a function that represents its exponential growth or decay."
        },
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/6-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 6, key concepts, passage 73",
            "quote": "6.7 Exponential and Logarithmic Models The basic exponential function is f(x)=a b x ."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.A Functions",
            "quote": "Constructs linear and exponential functions, including arithmetic and geometric sequences, given a graph, table of values, a set of ordered pairs, or a description of a relationship"
        }
    ],
    "F065": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/6-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 6, key concepts, passage 28-29",
            "quote": "6.3 Logarithmic Functions The inverse of an exponential function is a logarithmic function, and the inverse of a logarithmic function is an exponential function. Logarithmic equations can be written in an equivalent exponential form, using the definition of a logarithm."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.A Functions",
            "quote": "Uses the inverse relationship between exponential and logarithmic functions to solve problems"
        }
    ],
    "F066": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/6-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 6, key concepts, passage 53",
            "quote": "6.5 Logarithmic Properties We can use the product rule of logarithms to rewrite the log of a product as a sum of logarithms."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.A Functions",
            "quote": "Applies the properties of logarithms to solve problems"
        }
    ],
    "F067": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/6-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 6, key concepts, passage 54",
            "quote": "We can use the quotient rule of logarithms to rewrite the log of a quotient as a difference of logarithms."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.A Functions",
            "quote": "Applies the properties of logarithms to solve problems"
        }
    ],
    "F068": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/6-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 6, key concepts, passage 55",
            "quote": "We can use the power rule for logarithms to rewrite the log of a power as the product of the exponent and the log of its base."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.A Functions",
            "quote": "Applies the properties of logarithms to solve problems"
        }
    ],
    "F069": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/6-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 6, key concepts, passage 29-30",
            "quote": "Logarithmic equations can be written in an equivalent exponential form, using the definition of a logarithm. See Example 1. Exponential equations can be written in their equivalent logarithmic form using the definition of a logarithm See Example 2."
        },
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/6-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 6, key concepts, passage 55",
            "quote": "We can use the power rule for logarithms to rewrite the log of a power as the product of the exponent and the log of its base."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.A Functions",
            "quote": "Expresses the solution to an exponential equation with base b as a logarithm"
        }
    ],
    "F070": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/6-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 6, key concepts, passage 61-63",
            "quote": "6.6 Exponential and Logarithmic Equations We can solve many exponential equations by using the rules of exponents to rewrite each side as a power with the same base. Then we use the fact that exponential functions are one-to-one to set the exponents equal to one another and solve for the unknown. When we are given an exponential equation where the bases are explicitly shown as being equal, set the exponents equal to one another and solve for the unknown."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.A Functions",
            "quote": "Solves trigonometric, logarithmic, and exponential equations B."
        }
    ],
    "F071": [
        {
            "url": "https://openstax.org/books/precalculus-2e/pages/5-key-concepts",
            "edition": "OpenStax Precalculus 2e",
            "locator": "Ch. 5, key concepts, passage 7",
            "quote": "To convert between degrees and radians, use the proportion θ 180 = θ R π ."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.A Functions",
            "quote": "Converts between degree measure and radian measure"
        }
    ],
    "F072": [
        {
            "url": "https://openstax.org/books/precalculus-2e/pages/5-key-concepts",
            "edition": "OpenStax Precalculus 2e",
            "locator": "Ch. 5, key concepts, passage 18",
            "quote": "Using the unit circle, the sine of an angle t t equals the y-value of the endpoint on the unit circle of an arc of length t t whereas the cosine of an angle t t equals the x-value of the endpoint."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.A Functions",
            "quote": "Understands the relationship between points on the unit circle and the values of trigonometric functions for any given angle measure"
        }
    ],
    "F073": [
        {
            "url": "https://openstax.org/books/precalculus-2e/pages/5-key-concepts",
            "edition": "OpenStax Precalculus 2e",
            "locator": "Ch. 5, key concepts, passage 18",
            "quote": "Using the unit circle, the sine of an angle t t equals the y-value of the endpoint on the unit circle of an arc of length t t whereas the cosine of an angle t t equals the x-value of the endpoint."
        },
        {
            "url": "https://openstax.org/books/precalculus-2e/pages/5-key-concepts",
            "edition": "OpenStax Precalculus 2e",
            "locator": "Ch. 5, key concepts, passage 25-26",
            "quote": "The sine and cosine of an angle have the same absolute value as the sine and cosine of its reference angle. The signs of the sine and cosine are determined from the x- and y-values in the quadrant of the original angle."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.A Functions",
            "quote": "Identifies the reference angle for a given angle and the relationship between the trigonometric values of an angle and its reference angle"
        }
    ],
    "F074": [
        {
            "url": "https://openstax.org/books/precalculus-2e/pages/5-key-concepts",
            "edition": "OpenStax Precalculus 2e",
            "locator": "Ch. 5, key concepts, passage 30",
            "quote": "5.3 The Other Trigonometric Functions The tangent of an angle is the ratio of the y-value to the x-value of the corresponding point on the unit circle."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.A Functions",
            "quote": "Finds the values of trigonometric functions of any angle"
        }
    ],
    "F075": [
        {
            "url": "https://openstax.org/books/precalculus-2e/pages/6-key-concepts",
            "edition": "OpenStax Precalculus 2e",
            "locator": "Ch. 6, key concepts, passage 3",
            "quote": "The basic sine and cosine functions have a period of 2π."
        },
        {
            "url": "https://openstax.org/books/precalculus-2e/pages/6-key-concepts",
            "edition": "OpenStax Precalculus 2e",
            "locator": "Ch. 6, key concepts, passage 7",
            "quote": "In the general formula for a sinusoidal function, the period is P= 2π | B | ."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.A Functions",
            "quote": "Chooses trigonometric functions to model periodic phenomena with specified amplitude, frequency, and midline"
        }
    ],
    "F076": [
        {
            "url": "https://openstax.org/books/precalculus-2e/pages/6-key-concepts",
            "edition": "OpenStax Precalculus 2e",
            "locator": "Ch. 6, key concepts, passage 8",
            "quote": "In the general formula for a sinusoidal function, | A | | A | represents amplitude."
        },
        {
            "url": "https://openstax.org/books/precalculus-2e/pages/6-key-concepts",
            "edition": "OpenStax Precalculus 2e",
            "locator": "Ch. 6, key concepts, passage 11",
            "quote": "The value D D in the general formula for a sinusoidal function indicates the vertical shift from the midline."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.A Functions",
            "quote": "Chooses trigonometric functions to model periodic phenomena with specified amplitude, frequency, and midline"
        }
    ],
    "F077": [
        {
            "url": "https://openstax.org/books/calculus-volume-1/pages/2-key-concepts",
            "edition": "OpenStax Calculus Volume 1",
            "locator": "Ch. 2, key concepts, passage 10-11",
            "quote": "If the limit of a function at a point does not exist, it is still possible that the limits from the left and right at that point may exist. If the limits of a function from the left and right exist and are equal, then the limit of the function is that common value."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.B Calculus",
            "quote": "Determines one-sided limits to a fixed value, from both left and right, interprets the limit graphically, and uses it to determine if the limit to the value exists"
        }
    ],
    "F078": [
        {
            "url": "https://openstax.org/books/calculus-volume-1/pages/2-key-concepts",
            "edition": "OpenStax Calculus Volume 1",
            "locator": "Ch. 2, key concepts, passage 15",
            "quote": "You can evaluate the limit of a function by factoring and canceling, by multiplying by a conjugate, or by simplifying a complex fraction."
        },
        {
            "url": "https://openstax.org/books/calculus-volume-1/pages/2-key-concepts",
            "edition": "OpenStax Calculus Volume 1",
            "locator": "Ch. 2, key concepts, passage 14",
            "quote": "For polynomials and rational functions, limx→af(x)=f(a).limx→af(x)=f(a)."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.B Calculus",
            "quote": "Solves limit problems using properties of limits, where all limits of the individual functions exist at the value that x is approaching"
        }
    ],
    "F079": [
        {
            "url": "https://openstax.org/books/calculus-volume-1/pages/2-key-concepts",
            "edition": "OpenStax Calculus Volume 1",
            "locator": "Ch. 2, key concepts, passage 17",
            "quote": "2.4 Continuity For a function to be continuous at a point, it must be defined at that point, its limit must exist at the point, and the value of the function at that point must equal the value of the limit at that point."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.B Calculus",
            "quote": "Understands the meaning of a limit of a function and how to calculate limits of functions and conditions when the limit does not exist"
        }
    ],
    "F080": [
        {
            "url": "https://openstax.org/books/calculus-volume-1/pages/3-key-concepts",
            "edition": "OpenStax Calculus Volume 1",
            "locator": "Ch. 3, key concepts, passage 14-15",
            "quote": "If a function is differentiable at a point, then it is continuous at that point. A function is not differentiable at a point if it is not continuous at the point, if it has a vertical tangent line at the point, or if the graph has a sharp corner or cusp."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.B Calculus",
            "quote": "Gives examples of functions that are continuous at x = a but not differentiable at x = a and explains why"
        }
    ],
    "F081": [
        {
            "url": "https://openstax.org/books/calculus-volume-1/pages/3-key-concepts",
            "edition": "OpenStax Calculus Volume 1",
            "locator": "Ch. 3, key concepts, passage 1",
            "quote": "3.1 Defining the Derivative The slope of the tangent line to a curve measures the instantaneous rate of change of a curve."
        },
        {
            "url": "https://openstax.org/books/calculus-volume-1/pages/3-key-equations",
            "edition": "OpenStax Calculus Volume 1",
            "locator": "Ch. 3, key equations, passage 1",
            "quote": "Slope of tangent line mtan=limx→af(x)−f(a)x−amtan=limx→af(x)−f(a)x−a mtan=limh→0f(a+h)−f(a)hmtan=limh→0f(a+h)−f(a)h Derivative of f(x)f(x) at aa f′(a)=limx→af(x)−f(a)x−af′(a)=limx→af(x)−f(a)x−a f′(a)=limh→0f(a+h)−f(a)hf′(a)=limh→0f(a+h)−f(a)h"
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.B Calculus",
            "quote": "Understands the derivative of a function as a limit, as the slope of a line tangent to a curve, and as a rate of change"
        }
    ],
    "F082": [
        {
            "url": "https://openstax.org/books/calculus-volume-1/pages/3-key-concepts",
            "edition": "OpenStax Calculus Volume 1",
            "locator": "Ch. 3, key concepts, passage 17-20",
            "quote": "3.3 Differentiation Rules The derivative of a constant function is zero. The derivative of a power function is a function in which the power on xx becomes the coefficient of the term and the power on xx in the derivative decreases by 1. The derivative of a constant c multiplied by a function f is the same as the constant multiplied by the derivative. The derivative of the sum of a function f and a function g is the same as the sum of the derivative of f and the derivative of g."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.B Calculus",
            "quote": "Uses standard differentiation techniques"
        }
    ],
    "F083": [
        {
            "url": "https://openstax.org/books/calculus-volume-1/pages/3-key-concepts",
            "edition": "OpenStax Calculus Volume 1",
            "locator": "Ch. 3, key concepts, passage 22",
            "quote": "The derivative of a product of two functions is the derivative of the first function times the second function plus the derivative of the second function times the first function."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.B Calculus",
            "quote": "Uses standard differentiation techniques"
        }
    ],
    "F084": [
        {
            "url": "https://openstax.org/books/calculus-volume-1/pages/3-key-concepts",
            "edition": "OpenStax Calculus Volume 1",
            "locator": "Ch. 3, key concepts, passage 34",
            "quote": "3.6 The Chain Rule The chain rule allows us to differentiate compositions of two or more functions."
        },
        {
            "url": "https://openstax.org/books/calculus-volume-1/pages/3-key-concepts",
            "edition": "OpenStax Calculus Volume 1",
            "locator": "Ch. 3, key concepts, passage 38",
            "quote": "The chain rule combines with the power rule to form a new rule: Ifh(x)=(g(x))n,thenh′(x)=n(g(x))n−1g′(x).Ifh(x)=(g(x))n,thenh′(x)=n(g(x))n−1g′(x)."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.B Calculus",
            "quote": "Uses standard differentiation techniques"
        }
    ],
    "F085": [
        {
            "url": "https://openstax.org/books/calculus-volume-1/pages/3-key-equations",
            "edition": "OpenStax Calculus Volume 1",
            "locator": "Ch. 3, key equations, passage 1",
            "quote": "Instantaneous velocity v(a)=s′(a)=limt→as(t)−s(a)t−av(a)=s′(a)=limt→as(t)−s(a)t−a"
        },
        {
            "url": "https://openstax.org/books/calculus-volume-1/pages/3-4-derivatives-as-rates-of-change",
            "edition": "OpenStax Calculus Volume 1",
            "locator": "3.4, derivatives as rates of change, passage 30",
            "quote": "If we take the derivative of the velocity, we can find the acceleration, or the rate of change of velocity."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.B Calculus",
            "quote": "Uses the relationship between the position, velocity, and acceleration functions to solve problems"
        }
    ],
    "F086": [
        {
            "url": "https://openstax.org/books/calculus-volume-1/pages/4-key-concepts",
            "edition": "OpenStax Calculus Volume 1",
            "locator": "Ch. 4, key concepts, passage 24-25",
            "quote": "If f′(x)>0f′(x)>0 over an interval I,I, then ff is increasing over I.I. If f′(x)<0f′(x)<0 over I,I, then ff is decreasing over I.I."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.B Calculus",
            "quote": "Understands how to analyze the behavior of a function (e.g., extrema, concavity, symmetry) and understands how to use integration to compute area"
        }
    ],
    "F087": [
        {
            "url": "https://openstax.org/books/calculus-volume-1/pages/4-key-concepts",
            "edition": "OpenStax Calculus Volume 1",
            "locator": "Ch. 4, key concepts, passage 26-27",
            "quote": "4.5 Derivatives and the Shape of a Graph If cc is a critical point of ff and f′(x)>0f′(x)>0 for x<cx<c and f′(x)<0f′(x)<0 for x>c,x>c, then ff has a local maximum at c.c. If cc is a critical point of ff and f′(x)<0f′(x)<0 for x<cx<c and f′(x)>0f′(x)>0 for x>c,x>c, then ff has a local minimum at c.c."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.B Calculus",
            "quote": "Uses the first and second derivatives to analyze the graph of a function"
        }
    ],
    "F088": [
        {
            "url": "https://openstax.org/books/calculus-volume-1/pages/4-key-concepts",
            "edition": "OpenStax Calculus Volume 1",
            "locator": "Ch. 4, key concepts, passage 28-29",
            "quote": "If f″(x)>0f″(x)>0 over an interval I,I, then ff is concave up over I.I. If f″(x)<0f″(x)<0 over an interval I,I, then ff is concave down over I.I."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.B Calculus",
            "quote": "Uses the first and second derivatives to analyze the graph of a function"
        }
    ],
    "F089": [
        {
            "url": "https://openstax.org/books/calculus-volume-1/pages/5-key-concepts",
            "edition": "OpenStax Calculus Volume 1",
            "locator": "Ch. 5, key concepts, passage 7-8",
            "quote": "5.2 The Definite Integral The definite integral can be used to calculate net signed area, which is the area above the x-axis less the area below the x-axis. Net signed area can be positive, negative, or zero."
        },
        {
            "url": "https://openstax.org/books/calculus-volume-1/pages/5-key-concepts",
            "edition": "OpenStax Calculus Volume 1",
            "locator": "Ch. 5, key concepts, passage 13",
            "quote": "The area under the curve of many functions can be calculated using geometric formulas."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.B Calculus",
            "quote": "Uses integration techniques to compute area"
        }
    ],
    "F090": [
        {
            "url": "https://openstax.org/books/calculus-volume-1/pages/5-key-equations",
            "edition": "OpenStax Calculus Volume 1",
            "locator": "Ch. 5, key equations, passage 2",
            "quote": "Fundamental Theorem of Calculus Part 1 If f(x)f(x) is continuous over an interval [a,b],[a,b], and the function F(x)F(x) is defined by F(x)=∫axf(t)dt,F(x)=∫axf(t)dt, then F′(x)=f(x).F′(x)=f(x)."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.B Calculus",
            "quote": "Uses standard integration techniques, including both definite and indefinite integrals"
        }
    ],
    "F091": [
        {
            "url": "https://openstax.org/books/calculus-volume-1/pages/5-key-equations",
            "edition": "OpenStax Calculus Volume 1",
            "locator": "Ch. 5, key equations, passage 3",
            "quote": "Fundamental Theorem of Calculus Part 2 If f is continuous over the interval [a,b][a,b] and F(x)F(x) is any antiderivative of f(x),f(x), then ∫abf(x)dx=F(b)−F(a).∫abf(x)dx=F(b)−F(a)."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.B Calculus",
            "quote": "Uses standard integration techniques, including both definite and indefinite integrals"
        }
    ],
    "F092": [
        {
            "url": "https://openstax.org/books/calculus-volume-1/pages/5-key-equations",
            "edition": "OpenStax Calculus Volume 1",
            "locator": "Ch. 5, key equations, passage 4",
            "quote": "Net Change Theorem F(b)=F(a)+∫abF'(x)dxF(b)=F(a)+∫abF'(x)dx or ∫abF'(x)dx=F(b)−F(a)∫abF'(x)dx=F(b)−F(a)"
        },
        {
            "url": "https://openstax.org/books/calculus-volume-1/pages/3-key-equations",
            "edition": "OpenStax Calculus Volume 1",
            "locator": "Ch. 3, key equations, passage 1",
            "quote": "Instantaneous velocity v(a)=s′(a)=limt→as(t)−s(a)t−av(a)=s′(a)=limt→as(t)−s(a)t−a"
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, II.B Calculus",
            "quote": "Uses the relationship between the position, velocity, and acceleration functions to solve problems"
        }
    ],
    "F093": [
        {
            "url": "https://sites.math.washington.edu/~lee/Courses/444-5-2008/theorems-plane-geom.pdf",
            "edition": "University of Washington, Theorems of Plane Geometry",
            "locator": "Theorems A.12 and A.13, linear pairs and vertical angles",
            "quote": "Theorem A.12 (Linear Pair Theorem) If two angles form a linear pair, they are supplementary. Theorem A.13 (Vertical Angles Theorem) Vertical angles are congruent."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, III.A Geometry",
            "quote": "Applies angle relationships (e.g., supplementary, vertical, alternate interior) to solve problems"
        }
    ],
    "F094": [
        {
            "url": "https://sites.math.washington.edu/~lee/Courses/444-5-2008/theorems-plane-geom.pdf",
            "edition": "University of Washington, Theorems of Plane Geometry",
            "locator": "Theorem B.2, parallel lines and alternate interior angles",
            "quote": "If two parallel lines are cut by a transversal, then both pairs of alternate interior angles are congruent."
        },
        {
            "url": "https://sites.math.washington.edu/~lee/Courses/444-5-2008/theorems-plane-geom.pdf",
            "edition": "University of Washington, Theorems of Plane Geometry",
            "locator": "Corollary B.4, supplementary angles",
            "quote": "If two parallel lines are cut by a transversal, then each pair of interior angles lying on the same side of the transversal is supplementary."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, III.A Geometry",
            "quote": "Applies angle relationships (e.g., supplementary, vertical, alternate interior) to solve problems"
        }
    ],
    "F095": [
        {
            "url": "https://sites.math.washington.edu/~lee/Courses/444-5-2008/theorems-plane-geom.pdf",
            "edition": "University of Washington, Theorems of Plane Geometry",
            "locator": "Theorem 5.8.5, isosceles triangles",
            "quote": "Theorem 5.8.5 (Isosceles Triangle Theorem). If 4ABC is a triangle and AB ∼ = AC, then ∠ABC ∼ = ∠ACB."
        },
        {
            "url": "https://openstax.org/books/prealgebra-2e/pages/9-key-concepts",
            "edition": "OpenStax Prealgebra 2e",
            "locator": "Ch. 9, key concepts, passage 50-51",
            "quote": "A=L⋅WA=L⋅W Triangle Properties For any triangle ΔABCΔABC, the sum of the measures of the angles is 180°. m∠A+m∠B+m∠C=180°m∠A+m∠B+m∠C=180° The perimeter of a triangle is the sum of the lengths of the sides."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, III.A Geometry",
            "quote": "Solves problems involving special triangles (e.g., isosceles, equilateral, right, 30° − 60° − 90° )"
        }
    ],
    "F096": [
        {
            "url": "https://sites.math.washington.edu/~lee/Courses/444-5-2008/theorems-plane-geom.pdf",
            "edition": "University of Washington, Theorems of Plane Geometry",
            "locator": "Theorem 6.4.2, triangle inequality",
            "quote": "Theorem 6.4.2 (Triangle Inequality). If A, B, and C are three noncollinear points, then AC < AB + BC."
        },
        {
            "url": "https://sites.math.washington.edu/~lee/Courses/444-5-2008/theorems-plane-geom.pdf",
            "edition": "University of Washington, Theorems of Plane Geometry",
            "locator": "Theorem from class, Converse to the Triangle Inequality",
            "quote": "Theorem from class (Converse to the Triangle Inequality). If a, b, and c are three positive real numbers such that each one is less than the sum of the other two, then there exists a triangle whose side lengths are a, b, and c."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, III.A Geometry",
            "quote": "Determines whether given side lengths or angle measures would produce a triangle (e.g., triangle inequality theorem) and classifies triangles by their sides or angles"
        }
    ],
    "F097": [
        {
            "url": "https://sites.math.washington.edu/~lee/Courses/444-5-2008/theorems-plane-geom.pdf",
            "edition": "University of Washington, Theorems of Plane Geometry",
            "locator": "Side-Angle-Side Postulate",
            "quote": "The Side-Angle-Side Postulate. If 4ABC and 4DEF are two triangles such that AB ∼ = DE, ∠ABC ∼ = ∠DEF , and BC ∼ = EF , then 4ABC ∼ = 4DEF ."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, III.A Geometry",
            "quote": "Understands congruence and similarity"
        }
    ],
    "F098": [
        {
            "url": "https://sites.math.washington.edu/~lee/Courses/444-5-2008/theorems-plane-geom.pdf",
            "edition": "University of Washington, Theorems of Plane Geometry",
            "locator": "Theorem B.19, parallelograms",
            "quote": "Every parallelogram has the following properties. (a) Both pairs of opposite sides are congruent. (b) Both pairs of opposite angles are congruent. (c) Its diagonals bisect each other."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, III.A Geometry",
            "quote": "Solves problems involving proofs of theorems about parallelograms (e.g., opposite sides are congruent; opposite angles are congruent; the diagonals of a parallelogram bisect each other, and conversely, rectangles are parallelograms with congruent diagonals)"
        }
    ],
    "F099": [
        {
            "url": "https://sites.math.washington.edu/~lee/Courses/444-5-2008/theorems-plane-geom.pdf",
            "edition": "University of Washington, Theorems of Plane Geometry",
            "locator": "Theorem C.1, AA similarity",
            "quote": "Theorem C.1 (AA Similarity Theorem). If 4ABC and 4DEF are triangles such that ∠A ∼ = ∠D and ∠B ∼ = ∠E, then 4ABC ∼ 4DEF ."
        },
        {
            "url": "https://openstax.org/books/prealgebra-2e/pages/9-key-concepts",
            "edition": "OpenStax Prealgebra 2e",
            "locator": "Ch. 9, key concepts, passage 45",
            "quote": "Properties of Similar Triangles If two triangles are similar, then their corresponding angle measures are equal and their corresponding side lengths have the same ratio."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, III.A Geometry",
            "quote": "Determines whether two figures are similar using triangle similarity theorems (e.g., AA criterion)"
        }
    ],
    "F100": [
        {
            "url": "https://sites.math.washington.edu/~lee/Courses/444-5-2008/theorems-plane-geom.pdf",
            "edition": "University of Washington, Theorems of Plane Geometry",
            "locator": "Theorem C.10, area scaling",
            "quote": "If two triangles are similar, then the ratio of their areas is the square of the ratio of any two corresponding sides; that is, if 4ABC ∼ 4DEF and AB = r · DE, then α(4ABC) = r2 · α(4DEF )."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, III.A Geometry",
            "quote": "Uses congruence and similarity to solve problems involving unknown side lengths or angle measurements in twodimensional and threedimensional figures"
        }
    ],
    "F101": [
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, III.A Geometry",
            "quote": "Applies properties of dilation transformations (e.g., dilation transformations preserve angle measure but not distance)"
        },
        {
            "url": "https://sites.math.washington.edu/~lee/Courses/444-5-2008/theorems-plane-geom.pdf",
            "edition": "University of Washington, Theorems of Plane Geometry",
            "locator": "Theorem C.9, SSS similarity",
            "quote": "Theorem C.9 (SSS Similarity Theorem). If 4ABC and 4DEF are triangles such that AB/DE = AC/DF = BC/EF , then 4ABC ∼ 4DEF ."
        },
        {
            "url": "https://sites.math.washington.edu/~lee/Courses/444-5-2008/theorems-plane-geom.pdf",
            "edition": "University of Washington, Theorems of Plane Geometry",
            "locator": "Theorem C.1, AA similarity",
            "quote": "Theorem C.1 (AA Similarity Theorem). If 4ABC and 4DEF are triangles such that ∠A ∼ = ∠D and ∠B ∼ = ∠E, then 4ABC ∼ 4DEF ."
        },
        {
            "url": "https://openstax.org/books/prealgebra-2e/pages/9-key-concepts",
            "edition": "OpenStax Prealgebra 2e",
            "locator": "Ch. 9, key concepts, passage 45",
            "quote": "Properties of Similar Triangles If two triangles are similar, then their corresponding angle measures are equal and their corresponding side lengths have the same ratio."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, III.A Geometry",
            "quote": "Uses dilations to transform figures"
        }
    ],
    "F102": [
        {
            "url": "https://sites.math.washington.edu/~lee/Courses/444-5-2008/theorems-plane-geom.pdf",
            "edition": "University of Washington, Theorems of Plane Geometry",
            "locator": "Theorem 12.2.6, composition of isometries",
            "quote": "The composition of two isometries is an isometry."
        },
        {
            "url": "https://sites.math.washington.edu/~lee/Courses/444-5-2008/theorems-plane-geom.pdf",
            "edition": "University of Washington, Theorems of Plane Geometry",
            "locator": "Theorem 12.2.7, properties of isometries",
            "quote": "Let T : P → P be an isometry. Then T preserves the following geometric relationships."
        },
        {
            "url": "https://sites.math.washington.edu/~lee/Courses/444-5-2008/theorems-plane-geom.pdf",
            "edition": "University of Washington, Theorems of Plane Geometry",
            "locator": "Theorem 12.2.7, property 6",
            "quote": "T preserves angles and their measures; that is, if ∠BAC is an angle, then T (∠BAC) is an angle and T (∠BAC) ∼ = ∠BAC."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, III.A Geometry",
            "quote": "Applies properties of rigid motions (e.g., rigid motions preserve distance and angle measure)"
        }
    ],
    "F103": [
        {
            "url": "https://sites.math.washington.edu/~lee/Courses/444-5-2008/theorems-plane-geom.pdf",
            "edition": "University of Washington, Theorems of Plane Geometry",
            "locator": "Theorem 12.3.4, first rotation theorem",
            "quote": "An isometry is a rotation if and only if it is a composition of reflections through two nonparallel lines."
        },
        {
            "url": "https://sites.math.washington.edu/~lee/Courses/444-5-2008/theorems-plane-geom.pdf",
            "edition": "University of Washington, Theorems of Plane Geometry",
            "locator": "Theorem 12.3.5, first translation theorem",
            "quote": "An isometry is a translation if and only if it is a composition of reflections through two lines that are either identical or parallel."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, III.A Geometry",
            "quote": "Identifies a sequence of transformations that maps a preimage onto an image"
        }
    ],
    "F104": [
        {
            "url": "https://openstax.org/books/precalculus-2e/pages/8-key-concepts",
            "edition": "OpenStax Precalculus 2e",
            "locator": "Ch. 8, key concepts, passage 81",
            "quote": "Vectors are comprised of two components: the horizontal component along the positive x-axis, and the vertical component along the positive y-axis."
        },
        {
            "url": "https://openstax.org/books/precalculus-2e/pages/8-8-vectors",
            "edition": "OpenStax Precalculus 2e",
            "locator": "8.8, vectors, passage 30",
            "quote": "Thus, if the initial point of a vector CD → CD → is C( x 1 , y 1 ) C( x 1 , y 1 ) and the terminal point is D( x 2 , y 2 ), D( x 2 , y 2 ), then the position vector is found by calculating AB → =〈 x 2 − x 1 , y 2 − y 1 〉 =〈 a,b 〉 AB → =〈 x 2 − x 1 , y 2 − y 1 〉 =〈 a,b 〉 In Figure 2, we see the original vector CD → CD → and the position vector AB → ."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, III.A Geometry",
            "quote": "Represents translations using vector notation"
        }
    ],
    "F105": [
        {
            "url": "https://sites.math.washington.edu/~lee/Courses/444-5-2008/theorems-plane-geom.pdf",
            "edition": "University of Washington, Theorems of Plane Geometry",
            "locator": "Theorem 9.2.8, Pythagorean theorem",
            "quote": "Suppose 4ABC is a right triangle with right angle ∠C, and let a, b, and c denote the lengths of the sides opposite A, B, and C, respectively. Then a2 + b2 = c2 ."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, III.A Geometry",
            "quote": "Uses trigonometric ratios and the Pythagorean theorem to solve for side lengths and angle measures of right triangles in geometric or applied problems"
        }
    ],
    "F106": [
        {
            "url": "https://sites.math.washington.edu/~lee/Courses/444-5-2008/theorems-plane-geom.pdf",
            "edition": "University of Washington, Theorems of Plane Geometry",
            "locator": "Theorem 10.4.5, 30-60-90 triangles",
            "quote": "If the interior angles in triangle 4ABC measure 30◦ , 60◦ , and 90◦ , then the length of the side opposite the 30◦ angle is one half the length of the hypotenuse."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, III.A Geometry",
            "quote": "Solves problems involving special triangles (e.g., isosceles, equilateral, right, 30° − 60° − 90° )"
        }
    ],
    "F107": [
        {
            "url": "https://openstax.org/books/precalculus-2e/pages/5-key-concepts",
            "edition": "OpenStax Precalculus 2e",
            "locator": "Ch. 5, key concepts, passage 50-51",
            "quote": "Any two complementary angles could be the two acute angles of a right triangle. If two angles are complementary, the cofunction identities state that the sine of one equals the cosine of the other and vice versa."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, III.A Geometry",
            "quote": "Uses the relationship between the sine and cosine of complementary angles to solve problems"
        }
    ],
    "F108": [
        {
            "url": "https://openstax.org/books/precalculus-2e/pages/5-4-right-triangle-trigonometry",
            "edition": "OpenStax Precalculus 2e",
            "locator": "5.4, right triangle trigonometry, passage 23",
            "quote": "Find the tangent as the ratio of the opposite side to the adjacent side."
        },
        {
            "url": "https://openstax.org/books/precalculus-2e/pages/5-key-concepts",
            "edition": "OpenStax Precalculus 2e",
            "locator": "Ch. 5, key concepts, passage 54",
            "quote": "Right-triangle trigonometry permits the measurement of inaccessible heights and distances."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, III.A Geometry",
            "quote": "Uses trigonometric ratios and the Pythagorean theorem to solve for side lengths and angle measures of right triangles in geometric or applied problems"
        }
    ],
    "F109": [
        {
            "url": "https://openstax.org/books/precalculus-2e/pages/8-key-equations",
            "edition": "OpenStax Precalculus 2e",
            "locator": "Ch. 8, key equations, passage 1",
            "quote": "Law of Cosines a 2 = b 2 + c 2 −2bccosα b 2 = a 2 + c 2 −2accosβ c 2 = a 2 + b 2 −2abcosγ a 2 = b 2 + c 2 −2bccosα b 2 = a 2 + c 2 −2accosβ c 2 = a 2 + b 2 −2abcosγ"
        },
        {
            "url": "https://openstax.org/books/precalculus-2e/pages/8-key-concepts",
            "edition": "OpenStax Precalculus 2e",
            "locator": "Ch. 8, key concepts, passage 11",
            "quote": "8.2 Non-right Triangles: Law of Cosines The Law of Cosines defines the relationship among angle measurements and lengths of sides in oblique triangles."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, III.A Geometry",
            "quote": "Applies the Law of Sines and the Law of Cosines to find unknown measurements in triangles"
        }
    ],
    "F110": [
        {
            "url": "https://openstax.org/books/precalculus-2e/pages/8-key-equations",
            "edition": "OpenStax Precalculus 2e",
            "locator": "Ch. 8, key equations, passage 1",
            "quote": "Key Equations Law of Sines sinα a = sinβ b = sinγ c a sinα = b sinβ = c sinγ sinα a = sinβ b = sinγ c a sinα = b sinβ = c sinγ"
        },
        {
            "url": "https://openstax.org/books/precalculus-2e/pages/8-key-concepts",
            "edition": "OpenStax Precalculus 2e",
            "locator": "Ch. 8, key concepts, passage 1",
            "quote": "8.1 Non-right Triangles: Law of Sines The Law of Sines can be used to solve oblique triangles, which are non-right triangles."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, III.A Geometry",
            "quote": "Applies the Law of Sines and the Law of Cosines to find unknown measurements in triangles"
        }
    ],
    "F111": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/2-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 2, key concepts, passage 21-22",
            "quote": "Parallel lines have the same slope and different y-intercepts. See Example 14 and Example 15. Perpendicular lines have slopes that are negative reciprocals of each other unless one is horizontal and the other is vertical."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, III.A Geometry",
            "quote": "Uses the slope criteria for parallel and perpendicular lines to solve geometric problems"
        }
    ],
    "F112": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/2-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 2, key concepts, passage 8",
            "quote": "The midpoint formula provides a method of finding the coordinates of the midpoint dividing the sum of the x-coordinates and the sum of the y-coordinates of the endpoints by 2."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, III.A Geometry",
            "quote": "Understands how to use coordinate geometry to describe properties of geometric objects"
        }
    ],
    "F113": [
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, III.A Geometry",
            "quote": "Identifies and uses the geometric description of a circle as the set of points for which the distance from a point to a fixed point (the center) is constant"
        },
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/2-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 2, key concepts, passage 7",
            "quote": "The distance formula is derived from the Pythagorean Theorem and is used to find the length of a line segment."
        },
        {
            "url": "https://sites.math.washington.edu/~lee/Courses/444-5-2008/theorems-plane-geom.pdf",
            "edition": "University of Washington, Theorems of Plane Geometry",
            "locator": "Theorem 9.2.8, Pythagorean theorem",
            "quote": "Suppose 4ABC is a right triangle with right angle ∠C, and let a, b, and c denote the lengths of the sides opposite A, B, and C, respectively. Then a2 + b2 = c2 ."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, III.A Geometry",
            "quote": "Determines the equation of a circle given the center and radius of the circle"
        }
    ],
    "F114": [
        {
            "url": "https://sites.math.washington.edu/~lee/Courses/444-5-2008/theorems-plane-geom.pdf",
            "edition": "University of Washington, Theorems of Plane Geometry",
            "locator": "Theorem 10.2.4, tangent lines",
            "quote": "Theorem 10.2.4 (Tangent Line Theorem). Let t be a line, γ = C(O, r) a circle, and P a point of t ∩ γ. The line ←→ t is tangent to the circle γ at the point P if and only if OP ⊥ t."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, III.A Geometry",
            "quote": "Uses properties of lines in a circle to solve problems (e.g., chords, secants, tangents, radii, diameters)"
        }
    ],
    "F115": [
        {
            "url": "https://sites.math.washington.edu/~lee/Courses/444-5-2008/theorems-plane-geom.pdf",
            "edition": "University of Washington, Theorems of Plane Geometry",
            "locator": "Corollary 10.4.2, angles in a semicircle",
            "quote": "Corollary 10.4.2 (An angle inscribed in a semicircle is a right angle). If the vertices of triangle 4ABC lie on a circle and AB is a diameter of that circle, then ∠ACB is a right angle."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, III.A Geometry",
            "quote": "Solves problems involving measures of inscribed angles, central angles, circumscribed angles, and arcs"
        }
    ],
    "F116": [
        {
            "url": "https://openstax.org/books/precalculus-2e/pages/5-key-concepts",
            "edition": "OpenStax Precalculus 2e",
            "locator": "Ch. 5, key concepts, passage 12-13",
            "quote": "The length of a circular arc is a fraction of the circumference of the entire circle. See Example 8. The area of sector is a fraction of the area of the entire circle."
        },
        {
            "url": "https://openstax.org/books/precalculus-2e/pages/5-key-equations",
            "edition": "OpenStax Precalculus 2e",
            "locator": "Ch. 5, key equations, passage 1",
            "quote": "Key Equations arc length s=rθ s=rθ area of a sector A= 1 2 θ r 2 A= 1 2 θ r 2"
        },
        {
            "url": "https://openstax.org/books/prealgebra-2e/pages/9-key-concepts",
            "edition": "OpenStax Prealgebra 2e",
            "locator": "Ch. 9, key concepts, passage 64",
            "quote": "Properties of Circles d=2rd=2r Circumference: C=2πrC=2πr or C=πdC=πd Area: A=πr2A=πr2"
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, III.A Geometry",
            "quote": "Solves problems involving lengths of arcs and areas of sectors"
        }
    ],
    "F118": [
        {
            "url": "https://openstax.org/books/prealgebra-2e/pages/9-key-concepts",
            "edition": "OpenStax Prealgebra 2e",
            "locator": "Ch. 9, key concepts, passage 52",
            "quote": "P=a+b+cP=a+b+c The area of a triangle is one-half the base, b, times the height, h."
        },
        {
            "url": "https://sites.math.washington.edu/~lee/Courses/444-5-2008/theorems-plane-geom.pdf",
            "edition": "University of Washington, Theorems of Plane Geometry",
            "locator": "Exercise 9.8, parallelogram area",
            "quote": "The area of a parallelogram is the length of the base times the height."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, III.A Geometry",
            "quote": "Calculates and interprets perimeter and area of polygons that can be composed of triangles and quadrilaterals"
        }
    ],
    "F119": [
        {
            "url": "https://openstax.org/books/prealgebra-2e/pages/9-key-concepts",
            "edition": "OpenStax Prealgebra 2e",
            "locator": "Ch. 9, key concepts, passage 64",
            "quote": "Properties of Circles d=2rd=2r Circumference: C=2πrC=2πr or C=πdC=πd Area: A=πr2A=πr2"
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, III.A Geometry",
            "quote": "Solves problems involving circumference and area of a circle"
        }
    ],
    "F120": [
        {
            "url": "https://openstax.org/books/prealgebra-2e/pages/9-key-concepts",
            "edition": "OpenStax Prealgebra 2e",
            "locator": "Ch. 9, key concepts, passage 65",
            "quote": "9.6 Solve Geometry Applications: Volume and Surface Area Volume and Surface Area of a Rectangular Solid V=LWHV=LWH S=2LH+2LW+2WHS=2LH+2LW+2WH"
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, III.A Geometry",
            "quote": "Calculates and interprets surface area and volume of solids (e.g., prisms, pyramids, cones, cylinders, spheres), including in real-world situations"
        }
    ],
    "F121": [
        {
            "url": "https://openstax.org/books/prealgebra-2e/pages/9-key-concepts",
            "edition": "OpenStax Prealgebra 2e",
            "locator": "Ch. 9, key concepts, passage 65",
            "quote": "Volume and Surface Area of a Cylinder V=πr2hV=πr2h S=2πr2+2πrhS=2πr2+2πrh Volume of a Cone For a cone with radius rr and height hh: Volume: V=13πr2hV=13πr2h"
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, III.A Geometry",
            "quote": "Calculates changes in surface area and volume as the dimensions of a solid change"
        }
    ],
    "F122": [
        {
            "url": "https://openstax.org/books/prealgebra-2e/pages/9-key-concepts",
            "edition": "OpenStax Prealgebra 2e",
            "locator": "Ch. 9, key concepts, passage 65",
            "quote": "Volume and Surface Area of a Cylinder V=πr2hV=πr2h S=2πr2+2πrhS=2πr2+2πrh Volume of a Cone For a cone with radius rr and height hh: Volume: V=13πr2hV=13πr2h"
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, III.A Geometry",
            "quote": "Calculates and interprets surface area and volume of solids (e.g., prisms, pyramids, cones, cylinders, spheres), including in real-world situations"
        }
    ],
    "F123": [
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "1.2, data sampling and variation in data and sampling, passage 149",
            "quote": "To choose a stratified sample, divide the population into groups called strata and then take a proportionate number from each stratum."
        },
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "1.2, data sampling and variation in data and sampling, passage 154-155",
            "quote": "To choose a cluster sample, divide the population into clusters (groups) and then randomly select some of the clusters. All the members from these clusters are in the cluster sample."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, IV.A Statistics and Probability",
            "quote": "Identifies the purposes of and differences among sample surveys, experiments, and observational studies and explains how randomization relates to each"
        }
    ],
    "F124": [
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "1.2, data sampling and variation in data and sampling, passage 161",
            "quote": "To choose a systematic sample, randomly select a starting point and take every nth piece of data from a listing of the population."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, IV.A Statistics and Probability",
            "quote": "Identifies the purposes of and differences among sample surveys, experiments, and observational studies and explains how randomization relates to each"
        }
    ],
    "F125": [
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/1-chapter-review",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "Ch. 1, chapter review, passage 7",
            "quote": "A random sample is a representative group from the population chosen by using a method that gives each individual in the population an equal chance of being included in the sample."
        },
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/1-chapter-review",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "Ch. 1, chapter review, passage 9",
            "quote": "Convenience sampling is a nonrandom method of choosing a sample that often produces biased data."
        },
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "1.2, data sampling and variation in data and sampling, passage 194-195",
            "quote": "Common problems to be aware of include Problems with samples: A sample must be representative of the population. A sample that is not representative of the population is biased."
        },
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "1.2, data sampling and variation in data and sampling, passage 323",
            "quote": "However, for a biased sampling technique, even a large sample runs the risk of not being representative of the population."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, IV.A Statistics and Probability",
            "quote": "Uses statistics to make inferences about population parameters based on a sample from that population"
        }
    ],
    "F126": [
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/1-4-experimental-design-and-ethics",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "1.4, experimental design and ethics, passage 10",
            "quote": "In a randomized experiment, the researcher manipulates values of the explanatory variable and measures the resulting changes in the response variable."
        },
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/1-4-experimental-design-and-ethics",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "1.4, experimental design and ethics, passage 23-24",
            "quote": "The researcher must design her experiment in such a way that there is only one difference between groups being compared: the planned treatments. This is accomplished by the random assignment of experimental units to treatment groups."
        },
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/1-4-experimental-design-and-ethics",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "1.4, experimental design and ethics, passage 28",
            "quote": "In this way, an experiment can prove a cause-and-effect connection between the explanatory and response variables."
        },
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/1-chapter-review",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "Ch. 1, chapter review, passage 7",
            "quote": "A random sample is a representative group from the population chosen by using a method that gives each individual in the population an equal chance of being included in the sample."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, IV.A Statistics and Probability",
            "quote": "Uses data from a randomized experiment to compare two treatments"
        }
    ],
    "F127": [
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/1-4-experimental-design-and-ethics",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "1.4, experimental design and ethics, passage 17-21",
            "quote": "There are many differences between the two groups compared in addition to vitamin E consumption. People who take vitamin E regularly often take other steps to improve their health: exercise, diet, other vitamin supplements, choosing not to smoke. Any one of these factors could be influencing health. As described, this study does not prove that vitamin E is the key to disease prevention. Additional variables that can cloud a study are called lurking variables."
        },
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/1-4-experimental-design-and-ethics",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "1.4, experimental design and ethics, passage 23-24",
            "quote": "The researcher must design her experiment in such a way that there is only one difference between groups being compared: the planned treatments. This is accomplished by the random assignment of experimental units to treatment groups."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, IV.A Statistics and Probability",
            "quote": "Understands how to make inferences and justify conclusions from samples, experiments, and observational studies"
        }
    ],
    "F128": [
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/1-4-experimental-design-and-ethics",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "1.4, experimental design and ethics, passage 29",
            "quote": "The power of suggestion can have an important influence on the outcome of an experiment."
        },
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/1-4-experimental-design-and-ethics",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "1.4, experimental design and ethics, passage 38-39",
            "quote": "When a person involved in a research study is blinded, they do not know who is receiving the active treatment(s) and who is receiving the placebo treatment. A double-blind experiment is one in which both the subjects and the researchers involved with the subjects are blinded."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, IV.A Statistics and Probability",
            "quote": "Understands how to make inferences and justify conclusions from samples, experiments, and observational studies"
        }
    ],
    "F129": [
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/2-5-measures-of-the-center-of-the-data",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "2.5, measures of the center of the data, passage 3",
            "quote": "To calculate the mean weight of 50 people, add the 50 weights together and divide by 50."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, IV.A Statistics and Probability",
            "quote": "Computes the center (e.g., median, mean) and spread (e.g., interquartile range, standard deviation) for a data set"
        }
    ],
    "F130": [
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/2-5-measures-of-the-center-of-the-data",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "2.5, measures of the center of the data, passage 22",
            "quote": "If n is an even number, the median is equal to the two middle values added together and divided by two after the data has been ordered."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, IV.A Statistics and Probability",
            "quote": "Computes the center (e.g., median, mean) and spread (e.g., interquartile range, standard deviation) for a data set"
        }
    ],
    "F131": [
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/2-chapter-review",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "Ch. 2, chapter review, passage 24-26",
            "quote": "The first quartile (Q1) is the 25th percentile,the second quartile (Q2 or median) is 50th percentile, and the third quartile (Q3) is the 75th percentile. The interquartile range, or IQR, is the range of the middle 50 percent of the data values. The IQR is found by subtracting Q1 from Q3, and can help determine outliers by using the following two expressions."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, IV.A Statistics and Probability",
            "quote": "Computes the center (e.g., median, mean) and spread (e.g., interquartile range, standard deviation) for a data set"
        }
    ],
    "F132": [
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/2-5-measures-of-the-center-of-the-data",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "2.5, measures of the center of the data, passage 5",
            "quote": "The median is generally a better measure of the center when there are extreme values or outliers because it is not affected by the precise numerical values of the outliers."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, IV.A Statistics and Probability",
            "quote": "Uses statistics appropriate to the shape of the data distribution to compare center (e.g., median, mean) and spread (e.g., interquartile range, standard deviation) of two or more different data sets Statistics & Probability"
        }
    ],
    "F133": [
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/2-7-measures-of-the-spread-of-the-data",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "2.7, measures of the spread of the data, passage 48",
            "quote": "The variance is the average of the squares of the deviations"
        },
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/2-7-measures-of-the-spread-of-the-data",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "2.7, measures of the spread of the data, passage 116-118",
            "quote": "The variance is a squared measure and does not have the same units as the data. Taking the square root solves the problem. The standard deviation measures the spread in the same units as the data."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, IV.A Statistics and Probability",
            "quote": "Interprets differences in shape, center, and spread in the context of the data sets, accounting for possible effects of outliers"
        }
    ],
    "F134": [
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/2-7-measures-of-the-spread-of-the-data",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "2.7, measures of the spread of the data, passage 4",
            "quote": "The standard deviation is a number that measures how far data values are from their mean."
        },
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/2-7-measures-of-the-spread-of-the-data",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "2.7, measures of the spread of the data, passage 48-49",
            "quote": "The variance is the average of the squares of the deviations"
        },
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/2-5-measures-of-the-center-of-the-data",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "2.5, measures of the center of the data, passage 3",
            "quote": "To calculate the mean weight of 50 people, add the 50 weights together and divide by 50."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, IV.A Statistics and Probability",
            "quote": "Interprets differences in shape, center, and spread in the context of the data sets, accounting for possible effects of outliers"
        }
    ],
    "F135": [
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/12-chapter-review",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "Ch. 12, chapter review, passage 5",
            "quote": "In a statistical context, a linear equation is written in the form y = a + bx, where a and b are the constants."
        },
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/12-chapter-review",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "Ch. 12, chapter review, passage 7",
            "quote": "In the equation y = a + bx, the constant b, called a coefficient, represents the slope."
        },
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/12-chapter-review",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "Ch. 12, chapter review, passage 10",
            "quote": "The slope tells us how the dependent variable (y) changes for every one unit increase in the independent (x) variable, on average."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, IV.A Statistics and Probability",
            "quote": "Interprets the slope and the intercept of a regression line in the context of the data"
        }
    ],
    "F136": [
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/12-3-the-regression-equation",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "12.3, the regression equation, passage 37-40",
            "quote": "The absolute value of a residual measures the vertical distance between the actual value of y and the estimated value of y. In other words, it measures the vertical distance between the actual data point and the predicted point on the line. If the observed data point lies above the line, the residual is positive, and the line underestimates the actual data value for y. If the observed data point lies below the line, the residual is negative, and the line overestimates that actual data value for y."
        },
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/12-3-the-regression-equation",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "12.3, the regression equation, passage 50",
            "quote": "It turns out that the line of best fit has the equation: y ^ =a+bx y ^ =a+bx where a= y ¯ −b x ¯ a= y ¯ −b x ¯ and b= Σ(x− x ¯ )(y− y ¯ ) Σ (x− x ¯ ) 2 b= Σ(x− x ¯ )(y− y ¯ ) Σ (x− x ¯ ) 2 ."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, IV.A Statistics and Probability",
            "quote": "Uses functions fitted to data to solve problems in the context of the data"
        }
    ],
    "F137": [
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/12-chapter-review",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "Ch. 12, chapter review, passage 20",
            "quote": "The correlation coefficient r measures the strength of the linear association between x and y."
        },
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/12-chapter-review",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "Ch. 12, chapter review, passage 22-23",
            "quote": "When r is positive, the x and y will tend to increase and decrease together. When r is negative, x will increase and y will decrease, or the opposite, x will decrease and y will increase."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, IV.A Statistics and Probability",
            "quote": "Understands how to create and interpret linear regression models (e.g., rate of change, intercepts, correlation coefficient)"
        }
    ],
    "F138": [
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/12-chapter-review",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "Ch. 12, chapter review, passage 24-25",
            "quote": "The coefficient of determination r2, is equal to the square of the correlation coefficient. When expressed as a percent, r2 represents the percent of variation in the dependent variable y that can be explained by variation in the independent variable x using the regression line."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, IV.A Statistics and Probability",
            "quote": "Understands how to create and interpret linear regression models (e.g., rate of change, intercepts, correlation coefficient)"
        }
    ],
    "F139": [
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/6-1-the-standard-normal-distribution",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "6.1, the standard normal distribution, passage 2",
            "quote": "A z-score is measured in units of the standard deviation."
        },
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/6-1-the-standard-normal-distribution",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "6.1, the standard normal distribution, passage 4",
            "quote": "The calculation is as follows: x = μ + (z)(σ) = 5 + (3)(2) = 11 The z-score is three."
        },
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/6-1-the-standard-normal-distribution",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "6.1, the standard normal distribution, passage 9",
            "quote": "Values of x that are larger than the mean have positive z-scores, and values of x that are smaller than the mean have negative z-scores."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, IV.A Statistics and Probability",
            "quote": "Uses the mean and standard deviation of a normal distribution to interpret population percentages"
        }
    ],
    "F140": [
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/6-1-the-standard-normal-distribution",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "6.1, the standard normal distribution, passage 104",
            "quote": "About 95% of the x values lie within two standard deviations of the mean."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, IV.A Statistics and Probability",
            "quote": "Estimates and interprets areas under the normal curve"
        }
    ],
    "F141": [
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/3-formula-review",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "Ch. 3, formula review, passage 2",
            "quote": "3.1 Terminology A and B are events P(S) = 1 where S is the sample space 0 ≤ P(A) ≤ 1 P(A|B) = P(A AND B) P(B) P(A AND B) P(B)"
        },
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/3-chapter-review",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "Ch. 3, chapter review, passage 14",
            "quote": "3.4 Contingency Tables There are several tools you can use to help organize and sort data when calculating probabilities."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, IV.A Statistics and Probability",
            "quote": "Summarizes and interprets categorical data for two categories in two-way frequency tables (e.g., joint, marginal, conditional relative frequencies)"
        }
    ],
    "F142": [
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/3-formula-review",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "Ch. 3, formula review, passage 3",
            "quote": "3.2 Independent and Mutually Exclusive Events If A and B are independent, P(A AND B) = P(A)P(B), P(A|B) = P(A) and P(B|A) = P(B)."
        },
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/3-chapter-review",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "Ch. 3, chapter review, passage 5",
            "quote": "3.2 Independent and Mutually Exclusive Events Two events A and B are independent if the knowledge that one occurred does not affect the chance the other occurs."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, IV.A Statistics and Probability",
            "quote": "Determines and interprets when two events are independent"
        }
    ],
    "F143": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/9-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 9, key concepts, passage 55",
            "quote": "To find the probability of the union of two events, we add the probabilities of the two events and subtract the probability that both events occur simultaneously."
        },
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/3-formula-review",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "Ch. 3, formula review, passage 5",
            "quote": "3.3 Two Basic Rules of Probability The multiplication rule: P(A AND B) = P(A|B)P(B) The addition rule: P(A OR B) = P(A) + P(B) - P(A AND B)"
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, IV.A Statistics and Probability",
            "quote": "Applies the addition rule"
        }
    ],
    "F144": [
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/3-formula-review",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "Ch. 3, formula review, passage 5",
            "quote": "3.3 Two Basic Rules of Probability The multiplication rule: P(A AND B) = P(A|B)P(B) The addition rule: P(A OR B) = P(A) + P(B) - P(A AND B)"
        },
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/3-chapter-review",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "Ch. 3, chapter review, passage 8",
            "quote": "In sampling without replacement, each member of a population may be chosen only once, and the events are considered not to be independent."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, IV.A Statistics and Probability",
            "quote": "Applies the general multiplication rule in a uniform probability model"
        }
    ],
    "F145": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/9-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 9, key concepts, passage 57",
            "quote": "The probability of the complement of an event is the difference between 1 and the probability that the event occurs."
        },
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/3-formula-review",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "Ch. 3, formula review, passage 3",
            "quote": "3.2 Independent and Mutually Exclusive Events If A and B are independent, P(A AND B) = P(A)P(B), P(A|B) = P(A) and P(B|A) = P(B)."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, IV.A Statistics and Probability",
            "quote": "Calculates probabilities of simple and compound events"
        }
    ],
    "F146": [
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/3-formula-review",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "Ch. 3, formula review, passage 3-4",
            "quote": "3.2 Independent and Mutually Exclusive Events If A and B are independent, P(A AND B) = P(A)P(B), P(A|B) = P(A) and P(B|A) = P(B). If A and B are mutually exclusive, P(A OR B) = P(A) + P(B) and P(A AND B) = 0."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, IV.A Statistics and Probability",
            "quote": "Identifies and applies the concepts of conditional probability and independence"
        }
    ],
    "F147": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/9-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 9, key concepts, passage 41",
            "quote": "If one event can occur in m m ways and a second event can occur in n n ways after the first event has occurred, then the two events can occur in m×n m×n ways."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, IV.A Statistics and Probability",
            "quote": "Uses the fundamental counting principle to find probabilities involving finite sample spaces and independent trials"
        }
    ],
    "F148": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/9-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 9, key concepts, passage 43-44",
            "quote": "If we have a set of n n objects and we want to choose r r objects from the set in order, we write P(n,r). P(n,r). Permutation problems can be solved using the Multiplication Principle or the formula for P(n,r)."
        },
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/9-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 9, key concepts, passage 41",
            "quote": "If one event can occur in m m ways and a second event can occur in n n ways after the first event has occurred, then the two events can occur in m×n m×n ways."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, IV.A Statistics and Probability",
            "quote": "Uses counting techniques (e.g., permutations, combinations) to solve problems"
        }
    ],
    "F149": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/9-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 9, key concepts, passage 45-46",
            "quote": "A selection of objects where the order does not matter is a combination. Given n n distinct objects, the number of ways to select r r objects from the set is C(n,r) C(n,r) and can be found using a formula."
        },
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/9-5-counting-principles",
            "edition": "OpenStax College Algebra 2e",
            "locator": "9.5, counting principles, passage 128-129",
            "quote": "To find the number of ways to select 3 of the 4 paintings, disregarding the order of the paintings, divide the number of permutations by the number of ways to order 3 paintings. There are 3!=3·2·1=6 3!=3·2·1=6 ways to order 3 paintings."
        },
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/9-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 9, key concepts, passage 8",
            "quote": "The factorial of n n is the product of all integers from 1 to n n See Example 7."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, IV.A Statistics and Probability",
            "quote": "Uses counting techniques (e.g., permutations, combinations) to solve problems"
        }
    ],
    "F150": [
        {
            "url": "https://openstax.org/books/college-algebra-2e/pages/9-key-concepts",
            "edition": "OpenStax College Algebra 2e",
            "locator": "Ch. 9, key concepts, passage 54",
            "quote": "When the outcomes of an experiment are all equally likely, we can find the probability of an event by dividing the number of outcomes in the event by the total number of outcomes in the sample space for the experiment."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, IV.A Statistics and Probability",
            "quote": "Understands how to find probabilities involving finite sample spaces and independent trials"
        }
    ],
    "F151": [
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/4-chapter-review",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "Ch. 4, chapter review, passage 2-3",
            "quote": "4.1 Probability Distribution Function (PDF) for a Discrete Random Variable The characteristics of a probability distribution function (PDF) for a discrete random variable are as follows: Each probability is between zero and one, inclusive (inclusive means to include zero and one). The sum of the probabilities is one."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, IV.A Statistics and Probability",
            "quote": "Interprets a probability distribution for a random variable, defined for a sample space in which theoretical probabilities can be calculated, and finds the expected value"
        }
    ],
    "F152": [
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/4-formula-review",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "Ch. 4, formula review, passage 2",
            "quote": "4.2 Mean or Expected Value and Standard Deviation Mean or Expected Value: μ= ∑ ​ x∈X xP(x) μ= ∑ ​ x∈X xP(x) Standard Deviation: σ= ∑ ​ x∈X (x−μ) 2 P(x) σ= ∑ ​ x∈X (x−μ) 2 P(x)"
        },
        {
            "url": "https://openstax.org/books/introductory-statistics-2e/pages/4-chapter-review",
            "edition": "OpenStax Introductory Statistics 2e",
            "locator": "Ch. 4, chapter review, passage 4",
            "quote": "4.2 Mean or Expected Value and Standard Deviation The expected value, or mean, of a discrete random variable predicts the long-term results of a statistical experiment that has been repeated many times."
        },
        {
            "url": "https://praxis.ets.org/on/demandware.static/-/Library-Sites-ets-praxisLibrary/default/pdfs/5165.pdf",
            "edition": "ETS Praxis Mathematics (5165) Study Companion",
            "locator": "Content Topics, IV.A Statistics and Probability",
            "quote": "Knows how to make informed decisions using probabilities and expected values"
        }
    ]
}
