Q = [
    ("Air crosses a dry heating coil at constant pressure. How do relative humidity and dew point respond?", "Humidity falls, dew point holds", ["Humidity rises, dew point holds", "Humidity falls, dew point rises", "Humidity rises, dew point rises"], "Sensible heat raises the saturation pressure while the vapor partial pressure stays fixed. Relative humidity falls, but that same vapor pressure still sets the dew point.", "F022 PSY 435-476, 575-596 and 800-819"),
    ("Outdoor air flows at 2,840 cfm, 14.2 ft³/lb dry air and 39.0 Btu/lb. It mixes with 9,450 cfm of return air at 13.5 ft³/lb and 28.5 Btu/lb. A coil cools the mixture to 22.5 Btu/lb. Neglecting condensate enthalpy, what is the coil load?",
     "37.5 tons",
     ["27.0 tons", "50.6 tons", "63.8 tons"],
     "The dry-air flows are 2,840 / 14.2 = 200 lb/min outdoors and 9,450 / 13.5 = 700 lb/min returned. Relative to 22.5 Btu/lb, they carry 3,300 and 4,200 Btu/min. The total of 7,500 Btu/min is 37.5 tons at 200 Btu/min per ton. Starting the coil at the return state omits the ventilation load.",
     "F034 EP60 lines 116-125, mixed-air equations and F171 EP79 lines 377-412, wet coil"),
    ("A mountain site receives 8,500 actual cfm at 17 ft³ per dry pound. What dry-air mass flow arrives?", "30,000 lb/h", ["38,250 lb/h", "24,000 lb/h", "34,000 lb/h"], "Divide local volume flow by local specific volume and multiply by 60. Standard density would overstate mass flow at this site.", "F030 PSY 1178-1204 and OpenStax 14.5, mass flow"),
    ("A hygrometer reads 0.18 psia vapor pressure. Saturation pressure at the dry bulb is 0.45 psia. What relative humidity follows?", "40% relative humidity", ["60% relative humidity", "29% relative humidity", "67% relative humidity"], "Use the ratio of actual vapor pressure to saturation vapor pressure at the same dry bulb. The 0.27 psia deficit corresponds to the missing 60%.", "F023 PSY 456-475, GetRelHumFromVapPres"),
    ("For warm unsaturated air with dew point above freezing, which temperature order runs from lowest to highest?",
     "Dew point, wet bulb, dry bulb",
     ["Wet bulb, dew point, dry bulb", "Dew point, dry bulb, wet bulb", "Dry bulb, wet bulb, dew point"],
     "For unsaturated air the thermodynamic wet bulb exceeds the dew point and falls below the dry bulb. Equality of all three temperatures would indicate saturation.",
     "F025 PSY 597-645, GetTWetBulbFromHumRatio, and 646-682"),
    ("At 70°F and humidity ratio 0.010, what is the approximate moist-air enthalpy on the usual US psychrometric scale?",
     "27.7 Btu/lb dry air",
     ["16.8 Btu/lb dry air", "26.1 Btu/lb dry air", "37.8 Btu/lb dry air"],
     "Include both dry air and vapor. The sum 0.240 × 70 + 0.010 × (1,061 + 0.444 × 70) gives 27.7 Btu per pound of dry air.",
     "F032 PSY 1153-1174, GetMoistAirEnthalpy"),
    ("Air at 4,800 cfm warms from 55°F to 105°F at fixed pressure without moisture transfer. About what volume flow leaves?", "5,270 cfm", ["9,160 cfm", "4,370 cfm", "6,030 cfm"], "Use absolute temperatures for the volume ratio. Multiplying 4,800 by 564.67 / 514.67 gives about 5,270 cfm. The Fahrenheit ratio exaggerates expansion.", "F036 PSY 1178-1204 and 206-226"),
    ("A wetted exhaust channel cools supply air across a sealed plate without condensation. Which supply properties decrease?", "Dry bulb and enthalpy", ["Dew point and enthalpy", "Dry bulb and humidity ratio", "Dew point and relative humidity"], "Indirect evaporation takes heat from the supply without adding water. Its dry bulb and enthalpy fall, while its humidity ratio and dew point remain fixed at constant pressure.", "F038 EP89 lines 94-130"),
    ("Room air has 45% relative humidity and a 52°F dew point. Which pressure equals its vapor partial pressure?", "Saturation pressure at 52°F", ["45% of saturation pressure at 52°F", "Saturation pressure at room dry bulb", "45% of atmospheric pressure"], "Air cooled to its dew point reaches saturation without losing vapor. The 45% factor applies at the room dry bulb, before cooling.", "F024 PSY 575-591, GetVapPresFromTDewPoint"),
    ("Two sites have equal dry bulbs and relative humidity. At the lower barometric pressure, what happens to humidity ratio?", "It rises as dry-air pressure falls", ["It falls as vapor pressure falls", "It holds because vapor pressure holds", "It falls as dry-air pressure rises"], "Equal dry bulb and relative humidity fix the vapor pressure. At lower total pressure, less dry-air pressure remains in the denominator of the humidity ratio.", "F027 PSY 435-455, 777-798 and 1270-1287"),
    ("A mixer combines dry-air flows of 3,000 and 7,000 lb/h at 42 and 24 Btu/lb respectively. What adiabatic mixture enthalpy results?", "29.4 Btu/lb dry air", ["33.0 Btu/lb dry air", "36.6 Btu/lb dry air", "30.6 Btu/lb dry air"], "Weight each inlet enthalpy by its share of dry-air flow. The smaller stream supplies 30%, so the result is 0.30 × 42 + 0.70 × 24 = 29.4 Btu/lb.", "F035 Yan 5.2-5.3, mixing chamber, and PSY 1153-1174"),
    ("A 76°F room gains 72,000 Btu/h sensible and 24,000 latent. Air leaves the coil at 53°F and gains 3°F in the fan and duct. The site is high, and supply air occupies 16.1 ft³ per dry pound. At 0.245 Btu/(lb·°F), what supply volume flow is needed?",
     "3,943 cfm",
     ["3,333 cfm", "4,639 cfm", "5,257 cfm"],
     "Air enters the room at 56°F, so each pound absorbs 0.245 × 20 = 4.9 Btu of sensible heat. The room needs 72,000 / 4.9 = 14,694 lb/h. At 16.1 ft³/lb, that is 3,943 cfm. The sea-level factor of 1.08 gives only 3,333 cfm and undersupplies the room.",
     "F037 EP61 lines 142-153, zone air mass flow and F030 PSY 1178-1204"),
    ("At 13.0 psia total pressure and 0.22 psia vapor pressure, what is the humidity ratio?", "0.0107 lb/lb dry air", ["0.0172 lb/lb dry air", "0.0067 lb/lb dry air", "0.0095 lb/lb dry air"], "Dry air contributes 13.0 − 0.22 = 12.78 psia. Multiply the vapor-to-dry pressure ratio by 0.622 to convert it to a mass ratio.", "F026 PSY 777-798, GetHumRatioFromVapPres"),
    ("At 5,000 ft (12.23 psia), 80°F and humidity ratio 0.012, what specific volume applies per dry pound?", "16.7 ft³/lb", ["13.9 ft³/lb", "16.0 ft³/lb", "14.7 ft³/lb"], "Use 539.67°R and convert psi to lb/ft². The IP relation gives 53.35 × 539.67 × (1 + 1.608 × 0.012) / (144 × 12.23) = 16.7 ft³/lb. Sea-level pressure would give about 13.9.", "F029 PSY 76, 206-226 and 1178-1204"),
    ("Air occupies 14.2 ft³ per pound of dry air at humidity ratio 0.018. What density includes water vapor?", "0.0717 lb/ft³", ["0.0704 lb/ft³", "0.0692 lb/ft³", "0.0750 lb/ft³"], "The stated volume holds 1 lb of dry air plus 0.018 lb of vapor. Use 1.018 / 14.2, since the reciprocal of specific volume alone counts just dry air.", "F031 PSY 1241-1264, GetMoistAirDensity"),
    ("Dry bulb rises 48°F at humidity ratio 0.012. Including vapor sensible heat, what enthalpy rise results?", "11.78 Btu/lb dry air", ["11.52 Btu/lb dry air", "24.25 Btu/lb dry air", "12.73 Btu/lb dry air"], "At fixed humidity ratio the latent reference term cancels. Include the vapor heat capacity in (0.240 + 0.444 × 0.012) × 48 to get 11.78 Btu/lb.", "F033 PSY 1153-1174 and EP79 lines 346-353"),
]

CHECKS = [
    (8500/17*60, 30000),  # F030
    (round(.18/.45*100), 40),  # F023
    (round(.24*70+.01*(1061+.444*70),1), 27.7),  # F032
    (round(4800*(105+459.67)/(55+459.67),-1), 5270),  # F036
    (round((3000*42+7000*24)/10000,1), 29.4),  # F035
    (round(.621945*.22/(13-.22),4), 0.0107),  # F026
    (round(53.35*(80+459.67)*(1+1.607858*.012)/(144*12.23),1), 16.7),  # F029
    (round(1.018/14.2,4), 0.0717),  # F031
    (round((.24+.444*.012)*48,2), 11.78),  # F033
    (round((2840/14.2*(39-22.5)+9450/13.5*(28.5-22.5))*60/12000,1), 37.5),  # AIR-002 F034
    (round(72000/(.245*(76-(53+3)))*16.1/60), 3943),  # AIR-012 F037
]
