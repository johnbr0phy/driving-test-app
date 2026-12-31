"""Original FE Environmental practice problems. Source tags refer to facts.py."""

Q = [
    # Form 1
    (
        'A 24 yd³ truck can carry 7,000 lb. What maximum volume of 350 lb/yd³ waste fits with 700 lb already in a separate rack?',
        '18 yd³',
        ['20 yd³', '22 yd³', '24 yd³'],
        'The rack uses part of the weight allowance. The remaining payload is 7,000 - 700 = 6,300 lb, sufficient for 6,300/350 = 18 yd³. The body has spare volume, but loading 20 yd³ would use the full payload before counting the rack.',
        'F223 [solid] Conversion table, mixed yard waste and MSW',
    ),
    (
        'Liquid rises over an intact landfill liner during steady inflow. Which system warrants inspection for blockage?',
        'Leachate drainage pipes and sump',
        ['Surface diversion channels and berms', 'Gas extraction wells and header', 'Groundwater sampling well screens'],
        'The collection system above the liner drains leachate toward removal points. A blockage can raise liquid head even with unchanged inflow. Surface diversions manage rainfall before it enters the waste.',
        'F230 [msw] Leachate collection and removal systems',
    ),
    (
        'An additive converts soluble metals to less mobile compounds without hardening the waste. Which treatment mechanism dominates?',
        'Stabilization',
        ['Solidification', 'Compaction', 'Encapsulation'],
        'Stabilization reduces contaminant release by changing chemical properties. Solidification binds material into a physical matrix. Both can occur together, but the reported change in metal form specifically indicates stabilization.',
        'F234 [gss] Page 1, solidification and stabilization',
    ),
    # Form 2
    (
        'A town generates 8,000 tons yearly, recycling 2,000 and composting 1,200 separately. Another 800 goes to energy recovery. What recycling-plus-composting rate results?',
        '40%',
        ['25%', '44.4%', '50%'],
        'Recycling and composting account for 3,200 tons. Divide by all 8,000 tons generated for 40%. Including energy recovery in the numerator would produce 50% for a broader recovery measure.',
        'F224 [wm] National overview, trends in MSW generation and management',
    ),
    (
        'Groundwater flows north beneath a landfill west of a stream. Which wells best compare background against possible releases?',
        'South for background and north for detection',
        ['North for background and south for detection', 'West for background and east for detection', 'East for background and west for detection'],
        "The groundwater approaches from the south, making that side upgradient. A north-side well lies downgradient where migrating contaminants may appear. The nearest stream's location cannot substitute for the measured flow direction.",
        'F232 [landfill] Groundwater monitoring requirements',
    ),
    (
        'A Superfund team has mapped contamination. Which task belongs to the feasibility study while site investigation continues?',
        'Compare cleanup alternatives against evaluation criteria',
        ['Delineate remaining uncertainty in the plume extent', 'Measure exposure levels for the baseline risk study', 'Determine which soil layers contain contamination'],
        'The feasibility study develops and evaluates remedies. Plume boundaries, contaminated layers and baseline risks belong to characterization in the remedial investigation. The two efforts can overlap in time.',
        'F235 [site2] RI and FS functions',
    ),
    # Form 3
    ("A waste-to-energy unit exports 480 kWh per ton of accepted waste. Of 250 tons delivered, 10% is rejected. What energy is exported?",
     "108 MWh",
     ["120 MWh", "96 MWh", "125 MWh"],
     "The unit accepts 250 × 0.90 = 225 tons. At 480 kWh per ton this yields 108,000 kWh, or 108 MWh. Using gross deliveries would overstate output by the energy assigned to the rejected material.",
     "F227 [wasteenergy] Combustion technologies, generated kWh per ton"),
    (
        'A landfill gas line under suction carries condensed water toward its blower. Which device intercepts this liquid?',
        'Knockout drum',
        ['Gas extraction well', 'Vacuum regulator', 'Flare header'],
        'A knockout drum separates condensate from the gas stream. The blower provides suction through wells and piping, while a regulator adjusts pressure. Neither role substitutes for separating the liquid.',
        'F231 [lfg] Landfill gas collection and processing',
    ),
    (
        'A Superfund project has a signed Record of Decision. Which task turns the chosen remedy into construction drawings?',
        'Remedial design',
        ['Feasibility study', 'Remedial investigation', 'Remedy selection'],
        'The Record of Decision documents the chosen remedy. Remedial design develops plans and specifications to carry it out. The feasibility study compares alternatives before that decision.',
        'F236 [site] Remedy decisions and design',
    ),
    # Form 4
    (
        'An incinerator produces grate residue and fine exhaust particles. How are these two streams classified, respectively?',
        'Bottom ash and fly ash',
        ['Fly ash and bottom ash', 'Both as bottom ash', 'Both as fly ash'],
        'The flue gas carries fine particles to the air control equipment, where they enter the fly ash stream. Material left at the grate belongs to bottom ash. Classification follows the point of collection.',
        'F226 [wasteenergy] What is the ash generated by combustion',
    ),
    ("After removing moisture from landfill gas, which upgrading step directly increases the methane mole fraction?",
     "Separating carbon dioxide from the stream",
     ["Increasing extraction vacuum at the wellhead", "Compressing the gas to pipeline pressure", "Cooling the stream without separating phases"],
     "Removing carbon dioxide reduces the nonmethane fraction. At fixed methane recovery, that raises methane's share of the remaining gas. Compression changes density without separating the gas components.",
     "F233 [lfg] Renewable natural gas"),
    ("A steel drum and a fixed steel reservoir both hold liquid hazardous waste above ground. Which property distinguishes the EPA container and tank categories?",
     "Portability of the unit",
     ["Chemical compatibility of the lining", "Construction material of the base", "Type of atmospheric vent"],
     "EPA's technical descriptions distinguish portable containers from stationary tanks built of materials such as steel. Both can store liquids, and a tank may be above or below ground.",
     "F237 [haz3] Containers and tanks"),
]

CHECKS = [
    ((7000-700)/350, 18),  # F223
    (100*(2000+1200)/8000, 40),  # F224
    (480*250*(1-.1)/1000, 108),  # F227
]
