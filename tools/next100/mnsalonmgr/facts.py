"""Minnesota Salon Manager. PSI outline, page 32. Citations are to Minnesota law."""

FACTS = [
    # General information
    ("F001", "GEN", "definition", "The Minnesota statutory definition of hairstyling includes using and styling extensions and wigs but excludes cutting hair.", "Minn. Stat. 155A.23 subd. 19"),
    ("F002", "GEN", "condition", "A facility providing threading alone needs no salon license, and incidental tweezing or trimming with scissors still counts as threading.", "Minn. Stat. 155A.23 subd. 13 and 155A.29 subd. 6"),
    ("F003", "GEN", "rule", "Cosmetologists may color a wig while the client wears it.", "Minn. R. 2105.0105 subp. 1(B)"),
    ("F004", "GEN", "condition", "An esthetician can tint lashes, but a license limited to eyelash technology does not cover tinting.", "Minn. R. 2105.0105 subps. 2(E) and 4"),
    ("F005", "GEN", "rule", "Under Minnesota Rule 2105.0105 subpart 3(E), nail technicians may massage the lower arms and legs in conjunction with a nail technology service.", "Minn. R. 2105.0105 subp. 3(E)"),
    ("F006", "GEN", "role", "Microcurrent skin care is an advanced practice esthetic service outside a cosmetologist's ordinary scope.", "Minn. R. 2105.0105 subps. 1 and 5(B)"),

    ("F007", "GEN", "number", "Renewing an active salon manager license requires eight approved continuing education hours in the preceding three years, split evenly between core and professional practice.", "Minn. R. 2105.0200 subp. 2(A) and Minn. Stat. 155A.271 subd. 1(a)-(c)"),
    ("F008", "GEN", "rule", "The manager's core hours include one hour of state law and rules and three hours on health, safety and infection control.", "Minn. R. 2105.0200 subp. 2(A)(1)"),
    ("F010", "GEN", "number", "A practitioner must keep proof of continuing education for four years after each class.", "Minn. R. 2105.0200 subp. 5(B) and Minn. Stat. 155A.271 subd. 3"),
    ("F011", "GEN", "rule", "In the renewal year the salon license expires at the end of its original licensing month, while a manager's individual license expires at the end of the manager's birth month.", "Minn. Stat. 155A.25 subd. 4 and Minn. R. 2105.0520(A)-(B)"),
    ("F012", "GEN", "role", "The salon owner and designated licensed salon manager share responsibility for renewing the salon license.", "Minn. R. 2105.0330 subp. 2"),
    ("F013", "GEN", "condition", "Without a renewed license at expiration the salon must close until licensed, and after six months without a complete renewal application it must apply for a new license.", "Minn. R. 2105.0330 subp. 7(B)-(C)"),

    ("F014", "GEN", "rule", "Suite-style premises can operate under one license covering every suite or with a separate salon license for each suite.", "Minn. R. 2105.0397 subp. 1"),
    ("F015", "GEN", "condition", "In a private residence the salon must have a permanent solid floor-to-ceiling partition from the living quarters and any connecting door must stay closed.", "Minn. R. 2105.0393(C) and Minn. Stat. 155A.29 subd. 3a"),
    ("F017", "GEN", "condition", "A nursing home salon must have a salon license if it also serves residents' visiting family members.", "Minn. R. 2105.0410 subp. 1(A)-(B)"),
    ("F018", "GEN", "rule", "Hours worked under a homebound service permit do not count toward licensed salon hours needed for other licenses.", "Minn. R. 2105.0410 subp. 3(F)"),

    # Manager responsibilities
    ("F019", "MGR", "condition", "A franchise advertising multiple locations may use the shared brand name in place of the full assumed name on each salon license.", "Minn. R. 2105.0110(B)"),
    ("F020", "MGR", "rule", "A salon ad naming a practitioner must give at least the first name shown on that person's license.", "Minn. R. 2105.0110(B)"),
    ("F021", "MGR", "condition", "A space renter advertising a business name without the renter's full licensed name must immediately follow each use in the ad with 'at' and the salon's licensed name.", "Minn. R. 2105.0110(D) and 2105.0397 subp. 7"),
    ("F022", "MGR", "rule", "A practitioner may not add qualifiers such as 'master' or 'certified' to a board license title.", "Minn. R. 2105.0110(E) and Minn. Stat. 155A.23 subd. 14"),

    ("F024", "MGR", "condition", "One DLSM can cover multiple salons only if their open hours do not overlap and the salons or DLSM attest in writing to each salon's hours to the board.", "Minn. R. 2105.0305(C)"),
    ("F025", "MGR", "sequence", "A DLSM's resignation takes effect when the board first receives either the written resignation notice or the change form.", "Minn. R. 2105.0305(D)"),
    ("F026", "MGR", "condition", "A DLSM may also be a designated school manager only for a one-person salon that never opens during school class or clinic hours.", "Minn. R. 2105.0305(F)"),
    ("F027", "MGR", "role", "A salon registers only one DLSM even if it employs other managers, who may handle business management without practitioner licenses.", "Minn. R. 2105.0390(B)"),
    ("F028", "MGR", "rule", "The owner and DLSM remain responsible for compliance even when absent, including the work of practitioners who are not employees.", "Minn. R. 2105.0305(E) and 2105.0390(A)"),
    ("F029", "MGR", "condition", "Infection control rules cover items on salon premises that could be used for regulated services even when reserved for personal use.", "Minn. R. 2105.0375 subp. 1"),

    ("F030", "MGR", "rule", "The owner and DLSM must keep licensed employees' time records on the salon premises and provide them to the licensee or board on written request.", "Minn. R. 2105.0390(C)"),
    ("F031", "MGR", "condition", "A salon must give renters a way to record hours as they work but need not ensure that each renter uses it.", "Minn. R. 2105.0390(D)"),
    ("F032", "MGR", "number", "A salon must keep each space renter's work time records for four years.", "Minn. R. 2105.0390(D)"),
    ("F033", "MGR", "rule", "A practitioner returning from retired status must renew the original license as though no retired license had been issued, with no new renewal fee if the retired license remains current.", "Minn. R. 2105.0205(B)"),
    ("F034", "MGR", "condition", "A salon may cover a renter under its professional liability policy or ensure the renter continuously carries separate coverage.", "Minn. R. 2105.0322 subp. 4(B)"),

    ("F035", "MGR", "condition", "Adding adjoining space to an existing salon needs no report to the board, though building codes and permit requirements still apply.", "Minn. R. 2105.0322 subp. 5a"),
    ("F036", "MGR", "condition", "A mobile salon changing vehicles must get the new vehicle licensed before operating in it.", "Minn. R. 2105.0322 subp. 6"),
    ("F038", "MGR", "condition", "A buyer has 60 days to obtain a new salon license if the existing one is current at sale, but must wait for licensure before opening if it was already expired.", "Minn. R. 2105.0322 subp. 8"),
    ("F039", "MGR", "number", "When the DLSM leaves, the owner must notify the board in writing within ten business days and the salon has 60 days from the change to register a replacement.", "Minn. R. 2105.0322 subp. 10"),

    # Practice requirements
    ("F040", "PRC", "condition", "Unless local rules or covenants bar the sign, a home salon displays its licensed name at the driveway entrance and a commercial salon at its primary entrance.", "Minn. R. 2105.0360 subp. 1"),
    ("F041", "PRC", "number", "An outlet may serve more than two items only through a UL-listed power strip with a circuit breaker plugged directly into the outlet.", "Minn. R. 2105.0360 subp. 5(A)-(B)"),
    ("F042", "PRC", "condition", "A shampoo bowl can serve as the designated sink only in a salon with one practitioner, and a restroom sink cannot serve that purpose.", "Minn. R. 2105.0360 subp. 6(B)"),
    ("F043", "PRC", "rule", "At least one designated sink must be immediately beside a disinfecting area with room for the salon's wet disinfectant containers.", "Minn. R. 2105.0360 subp. 6(D)"),
    ("F044", "PRC", "number", "A work area without a sink needs hand sanitizer containing at least 60 percent alcohol in a dispenser that is wall-mounted or always visible.", "Minn. R. 2105.0360 subp. 6(F)"),
    ("F045", "PRC", "condition", "A restroom in an adjacent common area can meet the salon's restroom requirement.", "Minn. R. 2105.0360 subp. 6a(A)"),
    ("F046", "PRC", "rule", "If a salon lacks an exhaust system, the HVAC thermostat fan switch must stay on throughout business hours.", "Minn. R. 2105.0360 subp. 7"),

    ("F047", "PRC", "rule", "Paper or electronic safety data sheets for products containing hazardous chemicals must be available at all times to all salon personnel and licensees.", "Minn. R. 2105.0370(B)(1)"),
    ("F048", "PRC", "number", "At least every 12 months the salon must inform all practicing licensees of hazardous product health effects and specific exposure precautions.", "Minn. R. 2105.0370(B)(2)"),
    ("F049", "PRC", "condition", "In a suite salon licensed by the business leasing out the suites, safety data sheets may be in the individual suites or a central accessible location.", "Minn. R. 2105.0397 subps. 1 and 6"),
    ("F050", "PRC", "rule", "Licensees working in the salon must carry valid state picture identification and show it when board staff request it.", "Minn. R. 2105.0370(E)"),
    ("F051", "PRC", "rule", "A practitioner must retain records of training received on a new device for as long as the practitioner uses it.", "Minn. R. 2105.0190 subp. 1a(C)"),
    ("F052", "PRC", "condition", "A manufacturer's recommendation for a patch test triggers a duty to offer the test and explain the risk of adverse reactions.", "Minn. R. 2105.0375 subp. 7(F)(1)"),

    ("F054", "PRC", "condition", "Before a client service, a hand rub with at least 60 percent alcohol can replace handwashing only on hands free of lotions, ointments, product and visible soil.", "Minn. R. 2105.0375 subps. 2 and 7(O)"),
    ("F055", "PRC", "condition", "A transferred cleaning agent needs its name on the new label, but instructions may be omitted if the original container with instructions is available.", "Minn. R. 2105.0375 subp. 3"),
    ("F056", "PRC", "rule", "A salon disinfectant must be EPA-registered for hospital use and labeled bactericidal, virucidal and fungicidal.", "Minn. R. 2105.0375 subp. 4(A)"),
    ("F057", "PRC", "condition", "The routine is daily preparation and disposal at closing unless the label directs otherwise, but visible debris always requires immediate disposal.", "Minn. R. 2105.0375 subp. 4(D)"),
    ("F059", "PRC", "rule", "Tools set out before a client arrives must rest on a clean paper or cloth towel and be covered with one.", "Minn. R. 2105.0375 subp. 6(E)"),
    ("F060", "PRC", "condition", "Unlike ordinary linens, plastic or nylon capes may be spray disinfected or machine washed and dried on any dryer setting.", "Minn. R. 2105.0375 subp. 8(A)"),
    ("F061", "PRC", "sequence", "After each use, shears may skip washing but must be wiped free of debris and treated with a hospital-level EPA-registered spray or wipe for the full wet contact time.", "Minn. R. 2105.0375 subp. 9"),
    ("F062", "PRC", "condition", "Brushes used in solvent-based nail products that do not support microbial life are exempt from the disinfection requirement.", "Minn. R. 2105.0375 subp. 10"),
    ("F063", "PRC", "rule", "A salon choosing pedicure liners must use them for all its pedicure tubs and basins.", "Minn. R. 2105.0375 subp. 12(B)(2)"),
    ("F064", "PRC", "sequence", "Even with disposable liners and between-client cleaning, each pedicure tub needs the full cleaning and disinfection procedure at the end of every business day.", "Minn. R. 2105.0375 subp. 12(B)(3)-(4)"),
    ("F065", "PRC", "condition", "A ceramic nail file is single-use unless a glaze seals it completely.", "Minn. R. 2105.0375 subp. 13(B)"),
    ("F066", "PRC", "rule", "A salon may keep one score file to smooth new files if the practitioner wears gloves and stores it in a disinfected container labeled 'score file' in the dispensary.", "Minn. R. 2105.0375 subp. 13(C)"),
    ("F067", "PRC", "number", "Tool carts and trays need cleaning and disinfection weekly and before use if visibly soiled.", "Minn. R. 2105.0375 subp. 15(E)"),
    ("F068", "PRC", "rule", "Unused steamed towels must be removed from the warmer and laundered at the end of the day.", "Minn. R. 2105.0375 subp. 15(G)(3)"),

    ("F070", "PRC", "rule", "Minnesota prohibits methyl methacrylate liquid monomers and fumigants such as formalin tablets in salons.", "Minn. R. 2105.0377(A) and Minn. Stat. 155A.355 subd. 3"),
    ("F071", "PRC", "condition", "Roll-on wax is allowed only in single-use cartridges that stay sealed while warming and are discarded immediately after service.", "Minn. R. 2105.0377(C)"),
    ("F072", "PRC", "condition", "The ban on UV sterilizers and light boxes does not extend to UV lamps used to cure nail products.", "Minn. R. 2105.0377(D)"),
    ("F073", "PRC", "rule", "Salons may use permissible customer-supplied reusable tools after proper cleaning and disinfection or sterilization but cannot store them for customers.", "Minn. R. 2105.0377(G)-(H)"),
    ("F074", "PRC", "condition", "The ban on performing services while consuming an intoxicant applies even without evidence of impairment.", "Minn. R. 2105.0510 and Minn. Stat. 155A.33 subd. 4(a)(8)"),
    ("F075", "PRC", "rule", "Used single-use paper, wood or other porous articles in the work area are rebuttable evidence of reuse.", "Minn. Stat. 155A.355 subd. 1"),

    # Enforcement
    ("F076", "ENF", "number", "A cease and desist order becomes final if no hearing is requested within 30 days of service.", "Minn. Stat. 155A.33 subd. 3(d)"),
    ("F077", "ENF", "condition", "A timely written hearing request explaining the reason for contesting an ordinary revocation stays the order pending a final order.", "Minn. Stat. 155A.33 subd. 4(e)"),
    ("F078", "ENF", "number", "A licensee has ten days after service of a temporary suspension order to request a hearing in writing.", "Minn. Stat. 155A.33 subd. 5(c)"),
    ("F080", "ENF", "role", "An expired practitioner's license cited at inspection can expose the practitioner, salon and DLSM to separate penalties.", "Minn. R. 2105.0115 subp. 4(B)(1)-(3) and Minn. Stat. 155A.25 subd. 1a(c)(2)-(3)"),
    ("F081", "ENF", "rule", "A violation of Minnesota's salon licensing statute is a misdemeanor.", "Minn. Stat. 155A.29 and 155A.36"),

    ("F082", "ENF", "rule", "The salon owner and DLSM must be able to give a board inspector access even to leased salon spaces.", "Minn. R. 2105.0115 subp. 1(C)"),
    ("F083", "ENF", "number", "After an inspector issues an order to comply, the salon and DLSM must report to the board on its form by mail or email within ten business days of issuance.", "Minn. R. 2105.0115 subp. 2(B)"),
    ("F084", "ENF", "condition", "For a correction extension, the salon needs a written request, grounds justifying the delay and no immediate risk to public health and safety.", "Minn. R. 2105.0115 subp. 2(B)(2)"),
    ("F085", "ENF", "rule", "The salon must post the full unaltered inspection report within ten business days of issuance and leave it up until a new report replaces it.", "Minn. R. 2105.0115 subp. 3"),

    ("F086", "ENF", "condition", "A practitioner can meet the workstation name requirement with a worn name tag or prominently displayed business card showing the full licensed name.", "Minn. R. 2105.0190 subp. 4(A)-(B)"),
    ("F087", "ENF", "rule", "A practitioner posting a license in multiple salons must obtain duplicates from the board instead of making copies.", "Minn. R. 2105.0190 subp. 4(C)"),
    ("F088", "ENF", "number", "A board website printout showing active practitioner status can meet posting requirements for up to 30 days starting on the license issuance date.", "Minn. R. 2105.0190 subp. 4(C)"),
    ("F089", "ENF", "condition", "When the suite rental business holds the salon license, each practitioner must post a license at the station or inside the suite instead of in the building lobby.", "Minn. R. 2105.0397 subps. 1 and 4"),
]

