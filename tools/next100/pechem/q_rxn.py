import math

Q = [
    # Form 1
    ("Tripling A alone multiplies initial rate by 5.20. What power of A fits this rate law?",
     "1.5",
     ["1.2", "1.7", "2.0"],
     "The initial-rate ratio is three raised to the order. Divide ln(5.20) by ln(3) to get about 1.5.",
     "F089 d8 Chapter 13, initial rates"),
    ("Plotting ln(k) against 1/T gives slope -6,000 K. With R = 8.314 J/(mol·K), what's Arrhenius activation energy?",
     "49.9 kJ per mol",
     ["72.2 kJ per mol", "114.9 kJ per mol", "24.9 kJ per mol"],
     "The slope equals -Ea/R. Multiply 6,000 by 8.314 and convert joules to kilojoules.",
     "F093 d10 Chapter 16, linear form"),
    ("The gas-phase reaction A → 2B is first order in A with k = 0.50 min⁻¹. Feed of 60 mol% A and 40 mol% inert enters a CSTR at 4.0 m³/min. Temperature and pressure stay constant. What volume gives 70% conversion?",
     "26.5 m³",
     ["9.6 m³", "18.7 m³", "31.7 m³"],
     "Each mole of A adds one net mole, so gas volume grows by 0.60 × 0.70 = 42%. Outlet concentration of A is 0.30/1.42 = 0.2113 of the inlet value. Volume is 4.0 × 0.70/(0.50 × 0.2113) = 26.5 m³. Ignoring expansion gives 18.7 m³.",
     "F097 d52 Chapter 2, space time and F098 d52 Chapter 2, CSTR design equation"),
    ("In constant-density plug flow, irreversible first-order decay has k = 0.3 min⁻¹. What space time gives 90% conversion?",
     "7.68 minutes",
     ["3.00 minutes", "30.0 minutes", "3.33 minutes"],
     "The residual fraction is 0.10. The required time is -ln(0.10)/0.3 = 7.68 min.",
     "F101 d52 Chapter 2, PFR equation and d53 Chapter 8 and d9 Chapter 14"),
    ("Desired and waste products form at 12 and 4 mol/s. Outlet flows are 18 and 9 mol/s. What's instantaneous selectivity?",
     "3",
     ["2", "1.5", "4.5"],
     "Instantaneous selectivity compares current formation rates. The ratio of 12 to 4 differs from the outlet ratio of 18 to 9.",
     "F105 d53 Chapter 8, instantaneous versus overall selectivity"),
    # Form 2
    ("Rate is k[A]²[B] in mol/(L·s). Which units must k have?",
     "L²/(mol²·s)",
     ["L/(mol·s)", "mol²/(L²·s)", "mol/(L·s)"],
     "Concentration appears to the third power. Dividing concentration per second by concentration cubed leaves inverse concentration squared per second.",
     "F090 C12 Chapter 12, rate law units"),
    ("In k = AT² exp(-B/T), T doubles and the exponential factor triples. How does k change?",
     "Twelvefold increase",
     ["Sixfold increase", "Ninefold increase", "Eighteenfold increase"],
     "Doubling absolute temperature multiplies the squared factor by four. Multiplying by the exponential ratio of three gives twelve.",
     "F094 rate Modified Arrhenius rate expression"),
    ("Liquids A and B react one to one at rate k[A][B] with k = 0.50 L/(mol·min). The mixed feed flows at 40 L/min and contains 2.0 mol/L A and 3.0 mol/L B. What CSTR volume gives 80% conversion of A?",
     "229 liters",
     ["21 liters", "107 liters", "533 liters"],
     "The tank runs at outlet concentrations. A is 0.40 mol/L and B is 3.0 - 1.6 = 1.4 mol/L, so the rate is 0.50 × 0.40 × 1.4 = 0.28 mol/(L·min). A reacts at 40 × 1.6 = 64 mol/min, so the volume is 64/0.28 = 229 L. Using feed concentrations gives only 21 L.",
     "F098 d52 Chapter 2, CSTR design equation and d53 Chapter 8, liquid CSTR balance and d9 Chapter 14"),
    ("In plug flow, F₀/(-r) rises linearly from 4 to 10 m³ over conversion 0 to 0.6. What's reactor volume?",
     "4.2 cubic meters",
     ["6.0 cubic meters", "2.4 cubic meters", "7.0 cubic meters"],
     "Integrate the plotted ratio over conversion. The trapezoid has average height 7 m³ and width 0.6.",
     "F102 d52 Chapter 2, Levenspiel plot and numerical evaluation"),
    ("Desired and waste rates scale with [A] and [A]³ respectively. Halving [A] changes their ratio how?",
     "Multiplies by four",
     ["Multiplies by two", "Divides by four", "Divides by two"],
     "Selectivity varies as 1/[A]². Halving concentration increases this ratio by a factor of four.",
     "F106 d53 Chapter 8, parallel reactions"),
    # Form 3
    ("An irreversible first-order batch starts at 80 mol. With fixed 15-minute half-life, how much remains at 45 minutes?",
     "10 mol",
     ["20 mol", "5 mol", "26.7 mol"],
     "Three half-lives leave one eighth of the initial charge. Halving 80 successively gives 40, 20 and 10 mol.",
     "F091 d9 Chapter 14, first-order half-life"),
    ("An intermediate forms at 0.12 mol/(L·s) and disappears at 4 s⁻¹ times concentration. What's its quasi-steady concentration?",
     "0.03 mol per liter",
     ["0.48 mol per liter", "0.06 mol per liter", "0.12 mol per liter"],
     "Equate production and consumption rates after the transient. Divide 0.12 mol/(L·s) by 4 s⁻¹.",
     "F095 d12 Chapter 18, intermediate balance"),
    ("Liquid A decomposes by a first-order reaction with k = 0.15 min⁻¹. An existing 1.5 m³ CSTR receives 0.10 m³/min. What plug flow volume added downstream at the same temperature raises overall conversion to 95%?",
     "1.21 m³",
     ["0.50 m³", "2.00 m³", "3.44 m³"],
     "The tank space time is 15 min, so it leaves 1/(1 + 0.15 × 15) = 0.3077 of the A. The tubular reactor must cut that to 0.05, a ratio of 6.154. Its space time is ln(6.154)/0.15 = 12.11 min, giving 12.11 × 0.10 = 1.21 m³. A second stirred tank would need 3.44 m³.",
     "F099 d20 Chapter 41, mixed tank balance and d52 Chapter 2, conversion and CSTR equation and d53 Chapter 8 and d9 Chapter 14 and F101 d52 Chapter 2, PFR equation"),
    ("Disappearance rate falls continuously with conversion. How does single stirred-tank volume compare with ideal plug flow under matching conditions?",
     "Larger at every positive conversion",
     ["Smaller at every positive conversion", "Equal at every positive conversion", "Smaller only at low conversions"],
     "The stirred tank operates everywhere at the lowest rate in the interval. Plug flow uses higher rates upstream.",
     "F103 d52 Chapter 2, reactor sizing"),
    ("Of 80 mol A fed, 20 mol remain and 36 mol B form. What's B yield per mole of A consumed?",
     "0.60",
     ["0.45", "0.75", "0.80"],
     "The denominator is the 60 mol of A consumed. Dividing 36 by 60 gives 0.60 mol B per mole consumed.",
     "F107 d53 Chapter 8, yield"),
    # Form 4
    ("A constant-volume batch reaction is second order in A. The rate constant is 0.030 L/(mol·min) at 60°C, and the activation energy is 60 kJ/mol. At 75°C, how long does A take to fall from 2.0 to 0.20 mol/L?",
     "59 minutes",
     ["30 minutes", "150 minutes", "381 minutes"],
     "The Arrhenius factor is exp[(60,000/8.314)(1/333.15 - 1/348.15)] = 2.543, so k at 75°C is 0.0763 L/(mol·min). Reciprocal concentration must rise by 1/0.20 - 1/2.0 = 4.5 L/mol. The time is 4.5/0.0763 = 59 minutes. Keeping the 60°C constant gives 150 minutes.",
     "F092 d9 Chapter 14, second-order reactions and F093 d10 Chapter 16, linear form"),
    ("For the elementary step 2A + B → C, doubling A and halving B changes the rate by what factor?",
     "2",
     ["4", "1", "0.5"],
     "Mass action for this elementary step gives rate proportional to [A]²[B]. The multiplier is 2² × 0.5.",
     "F096 d11 Chapter 17, elementary reactions"),
    ("Two stirred tanks consume 60% then 50% of incoming A at each stage. What's overall conversion?",
     "80% conversion",
     ["70% conversion", "55% conversion", "30% conversion"],
     "The first tank passes 40% of A and the second passes half of that. Only 20% survives both.",
     "F100 d52 Chapter 2, reactors in series"),
    ("Catalyst consumes 18 mol/min uniformly at 0.6 mol/(kg·min). What's the active mass?",
     "30 kg",
     ["10.8 kg", "18 kg", "45 kg"],
     "Use the rate per catalyst mass. Total consumption divided by 0.6 mol per kilogram per minute gives 30 kg.",
     "F104 d52 Chapter 2, packed-bed balance"),
    ("During a fixed-volume batch A → B → C, what marks peak B concentration?",
     "Net production changes from positive to negative",
     ["Net production changes from negative to positive", "Formation rate is at its highest", "Consumption rate first becomes positive"],
     "The slope of B concentration is formation minus consumption. At a peak that difference passes from positive to negative.",
     "F108 d53 Chapter 8, series reaction in a batch reactor"),
]

