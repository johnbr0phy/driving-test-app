"""Fact sheet for ukecs (ECS Health, Safety and Environmental assessment), written 2026-12-12.

Every fact traces to a source in sources.md. Source tags:
  RG    ECS HS&E revision guide (assessments from 6 May 2024), the owner's revision material
  SJIB  SJIB ECS HSE assessment FAQs
  HSE ...  the HSE page named in sources.md
Questions are written only from these facts (tools/fastbuild/BUILDER.md, section 4).
"""

FACTS = [
    # ---------------- General health and safety (GEN) ----------------
    # (filled below, see GEN_FACTS)

    # ---------------- Manual handling (MAN) ----------------
    ("F101", "MAN", "rule", "HSE: the law sets no specific weight limit for manual handling, and the HSE risk filter weights are not safe limits.", "HSE manual handling risk filters"),
    ("F102", "MAN", "condition", "HSE lifting filter: the filter weight falls when the hands are away from the body or at a high or low position.", "HSE manual handling risk filters"),
    ("F103", "MAN", "rule", "HSE lifting filter: when the hands pass through more than one zone during a lift, the smallest zone weight applies.", "HSE manual handling risk filters"),
    ("F104", "MAN", "condition", "HSE lifting filter: a lift where the worker twists the torso needs a more detailed assessment than the filter.", "HSE manual handling risk filters"),
    ("F105", "MAN", "number", "HSE lifting filter: lifting more often than about once every two minutes needs a more detailed assessment than the filter.", "HSE manual handling risk filters"),
    ("F106", "MAN", "condition", "HSE lifting filter: a lift done by a team of two or more people needs a more detailed assessment than the filter.", "HSE manual handling risk filters"),
    ("F107", "MAN", "number", "HSE carrying filter: it covers carrying a load up to about 10 m without resting.", "HSE manual handling risk filters"),
    ("F108", "MAN", "number", "HSE carrying filter: the carry can be up to about 20 m when the load can be slid onto the shoulder without first lifting it.", "HSE manual handling risk filters"),
    ("F109", "MAN", "condition", "HSE pushing and pulling filter: risk is likely low when the hands are between hip and shoulder height and the torso is upright.", "HSE manual handling risk filters"),
    ("F110", "MAN", "number", "HSE pushing and pulling filter: risk is likely low when the load moves no more than about 20 m without a pause.", "HSE manual handling risk filters"),
    ("F111", "MAN", "number", "HSE seated handling filter: 5 kg for men and 3 kg for women, lifted with two hands in the filter's green zone only.", "HSE manual handling risk filters"),
    ("F112", "MAN", "sequence", "Manual Handling Operations Regulations: the employer first avoids hazardous manual handling so far as reasonably practicable, then assesses what cannot be avoided, then reduces the risk.", "HSE manual handling topic page"),

    # ---------------- Reporting accidents (REP) ----------------
    ("F201", "REP", "rule", "RIDDOR: a death, a specified injury or a dangerous occurrence is notified to HSE without delay.", "HSE RIDDOR when do I report"),
    ("F202", "REP", "number", "RIDDOR: a report of a death, specified injury or dangerous occurrence must reach HSE within 10 days of the incident.", "HSE RIDDOR when do I report"),
    ("F203", "REP", "number", "RIDDOR: an injury that keeps a worker off normal duties for more than seven days is reported within 15 days of the accident.", "HSE RIDDOR when do I report"),
    ("F204", "REP", "rule", "RIDDOR: the over-seven-day count leaves out the day of the accident but includes weekends and rest days.", "HSE RIDDOR types of reportable incidents; RG"),
    ("F205", "REP", "rule", "RIDDOR: an injury that keeps a worker off for more than three days but not more than seven is recorded, not reported to HSE.", "HSE RIDDOR types of reportable incidents"),
    ("F206", "REP", "condition", "RIDDOR: a fracture confirmed by a doctor is a specified injury unless it is only to fingers, thumbs or toes.", "HSE RIDDOR specified injuries"),
    ("F207", "REP", "number", "RIDDOR: a burn is a specified injury when it covers more than 10% of the body or damages the eyes, airways or vital organs.", "HSE RIDDOR specified injuries"),
    ("F208", "REP", "condition", "RIDDOR: an injured member of the public is reportable when taken directly from the scene to hospital for treatment.", "HSE RIDDOR types of reportable incidents"),
    ("F209", "REP", "condition", "RIDDOR: hand-arm vibration syndrome is a reportable occupational disease once a doctor diagnoses it in a worker exposed to vibration at work.", "HSE RIDDOR types; when do I report"),
    ("F210", "REP", "condition", "RIDDOR: striking an underground electrical cable is a reportable dangerous occurrence if the repair takes more than 24 hours, or if someone struck a cable that could kill with a conducting object.", "HSE RIDDOR examples of reportable incidents"),
    ("F211", "REP", "rule", "RIDDOR: striking a 110 V centre-tapped temporary site supply cable is not a reportable dangerous occurrence.", "HSE RIDDOR examples of reportable incidents"),
    ("F212", "REP", "number", "RIDDOR: a scaffold collapse is a reportable dangerous occurrence only when the scaffold is over 5 m high.", "HSE RIDDOR examples of reportable incidents"),
    ("F213", "REP", "role", "RIDDOR on a construction site: the person in control, usually the principal contractor, reports an injury to a self-employed subcontractor.", "HSE RIDDOR examples of reportable incidents"),
    ("F214", "REP", "condition", "RIDDOR: a short circuit or overload that causes a fire or explosion and stops the plant for more than 24 hours is a dangerous occurrence.", "HSE RIDDOR examples of reportable incidents"),
    ("F215", "REP", "number", "ECS revision guide: accident book records are kept for at least three years.", "RG section 4"),

    # ---------------- Personal protective equipment (PPE) ----------------
    ("F301", "PPE", "rule", "PPE at Work Regulations as amended in 2022: limb (b) workers, not only employees, must be given the PPE they need free of charge.", "HSE PPE regulations 2022"),
    ("F302", "PPE", "condition", "The 2022 extension of the PPE at Work Regulations to limb (b) workers does not cover the self-employed.", "HSE PPE regulations 2022"),
    ("F304", "PPE", "rule", "A worker given PPE must use it as trained and return it to the storage area the employer provides.", "HSE PPE regulations 2022"),
    ("F305", "PPE", "sequence", "HSE: PPE covers the risk that remains after engineering controls and safe systems of work have been applied.", "HSE PPE overview; HSG53 para 22"),
    ("F306", "PPE", "number", "HSG53: a disposable FFP3 half mask has an assigned protection factor of 20.", "HSE HSG53 4th ed"),
    ("F307", "PPE", "number", "HSG53: a disposable FFP2 half mask has an assigned protection factor of 10.", "HSE HSG53 4th ed"),
    ("F308", "PPE", "number", "HSG53: a disposable FFP1 half mask has an assigned protection factor of 4.", "HSE HSG53 4th ed"),
    ("F309", "PPE", "rule", "Tight-fitting RPE must be fit tested by a competent person, and each type of facepiece the worker wears is tested separately.", "HSE fit testing basics"),
    ("F310", "PPE", "condition", "Stubble or a beard in the seal area makes tight-fitting RPE unsuitable, so a loose-fitting device that does not rely on a face seal is used.", "HSE fit testing basics; HSG53 para 82"),
    ("F311", "PPE", "number", "HSG53: a disposable mask marked NR is thrown away after a single shift of 8 hours.", "HSE HSG53 figure 8"),
    ("F312", "PPE", "number", "HSG53 fit check: breathe in and hold the breath for ten seconds; if a good seal cannot be achieved the RPE is not used.", "HSE HSG53 paras 79 to 80"),
    ("F313", "PPE", "sign", "HSG53: a white filter band marks a particle filter.", "HSE HSG53 table 7"),
    ("F314", "PPE", "sign", "HSG53: a brown filter band marks a filter for organic gases and vapours.", "HSE HSG53 table 7"),
    ("F315", "PPE", "number", "HSE: a fall-arrest harness gets a detailed inspection at least every 6 months, or every 3 months if used frequently.", "HSE construction work at height FAQs"),
    ("F316", "PPE", "rule", "HSE: the wearer checks a fall-arrest harness before use at the start of each shift.", "HSE construction work at height FAQs"),

    # ---------------- Health and hygiene (HYG) ----------------
    ("F401", "HYG", "number", "Control of Noise at Work Regulations: the lower exposure action value is a daily or weekly average of 80 dB(A).", "HSE noise regulations"),
    ("F402", "HYG", "number", "Control of Noise at Work Regulations: the upper exposure action value is a daily or weekly average of 85 dB(A).", "HSE noise regulations"),
    ("F403", "HYG", "number", "Control of Noise at Work Regulations: the exposure limit value is a daily or weekly average of 87 dB(A).", "HSE noise regulations"),
    ("F404", "HYG", "rule", "Of the three noise values, only the 87 dB(A) exposure limit value takes account of the hearing protection worn.", "HSE noise regulations"),
    ("F405", "HYG", "condition", "At the upper exposure action value of 85 dB(A), hearing protection must be used and hearing protection zones are marked.", "HSE noise regulations"),
    ("F406", "HYG", "condition", "Noise health surveillance (hearing checks) is for workers regularly exposed above 85 dB(A).", "HSE noise regulations"),
    ("F407", "HYG", "number", "Control of Vibration at Work Regulations: the daily hand-arm vibration exposure action value is 2.5 m/s2 A(8).", "HSE INDG175"),
    ("F408", "HYG", "number", "Control of Vibration at Work Regulations: the daily hand-arm vibration exposure limit value is 5 m/s2 A(8).", "HSE INDG175"),
    ("F409", "HYG", "condition", "Health surveillance for hand-arm vibration is for workers exposed at or above the 2.5 m/s2 action value.", "HSE INDG175"),
    ("F410", "HYG", "sign", "HSE: early signs of hand-arm vibration syndrome are tingling and numbness in the fingers.", "HSE INDG175"),
    ("F411", "HYG", "rule", "HSE: keeping the hands warm and dry helps reduce the risk of hand-arm vibration syndrome.", "HSE INDG175"),
    ("F412", "HYG", "rule", "HSE: using a lighter grip on a vibrating tool reduces the vibration passed to the hands.", "HSE INDG175"),
    ("F413", "HYG", "condition", "HSE: asbestos-related diseases typically take decades to develop and cannot be cured.", "HSE asbestos workers guide"),

    # ---------------- Fire and emergency (FIR) ----------------
    ("F501", "FIR", "role", "HSE: on a construction site the fire safety responsible person is usually the main or principal contractor in control of the site.", "HSE construction general fire safety"),
    ("F502", "FIR", "condition", "HSE construction fire guidance: where possible, a site has alternative escape routes that are well separated from each other.", "HSE construction general fire safety"),
    ("F503", "FIR", "rule", "HSE: in a building under construction, permanent fire separation and fire doors are installed as soon as possible.", "HSE construction general fire safety"),
    ("F504", "FIR", "condition", "HSE: on a small site, the pavement outside can serve as the fire assembly point.", "HSE construction general fire safety"),
    ("F506", "FIR", "condition", "HSE: on a small site, a klaxon, air horn or whistle can serve as the fire alarm.", "HSE construction general fire safety"),
    ("F507", "FIR", "rule", "HSE: water extinguishers are for fires in wood, paper and cloth.", "HSE construction general fire safety"),
    ("F508", "FIR", "rule", "HSE: dry powder or foam extinguishers are for flammable liquid fires.", "HSE construction general fire safety"),
    ("F509", "FIR", "rule", "HSE construction fire guidance: carbon dioxide extinguishers are for electrical fires.", "HSE construction general fire safety"),
    ("F510", "FIR", "sign", "ECS revision guide: a water extinguisher is coloured red.", "RG section 7"),
    ("F511", "FIR", "sign", "ECS revision guide: a carbon dioxide extinguisher is marked black.", "RG section 7"),
    ("F512", "FIR", "sign", "ECS revision guide: a dry powder extinguisher is marked blue.", "RG section 7"),
    ("F513", "FIR", "rule", "ECS revision guide: the horn of a carbon dioxide extinguisher gets very cold in use, so it is not held by the horn.", "RG section 7"),
    ("F514", "FIR", "rule", "HSE: site extinguishers are kept at identifiable fire points at each storey exit.", "HSE construction fire FAQs"),
    ("F516", "FIR", "number", "HSE construction first aid: with fewer than 5 employees, the minimum is an appointed person.", "HSE construction first aid FAQs"),
    ("F517", "FIR", "number", "HSE construction first aid: with 5 to 50 employees, at least one first-aider trained in EFAW or FAW is needed.", "HSE construction first aid FAQs"),
    ("F518", "FIR", "number", "HSE construction first aid: with more than 50 employees, at least one FAW first-aider is needed for every 50 employed or part of 50.", "HSE construction first aid FAQs"),
    ("F519", "FIR", "role", "HSE: an appointed person for first aid needs no first-aid training.", "HSE construction first aid FAQs"),
    ("F520", "FIR", "role", "HSE: the appointed person looks after the first-aid equipment and calls the emergency services.", "HSE construction first aid FAQs"),
    ("F521", "FIR", "condition", "HSE: an appointed person may cover an unexpected absence of a first-aider, but not a planned absence such as annual leave.", "HSE construction first aid FAQs"),
    ("F522", "FIR", "number", "ECS revision guide: FAW and EFAW first-aid certificates are valid for three years.", "RG section 7"),
    ("F523", "FIR", "rule", "HSE: the minimum first-aid provision is a stocked first-aid kit, an appointed person and information for employees.", "HSE first aid what employers need to do"),
    ("F524", "FIR", "number", "ECS revision guide: in England a higher-risk building is at least 18 m tall or at least seven storeys.", "RG section 7"),
    ("F525", "FIR", "rule", "HSE: if a vehicle touches an overhead power line, the driver stays in the cab and tries to drive clear.", "HSE overhead power lines (electricity)"),
    ("F526", "FIR", "rule", "HSE: if the driver must leave a vehicle touching an overhead line to escape fire, they jump clear rather than climb down.", "HSE overhead power lines (electricity)"),
    ("F527", "FIR", "rule", "HSE: an overhead line that has tripped may re-energise automatically without warning.", "HSE overhead power lines (electricity)"),
    ("F528", "FIR", "role", "HSE: nobody tries to free equipment tangled with an overhead line until the line owner confirms it is safe.", "HSE overhead power lines (electricity)"),

    # ---------------- Work at height (WAH) ----------------
    ("F601", "WAH", "number", "A leaning ladder is set at 75 degrees: 1 unit out from the wall for every 4 units up.", "RG section 7; HSE ladders"),
    ("F602", "WAH", "number", "A ladder used for access extends at least 1 m above the landing point unless there is another handhold.", "RG section 7"),
    ("F603", "WAH", "number", "HSE: work of more than 30 minutes at a time on a leaning ladder or stepladder suggests other equipment.", "HSE ladders when and how"),
    ("F604", "WAH", "condition", "HSE: short duration alone does not justify using a ladder; the work must also be low risk.", "HSE ladders when and how"),
    ("F605", "WAH", "condition", "HSE: the user checks a ladder at the start of the working day and again after something changes, such as being dropped.", "HSE ladders pre-use check"),
    ("F606", "WAH", "definition", "HSE: three points of contact on a ladder means a hand and two feet.", "HSE construction work at height FAQs"),
    ("F607", "WAH", "number", "HSE: rest platforms are needed where a ladder rises 9 m or more.", "HSE construction work at height FAQs"),
    ("F608", "WAH", "rule", "HSE: the Work at Height Regulations set no minimum height; they cover any place where a fall could cause injury.", "HSE construction work at height FAQs"),
    ("F609", "WAH", "number", "HSE: on construction work the top guard-rail is at least 950 mm high.", "HSE work at height FAQs; RG"),
    ("F610", "WAH", "number", "HSE: the gap between the top guard-rail and the intermediate rail is no more than 470 mm.", "HSE work at height FAQs"),
    ("F611", "WAH", "number", "HSE: a scaffold is inspected at intervals of no more than 7 days.", "HSE scaffolds"),
    ("F612", "WAH", "condition", "HSE: a scaffold is inspected before first use and again after events such as high winds or alteration.", "HSE scaffolds; construction work at height FAQs"),
    ("F613", "WAH", "rule", "ECS revision guide: a mobile tower's height is reduced before it is moved.", "RG section 7"),
    ("F614", "WAH", "role", "HSE: mobile towers are erected by people trained under the PASMA scheme or a maker's scheme.", "HSE construction work at height FAQs"),
    ("F615", "WAH", "number", "HSE: during assembly and dismantling of a mobile tower, platforms are placed at 2 m intervals.", "HSE work at height FAQs"),
    ("F616", "WAH", "number", "HSE: winds above 23 mph (Force 5) can affect a worker's balance on a roof.", "HSE construction work at height FAQs"),
    ("F618", "WAH", "number", "HSE: scaffold working platforms are usually at least 600 mm wide.", "HSE scaffolds"),

    # ---------------- Work equipment (WEQ) ----------------
    ("F701", "WEQ", "sequence", "HSE INDG291: dangerous machine parts are protected by fixed guards first, whenever practicable.", "HSE INDG291"),
    ("F702", "WEQ", "sequence", "HSE INDG291: where fixed guards are not practicable, interlocked guards, trip devices or automatic guards are used next.", "HSE INDG291"),
    ("F703", "WEQ", "sequence", "HSE INDG291: where guards cannot give full protection, jigs, holders or push sticks are used.", "HSE INDG291"),
    ("F705", "WEQ", "rule", "HSE INDG291: before maintenance, stored energy is released and parts that could fall are supported.", "HSE INDG291"),
    ("F706", "WEQ", "role", "HSE INDG291: a danger tag on a machine is removed only by an authorised person who is satisfied it is safe.", "HSE INDG291"),
    ("F707", "WEQ", "condition", "PUWER covers tools a worker brings from home to use at work.", "HSE INDG291"),
    ("F708", "WEQ", "rule", "ECS revision guide: a cable extension reel has a lower current rating when it is only partly unreeled.", "RG section 8"),
    ("F709", "WEQ", "number", "HSE: on a construction site the user checks 230 V portable equipment visually for damage every shift.", "HSE construction electricity systems"),
    ("F710", "WEQ", "number", "HSE: on a construction site 230 V portable equipment gets a formal visual inspection weekly.", "HSE construction electricity systems"),
    ("F711", "WEQ", "number", "HSE: on a construction site 230 V portable equipment gets a combined inspection and test monthly.", "HSE construction electricity systems"),
    ("F712", "WEQ", "number", "HSE: on a construction site an RCD is checked daily with its test button.", "HSE construction electricity systems"),

    # ---------------- Special site hazards (SSH) ----------------
    ("F1001", "SSH", "number", "HSE: any building built or refurbished before the year 2000 may contain asbestos.", "HSE asbestos workers guide; FAQ"),
    ("F1003", "SSH", "condition", "HSE: work that breaks into the building fabric may need a refurbishment asbestos survey first.", "HSE asbestos workers guide"),
    ("F1004", "SSH", "rule", "HSE: asbestos awareness training does not allow a worker to work on asbestos.", "HSE asbestos workers guide"),
    ("F1005", "SSH", "role", "HSE: work on sprayed asbestos coatings, pipe lagging or loose fill insulation is done only by an HSE-licensed contractor.", "HSE asbestos workers guide"),
    ("F1007", "SSH", "condition", "HSE: work on asbestos cement is non-licensed work, allowed with suitable information, instruction and training.", "HSE asbestos FAQ"),
    ("F1008", "SSH", "rule", "HSE: asbestos dust is never swept; a Type H vacuum cleaner or wet rags are used.", "HSE asbestos workers guide"),
    ("F1009", "SSH", "rule", "HSE: asbestos waste is double-bagged, usually a red inner bag inside a clear outer bag, and labelled.", "HSE asbestos FAQ"),
    ("F1010", "SSH", "definition", "HSE: a confined space is substantially enclosed and has a foreseeable specified risk such as fire, explosion, loss of consciousness, drowning or asphyxiation.", "HSE confined spaces introduction; L101"),
    ("F1011", "SSH", "condition", "HSE L101: a ceiling void or loft is a confined space only if it is enclosed and has a specified risk.", "HSE L101"),
    ("F1012", "SSH", "number", "HSE L101: normal air contains 20.9% oxygen.", "HSE L101"),
    ("F1013", "SSH", "number", "HSE L101: oxygen below 16% can lead to unconsciousness and death.", "HSE L101"),
    ("F1014", "SSH", "rule", "HSE L101: petrol-engined equipment is never used in a confined space.", "HSE L101"),
    ("F1015", "SSH", "rule", "HSE L101: oxygen is never added to sweeten the air in a confined space, because enrichment raises flammability.", "HSE L101"),
    ("F1016", "SSH", "rule", "HSE L101: rescue arrangements are in place before anyone enters a confined space, without relying on the public emergency services.", "HSE L101; confined spaces introduction"),

    # ---------------- Electrotechnical (ELE) ----------------
    ("F801", "ELE", "number", "HSE: an electric shock can cause injury above about 50 V AC.", "HSE electricity FAQ"),
    ("F802", "ELE", "number", "HSE: a 110 V centre-tapped-to-earth supply limits the voltage to earth to 55 V.", "HSE construction electricity systems"),
    ("F803", "ELE", "number", "HSE: an RCD for protection against shock is rated at no more than 30 mA.", "HSE electricity FAQ"),
    ("F804", "ELE", "rule", "HSE: an RCD rated above 30 mA gives very limited protection against electric shock.", "HSE electricity FAQ"),
    ("F805", "ELE", "rule", "HSE: an RCD detects some but not all faults in equipment.", "HSE construction electricity systems"),
    ("F806", "ELE", "rule", "HSE: during isolation, a lock is fitted on each isolation device.", "HSE electricity FAQ"),
    ("F807", "ELE", "sequence", "ECS revision guide: the first step in proving dead is to check the voltage detector on a known live source or proving unit.", "RG section 10"),
    ("F809", "ELE", "number", "ECS revision guide: hand lamps in confined or damp places use SELV at no more than 50 V.", "RG section 10"),
    ("F810", "ELE", "rule", "ECS revision guide: on site, portable tools, hand lamps and local lighting use the 110 V centre-tapped-to-earth supply.", "RG section 10"),
    ("F811", "ELE", "sign", "ECS revision guide: a site transformer that steps 230 V down to 110 V is usually yellow.", "RG section 10"),
    ("F812", "ELE", "number", "HSE: telecommunications cables normally carry below 50 V AC or 125 V DC.", "HSE RIDDOR examples of reportable incidents"),
    ("F813", "ELE", "role", "HSE: overhead lines are treated as live unless their owner has proved otherwise.", "HSE construction overhead lines"),
    ("F814", "ELE", "rule", "HSE: electricity can flash over from an overhead line to nearby plant without direct contact.", "HSE construction overhead lines"),
    ("F815", "ELE", "rule", "HSE: wet or dirty wood or plastic can conduct electricity from an overhead line.", "HSE construction overhead lines"),
    ("F816", "ELE", "rule", "HSE: where work under overhead lines cannot be avoided, barriers and goalposts mark the safe passage under the line.", "HSE construction overhead lines"),
    ("F817", "ELE", "rule", "HSE: a passageway under an overhead line is kept as narrow as possible and crosses at right angles.", "HSE construction overhead lines"),
    ("F818", "ELE", "role", "HSE: the safe clearance from an overhead line is obtained from the Distribution Network Operator.", "HSE overhead power lines (electricity)"),

    # ---------------- Environmental (ENV) ----------------
    ("F901", "ENV", "number", "Waste duty of care: copies of waste transfer notes are kept for at least 2 years.", "NetRegs waste duty of care"),
    ("F902", "ENV", "number", "Hazardous waste consignment notes and records are kept for 3 years.", "GOV.UK hazardous waste producers; NetRegs"),
    ("F903", "ENV", "rule", "GOV.UK: the producer keeps one copy of a hazardous waste consignment note and gives two copies to the carrier.", "GOV.UK hazardous waste producers"),
    ("F904", "ENV", "role", "Waste duty of care: a waste transfer note is completed by both the person handing over the waste and the person receiving it.", "NetRegs waste duty of care"),
    ("F906", "ENV", "condition", "NetRegs: mixing hazardous waste with other waste makes the whole skip or container hazardous waste.", "NetRegs waste duty of care"),
    ("F907", "ENV", "condition", "Environment Agency: waste linear fluorescent tubes are hazardous waste.", "GOV.UK WEEE how to classify"),
    ("F908", "ENV", "condition", "Environment Agency: waste compact fluorescent lamps are hazardous waste.", "GOV.UK WEEE how to classify"),
    ("F909", "ENV", "condition", "Environment Agency: halogen and incandescent lamps with no hazardous substances are non-hazardous waste.", "GOV.UK WEEE how to classify"),
    ("F910", "ENV", "condition", "Environment Agency: waste lead-acid batteries are hazardous waste.", "GOV.UK WEEE how to classify"),
    ("F911", "ENV", "condition", "Environment Agency: waste nickel-cadmium batteries are hazardous waste.", "GOV.UK WEEE how to classify"),
    ("F912", "ENV", "condition", "Environment Agency: waste alkaline batteries are non-hazardous waste.", "GOV.UK WEEE how to classify"),
    ("F913", "ENV", "condition", "Environment Agency: waste lithium and lithium-ion batteries are classified as non-hazardous waste.", "GOV.UK WEEE how to classify"),
    ("F914", "ENV", "condition", "Environment Agency: waste cable containing oil or coal tar is hazardous waste.", "GOV.UK construction and demolition waste"),
    ("F915", "ENV", "rule", "Environment Agency: other electrical cable waste is classed as hazardous unless an assessment shows it is not.", "GOV.UK construction and demolition waste"),
    ("F916", "ENV", "condition", "Environment Agency: any fragment of asbestos-containing material in soil makes the soil hazardous waste.", "GOV.UK construction and demolition waste"),
    ("F917", "ENV", "condition", "Environment Agency: waste fridges and air-conditioning units containing ozone-depleting substances are hazardous waste.", "GOV.UK WEEE how to classify"),
]

