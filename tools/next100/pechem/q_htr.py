import math

Q = [
    # Form 1
    ("Insulation conducts 60 W/m² across 40 mm. With k = 0.08 W/(m·K), what's steady temperature drop?",
     "30 K",
     ["12 K", "48 K", "75 K"],
     "Multiply flux by thickness in meters and divide by conductivity. The drop is 60 × 0.040/0.08.",
     "F065 heat PDF pp. 28–31, Fourier conduction"),
    ("An isothermal wire has 1 mm radius. Which insulated radius maximizes loss for k = 0.06 W/(m·K) and h = 12 W/(m²·K)?",
     "5 millimeters",
     ["2 millimeters", "8 millimeters", "12 millimeters"],
     "Cylindrical insulation has critical radius k/h. Here it is 0.005 m, where total thermal resistance reaches a minimum.",
     "F069 ht Section 2.3, critical radius of insulation"),
    ("Film coefficients are 100 and 200 W/(m²·K). A flat wall adds 0.005 m²·K/W. What's overall U?",
     "50 W/(m²·K)",
     ["67 W/(m²·K)", "100 W/(m²·K)", "40 W/(m²·K)"],
     "Add the three resistances on the common area. Their sum is 0.010 + 0.005 + 0.005 = 0.020 m²·K/W. Its reciprocal is 50.",
     "F073 heat PDF pp. 43–45, overall resistance"),
    ("A fluid has viscosity 2 mPa·s, Cp 3 kJ/(kg·K) and conductivity 0.4 W/(m·K). What's Prandtl number?",
     "15",
     ["6", "2.4", "3.75"],
     "Use 0.002 Pa·s and 3,000 J/(kg·K). Multiplying them and dividing by 0.4 W/(m·K) gives 15.",
     "F077 ht Section 6.4, Prandtl number"),
    ("A single-pass counterflow exchanger cools 3.0 kg/s of oil from 130 to 60°C while water warms from 25 to 75°C. Oil Cp is 2.2 kJ/(kg·K). Clean U is 400 W/(m²·K) and total fouling resistance is 0.0006 m²·K/W. What area is needed?",
     "32.4 m²",
     ["26.1 m²", "40.9 m²", "19.8 m²"],
     "Duty is 3.0 × 2.2 × 70 = 462 kW. End differences are 55 K and 35 K, giving a log mean of 44.2 K. Fouling makes 1/U = 0.0025 + 0.0006 = 0.0031 m²·K/W, so U = 322.6 W/(m²·K). Area is 462,000/(322.6 × 44.2) = 32.4 m². Clean U gives only 26.1 m².",
     "F081 heat PDF pp. 53–55, flow directions and ht section 3.2 PDF pp. 123-125 and F082 heat PDF pp. 42 and 58, logarithmic mean and F074 ht Section 2.4, fouling resistance"),
    ("Maximum duty is 400 kW. At 75% effectiveness, what's the 6 kW/K cold stream's temperature rise?",
     "50 K",
     ["66.7 K", "37.5 K", "16.7 K"],
     "Recovered heat is 0.75 × 400 = 300 kW. Divide by the cold capacity rate of 6 kW/K.",
     "F085 ht Section 3.3, equation 3.17 and PDF p. 125"),
    # Form 2
    ("Layer resistances from hot to cold are 0.03 and 0.07 m²·K/W. Faces are 180°C and 80°C. What's interface temperature?",
     "150°C",
     ["110°C", "130°C", "100°C"],
     "The first layer accounts for 30% of the total resistance. Subtract 30% of the 100°C drop from 180°C.",
     "F066 heat PDF pp. 31–33, series resistances"),
    ("Steel balls 20 mm in diameter at 25°C enter a 500°C furnace with a film coefficient of 60 W/(m²·K). Steel has conductivity 40 W/(m·K), density 7,800 kg/m³ and Cp 500 J/(kg·K). How long until the balls reach 300°C?",
     "187 seconds",
     ["118 seconds", "281 seconds", "562 seconds"],
     "Volume over area is 0.020/6 = 0.00333 m. The Biot number is 60 × 0.00333/40 = 0.005, so each ball stays nearly uniform in temperature. The time constant is 7,800 × 500 × 0.020/(6 × 60) = 216.7 s. The remaining difference is 200/475 = 0.421, and -ln(0.421) = 0.865, giving 187 s. Using the radius as the length gives 562 s.",
     "F070 ht Section 1.3, Biot criterion and F071 ht Section 1.3, lumped capacity time response"),
    ("Fouling lowers U from 500 to 400 W/(m²·K). What area-specific resistance did deposits add?",
     "0.0005 m²·K/W",
     ["0.0020 m²·K/W", "0.0025 m²·K/W", "0.0045 m²·K/W"],
     "Subtract the original resistance from the new one on the same area. The change is 1/400 - 1/500.",
     "F074 ht Section 2.4, fouling resistance"),
    ("A coating lowers emissivity from 0.8 to 0.5. At unchanged surface temperature, how much does emitted power fall?",
     "37.5% decrease",
     ["30.0% decrease", "60.0% decrease", "62.5% decrease"],
     "The coating leaves 0.5/0.8 = 62.5% of the original emission. The reduction is 37.5%.",
     "F078 heat PDF pp. 48–49, emissivity and ht PDF p. 47, Eqs. 1.33-1.35"),
    ("Counterflow streams run 160 to 100°C and 60 to 80°C. What's the log mean difference?",
     "57.7 K",
     ["60.0 K", "49.7 K", "72.1 K"],
     "End differences are 160 - 80 = 80 K and 100 - 60 = 40 K. Divide their difference by ln(80/40).",
     "F082 heat PDF pp. 42 and 58, logarithmic mean and ht section 3.2 PDF pp. 123-125"),
    ("UA is 12 kW/K and capacity rates are 3 and 6 kW/K. What's NTU?",
     "4",
     ["2", "1.33", "2.67"],
     "Divide overall conductance by the smaller stream capacity rate. The ratio is 12/3.",
     "F086 ht Section 3.3, equation 3.18"),
    # Form 3
    ("Parallel wall paths have U values of 2 and 8 W/(m²·K). The first covers 75%. What's effective U?",
     "3.5 W/(m²·K)",
     ["5.0 W/(m²·K)", "6.5 W/(m²·K)", "2.5 W/(m²·K)"],
     "Both paths span the same temperatures. Weight each conductance by area to get 0.75 × 2 + 0.25 × 8.",
     "F067 heat PDF p. 31, resistance analogy and ht section 2.4 PDF pp. 94-95"),
    ("A lumped part has thermal capacity 600 J/K and conductance 5 W/K. When does excess temperature halve?",
     "83 s",
     ["120 s", "60 s", "173 s"],
     "The time constant is 600/5 = 120 s. Exponential decay to half the initial excess takes 120 ln(2) seconds.",
     "F071 ht Section 1.3, lumped capacity time response"),
    ("Inside h is 600 W/(m²·K). Outside area is 50% larger. What's equivalent outside-area h?",
     "400 W/(m²·K)",
     ["900 W/(m²·K)", "300 W/(m²·K)", "600 W/(m²·K)"],
     "Preserve the product of film coefficient and area. Divide 600 by the area ratio of 1.5.",
     "F075 heat PDF pp. 43–45, cylindrical film resistances"),
    ("A small gray object at 600 K faces a large 300 K enclosure. What fraction of emitted power is net loss?",
     "15/16",
     ["7/8", "3/4", "1/2"],
     "The returning absorbed power is (300/600)⁴ of emission. Subtract 1/16 from one for net loss.",
     "F079 ht PDF p. 47, Eqs. 1.34 and 1.35"),
    ("Steam condensing at 120°C heats water from 20 to 80°C in turbulent tube flow. The water film controls heat transfer, and its coefficient varies with velocity to the 0.8 power. Water flow then doubles at the same inlet and steam temperatures. What is the new outlet temperature?",
     "75°C",
     ["50°C", "57°C", "80°C"],
     "Initially the steam-to-water difference falls from 100 to 40 K, so UA/(flow × Cp) = ln(2.5) = 0.916. Doubling flow raises U by 2^0.8 = 1.741, so the ratio becomes 0.916 × 1.741/2 = 0.798. The outlet difference is 100 × exp(-0.798) = 45 K, giving 75°C. Holding U constant gives 57°C.",
     "F083 heat PDF pp. 44 and 58, exchanger area and ht section 3.2 PDF pp. 123-125 and F082 heat PDF pp. 42 and 58, logarithmic mean"),
    ("What effectiveness can an infinitely long parallel-flow exchanger approach with equal constant heat capacity rates?",
     "0.50",
     ["0.37", "0.63", "1.00"],
     "Both streams approach the midpoint of their inlet temperatures. Each achieves half the largest possible temperature change.",
     "F087 ht Section 3.3, parallel-flow effectiveness"),
    # Form 4
    ("For identical pipe insulation, compare equal lengths spanning radii 1 to 2 versus 2 to 4 cm. Which resists more?",
     "Both resist equally",
     ["First resists twice as much", "Second resists twice as much", "First resists four times as much"],
     "Radial resistance scales with the logarithm of the radius ratio for fixed length and material. Both ratios are two.",
     "F068 heat PDF pp. 34–36, cylindrical wall"),
    ("Oil at 0.10 kg/s enters a uniformly heated tube at 60°C. The tube has a 20 mm bore and is 3.0 m long. Oil Cp is 2.0 kJ/(kg·K) and the film coefficient is 800 W/(m²·K). The oil cokes where the wall reaches 160°C. What is the limiting heat flux?",
     "45.6 kW per m²",
     ["58.1 kW per m²", "80.0 kW per m²", "106 kW per m²"],
     "The wall is hottest at the outlet, where the oil is hottest. Heated area is π × 0.020 × 3.0 = 0.1885 m², so each kW/m² warms the oil by 0.1885/0.20 = 0.9425 K. The film adds 1/0.800 = 1.25 K per kW/m². The allowable flux is 100/(0.9425 + 1.25) = 45.6 kW/m². Ignoring the oil temperature rise gives an unsafe 80.0 kW/m².",
     "F072 heat PDF p. 41, Eq. 2-9 and d38 Section 5.2, control-volume energy equation"),
    ("Nu is 24 in a 30 mm tube. Fluid conductivity is 0.15 W/(m·K). What's the film coefficient?",
     "120 W/(m²·K)",
     ["80 W/(m²·K)", "160 W/(m²·K)", "240 W/(m²·K)"],
     "Tube diameter is 0.030 m. Multiply 24 by 0.15 and divide by 0.030.",
     "F076 ht Equation 6.5a, Nusselt number"),
    ("At fixed heat flux, a continuous vapor layer replaces nucleate boiling. How do film coefficient and wall superheat change?",
     "Coefficient falls, superheat rises",
     ["Coefficient falls, superheat falls", "Coefficient rises, superheat rises", "Coefficient rises, superheat falls"],
     "A vapor blanket separates liquid from the surface. The resulting lower coefficient requires more superheat to carry a given heat flux.",
     "F080 heat PDF pp. 62–64, boiling curve"),
    ("Inlet temperatures differ by 40 K. Capacity rates are 3 and 5 kW/K. What's maximum duty?",
     "120 kW",
     ["200 kW", "80 kW", "160 kW"],
     "The stream with smaller heat capacity rate limits heat recovery. It can change temperature by at most 40 K.",
     "F084 ht Section 3.3, equation 3.16"),
    ("Feed preheating recovers 75 kW from product previously cooled by water. With both targets unchanged, what's the utility effect?",
     "Heating and cooling each fall 75 kW",
     ["Heating and cooling each fall 37.5 kW", "Heating falls 75 kW, cooling stays constant", "Cooling falls 75 kW, heating stays constant"],
     "The feed needs 75 kW less external heat. Removing the same energy from the product also saves 75 kW of cooling.",
     "F088 heat PDF pp. 56–57, regeneration"),
]

