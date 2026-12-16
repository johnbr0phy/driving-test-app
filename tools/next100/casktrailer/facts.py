FACTS = [
    ("F001", "TOW", "rule", "For Saskatchewan licence class, a non-farm two-axle pickup towing a loaded utility or travel trailer over 4,600 kg excluding the truck requires Class 1 or a heavy trailer G on Class 2, 3, 4 or 5.", "SGI Professional p10 G endorsement"),
    ("F002", "TOW", "condition", "For a Saskatchewan non-farm two-axle pickup towing two trailers, add both loaded trailer weights to decide if they exceed 4,600 kg.", "SGI Professional p10 G endorsement"),
    ("F003", "TOW", "condition", "A Class 5 driver can use an F-plated two-axle truck other than a power unit to tow a trailer of any weight for licensing purposes, even if another farmer owns the truck.", "SGI Professional p9 Farm-plated vehicles"),
    ("F004", "TOW", "role", "A driver using heavy trailer learner's privileges needs an accompanying driver who holds Class 1 or the heavy trailer G endorsement.", "SGI Professional p11 G learner's privileges"),

    ("F006", "TOW", "number", "On Saskatchewan provincial highways the standard length limit for a truck and trailers outside the A, B and C train classes is 23 m, subject to posted restrictions, permits and exemptions.", "SGI Professional p64 Length"),
    ("F007", "TOW", "condition", "When towing two trailers with a light pickup in Saskatchewan the lead trailer needs at least two axles unless it is a fifth-wheel or gooseneck trailer.", "SGI Professional p64 Length"),
    ("F008", "TOW", "number", "On Saskatchewan provincial highways the standard width limit for a house trailer between sunrise and sunset is 3.05 m.", "SGI Professional p65 Width"),
    ("F009", "TOW", "number", "Saskatchewan allows a side tie-down device to extend up to 10 cm beyond the width set by regulation or permit.", "SGI Professional p64 Width"),
    ("F010", "TOW", "rule", "For a daylight over-dimension load on a Saskatchewan provincial highway place red flags at the extremities and along the edges.", "SGI Professional p64 Flags"),
    ("F011", "TOW", "rule", "Under SGI's Saskatchewan definitions, for a truck and trailer measure box length from the front of the truck's cargo area to the back of the last vehicle, including the load and excluding auxiliary equipment.", "SGI Professional p57 Box-length"),

    ("F012", "TOW", "definition", "Under SGI's Saskatchewan definitions, a pony trailer has a rigid drawbar and one axle unit that carries most of the trailer's weight.", "SGI Professional p60 Pony trailer"),
    ("F013", "TOW", "definition", "Under SGI's Saskatchewan definitions, a full trailer is designed to carry its entire weight on its own axles and the definition excludes recreational vehicles.", "SGI Professional p59 Full trailer"),
    ("F014", "TOW", "rule", "Under SGI's Saskatchewan definitions, for a pony trailer over 4,500 kg gross vehicle weight measure wheelbase from its turn centre to the centre of its hitching device.", "SGI Professional p62 Trailer wheelbase"),
    ("F015", "TOW", "rule", "Under SGI's Saskatchewan definitions, for a full trailer over 4,500 kg gross vehicle weight measure wheelbase from its turn centre to the centre of the turntable.", "SGI Professional p62 Trailer wheelbase"),
    ("F016", "TOW", "condition", "Under SGI's axle weight rules two otherwise qualifying trailer axles outside any tridem or multiple group form a tandem when their centres are more than 1 m and at most 1.85 m apart.", "SGI Professional pp57,62 Axle groups and axle spread"),
    ("F017", "TOW", "number", "Under SGI's axle weight rules three otherwise qualifying, equally spaced axles outside a multiple group form a tridem when the outermost centres are 2.4 to 3.7 m apart inclusive.", "SGI Professional pp57,62 Axle groups and axle spread"),
    ("F018", "TOW", "rule", "Under SGI's Saskatchewan definitions, measure track width across the outer faces of the outermost tires on one axle above the lowest point of the rim.", "SGI Professional p62 Track width"),

    ("F019", "HIT", "rule", "SGI advises checking that the truck's attachment for a trailer drawbar connects firmly and directly to the truck frame.", "SGI Professional p125 Connecting vehicles"),
    ("F020", "HIT", "condition", "SGI recommends a backup chain or metal cable as strong as the coupling, except for a semi-trailer unit's fifth-wheel coupler.", "SGI Professional p125 Connecting vehicles"),
    ("F021", "HIT", "number", "SGI recommends a maximum connection length of 1.83 m between truck and trailer except when towing a pole trailer.", "SGI Professional p125 Connecting vehicles"),

    ("F024", "HIT", "number", "If the trailer has reflective tape, coverage must reach at least half the trailer length on both sides.", "SGI Professional p95 Reflective tape"),
    ("F025", "HIT", "rule", "On SGI's G checklist, check trailer hazard lights and both turn signals at the sides and rear during a G inspection.", "SGI Professional p95 Trailer hazard and signal lights"),
    ("F026", "HIT", "rule", "SGI's lighting diagram for widths of 2.06 m or more allows the three amber front identification lamps on the towing vehicle or trailer.", "SGI Professional p103 Lighting requirements"),
    ("F027", "HIT", "condition", "SGI's lighting diagram for widths of 2.06 m or more permits red or amber rear turn signals with red brake and tail lights.", "SGI Professional p103 Lighting requirements"),
    ("F028", "HIT", "rule", "On a wide trailer in SGI's 2.06 m and over diagram, the side markers and reflectors are amber at the front and red at the rear.", "SGI Professional p103 Lighting requirements"),

    ("F029", "HIT", "condition", "For SGI's G exterior inspection keep the truck and trailer coupled, the hitch locked and the electrical cord connected to the truck.", "SGI Professional pp94-95 Vehicle exterior and trailer cord"),
    ("F030", "HIT", "sequence", "On SGI's G checklist, for the G inspection check normal gauge readings with the engine running, while switch checks need the ignition on but can be done with the engine off.", "SGI Professional pp96-97 Gauges and switches"),
    ("F031", "HIT", "condition", "The G checklist calls for a securely mounted charged fire extinguisher on a commercial vehicle wider than 2,060 mm registered in Class LV, A, C or D and used for business.", "SGI Professional p97 Fire extinguisher"),
    ("F032", "HIT", "sign", "On SGI's G checklist, a loose U-bolt on a trailer axle belongs to the suspension check, distinct from the frame rail and cross member check.", "SGI Professional pp95-96 Trailer frame and suspension"),

    ("F033", "HIT", "number", "A non-exempt commercial heavy trailer combination registered over 11,794 kg needs inspection by the driver or a qualified person every 24 hours while in use.", "SGI Professional pp70-71,93 Commercial inspection reports"),
    ("F034", "HIT", "rule", "A required commercial trip report must give a plate or unit number for the truck and each trailer it tows.", "SGI Professional pp70-71,93 Commercial inspection reports"),
    ("F035", "HIT", "rule", "SGI accepts either electronic or paper trip inspection reports containing the required data, including the odometer reading, time and location.", "SGI Professional pp70-71,93 Commercial inspection reports"),
    ("F036", "HIT", "sequence", "SGI recommends recording a defect found at the end of a trip on the inspection report completed at the start of that trip.", "SGI Professional p102 Post-trip inspections"),

    ("F037", "BRK", "number", "A trailer weighing over 1,360 kg needs service brakes.", "SGI Professional p31 Braking"),
    ("F038", "BRK", "condition", "Every trailer equipped with brakes needs a device to apply them automatically if the trailer separates.", "SGI Professional p125 Connecting vehicles"),
    ("F039", "BRK", "sequence", "On SGI's G checklist, for the G breakaway test remove the wheel blocks and disconnect the trailer electrical cord at the truck before pulling the switch pin.", "SGI Professional p97 Trailer breakaway switch"),
    ("F040", "BRK", "sequence", "On SGI's G checklist, with the cord disconnected and the breakaway switch pin out, pull ahead gently to check emergency trailer brake application.", "SGI Professional p97 Trailer breakaway switch"),
    ("F042", "BRK", "sequence", "On SGI's G checklist, test a trailer hand control by releasing the truck parking brake and using the hand control while moving slowly forward.", "SGI Professional p97 Trailer brake hand control"),
    ("F043", "BRK", "sequence", "On SGI's G checklist, for the truck foot brake response check release the trailer hand control and drive slowly ahead before pressing the pedal.", "SGI Professional p97 Truck foot brake"),

    ("F044", "BRK", "rule", "In SGI's air-braked combination the trailer's exterior ABS indicator sits by the red side marker on the left rear.", "SGI Professional p33 ABS indicator lights"),
    ("F045", "BRK", "condition", "In SGI's air brake ABS description a tow vehicle built after March 1, 2001 has separate dash indicators for the tow vehicle and trailers.", "SGI Professional p33 ABS indicator lights"),
    ("F046", "BRK", "rule", "In SGI's air-braked combination trailer ABS draws backup power from the brake light circuit.", "SGI Professional p34 How ABS indicator lights work"),
    ("F047", "BRK", "sign", "In SGI's air-braked combination a trailer ABS indicator that lights with every brake application during travel signals a malfunction even if ABS still works in part.", "SGI Professional p34 How ABS indicator lights work"),
    ("F048", "BRK", "condition", "In SGI's air-braked combination the ABS releases brake pressure at just the wheel it detects locking during braking.", "SGI Professional p33 Antilock brake system"),

    ("F049", "BRK", "rule", "During balanced braking in SGI's air-braked truck and trailer the foot valve applies equal pressure to both units.", "SGI Professional p32 Combination braking"),
    ("F050", "BRK", "condition", "In SGI's air-braked combination a higher hand valve application increases trailer brake pressure above the simultaneous foot valve application.", "SGI Professional pp32-33 Combination braking"),
    ("F051", "BRK", "rule", "When crossing unavoidable water SGI advises slowing down first and using a slight brake drag to limit water entering drums and shoes.", "SGI Professional p33 Water on roadways"),
    ("F052", "BRK", "sequence", "SGI advises testing drum brakes after crossing water and dragging them lightly for a short distance if needed to dry them.", "SGI Professional p33 Water on roadways"),
    ("F053", "BRK", "number", "SGI advises keeping a governed truck-trailer engine at least 200 to 300 rpm below its governed maximum on a steep descent.", "SGI Professional p32 Braking"),
    ("F054", "BRK", "rule", "With conventional brakes and no ABS on ice, SGI advises threshold braking to keep the wheels rolling slowly instead of locking.", "SGI Professional p31 Braking"),

    ("F058", "DRV", "rule", "SGI advises stopping at intervals on a long reverse without a guide to recheck clearances, including the area ahead of the truck.", "SGI Professional p45 Backing without a guide"),
    ("F059", "DRV", "number", "SGI's safe passing time method adds a minimum five-second safety cushion to the passing time, which varies with vehicle length.", "SGI Driver pp137-138 Safe passing time"),
    ("F060", "DRV", "condition", "In SGI's safe passing time method the full safe passing time determines the minimum clear sight distance even without oncoming traffic.", "SGI Driver pp137-138 Safe passing time"),

    ("F061", "DRV", "number", "SGI prefers a parking spot at least 153 m from an intersection when a driver stops for a break.", "SGI Professional p41 Parking"),
    ("F062", "DRV", "rule", "When parking a truck equipped with a two-speed axle or auxiliary transmission, put that equipment in low range.", "SGI Professional p41 Parking"),
    ("F064", "DRV", "condition", "SGI recommends flares or triangles if the vehicle is disabled, extends into the travelled section or will remain parked on the highway for more than four hours.", "SGI Professional p42 Parking"),
    ("F065", "DRV", "number", "SGI recommends placing the closest warning triangle on the traffic side about 3 m from the stopped commercial vehicle towards approaching traffic.", "SGI Professional p42 Parking"),
    ("F066", "DRV", "number", "SGI recommends placing the other two warning triangles about 30 m each way in the centre of the lane or shoulder the commercial vehicle occupies.", "SGI Professional p42 Parking"),

    ("F067", "DRV", "sequence", "To pack deep snow for the next start SGI recommends moving back and forth four or five feet before shutting down where space permits.", "SGI Professional p147 Poor traction"),
    ("F068", "DRV", "rule", "SGI recommends turning the steering wheels from side to side to push deep snow away from the tires when starting out.", "SGI Professional p147 Poor traction"),
    ("F069", "DRV", "number", "SGI warns that stopping distance on snow and ice can reach three to twelve times the dry-road distance.", "SGI Professional pp147,150 Winter stopping distances"),
    ("F070", "DRV", "condition", "SGI warns that as ice warms from -18 C towards freezing a driver's braking distance can double.", "SGI Professional p147 Effect of temperature"),
    ("F073", "DRV", "number", "SGI warns that a jackknife angle beyond 15 degrees makes recovery nearly impossible.", "SGI Professional p149 Jackknifing"),
    ("F074", "DRV", "rule", "On a slippery winter curve SGI advises slowing before entry, steering smoothly and keeping speed constant through a normal turn.", "SGI Professional p150 Brake before curve"),
]

TOPICS = {
    f"F{i:03d}": topic
    for start, end, topic in [
        (1, 5, "Towing privileges and trailer weights"),
        (6, 11, "Two trailers and load dimensions"),
        (12, 18, "Trailer design and axle measurements"),
        (19, 23, "Hitches and auxiliary connections"),
        (24, 28, "Trailer lamps and markings"),
        (29, 32, "G inspection and cab equipment"),
        (33, 36, "Commercial inspection records"),
        (37, 43, "Breakaway and brake response tests"),
        (44, 48, "Trailer ABS and fault lights"),
        (49, 54, "Braking a combination on the road"),
        (55, 60, "Backing and passing with a trailer"),
        (61, 66, "Parking and highway warnings"),
        (67, 74, "Winter traction and jackknifing"),
    ]
    for i in range(start, end + 1)
    if any(row[0] == f"F{i:03d}" for row in FACTS)
}
