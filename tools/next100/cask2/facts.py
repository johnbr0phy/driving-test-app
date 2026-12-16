"""Class 2 bus paper. PDH and DH references use the printed handbook pages."""

FACTS = [
    # Inspection requirements
    ("F001", "INS", "number", "SGI gives a 12-month periodic inspection term for a commercially registered bus in class PC, PB or PS operating only in Saskatchewan.", "PDH ch 4 p 68, PMVI validation table"),
    ("F002", "INS", "rule", "SGI places a bus's periodic inspection expiry decal on the right window.", "PDH ch 4 p 69, Inspection decals"),
    ("F003", "INS", "number", "Under SGI's standard trip inspection rules, a non-exempt commercial bus seating more than 10 people including the driver needs one inspection in each 24-hour period while in use.", "PDH ch 4 p 70, Trip inspection standards"),
    ("F004", "INS", "role", "SGI allows a qualified person other than the driver to perform the bus trip inspection.", "PDH ch 4 p 70, Trip inspection standards"),
    ("F005", "INS", "condition", "The motor coach inspection schedule is limited to coaches with air ride suspension, air brakes and automatic brake adjusters.", "PDH ch 4 p 70, Schedule 3 applicability"),
    ("F006", "INS", "condition", "A luggage trailer behind a motor coach follows the general bus inspection schedule even when the coach uses the special motor coach schedule.", "PDH ch 4 p 70, Schedules 2 and 3"),
    ("F007", "INS", "sequence", "SGI recommends walking from the front down the driver's side first on a bus circle check to face oncoming traffic.", "PDH ch 5 p 73, Systematic inspection"),
    ("F008", "INS", "sequence", "SGI's suggested Class 2 inspection goes from the engine compartment to the exterior, then the interior and finally the brake response tests.", "PDH ch 5 pp 73 and 80, Bus trip inspection"),
    # Records and defects
    ("F009", "INS", "role", "When a qualified inspector and bus driver are different people, both sign the trip inspection declaration.", "PDH ch 4 p 70, Inspection declaration"),
    ("F010", "INS", "condition", "On a commercial bus trip report, identify the bus and each trailer by licence plate or unit number.", "PDH ch 4 p 70, Trip inspection report"),
    ("F011", "INS", "rule", "SGI accepts electronic trip inspection reports as well as paper ones if they include all required details and the signed declaration.", "PDH ch 4 p 70, Trip inspection report"),
    ("F012", "INS", "rule", "Under the standard trip inspection rules a non-exempt bus driver carries the current and previous day's completed reports and the applicable inspection schedule.", "PDH ch 4 p 71, Documents to carry"),
    ("F013", "INS", "rule", "SGI requires repair of a minor trip inspection defect before the next trip inspection.", "PDH ch 4 p 70, Defect classes"),
    ("F014", "INS", "sequence", "A driver who finds a defect in a post-trip check should record it on the trip inspection report completed at the start of that trip.", "PDH ch 5 p 102, Post-trip inspections"),
    ("F015", "INS", "rule", "SGI requires the vehicle odometer reading as part of the bus trip inspection record.", "PDH ch 4 p 70, Trip inspection report"),

    # Running gear and exterior
    ("F016", "CHK", "condition", "A visible sight glass on a coach hub calls for an oil level check as part of SGI's exterior inspection.", "PDH ch 5 p 82, Hubs"),
    ("F017", "CHK", "number", "SGI specifies a maximum diameter difference of 12.5 mm between the two tires in a dual set.", "PDH ch 2 p 49, Tire matching"),
    ("F018", "CHK", "rule", "SGI prohibits mixing radial and bias tires on the same axle.", "PDH ch 2 p 49, Tire matching"),
    ("F019", "CHK", "sign", "SGI links centre tread wear with overinflation and wear at both outer edges with underinflation.", "PDH ch 2 p 49, Tire pressure and tire wear"),
    ("F020", "CHK", "condition", "If a coach tire was at the right pressure when cold, bleeding off its normal warm pressure rise increases flexing and heat.", "PDH ch 2 p 48, Bleeding pressure"),
    ("F021", "CHK", "sign", "An underinflated tire clears water less effectively and is more likely to ride up on a film of water.", "PDH ch 2 p 49, Tire pressure and tire wear"),
    ("F022", "CHK", "condition", "For a bus at least 2.06 m wide, SGI allows either amber or red rear turn signals.", "PDH ch 5 p 103, Lighting requirements"),
    ("F023", "CHK", "rule", "On a bus at least 2.06 m wide, SGI shows amber clearance lights at the front and red at the rear.", "PDH ch 5 p 103, Lighting requirements"),
    # Interior and response
    ("F025", "CHK", "condition", "On a manual bus, SGI checks the clutch pedal for both free play and total travel.", "PDH ch 5 p 82, Clutch pedal"),
    ("F026", "CHK", "rule", "SGI checks the fan in both heater and defroster settings and verifies airflow by hand in both driver and passenger compartments.", "PDH ch 5 p 83, Heater, defroster and fan speed"),
    ("F028", "CHK", "number", "Outside urban municipal limits, SGI calls for a set of at least three reflectors, warning triangles or electric lanterns on a bus wider than 2,060 mm.", "PDH ch 5 p 83, Flares, reflectors or triangles and ch 2 p 52"),
    ("F029", "CHK", "rule", "SGI specifies a quick-release holder within the driver's view for the required fire extinguisher.", "PDH ch 2 p 52, Vehicles required to carry a fire extinguisher"),
    ("F030", "CHK", "sequence", "For the Class 2 park brake response test, SGI removes the wheel blocks and tries a gentle pull forward with the brake applied.", "PDH ch 5 p 83, Park brake"),

    # Bus steering and pulling out
    ("F033", "DRV", "number", "For a sharp right turn with a forward-control bus, SGI recommends approaching a normal side street 1 to 1.5 m from the curb.", "PDH ch 7 p 127, Right turns"),
    ("F034", "DRV", "sequence", "For a normal sharp right turn in a forward-control bus, SGI proceeds straight until the side street's curb line comes into view through the front entrance door.", "PDH ch 7 p 127, Right turns"),
    ("F035", "DRV", "condition", "SGI notes that a bus turning right into a very narrow street may need to go farther into the intersection before starting its turn.", "PDH ch 7 p 127, Right turns"),
    ("F036", "DRV", "number", "SGI sets up a standard bus left turn in the left lane about one metre from the centre line or dividing curb.", "PDH ch 7 p 128, Left turns"),
    ("F037", "DRV", "sequence", "SGI's usual bus left-turn cue is seeing the intersecting curb line through the front left window.", "PDH ch 7 p 128, Left turns"),
    ("F038", "DRV", "condition", "Turning left from one one-way street into another, adjust the arc for the left rear wheels much as for a right turn.", "PDH ch 7 p 128, Left turns on one-way streets"),
    ("F039", "DRV", "sequence", "SGI recommends turning on the bus signal for a curb departure only when ready to pull out.", "PDH ch 7 p 128, Leaving the curb"),
    ("F040", "DRV", "condition", "While a bus pulls away from the curb, its rear overhang can swing toward people or posts beside the curb.", "PDH ch 7 p 128, Leaving the curb"),
    # Road space
    ("F042", "DRV", "number", "In good conditions, SGI estimates a bus's following time in seconds by rounding its length to the nearest metre and dividing by three.", "PDH ch 2 p 25, Using time to estimate following distance"),
    ("F043", "DRV", "rule", "SGI measures the following interval from the leading vehicle's rear bumper passing a fixed point until the bus's front bumper reaches it.", "PDH ch 2 p 25, Measuring the following interval"),
    ("F044", "DRV", "rule", "SGI recommends the convex mirror for a wider view beside and behind a bus when manoeuvring in confined spaces.", "PDH ch 2 p 40, Visibility and safety"),
    ("F046", "DRV", "condition", "During bus lane hours in Saskatchewan, drivers of cars may enter the designated curb lane to turn right onto or off the block.", "DH sec 3.14 p 51, Bus lanes"),
    ("F047", "DRV", "number", "For a disabled bus on the highway SGI recommends the nearest warning triangle about 3 m away, on the traffic side toward approaching vehicles.", "PDH ch 2 p 42, Parking step 7"),
    ("F048", "DRV", "number", "SGI recommends placing the two outer triangles about 30 m ahead of and behind a disabled highway bus along the centre of its occupied lane or shoulder.", "PDH ch 2 p 42, Parking step 7"),

    # Stops, boarding and passenger comfort
    ("F049", "PAS", "condition", "At a scheduled public bus stop, a rider offering the legal fare is entitled to passage unless the bus already carries the maximum authorized number or a conduct exception applies.", "PDH ch 7 p 131, Refusal to transport passengers"),
    ("F050", "PAS", "condition", "SGI permits a public bus driver to refuse passage for intoxication, disorderly conduct or profane language.", "PDH ch 7 p 131, Refusal to transport passengers"),
    ("F052", "PAS", "sequence", "For an ordinary stop on a level road, SGI usually uses one brake application with pressure eased near the end to prevent a jerk.", "PDH ch 2 p 31, Braking"),
    ("F054", "PAS", "condition", "A Saskatchewan accessible taxicab may stop in an active designated bus lane to pick up or drop off a passenger who cannot walk.", "DH sec 3.14 p 51, Bus lanes"),
    ("F055", "PAS", "condition", "When leaving a manual bus on level ground, SGI advises using its lowest gear with the engine stopped, key removed and park brake set.", "PDH ch 7 p 129, Precautions and ch 2 p 41, Parking"),
    # Carrying passengers
    ("F056", "PAS", "number", "SGI requires at least two exits on a bus carrying passengers.", "PDH ch 7 p 126, Passenger carrying vehicles"),
    ("F057", "PAS", "condition", "SGI's prohibition on standing passengers in public service vehicles has an exception for local transit.", "PDH ch 7 p 130, Standing passengers"),
    ("F058", "PAS", "rule", "No passenger may sit to the driver's left while the bus is moving.", "PDH ch 7 p 130, Driver's vision"),
    ("F059", "PAS", "number", "An ordinary bus carrying passengers must stop as far right as possible at an uncontrolled railway crossing and SGI recommends at least 5 m from the nearest rail.", "PDH ch 7 p 130, Railway crossing precautions"),
    ("F060", "PAS", "condition", "For the bus stop rule SGI treats a railway crossing with neither automatic signals nor a flagperson as uncontrolled.", "PDH ch 7 p 130, Railway crossing precautions"),
    ("F061", "PAS", "condition", "The driver of an ordinary bus carrying passengers must stop at an uncontrolled railway crossing and may then open the door to listen for trains.", "PDH ch 7 p 130, Railway crossing precautions"),
    ("F062", "PAS", "sequence", "With a manual bus, select a lower gear before a railway crossing and avoid changing gears on the tracks.", "PDH ch 2 p 28, Railway crossings and DH sec 4.11 p 88"),
]

TOPICS = {
    f"F{i:03d}": topic
    for start, end, topic in [
        (1, 8, "Bus and coach inspection requirements"),
        (9, 15, "Trip records and defects"),
        (16, 23, "Exterior and running gear"),
        (24, 32, "Interior, controls and brake response"),
        (33, 41, "Bus turns and curb departures"),
        (42, 48, "Traffic, clearance and following distance"),
        (49, 55, "Boarding and passenger movement"),
        (56, 62, "Carrying and seating passengers"),
    ]
    for i in range(start, end + 1) if f"F{i:03d}" in {f[0] for f in FACTS}
}
