"""Original UK PPL(A) flight planning and performance exercises."""

Q = [
    # Form 1
    (
        "Under UK Air Operations, what are the passenger seating and maximum take-off mass ceilings for class B propeller aeroplanes?",
        "9 seats and 5700 kg", ["9 seats and 6000 kg", "10 seats and 5700 kg", "10 seats and 6000 kg"],
        "Both limits apply. Class B allows up to nine operational passenger seats and a maximum take-off mass up to 5700 kg, with crew seats excluded.",
        "F042 Air Ops I (94)",
    ),
    (
        "Field QNH is 998 hPa. What does an altimeter set to 1013 hPa show on the ground?",
        "Pressure altitude above field elevation", ["Pressure altitude below field elevation", "Density altitude above field elevation", "Density altitude below field elevation"],
        "Setting standard pressure gives pressure altitude. Raising the setting from 998 to 1013 hPa raises the reading above the airfield elevation.",
        "F057 SS09 pp13-14",
    ),
    (
        "No flight manual correction covers firm wet grass 12 cm long. Which CAA SS09 surface factor applies to landing?",
        "1.35", ["1.30", "1.20", "1.15"],
        "CAA Safety Sense 09 recommends multiplying the landing distance by 1.35 for wet grass up to 20 cm. The 1.30 factor is for take-off. Apply any general safety factor separately.",
        "F074 SS09 p15, SS12 p15",
    ),
    (
        "Without published accelerate-stop data for a single-engine piston aeroplane, what does CAA SS09 add to the reaction allowance?",
        "Ground rolls for take-off and landing", ["Take-off to 50 ft and landing roll", "Take-off roll and landing from 50 ft", "Both distances over a 50 ft obstacle"],
        "CAA Safety Sense 09 estimates the ground needed for acceleration and braking from the two rolls. Add distance for the pilot's reaction but leave out the airborne portions.",
        "F082 SS09 p16 Stopping distance",
    ),
    (
        "After a 345 m roll, climbing to 50 ft covers 205 m horizontally. What total take-off distance results?",
        "550 m", ["345 m", "410 m", "690 m"],
        "The distance to screen height includes the roll and the horizontal distance flown after lift-off. Add 345 m and 205 m to obtain 550 m.",
        "F050 SS09 p11 Distance vs roll, SS12 p8",
    ),
    # Form 2
    (
        "TORA is 780 m with a 90 m usable declared stopway and a 130 m clearway. What is ASDA?",
        "870 m", ["910 m", "780 m", "1000 m"],
        "Accelerate-stop distance available includes TORA and the usable stopway. Adding 90 m to 780 m gives 870 m. The clearway affects take-off distance available.",
        "F048 Air Ops I (1), SS09 p12",
    ),
    (
        "At the same lift-off IAS and mass, how does higher density altitude affect TAS and still-air ground roll?",
        "Higher TAS and longer roll", ["Lower TAS and longer roll", "Higher TAS and shorter roll", "Lower TAS and shorter roll"],
        "The same indicated airspeed in less dense air requires a higher true airspeed. In still air the wheels must therefore reach a higher groundspeed, generally extending the roll.",
        "F061 PHAK 11-16 Takeoff performance",
    ),
    ("Clean take-off to 50 ft needs 580 m. With flaps the roll is 295 m, followed by 235 m to 50 ft. What flapped distance applies?",
     "530 m",
     ["295 m", "580 m", "345 m"],
     "Add the flapped ground roll and the horizontal distance to screen height. The clean take-off figure belongs to a different configuration.",
     "F069 SS09 pp11,14, PHAK 11-20,11-27"),
    (
        "After surface corrections an unfactored take-off needs 500 m. Including the CAA SS09 general safety factor, what distance should you allow?",
        "665 m", ["715 m", "650 m", "600 m"],
        "CAA Safety Sense 09 recommends a general factor of 1.33 for take-off after other corrections. Multiplying 500 m by 1.33 gives 665 m. The 1.43 factor applies to landing.",
        "F076 SS09 p15, Skyway p54",
    ),
    ("Wind blows from 60 degrees off the runway heading at 24 kt. With cosine 60 degrees equal to 0.5, what headwind applies?",
     "12 kt",
     ["21 kt", "24 kt", "6 kt"],
     "Use the component along the runway. Multiplying 24 kt by 0.5 gives a 12 kt headwind. The crosswind is about 21 kt.",
     "F064 SS09 p14, PHAK 11-16,11-27"),
    # Form 3
    ("Under UK Air Operations, which twin with nine passenger seats falls in performance class C?",
     "Piston engines, 6100 kg MTOM",
     ["Piston engines, 5500 kg MTOM", "Turboprops, 6100 kg MTOM", "Turboprops, 5500 kg MTOM"],
     "Class C covers reciprocating-engine aeroplanes above either the seat or mass limit for class B. A piston twin above 5700 kg meets the mass test.",
     "F045 Air Ops I (95)"),
    (
        "A runway falls 9 m along a 600 m take-off run. What is the signed gradient in that direction?",
        "Minus 1.5%", ["Plus 1.5%", "Minus 0.9%", "Plus 0.9%"],
        "The height change is negative in the direction of take-off. Divide minus 9 by 600 and multiply by 100 to get minus 1.5%.",
        "F065 PHAK 11-13 Runway surface and gradient",
    ),
    (
        "A 400 m landing distance needs successive factors of 1.10 and 1.15. What distance results before other margins?",
        "506 m", ["500 m", "460 m", "484 m"],
        "Apply each factor to the adjusted distance. The first gives 440 m and the second gives 506 m. Adding both percentages to the original distance would give 500 m.",
        "F077 SS09 pp13,15, SS12 p15",
    ),
    (
        "On a flooded runway, which effect can cause a sudden loss of both braking and steering at high speed?",
        "Tyres riding on a film of water", ["Water drag on the undercarriage", "Cooling of the wheel brakes", "Water spray increasing airframe drag"],
        "Aquaplaning can lift the tyres off the runway. That reduces the grip needed to slow down and to keep straight.",
        "F086 PHAK 11-13 Dynamic hydroplaning",
    ),
    ("An aircraft crosses the threshold at 50 ft and stops 640 m beyond it. The ground roll is 375 m. Where did it touch down?",
     "265 m past the threshold",
     ["320 m past the threshold", "375 m past the threshold", "590 m past the threshold"],
     "Landing distance from screen height includes the airborne portion followed by the roll. Subtract 375 m from 640 m to find the 265 m before touchdown.",
     "F051 SS09 p11, SS12 p8"),
    # Form 4
    (
        "TORA is 920 m and LDA is 805 m. A factored landing needs 765 m. What margin remains?",
        "40 m", ["115 m", "155 m", "80 m"],
        "Compare landing distance required with landing distance available in that direction. The margin is 805 minus 765 = 40 m. Using TORA would overstate it.",
        "F049 Air Ops I (71), SS09 p12, Skyway p51",
    ),
    (
        "Elevation is 860 ft, QNH 1023 hPa. Using 1013 hPa and 27 ft/hPa, what pressure altitude applies?",
        "590 ft", ["1130 ft", "830 ft", "890 ft"],
        "QNH is 10 hPa above the reference setting. Subtract 10 x 27 ft from the elevation of 860 ft to get 590 ft.",
        "F058 SS09 p14 step 2",
    ),
    (
        "The flight manual specifies 1.18 for today's dry grass. CAA SS09 lists 1.20. Which surface adjustment should you use?",
        "Multiply once by 1.18", ["Multiply once by 1.20", "Multiply by 1.18 and 1.20", "Multiply by their mean of 1.19"],
        "CAA Safety Sense 09 gives surface factors for use when the aircraft manual lacks an applicable correction. Use the manual's 1.18 here. Applying both would count the same surface twice.",
        "F072 SS09 p15, Skyway p54",
    ),
    (
        "The manual assumes full power before brake release. How can a rolling power application affect the published take-off roll?",
        "More ground used as power builds", ["Less ground used as power builds", "Same roll if rotation IAS is unchanged", "Same roll if maximum rpm is reached"],
        "The published result assumes full thrust from the start of the roll. Accelerating with less power at first can use extra runway even if the engine later reaches the target rpm.",
        "F068 SS09 p11, Skyway p52",
    ),
    ("A strip is too short for a full accelerate-stop. How should the CAA SS09 take-off decision point change?",
     "Move it earlier to leave stopping room",
     ["Move it later to confirm acceleration", "Keep it at the expected rotation point", "Put it where the clearway begins"],
     "CAA Safety Sense 09 advises choosing a visible point early enough to stop on the runway if acceleration is poor. Waiting for the usual rotation point can leave too little braking distance.",
     "F084 SS09 p16 Decision points"),
    # Form 5
    (
        "A runway offers 810 m TORA, 120 m clearway and 60 m stopway. What take-off distance is available?",
        "930 m", ["870 m", "990 m", "810 m"],
        "The clearway extends the available distance for the initial climb. Add it to TORA to obtain 930 m. The stopway adds no distance to this figure.",
        "F047 Air Ops I (112), SS09 p12",
    ),
    (
        "Lift-off speed is 60 kt. Under CAA SS09, how does a 6 kt tailwind change a 450 m still-air take-off?",
        "Rises to 540 m", ["Rises to 495 m", "Rises to 585 m", "Rises to 518 m"],
        "The tailwind is 10% of lift-off speed. For this case CAA Safety Sense 09 estimates a factor of 1.20, giving 450 x 1.20 = 540 m before other margins.",
        "F067 SS09 p13 Performance changes",
    ),
    (
        "Take-off roll is 310 m at 10°C and 390 m at 30°C. By linear interpolation, what is it at 25°C?",
        "370 m", ["330 m", "350 m", "380 m"],
        "The temperature is three quarters of the way from 10 to 30°C. Add three quarters of the 80 m increase to 310 m to get 370 m.",
        "F070 SS09 p14, PHAK 11-20 Interpolation",
    ),
    (
        "During a rejected take-off the pilot takes 3 seconds to react at 26 m/s. What distance passes before braking?",
        "78 m", ["52 m", "87 m", "104 m"],
        "Groundspeed multiplied by reaction time gives the distance travelled before braking. At 26 metres per second for 3 seconds that adds 78 m.",
        "F083 SS09 p16, PHAK 16-11",
    ),
    (
        "Which speed marks the power-off stall or minimum steady controllable speed in the landing configuration?",
        "VS0", ["VS1", "VFE", "VY"],
        "VS0 applies to the landing configuration. VS1 refers to a specified configuration, while VFE is a flap speed limit and VY gives best rate of climb.",
        "F054 PHAK 11-18 Performance speeds",
    ),
    # Form 6
    (
        "A 4800 kg MTOM twin turbojet seats six passengers. Which UK Air Operations performance class applies, and why?",
        "Class A for the engine type and number", ["Class B for the engine type and number", "Class A for the mass and seating limits", "Class B for the mass and seating limits"],
        "UK Air Operations places all multi-engine turbojets in class A. The mass and seating figures alone cannot place a jet in the propeller aeroplane class.",
        "F044 Air Ops I (93)-(94)",
    ),
    (
        "Temperature and pressure stay constant as humidity increases. What happens to air density and take-off performance?",
        "Lower density and poorer performance", ["Higher density and poorer performance", "Lower density and better performance", "Higher density and better performance"],
        "Water vapour is less dense than the dry air it displaces at the same temperature and pressure. A rise in humidity can therefore increase the required take-off distance.",
        "F060 PHAK 11-5 Effects of humidity",
    ),
    (
        "Paved take-off needs 500 m. Without manual grass data, what does CAA SS09 give for firm dry 10 cm grass before general margins?",
        "600 m", ["575 m", "650 m", "675 m"],
        "CAA Safety Sense 09 gives a take-off factor of 1.20 for dry grass up to 20 cm. Apply it to the 500 m paved baseline to get 600 m before other margins. The smaller 1.15 factor applies to landing.",
        "F073 SS09 p15, SS12 p15",
    ),
    (
        "The manual assumes 50 ft and 65 kt at the threshold. Which crossing adds distance through both height and speed?",
        "65 ft at 72 kt", ["65 ft at 61 kt", "40 ft at 72 kt", "40 ft at 61 kt"],
        "Crossing higher extends the airborne portion, while extra speed increases the energy to lose. At 65 ft and 72 kt both exceed the figures used in the landing calculation.",
        "F080 SS09 p11, SS12 p8",
    ),
    (
        "At 58 kt TAS, what groundspeeds result from a direct 7 kt headwind then a 5 kt tailwind?",
        "From 51 to 63 kt", ["From 65 to 53 kt", "From 51 to 53 kt", "From 65 to 63 kt"],
        "Subtract the headwind from TAS for the first case and add the tailwind for the second. The lift-off groundspeed rises by 12 kt.",
        "F063 PHAK 11-15,16-9",
    ),
    # Form 7
    (
        "The required take-off ground roll fits TODA but exceeds TORA. What accounts for the shortfall?",
        "Clearway adds climb space but no usable roll", ["Stopway adds climb space but no usable roll", "Clearway adds rolling space but no climb allowance", "Stopway adds rolling space but no climb allowance"],
        "The entire ground roll has to fit within TORA. Any extra distance in TODA comes from a clearway that supports the climb after lift-off.",
        "F046 Air Ops I (117), SS09 p12, Skyway p51",
    ),
    (
        "At fixed pressure the air warms above standard. How does density altitude compare with pressure altitude?",
        "Higher, because density falls", ["Lower, because density falls", "Higher, because density rises", "Lower, because density rises"],
        "Warm air is less dense at a given pressure. Air of that lower density occurs higher in the standard atmosphere, so density altitude exceeds pressure altitude.",
        "F059 SS09 p13, PHAK 11-3 to 11-5",
    ),
    (
        "The CAA SS09 estimate for 10% extra mass starts with 400 m take-off and 500 m landing. Which pair results?",
        "480 m take-off and 550 m landing", ["440 m take-off and 600 m landing", "440 m take-off and 550 m landing", "480 m take-off and 600 m landing"],
        "CAA Safety Sense 09 estimates a 20% increase for take-off and a 10% increase for landing. The adjusted distances are 400 x 1.20 = 480 m and 500 x 1.10 = 550 m.",
        "F078 SS09 p13 Performance changes",
    ),
    ("Braking takes 180 m from 40 kt groundspeed. With the same constant deceleration, what distance is needed from 60 kt?",
     "405 m",
     ["270 m", "360 m", "450 m"],
     "At constant deceleration the distance varies with the square of starting speed. The speed ratio is 60/40, or 1.5. Multiply 180 m by 1.5 twice to get 405 m.",
     "F085 PHAK 11-12 Takeoff and landing performance"),
    (
        "VFE is 105 kt with partial flap and 85 kt with full flap. What does 85 kt specify?",
        "Maximum permitted speed with full flap", ["Minimum steady speed with full flap", "Maximum permitted speed with partial flap", "Minimum steady speed with partial flap"],
        "VFE is the maximum permitted speed with the specified flap extension. The higher limit applies to the partial setting alone.",
        "F055 PHAK 11-18 Performance speeds",
    ),
    # Form 8
    ("Trees obstruct a farm strip approach. Which length should you compare with the required landing distance from 50 ft?",
     "The distance from the safe threshold to the far end",
     ["The length from the near fence to the far fence", "The ground run for take-off in reverse", "The distance from touchdown to the far end"],
     "An approach obstacle may prevent use of the first part of a strip. Assess usable length from a threshold that allows a safe approach. The landing distance includes flight before touchdown as well as the roll.",
     "F052 SS09 p12, SS12 p5 Obstacles"),
    (
        "What is the CAA SS09 slope adjustment for landing downhill at 2% from a level-runway distance of 460 m?",
        "Increase to 506 m", ["Decrease to 414 m", "Increase to 552 m", "Decrease to 368 m"],
        "CAA Safety Sense 09 estimates 10% extra landing distance on a 2% downslope. Multiplying 460 m by 1.10 gives 506 m before other adjustments.",
        "F066 SS09 p13, SS12 p15 note 2",
    ),
    (
        "A paved runway is wet. The manual gives no correction. Which landing surface factor does CAA SS09 recommend?",
        "1.15 times dry distance", ["1.35 times dry distance", "1.30 times dry distance", "1.20 times dry distance"],
        "CAA Safety Sense 09 gives a wet paved landing factor of 1.15. The 1.35 landing factor applies to wet grass up to 20 cm. The general safety allowance is separate.",
        "F075 SS09 p15 Safety factors",
    ),
    (
        "How can residual wing lift just after touchdown affect wheel braking on a dry runway?",
        "Less wheel load and weaker braking", ["More wheel load and weaker braking", "Less wheel load and stronger braking", "More wheel load and stronger braking"],
        "Lift still supports part of the aeroplane's weight. With less load on the tyres, they can transmit less braking force before skidding.",
        "F081 PHAK 11-17 Landing performance",
    ),
    (
        "Why can a normally aspirated piston aeroplane accelerate slowly on a hot, high runway even at full throttle?",
        "Less air mass enters each cylinder", ["More air mass enters each cylinder", "Lower true speed is needed for lift-off", "Higher air density increases propeller load"],
        "High density altitude reduces the mass of air the engine can draw in. The resulting drop in available power can slow acceleration during the ground run.",
        "F062 SS09 pp13,20, PHAK 11-16",
    ),
]

CHECKS = [
    (345+205,550),  # RWY-005
    (780+90,870),  # RWY-006
    (500*1.33,665),  # RWY-009
    (-9/600*100,-1.5),  # RWY-012
    (round(400*1.10*1.15),506),  # RWY-013
    (640-375,265),  # RWY-015
    (805-765,40),  # RWY-016
    (860+(1013-1023)*27,590),  # RWY-017
    (810+120,930),  # RWY-021
    (450*1.2,540),  # RWY-022
    (310+(25-10)*(390-310)/(30-10),370),  # RWY-023
    (26*3,78),  # RWY-024
    (500*1.2,600),  # RWY-028
    ((58-7,58+5),(51,63)),  # RWY-030
    ((round(400*1.2),round(500*1.1)),(480,550)),  # RWY-033
    (180*(60/40)**2,405),  # RWY-034
    (round(460*1.1),506),  # RWY-037
]
