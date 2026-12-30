"""CII LM1 practice. Underwriting."""

Q = [
    # Form 1
    ("One fire cannot normally spread between a factory's compartments. Which figure estimates the most severe damage expected from that event?",
     "Probable maximum loss",
     ["Annual expected loss", "Total declared value", "Full reinstatement cost"],
     "An underwriter may judge that one event is unlikely to damage every compartment. Probable maximum loss estimates a severe single loss while declared values still cover the property as a whole.",
     "F237 HMRC GIM99999, Maximum probable loss"),
    (
        "Written lines total 125% of a full order. With proportional signing and no protected lines, what does a 20% subscription become?",
        "16%",
        ["15%", "20%", "25%"],
        "Signing reduces each written line by the same factor, 100 divided by 125. Applied to 20%, this gives a final share of 16%. Subtracting five percentage points would overstate the reduction.",
        "F244 LMG Glossary, Signing down and MRC Open Market v3 Model signing provisions",
    ),
    ("A subscription agreement adopts the General Underwriters' Agreement for amendments. What further reference does MRC guidance require?",
     "Name and date of the applicable schedule",
     ["Name and date of the client agreement", "Date and number of the premium advice", "Name and date of the placing mandate"],
     "The GUA works with an applicable schedule which classifies changes. The contract must identify the correct schedule in full and give its date so the parties can apply the right agreement process.",
     "F246 MRC Open Market v3 ch 7, Basis of agreement to contract changes"),
    # Form 2
    (
        "A coverholder must consult the insurer on every quotation but may issue certificates once ordered. Which authority level fits?",
        "Prior submit",
        ["Full authority", "Fixed rates without discretion", "Fixed rates with discretion"],
        "Prior submit requires the insurer's involvement before the coverholder quotes. Predetermined rates without discretion allow quotations within set rates without referral on every risk.",
        "F238 LMG Glossary, Prior submit",
    ),
    (
        "An underwriter negotiates initial subscription terms. What authority over later amendments follows from this role alone?",
        "No automatic power to bind followers",
        ["Authority over all non-premium changes", "Power to amend all participating lines", "Authority limited to reductions in cover"],
        "Negotiating the initial terms makes this insurer the contract leader. Separate agreed provisions determine whether it can later approve a change on behalf of other insurers.",
        "F242 MRC Open Market v3 ch 7, Contract Leader",
    ),
    (
        "Five insurers subscribe. Two followers are named for Part Two under the GUA. Whose agreement does a Part Two change need?",
        "The leader and both named insurers",
        ["The leader and either named insurer", "Both named insurers without the leader", "The contract leader acting alone"],
        "Part Two requires the leader plus the parties specified for that class of change. Leader-only agreement belongs to Part One, while Part Three requires all subscribers.",
        "F248 MRC Open Market v3 ch 7, GUA Part Two",
    ),
    # Form 3
    ("A company will write 8% of a suitable risk and has no capital for a larger line. What restricts its share?",
     "Available underwriting capacity",
     ["The insured's chosen excess", "The producer's brokerage rate", "Available claims staffing"],
     "Capacity is the amount the insurer is able and willing to accept, reflecting capital and appetite. An acceptable risk may exceed what one participant can take.",
     "F236 LMG Glossary, Capacity and Line"),
    ("On a full order a 30% line is written to stand. Others total 100%. Under proportional signing, what happens to an unprotected 20% line?",
     "It reduces to 14%",
     ["It reduces to 16%", "It stays at 20%", "It reduces to 10%"],
     "The protected line keeps 30%, leaving 70% for the unprotected lines. Their total is 100%, so a 20% line becomes 14%. The protected line takes no part in the reduction.",
     "F245 MRC Open Market v3, Model signing provisions without disproportionate signing"),
    ("Six insurers subscribe. A change falls in Part Three of the GUA schedule. Whose agreement must the broker obtain?",
     "Every participating firm",
     ["The leader acting alone", "The leader and one follower", "A majority by signed share"],
     "Part Three reserves the decision for all subscribers. The agreement parties for Part Two have a narrower remit, and a leader acting alone can normally agree Part One changes.",
     "F249 MRC Open Market v3 ch 7, GUA Part Three"),
    # Form 4
    (
        "A broker submits survey and loss records. Which decision belongs to the insurer's underwriter?",
        "Accept or decline and set terms",
        ["Choose among rival quotations", "Select markets to approach", "Instruct the broker to buy cover"],
        "The underwriter evaluates the exposure for the insurer and sets the terms on which it is prepared to accept it. The client decides whether to proceed after considering the proposal.",
        "F235 LMG Glossary, Underwriters and Managing agent",
    ),
    (
        "A coverholder has predetermined rates without discretion. How can it offer a discount on an otherwise eligible risk?",
        "Obtain the delegating insurer's agreement",
        ["Record the reduction on the next bordereau", "Secure the placing broker's approval", "Offset the discount against another risk"],
        "The coverholder may quote the agreed rates. A different price needs the insurer's consent because this authority gives the coverholder no independent pricing discretion.",
        "F239 LMG Glossary, Pre-determined rates",
    ),
    (
        "A broker sets up a line slip for engineering risks. Who can bind the followers within the delegation?",
        "The insurer appointed as lead",
        ["The broker setting up the facility", "The largest subscriber by share", "The engineering risk surveyor"],
        "Under a line slip the participating insurers delegate specified underwriting decisions to the lead. Setting up the facility does not give the broker that underwriting power.",
        "F243 LMG Glossary, Line slip lead",
    ),
]

CHECKS = [
    (20 * 100 // 125, 16),
    (20 * (100 - 30) // 100, 14),
]
