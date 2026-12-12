# Fact sheet for the flagger bank (MUTCD 11th Edition, Part 6, national rules only).
# Tags: "MUTCD11 6D.05" = FHWA MUTCD 11th Edition (December 2023) Part 6, that section.
# "CA MUTCD 2026 6L.03" = Caltrans California MUTCD 2026, the federal text as adopted, used for
# Chapters 6K, 6L, 6N and 6O that the FHWA stored text does not reach (no California-only
# paragraph is used).

FACTS = [
    # ---- ROL: work zones and the flagger's role ----
    ("F001", "ROL", "definition", "Under the MUTCD, a work zone runs from the first warning sign or vehicle warning light to the END ROAD WORK sign or the last temporary traffic control device.", "MUTCD11 6B.02 work zone"),
    ("F002", "ROL", "sequence", "In the direction of travel, a temporary traffic control zone has four areas in this order: advance warning, transition, activity, and termination.", "MUTCD11 6B.03 to 6B.08 zone areas"),
    ("F003", "ROL", "definition", "The activity area of a work zone holds the work space, the traffic space and the buffer space.", "MUTCD11 6B.06 activity area"),
    ("F004", "ROL", "rule", "No work activity, and no storage of equipment, vehicles or material, may take place in a buffer space.", "MUTCD11 6B.06 buffer space"),
    ("F005", "ROL", "rule", "When a shadow vehicle, arrow board or changeable message sign sits in a closed lane, only the area upstream of it counts as buffer space.", "MUTCD11 6B.06 buffer space"),
    ("F006", "ROL", "definition", "The termination area runs from the downstream end of the work area to the last temporary traffic control device, such as the END ROAD WORK sign.", "MUTCD11 6B.08 termination area"),
    ("F007", "ROL", "definition", "An incident zone ends at the last temporary traffic control device or where road users return to their original lane alignment and are clear of the incident.", "MUTCD11 6B.02 incident zone"),

    ("F028", "ROL", "rule", "If a queue across the tracks cannot be avoided, a flagger or uniformed officer is stationed at the grade crossing, even where automatic warning devices exist.", "CA MUTCD 2026 6N.17 grade crossing"),

    # ---- EQP: equipment and apparel ----
    ("F101", "EQP", "rule", "The STOP/SLOW paddle is the primary and preferred hand-signaling device for a flagger; flags are not.", "MUTCD11 6D.02 paddle"),
    ("F104", "EQP", "number", "The MUTCD 11th Edition sign size table lists the STOP/SLOW paddle at 18 by 18 inches.", "MUTCD11 Table 6G-1"),
    ("F106", "EQP", "condition", "A paddle with STOP on both faces, or SLOW on both faces, may be used to avoid confusing drivers coming from the opposite direction.", "MUTCD11 6D.02 and 6D.05 Option"),
    ("F110", "EQP", "condition", "A flagger should use a flag instead of a paddle only in an emergency situation.", "MUTCD11 6D.03 flags"),
    ("F112", "EQP", "number", "A flagging flag is at least 24 inches square.", "MUTCD11 6D.03 flags"),
    ("F113", "EQP", "number", "A flagging flag is fastened to a staff about 36 inches long.", "MUTCD11 6D.03 flags"),
    ("F116", "EQP", "condition", "In an emergency at night at a flagger station that is not lit, a flashlight with a red glow cone may supplement the paddle or flag.", "MUTCD11 6D.04 flashlight"),
    ("F117", "EQP", "rule", "When a flagger uses a flashlight, the flashlight is held in the left hand and the paddle or flag in the right hand.", "MUTCD11 6D.04 flashlight"),
    ("F118", "EQP", "rule", "All workers in the right-of-way, flaggers included, wear ANSI/ISEA 107-2015 Performance Class 2 or 3 high-visibility apparel, day and night.", "MUTCD11 6C.05 apparel"),
    ("F121", "EQP", "rule", "Flaggers working at night should wear Class 3 high-visibility apparel.", "MUTCD11 6C.05 apparel Guidance"),

    # ---- SIG: signals ----
    ("F201", "SIG", "rule", "To stop traffic with a paddle, the flagger faces the STOP side to traffic and extends the paddle arm horizontally away from the body.", "MUTCD11 6D.05 paddle stop"),
    ("F202", "SIG", "rule", "When stopping traffic with a paddle, the flagger raises the free hand with the palm toward approaching traffic, above shoulder level.", "MUTCD11 6D.05 paddle stop"),
    ("F203", "SIG", "rule", "To let stopped traffic proceed with a paddle, the flagger shows the SLOW side with the arm horizontal and motions traffic forward with the free hand.", "MUTCD11 6D.05 paddle proceed"),
    ("F204", "SIG", "rule", "To alert or slow traffic with a paddle, the flagger shows the SLOW side with the paddle arm extended horizontally.", "MUTCD11 6D.05 paddle slow"),
    ("F205", "SIG", "condition", "To slow traffic further while showing SLOW, the flagger may move the free hand up and down with the palm down.", "MUTCD11 6D.05 paddle slow Option"),
    ("F206", "SIG", "rule", "To stop traffic with a flag, the flagger holds the staff horizontally across the lane so the full area of the flag hangs visible below the staff.", "MUTCD11 6D.05 flag stop"),
    ("F207", "SIG", "rule", "To let traffic proceed when flagging with a flag, the flagger lowers the flag and arm out of the drivers' view and motions traffic on with the free hand.", "MUTCD11 6D.05 flag proceed"),
    ("F209", "SIG", "rule", "To alert or slow traffic with a flag, the flagger slowly sweeps the flag from shoulder level straight down, without raising the arm above horizontal.", "MUTCD11 6D.05 flag slow"),
    ("F210", "SIG", "rule", "To stop traffic with a flashlight, the flagger holds it in the extended left arm, points it at the ground and slowly sweeps it across in front of the body.", "MUTCD11 6D.04 flashlight stop"),
    ("F211", "SIG", "number", "When stopping traffic with a flashlight, the sweep goes no farther than 45 degrees from vertical.", "MUTCD11 6D.04 flashlight stop"),
    ("F212", "SIG", "rule", "To let traffic proceed with a flashlight, the flagger aims it at the vehicle's bumper, slowly moves the beam toward the open lane and holds it there, without waving.", "MUTCD11 6D.04 flashlight proceed"),
    ("F213", "SIG", "rule", "To alert or slow traffic with a flashlight, the flagger points it toward oncoming traffic and moves it quickly in a figure-eight.", "MUTCD11 6D.04 flashlight slow"),
    ("F214", "SIG", "condition", "Hand movements alone may not control one-lane two-way traffic, except by emergency responders at an incident or uniformed law enforcement officers.", "MUTCD11 6D.05 hand signals"),
    ("F219", "SIG", "rule", "A red/yellow lens AFAD releases traffic with a flashing CIRCULAR YELLOW and the gate arm up.", "CA MUTCD 2026 6L.04 red/yellow lens AFAD"),
    ("F220", "SIG", "rule", "Going from flashing yellow to steady red, a red/yellow lens AFAD shows a steady yellow change interval with the gate arm still up.", "CA MUTCD 2026 6L.04 red/yellow lens AFAD"),
    ("F221", "SIG", "rule", "A red/yellow lens AFAD has no change interval when it goes from steady red to flashing yellow.", "CA MUTCD 2026 6L.04 red/yellow lens AFAD"),
    ("F225", "SIG", "rule", "Flaggers at the two ends communicate orally, electronically, or with manual signals that cannot be mistaken for flagging signals.", "MUTCD11 6E.02 flagger method"),


    # ---- STA: stations ----
    ("F301", "STA", "rule", "Before stopping traffic, a flagger stands on the shoulder next to the lane being controlled or in the closed lane.", "MUTCD11 6D.05 flagger position"),
    ("F302", "STA", "rule", "A flagger steps into the open lane only after road users have stopped.", "MUTCD11 6D.05 flagger position"),
    ("F304", "STA", "rule", "A flagger should stand alone, away from other workers, work vehicles and equipment.", "MUTCD11 6D.05 flagger position"),
    ("F305", "STA", "rule", "A flagger should be stationed where they can warn workers of approaching danger, for example with a horn or whistle.", "MUTCD11 6D.05 flagger position"),
    ("F310", "STA", "rule", "Except in emergencies, advance warning signs must come before a flagger station.", "MUTCD11 6D.06 station location"),
    ("F312", "STA", "number", "The MUTCD stopping sight distance at 25 mph is 155 feet.", "MUTCD11 Table 6B-2"),
    ("F313", "STA", "number", "The MUTCD stopping sight distance at 35 mph is 250 feet.", "MUTCD11 Table 6B-2"),
    ("F314", "STA", "number", "The MUTCD stopping sight distance at 45 mph is 360 feet.", "MUTCD11 Table 6B-2"),
    ("F315", "STA", "number", "The MUTCD stopping sight distance at 55 mph is 495 feet.", "MUTCD11 Table 6B-2"),
    ("F316", "STA", "number", "The MUTCD stopping sight distance at 65 mph is 645 feet.", "MUTCD11 Table 6B-2"),
    ("F317", "STA", "number", "The MUTCD stopping sight distance at 30 mph is 200 feet.", "MUTCD11 Table 6B-2"),
    ("F318", "STA", "sign", "A Flagger sign should be placed in advance of any point where a flagger is stationed.", "MUTCD11 6H.15 Flagger sign"),
    ("F319", "STA", "condition", "The Flagger symbol sign may be used together with a BE PREPARED TO STOP sign.", "MUTCD11 6H.15 Flagger sign Option"),
    ("F321", "STA", "rule", "A single flagger should stand on the shoulder opposite the constriction, or where visibility and control of traffic are good.", "MUTCD11 6E.02 single flagger"),

    ("F327", "STA", "number", "The MUTCD stopping sight distance at 40 mph is 305 feet.", "MUTCD11 Table 6B-2"),

    # ---- ONE: one-lane two-way control and AFADs ----
    ("F403", "ONE", "role", "With a flagger at each end of a one-lane section, one of them is designated as the coordinator.", "MUTCD11 6E.02 flagger method"),
    ("F404", "ONE", "condition", "A single flagger may control both directions only when they can see the whole one-lane zone and both approaches.", "MUTCD11 6E.02 single flagger"),
    ("F405", "ONE", "rule", "In the flag transfer method, the driver of the last vehicle in the line gets a red flag or other token to hand to the flagger at the other end.", "MUTCD11 6E.03 flag transfer"),
    ("F406", "ONE", "number", "The flag transfer method should be used only where one-way traffic is confined to a short length, usually no more than 1 mile.", "MUTCD11 6E.03 flag transfer"),
    ("F415", "ONE", "rule", "Only a trained flagger may operate an AFAD, and an AFAD in use is never left unattended.", "CA MUTCD 2026 6L.02 AFADs"),
    ("F416", "ONE", "definition", "AFAD Method 1 has an AFAD at each end; Method 2 has an AFAD at one end and a flagger at the other.", "CA MUTCD 2026 6L.02 AFADs"),
    ("F417", "ONE", "condition", "One flagger may run both ends of an AFAD operation only with an unobstructed view of the AFADs and of approaching traffic in both directions; otherwise two flaggers are used.", "CA MUTCD 2026 6L.02 AFADs"),

    # ---- DEV: signs and devices ----
    ("F505", "DEV", "rule", "Radio energy from a two-way radio or cell phone can fire electric blasting caps.", "MUTCD11 6H.25 blasting zone Support"),
    ("F514", "DEV", "rule", "Ballast must never be placed on top of a drum.", "CA MUTCD 2026 6K.06 drums"),
    ("F516", "DEV", "rule", "Barricade stripes slope downward toward the side on which traffic is to pass.", "CA MUTCD 2026 6K.07 barricades"),
]

def _t(name, ids):
    for f in ids.split():
        TOPICS["F" + f] = name


TOPICS = {}
_t("zone areas and spaces", "001 002 003 004 005 006 007")
# topic "advance warning area": all facts cut by the fact gate (round 1)
# topic "work duration": all facts cut by the fact gate (round 1)
_t("incidents and grade crossings", "028")
_t("STOP/SLOW paddle", "101 104 106")
_t("flags and flashlight equipment", "110 112 113 116 117")
_t("high-visibility apparel", "118 121")
_t("paddle and hand signals", "201 202 203 204 205 214 225")
_t("flag signals", "206 207 209")
_t("flashlight signals at night", "210 211 212 213")
_t("AFAD displays", "219 220 221")
_t("where to stand", "301 302 304 305 321")
_t("station location and stopping distance", "312 313 314 315 316 317 327")
_t("advance signs and night stations", "310 318 319")
_t("flagger method and one-lane control", "403 404")
_t("flag transfer and pilot car", "405 406")
_t("AFAD operation", "415 416 417")
_t("signs and blasting zones", "505")
_t("cones, drums and barricades", "514 516")
# topic "tapers": all facts cut by the fact gate (round 1)
# topic "lights and arrow boards": all facts cut by the fact gate (round 1)
