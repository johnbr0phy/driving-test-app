from math import log

Q = [
    # Form 1
    (
        "Saturated liquid and vapor enthalpies are 300 and 2,500 kJ/kg. What is the enthalpy at 30% quality?",
        "960 kJ/kg", ["660 kJ/kg", "1,840 kJ/kg", "1,050 kJ/kg"],
        "Quality is the vapor mass fraction. Start with the liquid value and add 0.30 × (2500 − 300) = 660 kJ/kg to get 960 kJ/kg. The 660 alone is the increase above saturated liquid.",
        "F065 Yan 2.3 saturated mixtures",
    ),
    ("A rigid stationary closed vessel loses 40 kJ of heat. Stirring supplies 65 kJ of work. What is the internal energy change?",
     "Increases by 25 kJ",
     ["Decreases by 25 kJ", "Increases by 105 kJ", "Decreases by 105 kJ"],
     "The stirrer transfers work into the contents and heat leaves them. The net energy change is 65 − 40 = 25 kJ. Adding both magnitudes treats heat loss as input.",
     "F069 Yan 4.4 stationary closed systems"),
    (
        "An engine receives 900 Btu and rejects 585 Btu each cycle. What thermal efficiency results?",
        "35.0%", ["65.0%", "53.8%", "21.2%"],
        "Net work is 900 − 585 = 315 Btu per cycle. Dividing by the 900 Btu supplied gives 35%. The rejected fraction is 65%.",
        "F073 Yan 6.1 heat engine efficiency",
    ),
    ("Three nonreacting components form two equilibrium phases. With pressure fixed, how many independent intensive variables remain?",
     "2",
     ["1", "3", "4"],
     "The phase rule gives 3 − 2 + 2 = 3 degrees of freedom before a constraint is imposed. Specifying pressure uses one, leaving two.",
     "F077 Yan 2.4 Gibbs phase rule"),
    # Form 2
    (
        "At 400 K a gas occupies 0.048 m³/kg under 2 MPa absolute. With R = 0.30 kJ/(kg·K), what is Z?",
        "0.80", ["1.25", "0.24", "4.17"],
        "Express pressure as 2000 kPa so that Pv equals 96 kJ/kg. Dividing by RT = 120 kJ/kg gives Z = 0.80. Reversing the quotient gives 1.25.",
        "F066 Yan 3.2 compressibility factor",
    ),
    (
        "Gas expands quasistatically from 0.2 to 0.5 m³ as pressure falls linearly from 400 to 200 kPa. What work does it deliver?",
        "90 kJ", ["60 kJ", "120 kJ", "150 kJ"],
        "The straight pressure path has average pressure (400 + 200)/2 = 300 kPa. Multiply by the volume increase of 0.5 − 0.2 = 0.3 m³ to get 90 kJ. Using only final pressure gives 60 kJ.",
        "F070 Yan 4.3 quasi-equilibrium boundary work",
    ),
    (
        "An engine operates between reservoirs at 227°C and 27°C. What is the maximum thermal efficiency, approximately?",
        "40%", ["60%", "88%", "12%"],
        "Convert the hot and cold temperatures to about 500 K and 300 K. The reversible limit is 1 − 300/500 = 40%. Dividing the Celsius readings would suggest an unattainable 88%.",
        "F074 Yan 6.4 Carnot heat engine",
    ),
    ("At equilibrium both phases are ideal. Liquid contains 35 mol% A and the rest B. For saturation pressures of 80 kPa and 40 kPa respectively, what partial pressures result?",
     "28 kPa A and 26 kPa B",
     ["52 kPa A and 14 kPa B", "28 kPa A and 14 kPa B", "52 kPa A and 26 kPa B"],
     "Multiply each pure vapor pressure by its own liquid mole fraction. For A, 0.35 × 80 = 28 kPa. For B, the remaining fraction gives 0.65 × 40 = 26 kPa.",
     "F078 Foundations 29 Raoult's law"),
    # Form 3
    ("A vapor has h = 2,800 kJ/kg and v = 0.24 m³/kg at 800 kPa absolute. What is its specific internal energy?",
     "2,608 kJ/kg",
     ["2,992 kJ/kg", "2,240 kJ/kg", "2,000 kJ/kg"],
     "Flow work Pv is 800 × 0.24 = 192 kJ/kg. Because h = u + Pv, subtract 192 from 2800 to get 2608 kJ/kg. Adding the flow work would count it twice.",
     "F067 Yan 5.1 enthalpy and flow work"),
    (
        "An insulated throttle carries a steady stream with negligible speed and elevation changes. Which property must remain constant?",
        "Specific enthalpy", ["Specific internal energy", "Specific entropy", "Specific volume"],
        "The throttle has no shaft work or heat input. The steady energy balance then gives equal inlet and outlet enthalpy. A change in pressure-volume work can accompany a change in internal energy.",
        "F071 Yan 5.3 throttling valves",
    ),
    (
        "A refrigerator removes 12 kW from storage and releases 15 kW outdoors. What is its cooling COP?",
        "4.00", ["5.00", "0.80", "1.25"],
        "The work input is the difference between the 15 kW rejected and the 12 kW absorbed, or 3 kW. Cooling COP is 12/3 = 4. Using the heat rejected would give the heating COP.",
        "F075 Yan 6.2 refrigerators",
    ),
    (
        "At 300 K the equilibrium constant is 10. With R = 8.314 J/(mol·K), what is ΔG°?",
        "−5.74 kJ/mol", ["+5.74 kJ/mol", "−2.49 kJ/mol", "+2.49 kJ/mol"],
        "Use the natural logarithm in ΔG° = −RT ln K. The result is −8.314 × 300 × ln(10) = −5743 J/mol, or −5.74 kJ/mol. A base-ten logarithm would give −2.49 kJ/mol.",
        "F079 Chemistry 2e 16.4 free energy and equilibrium",
    ),
    # Form 4
    (
        "At 110°C water has saturation pressure 143 kPa. Which equilibrium state occurs at 110°C and 120 kPa absolute?",
        "Superheated vapor", ["Saturated vapor", "Compressed liquid", "Saturated liquid"],
        "The actual pressure is below the saturation pressure at the specified temperature. Water lies on the superheated side of the vapor boundary. Saturation would require 143 kPa.",
        "F068 Yan 2.4 phase determination",
    ),
    (
        "A closed system gains 0.9 kJ/K of entropy while heat carries 0.2 kJ/K out. How much entropy is generated?",
        "1.1 kJ/K", ["0.7 kJ/K", "0.9 kJ/K", "0.2 kJ/K"],
        "The entropy transferred into the system is −0.2 kJ/K because it actually leaves. Generation must supply the observed increase plus that loss, giving 0.9 + 0.2 = 1.1 kJ/K.",
        "F072 Yan 6.5 entropy generation",
    ),
    ("For heat positive inward and T the absolute boundary temperature, what signs does ∮δQ/T have for a reversible cycle then an internally irreversible one?",
     "Zero then negative",
     ["Zero then positive", "Negative then zero", "Positive then zero"],
     "The Clausius inequality gives zero for a reversible cycle. An irreversible cycle generates entropy, so the cyclic integral of heat divided by boundary temperature is negative.",
     "F218 Yan 6.5 Clausius inequality"),
    (
        "A binary liquid starts boiling away from an azeotrope. How does a constant-pressure Txy diagram give the first vapor composition?",
        "Read the dew curve at that temperature", ["Read the bubble curve at that temperature", "Average the two boundary compositions", "Subtract the liquid mole fraction from one"],
        "The first vapor coexists with liquid at the bubble-point temperature. Follow the horizontal tie line to the vapor boundary, also called the dew curve, and read the component mole fraction there.",
        "F080 Foundations 30 bubble and dew points",
    ),
]

CHECKS = [
    (300+.30*(2500-300), 960),  # F065
    (2000*.048/(.3*400), .8),  # F066
    (2800-800*.24, 2608),  # F067
    (65-40, 25),  # F069
    (round((400+200)/2*(.5-.2)), 90),  # F070
    (.9+.2, 1.1),  # F072
    (315/900*100, 35),  # F073
    (round(100*(1-300.15/500.15)), 40),  # F074
    (12/(15-12), 4),  # F075
    (3+2-2-1, 2),  # F077
    ((.35*80,.65*40), (28,26)),  # F078
    (round(-8.314*300*log(10)/1000,2), -5.74),  # F079
]
