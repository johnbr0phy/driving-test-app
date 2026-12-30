Q = [
    ("Counterflow streams cool from 170°F to 120°F and warm from 55°F to 100°F. Which terminal differences apply?", "70°F and 65°F", ["115°F and 20°F", "50°F and 45°F", "115°F and 70°F"], "Pair the hot inlet with the cold outlet for 170 − 100 = 70°F. The opposite end gives 120 − 55 = 65°F. A 115°F gap pairs the two inlets.", "F136 MIT 18.5, figures 18.9 to 18.11 and section 18.5.2"),
    ("An exchanger has UA of 4,800 Btu/(h·°F). Capacity rates are 3,200 and 6,000 Btu/(h·°F). How many transfer units apply?", "1.50 transfer units", ["0.80 transfer units", "0.53 transfer units", "1.88 transfer units"], "Divide conductance by the smaller capacity rate, giving 4,800 / 3,200 = 1.50. The larger rate would give 0.80.", "F139 EP90 lines 1610-1636, plant exchanger"),
    ("An electric chiller delivers 150 tons at cooling COP 5.0. About how much power does it draw?", "106 kW input", ["150 kW input", "30 kW input", "528 kW input"], "The cooling duty is 150 × 12,000 = 1,800,000 Btu/h. Divide by 3,412 Btu/h per kW and by 5. Dividing tons by COP alone leaves the wrong units.", "F144 EP120 lines 1032-1040, Constant COP Chiller"),
    ("A hotel needs simultaneous cooling and heating. Which VRF configuration transfers heat between guest rooms?", "Heat recovery with separate zone modes", ["Heat pump with a common reversing mode", "Cooling-only branches with local reheat", "Independent systems with outdoor rejection"], "Heat recovery VRF can use cooling-zone heat in zones calling for heating. A common reversing mode makes connected zones change modes together.", "F151 EP91 lines 3-9 and 32, heat recovery VRF"),
    ("An exchanger's end temperature differences are 60°F and 20°F. What log mean difference applies?", "36.4°F difference", ["40.0°F difference", "34.6°F difference", "30.0°F difference"], "Divide the difference of the terminal gaps by the natural logarithm of their ratio. The result is 40 / ln(3) = 36.4°F. The arithmetic mean gives 40°F.", "F137 MIT 18.5.2, log mean temperature difference"),
    ("Which temperature relationship rules out single-pass parallel flow in a passive two-stream exchanger?", "Cold outlet above hot outlet", ["Cold inlet below hot outlet", "Hot inlet above cold outlet", "Hot outlet above cold outlet"], "In parallel flow the streams approach one another but cannot cross. Counterflow places the outlets at opposite ends, so the cold stream can leave warmer than the hot stream exits.", "F142 MIT 18.5, flow arrangements, EP90 lines 1638-1648 and 1674-1689"),
    ("A chiller removes 600,000 Btu/h using 120,000 Btu/h. At 60,000 Btu/(h·°F) water capacity rate, what condenser rise results without losses?", "12°F water rise", ["10°F water rise", "8°F water rise", "2°F water rise"], "The condenser rejects the sum, 720,000 Btu/h. Dividing by water capacity rate gives 12°F. Cooling duty alone would give 10°F.", "F146 EP120 lines 1048-1056, condenser temperatures"),
    ("In a water–lithium bromide absorption chiller, which component uses steam to drive refrigerant vapor from the solution?",
     "Generator",
     ["Absorber", "Evaporator", "Condenser"],
     "The generator uses heat to drive vapor out of solution. The absorber takes in vapor from the low-pressure side and returns it to solution.",
     "F148 PNNL 9.4.2.2 and 9.4.3.2"),
    ("A hot stream cools 36°F. The cold stream has triple its capacity rate. Without losses, what rise follows?", "12°F on the cold side", ["36°F on the cold side", "108°F on the cold side", "9°F on the cold side"], "The same heat rate crosses both sides. Tripling the capacity rate reduces the temperature change to one third of 36°F.", "F135 MIT 18.5.2, overall heat balance"),
    ("Water streams enter at 150°F and 70°F. Their capacity rates are 2,500 and 4,000 Btu/(h·°F). What theoretical duty limit applies?", "200,000 Btu/h", ["320,000 Btu/h", "120,000 Btu/h", "520,000 Btu/h"], "The smaller capacity rate limits the transfer. Multiply 2,500 by the 80°F inlet difference. Using the larger rate would require an impossible temperature change on the smaller side.", "F140 EP90 lines 1606 and 1674-1678, ideal exchanger"),
    ("A chiller removes 960,000 Btu/h, draws 180,000 Btu/h and recovers 410,000 Btu/h for heating. What reaches the tower without losses?", "730,000 Btu/h", ["550,000 Btu/h", "1,140,000 Btu/h", "370,000 Btu/h"], "The condenser system receives cooling duty plus electrical input. Deduct only the heat recovered for use, leaving 960,000 + 180,000 − 410,000 = 730,000 Btu/h.", "F147 EP120 lines 1098-1106, heat recovery balance"),
    ("A heat pump extracts 2.8 units of cooling per unit of work. With no other losses, what heating COP applies?", "3.8 in heating mode", ["2.8 in heating mode", "1.8 in heating mode", "1.4 in heating mode"], "The heated side receives 2.8 units extracted from the source plus one unit of work. Both COP values use the same work input.", "F150 Yan 6.2.1 and 6.2.2, heat pump and refrigerator"),
    ("A counterflow exchanger must transfer 450,000 Btu/h. With U = 75 Btu/(h·ft²·°F) and LMTD = 30°F, what area is required?", "200 ft² of surface", ["80 ft² of surface", "500 ft² of surface", "150 ft² of surface"], "Each square foot transfers 75 × 30 = 2,250 Btu/h at these conditions. Divide the required duty by this flux to obtain 200 ft².", "F138 MIT 18.5.2, total heat transfer"),
    ("A heat exchanger transfers 96,000 Btu/h against a theoretical maximum of 160,000 Btu/h. What is its effectiveness?", "60% effectiveness", ["40% effectiveness", "67% effectiveness", "38% effectiveness"], "Effectiveness is actual heat rate over the maximum available from the inlet states. The unused 64,000 Btu/h represents the remaining 40%.", "F141 EP90 lines 1674-1689, heat transfer rate and outlet temperatures"),
    ("An absorption chiller delivers 70 tons using 1,100,000 Btu/h generator heat and 10,000 Btu/h pump work. What reaches its sole rejection loop?",
     "1.95 million Btu/h",
     ["1.94 million Btu/h", "1.10 million Btu/h", "0.83 million Btu/h"],
     "The evaporator absorbs 840,000 Btu/h. Both generator heat and pump work also leave through the cooling loop, giving 1,950,000 Btu/h.",
     "F149 EP120 lines 107-116, absorption chiller"),
    ("An ice tank holds 240 ton-hours and supplies its maximum 70 tons for three hours. Neglecting losses, what remains?", "30 ton-hours unused", ["210 ton-hours unused", "170 ton-hours unused", "80 ton-hours unused"], "Discharge uses 70 × 3 = 210 ton-hours. Subtract this from the initial 240 ton-hours. Even with stored energy left, the tank cannot exceed its 70-ton rate.", "F152 EP82 Discharging, available ice and heat transfer limits, NIST SP 811 B.8"),
]

CHECKS = [
    ((170-100,120-55), (70,65)),  # F136
    (4800/3200, 1.50),  # F139
    (round(150*12000/3412/5), 106),  # F144
    (round((60-20)/1.098612289,1), 36.4),  # F137
    ((600000+120000)/60000, 12),  # F146
    (36/3, 12),  # F135
    ((150-70)*2500, 200000),  # F140
    (960000+180000-410000, 730000),  # F147
    (2.8+1, 3.8),  # F150
    (450000/(75*30), 200),  # F138
    (100*96000/160000, 60),  # F141
    ((70*12000+1100000+10000)/1e6, 1.95),  # F149
    (240-70*3, 30),  # F152
]
