"""Original PE Mechanical TFS practice. Power Systems and Components."""

from math import pi, sqrt, log, exp

Q = [
    # Form 1
    (
        'An insulated steam turbine drives a 96%-efficient generator that must deliver 12.0 MW. Steam enters at 3350 kJ/kg. A process line takes 6.0 kg/s at 2900 kJ/kg, and the remainder exhausts at 2350 kJ/kg. With negligible velocities, what throttle flow is required?',
        '15.8 kg/s',
        ['14.8 kg/s', '12.5 kg/s', '18.5 kg/s'],
        'The shaft must supply 12.0/0.96 = 12.5 MW. The extracted steam contributes 6.0 × (3350 − 2900)/1000 = 2.7 MW. Steam expanding fully delivers 1000 kJ/kg, so the other 9.8 MW needs 9.8 kg/s. Throttle flow is 9.8 + 6.0 = 15.8 kg/s. Treating the extracted steam as fully expanded gives 12.5 kg/s.',
        'F098 DOE Steam p 18, interstage take-offs, Yan 5.5',
    ),
    (
        'Gas expands isentropically from 1200 K total temperature at 8:1 total pressure ratio. For k=4/3 and cp=1.16 kJ/(kg·K), what specific work results?',
        '564 kJ/kg',
        ['828 kJ/kg', '696 kJ/kg', '1218 kJ/kg'],
        'The outlet-to-inlet total temperature ratio is (1/8)^0.25 using (k − 1)/k. Apply cp to the resulting temperature drop to get 564 kJ/kg.',
        'F101 NASA Power Turbine, work relation',
    ),
    ("A 90%-efficient turbine receives 12 m³/s under 48 m gross head with 6 m penstock loss. What shaft power results?",
     "4.45 MW",
     ["5.09 MW", "4.94 MW", "4.32 MW"],
     "Net head at the runner is 48 − 6 = 42 m. Water power is 9.81 × 12 × 42 kW. Multiply by 0.90 to obtain 4.45 MW at the shaft.",
     "F105 USBR Hydro pp 7-8 and HI 1.A, head"),
    (
        'A boiler raises 12,000 lbm/h from 220 to 1250 Btu/lbm. Without blowdown, what efficiency follows from 15 million Btu/h firing?',
        '82.4%',
        ['100.0%', '70.1%', '17.6%'],
        'Useful duty is 12,000 × (1250 − 220) = 12.36 million Btu/h. Dividing by the fuel input gives 82.4%. The feedwater already carries some enthalpy into the boiler.',
        'F108 DOE Steam p 9, Fuel flow meter and MIT 8.6',
    ),
    (
        'A boiler produces 46,000 lbm/h of steam and 4000 lbm/h blowdown. What is the feed-based blowdown percentage?',
        '8.0%',
        ['8.7%', '9.5%', '92.0%'],
        'Steady feed equals steam plus blowdown, or 50,000 lbm/h. On that basis, 4000/50,000 = 8.0%. Using steam alone would change the denominator.',
        'F113 DOE Steam pp 9 and 52, Blowdown ratio, Yan 5.5',
    ),
    (
        'Condensate at 800 kJ/kg flashes adiabatically. With hf=500 and hfg=2200 kJ/kg downstream, what vapor yield follows from 11 kg/s?',
        '1.50 kg/s',
        ['4.00 kg/s', '1.94 kg/s', '9.50 kg/s'],
        'The throttle preserves enthalpy. Divide the 300 kJ/kg above saturated liquid by the 2200 kJ/kg latent heat, then multiply by 11 kg/s to get 1.50 kg/s.',
        'F116 DOE Steam p 21, Flash Steam Vessels, Yan 2.6 and 5.5',
    ),
    (
        'A condenser receives 15 kg/s at 88% quality. For hfg=2400 kJ/kg, what duty gives saturated liquid at unchanged pressure?',
        '31.68 MW',
        ['4.32 MW', '36.00 MW', '40.91 MW'],
        'Only the vapor fraction must condense. The vapor flow is 15 × 0.88 = 13.2 kg/s, requiring 13.2 × 2400 kW or 31.68 MW of heat removal.',
        'F120 MIT 8.5, heat rejection and Yan 2.6',
    ),
    (
        'Deposits add 0.00025 m²·K/W to a condenser with U=2000 W/(m²·K). What area increase preserves its original UA?',
        '50%',
        ['33%', '67%', '150%'],
        'Resistance rises from 1/2000 to 0.00075 m²·K/W on the same area basis. Keeping UA constant requires 1.5 times the area, an increase of 50%.',
        'F124 MIT 16.4, 18.5 and DOE Steam pp 7, 21, 54',
    ),
    (
        'Steam enters a turbine at 3400 kJ/kg. Some is extracted at 2860 kJ/kg to an open heater, and the rest exhausts at 2300 kJ/kg. Condensate at 170 kJ/kg enters the heater, and 720 kJ/kg feedwater goes to the boiler. Neglecting pump work, what is the cycle efficiency?',
        '36.8%',
        ['41.0%', '34.1%', '30.5%'],
        'The heater balance gives an extraction fraction of (720 − 170)/(2860 − 170) = 0.2045. Turbine work per kilogram of throttle steam is 540 + 0.7955 × 560 = 985.5 kJ/kg. Boiler heat is 3400 − 720 = 2680 kJ/kg, so efficiency is 36.8%. Letting all the steam reach the condenser in the work term gives 41.0%.',
        'F128 MIT 8.6, cycle efficiency and F153 Yan 5.5, mixing chamber',
    ),
    (
        'An ideal constant-cp Brayton cycle operates between 300 and 1470 K. What condition maximizes net specific work?',
        'Compressor discharge and turbine exhaust both reach 664 K',
        ['Compressor discharge and turbine exhaust both reach 885 K', 'Compressor discharge reaches 490 K and exhaust reaches 900 K', 'Compressor discharge reaches 900 K and exhaust reaches 490 K'],
        'At maximum net work the two intermediate temperatures equal the geometric mean of the limits. This gives √(300 × 1470) = 664 K. The arithmetic mean does not satisfy the ideal temperature ratios.',
        'F134 MIT 3.7.2, Eq 3.11 and maximum work',
    ),
    (
        'A cogeneration unit burns 50 MW of fuel to produce 16 MW net electricity and 25.5 MW recoverable heat. The process uses 20 MW of that heat. Separate supply would use a 40%-efficient power plant and an 80%-efficient boiler. How much fuel input does cogeneration save?',
        '15.0 MW',
        ['21.9 MW', '10.0 MW', '6.0 MW'],
        'The electricity displaces 16/0.40 = 40 MW of fuel. Only the 20 MW actually used displaces boiler fuel, which is 20/0.80 = 25 MW. Separate supply therefore needs 65 MW, and cogeneration saves 65 − 50 = 15.0 MW. Crediting all 25.5 MW of recoverable heat gives 21.9 MW.',
        'F136 EPA CHP, Total System Efficiency and F137 EPA CHP, Effective Electric Efficiency',
    ),
    ("Propane burns with 25% excess dry air containing 21 mol% oxygen. How many kmol air enter per kmol C₃H₈?",
     "29.76 kmol",
     ["23.81 kmol", "26.79 kmol", "31.75 kmol"],
     "Complete combustion of C₃H₈ needs 3 + 8/4 = 5 kmol of oxygen per kmol of fuel. Multiply by 1.25 for excess air and divide by 0.21 to obtain 29.76 kmol of air.",
     "F141 MIT 15.2, fuel-air ratio, DOE Steam p 53"),
    # Form 2
    (
        'An adiabatic turbine passes 10 kg/s, dropping static enthalpy 400 kJ/kg while accelerating from 50 to 250 m/s. What shaft power results?',
        '3.70 MW',
        ['4.00 MW', '4.30 MW', '3.80 MW'],
        'Exhaust kinetic energy increases by (250² − 50²)/2000 = 30 kJ/kg. Subtract that increase from the static enthalpy drop before multiplying by 10 kg/s to obtain 3.70 MW.',
        'F097 Yan 5.5, turbine, MIT 2.5.3',
    ),
    (
        "A turbine's actual enthalpy drop is 800 kJ/kg versus 1000 kJ/kg isentropically at equal discharge pressure. What efficiency results?",
        '80.0%',
        ['125.0%', '92.3%', '76.5%'],
        'Turbine efficiency compares actual output with the isentropic output at the same pressure. For negligible velocity changes, the ratio of enthalpy drops is 800/1000 = 80.0%.',
        'F100 NASA Power Turbine, work and isentropic performance, MIT 8.5',
    ),
    (
        'A 40 m diameter rotor runs below rating at 9 m/s with ρ=1.2 kg/m³ and Cp=0.39. What mechanical power results?',
        '214 kW',
        ['857 kW', '550 kW', '24 kW'],
        'Swept area is π × 20² m². Multiply half the air density by area, wind speed cubed and the power coefficient, giving 214 kW before generator losses.',
        'F103 DOE Wind, Power equation and Cp glossary',
    ),
    (
        'A boiler completely burns 0.40 kg/s of methane (16.04 kg/kmol) with 30% excess dry air (21 mol% O₂, 28.97 kg/kmol). Fuel and air enter at 25°C, and flue gas leaves at 230°C. With flue cp=1.10 kJ/(kg·K), what sensible heat is lost up the stack?',
        '2.11 MW',
        ['1.64 MW', '2.36 MW', '1.10 MW'],
        'Each kmol of CH₄ needs 2 kmol O₂, or 2/0.21 = 9.524 kmol air. That is 9.524 × 28.97/16.04 = 17.20 kg air per kg fuel. Flue flow is 0.40 × (1 + 1.30 × 17.20) = 9.34 kg/s. The loss above 25°C is 9.34 × 1.10 × 205 = 2.11 MW. Leaving out the excess air gives 1.64 MW.',
        'F111 DOE Steam p 6, Economizers, Yan 5.5 and F141 MIT 15.2, fuel-air ratio',
    ),
    ("Flue gas enters an economizer at 310°C and 18 kg/s. The stack must stay 15 K above a 135°C dew point. With cp=1.1 kJ/(kg·K), what maximum sensible recovery results?",
     "3.17 MW",
     ["3.46 MW", "3.76 MW", "2.88 MW"],
     "The specified margin sets a minimum exit of 150°C. The largest permitted drop is 160 K, giving 18 × 1.1 × 160 kW or 3.17 MW.",
     "F111 DOE Steam p 6, Economizers, Yan 5.5"),
    (
        'An insulated deaerator mixes 15 kg/s water at 250 kJ/kg with steam at 2750 kJ/kg. Liquid exits at 450 kJ/kg. With negligible venting, what steam rate is needed?',
        '1.30 kg/s',
        ['1.09 kg/s', '1.20 kg/s', '2.93 kg/s'],
        'Each kilogram of incoming steam releases 2750 − 450 = 2300 kJ as it joins the liquid. Supplying 15 × (450 − 250) kW therefore needs 1.30 kg/s.',
        'F117 DOE Steam p 7, Deaerator, Yan 5.5',
    ),
    (
        'Cooling water warms from 24 to 34°C in a 12.54 MW surface condenser. For cp=4.18 kJ/(kg·K), what flow is needed?',
        '300 kg/s',
        ['88 kg/s', '125 kg/s', '600 kg/s'],
        'Each kilogram may absorb 4.18 × (34 − 24) = 41.8 kJ. Divide 12,540 kW by that energy gain to get 300 kg/s.',
        'F121 DOE Steam p 14, surface condensers, Yan 5.5',
    ),
    (
        'A Rankine plant lowers condenser pressure at fixed turbine inlet state. What changes in the ideal cycle?',
        'Expansion work rises and rejection temperature falls',
        ['Expansion work falls and rejection temperature rises', 'Expansion work rises and rejection temperature rises', 'Expansion work falls and rejection temperature falls'],
        'At fixed inlet entropy, the lower exhaust pressure permits a larger turbine enthalpy drop. The lower saturation pressure also means condensation occurs at a lower temperature.',
        'F125 MIT 8.5-6, turbine exit pressure, DOE Steam p 18',
    ),
    (
        'A reversible adiabatic pump raises feedwater from 2 to 12 MPa. For v=0.00110 m³/kg, what specific work enters?',
        '11.00 kJ/kg',
        ['13.20 kJ/kg', '15.40 kJ/kg', '10.00 kJ/kg'],
        'For an incompressible liquid, integrate v dP using a common pressure unit. The rise is 10,000 kPa, giving 0.00110 × 10,000 = 11.00 kJ/kg.',
        'F129 MIT 6.4, dh relation and 8.5',
    ),
    (
        'An ideal air-standard Brayton cycle has compressor pressure ratio 12 and k=1.4. What thermal efficiency results?',
        '50.8%',
        ['49.2%', '63.0%', '91.7%'],
        'The ideal efficiency is 1 − rp^[(1 − k)/k]. Using 12 for the pressure ratio gives 50.8%. Omitting division by k would apply the wrong exponent.',
        'F133 MIT 3.7.1 and 6.4',
    ),
    (
        'A station burns 720 million Btu/h, generates 84 MW and uses 4 MW onsite. Which net performance pair applies?',
        '9000 Btu/kWh and 37.9% efficiency',
        ['8571 Btu/kWh and 39.8% efficiency', '8182 Btu/kWh and 41.7% efficiency', '9000 Btu/kWh and 39.8% efficiency'],
        'Station service reduces exports to 80,000 kW. Dividing fuel input by exports gives 9000 Btu/kWh. The matching efficiency is 3412/9000 = 37.9%.',
        'F138 EIA Heat Rate, efficiency',
    ),
    ("In an ideal Diesel cycle, constant-pressure heating raises temperature 900 K and constant-volume rejection lowers it 450 K. For k=1.4, what thermal efficiency follows?",
     "64.3%",
     ["50.0%", "30.0%", "35.7%"],
     "Heat enters at constant pressure and leaves at constant volume. Divide cv × 450 by cp × 900 to find the rejected fraction, then subtract from one to obtain 64.3%.",
     "F140 MIT 3.6, Diesel cycle"),
    # Form 3
    (
        'A turbine expands steam isentropically from s=6.8 kJ/(kg·K). At discharge sf=0.8 and sg=8.3 kJ/(kg·K). What moisture percentage results?',
        '20.0%',
        ['80.0%', '18.1%', '11.8%'],
        'The expansion preserves entropy, so the exhaust vapor fraction is (6.8 − 0.8)/(8.3 − 0.8) = 0.80. The remaining 20.0% is liquid by mass.',
        'F099 MIT 8.5, expansion, Yan 2.6, specific entropy',
    ),
    ("A generator requires 2.4 MW at its shaft. What torque must a directly coupled turbine deliver at 3600 rpm?",
     "6.37 kN·m",
     ["40.00 kN·m", "22.92 kN·m", "0.67 kN·m"],
     "Convert speed to angular velocity, 2π × 3600/60 = 377 rad/s. Torque is shaft power divided by angular velocity, giving 6.37 kN·m.",
     "F102 MIT 12.3, torque and power"),
    (
        'Two unshrouded wind rotors claim 500 kW shaft output from free-stream powers of 800 and 900 kW respectively. Which claims obey the Betz limit?',
        'Only the rotor receiving 900 kW',
        ['Only the rotor receiving 800 kW', 'Both rotors have feasible power ratios', 'Neither rotor has a feasible power ratio'],
        'The theoretical upper bound is 16/27 of the free-stream kinetic power. It limits the rotors to about 474 and 533 kW respectively. Only the larger resource allows 500 kW under that bound.',
        'F104 DOE Wind, Betz limit and swept area',
    ),
    (
        'Exhaust at 85 kg/s loses 260 kJ/kg in an unfired steam generator. With 4% heat loss, what steam flow can gain 2400 kJ/kg?',
        '8.84 kg/s',
        ['9.21 kg/s', '9.59 kg/s', '0.37 kg/s'],
        'The gas gives up 22,100 kW, of which 96% reaches the steam. Divide the useful transfer by 2400 kJ/kg to find 8.84 kg/s.',
        'F110 DOE Steam p 5, HRSGs, Yan 5.5',
    ),
    (
        'A boiler feed contains 120 ppm dissolved solids. Blowdown contains 3000 ppm. With pure steam, no chemical dosing and no deposition, how much blowdown accompanies 24,000 lbm/h of steam?',
        '1000 lbm/h',
        ['960 lbm/h', '923 lbm/h', '1200 lbm/h'],
        'Feed flow includes the blowdown. If blowdown is B, the solids balance is 120(24000 + B) = 3000B. Solving gives 1000 lbm/h.',
        'F114 DOE Steam pp 9, 52-53, blowdown and dissolved solids, Yan 5.5',
    ),
    (
        'Spray at 550 kJ/kg desuperheats 18 kg/s of steam from 3300 to 3050 kJ/kg without losses. What spray flow results?',
        '1.80 kg/s',
        ['1.64 kg/s', '1.48 kg/s', '8.18 kg/s'],
        'The hot steam releases 18 × 250 kW. Each kilogram of spray absorbs 3050 − 550 = 2500 kJ as it reaches the final state, requiring 1.80 kg/s.',
        'F118 DOE Steam p 19, Desuperheaters, Yan 5.5',
    ),
    ("Steam condenses at 55°C while water warms from 20 to 40°C. For 8 MW and U=2.0 kW/(m²·K), what minimum area is required?",
     "169.5 m²",
     ["160.0 m²", "174.6 m²", "114.3 m²"],
     "The terminal differences are 35 and 15 K. Their logarithmic mean is (35 − 15)/ln(35/15) = 23.6 K. Divide duty by U times that mean for 169.5 m².",
     "F122 MIT 18.5.1-2 and 8.5"),
    ("A two-pass condenser has 800 straight tubes of 1 inch OD and 16 ft active length. What outside area applies?",
     "3351 ft²",
     ["2981 ft²", "4189 ft²", "3574 ft²"],
     "Count each physical tube once. Outside circumference is π/12 ft, giving 800 × 16 × π/12 = 3351 ft². Passes distribute the flow across the same tubes.",
     "F127 MIT 18.5, Eq 18.22 and geometry of tube exchanger"),
    (
        'In a reheat cycle, steam enters the high-pressure turbine at 3400 kJ/kg and the low-pressure turbine at 3500 kJ/kg. Isentropic exhaust enthalpies would be 2850 and 2450 kJ/kg, respectively. Both turbines are 90% efficient. Feedwater enters the boiler at 190 kJ/kg after 20 kJ/kg of pump work. What is the cycle efficiency?',
        '37.3%',
        ['44.2%', '40.9%', '24.3%'],
        'Actual turbine outputs are 0.90 × 550 = 495 kJ/kg and 0.90 × 1050 = 945 kJ/kg, so net work is 1420 kJ/kg. Steam reaches the reheater at 3400 − 495 = 2905 kJ/kg. Heat input is (3400 − 190) + (3500 − 2905) = 3805 kJ/kg, giving 37.3%. Omitting the reheat duty gives 44.2%.',
        'F130 MIT 8.6, Fig 8.15 and Yan 5.5 and F100 MIT 8.5',
    ),
    (
        'A Brayton unit circulates 60 kg/s. Compressor input is 230 kJ/kg and turbine output 510 kJ/kg. What net power remains?',
        '16.8 MW',
        ['30.6 MW', '13.8 MW', '44.4 MW'],
        'The turbine first supplies the compressor. The remaining 280 kJ/kg multiplied by 60 kg/s gives 16.8 MW before any generator losses.',
        'F132 MIT 3.7.1, Brayton work',
    ),
    (
        'A simple gas turbine has a pressure ratio of 10, with 300 K compressor inlet and 1400 K turbine inlet. Compressor and turbine isentropic efficiencies are 84% and 88%. Use cp=1.005 kJ/(kg·K) and k=1.4 throughout, neglecting fuel mass and pressure losses. What airflow produces 20 MW net?',
        '76.1 kg/s',
        ['63.2 kg/s', '50.3 kg/s', '33.5 kg/s'],
        'The isentropic temperature ratio is 10^(0.4/1.4) = 1.931. The compressor rise is 300 × 0.931/0.84 = 332.4 K. The turbine drop is 0.88 × 1400 × (1 − 1/1.931) = 593.9 K. Net work is 1.005 × (593.9 − 332.4) = 262.8 kJ/kg, so 20 MW needs 76.1 kg/s. Assuming ideal machines gives 50.3 kg/s.',
        'F132 MIT 3.7.1, Brayton work and F086 NASA Compressor and F100 NASA Power Turbine',
    ),
    (
        'With HHV=48 MJ/kg, 1.8 kg water per kilogram of fuel and hfg=2.44 MJ/kg, what LHV applies?',
        '43.6 MJ/kg',
        ['52.4 MJ/kg', '45.6 MJ/kg', '46.6 MJ/kg'],
        'Water remains vapor on the lower heating value basis. Subtract 1.8 × 2.44 MJ per kilogram of fuel from the higher value to obtain 43.6 MJ/kg.',
        'F142 MIT 15.4, First Law Analysis of Reacting Systems',
    ),
    # Form 4
    (
        'A backpressure turbine supplies 6 kg/s at 2700 kJ/kg. Condensate returns at 450 kJ/kg. What process heat is available?',
        '13.5 MW',
        ['16.2 MW', '2.7 MW', '18.9 MW'],
        "Draw the boundary around the process heater. Its steam loses 2700 − 450 = 2250 kJ/kg, so the useful transfer is 13.5 MW. The turbine's upstream expansion occurred outside this boundary.",
        'F106 DOE Steam p 18, backpressure turbines, Yan 5.5',
    ),
    (
        'A turbine loses 160 kW through its casing. Total enthalpy drops 380 kJ/kg at 8 kg/s. What shaft output remains?',
        '2.88 MW',
        ['3.20 MW', '3.04 MW', '1.76 MW'],
        'The stream gives up 8 × 380 = 3040 kW. Casing loss leaves 3040 − 160 = 2880 kW, or 2.88 MW, as shaft output.',
        'F107 MIT 2.5, steady energy balance, Yan 5.5',
    ),
    (
        'A hydroturbine must maintain shaft power after net head falls 10%. At unchanged efficiency, how must water flow change?',
        'Increase by about 11.1%',
        ['Increase by about 10.0%', 'Decrease by about 10.0%', 'Decrease by about 9.1%'],
        'Power scales with the product of flow and net head. Holding that product constant requires 1/0.9 times the original flow, an increase of about 11.1%.',
        'F105 USBR Hydro pp 7-8 and HI 1.A, head',
    ),
    ("A condensing economizer recovers 420 kW sensible heat and condenses 0.15 kg/s. With hfg=2300 kJ/kg, what total duty results?",
     "765 kW",
     ["75 kW", "650 kW", "420 kW"],
     "Only the water that condenses releases latent heat. Its contribution is 0.15 × 2300 = 345 kW, which raises combined recovery to 765 kW.",
     "F112 DOE Steam p 6, Economizers, MIT 15.4"),
    (
        'Returning 9000 lbm/h of condensate at 170 Btu/lbm replaces makeup at 45 Btu/lbm. What heating duty is saved?',
        '1.125 million Btu/h',
        ['1.530 million Btu/h', '0.405 million Btu/h', '1.935 million Btu/h'],
        'Each pound returned brings 125 Btu more than the makeup it replaces. The reduction in required heating is 9000 × 125 = 1,125,000 Btu/h or 1.125 million Btu/h.',
        'F115 DOE Steam pp 7-8, condensate and makeup, Yan 5.5',
    ),
    (
        'A boiler rated 500 boiler hp operates at 80% of rated duty. What steam generation duty does that represent?',
        '13.39 million Btu/h',
        ['16.74 million Btu/h', '1.02 million Btu/h', '20.92 million Btu/h'],
        'Rated steam duty uses 33,475 Btu/h per boiler horsepower. Multiply by 500 × 0.80 for 13.39 million Btu/h. Mechanical horsepower would use a different conversion.',
        'F119 DOE Steam p 52, boiler horsepower',
    ),
    (
        'Steam condenses at 50°C against 20°C inlet water. For UA=300 kW/K and water capacity rate 200 kW/K, what outlet temperature follows?',
        '43.3 °C',
        ['26.7 °C', '34.6 °C', '65.0 °C'],
        'The initial 30 K gap decays by a factor of exp(−300/200). Subtract the remaining gap from 50°C to obtain 43.3 °C. A finite exchanger cannot heat the water above the steam temperature.',
        'F123 MIT 18.5.1 and 8.5',
    ),
    ("A pure-steam condenser operates at 25 inHg vacuum under a 29 inHg barometer. Which pressure should index the saturation table?",
     "4 inHg absolute, using local atmospheric conditions",
     ["4.92 inHg absolute, from standard atmosphere", "25 inHg absolute, from the vacuum gauge", "54 inHg absolute, from adding both readings"],
     "A vacuum gauge measures how far the pressure is below local atmosphere. Subtract 25 from the observed 29 inHg to find 4 inHg absolute.",
     "F126 Yan 2.6, vacuum pressure and MIT 8.1"),
    ("A two-stage steam turbine has excessive final-stage moisture. Which ideal cycle modification raises entropy at the low-pressure stage inlet?",
     "Heat the steam between expansion stages",
     ["Cool the steam between expansion stages", "Increase feedwater pressure before the boiler", "Lower exhaust pressure at unchanged inlet state"],
     "Reheating at the intermediate pressure increases steam temperature and entropy. At the same exhaust pressure the ideal low-pressure expansion then typically finishes with less liquid.",
     "F131 MIT 8.6, Figs 8.13-15"),
    (
        'A gas turbine burns 200 MW of fuel and generates 70 MW. The rest leaves as exhaust at 560°C in 15°C surroundings. An unfired recovery boiler cools the exhaust to 110°C at constant cp. The steam cycle converts 34% of the recovered heat to electricity. What is the combined efficiency?',
        '53.2%',
        ['57.1%', '63.1%', '38.9%'],
        'Exhaust carries 200 − 70 = 130 MW above ambient. Cooling it to 110°C recovers (560 − 110)/(560 − 15) = 0.8257 of this, or 107.3 MW. The steam cycle adds 0.34 × 107.3 = 36.5 MW, so efficiency is 106.5/200 = 53.2%. Ignoring the heat left in the stack gas gives 57.1%.',
        'F135 MIT 8.7, Eq 8.5 and F110 DOE Steam p 5, HRSGs',
    ),
    (
        'An ideal Otto engine has 450 cm³ swept volume and 50 cm³ clearance per cylinder. For k=1.4, what efficiency follows?',
        '60.2%',
        ['58.5%', '48.2%', '39.8%'],
        'Maximum cylinder volume includes both swept and clearance volumes. The ratio is (450 + 50)/50 = 10, giving 1 − 10^(1 − 1.4) = 60.2%.',
        'F139 MIT 3.5.1, Otto efficiency',
    ),
    ("An internally reversible boiler path adds 2800 kJ/kg while entropy rises 4.8 kJ/(kg·K). What mean absolute heat-addition temperature follows?",
     "583 K",
     ["729 K", "700 K", "486 K"],
     "On a temperature-entropy diagram the area under the reversible path equals heat supplied per mass. The same area over the 4.8 kJ/(kg·K) width requires mean height 2800/4.8 = 583 K.",
     "F144 MIT 8.5, mean effective temperature"),
]

