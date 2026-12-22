# SOA Exam P (Probability)

Every question is original. Tigertest uses the learning outcomes, mathematical rules and
insurance provisions below. No SOA sample item, past paper, textbook exercise, worked
problem or commercial practice question is used, including in reworded form.

## Outline, format and status

- Society of Actuaries, Probability (P) Exam, fetched 2026-12-22.
  https://www.soa.org/education/exam-req/edu-exam-p-detail/
  This is the actuarial probability paper. The AWS SOA-C03 credential is a different exam.
- SOA, Exam Schedule, fetched 2026-12-22.
  https://www.soa.org/education/exam-schedule/
  Lists Exam P sittings through November 2027. The issuer search found no retirement or
  replacement notice. The schedule also identifies limited paper-based sittings.
- SOA, Updates for Exam P, fetched 2026-12-22.
  https://www.soa.org/education/exam-req/syllabus-study-materials/edu-updates-exam-p/
  The December 1 update concerns availability of study materials. It changes no learning outcome.
- SOA, Studying for Probability (P) Exam, fetched 2026-12-22.
  https://www.soa.org/education/exam-req/edu-exam-p-detail/study
  Lists calculus prerequisites, the assigned insurance reading and the applicable syllabuses.
- SOA, Probability Exam, November 2026 syllabus, fetched 2026-12-22.
  https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-11-exam-p-syllabus.pdf
  Page 1 gives 30 questions, three hours, five choices with one correct, an exhibit for the
  normal table, unscored pilots and scaling across forms. Unanswered scored items count
  as wrong. Pages 2 to 4 give the three domains and their learning outcomes. Page 5 states
  that no particular probability textbook is required and allows supplementary reading.
  Page 7 links the SOA insurance note and normal table.
- SOA, Probability Exam, January 2027 syllabus, fetched 2026-12-22.
  https://www.soa.org/globalassets/assets/files/edu/2027/spring/syllabi/2027-01-exam-p-syllabus.pdf
  Same format, objectives, weights and readings as November 2026.
- SOA, Probability Exam, March 2027 syllabus, fetched 2026-12-22.
  https://www.soa.org/globalassets/assets/files/edu/2027/spring/syllabi/2027-03-exam-p-syllabus.pdf
  Only the sitting date changes in the extracted text of the three editions.

### Practice blueprint

The domain midpoints are 26.5%, 47% and 26.5%. Multiplying by the real test length
of 30 and allocating the two remaining places by largest remainder gives 8, 14 and 8.

| SOA outcome group | Issuer range | Per test | Pool | Training set |
| --- | --- | ---: | ---: | --- |
| 1. General probability | 23% to 30% | 8 | 32 | GEN |
| 2. Univariate random variables | 44% to 50% | 14 | 56 | DSC 28 and CON 28 |
| 3. Multivariate random variables | 23% to 30% | 8 | 32 | MUL |

The middle split is a practice design choice. Each of four tests takes seven questions
from each of the two univariate sets. This keeps the other two domains intact and gives
four sets plus four tests. The four-choice practice engine reports raw results for all 30
items. It omits the SOA's fifth choice, timed testing interface, pilot items, table viewer,
and statistical scaling. The syllabus supplies no fixed raw passing percentage, so
`passPct` is null. The bank does not test dates, registration, cost or scoring rules.

## Insurance and reference table

- SOA Education and Examination Committee, Anderson and Brown, Risk and Insurance
  (2005, still linked for all three sittings), fetched 2026-12-22.
  https://www.soa.org/globalassets/assets/files/edu/p-21-05.pdf
  **SOA Risk** in facts.py. Section III, p. 4, gives the coefficient of variation and
  the mean and variance of independent pooled losses. Section VI, pp. 7 to 9, covers
  deductibles, percentages paid, limits and the distinction between losses and payments.
  Section VII, p. 9, explains why fixed policy terms matter under inflation. Any payment
  formula specifies the assumed order of operations and whose share the percentage is.
- SOA, Exam P General Information, table revision dated April 29, 2021, fetched 2026-12-22.
  https://www.soa.org/globalassets/assets/files/edu/2021/p-1-table-rev-4-29-21.pdf
  Page 1 defines the left-tail convention and notation. Page 2 gives standard normal
  probabilities to four decimal places. Supply any table inputs needed in practice.

## Probability texts

