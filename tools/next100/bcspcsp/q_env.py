"""BCSP CSP practice. Environmental Management."""

Q = [
    # Practice form 1
    (
        "A paint line wastes coating as overspray. Which change counts as pollution prevention under EPA's source reduction approach?",
        'Improve transfer of spray to the part', ['Capture exhaust particles in filters', 'Recover paint solids from booth waste', 'Dewater collected sludge before disposal'],
        'Improving transfer puts more of the coating on the part and generates less overspray. Filtration controls a waste stream after it forms.',
        'F501 EPA Learn About Pollution Prevention, Definition and examples',
    ),
    ("Separate rooms store incompatible liquids. Which layout could let spilled materials react after leaving the rooms?",
     "Both drains lead to one collection tank",
     ["Drains serve separate collection tanks", "A common alarm monitors sealed tanks", "Pans share a wall but have separate outlets"],
     "A common sump lets incompatible liquids mix even when their containers are far apart. The separation plan must account for where released liquids can travel.",
     "F506 CCOHS Hazardous Waste Management, Storage and handling"),
    (
        'A company burns gas in its own boiler and buys steam. Which emissions scopes apply to these sources, respectively?',
        'Scope 1 and Scope 2', ['Scope 2 and Scope 1', 'Scope 1 and Scope 1', 'Scope 2 and Scope 2'],
        "Combustion in the company's boiler creates direct Scope 1 emissions. The purchased steam carries indirect Scope 2 emissions for the buyer.",
        'F513 EPA Scope 1 and Scope 2 Inventory Guidance, opening definitions',
    ),
    # Practice form 2
    (
        'A rinse solvent picks up metals before disposal. Which record best supports characterization of the resulting waste?',
        'Use history and spent liquid assay', ['Use history and incoming solvent assay', 'Supplier lot numbers and incoming assay', 'Supplier lot numbers and product purity'],
        "A process can alter the solvent's composition. Representative spent liquid results combined with process history capture contaminants missing from incoming product data.",
        'F505 CCOHS Hazardous Waste Management, Waste properties',
    ),
    (
        "A mill discharges warm water, raising downstream temperature. What is the environmental aspect in EPA's EMS terminology?",
        'Release of heated effluent', ['Higher stream temperature', 'Change in aquatic habitat', 'Loss of dissolved oxygen'],
        'The aspect is the activity that interacts with the environment. A change in stream temperature is the resulting impact.',
        'F514 EPA EMS Plan step 6',
    ),
    (
        "A site cannot prevent or reuse its nonhazardous waste. Which available option ranks highest in EPA's hierarchy?",
        'Compost food and yard material', ['Generate power from discards', 'Burn waste without heat recovery', 'Dispose in a lined landfill'],
        'Composting shares the recycling tier, immediately below source reduction and reuse. Energy recovery ranks below recycling, with treatment and disposal lower still.',
        'F510 EPA Sustainable Materials Management, Waste Management Hierarchy',
    ),
    # Practice form 3
    ("A spill is heading for a storm sewer inlet. Which compatible kit item could block the opening temporarily?",
     "A nonporous sealing mat",
     ["An absorbent wiping pad", "A recovery drum with a funnel", "A floating containment boom"],
     "A properly sized sealing mat blocks the inlet before the spill reaches the sewer. Pads may absorb liquid but do not seal the opening.",
     "F503 CCOHS Spill Response, Planning and liquid containment"),
    (
        'An audit follows hazardous waste from initial generation through shipment, treatment and final disposal. Which scope matches that review?',
        'Cradle to grave', ['Cradle to gate', 'Gate to gate', 'Gate to grave'],
        "EPA's cradle-to-grave model follows waste through its final disposition. A boundary ending at the generator's gate would leave later handling outside the review.",
        'F507 EPA Learn the Basics of Hazardous Waste, Cradle-to-Grave',
    ),
    (
        'A distributor refills intact crates and sends broken crates for reprocessing into pellets. How are these activities classified, respectively?',
        'Reuse and recycling', ['Recycling and reuse', 'Reuse and energy recovery', 'Recycling and energy recovery'],
        'Refilling preserves the item for use again. Turning broken crates into feedstock for new products is recycling, even when the material returns to the same manufacturer.',
        'F511 EPA Waste Management Hierarchy, Source Reduction and Reuse and Recycling',
    ),
    # Practice form 4
    ("Two chemicals could spill in equal amounts at the same site. Which pair of properties helps assess the hazard to responders from each spill?",
     "Toxicity and physical state",
     ["Annual throughput and physical state", "Toxicity and delivery frequency", "Annual throughput and delivery frequency"],
     "Toxicity and physical form affect the consequences of a given release. Throughput and delivery frequency can inform event likelihood but do not define the hazards of these spills.",
     "F502 CCOHS Spill Response, Preparation"),
    (
        "A plant's EMS inventory covers normal operations. Which scenario expands its scope to a foreseeable emergency aspect?",
        'Oil release during a tank rupture', ['Aquatic habitat damage after a spill', 'Stream discoloration after a spill', 'Soil degradation after a rupture'],
        'A possible release is an aspect even if it occurs only under emergency conditions. Soil, water and habitat changes are impacts of the release.',
        'F515 EPA EMS Plan step 6',
    ),
    (
        'EPA lists frequency and consequences as possible criteria for significant environmental aspects. Which other pair does it suggest?',
        'Stakeholder interest and legal duties', ['Stakeholder interest and asset value', 'Production volume and legal duties', 'Production volume and asset value'],
        "EPA's examples include the level of stakeholder interest and relevant compliance obligations. Organizations choose their own criteria, but annual output and asset value are not the two additional examples in this guidance.",
        'F516 EPA EMS Plan step 6',
    ),
]
