Q = [
    ("An insulin-treated patient starts breastfeeding. Which overnight risk increases specifically with lactation?",
     "Maternal hypoglycemia",
     ["Maternal hyperglycemia", "Infant hyperglycemia", "Infant hypoglycemia"],
     "Breastfeeding can increase the mother's risk of low glucose at night. Review monitoring and prevention with her diabetes team.",
     "F167 NIDDK 2024, After delivery, breastfeeding"),
    (
        "A patient had gestational diabetes. Which oral test counts toward SMFM's 12-week postpartum screening measure?",
        "75 g, two-hour test",
        ["100 g, two-hour test", "75 g, three-hour test", "100 g, three-hour test"],
        "SMFM's measure tracks completion of a 75 g oral glucose tolerance test with a two-hour sample within 12 weeks of delivery. Review the patient's testing plan before discharge.",
        "F168 GDM 2022, Quality metric, postpartum glucose testing",
    ),
    (
        "A hospitalized patient with type 1 diabetes just delivered. Which glucose targets generally guide care now?",
        "Nonpregnant inpatient targets",
        ["Third-trimester targets", "Intrapartum targets", "Preconception targets"],
        "After birth, glucose management generally returns to individualized nonpregnant hospital targets. Continue glucose checks and review the prescribed regimen.",
        "F163 H19_8 2025, Postpartum management, established diabetes",
    ),
    (
        "A patient's partner gives rescue glucagon for severe hypoglycemia at home. When does NIDDK advise calling 911?",
        "Immediately after the dose",
        ["After the next glucose check", "When the patient regains consciousness", "After a second rescue dose"],
        "Call 911 immediately after glucagon, or immediately if it is unavailable and the patient cannot self-treat. Avoid giving anything by mouth if swallowing is unsafe.",
        "F172 NIDDKL 2021, Severe low blood glucose",
    ),
    (
        "Six weeks postpartum, a patient's two-hour glucose tolerance result is 162 mg/dL (9.0 mmol/L). Which range applies?",
        "Prediabetes",
        ["Normal glucose tolerance", "Diabetes", "Hypoglycemia"],
        "On a nonpregnant oral glucose tolerance test, two-hour laboratory values from 140 to 199 mg/dL fall in the prediabetes range. Review other results and follow-up needs before assigning a diagnosis.",
        "F169 NIDDKT 2022, Diagnostic table, nonpregnant two-hour glucose",
    ),
    (
        "A patient takes metformin for type 2 diabetes and nurses a healthy term newborn. Which counseling fits?",
        "Low transfer, nursing generally compatible",
        ["High transfer, nursing generally compatible", "Low transfer, nursing usually interrupted", "High transfer, nursing usually interrupted"],
        "Small amounts of metformin enter breast milk. It is generally compatible with nursing a healthy term infant, and other medicines need individual review.",
        "F165 H19_8 2025, Postpartum management, lactation",
    ),
    (
        "Glucose normalizes after birth in a patient with isolated gestational diabetes. Which immediate plan is usual?",
        "Monitor off medication",
        ["Continue antenatal insulin doses", "Start daily metformin", "Start bedtime basal insulin"],
        "Many patients with gestational diabetes need no glucose-lowering medication once postpartum values normalize. Continue monitoring and arrange follow-up testing.",
        "F166 H19_8 2025, Postpartum management, gestational diabetes",
    ),
    (
        "A patient schedules a postpartum oral glucose tolerance test. What minimum fast does NIDDK advise before the baseline sample?",
        "8 hours",
        ["6 hours", "10 hours", "12 hours"],
        "NIDDK advises fasting for at least eight hours before the initial blood draw. The glucose drink follows that sample.",
        "F170 NIDDKT 2022, Oral glucose tolerance test",
    ),
]

# F169. For glucose, 126 mg/dL corresponds to 7 mmol/L.
CHECKS = [(round(162 * 7 / 126, 1), 9.0), (140 <= 162 <= 199, True)]
