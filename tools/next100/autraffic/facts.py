# Fact sheet for autraffic (Australia traffic controller course), rebuilt 2026-12-12.
# Jurisdiction: Queensland. The national AGTTM Part 7 text could not be opened, so every state
# figure comes from the Queensland TMR documents controllers are trained and accredited to, and
# each such fact names Queensland, TMR or the TMR document. No WA, NSW or Victorian figure.
# Tags: TCASAP = TMR Traffic Controller Accreditation Scheme Approved Procedure (Jan 2022);
# QGTTM7 = TMR QGTTM Part 7 Traffic Controllers (Nov 2025); RiskCoP = Queensland How to manage
# WHS risks Code of Practice 2021; QldStop = Queensland Government stopping distances pages;
# QldMUTCD3 = TMR MUTCD Part 3 (Nov 2025); RIIWHS205E = unit of competency Release 2;
# QldTMCoP 2008 = Queensland Traffic management for construction or maintenance work Code of Practice 2008.

FACTS = [
    # WHS: accreditation, fitness, breaks, trainees
    ("F001", "WHS", "number", "In Queensland, a traffic controller must be relieved of traffic control after no more than 2 hours.", "TCASAP 2022 s2.9; QGTTM7 2025 2.4.7"),
    ("F002", "WHS", "number", "In Queensland, the relief break from traffic control lasts at least 15 minutes.", "TCASAP 2022 s2.9; QGTTM7 2025 2.4.7"),
    ("F003", "WHS", "rule", "Under the TMR procedure, the relief period cannot be spent operating a bat or PTCD, standing still in one position or instructing other controllers.", "TCASAP 2022 s2.9"),
    ("F004", "WHS", "condition", "Under QGTTM Part 7, the 2 hour relief rule also applies to a controller operating a PTCD while seated.", "QGTTM7 2025 2.4.7"),
    ("F005", "WHS", "number", "A Queensland traffic controller must keep a zero blood alcohol concentration while performing traffic control duties.", "TCASAP 2022 s2.6"),
    ("F006", "WHS", "number", "The TMR eyesight standard requires a controller to distinguish a vehicle at about 150 m.", "TCASAP 2022 s3.1; QGTTM7 2025 2.3.2"),
    ("F008", "WHS", "number", "The TMR eyesight standard requires a controller to tell a red from a yellow 450 mm disc at 250 m on a clear day.", "TCASAP 2022 s3.1"),
    ("F011", "WHS", "number", "In Queensland, the supervising controller stands within 3 m of a trainee who is using the bat in live traffic.", "TCASAP 2022 s2.10; QGTTM7 2025 2.2.4"),
    ("F014", "WHS", "condition", "In Queensland, controller-specific garments are required for STOP/SLOW duty, for PTCD operation and when supervising a trainee.", "TCASAP 2022 s4.1; QGTTM7 2025 2.5.1"),
    ("F023", "WHS", "condition", "In Queensland, traffic control on a footpath, not only on a roadway, needs traffic controller accreditation.", "TCASAP 2022 s1"),
    ("F024", "WHS", "number", "The Queensland traffic management code says getting used to hot working conditions generally takes about a week, so workload is built up gradually over that time.", "QldTMCoP 2008 (varied 2018) s8.3"),

    # RSK: risk management, hierarchy of control, storms
    ("F102", "RSK", "condition", "Under the Queensland risk code, the assessment step may be skipped when the risk and its effective controls are already well known.", "RiskCoP 2021 ch4"),
    ("F103", "RSK", "sequence", "The hierarchy of control runs elimination, substitution, isolation, engineering controls, administrative controls, then PPE.", "RiskCoP 2021 ch5"),
    ("F104", "RSK", "rule", "Under the Queensland risk code, signs, training, supervision and limits on exposure time are administrative controls.", "RiskCoP 2021 ch5"),
    ("F106", "RSK", "condition", "Under the Queensland risk code, administrative controls and PPE are used as a back-up, a short-term interim measure or a last resort.", "RiskCoP 2021 ch5"),
    ("F107", "RSK", "rule", "Under the Queensland risk code, a control may be ruled out on cost only when its cost is grossly disproportionate to the risk.", "RiskCoP 2021 ch5 reasonably practicable"),
    ("F108", "RSK", "condition", "Under the Queensland risk code, controls must be reviewed when a health and safety representative requests it.", "RiskCoP 2021 ch6"),
    ("F110", "RSK", "definition", "A hazard is a situation or thing that has the potential to harm a person.", "RiskCoP 2021 ch1 definitions"),
    ("F111", "RSK", "definition", "A risk is the possibility that harm might occur when someone is exposed to a hazard.", "RiskCoP 2021 ch1 definitions"),
    ("F115", "RSK", "rule", "Under QGTTM Part 7, if traffic control must continue during a storm, controllers may stop using the bat and use approved hand signals only.", "QGTTM7 2025 2.6.9"),
    ("F119", "RSK", "rule", "Under QGTTM Part 7, in darkness or a storm a torch with a luminous cone may be used for hand signals instead of an illuminated wand.", "QGTTM7 2025 2.6.9"),

    # STN: station set-up, signs and cones
    ("F201", "STN", "number", "In Queensland, STOP/SLOW control on a roadway is allowed only where the approach speed is 60 km/h or less.", "TCASAP 2022 s2.3, s5.8.3"),
    ("F202", "STN", "rule", "Under the TMR procedure, a station's escape route must lead to a closed or non-trafficked area.", "TCASAP 2022 s5.8.3"),
    ("F204", "STN", "rule", "Under the TMR procedure, a bat station must let the controller see the registration numbers of the last vehicles.", "TCASAP 2022 s5.8.3"),
    ("F205", "STN", "number", "In Queensland, four cones are placed on the centreline 4 m apart, starting next to the STOP HERE sign.", "TCASAP 2022 s5.8.4; QGTTM7 2025 2.7.3"),
    ("F206", "STN", "condition", "In Queensland, the four centreline cones are left out only when the TGS says so after a site risk assessment.", "TCASAP 2022 s5.8.4; QGTTM7 2025 2.7.3"),
    ("F207", "STN", "sign", "Under the TMR procedure, a temporary hazard marker or KEEP LEFT delineator may go at the start of the centreline cone row.", "TCASAP 2022 s5.8.4"),
    ("F208", "STN", "sign", "Under the TMR procedure, the PREPARE TO STOP sign is used with the symbolic Traffic Controller sign, ideally side by side.", "TCASAP 2022 s5.6"),
    ("F209", "STN", "sign", "In Queensland, when several messages are shown together, PREPARE TO STOP is the sign closest to the travel way.", "QGTTM7 2025 2.6.3; TCASAP 2022 s5.6"),
    ("F211", "STN", "rule", "Under the TMR procedure, the PREPARE TO STOP sign goes at the TGS distance measured from the predicted end of queue, not from the station.", "TCASAP 2022 s5.8.4"),
    ("F212", "STN", "role", "Under the TMR procedure, the traffic controller sets up the PREPARE TO STOP and symbolic signs before works start and removes them at the end.", "TCASAP 2022 s5.8; QGTTM7 2025 2.4.3"),
    ("F216", "STN", "rule", "Under QGTTM Part 7, cones or bollards may be placed on the edge line to guide vehicles past the station.", "QGTTM7 2025 2.7.3"),
    ("F217", "STN", "rule", "Under QGTTM Part 7, a controller must not direct traffic through a STOP or GIVE WAY sign until that sign is covered.", "QGTTM7 2025 2.8.4; TCASAP 2022 s5.9.2"),
    ("F218", "STN", "role", "Under the TMR procedure, covering a permanent STOP or GIVE WAY sign needs written approval from the relevant authority, obtained by the supervisor.", "TCASAP 2022 s5.9.2; QGTTM7 2025 2.8.4"),
    ("F219", "STN", "role", "Under the TMR procedure, the daily pre-start meeting is organised by the site supervisor or the traffic management company.", "TCASAP 2022 s5.8.1"),

    # PTC: portable traffic control devices
    ("F302", "PTC", "number", "In Queensland, the STOP HERE sign generally goes 6 m before the PTCD unless a site risk assessment says otherwise.", "TCASAP 2022 s5.8.4"),
    ("F304", "PTC", "rule", "Under the TMR procedure, a PTCD operator stays close enough to start bat control if the PTCD fails.", "TCASAP 2022 s5.4"),
    ("F305", "PTC", "rule", "Under the TMR procedure, a PTCD operator must be able to see the PTCD's front face or its rear indicator light.", "TCASAP 2022 s5.4"),
    ("F306", "PTC", "rule", "Under the TMR procedure, a single controller running two PTCDs stands near the station on the approach to the closed section, within the remote's range.", "TCASAP 2022 s5.4"),
    ("F307", "PTC", "rule", "Under QGTTM Part 7, manual shuttle flow with portable signals uses paired mode with a single hand-held remote where possible, so both approaches never get green together.", "QGTTM7 2025 2.6.2"),
    ("F308", "PTC", "rule", "Under QGTTM Part 7, a controller operating a PTCD may sit where suitable.", "QGTTM7 2025 2.6.2"),
    ("F309", "PTC", "condition", "Under QGTTM Part 7, PTCDs may stay out briefly when traffic control stops only if the signals show green and the booms are raised.", "QGTTM7 2025 2.7.3"),
    ("F310", "PTC", "sign", "Under the TMR procedure, a PTCD site uses the symbolic Signals Ahead or Boom Barrier sign instead of the symbolic Traffic Controller sign.", "TCASAP 2022 s5.6, s5.8.3"),
    ("F311", "PTC", "rule", "Under the TMR procedure, a PTCD operator must be able to identify the last vehicle before changing the device to STOP.", "TCASAP 2022 s5.4"),
    ("F312", "PTC", "condition", "Under the TMR procedure, when a trainee operates a PTCD in live traffic, the supervisor stays in close proximity and able to intervene, with no set distance.", "TCASAP 2022 s2.10"),

    # BAT: stop-slow bat and hand signals
    ("F401", "BAT", "number", "Under the TMR procedure, the bat measures at least 1.8 m from the ground to the underside of the sign.", "TCASAP 2022 s1.3, s5.5"),
    ("F402", "BAT", "rule", "Under the TMR procedure, the bat is held in the hand closest to the lane carrying traffic unless a site-specific risk assessment says otherwise.", "TCASAP 2022 s5.5, s5.12"),
    ("F406", "BAT", "rule", "In the TMR SLOW to STOP sequence, the controller turns the bat to STOP and raises the free hand with the palm facing traffic.", "TCASAP 2022 s5.11, s5.13"),
    ("F407", "BAT", "rule", "Under the TMR procedure, the controller avoids stopping a large vehicle at the front of the queue.", "TCASAP 2022 s5.11"),
    ("F408", "BAT", "number", "Under the TMR procedure, where possible two to three vehicles are allowed to stop before the controller steps out in front of them.", "TCASAP 2022 s5.11, s5.13"),
    ("F409", "BAT", "sequence", "In the TMR STOP to SLOW sequence, the first step is confirming that the other controller is showing STOP to their traffic.", "TCASAP 2022 s5.11"),
    ("F412", "BAT", "sequence", "In the TMR STOP to SLOW sequence, the controller moves back to the roadside and rechecks behind before turning the bat to SLOW.", "TCASAP 2022 s5.11"),
    ("F413", "BAT", "rule", "Under the TMR procedure, the controller stands side-on to monitor traffic, turns the bat to SLOW and gives the TO GO signal with the free hand.", "TCASAP 2022 s5.13"),
    ("F414", "BAT", "rule", "Under the TMR procedure, the TO SLOW signal is the free arm moved up and down, never above shoulder level.", "TCASAP 2022 s5.13, s5.15"),
    ("F415", "BAT", "rule", "Under the TMR procedure, to move traffic past without stopping it, the controller shows SLOW and extends the free arm in the direction of travel.", "TCASAP 2022 s5.13"),
    ("F416", "BAT", "role", "Under the TMR procedure, with two controllers, the controller showing SLOW decides when to change the direction of flow.", "TCASAP 2022 s5.11"),
    ("F417", "BAT", "rule", "Under QGTTM Part 7, while showing the STOP face to traffic, the controller may use hand signals to let pedestrians cross when it is safe.", "QGTTM7 2025 2.4.2"),

    # QUE: multilane roads, queues, signals and intersections
    ("F501", "QUE", "rule", "Under the TMR procedure, a multilane road needs one traffic controller for each open lane.", "TCASAP 2022 s5.14"),
    ("F503", "QUE", "number", "On a multilane road in Queensland, a controller holding a lane stands about 6 m in front of the first stopped vehicle in that lane.", "TCASAP 2022 s5.14; QGTTM7 2025 2.9.7"),
    ("F504", "QUE", "sequence", "In the TMR multilane stop, the lane A controller stops lane A first, then the lane B controller moves alongside on the side nearer the next lane.", "TCASAP 2022 s5.14"),
    ("F505", "QUE", "sequence", "In the TMR multilane release, the lane C then lane B controllers move out of the path and hide their bats, and the lane A controller turns to SLOW last for all lanes.", "TCASAP 2022 s5.14"),
    ("F506", "QUE", "condition", "Under the TMR procedure, an extra controller is added when the two end controllers cannot see each other and the radios are not working.", "TCASAP 2022 s5.15"),
    ("F507", "QUE", "condition", "Under the TMR procedure, an extra controller is added when a queue reaches a crest or blind corner without enough stopping room.", "TCASAP 2022 s5.15"),
    ("F508", "QUE", "condition", "Under the TMR procedure, additional controllers are required at T-junctions and four-way intersections.", "TCASAP 2022 s5.15"),
    ("F509", "QUE", "rule", "Under the TMR procedure, a cone or bollard marking the predicted end of queue is recommended.", "TCASAP 2022 s5.16"),
    ("F511", "QUE", "role", "Under the TMR procedure, moving the PREPARE TO STOP sign is not the controller's job: another person on site moves it under the designer's contingency plan.", "TCASAP 2022 s5.16"),
    ("F512", "QUE", "sequence", "For long queues in Queensland, the order is advise the site supervisor, adjust timings or favour one approach, use the contingency plan, then ask the designer.", "TCASAP 2022 s5.16 (QGTTM Part 3 4.8 item 7)"),
    ("F515", "QUE", "number", "Under the TMR procedure, a station near a working signalised intersection is placed generally 50 to 100 m from it.", "TCASAP 2022 s5.17; QGTTM7 2025 2.9.8"),
    ("F516", "QUE", "rule", "In Queensland, traffic is never directed through operating signals until the road authority has switched them to flashing yellow or off.", "QGTTM7 2025 2.8.4, 2.9.8; TCASAP 2022 s5.17"),
    ("F517", "QUE", "rule", "Under the TMR procedure, with the signals off or flashing yellow, one controller per approach releases traffic one approach at a time.", "TCASAP 2022 s5.17"),
    ("F518", "QUE", "rule", "Under QGTTM Part 7, a bat controller at an intersection manages the risk that traffic on another approach sees the reverse face of the bat and obeys it.", "QGTTM7 2025 2.9.8"),
    ("F519", "QUE", "condition", "Under the TMR procedure, a controller carries out a risk assessment whenever the station is in view of traffic signals.", "TCASAP 2022 s5.17"),
    ("F520", "QUE", "condition", "Under the TMR procedure, a station closer than 50 m to working traffic signals is allowed only in exceptional cases, after a site-specific risk assessment.", "TCASAP 2022 s5.17"),
    ("F521", "QUE", "condition", "Under the TMR procedure, if drivers might follow the SLOW sign and ignore the traffic signals, the signals must be switched off or to flashing yellow.", "TCASAP 2022 s5.17"),

    # COM: radios, incidents and reporting
    ("F601", "COM", "rule", "Under the TMR procedure, mobile phones are not used for operational traffic control duties except in emergencies.", "TCASAP 2022 s2.5, s5.7"),
    ("F602", "COM", "rule", "Under the TMR procedure, the standard radio phrases are agreed at the daily pre-start meeting.", "TCASAP 2022 s5.7"),
    ("F618", "COM", "rule", "For a minor incident, the TMR procedure allows moving the traffic control station so that the area it controls includes the accident site.", "TCASAP 2022 s6.2"),
    ("F608", "COM", "rule", "Under the TMR procedure, incidents needing police attention are reported to the supervisor or employer immediately.", "TCASAP 2022 s6.3"),
    ("F610", "COM", "definition", "Under the TMR procedure, a near miss includes a vehicle speeding through the worksite or past a traffic controller.", "TCASAP 2022 s6.1"),
    ("F611", "COM", "definition", "Under the TMR procedure, an incident is any occurrence that, in the controller's opinion, affects the controller's operational safety or effectiveness.", "TCASAP 2022 s6.1"),
    ("F612", "COM", "rule", "Under the TMR procedure, abusive language from a road user is an incident.", "TCASAP 2022 s6.1"),
    ("F613", "COM", "rule", "Under the TMR procedure, a near-miss report describes the potential damage scenario.", "TCASAP 2022 s6.1; QGTTM Part 6 2025 7.11"),
    ("F615", "COM", "sequence", "Under the TMR procedure, at an incident with a hazardous load the controller determines the load type and relays it to the site supervisor as soon as possible.", "TCASAP 2022 s6.4"),
    ("F616", "COM", "sign", "Under the TMR procedure, hazardous and explosive loads display an emergency information panel.", "TCASAP 2022 s6.4"),
    ("F617", "COM", "rule", "Under RIIWHS205E, a controller checks communications contact after a nominated period with no contact.", "RIIWHS205E R2 element 2"),

    # USR: pedestrians and cyclists, stopping distance, night work
    ("F701", "USR", "role", "Under QGTTM Part 7, a controller's authority covers cyclists and pedestrians, including people using wheelchairs or personal mobility devices.", "QGTTM7 2025 2.2.2"),
    ("F702", "USR", "rule", "Under QGTTM Part 7, pedestrians may be managed by hand signals or direct communication without a bat or PTCD.", "QGTTM7 2025 2.4.2"),
    ("F703", "USR", "rule", "Under QGTTM Part 7, where pedestrians are directed across a road with no crossing facility, the controller may control traffic at the crossing point.", "QGTTM7 2025 2.4.2"),
    ("F704", "USR", "number", "The Queensland Government gives about 1.5 seconds as the average driver's reaction time in an emergency.", "QldStop page"),
    ("F705", "USR", "number", "The Queensland Government table gives about 45 m to stop an average car from 60 km/h on a dry road.", "QldStop graph table dry"),
    ("F706", "USR", "number", "The Queensland Government table gives about 54 m to stop an average car from 60 km/h on a wet road.", "QldStop graph table wet"),
    ("F707", "USR", "number", "The Queensland Government table gives about 26 m to stop an average car from 40 km/h on a dry road.", "QldStop graph table dry"),
    ("F708", "USR", "number", "The Queensland Government table gives about 35 m to stop an average car from 50 km/h on a dry road.", "QldStop graph table dry"),
    ("F709", "USR", "rule", "The Queensland Government says stopping distance increases faster than speed, so a small rise in speed adds more than its share of distance.", "QldStop page"),
    ("F710", "USR", "definition", "Under the TMR procedure, periods of darkness include dusk, dawn and poor-visibility weather, not only night.", "TCASAP 2022 s1.3"),
    ("F711", "USR", "definition", "Under the TMR procedure, daytime means sunrise to sunset with enough light to see a person or vehicle clearly at 150 m.", "TCASAP 2022 s1.3"),
    ("F712", "USR", "rule", "Under the TMR procedure, at night a red or red/orange illuminated wand supplements the bat.", "TCASAP 2022 s5.18"),
    ("F714", "USR", "condition", "Under the Queensland MUTCD, an LED-enhanced bat may be used where better visibility is needed, such as night works, rain or fog.", "QldMUTCD3 2025 4.7.2"),
    ("F715", "USR", "rule", "Under QGTTM Part 7, an illuminated wand used for hand signals is held upright for STOP and swept sideways for SLOW.", "QGTTM7 2025 2.6.9"),
    ("F716", "USR", "number", "The Queensland Government table gives about 41 m to stop an average car from 50 km/h on a wet road.", "QldStop graph table wet"),
    ("F717", "USR", "role", "In Queensland, accredited traffic controllers may control traffic at events that need a full or part road closure, not only at roadworks.", "TCASAP 2022 s1"),
]

