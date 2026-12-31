"""CII LM1 practice. Systems and controls."""

Q = [
    # Form 1
    (
        "Which body publishes the single list of UK sanctions designations used since January 2026?",
        "Foreign, Commonwealth and Development Office",
        ["Office of Financial Sanctions Implementation", "Financial Conduct Authority", "Department for Business and Trade"],
        "The FCDO publishes the UK Sanctions List. OFSI implements financial sanctions, but its former consolidated list closed on 28 January 2026.",
        "F188 FCDO UK Sanctions List and OFSI General guidance, Introduction",
    ),
    (
        "An agent bribes a buyer to win business for a UK broker. Which statutory defence can the organisation prove?",
        "It had adequate procedures against bribery",
        ["Its directors had no prior knowledge", "Its agent worked on commission", "It gained no profit on the contract"],
        "The organisation must show that it had adequate procedures designed to prevent bribery by people acting for it. Lack of knowledge at board level alone is insufficient.",
        "F194 Bribery Act 2010 s 7, Ministry of Justice guidance",
    ),
    # Form 2
    (
        "A designated person owns 30% of an unlisted firm. Which additional right meets the UK sanctions control test by itself?",
        "Appointing a majority of directors",
        ["Appointing a minority of directors", "Inspecting the statutory accounts", "Attending all board meetings as an observer"],
        "A right to appoint or remove most directors can establish control independently of share ownership. Asset freeze restrictions can therefore extend to an entity absent from the list.",
        "F190 OFSI General guidance, Asset freezes and Ownership and control",
    ),
    (
        "A UK insurer falls outside the Solvency II regime. Which prudential treatment normally applies?",
        "Separate rules for Non-Directive Firms",
        ["Capital rules for insurance brokers", "Reporting under the appointed representative regime", "Full Solvency II rules with a reporting waiver"],
        "Non-Directive Firms remain subject to an alternative set of prudential requirements covering capital, governance and reporting. A reporting waiver alone would leave the insurer within the main regime.",
        "F197 PRA New Insurer Start-up Unit, Solvency II scope",
    ),
    # Form 3
    ("Which UK export may need a military goods licence despite the absence of physical shipments?",
     "Emailing targeting radar designs abroad",
     ["Sending aircraft sales brochures abroad", "Emailing a maintenance invoice abroad", "Sending hangar insurance certificates abroad"],
     "UK controls include electronic transfers of controlled military technology to another country. Physical shipment is only one way of exporting controlled material.",
     "F192 Export Control Order 2008 art 3, GOV.UK Guide to licensing"),
    (
        "Which feature can make an external consultant an associated person for the Bribery Act prevention offence?",
        "Performing services for the broker",
        ["Owning shares in the broker", "Belonging to the same trade body", "Using the same external auditor"],
        "The relevant question is what the consultant does for the organisation in the circumstances. Formal employment is one possible connection, and an outside agent can also qualify.",
        "F195 Bribery Act 2010 s 8",
    ),
    # Form 4
    (
        "What does the EU Council seek to achieve through restrictive measures against selected targets?",
        "A change in policy or conduct",
        ["Payment of judicial fines", "Transfer of seized property to victims", "Recovery of private debts"],
        "The Council uses sanctions to influence behaviour in support of its foreign and security policy. Restrictive measures serve a different purpose from assessing damages in a civil claim.",
        "F187 Sanctions and Anti-Money Laundering Act 2018 s 1, UK sanctions and EU Council Why sanctions",
    ),
    ("A US insurer screens customers when issuing cover. What later events does OFAC suggest considering for further checks?",
     "Policy amendments and claim payments",
     ["Rate changes and reserve adjustments", "Premium forecasts and claim audits", "Staff transfers and payroll payments"],
     "A new beneficiary or a change to a sanctions list can alter the risk during the term. OFAC suggests a risk-based approach that considers renewal, amendments and claims.",
     "F193 US Treasury OFAC, Insurance FAQ 65 and Basics FAQ 1"),
]
