Q = [
    # Form 1
    ("A vacuum pump draws gas from a condenser at 84 kPa vacuum while the barometer reads 95 kPa. Air leaks in at 8.7 kg/h (29 kg/kmol). The gas leaves saturated, with a water vapor pressure of 5.2 kPa. How much water vapor leaves with the air?",
     "4.8 kg per hour",
     ["2.6 kg per hour", "7.8 kg per hour", "0.4 kg per hour"],
     "Absolute pressure is 95 - 84 = 11 kPa, so air exerts 11 - 5.2 = 5.8 kPa. Each mole of air carries 5.2/5.8 = 0.897 mol of water. Air flow is 8.7/29 = 0.30 kmol/h, giving 0.269 kmol/h of water, or 4.8 kg/h. Dividing by total pressure instead of air pressure gives 2.6 kg/h.",
     "F033 C22 Chapter 22, pressure reference and therm PDF p. 124 and F035 d13 Chapter 27, ideal mixtures"),
    ("At equal temperature and pressure, A has twice B's molar mass and 80% of its Z. What's density ratio A/B?",
     "2.5",
     ["1.6", "2.0", "0.4"],
     "At fixed pressure and temperature, density scales with molar mass divided by Z. The ratio is 2/0.80.",
     "F037 d33 Section 3.2, density form and d13 Chapter 27, therm PDF p. 29 and d53 molecular weight conversion"),
    ("Three nonreacting components form two phases at equilibrium. How many intensive freedoms remain after fixing pressure?",
     "2",
     ["1", "3", "4"],
     "The phase rule gives 3 - 2 + 2 = 3 degrees of freedom. Fixing pressure uses one.",
     "F041 C26 Chapter 26, Gibbs phase rule"),
    ("Equimolar vapor has saturation pressures of 40 and 120 kPa for its pure components. Assuming ideal phases, what's dew pressure?",
     "60 kPa",
     ["80 kPa", "90 kPa", "53 kPa"],
     "At the dew point the liquid fractions sum to one. Invert 0.5/40 + 0.5/120 to obtain 60 kPa.",
     "F045 d14 Chapter 29, equilibrium partial pressures and d15 dew point mole fraction"),
    ("At 500 kPa and 0.08 m³/kg, internal energy is 260 kJ/kg. What's specific enthalpy?",
     "300 kJ per kg",
     ["220 kJ per kg", "264 kJ per kg", "325 kJ per kg"],
     "Flow work is 500 × 0.08 = 40 kJ/kg. Add that to the specific internal energy.",
     "F049 d37 Section 5.1, enthalpy definition"),
    ("Ideal throttling starts at 340 kJ/kg. Outlet saturation enthalpies are 140 and 940 kJ/kg. What mass fraction flashes?",
     "25%",
     ["21%", "36%", "75%"],
     "The enthalpy stays at 340 kJ/kg. Vapor quality is (340 - 140)/(940 - 140) = 0.25.",
     "F053 d39 Section 5.3.2, throttling valves"),
    ("An engine rejects 420 kW and delivers 180 kW net. What's cycle efficiency?",
     "30% efficient",
     ["43% efficient", "57% efficient", "70% efficient"],
     "Heat entering is 420 + 180 = 600 kW. Divide 180 by 600 for thermal efficiency.",
     "F057 d40 Section 6.1, heat engine"),
    ("A pure fluid vaporizes reversibly at 400 K with latent heat 1,600 kJ/kg. What's its entropy gain?",
     "4 kJ/(kg·K)",
     ["2 kJ/(kg·K)", "8 kJ/(kg·K)", "12.6 kJ/(kg·K)"],
     "Divide latent heat by the absolute saturation temperature. The ratio is 1,600/400.",
     "F061 d43 Section 6.5, entropy definition and d16 phase-change enthalpy"),
    # Form 2
    ("Heating 12 L of ideal gas from 27°C to 127°C at constant pressure gives what volume?",
     "16 L",
     ["56 L", "9 L", "20 L"],
     "Absolute temperatures are about 300 and 400 K. The volume becomes 12 × 400/300 = 16 L.",
     "F034 d13 Chapter 27, ideal gas law and therm PDF p. 124"),
    ("Heating a pure solid below its triple-point pressure crosses which equilibrium boundary first?",
     "Solid and vapor",
     ["Solid and liquid", "Liquid and vapor", "Liquid and supercritical fluid"],
     "Liquid cannot persist at equilibrium below the triple-point pressure. Heating crosses the sublimation boundary.",
     "F038 d31 Section 2.3, pressure-temperature diagram"),
    ("A correlation gives log₁₀(P/kPa) = 5 - 900/(T + 200), with T in °C. What temperature gives 100 kPa?",
     "100°C",
     ["180°C", "250°C", "300°C"],
     "The base-ten logarithm of 100 is 2. Then T + 200 equals 900/(5 - 2) = 300.",
     "F042 C28 Chapter 28, Antoine equation"),
    ("A feed of 65 mol% benzene and 35 mol% toluene flashes at 90°C and 100 kPa. Vapor pressures at 90°C are 136 kPa for benzene and 54 kPa for toluene. Assuming ideal phases, what share of the feed benzene leaves in the vapor?",
     "52%",
     ["44%", "66%", "76%"],
     "Liquid benzene is (100 - 54)/(136 - 54) = 0.561, and vapor benzene is 1.36 × 0.561 = 0.763. The vapor fraction is (0.650 - 0.561)/(0.763 - 0.561) = 0.441. Benzene in the vapor is 0.441 × 0.763/0.650 = 0.52 of the feed benzene. The 44% figure is the share of all moles vaporized.",
     "F046 d15 Chapter 30, regions of a Txy diagram and F043 d14 Chapter 29, Raoult relation"),
    ("Slow expansion from 2 to 5 m³ lowers pressure linearly from 300 to 100 kPa. What's work output?",
     "600 kJ",
     ["300 kJ", "900 kJ", "1,000 kJ"],
     "Average pressure is 200 kPa. The swept volume is 3 m³, giving 600 kJ of boundary work.",
     "F050 d35 Section 4.3, boundary work"),
    ("An 80% efficient adiabatic turbine takes 3 kg/s with isentropic drop 250 kJ/kg. What's shaft output?",
     "600 kW",
     ["750 kW", "938 kW", "200 kW"],
     "The actual enthalpy drop is 0.80 × 250 = 200 kJ/kg. At 3 kg/s that delivers 600 kW.",
     "F054 L10 Turbine efficiency and d39 section 5.3.1 and therm PDF p. 106"),
    ("A refrigeration cycle cools 210 kW. Refrigerant enthalpy is 100 kJ/kg entering the evaporator, 240 leaving it and 275 after isentropic compression. Adiabatic compressor efficiency is 70%. Cooling water has Cp 4.18 kJ/(kg·K) and may warm 6 K. What water flow does the condenser need?",
     "11.4 kg per second",
     ["8.4 kg per second", "10.5 kg per second", "3.0 kg per second"],
     "Refrigerant flow is 210/(240 - 100) = 1.5 kg/s. Actual compression takes 1.5 × 35/0.70 = 75 kW. The condenser rejects 210 + 75 = 285 kW, which needs 285/(4.18 × 6) = 11.4 kg/s. Using ideal compressor work gives 10.5 kg/s.",
     "F058 d41 Section 6.2, refrigeration and F055 L10 Compressor efficiency and d39 section 5.3.1"),
    ("Direct heat transfer between 600 and 300 K reservoirs is 60 kW. What's entropy generation?",
     "0.10 kW/K",
     ["0.20 kW/K", "0.30 kW/K", "0.05 kW/K"],
     "The cold reservoir gains 60/300 kW/K. The hot reservoir loses 60/600 kW/K. The difference is 0.10 kW/K.",
     "F062 d43 Section 6.5, entropy generation"),
    # Form 3
    ("An ideal gas contributes 30 kPa in 2 m³ at 300 K. How many moles for R = 8.314 J/(mol·K)?",
     "24 mol",
     ["12 mol", "48 mol", "83 mol"],
     "Use the component pressure in pascals. The amount is 30,000 × 2/(8.314 × 300), about 24 mol.",
     "F035 d13 Chapter 27, ideal mixtures"),
    ("Table B reads 35 kJ/kg above A. Inlet reads 100 in A, outlet 190 in B. What's enthalpy rise?",
     "55 kJ per kg",
     ["125 kJ per kg", "90 kJ per kg", "160 kJ per kg"],
     "Put the outlet on A's reference scale by subtracting 35. The change is 155 - 100 = 55 kJ/kg.",
     "F039 d32 Section 2.4, reference states"),
    ("Liquid contains 30 mol% A. Saturation pressures are 80 kPa for A and 40 for B. What's bubble pressure for ideal phases?",
     "52 kPa",
     ["68 kPa", "60 kPa", "47 kPa"],
     "For ideal phases, sum the partial pressures at the first bubble. They are 0.30 × 80 and 0.70 × 40 kPa.",
     "F043 d14 Chapter 29, Raoult relation"),
    ("Compressing vapor isothermally at fixed composition crosses two distinct phase boundaries. When does vapor disappear?",
     "At the bubble pressure",
     ["At the dew pressure", "Between the two pressures", "Below the dew pressure"],
     "The dew boundary marks the first liquid on compression. The bubble boundary marks disappearance of the final vapor.",
     "F047 C31 Chapter 31, Pxy diagram"),
    ("Gas with initial PV of 40 kJ expands reversibly and isothermally to twice its volume. What's ideal-gas work?",
     "27.7 kJ",
     ["40.0 kJ", "55.5 kJ", "12.0 kJ"],
     "At constant temperature the ideal gas keeps PV constant. Work equals 40 ln(2) = 27.7 kJ.",
     "F051 d35 Section 4.3, isothermal expansion"),
    ("Nitrogen at 2.0 kg/s is compressed from 100 to 900 kPa in two stages of equal pressure ratio. Gas enters each stage at 300 K. Cp is 1.04 kJ/(kg·K), the heat capacity ratio is 1.4 and each stage is 80% isentropically efficient. What total shaft power is needed?",
     "575 kW",
     ["288 kW", "460 kW", "681 kW"],
     "Each stage has a pressure ratio of 3, so the ideal temperature ratio is 3^(0.4/1.4) = 1.369 and the ideal rise is 110.6 K. The actual rise is 110.6/0.80 = 138.3 K. Two stages take 2 × 2.0 × 1.04 × 138.3 = 575 kW. A single stage without intercooling would take 681 kW.",
     "F055 L10 Compressor efficiency and d39 section 5.3.1 and F056 L10 Reversible ideal-gas temperature relation"),
    ("A chiller has cooling COP 3.2. What's heating COP with full condenser recovery?",
     "4.2",
     ["2.2", "3.2", "5.2"],
     "Each unit of work joins 3.2 units of absorbed heat in the condenser. That supplies 4.2 units of heating.",
     "F059 d41 Section 6.2, heat pumps"),
    ("An isolated pair conserves energy. Entropy changes are +5 and -8 kJ/K. Which conclusion follows?",
     "Impossible process",
     ["Reversible process", "3 kJ/K generated", "13 kJ/K generated"],
     "Total entropy would fall by 3 kJ/K. An isolated system cannot undergo that change even when total energy stays constant.",
     "F063 d43 Section 6.5, isolated system"),
    # Form 4
    ("At Z = 0.85, what actual molar volume replaces an ideal 4 L/mol?",
     "3.4 L per mol",
     ["4.7 L per mol", "3.15 L per mol", "4.6 L per mol"],
     "Compressibility factor is actual molar volume divided by ideal molar volume. Multiply 4 by 0.85.",
     "F036 d33 Section 3.2, real gas equation and d13 Chapter 27, molar Z relation"),
    ("Fire adds 900 kW to 8,000 kg of liquid at 40°C in a vessel. The relief valve holds a pressure at which the liquid boils at 110°C with latent heat 320 kJ/kg. Liquid Cp is 2.4 kJ/(kg·K). How long until a quarter of the liquid has vaporized?",
     "37 minutes",
     ["12 minutes", "25 minutes", "72 minutes"],
     "The liquid is subcooled by 70 K, so warming takes 8,000 × 2.4 × 70 = 1,344,000 kJ. Vaporizing 2,000 kg takes 640,000 kJ. The total of 1,984,000 kJ at 900 kW takes 2,204 s, or 37 minutes. Warming alone takes 25 minutes, and boiling alone takes 12.",
     "F040 therm PDF pp. 59–60, change of phase and F026 d16 Chapter 35, phase-change calculation steps"),
    ("An ideal mixture contains A with vapor pressure 120 kPa. At 75 kPa total, what's equilibrium yA/xA?",
     "1.60",
     ["0.625", "2.67", "0.375"],
     "Each partial pressure equals liquid mole fraction times pure vapor pressure. The enrichment ratio is 120/75 = 1.60.",
     "F044 d14 Chapter 29, phase compositions"),
    ("Saturated liquid and vapor occupy 0.002 and 0.202 m³/kg respectively. What quality gives 0.052 m³/kg?",
     "25%",
     ["26%", "50%", "75%"],
     "Quality is the mass fraction of vapor. Evaluate (0.052 - 0.002)/(0.202 - 0.002) = 0.25.",
     "F048 d32 Section 2.4, saturated states"),
    ("A sealed rigid vessel loses 90 kJ as heat while stirring adds 35 kJ. How does internal energy change?",
     "Falls 55 kJ",
     ["Falls 125 kJ", "Rises 55 kJ", "Rises 125 kJ"],
     "The vessel does no moving-boundary work. Net energy entering is 35 - 90 = -55 kJ.",
     "F052 d36 Section 4.4, closed-system first law"),
    ("Isentropic compression multiplies ideal gas pressure by 16. With constant Cp = 4R and 300 K inlet, what's discharge temperature?",
     "600 K",
     ["1,200 K", "450 K", "2,400 K"],
     "The temperature ratio is the pressure ratio raised to R/Cp. The fourth root of 16 is 2.",
     "F056 L10 Reversible ideal-gas temperature relation"),
    ("A 40% efficient engine rejects heat at 300 K. What's minimum source temperature?",
     "500 K",
     ["420 K", "750 K", "450 K"],
     "At the reversible limit, 0.40 = 1 - 300/T. Solving gives 500 K as the minimum.",
     "F060 d42 Section 6.4, Carnot efficiency"),
    ("Refrigeration removes 80 kW at 240 K and rejects heat at 300 K. What's minimum power?",
     "20 kW",
     ["16 kW", "64 kW", "100 kW"],
     "Minimum input occurs for reversible operation. Multiply 80 by the temperature lift of 60 K divided by 240 K.",
     "F064 d42 Section 6.4, reversed Carnot cycle"),
]

