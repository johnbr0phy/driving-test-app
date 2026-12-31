from math import sqrt

Q = [
    # Form 1
    (
        "Powder passes a 900 μm sieve and stays on a 400 μm sieve. What geometric mean size represents this fraction?",
        "600 μm", ["650 μm", "500 μm", "250 μm"],
        "Multiply the two bounding openings and take the square root. The result is √(900 × 400) = 600 μm. Averaging the openings arithmetically would give 650 μm.",
        "F133 UAF AMIT 135 lesson 3 mean particle sizes",
    ),
    (
        "Which motion marks the onset of critical speed in a rotating ball mill?",
        "Media stay against the shell across the top", ["Media fall across the open center in arcs", "Media roll down the exposed charge surface", "Media slide back along the lower shell"],
        "At critical speed the grinding media start following the shell through the highest point. Below that threshold, falling or cascading motion contributes to grinding.",
        "F137 UAF AMIT 135 lesson 7 critical rotational speed",
    ),
    # Form 2
    (
        "Of a 500 g sample, 78% passes 2 mm and 32% passes 1 mm. What mass lies between the sieves?",
        "230 g", ["270 g", "160 g", "390 g"],
        "The 2 mm passing fraction includes everything that passed 1 mm. Subtract 32% from 78% to get 46%, then multiply by 500 g to obtain 230 g.",
        "F134 UAF AMIT 135 lesson 3 sieve analysis, cumulative fractions",
    ),
    (
        "A mill drawing 480 kW net treats 80 t/h of slurry at 75% solids by mass. What is the specific grinding energy?",
        "8.0 kWh per dry tonne", ["6.0 kWh per dry tonne", "4.5 kWh per dry tonne", "24.0 kWh per dry tonne"],
        "The dry feed is 80 × 0.75 = 60 t/h. Net power divided by dry throughput gives 480/60 = 8 kWh per dry tonne. Using wet throughput gives 6.",
        "F138 UAF AMIT 135 lesson 6 mill sizing",
    ),
    # Form 3
    (
        "A woven screen has square openings 1.5 mm wide and wires 0.5 mm thick. What percentage of its area is open?",
        "56.25%", ["75.00%", "43.75%", "6.25%"],
        "One repeating square is 1.5 + 0.5 = 2 mm on a side. The open fraction is (1.5/2)² = 0.5625. The unsquared ratio describes a length fraction.",
        "F135 UAF AMIT 145 lesson 1 screening probability",
    ),
    (
        "In a classifying hydrocyclone, which particles normally follow the outer spiral, and where do they leave?",
        "Coarser particles through the apex", ["Finer particles through the apex", "Coarser particles through the vortex finder", "Finer particles through the vortex finder"],
        "Coarser particles follow the downward flow near the cyclone wall and leave through the apex. The ascending inner flow carries finer particles to the vortex finder.",
        "F139 UAF AMIT 145 lesson 2 cyclone fundamentals",
    ),
    # Form 4
    ("An inclined screen runs below capacity. Within its normal operating range, how does reducing slope typically affect capacity and separation?",
     "Lower capacity and better separation",
     ["Higher capacity and better separation", "Lower capacity and poorer separation", "Higher capacity and poorer separation"],
     "A flatter deck slows the solids. The extra time gives undersize particles more opportunities to pass through, but less material travels across the deck per unit time.",
     "F136 UAF AMIT 145 lesson 1 vibrating screens, inclination"),
    (
        "An uncorrected cyclone partition curve gives a cut size of 80 μm. What does that value describe?",
        "Equal outlet probabilities for particles of that size", ["Equal solids mass rates in the two outlets", "Median size of the particles entering the cyclone", "Median size of the particles leaving in the overflow"],
        "The cut size refers to a particular size class. A particle in that class has a 50% chance of reaching either outlet, regardless of the feed's overall median size.",
        "F234 UAF AMIT 145 lesson 2 design, cut size",
    ),
]

CHECKS = [
    (sqrt(900*400), 600),  # F133
    (round((.78-.32)*500), 230),  # F134
    (100*(1.5/2)**2, 56.25),  # F135
    (480/(80*.75), 8),  # F138
]
