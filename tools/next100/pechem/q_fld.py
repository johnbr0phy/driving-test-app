import math

Q = [
    # Form 1
    ("Gas pressure is 20 kPa gauge. Two liquid layers add 8 and 15 kPa. What's bottom gauge pressure?",
     "43 kPa",
     ["23 kPa", "27 kPa", "35 kPa"],
     "The surface gas pressure acts through both layers. Sum 20, 8 and 15 kPa without adding atmospheric pressure.",
     "F109 flow PDF pp. 26–27, liquid column"),
    ("A model uses half the pipe diameter and twice the kinematic viscosity. Which velocity preserves Reynolds number?",
     "Four times original",
     ["Twice original", "Half of original", "Quarter of original"],
     "Reynolds number scales with velocity times diameter divided by kinematic viscosity. Both changes require doubling velocity.",
     "F113 L1 Important equations, Reynolds number and flow PDF p. 41"),
    ("A uniform water line drops 14 m and loses 5 m to friction. With no pump, how does pressure head change?",
     "Rises 9 m",
     ["Falls 9 m", "Rises 19 m", "Falls 19 m"],
     "Velocity heads cancel in the constant bore. Of the 14 m elevation drop, 5 m offsets friction and 9 m raises pressure head.",
     "F117 L1 Important equations, energy balance"),
    ("Two fittings have K values of 2 and 4 at respective velocity heads of 0.5 and 1.5 m. What's total loss?",
     "7 meters",
     ["5 meters", "6 meters", "9 meters"],
     "Use each fitting's own velocity head. The losses are 2 × 0.5 = 1 m and 4 × 1.5 = 6 m.",
     "F121 flow PDF p. 56, local losses"),
    ("Water gains 250 kPa. What pressure does oil of specific gravity 0.84 gain at identical head?",
     "210 kPa",
     ["298 kPa", "250 kPa", "160 kPa"],
     "For equal nozzle elevations and speeds, pressure rise scales with density. Multiply 250 by 0.84.",
     "F125 flow PDF pp. 70–71, pump differential and L1 head balance"),
    ("A pump moves liquid of density 900 kg/m³ at 40 L/s against 14 m static head and 6 m friction head. Flow must rise to 60 L/s through the same fully turbulent line. At 70% pump efficiency, what shaft power is needed?",
     "20.8 kW",
     ["14.6 kW", "17.4 kW", "34.1 kW"],
     "Friction head rises with flow squared to 6 × 1.5² = 13.5 m, while static head stays at 14 m. Total head is 27.5 m. Shaft power is 900 × 9.81 × 0.060 × 27.5/0.70 = 20,811 W, or 20.8 kW. Scaling the static head as well gives 34.1 kW.",
     "F129 flow PDF p. 74, system characteristic and pump PDF p. 110 and F124 L1 Important equations, fluid power"),
    ("A metering pump keeps stroking against a closed discharge. Which device directly limits pressure by diverting flow?",
     "Discharge relief valve",
     ["Discharge check valve", "Suction foot valve", "Pulsation dampener"],
     "A positive-displacement pump can keep forcing liquid into a blocked line. A suitable relief path carries the displaced liquid away.",
     "F133 pump PDF p. 9, displacement pump protection"),
    # Form 2
    ("A 0.4 m² hatch separates 180 and 110 kPa absolute pressures. What's net thrust?",
     "28 kN",
     ["72 kN", "44 kN", "116 kN"],
     "Subtract external from internal pressure before multiplying by area. The 70 kPa difference acts over 0.4 m².",
     "F110 flow PDF p. 29, force and pressure"),
    ("Fully developed laminar oil flow peaks at 1.6 m/s in a 0.005 m² round pipe. What's flow for Newtonian oil?",
     "4 L per second",
     ["8 L per second", "2 L per second", "6 L per second"],
     "Average velocity in the parabolic profile is 0.8 m/s. Multiplying by area gives 0.004 m³/s.",
     "F114 flow PDF pp. 40–41, velocity profiles"),
    ("Doubling pipe diameter at fixed flow and Darcy factor reduces straight-pipe head loss to which fraction?",
     "1/32",
     ["1/16", "1/8", "1/4"],
     "Speed falls to one quarter, so velocity head falls to one sixteenth. The length-to-diameter ratio also halves.",
     "F118 flow PDF pp. 53–54, Darcy equation and flow PDF p. 31"),
    ("A line can lose 15 ft including 3 ft at fittings. Pipe loses 2 ft per 100 ft. What's maximum length?",
     "600 ft",
     ["750 ft", "900 ft", "450 ft"],
     "After fittings, 12 ft of head remains for straight pipe. Six lengths of 100 ft use this allowance.",
     "F122 flow PDF pp. 53–56, total head loss"),
    ("A tank at 60 kPa absolute holds liquid 3.5 m above a pump. Density is 800 kg/m³ and vapor pressure is 25 kPa. Suction piping is 12 m of 100 mm bore at 20 L/s, with Darcy factor 0.020 and fittings K of 4.0. Required NPSH is 4.5 m. What margin remains?",
     "1.3 meters",
     ["0.5 meters", "2.7 meters", "3.5 meters"],
     "Pressure above vapor pressure gives 35,000/(800 × 9.81) = 4.46 m. Velocity is 2.55 m/s, so one velocity head is 0.331 m. Pipe friction is 2.4 velocity heads and fittings add 4.0, for a loss of 2.12 m. Available NPSH is 4.46 + 3.5 - 2.12 = 5.84 m, which leaves 1.3 m. Omitting the fittings gives 2.7 m.",
     "F126 flow PDF p. 71, net positive suction head and F121 flow PDF p. 56, local losses"),
    ("Pump head is 50 - Q² and system head is 5 + 4Q² in meters for Q in L/s. What's steady flow?",
     "3 L per second",
     ["5 L per second", "9 L per second", "4 L per second"],
     "Equal heads give 45 = 5Q². The positive root is 3 L/s, where both curves give 41 m.",
     "F130 flow PDF pp. 74–75, operating point"),
    ("A pump needs heavy throttling year-round. Which comparison most directly assesses flow oversizing?",
     "Normal flow versus best efficiency flow",
     ["Rated flow versus minimum continuous flow", "Rated head versus shutoff head", "Normal pressure versus casing pressure limit"],
     "Compare measured demand with the pump curve and its best efficiency region. Sustained throttling can dispose of excess available head.",
     "F134 pump PDF pp. 29–31, oversized pumps"),
    # Form 3
    ("An annulus has 0.10 m outer and 0.06 m inner diameters. What's flow at 2 m/s mean velocity?",
     "10.1 L per second",
     ["15.7 L per second", "2.51 L per second", "5.03 L per second"],
     "Flow area is π(0.10² - 0.06²)/4 = 0.00503 m². Multiply by 2 m/s and convert to liters per second.",
     "F111 flow PDF pp. 31–33, continuity"),
    ("Water at 1,000 kg/m³ accelerates from 2 to 6 m/s through an ideal horizontal reducer. What's pressure drop?",
     "16 kPa",
     ["8 kPa", "18 kPa", "32 kPa"],
     "With no losses, the pressure drop supplies kinetic energy. Evaluate 1,000 × (6² - 2²)/2 in pascals.",
     "F115 flow PDF pp. 44–47, Bernoulli terms"),
    ("Liquid at 950 kg/m³ flows at 25 L/s through 150 m of 100 mm bore pipe with 0.15 mm roughness, rising 6.0 m. Fully rough Darcy factors are 0.020, 0.022 and 0.026 at relative roughness 0.0010, 0.0015 and 0.0030. What pressure drop occurs from inlet to outlet?",
     "215 kPa",
     ["159 kPa", "244 kPa", "374 kPa"],
     "Relative roughness is 0.15/100 = 0.0015, so the Darcy factor is 0.022. Velocity is 3.183 m/s and dynamic pressure is 950 × 3.183²/2 = 4,813 Pa. Friction takes 0.022 × 1,500 × 4,813 = 158,800 Pa, or 159 kPa. The rise adds 950 × 9.81 × 6.0 = 55.9 kPa, giving 215 kPa.",
     "F119 flow PDF p. 54, friction factor selection and F118 flow PDF pp. 53–54, Darcy equation and F117 L1 Important equations, energy balance"),
    ("A pump lifts liquid 18 m. Destination pressure head is 6 m below supply. With 4 m losses, what head is needed?",
     "16 meters",
     ["28 meters", "8 meters", "24 meters"],
     "With negligible tank surface velocities, add elevation and pressure changes plus friction. The head is 18 - 6 + 4 m.",
     "F123 L1 Important equations, pump head"),
    ("A pump cavitates at low tank level. What improves suction conditions at fixed throughput?",
     "Enlarge the inlet piping",
     ["Increase the pump elevation", "Reduce the strainer area", "Raise the liquid temperature"],
     "A larger inlet pipe reduces friction loss for the same flow. That leaves more head above vapor pressure at the impeller.",
     "F127 pump PDF pp. 42–43 and 110, plus L1 pressure drop"),
    ("One pump supplies 20 L/s. With falling pump curves and rising system head, what could two identical parallel pumps supply?",
     "32 L/s",
     ["40 L/s", "18 L/s", "46 L/s"],
     "At the original head, the pair could supply twice the flow. Increased system resistance at higher flow shifts the intersection below that value.",
     "F131 flow PDF pp. 75–76, parallel pumps"),
    ("At fixed speed, a 5% impeller diameter trim leaves approximately what head fraction at corresponding flow?",
     "90% remains",
     ["95% remains", "86% remains", "81% remains"],
     "For a small trim, the estimated head ratio is 0.95² = 0.9025. Check the manufacturer's curves before selection.",
     "F135 pump PDF pp. 53–54, impeller trimming"),
    # Form 4
    ("A fire adds 2.5 MW to boiling liquid with latent heat 350 kJ/kg. Its vapor, at 44 kg/kmol, leaves the relief header at 320 K and 120 kPa absolute. Header velocity must not exceed 90 m/s. Which is the smallest suitable inside diameter?",
     "250 mm",
     ["150 mm", "200 mm", "300 mm"],
     "Vapor forms at 2,500/350 = 7.143 kg/s. Its density is 120 × 44/(8.314 × 320) = 1.985 kg/m³. The minimum area is 7.143/(1.985 × 90) = 0.0400 m², which needs a 226 mm bore. A 200 mm header is too small, so 250 mm is the first that works.",
     "F112 flow PDF pp. 33–36, continuity and F032 d16 Chapter 35, latent heat term and d13 Chapter 27, ideal gas law"),
    ("A thermosiphon has a 6.0 m liquid leg at 850 kg/m³ and a 6.0 m riser at a mean 500 kg/m³. Total loop losses equal 12 velocity heads, based on liquid speed in the 100 mm bore liquid leg. What is the steady circulation rate?",
     "13.4 kg per second",
     ["7.9 kg per second", "9.5 kg per second", "20.9 kg per second"],
     "The driving pressure is (850 - 500) × 9.81 × 6.0 = 20,601 Pa. It balances 12 × 850 × v²/2, so v = 2.01 m/s. With a flow area of 0.007854 m², circulation is 850 × 0.007854 × 2.01 = 13.4 kg/s. Ignoring the weight of the riser gives 20.9 kg/s.",
     "F116 flow PDF pp. 58–61, driving head for natural circulation and F121 flow PDF p. 56, local losses"),
    ("Three elbows each add 25 diameters to a 12 m pipe with 80 mm bore. What's total equivalent length?",
     "18 meters",
     ["14 meters", "20 meters", "24 meters"],
     "Each elbow represents 25 × 0.080 = 2 m of pipe. The three add 6 m to the straight run.",
     "F120 flow PDF p. 56, equivalent length"),
    ("Liquid weighing 10 kN/m³ flows at 0.04 m³/s against 30 m head. What's electrical input at 80% overall efficiency?",
     "15 kW",
     ["12 kW", "9.6 kW", "18.75 kW"],
     "Hydraulic power is 10 × 0.04 × 30 = 12 kW. Overall efficiency is hydraulic output divided by electrical input.",
     "F124 L1 Important equations, fluid power and pump PDF p. 113"),
    ("A centrifugal pump slows by 20%. At corresponding points with unchanged liquid and impeller, what shaft power remains approximately?",
     "51% remains",
     ["64% remains", "80% remains", "41% remains"],
     "Power follows the cube of speed at similar efficiency. The fraction remaining is 0.8³ = 0.512.",
     "F128 flow PDF pp. 71–73, pump laws"),
    ("Two series pumps give 23 and 18 m head at 5 L/s. What head does the pair supply at this flow?",
     "41 meters",
     ["20.5 meters", "23 meters", "36 meters"],
     "Each pump handles the same flow. Add the two head gains before deducting any connecting pipe losses.",
     "F132 flow PDF pp. 76–77, series pumps"),
    ("A centrifugal pump normally delivers 20 L/s. Maximum head now reaches 20 m against 22 m static lift. What's forward flow?",
     "0 L per second",
     ["10 L per second", "18 L per second", "20 L per second"],
     "Static lift remains at zero flow. Even the available head at shutoff falls short of the required elevation gain.",
     "F136 pump PDF pp. 55–56, variable speed drives and PDF p. 57"),
]