The SOA specifies the mathematics and permits a choice of texts. These open university
texts and the NIST handbook supply the operative formulas. Citations to the books use
printed page numbers. For formula layout, read the rendered page as well as its text
because extraction can flatten fractions and exponents.

- **GS**. Grinstead and Snell's Introduction to Probability, Dartmouth College,
  CHANCE Project version of July 4, 2006, fetched 2026-12-22.
  https://math.dartmouth.edu/~prob/prob/prob.pdf
  Sections 1.2, 3.1, 3.2 and 4.1 cover probability laws, counting, conditioning,
  independence, joint masses and Bayes' formula. Sections 2.2, 5.1 and 5.2 give
  density and distribution rules and the named discrete and continuous models.
  Sections 6.1 to 6.3 give moments, conditioning and transformations. Section 7.1
  covers integer sums. Page 396 supplies the normal sum identity only. Moment
  generating functions are outside the practice scope. Here the book's discrete
  distribution function m denotes a mass function. F in the bank denotes a CDF.
- **RT**. Kemal Gürsoy, Melike Baykal-Gürsoy and Ayse Gürsoy, An Introduction to
  Probability and Statistics, Rutgers University, June 23, 2015, fetched 2026-12-22.
  https://sites.rutgers.edu/kemal-gursoy/wp-content/uploads/sites/294/2020/06/GursoyStatBookUpdate.pdf
  Sections 2.1 to 2.6 give event bounds, the chain rule, mass and density calculations,
  expectations and distribution formulas. Sections 3.2, 3.4 to 3.6, 3.10 and 3.14
  cover the joint CDF, extrema, covariance, correlation, conditional masses, moments
  and the central limit theorem. Section 7.1, p. 150, gives continuous quantiles.
  Pages 42 to 44 distinguish failures before a success from trials through a success.
  Page 52 uses a gamma rate. Restrict its exponential-sum representation to positive
  integer shapes. Conditional masses require a positive conditioning probability.
- **PU**. Anirban DasGupta, Finite Sample Theory of Order Statistics and Extremes,
  Purdue University, chapter 6, fetched 2026-12-22.
  https://www.stat.purdue.edu/~dasgupta/orderstats.pdf
  Definition 6.1 and Theorems 6.1 and 6.2 on pp. 189 to 193 give rank conventions,
  the full joint density and the joint density of the extremes. Page 194 gives the
  beta law for a uniform rank. Use the density formulas only with independent
  observations sharing a common density.

## NIST distribution formulas

**NIST** denotes the NIST/SEMATECH e-Handbook of Statistical Methods. The entries
below are specific sections of its Gallery of Distributions.

- 1.3.6.6.1, Normal Distribution, fetched 2026-12-22.
  https://www.itl.nist.gov/div898/handbook/eda/section3/eda3661.htm
  Normal density, positive standard deviation as scale and standard normal parameters.
- 1.3.6.6.2, Uniform Distribution, fetched 2026-12-22.
  https://www.itl.nist.gov/div898/handbook/eda/section3/eda3662.htm
  Density, midpoint, and variance from the squared standard deviation.
- 1.3.6.6.7, Exponential Distribution, fetched 2026-12-22.
  https://www.itl.nist.gov/div898/handbook/eda/section3/eda3667.htm
  Survival function, mean and standard deviation using positive scale and zero location.
- 1.3.6.6.11, Gamma Distribution, fetched 2026-12-22.
  https://www.itl.nist.gov/div898/handbook/eda/section3/eda366b.htm
  Shape, scale and moments for the standard case of unit scale and zero location.
- 1.3.6.6.17, Beta Distribution, fetched 2026-12-22.
  https://www.itl.nist.gov/div898/handbook/eda/section3/eda366h.htm
  Standard density and moments on the unit interval, including the conditions for an interior mode.
- 1.3.6.6.18, Binomial Distribution, fetched 2026-12-22.
  https://www.itl.nist.gov/div898/handbook/eda/section3/eda366i.htm
  Probability mass function, mean, mode interval and standard deviation.
- 1.3.6.6.19, Poisson Distribution, fetched 2026-12-22.
  https://www.itl.nist.gov/div898/handbook/eda/section3/eda366j.htm
  Probability mass function, interpretation of the mean, mode and standard deviation.

No question depends on the inaccessible Penn State course or UCLA lecture notes.
The bank omits continuous bivariate density calculations outside the stated
order-statistic and normal-combination outcomes, as well as inference, estimation
and distribution fitting.
