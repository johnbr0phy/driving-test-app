"""Fact sheet for nvcam (Nevada Community Manager), 2026-12-22. Sources: sources.md."""
FACTS = [
    # TRM
    ("F001", "TRM", "definition", "In a Nevada planned community, the common elements are the real estate, other than a unit, that the association owns or leases.", "NRS 116.017"),
    ("F002", "TRM", "number", "Nevada's rules on running an association apply, with few exceptions, to a residential planned community of more than 6 units.", "NRS 116.1203"),
    ("F003", "TRM", "number", "A provisional community manager in Nevada works under a supervising community manager for at least 2 years.", "NAC 116A.155"),
    ("F004", "TRM", "number", "A supervising community manager in Nevada may supervise no more than five provisional community managers.", "NAC 116A.165"),
    ("F005", "TRM", "number", "Renewing a Nevada community manager certificate takes at least 18 hours of continuing education in the 2 years before it expires.", "NAC 116A.140"),
    ("F006", "TRM", "condition", "A receiver in charge of property under the receivership may manage a Nevada association without a community manager certificate.", "NRS 116A.400"),
    ("F007", "TRM", "condition", "A temporary community manager certificate in Nevada is tied to the association that offered the job and cannot be moved to another association.", "NAC 116A.137"),
    ("F008", "TRM", "rule", "In a Nevada planned community, a unit's allocated interests are its share of common expenses and its votes, with no undivided interest in the common elements.", "NRS 116.009"),
    ("F009", "TRM", "condition", "In a Nevada condominium or planned community, each unit belongs to the declarant until it is conveyed to someone else.", "NRS 116.095"),
    ("F010", "TRM", "condition", "A Nevada limited-purpose association, such as one that only maintains landscaping, may not enforce restrictions on how owners use their units, unless it was created for a rural agricultural residential community.", "NRS 116.1201"),
    ("F012", "TRM", "condition", "When eminent domain leaves a remnant of a Nevada unit that cannot practically or lawfully be used, the remnant becomes a common element.", "NRS 116.1107"),
    ("F014", "TRM", "number", "Nevada asks a provisional community manager for 3,120 hours of active experience.", "NAC 116A.155"),
    # DOC
    ("F016", "DOC", "rule", "A Nevada common-interest community is created by recording a declaration, executed in the same way as a deed, in each county where the community is located.", "Division CIC Educational Manual, section II"),
    ("F017", "DOC", "condition", "Plats are part of the declaration in every kind of Nevada common-interest community except a cooperative.", "Division CIC Educational Manual, page 3"),
    ("F019", "DOC", "rule", "When a Nevada association's declaration and bylaws conflict, the declaration controls unless it is itself inconsistent with NRS chapter 116.", "NRS 116.2103"),
    ("F020", "DOC", "rule", "A bylaw or declaration provision that violates NRS chapter 116 is treated as conforming to the chapter by operation of law, with no amendment required.", "NRS 116.1206"),
    ("F021", "DOC", "number", "Unless the declaration specifies a different percentage, amending a Nevada declaration by owner vote takes at least a majority of all the votes in the association.", "NRS 116.2117"),
    ("F022", "DOC", "number", "A lawsuit challenging the validity of an amendment to a Nevada declaration must be brought within 1 year after the amendment is recorded.", "NRS 116.2117"),
    ("F023", "DOC", "condition", "An amendment to a Nevada declaration takes effect when it is recorded, not when the owners approve it.", "NRS 116.2117"),
    ("F024", "DOC", "rule", "Unless NRS chapter 116 allows otherwise, changing a unit's allocated interests takes at least the unanimous consent of the owners affected plus the consent of a majority of the owners of the remaining units.", "NRS 116.2117"),
    ("F025", "DOC", "condition", "A Nevada declaration amendment that materially restricts the permitted uses of a unit generally cannot be enforced against someone who owned the unit when it was recorded, for as long as that person owns it.", "NRS 116.2117"),
    ("F027", "DOC", "number", "After a change to an association's governing documents, Nevada gives the secretary 30 days to have a copy of the change delivered.", "NRS 116.12065"),
    ("F028", "DOC", "condition", "A Nevada association rule that is not uniformly enforced may not be enforced against any unit's owner.", "NRS 116.31065"),
    ("F029", "DOC", "rule", "The bylaws of a Nevada association must set the number of executive board members.", "NRS 116.3106"),
    ("F030", "DOC", "rule", "The bylaws of a Nevada association must specify which powers the board may delegate to a community manager.", "NRS 116.3106"),
    # GOV
    ("F032", "GOV", "number", "A Nevada association must keep its books, records and other papers, apart from meeting minutes, for at least 10 years.", "NRS 116.31175"),
    ("F033", "GOV", "condition", "A Nevada association must keep the minutes of its executive board meetings until the community is terminated.", "NRS 116.31083"),
    ("F034", "GOV", "number", "A Nevada executive board has 21 days after a written request to give an owner a copy of the association's financial statement, budgets or reserve study.", "NRS 116.31175"),
    ("F035", "GOV", "number", "A Nevada board that misses the deadline for giving an owner a copy of the budget or financial statement pays a penalty of $25 a day.", "NRS 116.31175"),
    ("F036", "GOV", "number", "The place where a Nevada association lets owners review its records may be no more than 60 miles from the community.", "NRS 116.31175"),
    ("F037", "GOV", "number", "A Nevada association may charge an owner no more than $25 an hour to review its books and records.", "NRS 116.31175"),
    ("F038", "GOV", "condition", "A draft reserve study or budget that has not been placed on an agenda for final board approval is not open to inspection by Nevada owners.", "NRS 116.31175"),
    ("F039", "GOV", "condition", "Association employees' personnel records are closed to Nevada owners, except for hours worked and salaries and benefits.", "NRS 116.31175"),
    ("F040", "GOV", "rule", "A Nevada association's general record of violations that led to sanctions must leave out the name and address of the person sanctioned.", "NRS 116.31175"),
    ("F041", "GOV", "number", "For owner access to records, a Nevada association's regular working hours must include at least 4 consecutive hours per week.", "NAC 116.440"),
    ("F042", "GOV", "rule", "In Nevada an appointee who fills an executive board vacancy serves for the unexpired term or until the next regular election, whichever is earlier.", "NRS 116.3103"),
    ("F043", "GOV", "number", "A Nevada board member has 90 days after election or appointment to certify in writing that he or she has read and understands the governing documents and NRS chapter 116.", "NRS 116.31034"),
    ("F044", "GOV", "condition", "Unless the governing documents say otherwise, the officers of a Nevada association need not be units' owners.", "NRS 116.31034"),
    ("F045", "GOV", "role", "In a Nevada association the executive board, not the owners, elects the officers.", "NRS 116.31034"),
    ("F046", "GOV", "rule", "A Nevada management agreement may continue month to month after its term ends, but it may not renew automatically.", "NAC 116A.325"),
    ("F047", "GOV", "number", "A Nevada association may end its management agreement without penalty on 30 days' notice after the community manager violates NRS chapter 116.", "NAC 116A.325"),
    ("F048", "GOV", "number", "A Nevada management agreement must require the manager or the manager's employer to carry professional liability insurance or a surety bond of at least $1,000,000.", "NAC 116A.325"),
    ("F049", "GOV", "number", "A Nevada community manager must show each board member evidence of the required insurance within 10 days after the management agreement takes effect.", "NAC 116A.325"),
    ("F050", "GOV", "number", "When a new member joins a Nevada executive board, the community manager has 30 days to give that member a copy of the management agreement.", "NAC 116A.325"),
    ("F051", "GOV", "rule", "Unless an owner has opted out, a Nevada association delivers the notices NRS chapter 116 requires to the electronic mail address the owner designates.", "NRS 116.31068"),
    ("F052", "GOV", "number", "A Nevada association must run a secure website or electronic portal for its owners once the community has 150 or more units.", "NRS 116.31069"),
    ("F053", "GOV", "condition", "Nevada's email-first notice rule does not apply to notices given in the lien and foreclosure process.", "NRS 116.31068"),
    # MTG
    ("F054", "MTG", "sequence", "When Nevada owners have not met for 1 year, their meeting must be held on the following March 1.", "NRS 116.3108"),
    ("F055", "MTG", "number", "In Nevada, owners holding at least 10 percent of the votes, or a lower share set in the bylaws, can require a special owners' meeting.", "NRS 116.3108"),
    ("F056", "MTG", "number", "A special meeting that Nevada owners petition for must be held 15 to 60 days after the petition is received.", "NRS 116.3108"),
    ("F057", "MTG", "number", "Notice of a Nevada owners' meeting must go out no less than 15 and no more than 60 days in advance.", "NRS 116.3108"),
    ("F058", "MTG", "number", "A Nevada association must give owners at least 21 calendar days' written notice of a meeting that will consider an assessment for a capital improvement.", "NRS 116.3115"),
    ("F059", "MTG", "number", "Unless the governing documents provide otherwise, a quorum at a Nevada owners' meeting is persons entitled to cast 20 percent of the votes in the association.", "NRS 116.3109"),
    ("F060", "MTG", "number", "When a Nevada owners' meeting misses a quorum set above 20 percent by the governing documents, those present may adjourn it to a time 48 hours to 30 days later.", "NRS 116.3109"),
    ("F061", "MTG", "condition", "Under Nevada law a proxy may not be used to vote in the election or removal of an executive board member of an ordinary association.", "NRS 116.311"),
    ("F062", "MTG", "condition", "A Nevada proxy ends as soon as the meeting it was given for, including any recessed session, is over.", "NRS 116.311"),
    ("F063", "MTG", "role", "A Nevada owner may give a proxy to an immediate family member, a tenant living in the community or another owner living there or an authorized delegate, and to nobody else.", "NRS 116.311"),
    ("F064", "MTG", "number", "A Nevada owner must ask for an absentee ballot at least 3 days before the scheduled owners' meeting.", "NRS 116.311"),
    ("F065", "MTG", "number", "A Nevada executive board must meet at least once a quarter and not less than once every 100 days.", "NRS 116.31083"),
    ("F066", "MTG", "number", "At least twice a year a Nevada executive board must meet outside standard business hours.", "NRS 116.31083"),
    ("F067", "MTG", "number", "Notice of an ordinary Nevada board meeting that is not an emergency is due at least 10 days before it, unless the bylaws require longer.", "NRS 116.31083"),
    ("F068", "MTG", "sequence", "A Nevada board meeting must have owner comment periods at both the beginning and the end, and the opening one is limited to items on the agenda.", "NRS 116.31083"),
    ("F069", "MTG", "number", "The minutes of a Nevada board meeting, and a summary of them, must be made available to owners no more than 30 days after the meeting.", "NRS 116.31083"),
    ("F070", "MTG", "condition", "A Nevada association must audio record its board meetings, but an executive session must not be audio recorded.", "NRS 116.31083"),
    ("F071", "MTG", "condition", "A Nevada board may not go into executive session to enter into, renew, modify or terminate a contract.", "NRS 116.31085"),
    ("F072", "MTG", "condition", "A Nevada violation hearing is held in executive session unless the person who may be sanctioned asks in writing for an open hearing.", "NRS 116.31085"),
    ("F073", "MTG", "rule", "A Nevada board may discuss a community manager's alleged misconduct or professional competence in executive session.", "NRS 116.31085"),
    ("F074", "MTG", "condition", "No quorum is needed to elect a member of a Nevada executive board.", "NRS 116.31034"),
    ("F075", "MTG", "number", "Apart from members the declarant appoints, a Nevada board member's term may not be longer than 3 years.", "NRS 116.31034"),
    ("F076", "MTG", "number", "Nevada owners must be told of their eligibility to serve on the board at least 30 days before the election ballot is prepared.", "NRS 116.31034"),
    ("F077", "MTG", "number", "Nevada owners must have at least 15 days to return a secret ballot in a board election.", "NRS 116.31034"),
    ("F078", "MTG", "condition", "If a Nevada board so decides before nominations and the nominees do not outnumber the open seats, no ballots are sent and the nominees are deemed elected at the owners' meeting.", "NRS 116.31034"),
    ("F079", "MTG", "number", "Removing an elected Nevada board member takes votes from at least 35 percent of all voting members as well as a majority of the votes cast.", "NRS 116.31036"),
    ("F080", "MTG", "rule", "A candidate for a Nevada board may have the association send every unit a one-page statement at the association's expense.", "NRS 116.31034"),
    # LAW
    ("F081", "LAW", "number", "Housing for persons 55 or older keeps its federal familial status exemption only if at least 80 percent of the occupied units have at least one occupant 55 or older.", "24 CFR 100.305(e)(2)"),
    ("F082", "LAW", "number", "A 55-or-older community under the federal Fair Housing Act must update its occupancy survey at least once every two years.", "24 CFR 100.307(c)"),
    ("F083", "LAW", "role", "Under federal fair housing rules, the person with the disability pays for a reasonable modification of the existing premises.", "24 CFR 100.203(a)"),
    ("F084", "LAW", "rule", "Under federal fair housing rules, a landlord may not charge a tenant with a disability a higher standard security deposit for a modification.", "24 CFR 100.203(a)"),
    ("F085", "LAW", "condition", "Nevada's fair housing law protects sexual orientation and gender identity or expression by name, along with race, disability and familial status.", "NRS 118.100"),
    ("F086", "LAW", "condition", "The 62-or-older exemption in the federal Fair Housing Act requires housing solely occupied by persons 62 or older, not a percentage of the units.", "42 U.S.C. 3607(b)(2)(B)"),
    ("F087", "LAW", "rule", "Under the ADA rules, staff may ask whether a dog is required because of a disability and what task it is trained to perform, but may not ask for proof of training.", "28 CFR 36.302(c)(6)"),
    ("F088", "LAW", "definition", "Under the ADA rules a service animal is a dog individually trained to do work or perform tasks for a person with a disability.", "28 CFR 36.104"),
    ("F090", "LAW", "condition", "A business covered by the ADA rules may not charge a pet fee for a service animal, but may charge the owner for damage the animal causes if it normally charges people for damage.", "28 CFR 36.302(c)(8)"),
    ("F091", "LAW", "number", "Under federal Regulation F a debt collector should not contact a consumer before 8 a.m. or after 9 p.m. local time at the consumer's location.", "12 CFR 1006.6(b)(1)(i)"),
    ("F092", "LAW", "number", "Federal Regulation F presumes a debt collector is harassing a person when it calls about one debt more than seven times within seven consecutive days.", "12 CFR 1006.14(b)(2)"),
    ("F093", "LAW", "number", "A debt collector covered by the FDCPA must send the written notice of the debt within five days after its first communication, unless that communication already gave the information or the debt is paid.", "15 U.S.C. 1692g(a)"),
    ("F094", "LAW", "number", "Under the FDCPA a consumer has thirty days after receiving the debt collector's notice to dispute the debt before the collector may assume it is valid.", "15 U.S.C. 1692g(a)(3)"),
    ("F095", "LAW", "condition", "An association's own employee who collects assessments in the association's name is not a debt collector under the FDCPA.", "15 U.S.C. 1692a(6)(A)"),
    ("F096", "LAW", "condition", "Under the FDCPA a person who took over an account before it was in default is not a debt collector for that debt.", "15 U.S.C. 1692a(6)(F)(iii)"),
    ("F097", "LAW", "number", "Outside Alaska, the FCC antenna rule protects a satellite dish that is one meter or less in diameter.", "47 CFR 1.4000(a)(1)(i)"),
    ("F098", "LAW", "condition", "The FCC antenna rule covers property within the antenna user's exclusive use or control in which the user has an ownership or leasehold interest, not shared common elements.", "47 CFR 1.4000(a)(1)"),
    ("F099", "LAW", "condition", "An association may enforce an antenna restriction that would otherwise be barred by the FCC rule when it serves a clearly defined, legitimate safety objective stated in a document readily available to antenna users, applies without discrimination and is no more burdensome than necessary.", "47 CFR 1.4000(b)"),
    ("F100", "LAW", "role", "In a dispute under the FCC antenna rule, the party that wants to keep the restriction must prove that it complies.", "47 CFR 1.4000(g)"),
    ("F101", "LAW", "number", "A buyer of a resold Nevada unit may cancel the purchase until midnight of the fifth calendar day after receiving the resale package.", "NRS 116.4109"),
    ("F102", "LAW", "number", "A Nevada association has 10 calendar days after a written request to supply its documents and certificate for a resale package.", "NRS 116.4109"),
    ("F103", "LAW", "condition", "When a Nevada association misses its deadline for the resale documents and certificate, the buyer is not liable for the seller's delinquent assessment.", "NRS 116.4109"),
    ("F104", "LAW", "number", "A Nevada resale package stays effective for 90 calendar days.", "NRS 116.4109"),
    ("F105", "LAW", "number", "A Nevada association's statement of demand must stay effective for at least 15 business days after it is delivered.", "NRS 116.4109"),
    ("F106", "LAW", "role", "The selling owner, not the buyer, bears the expense of the Nevada resale package.", "NRS 116.4109"),
    ("F107", "LAW", "number", "Nevada owners may show political signs up to 24 by 36 inches on property they have a right to occupy and use exclusively.", "NRS 116.325"),
    ("F108", "LAW", "number", "A Nevada owner may show any number of political signs, but only one for each candidate, party or ballot question.", "NRS 116.325"),
    ("F109", "LAW", "condition", "When a Nevada unit is rented, the owner may show a political sign there only with the tenant's written consent.", "NRS 116.325"),
    ("F112", "LAW", "condition", "A Nevada association that is not gated may not regulate a street whose right-of-way a local government has accepted for public use, apart from limits on parking or storing vehicles such as recreational vehicles and trailers.", "NRS 116.350"),
    ("F113", "LAW", "number", "A Nevada landlord may not hold a security deposit worth more than 3 months' periodic rent.", "NRS 118A.242"),
    ("F114", "LAW", "number", "A Nevada landlord has 30 days after the tenancy ends to return the rest of the deposit with an itemized written accounting.", "NRS 118A.242"),
    ("F115", "LAW", "role", "Under Nevada law a tenant with a disability who pays for a reasonable modification may be required to restore the dwelling at the end of the occupancy.", "NRS 118.101"),
    # REG
    ("F116", "REG", "sequence", "A person must mail the alleged violator written notice of the violation by certified mail before filing an affidavit with the Nevada Real Estate Division.", "NRS 116.760"),
    ("F117", "REG", "number", "A complaint affidavit must reach the Nevada Real Estate Division within 1 year after the person discovers, or should have discovered, the violation.", "NRS 116.760"),
    ("F118", "REG", "sequence", "A valid violation affidavit filed with the Nevada Real Estate Division goes first to the Ombudsman, and the Division investigates only if the parties cannot resolve it there.", "NRS 116.765"),
    ("F119", "REG", "role", "Fines for violating NRS chapter 116 are imposed, after notice and a hearing, by the Commission for Common-Interest Communities or its hearing panel.", "NRS 116.785"),
    ("F120", "REG", "number", "The Nevada Commission may fine a person up to $10,000 for knowingly filing a false affidavit with the Division.", "NRS 116.760"),
    ("F121", "REG", "role", "After a hearing finds a violation by a Nevada board, the Commission may require the board to hire a certificated community manager.", "NRS 116.790"),
    ("F122", "REG", "role", "Nevada associations register with the Ombudsman, each time they pay the state fee that NRS 116.31155 requires.", "NRS 116.31158"),
    ("F123", "REG", "number", "A Nevada association must report a change of community manager to the Division within 30 days.", "NAC 116.385"),
    ("F125", "REG", "number", "A Nevada association that does not pay its state fees on time owes a penalty of 10 percent of the fees or $500, whichever is less.", "NRS 116.31155"),
    ("F126", "REG", "sequence", "A Nevada lawsuit over the enforcement of CC&Rs cannot be started until the dispute has gone to mediation or, if the parties agree, to the referee program.", "NRS 38.310"),
    ("F127", "REG", "number", "A person served with a Nevada dispute resolution claim about CC&Rs has 30 days to file a written answer with the Division.", "NRS 38.320"),
    ("F128", "REG", "number", "Unless the parties agree otherwise, Nevada CC&R mediation must be completed within 60 days after the claim is filed.", "NRS 38.330"),
    ("F129", "REG", "number", "Nevada CC&R mediation is limited to 3 hours unless the parties agree to extend it.", "NRS 38.330"),
    ("F130", "REG", "number", "After a decision in the Nevada referee program, a party has 60 days to start a civil action.", "NRS 38.325"),
    ("F131", "REG", "condition", "Arbitration of a Nevada CC&R dispute is nonbinding unless the parties agree in writing to binding arbitration.", "NRS 38.330"),
    # DEV
    ("F135", "DEV", "number", "Within 60 days after half of a Nevada community's units are conveyed to other owners, those owners must elect at least one-third of the board.", "NRS 116.31032"),
    ("F136", "DEV", "number", "In a Nevada community of fewer than 1,000 units, owners elect at least 25 percent of the board within 60 days after 25 percent of the units are conveyed to them.", "NRS 116.31032"),
    ("F137", "DEV", "number", "A Nevada declarant must hand over the association's property within 30 days after the other owners may elect a majority of the board.", "NRS 116.31038"),
    ("F138", "DEV", "role", "At the end of declarant control in Nevada, the declarant pays for the ancillary audit covering the time since the association's last audit.", "NRS 116.31038"),
    ("F139", "DEV", "number", "For 2 years after an owner-elected Nevada board takes office, the association may end an earlier management contract without penalty on 90 days' notice.", "NRS 116.3105"),
    ("F140", "DEV", "condition", "Before a Nevada association makes its first assessment, the declarant pays all the common expenses.", "NRS 116.3115"),
    ("F141", "DEV", "number", "A buyer of a new Nevada unit who has not personally inspected it may cancel until midnight of the fifth calendar day after signing the contract.", "NRS 116.4108"),
    ("F142", "DEV", "condition", "No public offering statement or resale package is required when a Nevada unit is transferred by foreclosure or by a deed in lieu of foreclosure.", "NRS 116.4101"),
    ("F143", "DEV", "rule", "When a Nevada declarant reserves the right to add real estate or units, the declaration must state a time limit for using that right.", "NRS 116.2105"),
    ("F145", "DEV", "role", "When Nevada declarant control ends, the declarant must give the association a reserve study done by a registered reserve study specialist.", "NRS 116.31038"),
    # FIN
    ("F146", "FIN", "number", "A Nevada board must distribute the operating and reserve budgets, or a summary, 30 to 60 days before the fiscal year begins.", "NRS 116.31151"),
    ("F147", "FIN", "number", "The Nevada owners' meeting to consider ratifying a proposed budget is held 14 to 30 days after the budget summaries are mailed.", "NRS 116.31151"),
    ("F148", "FIN", "condition", "A proposed Nevada association budget is ratified even without a quorum, unless a majority of all owners, or a larger vote set in the declaration, rejects it.", "NRS 116.31151"),
    ("F149", "FIN", "sequence", "When Nevada owners reject a proposed budget, the last ratified budget continues until they ratify a new one.", "NRS 116.31151"),
    ("F150", "FIN", "number", "A Nevada association with an annual budget of $150,000 or more must have its financial statement audited by an independent CPA every fiscal year.", "NRS 116.31144"),
    ("F151", "FIN", "number", "A Nevada association with an annual budget of at least $75,000 but less than $150,000 must have its financial statement reviewed by an independent CPA every fiscal year.", "NRS 116.31144"),
    ("F152", "FIN", "number", "A Nevada association with an annual budget of at least $45,000 but less than $75,000 needs a CPA review only in the year before its reserve study.", "NRS 116.31144"),
    ("F153", "FIN", "number", "Fifteen percent of a Nevada association's voting members can force an audit by asking in writing within 180 days before the fiscal year ends.", "NRS 116.31144"),
    ("F155", "FIN", "rule", "Nevada associations must prepare their interim financial statements on the accrual basis of accounting.", "NAC 116.451"),
    ("F156", "FIN", "role", "A Nevada association's interim financial statements go each month to the treasurer, the community manager and every board member.", "NAC 116.451"),
    ("F157", "FIN", "number", "A Nevada board must review the association's year-to-date financial statement and account reconciliations at least once every quarter.", "NRS 116.31083"),
    ("F158", "FIN", "role", "Apart from exceptions such as automatic utility payments, a Nevada operating account withdrawal takes two signatures: a board member or officer, plus another board member or officer or the community manager.", "NRS 116.31153"),
    ("F159", "FIN", "condition", "A Nevada community manager may not intentionally apply an owner's assessment payment to a fine or fee the owner owes.", "NRS 116A.640"),
    ("F160", "FIN", "number", "To file as a homeowners association under Internal Revenue Code section 528, an association must get at least 60 percent of its gross income from member dues, fees or assessments.", "26 U.S.C. 528(c)(1)(B)"),
    ("F161", "FIN", "number", "To file as a homeowners association under Internal Revenue Code section 528, an ordinary homeowners association must spend at least 90 percent of its expenditures on association property.", "26 U.S.C. 528(c)(1)(C)"),
    ("F162", "FIN", "number", "In Nevada an assessment starts to bear interest once it is 60 days past due.", "NRS 116.3115"),
    ("F163", "FIN", "number", "The interest rate on a past-due Nevada assessment is the prime rate at the largest bank in Nevada plus 2 percent.", "NRS 116.3115"),
    ("F164", "FIN", "rule", "Unless a Nevada association's governing documents say otherwise, repair costs of a limited common element are assessed only against the units it is assigned to.", "NRS 116.3115"),
    ("F165", "FIN", "condition", "A Nevada association can assess damage costs against one unit alone when the owner, tenant or guest caused them by willful misconduct or gross negligence.", "NRS 116.3115"),
    ("F166", "FIN", "rule", "Unless the declaration says otherwise, a Nevada association's surplus after expenses and reserves is paid to the owners or credited against their future assessments.", "Division CIC Educational Manual, funds of the association"),
    ("F168", "FIN", "condition", "A Nevada community manager may keep or invest association money only with an institution covered by the FDIC, the credit union share insurance fund, SIPC or an approved private insurer, or in federal government securities.", "NRS 116A.630"),
    ("F169", "FIN", "condition", "In Nevada, recording the declaration perfects the association's assessment lien, so no separate lien claim has to be recorded.", "NRS 116.3116"),
    ("F170", "FIN", "number", "Unless federal mortgage rules require a shorter period, a Nevada association's lien outranks an earlier first mortgage for up to 9 months of assessments.", "NRS 116.3116"),
    ("F171", "FIN", "number", "A Nevada assessment lien is extinguished unless the association records a notice of default or sues to enforce it within 3 years after the assessments come due.", "NRS 116.3116"),
    ("F172", "FIN", "sequence", "A Nevada association records the notice of default at least 30 days after it mails the notice of delinquent assessment.", "NRS 116.31162"),
    ("F173", "FIN", "number", "A Nevada association must wait until an obligation is 60 days past due before mailing the fee schedule and repayment plan that come before collection.", "NRS 116.31162"),
    ("F174", "FIN", "number", "A Nevada owner whose unit is sold in an assessment foreclosure has 60 days after the sale to redeem it.", "NRS 116.31166"),
    ("F176", "FIN", "number", "Unless a court orders otherwise, a Nevada association may not start foreclosing on a servicemember's unit during active duty or for 1 year after it ends.", "NRS 116.311625"),
    ("F177", "FIN", "number", "A Nevada association has 10 business days after a written request to give an owner a statement of the unit's unpaid assessments.", "NRS 116.3116"),
    # RSV
    ("F178", "RSV", "number", "A Nevada association must have a reserve study conducted at least once every 5 years.", "NRS 116.31152"),
    ("F179", "RSV", "number", "The major components listed in a Nevada reserve study are those with a remaining useful life of less than 30 years.", "NRS 116.31152"),
    ("F180", "RSV", "number", "A Nevada community of 20 or fewer units in a county of under 55,000 people may use any person the board finds qualified for its reserve study.", "NRS 116.31152"),
    ("F181", "RSV", "number", "A Nevada reserve study summary goes to the Real Estate Division within 45 days after the board adopts the results.", "NRS 116.31152"),
    ("F183", "RSV", "number", "Between reserve studies, a Nevada board must review the study's results at least once a year to decide whether the reserves are sufficient.", "NRS 116.31152"),
    ("F184", "RSV", "number", "The reserve funding schedule in a Nevada reserve study covers 30 years.", "NAC 116.425"),
    ("F185", "RSV", "rule", "A Nevada reserve budget must say whether the board expects a special assessment will be needed for a major component or for the reserves.", "NRS 116.31151"),
    ("F186", "RSV", "condition", "In Nevada, reserves are adequately funded only if they can maintain the common elements without drawing on operating accounts or special assessments, unforeseen catastrophes aside.", "NAC 116.425"),
    ("F187", "RSV", "rule", "Nevada reserve money may pay to replace a roof or road, but not for daily maintenance.", "NRS 116.3115"),
    ("F188", "RSV", "role", "A Nevada reserve account withdrawal needs the signatures of two board members, or of one board member and one officer who is not on the board.", "NRS 116.31153"),
    ("F189", "RSV", "role", "A Nevada community manager may never sign a withdrawal from a client's reserve account.", "NRS 116A.640"),
    ("F190", "RSV", "condition", "A Nevada board may impose the assessments needed for adequate reserves without the owners' approval, whatever the governing documents say.", "NRS 116.3115"),
    ("F191", "RSV", "condition", "A reserve assessment that a Nevada board imposes without an owner vote must be based on the association's reserve study.", "NRS 116.3115"),
    # FAC
    ("F193", "FAC", "number", "In a Nevada community of fewer than 1,000 units, an association soliciting bids must seek at least three, when reasonably possible, for a project expected to cost 3 percent or more of its annual budget.", "NRS 116.31086"),
    ("F194", "FAC", "number", "In a Nevada community of 1,000 or more units, the three-bid rule applies from 1 percent of the annual budget.", "NRS 116.31086"),
    ("F195", "FAC", "sequence", "Bids for a Nevada association project are opened and read aloud during a board meeting.", "NRS 116.31086"),
    ("F196", "FAC", "condition", "Nevada's association bidding rule covers professional services such as accounting, engineering and legal work, not only repairs.", "NRS 116.31086"),
    ("F197", "FAC", "condition", "A Nevada association's contract with a private vendor may not give the vendor a right of first refusal on extending or renewing it.", "NRS 116.3102"),
    ("F199", "FAC", "condition", "A Nevada management agreement may require disputes to go to binding arbitration.", "NAC 116A.325"),
    ("F200", "FAC", "role", "Unless the governing documents name someone else, a Nevada association maintains and repairs the perimeter security wall.", "NRS 116.31073"),
    ("F203", "FAC", "number", "A Nevada CC&R that cuts a solar system's efficiency by more than 10 percent, with no comparable alternative allowed, is an unreasonable restriction and cannot be enforced.", "NRS 111.239"),
    ("F204", "FAC", "condition", "A Nevada owner must submit plans for any required architectural review before installing drought tolerant landscaping, but the board may not unreasonably refuse it.", "NRS 116.330"),
    # RSK
    ("F206", "RSK", "number", "A Nevada association's property insurance on the common elements must cover at least 80 percent of their actual cash value after deductibles.", "NRS 116.3113"),
    ("F208", "RSK", "number", "A Nevada association must carry directors and officers insurance of at least $1,000,000.", "NRS 116.3113"),
    ("F210", "RSK", "condition", "Where Nevada units share walls or are stacked, the association's property insurance must cover the units but not the improvements owners installed.", "NRS 116.3113"),
    ("F212", "RSK", "rule", "When a Nevada association's required policy and an owner's policy cover the same loss, the association's policy is primary.", "NRS 116.31133"),
    ("F213", "RSK", "number", "Nevada owners can choose not to rebuild damaged common property only by an 80 percent vote that includes every owner of a unit that will not be rebuilt.", "NRS 116.31135"),
    ("F214", "RSK", "rule", "In Nevada, repair costs above the insurance proceeds, deductibles and reserves are a common expense of the association.", "NRS 116.31135"),
    ("F215", "RSK", "number", "An insurer must mail notice 30 days before it cancels or refuses to renew a Nevada association's required policy.", "NRS 116.31133"),
    ("F216", "RSK", "role", "Property insurance proceeds on a Nevada association's policy go to the insurance trustee or the association, not to a mortgage holder.", "NRS 116.31133"),
    ("F217", "RSK", "condition", "A person hurt on a Nevada association's common elements by the association's wrong may sue the association, not the individual owners.", "NRS 116.3111"),
    ("F218", "RSK", "condition", "A Nevada association must cover a board member's defense costs in a suit over board work unless willful or wanton misfeasance or gross negligence is proven.", "NRS 116.31037"),
    ("F219", "RSK", "number", "Outside listed exceptions, a Nevada association may start a civil action only if owners holding at least a majority of the association's votes agree.", "NRS 116.31088"),
    ("F220", "RSK", "sequence", "Before suing a Nevada contractor over a construction defect, an association must send the contractor written notice by certified mail.", "NRS 40.645"),
    ("F221", "RSK", "condition", "A Nevada association may sue over construction defects in the common elements or in property it owns or must maintain, but not over defects inside owners' units.", "NRS 116.3102"),
    ("F223", "RSK", "role", "When a Nevada association sends a construction defect notice, a board member or officer must sign its statement about the defects under penalty of perjury.", "NRS 40.645"),
    # ENF
    ("F224", "ENF", "number", "A Nevada fine for a violation that poses no imminent health or safety threat may not exceed $100 for each violation or $1,000 for each hearing.", "NRS 116.31031"),
    ("F225", "ENF", "number", "A Nevada owner cannot be fined unless given written notice of the governing document provision at least 30 days before the alleged violation.", "NRS 116.31031"),
    ("F226", "ENF", "number", "A fined Nevada violation that is not cured within 14 days becomes a continuing violation, unless the board allows longer.", "NRS 116.31031"),
    ("F227", "ENF", "number", "For a continuing violation, a Nevada board may add a fine up to the original amount for each 7-day period without a new hearing.", "NRS 116.31031"),
    ("F228", "ENF", "rule", "A Nevada association must track fines in a compliance account kept separate from the owner's assessment account.", "NRS 116.310315"),
    ("F229", "ENF", "condition", "Past-due fines in Nevada may not bear interest, unlike past-due assessments.", "NRS 116.31031"),
    ("F230", "ENF", "condition", "A Nevada association may not foreclose over an unpaid fine unless the violation posed an imminent threat to health, safety or welfare or the penalty was for missing a construction schedule.", "NRS 116.31162"),
    ("F231", "ENF", "number", "A Nevada board may let a committee hold violation hearings and impose fines if the governing documents allow it and the committee has at least three members.", "NRS 116.31031"),
    ("F232", "ENF", "condition", "A Nevada board member who owes the association unpaid assessments may not vote on a fine, and any such vote is void.", "NRS 116.31031"),
    ("F233", "ENF", "condition", "At a Nevada violation hearing the person who may be sanctioned may attend the evidence and testimony but not the board's deliberations.", "NRS 116.31085"),
    ("F234", "ENF", "condition", "A Nevada board may impose a fine without a hearing if the person pays it beforehand, waives the hearing in writing or fails to appear after proper notice.", "NRS 116.31031"),
    ("F235", "ENF", "condition", "A Nevada association may charge a construction penalty only if the right to it is in the declaration, in another document recorded before the owner took title, or in a contract with the owner.", "NRS 116.310305"),
    ("F237", "ENF", "condition", "A Nevada association may discuss an owner's missed construction schedule, which could lead to a construction penalty, in executive session.", "NRS 116.31085"),
    ("F240", "ENF", "condition", "A Nevada association may not tow a vehicle from its property solely because the registration has expired.", "NRS 116.3102"),
    ("F242", "ENF", "number", "For Nevada's rules on entering a unit to maintain it, a unit counts as vacant only if, among other signs, assessments have gone unpaid for more than 60 days.", "NRS 116.310312"),
    ("F243", "ENF", "sequence", "Before stepping in to maintain an owner's neglected exterior, a Nevada association must give the owner notice and an opportunity for a hearing.", "NRS 116.310312"),
    # ETH
    ("F245", "ETH", "condition", "When only a relative stands to gain, a Nevada board member must disclose the matter before voting on it.", "Division CIC Educational Manual, personal profit"),
    ("F246", "ETH", "condition", "Apart from a declarant's people, a Nevada board member or officer may not be paid by the association for providing it goods or services.", "NRS 116.31187"),
    ("F247", "ETH", "number", "A gift from one vendor to a Nevada board member may not total more than $100 a year.", "NRS 116.31185"),
    ("F248", "ETH", "number", "A Nevada board member must report gifts worth more than $15 in a statement sent out with the association's annual budgets.", "NAC 116.480"),
    ("F250", "ETH", "condition", "Free tuition for an approved class in Nevada does not count as a gift to a board member or community manager.", "NAC 116.484"),
    ("F253", "ETH", "condition", "A Nevada board candidate is not in good standing when the candidate has unpaid, past-due assessments or construction penalties.", "NRS 116.31034"),
    ("F254", "ETH", "number", "A Nevada association may limit a board candidate's campaign to the 90 days before ballots are due back.", "NRS 116.31034"),
    ("F257", "ETH", "number", "A Nevada community manager must respond in writing to a written allegation of the manager's misconduct within 12 working days.", "NAC 116A.350"),
    ("F259", "ETH", "number", "When a Nevada management agreement ends, the outgoing community manager generally has 30 days to turn over the association's records.", "NAC 116A.325"),
    ("F260", "ETH", "condition", "An outgoing Nevada community manager must turn over the client's records even if the association still owes the manager fees.", "NAC 116A.325"),
    ("F261", "ETH", "condition", "The books and records a Nevada community manager keeps belong to the association, except the manager's own proprietary information and software.", "NAC 116A.325"),
]

