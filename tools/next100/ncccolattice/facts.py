"""Fact sheet for the CCO (NCCCO) Mobile Crane Operator specialty written exam, Lattice Boom
Crane (LAT).

Every fact was read on 2026-12-12 in a source listed in sources.md: OSHA 29 CFR 1926 Subpart CC
and 1910.180 on osha.gov, NIOSH Alert 2006-142, the US Navy Equipment Operator Basic training
manual (NAVEDTRA 14081, chapter 12) and the US Army crane manual TM 5-3810-306-10 (appendix F
load chart notes), and CCO's Mobile Crane Operator candidate handbook for the outline.

Manufacturer load charts differ. Chart facts here are the general rules the sources give; a
question that needs a chart note (between-radius rule, deductions) states that note in its stem.

Each row: id, segment, type, the fact, source tag, topic (topics.json).
Tags: NEO = Navy Equipment Operator Basic, NAVEDTRA 14081, ch 12; TM = Army TM 5-3810-306-10,
appendix F load chart notes; NIOSH = NIOSH Alert 2006-142.
"""

_ROWS = [
    # ---- SIT: Site (about 23%) ----
    ("F001", "SIT", "rule", "Ground under a crane must be firm, drained and graded so that, with supporting materials such as mats or blocking, the manufacturer's support and levelness requirements are met. The definition of supporting materials includes marsh buggies in wetlands.", "OSHA 1926.1402(a)(2) and (b)", "ground, mats and blocking"),
    ("F002", "SIT", "role", "The controlling entity must make sure ground preparations are done and must tell the crane user and operator about known hazards beneath the setup area, such as voids, tanks and utilities.", "OSHA 1926.1402(c)", "ground, mats and blocking"),
    ("F003", "SIT", "sequence", "When the A/D director or operator finds the ground does not meet requirements, their employer raises the needed ground preparations with the controlling entity before work goes on.", "OSHA 1926.1402(e)", "ground, mats and blocking"),
    ("F004", "SIT", "definition", "Blocking, also called cribbing, is wood or other material used to support equipment or a component and to distribute loads to the ground.", "OSHA 1926.1401 definitions, Blocking", "ground, mats and blocking"),
    ("F005", "SIT", "condition", "Load chart notes rate the crane only on a firm, level surface, and weak ground can call for structural supports under the crane to spread the load.", "OSHA 1926.1402(b), TM F-2 Setup 1", "ground, mats and blocking"),
    ("F006", "SIT", "rule", "Cribbing is needed under the supports when poor ground cannot carry the total weight of the crane and load.", "NEO 12-31 load capacity", "ground, mats and blocking"),
    ("F007", "SIT", "role", "Crane assembly and disassembly must be directed by an A/D director who is both competent and qualified, or who is competent and assisted by one or more qualified persons; a person working alone must be both.", "OSHA 1926.1404(a)", "assembly and disassembly"),
    ("F008", "SIT", "sequence", "Before assembly or disassembly starts, the A/D director makes sure each crew member understands their tasks, the hazards and the hazardous positions to stay out of.", "OSHA 1926.1404(d)(1)", "assembly and disassembly"),
    ("F009", "SIT", "sequence", "Before a crew member goes to a spot out of the operator's view where crane movement could hurt them, the operator is told, and the operator does not move that part until told the worker is safe.", "OSHA 1926.1404(e)", "assembly and disassembly"),
    ("F010", "SIT", "condition", "Wind speed and weather, loss of backward stability and being struck by counterweights are among the hazards the A/D director must address.", "OSHA 1926.1404(h)", "assembly and disassembly"),
    ("F011", "SIT", "rule", "The manufacturer's limit on how much boom may be supported only by cantilevering must not be exceeded; without one, a registered professional engineer sets it in writing.", "OSHA 1926.1404(j) cantilevered boom sections", "assembly and disassembly"),
    ("F012", "SIT", "rule", "The weight of each component being assembled must be readily available to the crew.", "OSHA 1926.1404(k) component weights", "assembly and disassembly"),
    ("F013", "SIT", "rule", "Shipping pins, straps and links used in transport are removed before use and stowed so they cannot become a falling object.", "OSHA 1926.1404(o) shipping pins", "assembly and disassembly"),
    ("F014", "SIT", "rule", "When boom pins are being removed, workers must not be under the boom, jib or other components unless site limits force it and the A/D director puts risk-reducing procedures in place.", "OSHA 1926.1404(f)", "boom pins and pendants"),
    ("F015", "SIT", "rule", "Pins in pendants are not removed while the pendants are under tension.", "OSHA 1926.1405(a)(1)", "boom pins and pendants"),
    ("F016", "SIT", "rule", "Pins in boom sections between the pendant attachment points and the crane body are not removed while the pendants are in tension.", "OSHA 1926.1405(a)(2)", "boom pins and pendants"),
    ("F017", "SIT", "rule", "While the boom is held up by its uppermost section resting on the ground, no pins are removed from the sections between that section and the crane body.", "OSHA 1926.1405(a)(3)", "boom pins and pendants"),
    ("F018", "SIT", "rule", "The top pins of a cantilevered boom section are not removed until that section is fully supported.", "OSHA 1926.1405(a)(4)", "boom pins and pendants"),

    # ---- OPS: Operations (about 23%) ----
    ("F030", "OPS", "definition", "A boom hoist limiting device cuts boom hoist power when the boom reaches a set operating angle and sets brakes or closes valves so the boom cannot lower after power is cut.", "OSHA 1926.1401 definitions, Boom hoist limiting device", "limiting devices, stops and two-blocking"),
    ("F031", "OPS", "definition", "A boom stop keeps the boom from moving above a set maximum angle and toppling over backward.", "OSHA 1926.1401 definitions, Boom stop", "limiting devices, stops and two-blocking"),
    ("F032", "OPS", "rule", "Booms other than hydraulic booms must have boom stops, and jibs must have jib stops.", "OSHA 1926.1415(a)(2) and (3)", "limiting devices, stops and two-blocking"),
    ("F033", "OPS", "rule", "A crane with foot pedal brakes must have locks for them.", "OSHA 1926.1415(a)(4)", "limiting devices, stops and two-blocking"),
    ("F034", "OPS", "rule", "If a required safety device such as a boom stop is not working, operations stop until it is working again; alternative measures are not allowed.", "OSHA 1926.1415(b)", "limiting devices, stops and two-blocking"),
    ("F035", "OPS", "number", "A Category I operational aid that stops working, such as a boom hoist limiting device or anti-two-block device, must be repaired within 7 calendar days.", "OSHA 1926.1416(d)(1)", "limiting devices, stops and two-blocking"),
    ("F036", "OPS", "rule", "Until a boom hoist limiting device is repaired, one allowed measure is to mark the boom hoist cable where the operator still has time to stop within the minimum allowable radius.", "OSHA 1926.1416(d)(1)(i)", "limiting devices, stops and two-blocking"),
    ("F037", "OPS", "definition", "A luffing jib limiting device does for a luffing jib what a boom hoist limiting device does for the boom.", "OSHA 1926.1401 definitions, Luffing jib limiting device", "limiting devices, stops and two-blocking"),
    ("F038", "OPS", "definition", "Two-blocking is the lower load block or hook assembly coming into contact with the upper block or boom point sheave assembly.", "OSHA 1926.1401 definitions, Two-blocking", "limiting devices, stops and two-blocking"),
    ("F039", "OPS", "condition", "On older lattice boom cranes the anti-two-block device may warn the operator or prevent damage, but lattice cranes made after November 8, 2011 must have one that automatically prevents damage.", "OSHA 1926.1416(d)(3)", "limiting devices, stops and two-blocking"),
    ("F040", "OPS", "rule", "The operator may not leave the controls with a load suspended unless every listed condition is met, including staying next to the crane and barricading the fall zone.", "OSHA 1926.1417(e)", "operating rules"),
    ("F041", "OPS", "rule", "For a do-not-operate sign on the equipment or starting control, OSHA requires authorized removal or operator verification that nobody is servicing, working on or in danger on the machine and that repairs are complete and it works properly.", "OSHA 1926.1417(f)", "operating rules"),
    ("F042", "OPS", "sequence", "Before starting the engine, the operator checks that all controls are in their proper starting position and that everyone is clear.", "OSHA 1926.1417(g)", "operating rules"),
    ("F043", "OPS", "rule", "The operator must not do anything that diverts attention while operating, such as using a cell phone other than for signal communications.", "OSHA 1926.1417(d)", "operating rules"),
    ("F044", "OPS", "rule", "The operator obeys a stop or emergency stop signal no matter who gives it.", "OSHA 1926.1417(y)", "operating rules"),
    ("F045", "OPS", "number", "Each time a load of 90 percent or more of maximum line pull is handled, the brakes are tested by lifting the load a few inches and applying them.", "OSHA 1926.1417(s)", "operating rules"),
    ("F046", "OPS", "number", "Neither the load nor the boom may be lowered so far that fewer than two full wraps of rope stay on its drum.", "OSHA 1926.1417(t)", "operating rules"),
    ("F047", "OPS", "rule", "A crane must not be used to drag or pull loads sideways.", "OSHA 1926.1417(q) side loads; TM chart notes, operation 4", "operating rules"),
    ("F048", "OPS", "role", "When a crane travels with a load, a competent person supervises and decides on load position, boom location, ground support, route, obstructions and speed.", "OSHA 1926.1417(u)", "travel and pick and carry"),
    ("F049", "OPS", "rule", "Under 1910.180, a traveling crane carries its boom in line with the direction of travel.", "OSHA 1910.180(h)(3)(xiii)(a)", "travel and pick and carry"),
    ("F050", "OPS", "rule", "When a crane works at a fixed radius, the boom hoist pawl or another positive locking device is engaged.", "OSHA 1910.180(h)(3)(xvii)", "travel and pick and carry"),
    ("F051", "OPS", "rule", "Swing speed must be kept low enough that the load does not swing out beyond the radius where it can be controlled, and a tag line is used where rotation of the load would be hazardous.", "OSHA 1926.1417(v) and (w)", "travel and pick and carry"),
    ("F052", "OPS", "role", "When a local storm warning is issued, a competent person decides whether to carry out the manufacturer's steps for securing the crane.", "OSHA 1926.1417(h)", "shutdown and weather"),
    ("F053", "OPS", "role", "A competent person adjusts the crane or the operation for the effect of wind, ice and snow on stability and rated capacity.", "OSHA 1926.1417(n)", "shutdown and weather"),
    ("F054", "OPS", "rule", "Using a crane whose boom is designed to free fall (a live boom) is prohibited when an employee is directly under the load or in the fall zone.", "OSHA 1926.1426(a)", "shutdown and weather"),
    ("F055", "OPS", "definition", "Controlled load lowering means lowering with the hoist drive motor through the gear train or hydraulics, not on the hoist brake.", "OSHA 1926.1401 definitions, Controlled load lowering", "shutdown and weather"),

    # ---- TEC: Technical Knowledge (about 19%) ----
    ("F060", "TEC", "definition", "Pendants are fixed lengths of wire rope or bar with fittings at both ends that are pinned together to hold up the boom.", "OSHA 1926.1401 definitions, Pendants", "terms and components"),
    ("F061", "TEC", "definition", "Running wire rope is wire rope that moves over sheaves or drums.", "OSHA 1926.1401 definitions, Running wire rope", "terms and components"),
    ("F062", "TEC", "definition", "A crawler crane is mounted on a base with continuous belts of sprocket-driven track.", "OSHA 1926.1401 definitions, Crawler crane", "terms and components"),
    ("F063", "TEC", "definition", "The upperworks is the revolving frame carrying the engine, machinery and cab, with the counterweight usually at the rear and the boom at the front.", "OSHA 1926.1401 definitions, Upperworks", "terms and components"),
    ("F064", "TEC", "rule", "A crane level indicator and a horn must be built into the crane or kept on it.", "OSHA 1926.1415(a)(1) and (a)(7)", "terms and components"),
    ("F065", "TEC", "number", "A standing rope is a Category II deficiency when it has more than two broken wires in one lay beyond the end connections, or more than one broken wire at an end connection.", "OSHA 1926.1413(a) Category II, standing ropes", "standing and running rope inspection"),
    ("F066", "TEC", "number", "A running rope has a Category II deficiency at six randomly broken wires in one rope lay or three broken wires in one strand in one lay.", "OSHA 1926.1413(a) Category II, running ropes", "standing and running rope inspection"),
    ("F067", "TEC", "number", "A loss of more than 5 percent of nominal rope diameter is a Category II wire rope deficiency.", "OSHA 1926.1413(a) Category II, diameter", "standing and running rope inspection"),
    ("F068", "TEC", "condition", "Kinking, crushing, birdcaging, core protrusion and heat or arc damage are Category I deficiencies, and a competent person decides at once whether the rope is a hazard.", "OSHA 1926.1413(a) Category I", "standing and running rope inspection"),
    ("F069", "TEC", "condition", "A broken strand, core failure in rotation resistant rope or electrical contact with a power line is a Category III deficiency; use stops until the rope is replaced or a localized defect is cut off, and rope that touched a power line is replaced.", "OSHA 1926.1413(a) Category III", "standing and running rope inspection"),
    ("F070", "TEC", "condition", "Boom hoist ropes and luffing hoist ropes, especially at reverse bends, are critical review points in the shift inspection of wire rope.", "OSHA 1926.1413(a) critical review items", "standing and running rope inspection"),
    ("F071", "TEC", "rule", "A damaged section of wire rope may be cut off if enough rope remains, but repairing wire rope by splicing is prohibited.", "OSHA 1926.1413(c)", "wire rope use"),
    ("F072", "TEC", "rule", "Wire rope with a fiber core must not be used for boom hoist reeving on a crane.", "OSHA 1926.1414(d)(1)", "wire rope use"),
    ("F073", "TEC", "rule", "Rotation resistant rope is used for boom hoist reeving only where a load hoist serves as the boom hoist for an attachment such as a luffing jib, with drum and sheaves at least 18 times the rope diameter and a design factor of at least 5.", "OSHA 1926.1414(e)(4)", "wire rope use"),
    ("F074", "TEC", "rule", "On a wedge socket, wire rope clips go on the unloaded dead end of the rope only.", "OSHA 1926.1414(f)", "wire rope use"),
    ("F075", "TEC", "sequence", "Wire rope is seized on each side of the place it will be cut before it is cut.", "OSHA 1926.1414(h)", "wire rope use"),
    ("F076", "TEC", "number", "A Category II operational aid, such as a boom angle or radius indicator, must be repaired within 30 days.", "OSHA 1926.1416(e)", "operational aids"),
    ("F077", "TEC", "rule", "A crane with a luffing jib must have a jib angle indicator.", "OSHA 1926.1416(e)(2)", "operational aids"),
    ("F078", "TEC", "condition", "A crane on rubber tires lifts only with the tires at the manufacturer's pressure, and capacities drop at lower pressure.", "TM chart notes, setup 3 and note 6", "operational aids"),
    ("F079", "TEC", "rule", "Boom pendant angle affects capacity: when the gantry is lowered, the pendant angle decreases and the stress increases.", "NEO 12-31 load capacity", "operational aids"),

    # ---- CHT: Manufacturers' Load Charts (about 35%) ----
    ("F090", "CHT", "number", "Under 1910.180, a crawler crane without outriggers has a rated load limit of 75 percent of the tipping load.", "OSHA 1910.180(c)(1)(i)", "capacity basis and chart limits"),
    ("F091", "CHT", "number", "Under 1910.180, a crawler crane working with outriggers extended may be rated up to 85 percent of the tipping load.", "OSHA 1910.180(c)(1)(i)", "capacity basis and chart limits"),
    ("F092", "CHT", "rule", "Rated capacities of mobile cranes rest on both strength and stability, and charts mark the change between them with a shaded area or bold line.", "NEO 12-31 load capacity", "capacity basis and chart limits"),
    ("F093", "CHT", "rule", "Capacities in the structural part of the chart are set by strength, so a structural failure can come before any sign of tipping.", "TM chart notes; NEO 12-31", "capacity basis and chart limits"),
    ("F094", "CHT", "rule", "The crane must not be operated at a radius or boom length for which the chart lists no capacity, because it can tip with nothing on the hook.", "TM chart notes, unlisted positions", "capacity basis and chart limits"),
    ("F095", "CHT", "rule", "Never tip the crane to find out what it can lift; rated loads at rated radius are not exceeded.", "TM chart notes, operation 1", "capacity basis and chart limits"),
    ("F096", "CHT", "rule", "A load chart must be kept in the cab where the operator can read it from the control station.", "OSHA 1926.1417(c); 1910.180(c)(2)", "capacity basis and chart limits"),
    ("F097", "CHT", "rule", "Load ratings are for freely suspended loads, and chart ratings do not allow for wind on the load or boom.", "TM chart notes, operation 4 and 5", "capacity basis and chart limits"),
    ("F098", "CHT", "rule", "To read a chart the operator needs the boom length, the load radius and the boom angle, plus the quadrant and support setup.", "NEO 12-32 load rating chart", "reading the chart"),
    ("F099", "CHT", "rule", "When the actual radius is not listed, the next longer listed radius is used.", "NEO 12-32 load rating chart; TM chart notes", "reading the chart"),
    ("F100", "CHT", "rule", "When the boom angle falls between listed angles, the next lower listed angle is used.", "NEO 12-32 load rating chart", "reading the chart"),
    ("F101", "CHT", "rule", "When the boom length falls between listed lengths, the capacity is taken at the next longer listed length.", "TM chart notes, between listed values", "reading the chart"),
    ("F102", "CHT", "rule", "Capacity falls as the radius grows or the boom gets longer.", "NIOSH 2006-142; NEO 12-31", "reading the chart"),
    ("F103", "CHT", "rule", "When a load lifts off the ground, the boom deflects and the radius increases.", "NEO 12-32 load rating chart", "reading the chart"),
    ("F104", "CHT", "rule", "Capacities change as the crane swings from one quadrant of operation to another.", "NEO 12-32 load rating chart", "reading the chart"),
    ("F105", "CHT", "rule", "The number of parts of line reeved on the main hoist block can limit the crane's capacity.", "NEO 12-31 and 12-32", "parts of line and line pull"),
    ("F106", "CHT", "definition", "Parts of line are the running ropes that support the load block, and line pull is the pulling force a rope gets from its drum.", "DOE Hanford Manual, chapter 22", "parts of line and line pull"),
    ("F107", "CHT", "rule", "The hook load the hoist reeving can carry is the allowed line pull per part times the number of parts of line.", "PNNL definitions; NEO 12-32", "parts of line and line pull"),
    ("F108", "CHT", "rule", "The load includes load-attaching equipment such as the load block, ropes, slings and shackles.", "OSHA 1926.1401 definitions, Load; NIOSH 2006-142", "gross, net and deductions"),
    ("F109", "CHT", "rule", "Chart notes warn that modifying the crane or fitting optional equipment the chart does not list can reduce its capacity.", "TM chart notes, general 1", "gross, net and deductions"),
    ("F110", "CHT", "rule", "Chart ratings assume the originally furnished hook block and attachments, so other gear must be allowed for.", "TM chart notes, operation 3", "gross, net and deductions"),
    ("F111", "CHT", "rule", "Net capacity is the chart's gross capacity minus every deduction the chart notes require, such as the hook block, slings and any jib.", "NIOSH 2006-142; OSHA 1926.1401 Load", "gross, net and deductions"),
    ("F112", "CHT", "rule", "If a load's weight has not been verified, the operator starts hoisting and checks with a load indicator whether it exceeds 75 percent of maximum rated capacity at the longest radius of the lift.", "OSHA 1926.1417(o)(3)", "load weight verification"),
    ("F113", "CHT", "rule", "If the hoisted load reads over that 75 percent mark, the operator stops the lift until the load weight is verified.", "OSHA 1926.1417(o)(3)", "load weight verification"),
    ("F114", "CHT", "number", "Under 1910.180, a load limited by structural strength rather than stability is weighed to within 10 percent before it is lifted.", "OSHA 1910.180(h)(1)(ii)", "load weight verification"),
    ("F115", "CHT", "number", "Under 1910.180, test loads may not exceed 110 percent of the rated load at the selected radius.", "OSHA 1910.180(e)(2)(ii)", "load weight verification"),
    ("F116", "CHT", "rule", "The boom angle indicator should not be trusted for radius on lifts over 75 percent of rated capacity; the radius is measured instead.", "NEO 12-32 load rating chart", "load weight verification"),
]

FACTS = [r[:5] for r in _ROWS]
TOPICS = {r[0]: r[5] for r in _ROWS}
