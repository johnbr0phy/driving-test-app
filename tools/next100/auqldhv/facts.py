"""Queensland heavy vehicle road rules. Keys page numbers are the printed pages."""

FACTS = [
    # Licence classes for trucks and buses
    ("F001", "LIC", "number", "An LR licence covers rigid trucks over 4.5 tonnes and up to 8 tonnes gross vehicle mass (GVM).", "Keys p13 Driver licence classes, C and LR and Licensing schedule 1"),
    ("F002", "LIC", "condition", "MR is the lowest licence class for a two-axle rigid truck over 8 tonnes GVM without a trailer.", "Keys p13 Driver licence classes, MR and Licensing schedule 1"),
    ("F003", "LIC", "condition", "A rigid truck over 8 tonnes GVM with three or more axles and no trailer requires at least HR.", "Keys pp13-14 Driver licence classes, MR and HR and Licensing schedule 1"),
    ("F004", "LIC", "rule", "HR is the lowest licence class for an articulated bus.", "Keys p14 Driver licence classes, HR and Licensing schedule 1"),
    ("F005", "LIC", "condition", "Towing a single trailer over 9 tonnes GVM behind a truck over 8 tonnes GVM requires at least HC.", "Keys p14 Driver licence classes, HR and HC and Licensing schedule 1"),
    ("F006", "LIC", "rule", "A driver needs class MC for a B-double or a road train.", "Keys p14 Driver licence classes, MC and Licensing schedule 1"),
    # Supervision and licence conditions
    ("F007", "LIC", "role", "A supervisor for a Queensland truck learner must hold an open licence authorising that truck and have held that authority on an open licence for at least a year.", "Upgrade, Learning to drive a higher class and Licensing s216(2)"),
    ("F008", "LIC", "number", "The supervisor of a heavy vehicle learner must have a blood alcohol concentration of 0.00.", "Keys pp9 and 24 Supervising drivers"),
    ("F009", "LIC", "rule", "An open licence holder learning a higher truck class under a Queensland licence must display L plates legible from 20 m in front and 20 m behind.", "Upgrade, Learning to drive a higher class and Licensing s221"),
    ("F010", "LIC", "condition", "A Queensland automatic-only provisional or open licence allows supervised learning in a manual truck of a class the holder may drive or learn to drive.", "Upgrade, Upgrading a licence and Licensing ss13, 15"),
    ("F011", "LIC", "rule", "Condition B on a Queensland heavy vehicle licence requires a synchromesh gearbox when driving a manual heavy truck independently.", "Keys p14 Licence codes and conditions, B and Licensing schedule 3"),
    ("F013", "LIC", "rule", "A driver in charge of a B-double has a zero alcohol limit even on an open licence.", "Keys p103 What your alcohol limit should be"),
    # Passenger services and bus lanes
    ("F014", "LIC", "role", "A public passenger bus driver needs the appropriate driver authorisation from Transport and Main Roads in addition to a licence for the bus.", "Keys p114 Passenger transport"),
    ("F015", "LIC", "condition", "For a school bus with manually switched warning lights and no automatic operation, the driver must switch them on at least five seconds before stopping to collect children.", "Road Rules s222A(1),(4)-(5) and Keys p114 School buses"),
    ("F016", "LIC", "rule", "A taxi as well as a bus can use an ordinary signed bus lane for through travel.", "Road Rules s154(1) and Keys p93 Bus lane"),
    ("F017", "LIC", "rule", "A bus may use a transit lane even if it carries fewer people than the number on the sign.", "Keys p93 Transit lane and Road Rules s156"),
    ("F018", "LIC", "sign", "A NO BUSES sign with a mass limit compares that limit with the GVM of the bus, regardless of how many passengers are aboard.", "Road Rules s106(1)"),

    # Speed and following distance
    ("F019", "RDS", "condition", "On roads with a higher posted limit, the 100 km/h cap applies to ordinary buses over 5 tonnes GVM and non-oversize rigid trucks over 12 tonnes GVM.", "Keys pp72 and 109 Speed limiters and Road Rules s24A(2)(d)"),
    ("F020", "RDS", "sign", "A truck passing a TRUCKS AND BUSES USE LOW GEAR sign must use a gear low enough to control speed without the primary brake.", "Keys p63 and Road Rules s108"),
    ("F021", "RDS", "number", "A long truck that is not a road train must keep at least 60 m behind another long vehicle outside built-up areas on a single-lane road unless overtaking.", "Keys pp107-108 Long vehicles and Road Rules s127"),
    ("F022", "RDS", "number", "A road train following another long vehicle on a single-lane road outside a built-up area must leave at least 200 m when not overtaking.", "Keys p108 Long vehicles and Road Rules s127"),
    ("F023", "RDS", "number", "Your Keys recommends at least four seconds behind a car for a rigid truck without a trailer in ideal conditions.", "Keys p147 Safe following distance"),
    ("F024", "RDS", "rule", "Your Keys recommends doubling the normal following interval in poor conditions.", "Keys p147 Safe following distance"),
    # Turning, parking and signs
    ("F025", "RDS", "number", "To display DO NOT OVERTAKE TURNING VEHICLE, a vehicle must measure at least 7.5 m including any load or projection.", "Keys p108 Long vehicles and Road Rules s227A"),
    ("F026", "RDS", "rule", "A truck at least 7.5 m long with a DO NOT OVERTAKE TURNING VEHICLE sign may use the next lane for a necessary, safe wide left turn once any part of it is within 50 m of the intersection.", "Road Rules s28(2), Keys p107 and Sharing point 3"),
    ("F027", "RDS", "number", "On a built-up road a heavy or long truck may generally stop for one hour unless signs or local law provide otherwise or the driver picks up or drops off goods for the whole stop.", "Keys p109 Parking restrictions and Road Rules s200(2)-(3)"),
    ("F029", "RDS", "sign", "Your Keys identifies an escort vehicle by yellow and white wigwag lights in addition to the yellow flashing lights and roof warning sign shared with a pilot vehicle.", "Keys p139 Pilot vehicles"),
    ("F030", "RDS", "condition", "On a built-up road limited to 70 km/h or less, a left-lane driver must give way to a stopped bus ahead with a give-way sign and right indicator on as it leaves a bus bay to enter that lane.", "Keys pp84-85 Giving way to buses and Road Rules s77(1)"),
    # Breakdowns and warning triangles
    ("F031", "RDS", "number", "A truck over 12 tonnes GVM must carry at least three portable warning triangles.", "Road Rules s226 and Keys p110 Portable warning signs"),
    ("F032", "RDS", "condition", "Below an 80 km/h limit, a driver stopped on the road in a truck over 12 tonnes GVM must display triangles if the truck cannot be seen for 200 m in every direction.", "Road Rules s227(1),(3) and Keys p110"),
    ("F033", "RDS", "condition", "At a speed limit of 80 km/h or higher, a driver stopped on the road in a truck over 12 tonnes GVM must display triangles if the truck cannot be seen for 300 m in every direction.", "Road Rules s227(1)-(2) and Keys p110"),
    ("F034", "RDS", "number", "Below an 80 km/h limit the rear warning triangle must go 50 to 150 m behind the vehicle or fallen load when the rule for vehicles over 12 tonnes GVM applies.", "Road Rules s227(5)(a) and Keys p110"),
    ("F035", "RDS", "number", "At an 80 km/h limit or higher the rear warning triangle must go 200 to 250 m behind the vehicle or fallen load when the rule for vehicles over 12 tonnes GVM applies.", "Road Rules s227(4)(a) and Keys p110"),
    ("F036", "RDS", "rule", "On a one-way road or a road divided by a raised median, a driver setting out required triangles must place one between the rearmost triangle and the truck or fallen load, with another beside the hazard.", "Road Rules s227(4)-(6)"),

    # Vehicle dimensions
    ("F037", "LDS", "number", "Your Keys gives 4.3 m as the normal maximum height of a rigid box truck without special approval.", "Keys p107 Maximum vehicle dimensions, height"),
    ("F038", "LDS", "condition", "Your Keys gives a 4.6 m height limit for vehicles built to carry cattle, sheep, pigs or horses.", "Keys p107 Maximum vehicle dimensions, height"),
    ("F040", "LDS", "condition", "Your Keys allows a loaded height of 4.6 m for a multi-deck car carrier only with vehicles on the upper deck.", "Keys p107 Maximum vehicle dimensions, height"),
    ("F041", "LDS", "number", "Your Keys gives 12.5 m as the normal maximum length of a rigid truck without special approval.", "Keys p107 Maximum vehicle dimensions, length"),
    ("F042", "LDS", "number", "For a NO TRUCKS sign showing a length, a through driver compares the limit with the length of the whole truck and trailer combination.", "Road Rules s104(2),(4)-(6)"),
    ("F043", "LDS", "rule", "Your Keys excludes mirrors, lights and signalling devices when measuring a truck's width.", "Keys p107 Maximum vehicle dimensions, width"),
    # Mass limits and load restraint
    ("F044", "LDS", "rule", "A driver must keep within each axle or axle group limit even if the whole vehicle remains below its GVM.", "Keys p108 Loading your vehicle"),
    ("F045", "LDS", "condition", "Under a bridge gross mass sign, the driver must count the actual gross mass of the truck, any connected vehicles and the entire load.", "Road Rules s103(1),(3)"),
    ("F047", "LDS", "rule", "Your Keys recommends twist locks as the safest way to secure freight containers.", "Keys p109 Loading your vehicle"),
    ("F048", "LDS", "rule", "Your Keys calls for a container weight declaration to accompany a freight container on the road.", "Keys p109 Loading your vehicle"),
    ("F049", "LDS", "rule", "Your Keys recommends placing the bulk of a trailer's load over its axles.", "Keys p156 Towing a trailer or caravan, Before you start"),
    ("F050", "LDS", "condition", "A NO TRUCKS sign showing a mass restricts through truck traffic if any one vehicle in the combination has a GVM above that figure.", "Road Rules s104(1),(4)-(6)"),

    # Fatigue rules and work diaries
    ("F051", "FAT", "number", "Your Keys places an ordinary rigid freight truck under the fatigue rules when its GVM exceeds 12 tonnes.", "Keys p111 Driver fatigue"),
    ("F052", "FAT", "condition", "Your Keys includes buses over 4.5 tonnes GVM with seats for more than 12 adults including the driver in the fatigue rules.", "Keys p111 Driver fatigue"),
    ("F053", "FAT", "condition", "Under standard hours without an exemption, a fatigue-regulated truck driver must carry and complete a national driver work diary on trips going more than 100 km from the driver base.", "Keys pp111 and 113 National driver work diary, note A"),
    ("F054", "FAT", "sequence", "To replace an illegible corrected work diary page, draw two parallel lines across it, write CANCELLED and enter the correct details on the next page.", "Keys p114 Fatigue offence demerit points and penalties"),
    ("F055", "FAT", "condition", "A driver resting inside a regulated heavy vehicle can count stationary rest in an approved sleeper berth while the vehicle is stationary.", "Keys p113 Stationary rest time, note B"),
    # Standard hours
    ("F056", "FAT", "number", "Under standard hours a solo truck driver may work at most 5 hours 15 minutes in any 5 hours 30 minutes and needs 15 continuous minutes of rest.", "Keys p112 Standard hours, 5.5 hours"),
    ("F057", "FAT", "number", "Under standard hours a solo truck driver needs at least 30 minutes of rest in blocks of 15 continuous minutes in any eight hours.", "Keys p112 Standard hours, 8 hours"),
    ("F058", "FAT", "number", "Under standard hours a solo truck driver may work no more than 10 hours in any 11 hours.", "Keys p112 Standard hours, 11 hours"),
    ("F059", "FAT", "number", "Under standard hours a solo truck driver may work no more than 12 hours in any 24 hours.", "Keys p112 Standard hours, 24 hours"),
    ("F060", "FAT", "number", "Under standard hours a solo truck driver needs at least 24 continuous hours of stationary rest in any seven days.", "Keys p112 Standard hours, 7 days"),
    ("F061", "FAT", "rule", "Under standard hours a solo truck driver needs four night rest breaks in 14 days, including two on consecutive days.", "Keys p112 Standard hours, 14 days"),
    # Basic fatigue management
    ("F062", "FAT", "number", "The basic fatigue management table in Your Keys allows a solo truck driver up to 14 hours of work in 24 hours.", "Keys p112 Basic fatigue management, 24 hours"),
    ("F063", "FAT", "number", "The basic fatigue management table in Your Keys limits a solo truck driver to 36 hours of long or night work in seven days.", "Keys p112 Basic fatigue management, 7 days"),
    ("F064", "FAT", "rule", "For basic fatigue management, work between midnight and 6 am by the driver's base clock counts as long or night work even on a short shift.", "Keys p113 Long/night work time, note D"),
    ("F065", "FAT", "condition", "For basic fatigue management, work beyond 12 hours in a 24-hour period counts as long or night work even in daylight.", "Keys p113 Long/night work time, note D"),
]

