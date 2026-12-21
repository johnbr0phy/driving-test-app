"""Fact sheet for auhr (NSW Heavy Vehicle Knowledge Test, rigid: LR, MR and HR). Written
2026-12-12 from the sources in sources.md, before any question. One jurisdiction: NSW. National
rules (HVNL standard hours, NHVR general mass limits, NTC Load Restraint Guide) are named as such.
Tags: HVDH = Transport for NSW Heavy Vehicle Driver Handbook (July 2022), page where known;
LRG = NTC Load Restraint Guide 2018; NHVR = nhvr.gov.au pages read 2026-12-12."""

FACTS = [
    # LIC: licence classes and eligibility
    ("F001", "LIC", "condition", "In NSW an LR licence needs a class C licence held for 1 year or more, counting time on a provisional licence.", "HVDH p7 LR eligibility"),
    ("F002", "LIC", "condition", "In NSW an HR licence needs a class C licence held for 2 years or more, counting time on a provisional licence.", "HVDH p9 HR eligibility"),
    ("F003", "LIC", "rule", "In NSW a driver on a learner licence or a P1 provisional licence must not learn to drive an LR, MR or HR vehicle.", "HVDH p7 to p9 learning conditions"),
    ("F004", "LIC", "rule", "In NSW an HR licence covers rigid vehicles with 3 or more axles and a GVM over 8 t, as well as everything in classes C, LR and MR.", "HVDH licence classes, HR"),
    ("F005", "LIC", "number", "In NSW a vehicle driven on an HR licence may tow a trailer of up to 9 t GVM.", "HVDH licence classes, HR"),
    ("F006", "LIC", "rule", "In NSW an HR licence covers an articulated bus with 3 or more axles.", "HVDH licence classes, HR"),
    ("F007", "LIC", "rule", "In NSW a heavy vehicle test or assessment in a vehicle with an automatic or synchromesh gearbox adds a licence condition limiting the driver to vehicles with a similar transmission; to drive a constant mesh (non-synchromesh) gearbox the driver must be tested or assessed in that type of vehicle.", "TfNSW Heavy vehicle driving test page (modified 2026-10-13); HVDH p14 gearbox restriction"),
    # LIC: alcohol, drugs and seatbelts
    ("F008", "LIC", "number", "In NSW a driver's BAC must be under 0.02 when driving a heavy vehicle with a GVM of more than 13.9 t.", "HVDH p32 alcohol"),
    ("F009", "LIC", "rule", "In NSW a driver's BAC must be under 0.02 when driving a public passenger vehicle such as a bus or coach.", "HVDH p32 alcohol"),
    ("F010", "LIC", "number", "NSW Heavy Vehicle Driver Handbook: after heavy drinking it can take more than 18 hours for BAC to get back to zero.", "HVDH p31 alcohol"),
    ("F012", "LIC", "number", "In NSW a heavy vehicle passenger aged 16 or over who does not wear an available seatbelt can be fined individually.", "HVDH p35 seatbelts"),
    # LIC: speed limit
    ("F013", "LIC", "number", "In NSW the maximum speed limit for a vehicle with a GVM over 4.5 t is 100 km/h, even where the posted limit is higher.", "HVDH p47 speed limits"),

    # RUL: following distance and long vehicles
    ("F017", "RUL", "rule", "NSW Heavy Vehicle Driver Handbook: if you cannot see at least five seconds ahead, you must slow down.", "HVDH p37 low risk driving"),
    ("F018", "RUL", "number", "NSW Heavy Vehicle Driver Handbook: a driver needs about 1.5 seconds to react to a hazard, rising to about 2.5 seconds at higher speeds.", "HVDH p38 reaction time"),
    ("F019", "RUL", "number", "NSW Heavy Vehicle Driver Handbook: in good conditions most heavy vehicle drivers need at least a 4 second crash avoidance space.", "HVDH p38 crash avoidance space"),
    ("F020", "RUL", "number", "NSW Heavy Vehicle Driver Handbook: in poor conditions the crash avoidance space should be increased to 5 seconds or more.", "HVDH p39 crash avoidance space"),
    ("F021", "RUL", "number", "In NSW a long vehicle driving behind another long vehicle must keep a minimum following distance of 60 m, unless it is a road train.", "HVDH p39 long vehicle following distance"),
    ("F022", "RUL", "condition", "In NSW the 60 m long vehicle following distance does not apply on multilane roads, in built up areas or when overtaking.", "HVDH p39 long vehicle following distance"),
    ("F023", "RUL", "definition", "Under the NSW road rules in the handbook, a long vehicle is a vehicle, or vehicle and trailer, 7.5 m long or longer.", "HVDH p39 and p54 long vehicles"),
    # RUL: stopping, hills and crossings
    ("F024", "RUL", "rule", "In NSW a vehicle of 4.5 t GVM or more, or 7.5 m or longer, must not stop on a road outside a built up area except on the shoulder.", "HVDH p54 stopping and parking"),
    ("F025", "RUL", "number", "In NSW a vehicle of 4.5 t GVM or more, or 7.5 m or longer, must not stop on a length of road in a built up area for longer than one hour, buses excepted.", "HVDH p54 stopping and parking"),
    ("F026", "RUL", "number", "NSW Heavy Vehicle Driver Handbook: at a bus stop, stop within 300 mm of the kerb, measured from the front bus step.", "HVDH p57 bus stops"),
    ("F027", "RUL", "rule", "In NSW buses cannot park at bus stops, but may wait at a bus stop before starting a regular passenger service.", "HVDH p56 bus stops"),
    ("F029", "RUL", "rule", "NSW Heavy Vehicle Driver Handbook: going up a steep hill it may be necessary to shift down two or more gears at once.", "HVDH p46 hills"),
    # RUL: sharing the road
    ("F033", "RUL", "number", "In NSW a heavy vehicle driver must signal for at least five seconds before moving off from the side of the road or a median strip parking area.", "HVDH p49 moving off"),
    ("F034", "RUL", "rule", "NSW Heavy Vehicle Driver Handbook: bus and truck drivers start a left turn further into the intersection than a car.", "HVDH p49 turning"),
    ("F035", "RUL", "rule", "NSW Heavy Vehicle Driver Handbook: on a road with two right turn lanes, a heavy vehicle uses the turning lane on the far left.", "HVDH p50 turning"),
    ("F036", "RUL", "number", "In NSW a driver passing a bicycle rider must leave at least 1 m where the speed limit is 60 km/h or less.", "HVDH p51 cyclists"),
    ("F037", "RUL", "number", "In NSW a driver passing a bicycle rider must leave at least 1.5 m where the speed limit is more than 60 km/h.", "HVDH p51 cyclists"),
    ("F038", "RUL", "rule", "In NSW drivers are exempt from certain road rules when that is needed to give a bicycle rider the minimum passing distance.", "HVDH p51 cyclists"),
    ("F039", "RUL", "rule", "In NSW it is illegal to signal following drivers to overtake, by hand or with the indicator.", "HVDH p51 overtaking"),

    # FAT: counting time and regulated vehicles
    ("F040", "FAT", "number", "Under the HVNL fatigue rules, a truck with a GVM of more than 12 t is a fatigue regulated heavy vehicle.", "HVDH p20 fatigue regulated vehicles"),
    ("F041", "FAT", "number", "Under the HVNL fatigue rules, a bus with a GVM of more than 4.5 t that seats more than 12 adults, driver included, is a fatigue regulated heavy vehicle.", "HVDH p20 fatigue regulated vehicles"),
    ("F042", "FAT", "condition", "Under the HVNL fatigue rules, a truck and trailer combination is fatigue regulated when the combined GVM is more than 12 t.", "HVDH p20 fatigue regulated vehicles"),
    ("F043", "FAT", "rule", "Under the HVNL fatigue rules, work time is rounded up and rest time rounded down to 15 minute blocks, so 20 minutes counts as 30 minutes of work or 15 minutes of rest.", "HVDH p21 counting time; NHVR Counting time"),
    ("F044", "FAT", "rule", "Under the HVNL fatigue rules, work and rest time is counted in the time zone of the driver's base.", "NHVR Counting time"),
    ("F045", "FAT", "rule", "Under the HVNL fatigue rules, a period shorter than 24 hours is counted forward from the end of any rest break.", "NHVR Counting time"),
    ("F046", "FAT", "rule", "Under the HVNL fatigue rules, a later major rest break does not reset a 24 hour period that has already started.", "NHVR Counting time"),
    ("F047", "FAT", "definition", "Under the HVNL fatigue rules, a night rest break is 7 continuous hours of stationary rest between 10 pm and 8 am, or 24 continuous hours of stationary rest.", "HVDH p23 definitions; NHVR Work and rest"),
    ("F051", "FAT", "rule", "Under the HVNL, a driver without Basic or Advanced Fatigue Management accreditation works under standard hours.", "NHVR Work and rest"),
    # FAT: standard hours
    ("F052", "FAT", "number", "HVNL standard hours, solo truck driver: in any 5.5 hours, at most 5 hours 15 minutes of work and 15 continuous minutes of rest.", "HVDH p23 Table 1; NHVR Work and rest"),
    ("F053", "FAT", "number", "HVNL standard hours, solo truck driver: in any 8 hours, at most 7 hours 30 minutes of work and 30 minutes of rest in blocks of 15 continuous minutes.", "HVDH p23 Table 1; NHVR Work and rest"),
    ("F054", "FAT", "number", "HVNL standard hours, solo truck driver: in any 11 hours, at most 10 hours of work and 60 minutes of rest in blocks of 15 continuous minutes.", "HVDH p23 Table 1; NHVR Work and rest"),
    ("F055", "FAT", "number", "HVNL standard hours, solo truck driver: in any 24 hours, at most 12 hours of work and 7 continuous hours of stationary rest.", "HVDH p23 Table 1; NHVR Work and rest"),
    ("F056", "FAT", "number", "HVNL standard hours, solo truck driver: in any 7 days, at most 72 hours of work and 24 continuous hours of stationary rest.", "HVDH p23 Table 1; NHVR Work and rest"),
    ("F057", "FAT", "number", "NSW Heavy Vehicle Driver Handbook standard hours, solo truck driver: in any 14 days, at most 144 hours of work and 4 night rests, including 2 consecutive night rests.", "HVDH p23 Table 1"),
    ("F058", "FAT", "number", "NSW Heavy Vehicle Driver Handbook standard hours, solo bus driver: in any 7 days, 6 night rest breaks.", "HVDH p24 Table 2"),
    ("F059", "FAT", "number", "NSW Heavy Vehicle Driver Handbook standard hours, solo bus driver: in any 28 days, at most 288 hours of work and 4 rests of 24 continuous hours of stationary rest.", "HVDH p24 Table 2"),
    ("F060", "FAT", "rule", "NSW Heavy Vehicle Driver Handbook standard hours, two-up truck drivers: in any 24 hours, 5 continuous hours of rest, which may be taken in an approved sleeper berth while the vehicle is moving.", "HVDH p25 Table 3"),
    ("F061", "FAT", "number", "NSW Heavy Vehicle Driver Handbook standard hours, two-up truck drivers: in any 52 hours, 10 continuous hours of stationary rest.", "HVDH p25 Table 3"),
    ("F062", "FAT", "number", "NSW Heavy Vehicle Driver Handbook standard hours, two-up truck drivers: in any 7 days, at most 60 hours of work.", "HVDH p25 Table 3"),
    ("F063", "FAT", "number", "NSW Heavy Vehicle Driver Handbook standard hours, two-up truck drivers: in any 14 days, at most 120 hours of work.", "HVDH p25 Table 3"),
    # FAT: work diaries
    ("F064", "FAT", "number", "Under the HVNL, a driver keeping a work diary must be able to produce the last 28 days of driving records.", "HVDH work diary"),
    ("F065", "FAT", "number", "Under the HVNL, a driver must give the record keeper the duplicate copies of work diary pages within 21 days.", "HVDH work diary"),
    ("F066", "FAT", "rule", "Under the HVNL, the pages of a written work diary must be used in strict order.", "HVDH work diary, first read 2026-12-12"),

    # LOD: dimensions and projections
    ("F067", "LOD", "number", "NSW Heavy Vehicle Driver Handbook: the general height limit for heavy vehicles other than double deck buses is 4.3 m.", "HVDH dimensions; HVNL MDL Regulation"),
    ("F068", "LOD", "number", "NSW Heavy Vehicle Driver Handbook: the height limit for a double deck bus is 4.4 m.", "HVDH dimensions"),
    ("F069", "LOD", "number", "NSW Heavy Vehicle Driver Handbook: some commercial vehicles and vehicles carrying set commodities may run up to 4.6 m high under NHVR notices.", "HVDH p53 and dimensions"),
    ("F070", "LOD", "number", "NSW Heavy Vehicle Driver Handbook: the maximum width of a vehicle, including its load, is 2.5 m.", "HVDH dimensions and projecting loads"),
    ("F071", "LOD", "number", "NSW Heavy Vehicle Driver Handbook: the maximum length of a rigid vehicle, including any overhanging load front or rear, is 12.5 m.", "HVDH projecting loads; HVNL MDL Regulation"),
    ("F072", "LOD", "number", "NSW Heavy Vehicle Driver Handbook: rear overhang, including the load, must not exceed 60% of the wheelbase or 3.7 m, whichever is less.", "HVDH projecting loads"),
    ("F073", "LOD", "number", "NSW Heavy Vehicle Driver Handbook: a load must not project more than 1.2 m in front of the vehicle.", "HVDH projecting loads"),
    ("F074", "LOD", "number", "NSW Heavy Vehicle Driver Handbook: a load must not project more than 150 mm from the side of the vehicle.", "HVDH projecting loads"),
    ("F075", "LOD", "condition", "A load projecting more than 1.2 m behind a vehicle needs, by day, a brightly coloured flag with each side at least 300 mm long at the end of the load.", "HVDH projecting loads; HVNL MDL Regulation"),
    ("F076", "LOD", "condition", "At night a load projecting more than 1.2 m behind a vehicle needs a red light that can be seen from 200 m.", "HVDH projecting loads; HVNL MDL Regulation"),
    # LOD: load restraint
    ("F082", "LOD", "number", "Load Restraint Guide performance standard: a restraint system must hold 80% of the load's weight forward.", "LRG 2018 performance standards; HVDH load restraint"),
    ("F083", "LOD", "number", "Load Restraint Guide performance standard: a restraint system must hold 50% of the load's weight rearward and 50% sideways.", "LRG 2018 performance standards; HVDH load restraint"),
    ("F084", "LOD", "number", "Load Restraint Guide performance standard: a restraint system must hold 20% of the load's weight upward where friction is relied on.", "LRG 2018 performance standards; HVDH load restraint"),
    ("F085", "LOD", "rule", "Load Restraint Guide: tie-down restraint works by friction, from the load's weight plus the clamping force of the lashings.", "LRG 2018 tie-down"),
    ("F086", "LOD", "rule", "Load Restraint Guide: slippery loads and loads on wheels need direct restraint rather than tie-down alone.", "LRG 2018 direct restraint"),
    ("F087", "LOD", "number", "Load Restraint Guide: one tie-down lashing at 90 degrees to the deck gives the same clamping as four lashings at 15 degrees.", "LRG 2018 lashing angle"),
    ("F088", "LOD", "rule", "Load Restraint Guide: friction depends only on the two surface types and the force between them, not on the contact area.", "LRG 2018 friction"),
    ("F090", "LOD", "rule", "Load Restraint Guide: do not mix chains and webbing straps to restrain the same load.", "LRG 2018 lashings"),
    ("F091", "LOD", "condition", "Load Restraint Guide: a load can tip forward if the length of its base is less than 80% of its height.", "LRG 2018 tipping"),
    ("F092", "LOD", "condition", "Load Restraint Guide: a load can tip sideways if the width of its base is less than 50% of its height.", "LRG 2018 tipping"),
    ("F093", "LOD", "number", "Load Restraint Guide: a cumulative gap of up to 200 mm front to back and 100 mm side to side is acceptable in a blocked load.", "LRG 2018 blocking"),
    ("F094", "LOD", "number", "Load Restraint Guide: hardwood dunnage should be at least 65 mm thick and laid on its widest face.", "LRG 2018 dunnage"),
    ("F096", "LOD", "sequence", "NSW Heavy Vehicle Driver Handbook: when unloading a tanker, empty the centre compartments first and work outwards.", "HVDH tankers"),
    ("F097", "LOD", "rule", "NSW Heavy Vehicle Driver Handbook: when unloading a tanker, empty one compartment completely before starting on another.", "HVDH tankers"),
    ("F098", "LOD", "rule", "NSW Heavy Vehicle Driver Handbook: place a small heavy load just ahead of the rear axle.", "HVDH load placement"),

    # VEH: air brakes
    ("F100", "VEH", "number", "NSW Heavy Vehicle Driver Handbook: whenever you drive, there must be enough air pressure for at least five brake applications.", "HVDH p44 air brakes"),
    ("F101", "VEH", "number", "NSW Heavy Vehicle Driver Handbook: the low air pressure warning should operate at about 410 kPa.", "HVDH p64 air brake checks"),
    ("F102", "VEH", "number", "NSW Heavy Vehicle Driver Handbook air leak check: with full pressure and the engine off, the drop should not exceed 20 kPa a minute for a truck.", "HVDH p64 air brake checks"),
    ("F103", "VEH", "number", "NSW Heavy Vehicle Driver Handbook air leak check: the drop should not exceed 30 kPa a minute for a truck and trailer.", "HVDH p64 air brake checks"),
    ("F104", "VEH", "number", "NSW Heavy Vehicle Driver Handbook air brake check: after four further foot brake applications, pressure should not fall by more than half the normal operating pressure.", "HVDH p64 air brake checks"),
    ("F107", "VEH", "rule", "NSW Heavy Vehicle Driver Handbook: drain air tanks fitted with manual valves daily.", "HVDH p63 daily checks"),
    ("F108", "VEH", "rule", "NSW Heavy Vehicle Driver Handbook: on a dual circuit brake system, drain one system first; if both gauges then show no pressure, do not use the vehicle until the brakes are checked.", "HVDH p63 daily checks"),
    # VEH: vehicle checks, equipment and breakdowns
    ("F109", "VEH", "rule", "NSW Heavy Vehicle Driver Handbook: using auxiliary brakes may make a lightly loaded vehicle skid or jack-knife on slippery roads.", "HVDH p66 auxiliary brakes"),
    ("F111", "VEH", "number", "NSW Heavy Vehicle Driver Handbook: tyres need at least 1.5 mm of tread over 75% of the surface that normally touches the road.", "HVDH p72 tyres"),
    ("F112", "VEH", "condition", "NSW Heavy Vehicle Driver Handbook: regrooved tyres are acceptable only if the maker marks them as suitable for regrooving.", "HVDH p72 tyres"),
    ("F118", "VEH", "number", "NSW Heavy Vehicle Driver Handbook: a vehicle with a GVM of more than 12 t must carry three portable warning triangles.", "HVDH p55 warning triangles"),
    ("F119", "VEH", "number", "NSW Heavy Vehicle Driver Handbook: when a vehicle over 12 t GVM or its fallen load cannot be seen for 200 to 300 m on a divided or one-way road, place one warning triangle at the side and two at the rear of the vehicle or fallen load.", "HVDH p55 warning triangles"),
    ("F120", "VEH", "rule", "NSW Heavy Vehicle Driver Handbook: switch on the hazard warning lights before starting to reverse.", "HVDH p50 reversing"),
    ("F121", "VEH", "rule", "NSW Heavy Vehicle Driver Handbook: always reverse a heavy vehicle into a driveway or loading dock, not out of it.", "HVDH p50 reversing"),

    # SGN: heavy vehicle signs
    ("F122", "SGN", "condition", "In NSW only a vehicle, or vehicle and trailer, 7.5 m or longer may display a Do Not Overtake Turning Vehicle sign.", "HVDH p50 turning signs"),
    ("F123", "SGN", "condition", "In NSW a heavy vehicle may use a road with a light traffic sign when that road is its destination for a pick-up or delivery.", "HVDH p53 signs"),
    ("F124", "SGN", "sign", "In NSW a vehicle must not use a road with a load limit sign if its total weight is the same as or more than the figure on the sign.", "HVDH p53 signs"),
    ("F125", "SGN", "sign", "In NSW a bridge load limit sign applies to the total gross mass of the vehicle and any vehicle connected to it.", "HVDH p54 signs"),
    ("F126", "SGN", "sign", "Without a posted mass or length, the NSW no trucks sign bars trucks over 4.5 t GVM in ordinary through traffic. Buses are exempt.", "HVDH p54 signs"),
    ("F127", "SGN", "sign", "In NSW a TRUCKS AND BUSES MUST USE LOW GEAR sign applies to heavy vehicles over 4.5 t GVM.", "HVDH p68 low gear signs"),
    ("F128", "SGN", "rule", "In NSW, at a low gear sign, the gear chosen must control the vehicle's speed without using the brakes.", "HVDH p68 low gear signs"),
    # SGN: truck and bus lanes
    ("F129", "SGN", "sign", "In NSW trucks with a GVM over 4.5 t must use a lane marked with a truck lane sign.", "HVDH p56 truck lanes"),
    ("F130", "SGN", "definition", "In NSW a public bus that may use a bus lane is one built to carry people, equipped to seat more than 8 adults, driver included, and used to carry passengers for hire or reward, or in the course of trade or business.", "HVDH p56 bus lanes"),
    ("F131", "SGN", "sign", "In NSW a white B signal at traffic lights means buses only may go.", "HVDH p57 B signals"),
    ("F133", "SGN", "sequence", "In NSW a B signal lights up white shortly before the usual traffic lights turn green.", "HVDH p57 B signals"),
    ("F134", "SGN", "rule", "Some NSW intersections have a red, yellow and white bus signal. At a white B a bus may go in any direction unless signs or markings say otherwise.", "HVDH p57 B signals"),
    ("F135", "SGN", "rule", "In a NSW built-up area, a driver in the left lane gives way when a bus ahead at the left kerb displays a give way sign, signals right for five seconds and is about to enter that lane.", "HVDH p56 giving way to buses"),
    # Added 2026-12-12 after the fact gate (HVDH re-read the same day, see sources.md)
    ("F136", "LIC", "number", "In NSW an LR licence covers rigid vehicles with a GVM of more than 4.5 t but not more than 8 t.", "HVDH p6 and p7 LR class"),
    ("F137", "LIC", "rule", "In NSW an MR licence covers rigid vehicles with 2 axles and a GVM of more than 8 t, such as buses.", "HVDH p8 MR class"),
    ("F138", "LIC", "number", "In NSW a learner driving a heavy vehicle must be supervised by a person who has held that class of licence, or a higher class, for at least 1 year.", "HVDH p12 learning to drive"),
    ("F140", "RUL", "rule", "In NSW a vehicle 7.5 m or longer that displays a Do Not Overtake Turning Vehicle sign may turn right from the lane immediately left of the far right lane.", "HVDH p50 turning"),
    ("F141", "RUL", "rule", "NSW Heavy Vehicle Driver Handbook: on a downhill grade, do not fan the brakes by applying and releasing them repeatedly.", "HVDH p45 downhill braking"),
    ("F145", "LOD", "number", "NSW Heavy Vehicle Driver Handbook: the mass and loading limits apply to any vehicle with a GVM of more than 4.5 t, or any combination with a GCM of more than 4.5 t.", "HVDH p88 mass limits"),
    ("F146", "LOD", "rule", "NSW Heavy Vehicle Driver Handbook: long rigid loads such as pipes and logs should be crowned so the lashings hold them securely.", "HVDH p96 crowning loads"),
    ("F149", "VEH", "number", "NSW Heavy Vehicle Driver Handbook air brake check: air pressure should build from 0 to 80% of the maximum in no more than five minutes.", "HVDH p64 air brake checks"),
    ("F150", "VEH", "number", "NSW Heavy Vehicle Driver Handbook: on vacuum assisted hydraulic brakes, after the engine starts, low vacuum should be available after 30 seconds and normal working vacuum after 60 seconds.", "HVDH p63 vacuum brake checks"),
    ("F151", "VEH", "rule", "NSW Heavy Vehicle Driver Handbook: the hand-operated trailer brake must not be used for normal braking.", "HVDH p40 trailer brakes"),
    ("F153", "VEH", "rule", "NSW Heavy Vehicle Driver Handbook: the spring-loaded parking brakes on fully air-braked vehicles rely on air pressure to hold them in the off position.", "HVDH p40 spring brakes"),
    ("F154", "VEH", "condition", "NSW Heavy Vehicle Driver Handbook: warning triangles must be used when a stopped or broken down vehicle, or its fallen load, cannot be seen in all directions for at least 200 to 300 m.", "HVDH p55 warning triangles"),
    # Added 2026-12-12 after the second fact gate round (HVDH and LRG, see sources.md)
    ("F156", "RUL", "rule", "NSW Heavy Vehicle Driver Handbook: at a marked intersection, a heavy vehicle turning left is positioned so that vehicles behind cannot pass on its left.", "HVDH p49 turning"),
    ("F157", "RUL", "sequence", "NSW Heavy Vehicle Driver Handbook: select the low gear before starting down a hill, and do not change gears while going down.", "HVDH p44 and p45 hills"),
    ("F158", "RUL", "condition", "NSW Heavy Vehicle Driver Handbook: going uphill, change down before the engine revs fall below maximum torque speed.", "HVDH p46 hills"),
    ("F164", "VEH", "rule", "NSW Heavy Vehicle Driver Handbook: for an engine fire, open the bonnet no more than necessary and spray through the louvres or from underneath.", "HVDH p58 vehicle fires"),
    ("F165", "VEH", "rule", "NSW Heavy Vehicle Driver Handbook: if a vehicle monitor fails during a trip, the driver records the time, date, place and type of breakdown and keeps recording the distance travelled.", "HVDH p60 vehicle monitors"),
]

TOPICS = {}
_PLAN = {
    "licence classes and eligibility": list(range(1, 8)) + [136, 137, 138],
    "alcohol, seatbelts and speed limit": range(8, 14),
    "following distance and long vehicles": range(17, 24),
    "stopping, hills and crossings": list(range(24, 33)) + [141, 157, 158],
    "sharing the road": list(range(33, 40)) + [140, 156],
    "counting time and regulated vehicles": range(40, 52),
    "standard hours": range(52, 64),
    "work diaries": range(64, 67),
    "mass, dimensions and projections": list(range(67, 77)) + [145],
    "load restraint": list(range(82, 100)) + [146],
    "air brakes": list(range(100, 109)) + [149, 150, 151, 153],
    "vehicle checks, equipment and breakdowns": list(range(109, 122)) + [154, 164, 165],
    "heavy vehicle signs": range(122, 129),
    "truck and bus lanes": range(129, 136),
}
_IDS = {f[0] for f in FACTS}
for _topic, _ids in _PLAN.items():
    for _n in _ids:
        if f"F{_n:03d}" in _IDS:
            TOPICS[f"F{_n:03d}"] = _topic