# Keys of the multi-step items, recomputed from the stem data.
CHECKS = [
    (round(900*9.81*.06*(14+6*1.5**2)/.7/1000,1), 20.8),  # FLD-006
    (round(35000/(800*9.81)+3.5-6.4*(.02/(math.pi*.0025))**2/19.62-4.5,1), 1.3),  # FLD-012
    (round((.022*1500*950*(.025/(math.pi*.0025))**2/2+950*9.81*6)/1000), 215),  # FLD-017
    (min(d for d in (150,200,250,300) if math.pi*(d/1000)**2/4>=2500/350/(120*44/(8.314*320))/90), 250),  # FLD-022
    (round(850*math.pi*.0025*(2*350*9.81*6/12/850)**.5,1), 13.4),  # FLD-023
]

# Keys of the multi-step items, recomputed from the stem data.
CHECKS = [
    (round(900*9.81*.06*(14+6*1.5**2)/.7/1000,1), 20.8),  # FLD-006
    (round(35000/(800*9.81)+3.5-6.4*(.02/(math.pi*.0025))**2/19.62-4.5,1), 1.3),  # FLD-012
    (round((.022*1500*950*(.025/(math.pi*.0025))**2/2+950*9.81*6)/1000), 215),  # FLD-017
    (min(d for d in (150,200,250,300) if math.pi*(d/1000)**2/4>=2500/350/(120*44/(8.314*320))/90), 250),  # FLD-022
    (round(850*math.pi*.0025*(2*350*9.81*6/12/850)**.5,1), 13.4),  # FLD-023
]

