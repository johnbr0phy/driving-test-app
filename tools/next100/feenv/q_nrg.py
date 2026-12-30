"""Original FE Environmental practice problems. Source tags refer to facts.py."""

Q = [
    # Form 1
    (
        'A 40 MW wind farm generates 8,640 MWh during a 30-day month, including two idle days. What is its monthly capacity factor?',
        '30.0%',
        ['32.1%', '36.0%', '70.0%'],
        'At full power for all 720 hours, the plant could generate 40 × 720 = 28,800 MWh. The actual share is 8,640/28,800 = 30.0%. Excluding idle days would inflate the result to 32.1%.',
        'F239 [power4] Capacity factor',
    ),
    (
        'A boiler already uses a lime scrubber for sulfur emissions. Which downstream control specifically targets nitrogen oxides?',
        'Selective catalytic reduction',
        ['Electrostatic precipitation', 'Limestone slurry scrubbing', 'Fabric filtration'],
        'Selective catalytic reduction treats nitrogen oxides in the combustion gases. Lime and limestone scrubbing address sulfur dioxide. Particle collectors such as fabric filters do not serve the same gas treatment function.',
        'F247 [power] Emissions controls',
    ),
    # Form 2
    (
        'Turbine exhaust raises steam for another generator. The plant sells electricity without useful heat delivery. Which configuration fits?',
        'Combined cycle without cogeneration',
        ['Cogeneration without a combined cycle', 'Combined cycle with cogeneration', 'Simple cycle without cogeneration'],
        'The exhaust from one power cycle supplies energy to another, forming a combined cycle. Cogeneration would supply useful heat in addition to electricity. Producing steam solely for the second turbine remains part of power generation.',
        'F242 [eiegen] Steam and combustion turbines',
    ),
    (
        'A project emits 320 tonnes of CO₂ and 4 tonnes of methane. Using a stated methane GWP of 28, what total footprint applies?',
        '432 tonnes CO₂e',
        ['324 tonnes CO₂e', '348 tonnes CO₂e', '112 tonnes CO₂e'],
        "Apply the common-horizon factor to the methane mass, 4 × 28 = 112 tonnes CO₂e. Add the 320 tonnes of CO₂ for 432 tonnes CO₂e. Adding raw masses would ignore methane's different warming effect.",
        'F244 [ghg] Definition and use of GWP',
    ),
    # Form 3
    (
        'Net heat rate is 8,530 Btu/kWh. Using 3,412 Btu per kWh, what is net electrical efficiency?',
        '40.0%',
        ['25.0%', '60.0%', '66.7%'],
        'Each kWh of electricity represents 3,412 Btu of useful energy for 8,530 Btu supplied. Divide output by input for 3,412/8,530 = 0.40. The remaining 60% is energy outside the electrical output.',
        'F241 [power2] Heat rate and efficiency',
    ),
    (
        'A steam plant replaces once-through cooling with a recirculating system. Which change is most likely at comparable output?',
        'Lower withdrawals because water serves multiple cycles',
        ['Higher withdrawals because makeup replaces each pass', 'Unchanged withdrawals because heat rejection is similar', 'Higher withdrawals because circulation rates rise'],
        'A recirculating system sends water back through the cooling loop, reducing the new water drawn from the source. It still needs makeup water. Comparing heat load alone overlooks repeated use within the plant.',
        'F245 [eiawater] Cooling technologies',
    ),
    # Form 4
    (
        'A plant generates 72 MWh gross. Pumps and fans consume 4 MWh and pollution controls another 3 MWh. What is net generation?',
        '65 MWh',
        ['68 MWh', '69 MWh', '79 MWh'],
        'Net generation deducts all station service loads. The auxiliaries consume 4 + 3 = 7 MWh, leaving 72 - 7 = 65 MWh. Subtracting only the pumps and fans misses the pollution control load.',
        'F240 [power4] Net generation',
    ),
    (
        'A grid receives 300 MWh at 600 kg CO₂/MWh and 700 MWh at 100 kg CO₂/MWh. What is the combined direct emission intensity?',
        '250 kg CO₂/MWh',
        ['350 kg CO₂/MWh', '450 kg CO₂/MWh', '700 kg CO₂/MWh'],
        'The sources release 300 × 600 = 180,000 kg and 700 × 100 = 70,000 kg. Divide their combined 250,000 kg by 1,000 MWh to get 250 kg CO₂/MWh. A simple mean of 350 would give equal weight to unequal production.',
        'F248 [energy] Net generation and CO2 emissions by fuel',
    ),
]

CHECKS = [
    (100*8640/(40*30*24), 30),  # F239
    (320+4*28, 432),  # F244
    (100*3412/8530, 40),  # F241
    (72-4-3, 65),  # F240
    ((300*600+700*100)/(300+700), 250),  # F248
]
