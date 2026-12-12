CAT = "cleaningDecontamination"; SEG = "DEC"
# (stem, key, [wrong options in display order], explanation, key letter)
Q = [
# SPD-DEC-001
("Under the OSHA Bloodborne Pathogens standard, when must an employer offer the hepatitis B vaccination to a newly hired decontamination technician?",
 "Within 10 working days of assignment", ["Only after a documented exposure incident", "Within 90 days of completing orientation", "Only if requested in writing"],
 "OSHA 29 CFR 1910.1030 requires employers to make the hepatitis B vaccine available at no cost within 10 working days of initial assignment to any employee with occupational exposure. An employee may sign a declination form and still accept the vaccine later.", "A"),
# SPD-DEC-002
("A technician sustains a needlestick from a contaminated suture needle while sorting a soiled tray. What should the technician do first?",
 "Wash the site and report it at once", ["Finish sorting the tray, then report it", "Squeeze it to bleed, then wash it", "Soak the site in bleach, then report"],
 "An exposure incident calls for immediate first aid (washing the site with soap and water) and prompt reporting, so the post-exposure evaluation in the exposure control plan can start at once. Squeezing the wound or applying bleach or other caustic agents is not recommended, and reporting is never delayed.", "B"),
# SPD-DEC-003
("Why is dried bioburden on instruments much harder to remove than fresh soil?",
 "Proteins bond to the metal and biofilm forms", ["Dried soil hardens into an inert mineral scale", "Drying makes enzymes in the detergent inactive", "Dried soil repels water-based detergents"],
 "As blood and tissue dry, proteins coagulate and bond to surfaces, and microorganisms begin forming biofilm, a protective matrix that shields them from detergents and disinfectants. This is why point-of-use treatment keeps instruments moist and why soiled items should be cleaned as soon as possible.", "C"),
# SPD-DEC-004
("Instruments used on high-risk tissue of a patient with suspected Creutzfeldt-Jakob disease should be handled how after the procedure?",
 "Kept moist and held per the prion protocol", ["Sent through the routine washer cycle", "Soaked in alcohol, then steam sterilized", "Wiped with a quat, then cleaned routinely"],
 "Prions are not reliably destroyed by routine cleaning and sterilization, and drying makes them harder to remove; alcohol fixes protein to the surface. Instruments that touched high-risk tissue (brain, spinal cord, eye) of a suspected CJD patient are kept moist, kept apart and handled per the facility's prion protocol, which may call for special cycles or disposal.", "D"),
# SPD-DEC-005
("Which healthcare pathogen forms spores that alcohol-based hand rubs do not reliably remove or kill?",
 "Clostridioides difficile", ["Methicillin-resistant Staphylococcus aureus", "Pseudomonas aeruginosa", "Hepatitis B virus"],
 "Clostridioides difficile is a spore-forming bacterium, and bacterial spores resist alcohol. Hands exposed to this organism must be washed with soap and water to physically remove spores, and surfaces require a sporicidal agent such as a chlorine-based disinfectant.", "A"),
# SPD-DEC-006
("A used instrument tray is being sent from the OR to decontamination. Which transport method meets requirements?",
 "A closed, leak-proof, labeled container", ["An open basin under a moist towel", "A closed cart with no biohazard label", "A sealed plastic bag on an open cart"],
 "OSHA and AAMI ST79 require contaminated items to be carried in closed containers or carts that are leak-proof, puncture-resistant and labeled or color-coded as biohazard. A moist towel keeps soil from drying but does not make an open basin a transport container.", "B"),
# SPD-DEC-007
("Which glove type is appropriate for manual cleaning of soiled instruments in the decontamination area?",
 "Heavy-duty utility gloves", ["Sterile surgical latex gloves", "Two pairs of thin exam gloves", "Cut-resistant cotton liner gloves"],
 "Decontamination PPE includes fluid-resistant gown, general-purpose utility gloves, face protection, head cover, and shoe covers. Utility gloves resist punctures and tears from sharp instruments far better than thin exam gloves and should be changed when soiled or damaged.", "C"),
# SPD-DEC-008
("What is the purpose of the cold-water pre-rinse phase at the start of a washer-disinfector cycle?",
 "Flush gross soil without setting protein", ["Activate the enzymes before the main wash", "Remove detergent residue from the last load", "Warm the load for the thermal phase"],
 "A typical cycle runs pre-rinse, enzyme wash, detergent wash, rinse, thermal disinfection and drying. The cool pre-rinse flushes away gross soil without the heat that would coagulate protein and make it harder to clean off in later phases.", "D"),
# SPD-DEC-009
("Which items should not be placed in an ultrasonic cleaner?",
 "Chrome-plated instruments", ["Stainless steel hemostats", "Cannulated suction tips", "Orthopedic reamers"],
 "Cavitation can lift plating off chrome-plated instruments, and mixing dissimilar metals in the tank can cause electrolytic damage. Ultrasonic cleaning is ideal for stainless steel items with lumens, serrations, and hard-to-reach surfaces.", "A"),
# SPD-DEC-010
("Why is fresh ultrasonic cleaner solution run for a period before instruments are added?",
 "To degas the solution so cavitation works", ["To heat the solution to disinfection temperature", "To mix the solution evenly through the tank", "To rinse detergent residue from the tank walls"],
 "Fresh water holds dissolved air that absorbs ultrasonic energy and weakens cavitation. Running the unit for the time the operator manual gives (degassing) drives the air out so the collapsing bubbles can scrub instrument surfaces.", "B"),
# SPD-DEC-011
("Before immersing a flexible endoscope for manual cleaning, what should the technician do?",
 "Run a leak test on the scope", ["Wipe the outside with 70% alcohol", "Run an AER pre-rinse per its IFU", "Flush the channels with HLD first"],
 "A leak test finds breaches in the sheath or channels before fluid can get in and damage the scope. A scope that fails is taken out of service and sent for repair rather than immersed. Disinfection comes only after manual cleaning.", "C"),
# SPD-DEC-012
("An enzymatic detergent IFU specifies a water temperature range. Why is water hotter than about 110 F (43 C) usually avoided?",
 "It bakes protein soil onto the instruments", ["It makes the solution foam over the sink", "It corrodes stainless steel surfaces", "It speeds flash rust on carbon steel"],
 "Enzymatic detergents work best in warm water within the manufacturer's range, but excessive heat coagulates blood and tissue protein, bonding it to the instrument. Always follow the detergent IFU for temperature, dilution, and contact time.", "D"),
# SPD-DEC-013
("A detergent label states a dilution of 1 ounce per gallon. The sink holds 5 gallons. How much detergent is needed?",
 "5 ounces", ["1 ounce", "10 ounces", "20 ounces"],
 "Dilution must match the manufacturer's instructions: 1 ounce per gallon multiplied by 5 gallons equals 5 ounces. Too little detergent leaves soil behind, while too much wastes product and can leave residue that is hard to rinse.", "A"),
# SPD-DEC-014
("Which brush should be selected to clean the lumen of a suction cannula?",
 "A brush matched to lumen width and length", ["A wire brush one size smaller than the lumen", "The largest brush that fits the lumen opening", "A brush one size larger than the lumen"],
 "Lumen brushes are sized to the device so the bristles touch the whole inner wall and the brush reaches the full length; the device IFU names the size. Wire brushes scratch surfaces, and a brush that is too small or too large cleans poorly.", "B"),
# SPD-DEC-015
("How often should washer-disinfector cleaning efficacy be verified with a test soil or indicator, per AAMI ST79?",
 "At least weekly, preferably daily", ["At least monthly, and after repairs", "Once each quarter at preventive maintenance", "Only after a repair or a new detergent"],
 "ANSI/AAMI ST79 recommends testing mechanical cleaning equipment at least weekly and preferably daily, as well as after major repairs. Routine testing catches declining performance before improperly cleaned instruments reach sterilization.", "C"),
# SPD-DEC-016
("A washer-disinfector efficacy indicator shows residual test soil after a cycle. What is the correct response?",
 "Stop using it and find the cause", ["Retest it and keep it in use", "Raise the chemical dose and rerun the test", "Record the result and process the next load"],
 "A failed cleaning verification test means the washer may not be cleaning instruments. The unit is taken out of service, the cause found (spray arms, detergent dosing, water temperature), the test repeated, and the failure and corrective action documented and reported.", "D"),
# SPD-DEC-017
("What does a foil test verify in an ultrasonic cleaner?",
 "That cavitation reaches the whole tank", ["That the heater has reached set temperature", "That the detergent is at the right dilution", "That each transducer draws equal power"],
 "In a foil test, aluminum foil is suspended in the operating tank and later inspected for an even pattern of pitting or perforation, which shows cavitation energy is distributed throughout the solution. Blank areas indicate weak or failed transducers.", "A"),
# SPD-DEC-018
("During a daily washer-disinfector check, which observation indicates a problem that must be corrected before use?",
 "A spray arm does not rotate freely by hand", ["Chamber is still warm from the last load", "The chemical reservoir is three-quarters full", "The cycle printout shows the thermal phase reached setpoint"],
 "Spray arms must rotate freely and have unobstructed nozzles to distribute water and detergent across the load. A binding or blocked arm leaves sections of the rack poorly cleaned, so it must be cleared or repaired before the washer is used.", "B"),
# SPD-DEC-019
("Before the first use of an automated endoscope reprocessor each day, what should the technician verify?",
 "The HLD's minimum effective concentration", ["The leak test result of the day's last scope", "The AER's spore test from the prior week", "The air pressure in the scope drying cabinet"],
 "AER and high-level disinfectant performance depends on the solution being at or above its minimum effective concentration (MEC). The MEC is checked with the manufacturer's test strip at least daily, and many facilities test before each cycle, with results documented.", "C"),
# SPD-DEC-020
("Why must results of daily cleaning verification tests be documented and retained?",
 "To show compliance and reveal trends", ["To set the washer's next preventive maintenance date", "So supplies can be reordered on time", "To prove each instrument was sterile"],
 "Documentation shows that equipment was verified before use, and trending can reveal a gradual decline before a failure. A cleaning test says nothing about sterility. Records are also reviewed in surveys and in investigations of patient events.", "D"),
# SPD-DEC-021
("After a washer-disinfector has had its pump replaced, what must be done before it returns to service?",
 "Run and record a cleaning efficacy test", ["Run one empty cycle and check for leaks", "Run three empty cycles with a BI each", "Return it to use after a visual check"],
 "Cleaning equipment is tested after any major repair to show it still cleans, and the passing result is documented before instruments are processed. An empty cycle shows nothing about cleaning, and BIs test sterilizers, not washers.", "A"),
# SPD-DEC-022
("Why does operator care for a washer-disinfector include emptying the drain strainers?",
 "Debris can clog the pump and spray nozzles", ["Debris lowers the thermal phase heat", "Debris dilutes the dose of detergent", "Debris sets off the IFU's low-water alarm"],
 "Strainers catch tape, paper and small debris that would otherwise clog the pump and the spray arm nozzles, leaving parts of the load poorly cleaned. Operator care in the manual includes checking and emptying them, more often when heavy debris is seen.", "B"),
# SPD-DEC-023
("Instruments come out of a washer-disinfector with soil remaining only in one section of the rack. What is the most likely cause?",
 "A clogged or blocked spray arm nozzle", ["The chemical tank was overfilled", "Thermal phase ran too long", "Water pressure was too high"],
 "Soil left in a localized area usually points to poor spray coverage from a clogged nozzle, a jammed spray arm, or an item blocking the spray. Check and clear spray arms and nozzles, then re-run the load.", "C"),
# SPD-DEC-024
("A washer-disinfector displays a low-detergent alarm mid-cycle. What should the technician do?",
 "Refill the detergent and rerun the load", ["Release it since the rinse removed the soil", "Pour detergent into the chamber by hand", "Let it finish, then top up the supply"],
 "A low-detergent alarm means the load may have been washed without adequate chemistry, so it cannot be considered clean. Replace the detergent container, verify the feed line is drawing, and rerun the load through a complete cycle.", "D"),
# SPD-DEC-025
("Which outlet should critical decontamination equipment be plugged into so it keeps running during a power failure?",
 "A red emergency-power outlet", ["Any standard wall outlet", "A ground-fault outlet near the sink", "An outlet on an extension cord"],
 "Red (or otherwise marked) outlets are connected to the facility's emergency generator and remain powered during an outage. Technicians should know which outlets are on emergency power so essential equipment and lighting stay operational.", "A"),
# SPD-DEC-026
("Why should a technician check at each shift that a washer-disinfector's chemical feed line is drawing detergent?",
 "A kinked or empty line stops the dose", ["The line must be primed before each load", "Feed lines must be replaced each shift", "A drawing line warms the rinse water"],
 "If a feed line is empty, kinked, or clogged, the washer runs without detergent and loads are not cleaned even though the cycle completes normally. Checking the container level and line each shift, and confirming the dose is delivered, prevents silent cleaning failures.", "B"),
# SPD-DEC-027
("A cart washer shows an error code the technician does not recognize. What is the correct action?",
 "Check the manual and tell the supervisor", ["Reset the breaker and run it again", "Keep using it until service arrives", "Power the washer off and on, then rerun"],
 "Operator manuals explain each alarm and the operator-level response; anything beyond that requires the supervisor and biomedical or service staff. Equipment with an unresolved fault should not be used until the problem is identified and corrected.", "C"),
# SPD-DEC-028
("A tray arrives from the OR with dried blood and no evidence of point-of-use treatment. What should the technician do?",
 "Clean it and report the lapse", ["Return it to the OR to be wiped and sprayed", "Clean it as usual; no report is needed", "Soak it overnight in enzymatic solution"],
 "Point-of-use treatment (wiping gross soil and keeping instruments moist) is the user department's job, and lapses are reported so they can be corrected. The tray is still fully cleaned in decontamination, which may need extra soaking because dried soil is harder to remove; an overnight soak is not a cleaning step.", "D"),
# SPD-DEC-029
("A loaner tray arrives from a vendor wrapped and labeled 'sterile.' How should it be handled?",
 "Clean, inspect and sterilize it in-house", ["Store it on the sterile shelf as received", "Wipe the wrap and send it to the OR", "Open it in the OR and check its internal CI"],
 "Loaner instruments must be treated as contaminated on receipt because the facility cannot verify how they were processed, handled, or transported. They are decontaminated, inspected, assembled per the vendor's IFU, and sterilized in-house before use.", "A"),
# SPD-DEC-030
("When preparing a hinged instrument such as a hemostat for cleaning, how should it be positioned?",
 "Opened fully with ratchets unlocked", ["Closed on the first ratchet to protect tips", "Wrapped in a towel to protect the tips", "Stacked to save basket space"],
 "Hinged instruments must be opened so water and detergent reach the box lock and serrations, where soil collects. Multi-part instruments are disassembled per IFU, heavy items go on the bottom, and sharps are protected and positioned so they cannot injure staff.", "B"),
# SPD-DEC-031
("In the three-sink manual cleaning method, what is the purpose of the third sink?",
 "Final rinse in treated (critical) water", ["Enzymatic soak to loosen dried-on soil", "Detergent wash with brushing", "Intermediate rinse in utility water"],
 "The three-sink method is wash (detergent), intermediate rinse, and final rinse. Using treated water such as reverse osmosis or deionized water for the final rinse prevents mineral spotting and chloride-related pitting and removes residual detergent.", "C"),
# SPD-DEC-032
("Why should instruments be brushed below the surface of the water during manual cleaning?",
 "To keep contaminated droplets out of the air", ["To keep the water at the enzyme's set temperature", "To let the solution reach the lumens", "To reduce wear on the bristles of the brush"],
 "Brushing or spraying above the waterline splashes and aerosolizes contaminated fluid, exposing staff and the environment. Keep instruments and spray-gun nozzles submerged while cleaning, and wear full face protection.", "D"),
# SPD-DEC-033
("Which water should be used for the final rinse of instruments to avoid spotting and mineral residue?",
 "Critical water, such as RO or deionized", ["Utility (tap) water from the sink", "Softened utility water with chlorine added", "Water from the washer's prewash tank"],
 "AAMI TIR34 describes utility water for routine washing and critical (treated) water for final rinsing. Hard water leaves mineral spots, and chlorides in untreated water can pit stainless steel, so a treated final rinse protects instruments and reduces residues.", "A"),
# SPD-DEC-034
("How often should reusable cleaning brushes be cleaned and disinfected, at minimum?",
 "At least daily", ["Once per week", "Once per month", "After each sterilizer load"],
 "Reusable brushes collect soil and microbes and can spread them between devices. They should be cleaned and disinfected (or sterilized) at least daily per IFU and discarded when bristles are worn; single-use brushes are discarded after one use.", "B"),
# SPD-DEC-035
("Which practice helps prevent toxic anterior segment syndrome (TASS) after reprocessing ophthalmic instruments?",
 "Rinsing thoroughly with critical water", ["Soaking the instruments in glutaraldehyde before sterilizing", "Reusing single-use cannulas after ultrasonic cleaning", "Using extra enzymatic detergent for thorough cleaning"],
 "TASS is a sterile inflammatory reaction caused by residues such as detergent, endotoxin, or minerals carried into the eye. Ophthalmic instruments should be cleaned separately per IFU, rinsed thoroughly with critical water, dried, and single-use cannulas should never be reused.", "C"),
# SPD-DEC-036
("A technician finds a used scalpel blade still attached to a handle in a soiled tray. Where should the blade go after removal?",
 "A puncture-resistant sharps container", ["Regular trash in a sealed bag", "The reusable-sharps tray for reprocessing", "A red biohazard bag with other soft contaminated waste"],
 "Contaminated sharps go into closable, puncture-resistant, leak-proof, biohazard-labeled sharps containers, never into bags or regular trash. The blade should be removed with a tool or needle holder, not bare fingers, and the container replaced when it reaches the fill line.", "D"),
# SPD-DEC-037
("Under the Spaulding classification, a flexible gastroscope that contacts mucous membranes requires at least which process?",
 "High-level disinfection", ["Low-level disinfection", "Intermediate-level disinfection", "Cleaning only"],
 "Semi-critical devices contact mucous membranes or non-intact skin and require at minimum high-level disinfection after thorough cleaning. Critical devices that enter sterile tissue must be sterilized, and non-critical devices that touch intact skin need low- or intermediate-level disinfection.", "A"),
# SPD-DEC-038
("A stethoscope diaphragm that touches only intact skin is non-critical. Which disinfectant level is appropriate?",
 "Low- or intermediate-level disinfection", ["Sterilization", "High-level disinfection", "Rinsing with tap water only"],
 "Non-critical items contact only intact skin, which is an effective barrier, so low- or intermediate-level disinfectants such as quaternary ammonium compounds, alcohol, or phenolics are sufficient. High-level disinfection and sterilization are reserved for semi-critical and critical devices.", "B"),
# SPD-DEC-039
("An OPA IFU requires 12 minutes of contact at a minimum of 20 C (68 F). The solution reads 18 C. What should be done?",
 "Warm it to 20 C, then start the timer", ["Soak 12 minutes; the IFU allows a margin", "Extend the soak to 24 minutes", "Add 70% alcohol to the basin to speed disinfection"],
 "High-level disinfectants are validated at a specific concentration, temperature, and contact time; a lower temperature reduces efficacy and the facility cannot assume a longer soak compensates. Warm the solution to the required temperature, document it, and then time the full exposure.", "C"),
# SPD-DEC-040
("A technician smells a strong odor from the glutaraldehyde soak basin and feels eye irritation. What is the most likely cause?",
 "Poor ventilation or an open basin", ["The solution concentration has dropped below its MEC", "The solution temperature is too low", "The basin lid is too tight"],
 "Glutaraldehyde vapor irritates the eyes and respiratory tract, so soak basins must be covered and used in a well-ventilated area with local exhaust. Staff should wear appropriate PPE, keep a spill kit available, and report symptoms so exposure can be evaluated.", "D"),
# SPD-DEC-041
("Sodium hypochlorite (household bleach) belongs to which group of chemical disinfectants?",
 "Halogens", ["Aldehydes", "Quaternary ammonium compounds", "Phenolics"],
 "Chlorine is a halogen, so hypochlorites are halogen disinfectants; the HSPA outline lists quats, halogens and aldehydes as the main types. Glutaraldehyde and OPA are aldehydes, and quaternary ammonium compounds and phenolics are surface disinfectants of other groups.", "A"),
# SPD-DEC-042
("A test strip shows the OPA solution is below its minimum effective concentration, although the 14-day reuse life has not expired. What should the technician do?",
 "Discard the solution and prepare fresh", ["Extend soak time to compensate", "Add fresh disinfectant to top it off", "Use it until its reuse life ends"],
 "Reuse life is the maximum period a solution may be used, but it is valid only while the solution remains above MEC. A failed MEC test means the solution must be discarded immediately regardless of the date, the failure documented, and any items processed since the last passing test re-evaluated.", "B"),
# SPD-DEC-043
("After high-level disinfection of a semi-critical device, what should the final rinse use?",
 "Sterile, filtered or critical water", ["Water left in the enzymatic sink", "A second soak in fresh disinfectant", "70% alcohol alone, with no water"],
 "Rinsing removes disinfectant residue that could harm tissue, so the rinse water must not recontaminate the device. CDC's guideline calls for sterile, filtered or tap water as the IFU allows, followed for endoscopes by an alcohol rinse; alcohol alone does not rinse off the disinfectant.", "C"),
# SPD-DEC-044
("Which set of details must be recorded for each high-level disinfection of an endoscope?",
 "Patient, scope ID, technician, time and temperature", ["Surgeon, procedure, room number, and case start time", "Scope ID, brush size, detergent brand, and sink number", "Technician, scope model, leak test time, and drying time"],
 "The HSPA outline lists the technician, patient, exposure time and solution temperature among the post-disinfection records, with the solution lot and its MEC result. These let a scope be traced to the patient and to the process if a problem is found later.", "D"),
]