# Keys of the multi-step items, recomputed from the stem data.
CHECKS = [
    (round(462000*.0031/(20/math.log(55/35)),1), 32.4),  # HTR-005
    (round(7800*500*.02/360*math.log(475/200)), 187),  # HTR-008
    (round(120-100*.4**(2**-.2)), 75),  # HTR-017
    (round(100/(math.pi*.06/.2+1.25),1), 45.6),  # HTR-020
]

# Keys of the multi-step items, recomputed from the stem data.
CHECKS = [
    (round(462000*.0031/(20/math.log(55/35)),1), 32.4),  # HTR-005
    (round(7800*500*.02/360*math.log(475/200)), 187),  # HTR-008
    (round(120-100*.4**(2**-.2)), 75),  # HTR-017
    (round(100/(math.pi*.06/.2+1.25),1), 45.6),  # HTR-020
]

# Keys of the multi-step items, recomputed from the stem data.
CHECKS = [
    (round(462000*.0031/(20/math.log(55/35)),1), 32.4),  # HTR-005
    (round(7800*500*.02/360*math.log(475/200)), 187),  # HTR-008
    (round(120-100*.4**(2**-.2)), 75),  # HTR-017
    (round(100/(math.pi*.06/.2+1.25),1), 45.6),  # HTR-020
]

# Keys of the multi-step items, recomputed from the stem data.
CHECKS = [
    (round(462000*.0031/(20/math.log(55/35)),1), 32.4),  # HTR-005
    (round(7800*500*.02/360*math.log(475/200)), 187),  # HTR-008
    (round(120-100*.4**(2**-.2)), 75),  # HTR-017
    (round(100/(math.pi*.06/.2+1.25),1), 45.6),  # HTR-020
]

# Keys of the multi-step items, recomputed from the stem data.
CHECKS = [
    (round(462000*.0031/(20/math.log(55/35)),1), 32.4),  # HTR-005
    (round(7800*500*.02/360*math.log(475/200)), 187),  # HTR-008
    (round(120-100*.4**(2**-.2)), 75),  # HTR-017
    (round(100/(math.pi*.06/.2+1.25),1), 45.6),  # HTR-020
]
