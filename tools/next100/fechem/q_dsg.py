Q = [
    # Form 1
    (
        "A numbered arrow on a PFD lacks composition data. Which companion document usually supplies it?",
        "Stream summary table", ["Equipment summary table", "Instrument tag register", "Pipe support schedule"],
        "A process flow diagram can use a stream number to link the drawing to a row of flow, condition and composition data. Equipment tables describe the units instead.",
        "F161 Foundations 7 process flow diagrams",
    ),
    ("Capacity triples within a cost correlation's range. With exponent 0.60, what percentage increase in purchase cost is expected?",
     "93.3% increase",
     ["80.0% increase", "120.0% increase", "51.6% increase"],
     "The cost ratio is 3^0.60 or about 1.933. Subtract the original cost ratio of one to get a 93.3% increase.",
     "F165 Foundations 46 effect of capacity"),
    (
        "Two dryer designs are compared per tonne of water removed. What role does that tonne play in life cycle assessment?",
        "Functional unit", ["System boundary", "Impact category", "Inventory flowchart"],
        "The functional unit measures the service each alternative delivers. Energy and other inputs can then be compared for the same drying duty.",
        "F169 Foundations 54 functional units",
    ),
    # Form 2
    (
        "A designer needs valve connections and line specifications for a new branch. Which drawing normally shows both?",
        "Piping and instrumentation diagram", ["Dimensioned equipment layout", "Process block flow diagram", "Structural support drawing"],
        "The P&ID describes connections between equipment, lines and instruments. Physical placement and pipe routing generally require other drawings.",
        "F162 Foundations 8, Woolf 4.2 piping and line symbols",
    ),
    (
        "A tank cost $480,000 at index 600. What is its updated estimate at index 750 with specifications unchanged?",
        "$600,000", ["$384,000", "$576,000", "$630,000"],
        "Use the new index over the old index. The updated cost is $480,000 × 750/600 = $600,000. Inverting the ratio would lower the estimate despite the increase in the index.",
        "F166 Foundations 46 effect of time",
    ),
    (
        "An assessment covers ore extraction through finished sheet leaving the factory. Which life cycle boundary applies?",
        "Cradle to gate", ["Gate to gate", "Cradle to grave", "Gate to grave"],
        "The study includes raw material extraction and ends at the production gate. A cradle-to-grave study would include use and disposal.",
        "F170 Foundations 54 scope",
    ),
    # Form 3
    (
        "Under common PFD numbering, what do the suffixes on pumps P-301A and P-301B tell the reader?",
        "Duplicate units serve one stage", ["Serial stages share one drive", "Separate areas use one design", "Successive revisions use one tag"],
        "The shared equipment number identifies a common process duty. The final letters distinguish separate pumps serving that duty and do not establish which one is running.",
        "F163 Foundations 7 equipment numbering",
    ),
    (
        "Equipment totals $3 million. Lang factors are 4.1 for fixed and 4.9 for total capital. What is fixed capital?",
        "$12.3 million", ["$14.7 million", "$15.3 million", "$17.7 million"],
        "Apply the factor for fixed investment to the purchased cost, giving 4.1 × $3 million = $12.3 million. Adding the equipment again would count it twice.",
        "F167 Foundations 47 Lang factor",
    ),
    (
        "A plant keeps its cleaning step but switches to a less hazardous detergent. Which design strategy does this illustrate?",
        "Material substitution", ["Hazard elimination", "Waste recycling", "Process containment"],
        "The cleaning agent changes to one with lower hazard. Elimination would remove the need for that hazardous input altogether.",
        "F171 Foundations 52 green engineering principles",
    ),
    # Form 4
    (
        "A P&ID uses the measured variable first and instrument function second. What device carries the tag PI-408?",
        "Pressure indicator", ["Position indicator", "Pressure transmitter", "Position transmitter"],
        "The first letter P identifies pressure. The next letter I means the instrument displays the value.",
        "F164 Woolf 4.2 identification letters",
    ),
    (
        "Working capital is 15% of total investment. A plant needs $17 million in fixed capital. What is the total?",
        "$20.00 million", ["$19.55 million", "$14.45 million", "$14.78 million"],
        "Fixed capital represents 85% of the total, so divide $17 million by 0.85 to get $20 million. Adding 15% of the fixed amount uses the wrong base.",
        "F168 Foundations 45 total capital investment",
    ),
    (
        "A team totals electricity use, raw materials and emissions for each product stage. Which life cycle task is this?",
        "Compiling the inventory", ["Defining the project scope", "Assessing impact severity", "Interpreting study results"],
        "Inventory analysis counts the inputs and releases at each stage. Impact analysis evaluates what those flows mean for people and the environment.",
        "F172 Foundations 54 life cycle inventory",
    ),
]

CHECKS = [
    (round(100*(3**0.6-1),1), 93.3),  # F165
    (480000*750/600, 600000),  # F166
    (round(4.1*3,1), 12.3),  # F167
    (17/.85, 20),  # F168
]
