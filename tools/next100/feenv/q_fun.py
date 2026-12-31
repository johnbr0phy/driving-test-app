"""Original FE Environmental practice problems. Source tags refer to facts.py."""

from math import ceil, log

Q = [
    # Form 1
    (
        'Population grew from 18,400 to 20,800 over six years. What does arithmetic growth project four years later?',
        '22,400 residents',
        ['21,600 residents', '22,571 residents', '23,200 residents'],
        'The gain was 2,400 people in six years, or 400 per year. Four more years add 1,600 to the recent 20,800, giving 22,400. Arithmetic growth carries forward an absolute gain per year.',
        'F057 [dem1] Linear and exponential growth',
    ),
    (
        'An ideal mixed tank at steady state has inlet dye 12 mg/L, detention time 3 h and first-order loss 0.5/h. What concentration exits?',
        '4.8 mg/L',
        ['2.7 mg/L', '6.0 mg/L', '7.2 mg/L'],
        'The whole tank has outlet concentration C. At steady state, Q(12 - C) = 0.5VC. Using V/Q = 3 h gives C = 12/(1 + 1.5) = 4.8 mg/L. Exponential decay over exactly three hours would describe ideal plug flow.',
        'F063 [mich] Mole balance, CSTR',
    ),
    (
        'Magnesium is electrically bonded to a buried iron main in moist soil. Which process protects the pipe?',
        'Magnesium oxidizes and supplies electrons to iron',
        ['Iron oxidizes and transfers electrons to magnesium', 'Iron deposits a passive layer on the block', 'Magnesium deposits a metallic coating on iron'],
        'Magnesium is more readily oxidized. It sacrifices metal at the anode and supplies electrons to the main, making the iron cathodic. Reversing the electron flow would consume the pipe.',
        'F070 [chem17] Cathodic protection, figure 17.17',
    ),
    # Form 2
    ("Industry takes 30% of 2.10 million gallons/day. What daily household share per person remains for 14,000 residents?",
     "105 gallons per person",
     ["110 gallons per person", "150 gallons per person", "120 gallons per person"],
     "Households receive 70% of production, or 1,470,000 gallons daily. Dividing by 14,000 residents gives 105 gallons per person per day. Including the industrial share would give 150.",
     "F060 [wpiw] Water Use"),
    (
        'In steady ideal plug flow, what gives the slope of dye molar flow against reactor volume?',
        'Local net dye formation rate per volume',
        ['Mean dye formation rate over the whole channel', 'Inlet dye molar flow divided by total volume', 'Outlet dye molar flow divided by remaining volume'],
        'A balance on a thin slice gives dF/dV = r, with F the molar flow and r the local net formation rate per volume. Disappearance makes the slope negative. A channel average gives a secant slope across the reactor.',
        'F064 [mich] Mole balance, PFR',
    ),
    (
        "A liner in linear elastic tension stretches 0.60% at 12 MPa. What is its Young's modulus?",
        '2.0 GPa',
        ['0.020 GPa', '0.20 GPa', '20 GPa'],
        'Convert 0.60% strain to 0.006. The modulus is stress divided by strain, so 12/0.006 = 2,000 MPa = 2.0 GPa. Using 0.60 directly makes the modulus 100 times too small.',
        'F069 [elastic] Equation 12.36',
    ),
    # Form 3
    (
        'Demand starts at 80 ML/day and compounds 3% annually. When does it first exceed 100 ML/day?',
        'After 8 years',
        ['After 6 years', 'After 7 years', 'After 9 years'],
        'Solve 80(1.03)ⁿ > 100. The boundary is ln(100/80)/ln(1.03) = 7.55 years, so eight annual increases are needed. Adding a constant 2.4 ML/day each year would take nine increases.',
        'F058 [dem1] Exponential growth',
    ),
    (
        'Solute enters at 9 kg/h, leaves at 7 kg/h and forms at 3 kg/h. How does inventory change?',
        'Increases by 5 kg/h',
        ['Increases by 2 kg/h', 'Decreases by 1 kg/h', 'Decreases by 5 kg/h'],
        'Count inflow and formation as additions and outflow as a loss. The balance is 9 + 3 - 7 = 5 kg/h of accumulation. Treating formation as disappearance gives a 1 kg/h decrease.',
        'F062 [mich] General mole balance equation',
    ),
    ("Stainless steel in oxygenated water resists continued attack better than bare carbon steel. What explains this behavior?",
     "A thin chromium-rich oxide film forms",
     ["Loose rust builds a stable moisture barrier", "Chromium keeps oxygen dissolved in the steel", "Iron dissolution leaves a film of pure carbon"],
     "Chromium in stainless steel helps form a protective oxide. Ordinary iron rust may flake off, leaving fresh metal exposed.",
     "F071 [chem17] Corrosion of iron and passivation"),
    # Form 4
    (
        'An isolated 300 m³ tank leaks from 80% to 68% full in four hours with negligible evaporation. What is its average leak rate?',
        '150 L/min',
        ['90 L/min', '120 L/min', '250 L/min'],
        'The tank held 240 m³ initially and 204 m³ at the end. It lost 36,000 L in 240 minutes, or 150 L/min. Applying the 12 percentage points to the starting contents would give 120 L/min.',
        'F061 [wpiw] Leakage',
    ),
    (
        'Two 450 m³ tanks operate in parallel at 80% working volume. Total flow is 120 m³/h, split equally. What is nominal detention time?',
        '6.0 hours',
        ['3.0 hours', '7.5 hours', '12 hours'],
        "Each tank contains 360 m³ and receives 60 m³/h. Dividing working volume by branch flow gives 6.0 hours. Using the entire plant flow with one tank's volume cuts the estimate in half.",
        'F066 [wpiw] Detention Time',
    ),
    (
        'A sluice tie carries 48 kN axially. What minimum net area limits tensile stress to 120 MPa?',
        '400 mm²',
        ['200 mm²', '250 mm²', '480 mm²'],
        'The allowable stress is 120 N/mm². Solve force divided by area ≤ 120, giving a minimum area of 48,000/120 = 400 mm². Halving the load would size a tie for just 24 kN.',
        'F067 [elastic] Tensile stress, 12.34',
    ),
]

CHECKS = [
    (20800+4*(20800-18400)/6, 22400),  # F057
    (12/(1+.5*3), 4.8),  # F063
    (2100000*(1-.30)/14000, 105),  # F060
    (12/(.6/100)/1000, 2),  # F069
    (ceil(log(100/80)/log(1.03)), 8),  # F058
    (9+3-7, 5),  # F062
    (round(300*(.80-.68)*1000/(4*60)), 150),  # F061
    (450*.8/(120/2), 6),  # F066
    (48000/120, 400),  # F067
]
