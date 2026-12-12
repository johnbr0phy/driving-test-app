CAT = "patientCareEquipment"; SEG = "PCE"
# (stem, key, [wrong options in display order], explanation, key letter)
Q = [
# SPD-PCE-001
("A technician is cleaning a used infusion pump that has visible blood on its housing. Which PPE is required under OSHA's Bloodborne Pathogens Standard?",
 "Gloves, fluid-resistant gown, and face protection", ["Exam gloves only, since the pump is not sharp", "Gloves and a surgical cap to cover the hair", "A cloth lab coat, shoe covers, and a hair cover"],
 "Cleaning equipment contaminated with blood or body fluids can generate splashes and aerosols. OSHA requires PPE that prevents contact, including gloves, a fluid-resistant gown, and face and eye protection.", "A"),
# SPD-PCE-002
("Which electrical safety practice should a technician follow when inspecting patient care equipment?",
 "Take any device with a frayed cord out of service", ["Tape small cord nicks with electrical tape", "Use a two-prong adapter if the ground is gone", "Check cords only when a user reports a fault"],
 "Frayed cords, damaged plugs and missing ground pins are shock and fire hazards. The device is tagged, taken out of service and sent to biomedical engineering; cords are never taped and adapters never replace a missing ground.", "B"),
# SPD-PCE-003
("How should work flow be designed in the area where patient care equipment is processed?",
 "Soiled items move one way toward the clean area", ["Clean and soiled equipment share one entry point", "Soiled equipment is cleaned next to charging stations", "Equipment is cleaned on the patient unit before return"],
 "Equipment processing areas use a one-way flow from soiled receiving through cleaning to clean storage and distribution. This separation prevents clean equipment from being recontaminated by soiled items.", "C"),
# SPD-PCE-004
("A rental ventilator arrives from an outside vendor. What should be recorded when it is received?",
 "Receipt date, serial number and condition", ["The patient it will be assigned to", "The vendor's price and rental term only", "Only the name of the unit that asked for it"],
 "Rental and loaned equipment must be logged on receipt with the date, item description, serial number, and condition, and tracked through distribution and return. This supports billing, recalls, and accountability.", "D"),
# SPD-PCE-005
("When cleaning a returned patient care device, which practice is correct?",
 "Use a compatible EPA-registered disinfectant", ["Use alcohol hand sanitizer on a cloth", "Spray it and wipe it dry right away", "Soak the device in enzymatic detergent"],
 "Patient care equipment is cleaned and disinfected with an EPA-registered hospital disinfectant that the device maker lists as compatible, used for the label's full wet contact time. Wiping it dry at once cuts the contact time, and soaking can damage electrical parts. Consumables are removed first.", "A"),
# SPD-PCE-006
("While preparing a sequential compression device for distribution, a technician notes that the preventive maintenance label expired last month. What should be done?",
 "Hold it and send it to biomed for a check", ["Distribute it and notify biomedical engineering afterward", "Remove the old label and add a new date", "Distribute it only to low-acuity patient units"],
 "A missing or expired preventive maintenance tag means the device has not been verified as safe. It is removed from service and sent to biomedical engineering for inspection before it can be distributed.", "B"),
# SPD-PCE-007
("Before an assembled suction unit is sent to a patient unit, what should the technician do?",
 "Test that the unit works properly", ["Remove all disposable components for sterilization", "Leave the unit unplugged so it fully discharges", "Fit last week's canister if it looks clean"],
 "Equipment is assembled with new disposable components according to the IFU and then function tested before distribution. This ensures the device is ready for immediate patient use.", "C"),
# SPD-PCE-008
("How should battery-operated patient care equipment be stored while it is awaiting distribution?",
 "Clean, dry, secure and on chargers", ["With the batteries removed to prevent terminal corrosion", "On a shelf in the soiled holding room", "Unplugged, so batteries do not overcharge"],
 "Clean equipment is stored in a dry, secure area with batteries kept charged so it is ready when requested. Equipment is transported to units such as the OR, ED, or L&D with clean covers in place.", "D"),
]
