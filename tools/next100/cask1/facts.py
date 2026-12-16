"""SGI Class 1 Test. PDH page numbers refer to the printed 2026-27 handbook."""

FACTS = [
    # Tractor
    ("F001", "INS", "condition", "SGI calls for the tractor and semi-trailer to be coupled during the Class 1 trip inspection.", "PDH ch 5 p 75, Tractor exterior"),
    ("F002", "INS", "rule", "SGI's Class 1 check calls for engine oil readings when the engine is cold.", "PDH ch 5 p 74, Fluid levels"),
    ("F003", "INS", "sign", "Rust or shiny rings at a wheel nut's contact surface can indicate a loose nut.", "PDH ch 5 p 76, Lug nuts"),
    ("F004", "INS", "rule", "SGI allows no sign of free play at the tractor driveshaft's universal joints.", "PDH ch 5 p 76, Driveshaft"),
    ("F005", "INS", "condition", "SGI tests the accelerator for binding by pressing and releasing it with the engine idling.", "PDH ch 5 p 78, Accelerator pedal"),
    ("F006", "INS", "number", "SGI's Class 1 inspection limits brake pedal travel under heavy force to 80% of available travel.", "PDH ch 5 p 79, Brake pedal"),
    ("F007", "INS", "rule", "SGI checks gauge readings with the engine running but permits checking switch positions with just the key on.", "PDH ch 5 p 79, Gauges and switches"),
    ("F008", "INS", "condition", "In SGI's air-equipped combination check, remove the blocks and pull gently with the tractor park brakes applied and trailer emergency brakes released.", "PDH ch 5 p 79, Truck park brakes"),
    ("F009", "INS", "rule", "SGI places a power unit's periodic inspection expiry decal on the left window.", "PDH ch 4 p 69, Inspection certificates and decals"),
    # Semi-trailer
    ("F010", "INS", "rule", "SGI says the semi-trailer's periodic inspection certificate should travel in its exterior document holder.", "PDH ch 4 p 69, Inspection certificates and decals"),
    ("F011", "INS", "number", "SGI checks for reflective tape along at least half the semi-trailer's length on each side.", "PDH ch 5 p 77, Reflective tape"),
    ("F012", "INS", "number", "On the tandem slide in SGI's Class 1 inspection, all four pins must be locked.", "PDH ch 5 p 77, Tandem slide locking pins"),
    ("F013", "INS", "rule", "In SGI's Class 1 inspection the fifth-wheel jaws must close around the trailer kingpin.", "PDH ch 5 p 76, Fifth-wheel jaws"),
    ("F014", "INS", "condition", "The trailer's exterior ABS light sits near the red marker on its left rear side.", "PDH ch 2 p 33, ABS indicator lights"),
    ("F015", "INS", "sign", "A trailer ABS indicator that lights up every time the driver brakes can signal a fault even if part of the ABS still works.", "PDH ch 2 p 34, How ABS indicator lights work"),
    ("F016", "INS", "rule", "SGI specifies three red identification lights at the rear of a trailer at least 2.06 m wide.", "PDH ch 5 p 103, Lighting requirements"),
    ("F017", "INS", "condition", "SGI permits the three amber front identification lights on either unit of a combination at least 2.06 m wide.", "PDH ch 5 p 103, Lighting requirements"),
    ("F018", "INS", "rule", "For an air-braked combination with a hand valve, SGI checks trailer service brakes by removing the blocks, releasing all park brakes, moving slowly forward and applying the hand valve.", "PDH ch 5 p 79, Trailer service brakes"),

    # Forward steering
    ("F019", "DRV", "rule", "In a low-speed turn the semi-trailer's rear wheels cut farther inside the turn than the tractor's rear wheels.", "PDH ch 6 p 104, Off-track"),
    ("F020", "DRV", "condition", "For the same turn, increasing wheelbase increases the amount of off-track.", "PDH ch 6 p 104, Off-track"),
    ("F021", "DRV", "rule", "SGI advises keeping the front wheels near the centre line on a right-hand highway curve and near the right edge on a left-hand curve to allow for off-track.", "PDH ch 6 p 105, Open highway curves"),
    ("F022", "DRV", "number", "On a conventional two-way to two-way left turn, SGI keeps the trailer within one metre of the centre or dividing curb on both streets.", "PDH ch 6 p 106, Left turns"),
    ("F023", "DRV", "condition", "When several lanes allow left turns, SGI recommends the rightmost of those lanes for a wider turning radius.", "PDH ch 6 p 107, Multiple left turn lanes"),
    ("F024", "DRV", "condition", "For a two-way to two-way right turn with no parking allowed near the intersection, SGI positions the combination along the curb before starting the turn.", "PDH ch 6 p 108, Right turns"),
    # Reversing
    ("F026", "DRV", "rule", "To begin backing a straight semi-trailer into a turn, steer the tractor's front wheels opposite the desired movement of the trailer's rear.", "PDH ch 6 p 111, Steering backward"),
    ("F027", "DRV", "sequence", "As the semi-trailer turns in reverse, bring the tractor around to follow the trailer's path to prevent a jackknife.", "PDH ch 6 p 111, Steering backward"),
    ("F028", "DRV", "sign", "In SGI's driver-side offset backing procedure, stop the initial reverse when the outside edge of the tractor tires lines up with the middle of the landing gear in the left mirror.", "PDH ch 2 p 46, Offset backing step 4"),
    ("F029", "DRV", "rule", "SGI's driver-side alley dock procedure uses a slight left correction for a turn that is too sharp and a slight right correction for one that is too wide.", "PDH ch 2 p 47, Alley dock step 6"),
    ("F030", "DRV", "sequence", "For SGI's three-point turn on a two-lane highway with full visibility, turn onto a solid crossroad, stop well off the highway, use flashers and horn, then check all four directions before backing straight across.", "PDH ch 6 p 112, Highway turn-about steps 2-3"),
    ("F031", "DRV", "number", "For SGI's blind-side two-point turn where there is no hard-surfaced intersection, pull past the intersection until the trailer's rear is at least 9 m beyond it before stopping to set up.", "PDH ch 6 p 113, Two-point turn step 2"),
    ("F032", "DRV", "sequence", "SGI ends the reverse leg of the blind-side two-point highway turn-about where there is no hard-surfaced intersection by stopping straight and clear of the intersection before switching off the hazard lights and then checking traffic.", "PDH ch 6 p 113, Two-point turn steps 4-6"),
    # Driving a combination
    ("F033", "DRV", "condition", "On slippery roads some engine retarders can lock the tractor drive wheels and cause a jackknife.", "PDH ch 2 p 32, Retarders"),
    ("F035", "DRV", "sign", "Some heavy summer grease on a fifth wheel can stiffen in winter and interfere with steering on slippery surfaces.", "PDH ch 9 p 146, Fifth-wheel lubrication"),
    ("F036", "DRV", "condition", "On a straight stretch SGI advises a steady pull with a little power in reserve with a pup-train already moving.", "PDH ch 6 p 124, Train or pup-train"),

    # Weight distribution
    ("F038", "LOD", "rule", "For a trailer designed for uniform loading, SGI recommends dividing cargo weight about equally between the trailer's rear tires and the fifth wheel.", "PDH ch 6 p 116, Approximate distribution"),
    ("F039", "LOD", "sign", "Concentrating cargo at the rear of a semi-trailer can leave the tractor's drive tires short of traction.", "PDH ch 6 p 116, Rear loading example"),
    ("F040", "LOD", "sign", "With a heavy load to one side, the wheels on the light side may lock under braking.", "PDH ch 6 p 114, Weight distribution"),
    ("F042", "LOD", "number", "In SGI's axle group rule, adjacent axles in the group may differ in load by at most 1,000 kg.", "PDH ch 3 p 57, Axle group"),
    ("F044", "LOD", "condition", "SGI restricts overweight permits to loads that cannot be divided or are considered impractical to divide.", "PDH ch 3 p 67, Overweight"),
    # Freight
    ("F045", "LOD", "role", "SGI places general responsibility for preventing freight from falling onto the highway on both the driver and the owner.", "PDH ch 6 p 117, Securing loads"),
    ("F046", "LOD", "number", "SGI allows a side tie-down device to extend up to 10 cm beyond the prescribed or permitted width.", "PDH ch 3 p 64, Width"),
    ("F047", "LOD", "condition", "SGI calls for a visible red flag by day and a visible red light at night at the extreme rear of an overhanging load even within the legal length.", "PDH ch 6 p 118, Load projections"),
    ("F048", "LOD", "number", "SGI gives 4.15 m as the standard non-exempt loaded height limit for a semi-trailer without an overheight permit on Saskatchewan provincial highways.", "PDH ch 3 pp 63, 65, Height and Overheight"),
    ("F049", "LOD", "rule", "SGI measures box length for a single semi-trailer including its load but excluding auxiliary equipment.", "PDH ch 3 p 57, Box-length (i)"),
    ("F050", "LOD", "role", "For public service freight covered by a bill of lading, the carrier retains the original and the driver carries a duplicate original while the freight is on board.", "PDH ch 6 p 120, Bills of lading"),
    ("F051", "LOD", "condition", "For public service freight, an alternative document shown to a peace officer in place of the duplicate original must give the bill of lading number and all required bill details.", "PDH ch 6 p 120, Bills of lading"),

    # Air ride coupling
    ("F053", "CPL", "sequence", "At the initial alignment stop in SGI's air ride coupling procedure, the fifth wheel may be just ahead of, touching or slightly under the trailer but must stay clear of the kingpin.", "PDH ch 6 p 121, Coupling step 1"),
    ("F054", "CPL", "rule", "Before backing fully under the trailer in SGI's air ride procedure, SGI checks for fifth-wheel horns tilted down and jaws unlocked.", "PDH ch 6 p 121, Coupling step 2"),
    ("F056", "CPL", "sequence", "SGI lowers the tractor's air suspension after the pre-coupling inspections to back the fifth wheel fully under the trailer front.", "PDH ch 6 p 121, Coupling step 4"),
    ("F057", "CPL", "sequence", "In SGI's air ride procedure, restore normal tractor ride height with the fifth wheel fully under the trailer but still ahead of the kingpin.", "PDH ch 6 p 121, Coupling step 4"),
    ("F058", "CPL", "number", "SGI's air ride procedure requires at least two tug tests and a visual inspection to check the fifth-wheel lock.", "PDH ch 6 p 122, Coupling step 5"),
    ("F059", "CPL", "sequence", "After the tug tests, SGI calls for a visual check of the fifth-wheel connection before connecting air and electrical lines.", "PDH ch 6 p 122, Coupling steps 5-6"),
    ("F060", "CPL", "sequence", "SGI connects the electrical cord and checks trailer lights before hooking up the air lines and supplying air during air ride coupling.", "PDH ch 6 p 122, Coupling step 6"),
    ("F061", "CPL", "sequence", "SGI checks that the trailer air bags have inflated before raising the landing gear during air ride coupling.", "PDH ch 6 p 122, Coupling steps 7-8"),
    # Air ride uncoupling
    ("F063", "CPL", "sequence", "SGI calls for the trailer air bags to be deflated before lowering the landing gear to uncouple.", "PDH ch 6 p 123, Uncoupling steps 2-3"),
    ("F064", "CPL", "condition", "SGI uses dolly pads under a loaded trailer even on firm ground and under any trailer on a suitable site where ground conditions are less than ideal.", "PDH ch 6 p 123, Uncoupling step 3"),
    ("F065", "CPL", "rule", "SGI lowers the landing gear until most of the weight is off the tractor while the trailer still rests partly on the fifth wheel.", "PDH ch 6 p 123, Uncoupling step 3"),
    ("F066", "CPL", "sequence", "SGI stows the lines in the tractor's dead-end couplers and plug holder before unlocking the fifth wheel.", "PDH ch 6 p 123, Uncoupling steps 4-5"),
    ("F067", "CPL", "sequence", "During air ride uncoupling SGI stops the tractor as the kingpin clears the jaws, then dumps the tractor suspension.", "PDH ch 6 p 123, Uncoupling step 5"),
    ("F068", "CPL", "sequence", "SGI checks trailer stability with the fifth wheel clear but the tractor frame still beneath the trailer.", "PDH ch 6 p 123, Uncoupling steps 5-6"),
    ("F069", "CPL", "sequence", "Once the tractor clears the uncoupled trailer, SGI restores the tractor's air suspension to normal height before driving away.", "PDH ch 6 p 123, Uncoupling step 7"),
    # Trailer trains
    ("F070", "CPL", "definition", "A B-train carries the second semi-trailer's kingpin on a fifth wheel at the rear of the first semi-trailer.", "PDH ch 3 p 57, B-train"),
    ("F071", "CPL", "sequence", "In SGI's pup-train procedure, line up the converter dolly with the parked rear trailer's kingpin before coupling the tractor to the lead trailer.", "PDH ch 6 p 124, Hooking up a train steps 1-3"),
    ("F072", "CPL", "rule", "SGI connects the converter dolly tongue by hand to the lead trailer's pintle hook, then secures the latch, chain and any safety pin.", "PDH ch 6 p 125, Hooking up a train step 6"),
    ("F073", "CPL", "rule", "SGI recommends crossing the safety chains or cables at the lead trailer to support the converter dolly tongue if it breaks free.", "PDH ch 6 p 125, Hooking up a train step 7"),
    ("F074", "CPL", "condition", "Except for a semi-trailer's fifth-wheel coupler, SGI recommends an auxiliary chain or metal cable equal in strength to the coupling device.", "PDH ch 6 p 125, Connecting vehicles"),
]

TOPICS = {
    f"F{i:03d}": topic
    for start, end, topic in [
        (1, 9, "Power unit checks"),
        (10, 18, "Fifth wheel and trailer checks"),
        (19, 25, "Turning and tracking"),
        (26, 32, "Backing and turning around"),
        (33, 37, "Combination control on the road"),
        (38, 44, "Weight distribution and trailer stability"),
        (45, 52, "Securing and checking freight"),
        (53, 62, "Coupling an air ride tractor"),
        (63, 69, "Uncoupling an air ride tractor"),
        (70, 75, "Multiple trailers and connecting devices"),
    ]
    for i in range(start, end + 1) if f"F{i:03d}" in {f[0] for f in FACTS}
}
