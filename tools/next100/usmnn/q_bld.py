Q = [
    (
        "A patient's pads weigh 78 g dry and 426 g with blood alone. What is the estimated blood loss?",
        "348 mL",
        ["270 mL", "426 mL", "504 mL"],
        "Subtract the dry weight from the used weight. The gain of 348 g represents about 348 mL of blood when no other fluid is present.",
        "F125 H11_5 2025, Lochia, quantification",
    ),
    (
        "A patient has heavy bleeding and a boggy uterus. Which nursing action promotes contraction while prescribed uterotonics are prepared?",
        "Massage the fundus",
        ["Apply perineal pressure", "Elevate the legs", "Measure bladder volume"],
        "Activate the hemorrhage response and begin fundal massage for atony. Massage and prescribed uterotonics help the uterus contract while the team manages blood loss.",
        "F131 H11_4 2025, Interventions for PPH, fundal massage",
    ),
    (
        "After abruption, a patient's clotting times lengthen. Which trend suggests consumption even within laboratory reference ranges?",
        "Platelets fall and fibrinogen falls",
        ["Platelets fall and fibrinogen rises", "Platelets rise and fibrinogen rises", "Platelets rise and fibrinogen falls"],
        "Consumption depletes both platelets and fibrinogen. A fall from baseline with lengthening clotting times can signal developing disseminated intravascular coagulation and needs urgent review.",
        "F136 H19_3 2025, Diagnostic Testing for DIC",
    ),
    (
        "A patient hemorrhages with severe pelvic pain immediately after birth. The fundus is absent on abdominal palpation. Which complication fits?",
        "Uterine inversion",
        ["Cervical laceration", "Uterine atony", "Retained membranes"],
        "An inverted uterus can leave no fundus palpable through the abdomen. The combination of pain, bleeding and an absent fundus calls for immediate emergency response.",
        "F128 H10_9 2025, Inversion of the Uterus",
    ),
    (
        "A patient with uterine atony has active asthma and hypertension. Which prostaglandin is a treatment option?",
        "Misoprostol",
        ["Carboprost", "Methylergonovine", "Oxytocin"],
        "Misoprostol can stimulate uterine contraction in this setting. Asthma limits carboprost use and hypertension precludes methylergonovine.",
        "F133 H11_4 2025, Medications Used to Treat PPH, misoprostol and alternatives",
    ),
    (
        "A patient has heavy bleeding after birth but stable vital signs. What can mask early hypovolemia?",
        "Expanded maternal blood volume",
        ["Increased clotting factor levels", "Increased postpartum urine output", "Reduced plasma protein concentration"],
        "Pregnancy expands circulating blood volume, so vital signs may change late. Act promptly on significant measured loss even when blood pressure still appears reassuring.",
        "F126 H11_4 2025, Assessment, hypovolemia",
    ),
    (
        "After placental abruption, a patient develops hematuria and oozing from IV sites. Which complication warrants emergency evaluation?",
        "Disseminated intravascular coagulation",
        ["Acute tubular necrosis", "Retained placental tissue", "Uterine artery injury"],
        "Bleeding at several sites after abruption suggests systemic consumption of platelets and clotting factors. Escalate immediately while the team obtains laboratory studies.",
        "F135 H19_3 2025, Nursing Assessment, DIC",
    ),
    (
        "A patient has atonic hemorrhage without IV access. Which route can the team use for prescribed oxytocin?",
        "Intramuscular",
        ["Sublingual", "Rectal", "Subcutaneous"],
        "Oxytocin is a usual first-line uterotonic for atony. When IV access is unavailable, the team can administer it intramuscularly under orders during the hemorrhage response.",
        "F132 H11_4 2025, Medications Used to Treat PPH, oxytocin",
    ),
    (
        "During postpartum hemorrhage, a patient's fingertip refill slows. Which circulatory response explains this change?",
        "Peripheral vasoconstriction",
        ["Peripheral vasodilation", "Increased capillary pressure", "Increased skin blood flow"],
        "Peripheral vessels constrict to redirect blood toward vital organs during hemorrhage. Slower refill can reflect reduced flow to the extremities.",
        "F127 H11_4 2025, Assessment, peripheral perfusion",
    ),
    (
        "A patient continues bleeding with confirmed placental remnants. Which intervention addresses the cause of poor uterine contraction?",
        "Uterine evacuation",
        ["Repair of cervical tears", "Reduction of uterine inversion", "Packing of the vaginal canal"],
        "Placental fragments can prevent the uterus from contracting effectively. The clinician may remove them manually or surgically while the team treats the hemorrhage.",
        "F130 H19_3 2025, Postpartum Hemorrhage, Tissue",
    ),
    (
        "Bleeding persists despite massage and uterotonics. How does an intrauterine tamponade balloon help a patient with refractory atony?",
        "Compresses the uterine walls",
        ["Creates intrauterine suction", "Closes the cervical opening", "Occludes the uterine arteries"],
        "The inflated balloon presses against the uterine walls to control bleeding. Vacuum devices use suction to encourage contraction.",
        "F134 H11_4 2025, Intrauterine Tamponade",
    ),
    (
        "A patient recovering from obstetric DIC remains at risk for thrombosis. Which depletion contributes to this risk?",
        "Natural anticoagulants",
        ["Circulating platelets", "Circulating fibrinogen", "Red blood cells"],
        "Disseminated intravascular coagulation can exhaust proteins that normally limit clotting. Continue thrombosis surveillance during recovery and reassess bleeding risk before preventive treatment.",
        "F138 H19_3 2025, Treatment of DIC, postpartum care",
    ),
]

# F125. Used and dry pad weights in grams. Blood alone adds about one gram per mL.
CHECKS = [(426 - 78, 348)]
