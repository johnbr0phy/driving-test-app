"""Original FE Environmental practice problems. Source tags refer to facts.py."""

from math import pi, radians, sin, sqrt

Q = [
    # Form 1
    ("A brine tank wall slopes 30° above horizontal. At 1,200 kg/m³, what pressure rise occurs 4 m along the wall below the surface?",
     "23.5 kPa",
     ["33.3 kPa", "40.8 kPa", "47.1 kPa"],
     "Pressure depends on the vertical depth, which is 4 sin(30°) = 2 m. Thus the increase is 1,200 × 9.81 × 2 = 23,544 Pa, or 23.5 kPa. Using the sloping distance doubles it.",
     "F098 [density] Pressure variation with depth"),
    (
        'A submerged 60 kg float displaces 0.18 m³ of fresh water. What vertical tether force holds it down?',
        '1.18 kN downward',
        ['0.59 kN downward', '1.77 kN downward', '2.35 kN downward'],
        'The float displaces 180 kg of water, giving 1.77 kN of buoyancy. Its own weight supplies 0.59 kN downward. The tether must add (180 - 60) × 9.81 = 1,177 N, about 1.18 kN.',
        "F100 [arch] Archimedes' principle",
    ),
    ("At 3 L/s through an 80 mm full pipe, what Reynolds number applies for ν = 10⁻⁶ m²/s?",
     "About 47,700",
     ["About 59,700", "About 37,500", "About 81,600"],
     "For a full circular pipe, Re = 4Q/(πDν). Use Q = 0.003 m³/s and D = 0.080 m to get about 47,700. Using velocity without the full circular area changes the result.",
     "F108 [net2] Equation 12.18"),
    (
        'A rectangular storm channel runs 1.5 m deep across a 6 m bed. What is its hydraulic radius?',
        '1.00 m',
        ['0.60 m', '0.75 m', '1.50 m'],
        'The wetted area is 6 × 1.5 = 9 m² and the wetted perimeter is 6 + 2(1.5) = 9 m. Their ratio gives 1.00 m. Counting the free surface as boundary gives 0.60 m.',
        'F112 [hec22] Glossary and 4.2.2.3',
    ),
    (
        'Fast shallow flow meets a hydraulic jump below a sluice. How do the downstream regime and specific energy compare across a horizontal apron?',
        'Subcritical flow with less energy',
        ['Subcritical flow with more energy', 'Supercritical flow with less energy', 'Supercritical flow with more energy'],
        'The jump slows and deepens the water as the Froude number falls below one. Turbulent mixing dissipates mechanical energy, so the deeper section has less specific energy despite the greater depth.',
        'F115 [hec22] 6.1.2, pages 62-63',
    ),
    ("A water pump delivers 60 L/s against 40 m head. Pump efficiency is 75% and motor efficiency 90%. What electrical input is needed?",
     "About 34.8 kW",
     ["About 29.4 kW", "About 28.2 kW", "About 31.4 kW"],
     "Water power is about 9.8 × 0.060 × 40 = 23.52 kW. Divide by both efficiencies to find input power, 23.52/(0.75 × 0.90) = 34.8 kW. Using only pump efficiency gives shaft power.",
     "F120 [wpiw] Motor horsepower, kW"),
    # Form 2
    ("Water rises 3 m while accelerating from 2 to 4 m/s. Without pumps or losses, what pressure change results?",
     "35.4 kPa decrease",
     ["23.4 kPa decrease", "23.4 kPa increase", "35.4 kPa increase"],
     "Use density 1,000 kg/m³. The elevation rise consumes 1,000 × 9.81 × 3 = 29,430 Pa and the speed increase consumes 1,000(4² - 2²)/2 = 6,000 Pa. Pressure falls by the sum, 35.4 kPa.",
     "F102 [bern] Equation 14.16"),
    (
        'Diameter increases 20% at fixed length, flow and Hazen-Williams C. What fraction of original loss remains?',
        'About 41%',
        ['About 59%', 'About 69%', 'About 83%'],
        'Hazen-Williams loss varies inversely with diameter to the power 4.871. The new-to-old ratio is 1/(1.20^4.871), about 0.41. The 59% figure describes the reduction.',
        'F106 [network] Pipe headloss table 3.1',
    ),
    (
        'A pilot line carries viscous Newtonian oil. Which friction model and parameter fit fully developed laminar flow in a round pipe?',
        'Darcy-Weisbach with a Reynolds-based factor',
        ['Hazen-Williams with a roughness-based C', 'Darcy-Weisbach with a fully rough factor', 'Hazen-Williams with a viscosity-adjusted C'],
        'Darcy-Weisbach can represent laminar oil flow with the appropriate friction factor. A fully rough turbulent factor loses the Reynolds dependence needed here. Hazen-Williams was developed for turbulent water flow.',
        'F111 [network] Pipes, headloss formulas',
    ),
    (
        'A 0.060 m² submerged orifice links still pools whose levels differ by 0.80 m. With coefficient 0.61, what flow passes?',
        '0.145 m³/s',
        ['0.103 m³/s', '0.238 m³/s', '0.460 m³/s'],
        'Submergence makes the difference in water levels the driving head. The flow is 0.61 × 0.060 × √(2 × 9.81 × 0.80) = 0.145 m³/s. Omitting the discharge coefficient gives 0.238 m³/s.',
        'F116 [hec22] 10.3.3.2, equation 10.23',
    ),
    (
        'Pump head is 46 - 2Q² and system head is 10 + 2Q² in meters, with Q in L/s. What operating point results?',
        '3 L/s at 28 m',
        ['4 L/s at 14 m', '2 L/s at 18 m', '3 L/s at 18 m'],
        'The pump and system must agree on head at the same flow. Solve 46 - 2Q² = 10 + 2Q² to get Q² = 9. At Q = 3 L/s both curves give 28 m. The friction component alone is 18 m.',
        'F122 [doepump] Appendix C, pump efficiency selection and system curve',
    ),
    (
        'A fixed fan slows to 85% speed at constant density and similar operating conditions. How much shaft power does it save?',
        'About 39%',
        ['About 15%', 'About 28%', 'About 61%'],
        'Fan power scales with the cube of speed, so the fan still draws 0.85³ = 0.614 of the original power. The saving is 1 - 0.614 = 0.386, about 39%. The squared ratio applies to pressure.',
        'F125 [doefan] Section 1, rotational speed and fan laws',
    ),
    # Form 3
    (
        'At 83 kPa atmospheric pressure, a suction gauge reads -31 kPa. What is absolute suction pressure?',
        '52 kPa absolute',
        ['31 kPa absolute', '70 kPa absolute', '114 kPa absolute'],
        'The gauge uses the local atmosphere as its zero. Add the signed gauge reading to local pressure, 83 + (-31) = 52 kPa absolute. Using a sea-level atmospheric pressure near 101 kPa would give 70 kPa.',
        'F099 [flupid] Gauge and absolute pressure',
    ),
    (
        'Water speed is 1.2 m/s before a 300-to-200 mm pipe contraction. What steady velocity follows?',
        '2.70 m/s',
        ['0.53 m/s', '0.80 m/s', '1.80 m/s'],
        'The same flow crosses both sections. Since area varies with diameter squared, outlet speed is 1.2(300/200)² = 2.70 m/s. Using just the diameter ratio gives 1.80 m/s.',
        'F101 [matflow] Continuity equation',
    ),
    (
        'At 3 m/s, what loss comes from a valve (K = 2) and two bends (K = 0.4 each)?',
        '1.28 m of head',
        ['0.92 m of head', '1.10 m of head', '2.57 m of head'],
        'All three fittings use the same velocity head. Add their coefficients to get 2.8, then multiply by 3²/(2 × 9.81) for 1.28 m of head. Counting only one bend gives 1.10 m.',
        'F107 [network] Pipes, minor losses',
    ),
    (
        'What uniform discharge follows for area 4 m², hydraulic radius 0.75 m, slope 0.0016 and Manning n = 0.022?',
        '6.00 m³/s',
        ['0.24 m³/s', '5.45 m³/s', '7.27 m³/s'],
        "Using Manning's equation in SI, discharge is (4/0.022) × 0.75^(2/3) × √0.0016 = 6.00 m³/s. Using slope directly instead of its square root gives only 0.24 m³/s.",
        'F113 [hec22] 6.1.4, equation 6.5',
    ),
    (
        'Depth and velocity differ between stations but stay constant at each one. How is this flow classified?',
        'Steady and nonuniform',
        ['Unsteady and uniform', 'Steady and uniform', 'Unsteady and nonuniform'],
        'Steadiness concerns change with time at one location. Uniformity concerns change along the channel at one time. The readings stay constant over time but differ from station to station.',
        'F119 [hec22] 6.1.3',
    ),
    (
        'Parallel pump curves are H = 56 - Q and H = 64 - 2Q (m, L/s). At 32 m, what combined flow results?',
        '40 L/s',
        ['24 L/s', '48 L/s', '56 L/s'],
        "At 32 m head, the first pump delivers 56 - 32 = 24 L/s and the second delivers (64 - 32)/2 = 16 L/s. Parallel branches share head, so add their flows for 40 L/s. Doubling the larger pump's flow would assume identical curves.",
        'F123 [pump2] Parallel Pumping Basics',
    ),
    # Form 4
    (
        'Energy grade is 86.0 m at 5.0 m/s. With unit kinetic correction, what hydraulic grade results?',
        '84.73 m',
        ['83.45 m', '85.75 m', '87.27 m'],
        'The velocity head is 5²/(2 × 9.81) = 1.27 m. Remove it from the energy grade to obtain 86.0 - 1.27 = 84.73 m. Adding it would put the hydraulic grade above the total energy grade.',
        'F103 [hec22] 9.1.4 and 6.1.1',
    ),
    (
        'At Reynolds number 1,600, what Darcy factor applies to fully developed laminar water flow in a circular pipe?',
        '0.0400',
        ['0.0100', '0.0200', '0.0640'],
        'The laminar Darcy factor is 64/Re = 64/1,600 = 0.0400. Using 16 as the numerator gives 0.0100 and misses the factor of four in the Darcy convention.',
        'F109 [net2] Laminar friction after equation 12.18',
    ),
    ("A tube's radius and oil viscosity double at fixed length. How does resistance change under fully developed laminar Newtonian flow?",
     "Falls to one eighth",
     ["Falls to one fourth", "Rises to four times", "Rises to eight times"],
     "Poiseuille resistance scales as viscosity divided by radius to the fourth power at fixed length. The ratio is 2/2⁴ = 1/8. Considering only cross-sectional area misses the stronger radius dependence.",
     "F110 [visc] Poiseuille's law"),
    (
        'Head over a free V-notch weir rises from 0.20 to 0.30 m. At constant coefficient, what discharge ratio results?',
        '2.76 times the original flow',
        ['1.50 times the original flow', '1.84 times the original flow', '2.25 times the original flow'],
        'A triangular notch has discharge proportional to head raised to 5/2. Thus (0.30/0.20)^(5/2) = 2.76 rounded. The 1.84 factor comes from the exponent for a rectangular weir.',
        'F118 [hec22] 10.3.3.3.3, equation 10.35',
    ),
    (
        'A pump has 4.8 m available NPSH and requires 4.2 m. How does it compare with a 1.0 m safety margin?',
        'Short of the target by 0.4 m',
        ['Above the target by 0.6 m', 'Short of the target by 0.6 m', 'Above the target by 0.4 m'],
        'Available net positive suction head exceeds the pump requirement by 4.8 - 4.2 = 0.6 m. The specified margin is 1.0 m, so the installation falls short by 0.4 m despite having a positive margin.',
        'F124 [doepump] Section 2, centrifugal pumps, net positive suction head',
    ),
    (
        'A low-pressure blower draws 10 kW electrically and receives 9 kW at the shaft. At 8 m³/s and 750 Pa total rise, what is shaft-to-air efficiency?',
        '66.7%',
        ['60.0%', '75.0%', '90.0%'],
        'Useful air power equals flow times total pressure rise, or 8 × 750 = 6,000 W. Divide by 9,000 W of shaft power for 66.7%. Using 10 kW electrical input would give an overall efficiency of 60%.',
        'F126 [doefan] Section 1, best efficiency point',
    ),
]

