"""Original FE Environmental practice problems. Source tags refer to facts.py."""

Q = [
    # Form 1
    ("What Rational Method peak follows for 12 ha at runoff coefficient 0.65 and design intensity 54 mm/h?",
     "1.17 m³/s",
     ["0.97 m³/s", "1.80 m³/s", "1.34 m³/s"],
     "With hectares and mm/h, use Q = CiA/360. The peak is 0.65 × 54 × 12/360 = 1.17 m³/s. The 1.80 m³/s figure treats all rainfall as immediate runoff.",
     "F136 [hec22] 4.2.2, equation 4.1"),
    (
        'A critical path includes 90 m at 0.30 m/s then 540 m at 1.50 m/s. What travel time results?',
        '11.0 minutes',
        ['5.8 minutes', '7.0 minutes', '11.7 minutes'],
        'The upper reach takes 90/0.30 = 300 s and the lower takes 540/1.50 = 360 s. Add both for 660 s, or 11 minutes. Using an arithmetic average speed across unequal reaches gives 11.7 minutes.',
        'F139 [hec22] 4.2.2.3, equation 4.6 and 4.2.2',
    ),
    (
        'Cumulative inflow/outflow readings from empty are 200/50, 750/260 and 950/610 m³. What is the largest observed storage?',
        '490 m³',
        ['340 m³', '690 m³', '950 m³'],
        'Pair volumes at the same time. The stored amounts are 200 - 50 = 150 m³, 750 - 260 = 490 m³ and 950 - 610 = 340 m³. The largest gap occurs before the final reading.',
        'F149 [hec22] 10.3.1.2, 10.4.2 and 12.4.3',
    ),
    ("Flow enters a vegetated strip in two erosive rivulets. Which inlet change best restores treatment across its width?",
     "Install a level spreader",
     ["Cut a pair of deep inlet channels", "Place check dams in both rills", "Direct inflow to one gravel drain"],
     "Filter strips need shallow sheet flow over vegetation. A level spreader redistributes incoming runoff across the upstream edge. Slowing water in existing rills leaves much of the strip unused.",
     "F153 [hec22] 11.4.3"),
    # Form 2
    (
        'A 5 ha site includes 2 ha of roof with C = 0.90 and lawn with C = 0.20 elsewhere. What composite C applies?',
        '0.48',
        ['0.35', '0.55', '0.62'],
        'The lawn occupies 3 ha. Weight the coefficients by area to get [2(0.90) + 3(0.20)]/5 = 0.48. The simple mean 0.55 would fit two equally sized surfaces.',
        'F137 [hec22] 4.2.2.1, equation 4.2',
    ),
    (
        'Over 300 s, inflow rises from 3 to 7 m³/s and storage grows 600 m³. Starting at 2 m³/s, what final outflow fits modified Puls routing?',
        '4 m³/s',
        ['3 m³/s', '5 m³/s', '6 m³/s'],
        'Average inflow is (3 + 7)/2 = 5 m³/s. Storage grows at an average 600/300 = 2 m³/s, so mean outflow is 3 m³/s. Its endpoints must average 3, giving final outflow 2(3) - 2 = 4 m³/s.',
        'F143 [hec22] 10.5, equation 10.45',
    ),
    (
        'Daily pond losses are 5 mm evaporation over 6,000 m² and 3 mm infiltration over 4,000 m². What volume leaves?',
        '42 m³/day',
        ['18 m³/day', '32 m³/day', '48 m³/day'],
        'Evaporation removes 0.005 × 6,000 = 30 m³ and infiltration removes 0.003 × 4,000 = 12 m³. Both leave the pond for a daily loss of 42 m³. Applying both depths to the larger area would give 48 m³.',
        'F147 [hec22] 10.4.1, water budget components',
    ),
    (
        'An extended detention pond lowers suspended solids but barely changes dissolved nutrient concentrations. What best explains the difference?',
        'Settling separates particles while solutes stay in water',
        ['Dissolved nutrients settle after the finest mineral grains', 'Outlet throttling filters sediment through the orifice', 'Storage dilutes suspended material more than dissolved material'],
        'Extra detention gives particles time to settle. Solutes travel with the water and need removal mechanisms beyond settling. Restricting the outlet provides time for sedimentation without making the orifice a fine filter.',
        'F151 [hec22] 11.3.1.1',
    ),
    # Form 3
    (
        'Time of concentration is 18 minutes. Design intensities at 6, 12, 18 and 36 minutes are 110, 94, 82 and 60 mm/h respectively. Which intensity applies in the Rational Method?',
        '82 mm/h',
        ['110 mm/h', '94 mm/h', '60 mm/h'],
        'Use the design return period and a storm duration equal to travel time from the hydraulically most remote point. At 18 minutes the design intensity is 82 mm/h. The highest listed intensity corresponds to only six minutes, too short for the whole catchment to contribute.',
        'F138 [hec22] 4.2.2 and 4.2.2.2',
    ),
    (
        'For a fixed NRCS peaking constant and basin area, runoff depth rises 20% while time to peak falls 25%. How does peak flow change?',
        'Increases by 60%',
        ['Increases by 45%', 'Increases by 20%', 'Decreases by 10%'],
        'Peak flow varies directly with runoff depth and inversely with time to peak. The ratio is 1.20/0.75 = 1.60. Adding percentage changes would suggest a 45% rise and miss the effect of the denominator.',
        'F142 [hec22] 4.3.1.1, equation 4.8',
    ),
    ("Pond contours 0.80 m apart vertically enclose 1,200 and 1,950 m². What storage does average-end-area estimation give?",
     "1,260 m³",
     ["600 m³", "1,575 m³", "1,560 m³"],
     "The mean plan area is (1,200 + 1,950)/2 = 1,575 m². Multiply by the 0.80 m elevation interval to estimate 1,260 m³. Using the difference of areas would ignore water stored over the inner contour.",
     "F146 [hec22] 10.3.2.4, equation 10.18"),
    (
        'A proposed trench must infiltrate runoff into native soil. Which subsurface findings best support that design?',
        'Permeable subsoil with seasonal high water well below the base',
        ['Dense clay with seasonal high water well below the base', 'Permeable subsoil with seasonal saturation above the base', 'Dense clay beneath a shallow layer of imported gravel'],
        'A trench needs space for water to drain through permeable material below its base. Seasonal saturation can eliminate that space. Gravel inside a trench stores water temporarily but cannot make underlying clay transmit it rapidly.',
        'F152 [hec22] 11.3.2.1',
    ),
    # Form 4
    (
        'A one-hour unit hydrograph uses 1 cm as its runoff unit. What input does it represent?',
        'Uniform 1 cm of excess rain over one hour',
        ['Uniform 1 cm of gross rain over one hour', 'One hour of rain on 1 km² of the basin', 'Excess rain causing 1 m³/s peak discharge'],
        'A unit hydrograph describes direct runoff from a unit depth of effective rainfall distributed over the catchment during the stated period. Gross rain includes losses and may yield less than 1 cm of runoff.',
        'F141 [hec22] 4.3.1, unit hydrograph methods',
    ),
    ("A pond with a gated outlet receives peak inflow at noon. Net inflow turns negative at 12:40 and outflow peaks at 13:00. When does storage reach a local maximum?",
     "12:40 at flow crossover",
     ["12:00 at peak inflow", "13:00 at peak outflow", "12:30 between flow peaks"],
     "Storage rises whenever inflow exceeds outflow. It keeps rising past noon until the difference changes sign at 12:40. The inflow peak alone does not identify maximum stored volume.",
     "F144 [hec22] 10.5, continuity equation"),
    ("Using HEC-22's Rational Method triangular storage estimate, what volume is needed for a 40-minute inflow base and peak inflow and outflow of 5 and 2 m³/s respectively?",
     "3,600 m³",
     ["2,400 m³", "6,000 m³", "7,200 m³"],
     "The storage triangle has base 40 × 60 = 2,400 s and height 5 - 2 = 3 m³/s. Half their product is 3,600 m³. Multiplying without the one-half factor treats the full peak excess as continuous.",
     "F145 [hec22] 10.3.1.3, equation 10.4"),
    (
        'Runoff totals 4,800 m³ with event mean solids concentration 85 mg/L. What solids mass reaches the pond?',
        '408 kg',
        ['40.8 kg', '4,080 kg', '408,000 kg'],
        'Each milligram per liter equals one gram per cubic meter. Multiplying 4,800 m³ by 85 g/m³ gives 408,000 grams. Dividing by 1,000 converts that load to 408 kg.',
        'F150 [hec22] 11.2, equation 11.1',
    ),
]

CHECKS = [
    (round(.65*54*12/360,2), 1.17),  # F136
    ((90/.3+540/1.5)/60, 11),  # F139
    (max(200-50,750-260,950-610), 490),  # F149
    (round((2*.9+3*.2)/5,2), .48),  # F137
    (2*((3+7)/2-600/300)-2, 4),  # F143
    (.005*6000+.003*4000, 42),  # F147
    (dict(zip((6,12,18,36),(110,94,82,60)))[18], 82),  # F138
    (round(100*(1.2/.75-1)), 60),  # F142
    ((1200+1950)/2*.8, 1260),  # F146
    (.5*40*60*(5-2), 3600),  # F145
    (4800*85/1000, 408),  # F150
]
