Q = [
    ("A 26-by-14-inch duct receives 1-inch internal lining on every side. What flow gives 1,200 ft/min?", "2,400 cfm", ["3,033 cfm", "2,708 cfm", "1,833 cfm"], "Subtract 2 inches from each span. The clear 24-by-12-inch opening is 2 ft², so it carries 2,400 cfm. Gross dimensions would give 3,033 cfm.", "F056 OpenStax 14.5, volume flow rate and continuity"),
    ("A horizontal expansion reduces velocity pressure from 0.48 to 0.12 inches of water with 0.09 inches total loss. What static change results?", "0.27 inches of water gained", ["0.45 inches of water gained", "0.27 inches of water lost", "0.45 inches of water lost"], "The expansion releases 0.36 inches of velocity pressure. The 0.09-inch total pressure loss reduces the amount available for static regain.", "F058 EP11 lines 1500-1522, pressure loss"),
    ("Which terminal fan handles induced air alone before it joins the primary stream?", "Parallel fan-powered terminal", ["Series fan-powered terminal", "Draw-through fan after a dual-duct box", "Central fan upstream of the primary duct"], "In a parallel box the fan moves secondary air beside the primary path. A series fan handles the full mixed discharge.", "F064 EP118 lines 262-285, induction terminal arrangements"),
    ("A well-mixed zone generates 0.12 cfm of tracer. What outdoor flow holds 800 ppm indoors against 300 ppm outdoors?", "240 cfm of outdoor air", ["150 cfm of outdoor air", "400 cfm of outdoor air", "109 cfm of outdoor air"], "Ventilation must remove the generation across a 500 ppm concentration difference. Divide 0.12 by 0.0005. Using 800 ppm alone treats incoming air as clean.", "F069 EPQ lines 3-25, zone contaminant balance"),
    ("A print room receives 430 cfm directly. What exhaust flow draws another 90 cfm from the corridor?", "520 cfm exhausted", ["340 cfm exhausted", "430 cfm exhausted", "610 cfm exhausted"], "At steady flow, exhaust must carry both supplied and inward transfer air. Subtracting 90 would drive 90 cfm toward the corridor instead.", "F076 EPA Appendix B, Local Exhaust and Building Pressurization, pp. 133-134"),
    ("What round duct inside diameter carries 2,500 cfm at a mean velocity of 1,800 ft/min?", "16.0 inches", ["14.1 inches", "18.8 inches", "22.6 inches"], "The required area is 2,500 / 1,800 = 1.389 ft². For a circle, diameter is √(4 × area / π). Convert the result in feet to inches.", "F057 EP11 lines 1463-1495, circular ducts"),
    ("Air at 50°F and 90°F mixes to deliver 800 standard cfm at 65°F. For equal specific heats and no heat loss, what cold flow is needed?",
     "500 cfm from the cold deck",
     ["300 cfm from the cold deck", "400 cfm from the cold deck", "600 cfm from the cold deck"],
     "The cold fraction is (90 − 65) / (90 − 50) = 0.625. Multiplying by 800 gives 500 cfm. The other 300 cfm comes from the warm deck.",
     "F067 EP118 lines 1011-1047, dual-duct constant volume"),
    ("A round duct diameter grows by 20%. At unchanged flow and Darcy factor, what fraction of straight-run friction loss remains?", "About 40%", ["About 48%", "About 69%", "About 83%"], "Velocity squared contributes four inverse powers of diameter. The length-to-diameter term adds a fifth, leaving 1 / 1.2^5 of the original loss.", "F061 EP11 lines 1463-1540, duct sizing and Darcy-Weisbach"),
    ("A 24,000 ft³ studio receives 2,000 cfm, including 1,400 cfm recirculated. What outdoor air change rate results?", "1.5 air changes per hour", ["3.5 air changes per hour", "5.0 air changes per hour", "2.5 air changes per hour"], "Only 600 cfm comes from outdoors. Divide 600 × 60 by 24,000. Using the full supply would give five total air changes per hour.", "F071 EP62 lines 40-61, outdoor air change rate"),
    ("Particle counts fall after a filter upgrade, but solvent vapor persists. Which additional stage targets the vapor?",
     "Granular sorbent cartridge",
     ["Pleated panel with finer fibers", "Cyclone ahead of the main filter", "Cooling coil above the vapor dew point"],
     "A gas-specific medium can adsorb vapor molecules. Finer particle capture alone gives no evidence of removing a gas.",
     "F075 EPA Residential Air Cleaners, Executive Summary, adsorbent and chemisorbent media"),
    ("A Pitot traverse gives 2,800 ft/min in standard air. What velocity pressure corresponds to that speed?", "0.49 inches of water", ["0.70 inches of water", "0.24 inches of water", "1.43 inches of water"], "For air at 0.075 lb/ft³, square the ratio 2,800 / 4,005 to obtain inches of water. The unsquared ratio is about 0.70.", "F059 DOE Fan, section 1, System Characteristics pressure-loss equation before figure 1-2, coefficient 1"),
    ("A duct loses 12% of fan flow. What supply fan flow delivers 4,400 cfm to outlets?", "5,000 cfm", ["4,928 cfm", "3,872 cfm", "4,600 cfm"], "The outlets receive 88% of the fan volume. Divide 4,400 by 0.88. Adding 12% to delivered flow uses the wrong base.", "F062 DOE Fan, System Leaks, Basic Principle"),
    ("Inlet duct friction matches design, but a fan falls short after installation beside a tight inlet elbow. What explains the extra loss?",
     "Distorted flow entering the wheel",
     ["Added surface drag in the straight inlet", "Increased friction in a remote diffuser", "Leakage through a return damper"],
     "A sharp turn immediately before the wheel can create a nonuniform inlet profile. The resulting system effect can exceed the elbow loss measured under uniform conditions.",
     "F068 DOE Fan, Space Constraints and figure 1-2"),
    ("After two outdoor air changes, what fraction of excess tracer remains in an ideally mixed room without sources?", "13.5% of the initial excess", ["25.0% of the initial excess", "36.8% of the initial excess", "86.5% of the initial excess"], "The concentration excess decays as e raised to minus the number of air changes. After two changes e^(-2) is 0.135. The other 86.5% has been removed.", "F070 EPQ lines 3-25, transient balance with constant outdoor concentration"),
    ("A portable cleaner moves 450 cfm at 80% smoke removal. What is its smoke clean air delivery rate?", "360 cfm of clean air", ["90 cfm of clean air", "563 cfm of clean air", "450 cfm of clean air"], "Multiply the flow through the cleaner by the single-pass removal fraction. The 20% that penetrates represents 90 cfm of equivalent untreated flow.", "F073 EPA Residential Air Cleaners, Executive Summary, CADR"),
    ("Fitting coefficients are 0.4 and 1.2. Respective velocity pressures are 0.50 and 0.20 inches of water. What combined loss results?", "0.44 inches of water", ["0.32 inches of water", "0.68 inches of water", "0.80 inches of water"], "Use each fitting's reference velocity pressure. The losses are 0.4 × 0.50 and 1.2 × 0.20. Using the first velocity pressure twice would give 0.80.", "F060 DOE Fan, section 1 before figure 1-2, EP11 lines 1523-1540"),
    ("A series box maintains 1,100 standard cfm. Primary flow falls from 750 to 550. How must induced flow change?", "Increase by 200 cfm", ["Decrease by 200 cfm", "Increase by 350 cfm", "Decrease by 350 cfm"], "The induced stream rises from 1,100 − 750 = 350 cfm to 1,100 − 550 = 550 cfm. Its increase replaces the missing primary air.", "F065 EP118 lines 270-275 and 300-330, OpenStax 14.5 continuity"),
    ("A terminal must deliver 105 cfm of outdoor air. Its supply contains 15% outdoor air. What minimum total airflow suffices?",
     "700 cfm through the terminal",
     ["595 cfm through the terminal", "630 cfm through the terminal", "525 cfm through the terminal"],
     "Fifteen percent of total terminal flow must equal 105 cfm. Dividing by 0.15 gives 700 cfm, including 595 cfm of recirculated air.",
     "F066 EP118 lines 136-147, terminal outdoor airflow constraint"),
    ("A hall needs 300 cfm plus 8 cfm per occupant. What target remains when attendance falls from 75 to 30?",
     "540 cfm outdoors",
     ["360 cfm outdoors", "480 cfm outdoors", "900 cfm outdoors"],
     "Keep the 300 cfm base allowance and add 30 × 8 = 240 cfm. Scaling the entire original flow by occupancy would reduce the base allowance too.",
     "F072 EP62 lines 40-72 and EP88 lines 3-19"),
    ("A rack leak lets 15% of uniformly contaminated air bypass an 80% efficient particle filter. What overall removal results?",
     "68% particle removal",
     ["65% particle removal", "77% particle removal", "83% particle removal"],
     "Only 85% of the contaminated flow reaches the media. Multiplying that share by 0.80 gives 68% capture. The bypass fraction is a share of flow, not a percentage-point deduction.",
     "F074 EPA Residential Air Cleaners, figure 8 and bypass airflow, EPQ lines 3-25"),
]

CHECKS = [
    ((26-2)*(14-2)*1200/144, 2400),  # F056
    (round(.48-.12-.09,2), 0.27),  # F058
    (round(.12/((800-300)/1e6)), 240),  # F069
    (430+90, 520),  # F076
    (round(12*(4*2500/(3.14159265*1800))**.5,1), 16.0),  # F057
    (800*(90-65)/(90-50), 500),  # F067
    (round(100/1.2**5), 40),  # F061
    ((2000-1400)*60/24000, 1.5),  # F071
    (round((2800/4005)**2,2), 0.49),  # F059
    (4400/.88, 5000),  # F062
    (round(100*2.718281828**-2,1), 13.5),  # F070
    (450*.8, 360),  # F073
    (round(.4*.50+1.2*.20,2), 0.44),  # F060
    ((1100-550)-(1100-750), 200),  # F065
    (105/.15, 700),  # F066
    (300+8*30, 540),  # F072
    (round(100*.85*.8), 68),  # F074
]
