Q = [
    ("A car carrier uses both decks going out and only the lower deck coming back. When may it reach 4.6 m?",
     "Outbound only", ["Return trip only", "Both trips", "Neither trip"],
     "The Queensland handbook allows 4.6 metres while the upper deck carries vehicles. The lower deck is the only one loaded on the return trip, so that allowance ends.",
     "F040 Keys p107 Maximum vehicle dimensions, Height"),
    ("A loaded truck weighs 9 t (GVM 12 t). Its loaded trailer weighs 7 t (GVM 9 t). Which mass counts against a bridge's gross limit?",
     "16 tonnes", ["18 tonnes", "19 tonnes", "21 tonnes"],
     "Add the actual loaded weights of the truck and trailer, 9 plus 7 tonnes. Adding their GVM ratings gives 21 tonnes, the wrong figure for this sign.",
     "F045 Road Rules s103(1),(3) Load limit signs"),

    ("Under Queensland's handbook limits, how long can a rigid truck be without special approval?",
     "12.5 metres", ["11.5 metres", "13.5 metres", "14.5 metres"],
     "The handbook lists 12.5 metres as the normal maximum length of a rigid truck. A longer vehicle may need special approval.",
     "F041 Keys p107 Maximum vehicle dimensions, Length"),
    ("Which fittings does the Queensland handbook recommend for securing freight containers to a truck?",
     "Twist locks", ["Chain binders", "Turnbuckles", "Ratchet straps"],
     "The handbook recommends twist locks as the safest way to secure freight containers.",
     "F047 Keys p109 Loading your vehicle"),

    ('A truck towing a trailer meets a "NO TRUCKS 12 m" sign on a through route. Which length counts?',
     "Whole rig from end to end", ["Longest vehicle alone", "Both load platforms together", "Span between outer axles"],
     "A length on the sign applies to the complete combination. Each vehicle might be shorter than 12 metres while the combination exceeds the limit.",
     "F042 Road Rules s104(2),(4)-(6) No trucks signs"),
    ("Which document must accompany a freight container on the road?",
     "Container weight declaration", ["Container packing certificate", "Container interchange receipt", "Container inspection report"],
     "The Queensland handbook requires a container weight declaration. A report about the condition of the container serves a different purpose.",
     "F048 Keys p109 Loading your vehicle"),

    ("What standard height limit does the Queensland handbook give for an ordinary rigid box truck?",
     "4.3 metres", ["4.1 metres", "4.4 metres", "4.6 metres"],
     "The normal height limit is 4.3 metres. The higher allowance for vehicles built to carry cattle does not apply to an ordinary box truck.",
     "F037 Keys p107 Maximum vehicle dimensions, Height"),
    ("Where does the Queensland handbook recommend placing most of a trailer's load?",
     "Over the axles", ["Near the coupling", "Over the rear overhang", "Near the front wall"],
     "Spread the bulk of the load over the trailer's axles. Concentrating it near the coupling puts the weight too far forward.",
     "F049 Keys p156 Towing a trailer or caravan, Before you start"),
]

CHECKS = [(9 + 7, 16), (12 + 9, 21)]
