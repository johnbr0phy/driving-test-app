Q = [
    (
        "A patient's albumin drops while total concentration of a highly albumin-bound drug stays constant. What increases?",
        "Unbound plasma concentration",
        ["Bound plasma concentration", "Available binding capacity", "Proportion attached to protein"],
        "Less albumin leaves fewer binding sites. At the same total drug concentration, more drug can circulate freely and reach tissues.",
        "F211 P1_4 2023, Protein binding and older adults",
    ),
    ("How does alendronate directly limit bone loss in osteoporosis?",
     "Reducing osteoclast activity",
     ["Reducing osteoblast activity", "Increasing intestinal calcium absorption", "Increasing renal calcium retention"],
     "Osteoclasts resorb bone. Alendronate suppresses their activity and slows the loss of bone tissue.",
     "F217 ALEN 2026, 12.2, Pharmacodynamics"),
    (
        "A drug has a constant six-hour half-life. Starting with 120 mg, how much remains after 18 hours without further input?",
        "15 mg",
        ["20 mg", "30 mg", "40 mg"],
        "Three half-lives elapse. The amount falls from 120 mg to 60 mg, then 30 mg, then 15 mg.",
        "F215 P1_9 2023, Duration, Dosing, and Steady State",
    ),
    (
        "Which neurotransmitter pair undergoes potent reuptake inhibition by venlafaxine and its active metabolite?",
        "Serotonin and norepinephrine",
        ["Serotonin and dopamine", "GABA and norepinephrine", "GABA and dopamine"],
        "Venlafaxine and its active metabolite strongly inhibit neuronal reuptake of serotonin and norepinephrine. Their effect on dopamine reuptake is weaker.",
        "F219 SNRI 2026, 12.1 and 12.2, mechanism and pharmacodynamics",
    ),
    (
        "A patient switches from oral estradiol to a patch. Which process does the new route bypass?",
        "Hepatic first-pass metabolism",
        ["Hepatic clearance after distribution", "Binding to plasma proteins", "Diffusion through cell membranes"],
        "A patch delivers medication through skin into systemic circulation before it encounters the liver. Subsequent hepatic metabolism remains possible.",
        "F210 P1_3 2023, First-Pass Effect",
    ),
    (
        "The liver converts oxazepam into its glucuronide. Which metabolic pathway does this illustrate?",
        "Phase II conjugation",
        ["Phase I oxidation", "Phase I hydrolysis", "Phase II methylation"],
        "Linking a drug to glucuronic acid is a phase II conjugation reaction. The resulting compound is more readily excreted.",
        "F213 P1_5 2023, Phase I and Phase II metabolism",
    ),
    (
        "An older woman has increased body fat. Which effect is likely for medication that accumulates in adipose tissue?",
        "Longer duration of action",
        ["Faster renal excretion", "Smaller volume of distribution", "Slower intestinal absorption"],
        "A larger reservoir of fat can retain more of a lipid-soluble drug, prolonging its effects.",
        "F212 P1_4 2023, Older adults",
    ),
    (
        "Which step in blood pressure regulation does captopril directly inhibit?",
        "Conversion of angiotensin I to angiotensin II",
        ["Binding of angiotensin II to its receptor", "Conversion of angiotensinogen to angiotensin I", "Binding of aldosterone to its receptor"],
        "Captopril blocks angiotensin-converting enzyme. This reduces production of angiotensin II.",
        "F218 CAP 2026, Clinical pharmacology, ACE inhibition",
    ),
]

CHECKS = [(120 / 2**(18 // 6), 15)]
