CAT = "departmentalConsiderations"; SEG = "DEP"
# (stem, key, [wrong options in display order], explanation, key letter)
Q = [
# SPD-DEP-001
("IUSS records show one orthopedic set is flash sterilized almost every week because the hospital owns only one. What does CDC guidance say about this use of IUSS?",
 "It must not stand in for buying more sets", ["It is fine if each cycle is logged", "It is fine if a BI runs in every load", "It should be limited to one run a day"],
 "CDC's disinfection and sterilization guideline says not to use flash (immediate-use) steam sterilization for convenience or as an alternative to buying more instrument sets. Logging cycles or adding a BI does not make routine IUSS acceptable, which is why departments track IUSS use as a quality benchmark.", "B"),
# SPD-DEP-002
("A decontamination room thermometer reads 78 F (26 C) at the start of a shift. ASHRAE 170 sets 60 to 73 F for this room. What should the technician do first?",
 "Report it and log the reading", ["Prop the door to the clean side open", "Turn the room thermostat down to 60 F", "Read it again in an hour"],
 "A reading outside the ASHRAE 170 range is reported to the supervisor or facilities and documented, so the HVAC fault is corrected and tracked. Opening the door to the clean side breaks the pressure relationship between areas, and building HVAC settings are adjusted by facilities staff.", "D"),
# SPD-DEP-003
("Which air pressure relationship should the decontamination area have compared with adjacent areas?",
 "Negative pressure", ["Positive pressure", "Neutral pressure", "Alternating pressure"],
 "Decontamination is kept under negative pressure so that contaminated air is pulled into the room and exhausted rather than flowing into clean areas. Prep and packaging and sterile storage are kept under positive pressure.", "D"),
# SPD-DEP-004
("A technician wants to keep a capped water bottle on the counter beside the decontamination sinks. What does OSHA's Bloodborne Pathogens standard say?",
 "Drinking is banned in that work area", ["Drinks may stay there if they are capped", "Drinks may sit on a shelf above the sinks", "Drinks are banned only while sorting trays"],
 "OSHA 29 CFR 1910.1030(d)(2)(ix) prohibits eating, drinking, smoking, applying cosmetics or lip balm and handling contact lenses in work areas where occupational exposure is reasonably likely. Food and drink also may not be kept on shelves or counters where blood or other infectious materials are present.", "A"),
# SPD-DEP-005
("A sterile storage hygrometer has read 72 percent relative humidity for two days. ASHRAE 170 sets a 60 percent maximum there. What is the main risk?",
 "Wrappers take up moisture and may lose sterility", ["Static charges build up on wrapped trays", "Indicator inks on stored packs fade or bleed", "Container filters dry out and start to crack"],
 "ASHRAE 170 sets a maximum of 60 percent relative humidity for sterile storage. High humidity lets paper and nonwoven packaging absorb moisture, which can carry microorganisms through the barrier; static build-up is a low-humidity problem. The reading is reported and documented.", "B"),
# SPD-DEP-006
("A department tests a new tray-checking step on one shift. In the Plan-Do-Study-Act cycle, what happens in the Study step?",
 "Results are compared with the prediction", ["The change is rolled out to every shift", "The test is run on a small scale", "A question and a prediction are written"],
 "In the Institute for Healthcare Improvement's PDSA model, Plan states the question, the prediction and the data plan, Do runs the test on a small scale, Study analyzes the results against the prediction, and Act adapts, adopts or abandons the change.", "B"),
# SPD-DEP-007
("Environmental services asks in which order the Central Service work areas should be cleaned. What is the correct order?",
 "Sterile storage first, decontamination last", ["Decontamination first, sterile storage last", "Busiest area first, while traffic is low", "Any order if each area has its own mop"],
 "Cleaning moves from the cleanest area to the dirtiest so soil is never carried into clean areas. Decontamination is cleaned last, and it should also have its own cleaning equipment.", "A"),
# SPD-DEP-008
("A technician splashes enzymatic detergent in one eye. Within how many seconds should an emergency eyewash station be reachable, and for how long should the eye be flushed?",
 "10 seconds; flush for 15 minutes", ["30 seconds; flush for 5 minutes", "60 seconds; flush for 10 minutes", "5 seconds; flush for 2 minutes"],
 "ANSI Z358.1 requires an eyewash to be reachable within 10 seconds on an unobstructed path. Eyes should be flushed for at least 15 minutes before seeking medical evaluation.", "D"),
# SPD-DEP-009
("A gallon container of high-level disinfectant cracks and spills on the decontamination floor. Where should the technician look for spill and first aid instructions?",
 "The product's Safety Data Sheet", ["The sterilizer's manual", "The facility's exposure control plan", "The department's monthly safety checklist"],
 "OSHA's Hazard Communication standard requires a Safety Data Sheet for every hazardous chemical, with sections on first aid, accidental release, handling, and disposal. SDSs must be readily accessible to staff.", "B"),
# SPD-DEP-010
("A new technician arrives wearing scrubs laundered at home. According to accepted practice, what should the supervisor do?",
 "Have them change into facility-laundered scrubs", ["Allow it if the scrubs were washed in hot water", "Allow it if a cover gown is worn over them", "Allow it in prep and packaging but not in decon"],
 "Scrub attire should be laundered by the facility or its contracted laundry, put on at work, and changed daily or when soiled. Home washing cannot be shown to meet healthcare laundry standards, whatever the water temperature, and a cover gown does not fix it.", "B"),
# SPD-DEP-011
("Why are artificial nails prohibited for Central Service technicians?",
 "They hold more bacteria and can tear gloves", ["They scratch the finish on stainless instruments", "They react with cleaning chemicals and lift", "They cause false alarms on insulation testers"],
 "Artificial nails and chipped polish carry higher bacterial counts than natural nails, are hard to clean under, and can tear gloves. Natural nails should be kept short and clean.", "C"),
# SPD-DEP-012
("When washing hands with soap and water, for at least how many seconds should hands be scrubbed?",
 "20", ["5", "10", "45"],
 "Hand hygiene with soap and water should include at least 20 seconds of vigorous scrubbing of all hand surfaces. Hands are washed on arrival, after removing gloves, after breaks, and before leaving the department.", "B"),
# SPD-DEP-013
("What direction should workflow and traffic move through a Central Service department?",
 "One way, from dirty areas to clean areas", ["One way, from clean areas to dirty areas", "In both directions through a shared corridor", "Whichever route is shortest for each cart"],
 "Items and staff move in one direction from decontamination to prep and packaging, sterilization, and sterile storage. This prevents contaminated items from re-entering clean areas.", "C"),
# SPD-DEP-014
("A technician props open the door between decontamination and prep and packaging to move carts faster. What is the main problem?",
 "The pressure difference between rooms is lost", ["The room's air change rate rises too high", "Prep humidity drops below the ASHRAE limit", "Sterilizer steam drifts into decontamination"],
 "Doors between decontamination and clean areas stay closed so negative pressure in decontamination and positive pressure on the clean side are kept. With the door open the pressure difference is lost and contaminated air can move toward the clean side.", "C"),
# SPD-DEP-015
("A technician must move a 40 pound orthopedic tray from a floor-level cart. Which lifting technique is correct?",
 "Bend the knees and keep the load close", ["Bend at the waist, knees locked", "Twist the torso while lifting to save steps", "Hold the tray at arm's length to keep it level"],
 "Proper body mechanics use the legs rather than the back, keep the load close to the body, and avoid twisting. Heavy trays should also be stored at waist height when possible.", "C"),
# SPD-DEP-016
("Which federal agency clears high-level disinfectants and liquid chemical sterilants for use on medical devices?",
 "FDA", ["EPA", "OSHA", "CDC"],
 "CDC's guideline lists glutaraldehyde, ortho-phthalaldehyde, hydrogen peroxide and peracetic acid products as cleared by the FDA as high-level disinfectants or sterilants, and says to follow the FDA-cleared label claim. The EPA registers environmental surface disinfectants; OSHA protects workers; CDC writes guidance but clears no products.", "A"),
# SPD-DEP-017
("A hospital must meet the Conditions of Participation to take part in Medicare and Medicaid. Which agency issues them?",
 "CMS", ["The Joint Commission", "FDA", "OSHA"],
 "The Centers for Medicare & Medicaid Services (CMS) publishes the hospital Conditions of Participation in 42 CFR 482, the health and safety requirements a hospital must meet to take part in Medicare and Medicaid. The Joint Commission is an accrediting organization that surveys hospitals, but it does not issue the federal conditions.", "D"),
# SPD-DEP-018
("Under OSHA's Bloodborne Pathogens standard, how often must the employer review and update the written exposure control plan?",
 "At least once a year", ["Every five years", "Only after an exposure incident", "Every three years with policy review"],
 "The standard requires the exposure control plan to be reviewed and updated at least annually, and whenever tasks or procedures change, including a review of safer sharps devices. Waiting for an incident or a five-year cycle leaves outdated protections in place.", "A"),
# SPD-DEP-019
("Which federal agency registers the disinfectants used on Central Service work surfaces?",
 "Environmental Protection Agency (EPA)", ["Centers for Medicare and Medicaid Services", "Occupational Safety and Health Administration", "The Joint Commission"],
 "The EPA registers environmental surface disinfectants and assigns registration numbers found on labels. The FDA regulates sterilants and high-level disinfectants used on medical devices.", "A"),
# SPD-DEP-020
("A department begins reprocessing flexible endoscopes. Which ANSI/AAMI document specifically addresses this process?",
 "ST91", ["ST79", "ST41", "ST58"],
 "ST91 covers flexible and semi-rigid endoscope processing. ST79 covers steam sterilization, ST41 covers ethylene oxide, and ST58 covers chemical sterilization and high-level disinfection.", "D"),
# SPD-DEP-021
("How do AAMI standards and AORN guidelines differ from OSHA and FDA regulations?",
 "Standards are voluntary; regulations are law", ["Standards apply only to manufacturers of devices", "Regulations are updated more frequently than voluntary standards", "Standards carry criminal penalties when violated"],
 "AAMI and AORN publish voluntary recommended practices, while OSHA and FDA rules are laws that must be followed. Accrediting bodies and surveyors often expect facilities to follow the voluntary standards as well.", "C"),
# SPD-DEP-022
("A biological indicator from yesterday's 2:00 PM steam load turns positive. Which record allows the department to identify and recall the affected items?",
 "The sterilizer load record", ["The Bowie-Dick test record", "The chemical inventory sheet", "The preventive maintenance schedule"],
 "Load records list the sterilizer, cycle, date, time, operator, and contents of each load. This traceability is what makes a recall possible when a monitor fails.", "A"),
# SPD-DEP-023
("What primarily determines how long sterilization records must be retained?",
 "Facility policy and state law", ["The sterilizer manufacturer's warranty", "The department manager's preference", "The HSPA certification renewal cycle"],
 "Retention periods are set by facility policy, which must meet state statutes of limitation and accrediting body requirements. Records are legal documents that may be needed years later.", "B"),
# SPD-DEP-024
("A technician cuts a hand on a sharp instrument but the wound is minor. What should the technician do about documentation?",
 "File an incident report before shift end", ["Document it only if the wound later becomes infected", "Tell the supervisor; no form is needed if minor", "Report it only if it needs first aid or stitches"],
 "Incident reports must be completed promptly and factually for any injury, no matter how minor. They protect the employee and let the facility identify hazards and trends.", "C"),
# SPD-DEP-025
("In the Six Sigma quality program, what do the letters DMAIC stand for?",
 "Define, Measure, Analyze, Improve, Control", ["Design, Monitor, Assess, Inspect, Correct", "Detect, Map, Adjust, Implement, Check", "Describe, Manage, Audit, Instruct, Confirm"],
 "DMAIC is the structured Six Sigma method for improving existing processes. Each phase builds on data gathered in the previous one.", "C"),
# SPD-DEP-026
("A department labels every shelf, removes unused items, and posts a standard cleaning schedule for the assembly area. Which LEAN tool is being used?",
 "5S", ["FMEA", "PDCA", "DMAIC"],
 "5S stands for Sort, Set in order, Shine, Standardize, and Sustain. It organizes the workplace so needed items are easy to find and problems are easy to see.", "B"),
# SPD-DEP-027
("The OR reports the same laparoscopic tray has arrived missing a grasper three times this month. Which quality approach is most appropriate?",
 "Do a root cause analysis of tray assembly", ["Discipline the technician who most recently built the tray", "Add a spare grasper to the tray each time", "Retrain all staff on the tray in one in-service"],
 "Root cause analysis looks for the process failure behind a repeated error, such as a wrong count sheet or missing instrument stock, rather than blaming one person. A spare grasper or a one-off in-service hides the symptom without fixing the cause.", "A"),
# SPD-DEP-028
("Before a new loaner-tray process goes live, a team lists each step, how it could fail and how severe each failure would be. Which quality tool is this?",
 "Failure mode and effects analysis", ["Root cause analysis", "Lean value stream mapping", "Six Sigma control chart review"],
 "Failure mode and effects analysis (FMEA) is proactive: it takes each step of a planned process, asks how it could fail and how bad the effect would be, and fixes the worst risks first. Root cause analysis is done after an event, a value stream map shows flow and waste, and a control chart tracks a running process.", "B"),
]
