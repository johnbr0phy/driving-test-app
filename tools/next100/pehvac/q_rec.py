Q = [
    ("Air enters at 80°F with a 51°F dew point. The entire coil stays between 54°F and 59°F. What cooling occurs?", "Sensible cooling without condensation", ["Sensible cooling with condensation", "Latent cooling without sensible change", "Evaporative cooling with moisture gain"], "The surface cools the air but remains above its dew point. With no condensation on a dry coil, the air retains its original humidity ratio.", "F170 EP79 lines 249-259 and 343-355, dry coil"),
    ("Entering, leaving and apparatus dew point enthalpies are 38, 26 and 22 Btu/lb. What is the coil bypass factor?",
     "0.25 bypass factor",
     ["0.46 bypass factor", "0.33 bypass factor", "0.68 bypass factor"],
     "The actual outlet is 4 Btu/lb above the apparatus dew point state. Divide this gap by the full 16 Btu/lb entering gap. The 0.75 complement measures contact effectiveness.",
     "F175 EP79 lines 1155-1167, rated bypass factor"),
    ("An insulated coil cools 7,200 lb/h of water from 155°F to 135°F. Using 1 Btu/(lb·°F), what air heating results?", "144,000 Btu/h", ["972,000 Btu/h", "1,116,000 Btu/h", "72,000 Btu/h"], "The water releases 20 Btu/lb. Multiply by 7,200 lb/h. Either absolute endpoint temperature would include energy still present in the water.", "F180 EP79 lines 846-901, Hot-Water-Based Air Heating Coil"),
    ("A balanced sensible recovery unit receives 35°F outdoor and 75°F exhaust air. With 65% effectiveness, what supply temperature leaves?", "61°F supply air", ["49°F supply air", "55°F supply air", "56°F supply air"], "The equal-capacity air streams differ by 40°F. Add 65% of that difference to 35°F. Subtracting the same recovery from 75°F gives the exhaust outlet.", "F183 EP90 lines 88-103, supply outlet state"),
    ("Cool outdoor air can meet the full zone load. Why bypass sensible heat recovery during economizer operation?", "To prevent exhaust heat warming the intake", ["To increase heat transfer into outdoor air", "To lower outdoor dry bulb below ambient", "To reduce the outdoor fraction to minimum"], "With warmer exhaust, an active exchanger would reheat the useful cool air. Bypass preserves the available free cooling.", "F187 EP90 lines 450-459, Economizer Operation"),
    ("A wet coil cools 400 dry lb/min from 34 to 22 Btu/lb. Neglecting drain enthalpy, what total capacity is required?",
     "24 refrigeration tons",
     ["12 refrigeration tons", "36 refrigeration tons", "40 refrigeration tons"],
     "The air loses 400 × (34 − 22) = 4,800 Btu/min. Convert to 288,000 Btu/h and divide by 12,000 Btu/h per ton.",
     "F171 EP79 lines 377-412, wet coil"),
    ("A coil has bypass factor 0.16. If airflow doubles at fixed coil characteristic Ao, what factor follows the exponential model?", "0.40 bypass factor", ["0.32 bypass factor", "0.08 bypass factor", "0.026 bypass factor"], "Bypass factor equals e raised to negative Ao divided by mass flow. Doubling flow halves the exponent, giving the square root of 0.16 rather than twice 0.16.", "F176 EP79 lines 1169-1185, coil bypass factor"),
    ("A single-stage compressor cycles off while the indoor supply fan keeps running. Why can measured dehumidification fall short?",
     "Retained condensate evaporates into supply air",
     ["The idle coil continues to drain liquid", "The fan raises dry bulb by sensible heating", "Condensing water carries extra heat away"],
     "Moving air can pick up moisture from a wet coil after cooling stops. Sensible fan heat by itself does not return water vapor to the supply.",
     "F178 EP79 lines 1385-1391, Latent Capacity Degradation"),
    ("Exhaust capacity rate is half the supply rate. At 75% sensible effectiveness and 48°F inlet difference, what supply change results?", "18°F temperature change", ["36°F temperature change", "24°F temperature change", "12°F temperature change"], "The smaller exhaust capacity rate limits transfer. Multiply 48°F by 0.75 and by the 0.50 capacity ratio. Omitting that ratio doubles the prediction.", "F184 EP90 lines 88-103, minimum heat capacity rate"),
    ("A fixed-plate heat exchanger must keep full outdoor airflow in freezing weather. Which location lets a heater protect the core without heating exhaust air directly?",
     "Outdoor intake before the core",
     ["Supply duct after the core", "Return duct before the core", "Exhaust duct after the core"],
     "Heating cold intake air before it crosses the plates helps keep the exchanger above frosting conditions. Downstream heat cannot protect the upstream core.",
     "F189 EP90 lines 256-268, preheat"),
    ("A coil has 0.75 sensible heat ratio. Allowing reheat, what minimum total rating covers 60,000 sensible and 25,000 latent Btu/h?",
     "100,000 Btu/h",
     ["85,000 Btu/h", "80,000 Btu/h", "113,333 Btu/h"],
     "Check each component separately. Sensible demand requires 60,000 / 0.75 = 80,000 Btu/h total. Latent demand requires 25,000 / 0.25 = 100,000 Btu/h and governs.",
     "F173 EP79 lines 968 and 1140-1160, EP61 sensible and latent sizing"),
    ("A 120,000 Btu/h wet DX coil has temperature and airflow multipliers of 0.90 and 0.95. What capacity remains?", "102,600 Btu/h available", ["108,000 Btu/h available", "114,000 Btu/h available", "126,667 Btu/h available"], "Apply both corrections as factors. The product 120,000 × 0.90 × 0.95 gives 102,600 Btu/h. Either factor alone would miss part of the derating.", "F179 EP79 lines 988-1008 and 1088-1095"),
    ("At 48°F entering air and 1,500 Btu/(h·°F) capacity rate, what peak outlet temperature can a 42,000 Btu/h electric coil deliver?", "76°F at full power", ["72°F at full power", "84°F at full power", "90°F at full power"], "Full output produces a 42,000 / 1,500 = 28°F rise. Adding this rise to the 48°F inlet gives 76°F.", "F181 EP79 lines 3146-3221, Electric Air Heating Coil"),
    ("A balanced wheel has 60% latent effectiveness. Outdoor and exhaust humidity ratios are 0.016 and 0.006. What supply ratio leaves?",
     "0.010 lb/lb dry air",
     ["0.012 lb/lb dry air", "0.006 lb/lb dry air", "0.014 lb/lb dry air"],
     "The available humidity ratio difference is 0.016 − 0.006 = 0.010. The supply loses 60% of that difference and leaves at 0.010. At 100% it would reach the exhaust inlet ratio, 0.006.",
     "F185 EP90 lines 88-119, supply humidity ratio"),
    ("A recovery unit transfers 90,000 Btu/h when active. Complete supply bypass lasts 12 minutes per hour. What mean recovery results?",
     "72,000 Btu/h average",
     ["18,000 Btu/h average", "81,000 Btu/h average", "75,000 Btu/h average"],
     "The unit recovers heat during 48 of 60 minutes. Multiply by 48 / 60. Multiplying by the defrost fraction gives the recovery lost during bypass.",
     "F190 EP90 lines 268-305, exhaust only"),
    ("Which path on a psychrometric chart locates apparatus dew point from the entering and leaving air states?",
     "Extend the coil process line to saturation",
     ["Follow leaving humidity ratio to saturation", "Follow entering wet bulb to saturation", "Follow leaving dry bulb to saturation"],
     "The process line points toward the effective saturated surface state. A horizontal line through the leaving state instead gives the leaving air's own dew point.",
     "F174 EP79 lines 148-175 and 1155-1167"),
    ("Gross sensible DX capacity is 98,000 Btu/h. A downstream fan adds 2.5 kW. What net sensible cooling remains?", "89,470 Btu/h", ["95,500 Btu/h", "106,530 Btu/h", "100,500 Btu/h"], "The fan adds 2.5 × 3,412 = 8,530 Btu/h. Subtract that heat from gross sensible cooling to find the net cooling available downstream.", "F177 EP79 line 968, EP85 lines 20-26"),
    ("At fixed base and air temperatures, how does increasing the thermal conductivity of a straight cooling fin affect its performance?",
     "Smaller base-to-tip difference and higher efficiency",
     ["Smaller base-to-tip difference and lower efficiency", "Larger base-to-tip difference and higher efficiency", "Larger base-to-tip difference and lower efficiency"],
     "A conductive fin keeps more of its surface near the tube temperature. That sustains the driving temperature difference between the fin and surrounding air.",
     "F182 MIT 18.2, fin heat transfer, EP79 lines 902-920"),
    ("A wheel reduces outdoor enthalpy from 41 to 33 Btu/lb at 15,000 dry lb/h. What gross cooling is saved?", "10 tons of cooling", ["8 tons of cooling", "15 tons of cooling", "41 tons of cooling"], "The enthalpy drop is 8 Btu per pound of dry air. Multiplying by 15,000 and dividing by 12,000 gives 10 tons before fan or wheel drive penalties.", "F186 EP90 lines 121-151, total recovery"),
    ("A rotary recovery unit overheats supply air in mild weather. With fixed airflows and no bypass, what should the controller do?",
     "Decrease rotor speed",
     ["Increase rotor speed", "Decrease exhaust duct pressure", "Increase supply duct pressure"],
     "Speed modulation changes the wheel's heat transfer at fixed airflows. Slowing the wheel can limit recovery to maintain the supply temperature setpoint.",
     "F191 EP90 lines 50 and 460-467, supply outlet control"),
]

CHECKS = [
    ((26-22)/(38-22), 0.25),  # F175
    (7200*(155-135), 144000),  # F180
    (35+.65*(75-35), 61),  # F183
    (400*(34-22)*60/12000, 24),  # F171
    (.16**.5, 0.40),  # F176
    (48*.75*.5, 18),  # F184
    (max(60000/.75,25000/(1-.75)), 100000),  # F173
    (120000*.9*.95, 102600),  # F179
    (48+42000/1500, 76),  # F181
    (round(.016-.6*(.016-.006),3), 0.010),  # F185
    (90000*(60-12)/60, 72000),  # F190
    (98000-2.5*3412, 89470),  # F177
    (15000*(41-33)/12000, 10),  # F186
]