TOPICS = {
    "F001": "types of communities",
    "F002": "types of communities",
    "F003": "managers and certificates",
    "F004": "managers and certificates",
    "F005": "managers and certificates",
    "F006": "managers and certificates",
    "F007": "managers and certificates",
    "F008": "types of communities",
    "F009": "units and common elements",
    "F010": "types of communities",
    "F012": "units and common elements",
    "F014": "managers and certificates",
    "F016": "declaration and plat",
    "F017": "declaration and plat",
    "F019": "order of authority, bylaws and rules",
    "F020": "order of authority, bylaws and rules",
    "F021": "amendments",
    "F022": "amendments",
    "F023": "amendments",
    "F024": "amendments",
    "F025": "amendments",
    "F027": "amendments",
    "F028": "order of authority, bylaws and rules",
    "F029": "order of authority, bylaws and rules",
    "F030": "order of authority, bylaws and rules",
    "F032": "records",
    "F033": "records",
    "F034": "records",
    "F035": "records",
    "F036": "records",
    "F037": "records",
    "F038": "records",
    "F039": "records",
    "F040": "records",
    "F041": "records",
    "F042": "roles of owners, officers and board",
    "F043": "roles of owners, officers and board",
    "F044": "roles of owners, officers and board",
    "F045": "roles of owners, officers and board",
    "F046": "management contract",
    "F047": "management contract",
    "F048": "management contract",
    "F049": "management contract",
    "F050": "management contract",
    "F051": "notices to owners",
    "F052": "notices to owners",
    "F053": "notices to owners",
    "F054": "owners' meetings",
    "F055": "owners' meetings",
    "F056": "owners' meetings",
    "F057": "owners' meetings",
    "F058": "owners' meetings",
    "F059": "quorum and voting",
    "F060": "quorum and voting",
    "F061": "quorum and voting",
    "F062": "quorum and voting",
    "F063": "quorum and voting",
    "F064": "quorum and voting",
    "F065": "board meetings",
    "F066": "board meetings",
    "F067": "board meetings",
    "F068": "board meetings",
    "F069": "board meetings",
    "F070": "executive sessions",
    "F071": "executive sessions",
    "F072": "executive sessions",
    "F073": "executive sessions",
    "F074": "board elections",
    "F075": "board elections",
    "F076": "board elections",
    "F077": "board elections",
    "F078": "board elections",
    "F079": "board elections",
    "F080": "board elections",
    "F081": "fair housing",
    "F082": "fair housing",
    "F083": "fair housing",
    "F084": "fair housing",
    "F085": "fair housing",
    "F086": "fair housing",
    "F087": "disability access and assistance animals",
    "F088": "disability access and assistance animals",
    "F090": "disability access and assistance animals",
    "F091": "debt collection rules",
    "F092": "debt collection rules",
    "F093": "debt collection rules",
    "F094": "debt collection rules",
    "F095": "debt collection rules",
    "F096": "debt collection rules",
    "F097": "antennas and satellite dishes",
    "F098": "antennas and satellite dishes",
    "F099": "antennas and satellite dishes",
    "F100": "antennas and satellite dishes",
    "F101": "resale package and statement of demand",
    "F102": "resale package and statement of demand",
    "F103": "resale package and statement of demand",
    "F104": "resale package and statement of demand",
    "F105": "resale package and statement of demand",
    "F106": "resale package and statement of demand",
    "F107": "owners' use rights",
    "F108": "owners' use rights",
    "F109": "owners' use rights",
    "F112": "owners' use rights",
    "F113": "landlord and tenant",
    "F114": "landlord and tenant",
    "F115": "landlord and tenant",
    "F116": "complaints and discipline",
    "F117": "complaints and discipline",
    "F118": "complaints and discipline",
    "F119": "complaints and discipline",
    "F120": "complaints and discipline",
    "F121": "State agencies and reporting",
    "F122": "State agencies and reporting",
    "F123": "State agencies and reporting",
    "F125": "State agencies and reporting",
    "F126": "mediation and referee program",
    "F127": "mediation and referee program",
    "F128": "mediation and referee program",
    "F129": "mediation and referee program",
    "F130": "mediation and referee program",
    "F131": "mediation and referee program",
    "F135": "end of declarant control",
    "F136": "end of declarant control",
    "F137": "transition documents and contracts",
    "F138": "transition documents and contracts",
    "F139": "transition documents and contracts",
    "F140": "transition documents and contracts",
    "F141": "public offering statement and annexation",
    "F142": "public offering statement and annexation",
    "F143": "public offering statement and annexation",
    "F145": "transition documents and contracts",
    "F146": "budget process",
    "F147": "budget process",
    "F148": "budget process",
    "F149": "budget process",
    "F150": "financial statements, audits and taxes",
    "F151": "financial statements, audits and taxes",
    "F152": "financial statements, audits and taxes",
    "F153": "financial statements, audits and taxes",
    "F155": "accrual accounting and controls",
    "F156": "accrual accounting and controls",
    "F157": "accrual accounting and controls",
    "F158": "accrual accounting and controls",
    "F159": "accrual accounting and controls",
    "F160": "financial statements, audits and taxes",
    "F161": "financial statements, audits and taxes",
    "F162": "assessments and interest",
    "F163": "assessments and interest",
    "F164": "assessments and interest",
    "F165": "assessments and interest",
    "F166": "surplus and association funds",
    "F168": "surplus and association funds",
    "F169": "liens and foreclosure",
    "F170": "liens and foreclosure",
    "F171": "liens and foreclosure",
    "F172": "liens and foreclosure",
    "F173": "liens and foreclosure",
    "F174": "liens and foreclosure",
    "F176": "liens and foreclosure",
    "F177": "liens and foreclosure",
    "F178": "reserve study requirements",
    "F179": "reserve study requirements",
    "F180": "reserve study requirements",
    "F181": "reserve study requirements",
    "F183": "reserve review and funding",
    "F184": "reserve review and funding",
    "F185": "reserve review and funding",
    "F186": "reserve review and funding",
    "F187": "managing reserve money",
    "F188": "managing reserve money",
    "F189": "managing reserve money",
    "F190": "reserve special assessments",
    "F191": "reserve special assessments",
    "F193": "bids and project proposals",
    "F194": "bids and project proposals",
    "F195": "bids and project proposals",
    "F196": "bids and project proposals",
    "F197": "contracts",
    "F199": "contracts",
    "F200": "maintenance and repairs",
    "F203": "environment and energy",
    "F204": "environment and energy",
    "F206": "required insurance",
    "F208": "required insurance",
    "F210": "required insurance",
    "F212": "claims and rebuilding",
    "F213": "claims and rebuilding",
    "F214": "claims and rebuilding",
    "F215": "claims and rebuilding",
    "F216": "claims and rebuilding",
    "F217": "liability and risk reduction",
    "F218": "liability and risk reduction",
    "F219": "liability and risk reduction",
    "F220": "construction defects",
    "F221": "construction defects",
    "F223": "construction defects",
    "F224": "fines",
    "F225": "fines",
    "F226": "fines",
    "F227": "fines",
    "F228": "fines",
    "F229": "fines",
    "F230": "fines",
    "F231": "hearings",
    "F232": "hearings",
    "F233": "hearings",
    "F234": "hearings",
    "F235": "construction penalties",
    "F237": "construction penalties",
    "F240": "abatement, towing and safety",
    "F242": "abatement, towing and safety",
    "F243": "abatement, towing and safety",
    "F245": "board member conflicts",
    "F246": "board member conflicts",
    "F247": "gifts and compensation",
    "F248": "gifts and compensation",
    "F250": "gifts and compensation",
    "F253": "running for the board",
    "F254": "running for the board",
    "F257": "manager conflicts and prohibited acts",
    "F259": "management company transition",
    "F260": "management company transition",
    "F261": "management company transition",
}

