"""Original FE Environmental practice problems. Source tags refer to facts.py."""

from math import log, pi

Q = [
    # Form 1
    (
        'A 500 cm³ soil core contains 320 cm³ grains and 140 cm³ water. What is total porosity?',
        '36%',
        ['28%', '8%', '56%'],
        'All void space counts whether it contains water or air. Void volume is 500 - 320 = 180 cm³, giving 180/500 = 36%. The water alone occupies 28% of the core.',
        'F155 [g1] 3.1, total porosity',
    ),
    (
        'Across 300 m of sand (K = 12 m/day), head drops 1.5 m. What flow crosses an 8 m × 10 m normal section?',
        '4.8 m³/day',
        ['0.48 m³/day', '0.60 m³/day', '1,440 m³/day'],
        'The gradient magnitude is 1.5/300 = 0.005. Multiply by conductivity and the 80 m² cross section to get 12 × 0.005 × 80 = 4.8 m³/day. A head drop alone has units of length and cannot serve as the gradient.',
        "F161 [g5] 4.1, Darcy's law",
    ),
    (
        'A confined well withdraws 1,200 m³/day. With T = 300 m²/day and Theis W(u) = 2.50, what positive drawdown results?',
        '0.80 m',
        ['0.32 m', '1.59 m', '3.18 m'],
        'Use the positive withdrawal magnitude Q. The head decrease is Q W(u)/(4πT) = 1,200 × 2.50/(4π × 300) = 0.80 m rounded. Leaving out the well function gives 0.32 m.',
        'F167 [well45] 8.1, equations 25-26',
    ),
    (
        'After a gradient shift, contamination appears past one end of a reactive barrier. Centerline wells remain clean. What could explain this pattern?',
        'New flow paths bypass the treatment media',
        ['Media along the centerline are depleted', 'Reaction rates fell across the entire barrier', 'Residence time increased along all paths'],
        'Treatment requires the water to pass through the reactive material. A change in flow direction can route part of the plume around an end. Depleted media would also threaten treatment along the paths that still cross the barrier.',
        'F172 [gprb] Page 1, how it works',
    ),
    # Form 2
    (
        'A borehole shows saturated sand over clay, then unsaturated sand above regional groundwater. What explains the upper saturation?',
        'Perched water on a local low-permeability lens',
        ['Capillary rise from the deeper saturated zone', 'A single continuous regional saturated zone', 'A confined zone beneath the observed clay'],
        'A local barrier can hold water above the regional water table. The intervening unsaturated sand separates the two zones. A continuous capillary fringe from the lower water table would lie directly above it.',
        'F157 [g3] 6.2, figure 45',
    ),
    (
        'Sand has total porosity 0.40 and effective porosity 0.25. What pore-water speed corresponds to specific discharge 0.060 m/day?',
        '0.24 m/day',
        ['0.015 m/day', '0.15 m/day', '0.060 m/day'],
        'Use effective porosity for connected flow space. Dividing 0.060 by 0.25 gives 0.24 m/day. Using all voids, including poorly connected pores, would give 0.15 m/day.',
        'F162 [g5] 4.1, average linear velocity',
    ),
    ("Steady confined withdrawal is 1,200 m³/day. Heads at 30 and 120 m radii are 44 and 47 m. What Thiem transmissivity follows?",
     "88.3 m²/day",
     ["38.3 m²/day", "95.5 m²/day", "127.3 m²/day"],
     "Use positive pumping magnitude and far minus near head. The head difference is 47 - 44 = 3 m and the radius ratio is 120/30 = 4. Thus T = 1,200 ln(4)/(2π × 3) = 88.3 m²/day. Using log base 10 gives 38.3 m²/day.",
     "F165 [well41] 7.1, equation 17"),
    (
        'Suction wells are screened above the water table near a volatile plume. Which interpretation fits the screen position and pressure?',
        'Soil vapor extraction removes contaminated gas',
        ['Air sparging releases gas below groundwater', 'Pump and treat withdraws contaminated liquid', 'A vertical barrier diverts the groundwater'],
        'Suction above the water table draws vapor through air-filled pores toward extraction wells. Air sparging introduces air below the water table, so it would require a different pressure direction and screen location.',
        'F173 [gsve] Page 1, how they work',
    ),
    # Form 3
    ("Confined aquifer head declines uniformly 4 m over 2 km². With storativity 0.00030, how much water leaves storage?",
     "2,400 m³",
     ["600 m³", "1,800 m³", "2,700 m³"],
     "Storativity multiplies aquifer area and head drop. The area is 2,000,000 m², giving 0.00030 × 2,000,000 × 4 = 2,400 m³. The 600 m³ figure represents a one-meter decline.",
     "F159 [g4] 6.4, equation 50"),
    (
        'Two horizontal layers are 2 m and 4 m thick with respective conductivities 1 and 4 m/day. What equivalent vertical conductivity applies?',
        '2.0 m/day',
        ['1.6 m/day', '2.5 m/day', '3.0 m/day'],
        'Vertical flow passes through both layers in series. Divide total thickness by the sum of thickness divided by conductivity for each layer. This gives 6/(2/1 + 4/4) = 2.0 m/day. The thickness-weighted arithmetic mean 3.0 m/day fits flow along the layers.',
        'F164 [g7] 5.5, equations 38-39',
    ),
    (
        'At a piezometer, two wells cause separate drawdowns of 1.2 and 0.8 m. With linear superposition from 25 m initial head, what simultaneous head results?',
        '23.0 m',
        ['23.8 m', '24.6 m', '27.0 m'],
        'At the same point and time, superpose the two head declines. Total drawdown is 1.2 + 0.8 = 2 m, leaving 25 - 2 = 23 m. Taking just the larger drawdown overlooks interference from the other well.',
        'F168 [well60] 11.1, figures 66-68',
    ),
    (
        'A cutoff wall crosses a plume above continuous clay. Why embed its lower edge in that clay?',
        'Limit groundwater flow beneath the toe',
        ['Speed drainage through the enclosed clay', 'Increase dilution inside the enclosed aquifer', 'Provide a permeable route around the ends'],
        'A low-permeability wall directs groundwater away from the enclosed material. Seating the wall in a continuous low-permeability bed closes a potential flow path underneath. Flow around the ends is a separate concern.',
        'F174 [gvert] Page 1, vertical engineered barriers',
    ),
    # Form 4
    (
        'Saturated thickness drops from 15 to 12 m at uniform conductivity 16 m/day. What is the new transmissivity?',
        '192 m²/day',
        ['48 m²/day', '240 m²/day', '300 m²/day'],
        'Transmissivity is conductivity times current saturated thickness. The new value is 16 × 12 = 192 m²/day. Using the 3 m drop gives the 48 m²/day decline in transmissivity.',
        'F158 [g4] 6.4, equation 43',
    ),
    (
        'For steady unconfined Thiem flow with positive withdrawal, which thickness term appears in the conductivity denominator given far H and near h?',
        'H² - h²',
        ['H - h', '(H - h)²', 'H² + h²'],
        'Both thicknesses are measured from the aquifer base. The flow area depends on saturated thickness in an unconfined aquifer. Integrating the radial flow balance gives the difference of squared thicknesses, H² - h². Squaring the drawdown difference instead would introduce an extra cross term.',
        'F166 [well42] 7.2, equation 19',
    ),
    ("A long-running well withdraws 900 m³/day. Recharge rises 250 m³/day and stream discharge from the aquifer falls 500 m³/day. What balances the remainder?",
     "Storage decreases by 150 m³/day",
     ["Storage increases by 150 m³/day", "Storage decreases by 650 m³/day", "Storage increases by 650 m³/day"],
     "Both extra recharge and reduced natural discharge supply the pumping demand. Together they provide 250 + 500 = 750 m³/day. The remaining 900 - 750 = 150 m³/day comes from declining storage.",
     "F170 [g9] 3.4, pumping and capture"),
    (
        'What direct benefit does an intact isolation cap provide over contaminated sediment?',
        'Less contact between receptors and buried sediment',
        ['Less contaminant mass in the original sediment', 'More contaminant breakdown in the buried layer', 'More dissolved metals converted into minerals'],
        'Capping places a physical layer between the contaminated sediment and potential receptors. This limits contact while leaving the material on site. Removal or chemical conversion would require additional treatment.',
        'F175 [gcap] Page 1, what is capping',
    ),
]

CHECKS = [
    (100*(500-320)/500, 36),  # F155
    (12*1.5/300*8*10, 4.8),  # F161
    (round(1200*2.5/(4*pi*300),2), .8),  # F167
    (.06/.25, .24),  # F162
    (round(1200*log(120/30)/(2*pi*(47-44)),1), 88.3),  # F165
    (round(.0003*2e6*4), 2400),  # F159
    ((2+4)/(2/1+4/4), 2),  # F164
    (25-(1.2+.8), 23),  # F168
    (16*12, 192),  # F158
    (900-250-500, 150),  # F170
]
