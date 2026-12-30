"""CII LM1 practice. Data and money laundering."""

Q = [
    # Form 1
    (
        "A broker removes needless questions on dependants from its motor quote form. Which UK GDPR principle does this apply?",
        "Data minimisation",
        ["Storage limitation", "Purpose limitation", "Integrity and confidentiality"],
        "Minimisation restricts what information the broker collects. Storage limitation concerns how long identifiable information is kept, while purpose limitation restricts incompatible reuse.",
        "F198 UK GDPR art 5(1)(c)",
    ),
    (
        "A UK intermediary brokers general insurance exclusively. Which position best describes its financial crime obligations?",
        "Outside the MLRs but still needs controls",
        ["Within the MLRs for commercial policies only", "Within the MLRs for all policies arranged", "Outside both the MLRs and control duties"],
        "The FCA distinguishes general insurance broking from business within the Money Laundering Regulations (MLRs). Financial crime controls and proceeds of crime obligations still apply.",
        "F203 FCA Money laundering regulations, General insurance and MLR 2017 regs 8 and 10",
    ),
    # Form 2
    (
        "A claims team has a UK GDPR lawful basis for processing medical records. What else does it need?",
        "A special category condition",
        ["A further legitimate interests test", "A contract with the treating doctor", "A direction from the data protection officer"],
        "Health records are special category data. An Article 6 basis must be accompanied by an applicable Article 9 condition. Explicit consent is one possible route.",
        "F200 UK GDPR art 9(1)-(2)",
    ),
    (
        "At a regulated life broker, who weighs an internal laundering report against other information the firm holds?",
        "The nominated officer",
        ["The account manager", "The compliance auditor", "The lead underwriter"],
        "The nominated officer considers the disclosure alongside relevant material the firm holds and decides whether knowledge, suspicion or reasonable grounds exist. The original reporter supplies the concern.",
        "F209 MLR 2017 reg 21(5)",
    ),
    # Form 3
    (
        "A client objects to using personal data for direct marketing. Which processing must cease under UK GDPR?",
        "Promotional targeting and related profiling",
        ["All claims administration and settlement", "All processing based on the policy contract", "Fraud checks using the same customer file"],
        "The objection stops use for direct marketing, including profiling for that purpose. The firm can still use the information for other purposes where it has the necessary legal basis.",
        "F202 UK GDPR art 21(2)-(3)",
    ),
    ("A life broker subject to UK money laundering regulations identifies an unlisted company and its beneficial owner. Which check follows?",
     "Take reasonable steps to verify the owner's identity",
     ["Use the company registry as conclusive proof", "Verify a director instead of the owner", "Treat the first payment as proof of identity"],
     "The firm must identify the beneficial owner and take reasonable steps to verify who that person is. Company registry details alone cannot satisfy this obligation.",
     "F206 MLR 2017 reg 28(4), (5) and (9)"),
    # Form 4
    (
        "A firm complies with UK GDPR principles and keeps records showing how. Which principle requires this ability to show compliance?",
        "Accountability",
        ["Accuracy", "Storage limitation", "Integrity and confidentiality"],
        "Accountability puts the duty to demonstrate compliance on the controller. It goes beyond actually following the other principles and covers the ability to show how the firm does so.",
        "F199 UK GDPR art 5(2)",
    ),
    (
        "An in-scope firm rates a new client high risk for money laundering. What does this assessment trigger?",
        "Enhanced due diligence and monitoring",
        ["Standard checks with annual reclassification", "Simplified checks with closer monitoring", "Enhanced checks on the first transfer only"],
        "A high-risk assessment requires enhanced measures in addition to ordinary due diligence. The extra monitoring applies throughout the relationship, beyond the opening transaction.",
        "F208 MLR 2017 reg 33(1)(a)",
    ),
]
