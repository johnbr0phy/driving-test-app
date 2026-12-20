Q = [
    ("A new hire qualifies for MPF-exempted ORSO after probation. When must the employer offer the scheme choice?",
     "Within 10 days of eligibility",
     ["Within 30 days of eligibility", "Within 10 days of starting work", "Within 30 days of starting work"],
     "The employer has 10 days after the new employee becomes eligible to offer a choice between ORSO and MPF. Eligibility here begins after probation.",
     "F145 MPFA ORSO, Offering an option to new eligible employees, first sentence"),

    ("Ho joined an MPF-exempted ORSO registered scheme on 1 December 2000. Which MPF requirements apply to his benefits?",
     "Neither preservation nor withdrawal",
     ["Preservation and withdrawal", "Preservation requirements alone", "Withdrawal requirements alone"],
     "The existing-member exemption includes employees who joined on 1 December 2000. It covers MPF requirements for preservation, transfer and withdrawal.",
     "F146 MPFA ORSO, Minimum MPF benefits, existing members"),

    ("Offered MPF or MPF-exempted ORSO, Ling chose ORSO orally. After 35 days of eligibility without writing, what applies?",
     "MPF applies by default",
     ["Her oral choice stands", "ORSO applies by default", "Her election remains open"],
     "Ling had to give her employer a written choice within 30 days after becoming eligible. An oral response leaves her deemed to have chosen MPF once that period expires.",
     "F147 MPFA ORSO, Offering an option to new eligible employees, first two sentences"),

    ("A 2020 entrant leaves MPF-exempted ORSO without another job or withdrawal grounds. Who can nominate an accepting MPF scheme for the minimum benefits?",
     "Departing employee",
     ["Former employer", "Outgoing trustee", "Scheme administrator"],
     "For someone who joined after 1 December 2000, minimum MPF benefits must transfer on leaving employment. Without a new employer's participating scheme, the member can nominate an MPF scheme that accepts the transfer.",
     "F148 MPFA ORSO, Minimum MPF benefits, new members and transfer destinations"),

    ("A newly eligible recruit choosing between MPF and MPF-exempted ORSO reads only English. Which scheme information is required?",
     "Bilingual details for both schemes",
     ["English alone for both schemes", "Bilingual MPF and English ORSO", "English MPF and bilingual ORSO"],
     "The employer must supply sufficient details of each scheme in Chinese and English to help a newly eligible employee choose. The recruit's language preference does not remove the bilingual requirement.",
     "F149 MPFA ORSO, Offering an option to new eligible employees, information requirement"),

    ("An MPF-exempted ORSO member joined in 2021 and leaves after five post-MPF service years. Final average monthly relevant income is $35,000. Accrued employee benefits are $95,000 and vested employer benefits are $110,000. What are the minimum MPF benefits?",
     "$180,000",
     ["$205,000", "$210,000", "$150,000"],
     "The two benefit amounts total $205,000. The monthly income cap gives $30,000 x 5 x 1.2 = $180,000 under the service formula. The lower amount determines the minimum MPF benefits.",
     "F150 MPFA ORSO, Minimum MPF benefits, new members and Calculation Method"),

    ("An employer cuts future rights under its MPF-exempted ORSO registered scheme. What option must members receive?",
     "Join an MPF scheme",
     ["Keep existing rights", "Suspend contributions", "Join a new ORSO scheme"],
     "The decision to reduce future rights requires the employer to let members opt for MPF instead. Offering a different ORSO scheme would leave that choice outstanding.",
     "F151 MPFA ORSO, Offering an option upon reduction of future benefits"),

    ("An employer can retire an individual trustee of its MPF-exempted ORSO scheme. Whose written approval is required and when?",
     "MPFA before retirement",
     ["MPFA after retirement", "Members before retirement", "Members after retirement"],
     "The employer holds the retirement power and must obtain written approval from MPFA before exercising it. Later approval or consent from members cannot satisfy that condition.",
     "F152 MPFA ORSO, Appointment of trustees, individual trustees"),
]

CHECKS = [(95000+110000,205000), (30000*5*1.2,180000)]
