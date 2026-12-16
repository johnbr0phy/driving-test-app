# Saskatchewan Class 4. SGI page numbers are the printed pages in sources.md.
FACTS = [
    ("F001", "PAS", "number", "Class 4 covers a regular bus carrying passengers if it seats no more than 24 passengers, even when only a few seats are occupied.", "SGI Professional pp3,5 Licence classes 2 and 4, Driver pp15,17"),
    ("F002", "PAS", "rule", "A T restriction on a Saskatchewan driver's licence bars the holder from carrying passengers for hire.", "SGI Professional p5 Criminal record check, Driver p5 restrictions"),
    ("F003", "PAS", "condition", "SGI's L restriction rules out driving Class 4 vehicles as well as Class 2 vehicles.", "SGI Professional p16 Medical standards, Driver p5 restrictions"),
    ("F004", "PAS", "condition", "A Class 4 driver needs the A endorsement to drive a passenger bus with full air brakes independently.", "SGI Professional pp5,10 Class 4 and A endorsement, Driver p5"),
    ("F005", "PAS", "condition", "A Class 4 driver needs the S endorsement to carry students in a 20-passenger school bus.", "SGI Professional pp5-6,11 Class 4 and S endorsement, Driver p5"),
    ("F006", "PAS", "condition", "Class 4 privileges include Class 5 vehicles, so an unsupervised driver may move an empty non-school bus with hydraulic brakes even if it seats over 24 passengers.", "SGI Professional pp3,5-6,12 Licence classes 2, 4 and 5 and learners, Driver pp17-18"),
    ("F007", "PAS", "condition", "A W restriction limits a Saskatchewan Class 4 driver's commercial driving to Canada.", "SGI Professional p17 Medical reciprocity agreement, Driver p5 restrictions"),

    ("F008", "PAS", "number", "SGI allows up to two passengers beside the driver on a sedan's front bench if both have proper seating and the driver has enough room to operate safely.", "SGI Professional p130 Driver's vision, Driver p113 Seatbelts"),
    ("F010", "PAS", "condition", "Among public service vehicles, SGI makes an exception to the ban on standing passengers for local transit vehicles.", "SGI Professional p130 Standing passengers"),
    ("F011", "PAS", "role", "SGI makes the driver responsible for proper restraint use by passengers under 16 where seatbelts are provided.", "SGI Driver p113 Seatbelts"),
    ("F012", "PAS", "condition", "SGI includes taxis and rideshares in its instruction to use an approved car seat or booster suited to a child under seven.", "SGI Driver p114 Car seats and booster seats"),
    ("F013", "PAS", "rule", "SGI advises setting the top of a taxi driver's head restraint level with the top of the head.", "SGI Driver p116 Seating position"),

    ("F014", "PAS", "condition", "A passenger who offers the legal fare at a regular stop may still be refused passage for using profane language.", "SGI Professional p131 Refusal to transport passengers"),
    ("F015", "PAS", "condition", "SGI permits a driver to refuse an intoxicated person passage on a public passenger vehicle even when the person offers the fare.", "SGI Professional p131 Refusal to transport passengers"),
    ("F018", "PAS", "condition", "SGI prohibits an express transporter from taking a live animal as a shipment on a public service vehicle carrying passengers.", "SGI Professional p119 Prohibited shipments"),

    ("F019", "TAX", "number", "SGI requires taxi, limousine and rideshare drivers to file a satisfactory criminal record check with their driving company every year.", "SGI Professional p5 Criminal record check"),
    ("F021", "TAX", "condition", "SGI allows an accessible taxi to stop in an active bus lane to pick up or drop off a passenger who cannot walk.", "SGI Driver p51 Bus lanes and bicycle lanes"),
    ("F022", "TAX", "condition", "During bus lane hours an ordinary taxi may use the designated curb lane to make a right turn onto or off that block.", "SGI Driver p51 Bus lanes and bicycle lanes"),
    ("F024", "TAX", "condition", "While driving, a taxi driver outside GDL may use voice commands or one touch to start a routine hands-free call on a dashboard-mounted phone.", "SGI Professional p20 Driver condition, Driver pp31-32 Cellphones"),
    ("F025", "TAX", "number", "On a rural road SGI requires a driver stopping for a pickup to leave 30 m from any vehicle stopped on the opposite side.", "SGI Driver p32 Stopping and parking"),

    ("F026", "TAX", "condition", "SGI puts an ambulance being used for hire in Class 4.", "SGI Professional p5 Licence Class 4, Driver p17"),
    ("F027", "TAX", "rule", "For an ambulance responding to an emergency call, SGI conditions the exceptions to ordinary traffic rules on continuous use of both the siren and flashing lights.", "SGI Professional p131 Emergency vehicles"),
    ("F028", "TAX", "rule", "On a one-way street a taxi yielding to an approaching ambulance with lights and siren moves to the nearest curb unless a peace officer directs otherwise.", "SGI Driver p35 Sharing the road with emergency vehicles"),
    ("F029", "TAX", "sequence", "On a two-way road a taxi already in an intersection when an ambulance approaches with lights and siren must clear it and stop near the right edge on the far side unless a peace officer directs otherwise.", "SGI Professional p132 Duties of other drivers, Driver p35"),
    ("F030", "TAX", "number", "On a 100 km/h undivided highway, passing a stopped ambulance with emergency lights flashing has a 60 km/h limit even in the opposite direction.", "SGI Professional p132 Duties of other drivers, Driver p36"),

    ("F032", "TAX", "number", "In ideal conditions SGI recommends at least three seconds behind a passenger car for a taxi or ambulance in ordinary traffic.", "SGI Professional p25 Following distance, Driver pp99-101"),
    ("F033", "TAX", "sequence", "SGI times a following gap at one fixed point from the leading vehicle's rear bumper to the following vehicle's front bumper.", "SGI Professional p25 Following distance"),
    ("F035", "TAX", "condition", "SGI advises holding firm brake pressure during an emergency ABS stop even if the pedal pulses.", "SGI Driver p147 Braking"),
    ("F036", "TAX", "condition", "SGI advises allowing more stopping distance with ABS than with conventional brakes on loose gravel.", "SGI Driver p147 Braking"),

    ("F037", "CHK", "number", "SGI lists a 12-month periodic inspection term for a taxi registered in Class PT.", "SGI Professional p68 Periodic Motor Vehicle Inspection"),
    ("F038", "CHK", "number", "SGI gives a commercial Class PC van seating fewer than 15 including the driver and operating extra-provincially a six-month periodic inspection term.", "SGI Professional p68 Periodic Motor Vehicle Inspection"),
    ("F039", "CHK", "rule", "SGI locates a bus's periodic inspection expiry decal on the right window.", "SGI Professional p69 Other types of inspections"),
    ("F040", "CHK", "number", "SGI's general commercial bus trip inspection threshold is more than 10 designated seats including the driver's seat.", "SGI Professional p70 Trip inspection standards"),
    ("F041", "CHK", "number", "SGI requires at least two exits on a vehicle used to carry passengers.", "SGI Professional p126 Passenger carrying vehicles"),
    ("F043", "CHK", "rule", "For the Class 4 walk-around SGI lists loose U-bolts under the suspension check.", "SGI Professional p90 Class 4 suspension"),

    ("F044", "CHK", "condition", "SGI calls for the engine to be running when the Class 4 driver checks that gauges are in their normal operating range.", "SGI Professional p91 Class 4 gauges"),
    ("F045", "CHK", "sequence", "SGI checks the instrument panel indicators by operating both turn signals in turn, the hazard lights and the high beams.", "SGI Professional p91 Class 4 instrument panel"),
    ("F047", "CHK", "sign", "On a bus with a normal ignition-powered ABS self-test, the indicator lights up briefly and then goes out when the ignition is switched on.", "SGI Professional p34 How ABS indicator lights work"),
    ("F048", "CHK", "number", "For vehicles at least 2.06 m wide SGI's lighting diagram shows three red identification lights at the rear.", "SGI Professional p103 Lighting requirements"),
    ("F049", "CHK", "rule", "For vehicles at least 2.06 m wide SGI shows amber clearance lights at the front and red clearance lights at the rear.", "SGI Professional p103 Lighting requirements"),
    ("F050", "CHK", "rule", "SGI's side mirror check for a car puts the driver's head towards the centre of the vehicle when setting the right mirror.", "SGI Professional p91 Class 4 mirrors, Driver p117 Mirror adjustment"),

    ("F051", "BUS", "number", "For a sharp right turn SGI recommends approaching with a forward-control bus 1 to 1.5 m out from the curb.", "SGI Professional p127 Right turns"),
    ("F052", "BUS", "sequence", "On a standard sharp right turn SGI has the bus continue straight until the side street's curb line is visible through the front entrance door.", "SGI Professional p127 Right turns"),
    ("F053", "BUS", "number", "SGI recommends positioning the bus about 1 m from the centre line or dividing curb when setting up a normal left turn.", "SGI Professional p128 Left turns"),
    ("F054", "BUS", "sequence", "For a normal left turn SGI uses the intersecting curb line appearing through the front left window as the cue to begin turning the bus.", "SGI Professional p128 Left turns"),
    ("F055", "BUS", "condition", "SGI advises that a bus entering a narrow street on a left turn may need to go straight beyond the intersection's centre before turning.", "SGI Professional p128 Left turns"),
    ("F056", "BUS", "sequence", "SGI says to signal a bus's departure from the curb only when the driver is ready to pull out.", "SGI Professional p128 Leaving the curb"),
    ("F057", "BUS", "condition", "As a bus turns out from a stop its rear overhang can swing towards poles or people near the curb.", "SGI Professional p128 Leaving the curb"),

    ("F058", "BUS", "rule", "SGI estimates a bus's normal following gap in seconds by rounding its length to the nearest metre and dividing by three.", "SGI Professional p25 Following distance"),
    ("F059", "BUS", "condition", "At a railway crossing with no automatic signals or flagperson, SGI requires a bus carrying passengers to stop as far right as possible.", "SGI Professional p130 Precautions"),
    ("F060", "BUS", "rule", "Once a regular passenger bus has stopped at a railway crossing SGI permits the driver to open the door to listen for trains.", "SGI Professional p130 Precautions"),
    ("F061", "BUS", "rule", "Before leaving a manual bus on level ground SGI advises stopping the engine, removing the key, setting the brakes and selecting the lowest gear.", "SGI Professional p129 Precautions"),
    ("F062", "BUS", "sequence", "SGI advises selecting the bus's gear before a railway crossing and avoiding gear changes on the tracks.", "SGI Professional p28 Railway crossings"),
]

TOPICS = {
    f"F{number:03d}": topic
    for start, end, topic in [
        (1, 7, "Class 4 vehicles and restrictions"),
        (8, 13, "Seating and passenger restraints"),
        (14, 18, "Fares and passenger service"),
        (19, 25, "Taxi service and pickups"),
        (26, 31, "Ambulances and emergency traffic"),
        (32, 36, "Following and stopping"),
        (37, 43, "Passenger vehicle inspections"),
        (44, 50, "Lights, gauges and passenger compartments"),
        (51, 57, "Bus turns and curb departures"),
        (58, 63, "Bus spacing, crossings and parking"),
    ]
    for number in range(start, end + 1) if number not in (9, 16, 17, 20, 23, 31, 34, 42, 46, 63)
}
