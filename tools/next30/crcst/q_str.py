CAT = "sterilizationProcess"; SEG = "STR"
# (stem, key, [wrong options in display order], explanation, key letter)
Q = [
# SPD-STR-001
("A technician opens a steam sterilizer door at the end of a cycle and pulls out the loaded cart. Which practice best protects the technician?",
 "Use heat-resistant gloves and avoid the steam", ["Spray the load with cool water first", "Check packs for dryness with cotton gloves", "Place the cart in front of a fan to cool"],
 "Hot carts, items, and residual steam cause burns, so heat-resistant gloves and standing clear of the door opening are required. Never wet or fan-cool a load, and never handle hot packages.", "A"),
# SPD-STR-002
("Which statement describes the required exposure monitoring for personnel who work around an ethylene oxide sterilizer?",
 "Badges measure exposure against OSHA limits", ["Monitoring is needed only while unloading", "Staff are monitored only after a known leak", "Only service staff who open the unit are monitored"],
 "OSHA requires EO exposure to be measured against an 8-hour permissible exposure limit of 1 ppm and a 5 ppm excursion limit averaged over 15 minutes. Personnel monitoring badges document that operators stay below these limits.", "B"),
# SPD-STR-003
("While loading a hydrogen peroxide gas plasma sterilizer, a technician notices liquid leaking from a cassette. What should be done first?",
 "Put on chemical-resistant gloves first", ["Wipe the liquid with a paper towel and continue", "Rinse it in the sink with exam gloves on", "Load it; the cycle will vaporize it"],
 "Concentrated hydrogen peroxide is a strong oxidizer that burns skin and eyes. A leaking cassette is handled only with chemical-resistant gloves and eye protection and is then managed as the manufacturer's IFU directs, never loaded or wiped bare-handed.", "C"),
# SPD-STR-004
("Concentrated hydrogen peroxide used in low-temperature sterilizers can cause which injury on unprotected skin?",
 "Chemical burns with skin whitening", ["Frostbite from rapid evaporation", "Allergic rash only after repeated use", "No injury, since it evaporates quickly"],
 "Concentrated hydrogen peroxide (typically 58 percent or higher) is corrosive and causes chemical burns with a characteristic temporary whitening of the skin. Contact must be flushed immediately with water.", "D"),
# SPD-STR-005
("Why must the exhaust from an ethylene oxide sterilizer be vented to a dedicated external system?",
 "EO is toxic, flammable and carcinogenic", ["EO corrodes the stainless-steel chamber walls over time", "EO leaves a visible residue on surfaces", "EO raises the room humidity above limits"],
 "Ethylene oxide is a toxic, flammable, mutagenic, and carcinogenic gas. Dedicated ventilation and exhaust keep residual gas away from personnel and are required by OSHA and the sterilizer IFU.", "A"),
# SPD-STR-006
("A sterilizer printer produces faint, partly unreadable tape at the end of a cycle. What should the technician do?",
 "Fix the printer and confirm the record", ["Release the load since the cycle completed without any alarm", "Release it if the CI in each pack changed", "Copy the values from the previous load"],
 "The printout is the physical monitor record and must be legible to verify and retain. The printer must be restored and a readable record confirmed before the load is released.", "B"),
# SPD-STR-007
("Which sterilizer maintenance task is typically performed daily by the central service technician?",
 "Cleaning the chamber drain strainer", ["Calibrating the chamber temperature sensors", "Replacing the door gasket", "Testing the steam safety valve"],
 "Daily operator care includes wiping the chamber and removing and cleaning the drain strainer so lint and debris do not block drainage. Calibration, gasket replacement, and valve testing are preventive maintenance tasks for qualified service staff.", "C"),
# SPD-STR-008
("A steam sterilizer displays an error code during the conditioning phase. What is the correct response?",
 "Look up the code and report it", ["Restart the cycle until the code clears", "Run a Bowie-Dick test first", "Open the door, rearrange the load, restart"],
 "Error codes are looked up in the manufacturer's operator manual and reported to the supervisor or biomedical staff before the sterilizer is used again. Restarting until the code clears, or covering it with a passing test, can release items that were not sterilized.", "D"),
# SPD-STR-009
("Who normally performs scheduled preventive maintenance on a steam sterilizer, such as replacing valves and calibrating gauges?",
 "Qualified biomedical or manufacturer service staff", ["The central service technician assigned to the shift", "The infection prevention nurse", "The operating room circulator"],
 "Preventive maintenance, calibration, and component replacement are performed by trained biomedical or manufacturer-authorized personnel on a schedule set by the IFU. Technicians perform daily and weekly operator care.", "A"),
# SPD-STR-010
("A dynamic air removal test (Bowie-Dick) is run in an empty chamber at what temperature and time?",
 "270-273 F (132-134 C) for 3.5-4 minutes", ["250-252 F (121-122 C) for 15-30 minutes", "273-275 F (134-135 C) for 10 minutes", "320 F (160 C) for 2 hours"],
 "The Bowie-Dick test pack is run in an otherwise empty chamber at 270 to 273 F (132 to 134 C) for 3.5 to 4 minutes. A longer exposure could mask an air removal problem.", "C"),
# SPD-STR-011
("When should a Bowie-Dick test be performed on a dynamic air removal steam sterilizer?",
 "Each day before the first processed load", ["After the last load of the day", "Once a week together with the vacuum leak test", "Only after major repairs"],
 "ST79 calls for a Bowie-Dick test each day the dynamic air removal sterilizer is used, before the first processed load and after a warm-up cycle. It detects air leaks and inadequate air removal.", "D"),
# SPD-STR-012
("A steam sterilizer has been relocated to a new department. Which testing is required before it is returned to service?",
 "Three empty-chamber BI tests and three Bowie-Dick tests", ["One BI test with a control from the same lot", "A single Bowie-Dick test and a leak test", "Three loaded-chamber cycles with Class 5 chemical indicators"],
 "After installation, relocation, malfunction, or major repair, a sterilizer must pass three consecutive empty-chamber BI tests, and dynamic air removal sterilizers also need three consecutive Bowie-Dick tests. This qualification confirms the equipment before routine use.", "A"),
# SPD-STR-013
("Why is a control biological indicator from the same lot incubated with each test BI?",
 "To prove the spores and incubator work", ["To double the number of spores tested", "To confirm the chamber got hot enough", "To satisfy the manufacturer warranty"],
 "The unprocessed control BI must turn positive, proving the spores on that lot were alive and the incubator and media functioned. A negative test BI means nothing if the control fails to grow.", "B"),
# SPD-STR-014
("How often, at minimum, should routine biological monitoring be performed on a steam sterilizer in regular use?",
 "At least weekly, preferably daily", ["Monthly, and after repairs", "Once every shift", "Only when implants are processed"],
 "CDC's guideline says steam sterilizers should be monitored with spore tests at least weekly, and daily testing is suggested for sterilizers used often; every load with an implant also gets a BI. Many facilities test daily.", "C"),
# SPD-STR-015
("What are the typical exposure parameters for wrapped items in a gravity displacement steam cycle?",
 "250 F (121 C) for 30 minutes", ["270 F (132 C) for 4 minutes", "275 F (135 C) for 3 minutes", "250 F (121 C) for 10 minutes"],
 "Gravity displacement cycles rely on steam pushing air out through the drain, so wrapped loads require a longer exposure, commonly 250 F (121 C) for 30 minutes. The 4-minute 270 F cycle applies to dynamic air removal sterilizers.", "B"),
# SPD-STR-016
("A wrapped instrument set is processed in a dynamic air removal steam sterilizer at 270 F (132 C). What is the standard minimum exposure time?",
 "4 minutes", ["3 minutes", "10 minutes", "30 minutes"],
 "Dynamic air removal (prevacuum) sterilizers remove air mechanically, allowing a 4-minute exposure at 270 F (132 C) for wrapped items. At 275 F (135 C) the standard exposure is 3 minutes.", "D"),
# SPD-STR-017
("Dry heat sterilization is typically run at what temperature and time, and for which items?",
 "320 F (160 C) for 2 hours; powders, oils", ["270 F (132 C) for 4 minutes; wrapped instruments", "250 F (121 C) for 30 minutes; rubber tubing", "122 F (50 C) for 12 minutes; immersible endoscopes"],
 "Dry heat lacks the moisture that makes steam efficient, so it needs about 320 F (160 C) for 2 hours. It suits anhydrous items such as powders, oils, and some glassware that steam cannot penetrate or would damage.", "A"),
# SPD-STR-018
("After an ethylene oxide cycle, why are loads aerated for about 8 to 12 hours at 122-140 F (50-60 C)?",
 "To draw toxic residual gas out of the items", ["To remove moisture added during conditioning", "To finish the exposure phase at a lower temperature", "To cool the items for safe handling"],
 "EO is absorbed by plastics and rubber, so mechanical aeration (CDC gives PVC tubing as 12 hours at 50 C or 8 hours at 60 C, and the IFU sets each time) drives out residual gas that could harm patients and staff. Items are never released early from aeration.", "C"),
# SPD-STR-019
("A technician prepares a load for a hydrogen peroxide gas plasma sterilizer. Which item must be removed before the cycle?",
 "A wrapped tray containing a paper count sheet", ["A steel instrument in a Tyvek pouch", "A rigid container validated for it", "A nonwoven polypropylene wrapped set"],
 "Cellulose materials such as paper, linen, and cotton absorb hydrogen peroxide and cause the cycle to abort or fail. Only Tyvek pouches, polypropylene wraps, and validated containers may be used.", "B"),
# SPD-STR-020
("Which biological indicator organism is used to monitor ethylene oxide sterilization?",
 "Bacillus atrophaeus", ["Geobacillus stearothermophilus", "Clostridium sporogenes", "Staphylococcus aureus"],
 "Bacillus atrophaeus spores are the most resistant to ethylene oxide and dry heat, so they are the test organism for those methods. Geobacillus stearothermophilus is used for steam and hydrogen peroxide.", "D"),
# SPD-STR-021
("Critical items come out of a liquid peracetic acid immersion processor wet and unwrapped. What does CDC guidance require?",
 "Use them right away", ["Aerate them for 8 to 12 hours", "Wrap them and store them on the shelf", "Dry them and store them up to 24 hours"],
 "CDC's guideline says critical items sterilized by the peracetic acid immersion process must be used immediately, because they come out unwrapped and wet and sterility cannot be kept in storage. Aeration is an EO step.", "B"),
# SPD-STR-022
("A surgeon drops the only available metal retractor during a case and requests immediate use steam sterilization. Which practice is correct?",
 "Process it unwrapped at 270 F and deliver immediately", ["Wrap it in a peel pouch and store on the shelf", "Run a 10-minute cycle and hold it for the BI", "Process it with the next routine wrapped load"],
 "IUSS is reserved for urgent, documented situations: the item is fully cleaned, processed unwrapped (or in a validated rigid container) at 270 F for 3 to 4 minutes for metal, and carried directly to the point of use. IUSS items are never stored.", "A"),
# SPD-STR-023
("Which steam sterilizer component removes air and condensate from the chamber while retaining steam?",
 "The thermostatic steam trap", ["The jacket", "The pressure relief safety valve", "The door gasket"],
 "The thermostatic trap at the chamber drain opens to discharge cooler air and condensate and closes when hot steam reaches it. The jacket supplies heat, the safety valve relieves excess pressure, and the gasket seals the door.", "A"),
# SPD-STR-024
("While loading a steam sterilizer, a technician finds a wrapped tray with a small hole in the outer wrap. What is the correct action?",
 "Send it back to be rewrapped", ["Cover the hole with indicator tape and load it", "Load it on the top shelf away from other packs", "Process it anyway and document the hole on the load record"],
 "Package integrity is checked before loading; any hole, tear, broken seal, or missing filter means the barrier will not maintain sterility. The tray must be rewrapped before it is sterilized.", "C"),
# SPD-STR-025
("How should peel pouches be positioned in a steam sterilizer load?",
 "On edge in a basket, paper to plastic", ["Flat on the shelf, paper side up", "Stacked flat under the metal trays", "Flat on top of the rigid containers"],
 "Pouches stand on edge in a basket with paper facing plastic so steam penetrates the paper side and condensate drains. Placing pouches flat or under metal traps moisture and blocks air removal.", "B"),
# SPD-STR-026
("Which load configuration is correct for a mixed steam load of metal instrument sets and wrapped textile packs?",
 "Metal sets on the bottom and textiles on top", ["Textiles on the bottom and metal sets on top", "Metal sets and textiles mixed on each shelf", "Everything packed tightly to fill it"],
 "Heavy metal items go on the lower shelves so condensate from them does not drip onto porous packs. Textiles and other soft goods are placed above, with space between packages and nothing touching the walls.", "D"),
# SPD-STR-027
("Where should a biological indicator process challenge device be placed in a steam sterilizer load?",
 "Bottom front of the chamber near the drain", ["On the top shelf near the door", "In the center of the largest instrument tray", "Against the rear chamber wall"],
 "The area near the drain at the bottom front is the coolest and hardest for steam to reach, so it is the most challenging location. A PCD placed there verifies that the whole load was exposed to adequate conditions.", "A"),
# SPD-STR-028
("A heat-sensitive flexible endoscope with a 2-meter lumen arrives for sterilization. What should the technician check before choosing a method?",
 "Which methods the scope's maker has validated", ["Whether steam has an extended cycle", "Whether the sterilizer's IFU lists a dry time", "The size of the available rigid containers"],
 "The device manufacturer's IFU names the sterilization methods validated for that device and any lumen length and diameter limits. Low-temperature methods such as hydrogen peroxide have strict lumen limits that must be confirmed before a cycle is chosen.", "B"),
# SPD-STR-029
("A steam load contains several sets whose IFUs specify 4 minutes and one orthopedic loaner set whose IFU requires 8 minutes. What exposure should be used?",
 "8 minutes, the longest required in the load", ["4 minutes, since most sets require it", "6 minutes as a reasonable compromise between the IFUs", "4 minutes with an extended dry time"],
 "Cycle parameters are set to satisfy the most demanding item in the load, including extended exposure and dry times required for many orthopedic loaner sets. Running the shorter cycle leaves the loaner set unsterilized.", "C"),
# SPD-STR-030
("How should a used hydrogen peroxide cassette be handled after it is ejected from the sterilizer?",
 "Dispose of it intact per hazardous waste rules", ["Puncture it to drain any remaining liquid", "Rinse it thoroughly and place it in the regular trash", "Reinsert it for one more run"],
 "Spent cassettes may still contain hydrogen peroxide, so they are never punctured or reused and are disposed of according to the IFU and facility hazardous waste policy.", "D"),
# SPD-STR-031
("Before the first load of the day, a technician inspects the sterilizer door gasket. Which finding requires the sterilizer be taken out of service?",
 "The gasket shows cracks or deformation", ["The gasket feels warm to the touch", "The gasket is discolored but intact", "The gasket is damp from condensation"],
 "A cracked, worn, or deformed gasket cannot seal the chamber, causing steam leaks and failed vacuum. The unit should be removed from service and the gasket replaced by qualified staff.", "C"),
# SPD-STR-032
("How long should a steam-sterilized load typically cool on the cart before packages are handled?",
 "30 to 60 minutes, or to room temperature", ["5 to 10 minutes, until cool to touch", "15 minutes", "At least 4 hours before handling"],
 "Packages are left on the cart, away from traffic and air vents, for 30 to 60 minutes or until they reach room temperature. Handling hot packs can draw condensate through the wrap and contaminate the contents.", "D"),
# SPD-STR-033
("To speed unloading, a technician places a hot sterilizer cart under an air vent. Why is this a problem?",
 "Rapid cooling can cause condensation that wets packages", ["The vent will blow dust and lint into the sterilizer chamber", "The cart will cool too slowly under the vent", "Air vents interfere with the printout record"],
 "Cool air striking hot packages causes steam inside to condense, producing moisture that can wick microorganisms through the wrap. Loads cool gradually in a low-traffic area away from vents and cold surfaces.", "A"),
# SPD-STR-034
("At what temperature are Geobacillus stearothermophilus biological indicators incubated after a steam cycle?",
 "55-60 C (131-140 F)", ["35-39 C (95-102 F)", "20-25 C (68-77 F)", "70-75 C (158-167 F)"],
 "Geobacillus stearothermophilus is a thermophile that grows best at 55 to 60 C, so steam and hydrogen peroxide BIs are incubated in that range. The incubator temperature is verified and logged per the IFU.", "B"),
# SPD-STR-035
("A Bacillus atrophaeus biological indicator from an ethylene oxide load should be incubated at which temperature?",
 "35-39 C (95-102 F)", ["55-60 C (131-140 F)", "60-65 C (140-149 F)", "45-50 C (113-122 F)"],
 "Bacillus atrophaeus, the EO and dry heat test organism, is a mesophile that grows best around 37 C, so it is incubated at 35 to 39 C. The 55 to 60 C range is for Geobacillus stearothermophilus, the steam and hydrogen peroxide organism. Putting an EO BI in the steam incubator would suppress growth of surviving spores and could produce a false negative, so always follow the BI manufacturer's IFU for incubation temperature and time.", "C"),
# SPD-STR-036
("A rapid-readout biological indicator for steam typically gives a final result in what time, compared with conventional BIs?",
 "20 minutes to 3 hours versus 24-48 hours", ["About 5 minutes, versus about 12 hours", "About 12 hours, versus 5 to 7 days", "About 24 hours, versus 72 to 96 hours"],
 "Rapid-readout BIs detect an enzyme produced by surviving spores and give results in about 20 minutes to 3 hours depending on the product. Conventional BIs require 24 to 48 hours of incubation for growth.", "A"),
# SPD-STR-037
("An orthopedic implant set is sterilized for a case scheduled tomorrow. When should the set be released?",
 "After the biological indicator result is negative", ["As soon as the chemical indicator has changed", "Immediately, because implants are exempt from BI holds", "After the cycle printout is initialed"],
 "Implant loads must be monitored with a BI, and the load is quarantined until the BI is read negative. Early release is allowed only in a documented emergency, when the PCD also contains a Class 5 integrating indicator, and requires exception documentation.", "D"),
# SPD-STR-038
("After incubation, the processed steam BI shows no growth and the control BI from the same lot shows growth. What does this mean?",
 "The spores in the test BI were killed", ["The test is invalid; repeat it", "The cycle failed; recall the load", "The control was crushed too early"],
 "No growth in the processed BI means its spores were killed, and growth in the unprocessed control shows the spores and incubator were working, so the test is valid. Color changes differ by brand, so the result is read per the BI's IFU and recorded.", "D"),
# SPD-STR-039
("A BI from a hydrogen peroxide gas plasma cycle is positive. Under CDC guidance, which items are considered nonsterile?",
 "All items since the last negative BI", ["Only items from the load with the positive BI", "None until a second BI is also positive", "Only implants since that BI"],
 "CDC's guideline says that after a single positive BI with a method other than steam, items processed since the last negative BI are treated as nonsterile and retrieved if possible. The repeat-test approach for a single positive applies only to steam.", "B"),
# SPD-STR-040
("A technician reviewing a printout sees the exposure temperature dipped to 265 F during a 270 F cycle. What should happen to the load?",
 "Treat it as failed and reprocess the load", ["Release it because the chemical indicators changed", "Release it and report the dip to biomed", "Release it; take the unit out of service"],
 "Any failure to meet the required time, temperature, or pressure on the physical monitor means the cycle did not achieve sterilization. The load is reprocessed and the problem is investigated and documented.", "C"),
# SPD-STR-041
("After a sterilization failure not attributed to operator error, how many consecutive empty-chamber BI tests must pass before the sterilizer returns to service?",
 "3", ["1", "2", "5"],
 "CDC's guideline says that after a sterilization failure, a major repair, installation or relocation, three consecutive empty-chamber cycles are run with a biological and chemical indicator (plus three Bowie-Dick tests for dynamic air removal units), and the sterilizer is used only once all are negative.", "D"),
# SPD-STR-042
("Several wrapped packs come out of a steam cycle with visible moisture on the wrap. Which cause is most likely?",
 "Chamber was overloaded or the drain was clogged", ["Exposure time was too long", "Packages were placed on the bottom shelf of the cart", "Biological indicator was omitted"],
 "Wet packs usually result from overloading, poor load arrangement, a clogged drain or strainer, wet steam, or inadequate dry time. A wet pack is considered contaminated and must be reprocessed.", "B"),
# SPD-STR-043
("Which elements belong on the load control label applied to every package in a sterilizer load?",
 "Sterilizer ID, cycle number and date", ["Patient name, procedure, and surgeon", "Package weight and storage shelf location", "Technician name, home department, shift, and employee number"],
 "The lot control number identifies the sterilizer, the cycle or load number, and the date so any package can be traced to its cycle record. This information makes recalls and patient traceability possible.", "A"),
# SPD-STR-044
("During a case, a surgeon asks for IUSS of a screw set. Under CDC guidance, when may implants be flash sterilized?",
 "Only when it cannot be avoided", ["Whenever a BI is run with the cycle", "Whenever the set is wrapped first", "Never, under any circumstances"],
 "CDC's guideline says not to flash sterilize implanted devices unless it is unavoidable, and implant loads are monitored with a BI. A BI or wrapping does not make routine IUSS of implants acceptable.", "C"),
]
