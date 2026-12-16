"""SNHD first-time card. Personal hygiene and employee illness."""

Q = [
    (
        "What minimum water temperature does SNHD specify for wetting your hands before applying soap?",
        "100°F",
        ["85°F", "110°F", "120°F"],
        "Use water at least 100°F to wet your hands. The 110°F minimum applies to washing dishes by hand.",
        "F001 SNHD p. 4 Proper Handwashing Technique, step 1 and p. 10 Three-Compartment Sink",
    ),
    (
        "Which piece of jewelry does SNHD allow a cook to wear while preparing food?",
        "Plain wedding band",
        ["Slim wrist chain", "Ring with a small stone", "Engraved signet ring"],
        "SNHD allows a plain band. Wrist jewelry and ornate or jeweled rings fall outside that exception.",
        "F008 SNHD p. 5 Uniforms, jewelry rows",
    ),
    (
        "Which hepatitis diagnosis must a food worker report under SNHD's employee health policy?",
        "Hepatitis A",
        ["Hepatitis B", "Hepatitis C", "Hepatitis D"],
        "Hepatitis A is the form on SNHD's list of diagnoses to report to your employer.",
        "F011 SNHD p. 5 Employee Health Policy, diagnosis list",
    ),
    (
        "A cook has washed and bandaged a hand cut. What must cover the bandage during prep?",
        "Food service glove",
        ["Waterproof dressing", "Second clean bandage", "Adhesive hand wrap"],
        "When the cut allows handwashing, wash first, cover it with a clean bandage and wear gloves over the bandage.",
        "F004 SNHD p. 4 Proper Handwashing Technique, cut on hand",
    ),

    (
        "How long does SNHD specify for rubbing soapy hands vigorously before rinsing?",
        "10 to 15 seconds",
        ["5 to 8 seconds", "20 to 25 seconds", "30 to 35 seconds"],
        "SNHD gives 10 to 15 seconds for the rubbing step. Wetting, soaping, rinsing and drying are separate steps.",
        "F002 SNHD p. 4 Proper Handwashing Technique, step 3",
    ),
    (
        "Water at a hand sink reaches 92°F. How far below SNHD's minimum is it?",
        "8°F",
        ["3°F", "13°F", "18°F"],
        "SNHD calls for water at least 100°F for wetting hands. The sink falls short by 100 minus 92, or 8°F.",
        "F001 SNHD p. 4 Proper Handwashing Technique, step 1",
    ),
    (
        "Diarrhea stopped without medicine at 3 p.m. Friday. When does SNHD's minimum symptom-free period end?",
        "Saturday at 3 p.m.",
        ["Saturday at 3 a.m.", "Sunday at 3 p.m.", "Saturday at 9 a.m."],
        "The minimum is 24 hours without symptoms or medicine. Starting at 3 p.m. Friday puts that point at 3 p.m. Saturday if symptoms stay away.",
        "F012 SNHD p. 5 Employee Health Policy, return to work",
    ),
    (
        "SNHD's employee health chart lists infected cuts to report. Which body part does that chart cover?",
        "Forearm",
        ["Neck", "Calf", "Ankle"],
        "The policy covers infected cuts and wounds on the arms as well as the hands. A forearm wound falls within that rule.",
        "F013 SNHD p. 5 Employee Health Policy, infected cuts or wounds",
    ),

    (
        "After rinsing at a manual faucet, how does SNHD say to finish handwashing?",
        "Dry hands, then turn the tap off with a paper towel",
        ["Turn the tap off with a paper towel, then dry hands", "Dry hands, then turn the tap off with an elbow", "Turn the tap off with a wrist, then dry hands"],
        "Drying comes before shutting off the water. Use a paper towel between your hand and the faucet handle.",
        "F003 SNHD p. 4 Proper Handwashing Technique, steps 5 and 6",
    ),
    (
        "A baker bags rolls without tongs or gloves. Which paper barrier does SNHD list?",
        "Deli paper",
        ["Paper napkin", "Coffee filter", "Paper towel"],
        "Deli paper or wax paper can separate the baker's hands from ready-to-eat rolls.",
        "F007 SNHD p. 4 No Bare Hand Contact with Ready-to-Eat Foods, physical barriers",
    ),
    (
        "A server has a sore throat. Which added symptom makes this a reportable combination under SNHD?",
        "Fever",
        ["Cough", "Headache", "Runny nose"],
        "SNHD pairs a sore throat with fever in the symptoms that a worker must report to the employer.",
        "F010 SNHD p. 5 Employee Health Policy, symptom chart",
    ),
    (
        "A food worker receives a norovirus diagnosis. Whom does SNHD tell the worker to notify?",
        "Employer",
        ["Inspector", "Licensing clerk", "Health officer"],
        "The worker must tell the employer about a norovirus diagnosis. SNHD lists the diagnosis itself as a reason to report.",
        "F011 SNHD p. 5 Employee Health Policy, diagnosis list",
    ),

    (
        "A worker has a minor hand cut that allows washing. When should a fresh bandage go on?",
        "After handwashing and before gloving",
        ["Before washing and drying the hands", "Over the glove after handwashing", "Between the wash and rinse steps"],
        "First wash the hands. Cover the cut with a clean bandage before putting on gloves.",
        "F004 SNHD p. 4 Proper Handwashing Technique, cut on hand",
    ),
    (
        "A cook wears a plain band ring and a thin bracelet. Which must come off under SNHD rules?",
        "Bracelet alone",
        ["Ring alone", "Both pieces", "Neither piece"],
        "The exception for a plain band applies to a ring. Even a plain bracelet counts as wrist jewelry.",
        "F008 SNHD p. 5 Uniforms, wrist jewelry and rings",
    ),
    (
        "After vomiting stops, what total symptom-free period does SNHD require before returning to work?",
        "24 hours without medicine",
        ["24 hours using medicine", "12 hours without medicine", "12 hours using medicine"],
        "The worker must be free of symptoms for 24 hours without medicine. Time when medicine controls the symptoms does not meet that condition.",
        "F012 SNHD p. 5 Employee Health Policy, return to work",
    ),
    (
        "A server washed both hands. Which ice still requires a physical barrier under SNHD's ready-to-eat rule?",
        "Ice for blending into a smoothie",
        ["Ice for chilling sealed bottles", "Ice for filling a cooling bath", "Ice for testing a thermometer"],
        "Customers consume the ice in a smoothie. Use a scoop or another physical barrier when handling that ice.",
        "F006 SNHD p. 4 No Bare Hand Contact with Ready-to-Eat Foods",
    ),
]

CHECKS = [(100 - 92, 8), ((15 + 24) % 24, 15)]