TOPICS = {
    **dict.fromkeys(["F001", "F002", "F003", "F004", "F005", "F006"], "Service definitions and license scope"),
    **dict.fromkeys(["F007", "F008", "F010", "F011", "F012", "F013"], "Manager and salon renewal"),
    **dict.fromkeys(["F014", "F015", "F017", "F018"], "Salon types and off-site services"),
    **dict.fromkeys(["F019", "F020", "F021", "F022"], "Salon advertising"),
    **dict.fromkeys(["F024", "F025", "F026", "F027", "F028", "F029"], "Manager designation and duties"),
    **dict.fromkeys(["F030", "F031", "F032", "F033", "F034"], "Salon supervision"),
    **dict.fromkeys(["F035", "F036", "F038", "F039"], "Changes to a salon license"),
    **dict.fromkeys(["F040", "F041", "F042", "F043", "F044", "F045", "F046"], "Premises and work areas"),
    **dict.fromkeys(["F047", "F048", "F049", "F050", "F051", "F052"], "Daily salon operations"),
    **dict.fromkeys(["F054", "F055", "F056", "F057", "F059", "F060", "F061", "F062", "F063", "F064", "F065", "F066", "F067", "F068"], "Infection control"),
    **dict.fromkeys(["F070", "F071", "F072", "F073", "F074", "F075"], "Prohibited products, services and intoxicants"),
    **dict.fromkeys(["F076", "F077", "F078", "F080", "F081"], "Violations and enforcement orders"),
    **dict.fromkeys(["F082", "F083", "F084", "F085"], "Inspections and corrections"),
    **dict.fromkeys(["F086", "F087", "F088", "F089"], "License display"),
}
