Q = [
    ("Glycol of specific gravity 1.05 flows at 330 gpm against 96 ft of head. What hydraulic power results?", "8.40 hydraulic hp", ["8.00 hydraulic hp", "7.62 hydraulic hp", "10.50 hydraulic hp"], "Hydraulic horsepower is 330 × 96 × 1.05 / 3,960 = 8.40. Using water density would give 8.00 hp before allowing for glycol's higher specific weight.", "F153 DOE Pumping System Performance section 1, Fluid power"),
    ("Impeller pressure falls below the liquid saturation pressure. What causes pitting when pressure recovers?", "Collapse of vapor cavities", ["Growth of vapor cavities", "Compression of entrained air", "Expansion of trapped inlet air"], "Low local pressure allows vapor cavities to form. Their rapid collapse as the pressure recovers can erode the impeller surface.", "F157 DOE Pumping System Performance appendix A, cavitation"),
    ("In a centrifugal compressor with a vaned diffuser, where does high-speed gas slow to recover static pressure before collection?",
     "Stationary passages after the impeller",
     ["Adjustable guide vanes before the impeller", "Flow passages in the impeller eye", "Discharge valve beyond the collector"],
     "The impeller imparts energy to the vapor. The diffuser then decelerates it, converting part of its velocity head to static pressure.",
     "F161 PNNL 9.4.2.1, centrifugal compressor"),
    ("A fan develops 3.2 inches of water at 900 rpm. Under fan-law conditions, what pressure corresponds to 1,125 rpm?",
     "5.00 inches of water",
     ["4.00 inches of water", "2.56 inches of water", "2.05 inches of water"],
     "The speed ratio is 1.25. Pressure varies with its square, so 3.2 × 1.25² = 5.00 inches. Linear scaling would give the flow ratio.",
     "F166 DOE Fan System Performance section 1, fan laws"),
    ("Hydraulic output is 18 hp at 75% pump and 90% motor efficiency. What shaft power must the coupling transmit?", "24.0 hp at the coupling", ["26.7 hp at the coupling", "20.0 hp at the coupling", "13.5 hp at the coupling"], "The coupling delivers pump input, so divide 18 by 0.75. Dividing again by motor efficiency gives electrical input expressed in horsepower, upstream of the coupling.", "F154 DOE Pumping System Performance section 1, Fluid power and pump efficiency"),
    ("Available NPSH is 15 ft against 12 ft required. How much additional suction loss preserves a 2 ft margin?", "1 ft of additional loss", ["3 ft of additional loss", "5 ft of additional loss", "2 ft of additional loss"], "The installation currently has 15 − 12 = 3 ft of margin. Only 1 ft can be spent on additional losses while retaining 2 ft.", "F158 DOE Pumping System Performance, Pump Selection, Net Positive Suction Head, p. 38"),
    ("An adiabatic compressor raises enthalpy from 116 to 141 Btu/lb at 720 lb/h. Neglecting kinetic and potential changes, what shaft input results?", "18,000 Btu/h", ["101,520 Btu/h", "83,520 Btu/h", "36,000 Btu/h"], "The required work per pound is the rise in enthalpy, 141 − 116 = 25 Btu/lb. Multiply by 720 lb/h. Outlet enthalpy includes energy delivered at the inlet.", "F163 Yan 5.2-5.3, compressor"),
    ("A fan delivers 9,600 cfm at 1,440 rpm. At corresponding operating points, what speed delivers 7,200 cfm?", "1,080 rpm", ["1,247 rpm", "1,308 rpm", "1,920 rpm"], "Flow and speed change in the same proportion for this fan. The required speed is 1,440 × 7,200 / 9,600 = 1,080 rpm.", "F165 DOE Fan System Performance section 1, fan laws"),
    ("Pump and system heads are 90 − 0.002Q² and 30 + 0.004Q² ft respectively for Q in gpm. What flow balances them?", "100 gpm through the pump", ["173 gpm through the pump", "122 gpm through the pump", "87 gpm through the pump"], "Set the heads equal, giving 0.006Q² = 60. The positive solution is 100 gpm. Subtracting the two curve coefficients would give about 173 gpm.", "F155 DOE Pumping System Performance, Select an Energy-Efficient Centrifugal Pump, figure 1"),
    ("An insulated loop receives 10 kW shaft work and half the motor losses. For 12 kW electric input, what heat reaches the liquid?", "11 kW of heat", ["12 kW of heat", "10 kW of heat", "7 kW of heat"], "Shaft work dissipates as heat in the loop. Add half of the 2 kW motor loss to 10 kW, giving 11 kW. The remaining loss heats the surroundings.", "F160 EP102 lines 164-176, pump heat to fluid"),
    ("In which refrigerant compressor do intermeshing rotors carry vapor axially in shrinking pockets?",
     "Twin screw compressor",
     ["Reciprocating compressor", "Centrifugal compressor", "Sliding vane compressor"],
     "The mating screw profiles trap vapor in shrinking pockets. A centrifugal compressor raises pressure by adding velocity and recovering static pressure.",
     "F162 PNNL 9.4.2.1, screw compressor"),
    ("Fan speed drops 20% in a purely quadratic system. With constant efficiency and density, what shaft power saving follows?", "48.8% of initial power", ["51.2% of initial power", "36.0% of initial power", "64.0% of initial power"], "The new power fraction is 0.8³ = 0.512. Subtract that fraction from one to find a 48.8% saving. The squared ratio describes pressure.", "F167 DOE Fan System Performance section 1, fan laws and system curve"),
    ("Two parallel pumps each deliver 260 gpm at 60 ft of head. After 8 ft of common losses, what reaches the load?", "520 gpm at 52 ft", ["260 gpm at 52 ft", "520 gpm at 112 ft", "260 gpm at 112 ft"], "Flow adds across parallel pumps, while their heads are equal. The load receives 520 gpm at 60 − 8 = 52 ft. Adding heads would describe series operation.", "F156 DOE Pumping System Performance section 2, Multiple Pump Arrangements, figure 14"),
    ("How does intercooling reduce compressor work for fixed stage pressures and mass flow?", "It lowers second-stage inlet volume per pound", ["It lowers first-stage inlet volume per pound", "It raises second-stage suction temperature", "It raises first-stage discharge temperature"], "Removing heat lowers the temperature and specific volume entering the next stage. Cooling after the first discharge does not lower the first-stage inlet temperature.", "F164 Yan 6.10, two-stage compression and intercooling"),
    ("A 10 shaft hp fan moves 12,000 cfm against 4.0 inches of water total pressure rise. Which efficiency is closest?",
     "75% total efficiency",
     ["53% total efficiency", "63% total efficiency", "84% total efficiency"],
     "Use total pressure and shaft power. With the 6,362 conversion, 12,000 × 4 / (6,362 × 10) gives about 0.754. Motor efficiency is outside this comparison.",
     "F168 DOE Fan System Performance section 1, Best Efficiency Point"),
    ("A fan hunts between flow rates at fixed speed. Which curve feature suggests unstable duty?", "Several system and fan curve intersections", ["One intersection on a falling fan curve", "Peak efficiency at the operating flow", "A smooth quadratic resistance curve"], "Multiple intersections allow more than one pressure-flow balance. A single crossing on the falling part of the fan curve with rising system resistance is generally stable.", "F169 DOE Fan System Performance section 1, Region of Instability"),
]

CHECKS = [
    (60-8, 52),  # F156
    (round(330*96*1.05/3960,2), 8.40),  # F153
    (round(3.2*(1125/900)**2,2), 5.00),  # F166
    (18/.75, 24.0),  # F154
    (15-12-2, 1),  # F158
    (720*(141-116), 18000),  # F163
    (1440*7200/9600, 1080),  # F165
    (round(((90-30)/(.002+.004))**.5), 100),  # F155
    (10+.5*(12-10), 11),  # F160
    (round(100*(1-.8**3),1), 48.8),  # F167
    (260*2, 520),  # F156
    (round(100*12000*4/(6362*10)), 75),  # F168
]