GEN_FACTS = [
    ("F001", "GEN", "sign", "Safety Signs Regulations: a prohibition sign is round, with a black pictogram on white, a red border and a red diagonal line.", "SSSR 1996 Sch 1 Part II 3.1"),
    ("F002", "GEN", "sign", "Safety Signs Regulations: a warning sign is triangular, with a black pictogram on yellow and a black border.", "SSSR 1996 Sch 1 Part II 3.2"),
    ("F003", "GEN", "sign", "Safety Signs Regulations: a mandatory sign is round, with a white pictogram on blue.", "SSSR 1996 Sch 1 Part II 3.3"),
    ("F004", "GEN", "sign", "Safety Signs Regulations: an emergency escape or first-aid sign is rectangular or square, with a white pictogram on green.", "SSSR 1996 Sch 1 Part II 3.4"),
    ("F005", "GEN", "sign", "Safety Signs Regulations: a fire-fighting equipment sign is rectangular or square, with a white pictogram on red.", "SSSR 1996 Sch 1 Part II 3.5"),
    ("F006", "GEN", "sign", "Safety Signs Regulations: blue is the safety colour for an instruction to wear personal protective equipment.", "SSSR 1996 Sch 1 Part I para 4"),
    ("F007", "GEN", "sign", "Safety Signs Regulations: red is the safety colour for stop, shutdown and emergency cut-out devices.", "SSSR 1996 Sch 1 Part I para 4"),
    ("F008", "GEN", "sign", "Safety Signs Regulations: green is the safety colour for no danger and return to normal.", "SSSR 1996 Sch 1 Part I para 4"),
    ("F009", "GEN", "sign", "Safety Signs Regulations: yellow or amber is the safety colour for a warning to be careful and take precautions.", "SSSR 1996 Sch 1 Part I para 4"),
    ("F010", "GEN", "rule", "Safety Signs Regulations: the acoustic signal for evacuation must be continuous.", "SSSR 1996 Sch 1 Part VII para 2"),
    ("F011", "GEN", "rule", "Safety Signs Regulations: two acoustic signals are not used at the same time.", "SSSR 1996 Sch 1 Part I para 5"),
    ("F012", "GEN", "role", "Safety Signs Regulations: if a signaller cannot watch the whole manoeuvre without being endangered, one or more extra signallers are used.", "SSSR 1996 Sch 1 Part IX para 2"),
    ("F013", "GEN", "number", "HSE: an improvement notice gives at least 21 days to put the breach right.", "HSE enforcement guide types of notice"),
    ("F014", "GEN", "condition", "HSE: a prohibition notice can be served where there is a risk of serious personal injury, even with no breach of the law.", "HSE enforcement guide types of notice"),
    ("F015", "GEN", "rule", "HSE: a prohibition notice can take effect immediately, so the activity must stop at once.", "HSE enforcement guide types of notice"),
    ("F016", "GEN", "rule", "HSE: an appeal suspends an improvement notice until the appeal is heard or withdrawn.", "HSE enforcement guide types of notice"),
    ("F017", "GEN", "rule", "HSE: an appeal does not suspend a prohibition notice unless the employment tribunal directs it.", "HSE enforcement guide types of notice"),
    ("F018", "GEN", "role", "HSE: an appeal against an improvement or prohibition notice is made to an employment tribunal.", "HSE enforcement guide types of notice"),
    ("F019", "GEN", "number", "ECS revision guide: an employer with five or more employees must have a written health and safety policy.", "RG section 2"),
]
GEN_TOPICS = {f"F{i:03d}": ("safety signs" if i <= 12 else "duties, policy and enforcement") for i in range(1, 20)}

