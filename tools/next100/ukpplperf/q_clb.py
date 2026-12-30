"""Original UK PPL(A) flight planning and performance exercises."""

Q = [
    # Form 1
    (
        "A departure needs 360 ft/NM at 95 kt groundspeed. What minimum steady climb rate will achieve it?",
        "570 ft/min", ["540 ft/min", "600 ft/min", "475 ft/min"],
        "At 95 kt the aeroplane covers 95 divided by 60 NM each minute. Multiply that distance by 360 ft/NM to get 570 ft/min.",
        "F091 SS09 p19, SS12 pp9,16",
    ),
    (
        "With fixed cruise fuel, which steady setting keeps the aeroplane airborne longest?",
        "88 kt at 18 L/h", ["80 kt at 20 L/h", "104 kt at 19 L/h", "112 kt at 22 L/h"],
        "Endurance depends on the fuel used per hour. The 88 kt setting uses the least each hour. The 104 kt setting gives more miles per litre but less time aloft.",
        "F100 PHAK 11-9 to 11-10",
    ),
    # Form 2
    (
        "In still air, which speed gives the greatest height gain before a nearby obstacle for a given configuration?",
        "Vx", ["Vy", "VFE", "VS0"],
        "Vx gives the best angle of climb and gains the most height in the available horizontal distance. Vy gives the greatest gain per minute.",
        "F088 SS09 p20, PHAK 11-7,11-18",
    ),
    (
        "A cruise table gives 114 kt TAS at 24 L/h. What still-air specific range follows?",
        "4.75 NM/L", ["4.25 NM/L", "5.25 NM/L", "5.75 NM/L"],
        "In an hour the aircraft covers 114 NM in still air and uses 24 litres. Dividing 114 by 24 gives 4.75 NM per litre.",
        "F101 PHAK 11-9 to 11-10 Specific range",
    ),
    # Form 3
    (
        "Climb times from sea level are 4 minutes to 2000 ft and 17 to 7000 ft. How long between levels?",
        "13 minutes", ["17 minutes", "21 minutes", "11 minutes"],
        "The 17 minutes includes the climb to 2000 ft. Subtract the first 4 minutes to obtain the remaining 13 minutes.",
        "F096 PHAK 11-23 to 11-24, SS09 p19",
    ),
    ("At 65% power the manual gives 112 kt and 26 L/h. The log uses 112 kt and 21 L/h. Over two hours, what error results?",
     "Fuel understated by 10 litres",
     ["Fuel overstated by 10 litres", "Fuel understated by 5 litres", "Fuel overstated by 5 litres"],
     "Use the flow for the planned power setting. The log budgets 42 litres for a leg requiring 52 litres at 65% power.",
     "F104 SS09 p21 Enroute, PHAK 11-24 to 11-25"),
    # Form 4
    (
        "How does greater mass generally affect maximum climb rate and the airspeed for that rate, with other conditions unchanged?",
        "Lower rate at higher speed", ["Higher rate at higher speed", "Lower rate at lower speed", "Higher rate at lower speed"],
        "The heavier aeroplane has less excess power per unit of weight. It generally reaches its lower peak climb rate at a higher airspeed.",
        "F094 PHAK 11-8, SS09 p5",
    ),
    (
        "Excluding other allowances, cruise fuel is 48 litres. At 4.5 NM/L, what still-air range remains?",
        "216 NM", ["192 NM", "224 NM", "240 NM"],
        "Each litre provides 4.5 NM. The cruise allowance therefore gives 48 x 4.5 = 216 NM. Fuel set aside for other phases and reserves stays outside this calculation.",
        "F102 PHAK 11-10, SS09 p21",
    ),
    # Form 5
    (
        "A climb starts at 600 ft AMSL and must reach 2400 ft AMSL in 4 NM. What gradient is required?",
        "450 ft/NM", ["600 ft/NM", "750 ft/NM", "300 ft/NM"],
        "Both altitudes use mean sea level, so the gain is 2400 minus 600 = 1800 ft. Divide by 4 NM to obtain 450 ft/NM.",
        "F090 SS09 p19 Climb gradient, SS12 p9",
    ),
    (
        "At high density altitude, why might a piston aeroplane's handbook call for leaning before reaching cruise?",
        "To obtain the intended climb power", ["To lower the best angle speed", "To reduce the required lift-off IAS", "To compensate for denser intake air"],
        "In thin air a mixture that is too rich may prevent the engine developing climb power. CAA Safety Sense 09 explains that leaning can be needed in the climb. Use the aircraft's own procedure.",
        "F107 SS09 p20 High terrain",
    ),
    # Form 6
    (
        "At equal mass and altitude, which pair of available and required level-flight power gives the best climb rate?",
        "125 kW available, 60 kW required", ["130 kW available, 70 kW required", "112 kW available, 55 kW required", "135 kW available, 85 kW required"],
        "Subtract the power needed for level flight from that available. The largest surplus is 125 minus 60 = 65 kW, which gives the highest climb rate.",
        "F093 PHAK 11-8 Climb performance factors",
    ),
    (
        "The cruise allowance is 63 litres at 28 L/h. How long will it last?",
        "2 h 15 min", ["2 h 25 min", "2 h 30 min", "2 h 05 min"],
        "Divide 63 by 28 to get 2.25 hours. A quarter of an hour is 15 minutes, so the allowance lasts 2 hours 15 minutes.",
        "F099 SS09 p21, PHAK 11-9,16-11 to 16-12",
    ),
    # Form 7
    ("For a fixed height gain at constant climb rate and TAS, how does replacing a headwind with a tailwind affect the climb over the ground?",
     "Shallower gradient in the same climb time",
     ["Steeper gradient in the same climb time", "Shallower gradient in less climb time", "Steeper gradient in less climb time"],
     "To gain a given height at the same rate takes the same time. The tailwind increases groundspeed so that gain is spread over more ground, giving fewer feet per mile.",
     "F092 SS09 p19, PHAK 16-9"),
    (
        "At 110 kt TAS and 18 L/h, what ground distance per litre results from a direct 20 kt headwind?",
        "5.00 NM", ["6.11 NM", "7.22 NM", "4.50 NM"],
        "The headwind reduces groundspeed to 90 kt. Divide 90 by 18 to get 5 NM per litre over the ground. Using TAS would give the still-air figure.",
        "F103 Skyway p55, PHAK 16-9 to 16-12",
    ),
    # Form 8
    (
        "The manual gives Vx at 61 kt and Vy at 76 kt. Which speed minimises time to gain altitude?",
        "76 kt", ["61 kt", "68 kt", "84 kt"],
        "Vy is the best rate speed, here 76 kt. Vx gives the best angle but can take longer to reach a chosen altitude.",
        "F089 SS09 p20, PHAK 11-7,11-18",
    ),
    (
        "Below which predicted climb rate does CAA SS09 advise against operating a single-engine aeroplane?",
        "500 ft/min", ["300 ft/min", "600 ft/min", "700 ft/min"],
        "CAA Safety Sense 09 recommends at least 500 ft/min for a single-engine aeroplane at the actual operating mass and conditions. Obstacle clearance may require more.",
        "F097 SS09 p19, Skyway p54",
    ),
]

CHECKS = [
    (360*95/60,570),  # CLB-001
    (114/24,4.75),  # CLB-004
    (17-4,13),  # CLB-005
    (48*4.5,216),  # CLB-008
    ((2400-600)/4,450),  # CLB-009
    (max(125-60,130-70,112-55,135-85),65),  # CLB-011
    (63/28*60,135),  # CLB-012
    ((110-20)/18,5),  # CLB-014
]
