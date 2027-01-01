import math

Q = [
    # Form 1
    ("A 2 mm film spans 5 m². With D = 2×10⁻⁹ m²/s and concentration drop 40 mol/m³, what's steady equimolar diffusion rate?",
     "0.20 mmol per second",
     ["0.04 mmol per second", "0.40 mmol per second", "0.10 mmol per second"],
     "For a uniform film with constant total concentration, multiply 5 × 2×10⁻⁹ × 40 and divide by 0.002 m. This gives 0.0002 mol/s.",
     "F137 d46 Chapter 2, diffusion-based transfer and film theory Eq. 3.1"),
    ("How many actual trays provide 17 theoretical trays at 65% overall efficiency?",
     "27 trays",
     ["26 trays", "22 trays", "29 trays"],
     "Divide 17 by 0.65 to get 26.15. Meeting the separation requires rounding up to 27 actual trays.",
     "F141 d48 Chapter 4, overall efficiency"),
    ("A total condenser gives 30 kmol/h distillate at reflux ratio 1.8. With only latent cooling at 30 MJ/kmol, what's duty?",
     "700 kW",
     ["450 kW", "250 kW", "2,520 kW"],
     "Including reflux, 30 × 2.8 = 84 kmol/h condenses. The duty is 84 × 30 = 2,520 MJ/h, or 700 kW.",
     "F145 d49 Chapter 5, reflux and condenser energy demand"),
    ("A column receives 100 kmol/h of saturated liquid at 40 mol% light component. Distillate is 95 mol% light and bottoms 5 mol%. Relative volatility is 2.5 and reflux is 1.3 times minimum. With constant molar overflow, what is the overhead vapor flow?",
     "112 kmol per hour",
     ["73 kmol per hour", "95 kmol per hour", "186 kmol per hour"],
     "Distillate is 100 × (0.40 - 0.05)/(0.95 - 0.05) = 38.9 kmol/h. Vapor in equilibrium with the feed is 2.5 × 0.40/(1 + 1.5 × 0.40) = 0.625. Minimum reflux is (0.95 - 0.625)/(0.625 - 0.40) = 1.444, so actual reflux is 1.878. Overhead vapor is 2.878 × 38.9 = 112 kmol/h. Running at minimum reflux would give 95 kmol/h.",
     "F149 d49 Chapter 5, equilibrium stages and reflux and F145 d49 Chapter 5, reflux and condenser energy demand"),
    ("An RO membrane has 35 bar hydraulic and 15 bar osmotic differences. Osmotic difference rises 5 bar. What flux remains ideally?",
     "75% remains",
     ["86% remains", "67% remains", "80% remains"],
     "At fixed permeability the net driving pressure falls from 20 to 15 bar. The flux ratio is 15/20.",
     "F153 d50 Chapter 6, reverse osmosis"),
    # Form 2
    ("Mole fraction is 0.2. Diffusive flux is -3 and total molar flux +10, both in mol/(m²·s). What's stationary-frame component flux?",
     "-1 mol/(m²·s)",
     ["+1 mol/(m²·s)", "-5 mol/(m²·s)", "+7 mol/(m²·s)"],
     "Add the component share of bulk motion to its diffusive flux. The sum is -3 + 0.2 × 10 = -1.",
     "F138 d46 Chapter 2, total molar flux and Eqs. 1.1 and 1.2"),
    ("A packed scrubber removes 95% of a dilute pollutant with pure water. Equilibrium is y = 1.2x, the molar liquid-to-gas ratio is 1.8 and the overall gas-phase transfer unit height is 0.70 m. What packed height is needed?",
     "4.2 meters",
     ["1.4 meters", "2.1 meters", "3.4 meters"],
     "The equilibrium-to-operating slope ratio is 1.2/1.8 = 0.667. The logarithm's argument is (1 - 0.667) × 20 + 0.667 = 7.33, and ln(7.33) = 1.992. Transfer units are 1.992/0.333 = 5.98, so height is 5.98 × 0.70 = 4.2 m. Assuming no solute back pressure uses ln(20) and gives 2.1 m.",
     "F142 d48 Chapter 4, packed height"),
    ("A rectifying line has slope 0.75 under constant molar overflow. At distillate mole fraction 0.92, what's its intercept?",
     "0.23",
     ["0.69", "0.17", "0.25"],
     "For a total condenser, the intercept equals distillate fraction times one minus slope. Multiply 0.92 by 0.25.",
     "F146 d49 Chapter 5, rectifying operating line"),
    ("A stripping operating line has slope 1.25. Under constant molar overflow, what's the boilup-to-bottoms ratio?",
     "4",
     ["1.25", "0.25", "5"],
     "The excess of slope over one equals bottoms divided by boilup. Invert 0.25 to obtain the specified ratio.",
     "F150 d49 Chapter 5, stripping operating line"),
    ("A Langmuir adsorbent has equilibrium constant 0.25 kPa⁻¹. Which partial pressure gives half the limiting uptake?",
     "4 kPa",
     ["2 kPa", "8 kPa", "0.5 kPa"],
     "Half coverage requires the product of pressure and the equilibrium constant to equal one. Divide one by 0.25.",
     "F154 d51 Chapter 7, equilibrium isotherms"),
    # Form 3
    ("Liquid and gas rates are 90 and 60 kmol/h. With equilibrium y* = 0.75x, what's the absorption factor?",
     "2.0",
     ["1.5", "1.125", "0.5"],
     "Divide liquid molar flow by gas molar flow times the equilibrium slope. The result is 90/(60 × 0.75).",
     "F139 d48 Chapter 4, absorption and stripping factors"),
    ("A liquid extractor mixes 18 and 12 m³/h for four minutes. What's the required working volume?",
     "2.0 cubic meters",
     ["1.2 cubic meters", "0.8 cubic meters", "7.5 cubic meters"],
     "Both liquid phases occupy the mixer. Combined flow is 30 m³/h, so four minutes of residence requires 30 × 4/60 m³.",
     "F143 d47 Chapter 3, mixer sizing"),
    ("A liquid feed adds 40 kmol/h but increases downflow by 52 kmol/h on its tray. What explains the difference?",
     "Rising vapor partly condenses",
     ["Incoming feed partly vaporizes", "All feed arrives saturated", "Rising vapor flow increases above the tray"],
     "The cold liquid condenses 12 kmol/h of rising vapor to reach saturation. This condensate adds to the feed.",
     "F147 d49 Chapter 5, thermal condition"),
    ("Cake resistance reaches twice clean filter resistance. At unchanged pressure and viscosity, what flux fraction remains?",
     "One third",
     ["One half", "Two thirds", "One quarter"],
     "The cake and filter resistances add. Total resistance triples, reducing flux to a third.",
     "F151 d50 Chapter 6, filtration with cake"),
    ("Air at 3,000 m³/h, 27°C and 100 kPa carries 600 ppmv toluene (92 kg/kmol). Carbon holds 0.26 kg/kg at breakthrough and 0.08 kg/kg after regeneration. What carbon mass captures all the toluene over an 8 h cycle?",
     "295 kg",
     ["93 kg", "204 kg", "328 kg"],
     "Gas flow is 100 × 3,000/(8.314 × 300.15) = 120.2 kmol/h. Toluene is 120.2 × 0.0006 × 92 = 6.64 kg/h, or 53.1 kg in 8 h. Working capacity is 0.26 - 0.08 = 0.18 kg/kg, so 53.1/0.18 = 295 kg is needed. Ignoring the residual loading gives only 204 kg.",
     "F155 adsorb Activated carbon, adsorption capacities and F035 d13 Chapter 27, ideal mixtures"),
    # Form 4
    ("An absorber cuts a gas from 0.050 to 0.005 mol solute per mole of solute-free gas. Solute-free gas flow is 200 kmol/h. Solvent enters with 0.004 mol solute per mole of solvent. Equilibrium in mole ratios is Y = 0.80X. What solute-free solvent rate is 1.4 times the minimum?",
     "215 kmol per hour",
     ["154 kmol per hour", "202 kmol per hour", "239 kmol per hour"],
     "At minimum flow the leaving solvent is in equilibrium with the inlet gas, so X = 0.050/0.80 = 0.0625. Solute absorbed is 200 × 0.045 = 9 kmol/h. Minimum solvent is 9/(0.0625 - 0.004) = 153.8 kmol/h, and 1.4 times that is 215 kmol/h. Treating the solvent as clean gives 202 kmol/h.",
     "F140 d48 Chapter 4, minimum absorbent rate"),
    ("Scrubber pressure drop and liquid flow are monitored. Which additional EPA primary indicator assesses gas removal?",
     "Outlet liquid concentration",
     ["Inlet liquid temperature", "Inlet gas composition", "Exhaust gas velocity"],
     "The composition of liquid leaving the unit helps assess remaining absorption capacity. Pressure drop and circulation alone can miss a change in chemistry.",
     "F144 absorb Packed bed scrubbers, monitoring indicators"),
    ("A saturated two-phase feed contains 40 mol% vapor. What's the slope of its q-line?",
     "-1.50",
     ["-0.67", "+1.50", "+0.67"],
     "The liquid fraction q is 0.60. Substitution gives 0.60/(0.60 - 1) = -1.50.",
     "F148 d49 Chapter 5, feed line"),
    ("A selective layer becomes 25% thinner while driving force rises 50%. At fixed permeability, how does flux change?",
     "Rises 100%",
     ["Rises 75%", "Rises 12.5%", "Rises 50%"],
     "Flux scales directly with driving force and inversely with thickness. Divide 1.5 by 0.75.",
     "F152 d50 Chapter 6, nonporous membranes"),
    ("A separator sends 72% of incoming solute overhead. What's the overhead-to-bottoms solute flow ratio?",
     "2.57",
     ["1.39", "0.39", "3.57"],
     "The remaining 28% leaves in bottoms. Divide the overhead fraction by the bottoms fraction, 0.72/0.28.",
     "F156 d45 Chapter 1, species split metrics"),
]