FACTS = GEN_FACTS + FACTS


def _span(a, b, topic):
    return {f"F{i:03d}" if i < 1000 else f"F{i}": topic for i in range(a, b + 1)}


TOPICS = {}
for a, b, t in [
    (101, 113, "manual handling"),
    (201, 215, "RIDDOR reporting"),
    (301, 305, "PPE duties and harnesses"),
    (315, 316, "PPE duties and harnesses"),
    (306, 314, "respiratory protection"),
    (401, 406, "noise"),
    (407, 413, "vibration and asbestos disease"),
    (507, 513, "fire extinguishers"),
    (501, 506, "site fire safety"),
    (514, 515, "site fire safety"),
    (524, 524, "site fire safety"),
    (516, 523, "first aid"),
    (525, 528, "overhead line emergencies"),
    (601, 608, "ladders"),
    (609, 618, "scaffolds, towers and roofs"),
    (701, 707, "guarding and isolation of machinery"),
    (708, 712, "portable equipment checks"),
    (1001, 1009, "asbestos"),
    (1010, 1016, "confined spaces"),
    (801, 805, "shock, isolation, RCDs and site supplies"),
    (809, 812, "shock, isolation, RCDs and site supplies"),
    (806, 808, "shock, isolation, RCDs and site supplies"),
    (813, 818, "overhead lines"),
    (901, 906, "waste paperwork"),
    (907, 917, "hazardous waste"),
]:
    TOPICS.update(_span(a, b, t))
TOPICS = {k: v for k, v in TOPICS.items() if k in {f[0] for f in FACTS}}
TOPICS.update(GEN_TOPICS)
