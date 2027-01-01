Q = [
    ("Output starts at 40% and rises five percentage points per °F of error. What output follows a 3°F increase in error?",
     "55% output",
     ["50% output", "45% output", "25% output"],
     "The gain adds 5 × 3 = 15 percentage points to the initial command. An increasing error with positive gain raises output to 55%.",
     "F091 Astrom and Murray 10.1, eq. 10.1 and proportional control"),
    ("A linear reset schedules 180°F and 120°F water at 0°F and 60°F outdoors respectively. What target applies at 25°F?", "155°F water", ["145°F water", "165°F water", "150°F water"], "The schedule falls 60°F over a 60°F outdoor rise. Starting at the cold end, subtract 25°F from 180°F.", "F097 EP107 lines 32-94, outdoor air reset"),
    ("After a valve stays fully open, its command remains high despite reversed error. Which controller behavior explains the delay?", "Accumulated integral windup", ["Derivative response to a step", "Proportional gain without bias", "Filtering of the derivative signal"], "A sustained error can build a large integral term after the valve reaches its limit. Reversed error must unwind that stored contribution before the command falls.", "F095 Astrom and Murray 10.4, Integrator Windup"),
    ("Pure refrigerant reaches a compressor at 48°F. Local saturation is 31°F versus 35°F at the evaporator. What suction superheat applies?",
     "17°F of superheat",
     ["13°F of superheat", "4°F of superheat", "31°F of superheat"],
     "Use the saturation temperature at the measurement point. The local difference is 48 − 31 = 17°F. Using evaporator pressure ignores suction line pressure loss.",
     "F105 Yan 2.3-2.4, regions of the phase diagram"),
    ("A cascade freezer removes 36,000 Btu/h using 9,000 Btu/h lower-stage work. What duty reaches the upper evaporator without losses?", "45,000 Btu/h", ["27,000 Btu/h", "36,000 Btu/h", "54,000 Btu/h"], "The lower condenser transfers the freezer load plus compressor input to the upper evaporator. Omitting work understates the upper-stage requirement.", "F110 EP106 lines 1363-1373 and 1622-1632, cascade condensers"),
    ("Door openings admit warmer, more humid dock air to a freezer. Which loads increase directly from that air exchange?",
     "Both sensible and latent",
     ["Sensible alone", "Latent alone", "Neither sensible nor latent"],
     "The incoming air adds sensible heat as it cools. Its excess moisture adds a latent load as water condenses or freezes.",
     "F113 EP106 Walk-In Sensible and Latent Heat Exchange, EP5 refrigerated door mixing"),
    ("Integral gain is two points per °F-minute. Error holds +3°F for four minutes, then −2°F for three. What change accumulates?", "12 percentage points up", ["36 percentage points up", "12 percentage points down", "24 percentage points down"], "The signed error area is 3 × 4 − 2 × 3 = 6°F-minutes. Multiplication by the integral gain gives a positive 12-point change.", "F092 Astrom and Murray 10.1, eq. 10.1"),
    ("Maximum supply temperatures for cooling at full airflow are 57°F north, 54°F west, 59°F south and 56°F east. Which zone limits upward reset?",
     "West zone",
     ["North zone", "South zone", "East zone"],
     "The warmest shared temperature must satisfy every zone. Above 54°F the most demanding zone cannot meet load even at maximum flow.",
     "F099 EP107 lines 261-269, Warmest Zone Supply Air Reset"),
    ("Outdoor air is cooler but higher in enthalpy than return air. How does a differential enthalpy economizer respond?", "Minimum ventilation flow", ["Maximum economizer flow", "Equal outdoor and return flows", "Flow set by dry bulb alone"], "The higher outdoor enthalpy defeats the economizer test. Minimum ventilation continues even though additional outdoor air would increase total cooling duty.", "F101 EP81 lines 217-243, limit checks"),
    ("A 20-ton cycle has 108 Btu/lb vapor leaving its evaporator. Isentropic compression would end at 120 Btu/lb, but compressor isentropic efficiency is 75%. Saturated liquid at 42 Btu/lb is subcooled 14°F, with specific heat 0.32 Btu/(lb·°F). What is the cooling COP?",
     "4.41 cooling COP",
     ["4.13 cooling COP", "5.41 cooling COP", "5.87 cooling COP"],
     "Subcooling removes 0.32 × 14 = 4.48 Btu/lb, so liquid reaches the valve at 37.52 Btu/lb. The evaporator gains 108 − 37.52 = 70.48 Btu/lb. Actual compressor work is 12 / 0.75 = 16 Btu/lb, giving a COP of 4.41. The 20-ton rating cancels out.",
     "F106 Yan 2.3-2.4, compressed liquid region, F107 Yan 5.3 throttling and F163 Yan 5.2-5.3, compressor"),
    ("A 12-ton evaporator receives refrigerant at 44 Btu/lb and discharges it at 104 Btu/lb. What mass flow is required?", "2,400 lb/h of refrigerant", ["1,385 lb/h of refrigerant", "3,273 lb/h of refrigerant", "973 lb/h of refrigerant"], "The evaporator absorbs 104 − 44 = 60 Btu/lb. Convert 12 tons to 144,000 Btu/h and divide by 60. Using outlet enthalpy alone would give about 1,385 lb/h.", "F108 Yan 5.2-5.3, heat exchanger, EP106 suction piping lines 1726-1738"),
    ("Why does a transcritical CO₂ system use a gas cooler during operation above critical pressure?", "Heat rejection occurs without condensation", ["Heat rejection requires liquid flashing", "Condensation proceeds at fixed temperature", "Evaporation occurs on the high side"], "Above critical pressure the refrigerant cools without crossing a liquid-vapor boundary. A condensing temperature at that pressure cannot be assigned.", "F111 EP106 lines 1998-2004 and 2054"),
    ("Two ideal PID loops have equal error and equal integral output. Which difference changes their derivative contributions at equal gains?", "Current slopes of the errors", ["Past maxima of the errors", "Fixed offsets of the sensors", "Sizes of the proportional biases"], "Ideal derivative action uses the instantaneous rate of error change. Equal present errors can have opposite slopes, while fixed offsets contribute no slope.", "F093 Astrom and Murray 10.1, eq. 10.1"),
    ("An economizer must hold 55°F supply air without mechanical cooling. Supply flow is 10,000 standard cfm. The fan and motor sit in the airstream after the dampers and draw 12 kW. Outdoor air is 48°F and return air is 74°F. With 1.08 Btu/(h·cfm·°F), what outdoor air fraction is needed?",
     "88% outdoor air",
     ["73% outdoor air", "58% outdoor air", "12% outdoor air"],
     "Fan heat of 12 × 3,412 = 40,944 Btu/h warms the air 3.8°F, so the dampers must deliver 51.2°F. The outdoor fraction is (74 − 51.2) / (74 − 48) = 88%. Mixing directly to 55°F gives 73% and leaves the supply too warm.",
     "F098 EP107 lines 208-216, mixed air and F034 EP60 lines 116-125"),
    ("A sensor reads 3°F low. The controller holds the indicated temperature at 72°F. What is the actual temperature?", "75°F in the room", ["69°F in the room", "72°F in the room", "78°F in the room"], "If the indicated value is actual temperature minus 3°F, then the actual temperature must be 72 + 3 = 75°F. The loop regulates the biased reading.", "F102 Astrom and Murray 10.1, figure 10.1, EP81 lines 9-18"),
    ("Subcooling lowers liquid enthalpy by 6 Btu/lb before ideal throttling. At fixed evaporator outlet, how does refrigeration effect change?", "It rises by 6 Btu/lb", ["It falls by 6 Btu/lb", "It rises by 3 Btu/lb", "It stays constant"], "The throttle passes the full enthalpy reduction to the evaporator inlet. A fixed outlet then gives a larger enthalpy rise and 6 Btu/lb more useful cooling.", "F107 Yan 5.3 throttling and heat exchanger, EP106 lines 1699-1712"),
    ("A single-phase brine loop carries 8,000 lb/h at 0.80 Btu/(lb·°F). What load warms it by 12°F?", "76,800 Btu/h", ["96,000 Btu/h", "120,000 Btu/h", "64,000 Btu/h"], "Multiply the brine flow by its specific heat and temperature rise. Assuming a water-like specific heat of 1 would overstate the load as 96,000 Btu/h.", "F112 EP106 Secondary Evaporator in a Single-Phase Secondary Loop"),
    ("Defrost supplies 12,000 Btu and meltwater carries away 7,200 Btu. Without further losses, what heat remains?", "4,800 Btu per cycle", ["7,200 Btu per cycle", "12,000 Btu per cycle", "19,200 Btu per cycle"], "Subtract the energy leaving with the meltwater from the heater input. The refrigeration system must remove the residual heat that stays inside.", "F114 EP106 lines 1044-1075, defrost"),
    ("A stable proportional loop retains steady error despite available actuator travel. Which added action removes this offset?", "Integral action on signed error", ["Derivative action on error", "Low-pass filtering of feedback", "A wider proportional band"], "Integral action continues to change output while a steady error remains. Derivative action contributes nothing once the error stops changing.", "F094 Astrom and Murray 10.1, integral action and eq. 10.2"),
    ("A noisy temperature signal causes rapid valve commands when derivative action is enabled. What targets the amplified frequencies?", "Low-pass filter in the derivative path", ["Higher derivative gain at the sensor", "Shorter integral time in the reset path", "Larger proportional gain at the output"], "Differentiation magnifies rapid fluctuations. Filtering that term attenuates high-frequency noise without increasing the proportional or integral response.", "F096 Astrom and Murray, Filtering the Derivative after figure 10.11"),
    ("A 72°F laboratory needs 2,000 cfm of ventilation at all times. Humidity control requires 52°F air leaving the coil, and the supply fan then adds 2°F. The current sensible room gain is 18,000 Btu/h. With 1.08 Btu/(h·cfm·°F), what reheat holds the room temperature?",
     "20,880 Btu/h",
     ["25,200 Btu/h", "38,880 Btu/h", "56,880 Btu/h"],
     "Air reaches the terminal at 54°F and could remove 1.08 × 2,000 × 18 = 38,880 Btu/h. The room gains only 18,000 Btu/h, so reheat must supply the 20,880 Btu/h difference. Overlooking the fan's 2°F rise gives 25,200 Btu/h.",
     "F100 EP81 lines 54-82, dual control and F012 EPZ lines 3-20, zone air heat balance"),
    ("An insulated liquid-suction exchanger removes 8 Btu/lb from liquid. Vapor enters at 98 Btu/lb. With equal mass flows, what leaves?", "106 Btu/lb of vapor", ["90 Btu/lb of vapor", "102 Btu/lb of vapor", "98 Btu/lb of vapor"], "At equal mass rates the vapor gains exactly what the liquid loses. The increase occurs after the evaporator, so the compressor receives vapor at 106 Btu/lb.", "F109 EP106 lines 1699-1712, liquid suction subcooler"),
    ("A walk-in fan draws 600 W at 80% motor efficiency. All losses and work dissipate inside. What cooling load results?",
     "2,047 Btu/h",
     ["1,638 Btu/h", "1,228 Btu/h", "2,559 Btu/h"],
     "The shaft contributes 480 W and the motor losses another 120 W. Use the full 600 W at about 3.412 Btu/h per watt.",
     "F115 EP106 lines 1000-1012, walk-in fans and heaters"),
    ("A case provides 18,000 Btu/h against 12,000 Btu/h base load. How long to remove 24,000 Btu of restocking heat?", "4 hours of cooling", ["2 hours of cooling", "1.33 hours of cooling", "0.8 hours of cooling"], "Only 18,000 − 12,000 = 6,000 Btu/h is available for pull-down. Dividing by gross capacity alone would incorrectly predict about 1.33 hours.", "F116 EP106 lines 296-304 and 476, case restocking"),
]

CHECKS = [
    ((0 - (-6)), 6),  # F107 change in outlet enthalpy minus change in inlet enthalpy
    (40+5*3, 55),  # F091
    (180-(180-120)*25/60, 155),  # F097
    (48-31, 17),  # F105
    (36000+9000, 45000),  # F110
    (2*(3*4-2*3), 12),  # F092
    (12*12000/(104-44), 2400),  # F108
    (72+3, 75),  # F102
    (8000*.8*12, 76800),  # F112
    (12000-7200, 4800),  # F114
    (98+8, 106),  # F109
    (round(600*3.412), 2047),  # F115
    (24000/(18000-12000), 4),  # F116
    (round((108-(42-.32*14))/((120-108)/.75),2), 4.41),  # SYS-010 F106
    (round(100*(74-(55-12*3412/(1.08*10000)))/(74-48)), 88),  # SYS-014 F098
    (round(1.08*2000*(72-(52+2))-18000), 20880),  # SYS-021 F100
]