# Calculations use full precision until the answer is rounded.
CHECKS = [
    (round(1.16*1200*(1-8**(-.25)), 0), 564),  # PWR-002
    (round(9.81*12*42*.9/1000, 2), 4.45),  # PWR-003
    (round(100*12000*(1250-220)/15e6, 1), 82.4),  # PWR-004
    (round(100*4000/50000, 1), 8.0),  # PWR-005
    (round(11*(800-500)/2200, 2), 1.50),  # PWR-006
    (round(15*.88*2400/1000, 2), 31.68),  # PWR-007
    (round(100*2000*.00025, 0), 50),  # PWR-008
    (round(sqrt(300*1470)), 664),  # PWR-010
    (round(5*1.25/.21, 2), 29.76),  # PWR-012
    (round(10*(400+(50**2-250**2)/2000)/1000, 2), 3.70),  # PWR-013
    (round(100*(3400-2600)/(3400-2400), 1), 80.0),  # PWR-014
    (round(.39*.5*1.2*pi*20**2*9**3/1000, 0), 214),  # PWR-015
    (round(18*1.1*(310-135-15)/1000, 2), 3.17),  # PWR-017
    (round(15*200/(2750-450), 2), 1.30),  # PWR-018
    (round(12540/(4.18*10), 0), 300),  # PWR-019
    (round(.0011*(12000-2000), 2), 11.00),  # PWR-021
    (round(100*(1-12**(-.4/1.4)), 1), 50.8),  # PWR-022
    (720e6/80000, 9000),  # PWR-023
    (round(100*3412/9000,1), 37.9),  # PWR-023
    (round(100*(1-450/(1.4*900)), 1), 64.3),  # PWR-024
    (round(100*(8.3-6.8)/(8.3-.8), 1), 20.0),  # PWR-025
    (round(2400/(2*pi*3600/60), 2), 6.37),  # PWR-026
    (round(800*16/27), 474),  # PWR-027
    (round(900*16/27), 533),  # PWR-027
    (round(85*260*.96/2400, 2), 8.84),  # PWR-028
    (round(24000*120/(3000-120), 0), 1000),  # PWR-029
    (round(18*(3300-3050)/(3050-550), 2), 1.80),  # PWR-030
    (round(8000*log(35/15)/(2*20), 1), 169.5),  # PWR-031
    (round(800*pi*16/12, 0), 3351),  # PWR-032
    (round(60*(510-230)/1000, 1), 16.8),  # PWR-034
    (round(48-1.8*2.44, 1), 43.6),  # PWR-036
    (round(6*(2700-450)/1000, 1), 13.5),  # PWR-037
    (round((8*380-160)/1000, 2), 2.88),  # PWR-038
    (round((1/.9-1)*100,1), 11.1),  # PWR-039
    (round(420+.15*2300, 0), 765),  # PWR-040
    (round(9000*(170-45)/1e6, 3), 1.125),  # PWR-041
    (round(500*.8*33475/1e6, 2), 13.39),  # PWR-042
    (round(50-30*exp(-300/200), 1), 43.3),  # PWR-043
    (29-25, 4),  # PWR-044
    (round(100*(1-10**(-.4)), 1), 60.2),  # PWR-047
    (round(2800/4.8, 0), 583),  # PWR-048
    (round((12000/.96-6*(3350-2900))/(3350-2350)+6, 1), 15.8),  # PWR-001
    (round(100*((3400-2860)+(1-(720-170)/(2860-170))*(2860-2300))/(3400-720), 1), 36.8),  # PWR-009
    (round(16/.40+20/.80-50, 1), 15.0),  # PWR-011
    (round(.40*(1+1.30*2/.21*28.97/16.04)*1.10*(230-25)/1000, 2), 2.11),  # PWR-016
    (round(100*(.9*(3400-2850)+.9*(3500-2450)-20)/((3400-190)+(3500-(3400-.9*(3400-2850)))), 1), 37.3),  # PWR-033
    (round(20000/(1.005*(.88*1400*(1-10**(-.4/1.4))-300*(10**(.4/1.4)-1)/.84)), 1), 76.1),  # PWR-035
    (round(100*(70+.34*(200-70)*(560-110)/(560-15))/200, 1), 53.2),  # PWR-046
]
