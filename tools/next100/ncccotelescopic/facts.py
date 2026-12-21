"""Fact sheet for the CCO (NCCCO) Mobile Crane Operator telescopic boom specialty written exams,
Telescopic Boom Swing Cab (TLL) and Telescopic Boom Fixed Cab (TSS), which share one outline.

Every fact was read on 2026-12-12 in a source listed in sources.md: OSHA 29 CFR 1926 Subpart CC
and 1910.180 on osha.gov, NIOSH Alert 2006-142, the US Navy Equipment Operator Basic training
manual (NAVEDTRA 14081, chapter 12), the US Army crane manual TM 5-3810-306-10 (appendix F load
chart notes for a rough terrain crane) and the DOE Hanford Hoisting and Rigging Manual, definitions p. 26, with
CCO's Mobile Crane Operator candidate handbook for the outline.

Manufacturer load charts differ. Chart facts here are the general rules the sources give; a
question that needs a specific chart note states that note in its stem. Facts from the Army
manual describe that crane's chart notes and are asked as chart notes.

Each row: id, segment, type, the fact, source tag, topic (topics.json).
Tags: NEO = Navy Equipment Operator Basic, NAVEDTRA 14081, ch 12; TM = Army TM 5-3810-306-10,
appendix F load chart notes; NIOSH = NIOSH Alert 2006-142; PNNL = PNNL Hoisting and Rigging
Manual definitions.
"""

