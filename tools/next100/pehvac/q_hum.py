Q = [
    ("An unfogged mixture needs humidity ratio 0.011 at 8,000 dry lb/h. Outdoor and return ratios are 0.016 and 0.008. What outdoor rate meets the target?",
     "3,000 dry lb/h",
     ["5,000 dry lb/h", "4,000 dry lb/h", "5,500 dry lb/h"],
     "The outdoor fraction is (0.011 − 0.008)/(0.016 − 0.008) = 0.375 on a dry-air basis. Multiply by 8,000 dry lb/h to get 3,000 dry lb/h.",
     "F041 EP60 lines 116-127, mixed humidity"),
    ("An insulated humidifier adds moisture while dry bulb drops substantially. Which process best explains the readings?", "Liquid spray evaporating into the air", ["Saturated vapor through a steam grid", "Superheated vapor entering a duct", "Warm dry air recirculated through a fan"], "Evaporating liquid draws sensible heat from the air, lowering its dry bulb. Steam arrives with most or all of the energy needed for vaporization.", "F047 EP86 lines 3-5, overview"),
    ("For 18 lb/h moisture gain and 6,000 dry lb/h supply, what supply humidity ratio maintains 0.010 indoors?", "0.007 lb/lb dry air", ["0.013 lb/lb dry air", "0.003 lb/lb dry air", "0.009 lb/lb dry air"], "The supply must pick up 18 / 6,000 = 0.003 lb per pound of dry air. Subtract this difference from the room target.", "F043 EPW lines 3-9, EP61 lines 155-159"),
    ("A freezer panel stays at 16°F. Which pressure should be compared with local vapor pressure to check for frost?", "Saturation over ice at the panel", ["Saturation over liquid at the panel", "Saturation over ice at room dry bulb", "Saturation over liquid at room dry bulb"], "Frost is ice in contact with water vapor. The equilibrium pressure comes from the ice branch at the surface temperature, even when the nearby air is warmer.", "F052 PSY 1009-1042, GetSatVapPres"),
    ("A dryer exhaust has humidity ratio 0.018. What vapor mass fraction is based on the entire moist stream?", "1.77% by mass", ["1.80% by mass", "1.83% by mass", "2.81% by mass"], "One pound of dry air carries 0.018 lb of water. The total mass is 1.018 lb, so the vapor fraction is 0.018 / 1.018 = 1.77%.", "F039 PSY 827-846, GetSpecificHumFromHumRatio"),
    ("A humidifier adds 21 grains per dry pound at 12,000 dry lb/h. What water rate evaporates?", "36 lb/h of water", ["42 lb/h of water", "79 lb/h of water", "54 lb/h of water"], "The increase is 21 grains per dry pound. At 7,000 grains per pound of water, the rate is 12,000 × 21 / 7,000 = 36 lb/h.", "F042 NIST B.8 grain and pound, EP86 lines 25-42"),
    ("Outdoor air must offset indoor moisture generation without changing room sensible load. How should the air be delivered?", "At room dry bulb and lower dew point", ["Below room dry bulb at equal dew point", "At room dry bulb and higher dew point", "Above room dry bulb at equal dew point"], "Dry the air by cooling below its dew point and then reheat it to room temperature. The lower moisture content provides drying without a sensible temperature difference.", "F050 EP61 lines 116-124, Neutral Dehumidified Supply Air"),
    ("A psychrometer reads 22°F on a wet bulb with a frozen wick. Which phase change supplies vapor for the energy balance?",
     "Sublimation from the wick",
     ["Evaporation of liquid water", "Deposition on the wick", "Condensation of liquid water"],
     "Ice at the wick supplies vapor by sublimation. Use the ice energy balance below freezing for this wick. A liquid film would call for evaporation instead.",
     "F051 PSY 646-674, GetHumRatioFromTWetBulb"),
    ("At fixed pressure and temperature, actual and saturated humidity ratios are 0.012 and 0.020. What degree of saturation results?", "60% of saturation", ["40% of saturation", "75% of saturation", "38% of saturation"], "Degree of saturation uses humidity ratios, giving 0.012 / 0.020 = 0.60. Relative humidity instead compares vapor pressures.", "F040 PSY 1125-1152 and 456-475"),
    ("A steady wheel removes 14 lb/h of moisture. Regeneration air enters carrying 8 lb/h. What leaves in that stream?", "22 lb/h of water", ["6 lb/h of water", "14 lb/h of water", "8 lb/h of water"], "The wheel transfers the captured moisture to the regeneration side. With no accumulation, the outgoing water rate is the incoming 8 plus the transferred 14 lb/h.", "F044 EP90 lines 512-552, balanced desiccant exchanger"),
    ("A direct pad sees 98°F dry bulb and 70°F wet bulb. At 75% effectiveness, what dry bulb leaves?", "77°F", ["91°F", "74°F", "84°F"], "With recirculating water near wet-bulb temperature, the 70°F wet bulb sets the ideal limit. Subtract 0.75 × (98 − 70) = 21°F from the entering dry bulb.", "F048 EP89 lines 15, 39 and 55-68"),
    ("Demand exceeds a steam limit of 42 lb/h. At 14,000 dry lb/h, what humidity ratio increase follows complete absorption?", "0.0030 lb/lb dry air", ["0.0043 lb/lb dry air", "0.0013 lb/lb dry air", "0.0073 lb/lb dry air"], "The generator caps output at 42 lb/h. Dividing the delivered steam rate by 14,000 gives 0.003 lb of added moisture per dry pound.", "F055 EP86 lines 44-68, capacity and moisture balance"),
    ("At 8,000 dry lb/h, how much vapor raises humidity ratio from 0.009 to its 0.014 saturation limit?", "40 lb/h maximum", ["72 lb/h maximum", "112 lb/h maximum", "56 lb/h maximum"], "Only 0.014 − 0.009 = 0.005 lb per dry pound of capacity remains. Multiply this available increase by 8,000. The full saturation content includes incoming moisture.", "F045 EP86 lines 92-108 and PSY 1057-1076"),
    ("Steam at 1,150 Btu/lb raises humidity ratio by 0.004 in an insulated duct. What enthalpy gain follows complete absorption?",
     "4.60 Btu/lb dry air",
     ["4.24 Btu/lb dry air", "1.15 Btu/lb dry air", "5.75 Btu/lb dry air"],
     "The absorbed steam carries its full enthalpy on a common reference basis. Multiply 1,150 by 0.004. Using only a latent heat approximation omits part of the energy input.",
     "F046 EP86 lines 56-82, component"),
    ("Why can indirect cooling before a direct evaporative pad deliver air below the original outdoor wet bulb?",
     "The first stage reduces the pad inlet wet bulb",
     ["The first stage raises the pad inlet wet bulb", "The pad lowers vapor pressure during evaporation", "The pad transfers its heat to an exhaust stream"],
     "Sensible precooling without moisture addition lowers both dry bulb and wet bulb. The direct stage then approaches this new wet bulb while adding moisture.",
     "F049 EP89 lines 206-216, two-stage cooler"),
    ("A coil treats 900 dry lb/min, reducing humidity ratio from 0.015 to 0.009. What steady condensate flow drains without carryover?", "324 lb/h of condensate", ["486 lb/h of condensate", "810 lb/h of condensate", "216 lb/h of condensate"], "The moisture removed is 0.006 lb per dry pound. Multiply by 900 lb/min and 60 min/h. Using the leaving humidity ratio would count vapor still in the air.", "F053 EPW lines 3-9, EP79 lines 377-412, Yan 5.2 mass balance"),
]

CHECKS = [
    (round((.011-.008)/(.016-.008)*8000),3000),  # F041
    (round(.010-18/6000,3), 0.007),  # F043
    (round(100*.018/1.018,2), 1.77),  # F039
    (12000*21/7000, 36),  # F042
    (round(100*.012/.020), 60),  # F040
    (8+14, 22),  # F044
    (98-.75*(98-70), 77),  # F048
    (42/14000, 0.0030),  # F055
    (round((.014-.009)*8000), 40),  # F045
    (round(1150*.004,2), 4.60),  # F046
    (round(900*60*(.015-.009)), 324),  # F053
]
