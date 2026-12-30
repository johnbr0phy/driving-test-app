from math import log10

Q = [
    # Form 1
    (
        "A team lists possible injuries and estimates their severity. What information is still needed to assess risk?",
        "Likelihood of each event", ["Nature of the resulting harm", "Extent of the worst injury", "Type of equipment affected"],
        "Risk combines the severity of consequences with their likelihood. A list of potential injuries describes what could happen but leaves the chance of each event open.",
        "F181 Foundations 57 terminology",
    ),
    (
        "A plant alternates workers between loud and quiet stations. Which control does this illustrate?",
        "Administrative control", ["Engineering control", "Process substitution", "Personal protection"],
        "Job rotation is an administrative control. It limits each person's time near the noise while the source remains unchanged.",
        "F185 CCOHS Hazard and Risk - Hierarchy of Controls administrative controls",
    ),
    (
        "Engineers trace a specified overflow back to combinations of equipment failures. Which method captures that logic?",
        "Fault-tree analysis", ["What-if analysis", "Checklist analysis", "Life cycle inventory"],
        "A fault tree starts with an unwanted event and connects it to combinations of underlying causes. A what-if study begins with an assumed deviation and considers its consequences.",
        "F189 Foundations 58 fault-tree analysis",
    ),
    # Form 2
    ("A loose guard falls beside a mechanic. Nobody is hurt and nothing is damaged. How should this event be classified?",
     "Near miss",
     ["Latent hazard", "First-aid incident", "Property-damage incident"],
     "The guard actually fell, so there was an event as well as a hazardous condition. The absence of harm by chance makes this a near miss.",
     "F182 Foundations 57 hazard pyramid"),
    (
        "A hood draws dust into a duct beside a conveyor discharge. Which control is in use?",
        "Local exhaust ventilation", ["Room dilution ventilation", "Total process enclosure", "General air circulation"],
        "Local exhaust captures dust where it first becomes airborne. Dilution mixes air in the space after contaminants enter the room.",
        "F186 CCOHS Industrial Ventilation - 1. Introduction local exhaust and dilution",
    ),
    (
        "At equilibrium, a solute measures 24 mg/L in octanol and 3 mg/L in water. What is log₁₀(Kow)?",
        "0.903", ["−0.903", "2.079", "−2.079"],
        "Divide the octanol concentration by the water concentration to get Kow = 24/3 = 8. Its base-ten logarithm is 0.903. Reversing the ratio changes the sign.",
        "F190 Foundations 53 octanol and water",
    ),
    # Form 3
    (
        "A plant logged six incidents in 750,000 worker-hours. What was its rate per 200,000 worker-hours?",
        "1.60 incidents", ["0.80 incidents", "8.00 incidents", "0.63 incidents"],
        "The reporting base is 200,000 hours and actual exposure was 750,000 hours. Multiplying 6 by 200,000/750,000 gives 1.60 incidents on that basis.",
        "F183 Foundations 57 statistics on incidents",
    ),
    ("Air readings are low after a chemical spill. Liquid soaks a worker's uncut hand. Which exposure route needs evaluation?",
     "Dermal absorption",
     ["Ingestion", "Injection", "Inhalation"],
     "Some chemicals can pass through intact skin into the bloodstream. Air measurements alone cannot assess that contact.",
     "F187 CCOHS How Workplace Chemicals Enter the Body skin exposure"),
    ("Two dissolved compounds differ only in how strongly they bind to soil. Which is more likely to travel with groundwater?",
     "The less strongly bound compound",
     ["The more strongly bound compound", "Both at the same time", "Neither can move through the ground"],
     "Stronger adsorption keeps more of a compound on solid particles. The less strongly retained compound can move more readily with groundwater.",
     "F191 Foundations 53 soil adsorption"),
    # Form 4
    (
        "Inspectors evaluate a process against predefined criteria and document deficiencies. Which hazard review are they conducting?",
        "Checklist analysis", ["What-if analysis", "Fault-tree analysis", "Consequence modeling"],
        "A checklist tests the operation against a prepared set of criteria. A what-if review instead asks how individual deviations could unfold.",
        "F184 Foundations 58 checklist and what-if analysis",
    ),
    ("A mill encloses a dusty transfer screw. Where does this measure fall in the hierarchy of controls?",
     "Engineering control",
     ["Administrative control", "Substitution", "Elimination"],
     "The casing separates the source from people without changing the material or relying on a work rule. The dust hazard remains inside the enclosure.",
     "F188 CCOHS Hazard and Risk - Hierarchy of Controls engineering control methods"),
    (
        "A plant wants to recover water from waste slurry by gravity settling. Which outlet supplies the recovered stream?",
        "Clarifier overflow", ["Thickener underflow", "Slurry recycle line", "Feed well discharge"],
        "A clarifier separates liquid from settling solids. The clearer water leaves at the top, while the concentrated slurry is withdrawn below.",
        "F192 UAF AMIT 145 lesson 6 clarification",
    ),
]

CHECKS = [
    (6*200000/750000, 1.6),  # F183
    (round(log10(24/3),3), 0.903),  # F190
]