_ROWS = [
    # ---- SIT: Site (about 23%) ----
    ("F001", "SIT", "rule", "Ground under a crane must be firm, drained and graded so that, with supporting materials such as mats or blocking, the manufacturer's support and levelness requirements are met. Ground conditions include slope, compaction and firmness.", "OSHA 1926.1402(a)(1) and (b)", "ground and blocking"),
    ("F002", "SIT", "role", "The controlling entity must tell the crane user and operator about known hazards beneath the setup area, such as voids, tanks and utilities.", "OSHA 1926.1402(c)(2)", "ground and blocking"),
    ("F003", "SIT", "rule", "Cribbing goes under the outrigger pads when poor ground cannot carry the total weight of the crane and load.", "NEO 12-31 load capacity", "ground and blocking"),
    ("F004", "SIT", "rule", "Outrigger blocking goes only under the outrigger float or pad, or under the outer bearing surface of a beam built without a jack.", "OSHA 1926.1404(q)(5)(ii)", "ground and blocking"),
    ("F005", "SIT", "rule", "Capacity drops when the crane is out of level, even by a few degrees.", "NEO 12-31 load capacity", "ground and blocking"),
    ("F006", "SIT", "rule", "When outriggers are used, they are fully extended or, if the manufacturer permits, deployed as the load chart specifies.", "OSHA 1926.1404(q)(1)", "outrigger setup"),
    ("F007", "SIT", "rule", "Outriggers are set so the crane's weight comes off the wheels.", "OSHA 1926.1404(q)(2)", "outrigger setup"),
    ("F008", "SIT", "rule", "When outrigger floats are used, they must be attached to the outriggers.", "OSHA 1926.1404(q)(3)", "outrigger setup"),
    ("F009", "SIT", "rule", "Each outrigger must be visible to the operator or a signal person while it is being extended and set.", "OSHA 1926.1404(q)(4)", "outrigger setup"),
    ("F010", "SIT", "definition", "On a load chart, outriggers set means fully extended with the crane's weight off its suspension or its tires off the ground.", "NEO 12-32 load rating chart", "outrigger setup"),
    ("F011", "SIT", "rule", "Outriggers must be fully extended unless the manufacturer permits another charted position. On-rubber ratings apply to a crane set up for a permitted lift on tires.", "OSHA 1926.1404(q)(1) and NEO 12-32", "outrigger setup"),
    ("F012", "SIT", "rule", "Cranes made after November 8, 2011 with outriggers need an outrigger position sensor; while it is out of order, the operator verifies outrigger positions per manufacturer procedures before operations requiring outrigger deployment.", "OSHA 1926.1416(e)(5)(i)", "outrigger setup"),
    ("F013", "SIT", "rule", "Hydraulic outrigger and stabilizer jacks must have an integral holding device or check valve.", "OSHA 1926.1415(a)(5)", "outrigger setup"),
    ("F014", "SIT", "role", "Assembly and disassembly, including fitting boom extensions and jibs, is directed by an A/D director who is both competent and qualified, or who is competent and assisted by one or more qualified persons.", "OSHA 1926.1404(a)", "extensions and jibs"),
    ("F015", "SIT", "sequence", "Before a crew member goes to a spot out of the operator's view where crane movement could hurt them, the operator is told, and the operator waits to hear the worker is safe.", "OSHA 1926.1404(e)", "extensions and jibs"),
    ("F016", "SIT", "rule", "When pins are being removed, workers must not be under the boom, jib or other components unless site limits force it and the A/D director sets risk-reducing procedures.", "OSHA 1926.1404(f)", "extensions and jibs"),
    ("F017", "SIT", "rule", "The weight of each component being assembled, such as a jib or boom extension, must be readily available.", "OSHA 1926.1404(k)", "extensions and jibs"),
    ("F018", "SIT", "rule", "The RT875CC on-rubber chart uses 75 psi cold inflation for the specified tires.", "TM chart notes, on rubber 2", "on rubber setup"),
    ("F019", "SIT", "condition", "Chart notes for a rough terrain crane require the rear axle lockout to be working before lifting on rubber.", "TM chart notes, note 5", "on rubber setup"),
    ("F020", "SIT", "condition", "Chart notes say on-rubber capacities must be reduced for lower tire pressure and that damaged tires are hazardous.", "TM chart notes, note 6", "on rubber setup"),

    # ---- OPS: Operations (about 23%) ----
    ("F030", "OPS", "rule", "Under 1910.180, outriggers are used when the load at that radius exceeds the crane's rating without outriggers.", "OSHA 1910.180(h)(3)(ix)", "on rubber, pick and carry and travel"),
    ("F031", "OPS", "rule", "On wheel-mounted equipment, no load is lifted over the front area unless the manufacturer permits it.", "OSHA 1926.1417(r)", "on rubber, pick and carry and travel"),
    ("F032", "OPS", "condition", "Chart notes for pick and carry require the boom centered over the front, the mechanical swing lock engaged and the load kept from swinging.", "TM chart notes, note 7", "on rubber, pick and carry and travel"),
    ("F033", "OPS", "condition", "Chart notes call for creep speed when picking and carrying loads near the maximum structural ratings.", "TM chart notes, notes 7 and 8", "on rubber, pick and carry and travel"),
    ("F034", "OPS", "role", "When a crane travels with a load, a competent person supervises and decides on load position, boom location, ground support, route, obstructions and speed.", "OSHA 1926.1417(u)", "on rubber, pick and carry and travel"),
    ("F035", "OPS", "rule", "Swing speed must be kept low enough that the load does not swing out beyond the radius where it can be controlled, and a tag line is used where rotation would be hazardous.", "OSHA 1926.1417(v) and (w)", "on rubber, pick and carry and travel"),
    ("F036", "OPS", "condition", "A telescopic boom crane made after February 28, 1992 must have an anti-two-block device that automatically prevents damage.", "OSHA 1926.1416(d)(3)(i)", "two-blocking and the boom length indicator"),
    ("F037", "OPS", "rule", "While a telescopic crane's anti-two-block device awaits repair, the hoist cable is marked for the operator and a spotter is used when the boom is extended.", "OSHA 1926.1416(d)(3)(i)", "two-blocking and the boom length indicator"),
    ("F038", "OPS", "number", "A Category I operational aid that stops working, such as an anti-two-block device, must be repaired within 7 calendar days.", "OSHA 1926.1416(d)", "two-blocking and the boom length indicator"),
    ("F039", "OPS", "rule", "A telescopic boom must have a boom length indicator unless the rated capacity does not depend on boom length.", "OSHA 1926.1416(e)(3)", "two-blocking and the boom length indicator"),
    ("F040", "OPS", "rule", "While a boom length indicator is out of order, length can be found by marking the boom, calculating from boom angle and radius, or measuring.", "OSHA 1926.1416(e)(3)", "two-blocking and the boom length indicator"),
    ("F041", "OPS", "rule", "If an operational aid stops working during a lift, the operator safely stops until the temporary measures are in place or the aid works again.", "OSHA 1926.1416(c)", "two-blocking and the boom length indicator"),
    ("F042", "OPS", "rule", "If a required safety device stops working, the crane is taken out of service until it works again, and no alternative measure is allowed.", "OSHA 1926.1415(b)", "operating rules"),
    ("F043", "OPS", "rule", "Safety devices and operational aids do not replace the operator's own judgment.", "OSHA 1926.1417(k)", "operating rules"),
    ("F044", "OPS", "sequence", "Before starting the engine, the operator checks that all controls are in their proper starting position and that everyone is clear.", "OSHA 1926.1417(g)", "operating rules"),
    ("F045", "OPS", "rule", "If slack rope means the rope may have come off, the operator makes sure it is seated on the drum and in the sheaves before lifting.", "OSHA 1926.1417(m)", "operating rules"),
    ("F046", "OPS", "number", "Each time a load of 90 percent or more of maximum line pull is handled, the brakes are tested by lifting the load a few inches and applying them.", "OSHA 1926.1417(s)", "operating rules"),
    ("F047", "OPS", "rule", "The operator may not leave the controls with a load suspended unless every listed condition is met, including staying next to the crane and barricading the fall zone.", "OSHA 1926.1417(e)", "operating rules"),
    ("F048", "OPS", "rule", "Anyone who sees a safety problem gives the stop or emergency stop signal, and the operator obeys it whoever gives it.", "OSHA 1926.1417(y)", "operating rules"),
    ("F049", "OPS", "role", "When a local storm warning is issued, a competent person decides whether to carry out the manufacturer's steps for securing the crane.", "OSHA 1926.1417(h)", "shutdown and weather"),
    ("F050", "OPS", "role", "A competent person adjusts the crane or the operation for the effect of wind, ice and snow on stability and rated capacity.", "OSHA 1926.1417(n)", "shutdown and weather"),
    ("F051", "OPS", "rule", "For a do-not-operate sign on the equipment or starting control, OSHA requires authorized removal or operator verification that nobody is servicing, working on or in danger on the machine and that repairs are complete and it works properly.", "OSHA 1926.1417(f)", "shutdown and weather"),
    ("F052", "OPS", "rule", "Under 1910.180, if a load must stay suspended for a long time, the operator uses the positive control at the operating station to prevent the drum from turning in the lowering direction.", "OSHA 1910.180(h)(4)(iii)", "shutdown and weather"),

    # ---- TEC: Technical Knowledge (about 19%) ----
    ("F060", "TEC", "definition", "Two-blocking is the lower load block or hook assembly coming into contact with the upper block or boom point sheave assembly.", "OSHA 1926.1401 definitions, Two-blocking", "terms and functions"),
    ("F061", "TEC", "definition", "A load moment or rated capacity indicator tells the operator how close the crane is to capacity, while a rated capacity limiter automatically prevents overloading.", "OSHA 1926.1401 definitions", "terms and functions"),
    ("F062", "TEC", "number", "Cranes rated over 6,000 lb and made after March 29, 2003 need a load weighing device, load moment indicator or rated capacity limiter.", "OSHA 1926.1416(e)(4)", "terms and functions"),
    ("F063", "TEC", "rule", "If electronic-only rated capacities stop working, the operator stops the lift or shuts down safely.", "OSHA 1926.1417(c)(2)", "terms and functions"),
    ("F064", "TEC", "number", "A Category II operational aid, such as a boom angle or radius indicator, must be repaired within 30 days.", "OSHA 1926.1416(e)", "terms and functions"),
    ("F065", "TEC", "rule", "Cranes made after November 8, 2011 need a hoist drum rotation indicator when the drum cannot be seen from the operator's station.", "OSHA 1926.1416(e)(5)(ii)", "terms and functions"),
    ("F066", "TEC", "number", "A running rope has a Category II deficiency at six randomly broken wires in one rope lay or three broken wires in one strand in one lay.", "OSHA 1926.1413(a) Category II, running ropes", "wire rope inspection"),
    ("F067", "TEC", "number", "A loss of more than 5 percent of nominal rope diameter is a Category II wire rope deficiency.", "OSHA 1926.1413(a) Category II, diameter", "wire rope inspection"),
    ("F068", "TEC", "condition", "Kinking, crushing, birdcaging, core protrusion and heat or arc damage are Category I deficiencies, and a competent person decides at once whether the rope is a hazard.", "OSHA 1926.1413(a) Category I", "wire rope inspection"),
    ("F069", "TEC", "condition", "A broken strand, core failure in rotation resistant rope or electrical contact with a power line is a Category III deficiency; use stops until the rope is replaced or a localized defect is cut off, and rope that touched a power line is replaced.", "OSHA 1926.1413(a) Category III", "wire rope inspection"),
    ("F070", "TEC", "condition", "Rope at drum flange points, crossover points and repetitive pickup points, and rope at or near terminal ends, are critical review points in the shift inspection.", "OSHA 1926.1413(a) critical review items", "wire rope inspection"),
    ("F071", "TEC", "number", "A standing rope is a Category II deficiency when it has more than two broken wires in one lay beyond the end connections, or more than one at an end connection.", "OSHA 1926.1413(a) Category II, standing ropes", "wire rope inspection"),
    ("F072", "TEC", "rule", "A damaged section of wire rope may be cut off if enough rope remains, but repairing wire rope by splicing is prohibited.", "OSHA 1926.1413(c)", "wire rope use"),
    ("F073", "TEC", "number", "Rotation resistant rope of types II and III needs an operating design factor of at least 5 for duty cycle or repetitive lifts, with 3.5 the floor for other lifts under listed conditions.", "OSHA 1926.1414(e)(2) and (e)(3)", "wire rope use"),
    ("F074", "TEC", "rule", "On a wedge socket, wire rope clips go on the unloaded dead end of the rope only.", "OSHA 1926.1414(f)", "wire rope use"),
    ("F075", "TEC", "sequence", "Wire rope is seized on each side of the place it will be cut before it is cut.", "OSHA 1926.1414(h)", "wire rope use"),

    # ---- CHT: Manufacturers' Load Charts (about 35%) ----
    ("F090", "CHT", "number", "Under 1910.180, a truck or wheel-mounted crane's rated loads may not exceed 85 percent of the tipping load, with or without outriggers.", "OSHA 1910.180(c)(1)(i)", "capacity basis and chart limits"),
    ("F091", "CHT", "rule", "Rated capacities of mobile cranes rest on both strength and stability, and charts mark the change between them with a shaded area or bold line.", "NEO 12-31 load capacity", "capacity basis and chart limits"),
    ("F092", "CHT", "rule", "On the TM chart, capacities above the bold line are based on structural strength, so overloading there risks structural failure rather than tipping.", "TM chart notes; NEO 12-31", "capacity basis and chart limits"),
    ("F093", "CHT", "rule", "The crane must not be operated at a radius or boom length for which the chart lists no capacity, because it can tip with nothing on the hook.", "TM chart notes, unlisted positions", "capacity basis and chart limits"),
    ("F094", "CHT", "rule", "Load ratings are for freely suspended loads and do not allow for wind on the load or boom.", "TM chart notes, operation 4 and 5", "capacity basis and chart limits"),
    ("F095", "CHT", "rule", "Rated capacities are the maximum working loads the manufacturer allows for each set of conditions, such as boom length, radius and outrigger setup.", "OSHA 1926.1401 definitions, Rated capacity", "capacity basis and chart limits"),
    ("F096", "CHT", "rule", "The equipment must not be operated beyond its rated capacity, and no one may require the operator to do so.", "OSHA 1926.1417(o)(1) and (2)", "capacity basis and chart limits"),
    ("F097", "CHT", "rule", "A chart lists separate capacities with outriggers set and without outriggers.", "NEO 12-32 load rating chart", "on rubber and outrigger charts"),
    ("F098", "CHT", "rule", "Chart notes for a rough terrain crane give on-rubber pick and carry ratings up to 2.5 mph separately from stationary ratings.", "TM chart page, on-rubber columns", "on rubber and outrigger charts"),
    ("F099", "CHT", "rule", "Capacities change as the crane swings from one quadrant of operation to another.", "NEO 12-32 load rating chart", "on rubber and outrigger charts"),
    ("F100", "CHT", "rule", "When the actual radius is not listed, the next longer listed radius is used.", "NEO 12-32 load rating chart; TM chart notes", "reading the chart"),
    ("F101", "CHT", "rule", "When the boom angle falls between listed angles, the next lower listed angle is used.", "NEO 12-32 load rating chart", "reading the chart"),
    ("F102", "CHT", "rule", "When the boom length falls between listed lengths, the capacity is taken at the next longer listed length.", "TM chart notes, between listed values", "reading the chart"),
    ("F103", "CHT", "rule", "Capacity falls as the boom is lowered or extended.", "NIOSH 2006-142", "reading the chart"),
    ("F104", "CHT", "rule", "When a load lifts off the ground, the boom deflects and the radius increases. The example notes call for a greater boom angle before loading than under load.", "NEO 12-32 load rating chart and TM F-3 operation 13", "reading the chart"),
    ("F105", "CHT", "rule", "The boom angle indicator should not be trusted for radius on lifts over 75 percent of rated capacity; the radius is measured instead.", "NEO 12-32 load rating chart", "reading the chart"),
    ("F106", "CHT", "rule", "The number of parts of line reeved on the main hoist block can limit the crane's capacity.", "NEO 12-31 and 12-32", "parts of line"),
    ("F107", "CHT", "rule", "The hook load the hoist reeving can carry is the allowed line pull per part times the number of parts of line.", "PNNL definitions; NEO 12-32", "parts of line"),
    ("F108", "CHT", "definition", "Parts of line are the running ropes supporting the load block.", "DOE Hanford Hoisting and Rigging Manual, definitions p. 26", "parts of line"),
    ("F109", "CHT", "rule", "The load includes load-attaching equipment such as the load block, ropes, slings and shackles.", "OSHA 1926.1401 definitions, Load; NIOSH 2006-142", "gross, net and deductions"),
    ("F110", "CHT", "rule", "Net capacity is the chart's gross capacity minus every deduction the chart notes require, such as the hook block, slings and a stowed or erected jib.", "NIOSH 2006-142; OSHA 1926.1401 Load", "gross, net and deductions"),
    ("F111", "CHT", "rule", "Chart ratings assume the originally furnished hook block and attachments, so other gear must be allowed for. The manual also names the original auxiliary boom nose and overhaul ball.", "TM chart notes, operation 3", "gross, net and deductions"),
    ("F112", "CHT", "rule", "If a load's weight has not been verified, the operator starts hoisting and stops if a load indicator shows more than 75 percent of maximum rated capacity at the longest radius of the lift, until the weight is verified.", "OSHA 1926.1417(o)(3)", "load weight verification"),
    ("F113", "CHT", "role", "A load's weight is taken from a source the industry recognizes, such as the load's manufacturer, or from a recognized calculation.", "OSHA 1926.1417(o)(3)(i)", "load weight verification"),
    ("F114", "CHT", "number", "Under 1910.180, a load limited by structural strength rather than stability is weighed to within 10 percent before it is lifted.", "OSHA 1910.180(h)(1)(ii)", "load weight verification"),
]

FACTS = [r[:5] for r in _ROWS]
TOPICS = {r[0]: r[5] for r in _ROWS}