# Keys of the multi-step items, recomputed from the stem data.
CHECKS = [
    (round(900*9.81*.06*(14+6*1.5**2)/.7/1000,1), 20.8),  # FLD-006
    (round(35000/(800*9.81)+3.5-6.4*(.02/(math.pi*.0025))**2/19.62-4.5,1), 1.3),  # FLD-012
    (round((.022*1500*950*(.025/(math.pi*.0025))**2/2+950*9.81*6)/1000), 215),  # FLD-017
    (min(d for d in (150,200,250,300) if math.pi*(d/1000)**2/4>=2500/350/(120*44/(8.314*320))/90), 250),  # FLD-022
    (round(850*math.pi*.0025*(2*350*9.81*6/12/850)**.5,1), 13.4),  # FLD-023
]

# Keys of the multi-step items, recomputed from the stem data.
CHECKS = [
    (round(900*9.81*.06*(14+6*1.5**2)/.7/1000,1), 20.8),  # FLD-006
    (round(35000/(800*9.81)+3.5-6.4*(.02/(math.pi*.0025))**2/19.62-4.5,1), 1.3),  # FLD-012
    (round((.022*1500*950*(.025/(math.pi*.0025))**2/2+950*9.81*6)/1000), 215),  # FLD-017
    (min(d for d in (150,200,250,300) if math.pi*(d/1000)**2/4>=2500/350/(120*44/(8.314*320))/90), 250),  # FLD-022
    (round(850*math.pi*.0025*(2*350*9.81*6/12/850)**.5,1), 13.4),  # FLD-023
]

# Keys of the multi-step items, recomputed from the stem data.
CHECKS = [
    (round(900*9.81*.06*(14+6*1.5**2)/.7/1000,1), 20.8),  # FLD-006
    (round(35000/(800*9.81)+3.5-6.4*(.02/(math.pi*.0025))**2/19.62-4.5,1), 1.3),  # FLD-012
    (round((.022*1500*950*(.025/(math.pi*.0025))**2/2+950*9.81*6)/1000), 215),  # FLD-017
    (min(d for d in (150,200,250,300) if math.pi*(d/1000)**2/4>=2500/350/(120*44/(8.314*320))/90), 250),  # FLD-022
    (round(850*math.pi*.0025*(2*350*9.81*6/12/850)**.5,1), 13.4),  # FLD-023
]
