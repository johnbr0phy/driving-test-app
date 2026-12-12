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
    ("F008", "ROL", "rule", "MUTCD principle: drivers reduce their speed only if they clearly see a need to do so.", "MUTCD11 6A.02 fundamental principles B1"),
    ("F009", "ROL", "number", "On an urban street, the MUTCD places the first advance warning sign a distance in feet of 4 to 8 times the speed limit in mph.", "MUTCD11 6B.04 advance warning area"),
    ("F010", "ROL", "number", "On a rural road, the MUTCD places the first advance warning sign a distance in feet of 8 to 12 times the speed limit in mph.", "MUTCD11 6B.04 advance warning area"),
    ("F011", "ROL", "number", "On freeways and expressways, the MUTCD advance warning area extends 1/2 mile or more.", "MUTCD11 6B.04 advance warning area"),
    ("F012", "ROL", "number", "On a low-speed residential street, a single advance warning sign may be as close as 100 feet to the work.", "MUTCD11 6B.04 advance warning area"),

    ("F013", "ROL", "number", "Under the MUTCD, long-term stationary work stays at one location for more than 3 days.", "CA MUTCD 2026 6N.01 work duration"),
    ("F014", "ROL", "condition", "Under the MUTCD, intermediate-term stationary work lasts from more than one daylight period up to 3 days, or is night work lasting more than 1 hour.", "CA MUTCD 2026 6N.01 work duration"),
    ("F015", "ROL", "condition", "Under the MUTCD, short-term stationary work is daytime work at one location for more than 1 hour within a single daylight period.", "CA MUTCD 2026 6N.01 work duration"),
    ("F016", "ROL", "number", "Under the MUTCD, short-duration work occupies one location for up to 1 hour.", "CA MUTCD 2026 6N.01 work duration"),
    ("F017", "ROL", "rule", "Long-term and intermediate-term stationary work must use retroreflective or illuminated devices.", "CA MUTCD 2026 6N.01 work duration"),
    ("F018", "ROL", "condition", "Flaggers may be used for mobile operations that make frequent short stops.", "CA MUTCD 2026 6N.01 Option"),
    ("F019", "ROL", "rule", "On mobile operations, vehicle hazard warning lights may supplement the required lights or signs on the equipment but may not replace them.", "CA MUTCD 2026 6N.01 Standard"),
    ("F020", "ROL", "number", "Under the MUTCD, a major traffic incident is expected to last more than 2 hours.", "CA MUTCD 2026 6O.01 incident classes"),
    ("F021", "ROL", "number", "Under the MUTCD, an intermediate traffic incident affects lanes for 30 minutes to 2 hours.", "CA MUTCD 2026 6O.01 incident classes"),
    ("F022", "ROL", "number", "Under the MUTCD, a minor traffic incident closes lanes for less than 30 minutes.", "CA MUTCD 2026 6O.01 incident classes"),
    ("F023", "ROL", "rule", "If an incident is expected to last more than 24 hours, the procedures and devices of the rest of Part 6 should be used.", "CA MUTCD 2026 6O.02 Guidance"),
    ("F024", "ROL", "rule", "At an incident, light sticks or flares should be replaced with channelizing devices as soon as practical.", "CA MUTCD 2026 6O.01 Guidance"),
    ("F025", "ROL", "rule", "At a night incident, floodlights and vehicle headlights not needed for lighting the scene should be turned off to avoid glare.", "CA MUTCD 2026 6O.05 Guidance"),
    ("F026", "ROL", "rule", "Once good traffic control is in place at an incident, emergency-vehicle warning lights can be reduced, especially forward-facing lights on divided highways.", "CA MUTCD 2026 6O.05"),
    ("F027", "ROL", "rule", "Flagging near a highway-rail grade crossing must not cause vehicles to queue across the tracks.", "CA MUTCD 2026 6N.17 grade crossing"),
    ("F028", "ROL", "rule", "If a queue across the tracks cannot be avoided, a flagger or uniformed officer is stationed at the grade crossing, even where automatic warning devices exist.", "CA MUTCD 2026 6N.17 grade crossing"),

    # ---- EQP: equipment and apparel ----
    ("F101", "EQP", "rule", "The STOP/SLOW paddle is the primary and preferred hand-signaling device for a flagger; flags are not.", "MUTCD11 6D.02 paddle"),
    ("F102", "EQP", "sign", "The STOP/SLOW paddle has an octagonal shape on a rigid handle.", "MUTCD11 6D.02 paddle"),
    ("F103", "EQP", "rule", "A STOP/SLOW paddle used at night must be retroreflectorized.", "MUTCD11 6D.02 paddle"),
    ("F104", "EQP", "number", "The MUTCD 11th Edition sign size table lists the STOP/SLOW paddle at 18 by 18 inches.", "MUTCD11 Table 6G-1"),
    ("F105", "EQP", "rule", "The paddle works best on a rigid staff tall enough to show the message high enough while the staff's end rests on the ground.", "MUTCD11 6D.02 paddle Support"),
    ("F106", "EQP", "condition", "A paddle with STOP on both faces, or SLOW on both faces, may be used to avoid confusing drivers coming from the opposite direction.", "MUTCD11 6D.02 and 6D.05 Option"),
    ("F107", "EQP", "rule", "Flashing lights on the STOP face of a paddle must be all white or all red.", "MUTCD11 6D.02 paddle lights"),
    ("F108", "EQP", "rule", "Flashing lights on the SLOW face of a paddle must be all white or all yellow.", "MUTCD11 6D.02 paddle lights"),
    ("F109", "EQP", "number", "Flashing lights on a STOP/SLOW paddle flash 50 to 60 times per minute.", "MUTCD11 6D.02 paddle lights"),
    ("F110", "EQP", "condition", "A flagger should use a flag instead of a paddle only in an emergency situation.", "MUTCD11 6D.03 flags"),
    ("F111", "EQP", "sign", "A flagging flag is red or fluorescent orange-red.", "MUTCD11 6D.03 flags"),
    ("F112", "EQP", "number", "A flagging flag is at least 24 inches square.", "MUTCD11 6D.03 flags"),
    ("F113", "EQP", "number", "A flagging flag is fastened to a staff about 36 inches long.", "MUTCD11 6D.03 flags"),
    ("F114", "EQP", "rule", "The free edge of a flagging flag should be weighted so the flag hangs vertically.", "MUTCD11 6D.03 flags"),
    ("F115", "EQP", "rule", "A flag used at night must be retroreflectorized.", "MUTCD11 6D.03 flags"),
    ("F116", "EQP", "condition", "In an emergency at night at a flagger station that is not lit, a flashlight with a red glow cone may supplement the paddle or flag.", "MUTCD11 6D.04 flashlight"),
    ("F117", "EQP", "rule", "When a flagger uses a flashlight, the flashlight is held in the left hand and the paddle or flag in the right hand.", "MUTCD11 6D.04 flashlight"),
    ("F118", "EQP", "rule", "All workers in the right-of-way, flaggers included, wear ANSI/ISEA 107-2015 Performance Class 2 or 3 high-visibility apparel, day and night.", "MUTCD11 6C.05 apparel"),
    ("F119", "EQP", "role", "The employer's designated person responsible for worker safety chooses whether Class 2 or Class 3 apparel is worn.", "MUTCD11 6C.05 apparel"),
    ("F120", "EQP", "sign", "The background material of high-visibility apparel is fluorescent orange-red, fluorescent yellow-green, or a combination of the two.", "MUTCD11 6C.05 apparel"),
    ("F121", "EQP", "rule", "Flaggers working at night should wear Class 3 high-visibility apparel.", "MUTCD11 6C.05 apparel Guidance"),
    ("F122", "EQP", "condition", "Law enforcement officers and emergency responders may wear public safety vests (ANSI/ISEA 207) instead of ANSI 107 apparel.", "MUTCD11 6C.05 apparel Option"),
    ("F123", "EQP", "condition", "Firefighters exposed to flame, heat or hazardous materials may wear retroreflective turnout gear instead of high-visibility apparel.", "MUTCD11 6C.05 apparel Option"),
    ("F125", "EQP", "rule", "When a paddle face has more than eight small flashing lights around its edge, they must outline the shape of that face: an octagon for STOP, a diamond for SLOW.", "MUTCD11 6D.02 paddle lights"),

    # ---- SIG: signals ----
    ("F201", "SIG", "rule", "To stop traffic with a paddle, the flagger faces the STOP side to traffic and extends the paddle arm horizontally away from the body.", "MUTCD11 6D.05 paddle stop"),
    ("F202", "SIG", "rule", "When stopping traffic with a paddle, the flagger raises the free hand with the palm toward approaching traffic, above shoulder level.", "MUTCD11 6D.05 paddle stop"),
    ("F203", "SIG", "rule", "To let stopped traffic proceed with a paddle, the flagger shows the SLOW side with the arm horizontal and motions traffic forward with the free hand.", "MUTCD11 6D.05 paddle proceed"),
    ("F204", "SIG", "rule", "To alert or slow traffic with a paddle, the flagger shows the SLOW side with the paddle arm extended horizontally.", "MUTCD11 6D.05 paddle slow"),
    ("F205", "SIG", "condition", "To slow traffic further while showing SLOW, the flagger may move the free hand up and down with the palm down.", "MUTCD11 6D.05 paddle slow Option"),
    ("F206", "SIG", "rule", "To stop traffic with a flag, the flagger holds the staff horizontally across the lane so the full area of the flag hangs visible below the staff.", "MUTCD11 6D.05 flag stop"),
    ("F207", "SIG", "rule", "To let traffic proceed when flagging with a flag, the flagger lowers the flag and arm out of the drivers' view and motions traffic on with the free hand.", "MUTCD11 6D.05 flag proceed"),
    ("F208", "SIG", "rule", "A flag is never used to signal road users to proceed.", "MUTCD11 6D.05 flag proceed"),
    ("F209", "SIG", "rule", "To alert or slow traffic with a flag, the flagger slowly sweeps the flag from shoulder level straight down, without raising the arm above horizontal.", "MUTCD11 6D.05 flag slow"),
    ("F210", "SIG", "rule", "To stop traffic with a flashlight, the flagger holds it in the extended left arm, points it at the ground and slowly sweeps it across in front of the body.", "MUTCD11 6D.04 flashlight stop"),
    ("F211", "SIG", "number", "When stopping traffic with a flashlight, the sweep goes no farther than 45 degrees from vertical.", "MUTCD11 6D.04 flashlight stop"),
    ("F212", "SIG", "rule", "To let traffic proceed with a flashlight, the flagger aims it at the vehicle's bumper, slowly moves the beam toward the open lane and holds it there, without waving.", "MUTCD11 6D.04 flashlight proceed"),
    ("F213", "SIG", "rule", "To alert or slow traffic with a flashlight, the flagger points it toward oncoming traffic and moves it quickly in a figure-eight.", "MUTCD11 6D.04 flashlight slow"),
    ("F214", "SIG", "condition", "Hand movements alone may not control one-lane two-way traffic, except by emergency responders at an incident or uniformed law enforcement officers.", "MUTCD11 6D.05 hand signals"),
    ("F215", "SIG", "rule", "To stop traffic with a STOP/SLOW AFAD, the STOP face is shown with its flashing lights or Stop Beacon operating.", "CA MUTCD 2026 6L.03 STOP/SLOW AFAD"),
    ("F216", "SIG", "rule", "On a STOP/SLOW AFAD, the gate arm lowers across the lane while STOP shows and rises while SLOW shows.", "CA MUTCD 2026 6L.03 STOP/SLOW AFAD"),
    ("F217", "SIG", "sign", "A STOP/SLOW AFAD must display a WAIT ON STOP sign to approaching traffic; a GO ON SLOW sign is optional.", "CA MUTCD 2026 6L.03 STOP/SLOW AFAD"),
    ("F218", "SIG", "rule", "A red/yellow lens AFAD stops traffic with a steady CIRCULAR RED and the gate arm down.", "CA MUTCD 2026 6L.04 red/yellow lens AFAD"),
    ("F219", "SIG", "rule", "A red/yellow lens AFAD releases traffic with a flashing CIRCULAR YELLOW and the gate arm up.", "CA MUTCD 2026 6L.04 red/yellow lens AFAD"),
    ("F220", "SIG", "rule", "Going from flashing yellow to steady red, a red/yellow lens AFAD shows a steady yellow change interval with the gate arm still up.", "CA MUTCD 2026 6L.04 red/yellow lens AFAD"),
    ("F221", "SIG", "rule", "A red/yellow lens AFAD has no change interval when it goes from steady red to flashing yellow.", "CA MUTCD 2026 6L.04 red/yellow lens AFAD"),
    ("F222", "SIG", "number", "MUTCD guidance: the steady yellow change interval of a red/yellow lens AFAD lasts at least 5 seconds.", "CA MUTCD 2026 6L.04 red/yellow lens AFAD Guidance"),
    ("F223", "SIG", "sign", "On a red/yellow lens AFAD, the red lens is on top and the yellow lens below it.", "CA MUTCD 2026 6L.04 red/yellow lens AFAD"),
    ("F224", "SIG", "sign", "A red/yellow lens AFAD has a STOP HERE ON RED sign on the right side of the approach at the stopping point.", "CA MUTCD 2026 6L.04 red/yellow lens AFAD"),
    ("F225", "SIG", "rule", "Flaggers at the two ends communicate orally, electronically, or with manual signals that cannot be mistaken for flagging signals.", "MUTCD11 6E.02 flagger method"),

    ("F226", "SIG", "condition", "On a STOP/SLOW AFAD, Type B warning lights or strobes may replace the Warning Beacon; they flash all the time SLOW shows and stay off while STOP shows.", "CA MUTCD 2026 6L.03 Option and Standard"),
    ("F227", "SIG", "rule", "On a STOP/SLOW AFAD fitted with beacons, the Stop Beacon is lit only while STOP shows and the Warning Beacon only while SLOW shows.", "CA MUTCD 2026 6L.03 STOP/SLOW AFAD"),

    # ---- STA: stations ----
    ("F301", "STA", "rule", "Before stopping traffic, a flagger stands on the shoulder next to the lane being controlled or in the closed lane.", "MUTCD11 6D.05 flagger position"),
    ("F302", "STA", "rule", "A flagger steps into the open lane only after road users have stopped.", "MUTCD11 6D.05 flagger position"),
    ("F303", "STA", "rule", "A flagger should be clearly visible to the first approaching road user at all times.", "MUTCD11 6D.05 flagger position"),
    ("F304", "STA", "rule", "A flagger should stand alone, away from other workers, work vehicles and equipment.", "MUTCD11 6D.05 flagger position"),
    ("F305", "STA", "rule", "A flagger should be stationed where they can warn workers of approaching danger, for example with a horn or whistle.", "MUTCD11 6D.05 flagger position"),
    ("F306", "STA", "rule", "A flagger station must give approaching road users enough distance to stop at the intended stopping point.", "MUTCD11 6D.06 station location"),
    ("F307", "STA", "rule", "On a downgrade, the distance from the flagger station to the work space should be longer than the stopping sight distance table gives.", "MUTCD11 6D.06 and Table 6B-2"),
    ("F308", "STA", "rule", "A flagger station should leave room for an errant vehicle to stop before it reaches the work space.", "MUTCD11 6D.06 station location"),
    ("F309", "STA", "rule", "A flagger should identify an escape route to move to if a vehicle does not stop.", "MUTCD11 6D.06 station location"),
    ("F310", "STA", "rule", "Except in emergencies, advance warning signs must come before a flagger station.", "MUTCD11 6D.06 station location"),
    ("F311", "STA", "rule", "Except in emergencies, a flagger station used at night must be illuminated.", "MUTCD11 6D.06 station location"),
    ("F312", "STA", "number", "The MUTCD stopping sight distance at 25 mph is 155 feet.", "MUTCD11 Table 6B-2"),
    ("F313", "STA", "number", "The MUTCD stopping sight distance at 35 mph is 250 feet.", "MUTCD11 Table 6B-2"),
    ("F314", "STA", "number", "The MUTCD stopping sight distance at 45 mph is 360 feet.", "MUTCD11 Table 6B-2"),
    ("F315", "STA", "number", "The MUTCD stopping sight distance at 55 mph is 495 feet.", "MUTCD11 Table 6B-2"),
    ("F316", "STA", "number", "The MUTCD stopping sight distance at 65 mph is 645 feet.", "MUTCD11 Table 6B-2"),
    ("F317", "STA", "number", "The MUTCD stopping sight distance at 30 mph is 200 feet.", "MUTCD11 Table 6B-2"),
    ("F318", "STA", "sign", "A Flagger sign should be placed in advance of any point where a flagger is stationed.", "MUTCD11 6H.15 Flagger sign"),
    ("F319", "STA", "condition", "The Flagger symbol sign may be used together with a BE PREPARED TO STOP sign.", "MUTCD11 6H.15 Flagger sign Option"),
    ("F320", "STA", "sign", "A word sign reading FLAGGER may be used in place of the Flagger symbol sign.", "MUTCD11 6H.15 Flagger sign Option"),
    ("F321", "STA", "rule", "A single flagger should stand on the shoulder opposite the constriction, or where visibility and control of traffic are good.", "MUTCD11 6E.02 single flagger"),
    ("F322", "STA", "number", "On a rural road, the MUTCD spaces advance warning signs about 500 feet apart.", "MUTCD11 Table 6B-1"),
    ("F323", "STA", "number", "On a low-speed urban street, the MUTCD spaces advance warning signs about 100 feet apart.", "MUTCD11 Table 6B-1"),
    ("F324", "STA", "number", "On a high-speed urban road, the MUTCD spaces advance warning signs about 350 feet apart.", "MUTCD11 Table 6B-1"),
    ("F325", "STA", "number", "On an expressway or freeway, the MUTCD spaces the first three advance warning signs 1,000, 1,500 and 2,640 feet apart.", "MUTCD11 Table 6B-1"),
    ("F326", "STA", "condition", "If a flagger station cannot meet stopping sight distance, its location may be changed by engineering judgment.", "MUTCD11 6D.06 Option"),

    ("F327", "STA", "number", "The MUTCD stopping sight distance at 40 mph is 305 feet.", "MUTCD11 Table 6B-2"),

    # ---- ONE: one-lane two-way control and AFADs ----
    ("F401", "ONE", "rule", "When two-way traffic shares one lane, the movements must be coordinated from each end of the one-lane section.", "MUTCD11 6E.01 one-lane two-way"),
    ("F402", "ONE", "condition", "On a low-volume road with a short work space, where drivers from both directions can see through and beyond it, traffic may be left to regulate itself.", "MUTCD11 6E.01 Option"),
    ("F403", "ONE", "role", "With a flagger at each end of a one-lane section, one of them is designated as the coordinator.", "MUTCD11 6E.02 flagger method"),
    ("F404", "ONE", "condition", "A single flagger may control both directions only when they can see the whole one-lane zone and both approaches.", "MUTCD11 6E.02 single flagger"),
    ("F405", "ONE", "rule", "In the flag transfer method, the driver of the last vehicle in the line gets a red flag or other token to hand to the flagger at the other end.", "MUTCD11 6E.03 flag transfer"),
    ("F406", "ONE", "number", "The flag transfer method should be used only where one-way traffic is confined to a short length, usually no more than 1 mile.", "MUTCD11 6E.03 flag transfer"),
    ("F407", "ONE", "sign", "A pilot car should display the name of the contractor or contracting authority.", "MUTCD11 6E.04 pilot car"),
    ("F408", "ONE", "sign", "A pilot car carries the PILOT CAR FOLLOW ME sign on its top or its rear.", "MUTCD11 6E.04 pilot car"),
    ("F409", "ONE", "rule", "A pilot car operation must be coordinated with flagging or other control at each end of the one-lane section.", "MUTCD11 6E.04 pilot car"),
    ("F410", "ONE", "rule", "An AFAD used with a pilot car is run by a flagger near the device and within its line of sight, and is never left unattended.", "MUTCD11 6E.04 pilot car"),
    ("F411", "ONE", "condition", "STOP or YIELD signs may control one-lane two-way traffic on a low-volume road where drivers can see the other end.", "MUTCD11 6E.06 stop or yield control"),
    ("F412", "ONE", "rule", "If only one direction gets a STOP or YIELD sign, it should face drivers on the side where the lane is closed for the work.", "MUTCD11 6E.06 stop or yield control"),
    ("F413", "ONE", "condition", "An AFAD may be used only where there is a single lane of approaching traffic in the direction it controls.", "CA MUTCD 2026 6L.02 AFADs"),
    ("F414", "ONE", "rule", "AFADs should not be used for long-term stationary work.", "CA MUTCD 2026 6L.02 AFADs Guidance"),
    ("F415", "ONE", "rule", "Only a trained flagger may operate an AFAD, and an AFAD in use is never left unattended.", "CA MUTCD 2026 6L.02 AFADs"),
    ("F416", "ONE", "definition", "AFAD Method 1 has an AFAD at each end; Method 2 has an AFAD at one end and a flagger at the other.", "CA MUTCD 2026 6L.02 AFADs"),
    ("F417", "ONE", "condition", "One flagger may run both ends of an AFAD operation only with an unobstructed view of the AFADs and of approaching traffic in both directions; otherwise two flaggers are used.", "CA MUTCD 2026 6L.02 AFADs"),
    ("F418", "ONE", "rule", "An AFAD should sit ahead of the one-lane taper and downstream of the point where approaching traffic stops.", "CA MUTCD 2026 6L.02 AFADs Guidance"),
    ("F419", "ONE", "rule", "AFADs must never show SLOW or flashing yellow at both ends at once, and not until oncoming vehicles have cleared the one-lane section.", "CA MUTCD 2026 6L.03 and 6L.04"),
    ("F420", "ONE", "rule", "When an AFAD is not in use, its signs at the device and in advance are removed or covered.", "CA MUTCD 2026 6L.02 AFADs"),
    ("F421", "ONE", "rule", "At night, the location of an AFAD must be illuminated.", "CA MUTCD 2026 6L.02 AFADs"),
    ("F422", "ONE", "rule", "An AFAD is not a substitute for a continuously operating temporary traffic signal.", "CA MUTCD 2026 6L.02 AFADs"),
    ("F423", "ONE", "sign", "Advance signs for an AFAD should include ROAD WORK AHEAD, ONE LANE ROAD and BE PREPARED TO STOP.", "CA MUTCD 2026 6L.02 AFADs Guidance"),
    ("F424", "ONE", "rule", "The first approaching driver must be able to see all of the AFAD's controlling items from the stopping point.", "CA MUTCD 2026 6L.02 AFADs"),
    ("F425", "ONE", "condition", "Temporary traffic signals may control one-lane two-way traffic in a work zone.", "MUTCD11 6E.05 temporary signals"),
    ("F426", "ONE", "number", "A one-lane two-way traffic taper is 50 to 100 feet long, with devices about 20 feet apart.", "MUTCD11 6B.07 tapers"),
    ("F427", "ONE", "rule", "The gate arm of an AFAD, when lowered, reaches at least to the center of the approach lane.", "CA MUTCD 2026 6L.03 and 6L.04"),

    # ---- DEV: signs and devices ----
    ("F501", "DEV", "sign", "A ROAD WORK sign should also be placed on a crossroad or major driveway where traffic can enter the work zone.", "MUTCD11 6H.03 ROAD WORK sign"),
    ("F502", "DEV", "sign", "The ONE LANE ROAD sign is used only ahead of a point where traffic in both directions must share one lane.", "MUTCD11 6H.06 ONE LANE ROAD sign"),
    ("F503", "DEV", "sign", "A Workers sign should be used when workers are in the roadway and no other warning devices are present.", "MUTCD11 6H.18 Workers sign"),
    ("F504", "DEV", "sign", "A Two-Way Traffic sign is used where one roadway of a divided highway carries traffic in both directions.", "MUTCD11 6H.16 Two-Way Traffic sign"),
    ("F505", "DEV", "rule", "Radio energy from a two-way radio or cell phone can fire electric blasting caps.", "MUTCD11 6H.25 blasting zone Support"),
    ("F506", "DEV", "number", "The TURN OFF 2-WAY RADIO AND CELL PHONE sign is placed at least 1,000 feet before a blasting zone.", "MUTCD11 6H.25 blasting zone"),
    ("F507", "DEV", "rule", "Blasting zone signs are covered or removed when no explosives remain in the area.", "MUTCD11 6H.25 blasting zone"),
    ("F508", "DEV", "number", "MUTCD guidance: channelizing devices in a taper are spaced no more than 1 foot apart per mph of the speed limit.", "CA MUTCD 2026 6K.01 Guidance"),
    ("F509", "DEV", "number", "MUTCD guidance: channelizing devices along a tangent are spaced no more than 2 feet apart per mph of the speed limit.", "CA MUTCD 2026 6K.01 Guidance"),
    ("F510", "DEV", "number", "Traffic cones are at least 18 inches tall for daytime use on low-speed roads.", "CA MUTCD 2026 6K.03 cones"),
    ("F511", "DEV", "number", "Traffic cones are at least 28 inches tall on freeways and other high-speed roads, and at night on any road.", "CA MUTCD 2026 6K.03 cones"),
    ("F512", "DEV", "rule", "Cones used at night must be retroreflectorized or have lighting devices.", "CA MUTCD 2026 6K.03 cones"),
    ("F513", "DEV", "number", "Drums used for traffic control are at least 36 inches tall.", "CA MUTCD 2026 6K.06 drums"),
    ("F514", "DEV", "rule", "Ballast must never be placed on top of a drum.", "CA MUTCD 2026 6K.06 drums"),
    ("F515", "DEV", "condition", "MUTCD guidance: a Type 3 barricade should be used to close or partly close a road.", "CA MUTCD 2026 6K.07 Guidance"),
    ("F516", "DEV", "rule", "Barricade stripes slope downward toward the side on which traffic is to pass.", "CA MUTCD 2026 6K.07 barricades"),
    ("F517", "DEV", "number", "A shifting taper is at least half as long as a merging taper for the same road.", "MUTCD11 6B.07 tapers"),
    ("F518", "DEV", "number", "A shoulder taper is at least one third as long as a merging taper for the same road.", "MUTCD11 6B.07 tapers"),
    ("F519", "DEV", "number", "A downstream taper at the end of the work area is 50 to 100 feet long.", "MUTCD11 6B.07 tapers"),
    ("F520", "DEV", "rule", "Of the taper types, the merging taper needs the longest distance.", "MUTCD11 6B.07 tapers"),
    ("F521", "DEV", "rule", "An arrow board shows caution mode, not an arrow, for shoulder work or a one-lane closure on a two-lane road.", "CA MUTCD 2026 6L.06 arrow boards"),
    ("F522", "DEV", "rule", "An arrow board is used for lane closures and never for a lane shift.", "CA MUTCD 2026 6L.06 arrow boards"),
    ("F523", "DEV", "condition", "Type A warning lights are low-intensity flashing lights for use at night.", "CA MUTCD 2026 6L.07 warning lights"),
    ("F524", "DEV", "condition", "Type B warning lights are high-intensity flashing lights for use both day and night.", "CA MUTCD 2026 6L.07 warning lights"),
    ("F525", "DEV", "rule", "Flashing warning lights are not used to delineate a path, except sequential flashing lights on a merging taper.", "CA MUTCD 2026 6L.07 warning lights"),
    ("F526", "DEV", "rule", "On a curve, steady-burn warning lights should be placed only on the outside of the curve.", "CA MUTCD 2026 6L.07 warning lights Guidance"),
    ("F527", "DEV", "number", "Flags on a flag tree are at least 16 inches square, with the lowest flag at least 8 feet above the roadway.", "CA MUTCD 2026 6L.08 flag trees"),
    ("F528", "DEV", "sign", "The rear of the most upstream shadow vehicle may carry a SLOW TRAFFIC AHEAD sign.", "MUTCD11 6H.11 SLOW TRAFFIC AHEAD"),
]

