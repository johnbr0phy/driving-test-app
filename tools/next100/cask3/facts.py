# Saskatchewan Class 3. SGI page numbers are the printed pages in sources.md.
FACTS = [
    ("F001", "LIM", "condition", "SGI puts a non-farm straight truck with more than two axles in Class 3.", "SGI Professional p4 Licence Class 3, Driver p16"),
    ("F002", "LIM", "number", "For a non-farm three-axle truck on a Class 3 licence, the towed units together may weigh up to 4,600 kg including their loads.", "SGI Professional pp4,10 Class 3 and heavy trailer"),
    ("F003", "LIM", "condition", "Class 3 covers a power unit with more than two axles when it is not towing a semi-trailer.", "SGI Professional p4 Licence Class 3, Driver p16"),
    ("F004", "LIM", "rule", "A truck with air-assisted hydraulic brakes does not require an A endorsement in Saskatchewan.", "SGI Professional p10 A endorsement"),
    ("F005", "LIM", "condition", "A farm-plated three-axle straight truck driven without a trailer is exempt from the air brake endorsement requirement.", "SGI Professional pp9-10 Farm-plated vehicles and A endorsement"),
    ("F006", "LIM", "condition", "The G endorsement covers heavy trailers behind two-axle trucks, excluding power units.", "SGI Professional p10 G endorsement"),

    ("F007", "LIM", "number", "SGI gives 12.5 m as the maximum length for a single commercial truck without a permit on a provincial highway.", "SGI Professional pp63-64 Vehicle dimensions and length"),
    ("F008", "LIM", "number", "On a provincial road or highway the general width limit for a truck and its load without a permit is 2.6 m.", "SGI Professional pp63-64 Width"),
    ("F009", "LIM", "number", "A side mirror may project 30 cm beyond the width allowed by regulation or permit.", "SGI Professional p64 Width"),
    ("F010", "LIM", "number", "A tie-down device at the side may extend 10 cm past the width allowed by regulation or permit.", "SGI Professional p64 Width"),
    ("F011", "LIM", "number", "SGI requires an overheight permit above 4.15 m for a loaded truck on a provincial highway or provincial road.", "SGI Professional p65 Height and overheight"),
    ("F012", "LIM", "rule", "For a truck carrying a rearward projection, SGI measures effective overhang from the turn centre to the far end of the load.", "SGI Professional p58 Effective overhang"),
    ("F013", "LIM", "condition", "Farm machinery carried on a truck falls outside SGI's farm equipment definition for weight and dimension rules.", "SGI Professional pp59,63 Farm equipment and vehicle dimensions"),

    ("F014", "LIM", "number", "SGI allows a weight difference of up to 1,000 kg between adjacent axles within an axle group.", "SGI Professional p57 Axle group"),
    ("F015", "LIM", "rule", "If a highway weight limit exceeds the truck's registered gross weight, the registered weight still limits the truck.", "SGI Professional p67 Weight"),
    ("F016", "LIM", "condition", "SGI limits overweight permits to loads that cannot reasonably be divided.", "SGI Professional p67 Overweight"),
    ("F017", "LIM", "definition", "On a truck with tandem drive axles, wheelbase runs from the centre of the steering axle unit to the midpoint of the drive axle unit.", "SGI Professional p63 Truck wheelbase"),

    ("F019", "INS", "number", "SGI's general trip inspection rule for a commercial truck in use applies above 11,794 kg registered gross vehicle weight.", "SGI Professional p70 Trip inspection standards"),
    ("F020", "INS", "number", "A commercial truck subject to SGI's trip inspection rule must be inspected once in every 24 hours while in use.", "SGI Professional p70 Trip inspection standards"),
    ("F021", "INS", "rule", "SGI requires repair of minor defects before the next trip inspection.", "SGI Professional p70 Trip inspection standards"),
    ("F022", "INS", "role", "If a qualified person inspects a truck for another driver, both the inspector and driver sign the trip inspection declaration.", "SGI Professional p70 Trip inspection report"),
    ("F023", "INS", "rule", "Under SGI's general trip inspection rules the driver carries completed reports for the current and previous day along with the applicable inspection schedule.", "SGI Professional p71 Trip inspection standards"),
    ("F024", "INS", "rule", "SGI tells drivers to enter defects found at the end of a trip on the trip inspection report completed at the start.", "SGI Professional p102 Post-trip inspections"),

    ("F025", "INS", "sign", "Rust or shiny rings at a wheel nut's contact surface can indicate a loose lug nut.", "SGI Professional p86 Class 3 lug nuts"),
    ("F026", "INS", "condition", "Where a hub has a visible sight glass, SGI's truck inspection includes checking the hub oil level through it.", "SGI Professional p86 Class 3 hubs"),
    ("F027", "INS", "number", "The SGI Class 3 checklist calls for a fire extinguisher on commercial vehicles wider than 2,060 mm.", "SGI Professional p88 Class 3 fire extinguisher"),
    ("F028", "INS", "number", "Outside urban municipal limits SGI's checklist calls for at least three warning devices such as reflectors on trucks wider than 2,060 mm.", "SGI Professional p88 Class 3 flares, reflectors or triangles"),
    ("F029", "INS", "condition", "SGI calls for the engine oil level check on a Class 3 truck with the engine cold.", "SGI Professional p84 Class 3 fluid levels"),
    ("F030", "INS", "rule", "SGI says to leave a warm truck tire at its higher pressure after a trip and adjust it when cold.", "SGI Professional p48 Bleeding pressure"),
    ("F031", "INS", "sign", "SGI's single-unit inspection allows no detectable free play at a driveshaft universal joint.", "SGI Professional p86 Class 3 driveshaft"),

    ("F032", "INS", "number", "Under heavy force the Class 3 truck's brake pedal should use at most 80% of its available travel on SGI's check.", "SGI Professional p87 Class 3 brake pedal"),
    ("F033", "INS", "sequence", "SGI's Class 3 parking brake test calls for removing the wheel blocks and gently trying to pull ahead with the parking brake applied.", "SGI Professional p88 Class 3 brake response tests"),
    ("F034", "INS", "condition", "SGI checks a Class 3 truck's accelerator for sticking by pressing and releasing the pedal with the engine idling.", "SGI Professional p87 Class 3 accelerator pedal"),
    ("F035", "INS", "condition", "SGI's Class 3 switch check requires the key on but allows the engine to be off.", "SGI Professional p87 Class 3 switches"),

    ("F037", "DRV", "condition", "On the same turn a truck with a longer wheelbase has more rear-wheel off-track.", "SGI Professional p104 Off-track"),
    ("F038", "DRV", "rule", "The inside front wheel pivots through a sharper angle than the outside front wheel during a turn.", "SGI Professional p104 Turning radius"),
    ("F039", "DRV", "condition", "On a right-hand highway curve SGI advises keeping the truck's front wheels near the centre line to keep the rear wheels on the pavement.", "SGI Professional p105 Steering forward"),
    ("F040", "DRV", "rule", "When two marked lanes allow a left turn, SGI recommends the rightmost of those lanes for a truck's approach and exit.", "SGI Professional p107 Turns at intersections"),
    ("F041", "DRV", "rule", "For a truck that must reverse to use a laneway, SGI recommends backing in from the road so the driver can pull forward into traffic later.", "SGI Professional p44 Backing"),
    ("F042", "DRV", "sequence", "After checking clearances on foot and returning to the cab without a guide, SGI directs the driver to turn on the four-way flashers before sounding the horn.", "SGI Professional p45 Backing without a guide"),
    ("F043", "DRV", "condition", "SGI recommends reversing towards the driver's side at a loading dock when both approaches are available on a left-hand-drive truck.", "SGI Professional pp44,47 Backing and alley dock"),

    ("F044", "DRV", "condition", "SGI's usual gear choice for a steep descent is one gear below the gear used to climb the same hill.", "SGI Professional p31 Braking"),
    ("F045", "DRV", "sequence", "If speed becomes unsafe on a descent, SGI directs the driver to use the brakes to slow down before shifting to a lower main gear.", "SGI Professional p31 Braking"),
    ("F046", "DRV", "rule", "As truck brake drums overheat, they expand away from the linings and can cause brake fade.", "SGI Professional p31 Braking"),
    ("F047", "DRV", "condition", "On a slippery road some engine retarders can lock the truck's drive wheels.", "SGI Professional p32 Retarders"),
    ("F048", "DRV", "rule", "SGI describes engine brake retarders as more effective at higher engine speeds within the safe operating range.", "SGI Professional p32 Retarders"),

    ("F049", "LOD", "condition", "If heavy cargo sits on one side of the truck, braking can lock the wheels on the lighter side.", "SGI Professional p114 Weight distribution"),
    ("F051", "LOD", "condition", "A heavy load placed too far behind the rear axle can take weight off the front tires and impair steering.", "SGI Professional p115 Weight distribution"),
    ("F052", "LOD", "role", "SGI generally holds both driver and owner responsible for preventing a truck's load from falling onto the highway.", "SGI Professional p117 Securing loads"),
    ("F053", "LOD", "rule", "SGI calls for a clearly visible red flag at the end of a rear load overhang from sunrise to sunset even within the legal length.", "SGI Professional p118 Load projections"),
    ("F054", "LOD", "rule", "At night SGI calls for a visible red light at the extreme rear of an overhanging load.", "SGI Professional p118 Load projections"),

    ("F055", "LOD", "condition", "A truck used primarily to transport petroleum products must stop at uncontrolled railway crossings even when empty.", "SGI Professional p118 Special cargos"),
    ("F056", "LOD", "number", "SGI says a truck used primarily to haul petroleum products should stop at least 5 m from the nearest rail at an uncontrolled crossing.", "SGI Professional p118 Special cargos"),
    ("F057", "LOD", "rule", "SGI requires a partition between different classes of livestock carried together in a truck.", "SGI Professional p119 Livestock"),
    ("F058", "LOD", "rule", "During freight carriage on a public service vehicle the driver keeps a duplicate original of the bill of lading.", "SGI Professional p120 Bills of lading"),
    ("F059", "LOD", "condition", "If the driver leaves the cab of a truck carrying dangerous goods, SGI says to leave a copy of the shipping document on the driver's seat or in the driver's door pocket.", "SGI Professional p153 Documentation"),
    ("F060", "LOD", "rule", "SGI uses 450 L as the capacity above which dangerous goods containers count as large containers for placards.", "SGI Professional p153 Safety marks"),
]

TOPICS = {
    f"F{number:03d}": topic
    for start, end, topic in [
        (1, 6, "Class 3 trucks and endorsements"),
        (7, 13, "Dimensions and permits"),
        (14, 18, "Weight limits and axles"),
        (19, 24, "Trip inspections and defects"),
        (25, 31, "Truck equipment and wheel checks"),
        (32, 36, "Cab and brake checks"),
        (37, 43, "Turns and backing"),
        (44, 48, "Braking downhill"),
        (49, 54, "Load placement and restraint"),
        (55, 60, "Special cargo and shipping papers"),
    ]
    for number in range(start, end + 1) if number not in (18, 36, 50)
}
