"""CII LM1 practice. Classes of business."""

Q = [
    # Form 1
    (
        "A shipowner seeks mutual cover for crew injury liabilities and pollution claims. Which market specialises in this?",
        "Protection and indemnity clubs",
        ["Hull and machinery syndicates", "Marine cargo facilities", "Freight interest pools"],
        "P&I clubs pool shipowners' liabilities, including claims for injury and pollution. Hull and machinery insurance principally protects the vessel itself.",
        "F075 LMG Glossary, P&I clubs",
    ),
    (
        "Fire closes a bakery. Which insurance can cover lost gross profit and extra rent for temporary premises?",
        "Business interruption insurance",
        ["Commercial buildings insurance", "Contractors' all risks cover", "Trade credit insurance"],
        "Following insured damage, business interruption cover can meet a shortfall in gross profit and reasonable additional costs of trading. Buildings cover addresses the physical damage.",
        "F081 ABI Business interruption insurance, What it covers",
    ),
    (
        "Shareholders sue two board members personally over alleged mismanagement. Which policy is designed for this exposure?",
        "Directors' and officers' liability",
        ["Employers' liability insurance", "Professional indemnity cover", "Corporate legal expenses"],
        "D&O insurance addresses claims against individuals for alleged wrongful acts in their management roles. Professional indemnity normally concerns services supplied to clients.",
        "F084 ABI Directors and officers insurance, What it covers",
    ),
    (
        "How does UK air carrier insurance law classify an on-duty cabin attendant for passenger and third-party liability?",
        "Outside both defined groups",
        ["As a passenger during boarding", "As a third party during service", "Within both groups in flight"],
        "The definitions exclude on-duty flight and cabin crew from each group. Travelling with the carrier's consent alone does not give a working crew member passenger status.",
        "F090 UK Regulation 785/2004 arts 3(d), 3(g)-(h) and 4",
    ),
    # Form 2
    ("A buyer prepays £12,000 freight. A quarter is refundable if the ship sinks. What freight interest can the buyer insure?",
     "£9,000",
     ["£3,000", "£12,000", "£15,000"],
     "Only the non-refundable part of the advance is at risk. The buyer gets £3,000 back after a sinking, leaving £9,000 exposed.",
     "F076 Marine Insurance Act 1906 ss 3 and 12"),
    (
        "A wholesaler fears default on invoices owed by one retailer. Which cover normally sets a limit for that buyer?",
        "Trade credit insurance",
        ["Commercial crime cover", "Political violence insurance", "Goods in transit cover"],
        "Trade credit insurance protects against non-payment subject to agreed limits on individual customers. Transit cover protects goods while moving, without insuring the debt itself.",
        "F082 ABI Trade credit insurance, What it covers",
    ),
    ("Hackers corrupt a retailer's order records and expose customer details. Which expense represents first-party damage to a digital asset?",
     "Restoring the sales database",
     ["Settling a privacy claim", "Paying a customer damages", "Hiring a crisis publicist"],
     "Restoring the retailer's data repairs damage to its own asset. Public relations assistance manages the incident. Compensation to customers concerns liability to others.",
     "F086 ABI Cyber insurance, first and third party losses"),
    (
        "When does the statutory flight period begin for a passenger's checked suitcase under UK airline liability insurance?",
        "When handed to the carrier",
        ["When the passenger boards", "When loaded into the hold", "When taxiing power is applied"],
        "Checked baggage enters the defined period at handover and stays within it until delivery to the entitled recipient. Boarding is relevant to passengers and unchecked bags.",
        "F091 UK Regulation 785/2004 arts 3(d) and 4",
    ),
    # Form 3
    (
        "A master reasonably sacrifices cargo in an emergency to save ship and remaining goods. What is the sacrifice?",
        "A general average act",
        ["A particular average loss", "A constructive total loss", "A salvage service charge"],
        "General average involves an extraordinary voluntary sacrifice or expense for the common safety of property in peril. Accidental damage confined to one interest would lack that deliberate common purpose.",
        "F077 Marine Insurance Act 1906 ss 64 and 66",
    ),
    (
        "An importer uses a floating marine policy. How are successive shipments normally declared under the statutory default?",
        "In dispatch or shipment order",
        ["In descending order of value", "In order of arrival at port", "In ascending order of distance"],
        "The floating policy allows shipment details to follow the initial agreement. Unless varied, declarations follow dispatch or shipment order, which can differ from the order of arrival.",
        "F079 Marine Insurance Act 1906 s 29(1)-(3)",
    ),
    (
        "An architect gives free but negligent design advice to a client. Which policy would normally address resulting financial loss?",
        "Professional indemnity insurance",
        ["Public liability insurance", "Directors' liability insurance", "Contract works cover"],
        "The alleged loss arises from professional advice. Charging no fee does not by itself prevent a professional indemnity claim. Contract works cover focuses on physical damage.",
        "F083 ABI Professional indemnity insurance, What it covers",
    ),
    (
        "What sets the minimum UK third-party insurance band for a commercial airliner?",
        "Certified maximum take-off mass",
        ["Passenger seating capacity", "Actual mass on departure", "Maximum permitted payload"],
        "The liability band uses the aircraft's certified maximum take-off mass. Actual loading varies by flight and does not reset the statutory band.",
        "F092 UK Regulation 785/2004 arts 3(f) and 7, CAA Insurance",
    ),
    # Form 4
    ("A trawler's permanently installed engine suffers collision damage. Which insurance class covers the owner's interest in that engine?",
     "Ships",
     ["Goods in transit", "Liability of ships", "Miscellaneous financial loss"],
     "The vessel class includes its own machinery and equipment. A claim against the owner for damage to another ship would raise a separate liability issue.",
     "F080 Regulated Activities Order Sch 1 Part I classes 6, 7 and 12, VATINS3300"),
    (
        "A faulty kettle burns its purchaser at home. Which manufacturer's cover responds to the resulting compensation claim?",
        "Product liability insurance",
        ["Public liability for premises", "Product recall expenses", "Machinery breakdown cover"],
        "The buyer alleges injury from a product the business supplied. Recall expenses concern retrieving affected goods, while premises cover concerns a different source of liability.",
        "F085 ABI Product liability insurance, What it covers",
    ),
    (
        "Which valuation basis does the ABI recommend for a retailer's stock under commercial property insurance?",
        "Cost of purchasing the goods",
        ["Expected retail selling price", "Sale price less trading expenses", "Market value of the business"],
        "The ABI recommends cost price for stock. The anticipated selling price includes a margin the retailer has yet to earn.",
        "F087 ABI Commercial property insurance, Contents",
    ),
    (
        "For airline passengers, when does the UK liability insurance definition of flight begin?",
        "As they board the aircraft",
        ["When the doors close", "When the aircraft starts taxiing", "At take-off"],
        "For passengers the defined flight period includes boarding and disembarkation. A test based on power applied for taxiing relates to third-party liability.",
        "F093 UK Regulation 785/2004 arts 3(d) and 4",
    ),
]

CHECKS = [
    (12000 - 5000, 7000),
]
