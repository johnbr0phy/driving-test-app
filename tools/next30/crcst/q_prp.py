CAT = "preparationPackaging"; SEG = "PRP"
# (stem, key, [wrong options in display order], explanation, key letter)
Q = [
# SPD-PRP-001
("A technician is removing a hot instrument tray from the washer-disinfector just after the cycle ends. What is the correct practice?",
 "Use heat-resistant gloves; let it cool", ["Rinse it with cold tap water to cool it", "Lift it out with a folded dry towel", "Spray it with instrument milk while hot"],
 "Trays and carts leaving a washer-disinfector are hot enough to cause burns. Technicians should wear heat-resistant gloves and allow items to cool before inspection and assembly begin.", "B"),
# SPD-PRP-002
("Before using a heat sealer for the day, what should a technician do to verify it is working properly?",
 "Seal a test pouch and check the seal", ["Run the sealer empty for ten minutes to warm up", "Wipe the sealing bar with silicone lubricant", "Reduce the temperature to the lowest setting available"],
 "Heat sealers should be checked each day of use per the manufacturer's IFU by sealing a pouch and examining it for a complete, uniform seal with no gaps, wrinkles, or channels. A failed seal allows contaminants to enter the package after sterilization.", "A"),
# SPD-PRP-003
("An insulation tester alarms when a laparoscopic grasper is scanned during inspection. What should the technician do?",
 "Take it out of service and send for repair", ["Wrap the damaged area with autoclave tape and continue", "Place the instrument in the set and note the alarm", "Retest it after applying water-soluble lubricant to the shaft"],
 "An alarm means a break in the insulation that could let electrosurgical current leak and burn a patient. The instrument is taken out of service, tagged, documented and sent for repair; tape or lubricant does not restore insulation.", "C"),
# SPD-PRP-004
("Why is lighted magnification recommended at inspection workstations in the preparation and packaging area?",
 "It shows soil and damage too small to see", ["It sterilizes small instrument surfaces with dry heat", "It eliminates the need for functional testing of instruments", "It reduces the drying time of instrument lumens"],
 "Residual bioburden, hairline cracks, and corrosion are often too small to see unaided. Lighted magnification lets the technician find these defects before the item is packaged and sterilized.", "D"),
# SPD-PRP-005
("While inspecting a rongeur in prep and packaging, a technician finds bone cement in its jaws. What should be done?",
 "Send it back to decontamination", ["Pick it off at the prep table, then pack it", "Pack it; the steam cycle will loosen it", "Wipe it with alcohol, then pack it"],
 "CDC's guideline says items must be cleaned before sterilization because residual soil acts as a barrier to the sterilant. Cement, tissue or other matter found at inspection means the item goes back to decontamination for recleaning, never into a package.", "B"),
# SPD-PRP-006
("A technician finds corrugated cardboard shipping boxes stored on a shelf in the preparation area. Why is this a problem?",
 "It sheds dust and may carry pests", ["It absorbs moisture and raises humidity", "It absorbs indicator ink from labels", "It blocks the return air vents"],
 "Corrugated cardboard gives off dust and lint and can carry insects and microorganisms picked up in shipping. Supplies are taken out of shipping cartons in the break-out area before they enter clean areas.", "C"),
# SPD-PRP-007
("The indicator tape on a wrapped tray has changed color after a cycle. What does this show?",
 "The pack went through a cycle", ["The contents of the tray are sterile", "Steam reached the center", "The load's biological indicator passed"],
 "CDC's guideline says chemical indicators on the outside of each pack show that it was processed, but they do not prove sterilization was achieved. An internal indicator checks sterilant penetration, and only the BI tests the cycle's killing power.", "A"),
# SPD-PRP-008
("While wrapping a tray, a technician leaves a loose fold of wrap standing up off the tray. Which wrapping fault does CDC guidance say to avoid?",
 "Tenting", ["Channeling", "Strike-through", "Wicking"],
 "CDC's guideline says wrapping should be done so as to avoid tenting and gapping, which leave loose wrap that can tear or let contaminants in. Channeling is a fault in a pouch seal, strike-through is fluid soaking through a barrier, and wicking is moisture drawn through a material.", "D"),
# SPD-PRP-009
("A technician rubs an orange-brown spot on a hemostat with a pencil eraser and it comes off, leaving smooth metal. What does this indicate?",
 "A surface stain rather than rust", ["Rust, so it goes out of service", "Pitting that will spread during sterilization", "Residual bone cement needing enzymatic soaking"],
 "The eraser test distinguishes stains from rust. If the discoloration rubs off and the metal beneath is smooth, it is a stain; if pitting or roughness remains, it is corrosion and the instrument should be removed.", "B"),
# SPD-PRP-010
("How is the sharpness of a standard surgical scissor longer than 4 inches typically tested?",
 "Cutting red test material cleanly to the tips", ["Cutting through a folded index card two or three times", "Cutting yellow latex test material", "Cutting a strip of indicator tape"],
 "Scissors 4 inches or longer are tested with red scissor test material, while finer scissors use thinner yellow material. The blades must cut cleanly all the way to the tips without snagging or tearing.", "C"),
# SPD-PRP-011
("A needle holder is clamped on a suture needle at the second ratchet, and the needle rotates easily. What does this indicate?",
 "The jaw inserts are worn and need replacement", ["The suture needle is the wrong size for the jaws", "The ratchet is too tight for normal use", "The box lock needs lubrication before sterilization"],
 "A needle holder in good condition grips a needle firmly so it cannot be turned. Movement indicates the tungsten carbide inserts are worn, and the instrument should be removed and sent for repair.", "D"),
# SPD-PRP-012
("A hemostat locked on the first ratchet springs open when lightly tapped against the technician's palm. What should be done?",
 "Tag it and take it out of service", ["Lubricate the ratchet and return it to the set", "Lock it on the third ratchet instead", "Remove it from the set and pouch it alone"],
 "A working ratchet stays locked when the instrument is tapped. One that springs open could release tissue or a vessel during surgery, so it is tagged, taken out of service and sent for repair.", "A"),
# SPD-PRP-013
("During inspection of hinged instruments, which area should be examined most closely for cracks?",
 "The box lock", ["The finger rings", "The serrated jaw tips", "The shank midpoint"],
 "The box lock bears the greatest stress and is the most common site of hairline cracks. Cracks there trap soil and can cause the instrument to break during use.", "B"),
# SPD-PRP-014
("A Kerrison rongeur tears an index card instead of cutting it cleanly during testing. What does this mean?",
 "Its cutting edges are dull or misaligned", ["The index card was too thin for the test", "The rongeur needs water-soluble lubricant on the hinge", "The rongeur passed and may be assembled"],
 "A rongeur with sharp, aligned cutting edges bites cleanly through an index card. Tearing or a ragged edge indicates dullness or misalignment, so the instrument should be removed and sent for repair.", "C"),
# SPD-PRP-015
("Which lubricant is appropriate for surgical instruments after cleaning and before steam sterilization?",
 "Water-soluble instrument milk", ["Silicone-based spray lubricant", "Light mineral oil on the hinges", "Petroleum jelly on box locks"],
 "Only water-soluble, steam-permeable lubricants should be used. Silicone, mineral oil, and petroleum products coat surfaces and can block sterilant contact, preventing sterilization.", "D"),
# SPD-PRP-016
("A technician notices that the tip of a tissue forceps was spot-welded by a previous repair. What is the correct action?",
 "Take it out of service; welds can break", ["Polish the weld smooth and return it to the tray", "Use it only for non-critical procedures until replaced", "Remove only the weld burr and pack it"],
 "A spot-welded tip is not an acceptable repair because the weld can break during surgery and leave a fragment in the patient. The instrument is tagged, taken out of service and replaced or properly repaired.", "A"),
# SPD-PRP-017
("While assembling a set, a listed instrument is missing and no replacement is available. What should the technician do?",
 "Record the missing item on the count sheet and label", ["Sterilize the set without noting the shortage", "Substitute any similar instrument without documenting", "Hold the entire set in the department until the item is found"],
 "Missing items and substitutions must be documented on the count sheet and noted on the package label so the surgical team is informed. Facility policy determines whether the set may be released.", "B"),
# SPD-PRP-018
("Which identification method marks an instrument permanently without creating a surface crevice that traps soil?",
 "Laser etching on the instrument surface", ["Engraving with a metal stylus", "Colored identification tape wrapped around the shank", "Stamping the handle with a steel die"],
 "Laser etching marks the surface without cutting into it, so it does not create crevices that harbor soil or start corrosion. Engraving and stamping can damage the protective passivation layer.", "C"),
# SPD-PRP-019
("What is required of a tip protector used on a sharp instrument within a set?",
 "Validated for the method and vented", ["Made of latex so it grips the tip", "Sealed tightly over the whole tip", "Reused for several loads"],
 "Tip protectors must be validated for the sterilization process and be vented or porous so the sterilant can reach the tip. A protector that seals the tip creates an unsterilized surface.", "D"),
# SPD-PRP-020
("A technician closes all hemostat ratchets before wrapping a tray so instruments stay tidy. Why is this incorrect?",
 "Sterilant cannot reach closed box locks", ["Closed ratchets add weight to the set", "Closed instruments cannot be counted accurately", "Closed hemostats tear the tray liner"],
 "Hinged instruments must be placed open and unlocked so the sterilant can contact the box lock and jaw surfaces. Stringers or racks keep open instruments organized without closing them.", "A"),
# SPD-PRP-021
("How should nested basins of graduated sizes be prepared for steam sterilization?",
 "Separated by absorbent, non-linting material", ["Stacked tightly together with the openings facing up", "Wrapped individually in peel pouches", "Placed in a rigid container with no liner"],
 "Nested basins are separated with absorbent, non-linting material so steam can reach every surface and condensate can wick away. They are positioned to drain, and the set weight is kept within limits.", "B"),
# SPD-PRP-022
("Which chemical indicator type reacts to all critical process variables and is designed to correlate with biological indicator performance?",
 "Type 5 integrating indicator", ["Type 1 process indicator", "Type 3 single-variable indicator", "Type 2 Bowie-Dick indicator"],
 "Type 5 integrating indicators respond to all critical variables such as time, temperature, and steam, and their performance is correlated to a biological indicator. Type 6 emulating indicators are cycle-specific.", "C"),
# SPD-PRP-023
("Where should the internal chemical indicator be placed inside a wrapped instrument set?",
 "Where sterilant has the most trouble reaching", ["Taped to the outside of the inner wrap", "On top, under the count sheet", "In the corner nearest the wrap closure"],
 "The internal indicator goes in the location that presents the greatest challenge to sterilant penetration, usually the center of the set. Multi-level trays need an indicator on each level.", "A"),
# SPD-PRP-024
("According to ANSI/AAMI ST79, what is the maximum total weight for a containerized instrument set, including the container?",
 "25 pounds", ["10 pounds", "15 pounds", "20 pounds"],
 "ST79 recommends that instrument sets not exceed 25 pounds including the container or tray. Heavier sets are difficult to dry, create wet packs, and increase ergonomic injury risk.", "D"),
# SPD-PRP-025
("Which packaging material must not be used for hydrogen peroxide gas plasma sterilization?",
 "Cellulose-based paper wrap", ["Tyvek-plastic peel pouches", "Polypropylene nonwoven wrap", "Rigid containers with approved filters"],
 "Cellulose materials such as paper absorb hydrogen peroxide and cause the cycle to cancel. Only validated materials such as Tyvek pouches and polypropylene wrap are compatible with gas plasma.", "B"),
# SPD-PRP-026
("Peel pouches are most appropriate for which type of item?",
 "Small, lightweight single instruments", ["Heavy orthopedic instrument sets with trays", "Large stainless steel basin sets", "Multi-level tray assemblies"],
 "Peel pouches are designed for small, lightweight items such as a single instrument. Heavy or sharp items can puncture or stress the seal and should be wrapped or containerized instead.", "C"),
# SPD-PRP-027
("When double peel pouching, how should the inner pouch be prepared?",
 "Sized to lie flat inside the outer pouch", ["Folded in half to fit the outer pouch", "Sealed with autoclave tape instead of heat", "Placed paper side facing the outer plastic"],
 "The inner pouch must lie flat without folding, with plastic facing plastic, so the sterilant can penetrate and the indicators are readable. Folding traps air and blocks sterilant contact.", "D"),
# SPD-PRP-028
("What is meant by the simultaneous double wrapping technique?",
 "Two sheets folded together as one", ["Two sheets wrapped one after the other", "The inner wrap is taped before the outer", "One sheet folded twice"],
 "In simultaneous (nonsequential) wrapping, two sheets, often bonded at the edges, are folded around the tray as one. In sequential wrapping the inner sheet is folded completely first, then the outer sheet is folded the same way.", "A"),
# SPD-PRP-029
("A self-seal pouch is found with the flap folded below the adhesive line, leaving an open channel. What should be done?",
 "Repackage the item in a new pouch", ["Press the flap again with firm pressure", "Cover the channel with indicator tape", "Sterilize the pouch and inspect the seal after the cycle"],
 "Self-seal pouches must be folded exactly on the adhesive line to form a complete seal. A channel is a breach, and the item must be repackaged in a new pouch before sterilization.", "C"),
# SPD-PRP-030
("Before assembling a rigid sterilization container, which components should be inspected?",
 "Gaskets, filter plates, valves and latches", ["The indicator color and lot number", "The sterilizer chamber drain screen", "The count sheet and tracking label"],
 "Rigid containers depend on intact gaskets, secure filter retention plates, functioning valves, and working latches to maintain sterility. Any damaged component means the container must be removed from use.", "A"),
# SPD-PRP-031
("On a paper-plastic peel pouch, which side allows steam to penetrate and air to escape?",
 "The paper side", ["The plastic side", "The sealed edge", "The chevron corner"],
 "The paper side is porous, allowing air removal and sterilant penetration. The plastic side is impermeable, which is why pouches are loaded paper to plastic in the sterilizer.", "B"),
# SPD-PRP-032
("Heat-sealed pouches are peeling open easily right after sealing. What is the most likely cause?",
 "Sealer temperature below its setting", ["The pouches are too small", "The internal indicator is too thick", "The paper side was labeled first"],
 "Weak seals usually mean the sealer is not at the validated temperature or pressure. The sealer should be checked against the IFU and repaired before further pouches are processed.", "D"),
# SPD-PRP-033
("What type of writing instrument should be used to label packages in the preparation area?",
 "Non-toxic, indelible felt-tip marker", ["Ballpoint pen with black permanent ink", "Graphite pencil", "Permanent paint pen"],
 "Labels are written with a non-toxic, indelible felt-tip marker so the ink does not bleed, fade, or contaminate contents. Ballpoint pens and pencils can puncture or tear packaging.", "A"),
# SPD-PRP-034
("When labeling a wrapped package, where should the technician write the information?",
 "On the indicator tape or a label", ["Directly on the outer wrap with a marker", "On the inner wrap flap", "On the count sheet inside"],
 "Writing on the indicator tape or an approved label avoids weakening the wrap and keeps the ink from migrating through the barrier. Information should never be written directly on the wrapper.", "D"),
# SPD-PRP-035
("When labeling a peel pouch, where should the information be written?",
 "On the plastic side, outside the seal area", ["On the paper side directly above the seal line", "Across the heat seal line", "On the inside of the chevron end"],
 "Information is written on the plastic side outside the seal so the marker does not compromise the porous paper or the seal. Ink on the paper side can wick through into the package.", "B"),
# SPD-PRP-036
("What can a technician check with a video borescope at the inspection station?",
 "The inside of lumens and channels", ["Insulation on laparoscopic shafts", "The seal width on peel pouches", "The sharpness of scissor blades"],
 "A video borescope is a thin camera passed through a device's internal passages, such as the lumens of endoscopes and cannulas, to find debris, moisture, kinks and damage that cannot be seen from outside. Insulation needs an insulation tester and scissors need test material.", "C"),
# SPD-PRP-037
("A set containing orthopedic screws and plates is being labeled. What special identifier should be added?",
 "Implant", ["STAT priority", "Loaner set", "IUSS cycle"],
 "Implant sets must be clearly identified so they are sterilized with a biological indicator and quarantined until the BI result is read. Clear labeling prevents premature release.", "D"),
# SPD-PRP-038
("Why should a vendor loaner set be labeled with a special identifier?",
 "So it can be tracked and returned", ["So it can skip biological indicator monitoring entirely", "So it can be stored with implant sets", "So it can bypass the count sheet process"],
 "Loaner sets are not facility property and must be tracked through processing, use, and return to the vendor. The identifier also flags that vendor IFU and count sheets apply.", "A"),
# SPD-PRP-039
("What does an event-related sterility statement on a package label mean?",
 "It stays sterile until something damages the pack", ["The package expires 30 days after its sterilization date", "The package must be resterilized monthly", "The package can be used for one event only"],
 "Event-related sterility means the package stays sterile unless an event such as moisture, a tear, or a dropped package compromises it. Shelf life is not time-based under this approach.", "C"),
# SPD-PRP-040
("A technician writes the set name directly on the wrapper with a ballpoint pen. Why is this unacceptable?",
 "The pen point can puncture the wrap", ["Ballpoint ink changes color during sterilization", "Ballpoint ink reacts with the indicator tape", "Ballpoint ink fades and becomes unreadable"],
 "Pressing with a ballpoint pen can puncture or weaken the wrap, opening a path for contaminants. Labels are written with an indelible felt-tip marker on the indicator tape or a label, never on the wrapper itself.", "B"),
]
