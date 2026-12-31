"""Original PE Mechanical TFS practice. Cooling/Heating Systems and Components."""

from math import log, exp

Q = [
    # Form 1
    ("Oil cools from 140 to 90°C against pressurized water warming from 30 to 110°C. What counterflow LMTD applies?",
     "43.3 K",
     ["45.0 K", "42.4 K", "44.1 K"],
     "Pair temperatures at the same ends. The differences are 140 − 110 = 30 K and 90 − 30 = 60 K. Their logarithmic mean is (60 − 30)/ln(60/30) = 43.3 K.",
     "F147 MIT 18.5.2, general counterflow"),
    (
        'Streams enter at 180 and 30°C with respective capacity rates of 12 and 8 kW/K. What duty represents 75% effectiveness?',
        '900 kW',
        ['1350 kW', '1200 kW', '1125 kW'],
        'The smaller stream capacity rate limits the maximum transfer to 8 × 150 = 1200 kW. At 75% effectiveness the actual transfer is 900 kW.',
        'F149 EnergyPlus HX 16.839-44, 16.851-53',
    ),
    (
        'An open feedwater heater blends water at 400 kJ/kg and steam at 2800 kJ/kg into 800 kJ/kg liquid. What fraction of outlet mass entered as steam?',
        '16.7%',
        ['20.0%', '28.6%', '83.3%'],
        'For one kilogram leaving, let y enter as steam. Solving 2800y + 400(1 − y) = 800 gives y = 1/6, or 16.7%. A ratio to the incoming water would use a different denominator.',
        'F153 Yan 5.5, mixing chamber, MIT 8.5',
    ),
    ("A process tower must deliver 85°F water with 7°F approach and 18°F range. Which entering wet-bulb and return temperatures fit?",
     "78°F wet bulb and 103°F return",
     ["78°F wet bulb and 96°F return", "92°F wet bulb and 103°F return", "92°F wet bulb and 96°F return"],
     "Approach places the entering wet bulb 7°F below the cold water, at 78°F. Range places the hot return 18°F above the cold water, at 103°F.",
     "F156 EnergyPlus Towers, variable speed empirical models, approach definitions"),
    (
        'A steady tower meters 48 gpm makeup, 35 gpm evaporation, 8 gpm blowdown and 1 gpm drift. What follows?',
        'A further 4 gpm leaves by an unaccounted path',
        ['Another 4 gpm enters through an unmetered supply', 'The basin must gain 4 gpm during normal operation', 'The listed losses already account for all makeup'],
        'Metered and estimated losses sum to 44 gpm. At steady inventory the remaining 4 gpm must leave elsewhere if the readings are accurate. The balance alone cannot locate the loss.',
        'F162 DOE Towers, Operation and Maintenance, Yan 5.5',
    ),
    (
        'Liquid refrigerant enters an insulated throttle at 260 kJ/kg. Downstream hf=190 and hg=390 kJ/kg. What mass percentage flashes?',
        '35.0%',
        ['65.0%', '17.9%', '26.9%'],
        'Neglecting changes in velocity and elevation, throttling preserves enthalpy. Divide the excess above saturated liquid by latent heat, giving (260 − 190)/(390 − 190) = 35.0%.',
        'F164 Yan 5.5, expansion device, 2.6, MIT 3.4',
    ),
    (
        'A freezer removes 72 kW at −23°C and rejects heat at 27°C. What minimum input power is theoretically possible?',
        '14.4 kW',
        ['12.0 kW', '13.2 kW', '60.0 kW'],
        'The reversible cooling COP is 250.15/(300.15 − 250.15), about 5. Divide the freezer load by that maximum COP to find 14.4 kW of minimum work input.',
        'F168 Yan 6.12, Carnot refrigerator',
    ),
    (
        'An absorption chiller receives 900 kW generator heat and 6 kW pump power while providing 630 kW cooling. If the condenser rejects 580 kW, what must the absorber reject?',
        '956 kW',
        ['950 kW', '326 kW', '1536 kW'],
        'The absorber and condenser together release 900 + 6 + 630 = 1536 kW at steady state. Subtract condenser rejection to find the absorber load of 956 kW.',
        'F171 DOE Absorption p 2, Technology Description, Yan 5.5',
    ),
    # Form 2
    (
        'A counterflow exchanger has an 8.0 kW/K heat capacity rate on each side. Its clean U is 800 W/(m²·K) over 40 m². Fouling adds 0.0005 m²·K/W on the same area basis. Streams enter at 150°C and 30°C. What heat duty remains?',
        '711 kW',
        ['768 kW', '905 kW', '478 kW'],
        'Fouled U is 1/(1/800 + 0.0005) = 571.4 W/(m²·K), so UA is 22.86 kW/K. Equal capacity rates in counterflow keep the temperature gap G uniform, so 22.86G = 8.0 × (120 − G). This gives G = 31.1 K and a duty of 711 kW. The clean exchanger would transfer 768 kW.',
        'F148 MIT 18.5.2-3, equal-capacity limit and F149 EnergyPlus HX 16.839-44 and F124 MIT 18.5',
    ),
    (
        'Equal constant capacity rates in counterflow cool oil from 160 to 100°C. Coolant enters at 50°C. Which lossless profile follows?',
        'Coolant leaves at 110°C with a constant 50 K gap',
        ['Coolant leaves at 100°C with a vanishing end gap', 'Coolant leaves at 110°C with a constant 60 K gap', 'Coolant leaves at 90°C with unequal terminal gaps'],
        'Equal capacity rates require equal temperature changes, so the coolant gains 60 K. The same-end differences are 160 − 110 and 100 − 50, both 50 K. Counterflow permits this outlet temperature crossing.',
        'F148 MIT 18.5.2-3, equal-capacity limit',
    ),
    (
        'A counterflow cooler has UA=12 kW/K and capacity rates of 6 and 15 kW/K. What effectiveness should the design achieve?',
        '79.5%',
        ['86.5%', '67.1%', '66.7%'],
        'NTU is 12/6 = 2 and the capacity ratio is 6/15 = 0.4. Set a = exp[−2(1 − 0.4)]. Counterflow effectiveness is (1 − a)/(1 − 0.4a) = 79.5%.',
        'F150 EnergyPlus HX 16.839-45',
    ),
    (
        'A tower circulates 12,000 gpm with 0.02% drift, 145 gpm evaporation and 32 gpm blowdown. What makeup maintains inventory?',
        '179.4 gpm',
        ['177.0 gpm', '201.0 gpm', '174.6 gpm'],
        'Drift is 12,000 × 0.0002 = 2.4 gpm. Add drift, evaporation and blowdown for 179.4 gpm of replacement water.',
        'F157 DOE Towers, Makeup and EnergyPlus Towers 16.63',
    ),
    (
        'A tower cools 160 kg/s water by 7 K. Dry air gains 34 kJ/kg. For water cp=4.18 kJ/(kg·K), what dry airflow balances duty?',
        '137.7 kg/s',
        ['32.9 kg/s', '185.9 kg/s', '19.7 kg/s'],
        'Water loses 160 × 4.18 × 7 = 4681.6 kW. Divide by the air enthalpy increase per dry kilogram to obtain 137.7 kg/s in the simple steady model.',
        'F160 EnergyPlus Towers 16.57-58',
    ),
    (
        'Refrigerant enters a 90 kW evaporator at 250 kJ/kg and leaves at 400 kJ/kg. Suction-line heat gain raises it to 415 kJ/kg at the compressor. Isentropic compression would end at 451 kJ/kg, but isentropic efficiency is 72%. With an adiabatic compressor and expansion valve, what heat does the condenser reject?',
        '129.0 kW',
        ['120.6 kW', '114.6 kW', '167.5 kW'],
        'Refrigerant flow is 90/(400 − 250) = 0.60 kg/s. Actual compression adds (451 − 415)/0.72 = 50 kJ/kg, so discharge enthalpy is 465 kJ/kg. The valve is isenthalpic, so liquid leaves the condenser at 250 kJ/kg. Rejection is 0.60 × (465 − 250) = 129.0 kW. Ideal compression would give 120.6 kW.',
        'F165 Yan 5.5, heat exchanger, EnergyPlus Refrigeration 18.192 and F164 Yan 5.5, expansion device',
    ),
    (
        'A heat pump supplies 90°C process heat from a 30°C source. Which heating COP is its reversible upper limit?',
        '6.05',
        ['5.05', '1.50', '0.17'],
        'Heating COP uses the hot reservoir in the numerator. With absolute temperatures, 363.15/(363.15 − 303.15) gives 6.05. Using the cold reservoir instead gives the cooling COP.',
        'F169 Yan 6.12, Carnot heat pump',
    ),
    (
        'A process chiller sustains 120 refrigeration tons for six hours using 720 kWh. What cooling COP follows?',
        '3.52',
        ['0.59', '0.28', '1.00'],
        'A refrigeration ton represents about 3.517 kW of cooling. Multiply 120 × 3.517 by six hours, then divide the cooling energy by 720 kWh of electricity for a COP of 3.52.',
        'F174 NIST 811 B.9, Heat Flow Rate and Yan 6.12',
    ),
    # Form 3
    (
        'A clean tube has radii 10 and 12 mm, k=16 W/(m·K), hi=2000 and ho=800 W/(m²·K). What is U on the outside basis?',
        '503 W/(m²·K)',
        ['530 W/(m²·K)', '541 W/(m²·K)', '571 W/(m²·K)'],
        'On the outside area basis the inside film contributes 1.2/2000. Add the wall term 0.012 ln(1.2)/16 and the outside film term 1/800, then invert to get 503 W/(m²·K).',
        'F146 MIT 18.5, Eq 18.22',
    ),
    ("A parallel-flow exchanger has NTU=1.8 and capacity ratio 0.5. Which effectiveness and infinite-area limit apply, respectively?",
     "62.2% and 66.7%",
     ["62.2% and 100%", "58.6% and 100%", "58.6% and 66.7%"],
     "Parallel-flow effectiveness is [1 − exp(−1.8 × 1.5)]/1.5 = 62.2%. As area increases without bound, the exponential approaches zero and effectiveness approaches 1/1.5 = 66.7%.",
     "F151 EnergyPlus HX 16.843-46"),
    (
        'A closed heater receives 2 kg/s steam at 2700 kJ/kg and drains at 600 kJ/kg. A separate 30 kg/s feed enters at 300 kJ/kg. What outlet enthalpy results without losses?',
        '440 kJ/kg',
        ['431 kJ/kg', '450 kJ/kg', '480 kJ/kg'],
        'The drain carries away 600 kJ/kg, leaving 2(2700 − 600) = 4200 kW for the feed. Divide by the separate 30 kg/s feed rate and add 300 kJ/kg for 440 kJ/kg.',
        'F154 Yan 5.5, heat exchanger, DOE Steam pp 16 and 53',
    ),
    (
        'Tower chloride cannot exceed 360 mg/L. Makeup rises from 45 to 60 mg/L. How should allowable cycles change?',
        'Reduce maximum cycles from eight to six',
        ['Increase maximum cycles from six to eight', 'Hold at eight cycles with unchanged makeup', 'Reduce maximum cycles from eight to four'],
        'For a conservative tracer, maximum cycles equal the circulating limit divided by makeup concentration. The new ratio is 360/60 = 6, down from 360/45 = 8.',
        'F158 DOE Towers, cycles of concentration',
    ),
    (
        'A tower moves 90,000 lbm/h of dry air. Humidity ratio rises from 0.009 to 0.024 lbm/lbm. What evaporation rate results?',
        '1350 lbm/h',
        ['2160 lbm/h', '810 lbm/h', '2970 lbm/h'],
        'Subtract the entering moisture from the leaving moisture on the same dry air basis. The air gains 0.015 lbm water per dry pound, giving 1350 lbm/h of evaporation.',
        'F161 EnergyPlus Towers 16.60-61',
    ),
    (
        'A refrigeration plant rejects 540 kW at cooling COP 3.5. What cooling duty does it provide?',
        '420 kW',
        ['120 kW', '154 kW', '386 kW'],
        'For each unit of work, the plant absorbs 3.5 units and rejects 4.5. Cooling is 540 × 3.5/4.5 = 420 kW. The condenser load already includes the drive input.',
        'F166 Yan 6.12, refrigerator, MIT 3.4',
    ),
    ("An evaporator runs at 300 kPa and a condenser at 1200 kPa absolute. Suction and discharge losses are 20 and 50 kPa. What compressor pressure ratio results?",
     "4.46",
     ["4.00", "4.17", "3.91"],
     "The compressor draws at 300 − 20 = 280 kPa absolute and discharges at 1200 + 50 = 1250 kPa absolute. Divide discharge by suction pressure to obtain 4.46.",
     "F172 EnergyPlus Refrigeration, Compressor Energy Use and Fig 18.17"),
    ("A 40,000 kg water store operates from 4 to 12°C. With cp=4.18 kJ/(kg·K) and 8% losses, how long can it serve 120 kW?",
     "2.85 h",
     ["3.10 h", "3.37 h", "2.61 h"],
     "Gross stored energy is 40,000 × 4.18 × 8 kJ. Multiply by 0.92, divide by 3600 to convert to kWh, then divide by 120 kW for 2.85 h.",
     "F175 Yan 4.6 and 5.5, heat capacity, NIST 811 B.9"),
    # Form 4
    ("A plate-fin core has sealed channels running east-west for air and north-south for water. Which effectiveness model applies?",
     "Crossflow effectiveness using both streams unmixed",
     ["Parallel-flow effectiveness using the same NTU", "Counterflow effectiveness with stream labels reversed", "Crossflow effectiveness with the larger stream mixed"],
     "The relative directions and degree of fluid mixing affect the temperature field. Reuse UA and the capacity rates, but select the relation for the actual crossflow arrangement.",
     "F152 EnergyPlus HX 16.847, both streams unmixed"),
    ("For turbulent tube flow use Nu=0.023Re^0.8Pr^(1/3). Given Re=50,000, Pr=8, k=0.6 W/(m·K) and bore 25 mm, what film coefficient follows?",
     "6341 W/(m²·K)",
     ["5149 W/(m²·K)", "7284 W/(m²·K)", "7756 W/(m²·K)"],
     "The stated correlation gives a Nusselt number near 264. Multiply by fluid conductivity and divide by full bore in meters, 0.025, for 6341 W/(m²·K).",
     "F155 EnergyPlus HX 16.837-38"),
    (
        'A 60%-effective cooler transfers 300 kW between 150°C oil and 25°C water. Oil capacity rate is 6 kW/K. Which stream limits duty?',
        'Water at 4.0 kW/K',
        ['Water at 2.4 kW/K', 'Oil at 6.0 kW/K', 'Water at 1.44 kW/K'],
        'Maximum possible heat transfer is 300/0.60 = 500 kW. Dividing by the 125 K inlet difference gives a minimum capacity rate of 4 kW/K. Since the oil rate is higher, water sets the limit.',
        'F149 EnergyPlus HX 16.839-44, 16.851-53',
    ),
    (
        'At six concentration cycles, a tower evaporates 90 gpm and loses 2 gpm to drift. Without other losses, what blowdown maintains steady operation?',
        '16.0 gpm',
        ['18.0 gpm', '13.0 gpm', '20.0 gpm'],
        'At six cycles, dissolved solids must leave in 90/(6 − 1) = 18 gpm of concentrated water. Drift already removes 2 gpm, leaving 16.0 gpm for controlled blowdown.',
        'F159 EnergyPlus Towers 16.66, concentration ratio',
    ),
    (
        'Two makeup sources supply 70 gpm at 80 mg/L chloride and 30 gpm at 20 mg/L. What blended concentration enters?',
        '62 mg/L',
        ['50 mg/L', '38 mg/L', '56 mg/L'],
        'Weight each chloride concentration by its share of total volume. The two contributions are 0.70 × 80 and 0.30 × 20 mg/L, giving 62 mg/L.',
        'F163 DOE Towers, alternate sources, Yan 5.5',
    ),
    (
        'A two-reservoir heat pump draws 45 kW and extracts 135 kW from wastewater. What heating COP results?',
        '4.0',
        ['3.0', '2.0', '0.8'],
        'The heating side receives both the recovered 135 kW and the 45 kW of drive input. Divide delivered heat by work input, 180/45, for a heating COP of 4.0.',
        'F167 Yan 6.12, heat pump',
    ),
    ("Steam supplies 1200 kW to an absorption chiller delivering 850 kW cooling. With 20 kW auxiliaries, what thermal COP applies?",
     "0.708",
     ["0.697", "0.692", "0.720"],
     "Thermal COP compares cooling with generator heat alone. Use 850/1200 = 0.708. The ancillary electric demand belongs in a separate utility balance.",
     "F170 DOE Absorption pp 2-3, Performance Characteristics"),
    (
        'Evaporator vapor leaves at 400 kJ/kg, and liquid reaches the expansion valve at 260 kJ/kg. Adding an insulated liquid-suction heat exchanger cools the liquid to 240 kJ/kg. Warmer suction gas then raises compressor work from 35 to 42 kJ/kg. How does the cooling COP change?',
        'It falls from 4.00 to 3.81',
        ['It rises from 4.00 to 4.57', 'It falls from 4.00 to 3.33', 'It rises from 4.00 to 4.29'],
        'Originally COP is (400 − 260)/35 = 4.00. The valve is isenthalpic, so refrigerant now enters the evaporator at 240 kJ/kg and cooling becomes 400 − 240 = 160 kJ/kg. With 42 kJ/kg of work, COP is 3.81. The suction gas gains 20 kJ/kg from the liquid, not from the cooled load. Counting it as cooling gives 4.29.',
        'F173 EnergyPlus Refrigeration, subcoolers, Yan 5.5 and F166 Yan 6.12, refrigerator',
    ),
]