TOPICS = {
    **dict.fromkeys([f"F{i:03d}" for i in range(1, 7)], "Licence classes for trucks and buses"),
    **dict.fromkeys([f"F{i:03d}" for i in (7, 8, 9, 10, 11, 13)], "Supervision and licence conditions"),
    **dict.fromkeys([f"F{i:03d}" for i in range(14, 19)], "Passenger services and bus lanes"),
    **dict.fromkeys([f"F{i:03d}" for i in range(19, 25)], "Speed and following distance"),
    **dict.fromkeys([f"F{i:03d}" for i in (25, 26, 27, 29, 30)], "Turning, parking and signs"),
    **dict.fromkeys([f"F{i:03d}" for i in range(31, 37)], "Breakdowns and warning triangles"),
    **dict.fromkeys([f"F{i:03d}" for i in (37, 38, 40, 41, 42, 43)], "Vehicle dimensions"),
    **dict.fromkeys([f"F{i:03d}" for i in (44, 45, 47, 48, 49, 50)], "Mass limits and load restraint"),
    **dict.fromkeys([f"F{i:03d}" for i in range(51, 56)], "Fatigue rules and work diaries"),
    **dict.fromkeys([f"F{i:03d}" for i in range(56, 62)], "Standard hours"),
    **dict.fromkeys([f"F{i:03d}" for i in range(62, 66)], "Basic fatigue management"),
}
