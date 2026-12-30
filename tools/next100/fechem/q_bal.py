Q = [
    # Form 1
    (
        "A mixer blends 30 lb/h of 12 wt% brine with 70 lb/h of 4 wt% brine. What concentration leaves?",
        "6.4 wt% salt", ["8.0 wt% salt", "9.6 wt% salt", "3.6 wt% salt"],
        "The two streams supply 30 × 0.12 = 3.6 and 70 × 0.04 = 2.8 lb/h of salt. Together they deliver 6.4 lb/h in 100 lb/h of brine. A simple average would give both streams equal weight.",
        "F081 LearnChemE Material balances equations, Foundations 6 mixer balance",
    ),
    ("Water at 80 mg/L bypasses treatment and mixes with treated water at 20 mg/L. For additive volumes, what bypass fraction gives 35 mg/L?",
     "25% of product flow",
     ["75% of product flow", "44% of product flow", "57% of product flow"],
     "The target is 15 mg/L above the treated stream. Divide by the 60 mg/L difference between the streams to get 0.25 of the final volume from the bypass.",
     "F085 Foundations 6, LearnChemE Material balances equations splitter and mixer"),
    (
        "A vessel starts at 50 kg. Net inflow rises linearly from 2 to 6 kg/min over 5 minutes. What mass remains?",
        "70 kg", ["80 kg", "60 kg", "90 kg"],
        "The average net rate over the linear ramp is (2 + 6)/2 = 4 kg/min. The vessel gains 20 kg in five minutes. Adding the initial inventory gives 70 kg.",
        "F089 LearnChemE Transient material balances equations total inventory",
    ),
    (
        "An insulated horizontal nozzle accelerates steady flow from 100 to 300 m/s. What is the specific enthalpy change?",
        "−40 kJ/kg", ["+40 kJ/kg", "−20 kJ/kg", "+20 kJ/kg"],
        "Kinetic energy rises by (300² − 100²)/2 = 40,000 J/kg. The nozzle supplies that increase through an equal enthalpy drop. Squaring the speed difference would give only 20 kJ/kg.",
        "F093 Yan 5.3 adiabatic nozzles",
    ),
    (
        "In a closed batch, 3A → 2B increases B by 8 mol. How does A change?",
        "Loss of 12 mol", ["Gain of 12 mol", "Loss of 5.33 mol", "Gain of 5.33 mol"],
        "The increase in B corresponds to an extent of 8/2 = 4 mol. Multiply by A's signed coefficient of −3 to get −12 mol. The opposite sign would indicate formation.",
        "F097 Foundations 11 extent of reaction",
    ),
    # Form 2
    (
        "Evaporating water concentrates 600 kg/h of 15 wt% sugar solution to 45 wt%. What steady vapor rate results?",
        "400 kg/h", ["200 kg/h", "510 kg/h", "180 kg/h"],
        "The feed contains 90 kg/h of sugar. All of it leaves in 90/0.45 = 200 kg/h of syrup. Subtract this liquid rate from the feed to obtain 400 kg/h of water vapor.",
        "F082 LearnChemE Material balances equations conserved solute",
    ),
    ("Inert gas enters at 6 mol/min and exits only via a purge containing 15 mol% inert. What steady purge rate suffices?",
     "40 mol/min",
     ["34 mol/min", "0.90 mol/min", "7.06 mol/min"],
     "The purge must remove all 6 mol/min of incoming inert. If its total rate is P, then 0.15P = 6, giving 40 mol/min. Subtracting the inert from 40 leaves just the other gases.",
     "F086 LearnChemE Purge equations, LearnChemE Purge key points split and overall balances"),
    (
        "A perfectly mixed tank holds 45 g salt in 150 L. What salt rate leaves at 12 L/min?",
        "3.6 g/min", ["0.3 g/min", "3.33 g/min", "40 g/min"],
        "Perfect mixing gives an outlet concentration of 45/150 = 0.30 g/L. Multiplying by 12 L/min gives a salt mass rate of 3.6 g/min.",
        "F090 Foundations 41 well-mixed component balance",
    ),
    (
        "Vaporizing 2 kg requires 80 kJ/kg sensible heat and 320 kJ/kg latent heat. What total heat is needed?",
        "800 kJ", ["640 kJ", "480 kJ", "400 kJ"],
        "Each kilogram needs the sensible and latent contributions, or 80 + 320 = 400 kJ/kg. For two kilograms the total is 800 kJ. Using just latent heat omits the warmup.",
        "F094 Foundations 35 phase change and heat capacity",
    ),
    (
        "For 3A + 2B → C, feed contains 10 mol A and 9 mol B. Which reactant limits the reaction, and at what extent?",
        "A at 3.33 mol", ["B at 4.50 mol", "A at 5.00 mol", "B at 3.00 mol"],
        "A permits 10/3 = 3.33 mol of reaction and B permits 9/2 = 4.50 mol. A runs out first even though the initial amount of B is smaller.",
        "F098 Foundations 36, Chemistry 2e 4.4 limiting reagent",
    ),
    # Form 3
    (
        "A steady separator handles three nonreacting components. After writing three component balances, what does a total mass balance add?",
        "A check on the existing equations", ["A fourth independent constraint", "A relation fixing the product split", "A separate equation for feed composition"],
        "Adding the three component balances produces the total balance. It can reveal an arithmetic mistake, but it supplies no additional independent information.",
        "F220 LearnChemE Material balances key points independent balances",
    ),
    (
        "A mixer receives 315 kg/h in total. Return flow is 2.5 times fresh feed. What flow returns?",
        "225 kg/h", ["90 kg/h", "126 kg/h", "189 kg/h"],
        "The two streams total 3.5 times the fresh flow. Fresh feed is 315/3.5 = 90 kg/h, so the return flow is 315 − 90 = 225 kg/h.",
        "F087 LearnChemE Recycle equations recycle ratio",
    ),
    (
        "A species enters at 18 mol/min and leaves at 11 mol/min. Reaction consumes 9 mol/min. How does inventory change?",
        "Falls by 2 mol/min", ["Rises by 2 mol/min", "Rises by 16 mol/min", "Falls by 16 mol/min"],
        "The flow imbalance adds 18 − 11 = 7 mol/min before reaction. Consumption removes 9 mol/min, leaving a net change of −2 mol/min.",
        "F091 LearnChemE Transient material balances equations, Foundations 39 species balance",
    ),
    (
        "A 2 kg/s stream loses 90 kJ/kg. If all that heat goes to 3 kg/s of coolant, what specific enthalpy increase follows?",
        "60 kJ/kg", ["135 kJ/kg", "180 kJ/kg", "45 kJ/kg"],
        "The hot stream releases 2 × 90 = 180 kW. The same rate reaches the cold stream, giving 180/3 = 60 kJ/kg when changes in motion and elevation are negligible.",
        "F095 Yan 5.3 mixing chambers and heat exchangers",
    ),
    (
        "A steady reactor combines two elements into one compound. Which molar quantity must match across its boundary?",
        "Flow of atoms of each element", ["Combined flow of all molecules", "Flow of each molecular species", "Flow of unreacted molecules"],
        "Chemical reactions redistribute atoms without changing the amount of each element. Molecules can combine or split, so total molecular flow may change.",
        "F099 LearnChemE Reactive balances key points atomic species balance",
    ),
    # Form 4
    (
        "Feed contains 20% mineral by mass in 500 kg. Concentrate contains 60% in 120 kg. What is recovery?",
        "72% recovery", ["24% recovery", "60% recovery", "28% recovery"],
        "The concentrate contains 120 × 0.60 = 72 kg of mineral. The feed contained 500 × 0.20 = 100 kg, giving 72% recovery. The total mass yield is only 24%.",
        "F084 UAF AMIT 135 lesson 2, Lamm and Jarboe 1 component recovery and split fraction",
    ),
    ("A steady process converts 50% per pass. Of 80 mol/h fresh A, 12 mol/h escapes unreacted. What is overall conversion?",
     "85% conversion",
     ["50% conversion", "68% conversion", "92% conversion"],
     "Across the whole steady process, 80 − 12 = 68 mol/h of A reacts. Dividing 68 by 80 gives 85%. The per-pass figure uses a different boundary.",
     "F088 LearnChemE Recycle equations conversion bases"),
    (
        "A straight-sided tank of area 4 m² gains water at 20 L/s net. How fast does the level rise?",
        "5 mm/s", ["80 mm/s", "0.2 mm/s", "20 mm/s"],
        "The net inflow equals 0.020 m³/s. Dividing by the area gives 0.005 m/s, or 5 mm/s. Multiplying by area reverses the geometric relation.",
        "F092 Foundations 40 level balance",
    ),
    (
        "For 2A → B, ΔH = −75 kJ per mole of reaction. What enthalpy change accompanies consuming 6 mol A?",
        "−225 kJ", ["+225 kJ", "−450 kJ", "+450 kJ"],
        "Each mole of reaction uses two moles of A. The extent is 6/2 = 3 mol, so the enthalpy change is 3 × (−75) = −225 kJ. The negative sign denotes an exothermic reaction.",
        "F096 Foundations 36 reaction extent and energy",
    ),
    (
        "Extents are 5 mol for A → 2B and 7 mol for B → C. How does B change?",
        "Gain of 3 mol", ["Loss of 3 mol", "Gain of 2 mol", "Loss of 2 mol"],
        "The first reaction makes 2 × 5 = 10 mol of B. The second consumes 7 mol, so B increases by 3 mol. Subtracting the extents directly ignores B's coefficient in the first reaction.",
        "F100 LearnChemE Reactive balances key points, Foundations 11 multiple reactions",
    ),
]

CHECKS = [
    (round(30*.12+70*.04,1), 6.4),  # F081
    (600-600*.15/.45, 400),  # F082
    (120*.6/(500*.2)*100, 72),  # F084
    ((35-20)/(80-20), .25),  # F085
    (6/.15, 40),  # F086
    (315-315/3.5, 225),  # F087
    ((80-12)/80*100, 85),  # F088
    (50+(2+6)*5/2, 70),  # F089
    (round(45/150*12,1), 3.6),  # F090
    (18-11-9, -2),  # F091
    (20/4, 5),  # F092
    ((100**2-300**2)/2000, -40),  # F093
    (2*(80+320), 800),  # F094
    (2*90/3, 60),  # F095
    (6/2*-75, -225),  # F096
    (8/2*-3, -12),  # F097
    (round(min(10/3,9/2),2), 3.33),  # F098
    (2*5-7, 3),  # F100
]