# Calculations use full precision until the answer is rounded.
CHECKS = [
    (round((60-30)/log(60/30), 1), 43.3),  # CLG-001
    (round(.75*8*150, 0), 900),  # CLG-002
    (round(100*(800-400)/(2800-400), 1), 16.7),  # CLG-003
    (85-7, 78),  # CLG-004
    (85+18, 103),  # CLG-004
    (48-35-8-1, 4),  # CLG-005
    (round(100*(260-190)/(390-190), 1), 35.0),  # CLG-006
    (round(72*(300.15-250.15)/250.15, 1), 14.4),  # CLG-007
    (round(900+6+630-580, 0), 956),  # CLG-008
    (50+(160-100), 110),  # CLG-010
    (160-(50+60), 50),  # CLG-010
    (round(100*(1-exp(-2*.6))/(1-.4*exp(-2*.6)), 1), 79.5),  # CLG-011
    (round(12000*.0002+145+32, 1), 179.4),  # CLG-012
    (round(160*7*4.18/34, 1), 137.7),  # CLG-013
    (round((90+273.15)/60, 2), 6.05),  # CLG-015
    (round(120*3.516853*6/720, 2), 3.52),  # CLG-016
    (round(1/(1.2/2000+.012*log(1.2)/16+1/800), 0), 503),  # CLG-017
    (round(100*(1-exp(-1.8*1.5))/1.5,1), 62.2),  # CLG-018
    (round(100/1.5,1), 66.7),  # CLG-018
    (round(300+2*(2700-600)/30, 0), 440),  # CLG-019
    (360/60, 6),  # CLG-020
    (360/45, 8),  # CLG-020
    (round(90000*(.024-.009), 0), 1350),  # CLG-021
    (round(540*3.5/4.5, 0), 420),  # CLG-022
    (round((1200+50)/(300-20), 2), 4.46),  # CLG-023
    (round(40000*4.18*8*.92/3600/120, 2), 2.85),  # CLG-024
    (round(.023*50000**.8*8**(1/3)*.6/.025, 0), 6341),  # CLG-026
    (300/.6/(150-25), 4),  # CLG-027
    (round(90/(6-1)-2, 1), 16.0),  # CLG-028
    (round((70*80+30*20)/100, 0), 62),  # CLG-029
    (round((135+45)/45, 1), 4.0),  # CLG-030
    (round(850/1200, 3), 0.708),  # CLG-031
    (round(8*120*(lambda n: n/(1+n))(40/(1/800+.0005)/8000), 0), 711),  # CLG-009
    (round(90/(400-250)*(415+(451-415)/.72-250), 1), 129.0),  # CLG-014
    (round((400-260)/35, 2), 4.00),  # CLG-032
    (round((400-240)/42, 2), 3.81),  # CLG-032
]
