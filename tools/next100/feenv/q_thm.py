"""Original FE Environmental practice problems. Source tags refer to facts.py."""

Q = [
    # Form 1
    (
        'A stationary sealed accumulator loses 25 kJ as heat during 80 kJ of compression work. How does internal energy change?',
        'Increases by 55 kJ',
        ['Decreases by 55 kJ', 'Increases by 105 kJ', 'Decreases by 105 kJ'],
        'Work done on the accumulator adds 80 kJ. Heat escaping takes away 25 kJ. The net change is +80 - 25 = +55 kJ. Counting compression work as work delivered by the gas would reverse its sign.',
        'F127 [t3] First law, sign convention',
    ),
    (
        'A sealed rigid sampler warms from 27°C to 57°C starting at 90 kPa absolute. What ideal-gas pressure results?',
        '99.0 kPa absolute',
        ['81.8 kPa absolute', '120 kPa absolute', '190 kPa absolute'],
        'At fixed volume and amount, absolute pressure scales with kelvin temperature. The gas warms from about 300 K to 330 K. Multiply 90 kPa by 330/300 for about 99.0 kPa. Celsius ratios give a misleading 190 kPa.',
        'F132 [t7] Moles and ideal gas law',
    ),
    # Form 2
    (
        'Insulation is 120 mm thick over 30 m², with conductivity 0.040 W/(m K). What steady heat rate crosses an 18 K temperature drop?',
        '180 W',
        ['21.6 W', '2.59 W', '450 W'],
        'For one-dimensional conduction, heat rate is conductivity times area times temperature drop divided by thickness. Thickness is 0.12 m, giving 0.040 × 30 × 18/0.12 = 180 W. Multiplying by thickness instead gives 2.59 W.',
        'F128 [t1] Conduction',
    ),
    (
        'A heat pump draws 18 kW from water using 6 kW compressor power. What heating coefficient of performance results?',
        '4.0',
        ['3.0', '2.0', '1.33'],
        'The building receives 18 + 6 = 24 kW. Heating performance uses the delivered heat per unit work, giving 24/6 = 4.0. Using 18/6 gives the refrigeration coefficient at the cold side.',
        'F134 [t5] Equations 4.3 and 4.4',
    ),
    # Form 3
    (
        'A constant-emissivity panel warms from 400 to 600 K without expanding. How does its emitted radiant power change?',
        'Rises to 5.06 times the original',
        ['Rises to 1.50 times the original', 'Rises to 2.25 times the original', 'Rises to 3.38 times the original'],
        'The Stefan-Boltzmann law gives emitted power proportional to the fourth power of absolute temperature. The ratio is (600/400)⁴ = 5.06 rounded. Squaring the temperature ratio instead gives 2.25.',
        'F131 [t1] Stefan-Boltzmann law',
    ),
    (
        'Waste heat is available at 127°C and the sink at 27°C. What upper limit applies to engine efficiency?',
        'About 25%',
        ['About 21%', 'About 75%', 'About 79%'],
        'A reversible engine sets the upper limit. Convert the source to about 400 K and the sink to 300 K. Carnot efficiency is 1 - 300/400 = 25%. Using the two Celsius readings would give about 79%.',
        'F135 [t6] Equation 4.5',
    ),
    # Form 4
    (
        'In quasistatic expansion from 2 to 5 m³, pressure declines linearly from 160 to 80 kPa. What work results?',
        '360 kJ of work',
        ['240 kJ of work', '480 kJ of work', '120 kJ of work'],
        'Work is the area under the pressure-volume curve. Mean pressure for this linear path is 120 kPa. Multiply by the 3 m³ expansion to obtain 360 kJ. Using the final pressure throughout gives 240 kJ.',
        'F130 [t8] Work done by a system',
    ),
    (
        'An engine rejects 640 kJ and delivers 160 kJ net work per cycle. What is its thermal efficiency?',
        '20%',
        ['25%', '75%', '80%'],
        'The heat input replaces both rejected energy and work output, so it is 640 + 160 = 800 kJ. Dividing 160 by 800 gives 20% efficiency. Dividing by rejected heat would give 25%.',
        'F133 [t4] Equations 4.1 and 4.2',
    ),
]

CHECKS = [
    (80-25, 55),  # F127
    (round(90*(57+273.15)/(27+273.15),1), 99),  # F132
    (.04*30*18/(120/1000), 180),  # F128
    ((18+6)/6, 4),  # F134
    (round((600/400)**4,2), 5.06),  # F131
    (round(100*(1-(27+273.15)/(127+273.15))), 25),  # F135
    ((160+80)/2*(5-2), 360),  # F130
    (160/(640+160)*100, 20),  # F133
]