CHECKS = [
    (round(1200*9.81*4*sin(radians(30))/1000,1), 23.5),  # F098
    (round((.18*1000-60)*9.81/1000,2), 1.18),  # F100
    (round(4*.003/(pi*.08*1e-6),-2), 47700),  # F108
    (6*1.5/(6+2*1.5), 1),  # F112
    (round(9.8*.06*40/(.75*.90),1), 34.8),  # F120
    (round((1000*9.81*3+1000*(4**2-2**2)/2)/1000,1), 35.4),  # F102
    (round(100/1.2**4.871), 41),  # F106
    (round(.61*.060*sqrt(2*9.81*.8),3), .145),  # F116
    ((sqrt((46-10)/(2+2)),10+2*3**2), (3,28)),  # F122
    (round(100*(1-.85**3)), 39),  # F125
    (83-31, 52),  # F099
    (round(1.2*(300/200)**2,2), 2.7),  # F101
    (round((2+.4*2)*3**2/(2*9.81),2), 1.28),  # F107
    (round(4/.022*.75**(2/3)*sqrt(.0016),2), 6.00),  # F113
    (56-32+(64-32)/2, 40),  # F123
    (round(86-5**2/(2*9.81),2), 84.73),  # F103
    (64/1600, .04),  # F109
    (2/2**4, .125),  # F110
    (round((.30/.20)**2.5,2), 2.76),  # F118
    (round(1-(4.8-4.2),1), .4),  # F124
    (round(100*8*750/9000,1), 66.7),  # F126
]
