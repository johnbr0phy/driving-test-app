"""P-15 candidate facts for NYC liquid motor fuel stations. See sources.md."""

FACTS = [
    # Station types and fuel classes
    ("F002", "TNK", "definition", "A station is a fleet facility when people working for or on behalf of the owner fuel vehicles owned or operated by or for that owner.", "P-15 pp. 3, 5, 2.1.1(A) and FC 202"),
    ("F003", "TNK", "rule", "A dispenser installed and approved for full service or fleet use cannot be run as a self-service pump under that approval.", "FC 2301.11"),
    ("F004", "TNK", "condition", "NYC prohibits self-service liquid motor fuel dispensing at marine stations.", "P-15 pp. 3-5 and FC 2310.1.1"),
    ("F005", "TNK", "condition", "Marine and heliport stations may use longer dispensing hoses with FDNY approval.", "P-15 p. 5, 2.1.2-3 and FC 2306.7.5"),
    ("F006", "TNK", "definition", "Under the NYC Fire Code, gasoline counts as alcohol-blended motor fuel when alcohol exceeds 15% by volume.", "P-15 p. 3, 1.3 and FC 202"),
    ("F007", "TNK", "rule", "A dispenser selling alcohol-blended motor fuel must show the type and concentration of alcohol.", "FC 2304.1.4.3"),
    ("F008", "TNK", "number", "Without special FDNY authorization, the biofuel content of biodiesel motor fuel in NYC may not exceed 20%.", "P-15 p. 3, 1.3 and FC 2307.2"),

    # Storage tanks and fill ports
    ("F011", "TNK", "sign", "The P-15 fill port chart uses white for regular E10 gasoline.", "P-15 p. 19, 4.1.1 chart, gasoline"),
    ("F012", "TNK", "sign", "The P-15 fill port chart uses red for premium E10 gasoline.", "P-15 p. 19, 4.1.1 chart, gasoline"),
    ("F013", "TNK", "sign", "The P-15 fill port chart shows black E85 lettering on a copper background for E85 fuel.", "P-15 p. 19, 4.1.1 chart, ethanol blends"),
    ("F014", "TNK", "sign", "The P-15 fill port chart uses yellow for on-road diesel containing no more than 5% biodiesel.", "P-15 p. 19, 4.1.1 chart, on-road diesel"),
    ("F015", "TNK", "sign", "The P-15 fill port chart uses turquoise for renewable diesel.", "P-15 p. 19, 4.1.1 chart, renewable diesel"),
    ("F016", "TNK", "sign", "The P-15 fill port chart identifies the vapor recovery connection in orange.", "P-15 p. 19, 4.1.1 chart, vapor recovery"),

    # Tank truck deliveries
    ("F017", "TNK", "role", "The P-15 holder must verify the approved permits for NYC-licensed trucks carrying hazardous cargo to the station.", "P-15 p. 6, 2.2"),
    ("F018", "TNK", "condition", "The P-15 guide calls for shutting off the tank truck engine during a diesel transfer unless the transfer pump is in use.", "P-15 p. 6, 2.2"),
    ("F020", "TNK", "condition", "A stick may be used to measure fuel through the fill line only at a direct fill connection.", "P-15 p. 9, 2.2.1 and FC 2305.1.2"),
    ("F021", "TNK", "sequence", "For a retail gasoline underground tank, New York requires the responsible operator or carrier to check for an empty fill port catch basin immediately before and after delivery.", "P-15 pp. 6-8, 2.2 and 6 NYCRR 613-2.2(d)(4)(iv),(viii)"),
    ("F023", "TNK", "rule", "In a routine New York retail underground tank delivery, the responsible operator or carrier must stop at working capacity to allow for expansion, or earlier for equipment failure or emergency.", "6 NYCRR 613-1.3(cd), 613-2.2(d)(4)(vii)"),
    ("F024", "TNK", "role", "The P-15 holder must immediately notify a W-16 licensed contractor about discrepancies on the leak detection panel.", "P-15 p. 8, 2.2.1"),
    ("F025", "TNK", "rule", "Before a delivery, the P-15 holder can check the amount of fuel already in the storage tank on the leak detection system panel.", "P-15 p. 8, 2.2.1"),

    # Vehicle fueling
    ("F026", "DSP", "number", "The standard hose length limit at a public automotive station without special approval is 18 feet.", "P-15 p. 9, 2.3 and FC 2306.7.5"),
    ("F027", "DSP", "number", "With the nozzle on its bracket, the dispensing hose must clear the ground by at least 1 inch.", "P-15 p. 10, 2.3 and FC 2306.7.5"),
    ("F028", "DSP", "sequence", "The P-15 guide directs the attendant to ground the nozzle against the car's steel bumper or chassis before dispensing fuel.", "P-15 p. 10, 2.3"),
    ("F029", "DSP", "sequence", "The dispenser warning tells customers to touch metal to discharge static before fueling and repeat before removing the nozzle.", "P-15 p. 20, 4.1.2(2) and FC 2304.1.4.2(3)"),
    ("F030", "DSP", "rule", "In the nozzle vapor recovery system described by the P-15 guide, the hose carries captured vapors back to the storage tank.", "P-15 p. 10, 2.3"),
    ("F031", "DSP", "sequence", "The indoor exhaust system described by the P-15 guide must run before the automatic control lets the pump operate.", "P-15 p. 10, 2.3"),
    ("F032", "DSP", "condition", "At self-service automotive gasoline pumps, the nozzle must close automatically and have no latch to hold it open.", "P-15 p. 13, 3.1 and FC 2306.7.6"),
    ("F033", "DSP", "number", "For dispenser maintenance that could release or ignite fuel, keep vehicles and unauthorized people at least 12 feet away before and during the work.", "FC 2305.2.1(4)"),

    # Portable containers
    ("F034", "DSP", "role", "Only a certified P-15 attendant may dispense liquid motor fuel into an approved portable container, even at self-service stations.", "P-15 p. 10, 2.3.1 and FC 2304.1.7.5"),
    ("F035", "DSP", "number", "At an automotive station, the 2.5-gallon limit applies to the capacity of each portable fuel container, even for a partial fill.", "P-15 p. 10, 2.3.1 and FC 2304.1.7.2"),
    ("F036", "DSP", "condition", "At a marine station, an approved portable container used as the vessel's fuel tank may hold up to 5.5 gallons.", "P-15 p. 10, 2.3.1 and FC 2310.3.4"),
    ("F037", "DSP", "rule", "An approved portable fuel container needs a tight closure with a screw-on or spring-loaded cover.", "P-15 p. 10, 2.3.1 and FC 2304.1.7.1"),
    ("F038", "DSP", "condition", "For a portable container, the attendant must hold the nozzle open by hand even when the nozzle has a latch.", "P-15 p. 10, 2.3.1 and FC 2304.1.7.3"),
    ("F039", "DSP", "condition", "A portable fuel container cannot be filled in a vehicle's truck bed, trunk or passenger compartment, or aboard a boat.", "P-15 p. 11, 2.3.1 and FC 2304.1.7.4"),

    # Self-service, full-service and fleet supervision
    ("F042", "DSP", "condition", "NYC self-service customers dispensing motor fuel must be at least 18 or hold a valid driver's license.", "3 RCNY 2304-01(c)(6)(B)"),
    ("F043", "DSP", "rule", "The P-15 holder supervising self-service fueling must stay inside the control booth during dispensing.", "P-15 p. 13, 3.1(1) and FC 2304.2.3"),
    ("F044", "DSP", "condition", "The self-service attendant may process fuel payments while monitoring the pumps if the task does not interfere with supervision.", "P-15 p. 12, part 3 and FC 2304.2.1"),
    ("F045", "DSP", "condition", "An idle self-service dispenser must be set to off if someone can activate it without the attendant's knowledge.", "P-15 p. 13, 3.1 and FC 2304.2.2"),
    ("F046", "DSP", "condition", "Mirrors or approved closed-circuit TV can restore a clear view of fueling when the booth view is partly or temporarily blocked.", "P-15 p. 13, 3.1(1) and FC 2304.2.3"),
    ("F047", "DSP", "rule", "Two-way voice communication must link the self-service control booth with each dispensing island.", "P-15 p. 13, 3.1(1) and FC 2304.2.4"),
    ("F048", "DSP", "role", "Under NYC Fire Code 2304.4.1, a certified attendant must personally supervise other personnel dispensing liquid motor fuel at a full-service station.", "P-15 p. 5, 2.1.1(B) and FC 2304.4.1"),
    ("F049", "DSP", "number", "A fleet automotive pump dispensing flammable liquid motor fuel must interrupt delivery at 25 gallons or less and require manual action to resume.", "P-15 p. 14, 3.3(1) and FC 2304.3.3(1)"),
    ("F050", "DSP", "condition", "Fleet automotive stations may use the approved preprogrammed card alternative to limit dispensing only for liquid motor fuels outside the flammable class.", "P-15 p. 14, 3.3(2) and FC 2304.3.3(2)"),
    ("F051", "DSP", "rule", "At self-service stations the emergency procedures sign belongs in the control booth, while dispenser instructions at each pump identify the fuel shutoff location.", "P-15 pp. 12, 20 and FC 2304.1.4.1, 2304.2.5"),
    ("F052", "DSP", "rule", "At self-service stations, the operating manual with emergency and fire suppression procedures must stay in the control booth.", "P-15 p. 9, 2.2.1 and 3 RCNY 2304-01(c)(3)(B)"),

    # Underground tank inventory
    ("F053", "REC", "rule", "The daily underground tank balance checks fuel on hand against receipts, sales and other use.", "P-15 p. 14, 3.4(1) and FC 2306.2.1.1"),
    ("F054", "REC", "condition", "Separate tank systems serving different pumps require separate inventory balances even if they supply the same product.", "P-15 p. 14, 3.4(1) and FC 2306.2.1.1"),
    ("F056", "REC", "number", "NY inventory monitoring for retail gasoline underground tanks requires recording bottom water to the nearest one-eighth inch each operating day.", "P-15 p. 14, 3.4(1) and 6 NYCRR 613-2.3(c)(1)(vi)"),
    ("F057", "REC", "number", "NY inventory monitoring for retail gasoline underground tanks requires adding the daily differences between expected and actual amounts at 10-day intervals.", "P-15 p. 14, 3.4(1) and 6 NYCRR 613-2.3(c)(1)(vii)"),
    ("F058", "REC", "sign", "Under NY inventory monitoring, recurring water accumulation in a retail gasoline underground tank during a 10-day period indicates a suspected leak.", "6 NYCRR 613-2.3(c)(1)(vii)(a)"),
    ("F059", "REC", "condition", "Under NY inventory monitoring for a retail gasoline underground tank, the sum of daily differences over ten days triggers leak suspicion if it exceeds 0.75% of the largest of design capacity, total deliveries or total dispensing.", "6 NYCRR 613-2.3(c)(1)(vii)(b)"),
    ("F060", "REC", "condition", "Continuous electronic leak monitoring does not replace the required inventory monitoring for an ordinary underground tank storing retail gasoline in NYC.", "6 NYCRR 613-2.3(b)(1) and FC 2306.2.1.1"),
    ("F061", "REC", "role", "The P-15 guide calls for the attendant's tank contents log to include inspections and repairs alongside daily sales and fuel levels.", "P-15 p. 6, 2.2"),

    # Inspection and test records
    ("F062", "REC", "sequence", "At least daily, the self-service P-15 holder must inspect the facility and enter the inspection in the maintenance log.", "P-15 p. 15, 3.4(3) and 3 RCNY 2304-01(c)(4)"),
    ("F063", "REC", "rule", "A self-service station's maintenance log lists the numbers and expiration dates of all certificate of fitness holders on site, including those with other certificates.", "P-15 p. 15, 3.4(2) and 3 RCNY 2304-01(c)(5)"),
    ("F064", "REC", "condition", "The maintenance log at a self-service station must include spills even when the spill qualifies for a state hotline exemption.", "P-15 p. 15, 3.4(2) and 3 RCNY 2304-01(c)(5)"),
    ("F065", "REC", "number", "Page 17 of the P-15 guide calls for a licensed functionality test of the storage tank leak detection system and its alarms at least every two years.", "P-15 p. 17, 3.5 and FC 2306.9.3"),
    ("F067", "REC", "number", "An existing FDNY-approved single-wall underground steel fuel tank requires precision testing at least every five years.", "P-15 pp. 6, 17, 3.5 and FC 2306.9.6"),
    ("F068", "REC", "rule", "The P-15 holder must keep the New York State DEC Petroleum Bulk Storage Certificate available for inspection and posted in clear view.", "P-15 p. 17, 3.5"),

    # Reporting leaks and spills
    ("F070", "REC", "role", "A consistent or accidental loss of product from an underground tank system must be reported immediately to FDNY.", "P-15 p. 14, 3.4(1) and FC 2306.2.1.1"),
    ("F071", "REC", "number", "A confirmed petroleum release from a retail gasoline underground tank system must be reported to the NYS Spill Hotline within two hours of discovery.", "P-15 p. 18, 3.6 and 6 NYCRR 613-2.4(e)(1)"),
    ("F072", "REC", "condition", "The NYS Spill Hotline exemption for an isolated surface spill requires a known volume under 5 gallons, containment and control by the spiller, no actual or threatened impact on land or water and cleanup within two hours of discovery.", "P-15 p. 18, 3.6 and DEC Spill Response FAQ 3"),
    ("F073", "REC", "condition", "NYS DEC counts a petroleum spill on dirt or gravel as an impact on land even in a parking lot.", "P-15 p. 18, 3.6 and DEC Spill Response FAQ 3"),
    ("F074", "REC", "condition", "For a spill from a leaking retail underground tank component, NY's hotline exemption also requires prompt repair or replacement of the leaking part.", "6 NYCRR 613-2.4(e)(2)(v)"),
    ("F075", "REC", "role", "For a large station fuel spill such as 8 gallons, the P-15 guide calls for an immediate 911 notification in addition to the NYS Spill Hotline report.", "P-15 pp. 18, 22-23, 3.6 and 4.3"),
    ("F076", "REC", "condition", "Under NY underground tank rules, an alarm investigated and confirmed as a non-spill caused by a power surge does not itself trigger a suspected-leak hotline report.", "6 NYCRR 613-2.4(b)(1)(iii)(b)"),
    ("F077", "REC", "sign", "Finding petroleum vapors in soil outside a retail underground fuel system is a NY suspected-leak reporting trigger.", "6 NYCRR 613-2.4(b)(1)(i)"),

    # Ignition controls and emergency response
    ("F079", "FIR", "condition", "The P-15 guide allows an emergency generator to keep running during fueling when continuous operation is essential.", "P-15 p. 21, 4.2"),
    ("F080", "FIR", "number", "The P-15 guide requires vegetation to be kept more than 10 feet from a dispensing area.", "P-15 p. 21, 4.2 and FC 2304.1.9"),
    ("F081", "FIR", "condition", "If a fire starts during fueling, the posted warning tells the customer to leave the nozzle in place and leave the area immediately.", "P-15 p. 20, 4.1.2(2) and FC 2304.1.4.2(4)"),
    ("F082", "FIR", "rule", "The emergency fuel shutoff switch requires a manual reset.", "P-15 p. 22, 4.3 and FC 2304.1.2"),
    ("F083", "FIR", "rule", "In addition to stopping fuel transfer, the emergency fuel shutoff must sound an alarm in the dispensing area and any control booth.", "FC 2304.1.2"),
    ("F084", "FIR", "condition", "The P-15 guide allows minor repairs at an automotive service station but excludes repair work from the dispensing area.", "P-15 pp. 5, 21, 2.1.1 and 4.1.2 and 3 RCNY 2304-01(c)(2)"),
    ("F085", "FIR", "rule", "The emergency procedures sign must identify the station by address and cross street for the FDNY call.", "P-15 p. 12, part 3 and FC 2304.1.4.4"),
    ("F086", "FIR", "rule", "The visible station owner sign must also identify the person responsible for testing the dispensing system and provide round-the-clock phone contact.", "P-15 p. 21, 4.1.2"),

    # Portable extinguishers
    ("F088", "FIR", "number", "NYC requires at least a 40-B:C rating for the portable extinguishers provided for the motor fuel dispensing area.", "P-15 p. 23, 4.4 and FC 2305.5"),
    ("F089", "FIR", "number", "A self-service control booth must contain two portable extinguishers in addition to those provided for the dispensing area.", "P-15 p. 23, 4.4 and 3 RCNY 2304-01(c)(3)(C)"),
    ("F090", "FIR", "definition", "Burning gasoline or oil is a Class B fire for extinguisher selection.", "P-15 p. 24, 4.4.1"),
    ("F091", "FIR", "condition", "Once electrical equipment is de-energized, the P-15 guide allows an A or B extinguisher matched to the material still burning.", "P-15 p. 24, 4.4.1"),
    ("F092", "FIR", "definition", "Burning magnesium is a Class D metal fire.", "P-15 p. 24, 4.4.1"),
    ("F093", "FIR", "number", "For ordinary portable extinguishers without electronic monitoring, the quick check takes place at least monthly in addition to the attendant's daily station checks.", "P-15 pp. 15, 25, 3.4(3) and 4.4.2 and FC 906.2.1.1"),
    ("F094", "FIR", "rule", "Page 25 of the P-15 guide lists the back of the extinguisher tag or an approved permanent electronic record for the monthly quick check date and inspector's name or initials.", "P-15 p. 25, 4.4.2"),
    ("F095", "FIR", "role", "Under the P-15 guide's standard arrangement, a W-96 holder from an FDNY-approved company performs the annual portable extinguisher inspection and replaces the tag.", "P-15 p. 25, 4.4.2"),
    ("F096", "FIR", "sign", "The QR code on an FDNY portable extinguisher tag should open the current list of approved extinguisher companies.", "P-15 p. 26, 4.4.3"),
    ("F097", "FIR", "sequence", "The P-15 guide's PASS method for portable extinguishers follows the order pull, aim, squeeze, sweep.", "P-15 p. 23, 4.4"),

    # Dry chemical systems
    ("F098", "FIR", "rule", "NYC requires a dry chemical extinguishing system over the dispensing area at automotive stations dispensing flammable liquid motor fuel.", "P-15 p. 27, 4.5 and FC 2306.8"),
    ("F099", "FIR", "sequence", "The P-15 guide's primary manual method for activating dispenser fire suppression is pulling the lever on the Manual Control Box.", "P-15 p. 22, 4.3"),
    ("F100", "FIR", "condition", "If the manual fire suppression lever fails, the P-15 guide directs the attendant to pull the pin on the nitrogen cylinders in or near the booth.", "P-15 p. 22, 4.3"),
    ("F101", "FIR", "condition", "After the dry chemical system discharges or becomes inoperative, operating affected dispensers requires written FDNY authorization while that condition continues.", "P-15 p. 27, 4.5(4) and FC 2306.8(4)"),
    ("F102", "FIR", "role", "If even part of the fire suppression system is inoperative, the attendant must ensure both the system contractor and the FDNY Bulk Fuel Safety Unit are notified.", "P-15 p. 23, 4.3"),
    ("F103", "FIR", "sequence", "The P-15 guide describes automatic pump shutdown when the attendant activates the dispenser fire suppression system.", "P-15 p. 22, 4.3"),

    # Lithium-ion batteries
    ("F104", "FIR", "number", "The P-15 guide calls for a dedicated ventilated room with a self-closing door when charging more than five personal mobility devices or their removable batteries.", "P-15 p. 30, Charging Lithium Ion"),
    ("F105", "FIR", "number", "At a total capacity of 50 kWh, the P-15 guide calls for 3 feet between charging batteries.", "P-15 p. 30, Charging Lithium Ion"),
    ("F106", "FIR", "rule", "The P-15 guide recommends a partial charge for lithium-ion batteries.", "P-15 p. 30, Charging Lithium Ion"),
    ("F107", "FIR", "condition", "The P-15 guide warns that an incompatible charger may disrupt the lithium-ion battery management system's full-charge cutoff.", "P-15 p. 30, Charging Lithium Ion"),
    ("F108", "FIR", "sign", "According to the P-15 guide, lithium-ion cells can keep heating and reignite even days after visible flames disappear.", "P-15 p. 31, Unexpected Re-ignition"),
]

