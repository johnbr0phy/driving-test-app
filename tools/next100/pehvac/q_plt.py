Q = [
    ("A tower cools 1,200 gpm from 95°F to 85°F at 78°F wet bulb. Evaporation carries 80% of the heat at 1,050 Btu/lb. Water weighs 8.33 lb/gal and carries 500 Btu/(h·gpm·°F). With four concentration cycles and negligible drift, what makeup is needed?",
     "12.2 gpm",
     ["15.2 gpm", "11.4 gpm", "9.1 gpm"],
     "The tower rejects 1,200 × 500 × 10 = 6,000,000 Btu/h. Evaporation is 0.80 × 6,000,000 / 1,050 = 4,571 lb/h, or 9.15 gpm. Blowdown at four cycles is one third of evaporation, 3.05 gpm, so makeup is 12.2 gpm. Assigning all of the heat to evaporation gives 15.2 gpm.",
     "F117 EP87 lines 351-357, variable speed tower, F121 DOE FEMP Cooling Tower Management and F123 EP87 lines 880-886"),
    ("What limits water droplets carried out with tower air without intentionally draining basin water?", "Drift eliminators", ["Blowdown valves", "Makeup float valves", "Basin level probes"], "Drift eliminators intercept entrained liquid in the discharge air. Blowdown deliberately removes concentrated water to control solids.", "F124 DOE FEMP Cooling Tower Management, Overview, drift and blowdown"),
    ("Which flow arrangement identifies a fire-tube steam boiler?", "Hot gas in tubes surrounded by water", ["Water in tubes surrounded by hot gas", "Steam in tubes surrounded by feedwater", "Feedwater in tubes surrounded by steam"], "Water flows inside the tubes in a water-tube boiler. In fire-tube construction the combustion products pass through tubes surrounded by water.", "F126 PNNL 9.2.2.1 and 9.2.2.2"),
    ("A boiler produces 3,200 lb/h of steam at 1,190 Btu/lb from 140 Btu/lb feedwater. What useful duty results?", "3.36 million Btu/h", ["3.81 million Btu/h", "4.26 million Btu/h", "0.45 million Btu/h"], "Steam gains 1,190 − 140 = 1,050 Btu per pound. Multiply by 3,200 lb/h. Using steam enthalpy alone credits energy already present in the feedwater.", "F131 EP119 lines 97-107, DOE Steam Tip Sheet 15 table 1"),
    ("A chiller carries 400 tons at 0.65 kW/ton. All compressor power enters the condenser water, which circulates at 1,000 gpm and reaches the tower at 97°F. Entering air has a 77°F wet bulb. With 500 Btu/(h·gpm·°F) for water, what is the tower approach?",
     "8.6°F approach",
     ["10.4°F approach", "11.4°F approach", "20.0°F approach"],
     "The tower rejects 400 × (12,000 + 0.65 × 3,412) = 5,687,120 Btu/h. At 1,000 gpm this is an 11.4°F range, so water leaves at 85.6°F. That is 8.6°F above the wet bulb. Leaving out compressor heat overstates the approach at 10.4°F.",
     "F118 EP87 lines 443-445, YorkCalc variables, F119 Yan 5.2-5.3 and F146 EP120 lines 1048-1056"),
    ("Dissolved solids measure 320 ppm in makeup and 1,440 ppm in blowdown. How many tower concentration cycles apply?", "4.5 cycles", ["3.5 cycles", "5.5 cycles", "2.2 cycles"], "Divide the dissolved solids in blowdown by the makeup concentration on the same basis. Subtracting the makeup concentration first would give the increase alone.", "F122 DOE FEMP Cooling Tower Management, Overview and Operation and Maintenance"),
    ("Boiler stack temperature rises at unchanged load, excess air and inlet conditions. Which finding explains the trend?",
     "Scale on water-side surfaces",
     ["Cleaner gas-side surfaces", "Cool air leaking into the stack", "Higher heat transfer through the tubes"],
     "Scale insulates the water from the combustion gases, leaving more heat in the stack. Improved heat transfer would tend to lower the exhaust temperature.",
     "F129 PNNL 9.2.5.2, Reduce scale and soot deposits"),
    ("A furnace delivers 170,000 Btu/h at 85% steady thermal efficiency. What burner input is needed?",
     "200,000 Btu/h of fuel",
     ["144,500 Btu/h of fuel", "250,000 Btu/h of fuel", "180,000 Btu/h of fuel"],
     "Useful output is the input times efficiency. Divide 170,000 by 0.85. Adding 15% to useful output would understate the fuel needed.",
     "F134 EP79 lines 3223-3243, Fuel-fired Air Heating Coil, Yan 5.2"),
    ("A tower rejects 4.2 million Btu/h across a 12°F range. Using water at 1 Btu/(lb·°F), what circulation rate is needed?", "350,000 lb/h of water", ["420,000 lb/h of water", "280,000 lb/h of water", "504,000 lb/h of water"], "Each pound loses 12 Btu across the tower. Dividing 4,200,000 by 12 gives the circulating mass rate. Evaporative makeup is a separate flow.", "F119 Yan 5.2-5.3, steady flow energy balance, EP87 line 357"),
    ("A tower evaporates 18 gpm and loses 0.5 gpm as drift. What blowdown maintains four concentration cycles without leaks?",
     "5.5 gpm of blowdown",
     ["6.0 gpm of blowdown", "4.0 gpm of blowdown", "4.5 gpm of blowdown"],
     "At four cycles, concentrated water losses must total 18 / (4 − 1) = 6 gpm. Drift already removes 0.5 gpm at basin concentration.",
     "F123 EP87 lines 880-886, concentration ratio"),
    ("With combustion already complete, why can excess air lower efficiency at unchanged stack temperature?", "More exhaust mass carries heat away", ["Less exhaust mass leaves per fuel unit", "Fuel heating value falls with dilution", "Water-side area shrinks at lower firing"], "The extra air must be heated and discharged. A constant exhaust temperature does not fix energy loss when the exhaust mass changes.", "F127 DOE Steam Tip Sheet 4, Combustion Efficiency"),
    ("A boiler makes 5,000 lb/h of steam at 1,190 Btu/lb from 150 Btu/lb feedwater at 80% efficiency. Its gas holds 1,000 Btu/ft³ and burns completely with 9.6 ft³ of air per ft³. With 15% excess air, what combustion airflow is needed at the same standard conditions?",
     "1,196 cfm",
     ["765 cfm", "957 cfm", "1,040 cfm"],
     "Steam output is 5,000 × 1,040 = 5,200,000 Btu/h, so burner input is 6,500,000 Btu/h or 6,500 ft³/h of gas. Air at 15% excess is 6,500 × 9.6 × 1.15 = 71,760 ft³/h, which is 1,196 cfm. Sizing on steam output alone gives 957 cfm.",
     "F131 EP119 lines 97-107, DOE Steam Tip Sheet 15 table 1 and F134 EP79 lines 3223-3243"),
    ("Tower discharge is 81°F with fan on and 91°F off. What runtime fraction averages 85°F at constant flow?", "60% of the time", ["40% of the time", "44% of the time", "67% of the time"], "The fan must provide 6°F of the 10°F possible reduction from fan-off conditions. The remaining 40% is time with the fan off.", "F120 EP87 lines 241-264, actual water temperature and fan power"),
    ("Tower makeup, blowdown and drift are 29, 6 and 1 gpm respectively. At steady level without leaks, what evaporates?", "22 gpm of water", ["24 gpm of water", "23 gpm of water", "36 gpm of water"], "With the basin level steady, makeup replaces three losses. Subtract both liquid losses from 29 gpm. Subtracting blowdown alone leaves drift in the estimate.", "F121 DOE FEMP Cooling Tower Management, Overview, EP87 line 891"),
    ("A burner receives progressively less air at constant fuel input. Which flue gas trends suggest the air supply has become inadequate?",
     "Falling oxygen and rising carbon monoxide",
     ["Rising oxygen and rising carbon monoxide", "Falling oxygen and falling carbon monoxide", "Rising oxygen and falling carbon monoxide"],
     "As less oxygen remains after combustion, incomplete burning can raise carbon monoxide and produce soot. A fall in residual oxygen alone could simply mean a reduction in excess air.",
     "F128 DOE Steam Tip Sheet 4, Combustion Efficiency"),
    ("A heat recovery section cools acid-forming exhaust below its acid dew point. What threatens the cold-end tubes?",
     "Corrosion from liquid films",
     ["Erosion by suspended dry ash", "Water-side hardness deposits", "Thermal expansion of dry gases"],
     "Acid can condense on the cooler metal and attack it. Water-side scale depends on the water chemistry and does not follow from crossing the gas dew point.",
     "F130 PNNL 9.2.5.2, recovery of heat in flue gas"),
]

CHECKS = [
    (round(3200*(1190-140)/1e6,2), 3.36),  # F131
    (1440/320, 4.5),  # F122
    (170000/.85, 200000),  # F134
    (4200000/12, 350000),  # F119
    (18/(4-1)-.5, 5.5),  # F123
    (100*(91-85)/(91-81), 60),  # F120
    (29-6-1, 22),  # F121
    (round(1200*500*(95-85)*.8/1050/(8.33*60)*4/3,1), 12.2),  # PLT-001 F117
    (round(97-400*(12000+.65*3412)/(500*1000)-77,1), 8.6),  # PLT-005 F118
    (round(5000*(1190-150)/.8/1000*9.6*1.15/60), 1196),  # PLT-012 F131
]