# Keys of the multi-step items, recomputed from the stem data.
CHECKS = [
    (round(5.2/(95-84-5.2)*8.7/29*18,1), 4.8),  # THM-001
    ((lambda x:round((.65-x)/(.36*x)*1.36*x/.65*100))(46/82), 52),  # THM-012
    (round((210+210/140*35/.7)/(4.18*6),1), 11.4),  # THM-015
    (round(2*2*1.04*300*(3**(.4/1.4)-1)/.8), 575),  # THM-022
    (round((8000*2.4*70+2000*320)/900/60), 37),  # THM-026
]

# Keys of the multi-step items, recomputed from the stem data.
CHECKS = [
    (round(5.2/(95-84-5.2)*8.7/29*18,1), 4.8),  # THM-001
    ((lambda x:round((.65-x)/(.36*x)*1.36*x/.65*100))(46/82), 52),  # THM-012
    (round((210+210/140*35/.7)/(4.18*6),1), 11.4),  # THM-015
    (round(2*2*1.04*300*(3**(.4/1.4)-1)/.8), 575),  # THM-022
    (round((8000*2.4*70+2000*320)/900/60), 37),  # THM-026
]

# Keys of the multi-step items, recomputed from the stem data.
CHECKS = [
    (round(5.2/(95-84-5.2)*8.7/29*18,1), 4.8),  # THM-001
    ((lambda x:round((.65-x)/(.36*x)*1.36*x/.65*100))(46/82), 52),  # THM-012
    (round((210+210/140*35/.7)/(4.18*6),1), 11.4),  # THM-015
    (round(2*2*1.04*300*(3**(.4/1.4)-1)/.8), 575),  # THM-022
    (round((8000*2.4*70+2000*320)/900/60), 37),  # THM-026
]

# Keys of the multi-step items, recomputed from the stem data.
CHECKS = [
    (round(5.2/(95-84-5.2)*8.7/29*18,1), 4.8),  # THM-001
    ((lambda x:round((.65-x)/(.36*x)*1.36*x/.65*100))(46/82), 52),  # THM-012
    (round((210+210/140*35/.7)/(4.18*6),1), 11.4),  # THM-015
    (round(2*2*1.04*300*(3**(.4/1.4)-1)/.8), 575),  # THM-022
    (round((8000*2.4*70+2000*320)/900/60), 37),  # THM-026
]

# Keys of the multi-step items, recomputed from the stem data.
CHECKS = [
    (round(5.2/(95-84-5.2)*8.7/29*18,1), 4.8),  # THM-001
    ((lambda x:round((.65-x)/(.36*x)*1.36*x/.65*100))(46/82), 52),  # THM-012
    (round((210+210/140*35/.7)/(4.18*6),1), 11.4),  # THM-015
    (round(2*2*1.04*300*(3**(.4/1.4)-1)/.8), 575),  # THM-022
    (round((8000*2.4*70+2000*320)/900/60), 37),  # THM-026
]