# Keys of the multi-step items, recomputed from the stem data.
CHECKS = [
    (round((1.3*(.95-.625)/(.625-.4)+1)*35/.9), 112),  # MTR-004
    (round(.7*math.log(22/3)*3,1), 4.2),  # MTR-007
    (round(300000/(8.314*300.15)*6e-4*92*8/.18), 295),  # MTR-015
    (round(1.4*9/(.05/.8-.004)), 215),  # MTR-016
]

# Keys of the multi-step items, recomputed from the stem data.
CHECKS = [
    (round((1.3*(.95-.625)/(.625-.4)+1)*35/.9), 112),  # MTR-004
    (round(.7*math.log(22/3)*3,1), 4.2),  # MTR-007
    (round(300000/(8.314*300.15)*6e-4*92*8/.18), 295),  # MTR-015
    (round(1.4*9/(.05/.8-.004)), 215),  # MTR-016
]

# Keys of the multi-step items, recomputed from the stem data.
CHECKS = [
    (round((1.3*(.95-.625)/(.625-.4)+1)*35/.9), 112),  # MTR-004
    (round(.7*math.log(22/3)*3,1), 4.2),  # MTR-007
    (round(300000/(8.314*300.15)*6e-4*92*8/.18), 295),  # MTR-015
    (round(1.4*9/(.05/.8-.004)), 215),  # MTR-016
]

# Keys of the multi-step items, recomputed from the stem data.
CHECKS = [
    (round((1.3*(.95-.625)/(.625-.4)+1)*35/.9), 112),  # MTR-004
    (round(.7*math.log(22/3)*3,1), 4.2),  # MTR-007
    (round(300000/(8.314*300.15)*6e-4*92*8/.18), 295),  # MTR-015
    (round(1.4*9/(.05/.8-.004)), 215),  # MTR-016
]

# Keys of the multi-step items, recomputed from the stem data.
CHECKS = [
    (round((1.3*(.95-.625)/(.625-.4)+1)*35/.9), 112),  # MTR-004
    (round(.7*math.log(22/3)*3,1), 4.2),  # MTR-007
    (round(300000/(8.314*300.15)*6e-4*92*8/.18), 295),  # MTR-015
    (round(1.4*9/(.05/.8-.004)), 215),  # MTR-016
]
