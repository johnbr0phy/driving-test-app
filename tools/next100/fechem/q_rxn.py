from math import log

Q = [
    # Form 1
    (
        "Quadrupling one reactant concentration alone increases the initial rate eightfold. What is that reactant's power-law order?",
        "1.50", ["0.67", "2.00", "0.50"],
        "For order n, the rate ratio is 4ⁿ = 8. Taking logarithms gives n = ln(8)/ln(4) = 1.5. Dividing the two ratios directly would give 2.",
        "F141 Foundations 13 initial rates",
    ),
    ("An Arrhenius plot of ln(k) against 1/T has slope −6000 K. With R = 8.314 J/(mol·K), what is the activation energy?",
     "49.9 kJ/mol",
     ["72.2 kJ/mol", "21.7 kJ/mol", "6.0 kJ/mol"],
     "The slope is −Ea/R when the vertical axis uses natural logarithms. Multiplying 6000 by 8.314 gives 49,884 J/mol, or 49.9 kJ/mol. A base-ten correction is unnecessary.",
     "F145 Foundations 16 Arrhenius plot"),
    (
        "A steady ideal CSTR consumes 12 of 18 mol/min fed. At 0.40 mol/(L·min) disappearance, what volume is needed?",
        "30 L", ["15 L", "45 L", "60 L"],
        "The feed is 18 mol/min, of which 12 mol/min reacts. Divide by its disappearance rate at outlet conditions to get 12/0.40 = 30 L. Using the entire feed assumes complete conversion.",
        "F149 Fogler 7e ch. 2 CSTR design equation",
    ),
    # Form 2
    (
        "In a constant-volume batch, 1/C rises linearly from 2 to 6 L/mol over 8 minutes. Which rate law fits?",
        "Second order with k = 0.50 L/(mol·min)", ["Second order with k = 0.75 L/(mol·min)", "First order with k = 0.50 min⁻¹", "First order with k = 0.75 min⁻¹"],
        "A straight reciprocal concentration plot identifies second-order disappearance. Its slope is (6 − 2)/8 = 0.50 L/(mol·min). Dividing the final ordinate by time ignores the intercept.",
        "F142 Foundations 14 second-order integrated law",
    ),
    ("Reaction I is elementary and reaction II is multistep. Both have stoichiometry 2A + B → C. Where is third order guaranteed?",
     "Reaction I alone",
     ["Reaction II alone", "Both reactions", "Neither reaction"],
     "Three reacting particles take part in the elementary event, so its forward rate has total order three. The net equation of a multistep reaction cannot establish its rate law.",
     "F146 Foundations 17 reaction order and molecularity"),
    (
        "As conversion rises from 0.2 to 0.6, F₀/(−r) rises linearly from 10 to 30 L. What plug-flow volume is needed?",
        "8.0 L", ["4.0 L", "12.0 L", "16.0 L"],
        "Plug-flow volume is the area under the curve. The interval is 0.6 − 0.2 = 0.4 wide, so the trapezoid has area 0.4 × (10 + 30)/2 = 8 L. Using the exit height alone gives 12 L.",
        "F150 Fogler 7e ch. 2 plug flow and Levenspiel plots",
    ),
    # Form 3
    (
        "A first-order decay leaves 12.5% after 24 minutes. What constant rate coefficient fits these data?",
        "0.0866 min⁻¹", ["0.0289 min⁻¹", "0.0376 min⁻¹", "0.0056 min⁻¹"],
        "One eighth remains after three half-lives, so each half-life lasts 8 minutes. The coefficient is ln(2)/8 = 0.0866 min⁻¹. Using 24 minutes as one half-life gives a third of that value.",
        "F143 Foundations 14 first-order half-life",
    ),
    ("An intermediate forms at 0.40 mol/(L·s) and disappears at 5 s⁻¹ times its concentration. What does steady-state approximation predict?",
     "0.080 mol/L",
     ["0.000 mol/L", "2.000 mol/L", "0.200 mol/L"],
     "Balance formation and consumption to obtain 0.40 = 5[I]. The resulting concentration is 0.080 mol/L. It is the net accumulation rate that is approximately zero.",
     "F147 Foundations 18 steady-state approximation"),
    (
        "A 900 L reactor takes in 60 L/min of gas and discharges 90 L/min. What is the space time?",
        "15 minutes", ["10 minutes", "12 minutes", "30 minutes"],
        "Space time uses the inlet flow, giving 900/60 = 15 minutes. Using the larger exit flow would give 10 minutes despite the same feed conditions.",
        "F151 Fogler 7e ch. 2 space time",
    ),
    # Form 4
    (
        "A rate law is k[A][B]². With B held in large excess, which apparent law and coefficient apply?",
        "First order in A with k′ = k[B]²", ["First order in A with k′ = k[B]", "Second order in A with k′ = k[B]", "Second order in A with k′ = k[B]²"],
        "The concentration of B barely changes, so the entire factor k[B]² becomes the apparent rate coefficient. The power of A stays one.",
        "F144 Foundations 13 isolation method",
    ),
    (
        "A catalyst speeds up a reversible reaction at fixed temperature. How do the activation barrier and equilibrium constant change?",
        "Lower barrier and unchanged constant", ["Lower barrier and larger constant", "Unchanged barrier and larger constant", "Unchanged barrier and unchanged constant"],
        "Catalysis offers a route with a lower activation barrier. It speeds approach to equilibrium while leaving the equilibrium constant at that temperature unchanged.",
        "F148 Foundations 16, Chemistry 2e 12.7 catalysts and equilibrium",
    ),
    ("Parallel reactions form P at 9 and Q at 6 mol/(L·s). What is the instantaneous selectivity of Q relative to P?",
     "0.67 mol Q/mol P",
     ["1.50 mol Q/mol P", "0.60 mol Q/mol P", "0.40 mol Q/mol P"],
     "Divide the formation rate of Q by the competing rate of P. The ratio is 6/9, about 0.67. Using their sum in the denominator would give a product fraction.",
     "F152 Fogler 7e ch. 8 selectivity and yield"),
]

CHECKS = [
    (round(log(8)/log(4),2), 1.5),  # F141
    ((6-2)/8, 0.5),  # F142
    (round(log(2)/8,4), 0.0866),  # F143
    (round(6000*8.314/1000,1), 49.9),  # F145
    (.4/5, .08),  # F147
    ((18-6)/.4, 30),  # F149
    (round((.6-.2)*(10+30)/2,1), 8),  # F150
    (900/60, 15),  # F151
    (round(6/9,2), .67),  # F152
]