TOPICS = {
    **{fid: "Station types and fuel classes" for fid in ("F002", "F003", "F004", "F005", "F006", "F007", "F008")},
    **{fid: "Storage tanks and fill ports" for fid in ("F011", "F012", "F013", "F014", "F015", "F016")},
    **{fid: "Tank truck deliveries" for fid in ("F017", "F018", "F020", "F021", "F023", "F024", "F025")},
    **{fid: "Vehicle fueling" for fid in ("F026", "F027", "F028", "F029", "F030", "F031", "F032", "F033")},
    **{fid: "Portable containers" for fid in ("F034", "F035", "F036", "F037", "F038", "F039")},
    **{fid: "Self-service, full-service and fleet supervision" for fid in ("F042", "F043", "F044", "F045", "F046", "F047", "F048", "F049", "F050", "F051", "F052")},
    **{fid: "Underground tank inventory" for fid in ("F053", "F054", "F056", "F057", "F058", "F059", "F060", "F061")},
    **{fid: "Inspection and test records" for fid in ("F062", "F063", "F064", "F065", "F067", "F068")},
    **{fid: "Reporting leaks and spills" for fid in ("F070", "F071", "F072", "F073", "F074", "F075", "F076", "F077")},
    **{fid: "Ignition controls and emergency response" for fid in ("F079", "F080", "F081", "F082", "F083", "F084", "F085", "F086")},
    **{fid: "Portable extinguishers" for fid in ("F088", "F089", "F090", "F091", "F092", "F093", "F094", "F095", "F096", "F097")},
    **{fid: "Dry chemical systems" for fid in ("F098", "F099", "F100", "F101", "F102", "F103")},
    **{fid: "Lithium-ion batteries" for fid in ("F104", "F105", "F106", "F107", "F108")},
}
