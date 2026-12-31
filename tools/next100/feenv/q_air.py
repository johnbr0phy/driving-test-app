"""Original FE Environmental practice problems. Source tags refer to facts.py."""

from math import log

Q = [
    # Form 1
    ("A mill processes 35 tons/h at 0.8 kg/ton uncontrolled dust. With 95% overall control, what escapes?",
     "1.4 kg/h",
     ["1.8 kg/h", "26.6 kg/h", "3.5 kg/h"],
     "Uncontrolled dust is 35 × 0.8 = 28 kg/h. Five percent escapes, giving 28 × 0.05 = 1.4 kg/h. The larger 26.6 kg/h quantity is the amount kept out of the exhaust.",
     "F205 [emissions] About emissions factors, general equation"),
    (
        'Surface air is 3°C and air 150 m above is 8°C. Why might ground-level pollution build up overnight?',
        'Stable layering inhibits upward mixing',
        ['Warm surface air intensifies convection', 'An unstable layer forces emissions downward', 'Rapid vertical mixing concentrates releases'],
        'Temperature increases with height in this layer. The cooler air near the ground resists rising into the warmer layer, suppressing dilution. Strong convection would tend to spread ground-level emissions over a deeper layer.',
        'F207 [invers] Inversions, opening paragraphs',
    ),
    ("Fine dust penetration falls as fabric filter pressure loss rises. Which change explains both?",
     "Dust builds up on the bags",
     ["The operator increases the gas flow rate", "Cleaning pulses remove the dust layer", "Process gas bypasses the filter bank"],
     "The deposited layer acts as an extra filter for small particles and adds flow resistance. Removing that layer would usually lower pressure loss. A bypass would allow more dust to escape.",
     "F214 [ac4] Description, filtration and cleaning"),
    (
        'A 600 m³ room receives 50 m³/min of air, 40% from outside. How many outdoor air changes occur per hour?',
        '2.0 changes/h',
        ['3.0 changes/h', '5.0 changes/h', '1.2 changes/h'],
        'Outdoor air supplies 50 × 0.40 = 20 m³/min, or 1,200 m³/h. Dividing by room volume gives 2.0 outdoor air changes per hour. Counting the recirculated portion too would give five supply changes per hour.',
        'F218 [compvent] Dilution ventilation rate',
    ),
    # Form 2
    ("An analyst has each boiler's annual gas use and the applicable AP-42 average emission factor. Which result can these data support?",
     "Annual emission estimates by boiler",
     ["Maximum startup emissions by boiler", "Permitted annual mass by boiler", "Overall control efficiency by boiler"],
     "An emission factor connects an activity such as fuel use to a representative emission rate. Applying that average can support an inventory. Operating conditions vary across units, so it cannot establish a measured peak or a permit condition.",
     "F206 [emissions] About emissions factors"),
    (
        'Vapor loading is 0.24 kg/kg carbon at breakthrough and 0.06 kg/kg after regeneration. What working capacity does 500 kg of carbon provide?',
        '90 kg per cycle',
        ['30 kg per cycle', '120 kg per cycle', '150 kg per cycle'],
        'The regenerated carbon begins with a heel of 0.06 kg per kg. Subtract it from 0.24 and multiply by 500 for (0.24 - 0.06) × 500 = 90 kg per cycle. The 120 kg total includes material left over from the previous cycle.',
        'F211 [ac1] Description, types of capacity',
    ),
    (
        'A wet scrubber outlet carries visible liquid droplets containing captured dust. Which component should separate that carryover?',
        'Mist eliminator',
        ['Venturi throat', 'Spray distributor', 'Recirculation sump'],
        'A mist eliminator removes entrained liquid from the outgoing gas. The venturi throat promotes contact between dust and droplets, but a later separation step is needed to keep those droplets out of the exhaust.',
        'F217 [ac7] Description, entrainment separators',
    ),
    (
        'A mixed room adds 300 mg/h tracer to 600 m³/h ventilation containing 0.2 mg/m³. Without other sinks, what steady concentration results?',
        '0.70 mg/m³',
        ['0.30 mg/m³', '0.50 mg/m³', '0.90 mg/m³'],
        'The outdoor air carries 600 × 0.2 = 120 mg/h. Add the internal 300 mg/h and divide by the equal exhaust rate, 600 m³/h, giving 0.70 mg/m³. The internal source alone contributes 0.50 mg/m³.',
        'F221 [mich] General mole balance, steady state',
    ),
    # Form 3
    (
        'An airshed study distinguishes primary from secondary particles. Which observation supports secondary formation?',
        'Gases react downwind to form solid aerosol',
        ['Wind lifts deposited dust from a dry road', 'A plume carries ash directly from combustion', 'A gust moves fine dust across a county line'],
        'Secondary particles form through atmospheric reactions of precursor compounds. Directly emitted ash and resuspended road dust are already particles on entering the air. Transport by itself does not make a particle secondary.',
        'F208 [invers] Inversions and pollution, secondary formation',
    ),
    (
        'An ideal exhaust contains 4 mol% of one condensable vapor at 150 kPa absolute. At dew point, what is its pure vapor pressure?',
        '6.0 kPa',
        ['4.0 kPa', '3.75 kPa', '37.5 kPa'],
        "At incipient condensation the pure vapor pressure equals the component's partial pressure. The vapor contributes 0.04 × 150 = 6.0 kPa. Using 4 kPa would implicitly assume a total pressure of 100 kPa.",
        'F210 [ac8] Description, condensation condition',
    ),
    (
        'An electrostatic collector struggles with very high-resistivity ash. What happens to charge on the deposited layer?',
        'It lingers and inhibits further capture',
        ['It escapes quickly and promotes reentrainment', 'It lingers and strengthens incoming deposition', 'It passes readily into the grounded plate'],
        'A highly resistive deposit conducts charge poorly. Charge can build up on the layer and hinder incoming particles. Rapid charge loss is associated with the opposite resistivity problem.',
        'F213 [ac3] Description, resistivity',
    ),
    (
        'A new hood near the exhaust fan weakens capture farther away. What is the likely cause?',
        'Flow diverted into the shorter branch',
        ['Lower resistance in the distant duct', 'More suction at the remote opening', 'Reduced air intake through the new hood'],
        'The added branch changes the system resistance and can draw flow away from existing hoods. A nearby inlet may gain flow while a remote branch loses it. The original fan setting does not guarantee the former branch flows.',
        'F220 [ccosh] Addition of an exhaust duct branch',
    ),
    # Form 4
    (
        'A steady cyclone receives 2.0 m³/s at 1.5 g/m³ dust. It collects 9 kg/h. At unchanged gas flow, what outlet concentration follows?',
        '0.25 g/m³',
        ['0.75 g/m³', '1.25 g/m³', '1.80 g/m³'],
        'The inlet carries 2.0 × 1.5 = 3.0 g/s. The hopper collects 9,000/3,600 = 2.5 g/s, leaving 0.5 g/s in the gas. Dividing by 2.0 m³/s gives 0.25 g/m³. The collected portion corresponds to 1.25 g/m³.',
        'F209 [mich] General mole balance, with [ub6] separator',
    ),
    (
        'Which design feature allows solvent oxidation at a lower temperature than in a conventional thermal unit?',
        'Catalytic reaction surfaces',
        ['Extra insulation around the chamber', 'Heat recovery from the exhaust', 'An upstream carbon adsorption bed'],
        'A catalyst speeds the oxidation reactions and permits destruction at a lower operating temperature. Heat recovery conserves fuel by preheating incoming gas. It does not change the temperature the chemical reaction needs.',
        'F212 [ac2] Description',
    ),
    (
        'Abrasive dust wears out fabric bags. Which precleaner separates coarse particles by inertia without liquid contact?',
        'Cyclone separator',
        ['Venturi scrubber', 'Electrostatic precipitator', 'Cartridge filter bank'],
        'Swirling gas in a cyclone changes direction more easily than coarse particles do. The particles move toward the wall and drop out before reaching the fabric. A venturi scrubber also exploits inertia but needs liquid contact.',
        'F215 [ac5] Description',
    ),
    (
        'Inert tracer falls from 80 to 20 ppm in 30 minutes solely by clean-air replacement. What constant exchange rate fits ideal mixing?',
        '2.77 changes/h',
        ['1.39 changes/h', '1.50 changes/h', '4.00 changes/h'],
        'In a mixed room the fraction remaining is exp(-Nt), where N is air changes per hour. Here 20/80 = 0.25 and t = 0.5 h, so N = -ln(0.25)/0.5 = 2.77 per hour. The 1.50 estimate assumes linear removal.',
        'F222 [mich] General mole balance, accumulation',
    ),
]

CHECKS = [
    (round(35*.8*(1-.95),1), 1.4),  # F205
    (50*.4*60/600, 2),  # F218
    ((.24-.06)*500, 90),  # F211
    ((600*.2+300)/600, .7),  # F221
    (.04*150, 6),  # F210
    ((2*1.5-9000/3600)/2, .25),  # F209
    (round(-log(20/80)/(30/60),2), 2.77),  # F222
]
