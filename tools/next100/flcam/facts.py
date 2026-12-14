"""Fact sheet for the Florida Community Association Manager (CAM) exam. Source tags are the
sections and tags of sources.md. Florida Statutes are the 2026 text."""

# (segment, topic, [(type, fact, source tag), ...])
GROUPS = [
    # (a) State and federal laws, governing documents, corporation law (20%)
    ("LAW", "CAM licence and practice", [
        ("rule", "In Florida, managing a community association for pay needs a CAM licence when the association has more than 10 units or an annual budget over $100,000.", "468 s. 468.431(2)"),
        ("role", "A person who does only clerical or ministerial work under the direct supervision of a licensed CAM does not need a CAM licence.", "468 s. 468.431(2)"),
        ("condition", "A management firm's licence is canceled automatically for any time when none of its individual CAM licences is in force.", "468 s. 468.432(2)(f)"),
        ("number", "A person whose CAM licence is revoked may not own, work for or direct a management firm for 10 years after the revocation.", "468 s. 468.432(2)(h)"),
        ("number", "A CAM must update his or her online DBPR licensure account within 30 days after a change in the firm or the associations he or she serves as onsite manager.", "468 s. 468.432(3)"),
        ("rule", "The only change a CAM may make to association records is correcting minutes as directed at the meeting that approves them.", "61E14-2.001(3)(c)"),
        ("number", "A CAM under contract must attend in person at least one board or member meeting of the association each year.", "468 s. 468.4334(3)(a)"),
        ("number", "A CAM must tell the association and its members within 14 business days after a change to the manager's contact details, hours or duties.", "468 s. 468.4334(3)(b)"),
        ("number", "A CAM who manages a homeowners' association must complete at least 5 hours of HOA continuing education every two years, 3 of them on recordkeeping.", "468 s. 468.4337; 61E14-4.001(4)"),
    ]),
    ("LAW", "conflicts of interest", [
        ("number", "If an association receives a bid over $2,500 for non-management goods or services that is a CAM conflict of interest, it must seek bids from other providers.", "468 s. 468.4335(2)"),
        ("number", "A contract with a CAM or management firm that has a disclosed conflict of interest needs the votes of two-thirds of the directors present.", "468 s. 468.4335(3)"),
        ("definition", "Under the CAM conflict-of-interest law, a relative is anyone within the third degree of blood or marriage.", "468 s. 468.4335(5)"),
        ("rule", "When a board finds a CAM conflict violation and ends the management contract, it owes only the reasonable value of services so far and no termination fee.", "468 s. 468.4335(4)"),
        ("condition", "A conflict already disclosed in a current management contract does not need a new notice and vote during that contract's term.", "468 s. 468.4335(3)"),
    ]),
    ("LAW", "governing documents and owner inquiries", [
        ("rule", "If condominium bylaws give no amendment method, they may be amended with the approval of two-thirds of the voting interests.", "718 s. 718.112(2)(j)1"),
        ("rule", "Unless the documents or law say otherwise, an HOA's governing documents are amended by the vote of two-thirds of the voting interests.", "720 s. 720.306(1)(b)"),
        ("rule", "An amendment to condominium articles or bylaws is valid only when recorded with the book and page of each declaration on its first page.", "718 s. 718.112(1)(b)"),
        ("number", "A condominium board must answer a unit owner's written inquiry sent by certified mail within 30 days after receiving it.", "718 s. 718.112(2)(a)2"),
        ("number", "When a condominium board asks a lawyer about an owner's certified-mail inquiry, it must give a substantive answer within 60 days of receiving the inquiry.", "718 s. 718.112(2)(a)2"),
        ("rule", "A condominium board that fails to answer an owner's inquiry on time cannot recover attorney fees in later disputes arising from it.", "718 s. 718.112(2)(a)2"),
    ]),
    ("LAW", "official records", [
        ("number", "Condominium minutes of board, committee and owner meetings must be kept permanently.", "718 s. 718.111(12)(a)6 and (b)"),
        ("number", "Most condominium official records must be kept in Florida for at least 7 years.", "718 s. 718.111(12)(b)"),
        ("number", "A condominium must keep bids for work for at least 1 year after receiving them.", "718 s. 718.111(12)(a)"),
        ("number", "A condominium must keep a structural integrity reserve study for at least 15 years after it is completed.", "718 s. 718.111(12)(a)"),
        ("number", "Condominium records must be made available within 10 working days of a written request, within 45 miles or in the same county.", "718 s. 718.111(12)(b)"),
        ("number", "An HOA must keep ballots, sign-in sheets and proxies for at least 1 year after the vote.", "720 s. 720.303(4)"),
        ("number", "An HOA with 100 or more parcels must post its key documents on a website or app.", "720 s. 720.303(4)"),
        ("number", "A non-timeshare condominium of 25 or more units must post its key documents on a website or app.", "718 s. 718.111(12)"),
    ]),
    ("LAW", "fair housing", [
        ("number", "Florida's 55-and-older housing exemption needs at least 80% of occupied units to have at least one resident aged 55 or older.", "760 s. 760.29"),
        ("rule", "Under Florida's Fair Housing Act, reasonable changes to premises for a disabled resident are made at that resident's expense.", "760 s. 760.23(9)(a)"),
    ]),
    ("LAW", "not-for-profit corporation law", [
        ("number", "Under Florida's not-for-profit law, a board quorum is a majority of the number of directors set in the articles or bylaws, unless they set another number.", "617 s. 617.0824(1)"),
        ("number", "Articles of a Florida not-for-profit corporation may set a board quorum below a majority, but not below one-third of the directors.", "617 s. 617.0824(2)"),
        ("rule", "A director present when a not-for-profit board acts is deemed to assent unless he or she objects at the start of the meeting, or promptly on arriving, or votes against or abstains.", "617 s. 617.0824(4)"),
        ("rule", "A Florida not-for-profit director may rely on reports from officers, lawyers and accountants he or she reasonably believes competent.", "617 s. 617.0830(4)-(5)"),
    ]),

    # (b) Noticing and conducting meetings (25%)
    ("MTG", "board meetings", [
        ("number", "In a residential condominium of more than 10 units, the board must meet at least once each quarter.", "718 s. 718.112(2)(c)"),
        ("number", "At least four board meetings a year in a condominium of more than 10 units must include time for owners to ask the board questions.", "718 s. 718.112(2)(c)"),
        ("number", "Notice of a condominium board meeting must be posted on the property at least 48 continuous hours before it, except in an emergency.", "718 s. 718.112(2)(c)1"),
        ("number", "Notice of a condominium board meeting about a nonemergency special assessment must be mailed or delivered and posted at least 14 days before.", "718 s. 718.112(2)(c)1"),
        ("number", "An item not on a condominium board meeting notice may be taken up in an emergency only by a vote of a majority plus one of the board.", "718 s. 718.112(2)(c)1"),
        ("number", "When 20% of condominium voting interests petition, the board must place the item on an agenda within 60 days.", "718 s. 718.112(2)(c)1"),
        ("rule", "Condominium and HOA directors may discuss by e-mail but may not vote by e-mail.", "718 s. 718.112(2)(c); 720 s. 720.303(2)"),
        ("rule", "A condominium board meeting with the association's lawyer about pending litigation may be closed to owners.", "718 s. 718.112(2)(c)5"),
        ("rule", "A condominium board meeting held by video conference must be recorded, and the recording kept as an official record.", "718 s. 718.112(2)(c)1"),
        ("number", "If an HOA does not post a board meeting notice in the community, it must mail or deliver the notice at least 7 days before the meeting.", "720 s. 720.303(2)"),
        ("rule", "HOA directors may not vote by proxy or secret ballot at board meetings, except secret ballots to elect officers.", "720 s. 720.303(2)"),
        ("rule", "A condominium director's written agreement with an action taken at a meeting he or she missed does not count as a vote or toward a quorum.", "718 s. 718.112(2)(b)4"),
    ]),
    ("MTG", "member meetings and quorum", [
        ("number", "Unless the bylaws set a lower number, a quorum at a condominium owners' meeting is a majority of the voting interests.", "718 s. 718.112(2)(b)1"),
        ("number", "Unless the bylaws set a lower number, a quorum at an HOA members' meeting is 30% of the total voting interests.", "720 s. 720.306(1)(a)"),
        ("number", "Notice of a condominium annual meeting must be sent at least 14 days before and posted on the property for at least 14 continuous days.", "718 s. 718.112(2)(d)4"),
        ("number", "If condominium bylaws do not name a location, the annual meeting must be within 15 miles of the property or in the same county.", "718 s. 718.112(2)(d)1"),
        ("rule", "If a condominium annual meeting is held by video conference, a quorum of the board must be at the physical location owners can attend.", "718 s. 718.112(2)(d)2"),
        ("number", "Unless the bylaws say otherwise, HOA members must get notice of a membership meeting at least 14 days before it.", "720 s. 720.306(5)"),
        ("rule", "Unless law or the documents require it, notice of an HOA annual meeting need not describe its purpose.", "720 s. 720.306(5)"),
        ("rule", "The person who gives notice of a condominium owners' meeting must provide an affidavit or postal certificate of mailing for the official records.", "718 s. 718.112(2)(d)4"),
    ]),
    ("MTG", "proxies and voting", [
        ("rule", "Owners in a residential condominium may not vote by general proxy on matters that need a limited proxy, such as waiving reserves.", "718 s. 718.112(2)(b)2"),
        ("number", "A condominium proxy is valid only for its meeting and lawful adjournments, and never for more than 90 days after the first meeting date.", "718 s. 718.112(2)(b)3"),
        ("rule", "Proxies may not be used to elect the board of a residential condominium.", "718 s. 718.112(2)(b)2 and (d)5"),
        ("rule", "Both limited and general proxies may be counted to make a quorum at a condominium owners' meeting.", "718 s. 718.112(2)(b)2"),
        ("rule", "A unit owned by the condominium association itself does not count for a quorum or any vote.", "718 s. 718.112(2)(b)2"),
        ("rule", "In a condominium, only the units that pay for a reserve may vote on waiving or reducing that reserve.", "718 s. 718.112(2)(f)5"),
    ]),
    ("MTG", "elections and directors", [
        ("number", "A condominium must send the first notice of an election at least 60 days before it.", "718 s. 718.112(2)(d)5.a"),
        ("number", "A person who wants to run for a condominium board must give written notice at least 40 days before the election.", "718 s. 718.112(2)(d)5.a"),
        ("number", "The second condominium election notice and ballot go out no fewer than 14 and no more than 34 days before the election.", "718 s. 718.112(2)(d)5.a"),
        ("number", "A condominium candidate's information sheet must reach the association at least 35 days before the election.", "718 s. 718.112(2)(d)5.a"),
        ("number", "A condominium election has no quorum, but at least 20% of eligible voters must cast ballots for it to be valid.", "718 s. 718.112(2)(d)5.a"),
        ("number", "A condominium director may not serve more than 8 consecutive years unless two-thirds of the votes cast approve or there are not enough candidates.", "718 s. 718.112(2)(d)3"),
        ("condition", "A condominium owner who is behind on any assessment is not eligible to be a board candidate.", "718 s. 718.112(2)(d)3"),
        ("number", "A person convicted of a felony may join a condominium board only after his or her civil rights have been restored for at least 5 years.", "718 s. 718.112(2)(d)3"),
        ("number", "A new condominium director must file the education certificate within 1 year before or 90 days after election or appointment.", "718 s. 718.112(2)(d)5.b"),
        ("number", "A condominium director's written certification and education certificate stay valid for 7 years of uninterrupted service.", "718 s. 718.112(2)(d)5.b"),
        ("number", "A challenge to a condominium or HOA election must be started within 60 days after the results are announced.", "718 s. 718.112(2)(d)5.c; 720 s. 720.306(9)"),
        ("condition", "No condominium election is needed when the number of candidates is equal to or less than the number of vacancies.", "718 s. 718.112(2)(d)3"),
        ("rule", "An HOA director who does not file the education certificate on time is suspended from the board until he or she complies.", "720 s. 720.3033(1)(b)"),
        ("number", "A director of an HOA with fewer than 2,500 parcels must complete at least 4 hours of continuing education each year.", "720 s. 720.3033(1)(a)"),
    ]),
    ("MTG", "recall", [
        ("number", "A condominium director can be recalled with or without cause by a majority of all the voting interests.", "718 s. 718.112(2)(l)"),
        ("number", "Ten percent of condominium voting interests may call a special meeting to recall directors.", "718 s. 718.112(2)(l)"),
        ("rule", "Notice of a condominium recall meeting may not be given by electronic transmission.", "718 s. 718.112(2)(l); (2)(d)7"),
        ("number", "After a condominium recall vote, the board must notice and hold a meeting within 5 full business days.", "718 s. 718.112(2)(l)1"),
        ("number", "A recalled condominium director must turn over association records and property within 10 full business days.", "718 s. 718.112(2)(l)1"),
    ]),

    # (c) Budgets and finances (25%)
    ("BUD", "budget adoption", [
        ("number", "A condominium must deliver notice of the budget meeting and a copy of the proposed budget at least 14 days before the meeting.", "718 s. 718.112(2)(e)1"),
        ("number", "A condominium board must adopt the annual budget at least 14 days before the fiscal year starts.", "718 s. 718.112(2)(f)1"),
        ("condition", "If a condominium board fails a second time to adopt the budget on time, the prior year's budget stays in effect until a new one is adopted.", "718 s. 718.112(2)(f)1"),
        ("number", "If a proposed condominium budget needs assessments over 115% of last year's, the board must also propose a substitute budget.", "718 s. 718.112(2)(e)2.a"),
        ("rule", "The 115% test for a condominium budget leaves out required reserves and insurance premiums.", "718 s. 718.112(2)(e)2.b"),
        ("rule", "A substitute condominium budget is adopted by a majority of all voting interests.", "718 s. 718.112(2)(e)2.a"),
        ("number", "Condominium assessments must be made against units at least quarterly.", "718 s. 718.112(2)(i)"),
        ("rule", "An HOA budget must show separately every fee the association pays for recreational amenities.", "720 s. 720.303(6)(a)"),
        ("rule", "Required condominium reserves must be in the proposed budget and cannot be waived before that budget is mailed to owners.", "61B-22.003(1)(d)"),
        ("rule", "If a required expense category does not apply, the condominium budget still lists it, marked not applicable.", "61B-22.003(1)(d)"),
    ]),
    ("BUD", "reserves", [
        ("rule", "A condominium budget must reserve for roof replacement, painting and pavement resurfacing whatever their cost.", "718 s. 718.112(2)(f)2.a"),
        ("rule", "Owners of a condominium not required to have a SIRS may waive or reduce reserves by a majority of the total voting interests.", "718 s. 718.112(2)(f)2.b"),
        ("rule", "Using condominium reserves for another purpose needs advance approval by a majority of all the total voting interests.", "718 s. 718.112(2)(f)3"),
        ("condition", "If a condominium meeting to waive reserves fails to reach a quorum or a result, the reserves in the budget take effect.", "718 s. 718.112(2)(f)2.f"),
        ("number", "Straight-line reserve funding is replacement cost minus the current reserve balance, divided by remaining useful life.", "61B-22.005(3)(c)"),
        ("rule", "A pooled reserve must keep the starting balance plus projected inflows at or above projected outflows over the assets' remaining lives.", "61B-22.005(3)(d)"),
        ("rule", "A condominium board may switch between straight-line and pooled reserve accounting without an owner vote.", "61B-22.005(3)(e); 718 s. 718.112(2)(f)4"),
        ("number", "When owners pay operating and reserve assessments together, the reserve part must move to the reserve account within 30 calendar days.", "61B-22.005(2)"),
        ("number", "A special assessment, line of credit or loan to fund SIRS reserves needs a majority vote of the total voting interests.", "718 s. 718.112(2)(f)2.c(I)"),
        ("rule", "An HOA budget may include reserves but is not required to unless reserves have been established under the statute or the documents.", "720 s. 720.303(6)(b)"),
        ("rule", "Reserve funds may be commingled with operating funds only for investment, and the account may never fall below the reserve amount.", "718 s. 718.111(14)"),
    ]),
    ("BUD", "structural integrity reserve study", [
        ("number", "A condominium must have a SIRS at least every 10 years for each building three habitable stories or higher.", "718 s. 718.112(2)(g)1"),
        ("role", "A SIRS must be done or verified by a licensed engineer or architect, or a certified reserve specialist or professional reserve analyst.", "718 s. 718.112(2)(g)3.a"),
        ("number", "Within 45 days after receiving a SIRS, the condominium must give each owner a copy or a notice that it is available.", "718 s. 718.112(2)(g)11"),
        ("rule", "A SIRS funding plan must at least keep the reserve cash balance above zero every budget year.", "718 s. 718.112(2)(g)4.a"),
        ("rule", "Each condominium officer or director must sign an affidavit acknowledging receipt of the completed SIRS.", "718 s. 718.112(2)(g)10"),
    ]),
    ("BUD", "financial reporting", [
        ("number", "A Florida condominium or HOA must complete its annual financial report within 90 days after the fiscal year ends.", "718 s. 718.111(13); 720 s. 720.303(7)"),
        ("number", "A condominium must deliver the financial report, or notice of it, within 21 days of completion and no later than 180 days after year end.", "718 s. 718.111(13)"),
        ("number", "An HOA must provide its financial report, or notice of it, no later than 120 days after the fiscal year ends.", "720 s. 720.303(7)"),
        ("number", "A condominium or HOA with annual revenues of $150,000 to under $300,000 must prepare compiled financial statements.", "718 s. 718.111(13)(a)1; 720 s. 720.303(7)(a)1"),
        ("number", "A condominium or HOA with annual revenues of $300,000 to under $500,000 must prepare reviewed financial statements.", "718 s. 718.111(13)(a)2; 720 s. 720.303(7)(a)2"),
        ("number", "A condominium or HOA with annual revenues of $500,000 or more must prepare audited financial statements.", "718 s. 718.111(13)(a)3; 720 s. 720.303(7)(a)3"),
        ("number", "An HOA with at least 1,000 parcels must prepare audited financial statements whatever its revenue.", "720 s. 720.303(7)"),
        ("rule", "A condominium may prepare a higher level of financial report than required without an owner vote.", "718 s. 718.111(13)(c)"),
        ("condition", "A condominium owner vote for a lower level of financial report covers only that fiscal year and cannot be used two years in a row.", "718 s. 718.111(13)(d)"),
    ]),
    ("BUD", "assessments and collections", [
        ("number", "If the declaration sets no rate, unpaid condominium or HOA assessments bear interest at 18% a year.", "718 s. 718.116(3); 720 s. 720.3085(3)"),
        ("number", "If the documents allow, a late fee may be up to the greater of $25 or 5% of each late installment.", "718 s. 718.116(3); 720 s. 720.3085(3)(a)"),
        ("sequence", "A payment on a delinquent account is applied to interest first, then the late fee, then collection costs and attorney fees, then the assessment.", "718 s. 718.116(3); 720 s. 720.3085(3)(b)"),
        ("number", "A condominium claim of lien expires 1 year after recording unless an action to enforce it is started.", "718 s. 718.116(5)(b)"),
        ("number", "A condominium must give a unit owner written notice at least 45 days before filing to foreclose its assessment lien.", "718 s. 718.116(6)(b)"),
        ("number", "A condominium must issue an estoppel certificate within 10 business days after a written or electronic request.", "718 s. 718.116(8)"),
        ("number", "A condominium estoppel certificate sent by hand or e-mail is effective for 30 days, and one sent by regular mail for 35 days.", "718 s. 718.116(8)(b)"),
        ("condition", "If a condominium misses the estoppel certificate deadline, it may not charge a fee for that certificate.", "718 s. 718.116(8)(d)"),
        ("number", "After an owner records a notice of contest of an HOA lien, the association has 90 days to sue or the lien is void.", "720 s. 720.3085(1)(b)"),
        ("condition", "Accelerated condominium assessments become due on the date the claim of lien is filed.", "718 s. 718.112(2)(i)"),
    ]),
    ("BUD", "federal tax filing", [
        ("number", "To file Form 1120-H, at least 60% of an association's gross income must be exempt function income such as owner assessments.", "IRS 1120-H, Who may file"),
        ("number", "To file Form 1120-H, at least 90% of an association's expenses must be for acquiring, building, managing or maintaining association property.", "IRS 1120-H, Who may file"),
        ("number", "Taxable income of a condominium or residential association filing Form 1120-H is taxed at a flat 30%.", "IRS 1120-H, Tax rate"),
        ("rule", "An association elects Form 1120-H treatment separately for each tax year by filing the form.", "IRS 1120-H, Election"),
    ]),

    # (d) Insurance (12%)
    ("INS", "condominium property insurance", [
        ("number", "A condominium's replacement cost for property insurance must be set by an independent appraisal or update at least every 3 years.", "718 s. 718.111(11)(a)2"),
        ("rule", "The condominium's property policy must exclude floor, wall and ceiling coverings, appliances, water heaters, cabinets and countertops inside a unit.", "718 s. 718.111(11)(f)3"),
        ("rule", "A condominium board sets insurance deductibles at a meeting noticed like a budget meeting.", "718 s. 718.111(11)(c)3"),
        ("rule", "Condominium deductibles may be based on available funds, including reserves, or on predetermined assessment authority.", "718 s. 718.111(11)(c)2"),
        ("rule", "Under Florida condominium law, property insurance deductibles and damage above coverage are common expenses unless an exception applies.", "718 s. 718.111(11)(j)"),
        ("condition", "A unit owner pays for repairs not covered by insurance when the damage was caused by his or her negligence or that of tenants or guests.", "718 s. 718.111(11)(j)1"),
        ("condition", "The association need not pay for a loss the owner knew of but reported only after the association's claim was settled.", "718 s. 718.111(11)(j)4"),
        ("rule", "The association does not pay to rebuild an owner-installed improvement that benefits only that one unit.", "718 s. 718.111(11)(n)"),
        ("rule", "A unit owner may do reconstruction work after a loss only with the board's prior written consent.", "718 s. 718.111(11)(g)1"),
        ("number", "A condominium may opt out of the statutory split of repair costs by a majority of the total voting interests, effective when recorded.", "718 s. 718.111(11)(k) and (m)"),
    ]),
    ("INS", "fidelity coverage", [
        ("rule", "A condominium's fidelity bond must cover the most money that will be in the custody of the association or its manager at one time.", "718 s. 718.111(11)(h)"),
        ("role", "Condominium fidelity coverage must include everyone who signs checks, plus the president, secretary and treasurer.", "718 s. 718.111(11)(h)"),
        ("role", "The condominium association, not the bonded person, pays the cost of fidelity bonding.", "718 s. 718.111(11)(h)"),
    ]),
    ("INS", "unit owner coverage", [
        ("number", "A Florida condominium unit owner's policy must include at least $2,000 of loss assessment coverage.", "627 s. 627.714(1)"),
    ]),
    ("INS", "flood insurance", [
        ("number", "An NFIP condominium association policy avoids a coinsurance penalty by insuring to the lesser of 80% of replacement cost or the NFIP maximum.", "FEMA IS-1104, RCBAP Section VII"),
        ("rule", "NFIP coinsurance on the condominium association policy applies to building coverage only, not contents.", "FEMA IS-1104, RCBAP Section VII"),
    ]),

    # (e) Management and maintenance (18%)
    ("MGT", "contracts and bids", [
        ("number", "A condominium must get competitive bids for a contract costing more than 5% of its total annual budget, including reserves.", "718 s. 718.3026(1)"),
        ("rule", "A condominium that gets competitive bids is not required to accept the lowest bid.", "718 s. 718.3026(1)"),
        ("role", "Contracts with the association's attorney, accountant, engineer or community association manager are exempt from condominium bidding.", "718 s. 718.3026(2)(a)"),
        ("condition", "Condominium bidding does not apply if the vendor is the only source of supply within the county.", "718 s. 718.3026(2)(c)"),
        ("number", "A condominium of 10 or fewer units may opt out of the bidding law by a two-thirds vote of unit owners.", "718 s. 718.3026"),
        ("rule", "A condominium maintenance or management contract must state the minimum number of personnel the contractor will provide.", "718 s. 718.3025(1)(d)"),
        ("rule", "Any service not stated on the face of a condominium management contract cannot be enforced.", "718 s. 718.3025(3)"),
        ("rule", "A condominium's management company may not buy a unit at a foreclosure sale of the association's assessment lien.", "718 s. 718.3025(5)"),
        ("condition", "A management contract may indemnify a CAM for ordinary negligence on the board's instructions, but never for gross negligence.", "468 s. 468.4334(2)"),
    ]),
    ("MGT", "milestone inspections", [
        ("number", "By default a condominium building three habitable stories or higher needs a milestone inspection by December 31 of the year it turns 30. Local circumstances can require one at age 25.", "553 s. 553.899(3)(a)-(b)"),
        ("number", "After the first milestone inspection, a condominium building needs another every 10 years.", "553 s. 553.899(3)(a)"),
        ("number", "Phase one of a milestone inspection must be done within 180 days after the owners get the local agency's notice.", "553 s. 553.899(6)"),
        ("condition", "Phase two of a milestone inspection is needed only if phase one finds substantial structural deterioration.", "553 s. 553.899(7)"),
        ("number", "Repairs for substantial structural deterioration must begin within 365 days after the local agency receives the phase two report, subject to earlier local deadlines.", "553 s. 553.899(11)"),
        ("number", "A condominium must tell owners within 14 days after the local agency's written notice that a milestone inspection is required.", "718 s. 718.112(2)(h)"),
    ]),
    ("MGT", "emergency powers", [
        ("rule", "In a declared emergency, a condominium board may levy special assessments without an owner vote.", "718 s. 718.1265(1)(l)"),
        ("rule", "In a declared emergency, a condominium board may borrow and pledge association assets without owner approval to fund emergency repairs.", "718 s. 718.1265(1)(m)"),
        ("rule", "In a declared emergency, a condominium board may hire work an owner is responsible for and collect the cost through its lien.", "718 s. 718.1265(1)(k)"),
        ("rule", "During a declared emergency with a local evacuation order, the association is immune from liability for injuries arising from refusal to comply with a board-required evacuation.", "718 s. 718.1265(1)(h)"),
    ]),
    ("MGT", "fines and suspensions", [
        ("number", "A condominium fine may not exceed $100 per violation or $1,000 in total for a continuing violation.", "718 s. 718.303(3)"),
        ("number", "Before a fine or suspension, the owner must get at least 14 days' written notice and a chance for a hearing before a committee.", "718 s. 718.303(3)(b); 720 s. 720.305(2)(b)"),
        ("role", "A fining committee must have at least three members who are not officers, directors or employees of the association, or the spouse, parent, child, brother or sister of one.", "718 s. 718.303(3)(b); 720 s. 720.305(2)(b)"),
        ("role", "The fining committee only confirms or rejects the fine the board proposed.", "718 s. 718.303(3)(b); 720 s. 720.305(2)(c)"),
        ("number", "An HOA fine hearing must be held within 90 days after the notice is issued.", "720 s. 720.305(2)(b)"),
        ("number", "An HOA fine of less than $1,000 cannot become a lien on the parcel.", "720 s. 720.305(2)(a)"),
        ("number", "A condominium may suspend an owner's use of common facilities when a fee or fine is more than 90 days delinquent.", "718 s. 718.303(4)"),
        ("number", "A condominium may suspend an owner's voting rights for a debt over $1,000 that is more than 90 days delinquent.", "718 s. 718.303(5)"),
        ("number", "A condominium must warn an owner at least 90 days before an election that his or her voting rights may be suspended for nonpayment.", "718 s. 718.303(5)"),
    ]),
]

FACTS = []
TOPICS = {}
# Ids cut by the fact gate (2026-12-10). Numbering skips them so the other ids keep their numbers.
_RETIRED = {"F006", "F007", "F012", "F034", "F035", "F036", "F045", "F066", "F100", "F111",
            "F114", "F140", "F151", "F156", "F157", "F160", "F172", "F177"}
_n = 0
for _seg, _topic, _rows in GROUPS:
    for _typ, _text, _tag in _rows:
        _n += 1
        while f"F{_n:03d}" in _RETIRED:
            _n += 1
        _id = f"F{_n:03d}"
        FACTS.append((_id, _seg, _typ, _text, _tag))
        TOPICS[_id] = _topic