# Keys of the multi-step items, recomputed from the stem data.
CHECKS = [
    (round(4*.7*1.42/(.5*.3),1), 26.5),  # RXN-003
    (round(64/(.5*.4*1.4)), 229),  # RXN-008
    (round(math.log(1/3.25/.05)/.15*.1,2), 1.21),  # RXN-013
    (round(4.5/(.03*math.exp(60000/8.314*(1/333.15-1/348.15)))), 59),  # RXN-016
]

# Keys of the multi-step items, recomputed from the stem data.
CHECKS = [
    (round(4*.7*1.42/(.5*.3),1), 26.5),  # RXN-003
    (round(64/(.5*.4*1.4)), 229),  # RXN-008
    (round(math.log(1/3.25/.05)/.15*.1,2), 1.21),  # RXN-013
    (round(4.5/(.03*math.exp(60000/8.314*(1/333.15-1/348.15)))), 59),  # RXN-016
]

# Keys of the multi-step items, recomputed from the stem data.
CHECKS = [
    (round(4*.7*1.42/(.5*.3),1), 26.5),  # RXN-003
    (round(64/(.5*.4*1.4)), 229),  # RXN-008
    (round(math.log(1/3.25/.05)/.15*.1,2), 1.21),  # RXN-013
    (round(4.5/(.03*math.exp(60000/8.314*(1/333.15-1/348.15)))), 59),  # RXN-016
]

# Keys of the multi-step items, recomputed from the stem data.
CHECKS = [
    (round(4*.7*1.42/(.5*.3),1), 26.5),  # RXN-003
    (round(64/(.5*.4*1.4)), 229),  # RXN-008
    (round(math.log(1/3.25/.05)/.15*.1,2), 1.21),  # RXN-013
    (round(4.5/(.03*math.exp(60000/8.314*(1/333.15-1/348.15)))), 59),  # RXN-016
]

# Keys of the multi-step items, recomputed from the stem data.
CHECKS = [
    (round(4*.7*1.42/(.5*.3),1), 26.5),  # RXN-003
    (round(64/(.5*.4*1.4)), 229),  # RXN-008
    (round(math.log(1/3.25/.05)/.15*.1,2), 1.21),  # RXN-013
    (round(4.5/(.03*math.exp(60000/8.314*(1/333.15-1/348.15)))), 59),  # RXN-016
]
