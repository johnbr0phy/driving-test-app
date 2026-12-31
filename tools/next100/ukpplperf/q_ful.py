"""Original UK PPL(A) flight planning and performance exercises."""

Q = [
    # Form 1
    (
        "The tanks hold 98 litres including 6 unusable litres. How much usable fuel should the log show?",
        "92 litres", ["98 litres", "104 litres", "86 litres"],
        "Deduct the 6 litres the engine cannot use. That leaves 92 litres for all planned uses, including reserves. Unusable fuel still contributes to aircraft mass.",
        "F108 SS09 pp3-4,8, NCO.OP.185(a)",
    ),
    (
        "Under UK CAA AMC1 NCO.OP.125(b) (2026), which minimum final reserve covers day VFR aeroplanes flying between different aerodromes?",
        "30 minutes at holding speed", ["45 minutes at holding speed", "30 minutes at maximum continuous cruise power", "45 minutes at maximum continuous cruise power"],
        "The CAA's accepted method uses at least 30 minutes at holding speed 1500 ft above the destination. The shorter local criterion requires a return to the same site while keeping it in sight.",
        "F121 AMC1 NCO.OP.125(b)(a)(2), ORS9 0047 p415",
    ),
    (
        "At a checkpoint 54 usable litres remain. With 70 minutes left at 24 L/h, how much should remain at touchdown?",
        "26 litres", ["30 litres", "28 litres", "22 litres"],
        "The remaining leg takes 70 divided by 60 hours and uses 28 litres. Subtract that from the measured 54 litres, leaving 26 litres. Compare the estimate with the planned final reserve.",
        "F133 Skyway p55, NCO.OP.185(a), PHAK 16-11 to 16-12",
    ),
    # Form 2
    (
        "Take-off requires 69 usable litres. Starting and taxi need 4 litres. How much is needed before starting?",
        "73 litres", ["65 litres", "69 litres", "77 litres"],
        "The aeroplane needs the full 69 litres after taxi. Adding 4 litres for ground use gives a starting requirement of 73 litres.",
        "F111 PHAK 16-11 to 16-12,10-5",
    ),
    (
        "A controlled UK Part-NCO flight has committed to one airfield. Landing fuel equals final reserve before any further ATC delay. What call is required?",
        "MINIMUM FUEL", ["MAYDAY, MAYDAY, MAYDAY FUEL", "FUEL PRIORITY", "PAN PAN FUEL"],
        "NCO.OP.185(b) requires MINIMUM FUEL when committed to a specific landing site and a clearance change or ATC delay could erode the planned final reserve. The present estimate still protects that reserve.",
        "F128 NCO.OP.185(b)",
    ),
    ("What is the first consideration under UK Part-NCO when deciding how much final reserve to protect?",
     "How much harm a forced landing could cause",
     ["How likely a forced landing would be", "How likely unexpected delays are to erode reserve", "How much fuel unexpected delays could consume"],
     "NCO.OP.125(b) first considers harm to people or property from a forced landing after fuel starvation. It then considers how likely unforeseen events are to erode the reserve.",
     "F119 NCO.OP.125(b)"),
    # Form 3
    (
        "How many litres, rounded to the nearest litre, equal 14 US gallons at 3.785 litres per US gallon?",
        "53 litres", ["64 litres", "48 litres", "58 litres"],
        "Multiply 14 by 3.785 to get 52.99 litres. The result rounds to 53 litres. Using the larger Imperial gallon would give about 64 litres.",
        "F109 SS09 p21 Unit conversions",
    ),
    (
        "For night VFR an aeroplane burns 20 L/h holding 1500 ft above destination. What minimum final reserve follows UK CAA AMC1 NCO.OP.125(b) (2026)?",
        "15 litres", ["10 litres", "20 litres", "12 litres"],
        "The CAA's accepted method for night VFR uses at least 45 minutes at holding speed at this height. Three quarters of 20 litres gives 15 litres. Use more if the risk assessment requires it.",
        "F122 AMC1 NCO.OP.125(b)(a)(3), ORS9 0047 p415",
    ),
    ("An accurate totaliser subtracts metered engine flow from correct starting fuel. What could leave less aboard than indicated?",
     "A leak upstream of the meter",
     ["A leak downstream of the meter", "A longer climb at full power", "An increase in the taxi time"],
     "The totaliser tracks fuel passing to the engine. A leak from the tank bypasses the measurement and can leave the display overstating the amount available.",
     "F132 Skyway p55 Fuel management"),
    # Form 4
    (
        "A climb uses 9 litres over 15 NM of a 105 NM leg. Cruise uses 0.2 L/NM. What total covers both phases?",
        "27 litres", ["30 litres", "21 litres", "18 litres"],
        "Climbing already covers 15 NM, leaving 90 NM to cruise. The cruise uses 18 litres. Add the 9 litres used in the climb for a total of 27 litres.",
        "F112 SS09 pp19,21, PHAK 11-23 to 11-25,16-12",
    ),
    (
        "A pilot budgets for routine delays from final reserve. Under UK CAA AMC3 NCO.OP.125(b), how should the plan change?",
        "Provide delay fuel separately from final reserve", ["Deduct expected delay fuel from final reserve", "Protect final reserve only after the delay", "Combine delay and reserve using the larger figure"],
        "CAA AMC3 calls for the pilot to protect the planned final reserve during normal operations. Expected delays and contingencies need their own allowance under UK Part-NCO.",
        "F124 AMC3 NCO.OP.125(b), ORS9 0047 p416",
    ),
    (
        "A controlled UK Part-NCO flight predicts 8 usable litres at touchdown at the nearest safe airfield against 11 litres final reserve. Which broadcast applies?",
        "MAYDAY, MAYDAY, MAYDAY FUEL", ["MINIMUM FUEL", "PAN PAN, PAN PAN, PAN PAN FUEL", "REQUEST DIRECT DUE FUEL"],
        "The estimated landing fuel at the nearest safe site is 3 litres below final reserve. NCO.OP.185(c) requires the fuel emergency broadcast now, even if the tanks still hold more than 11 litres in flight.",
        "F130 NCO.OP.185(c)",
    ),
    # Form 5
    (
        "A stronger headwind cuts groundspeed to 80 kt for 100 NM. At 24 L/h, what cruise fuel does the revised log need?",
        "30 litres", ["24 litres", "32 litres", "36 litres"],
        "The leg takes 100 divided by 80 = 1.25 hours. At 24 litres per hour the aeroplane uses 30 litres to cover that distance.",
        "F114 Skyway p55, PHAK 16-9 to 16-12",
    ),
    (
        "Approved holding figures are missing. Under UK CAA GM2 NCO.OP.125(b), which available data should you use first for holding fuel flow?",
        "Long-range or best-range cruise figures", ["Lowest available cruise power data", "Normal high-speed cruise figures", "Maximum continuous power figures"],
        "CAA GM2 directs the pilot first to long-range or best-range cruise data. Use the lowest available cruise data in the power tables if those figures are also missing.",
        "F125 GM2 NCO.OP.125(b), ORS9 0047 p416",
    ),
    (
        "Under UK Part-NCO, what should a pilot expect after declaring MINIMUM FUEL to ATC?",
        "Advice of further delays without assumed priority", ["Emergency handling with automatic priority", "Priority over arrivals but no emergency handling", "Emergency handling without further delay advice"],
        "The call warns of a possible fuel emergency if delays arise. CAA guidance says ATC should advise of further expected delays, and the pilot should expect no priority from this call alone.",
        "F129 GM1 NCO.OP.185(b),(c), ORS9 0047 p420",
    ),
    # Form 6
    (
        "A holding allowance covers 18 minutes at 25 litres per hour. What extra fuel should the pilot enter?",
        "7.5 litres", ["4.5 litres", "9.0 litres", "6.0 litres"],
        "Convert 18 minutes to 0.3 hours before multiplying by the hourly flow. The allowance is 0.3 x 25 = 7.5 litres.",
        "F110 PHAK 16-11 to 16-12, Skyway p55",
    ),
    (
        "Which aeroplane flight qualifies for the 10-minute reserve criterion in UK CAA AMC1 NCO.OP.125(b) (2026)?",
        "Day VFR returning to the same site kept in sight", ["Day VFR returning after losing sight of the site", "Night VFR returning to the same site kept in sight", "Night VFR returning after losing sight of the site"],
        "The local criterion requires day VFR, take-off and landing at the same site and continuous sight of it. The recommended minimum uses 10 minutes at maximum continuous cruise power 1500 ft above destination.",
        "F120 AMC1 NCO.OP.125(b)(a)(1), ORS9 0047 p415",
    ),
    (
        "There are 42 usable litres left, including 14 litres of protected reserve. At 21 L/h, when would reserve be reached?",
        "After 80 minutes", ["After 120 minutes", "After 40 minutes", "After 90 minutes"],
        "The quantity above reserve is 42 minus 14 = 28 litres. At 21 L/h that lasts 80 minutes. The full 120 minutes would use the reserve as well.",
        "F134 NCO.OP.185(a), AMC3 NCO.OP.125(b), PHAK 16-11 to 16-12",
    ),
    # Form 7
    ("A plan includes a destination alternate. Allow 46 litres to destination, 17 onward and 12 final reserve. What subtotal results?",
     "75 litres",
     ["58 litres", "63 litres", "70 litres"],
     "When an alternate is required, NCO.OP.125(c)(2) includes the onward leg from destination plus final reserve. The subtotal is 46 + 17 + 12 = 75 litres before any other allowances.",
     "F117 NCO.OP.125(c)"),
    ("For fuel monitoring, what reference does UK CAA AMC2 NCO.OP.125(b) recommend?",
     "Reserve set before the flight",
     ["Reserve set just after lift-off", "Reserve set at the first en-route fix", "Reserve set when descent begins"],
     "The planned quantity gives the pilot a reference for assessing the fuel state throughout the flight. Set it before departure and keep it easy to recall.",
     "F123 AMC2 NCO.OP.125(b), ORS9 0047 p415"),
    ("Before departure, which fuel quantity check does the CAA Skyway Code favour on a light aeroplane with accessible tanks?",
     "Use a calibrated dipstick",
     ["Read the panel gauges with power on", "Check the last totaliser entry", "Subtract the last flight's logged burn"],
     "A physical check suited to the aircraft is the best way to confirm fuel aboard. A gauge or a calculated balance can differ from what is actually in the tanks.",
     "F118 Skyway p55, SS09 p4"),
    # Form 8
    (
        "Planned starting fuel is 89 usable litres. A dip check confirms 37 usable litres. How much should you add?",
        "52 litres", ["42 litres", "62 litres", "46 litres"],
        "Use the confirmed usable quantity, since the log target is also usable fuel. The difference is 89 minus 37 = 52 litres.",
        "F115 Skyway p55, SS09 pp4,21",
    ),
    (
        "Higher fuel burn prompts a diversion. With 39 usable litres and a protected 14 litres, which field gives the greatest fuel margin?",
        "36 minutes away at 30 L/h", ["30 minutes away at 40 L/h", "45 minutes away at 28 L/h", "40 minutes away at 33 L/h"],
        "The 36-minute route uses 30 x 36 divided by 60 = 18 litres. The other routes need at least 20 litres each. The smallest burn leaves 21 litres at touchdown, or 7 above reserve.",
        "F135 Skyway p55, NCO.OP.185(a)",
    ),
    (
        "A UK Part-NCO flight expects a 15-minute airborne delay. Who must allow for it when planning fuel and oil?",
        "Pilot in command", ["Aerodrome operator", "Aircraft owner", "Handling agent"],
        "NCO.OP.125(a) puts this duty on the pilot in command. Planning must also account for weather, factors affecting performance and reasonably foreseeable contingencies.",
        "F116 NCO.OP.125(a)",
    ),
]

CHECKS = [
    (98-6,92),  # FUL-001
    (54-70*24/60,26),  # FUL-003
    (69+4,73),  # FUL-004
    (round(14*3.785),53),  # FUL-007
    (20*45/60,15),  # FUL-008
    (9+(105-15)*0.2,27),  # FUL-010
    (11-8,3),  # FUL-012
    (100/80*24,30),  # FUL-013
    (18/60*25,7.5),  # FUL-016
    ((42-14)/21*60,80),  # FUL-018
    (46+17+12,75),  # FUL-019
    (89-37,52),  # FUL-022
    (39-14-min(30*36,40*30,28*45,33*40)/60,7),  # FUL-023
]
