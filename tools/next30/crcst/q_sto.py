CAT = "sterileStorageInventory"; SEG = "STO"
# (stem, key, [wrong options in display order], explanation, key letter)
Q = [
# SPD-STO-001
("Under the FDA's Unique Device Identification system, which part of a UDI carries the lot number and expiration date?",
 "The production identifier", ["The device identifier", "The labeler's GS1 company prefix", "The catalog number"],
 "The FDA defines the device identifier as the fixed part that names the labeler and the model or version, and the production identifier as the variable part that carries the lot or batch, serial number, expiration date or manufacture date. Catalog numbers are the maker's ordering codes.", "B"),
# SPD-STO-002
("Who should be allowed into the sterile storage area?",
 "Only authorized, properly dressed staff", ["Any hospital employee who needs supplies", "Vendors delivering items, without escort", "Nurses from any unit, in street clothes"],
 "Limiting sterile storage to authorized, properly attired staff and keeping traffic low reduces dust, handling and the chance of damaging packages. Open access by employees, vendors or visitors raises the risk of contamination.", "C"),
# SPD-STO-003
("A unit's PAR for exam gloves is 6 boxes. Gloves are issued by the box, 10 boxes to a case. The count finds 2 boxes. What is issued?",
 "4 boxes", ["6 boxes", "8 boxes", "1 case"],
 "PAR replenishment brings stock back up to the set level, so 6 minus the 2 boxes on hand is 4 boxes. Issuing a full PAR or a case ignores what is on the shelf and the unit of measure the PAR is set in.", "A"),
# SPD-STO-004
("Why does an event-related shelf-life policy still call for handling sterile packages as little as possible?",
 "Each handling raises the risk of contamination", ["Each handling shortens the expiration date", "Handling warms packs and causes condensation", "Handling wears off indicator color"],
 "CDC's guideline says sterile items stay sterile until an event contaminates them, and that the chance of contamination rises with handling. That is why storage limits traffic and touching, even where shelf life is not dated.", "D"),
# SPD-STO-005
("In a periodic automatic replenishment (PAR) system, what triggers restocking of a supply location?",
 "Stock is counted and refilled to a set level", ["A nurse submits a written requisition", "An entire cart is exchanged for a fully stocked one", "Items are ordered only when a case is scheduled"],
 "A PAR system sets a standard quantity for each item at each location. On a schedule, staff count what remains and replenish the difference to bring stock back to the PAR level.", "A"),
# SPD-STO-006
("Which distribution method delivers a fully stocked cart to a unit and removes the depleted cart for restocking?",
 "Exchange cart system", ["Case cart system", "Just-in-time system", "Requisition system"],
 "In an exchange cart system, Central Service keeps a duplicate cart for each unit. The full cart is swapped for the used one on a schedule, and the used cart is returned, cleaned, and restocked.", "B"),
# SPD-STO-007
("A new technician begins carrying a corrugated shipping carton of sterile supplies directly into sterile storage. What should the technician do instead?",
 "Unpack it in the break-out area first", ["Wipe the carton with a disinfectant before entering", "Place the carton on the lowest shelf only", "Open the carton only after it reaches the shelf"],
 "Corrugated cardboard sheds particles and can harbor insects and contaminants from trucks and warehouses. External shipping containers are removed in a designated break-out area, and only the inner packages enter sterile storage.", "C"),
# SPD-STO-008
("A technician sees a symbol on a package showing the numeral 2 inside a circle with a diagonal line through it. What does this symbol indicate?",
 "The item is single-use and must not be reused", ["The item contains natural rubber latex", "The item was sterilized by ethylene oxide", "The item must be refrigerated at two degrees"],
 "The crossed-out numeral 2 is the international symbol for do not reuse. Single-use devices should not be reprocessed by the facility, and technicians must recognize packaging symbols such as sterile, lot, expiration, and latex-free.", "D"),
# SPD-STO-009
("The operating room requests a specific suture that is currently out of stock in Central Service. What is the best action?",
 "Notify the OR and offer the approved substitute", ["Send a similar suture without telling them", "Wait for the next delivery before responding", "Tell the OR to borrow one from another facility"],
 "Outages must be communicated promptly to the user department. Only substitutes that have been approved by the facility may be offered, and the clinical team decides whether the substitute is acceptable for the procedure.", "A"),
# SPD-STO-010
("Under an event-related sterility policy, when is a properly stored sterile package considered no longer sterile?",
 "When an event damages the package", ["After it has been on the shelf for thirty days", "On the manufacturer's printed manufacturing date", "After it has been handled by two people"],
 "Event-related sterility holds that a package stays sterile until an event such as moisture, dropping, crushing, or a torn wrap compromises it, provided storage conditions are maintained. Time alone does not end sterility under this policy.", "B"),
# SPD-STO-011
("While pulling a wrapped instrument tray for a case cart, a technician finds a small tear in the outer wrap. What should be done?",
 "Return the tray for complete reprocessing", ["Cover the tear with indicator tape", "Send it because the inner wrap is intact", "Place it in a dust cover before sending"],
 "Any tear, hole, or moisture on a wrapped package is an event that compromises sterility. The tray must be reprocessed; taping the tear or relying on the inner wrap is never acceptable.", "C"),
# SPD-STO-012
("What is the recommended minimum distance between the bottom shelf in sterile storage and the floor?",
 "8 to 10 inches", ["2 to 4 inches", "4 to 6 inches", "12 to 14 inches"],
 "Bottom shelves should be at least 8 to 10 inches above the floor so items are not contaminated during floor cleaning and so mops can pass underneath. Bottom shelves should also be solid to protect against splashes.", "D"),
# SPD-STO-013
("Sterile supplies must be stored at least how far below the ceiling sprinkler heads?",
 "18 inches", ["6 inches", "12 inches", "24 inches"],
 "CDC's guideline says sterile items are stored 8 to 10 inches from the floor, at least 18 inches from sprinkler heads and 2 inches from outside walls. The sprinkler clearance lets water spray over the area in a fire.", "A"),
# SPD-STO-014
("A technician restocks sterile gloves by placing the newly received boxes at the front of the shelf. Which principle is being violated?",
 "First in, first out rotation", ["Unique device identification", "Periodic automatic replenishment", "Event-related sterility"],
 "First in, first out (FIFO) rotation requires new stock to be placed behind existing stock so the oldest dated items are used first. This reduces waste from expired product.", "B"),
# SPD-STO-015
("In a case cart system, what is the primary basis for selecting the items placed on each cart?",
 "The surgeon's preference card", ["The unit's established PAR level", "The OR's daily list of standard stock", "Yesterday's usage"],
 "Case carts are assembled for a specific scheduled procedure using the surgeon's preference card or pick list, which identifies the instruments and supplies needed. The cart is then delivered to the OR before the case.", "C"),
# SPD-STO-016
("Which practice applies to emergency (code) carts that are stocked by Central Service?",
 "Carts are sealed after restocking and checked on schedule", ["Carts are restocked only when a drawer is empty", "Seals are placed loosely so nursing staff can check contents", "Expiration dates are checked only by nursing staff"],
 "After restocking, a code cart is secured with a numbered tamper-evident seal and the earliest expiration date is documented. Carts are checked on a routine schedule so they are complete and ready for an emergency.", "D"),
# SPD-STO-017
("What should arrive with a vendor loaner set so it can be processed correctly?",
 "The maker's reprocessing IFU and a count sheet", ["The last hospital's sterilizer printout", "A sterility certificate from the last hospital", "A vendor rep to scrub in with the set"],
 "Loaner sets need the manufacturer's written reprocessing instructions and an itemized count sheet so staff can clean, inspect, assemble and sterilize them correctly and confirm nothing is missing. Another facility's printout or sterility claim cannot be verified, so loaners are always reprocessed on arrival.", "A"),
# SPD-STO-018
("A technician removes a tray from the sterilizer cart and immediately places it in a plastic dust cover. What problem can this cause?",
 "Trapped heat condenses and wets the pack", ["The tray must first pass its BI reading", "Dust covers are only for peel pouches", "The cover's seal fails on a warm tray"],
 "Dust covers must be applied only after items have cooled completely to room temperature. Covering a warm tray traps moisture, which condenses inside the cover and can create a wet pack.", "B"),
# SPD-STO-019
("Sterile instrument sets are being transported by van to an off-site surgery center. How should they be packaged for transport?",
 "Closed containers, kept apart from soiled", ["In open wire bins lined with clean towels", "In the same van bay as soiled, if covered", "In corrugated cardboard cartons taped securely shut at both ends"],
 "Off-site transport requires closed, leak-proof containers or carts that protect packages from moisture, dust, and damage. Clean and sterile items must be physically separated from soiled items during transport.", "C"),
# SPD-STO-020
("Central Service receives a manufacturer recall notice for a specific lot of sterile surgical sponges. What is the first action?",
 "Locate and quarantine the recalled lot", ["Pull every sponge of that brand from use", "Keep using it until the vendor confirms", "Notify patients who may have received the product"],
 "Recalled products are identified by lot number, removed from use, quarantined, and documented. User departments are notified and the manufacturer's instructions for return or disposal are followed.", "D"),
]