TOPICS = {}
_T = {
    "WHS": [("breaks and fatigue", ["F001", "F002", "F003", "F004"]),
            ("fitness for duty and eyesight", ["F005", "F006", "F008", "F024"]),
            ("accreditation, trainees and duties", ["F011", "F014", "F023"])],
    "RSK": [("risk management steps and review", ["F102", "F107", "F108", "F110", "F111"]),
            ("hierarchy of control", ["F103", "F104", "F106"]),
            ("storms and lightning", ["F115", "F119"])],
    "STN": [("station position and escape route", ["F201", "F202", "F204", "F219"]),
            ("station signs and cones", ["F205", "F206", "F207", "F208", "F209", "F211", "F212", "F216"]),
            ("covering and removing signs", ["F217", "F218"])],
    "PTC": [("portable traffic control devices", ["F302", "F304", "F305", "F306", "F307", "F308", "F309", "F310", "F311", "F312"])],
    "BAT": [("holding the bat and hand signals", ["F401", "F402", "F414", "F415", "F417"]),
            ("stopping and releasing traffic", ["F406", "F407", "F408", "F409", "F412", "F413", "F416"])],
    "QUE": [("multilane roads", ["F501", "F503", "F504", "F505"]),
            ("queues and extra controllers", ["F506", "F507", "F508", "F509", "F511", "F512"]),
            ("traffic signals and intersections", ["F515", "F516", "F517", "F518", "F519", "F520", "F521"])],
    "COM": [("radios and phones", ["F601", "F602", "F617"]),
            ("incident response", ["F615", "F616", "F618"]),
            ("incident reporting", ["F608", "F610", "F611", "F612", "F613"])],
    "USR": [("pedestrians, cyclists and events", ["F701", "F702", "F703", "F717"]),
            ("stopping distance", ["F704", "F705", "F706", "F707", "F708", "F709", "F716"]),
            ("night work and visibility", ["F710", "F711", "F712", "F714", "F715"])],
}
for _seg, _topics in _T.items():
    for _name, _ids in _topics:
        for _fid in _ids:
            TOPICS[_fid] = _name
