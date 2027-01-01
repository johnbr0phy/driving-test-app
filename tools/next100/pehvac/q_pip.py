Q = [
    ("A closed water loop rises 60 ft. Its common piping loses 22 ft of head at total flow. Parallel branch A loses 14 ft in piping and 10 ft in its coil. Branch B loses 6 ft in piping and 9.1 psi in its coil. At 62.4 lb/ft³, what pump head is needed?",
     "49 ft of water",
     ["46 ft of water", "73 ft of water", "109 ft of water"],
     "Branch A loses 24 ft. The coil in branch B loses 9.1 × 144 / 62.4 = 21 ft, so that branch needs 27 ft and governs. Adding the 22 ft common loss gives 49 ft. The 60 ft rise cancels around a closed loop, and parallel branch losses do not add.",
     "F078 DOE Pump, section 1, closed-loop and open-loop systems and F080 OpenStax 14.1, pressure due to depth"),
    ("A tank holds oil of specific gravity 0.80. What pressure increase occurs 30 ft below the surface?", "10.4 psi increase", ["13.0 psi increase", "16.2 psi increase", "24.0 psi increase"], "Use the oil's specific weight, 0.80 × 62.4 lbf/ft³. Multiply by depth and divide by 144 in²/ft². Ignoring the gravity factor gives the water value.", "F080 OpenStax 14.1, pressure due to depth and specific gravity, NIST B.8 inch and foot"),
    ("An inverted bucket trap becomes air-bound during startup. Which blocked passage would keep gas inside the bucket?",
     "Small bleed hole in the crown",
     ["Condensate drain below the trap", "Strainer ahead of the inlet", "Water seal around the rim"],
     "The small vent releases noncondensable gas so the bucket can lose buoyancy and drop. Trapped gas can hold the outlet closed.",
     "F087 PNNL 9.3.2.1, figure 9.3.1"),
    ("Open tank levels lie 8 and 45 ft above the pump. What head lifts water uphill through 17 ft of losses?", "54 ft of liquid", ["70 ft of liquid", "62 ft of liquid", "37 ft of liquid"], "Measure static lift between the two free surfaces, giving 45 − 8 = 37 ft. Add 17 ft for the piping. Flooded suction reduces the lift.", "F079 DOE Pump, section 1, open-loop systems, OpenStax 14.6"),
    ("A round laminar oil line doubles in length as diameter grows 20%. At fixed viscosity and pressure drop, how does flow change?", "It rises about 4%", ["It falls about 28%", "It rises about 44%", "It falls about 40%"], "For developed laminar flow in a round tube, capacity scales as diameter to the fourth power divided by length. The ratio 1.2^4 / 2 = 1.037 nearly offsets the extra length.", "F083 OpenStax 14.7, Poiseuille law"),
    ("What passive device prevents reverse flow through an idle pump connected across common headers?", "Check valve on each discharge", ["Balancing valve on each inlet", "Relief valve across each pump", "Check valve after the common header"], "A discharge check closes when header pressure would drive water back through its own pump. One common check still permits circulation between the parallel branches.", "F086 DOE Pump, section 1, Valves"),
    ("Water accelerates from 4 to 12 ft/s in an ideal horizontal reducer. By how much does static pressure head decrease?",
     "1.99 ft of head",
     ["0.99 ft of head", "2.24 ft of head", "1.36 ft of head"],
     "The velocity head increases by (12² − 4²) / (2 × 32.2) ft. Static head falls by the same amount. Squaring the speed difference instead gives about 0.99 ft.",
     "F081 OpenStax 14.6, Bernoulli equation"),
    ("Which observation most strongly suggests a faulty condensate trap rather than normal flashing?",
     "Live steam escaping through the seat",
     ["Vapor forming beyond the outlet", "Warm water entering the return", "A plume during a pressure drop"],
     "Condensate can flash after a pressure drop, so a visible plume alone cannot establish failure. Confirmed continuous live steam loss warrants investigating the trap.",
     "F090 DOE Steam Tip 1 opening, PNNL 9.3.1, Yan 5.3"),
    ("A float and thermostatic trap drains condensate normally but holds startup air. Which part controls air release?",
     "Temperature-sensitive element",
     ["Float-operated drain valve", "Condensate level linkage", "Inlet check mechanism"],
     "The thermostatic element opens to vent cool air during startup. Liquid level operates the separate condensate discharge valve.",
     "F088 PNNL 9.3.2.2, figure 9.3.4"),
    ("Primary pumps send 400 gpm of 42°F water past an open decoupler. Secondary pumps draw 520 gpm for the coils, and coil return water arrives at 56°F. Neglecting pipe and pump heat gains, what water temperature reaches the coils?",
     "45.2°F at the coils",
     ["42.0°F at the coils", "49.0°F at the coils", "52.8°F at the coils"],
     "The secondary loop draws 120 gpm more than the primary supplies, so return water flows backward through the decoupler. The coils receive (400 × 42 + 120 × 56) / 520 = 45.2°F. Assuming 42°F overlooks the reversed flow.",
     "F082 OpenStax 14.5, equation of continuity and F135 MIT 18.5.2, overall heat balance"),
    ("Glycol flows at 3 ft/s through a 2-inch bore. At kinematic viscosity 0.00005 ft²/s, what is the Reynolds number?", "10,000", ["120,000", "5,000", "20,000"], "Convert the inside diameter to 2 / 12 ft. Velocity times diameter divided by kinematic viscosity is 3 × (2 / 12) / 0.00005 = 10,000. Radius would halve the result.", "F084 OpenStax 14.7, Reynolds number"),
    ("Condensate at 280 Btu/lb throttles adiabatically. Downstream saturated liquid and vapor enthalpies are 180 and 1,150 Btu/lb. What fraction flashes?",
     "10.3% by mass",
     ["8.7% by mass", "24.3% by mass", "28.9% by mass"],
     "The entering condensate has 100 Btu/lb above the downstream saturated liquid. Divide by the latent interval of 1,150 − 180 = 970 Btu/lb. The remainder stays liquid.",
     "F089 Yan 5.3 throttling and 2.3 two-phase mixture"),
]

CHECKS = [
    (round(.8*62.4*30/144,1), 10.4),  # F080
    (45-8+17, 54),  # F079
    (round((1.2**4/2-1)*100), 4),  # F083
    (round((12**2-4**2)/(2*32.2),2), 1.99),  # F081
    (round(3*2/12/.00005), 10000),  # F084
    (round(100*(280-180)/(1150-180),1), 10.3),  # F089
    (round(22+max(14+10,6+9.1*144/62.4),6), 49),  # PIP-001 F078
    (round((400*42+(520-400)*56)/520,1), 45.2),  # PIP-010 F082
]