def _t(name, ids):
    for f in ids.split():
        TOPICS["F" + f] = name


TOPICS = {}
_t("zone areas and spaces", "001 002 003 004 005 006 007 008")
_t("advance warning area", "009 010 011 012")
_t("work duration", "013 014 015 016 017 018 019")
_t("incidents and grade crossings", "020 021 022 023 024 025 026 027 028")
_t("STOP/SLOW paddle", "101 102 103 104 105 106 107 108 109 125")
_t("flags and flashlight equipment", "110 111 112 113 114 115 116 117")
_t("high-visibility apparel", "118 119 120 121 122 123")
_t("paddle and hand signals", "201 202 203 204 205 214 225")
_t("flag signals", "206 207 208 209")
_t("flashlight signals at night", "210 211 212 213")
_t("AFAD displays", "215 216 217 218 219 220 221 222 223 224 226 227")
_t("where to stand", "301 302 303 304 305 321")
_t("station location and stopping distance", "306 307 308 309 312 313 314 315 316 317 326 327")
_t("advance signs and night stations", "310 311 318 319 320 322 323 324 325")
_t("flagger method and one-lane control", "401 402 403 404 411 412 425 426")
_t("flag transfer and pilot car", "405 406 407 408 409 410")
_t("AFAD operation", "413 414 415 416 417 418 419 420 421 422 423 424 427")
_t("signs and blasting zones", "501 502 503 504 505 506 507 528")
_t("cones, drums and barricades", "508 509 510 511 512 513 514 515 516")
_t("tapers", "517 518 519 520")
_t("lights and arrow boards", "521 522 523 524 525 526 527")
