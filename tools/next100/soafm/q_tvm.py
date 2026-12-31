Q = [
    ("Interest is 4% effective for six years, then 10% nominal compounded quarterly. Debts of 6,000 at year 4 and 20,000 at year 12 are replaced by equal payments now and at year 6. How much is each payment?",
     "USD 7,746",
     ["USD 9,842", "USD 10,478", "USD 6,540"],
     "Growth over the first six years is 1.04^6 = 1.265319, and over the next 24 quarters it is 1.025^24 = 1.808726. Today the debts are worth 6,000/1.04^4 + 20,000/(1.265319 x 1.808726) = 13,867.73. The two payments are worth 1 + 1/1.265319 = 1.790315 per unit, so each is 13,867.73/1.790315 = 7,746.",
     "F003 FM 1(d), N p.1 Current Value, D (2.1) and F004 successive rates, F007 nominal rate"),
    ("What nominal annual discount rate convertible quarterly equals 9% nominal annual interest compounded monthly?",
     "8.867% nominal", ["8.802% nominal", "8.707% nominal", "8.526% nominal"],
     "Three monthly periods make a quarter. The quarterly discount is 1 - (1 + 0.09/12)^(-3), so multiplying by four gives 8.867%.",
     "F009 FM 1(c), C pp.6-8, N p.1"),
    ("With force δ(t) = 0.02 + 0.003t, what is 3,200 deposited at t=2 worth at t=7?",
     "USD 3,783.50", ["USD 3,671.69", "USD 3,928.08", "USD 3,773.14"],
     "Integrate the force from 2 to 7, keeping t on the original timeline. The integral is 0.02(5) + 0.0015(49 - 4) = 0.1675, giving 3,200 exp(0.1675) = 3,783.50.",
     "F012 FM 1(b), N p.1 Force, D Appendix C p.14, limit of successive constant forces"),
    ("One deposit grows to 5,760 after three years and 6,800 after eight. What annual simple interest rate applies?",
     "4.050% per year", ["3.611% per year", "3.375% per year", "3.892% per year"],
     "The annual interest is (6,800 - 5,760)/5 = 208. Subtract the first three years of interest from 5,760 to recover the original principal of 5,136. The rate is 208/5,136 = 4.050%.",
     "F005 FM 1(b), N p.2 Simple interest"),
    ("A bank quotes 7.2% nominal annual discount convertible monthly. What is the effective six-month interest rate?",
     "3.677% per half-year", ["3.654% per half-year", "3.546% per half-year", "3.600% per half-year"],
     "The monthly discount factor is 1 - 0.072/12 = 0.994. Invert six months of discounting to get the growth factor, so the interest rate is 0.994^(-6) - 1 = 3.677%.",
     "F008 FM 1(c), N p.1, C pp.7-8"),
    ("For accumulation function a(t) = 1 + 0.05t + 0.002t², what is the force of interest at year 6?",
     "5.394% per year", ["5.539% per year", "5.413% per year", "6.200% per year"],
     "The force is the instantaneous growth rate a'(t)/a(t). At 6 the slope is 0.074 and the accumulation factor is 1.372, giving 5.394%.",
     "F013 FM 1(a,b), N p.1 Force, D Appendix C p.14, derivative of ln a(t)"),
    ("A deposit grows to 18,000 after three years at 4% annually and two more at 9%. What was deposited?",
     "USD 13,468.51",
     ["USD 13,450.65", "USD 12,850.69", "USD 13,846.15"],
     "Undo both stages of compound growth. Divide 18,000 by (1.04)^3(1.09)^2 to get 13,468.51. Averaging the rates first changes the final growth factor.",
     "F004 FM 1(b,d), D (2.1) applied over successive intervals"),
    ("At 8.4% nominal annual interest compounded quarterly, what effective interest rate applies over nine months?",
     "6.433% over nine months", ["6.479% over nine months", "6.501% over nine months", "6.236% over nine months"],
     "A quarter earns 0.084/4 = 0.021. Nine months span three quarters, so compound growth gives (1.021)^3 - 1 = 6.433%.",
     "F007 FM 1(c), C pp.6-7,12, D (2.1)"),
    ("A constant annual force of 0.084 is equivalent to what nominal annual discount rate convertible semiannually?",
     "8.226% nominal", ["8.057% nominal", "8.312% nominal", "7.905% nominal"],
     "The half-year discount factor is exp(-0.084/2). Twice the corresponding half-year discount gives 2[1 - exp(-0.042)] = 8.226%.",
     "F014 FM 1(c), N p.1, C pp.7-8, D Appendix C p.14"),
    ("Deposits of 3,000 now and 1,800 at year 2 reach 6,220 at year 6. What annual simple interest rate applies?",
     "5.635% per year", ["4.931% per year", "5.259% per year", "5.917% per year"],
     "The total interest is 6,220 - 4,800 = 1,420. Only the first deposit earns six years of interest, so divide 1,420 by 3,000(6) + 1,800(4) to get 5.635%.",
     "F001 FM 1(b,d), N p.2 Simple interest"),
    ("A 10,000 loan is fully repaid by payments of 6,000 at year 2 and 7,000 at year 4. What annual effective discount rate does the loan charge?",
     "8.285% per year",
     ["9.033% per year", "15.883% per year", "18.882% per year"],
     "Let w be the two-year discount factor. Then 7,000w^2 + 6,000w = 10,000, whose positive root is w = 0.841171. One year's factor is its square root, 0.917154, so the annual discount rate is 1 - 0.917154 = 8.285%. The matching effective interest rate would be 9.033%.",
     "F006 FM 1(c), N p.1 discount definitions, C pp.5-6 and F003 equation of value"),
    ("What constant annual force of interest matches 7.8% nominal annual interest compounded every two months?",
     "7.750% per year", ["7.725% per year", "7.511% per year", "7.652% per year"],
     "There are six two-month periods per year. Take the natural logarithm of annual growth to get 6 ln(1.013) = 7.750%.",
     "F011 FM 1(c), N p.1, C pp.6-7, D Appendix C p.14"),
]

# Keys recomputed from the stem data: (computed, expected).

# Keys recomputed from the stem data: (computed, expected).

# Keys recomputed from the stem data: (computed, expected).

# Keys recomputed from the stem data: (computed, expected).

# Keys recomputed from the stem data: (computed, expected).

# Keys recomputed from the stem data: (computed, expected).
CHECKS = [
    (round((6000 / 1.04**4 + 20000 / (1.04**6 * 1.025**24)) / (1 + 1.04**-6)), 7746),  # TVM-001
    (round(100 * (1 - (((6000**2 + 4 * 7000 * 10000)**0.5 - 6000) / 14000)**0.5), 3), 8.285),  # TVM-011
]