EVIDENCE = {
    "F001": [
        {"url": "https://archive.leg.state.nv.us/Session/76th2011/Bills/SB/SB204_EN.pdf", "edition": "Senate Bill No. 204 (2011), as enrolled; same words in the codified text read 2026-12-22. Matter in square brackets was deleted.", "locator": "NRS 116.017", "quote": "A planned community, any real estate within [the] a planned community which is owned or leased by the association, other than a unit."},
    ],
    "F002": [
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/SB/SB378_EN.pdf", "edition": "Senate Bill No. 378 (2023), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.1203", "quote": "the provisions of NRS 116.3101 to 116.350, inclusive"},
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/SB/SB378_EN.pdf", "edition": "Senate Bill No. 378 (2023), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.1203", "quote": "to the extent that such definitions are necessary in construing any of those provisions, apply to a residential planned community containing more than 6 units."},
    ],
    "F003": [
        {"url": "https://www.leg.state.nv.us/Register/2021Register/R129-21A.pdf", "edition": "Adopted regulation, LCB File No. R129-21; same words in the codified text read 2026-12-22.", "locator": "NAC 116A.155", "quote": "Be supervised by a supervising community manager for a minimum of 2 years"},
    ],
    "F004": [
        {"url": "https://www.leg.state.nv.us/Register/2021Register/R129-21A.pdf", "edition": "Adopted regulation, LCB File No. R129-21; same words in the codified text read 2026-12-22.", "locator": "NAC 116A.165", "quote": "Not more than five provisional community managers"},
    ],
    "F005": [
        {"url": "https://www.leg.state.nv.us/Register/2021Register/R129-21A.pdf", "edition": "Adopted regulation, LCB File No. R129-21; same words in the codified text read 2026-12-22.", "locator": "NAC 116A.140", "quote": "at least 18 hours of continuing education in courses approved by the Commission within the 2 years immediately preceding the date on which the certificate expires"},
    ],
    "F006": [
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/AB/AB350_EN.pdf", "edition": "Assembly Bill No. 350 (2009), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116A.400", "quote": "The provisions of this section do not apply to:"},
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/AB/AB350_EN.pdf", "edition": "Assembly Bill No. 350 (2009), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116A.400", "quote": "A receiver with respect to property subject to the receivership."},
    ],
    "F007": [
        {"url": "https://www.leg.state.nv.us/Register/2021Register/R129-21A.pdf", "edition": "Adopted regulation, LCB File No. R129-21; same words in the codified text read 2026-12-22.", "locator": "NAC 116A.137", "quote": "A temporary certificate that is issued to a person is specific to the association which made an offer of employment to the person and is not transferable to another association."},
    ],
    "F008": [
        {"url": "https://archive.leg.state.nv.us/Session/76th2011/Bills/SB/SB204_EN.pdf", "edition": "Senate Bill No. 204 (2011), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.009", "quote": "In a condominium, the undivided interest in the common elements, the liability for common expenses, and votes in the association;"},
        {"url": "https://archive.leg.state.nv.us/Session/76th2011/Bills/SB/SB204_EN.pdf", "edition": "Senate Bill No. 204 (2011), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.009", "quote": "In a planned community, the liability for common expenses and votes in the association."},
    ],
    "F009": [
        {"url": "https://archive.leg.state.nv.us/Session/76th2011/Bills/SB/SB204_EN.pdf", "edition": "Senate Bill No. 204 (2011), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.095", "quote": "In a condominium or planned community, the declarant is the owner of any unit created by the declaration until that unit is conveyed to another person."},
    ],
    "F010": [
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/AB/AB237_EN.pdf", "edition": "Assembly Bill No. 237 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.1201", "quote": "Shall not enforce any restrictions concerning the use of units by the units’ owners, unless the limited-purpose association is created for a rural agricultural residential common-interest community."},
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/AB/AB237_EN.pdf", "edition": "Assembly Bill No. 237 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.1201", "quote": "Is created for the limited purpose of maintaining: (1) The landscape of the common elements of a commoninterest community"},
    ],
    "F012": [
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/SB/SB182_EN.pdf", "edition": "Senate Bill No. 182 (2009), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.1107", "quote": "Any remnant of a unit remaining after part of a unit is taken under this subsection is thereafter a common element."},
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/SB/SB182_EN.pdf", "edition": "Senate Bill No. 182 (2009), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.1107", "quote": "leaving the unit’s owner with a remnant that may not practically or lawfully be used for any purpose permitted by the declaration"},
    ],
    "F014": [
        {"url": "https://www.leg.state.nv.us/Register/2021Register/R129-21A.pdf", "edition": "Adopted regulation, LCB File No. R129-21; same words in the codified text read 2026-12-22.", "locator": "NAC 116A.155", "quote": "within 2 years after the issuance of the certificate granting provisional status, obtain 3,120 hours of active experience"},
    ],
    "F016": [
        {"url": "https://www.red.nv.gov/siteassets/cic/publications/CIC_Manual.pdf", "edition": "Nevada Real Estate Division, CIC Educational Manual, revised 01/13/2020; checked against current NRS 116 on 2026-12-22", "locator": "Division CIC Educational Manual, section II", "quote": "by recording a Declaration of Covenants, Conditions and Restrictions (CC&Rs), executed in the same manner as a deed, and recorded in each county in which the community is located."},
        {"url": "https://www.red.nv.gov/siteassets/cic/publications/CIC_Manual.pdf", "edition": "Nevada Real Estate Division, CIC Educational Manual, revised 01/13/2020; checked against current NRS 116 on 2026-12-22", "locator": "Division CIC Educational Manual, section II", "quote": "A CIC is created pursuant to NRS 116.2101"},
    ],
    "F017": [
        {"url": "https://www.red.nv.gov/siteassets/cic/publications/CIC_Manual.pdf", "edition": "Nevada Real Estate Division, CIC Educational Manual, revised 01/13/2020; checked against current NRS 116 on 2026-12-22", "locator": "Division CIC Educational Manual, page 3", "quote": "Plats are also a part of the declaration and are required for all CICs except cooperatives."},
    ],
    "F019": [
        {"url": "https://archive.leg.state.nv.us/Session/76th2011/Bills/SB/SB204_EN.pdf", "edition": "Senate Bill No. 204 (2011), as enrolled; same words in the codified text read 2026-12-22. Matter in square brackets was deleted.", "locator": "NRS 116.2103", "quote": "If a conflict exists between [the provisions of] the declaration and the bylaws, the declaration prevails except to the extent the declaration is inconsistent with this chapter."},
    ],
    "F020": [
        {"url": "https://archive.leg.state.nv.us/Session/76th2011/Bills/SB/SB204_EN.pdf", "edition": "Senate Bill No. 204 (2011), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.1206", "quote": "Shall be deemed to conform with those provisions by operation of law, and any such declaration, bylaw or other governing document is not required to be amended to conform to those provisions."},
    ],
    "F021": [
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/AB/AB396_EN.pdf", "edition": "Assembly Bill No. 396 (2025), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.2117", "quote": "may be amended only by vote or agreement of units’ owners of units to which at least a majority of the votes in the association are allocated, unless the declaration specifies a different percentage"},
    ],
    "F022": [
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/AB/AB396_EN.pdf", "edition": "Assembly Bill No. 396 (2025), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.2117", "quote": "No action to challenge the validity of an amendment adopted by the association pursuant to this section may be brought more than 1 year after the amendment is recorded."},
    ],
    "F023": [
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/AB/AB396_EN.pdf", "edition": "Assembly Bill No. 396 (2025), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.2117", "quote": "Every amendment to the declaration must be recorded in every county in which any portion of the common-interest community is located and is effective only upon recordation."},
    ],
    "F024": [
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/AB/AB396_EN.pdf", "edition": "Assembly Bill No. 396 (2025), as enrolled; same words in the codified text read 2026-12-22. Matter in square brackets was deleted.", "locator": "NRS 116.2117", "quote": "in the absence of unanimous consent of only those units’ owners whose units are affected and the consent of a majority of the owners of the remaining units [.] , including a majority of the votes allocated to units not owned by the declarant"},
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/AB/AB396_EN.pdf", "edition": "Assembly Bill No. 396 (2025), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.2117", "quote": "no amendment may change the boundaries of any unit or change the allocated interests of a unit"},
    ],
    "F025": [
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/AB/AB396_EN.pdf", "edition": "Assembly Bill No. 396 (2025), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.2117", "quote": "an amendment to the declaration which prohibits or materially restricts the permitted uses of a unit"},
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/AB/AB396_EN.pdf", "edition": "Assembly Bill No. 396 (2025), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.2117", "quote": "may not be enforced against a unit’s owner who was the owner of the unit on the date of the recordation of the amendment as long as the unit’s owner remains the owner of that unit"},
    ],
    "F027": [
        {"url": "https://archive.leg.state.nv.us/Session/79th2017/Bills/SB/SB255_EN.pdf", "edition": "Senate Bill No. 255 (2017), as enrolled; same words in the codified text read 2026-12-22. Matter in square brackets was deleted.", "locator": "NRS 116.12065", "quote": "within 30 days after the change is made, prepare and cause to be [hand-delivered or sent prepaid by United States mail to the mailing address of each unit or to any other mailing address designated in writing by the unit’s owner,] delivered a copy of the change that was made"},
    ],
    "F028": [
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/AB/AB396_EN.pdf", "edition": "Assembly Bill No. 396 (2025), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31065", "quote": "Any rule that is not so uniformly enforced may not be enforced against any unit’s owner."},
    ],
    "F029": [
        {"url": "https://archive.leg.state.nv.us/Session/76th2011/Bills/SB/SB204_EN.pdf", "edition": "Senate Bill No. 204 (2011), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.3106", "quote": "Provide the number of members of the executive board and the titles of the officers of the association"},
    ],
    "F030": [
        {"url": "https://archive.leg.state.nv.us/Session/76th2011/Bills/SB/SB204_EN.pdf", "edition": "Senate Bill No. 204 (2011), as enrolled; same words in the codified text read 2026-12-22. Matter in square brackets was deleted.", "locator": "NRS 116.3106", "quote": "Specify the powers [, if any, that] the executive board or the officers of the association may delegate to other persons or to a community manager"},
    ],
    "F032": [
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/SB/SB417_EN.pdf", "edition": "Senate Bill No. 417 (2023), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31175", "quote": "The books, records and other papers of an association must be maintained for at least 10 years. The provisions of this subsection do not apply to: (a) The minutes of a meeting"},
    ],
    "F033": [
        {"url": "https://archive.leg.state.nv.us/Session/79th2017/Bills/SB/SB195_EN.pdf", "edition": "Senate Bill No. 195 (2017), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31083", "quote": "The association shall maintain the minutes of each meeting of the executive board until the common-interest community is terminated."},
    ],
    "F034": [
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/SB/SB417_EN.pdf", "edition": "Senate Bill No. 417 (2023), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31175", "quote": "The executive board shall provide a copy of any of the records described in paragraphs (a), (b) and (c) of subsection 1 to a unit’s owner or the Ombudsman within 21 days after receiving a written request therefor."},
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/SB/SB417_EN.pdf", "edition": "Senate Bill No. 417 (2023), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31175", "quote": "The financial statement of the association; (b) The budgets of the association required to be prepared pursuant to NRS 116.31151; (c) The study of the reserves"},
    ],
    "F035": [
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/SB/SB417_EN.pdf", "edition": "Senate Bill No. 417 (2023), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31175", "quote": "within 21 days, the executive board must pay a penalty of $25 for each day the executive board fails to provide the records"},
    ],
    "F036": [
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/SB/SB417_EN.pdf", "edition": "Senate Bill No. 417 (2023), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31175", "quote": "a designated business location not to exceed 60 miles from the physical location of the common-interest community"},
    ],
    "F037": [
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/SB/SB417_EN.pdf", "edition": "Senate Bill No. 417 (2023), as enrolled; same words in the codified text read 2026-12-22. Matter in square brackets was deleted.", "locator": "NRS 116.31175", "quote": "shall not require a unit’s owner to pay an amount in excess of [$10] $25 per hour to review any books, records, contracts or other papers"},
    ],
    "F038": [
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/SB/SB417_EN.pdf", "edition": "Senate Bill No. 417 (2023), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31175", "quote": "Any document, including, without limitation, minutes of an executive board meeting, a reserve study and a budget, if the document:"},
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/SB/SB417_EN.pdf", "edition": "Senate Bill No. 417 (2023), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31175", "quote": "Has not been placed on an agenda for final approval by the executive board."},
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/SB/SB417_EN.pdf", "edition": "Senate Bill No. 417 (2023), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31175", "quote": "The provisions of subsection 1 do not apply to:"},
    ],
    "F039": [
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/SB/SB417_EN.pdf", "edition": "Senate Bill No. 417 (2023), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31175", "quote": "The personnel records of the employees of the association, except for those records relating to the number of hours worked and the salaries and benefits of those employees"},
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/SB/SB417_EN.pdf", "edition": "Senate Bill No. 417 (2023), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31175", "quote": "The provisions of subsection 1 do not apply to:"},
    ],
    "F040": [
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/SB/SB417_EN.pdf", "edition": "Senate Bill No. 417 (2023), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31175", "quote": "Must not contain the name or address of the person against whom the sanction was imposed"},
    ],
    "F041": [
        {"url": "https://www.leg.state.nv.us/Register/2007Register/R186-07A.pdf", "edition": "Adopted regulation, LCB File No. R186-07; same words in the codified text read 2026-12-22.", "locator": "NAC 116.440", "quote": "“regular working hours” means a period of at least 4 consecutive hours per week"},
    ],
    "F042": [
        {"url": "https://archive.leg.state.nv.us/Session/79th2017/Bills/SB/SB195_EN.pdf", "edition": "Senate Bill No. 195 (2017), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.3103", "quote": "the executive board may fill vacancies in its membership for the unexpired portion of any term or until the next regularly scheduled election of executive board members, whichever is earlier"},
    ],
    "F043": [
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/AB/AB309_EN.pdf", "edition": "Assembly Bill No. 309 (2023), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31034", "quote": "Each member of the executive board shall, within 90 days after his or her appointment or election, certify in writing to the association, on a form prescribed by the Administrator, that the member has read and understands the governing documents of the association and the provisions of this chapter"},
    ],
    "F044": [
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/AB/AB309_EN.pdf", "edition": "Assembly Bill No. 309 (2023), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31034", "quote": "Unless the governing documents provide otherwise, the officers of the association are not required to be units’ owners."},
    ],
    "F045": [
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/AB/AB309_EN.pdf", "edition": "Assembly Bill No. 309 (2023), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31034", "quote": "The executive board shall elect the officers of the association."},
    ],
    "F046": [
        {"url": "https://www.leg.state.nv.us/Register/2025Register/R091-25A.pdf", "edition": "Adopted regulation, LCB File No. R091-25, PDF of December 3, 2026.", "locator": "NAC 116A.325", "quote": "Allow the provisions of the management agreement to apply month to month following the end of the term of the management agreement but the management agreement may not contain an automatic renewal of the management agreement."},
    ],
    "F047": [
        {"url": "https://www.leg.state.nv.us/Register/2025Register/R091-25A.pdf", "edition": "Adopted regulation, LCB File No. R091-25, PDF of December 3, 2026.", "locator": "NAC 116A.325", "quote": "a management agreement may be terminated by the client without penalty upon 30 days’ notice following a violation by the community manager of any provision of this chapter or chapter 116 of NRS"},
    ],
    "F048": [
        {"url": "https://www.leg.state.nv.us/Register/2025Register/R091-25A.pdf", "edition": "Adopted regulation, LCB File No. R091-25, PDF of December 3, 2026.", "locator": "NAC 116A.325", "quote": "A requirement that the community manager or his or her employer maintain insurance covering liability for errors or omissions, professional liability or a surety bond to compensate for losses actionable pursuant to this chapter and chapter 116A of NRS in an amount of $1,000,000 or more"},
    ],
    "F049": [
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/SB/SB121_EN.pdf", "edition": "Senate Bill No. 121 (2025), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NAC 116A.325", "quote": "Not later than 10 days after the effective date of a management agreement, the community manager shall provide each member of the executive board evidence of the existence of the required insurance"},
    ],
    "F050": [
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/SB/SB121_EN.pdf", "edition": "Senate Bill No. 121 (2025), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NAC 116A.325", "quote": "Within 30 days after an election or appointment of a new member to the executive board, the community manager shall provide the new member with a copy of the management agreement."},
    ],
    "F051": [
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/AB/AB309_EN.pdf", "edition": "Assembly Bill No. 309 (2023), as enrolled; same words in the codified text read 2026-12-22. Matter in square brackets was deleted.", "locator": "NRS 116.31068", "quote": "an association shall deliver any notice required to be given by the association under this chapter [and any communication from or other information provided by the association] to the [mailing or] electronic mail [addresses] address a unit’s owner designates"},
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/AB/AB309_EN.pdf", "edition": "Assembly Bill No. 309 (2023), as enrolled; same words in the codified text read 2026-12-22. Matter in square brackets was deleted.", "locator": "NRS 116.31068", "quote": "if a unit’s owner has opted out of receiving electronic [communications or has not designated an electronic mail address to which a notice, communication or other information can be delivered,] notices, the association may deliver notices [, communications and other information] by:"},
    ],
    "F052": [
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/SB/SB186_EN.pdf", "edition": "Senate Bill No. 186 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31069", "quote": "Each association of a common-interest community that contains 150 or more units shall establish and maintain a secure Internet website or electronic portal that may be accessed by any unit’s owner."},
    ],
    "F053": [
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/AB/AB309_EN.pdf", "edition": "Assembly Bill No. 309 (2023), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31068", "quote": "The provisions of this section do not apply: (a) To a notice required to be given pursuant to NRS 116.3116 to 116.31168, inclusive"},
    ],
    "F054": [
        {"url": "https://archive.leg.state.nv.us/Session/79th2017/Bills/SB/SB195_EN.pdf", "edition": "Senate Bill No. 195 (2017), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.3108", "quote": "If the units’ owners have not held a meeting for 1 year, a meeting of the units’ owners must be held on the following March 1."},
    ],
    "F055": [
        {"url": "https://archive.leg.state.nv.us/Session/79th2017/Bills/SB/SB195_EN.pdf", "edition": "Senate Bill No. 195 (2017), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.3108", "quote": "units’ owners constituting at least 10 percent, or"},
        {"url": "https://archive.leg.state.nv.us/Session/79th2017/Bills/SB/SB195_EN.pdf", "edition": "Senate Bill No. 195 (2017), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.3108", "quote": "any lower percentage specified in the bylaws, of the total number of votes in the association request that the secretary call such a meeting"},
    ],
    "F056": [
        {"url": "https://archive.leg.state.nv.us/Session/79th2017/Bills/SB/SB195_EN.pdf", "edition": "Senate Bill No. 195 (2017), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.3108", "quote": "the special meeting is held not less than 15 days or more than 60 days after the date on which the petition is received"},
    ],
    "F057": [
        {"url": "https://archive.leg.state.nv.us/Session/79th2017/Bills/SB/SB195_EN.pdf", "edition": "Senate Bill No. 195 (2017), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.3108", "quote": "Not less than 15 days or more than 60 days in advance of any meeting of the units’ owners, the secretary or other officer specified in the bylaws shall cause notice of the meeting to be"},
    ],
    "F058": [
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/SB/SB121_EN.pdf", "edition": "Senate Bill No. 121 (2025), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.3115", "quote": "The association shall provide written notice to each unit’s owner of a meeting at which an assessment for a capital improvement is to be considered or action is to be taken on such an assessment at least 21 calendar days before the date of the meeting."},
    ],
    "F059": [
        {"url": "https://archive.leg.state.nv.us/Session/76th2011/Bills/SB/SB204_EN.pdf", "edition": "Senate Bill No. 204 (2011), as enrolled; same words in the codified text read 2026-12-22. Matter in square brackets was deleted.", "locator": "NRS 116.3109", "quote": "except when the governing documents provide otherwise, a quorum is present throughout any meeting of the [association if the number of members of] units’ owners if persons entitled to cast 20 percent of the votes in the association [who are] :"},
    ],
    "F060": [
        {"url": "https://archive.leg.state.nv.us/Session/76th2011/Bills/SB/SB204_EN.pdf", "edition": "Senate Bill No. 204 (2011), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.3109", "quote": "may adjourn the meeting to a time that is not less than 48 hours or more than 30 days from the date of the meeting"},
        {"url": "https://archive.leg.state.nv.us/Session/76th2011/Bills/SB/SB204_EN.pdf", "edition": "Senate Bill No. 204 (2011), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.3109", "quote": "a quorum requirement for a meeting of the association that is greater than the 20 percent required by subsection 1"},
    ],
    "F061": [
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/AB/AB309_EN.pdf", "edition": "Assembly Bill No. 309 (2023), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.311", "quote": "Except as otherwise provided in this subsection, a vote may not be cast pursuant to a proxy for the election or removal of a member of the executive board of an association."},
    ],
    "F062": [
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/AB/AB309_EN.pdf", "edition": "Assembly Bill No. 309 (2023), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.311", "quote": "A proxy terminates immediately after the conclusion of the meeting, and any recessed sessions of the meeting, for which it is executed."},
    ],
    "F063": [
        {"url": "https://archive.leg.state.nv.us/Session/76th2011/Bills/SB/SB204_EN.pdf", "edition": "Senate Bill No. 204 (2011), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.311", "quote": "A unit’s owner may give a proxy only to a member of his or her immediate family, a tenant of the unit’s owner who resides in the common-interest community, another unit’s owner who resides in the common-interest community, or a delegate or representative"},
    ],
    "F064": [
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/AB/AB309_EN.pdf", "edition": "Assembly Bill No. 309 (2023), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.311", "quote": "The association promptly shall deliver an absentee ballot to an owner who requests it if the request is made at least 3 days before the scheduled meeting."},
    ],
    "F065": [
        {"url": "https://archive.leg.state.nv.us/Session/79th2017/Bills/SB/SB195_EN.pdf", "edition": "Senate Bill No. 195 (2017), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31083", "quote": "A meeting of the executive board must be held at least once every quarter, and not less than once every 100 days"},
    ],
    "F066": [
        {"url": "https://archive.leg.state.nv.us/Session/79th2017/Bills/SB/SB195_EN.pdf", "edition": "Senate Bill No. 195 (2017), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31083", "quote": "must be held at a time other than during standard business hours at least twice annually"},
    ],
    "F067": [
        {"url": "https://archive.leg.state.nv.us/Session/79th2017/Bills/SB/SB195_EN.pdf", "edition": "Senate Bill No. 195 (2017), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31083", "quote": "Except as otherwise provided in subsection 3 or in an emergency or unless the bylaws of an association require a longer period of notice, the secretary or other officer specified in the bylaws of the association shall, not less than 10 days before the date of a meeting of the executive board, cause notice of the meeting to be given to the units’ owners."},
    ],
    "F068": [
        {"url": "https://archive.leg.state.nv.us/Session/79th2017/Bills/SB/SB195_EN.pdf", "edition": "Senate Bill No. 195 (2017), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31083", "quote": "A period required to be devoted to comments by the units’ owners and discussion of those comments must be scheduled for both the beginning and the end of each meeting."},
        {"url": "https://archive.leg.state.nv.us/Session/79th2017/Bills/SB/SB195_EN.pdf", "edition": "Senate Bill No. 195 (2017), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31083", "quote": "comments by the units’ owners and discussion of those comments must be limited to items listed on the agenda"},
    ],
    "F069": [
        {"url": "https://archive.leg.state.nv.us/Session/79th2017/Bills/SB/SB195_EN.pdf", "edition": "Senate Bill No. 195 (2017), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31083", "quote": "Not more than 30 days after each such meeting, the secretary or other officer specified in the bylaws shall cause the audio recording of the meeting, the minutes of the meeting and a summary of the minutes of the meeting to be made available to the units’ owners."},
    ],
    "F070": [
        {"url": "https://archive.leg.state.nv.us/Session/79th2017/Bills/SB/SB195_EN.pdf", "edition": "Senate Bill No. 195 (2017), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31083", "quote": "shall cause each meeting of the executive board to be audio recorded"},
        {"url": "https://archive.leg.state.nv.us/Session/79th2017/Bills/SB/SB195_EN.pdf", "edition": "Senate Bill No. 195 (2017), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31083", "quote": "if the executive board is meeting in executive session, the meeting must not be audio recorded"},
    ],
    "F071": [
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/SB/SB72_EN.pdf", "edition": "Senate Bill No. 72 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31085", "quote": "An executive board may not meet in executive session to"},
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/SB/SB72_EN.pdf", "edition": "Senate Bill No. 72 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31085", "quote": "enter into, renew, modify, terminate or take any other action regarding a contract"},
    ],
    "F072": [
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/SB/SB72_EN.pdf", "edition": "Senate Bill No. 72 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31085", "quote": "An executive board shall meet in executive session to hold a hearing on an alleged violation of the governing documents unless the person who may be sanctioned for the alleged violation requests in writing that an open hearing be conducted by the executive board"},
    ],
    "F073": [
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/SB/SB72_EN.pdf", "edition": "Senate Bill No. 72 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31085", "quote": "An executive board may meet in executive session only to:"},
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/SB/SB72_EN.pdf", "edition": "Senate Bill No. 72 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31085", "quote": "Discuss the character, alleged misconduct, professional competence, or physical or mental health of a community manager or an employee of the association."},
    ],
    "F074": [
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/AB/AB309_EN.pdf", "edition": "Assembly Bill No. 309 (2023), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31034", "quote": "A quorum is not required for the election of any member of the executive board."},
    ],
    "F075": [
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/AB/AB309_EN.pdf", "edition": "Assembly Bill No. 309 (2023), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31034", "quote": "The term of office of a member of the executive board may not exceed 3 years, except for members who are appointed by the declarant."},
    ],
    "F076": [
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/AB/AB309_EN.pdf", "edition": "Assembly Bill No. 309 (2023), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31034", "quote": "Not less than 30 days before the preparation of a ballot for the election of members of the executive board, the secretary or other officer specified in the bylaws of the association shall cause notice to be given to each unit’s owner of the unit’s owner’s eligibility to serve"},
    ],
    "F077": [
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/AB/AB309_EN.pdf", "edition": "Assembly Bill No. 309 (2023), as enrolled; same words in the codified text read 2026-12-22. Matter in square brackets was deleted.", "locator": "NRS 116.31034", "quote": "Each unit’s owner must be provided with at least 15 days after the date the secret [written] ballot is mailed , provided or made available to the unit’s owner to return the secret [written] ballot to the association"},
    ],
    "F078": [
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/AB/AB309_EN.pdf", "edition": "Assembly Bill No. 309 (2023), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31034", "quote": "the executive board may determine that if, at the closing of the prescribed period for nominations for membership on the executive board"},
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/AB/AB309_EN.pdf", "edition": "Assembly Bill No. 309 (2023), as enrolled; same words in the codified text read 2026-12-22. Matter in square brackets was deleted.", "locator": "NRS 116.31034", "quote": "the number of candidates nominated for membership on the executive board is equal to or less than the number of members to be elected to the executive board at the election, then: (a) The association will not prepare or [mail] provide any ballots to units’ owners pursuant to this section; and (b) The nominated candidates shall be deemed to be duly elected to the executive board at the meeting of the units’ owners"},
    ],
    "F079": [
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/AB/AB309_EN.pdf", "edition": "Assembly Bill No. 309 (2023), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31036", "quote": "any member of the executive board, other than a member appointed by the declarant, may be removed from the executive board"},
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/AB/AB309_EN.pdf", "edition": "Assembly Bill No. 309 (2023), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31036", "quote": "At least 35 percent of the total number of voting members of the association; and (b) At least a majority of all votes cast in that removal election."},
    ],
    "F080": [
        {"url": "https://archive.leg.state.nv.us/Session/78th2015/Bills/SB/SB174_EN.pdf", "edition": "Senate Bill No. 174 (2015), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31034", "quote": "at the association’s expense, to the mailing address of each unit within the common-interest community or to any other mailing address designated in writing by the unit’s owner a candidate informational statement. The candidate informational statement: (1) Must be no longer than a single, typed page"},
    ],
    "F081": [
        {"url": "https://www.govinfo.gov/content/pkg/CFR-2025-title24-vol1/pdf/CFR-2025-title24-vol1-sec100-305.pdf", "edition": "Code of Federal Regulations, 2025 edition", "locator": "24 CFR 100.305(e)(2)", "quote": "There are unoccupied units, provided that at least 80 percent of the occupied units are occupied by at least one person 55 years of age or older."},
    ],
    "F082": [
        {"url": "https://www.govinfo.gov/content/pkg/CFR-2025-title24-vol1/pdf/CFR-2025-title24-vol1-sec100-307.pdf", "edition": "Code of Federal Regulations, 2025 edition", "locator": "24 CFR 100.307(c)", "quote": "Such updates must take place at least once every two years."},
        {"url": "https://www.govinfo.gov/content/pkg/CFR-2025-title24-vol1/pdf/CFR-2025-title24-vol1-sec100-307.pdf", "edition": "Code of Federal Regulations, 2025 edition", "locator": "24 CFR 100.307(c)", "quote": "The procedures described in paragraph (b) of this section must provide for regular updates, through surveys or other means"},
    ],
    "F083": [
        {"url": "https://www.govinfo.gov/content/pkg/CFR-2025-title24-vol1/pdf/CFR-2025-title24-vol1-sec100-203.pdf", "edition": "Code of Federal Regulations, 2025 edition", "locator": "24 CFR 100.203(a)", "quote": "It shall be unlawful for any person to refuse to permit, at the expense of a handicapped person, reasonable modifications of existing premises"},
    ],
    "F084": [
        {"url": "https://www.govinfo.gov/content/pkg/CFR-2025-title24-vol1/pdf/CFR-2025-title24-vol1-sec100-203.pdf", "edition": "Code of Federal Regulations, 2025 edition", "locator": "24 CFR 100.203(a)", "quote": "The landlord may not increase for handicapped persons any customarily required security deposit."},
    ],
    "F085": [
        {"url": "https://archive.leg.state.nv.us/Session/76th2011/Bills/SB/SB368_EN.pdf", "edition": "Senate Bill No. 368 (2011), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 118.100", "quote": "because of race, religious creed, color, national origin, disability, sexual orientation, gender identity or expression, ancestry, familial status or sex"},
    ],
    "F086": [
        {"url": "https://www.govinfo.gov/content/pkg/USCODE-2023-title42/pdf/USCODE-2023-title42-chap45-subchapI-sec3607.pdf", "edition": "United States Code, 2023 edition", "locator": "42 U.S.C. 3607(b)(2)(B)", "quote": "intended for, and solely occupied by, persons 62 years of age or older"},
    ],
    "F087": [
        {"url": "https://www.govinfo.gov/content/pkg/CFR-2025-title28-vol1/pdf/CFR-2025-title28-vol1-sec36-302.pdf", "edition": "Code of Federal Regulations, 2025 edition", "locator": "28 CFR 36.302(c)(6)", "quote": "A public accommodation may ask if the animal is required because of a disability and what work or task the animal has been trained to perform. A public accommodation shall not require documentation, such as proof that the animal has been certified, trained, or licensed as a service animal."},
    ],
    "F088": [
        {"url": "https://www.govinfo.gov/content/pkg/CFR-2025-title28-vol1/pdf/CFR-2025-title28-vol1-sec36-104.pdf", "edition": "Code of Federal Regulations, 2025 edition", "locator": "28 CFR 36.104", "quote": "Service animal means any dog that is individually trained to do work or perform tasks for the benefit of an individual with a disability"},
    ],
    "F090": [
        {"url": "https://www.govinfo.gov/content/pkg/CFR-2025-title28-vol1/pdf/CFR-2025-title28-vol1-sec36-302.pdf", "edition": "Code of Federal Regulations, 2025 edition", "locator": "28 CFR 36.302(c)(8)", "quote": "A public accommodation shall not ask or require an individual with a disability to pay a surcharge, even if people accompanied by pets are required to pay fees"},
        {"url": "https://www.govinfo.gov/content/pkg/CFR-2025-title28-vol1/pdf/CFR-2025-title28-vol1-sec36-302.pdf", "edition": "Code of Federal Regulations, 2025 edition", "locator": "28 CFR 36.302(c)(8)", "quote": "If a public accommodation normally charges individuals for the damage they cause, an individual with a disability may be charged for damage caused by his or her service animal."},
    ],
    "F091": [
        {"url": "https://www.govinfo.gov/content/pkg/CFR-2025-title12-vol8/pdf/CFR-2025-title12-vol8-sec1006-6.pdf", "edition": "Code of Federal Regulations, 2025 edition", "locator": "12 CFR 1006.6(b)(1)(i)", "quote": "a time before 8:00 a.m. and after 9:00 p.m. local time at the consumer’s location is inconvenient"},
    ],
    "F092": [
        {"url": "https://www.govinfo.gov/content/pkg/CFR-2025-title12-vol8/pdf/CFR-2025-title12-vol8-sec1006-14.pdf", "edition": "Code of Federal Regulations, 2025 edition", "locator": "12 CFR 1006.14(b)(2)", "quote": "More than seven times within seven consecutive days"},
        {"url": "https://www.govinfo.gov/content/pkg/CFR-2025-title12-vol8/pdf/CFR-2025-title12-vol8-sec1006-14.pdf", "edition": "Code of Federal Regulations, 2025 edition", "locator": "12 CFR 1006.14(b)(2)", "quote": "a debt collector is presumed to violate paragraph (b)(1) of this section and FDCPA section 806(5) if the debt collector places a telephone call to a particular person in connection with the collection of a particular debt in excess of either of the telephone call frequencies"},
    ],
    "F093": [
        {"url": "https://www.govinfo.gov/content/pkg/USCODE-2023-title15/pdf/USCODE-2023-title15-chap41-subchapV-sec1692g.pdf", "edition": "United States Code, 2023 edition", "locator": "15 U.S.C. 1692g(a)", "quote": "Within five days after the initial communication with a consumer in connection with the collection of any debt, a debt collector shall, unless the following information is contained in the initial communication or the consumer has paid the debt, send the consumer a written notice"},
    ],
    "F094": [
        {"url": "https://www.govinfo.gov/content/pkg/USCODE-2023-title15/pdf/USCODE-2023-title15-chap41-subchapV-sec1692g.pdf", "edition": "United States Code, 2023 edition", "locator": "15 U.S.C. 1692g(a)(3)", "quote": "a statement that unless the consumer, within thirty days after receipt of the notice, disputes the validity of the debt, or any portion thereof, the debt will be assumed to be valid by the debt collector"},
    ],
    "F095": [
        {"url": "https://www.govinfo.gov/content/pkg/USCODE-2023-title15/pdf/USCODE-2023-title15-chap41-subchapV-sec1692a.pdf", "edition": "United States Code, 2023 edition", "locator": "15 U.S.C. 1692a(6)(A)", "quote": "any officer or employee of a creditor while, in the name of the creditor, collecting debts for such creditor"},
        {"url": "https://www.govinfo.gov/content/pkg/USCODE-2023-title15/pdf/USCODE-2023-title15-chap41-subchapV-sec1692a.pdf", "edition": "United States Code, 2023 edition", "locator": "15 U.S.C. 1692a(6)(A)", "quote": "The term does not include"},
    ],
    "F096": [
        {"url": "https://www.govinfo.gov/content/pkg/USCODE-2023-title15/pdf/USCODE-2023-title15-chap41-subchapV-sec1692a.pdf", "edition": "United States Code, 2023 edition", "locator": "15 U.S.C. 1692a(6)(F)(iii)", "quote": "concerns a debt which was not in default at the time it was obtained by such person"},
        {"url": "https://www.govinfo.gov/content/pkg/USCODE-2023-title15/pdf/USCODE-2023-title15-chap41-subchapV-sec1692a.pdf", "edition": "United States Code, 2023 edition", "locator": "15 U.S.C. 1692a(6)(F)(iii)", "quote": "The term does not include"},
    ],
    "F097": [
        {"url": "https://www.govinfo.gov/content/pkg/CFR-2025-title47-vol1/pdf/CFR-2025-title47-vol1-sec1-4000.pdf", "edition": "Code of Federal Regulations, 2025 edition", "locator": "47 CFR 1.4000(a)(1)(i)", "quote": "One meter or less in diameter or is located in Alaska"},
        {"url": "https://www.govinfo.gov/content/pkg/CFR-2025-title47-vol1/pdf/CFR-2025-title47-vol1-sec1-4000.pdf", "edition": "Code of Federal Regulations, 2025 edition", "locator": "47 CFR 1.4000(a)(1)(i)", "quote": "Used to receive direct broadcast satellite service, including direct-tohome satellite service"},
    ],
    "F098": [
        {"url": "https://www.govinfo.gov/content/pkg/CFR-2025-title47-vol1/pdf/CFR-2025-title47-vol1-sec1-4000.pdf", "edition": "Code of Federal Regulations, 2025 edition", "locator": "47 CFR 1.4000(a)(1)", "quote": "on property within the exclusive use or control of the antenna user where the user has a direct or indirect ownership or leasehold interest in the property"},
    ],
    "F099": [
        {"url": "https://www.govinfo.gov/content/pkg/CFR-2025-title47-vol1/pdf/CFR-2025-title47-vol1-sec1-4000.pdf", "edition": "Code of Federal Regulations, 2025 edition", "locator": "47 CFR 1.4000(b)", "quote": "It is necessary to accomplish a clearly defined, legitimate safety objective that is either stated in the text, preamble, or legislative history of the restriction or described as applying to that restriction in a document that is readily available to antenna users, and would be applied to the extent practicable in a non-discriminatory manner"},
        {"url": "https://www.govinfo.gov/content/pkg/CFR-2025-title47-vol1/pdf/CFR-2025-title47-vol1-sec1-4000.pdf", "edition": "Code of Federal Regulations, 2025 edition", "locator": "47 CFR 1.4000(b)", "quote": "It is no more burdensome to affected antenna users than is necessary to achieve the objectives"},
    ],
    "F100": [
        {"url": "https://www.govinfo.gov/content/pkg/CFR-2025-title47-vol1/pdf/CFR-2025-title47-vol1-sec1-4000.pdf", "edition": "Code of Federal Regulations, 2025 edition", "locator": "47 CFR 1.4000(g)", "quote": "shall be on the party that seeks to impose or maintain the restriction"},
        {"url": "https://www.govinfo.gov/content/pkg/CFR-2025-title47-vol1/pdf/CFR-2025-title47-vol1-sec1-4000.pdf", "edition": "Code of Federal Regulations, 2025 edition", "locator": "47 CFR 1.4000(g)", "quote": "the burden of demonstrating that a particular governmental or nongovernmental restriction complies with this section"},
    ],
    "F101": [
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/AB/AB396_EN.pdf", "edition": "Assembly Bill No. 396 (2025), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.4109", "quote": "cancel the contract of purchase until midnight of the fifth calendar day following the date of receipt of the resale package"},
    ],
    "F102": [
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/AB/AB396_EN.pdf", "edition": "Assembly Bill No. 396 (2025), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.4109", "quote": "Within 10 calendar days after receipt of a written request by a unit’s owner or his or her authorized agent, the association shall furnish all of the following to the unit’s owner or his or her authorized agent for inclusion in the resale package"},
    ],
    "F103": [
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/AB/AB396_EN.pdf", "edition": "Assembly Bill No. 396 (2025), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.4109", "quote": "If the association fails to furnish the documents and certificate within the 10 calendar days allowed by this section, the purchaser is not liable for the delinquent assessment."},
    ],
    "F104": [
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/AB/AB396_EN.pdf", "edition": "Assembly Bill No. 396 (2025), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.4109", "quote": "A resale package provided to a unit’s owner or his or her authorized agent pursuant to this section remains effective for 90 calendar days."},
    ],
    "F105": [
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/AB/AB396_EN.pdf", "edition": "Assembly Bill No. 396 (2025), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.4109", "quote": "Remains effective for the period specified in the statement of demand, which must not be less than 15 business days after the date of delivery by the association"},
    ],
    "F106": [
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/AB/AB396_EN.pdf", "edition": "Assembly Bill No. 396 (2025), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.4109", "quote": "a unit’s owner or his or her authorized agent shall, at the expense of the unit’s owner, furnish to a purchaser a resale package"},
    ],
    "F107": [
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/SB/SB182_EN.pdf", "edition": "Senate Bill No. 182 (2009), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.325", "quote": "All political signs exhibited must not be larger than 24 inches by 36 inches."},
    ],
    "F108": [
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/SB/SB182_EN.pdf", "edition": "Senate Bill No. 182 (2009), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.325", "quote": "A unit’s owner or an occupant of a unit may exhibit as many political signs as desired, but may not exhibit more than one political sign for each candidate, political party or ballot question."},
    ],
    "F109": [
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/SB/SB182_EN.pdf", "edition": "Senate Bill No. 182 (2009), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.325", "quote": "If the unit is occupied by a tenant, the unit’s owner may not exhibit any political sign unless the tenant consents, in writing, to the exhibition of the political sign."},
    ],
    "F112": [
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/SB/SB121_EN.pdf", "edition": "Senate Bill No. 121 (2025), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.350", "quote": "In a common-interest community which is not gated or enclosed and the access to which is not restricted or controlled by a person or device, the executive board shall not and the governing documents must not provide for the regulation of any road, street, alley or other thoroughfare the right-of-way of which is accepted by the State or a local government for dedication"},
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/SB/SB121_EN.pdf", "edition": "Senate Bill No. 121 (2025), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.350", "quote": "rules that reasonably restrict the parking or storage of recreational vehicles, watercraft, trailers or commercial vehicles in the common-interest community"},
    ],
    "F113": [
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/AB/AB308_EN.pdf", "edition": "Assembly Bill No. 308 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 118A.242", "quote": "whose total amount or value exceeds 3 months’ periodic rent"},
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/AB/AB308_EN.pdf", "edition": "Assembly Bill No. 308 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 118A.242", "quote": "The landlord may not demand or receive a security deposit or a surety bond, or a combination thereof, including the last month’s rent,"},
    ],
    "F114": [
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/AB/AB308_EN.pdf", "edition": "Assembly Bill No. 308 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 118A.242", "quote": "return any remaining portion of the security deposit to the tenant no later than 30 days after the termination of the tenancy"},
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/AB/AB308_EN.pdf", "edition": "Assembly Bill No. 308 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 118A.242", "quote": "shall provide the tenant with an itemized , written accounting of the disposition of the security deposit or surety bond"},
    ],
    "F115": [
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/AB/AB308_EN.pdf", "edition": "Assembly Bill No. 308 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 118.101", "quote": "A landlord may, as a condition for the authorization of such a modification, reasonably require the person who requests the authorization, upon the termination of his or her occupancy, to restore the dwelling to the condition that existed before the modification, reasonable wear and tear excepted."},
    ],
    "F116": [
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/SB/SB417_EN.pdf", "edition": "Senate Bill No. 417 (2023), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.760", "quote": "An aggrieved person may not file such an affidavit unless the aggrieved person has provided the respondent by certified mail, return receipt requested, with written notice of the alleged violation set forth in the affidavit."},
    ],
    "F117": [
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/SB/SB417_EN.pdf", "edition": "Senate Bill No. 417 (2023), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.760", "quote": "not later than 1 year after the person discovers or reasonably should have discovered the alleged violation, file with the Division a written affidavit"},
    ],
    "F118": [
        {"url": "https://archive.leg.state.nv.us/Session/72nd2003/Bills/SB/SB100_EN.pdf", "edition": "Senate Bill No. 100 (2003), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.765", "quote": "the Division shall refer the affidavit to the Ombudsman"},
        {"url": "https://archive.leg.state.nv.us/Session/72nd2003/Bills/SB/SB100_EN.pdf", "edition": "Senate Bill No. 100 (2003), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.765", "quote": "Upon receipt of the report from the Ombudsman, the Division shall conduct an investigation"},
        {"url": "https://archive.leg.state.nv.us/Session/72nd2003/Bills/SB/SB100_EN.pdf", "edition": "Senate Bill No. 100 (2003), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.765", "quote": "If the parties are unable to resolve the alleged violation with the assistance of the Ombudsman, the Ombudsman shall provide to the Division a report"},
    ],
    "F119": [
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/AB/AB396_EN.pdf", "edition": "Assembly Bill No. 396 (2025), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.785", "quote": "If the Commission or the hearing panel, after notice and hearing, finds that the respondent has committed a violation, the Commission or the hearing panel may take any or all of the following actions"},
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/AB/AB396_EN.pdf", "edition": "Assembly Bill No. 396 (2025), as enrolled; same words in the codified text read 2026-12-22. Matter in square brackets was deleted.", "locator": "NRS 116.785", "quote": "Impose an administrative fine of not more than [$1,000] $5,000 for each violation."},
    ],
    "F120": [
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/SB/SB417_EN.pdf", "edition": "Senate Bill No. 417 (2023), as enrolled; same words in the codified text read 2026-12-22. Matter in square brackets was deleted.", "locator": "NRS 116.760", "quote": "An administrative fine of not more than [$1,000 against] $10,000"},
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/SB/SB417_EN.pdf", "edition": "Senate Bill No. 417 (2023), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.760", "quote": "against any person who knowingly files a false or fraudulent affidavit with the Division"},
    ],
    "F121": [
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/SB/SB182_EN.pdf", "edition": "Senate Bill No. 182 (2009), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.790", "quote": "Require the executive board to hire a community manager who holds a certificate."},
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/SB/SB182_EN.pdf", "edition": "Senate Bill No. 182 (2009), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.790", "quote": "the Commission or the hearing panel may take any or all of the following actions"},
    ],
    "F122": [
        {"url": "https://archive.leg.state.nv.us/Session/72nd2003/Bills/SB/SB100_EN.pdf", "edition": "Senate Bill No. 100 (2003), as enrolled; same words in the codified text read 2026-12-22. Matter in square brackets was deleted.", "locator": "NRS 116.31158", "quote": "Each association shall, at the time it pays the fee required by NRS 116.31155, register with the Ombudsman [for Owners in Common-Interest Communities] on a form prescribed by the Ombudsman."},
    ],
    "F123": [
        {"url": "https://www.leg.state.nv.us/Register/2021Register/R129-21A.pdf", "edition": "Adopted regulation, LCB File No. R129-21; same words in the codified text read 2026-12-22.", "locator": "NAC 116.385", "quote": "any change in the community manager"},
        {"url": "https://www.leg.state.nv.us/Register/2021Register/R129-21A.pdf", "edition": "Adopted regulation, LCB File No. R129-21; same words in the codified text read 2026-12-22.", "locator": "NAC 116.385", "quote": "Submit the form to the Division within 30 days of any such change"},
    ],
    "F125": [
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/SB/SB182_EN.pdf", "edition": "Senate Bill No. 182 (2009), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31155", "quote": "by failing to pay the fees owed by the association or master association within the times established by the Division"},
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/SB/SB182_EN.pdf", "edition": "Senate Bill No. 182 (2009), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31155", "quote": "must equal 10 percent of the amount of the fees owed by the association or master association or $500, whichever amount is less"},
    ],
    "F126": [
        {"url": "https://archive.leg.state.nv.us/Session/77th2013/Bills/AB/AB370_EN.pdf", "edition": "Assembly Bill No. 370 (2013), as enrolled; same words in the codified text read 2026-12-22. Matter in square brackets was deleted.", "locator": "NRS 38.310", "quote": "may be commenced in any court in this State unless the action has been submitted to mediation or [arbitration] , if the parties agree, has been referred to a program"},
        {"url": "https://archive.leg.state.nv.us/Session/80th2019/Bills/AB/AB335_EN.pdf", "edition": "Assembly Bill No. 335 (2019), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 38.310", "quote": "The interpretation, application or enforcement of any covenants, conditions or restrictions applicable to residential property"},
    ],
    "F127": [
        {"url": "https://archive.leg.state.nv.us/Session/77th2013/Bills/AB/AB370_EN.pdf", "edition": "Assembly Bill No. 370 (2013), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 38.320", "quote": "within 30 days after the date of service, file a written answer with the Division"},
    ],
    "F128": [
        {"url": "https://archive.leg.state.nv.us/Session/77th2013/Bills/AB/AB370_EN.pdf", "edition": "Assembly Bill No. 370 (2013), as enrolled; same words in the codified text read 2026-12-22. Matter in square brackets was deleted.", "locator": "NRS 38.330", "quote": "Unless otherwise provided by an agreement of the parties, mediation must be completed within 60 days after the [parties agree to mediation.] filing of the written claim."},
    ],
    "F129": [
        {"url": "https://archive.leg.state.nv.us/Session/77th2013/Bills/AB/AB370_EN.pdf", "edition": "Assembly Bill No. 370 (2013), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 38.330", "quote": "Mediation must not exceed 3 hours, unless the parties agree to an extension of such time."},
    ],
    "F130": [
        {"url": "https://archive.leg.state.nv.us/Session/77th2013/Bills/AB/AB370_EN.pdf", "edition": "Assembly Bill No. 370 (2013), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 38.325", "quote": "Any party may, within 60 days after receiving the written decision and award pursuant to subsection 2, commence a civil action in the proper court concerning the claim."},
    ],
    "F131": [
        {"url": "https://archive.leg.state.nv.us/Session/77th2013/Bills/AB/AB370_EN.pdf", "edition": "Assembly Bill No. 370 (2013), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 38.330", "quote": "Unless the parties agree in writing to binding arbitration, the arbitration is nonbinding."},
    ],
    "F135": [
        {"url": "https://archive.leg.state.nv.us/Session/78th2015/Bills/AB/AB192_EN.pdf", "edition": "Assembly Bill No. 192 (2015), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31032", "quote": "Not later than 60 days after conveyance of 50 percent of the units that may be created to units’ owners other than a declarant, not less than one-third of the members of the executive board must be elected by units’ owners other than the declarant."},
    ],
    "F136": [
        {"url": "https://archive.leg.state.nv.us/Session/78th2015/Bills/AB/AB192_EN.pdf", "edition": "Assembly Bill No. 192 (2015), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31032", "quote": "Less than 1,000 units, not later than 60 days after conveyance of 25 percent of the units that may be created to units’ owners other than a declarant, at least one member and not less than 25 percent of the members of the executive board must be elected by units’ owners other than the declarant."},
    ],
    "F137": [
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/SB/SB183_EN.pdf", "edition": "Senate Bill No. 183 (2009), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31038", "quote": "within 30 days after units’ owners other than the declarant may elect a majority of the members of the executive board, the declarant shall deliver to the association all property of the units’ owners and of the association held by or controlled by"},
    ],
    "F138": [
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/SB/SB183_EN.pdf", "edition": "Senate Bill No. 183 (2009), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31038", "quote": "The declarant shall pay the costs of the ancillary audit."},
    ],
    "F139": [
        {"url": "https://archive.leg.state.nv.us/Session/76th2011/Bills/SB/SB204_EN.pdf", "edition": "Senate Bill No. 204 (2011), as enrolled; same words in the codified text read 2026-12-22. Matter in square brackets was deleted.", "locator": "NRS 116.3105", "quote": "Within 2 years after the executive board elected by the units’ owners pursuant to NRS 116.31034 takes office, [any] the association may terminate without penalty, upon not less than 90 days’ notice to the other party, any of the following if it was entered into before that executive board was elected: (a) Any management [contract,] , maintenance, operations or employment contract"},
    ],
    "F140": [
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/SB/SB121_EN.pdf", "edition": "Senate Bill No. 121 (2025), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.3115", "quote": "Until the association makes an assessment for common expenses, the declarant shall pay all common expenses."},
    ],
    "F141": [
        {"url": "https://archive.leg.state.nv.us/Session/72nd2003/Bills/SB/SB100_EN.pdf", "edition": "Senate Bill No. 100 (2003), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.4108", "quote": "Unless the purchaser has personally inspected the unit, the purchaser may cancel, by written notice, the contract of purchase until midnight of the fifth calendar day following the date of execution of the contract"},
    ],
    "F142": [
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/AB/AB237_EN.pdf", "edition": "Assembly Bill No. 237 (2021), as enrolled; same words in the codified text read 2026-12-22. Matter in square brackets was deleted.", "locator": "NRS 116.4101", "quote": "Neither a public offering statement nor a [certificate of] resale package described in NRS 116.4109 need be prepared or delivered in the case of a:"},
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/AB/AB237_EN.pdf", "edition": "Assembly Bill No. 237 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.4101", "quote": "Disposition by foreclosure or deed in lieu of foreclosure"},
    ],
    "F143": [
        {"url": "https://archive.leg.state.nv.us/Session/76th2011/Bills/SB/SB204_EN.pdf", "edition": "Senate Bill No. 204 (2011), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.2105", "quote": "A description of any developmental rights and other special declarant’s rights reserved by the declarant, together with a legally sufficient description of the real estate to which each of those rights"},
        {"url": "https://archive.leg.state.nv.us/Session/76th2011/Bills/SB/SB204_EN.pdf", "edition": "Senate Bill No. 204 (2011), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.2105", "quote": "applies, and a time limit within which each of those rights must be exercised"},
    ],
    "F145": [
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/SB/SB183_EN.pdf", "edition": "Senate Bill No. 183 (2009), as enrolled; same words in the codified text read 2026-12-22. Matter in square brackets was deleted.", "locator": "NRS 116.31038", "quote": "A complete study of the reserves of the association, conducted by a person who [holds a permit to conduct such a study issued] is registered as a reserve study specialist pursuant to chapter 116A of NRS."},
    ],
    "F146": [
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/AB/AB204_EN.pdf", "edition": "Assembly Bill No. 204 (2009), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31151", "quote": "not less than 30 days or more than 60 days before the beginning of the fiscal year of the association, prepare and distribute to each unit’s owner a copy of: (a) The budget for the daily operation of the association."},
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/AB/AB204_EN.pdf", "edition": "Assembly Bill No. 204 (2009), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31151", "quote": "the executive board may distribute to each unit’s owner a summary of those budgets"},
    ],
    "F147": [
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/AB/AB204_EN.pdf", "edition": "Assembly Bill No. 204 (2009), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31151", "quote": "shall set a date for a meeting of the units’ owners to consider ratification of the proposed budget not less than 14 days or more than 30 days after the mailing of the summaries"},
    ],
    "F148": [
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/AB/AB204_EN.pdf", "edition": "Assembly Bill No. 204 (2009), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31151", "quote": "Unless at that meeting a majority of all units’ owners, or any larger vote specified in the declaration, reject the proposed budget, the proposed budget is ratified, whether or not a quorum is present."},
    ],
    "F149": [
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/AB/AB204_EN.pdf", "edition": "Assembly Bill No. 204 (2009), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31151", "quote": "If the proposed budget is rejected, the periodic budget last ratified by the units’ owners must be continued until such time as the units’ owners ratify a subsequent budget proposed by the executive board."},
    ],
    "F150": [
        {"url": "https://archive.leg.state.nv.us/Session/76th2011/Bills/SB/SB89_EN.pdf", "edition": "Senate Bill No. 89 (2011), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31144", "quote": "If the annual budget of the association is $150,000 or more, cause the financial statement of the association to be audited by an independent certified public accountant every fiscal year."},
    ],
    "F151": [
        {"url": "https://archive.leg.state.nv.us/Session/76th2011/Bills/SB/SB89_EN.pdf", "edition": "Senate Bill No. 89 (2011), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31144", "quote": "If the annual budget of the association is $75,000 or more but less than $150,000, cause the financial statement of the association to be reviewed by an independent certified public accountant every fiscal year."},
    ],
    "F152": [
        {"url": "https://archive.leg.state.nv.us/Session/76th2011/Bills/SB/SB89_EN.pdf", "edition": "Senate Bill No. 89 (2011), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31144", "quote": "If the annual budget of the association is $45,000 or more but less than $75,000, cause the financial statement of the association to be reviewed by an independent certified public accountant during the year immediately preceding the year in which a study of the reserves of the association is to be conducted"},
    ],
    "F153": [
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/AB/AB311_EN.pdf", "edition": "Assembly Bill No. 311 (2009), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31144", "quote": "if, within 180 days before the end of the fiscal year, 15 percent of the total number of voting members of the association submit a written request for such an audit"},
    ],
    "F155": [
        {"url": "https://www.leg.state.nv.us/Register/2013Register/R050-13A.pdf", "edition": "Adopted regulation, LCB File No. R050-13; same words in the codified text read 2026-12-22. Matter in square brackets was deleted.", "locator": "NAC 116.451", "quote": "Be prepared [on a full] using accrual basis"},
        {"url": "https://www.leg.state.nv.us/Register/2013Register/R050-13A.pdf", "edition": "Adopted regulation, LCB File No. R050-13; same words in the codified text read 2026-12-22.", "locator": "NAC 116.451", "quote": "accounting in accordance with generally accepted accounting principles."},
        {"url": "https://www.leg.state.nv.us/Register/2013Register/R050-13A.pdf", "edition": "Adopted regulation, LCB File No. R050-13; same words in the codified text read 2026-12-22.", "locator": "NAC 116.451", "quote": "interim financial statements of an association"},
    ],
    "F156": [
        {"url": "https://www.leg.state.nv.us/Register/2013Register/R050-13A.pdf", "edition": "Adopted regulation, LCB File No. R050-13; same words in the codified text read 2026-12-22.", "locator": "NAC 116.451", "quote": "Be distributed monthly, promptly upon completion, to the treasurer of the association, the community manager if the association is professionally managed and each member of the executive board."},
    ],
    "F157": [
        {"url": "https://archive.leg.state.nv.us/Session/79th2017/Bills/SB/SB195_EN.pdf", "edition": "Senate Bill No. 195 (2017), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31083", "quote": "At least once every quarter, and not less than once every 100 days, unless the declaration or bylaws of the association impose more stringent standards, the executive board shall review, at a minimum, the following financial information at one of its meetings: (a) A current year-to-date financial statement of the association"},
        {"url": "https://archive.leg.state.nv.us/Session/79th2017/Bills/SB/SB195_EN.pdf", "edition": "Senate Bill No. 195 (2017), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31083", "quote": "A current reconciliation of the operating account of the association"},
    ],
    "F158": [
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/AB/AB309_EN.pdf", "edition": "Assembly Bill No. 309 (2023), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31153", "quote": "money in the operating account of an association may not be withdrawn without the signatures of at least one member of the executive board or one officer of the association and a member of the executive board, an officer of the association or the community manager"},
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/AB/AB309_EN.pdf", "edition": "Assembly Bill No. 309 (2023), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31153", "quote": "Make automatic payments for utilities"},
    ],
    "F159": [
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/AB/AB350_EN.pdf", "edition": "Assembly Bill No. 350 (2009), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116A.640", "quote": "Intentionally apply a payment of an assessment from a unit’s owner towards any fine, fee or other charge that is due."},
    ],
    "F160": [
        {"url": "https://www.govinfo.gov/content/pkg/USCODE-2023-title26/pdf/USCODE-2023-title26-subtitleA-chap1-subchapF-partVII-sec528.pdf", "edition": "United States Code, 2023 edition", "locator": "26 U.S.C. 528(c)(1)(B)", "quote": "60 percent or more of the gross income of such organization for the taxable year consists solely of amounts received as membership dues, fees, or assessments"},
    ],
    "F161": [
        {"url": "https://www.govinfo.gov/content/pkg/USCODE-2023-title26/pdf/USCODE-2023-title26-subtitleA-chap1-subchapF-partVII-sec528.pdf", "edition": "United States Code, 2023 edition", "locator": "26 U.S.C. 528(c)(1)(C)", "quote": "90 percent or more of the expenditures of the organization for the taxable year are expenditures for the acquisition, construction, management, maintenance, and care of association property"},
    ],
    "F162": [
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/SB/SB121_EN.pdf", "edition": "Senate Bill No. 121 (2025), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.3115", "quote": "Any assessment for common expenses or installment thereof that is 60 days or more past due bears interest at a rate equal to"},
    ],
    "F163": [
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/SB/SB121_EN.pdf", "edition": "Senate Bill No. 121 (2025), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.3115", "quote": "bears interest at a rate equal to the prime rate at the largest bank in Nevada as ascertained by the Commissioner of Financial Institutions on January 1 or July 1, as the case may be, immediately preceding the date the assessment becomes past due, plus 2 percent"},
    ],
    "F164": [
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/SB/SB121_EN.pdf", "edition": "Senate Bill No. 121 (2025), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.3115", "quote": "Any common expense associated with the maintenance, repair, restoration or replacement of a limited common element must be assessed against the units to which that limited common element is assigned"},
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/SB/SB121_EN.pdf", "edition": "Senate Bill No. 121 (2025), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.3115", "quote": "Except as otherwise provided in the governing documents:"},
    ],
    "F165": [
        {"url": "https://archive.leg.state.nv.us/Session/76th2011/Bills/SB/SB204_EN.pdf", "edition": "Senate Bill No. 204 (2011), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.3115", "quote": "is caused by the willful misconduct or gross negligence of any unit’s owner, tenant or invitee of a unit’s owner or tenant, the association may assess that expense exclusively against his or her unit"},
    ],
    "F166": [
        {"url": "https://www.red.nv.gov/siteassets/cic/publications/CIC_Manual.pdf", "edition": "Nevada Real Estate Division, CIC Educational Manual, revised 01/13/2020; checked against current NRS 116 on 2026-12-22", "locator": "Division CIC Educational Manual, funds of the association", "quote": "Unless otherwise provided in the declaration, any surplus funds of the association remaining after payment of or provision for common expenses and any prepayment of reserves must be paid to the units’ owners in proportion to their liabilities for common expenses, or credited to them to reduce their future assessments"},
    ],
    "F168": [
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/AB/AB350_EN.pdf", "edition": "Assembly Bill No. 350 (2009), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116A.630", "quote": "Maintain and invest association funds in a financial institution whose accounts are insured by the Federal Deposit Insurance Corporation, National Credit Union Share Insurance Fund, Securities Investor Protection Corporation, or a private insurer approved pursuant to NRS"},
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/AB/AB350_EN.pdf", "edition": "Assembly Bill No. 350 (2009), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116A.630", "quote": "or in government securities that are backed by the full faith and credit of the United States Government"},
    ],
    "F169": [
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/AB/AB237_EN.pdf", "edition": "Assembly Bill No. 237 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.3116", "quote": "Recording of the declaration constitutes record notice and perfection of the lien. No further recordation of any claim of lien for assessment under this section is required."},
    ],
    "F170": [
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/AB/AB237_EN.pdf", "edition": "Assembly Bill No. 237 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.3116", "quote": "A lien under this section is prior to all security interests described in paragraph (b) of subsection 2 to the extent of:"},
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/AB/AB237_EN.pdf", "edition": "Assembly Bill No. 237 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.3116", "quote": "would have become due in the absence of acceleration during the 9 months immediately preceding the date on which the notice of default and election to sell is recorded"},
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/AB/AB237_EN.pdf", "edition": "Assembly Bill No. 237 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.3116", "quote": "require a shorter period of priority for the lien"},
    ],
    "F171": [
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/AB/AB237_EN.pdf", "edition": "Assembly Bill No. 237 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.3116", "quote": "A lien for unpaid assessments is extinguished unless a notice of default and election to sell is recorded as required by paragraph (b) of subsection 1 of NRS 116.31162, or judicial proceedings to enforce the lien are instituted, within 3 years after the full amount of the assessments becomes due."},
    ],
    "F172": [
        {"url": "https://archive.leg.state.nv.us/Session/78th2015/Bills/SB/SB306_EN.pdf", "edition": "Senate Bill No. 306 (2015), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31162", "quote": "Not less than 30 days after mailing"},
        {"url": "https://archive.leg.state.nv.us/Session/78th2015/Bills/SB/SB306_EN.pdf", "edition": "Senate Bill No. 306 (2015), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31162", "quote": "the notice of delinquent assessment pursuant to paragraph (a), the association or other person conducting the sale has executed and caused to be recorded"},
        {"url": "https://archive.leg.state.nv.us/Session/78th2015/Bills/SB/SB306_EN.pdf", "edition": "Senate Bill No. 306 (2015), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31162", "quote": "a notice of default and election to sell the unit to satisfy the lien"},
    ],
    "F173": [
        {"url": "https://archive.leg.state.nv.us/Session/79th2017/Bills/SB/SB33_EN.pdf", "edition": "Senate Bill No. 33 (2017), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31162", "quote": "Not earlier than 60 days after the obligation becomes past due, the association mails"},
        {"url": "https://archive.leg.state.nv.us/Session/79th2017/Bills/SB/SB33_EN.pdf", "edition": "Senate Bill No. 33 (2017), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31162", "quote": "A schedule of the fees that may be charged if the unit’s owner fails to pay the past due obligation; (2) A proposed repayment plan"},
    ],
    "F174": [
        {"url": "https://archive.leg.state.nv.us/Session/78th2015/Bills/SB/SB306_EN.pdf", "edition": "Senate Bill No. 306 (2015), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31166", "quote": "The unit’s owner whose interest in the unit was extinguished, the holder of the recorded security interest on the unit or a successor in interest of those persons may redeem the property at any time within 60 days after the sale by paying"},
    ],
    "F176": [
        {"url": "https://archive.leg.state.nv.us/Session/79th2017/Bills/SB/SB33_EN.pdf", "edition": "Senate Bill No. 33 (2017), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.311625", "quote": "shall not initiate the foreclosure of a lien by sale during any period that the servicemember is on active duty or deployment or for a period of 1 year immediately following the end of such active duty or deployment"},
        {"url": "https://archive.leg.state.nv.us/Session/79th2017/Bills/SB/SB33_EN.pdf", "edition": "Senate Bill No. 33 (2017), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.311625", "quote": "or ordered by a court of competent jurisdiction"},
    ],
    "F177": [
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/AB/AB237_EN.pdf", "edition": "Assembly Bill No. 237 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.3116", "quote": "The statement must be furnished within 10 business days after receipt of the request"},
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/AB/AB237_EN.pdf", "edition": "Assembly Bill No. 237 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.3116", "quote": "The association, upon written request, shall furnish to a unit’s owner a statement setting forth the amount of unpaid assessments against the unit"},
    ],
    "F178": [
        {"url": "https://archive.leg.state.nv.us/Session/76th2011/Bills/AB/AB545_EN.pdf", "edition": "Assembly Bill No. 545 (2011), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31152", "quote": "At least once every 5 years, cause to be conducted a study of the reserves required to repair, replace and restore the major components of the common elements"},
    ],
    "F179": [
        {"url": "https://archive.leg.state.nv.us/Session/76th2011/Bills/AB/AB545_EN.pdf", "edition": "Assembly Bill No. 545 (2011), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31152", "quote": "that the association is obligated to maintain, repair, replace or restore which have a remaining useful life of less than 30 years"},
    ],
    "F180": [
        {"url": "https://archive.leg.state.nv.us/Session/76th2011/Bills/AB/AB545_EN.pdf", "edition": "Assembly Bill No. 545 (2011), as enrolled; same words in the codified text read 2026-12-22. Matter in square brackets was deleted.", "locator": "NRS 116.31152", "quote": "If the common-interest community contains 20 or fewer units and is located in a county whose population is [50,000 or less,] less than 55,000, the study of the reserves required by subsection 1 may be conducted by any person whom the executive board deems qualified to conduct the study."},
    ],
    "F181": [
        {"url": "https://archive.leg.state.nv.us/Session/76th2011/Bills/AB/AB545_EN.pdf", "edition": "Assembly Bill No. 545 (2011), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31152", "quote": "must be submitted to the Division not later than 45 days after the date that the executive board adopts the results of the study"},
    ],
    "F183": [
        {"url": "https://archive.leg.state.nv.us/Session/76th2011/Bills/AB/AB545_EN.pdf", "edition": "Assembly Bill No. 545 (2011), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31152", "quote": "At least annually, review the results of that study to determine whether those reserves are sufficient"},
    ],
    "F184": [
        {"url": "https://www.leg.state.nv.us/Register/2025Register/R091-25A.pdf", "edition": "Adopted regulation, LCB File No. R091-25, PDF of December 3, 2026.", "locator": "NAC 116.425", "quote": "A 30-year schedule which shows:"},
        {"url": "https://www.leg.state.nv.us/Register/2025Register/R091-25A.pdf", "edition": "Adopted regulation, LCB File No. R091-25, PDF of December 3, 2026.", "locator": "NAC 116.425", "quote": "The projected ending balance of the reserve fund"},
    ],
    "F185": [
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/AB/AB204_EN.pdf", "edition": "Assembly Bill No. 204 (2009), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31151", "quote": "A statement as to whether the executive board has determined or anticipates that the levy of one or more special assessments will be necessary to repair, replace or restore any major component of the common elements"},
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/AB/AB204_EN.pdf", "edition": "Assembly Bill No. 204 (2009), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31151", "quote": "or to provide adequate funding for the reserves designated for that purpose"},
    ],
    "F186": [
        {"url": "https://www.leg.state.nv.us/Register/2025Register/R091-25A.pdf", "edition": "Adopted regulation, LCB File No. R091-25, PDF of December 3, 2026.", "locator": "NAC 116.425", "quote": "Without using the funds from the operating accounts or without special or reserve assessments, except for occurrences that are a result of unforeseen catastrophic events."},
    ],
    "F187": [
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/SB/SB121_EN.pdf", "edition": "Senate Bill No. 121 (2025), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.3115", "quote": "The reserves may be used only for those purposes, including, without limitation, repairing, replacing and restoring roofs, roads and sidewalks, and must not be used for daily maintenance."},
    ],
    "F188": [
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/AB/AB309_EN.pdf", "edition": "Assembly Bill No. 309 (2023), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31153", "quote": "may not be withdrawn without the signatures of at least two members of the executive board or the signatures of at least one member of the executive board and one officer of the association who is not a member of the executive board"},
    ],
    "F189": [
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/AB/AB350_EN.pdf", "edition": "Assembly Bill No. 350 (2009), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116A.640", "quote": "Be a signer on a withdrawal from a reserve account of a client."},
    ],
    "F190": [
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/SB/SB121_EN.pdf", "edition": "Senate Bill No. 121 (2025), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.3115", "quote": "Notwithstanding any provision of the governing documents to the contrary, to establish adequate reserves pursuant to this paragraph, including, without limitation, to establish or carry out a funding plan, the executive board may, without seeking or obtaining the approval of the units’ owners, impose any necessary and reasonable assessments against the units"},
    ],
    "F191": [
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/SB/SB121_EN.pdf", "edition": "Senate Bill No. 121 (2025), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.3115", "quote": "Any such assessments imposed by the executive board must be based on the study of the reserves of the association"},
    ],
    "F193": [
        {"url": "https://archive.leg.state.nv.us/Session/78th2015/Bills/AB/AB238_EN.pdf", "edition": "Assembly Bill No. 238 (2015), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31086", "quote": "The association must, whenever reasonably possible, solicit at least three bids if the association project is expected to cost: (1) In a common-interest community that consists of less than 1,000 units, 3 percent or more of the annual budget of the association"},
    ],
    "F194": [
        {"url": "https://archive.leg.state.nv.us/Session/78th2015/Bills/AB/AB238_EN.pdf", "edition": "Assembly Bill No. 238 (2015), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31086", "quote": "In a common-interest community that consists of 1,000 or more units, 1 percent or more of the annual budget of the association"},
        {"url": "https://archive.leg.state.nv.us/Session/78th2015/Bills/AB/AB238_EN.pdf", "edition": "Assembly Bill No. 238 (2015), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31086", "quote": "solicit at least three bids if the association project is expected to cost:"},
    ],
    "F195": [
        {"url": "https://archive.leg.state.nv.us/Session/78th2015/Bills/AB/AB238_EN.pdf", "edition": "Assembly Bill No. 238 (2015), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31086", "quote": "The bids must be opened and read aloud during a meeting of the executive board."},
    ],
    "F196": [
        {"url": "https://archive.leg.state.nv.us/Session/78th2015/Bills/AB/AB238_EN.pdf", "edition": "Assembly Bill No. 238 (2015), as enrolled; same words in the codified text read 2026-12-22. Matter in square brackets was deleted.", "locator": "NRS 116.31086", "quote": "which involves the provision of professional services to the association [.] , including, without limitation, accounting, engineering and legal services"},
    ],
    "F197": [
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/AB/AB237_EN.pdf", "edition": "Assembly Bill No. 237 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.3102", "quote": "Any contract between the association and a private entity for the furnishing of goods or services must not include a provision granting the private entity the right of first refusal with respect to extension or renewal of the contract."},
    ],
    "F199": [
        {"url": "https://www.leg.state.nv.us/Register/2025Register/R091-25A.pdf", "edition": "Adopted regulation, LCB File No. R091-25, PDF of December 3, 2026.", "locator": "NAC 116A.325", "quote": "A management agreement may:"},
        {"url": "https://www.leg.state.nv.us/Register/2025Register/R091-25A.pdf", "edition": "Adopted regulation, LCB File No. R091-25, PDF of December 3, 2026.", "locator": "NAC 116A.325", "quote": "Provide for mandatory binding arbitration"},
    ],
    "F200": [
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/SB/SB68_EN.pdf", "edition": "Senate Bill No. 68 (2009), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31073", "quote": "the association is responsible for the maintenance, repair, restoration and replacement of any security wall which is located within the common-interest community"},
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/SB/SB68_EN.pdf", "edition": "Senate Bill No. 68 (2009), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31073", "quote": "The provisions of this section do not apply if the governing documents provide that a unit’s owner or an entity other than the association is responsible"},
    ],
    "F203": [
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/SB/SB114_EN.pdf", "edition": "Senate Bill No. 114 (2009), as enrolled; same words in the codified text read 2026-12-22. Matter in square brackets was deleted.", "locator": "NRS 111.239", "quote": "which [significantly] decreases the efficiency or performance of the system by more than 10 percent of the amount that was originally specified for the system"},
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/SB/SB114_EN.pdf", "edition": "Senate Bill No. 114 (2009), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 111.239", "quote": "and which does not allow for the use of an alternative system at a substantially comparable cost"},
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/AB/AB478_EN.pdf", "edition": "Assembly Bill No. 478 (2025), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 111.239", "quote": "is void and unenforceable"},
    ],
    "F204": [
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/SB/SB182_EN.pdf", "edition": "Senate Bill No. 182 (2009), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.330", "quote": "Before installing drought tolerant landscaping, the unit’s owner must submit a detailed description or plans for the drought tolerant landscaping for architectural review and approval in accordance with the procedures, if any, set forth in the governing documents"},
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/SB/SB182_EN.pdf", "edition": "Senate Bill No. 182 (2009), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.330", "quote": "the governing documents must not unreasonably deny or"},
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/SB/SB182_EN.pdf", "edition": "Senate Bill No. 182 (2009), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.330", "quote": "withhold approval for the installation of drought tolerant landscaping"},
    ],
    "F206": [
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/AB/AB376_EN.pdf", "edition": "Assembly Bill No. 376 (2025), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.3113", "quote": "after application of any deductibles, must be not less than 80 percent of the actual cash value of the insured property"},
    ],
    "F208": [
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/AB/AB376_EN.pdf", "edition": "Assembly Bill No. 376 (2025), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.3113", "quote": "in a minimum aggregate amount of not less than $1,000,000 naming the association as the owner and the named insured"},
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/AB/AB376_EN.pdf", "edition": "Assembly Bill No. 376 (2025), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.3113", "quote": "Directors and officers insurance that is a nonprofit organization errors and omissions policy"},
    ],
    "F210": [
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/AB/AB376_EN.pdf", "edition": "Assembly Bill No. 376 (2025), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.3113", "quote": "must include the units, but need not include improvements and betterments installed by units’ owners"},
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/AB/AB376_EN.pdf", "edition": "Assembly Bill No. 376 (2025), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.3113", "quote": "in the case of a building that contains units divided by horizontal boundaries described in the declaration, or vertical boundaries that comprise common walls between units"},
    ],
    "F212": [
        {"url": "https://archive.leg.state.nv.us/Session/76th2011/Bills/SB/SB204_EN.pdf", "edition": "Senate Bill No. 204 (2011), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31133", "quote": "there is other insurance in the name of a unit’s owner covering the same risk covered by the policy, the association’s policy provides primary insurance"},
    ],
    "F213": [
        {"url": "https://archive.leg.state.nv.us/Session/76th2011/Bills/SB/SB204_EN.pdf", "edition": "Senate Bill No. 204 (2011), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31135", "quote": "Eighty percent of the units’ owners, including every owner of a unit or assigned limited common element that will not be rebuilt, vote not to rebuild."},
    ],
    "F214": [
        {"url": "https://archive.leg.state.nv.us/Session/76th2011/Bills/SB/SB204_EN.pdf", "edition": "Senate Bill No. 204 (2011), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31135", "quote": "The cost of repair or replacement in excess of insurance proceeds , deductibles and reserves is a common expense."},
    ],
    "F215": [
        {"url": "https://archive.leg.state.nv.us/Session/76th2011/Bills/SB/SB204_EN.pdf", "edition": "Senate Bill No. 204 (2011), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31133", "quote": "The insurer issuing the policy may not cancel or refuse to renew it until 30 days after notice of the proposed cancellation or nonrenewal has been mailed to the association"},
    ],
    "F216": [
        {"url": "https://archive.leg.state.nv.us/Session/76th2011/Bills/SB/SB204_EN.pdf", "edition": "Senate Bill No. 204 (2011), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31133", "quote": "the proceeds for that loss are payable to any insurance trustee designated for that purpose, or otherwise to the association, and not to any holder of a security interest"},
    ],
    "F217": [
        {"url": "https://archive.leg.state.nv.us/Session/76th2011/Bills/SB/SB204_EN.pdf", "edition": "Senate Bill No. 204 (2011), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.3111", "quote": "an action arising out of the condition or use of the common elements, may be maintained only against the association and not against any unit’s owner"},
    ],
    "F218": [
        {"url": "https://archive.leg.state.nv.us/Session/76th2011/Bills/SB/SB204_EN.pdf", "edition": "Senate Bill No. 204 (2011), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31037", "quote": "the association shall indemnify the member for his or her losses or claims, and undertake all costs of defense, unless it is proven that the member acted with willful or wanton misfeasance or with gross negligence"},
    ],
    "F219": [
        {"url": "https://archive.leg.state.nv.us/Session/80th2019/Bills/SB/SB382_EN.pdf", "edition": "Senate Bill No. 382 (2019), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31088", "quote": "the association may commence a civil action only upon a vote or written agreement of the owners of units to which at least a majority of the votes of the members of the association are allocated"},
        {"url": "https://archive.leg.state.nv.us/Session/80th2019/Bills/SB/SB382_EN.pdf", "edition": "Senate Bill No. 382 (2019), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31088", "quote": "The provisions of this subsection do not apply to a civil action that is commenced:"},
    ],
    "F220": [
        {"url": "https://archive.leg.state.nv.us/Session/80th2019/Bills/AB/AB421_EN.pdf", "edition": "Assembly Bill No. 421 (2019), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 40.645", "quote": "Must give written notice by certified mail, return receipt requested, to the contractor"},
        {"url": "https://archive.leg.state.nv.us/Session/80th2019/Bills/AB/AB421_EN.pdf", "edition": "Assembly Bill No. 421 (2019), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 40.645", "quote": "before a claimant commences an action or amends a complaint to add a cause of action for a constructional defect"},
    ],
    "F221": [
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/AB/AB237_EN.pdf", "edition": "Assembly Bill No. 237 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.3102", "quote": "The association may not institute, defend or intervene in litigation or in arbitration, mediation or administrative proceedings in its own name on behalf of itself or units’ owners with respect to an action for a constructional defect pursuant to NRS 40.600 to 40.695, inclusive, unless the action pertains to: (1) Common elements; (2) Any portion of the common-interest community that the association owns; or (3) Any portion of the common-interest community that the association does not own but has an obligation to maintain, repair, insure or replace"},
    ],
    "F223": [
        {"url": "https://archive.leg.state.nv.us/Session/80th2019/Bills/AB/AB421_EN.pdf", "edition": "Assembly Bill No. 421 (2019), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 40.645", "quote": "If a notice is sent on behalf of a homeowners’ association, the statement required by this paragraph must be signed under penalty of perjury by a member of the executive board or an officer of the homeowners’ association."},
    ],
    "F224": [
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/SB/SB72_EN.pdf", "edition": "Senate Bill No. 72 (2021), as enrolled; same words in the codified text read 2026-12-22. Matter in square brackets was deleted.", "locator": "NRS 116.31031", "quote": "the amount of the fine must not exceed $100 for each violation or a total amount of $1,000 [, whichever is less.] per hearing against each unit’s owner or tenant or invitee of the unit’s owner or tenant"},
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/SB/SB72_EN.pdf", "edition": "Senate Bill No. 72 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31031", "quote": "If the violation does not pose an imminent threat of causing a substantial adverse effect on the health, safety or welfare"},
    ],
    "F225": [
        {"url": "https://archive.leg.state.nv.us/Session/77th2013/Bills/SB/SB130_EN.pdf", "edition": "Senate Bill No. 130 (2013), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31031", "quote": "Not less than 30 days before the alleged violation, the unit’s owner and, if different, the person against whom the fine will be imposed had been provided with written notice of the applicable provisions of the governing documents"},
    ],
    "F226": [
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/SB/SB72_EN.pdf", "edition": "Senate Bill No. 72 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31031", "quote": "the violation is not cured within 14 days, or within any longer period that may be established by the executive board, the violation shall be deemed a continuing violation"},
    ],
    "F227": [
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/SB/SB72_EN.pdf", "edition": "Senate Bill No. 72 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31031", "quote": "the executive board may impose an additional fine for the violation , in an amount that does not exceed the amount of the original fine, for each 7-day period or portion thereof that the violation is not cured"},
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/SB/SB72_EN.pdf", "edition": "Senate Bill No. 72 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31031", "quote": "without the notice and an opportunity to be heard"},
    ],
    "F228": [
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/SB/SB183_EN.pdf", "edition": "Senate Bill No. 183 (2009), as enrolled; same words in the codified text read 2026-12-22. Matter in square brackets was deleted.", "locator": "NRS 116.310315", "quote": "the association [: 1. Shall, in the books and records of the association, account for the fine separately from any assessment, fee or other charge; and 2. Shall not apply, in whole or in part, any payment made by the unit’s owner for any assessment, fee or other charge toward the payment of the outstanding balance of the fine or any costs of collecting the fine, unless the unit’s owner provides written authorization which directs the association to apply the payment made by the unit’s owner in such a manner.] shall establish a compliance account to account for the fine, which must be separate from any account established for assessments"},
    ],
    "F229": [
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/SB/SB72_EN.pdf", "edition": "Senate Bill No. 72 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31031", "quote": "Any past due fine must not bear interest"},
    ],
    "F230": [
        {"url": "https://archive.leg.state.nv.us/Session/79th2017/Bills/SB/SB33_EN.pdf", "edition": "Senate Bill No. 33 (2017), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31162", "quote": "The association may not foreclose a lien by sale based on a fine or penalty for a violation of the governing documents of the association unless: (a) The violation poses an imminent threat of causing a substantial adverse effect on the health, safety or welfare of the units’ owners or residents of the common-interest community; or (b) The penalty is imposed for failure to adhere to a schedule required pursuant to NRS 116.310305."},
    ],
    "F231": [
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/SB/SB72_EN.pdf", "edition": "Senate Bill No. 72 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31031", "quote": "If the governing documents so provide, the executive board may appoint a committee, with not less than three members, to conduct hearings on alleged violations and to impose fines"},
    ],
    "F232": [
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/SB/SB72_EN.pdf", "edition": "Senate Bill No. 72 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31031", "quote": "A member of the executive board shall not participate in any hearing or cast any vote relating to a fine imposed pursuant to subsection 1 if the member has not paid all assessments which are due to the association by the member."},
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/SB/SB72_EN.pdf", "edition": "Senate Bill No. 72 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31031", "quote": "Casts a vote in violation of this subsection, the vote is void."},
    ],
    "F233": [
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/SB/SB72_EN.pdf", "edition": "Senate Bill No. 72 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31085", "quote": "Is entitled to attend all portions of the hearing related to the alleged violation, including, without limitation, the presentation of evidence and the testimony of witnesses"},
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/SB/SB72_EN.pdf", "edition": "Senate Bill No. 72 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31085", "quote": "Is not entitled to attend the deliberations of the executive board"},
    ],
    "F234": [
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/SB/SB72_EN.pdf", "edition": "Senate Bill No. 72 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31031", "quote": "The executive board must hold a hearing before it may impose the fine, unless the fine is paid before the hearing"},
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/SB/SB72_EN.pdf", "edition": "Senate Bill No. 72 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31031", "quote": "Executes a written waiver of the right to the hearing; or (b) Fails to appear at the hearing after being provided with proper notice"},
    ],
    "F235": [
        {"url": "https://archive.leg.state.nv.us/Session/76th2011/Bills/SB/SB204_EN.pdf", "edition": "Senate Bill No. 204 (2011), as enrolled; same words in the codified text read 2026-12-22. Matter in square brackets was deleted.", "locator": "NRS 116.310305", "quote": "The [maximum amount of the] right to assess and collect a construction penalty [and the schedule are] is set forth in: (1) The declaration; (2) Another document related to the common-interest community that is recorded before the date on which the unit’s owner acquired title to the unit; or (3) A contract between the unit’s owner and the association"},
    ],
    "F237": [
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/SB/SB72_EN.pdf", "edition": "Senate Bill No. 72 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31085", "quote": "Discuss the alleged failure of a unit’s owner to adhere to a schedule required pursuant to NRS 116.310305 if the alleged failure may subject the unit’s owner to a construction penalty."},
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/SB/SB72_EN.pdf", "edition": "Senate Bill No. 72 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31085", "quote": "An executive board may meet in executive session only to:"},
    ],
    "F240": [
        {"url": "https://archive.leg.state.nv.us/Session/81st2021/Bills/AB/AB301_EN.pdf", "edition": "Assembly Bill No. 301 (2021), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.3102", "quote": "An association may not direct the removal of a vehicle parked on property owned or leased by the association solely because the registration of the vehicle is expired."},
    ],
    "F242": [
        {"url": "https://archive.leg.state.nv.us/Session/80th2019/Bills/AB/AB421_EN.pdf", "edition": "Assembly Bill No. 421 (2019), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.310312", "quote": "On which the owner has failed to pay assessments for more than 60 days."},
    ],
    "F243": [
        {"url": "https://archive.leg.state.nv.us/Session/80th2019/Bills/AB/AB421_EN.pdf", "edition": "Assembly Bill No. 421 (2019), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.310312", "quote": "the association has provided the unit’s owner with notice and an opportunity for a hearing in the manner provided in NRS 116.31031"},
        {"url": "https://archive.leg.state.nv.us/Session/80th2019/Bills/AB/AB421_EN.pdf", "edition": "Assembly Bill No. 421 (2019), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.310312", "quote": "Maintain the exterior of the unit in accordance with the standards set forth in the governing documents"},
    ],
    "F245": [
        {"url": "https://www.red.nv.gov/siteassets/cic/publications/CIC_Manual.pdf", "edition": "Nevada Real Estate Division, CIC Educational Manual, revised 01/13/2020; checked against current NRS 116 on 2026-12-22", "locator": "Division CIC Educational Manual, personal profit", "quote": "A member of an executive board who has a member of his or her household or any person related by blood, adoption or marriage within the third degree of consanguinity or affinity who stands to gain any personal profit or compensation of any kind from a matter before the executive board shall disclose the matter to the executive board before voting on any such matter."},
    ],
    "F246": [
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/SB/SB182_EN.pdf", "edition": "Senate Bill No. 182 (2009), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31187", "quote": "Otherwise accept any commission, personal profit or compensation of any kind from the association for providing financing, goods or services to the association."},
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/SB/SB182_EN.pdf", "edition": "Senate Bill No. 182 (2009), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31187", "quote": "The provisions of this section do not prohibit a declarant"},
    ],
    "F247": [
        {"url": "https://archive.leg.state.nv.us/Session/75th2009/Bills/AB/AB350_EN.pdf", "edition": "Assembly Bill No. 350 (2009), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31185", "quote": "which total more than the amount established by the Commission by regulation, not to exceed $100 per year per such attorney, law firm or vendor"},
    ],
    "F248": [
        {"url": "https://www.leg.state.nv.us/Register/2005Register/R205-05A.pdf", "edition": "Adopted regulation, LCB File No. R205-05; same words in the codified text read 2026-12-22.", "locator": "NAC 116.480", "quote": "for inclusion in the annual distribution of the budgets a statement of any gifts, incentives, gratuities, rewards or other items of value which exceed $15 received"},
    ],
    "F250": [
        {"url": "https://www.leg.state.nv.us/Register/2007Register/R186-07A.pdf", "edition": "Adopted regulation, LCB File No. R186-07; same words in the codified text read 2026-12-22.", "locator": "NAC 116.484", "quote": "Any prepaid tuition for an approved class within the State for members of an executive board, officers of an association, community managers or employees of the community manager"},
        {"url": "https://www.leg.state.nv.us/Register/2007Register/R186-07A.pdf", "edition": "Adopted regulation, LCB File No. R186-07; same words in the codified text read 2026-12-22.", "locator": "NAC 116.484", "quote": "the term “gifts, incentives, gratuities, rewards or other items of value” does not include:"},
    ],
    "F253": [
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/AB/AB309_EN.pdf", "edition": "Assembly Bill No. 309 (2023), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31034", "quote": "a candidate shall not be deemed to be in “good standing” if the candidate has any unpaid and past due assessments or construction penalties"},
    ],
    "F254": [
        {"url": "https://archive.leg.state.nv.us/Session/82nd2023/Bills/AB/AB309_EN.pdf", "edition": "Assembly Bill No. 309 (2023), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NRS 116.31034", "quote": "the candidate’s campaign may be limited to 90 days before the date that ballots are required to be returned to the association"},
    ],
    "F257": [
        {"url": "https://www.leg.state.nv.us/Register/2025Register/R091-25A.pdf", "edition": "Adopted regulation, LCB File No. R091-25, PDF of December 3, 2026.", "locator": "NAC 116A.350", "quote": "within 12 working days after he or she receives the allegations"},
        {"url": "https://www.leg.state.nv.us/Register/2025Register/R091-25A.pdf", "edition": "Adopted regulation, LCB File No. R091-25, PDF of December 3, 2026.", "locator": "NAC 116A.350", "quote": "acknowledge and respond in writing to"},
    ],
    "F259": [
        {"url": "https://www.leg.state.nv.us/Register/2025Register/R091-25A.pdf", "edition": "Adopted regulation, LCB File No. R091-25, PDF of December 3, 2026.", "locator": "NAC 116A.325", "quote": "shall, within 30 days after such termination or assignment, transfer possession of all books, records and other papers of the client"},
    ],
    "F260": [
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/SB/SB121_EN.pdf", "edition": "Senate Bill No. 121 (2025), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NAC 116A.325", "quote": "transfer possession of all books, records and other papers of the client to the succeeding community manager"},
        {"url": "https://archive.leg.state.nv.us/Session/83rd2025/Bills/SB/SB121_EN.pdf", "edition": "Senate Bill No. 121 (2025), as enrolled; same words in the codified text read 2026-12-22.", "locator": "NAC 116A.325", "quote": "regardless of any unpaid fees or charges to the community manager or management company"},
    ],
    "F261": [
        {"url": "https://www.leg.state.nv.us/Register/2025Register/R091-25A.pdf", "edition": "Adopted regulation, LCB File No. R091-25, PDF of December 3, 2026.", "locator": "NAC 116A.325", "quote": "Acknowledge that all records and books of the client are the property of the client, with the exception of any proprietary information and software belonging to the community manager"},
    ],
}
